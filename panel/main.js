"use strict";(()=>{var U="openchamber.sdk";var wt="data-oc-scrolling",cn=`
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
:hover, [${wt}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${wt}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${wt}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${wt}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function dn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",o=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;r.hasAttribute("data-oc-scrolling")||r.setAttribute("data-oc-scrolling","");let l=n.get(r);l!==void 0&&clearTimeout(l),n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Hs=`(${dn.toString()})(document);`;var Vo=e=>{let t=[],n=0,o=0;return{push:r=>{for(t.push(r),o+=r.length;o-n>e&&t.length>1;){let l=t.shift();o-=l?.length??0,n=0}},pull:r=>{let l=0;for(;l<r.length&&t.length>0;){let c=t[0],p=Math.min(r.length-l,c.length-n);r.set(c.subarray(n,n+p),l),l+=p,n+=p,n>=c.length&&(t.shift(),o-=c.length,n=0)}r.fill(0,l)},clear:()=>{t.length=0,n=0,o=0},get size(){return o-n}}};var Ko=/^[a-z][a-z0-9-]{0,39}$/;var Xo=e=>Object(e)===e&&!Array.isArray(e),pn=(e,t)=>Object.keys(e).every(n=>t.includes(n)),Bo=e=>String(e)===e&&e.length>=1&&e.length<=60,Fo=e=>String(e)===e&&e.length>=1&&e.length<=80,zo=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!Xo(n)||!Ko.test(n.id)||!Bo(n.label)||n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1||t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!pn(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!pn(n,["kind","id","label","value","options","disabled"])||!Fo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!Xo(r)||!pn(r,["value","label"])||!Fo(r.value)||!Bo(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var Vs=1024*1024;var Wo=["{id}","{segment}","{segments+}"];var ga=new Set(Wo);var jo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Aa=new Set(jo);var un=e=>"bytes"in e?e.bytes.byteLength:e.content.length,qo=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var Jo=/^[A-Za-z0-9_-]{1,80}$/;var Yo=["left","right","top","bottom"];var Qo=(e,t=0,n={remaining:16e3})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!Qo(r,t+1,n))return!1;return!0},fn=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(fn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(fn)}return String(e)===e||Number.isFinite(e)},En=e=>{try{return String(e.id)!==e.id||!Jo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Yo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Qo(e.data)||!fn(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Zo=/^[0-9a-f]{7,64}$/i,er=e=>Zo.test(e),_n=255,tr=(e,t,n)=>({openCommit:o=>er(o)?e({channel:U,v:1,type:"open-commit",id:t(),payload:{sha:o}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:o})=>{let r=o.trim();return!r||r.length>_n?n(`Base must contain 1 to ${_n} characters.`):e({channel:U,v:1,type:"open-walkthrough",id:t(),payload:{base:r}})}});var Tn=2e3;var or=["file","directory","other","missing"],hn=e=>!!(e&&"sessionId"in e),Sn=e=>!!(e&&"sent"in e&&!("sessionId"in e));var Ct=500,Mt=32e3,rr=16e3,sr=128,ir=200,ar=2e3,lr=16e3,cr=80,dr=200,pr=16e3;var ur=2e3;var gn=2e4,Ut=1024,Nt=2e6;var qe=64e3,Lt=8e3,kn=4e3;var bn=96e4,Bs=60*6e4;var fr=999,Er=1e4,ut=500,_r=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],mr=["stopped","starting","ready","failed"],Fs=new Set(_r),Tr=e=>Fs.has(e),hr=e=>e&&Tr(e)?e:"HOST_REJECTED",tt=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(tt):Object(e)===e?Object.values(e).every(tt):!1,Sr=e=>tt(e)&&JSON.stringify(e).length<=pr,nr=e=>e?.trim().slice(0,dr)??"",nt=e=>{let t=e.id.trim().slice(0,sr),n=e.title.trim().slice(0,ir),o=e.url.trim().slice(0,ar),r=e.text?.trim().slice(0,lr),l=e.author?.trim().slice(0,cr),c=e.kind==="pull"?"pull":"issue",p={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:c};if(r&&(p.text=r),l&&(p.author=l),c==="pull"){let _=nr(e.branches?.head),E=nr(e.branches?.base);_&&E&&(p.branches={head:_,base:E})}return Sr(e.data)&&(p.data=e.data),p},xn=e=>{let t=nt(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},An=e=>{let t={text:e.text.trim().slice(0,rr)};return e.send&&(t.send=!0),t},On=e=>e===null||!Number.isFinite(e)?null:Math.min(fr,Math.max(0,Math.round(e))),Rn=e=>Number.isFinite(e)?Math.min(Er,Math.max(0,Math.ceil(e))):0;var ot=e=>e.length>0&&e.length<=Ut&&!e.includes("\0")&&!e.includes("\\");var Pt=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>ur?!1:!e.split("/").some(n=>n==="."||n===".."),Ks=new Set(mr),yn=e=>!!(e&&"status"in e&&Ks.has(String(e.status))&&!("body"in e)),Dt=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),vn=e=>!!(e&&"content"in e&&String(e.content)===e.content),In=e=>!!(e&&"written"in e&&e.written===!0),wn=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),zs=new Set(or),Cn=e=>!!(e&&"kind"in e&&"size"in e&&zs.has(String(e.kind))&&Number.isFinite(e.size)),Mn=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Ws=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),js=e=>Object(e)===e?e:null,mn=e=>String(e)===e&&e.length>0,qs=e=>{if(!mn(e.id))return null;if(e.ok===!0){let t={channel:U,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&mn(e.error)?{channel:U,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:hr(mn(e.code)?e.code:void 0)}:null},Un=e=>{let t=js(e);return!t||t.channel!==U||t.v!==1?null:t.type==="result"?qs(t):!Ws.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var gr=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,Js=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",b=class extends Error{code;constructor(t,n){super(n),this.name="HostRequestError",this.code=t}},kr=()=>Promise.reject(new b("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Gt=()=>Promise.reject(new b("BAD_PATH",`File path must be 1 to ${Ut} characters without NUL or backslash.`)),Ht=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new b("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},y=e=>(e.value+=1,`oc-${e.value}`),Gn=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new b("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??(i=>i===t.parent),o=e.requestTimeoutMs??gn,r=new Set,l=new Set,c=new Set,p=new Set,_=new Set,E=new Set,O=new Set,x=new Set,R=new Set,P=new Set,Q=new Set,ae=new Set,ge=[],C=null,ne=null,de=new Set,I=new Set,L=null,M=null,B=!1,ee=new Map,Z=new Map,fe=new Map,re=!1,f={value:0},m=null,se=null,Ae=!1,Pe=!1,Io=null,ke=null,wo=i=>i?{sessionId:i.id,phase:i.busy?"started":"completed"}:null,Ee=i=>{t.parent.postMessage(i,"*")},Co=()=>{re||t.parent===t||ae.size===0||m?.features?.lateGenerateResults!==!0||Ee({channel:U,v:1,type:"generate-late-listen"})},H=(i,a)=>{for(let k of i)try{k(a)}catch(g){console.error(g)}},Mo=i=>{if(!(i instanceof MessageEvent)||!n(i.source))return;let a=Un(i.data);if(!a)return;if(a.type==="workspace"){let g=Z.get(a.payload.subscriptionId);g&&H([g],a.payload.snapshot);return}if(a.type==="shells"){let g=fe.get(a.payload.subscriptionId);g&&H([g],a.payload.snapshot);return}if(a.type==="microphone-audio"){ke?.queue.push(a.payload.samples);return}if(a.type==="microphone-ended"){let g=ke;if(!g)return;ke=null,g.release(),H(g.endedListeners,a.payload.reason);return}if(a.type==="ready"){m=a.payload,se=wo(a.payload.session),H(r,a.payload),H(l,a.payload.directory),H(c,a.payload.session),se&&H(p,se),H(_,a.payload.connection),H(E,a.payload.settings),H(O,a.payload.item),a.payload.block&&H(x,a.payload.block),Co();return}if(a.type==="service-event"){H(R,a.payload);return}if(a.type==="generate-late"){ae.size===0?ge.push(a.payload):H(ae,a.payload);return}if(a.type==="directory"){m&&(m={...m,directory:a.payload.directory}),H(l,a.payload.directory);return}if(a.type==="session"){m&&(m={...m,session:a.payload.session}),a.payload.session?se?.sessionId!==a.payload.session.id&&(se=wo(a.payload.session)):se=null,H(c,a.payload.session);return}if(a.type==="session-lifecycle"){se=a.payload,H(p,a.payload);return}if(a.type==="connection"){m&&(m={...m,connection:a.payload.connection}),H(_,a.payload.connection);return}if(a.type==="settings"){m&&(m={...m,settings:a.payload.settings}),H(E,a.payload.settings);return}if(a.type==="item"){m&&(m={...m,item:a.payload.item}),H(O,a.payload.item);return}if(a.type==="status-control-event"){H(P,a.payload);return}if(a.type==="popover-closed"){H(Q,a.payload);return}if(a.type==="action"){let g=G=>{re||Ee({channel:U,v:1,type:"action-result",id:a.id,payload:G})},D=ne;if(!D){g({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>D(a.payload)).then(()=>g({ok:!0}),G=>{let $=(G instanceof Error?G.message:String(G)).trim();g({ok:!1,error:($||"Action failed.").slice(0,ut)})});return}if(a.type==="file-open"){let g=a.payload;if(M&&qo(M,g))return;M=g,H(de,a.payload);return}if(a.type==="file-saved"){H(I,a.payload.version);return}if(a.type==="file-snapshot"){let g=$=>{re||Ee({channel:U,v:1,type:"file-snapshot-result",id:a.id,payload:$})},D=$=>g({error:($.trim()||"Could not read the edited file.").slice(0,ut)}),G=L;if(!G){D("This extension does not edit files.");return}Promise.resolve().then(()=>G(a.payload.purpose)).then($=>{if(un($)>2e7){D(`The file is over ${2e7} ${"bytes"in $?"bytes":"characters"}.`);return}if($.version.length>256){D(`The snapshot version is over ${256} characters.`);return}g({snapshot:"bytes"in $?{bytes:$.bytes,version:$.version}:{content:$.content,version:$.version}})},$=>D($ instanceof Error?$.message:String($)));return}if(a.type==="resolve"){let g=G=>{Ee({channel:U,v:1,type:"resolve-result",id:a.id,payload:G})},D=C;if(!D){g({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>D(a.payload)).then(G=>g({item:G?nt(G):null}),G=>{let $=(G instanceof Error?G.message:String(G)).trim();g({error:($||"Command failed.").slice(0,ut)})});return}let k=ee.get(a.id);if(k){if(clearTimeout(k.timer),ee.delete(a.id),a.ok){k.resolve(a.payload);return}k.reject(new b(a.code,a.error))}};t.addEventListener("message",Mo),Ee({channel:U,v:1,type:"hello"});let le=(i,a=o)=>re||t.parent===t?Promise.reject(new b("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((k,g)=>{let D=setTimeout(()=>{ee.delete(i.id),g(new b("HOST_TIMEOUT","Host did not answer in time."))},a);ee.set(i.id,{resolve:k,reject:g,timer:D}),Ee(i)}),j=i=>le(i).then(()=>{}),F={channel:U,v:1},rn=i=>{!re&&t.parent!==t&&Ee(i)},Uo=()=>rn({...F,type:"file-save"}),sn=()=>{!re&&t.parent!==t&&Ee({...F,type:"microphone-close",id:y(f)})},Ds=async()=>{if(ke)throw new b("HOST_REJECTED","The microphone is already open in this frame.");if(m?.features?.microphone!==!0)throw new b("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let i=globalThis.AudioContext;if(typeof i!="function")throw new b("UNSUPPORTED","This frame has no Web Audio.");let a=new i;if(a.sampleRate<8e3||a.sampleRate>192e3)throw a.close().catch(()=>{}),new b("UNSUPPORTED",`Audio at ${a.sampleRate} Hz is not supported.`);let k=a.state==="suspended"?a.resume().catch(()=>{}):void 0,g=Vo(Math.round(a.sampleRate/4)),D=a.createScriptProcessor(1024,1,1);D.onaudioprocess=Oe=>g.pull(Oe.outputBuffer.getChannelData(0));let G=a.createMediaStreamDestination();D.connect(G);let $=new Set,et={queue:g,endedListeners:$,release:()=>{D.onaudioprocess=null,D.disconnect(),g.clear();for(let Oe of G.stream.getTracks())Oe.stop();a.close().catch(()=>{})}};ke=et;try{let Oe=await le({...F,type:"microphone-open",id:y(f),payload:{sampleRate:a.sampleRate}},12e4);if(!Oe||!("opened"in Oe)||Oe.opened!==!0)throw new b("HOST_REJECTED","Host did not open the microphone.");if(await k,ke!==et)throw new b("DISCONNECTED","The microphone closed while it was opening.")}catch(Oe){throw ke===et&&(ke=null),et.release(),sn(),Oe}return{stream:G.stream,close:()=>{ke===et&&(ke=null,et.release(),sn())},onEnded:Oe=>($.add(Oe),()=>{$.delete(Oe)})}},No=i=>{!gr(i)||!Js(i)||(i.preventDefault(),Uo())},Lo=i=>{!gr(i)||i.key!=="Escape"||m?.surface!=="popover"||!m.popover||(i.preventDefault(),Ho(m.popover.id,"escape").catch(()=>{}))},yt=()=>{let i=m?.surface==="popover"?m.popover:void 0;if(!i)return;let a=Ae||Pe;Io!==a&&(Io=a,$o(i.id,a).catch(()=>{}))},vt=()=>{m?.surface!=="popover"||Ae||(Ae=!0,yt())},Po=i=>{m?.surface!=="popover"||i.relatedTarget!==null||!Ae||(Ae=!1,yt())},Do=()=>{m?.surface!=="popover"||Pe||(Pe=!0,yt())},Go=()=>{m?.surface!=="popover"||!Pe||(Pe=!1,yt())},we=(i,a=1024)=>{if(!i.trim()||i.length>a)throw new b("HOST_REJECTED",`Identity must contain 1 to ${a} characters.`)},an=async i=>{i.kind!=="projects"&&we(i.projectId);let a=await le({...F,type:"workspace-read",id:y(f),payload:i});if(!a||!("kind"in a)||!("state"in a)||a.kind!==i.kind)throw new b("HOST_REJECTED","Host did not return workspace data.");return a},ln=async(i,a)=>{i.kind!=="projects"&&we(i.projectId);let k=y(f);Z.set(k,a);try{await j({...F,type:"workspace-subscribe",id:y(f),payload:{subscriptionId:k,query:i}})}catch(g){throw Z.delete(k),re||Ee({...F,type:"workspace-unsubscribe",id:y(f),payload:{subscriptionId:k}}),g}return()=>{!Z.delete(k)||re||Ee({...F,type:"workspace-unsubscribe",id:y(f),payload:{subscriptionId:k}})}},Gs=async(i,a)=>{i.kind==="session"&&we(i.sessionId),i.kind==="project"&&we(i.projectId);let k=y(f);fe.set(k,a);try{await j({...F,type:"shells-subscribe",id:y(f),payload:{subscriptionId:k,scope:i}})}catch(g){throw fe.delete(k),re||Ee({...F,type:"shells-unsubscribe",id:y(f),payload:{subscriptionId:k}}),g}return()=>{!fe.delete(k)||re||Ee({...F,type:"shells-unsubscribe",id:y(f),payload:{subscriptionId:k}})}},It=async i=>{if("key"in i&&(i.key.length===0||i.key.length>128))throw new b("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(i.op==="set"&&!tt(i.value))throw new b("HOST_REJECTED","Storage values must be JSON.");if(i.op==="set"&&new TextEncoder().encode(JSON.stringify(i.value)).length>65536)throw new b("HOST_REJECTED","Storage value exceeds 64 KiB.");if(i.scope==="device"&&m?.features?.deviceStorage!==!0)throw new b("UNSUPPORTED","This host does not support device storage.");let a=await le({...F,type:"storage",id:y(f),payload:i});if(!a||!("storage"in a)||a.op!==i.op)throw new b("HOST_REJECTED","Host did not return storage data.");return a},Ho=(i,a)=>m?.features?.popovers!==!0&&!(m?.surface==="popover"&&m.popover?.id===i)?Promise.reject(new b("UNSUPPORTED","This host does not support popovers.")):j({...F,type:"popover-close",id:y(f),payload:a?{id:i,reason:a}:{id:i}}),$o=(i,a)=>m?.features?.popovers!==!0&&!(m?.surface==="popover"&&m.popover?.id===i)?Promise.reject(new b("UNSUPPORTED","This host does not support popovers.")):j({...F,type:"popover-anchor",id:y(f),payload:{id:i,active:a}});return t.addEventListener("keydown",Lo,!0),t.addEventListener("pointerover",vt),t.addEventListener("pointermove",vt),t.addEventListener("pointerout",Po),t.addEventListener("focus",Do),t.addEventListener("blur",Go),{onAction:i=>(ne=i,()=>{ne===i&&(ne=null)}),listProjects:async()=>{let i=await an({kind:"projects"});if(i.kind!=="projects")throw new b("HOST_REJECTED","Expected projects.");return i},listWorktrees:async i=>{let a=await an({kind:"worktrees",projectId:i});if(a.kind!=="worktrees")throw new b("HOST_REJECTED","Expected worktrees.");return a},listSessions:async i=>{let a=await an({kind:"sessions",projectId:i});if(a.kind!=="sessions")throw new b("HOST_REJECTED","Expected sessions.");return a},onProjects:i=>ln({kind:"projects"},a=>{a.kind==="projects"&&i(a)}),onWorktrees:(i,a)=>ln({kind:"worktrees",projectId:i},k=>{k.kind==="worktrees"&&a(k)}),onSessions:(i,a)=>ln({kind:"sessions",projectId:i},k=>{k.kind==="sessions"&&a(k)}),onRunningShells:(i,a)=>Gs(i,a),readShellOutput:async(i,a)=>{we(i,128);let k=a?.cursor;if(k!==void 0&&(!Number.isInteger(k)||k<0))throw new b("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let g=a?.tailBytes;if(g!==void 0&&(!Number.isInteger(g)||g<1||g>65536))throw new b("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let G=await le({...F,type:"shell-output",id:y(f),payload:{shellId:i,cursor:k,tailBytes:g}});if(!G||typeof G.output!="string"||!Number.isFinite(G.cursor))throw new b("HOST_REJECTED","Host did not return shell output.");return G},stopShell:async i=>{if(we(i,128),(await le({...F,type:"shell-stop",id:y(f),payload:{shellId:i}}))?.stopped!==!0)throw new b("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async i=>{we(i),await j({...F,type:"open-session",id:y(f),payload:{sessionId:i}})},storage:{get:async(i,a)=>{let k=Ht(a),g={op:"get",key:i};k&&(g.scope=k);let D=await It(g);return D.op==="get"&&D.found?D.value:void 0},set:async(i,a,k)=>{let g=Ht(k),D={op:"set",key:i,value:a};g&&(D.scope=g),await It(D)},delete:async(i,a)=>{let k=Ht(a),g={op:"delete",key:i};k&&(g.scope=k),await It(g)},keys:async i=>{let a=Ht(i),k={op:"keys"};a&&(k.scope=a);let g=await It(k);if(g.op!=="keys")throw new b("HOST_REJECTED","Expected storage keys.");return g.keys}},onReady:i=>(r.add(i),m&&i(m),()=>{r.delete(i)}),onDirectory:i=>(l.add(i),m&&i(m.directory),()=>{l.delete(i)}),onSession:i=>(c.add(i),m&&i(m.session),()=>{c.delete(i)}),onSessionLifecycle:i=>(p.add(i),se&&i(se),()=>{p.delete(i)}),onConnection:i=>(_.add(i),m&&i(m.connection),()=>{_.delete(i)}),onSettings:i=>(E.add(i),m&&i(m.settings),()=>{E.delete(i)}),onItem:i=>(O.add(i),m&&i(m.item),()=>{O.delete(i)}),onBlock:i=>(x.add(i),m?.block&&i(m.block),()=>{x.delete(i)}),onServiceEvent:i=>(R.add(i),()=>{R.delete(i)}),onStatusControl:i=>(P.add(i),()=>{P.delete(i)}),onPopoverClosed:i=>(Q.add(i),()=>{Q.delete(i)}),setStatusControls:i=>m?.features?.statusControls!==!0?Promise.reject(new b("UNSUPPORTED","This host does not support status controls.")):zo(i)?j({...F,type:"status-controls",id:y(f),payload:{controls:i}}):Promise.reject(new b("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:i=>m?.features?.popovers!==!0?Promise.reject(new b("UNSUPPORTED","This host does not support popovers.")):En(i)?j({...F,type:"popover-open",id:y(f),payload:i}):Promise.reject(new b("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:Ho,setPopoverAnchorActive:$o,onResolve:i=>(C=i,()=>{C===i&&(C=null)}),toast:i=>{let a=i.message.trim();return!a||a.length>Ct?Promise.reject(new b("HOST_REJECTED",`Toast message must contain 1 to ${Ct} characters.`)):i.copy&&i.copy!==!0&&(!i.copy.text.length||i.copy.text.length>Mt)?Promise.reject(new b("HOST_REJECTED",`Toast copy text must contain 1 to ${Mt} characters.`)):j({channel:U,v:1,type:"toast",id:y(f),payload:{...i,message:a}})},openUrl:i=>j({channel:U,v:1,type:"open-url",id:y(f),payload:{url:i}}),...tr(j,()=>y(f),i=>Promise.reject(new b("HOST_REJECTED",i))),answerBlock:i=>j({channel:U,v:1,type:"block-answer",id:y(f),payload:{text:i.trim().slice(0,Tn)}}),openSurface:i=>j({channel:U,v:1,type:"open-surface",id:y(f),payload:{surfaceId:i}}),writeClipboard:i=>j({channel:U,v:1,type:"clipboard-write",id:y(f),payload:{text:i}}),compose:i=>j({channel:U,v:1,type:"compose",id:y(f),payload:i}),attach:i=>j({channel:U,v:1,type:"attach",id:y(f),payload:nt(i)}),startSession:async i=>{i.projectId!==void 0&&we(i.projectId);let a=i.worktree;a&&a!==!0&&(a.kind==="existing"?we(a.directory):(a.name!==void 0&&we(a.name,200),a.baseBranch!==void 0&&we(a.baseBranch,200)));let k=await le({channel:U,v:1,type:"start-session",id:y(f),payload:xn(i)},e.requestTimeoutMs??18e4);if(!hn(k))throw new b("HOST_REJECTED","Host did not return a session.");return k},prompt:i=>le({channel:U,v:1,type:"prompt",id:y(f),payload:An(i)}).then(a=>{if(!Sn(a))throw new b("HOST_REJECTED","Host did not return a prompt result.");return a}),sessionLink:i=>j({channel:U,v:1,type:"session-link",id:y(f),payload:nt(i)}),close:()=>j({channel:U,v:1,type:"close",id:y(f)}),oauthStart:()=>j({channel:U,v:1,type:"oauth-start",id:y(f)}),oauthDisconnect:()=>j({channel:U,v:1,type:"oauth-disconnect",id:y(f)}),request:i=>(Pt(i.path)?le({channel:U,v:1,type:"request",id:y(f),payload:i}):kr()).then(a=>{if(!Dt(a))throw new b("HOST_REJECTED","Host request result was empty.");return a}),serviceRequest:i=>(Pt(i.path)?le({channel:U,v:1,type:"service-request",id:y(f),payload:i}):kr()).then(a=>{if(!Dt(a))throw new b("HOST_REJECTED","Host service request result was empty.");return a}),serviceStatus:()=>le({channel:U,v:1,type:"service-status",id:y(f)}).then(i=>{if(!yn(i))throw new b("HOST_REJECTED","Host did not return service status.");return i}),readFile:i=>(ot(i)?le({channel:U,v:1,type:"file-read",id:y(f),payload:{path:i}}):Gt()).then(a=>{if(!vn(a))throw new b("HOST_REJECTED","Host did not return file content.");return a}),writeFile:(i,a)=>ot(i)?a.length>Nt?Promise.reject(new b("FILE_TOO_LARGE",`Content is over ${Nt} characters.`)):le({channel:U,v:1,type:"file-write",id:y(f),payload:{path:i,content:a}}).then(k=>{if(!In(k))throw new b("HOST_REJECTED","Host did not confirm the write.");return k}):Gt(),listDir:i=>(ot(i)?le({channel:U,v:1,type:"file-list",id:y(f),payload:{path:i}}):Gt()).then(a=>{if(!wn(a))throw new b("HOST_REJECTED","Host did not return directory entries.");return a}),stat:i=>(ot(i)?le({channel:U,v:1,type:"file-stat",id:y(f),payload:{path:i}}):Gt()).then(a=>{if(!Cn(a))throw new b("HOST_REJECTED","Host did not return file status.");return a}),generate:i=>{let a=i.prompt.trim(),k=i.system?.trim();if(a.length===0||a.length>qe)return Promise.reject(new b("HOST_REJECTED",`Prompt must be 1 to ${qe} characters.`));if(k!==void 0&&(k.length===0||k.length>Lt))return Promise.reject(new b("HOST_REJECTED",`System prompt must be 1 to ${Lt} characters.`));let g=i.maxOutputTokens===void 0?void 0:Math.min(kn,Math.max(1,Math.floor(i.maxOutputTokens)));if(g!==void 0&&!Number.isFinite(g))return Promise.reject(new b("HOST_REJECTED","maxOutputTokens must be a number."));let D={prompt:a};return k!==void 0&&(D.system=k),g!==void 0&&(D.maxOutputTokens=g),le({channel:U,v:1,type:"generate",id:y(f),payload:D},e.requestTimeoutMs??bn).then(G=>{if(!Mn(G))throw new b("HOST_REJECTED","Host did not return generated text.");return G})},onLateGenerateResult:i=>{ae.add(i);for(let a of ge.splice(0))H([i],a);return Co(),()=>{ae.delete(i)}},openMicrophone:Ds,setBadge:i=>j({channel:U,v:1,type:"badge",id:y(f),payload:{count:On(i)}}),setHeight:i=>j({channel:U,v:1,type:"resize",id:y(f),payload:{height:Rn(i)}}),onFileOpen:i=>(de.add(i),B||(B=!0,t.addEventListener("keydown",No,!0)),M&&i(M),()=>{de.delete(i)}),onFileSnapshot:i=>(L=i,()=>{L===i&&(L=null)}),onFileSaved:i=>(I.add(i),()=>{I.delete(i)}),reportFileChange:i=>rn({...F,type:"file-change",payload:{dirty:i.dirty,edited:i.edited}}),requestFileSave:Uo,reportFileUnsupported:()=>rn({...F,type:"file-unsupported"}),dispose:()=>{for(let i of Z.keys())Ee({...F,type:"workspace-unsubscribe",id:y(f),payload:{subscriptionId:i}});Z.clear();for(let i of fe.keys())Ee({...F,type:"shells-unsubscribe",id:y(f),payload:{subscriptionId:i}});fe.clear(),ke&&(sn(),ke.release(),ke=null),re=!0,C=null,ne=null,L=null,de.clear(),I.clear(),B&&t.removeEventListener("keydown",No,!0),t.removeEventListener("message",Mo),t.removeEventListener("keydown",Lo,!0),t.removeEventListener("pointerover",vt),t.removeEventListener("pointermove",vt),t.removeEventListener("pointerout",Po),t.removeEventListener("focus",Do),t.removeEventListener("blur",Go);for(let i of ee.values())clearTimeout(i.timer),i.reject(new b("HOST_UNAVAILABLE","Host client was disposed."));ee.clear(),r.clear(),l.clear(),c.clear(),p.clear(),_.clear(),E.clear(),O.clear(),x.clear(),R.clear(),P.clear(),Q.clear(),ae.clear(),ge.length=0}}};var yr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Fa=new Set(yr);var Ys=10*6e4;var Qs=10*6e4;var Zs=10*6e4;var ei=10*6e4;var vr=["none","agent","user"];var za=new Set(vr);var ti=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],ni=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ir=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of ti)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of ni){let l=e.tokens[r]??"";t.style.setProperty(n,l),t.style.setProperty(o,l)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},Hn=(e,t)=>{Ir(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var oi={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},V=(e,t)=>`var(--${e}, var(--oc-${oi[e]}, ${t}))`,Ge=V("surface-background","transparent"),Vt=V("surface-elevated","transparent"),rt=V("surface-elevated-foreground","inherit"),be=V("surface-foreground","inherit"),K=V("surface-muted-foreground","gray"),ri=V("surface-muted","transparent"),Je=V("interactive-border","currentColor"),_e=V("interactive-hover","transparent"),Ye=V("interactive-active","transparent"),$n=V("interactive-selection","transparent"),Vn=V("interactive-selection-foreground","inherit"),De=V("primary","currentColor"),Xn=V("primary-text","inherit"),Bn=V("error-text","inherit"),si=V("font-sans","inherit"),Fn=V("font-mono","monospace"),Ur=V("radius","9px"),Kn=`calc(${Ur} - 2px)`,wr=`calc(${Ur} - 4px)`,z=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,Cr=`background-image: linear-gradient(${_e}, ${_e});`,zn=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Wn="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Mr="box-shadow: var(--oc-sdk-lit);",jn=`inset 0 0.5px 0 0 ${z(be,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ii=`
:root {
  --oc-sdk-edge: ${z(be,16)};
  --oc-sdk-field-bg: ${Vt};
  --oc-sdk-raised-bg: ${Ge};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${z(be,14)};
  --oc-sdk-field-bg: ${z(Ge,50,Vt)};
  --oc-sdk-raised-bg: ${Vt};
  --oc-sdk-field-lift: ${jn};
  --oc-sdk-raised-lift: ${jn};
  --oc-sdk-lit: ${jn};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,$t=e=>{let t=V(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${V(`${e}-text`,"inherit")}; }`},u=e=>`calc(${e}rem / 14)`,ai=`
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
`,Nr=`${ii}
.oc-sdk { color: ${be}; font-family: ${si}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Cr} }
.oc-sdk-mono { font-family: ${Fn}; }
.oc-sdk-muted { color: ${K}; }
${$t("success")}${$t("warning")}${$t("error")}${$t("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${De}; --oc-sdk-tone-text: ${Xn}; }

.oc-sdk-btn { border-radius: ${Kn}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${wr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Xn}; background: ${z(De,10,Ge)}; border-color: ${z(De,12)}; ${Mr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${z(De,16,Ge)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${z(De,22,Ge)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${ri}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${_e}, ${_e}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${rt}; ${Wn} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${_e}, ${_e}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ye}, ${Ye}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${_e}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ye}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${V("status-error","red")}; color: ${Bn}; background: ${z("var(--oc-sdk-tone)",7,Ge)}; border-color: ${z("var(--oc-sdk-tone)",12)}; ${Mr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${z("var(--oc-sdk-tone)",9,Ge)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${z("var(--oc-sdk-tone)",11,Ge)}; box-shadow: none; }

.oc-sdk-field-note { color: ${K}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Bn}; }
.oc-sdk-input { border-radius: ${Kn}; background: var(--oc-sdk-field-bg); color: ${rt}; ${zn("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${K}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${_e}, ${_e}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${zn(z(be,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${zn(V("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Fn}; }

.oc-sdk-search-icon { color: ${K}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${De}; }
.oc-sdk-search-clear { border-radius: ${wr}; color: ${K}; }
.oc-sdk-search-clear:hover { background: ${_e}; color: ${be}; }

.oc-sdk-trigger { border-radius: ${Kn}; background: var(--oc-sdk-raised-bg); color: ${rt}; ${Wn} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${_e}, ${_e}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ye}, ${Ye}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${K}; }
.oc-sdk-trigger-chevron { color: ${K}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${rt}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Vt}; background-clip: padding-box; color: ${rt}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${_e}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${$n}; color: ${Vn}; }
.oc-sdk-option-check { color: ${be}; }
.oc-sdk-option[data-destructive="true"] { color: ${Bn}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${z(V("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${K}; }
.oc-sdk-popup-empty { color: ${K}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Je}; border-radius: 4px; color: ${be}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${z(be,60,Je)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Je}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ge}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${De}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Cr} }
.oc-sdk-check-desc { color: ${K}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${z(be,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${K}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${be}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Vn}; background: ${$n}; border-color: ${Je}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${rt}; background: var(--oc-sdk-raised-bg); ${Wn} }
.oc-sdk-tab-count { color: ${K}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${z(be,6)}; color: ${K}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${z("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${_e}; }
.oc-sdk-row[aria-selected="true"] { background: ${$n}; color: ${Vn}; }
.oc-sdk-row-lead { font-family: ${Fn}; color: ${K}; }
.oc-sdk-row-sub { color: ${K}; }
.oc-sdk-row-meta { color: ${K}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${K}; }

.oc-sdk-empty-body { color: ${K}; }

.oc-sdk-spinner { color: ${K}; }
.oc-sdk-spinner-ring { border-color: ${Je}; border-top-color: ${De}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${z("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${K}; }

.oc-sdk-separator { color: ${K}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${z(Je,40)}; }

.oc-sdk-progress-label { color: ${K}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${z(be,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${De}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${V("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${V("success-text","inherit")}; }

.oc-sdk-text a { color: ${Xn}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${z(Je,60)}; }
`,q=`
${cn}
${ai}
${Nr}`;var Lr="oc-sdk-ui-style",ze=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},J=e=>{let t=document.getElementById(Lr);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}dn(document);let n=document.createElement("style");n.id=Lr,n.textContent=e,document.head.appendChild(n)},w=(e,t)=>{let n=document.createElement(e);return t&&(n.className=t),n},Re=e=>{let t=w("button",e);return t.type="button",t},pe=(e,t)=>{let n=t??"";e.textContent!==n&&(e.textContent=n)},Me=(e,t,n)=>{n==null||n===""?e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)},Pr=(e,t)=>{let n=o=>{o.target instanceof Node&&e.contains(o.target)||t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var li=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ue=(e,t)=>{J(q);let n=t,o=Re("oc-sdk oc-sdk-btn"),r=li(),l=document.createElement("span");o.append(l),e.append(o);let c=()=>{o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=!!n.disabled||!!n.loading,o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o?o.prepend(r):!n.loading&&r.parentNode===o&&r.remove(),pe(l,n.label)},p=()=>{n.disabled||n.loading||n.onClick()};return o.addEventListener("click",p),c(),{update:_=>{n={...n,..._},c()},dispose:()=>{o.removeEventListener("click",p),o.remove()}}};var Dr="http://www.w3.org/2000/svg",ci={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},Ne=(e,t,n)=>{let o=document.createElementNS(Dr,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("width",String(t)),o.setAttribute("height",String(t)),o.style.width=u(t),o.style.height=u(t),o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),n&&o.setAttribute("class",n);let r=document.createElementNS(Dr,"path");return r.setAttribute("d",ci[e]),o.append(r),o};var qn=(e,t)=>{J(q);let n=t,o=w("div","oc-sdk oc-sdk-search"),r=w("input","oc-sdk-input");r.type="text",r.spellcheck=!1,r.autocomplete="off",r.setAttribute("role","searchbox");let l=Re("oc-sdk-search-clear");l.append(Ne("close",14)),l.tabIndex=-1,o.append(Ne("search",16,"oc-sdk-search-icon"),r,l),e.append(o);let c=()=>{let O=n.placeholder??"Search";Me(r,"placeholder",O),r.setAttribute("aria-label",n.label??O),l.setAttribute("aria-label","Clear search"),r.value!==n.value&&(r.value=n.value),o.dataset.active=n.value.trim()===""?"false":"true"},p=()=>{n.value!==""&&n.onChange(""),r.focus()},_=()=>{n.onChange(r.value)},E=O=>{O.key==="Escape"&&r.value!==""&&(O.preventDefault(),p())};return r.addEventListener("input",_),r.addEventListener("keydown",E),l.addEventListener("click",p),c(),n.autofocus&&r.focus(),{update:O=>{n={...n,...O},c()},dispose:()=>{r.removeEventListener("input",_),r.removeEventListener("keydown",E),l.removeEventListener("click",p),o.remove()}}};var He=(e,t="vertical")=>{let[n,o]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===o||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},We=(e,t,n)=>{let o=e.filter(_=>!_.disabled);if(o.length===0)return null;let r=o[0],l=o[o.length-1];if(n==="first"||!r||!l)return r?.id??null;if(n==="last")return l.id;let c=o.findIndex(_=>_.id===t);return c===-1?n==="next"?r.id:l.id:o[Math.min(o.length-1,Math.max(0,c+(n==="next"?1:-1)))]?.id??null};var Gr=(e,t)=>`${e}-${t??""}`,Xt=(e,t,n,o)=>{let r=Re("oc-sdk-option");r.id=Gr(e,n.id),r.setAttribute("role",t),r.tabIndex=-1,r.disabled=!!n.disabled,t==="option"&&r.setAttribute("aria-selected",n.selected?"true":"false"),r.dataset.destructive=n.destructive?"true":"false";let l=w("span","oc-sdk-option-label");if(l.textContent=n.label,r.append(l),n.hint){let c=w("span","oc-sdk-option-hint");c.textContent=n.hint,r.append(c)}if(t==="option"){r.dataset.mark="check";let c=w("span","oc-sdk-option-check");c.append(Ne("check",14)),r.append(c)}return r.addEventListener("pointerenter",o.hover),r.addEventListener("click",o.pick),r},Bt=(e,t,n,o)=>{let r=Gr(n,o);for(let l of Array.from(e.children))l instanceof HTMLElement&&l.classList.contains("oc-sdk-option")&&(l.dataset.active=l.id===r?"true":"false");Me(t,"aria-activedescendant",o?r:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var di=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let o=e.offsetHeight,r=window.innerHeight-n.bottom-8;o>r&&n.top-8>r&&(e.style.top=`${Math.max(8,Math.round(n.top-4-o))}px`);let l=n.left+e.offsetWidth-window.innerWidth+8;l>0&&(e.style.left=`${Math.max(8,Math.round(n.left-l))}px`)},Ft=(e,t,n,o)=>{e.append(n),di(n,t);let r=Pr(e,o),l=()=>{o()},c=p=>{p.target instanceof Node&&n.contains(p.target)||o()};return window.addEventListener("resize",l),window.addEventListener("scroll",c,!0),()=>{r(),window.removeEventListener("resize",l),window.removeEventListener("scroll",c,!0),n.remove()}};var Hr=(e,t)=>{let n=t.trim().toLowerCase();return n?e.filter(o=>o.label.toLowerCase().includes(n)||o.id.toLowerCase().includes(n)):[...e]},pi=0,ft=(e,t)=>{J(q);let n=t,o=`oc-sdk-select-${pi+=1}`,r=w("div","oc-sdk oc-sdk-select"),l=w("span","oc-sdk-field-label");l.id=`${o}-label`;let c=Re("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",l.id);let p=w("span","oc-sdk-trigger-value");c.append(p,Ne("chevron",14,"oc-sdk-trigger-chevron")),r.append(l,c),e.append(r);let _="",E=null,O=null,x=w("div","oc-sdk oc-sdk-popup"),R=w("div","oc-sdk-popup-search"),P=w("input","oc-sdk-input");P.type="text",P.autocomplete="off",R.append(P);let Q=w("div");Q.setAttribute("role","listbox"),Q.tabIndex=-1,x.append(Q);let ae=()=>Hr(n.options,n.searchable?_:""),ge=()=>n.searchable?P:Q,C=f=>{E=f,Bt(Q,ge(),o,f)},ne=()=>{ze(Q);let f=ae();if(f.length===0){let m=w("div","oc-sdk-popup-empty");m.textContent="No matches",Q.append(m)}for(let m of f)Q.append(Xt(o,"option",{...m,selected:m.id===n.value},{hover:()=>C(m.id),pick:()=>L(m.id)}));C(f.some(m=>m.id===E)?E:f[0]?.id??null)},de=()=>{let f=O;O=null,f?.(),_="",P.value="",c.setAttribute("aria-expanded","false")},I=()=>{O||n.disabled||(E=n.value,P.placeholder=n.searchPlaceholder??"Search",n.searchable?x.prepend(R):R.remove(),ne(),O=Ft(r,c,x,de),c.setAttribute("aria-expanded","true"),ge().focus())},L=f=>{de(),c.focus(),f!==n.value&&n.onChange(f)},M=()=>{O?de():I()},B=f=>{!O&&He(f)&&(f.preventDefault(),I())},ee=f=>{let m=He(f);m?(f.preventDefault(),C(We(ae(),E,m))):f.key==="Enter"?(f.preventDefault(),E&&L(E)):f.key==="Escape"?(f.preventDefault(),de(),c.focus()):n.searchable&&f.target!==P&&f.key.length===1&&!f.ctrlKey&&!f.metaKey&&P.focus()},Z=()=>{_=P.value,ne()},fe=f=>{O&&!(f.relatedTarget instanceof Node&&r.contains(f.relatedTarget))&&de()},re=()=>{pe(l,n.label),l.hidden=!n.label;let f=n.options.find(m=>m.id===n.value);pe(p,f?.label??n.placeholder??"Select"),p.dataset.empty=f?"false":"true",c.disabled=!!n.disabled,O&&ne()};return c.addEventListener("click",M),c.addEventListener("keydown",B),x.addEventListener("keydown",ee),P.addEventListener("input",Z),r.addEventListener("focusout",fe),re(),{update:f=>{n={...n,...f},re()},dispose:()=>{de(),c.removeEventListener("click",M),c.removeEventListener("keydown",B),x.removeEventListener("keydown",ee),P.removeEventListener("input",Z),r.removeEventListener("focusout",fe),r.remove()}}};var Jn=(e,t)=>{J(q);let n=t,o=w("div","oc-sdk oc-sdk-tabs");o.setAttribute("role","tablist"),e.append(o);let r=()=>{ze(o),o.dataset.track=n.trackBackground?"true":"false";for(let c of n.items){let p=Re("oc-sdk-tab");p.setAttribute("role","tab");let _=c.id===n.activeId;p.setAttribute("aria-selected",_?"true":"false"),p.tabIndex=_?0:-1,p.dataset.id=c.id;let E=w("span");if(E.textContent=c.label,p.append(E),c.count!==void 0){let O=w("span","oc-sdk-tab-count");O.textContent=String(c.count),p.append(O)}p.addEventListener("click",()=>{c.id!==n.activeId&&n.onChange(c.id)}),o.append(p)}},l=c=>{let p=He(c,"horizontal");if(!p)return;let _=We(n.items,n.activeId,p);if(_&&_!==n.activeId){c.preventDefault(),n.onChange(_);let E=o.querySelector(`[data-id="${CSS.escape(_)}"]`);E instanceof HTMLElement&&E.focus()}};return o.addEventListener("keydown",l),r(),{update:c=>{n={...n,...c},r()},dispose:()=>{o.removeEventListener("keydown",l),o.remove()}}};var Yn=(e,t)=>{Me(e,"data-tone",t&&t!=="neutral"?t:null)};var ui=e=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,Qn=(e,t)=>{J(q);let n=t,o=w("div","oc-sdk oc-sdk-progress"),r=w("div","oc-sdk-progress-label"),l=w("span"),c=w("span","oc-sdk-progress-value"),p=w("span"),_=Ne("check",14);c.append(_,p),r.append(l,c);let E=w("div","oc-sdk-progress-track");E.setAttribute("role","progressbar"),E.setAttribute("aria-valuemin","0"),E.setAttribute("aria-valuemax","100");let O=w("div","oc-sdk-progress-fill");E.append(O),o.append(r,E),e.append(o);let x=()=>{let R=ui(n.value);Yn(O,n.tone),O.style.transform=`scaleX(${R/100})`,E.setAttribute("aria-valuenow",String(R)),n.label?E.setAttribute("aria-label",n.label):E.removeAttribute("aria-label"),pe(l,n.label),pe(p,`${R}%`);let P=R===100&&(!n.tone||n.tone==="neutral");Me(o,"data-done",P?"true":null),_.style.display=P?"":"none",r.hidden=!n.label};return x(),{update:R=>{n={...n,...R},x()},dispose:()=>{o.remove()}}};var $r=e=>e.filter(t=>!("separator"in t)),fi=0,Zn=(e,t)=>{J(q);let n=t,o=`oc-sdk-menu-${fi+=1}`,r=w("div","oc-sdk oc-sdk-menu");e.append(r);let l=w("div","oc-sdk oc-sdk-popup");l.setAttribute("role","menu"),l.tabIndex=-1;let c=null,p=null,_=Ue(r,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{c?R():P()}}),E=r.querySelector("button");E?.setAttribute("aria-haspopup","menu");let O=C=>{p=C,Bt(l,l,o,C)},x=()=>{ze(l);for(let C of n.items){if("separator"in C){let ne=w("div","oc-sdk-separator");ne.dataset.labeled="false",l.append(ne);continue}l.append(Xt(o,"menuitem",C,{hover:()=>O(C.id),pick:()=>Q(C.id)}))}O($r(n.items).some(C=>C.id===p)?p:null)},R=()=>{let C=c;c=null,C?.(),p=null,E?.setAttribute("aria-expanded","false")},P=()=>{c||!E||(x(),c=Ft(r,E,l,R),E.setAttribute("aria-expanded","true"),l.focus())},Q=C=>{R(),E?.focus(),n.onSelect(C)},ae=C=>{let ne=He(C);ne?(C.preventDefault(),O(We($r(n.items),p,ne))):C.key==="Enter"||C.key===" "?(C.preventDefault(),p&&Q(p)):C.key==="Escape"&&(C.preventDefault(),R(),E?.focus())},ge=C=>{c&&!(C.relatedTarget instanceof Node&&r.contains(C.relatedTarget))&&R()};return l.addEventListener("keydown",ae),r.addEventListener("focusout",ge),{update:C=>{n={...n,...C},_.update({label:n.label,variant:n.variant,size:n.size}),c&&x()},dispose:()=>{R(),l.removeEventListener("keydown",ae),r.removeEventListener("focusout",ge),_.dispose(),r.remove()}}};var Ei=/^[a-z0-9][a-z0-9-]{0,63}$/,_i=new Set(["all","new"]),me=class extends Error{constructor(t){super(t),this.name="GroupFileError"}},mi=[{id:"macos-ui",name:"macOS UI",skillIds:["appkit-interop","swiftui-patterns","window-management","liquid-glass","view-refactor"]},{id:"macos-build",name:"macOS \u6784\u5EFA",skillIds:["build-run-debug","test-triage","swiftpm-macos","signing-entitlements","packaging-notarization","telemetry"]},{id:"reverse",name:"\u9006\u5411\u5DE5\u7A0B",skillIds:["reverse-engineering-unpacking","kuna-decompiler","reverse-engineer-anything"]},{id:"cloudflare",name:"Cloudflare",skillIds:["cloudflare","workers-best-practices","wrangler"]},{id:"video",name:"\u89C6\u9891",skillIds:["yichen-jianying-edit"]},{id:"browser",name:"\u6D4F\u89C8\u5668",skillIds:["browser-skill"]}],Ti=()=>mi.map(e=>({...e,skillIds:[...e.skillIds]})),Kt=e=>{let t=new Set(e.map(r=>r.id)),n=new Set(e.map(r=>r.name.trim().toLowerCase())),o=Ti().filter(r=>{let l=r.name.toLowerCase();return t.has(r.id)||n.has(l)?!1:(t.add(r.id),n.add(l),!0)});return{groups:[...e,...o],added:o}},eo=(e,t,n)=>{let o=t+n;if(t<0||t>=e.length||o<0||o>=e.length)return[...e];let r=[...e],[l]=r.splice(t,1);return r.splice(o,0,l),r},Vr=e=>{if(!e||typeof e!="object"||Array.isArray(e))throw new me("\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E");let t=e;if(t.version!==1)throw new me("\u5206\u7EC4\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301");if(!Array.isArray(t.groups))throw new me("\u5206\u7EC4\u5217\u8868\u683C\u5F0F\u4E0D\u6B63\u786E");if(t.groups.length>50)throw new me("\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 50 \u4E2A");let n=[],o=new Set,r=new Set;for(let[l,c]of t.groups.entries()){if(!c||typeof c!="object"||Array.isArray(c))throw new me(`\u7B2C ${l+1} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E`);let p=c;if(typeof p.id!="string"||!Ei.test(p.id)||_i.has(p.id))throw new me(`\u7B2C ${l+1} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548`);if(o.has(p.id))throw new me(`\u5206\u7EC4 ID \u91CD\u590D\uFF1A${p.id}`);let _=typeof p.name=="string"?p.name.trim():"";if(!_||_.length>40||/[\u0000-\u001f\u007f]/.test(_))throw new me(`\u7B2C ${l+1} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-40 \u4E2A\u5B57\u7B26`);let E=_.toLowerCase();if(r.has(E))throw new me(`\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A${_}`);if(!Array.isArray(p.skillIds))throw new me(`\u5206\u7EC4\u300C${_}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E`);if(p.skillIds.length>200)throw new me(`\u5206\u7EC4\u300C${_}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 200 \u4E2A`);let O=[],x=new Set;for(let R of p.skillIds){if(typeof R!="string"||!R||R.length>128)throw new me(`\u5206\u7EC4\u300C${_}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID`);x.has(R)||(x.add(R),O.push(R))}o.add(p.id),r.add(E),n.push({id:p.id,name:_,skillIds:O})}return{version:1,groups:n}};var hi=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,Si=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return hi(e);case"all":default:return!0}},to=(e,t,n)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,n?.nameZh??"",n?.descriptionZh??"",...e.warnings].join(" ").toLowerCase().includes(o):!0},Xr=(e,t)=>{let n=e.filter(o=>Si(o,t.stateFilter)&&to(o,t.query,t.getTranslation?.(o)));return t.sortMode==="tokens"?[...n].sort((o,r)=>r.estimatedTokens!==o.estimatedTokens?r.estimatedTokens-o.estimatedTokens:o.name.localeCompare(r.name,void 0,{sensitivity:"base"})||o.id.localeCompare(r.id)):n};var zt=["\u4F60\u662F\u6280\u672F\u6587\u6863\u7FFB\u8BD1\u3002\u628A\u8F93\u5165\u7684\u6280\u80FD\u540D\u79F0\u548C\u63CF\u8FF0\u7FFB\u8BD1\u6210\u7B80\u4F53\u4E2D\u6587\u3002","\u4FDD\u7559\u6280\u80FD ID\u3001\u547D\u4EE4\u3001\u6587\u4EF6\u8DEF\u5F84\u3001\u4EE3\u7801\u3001\u4EA7\u54C1\u540D\u548C\u6280\u672F\u4E13\u6709\u540D\u8BCD\uFF0C\u4E0D\u8981\u7FFB\u8BD1\u4EE3\u7801\u5757\u3002","\u4E0D\u8981\u6DFB\u52A0\u89E3\u91CA\u3001\u6807\u9898\u6216 Markdown\u3002",'\u53EA\u8F93\u51FA JSON\uFF1A{"items":[{"id":"\u539F\u6837 ID","nameZh":"\u4E2D\u6587\u540D\u79F0","descriptionZh":"\u4E2D\u6587\u63CF\u8FF0"}]}'].join(""),st=e=>{let t=JSON.stringify(e.map(n=>({id:n.id,name:n.name,description:n.description,...n.hash?{hash:n.hash}:{},...n.requestToken?{requestToken:n.requestToken}:{}})));if(t.length>qe)throw new Error(`\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 ${qe} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002`);return t},Br=e=>{let t=[],n=[];for(let o of e){st([o]);let r=n.length<4;if(r)try{st([...n,o])}catch{r=!1}r||(t.push(n),n=[]),n.push(o)}return n.length&&t.push(n),t},Fr=(e,t,n)=>{let o=new Map;try{let l=JSON.parse(e);if(!Array.isArray(l))return{};for(let c of l){if(!c||typeof c!="object"||typeof c.id!="string"||typeof c.name!="string"||typeof c.description!="string"||typeof c.hash!="string"||!c.hash||typeof c.requestToken!="string"||!c.requestToken||o.has(c.id))return{};o.set(c.id,c)}}catch{return{}}let r={};for(let l of gi(t)){let c=o.get(l.id),p=n.find(_=>_.id===l.id);!c||!p||c.name!==p.name||c.description!==p.description||c.hash!==p.contentHash||Object.defineProperty(r,l.id,{value:{hash:c.hash,requestToken:c.requestToken,nameZh:l.nameZh,descriptionZh:l.descriptionZh,updatedAt:Date.now()},enumerable:!0,configurable:!0})}return r},gi=e=>{let t=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"").trim(),n=t.indexOf("{"),o=t.lastIndexOf("}");if(n<0||o<=n)return[];t=t.slice(n,o+1);let r;try{r=JSON.parse(t)}catch{return[]}let l=r&&typeof r=="object"?r:null,c=Array.isArray(r)?r:Array.isArray(l?.items)?l.items:[],p=[];for(let _ of c){if(!_||typeof _!="object")continue;let E=_;typeof E.id!="string"||!E.id||E.id.length>128||typeof E.nameZh!="string"||!E.nameZh.trim()||typeof E.descriptionZh=="string"&&p.push({id:E.id,nameZh:E.nameZh.trim().slice(0,300),descriptionZh:E.descriptionZh.trim().slice(0,8e3)})}return p};function Kr(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",o=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;r.hasAttribute("data-oc-scrolling")||r.setAttribute("data-oc-scrolling","");let l=n.get(r);l!==void 0&&clearTimeout(l),n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var zr=`:root {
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
`;var Wr=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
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
`;var jr=()=>typeof navigator<"u"&&navigator.language?navigator.language:"en",qr=e=>(e??"").toLowerCase().startsWith("zh")?"zh":"en",xi=(e,t)=>t?e.replace(/\{(\w+)\}/g,(n,o)=>Object.prototype.hasOwnProperty.call(t,o)?String(t[o]):n):e;var Jr=(e,t=jr())=>{let n=t||"en",o=qr(n);return{t:(l,c)=>xi(o==="zh"?l:e[l]??l,c),get language(){return o},get locale(){return n},setLocale(l){let c=l||jr(),p=qr(c);return n=c,p===o?!1:(o=p,!0)}}},no=e=>{document.documentElement.lang=e.language==="zh"?"zh-CN":"en"};var Yr={\u6280\u80FD\u5F00\u5173:"Skills",\u91CD\u65B0\u626B\u63CF:"Rescan",\u5168\u90E8\u542F\u7528:"Enable all",\u5168\u90E8\u5173\u95ED:"Disable all",\u6280\u80FD\u8BF4\u660E\u8BED\u8A00:"Skill description language",\u7FFB\u8BD1:"Translate",\u4E2D\u6587\u8BD1\u6587:"Chinese",\u7FFB\u8BD1\u672A\u8BD1\u9879:"Translate missing",\u8865\u5145\u7FFB\u8BD1:"Translate missing",\u539F\u6587:"Original",\u7F16\u8F91\u5206\u7EC4:"Edit groups",\u5173\u95ED\u7F16\u8F91:"Close editor","\u641C\u7D22\u540D\u79F0\u6216 ID":"Search name or ID","\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09":"Search name, description, or ID (press / to focus)",\u641C\u7D22\u6280\u80FD:"Search skills",\u72B6\u6001\u7B5B\u9009:"Filter by status",\u5168\u90E8\u72B6\u6001:"All states",\u5DF2\u542F\u7528:"Enabled",\u5DF2\u5173\u95ED:"Disabled",\u51B2\u7A81\u4E0E\u63D0\u793A:"Needs attention",\u6392\u5E8F\u65B9\u5F0F:"Sort order",\u9ED8\u8BA4\u987A\u5E8F:"Default order","Token \u964D\u5E8F":"Tokens (high to low)",\u91CD\u7F6E\u7B5B\u9009:"Reset filters","\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u6216\u8C03\u6574\u72B6\u6001\u7B5B\u9009\u6761\u4EF6\u3002":"Try another search term or change the status filter.","~{tokens} tok":"~{tokens} tok",\u5C55\u5F00\u8BF4\u660E:"Show more",\u6536\u8D77\u8BF4\u660E:"Show less",\u66F4\u591A\u64CD\u4F5C:"More actions",\u590D\u5236\u5165\u53E3\u8DEF\u5F84:"Copy entry path","\u590D\u5236\u6280\u80FD ID":"Copy skill ID",\u5355\u72EC\u91CD\u8BD1\u6B64\u9879:"Retranslate this skill","\u5DF2\u590D\u5236\u5165\u53E3\u8DEF\u5F84\u3002":"Copied entry path.","\u5DF2\u590D\u5236\u6280\u80FD ID\u3002":"Copied skill ID.","\u6B63\u5728\u91CD\u8BD1\u300C{name}\u300D\u2026":'Retranslating "{name}"\u2026',"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u4E2D\u6587\u8BD1\u6587\u3002":'Updated Chinese translation for "{name}".',"\u672A\u80FD\u89E3\u6790\u300C{name}\u300D\u7684\u7FFB\u8BD1\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5\u3002":'Could not parse translation for "{name}". Try again.',"\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID":"Filter member name or ID",\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458:"No matching members","\u5DF2\u9009\u6B65\u9AA4\u987A\u5E8F\uFF08{count}\uFF09":"Step order ({count})","\u4E0A\u79FB\u300C{name}\u300D":'Move "{name}" up',"\u4E0B\u79FB\u300C{name}\u300D":'Move "{name}" down',"\u79FB\u9664\u300C{name}\u300D":'Remove "{name}"',"\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002":"Manages ~/.config/opencode/skills. Disabling renames a skill entry to .disabled; OpenCode no longer loads it and the model cannot see it.","\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002":"Shows only file skills in this directory. Enable all before disabling or uninstalling the extension; rescan after skills change.",\u5168\u90E8:"All",\u5206\u7EC4\u7B5B\u9009:"Filter by group",\u51B2\u7A81:"Conflict",\u6DF7\u5408:"Mixed",\u5173\u95ED:"Disabled",\u5F00\u542F:"Enabled",\u5165\u53E3\u548C\u505C\u7528\u6587\u4EF6\u540C\u65F6\u5B58\u5728:"Both entry and disabled file exist","\u540C ID \u591A\u4E2A\u5165\u53E3":"Multiple entries for one ID","frontmatter \u65E0\u6CD5\u89E3\u6790":"Frontmatter could not be parsed",\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A:"Entry file is empty",\u5165\u53E3\u65E0\u6CD5\u8BFB\u53D6:"Entry cannot be read",\u4EC5\u624B\u52A8\u8C03\u7528:"Manual invocation only","\u6CA1\u6709 description":"No description",\u542F\u7528\u5165\u53E3:"Active entry",\u505C\u7528\u5165\u53E3:"Disabled entry",\u5165\u53E3:"Entry",\u4FDD\u7559\u542F\u7528:"Keep enabled",\u4FDD\u7559\u5173\u95ED:"Keep disabled",\u51B2\u7A81\u68C0\u67E5:"Conflict check","{blocking} \u9879\u9700\u8981\u5904\u7406 \xB7 {warnings} \u9879\u63D0\u793A":"To resolve: {blocking} \xB7 Warnings: {warnings}","\u63D0\u793A\uFF08{count}\uFF09":"Warnings ({count})","\u4EC5\u542F\u7528\u300C{name}\u300D\uFF1A\u5C06\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002":'Enable only "{name}": other skills disabled: {count}.',\u786E\u8BA4:"Confirm",\u53D6\u6D88:"Cancel","\u5C06\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002":"Skills to enable: {count}.","\u5C06\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002":"Skills to disable: {count}.",\u786E\u8BA4\u542F\u7528:"Confirm enable",\u786E\u8BA4\u5173\u95ED:"Confirm disable","\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026":"Reading skills\u2026","\u5C1A\u672A\u8BFB\u53D6\u6280\u80FD\u3002":"Skills not read yet.","\u5173\u95ED\u5165\u53E3\u6587\u6863\u540E\uFF0COpenCode \u4E0D\u4F1A\u518D\u53D1\u73B0\u8BE5\u6280\u80FD\u3002":"After disabling an entry document, OpenCode no longer discovers that skill.","\u6A21\u578B\u53EF\u89C1 {advertised} / \u5171 {total} \u4E2A \xB7 \u7EA6 {tokens} tokens/\u6B65":"Model sees {advertised} of {total} \xB7 about {tokens} tokens/step","{count} \u4E2A\u5DF2\u5173\u95ED":"Disabled: {count}","{count} \u9879\u963B\u585E\u51B2\u7A81":"Blocking conflicts: {count}",\u65E0\u963B\u585E\u51B2\u7A81:"No blocking conflicts","{count} \u9879\u63D0\u793A":"Warnings: {count}",\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6:"Skill directory cannot be read","{parts}\u3002\u4F30\u7B97\u4E0D\u542B\u5185\u7F6E\u548C\u9879\u76EE\u6280\u80FD\u3002":"{parts}. Estimates exclude built-in and project skills.","\u7FFB\u8BD1 {done}/{total}\u2026":"Translating {done}/{total}\u2026","{translated}/{total} \u5DF2\u7FFB\u8BD1":"{translated}/{total} translated","\u70B9\u201C\u7FFB\u8BD1\u201D\u751F\u6210\u4E2D\u6587":'Click "Translate" to generate Chinese',"{count} \u4E2A\u6709\u4E2D\u6587":"Chinese available: {count}",\u65E0\u6280\u80FD:"No skills",\u6709\u51B2\u7A81:"Has conflicts",\u5168\u5F00:"All on",\u5168\u5173:"All off",\u90E8\u5206:"Partial","\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}":"Cannot read group configuration: {error}",\u91CD\u65B0\u8BFB\u53D6:"Reload","\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u70B9\u300C\u7F16\u8F91\u5206\u7EC4\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u91CC\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4\u3002":'No groups yet. Click "Edit groups" to create one, or import example groups in the editor.',"\u8BF7\u8F93\u5165\u5206\u7EC4\u540D\u79F0\u3002":"Enter a group name.","\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A\u5B57\u7B26\u3002":"Group names cannot exceed {count} characters.","\u5DF2\u7ECF\u6709\u540D\u4E3A\u300C{name}\u300D\u7684\u5206\u7EC4\u3002":'A group named "{name}" already exists.',"\u5206\u7EC4\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6210\u5458\u3002":"A group needs at least one member.","\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002":'Group "{name}" saved.',"\u5DF2\u5220\u9664\u5206\u7EC4\u3002":"Group deleted.","\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002":"Every example group name or ID already exists; nothing to import.","\u5DF2\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\u3002":"Example groups imported: {count}.",\u9009\u62E9\u5206\u7EC4:"Choose a group",\u65B0\u5EFA\u5206\u7EC4:"New group",\u540D\u79F0:"Name","\u4F8B\u5982\uFF1A\u65E5\u5E38\u5F00\u53D1":"e.g. Daily development","\u6210\u5458\uFF08{count}\uFF09":"Members ({count})",\u5168\u9009:"Select all",\u6E05\u7A7A:"Clear","\u76EE\u5F55\u4E2D\u7F3A\u5931\uFF1A":"Missing from the directory:",\u4ECE\u5206\u7EC4\u79FB\u9664\u8FD9\u4E2A\u7F3A\u5931\u6210\u5458:"Remove this missing member from the group",\u5220\u9664\u5206\u7EC4:"Delete group",\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4:"Import example groups",\u4FDD\u5B58\u66F4\u6539:"Save changes","\u5220\u9664\u5206\u7EC4\u300C{name}\u300D\uFF1F\u6280\u80FD\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002":'Delete group "{name}"? The skills themselves are not deleted.',\u672A\u547D\u540D:"Unnamed",\u786E\u8BA4\u5220\u9664:"Confirm delete","\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\uFF1F\u5DF2\u6709\u540C\u540D\u6216\u540C ID \u7684\u5206\u7EC4\u4F1A\u8DF3\u8FC7\uFF0C\u5F53\u524D\u5206\u7EC4\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002":"Import example groups: {count}? Groups with the same name or ID are skipped; the current group is not overwritten.",\u786E\u8BA4\u5BFC\u5165:"Confirm import","\u5206\u7EC4\u53EA\u5F71\u54CD\u9762\u677F\u7B5B\u9009\u548C\u6279\u91CF\u5F00\u5173\uFF0C\u4E0D\u6539\u53D8\u6280\u80FD\uFF1B\u6210\u5458\u987A\u5E8F\u51B3\u5B9A\u7EC4\u5185\u6B65\u9AA4\u53F7\uFF0C\u4FDD\u5B58\u540E\u5199\u5165 groups.json\u3002":"Groups only affect panel filtering and bulk toggles; they do not change skills. Member order sets step numbers and is saved to groups.json.","\u5168\u90E8 {count}":"All {count}","\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026":"Reading groups\u2026","\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u4FEE\u590D\u6587\u4EF6\u540E\u91CD\u65B0\u8BFB\u53D6":"Cannot read the group configuration. Repair the file and reload.",\u6280\u80FD\u5217\u8868\u5C1A\u672A\u8BFB\u53D6:"Skills not read yet","{count} \u4E2A \xB7 {state}":"{state} \xB7 {count}","\u7F3A\u5931\uFF1A{names}":"Missing: {names}",\u542F\u7528\u6574\u7EC4:"Enable group",\u5173\u95ED\u6574\u7EC4:"Disable group",\u4EC5\u542F\u7528\u672C\u7EC4:"Enable only this group","\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4":"The group has missing skills. Resolve them before enabling only this group.","\u5DF2\u542F\u7528\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002":'Skills enabled in "{name}": {count}.',"\u5DF2\u5173\u95ED\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002":'Skills disabled in "{name}": {count}.',"\u5DF2\u542F\u7528\u300C{name}\u300D":'Enabled "{name}"',"\u5DF2\u5173\u95ED\u300C{name}\u300D":'Disabled "{name}"',"\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u672A\u6267\u884C\u3002":"The group has missing skills; nothing was run.","\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D\uFF0C\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002":'Enabled only "{name}"; other skills disabled: {count}.',"\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D":'Enabled only "{name}"',\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6:"Directory cannot be read",\u5148\u5904\u7406\u51B2\u7A81:"Resolve conflicts first",\u5904\u7406\u51B2\u7A81:"Resolve conflict",\u90E8\u5206\u5165\u53E3\u5173\u95ED:"Some entries disabled",\u6A21\u578B\u53EF\u89C1:"Visible to the model",\u6A21\u578B\u4E0D\u53EF\u89C1:"Not visible to the model",\u5165\u53E3\u5DF2\u5173\u95ED:"Entry disabled","\u7B2C {step} \u6B65":"Step {step}","\u65E0 description\uFF0C\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002":"No description; the model will not select it automatically.",\u6CA1\u6709\u53D1\u73B0\u6280\u80FD:"No skills found",\u8FD9\u4E2A\u5206\u7EC4\u6CA1\u6709\u53EF\u7528\u6280\u80FD:"This group has no available skills",\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD:"No matching skills","\u68C0\u67E5 ~/.config/opencode/skills \u662F\u5426\u5B58\u5728\uFF0C\u6216\u91CD\u65B0\u626B\u63CF\u3002":"Check that ~/.config/opencode/skills exists, or rescan.","\u68C0\u67E5\u5206\u7EC4\u91CC\u7684\u6280\u80FD\u662F\u5426\u88AB\u79FB\u9664\u3002":"Check whether the skills in this group were removed.","\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u3002":"Try a different search term.","\u8BFB\u53D6\u4E2D\u2026":"Reading\u2026","\u5DF2\u542F\u7528 {name}\u3002":"Enabled {name}.","\u5DF2\u5173\u95ED {name}\uFF1BOpenCode \u4E0B\u4E00\u6B21\u626B\u63CF\u540E\u4E0D\u518D\u53D1\u73B0\u5B83\u3002":"Disabled {name}; OpenCode will no longer discover it after the next scan.","\u5DF2\u542F\u7528 {name}":"Enabled {name}","\u5DF2\u5173\u95ED {name}":"Disabled {name}","\u5DF2\u4FDD\u7559\u542F\u7528\u5165\u53E3{suffix}\u3002":"Kept the enabled entry{suffix}.","\u5DF2\u4FDD\u7559\u5173\u95ED\u5165\u53E3{suffix}\u3002":"Kept the disabled entry{suffix}.","\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}":"; the old disabled file was backed up to {path}",\u5165\u53E3\u51B2\u7A81\u5DF2\u5904\u7406:"Entry conflict resolved","\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002":"Skills enabled: {count}.","\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002":"Skills disabled: {count}.","\u4E2D\u6587\u8BF4\u660E\u5DF2\u662F\u6700\u65B0\u3002":"Chinese descriptions are up to date.","\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}":"Translation finished, but saving the cache failed: {error}","\u4E0A\u6B21\u672A\u5B8C\u6210\u7684\u7FFB\u8BD1\u5DF2\u8865\u5168\u3002":"The previous unfinished translation was completed.","\u7FFB\u8BD1\u5DF2\u8865\u5168\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}":"Translation was completed, but saving the cache failed: {error}","\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\uFF0C{failed} \u4E2A\u5931\u8D25\uFF1B\u53EF\u518D\u70B9\u201C\u7FFB\u8BD1\u201D\u91CD\u8BD5\u3002":'Translated: {done}; failed: {failed}. Click "Translate" to retry.',"\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\u3002":"Translated skills: {done}.","\u670D\u52A1\u8FD4\u56DE\u7684\u6280\u80FD\u76EE\u5F55\u4FE1\u606F\u4E0D\u6B63\u786E\u3002":"The service returned invalid skill directory information.","\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The service returned data in an unexpected format.","\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The translation cache format is invalid.","\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The service returned unrecognized data. Try again.","\u8BF7\u6C42\u5931\u8D25\uFF08{status}\uFF09":"Request failed ({status})","\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6269\u5C55\u4E2D\u5141\u8BB8\u201C\u6280\u80FD\u5F00\u5173\u201D\u8FD0\u884C\u672C\u5730\u670D\u52A1\u3002":'Allow "Skills" to run its local service in Settings \u2192 Extensions.',"\u672C\u5730\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u540E\u91CD\u8BD5\u3002":"The local service is not ready. Reload the extension and try again.","\u6280\u80FD\u5F00\u5173\u6269\u5C55\u5DF2\u505C\u7528\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u542F\u7528\u3002":"The Skills extension is disabled. Enable it in extension settings.","\u672C\u5730\u670D\u52A1\u54CD\u5E94\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The local service timed out. Try again.","\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u201C\u6A21\u578B\u8C03\u7528\u201D\u6743\u9650\uFF0C\u6216\u91CD\u65B0\u5B89\u88C5\u6269\u5C55\u3002":"Allow the model capability in extension settings, or reinstall the extension.","\u5F53\u524D\u5BBF\u4E3B\u6216\u6A21\u578B\u4E0D\u652F\u6301\u7FFB\u8BD1\u8BF7\u6C42\u3002":"The current host or model does not support translation requests.","\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6388\u6743\u3002":"Cannot connect to the local service. Check extension permissions.","\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The operation failed. Try again.","\u672C\u5730\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u7981\u7528\u518D\u542F\u7528\u201C\u6280\u80FD\u5F00\u5173\u201D\u3002":'The local service is too old. Disable and re-enable "Skills" in extension settings.',"\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}\uFF08{path}\uFF09":"Cannot read the skill directory: {error} ({path})",\u63D0\u4EA4\u5185\u5BB9\u8FC7\u5927:"The submitted content is too large.","\u8BF7\u6C42\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5":"The request was interrupted. Try again.","\u8BF7\u6C42\u5185\u5BB9\u5FC5\u987B\u662F\u6709\u6548\u7684 JSON \u5BF9\u8C61":"The request body must be a valid JSON object.","\u7F3A\u5C11 {key}":"Missing {key}.","{key} \u957F\u5EA6\u8D85\u51FA\u9650\u5236":"{key} exceeds the length limit.","{key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C":"{key} must be a boolean.","{key} \u5FC5\u987B\u662F\u6280\u80FD ID \u6570\u7EC4":"{key} must be an array of skill IDs.","{key} \u6761\u76EE\u8FC7\u591A":"Too many {key} entries.","keep \u5FC5\u987B\u662F enabled \u6216 disabled":"keep must be enabled or disabled.","\u672C\u5730\u670D\u52A1\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5":"The local service failed to process the request. Try again.","\u65E0\u6CD5\u8BFB\u53D6\u5206\u7EC4\u914D\u7F6E\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3002":"Could not read the group configuration. Check file permissions.","\u5206\u7EC4\u914D\u7F6E\u6587\u4EF6\u635F\u574F\uFF1B\u539F\u6587\u4EF6\u672A\u4FEE\u6539\uFF08~/.config/openchamber/skills-manager/groups.json\uFF09\u3002":"The group configuration is malformed; the original file was not changed (~/.config/openchamber/skills-manager/groups.json).","\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The group configuration format is invalid.","\u4FDD\u5B58\u5206\u7EC4\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u6743\u9650\u3002":"Could not save the group configuration. Check directory permissions.","\u5206\u7EC4\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF1B\u539F\u6587\u4EF6\u672A\u8986\u76D6\u3002":"The group configuration changed. Reload it; the original file was not overwritten.","\u5206\u7EC4\u914D\u7F6E\u7F3A\u5C11\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u3002":"The group configuration is missing its revision. Reload it.","\u6587\u4EF6\u5DF2\u5728\u5916\u90E8\u4FEE\u6539\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF1B\u539F\u6587\u4EF6\u672A\u8986\u76D6\u3002":"The file changed externally. Reload it; the original file was not overwritten.","\u6280\u80FD\u6839\u76EE\u5F55\u6216\u5176\u914D\u7F6E\u7236\u76EE\u5F55\u4E3A\u7B26\u53F7\u94FE\u63A5\uFF0C\u62D2\u7EDD\u626B\u63CF\u548C\u5199\u5165\u3002":"The skill root or a configuration parent is a symbolic link. Scanning and writes are blocked.","\u53D1\u73B0\u7B26\u53F7\u94FE\u63A5\uFF0C\u5DF2\u8DF3\u8FC7\uFF1B\u79FB\u9664\u94FE\u63A5\u540E\u624D\u80FD\u6267\u884C\u5199\u64CD\u4F5C\u3002":"Symbolic links were skipped. Remove them before making changes.","\u6280\u80FD\u76EE\u5F55\u8D85\u8FC7\u626B\u63CF\u6DF1\u5EA6\u9650\u5236\uFF0C\u65E0\u6CD5\u786E\u8BA4\u5168\u90E8\u5165\u53E3\uFF1B\u5199\u64CD\u4F5C\u5DF2\u963B\u6B62\u3002":"The skill directory exceeds the scan depth limit. Writes are blocked because not all entries can be verified.","\u5165\u53E3\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u6216\u8D85\u8FC7 2 MB":"The entry is not a regular file or exceeds 2 MB","\u5165\u53E3\u8D85\u51FA\u6280\u80FD\u76EE\u5F55\u3002":"The entry is outside the skill directory.","\u6280\u80FD\u6839\u76EE\u5F55\u5DF2\u53D8\u5316\u3002":"The skill root changed.","\u5165\u53E3\u76EE\u5F55\u5DF2\u53D8\u5316\u3002":"The entry directory changed.","\u5165\u53E3\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u3002":"The entry is not a regular file.","\u8BFB\u53D6\u671F\u95F4\u5165\u53E3\u5DF2\u53D8\u5316\u3002":"The entry changed while it was being read.","\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"The entry changed. Rescan it.","\u5165\u53E3\u5728\u6539\u540D\u671F\u95F4\u53D8\u5316\u3002":"The entry changed during the move.","\u4E0D\u64CD\u4F5C\u7B26\u53F7\u94FE\u63A5\uFF1A{path}":"Symbolic links cannot be changed: {path}","\u5199\u5165\u540E\u72B6\u6001\u4E0D\u7B26\u5408\u9884\u671F\uFF0C\u53EF\u80FD\u5B58\u5728\u5916\u90E8\u4FEE\u6539\uFF1B\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{ids}":"The state after writing is unexpected, possibly due to external changes. Rescan: {ids}","\u7FFB\u8BD1\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The translation request format is invalid.","\u6280\u80FD\u6765\u6E90\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"The skill source changed. Rescan it.","\u8BD1\u6587\u7F3A\u5C11\u6709\u6548\u7684\u8BF7\u6C42\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u7FFB\u8BD1\u3002":"The translation has no valid request version. Translate it again.","\u7FFB\u8BD1\u8BF7\u6C42\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The translation request version changed. Try again.","\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002":"Translation input exceeds {max} characters and was not sent.",\u6743\u9650\u4E0D\u8DB3:"Permission denied",\u8DEF\u5F84\u4E0D\u5B58\u5728:"Path does not exist",\u4E0D\u662F\u76EE\u5F55:"Not a directory",\u662F\u76EE\u5F55:"Is a directory",\u6587\u4EF6\u7CFB\u7EDF\u9519\u8BEF:"File system error","\u5165\u53E3\u6587\u4EF6\u8D85\u8FC7 2 MB":"The entry file exceeds 2 MB","\u505C\u7528\u5165\u53E3\u8D85\u8FC7 2 MB":"The disabled entry exceeds 2 MB",\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\u6587\u4EF6:"Could not read the entry file","\u65E0\u6CD5\u8BFB\u53D6 {directory}\uFF1A{reason}":"Could not read {directory}: {reason}","\u540C\u4E00\u76EE\u5F55\u540C\u65F6\u5B58\u5728\u542F\u7528\u548C\u505C\u7528\u5165\u53E3\uFF0C\u9700\u8981\u5148\u9009\u62E9\u4FDD\u7559\u54EA\u4E00\u4E2A\u3002":"Both an enabled and a disabled entry exist in the same directory. Choose which one to keep first.","\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\uFF1A{reason}":"Could not read the entry: {reason}","frontmatter \u672A\u95ED\u5408\uFF0COpenCode \u53EF\u80FD\u8DF3\u8FC7\u6B64\u6280\u80FD\uFF1B\u5165\u53E3\u5F00\u5173\u4ECD\u53EF\u7528\u3002":"The frontmatter is not closed; OpenCode may skip this skill, but the entry switch still works.","\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A\uFF0COpenCode \u4E0D\u4F1A\u52A0\u8F7D\u5B83\u3002":"The entry file is empty; OpenCode will not load it.","\u65E0\uFF08\u5165\u53E3\u4E0D\u53EF\u52A0\u8F7D\uFF09":"None (entry cannot be loaded)","\u540C ID \u6709 {count} \u4E2A\u5165\u53E3\uFF1B\u751F\u6548\u5165\u53E3\uFF1A{winner}\u3002":"There are {count} entries with this ID; the effective entry is {winner}.","\u5165\u53E3\u5DF2\u542F\u7528\uFF0C\u4F46\u6807\u8BB0\u4E3A\u4EC5\u624B\u52A8\u8C03\u7528\uFF1B\u6A21\u578B\u770B\u4E0D\u5230\u5B83\u3002":"The entry is enabled but marked for manual invocation only; the model cannot see it.","\u5165\u53E3\u5DF2\u542F\u7528\uFF0C\u4F46\u6CA1\u6709 description\uFF1B\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002":"The entry is enabled but has no description; the model will not select it automatically.","\u76EE\u6807\u5165\u53E3\u5DF2\u5B58\u5728\uFF1A{path}":"The target entry already exists: {path}","\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{path}":"The entry changed. Rescan: {path}","\u68C0\u67E5\u5165\u53E3\u5931\u8D25\uFF1A{reason}":"Could not inspect the entry: {reason}","\u6539\u540D\u540E\u6821\u9A8C\u5931\u8D25\uFF1A{path}":"Verification failed after renaming: {path}","\u6539\u540D\u5931\u8D25\uFF1A{reason}":"Rename failed: {reason}","\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{reason}":"Could not read the skill directory: {reason}",\u672A\u77E5\u5165\u53E3:"Unknown entry","\u6CA1\u6709\u627E\u5230\u6280\u80FD {id}":"Skill {id} was not found.","\u6280\u80FD {id} \u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\u3002":"Skill {id} has unresolved entry conflicts.","\u65E0\u6CD5\u8BC6\u522B\u505C\u7528\u5165\u53E3\uFF1A{path}":"Could not identify the disabled entry: {path}","\u540C\u4E00\u4E2A\u6280\u80FD\u4E0D\u80FD\u540C\u65F6\u542F\u7528\u548C\u5173\u95ED\u3002":"A skill cannot be enabled and disabled at the same time.","\u4E00\u6B21\u5904\u7406\u7684\u6280\u80FD\u8FC7\u591A\u3002":"Too many skills in one operation.","\u8FD8\u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\uFF0C\u4E0D\u80FD\u6279\u91CF\u64CD\u4F5C\u3002":"Unresolved entry conflicts remain; bulk operations are blocked.","\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A\u5165\u53E3\u51B2\u7A81\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"This entry conflict was not found. Rescan.","\u65E0\u6CD5\u8BFB\u53D6\u7FFB\u8BD1\u7F13\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3002":"Could not read the translation cache. Check file permissions.","\u7FFB\u8BD1\u7F13\u5B58\u6587\u4EF6\u635F\u574F\uFF1B\u539F\u6587\u4EF6\u672A\u4FEE\u6539\u3002":"The translation cache is malformed; the original file was not changed.","\u7FFB\u8BD1\u7F13\u5B58\u6761\u76EE\u8FC7\u591A\u3002":"The translation cache has too many entries.","\u4FDD\u5B58\u7FFB\u8BD1\u7F13\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u6743\u9650\u3002":"Could not save the translation cache. Check directory permissions.",\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E:"The group configuration format is invalid.",\u5206\u7EC4\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301:"The group configuration version is not supported.",\u5206\u7EC4\u5217\u8868\u683C\u5F0F\u4E0D\u6B63\u786E:"The group list format is invalid.","\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A":"At most {count} groups are allowed.","\u7B2C {index} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E":"Group {index} has an invalid format.","\u7B2C {index} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548":"Group {index} has an invalid ID.","\u5206\u7EC4 ID \u91CD\u590D\uFF1A{id}":"Duplicate group ID: {id}","\u7B2C {index} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-{max} \u4E2A\u5B57\u7B26":"Group {index} names must be 1\u2013{max} characters.","\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A{name}":"Duplicate group name: {name}","\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E":'The members of group "{name}" have an invalid format.',"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A":'Group "{name}" cannot have more than {count} members.',"\u5206\u7EC4\u300C{name}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID":'Group "{name}" contains an invalid skill ID.'},Qe=Jr(Yr),{t:Ai}=Qe,Oi=[{pattern:/^不操作符号链接：(.+)$/,template:"\u4E0D\u64CD\u4F5C\u7B26\u53F7\u94FE\u63A5\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^写入后状态不符合预期，可能存在外部修改；请重新扫描：(.+)$/,template:"\u5199\u5165\u540E\u72B6\u6001\u4E0D\u7B26\u5408\u9884\u671F\uFF0C\u53EF\u80FD\u5B58\u5728\u5916\u90E8\u4FEE\u6539\uFF1B\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{ids}",values:e=>({ids:e[1]})},{pattern:/^翻译输入超过 (\d+) 字符，未发送。$/,template:"\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002",values:e=>({max:e[1]})},{pattern:/^缺少 (.+)$/,template:"\u7F3A\u5C11 {key}",values:e=>({key:e[1]})},{pattern:/^(.+) 长度超出限制$/,template:"{key} \u957F\u5EA6\u8D85\u51FA\u9650\u5236",values:e=>({key:e[1]})},{pattern:/^(.+) 必须是布尔值$/,template:"{key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C",values:e=>({key:e[1]})},{pattern:/^(.+) 必须是技能 ID 数组$/,template:"{key} \u5FC5\u987B\u662F\u6280\u80FD ID \u6570\u7EC4",values:e=>({key:e[1]})},{pattern:/^(.+) 条目过多$/,template:"{key} \u6761\u76EE\u8FC7\u591A",values:e=>({key:e[1]})},{pattern:/^无法读取 (.+)：(.+)$/,template:"\u65E0\u6CD5\u8BFB\u53D6 {directory}\uFF1A{reason}",values:e=>({directory:e[1],reason:e[2]})},{pattern:/^无法读取入口：(.+)$/,template:"\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^同 ID 有 (\d+) 个入口；生效入口：(.+)。$/,template:"\u540C ID \u6709 {count} \u4E2A\u5165\u53E3\uFF1B\u751F\u6548\u5165\u53E3\uFF1A{winner}\u3002",values:e=>({count:e[1],winner:e[2]})},{pattern:/^目标入口已存在：(.+)$/,template:"\u76EE\u6807\u5165\u53E3\u5DF2\u5B58\u5728\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^入口已变化，请重新扫描：(.+)$/,template:"\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^检查入口失败：(.+)$/,template:"\u68C0\u67E5\u5165\u53E3\u5931\u8D25\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^改名后校验失败：(.+)$/,template:"\u6539\u540D\u540E\u6821\u9A8C\u5931\u8D25\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^改名失败：(.+)$/,template:"\u6539\u540D\u5931\u8D25\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^技能目录无法读取：(.+)$/,template:"\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^没有找到技能 (.+)$/,template:"\u6CA1\u6709\u627E\u5230\u6280\u80FD {id}",values:e=>({id:e[1]})},{pattern:/^技能 (.+) 有未解决的入口冲突。$/,template:"\u6280\u80FD {id} \u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\u3002",values:e=>({id:e[1]})},{pattern:/^无法识别停用入口：(.+)$/,template:"\u65E0\u6CD5\u8BC6\u522B\u505C\u7528\u5165\u53E3\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^分组不能超过 (\d+) 个$/,template:"\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A",values:e=>({count:e[1]})},{pattern:/^第 (\d+) 个分组格式不正确$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E",values:e=>({index:e[1]})},{pattern:/^第 (\d+) 个分组的 ID 无效$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548",values:e=>({index:e[1]})},{pattern:/^分组 ID 重复：(.+)$/,template:"\u5206\u7EC4 ID \u91CD\u590D\uFF1A{id}",values:e=>({id:e[1]})},{pattern:/^第 (\d+) 个分组名称需为 1-(\d+) 个字符$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-{max} \u4E2A\u5B57\u7B26",values:e=>({index:e[1],max:e[2]})},{pattern:/^分组名称重复：(.+)$/,template:"\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A{name}",values:e=>({name:e[1]})},{pattern:/^分组「(.+)」的成员格式不正确$/,template:"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E",values:e=>({name:e[1]})},{pattern:/^分组「(.+)」的成员不能超过 (\d+) 个$/,template:"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A",values:e=>({name:e[1],count:e[2]})},{pattern:/^分组「(.+)」含无效的技能 ID$/,template:"\u5206\u7EC4\u300C{name}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID",values:e=>({name:e[1]})}],$e=(e,t=Ai)=>{if(e==null||!/[\u4e00-\u9fff]/.test(e))return e??null;if(Object.prototype.hasOwnProperty.call(Yr,e))return t(e);for(let n of Oi){let o=e.match(n.pattern);if(o){let r=n.values(o),l=Object.fromEntries(Object.entries(r).map(([c,p])=>[c,$e(p,t)??p]));return t(n.template,l)}}return e};var{t:s}=Qe,ue=Gn(),ps=document.querySelector("#root");if(!ps)throw new Error("Missing #root");Kr(document);var us=document.createElement("style");us.textContent=Wr+zr;document.head.append(us);var d=(e,t="",n)=>{let o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o},ve=class extends Error{code;conflicts;constructor(t,n,o){super(t),this.name="ServiceError",this.code=n,this.conflicts=o}},Ri=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",yi=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",Et=(e,t="")=>typeof e=="string"?e:t,Qr=e=>typeof e=="string"&&e.length>0?e:null,Qt=e=>e===!0,fs=e=>typeof e=="number"&&Number.isFinite(e)?e:0,Zr=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],_o=e=>{if(!e||typeof e!="object")return null;let t=e;return!yi(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:Et(t.message,s("\u51B2\u7A81")),activePath:Qr(t.activePath),disabledPath:Qr(t.disabledPath),blocking:Qt(t.blocking)}},vi=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!Ri(t.state)?null:{id:t.id,name:Et(t.name,t.id),description:Et(t.description),state:t.state,advertised:Qt(t.advertised),autoInvokeOff:Qt(t.autoInvokeOff),activePaths:Zr(t.activePaths),disabledPaths:Zr(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(_o).filter(n=>n!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(n=>typeof n=="string"):[],estimatedTokens:fs(t.estimatedTokens),contentHash:Et(t.contentHash)}},Ii=e=>{if(!e||typeof e!="object")throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6280\u80FD\u76EE\u5F55\u4FE1\u606F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;return{path:Et(t.path),exists:Qt(t.exists),error:typeof t.error=="string"?t.error:null}},Ze=e=>{if(!e||typeof e!="object")throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;if(!Array.isArray(t.skills))throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let n=t.skills.map(vi).filter(c=>c!==null),o=Array.isArray(t.conflicts)?t.conflicts.map(_o).filter(c=>c!==null):n.flatMap(c=>c.conflicts),r=o.filter(c=>c.blocking).length,l={total:n.length,advertised:n.filter(c=>c.advertised).length,disabled:n.filter(c=>c.state==="disabled").length,blockingConflicts:r,warnings:o.length-r,estimatedTokens:n.reduce((c,p)=>c+p.estimatedTokens,0)};return{skills:n,conflicts:o,summary:l,root:Ii(t.root),scannedAt:fs(t.scannedAt)}},wi=()=>({version:1,locale:"zh-CN",entries:{}}),mo=e=>{if(!e||typeof e!="object")throw new ve(s("\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;if(t.version!==1||t.locale!=="zh-CN"||!t.entries||typeof t.entries!="object"||Array.isArray(t.entries))throw new ve(s("\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let n={};for(let[r,l]of Object.entries(t.entries)){if(!l||typeof l!="object")continue;let c=l;typeof c.hash!="string"||typeof c.nameZh!="string"||typeof c.descriptionZh!="string"||typeof c.updatedAt!="number"||(n[r]={hash:c.hash,nameZh:c.nameZh.trim(),descriptionZh:c.descriptionZh.trim(),updatedAt:c.updatedAt,...typeof c.requestToken=="string"?{requestToken:c.requestToken}:{}})}let o={};if(t.requests&&typeof t.requests=="object")for(let[r,l]of Object.entries(t.requests))l&&typeof l=="object"&&typeof l.hash=="string"&&typeof l.token=="string"&&(o[r]={hash:l.hash,token:l.token});return{version:1,locale:"zh-CN",entries:n,requests:o}},en=e=>{try{let t=Vr(e),n=e.revision;if(typeof n!="string")throw new Error("\u5206\u7EC4\u914D\u7F6E\u7F3A\u5C11\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u3002");return on=n,t.groups}catch(t){throw new ve(t instanceof Error?$e(t.message)??t.message:s("\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[])}},Se=async(e,t,n)=>{let o=await ue.serviceRequest({method:e,path:t,...n===void 0?{}:{body:JSON.stringify(n)}}),r;try{r=JSON.parse(o.body)}catch{throw new ve(s("\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u3002"),"parse",[])}if(o.status>=400){let l=r&&typeof r=="object"?r:{},c=typeof l.error=="string"?$e(l.error)??l.error:s("\u8BF7\u6C42\u5931\u8D25\uFF08{status}\uFF09",{status:o.status}),p=typeof l.code=="string"?l.code:null,_=Array.isArray(l.conflicts)?l.conflicts.map(_o).filter(E=>E!==null):[];throw new ve(c,p,_)}return r},oe=e=>e instanceof b?e.code==="NO_SERVICE"?s("\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6269\u5C55\u4E2D\u5141\u8BB8\u201C\u6280\u80FD\u5F00\u5173\u201D\u8FD0\u884C\u672C\u5730\u670D\u52A1\u3002"):e.code==="SERVICE_FAILED"?s("\u672C\u5730\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u540E\u91CD\u8BD5\u3002"):e.code==="DISABLED"?s("\u6280\u80FD\u5F00\u5173\u6269\u5C55\u5DF2\u505C\u7528\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u542F\u7528\u3002"):e.code==="HOST_TIMEOUT"?s("\u672C\u5730\u670D\u52A1\u54CD\u5E94\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002"):e.code==="NOT_GRANTED"?s("\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u201C\u6A21\u578B\u8C03\u7528\u201D\u6743\u9650\uFF0C\u6216\u91CD\u65B0\u5B89\u88C5\u6269\u5C55\u3002"):e.code==="UNSUPPORTED"?s("\u5F53\u524D\u5BBF\u4E3B\u6216\u6A21\u578B\u4E0D\u652F\u6301\u7FFB\u8BD1\u8BF7\u6C42\u3002"):s("\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6388\u6743\u3002"):e instanceof ve?$e(e.message)??e.message:$e(e instanceof Error?e.message:null)??s("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"),Ci=e=>e instanceof ve&&e.code==="not-found"?s("\u672C\u5730\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u7981\u7528\u518D\u542F\u7528\u201C\u6280\u80FD\u5F00\u5173\u201D\u3002"):oe(e),At=d("main","ext ext-container sk");At.setAttribute("aria-label",s("\u6280\u80FD\u5F00\u5173"));var Es=d("header","sk-header"),_s=d("div","sk-title-row"),ms=d("h1","sk-title",s("\u6280\u80FD\u5F00\u5173")),tn=d("div","sk-actions"),Mi=Ue(tn,{label:s("\u91CD\u65B0\u626B\u63CF"),variant:"outline",size:"sm",onClick:()=>{Eo(!0),Zt()}}),Ts=Ue(tn,{label:s("\u5168\u90E8\u542F\u7528"),variant:"outline",size:"sm",onClick:()=>Ps(!0)}),hs=Ue(tn,{label:s("\u5168\u90E8\u5173\u95ED"),variant:"outline",size:"sm",onClick:()=>Ps(!1)});_s.append(ms,tn);var lo=d("p","sk-summary"),co=d("p","sk-summary sk-summary-secondary"),Ss=d("div","sk-translation-row"),gs=d("div","sk-translation-controls"),nn=d("div","sk-translation-tabs");nn.setAttribute("aria-label",s("\u6280\u80FD\u8BF4\u660E\u8BED\u8A00"));var To=d("div");gs.append(nn,To);var po=d("div","sk-translation-progress"),_t=d("span","sk-translation-status");_t.setAttribute("aria-live","polite");Ss.append(gs,po,_t);Es.append(_s,lo,co,Ss);var ks=d("div","sk-body"),xe=d("div","sk-notice-root");xe.setAttribute("aria-live","polite");var jt=d("div","sk-groups-note"),bs=d("div","sk-groups-row"),mt=d("div","sk-groups"),ho=d("div","sk-group-select"),Ce=d("button","sk-chip sk-groups-edit",s("\u7F16\u8F91\u5206\u7EC4"));Ce.type="button";Ce.setAttribute("aria-pressed","false");Ce.addEventListener("click",()=>{A?yo():zi()});bs.append(mt,ho,Ce);var at=d("div","sk-group-editor-root"),uo=d("div"),gt=d("div"),xs=d("div","sk-toolbar"),So=d("div","sk-search-slot"),As=d("div","sk-toolbar-selects"),go=d("div","sk-filter-slot"),ko=d("div","sk-sort-slot");As.append(go,ko);xs.append(So,As);var Tt=d("div","sk-list");Tt.setAttribute("role","list");var Os=d("footer","sk-footer"),Rs=d("p","",s("\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002")),ys=d("p","",s("\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002"));Os.append(Rs,ys);ks.append(xe,jt,bs,at,uo,gt,xs,Tt,Os);At.append(Es,ks);ps.append(At);var T=null,lt=wi(),Le="original",ct=!1,ye=!1,Ve={done:0,total:0},it=null,Y=null,ht=[],Te=!1,je=null,v=null,S=null,he=null,ce=null,te=null,X=[],on="missing",Ie=null,Xe=!0,A=null,ie=null,Be=!1,Fe=!1,St="",kt="",dt="all",bt="default",Wt=new Set,es,ts=!1,bo=()=>[{id:"all",label:s("\u5168\u90E8\u72B6\u6001")},{id:"enabled",label:s("\u5DF2\u542F\u7528")},{id:"disabled",label:s("\u5DF2\u5173\u95ED")},{id:"attention",label:s("\u51B2\u7A81\u4E0E\u63D0\u793A")}],xo=()=>[{id:"default",label:s("\u9ED8\u8BA4\u987A\u5E8F")},{id:"tokens",label:s("Token \u964D\u5E8F")}],Ui=Jn(nn,{items:[{id:"original",label:s("\u539F\u6587")},{id:"translated",label:s("\u4E2D\u6587\u8BD1\u6587")}],activeId:"original",trackBackground:!0,onChange:e=>{ct=!0,Le=e==="translated"?"translated":"original",h(),Le==="translated"&&Ls()}}),Ni=Ue(To,{label:s("\u8865\u5145\u7FFB\u8BD1"),variant:"outline",size:"sm",onClick:()=>{ct=!0,Le="translated",h(),Ls()}}),vs=qn(So,{value:"",placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09"),onChange:e=>{kt=e,Ot()}}),Is=()=>So.querySelector("input"),Ao=()=>{let e=Is();e&&e.setAttribute("aria-label",s("\u641C\u7D22\u6280\u80FD"))};Ao();var Oo=ft(go,{value:"all",options:bo(),onChange:e=>{dt=e==="enabled"||e==="disabled"||e==="attention"?e:"all",Oo.update({value:dt}),Ot()}}),qt=go.querySelector(".oc-sdk-trigger");qt&&(qt.setAttribute("aria-label",s("\u72B6\u6001\u7B5B\u9009")),qt.removeAttribute("aria-labelledby"));var Ro=ft(ko,{value:"default",options:xo(),onChange:e=>{bt=e==="tokens"?"tokens":"default",Ro.update({value:bt}),Ot()}}),Jt=ko.querySelector(".oc-sdk-trigger");Jt&&(Jt.setAttribute("aria-label",s("\u6392\u5E8F\u65B9\u5F0F")),Jt.removeAttribute("aria-labelledby"));var Li=ft(ho,{value:"all",options:[{id:"all",label:s("\u5168\u90E8")}],onChange:e=>{te=e==="all"?null:e,h()}}),Yt=ho.querySelector(".oc-sdk-trigger");Yt&&(Yt.setAttribute("aria-label",s("\u5206\u7EC4\u7B5B\u9009")),Yt.removeAttribute("aria-labelledby"));document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let n=Is();n&&(e.preventDefault(),n.focus(),n.select());return}if(e.key==="Escape"){if(ce||he!==null){e.preventDefault(),ce=null,he=null,h();return}A&&!S&&(e.preventDefault(),Be||Fe?(Be=!1,Fe=!1,h()):yo())}}});var Ke=()=>!!T?.root.error,Pi=e=>e.state==="conflict"?"error":e.state==="mixed"?"warning":e.state==="disabled"?"info":e.advertised?"success":"warning",Di=e=>e.state==="conflict"?s("\u51B2\u7A81"):e.state==="mixed"?s("\u6DF7\u5408"):e.state==="disabled"?s("\u5173\u95ED"):s("\u5F00\u542F"),Gi=(e,t="neutral")=>{let n=d("span","sk-badge",e);return n.dataset.tone=t,n},Hi=e=>{switch(e){case"both":return s("\u5165\u53E3\u548C\u505C\u7528\u6587\u4EF6\u540C\u65F6\u5B58\u5728");case"duplicate":return s("\u540C ID \u591A\u4E2A\u5165\u53E3");case"invalid":return s("frontmatter \u65E0\u6CD5\u89E3\u6790");case"empty":return s("\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A");case"read-error":return s("\u5165\u53E3\u65E0\u6CD5\u8BFB\u53D6");case"manual":return s("\u4EC5\u624B\u52A8\u8C03\u7528");case"no-description":return s("\u6CA1\u6709 description");default:return s("\u51B2\u7A81")}},oo=(e,t)=>{if(!t)return null;let n=d("p","sk-path");return n.append(d("span","sk-path-label",`${e}\uFF1A`),d("code","",t)),n},W=(e,t,n=!1,o=!1)=>{let r=d("button",n?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return r.type="button",r.disabled=!!S||o,r.addEventListener("click",t),r},ns=e=>{let t=d("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let n=d("div","sk-conflict-copy");if(n.append(d("strong","",Hi(e.kind)),d("p","sk-conflict-message",$e(e.message)??e.message)),e.kind==="both"?(n.append(oo(s("\u542F\u7528\u5165\u53E3"),e.activePath)??d("span")),n.append(oo(s("\u505C\u7528\u5165\u53E3"),e.disabledPath)??d("span"))):(e.activePath??e.disabledPath)&&n.append(oo(s("\u5165\u53E3"),e.activePath??e.disabledPath)??d("span")),t.append(n),e.kind==="both"&&e.activePath){let o=d("div","sk-conflict-actions");o.append(W(s("\u4FDD\u7559\u542F\u7528"),()=>void cs(e,"enabled"),!1,Ke()),W(s("\u4FDD\u7559\u5173\u95ED"),()=>void cs(e,"disabled"),!1,Ke())),t.append(o)}return t},$i=()=>{if(gt.replaceChildren(),!T)return;let t=[...T.root.error?[{kind:"read-error",skillId:"",message:s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}\uFF08{path}\uFF09",{error:$e(T.root.error)??T.root.error,path:T.root.path}),activePath:null,disabledPath:null,blocking:!0}]:[],...T.conflicts],n=t.filter(c=>c.blocking),o=t.filter(c=>!c.blocking);if(n.length===0&&o.length===0)return;let r=d("section","sk-conflicts");r.setAttribute("aria-label",s("\u51B2\u7A81\u68C0\u67E5"));let l=d("div","sk-section-head");if(l.append(d("h2","sk-section-title",s("\u51B2\u7A81\u68C0\u67E5")),d("span","sk-section-count",s("{blocking} \u9879\u9700\u8981\u5904\u7406 \xB7 {warnings} \u9879\u63D0\u793A",{blocking:n.length,warnings:o.length}))),r.append(l),n.length>0){let c=d("ul","sk-conflict-list");for(let p of n)c.append(ns(p));r.append(c)}if(o.length>0){let c=d("details","sk-warning-details");c.append(d("summary","",s("\u63D0\u793A\uFF08{count}\uFF09",{count:o.length})));let p=d("ul","sk-conflict-list");for(let _ of o)p.append(ns(_));c.append(p),r.append(c)}gt.append(r)},ws=()=>{if(xe.replaceChildren(),ce){let e=ce,t=new Set(e.skillIds),n=T?T.skills.filter(l=>!t.has(l.id)).length:0,o=d("div","sk-notice",s("\u4EC5\u542F\u7528\u300C{name}\u300D\uFF1A\u5C06\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n}));o.dataset.tone="warning",o.setAttribute("role","status");let r=d("div","sk-notice-actions");r.append(W(s("\u786E\u8BA4"),()=>void na(),!0),W(s("\u53D6\u6D88"),()=>{ce=null,h()})),o.append(r),xe.append(o);return}if(he!==null){let e=T?T.skills.filter(o=>(he?o.disabledPaths.length:o.activePaths.length)>0).length:0,t=d("div","sk-notice",he?s("\u5C06\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:e}):s("\u5C06\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:e}));t.dataset.tone="warning",t.setAttribute("role","status");let n=d("div","sk-notice-actions");n.append(W(s(he?"\u786E\u8BA4\u542F\u7528":"\u786E\u8BA4\u5173\u95ED"),()=>void ca(),!0),W(s("\u53D6\u6D88"),()=>{he=null,h()})),t.append(n),xe.append(t);return}if(v){let e=d("div","sk-notice",v.text);if(e.dataset.tone=v.tone,e.setAttribute("role",v.tone==="error"?"alert":"status"),v.actions?.length){let t=d("div","sk-notice-actions");for(let n of v.actions)t.append(W(n.label,n.onClick,n.primary));e.append(t)}xe.append(e);return}if(je){let e=d("div","sk-notice",je);e.dataset.tone="error",e.setAttribute("role","alert"),xe.append(e);return}if(Y){let e=d("div","sk-notice",Y);e.dataset.tone="error",e.setAttribute("role","alert"),xe.append(e);return}if(Te&&!T){let e=d("div","sk-notice",s("\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026"));e.dataset.tone="info",e.setAttribute("role","status"),xe.append(e)}},Vi=()=>{if(!T){lo.textContent=s(Te?"\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026":"\u5C1A\u672A\u8BFB\u53D6\u6280\u80FD\u3002"),co.textContent=s("\u5173\u95ED\u5165\u53E3\u6587\u6863\u540E\uFF0COpenCode \u4E0D\u4F1A\u518D\u53D1\u73B0\u8BE5\u6280\u80FD\u3002");return}lo.textContent=s("\u6A21\u578B\u53EF\u89C1 {advertised} / \u5171 {total} \u4E2A \xB7 \u7EA6 {tokens} tokens/\u6B65",{advertised:T.summary.advertised,total:T.summary.total,tokens:T.summary.estimatedTokens.toLocaleString(Qe.locale)});let e=[s("{count} \u4E2A\u5DF2\u5173\u95ED",{count:T.summary.disabled})];T.summary.blockingConflicts>0?e.push(s("{count} \u9879\u963B\u585E\u51B2\u7A81",{count:T.summary.blockingConflicts})):e.push(s("\u65E0\u963B\u585E\u51B2\u7A81")),T.summary.warnings>0&&e.push(s("{count} \u9879\u63D0\u793A",{count:T.summary.warnings})),T.root.error&&e.push(s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6")),co.textContent=s("{parts}\u3002\u4F30\u7B97\u4E0D\u542B\u5185\u7F6E\u548C\u9879\u76EE\u6280\u80FD\u3002",{parts:e.join(" \xB7 ")})},pt=e=>{let t=lt.entries[e.id];return t&&t.hash===e.contentHash?t:null},Xi=()=>T?.skills.filter(e=>pt(e)).length??0,os=e=>Le!=="translated"?e.name:pt(e)?.nameZh||e.name;var Bi=()=>{Ui.update({activeId:Le,items:[{id:"original",label:s("\u539F\u6587")},{id:"translated",label:s("\u4E2D\u6587\u8BD1\u6587")}]});let e=T?.skills.length??0,t=Xi(),n=Math.max(0,e-t);if(To.hidden=n===0||ye||!T,Ni.update({label:t>0?s("\u8865\u5145\u7FFB\u8BD1"):s("\u7FFB\u8BD1\u672A\u8BD1\u9879"),disabled:ye||!!S||!T}),ye){let o=Ve.total>0?Math.round(Ve.done/Ve.total*100):0;it?it.update({value:o,tone:"primary"}):it=Qn(po,{value:o,tone:"primary"}),_t.textContent=s("\u7FFB\u8BD1 {done}/{total}\u2026",{done:Ve.done,total:Ve.total})}else it&&(it.dispose(),it=null,po.replaceChildren()),Le==="translated"?_t.textContent=t?s("{translated}/{total} \u5DF2\u7FFB\u8BD1",{translated:t,total:e}):s("\u70B9\u201C\u7FFB\u8BD1\u201D\u751F\u6210\u4E2D\u6587"):_t.textContent=t?s("{count} \u4E2A\u6709\u4E2D\u6587",{count:t}):""},xt=e=>e.skillIds.filter(t=>T?.skills.some(n=>n.id===t)),Cs=e=>{let t=xt(e).map(o=>T?.skills.find(r=>r.id===o)).filter(o=>!!o);if(t.length===0)return s("\u65E0\u6280\u80FD");if(t.some(o=>o.state==="conflict"))return s("\u6709\u51B2\u7A81");let n=t.filter(o=>o.state==="enabled").length;return n===t.length?s("\u5168\u5F00"):s(n===0?"\u5168\u5173":"\u90E8\u5206")},rs=e=>{Array.from(mt.querySelectorAll("[data-group]")).find(n=>n.dataset.group===e)?.focus()},Fi=()=>`custom-${globalThis.crypto?.randomUUID?.().slice(0,8)??Math.random().toString(36).slice(2,10)}`,Ki=()=>{if(jt.replaceChildren(),Ie){let e=d("div","sk-notice",s("\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}",{error:Ie}));e.dataset.tone="error",e.setAttribute("role","alert");let t=d("div","sk-notice-actions");t.append(W(s("\u91CD\u65B0\u8BFB\u53D6"),()=>void Zt(),!1,Xe)),e.append(t),jt.append(e);return}Xe||X.length>0||!T||Ke()||jt.append(d("div","sk-notice",s("\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u70B9\u300C\u7F16\u8F91\u5206\u7EC4\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u91CC\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4\u3002")))},fo=e=>{A={id:e?.id??null,name:e?.name??"",members:e?[...e.skillIds]:[]},St="",ie=null,Be=!1,Fe=!1,h();let t=at.querySelector(".sk-group-name");t?.focus(),t?.select()},zi=()=>{if(Ie||Xe||!T||Ke())return;let e=X.find(t=>t.id===te)??X[0]??null;fo(e),at.scrollIntoView({block:"nearest"})},yo=()=>{S||(A=null,St="",ie=null,Be=!1,Fe=!1,h(),Ce.focus())},Wi=e=>{if(e==="new"){fo(null);return}let t=X.find(n=>n.id===e);t&&fo(t)},ro=()=>{at.querySelector(".sk-group-name")?.focus()},ss=async()=>{let e=A;if(!e||S||Ie)return;let t=e.name.trim();if(!t){ie=s("\u8BF7\u8F93\u5165\u5206\u7EC4\u540D\u79F0\u3002"),h(),ro();return}if(t.length>40){ie=s("\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A\u5B57\u7B26\u3002",{count:40}),h(),ro();return}if(X.some(l=>l.id!==e.id&&l.name.trim().toLowerCase()===t.toLowerCase())){ie=s("\u5DF2\u7ECF\u6709\u540D\u4E3A\u300C{name}\u300D\u7684\u5206\u7EC4\u3002",{name:t}),h(),ro();return}if(e.members.length===0){ie=s("\u5206\u7EC4\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6210\u5458\u3002"),h();return}let n=e.id??Fi(),o={id:n,name:t,skillIds:[...e.members]},r=e.id?X.map(l=>l.id===e.id?o:l):[...X,o];S="groups",ie=null,h();try{X=en(await Se("POST","/groups",{version:1,groups:r,revision:on})),Ie=null,te=n,ce=null;let l=X.find(c=>c.id===n)??null;A=l?{id:l.id,name:l.name,members:[...l.skillIds]}:null,v={text:s("\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002",{name:t}),tone:"success"},ue.toast({kind:"success",message:s("\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002",{name:t})}).catch(()=>{})}catch(l){ie=oe(l)}finally{S=null,h()}},ji=()=>{!A?.id||S||(Be=!0,Fe=!1,h())},qi=async()=>{if(!A?.id||S)return;let e=A.id,t=X.filter(n=>n.id!==e);S="groups",Be=!1,ie=null,h();try{X=en(await Se("POST","/groups",{version:1,groups:t,revision:on})),Ie=null,ce?.id===e&&(ce=null),te===e&&(te=null);let n=X.find(o=>o.id===te)??X[0]??null;te=n?.id??null,A=n?{id:n.id,name:n.name,members:[...n.skillIds]}:null,v={text:s("\u5DF2\u5220\u9664\u5206\u7EC4\u3002"),tone:"success"}}catch(n){ie=oe(n)}finally{S=null,h()}},Ji=()=>{if(!(S||Xe||Ie)){if(Kt(X).added.length===0){v={text:s("\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002"),tone:"info"},h();return}Fe=!0,Be=!1,h()}},Yi=async()=>{if(S)return;let{groups:e,added:t}=Kt(X);if(Fe=!1,t.length===0){v={text:s("\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002"),tone:"info"},h();return}S="groups",ie=null,h();try{X=en(await Se("POST","/groups",{version:1,groups:e,revision:on})),Ie=null,v={text:s("\u5DF2\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\u3002",{count:t.length}),tone:"success"}}catch(n){ie=oe(n)}finally{S=null,h()}},Qi=()=>{if(at.replaceChildren(),!A)return;let e=A,t=d("section","sk-group-editor");t.setAttribute("aria-label",s("\u7F16\u8F91\u5206\u7EC4"));let n=d("div","sk-section-head");n.append(d("h2","sk-section-title",s("\u7F16\u8F91\u5206\u7EC4")),W(s("\u5173\u95ED"),yo,!1,!!S)),t.append(n);let o=d("label","sk-field");o.append(d("span","sk-field-label",s("\u9009\u62E9\u5206\u7EC4")));let r=d("select","sk-input");r.setAttribute("aria-label",s("\u9009\u62E9\u5206\u7EC4"));let l=d("option","",s("\u65B0\u5EFA\u5206\u7EC4"));l.value="new",r.append(l);for(let I of X){let L=d("option","",`${I.name}\uFF08${I.skillIds.length}\uFF09`);L.value=I.id,r.append(L)}r.value=e.id??"new",r.disabled=!!S,r.addEventListener("change",()=>Wi(r.value)),o.append(r);let c=d("label","sk-field");c.append(d("span","sk-field-label",s("\u540D\u79F0")));let p=d("input","sk-input sk-group-name");p.type="text",p.value=e.name,p.maxLength=40,p.placeholder=s("\u4F8B\u5982\uFF1A\u65E5\u5E38\u5F00\u53D1"),p.autocomplete="off",p.spellcheck=!1,p.disabled=!!S,p.addEventListener("input",()=>{A&&(A.name=p.value,ie=null)}),p.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),!(I.isComposing||I.keyCode===229)&&ss())}),c.append(p),t.append(o,c);let _=d("fieldset","sk-members"),E=d("legend","",s("\u6210\u5458\uFF08{count}\uFF09",{count:e.members.length}));_.append(E);let O=d("div","sk-members-tools"),x=d("input","sk-member-filter");x.type="search",x.value=St,x.placeholder=s("\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID"),x.setAttribute("aria-label",s("\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID")),x.disabled=!!S,O.append(x,W(s("\u5168\u9009"),()=>{if(!A)return;let I=T?.skills.map(M=>M.id)??[],L=A.members.filter(M=>!I.includes(M));A.members=[...I,...L],h()},!1,!!S),W(s("\u6E05\u7A7A"),()=>{A&&(A.members=[],h())},!1,!!S)),_.append(O);let R=d("div","sk-member-list"),P=d("div","sk-order-box"),Q=I=>{A&&(E.textContent=s("\u6210\u5458\uFF08{count}\uFF09",{count:A.members.length}),ae(),ge(I))},ae=()=>{if(R.replaceChildren(),!A)return;let L=(T?.skills??[]).filter(M=>to(M,St,pt(M)));if(L.length===0){R.append(d("p","sk-member-empty",s("\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458")));return}for(let M of L){let B=d("label","sk-check"),ee=d("input");ee.type="checkbox",ee.checked=A.members.includes(M.id),ee.disabled=!!S,ee.addEventListener("change",()=>{A&&(ee.checked?A.members.includes(M.id)||A.members.push(M.id):A.members=A.members.filter(fe=>fe!==M.id),ie=null,E.textContent=s("\u6210\u5458\uFF08{count}\uFF09",{count:A.members.length}),ge())});let Z=d("span","sk-check-copy");Z.append(d("span","sk-check-name",os(M)),d("code","sk-check-id",M.id)),B.append(ee,Z),R.append(B)}},ge=I=>{if(P.replaceChildren(),!A||A.members.length===0)return;P.append(d("p","sk-order-title",s("\u5DF2\u9009\u6B65\u9AA4\u987A\u5E8F\uFF08{count}\uFF09",{count:A.members.length})));let L=d("ol","sk-order-list");for(let[M,B]of A.members.entries()){let ee=T?.skills.find(Pe=>Pe.id===B)??null,Z=ee?os(ee):B,fe=d("li","sk-order-item"),re=d("span","sk-order-label");re.append(d("span","sk-step",String(M+1)),d("span","sk-order-name",Z));let f=d("span","sk-order-actions"),m=d("button","sk-order-btn","\u2191");m.type="button",m.disabled=!!S||M===0,m.dataset.orderFocus=`up:${B}`,m.title=s("\u4E0A\u79FB\u300C{name}\u300D",{name:Z}),m.setAttribute("aria-label",s("\u4E0A\u79FB\u300C{name}\u300D",{name:Z})),m.addEventListener("click",()=>{A&&(A.members=eo(A.members,M,-1),Q(`up:${B}`))});let se=d("button","sk-order-btn","\u2193");se.type="button",se.disabled=!!S||M===A.members.length-1,se.dataset.orderFocus=`down:${B}`,se.title=s("\u4E0B\u79FB\u300C{name}\u300D",{name:Z}),se.setAttribute("aria-label",s("\u4E0B\u79FB\u300C{name}\u300D",{name:Z})),se.addEventListener("click",()=>{A&&(A.members=eo(A.members,M,1),Q(`down:${B}`))});let Ae=d("button","sk-order-btn","\xD7");Ae.type="button",Ae.disabled=!!S,Ae.title=s("\u79FB\u9664\u300C{name}\u300D",{name:Z}),Ae.setAttribute("aria-label",s("\u79FB\u9664\u300C{name}\u300D",{name:Z})),Ae.addEventListener("click",()=>{A&&(A.members=A.members.filter(Pe=>Pe!==B),Q())}),f.append(m,se,Ae),fe.append(re,f),L.append(fe)}P.append(L),I&&Array.from(P.querySelectorAll("[data-order-focus]")).find(B=>B.dataset.orderFocus===I&&!B.disabled)?.focus()};x.addEventListener("input",()=>{St=x.value,ae()}),ae(),ge(),_.append(R,P);let C=new Set(T?.skills.map(I=>I.id)??[]),ne=e.members.filter(I=>!C.has(I));if(ne.length>0){let I=d("div","sk-missing");I.append(d("span","sk-missing-label",s("\u76EE\u5F55\u4E2D\u7F3A\u5931\uFF1A")));for(let L of ne){let M=d("button","sk-missing-chip",`${L} \xD7`);M.type="button",M.disabled=!!S,M.title=s("\u4ECE\u5206\u7EC4\u79FB\u9664\u8FD9\u4E2A\u7F3A\u5931\u6210\u5458"),M.addEventListener("click",()=>{A&&(A.members=A.members.filter(B=>B!==L),h())}),I.append(M)}_.append(I)}if(t.append(_),ie){let I=d("p","sk-editor-error",ie);I.setAttribute("role","alert"),t.append(I)}let de=d("div","sk-editor-actions");if(e.id&&de.append(W(s("\u5220\u9664\u5206\u7EC4"),ji,!1,!!S)),de.append(W(s("\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4"),Ji,!1,!!S),W(e.id?s("\u4FDD\u5B58\u66F4\u6539"):s("\u65B0\u5EFA\u5206\u7EC4"),()=>void ss(),!0,!!S)),t.append(de),Be){let I=d("div","sk-editor-confirm");I.dataset.tone="warning",I.append(d("p","",s("\u5220\u9664\u5206\u7EC4\u300C{name}\u300D\uFF1F\u6280\u80FD\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002",{name:e.name.trim()||s("\u672A\u547D\u540D")})));let L=d("div","sk-actions");L.append(W(s("\u786E\u8BA4\u5220\u9664"),()=>void qi(),!0,!!S),W(s("\u53D6\u6D88"),()=>{Be=!1,h()},!1,!!S)),I.append(L),t.append(I)}if(Fe){let I=Kt(X).added.length,L=d("div","sk-editor-confirm");L.dataset.tone="warning",L.append(d("p","",s("\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\uFF1F\u5DF2\u6709\u540C\u540D\u6216\u540C ID \u7684\u5206\u7EC4\u4F1A\u8DF3\u8FC7\uFF0C\u5F53\u524D\u5206\u7EC4\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002",{count:I})));let M=d("div","sk-actions");M.append(W(s("\u786E\u8BA4\u5BFC\u5165"),()=>void Yi(),!0,!!S),W(s("\u53D6\u6D88"),()=>{Fe=!1,h()},!1,!!S)),L.append(M),t.append(L)}t.append(d("p","sk-editor-hint",s("\u5206\u7EC4\u53EA\u5F71\u54CD\u9762\u677F\u7B5B\u9009\u548C\u6279\u91CF\u5F00\u5173\uFF0C\u4E0D\u6539\u53D8\u6280\u80FD\uFF1B\u6210\u5458\u987A\u5E8F\u51B3\u5B9A\u7EC4\u5185\u6B65\u9AA4\u53F7\uFF0C\u4FDD\u5B58\u540E\u5199\u5165 groups.json\u3002"))),at.append(t)},Zi=()=>{mt.replaceChildren();let e=T?.skills.length??0,t=d("button","sk-chip",s("\u5168\u90E8 {count}",{count:e}));t.type="button",t.dataset.group="all",t.setAttribute("aria-pressed",te===null?"true":"false"),t.addEventListener("click",()=>{te=null,h(),rs("all")}),mt.append(t);for(let n of X){let o=xt(n).length,r=d("button","sk-chip",`${n.name} ${o}`);r.type="button",r.dataset.group=n.id,r.setAttribute("aria-pressed",te===n.id?"true":"false"),r.addEventListener("click",()=>{te=n.id,h(),rs(n.id)}),mt.append(r)}Ce.textContent=s(A?"\u5173\u95ED\u7F16\u8F91":"\u7F16\u8F91\u5206\u7EC4"),Ce.setAttribute("aria-pressed",A?"true":"false"),Ce.disabled=Xe||!!Ie||!!S||!T||Ke(),Ce.title=Xe?s("\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026"):Ie?s("\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u4FEE\u590D\u6587\u4EF6\u540E\u91CD\u65B0\u8BFB\u53D6"):T?Ke()?s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6"):"":s("\u6280\u80FD\u5217\u8868\u5C1A\u672A\u8BFB\u53D6"),Li.update({value:te??"all",options:[{id:"all",label:s("\u5168\u90E8 {count}",{count:e})},...X.map(n=>({id:n.id,label:`${n.name} ${xt(n).length}`,hint:Cs(n)}))]})},ea=()=>{if(uo.replaceChildren(),!T||!te)return;let e=T,t=X.find(x=>x.id===te);if(!t)return;let n=xt(t),o=t.skillIds.filter(x=>!n.includes(x)),l=n.map(x=>e.skills.find(R=>R.id===x)).filter(x=>!!x).some(x=>x.state==="conflict"),c=Ke()||l||n.length===0||o.length>0,p=d("div","sk-groupbar"),_=d("div","sk-groupbar-text");_.append(d("strong","",t.name),d("span","sk-group-state",s("{count} \u4E2A \xB7 {state}",{count:n.length,state:Cs(t)}))),o.length>0&&_.append(d("p","sk-group-warning",s("\u7F3A\u5931\uFF1A{names}",{names:o.join(", ")})));let E=d("div","sk-groupbar-actions");E.append(W(s("\u542F\u7528\u6574\u7EC4"),()=>void is(t,!0),!1,c),W(s("\u5173\u95ED\u6574\u7EC4"),()=>void is(t,!1),!1,c));let O=W(s("\u4EC5\u542F\u7528\u672C\u7EC4"),()=>ta(t),!1,c||o.length>0);o.length>0&&(O.title=s("\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4")),E.append(O),p.append(_,E),uo.append(p)},is=async(e,t)=>{if(!T||S)return;let n=[...e.skillIds];if(n.length!==0){S=`group:${e.id}:${t?"on":"off"}`,ce=null,he=null,v=null,h();try{T=Ze(await Se("POST","/skills/batch",{enable:t?n:[],disable:t?[]:n})),v={text:t?s("\u5DF2\u542F\u7528\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n.length}):s("\u5DF2\u5173\u95ED\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n.length}),tone:"success"},ue.toast({kind:"success",message:t?s("\u5DF2\u542F\u7528\u300C{name}\u300D",{name:e.name}):s("\u5DF2\u5173\u95ED\u300C{name}\u300D",{name:e.name})}).catch(()=>{})}catch(o){v={text:oe(o),tone:"error"},S=null,h(),Rt(!1,!0);return}S=null,h()}},ta=e=>{if(!T||S)return;let t=xt(e),n=e.skillIds.filter(o=>!t.includes(o));t.length===0||n.length>0||(ce=e,he=null,v=null,h(),xe.scrollIntoView({block:"nearest"}),xe.querySelector("button")?.focus())},na=async()=>{if(!T||S||!ce)return;let e=ce;ce=null;let t=[...e.skillIds],n=t.filter(l=>!T.skills.some(c=>c.id===l));if(t.length===0||n.length>0){v={text:s("\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u672A\u6267\u884C\u3002"),tone:"error"},h();return}let o=new Set(e.skillIds),r=T.skills.filter(l=>!o.has(l.id)).map(l=>l.id);S=`group-only:${e.id}`,v=null,h();try{T=Ze(await Se("POST","/skills/batch",{enable:t,disable:r})),v={text:s("\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D\uFF0C\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:r.length}),tone:"success"},ue.toast({kind:"success",message:s("\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D",{name:e.name})}).catch(()=>{})}catch(l){v={text:oe(l),tone:"error"},S=null,h(),Rt(!1,!0);return}S=null,h()},as=async(e,t)=>{try{await ue.writeClipboard(e),ue.toast({kind:"success",message:t}).catch(()=>{})}catch(n){v={text:oe(n),tone:"error"},ws()}},so=(e,t)=>{let n=d("span","sk-menu-slot"),o=t.activePaths[0]??t.disabledPaths[0]??null;Zn(n,{label:"\u22EF",variant:"ghost",size:"sm",items:[{id:"copy-path",label:s("\u590D\u5236\u5165\u53E3\u8DEF\u5F84"),disabled:!o},{id:"copy-id",label:s("\u590D\u5236\u6280\u80FD ID")},{separator:!0},{id:"retranslate",label:s("\u5355\u72EC\u91CD\u8BD1\u6B64\u9879"),disabled:ye||!!S}],onSelect:l=>{l==="copy-path"&&o?as(o,s("\u5DF2\u590D\u5236\u5165\u53E3\u8DEF\u5F84\u3002")):l==="copy-id"?as(t.id,s("\u5DF2\u590D\u5236\u6280\u80FD ID\u3002")):l==="retranslate"&&la(t)}});let r=n.querySelector(".oc-sdk-btn");r&&(r.setAttribute("aria-label",`${s("\u66F4\u591A\u64CD\u4F5C")} ${t.name}`),r.title=s("\u66F4\u591A\u64CD\u4F5C")),e.append(n)},oa=e=>{let t=d("div","sk-skill-action"),n=d("span","sk-action-note"),o=d("div","sk-action-top"),r=Ke();if(e.state==="conflict"){n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":"\u5148\u5904\u7406\u51B2\u7A81");let p=d("button","sk-inline-button",s("\u5904\u7406\u51B2\u7A81"));return p.type="button",p.disabled=!!S||r,p.addEventListener("click",()=>{gt.scrollIntoView({block:"nearest"}),gt.querySelector("button")?.focus()}),o.append(p),so(o,e),t.append(n,o),t}if(e.state==="mixed"){n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":"\u90E8\u5206\u5165\u53E3\u5173\u95ED");let p=d("div","sk-mini-actions"),_=d("button","sk-inline-button",s("\u5168\u90E8\u542F\u7528"));_.type="button",_.disabled=!!S||r,_.addEventListener("click",()=>void io(e,!0));let E=d("button","sk-inline-button",s("\u5168\u90E8\u5173\u95ED"));return E.type="button",E.disabled=!!S||r,E.addEventListener("click",()=>void io(e,!1)),p.append(_,E),so(p,e),t.append(n,p),t}let l=e.state==="enabled",c=d("button","sk-switch");return c.type="button",c.setAttribute("role","switch"),c.setAttribute("aria-checked",l?"true":"false"),c.setAttribute("aria-label",`${s(l?"\u5173\u95ED":"\u5F00\u542F")} ${e.name}`),c.dataset.skillId=e.id,c.disabled=!!S||r,c.append(d("span","sk-thumb")),c.addEventListener("click",()=>{c.disabled||io(e,!l)}),l?n.textContent=r?s("\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6"):e.advertised?s("\u6A21\u578B\u53EF\u89C1"):s("\u6A21\u578B\u4E0D\u53EF\u89C1"):n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":"\u5165\u53E3\u5DF2\u5173\u95ED"),o.append(c),so(o,e),t.append(n,o),t},ra=(e,t=0)=>{let n=d("article","sk-skill");n.dataset.state=e.state,n.setAttribute("role","listitem");let o=d("div","sk-skill-main"),r=d("div","sk-skill-head");if(t>0){let x=d("span","sk-step",String(t));x.title=s("\u7B2C {step} \u6B65",{step:t}),x.setAttribute("aria-label",s("\u7B2C {step} \u6B65",{step:t})),r.append(x)}let l=Le==="translated"?pt(e):null;r.append(d("strong","sk-name",l?.nameZh||e.name),Gi(Di(e),Pi(e)));let c=d("div","sk-meta");l&&c.append(d("span","sk-original-name",e.name)),c.append(d("code","sk-id",e.id)),e.estimatedTokens>0&&c.append(d("span","sk-token",s("~{tokens} tok",{tokens:e.estimatedTokens.toLocaleString(Qe.locale)})));let p=l?.descriptionZh||e.description,_=p||s("\u65E0 description\uFF0C\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002"),E=d("p","sk-desc",_),O=Wt.has(e.id);if(O&&E.classList.add("is-expanded"),o.append(r,c,E),p.length>88||p.includes(`
`)){let x=d("button","sk-desc-toggle",s(O?"\u6536\u8D77\u8BF4\u660E":"\u5C55\u5F00\u8BF4\u660E"));x.type="button",x.setAttribute("aria-expanded",O?"true":"false"),x.addEventListener("click",()=>{let R=!Wt.has(e.id);R?Wt.add(e.id):Wt.delete(e.id),E.classList.toggle("is-expanded",R),x.textContent=s(R?"\u6536\u8D77\u8BF4\u660E":"\u5C55\u5F00\u8BF4\u660E"),x.setAttribute("aria-expanded",R?"true":"false")}),o.append(x)}if(e.warnings.length>0){let x=d("p","sk-warn",e.warnings.slice(0,2).map(R=>$e(R)??R).join(" \xB7 "));o.append(x)}return n.append(o,oa(e)),n},sa=()=>{kt="",dt="all",bt="default",vs.update({value:"",placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09")}),Ao(),Oo.update({value:"all",options:bo()}),Ro.update({value:"default",options:xo()}),Ot()},Ot=()=>{if(Tt.replaceChildren(),!T)return;let e=te?X.find(o=>o.id===te):null,t=e?e.skillIds.map(o=>T?.skills.find(r=>r.id===o)).filter(o=>!!o):T.skills,n=Xr(t,{query:kt,stateFilter:dt,sortMode:bt,getTranslation:pt});if(n.length===0){let o=kt.trim().length>0||dt!=="all",r=d("div","sk-empty");if(r.append(d("h2","",T.skills.length===0?s("\u6CA1\u6709\u53D1\u73B0\u6280\u80FD"):e&&t.length===0?s("\u8FD9\u4E2A\u5206\u7EC4\u6CA1\u6709\u53EF\u7528\u6280\u80FD"):s("\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD")),d("p","",T.skills.length===0?s("\u68C0\u67E5 ~/.config/opencode/skills \u662F\u5426\u5B58\u5728\uFF0C\u6216\u91CD\u65B0\u626B\u63CF\u3002"):e&&t.length===0?s("\u68C0\u67E5\u5206\u7EC4\u91CC\u7684\u6280\u80FD\u662F\u5426\u88AB\u79FB\u9664\u3002"):s("\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u6216\u8C03\u6574\u72B6\u6001\u7B5B\u9009\u6761\u4EF6\u3002"))),T.skills.length>0&&o){let l=d("div","sk-empty-actions");l.append(W(s("\u91CD\u7F6E\u7B5B\u9009"),sa)),r.append(l)}Tt.append(r);return}for(let o of n){let r=e&&e.skillIds.length>1?e.skillIds.indexOf(o.id)+1:0;Tt.append(ra(o,r))}},ia=()=>{let e=T?T.root.error?1:T.summary.blockingConflicts>0?T.summary.blockingConflicts:null:null;e!==es&&(es=e,ue.setBadge(e).catch(()=>{}))},h=()=>{At.setAttribute("aria-busy",Te?"true":"false"),ia(),Vi(),Bi(),ws(),Ki(),Zi(),Qi(),ea(),$i(),Ot(),Mi.update({label:s(Te?"\u8BFB\u53D6\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF"),loading:Te,disabled:Te||!!S});let e=Ke();Ts.update({disabled:Te||!!S||!T||e}),hs.update({disabled:Te||!!S||!T||e})},aa=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(n=>n.dataset.skillId===e)?.focus()},Rt=async(e=!1,t=!1)=>{if(!Te){Te=!0,t||(je=null),e&&h();try{T=Ze(await Se("GET","/skills")),je=null}catch(n){t||(je=oe(n))}finally{Te=!1,h()}}},ls=Promise.resolve(),Ms=e=>{let t=ls.then(e,e);return ls=t.catch(()=>{}),t},vo=(e,t)=>Ms(async()=>{let n=Fr(e,t,T?.skills??[]);return Object.keys(n).length?(lt=mo(await Se("POST","/translations",{version:1,locale:"zh-CN",entries:n})),Y=null,Object.keys(n).filter(o=>lt.entries[o]?.requestToken===n[o].requestToken)):[]}),Us=e=>Ms(async()=>{st(e.map(n=>({id:n.id,name:n.name,description:n.description,hash:n.contentHash,requestToken:"0".repeat(36)})));let t=mo(await Se("POST","/translations/begin",{items:e.map(n=>({id:n.id,hash:n.contentHash}))}));return lt=t,st(e.map(n=>{let o=t.requests?.[n.id];if(!o||o.hash!==n.contentHash)throw new Error("\u7FFB\u8BD1\u8BF7\u6C42\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5\u3002");return{id:n.id,name:n.name,description:n.description,hash:o.hash,requestToken:o.token}}))}),Ns=async e=>{if(e.request.system===zt){if(!e.ok){ye||(Y=e.error,v={text:e.error,tone:"error"},h());return}if(!T){ht.length<8&&ht.push(e);return}try{if(!(await vo(e.request.prompt,e.result.text)).length)return}catch(t){Y=oe(t),v={text:Y,tone:"error"},h();return}ct||(Le="translated",ct=!0),ye||(v=Y?{text:s("\u7FFB\u8BD1\u5DF2\u8865\u5168\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",{error:Y}),tone:"warning"}:{text:s("\u4E0A\u6B21\u672A\u5B8C\u6210\u7684\u7FFB\u8BD1\u5DF2\u8865\u5168\u3002"),tone:"success"}),h()}},Ls=async()=>{if(!T||ye)return;let e=T.skills.filter(r=>!pt(r));if(e.length===0){v={text:s("\u4E2D\u6587\u8BF4\u660E\u5DF2\u662F\u6700\u65B0\u3002"),tone:"success"},h();return}ye=!0,Y=null,Ve={done:0,total:e.length},v=null,h();let t=0,n=0,o=!1;try{let r=Br(e.map(l=>({...l,hash:l.contentHash,requestToken:"0".repeat(36)})));for(let l of r){let c=l,p=JSON.parse(await Us(l));for(let _=0;_<2&&c.length>0;_+=1){let E=st(p.filter(R=>c.some(P=>P.id===R.id))),O=await ue.generate({prompt:E,system:zt,maxOutputTokens:2048}),x=new Set(await vo(E,O.text));c=c.filter(R=>!x.has(R.id))}n+=c.length,t+=l.length-c.length,Ve={done:t,total:e.length},h()}}catch(r){o=!0,Y=oe(r),v={text:Y,tone:"error"}}finally{ye=!1,o||(Y?v={text:s("\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",{error:Y}),tone:"warning"}:n>0?v={text:s("\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\uFF0C{failed} \u4E2A\u5931\u8D25\uFF1B\u53EF\u518D\u70B9\u201C\u7FFB\u8BD1\u201D\u91CD\u8BD5\u3002",{done:t,failed:n}),tone:"warning"}:v={text:s("\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\u3002",{done:t}),tone:"success"}),h()}},la=async e=>{if(!(!T||ye||S)){ye=!0,Y=null,Ve={done:0,total:1},v={text:s("\u6B63\u5728\u91CD\u8BD1\u300C{name}\u300D\u2026",{name:e.name}),tone:"info"},h();try{let t=await Us([e]),n=await ue.generate({prompt:t,system:zt,maxOutputTokens:1024});if(!(await vo(t,n.text)).includes(e.id))v={text:s("\u672A\u80FD\u89E3\u6790\u300C{name}\u300D\u7684\u7FFB\u8BD1\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5\u3002",{name:e.name}),tone:"warning"};else if(Le="translated",ct=!0,Y)v={text:s("\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}",{error:Y}),tone:"warning"};else{let r=s("\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u4E2D\u6587\u8BD1\u6587\u3002",{name:e.name});v={text:r,tone:"success"},ue.toast({kind:"success",message:r}).catch(()=>{})}}catch(t){Y=oe(t),v={text:Y,tone:"error"}}finally{ye=!1,Ve={done:1,total:1},h()}}},Zt=async(e=!1)=>{if(!(Xe&&!e||A)){Xe=!0,h();try{X=en(await Se("GET","/groups")),Ie=null,te&&!X.some(t=>t.id===te)&&(te=null)}catch(t){Ie=Ci(t)}finally{Xe=!1,h()}}},Eo=async(e=!1)=>{if(Te)return;Te=!0,e&&h();let[t,n]=await Promise.allSettled([Se("GET","/skills"),Se("GET","/translations")]);if(t.status==="fulfilled")try{T=Ze(t.value),je=null}catch(o){je=oe(o)}else je=oe(t.reason);if(n.status==="fulfilled")try{lt=mo(n.value),Y=null,!ct&&Object.keys(lt.entries).length>0&&(Le="translated")}catch(o){Y=oe(o)}else Y=oe(n.reason);if(Te=!1,h(),T&&ht.length>0){let o=ht;ht=[];for(let r of o)Ns(r)}},io=async(e,t)=>{if(!S){S=`toggle:${e.id}`,he=null,ce=null,v=null,h();try{T=Ze(await Se("POST","/skills/toggle",{id:e.id,enabled:t})),v={text:t?s("\u5DF2\u542F\u7528 {name}\u3002",{name:e.name}):s("\u5DF2\u5173\u95ED {name}\uFF1BOpenCode \u4E0B\u4E00\u6B21\u626B\u63CF\u540E\u4E0D\u518D\u53D1\u73B0\u5B83\u3002",{name:e.name}),tone:"success"},ue.toast({kind:"success",message:t?s("\u5DF2\u542F\u7528 {name}",{name:e.name}):s("\u5DF2\u5173\u95ED {name}",{name:e.name})}).catch(()=>{})}catch(n){v={text:oe(n),tone:"error"},S=null,h(),Rt(!1,!0);return}S=null,h(),aa(e.id)}},cs=async(e,t)=>{if(S)return;let n=e.activePath??e.disabledPath;if(n){S=`resolve:${n}`,v=null,h();try{let o=await Se("POST","/skills/resolve",{path:n,keep:t}),r=o&&typeof o=="object"&&typeof o.backupPath=="string"?o.backupPath:null;T=Ze(o),v={text:t==="enabled"?s("\u5DF2\u4FDD\u7559\u542F\u7528\u5165\u53E3{suffix}\u3002",{suffix:r?s("\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}",{path:r}):""}):s("\u5DF2\u4FDD\u7559\u5173\u95ED\u5165\u53E3{suffix}\u3002",{suffix:r?s("\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}",{path:r}):""}),tone:"success"},ue.toast({kind:"success",message:s("\u5165\u53E3\u51B2\u7A81\u5DF2\u5904\u7406")}).catch(()=>{})}catch(o){v={text:oe(o),tone:"error"},S=null,h(),Rt(!1,!0);return}S=null,h()}},Ps=e=>{!T||S||(he=e,ce=null,v=null,h(),xe.scrollIntoView({block:"nearest"}),xe.querySelector("button")?.focus())},ca=async()=>{if(he===null||S)return;let e=he;he=null,ce=null,S="bulk",v=null,h();try{let t=await Se("POST","/skills/bulk",{enabled:e}),n=t&&typeof t=="object"&&Array.isArray(t.changed)?t.changed.filter(o=>typeof o=="string"):[];T=Ze(t),v={text:e?s("\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:n.length}):s("\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:n.length}),tone:"success"},ue.toast({kind:"success",message:e?s("\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:n.length}):s("\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:n.length})}).catch(()=>{})}catch(t){v={text:oe(t),tone:"error"},S=null,h(),Rt(!1,!0);return}S=null,h()},ds=()=>{At.setAttribute("aria-label",s("\u6280\u80FD\u5F00\u5173")),ms.textContent=s("\u6280\u80FD\u5F00\u5173"),nn.setAttribute("aria-label",s("\u6280\u80FD\u8BF4\u660E\u8BED\u8A00")),Ts.update({label:s("\u5168\u90E8\u542F\u7528")}),hs.update({label:s("\u5168\u90E8\u5173\u95ED")}),vs.update({value:kt,placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09")}),Ao(),Oo.update({value:dt,options:bo()}),qt?.setAttribute("aria-label",s("\u72B6\u6001\u7B5B\u9009")),Ro.update({value:bt,options:xo()}),Jt?.setAttribute("aria-label",s("\u6392\u5E8F\u65B9\u5F0F")),Rs.textContent=s("\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002"),ys.textContent=s("\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002"),Yt?.setAttribute("aria-label",s("\u5206\u7EC4\u7B5B\u9009")),Ce.textContent=s(A?"\u5173\u95ED\u7F16\u8F91":"\u7F16\u8F91\u5206\u7EC4"),Ce.setAttribute("aria-pressed",A?"true":"false"),h()};ue.onLateGenerateResult(e=>{Ns(e)});ue.onReady(e=>{Hn(e,document.documentElement);let t=Qe.setLocale(e.locale);if(no(Qe),document.title=s("\u6280\u80FD\u5F00\u5173"),ts){if(!t){h();return}v=null,ie=null,ds(),Eo(!0),Zt(!0);return}ts=!0,t&&ds(),Eo(!0),Zt(!0)});document.title=s("\u6280\u80FD\u5F00\u5173");h();})();
