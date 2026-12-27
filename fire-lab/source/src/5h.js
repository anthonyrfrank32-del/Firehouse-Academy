/* =====================================================================
   FREE CAM KEYS, PLACING VICTIMS, MEDICAL BAGS
   ===================================================================== */
const BAGS={tr:{n:'Trauma bag',m:'bTr'},o2:{n:'O2 bag',m:'bO2'},mo:{n:'Heart monitor',m:'bMo'}};
const NEED={splint:'tr',seal:'tr',stab:'tr',dress:'tr',cool:'tr',tq:'tr',pack:'tr',burn:'tr',warm:'tr',opa:'o2',suct:'o2',gel3:'o2',gel4:'o2',gel5:'o2',nc:'o2',nrb:'o2',bvm:'o2',spo2:'mo',spco:'mo',ecg:'mo',nibp:'mo',pads:'mo',anal:'mo',shock:'mo'};
let bags=[],bagK='tr',vicK='0';
const groundAt=()=>{const[o,d]=ray();let p_=null;if(hit&&!hit.ex&&!hit.tr&&(hit.ground||hit.a&&(hit.a.kind==='floor'||hit.p[1]<1.2)))p_=hit.p;if(!p_&&d[1]<-.02){const t=((camM==='lab'||eye[0]>0&&eye[0]<42&&eye[2]>0&&eye[2]<26&&eye[1]<9?0:G0)-o[1])/d[1],q=[0,1,2].map(k=>o[k]+d[k]*t);if(t<140)p_=q}return p_&&p_[0]>-60&&p_[0]<110&&p_[2]>-60&&p_[2]<110?p_:null};
function useVic(){if(vicK==='rm')return say(vics.some(q=>q.st!=='gone')?'Tap the victim you want to remove.':'No victims to remove.');const p_=groundAt();if(!p_)return say('Tap a floor in the house or a spot in the yard.');if(vics.filter(q=>q.st!=='gone').length>=6)return say('Six victims is the limit. Remove one first.');
  let id=1;while(vics.some(q=>q.id===id))id++;const x=p_[0],z=p_[2],in_=x>0&&x<42&&z>0&&z<26,q=newVic(+vicK,in_?clamp(x,1,41):x,in_?clamp(z,1,25):z,rnd(6.28),id);if(!in_){q.st='out';q.t0=simT}vics.push(q);doll(q);chip();bang(.2,300);say(`${q.n} placed ${in_?'in '+(cellAt(q.x,2,q.z)>=0?RN[room[cellAt(q.x,2,q.z)]]:'the house'):'outside. Tap them with Look to start care'}.`)}
function dropVic(q){for(const t of teams)if(t.o&&t.o.q===q)t.o.q=null;q.st='gone';q.tow=null;vics=vics.filter(k=>k!==q);if(openP===q)closeMed();chip();bang(.15,240)}
function useBag(){const p_=groundAt();if(!p_)return say('Tap the ground or a floor to set it down.');const o=bags.findIndex(g=>Math.hypot(g.x-p_[0],g.z-p_[2])<1.5);if(o>=0){const g=bags.splice(o,1)[0];bang(.15,260);return say(BAGS[g.k].n+' picked up.')}if(bags.length>=12)return say('Twelve bags are down. Tap one to pick it up.');setBag(bagK,p_[0],p_[2],Math.atan2(eye[0]-p_[0],eye[2]-p_[2]));say(BAGS[bagK].n+' set down.')}
const setBag=(k,x,z,yaw)=>{bags.push({k,x,z,y:gy(x,z),yaw});bang(.25,170)};
// a skill uses the bag it comes out of: near the patient it is ready, otherwise it gets carried over
function bagFor(q,k){const n=NEED[k];if(!n)return;if(bags.some(g=>g.k===n&&Math.hypot(g.x-q.x,g.z-q.z)<7))return;const far=bags.filter(g=>g.k===n&&!vics.some(v_=>v_!==q&&v_.st==='out'&&Math.hypot(g.x-v_.x,g.z-v_.z)<7)).sort((a,b)=>Math.hypot(a.x-q.x,a.z-q.z)-Math.hypot(b.x-q.x,b.z-q.z))[0];if(far)bags.splice(bags.indexOf(far),1);
  const H=q.J?q.J[0]:[q.x,0,q.z],B=q.J?q.J[2]:[q.x,0,q.z+1],dx=H[0]-B[0],dz=H[2]-B[2],l=Math.hypot(dx,dz)||1,u=[dx/l,dz/l],s=[-u[1],u[0]],[a,e]={tr:[-1.6,2.5],o2:[.9,-2.3],mo:[1.3,2.3]}[n],x=q.x+u[0]*a+s[0]*e,z=q.z+u[1]*a+s[1]*e;setBag(n,x,z,Math.atan2(q.x-x,q.z-z));note(q,`${BAGS[n].n} ${far?'brought over':'set down'} beside the patient.`)}
/* W A S D from any view: outside it lifts off from where the camera is */
function toFree(){Object.assign(walk,{x:clamp(eye[0],-88,128),y:Math.min(eye[1],58),z:clamp(eye[2],-88,118),yaw:Math.atan2(FW[0],-FW[2]),pit:Math.asin(clamp(FW[1],-1,1)),fly:null,been:true});mv_.fill(0);setCam('in',true);say('Free cam. W A S D to move, Q and E for down and up, drag to look. Shift is faster.','fc',6)}
addEventListener('change',e=>{if(e.target.matches?.('select'))e.target.blur()});
/* attic framing you can see through a hole: trusses with plates, or rafters with collar ties */
function trusses(){const b=trB;b.n=0;if(FLAT){flatFrame(b);upBox(b);return}if(RK==='con'){upBox(b);return}const wd_=hex(RK==='stt'?'#7f878c':cons===0?'#b08a57':cons===1?'#93703f':'#6e5233'),pl=hex('#a9aeb1');
  for(let k=0;k<21;k++){const q=truss[k],x=k*2+1;if(q.down&&q.fall>.4)continue;const ch=Math.min(1,q.ch||0),y=(z,o)=>roofY(z)+o-sagAt(x,z),mem=(z0,y0,z1,y1,h=.145)=>{const d=[0,(y1-y0)/2,(z1-z0)/2],l=Math.hypot(d[1],d[2])||1;MT=MATS.wz;obb(b,[x,(y0+y1)/2,(z0+z1)/2],[.0625,0,0],[0,d[2]/l*h,-d[1]/l*h],d,wd_,ch,q.t||0,1);MT=0};
    if(cons===0){for(const m of[1,-1]){const Z=z=>m>0?z:26-z;mem(Z(6.5),y(6.5,-.35),Z(8.7),FH+.3);mem(Z(8.7),FH+.3,Z(12.9),y(12.9,-.4))}
      const n=[[1.15,FH+.2],[6.5,y(6.5,-.42)],[8.7,FH+.25],[12.99,y(12.99,-.45)],[17.3,FH+.25],[19.5,y(19.5,-.42)],[24.85,FH+.2]];n.forEach(([z,Y],i)=>{for(const s of RK==='v0'?[-1,1]:[]){if(noise(k*13+i*7+s*3,i*5)>.12+(q.pl??1)*1.1)continue;const c_=(1-(q.pl??1))*.35;MT=MATS.metal;obb(b,[x+s*(.075+c_*.25),Y-c_*.2,z],[.008,c_*.05,0],[c_*.1*s,.19,0],[0,0,.24],pl,Math.min(.5,ch),q.t||0,1);MT=0}})}
    else if(RK==='tim'){if(k%4===2){for(const e of[-.18,.18]){const x0_=x+e;MT=MATS.wz;for(const[z0,y0,z1,y1]of[[.4,y(.4,-.55),13,y(13,-.55)],[13,y(13,-.55),25.6,y(25.6,-.55)],[2.4,FH+.5-sagAt(x,3),23.6,FH+.5-sagAt(x,23)]]){const d=[0,(y1-y0)/2,(z1-z0)/2],l=Math.hypot(d[1],d[2]);obb(b,[x0_,(y0+y1)/2,(z0+z1)/2],[.17,0,0],[0,d[2]/l*.42,-d[1]/l*.42],d,wd_,ch,q.t||0,1)}MT=0}}}
    else if(k%2===0){mem(7.5,y(7.5,-.6),18.5,y(18.5,-.6),.2)}}
  if(cons>0)for(let k=0;k<21;k++){const q=truss[k];if(q.down)continue;const x=k*2+1;MT=MATS.wx;obb(b,[x,FH+6.1-sagAt(x,13),13],[1,0,0],[0,.32,0],[0,0,.065],wd_,Math.min(1,q.ch||0),q.t||0,1);MT=0}
  upBox(b)}
