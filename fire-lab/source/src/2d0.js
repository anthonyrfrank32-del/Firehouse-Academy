let BT='house';try{const t=__E.go?.then||(location.hash.match(/t=(\w+)/)||[])[1]||sessionStorage.getItem('bsfl_then')||'',h=__E.go?.k||(location.hash.match(/b=(\w+)/)||[])[1]||(t&&t!=='menu'?sessionStorage.getItem('bsfl_b'):'house');if(Object.hasOwn(BLDS,h))BT=h}catch{}
const thenK=(()=>{let v_='';try{v_=__E.go?.then||(location.hash.match(/t=(\w+)/)||[])[1]||sessionStorage.getItem('bsfl_then')||'';sessionStorage.removeItem('bsfl_then')}catch{}return v_})();
// open world: which address on the map is loaded, or null when this is a single building. The menu runs over the same map
const MENU=!thenK||thenK==='menu',OWK=MENU?'menu':/^world\d*$/.test(thenK)?thenK:null;
// the address as the page before this one saw it, with how wide to build it and what to call it
const OWX=OWK?+(OWK.match(/\d+/)||[-1])[0]:-1,WAX=(()=>{try{const a=JSON.parse(sessionStorage.getItem('bsfl_ad')||'null');return a&&OWX>=0&&a.i===OWX&&a.a?.[0]===BT?a:null}catch{return null}})();
