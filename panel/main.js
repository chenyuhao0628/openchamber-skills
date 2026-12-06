"use strict";(()=>{var C="openchamber.sdk";var It="data-oc-scrolling",cn=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [${It}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${It}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${It}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${It}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function dn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",o=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;r.hasAttribute("data-oc-scrolling")||r.setAttribute("data-oc-scrolling","");let l=n.get(r);l!==void 0&&clearTimeout(l),n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Xs=`(${dn.toString()})(document);`;var Vo=e=>{let t=[],n=0,o=0;return{push:r=>{for(t.push(r),o+=r.length;o-n>e&&t.length>1;){let l=t.shift();o-=l?.length??0,n=0}},pull:r=>{let l=0;for(;l<r.length&&t.length>0;){let a=t[0],d=Math.min(r.length-l,a.length-n);r.set(a.subarray(n,n+d),l),l+=d,n+=d,n>=a.length&&(t.shift(),o-=a.length,n=0)}r.fill(0,l)},clear:()=>{t.length=0,n=0,o=0},get size(){return o-n}}};var Ko=/^[a-z][a-z0-9-]{0,39}$/;var Xo=e=>Object(e)===e&&!Array.isArray(e),pn=(e,t)=>Object.keys(e).every(n=>t.includes(n)),Bo=e=>String(e)===e&&e.length>=1&&e.length<=60,Fo=e=>String(e)===e&&e.length>=1&&e.length<=80,zo=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Xo(n)||!Ko.test(n.id)||!Bo(n.label)||n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1||t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!pn(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!pn(n,["kind","id","label","value","options","disabled"])||!Fo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!Xo(r)||!pn(r,["value","label"])||!Fo(r.value)||!Bo(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var Ys=1024*1024;var Wo=["{id}","{segment}","{segments+}"];var wa=new Set(Wo);var jo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var La=new Set(jo);var un=e=>"bytes"in e?e.bytes.byteLength:e.content.length,qo=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Jo=/^[A-Za-z0-9_-]{1,80}$/;var Yo=["left","right","top","bottom"];var Qo=(e,t=0,n={remaining:16e3})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!Qo(r,t+1,n))return!1;return!0},fn=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(fn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(fn)}return String(e)===e||Number.isFinite(e)},En=e=>{try{return String(e.id)!==e.id||!Jo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Yo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Qo(e.data)||!fn(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Zo=/^[0-9a-f]{7,64}$/i,er=e=>Zo.test(e),_n=255,tr=(e,t,n)=>({openSurface:(o,r)=>e({channel:C,v:1,type:"open-surface",id:t(),payload:r===void 0?{surfaceId:o}:{surfaceId:o,options:r}}),openCommit:o=>er(o)?e({channel:C,v:1,type:"open-commit",id:t(),payload:{sha:o}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:o})=>{let r=o.trim();return!r||r.length>_n?n(`Base must contain 1 to ${_n} characters.`):e({channel:C,v:1,type:"open-walkthrough",id:t(),payload:{base:r}})}});var Tn=2e3;var or=["file","directory","other","missing"],hn=e=>!!(e&&"sessionId"in e),Sn=e=>!!(e&&"sent"in e&&!("sessionId"in e));var wt=500,Ct=32e3,rr=16e3,sr=128,ir=200,Mt=2e3,ar=16e3,lr=80,cr=200,dr=16e3;var pr=2e3;var gn=2e4,Ut=1024,Nt=2e6;var qe=64e3,Lt=8e3,kn=4e3;var bn=96e4,Zs=60*6e4;var ur=999,fr=1e4,ut=500,Er=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],_r=["stopped","starting","ready","failed"],ei=new Set(Er),mr=e=>ei.has(e),Tr=e=>e&&mr(e)?e:"HOST_REJECTED",nt=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(nt):Object(e)===e?Object.values(e).every(nt):!1,hr=e=>nt(e)&&JSON.stringify(e).length<=dr,nr=e=>e?.trim().slice(0,cr)??"",Je=e=>{let t=e.id.trim().slice(0,sr),n=e.title.trim().slice(0,ir),o=e.url.trim().slice(0,Mt),r=e.text?.trim().slice(0,ar),l=e.author?.trim().slice(0,lr),a=e.kind==="pull"?"pull":"issue",d={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:a};if(r&&(d.text=r),l&&(d.author=l),a==="pull"){let f=nr(e.branches?.head),_=nr(e.branches?.base);f&&_&&(d.branches={head:f,base:_})}return hr(e.data)&&(d.data=e.data),d},xn=e=>{let t=Je(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},An=e=>{let t={text:e.text.trim().slice(0,rr)};return e.send&&(t.send=!0),t},On=e=>e===null||!Number.isFinite(e)?null:Math.min(ur,Math.max(0,Math.round(e))),Rn=e=>Number.isFinite(e)?Math.min(fr,Math.max(0,Math.ceil(e))):0;var ot=e=>e.length>0&&e.length<=Ut&&!e.includes("\0")&&!e.includes("\\");var Pt=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>pr?!1:!e.split("/").some(n=>n==="."||n===".."),ti=new Set(_r),yn=e=>!!(e&&"status"in e&&ti.has(String(e.status))&&!("body"in e)),Dt=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),vn=e=>!!(e&&"content"in e&&String(e.content)===e.content),In=e=>!!(e&&"written"in e&&e.written===!0),wn=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),ni=new Set(or),Cn=e=>!!(e&&"kind"in e&&"size"in e&&ni.has(String(e.kind))&&Number.isFinite(e.size)),Mn=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),oi=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),ri=e=>Object(e)===e?e:null,mn=e=>String(e)===e&&e.length>0,si=e=>{if(!mn(e.id))return null;if(e.ok===!0){let t={channel:C,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&mn(e.error)?{channel:C,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:Tr(mn(e.code)?e.code:void 0)}:null},Un=e=>{let t=ri(e);return!t||t.channel!==C||t.v!==1?null:t.type==="result"?si(t):!oi.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var Sr=(e,t,n,o)=>{let r={channel:C,v:1},l=d=>d!==void 0&&(!d.trim()||d.length>1024),a=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:d=>l(d.sessionId)?n("HOST_REJECTED","Identity must contain 1 to 1024 characters."):d.sessionId!==void 0&&!o()?a():e({...r,type:"session-link",id:t(),payload:{...Je(d),sessionId:d.sessionId}}),sessionUnlink:({url:d,sessionId:f})=>{if(l(f))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!o())return a();let _=d.trim().slice(0,Mt);return _?e({...r,type:"session-unlink",id:t(),payload:{url:_,sessionId:f}}):n("BAD_PATH","A link URL is required.")}}};var gr=e=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),o=String(t.dataUrl),r=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&o===t.dataUrl&&o.startsWith("data:")&&(r===null||r===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),o=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(o===null||o===t.color)}return!1};var kr=(e,t,n,o)=>{let r={channel:C,v:1},l=async a=>{a.kind!=="projects"&&n(a.projectId);let d=await e({...r,type:"workspace-read",id:t(),payload:a});return!d||!("kind"in d)||!("state"in d)||d.kind!==a.kind?o("Host did not return workspace data."):d};return{listProjects:async()=>{let a=await l({kind:"projects"});return a.kind!=="projects"?o("Expected projects."):a},getProjectIcon:async a=>{n(a);let d=await e({...r,type:"project-icon",id:t(),payload:{projectId:a}});return gr(d)?d:o("Host did not return a project icon.")},listWorktrees:async a=>{let d=await l({kind:"worktrees",projectId:a});return d.kind!=="worktrees"?o("Expected worktrees."):d},listSessions:async a=>{let d=await l({kind:"sessions",projectId:a});return d.kind!=="sessions"?o("Expected sessions."):d}}};var br=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,ii=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",x=class extends Error{code;constructor(t,n){super(n),this.name="HostRequestError",this.code=t}},xr=()=>Promise.reject(new x("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Gt=()=>Promise.reject(new x("BAD_PATH",`File path must be 1 to ${Ut} characters without NUL or backslash.`)),Ht=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new x("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},v=e=>(e.value+=1,`oc-${e.value}`),Gn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new x("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??(i=>i===t.parent),o=e.requestTimeoutMs??gn,r=new Set,l=new Set,a=new Set,d=new Set,f=new Set,_=new Set,b=new Set,R=new Set,O=new Set,L=new Set,$=new Set,P=new Set,de=[],U=null,oe=null,pe=new Set,I=new Set,D=null,N=null,K=!1,te=new Map,Z=new Map,Ee=new Map,se=!1,E={value:0},T=null,ie=null,Ae=!1,Pe=!1,Io=null,ke=null,wo=i=>i?{sessionId:i.id,phase:i.busy?"started":"completed"}:null,_e=i=>{t.parent.postMessage(i,"*")},Co=()=>{se||t.parent===t||P.size===0||T?.features?.lateGenerateResults!==!0||_e({channel:C,v:1,type:"generate-late-listen"})},V=(i,c)=>{for(let k of i)try{k(c)}catch(g){console.error(g)}},Mo=i=>{if(!(i instanceof MessageEvent)||!n(i.source))return;let c=Un(i.data);if(!c)return;if(c.type==="workspace"){let g=Z.get(c.payload.subscriptionId);g&&V([g],c.payload.snapshot);return}if(c.type==="shells"){let g=Ee.get(c.payload.subscriptionId);g&&V([g],c.payload.snapshot);return}if(c.type==="microphone-audio"){ke?.queue.push(c.payload.samples);return}if(c.type==="microphone-ended"){let g=ke;if(!g)return;ke=null,g.release(),V(g.endedListeners,c.payload.reason);return}if(c.type==="ready"){T=c.payload,ie=wo(c.payload.session),V(r,c.payload),V(l,c.payload.directory),V(a,c.payload.session),ie&&V(d,ie),V(f,c.payload.connection),V(_,c.payload.settings),V(b,c.payload.item),c.payload.block&&V(R,c.payload.block),Co();return}if(c.type==="service-event"){V(O,c.payload);return}if(c.type==="generate-late"){P.size===0?de.push(c.payload):V(P,c.payload);return}if(c.type==="directory"){T&&(T={...T,directory:c.payload.directory}),V(l,c.payload.directory);return}if(c.type==="session"){T&&(T={...T,session:c.payload.session}),c.payload.session?ie?.sessionId!==c.payload.session.id&&(ie=wo(c.payload.session)):ie=null,V(a,c.payload.session);return}if(c.type==="session-lifecycle"){ie=c.payload,V(d,c.payload);return}if(c.type==="connection"){T&&(T={...T,connection:c.payload.connection}),V(f,c.payload.connection);return}if(c.type==="settings"){T&&(T={...T,settings:c.payload.settings}),V(_,c.payload.settings);return}if(c.type==="item"){T&&(T={...T,item:c.payload.item}),V(b,c.payload.item);let g=i.ports[0];g?.postMessage(null),g?.close();return}if(c.type==="status-control-event"){V(L,c.payload);return}if(c.type==="popover-closed"){V($,c.payload);return}if(c.type==="action"){let g=H=>{se||_e({channel:C,v:1,type:"action-result",id:c.id,payload:H})},G=oe;if(!G){g({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>G(c.payload)).then(()=>g({ok:!0}),H=>{let X=(H instanceof Error?H.message:String(H)).trim();g({ok:!1,error:(X||"Action failed.").slice(0,ut)})});return}if(c.type==="file-open"){let g=c.payload;if(N&&qo(N,g))return;N=g,V(pe,c.payload);return}if(c.type==="file-saved"){V(I,c.payload.version);return}if(c.type==="file-snapshot"){let g=X=>{se||_e({channel:C,v:1,type:"file-snapshot-result",id:c.id,payload:X})},G=X=>g({error:(X.trim()||"Could not read the edited file.").slice(0,ut)}),H=D;if(!H){G("This extension does not edit files.");return}Promise.resolve().then(()=>H(c.payload.purpose)).then(X=>{if(un(X)>2e7){G(`The file is over ${2e7} ${"bytes"in X?"bytes":"characters"}.`);return}if(X.version.length>256){G(`The snapshot version is over ${256} characters.`);return}g({snapshot:"bytes"in X?{bytes:X.bytes,version:X.version}:{content:X.content,version:X.version}})},X=>G(X instanceof Error?X.message:String(X)));return}if(c.type==="resolve"){let g=H=>{_e({channel:C,v:1,type:"resolve-result",id:c.id,payload:H})},G=U;if(!G){g({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>G(c.payload)).then(H=>g({item:H?Je(H):null}),H=>{let X=(H instanceof Error?H.message:String(H)).trim();g({error:(X||"Command failed.").slice(0,ut)})});return}let k=te.get(c.id);if(k){if(clearTimeout(k.timer),te.delete(c.id),c.ok){k.resolve(c.payload);return}k.reject(new x(c.code,c.error))}};t.addEventListener("message",Mo),_e({channel:C,v:1,type:"hello"});let le=(i,c=o)=>se||t.parent===t?Promise.reject(new x("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((k,g)=>{let G=setTimeout(()=>{te.delete(i.id),g(new x("HOST_TIMEOUT","Host did not answer in time."))},c);te.set(i.id,{resolve:k,reject:g,timer:G}),_e(i)}),ee=i=>le(i).then(()=>{}),q={channel:C,v:1},sn=i=>{!se&&t.parent!==t&&_e(i)},Uo=()=>sn({...q,type:"file-save"}),an=()=>{!se&&t.parent!==t&&_e({...q,type:"microphone-close",id:v(E)})},$s=async()=>{if(ke)throw new x("HOST_REJECTED","The microphone is already open in this frame.");if(T?.features?.microphone!==!0)throw new x("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let i=globalThis.AudioContext;if(typeof i!="function")throw new x("UNSUPPORTED","This frame has no Web Audio.");let c=new i;if(c.sampleRate<8e3||c.sampleRate>192e3)throw c.close().catch(()=>{}),new x("UNSUPPORTED",`Audio at ${c.sampleRate} Hz is not supported.`);let k=c.state==="suspended"?c.resume().catch(()=>{}):void 0,g=Vo(Math.round(c.sampleRate/4)),G=c.createScriptProcessor(1024,1,1);G.onaudioprocess=Oe=>g.pull(Oe.outputBuffer.getChannelData(0));let H=c.createMediaStreamDestination();G.connect(H);let X=new Set,tt={queue:g,endedListeners:X,release:()=>{G.onaudioprocess=null,G.disconnect(),g.clear();for(let Oe of H.stream.getTracks())Oe.stop();c.close().catch(()=>{})}};ke=tt;try{let Oe=await le({...q,type:"microphone-open",id:v(E),payload:{sampleRate:c.sampleRate}},12e4);if(!Oe||!("opened"in Oe)||Oe.opened!==!0)throw new x("HOST_REJECTED","Host did not open the microphone.");if(await k,ke!==tt)throw new x("DISCONNECTED","The microphone closed while it was opening.")}catch(Oe){throw ke===tt&&(ke=null),tt.release(),an(),Oe}return{stream:H.stream,close:()=>{ke===tt&&(ke=null,tt.release(),an())},onEnded:Oe=>(X.add(Oe),()=>{X.delete(Oe)})}},No=i=>{!br(i)||!ii(i)||(i.preventDefault(),Uo())},Lo=i=>{!br(i)||i.key!=="Escape"||T?.surface!=="popover"||!T.popover||(i.preventDefault(),Ho(T.popover.id,"escape").catch(()=>{}))},Rt=()=>{let i=T?.surface==="popover"?T.popover:void 0;if(!i)return;let c=Ae||Pe;Io!==c&&(Io=c,$o(i.id,c).catch(()=>{}))},yt=()=>{T?.surface!=="popover"||Ae||(Ae=!0,Rt())},Po=i=>{T?.surface!=="popover"||i.relatedTarget!==null||!Ae||(Ae=!1,Rt())},Do=()=>{T?.surface!=="popover"||Pe||(Pe=!0,Rt())},Go=()=>{T?.surface!=="popover"||!Pe||(Pe=!1,Rt())},we=(i,c=1024)=>{if(!i.trim()||i.length>c)throw new x("HOST_REJECTED",`Identity must contain 1 to ${c} characters.`)},ln=async(i,c)=>{i.kind!=="projects"&&we(i.projectId);let k=v(E);Z.set(k,c);try{await ee({...q,type:"workspace-subscribe",id:v(E),payload:{subscriptionId:k,query:i}})}catch(g){throw Z.delete(k),se||_e({...q,type:"workspace-unsubscribe",id:v(E),payload:{subscriptionId:k}}),g}return()=>{!Z.delete(k)||se||_e({...q,type:"workspace-unsubscribe",id:v(E),payload:{subscriptionId:k}})}},Vs=async(i,c)=>{i.kind==="session"&&we(i.sessionId),i.kind==="project"&&we(i.projectId);let k=v(E);Ee.set(k,c);try{await ee({...q,type:"shells-subscribe",id:v(E),payload:{subscriptionId:k,scope:i}})}catch(g){throw Ee.delete(k),se||_e({...q,type:"shells-unsubscribe",id:v(E),payload:{subscriptionId:k}}),g}return()=>{!Ee.delete(k)||se||_e({...q,type:"shells-unsubscribe",id:v(E),payload:{subscriptionId:k}})}},vt=async i=>{if("key"in i&&(i.key.length===0||i.key.length>128))throw new x("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(i.op==="set"&&!nt(i.value))throw new x("HOST_REJECTED","Storage values must be JSON.");if(i.op==="set"&&new TextEncoder().encode(JSON.stringify(i.value)).length>65536)throw new x("HOST_REJECTED","Storage value exceeds 64 KiB.");if(i.scope==="device"&&T?.features?.deviceStorage!==!0)throw new x("UNSUPPORTED","This host does not support device storage.");let c=await le({...q,type:"storage",id:v(E),payload:i});if(!c||!("storage"in c)||c.op!==i.op)throw new x("HOST_REJECTED","Host did not return storage data.");return c},Ho=(i,c)=>T?.features?.popovers!==!0&&!(T?.surface==="popover"&&T.popover?.id===i)?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):ee({...q,type:"popover-close",id:v(E),payload:c?{id:i,reason:c}:{id:i}}),$o=(i,c)=>T?.features?.popovers!==!0&&!(T?.surface==="popover"&&T.popover?.id===i)?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):ee({...q,type:"popover-anchor",id:v(E),payload:{id:i,active:c}});return t.addEventListener("keydown",Lo,!0),t.addEventListener("pointerover",yt),t.addEventListener("pointermove",yt),t.addEventListener("pointerout",Po),t.addEventListener("focus",Do),t.addEventListener("blur",Go),{onAction:i=>(oe=i,()=>{oe===i&&(oe=null)}),...kr(le,()=>v(E),we,i=>Promise.reject(new x("HOST_REJECTED",i))),onProjects:i=>ln({kind:"projects"},c=>{c.kind==="projects"&&i(c)}),onWorktrees:(i,c)=>ln({kind:"worktrees",projectId:i},k=>{k.kind==="worktrees"&&c(k)}),onSessions:(i,c)=>ln({kind:"sessions",projectId:i},k=>{k.kind==="sessions"&&c(k)}),onRunningShells:(i,c)=>Vs(i,c),readShellOutput:async(i,c)=>{we(i,128);let k=c?.cursor;if(k!==void 0&&(!Number.isInteger(k)||k<0))throw new x("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let g=c?.tailBytes;if(g!==void 0&&(!Number.isInteger(g)||g<1||g>65536))throw new x("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let H=await le({...q,type:"shell-output",id:v(E),payload:{shellId:i,cursor:k,tailBytes:g}});if(!H||typeof H.output!="string"||!Number.isFinite(H.cursor))throw new x("HOST_REJECTED","Host did not return shell output.");return H},stopShell:async i=>{if(we(i,128),(await le({...q,type:"shell-stop",id:v(E),payload:{shellId:i}}))?.stopped!==!0)throw new x("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(i,c)=>{we(i),await ee({...q,type:"open-session",id:v(E),payload:{sessionId:i,messageId:c?.messageId}})},storage:{get:async(i,c)=>{let k=Ht(c),g={op:"get",key:i};k&&(g.scope=k);let G=await vt(g);return G.op==="get"&&G.found?G.value:void 0},set:async(i,c,k)=>{let g=Ht(k),G={op:"set",key:i,value:c};g&&(G.scope=g),await vt(G)},delete:async(i,c)=>{let k=Ht(c),g={op:"delete",key:i};k&&(g.scope=k),await vt(g)},keys:async i=>{let c=Ht(i),k={op:"keys"};c&&(k.scope=c);let g=await vt(k);if(g.op!=="keys")throw new x("HOST_REJECTED","Expected storage keys.");return g.keys}},onReady:i=>(r.add(i),T&&i(T),()=>{r.delete(i)}),onDirectory:i=>(l.add(i),T&&i(T.directory),()=>{l.delete(i)}),onSession:i=>(a.add(i),T&&i(T.session),()=>{a.delete(i)}),onSessionLifecycle:i=>(d.add(i),ie&&i(ie),()=>{d.delete(i)}),onConnection:i=>(f.add(i),T&&i(T.connection),()=>{f.delete(i)}),onSettings:i=>(_.add(i),T&&i(T.settings),()=>{_.delete(i)}),onItem:i=>(b.add(i),T&&i(T.item),()=>{b.delete(i)}),onBlock:i=>(R.add(i),T?.block&&i(T.block),()=>{R.delete(i)}),onServiceEvent:i=>(O.add(i),()=>{O.delete(i)}),onStatusControl:i=>(L.add(i),()=>{L.delete(i)}),onPopoverClosed:i=>($.add(i),()=>{$.delete(i)}),setStatusControls:i=>T?.features?.statusControls!==!0?Promise.reject(new x("UNSUPPORTED","This host does not support status controls.")):zo(i)?ee({...q,type:"status-controls",id:v(E),payload:{controls:i}}):Promise.reject(new x("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:i=>T?.features?.popovers!==!0?Promise.reject(new x("UNSUPPORTED","This host does not support popovers.")):En(i)?ee({...q,type:"popover-open",id:v(E),payload:i}):Promise.reject(new x("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:Ho,setPopoverAnchorActive:$o,onResolve:i=>(U=i,()=>{U===i&&(U=null)}),toast:i=>{let c=i.message.trim();return!c||c.length>wt?Promise.reject(new x("HOST_REJECTED",`Toast message must contain 1 to ${wt} characters.`)):i.copy&&i.copy!==!0&&(!i.copy.text.length||i.copy.text.length>Ct)?Promise.reject(new x("HOST_REJECTED",`Toast copy text must contain 1 to ${Ct} characters.`)):ee({channel:C,v:1,type:"toast",id:v(E),payload:{...i,message:c}})},openUrl:i=>ee({channel:C,v:1,type:"open-url",id:v(E),payload:{url:i}}),...tr(ee,()=>v(E),i=>Promise.reject(new x("HOST_REJECTED",i))),answerBlock:i=>ee({channel:C,v:1,type:"block-answer",id:v(E),payload:{text:i.trim().slice(0,Tn)}}),writeClipboard:i=>ee({channel:C,v:1,type:"clipboard-write",id:v(E),payload:{text:i}}),compose:i=>ee({channel:C,v:1,type:"compose",id:v(E),payload:i}),attach:i=>ee({channel:C,v:1,type:"attach",id:v(E),payload:Je(i)}),startSession:async i=>{i.projectId!==void 0&&we(i.projectId);let c=i.worktree;c&&c!==!0&&(c.kind==="existing"?we(c.directory):(c.name!==void 0&&we(c.name,200),c.baseBranch!==void 0&&we(c.baseBranch,200)));let k=await le({channel:C,v:1,type:"start-session",id:v(E),payload:xn(i)},e.requestTimeoutMs??18e4);if(!hn(k))throw new x("HOST_REJECTED","Host did not return a session.");return k},prompt:i=>le({channel:C,v:1,type:"prompt",id:v(E),payload:An(i)}).then(c=>{if(!Sn(c))throw new x("HOST_REJECTED","Host did not return a prompt result.");return c}),...Sr(ee,()=>v(E),(i,c)=>Promise.reject(new x(i,c)),()=>T?.features?.sessionLinks===!0),close:()=>ee({channel:C,v:1,type:"close",id:v(E)}),oauthStart:()=>ee({channel:C,v:1,type:"oauth-start",id:v(E)}),oauthDisconnect:()=>ee({channel:C,v:1,type:"oauth-disconnect",id:v(E)}),request:i=>(Pt(i.path)?le({channel:C,v:1,type:"request",id:v(E),payload:i}):xr()).then(c=>{if(!Dt(c))throw new x("HOST_REJECTED","Host request result was empty.");return c}),serviceRequest:i=>(Pt(i.path)?le({channel:C,v:1,type:"service-request",id:v(E),payload:i}):xr()).then(c=>{if(!Dt(c))throw new x("HOST_REJECTED","Host service request result was empty.");return c}),serviceStatus:()=>le({channel:C,v:1,type:"service-status",id:v(E)}).then(i=>{if(!yn(i))throw new x("HOST_REJECTED","Host did not return service status.");return i}),readFile:i=>(ot(i)?le({channel:C,v:1,type:"file-read",id:v(E),payload:{path:i}}):Gt()).then(c=>{if(!vn(c))throw new x("HOST_REJECTED","Host did not return file content.");return c}),writeFile:(i,c)=>ot(i)?c.length>Nt?Promise.reject(new x("FILE_TOO_LARGE",`Content is over ${Nt} characters.`)):le({channel:C,v:1,type:"file-write",id:v(E),payload:{path:i,content:c}}).then(k=>{if(!In(k))throw new x("HOST_REJECTED","Host did not confirm the write.");return k}):Gt(),listDir:i=>(ot(i)?le({channel:C,v:1,type:"file-list",id:v(E),payload:{path:i}}):Gt()).then(c=>{if(!wn(c))throw new x("HOST_REJECTED","Host did not return directory entries.");return c}),stat:i=>(ot(i)?le({channel:C,v:1,type:"file-stat",id:v(E),payload:{path:i}}):Gt()).then(c=>{if(!Cn(c))throw new x("HOST_REJECTED","Host did not return file status.");return c}),generate:i=>{let c=i.prompt.trim(),k=i.system?.trim();if(c.length===0||c.length>qe)return Promise.reject(new x("HOST_REJECTED",`Prompt must be 1 to ${qe} characters.`));if(k!==void 0&&(k.length===0||k.length>Lt))return Promise.reject(new x("HOST_REJECTED",`System prompt must be 1 to ${Lt} characters.`));let g=i.maxOutputTokens===void 0?void 0:Math.min(kn,Math.max(1,Math.floor(i.maxOutputTokens)));if(g!==void 0&&!Number.isFinite(g))return Promise.reject(new x("HOST_REJECTED","maxOutputTokens must be a number."));let G={prompt:c};return k!==void 0&&(G.system=k),g!==void 0&&(G.maxOutputTokens=g),le({channel:C,v:1,type:"generate",id:v(E),payload:G},e.requestTimeoutMs??bn).then(H=>{if(!Mn(H))throw new x("HOST_REJECTED","Host did not return generated text.");return H})},onLateGenerateResult:i=>{P.add(i);for(let c of de.splice(0))V([i],c);return Co(),()=>{P.delete(i)}},openMicrophone:$s,setBadge:i=>ee({channel:C,v:1,type:"badge",id:v(E),payload:{count:On(i)}}),setHeight:i=>ee({channel:C,v:1,type:"resize",id:v(E),payload:{height:Rn(i)}}),onFileOpen:i=>(pe.add(i),K||(K=!0,t.addEventListener("keydown",No,!0)),N&&i(N),()=>{pe.delete(i)}),onFileSnapshot:i=>(D=i,()=>{D===i&&(D=null)}),onFileSaved:i=>(I.add(i),()=>{I.delete(i)}),reportFileChange:i=>sn({...q,type:"file-change",payload:{dirty:i.dirty,edited:i.edited}}),requestFileSave:Uo,reportFileUnsupported:()=>sn({...q,type:"file-unsupported"}),dispose:()=>{for(let i of Z.keys())_e({...q,type:"workspace-unsubscribe",id:v(E),payload:{subscriptionId:i}});Z.clear();for(let i of Ee.keys())_e({...q,type:"shells-unsubscribe",id:v(E),payload:{subscriptionId:i}});Ee.clear(),ke&&(an(),ke.release(),ke=null),se=!0,U=null,oe=null,D=null,pe.clear(),I.clear(),K&&t.removeEventListener("keydown",No,!0),t.removeEventListener("message",Mo),t.removeEventListener("keydown",Lo,!0),t.removeEventListener("pointerover",yt),t.removeEventListener("pointermove",yt),t.removeEventListener("pointerout",Po),t.removeEventListener("focus",Do),t.removeEventListener("blur",Go);for(let i of te.values())clearTimeout(i.timer),i.reject(new x("HOST_UNAVAILABLE","Host client was disposed."));te.clear(),r.clear(),l.clear(),a.clear(),d.clear(),f.clear(),_.clear(),b.clear(),R.clear(),O.clear(),L.clear(),$.clear(),P.clear(),de.length=0}}};var Ir=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var dl=new Set(Ir);var ai=10*6e4;var li=10*6e4;var ci=10*6e4;var di=10*6e4;var wr=["none","agent","user"];var ul=new Set(wr);var pi=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],ui=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Cr=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of pi)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of ui){let l=e.tokens[r]??"";t.style.setProperty(n,l),t.style.setProperty(o,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Hn=(e,t)=>{Cr(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var fi={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},B=(e,t)=>`var(--${e}, var(--oc-${fi[e]}, ${t}))`,Ge=B("surface-background","transparent"),Vt=B("surface-elevated","transparent"),rt=B("surface-elevated-foreground","inherit"),be=B("surface-foreground","inherit"),z=B("surface-muted-foreground","gray"),Ei=B("surface-muted","transparent"),Ye=B("interactive-border","currentColor"),me=B("interactive-hover","transparent"),Qe=B("interactive-active","transparent"),$n=B("interactive-selection","transparent"),Vn=B("interactive-selection-foreground","inherit"),De=B("primary","currentColor"),Xn=B("primary-text","inherit"),Bn=B("error-text","inherit"),_i=B("font-sans","inherit"),Fn=B("font-mono","monospace"),Lr=B("radius","9px"),Kn=`calc(${Lr} - 2px)`,Mr=`calc(${Lr} - 4px)`,W=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Ur=`background-image: linear-gradient(${me}, ${me});`,zn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Wn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Nr="box-shadow: var(--oc-sdk-lit);",jn=`inset 0 0.5px 0 0 ${W(be,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,mi=`
:root {
  --oc-sdk-edge: ${W(be,16)};
  --oc-sdk-field-bg: ${Vt};
  --oc-sdk-raised-bg: ${Ge};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${W(be,14)};
  --oc-sdk-field-bg: ${W(Ge,50,Vt)};
  --oc-sdk-raised-bg: ${Vt};
  --oc-sdk-field-lift: ${jn};
  --oc-sdk-raised-lift: ${jn};
  --oc-sdk-lit: ${jn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,$t=e=>{let t=B(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${B(`${e}-text`,"inherit")}; }`},u=e=>`calc(${e}rem / 14)`,Ti=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${u(8)}; height: ${u(32)}; padding: 0 ${u(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${u(6)}; height: ${u(28)}; padding: 0 ${u(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${u(4)}; height: ${u(24)}; padding: 0 ${u(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${u(14)}; height: ${u(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${u(32)}; padding: 0 ${u(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${u(8)} ${u(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${u(34)}; padding-right: ${u(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${u(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${u(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${u(24)}; height: ${u(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${u(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${u(28)}; padding: 0 ${u(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${u(2)}; min-width: ${u(160)}; max-width: calc(100vw - ${u(16)}); max-height: min(${u(320)}, calc(100vh - ${u(16)})); overflow: auto; padding: ${u(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${u(2)} ${u(2)} ${u(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${u(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${u(8)}; width: 100%; padding: ${u(6)} ${u(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${u(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${u(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${u(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${u(14)}; height: ${u(14)}; margin-top: ${u(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${u(36)}; height: ${u(20)}; --oc-sdk-thumb-travel: ${u(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${u(2)}; left: ${u(2)}; width: ${u(16)}; height: ${u(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${u(2)}; padding: ${u(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${u(6)}; height: ${u(28)}; padding: 0 ${u(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${u(1)} ${u(6)}; font-size: ${u(11)}; font-weight: 500; line-height: ${u(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${u(8)}; width: 100%; padding: ${u(6)} ${u(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${u(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${u(16)} ${u(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${u(4)}; padding: ${u(40)} ${u(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${u(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${u(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${u(16)}; height: ${u(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${u(12)}; height: ${u(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${u(12)}; padding: ${u(8)} ${u(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${u(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${u(8)}; width: 100%; margin: ${u(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${u(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${u(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${u(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${u(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${u(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${u(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${u(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${u(36)}; height: ${u(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${u(44)}; }
  .oc-sdk-check { min-height: ${u(36)}; padding: ${u(8)} 0; }
}
`,Pr=`${mi}
.oc-sdk { color: ${be}; font-family: ${_i}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Ur} }
.oc-sdk-mono { font-family: ${Fn}; }
.oc-sdk-muted { color: ${z}; }
${$t("success")}${$t("warning")}${$t("error")}${$t("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${De}; --oc-sdk-tone-text: ${Xn}; }

.oc-sdk-btn { border-radius: ${Kn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Mr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Xn}; background: ${W(De,10,Ge)}; border-color: ${W(De,12)}; ${Nr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${W(De,16,Ge)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${W(De,22,Ge)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ei}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${me}, ${me}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Qe}, ${Qe}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${rt}; ${Wn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${me}, ${me}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Qe}, ${Qe}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${me}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Qe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${B("status-error","red")}; color: ${Bn}; background: ${W("var(--oc-sdk-tone)",7,Ge)}; border-color: ${W("var(--oc-sdk-tone)",12)}; ${Nr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${W("var(--oc-sdk-tone)",9,Ge)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${W("var(--oc-sdk-tone)",11,Ge)}; box-shadow: none; }

.oc-sdk-field-note { color: ${z}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Bn}; }
.oc-sdk-input { border-radius: ${Kn}; background: var(--oc-sdk-field-bg); color: ${rt}; ${zn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${z}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${me}, ${me}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${zn(W(be,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${zn(B("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Fn}; }

.oc-sdk-search-icon { color: ${z}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${De}; }
.oc-sdk-search-clear { border-radius: ${Mr}; color: ${z}; }
.oc-sdk-search-clear:hover { background: ${me}; color: ${be}; }

.oc-sdk-trigger { border-radius: ${Kn}; background: var(--oc-sdk-raised-bg); color: ${rt}; ${Wn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${me}, ${me}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Qe}, ${Qe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${z}; }
.oc-sdk-trigger-chevron { color: ${z}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${rt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Vt}; background-clip: padding-box; color: ${rt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${me}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${$n}; color: ${Vn}; }
.oc-sdk-option-check { color: ${be}; }
.oc-sdk-option[data-destructive="true"] { color: ${Bn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${W(B("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${z}; }
.oc-sdk-popup-empty { color: ${z}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Ye}; border-radius: 4px; color: ${be}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${W(be,60,Ye)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Ye}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ge}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${De}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Ur} }
.oc-sdk-check-desc { color: ${z}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${W(be,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${z}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${be}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Vn}; background: ${$n}; border-color: ${Ye}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${rt}; background: var(--oc-sdk-raised-bg); ${Wn} }
.oc-sdk-tab-count { color: ${z}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${W(be,6)}; color: ${z}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${W("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${me}; }
.oc-sdk-row[aria-selected="true"] { background: ${$n}; color: ${Vn}; }
.oc-sdk-row-lead { font-family: ${Fn}; color: ${z}; }
.oc-sdk-row-sub { color: ${z}; }
.oc-sdk-row-meta { color: ${z}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${z}; }

.oc-sdk-empty-body { color: ${z}; }

.oc-sdk-spinner { color: ${z}; }
.oc-sdk-spinner-ring { border-color: ${Ye}; border-top-color: ${De}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${W("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${z}; }

.oc-sdk-separator { color: ${z}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${W(Ye,40)}; }

.oc-sdk-progress-label { color: ${z}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${W(be,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${De}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${B("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${B("success-text","inherit")}; }

.oc-sdk-text a { color: ${Xn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${W(Ye,60)}; }
`,J=`
${cn}
${Ti}
${Pr}`;var Dr="oc-sdk-ui-style",ze=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},Y=e=>{let t=document.getElementById(Dr);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}dn(document);let n=document.createElement("style");n.id=Dr,n.textContent=e,document.head.appendChild(n)},w=(e,t)=>{let n=document.createElement(e);return t&&(n.className=t),n},Re=e=>{let t=w("button",e);return t.type="button",t},ue=(e,t)=>{let n=t??"";e.textContent!==n&&(e.textContent=n)},Me=(e,t,n)=>{n==null||n===""?e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)},Gr=(e,t)=>{let n=o=>{o.target instanceof Node&&e.contains(o.target)||t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var hi=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ue=(e,t)=>{Y(J);let n=t,o=Re("oc-sdk oc-sdk-btn"),r=hi(),l=document.createElement("span");o.append(l),e.append(o);let a=()=>{o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=!!n.disabled||!!n.loading,o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o?o.prepend(r):!n.loading&&r.parentNode===o&&r.remove(),ue(l,n.label)},d=()=>{n.disabled||n.loading||n.onClick()};return o.addEventListener("click",d),a(),{update:f=>{n={...n,...f},a()},dispose:()=>{o.removeEventListener("click",d),o.remove()}}};var Hr="http://www.w3.org/2000/svg",Si={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},Ne=(e,t,n)=>{let o=document.createElementNS(Hr,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("width",String(t)),o.setAttribute("height",String(t)),o.style.width=u(t),o.style.height=u(t),o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),n&&o.setAttribute("class",n);let r=document.createElementNS(Hr,"path");return r.setAttribute("d",Si[e]),o.append(r),o};var qn=(e,t)=>{Y(J);let n=t,o=w("div","oc-sdk oc-sdk-search"),r=w("input","oc-sdk-input");r.type="text",r.spellcheck=!1,r.autocomplete="off",r.setAttribute("role","searchbox");let l=Re("oc-sdk-search-clear");l.append(Ne("close",14)),l.tabIndex=-1,o.append(Ne("search",16,"oc-sdk-search-icon"),r,l),e.append(o);let a=()=>{let b=n.placeholder??"Search";Me(r,"placeholder",b),r.setAttribute("aria-label",n.label??b),l.setAttribute("aria-label","Clear search"),r.value!==n.value&&(r.value=n.value),o.dataset.active=n.value.trim()===""?"false":"true"},d=()=>{n.value!==""&&n.onChange(""),r.focus()},f=()=>{n.onChange(r.value)},_=b=>{b.key==="Escape"&&r.value!==""&&(b.preventDefault(),d())};return r.addEventListener("input",f),r.addEventListener("keydown",_),l.addEventListener("click",d),a(),n.autofocus&&r.focus(),{update:b=>{n={...n,...b},a()},dispose:()=>{r.removeEventListener("input",f),r.removeEventListener("keydown",_),l.removeEventListener("click",d),o.remove()}}};var He=(e,t="vertical")=>{let[n,o]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===o||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},We=(e,t,n)=>{let o=e.filter(f=>!f.disabled);if(o.length===0)return null;let r=o[0],l=o[o.length-1];if(n==="first"||!r||!l)return r?.id??null;if(n==="last")return l.id;let a=o.findIndex(f=>f.id===t);return a===-1?n==="next"?r.id:l.id:o[Math.min(o.length-1,Math.max(0,a+(n==="next"?1:-1)))]?.id??null};var $r=(e,t)=>`${e}-${t??""}`,Xt=(e,t,n,o)=>{let r=Re("oc-sdk-option");r.id=$r(e,n.id),r.setAttribute("role",t),r.tabIndex=-1,r.disabled=!!n.disabled,t==="option"&&r.setAttribute("aria-selected",n.selected?"true":"false"),r.dataset.destructive=n.destructive?"true":"false";let l=w("span","oc-sdk-option-label");if(l.textContent=n.label,r.append(l),n.hint){let a=w("span","oc-sdk-option-hint");a.textContent=n.hint,r.append(a)}if(t==="option"){r.dataset.mark="check";let a=w("span","oc-sdk-option-check");a.append(Ne("check",14)),r.append(a)}return r.addEventListener("pointerenter",o.hover),r.addEventListener("click",o.pick),r},Bt=(e,t,n,o)=>{let r=$r(n,o);for(let l of Array.from(e.children))l instanceof HTMLElement&&l.classList.contains("oc-sdk-option")&&(l.dataset.active=l.id===r?"true":"false");Me(t,"aria-activedescendant",o?r:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var gi=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let o=e.offsetHeight,r=window.innerHeight-n.bottom-8;o>r&&n.top-8>r&&(e.style.top=`${Math.max(8,Math.round(n.top-4-o))}px`);let l=n.left+e.offsetWidth-window.innerWidth+8;l>0&&(e.style.left=`${Math.max(8,Math.round(n.left-l))}px`)},Ft=(e,t,n,o)=>{e.append(n),gi(n,t);let r=Gr(e,o),l=()=>{o()},a=d=>{d.target instanceof Node&&n.contains(d.target)||o()};return window.addEventListener("resize",l),window.addEventListener("scroll",a,!0),()=>{r(),window.removeEventListener("resize",l),window.removeEventListener("scroll",a,!0),n.remove()}};var Vr=(e,t)=>{let n=t.trim().toLowerCase();return n?e.filter(o=>o.label.toLowerCase().includes(n)||o.id.toLowerCase().includes(n)):[...e]},ki=0,ft=(e,t)=>{Y(J);let n=t,o=`oc-sdk-select-${ki+=1}`,r=w("div","oc-sdk oc-sdk-select"),l=w("span","oc-sdk-field-label");l.id=`${o}-label`;let a=Re("oc-sdk-trigger");a.setAttribute("aria-haspopup","listbox"),a.setAttribute("aria-labelledby",l.id);let d=w("span","oc-sdk-trigger-value");a.append(d,Ne("chevron",14,"oc-sdk-trigger-chevron")),r.append(l,a),e.append(r);let f="",_=null,b=null,R=w("div","oc-sdk oc-sdk-popup"),O=w("div","oc-sdk-popup-search"),L=w("input","oc-sdk-input");L.type="text",L.autocomplete="off",O.append(L);let $=w("div");$.setAttribute("role","listbox"),$.tabIndex=-1,R.append($);let P=()=>Vr(n.options,n.searchable?f:""),de=()=>n.searchable?L:$,U=E=>{_=E,Bt($,de(),o,E)},oe=()=>{ze($);let E=P();if(E.length===0){let T=w("div","oc-sdk-popup-empty");T.textContent="No matches",$.append(T)}for(let T of E)$.append(Xt(o,"option",{...T,selected:T.id===n.value},{hover:()=>U(T.id),pick:()=>D(T.id)}));U(E.some(T=>T.id===_)?_:E[0]?.id??null)},pe=()=>{let E=b;b=null,E?.(),f="",L.value="",a.setAttribute("aria-expanded","false")},I=()=>{b||n.disabled||(_=n.value,L.placeholder=n.searchPlaceholder??"Search",n.searchable?R.prepend(O):O.remove(),oe(),b=Ft(r,a,R,pe),a.setAttribute("aria-expanded","true"),de().focus())},D=E=>{pe(),a.focus(),E!==n.value&&n.onChange(E)},N=()=>{b?pe():I()},K=E=>{!b&&He(E)&&(E.preventDefault(),I())},te=E=>{let T=He(E);T?(E.preventDefault(),U(We(P(),_,T))):E.key==="Enter"?(E.preventDefault(),_&&D(_)):E.key==="Escape"?(E.preventDefault(),pe(),a.focus()):n.searchable&&E.target!==L&&E.key.length===1&&!E.ctrlKey&&!E.metaKey&&L.focus()},Z=()=>{f=L.value,oe()},Ee=E=>{b&&!(E.relatedTarget instanceof Node&&r.contains(E.relatedTarget))&&pe()},se=()=>{ue(l,n.label),l.hidden=!n.label;let E=n.options.find(T=>T.id===n.value);ue(d,E?.label??n.placeholder??"Select"),d.dataset.empty=E?"false":"true",a.disabled=!!n.disabled,b&&oe()};return a.addEventListener("click",N),a.addEventListener("keydown",K),R.addEventListener("keydown",te),L.addEventListener("input",Z),r.addEventListener("focusout",Ee),se(),{update:E=>{n={...n,...E},se()},dispose:()=>{pe(),a.removeEventListener("click",N),a.removeEventListener("keydown",K),R.removeEventListener("keydown",te),L.removeEventListener("input",Z),r.removeEventListener("focusout",Ee),r.remove()}}};var Jn=(e,t)=>{Y(J);let n=t,o=w("div","oc-sdk oc-sdk-tabs");o.setAttribute("role","tablist"),e.append(o);let r=()=>{ze(o),o.dataset.track=n.trackBackground?"true":"false";for(let a of n.items){let d=Re("oc-sdk-tab");d.setAttribute("role","tab");let f=a.id===n.activeId;d.setAttribute("aria-selected",f?"true":"false"),d.tabIndex=f?0:-1,d.dataset.id=a.id;let _=w("span");if(_.textContent=a.label,d.append(_),a.count!==void 0){let b=w("span","oc-sdk-tab-count");b.textContent=String(a.count),d.append(b)}d.addEventListener("click",()=>{a.id!==n.activeId&&n.onChange(a.id)}),o.append(d)}},l=a=>{let d=He(a,"horizontal");if(!d)return;let f=We(n.items,n.activeId,d);if(f&&f!==n.activeId){a.preventDefault(),n.onChange(f);let _=o.querySelector(`[data-id="${CSS.escape(f)}"]`);_ instanceof HTMLElement&&_.focus()}};return o.addEventListener("keydown",l),r(),{update:a=>{n={...n,...a},r()},dispose:()=>{o.removeEventListener("keydown",l),o.remove()}}};var Yn=(e,t)=>{Me(e,"data-tone",t&&t!=="neutral"?t:null)};var bi=e=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,Qn=(e,t)=>{Y(J);let n=t,o=w("div","oc-sdk oc-sdk-progress"),r=w("div","oc-sdk-progress-label"),l=w("span"),a=w("span","oc-sdk-progress-value"),d=w("span"),f=Ne("check",14);a.append(f,d),r.append(l,a);let _=w("div","oc-sdk-progress-track");_.setAttribute("role","progressbar"),_.setAttribute("aria-valuemin","0"),_.setAttribute("aria-valuemax","100");let b=w("div","oc-sdk-progress-fill");_.append(b),o.append(r,_),e.append(o);let R=()=>{let O=bi(n.value);Yn(b,n.tone),b.style.transform=`scaleX(${O/100})`,_.setAttribute("aria-valuenow",String(O)),n.label?_.setAttribute("aria-label",n.label):_.removeAttribute("aria-label"),ue(l,n.label),ue(d,`${O}%`);let L=O===100&&(!n.tone||n.tone==="neutral");Me(o,"data-done",L?"true":null),f.style.display=L?"":"none",r.hidden=!n.label};return R(),{update:O=>{n={...n,...O},R()},dispose:()=>{o.remove()}}};var Xr=e=>e.filter(t=>!("separator"in t)),xi=0,Zn=(e,t)=>{Y(J);let n=t,o=`oc-sdk-menu-${xi+=1}`,r=w("div","oc-sdk oc-sdk-menu");e.append(r);let l=w("div","oc-sdk oc-sdk-popup");l.setAttribute("role","menu"),l.tabIndex=-1;let a=null,d=null,f=Ue(r,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{a?O():L()}}),_=r.querySelector("button");_?.setAttribute("aria-haspopup","menu");let b=U=>{d=U,Bt(l,l,o,U)},R=()=>{ze(l);for(let U of n.items){if("separator"in U){let oe=w("div","oc-sdk-separator");oe.dataset.labeled="false",l.append(oe);continue}l.append(Xt(o,"menuitem",U,{hover:()=>b(U.id),pick:()=>$(U.id)}))}b(Xr(n.items).some(U=>U.id===d)?d:null)},O=()=>{let U=a;a=null,U?.(),d=null,_?.setAttribute("aria-expanded","false")},L=()=>{a||!_||(R(),a=Ft(r,_,l,O),_.setAttribute("aria-expanded","true"),l.focus())},$=U=>{O(),_?.focus(),n.onSelect(U)},P=U=>{let oe=He(U);oe?(U.preventDefault(),b(We(Xr(n.items),d,oe))):U.key==="Enter"||U.key===" "?(U.preventDefault(),d&&$(d)):U.key==="Escape"&&(U.preventDefault(),O(),_?.focus())},de=U=>{a&&!(U.relatedTarget instanceof Node&&r.contains(U.relatedTarget))&&O()};return l.addEventListener("keydown",P),r.addEventListener("focusout",de),{update:U=>{n={...n,...U},f.update({label:n.label,variant:n.variant,size:n.size}),a&&R()},dispose:()=>{O(),l.removeEventListener("keydown",P),r.removeEventListener("focusout",de),f.dispose(),r.remove()}}};var Ai=/^[a-z0-9][a-z0-9-]{0,63}$/,Oi=new Set(["all","new"]),Te=class extends Error{constructor(t){super(t),this.name="GroupFileError"}},Ri=[{id:"macos-ui",name:"macOS UI",skillIds:["appkit-interop","swiftui-patterns","window-management","liquid-glass","view-refactor"]},{id:"macos-build",name:"macOS \u6784\u5EFA",skillIds:["build-run-debug","test-triage","swiftpm-macos","signing-entitlements","packaging-notarization","telemetry"]},{id:"reverse",name:"\u9006\u5411\u5DE5\u7A0B",skillIds:["reverse-engineering-unpacking","kuna-decompiler","reverse-engineer-anything"]},{id:"cloudflare",name:"Cloudflare",skillIds:["cloudflare","workers-best-practices","wrangler"]},{id:"video",name:"\u89C6\u9891",skillIds:["yichen-jianying-edit"]},{id:"browser",name:"\u6D4F\u89C8\u5668",skillIds:["browser-skill"]}],yi=()=>Ri.map(e=>({...e,skillIds:[...e.skillIds]})),Kt=e=>{let t=new Set(e.map(r=>r.id)),n=new Set(e.map(r=>r.name.trim().toLowerCase())),o=yi().filter(r=>{let l=r.name.toLowerCase();return t.has(r.id)||n.has(l)?!1:(t.add(r.id),n.add(l),!0)});return{groups:[...e,...o],added:o}},eo=(e,t,n)=>{let o=t+n;if(t<0||t>=e.length||o<0||o>=e.length)return[...e];let r=[...e],[l]=r.splice(t,1);return r.splice(o,0,l),r},Br=e=>{if(!e||typeof e!="object"||Array.isArray(e))throw new Te("\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E");let t=e;if(t.version!==1)throw new Te("\u5206\u7EC4\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301");if(!Array.isArray(t.groups))throw new Te("\u5206\u7EC4\u5217\u8868\u683C\u5F0F\u4E0D\u6B63\u786E");if(t.groups.length>50)throw new Te("\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 50 \u4E2A");let n=[],o=new Set,r=new Set;for(let[l,a]of t.groups.entries()){if(!a||typeof a!="object"||Array.isArray(a))throw new Te(`\u7B2C ${l+1} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E`);let d=a;if(typeof d.id!="string"||!Ai.test(d.id)||Oi.has(d.id))throw new Te(`\u7B2C ${l+1} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548`);if(o.has(d.id))throw new Te(`\u5206\u7EC4 ID \u91CD\u590D\uFF1A${d.id}`);let f=typeof d.name=="string"?d.name.trim():"";if(!f||f.length>40||/[\u0000-\u001f\u007f]/.test(f))throw new Te(`\u7B2C ${l+1} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-40 \u4E2A\u5B57\u7B26`);let _=f.toLowerCase();if(r.has(_))throw new Te(`\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A${f}`);if(!Array.isArray(d.skillIds))throw new Te(`\u5206\u7EC4\u300C${f}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E`);if(d.skillIds.length>200)throw new Te(`\u5206\u7EC4\u300C${f}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 200 \u4E2A`);let b=[],R=new Set;for(let O of d.skillIds){if(typeof O!="string"||!O||O.length>128)throw new Te(`\u5206\u7EC4\u300C${f}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID`);R.has(O)||(R.add(O),b.push(O))}o.add(d.id),r.add(_),n.push({id:d.id,name:f,skillIds:b})}return{version:1,groups:n}};var vi=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,Ii=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return vi(e);case"all":default:return!0}},to=(e,t,n)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,n?.nameZh??"",n?.descriptionZh??"",...e.warnings].join(" ").toLowerCase().includes(o):!0},Fr=(e,t)=>{let n=e.filter(o=>Ii(o,t.stateFilter)&&to(o,t.query,t.getTranslation?.(o)));return t.sortMode==="tokens"?[...n].sort((o,r)=>r.estimatedTokens!==o.estimatedTokens?r.estimatedTokens-o.estimatedTokens:o.name.localeCompare(r.name,void 0,{sensitivity:"base"})||o.id.localeCompare(r.id)):n};var zt=["\u4F60\u662F\u6280\u672F\u6587\u6863\u7FFB\u8BD1\u3002\u628A\u8F93\u5165\u7684\u6280\u80FD\u540D\u79F0\u548C\u63CF\u8FF0\u7FFB\u8BD1\u6210\u7B80\u4F53\u4E2D\u6587\u3002","\u4FDD\u7559\u6280\u80FD ID\u3001\u547D\u4EE4\u3001\u6587\u4EF6\u8DEF\u5F84\u3001\u4EE3\u7801\u3001\u4EA7\u54C1\u540D\u548C\u6280\u672F\u4E13\u6709\u540D\u8BCD\uFF0C\u4E0D\u8981\u7FFB\u8BD1\u4EE3\u7801\u5757\u3002","\u4E0D\u8981\u6DFB\u52A0\u89E3\u91CA\u3001\u6807\u9898\u6216 Markdown\u3002",'\u53EA\u8F93\u51FA JSON\uFF1A{"items":[{"id":"\u539F\u6837 ID","nameZh":"\u4E2D\u6587\u540D\u79F0","descriptionZh":"\u4E2D\u6587\u63CF\u8FF0"}]}'].join(""),st=e=>{let t=JSON.stringify(e.map(n=>({id:n.id,name:n.name,description:n.description,...n.hash?{hash:n.hash}:{},...n.requestToken?{requestToken:n.requestToken}:{}})));if(t.length>qe)throw new Error(`\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 ${qe} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002`);return t},Kr=e=>{let t=[],n=[];for(let o of e){st([o]);let r=n.length<4;if(r)try{st([...n,o])}catch{r=!1}r||(t.push(n),n=[]),n.push(o)}return n.length&&t.push(n),t},zr=(e,t,n)=>{let o=new Map;try{let l=JSON.parse(e);if(!Array.isArray(l))return{};for(let a of l){if(!a||typeof a!="object"||typeof a.id!="string"||typeof a.name!="string"||typeof a.description!="string"||typeof a.hash!="string"||!a.hash||typeof a.requestToken!="string"||!a.requestToken||o.has(a.id))return{};o.set(a.id,a)}}catch{return{}}let r={};for(let l of wi(t)){let a=o.get(l.id),d=n.find(f=>f.id===l.id);!a||!d||a.name!==d.name||a.description!==d.description||a.hash!==d.contentHash||Object.defineProperty(r,l.id,{value:{hash:a.hash,requestToken:a.requestToken,nameZh:l.nameZh,descriptionZh:l.descriptionZh,updatedAt:Date.now()},enumerable:!0,configurable:!0})}return r},wi=e=>{let t=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"").trim(),n=t.indexOf("{"),o=t.lastIndexOf("}");if(n<0||o<=n)return[];t=t.slice(n,o+1);let r;try{r=JSON.parse(t)}catch{return[]}let l=r&&typeof r=="object"?r:null,a=Array.isArray(r)?r:Array.isArray(l?.items)?l.items:[],d=[];for(let f of a){if(!f||typeof f!="object")continue;let _=f;typeof _.id!="string"||!_.id||_.id.length>128||typeof _.nameZh!="string"||!_.nameZh.trim()||typeof _.descriptionZh=="string"&&d.push({id:_.id,nameZh:_.nameZh.trim().slice(0,300),descriptionZh:_.descriptionZh.trim().slice(0,8e3)})}return d};function Wr(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",o=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;r.hasAttribute("data-oc-scrolling")||r.setAttribute("data-oc-scrolling","");let l=n.get(r);l!==void 0&&clearTimeout(l),n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var jr=`:root {
  --sk-bg: var(--surface-background, var(--oc-bg, transparent));
  --sk-fg: var(--oc-fg);
  --sk-muted: var(--oc-muted);
  --sk-border: var(--oc-border);
  --sk-primary: var(--oc-primary);
  --sk-primary-fg: var(--oc-primary-fg, #fff);
  --sk-warning: var(--oc-warning);
  --sk-error: var(--oc-error);
  --sk-success: var(--oc-success);
  --sk-info: var(--oc-info);
  --ext-bg: var(--sk-bg);
}

.sk {
  height: 100%;
  display: flex;
  flex-direction: column;
  color: var(--sk-fg);
  font-size: 13px;
  line-height: 1.5;
}
.sk-header {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px 10px;
  border-bottom: 1px solid var(--sk-border);
}
.sk-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}
.sk-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}
.sk-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-summary {
  margin: 0;
  color: var(--sk-fg);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-summary-secondary {
  margin-top: -4px;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-body {
  min-height: 0;
  flex: 1;
  overflow: auto;
  padding: 12px 16px 24px;
  scrollbar-gutter: stable;
}
.sk-notice-root:empty {
  display: none;
}
.sk-notice {
  margin: 0 0 12px;
  padding: 10px 12px;
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-info) 7%, var(--sk-bg));
  color: var(--oc-info-text);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-notice[data-tone="success"] {
  background: color-mix(in srgb, var(--sk-success) 7%, var(--sk-bg));
  color: var(--oc-success-text);
}
.sk-notice[data-tone="warning"] {
  background: color-mix(in srgb, var(--sk-warning) 8%, var(--sk-bg));
  color: var(--oc-warning-text);
}
.sk-notice[data-tone="error"] {
  background: color-mix(in srgb, var(--sk-error) 7%, var(--sk-bg));
  color: var(--oc-error-text);
}
.sk-notice-actions,
.sk-conflict-actions,
.sk-mini-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-notice-actions {
  margin-top: 8px;
}
.sk-inline-button {
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: transparent;
  color: var(--sk-fg);
  padding: 3px 8px;
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
}
.sk-inline-button:hover:not(:disabled) {
  background: color-mix(in srgb, var(--sk-fg) 6%, transparent);
}
.sk-inline-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sk-inline-primary {
  background: var(--sk-primary);
  border-color: var(--sk-primary);
  color: var(--sk-primary-fg);
}
.sk-inline-primary:hover:not(:disabled) {
  background: var(--sk-primary);
  filter: brightness(1.05);
}
.sk-conflicts {
  margin: 0 0 12px;
  padding: 12px;
  border: 1px solid color-mix(in srgb, var(--sk-warning) 35%, var(--sk-border));
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-warning) 5%, transparent);
}
.sk-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
}
.sk-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}
.sk-section-count {
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-conflict-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.sk-conflict-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding-left: 10px;
  border-left: 2px solid var(--sk-border);
}
.sk-conflict-item[data-tone="error"] {
  border-left-color: var(--sk-error);
}
.sk-conflict-item[data-tone="warning"] {
  border-left-color: var(--sk-warning);
}
.sk-conflict-copy {
  min-width: 0;
  flex: 1 1 260px;
}
.sk-conflict-copy strong {
  display: block;
  font-size: 12px;
  font-weight: 600;
}
.sk-conflict-message {
  margin: 2px 0 0;
  color: var(--sk-muted);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-path {
  display: flex;
  gap: 4px;
  margin: 4px 0 0;
  min-width: 0;
  font-size: 10px;
  line-height: 1.5;
  color: var(--sk-muted);
  overflow-wrap: anywhere;
}
.sk-path-label {
  flex: none;
}
.sk-path code {
  min-width: 0;
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  overflow-wrap: anywhere;
}
.sk-warning-details {
  margin-top: 8px;
}
.sk-warning-details summary {
  cursor: pointer;
  color: var(--sk-muted);
  font-size: 11px;
}

.sk-translation-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin-top: 2px;
}
.sk-translation-controls {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}
.sk-translation-tabs .oc-sdk-tabs {
  min-width: 0;
}
.sk-translation-progress {
  flex: 1 1 160px;
  min-width: 140px;
}
.sk-translation-progress:empty {
  display: none;
}
.sk-translation-status {
  color: var(--sk-muted);
  font-size: 11px;
  line-height: 1.5;
}
.sk-groups {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
}
.sk-groups-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 2px 0 6px;
}
.sk-groups-edit {
  flex: none;
  align-self: flex-start;
  border-color: var(--sk-border);
  white-space: nowrap;
}
.sk-groups-edit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sk-group-select {
  display: none;
  flex: 1;
  min-width: 0;
}
.sk-groups-note:empty {
  display: none;
}
.sk-groups-note .sk-notice {
  margin-bottom: 8px;
}
.sk-chip {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--sk-muted);
  padding: 2px 7px;
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
}
.sk-chip:hover {
  color: var(--sk-fg);
}
.sk-chip[aria-pressed="true"] {
  color: var(--sk-fg);
  border-color: var(--sk-border);
  background: color-mix(in srgb, var(--sk-fg) 5%, transparent);
}
.sk-groupbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding: 7px 0;
  border-top: 1px solid var(--sk-border);
  border-bottom: 1px solid var(--sk-border);
  margin-bottom: 8px;
}.sk-groupbar-text {
  min-width: 0;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.sk-groupbar-text strong {
  font-size: 13px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.sk-group-state {
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-group-warning {
  flex-basis: 100%;
  margin: 0;
  color: var(--oc-warning-text);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-groupbar-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-group-editor-root:empty {
  display: none;
}
.sk-group-editor {
  margin: 2px 0 10px;
  padding: 10px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-fg) 3%, transparent);
}
.sk-group-editor .sk-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.sk-group-editor .sk-section-title {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
}
.sk-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin: 0 0 8px;
}
.sk-field-label {
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-input {
  width: 100%;
  min-height: 28px;
  padding: 3px 7px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: var(--sk-bg);
  color: var(--sk-fg);
  font: inherit;
  font-size: 12px;
}
.sk-input:disabled {
  opacity: 0.55;
}
.sk-members {
  min-width: 0;
  margin: 0 0 8px;
  padding: 6px 8px 8px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
}
.sk-members legend {
  padding: 0 4px;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-members-tools {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}
.sk-member-filter {
  flex: 1 1 140px;
  min-width: 0;
  min-height: 26px;
  padding: 2px 7px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: var(--sk-bg);
  color: var(--sk-fg);
  font: inherit;
  font-size: 11px;
}
.sk-member-filter::placeholder {
  color: var(--sk-muted);
}
.sk-member-list {
  display: grid;
  gap: 1px;
  max-height: 196px;
  overflow: auto;
}
.sk-member-empty {
  margin: 6px 0;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-order-box {
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px dashed var(--sk-border);
}
.sk-order-box:empty {
  display: none;
}
.sk-order-title {
  margin: 0 0 5px;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-order-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 4px;
  max-height: 160px;
  overflow: auto;
}
.sk-order-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 3px 6px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: var(--sk-bg);
}
.sk-order-label {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
}
.sk-order-name {
  min-width: 0;
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sk-order-actions {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.sk-order-btn {
  border: 1px solid var(--sk-border);
  border-radius: 5px;
  background: transparent;
  color: var(--sk-muted);
  min-width: 22px;
  height: 20px;
  padding: 0 4px;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
}
.sk-order-btn:hover:not(:disabled) {
  color: var(--sk-fg);
  background: color-mix(in srgb, var(--sk-fg) 6%, transparent);
}
.sk-order-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.sk-check {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
  padding: 2px 0;
  cursor: pointer;
}
.sk-check input {
  flex: none;
  margin: 3px 0 0;
  accent-color: var(--sk-primary);
}
.sk-check-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.sk-check-name {
  font-size: 12px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.sk-check-id {
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.sk-missing {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
}
.sk-missing-label {
  color: var(--oc-warning-text);
  font-size: 11px;
}
.sk-missing-chip {
  border: 1px dashed var(--sk-border);
  border-radius: 999px;
  background: transparent;
  color: var(--oc-warning-text);
  padding: 1px 6px;
  font-size: 10px;
  line-height: 1.5;
  cursor: pointer;
}
.sk-missing-chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.sk-editor-error {
  margin: 0 0 8px;
  color: var(--oc-error-text);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-editor-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-editor-confirm {
  margin-top: 8px;
  padding: 8px;
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-warning) 8%, transparent);
}
.sk-editor-confirm p {
  margin: 0 0 6px;
  color: var(--oc-warning-text);
  font-size: 11px;
  line-height: 1.5;
}
.sk-editor-hint {
  margin: 8px 0 0;
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1.5;
}
.sk-step {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 1px solid var(--sk-border);
  border-radius: 50%;
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1;
}
.sk-original-name {
  color: var(--sk-muted);
  font-size: 10px;
  overflow-wrap: anywhere;
}
.sk-chip:focus-visible,
.sk-input:focus-visible,
.sk-member-filter:focus-visible,
.sk-order-btn:focus-visible,
.sk-desc-toggle:focus-visible,
.sk-missing-chip:focus-visible {
  outline: 2px solid var(--oc-focus);
  outline-offset: 2px;
}

.sk-toolbar {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0 0 6px;
}
.sk-search-slot {
  flex: 0 0 auto;
  min-width: 0;
}
.sk-toolbar-selects {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.sk-filter-slot,
.sk-sort-slot {
  min-width: 0;
}
.sk-filter-slot .oc-sdk-select,
.sk-sort-slot .oc-sdk-select {
  gap: 0;
}
.sk-filter-slot .oc-sdk-trigger,
.sk-sort-slot .oc-sdk-trigger {
  width: 100%;
  height: 30px;
  font-size: 11px;
}
.sk-list {
  display: block;
}
.sk-skill {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding: 13px 0;
  border-bottom: 1px solid var(--sk-border);
}
.sk-skill-main {
  min-width: 0;
}
.sk-skill-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-badge {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 1px 6px;
  border: 1px solid var(--sk-border);
  border-radius: 999px;
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1.6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sk-badge[data-tone="success"] {
  border-color: color-mix(in srgb, var(--sk-success) 30%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-success) 8%, transparent);
  color: var(--oc-success-text);
}
.sk-badge[data-tone="warning"] {
  border-color: color-mix(in srgb, var(--sk-warning) 35%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-warning) 8%, transparent);
  color: var(--oc-warning-text);
}
.sk-badge[data-tone="error"] {
  border-color: color-mix(in srgb, var(--sk-error) 35%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-error) 8%, transparent);
  color: var(--oc-error-text);
}
.sk-badge[data-tone="info"] {
  border-color: color-mix(in srgb, var(--sk-info) 30%, var(--sk-border));
  color: var(--oc-info-text);
}
.sk-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-top: 4px;
}
.sk-id {
  color: var(--sk-muted);
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  overflow-wrap: anywhere;
}
.sk-token {
  color: var(--sk-muted);
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sk-desc {
  margin: 6px 0 0;
  color: var(--sk-muted);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.sk-desc.is-expanded {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
  white-space: pre-wrap;
}
.sk-desc-toggle {
  margin-top: 3px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--sk-muted);
  font: inherit;
  font-size: 11px;
  line-height: 1.4;
  cursor: pointer;
}
.sk-desc-toggle:hover {
  color: var(--sk-fg);
  text-decoration: underline;
}
.sk-warn {
  margin: 6px 0 0;
  color: var(--oc-warning-text);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-skill-action {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.sk-action-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sk-menu-slot .oc-sdk-btn {
  min-width: 24px;
  padding-inline: 5px;
}
.sk-action-note {
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1.4;
  white-space: nowrap;
}
.sk-switch {
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--sk-border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--sk-fg) 8%, transparent);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.sk-switch .sk-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--sk-muted);
  transition: transform 0.15s ease, background 0.15s ease;
}
.sk-switch[aria-checked="true"] {
  background: var(--sk-primary);
  border-color: var(--sk-primary);
}
.sk-switch[aria-checked="true"] .sk-thumb {
  transform: translateX(14px);
  background: var(--sk-primary-fg);
}
.sk-switch:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sk-empty {
  padding: 28px 2px;
}
.sk-empty h2 {
  margin: 0 0 5px;
  font-size: 13px;
  font-weight: 600;
}
.sk-empty p {
  margin: 0;
  max-width: 42em;
  color: var(--sk-muted);
  font-size: 12px;
}
.sk-empty-actions {
  margin-top: 10px;
}
.sk-footer {
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid var(--sk-border);
  color: var(--sk-muted);
  font-size: 11px;
  line-height: 1.6;
}
.sk-footer p {
  margin: 0 0 4px;
}
.sk-footer p:last-child {
  margin-bottom: 0;
}
.sk-inline-button:focus-visible,
.sk-switch:focus-visible {
  outline: 2px solid var(--oc-focus);
  outline-offset: 2px;
}

/* Default compact layout for narrow panels; progressively enhance via @media and @container */
.sk-groups {
  display: none;
}
.sk-group-select {
  display: block;
}
.sk-group-select .oc-sdk-select {
  gap: 0;
}
.sk-group-select .oc-sdk-trigger {
  width: 100%;
  height: 28px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: transparent;
  color: var(--sk-fg);
  font-size: 12px;
}

@media (min-width: 400px) {
  .sk-skill {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px 16px;
  }
  .sk-skill-action {
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    min-width: 82px;
  }
  .sk-groups {
    display: flex;
  }
  .sk-group-select {
    display: none;
  }
}

@media (min-width: 520px) {
  .sk-toolbar {
    flex-direction: row;
    align-items: center;
  }
  .sk-toolbar-selects {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }
  .sk-filter-slot .oc-sdk-trigger,
  .sk-sort-slot .oc-sdk-trigger {
    width: auto;
    min-width: 116px;
  }
}

@supports (container-type: inline-size) {
  @media (min-width: 400px) {
    .sk-skill {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .sk-skill-action {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      min-width: 0;
    }
    .sk-groups {
      display: none;
    }
    .sk-group-select {
      display: block;
    }
  }
  @media (min-width: 520px) {
    .sk-toolbar {
      flex-direction: column;
      align-items: stretch;
    }
    .sk-toolbar-selects {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .sk-filter-slot .oc-sdk-trigger,
    .sk-sort-slot .oc-sdk-trigger {
      width: 100%;
    }
  }

  @container (min-width: 390px) {
    .sk-skill {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px 16px;
    }
    .sk-skill-action {
      flex-direction: column;
      align-items: flex-end;
      justify-content: center;
      min-width: 82px;
    }
    .sk-groups {
      display: flex;
    }
    .sk-group-select {
      display: none;
    }
  }

  @container (min-width: 500px) {
    .sk-toolbar {
      flex-direction: row;
      align-items: center;
    }
    .sk-toolbar-selects {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
    }
    .sk-filter-slot .oc-sdk-trigger,
    .sk-sort-slot .oc-sdk-trigger {
      width: auto;
      min-width: 116px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .sk-switch,
  .sk-switch .sk-thumb {
    transition: none;
  }
}
`;var qr=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
:root {
  --ext-bg: var(--surface-background, var(--oc-bg, transparent));
  --ext-space-1: 4px;
  --ext-space-2: 8px;
  --ext-space-3: 12px;
  --ext-space-4: 16px;
  --ext-space-6: 24px;
  --ext-text-small: 11px;
  --ext-text-body: 13px;
  --ext-text-title: 14px;
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
}
* {
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
html, body { margin: 0; height: 100%; background: var(--ext-bg); }
body { overflow: hidden; }
#root { height: 100%; }
[hidden] { display: none !important; }
button, input, textarea, select { font: inherit; }
.ext {
  color: var(--oc-fg);
  font-family: var(--oc-font);
  font-size: var(--ext-text-body);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.ext-container { container-type: inline-size; }
.ext :where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--oc-focus, CanvasText);
  outline-offset: 2px;
}
.ext button:not(:disabled) {
  transition: background-color 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out, opacity 140ms ease-out, scale 120ms ease-out;
}
.ext button:not(:disabled):active { scale: 0.985; }
.ext-actions { display: flex; align-items: center; flex-wrap: wrap; gap: var(--ext-space-2); }
.ext-muted { color: var(--oc-muted); font-size: var(--ext-text-small); }
.ext-notice {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--oc-radius, 6px);
  border: 1px solid color-mix(in srgb, var(--oc-info) 20%, transparent);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  background: color-mix(in srgb, var(--oc-info) 7%, var(--ext-bg));
  color: var(--oc-info-text);
}
.ext-notice[data-tone="success"] {
  border-color: color-mix(in srgb, var(--oc-success) 22%, transparent);
  background: color-mix(in srgb, var(--oc-success) 7%, var(--ext-bg));
  color: var(--oc-success-text);
}
.ext-notice[data-tone="warning"] {
  border-color: color-mix(in srgb, var(--oc-warning) 24%, transparent);
  background: color-mix(in srgb, var(--oc-warning) 8%, var(--ext-bg));
  color: var(--oc-warning-text);
}
.ext-notice[data-tone="error"] {
  border-color: color-mix(in srgb, var(--oc-error) 22%, transparent);
  background: color-mix(in srgb, var(--oc-error) 7%, var(--ext-bg));
  color: var(--oc-error-text);
}
.ext .oc-sdk-btn[data-size="sm"], .ext .oc-sdk-tab { font-size: 12px; }
.ext .oc-sdk-field-note { font-size: var(--ext-text-small); }
@media (prefers-reduced-motion: reduce) {
  .ext *, .ext *::before, .ext *::after { animation: none !important; transition: none !important; }
  .ext button:not(:disabled):active { scale: none; }
}
`;var Jr=()=>typeof navigator<"u"&&navigator.language?navigator.language:"en",Yr=e=>(e??"").toLowerCase().startsWith("zh")?"zh":"en",Ui=(e,t)=>t?e.replace(/\{(\w+)\}/g,(n,o)=>Object.prototype.hasOwnProperty.call(t,o)?String(t[o]):n):e;var Qr=(e,t=Jr())=>{let n=t||"en",o=Yr(n);return{t:(l,a)=>Ui(o==="zh"?l:e[l]??l,a),get language(){return o},get locale(){return n},setLocale(l){let a=l||Jr(),d=Yr(a);return n=a,d===o?!1:(o=d,!0)}}},no=e=>{document.documentElement.lang=e.language==="zh"?"zh-CN":"en"};var Zr={\u6280\u80FD\u5F00\u5173:"Skills",\u91CD\u65B0\u626B\u63CF:"Rescan",\u5168\u90E8\u542F\u7528:"Enable all",\u5168\u90E8\u5173\u95ED:"Disable all",\u6280\u80FD\u8BF4\u660E\u8BED\u8A00:"Skill description language",\u7FFB\u8BD1:"Translate",\u4E2D\u6587\u8BD1\u6587:"Chinese",\u7FFB\u8BD1\u672A\u8BD1\u9879:"Translate missing",\u8865\u5145\u7FFB\u8BD1:"Translate missing",\u539F\u6587:"Original",\u7F16\u8F91\u5206\u7EC4:"Edit groups",\u5173\u95ED\u7F16\u8F91:"Close editor","\u641C\u7D22\u540D\u79F0\u6216 ID":"Search name or ID","\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09":"Search name, description, or ID (press / to focus)",\u641C\u7D22\u6280\u80FD:"Search skills",\u72B6\u6001\u7B5B\u9009:"Filter by status",\u5168\u90E8\u72B6\u6001:"All states",\u5DF2\u542F\u7528:"Enabled",\u5DF2\u5173\u95ED:"Disabled",\u51B2\u7A81\u4E0E\u63D0\u793A:"Needs attention",\u6392\u5E8F\u65B9\u5F0F:"Sort order",\u9ED8\u8BA4\u987A\u5E8F:"Default order","Token \u964D\u5E8F":"Tokens (high to low)",\u91CD\u7F6E\u7B5B\u9009:"Reset filters","\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u6216\u8C03\u6574\u72B6\u6001\u7B5B\u9009\u6761\u4EF6\u3002":"Try another search term or change the status filter.","~{tokens} tok":"~{tokens} tok",\u5C55\u5F00\u8BF4\u660E:"Show more",\u6536\u8D77\u8BF4\u660E:"Show less",\u66F4\u591A\u64CD\u4F5C:"More actions",\u590D\u5236\u5165\u53E3\u8DEF\u5F84:"Copy entry path","\u590D\u5236\u6280\u80FD ID":"Copy skill ID",\u5355\u72EC\u91CD\u8BD1\u6B64\u9879:"Retranslate this skill","\u5DF2\u590D\u5236\u5165\u53E3\u8DEF\u5F84\u3002":"Copied entry path.","\u5DF2\u590D\u5236\u6280\u80FD ID\u3002":"Copied skill ID.","\u6B63\u5728\u91CD\u8BD1\u300C{name}\u300D\u2026":'Retranslating "{name}"\u2026',"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u4E2D\u6587\u8BD1\u6587\u3002":'Updated Chinese translation for "{name}".',"\u672A\u80FD\u89E3\u6790\u300C{name}\u300D\u7684\u7FFB\u8BD1\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5\u3002":'Could not parse translation for "{name}". Try again.',"\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID":"Filter member name or ID",\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458:"No matching members","\u5DF2\u9009\u6B65\u9AA4\u987A\u5E8F\uFF08{count}\uFF09":"Step order ({count})","\u4E0A\u79FB\u300C{name}\u300D":'Move "{name}" up',"\u4E0B\u79FB\u300C{name}\u300D":'Move "{name}" down',"\u79FB\u9664\u300C{name}\u300D":'Remove "{name}"',"\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002":"Manages ~/.config/opencode/skills. Disabling renames a skill entry to .disabled; OpenCode no longer loads it and the model cannot see it.","\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002":"Shows only file skills in this directory. Enable all before disabling or uninstalling the extension; rescan after skills change.",\u5168\u90E8:"All",\u5206\u7EC4\u7B5B\u9009:"Filter by group",\u51B2\u7A81:"Conflict",\u6DF7\u5408:"Mixed",\u5173\u95ED:"Disabled",\u5F00\u542F:"Enabled",\u5165\u53E3\u548C\u505C\u7528\u6587\u4EF6\u540C\u65F6\u5B58\u5728:"Both entry and disabled file exist","\u540C ID \u591A\u4E2A\u5165\u53E3":"Multiple entries for one ID","frontmatter \u65E0\u6CD5\u89E3\u6790":"Frontmatter could not be parsed",\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A:"Entry file is empty",\u5165\u53E3\u65E0\u6CD5\u8BFB\u53D6:"Entry cannot be read",\u4EC5\u624B\u52A8\u8C03\u7528:"Manual invocation only","\u6CA1\u6709 description":"No description",\u542F\u7528\u5165\u53E3:"Active entry",\u505C\u7528\u5165\u53E3:"Disabled entry",\u5165\u53E3:"Entry",\u4FDD\u7559\u542F\u7528:"Keep enabled",\u4FDD\u7559\u5173\u95ED:"Keep disabled",\u51B2\u7A81\u68C0\u67E5:"Conflict check","{blocking} \u9879\u9700\u8981\u5904\u7406 \xB7 {warnings} \u9879\u63D0\u793A":"To resolve: {blocking} \xB7 Warnings: {warnings}","\u63D0\u793A\uFF08{count}\uFF09":"Warnings ({count})","\u4EC5\u542F\u7528\u300C{name}\u300D\uFF1A\u5C06\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002":'Enable only "{name}": other skills disabled: {count}.',\u786E\u8BA4:"Confirm",\u53D6\u6D88:"Cancel","\u5C06\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002":"Skills to enable: {count}.","\u5C06\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002":"Skills to disable: {count}.",\u786E\u8BA4\u542F\u7528:"Confirm enable",\u786E\u8BA4\u5173\u95ED:"Confirm disable","\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026":"Reading skills\u2026","\u5C1A\u672A\u8BFB\u53D6\u6280\u80FD\u3002":"Skills not read yet.","\u5173\u95ED\u5165\u53E3\u6587\u6863\u540E\uFF0COpenCode \u4E0D\u4F1A\u518D\u53D1\u73B0\u8BE5\u6280\u80FD\u3002":"After disabling an entry document, OpenCode no longer discovers that skill.","\u6A21\u578B\u53EF\u89C1 {advertised} / \u5171 {total} \u4E2A \xB7 \u7EA6 {tokens} tokens/\u6B65":"Model sees {advertised} of {total} \xB7 about {tokens} tokens/step","{count} \u4E2A\u5DF2\u5173\u95ED":"Disabled: {count}","{count} \u9879\u963B\u585E\u51B2\u7A81":"Blocking conflicts: {count}",\u65E0\u963B\u585E\u51B2\u7A81:"No blocking conflicts","{count} \u9879\u63D0\u793A":"Warnings: {count}",\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6:"Skill directory cannot be read","{parts}\u3002\u4F30\u7B97\u4E0D\u542B\u5185\u7F6E\u548C\u9879\u76EE\u6280\u80FD\u3002":"{parts}. Estimates exclude built-in and project skills.","\u7FFB\u8BD1 {done}/{total}\u2026":"Translating {done}/{total}\u2026","{translated}/{total} \u5DF2\u7FFB\u8BD1":"{translated}/{total} translated","\u70B9\u201C\u7FFB\u8BD1\u201D\u751F\u6210\u4E2D\u6587":'Click "Translate" to generate Chinese',"{count} \u4E2A\u6709\u4E2D\u6587":"Chinese available: {count}",\u65E0\u6280\u80FD:"No skills",\u6709\u51B2\u7A81:"Has conflicts",\u5168\u5F00:"All on",\u5168\u5173:"All off",\u90E8\u5206:"Partial","\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}":"Cannot read group configuration: {error}",\u91CD\u65B0\u8BFB\u53D6:"Reload","\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u70B9\u300C\u7F16\u8F91\u5206\u7EC4\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u91CC\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4\u3002":'No groups yet. Click "Edit groups" to create one, or import example groups in the editor.',"\u8BF7\u8F93\u5165\u5206\u7EC4\u540D\u79F0\u3002":"Enter a group name.","\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A\u5B57\u7B26\u3002":"Group names cannot exceed {count} characters.","\u5DF2\u7ECF\u6709\u540D\u4E3A\u300C{name}\u300D\u7684\u5206\u7EC4\u3002":'A group named "{name}" already exists.',"\u5206\u7EC4\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6210\u5458\u3002":"A group needs at least one member.","\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002":'Group "{name}" saved.',"\u5DF2\u5220\u9664\u5206\u7EC4\u3002":"Group deleted.","\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002":"Every example group name or ID already exists; nothing to import.","\u5DF2\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\u3002":"Example groups imported: {count}.",\u9009\u62E9\u5206\u7EC4:"Choose a group",\u65B0\u5EFA\u5206\u7EC4:"New group",\u540D\u79F0:"Name","\u4F8B\u5982\uFF1A\u65E5\u5E38\u5F00\u53D1":"e.g. Daily development","\u6210\u5458\uFF08{count}\uFF09":"Members ({count})",\u5168\u9009:"Select all",\u6E05\u7A7A:"Clear","\u76EE\u5F55\u4E2D\u7F3A\u5931\uFF1A":"Missing from the directory:",\u4ECE\u5206\u7EC4\u79FB\u9664\u8FD9\u4E2A\u7F3A\u5931\u6210\u5458:"Remove this missing member from the group",\u5220\u9664\u5206\u7EC4:"Delete group",\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4:"Import example groups",\u4FDD\u5B58\u66F4\u6539:"Save changes","\u5220\u9664\u5206\u7EC4\u300C{name}\u300D\uFF1F\u6280\u80FD\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002":'Delete group "{name}"? The skills themselves are not deleted.',\u672A\u547D\u540D:"Unnamed",\u786E\u8BA4\u5220\u9664:"Confirm delete","\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\uFF1F\u5DF2\u6709\u540C\u540D\u6216\u540C ID \u7684\u5206\u7EC4\u4F1A\u8DF3\u8FC7\uFF0C\u5F53\u524D\u5206\u7EC4\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002":"Import example groups: {count}? Groups with the same name or ID are skipped; the current group is not overwritten.",\u786E\u8BA4\u5BFC\u5165:"Confirm import","\u5206\u7EC4\u53EA\u5F71\u54CD\u9762\u677F\u7B5B\u9009\u548C\u6279\u91CF\u5F00\u5173\uFF0C\u4E0D\u6539\u53D8\u6280\u80FD\uFF1B\u6210\u5458\u987A\u5E8F\u51B3\u5B9A\u7EC4\u5185\u6B65\u9AA4\u53F7\uFF0C\u4FDD\u5B58\u540E\u5199\u5165 groups.json\u3002":"Groups only affect panel filtering and bulk toggles; they do not change skills. Member order sets step numbers and is saved to groups.json.","\u5168\u90E8 {count}":"All {count}","\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026":"Reading groups\u2026","\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u4FEE\u590D\u6587\u4EF6\u540E\u91CD\u65B0\u8BFB\u53D6":"Cannot read the group configuration. Repair the file and reload.",\u6280\u80FD\u5217\u8868\u5C1A\u672A\u8BFB\u53D6:"Skills not read yet","{count} \u4E2A \xB7 {state}":"{state} \xB7 {count}","\u7F3A\u5931\uFF1A{names}":"Missing: {names}",\u542F\u7528\u6574\u7EC4:"Enable group",\u5173\u95ED\u6574\u7EC4:"Disable group",\u4EC5\u542F\u7528\u672C\u7EC4:"Enable only this group","\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4":"The group has missing skills. Resolve them before enabling only this group.","\u5DF2\u542F\u7528\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002":'Skills enabled in "{name}": {count}.',"\u5DF2\u5173\u95ED\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002":'Skills disabled in "{name}": {count}.',"\u5DF2\u542F\u7528\u300C{name}\u300D":'Enabled "{name}"',"\u5DF2\u5173\u95ED\u300C{name}\u300D":'Disabled "{name}"',"\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u672A\u6267\u884C\u3002":"The group has missing skills; nothing was run.","\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D\uFF0C\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002":'Enabled only "{name}"; other skills disabled: {count}.',"\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D":'Enabled only "{name}"',\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6:"Directory cannot be read",\u5148\u5904\u7406\u51B2\u7A81:"Resolve conflicts first",\u5904\u7406\u51B2\u7A81:"Resolve conflict",\u90E8\u5206\u5165\u53E3\u5173\u95ED:"Some entries disabled",\u6A21\u578B\u53EF\u89C1:"Visible to the model",\u6A21\u578B\u4E0D\u53EF\u89C1:"Not visible to the model",\u5165\u53E3\u5DF2\u5173\u95ED:"Entry disabled","\u7B2C {step} \u6B65":"Step {step}","\u65E0 description\uFF0C\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002":"No description; the model will not select it automatically.",\u6CA1\u6709\u53D1\u73B0\u6280\u80FD:"No skills found",\u8FD9\u4E2A\u5206\u7EC4\u6CA1\u6709\u53EF\u7528\u6280\u80FD:"This group has no available skills",\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD:"No matching skills","\u68C0\u67E5 ~/.config/opencode/skills \u662F\u5426\u5B58\u5728\uFF0C\u6216\u91CD\u65B0\u626B\u63CF\u3002":"Check that ~/.config/opencode/skills exists, or rescan.","\u68C0\u67E5\u5206\u7EC4\u91CC\u7684\u6280\u80FD\u662F\u5426\u88AB\u79FB\u9664\u3002":"Check whether the skills in this group were removed.","\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u3002":"Try a different search term.","\u8BFB\u53D6\u4E2D\u2026":"Reading\u2026","\u5DF2\u542F\u7528 {name}\u3002":"Enabled {name}.","\u5DF2\u5173\u95ED {name}\uFF1BOpenCode \u4E0B\u4E00\u6B21\u626B\u63CF\u540E\u4E0D\u518D\u53D1\u73B0\u5B83\u3002":"Disabled {name}; OpenCode will no longer discover it after the next scan.","\u5DF2\u542F\u7528 {name}":"Enabled {name}","\u5DF2\u5173\u95ED {name}":"Disabled {name}","\u5DF2\u4FDD\u7559\u542F\u7528\u5165\u53E3{suffix}\u3002":"Kept the enabled entry{suffix}.","\u5DF2\u4FDD\u7559\u5173\u95ED\u5165\u53E3{suffix}\u3002":"Kept the disabled entry{suffix}.","\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}":"; the old disabled file was backed up to {path}",\u5165\u53E3\u51B2\u7A81\u5DF2\u5904\u7406:"Entry conflict resolved","\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002":"Skills enabled: {count}.","\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002":"Skills disabled: {count}.","\u4E2D\u6587\u8BF4\u660E\u5DF2\u662F\u6700\u65B0\u3002":"Chinese descriptions are up to date.","\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}":"Translation finished, but saving the cache failed: {error}","\u4E0A\u6B21\u672A\u5B8C\u6210\u7684\u7FFB\u8BD1\u5DF2\u8865\u5168\u3002":"The previous unfinished translation was completed.","\u7FFB\u8BD1\u5DF2\u8865\u5168\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}":"Translation was completed, but saving the cache failed: {error}","\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\uFF0C{failed} \u4E2A\u5931\u8D25\uFF1B\u53EF\u518D\u70B9\u201C\u7FFB\u8BD1\u201D\u91CD\u8BD5\u3002":'Translated: {done}; failed: {failed}. Click "Translate" to retry.',"\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\u3002":"Translated skills: {done}.","\u670D\u52A1\u8FD4\u56DE\u7684\u6280\u80FD\u76EE\u5F55\u4FE1\u606F\u4E0D\u6B63\u786E\u3002":"The service returned invalid skill directory information.","\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The service returned data in an unexpected format.","\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The translation cache format is invalid.","\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The service returned unrecognized data. Try again.","\u8BF7\u6C42\u5931\u8D25\uFF08{status}\uFF09":"Request failed ({status})","\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6269\u5C55\u4E2D\u5141\u8BB8\u201C\u6280\u80FD\u5F00\u5173\u201D\u8FD0\u884C\u672C\u5730\u670D\u52A1\u3002":'Allow "Skills" to run its local service in Settings \u2192 Extensions.',"\u672C\u5730\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u540E\u91CD\u8BD5\u3002":"The local service is not ready. Reload the extension and try again.","\u6280\u80FD\u5F00\u5173\u6269\u5C55\u5DF2\u505C\u7528\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u542F\u7528\u3002":"The Skills extension is disabled. Enable it in extension settings.","\u672C\u5730\u670D\u52A1\u54CD\u5E94\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The local service timed out. Try again.","\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u201C\u6A21\u578B\u8C03\u7528\u201D\u6743\u9650\uFF0C\u6216\u91CD\u65B0\u5B89\u88C5\u6269\u5C55\u3002":"Allow the model capability in extension settings, or reinstall the extension.","\u5F53\u524D\u5BBF\u4E3B\u6216\u6A21\u578B\u4E0D\u652F\u6301\u7FFB\u8BD1\u8BF7\u6C42\u3002":"The current host or model does not support translation requests.","\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6388\u6743\u3002":"Cannot connect to the local service. Check extension permissions.","\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The operation failed. Try again.","\u672C\u5730\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u7981\u7528\u518D\u542F\u7528\u201C\u6280\u80FD\u5F00\u5173\u201D\u3002":'The local service is too old. Disable and re-enable "Skills" in extension settings.',"\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}\uFF08{path}\uFF09":"Cannot read the skill directory: {error} ({path})",\u63D0\u4EA4\u5185\u5BB9\u8FC7\u5927:"The submitted content is too large.","\u8BF7\u6C42\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5":"The request was interrupted. Try again.","\u8BF7\u6C42\u5185\u5BB9\u5FC5\u987B\u662F\u6709\u6548\u7684 JSON \u5BF9\u8C61":"The request body must be a valid JSON object.","\u7F3A\u5C11 {key}":"Missing {key}.","{key} \u957F\u5EA6\u8D85\u51FA\u9650\u5236":"{key} exceeds the length limit.","{key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C":"{key} must be a boolean.","{key} \u5FC5\u987B\u662F\u6280\u80FD ID \u6570\u7EC4":"{key} must be an array of skill IDs.","{key} \u6761\u76EE\u8FC7\u591A":"Too many {key} entries.","keep \u5FC5\u987B\u662F enabled \u6216 disabled":"keep must be enabled or disabled.","\u672C\u5730\u670D\u52A1\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5":"The local service failed to process the request. Try again.","\u65E0\u6CD5\u8BFB\u53D6\u5206\u7EC4\u914D\u7F6E\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3002":"Could not read the group configuration. Check file permissions.","\u5206\u7EC4\u914D\u7F6E\u6587\u4EF6\u635F\u574F\uFF1B\u539F\u6587\u4EF6\u672A\u4FEE\u6539\uFF08~/.config/openchamber/skills-manager/groups.json\uFF09\u3002":"The group configuration is malformed; the original file was not changed (~/.config/openchamber/skills-manager/groups.json).","\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The group configuration format is invalid.","\u4FDD\u5B58\u5206\u7EC4\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u6743\u9650\u3002":"Could not save the group configuration. Check directory permissions.","\u5206\u7EC4\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF1B\u539F\u6587\u4EF6\u672A\u8986\u76D6\u3002":"The group configuration changed. Reload it; the original file was not overwritten.","\u5206\u7EC4\u914D\u7F6E\u7F3A\u5C11\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u3002":"The group configuration is missing its revision. Reload it.","\u6587\u4EF6\u5DF2\u5728\u5916\u90E8\u4FEE\u6539\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF1B\u539F\u6587\u4EF6\u672A\u8986\u76D6\u3002":"The file changed externally. Reload it; the original file was not overwritten.","\u6280\u80FD\u6839\u76EE\u5F55\u6216\u5176\u914D\u7F6E\u7236\u76EE\u5F55\u4E3A\u7B26\u53F7\u94FE\u63A5\uFF0C\u62D2\u7EDD\u626B\u63CF\u548C\u5199\u5165\u3002":"The skill root or a configuration parent is a symbolic link. Scanning and writes are blocked.","\u5165\u53E3\u662F\u7B26\u53F7\u94FE\u63A5\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\u3002":"The entry is a symbolic link managed by another directory.",\u5916\u90E8\u94FE\u63A5:"External link","\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09":"External link (read-only)","\u5916\u90E8\u94FE\u63A5\uFF1A{names}":"External links: {names}","\u5206\u7EC4\u91CC\u53EA\u6709\u5916\u90E8\u94FE\u63A5\u6280\u80FD\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002":"This group contains only external link skills, which cannot be toggled here.","\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002":"Skipped {count} external link skills.","\u6280\u80FD {id} \u662F\u5916\u90E8\u94FE\u63A5\u6761\u76EE\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002":"Skill {id} is an external link entry managed by another directory and cannot be toggled here.","\u6280\u80FD\u76EE\u5F55\u8D85\u8FC7\u626B\u63CF\u6DF1\u5EA6\u9650\u5236\uFF0C\u65E0\u6CD5\u786E\u8BA4\u5168\u90E8\u5165\u53E3\uFF1B\u5199\u64CD\u4F5C\u5DF2\u963B\u6B62\u3002":"The skill directory exceeds the scan depth limit. Writes are blocked because not all entries can be verified.","\u5165\u53E3\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u6216\u8D85\u8FC7 2 MB":"The entry is not a regular file or exceeds 2 MB","\u5165\u53E3\u8D85\u51FA\u6280\u80FD\u76EE\u5F55\u3002":"The entry is outside the skill directory.","\u6280\u80FD\u6839\u76EE\u5F55\u5DF2\u53D8\u5316\u3002":"The skill root changed.","\u5165\u53E3\u76EE\u5F55\u5DF2\u53D8\u5316\u3002":"The entry directory changed.","\u5165\u53E3\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u3002":"The entry is not a regular file.","\u8BFB\u53D6\u671F\u95F4\u5165\u53E3\u5DF2\u53D8\u5316\u3002":"The entry changed while it was being read.","\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"The entry changed. Rescan it.","\u5165\u53E3\u5728\u6539\u540D\u671F\u95F4\u53D8\u5316\u3002":"The entry changed during the move.","\u4E0D\u64CD\u4F5C\u7B26\u53F7\u94FE\u63A5\uFF1A{path}":"Symbolic links cannot be changed: {path}","\u5199\u5165\u540E\u72B6\u6001\u4E0D\u7B26\u5408\u9884\u671F\uFF0C\u53EF\u80FD\u5B58\u5728\u5916\u90E8\u4FEE\u6539\uFF1B\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{ids}":"The state after writing is unexpected, possibly due to external changes. Rescan: {ids}","\u7FFB\u8BD1\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The translation request format is invalid.","\u6280\u80FD\u6765\u6E90\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"The skill source changed. Rescan it.","\u8BD1\u6587\u7F3A\u5C11\u6709\u6548\u7684\u8BF7\u6C42\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u7FFB\u8BD1\u3002":"The translation has no valid request version. Translate it again.","\u7FFB\u8BD1\u8BF7\u6C42\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The translation request version changed. Try again.","\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002":"Translation input exceeds {max} characters and was not sent.",\u6743\u9650\u4E0D\u8DB3:"Permission denied",\u8DEF\u5F84\u4E0D\u5B58\u5728:"Path does not exist",\u4E0D\u662F\u76EE\u5F55:"Not a directory",\u662F\u76EE\u5F55:"Is a directory",\u6587\u4EF6\u7CFB\u7EDF\u9519\u8BEF:"File system error","\u5165\u53E3\u6587\u4EF6\u8D85\u8FC7 2 MB":"The entry file exceeds 2 MB","\u505C\u7528\u5165\u53E3\u8D85\u8FC7 2 MB":"The disabled entry exceeds 2 MB",\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\u6587\u4EF6:"Could not read the entry file","\u65E0\u6CD5\u8BFB\u53D6 {directory}\uFF1A{reason}":"Could not read {directory}: {reason}","\u540C\u4E00\u76EE\u5F55\u540C\u65F6\u5B58\u5728\u542F\u7528\u548C\u505C\u7528\u5165\u53E3\uFF0C\u9700\u8981\u5148\u9009\u62E9\u4FDD\u7559\u54EA\u4E00\u4E2A\u3002":"Both an enabled and a disabled entry exist in the same directory. Choose which one to keep first.","\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\uFF1A{reason}":"Could not read the entry: {reason}","frontmatter \u672A\u95ED\u5408\uFF0COpenCode \u53EF\u80FD\u8DF3\u8FC7\u6B64\u6280\u80FD\uFF1B\u5165\u53E3\u5F00\u5173\u4ECD\u53EF\u7528\u3002":"The frontmatter is not closed; OpenCode may skip this skill, but the entry switch still works.","\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A\uFF0COpenCode \u4E0D\u4F1A\u52A0\u8F7D\u5B83\u3002":"The entry file is empty; OpenCode will not load it.","\u65E0\uFF08\u5165\u53E3\u4E0D\u53EF\u52A0\u8F7D\uFF09":"None (entry cannot be loaded)","\u540C ID \u6709 {count} \u4E2A\u5165\u53E3\uFF1B\u751F\u6548\u5165\u53E3\uFF1A{winner}\u3002":"There are {count} entries with this ID; the effective entry is {winner}.","\u5165\u53E3\u5DF2\u542F\u7528\uFF0C\u4F46\u6807\u8BB0\u4E3A\u4EC5\u624B\u52A8\u8C03\u7528\uFF1B\u6A21\u578B\u770B\u4E0D\u5230\u5B83\u3002":"The entry is enabled but marked for manual invocation only; the model cannot see it.","\u5165\u53E3\u5DF2\u542F\u7528\uFF0C\u4F46\u6CA1\u6709 description\uFF1B\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002":"The entry is enabled but has no description; the model will not select it automatically.","\u76EE\u6807\u5165\u53E3\u5DF2\u5B58\u5728\uFF1A{path}":"The target entry already exists: {path}","\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{path}":"The entry changed. Rescan: {path}","\u68C0\u67E5\u5165\u53E3\u5931\u8D25\uFF1A{reason}":"Could not inspect the entry: {reason}","\u6539\u540D\u540E\u6821\u9A8C\u5931\u8D25\uFF1A{path}":"Verification failed after renaming: {path}","\u6539\u540D\u5931\u8D25\uFF1A{reason}":"Rename failed: {reason}","\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{reason}":"Could not read the skill directory: {reason}",\u672A\u77E5\u5165\u53E3:"Unknown entry","\u6CA1\u6709\u627E\u5230\u6280\u80FD {id}":"Skill {id} was not found.","\u6280\u80FD {id} \u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\u3002":"Skill {id} has unresolved entry conflicts.","\u65E0\u6CD5\u8BC6\u522B\u505C\u7528\u5165\u53E3\uFF1A{path}":"Could not identify the disabled entry: {path}","\u540C\u4E00\u4E2A\u6280\u80FD\u4E0D\u80FD\u540C\u65F6\u542F\u7528\u548C\u5173\u95ED\u3002":"A skill cannot be enabled and disabled at the same time.","\u4E00\u6B21\u5904\u7406\u7684\u6280\u80FD\u8FC7\u591A\u3002":"Too many skills in one operation.","\u8FD8\u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\uFF0C\u4E0D\u80FD\u6279\u91CF\u64CD\u4F5C\u3002":"Unresolved entry conflicts remain; bulk operations are blocked.","\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A\u5165\u53E3\u51B2\u7A81\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"This entry conflict was not found. Rescan.","\u65E0\u6CD5\u8BFB\u53D6\u7FFB\u8BD1\u7F13\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3002":"Could not read the translation cache. Check file permissions.","\u7FFB\u8BD1\u7F13\u5B58\u6587\u4EF6\u635F\u574F\uFF1B\u539F\u6587\u4EF6\u672A\u4FEE\u6539\u3002":"The translation cache is malformed; the original file was not changed.","\u7FFB\u8BD1\u7F13\u5B58\u6761\u76EE\u8FC7\u591A\u3002":"The translation cache has too many entries.","\u4FDD\u5B58\u7FFB\u8BD1\u7F13\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u6743\u9650\u3002":"Could not save the translation cache. Check directory permissions.",\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E:"The group configuration format is invalid.",\u5206\u7EC4\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301:"The group configuration version is not supported.",\u5206\u7EC4\u5217\u8868\u683C\u5F0F\u4E0D\u6B63\u786E:"The group list format is invalid.","\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A":"At most {count} groups are allowed.","\u7B2C {index} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E":"Group {index} has an invalid format.","\u7B2C {index} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548":"Group {index} has an invalid ID.","\u5206\u7EC4 ID \u91CD\u590D\uFF1A{id}":"Duplicate group ID: {id}","\u7B2C {index} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-{max} \u4E2A\u5B57\u7B26":"Group {index} names must be 1\u2013{max} characters.","\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A{name}":"Duplicate group name: {name}","\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E":'The members of group "{name}" have an invalid format.',"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A":'Group "{name}" cannot have more than {count} members.',"\u5206\u7EC4\u300C{name}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID":'Group "{name}" contains an invalid skill ID.'},Ze=Qr(Zr),{t:Ni}=Ze,Li=[{pattern:/^不操作符号链接：(.+)$/,template:"\u4E0D\u64CD\u4F5C\u7B26\u53F7\u94FE\u63A5\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^写入后状态不符合预期，可能存在外部修改；请重新扫描：(.+)$/,template:"\u5199\u5165\u540E\u72B6\u6001\u4E0D\u7B26\u5408\u9884\u671F\uFF0C\u53EF\u80FD\u5B58\u5728\u5916\u90E8\u4FEE\u6539\uFF1B\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{ids}",values:e=>({ids:e[1]})},{pattern:/^翻译输入超过 (\d+) 字符，未发送。$/,template:"\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002",values:e=>({max:e[1]})},{pattern:/^缺少 (.+)$/,template:"\u7F3A\u5C11 {key}",values:e=>({key:e[1]})},{pattern:/^(.+) 长度超出限制$/,template:"{key} \u957F\u5EA6\u8D85\u51FA\u9650\u5236",values:e=>({key:e[1]})},{pattern:/^(.+) 必须是布尔值$/,template:"{key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C",values:e=>({key:e[1]})},{pattern:/^(.+) 必须是技能 ID 数组$/,template:"{key} \u5FC5\u987B\u662F\u6280\u80FD ID \u6570\u7EC4",values:e=>({key:e[1]})},{pattern:/^(.+) 条目过多$/,template:"{key} \u6761\u76EE\u8FC7\u591A",values:e=>({key:e[1]})},{pattern:/^无法读取 (.+)：(.+)$/,template:"\u65E0\u6CD5\u8BFB\u53D6 {directory}\uFF1A{reason}",values:e=>({directory:e[1],reason:e[2]})},{pattern:/^无法读取入口：(.+)$/,template:"\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^同 ID 有 (\d+) 个入口；生效入口：(.+)。$/,template:"\u540C ID \u6709 {count} \u4E2A\u5165\u53E3\uFF1B\u751F\u6548\u5165\u53E3\uFF1A{winner}\u3002",values:e=>({count:e[1],winner:e[2]})},{pattern:/^目标入口已存在：(.+)$/,template:"\u76EE\u6807\u5165\u53E3\u5DF2\u5B58\u5728\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^入口已变化，请重新扫描：(.+)$/,template:"\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^检查入口失败：(.+)$/,template:"\u68C0\u67E5\u5165\u53E3\u5931\u8D25\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^改名后校验失败：(.+)$/,template:"\u6539\u540D\u540E\u6821\u9A8C\u5931\u8D25\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^改名失败：(.+)$/,template:"\u6539\u540D\u5931\u8D25\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^技能目录无法读取：(.+)$/,template:"\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^没有找到技能 (.+)$/,template:"\u6CA1\u6709\u627E\u5230\u6280\u80FD {id}",values:e=>({id:e[1]})},{pattern:/^技能 (.+) 有未解决的入口冲突。$/,template:"\u6280\u80FD {id} \u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\u3002",values:e=>({id:e[1]})},{pattern:/^技能 (.+) 是外部链接条目，由其他目录管理，不能在这里开关。$/,template:"\u6280\u80FD {id} \u662F\u5916\u90E8\u94FE\u63A5\u6761\u76EE\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002",values:e=>({id:e[1]})},{pattern:/^无法识别停用入口：(.+)$/,template:"\u65E0\u6CD5\u8BC6\u522B\u505C\u7528\u5165\u53E3\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^分组不能超过 (\d+) 个$/,template:"\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A",values:e=>({count:e[1]})},{pattern:/^第 (\d+) 个分组格式不正确$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E",values:e=>({index:e[1]})},{pattern:/^第 (\d+) 个分组的 ID 无效$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548",values:e=>({index:e[1]})},{pattern:/^分组 ID 重复：(.+)$/,template:"\u5206\u7EC4 ID \u91CD\u590D\uFF1A{id}",values:e=>({id:e[1]})},{pattern:/^第 (\d+) 个分组名称需为 1-(\d+) 个字符$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-{max} \u4E2A\u5B57\u7B26",values:e=>({index:e[1],max:e[2]})},{pattern:/^分组名称重复：(.+)$/,template:"\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A{name}",values:e=>({name:e[1]})},{pattern:/^分组「(.+)」的成员格式不正确$/,template:"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E",values:e=>({name:e[1]})},{pattern:/^分组「(.+)」的成员不能超过 (\d+) 个$/,template:"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A",values:e=>({name:e[1],count:e[2]})},{pattern:/^分组「(.+)」含无效的技能 ID$/,template:"\u5206\u7EC4\u300C{name}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID",values:e=>({name:e[1]})}],$e=(e,t=Ni)=>{if(e==null||!/[\u4e00-\u9fff]/.test(e))return e??null;if(Object.prototype.hasOwnProperty.call(Zr,e))return t(e);for(let n of Li){let o=e.match(n.pattern);if(o){let r=n.values(o),l=Object.fromEntries(Object.entries(r).map(([a,d])=>[a,$e(d,t)??d]));return t(n.template,l)}}return e};var{t:s}=Ze,fe=Gn(),Es=document.querySelector("#root");if(!Es)throw new Error("Missing #root");Wr(document);var _s=document.createElement("style");_s.textContent=qr+jr;document.head.append(_s);var p=(e,t="",n)=>{let o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o},ve=class extends Error{code;conflicts;constructor(t,n,o){super(t),this.name="ServiceError",this.code=n,this.conflicts=o}},Pi=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",Di=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",Et=(e,t="")=>typeof e=="string"?e:t,es=e=>typeof e=="string"&&e.length>0?e:null,Qt=e=>e===!0,ms=e=>typeof e=="number"&&Number.isFinite(e)?e:0,ts=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],_o=e=>{if(!e||typeof e!="object")return null;let t=e;return!Di(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:Et(t.message,s("\u51B2\u7A81")),activePath:es(t.activePath),disabledPath:es(t.disabledPath),blocking:Qt(t.blocking)}},Gi=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!Pi(t.state)?null:{id:t.id,name:Et(t.name,t.id),description:Et(t.description),state:t.state,advertised:Qt(t.advertised),external:t.external===!0,autoInvokeOff:Qt(t.autoInvokeOff),activePaths:ts(t.activePaths),disabledPaths:ts(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(_o).filter(n=>n!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(n=>typeof n=="string"):[],estimatedTokens:ms(t.estimatedTokens),contentHash:Et(t.contentHash)}},Hi=e=>{if(!e||typeof e!="object")throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6280\u80FD\u76EE\u5F55\u4FE1\u606F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;return{path:Et(t.path),exists:Qt(t.exists),error:typeof t.error=="string"?t.error:null}},et=e=>{if(!e||typeof e!="object")throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;if(!Array.isArray(t.skills))throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let n=t.skills.map(Gi).filter(a=>a!==null),o=Array.isArray(t.conflicts)?t.conflicts.map(_o).filter(a=>a!==null):n.flatMap(a=>a.conflicts),r=o.filter(a=>a.blocking).length,l={total:n.length,advertised:n.filter(a=>a.advertised).length,disabled:n.filter(a=>a.state==="disabled").length,blockingConflicts:r,warnings:o.length-r,estimatedTokens:n.reduce((a,d)=>a+d.estimatedTokens,0)};return{skills:n,conflicts:o,summary:l,root:Hi(t.root),scannedAt:ms(t.scannedAt)}},$i=()=>({version:1,locale:"zh-CN",entries:{}}),mo=e=>{if(!e||typeof e!="object")throw new ve(s("\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;if(t.version!==1||t.locale!=="zh-CN"||!t.entries||typeof t.entries!="object"||Array.isArray(t.entries))throw new ve(s("\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let n={};for(let[r,l]of Object.entries(t.entries)){if(!l||typeof l!="object")continue;let a=l;typeof a.hash!="string"||typeof a.nameZh!="string"||typeof a.descriptionZh!="string"||typeof a.updatedAt!="number"||(n[r]={hash:a.hash,nameZh:a.nameZh.trim(),descriptionZh:a.descriptionZh.trim(),updatedAt:a.updatedAt,...typeof a.requestToken=="string"?{requestToken:a.requestToken}:{}})}let o={};if(t.requests&&typeof t.requests=="object")for(let[r,l]of Object.entries(t.requests))l&&typeof l=="object"&&typeof l.hash=="string"&&typeof l.token=="string"&&(o[r]={hash:l.hash,token:l.token});return{version:1,locale:"zh-CN",entries:n,requests:o}},tn=e=>{try{let t=Br(e),n=e.revision;if(typeof n!="string")throw new Error("\u5206\u7EC4\u914D\u7F6E\u7F3A\u5C11\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u3002");return rn=n,t.groups}catch(t){throw new ve(t instanceof Error?$e(t.message)??t.message:s("\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[])}},ge=async(e,t,n)=>{let o=await fe.serviceRequest({method:e,path:t,...n===void 0?{}:{body:JSON.stringify(n)}}),r;try{r=JSON.parse(o.body)}catch{throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u3002"),"parse",[])}if(o.status>=400){let l=r&&typeof r=="object"?r:{},a=typeof l.error=="string"?$e(l.error)??l.error:s("\u8BF7\u6C42\u5931\u8D25\uFF08{status}\uFF09",{status:o.status}),d=typeof l.code=="string"?l.code:null,f=Array.isArray(l.conflicts)?l.conflicts.map(_o).filter(_=>_!==null):[];throw new ve(a,d,f)}return r},re=e=>e instanceof x?e.code==="NO_SERVICE"?s("\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6269\u5C55\u4E2D\u5141\u8BB8\u201C\u6280\u80FD\u5F00\u5173\u201D\u8FD0\u884C\u672C\u5730\u670D\u52A1\u3002"):e.code==="SERVICE_FAILED"?s("\u672C\u5730\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u540E\u91CD\u8BD5\u3002"):e.code==="DISABLED"?s("\u6280\u80FD\u5F00\u5173\u6269\u5C55\u5DF2\u505C\u7528\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u542F\u7528\u3002"):e.code==="HOST_TIMEOUT"?s("\u672C\u5730\u670D\u52A1\u54CD\u5E94\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002"):e.code==="NOT_GRANTED"?s("\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u201C\u6A21\u578B\u8C03\u7528\u201D\u6743\u9650\uFF0C\u6216\u91CD\u65B0\u5B89\u88C5\u6269\u5C55\u3002"):e.code==="UNSUPPORTED"?s("\u5F53\u524D\u5BBF\u4E3B\u6216\u6A21\u578B\u4E0D\u652F\u6301\u7FFB\u8BD1\u8BF7\u6C42\u3002"):s("\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6388\u6743\u3002"):e instanceof ve?$e(e.message)??e.message:$e(e instanceof Error?e.message:null)??s("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"),Vi=e=>e instanceof ve&&e.code==="not-found"?s("\u672C\u5730\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u7981\u7528\u518D\u542F\u7528\u201C\u6280\u80FD\u5F00\u5173\u201D\u3002"):re(e),xt=p("main","ext ext-container sk");xt.setAttribute("aria-label",s("\u6280\u80FD\u5F00\u5173"));var Ts=p("header","sk-header"),hs=p("div","sk-title-row"),Ss=p("h1","sk-title",s("\u6280\u80FD\u5F00\u5173")),nn=p("div","sk-actions"),Xi=Ue(nn,{label:s("\u91CD\u65B0\u626B\u63CF"),variant:"outline",size:"sm",onClick:()=>{Eo(!0),en()}}),gs=Ue(nn,{label:s("\u5168\u90E8\u542F\u7528"),variant:"outline",size:"sm",onClick:()=>Hs(!0)}),ks=Ue(nn,{label:s("\u5168\u90E8\u5173\u95ED"),variant:"outline",size:"sm",onClick:()=>Hs(!1)});hs.append(Ss,nn);var lo=p("p","sk-summary"),co=p("p","sk-summary sk-summary-secondary"),bs=p("div","sk-translation-row"),xs=p("div","sk-translation-controls"),on=p("div","sk-translation-tabs");on.setAttribute("aria-label",s("\u6280\u80FD\u8BF4\u660E\u8BED\u8A00"));var To=p("div");xs.append(on,To);var po=p("div","sk-translation-progress"),_t=p("span","sk-translation-status");_t.setAttribute("aria-live","polite");bs.append(xs,po,_t);Ts.append(hs,lo,co,bs);var As=p("div","sk-body"),xe=p("div","sk-notice-root");xe.setAttribute("aria-live","polite");var jt=p("div","sk-groups-note"),Os=p("div","sk-groups-row"),mt=p("div","sk-groups"),ho=p("div","sk-group-select"),Ce=p("button","sk-chip sk-groups-edit",s("\u7F16\u8F91\u5206\u7EC4"));Ce.type="button";Ce.setAttribute("aria-pressed","false");Ce.addEventListener("click",()=>{A?yo():ta()});Os.append(mt,ho,Ce);var at=p("div","sk-group-editor-root"),uo=p("div"),gt=p("div"),Rs=p("div","sk-toolbar"),So=p("div","sk-search-slot"),ys=p("div","sk-toolbar-selects"),go=p("div","sk-filter-slot"),ko=p("div","sk-sort-slot");ys.append(go,ko);Rs.append(So,ys);var Tt=p("div","sk-list");Tt.setAttribute("role","list");var vs=p("footer","sk-footer"),Is=p("p","",s("\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002")),ws=p("p","",s("\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002"));vs.append(Is,ws);As.append(xe,jt,Os,at,uo,gt,Rs,Tt,vs);xt.append(Ts,As);Es.append(xt);var m=null,lt=$i(),Le="original",ct=!1,ye=!1,Ve={done:0,total:0},it=null,Q=null,ht=[],he=!1,je=null,y=null,S=null,Se=null,ce=null,ne=null,F=[],rn="missing",Ie=null,Xe=!0,A=null,ae=null,Be=!1,Fe=!1,St="",kt="",dt="all",bt="default",Wt=new Set,ns,os=!1,bo=()=>[{id:"all",label:s("\u5168\u90E8\u72B6\u6001")},{id:"enabled",label:s("\u5DF2\u542F\u7528")},{id:"disabled",label:s("\u5DF2\u5173\u95ED")},{id:"attention",label:s("\u51B2\u7A81\u4E0E\u63D0\u793A")}],xo=()=>[{id:"default",label:s("\u9ED8\u8BA4\u987A\u5E8F")},{id:"tokens",label:s("Token \u964D\u5E8F")}],Bi=Jn(on,{items:[{id:"original",label:s("\u539F\u6587")},{id:"translated",label:s("\u4E2D\u6587\u8BD1\u6587")}],activeId:"original",trackBackground:!0,onChange:e=>{ct=!0,Le=e==="translated"?"translated":"original",h(),Le==="translated"&&Gs()}}),Fi=Ue(To,{label:s("\u8865\u5145\u7FFB\u8BD1"),variant:"outline",size:"sm",onClick:()=>{ct=!0,Le="translated",h(),Gs()}}),Cs=qn(So,{value:"",placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09"),onChange:e=>{kt=e,At()}}),Ms=()=>So.querySelector("input"),Ao=()=>{let e=Ms();e&&e.setAttribute("aria-label",s("\u641C\u7D22\u6280\u80FD"))};Ao();var Oo=ft(go,{value:"all",options:bo(),onChange:e=>{dt=e==="enabled"||e==="disabled"||e==="attention"?e:"all",Oo.update({value:dt}),At()}}),qt=go.querySelector(".oc-sdk-trigger");qt&&(qt.setAttribute("aria-label",s("\u72B6\u6001\u7B5B\u9009")),qt.removeAttribute("aria-labelledby"));var Ro=ft(ko,{value:"default",options:xo(),onChange:e=>{bt=e==="tokens"?"tokens":"default",Ro.update({value:bt}),At()}}),Jt=ko.querySelector(".oc-sdk-trigger");Jt&&(Jt.setAttribute("aria-label",s("\u6392\u5E8F\u65B9\u5F0F")),Jt.removeAttribute("aria-labelledby"));var Ki=ft(ho,{value:"all",options:[{id:"all",label:s("\u5168\u90E8")}],onChange:e=>{ne=e==="all"?null:e,h()}}),Yt=ho.querySelector(".oc-sdk-trigger");Yt&&(Yt.setAttribute("aria-label",s("\u5206\u7EC4\u7B5B\u9009")),Yt.removeAttribute("aria-labelledby"));document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let n=Ms();n&&(e.preventDefault(),n.focus(),n.select());return}if(e.key==="Escape"){if(ce||Se!==null){e.preventDefault(),ce=null,Se=null,h();return}A&&!S&&(e.preventDefault(),Be||Fe?(Be=!1,Fe=!1,h()):yo())}}});var Ke=()=>!!m?.root.error,zi=e=>e.state==="conflict"?"error":e.state==="mixed"?"warning":e.state==="disabled"?"info":e.advertised?"success":"warning",Wi=e=>e.state==="conflict"?s("\u51B2\u7A81"):e.state==="mixed"?s("\u6DF7\u5408"):e.state==="disabled"?s("\u5173\u95ED"):s("\u5F00\u542F"),rs=(e,t="neutral")=>{let n=p("span","sk-badge",e);return n.dataset.tone=t,n},ji=e=>{switch(e){case"both":return s("\u5165\u53E3\u548C\u505C\u7528\u6587\u4EF6\u540C\u65F6\u5B58\u5728");case"duplicate":return s("\u540C ID \u591A\u4E2A\u5165\u53E3");case"invalid":return s("frontmatter \u65E0\u6CD5\u89E3\u6790");case"empty":return s("\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A");case"read-error":return s("\u5165\u53E3\u65E0\u6CD5\u8BFB\u53D6");case"manual":return s("\u4EC5\u624B\u52A8\u8C03\u7528");case"no-description":return s("\u6CA1\u6709 description");default:return s("\u51B2\u7A81")}},oo=(e,t)=>{if(!t)return null;let n=p("p","sk-path");return n.append(p("span","sk-path-label",`${e}\uFF1A`),p("code","",t)),n},j=(e,t,n=!1,o=!1)=>{let r=p("button",n?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return r.type="button",r.disabled=!!S||o,r.addEventListener("click",t),r},ss=e=>{let t=p("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let n=p("div","sk-conflict-copy");if(n.append(p("strong","",ji(e.kind)),p("p","sk-conflict-message",$e(e.message)??e.message)),e.kind==="both"?(n.append(oo(s("\u542F\u7528\u5165\u53E3"),e.activePath)??p("span")),n.append(oo(s("\u505C\u7528\u5165\u53E3"),e.disabledPath)??p("span"))):(e.activePath??e.disabledPath)&&n.append(oo(s("\u5165\u53E3"),e.activePath??e.disabledPath)??p("span")),t.append(n),e.kind==="both"&&e.activePath){let o=p("div","sk-conflict-actions");o.append(j(s("\u4FDD\u7559\u542F\u7528"),()=>void us(e,"enabled"),!1,Ke()),j(s("\u4FDD\u7559\u5173\u95ED"),()=>void us(e,"disabled"),!1,Ke())),t.append(o)}return t},qi=()=>{if(gt.replaceChildren(),!m)return;let t=[...m.root.error?[{kind:"read-error",skillId:"",message:s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}\uFF08{path}\uFF09",{error:$e(m.root.error)??m.root.error,path:m.root.path}),activePath:null,disabledPath:null,blocking:!0}]:[],...m.conflicts],n=t.filter(a=>a.blocking),o=t.filter(a=>!a.blocking);if(n.length===0&&o.length===0)return;let r=p("section","sk-conflicts");r.setAttribute("aria-label",s("\u51B2\u7A81\u68C0\u67E5"));let l=p("div","sk-section-head");if(l.append(p("h2","sk-section-title",s("\u51B2\u7A81\u68C0\u67E5")),p("span","sk-section-count",s("{blocking} \u9879\u9700\u8981\u5904\u7406 \xB7 {warnings} \u9879\u63D0\u793A",{blocking:n.length,warnings:o.length}))),r.append(l),n.length>0){let a=p("ul","sk-conflict-list");for(let d of n)a.append(ss(d));r.append(a)}if(o.length>0){let a=p("details","sk-warning-details");a.append(p("summary","",s("\u63D0\u793A\uFF08{count}\uFF09",{count:o.length})));let d=p("ul","sk-conflict-list");for(let f of o)d.append(ss(f));a.append(d),r.append(a)}gt.append(r)},Us=()=>{if(xe.replaceChildren(),ce){let e=ce,t=new Set(e.skillIds),n=m?m.skills.filter(l=>!t.has(l.id)).length:0,o=p("div","sk-notice",s("\u4EC5\u542F\u7528\u300C{name}\u300D\uFF1A\u5C06\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n}));o.dataset.tone="warning",o.setAttribute("role","status");let r=p("div","sk-notice-actions");r.append(j(s("\u786E\u8BA4"),()=>void pa(),!0),j(s("\u53D6\u6D88"),()=>{ce=null,h()})),o.append(r),xe.append(o);return}if(Se!==null){let e=m?m.skills.filter(o=>(Se?o.disabledPaths.length:o.activePaths.length)>0).length:0,t=p("div","sk-notice",Se?s("\u5C06\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:e}):s("\u5C06\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:e}));t.dataset.tone="warning",t.setAttribute("role","status");let n=p("div","sk-notice-actions");n.append(j(s(Se?"\u786E\u8BA4\u542F\u7528":"\u786E\u8BA4\u5173\u95ED"),()=>void ha(),!0),j(s("\u53D6\u6D88"),()=>{Se=null,h()})),t.append(n),xe.append(t);return}if(y){let e=p("div","sk-notice",y.text);if(e.dataset.tone=y.tone,e.setAttribute("role",y.tone==="error"?"alert":"status"),y.actions?.length){let t=p("div","sk-notice-actions");for(let n of y.actions)t.append(j(n.label,n.onClick,n.primary));e.append(t)}xe.append(e);return}if(je){let e=p("div","sk-notice",je);e.dataset.tone="error",e.setAttribute("role","alert"),xe.append(e);return}if(Q){let e=p("div","sk-notice",Q);e.dataset.tone="error",e.setAttribute("role","alert"),xe.append(e);return}if(he&&!m){let e=p("div","sk-notice",s("\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026"));e.dataset.tone="info",e.setAttribute("role","status"),xe.append(e)}},Ji=()=>{if(!m){lo.textContent=s(he?"\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026":"\u5C1A\u672A\u8BFB\u53D6\u6280\u80FD\u3002"),co.textContent=s("\u5173\u95ED\u5165\u53E3\u6587\u6863\u540E\uFF0COpenCode \u4E0D\u4F1A\u518D\u53D1\u73B0\u8BE5\u6280\u80FD\u3002");return}lo.textContent=s("\u6A21\u578B\u53EF\u89C1 {advertised} / \u5171 {total} \u4E2A \xB7 \u7EA6 {tokens} tokens/\u6B65",{advertised:m.summary.advertised,total:m.summary.total,tokens:m.summary.estimatedTokens.toLocaleString(Ze.locale)});let e=[s("{count} \u4E2A\u5DF2\u5173\u95ED",{count:m.summary.disabled})];m.summary.blockingConflicts>0?e.push(s("{count} \u9879\u963B\u585E\u51B2\u7A81",{count:m.summary.blockingConflicts})):e.push(s("\u65E0\u963B\u585E\u51B2\u7A81")),m.summary.warnings>0&&e.push(s("{count} \u9879\u63D0\u793A",{count:m.summary.warnings})),m.root.error&&e.push(s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6")),co.textContent=s("{parts}\u3002\u4F30\u7B97\u4E0D\u542B\u5185\u7F6E\u548C\u9879\u76EE\u6280\u80FD\u3002",{parts:e.join(" \xB7 ")})},pt=e=>{let t=lt.entries[e.id];return t&&t.hash===e.contentHash?t:null},Yi=()=>m?.skills.filter(e=>pt(e)).length??0,is=e=>Le!=="translated"?e.name:pt(e)?.nameZh||e.name;var Qi=()=>{Bi.update({activeId:Le,items:[{id:"original",label:s("\u539F\u6587")},{id:"translated",label:s("\u4E2D\u6587\u8BD1\u6587")}]});let e=m?.skills.length??0,t=Yi(),n=Math.max(0,e-t);if(To.hidden=n===0||ye||!m,Fi.update({label:t>0?s("\u8865\u5145\u7FFB\u8BD1"):s("\u7FFB\u8BD1\u672A\u8BD1\u9879"),disabled:ye||!!S||!m}),ye){let o=Ve.total>0?Math.round(Ve.done/Ve.total*100):0;it?it.update({value:o,tone:"primary"}):it=Qn(po,{value:o,tone:"primary"}),_t.textContent=s("\u7FFB\u8BD1 {done}/{total}\u2026",{done:Ve.done,total:Ve.total})}else it&&(it.dispose(),it=null,po.replaceChildren()),Le==="translated"?_t.textContent=t?s("{translated}/{total} \u5DF2\u7FFB\u8BD1",{translated:t,total:e}):s("\u70B9\u201C\u7FFB\u8BD1\u201D\u751F\u6210\u4E2D\u6587"):_t.textContent=t?s("{count} \u4E2A\u6709\u4E2D\u6587",{count:t}):""},Zt=e=>e.skillIds.filter(t=>m?.skills.some(n=>n.id===t)),Ns=e=>{let t=Zt(e).map(o=>m?.skills.find(r=>r.id===o)).filter(o=>!!o);if(t.length===0)return s("\u65E0\u6280\u80FD");if(t.some(o=>o.state==="conflict"))return s("\u6709\u51B2\u7A81");let n=t.filter(o=>o.state==="enabled").length;return n===t.length?s("\u5168\u5F00"):s(n===0?"\u5168\u5173":"\u90E8\u5206")},as=e=>{Array.from(mt.querySelectorAll("[data-group]")).find(n=>n.dataset.group===e)?.focus()},Zi=()=>`custom-${globalThis.crypto?.randomUUID?.().slice(0,8)??Math.random().toString(36).slice(2,10)}`,ea=()=>{if(jt.replaceChildren(),Ie){let e=p("div","sk-notice",s("\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}",{error:Ie}));e.dataset.tone="error",e.setAttribute("role","alert");let t=p("div","sk-notice-actions");t.append(j(s("\u91CD\u65B0\u8BFB\u53D6"),()=>void en(),!1,Xe)),e.append(t),jt.append(e);return}Xe||F.length>0||!m||Ke()||jt.append(p("div","sk-notice",s("\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u70B9\u300C\u7F16\u8F91\u5206\u7EC4\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u91CC\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4\u3002")))},fo=e=>{A={id:e?.id??null,name:e?.name??"",members:e?[...e.skillIds]:[]},St="",ae=null,Be=!1,Fe=!1,h();let t=at.querySelector(".sk-group-name");t?.focus(),t?.select()},ta=()=>{if(Ie||Xe||!m||Ke())return;let e=F.find(t=>t.id===ne)??F[0]??null;fo(e),at.scrollIntoView({block:"nearest"})},yo=()=>{S||(A=null,St="",ae=null,Be=!1,Fe=!1,h(),Ce.focus())},na=e=>{if(e==="new"){fo(null);return}let t=F.find(n=>n.id===e);t&&fo(t)},ro=()=>{at.querySelector(".sk-group-name")?.focus()},ls=async()=>{let e=A;if(!e||S||Ie)return;let t=e.name.trim();if(!t){ae=s("\u8BF7\u8F93\u5165\u5206\u7EC4\u540D\u79F0\u3002"),h(),ro();return}if(t.length>40){ae=s("\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A\u5B57\u7B26\u3002",{count:40}),h(),ro();return}if(F.some(l=>l.id!==e.id&&l.name.trim().toLowerCase()===t.toLowerCase())){ae=s("\u5DF2\u7ECF\u6709\u540D\u4E3A\u300C{name}\u300D\u7684\u5206\u7EC4\u3002",{name:t}),h(),ro();return}if(e.members.length===0){ae=s("\u5206\u7EC4\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6210\u5458\u3002"),h();return}let n=e.id??Zi(),o={id:n,name:t,skillIds:[...e.members]},r=e.id?F.map(l=>l.id===e.id?o:l):[...F,o];S="groups",ae=null,h();try{F=tn(await ge("POST","/groups",{version:1,groups:r,revision:rn})),Ie=null,ne=n,ce=null;let l=F.find(a=>a.id===n)??null;A=l?{id:l.id,name:l.name,members:[...l.skillIds]}:null,y={text:s("\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002",{name:t}),tone:"success"},fe.toast({kind:"success",message:s("\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002",{name:t})}).catch(()=>{})}catch(l){ae=re(l)}finally{S=null,h()}},oa=()=>{!A?.id||S||(Be=!0,Fe=!1,h())},ra=async()=>{if(!A?.id||S)return;let e=A.id,t=F.filter(n=>n.id!==e);S="groups",Be=!1,ae=null,h();try{F=tn(await ge("POST","/groups",{version:1,groups:t,revision:rn})),Ie=null,ce?.id===e&&(ce=null),ne===e&&(ne=null);let n=F.find(o=>o.id===ne)??F[0]??null;ne=n?.id??null,A=n?{id:n.id,name:n.name,members:[...n.skillIds]}:null,y={text:s("\u5DF2\u5220\u9664\u5206\u7EC4\u3002"),tone:"success"}}catch(n){ae=re(n)}finally{S=null,h()}},sa=()=>{if(!(S||Xe||Ie)){if(Kt(F).added.length===0){y={text:s("\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002"),tone:"info"},h();return}Fe=!0,Be=!1,h()}},ia=async()=>{if(S)return;let{groups:e,added:t}=Kt(F);if(Fe=!1,t.length===0){y={text:s("\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002"),tone:"info"},h();return}S="groups",ae=null,h();try{F=tn(await ge("POST","/groups",{version:1,groups:e,revision:rn})),Ie=null,y={text:s("\u5DF2\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\u3002",{count:t.length}),tone:"success"}}catch(n){ae=re(n)}finally{S=null,h()}},aa=()=>{if(at.replaceChildren(),!A)return;let e=A,t=p("section","sk-group-editor");t.setAttribute("aria-label",s("\u7F16\u8F91\u5206\u7EC4"));let n=p("div","sk-section-head");n.append(p("h2","sk-section-title",s("\u7F16\u8F91\u5206\u7EC4")),j(s("\u5173\u95ED"),yo,!1,!!S)),t.append(n);let o=p("label","sk-field");o.append(p("span","sk-field-label",s("\u9009\u62E9\u5206\u7EC4")));let r=p("select","sk-input");r.setAttribute("aria-label",s("\u9009\u62E9\u5206\u7EC4"));let l=p("option","",s("\u65B0\u5EFA\u5206\u7EC4"));l.value="new",r.append(l);for(let I of F){let D=p("option","",`${I.name}\uFF08${I.skillIds.length}\uFF09`);D.value=I.id,r.append(D)}r.value=e.id??"new",r.disabled=!!S,r.addEventListener("change",()=>na(r.value)),o.append(r);let a=p("label","sk-field");a.append(p("span","sk-field-label",s("\u540D\u79F0")));let d=p("input","sk-input sk-group-name");d.type="text",d.value=e.name,d.maxLength=40,d.placeholder=s("\u4F8B\u5982\uFF1A\u65E5\u5E38\u5F00\u53D1"),d.autocomplete="off",d.spellcheck=!1,d.disabled=!!S,d.addEventListener("input",()=>{A&&(A.name=d.value,ae=null)}),d.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),!(I.isComposing||I.keyCode===229)&&ls())}),a.append(d),t.append(o,a);let f=p("fieldset","sk-members"),_=p("legend","",s("\u6210\u5458\uFF08{count}\uFF09",{count:e.members.length}));f.append(_);let b=p("div","sk-members-tools"),R=p("input","sk-member-filter");R.type="search",R.value=St,R.placeholder=s("\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID"),R.setAttribute("aria-label",s("\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID")),R.disabled=!!S,b.append(R,j(s("\u5168\u9009"),()=>{if(!A)return;let I=m?.skills.map(N=>N.id)??[],D=A.members.filter(N=>!I.includes(N));A.members=[...I,...D],h()},!1,!!S),j(s("\u6E05\u7A7A"),()=>{A&&(A.members=[],h())},!1,!!S)),f.append(b);let O=p("div","sk-member-list"),L=p("div","sk-order-box"),$=I=>{A&&(_.textContent=s("\u6210\u5458\uFF08{count}\uFF09",{count:A.members.length}),P(),de(I))},P=()=>{if(O.replaceChildren(),!A)return;let D=(m?.skills??[]).filter(N=>to(N,St,pt(N)));if(D.length===0){O.append(p("p","sk-member-empty",s("\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458")));return}for(let N of D){let K=p("label","sk-check"),te=p("input");te.type="checkbox",te.checked=A.members.includes(N.id),te.disabled=!!S,te.addEventListener("change",()=>{A&&(te.checked?A.members.includes(N.id)||A.members.push(N.id):A.members=A.members.filter(Ee=>Ee!==N.id),ae=null,_.textContent=s("\u6210\u5458\uFF08{count}\uFF09",{count:A.members.length}),de())});let Z=p("span","sk-check-copy");Z.append(p("span","sk-check-name",is(N)),p("code","sk-check-id",N.id)),K.append(te,Z),O.append(K)}},de=I=>{if(L.replaceChildren(),!A||A.members.length===0)return;L.append(p("p","sk-order-title",s("\u5DF2\u9009\u6B65\u9AA4\u987A\u5E8F\uFF08{count}\uFF09",{count:A.members.length})));let D=p("ol","sk-order-list");for(let[N,K]of A.members.entries()){let te=m?.skills.find(Pe=>Pe.id===K)??null,Z=te?is(te):K,Ee=p("li","sk-order-item"),se=p("span","sk-order-label");se.append(p("span","sk-step",String(N+1)),p("span","sk-order-name",Z));let E=p("span","sk-order-actions"),T=p("button","sk-order-btn","\u2191");T.type="button",T.disabled=!!S||N===0,T.dataset.orderFocus=`up:${K}`,T.title=s("\u4E0A\u79FB\u300C{name}\u300D",{name:Z}),T.setAttribute("aria-label",s("\u4E0A\u79FB\u300C{name}\u300D",{name:Z})),T.addEventListener("click",()=>{A&&(A.members=eo(A.members,N,-1),$(`up:${K}`))});let ie=p("button","sk-order-btn","\u2193");ie.type="button",ie.disabled=!!S||N===A.members.length-1,ie.dataset.orderFocus=`down:${K}`,ie.title=s("\u4E0B\u79FB\u300C{name}\u300D",{name:Z}),ie.setAttribute("aria-label",s("\u4E0B\u79FB\u300C{name}\u300D",{name:Z})),ie.addEventListener("click",()=>{A&&(A.members=eo(A.members,N,1),$(`down:${K}`))});let Ae=p("button","sk-order-btn","\xD7");Ae.type="button",Ae.disabled=!!S,Ae.title=s("\u79FB\u9664\u300C{name}\u300D",{name:Z}),Ae.setAttribute("aria-label",s("\u79FB\u9664\u300C{name}\u300D",{name:Z})),Ae.addEventListener("click",()=>{A&&(A.members=A.members.filter(Pe=>Pe!==K),$())}),E.append(T,ie,Ae),Ee.append(se,E),D.append(Ee)}L.append(D),I&&Array.from(L.querySelectorAll("[data-order-focus]")).find(K=>K.dataset.orderFocus===I&&!K.disabled)?.focus()};R.addEventListener("input",()=>{St=R.value,P()}),P(),de(),f.append(O,L);let U=new Set(m?.skills.map(I=>I.id)??[]),oe=e.members.filter(I=>!U.has(I));if(oe.length>0){let I=p("div","sk-missing");I.append(p("span","sk-missing-label",s("\u76EE\u5F55\u4E2D\u7F3A\u5931\uFF1A")));for(let D of oe){let N=p("button","sk-missing-chip",`${D} \xD7`);N.type="button",N.disabled=!!S,N.title=s("\u4ECE\u5206\u7EC4\u79FB\u9664\u8FD9\u4E2A\u7F3A\u5931\u6210\u5458"),N.addEventListener("click",()=>{A&&(A.members=A.members.filter(K=>K!==D),h())}),I.append(N)}f.append(I)}if(t.append(f),ae){let I=p("p","sk-editor-error",ae);I.setAttribute("role","alert"),t.append(I)}let pe=p("div","sk-editor-actions");if(e.id&&pe.append(j(s("\u5220\u9664\u5206\u7EC4"),oa,!1,!!S)),pe.append(j(s("\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4"),sa,!1,!!S),j(e.id?s("\u4FDD\u5B58\u66F4\u6539"):s("\u65B0\u5EFA\u5206\u7EC4"),()=>void ls(),!0,!!S)),t.append(pe),Be){let I=p("div","sk-editor-confirm");I.dataset.tone="warning",I.append(p("p","",s("\u5220\u9664\u5206\u7EC4\u300C{name}\u300D\uFF1F\u6280\u80FD\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002",{name:e.name.trim()||s("\u672A\u547D\u540D")})));let D=p("div","sk-actions");D.append(j(s("\u786E\u8BA4\u5220\u9664"),()=>void ra(),!0,!!S),j(s("\u53D6\u6D88"),()=>{Be=!1,h()},!1,!!S)),I.append(D),t.append(I)}if(Fe){let I=Kt(F).added.length,D=p("div","sk-editor-confirm");D.dataset.tone="warning",D.append(p("p","",s("\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\uFF1F\u5DF2\u6709\u540C\u540D\u6216\u540C ID \u7684\u5206\u7EC4\u4F1A\u8DF3\u8FC7\uFF0C\u5F53\u524D\u5206\u7EC4\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002",{count:I})));let N=p("div","sk-actions");N.append(j(s("\u786E\u8BA4\u5BFC\u5165"),()=>void ia(),!0,!!S),j(s("\u53D6\u6D88"),()=>{Fe=!1,h()},!1,!!S)),D.append(N),t.append(D)}t.append(p("p","sk-editor-hint",s("\u5206\u7EC4\u53EA\u5F71\u54CD\u9762\u677F\u7B5B\u9009\u548C\u6279\u91CF\u5F00\u5173\uFF0C\u4E0D\u6539\u53D8\u6280\u80FD\uFF1B\u6210\u5458\u987A\u5E8F\u51B3\u5B9A\u7EC4\u5185\u6B65\u9AA4\u53F7\uFF0C\u4FDD\u5B58\u540E\u5199\u5165 groups.json\u3002"))),at.append(t)},la=()=>{mt.replaceChildren();let e=m?.skills.length??0,t=p("button","sk-chip",s("\u5168\u90E8 {count}",{count:e}));t.type="button",t.dataset.group="all",t.setAttribute("aria-pressed",ne===null?"true":"false"),t.addEventListener("click",()=>{ne=null,h(),as("all")}),mt.append(t);for(let n of F){let o=Zt(n).length,r=p("button","sk-chip",`${n.name} ${o}`);r.type="button",r.dataset.group=n.id,r.setAttribute("aria-pressed",ne===n.id?"true":"false"),r.addEventListener("click",()=>{ne=n.id,h(),as(n.id)}),mt.append(r)}Ce.textContent=s(A?"\u5173\u95ED\u7F16\u8F91":"\u7F16\u8F91\u5206\u7EC4"),Ce.setAttribute("aria-pressed",A?"true":"false"),Ce.disabled=Xe||!!Ie||!!S||!m||Ke(),Ce.title=Xe?s("\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026"):Ie?s("\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u4FEE\u590D\u6587\u4EF6\u540E\u91CD\u65B0\u8BFB\u53D6"):m?Ke()?s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6"):"":s("\u6280\u80FD\u5217\u8868\u5C1A\u672A\u8BFB\u53D6"),Ki.update({value:ne??"all",options:[{id:"all",label:s("\u5168\u90E8 {count}",{count:e})},...F.map(n=>({id:n.id,label:`${n.name} ${Zt(n).length}`,hint:Ns(n)}))]})},ca=()=>{if(uo.replaceChildren(),!m||!ne)return;let e=m,t=F.find(P=>P.id===ne);if(!t)return;let n=Zt(t),o=t.skillIds.filter(P=>!n.includes(P)),r=n.map(P=>e.skills.find(de=>de.id===P)).filter(P=>!!P),l=r.filter(P=>!P.external),a=r.filter(P=>P.external),d=r.some(P=>P.state==="conflict"),f=Ke()||d||n.length===0||o.length>0||l.length===0,_=p("div","sk-groupbar"),b=p("div","sk-groupbar-text");b.append(p("strong","",t.name),p("span","sk-group-state",s("{count} \u4E2A \xB7 {state}",{count:n.length,state:Ns(t)}))),o.length>0&&b.append(p("p","sk-group-warning",s("\u7F3A\u5931\uFF1A{names}",{names:o.join(", ")}))),a.length>0&&b.append(p("p","sk-group-warning",s("\u5916\u90E8\u94FE\u63A5\uFF1A{names}",{names:a.map(P=>P.id).join(", ")})));let R=p("div","sk-groupbar-actions"),O=j(s("\u542F\u7528\u6574\u7EC4"),()=>void cs(t,!0),!1,f),L=j(s("\u5173\u95ED\u6574\u7EC4"),()=>void cs(t,!1),!1,f);l.length===0&&(O.title=s("\u5206\u7EC4\u91CC\u53EA\u6709\u5916\u90E8\u94FE\u63A5\u6280\u80FD\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002"),L.title=O.title),R.append(O,L);let $=j(s("\u4EC5\u542F\u7528\u672C\u7EC4"),()=>da(t),!1,f||o.length>0);o.length>0?$.title=s("\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4"):l.length===0&&($.title=s("\u5206\u7EC4\u91CC\u53EA\u6709\u5916\u90E8\u94FE\u63A5\u6280\u80FD\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002")),R.append($),_.append(b,R),uo.append(_)},cs=async(e,t)=>{if(!m||S)return;let n=e.skillIds.map(r=>m.skills.find(l=>l.id===r)).filter(r=>r!==void 0&&!r.external).map(r=>r.id);if(n.length===0)return;let o=e.skillIds.filter(r=>m.skills.find(l=>l.id===r)?.external).length;S=`group:${e.id}:${t?"on":"off"}`,ce=null,Se=null,y=null,h();try{m=et(await ge("POST","/skills/batch",{enable:t?n:[],disable:t?[]:n}));let r=t?s("\u5DF2\u542F\u7528\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n.length}):s("\u5DF2\u5173\u95ED\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n.length});y={text:o>0?`${r} ${s("\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002",{count:o})}`:r,tone:"success"},fe.toast({kind:"success",message:t?s("\u5DF2\u542F\u7528\u300C{name}\u300D",{name:e.name}):s("\u5DF2\u5173\u95ED\u300C{name}\u300D",{name:e.name})}).catch(()=>{})}catch(r){y={text:re(r),tone:"error"},S=null,h(),Ot(!1,!0);return}S=null,h()},da=e=>{if(!m||S)return;let t=e.skillIds.map(o=>m.skills.find(r=>r.id===o)).filter(o=>o!==void 0&&!o.external).map(o=>o.id),n=e.skillIds.filter(o=>!m.skills.some(r=>r.id===o));t.length===0||n.length>0||(ce=e,Se=null,y=null,h(),xe.scrollIntoView({block:"nearest"}),xe.querySelector("button")?.focus())},pa=async()=>{if(!m||S||!ce)return;let e=ce;ce=null;let t=e.skillIds.map(a=>m.skills.find(d=>d.id===a)).filter(a=>a!==void 0&&!a.external).map(a=>a.id),n=e.skillIds.filter(a=>!m.skills.some(d=>d.id===a));if(t.length===0||n.length>0){y={text:s("\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u672A\u6267\u884C\u3002"),tone:"error"},h();return}let o=new Set(e.skillIds),r=m.skills.filter(a=>!o.has(a.id)&&!a.external).map(a=>a.id),l=m.skills.filter(a=>a.external).length;S=`group-only:${e.id}`,y=null,h();try{m=et(await ge("POST","/skills/batch",{enable:t,disable:r}));let a=s("\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D\uFF0C\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:r.length});y={text:l>0?`${a} ${s("\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002",{count:l})}`:a,tone:"success"},fe.toast({kind:"success",message:s("\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D",{name:e.name})}).catch(()=>{})}catch(a){y={text:re(a),tone:"error"},S=null,h(),Ot(!1,!0);return}S=null,h()},ds=async(e,t)=>{try{await fe.writeClipboard(e),fe.toast({kind:"success",message:t}).catch(()=>{})}catch(n){y={text:re(n),tone:"error"},Us()}},so=(e,t)=>{let n=p("span","sk-menu-slot"),o=t.activePaths[0]??t.disabledPaths[0]??null;Zn(n,{label:"\u22EF",variant:"ghost",size:"sm",items:[{id:"copy-path",label:s("\u590D\u5236\u5165\u53E3\u8DEF\u5F84"),disabled:!o},{id:"copy-id",label:s("\u590D\u5236\u6280\u80FD ID")},{separator:!0},{id:"retranslate",label:s("\u5355\u72EC\u91CD\u8BD1\u6B64\u9879"),disabled:ye||!!S}],onSelect:l=>{l==="copy-path"&&o?ds(o,s("\u5DF2\u590D\u5236\u5165\u53E3\u8DEF\u5F84\u3002")):l==="copy-id"?ds(t.id,s("\u5DF2\u590D\u5236\u6280\u80FD ID\u3002")):l==="retranslate"&&Ta(t)}});let r=n.querySelector(".oc-sdk-btn");r&&(r.setAttribute("aria-label",`${s("\u66F4\u591A\u64CD\u4F5C")} ${t.name}`),r.title=s("\u66F4\u591A\u64CD\u4F5C")),e.append(n)},ua=e=>{let t=p("div","sk-skill-action"),n=p("span","sk-action-note"),o=p("div","sk-action-top"),r=Ke(),l=e.external;if(e.state==="conflict"){n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":l?"\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09":"\u5148\u5904\u7406\u51B2\u7A81");let f=p("button","sk-inline-button",s("\u5904\u7406\u51B2\u7A81"));return f.type="button",f.disabled=!!S||r||l,f.addEventListener("click",()=>{gt.scrollIntoView({block:"nearest"}),gt.querySelector("button")?.focus()}),o.append(f),so(o,e),t.append(n,o),t}if(e.state==="mixed"){n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":l?"\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09":"\u90E8\u5206\u5165\u53E3\u5173\u95ED");let f=p("div","sk-mini-actions"),_=p("button","sk-inline-button",s("\u5168\u90E8\u542F\u7528"));_.type="button",_.disabled=!!S||r||l,_.addEventListener("click",()=>void io(e,!0));let b=p("button","sk-inline-button",s("\u5168\u90E8\u5173\u95ED"));return b.type="button",b.disabled=!!S||r||l,b.addEventListener("click",()=>void io(e,!1)),f.append(_,b),so(f,e),t.append(n,f),t}let a=e.state==="enabled",d=p("button","sk-switch");return d.type="button",d.setAttribute("role","switch"),d.setAttribute("aria-checked",a?"true":"false"),d.setAttribute("aria-label",`${s(a?"\u5173\u95ED":"\u5F00\u542F")} ${e.name}`),d.dataset.skillId=e.id,d.disabled=!!S||r||l,l&&(d.title=s("\u5165\u53E3\u662F\u7B26\u53F7\u94FE\u63A5\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\u3002")),d.append(p("span","sk-thumb")),d.addEventListener("click",()=>{d.disabled||io(e,!a)}),l?n.textContent=s("\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09"):a?n.textContent=r?s("\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6"):e.advertised?s("\u6A21\u578B\u53EF\u89C1"):s("\u6A21\u578B\u4E0D\u53EF\u89C1"):n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":"\u5165\u53E3\u5DF2\u5173\u95ED"),o.append(d),so(o,e),t.append(n,o),t},fa=(e,t=0)=>{let n=p("article","sk-skill");n.dataset.state=e.state,n.setAttribute("role","listitem");let o=p("div","sk-skill-main"),r=p("div","sk-skill-head");if(t>0){let R=p("span","sk-step",String(t));R.title=s("\u7B2C {step} \u6B65",{step:t}),R.setAttribute("aria-label",s("\u7B2C {step} \u6B65",{step:t})),r.append(R)}let l=Le==="translated"?pt(e):null;r.append(p("strong","sk-name",l?.nameZh||e.name),rs(Wi(e),zi(e))),e.external&&r.append(rs(s("\u5916\u90E8\u94FE\u63A5"),"neutral"));let a=p("div","sk-meta");l&&a.append(p("span","sk-original-name",e.name)),a.append(p("code","sk-id",e.id)),e.estimatedTokens>0&&a.append(p("span","sk-token",s("~{tokens} tok",{tokens:e.estimatedTokens.toLocaleString(Ze.locale)})));let d=l?.descriptionZh||e.description,f=d||s("\u65E0 description\uFF0C\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002"),_=p("p","sk-desc",f),b=Wt.has(e.id);if(b&&_.classList.add("is-expanded"),o.append(r,a,_),d.length>88||d.includes(`
`)){let R=p("button","sk-desc-toggle",s(b?"\u6536\u8D77\u8BF4\u660E":"\u5C55\u5F00\u8BF4\u660E"));R.type="button",R.setAttribute("aria-expanded",b?"true":"false"),R.addEventListener("click",()=>{let O=!Wt.has(e.id);O?Wt.add(e.id):Wt.delete(e.id),_.classList.toggle("is-expanded",O),R.textContent=s(O?"\u6536\u8D77\u8BF4\u660E":"\u5C55\u5F00\u8BF4\u660E"),R.setAttribute("aria-expanded",O?"true":"false")}),o.append(R)}if(e.warnings.length>0){let R=p("p","sk-warn",e.warnings.slice(0,2).map(O=>$e(O)??O).join(" \xB7 "));o.append(R)}return n.append(o,ua(e)),n},Ea=()=>{kt="",dt="all",bt="default",Cs.update({value:"",placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09")}),Ao(),Oo.update({value:"all",options:bo()}),Ro.update({value:"default",options:xo()}),At()},At=()=>{if(Tt.replaceChildren(),!m)return;let e=ne?F.find(o=>o.id===ne):null,t=e?e.skillIds.map(o=>m?.skills.find(r=>r.id===o)).filter(o=>!!o):m.skills,n=Fr(t,{query:kt,stateFilter:dt,sortMode:bt,getTranslation:pt});if(n.length===0){let o=kt.trim().length>0||dt!=="all",r=p("div","sk-empty");if(r.append(p("h2","",m.skills.length===0?s("\u6CA1\u6709\u53D1\u73B0\u6280\u80FD"):e&&t.length===0?s("\u8FD9\u4E2A\u5206\u7EC4\u6CA1\u6709\u53EF\u7528\u6280\u80FD"):s("\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD")),p("p","",m.skills.length===0?s("\u68C0\u67E5 ~/.config/opencode/skills \u662F\u5426\u5B58\u5728\uFF0C\u6216\u91CD\u65B0\u626B\u63CF\u3002"):e&&t.length===0?s("\u68C0\u67E5\u5206\u7EC4\u91CC\u7684\u6280\u80FD\u662F\u5426\u88AB\u79FB\u9664\u3002"):s("\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u6216\u8C03\u6574\u72B6\u6001\u7B5B\u9009\u6761\u4EF6\u3002"))),m.skills.length>0&&o){let l=p("div","sk-empty-actions");l.append(j(s("\u91CD\u7F6E\u7B5B\u9009"),Ea)),r.append(l)}Tt.append(r);return}for(let o of n){let r=e&&e.skillIds.length>1?e.skillIds.indexOf(o.id)+1:0;Tt.append(fa(o,r))}},_a=()=>{let e=m?m.root.error?1:m.summary.blockingConflicts>0?m.summary.blockingConflicts:null:null;e!==ns&&(ns=e,fe.setBadge(e).catch(()=>{}))},h=()=>{xt.setAttribute("aria-busy",he?"true":"false"),_a(),Ji(),Qi(),Us(),ea(),la(),aa(),ca(),qi(),At(),Xi.update({label:s(he?"\u8BFB\u53D6\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF"),loading:he,disabled:he||!!S});let e=Ke();gs.update({disabled:he||!!S||!m||e}),ks.update({disabled:he||!!S||!m||e})},ma=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(n=>n.dataset.skillId===e)?.focus()},Ot=async(e=!1,t=!1)=>{if(!he){he=!0,t||(je=null),e&&h();try{m=et(await ge("GET","/skills")),je=null}catch(n){t||(je=re(n))}finally{he=!1,h()}}},ps=Promise.resolve(),Ls=e=>{let t=ps.then(e,e);return ps=t.catch(()=>{}),t},vo=(e,t)=>Ls(async()=>{let n=zr(e,t,m?.skills??[]);return Object.keys(n).length?(lt=mo(await ge("POST","/translations",{version:1,locale:"zh-CN",entries:n})),Q=null,Object.keys(n).filter(o=>lt.entries[o]?.requestToken===n[o].requestToken)):[]}),Ps=e=>Ls(async()=>{st(e.map(n=>({id:n.id,name:n.name,description:n.description,hash:n.contentHash,requestToken:"0".repeat(36)})));let t=mo(await ge("POST","/translations/begin",{items:e.map(n=>({id:n.id,hash:n.contentHash}))}));return lt=t,st(e.map(n=>{let o=t.requests?.[n.id];if(!o||o.hash!==n.contentHash)throw new Error("\u7FFB\u8BD1\u8BF7\u6C42\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5\u3002");return{id:n.id,name:n.name,description:n.description,hash:o.hash,requestToken:o.token}}))}),Ds=async e=>{if(e.request.system===zt){if(!e.ok){ye||(Q=e.error,y={text:e.error,tone:"error"},h());return}if(!m){ht.length<8&&ht.push(e);return}try{if(!(await vo(e.request.prompt,e.result.text)).length)return}catch(t){Q=re(t),y={text:Q,tone:"error"},h();return}ct||(Le="translated",ct=!0),ye||(y=Q?{text:s("\u7FFB\u8BD1\u5DF2\u8865\u5168\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",{error:Q}),tone:"warning"}:{text:s("\u4E0A\u6B21\u672A\u5B8C\u6210\u7684\u7FFB\u8BD1\u5DF2\u8865\u5168\u3002"),tone:"success"}),h()}},Gs=async()=>{if(!m||ye)return;let e=m.skills.filter(r=>!pt(r));if(e.length===0){y={text:s("\u4E2D\u6587\u8BF4\u660E\u5DF2\u662F\u6700\u65B0\u3002"),tone:"success"},h();return}ye=!0,Q=null,Ve={done:0,total:e.length},y=null,h();let t=0,n=0,o=!1;try{let r=Kr(e.map(l=>({...l,hash:l.contentHash,requestToken:"0".repeat(36)})));for(let l of r){let a=l,d=JSON.parse(await Ps(l));for(let f=0;f<2&&a.length>0;f+=1){let _=st(d.filter(O=>a.some(L=>L.id===O.id))),b=await fe.generate({prompt:_,system:zt,maxOutputTokens:2048}),R=new Set(await vo(_,b.text));a=a.filter(O=>!R.has(O.id))}n+=a.length,t+=l.length-a.length,Ve={done:t,total:e.length},h()}}catch(r){o=!0,Q=re(r),y={text:Q,tone:"error"}}finally{ye=!1,o||(Q?y={text:s("\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",{error:Q}),tone:"warning"}:n>0?y={text:s("\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\uFF0C{failed} \u4E2A\u5931\u8D25\uFF1B\u53EF\u518D\u70B9\u201C\u7FFB\u8BD1\u201D\u91CD\u8BD5\u3002",{done:t,failed:n}),tone:"warning"}:y={text:s("\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\u3002",{done:t}),tone:"success"}),h()}},Ta=async e=>{if(!(!m||ye||S)){ye=!0,Q=null,Ve={done:0,total:1},y={text:s("\u6B63\u5728\u91CD\u8BD1\u300C{name}\u300D\u2026",{name:e.name}),tone:"info"},h();try{let t=await Ps([e]),n=await fe.generate({prompt:t,system:zt,maxOutputTokens:1024});if(!(await vo(t,n.text)).includes(e.id))y={text:s("\u672A\u80FD\u89E3\u6790\u300C{name}\u300D\u7684\u7FFB\u8BD1\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5\u3002",{name:e.name}),tone:"warning"};else if(Le="translated",ct=!0,Q)y={text:s("\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",{error:Q}),tone:"warning"};else{let r=s("\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u4E2D\u6587\u8BD1\u6587\u3002",{name:e.name});y={text:r,tone:"success"},fe.toast({kind:"success",message:r}).catch(()=>{})}}catch(t){Q=re(t),y={text:Q,tone:"error"}}finally{ye=!1,Ve={done:1,total:1},h()}}},en=async(e=!1)=>{if(!(Xe&&!e||A)){Xe=!0,h();try{F=tn(await ge("GET","/groups")),Ie=null,ne&&!F.some(t=>t.id===ne)&&(ne=null)}catch(t){Ie=Vi(t)}finally{Xe=!1,h()}}},Eo=async(e=!1)=>{if(he)return;he=!0,e&&h();let[t,n]=await Promise.allSettled([ge("GET","/skills"),ge("GET","/translations")]);if(t.status==="fulfilled")try{m=et(t.value),je=null}catch(o){je=re(o)}else je=re(t.reason);if(n.status==="fulfilled")try{lt=mo(n.value),Q=null,!ct&&Object.keys(lt.entries).length>0&&(Le="translated")}catch(o){Q=re(o)}else Q=re(n.reason);if(he=!1,h(),m&&ht.length>0){let o=ht;ht=[];for(let r of o)Ds(r)}},io=async(e,t)=>{if(!(S||e.external)){S=`toggle:${e.id}`,Se=null,ce=null,y=null,h();try{m=et(await ge("POST","/skills/toggle",{id:e.id,enabled:t})),y={text:t?s("\u5DF2\u542F\u7528 {name}\u3002",{name:e.name}):s("\u5DF2\u5173\u95ED {name}\uFF1BOpenCode \u4E0B\u4E00\u6B21\u626B\u63CF\u540E\u4E0D\u518D\u53D1\u73B0\u5B83\u3002",{name:e.name}),tone:"success"},fe.toast({kind:"success",message:t?s("\u5DF2\u542F\u7528 {name}",{name:e.name}):s("\u5DF2\u5173\u95ED {name}",{name:e.name})}).catch(()=>{})}catch(n){y={text:re(n),tone:"error"},S=null,h(),Ot(!1,!0);return}S=null,h(),ma(e.id)}},us=async(e,t)=>{if(S)return;let n=e.activePath??e.disabledPath;if(n){S=`resolve:${n}`,y=null,h();try{let o=await ge("POST","/skills/resolve",{path:n,keep:t}),r=o&&typeof o=="object"&&typeof o.backupPath=="string"?o.backupPath:null;m=et(o),y={text:t==="enabled"?s("\u5DF2\u4FDD\u7559\u542F\u7528\u5165\u53E3{suffix}\u3002",{suffix:r?s("\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}",{path:r}):""}):s("\u5DF2\u4FDD\u7559\u5173\u95ED\u5165\u53E3{suffix}\u3002",{suffix:r?s("\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}",{path:r}):""}),tone:"success"},fe.toast({kind:"success",message:s("\u5165\u53E3\u51B2\u7A81\u5DF2\u5904\u7406")}).catch(()=>{})}catch(o){y={text:re(o),tone:"error"},S=null,h(),Ot(!1,!0);return}S=null,h()}},Hs=e=>{!m||S||(Se=e,ce=null,y=null,h(),xe.scrollIntoView({block:"nearest"}),xe.querySelector("button")?.focus())},ha=async()=>{if(Se===null||S)return;let e=Se,t=m?m.skills.filter(n=>n.external).length:0;Se=null,ce=null,S="bulk",y=null,h();try{let n=await ge("POST","/skills/bulk",{enabled:e}),o=n&&typeof n=="object"&&Array.isArray(n.changed)?n.changed.filter(l=>typeof l=="string"):[];m=et(n);let r=e?s("\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:o.length}):s("\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:o.length});y={text:t>0?`${r} ${s("\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002",{count:t})}`:r,tone:"success"},fe.toast({kind:"success",message:r}).catch(()=>{})}catch(n){y={text:re(n),tone:"error"},S=null,h(),Ot(!1,!0);return}S=null,h()},fs=()=>{xt.setAttribute("aria-label",s("\u6280\u80FD\u5F00\u5173")),Ss.textContent=s("\u6280\u80FD\u5F00\u5173"),on.setAttribute("aria-label",s("\u6280\u80FD\u8BF4\u660E\u8BED\u8A00")),gs.update({label:s("\u5168\u90E8\u542F\u7528")}),ks.update({label:s("\u5168\u90E8\u5173\u95ED")}),Cs.update({value:kt,placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09")}),Ao(),Oo.update({value:dt,options:bo()}),qt?.setAttribute("aria-label",s("\u72B6\u6001\u7B5B\u9009")),Ro.update({value:bt,options:xo()}),Jt?.setAttribute("aria-label",s("\u6392\u5E8F\u65B9\u5F0F")),Is.textContent=s("\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002"),ws.textContent=s("\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002"),Yt?.setAttribute("aria-label",s("\u5206\u7EC4\u7B5B\u9009")),Ce.textContent=s(A?"\u5173\u95ED\u7F16\u8F91":"\u7F16\u8F91\u5206\u7EC4"),Ce.setAttribute("aria-pressed",A?"true":"false"),h()};fe.onLateGenerateResult(e=>{Ds(e)});fe.onReady(e=>{Hn(e,document.documentElement);let t=Ze.setLocale(e.locale);if(no(Ze),document.title=s("\u6280\u80FD\u5F00\u5173"),os){if(!t){h();return}y=null,ae=null,fs(),Eo(!0),en(!0);return}os=!0,t&&fs(),Eo(!0),en(!0)});document.title=s("\u6280\u80FD\u5F00\u5173");h();})();
