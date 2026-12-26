/* =====================================================================
   WHAT IT IS MADE OF. Every item and surface has a material. The material
   sets how easily it lights, how fast it burns, and how much smoke it makes
   and what color. K rate, s smoke yield, b black share, w brown share (what
   is left is gray-white), F ignition in °F for the label.
   ===================================================================== */
const MTL={
 foam:{n:'polyurethane foam',ig:212,K:3.1,s:1.9,b:.92,w:.08,F:700,x:'cyanide'},
 poly:{n:'polyester',ig:225,K:2.2,s:1.45,b:.85,w:.1,F:810},
 cotton:{n:'cotton',ig:205,K:1.7,s:.5,b:.15,w:.6,F:490},
 paper:{n:'paper and cardboard',ig:198,K:2.0,s:.42,b:.1,w:.6,F:450},
 wood:{n:'solid wood',ig:252,K:.95,s:.38,b:.12,w:.85,F:570},
 pboard:{n:'particle board',ig:243,K:1.15,s:.72,b:.3,w:.65,F:530,x:'formaldehyde'},
 straw:{n:'straw',ig:190,K:2.6,s:.45,b:.05,w:.45,F:460},
 nylon:{n:'nylon carpet',ig:232,K:.62,s:1.5,b:.8,w:.12,F:790,x:'cyanide'},
 pvc:{n:'vinyl (PVC)',ig:268,K:.55,s:2.0,b:.45,w:.05,F:735,x:'acid gas'},
 abs:{n:'ABS plastic',ig:262,K:1.5,s:2.3,b:.98,w:0,F:780,x:'cyanide'},
 pe:{n:'polyethylene plastic',ig:240,K:2.1,s:1.2,b:.75,w:.05,F:660},
 rubber:{n:'rubber',ig:292,K:.95,s:2.8,b:1,w:0,F:660},
 lith:{n:'lithium battery',ig:160,K:4.2,s:1.6,b:.35,w:.05,F:300,x:'hydrogen fluoride'},
 lam:{n:'plastic laminate',ig:255,K:.7,s:1.3,b:.6,w:.3,F:750},
 cell:{n:'cellulose insulation',ig:215,K:.35,s:.95,b:.05,w:.45,F:450},
 asph:{n:'asphalt shingle',ig:265,K:.5,s:2.2,b:.97,w:.03,F:700},
 steel:{n:'steel',no:1,t:'Steel does not burn. It softens near 1,000°F and carries heat.'},
 gyp:{n:'gypsum board',no:1,t:'The paper burns off, the gypsum core does not. It holds heat back until it cracks.'},
 plas:{n:'plaster',no:1,t:'Plaster does not burn. The lath behind it does.'},
 tile:{n:'ceramic tile',no:1,t:'Ceramic tile does not burn.'},conc:{n:'concrete',no:1,t:'Concrete does not burn. It spalls when trapped water boils.'},brick:{n:'brick',no:1,t:'Brick does not burn. It holds heat for hours.'},glass:{n:'glass',no:1,t:'Glass cracks from uneven heat near 250 to 400°F of difference.'}};
const MIX={Couch:{foam:.55,poly:.2,wood:.25},Armchair:{foam:.55,poly:.2,wood:.25},Mattress:{foam:.6,cotton:.25,poly:.15},Bed:{foam:.45,cotton:.25,wood:.3},Pallets:{wood:1},'Straw bale':{straw:1},'Wood crib':{wood:1},Tires:{rubber:1},Cardboard:{paper:1},'Trash can':{pe:.45,paper:.55},'Trash bags':{pe:.4,paper:.35,foam:.25},Newspapers:{paper:1},'Clothes pile':{cotton:.55,poly:.45},'Space heater':{steel:.7,abs:.3},'E-bike battery':{lith:.6,rubber:.2,abs:.2},'Coffee table':{wood:1},'TV stand':{pboard:.6,abs:.4},Nightstand:{pboard:.9,poly:.1},Dresser:{pboard:.85,cotton:.15},Desk:{pboard:.75,abs:.25},Counter:{pboard:.75,lam:.25},Cabinets:{pboard:.85,lam:.15},Stove:{steel:.9,abs:.1},Fridge:{steel:.5,foam:.25,abs:.25},'Kitchen table':{wood:1},Car:{steel:.6,foam:.12,abs:.13,rubber:.15},Shelves:{paper:.35,pe:.35,pboard:.3},'Water heater':{steel:.9,foam:.1},'Electrical panel':{steel:.7,pvc:.3},'Pan of oil':{steel:1},Boiler:{steel:1},Dryers:{steel:.85,abs:.05,cotton:.1},'Pizza oven':{steel:1},Fryer:{steel:.6,pe:.4},'Salon chair':{foam:.5,pvc:.3,steel:.2},Vanity:{pboard:.7,abs:.15,pe:.15},'Vehicle lift':{steel:1},'Oil drums':{pe:.5,rubber:.5},Workbench:{wood:.8,steel:.2},'Hay bales':{straw:1},'Stall wall':{wood:1},Tractor:{steel:.6,rubber:.3,foam:.1},'Mop and stock':{paper:.6,pe:.4},Curtains:{poly:.7,cotton:.3}};
const cB=F32(PN),cN=new Uint8Array(PN),MK=Object.keys(MTL),matBurn={};
// blend the materials of one item. Its size and total fuel stay as set; the way it burns comes from here
function fuelOf(d){if(d.fu)return d.fu;const m=MIX[d.n]||{[d.soot>1.6?'abs':d.soot>.9?'foam':'wood']:1};let K=0,s=0,b=0,w_=0,t=0,ig=0,f=0;for(const k in m){const q=MTL[k];if(q.no)continue;const c_=m[k];f+=c_;K+=q.K*c_;s+=q.s*c_;b+=q.b*q.s*c_;w_+=q.w*q.s*c_;t+=q.s*c_;ig+=q.ig*c_}f=f||1;const top_=Object.keys(m).filter(k=>!MTL[k].no).sort((a,e)=>m[e]-m[a])[0]||'steel';return d.fu={K:d.K*.5+K/f*.32*Math.min(1,f+.15),s:s/f,b:t?b/t:.5,w:t?w_/t:.5,ig:Math.min(...Object.keys(m).filter(k=>!MTL[k].no&&m[k]>.12).map(k=>MTL[k].ig),320)*.5+ig/f*.5||300,k:top_,m}}
const setFuel=(i,k,M,r=1)=>{const q=MTL[k];cM[i]=c0[i]=M;cK[i]=q.K*r;cS[i]=q.s;cB[i]=q.b;cY[i]=q.w;cI[i]=q.ig;cN[i]=MK.indexOf(k);cC[i]=0};
/* floors, by room and by age of the house */
const FMAT={strip:['tile','conc','pvc','pvc','conc'],shop:['conc','conc','conc','pvc','conc'],apt:['nylon','pvc','pvc','nylon','nylon'],barn:['conc','straw','straw','straw','straw']};
const floorMat=r=>HOUSE.fl?['conc','conc','pvc','conc','nylon','tile','pvc','wood','tile'][HOUSE.fl[r]]||'conc':!HM?FMAT[BT][r]||'conc':r===0?'conc':r===1?(cons===1||cons===2?'pvc':'tile'):r===2?(cons===3?'wood':'wood'):'nylon';
function floorFuel(){for(let z=0;z<26;z++)for(let x=0;x<42;x++){const i=at(x,0,z),k=floorMat(room[i]);if(MTL[k].no){cM[i]=c0[i]=0;continue}setFuel(i,k,k==='wood'?30:k==='pvc'?10:20,k==='wood'?.28:.52)}}
/* the attic: framing plus whatever insulation is on the ceiling */
function atticFuel(i,two){if(!TYM[TY].a)return;setFuel(i,'wood',two?110:75,.43);cI[i]=245;if(two&&insul<.5&&cons!==0){cN[i]=MK.indexOf('cell');cS[i]=.7;cB[i]=.1;cY[i]=.6}}
/* paper face and paint on walls and ceilings go first, in one quick flash across the surface */
for(const a of panels)if(a.kind==='wall'||a.kind==='part'||a.kind==='dry')a.pp=F32(a.w*a.h).fill(1);
function skinReset(){for(const a of panels)if(a.pp)a.pp.fill(1);for(const k in matBurn)delete matBurn[k]}
function paperBurn(a,k,t,i,j,dt){if(t<215||a.pp[k]<=0||a.W[k]>.1)return;const e=Math.min(a.pp[k],clamp((t-215)/160,.05,1)*.10*dt);a.pp[k]-=e;const c_=(cons?.35:.62)*e;for(const q of[i,j])if(q>=0){G[q]+=c_;S[q]+=c_*.5;Kn[q]+=c_*.3}}
/* floors char where they burned, so the pattern is there to read afterward */
function floorChar(){const a=P.floor;for(let z=0;z<26;z++)for(let x=0;x<42;x++){const i=at(x,0,z),k=(25-z)*a.w+x;if(c0[i]>0&&cC[i]>a.C[k])a.C[k]=cC[i]}}
/* a door is fuel too: hollow-core inside, steel or solid wood outside */
const doorMat=d=>d.gl?'glass':d.c===SD?'steel':d.r2>=0?(cons===0?'pboard':'wood'):cons===0?'steel':'wood';
function doorBurn(d,i,j,dt){const k=doorMat(d),q=MTL[k];if(q.no||(d.char||0)<.12||d.char>=1)return;for(const e of[i,j])if(e>=0&&T[e]>200){const c_=.05*q.K*dt*(e===i?1:.6);G[e]+=c_;const s=c_*q.s*.4;S[e]+=s;Kn[e]+=s*q.w;Kb[e]+=s*q.b}}
/* which materials are making the smoke right now */
function matWatch(){for(const k in matBurn)matBurn[k]*=.6;for(const i of L)if(cM[i]>0&&cT[i]>cI[i]&&cW[i]<.1){const k=MK[cN[i]];matBurn[k]=(matBurn[k]||0)+cK[i]*cS[i]*.01}}
const matLine=()=>{const e=Object.entries(matBurn).filter(q=>q[1]>.02).sort((a,b)=>b[1]-a[1]).slice(0,3);if(!e.length)return'';const x=[...new Set(e.map(q=>MTL[q[0]].x).filter(Boolean))];return`<br><b>Burning</b> ${e.map(q=>MTL[q[0]].n).join(', ')}.${x.length?` Smoke carries carbon monoxide and ${x.join(', ')}.`:' Smoke carries carbon monoxide.'}`};
const smokeWord=(s,b,w_)=>`${s>1.7?'Heavy':s>.9?'Thick':'Light to moderate'} ${b>.6?'black':b>.3?'dark gray':w_>.5?'gray-brown':'gray-white'} smoke`;
function tellMat(k){const q=MTL[k];return q.no?q.t:`Lights near ${q.F}°F. ${smokeWord(q.s,q.b,q.w)}${q.x?', with '+q.x:''}.`}
function tellObj(g){const d=g.d,f=fuelOf(d),m=Object.keys(f.m).sort((a,b)=>f.m[b]-f.m[a]).map(k=>MTL[k].n),i=g.cells[0],F_=Object.keys(f.m).filter(k=>!MTL[k].no).map(k=>MTL[k].F),c_=g.cells.reduce((a,e)=>Math.max(a,cC[e]),0);say(`${d.n}: ${m.join(', ')}. ${F_.length?`Lights near ${Math.min(...F_)}°F. ${smokeWord(f.s,f.b,f.w)}${Object.keys(f.m).some(k=>MTL[k].x)?', with '+[...new Set(Object.keys(f.m).map(k=>MTL[k].x).filter(Boolean))].join(' and '):''}.`:'Does not burn.'}${c_>.8?' Burned up.':c_>.35?' Charred.':''}`,'',0,4)}
function tellSurf(h){const a=h.a,x=h.p[0],z=h.p[2];if(a.kind==='floor'){const k=floorMat(room[cellAt(clamp(x,0,41.9),.5,clamp(z,0,25.9))]);say(`Floor: ${k==='nylon'?'nylon carpet over foam pad':k==='wood'?'hardwood':MTL[k].n}. ${tellMat(k)}`,'',0,4);return}
  if(a.kind==='steel')return;const front=(eye[0]-h.p[0])*a.N[0]+(eye[1]-h.p[1])*a.N[1]+(eye[2]-h.p[2])*a.N[2]>0;
  if(a.kind==='roof'&&front)return say(`Roof: ${MTL.asph.n} on ${cons?'board decking':'OSB'}. ${tellMat('asph')}`,'',0,4);
  if(a.kind==='wall'&&front)return say(cons===3?'Outside wall: brick. '+MTL.brick.t:cons===0?'Outside wall: vinyl siding. It sags near 165°F and burns off with acid smoke. OSB behind it.':'Outside wall: wood siding. '+tellMat('wood'),'',0,4);
  say(`${a.kind==='dry'?'Ceiling':'Wall'}: ${cons===0?'drywall on wood framing. '+MTL.gyp.t:cons===1?'plaster over gypsum lath. '+MTL.plas.t:cons===2?'plaster on wood lath. '+MTL.plas.t:'plaster on wire lath. Plaster does not burn. The studs behind it do.'}`,'',0,4)}
