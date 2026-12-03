import{c as r}from"./index-DjaDUnoK.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=r("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=r("LifeBuoy",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.93 4.93 4.24 4.24",key:"1ymg45"}],["path",{d:"m14.83 9.17 4.24-4.24",key:"1cb5xl"}],["path",{d:"m14.83 14.83 4.24 4.24",key:"q42g0n"}],["path",{d:"m9.17 14.83-4.24 4.24",key:"bqpfvv"}],["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=r("Power",[["path",{d:"M12 2v10",key:"mnfbl"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04",key:"obofu9"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=r("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]),p=t=>`₹${Number(t||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`,b=t=>t?new Date(t).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric",timeZone:"Asia/Kolkata"}):"—",w={PAID:"bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",UNPAID:"bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400",CANCELLED:"bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"},l="/api/v1",i=t=>{const o=localStorage.getItem("tuitx_token");return fetch(`${l}${t}`,{headers:o?{Authorization:`Bearer ${o}`}:{},credentials:"include"})};async function k(){var t,o;try{const a=await fetch(`${l}/auth/refresh-token`,{method:"POST",credentials:"include"}),e=a.ok?(o=(t=await a.json())==null?void 0:t.data)==null?void 0:o.accessToken:null;return e&&localStorage.setItem("tuitx_token",e),!!e}catch{return!1}}async function v(t,{open:o=!1}={}){var s;const a=o?window.open("","_blank"):null;let e;try{e=await i(t),e.status===401&&await k()&&(e=await i(t))}catch{throw a==null||a.close(),new Error("Could not reach the server. Check your connection.")}if(!e.ok||!(e.headers.get("Content-Type")||"").includes("pdf")){a==null||a.close();const u=await e.json().catch(()=>({}));throw new Error(e.status===401?"Your session expired. Please log in again.":u.message||"Invoice PDF is not available.")}const d=await e.blob(),n=URL.createObjectURL(d);if(a){a.location.href=n,setTimeout(()=>URL.revokeObjectURL(n),6e4);return}const y=((s=/filename="?([^";]+)"?/.exec(e.headers.get("Content-Disposition")||""))==null?void 0:s[1])||"invoice.pdf",c=Object.assign(document.createElement("a"),{href:n,download:y});document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}export{h as K,f as L,g as P,w as S,x as U,v as a,b as f,p as i};
