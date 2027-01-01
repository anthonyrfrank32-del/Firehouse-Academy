
/* ---------- WebGL ---------- */
const cv=$('view');let glWhy='';cv.addEventListener('webglcontextcreationerror',e=>{glWhy=e.statusMessage||''});
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,...(__E.tryN?{}:{powerPreference:'high-performance'})});
if(!gl){document.body.classList.remove('intro');throw Error('no webgl2. '+glWhy)}
/* Windows browsers draw through Direct3D. The big programs there can keep the graphics driver busy for minutes, and while it is busy nothing shows on the screen.
   So on those the game starts with the simple stand-ins, and only changes over to the big ones on its own when they have worked on this computer before */
const RND=(()=>{try{const x=gl.getExtension('WEBGL_debug_renderer_info');return String(gl.getParameter(x?x.UNMASKED_RENDERER_WEBGL:gl.RENDERER)||'')}catch{return''}})(),HOLD=/direct3d|d3d\d/i.test(RND)||__E.lite>0||__E.hold;__E.card=RND;
const HF=!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')),ANI=gl.getExtension('EXT_texture_filter_anisotropic');
const HD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;
`;
cv.addEventListener('webglcontextlost',e=>{if(__E.dead)return;e.preventDefault();__E.lost()});
const UNIT={uA:0,uC:0,uB:1,uD:1,uM:2,uAo:2,uBl:2,uN:3,uS:4,uSt:5,uV:6,uSh:7,uK3:8,uLv:9,uY:10,uVd:11,uVl:12,uWm:14,uWg:15,uWi:13,uSl:4,uOb:10,uRm:16,uN3:17};
/* Programs. Each is put together once per visit and kept. A few are big, and on some PCs the graphics driver needs minutes for them the
   first time, so those come with a simple stand-in (lt) that is ready right away. The game starts with the stand-ins and changes over,
   between two frames, when the real one is done. */
const GPU=__E.gpu(cv,gl),PSX=gl.getExtension('KHR_parallel_shader_compile'),PRG=[],PZR={5126:'1f',35664:'2f',35665:'3f',35666:'4f',5124:'1i',35667:'2i',35668:'3i',35669:'4i',35670:'1i',35676:'m4'},PZN={5126:1,35664:2,35665:3,35666:4,5124:1,35667:2,35668:3,35669:4,35670:1,35676:16};
function pMake(vs,fs){const k=vs+'\n//|\n'+fs;let c=GPU.pc.get(k);if(c)return c;const g=gl.createProgram(),hs=[];for(const[t,q]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,HD+q);gl.compileShader(h);hs.push(h);gl.attachShader(g,h)}gl.linkProgram(g);c={g,hs,U:null,A:[],e:-1};GPU.pc.set(k,c);return c}
/* The same picture with a lot less for the driver to chew on. Every function is written out in full wherever it is used, so a 3D noise made of
   8 hashes, used 41 times, was a third of the biggest program. Here it reads two numbers from a small random picture. Pictures that have only one size
   are read at that size, so the driver does not have to work out slopes inside loops */
const N3O=/float n3\(vec3 p\)\{vec3 i=floor\(p\)[^\n]*?f\.z\);\}/,N3N='uniform sampler2D uN3;float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec2 r=textureLod(uN3,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.,0.).rg;return mix(r.r,r.g,f.z);}',
 LOD0=/^(uSl|uOb|uSh|uWm|uWg|uWi|uC|uRm|uD|uV|uK3|uVl|uBl|uAo)\b/;
function slim(f){f=f.replace(N3O,N3N);let o='',i=0;for(;;){const k=f.indexOf('texture(',i);if(k<0)return o+f.slice(i);if(/\w/.test(f[k-1]||'')||!LOD0.test(f.slice(k+8,k+13))){o+=f.slice(i,k+8);i=k+8;continue}let d=1,j=k+8;while(d&&j<f.length){const c=f[j++];if(c==='(')d++;else if(c===')')d--}/* the inside can hold another one */o+=f.slice(i,k)+'textureLod('+slim(f.slice(k+8,j-1))+',0.)';i=j}}
const pDone=c=>!!c.U||(PSX?gl.getProgramParameter(c.g,PSX.COMPLETION_STATUS_KHR):true);
// the first time a program is used by this building: look up its inputs, set them all back to nothing, hand it the numbers
function pUse(c){if(c.e===__E.n)return c;c.e=__E.n;const g=c.g,was=gl.getParameter(gl.CURRENT_PROGRAM);
  if(!c.U){if(!gl.getProgramParameter(g,gl.LINK_STATUS)&&!gl.isContextLost()){const m=c.hs.map(h=>gl.getShaderInfoLog(h)||'').join(' ')+' '+(gl.getProgramInfoLog(g)||'');console.error(m);throw Error('Shader: '+m.slice(0,500))}
    c.U={};gl.useProgram(g);for(let i=0,n=gl.getProgramParameter(g,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(g,i),k=a.name.replace('[0]','');c.U[k]=gl.getUniformLocation(g,k);if(k in UNIT)gl.uniform1i(c.U[k],UNIT[k]);else c.A.push([c.U[k],a.type,a.size])}for(const h of c.hs)gl.deleteShader(h);c.hs=null}
  else{gl.useProgram(g);for(const[l,t,n]of c.A){const f=PZR[t];if(!f)continue;const z=(f[1]==='i'?new Int32Array(PZN[t]*n):new Float32Array(PZN[t]*n));if(f==='m4')gl.uniformMatrix4fv(l,false,z);else gl['uniform'+f+'v'](l,z)}}
  if(c.U.uAd)gl.uniform4fv(c.U.uAd,ADV);gl.useProgram(was);return c}
function prog(vs,fs,lt){fs=slim(fs);const o={vs,fs,c:null,l:null,q:null,get g(){return pUse(this.q||(this.q=this.c||(this.c=pMake(vs,fs)))).g},get U(){this.g;return this.q.U}};if(lt&&PSX&&!GPU.pc.get(vs+'\n//|\n'+fs)?.U)o.l=pMake(lt[0]||vs,lt[1]);else o.c=pMake(vs,fs);PRG.push(o);return o}
// called at the top of a frame, so nothing changes in the middle of one
/* ---------- bringing the full look in on Windows, one program at a time, while the game is already open. Each one is written down before it starts and crossed off
   when a picture made with it is really on the screen. If the page had to be closed in between, that one froze this computer, and it keeps its simple version from then on ---------- */
const PB={s:{},cur:null,q:[],n:0,all:0,skip:0,wait:0,fr:0,ft:16,t:[]},pbSave=()=>{try{localStorage.setItem('fg_gfx',JSON.stringify(PB.s))}catch{}};try{PB.s=JSON.parse(localStorage.getItem('fg_gfx'))||{}}catch{}/* 3 to 4: a page closed at the wrong moment used to turn that piece off for good. Everything gets another chance */if(PB.s.v===3){PB.s.v=4;PB.s.bad={};pbSave()}else if(PB.s.v!==4){PB.s={v:4};if(HOLD){__E.lite=0;try{localStorage.setItem('bsfl_lite','0')}catch{}}pbSave()}PB.s.st??={};PB.s.bad??={};PB.s.t??={};PB.s.big=0;const pbHit=k=>{const n=PB.s.st[k]=(PB.s.st[k]||0)+1;if(n>1)PB.s.bad[k]=1;/* not again until the page is opened again */__E.keep?.set('pb'+k,1)};if(PB.s.now){if(__E.n===1){const k=PB.s.now;PB.s.st[k]=(PB.s.st[k]||0)+1;if(PB.s.st[k]>1)PB.s.bad[k]=1}PB.s.now=0;pbSave()}
const pbKey=(n,s)=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return n+h.toString(36)};
/* how big each piece is once it is written out in full. The small ones go first and get timed, and a bigger one only starts when that says this computer can take it */
const PBZ={ao:60,mat21:150,mat20:200,mat41:200,mat01:220,mat00:260,mat40:360,mat50:520,mat51:520,mat10:620,mat30:720,mat31:720,mat11:900,smoke:950,air:1500,walls:2700,ground:3140,inside:3900,things:4260},pbZ=n=>PBZ[n]||900;
function pbAdd(nm,pr,vs,fs,on){const key=pbKey(nm,fs);PB.all++;if(PB.s.bad[key]||__E.keep?.get('pb'+key)){PB.skip++;return}PB.q.push({nm,pr:pbZ(nm),vs,fs,on,key})}
// seconds for the next one, going by the slowest of those already done: how long the whole screen would stand still
const pbGuess=z=>{let r=0,n=0;for(const k in PB.s.t){const s=pbZ(k);if(s<500)continue;n++;r=Math.max(r,(PB.s.t[k][1]-150)/s**1.4)}return n?Math.max(0,r)*z**1.4*1.25/1000:0};
/* the graphics card stopped while a piece was on its way in: that piece is to blame, not the rest of the graphics */
__E.pbLost=()=>{if(!PB.s.now)return false;pbHit(PB.s.now);PB.s.last=PB.cur?.nm||'';PB.s.now=0;pbSave();return true};
function pBig(){if(!HOLD||__E.lite>0||!__E.ok)return;const t=performance.now(),q=PB.cur;if(!q&&PB.fr)PB.ft=PB.ft*.8+Math.min(900,t-PB.fr)*.2;PB.fr=t;if(document.hidden)return;if(!q){if(t<PB.wait||!PB.q.length)return;PB.q.sort((a,b)=>a.pr-b.pr);const n=PB.q.shift();if(!PB.s.t[n.nm]&&pbGuess(pbZ(n.nm))>7){PB.skip++;PB.s.big++;pbSave();return}PB.cur=n;n.t0=t;n.st=0;PB.s.now=n.key;pbSave();n.c=pMake(n.vs,n.fs);return}
  if(q.st===0){if(!pDone(q.c))return;q.tc=t-q.t0;q.t1=t;q.st=1;q.on(q.c);return}if(q.st===1){q.y=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();q.st=2;return}
  if(gl.clientWaitSync(q.y,0,0)===gl.TIMEOUT_EXPIRED)return;gl.deleteSync(q.y);{/* the frames it takes to notice are not its fault */const td=Math.max(0,Math.round(t-q.t1-PB.ft*2.5));PB.t.push([q.nm,Math.round(q.tc),td]);PB.s.t[q.nm]=[Math.round(q.tc),td]}delete PB.s.st[q.key];PB.s.now=0;pbSave();PB.cur=null;PB.wait=t+350;PB.n++;if(!PB.q.length)console.info('full graphics ready',JSON.stringify(PB.t))}
addEventListener('pagehide',()=>{if(PB.s.now&&performance.now()-PB.fr<1500){PB.s.now=0;pbSave()}});
let pLite=[],pLt=0;const pReal=[];function pSwap(){pBig();if(!pLite.length||(pLt=(pLt+1)%4))return;pLite=pLite.filter(o=>{if(!pDone(o.c))return true;o.q=o.c;o.l=null;for(const f of pReal)f(o);return false})}
const tex=(t,f,w=gl.CLAMP_TO_EDGE)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(t,x);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(t,k,f);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(t,k,w);return x};
const mips=()=>{gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(ANI)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,8)};
const none=gl.createVertexArray(),bind=(n,t,x)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(t,x)};
gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
const FS=`out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;

/* ---------- noise texture baked on the GPU: r soft fractal, g char cracks, b billows, a fine grain ---------- */
const NS=`float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.13);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.3);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+57.3));}
float vn(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,w)),h1(mod(i+vec2(1,0),w)),f.x),mix(h1(mod(i+vec2(0,1),w)),h1(mod(i+vec2(1,1),w)),f.x),f.y);}
vec2 wo(vec2 p,float w){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=h2(mod(i+g,w)+3.1);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
float fb(vec2 p,float w){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p,w);p*=2.;w*=2.;a*=.5;}return s;}
`;
const nTex=tex(gl.TEXTURE_2D,gl.LINEAR,gl.REPEAT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
const bakeF=gl.createFramebuffer();
{const a=new Uint8Array(65536),d=new Uint8Array(131072);let h=7919;for(let i=0;i<65536;i++){h=(Math.imul(h,1103515245)+12345)>>>0;a[i]=h>>>16&255}for(let y=0;y<256;y++)for(let x=0;x<256;x++){const i=y*256+x;d[i*2]=a[i];d[i*2+1]=a[((y+17)&255)*256+((x+37)&255)]}const t=tex(gl.TEXTURE_2D,gl.LINEAR,gl.REPEAT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,256,256,0,gl.RG,gl.UNSIGNED_BYTE,d);gl.activeTexture(gl.TEXTURE17);gl.bindTexture(gl.TEXTURE_2D,t);gl.activeTexture(gl.TEXTURE0)}
{const Q=prog(FS,NS+`in vec2 uv;out vec4 o;void main(){vec2 w=wo(uv*16.,16.),w2=wo(uv*32.+3.,32.);float b=1.-(wo(uv*6.,6.).x*.62+wo(uv*12.,12.).x*.27+wo(uv*26.,26.).x*.16);o=vec4(clamp((fb(uv*6.,6.)-.18)*1.6,0.,1.),min((w.y-w.x)*1.3,(w2.y-w2.x)*2.4+.25),clamp(b*1.25-.1,0.,1.),fract(sin(dot(floor(uv*512.),vec2(12.9898,78.233)))*43758.5453));}`);
 gl.useProgram(Q.g);gl.bindFramebuffer(gl.FRAMEBUFFER,bakeF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,nTex,0);gl.viewport(0,0,512,512);gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindTexture(gl.TEXTURE_2D,nTex);mips()}

/* ---------- what is different about each building ----------
   Every building used to get its own set of programs, because its numbers were written into them, and a graphics card can take
   minutes to put a big program together. Now the programs are the same for every address and the numbers are handed over. */
const ADV=F32(48*4),adP=(i,...v)=>ADV.set(v.map(k=>+k||0),i*4),FLR=HOUSE.fl||(HM?[0,0,0,0,0]:[['strip','apt'].includes(BT)?BT==='strip'?5:4:1,{strip:1,shop:1,apt:2,barn:3}[BT],{strip:6,shop:1,apt:2,barn:3}[BT],{strip:2,shop:2,apt:4,barn:3}[BT],{strip:1,shop:1,apt:4,barn:3}[BT]]),ADRS=FLAT||KF?[]:HOUSE.doors.filter(d=>d.p==='front').slice(0,4);
adP(0,BN,{brick:1,metal:2,block:3,stucco:4,siding:5,wood:6}[EXT.w]||0,{metal:1,shingle:2,tar:3}[EXT.r]||0,HOUSE.shut||!HOUSE.like?1:0);adP(1,...hex(EXT.c||'#ffffff'),HOUSE.vacant?1:0);adP(2,...hex(EXT.rc||'#6d7275'),FIN||OVER?1:0);adP(3,X1,X2,ZM,FH);{const q=HOUSE.rw||[0,0,0,0,0];adP(4,...q.slice(0,4));adP(5,q[4],FLAT?1:0,TWO?1:0,TWO||FIN?1:0)}adP(6,...FLR.slice(0,4));adP(7,FLR[4],KF?1:0,OVER?1:0,BZ?1:0);
{const K=KWP,y=v=>wrpA([21,v,13])[1];adP(8,...(K?[K.xl,K.zr,K.xr,K.zf]:[0,0,42,26]));adP(9,...(K?[y(0),y(7.98)+1.2,y(7.4),y(7.98)]:[0,9.2,7.4,8]))}
adP(10,wrpA([21,FH-.6,13])[1],wrpA([21,-.04,13])[1],YB?-YB:wrpA([21,0,13])[1],wrpA([21,RMAX,13])[1]);adP(11,HM?0:BT==='barn'?0:BT==='shop'?.10:BT==='apt'?.06:.30,HM?1:0,1+YB,PY);adP(12,RFH,RMAX+.1,OVER?15.5:FLAT?10.5:14.5,FLAT?RFH-.7:RMAX+.1);if(BZ)adP(13,BZ.x0,BZ.z0,BZ.x1,BZ.z1);adP(14,HOUSE.gdoor&&BT!=='shop'&&!KF?1:0,ADRS.length,(HM||BT==='apt')&&!KF?1:0,0);
{const K=KWP;adP(15,...(K?[K.xl,42/(K.xr-K.xl),K.zr,26/(K.zf-K.zr)]:[0,1,0,1]));const k=K?K.y.slice(1).map((q,j)=>[j===K.y.length-2?1e9:q[1],K.y[j][0],K.y[j][1],(q[0]-K.y[j][0])/(q[1]-K.y[j][1])]):[[1e9,0,0,1]];if(k.length>6)throw Error('too many floors for the picture');for(let j=0;j<6;j++)adP(16+j,...(k[j]||k[k.length-1]))}
ADRS.forEach((d,i)=>adP(22+i,(d.u0+d.u1)/2,HM?29:HOUSE.porch?33.6:26,Math.max(1.9,(d.u1-d.u0)/2+.4),0));for(let i=0;i<16;i++){const r=(HOUSE.up||[])[i];adP(26+i,...(r?[r.x0,r.z0,r.x1,r.z1]:[1e6,1e6,-1e6,-1e6]))}adP(42,FH-1.2,TWO?15.9:7.95+5.6,TWO&&!OVER?1:0,0);
/* which room a spot is in, one dot of picture for every square foot: ground floor, upstairs, basement. Each dot holds the four walls */
const rmT=tex(gl.TEXTURE_2D,gl.NEAREST);{const d=new Uint8Array(42*78*4),fl=(y,L,all)=>{for(let z=0;z<26;z++)for(let x=0;x<42;x++){const r=all||L.find(r=>x+.5>=r.x0&&x+.5<r.x1&&z+.5>=r.z0&&z+.5<r.z1),k=((y+z)*42+x)*4,q=r?[r.x0,r.z0,r.x1,r.z1]:[0,0,42,26];for(let j=0;j<4;j++)d[k+j]=Math.round(q[j]*4)}},g=HOUSE.rooms.filter(r=>!r.attic&&!r.bs);fl(0,g);fl(26,TWO?UPS:[]);fl(52,g,BZ);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,42,78,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.activeTexture(gl.TEXTURE16);gl.bindTexture(gl.TEXTURE_2D,rmT);gl.activeTexture(gl.TEXTURE0)}
const HDA=`uniform vec4 uAd[48];
#define A_BT int(uAd[0].x)
#define A_VAC (uAd[1].w>.5)
#define X1_ uAd[3].x
#define X2_ uAd[3].y
#define ZM_ uAd[3].z
#define FH_ uAd[3].w
#define A_FLAT (uAd[5].y>.5)
#define A_TWO (uAd[5].z>.5)
#define A_KF (uAd[7].y>.5)
#define A_BZ (uAd[7].w>.5)
#define WB uAd[8]
#define WB2 uAd[9].xy
#define WY uAd[9].zw
#define A_HM (uAd[11].y>.5)
#define A_YB1 uAd[11].z
#define A_PY uAd[11].w
#define A_RFH uAd[12].x
#define A_RTOP uAd[12].y
`;

/* ---------- the stand-ins: plain color, plain light, nothing that takes a graphics driver more than a moment ---------- */
const LTL=`uniform vec3 uSun,uSunC,uSky,uGnd,uLC,uCam;uniform float uIn,uTic,uTime,uCut,uPxl,uFo;uniform vec4 uL[8];
vec3 lt(vec3 p,vec3 n,float ins){vec3 l=mix(mix(uGnd,uSky,n.y*.5+.5)+uSunC*max(dot(n,uSun),0.),vec3(uIn)*(.8+.16*n.y),ins);for(int i=0;i<8;i++){if(uL[i].w<=0.)continue;vec3 d=uL[i].xyz-p;l+=uLC*uL[i].w*(i<5?ins:1.-ins)/(1.+dot(d,d)*.06);}return l;}`;
const LT_MAT=[0,`in vec2 uv;out vec4 o;uniform float uK,uSide;uniform vec2 uSz;${HDA}void main(){vec2 p=uv*uSz;vec3 c=uK<.5?vec3(.27,.25,.235):uK<1.5?(uSide<.5?(int(uAd[0].y)>0?uAd[1].rgb:vec3(.80,.795,.765)):vec3(.80,.79,.74)):uK<2.5?vec3(.80,.80,.78):uK<3.5?vec3(.79,.78,.73):uK<4.5?vec3(.86,.855,.83):vec3(.52,.42,.31);if(uK<1.5&&uK>.5&&uSide<.5)c*=.86+.14*step(.08,fract(p.y/.42));if(uK>4.5)c*=.9+.1*step(.03,fract(p.y/.5));o=vec4(c,.5);}`];
const LT_PSH=[0,`in vec3 wp;in vec2 uv;out vec4 o;uniform sampler2D uA,uB,uM,uS;uniform float uShl,uGhost,uBoth,uKind;uniform vec3 uNo;${LTL}void main(){if(wp.y>uCut||uShl>.5&&dot(uCam-wp,uNo)>0.||uGhost>.5)discard;if(texture(uM,uv).r>.5)discard;bool f=gl_FrontFacing;vec4 s=texture(uS,uv);vec3 A=(f?texture(uA,uv):texture(uB,uv)).rgb,n=f?uNo:-uNo;float ins=uKind>4.5?1.:max(uBoth,f?0.:1.);if(uTic>.5){o=vec4(vec3(clamp(.1+s.g*1.4,0.,1.)),1.);return;}vec3 c=A*A*(1.-.88*clamp(max(s.r,s.b),0.,1.))*(1.-.4*s.a);o=vec4(c*lt(wp,n,ins)+vec3(3.,.55,.06)*smoothstep(.45,.85,s.g)*.6,1.);}`];
const LT_BSH=[0,`in vec3 wp,no,co;flat in vec3 no0;flat in vec2 vYw;in vec4 st;out vec4 o;uniform sampler2D uLv;uniform float uShl,uYel,uInO,uCh,uHt;uniform vec2 uFlr;uniform float uTal;uniform vec4 uPk;${HDA}${LTL}void main(){if(uCut<900.&&wp.x>WB.x-2.2&&wp.x<WB.z+2.2&&wp.z>WB.y-2.2&&wp.z<WB.w+7.&&wp.y>uCut)discard;if(uShl<3.5&&(uShl>2.5?wp.y>uFlr.x+1.1&&length(wp.xz-uPk.xy)<60.:uShl>1.5&&wp.y>uFlr.x+1.1))discard;float z=floor(st.w+.01),mt=floor(z*.5),ins=max(z-mt*2.,uInO);vec3 c=co,n=normalize(no);if(co.r<-3.5)c=vec3(.09,.11,.13);bool dc=mt>15.5&&mt<17.5;if(dc){vec4 d=texture(uLv,st.xy);if(d.a<.5)discard;c=d.rgb*(co.r<-.5?vec3(1.):co);}if(uYel>.5&&!dc&&c.r>.45&&c.g<.2&&c.b<.2)c=vec3(.72,.86,.08);else if(uYel>.5&&!dc&&min(c.r,min(c.g,c.b))>.7)c=vec3(.05);float ch=dc||co.r<-3.5||mt>19.5&&mt<22.5?0.:clamp(max(st.x,uCh),0.,1.);if(uTic>.5){o=vec4(vec3(clamp(.12+max(st.y,uHt)*.0016,0.,1.)),1.);return;}c=c*c*(1.-.88*ch);if(mt>24.5&&mt<25.5){o=vec4(co*2.2,1.);return;}o=vec4(c*lt(wp,n,ins),1.);}`];
const LT_GSH=[0,`in vec3 wp,hN;in vec2 hS;out vec4 o;uniform sampler2D uN,uWm,uWg;uniform highp sampler2D uWi;uniform float uNight,uSnow,uOv,uLk,uHil;uniform vec4 uRd,uWw,uWb;${HDA}${LTL}
vec4 wInv(vec2 p){vec2 q=(p-uWb.xy)/uWb.z;ivec2 i=clamp(ivec2(floor(q)),ivec2(0),textureSize(uWi,0)-2);vec2 f=clamp(q-vec2(i),0.,1.);return mix(mix(texelFetch(uWi,i,0),texelFetch(uWi,i+ivec2(1,0),0),f.x),mix(texelFetch(uWi,i+ivec2(0,1),0),texelFetch(uWi,i+ivec2(1,1),0),f.x),f.y);}
float wk(int c,int r,bool v){if(c<0||r<0||c>14||r>36)return 0.;vec4 t=texelFetch(uWg,ivec2(c,r),0);return floor((v?t.g:t.r)*255.+.5);}float hw(float k){return k<.5?-99.:k<1.5?10.:k<2.5?13.:18.;}
void main(){vec2 p=wp.xz;if(A_BZ&&p.x>uAd[13].x&&p.x<uAd[13].z&&p.y>uAd[13].y&&p.y<uAd[13].w)discard;if(uTic>.5){o=vec4(vec3(.16),1.);return;}float a=textureLod(uN,p*.021,0.).r;vec3 c=mix(vec3(.062,.092,.028),vec3(.098,.135,.042),a);float r=0.,d=1e3,cd=0.,gk=1.;
 if(uWw.w>.5){vec4 v=wInv(p+uWw.xy);vec2 W=p+uWw.xy+v.xy;vec4 m=textureLod(uWm,clamp(W,vec2(3.),vec2(8957.,8920.))/vec2(8960.,8928.),0.);c=mix(c,vec3(.33,.28,.17),smoothstep(.18,.30,m.r));float b=textureLod(uN,p*.13,0.).r,fn=1.-smoothstep(.5,1.6,abs(uPxl)-1.),j=min(abs(mod(W.x,10.)-5.),abs(mod(W.y,10.)-5.));float ty=floor(texelFetch(uWm,ivec2(clamp(W,vec2(3.),vec2(8957.,8920.))/5.),0).a*12.75+.5);if(ty>1.5&&ty<2.5)c=vec3(.36,.27,.085)*(.8+.3*a);else if(ty>2.5&&ty<3.5)c=vec3(.085,.125,.032)*(.8+.3*a);else if(ty>3.5&&ty<4.5)c=vec3(.155,.100,.052)*(.8+.3*a);c=mix(c,vec3(.36,.35,.33)*(.80+.28*b)*mix(1.,mix(.66,1.,smoothstep(0.,.14,j)),fn),smoothstep(.46,.54,m.g));c=mix(c,vec3(.078)*(.8+.35*b),smoothstep(.46,.54,m.b));c=mix(c,vec3(.022,.115,.16),smoothstep(.60,.70,m.r));
  int cb=clamp(int(floor(W.x/640.)),0,13),rn=clamp(int(floor((W.y-124.)/248.+.5)),0,35),cn=clamp(int(floor(W.x/640.+.5)),0,14),rs=clamp(int(floor((W.y-124.)/248.)),0,35);float k1=wk(cb,rn,false),k2=wk(cn,rs,true),e1=abs(W.y-float(rn)*248.-124.)*v.w,e2=abs(W.x-float(cn)*640.)*v.z,d1=e1-hw(k1),d2=e2-hw(k2);d=min(d1,d2);bool h1=d1<d2;float kk=h1?k1:k2,ee=h1?e1:e2,q=h1?W.x:W.y,w0=kk>2.5?.5:5.2,w1=kk>2.5?12.:10.2;if(kk>1.5&&d>w0&&d<w1)c=vec3(.40,.39,.37)*(.8+.28*b)*mix(1.,mix(.55,1.,smoothstep(0.,.14,abs(mod(q,5.)-2.5))),fn);if(max(d1,d2)>14.)cd=kk>2.5?smoothstep(.12,.0,abs(ee-.45)-.2):step(ee,.26)*step(14.,mod(q,kk<1.5?40.:24.));else cd=0.;cd*=1.-smoothstep(1.6,3.4,abs(uPxl)-1.);gk=.75+.4*b;}
 else d=abs(p.y-uRd.x)-uRd.y;c=mix(c,mix(vec3(.064)*gk,vec3(.55,.36,.045),cd),smoothstep(.2,-.2,d));if(uSnow>.1&&d>0.)c=mix(c,vec3(.74,.77,.82),min(uSnow*1.3,1.));
 vec3 hz=mix(vec3(.66,.74,.80),vec3(.40,.43,.46),uOv)*mix(vec3(1.),vec3(.02,.028,.05),uNight);o=vec4(mix(c*lt(wp,uHil>.5?normalize(hN):vec3(0.,1.,0.),0.),hz,abs(uPxl)>.5?0.:smoothstep(130.,640.,length(p-uCam.xz))*.8),1.);}`];
const LT_VSH=[0,`in vec2 uv;layout(location=0)out vec4 o;layout(location=1)out vec4 o2;uniform sampler2D uC;void main(){o=vec4(texture(uC,uv).rgb,1.);o2=vec4(0.);}`];
const LT_QSH=[`layout(location=0)in vec2 q;layout(location=1)in vec4 a;layout(location=2)in vec4 b;layout(location=3)in vec4 e;layout(location=4)in vec4 d0;uniform mat4 uVP;uniform vec3 uRt,uUp;out vec2 uv;out vec4 vb,ve;void main(){bool f=e.w>.5;vec3 p=a.xyz+uRt*q.x*a.w+uUp*q.y*a.w*(f?1.5:1.);if(f)p+=vec3(0.,a.w*1.2,0.);gl_Position=uVP*vec4(p,1.);uv=q;vb=b;ve=e;}`,
`in vec2 uv;in vec4 vb,ve;out vec4 o;uniform float uPxl;uniform sampler2D uN;uniform float uTime;void main(){float r=dot(uv,uv);if(r>1.)discard;float n=textureLod(uN,uv*.2+ve.xy+vec2(0.,-uTime*.4),0.).r;if(ve.w>.5){float h=clamp((1.-r)*1.2+n-.55-vb.y*.5,0.,1.);if(h<.05)discard;if(uPxl>.5)o=vec4(h*1.3,0.,0.,0.);else o=vec4(mix(vec3(1.2,.2,.02),vec3(4.,2.,.5),h)*h,h*.6);}else{float a=clamp((1.-r)*1.3+n-.8,0.,1.)*vb.z;vec3 c=mix(vec3(.30),vec3(.02),clamp(ve.z,0.,1.));if(uPxl>.5)o=vec4(0.,a,a*c.r,a);else o=vec4(c*a,a);}}`];

/* ---------- building materials, painted once per surface at 24 pixels a foot. rgb colour, a relief ---------- */
const MAT=prog(FS,`float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.13);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.3);}
in vec2 uv;out vec4 o;uniform vec2 uSz;uniform vec3 uO,uU,uW,uNo;uniform float uK,uSide,uIns,uCn;uniform vec4 uR[28];uniform float uRt[28];uniform int uRn;
${HDA}#define BT A_BT
#define EX int(uAd[0].y)
#define XR int(uAd[0].z)
#define EC uAd[1].rgb
#define RC uAd[2].rgb
#define SHUT (uAd[0].w>.5)
uniform sampler2D uN;
#define S smoothstep
// both kinds of noise are read from the picture made above. Working them out here every time is what took a PC minutes to put together
float N(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uN,(i+f+.5)/512.,0.).a;}float F(vec2 p){return textureLod(uN,p/6.,0.).r*.625+.18;}
float ln(float x,float w){return 1.-S(0.,w,abs(x));}
vec4 osb(vec2 p){float a=0.;vec3 c=vec3(.66,.51,.33);for(int i=0;i<3;i++){float t=float(i)*1.1+.3;vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*p;vec2 g=floor(q*vec2(2.6,9.));a+=h1(g+float(i)*17.);}a/=3.;c*=.72+a*.55;return vec4(c,.45+a*.2);}
vec4 wood(vec2 p,vec3 c){float g=F(vec2(p.x*.7,p.y*11.)),r=sin((p.y*9.+F(p*vec2(.35,1.6))*7.)*3.);return vec4(c*(.74+g*.42+r*.035),.5+g*.12);}
vec4 blk(vec2 p,vec3 k);vec4 rib(vec2 p,vec3 k);vec4 bricks(vec2 p);
vec4 room(vec3 w,float a,float y){ // wall finish of the room at w
 int r=w.x<X1_?0:w.x<X2_?(w.z<ZM_?1:2):(w.z>=ZM_?3:4);int st=w.y>8.?9:int(r<4?uAd[4][r]:uAd[5].x);if(st==1)return blk(vec2(a,y),y<4.1?vec3(.60,.64,.66):vec3(.80,.80,.77));if(st==4)return rib(vec2(a,y)*vec2(.75,1.),vec3(.78,.79,.78));if(st==6){vec4 b=bricks(vec2(a,y));b.rgb*=vec3(1.05,1.1,1.1);return b;}
 if(st==2){vec2 q=vec2(a,y),f=abs(fract(q/.333)-.5)*.333;float g=.1665-max(f.x,f.y);vec4 c=vec4(mix(vec3(.60,.60,.58),vec3(.88,.89,.87)*(.96+.05*h1(floor(q/.333))),S(.004,.014,g)),.45+.3*S(.0,.03,g));if(y>6.)c=vec4(vec3(.84,.84,.81)*(.97+.04*F(q)),.5);return c;}
 if(st==7){float g=fract(a/.5);vec4 c=y<3.2?wood(vec2(y*2.+floor(a/.5)*3.7,a*2.),vec3(.40,.25,.14)):vec4(vec3(.70,.60,.44)*(.95+.06*F(vec2(a,y))),.5);if(y<3.2)c.rgb*=mix(.5,1.,S(.0,.05,min(g,1.-g)));if(abs(y-3.25)<.12)c=vec4(vec3(.32,.19,.10),.9);return c;}
 if(st==9){float ui=0.;for(int i=0;i<16;i++){vec4 b=uAd[26+i];if(w.x>=b.x&&w.x<b.z&&w.z>=b.y&&w.z<b.w){ui=float(i+1);break;}}float u=h1(vec2(ui,7.));vec3 k=u<.33?vec3(.78,.76,.70):u<.66?vec3(.70,.74,.75):vec3(.76,.72,.72);vec4 c=vec4(k*(.975+.05*F(vec2(a,y)*.6)),.5+(N(vec2(a,y)*26.)-.5)*.035);if(y<.46){float t=S(.0,.05,.46-y);c=vec4(vec3(.89,.88,.84)*(y<.03?.35:1.),.55+t*.25);}else if(y<.52)c.rgb*=.8;return c;}
 if(BT==4){float b=floor(w.y/.6);return vec4(wood(vec2(a+b*3.1,w.y*1.7),vec3(.46,.34,.22)).rgb*mix(.3,1.,S(.0,.04,min(fract(w.y/.6),1.-fract(w.y/.6))*.6)),.5);}vec4 c;float pe=N(vec2(a,y)*26.)*.5+N(vec2(a,y)*60.)*.5;
 if(r==0&&BT==0||BT==2&&r<3&&st==0||st==5){float sx=abs(fract(a/4.+.5)-.5)*4.,sy=abs(y-4.),m=max(1.-S(.14,.3,sx),1.-S(.14,.3,sy))*(.75+.25*N(vec2(a,y)*3.));c=vec4(mix(vec3(.66,.64,.60),vec3(.85,.84,.80),m)*(.95+.08*F(vec2(a,y))),.5+m*.03);float d=length(vec2(sx-.0,abs(fract(y/1.1)-.5)*1.1));c.rgb=mix(c.rgb,vec3(.86),1.-S(.05,.09,d));}
 else{vec3 k=r==1?vec3(.83,.84,.80):r==2?vec3(.79,.755,.685):r==3?vec3(.70,.735,.765):vec3(.72,.755,.70);c=vec4(k*(.975+.05*F(vec2(a,y)*.6)),.5+pe*.035);
  if(BT==1&&r==0&&y<4.2){vec2 q=vec2(a,y),f=abs(fract(q/.5)-.5)*.5;float g=.25-max(f.x,f.y);c=vec4(mix(vec3(.55,.54,.50),y>3.8?vec3(.45,.10,.08):vec3(.88,.86,.80)*(.95+.08*h1(floor(q/.5))),S(.004,.016,g)),.45+.3*S(.0,.03,g));}if(BT==0&&r==1&&w.z<1.&&y>3.&&y<4.85){vec2 q=vec2(a,y-3.);float rw=floor(q.y/.25);q.x+=mod(rw,2.)*.25;vec2 f=abs(fract(q/vec2(.5,.25))-.5)*vec2(.5,.25);float g=min(.25-f.x,.125-f.y);c=vec4(mix(vec3(.62,.61,.58),vec3(.90,.91,.89)*(.96+.06*h1(vec2(floor(q.x/.5),rw))),S(.008,.02,g)),.4+.3*S(.0,.035,g));}
  if(y<.46&&st==0){float t=S(.0,.05,.46-y);c=vec4(vec3(.89,.88,.84)*(y<.03?.35:1.)*(y>.40?.93:1.),.55+t*.25);}else if(y<.52)c.rgb*=.8;
  float ox=abs(fract((a+2.5)/7.)-.5)*7.;if(ox<.14&&abs(y-1.35)<.21){c=vec4(vec3(.9,.89,.86),.7);if(abs(abs(y-1.35)-.09)<.05&&ox<.07)c.rgb*=.72;}}
 return c;}
vec4 shingle(vec2 p){float e=.42,rw=floor(p.y/e),fy=fract(p.y/e);float x=p.x+h1(vec2(rw,1.))*7.;float g=floor(x/.92),fx=fract(x/.92),cut=.35+.45*h1(vec2(g,rw));float tb=step(cut,fx),id=h1(vec2(g*2.+tb,rw+9.));
 float lam=h1(vec2(g,rw+31.))>.35?tb:1.-tb;vec3 a=mix(vec3(.185,.178,.176),vec3(.315,.29,.262),id*id*.9+.1*F(p*.5));a*=.86+.2*F(p*.22+7.);float gr=h1(floor(p*24.));a*=.80+gr*.42;
 float edge=min(abs(fx-cut),min(fx,1.-fx))*.92;a*=mix(.62,1.,S(.0,.035,edge));a*=mix(.38,1.,S(.0,.16,1.-fy));a*=lam>.5?1.05:.9;return vec4(a,.25+(1.-fy)*.45+lam*.14+gr*.05);}
vec4 bricks(vec2 p){float h=.225,w=.70,rw=floor(p.y/h);vec2 q=vec2(p.x+mod(rw,2.)*w*.5,p.y);float hd=step(5.5,mod(rw,6.5));float ww=hd>.5?.35:w;vec2 i=vec2(floor(q.x/ww),rw),f=vec2(fract(q.x/ww)*ww,fract(q.y/h)*h);float m=min(min(f.x,ww-f.x),min(f.y,h-f.y)),k=h1(i);vec3 b=EX==1?EC*mix(.70,1.02,k*k)*(.80+.34*F(p*7.)):mix(vec3(.40,.17,.12),vec3(.58,.28,.20),k*k)*(.82+.3*F(p*7.));b=mix(b,EX==1?EC*vec3(.60,.62,.66):vec3(.24,.13,.11),step(.90,h1(i+9.)));float mo=S(.012,.03,m);vec3 c=mix(vec3(.60,.57,.52)*(.85+.25*N(p*30.)),b,mo);c*=.88+.14*S(0.,2.5,p.y);return vec4(c,.35+.4*mo+.1*k);}
vec4 blk(vec2 p,vec3 k){float h=.667,w=1.333,rw=floor(p.y/h);vec2 q=vec2(p.x+mod(rw,2.)*w*.5,p.y),f=vec2(fract(q.x/w)*w,fract(q.y/h)*h);float m=min(min(f.x,w-f.x),min(f.y,h-f.y)),i=h1(vec2(floor(q.x/w),rw));vec3 c=k*(.90+.08*i+.10*F(p*3.)+.06*N(p*40.));float mo=S(.01,.035,m);return vec4(c*mix(.74,1.,mo),.4+.35*mo);}
vec4 rib(vec2 p,vec3 k){float r=abs(fract(p.x)-.5);vec3 c=k*(.90+.12*F(p*vec2(.6,.12))+.03*N(p*20.));float b=1.-S(.07,.13,r);c*=mix(.97,1.08,b);c*=mix(.62,1.,S(.0,.028,abs(r-.12)));float s=abs(fract(p.y/12.+.02)-.5)*12.;c*=mix(.7,1.,S(.0,.03,s));return vec4(c,.4+.45*b);}
vec4 siding(vec2 p){if(EX==1)return bricks(p);if(EX==6){float e=.94,rw=floor(p.y/e),fy=fract(p.y/e),h=h1(vec2(rw,7.)),gr=F(vec2(p.x*1.1+rw*9.,p.y*9.)),cu=sqrt(max(0.,1.-pow(abs(fy-.5)*2.,2.)));vec3 c=EC*(.72+.5*gr)*(.84+.3*h);c*=mix(.34,1.12,cu)*(1.+.25*(fy-.5));c=mix(vec3(.42,.37,.29),c,S(.0,.10,min(fy,1.-fy)));c*=.86+.16*S(0.,2.2,p.y);return vec4(c,.2+cu*.6);}if(EX==2){vec4 c=rib(p,EC);c.rgb*=.82+.2*S(0.,2.2,p.y+F(p*.7));return c;}if(EX==3){vec4 c=blk(p,EC);c.rgb*=.85+.17*S(0.,2.5,p.y+F(p*.7));return c;}if(EX==4){vec3 c=EC*(.93+.07*F(p*2.)+.06*N(p*34.));vec2 j=abs(fract(p/vec2(10.5,4.))-.5)*vec2(10.5,4.);c*=mix(.72,1.,S(.0,.05,min(5.25-j.x,2.-j.y)));c*=.88+.14*S(0.,2.2,p.y+F(p*.7));return vec4(c,.5+.1*N(p*34.));}if(BT==4&&EX==0){float x=p.x/.72,i=floor(x),f=fract(x);float g=F(vec2(p.y*.9,p.x*9.+i*3.));vec3 c=vec3(.40,.075,.055)*(.72+.4*g)*(.9+.16*h1(vec2(i,2.)));c=mix(c,vec3(.33,.27,.23),S(.60,.78,F(p*vec2(1.3,.35)+i))*.45);float bt=1.-S(.09,.12,abs(f-.5));c*=mix(1.,1.12,bt);c*=mix(.45,1.,S(.0,.03,abs(abs(f-.5)-.11)));return vec4(c,.4+.4*bt);}if(uCn>2.5&&EX==0)return bricks(p);float e=uCn>1.5?.33:uCn>.5?.67:.42,rw=floor(p.y/e),fy=fract(p.y/e);float s=abs(fract((p.x+rw*5.3)/12.)-.5)*12.;float gr=F(vec2(p.x*1.3,p.y*20.));vec3 c=(EX==5?EC:uCn>1.5?vec3(.735,.70,.58):uCn>.5?vec3(.70,.755,.76):vec3(.80,.795,.765))*(.95+.07*gr)*(uCn>1.5?.86+.2*F(p*vec2(.8,5.)):1.)*(.97+.05*h1(vec2(rw,3.)));c*=mix(.42,1.,S(.0,.11,1.-fy));c*=mix(.7,1.,S(.0,.02,s));c*=.9+.12*S(.0,2.5,p.y+F(p*.8)*1.2);return vec4(c,.2+(1.-fy)*.6+gr*.03);}
vec4 plank(vec2 q){float rw=floor(q.y/.36),x=q.x+h1(vec2(rw,5.))*9.,bd=floor(x/4.5),k=h1(vec2(bd,rw));vec4 c=wood(vec2(q.x+k*40.,q.y*1.4+k*13.),mix(vec3(.48,.325,.195),vec3(.62,.435,.27),k));float m=min(min(fract(q.y/.36),1.-fract(q.y/.36))*.36,min(fract(x/4.5),1.-fract(x/4.5))*4.5);c.rgb*=mix(.42,1.,S(.0,.022,m));c.a=.5;return c;}
void main(){vec2 p=uv*uSz;vec3 w=uO+uU*p.x+uW*p.y;vec4 c=vec4(.5);bool fr=uSide<.5;
 if(uK<.5){if(!fr&&uAd[2].w>.5){c=vec4(vec3(.84,.83,.80)*(.95+.05*F(p)),.5);}else if(fr&&XR==1){c=rib(p.xy,RC);c.a*=.9;}else if(fr&&BT==4&&XR==0){float r=abs(fract(p.x/.75)-.5)*.75;c=vec4(vec3(.50,.53,.55)*(.85+.2*F(p*vec2(.6,.2))),.3+.6*(1.-S(.03,.08,r)));c.rgb=mix(c.rgb,vec3(.40,.20,.12),S(.62,.8,F(p*vec2(.9,.25)+4.))*.6);c.rgb*=mix(.7,1.,S(.0,.04,abs(r-.09)));}else if(fr&&(BT==1||BT==2)&&XR!=2){float g=h1(floor(p*24.));c=vec4(vec3(.30,.295,.285)*(.72+.5*g)*(.85+.3*F(p*.4)),.4+g*.15);float s=abs(fract(p.y/3.)-.5)*3.;c.rgb*=mix(.72,1.,S(.0,.05,s));}else if(fr){c=shingle(vec2(p.x,p.y*1.118));if(XR==2)c.rgb*=RC*3.6;float rd=p.y-uSz.y;if(rd>-.55){float t=fract(p.x/.9);c.rgb*=mix(.5,1.05,S(0.,.12,t));c.a=.8;}}
  else{float rs=uCn<.5?2.:1.333;if(uCn<.5){c=osb(vec2(p.x,p.y*1.118));float s=abs(fract(p.y*1.118/4.)-.5)*4.;c.rgb*=mix(.35,1.,S(0.,.03,abs(s)));}else{float y_=p.y*1.118/.56,b=floor(y_);c=wood(vec2(p.x+b*7.3,p.y*1.118*1.6),mix(vec3(.50,.37,.23),vec3(.62,.47,.30),h1(vec2(b,3.))));float s=abs(fract(y_)-.5);c.rgb*=mix(.18,1.,1.-S(.46,.49,s));}float r=abs(fract(p.x/rs)-.5)*rs+1.-rs*.5;r=1.-r;if(r<.075){c=wood(vec2(p.y,p.x*3.),vec3(.70,.53,.33));c.a=.95;}else c.rgb*=mix(.45,1.,S(.075,.42,r));}}
 else if(uK<1.5){if(fr){c=siding(p);float ed=min(p.x,uSz.x-p.x);if(BT==1||BT==2||EX==6||EX>0&&EX<5)ed=9.;if(ed<.36){c=vec4(vec3(.90,.895,.87)*(.97+.04*F(p)),.75);if(ed>.33)c.rgb*=.7;}
   if(uSz.y>FH_+1.){vec2 q=vec2(p.x-13.,p.y-FH_-3.6);if(!A_FLAT)if(abs(q.x)<.95&&abs(q.y)<1.15){c=vec4(vec3(.90,.895,.87),.8);if(abs(q.x)<.75&&abs(q.y)<.95){float l=fract(q.y/.17);c=vec4(vec3(.80,.79,.76)*mix(.22,1.,S(.0,.55,l)),.4+l*.3);}}}
   else if(p.y>FH_-.45&&BT!=1&&BT!=2)c=vec4((EX==6?EC*.8:vec3(.90,.895,.87))*(p.y<FH_-.4?.6:1.),.8);if(p.y<.16){c.rgb*=.55;}}
  else if(p.y>=FH_){c=osb(p);float r=1.-abs(fract(p.x/1.333)-.5)*2.;r*=.667;if(r<.07){c=wood(vec2(p.y,p.x*3.),vec3(.72,.55,.35));c.a=.95;}else c.rgb*=mix(.45,1.,S(.07,.4,r));}
  else c=room(w-uNo*.5,p.x,p.y>8.?p.y-8.:p.y);}
 else if(uK<2.5){vec2 g=vec2(1.8,1.75),q=fract(p/g)*g,d=min(q,g-q);float m=min(d.x,d.y);vec3 k=vec3(.86,.862,.85);
  if(fr){float b=S(.16,.22,m)-S(.30,.42,m)*.65;c=vec4(k*(.98+.02*F(p*2.)),.35+b*.6);c.rgb*=m>.15&&m<.235?.86:1.;float s=min(q.y,g.y-q.y);c.rgb*=mix(.35,1.,S(.0,.028,s));c.rgb*=.93+.07*S(0.,1.5,p.y);if(abs(p.x-4.5)<.28&&abs(p.y-1.0)<.06)c=vec4(vec3(.12),.9);}
  else{c=vec4(vec3(.58,.59,.60)*(.94+.1*F(p*vec2(1.,6.))),.4);c.rgb*=mix(.4,1.,S(.0,.03,min(q.y,g.y-q.y)));float r=abs(fract(p.x/3.)-.5)*3.;if(r>1.4){c.rgb=vec3(.70,.71,.72);c.a=.9;}}}
 else if(uK<3.5)c=room(w+uNo*(fr?.5:-.5),p.x,p.y);
 else if(uK<4.5){if(fr&&uAd[5].w>.5&&uO.y<9.)c=plank(vec2(p.x,26.-p.y));else if(fr){float j=1.-abs(fract(p.x/2.)-.5)*2.;c=vec4((uIns<.5?vec3(.56,.55,.53):vec3(.80,.47,.50))*(.58+.68*F(p*2.6))*(.82+.3*N(p*14.)),.3+.6*F(p*3.));if(uIns>.5)c.rgb*=mix(.5,1.,S(.075,.3,j));if(j<.075&&(uIns>.5||F(p*1.3)<.40)){c=wood(vec2(p.y,p.x*3.),vec3(.68,.51,.32));c.a=.8;}}
  else if(BT==1||BT==2){vec2 g=abs(fract(p/vec2(4.,2.))-.5)*vec2(4.,2.);float m=min(2.-g.x,1.-g.y),n=N(p*30.);c=vec4(vec3(.80,.80,.77)*(.9+.1*F(p*.6))*(n>.72?.78:1.),.5);c.rgb*=mix(.72,1.,S(.03,.06,m));if(m<.035)c=vec4(vec3(.88),.6);}
  else{float t=N(p*18.)*.6+N(p*41.)*.4;c=vec4(vec3(.87,.865,.845)*(.96+.05*F(p*.4)),.45+t*.12);}}
 else{vec2 q=vec2(p.x,26.-p.y);int fm=int(q.x<X1_?uAd[6].x:q.x<X2_?(q.y<ZM_?uAd[6].y:uAd[6].z):(q.y>=ZM_?uAd[6].w:uAd[7].x));
  if(fm==2||fm==6){vec2 i=floor(q);float k=h1(i),n=F(q*3.+k*7.);c=vec4((fm==6?mix(vec3(.62,.60,.58),vec3(.30,.31,.33),mod(i.x+i.y,2.)):mix(vec3(.70,.69,.64),vec3(.66,.66,.63),k))*(.86+.2*n),.55);vec2 g=abs(fract(q)-.5);c.rgb*=mix(.8,1.,S(.0,.012,.5-max(g.x,g.y)));}
  else if(fm==5){vec2 g=vec2(.5),i=floor(q/g),f=abs(fract(q/g)-.5)*g;float m=.25-max(f.x,f.y);c=vec4(mix(vec3(.33,.30,.28),vec3(.36,.235,.19)*(.86+.28*h1(i))*(.88+.24*F(q*4.)),S(.008,.02,m)),.4+.2*S(.0,.02,m));}
  else if(fm==3){float f=F(q*.9),s=F(vec2(q.x*7.+F(q*2.)*3.,q.y*7.));c=vec4(mix(vec3(.30,.235,.17),vec3(.55,.45,.25),S(.42,.66,s*.7+f*.35))*(.7+.45*f),.3+s*.4);}
  else if(fm==4){float t=N(q*21.)*.5+N(q*46.)*.5;c=vec4(vec3(.50,.47,.43)*(.72+.46*t)*(.93+.12*F(q*.7)),.3+t*.55);}
  else if(fm==7)c=plank(q);
  else if(fm==8){vec2 g=fract(q)-.5;float m=.5-max(abs(g.x),abs(g.y)),k=h1(floor(q));c=mix(vec4(vec3(.45,.43,.40),.3),vec4(vec3(.71,.68,.62)*(.90+.12*k)*(.92+.14*F(q*2.3+k*9.)),.55),S(.015,.035,m));}
  else if(fm==1||q.x<13.){float f=F(q*.55);c=vec4(vec3(.50,.49,.475)*(.80+.34*f)*(.96+.07*h1(floor(q*24.))),.5);float j=min(abs(q.x-6.5),abs(q.y-13.));c.rgb*=mix(.4,1.,S(.0,.045,j));c.a-=.3*(1.-S(0.,.06,j));float o1=length(q-vec2(6.6,19.5)+F(q*1.7)*1.2);c.rgb*=mix(.55,1.,S(.3,1.3,o1));}
  else if(q.x<29.&&q.y<13.){vec2 g=fract(q)-.5;float m=.5-max(abs(g.x),abs(g.y));float k=h1(floor(q));c=vec4(vec3(.71,.68,.62)*(.90+.12*k)*(.92+.14*F(q*2.3+k*9.)),.55);c=mix(vec4(vec3(.45,.43,.40),.3),c,S(.015,.035,m));}
  else if(q.x<29.){float rw=floor(q.y/.36),x=q.x+h1(vec2(rw,5.))*9.,bd=floor(x/4.5),k=h1(vec2(bd,rw));c=wood(vec2(q.x+k*40.,q.y*1.4+k*13.),mix(vec3(.48,.325,.195),vec3(.62,.435,.27),k));float m=min(min(fract(q.y/.36),1.-fract(q.y/.36))*.36,min(fract(x/4.5),1.-fract(x/4.5))*4.5);c.rgb*=mix(.42,1.,S(.0,.022,m));c.a=.5-.25*(1.-S(0.,.03,m));
   vec2 r=abs(q-vec2(22.8,19.7))-vec2(4.3,2.8);float e=max(r.x,r.y);if(e<0.){float n=.82+.3*N(q*22.);vec3 k2=e>-.35?vec3(.30,.31,.34):e>-.48?vec3(.74,.70,.62):vec3(.60,.565,.50);vec2 t=abs(fract(q*.75+vec2(0.,.5*floor(q.x*.75)))-.5);if(e<-.6)k2=mix(k2,vec3(.42,.42,.44),(1.-S(.03,.05,abs(t.x+t.y-.32)))*.7);c=vec4(k2*n,.62+.2*N(q*30.));}else c.rgb*=mix(.6,1.,S(.0,.22,e));}
  else{vec3 k=q.y>=13.?vec3(.60,.565,.52):vec3(.545,.56,.555);float t=N(q*21.)*.5+N(q*46.)*.5;c=vec4(k*(.72+.46*t)*(.93+.12*F(q*.7)),.3+t*.55);}}
 // casings, shutters, thresholds
 if(uK<1.5||uK>2.5&&uK<3.5)for(int i=0;i<uRn;i++){vec4 r=uR[i];vec2 q=vec2(p.x-(r.x+r.y)*.5,p.y-(r.z+r.w)*.5),h=vec2(r.y-r.x,r.w-r.z)*.5,d=abs(q)-h;float t=uRt[i];if(BT!=1&&BT!=2&&BT!=4&&SHUT&&t>.5&&t<1.5&&p.y<FH_&&fr&&uK<1.5){float s=abs(q.x)-h.x-.42;if(s>0.&&s<1.25&&abs(q.y)<h.y+.3){float l=fract(p.y/.16),b=min(min(s,1.25-s),h.y+.3-abs(q.y));c=b<.14?vec4(vec3(.17,.185,.20),.8):vec4(vec3(.155,.17,.185)*mix(.35,1.15,S(0.,.7,l)),.4+.3*l);}}
  float e=max(d.x,d.y),cw=t>2.5?.42:.34;if(e<cw&&(t<1.5||q.y>-h.y-.02)){float b=S(0.,.05,cw-e)*S(-.02,.06,e);c=vec4((BT==1||BT==2?vec3(.16,.17,.18):vec3(.905,.90,.875))*(.97+.03*F(p*3.))*mix(.72,1.,S(0.,.03,cw-e)),.55+b*.4);if(t<1.5&&d.y>0.&&q.y<0.&&fr){c.rgb*=1.03;c.a=1.;}}else if(e<cw+.1&&e>0.&&(t<1.5||q.y>-h.y))c.rgb*=mix(.6,1.,S(cw,cw+.1,e));}
 o=vec4(clamp(c.rgb,0.,1.),clamp(c.a,0.,1.));}`,LT_MAT);
let insul=0;
const KN={roof:0,wall:1,steel:2,part:3,dry:4,floor:5};
const MTP=new Map();function matP(k,s){if(!MAT.l||!HOLD)return MAT;/* only the kind of surface is written in. The building's own numbers are handed over, or every new kind of building would leave 11 more programs on the graphics card */const key=k+','+s;let o=MTP.get(key);if(o)return o;const f=v=>v.toFixed(1),fs=MAT.fs.replace('uniform float uK,uSide,uIns,uCn;',`uniform float uIns,uCn;const float uK=${f(k)},uSide=${f(s)};`);
  o={q:null,get g(){return pUse(this.q||(this.q=MAT.l)).g},get U(){this.g;return this.q.U}};MTP.set(key,o);const c=GPU.pc.get(MAT.vs+'\n//|\n'+fs);if(c&&pDone(c))o.q=c;else pbAdd('mat'+k+s,4,MAT.vs,fs,c=>{o.q=c;for(const a of panels){if(KN[a.kind]!==k)continue;if(!s){const T=a.tA,same=a.tB===T;a.tA=bakeMat(a,0);if(same)a.tB=a.tA;gl.deleteTexture(T)}else if(a.tB!==a.tA){const T=a.tB;a.tB=bakeMat(a,1);gl.deleteTexture(T)}}});return o}
function bakeMat(a,side){const t=tex(gl.TEXTURE_2D,gl.LINEAR),W=a.w*24,H=a.h*24;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,bakeF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,W,H);bind(3,gl.TEXTURE_2D,nTex);const MP=matP(KN[a.kind],side);gl.useProgram(MP.g);const U=MP.U,R_=[],K=[];
  for(const q of HOUSE.wins)if(P[q.p]===a){R_.push(q.u0,q.u1,q.v0,q.v1);K.push(1)}for(const q of[...HOUSE.doors,...HOUSE.gaps])if(P[q.p]===a){R_.push(q.u0,q.u1,0,q.v1);K.push(2)}if(a.n==='front'&&HOUSE.gdoor){R_.push(HOUSE.gdoor.u0,HOUSE.gdoor.u1,0,HOUSE.gdoor.v1);K.push(3)}
  gl.uniform2f(U.uSz,a.w,a.h);gl.uniform3f(U.uO,...a.o);gl.uniform3f(U.uU,...a.U);gl.uniform3f(U.uW,...a.V);gl.uniform3f(U.uNo,...a.N);gl.uniform1f(U.uK,KN[a.kind]);gl.uniform1f(U.uSide,side);gl.uniform1f(U.uIns,insul);gl.uniform1f(U.uCn,cons);gl.uniform1i(U.uRn,K.length);if(K.length){gl.uniform4fv(U.uR,R_);gl.uniform1fv(U.uRt,K)}
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);mips();return t}

/* ---------- shared light: sun with shadows, sky, fire ---------- */
const LIT=`
${HDA}${WGL}
uniform vec4 uL[8];uniform vec3 uLC,uSun,uSunC,uSky,uGnd,uCam;uniform float uIn,uTic,uTime,uCut,uPxl,uFo;uniform mat4 uSM;uniform sampler2DShadow uSh;
float hs(vec2 p){p=fract(p*vec2(.1031,.1030)+.13);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.3);}
float shad(vec3 p,vec3 n){vec3 s=(uSM*vec4(p+n*.14,1.)).xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;float t=1.1/float(textureSize(uSh,0).x);s.z-=.0009;vec2 eg=abs(s.xy-.5);float ef=smoothstep(.5,.44,max(eg.x,eg.y));return mix(1.,.25*(texture(uSh,s+vec3(-t,-.4*t,0.))+texture(uSh,s+vec3(.4*t,-t,0.))+texture(uSh,s+vec3(t,.4*t,0.))+texture(uSh,s+vec3(-.4*t,t,0.))),ef);}
vec3 lit(vec3 p,vec3 n,float ins,float gl,out vec3 sp){vec3 v=normalize(uCam-p);float nl=max(dot(n,uSun),0.),sh=nl>0.?shad(ins>.5&&abs(n.y)<.5&&p.x>WB.x-.3&&p.x<WB.z+.3&&p.z>WB.y-.3&&p.z<WB.w+.3?vec3(clamp(p.x,WB.x+.5,WB.z-.6),min(p.y,p.y<WY.y?WY.x:uAd[10].x),clamp(p.z,WB.y+.5,WB.w-.6)):p,n):0.;
 vec3 l=mix(mix(uGnd,uSky,n.y*.5+.5),uIn*vec3(1.,.965,.92)*(.80+.16*n.y+.10*n.x+.06*n.z),ins)+uSunC*nl*sh;float pw=mix(12.,90.,gl);sp=uSunC*sh*pow(max(dot(n,normalize(uSun+v)),0.),pw)*gl*1.4;
 for(int i=0;i<8;i++){if(uL[i].w<=0.)continue;float gk=1.;if((i<5?1.:0.)!=step(.5,ins)){if(abs(uPxl)<.5||i>4)continue;gk=.20;}vec3 d=uL[i].xyz-p;float q=dot(d,d);d/=sqrt(q+.01);float a=gk*(i<5&&ins>.5?uL[i].w/(1.+q*.055):uL[i].w*(1.+abs(uPxl)*.45)/(1.+q*uFo));l+=uLC*a*(.22+.78*max(dot(n,d),0.));sp+=uLC*a*pow(max(dot(n,normalize(d+v)),0.),pw)*gl*1.6;}return l;}
vec3 heatc(float t){float f=t*1.8+68.;if(f<280.)return vec3(.07+clamp((f-40.)/240.,0.,1.)*.75);if(f<520.)return mix(vec3(.85,.82,.6),vec3(1.,.86,.15),(f-280.)/240.);if(f<900.)return mix(vec3(1.,.7,.08),vec3(.98,.32,.05),(f-520.)/380.);return mix(vec3(.93,.12,.06),vec3(.7,.05,.1),clamp((f-900.)/700.,0.,1.));}
vec3 L3(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 burnt(vec3 c,float ch,vec2 q,sampler2D nz,out float ck){float f=texture(nz,q/7.).r,g=texture(nz,q/3.1).g,f2=texture(nz,q/2.3+.4).r;float e=ch+(f-.5)*.34*(A_VAC?1.:smoothstep(0.,.10,ch));c=mix(c,c*vec3(.36,.30,.255),smoothstep(.02,.42,e));float k=smoothstep(.34,.82,e+(f2-.5)*.25);ck=smoothstep(.02,.2,g);vec3 b=mix(vec3(.0015),vec3(.026,.0235,.022)*(.6+f2),ck);b+=vec3(.05,.049,.047)*smoothstep(.66,.95,f2)*ck*smoothstep(.75,1.,ch);return mix(c,b,k);}
vec3 gyp(vec3 c,float ch,vec2 q,sampler2D nz){float f=texture(nz,q/9.).r,f2=texture(nz,q/2.6+.2).r;float e=ch+(f-.5)*.30*(A_VAC?1.:smoothstep(0.,.10,ch));c=mix(c,c*vec3(.42,.36,.31),smoothstep(.02,.34,e));c=mix(c,vec3(.030,.021,.015)*(.6+f2),smoothstep(.30,.56,e+(f2-.5)*.2));float w=smoothstep(.74,.93,e+(f2-.5)*.22);return mix(c,vec3(.50,.475,.44)*(.72+.45*f2)*(1.-.5*smoothstep(.10,.02,texture(nz,q/4.7).g)),w);}
`;
const PSH=prog(`layout(location=0)in vec3 a;layout(location=1)in vec2 b;uniform mat4 uVP;out vec3 wp;out vec2 uv;void main(){wp=a;uv=b;gl_Position=uVP*vec4(a,1.);}`,
`in vec3 wp;in vec2 uv;out vec4 o;uniform float uSnow;uniform sampler2D uA,uB,uM,uS,uN,uY,uVd;uniform vec2 uVn;uniform float uXr;uniform vec3 uNo,uU,uW,uPud;uniform vec2 uSz;uniform float uGhost,uBoth,uKind,uTicK,uCn,uPn,uBat,uShl;${LIT}
float nt(vec2 p){return texture(uN,p).r;}
vec3 wdc(vec2 p,vec3 c){return c*(.62+.62*nt(vec2(p.x*1.9,p.y*.05))+.24*nt(vec2(p.x*7.3,p.y*.17)));}
vec3 brk(vec2 p){float h=.225,w=.70,rw=floor(p.y/h);float x=p.x+mod(rw,2.)*.35;vec2 f=vec2(fract(x/w)*w,fract(p.y/h)*h);float m=min(min(f.x,w-f.x),min(f.y,h-f.y)),k=hs(vec2(floor(x/w),rw));return mix(vec3(.55,.52,.47),mix(vec3(.40,.19,.14),vec3(.54,.29,.21),k)*(.7+.5*nt(p*.9)),smoothstep(.008,.035,m+(nt(p*2.)-.5)*.02));}
// fire in the stud bays: r flame, g heat, b char, a water. x is held to the middle of the bay so a stud is a real edge
vec4 bay(vec2 p){if(uVn.x<.5||p.y>8.)return vec4(0.);return texture(uVd,vec2((floor(p.x/1.3333)+.5)/uVn.x,clamp(p.y,.3,7.7)/8.));}
bool XR=false;
vec4 bayF(vec2 p,float f){float b=floor(p.x/1.3333),x=(fract(p.x/1.3333)-.5)*2.,t=uTime*1.25+b*3.7;vec2 w=texture(uN,vec2(p.x*.13+b*.37,p.y*.10-t*.40)).rb-.5;float n1=texture(uN,vec2(p.x*.36+w.x*.42+b*.21,p.y*.085-t*.52+w.y*.12)).r,n2=texture(uN,vec2(p.x*.95+w.x*.7,p.y*.24-t*1.05)).r;float n=n1*.62+n2*.38,e=n*1.62-(1.36-f*.80)-x*x*.20;float a=smoothstep(0.,.24,e),rg=pow(1.-abs(n1*2.-1.),3.),h=clamp(e*.85+rg*.45-.08,0.,1.);vec3 c=mix(vec3(.30,.022,.002),vec3(1.5,.26,.018),smoothstep(0.,.35,h));c=mix(c,vec3(2.7,.85,.09),smoothstep(.3,.68,h));c=mix(c,vec3(3.9,1.9,.45),smoothstep(.68,1.,h));return vec4(c,a*mix(.45,.95,smoothstep(.05,.5,h)));}
/* look into the wall: a ray is traced through the stud bay behind the finish */
bool cav(vec2 P,vec3 rd,vec2 um,bool fr,bool opn,vec4 Y,out vec3 c,out vec3 nn,out float dp,out float gs,out float bn){
 vec2 sl=rd.xy/max(rd.z,.05);nn=vec3(0.,0.,-1.);gs=.04;bn=1.;bool rf=uKind<1.5,wl=uKind>1.5&&uKind<2.1,dr=uKind>3.9,pt_=!rf&&!wl&&!dr,la=uCn>.5&&!rf,br=wl&&uCn>2.5;
 float tf=rf?.035:la?.06:.045;vec2 q=P+sl*tf;vec4 Yq=texture(uY,q*um);
 if(!XR&&(fr?Yq.r:rf?0.:Yq.b)<.5&&texture(uM,q*um).r<.5){c=(rf||wl&&fr?vec3(.10,.095,.09):la?vec3(.60,.585,.54):vec3(.80,.79,.75))*(.75+.4*nt(q*2.3));dp=.02;bn=.6;return true;}
 float n2=fr?Y.g:Y.a;
 if(!opn&&n2<.5){vec2 l=P+sl*tf;dp=tf;
  if(rf||wl&&fr){if(rf?uCn>.5:uCn>1.5){float a=rf?l.y/.5:(l.x+l.y)/.72,b=floor(a),f=fract(a);c=wdc(vec2(a*.5+b*.37,rf?l.x:l.x-l.y),mix(vec3(.50,.38,.24),vec3(.60,.46,.29),hs(vec2(b,4.))));c*=mix(.2,1.,smoothstep(0.,.05,min(f,1.-f)));}
   else if(rf||uCn>.5){float a=0.;for(int i=0;i<3;i++){float t=float(i)*1.1+.3;vec2 g=floor(mat2(cos(t),-sin(t),sin(t),cos(t))*l*vec2(2.6,9.));a+=hs(g+float(i)*17.);}c=vec3(.60,.45,.28)*(.66+a*.2);vec2 e=abs(fract(l/vec2(8.,4.))-.5)*vec2(8.,4.);c*=mix(.3,1.,smoothstep(0.,.03,min(4.-e.x,2.-e.y)));}
   else{c=vec3(.80,.82,.83)*(.9+.14*nt(l*.7));float t=fract(l.y/1.4+floor(l.x/3.)*.5);if(t<.10&&fract(l.x/3.)<.7)c=mix(c,vec3(.32,.45,.62),.55*step(.35,hs(floor(l*vec2(9.,1.)))));}
   return true;}
  if(uCn<1.5){c=vec3(.55,.52,.47)*(.86+.2*nt(l*1.7));vec2 e=abs(fract(l/vec2(4.,1.333)+vec2(floor(l.y/1.333)*.5,0.))-.5)*vec2(4.,1.333);c*=mix(.35,1.,smoothstep(0.,.03,min(2.-e.x,.6665-e.y)));vec2 h=(fract(l*3.)-.5)/3.;c*=mix(.28,1.,smoothstep(.028,.036,length(h)));return true;}
  if(uCn<2.5){float s=.15,rw=floor(l.y/s),f=fract(l.y/s);if(f<.80){c=wdc(vec2(l.y*2.+rw*.31,l.x+rw*3.),mix(vec3(.42,.32,.21),vec3(.52,.41,.28),hs(vec2(rw,2.))));c*=mix(.45,1.,smoothstep(0.,.10,f)*smoothstep(.80,.68,f));float a=abs(mod(l.x+.6665,1.333)-.6665);if(length(vec2(a,(f-.4)*s))<.013)c=vec3(.16,.15,.15);if(a<.012&&hs(vec2(rw,floor(l.x/1.333+.5)))>.62)c*=.35;c=mix(c,vec3(.55,.53,.49),.35*smoothstep(.45,.7,nt(l*1.1)));return true;}
   if(nt(l*vec2(1.7,.9))>.44){c=vec3(.47,.455,.42)*(.7+.4*nt(l*3.));dp=.09;return true;}}
  else{if(nt(l*.83+.3)>.63){c=vec3(.56,.545,.50)*(.7+.5*nt(l*2.9));return true;}vec2 g=vec2(l.x+l.y*2.1,l.x-l.y*2.1)*9.;vec2 a=abs(fract(g)-.5);float w=fwidth(g.x)+fwidth(g.y),m=min(a.x,a.y);if(w>.8?hs(gl_FragCoord.xy)<.42:m<.11){c=vec3(.34,.325,.31)*(.8+.5*nt(l*2.));gs=.7;bn=0.;return true;}}
 }
 float s=(rf||dr)&&uCn<.5?2.:1.333,hw=uCn>1.5?.072:.0625,d0=.065,D=br?.07:(rf||dr)&&uCn>.5?.46:.29,d1=d0+D,best=9.;vec3 wc=uCn<.5?vec3(.70,.54,.34):uCn<1.5?vec3(.60,.45,.28):vec3(.45,.33,.21),bc=vec3(0.);
 vec2 a0=P+sl*d0;float sf=dr?1.:0.,xa=mod(a0.x+sf+.5*s,s)-.5*s,sd=floor((a0.x+sf)/s+.5);
 if(abs(xa)<hw&&texture(uM,a0*um).a<.5){best=d0;bc=wdc(vec2(a0.x*1.3+sd*.37,a0.y),wc);float ny=(fract(a0.y*.8+.3)-.5)/.8;if(length(vec2(xa,ny))<.014)bc=vec3(.35,.35,.36);}
 else{float g=sl.x>0.?(xa<0.?-hw-xa:s-hw-xa):(xa>0.?xa-hw:xa+s-hw);if(g<0.)g+=s;float t=g/max(abs(sl.x),1e-4);if(t<D){vec2 z=P+sl*(d0+t+.004)+vec2(sign(sl.x)*hw*.6,0.);if(texture(uM,z*um).a<.5){best=d0+t;bc=wdc(vec2((d0+t)*2.+sd*.21,z.y),wc)*.86;nn=vec3(-sign(sl.x),0.,0.);}}}
 if((wl||pt_)&&!br){float e[3];e[0]=.0625;e[1]=7.87;e[2]=4.;for(int i=0;i<3;i++){if(i==1&&uCn>1.5&&uCn<2.5&&wl)continue;if(i==2&&(uCn<.5||uCn>1.5))continue;float h=i==1?.125:.0625,y=a0.y-e[i];if(texture(uM,vec2(P.x,e[i])*um).a>.5)continue;if(abs(y)<h){if(d0<best){best=d0;bc=wdc(vec2(a0.y*1.7+3.,a0.x),wc)*.96;nn=vec3(0.,0.,-1.);}}else{float t=sl.y*y<0.?(abs(y)-h)/max(abs(sl.y),1e-4):9.;if(t<D&&d0+t<best){best=d0+t;bc=wdc(vec2((d0+t)*2.+7.,P.x),wc)*.9;nn=vec3(0.,-sign(sl.y),0.);}}}}
 // wiring, boxes and pipes
 if(wl||pt_||dr){float dw=br?.075:.19;vec2 z=P+sl*dw;float r=uCn>1.5?.015:uCn>.5?.030:.026,ox=mod(z.x+6.,7.)-3.5,yr=2.42+.05*cos(z.x*4.713),h=9.,al=z.x;bool pw=false;vec3 wv=uCn<.5?vec3(.86,.80,.52):uCn<1.5?vec3(.52,.54,.55)*(.72+.5*step(.4,fract(z.x*26.))):vec3(.055,.05,.05);
  if(dr){yr=6.9+.06*sin(z.x*2.1);h=z.y-yr;if(abs(z.y-19.3)<.5)h=z.y-19.3-.06*sin(z.x*1.7);}
  else if(uCn>1.5){float y1=z.y-5.05,y2=z.y-5.62;h=abs(y1)<abs(y2)?y1:y2;float ks=abs(mod(z.x+.6665,1.333)-.6665);if(ks<.17){r=.045;pw=true;}if(abs(ox)>.02&&abs(abs(ox)-.09)<.016&&z.y>1.5&&z.y<5.05){h=0.;pw=false;r=.02;}}
  else{h=z.y-yr;if(z.y>1.5&&z.y<yr){float v_=ox-.05;if(abs(v_)<r){h=v_;al=z.y;}}}
  if(uCn>1.5&&dr){float ks=abs(mod(z.x+.6665,1.333)-.6665);if(ks<.13){r=.05;pw=true;}}
  if(abs(h)<r&&dw<best&&texture(uM,z*um).a<.5){best=dw;bc=pw?vec3(.86,.85,.80):wv;float f=h/r;nn=normalize(vec3(0.,f,-sqrt(max(0.,1.-f*f))));gs=pw?.7:uCn>.5&&uCn<1.5?.7:.35;bn=pw?.2:.8;}
  if(!dr){vec2 b=P+sl*.05;float bxx=mod(b.x+6.,7.)-3.5;if(abs(bxx)<.145&&abs(b.y-1.35)<.19&&texture(uM,b*um).a<.5){best=.05;vec2 e=abs(vec2(bxx,b.y-1.35))-vec2(.115,.16);float m=max(e.x,e.y);bc=uCn<.5?vec3(.13,.30,.55):vec3(.42,.43,.44);bc*=m>0.?1.:.35;nn=vec3(0.,0.,-1.);gs=.3;}}
  if(uPn>.5&&uPn<1.5&&!br)for(int i=0;i<3;i++){float x0=i==0?23.75:i==1?24.55:25.35,rr=i==2?.125:uCn>1.5?.045:uCn>.5?.034:.036;vec2 y=P+sl*(i==2?.2:.14);float v_=y.x-x0;if(abs(v_)<rr&&(i==2?.1:.12)<best&&(i==2||y.y<3.4)){best=i==2?.1:.12;float f=v_/rr;bc=i==2?(uCn<.5?vec3(.84,.84,.82):vec3(.13,.125,.12)):uCn<.5?(i==0?vec3(.72,.12,.10):vec3(.12,.25,.62)):uCn<1.5?vec3(.66,.36,.20):vec3(.38,.38,.37);nn=normalize(vec3(f,0.,-sqrt(max(0.,1.-f*f))));gs=.75;bn=.25;}}
 }
 // insulation in the bay
 if(!opn&&texture(uM,P*um).b<.5&&(wl||dr)){float di=d0+.012+.075*nt(P*.45);vec2 z=P+sl*di;if(di<best){best=di;float f=nt(z*2.7),f2=nt(z*.37+.2);if(wl&&!fr&&uCn<.5&&f2<.62){bc=vec3(.60,.47,.31)*(.86+.2*f);bc*=mix(.8,1.,smoothstep(0.,.02,abs(fract(z.y*.75)-.5)*.6));}else bc=(uCn<.5?vec3(.83,.47,.52):uCn<1.5?vec3(.70,.62,.36):vec3(.45,.44,.42))*(.55+.75*f);nn=normalize(vec3((nt(z*1.3)-.5)*1.2,(nt(z*1.3+.4)-.5)*1.2,-1.));gs=0.;}}
 float df=d1+.012;vec2 z=P+sl*df;vec4 Yf=texture(uY,z*um);bool mo=texture(uM,z*um).r>.5;
 if(best<df){c=bc;dp=best;return true;}
 if(rf||dr)return false;
 if(br){if(mo&&texture(uM,z*um).a>.5||opn)return false;c=brk(z);dp=d1;bn=.35;return true;}
 float f1=fr?Yf.b:Yf.r,f2=fr?Yf.a:Yf.g;if(mo||f1>.5&&f2>.5)return false;dp=df;nn=vec3(0.,0.,-1.);
 if(wl&&!fr){if(f2>.5){c=vec3(.62,.62,.60)*(.8+.3*nt(z));return true;}if(uCn>1.5){float a=(z.x+z.y)/.72,b=floor(a),f=fract(a);c=wdc(vec2(a*.6+b*.3,z.x-z.y),mix(vec3(.44,.33,.21),vec3(.55,.42,.27),hs(vec2(b,8.))))*mix(.12,1.,smoothstep(0.,.05,min(f,1.-f)));}else{float a=0.;for(int i=0;i<3;i++){float t=float(i)*1.1+.3;vec2 g=floor(mat2(cos(t),-sin(t),sin(t),cos(t))*z*vec2(2.6,9.));a+=hs(g+float(i)*17.);}c=(uCn<.5?vec3(.62,.47,.29):vec3(.55,.42,.27))*(.66+a*.2);}return true;}
 if(uCn<.5)c=vec3(.50,.45,.38)*(.85+.25*nt(z*1.1));else if(uCn<1.5)c=vec3(.52,.49,.44)*(.85+.25*nt(z*1.3));
 else if(uCn<2.5){float f=fract(z.y/.15);c=f<.78?wdc(vec2(z.y*2.,z.x),vec3(.44,.34,.23)):vec3(.52,.50,.46)*(.7+.5*nt(z*3.));c*=f<.78?mix(.5,1.,smoothstep(0.,.12,f)):1.08;}else c=vec3(.50,.48,.44)*(.62+.6*nt(z*3.1));
 return true;}
void main(){if(wp.y>uCut||uShl>.5&&dot(uCam-wp,uNo)>0.)discard;ivec2 sz=textureSize(uM,0),q=clamp(ivec2(uv*vec2(sz)),ivec2(0),sz-1);vec4 m4=texture(uM,uv);vec2 m=m4.rg;bool opn=m.r>.5,cv_=false;if(opn&&(m4.a>.5||uGhost>.5||uKind>4.5||uKind>2.5&&uKind<3.5))discard;
 if(uGhost>.5){float e=texelFetch(uM,clamp(q+ivec2(1,0),ivec2(0),sz-1),0).r+texelFetch(uM,clamp(q-ivec2(1,0),ivec2(0),sz-1),0).r+texelFetch(uM,clamp(q+ivec2(0,1),ivec2(0),sz-1),0).r+texelFetch(uM,clamp(q-ivec2(0,1),ivec2(0),sz-1),0).r;
  if(q.x<1||q.y<1||q.x>=sz.x-1||q.y>=sz.y-1||e<.4||mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)>.5)discard;o=vec4(vec3(.62,.64,.66),1.);return;}
 bool f=gl_FrontFacing;vec4 s=texture(uS,uv);vec4 A=f?texture(uA,uv):texture(uB,uv);float ins=max(uBoth,f?0.:1.),T=s.g*800.;if(uKind>4.5)ins=1.;
 if(uTic>.5){float t=T*(f&&uBoth<.5?uTicK:1.);if(uKind>1.5&&uKind<3.9){vec4 bv=bay(uv*uSz);float sd=abs(fract(uv.x*uSz.x/1.3333)-.5)*2.;vec4 y4=texture(uY,uv);t=max(t,bv.g*800.*(m4.r>.5||(f?y4.r:y4.b)>.5?1.:mix(uCn>.5?.20:.27,.12,smoothstep(.62,.98,sd))*(f&&uBoth<.5?.6:1.)));}t+=(hs(gl_FragCoord.xy)-.5)*9.;o=vec4(heatc(t)*(.72+.4*dot(A.rgb,vec3(.33))),1.);return;}
 if(uKind<4.5&&!(uKind>2.5&&uKind<3.5)){vec4 Yy=texture(uY,uv);float n1=f?Yy.r:uKind<1.5?0.:Yy.b;if(opn||n1>.5){vec2 sc=vec2(length(uU),length(uW));vec3 vd=normalize(wp-uCam),nv=f?-uNo:uNo,rd=vec3(dot(vd,uU)/sc.x,dot(vd,uW)/sc.y,dot(vd,nv)),cc,nn;float dp,gs,bn;if(!cav(uv*uSz*sc,rd,1./(uSz*sc),f,opn,Yy,cc,nn,dp,gs,bn))discard;
  float hc=max(s.r,s.b);hc=uKind<1.5?hc:clamp((hc-.40)*1.7,0.,1.);vec2 bp=uv*uSz*sc;vec4 bv=uKind<1.5?vec4(0.):bay(bp);hc=max(hc,bv.b);float ck;vec3 cb=burnt(L3(cc),hc*bn,uv*uSz,uN,ck);cb*=mix(1.12,.55,smoothstep(.04,.42,dp))*mix(1.,.62,s.a*.6);vec3 nw=normalize(uU/sc.x*nn.x+uW/sc.y*nn.y+nv*nn.z),sp;vec3 l=lit(wp+vd*dp,nw,ins,gs*(1.-hc*bn),sp);cb=cb*l+sp*.3;cb+=vec3(3.0,.55,.06)*smoothstep(360.,640.,max(T,bv.g*800.))*smoothstep(.4,.8,hc*bn)*(1.-ck)*.7;if(bv.r>.01){vec4 fl=bayF(bp+rd.xy/max(rd.z,.2)*.12,bv.r);cb+=vec3(.55,.13,.015)*bv.r*cc;cb=mix(cb,fl.rgb,fl.a*.92);}o=vec4(cb,1.);return;}}
 vec2 e=vec2(.05)/uSz;float hu=f?texture(uA,uv+vec2(e.x,0.)).a-texture(uA,uv-vec2(e.x,0.)).a:texture(uB,uv+vec2(e.x,0.)).a-texture(uB,uv-vec2(e.x,0.)).a,hv=f?texture(uA,uv+vec2(0.,e.y)).a-texture(uA,uv-vec2(0.,e.y)).a:texture(uB,uv+vec2(0.,e.y)).a-texture(uB,uv-vec2(0.,e.y)).a;
 vec3 n0=f?uNo:-uNo,n=normalize(n0-(uU*hu+uW*hv)*.95);vec3 c=L3(A.rgb);
 float ch=f&&uBoth<.5?s.b:s.r;if(uKind>3.5&&uKind<4.5)ch=f?s.b:s.r;vec2 fp=uv*uSz;float ck=1.,gloss=uKind>4.5?(A_HM?(wp.x<13.?.05:wp.z<13.&&wp.x<29.?.5:wp.x<29.?.28:0.):uAd[11].x):uKind>2.5&&uKind<3.5?.35:.03;
 if(m.g>.55&&uKind<4.5){vec3 raw=uKind>2.5&&uKind<3.5?vec3(.75,.77,.8):uKind<1.5?mix(vec3(.55,.34,.15),vec3(.38,.21,.08),hs(floor(fp*vec2(30.,6.)))):vec3(.60,.43,.24);c=mix(raw,vec3(.02,.012,.008),clamp(ch*1.2,0.,1.));n=n0;}
 else{if(uKind>4.5&&m.g>.02){float w=clamp(m.g*2.2,0.,1.);c=mix(c,c*uPud*.42,w*.85);n=normalize(mix(n,n0,w));gloss=mix(gloss,.95,w);}
  if(!(uKind>4.5)&&ch>.3){vec2 z=vec2(.05,0.);float g0=texture(uN,fp/3.1).g,gx=texture(uN,(fp+z.xy)/3.1).g-g0,gy=texture(uN,(fp+z.yx)/3.1).g-g0;n=normalize(n-(uU*gx+uW*gy)*1.6*smoothstep(.35,.7,ch));}
  bool dry_=uKind>3.7&&uKind<3.9||uKind>3.9&&uKind<4.1&&!f||uKind>1.5&&uKind<2.1&&!f&&wp.y<FH_;if(dry_)c=gyp(c,ch,fp,uN);else c=burnt(c,ch,fp,uN,ck);gloss*=1.-.8*smoothstep(.2,.7,ch);if(uKind>1.5&&uKind<3.9&&uVn.x>.5&&wp.y<8.){float q=bay(fp).b,k=smoothstep(.12,.75,q+(texture(uN,fp/3.7).r-.5)*.5);c=mix(c,c*vec3(.50,.36,.25),k*.85);c=mix(c,vec3(.03,.022,.017),smoothstep(.62,.95,q+(texture(uN,fp/2.1+.3).r-.5)*.6));}}
 float pw_=0.;if(uKind>4.5){pw_=smoothstep(.18,.55,s.a+(texture(uN,fp/8.).r-.5)*.3);vec2 rp=vec2(texture(uN,fp/3.+uTime*.05).r-.5,texture(uN,fp/3.+.5-uTime*.045).r-.5);n=normalize(mix(n,n0+uU*rp.x*.16+uW*rp.y*.16,pw_));}c*=1.-s.a*.42;gloss=max(gloss,uKind>4.5?pw_*.98:s.a*.55);vec3 sp;vec3 l=lit(wp,n,ins,gloss,sp);
 if(ins<.5&&uKind>1.5&&uKind<3.5&&wp.y<FH_)l*=mix(.62,1.,smoothstep(0.,1.7,(wp.y>8.?15.7:7.7)-wp.y));
 if(uSnow>0.&&uKind<1.5&&f){float mm=smoothstep(10.,34.,T+(texture(uN,fp/6.).r-.5)*26.)+smoothstep(.12,.4,ch);float sn=smoothstep(0.,.3,uSnow*1.5-texture(uN,fp/9.).r*.5-A.a*.35-mm*2.);c=mix(c,vec3(.78,.81,.86),sn);}
 c=c*l+sp*.22;if(pw_>0.){vec3 vv=normalize(uCam-wp);float fr=.05+.8*pow(1.-max(dot(n,vv),0.),4.);c=mix(c,vec3(uIn*.75)+uLC*uL[0].w*0.,fr*pw_);}float hot=smoothstep(360.,660.,T)*smoothstep(.45,.8,ch)*(uKind>4.5?.35:1.)*(f&&uBoth<.5?(uKind<1.5?.045:.4):1.);
 float fl=texture(uN,fp/5.+vec2(uTime*.02,-uTime*.03)).r;if(uKind>3.7&&uKind<4.1&&!(uKind>3.9&&f)||uKind>1.5&&uKind<2.1&&!f&&wp.y<FH_)hot*=.12;c+=vec3(3.4,.62,.07)*hot*((1.-ck)*1.5+.22*smoothstep(.52,.8,fl));
 if(uXr>.5&&uKind>1.5&&uKind<3.9&&uVn.x>.5&&wp.y<8.){vec2 sc=vec2(length(uU),length(uW)),bp=uv*uSz*sc;vec3 vd=normalize(wp-uCam),nv=f?-uNo:uNo,rd=vec3(dot(vd,uU)/sc.x,dot(vd,uW)/sc.y,dot(vd,nv)),cc,nn;float dp,gs,bn;XR=true;vec4 bv=bay(bp);vec3 cb=vec3(.02,.018,.016);if(cav(bp,rd,1./(uSz*sc),f,true,vec4(1.),cc,nn,dp,gs,bn)){float k2;vec3 q=burnt(L3(cc),bv.b*bn,uv*uSz,uN,k2);vec3 s2;cb=q*mix(1.05,.45,smoothstep(.04,.42,dp))*lit(wp,n0,ins,0.,s2);}cb+=vec3(.9,.16,.02)*smoothstep(.25,.8,bv.g)*.14;vec4 fl2=bayF(bp,bv.r);cb=mix(cb,fl2.rgb,fl2.a);c=mix(c,cb,.86);}
 o=vec4(c,1.);}`,LT_PSH);

const BVS=`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec3 s;layout(location=4)in vec4 aI;uniform mat4 uVP;uniform float uMode;uniform sampler2D uSt;
float hv(vec3 p){return fract(sin(dot(floor(p*3.),vec3(12.99,78.23,37.72)))*43758.5);}
vec3 place(out vec4 st){vec3 p=a;st=vec4(s.xy,0.,s.z);if(uMode>.5){int i=int(s.x+.5);vec4 t=texelFetch(uSt,ivec2(i&255,i>>8),0);p.y=t.w+(p.y-t.w)*t.z;p+=(vec3(hv(a),hv(a+5.),hv(a+9.))-.5)*t.x*t.x*.16;st=vec4(t.xy,0.,s.z);}return p;}
`;
gl.vertexAttrib4f(4,0,0,0,0); // anything that is not drawn as copies has no offset of its own
// the real outside of the building on fire: it chars, burns through and loses its glass where the fire inside says so
// a garage or shed that caught from next door: what is burned off, what is open and what is charred, from its own little picture
const OBSH_=`if(uShl>3.5){vec3 gn=normalize(no);vec2 d_=wp.xz-uObP.xy;vec3 s=vec3(d_.x*uObP.z-d_.y*uObP.w,wp.y-uObE.x,-(d_.x*uObP.w+d_.y*uObP.z)),g_=vec3(gn.x*uObP.z-gn.z*uObP.w,gn.y,-(gn.x*uObP.w+gn.z*uObP.z));bool im_=uShl>4.5;float W=uObD.x,D=uObD.y,pl=uObD.z;int f=-1;
 if(im_){float m=min(min(s.z,D-s.z),min(s.x,W-s.x));if(m<.62&&s.y<pl+.2&&s.y>.05)f=m==s.z?0:m==D-s.z?1:m==s.x?2:3;}
 else if(g_.y>.28)f=4;else if(abs(g_.y)<.3){if(g_.z<-.55&&s.z<2.6)f=0;else if(g_.z>.55&&s.z>D-2.6)f=1;else if(g_.x<-.55&&s.x<2.6)f=2;else if(g_.x>.55&&s.x>W-2.6)f=3;}
 float nz_=n3(wp*2.1)*.5+n3(wp*5.3)*.3-.4;vec2 rc=vec2(clamp(s.x/W,.004,.996)*62.,48.+clamp(s.z/D,.004,.996)*46.);
 if(f>=0&&f<4){float L=f<2?W:D,u=f==0?s.x:f==1?W-s.x:f==2?D-s.z:s.z;for(int i=0;i<6;i++){if(int(uObF[i].x+.5)!=f||uObF[i].x<-.5||uObF[i].y<.5)continue;vec4 r=uObO[i];if(u<r.x-.02||u>r.y+.02||s.y<r.z-.1||s.y>r.w+.02)continue;float k=uObF[i].y;if(k>3.5){float o_=f==0?-s.z:f==1?s.z-D:f==2?-s.x:s.x-W;if(co.r<-3.5||im_||o_<.6&&u>r.x+.1&&u<r.y-.1&&s.y>r.z+.1&&s.y<r.w-.1)discard;}else if(k>2.5){float h=(s.y-r.z)/(r.w-r.z);if(abs(u-(r.x+r.y)*.5)<(r.y-r.x)*.36*(1.-h/.86))discard;}else if(k>1.5){if(s.y<r.z+(r.w-r.z)*uObF[i].z)discard;}else discard;}
  vec2 q=vec2(clamp(u/L,.004,.996)*62.,float(f)*12.+clamp(s.y+.75,.5,11.5));vec4 k=texture(uOb,(q+vec2(0.,uObD.w*96.))/vec2(64.,96.*uObE.y));if(k.g>.5+nz_*.7)discard;kCh=clamp(k.r*(1.15+nz_*.5),0.,1.);kHt=k.b*1200.;
  if(s.y>pl+.35){vec4 t=texture(uOb,(rc+vec2(0.,uObD.w*96.))/vec2(64.,96.*uObE.y));if(t.g>.55+nz_*.5)discard;kCh=max(kCh,t.r*.9);}}
 else if(f==4||im_&&s.y>pl-.4||!im_&&s.y>pl-.9){if(uObE.z>-50.&&abs(s.x-uObE.z)<2.05&&abs(s.z-uObE.w)<2.05)discard;vec4 k=texture(uOb,(rc+vec2(0.,uObD.w*96.))/vec2(64.,96.*uObE.y));if(k.g>(im_?.92:.5+nz_*.7))discard;kCh=clamp(k.r*(1.15+nz_*.5),0.,1.);kHt=k.b*1200.;}
 else if(!im_&&s.y>1.){float L=1.;vec2 e=vec2(min(s.z,D-s.z),min(s.x,W-s.x));int g=e.x<e.y?(s.z<D*.5?0:1):(s.x<W*.5?2:3);float u=g==0?s.x:g==1?W-s.x:g==2?D-s.z:s.z;L=g<2?W:D;for(int i=0;i<6;i++){if(int(uObF[i].x+.5)!=g||uObF[i].x<-.5||uObF[i].y<.5||uObF[i].y>3.5)continue;vec4 r=uObO[i];if(u>r.x+.05&&u<r.y-.05&&s.y<r.w-.1&&s.y>r.z)discard;}vec4 k=texture(uOb,(vec2(clamp(u/L,.004,.996)*62.,float(g)*12.+clamp(s.y+.75,.5,11.5))+vec2(0.,uObD.w*96.))/vec2(64.,96.*uObE.y));if(k.g>.5+nz_*.7)discard;kCh=clamp(k.r*1.15,0.,1.);}
 if(!im_&&dot(gn,uCam-wp)<0.)discard;}
 else `;
const SHELL_=`float kCh=0.,kHt=0.,vk=0.;vec4 xw=vec4(0.);bool ip=false;${OBSH_}if(uShl>2.5){vec3 gn=normalize(no);bool fr=dot(gn,uCam-wp)>0.;int w_=pkSide(wp);if(w_<2){if(wp.y>(abs(gn.y)>.4?uFlr.x+.3:fr||w_==1?uFlr.x+1.1:uFlr.x+7.8))discard;if(!fr&&wp.y>uFlr.x-.2)ip=true;}else if(wp.y>uFlr.x+uTal)discard;}
 else if(uShl>.5){int pid=int((no0.r<-3.5?no0.b:st.y)+.5);if(pid>0){xw=texelFetch(uSl,ivec2(pid%44,92+pid/44),0);if(xw.r>.5)discard;}vec3 s=Wi(wp),gn=normalize(no);bool im=s.x>-1.2&&s.x<43.2&&s.z>-1.8&&wp.z<WB.w+6.6&&s.y>-.12,rf=gn.y>.28;
 // saw cuts and vent holes, square to the slope they are on
 if(gn.y>.25)for(int i=0;i<8;i++){float hu=uVB[i].w,hv=uVC[i].w;if(hu<.01)continue;vec3 r=wp-uVA[i].xyz;float a=dot(r,uVB[i].xyz),b=dot(r,uVC[i].xyz);if(abs(a)>hu+.4||abs(b)>hv+.4||abs(dot(r,cross(uVB[i].xyz,uVC[i].xyz)))>.9)continue;float p=uVA[i].w,w=.12;if(p>9.5){if(abs(a)<hu&&abs(b)<hv)discard;vk=max(vk,smoothstep(.22,.05,max(abs(a)-hu,abs(b)-hv))*.8);continue;}
  float A=(a+hu)/(2.*hu),B=(b+hv)/(2.*hv);bool k=abs(b+hv)<w&&A>-.03&&A<p||p>1.&&abs(a-hu)<w&&B>-.03&&B<p-1.||p>2.&&abs(b-hv)<w&&1.-A>-.03&&1.-A<p-2.||p>3.&&abs(a+hu)<w&&1.-B>-.03&&1.-B<p-3.;if(k)vk=1.;}
 if(uShl>1.5){bool fr=dot(gn,uCam-wp)>0.;if(uFlr.y>.5&&s.x>-6.&&s.x<48.&&s.z>-6.&&s.z<27.3&&s.y>6.8&&(s.x<.2||s.x>41.8||s.z<.2||s.z>25.8))discard;if(uFlr.y>.5&&im){if(s.z<27.3||wp.y>WB2.x+7.4)discard;if(uFlr.x>WB2.x+4.&&wp.y>uFlr.x-3.&&s.z<30.)discard;}
  else{int w_=pkSide(wp);if(uTal>50.&&w_>1){if(wp.y>uFlr.x+uTal)discard;}else{if(wp.y>(abs(gn.y)>.4?uFlr.x+.3:fr||w_==1?uFlr.x+1.1:uFlr.x+7.8))discard;if(!fr&&wp.y>uFlr.x-.2)ip=true;}}}
 vec2 q=vec2(-1.);if(im){if(rf){if(s.y>uAd[42].x)q=vec2(clamp(s.x+1.,.5,43.5),64.+clamp(s.z+1.,.5,27.5));}else if(s.y<uAd[42].y&&abs(gn.y)<.3){float v=clamp(s.y,.5,15.5);bool hi=s.y>7.9;/* the sides of a dormer face the same way as a wall, but they stand on the roof */if(gn.z>.55){if(!hi||s.z>23.)q=vec2(clamp(s.x,.5,41.5),v);}else if(gn.z<-.55){if(!hi||s.z<3.)q=vec2(clamp(42.-s.x,.5,41.5),16.+v);}else if(gn.x<-.55){if(!hi||s.x<3.)q=vec2(clamp(s.z,.5,25.5),32.+v);}else if(gn.x>.55){if(!hi||s.x>39.)q=vec2(clamp(26.-s.z,.5,25.5),48.+v);}}}
 if(ip||uShl>1.5&&uFlr.y<.5)q=vec2(-1.);if(uShl>1.5&&uFlr.y<.5)im=false;
 if(q.x>=0.){vec4 k=texture(uSl,q/vec2(44.,108.));if(k.g>(rf?.5:.42)||k.a<.5)discard;kCh=k.r*(1.+.3*k.g);kHt=min(k.b*1200.,390.+k.g*900.);if(rf&&k.g>.25)kCh=max(kCh,.8);if(dot(gn,uCam-wp)<0.)discard;}
 else if(im){ // trim, sills, gutters, porches and the floors above go with the wall they hang on
  float vt=A_TWO?15.5:min(s.y,8.5);vt=s.z>27.3?7.:min(max(s.y,2.5),vt);float dF=abs(s.z-26.),dR=abs(s.z),dL=abs(s.x),dD=abs(s.x-42.),dm=min(min(dF,dR),min(dL,dD));vec2 e=vec2(-1.);if(s.z>27.3||dm==dF)e=vec2(clamp(s.x,.5,41.5),vt);else if(dm==dR)e=vec2(clamp(42.-s.x,.5,41.5),16.+vt);else if(dm==dL)e=vec2(clamp(s.z,.5,25.5),32.+vt);else e=vec2(clamp(26.-s.z,.5,25.5),48.+vt);
  if((dm<1.8||s.z>27.3)&&s.y>1.&&texture(uSl,e/vec2(44.,108.)).a<.5)discard;}
 if(q.x<0.&&im&&!rf){if(dot(gn,uCam-wp)<0.)discard;
  // dormers, gables and the tops of walls go with the roof they stand on. Chimneys stay up
  if(s.y>8.&&s.z<27.&&s.x>-.5&&s.x<42.5){vec4 k=texture(uSl,vec2(clamp(s.x+1.,.5,43.5),64.+clamp(s.z+1.,.5,27.5))/vec2(44.,108.));float mz=floor(floor(st.w+.01)*.5);bool ms=mz>5.5&&mz<7.5;if(!ms&&k.g>.72||k.a<.4)discard;kCh=k.r*(ms?.45:.95);kHt=ms?0.:min(k.b*1200.,390.+k.g*700.);}}kCh=max(kCh,vk);}`;
const BSH=prog(BVS+`uniform vec4 uOff;uniform float uPch,uS3;uniform mat3 uM3;uniform vec3 uT1,uT2,uT3;out vec3 wp,no,co;flat out vec3 no0;flat out vec2 vYw;out vec4 st;void main(){wp=place(st);vYw=vec2(cos(uOff.w+aI.w),sin(uOff.w+aI.w));no=n;no0=c;co=c.r>-.5?c:c.r>-1.5?uT1:c.r>-2.5?uT2:c.r>-3.5?uT3:c;if(c.r<-3.5&&c.g<.995)co.g=fract(c.g*.97+fract(sin(dot(aI.xz,vec2(.0127,.0311)))*437.5));float cp=cos(uPch),sq=sin(uPch);wp=vec3(wp.x,wp.y*cp+wp.z*sq,wp.z*cp-wp.y*sq);no=vec3(no.x,no.y*cp+no.z*sq,no.z*cp-no.y*sq);if(uS3>.5){wp=uM3*wp;no=normalize(transpose(inverse(uM3))*no);}float cs=cos(uOff.w+aI.w),sn=sin(uOff.w+aI.w);wp=vec3(wp.x*cs+wp.z*sn,wp.y,wp.z*cs-wp.x*sn)+uOff.xyz+aI.xyz;no=vec3(no.x*cs+no.z*sn,no.y,no.z*cs-no.x*sn);gl_Position=uVP*vec4(wp,1.);}`,
`in vec3 wp,no,co;flat in vec3 no0;flat in vec2 vYw;in vec4 st;out vec4 o;uniform sampler2D uN,uLv;uniform float uSnow,uInO,uLt,uCh,uHt;uniform vec4 uVA[8],uVB[8],uVC[8];uniform float uShl,uYel;uniform vec4 uPk,uPr[6];uniform float uPt[6];uniform vec2 uFlr;uniform float uTal;uniform sampler2D uSl,uOb;uniform vec4 uObP,uObD,uObE,uObO[6],uObF[6];uniform vec3 uWin;uniform vec4 uHz;${LIT}
// an opened building: 0 inside or on the far side, 1 the near wall and what hangs on it, 2 out in the yard
int pkSide(vec3 w){vec2 d=w.xz-uPk.xy,p=vec2(d.x*uPk.z-d.y*uPk.w,d.x*uPk.w+d.y*uPk.z);vec3 cw=uCam-w;vec2 c=vec2(cw.x*uPk.z-cw.z*uPk.w,cw.x*uPk.w+cw.z*uPk.z);float m=1e5;int s=0,n=0;for(int i=0;i<6;i++){vec4 r=uPr[i];if(r.x>1e5)break;vec2 a=vec2(r.x-p.x,r.z-p.y),b=vec2(p.x-r.y,p.y-r.w),q=max(a,b);float e=max(q.x,q.y)+(uPt[i]<uFlr.x+5.5?.7:0.);if(e<.5&&uPt[i]>uFlr.x+5.5)n++;if(e<m){m=e;s=e>(uTal>50.?6.3:9.)||uPt[i]<uFlr.x+5.5?2:q.x>-1.6&&(b.x>a.x)==(c.x>0.)||q.y>-1.6&&(b.y>a.y)==(c.y>0.)?1:0;}}return n>1?0:s;}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
// what polished metal, paint and glass see outdoors: ground, a broken tree line, then haze up into sky
vec3 envm(vec3 r){float y=r.y,lm=dot(uSky,vec3(.34));vec2 d=normalize(r.xz+1e-4);float tl=.035+.10*n3(vec3(d*4.,1.))+.04*n3(vec3(d*17.,5.));vec3 sk=mix(uHz.rgb*1.02+uSky*.22,uSky*1.05,smoothstep(.03,.62,y)),tr=vec3(.115,.125,.085)*lm*(.55+.9*n3(vec3(d*23.,y*19.))),gd=mix(uGnd*1.25,uGnd*.5,smoothstep(0.,-.7,y))*(.8+.4*n3(vec3(d*5./(.12-min(y,0.)),2.)));return mix(gd,mix(tr,sk,smoothstep(tl-.012,tl+.02,y)),smoothstep(-.035,.01,y));}
uniform vec4 uBnd;uniform float uFol;
// looking into a car: seats, dash, wheel and driver behind the glass, and daylight through the far side
const vec4 CVC_[13]=vec4[13](vec4(.05,-2.75,3.03,4.5),vec4(.1,-2.7,3.61,5.78),vec4(2.1,-.6,3.93,6.25),vec4(2.9,-30.,4.47,7.95),vec4(1.2,-2.,3.5,5.6),vec4(.4,-2.7,3.1,4.55),vec4(5.75,-30.,5.55,8.8),vec4(5.8,-30.,6.05,9.3),vec4(23.6,-30.,6.7,10.9),vec4(7.9,-30.,5.45,9.8),vec4(6.6,-30.,5.35,10.),vec4(9.6,-60.,6.15,9.8),vec4(17.,-60.,4.7,9.8));const float CVW_[13]=float[13](2.5,2.72,2.85,3.1,2.72,2.6,3.4,3.4,3.6,3.7,3.55,3.75,3.95);
float bxT(vec3 p,vec3 i,vec3 c,vec3 h){vec3 a=(c-h-p)*i,b=(c+h-p)*i,mn=min(a,b),mx=max(a,b);float n=max(mn.x,max(mn.y,mn.z)),f=min(mx.x,min(mx.y,mx.z));return f<max(n,0.)?1e3:max(n,0.);}
vec3 cabin(vec3 p,vec3 v,float k,float drv){vec3 w=-v,d=vec3(w.x*vYw.x-w.z*vYw.y,w.y,w.x*vYw.y+w.z*vYw.x);d+=vec3(lessThan(abs(d),vec3(1e-4)))*2e-4;int K=int(k+.5);vec4 C=CVC_[K];float hw=CVW_[K],day=dot(uSky,vec3(.34));vec3 i=1./d;bool bus=C.y<-50.,cargo=C.y<-20.&&!bus;float zf=C.x+2.7,zr=bus?-20.:cargo?C.x-1.1:C.y-1.9,tx=((d.x>0.?hw:-hw)-p.x)*i.x,ty=((d.y>0.?C.w+.1:1.1)-p.y)*i.y,tz=((d.z>0.?zf:zr)-p.z)*i.z,t=max(min(tx,min(ty,tz)),0.);vec3 e=p+d*t,c=vec3(.028,.029,.031);
 bool out_=false;if(t==ty)c=d.y>0.?vec3(.20,.195,.18):vec3(.018);else{bool win=e.y>C.z+.12&&e.y<C.w-.3;if(t==tx)win=win&&abs(e.z-C.x+.45)>.22&&(bus?abs(fract(e.z/2.82)-.5)<.42:e.z>(cargo?C.x-.5:C.y-1.))&&e.z<C.x+2.3;else win=win&&!(cargo&&d.z<0.)&&abs(e.x)<hw-.4;out_=win;}
 float sx=hw*.47,y0=C.z-1.4,st_=C.z+.38;vec3 sc=vec3(.075,.072,.068);float bT=t;int id=0;
 for(int s=-1;s<2;s+=2){float a=bxT(p,i,vec3(float(s)*sx,(y0+st_)*.5,C.x-.18),vec3(.78,(st_-y0)*.5,.2));if(a<bT){bT=a;id=1;}a=bxT(p,i,vec3(float(s)*sx,st_+.30,C.x-.26),vec3(.36,.24,.13));if(a<bT){bT=a;id=1;}}
 if(bus){float s_=d.z>0.?1.:-1.;for(int k=1;k<4;k++){float zz=(floor(p.z/2.4*s_)+float(k))*2.4*s_;if(zz>C.x-2.)continue;float a=(zz-p.z)*i.z;if(a>0.&&a<bT){vec3 q=p+d*a;if(q.y<C.z+.75&&abs(q.x)>.6&&abs(q.x)<hw-.25){bT=a;id=5;break;}}}}
 else if(!cargo){float a=bxT(p,i,vec3(0.,(y0+C.z+.1)*.5,C.y-.2),vec3(hw-.35,(C.z+.1-y0)*.5,.24));if(a<bT){bT=a;id=1;}}
 {float a=bxT(p,i,vec3(0.,C.z-.62,C.x+2.6),vec3(hw-.1,.62,.5));if(a<bT){bT=a;id=2;}}
 {float a=(C.x+1.72-p.z)*i.z;if(a>0.&&a<bT){vec2 q=(p+d*a).xy-vec2(sx,C.z-.02);if(abs(length(q)-.56)<.07||abs(q.y)<.06&&abs(q.x)<.5){bT=a;id=2;}}}
 vec3 dc=vec3(0.);if(drv>.5){vec3 h=vec3(sx,C.w-.92,C.x+.32),o_=p-h;float b=dot(o_,d),q=b*b-dot(o_,o_)+.125;if(q>0.&&-b-sqrt(q)>0.&&-b-sqrt(q)<bT){bT=-b-sqrt(q);vec3 n_=o_+d*bT;id=3;dc=n_.y>.10||n_.z<-.12?vec3(.03,.02,.015):vec3(.42,.27,.19);}float a=bxT(p,i,vec3(sx,C.w-1.95,C.x+.28),vec3(.66,.62,.26));if(a<bT){bT=a;id=4;}}
 if(id>0){vec3 q=p+d*bT;float l=.45+.55*smoothstep(C.z-1.2,C.z+.8,q.y);c=(id==1?sc:id==2?vec3(.022):id==3?dc:id==5?vec3(.035,.055,.075):vec3(.10,.13,.19))*l*1.7;out_=false;}
 if(out_)return envm(w)*vec3(.60,.66,.64);return c*day*1.25*vec3(.86,.95,.92);}
// the room behind a pane: a box with a floor, walls, a door and something standing in it, found by following the line of sight in
vec3 room(vec3 v,vec3 n,vec2 q,float h){vec3 d=vec3(-v.x*n.z+v.z*n.x,-v.y,dot(v,n));d.z=max(d.z,.02);d.x+=d.x<0.?-1e-4:1e-4;d.y+=d.y<0.?-1e-4:1e-4;vec2 id=vec2(floor(q.x/12.+.5),floor((q.y+2.6)/9.));vec3 p=vec3(q.x-id.x*12.,q.y+2.6-id.y*9.,0.);float tx=((d.x>0.?6.:-6.)-p.x)/d.x,ty=((d.y>0.?8.4:0.)-p.y)/d.y,tz=11./d.z,k=min(tx,min(ty,tz));vec3 e=p+d*k;e=floor(e*3.+.01)/3.;float a=h3(vec3(h*.71,id)),b=h3(vec3(id,h*.37+3.));
 vec3 w=a<.25?vec3(.62,.58,.48):a<.5?vec3(.46,.54,.52):a<.75?vec3(.66,.62,.58):vec3(.50,.44,.40),c;if(k==ty)c=d.y>0.?vec3(.78):mix(vec3(.34,.20,.11)*(.8+.2*mod(floor(e.x*1.5),2.)),mix(vec3(.42,.12,.10),vec3(.16,.24,.38),b),step(abs(e.x),3.4)*step(abs(e.z-5.4),3.));
 else if(k==tz){c=w;float x=e.x-(b-.5)*6.;if(e.y<2.9&&abs(x)<2.5)c=mix(vec3(.30,.18,.10),vec3(.20,.26,.36),a)*(e.y>1.5?1.:.7);else if(abs(x)<1.3&&abs(e.y-5.1)<.9)c=vec3(.16,.22,.26);}
 else{c=w*.82;if(e.z>3.&&e.z<6.&&e.y<6.7&&b>.5)c=vec3(.60,.56,.5);}
 return L3(c)*(.16+.84*exp(-e.z*.17));}
void main(){if(uCut<900.&&wp.x>WB.x-2.2&&wp.x<WB.z+2.2&&wp.z>WB.y-2.2&&wp.z<WB.w+7.){if(wp.y>uCut)discard;if(wp.y>uAd[10].y&&(uBnd.x>.5&&wp.z>WB.w-.1&&wp.z<WB.w+1.5||uBnd.y>.5&&wp.z<WB.y+.1&&wp.z>WB.y-1.5||uBnd.z>.5&&wp.x<WB.x+.1&&wp.x>WB.x-1.5||uBnd.w>.5&&wp.x>WB.z-.1&&wp.x<WB.z+1.5))discard;}
 ${SHELL_}
 float z=floor(st.w+.01);float mt=floor(z*.5),ins=max(z-mt*2.,uInO);bool lv=mt>15.5&&mt<18.5||mt>26.5;vec3 dpx=dFdx(wp),dpy=dFdy(wp);vec2 dla=dFdx(st.xy),dlb=dFdy(st.xy),dlw=abs(dla)+abs(dlb);bool wn=co.r<-3.5;float ch=lv||mt>19.5&&mt<22.5?0.:max(wn?0.:st.x,max(uCh,kCh)),ht=lv?14.:max(wn||uShl>.5?0.:st.y,max(uHt,kHt));vec2 l0=st.xy;vec3 n=normalize(no),v=normalize(uCam-wp);
 vec4 dl=vec4(1.);if(mt>15.5&&mt<17.5){dl=textureGrad(uLv,l0,dla,dlb);if(dl.a<.5)discard;}
 if(uTic>.5){float t=ht+(hs(gl_FragCoord.xy)-.5)*8.;o=vec4(heatc(t)*(.72+.2*n.y+.1*n.x+.2*dot(co,vec3(.33))),1.);return;}
 if(ip){mt=0.;ins=1.;wn=false;n=-n;}vec3 c=ip?L3(vec3(.80,.78,.72)):wn?vec3(.018,.022,.027):L3(co),rm=vec3(.75);float g=.04,env=0.;vec3 p=uPxl>.5?(floor(wp*4.+n*.01)+.5)/4.:wp;float ds=length(uCam-wp),fd=abs(uPxl)>.5?smoothstep(.10,.26,abs(uPxl)-1.):smoothstep(45.,130.,ds);
 if(mt<.5){c*=.94+.1*n3(p*9.);g=.12;}
 else if(mt<3.5){vec3 q=mt<1.5?p*vec3(1.1,15.,15.):mt<2.5?p*vec3(15.,1.1,15.):p*vec3(15.,15.,1.1);float r=n3(q)*.6+n3(q*2.3+4.)*.4;c*=.58+.72*r;c*=.94+.12*sin(r*21.);g=.16;}
 else if(mt<4.5){vec3 q=p*34.;float w=.5+.25*(sin(q.x+q.z)+sin(q.y*1.3+q.z*.4));c*=.74+.26*w+.2*(n3(p*5.)-.5);n=normalize(n+(vec3(n3(p*3.1),n3(p*3.1+7.),n3(p*3.1+13.))-.5)*.24);c+=c*pow(1.-max(dot(n,v),0.),3.)*.5;g=0.;}
 else if(mt<5.5){g=.75;env=.42;c*=.96+.05*n3(p*3.);}
 else if(mt<6.5){vec3 a=abs(n);vec2 q=a.y>.7?wp.xz:a.x>.7?wp.zy:wp.xy,qa=a.y>.7?dpx.xz:a.x>.7?dpx.zy:dpx.xy,qb=a.y>.7?dpy.xz:a.x>.7?dpy.zy:dpy.xy;float lw=max(length(vec2(qa.y,qb.y))/.225,length(vec2(qa.x,qb.x))/.70),rw=floor(q.y/.225);vec3 av=(c*.47+vec3(.055,.050,.043))*(.84+.32*h3(vec3(floor(q.x/1.05+floor(q.y/.45)*.5),floor(q.y/.45),5.)));q.x+=mod(rw,2.)*.35;vec2 e=abs(fract(q/vec2(.70,.225))-.5)*vec2(.70,.225);float m=min(.35-e.x,.1125-e.y),k=h3(vec3(floor(q.x/.70),rw,3.)),b=mix(.70,1.02,k*k)*(.80+.34*n3(wp*7.))*(k>.9?.64:1.);c=mix(vec3(.30,.27,.22),c*pow(b,2.2),smoothstep(.010,.030,m));c=mix(c,av*(.95+.10*n3(p*1.3)),smoothstep(.25,.75,lw));g=.02;}
 else if(mt<7.5){c*=.72+.34*n3(p*2.1)+.16*n3(p*17.);g=.06;}
 else if(mt<8.5){c*=.93+.12*n3(p*7.);g=.10;c+=c*pow(1.-max(dot(n,v),0.),3.)*.35;}
 else if(mt<9.5){c*=.8+.3*n3(p*11.);g=.18;}
 else if(mt<10.5){g=1.;env=.75;}
 else if(mt<11.5){g=1.;env=.8;}
 else if(mt<12.5){float r=n3(p*vec3(5.,26.,5.))*.5+n3(p*vec3(26.,30.,3.))*.5;c*=.42+1.05*r;n=normalize(n+(vec3(n3(p*19.),n3(p*19.+7.),n3(p*19.+13.))-.5)*.7);g=0.;}
 else if(mt<13.5){float y=wp.y/.42,f=fract(y);c*=mix(mix(.50,1.,smoothstep(0.,.2,f))*(.95+.05*f),.93,fd)*(.93+.12*n3(p*vec3(1.3,3.,1.3)));n=normalize(n+vec3(0.,-.22*(1.-f)*(1.-fd),0.));}
 else if(mt<14.5){float y=wp.y/.24,rw=floor(y);float u=(abs(n.x)>abs(n.z)?p.z:p.x)+mod(rw,2.)*.5;float k=h3(vec3(floor(u),rw,2.));c*=mix((.62+.62*k)*mix(.6,1.,smoothstep(0.,.16,fract(y))),.9,fd)*(.86+.28*n3(p*.8));g=.02;}
 else if(mt<15.5){if(ds<uFol*(.86+.28*hs(gl_FragCoord.xy)))discard;float k=n3(p*2.3)*.55+n3(p*5.7)*.45;if(k<.60-abs(dot(n,v))*.62)discard;c*=.42+1.15*k;n=normalize(n+(vec3(n3(p*3.1),n3(p*3.1+7.),n3(p*3.1+13.))-.5)*1.5);c*=.55+.45*clamp(no.y*.6+.6,0.,1.);g=0.;}
 else if(mt<16.5){c=dl.rgb;g=.55;env=.2;}
 else if(mt<17.5){c=dl.rgb;g=.9;env=.24;}
 else if(mt<18.5){vec2 q=l0*5.,i=floor(q),r=fract(q)-.5;float k=mod(i.x+i.y,2.)*2.-1.;r=vec2(r.x+k*r.y,r.y-k*r.x)*.7071;float d=length(r*vec2(1.,3.4)),w=dlw.x+dlw.y,b=smoothstep(.46,.30,d);c=vec3(.255,.268,.276)*mix(.72+.75*b,.98,smoothstep(.05,.22,w));g=.8;env=.42;}
 else if(mt<19.5){g=.3;c*=1.12;}
 else if(mt<20.5){if(mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),4.)>.5)discard;c*=.8;g=0.;}
 else if(mt<21.5){float b=st.x,f1=n3(p*5.3),f2=n3(p*15.),f3=n3(p*38.),e=b+(f1-.5)*.34*smoothstep(0.,.2,b);c*=.93+.12*f2;c=mix(c,vec3(.50,.115,.075)*(.8+.4*f2),smoothstep(.06,.26,e)*.82);float bl=smoothstep(.60,.72,f2)*smoothstep(.26,.36,e)*(1.-smoothstep(.55,.68,e));c=mix(c,vec3(.60,.30,.20),bl*.8);n=normalize(n+(vec3(n3(p*15.+.3),n3(p*15.+7.),n3(p*15.+13.))-.5)*bl*1.1);g=.10+.55*smoothstep(.26,.40,e)*(1.-smoothstep(.56,.70,e));c=mix(c,mix(vec3(.46,.33,.22),vec3(.24,.12,.07),f1)*(.7+.5*f2),smoothstep(.55,.72,e));c=mix(c,vec3(.022,.017,.015)*(.6+f3),smoothstep(.72,.92,e+(f2-.5)*.4));}
 else if(mt<22.5){c*=.55+.9*n3(p*19.);g=.85;env=.12;}
 else if(mt<23.5){vec2 q=abs(n.y)>.7?wp.xz:abs(n.x)>.7?wp.zy:wp.xy,qa=abs(n.y)>.7?dpx.xz:abs(n.x)>.7?dpx.zy:dpx.xy,qb=abs(n.y)>.7?dpy.xz:abs(n.x)>.7?dpy.zy:dpy.xy;float lw=max(length(vec2(qa.y,qb.y))/.667,length(vec2(qa.x,qb.x))/1.333),rw=floor(q.y/.667);q.x+=mod(rw,2.)*.6665;vec2 f=abs(fract(q/vec2(1.333,.667))-.5)*vec2(1.333,.667);float m=min(.6665-f.x,.3335-f.y);c*=(.88+.12*h3(vec3(floor(q.x/1.333),rw,3.))+.08*n3(p*3.))*mix(mix(.55,1.,smoothstep(.01,.045,m)),.95,smoothstep(.2,.6,lw));g=.04;}
 else if(mt<24.5){bool sx_=abs(n.y)<=.7&&abs(n.x)>.7;float x=sx_?wp.z:wp.x,lw=sx_?length(vec2(dpx.z,dpy.z)):length(vec2(dpx.x,dpy.x)),r=abs(fract(x)-.5);c*=(.90+.12*n3(p*vec3(.6,.12,.6)))*mix(mix(1.,1.16,1.-smoothstep(.07,.13,r))*mix(.42,1.,smoothstep(0.,.05,abs(r-.12))),.95,abs(uPxl)>.5?smoothstep(.12,.27,lw):smoothstep(.3,.9,lw));g=.5;env=.16;}
 else if(mt>25.5&&mt<26.5){float y=wp.y+.75,s_=n3(p*vec3(2.3,1.1,2.3));c*=.90+.16*clamp(n.y,0.,1.)+.10*max(dot(n,v),0.);c=mix(c,vec3(.115,.10,.08),smoothstep(1.9,.5,y+(s_-.5)*.9)*.30);g=1.;env=.62;}
 else if(mt>26.5&&mt<27.5){c=cabin(vec3(co.x-8.,co.y,co.z-30.),v,l0.x,l0.y);g=1.;env=.62;}
 else if(mt>27.5&&mt<28.5){vec2 q=vec2(abs(l0.x),l0.y);float e=min(min(q.x,1.-q.x),min(q.y,1.-q.y)),w=max(dlw.y,dlw.x),bd=smoothstep(.02,.06+w,e);if(co.r>co.g*2.){float b1=smoothstep(.22,.30,q.y)*smoothstep(.80,.70,q.y);c=mix(c*.62,c*1.15+vec3(.05,.0,.0),b1);if(q.x<.24&&q.y<.5)c=vec3(.62,.60,.58);c=mix(c,vec3(.32,.02,.015),smoothstep(.3,.7,w));}
  else{float d1=length((q-vec2(.36,.52))*vec2(1.35,1.)),d2=length((q-vec2(.74,.54))*vec2(1.5,1.));c=vec3(.30,.325,.335)*(.7+.6*q.y);c=mix(c,vec3(.03),smoothstep(.40,.34,d1)*.9);c=mix(c,vec3(.80,.86,.90),smoothstep(.27,.2,d1));c=mix(c,vec3(.03),smoothstep(.33,.28,d2)*.8);c=mix(c,vec3(.72,.78,.82),smoothstep(.22,.16,d2));if(q.y<.16)c=vec3(.88,.92,.95);if(q.x>.86)c=vec3(.72,.30,.04);c=mix(c,vec3(.50,.54,.56),smoothstep(.3,.7,w));}c*=mix(.25,1.,bd);g=1.;env=.55;}
 else if(mt>28.5&&mt<29.5){vec2 q=l0;bool cr_=co.r>.4;float w=dlw.y*6.,f=abs(fract(q.y*6.)-.5),b=cr_?smoothstep(.20,.30,f):smoothstep(.30,.42,max(abs(fract(q.y*7.+floor(q.x*16.)*.5)-.5),abs(fract(q.x*16.)-.5)*.9));float ed=smoothstep(.0,.05,min(min(q.y,1.-q.y),1.-abs(q.x)));b=mix(b,.42,smoothstep(.35,.9,w));if(cr_)b=max(b,1.-ed);c=mix(vec3(.006),c,b);g=.6*b;env=cr_?.75*b:.10*b;}
 else if(mt>29.5){float sty=floor((l0.x+5.)/10.);vec2 q=vec2(l0.x-sty*10.,l0.y);float r_=length(q),a=atan(q.y,q.x),w=max(dlw.x,dlw.y),m;if(sty<.5){float k=abs(fract(a*.7957747)-.5)*2.;m=max(step(.86,r_),step(k,.52-.10*r_)*(1.-step(k,.14)*step(.42,r_)));}else if(sty<1.5){float k=abs(fract(a*.9549296)-.5)*2.;m=max(step(.88,r_),step(k,.50-.05*r_));}else if(sty<2.5){float k=length(vec2((fract(a*1.2732395)-.5)*.785*r_,r_-.70));m=step(.115,k);}else{m=1.-.55*step(.5,fract(r_*5.))*step(.3,r_);}
  m=max(m,step(r_,.30));float lg=length(vec2((fract(a*.7957747)-.5)*1.2566*r_,r_-.215));if(sty<2.5&&lg<.045)m*=.35;m*=1.-.5*smoothstep(.02,.0,abs(r_-.12));m=mix(m,.62,smoothstep(.10,.25,w));c=mix(vec3(.010,.010,.011),c*(.62+.38*smoothstep(.0,.9,r_)),m);g=.8*m;env=.45*m;}
 if(uSnow>0.&&ins<.5&&no.y>.6)c=mix(c,vec3(.76,.79,.84),smoothstep(.1,.5,uSnow*1.3-n3(p*1.7)*.6));
 // Station 4 paint: red goes lime yellow, the white band goes black
 if(uYel>.5&&(mt<9.5||mt>10.5&&mt<15.5||mt>16.5&&mt<17.5)&&ins<.5){float mx_=max(c.r,max(c.g,c.b)),mn_=min(c.r,min(c.g,c.b)),rd=smoothstep(.45,.75,(c.r-max(c.g,c.b))/max(mx_,.012));c=mix(c,vec3(.60,.70,.030)*clamp(mx_/.40,.12,1.35),rd);if(mt>16.5)c=mix(c,vec3(.012,.013,.014),smoothstep(.49,.545,mn_));}
 float ck;c=burnt(c,ch,vec2(p.x+p.z*.7,p.y+p.z*.35)*1.3,uN,ck);float kk=smoothstep(.15,.6,ch);g*=1.-kk;env*=1.-kk;
 vec3 sp,lq=lit(wp,n,ins,g,sp);if(wn){float day=dot(uSky,vec3(.33));if(fd<.98&&abs(st.x)+abs(st.y)>0.){rm=room(v,n,uPxl>.5?floor(st.xy*4.)/4.:st.xy,floor(co.g*512.+.5));c=mix(rm*day*(xw.a>.5?.42:.62),c*day*2.,fd);}c*=1.-.9*xw.g;env*=xw.a>.5?0.:1.-.7*xw.g;if(xw.a>.5)sp=vec3(0.);}else if(!(mt>26.5&&mt<27.5))c*=lq;if(env>0.){vec3 r=reflect(-v,n);float fr=.12+.88*pow(1.-max(dot(n,v),0.),4.);vec3 k=ins>.5?uIn*vec3(.75,.73,.7)*(.5+.5*r.y):envm(r);if(mt>10.5&&mt<11.5)c=c*.20+k*L3(co)*(ins>.5?.75:.95)*env*1.1;else c=mix(c,k,clamp(env*fr*(ins>.5?1.:1.25),0.,1.));}
 if(ins<.5&&no.y>.25&&(mt>23.5&&mt<24.5||mt>4.5&&mt<5.5))sp=min(sp,c*1.2);c+=sp*.3;c+=vec3(2.6,.46,.05)*smoothstep(410.,680.,ht)*smoothstep(.35,.7,ch)*((1.-ck)*.8+.03)*(mt>4.5&&mt<6.5||mt>22.5&&mt<24.5?0.:mt>13.5&&mt<14.5?.4:1.);if(mt>18.5&&mt<19.5)c+=L3(co)*.10*pow(max(dot(n,v),0.),2.)+0.;if(wn){float l1=step(co.g,uLt);if(xw.a>.5)c+=vec3(2.6,.62,.08)*xw.b*(.6+.6*n3(vec3(p.xz*.8,p.y*.8-uTime*3.)));else c+=uWin*l1*(.35+rm*1.6)*(1.-xw.g)+vec3(1.9,.5,.08)*xw.b*(1.-xw.g*.6)*(.5+.6*n3(vec3(p.xz*.8,p.y*.8-uTime*3.)));}if(mt>24.5&&mt<25.5)c=co*co*2.4;if(st.x<0.&&!wn&&!ip)c+=L3(co)*uWin*vec3(.25,.29,.38)*-st.x;if(ins<.5)c=mix(c,uHz.rgb,smoothstep(130.,640.,ds)*uHz.a);o=vec4(c,1.);}`,LT_BSH);
let PSHX=null;if(HOLD&&PSH.l){PSH.fx=PSH.fs.replace('uniform float uXr;','const float uXr=1.;');PSH.fs=PSH.fs.replace('uniform float uXr;','const float uXr=0.;')}
const psFor=x=>{if(!x||!PSH.fx)return PSH;if(!PSHX){const o=PSHX={q:null,get g(){return pUse(this.q).g},get U(){this.g;return this.q.U}},c=GPU.pc.get(PSH.vs+'\n//|\n'+PSH.fx);if(c&&pDone(c))o.q=c;else pbAdd('inside',4,PSH.vs,PSH.fx,c=>{o.q=c})}return PSHX.q?PSHX:PSH};
/* what the sun can see */
const SSP=prog(`layout(location=0)in vec3 a;layout(location=1)in vec2 b;uniform mat4 uVP;out vec2 uv;void main(){uv=b;gl_Position=uVP*vec4(a,1.);}`,`in vec2 uv;uniform sampler2D uM;void main(){if(texture(uM,uv).r>.5)discard;}`);
const SSB=prog(BVS+`uniform vec4 uOff;uniform float uPch,uS3;uniform mat3 uM3;void main(){vec4 st;vec3 w=place(st);float cp=cos(uPch),sq=sin(uPch);w=vec3(w.x,w.y*cp+w.z*sq,w.z*cp-w.y*sq);if(uS3>.5)w=uM3*w;float cs=cos(uOff.w+aI.w),sn=sin(uOff.w+aI.w);w=vec3(w.x*cs+w.z*sn,w.y,w.z*cs-w.x*sn)+uOff.xyz+aI.xyz;gl_Position=uVP*vec4(w,1.);}`,`void main(){}`);
let shN=2048;const shT=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,shN,shN,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);const shF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shT,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
// how light it is (0 night, 1 full day), how gold the light is, how grey the sky is. The clock moves these.
let dayL=1,goldL=0,ovK=0;const nd=(n,d)=>n+(d-n)*dayL;
const SUN=(()=>{const v=[.46,.70,.55],l=Math.hypot(...v);return v.map(k=>k/l)})(),SM=F32(16);
let sunC=[20,TWO?9:4,13],sunE=30;
function sunMap(C,E){sunC=C;sunE=E;const f=SUN.map(k=>-k),l=Math.hypot(f[0],f[2]),r=[-f[2]/l,0,f[0]/l],q=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]],Dz=E>40?E*1.25+30:70;
  // slide by whole shadow pixels so edges do not crawl
  if(E>40){const s=2*E/shN,a=C[0]*r[0]+C[1]*r[1]+C[2]*r[2],b=C[0]*q[0]+C[1]*q[1]+C[2]*q[2],da=Math.round(a/s)*s-a,db=Math.round(b/s)*s-b;C=C.map((k,j)=>k+r[j]*da+q[j]*db)}
  const d=a=>-(a[0]*C[0]+a[1]*C[1]+a[2]*C[2]);SM.set([r[0]/E,q[0]/E,f[0]/Dz,0,r[1]/E,q[1]/E,f[1]/Dz,0,r[2]/E,q[2]/E,f[2]/Dz,0,d(r)/E,d(q)/E,d(f)/Dz,1])}
sunMap(sunC,sunE);

const CAMU=`${HDA}${WGL}uniform sampler2D uRm;
vec4 rmAt(vec3 p,int f){return texelFetch(uRm,ivec2(clamp(int(floor(p.x)),0,41),clamp(int(floor(p.z)),0,25)+f*26),0)*63.75;}
vec4 rm(vec3 p){return rmAt(p,p.y<0.?2:0);}vec4 rm2(vec3 p){return p.y<16.?rmAt(p,1):vec4(0.,0.,42.,26.);}
// sample only the air on this side of a wall or ceiling, so smoke never bleeds through
vec3 hold(vec3 p){vec4 r=p.y<8.?rm(p):rm2(p);return vec3(clamp(p.x,r.x+.5,r.z-.5),p.y<8.?(p.y<0.&&A_BZ?clamp(p.y,-7.5,-.5):clamp(p.y,.5,7.5)):uAd[42].z>.5?(p.y<16.?clamp(p.y,8.5,15.5):clamp(p.y,16.5,uAd[12].w)):clamp(p.y,8.5,uAd[12].z),clamp(p.z,r.y+.5,r.w-.5));}
uniform vec3 uCam,uFw,uRt,uUp;uniform vec2 uTan;uniform sampler2D uD;uniform highp sampler3D uV;uniform float uNc,uFr;
float lin(float z){return 2.*uNc*uFr/(uFr+uNc-(z*2.-1.)*(uFr-uNc));}
uniform highp sampler3D uK3;vec2 volK(vec3 p){p=hold(p);return texture(uK3,vec3((p.x+1.)/44.,(p.z+1.)/28.,(p.y+A_YB1)/A_PY)).rg;}
vec4 vol(vec3 p){p=hold(p);return texture(uV,vec3((p.x+1.)/44.,(p.z+1.)/28.,(p.y+A_YB1)/A_PY));}`;
/* sky, clouds and a distant tree line */
const KSH=prog(FS,`in vec2 uv;out vec4 o;uniform sampler2D uN;uniform vec3 uFw,uRt,uUp,uSun;uniform vec2 uTan;uniform float uNight,uSite,uTime,uOv,uFl,uCity,uGo;
void main(){vec3 d=normalize(uFw+uRt*(uv.x*2.-1.)*uTan.x+uUp*(uv.y*2.-1.)*uTan.y);float y=d.y;vec3 c=mix(vec3(.62,.76,.92),vec3(.13,.29,.60),pow(clamp(y,0.,1.),.55));c=mix(c,vec3(.80,.84,.88),exp(-max(y,0.)*9.)*.75);
 if(y>.01){vec2 q=d.xz/(y+.13)*.055+uTime*.0004;float n=texture(uN,q).r*.62+texture(uN,q*2.7+.3).r*.26+texture(uN,q*6.1).r*.12;float k=smoothstep(.52,.80,n)*smoothstep(.01,.22,y);c=mix(c,vec3(1.02,1.03,1.05)*(.82+.25*n),k*.72);}
 {float n=texture(uN,d.xz/(abs(y)+.22)*.05+uTime*.0012).r*.6+texture(uN,d.xz/(abs(y)+.22)*.13).r*.4;vec3 g=mix(vec3(.40,.43,.46),vec3(.25,.275,.305),clamp(y*1.6,0.,1.))*(.72+.5*n);c=mix(c,g,uOv);c+=uFl*vec3(.6,.65,.8)*(.4+n);}
 float s=max(dot(d,uSun),0.)*(1.-uOv);c+=vec3(1.,.85,.6)*(pow(s,350.)*3.+pow(s,14.)*.13);
 if(uSite>.5){float a=atan(d.x,-d.z)*3.2,h=.006+.026*texture(uN,vec2(a*.21,.2)).r+.012*texture(uN,vec2(a*1.3,.7)).r;if(y<h){vec3 t=mix(vec3(.085,.125,.075),vec3(.045,.075,.045),texture(uN,vec2(a*1.1,y*9.)).r);c=mix(c,mix(t*1.5,vec3(.50,.60,.68),.30),smoothstep(h,h-.006,y));}}
 else if(y<0.)c=mix(c,vec3(.56,.68,.82),smoothstep(0.,-.5,y));
 float sky=0.;if(uCity>.5){float a=atan(d.x,-d.z)*17.,i=floor(a),f=fract(a);float r1=fract(sin(i*91.7)*4375.5),r2=fract(sin(i*37.1+3.)*2371.3);float h=.012+.085*r1*r1*(.4+.6*smoothstep(-.4,1.,sin(a*.21)))+.012*r2;if(y<h&&f>.04*r2){vec3 t=mix(vec3(.20,.22,.25),vec3(.34,.32,.31),r2)*(.8+.3*f);vec2 w=vec2(f*(5.+floor(r1*4.)),y*260.);float wn=step(.3,fract(w.x))*step(.42,fract(w.y));float on=step(.62,fract(sin(dot(floor(w)+i,vec2(12.9,78.2)))*43758.5));t*=mix(1.,.62,wn);c=mix(t,vec3(.55,.63,.70),.42);sky=wn*on;}}
 c=mix(c,c*vec3(1.22,.80,.62)+vec3(.30,.11,.02)*exp(-max(y,0.)*5.),uGo*(1.-uOv*.8));c=mix(c,c*vec3(.018,.026,.055)+sky*vec3(.55,.36,.16)*.55,uNight);o=vec4(c*1.05,1.);}`);
const GSH=prog(`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=3)in vec3 aS;uniform mat4 uVP;uniform vec4 uGq,uWw;uniform float uLk,uHil;uniform int uGn;out vec3 wp,hN;out vec2 hS;float s_(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float gh(vec2 p){float f=max(s_(46.,56.,p.x),s_(-4.,-14.,p.x));float a=s_(-12.,-34.,p.y),b=s_(23.,3.,p.y);return -.75-8.6*mix(a,b,f)*uLk;}
void main(){hN=vec3(0.,1.,0.);hS=vec2(0.);if(uHil>.5){wp=aP-vec3(uWw.x,0.,uWw.y);hN=aN;hS=aS.xy;}else if(uLk<.5){vec2 q=vec2((gl_VertexID&1)*2-1,(gl_VertexID>>1)*2-1);wp=vec3(uGq.x+q.x*uGq.z,-.75,uGq.y+q.y*uGq.z);}else{int c=gl_VertexID/6,k=gl_VertexID%6;ivec2 o=k==0||k==3?ivec2(0,0):k==1?ivec2(1,0):k==2||k==4?ivec2(1,1):ivec2(0,1);vec2 q=vec2(ivec2(c%uGn,c/uGn)+o)/float(uGn)*2.-1.;q=sign(q)*pow(abs(q),vec2(2.2));vec2 p=vec2(21.,0.)+q*420.;wp=vec3(p.x,gh(p),p.y);}gl_Position=uVP*vec4(wp,1.);}`,
`in vec3 wp,hN;in vec2 hS;out vec4 o;uniform sampler2D uN;uniform float uNight,uWet,uSnow,uOv,uLk,uHil;uniform vec4 uRd,uWw;uniform sampler2D uWm;uniform sampler2D uWg;uniform highp sampler2D uWi;uniform vec4 uWb;vec2 gW=vec2(0.),gS=vec2(1.);${LIT}
vec4 wInv(vec2 p){vec2 q=(p-uWb.xy)/uWb.z;ivec2 i=clamp(ivec2(floor(q)),ivec2(0),textureSize(uWi,0)-2);vec2 f=clamp(q-vec2(i),0.,1.);return mix(mix(texelFetch(uWi,i,0),texelFetch(uWi,i+ivec2(1,0),0),f.x),mix(texelFetch(uWi,i+ivec2(0,1),0),texelFetch(uWi,i+ivec2(1,1),0),f.x),f.y);}
float s_(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float gh(vec2 p){float f=max(s_(46.,56.,p.x),s_(-4.,-14.,p.x));float a=s_(-12.,-34.,p.y),b=s_(23.,3.,p.y);return -.75-8.6*mix(a,b,f)*uLk;}
uniform vec4 uGF;
// clumps of taller grass that stand up toward the top of the picture
vec3 tuft(vec2 p,vec3 c){if(abs(uPxl)>1.30)return c;vec2 F=uGF.xy,R=vec2(-F.y,F.x);float cs=2.6;vec2 i0=floor(p/cs);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=i0+vec2(x,y);float h=hs(i*1.37+3.1);if(h>.40)continue;vec2 o=(i+vec2(hs(i+7.3),hs(i+19.7)))*cs,q=p-o;float X=dot(q,R),Y=dot(q,F)*uGF.z,H=.55+1.1*h;if(Y<0.||Y>H||abs(X)>.9)continue;for(int k=0;k<4;k++){float b=float(k)*.24-.36+.1*(hs(i+float(k)*3.)-.5),l=(b+.1*(hs(i+float(k)*5.)-.5))*.9,t=Y/(H*(.55+.45*hs(i+float(k)*11.)));if(t<1.&&abs(X-b-l*t*.5)<.075){return c*(k==1||k==2?1.55:.55);}}}return c;}
// one street: x along it, y across it. R is middle, half width, kind, dry
void rside(vec2 q,vec4 R,float b,float f,float g,float d,float on,inout vec3 c){float ar=abs(q.y),aa=.05+d*.0022;aa=max(aa,(abs(uPxl)-1.)*.5);vec3 cn=vec3(.40,.39,.37)*(.8+.28*b)*(.92+.14*g);
  if(R.z>.5){float s0=R.z>1.5?R.y+.5:R.y+5.2,s1=R.z>1.5?R.y+12.:R.y+10.2,sw=smoothstep(aa,-aa,abs(ar-(s0+s1)*.5)-(s1-s0)*.5);float jn=mix(.5,1.,smoothstep(.0,.05+aa*.6,abs(mod(q.x,5.)-2.5)));c=mix(c,cn*mix(jn,.95,max(smoothstep(50.,130.,d),smoothstep(.3,.8,abs(uPxl)-1.))),sw*on);}
  else{float sh=smoothstep(R.y+4.5,R.y+.5,ar+b*2.);c=mix(c,vec3(.23,.205,.165)*(.6+.5*f+.3*g),sh*.85*on);}}
void rtop(vec2 q,vec4 R,float b,float f,float g,float d,vec2 p,float x,inout vec3 c,inout float gl,inout float rs){float ar=abs(q.y),aa=.05+d*.0022;aa=max(aa,(abs(uPxl)-1.)*.5);float r=smoothstep(aa,-aa,ar-R.y);if(r<=0.)return;vec3 k=vec3(.062,.062,.065)*(.72+.35*b+.34*g*mix(1.,.4,smoothstep(30.,90.,d)));float tk=abs(abs(ar-R.y*(R.z>1.5?.3:.43))-2.6);k*=mix(.86,1.,smoothstep(.2,1.4,tk));float ck=texture(uN,p*.17+.3).g;k*=mix(.55,1.,smoothstep(.0,.10,ck+smoothstep(60.,140.,d)+step(.6,abs(uPxl)-1.)));
   vec3 yl=vec3(.55,.36,.045),wh=vec3(.55);float ln=0.,lx=1.-x,al=1.-smoothstep(1.6,3.4,abs(uPxl)-1.);if(uWw.w>.5&&R.z>.5)k=mix(k,vec3(.40,.39,.37),smoothstep(aa,-aa,abs(ar-R.y+.25)-.28)*lx*al);
   if(R.z<.5){ln=smoothstep(aa,-aa,ar-.2)*step(12.,mod(q.x,40.));k=mix(k,yl*(.6+.5*f),ln*lx*al);k=mix(k,wh*(.55+.5*f),smoothstep(aa,-aa,abs(ar-R.y+.9)-.17)*lx*al);}
   else if(R.z>1.5){ln=smoothstep(aa,-aa,abs(ar-.42)-.17);k=mix(k,yl*(.7+.4*f),ln*lx*al);k=mix(k,wh*(.5+.5*f),smoothstep(aa,-aa,abs(ar-R.y+8.4)-.15)*step(2.,mod(q.x,24.))*lx*al);}
   c=mix(c,k,r);gl=mix(gl,.05,r);rs=max(rs,r);}
float wk(int c,int r,bool v){if(c<0||r<0||c>14||r>36)return 0.;vec4 t=texelFetch(uWg,ivec2(c,r),0);return floor((v?t.g:t.r)*255.+.5);}
float hwk(float k){return k<.5?0.:k<1.5?10.:k<2.5?13.:18.;}
vec2 sbk(float k){return k<1.5?vec2(0.,4.5):k<2.5?vec2(5.2,10.2):vec2(.5,12.);}
/* the street plan. One distance to the edge of the pavement covers straight streets, corners with a
   radius, T corners, bends, changes of width and dead ends, so curbs and sidewalks always join up */
void wroads(vec2 p,float a,float b,float f,float g,inout vec3 c,inout float gl,inout float rs){vec2 W=gW;
 int cb=clamp(int(floor(W.x/640.+.5)),0,14),rn=clamp(int(floor((W.y-124.)/248.+.5)),0,35);vec2 u=vec2((W.x-float(cb)*640.)*gS.x,(W.y-float(rn)*248.-124.)*gS.y);
 float kw=wk(cb-1,rn,false),ke=wk(cb,rn,false),kn=wk(cb,rn-1,true),ks=wk(cb,rn,true);if(cb==0)kw=kn+ks>.5?0.:ke;if(cb==14)ke=kw;if(rn==0&&kn<.5&&ke<.5)kn=ks;
 float n=step(.5,kw)+step(.5,ke)+step(.5,kn)+step(.5,ks);if(n<.5)return;
 float E=ke<.5?hwk(kw):kw<.5?hwk(ke):mix(hwk(kw),hwk(ke),smoothstep(-45.,45.,u.x)),V=ks<.5?hwk(kn):kn<.5?hwk(ks):mix(hwk(kn),hwk(ks),smoothstep(-45.,45.,u.y));
 float kE=u.x>0.?ke:kw,kV=u.y>0.?ks:kn;bool aE=kE>.5,aV=kV>.5;float mE=max(ke,kw),mV=max(kn,ks),R=max(mE,mV)>2.5?15.:max(mE,mV)>1.5?12.5:16.,da=abs(u.y)-E,db=abs(u.x)-V,d;
 if(aE&&aV)d=da<R&&db<R?R-length(vec2(R-da,R-db)):min(da,db);else if(aE)d=da;else if(aV)d=db;else{float rr=min(E,V)*.92;d=length(max(vec2(db,da)+rr,0.))-rr;}
 bool dead=n<1.5;if(dead){float e=length(u)-(max(mE,mV)>1.5?37.:21.),h=clamp(.5+.5*(d-e)/14.,0.,1.);d=mix(d,e,h)-14.*h*(1.-h);}
 float aa=max(.108,(abs(uPxl)-1.)*.5),t=aE&&aV?smoothstep(-6.,6.,da-db):aE?0.:aV?1.:step(E,V);float k1=aE?kE:mE>.5?mE:mV,k2=aV?kV:mV>.5?mV:mE,ct=mix(step(1.5,k1),step(1.5,k2),t);vec2 sw=mix(sbk(k1),sbk(k2),t);float al0=t>.5?W.y:W.x;
 // gravel edge in the country, walks and planting strip in town
 {float sh=smoothstep(sw.y,.5,d+b*2.)*step(-1.,d);c=mix(c,vec3(.23,.205,.165)*(.6+.5*f+.3*g),sh*.85*(1.-ct));
  vec3 cn=vec3(.40,.39,.37)*(.8+.28*b)*(.92+.14*g);float s=smoothstep(aa,-aa,abs(d-(sw.x+sw.y)*.5)-(sw.y-sw.x)*.5),jn=mix(.5,1.,smoothstep(.0,.05+aa*.6,abs(mod(al0,5.)-2.5)));c=mix(c,cn*mix(jn,.95,max(smoothstep(50.,130.,26.),smoothstep(.3,.8,abs(uPxl)-1.))),s*ct);}
 float r=smoothstep(aa,-aa,d);if(r<=0.)return;
 vec3 k=vec3(.062,.062,.065)*(.72+.35*b+.34*g);float al=1.-smoothstep(1.6,3.4,abs(uPxl)-1.);bool iE=aE&&da<0.,iV=aV&&db<0.&&!(iE&&abs(u.x)<V+.1&&false);
 float xE=mV>.5?smoothstep(V+R-1.,V+R,abs(u.x)):dead?smoothstep(36.,40.,abs(u.x)):1.,xV=mE>.5?smoothstep(E+R-1.,E+R,abs(u.y)):dead?smoothstep(36.,40.,abs(u.y)):1.;if(!iE)xE=0.;if(!iV)xV=0.;
 float ln=xE>xV?0.:1.,ar=ln<.5?abs(u.y):abs(u.x),H=ln<.5?E:V,kk=ln<.5?kE:kV,q=ln<.5?W.x:W.y,on=max(xE,xV);
 float tk=abs(abs(ar-H*(kk>2.5?.3:.43))-2.6);k*=mix(1.,mix(.86,1.,smoothstep(.2,1.4,tk)),on);k*=mix(.55,1.,smoothstep(.0,.10,texture(uN,p*.17+.3).g+step(.6,abs(uPxl)-1.)));
 float cd=(ln<.5?texelFetch(uWg,ivec2(max(0,u.x>0.?cb:cb-1),rn),0).b:texelFetch(uWg,ivec2(cb,max(0,u.y>0.?rn:rn-1)),0).a);if(dead||(ln<.5?kE:kV)<.5)cd=ke>.5?texelFetch(uWg,ivec2(cb,rn),0).b:kw>.5?texelFetch(uWg,ivec2(cb-1,rn),0).b:ks>.5?texelFetch(uWg,ivec2(cb,rn),0).a:texelFetch(uWg,ivec2(cb,rn-1),0).a;k=mix(k,vec3(.120,.116,.108)*(.62+.55*b+.2*g),cd*.62);k*=1.-cd*.55*smoothstep(.030,.004,abs(texture(uN,p*.043+.17).r-.5))*(1.-step(.6,abs(uPxl)-1.));k=mix(k,k*.55,cd*smoothstep(.62,.70,texture(uN,p*.017+.6).g)*.6);
 // a dirt road: packed tan ground, two darker wheel tracks, thin grass down the middle, ragged edges, puddles in the ruts
 if(cd<.02){float nz=texture(uN,p*.021+.4).r,n2=texture(uN,p*.11).g,rr2=smoothstep(.6,-1.6,d+(nz-.5)*5.+(n2-.5)*2.6);vec3 dk=mix(vec3(.235,.168,.098),vec3(.165,.112,.062),smoothstep(.35,.75,nz))*(.80+.30*b+.28*g);float rt=smoothstep(1.7,.4,abs(ar-3.4)+(n2-.5)*.9)*on;dk*=1.-.34*rt;dk=mix(dk,dk*.62,smoothstep(.62,.70,texture(uN,p*.05+.2).g)*.7);dk=mix(dk,c*1.02,smoothstep(1.35,.25,ar+(nz-.5)*2.2)*.75*on*step(1.5,3.-n*.01));c=mix(c,dk,rr2);rs=max(rs,rr2*.35);return;}
 k=mix(k,vec3(.40,.39,.37),smoothstep(aa,-aa,abs(d+.25)-.30)*ct*al);al*=1.-.55*cd;vec3 yl=vec3(.55,.36,.045),wh=vec3(.55);
 if(kk<1.5){k=mix(k,yl*(.6+.5*f),smoothstep(aa,-aa,ar-.24)*step(14.,mod(q,40.))*on*al);k=mix(k,wh*(.55+.5*f),smoothstep(aa,-aa,abs(ar-H+1.1)-.19)*on*al);}
 else if(kk>2.5){k=mix(k,yl*(.7+.4*f),smoothstep(aa,-aa,abs(ar-.45)-.19)*on*al);k=mix(k,wh*(.5+.5*f),smoothstep(aa,-aa,abs(ar-H+8.6)-.17)*step(12.,mod(q,24.))*on*al);}
 else k=mix(k,yl*(.6+.4*f),smoothstep(aa,-aa,ar-.2)*step(14.,mod(q,24.))*on*al*.8);
 // crosswalks and stop lines. A light has both, a stop sign has the line
 float am=1.-smoothstep(1.4,2.6,abs(uPxl)-1.);if(n>2.5&&am>0.){bool sg=max(mE,mV)>2.5&&min(mE,mV)>1.5;vec3 w2=vec3(.5)*(.6+.5*f);
  if(iE&&(sg||kE<mV+.1)){float s=abs(u.x)-V;if(sg&&s>3.5&&s<10.5&&abs(u.y)<E-.6)k=mix(k,w2,step(.5,fract(u.y/4.))*am);if(s>R-2.4&&s<R-.8&&u.y*u.x<0.&&abs(u.y)>.6&&abs(u.y)<E-.8)k=mix(k,w2,am);}
  if(iV&&(sg||kV<mE+.1&&!(kV==mE&&n<3.5&&false))){float s=abs(u.y)-E;if(sg&&s>3.5&&s<10.5&&abs(u.x)<V-.6)k=mix(k,w2,step(.5,fract(u.x/4.))*am);if(s>R-2.4&&s<R-.8&&u.y*u.x>0.&&abs(u.x)>.6&&abs(u.x)<V-.8)k=mix(k,w2,am);}}
 c=mix(c,k,r);gl=mix(gl,.05,r);rs=max(rs,r);}
// pools of light under the street lamps, which stand at set steps down each street
float wPool(vec2 q){float d=dot(q,q);return 1.05/(1.+d*.0022)*smoothstep(4200.,900.,d);}
float wLamp(){vec2 W=gW;if(W.x<0.||W.y<0.||W.x>8960.||W.y>8928.)return 0.;float o=0.;int c=int(floor(W.x/640.)),r=int(floor((W.y-124.)/248.+.5));float k=wk(c,r,false);if(k>1.5){float s=k>2.5?80.:120.,x=W.x-float(c)*640.;for(int j=-1;j<=1;j++){float i=floor((x-60.)/s+.5)+float(j),X=60.+i*s;if(i<0.||X>=620.)continue;float sd=mod(floor(X/40.),2.)>.5?1.:-1.;o+=wPool(vec2(x-X,W.y-float(r)*248.-124.-sd*(hwk(k)-6.)));}}
 int cb=int(floor(W.x/640.+.5)),r0=int(floor((W.y-124.)/248.));k=wk(cb,r0,true);if(k>1.5){float s=k>2.5?80.:110.,z=W.y-124.-float(r0)*248.;for(int j=-1;j<=1;j++){float i=floor((z-50.)/s+.5)+float(j),Z=50.+i*s;if(i<0.||Z>=210.)continue;float sd=mod(floor(Z/40.),2.)>.5?1.:-1.;o+=wPool(vec2(z-Z,W.x-float(cb)*640.-sd*(hwk(k)-6.)));}}return o;}
// what covers the ground away from the streets, and water. Gives back 1 for open water
float bt_(ivec2 c){return step(11.5,floor(texelFetch(uWm,c,0).a*12.75+.5));}
float wland(vec2 p,float a,float b,float f,float g,inout vec3 c){vec2 W=clamp(gW,vec2(3.),vec2(8957.,8920.));
 vec2 jt=vec2(b-.5,f-.5)*3.;vec4 m=texture(uWm,(W+jt)/vec2(8960.,8928.));float ty=floor(texelFetch(uWm,ivec2(W/5.),0).a*12.75+.5);{float a2=texture(uN,W*.0031).r,a3=texture(uN,W*.0009+.3).r;c=mix(c,mix(vec3(.066,.100,.028),vec3(.098,.135,.042),a2*.6+a3*.5),.45+.5*smoothstep(.4,1.8,abs(uPxl)-1.));}float zf=smoothstep(.5,1.6,abs(uPxl)-1.);
 if(ty>.5){if(ty<1.5)c=mix(vec3(.040,.062,.020),vec3(.075,.085,.030),a*.6+b*.5)*(.6+.6*f);
  else if(ty<2.5)c=vec3(.36,.27,.085)*(.62+.35*a+.30*f)*mix(.72+.36*step(.4,fract(W.x/3.)),.94,zf);
  else if(ty<3.5){float rw=abs(fract(W.x/5.)-.5);c=mix(vec3(.070,.135,.022)*(.7+.6*f),vec3(.13,.092,.045),mix(smoothstep(.30,.40,rw),.28,zf))*(.8+.35*a);}
  else if(ty<4.5)c=vec3(.155,.100,.052)*(.70+.4*a+.3*f)*mix(.78+.30*step(.5,fract(W.x/4.)),.93,zf);
  else if(ty<5.5){/* tall meadow grass, bent in patches, with flowers in it up close */c=mix(vec3(.158,.146,.052),vec3(.092,.128,.036),smoothstep(.25,.75,a*.55+b*.45))*(.70+.45*f+.18*g);float fw=step(.905,g)*step(.52,b)*(1.-zf);c=mix(c,b>.62?vec3(.55,.42,.05):b>.57?vec3(.42,.40,.36):vec3(.26,.12,.34),fw*.75);}
  else if(ty<6.5)c=vec3(.062,.112,.030)*(.75+.35*a+.2*f);
  else if(ty<7.5)c=mix(vec3(.20,.18,.145),c,smoothstep(.45,.7,a)*.6)*(.75+.35*f);
  else if(ty<8.5)c=vec3(.17,.155,.14)*(.6+.7*f);
  else if(ty<9.5)c=vec3(.062,.108,.030)*(.84+.24*a+.12*f)*mix(mix(.965,1.04,step(.5,fract((W.x+W.y*.25)/11.))),1.,zf);
  else if(ty<10.5)c=mix(c*vec3(1.10,.95,.80),vec3(.140,.112,.062)*(.75+.5*f),smoothstep(.56,.84,a*.55+b*.5)*.62);}
 if(abs(uPxl)>.5&&(ty<.5||ty>9.5)&&abs(uPxl)<1.3)c=tuft(p,c);vec2 mg=texture(uWm,(W+jt*.10)/vec2(8960.,8928.)).gb;
 {vec2 bq=W/5.-.5;ivec2 bi=ivec2(floor(bq));vec2 bf=fract(bq);float bb=mix(mix(bt_(bi),bt_(bi+ivec2(1,0)),bf.x),mix(bt_(bi+ivec2(0,1)),bt_(bi+ivec2(1,1)),bf.x),bf.y);if(bb>.05)c=mix(c,mix(vec3(.013,.012,.011),vec3(.050,.046,.040),f*g*1.6),smoothstep(.28,.52,bb+(b-.5)*.55));}
 // bank or sand, then concrete, then asphalt
 float sand=smoothstep(.18,.30,m.r);c=mix(c,vec3(.33,.28,.17)*(.75+.3*b+.2*f),sand);
 float cn=smoothstep(.46,.54,mg.x);if(cn>0.&&ty>10.5&&ty<11.5)c=mix(c,vec3(.27,.24,.19)*(.62+.45*f+.30*g),cn*(.82+.18*b));else if(cn>0.){float j=min(abs(mod(W.x,10.)-5.),abs(mod(W.y,10.)-5.));c=mix(c,vec3(.36,.35,.33)*(.80+.24*b+.1*g)*mix(mix(.66,1.,smoothstep(.0,.12,j)),.97,zf),cn);}
 float as=smoothstep(.46,.54,mg.y);c=mix(c,vec3(.078,.079,.082)*(.76+.35*b+.2*g),as);
 return smoothstep(.60,.70,m.r);}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
/* hillsides. The same ground as the flat land at the foot, rougher higher up, bare layered rock where it is steep or high.
   The rock lies in tilted beds that have split into slabs, some darker, with a shadow under each step */
void hilly(vec3 w,vec3 no,float h,float a,float b,float f,float k,inout vec3 c,inout vec3 n){vec3 p=uPxl>.5?(floor(w*4.+no*.01)+.5)/4.:w;float bg=n3(w*.043),m1=n3(p*.17);
 vec3 hg=mix(vec3(.048,.072,.022),vec3(.100,.104,.040),a*.5+m1*.5)*(.60+.62*f);vec3 gr=mix(c,hg,smoothstep(3.,26.,h+(b-.5)*12.));gr=mix(gr,vec3(.135,.110,.062)*(.6+.6*f),smoothstep(.62,.80,m1*.5+b*.5)*.55*smoothstep(4.,16.,h));
 float r1=smoothstep(-.03,.03,(.835-no.y)+(bg-.5)*.26+(m1-.5)*.14)*smoothstep(5.,15.,h+b*7.),r2=smoothstep(-.02,.02,(h-168.)*.0042+(bg-.5)*.42+(m1-.5)*.20),rk=max(r1,r2);
 if(rk>.01){float yy=p.y+(n3(w*.021)-.5)*30.+p.x*.05,lw=fwidth(w.y)*.5,n1=n3(p*1.1),sl=smoothstep(.90,.78,no.y);vec2 wv=vec2(n3(w*.09+3.),n3(w*.09+11.))-.5;
  float ly=floor(yy/3.4),u1=(dot(w.xz,vec2(.82,.57))+wv.x*9.)/8.+h3(vec3(ly,4.,1.))*9.;vec2 fq=(mat2(.86,.5,-.5,.86)*w.xz+wv*11.)/vec2(11.,7.5);fq.x+=h3(vec3(floor(fq.y),7.,2.))*3.;
  float bA=h3(vec3(floor(u1),ly,5.)),bB=h3(vec3(floor(fq),6.)),bd=mix(bB,bA,sl),fdk=1.-smoothstep(.45,1.3,lw+(abs(uPxl)-1.)*2.2);
  float jA=min(smoothstep(0.,.17,fract(yy/3.4)),smoothstep(0.,.05,min(fract(u1),1.-fract(u1)))),jB=smoothstep(0.,.045,min(min(fract(fq.x),1.-fract(fq.x)),min(fract(fq.y),1.-fract(fq.y))*.8));
  vec3 rc=mix(vec3(.112,.103,.090),vec3(.215,.197,.170),bd*.55+m1*.25+bg*.2)*(.78+.36*n1);rc*=mix(1.,mix(.60+.40*jB,.52+.48*jA,sl),.35+.65*fdk);rc=mix(rc,vec3(.075,.090,.034)*(.7+.5*n1),smoothstep(.62,.72,n3(p*.33+3.))*.55*smoothstep(.70,.9,no.y));
  c=mix(gr,rc,rk);c*=1.-1.12*rk*(1.-rk);n=normalize(n+(vec3(bd,h3(vec3(bd*91.,1.,2.)),h3(vec3(bd*57.,3.,4.)))-.5)*vec3(.55,.2,.55)*rk);}else c=gr;}
void main(){vec2 p=wp.xz;float d=length(p-uCam.xz);if(abs(uPxl)>.5)d=26.;if(uWw.w>.5){vec4 v=wInv(p+uWw.xy);gW=p+uWw.xy+v.xy;gS=v.zw;}if(A_BZ&&p.x>uAd[13].x&&p.x<uAd[13].z&&p.y>uAd[13].y&&p.y<uAd[13].w)discard;if(uTic>.5){o=vec4(vec3(.16+.05*texture(uN,p*.1).r),1.);return;}
 vec2 pq=uPxl>.5?(floor(p*1.6)+.5)/1.6:p;float a=texture(uN,pq*.021).r,b=texture(uN,pq*.13).r,f=texture(uN,pq*.61).r,g=texture(uN,pq*1.7).a;vec3 n=uHil>.5?normalize(hN):uLk>.5?normalize(vec3(gh(p-vec2(1.,0.))-gh(p+vec2(1.,0.)),2.,gh(p-vec2(0.,1.))-gh(p+vec2(0.,1.)))):vec3(0.,1.,0.);
 if(uLk>.5&&p.y<-46.+5.*(b-.5)&&p.y>-370.){float k=smoothstep(260.,20.,d);vec2 r0=vec2(texture(uN,p*.031+vec2(uTime*.010,uTime*.006)).r-.5,texture(uN,p*.037-vec2(uTime*.007,uTime*.011)).r-.5)*.16+vec2(texture(uN,p*.17+uTime*.03).r-.5,texture(uN,p*.19-uTime*.026).r-.5)*.13*k;vec3 m=normalize(vec3(r0.x,1.,r0.y)),v=normalize(wp-uCam),r=reflect(v,m);r.y=abs(r.y);float fr=.03+.97*pow(1.-max(dot(-v,m),0.),5.);float sh=smoothstep(-46.,-74.,p.y);vec3 w=mix(vec3(.075,.105,.075),vec3(.010,.038,.050),sh)*(uSky*1.1+.35*uSunC);vec3 sk=mix(vec3(.80,.90,1.)*1.05,vec3(.36,.56,.92),smoothstep(0.,.5,r.y))*(uSky*1.25);w=mix(w,sk,fr);w+=uSunC*pow(max(dot(r,uSun),0.),260.)*.8;if(uSnow>.3)w=mix(w,vec3(.72,.77,.82)*(uSky+.3*uSunC)*(.85+.3*a),.88);vec3 hz=mix(vec3(.66,.74,.80),vec3(.40,.43,.46),uOv);hz*=mix(vec3(1.),vec3(.02,.028,.05),uNight);o=vec4(mix(w,hz,smoothstep(160.,640.,d)*.75),1.);return;}
 vec3 c=mix(vec3(.050,.098,.026),vec3(.105,.150,.045),a*.75+b*.35);c*=mix(.95,.55+.55*f+.42*g,smoothstep(120.,14.,d));c=mix(c,vec3(.16,.14,.07),smoothstep(.66,.86,texture(uN,pq*.033+.4).r)*.35);float gl=0.,wat=0.;if(abs(uPxl)>.5){c*=vec3(1.10,.86,.92);if(uWw.w<.5)c=tuft(p,c);}if(uWw.w>.5)wat=wland(p,a,b,f,g,c);if(uRd.w>0.)c=mix(c,vec3(.255,.185,.105)*(.62+.42*b+.28*f)*mix(1.,.7,smoothstep(.55,.8,a)),uRd.w*(.72+.28*smoothstep(.35,.6,b)));
 float re=uRd.x-uRd.y,dl=(re-26.)*.5;vec2 q=abs(p-vec2(6.5,26.+dl))-vec2(5.2,dl);float e=uAd[14].x>.5?max(q.x,q.y):9.;vec3 k=vec3(.36,.355,.34)*(.78+.3*b)*(.92+.14*g);k*=mix(.45,1.,smoothstep(.0,.05,abs(mod(p.y,9.)-4.5)));c=mix(c,k,smoothstep(.12,-.05,e+b*.12));
 float w2=(re-(uRd.z>1.5?12.:uRd.z>.5?5.2:0.)-29.)*.5;e=9.;for(int i=0;i<int(uAd[14].y);i++){vec4 D=uAd[22+i];q=abs(p-vec2(D.x,D.y+w2))-vec2(D.z,w2);e=min(e,max(q.x,q.y));}k=vec3(.44,.43,.41)*(.8+.28*b)*(.92+.14*g);k*=mix(.45,1.,smoothstep(.0,.045,abs(mod(p.y,4.)-2.)));c=mix(c,k,smoothstep(.08,-.04,e+b*.1));
 vec2 h=abs(p-vec2(21.,13.))-vec2(21.,13.);float w=max(h.x,h.y);if(uAd[14].z>.5&&w<2.3&&!(p.x>1.2&&p.x<18.6&&p.y>20.)&&!(p.x>(A_HM?14.1:17.6)&&p.x<(A_HM?18.9:22.4)&&p.y<4.)){vec3 m=vec3(.075,.043,.026)*(.35+1.25*texture(uN,p*.9).r*texture(uN,p*2.6+.2).a*2.);c=mix(c,m,smoothstep(2.3,2.05,w+b*.4));}
if(A_FLAT&&!A_KF){float ze=re-(uRd.z>1.5?12.:uRd.z>.5?5.2:0.);vec2 a0=vec2(-13.,30.2),a1=vec2(55.,ze);float ei=min(min(p.x-a0.x,a1.x-p.x),min(p.y-a0.y,a1.y-p.y));vec3 ak=vec3(.075,.075,.078)*(.72+.35*b+.34*g)*mix(.6,1.,smoothstep(.0,.10,texture(uN,p*.17+.3).g));float sx=abs(mod(p.x+.5,9.)-4.5),ln=smoothstep(.22,.12,abs(sx-4.5)+.0)*step(p.y,49.)*step(31.5,p.y);ak=mix(ak,vec3(.62)*(.6+.4*f),ln*.85);ak*=1.-.35*smoothstep(1.6,.2,length(vec2(sx,(p.y-41.)*.35)))*smoothstep(.35,.7,b);c=mix(c,ak,smoothstep(-.05,.15,ei));vec2 sq=abs(p-vec2(21.,28.1))-vec2(23.,2.2);float se=max(sq.x,sq.y);vec3 sk=vec3(.44,.43,.41)*(.8+.28*b)*(.92+.14*g);sk*=mix(.5,1.,smoothstep(.0,.045,abs(mod(p.x,5.)-2.5)));c=mix(c,sk,smoothstep(.06,-.06,se));}
 if(uLk>.5)c=mix(c,vec3(.30,.245,.165)*(.7+.5*f+.2*g),smoothstep(-39.,-43.,p.y+3.*(b-.5)));float rs=0.;if(uHil>.5)hilly(wp,normalize(hN),hS.x,a,b,f,g,c,n);if(uWw.w>.5)wroads(p,a,b,f,g,c,gl,rs);else{rside(vec2(p.x,p.y-uRd.x),uRd,b,f,g,d,1.,c);rtop(vec2(p.x,p.y-uRd.x),uRd,b,f,g,d,p,0.,c,gl,rs);}
 if(uHil>.5){n=normalize(mix(n,normalize(hN),rs));c*=1.+.42*dot(normalize(hN).xz,normalize(uSun.xz))*smoothstep(2.,14.,hS.x);}
 {float pd=smoothstep(.50,.66,texture(uN,p*.06).r*.6+texture(uN,p*.21).r*.4)*uWet;c*=1.-.38*uWet;gl=max(gl,uWet*.35+pd*.6);float sn=smoothstep(.0,.35,uSnow*1.35-texture(uN,p*.05).r*.45-texture(uN,p*.37).r*.35);{float rz=abs(p.y-uRd.x),tk=smoothstep(1.7,.5,abs(abs(rz-uRd.y*(uRd.z>1.5?.3:.43))-2.6));sn*=1.-rs*(.45+.5*tk);}c=mix(c,vec3(.76,.79,.84)*(.93+.1*b),sn);}
 if(wat>0.&&rs<.5){vec2 W=gW;float k1=texture(uN,W*.012+vec2(uTime*.004,uTime*.007)).r,k2=texture(uN,W*vec2(.017,.031)+vec2(uTime*.006,-uTime*.008)).r*.62+texture(uN,W*vec2(.061,.047)-vec2(uTime*.009,uTime*.004)).r*.38;vec3 wc=mix(vec3(.016,.085,.125),vec3(.032,.150,.200),k1);wc+=vec3(.20,.27,.30)*smoothstep(.62,.80,k2)*.16*(1.-smoothstep(.45,1.1,abs(uPxl)-1.));if(uSnow>.3)wc=mix(wc,vec3(.62,.68,.74),.85);c=mix(c,wc,wat);}
 vec3 sp;vec3 l=lit(wp,n,0.,gl,sp);{vec4 A_=uAd[15];vec2 sA=max(abs(A_.yw),.05),cA=A_.xz+vec2(21.,13.)/A_.yw;h=abs(p-cA)-vec2(21.,13.)/sA;}l*=mix(.34,1.,smoothstep(-.2,3.4,length(max(h,0.))));if(uNight>.35&&uWw.w>.5)l+=wLamp()*vec3(1.35,.92,.50)*smoothstep(.35,.7,uNight);c=c*l+sp*.16+uWet*.05*uSky;
 vec3 hz=mix(vec3(.66,.74,.80),vec3(.40,.43,.46),uOv);hz*=mix(vec3(1.),vec3(.02,.028,.05),uNight);c=mix(c,hz,smoothstep(130.,640.,d)*mix(.8,1.,uOv));o=vec4(c,1.);}`,LT_GSH);
/* contact shading from the depth picture, half size */
const ASH=prog(FS,`in vec2 uv;out vec4 o;uniform float uAs,uAsM;${CAMU}
vec3 P(vec2 u){vec2 s=vec2(textureSize(uD,0));u=(floor(clamp(u,vec2(0.),vec2(.9999))*s)+.5)/s;float z=lin(texture(uD,u).r);return vec3((u*2.-1.)*uTan*z,z);}
void main(){vec3 p=P(uv);if(p.z>uAsM){o=vec4(1.);return;}vec2 px=1./vec2(textureSize(uD,0));vec3 a=P(uv+vec2(px.x,0.))-p,b=p-P(uv-vec2(px.x,0.)),c=P(uv+vec2(0.,px.y))-p,d=p-P(uv-vec2(0.,px.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d,n=normalize(cross(dx,dy));if(n.z>0.)n=-n;
 float r=clamp(.9/(p.z*uTan.y),.006,.16),oc=0.;int k=(int(gl_FragCoord.x)&3)+((int(gl_FragCoord.y)&3)<<2);float t=float((k*7)&15)*.3927;
 for(int i=0;i<10;i++){float f=(float(i)+.6)/10.,g=t+float(i)*2.4;vec3 v=P(uv+vec2(cos(g)/uAs,sin(g))*f*r)-p;float q=dot(v,v);oc+=max(dot(v,n)-.03-min(p.z,150.)*.0012,0.)/(q+.18)*smoothstep(9.,2.,q);}
 o=vec4(vec3(clamp(1.-oc*.21,.18,1.)),1.);}`);
/* smoke and flame inside the house: the ray walks through the simulated gas itself */
const VSH=prog(FS,`in vec2 uv;layout(location=0)out vec4 o;layout(location=1)out vec4 o2;uniform sampler2D uC,uN,uAo;uniform float uTime,uK,uKA,uTic,uAmbS,uPxl;uniform int uSt2;uniform highp sampler3D uVl;${CAMU}
// smoke is textured in the frame of the moving gas: two copies slide with the flow and fade into each other
vec2 nz2(vec3 p){return vec2(texture(uN,p.xz*.075+vec2(p.y*.11,uTime*.012)).r,texture(uN,vec2(p.x+p.z*.7,p.y*1.5-uTime*.22)*.062).b);}
vec3 heatc(float t){return t>700.?vec3(.93,.12,.06):t>400.?vec3(.98,.5,.06):vec3(.95,.85,.3);}
void main(){vec3 c=texture(uC,uv).rgb;float z=lin(texture(uD,uv).r);if(uTic<.5){vec2 q=1./vec2(textureSize(uAo,0)),u0=floor(uv/q+.5)*q;float a=0.;a+=texture(uAo,u0+q*vec2(-1.,-1.)).r+texture(uAo,u0+q*vec2(1.,-1.)).r+texture(uAo,u0+q*vec2(-1.,1.)).r+texture(uAo,u0+q*vec2(1.,1.)).r;c*=mix(a*.25,1.,uPxl>.5||uFr>1601.?0.:smoothstep(90.,150.,z));}o2=vec4(0.);
 vec3 d=uFw+uRt*(uv.x*2.-1.)*uTan.x+uUp*(uv.y*2.-1.)*uTan.y;float ld=length(d);float tm=z*ld;d/=ld;
 vec3 iv=1./d,a=(vec3(WB.x,uAd[10].z,WB.y)-uCam)*iv,b=(vec3(WB.z,uAd[10].w,WB.w)-uCam)*iv,lo=min(a,b),hi=max(a,b);float t0=max(max(lo.x,lo.y),max(lo.z,0.)),t1=min(min(hi.x,hi.y),min(hi.z,tm));
 if(t1<=t0){o=vec4(c,1.);return;}
 int N=uSt2;float hF=0.,sL=0.;float dt=(t1-t0)/float(N);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float tr=1.;vec3 ac=vec3(0.);float mx=0.;
 for(int i=0;i<N;i++){vec3 p=Wi(uCam+d*(t0+(float(i)+j)*dt));if(p.y>(A_FLAT?A_RFH:FH_+min(p.z,26.-p.z)*.5))continue;vec4 q=vol(p);if(q.r+q.b+q.a<.004)continue;
  vec3 hp=hold(p);vec3 vl=(texture(uVl,vec3((hp.x+1.)/44.,(hp.z+1.)/28.,(hp.y+A_YB1)/A_PY)).rgb-.5)*24.;float ph=fract(uTime*.42+j*.05),ph2=fract(ph+.5);vec2 nn=mix(nz2(p-vl*(ph-.5)*1.5),nz2(p-vl*(ph2-.5)*1.5+vec3(7.3,2.1,4.7)),abs(ph*2.-1.));float n=nn.x,n2=nn.y;float k=p.y>8.?uKA:uK;
  float hr=smoothstep(170.,470.,q.g*1200.);if(hr>.01){float r1=texture(uN,vec2(p.x*.8+p.z*.6-uTime*.9,p.y*1.3+uTime*.55)*.085).b,r2=texture(uN,vec2(p.x*.6-p.z*.8+uTime*1.3,p.y*1.7+uTime*.9)*.16).b;n2=mix(n2,r1*.65+r2*.35,hr);n=mix(n,.35+r1*.75,hr);}
  float ed=(1.-n*.55-n2*.65)*.17,rr=max(q.r-max(ed,0.),0.)/(1.-max(ed,0.)*.6);float s=mix(rr,q.r,smoothstep(.25,.8,q.r))*3.*(.15+n*n2*3.1)*k*(1.+.5*hr),st=q.a*2.5*k*(.4+n);float T=q.g*1200.;mx=max(mx,T*step(.02,q.g));
  float al=1.-exp(-(s*.62+st*.4)*dt);vec3 up=vol(p+vec3(0.,1.2,0.)).rgb;vec2 kc=volK(p);vec3 sm=mix(mix(vec3(.30,.295,.285),vec3(.105,.066,.036),clamp(kc.g*1.5,0.,1.)),vec3(.0062,.0056,.0052),clamp(kc.r*1.25,0.,1.))*uAmbS*(1.2-.9*up.r);sm*=mix(1.,.72,clamp(q.r*1.5,0.,1.));sm=mix(sm,vec3(.62,.64,.66)*uAmbS*2.,st/(s+st+.001));
  sm+=vec3(1.15,.26,.04)*(smoothstep(330.,900.,T)*.22+q.b*.75);ac+=tr*al*sm;sL+=tr*al*dot(sm,vec3(.3,.59,.11));
  if(q.b>.01){vec2 wq=texture(uN,vec2(p.x*.6-p.z*.7,p.y*.45-uTime*1.1)*.11).rb-.5;float fl=texture(uN,vec2(p.x*.9+p.z*.5+wq.x*2.4,p.y*.55-uTime*2.2+wq.y*1.6)*.17).r*.56+texture(uN,vec2(p.x*.5-p.z*.9+wq.y*2.,p.y*.7-uTime*3.1)*.33).r*.44;float rr=1.-abs(fl*2.-1.);float fe=smoothstep(.02,.50,q.b*1.35+fl*1.25-1.02);hF+=tr*(1.-exp(-fe*1.25*dt))*(.42+fe*.62+rr*.58)*(p.y>8.?min(1.,uKA*4.):1.);ac+=tr*(1.-exp(-fe*1.25*dt))*mix(mix(vec3(.85,.10,.008),vec3(2.2,.52,.045),smoothstep(.1,.55,fe)),vec3(3.6,1.55,.30),smoothstep(.55,1.,fe*.7+rr*.42))*(p.y>8.?min(1.,uKA*4.):1.);}
  tr*=1.-al;if(tr<.02)break;}
 if(uTic>.5){float g=smoothstep(260.,620.,mx);o=vec4(mix(c,heatc(mx),g*.3),1.);return;}
 if(uPxl>.5){o=vec4(c,1.);o2=vec4(hF,1.-tr,sL,1.-tr);return;}
 o=vec4(c*tr+ac,1.);}`,LT_VSH);
/* Two pictures out of one program is what Windows takes hardest: it puts the program together all over again the first time it draws, and nothing else on the
   screen moves until that is done. So there the air comes as two programs with one picture each: the shade in the corners, and the smoke and fire */
let VAO=null,VSR=null,VS0=null;const pgOf=()=>({q:null,get g(){return pUse(this.q).g},get U(){this.g;return this.q.U}}),pgGet=(nm,o,vs,fs)=>{const c=GPU.pc.get(vs+'\n//|\n'+fs);if(c&&pDone(c))o.q=c;else pbAdd(nm,0,vs,fs,c=>{o.q=c});return o};
if(HOLD&&VSH.l){VS0=pgOf();VS0.q=VSH.l;/* noise at full size inside the loop */const g=VSH.fs.replace(/texture\(uN,/g,'uNx(').replace('vec2 nz2(vec3 p)','vec4 uNx(vec2 q){return textureLod(uN,q,0.);}\nvec2 nz2(vec3 p)').replace('layout(location=1)out vec4 o2;','').replace('o2=vec4(0.);',''),px='if(uPxl>.5){o=vec4(c,1.);o2=vec4(hF,1.-tr,sL,1.-tr);return;}',m0='if(t1<=t0){o=vec4(c,1.);return;}';
  VSH.fsR=g.replace(px,'');VSH.fs=g.replace(m0,'if(t1<=t0){o=uTic>.5?vec4(c,1.):vec4(0.);return;}').replace(px,'if(uTic<.5){o=vec4(hF,1.-tr,sL,1.-tr);return;}');VAO=pgOf();VAO.fs=g.slice(0,g.indexOf('vec3 d=uFw+uRt'))+'o=vec4(c,1.);}'}
const vsFor=tc=>!VAO||tc?VSH:(VSR||(VSR=pgGet('air',pgOf(),VSH.vs,VSH.fsR))).q?VSR:VS0;
/* flames, smoke and steam */
const QSH=prog(`layout(location=0)in vec2 q;layout(location=1)in vec4 a;layout(location=2)in vec4 b;layout(location=3)in vec4 e;layout(location=4)in vec4 d0;uniform mat4 uVP;${CAMU}out vec2 uv;out vec4 vb,ve;out float vz,vt;out vec3 wp;flat out vec4 bxr;flat out float byc;
void main(){float s=sin(b.x),k=cos(b.x);bool f=e.w>.5;vec2 r=vec2(q.x*k-q.y*s,q.x*s+q.y*k)*a.w;
 bxr=vec4(-99.,-99.,199.,199.);byc=999.;if(f&&b.w>.01){vec3 as=Wi(a.xyz);bxr=as.y<8.?rm(as):rm2(as);byc=1.;}vec3 p=a.xyz+uRt*r.x+uUp*r.y;if(f){float v=q.y*.5+.5,L=a.w*(e.z>.5?2.9:2.8+.9*s*s),w_=a.w*(e.z>.5?1.02:.92+.30*k*k);vec3 T=d0.xyz+vec3(0.,2.*d0.w*v,0.);p=a.xyz+d0.xyz*L*(v-.10)+vec3(0.,d0.w*L*v*v,0.)+uRt*sin(v*2.6+b.x)*a.w*.12*v;vec3 sd=cross(T,p-uCam);float sl=length(sd),dl=length(p-uCam)*length(T);sd=normalize(mix(uRt,sd/max(sl,1e-4)*(dot(sd,uRt)<0.?-1.:1.),smoothstep(.10,.45,sl/max(dl,1e-4))));p+=sd*q.x*w_;}wp=p;gl_Position=uVP*vec4(p,1.);uv=q;vb=b;ve=e;vz=dot(p-uCam,uFw);
 float t=1.;if(b.w>.01){vec3 d=(a.xyz-uCam)/8.;float l=length(d);for(int i=0;i<8;i++){vec3 x=Wi(uCam+d*(float(i)+.5));if(all(greaterThan(x,vec3(0.)))&&x.x<42.&&x.z<26.&&x.y<A_RTOP)t*=exp(-vol(x).r*3.*.42*l*b.w);}}vt=t;}`,
`in vec2 uv;in vec4 vb,ve;in float vz,vt;in vec3 wp;flat in vec4 bxr;flat in float byc;out vec4 o;uniform sampler2D uN;uniform float uShell,uPxl;uniform vec2 uPx;uniform vec3 uSunC,uSky,uSun;uniform vec4 uL[8];uniform float uTime;${CAMU}
void main(){float sz=lin(texture(uD,gl_FragCoord.xy*uPx).r);float soft=clamp((sz-vz)/(ve.w>.5?.7:1.8),0.,1.)*clamp((vz-.5)*.6,0.,1.);if(byc<2.){vec3 ws=Wi(wp);vec2 e=max(bxr.xy-ws.xz,ws.xz-bxr.zw);soft*=1.-smoothstep(-.05,.3,max(e.x,e.y));if(uShell>.5)soft*=1.-smoothstep(-.1,.2,ws.y-(A_FLAT?A_RFH:FH_+min(ws.z,26.-ws.z)*.5));}if(soft<=0.)discard;float lf=vb.y;
 if(ve.w>.5){float y=(uv.y+1.)*.5,t=uTime*1.2+ve.x*9.;bool flat_=ve.z>.5;
  // the sheet of flame is bent by two sizes of eddy, then torn into tongues and holes as it rises
  vec2 w1=texture(uN,vec2(uv.x*.10+ve.x,y*.13-t*.34+ve.y)).rb-.5,w2=texture(uN,vec2(uv.x*.27+ve.y,y*.30-t*.78)).rb-.5;float am=flat_?.35:.22+1.15*y;
  vec2 q=vec2(uv.x+w1.x*am*1.25+w2.x*am*.55,y+w1.y*.30+w2.y*.14);float yb=smoothstep(0.,.34,y);float wd=(flat_?1.-.42*y:mix(.86,.20,pow(y,.9)))*mix(.62,1.,yb);float dd=1.-abs(q.x)/wd;if(dd<=0.)discard;
  float n1=texture(uN,vec2(q.x*.21+ve.x,q.y*.17-t*.58)).r,n2=texture(uN,vec2(q.x*.52+ve.y,q.y*.33-t*1.06)).r,n3=texture(uN,vec2(q.x*1.15-ve.x,q.y*.62-t*1.75)).r;
  float rg=1.-abs(n1*2.-1.);rg=rg*rg*rg*.62+pow(1.-abs(n2*2.-1.),4.)*.38;
  float n=n1*.52+n2*.31+n3*.17,e=dd*.92+n*1.55-.96-y*(flat_?.72:.62)-lf*.46;float a=smoothstep(0.,.20,e)*smoothstep(0.,1.,y*(3.2+2.4*dd)-(1.-dd)*.35)*smoothstep(1.,.74,abs(uv.x))*smoothstep(1.,.86,y)*smoothstep(0.,.12,lf)*(1.-smoothstep(.58,1.,lf));if(a<=.003)discard;
  float h=clamp(e*.78+rg*.62-.10+(1.-y)*.10+vb.z*.10-lf*.16,0.,1.);a*=mix(.34,1.,smoothstep(.08,.55,h));
  vec3 c=mix(vec3(.26,.018,.002),vec3(1.45,.235,.016),smoothstep(0.,.32,h));c=mix(c,vec3(2.75,.80,.075),smoothstep(.28,.60,h));c=mix(c,vec3(4.1,1.95,.42),smoothstep(.56,.86,h));c=mix(c,vec3(4.9,3.1,1.35),smoothstep(.86,1.,h));
  c=mix(c,vec3(.10,.20,.85),smoothstep(.24,.06,y)*(1.-smoothstep(.2,.5,h))*.45);a*=soft*vt;if(uPxl>.5){o=vec4(a*(.50+1.15*h),0.,0.,0.);return;}o=vec4(c*a*.78,a*.66);}
 else{float r2=dot(uv,uv);if(r2>1.)discard;float d=1.-sqrt(r2);vec2 nu=uv*.20+ve.xy;vec2 dr=vec2(lf*.05,-lf*.09);float b1=texture(uN,nu+dr).b,b2=texture(uN,nu*2.4+dr*2.).b,n=b1*.65+b2*.35;
  float a=smoothstep(.0,.62,d*1.55+n*1.05-.92)*vb.z*soft*vt;if(a<=.002)discard;float ex=.035;vec2 g=vec2(texture(uN,nu+dr+vec2(ex,0.)).b-b1,texture(uN,nu+dr+vec2(0.,ex)).b-b1);float s=sin(vb.x),k=cos(vb.x);vec2 q=uv-g*4.2;q=vec2(q.x*k-q.y*s,q.x*s+q.y*k);
  vec3 nn=normalize(uRt*q.x+uUp*q.y-uFw*sqrt(max(.12,1.-dot(q,q))));float li=dot(nn,uSun)*.5+.5;
  vec3 al=ve.w<-.5?vec3(.86,.88,.9):mix(mix(vec3(.52,.51,.50),vec3(.20,.128,.070),clamp(ve.w*2.2,0.,1.)),vec3(.020,.0185,.0175),ve.z);vec3 c=al*(uSunC*li*li*.62+uSky*(.42+.3*nn.y))*(.55+.75*n);
  for(int i=5;i<8;i++){if(uL[i].w<=0.)continue;vec3 e=uL[i].xyz-wp;float z=dot(e,e);c+=vec3(.95,.27,.05)*uL[i].w*(.055+al*.8)*(.35+.65*max(dot(nn,normalize(e)),0.))/(1.+z*.09);}
  if(uPxl>.5){o=vec4(0.,a,a*dot(c,vec3(.3,.59,.11)),a);return;}o=vec4(c*a,a);}}`,LT_QSH);
const FSH=prog(`layout(location=0)in vec3 a;layout(location=1)in vec4 c;uniform mat4 uVP;uniform vec3 uCam,uFw;out vec4 co;out float vz;void main(){gl_Position=uVP*vec4(a,1.);co=c;vz=dot(a-uCam,uFw);}`,
`in vec4 co;in float vz;out vec4 o;uniform sampler2D uD;uniform vec2 uPx;uniform float uX,uGain,uNr,uFr;void main(){float z=texture(uD,gl_FragCoord.xy*uPx).r;z=2.*uNr*uFr/(uFr+uNr-(z*2.-1.)*(uFr-uNr));if(z<vz-.06&&uX<.5)discard;o=vec4(pow(co.rgb,vec3(2.2))*uGain*co.a,co.a);}`);
const DSH=prog(FS,`in vec2 uv;out vec4 o;uniform sampler2D uC;uniform vec2 uDir;uniform float uFirst;void main(){vec3 s=vec3(0.);if(uFirst>.5){vec2 p=1./vec2(textureSize(uC,0));for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 c=min(texture(uC,uv+p*(vec2(x,y)*2.-1.)).rgb,vec3(9.));float l=max(c.r,max(c.g,c.b));s+=c*max(l-1.15,0.)/(l+.001);}o=vec4(s*.25,1.);return;}
 float w[5]=float[5](.227,.194,.121,.054,.016);s=texture(uC,uv).rgb*w[0];for(int i=1;i<5;i++){s+=(texture(uC,uv+uDir*float(i)*1.35).rgb+texture(uC,uv-uDir*float(i)*1.35).rgb)*w[i];}o=vec4(s,1.);}`);
/* camera response */
const ZSH=prog(FS,`in vec2 uv;out vec4 o;uniform sampler2D uC,uBl;uniform float uTic,uTime,uEx;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture(uC,uv).rgb;if(uTic>.5){o=vec4(c,1.);return;}
 vec2 p=1./vec2(textureSize(uC,0));vec3 a=min(texture(uC,uv+vec2(p.x,0.)).rgb,8.),b=min(texture(uC,uv-vec2(p.x,0.)).rgb,8.),d=min(texture(uC,uv+vec2(0.,p.y)).rgb,8.),e=min(texture(uC,uv-vec2(0.,p.y)).rgb,8.);vec3 lw=vec3(.3,.59,.11);
 float lc=sqrt(dot(c,lw)),la=sqrt(dot(a,lw)),lb=sqrt(dot(b,lw)),ld=sqrt(dot(d,lw)),le=sqrt(dot(e,lw)),hi=max(max(la,lb),max(ld,le)),lo=min(min(la,lb),min(ld,le));float ed=smoothstep(.07,.26,max(hi,lc)-min(lo,lc));c=mix(c+(c*4.-a-b-d-e)*.10*(1.-ed),(a+b+d+e+c*2.)/6.,ed*.75);
 c=max(c,0.)+texture(uBl,uv).rgb*.55;c=aces(c*uEx);c=mix(vec3(dot(c,lw)),c,1.06);c=pow(c,vec3(1./2.2));vec2 v=uv-.5;c*=1.-dot(v,v)*.34;c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;o=vec4(c,1.);}`);

/* the drawn look: hard pixels, thin outlines, fire in a few flat colors, smoke as a dot screen.
   The numbers all come from the same simulated air; only the last step is different. */
const XSH=prog(FS,`in vec2 uv;out vec4 o;uniform sampler2D uC,uM,uBl;uniform float uTime,uEx,uPz,uNgt;uniform ivec3 uFb;${CAMU}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float bay4(ivec2 p){int x=p.x&3,y=p.y&3,v=((x^y)&1)*8+((y&1)*4)+(((x^y)>>1)&1)*2+((y>>1)&1);return(float(v)+.5)/16.;}
vec3 pal(float h){return h<.20?vec3(.50,.055,.03):h<.36?vec3(.80,.13,.03):h<.55?vec3(.96,.30,.04):h<.76?vec3(1.,.55,.08):h<.98?vec3(1.,.77,.13):h<1.22?vec3(1.,.92,.42):vec3(1.,.98,.80);}
void main(){ivec2 P=ivec2(gl_FragCoord.xy),S=textureSize(uC,0)-1;vec3 c=texelFetch(uC,P,0).rgb;
 #define Z(a,b) lin(texelFetch(uD,clamp(P+ivec2(a,b),ivec2(0),S),0).r)
 float z=Z(0,0),l=Z(-1,0),r=Z(1,0),u=Z(0,1),d=Z(0,-1),a=l+r-2.*z,b=u+d-2.*z,mx=max(max(l,r),max(u,d))-z;
 c+=texture(uBl,uv).rgb*1.15;c=aces(c*uEx);vec3 lw=vec3(.3,.59,.11);c=pow(max(c,0.),vec3(1./2.2));c=mix(vec3(dot(c,lw)),c,1.24);c=clamp((c-.5)*1.10+.505,0.,1.);
 // outline where something stands in front, a light line on an outside corner, a dark one on an inside corner
 float pz=uPz*z,T=max(.55,pz*5.5),e=max(a,b);if(z<uFr*.75){if(e>T&&mx>T)c*=.30;else if(e>pz*1.05)c=min(c*1.22+.035,1.);else if(min(a,b)<-pz*1.25&&min(a,b)>-T)c*=.70;}
 float by=bay4(P);c=floor(c*22.+.30+by*.40)/22.;
 // smoke
 ivec2 sb=P/uFb.y;vec4 m=texelFetch(uM,clamp(sb*uFb.y+uFb.y/2,ivec2(0),S),0);float g=clamp(m.g,0.,1.);
 if(g>.02){float lm=m.b/max(m.g,.02);vec3 sc=aces(vec3(lm)*vec3(1.03,1.,.96)*uEx+texture(uBl,uv).rgb*.55);sc=pow(sc,vec3(1./2.2));sc=floor(sc*13.+h3(vec3(sb,3.))*.8)/13.;float cv=g*1.10-.02;if(cv>bay4(sb))c=mix(c,sc,clamp(.36+g*.66,0.,1.));}
 // fire
 ivec2 fb=P/uFb.x;float h=texelFetch(uM,clamp(fb*uFb.x+uFb.x/2,ivec2(0),S),0).r;if(h>.015){float n=h3(vec3(fb,floor(uTime*11.))),n2=h3(vec3(fb,floor(uTime*11.)+37.));h=h*1.12+(n-.5)*.46*smoothstep(.02,.34,h)*(1.-.45*smoothstep(.9,1.5,h));if(h>.10&&n2>.10*(1.-smoothstep(.3,.6,h)))c=pal(h);}
 o=vec4(c,1.);}`);
// the driver works through all of them at the same time while the loading screen keeps moving. The small ones have to be there; for the big ones it is worth a short wait and no more
{const cp=o=>o.l||o.c;if(PSX){const t0=performance.now(),nt=()=>new Promise(r=>setTimeout(r,20));let k=-1;const wait=async(L_,ms)=>{for(;;){const n=L_.filter(pDone).length,t=performance.now()-t0;if(n>=L_.length||gl.isContextLost()||t>ms)return n>=L_.length;if(t>2500&&n!==k){k=n;__E.say(`Getting the graphics ready, ${n} of ${L_.length}. This is only slow the first time`)}await nt()}};
  const A=PRG.map(cp);if(!A.every(pDone))await wait(A,90000);const B=PRG.filter(o=>o.l);if(HOLD&&VAO)pgGet('ao',VAO,VSH.vs,VAO.fs);if(B.length&&HOLD){for(const o of B){if(o===MAT){o.q=o.l;continue}const c=GPU.pc.get(o.vs+'\n//|\n'+o.fs);if(c&&pDone(c)){o.q=o.c=c;o.l=null;continue}o.q=o.l;o.c=null;const nm=o===PSH?'walls':o===BSH?'things':o===GSH?'ground':o===VSH?'air':'smoke';if(nm==='ground')PB.gk=pbKey(nm,o.fs);pbAdd(nm,{smoke:0,ground:1,air:2,things:3,walls:5}[nm],o.vs,o.fs,c=>{o.q=o.c=c;o.l=null;for(const f of pReal)f(o)})}}else if(B.length){for(const o of B){o.q=o.l;o.c=pMake(o.vs,o.fs)}await wait(B.map(o=>o.c),performance.now()-t0+2600);pLite=B.filter(o=>{if(!pDone(o.c))return true;o.q=o.c;o.l=null;return false});if(pLite.length)console.info('big programs still being put together: '+pLite.length)}}
 else{let i=0;for(const o of PRG){if(!o.c.U){__E.say(`Getting the graphics ready, ${++i} of ${PRG.length}. This is only slow the first time`);await __E.tick()}o.g}}}
const vTex=tex(gl.TEXTURE_3D,gl.LINEAR),vBuf=new Uint8Array(PN*4);gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA8,PX,PZ,PY,0,gl.RGBA,gl.UNSIGNED_BYTE,vBuf);
const lTex=tex(gl.TEXTURE_3D,gl.LINEAR),lBuf=new Uint8Array(PN*4).fill(128);gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA8,PX,PZ,PY,0,gl.RGBA,gl.UNSIGNED_BYTE,lBuf);
const kTex=tex(gl.TEXTURE_3D,gl.LINEAR),kBuf=new Uint8Array(PN*2);gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,PX,PZ,PY,0,gl.RG,gl.UNSIGNED_BYTE,kBuf);
function volUp(){for(const i of L){const j=i*4,s=S[i]+.004,fd=skyF[i];lBuf[j]=128+clamp(u[i]*10.6,-127,127);lBuf[j+1]=128+clamp(v[i]*10.6,-127,127);lBuf[j+2]=128+clamp(w[i]*10.6,-127,127);kBuf[i*2]=Math.min(255,Kb[i]/s*255);kBuf[i*2+1]=Math.min(255,Kn[i]/s*255);vBuf[j]=Math.min(255,S[i]*85*fd);vBuf[j+1]=clamp(T[i]*.2125,0,255);vBuf[j+2]=Math.min(255,F[i]*150);vBuf[j+3]=Math.min(255,V[i]*102)}
  bind(12,gl.TEXTURE_3D,lTex);gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,PX,PZ,PY,gl.RGBA,gl.UNSIGNED_BYTE,lBuf);bind(6,gl.TEXTURE_3D,vTex);gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,PX,PZ,PY,gl.RGBA,gl.UNSIGNED_BYTE,vBuf);bind(8,gl.TEXTURE_3D,kTex);gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,PX,PZ,PY,gl.RG,gl.UNSIGNED_BYTE,kBuf)}
pReal.push(o=>{if(o!==MAT)return;for(const a of panels){const A=a.tA,B=a.tB;a.tA=bakeMat(a,0);a.tB=B===A?a.tA:bakeMat(a,1);gl.deleteTexture(A);if(B!==A)gl.deleteTexture(B)}});
const KIND={roof:1,wall:2,steel:3,dry:4,part:2.2,floor:5};
for(const a of panels){a.vao=gl.createVertexArray();a.vb=gl.createBuffer();a.nx=a.kind==='roof'?44:KWP&&a.ext?22:1;a.ny=a.kind==='roof'?14:1;a.vd_=F32(a.nx*a.ny*30);gl.bindVertexArray(a.vao);gl.bindBuffer(gl.ARRAY_BUFFER,a.vb);gl.bufferData(gl.ARRAY_BUFFER,a.vd_.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
  gl.activeTexture(gl.TEXTURE0);a.tA=bakeMat(a,0);a.tB=a.kind==='floor'?a.tA:bakeMat(a,1);
  a.tM=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,a.mw,a.mh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);a.tY=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,a.mw,a.mh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);a.tS=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,a.w,a.h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);if(a.nb){a.tV=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,a.nb,VR,0,gl.RGBA,gl.UNSIGNED_BYTE,a.vx)}}
const noV=tex(gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
const sagAt=(x,z)=>{const e=clamp((x-1)/2,0,20),k=Math.floor(e),f=e-k,g=q=>q.sag+(q.fall?q.fall*q.fall*9.5:0),s=lerp(g(truss[k]),g(truss[Math.min(20,k+1)]),f);const m=1-Math.abs(z-13)/13;return x<=0||x>=42?0:s*Math.max(0,Math.sin(clamp(m,0,1)*1.57))};
function mesh(a){let n=0;const d=a.vd_,q=(i,j)=>{const U=i/a.nx,Y=j/a.ny,b=pt(a,U*a.w,Y*a.h);if(a.kind==='roof')b[1]-=sagAt(b[0],b[2]);let Yv=Y;if(KWP){wrp(b[0],b[1],b[2]);b[0]=wX;b[1]=wY;b[2]=wZ;if(RVF&&(a.ext||a.kind==='roof')&&!a.bs){const h=rqTop(b[0]-(a.N?.[0]||0)*.7,b[2]-(a.N?.[2]||0)*.7)-.3;if(h>-50&&b[1]>h){if(a.kind!=='roof'&&j){const e=pt(a,U*a.w,0);wrp(e[0],e[1],e[2]);Yv=Y*clamp((h-wY)/(b[1]-wY||1),0,1)}b[1]=h}}}d[n++]=b[0];d[n++]=b[1];d[n++]=b[2];d[n++]=U;d[n++]=Yv};
  for(let j=0;j<a.ny;j++)for(let i=0;i<a.nx;i++){q(i,j);q(i+1,j);q(i+1,j+1);q(i,j);q(i+1,j+1);q(i,j+1)}gl.bindBuffer(gl.ARRAY_BUFFER,a.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,d)}

/* ---------- solid shapes: boxes with eased edges, cylinders, ellipsoids, rings, side profiles ---------- */
const BST=12,MATS={paint:0,wx:1,wy:2,wz:3,cloth:4,metal:5,brick:6,stone:7,skin:8,rubber:9,glass:10,chrome:11,straw:12,lap:13,shg:14,leaf:15,dec:16,decm:17,plt:18,trm:19,ghost:20,flesh:21,wound:22,blk:23,rib:24,emit:25,car:26,cgl:27,lmp:28,grl:29,rmw:30};
/* the big lists of corners are handed from one call to the next. Making them new every time filled the memory faster than the browser cleaned it up */
const BXL=[],BXP=__E.keep.get('box')||new Map(),bxF=n=>{const L=BXP.get(n);if(n>5e4&&L?.length)return L.pop().fill(0);return F32(n)};__E.keep.set('box',BXP);
function bxBack(){const K=new Set(GPU.kept.values());for(const[b,n]of BXL){if(K.has(b))continue;const d=b.d;b.d=null;if(!d||d.length!==n||n<=5e4||n>7e6)continue;const L=BXP.get(n)||[];if(L.length<3)L.push(d);BXP.set(n,L)}BXL.length=0}
function boxBuf(verts){const b={d:bxF(verts*BST),n:0,cap:verts,vao:gl.createVertexArray(),vb:gl.createBuffer()};gl.bindVertexArray(b.vao);gl.bindBuffer(gl.ARRAY_BUFFER,b.vb);gl.bufferData(gl.ARRAY_BUFFER,b.d.byteLength,gl.DYNAMIC_DRAW);for(let k=0;k<4;k++){gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,3,gl.FLOAT,false,BST*4,k*12)}BXL.push([b,verts*BST]);return b}
let MT=0,RR=0; // material and edge radius for the shapes that follow
const FACES=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(n=>{const a=Math.abs(n[0])?[0,1,0]:Math.abs(n[1])?[0,0,1]:[1,0,0],b=[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]];return{n,a,b}});
const T_FLAT=[],T_RND=[];for(const{n,a,b}of FACES){const v_=(s,t)=>[...n.map((k,j)=>k+a[j]*s+b[j]*t),...n];T_FLAT.push(v_(-1,-1),v_(1,-1),v_(1,1),v_(-1,-1),v_(1,1),v_(-1,1));
  const G=[-2,-1,1,2],w_=(i,j)=>{const s=G[i],t=G[j],ss=Math.sign(s),tt=Math.sign(t),N=n.map((k,m)=>k+(Math.abs(s)>1?a[m]*ss:0)+(Math.abs(t)>1?b[m]*tt:0)),l=Math.hypot(...N);return[...n.map((k,m)=>k+a[m]*ss+b[m]*tt),...N.map(k=>k/l)]};
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)T_RND.push(w_(i,j),w_(i+1,j),w_(i+1,j+1),w_(i,j),w_(i+1,j+1),w_(i,j+1))}
const T_SPH=[];{const p=(i,j)=>{const a=i/12*6.2832,b=j/8*3.14159,q=[Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)];return[...q,...q]};for(let i=0;i<12;i++)for(let j=0;j<8;j++)T_SPH.push(p(i,j),p(i+1,j+1),p(i+1,j),p(i,j),p(i,j+1),p(i+1,j+1))}
const vput=(b,x,y,z,nx,ny,nz,c,s0,s1,s2)=>{if(oT!==null){const m=oT.m,X=x-oT.x,Y=(y-oT.y)*oT.sy,Z=z-oT.z;x=oT.x+m[0]*X+m[1]*Y+m[2]*Z;y=oT.y+oT.dy+m[3]*X+m[4]*Y+m[5]*Z;z=oT.z+m[6]*X+m[7]*Y+m[8]*Z;const a=nx,e=ny,g=nz;nx=m[0]*a+m[1]*e+m[2]*g;ny=m[3]*a+m[4]*e+m[5]*g;nz=m[6]*a+m[7]*e+m[8]*g}if(KWP!==null&&b.wm){if(WMD===2){x=x*oA+oX;y+=oY;z=z*oC+oZ}else if(WMD!==3){wrp(x,y,z);x=wX;y=wY;z=wZ}}let k=b.n*BST;const d=b.d;if(k+BST>d.length){b.ov=(b.ov||0)+1;return}d[k++]=x;d[k++]=y;d[k++]=z;d[k++]=nx;d[k++]=ny;d[k++]=nz;d[k++]=c[0];d[k++]=c[1];d[k++]=c[2];d[k++]=s0;d[k++]=s1;d[k]=s2;b.n++};
// centre, three half-axes, colour, char, heat, inside
function obb(b,o,X,Y,Z,cl,ch=0,ht=0,ins=0){const lx=Math.hypot(...X)||1e-6,ly=Math.hypot(...Y)||1e-6,lz=Math.hypot(...Z)||1e-6,m=Math.min(lx,ly,lz),r=RR>0&&m>.045?Math.min(RR,m*.96):0,A=ins+2*MT;if(!r){for(const q of T_FLAT){const nx=X[0]/lx*q[3]+Y[0]/ly*q[4]+Z[0]/lz*q[5],ny=X[1]/lx*q[3]+Y[1]/ly*q[4]+Z[1]/lz*q[5],nn=X[2]/lx*q[3]+Y[2]/ly*q[4]+Z[2]/lz*q[5];vput(b,o[0]+X[0]*q[0]+Y[0]*q[1]+Z[0]*q[2],o[1]+X[1]*q[0]+Y[1]*q[1]+Z[1]*q[2],o[2]+X[2]*q[0]+Y[2]*q[1]+Z[2]*q[2],nx,ny,nn,cl,ch,ht,A)}return}
  const ix=1/lx,iy=1/ly,iz=1/lz;for(const q of T_RND){const a=q[0]*(lx-r)+q[3]*r,e=q[1]*(ly-r)+q[4]*r,f=q[2]*(lz-r)+q[5]*r;vput(b,o[0]+X[0]*ix*a+Y[0]*iy*e+Z[0]*iz*f,o[1]+X[1]*ix*a+Y[1]*iy*e+Z[1]*iz*f,o[2]+X[2]*ix*a+Y[2]*iy*e+Z[2]*iz*f,X[0]*ix*q[3]+Y[0]*iy*q[4]+Z[0]*iz*q[5],X[1]*ix*q[3]+Y[1]*iy*q[4]+Z[1]*iz*q[5],X[2]*ix*q[3]+Y[2]*iy*q[4]+Z[2]*iz*q[5],cl,ch,ht,A)}}
function ell(b,o,X,Y,Z,cl,ch=0,ht=0,ins=0){const a=X[0]**2+X[1]**2+X[2]**2,e=Y[0]**2+Y[1]**2+Y[2]**2,f=Z[0]**2+Z[1]**2+Z[2]**2,A=ins+2*MT;for(const q of T_SPH){let nx=X[0]*q[0]/a+Y[0]*q[1]/e+Z[0]*q[2]/f,ny=X[1]*q[0]/a+Y[1]*q[1]/e+Z[1]*q[2]/f,nn=X[2]*q[0]/a+Y[2]*q[1]/e+Z[2]*q[2]/f;const l=1/(Math.hypot(nx,ny,nn)||1);vput(b,o[0]+X[0]*q[0]+Y[0]*q[1]+Z[0]*q[2],o[1]+X[1]*q[0]+Y[1]*q[1]+Z[1]*q[2],o[2]+X[2]*q[0]+Y[2]*q[1]+Z[2]*q[2],nx*l,ny*l,nn*l,cl,ch,ht,A)}}
function cyl(b,A,B,r0,r1,cl,ch=0,ht=0,ins=0,sg=14){const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...d)||1e-6,D=d.map(k=>k/l),t=Math.abs(D[1])>.9?[1,0,0]:[0,1,0];let X=[D[1]*t[2]-D[2]*t[1],D[2]*t[0]-D[0]*t[2],D[0]*t[1]-D[1]*t[0]];const m=Math.hypot(...X);X=X.map(k=>k/m);const Y=[D[1]*X[2]-D[2]*X[1],D[2]*X[0]-D[0]*X[2],D[0]*X[1]-D[1]*X[0]],s2=ins+2*MT;
  const N=i=>{const a=i/sg*6.28319,c_=Math.cos(a),s=Math.sin(a);return[X[0]*c_+Y[0]*s,X[1]*c_+Y[1]*s,X[2]*c_+Y[2]*s]},v_=(C,r,n,q)=>vput(b,C[0]+n[0]*r,C[1]+n[1]*r,C[2]+n[2]*r,q[0],q[1],q[2],cl,ch,ht,s2),nD=D.map(k=>-k);
  for(let i=0;i<sg;i++){const n=N(i),e=N(i+1);v_(A,r0,n,n);v_(A,r0,e,e);v_(B,r1,e,e);v_(A,r0,n,n);v_(B,r1,e,e);v_(B,r1,n,n);v_(A,0,n,nD);v_(A,r0,e,nD);v_(A,r0,n,nD);v_(B,0,n,D);v_(B,r1,n,D);v_(B,r1,e,D)}}
function ring(b,o,R_,r,cl,ch=0,ht=0,ins=0,ax=[0,1,0]){const X=Math.abs(ax[1])>.5?[1,0,0]:[0,1,0],Y=[ax[1]*X[2]-ax[2]*X[1],ax[2]*X[0]-ax[0]*X[2],ax[0]*X[1]-ax[1]*X[0]],P_=(i,j)=>{const a=i/18*6.28319,e=j/9*6.28319,c_=Math.cos(a),s=Math.sin(a),D=[X[0]*c_+Y[0]*s,X[1]*c_+Y[1]*s,X[2]*c_+Y[2]*s],n=D.map((k,m)=>k*Math.cos(e)+ax[m]*Math.sin(e));vput(b,o[0]+D[0]*R_+n[0]*r,o[1]+D[1]*R_+n[1]*r,o[2]+D[2]*R_+n[2]*r,n[0],n[1],n[2],cl,ch,ht,ins+2*MT)};for(let i=0;i<18;i++)for(let j=0;j<9;j++){P_(i,j);P_(i+1,j);P_(i+1,j+1);P_(i,j);P_(i+1,j+1);P_(i,j+1)}}
// outline in z,y pushed from x0 to x1, with a slight tuck at the sides
function prof(b,x0,x1,pts,cl,ch=0,ht=0,ins=0,tk=.18){const n=pts.length,s2=ins+2*MT,cz=pts.reduce((a,q)=>a+q[0],0)/n,cy=pts.reduce((a,q)=>a+q[1],0)/n,sh=pts.map(q=>[cz+(q[0]-cz)*(1-tk*.12),cy+(q[1]-cy)*(1-tk)]),nr=pts.map((q,i)=>{const e=pts[(i+1)%n],dz=e[0]-q[0],dy=e[1]-q[1],l=Math.hypot(dz,dy)||1;return[-dy/l,dz/l]}),e=tk*1.4;let ar=0;pts.forEach((q,i)=>{const f=pts[(i+1)%n];ar+=q[0]*f[1]-f[0]*q[1]});const sg=ar>0?-1:1;
  const vn=pts.map((q,i)=>{const a=nr[i],c_=nr[(i+n-1)%n],d=a[0]*c_[0]+a[1]*c_[1];return d>.72?[(a[0]+c_[0])/2,(a[1]+c_[1])/2]:null}),tri=(x,y,z,N)=>vput(b,x,y,z,N[0],N[1],N[2],cl,ch,ht,s2);
  for(let i=0;i<n;i++){const j=(i+1)%n,A=pts[i],B=pts[j],na=(vn[i]||nr[i]).map(k=>k*sg),nb=(vn[j]||nr[i]).map(k=>k*sg),a=[0,na[1],na[0]],c_=[0,nb[1],nb[0]];tri(x0+e,A[1],A[0],a);tri(x1-e,A[1],A[0],a);tri(x1-e,B[1],B[0],c_);tri(x0+e,A[1],A[0],a);tri(x1-e,B[1],B[0],c_);tri(x0+e,B[1],B[0],c_);
    for(const[X,s,x]of[[x1-e,1,x1],[x0+e,-1,x0]]){const C=sh[i],D=sh[j],N=[s*.75,a[1]*.66,a[2]*.66],F_=[s,0,0];tri(X,A[1],A[0],N);tri(X,B[1],B[0],N);tri(x,D[1],D[0],N);tri(X,A[1],A[0],N);tri(x,D[1],D[0],N);tri(x,C[1],C[0],N);tri(x,C[1],C[0],F_);tri(x,D[1],D[0],F_);tri(x,cy,cz,F_)}}}
const box=(b,x,y,z,sx,sy,sz,cl,ch,ht,ins)=>obb(b,[x+sx/2,y+sy/2,z+sz/2],[sx/2,0,0],[0,sy/2,0],[0,0,sz/2],cl,ch,ht,ins);
const upBox=b=>{gl.bindBuffer(gl.ARRAY_BUFFER,b.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,b.d,0,b.n*BST)};
const still=boxBuf(HOUSE.like?110000:42000),stillR=boxBuf(HOUSE.like?90000:26000),debB=boxBuf(small_?140000:190000),trB=boxBuf(84000),live=boxBuf(small_?300000:360000),objB=boxBuf(210000);if(KWP)for(const b of[still,stillR,debB,trB,live,objB])b.wm=1;
/* one record per furniture part: char, heat, slump, base height */
const stN=256*6,stA=F32(stN*4),stT=tex(gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,256,6,0,gl.RGBA,gl.FLOAT,stA);
let objDirty=true,parts=[];
function shape(b,q,id){const o=q.o||{};MT=MATS[o.m]||0;RR=o.r??Math.min(.05,Math.min(q.sx,q.sy,q.sz)*.22);const x=q.x+q.sx/2,y=q.y+q.sy/2,z=q.z+q.sz/2,s=o.s;
  if(!s)box(b,q.x,q.y,q.z,q.sx,q.sy,q.sz,q.c,id,0,1);else if(s==='cy')cyl(b,[x,q.y,z],[x,q.y+q.sy,z],q.sx/2,o.r2??q.sx/2,q.c,id,0,1,18);else if(s==='cx')cyl(b,[q.x,y,z],[q.x+q.sx,y,z],q.sy/2,q.sy/2,q.c,id,0,1,18);else if(s==='cz')cyl(b,[x,y,q.z],[x,y,q.z+q.sz],q.sy/2,q.sy/2,q.c,id,0,1,18);
  else if(s==='ring')ring(b,[x,y,z],q.sx/2-q.sy/2,q.sy/2,q.c,id,0,1,o.ax||[0,1,0]);else if(s==='wheel')ring(b,[x,y,z],q.sy/2-q.sx/2,q.sx/2,q.c,id,0,1,[1,0,0]);else if(s==='ell')ell(b,[x,y,z],[q.sx/2,0,0],[0,q.sy/2,0],[0,0,q.sz/2],q.c,id,0,1);else if(s==='rod')cyl(b,[x,q.y,o.d<0?q.z+q.sz:q.z],[x,q.y+q.sy,o.d<0?q.z:q.z+q.sz],o.rd,o.rd,q.c,id,0,1,8);else if(s==='prof')prof(b,q.x,q.x+q.sx,o.pts.map(e=>[e[0]+q.oz,e[1]+q.oy]),q.c,id,0,1,o.tk);MT=0;RR=0}
function buildObjs(){objB.n=0;parts=[];for(const g of objs)for(const q of g.b){if(g.hideV||g.fl||camM==='lab'&&(g.d.n==='Curtains'||cutLv===1&&q.y>7.6))continue;q.id=parts.length;q.g=g;parts.push(q);if(KWP){if(g.oy==null||g.ox0!==g.x){let a=1e9,c=-1e9,e=1e9,f=-1e9;for(const k of g.b){a=Math.min(a,k.x);c=Math.max(c,k.x+k.sx);e=Math.min(e,k.z);f=Math.max(f,k.z+k.sz)}g.of=furnFit(a,c,e,f,g.y||0);g.oy=g.of.y;g.ox0=g.x}WMD=2;oX=g.of.x;oY=g.of.y;oZ=g.of.z;oA=g.of.a;oC=g.of.c}if(g.ps)oT=g.pT||(g.pT=faMat(faBB(g),g.ps.a,g.ps.c,g.ps.sy));shape(objB,q,q.id);oT=null;WMD=0;oA=oC=1}upBox(objB);objDirty=false}
function objState(){if(objDirty)buildObjs();parts.length=Math.min(parts.length,stN);for(const q of parts){const g=q.g,i=q.i,k=q.id*4;let ch=0,ht=0;if(i>=0){ch=cC[i];ht=cT[i];if(g.hard)ch=Math.min(ch,.8);else if(cW[i]>.05)ch=Math.max(ch,Math.min(1,cW[i])*.24)}q.k=g.d.soft?1-.64*ch*ch:g.hard?1:1-.35*ch*ch*ch;stA[k]=ch;stA[k+1]=ht;stA[k+2]=q.k;stA[k+3]=(g.ps?g.pT?.y??g.y:g.d.soft?g.y:q.y)+(g.oy||0)}
  bind(5,gl.TEXTURE_2D,stT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,256,6,gl.RGBA,gl.FLOAT,stA)}
if(HM&&!KF){ // trim, gutters, foundation, steps
  const b=still,X=hex,GY=-2.3,W_=X('#e6e4dc');
  MT=6;for(const[x,z,w_,d]of[[0,0,42,.6],[0,25.4,42,.6],[0,0,.6,26],[41.4,0,.6,26]])box(b,x-.03,GY,z-.03,w_+.06,2.29,d+.06,X('#94706099'.slice(0,7)));MT=7;
  box(b,.5,-.35,.5,41,.3,25,X('#7d7872'));box(b,1.4,-.72,26,10.2,.66,1.3,X('#aaa7a0'));
  const stoop=(x,z,s)=>{MT=7;RR=.05;box(b,x,-2.3,s>0?z:z-3.6,4.4,2.2,3.6,X('#a5a29b'));box(b,x,-2.3,s>0?z+3.6:z-4.7,4.4,1.75,1.1,X('#a09d96'));MT=5;RR=0;const c=X('#25282b');for(const e of[.15,4.25]){const f=x+e,a=s>0?z+.2:z-.2,d=s*3.2;cyl(b,[f,2.9,a],[f,2.9,a+d],.055,.055,c);cyl(b,[f,2.9,a+d],[f,2.0,a+d*1.36],.055,.055,c);for(let k=0;k<=5;k++)cyl(b,[f,-.1,a+d*k/5],[f,2.9,a+d*k/5],.035,.035,c,0,0,0,8);cyl(b,[f,-.5,a+d*1.36],[f,2.0,a+d*1.36],.045,.045,c)}};
  stoop(14.3,26.05,1);stoop(14.3,-.05,-1);MT=0;
  const bL=b;{const b=stillR;RR=.02;for(const z of[26.86,-1.0]){box(b,-1,7.12,z,44,.42,.14,W_);box(b,-.9,7.1,z>0?26.05:-.9,43.8,.06,.85,X('#d8d6cd'))} // fascia and soffit
  MT=5;for(const[z,s]of[[27.18,1],[-1.18,-1]]){obb(b,[21,7.36,z],[22.1,0,0],[0,.19,0],[0,0,.19],X('#dddbd3'));obb(b,[21,7.56,z],[22.1,0,0],[0,.02,0],[0,0,.15],X('#2a2826'));for(const x of[.3,41.7]){box(bL,x-.14,-.6,s>0?26.06:-.34,.28,7.2,.26,X('#dddbd3'));obb(b,[x,6.9,s>0?26.65:-.65],[.13,0,0],[0,.13,.0],[0,.22*s,.55],X('#dddbd3'))}}
  MT=0;for(const x of[-1.06,42.94])for(const s of[1,-1])obb(b,[x+.06,10.86,13+s*7.05],[.075,0,0],[0,.2,0],[0,-3.55*s,7.1],W_);RR=0;
  
  MT=0;cyl(b,[33,11,6],[33,12.4,6],.17,.17,X('#5a5753'));cyl(b,[16,11,7],[16,12.1,7],.14,.14,X('#5a5753'));upBox(b)} // plumbing vents
  MT=7;box(b,43,GY,4.8,3.2,1.75,3.2,X('#a5a29b'));MT=5;RR=.12;box(b,43.2,-.5,5,2.8,2.6,2.8,X('#6b7072'));RR=0;for(let k=0;k<13;k++)box(b,43.16,-.3+k*.17,4.96,2.88,.05,2.88,X('#3a3e40'));cyl(b,[44.6,2.1,6.4],[44.6,2.16,6.4],1.05,1.05,X('#25282a'));
  RR=.05;box(b,-.42,3.2,20,.42,1.7,1.1,X('#8d9193'));cyl(b,[-.45,4.2,20.55],[-.62,4.2,20.55],.3,.27,X('#b9c4c8'));cyl(b,[-.2,-.7,20.5],[-.2,3.2,20.5],.09,.09,X('#8d9193'));RR=0; // meter
  for(const[x,z,s]of[[18.95,26.02,1],[22.6,-.02,-1]]){MT=5;box(b,x-.02,5.15,s>0?z:z-.12,.42,.62,.12,X('#22211f'));cyl(b,[x+.19,5.1,z+s*.3],[x+.19,5.62,z+s*.3],.14,.2,X('#22211f'));MT=0;cyl(b,[x+.19,5.0,z+s*.3],[x+.19,5.4,z+s*.3],.11,.11,X('#fff0cf'))}
  MT=0;upBox(b)}

/* ---------- render targets ---------- */
let PIX=true,PXA=true,pxB=true,pxK=2,pzF=.14,fP,pT;let RW=0,RH=0,f1,f2,fA_,fB1,fB2,cT1,dT1,cT2,aoT,bT1,bT2,quality=__E.lite>1?220:small_?340:700;const fbo=(t,d)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);return f};
const hdr=(w,h,f)=>{const t=tex(gl.TEXTURE_2D,f);HF?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null):gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return t};
// one drawn pixel covers a whole number of screen pixels
function pixK(r){const d=devicePixelRatio||1,m=Math.min(r.width,r.height)*d;/* a phone screen is small and dense, so 400 lines look sharp on it. A computer screen is much bigger, so it gets up to 860. Sharpness in Settings and a slow graphics card both bring that down */const f=clamp((quality/QM-.45)/.55,0,1);pxK=Math.max(1,Math.round(m/(camM==='in'?small_?500:lerp(700,1000,f):small_?400:lerp(470,860,f))));if(quality<200)pxK++;return d/pxK}
function target(){const r=cv.getBoundingClientRect();if(r.width<2||r.height<2)return;{const a=PIX&&(camM!=='in'||!teach.on);if(a!==pxB){pxB=PXA=a;RW=0;shMode='';shAge=99}}const want=Math.sqrt((quality*1000)/(r.width*r.height)),s=PXA?pixK(r):clamp(want,.35,Math.min(2.2,devicePixelRatio*1.25)),W2=Math.round(r.width*s),H2=Math.round(r.height*s);if(W2===RW&&H2===RH)return;RW=cv.width=W2;RH=cv.height=H2;gl.activeTexture(gl.TEXTURE0);
  for(const t of[cT1,cT2,dT1,aoT,bT1,bT2,pT])if(t)gl.deleteTexture(t);for(const f of[f1,f2,fA_,fB1,fB2,fP])if(f)gl.deleteFramebuffer(f);
  cT1=hdr(RW,RH,gl.LINEAR);dT1=tex(gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,RW,RH,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);cT2=hdr(RW,RH,gl.LINEAR);
  const hw=RW>>1,hh=RH>>1,qw=Math.max(1,RW>>2),qh=Math.max(1,RH>>2);aoT=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,hw,hh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);bT1=hdr(qw,qh,gl.LINEAR);bT2=hdr(qw,qh,gl.LINEAR);f1=fbo(cT1,dT1);f2=fbo(cT2);fP=null;pT=null;if(PXA){pT=hdr(RW,RH,gl.NEAREST);fP=fbo(pT);gl.bindFramebuffer(gl.FRAMEBUFFER,f2);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,pT,0);}cv.style.imageRendering=PXA?'pixelated':'';fA_=fbo(aoT);fB1=fbo(bT1);fB2=fbo(bT2)}
