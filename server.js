'use strict';
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const {DatabaseSync}=require('node:sqlite');
if(process.env.NODE_ENV==='production'&&(!/^https:\/\/[^/]+$/.test(process.env.PUBLIC_ORIGIN||'')||process.env.COOKIE_SECURE!=='1'))throw Error('Production requires HTTPS PUBLIC_ORIGIN and COOKIE_SECURE=1');
const dir=process.env.DATA_DIR||path.join(__dirname,'data');fs.mkdirSync(dir,{recursive:true});
const db=new DatabaseSync(path.join(dir,'academy.sqlite'));db.exec(`PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS accounts(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,salt TEXT NOT NULL,hash TEXT NOT NULL);CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT NOT NULL,expires INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS records(k TEXT NOT NULL,id TEXT NOT NULL,v TEXT NOT NULL,PRIMARY KEY(k,id));`);
const cols=['profiles','depts','members','quizzes','results','certs','events','sops','inventory','fleet','requests','assignments'];
const permissions=['view_all_results','send_trainings','create_quizzes','grant_certs','add_profile_certs','edit_calendar','edit_sops','manage_inventory','manage_fleet','resolve_requests','assign_roles','manage_members','manage_roles'];
const map={quizzes:'create_quizzes',events:'edit_calendar',sops:'edit_sops',inventory:'manage_inventory',fleet:'manage_fleet',assignments:'send_trainings'};
const get=(k,id)=>{const r=db.prepare('SELECT v FROM records WHERE k=? AND id=?').get(k,id);return r&&JSON.parse(r.v)};
const all=k=>Object.fromEntries(db.prepare('SELECT id,v FROM records WHERE k=?').all(k).map(r=>[r.id,JSON.parse(r.v)]));
const set=(k,id,v)=>db.prepare('INSERT INTO records VALUES(?,?,?) ON CONFLICT(k,id) DO UPDATE SET v=excluded.v').run(k,id,JSON.stringify(v));
const del=(k,id)=>db.prepare('DELETE FROM records WHERE k=? AND id=?').run(k,id);
const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}};
const fail=(status,message)=>{throw Object.assign(Error(message),{status})};const check=(b,m='Not permitted',s=403)=>{if(!b)fail(s,m)};
const str=(x,n=200)=>typeof x==='string'&&x.length<=n;const non=(x,n)=>str(x,n)&&x.trim().length>0;const idok=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(x);
const member=(d,u)=>get('members',d+'_'+u);const dept=d=>get('depts',d);const role=(d,u)=>dept(d)?.roles.find(r=>r.id===member(d,u)?.roleId);const can=(d,u,p)=>!!(dept(d)?.ownerId===u||role(d,u)?.perms.includes(p));const isMember=(d,u)=>!!member(d,u);const own=(d,u)=>dept(d)?.ownerId===u;
const now=()=>Date.now();const sha=s=>crypto.createHash('sha256').update(s).digest('hex');const hash=(p,s)=>crypto.scryptSync(p,s,64).toString('hex');
const secure=process.env.COOKIE_SECURE==='1';const cookie=(res,t,max)=>res.setHeader('Set-Cookie',`fa_session=${t}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${max}${secure?'; Secure':''}`);
function session(req){const t=(req.headers.cookie||'').match(/(?:^|;\s*)fa_session=([a-f0-9]{64})(?:;|$)/)?.[1];if(!t)return null;const row=db.prepare('SELECT uid,expires FROM sessions WHERE token=?').get(sha(t));return row&&row.expires>now()&&!suspended(row.uid)?{uid:row.uid,token:sha(t)}:null}
const rates=new Map();function limit(key,max,period){let a=rates.get(key);if(!a||a.end<now())a={n:0,end:now()+period};a.n++;rates.set(key,a);if(a.n>max)fail(429,'Too many requests; try again later.')};setInterval(()=>{for(const [k,v] of rates)if(v.end<now())rates.delete(k)},60000).unref();
async function body(req){let s='';for await(const c of req){s+=c;if(Buffer.byteLength(s)>150000)fail(413,'Request too large')}try{const x=JSON.parse(s||'{}');check(x&&typeof x==='object'&&!Array.isArray(x),'Invalid request',400);return x}catch(e){fail(400,'Invalid JSON')}}
function json(res,x,status=200){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(x))}
function snapshot(u){const memberships=all('members'),depts=all('depts'),mine=new Set(Object.values(memberships).filter(m=>m.uid===u).map(m=>m.deptId));const peers=new Set([u]);for(const m of Object.values(memberships))if(mine.has(m.deptId))peers.add(m.uid);const out={};for(const k of cols){out[k]={};for(const [id,v] of Object.entries(all(k))){let visible=false;if(k==='depts')visible=true;else if(k==='profiles')visible=peers.has(id);else if(k==='members')visible=mine.has(v.deptId);else if(k==='certs')visible=v.uid===u||(mine.has(v.deptId)&&peers.has(v.uid));else if(k==='results')visible=v.uid===u||(mine.has(v.deptId)&&can(v.deptId,u,'view_all_results'));else if(k==='assignments')visible=mine.has(v.deptId)&&(can(v.deptId,u,'send_trainings')||v.to==='all'||v.to.includes(u));else visible=mine.has(v.deptId);if(!visible||hidden(k,id,v))continue;
if(k==='depts'&&!mine.has(id)){out[k][id]={name:v.name,tag:v.tag,desc:v.desc,ownerId:v.ownerId,roles:v.roles.map(r=>({id:r.id,name:r.name,perms:[]}))};continue}
if(k==='quizzes'&&v.type!=='scenario'&&!can(v.deptId,u,'create_quizzes')){out[k][id]={...v,questions:v.questions.map(({q,o})=>({q,o}))};continue}out[k][id]=v;}}return out}
function rolesValid(rs){return Array.isArray(rs)&&rs.length<=40&&new Set(rs.map(r=>r.id)).size===rs.length&&rs.every(r=>idok(r.id)&&non(r.name,80)&&Array.isArray(r.perms)&&r.perms.every(p=>permissions.includes(p)))&&rs.some(r=>r.id==='owner'&&r.locked===true&&permissions.every(p=>r.perms.includes(p)))&&rs.some(r=>r.id==='member')}
function quizValid(v){if(!non(v.title,200)||!non(v.certName,200)||!Number.isInteger(v.passPct)||v.passPct<50||v.passPct>100)return false;if(v.type!=='scenario')return Array.isArray(v.questions)&&v.questions.length===10&&v.questions.every(q=>non(q.q,1000)&&Array.isArray(q.o)&&q.o.length===4&&q.o.every(o=>non(o,500))&&Number.isInteger(q.a)&&q.a>=0&&q.a<4);const s=v.scenario,n=s?.nodes;if(!n||!Object.hasOwn(n,s.start)||Object.keys(n).length>100)return false;return Object.entries(n).every(([id,x])=>idok(id)&&non(x.text,3000)&&(x.end?['win','lose'].includes(x.end):Array.isArray(x.choices)&&x.choices.length>0&&x.choices.length<=8&&x.choices.every(c=>non(c.t,1000)&&str(c.fb,3000)&&typeof c.ok==='boolean'&&Object.hasOwn(n,c.to))))}
function write(u,{k,id,op,v}){check(cols.includes(k)&&idok(id)&&['set','update','delete'].includes(op),'Invalid operation',400);const old=get(k,id);check(!hidden(k,id,old||v),'This record is restricted');check(op==='set'||old,'Record not found',404);check(op==='delete'||(v&&typeof v==='object'&&!Array.isArray(v)),'Invalid data',400);const x=op==='update'?{...old,...v}:v;const creating=!old;const d=k==='depts'?id:(old||x)?.deptId;check(!d||!held('depts',d),'Department restricted');if(k==='profiles'){check(id===u&&op!=='delete');check(/^[A-Za-z0-9_]{3,20}$/.test(x.roblox)&&(!x.robloxId||/^\d{1,15}$/.test(x.robloxId)),'Use a valid Roblox username and ID',400);set(k,id,{name:x.roblox,roblox:x.roblox,robloxId:x.robloxId||'',createdAt:old?.createdAt||now()});return}
check(!!get('profiles',u),'Create your profile first');
if(k==='depts'){check(op!=='delete');if(creating){check(x.ownerId===u&&non(x.name,120)&&str(x.tag,6)&&str(x.desc,2000)&&rolesValid(x.roles),'Invalid department',400);set(k,id,{name:x.name,tag:x.tag,desc:x.desc,ownerId:u,roles:x.roles,createdAt:now()});set('members',id+'_'+u,{deptId:id,uid:u,roleId:'owner',at:now()});return}check(own(d,u));check(op==='update'&&Object.keys(v).every(k=>k==='roles')&&rolesValid(x.roles),'Invalid roles',400);check(Object.values(all('members')).filter(m=>m.deptId===d).every(m=>x.roles.some(r=>r.id===m.roleId)),'Reassign members before deleting roles',400);set(k,id,{...old,roles:x.roles});return}
check(!!dept(d),'Unknown department',404);if(op!=='delete'&&old)check(x.deptId===old.deptId,'Cannot change department');
if(k==='members'){const target=(old||x).uid;check(id===d+'_'+target);if(creating){check(op==='set'&&target===u&&['member','probie'].includes(x.roleId)&&dept(d).roles.some(r=>r.id===x.roleId));set(k,id,{uid:u,deptId:d,roleId:x.roleId,at:now()});return}if(op==='set'&&target===u&&old.roleId==='owner')return;check(!own(d,target));const targetRole=role(d,target), actor=role(d,u);const outranks=own(d,u)||((targetRole?.perms||[]).every(p=>actor?.perms.includes(p))&&!targetRole?.perms.includes('manage_roles'));if(op==='delete'){check(target===u||(can(d,u,'manage_members')&&outranks));del(k,id);return}check(target!==u&&can(d,u,'assign_roles')&&outranks);const newRole=dept(d).roles.find(r=>r.id===x.roleId);check(newRole&&newRole.id!=='owner'&&(own(d,u)||(!newRole.perms.includes('manage_roles')&&newRole.perms.every(p=>actor?.perms.includes(p)))));set(k,id,{...old,roleId:x.roleId});return}
if(k==='results')fail(403,'Results are awarded by the server');
if(k==='certs'){if(op==='delete'){check(old.uid===u&&old.source==='self');del(k,id);return}check(creating&&op==='set'&&/^[a-f0-9-]{36}$/.test(id)&&non(x.name,200)&&isMember(d,x.uid));if(x.source==='self')check(x.uid===u&&can(d,u,'add_profile_certs'));else check(x.source==='issued'&&can(d,u,'grant_certs'));set(k,id,{uid:x.uid,deptId:d,name:x.name,source:x.source,issuedBy:x.source==='issued'?u:undefined,at:now()});return}
check(isMember(d,u));if(k==='requests'){if(creating){check(non(x.target,200)&&non(x.desc,3000)&&['Low','Normal','High','Urgent'].includes(x.priority),'Invalid request',400);set(k,id,{deptId:d,target:x.target,desc:x.desc,priority:x.priority,status:'Open',by:u,at:now()});return}if(op==='delete'){check(old.by===u||can(d,u,'resolve_requests'));del(k,id);return}check(can(d,u,'resolve_requests')&&['Open','In progress','Done'].includes(x.status));set(k,id,{...old,status:x.status});return}
check(map[k]&&can(d,u,map[k]));if(op==='delete'){del(k,id);return}let clean={deptId:d,at:old?.at||now()};if(k==='quizzes'){check(creating&&quizValid(x),'Invalid quiz',400);clean={...clean,title:x.title,desc:str(x.desc,3000)?x.desc:'',certName:x.certName,passPct:x.passPct,createdBy:u,...(x.type==='scenario'?{type:'scenario',scenario:x.scenario}:{questions:x.questions})}}
if(k==='assignments'){check(!held('quizzes',x.quizId)&&get('quizzes',x.quizId)?.deptId===d&&(x.to==='all'||Array.isArray(x.to)&&x.to.length<=500&&x.to.every(a=>isMember(d,a))),'Invalid assignment',400);clean={...clean,quizId:x.quizId,to:x.to,due:str(x.due,10)?x.due:'',repeat:x.repeat==='monthly'?'monthly':'',dueDay:Math.min(28,Math.max(1,Number(x.dueDay)||25)),by:u}}
if(k==='events'){check(non(x.title,200)&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&str(x.time,5)&&str(x.type,80)&&str(x.notes,3000),'Invalid event',400);clean={...clean,title:x.title,date:x.date,time:x.time,type:x.type,notes:x.notes,by:u}}
if(k==='sops'){check(['SOP','SOG'].includes(x.kind)&&non(x.title,200)&&non(x.body,20000),'Invalid policy',400);clean={...clean,kind:x.kind,title:x.title,body:x.body,by:u}}
if(k==='inventory'){check(non(x.name,200)&&Number.isInteger(x.qty)&&x.qty>=0&&x.qty<=1000000&&str(x.where,200)&&str(x.cond,80),'Invalid inventory item',400);clean={...clean,name:x.name,qty:x.qty,where:x.where,cond:x.cond}}
if(k==='fleet'){check(non(x.name,200)&&str(x.type,80)&&['In service','Reserve','Out of service'].includes(x.status)&&str(x.notes,3000),'Invalid apparatus',400);clean={...clean,name:x.name,type:x.type,status:x.status,notes:x.notes}}
set(k,id,clean)}
function grade(u,{quizId,picks}){const q=get('quizzes',quizId);check(q&&!hidden('quizzes',quizId,q)&&isMember(q.deptId,u));check(Array.isArray(picks),'Invalid answers',400);let score=0,total=picks.length,won=true,review=[];if(q.type==='scenario'){check(total>0&&total<=100,'Invalid scenario',400);let n=q.scenario.start;for(const i of picks){const c=q.scenario.nodes[n]?.choices?.[i];check(Number.isInteger(i)&&c,'Invalid decision',400);score+=c.ok?1:0;n=c.to}check(!!q.scenario.nodes[n]?.end,'Scenario incomplete',400);won=q.scenario.nodes[n].end==='win'}else{check(total===10&&picks.every(i=>Number.isInteger(i)&&i>=0&&i<4),'Answer all ten questions',400);review=q.questions.map(q=>q.a);score=picks.filter((i,j)=>i===review[j]).length}const passed=won&&Math.round(score/total*100)>=q.passPct;const record={uid:u,deptId:q.deptId,quizId,quizTitle:q.title,score,total,passed,at:now()};set('results',crypto.randomUUID(),record);if(passed&&!get('certs',u+'_'+quizId))set('certs',u+'_'+quizId,{uid:u,deptId:q.deptId,name:q.certName,source:'quiz',quizId,at:now()});return{score,total,won,passed,review}}

/* Platform owner and safety. The owner UID is configured only in hosting variables. */
db.exec("CREATE TABLE IF NOT EXISTS platform_suspensions(uid TEXT PRIMARY KEY,reason TEXT NOT NULL,at INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS platform_holds(k TEXT NOT NULL,id TEXT NOT NULL,reason TEXT NOT NULL,at INTEGER NOT NULL,PRIMARY KEY(k,id));CREATE TABLE IF NOT EXISTS platform_reports(id TEXT PRIMARY KEY,reporter TEXT NOT NULL,k TEXT NOT NULL,target TEXT NOT NULL,reason TEXT NOT NULL,status TEXT NOT NULL,at INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS platform_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,actor TEXT NOT NULL,action TEXT NOT NULL,k TEXT NOT NULL,target TEXT NOT NULL,reason TEXT NOT NULL,at INTEGER NOT NULL)");
const accountExists=u=>!!db.prepare('SELECT 1 FROM accounts WHERE id=?').get(u);
const platformOwner=u=>!!u&&u===process.env.PLATFORM_OWNER_UID&&accountExists(u);
const ownerReady=()=>!!process.env.PLATFORM_OWNER_UID&&accountExists(process.env.PLATFORM_OWNER_UID)&&!suspended(process.env.PLATFORM_OWNER_UID);
const suspended=u=>!!db.prepare('SELECT 1 FROM platform_suspensions WHERE uid=?').get(u);
const held=(k,id)=>!!id&&!!db.prepare('SELECT 1 FROM platform_holds WHERE k=? AND id=?').get(k,id);
const holdable=['depts','quizzes','certs','events','sops','inventory','fleet','requests','assignments','results'];
const hidden=(k,id,v)=>held(k,id)||!!(v?.deptId&&held('depts',v.deptId))||!!(v?.quizId&&held('quizzes',v.quizId));
function audit(u,action,k,target,reason){db.prepare('INSERT INTO platform_audit(actor,action,k,target,reason,at) VALUES(?,?,?,?,?,?)').run(u,action,k,target,reason,now())}
function transfer(u,x){
  check(idok(x.deptId)&&idok(x.target)&&x.target!==u,'Choose another department member',400);
  const d=dept(x.deptId),a=member(x.deptId,u),b=member(x.deptId,x.target);
  check(d&&d.ownerId===u&&a?.roleId==='owner','Only the current department owner can transfer ownership');
  check(!held('depts',x.deptId)&&b&&get('profiles',x.target)&&accountExists(x.target)&&!suspended(x.target),'Choose an active member of this department',400);
  const account=db.prepare('SELECT salt,hash FROM accounts WHERE id=?').get(u);
  check(account&&str(x.password,128)&&crypto.timingSafeEqual(Buffer.from(hash(x.password,account.salt),'hex'),Buffer.from(account.hash,'hex')),'Incorrect password',403);
  check(x.confirm===d.name,'Type the exact department name to confirm',400);
  set('depts',x.deptId,{...d,ownerId:x.target});
  set('members',x.deptId+'_'+u,{...a,roleId:'member'});
  set('members',x.deptId+'_'+x.target,{...b,roleId:'owner'});
  audit(u,'transfer_ownership','depts',x.deptId,'New owner: '+x.target);
}
function moderationList(k,q,page){
  const like='%'+q+'%',offset=(page-1)*50;
  let rows;
  if(k==='users')rows=db.prepare("SELECT a.id,r.v FROM accounts a LEFT JOIN records r ON r.k='profiles' AND r.id=a.id WHERE a.id LIKE ? OR COALESCE(r.v,'') LIKE ? ORDER BY a.id LIMIT 51 OFFSET ?").all(like,like,offset).map(r=>({id:r.id,profile:r.v?JSON.parse(r.v):null,suspended:suspended(r.id),owner:platformOwner(r.id)}));
  else if(k==='reports')rows=db.prepare("SELECT id,reporter,k,target,reason,status,at FROM platform_reports WHERE id LIKE ? OR target LIKE ? OR reason LIKE ? ORDER BY at DESC LIMIT 51 OFFSET ?").all(like,like,like,offset);
  else if(k==='audit')rows=db.prepare("SELECT id,actor,action,k,target,reason,at FROM platform_audit WHERE action LIKE ? OR target LIKE ? OR reason LIKE ? ORDER BY id DESC LIMIT 51 OFFSET ?").all(like,like,like,offset);
  else rows=db.prepare("SELECT id,v FROM records WHERE k=? AND (id LIKE ? OR v LIKE ?) ORDER BY id LIMIT 51 OFFSET ?").all(k,like,like,offset).map(r=>({id:r.id,record:JSON.parse(r.v),held:held(k,r.id),holdable:holdable.includes(k),hidden:hidden(k,r.id,JSON.parse(r.v))}));
  return {rows:rows.slice(0,50),more:rows.length>50,page};
}
async function moderate(req,res,p,u){
  const query=new URL(req.url,'http://local').searchParams;
  if(req.method==='GET'&&p==='/api/moderation/me')return json(res,{uid:u,owner:platformOwner(u),configured:ownerReady()});
  if(req.method==='GET'&&p==='/api/moderation/targets'){
    const state=snapshot(u),targets=[{k:'general',id:'general',label:'General safety concern'}];
    for(const k of ['profiles','depts','quizzes','certs','events','sops','inventory','fleet','requests','assignments'])for(const [id,v] of Object.entries(state[k]||{}))if(k!=='profiles'||id!==u)targets.push({k,id,label:k+': '+(v.roblox||v.title||v.name||v.target||id)});
    return json(res,{targets:targets.slice(0,5000)});
  }
  if(req.method==='POST'&&p==='/api/moderation/report'){
    limit('report:'+u,8,3600000);
    const x=await body(req);check(non(x.reason,1500)&&idok(x.target),'Choose a target and describe the concern',400);
    if(x.k==='general')check(x.target==='general','Invalid target',400);
    else{check(['profiles',...holdable].includes(x.k),'Invalid report target',400);const state=snapshot(u);check(Object.hasOwn(state[x.k]||{},x.target),'Target is not available',404);}
    const id=crypto.randomUUID();db.prepare("INSERT INTO platform_reports(id,reporter,k,target,reason,status,at) VALUES(?,?,?,?,?,'open',?)").run(id,u,x.k,x.target,x.reason.trim(),now());
    return json(res,{ok:true,id});
  }
  check(platformOwner(u),'Platform owner access required');
  limit('platform-owner:'+u,180,60000);
  if(req.method==='GET'&&p==='/api/moderation/list'){
    const k=query.get('category')||'users',q=query.get('q')||'',page=Number(query.get('page')||1);
    check(['users','reports','audit',...cols].includes(k)&&q.length<=100&&Number.isInteger(page)&&page>=1&&page<=10000,'Invalid filters',400);
    return json(res,moderationList(k,q,page));
  }
  if(req.method==='POST'&&p==='/api/moderation/action'){
    const x=await body(req);check(non(x.reason,500)&&idok(x.id),'A target and reason are required',400);const reason=x.reason.trim();
    tx(()=>{
      if(['suspend','restore_user'].includes(x.action)){
        check(x.k==='users'&&x.id!==u&&accountExists(x.id),'Cannot modify this account',400);
        if(x.action==='suspend'){db.prepare('INSERT INTO platform_suspensions(uid,reason,at) VALUES(?,?,?) ON CONFLICT(uid) DO UPDATE SET reason=excluded.reason,at=excluded.at').run(x.id,reason,now());db.prepare('DELETE FROM sessions WHERE uid=?').run(x.id)}
        else db.prepare('DELETE FROM platform_suspensions WHERE uid=?').run(x.id);
      }else if(['hold','restore_content'].includes(x.action)){
        check(holdable.includes(x.k)&&!!get(x.k,x.id),'Content unavailable',404);
        if(x.action==='hold')db.prepare('INSERT INTO platform_holds(k,id,reason,at) VALUES(?,?,?,?) ON CONFLICT(k,id) DO UPDATE SET reason=excluded.reason,at=excluded.at').run(x.k,x.id,reason,now());
        else db.prepare('DELETE FROM platform_holds WHERE k=? AND id=?').run(x.k,x.id);
      }else if(['resolve','dismiss','reopen'].includes(x.action)){
        check(x.k==='reports'&&!!db.prepare('SELECT 1 FROM platform_reports WHERE id=?').get(x.id),'Report unavailable',404);
        db.prepare('UPDATE platform_reports SET status=? WHERE id=?').run({resolve:'resolved',dismiss:'dismissed',reopen:'open'}[x.action],x.id);
      }else fail(400,'Unknown action');
      audit(u,x.action,x.k,x.id,reason);
    });
    return json(res,{ok:true});
  }
  fail(404,'Not found');
}

const server=http.createServer(async(req,res)=>{try{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");const p=new URL(req.url,'http://local').pathname;if(req.method==='GET'&&(p==='/'||p==='/index.html')){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(fs.readFileSync(path.join(__dirname,'public','index.html')))}if(req.method==='GET'&&p==='/moderation'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});return res.end(fs.readFileSync(path.join(__dirname,'public','moderation.html')))}if(p==='/health'){return json(res,{ok:true})}if(!p.startsWith('/api/'))fail(404,'Not found');const ip=req.socket.remoteAddress;limit('ip:'+ip,1200,60000);if(req.method==='POST'){check((req.headers['content-type']||'').startsWith('application/json'),'JSON required',415);const origin=req.headers.origin;if(origin){const expected=process.env.PUBLIC_ORIGIN;check(expected?origin===expected:new URL(origin).host===req.headers.host,'Origin rejected')}}const s=session(req);if(req.method==='GET'&&p==='/api/session')return json(res,{uid:s?.uid||null});if(req.method==='POST'&&['/api/login','/api/register'].includes(p)){const x=await body(req),email=typeof x.email==='string'?x.email.trim().toLowerCase():'';limit('auth:'+ip,20,600000);check(email.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&str(x.password,128)&&x.password.length>=10,'Use a valid email and a password of at least 10 characters',400);let a=db.prepare('SELECT * FROM accounts WHERE email=?').get(email);if(p.endsWith('register')){check(x.age13===true,'This platform is restricted to ages 13+',400);if(process.env.NODE_ENV==='production')check(ownerReady()&&process.env.PUBLIC_REGISTRATION==='1','Registration is temporarily closed while the owner completes safety setup',503);check(!a,'Account unavailable; try signing in',409);const salt=crypto.randomBytes(16).toString('hex');a={id:crypto.randomUUID(),email,salt,hash:hash(x.password,salt)};db.prepare('INSERT INTO accounts VALUES(?,?,?,?)').run(a.id,email,salt,a.hash)}else{const test=hash(x.password,a?.salt||'00000000000000000000000000000000');check(a&&crypto.timingSafeEqual(Buffer.from(test,'hex'),Buffer.from(a.hash,'hex')),'Email or password incorrect',401)}check(!suspended(a.id),'This account is suspended',403);const t=crypto.randomBytes(32).toString('hex');db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(sha(t),a.id,now()+7*86400000);cookie(res,t,7*86400);return json(res,{uid:a.id})}check(s,'Sign in first',401);const u=s.uid;if(p.startsWith('/api/moderation/'))return await moderate(req,res,p,u);if(req.method==='POST'&&p==='/api/transfer-ownership'){limit('transfer:'+u,5,600000);const x=await body(req);tx(()=>transfer(u,x));return json(res,{ok:true})}if(req.method==='GET'&&p==='/api/state')return json(res,snapshot(u));if(req.method==='POST'&&p==='/api/logout'){db.prepare('DELETE FROM sessions WHERE token=?').run(s.token);cookie(res,'',0);return json(res,{ok:true})}if(req.method==='POST'&&p==='/api/write'){const x=await body(req);tx(()=>write(u,x));return json(res,{ok:true})}if(req.method==='POST'&&p==='/api/grade'){limit('grade:'+u,30,60000);const x=await body(req);return json(res,tx(()=>grade(u,x)))}if(req.method==='POST'&&p==='/api/delete-account'){check(!platformOwner(u),'Transfer platform administration before deleting your account');const x=await body(req);const a=db.prepare('SELECT * FROM accounts WHERE id=?').get(u);check(a&&str(x.password,128)&&hash(x.password,a.salt)===a.hash,'Incorrect password',403);tx(()=>{const owned=Object.entries(all('depts')).filter(([,d])=>d.ownerId===u).map(([id])=>id);for(const k of cols)for(const [id,v] of Object.entries(all(k)))if((k==='profiles'&&id===u)||(k==='depts'&&owned.includes(id))||v.uid===u||owned.includes(v.deptId))del(k,id);else if(v.by===u||v.issuedBy===u||v.createdBy===u)set(k,id,{...v,...(v.by===u?{by:'deleted'}:{}),...(v.issuedBy===u?{issuedBy:'deleted'}:{}),...(v.createdBy===u?{createdBy:'deleted'}:{})});db.prepare('DELETE FROM sessions WHERE uid=?').run(u);db.prepare('DELETE FROM accounts WHERE id=?').run(u)});cookie(res,'',0);return json(res,{ok:true})}fail(404,'Not found')}catch(e){if(!e.status)console.error(e.message);if(!res.headersSent)json(res,{error:e.status?e.message:'Server error'},e.status||500);else res.end()}});
server.listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('Firehouse Academy listening on '+server.address().port));
