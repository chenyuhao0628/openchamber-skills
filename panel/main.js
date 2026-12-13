"use strict";(()=>{var C="openchamber.sdk";var Pt="data-oc-scrolling",Sn=`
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
:hover, [${Pt}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${Pt}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${Pt}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${Pt}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function gn(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",o=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;r.hasAttribute("data-oc-scrolling")||r.setAttribute("data-oc-scrolling","");let i=n.get(r);i!==void 0&&clearTimeout(i),n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Si=`(${gn.toString()})(document);`;var h=class extends Error{code;constructor(t,n){super(n),this.name="HostRequestError",this.code=t}},oe=(e,t=1024)=>{if(!e.trim()||e.length>t)throw new h("HOST_REJECTED",`Identity must contain 1 to ${t} characters.`)};var ar=8e3,cr=192e3,lr=12e4;var gi=e=>{let t=[],n=0,o=0;return{push:r=>{for(t.push(r),o+=r.length;o-n>e&&t.length>1;){let i=t.shift();o-=i?.length??0,n=0}},pull:r=>{let i=0;for(;i<r.length&&t.length>0;){let c=t[0],l=Math.min(r.length-i,c.length-n);r.set(c.subarray(n,n+l),i),i+=l,n+=l,n>=c.length&&(t.shift(),o-=c.length,n=0)}r.fill(0,i)},clear:()=>{t.length=0,n=0,o=0},get size(){return o-n}}},dr=({isEnabled:e,envelope:t,nextId:n,send:o,postClose:r})=>{let i=null;return{open:async()=>{if(i)throw new h("HOST_REJECTED","The microphone is already open in this frame.");if(!e())throw new h("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let f=globalThis.AudioContext;if(!(f instanceof Function))throw new h("UNSUPPORTED","This frame has no Web Audio.");let _=new f;if(_.sampleRate<ar||_.sampleRate>cr)throw _.close().catch(()=>{}),new h("UNSUPPORTED",`Audio at ${_.sampleRate} Hz is not supported.`);let T=_.state==="suspended"?_.resume().catch(()=>{}):void 0,g=gi(Math.round(_.sampleRate/4)),I=_.createScriptProcessor(1024,1,1);I.onaudioprocess=v=>g.pull(v.outputBuffer.getChannelData(0));let G=_.createMediaStreamDestination();I.connect(G);let D=new Set,X={queue:g,endedListeners:D,release:()=>{I.onaudioprocess=null,I.disconnect(),g.clear();for(let v of G.stream.getTracks())v.stop();_.close().catch(()=>{})}};i=X;try{let v=await o({...t,type:"microphone-open",id:n(),payload:{sampleRate:_.sampleRate}},lr);if(!v||!("opened"in v)||v.opened!==!0)throw new h("HOST_REJECTED","Host did not open the microphone.");if(await T,i!==X)throw new h("DISCONNECTED","The microphone closed while it was opening.")}catch(v){throw i===X&&(i=null),X.release(),r(),v}return{stream:G.stream,close:()=>{i===X&&(i=null,X.release(),r())},onEnded:v=>(D.add(v),()=>{D.delete(v)})}},handleMessage:f=>{if(f.type==="microphone-audio"){i?.queue.push(f.payload.samples);return}let _=i;if(_){i=null,_.release();for(let T of _.endedListeners)try{T(f.payload.reason)}catch(g){console.error(g)}}},release:()=>{i&&(r(),i.release(),i=null)}}};var Er=/^[a-z][a-z0-9-]{0,39}$/;var pr=e=>Object(e)===e&&!Array.isArray(e),kn=(e,t)=>Object.keys(e).every(n=>t.includes(n)),ur=e=>String(e)===e&&e.length>=1&&e.length<=60,fr=e=>String(e)===e&&e.length>=1&&e.length<=80,_r=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let n of e){if(!pr(n)||!Er.test(n.id)||!ur(n.label)||n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1||t.has(n.id))return!1;if(t.add(n.id),n.kind==="button"){if(!kn(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!kn(n,["kind","id","label","value","options","disabled"])||!fr(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let o=new Set;for(let r of n.options){if(!pr(r)||!kn(r,["value","label"])||!fr(r.value)||!ur(r.label)||o.has(r.value))return!1;o.add(r.value)}if(!o.has(n.value))return!1}return!0};var Ci=1024*1024;var mr=["{id}","{segment}","{segments+}"];var Pc=new Set(mr);var Tr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Vc=new Set(Tr);var bn=e=>"bytes"in e?e.bytes.byteLength:e.content.length,hr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==t.bytes[n])return!1;return!0};var gr=128,kr=256,br=864e5,Sr=(e,t)=>String(e)===e&&e.length>0&&e.length<=t,An=e=>e!=null&&Object(e)===e&&Sr(e.providerID,gr)&&Sr(e.modelID,kr),Ui=e=>!!(e&&"model"in e&&(e.model===null||An(e.model))),Ar=(e,t,n,o)=>({pickModel:async(r={})=>{if(!o())return n("UNSUPPORTED","This OpenChamber cannot show its model picker to extensions.");let i=r.current;if(i!==void 0&&!An(i))return n("HOST_REJECTED","current needs a providerID and a modelID.");let c=await e({channel:C,v:1,type:"pick-model",id:t(),payload:i?{current:{providerID:i.providerID,modelID:i.modelID}}:{}},br);return Ui(c)?c.model:n("HOST_REJECTED","Host did not return a model choice.")}});var xr=/^[A-Za-z0-9_-]{1,80}$/;var Rr=["left","right","top","bottom"];var Or=(e,t=0,n={remaining:16e3})=>{if(--n.remaining<0||t>=32)return!1;if(e===null)return!0;let o=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let r of o)if(!Or(r,t+1,n))return!1;return!0},xn=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(xn);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(xn)}return String(e)===e||Number.isFinite(e)},Rn=e=>{try{return String(e.id)!==e.id||!xr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Rr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Or(e.data)||!xn(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var yr=/^[0-9a-f]{7,64}$/i,Ir=e=>yr.test(e),On=255,vr=(e,t,n)=>({openSurface:(o,r)=>e({channel:C,v:1,type:"open-surface",id:t(),payload:r===void 0?{surfaceId:o}:{surfaceId:o,options:r}}),openCommit:o=>Ir(o)?e({channel:C,v:1,type:"open-commit",id:t(),payload:{sha:o}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:o})=>{let r=o.trim();return!r||r.length>On?n(`Base must contain 1 to ${On} characters.`):e({channel:C,v:1,type:"open-walkthrough",id:t(),payload:{base:r}})}});var In=2e3;var Cr=["file","directory","other","missing"],vn=e=>!!(e&&"sessionId"in e),wn=e=>!!(e&&"sent"in e&&!("sessionId"in e));var Dt=500,Gt=32e3,Mr=16e3,Ur=128,Nr=200,Ht=2e3,Lr=16e3,Pr=80,Dr=200,Gr=16e3;var Hr=2e3;var Cn=2e4,Xt=1024,$t=2e6;var qe=64e3,Vt=8e3,Mn=4e3;var Un=96e4,Ni=60*6e4;var Xr=999,$r=1e4,mt=500,Bt=1024,Nn=512,Ft=2048,Tt=32,Ln=12e4,Vr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Br=["stopped","starting","ready","failed"],Li=new Set(Vr),Fr=e=>Li.has(e),Kr=e=>e&&Fr(e)?e:"HOST_REJECTED",ot=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(ot):Object(e)===e?Object.values(e).every(ot):!1,jr=e=>ot(e)&&JSON.stringify(e).length<=Gr,wr=e=>e?.trim().slice(0,Dr)??"",Je=e=>{let t=e.id.trim().slice(0,Ur),n=e.title.trim().slice(0,Nr),o=e.url.trim().slice(0,Ht),r=e.text?.trim().slice(0,Lr),i=e.author?.trim().slice(0,Pr),c=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:t,title:n||t,url:o,kind:c};if(r&&(l.text=r),i&&(l.author=i),c==="pull"){let u=wr(e.branches?.head),f=wr(e.branches?.base);u&&f&&(l.branches={head:u,base:f})}return jr(e.data)&&(l.data=e.data),l},Pn=e=>{let t=Je(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},Dn=e=>{let t={text:e.text.trim().slice(0,Mr)};return e.send&&(t.send=!0),t},Gn=e=>e===null||!Number.isFinite(e)?null:Math.min(Xr,Math.max(0,Math.round(e))),Hn=e=>Number.isFinite(e)?Math.min($r,Math.max(0,Math.ceil(e))):0;var rt=e=>e.length>0&&e.length<=Xt&&!e.includes("\0")&&!e.includes("\\");var ht=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>Hr?!1:!e.split("/").some(n=>n==="."||n===".."),Pi=new Set(Br),Xn=e=>!!(e&&"status"in e&&Pi.has(String(e.status))&&!("body"in e)),$n=e=>!!(e&&"content"in e&&String(e.content)===e.content),Vn=e=>!!(e&&"written"in e&&e.written===!0),Bn=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),Di=new Set(Cr),Fn=e=>!!(e&&"kind"in e&&"size"in e&&Di.has(String(e.kind))&&Number.isFinite(e.size)),Kn=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Gi=new Set(["workspace","shells","knowledge","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Hi=e=>Object(e)===e?e:null,yn=e=>String(e)===e&&e.length>0,Xi=e=>{if(!yn(e.id))return null;if(e.ok===!0){let t={channel:C,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&yn(e.error)?{channel:C,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:Kr(yn(e.code)?e.code:void 0)}:null},jn=e=>{let t=Hi(e);return!t||t.channel!==C||t.v!==1?null:t.type==="result"?Xi(t):!Gi.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var zr=(e,t,n,o)=>{let r={channel:C,v:1},i=l=>l!==void 0&&(!l.trim()||l.length>1024),c=()=>n("UNSUPPORTED","This OpenChamber cannot target a session or remove a link.");return{sessionLink:l=>i(l.sessionId)?n("HOST_REJECTED","Identity must contain 1 to 1024 characters."):l.sessionId!==void 0&&!o()?c():e({...r,type:"session-link",id:t(),payload:{...Je(l),sessionId:l.sessionId}}),sessionUnlink:({url:l,sessionId:u})=>{if(i(u))return n("HOST_REJECTED","Identity must contain 1 to 1024 characters.");if(!o())return c();let f=l.trim().slice(0,Ht);return f?e({...r,type:"session-unlink",id:t(),payload:{url:f,sessionId:u}}):n("BAD_PATH","A link URL is required.")}}};var zn=67108864,Wr=3e5,Kt=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),qr=e=>!!(e&&"status"in e&&"bytes"in e&&Number.isInteger(e.status)&&e.bytes instanceof Uint8Array),Jr=(e,t,n,o,r)=>{async function i(c){if(!ht(c.path))return o();let l=c.responseType==="bytes",u=c.bytes!==void 0||l;if(u&&!r())return n("UNSUPPORTED","This OpenChamber cannot move bytes between a panel and its service.");if(c.bytes!==void 0){if(!(c.bytes instanceof Uint8Array)||c.body!==void 0||c.method==="GET")return n("HOST_REJECTED","Send bytes as a Uint8Array, without a body, on a method other than GET.");if(c.bytes.byteLength>zn)return n("FILE_TOO_LARGE",`Bytes are over ${zn}.`)}let f={channel:C,v:1,type:"service-request",id:t(),payload:c},_=await(u?e(f,Wr):e(f));if(l){if(qr(_))return _}else if(Kt(_))return _;return n("HOST_REJECTED","Host service request result was empty.")}return i};var Yr=e=>{if(!e||Object(e)!==e)return!1;let t=e;if(t.kind==="image"){let n=String(t.mime),o=String(t.dataUrl),r=t.background===null?null:String(t.background);return n===t.mime&&n.length>0&&o===t.dataUrl&&o.startsWith("data:")&&(r===null||r===t.background)}if(t.kind==="symbol"){let n=String(t.symbol),o=t.color===null?null:String(t.color);return n===t.symbol&&n.length>0&&(o===null||o===t.color)}return!1};var Qr=(e,t,n,o)=>{let r={channel:C,v:1},i=async c=>{c.kind!=="projects"&&n(c.projectId);let l=await e({...r,type:"workspace-read",id:t(),payload:c});return!l||!("kind"in l)||!("state"in l)||l.kind!==c.kind?o("Host did not return workspace data."):l};return{listProjects:async()=>{let c=await i({kind:"projects"});return c.kind!=="projects"?o("Expected projects."):c},getProjectIcon:async c=>{n(c);let l=await e({...r,type:"project-icon",id:t(),payload:{projectId:c}});return Yr(l)?l:o("Host did not return a project icon.")},listWorktrees:async c=>{let l=await i({kind:"worktrees",projectId:c});return l.kind!=="worktrees"?o("Expected worktrees."):l},listSessions:async c=>{let l=await i({kind:"sessions",projectId:c});return l.kind!=="sessions"?o("Expected sessions."):l}}};var st={channel:C,v:1},Wn=e=>Number.isSafeInteger(e)&&e>=0,Zr=e=>Array.isArray(e.plans)&&Array.isArray(e.todos)&&Wn(e.plansTotal)&&Wn(e.todosTotal)&&(e.complete===!0||e.complete===!1)&&["ready","loading","error"].includes(e.state),es=({send:e,post:t,nextId:n,isDisposed:o,emit:r})=>{let i=new Map;return{calls:{listKnowledge:async(l,u)=>{oe(l,1024);let{plansOffset:f,todosOffset:_}=u??{};if([f,_].some(g=>g!==void 0&&!Wn(g)))throw new h("HOST_REJECTED","Knowledge offsets must be non-negative safe integers.");let T=await e({...st,type:"knowledge-list",id:n(),payload:{projectId:l,plansOffset:f,todosOffset:_}});if(!T||!("kind"in T)||T.kind!=="knowledge"||T.projectId!==l||!Zr(T))throw new h("HOST_REJECTED","Host did not return project knowledge.");return T},onKnowledge:async(l,u)=>{oe(l,1024);let f=n(),_=()=>{!i.delete(f)||o()||t({...st,type:"knowledge-unsubscribe",id:n(),payload:{subscriptionId:f}})};i.set(f,T=>{T?.kind==="knowledge"&&T.projectId===l&&Zr(T)&&u(T)});try{await e({...st,type:"knowledge-subscribe",id:n(),payload:{subscriptionId:f,projectId:l}})}catch(T){throw _(),T}return _},readKnowledgePlan:async(l,u)=>{oe(l,1024),oe(u,1024);let f=await e({...st,type:"knowledge-read-plan",id:n(),payload:{projectId:l,planId:u}});if(!f||!("id"in f)||f.id!==u||!("title"in f)||String(f.title)!==f.title||!("body"in f)||String(f.body)!==f.body)throw new h("HOST_REJECTED","Host did not return a project plan.");return{id:f.id,title:f.title,body:f.body}},openKnowledgePlan:async(l,u)=>{oe(l,1024),oe(u,1024),await e({...st,type:"knowledge-open-plan",id:n(),payload:{projectId:l,planId:u}})}},push:({payload:l})=>{let u=i.get(l.subscriptionId);u&&r([u],l.snapshot)},dispose:()=>{for(let l of i.keys())t({...st,type:"knowledge-unsubscribe",id:n(),payload:{subscriptionId:l}});i.clear()}}};var Fi=e=>e==="any"||e==="me"||e==="created",Ki=e=>e==="all"||e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",Jn=(e,t,n)=>{let o=e.trim();if(!o||o.length>t)throw new h("HOST_REJECTED",`${n} must contain 1 to ${t} characters.`);return o},qn=(e,t,n)=>e===void 0?void 0:Jn(e,t,n),ji=e=>{let t={},n=qn(e.query,Nn,"Query");n!==void 0&&(t.query=n);let o=qn(e.cursor,Ft,"Cursor");o!==void 0&&(t.cursor=o);let r=qn(e.state,Tt,"State filter");if(r!==void 0&&(t.state=r),e.people!==void 0){if(!Fi(e.people))throw new h("HOST_REJECTED",`Unknown people filter: ${String(e.people)}`);t.people=e.people}if(e.priority!==void 0){if(!Ki(e.priority))throw new h("HOST_REJECTED",`Unknown priority filter: ${String(e.priority)}`);t.priority=e.priority}return e.containerId===null?t.containerId=null:e.containerId!==void 0&&(t.containerId=Jn(e.containerId,Bt,"Container id")),t},zi=e=>e==="triage"||e==="backlog"||e==="todo"||e==="in-progress"||e==="done"||e==="canceled",Wi=e=>e==="none"||e==="urgent"||e==="high"||e==="medium"||e==="low",qi=e=>e==="project"||e==="board"||e==="sprint",pe=(e,t)=>String(e)===e&&e.length>=1&&e.length<=t,St=(e,t)=>String(e)===e&&e.length<=t,De=(e,t)=>e==null||St(e,t),Ji=e=>pe(e,2048)&&/^https?:\/\//i.test(e)&&URL.canParse(e),ts=e=>Object(e)===e&&!Array.isArray(e)&&De(e.name,256)&&De(e.avatarUrl,2048),Yi=e=>Object(e)===e&&!Array.isArray(e)&&(e.id===null||pe(e.id,1024))&&St(e.name,256)&&(e.category===null||zi(e.category)),Qi=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.id,1024)&&pe(e.name,256)&&De(e.color,32),Zi=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.id,1024)&&pe(e.label,128)&&St(e.value,1024),ea=e=>Object(e)===e&&!Array.isArray(e)&&Number.isInteger(e.total)&&e.total>=0&&Number.isInteger(e.done)&&e.done>=0&&(e.more===!0||e.more===!1),ta=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.id,1024)&&De(e.key,64)&&pe(e.name,256),na=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.id,1024)&&De(e.key,64)&&pe(e.name,256)&&(e.kind===void 0||qi(e.kind))&&(e.parent===void 0||e.parent===null||ta(e.parent)),jt=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.provider,256)&&pe(e.id,1024)&&pe(e.identifier,128)&&St(e.title,4096)&&Ji(e.url)&&(e.state===null||Yi(e.state))&&(e.priority===void 0||e.priority===null||Wi(e.priority))&&(e.labels===void 0||Array.isArray(e.labels)&&e.labels.length<=100&&e.labels.every(Qi))&&(e.fields===void 0||Array.isArray(e.fields)&&e.fields.length<=20&&e.fields.every(Zi))&&(e.assignee===void 0||e.assignee===null||ts(e.assignee))&&(e.container===void 0||e.container===null||na(e.container))&&(e.progress===void 0||e.progress===null||ea(e.progress))&&De(e.updatedAt,64)&&(e.parent===void 0||e.parent===null||jt(e.parent)),oa=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.id,1024)&&St(e.body,65536)&&De(e.createdAt,64)&&(e.author===null||ts(e.author)),ra=e=>jt(e)&&De(e.description,262144)&&(e.comments===void 0||Array.isArray(e.comments)&&e.comments.length<=100&&e.comments.every(oa))&&(e.children===void 0||Array.isArray(e.children)&&e.children.length<=100&&e.children.every(jt))&&(e.childrenMore===void 0||e.childrenMore===!0||e.childrenMore===!1),sa=e=>Object(e)!==e||Array.isArray(e)?!1:e.connected===!1?!0:e.connected===!0&&Array.isArray(e.items)&&e.items.length<=100&&e.items.every(jt)&&De(e.cursor,Ft)&&(e.hasMore===!0||e.hasMore===!1),ia=e=>Object(e)!==e||Array.isArray(e)?!1:e.connected===!1?!0:e.connected===!0&&(e.item===null||ra(e.item)),aa=e=>Object(e)===e&&!Array.isArray(e)&&pe(e.name,256)&&Array.isArray(e.stateFilters)&&e.stateFilters.length<=Tt&&e.stateFilters.every(t=>pe(t,Tt))&&(e.people===!0||e.people===!1)&&(e.priority===!0||e.priority===!1),ns=(e,t)=>!e||!("op"in e)||!("result"in e)||t!==void 0&&e.op!==t?!1:e.op==="list"?sa(e.result):e.op==="get"?ia(e.result):e.op==="filters"?aa(e.result):!1,Yn=({envelope:e,nextId:t,send:n})=>{let o=async r=>{let i=await n({...e,type:"tracker",id:t(),payload:r});if(!ns(i,r.op))throw new h("HOST_REJECTED","Host did not return tracker data.");return i};return{list:async(r={})=>{let i=await o({op:"list",options:ji(r)});if(i.op!=="list")throw new h("HOST_REJECTED","Host did not return tracker items.");return i.result},get:async r=>{let i=await o({op:"get",id:Jn(r,Bt,"Item id")});if(i.op!=="get")throw new h("HOST_REJECTED","Host did not return the tracker item.");return i.result},filters:async()=>{let r=await o({op:"filters"});if(r.op!=="filters")throw new h("HOST_REJECTED","Host did not return tracker filters.");return r.result}}};var os=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,ca=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",rs=()=>Promise.reject(new h("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),zt=()=>Promise.reject(new h("BAD_PATH",`File path must be 1 to ${Xt} characters without NUL or backslash.`)),Wt=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new h("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},w=e=>(e.value+=1,`oc-${e.value}`),no=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new h("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??(a=>a===t.parent),o=e.requestTimeoutMs??Cn,r=e.trackerTimeoutMs??Ln,i=new Set,c=new Set,l=new Set,u=new Set,f=new Set,_=new Set,T=new Set,g=new Set,I=new Set,G=new Set,D=new Set,X=new Set,v=[],se=null,ce=null,N=new Set,H=new Set,P=null,V=null,le=!1,Z=new Map,Te=new Map,Oe=new Map,y=!1,S={value:0},A=null,de=null,Pe=!1,_t=!1,qo=null,Jo=a=>a?{sessionId:a.id,phase:a.busy?"started":"completed"}:null,fe=a=>{t.parent.postMessage(a,"*")},Yo=()=>{y||t.parent===t||X.size===0||A?.features?.lateGenerateResults!==!0||fe({channel:C,v:1,type:"generate-late-listen"})},B=(a,d)=>{for(let x of a)try{x(d)}catch(R){console.error(R)}},Qo=a=>{if(!(a instanceof MessageEvent)||!n(a.source))return;let d=jn(a.data);if(!d)return;if(d.type==="workspace"){let R=Te.get(d.payload.subscriptionId);R&&B([R],d.payload.snapshot);return}if(d.type==="shells"){let R=Oe.get(d.payload.subscriptionId);R&&B([R],d.payload.snapshot);return}if(d.type==="knowledge")return hn.push(d);if(d.type==="microphone-audio"||d.type==="microphone-ended"){mn.handleMessage(d);return}if(d.type==="ready"){A=d.payload,de=Jo(d.payload.session),B(i,d.payload),B(c,d.payload.directory),B(l,d.payload.session),de&&B(u,de),B(f,d.payload.connection),B(_,d.payload.settings),B(T,d.payload.item),d.payload.block&&B(g,d.payload.block),Yo();return}if(d.type==="service-event"){B(I,d.payload);return}if(d.type==="generate-late"){X.size===0?v.push(d.payload):B(X,d.payload);return}if(d.type==="directory"){A&&(A={...A,directory:d.payload.directory}),B(c,d.payload.directory);return}if(d.type==="session"){A&&(A={...A,session:d.payload.session}),d.payload.session?de?.sessionId!==d.payload.session.id&&(de=Jo(d.payload.session)):de=null,B(l,d.payload.session);return}if(d.type==="session-lifecycle"){de=d.payload,B(u,d.payload);return}if(d.type==="connection"){A&&(A={...A,connection:d.payload.connection}),B(f,d.payload.connection);return}if(d.type==="settings"){A&&(A={...A,settings:d.payload.settings}),B(_,d.payload.settings);return}if(d.type==="item"){A&&(A={...A,item:d.payload.item}),B(T,d.payload.item);let R=a.ports[0];R?.postMessage(null),R?.close();return}if(d.type==="status-control-event"){B(G,d.payload);return}if(d.type==="popover-closed"){B(D,d.payload);return}if(d.type==="action"){let R=$=>{y||fe({channel:C,v:1,type:"action-result",id:d.id,payload:$})},F=ce;if(!F){R({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>F(d.payload)).then(()=>R({ok:!0}),$=>{let te=($ instanceof Error?$.message:String($)).trim();R({ok:!1,error:(te||"Action failed.").slice(0,mt)})});return}if(d.type==="file-open"){let R=d.payload;if(V&&hr(V,R))return;V=R,B(N,d.payload);return}if(d.type==="file-saved"){B(H,d.payload.version);return}if(d.type==="file-snapshot"){let R=te=>{y||fe({channel:C,v:1,type:"file-snapshot-result",id:d.id,payload:te})},F=te=>R({error:(te.trim()||"Could not read the edited file.").slice(0,mt)}),$=P;if(!$){F("This extension does not edit files.");return}Promise.resolve().then(()=>$(d.payload.purpose)).then(te=>{if(bn(te)>2e7){F(`The file is over ${2e7} ${"bytes"in te?"bytes":"characters"}.`);return}if(te.version.length>256){F(`The snapshot version is over ${256} characters.`);return}R({snapshot:"bytes"in te?{bytes:te.bytes,version:te.version}:{content:te.content,version:te.version}})},te=>F(te instanceof Error?te.message:String(te)));return}if(d.type==="resolve"){let R=$=>{fe({channel:C,v:1,type:"resolve-result",id:d.id,payload:$})},F=se;if(!F){R({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>F(d.payload)).then($=>R({item:$?Je($):null}),$=>{let te=($ instanceof Error?$.message:String($)).trim();R({error:(te||"Command failed.").slice(0,mt)})});return}let x=Z.get(d.id);if(x){if(clearTimeout(x.timer),Z.delete(d.id),d.ok){x.resolve(d.payload);return}x.reject(new h(d.code,d.error))}},ne=(a,d=o)=>y||t.parent===t?Promise.reject(new h("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((x,R)=>{let F=setTimeout(()=>{Z.delete(a.id),R(new h("HOST_TIMEOUT","Host did not answer in time."))},d);Z.set(a.id,{resolve:x,reject:R,timer:F}),fe(a)}),ee=a=>ne(a).then(()=>{}),z={channel:C,v:1},_n=a=>{!y&&t.parent!==t&&fe(a)},Zo=()=>_n({...z,type:"file-save"}),mn=dr({isEnabled:()=>A?.features?.microphone===!0,envelope:z,nextId:()=>w(S),send:ne,postClose:()=>{!y&&t.parent!==t&&fe({...z,type:"microphone-close",id:w(S)})}}),er=a=>{!os(a)||!ca(a)||(a.preventDefault(),Zo())},tr=a=>{!os(a)||a.key!=="Escape"||A?.surface!=="popover"||!A.popover||(a.preventDefault(),sr(A.popover.id,"escape").catch(()=>{}))},Ut=()=>{let a=A?.surface==="popover"?A.popover:void 0;if(!a)return;let d=Pe||_t;qo!==d&&(qo=d,ir(a.id,d).catch(()=>{}))},Nt=()=>{A?.surface!=="popover"||Pe||(Pe=!0,Ut())},nr=a=>{A?.surface!=="popover"||a.relatedTarget!==null||!Pe||(Pe=!1,Ut())},or=()=>{A?.surface!=="popover"||_t||(_t=!0,Ut())},rr=()=>{A?.surface!=="popover"||!_t||(_t=!1,Ut())},Tn=async(a,d)=>{a.kind!=="projects"&&oe(a.projectId);let x=w(S);Te.set(x,d);try{await ee({...z,type:"workspace-subscribe",id:w(S),payload:{subscriptionId:x,query:a}})}catch(R){throw Te.delete(x),y||fe({...z,type:"workspace-unsubscribe",id:w(S),payload:{subscriptionId:x}}),R}return()=>{!Te.delete(x)||y||fe({...z,type:"workspace-unsubscribe",id:w(S),payload:{subscriptionId:x}})}},hi=async(a,d)=>{a.kind==="session"&&oe(a.sessionId),a.kind==="project"&&oe(a.projectId);let x=w(S);Oe.set(x,d);try{await ee({...z,type:"shells-subscribe",id:w(S),payload:{subscriptionId:x,scope:a}})}catch(R){throw Oe.delete(x),y||fe({...z,type:"shells-unsubscribe",id:w(S),payload:{subscriptionId:x}}),R}return()=>{!Oe.delete(x)||y||fe({...z,type:"shells-unsubscribe",id:w(S),payload:{subscriptionId:x}})}},Lt=async a=>{if("key"in a&&(a.key.length===0||a.key.length>128))throw new h("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(a.op==="set"&&!ot(a.value))throw new h("HOST_REJECTED","Storage values must be JSON.");if(a.op==="set"&&new TextEncoder().encode(JSON.stringify(a.value)).length>65536)throw new h("HOST_REJECTED","Storage value exceeds 64 KiB.");if(a.scope==="device"&&A?.features?.deviceStorage!==!0)throw new h("UNSUPPORTED","This host does not support device storage.");let d=await ne({...z,type:"storage",id:w(S),payload:a});if(!d||!("storage"in d)||d.op!==a.op)throw new h("HOST_REJECTED","Host did not return storage data.");return d},sr=(a,d)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===a)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):ee({...z,type:"popover-close",id:w(S),payload:d?{id:a,reason:d}:{id:a}}),ir=(a,d)=>A?.features?.popovers!==!0&&!(A?.surface==="popover"&&A.popover?.id===a)?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):ee({...z,type:"popover-anchor",id:w(S),payload:{id:a,active:d}}),hn=es({send:ne,post:fe,emit:B,nextId:()=>w(S),isDisposed:()=>y});return t.addEventListener("message",Qo),fe({...z,type:"hello"}),t.addEventListener("keydown",tr,!0),t.addEventListener("pointerover",Nt),t.addEventListener("pointermove",Nt),t.addEventListener("pointerout",nr),t.addEventListener("focus",or),t.addEventListener("blur",rr),{onAction:a=>(ce=a,()=>{ce===a&&(ce=null)}),...Qr(ne,()=>w(S),oe,a=>Promise.reject(new h("HOST_REJECTED",a))),onProjects:a=>Tn({kind:"projects"},d=>{d.kind==="projects"&&a(d)}),onWorktrees:(a,d)=>Tn({kind:"worktrees",projectId:a},x=>{x.kind==="worktrees"&&d(x)}),onSessions:(a,d)=>Tn({kind:"sessions",projectId:a},x=>{x.kind==="sessions"&&d(x)}),onRunningShells:(a,d)=>hi(a,d),...hn.calls,readShellOutput:async(a,d)=>{oe(a,128);let x=d?.cursor;if(x!==void 0&&(!Number.isInteger(x)||x<0))throw new h("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let R=d?.tailBytes;if(R!==void 0&&(!Number.isInteger(R)||R<1||R>65536))throw new h("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let $=await ne({...z,type:"shell-output",id:w(S),payload:{shellId:a,cursor:x,tailBytes:R}});if(!$||typeof $.output!="string"||!Number.isFinite($.cursor))throw new h("HOST_REJECTED","Host did not return shell output.");return $},stopShell:async a=>{if(oe(a,128),(await ne({...z,type:"shell-stop",id:w(S),payload:{shellId:a}}))?.stopped!==!0)throw new h("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(a,d)=>{oe(a),await ee({...z,type:"open-session",id:w(S),payload:{sessionId:a,messageId:d?.messageId}})},storage:{get:async(a,d)=>{let x=Wt(d),R={op:"get",key:a};x&&(R.scope=x);let F=await Lt(R);return F.op==="get"&&F.found?F.value:void 0},set:async(a,d,x)=>{let R=Wt(x),F={op:"set",key:a,value:d};R&&(F.scope=R),await Lt(F)},delete:async(a,d)=>{let x=Wt(d),R={op:"delete",key:a};x&&(R.scope=x),await Lt(R)},keys:async a=>{let d=Wt(a),x={op:"keys"};d&&(x.scope=d);let R=await Lt(x);if(R.op!=="keys")throw new h("HOST_REJECTED","Expected storage keys.");return R.keys}},onReady:a=>(i.add(a),A&&a(A),()=>{i.delete(a)}),onDirectory:a=>(c.add(a),A&&a(A.directory),()=>{c.delete(a)}),onSession:a=>(l.add(a),A&&a(A.session),()=>{l.delete(a)}),onSessionLifecycle:a=>(u.add(a),de&&a(de),()=>{u.delete(a)}),onConnection:a=>(f.add(a),A&&a(A.connection),()=>{f.delete(a)}),onSettings:a=>(_.add(a),A&&a(A.settings),()=>{_.delete(a)}),onItem:a=>(T.add(a),A&&a(A.item),()=>{T.delete(a)}),onBlock:a=>(g.add(a),A?.block&&a(A.block),()=>{g.delete(a)}),onServiceEvent:a=>(I.add(a),()=>{I.delete(a)}),onStatusControl:a=>(G.add(a),()=>{G.delete(a)}),onPopoverClosed:a=>(D.add(a),()=>{D.delete(a)}),setStatusControls:a=>A?.features?.statusControls!==!0?Promise.reject(new h("UNSUPPORTED","This host does not support status controls.")):_r(a)?ee({...z,type:"status-controls",id:w(S),payload:{controls:a}}):Promise.reject(new h("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:a=>A?.features?.popovers!==!0?Promise.reject(new h("UNSUPPORTED","This host does not support popovers.")):Rn(a)?ee({...z,type:"popover-open",id:w(S),payload:a}):Promise.reject(new h("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:sr,setPopoverAnchorActive:ir,onResolve:a=>(se=a,()=>{se===a&&(se=null)}),toast:a=>{let d=a.message.trim();return!d||d.length>Dt?Promise.reject(new h("HOST_REJECTED",`Toast message must contain 1 to ${Dt} characters.`)):a.copy&&a.copy!==!0&&(!a.copy.text.length||a.copy.text.length>Gt)?Promise.reject(new h("HOST_REJECTED",`Toast copy text must contain 1 to ${Gt} characters.`)):ee({channel:C,v:1,type:"toast",id:w(S),payload:{...a,message:d}})},openUrl:a=>ee({channel:C,v:1,type:"open-url",id:w(S),payload:{url:a}}),...vr(ee,()=>w(S),a=>Promise.reject(new h("HOST_REJECTED",a))),answerBlock:a=>ee({channel:C,v:1,type:"block-answer",id:w(S),payload:{text:a.trim().slice(0,In)}}),writeClipboard:a=>ee({channel:C,v:1,type:"clipboard-write",id:w(S),payload:{text:a}}),compose:a=>ee({channel:C,v:1,type:"compose",id:w(S),payload:a}),attach:a=>ee({channel:C,v:1,type:"attach",id:w(S),payload:Je(a)}),startSession:async a=>{a.projectId!==void 0&&oe(a.projectId);let d=a.worktree;d&&d!==!0&&(d.kind==="existing"?oe(d.directory):(d.name!==void 0&&oe(d.name,200),d.baseBranch!==void 0&&oe(d.baseBranch,200)));let x=await ne({channel:C,v:1,type:"start-session",id:w(S),payload:Pn(a)},e.requestTimeoutMs??18e4);if(!vn(x))throw new h("HOST_REJECTED","Host did not return a session.");return x},prompt:a=>ne({channel:C,v:1,type:"prompt",id:w(S),payload:Dn(a)}).then(d=>{if(!wn(d))throw new h("HOST_REJECTED","Host did not return a prompt result.");return d}),...zr(ee,()=>w(S),(a,d)=>Promise.reject(new h(a,d)),()=>A?.features?.sessionLinks===!0),...Ar(ne,()=>w(S),(a,d)=>Promise.reject(new h(a,d)),()=>A?.features?.modelPicker===!0),close:()=>ee({channel:C,v:1,type:"close",id:w(S)}),oauthStart:()=>ee({channel:C,v:1,type:"oauth-start",id:w(S)}),oauthDisconnect:()=>ee({channel:C,v:1,type:"oauth-disconnect",id:w(S)}),request:a=>(ht(a.path)?ne({channel:C,v:1,type:"request",id:w(S),payload:a}):rs()).then(d=>{if(!Kt(d))throw new h("HOST_REJECTED","Host request result was empty.");return d}),serviceRequest:Jr(ne,()=>w(S),(a,d)=>Promise.reject(new h(a,d)),rs,()=>A?.features?.serviceBytes===!0),serviceStatus:()=>ne({channel:C,v:1,type:"service-status",id:w(S)}).then(a=>{if(!Xn(a))throw new h("HOST_REJECTED","Host did not return service status.");return a}),tracker:Yn({envelope:z,nextId:()=>w(S),send:a=>ne(a,r)}),readFile:a=>(rt(a)?ne({channel:C,v:1,type:"file-read",id:w(S),payload:{path:a}}):zt()).then(d=>{if(!$n(d))throw new h("HOST_REJECTED","Host did not return file content.");return d}),writeFile:(a,d)=>rt(a)?d.length>$t?Promise.reject(new h("FILE_TOO_LARGE",`Content is over ${$t} characters.`)):ne({channel:C,v:1,type:"file-write",id:w(S),payload:{path:a,content:d}}).then(x=>{if(!Vn(x))throw new h("HOST_REJECTED","Host did not confirm the write.");return x}):zt(),listDir:a=>(rt(a)?ne({channel:C,v:1,type:"file-list",id:w(S),payload:{path:a}}):zt()).then(d=>{if(!Bn(d))throw new h("HOST_REJECTED","Host did not return directory entries.");return d}),stat:a=>(rt(a)?ne({channel:C,v:1,type:"file-stat",id:w(S),payload:{path:a}}):zt()).then(d=>{if(!Fn(d))throw new h("HOST_REJECTED","Host did not return file status.");return d}),generate:a=>{let d=a.prompt.trim(),x=a.system?.trim();if(d.length===0||d.length>qe)return Promise.reject(new h("HOST_REJECTED",`Prompt must be 1 to ${qe} characters.`));if(x!==void 0&&(x.length===0||x.length>Vt))return Promise.reject(new h("HOST_REJECTED",`System prompt must be 1 to ${Vt} characters.`));let R=a.maxOutputTokens===void 0?void 0:Math.min(Mn,Math.max(1,Math.floor(a.maxOutputTokens)));if(R!==void 0&&!Number.isFinite(R))return Promise.reject(new h("HOST_REJECTED","maxOutputTokens must be a number."));let F={prompt:d};return x!==void 0&&(F.system=x),R!==void 0&&(F.maxOutputTokens=R),ne({channel:C,v:1,type:"generate",id:w(S),payload:F},e.requestTimeoutMs??Un).then($=>{if(!Kn($))throw new h("HOST_REJECTED","Host did not return generated text.");return $})},onLateGenerateResult:a=>{X.add(a);for(let d of v.splice(0))B([a],d);return Yo(),()=>{X.delete(a)}},openMicrophone:mn.open,setBadge:a=>ee({channel:C,v:1,type:"badge",id:w(S),payload:{count:Gn(a)}}),setHeight:a=>ee({channel:C,v:1,type:"resize",id:w(S),payload:{height:Hn(a)}}),onFileOpen:a=>(N.add(a),le||(le=!0,t.addEventListener("keydown",er,!0)),V&&a(V),()=>{N.delete(a)}),onFileSnapshot:a=>(P=a,()=>{P===a&&(P=null)}),onFileSaved:a=>(H.add(a),()=>{H.delete(a)}),reportFileChange:a=>_n({...z,type:"file-change",payload:{dirty:a.dirty,edited:a.edited}}),requestFileSave:Zo,reportFileUnsupported:()=>_n({...z,type:"file-unsupported"}),dispose:()=>{for(let a of Te.keys())fe({...z,type:"workspace-unsubscribe",id:w(S),payload:{subscriptionId:a}});Te.clear();for(let a of Oe.keys())fe({...z,type:"shells-unsubscribe",id:w(S),payload:{subscriptionId:a}});Oe.clear(),hn.dispose(),mn.release(),y=!0,se=null,ce=null,P=null,N.clear(),H.clear(),le&&t.removeEventListener("keydown",er,!0),t.removeEventListener("message",Qo),t.removeEventListener("keydown",tr,!0),t.removeEventListener("pointerover",Nt),t.removeEventListener("pointermove",Nt),t.removeEventListener("pointerout",nr),t.removeEventListener("focus",or),t.removeEventListener("blur",rr);for(let a of Z.values())clearTimeout(a.timer),a.reject(new h("HOST_UNAVAILABLE","Host client was disposed."));Z.clear(),i.clear(),c.clear(),l.clear(),u.clear(),f.clear(),_.clear(),T.clear(),g.clear(),I.clear(),G.clear(),D.clear(),X.clear(),v.length=0}}};var as=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var la=10*6e4,Bl=new Set(as);var da=10*6e4;var pa=10*6e4;var ua=10*6e4;var fa=10*6e4;var cs=["none","agent","user"];var zl=new Set(cs);var Ea=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],_a=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],ls=(e,t)=>{t.style.colorScheme=e.mode;for(let[n,o]of Ea)t.style.setProperty(n,e.tokens[o]);for(let[n,o,r]of _a){let i=e.tokens[r]??"";t.style.setProperty(n,i),t.style.setProperty(o,i)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},oo=(e,t)=>{ls(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var ma={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},K=(e,t)=>`var(--${e}, var(--oc-${ma[e]}, ${t}))`,He=K("surface-background","transparent"),Jt=K("surface-elevated","transparent"),at=K("surface-elevated-foreground","inherit"),xe=K("surface-foreground","inherit"),W=K("surface-muted-foreground","gray"),Ta=K("surface-muted","transparent"),Qe=K("interactive-border","currentColor"),he=K("interactive-hover","transparent"),Ze=K("interactive-active","transparent"),ro=K("interactive-selection","transparent"),so=K("interactive-selection-foreground","inherit"),Ge=K("primary","currentColor"),io=K("primary-text","inherit"),ao=K("error-text","inherit"),ha=K("font-sans","inherit"),co=K("font-mono","monospace"),fs=K("radius","9px"),lo=`calc(${fs} - 2px)`,ds=`calc(${fs} - 4px)`,q=(e,t,n="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${n})`,ps=`background-image: linear-gradient(${he}, ${he});`,po=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,uo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",us="box-shadow: var(--oc-sdk-lit);",fo=`inset 0 0.5px 0 0 ${q(xe,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Sa=`
:root {
  --oc-sdk-edge: ${q(xe,16)};
  --oc-sdk-field-bg: ${Jt};
  --oc-sdk-raised-bg: ${He};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${q(xe,14)};
  --oc-sdk-field-bg: ${q(He,50,Jt)};
  --oc-sdk-raised-bg: ${Jt};
  --oc-sdk-field-lift: ${fo};
  --oc-sdk-raised-lift: ${fo};
  --oc-sdk-lit: ${fo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,qt=e=>{let t=K(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${K(`${e}-text`,"inherit")}; }`},E=e=>`calc(${e}rem / 14)`,ga=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${E(8)}; height: ${E(32)}; padding: 0 ${E(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${E(6)}; height: ${E(28)}; padding: 0 ${E(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${E(4)}; height: ${E(24)}; padding: 0 ${E(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${E(14)}; height: ${E(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${E(32)}; padding: 0 ${E(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${E(8)} ${E(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${E(34)}; padding-right: ${E(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${E(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${E(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${E(24)}; height: ${E(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${E(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${E(28)}; padding: 0 ${E(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${E(2)}; min-width: ${E(160)}; max-width: calc(100vw - ${E(16)}); max-height: min(${E(320)}, calc(100vh - ${E(16)})); overflow: auto; padding: ${E(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${E(2)} ${E(2)} ${E(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${E(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${E(8)}; width: 100%; padding: ${E(6)} ${E(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${E(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${E(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${E(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${E(14)}; height: ${E(14)}; margin-top: ${E(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${E(36)}; height: ${E(20)}; --oc-sdk-thumb-travel: ${E(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${E(2)}; left: ${E(2)}; width: ${E(16)}; height: ${E(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${E(2)}; padding: ${E(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${E(6)}; height: ${E(28)}; padding: 0 ${E(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${E(1)} ${E(6)}; font-size: ${E(11)}; font-weight: 500; line-height: ${E(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${E(8)}; width: 100%; padding: ${E(6)} ${E(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${E(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${E(16)} ${E(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${E(4)}; padding: ${E(40)} ${E(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${E(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${E(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${E(16)}; height: ${E(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${E(12)}; height: ${E(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${E(12)}; padding: ${E(8)} ${E(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${E(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${E(8)}; width: 100%; margin: ${E(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${E(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${E(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${E(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${E(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${E(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${E(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${E(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${E(36)}; height: ${E(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${E(44)}; }
  .oc-sdk-check { min-height: ${E(36)}; padding: ${E(8)} 0; }
}
`,Es=`${Sa}
.oc-sdk { color: ${xe}; font-family: ${ha}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${ps} }
.oc-sdk-mono { font-family: ${co}; }
.oc-sdk-muted { color: ${W}; }
${qt("success")}${qt("warning")}${qt("error")}${qt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ge}; --oc-sdk-tone-text: ${io}; }

.oc-sdk-btn { border-radius: ${lo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${ds}; }
.oc-sdk-btn[data-variant="default"] { color: ${io}; background: ${q(Ge,10,He)}; border-color: ${q(Ge,12)}; ${us} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${q(Ge,16,He)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${q(Ge,22,He)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Ta}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ze}, ${Ze}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${at}; ${uo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ze}, ${Ze}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${he}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ze}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${K("status-error","red")}; color: ${ao}; background: ${q("var(--oc-sdk-tone)",7,He)}; border-color: ${q("var(--oc-sdk-tone)",12)}; ${us} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${q("var(--oc-sdk-tone)",9,He)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${q("var(--oc-sdk-tone)",11,He)}; box-shadow: none; }

.oc-sdk-field-note { color: ${W}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${ao}; }
.oc-sdk-input { border-radius: ${lo}; background: var(--oc-sdk-field-bg); color: ${at}; ${po("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${W}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${po(q(xe,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${po(K("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${co}; }

.oc-sdk-search-icon { color: ${W}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ge}; }
.oc-sdk-search-clear { border-radius: ${ds}; color: ${W}; }
.oc-sdk-search-clear:hover { background: ${he}; color: ${xe}; }

.oc-sdk-trigger { border-radius: ${lo}; background: var(--oc-sdk-raised-bg); color: ${at}; ${uo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${he}, ${he}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ze}, ${Ze}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${W}; }
.oc-sdk-trigger-chevron { color: ${W}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${at}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Jt}; background-clip: padding-box; color: ${at}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${he}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${ro}; color: ${so}; }
.oc-sdk-option-check { color: ${xe}; }
.oc-sdk-option[data-destructive="true"] { color: ${ao}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${q(K("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${W}; }
.oc-sdk-popup-empty { color: ${W}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Qe}; border-radius: 4px; color: ${xe}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${q(xe,60,Qe)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Qe}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${He}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ge}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${ps} }
.oc-sdk-check-desc { color: ${W}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${q(xe,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${W}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${xe}; }
.oc-sdk-tab[aria-selected="true"] { color: ${so}; background: ${ro}; border-color: ${Qe}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${at}; background: var(--oc-sdk-raised-bg); ${uo} }
.oc-sdk-tab-count { color: ${W}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${q(xe,6)}; color: ${W}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${q("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${he}; }
.oc-sdk-row[aria-selected="true"] { background: ${ro}; color: ${so}; }
.oc-sdk-row-lead { font-family: ${co}; color: ${W}; }
.oc-sdk-row-sub { color: ${W}; }
.oc-sdk-row-meta { color: ${W}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${W}; }

.oc-sdk-empty-body { color: ${W}; }

.oc-sdk-spinner { color: ${W}; }
.oc-sdk-spinner-ring { border-color: ${Qe}; border-top-color: ${Ge}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${q("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${W}; }

.oc-sdk-separator { color: ${W}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${q(Qe,40)}; }

.oc-sdk-progress-label { color: ${W}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${q(xe,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ge}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${K("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${K("success-text","inherit")}; }

.oc-sdk-text a { color: ${io}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${q(Qe,60)}; }
`,Y=`
${Sn}
${ga}
${Es}`;var _s="oc-sdk-ui-style",je=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},Q=e=>{let t=document.getElementById(_s);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}gn(document);let n=document.createElement("style");n.id=_s,n.textContent=e,document.head.appendChild(n)},L=(e,t)=>{let n=document.createElement(e);return t&&(n.className=t),n},ye=e=>{let t=L("button",e);return t.type="button",t},Ee=(e,t)=>{let n=t??"";e.textContent!==n&&(e.textContent=n)},Ce=(e,t,n)=>{n==null||n===""?e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)},ms=(e,t)=>{let n=o=>{o.target instanceof Node&&e.contains(o.target)||t()};return document.addEventListener("pointerdown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0)}};var ka=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Me=(e,t)=>{Q(Y);let n=t,o=ye("oc-sdk oc-sdk-btn"),r=ka(),i=document.createElement("span");o.append(i),e.append(o);let c=()=>{o.dataset.variant=n.variant??"default",o.dataset.size=n.size??"default",o.disabled=!!n.disabled||!!n.loading,o.dataset.loading=n.loading?"true":"false",o.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&r.parentNode!==o?o.prepend(r):!n.loading&&r.parentNode===o&&r.remove(),Ee(i,n.label)},l=()=>{n.disabled||n.loading||n.onClick()};return o.addEventListener("click",l),c(),{update:u=>{n={...n,...u},c()},dispose:()=>{o.removeEventListener("click",l),o.remove()}}};var Ts="http://www.w3.org/2000/svg",ba={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},Ue=(e,t,n)=>{let o=document.createElementNS(Ts,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("width",String(t)),o.setAttribute("height",String(t)),o.style.width=E(t),o.style.height=E(t),o.setAttribute("aria-hidden","true"),o.setAttribute("fill","currentColor"),n&&o.setAttribute("class",n);let r=document.createElementNS(Ts,"path");return r.setAttribute("d",ba[e]),o.append(r),o};var Eo=(e,t)=>{Q(Y);let n=t,o=L("div","oc-sdk oc-sdk-search"),r=L("input","oc-sdk-input");r.type="text",r.spellcheck=!1,r.autocomplete="off",r.setAttribute("role","searchbox");let i=ye("oc-sdk-search-clear");i.append(Ue("close",14)),i.tabIndex=-1,o.append(Ue("search",16,"oc-sdk-search-icon"),r,i),e.append(o);let c=()=>{let _=n.placeholder??"Search";Ce(r,"placeholder",_),r.setAttribute("aria-label",n.label??_),i.setAttribute("aria-label","Clear search"),r.value!==n.value&&(r.value=n.value),o.dataset.active=n.value.trim()===""?"false":"true"},l=()=>{n.value!==""&&n.onChange(""),r.focus()},u=()=>{n.onChange(r.value)},f=_=>{_.key==="Escape"&&r.value!==""&&(_.preventDefault(),l())};return r.addEventListener("input",u),r.addEventListener("keydown",f),i.addEventListener("click",l),c(),n.autofocus&&r.focus(),{update:_=>{n={...n,..._},c()},dispose:()=>{r.removeEventListener("input",u),r.removeEventListener("keydown",f),i.removeEventListener("click",l),o.remove()}}};var Xe=(e,t="vertical")=>{let[n,o]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===n||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===o||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},ze=(e,t,n)=>{let o=e.filter(u=>!u.disabled);if(o.length===0)return null;let r=o[0],i=o[o.length-1];if(n==="first"||!r||!i)return r?.id??null;if(n==="last")return i.id;let c=o.findIndex(u=>u.id===t);return c===-1?n==="next"?r.id:i.id:o[Math.min(o.length-1,Math.max(0,c+(n==="next"?1:-1)))]?.id??null};var hs=(e,t)=>`${e}-${t??""}`,Yt=(e,t,n,o)=>{let r=ye("oc-sdk-option");r.id=hs(e,n.id),r.setAttribute("role",t),r.tabIndex=-1,r.disabled=!!n.disabled,t==="option"&&r.setAttribute("aria-selected",n.selected?"true":"false"),r.dataset.destructive=n.destructive?"true":"false";let i=L("span","oc-sdk-option-label");if(i.textContent=n.label,r.append(i),n.hint){let c=L("span","oc-sdk-option-hint");c.textContent=n.hint,r.append(c)}if(t==="option"){r.dataset.mark="check";let c=L("span","oc-sdk-option-check");c.append(Ue("check",14)),r.append(c)}return r.addEventListener("pointerenter",o.hover),r.addEventListener("click",o.pick),r},Qt=(e,t,n,o)=>{let r=hs(n,o);for(let i of Array.from(e.children))i instanceof HTMLElement&&i.classList.contains("oc-sdk-option")&&(i.dataset.active=i.id===r?"true":"false");Ce(t,"aria-activedescendant",o?r:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var Aa=(e,t)=>{let n=t.getBoundingClientRect();e.style.minWidth=`${Math.round(n.width)}px`,e.style.left=`${Math.round(n.left)}px`,e.style.top=`${Math.round(n.bottom+4)}px`;let o=e.offsetHeight,r=window.innerHeight-n.bottom-8;o>r&&n.top-8>r&&(e.style.top=`${Math.max(8,Math.round(n.top-4-o))}px`);let i=n.left+e.offsetWidth-window.innerWidth+8;i>0&&(e.style.left=`${Math.max(8,Math.round(n.left-i))}px`)},Zt=(e,t,n,o)=>{e.append(n),Aa(n,t);let r=ms(e,o),i=()=>{o()},c=l=>{l.target instanceof Node&&n.contains(l.target)||o()};return window.addEventListener("resize",i),window.addEventListener("scroll",c,!0),()=>{r(),window.removeEventListener("resize",i),window.removeEventListener("scroll",c,!0),n.remove()}};var Ss=(e,t)=>{let n=t.trim().toLowerCase();return n?e.filter(o=>o.label.toLowerCase().includes(n)||o.id.toLowerCase().includes(n)):[...e]},xa=0,gt=(e,t)=>{Q(Y);let n=t,o=`oc-sdk-select-${xa+=1}`,r=L("div","oc-sdk oc-sdk-select"),i=L("span","oc-sdk-field-label");i.id=`${o}-label`;let c=ye("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",i.id);let l=L("span","oc-sdk-trigger-value");c.append(l,Ue("chevron",14,"oc-sdk-trigger-chevron")),r.append(i,c),e.append(r);let u="",f=null,_=null,T=L("div","oc-sdk oc-sdk-popup"),g=L("div","oc-sdk-popup-search"),I=L("input","oc-sdk-input");I.type="text",I.autocomplete="off",g.append(I);let G=L("div");G.setAttribute("role","listbox"),G.tabIndex=-1,T.append(G);let D=()=>Ss(n.options,n.searchable?u:""),X=()=>n.searchable?I:G,v=y=>{f=y,Qt(G,X(),o,y)},se=()=>{je(G);let y=D();if(y.length===0){let S=L("div","oc-sdk-popup-empty");S.textContent="No matches",G.append(S)}for(let S of y)G.append(Yt(o,"option",{...S,selected:S.id===n.value},{hover:()=>v(S.id),pick:()=>H(S.id)}));v(y.some(S=>S.id===f)?f:y[0]?.id??null)},ce=()=>{let y=_;_=null,y?.(),u="",I.value="",c.setAttribute("aria-expanded","false")},N=()=>{_||n.disabled||(f=n.value,I.placeholder=n.searchPlaceholder??"Search",n.searchable?T.prepend(g):g.remove(),se(),_=Zt(r,c,T,ce),c.setAttribute("aria-expanded","true"),X().focus())},H=y=>{ce(),c.focus(),y!==n.value&&n.onChange(y)},P=()=>{_?ce():N()},V=y=>{!_&&Xe(y)&&(y.preventDefault(),N())},le=y=>{let S=Xe(y);S?(y.preventDefault(),v(ze(D(),f,S))):y.key==="Enter"?(y.preventDefault(),f&&H(f)):y.key==="Escape"?(y.preventDefault(),ce(),c.focus()):n.searchable&&y.target!==I&&y.key.length===1&&!y.ctrlKey&&!y.metaKey&&I.focus()},Z=()=>{u=I.value,se()},Te=y=>{_&&!(y.relatedTarget instanceof Node&&r.contains(y.relatedTarget))&&ce()},Oe=()=>{Ee(i,n.label),i.hidden=!n.label;let y=n.options.find(S=>S.id===n.value);Ee(l,y?.label??n.placeholder??"Select"),l.dataset.empty=y?"false":"true",c.disabled=!!n.disabled,_&&se()};return c.addEventListener("click",P),c.addEventListener("keydown",V),T.addEventListener("keydown",le),I.addEventListener("input",Z),r.addEventListener("focusout",Te),Oe(),{update:y=>{n={...n,...y},Oe()},dispose:()=>{ce(),c.removeEventListener("click",P),c.removeEventListener("keydown",V),T.removeEventListener("keydown",le),I.removeEventListener("input",Z),r.removeEventListener("focusout",Te),r.remove()}}};var _o=(e,t)=>{Q(Y);let n=t,o=L("div","oc-sdk oc-sdk-tabs");o.setAttribute("role","tablist"),e.append(o);let r=()=>{je(o),o.dataset.track=n.trackBackground?"true":"false";for(let c of n.items){let l=ye("oc-sdk-tab");l.setAttribute("role","tab");let u=c.id===n.activeId;l.setAttribute("aria-selected",u?"true":"false"),l.tabIndex=u?0:-1,l.dataset.id=c.id;let f=L("span");if(f.textContent=c.label,l.append(f),c.count!==void 0){let _=L("span","oc-sdk-tab-count");_.textContent=String(c.count),l.append(_)}l.addEventListener("click",()=>{c.id!==n.activeId&&n.onChange(c.id)}),o.append(l)}},i=c=>{let l=Xe(c,"horizontal");if(!l)return;let u=ze(n.items,n.activeId,l);if(u&&u!==n.activeId){c.preventDefault(),n.onChange(u);let f=o.querySelector(`[data-id="${CSS.escape(u)}"]`);f instanceof HTMLElement&&f.focus()}};return o.addEventListener("keydown",i),r(),{update:c=>{n={...n,...c},r()},dispose:()=>{o.removeEventListener("keydown",i),o.remove()}}};var mo=(e,t)=>{Ce(e,"data-tone",t&&t!=="neutral"?t:null)};var Ra=e=>Number.isFinite(e)?Math.min(100,Math.max(0,Math.floor(e))):0,To=(e,t)=>{Q(Y);let n=t,o=L("div","oc-sdk oc-sdk-progress"),r=L("div","oc-sdk-progress-label"),i=L("span"),c=L("span","oc-sdk-progress-value"),l=L("span"),u=Ue("check",14);c.append(u,l),r.append(i,c);let f=L("div","oc-sdk-progress-track");f.setAttribute("role","progressbar"),f.setAttribute("aria-valuemin","0"),f.setAttribute("aria-valuemax","100");let _=L("div","oc-sdk-progress-fill");f.append(_),o.append(r,f),e.append(o);let T=()=>{let g=Ra(n.value);mo(_,n.tone),_.style.transform=`scaleX(${g/100})`,f.setAttribute("aria-valuenow",String(g)),n.label?f.setAttribute("aria-label",n.label):f.removeAttribute("aria-label"),Ee(i,n.label),Ee(l,`${g}%`);let I=g===100&&(!n.tone||n.tone==="neutral");Ce(o,"data-done",I?"true":null),u.style.display=I?"":"none",r.hidden=!n.label};return T(),{update:g=>{n={...n,...g},T()},dispose:()=>{o.remove()}}};var gs=e=>e.filter(t=>!("separator"in t)),Oa=0,ho=(e,t)=>{Q(Y);let n=t,o=`oc-sdk-menu-${Oa+=1}`,r=L("div","oc-sdk oc-sdk-menu");e.append(r);let i=L("div","oc-sdk oc-sdk-popup");i.setAttribute("role","menu"),i.tabIndex=-1;let c=null,l=null,u=Me(r,{label:n.label,variant:n.variant,size:n.size,onClick:()=>{c?g():I()}}),f=r.querySelector("button");f?.setAttribute("aria-haspopup","menu");let _=v=>{l=v,Qt(i,i,o,v)},T=()=>{je(i);for(let v of n.items){if("separator"in v){let se=L("div","oc-sdk-separator");se.dataset.labeled="false",i.append(se);continue}i.append(Yt(o,"menuitem",v,{hover:()=>_(v.id),pick:()=>G(v.id)}))}_(gs(n.items).some(v=>v.id===l)?l:null)},g=()=>{let v=c;c=null,v?.(),l=null,f?.setAttribute("aria-expanded","false")},I=()=>{c||!f||(T(),c=Zt(r,f,i,g),f.setAttribute("aria-expanded","true"),i.focus())},G=v=>{g(),f?.focus(),n.onSelect(v)},D=v=>{let se=Xe(v);se?(v.preventDefault(),_(ze(gs(n.items),l,se))):v.key==="Enter"||v.key===" "?(v.preventDefault(),l&&G(l)):v.key==="Escape"&&(v.preventDefault(),g(),f?.focus())},X=v=>{c&&!(v.relatedTarget instanceof Node&&r.contains(v.relatedTarget))&&g()};return i.addEventListener("keydown",D),r.addEventListener("focusout",X),{update:v=>{n={...n,...v},u.update({label:n.label,variant:n.variant,size:n.size}),c&&T()},dispose:()=>{g(),i.removeEventListener("keydown",D),r.removeEventListener("focusout",X),u.dispose(),r.remove()}}};var ya=/^[a-z0-9][a-z0-9-]{0,63}$/,Ia=new Set(["all","new"]),Se=class extends Error{constructor(t){super(t),this.name="GroupFileError"}},va=[{id:"macos-ui",name:"macOS UI",skillIds:["appkit-interop","swiftui-patterns","window-management","liquid-glass","view-refactor"]},{id:"macos-build",name:"macOS \u6784\u5EFA",skillIds:["build-run-debug","test-triage","swiftpm-macos","signing-entitlements","packaging-notarization","telemetry"]},{id:"reverse",name:"\u9006\u5411\u5DE5\u7A0B",skillIds:["reverse-engineering-unpacking","kuna-decompiler","reverse-engineer-anything"]},{id:"cloudflare",name:"Cloudflare",skillIds:["cloudflare","workers-best-practices","wrangler"]},{id:"video",name:"\u89C6\u9891",skillIds:["yichen-jianying-edit"]},{id:"browser",name:"\u6D4F\u89C8\u5668",skillIds:["browser-skill"]}],wa=()=>va.map(e=>({...e,skillIds:[...e.skillIds]})),en=e=>{let t=new Set(e.map(r=>r.id)),n=new Set(e.map(r=>r.name.trim().toLowerCase())),o=wa().filter(r=>{let i=r.name.toLowerCase();return t.has(r.id)||n.has(i)?!1:(t.add(r.id),n.add(i),!0)});return{groups:[...e,...o],added:o}},So=(e,t,n)=>{let o=t+n;if(t<0||t>=e.length||o<0||o>=e.length)return[...e];let r=[...e],[i]=r.splice(t,1);return r.splice(o,0,i),r},ks=e=>{if(!e||typeof e!="object"||Array.isArray(e))throw new Se("\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E");let t=e;if(t.version!==1)throw new Se("\u5206\u7EC4\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301");if(!Array.isArray(t.groups))throw new Se("\u5206\u7EC4\u5217\u8868\u683C\u5F0F\u4E0D\u6B63\u786E");if(t.groups.length>50)throw new Se("\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 50 \u4E2A");let n=[],o=new Set,r=new Set;for(let[i,c]of t.groups.entries()){if(!c||typeof c!="object"||Array.isArray(c))throw new Se(`\u7B2C ${i+1} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E`);let l=c;if(typeof l.id!="string"||!ya.test(l.id)||Ia.has(l.id))throw new Se(`\u7B2C ${i+1} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548`);if(o.has(l.id))throw new Se(`\u5206\u7EC4 ID \u91CD\u590D\uFF1A${l.id}`);let u=typeof l.name=="string"?l.name.trim():"";if(!u||u.length>40||/[\u0000-\u001f\u007f]/.test(u))throw new Se(`\u7B2C ${i+1} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-40 \u4E2A\u5B57\u7B26`);let f=u.toLowerCase();if(r.has(f))throw new Se(`\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A${u}`);if(!Array.isArray(l.skillIds))throw new Se(`\u5206\u7EC4\u300C${u}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E`);if(l.skillIds.length>200)throw new Se(`\u5206\u7EC4\u300C${u}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 200 \u4E2A`);let _=[],T=new Set;for(let g of l.skillIds){if(typeof g!="string"||!g||g.length>128)throw new Se(`\u5206\u7EC4\u300C${u}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID`);T.has(g)||(T.add(g),_.push(g))}o.add(l.id),r.add(f),n.push({id:l.id,name:u,skillIds:_})}return{version:1,groups:n}};var Ca=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,Ma=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return Ca(e);case"all":default:return!0}},go=(e,t,n)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,n?.nameZh??"",n?.descriptionZh??"",...e.warnings].join(" ").toLowerCase().includes(o):!0},bs=(e,t)=>{let n=e.filter(o=>Ma(o,t.stateFilter)&&go(o,t.query,t.getTranslation?.(o)));return t.sortMode==="tokens"?[...n].sort((o,r)=>r.estimatedTokens!==o.estimatedTokens?r.estimatedTokens-o.estimatedTokens:o.name.localeCompare(r.name,void 0,{sensitivity:"base"})||o.id.localeCompare(r.id)):n};var tn=["\u4F60\u662F\u6280\u672F\u6587\u6863\u7FFB\u8BD1\u3002\u628A\u8F93\u5165\u7684\u6280\u80FD\u540D\u79F0\u548C\u63CF\u8FF0\u7FFB\u8BD1\u6210\u7B80\u4F53\u4E2D\u6587\u3002","\u4FDD\u7559\u6280\u80FD ID\u3001\u547D\u4EE4\u3001\u6587\u4EF6\u8DEF\u5F84\u3001\u4EE3\u7801\u3001\u4EA7\u54C1\u540D\u548C\u6280\u672F\u4E13\u6709\u540D\u8BCD\uFF0C\u4E0D\u8981\u7FFB\u8BD1\u4EE3\u7801\u5757\u3002","\u4E0D\u8981\u6DFB\u52A0\u89E3\u91CA\u3001\u6807\u9898\u6216 Markdown\u3002",'\u53EA\u8F93\u51FA JSON\uFF1A{"items":[{"id":"\u539F\u6837 ID","nameZh":"\u4E2D\u6587\u540D\u79F0","descriptionZh":"\u4E2D\u6587\u63CF\u8FF0"}]}'].join(""),ct=e=>{let t=JSON.stringify(e.map(n=>({id:n.id,name:n.name,description:n.description,...n.hash?{hash:n.hash}:{},...n.requestToken?{requestToken:n.requestToken}:{}})));if(t.length>qe)throw new Error(`\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 ${qe} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002`);return t},As=e=>{let t=[],n=[];for(let o of e){ct([o]);let r=n.length<4;if(r)try{ct([...n,o])}catch{r=!1}r||(t.push(n),n=[]),n.push(o)}return n.length&&t.push(n),t},xs=(e,t,n)=>{let o=new Map;try{let i=JSON.parse(e);if(!Array.isArray(i))return{};for(let c of i){if(!c||typeof c!="object"||typeof c.id!="string"||typeof c.name!="string"||typeof c.description!="string"||typeof c.hash!="string"||!c.hash||typeof c.requestToken!="string"||!c.requestToken||o.has(c.id))return{};o.set(c.id,c)}}catch{return{}}let r={};for(let i of Ua(t)){let c=o.get(i.id),l=n.find(u=>u.id===i.id);!c||!l||c.name!==l.name||c.description!==l.description||c.hash!==l.contentHash||Object.defineProperty(r,i.id,{value:{hash:c.hash,requestToken:c.requestToken,nameZh:i.nameZh,descriptionZh:i.descriptionZh,updatedAt:Date.now()},enumerable:!0,configurable:!0})}return r},Ua=e=>{let t=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"").trim(),n=[t],o=t.indexOf("{"),r=t.lastIndexOf("}"),i=t.indexOf("["),c=t.lastIndexOf("]");i>=0&&c>i&&(o<0||i<o)&&n.push(t.slice(i,c+1)),o>=0&&r>o&&n.push(t.slice(o,r+1)),i>=0&&c>i&&o>=0&&i>o&&n.push(t.slice(i,c+1));let l,u=!1;for(let g of n)if(g)try{l=JSON.parse(g),u=!0;break}catch{}if(!u)return[];let f=l&&typeof l=="object"?l:null,_=Array.isArray(l)?l:Array.isArray(f?.items)?f.items:[],T=[];for(let g of _){if(!g||typeof g!="object")continue;let I=g;typeof I.id!="string"||!I.id||I.id.length>128||typeof I.nameZh!="string"||!I.nameZh.trim()||typeof I.descriptionZh=="string"&&T.push({id:I.id,nameZh:I.nameZh.trim().slice(0,300),descriptionZh:I.descriptionZh.trim().slice(0,8e3)})}return T};function Rs(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",o=>{let r=o.target===e?t:o.target;if(!(r instanceof Element))return;r.hasAttribute("data-oc-scrolling")||r.setAttribute("data-oc-scrolling","");let i=n.get(r);i!==void 0&&clearTimeout(i),n.set(r,setTimeout(()=>{n.delete(r),r.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Os=`:root {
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
`;var ys=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
:root {
  scrollbar-gutter: stable;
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
.ext :where(a, button, input, select, textarea, summary, [tabindex]):not([class*="oc-sdk-"]):focus-visible {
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
`;var Is=()=>typeof navigator<"u"&&navigator.language?navigator.language:"en",vs=e=>(e??"").toLowerCase().startsWith("zh")?"zh":"en",Pa=(e,t)=>t?e.replace(/\{(\w+)\}/g,(n,o)=>Object.prototype.hasOwnProperty.call(t,o)?String(t[o]):n):e;var ws=(e,t=Is())=>{let n=t||"en",o=vs(n);return{t:(i,c)=>Pa(o==="zh"?i:e[i]??i,c),get language(){return o},get locale(){return n},setLocale(i){let c=i||Is(),l=vs(c);return n=c,l===o?!1:(o=l,!0)}}},ko=e=>{document.documentElement.lang=e.language==="zh"?"zh-CN":"en"};var Cs={\u6280\u80FD\u5F00\u5173:"Skills",\u91CD\u65B0\u626B\u63CF:"Rescan",\u5168\u90E8\u542F\u7528:"Enable all",\u5168\u90E8\u5173\u95ED:"Disable all",\u6280\u80FD\u8BF4\u660E\u8BED\u8A00:"Skill description language",\u7FFB\u8BD1:"Translate",\u4E2D\u6587\u8BD1\u6587:"Chinese",\u7FFB\u8BD1\u672A\u8BD1\u9879:"Translate missing",\u8865\u5145\u7FFB\u8BD1:"Translate missing",\u539F\u6587:"Original",\u7F16\u8F91\u5206\u7EC4:"Edit groups",\u5173\u95ED\u7F16\u8F91:"Close editor","\u641C\u7D22\u540D\u79F0\u6216 ID":"Search name or ID","\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09":"Search name, description, or ID (press / to focus)",\u641C\u7D22\u6280\u80FD:"Search skills",\u72B6\u6001\u7B5B\u9009:"Filter by status",\u5168\u90E8\u72B6\u6001:"All states",\u5DF2\u542F\u7528:"Enabled",\u5DF2\u5173\u95ED:"Disabled",\u51B2\u7A81\u4E0E\u63D0\u793A:"Needs attention",\u6392\u5E8F\u65B9\u5F0F:"Sort order",\u9ED8\u8BA4\u987A\u5E8F:"Default order","Token \u964D\u5E8F":"Tokens (high to low)",\u91CD\u7F6E\u7B5B\u9009:"Reset filters","\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u6216\u8C03\u6574\u72B6\u6001\u7B5B\u9009\u6761\u4EF6\u3002":"Try another search term or change the status filter.","~{tokens} tok":"~{tokens} tok",\u5C55\u5F00\u8BF4\u660E:"Show more",\u6536\u8D77\u8BF4\u660E:"Show less",\u66F4\u591A\u64CD\u4F5C:"More actions",\u590D\u5236\u5165\u53E3\u8DEF\u5F84:"Copy entry path","\u590D\u5236\u6280\u80FD ID":"Copy skill ID",\u5355\u72EC\u91CD\u8BD1\u6B64\u9879:"Retranslate this skill","\u5DF2\u590D\u5236\u5165\u53E3\u8DEF\u5F84\u3002":"Copied entry path.","\u5DF2\u590D\u5236\u6280\u80FD ID\u3002":"Copied skill ID.","\u6B63\u5728\u91CD\u8BD1\u300C{name}\u300D\u2026":'Retranslating "{name}"\u2026',"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u4E2D\u6587\u8BD1\u6587\u3002":'Updated Chinese translation for "{name}".',"\u672A\u80FD\u89E3\u6790\u300C{name}\u300D\u7684\u7FFB\u8BD1\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5\u3002":'Could not parse translation for "{name}". Try again.',"\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID":"Filter member name or ID",\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458:"No matching members","\u5DF2\u9009\u6B65\u9AA4\u987A\u5E8F\uFF08{count}\uFF09":"Step order ({count})","\u4E0A\u79FB\u300C{name}\u300D":'Move "{name}" up',"\u4E0B\u79FB\u300C{name}\u300D":'Move "{name}" down',"\u79FB\u9664\u300C{name}\u300D":'Remove "{name}"',"\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002":"Manages ~/.config/opencode/skills. Disabling renames a skill entry to .disabled; OpenCode no longer loads it and the model cannot see it.","\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002":"Shows only file skills in this directory. Enable all before disabling or uninstalling the extension; rescan after skills change.",\u5168\u90E8:"All",\u5206\u7EC4\u7B5B\u9009:"Filter by group",\u51B2\u7A81:"Conflict",\u6DF7\u5408:"Mixed",\u5173\u95ED:"Disabled",\u5F00\u542F:"Enabled",\u5165\u53E3\u548C\u505C\u7528\u6587\u4EF6\u540C\u65F6\u5B58\u5728:"Both entry and disabled file exist","\u540C ID \u591A\u4E2A\u5165\u53E3":"Multiple entries for one ID","frontmatter \u65E0\u6CD5\u89E3\u6790":"Frontmatter could not be parsed",\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A:"Entry file is empty",\u5165\u53E3\u65E0\u6CD5\u8BFB\u53D6:"Entry cannot be read",\u4EC5\u624B\u52A8\u8C03\u7528:"Manual invocation only","\u6CA1\u6709 description":"No description",\u542F\u7528\u5165\u53E3:"Active entry",\u505C\u7528\u5165\u53E3:"Disabled entry",\u5165\u53E3:"Entry",\u4FDD\u7559\u542F\u7528:"Keep enabled",\u4FDD\u7559\u5173\u95ED:"Keep disabled",\u51B2\u7A81\u68C0\u67E5:"Conflict check","{blocking} \u9879\u9700\u8981\u5904\u7406 \xB7 {warnings} \u9879\u63D0\u793A":"To resolve: {blocking} \xB7 Warnings: {warnings}","\u63D0\u793A\uFF08{count}\uFF09":"Warnings ({count})","\u4EC5\u542F\u7528\u300C{name}\u300D\uFF1A\u5C06\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002":'Enable only "{name}": other skills disabled: {count}.',\u786E\u8BA4:"Confirm",\u53D6\u6D88:"Cancel","\u5C06\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002":"Skills to enable: {count}.","\u5C06\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002":"Skills to disable: {count}.",\u786E\u8BA4\u542F\u7528:"Confirm enable",\u786E\u8BA4\u5173\u95ED:"Confirm disable","\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026":"Reading skills\u2026","\u5C1A\u672A\u8BFB\u53D6\u6280\u80FD\u3002":"Skills not read yet.","\u5173\u95ED\u5165\u53E3\u6587\u6863\u540E\uFF0COpenCode \u4E0D\u4F1A\u518D\u53D1\u73B0\u8BE5\u6280\u80FD\u3002":"After disabling an entry document, OpenCode no longer discovers that skill.","\u6A21\u578B\u53EF\u89C1 {advertised} / \u5171 {total} \u4E2A \xB7 \u7EA6 {tokens} tokens/\u6B65":"Model sees {advertised} of {total} \xB7 about {tokens} tokens/step","{count} \u4E2A\u5DF2\u5173\u95ED":"Disabled: {count}","{count} \u9879\u963B\u585E\u51B2\u7A81":"Blocking conflicts: {count}",\u65E0\u963B\u585E\u51B2\u7A81:"No blocking conflicts","{count} \u9879\u63D0\u793A":"Warnings: {count}",\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6:"Skill directory cannot be read","{parts}\u3002\u4F30\u7B97\u4E0D\u542B\u5185\u7F6E\u548C\u9879\u76EE\u6280\u80FD\u3002":"{parts}. Estimates exclude built-in and project skills.","\u7FFB\u8BD1 {done}/{total}\u2026":"Translating {done}/{total}\u2026","{translated}/{total} \u5DF2\u7FFB\u8BD1":"{translated}/{total} translated","\u70B9\u201C\u7FFB\u8BD1\u201D\u751F\u6210\u4E2D\u6587":'Click "Translate" to generate Chinese',"{count} \u4E2A\u6709\u4E2D\u6587":"Chinese available: {count}",\u65E0\u6280\u80FD:"No skills",\u6709\u51B2\u7A81:"Has conflicts",\u5168\u5F00:"All on",\u5168\u5173:"All off",\u90E8\u5206:"Partial","\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}":"Cannot read group configuration: {error}",\u91CD\u65B0\u8BFB\u53D6:"Reload","\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u70B9\u300C\u7F16\u8F91\u5206\u7EC4\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u91CC\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4\u3002":'No groups yet. Click "Edit groups" to create one, or import example groups in the editor.',"\u8BF7\u8F93\u5165\u5206\u7EC4\u540D\u79F0\u3002":"Enter a group name.","\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A\u5B57\u7B26\u3002":"Group names cannot exceed {count} characters.","\u5DF2\u7ECF\u6709\u540D\u4E3A\u300C{name}\u300D\u7684\u5206\u7EC4\u3002":'A group named "{name}" already exists.',"\u5206\u7EC4\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6210\u5458\u3002":"A group needs at least one member.","\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002":'Group "{name}" saved.',"\u5DF2\u5220\u9664\u5206\u7EC4\u3002":"Group deleted.","\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002":"Every example group name or ID already exists; nothing to import.","\u5DF2\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\u3002":"Example groups imported: {count}.",\u9009\u62E9\u5206\u7EC4:"Choose a group",\u65B0\u5EFA\u5206\u7EC4:"New group",\u540D\u79F0:"Name","\u4F8B\u5982\uFF1A\u65E5\u5E38\u5F00\u53D1":"e.g. Daily development","\u6210\u5458\uFF08{count}\uFF09":"Members ({count})",\u5168\u9009:"Select all",\u6E05\u7A7A:"Clear","\u76EE\u5F55\u4E2D\u7F3A\u5931\uFF1A":"Missing from the directory:",\u4ECE\u5206\u7EC4\u79FB\u9664\u8FD9\u4E2A\u7F3A\u5931\u6210\u5458:"Remove this missing member from the group",\u5220\u9664\u5206\u7EC4:"Delete group",\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4:"Import example groups",\u4FDD\u5B58\u66F4\u6539:"Save changes","\u5220\u9664\u5206\u7EC4\u300C{name}\u300D\uFF1F\u6280\u80FD\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002":'Delete group "{name}"? The skills themselves are not deleted.',\u672A\u547D\u540D:"Unnamed",\u786E\u8BA4\u5220\u9664:"Confirm delete","\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\uFF1F\u5DF2\u6709\u540C\u540D\u6216\u540C ID \u7684\u5206\u7EC4\u4F1A\u8DF3\u8FC7\uFF0C\u5F53\u524D\u5206\u7EC4\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002":"Import example groups: {count}? Groups with the same name or ID are skipped; the current group is not overwritten.",\u786E\u8BA4\u5BFC\u5165:"Confirm import","\u5206\u7EC4\u53EA\u5F71\u54CD\u9762\u677F\u7B5B\u9009\u548C\u6279\u91CF\u5F00\u5173\uFF0C\u4E0D\u6539\u53D8\u6280\u80FD\uFF1B\u6210\u5458\u987A\u5E8F\u51B3\u5B9A\u7EC4\u5185\u6B65\u9AA4\u53F7\uFF0C\u4FDD\u5B58\u540E\u5199\u5165 groups.json\u3002":"Groups only affect panel filtering and bulk toggles; they do not change skills. Member order sets step numbers and is saved to groups.json.","\u5168\u90E8 {count}":"All {count}","\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026":"Reading groups\u2026","\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u4FEE\u590D\u6587\u4EF6\u540E\u91CD\u65B0\u8BFB\u53D6":"Cannot read the group configuration. Repair the file and reload.",\u6280\u80FD\u5217\u8868\u5C1A\u672A\u8BFB\u53D6:"Skills not read yet","{count} \u4E2A \xB7 {state}":"{state} \xB7 {count}","\u7F3A\u5931\uFF1A{names}":"Missing: {names}",\u542F\u7528\u6574\u7EC4:"Enable group",\u5173\u95ED\u6574\u7EC4:"Disable group",\u4EC5\u542F\u7528\u672C\u7EC4:"Enable only this group","\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4":"The group has missing skills. Resolve them before enabling only this group.","\u5DF2\u542F\u7528\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002":'Skills enabled in "{name}": {count}.',"\u5DF2\u5173\u95ED\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002":'Skills disabled in "{name}": {count}.',"\u5DF2\u542F\u7528\u300C{name}\u300D":'Enabled "{name}"',"\u5DF2\u5173\u95ED\u300C{name}\u300D":'Disabled "{name}"',"\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u672A\u6267\u884C\u3002":"The group has missing skills; nothing was run.","\u4EE5\u4E0B\u7EC4\u5916\u6280\u80FD\u5B58\u5728\u672A\u89E3\u51B3\u51B2\u7A81\uFF0C\u8BF7\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4\uFF1A{names}":"Resolve conflicts in these outside skills before enabling only this group: {names}",\u505C\u6B62\u7FFB\u8BD1:"Stop translating","\u6B63\u5728\u505C\u6B62\u2026":"Stopping\u2026","\u5DF2\u505C\u6B62\u7FFB\u8BD1\uFF0C\u5DF2\u5B8C\u6210 {done} \u4E2A\u6280\u80FD\u3002":"Translation stopped after {done} skills.","\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D\uFF0C\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002":'Enabled only "{name}"; other skills disabled: {count}.',"\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D":'Enabled only "{name}"',\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6:"Directory cannot be read",\u5148\u5904\u7406\u51B2\u7A81:"Resolve conflicts first",\u5904\u7406\u51B2\u7A81:"Resolve conflict",\u90E8\u5206\u5165\u53E3\u5173\u95ED:"Some entries disabled",\u6A21\u578B\u53EF\u89C1:"Visible to the model",\u6A21\u578B\u4E0D\u53EF\u89C1:"Not visible to the model",\u5165\u53E3\u5DF2\u5173\u95ED:"Entry disabled","\u7B2C {step} \u6B65":"Step {step}","\u65E0 description\uFF0C\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002":"No description; the model will not select it automatically.",\u6CA1\u6709\u53D1\u73B0\u6280\u80FD:"No skills found",\u8FD9\u4E2A\u5206\u7EC4\u6CA1\u6709\u53EF\u7528\u6280\u80FD:"This group has no available skills",\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD:"No matching skills","\u68C0\u67E5 ~/.config/opencode/skills \u662F\u5426\u5B58\u5728\uFF0C\u6216\u91CD\u65B0\u626B\u63CF\u3002":"Check that ~/.config/opencode/skills exists, or rescan.","\u68C0\u67E5\u5206\u7EC4\u91CC\u7684\u6280\u80FD\u662F\u5426\u88AB\u79FB\u9664\u3002":"Check whether the skills in this group were removed.","\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u3002":"Try a different search term.","\u8BFB\u53D6\u4E2D\u2026":"Reading\u2026","\u5DF2\u542F\u7528 {name}\u3002":"Enabled {name}.","\u5DF2\u5173\u95ED {name}\uFF1BOpenCode \u4E0B\u4E00\u6B21\u626B\u63CF\u540E\u4E0D\u518D\u53D1\u73B0\u5B83\u3002":"Disabled {name}; OpenCode will no longer discover it after the next scan.","\u5DF2\u542F\u7528 {name}":"Enabled {name}","\u5DF2\u5173\u95ED {name}":"Disabled {name}","\u5DF2\u4FDD\u7559\u542F\u7528\u5165\u53E3{suffix}\u3002":"Kept the enabled entry{suffix}.","\u5DF2\u4FDD\u7559\u5173\u95ED\u5165\u53E3{suffix}\u3002":"Kept the disabled entry{suffix}.","\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}":"; the old disabled file was backed up to {path}",\u5165\u53E3\u51B2\u7A81\u5DF2\u5904\u7406:"Entry conflict resolved","\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002":"Skills enabled: {count}.","\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002":"Skills disabled: {count}.","\u4E2D\u6587\u8BF4\u660E\u5DF2\u662F\u6700\u65B0\u3002":"Chinese descriptions are up to date.","\u7FFB\u8BD1\u5B8C\u6210\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}":"Translation finished, but saving the cache failed: {error}","\u4E0A\u6B21\u672A\u5B8C\u6210\u7684\u7FFB\u8BD1\u5DF2\u8865\u5168\u3002":"The previous unfinished translation was completed.","\u7FFB\u8BD1\u5DF2\u8865\u5168\uFF0C\u4F46\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25\uFF1A{error}":"Translation was completed, but saving the cache failed: {error}","\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\uFF0C{failed} \u4E2A\u5931\u8D25\uFF1B\u53EF\u518D\u70B9\u201C\u7FFB\u8BD1\u201D\u91CD\u8BD5\u3002":'Translated: {done}; failed: {failed}. Click "Translate" to retry.',"\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\u3002":"Translated skills: {done}.","\u670D\u52A1\u8FD4\u56DE\u7684\u6280\u80FD\u76EE\u5F55\u4FE1\u606F\u4E0D\u6B63\u786E\u3002":"The service returned invalid skill directory information.","\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The service returned data in an unexpected format.","\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The translation cache format is invalid.","\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The service returned unrecognized data. Try again.","\u8BF7\u6C42\u5931\u8D25\uFF08{status}\uFF09":"Request failed ({status})","\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6269\u5C55\u4E2D\u5141\u8BB8\u201C\u6280\u80FD\u5F00\u5173\u201D\u8FD0\u884C\u672C\u5730\u670D\u52A1\u3002":'Allow "Skills" to run its local service in Settings \u2192 Extensions.',"\u672C\u5730\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u540E\u91CD\u8BD5\u3002":"The local service is not ready. Reload the extension and try again.","\u6280\u80FD\u5F00\u5173\u6269\u5C55\u5DF2\u505C\u7528\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u542F\u7528\u3002":"The Skills extension is disabled. Enable it in extension settings.","\u672C\u5730\u670D\u52A1\u54CD\u5E94\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The local service timed out. Try again.","\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u201C\u6A21\u578B\u8C03\u7528\u201D\u6743\u9650\uFF0C\u6216\u91CD\u65B0\u5B89\u88C5\u6269\u5C55\u3002":"Allow the model capability in extension settings, or reinstall the extension.","\u5F53\u524D\u5BBF\u4E3B\u6216\u6A21\u578B\u4E0D\u652F\u6301\u7FFB\u8BD1\u8BF7\u6C42\u3002":"The current host or model does not support translation requests.","\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6388\u6743\u3002":"Cannot connect to the local service. Check extension permissions.","\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The operation failed. Try again.","\u672C\u5730\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u7981\u7528\u518D\u542F\u7528\u201C\u6280\u80FD\u5F00\u5173\u201D\u3002":'The local service is too old. Disable and re-enable "Skills" in extension settings.',"\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}\uFF08{path}\uFF09":"Cannot read the skill directory: {error} ({path})",\u63D0\u4EA4\u5185\u5BB9\u8FC7\u5927:"The submitted content is too large.","\u8BF7\u6C42\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5":"The request was interrupted. Try again.","\u8BF7\u6C42\u5185\u5BB9\u5FC5\u987B\u662F\u6709\u6548\u7684 JSON \u5BF9\u8C61":"The request body must be a valid JSON object.","\u7F3A\u5C11 {key}":"Missing {key}.","{key} \u957F\u5EA6\u8D85\u51FA\u9650\u5236":"{key} exceeds the length limit.","{key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C":"{key} must be a boolean.","{key} \u5FC5\u987B\u662F\u6280\u80FD ID \u6570\u7EC4":"{key} must be an array of skill IDs.","{key} \u6761\u76EE\u8FC7\u591A":"Too many {key} entries.","keep \u5FC5\u987B\u662F enabled \u6216 disabled":"keep must be enabled or disabled.","\u672C\u5730\u670D\u52A1\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5":"The local service failed to process the request. Try again.","\u65E0\u6CD5\u8BFB\u53D6\u5206\u7EC4\u914D\u7F6E\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3002":"Could not read the group configuration. Check file permissions.","\u5206\u7EC4\u914D\u7F6E\u6587\u4EF6\u635F\u574F\uFF1B\u539F\u6587\u4EF6\u672A\u4FEE\u6539\uFF08~/.config/openchamber/skills-manager/groups.json\uFF09\u3002":"The group configuration is malformed; the original file was not changed (~/.config/openchamber/skills-manager/groups.json).","\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The group configuration format is invalid.","\u4FDD\u5B58\u5206\u7EC4\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u6743\u9650\u3002":"Could not save the group configuration. Check directory permissions.","\u5206\u7EC4\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF1B\u539F\u6587\u4EF6\u672A\u8986\u76D6\u3002":"The group configuration changed. Reload it; the original file was not overwritten.","\u5206\u7EC4\u914D\u7F6E\u7F3A\u5C11\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u3002":"The group configuration is missing its revision. Reload it.","\u6587\u4EF6\u5DF2\u5728\u5916\u90E8\u4FEE\u6539\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF1B\u539F\u6587\u4EF6\u672A\u8986\u76D6\u3002":"The file changed externally. Reload it; the original file was not overwritten.","\u6280\u80FD\u6839\u76EE\u5F55\u6216\u5176\u914D\u7F6E\u7236\u76EE\u5F55\u4E3A\u7B26\u53F7\u94FE\u63A5\uFF0C\u62D2\u7EDD\u626B\u63CF\u548C\u5199\u5165\u3002":"The skill root or a configuration parent is a symbolic link. Scanning and writes are blocked.","\u5165\u53E3\u662F\u7B26\u53F7\u94FE\u63A5\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\u3002":"The entry is a symbolic link managed by another directory.",\u5916\u90E8\u94FE\u63A5:"External link","\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09":"External link (read-only)","\u5916\u90E8\u94FE\u63A5\uFF1A{names}":"External links: {names}","\u5206\u7EC4\u91CC\u53EA\u6709\u5916\u90E8\u94FE\u63A5\u6280\u80FD\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002":"This group contains only external link skills, which cannot be toggled here.","\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002":"Skipped {count} external link skills.","\u6280\u80FD {id} \u662F\u5916\u90E8\u94FE\u63A5\u6761\u76EE\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002":"Skill {id} is an external link entry managed by another directory and cannot be toggled here.","\u6280\u80FD\u76EE\u5F55\u8D85\u8FC7\u626B\u63CF\u6DF1\u5EA6\u9650\u5236\uFF0C\u65E0\u6CD5\u786E\u8BA4\u5168\u90E8\u5165\u53E3\uFF1B\u5199\u64CD\u4F5C\u5DF2\u963B\u6B62\u3002":"The skill directory exceeds the scan depth limit. Writes are blocked because not all entries can be verified.","\u5165\u53E3\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u6216\u8D85\u8FC7 2 MB":"The entry is not a regular file or exceeds 2 MB","\u5165\u53E3\u8D85\u51FA\u6280\u80FD\u76EE\u5F55\u3002":"The entry is outside the skill directory.","\u6280\u80FD\u6839\u76EE\u5F55\u5DF2\u53D8\u5316\u3002":"The skill root changed.","\u5165\u53E3\u76EE\u5F55\u5DF2\u53D8\u5316\u3002":"The entry directory changed.","\u5165\u53E3\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u3002":"The entry is not a regular file.","\u8BFB\u53D6\u671F\u95F4\u5165\u53E3\u5DF2\u53D8\u5316\u3002":"The entry changed while it was being read.","\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"The entry changed. Rescan it.","\u5165\u53E3\u5728\u6539\u540D\u671F\u95F4\u53D8\u5316\u3002":"The entry changed during the move.","\u4E0D\u64CD\u4F5C\u7B26\u53F7\u94FE\u63A5\uFF1A{path}":"Symbolic links cannot be changed: {path}","\u5199\u5165\u540E\u72B6\u6001\u4E0D\u7B26\u5408\u9884\u671F\uFF0C\u53EF\u80FD\u5B58\u5728\u5916\u90E8\u4FEE\u6539\uFF1B\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{ids}":"The state after writing is unexpected, possibly due to external changes. Rescan: {ids}","\u7FFB\u8BD1\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002":"The translation request format is invalid.","\u6280\u80FD\u6765\u6E90\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"The skill source changed. Rescan it.","\u8BD1\u6587\u7F3A\u5C11\u6709\u6548\u7684\u8BF7\u6C42\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u7FFB\u8BD1\u3002":"The translation has no valid request version. Translate it again.","\u7FFB\u8BD1\u8BF7\u6C42\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5\u3002":"The translation request version changed. Try again.","\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002":"Translation input exceeds {max} characters and was not sent.",\u6743\u9650\u4E0D\u8DB3:"Permission denied",\u8DEF\u5F84\u4E0D\u5B58\u5728:"Path does not exist",\u4E0D\u662F\u76EE\u5F55:"Not a directory",\u662F\u76EE\u5F55:"Is a directory",\u6587\u4EF6\u7CFB\u7EDF\u9519\u8BEF:"File system error","\u5165\u53E3\u6587\u4EF6\u8D85\u8FC7 2 MB":"The entry file exceeds 2 MB","\u505C\u7528\u5165\u53E3\u8D85\u8FC7 2 MB":"The disabled entry exceeds 2 MB",\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\u6587\u4EF6:"Could not read the entry file","\u65E0\u6CD5\u8BFB\u53D6 {directory}\uFF1A{reason}":"Could not read {directory}: {reason}","\u540C\u4E00\u76EE\u5F55\u540C\u65F6\u5B58\u5728\u542F\u7528\u548C\u505C\u7528\u5165\u53E3\uFF0C\u9700\u8981\u5148\u9009\u62E9\u4FDD\u7559\u54EA\u4E00\u4E2A\u3002":"Both an enabled and a disabled entry exist in the same directory. Choose which one to keep first.","\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\uFF1A{reason}":"Could not read the entry: {reason}","frontmatter \u672A\u95ED\u5408\uFF0COpenCode \u53EF\u80FD\u8DF3\u8FC7\u6B64\u6280\u80FD\uFF1B\u5165\u53E3\u5F00\u5173\u4ECD\u53EF\u7528\u3002":"The frontmatter is not closed; OpenCode may skip this skill, but the entry switch still works.","\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A\uFF0COpenCode \u4E0D\u4F1A\u52A0\u8F7D\u5B83\u3002":"The entry file is empty; OpenCode will not load it.","\u65E0\uFF08\u5165\u53E3\u4E0D\u53EF\u52A0\u8F7D\uFF09":"None (entry cannot be loaded)","\u540C ID \u6709 {count} \u4E2A\u5165\u53E3\uFF1B\u751F\u6548\u5165\u53E3\uFF1A{winner}\u3002":"There are {count} entries with this ID; the effective entry is {winner}.","\u5165\u53E3\u5DF2\u542F\u7528\uFF0C\u4F46\u6807\u8BB0\u4E3A\u4EC5\u624B\u52A8\u8C03\u7528\uFF1B\u6A21\u578B\u770B\u4E0D\u5230\u5B83\u3002":"The entry is enabled but marked for manual invocation only; the model cannot see it.","\u5165\u53E3\u5DF2\u542F\u7528\uFF0C\u4F46\u6CA1\u6709 description\uFF1B\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002":"The entry is enabled but has no description; the model will not select it automatically.","\u76EE\u6807\u5165\u53E3\u5DF2\u5B58\u5728\uFF1A{path}":"The target entry already exists: {path}","\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{path}":"The entry changed. Rescan: {path}","\u68C0\u67E5\u5165\u53E3\u5931\u8D25\uFF1A{reason}":"Could not inspect the entry: {reason}","\u6539\u540D\u540E\u6821\u9A8C\u5931\u8D25\uFF1A{path}":"Verification failed after renaming: {path}","\u6539\u540D\u5931\u8D25\uFF1A{reason}":"Rename failed: {reason}","\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{reason}":"Could not read the skill directory: {reason}",\u672A\u77E5\u5165\u53E3:"Unknown entry","\u6CA1\u6709\u627E\u5230\u6280\u80FD {id}":"Skill {id} was not found.","\u6280\u80FD {id} \u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\u3002":"Skill {id} has unresolved entry conflicts.","\u65E0\u6CD5\u8BC6\u522B\u505C\u7528\u5165\u53E3\uFF1A{path}":"Could not identify the disabled entry: {path}","\u540C\u4E00\u4E2A\u6280\u80FD\u4E0D\u80FD\u540C\u65F6\u542F\u7528\u548C\u5173\u95ED\u3002":"A skill cannot be enabled and disabled at the same time.","\u4E00\u6B21\u5904\u7406\u7684\u6280\u80FD\u8FC7\u591A\u3002":"Too many skills in one operation.","\u8FD8\u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\uFF0C\u4E0D\u80FD\u6279\u91CF\u64CD\u4F5C\u3002":"Unresolved entry conflicts remain; bulk operations are blocked.","\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A\u5165\u53E3\u51B2\u7A81\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\u3002":"This entry conflict was not found. Rescan.","\u65E0\u6CD5\u8BFB\u53D6\u7FFB\u8BD1\u7F13\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u3002":"Could not read the translation cache. Check file permissions.","\u7FFB\u8BD1\u7F13\u5B58\u6587\u4EF6\u635F\u574F\uFF1B\u539F\u6587\u4EF6\u672A\u4FEE\u6539\u3002":"The translation cache is malformed; the original file was not changed.","\u7FFB\u8BD1\u7F13\u5B58\u6761\u76EE\u8FC7\u591A\u3002":"The translation cache has too many entries.","\u4FDD\u5B58\u7FFB\u8BD1\u7F13\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u76EE\u5F55\u6743\u9650\u3002":"Could not save the translation cache. Check directory permissions.",\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E:"The group configuration format is invalid.",\u5206\u7EC4\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301:"The group configuration version is not supported.",\u5206\u7EC4\u5217\u8868\u683C\u5F0F\u4E0D\u6B63\u786E:"The group list format is invalid.","\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A":"At most {count} groups are allowed.","\u7B2C {index} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E":"Group {index} has an invalid format.","\u7B2C {index} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548":"Group {index} has an invalid ID.","\u5206\u7EC4 ID \u91CD\u590D\uFF1A{id}":"Duplicate group ID: {id}","\u7B2C {index} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-{max} \u4E2A\u5B57\u7B26":"Group {index} names must be 1\u2013{max} characters.","\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A{name}":"Duplicate group name: {name}","\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E":'The members of group "{name}" have an invalid format.',"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A":'Group "{name}" cannot have more than {count} members.',"\u5206\u7EC4\u300C{name}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID":'Group "{name}" contains an invalid skill ID.'},et=ws(Cs),{t:Da}=et,Ga=[{pattern:/^不操作符号链接：(.+)$/,template:"\u4E0D\u64CD\u4F5C\u7B26\u53F7\u94FE\u63A5\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^写入后状态不符合预期，可能存在外部修改；请重新扫描：(.+)$/,template:"\u5199\u5165\u540E\u72B6\u6001\u4E0D\u7B26\u5408\u9884\u671F\uFF0C\u53EF\u80FD\u5B58\u5728\u5916\u90E8\u4FEE\u6539\uFF1B\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{ids}",values:e=>({ids:e[1]})},{pattern:/^翻译输入超过 (\d+) 字符，未发送。$/,template:"\u7FFB\u8BD1\u8F93\u5165\u8D85\u8FC7 {max} \u5B57\u7B26\uFF0C\u672A\u53D1\u9001\u3002",values:e=>({max:e[1]})},{pattern:/^缺少 (.+)$/,template:"\u7F3A\u5C11 {key}",values:e=>({key:e[1]})},{pattern:/^(.+) 长度超出限制$/,template:"{key} \u957F\u5EA6\u8D85\u51FA\u9650\u5236",values:e=>({key:e[1]})},{pattern:/^(.+) 必须是布尔值$/,template:"{key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C",values:e=>({key:e[1]})},{pattern:/^(.+) 必须是技能 ID 数组$/,template:"{key} \u5FC5\u987B\u662F\u6280\u80FD ID \u6570\u7EC4",values:e=>({key:e[1]})},{pattern:/^(.+) 条目过多$/,template:"{key} \u6761\u76EE\u8FC7\u591A",values:e=>({key:e[1]})},{pattern:/^无法读取 (.+)：(.+)$/,template:"\u65E0\u6CD5\u8BFB\u53D6 {directory}\uFF1A{reason}",values:e=>({directory:e[1],reason:e[2]})},{pattern:/^无法读取入口：(.+)$/,template:"\u65E0\u6CD5\u8BFB\u53D6\u5165\u53E3\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^同 ID 有 (\d+) 个入口；生效入口：(.+)。$/,template:"\u540C ID \u6709 {count} \u4E2A\u5165\u53E3\uFF1B\u751F\u6548\u5165\u53E3\uFF1A{winner}\u3002",values:e=>({count:e[1],winner:e[2]})},{pattern:/^目标入口已存在：(.+)$/,template:"\u76EE\u6807\u5165\u53E3\u5DF2\u5B58\u5728\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^入口已变化，请重新扫描：(.+)$/,template:"\u5165\u53E3\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^检查入口失败：(.+)$/,template:"\u68C0\u67E5\u5165\u53E3\u5931\u8D25\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^改名后校验失败：(.+)$/,template:"\u6539\u540D\u540E\u6821\u9A8C\u5931\u8D25\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^改名失败：(.+)$/,template:"\u6539\u540D\u5931\u8D25\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^技能目录无法读取：(.+)$/,template:"\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{reason}",values:e=>({reason:e[1]})},{pattern:/^没有找到技能 (.+)$/,template:"\u6CA1\u6709\u627E\u5230\u6280\u80FD {id}",values:e=>({id:e[1]})},{pattern:/^技能 (.+) 有未解决的入口冲突。$/,template:"\u6280\u80FD {id} \u6709\u672A\u89E3\u51B3\u7684\u5165\u53E3\u51B2\u7A81\u3002",values:e=>({id:e[1]})},{pattern:/^技能 (.+) 是外部链接条目，由其他目录管理，不能在这里开关。$/,template:"\u6280\u80FD {id} \u662F\u5916\u90E8\u94FE\u63A5\u6761\u76EE\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002",values:e=>({id:e[1]})},{pattern:/^无法识别停用入口：(.+)$/,template:"\u65E0\u6CD5\u8BC6\u522B\u505C\u7528\u5165\u53E3\uFF1A{path}",values:e=>({path:e[1]})},{pattern:/^分组不能超过 (\d+) 个$/,template:"\u5206\u7EC4\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A",values:e=>({count:e[1]})},{pattern:/^第 (\d+) 个分组格式不正确$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u683C\u5F0F\u4E0D\u6B63\u786E",values:e=>({index:e[1]})},{pattern:/^第 (\d+) 个分组的 ID 无效$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u7684 ID \u65E0\u6548",values:e=>({index:e[1]})},{pattern:/^分组 ID 重复：(.+)$/,template:"\u5206\u7EC4 ID \u91CD\u590D\uFF1A{id}",values:e=>({id:e[1]})},{pattern:/^第 (\d+) 个分组名称需为 1-(\d+) 个字符$/,template:"\u7B2C {index} \u4E2A\u5206\u7EC4\u540D\u79F0\u9700\u4E3A 1-{max} \u4E2A\u5B57\u7B26",values:e=>({index:e[1],max:e[2]})},{pattern:/^分组名称重复：(.+)$/,template:"\u5206\u7EC4\u540D\u79F0\u91CD\u590D\uFF1A{name}",values:e=>({name:e[1]})},{pattern:/^分组「(.+)」的成员格式不正确$/,template:"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u683C\u5F0F\u4E0D\u6B63\u786E",values:e=>({name:e[1]})},{pattern:/^分组「(.+)」的成员不能超过 (\d+) 个$/,template:"\u5206\u7EC4\u300C{name}\u300D\u7684\u6210\u5458\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A",values:e=>({name:e[1],count:e[2]})},{pattern:/^分组「(.+)」含无效的技能 ID$/,template:"\u5206\u7EC4\u300C{name}\u300D\u542B\u65E0\u6548\u7684\u6280\u80FD ID",values:e=>({name:e[1]})}],$e=(e,t=Da)=>{if(e==null||!/[\u4e00-\u9fff]/.test(e))return e??null;if(Object.prototype.hasOwnProperty.call(Cs,e))return t(e);for(let n of Ga){let o=e.match(n.pattern);if(o){let r=n.values(o),i=Object.fromEntries(Object.entries(r).map(([c,l])=>[c,$e(l,t)??l]));return t(n.template,i)}}return e};var{t:s}=et,me=no(),js=document.querySelector("#root");if(!js)throw new Error("Missing #root");Rs(document);var zs=document.createElement("style");zs.textContent=ys+Os;document.head.append(zs);var p=(e,t="",n)=>{let o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o},Ie=class extends Error{code;conflicts;constructor(t,n,o){super(t),this.name="ServiceError",this.code=n,this.conflicts=o}},Ha=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",Xa=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",kt=(e,t="")=>typeof e=="string"?e:t,Ms=e=>typeof e=="string"&&e.length>0?e:null,cn=e=>e===!0,Ws=e=>typeof e=="number"&&Number.isFinite(e)?e:0,Us=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],No=e=>{if(!e||typeof e!="object")return null;let t=e;return!Xa(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:kt(t.message,s("\u51B2\u7A81")),activePath:Ms(t.activePath),disabledPath:Ms(t.disabledPath),blocking:cn(t.blocking)}},$a=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!Ha(t.state)?null:{id:t.id,name:kt(t.name,t.id),description:kt(t.description),state:t.state,advertised:cn(t.advertised),external:t.external===!0,autoInvokeOff:cn(t.autoInvokeOff),activePaths:Us(t.activePaths),disabledPaths:Us(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(No).filter(n=>n!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(n=>typeof n=="string"):[],estimatedTokens:Ws(t.estimatedTokens),contentHash:kt(t.contentHash)}},Va=e=>{if(!e||typeof e!="object")throw new Ie(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6280\u80FD\u76EE\u5F55\u4FE1\u606F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;return{path:kt(t.path),exists:cn(t.exists),error:typeof t.error=="string"?t.error:null}},nt=e=>{if(!e||typeof e!="object")throw new Ie(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;if(!Array.isArray(t.skills))throw new Ie(s("\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let n=t.skills.map($a).filter(c=>c!==null),o=Array.isArray(t.conflicts)?t.conflicts.map(No).filter(c=>c!==null):n.flatMap(c=>c.conflicts),r=o.filter(c=>c.blocking).length,i={total:n.length,advertised:n.filter(c=>c.advertised).length,disabled:n.filter(c=>c.state==="disabled").length,blockingConflicts:r,warnings:o.length-r,estimatedTokens:n.reduce((c,l)=>c+l.estimatedTokens,0)};return{skills:n,conflicts:o,summary:i,root:Va(t.root),scannedAt:Ws(t.scannedAt)}},Ba=()=>({version:1,locale:"zh-CN",entries:{}}),Lo=e=>{if(!e||typeof e!="object")throw new Ie(s("\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let t=e;if(t.version!==1||t.locale!=="zh-CN"||!t.entries||typeof t.entries!="object"||Array.isArray(t.entries))throw new Ie(s("\u7FFB\u8BD1\u7F13\u5B58\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[]);let n={};for(let[r,i]of Object.entries(t.entries)){if(!i||typeof i!="object")continue;let c=i;typeof c.hash!="string"||typeof c.nameZh!="string"||typeof c.descriptionZh!="string"||typeof c.updatedAt!="number"||(n[r]={hash:c.hash,nameZh:c.nameZh.trim(),descriptionZh:c.descriptionZh.trim(),updatedAt:c.updatedAt,...typeof c.requestToken=="string"?{requestToken:c.requestToken}:{}})}let o={};if(t.requests&&typeof t.requests=="object")for(let[r,i]of Object.entries(t.requests))i&&typeof i=="object"&&typeof i.hash=="string"&&typeof i.token=="string"&&(o[r]={hash:i.hash,token:i.token});return{version:1,locale:"zh-CN",entries:n,requests:o}},pn=e=>{try{let t=ks(e),n=e.revision;if(typeof n!="string")throw new Error("\u5206\u7EC4\u914D\u7F6E\u7F3A\u5C11\u7248\u672C\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u3002");return En=n,t.groups}catch(t){throw new Ie(t instanceof Error?$e(t.message)??t.message:s("\u5206\u7EC4\u914D\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002"),"parse",[])}},Ae=async(e,t,n)=>{let o=await me.serviceRequest({method:e,path:t,...n===void 0?{}:{body:JSON.stringify(n)}}),r;try{r=JSON.parse(o.body)}catch{throw new Ie(s("\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u636E\uFF0C\u8BF7\u91CD\u8BD5\u3002"),"parse",[])}if(o.status>=400){let i=r&&typeof r=="object"?r:{},c=typeof i.error=="string"?$e(i.error)??i.error:s("\u8BF7\u6C42\u5931\u8D25\uFF08{status}\uFF09",{status:o.status}),l=typeof i.code=="string"?i.code:null,u=Array.isArray(i.conflicts)?i.conflicts.map(No).filter(f=>f!==null):[];throw new Ie(c,l,u)}return r},ie=e=>e instanceof h?e.code==="NO_SERVICE"?s("\u8BF7\u5728\u8BBE\u7F6E \u2192 \u6269\u5C55\u4E2D\u5141\u8BB8\u201C\u6280\u80FD\u5F00\u5173\u201D\u8FD0\u884C\u672C\u5730\u670D\u52A1\u3002"):e.code==="SERVICE_FAILED"?s("\u672C\u5730\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55\u540E\u91CD\u8BD5\u3002"):e.code==="DISABLED"?s("\u6280\u80FD\u5F00\u5173\u6269\u5C55\u5DF2\u505C\u7528\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u542F\u7528\u3002"):e.code==="HOST_TIMEOUT"?s("\u672C\u5730\u670D\u52A1\u54CD\u5E94\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002"):e.code==="NOT_GRANTED"?s("\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u201C\u6A21\u578B\u8C03\u7528\u201D\u6743\u9650\uFF0C\u6216\u91CD\u65B0\u5B89\u88C5\u6269\u5C55\u3002"):e.code==="UNSUPPORTED"?s("\u5F53\u524D\u5BBF\u4E3B\u6216\u6A21\u578B\u4E0D\u652F\u6301\u7FFB\u8BD1\u8BF7\u6C42\u3002"):s("\u65E0\u6CD5\u8FDE\u63A5\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6388\u6743\u3002"):e instanceof Ie?$e(e.message)??e.message:$e(e instanceof Error?e.message:null)??s("\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"),Fa=e=>e instanceof Ie&&e.code==="not-found"?s("\u672C\u5730\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u8BF7\u5728\u6269\u5C55\u8BBE\u7F6E\u4E2D\u7981\u7528\u518D\u542F\u7528\u201C\u6280\u80FD\u5F00\u5173\u201D\u3002"):ie(e),wt=p("main","ext ext-container sk");wt.setAttribute("aria-label",s("\u6280\u80FD\u5F00\u5173"));var qs=p("header","sk-header"),Js=p("div","sk-title-row"),Ys=p("h1","sk-title",s("\u6280\u80FD\u5F00\u5173")),un=p("div","sk-actions"),Ka=Me(un,{label:s("\u91CD\u65B0\u626B\u63CF"),variant:"outline",size:"sm",onClick:()=>{Uo(!0),dn()}}),Qs=Me(un,{label:s("\u5168\u90E8\u542F\u7528"),variant:"outline",size:"sm",onClick:()=>Ti(!0)}),Zs=Me(un,{label:s("\u5168\u90E8\u5173\u95ED"),variant:"outline",size:"sm",onClick:()=>Ti(!1)});Js.append(Ys,un);var yo=p("p","sk-summary"),Io=p("p","sk-summary sk-summary-secondary"),ei=p("div","sk-translation-row"),ti=p("div","sk-translation-controls"),fn=p("div","sk-translation-tabs");fn.setAttribute("aria-label",s("\u6280\u80FD\u8BF4\u660E\u8BED\u8A00"));var Po=p("div");ti.append(fn,Po);var vo=p("div","sk-translation-progress"),bt=p("span","sk-translation-status");bt.setAttribute("aria-live","polite");ei.append(ti,vo,bt);qs.append(Js,yo,Io,ei);var ni=p("div","sk-body"),Re=p("div","sk-notice-root");Re.setAttribute("aria-live","polite");var on=p("div","sk-groups-note"),oi=p("div","sk-groups-row"),At=p("div","sk-groups"),Do=p("div","sk-group-select"),we=p("button","sk-chip sk-groups-edit",s("\u7F16\u8F91\u5206\u7EC4"));we.type="button";we.setAttribute("aria-pressed","false");we.addEventListener("click",()=>{O?zo():oc()});oi.append(At,Do,we);var dt=p("div","sk-group-editor-root"),wo=p("div"),yt=p("div"),ri=p("div","sk-toolbar"),Go=p("div","sk-search-slot"),si=p("div","sk-toolbar-selects"),Ho=p("div","sk-filter-slot"),Xo=p("div","sk-sort-slot");si.append(Ho,Xo);ri.append(Go,si);var xt=p("div","sk-list");xt.setAttribute("role","list");var ii=p("footer","sk-footer"),ai=p("p","",s("\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002")),ci=p("p","",s("\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002"));ii.append(ai,ci);ni.append(Re,on,oi,dt,wo,yt,ri,xt,ii);wt.append(qs,ni);js.append(wt);var m=null,pt=Ba(),Le="original",ut=!1,be=!1,Ne={done:0,total:0},lt=null,_e=null,Rt=[],ge=!1,We=null,M=null,b=null,ke=null,ue=null,re=null,j=[],En="missing",ve=null,Ve=!0,O=null,ae=null,Be=!1,Fe=!1,Ot="",It="",ft="all",vt="default",nn=new Set,Co=[],tt=!1,Ns,Ls=!1,$o=()=>[{id:"all",label:s("\u5168\u90E8\u72B6\u6001")},{id:"enabled",label:s("\u5DF2\u542F\u7528")},{id:"disabled",label:s("\u5DF2\u5173\u95ED")},{id:"attention",label:s("\u51B2\u7A81\u4E0E\u63D0\u793A")}],Vo=()=>[{id:"default",label:s("\u9ED8\u8BA4\u987A\u5E8F")},{id:"tokens",label:s("Token \u964D\u5E8F")}],ja=_o(fn,{items:[{id:"original",label:s("\u539F\u6587")},{id:"translated",label:s("\u4E2D\u6587\u8BD1\u6587")}],activeId:"original",trackBackground:!0,onChange:e=>{ut=!0,Le=e==="translated"?"translated":"original",k(),Le==="translated"&&mi()}}),za=Me(Po,{label:s("\u8865\u5145\u7FFB\u8BD1"),variant:"outline",size:"sm",onClick:()=>{if(be){tt=!0,pi();return}ut=!0,Le="translated",k(),mi()}}),Bo=Eo(Go,{value:"",placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09"),onChange:e=>{It=e,Bo.update({value:e}),Ct()}}),li=()=>Go.querySelector("input"),Fo=()=>{let e=li();e&&e.setAttribute("aria-label",s("\u641C\u7D22\u6280\u80FD"))};Fo();var Ko=gt(Ho,{value:"all",options:$o(),onChange:e=>{ft=e==="enabled"||e==="disabled"||e==="attention"?e:"all",Ko.update({value:ft}),Ct()}}),rn=Ho.querySelector(".oc-sdk-trigger");rn&&(rn.setAttribute("aria-label",s("\u72B6\u6001\u7B5B\u9009")),rn.removeAttribute("aria-labelledby"));var jo=gt(Xo,{value:"default",options:Vo(),onChange:e=>{vt=e==="tokens"?"tokens":"default",jo.update({value:vt}),Ct()}}),sn=Xo.querySelector(".oc-sdk-trigger");sn&&(sn.setAttribute("aria-label",s("\u6392\u5E8F\u65B9\u5F0F")),sn.removeAttribute("aria-labelledby"));var Wa=gt(Do,{value:"all",options:[{id:"all",label:s("\u5168\u90E8")}],onChange:e=>{re=e==="all"?null:e,k()}}),an=Do.querySelector(".oc-sdk-trigger");an&&(an.setAttribute("aria-label",s("\u5206\u7EC4\u7B5B\u9009")),an.removeAttribute("aria-labelledby"));document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let n=li();n&&(e.preventDefault(),n.focus(),n.select());return}if(e.key==="Escape"){if(ue||ke!==null){e.preventDefault(),ue=null,ke=null,k();return}O&&!b&&(e.preventDefault(),Be||Fe?(Be=!1,Fe=!1,k()):zo())}}});var Ke=()=>!!m?.root.error,qa=e=>e.state==="conflict"?"error":e.state==="mixed"?"warning":e.state==="disabled"?"info":e.advertised?"success":"warning",Ja=e=>e.state==="conflict"?s("\u51B2\u7A81"):e.state==="mixed"?s("\u6DF7\u5408"):e.state==="disabled"?s("\u5173\u95ED"):s("\u5F00\u542F"),Ps=(e,t="neutral")=>{let n=p("span","sk-badge",e);return n.dataset.tone=t,n},Ya=e=>{switch(e){case"both":return s("\u5165\u53E3\u548C\u505C\u7528\u6587\u4EF6\u540C\u65F6\u5B58\u5728");case"duplicate":return s("\u540C ID \u591A\u4E2A\u5165\u53E3");case"invalid":return s("frontmatter \u65E0\u6CD5\u89E3\u6790");case"empty":return s("\u5165\u53E3\u6587\u4EF6\u4E3A\u7A7A");case"read-error":return s("\u5165\u53E3\u65E0\u6CD5\u8BFB\u53D6");case"manual":return s("\u4EC5\u624B\u52A8\u8C03\u7528");case"no-description":return s("\u6CA1\u6709 description");default:return s("\u51B2\u7A81")}},bo=(e,t)=>{if(!t)return null;let n=p("p","sk-path");return n.append(p("span","sk-path-label",`${e}\uFF1A`),p("code","",t)),n},J=(e,t,n=!1,o=!1)=>{let r=p("button",n?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return r.type="button",r.disabled=!!b||o,r.addEventListener("click",t),r},Ds=e=>{let t=p("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let n=p("div","sk-conflict-copy");if(n.append(p("strong","",Ya(e.kind)),p("p","sk-conflict-message",$e(e.message)??e.message)),e.kind==="both"?(n.append(bo(s("\u542F\u7528\u5165\u53E3"),e.activePath)??p("span")),n.append(bo(s("\u505C\u7528\u5165\u53E3"),e.disabledPath)??p("span"))):(e.activePath??e.disabledPath)&&n.append(bo(s("\u5165\u53E3"),e.activePath??e.disabledPath)??p("span")),t.append(n),e.kind==="both"&&e.activePath){let o=p("div","sk-conflict-actions");o.append(J(s("\u4FDD\u7559\u542F\u7528"),()=>void Fs(e,"enabled"),!1,Ke()),J(s("\u4FDD\u7559\u5173\u95ED"),()=>void Fs(e,"disabled"),!1,Ke())),t.append(o)}return t},Qa=()=>{if(yt.replaceChildren(),!m)return;let t=[...m.root.error?[{kind:"read-error",skillId:"",message:s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}\uFF08{path}\uFF09",{error:$e(m.root.error)??m.root.error,path:m.root.path}),activePath:null,disabledPath:null,blocking:!0}]:[],...m.conflicts],n=t.filter(c=>c.blocking),o=t.filter(c=>!c.blocking);if(n.length===0&&o.length===0)return;let r=p("section","sk-conflicts");r.setAttribute("aria-label",s("\u51B2\u7A81\u68C0\u67E5"));let i=p("div","sk-section-head");if(i.append(p("h2","sk-section-title",s("\u51B2\u7A81\u68C0\u67E5")),p("span","sk-section-count",s("{blocking} \u9879\u9700\u8981\u5904\u7406 \xB7 {warnings} \u9879\u63D0\u793A",{blocking:n.length,warnings:o.length}))),r.append(i),n.length>0){let c=p("ul","sk-conflict-list");for(let l of n)c.append(Ds(l));r.append(c)}if(o.length>0){let c=p("details","sk-warning-details");c.append(p("summary","",s("\u63D0\u793A\uFF08{count}\uFF09",{count:o.length})));let l=p("ul","sk-conflict-list");for(let u of o)l.append(Ds(u));c.append(l),r.append(c)}yt.append(r)},di=()=>{if(Re.replaceChildren(),ue){let e=ue,t=new Set(e.skillIds),n=m?m.skills.filter(i=>!t.has(i.id)&&!i.external&&i.activePaths.length>0).length:0,o=p("div","sk-notice",s("\u4EC5\u542F\u7528\u300C{name}\u300D\uFF1A\u5C06\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:n}));o.dataset.tone="warning",o.setAttribute("role","status");let r=p("div","sk-notice-actions");r.append(J(s("\u786E\u8BA4"),()=>void fc(),!0),J(s("\u53D6\u6D88"),()=>{ue=null,k()})),o.append(r),Re.append(o);return}if(ke!==null){let e=m?m.skills.filter(o=>!o.external&&(ke?o.disabledPaths.length:o.activePaths.length)>0).length:0,t=p("div","sk-notice",ke?s("\u5C06\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:e}):s("\u5C06\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:e}));t.dataset.tone="warning",t.setAttribute("role","status");let n=p("div","sk-notice-actions");n.append(J(s(ke?"\u786E\u8BA4\u542F\u7528":"\u786E\u8BA4\u5173\u95ED"),()=>void gc(),!0),J(s("\u53D6\u6D88"),()=>{ke=null,k()})),t.append(n),Re.append(t);return}if(M){let e=p("div","sk-notice",M.text);if(e.dataset.tone=M.tone,e.setAttribute("role",M.tone==="error"?"alert":"status"),M.actions?.length){let t=p("div","sk-notice-actions");for(let n of M.actions)t.append(J(n.label,n.onClick,n.primary));e.append(t)}Re.append(e);return}if(We){let e=p("div","sk-notice",We);e.dataset.tone="error",e.setAttribute("role","alert"),Re.append(e);return}if(_e){let e=p("div","sk-notice",_e);e.dataset.tone="error",e.setAttribute("role","alert"),Re.append(e);return}if(ge&&!m){let e=p("div","sk-notice",s("\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026"));e.dataset.tone="info",e.setAttribute("role","status"),Re.append(e)}},Za=()=>{if(!m){yo.textContent=s(ge?"\u6B63\u5728\u8BFB\u53D6\u6280\u80FD\u2026":"\u5C1A\u672A\u8BFB\u53D6\u6280\u80FD\u3002"),Io.textContent=s("\u5173\u95ED\u5165\u53E3\u6587\u6863\u540E\uFF0COpenCode \u4E0D\u4F1A\u518D\u53D1\u73B0\u8BE5\u6280\u80FD\u3002");return}yo.textContent=s("\u6A21\u578B\u53EF\u89C1 {advertised} / \u5171 {total} \u4E2A \xB7 \u7EA6 {tokens} tokens/\u6B65",{advertised:m.summary.advertised,total:m.summary.total,tokens:m.summary.estimatedTokens.toLocaleString(et.locale)});let e=[s("{count} \u4E2A\u5DF2\u5173\u95ED",{count:m.summary.disabled})];m.summary.blockingConflicts>0?e.push(s("{count} \u9879\u963B\u585E\u51B2\u7A81",{count:m.summary.blockingConflicts})):e.push(s("\u65E0\u963B\u585E\u51B2\u7A81")),m.summary.warnings>0&&e.push(s("{count} \u9879\u63D0\u793A",{count:m.summary.warnings})),m.root.error&&e.push(s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6")),Io.textContent=s("{parts}\u3002\u4F30\u7B97\u4E0D\u542B\u5185\u7F6E\u548C\u9879\u76EE\u6280\u80FD\u3002",{parts:e.join(" \xB7 ")})},Et=e=>{let t=pt.entries[e.id];return t&&t.hash===e.contentHash?t:null},ec=()=>m?.skills.filter(e=>Et(e)).length??0,Gs=e=>Le!=="translated"?e.name:Et(e)?.nameZh||e.name;var pi=()=>{ja.update({activeId:Le,items:[{id:"original",label:s("\u539F\u6587")},{id:"translated",label:s("\u4E2D\u6587\u8BD1\u6587")}]});let e=m?.skills.length??0,t=ec(),n=Math.max(0,e-t);if(Po.hidden=!m||!be&&n===0,za.update({label:be?s(tt?"\u6B63\u5728\u505C\u6B62\u2026":"\u505C\u6B62\u7FFB\u8BD1"):t>0?s("\u8865\u5145\u7FFB\u8BD1"):s("\u7FFB\u8BD1\u672A\u8BD1\u9879"),disabled:be?tt:!!b||!m}),be){let o=Ne.total>0?Math.round(Ne.done/Ne.total*100):0;lt?lt.update({value:o,tone:"primary"}):lt=To(vo,{value:o,tone:"primary"}),bt.textContent=s("\u7FFB\u8BD1 {done}/{total}\u2026",{done:Ne.done,total:Ne.total})}else lt&&(lt.dispose(),lt=null,vo.replaceChildren()),Le==="translated"?bt.textContent=t?s("{translated}/{total} \u5DF2\u7FFB\u8BD1",{translated:t,total:e}):s("\u70B9\u201C\u7FFB\u8BD1\u201D\u751F\u6210\u4E2D\u6587"):bt.textContent=t?s("{count} \u4E2A\u6709\u4E2D\u6587",{count:t}):""},ln=e=>e.skillIds.filter(t=>m?.skills.some(n=>n.id===t)),ui=e=>{let t=ln(e).map(o=>m?.skills.find(r=>r.id===o)).filter(o=>!!o);if(t.length===0)return s("\u65E0\u6280\u80FD");if(t.some(o=>o.state==="conflict"))return s("\u6709\u51B2\u7A81");let n=t.filter(o=>o.state==="enabled").length;return n===t.length?s("\u5168\u5F00"):s(n===0?"\u5168\u5173":"\u90E8\u5206")},Hs=e=>{Array.from(At.querySelectorAll("[data-group]")).find(n=>n.dataset.group===e)?.focus()},tc=()=>`custom-${globalThis.crypto?.randomUUID?.().slice(0,8)??Math.random().toString(36).slice(2,10)}`,nc=()=>{if(on.replaceChildren(),ve){let e=p("div","sk-notice",s("\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF1A{error}",{error:ve}));e.dataset.tone="error",e.setAttribute("role","alert");let t=p("div","sk-notice-actions");t.append(J(s("\u91CD\u65B0\u8BFB\u53D6"),()=>void dn(),!1,Ve)),e.append(t),on.append(e);return}Ve||j.length>0||!m||Ke()||on.append(p("div","sk-notice",s("\u8FD8\u6CA1\u6709\u5206\u7EC4\u3002\u70B9\u300C\u7F16\u8F91\u5206\u7EC4\u300D\u65B0\u5EFA\uFF0C\u6216\u5728\u7F16\u8F91\u5668\u91CC\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4\u3002")))},Mo=e=>{O={id:e?.id??null,name:e?.name??"",members:e?[...e.skillIds]:[]},Ot="",ae=null,Be=!1,Fe=!1,k();let t=dt.querySelector(".sk-group-name");t?.focus(),t?.select()},oc=()=>{if(ve||Ve||!m||Ke())return;let e=j.find(t=>t.id===re)??j[0]??null;Mo(e),dt.scrollIntoView({block:"nearest"})},zo=()=>{b||(O=null,Ot="",ae=null,Be=!1,Fe=!1,k(),we.focus())},rc=e=>{if(e==="new"){Mo(null);return}let t=j.find(n=>n.id===e);t&&Mo(t)},Ao=()=>{dt.querySelector(".sk-group-name")?.focus()},Xs=async()=>{let e=O;if(!e||b||ve)return;let t=e.name.trim();if(!t){ae=s("\u8BF7\u8F93\u5165\u5206\u7EC4\u540D\u79F0\u3002"),k(),Ao();return}if(t.length>40){ae=s("\u5206\u7EC4\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 {count} \u4E2A\u5B57\u7B26\u3002",{count:40}),k(),Ao();return}if(j.some(i=>i.id!==e.id&&i.name.trim().toLowerCase()===t.toLowerCase())){ae=s("\u5DF2\u7ECF\u6709\u540D\u4E3A\u300C{name}\u300D\u7684\u5206\u7EC4\u3002",{name:t}),k(),Ao();return}if(e.members.length===0){ae=s("\u5206\u7EC4\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6210\u5458\u3002"),k();return}let n=e.id??tc(),o={id:n,name:t,skillIds:[...e.members]},r=e.id?j.map(i=>i.id===e.id?o:i):[...j,o];b="groups",ae=null,k();try{j=pn(await Ae("POST","/groups",{version:1,groups:r,revision:En})),ve=null,re=n,ue=null;let i=j.find(c=>c.id===n)??null;O=i?{id:i.id,name:i.name,members:[...i.skillIds]}:null,M={text:s("\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002",{name:t}),tone:"success"},me.toast({kind:"success",message:s("\u5DF2\u4FDD\u5B58\u5206\u7EC4\u300C{name}\u300D\u3002",{name:t})}).catch(()=>{})}catch(i){ae=ie(i)}finally{b=null,k()}},sc=()=>{!O?.id||b||(Be=!0,Fe=!1,k())},ic=async()=>{if(!O?.id||b)return;let e=O.id,t=j.filter(n=>n.id!==e);b="groups",Be=!1,ae=null,k();try{j=pn(await Ae("POST","/groups",{version:1,groups:t,revision:En})),ve=null,ue?.id===e&&(ue=null),re===e&&(re=null);let n=j.find(o=>o.id===re)??j[0]??null;re=n?.id??null,O=n?{id:n.id,name:n.name,members:[...n.skillIds]}:null,M={text:s("\u5DF2\u5220\u9664\u5206\u7EC4\u3002"),tone:"success"}}catch(n){ae=ie(n)}finally{b=null,k()}},ac=()=>{if(!(b||Ve||ve)){if(en(j).added.length===0){M={text:s("\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002"),tone:"info"},k();return}Fe=!0,Be=!1,k()}},cc=async()=>{if(b)return;let{groups:e,added:t}=en(j);if(Fe=!1,t.length===0){M={text:s("\u793A\u4F8B\u5206\u7EC4\u7684\u540D\u79F0\u6216 ID \u90FD\u5DF2\u5B58\u5728\uFF0C\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u5206\u7EC4\u3002"),tone:"info"},k();return}b="groups",ae=null,k();try{j=pn(await Ae("POST","/groups",{version:1,groups:e,revision:En})),ve=null,M={text:s("\u5DF2\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\u3002",{count:t.length}),tone:"success"}}catch(n){ae=ie(n)}finally{b=null,k()}},lc=()=>{if(dt.replaceChildren(),!O)return;let e=O,t=p("section","sk-group-editor");t.setAttribute("aria-label",s("\u7F16\u8F91\u5206\u7EC4"));let n=p("div","sk-section-head");n.append(p("h2","sk-section-title",s("\u7F16\u8F91\u5206\u7EC4")),J(s("\u5173\u95ED"),zo,!1,!!b)),t.append(n);let o=p("label","sk-field");o.append(p("span","sk-field-label",s("\u9009\u62E9\u5206\u7EC4")));let r=p("select","sk-input");r.setAttribute("aria-label",s("\u9009\u62E9\u5206\u7EC4"));let i=p("option","",s("\u65B0\u5EFA\u5206\u7EC4"));i.value="new",r.append(i);for(let N of j){let H=p("option","",`${N.name}\uFF08${N.skillIds.length}\uFF09`);H.value=N.id,r.append(H)}r.value=e.id??"new",r.disabled=!!b,r.addEventListener("change",()=>rc(r.value)),o.append(r);let c=p("label","sk-field");c.append(p("span","sk-field-label",s("\u540D\u79F0")));let l=p("input","sk-input sk-group-name");l.type="text",l.value=e.name,l.maxLength=40,l.placeholder=s("\u4F8B\u5982\uFF1A\u65E5\u5E38\u5F00\u53D1"),l.autocomplete="off",l.spellcheck=!1,l.disabled=!!b,l.addEventListener("input",()=>{O&&(O.name=l.value,ae=null)}),l.addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),!(N.isComposing||N.keyCode===229)&&Xs())}),c.append(l),t.append(o,c);let u=p("fieldset","sk-members"),f=p("legend","",s("\u6210\u5458\uFF08{count}\uFF09",{count:e.members.length}));u.append(f);let _=p("div","sk-members-tools"),T=p("input","sk-member-filter");T.type="search",T.value=Ot,T.placeholder=s("\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID"),T.setAttribute("aria-label",s("\u7B5B\u9009\u6210\u5458\u540D\u79F0\u6216 ID")),T.disabled=!!b,_.append(T,J(s("\u5168\u9009"),()=>{if(!O)return;let N=m?.skills.map(P=>P.id)??[],H=O.members.filter(P=>!N.includes(P));O.members=[...N,...H],k()},!1,!!b),J(s("\u6E05\u7A7A"),()=>{O&&(O.members=[],k())},!1,!!b)),u.append(_);let g=p("div","sk-member-list"),I=p("div","sk-order-box"),G=N=>{O&&(f.textContent=s("\u6210\u5458\uFF08{count}\uFF09",{count:O.members.length}),D(),X(N))},D=()=>{if(g.replaceChildren(),!O)return;let H=(m?.skills??[]).filter(P=>go(P,Ot,Et(P)));if(H.length===0){g.append(p("p","sk-member-empty",s("\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458")));return}for(let P of H){let V=p("label","sk-check"),le=p("input");le.type="checkbox",le.checked=O.members.includes(P.id),le.disabled=!!b,le.addEventListener("change",()=>{O&&(le.checked?O.members.includes(P.id)||O.members.push(P.id):O.members=O.members.filter(Te=>Te!==P.id),ae=null,f.textContent=s("\u6210\u5458\uFF08{count}\uFF09",{count:O.members.length}),X())});let Z=p("span","sk-check-copy");Z.append(p("span","sk-check-name",Gs(P)),p("code","sk-check-id",P.id)),V.append(le,Z),g.append(V)}},X=N=>{if(I.replaceChildren(),!O||O.members.length===0)return;I.append(p("p","sk-order-title",s("\u5DF2\u9009\u6B65\u9AA4\u987A\u5E8F\uFF08{count}\uFF09",{count:O.members.length})));let H=p("ol","sk-order-list");for(let[P,V]of O.members.entries()){let le=m?.skills.find(Pe=>Pe.id===V)??null,Z=le?Gs(le):V,Te=p("li","sk-order-item"),Oe=p("span","sk-order-label");Oe.append(p("span","sk-step",String(P+1)),p("span","sk-order-name",Z));let y=p("span","sk-order-actions"),S=p("button","sk-order-btn","\u2191");S.type="button",S.disabled=!!b||P===0,S.dataset.orderFocus=`up:${V}`,S.title=s("\u4E0A\u79FB\u300C{name}\u300D",{name:Z}),S.setAttribute("aria-label",s("\u4E0A\u79FB\u300C{name}\u300D",{name:Z})),S.addEventListener("click",()=>{O&&(O.members=So(O.members,P,-1),G(`up:${V}`))});let A=p("button","sk-order-btn","\u2193");A.type="button",A.disabled=!!b||P===O.members.length-1,A.dataset.orderFocus=`down:${V}`,A.title=s("\u4E0B\u79FB\u300C{name}\u300D",{name:Z}),A.setAttribute("aria-label",s("\u4E0B\u79FB\u300C{name}\u300D",{name:Z})),A.addEventListener("click",()=>{O&&(O.members=So(O.members,P,1),G(`down:${V}`))});let de=p("button","sk-order-btn","\xD7");de.type="button",de.disabled=!!b,de.title=s("\u79FB\u9664\u300C{name}\u300D",{name:Z}),de.setAttribute("aria-label",s("\u79FB\u9664\u300C{name}\u300D",{name:Z})),de.addEventListener("click",()=>{O&&(O.members=O.members.filter(Pe=>Pe!==V),G())}),y.append(S,A,de),Te.append(Oe,y),H.append(Te)}I.append(H),N&&Array.from(I.querySelectorAll("[data-order-focus]")).find(V=>V.dataset.orderFocus===N&&!V.disabled)?.focus()};T.addEventListener("input",()=>{Ot=T.value,D()}),D(),X(),u.append(g,I);let v=new Set(m?.skills.map(N=>N.id)??[]),se=e.members.filter(N=>!v.has(N));if(se.length>0){let N=p("div","sk-missing");N.append(p("span","sk-missing-label",s("\u76EE\u5F55\u4E2D\u7F3A\u5931\uFF1A")));for(let H of se){let P=p("button","sk-missing-chip",`${H} \xD7`);P.type="button",P.disabled=!!b,P.title=s("\u4ECE\u5206\u7EC4\u79FB\u9664\u8FD9\u4E2A\u7F3A\u5931\u6210\u5458"),P.addEventListener("click",()=>{O&&(O.members=O.members.filter(V=>V!==H),k())}),N.append(P)}u.append(N)}if(t.append(u),ae){let N=p("p","sk-editor-error",ae);N.setAttribute("role","alert"),t.append(N)}let ce=p("div","sk-editor-actions");if(e.id&&ce.append(J(s("\u5220\u9664\u5206\u7EC4"),sc,!1,!!b)),ce.append(J(s("\u5BFC\u5165\u793A\u4F8B\u5206\u7EC4"),ac,!1,!!b),J(e.id?s("\u4FDD\u5B58\u66F4\u6539"):s("\u65B0\u5EFA\u5206\u7EC4"),()=>void Xs(),!0,!!b)),t.append(ce),Be){let N=p("div","sk-editor-confirm");N.dataset.tone="warning",N.append(p("p","",s("\u5220\u9664\u5206\u7EC4\u300C{name}\u300D\uFF1F\u6280\u80FD\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002",{name:e.name.trim()||s("\u672A\u547D\u540D")})));let H=p("div","sk-actions");H.append(J(s("\u786E\u8BA4\u5220\u9664"),()=>void ic(),!0,!!b),J(s("\u53D6\u6D88"),()=>{Be=!1,k()},!1,!!b)),N.append(H),t.append(N)}if(Fe){let N=en(j).added.length,H=p("div","sk-editor-confirm");H.dataset.tone="warning",H.append(p("p","",s("\u5BFC\u5165 {count} \u4E2A\u793A\u4F8B\u5206\u7EC4\uFF1F\u5DF2\u6709\u540C\u540D\u6216\u540C ID \u7684\u5206\u7EC4\u4F1A\u8DF3\u8FC7\uFF0C\u5F53\u524D\u5206\u7EC4\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002",{count:N})));let P=p("div","sk-actions");P.append(J(s("\u786E\u8BA4\u5BFC\u5165"),()=>void cc(),!0,!!b),J(s("\u53D6\u6D88"),()=>{Fe=!1,k()},!1,!!b)),H.append(P),t.append(H)}t.append(p("p","sk-editor-hint",s("\u5206\u7EC4\u53EA\u5F71\u54CD\u9762\u677F\u7B5B\u9009\u548C\u6279\u91CF\u5F00\u5173\uFF0C\u4E0D\u6539\u53D8\u6280\u80FD\uFF1B\u6210\u5458\u987A\u5E8F\u51B3\u5B9A\u7EC4\u5185\u6B65\u9AA4\u53F7\uFF0C\u4FDD\u5B58\u540E\u5199\u5165 groups.json\u3002"))),dt.append(t)},dc=()=>{At.replaceChildren();let e=m?.skills.length??0,t=p("button","sk-chip",s("\u5168\u90E8 {count}",{count:e}));t.type="button",t.dataset.group="all",t.setAttribute("aria-pressed",re===null?"true":"false"),t.addEventListener("click",()=>{re=null,k(),Hs("all")}),At.append(t);for(let n of j){let o=ln(n).length,r=p("button","sk-chip",`${n.name} ${o}`);r.type="button",r.dataset.group=n.id,r.setAttribute("aria-pressed",re===n.id?"true":"false"),r.addEventListener("click",()=>{re=n.id,k(),Hs(n.id)}),At.append(r)}we.textContent=s(O?"\u5173\u95ED\u7F16\u8F91":"\u7F16\u8F91\u5206\u7EC4"),we.setAttribute("aria-pressed",O?"true":"false"),we.disabled=Ve||!!ve||!!b||!m||Ke(),we.title=Ve?s("\u6B63\u5728\u8BFB\u53D6\u5206\u7EC4\u2026"):ve?s("\u5206\u7EC4\u914D\u7F6E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u4FEE\u590D\u6587\u4EF6\u540E\u91CD\u65B0\u8BFB\u53D6"):m?Ke()?s("\u6280\u80FD\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6"):"":s("\u6280\u80FD\u5217\u8868\u5C1A\u672A\u8BFB\u53D6"),Wa.update({value:re??"all",options:[{id:"all",label:s("\u5168\u90E8 {count}",{count:e})},...j.map(n=>({id:n.id,label:`${n.name} ${ln(n).length}`,hint:ui(n)}))]})},pc=()=>{if(wo.replaceChildren(),!m||!re)return;let e=m,t=j.find(D=>D.id===re);if(!t)return;let n=ln(t),o=t.skillIds.filter(D=>!n.includes(D)),r=n.map(D=>e.skills.find(X=>X.id===D)).filter(D=>!!D),i=r.filter(D=>!D.external),c=r.filter(D=>D.external),l=r.some(D=>D.state==="conflict"),u=Ke()||l||n.length===0||o.length>0||i.length===0,f=p("div","sk-groupbar"),_=p("div","sk-groupbar-text");_.append(p("strong","",t.name),p("span","sk-group-state",s("{count} \u4E2A \xB7 {state}",{count:n.length,state:ui(t)}))),o.length>0&&_.append(p("p","sk-group-warning",s("\u7F3A\u5931\uFF1A{names}",{names:o.join(", ")}))),c.length>0&&_.append(p("p","sk-group-warning",s("\u5916\u90E8\u94FE\u63A5\uFF1A{names}",{names:c.map(D=>D.id).join(", ")})));let T=p("div","sk-groupbar-actions"),g=J(s("\u542F\u7528\u6574\u7EC4"),()=>void $s(t,!0),!1,u),I=J(s("\u5173\u95ED\u6574\u7EC4"),()=>void $s(t,!1),!1,u);i.length===0&&(g.title=s("\u5206\u7EC4\u91CC\u53EA\u6709\u5916\u90E8\u94FE\u63A5\u6280\u80FD\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002"),I.title=g.title),T.append(g,I);let G=J(s("\u4EC5\u542F\u7528\u672C\u7EC4"),()=>uc(t),!1,u||o.length>0);o.length>0?G.title=s("\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4"):i.length===0&&(G.title=s("\u5206\u7EC4\u91CC\u53EA\u6709\u5916\u90E8\u94FE\u63A5\u6280\u80FD\uFF0C\u4E0D\u80FD\u5728\u8FD9\u91CC\u5F00\u5173\u3002")),T.append(G),f.append(_,T),wo.append(f)},$s=async(e,t)=>{if(!m||b)return;let n=e.skillIds.map(r=>m.skills.find(i=>i.id===r)).filter(r=>r!==void 0&&!r.external).map(r=>r.id);if(n.length===0)return;let o=e.skillIds.filter(r=>m.skills.find(i=>i.id===r)?.external).length;b=`group:${e.id}:${t?"on":"off"}`,ue=null,ke=null,M=null,k();try{let r=await Ae("POST","/skills/batch",{enable:t?n:[],disable:t?[]:n}),i=Array.isArray(r.changed)?r.changed.length:n.length;m=nt(r);let c=t?s("\u5DF2\u542F\u7528\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:i}):s("\u5DF2\u5173\u95ED\u300C{name}\u300D\u7684 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:i});M={text:o>0?`${c} ${s("\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002",{count:o})}`:c,tone:"success"},me.toast({kind:"success",message:t?s("\u5DF2\u542F\u7528\u300C{name}\u300D",{name:e.name}):s("\u5DF2\u5173\u95ED\u300C{name}\u300D",{name:e.name})}).catch(()=>{})}catch(r){M={text:ie(r),tone:"error"},b=null,k(),Mt(!1,!0);return}b=null,k()},uc=e=>{if(!m||b)return;let t=e.skillIds.map(o=>m.skills.find(r=>r.id===o)).filter(o=>o!==void 0&&!o.external).map(o=>o.id),n=e.skillIds.filter(o=>!m.skills.some(r=>r.id===o));t.length===0||n.length>0||(ue=e,ke=null,M=null,k(),Re.scrollIntoView({block:"nearest"}),Re.querySelector("button")?.focus())},fc=async()=>{if(!m||b||!ue)return;let e=ue;ue=null;let t=e.skillIds.map(u=>m.skills.find(f=>f.id===u)).filter(u=>u!==void 0&&!u.external).map(u=>u.id),n=e.skillIds.filter(u=>!m.skills.some(f=>f.id===u));if(t.length===0||n.length>0){M={text:s("\u5206\u7EC4\u91CC\u6709\u7F3A\u5931\u6280\u80FD\uFF0C\u672A\u6267\u884C\u3002"),tone:"error"},k();return}let o=new Set(e.skillIds),r=m.skills.filter(u=>!o.has(u.id)&&!u.external&&u.activePaths.length>0),i=r.filter(u=>u.conflicts.some(f=>f.kind==="both"));if(i.length>0){M={text:s("\u4EE5\u4E0B\u7EC4\u5916\u6280\u80FD\u5B58\u5728\u672A\u89E3\u51B3\u51B2\u7A81\uFF0C\u8BF7\u5148\u5904\u7406\u540E\u518D\u4EC5\u542F\u7528\u672C\u7EC4\uFF1A{names}",{names:i.map(u=>u.id).join(", ")}),tone:"error"},k();return}let c=r.map(u=>u.id),l=m.skills.filter(u=>u.external).length;b=`group-only:${e.id}`,M=null,k();try{let u=await Ae("POST","/skills/batch",{enable:t,disable:c}),f=Array.isArray(u.changed)?new Set(u.changed.filter(g=>typeof g=="string")):null,_=f?c.filter(g=>f.has(g)).length:c.length;m=nt(u);let T=s("\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D\uFF0C\u5173\u95ED\u5176\u4ED6 {count} \u4E2A\u6280\u80FD\u3002",{name:e.name,count:_});M={text:l>0?`${T} ${s("\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002",{count:l})}`:T,tone:"success"},me.toast({kind:"success",message:s("\u5DF2\u4EC5\u542F\u7528\u300C{name}\u300D",{name:e.name})}).catch(()=>{})}catch(u){M={text:ie(u),tone:"error"},b=null,k(),Mt(!1,!0);return}b=null,k()},Vs=async(e,t)=>{try{await me.writeClipboard(e),me.toast({kind:"success",message:t}).catch(()=>{})}catch(n){M={text:ie(n),tone:"error"},di()}},xo=(e,t)=>{let n=p("span","sk-menu-slot"),o=t.activePaths[0]??t.disabledPaths[0]??null,r=ho(n,{label:"\u22EF",variant:"ghost",size:"sm",items:[{id:"copy-path",label:s("\u590D\u5236\u5165\u53E3\u8DEF\u5F84"),disabled:!o},{id:"copy-id",label:s("\u590D\u5236\u6280\u80FD ID")},{separator:!0},{id:"retranslate",label:s("\u5355\u72EC\u91CD\u8BD1\u6B64\u9879"),disabled:be||!!b}],onSelect:c=>{c==="copy-path"&&o?Vs(o,s("\u5DF2\u590D\u5236\u5165\u53E3\u8DEF\u5F84\u3002")):c==="copy-id"?Vs(t.id,s("\u5DF2\u590D\u5236\u6280\u80FD ID\u3002")):c==="retranslate"&&Sc(t)}});Co.push(r);let i=n.querySelector(".oc-sdk-btn");i&&(i.setAttribute("aria-label",`${s("\u66F4\u591A\u64CD\u4F5C")} ${t.name}`),i.title=s("\u66F4\u591A\u64CD\u4F5C")),e.append(n)},Ec=e=>{let t=p("div","sk-skill-action"),n=p("span","sk-action-note"),o=p("div","sk-action-top"),r=Ke(),i=e.external;if(e.state==="conflict"){n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":i?"\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09":"\u5148\u5904\u7406\u51B2\u7A81");let u=p("button","sk-inline-button",s("\u5904\u7406\u51B2\u7A81"));return u.type="button",u.disabled=!!b||r||i,u.addEventListener("click",()=>{yt.scrollIntoView({block:"nearest"}),yt.querySelector("button")?.focus()}),o.append(u),xo(o,e),t.append(n,o),t}if(e.state==="mixed"){n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":i?"\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09":"\u90E8\u5206\u5165\u53E3\u5173\u95ED");let u=p("div","sk-mini-actions"),f=p("button","sk-inline-button",s("\u5168\u90E8\u542F\u7528"));f.type="button",f.disabled=!!b||r||i,f.addEventListener("click",()=>void Ro(e,!0));let _=p("button","sk-inline-button",s("\u5168\u90E8\u5173\u95ED"));return _.type="button",_.disabled=!!b||r||i,_.addEventListener("click",()=>void Ro(e,!1)),u.append(f,_),xo(u,e),t.append(n,u),t}let c=e.state==="enabled",l=p("button","sk-switch");return l.type="button",l.setAttribute("role","switch"),l.setAttribute("aria-checked",c?"true":"false"),l.setAttribute("aria-label",`${s(c?"\u5173\u95ED":"\u5F00\u542F")} ${e.name}`),l.dataset.skillId=e.id,l.disabled=!!b||r||i,i&&(l.title=s("\u5165\u53E3\u662F\u7B26\u53F7\u94FE\u63A5\uFF0C\u7531\u5176\u4ED6\u76EE\u5F55\u7BA1\u7406\u3002")),l.append(p("span","sk-thumb")),l.addEventListener("click",()=>{l.disabled||Ro(e,!c)}),i?n.textContent=s("\u5916\u90E8\u94FE\u63A5\uFF08\u53EA\u8BFB\uFF09"):c?n.textContent=r?s("\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6"):e.advertised?s("\u6A21\u578B\u53EF\u89C1"):s("\u6A21\u578B\u4E0D\u53EF\u89C1"):n.textContent=s(r?"\u76EE\u5F55\u65E0\u6CD5\u8BFB\u53D6":"\u5165\u53E3\u5DF2\u5173\u95ED"),o.append(l),xo(o,e),t.append(n,o),t},_c=(e,t=0)=>{let n=p("article","sk-skill");n.dataset.state=e.state,n.setAttribute("role","listitem");let o=p("div","sk-skill-main"),r=p("div","sk-skill-head");if(t>0){let T=p("span","sk-step",String(t));T.title=s("\u7B2C {step} \u6B65",{step:t}),T.setAttribute("aria-label",s("\u7B2C {step} \u6B65",{step:t})),r.append(T)}let i=Le==="translated"?Et(e):null;r.append(p("strong","sk-name",i?.nameZh||e.name),Ps(Ja(e),qa(e))),e.external&&r.append(Ps(s("\u5916\u90E8\u94FE\u63A5"),"neutral"));let c=p("div","sk-meta");i&&c.append(p("span","sk-original-name",e.name)),c.append(p("code","sk-id",e.id)),e.estimatedTokens>0&&c.append(p("span","sk-token",s("~{tokens} tok",{tokens:e.estimatedTokens.toLocaleString(et.locale)})));let l=i?.descriptionZh||e.description,u=l||s("\u65E0 description\uFF0C\u6A21\u578B\u4E0D\u4F1A\u81EA\u52A8\u9009\u7528\u3002"),f=p("p","sk-desc",u),_=nn.has(e.id);if(_&&f.classList.add("is-expanded"),o.append(r,c,f),l.length>88||l.includes(`
`)){let T=p("button","sk-desc-toggle",s(_?"\u6536\u8D77\u8BF4\u660E":"\u5C55\u5F00\u8BF4\u660E"));T.type="button",T.setAttribute("aria-expanded",_?"true":"false"),T.addEventListener("click",()=>{let g=!nn.has(e.id);g?nn.add(e.id):nn.delete(e.id),f.classList.toggle("is-expanded",g),T.textContent=s(g?"\u6536\u8D77\u8BF4\u660E":"\u5C55\u5F00\u8BF4\u660E"),T.setAttribute("aria-expanded",g?"true":"false")}),o.append(T)}if(e.warnings.length>0){let T=p("p","sk-warn",e.warnings.slice(0,2).map(g=>$e(g)??g).join(" \xB7 "));o.append(T)}return n.append(o,Ec(e)),n},mc=()=>{It="",ft="all",vt="default",Bo.update({value:"",placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09")}),Fo(),Ko.update({value:"all",options:$o()}),jo.update({value:"default",options:Vo()}),Ct()},Ct=()=>{for(let o of Co)o.dispose();if(Co=[],xt.replaceChildren(),!m)return;let e=re?j.find(o=>o.id===re):null,t=e?e.skillIds.map(o=>m?.skills.find(r=>r.id===o)).filter(o=>!!o):m.skills,n=bs(t,{query:It,stateFilter:ft,sortMode:vt,getTranslation:Et});if(n.length===0){let o=It.trim().length>0||ft!=="all",r=p("div","sk-empty");if(r.append(p("h2","",m.skills.length===0?s("\u6CA1\u6709\u53D1\u73B0\u6280\u80FD"):e&&t.length===0?s("\u8FD9\u4E2A\u5206\u7EC4\u6CA1\u6709\u53EF\u7528\u6280\u80FD"):s("\u6CA1\u6709\u5339\u914D\u7684\u6280\u80FD")),p("p","",m.skills.length===0?s("\u68C0\u67E5 ~/.config/opencode/skills \u662F\u5426\u5B58\u5728\uFF0C\u6216\u91CD\u65B0\u626B\u63CF\u3002"):e&&t.length===0?s("\u68C0\u67E5\u5206\u7EC4\u91CC\u7684\u6280\u80FD\u662F\u5426\u88AB\u79FB\u9664\u3002"):s("\u6362\u4E00\u4E2A\u641C\u7D22\u8BCD\u6216\u8C03\u6574\u72B6\u6001\u7B5B\u9009\u6761\u4EF6\u3002"))),m.skills.length>0&&o){let i=p("div","sk-empty-actions");i.append(J(s("\u91CD\u7F6E\u7B5B\u9009"),mc)),r.append(i)}xt.append(r);return}for(let o of n){let r=e&&e.skillIds.length>1?e.skillIds.indexOf(o.id)+1:0;xt.append(_c(o,r))}},Tc=()=>{let e=m?m.root.error?1:m.summary.blockingConflicts>0?m.summary.blockingConflicts:null:null;e!==Ns&&(Ns=e,me.setBadge(e).catch(()=>{}))},k=()=>{wt.setAttribute("aria-busy",ge?"true":"false"),Tc(),Za(),pi(),di(),nc(),dc(),lc(),pc(),Qa(),Ct(),Ka.update({label:s(ge?"\u8BFB\u53D6\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF"),loading:ge,disabled:ge||!!b});let e=Ke();Qs.update({disabled:ge||!!b||!m||e}),Zs.update({disabled:ge||!!b||!m||e})},hc=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(n=>n.dataset.skillId===e)?.focus()},Mt=async(e=!1,t=!1)=>{if(!ge){ge=!0,t||(We=null),e&&k();try{m=nt(await Ae("GET","/skills")),We=null}catch(n){t||(We=ie(n))}finally{ge=!1,k()}}},Bs=Promise.resolve(),fi=e=>{let t=Bs.then(e,e);return Bs=t.catch(()=>{}),t},Wo=(e,t)=>fi(async()=>{let n=xs(e,t,m?.skills??[]);return Object.keys(n).length?(pt=Lo(await Ae("POST","/translations",{version:1,locale:"zh-CN",entries:n})),_e=null,Object.keys(n).filter(o=>pt.entries[o]?.requestToken===n[o].requestToken)):[]}),Ei=e=>fi(async()=>{ct(e.map(n=>({id:n.id,name:n.name,description:n.description,hash:n.contentHash,requestToken:"0".repeat(36)})));let t=Lo(await Ae("POST","/translations/begin",{items:e.map(n=>({id:n.id,hash:n.contentHash}))}));return pt=t,ct(e.map(n=>{let o=t.requests?.[n.id];if(!o||o.hash!==n.contentHash)throw new Error("\u7FFB\u8BD1\u8BF7\u6C42\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u8BD5\u3002");return{id:n.id,name:n.name,description:n.description,hash:o.hash,requestToken:o.token}}))}),_i=async e=>{if(e.request.system===tn){if(!e.ok){be||(_e=e.error,M={text:e.error,tone:"error"},k());return}if(!m){Rt.length<8&&Rt.push(e);return}try{if(!(await Wo(e.request.prompt,e.result.text)).length)return}catch(t){_e=ie(t),M={text:_e,tone:"error"},k();return}ut||(Le="translated",ut=!0),be||(M={text:s("\u4E0A\u6B21\u672A\u5B8C\u6210\u7684\u7FFB\u8BD1\u5DF2\u8865\u5168\u3002"),tone:"success"}),k()}},mi=async()=>{if(!m||be)return;let e=m.skills.filter(i=>!Et(i));if(e.length===0){M={text:s("\u4E2D\u6587\u8BF4\u660E\u5DF2\u662F\u6700\u65B0\u3002"),tone:"success"},k();return}be=!0,tt=!1,_e=null,Ne={done:0,total:e.length},M=null,k();let t=0,n=0,o=!1,r=!1;try{let i=As(e.map(c=>({...c,hash:c.contentHash,requestToken:"0".repeat(36)})));for(let c of i){if(tt){r=!0;break}let l=c,u=JSON.parse(await Ei(c));for(let f=0;f<2&&l.length>0;f+=1){if(tt){r=!0;break}let _=ct(u.filter(I=>l.some(G=>G.id===I.id))),T=await me.generate({prompt:_,system:tn,maxOutputTokens:2048}),g=new Set(await Wo(_,T.text));l=l.filter(I=>!g.has(I.id))}if(r){t+=c.length-l.length,Ne={done:t,total:e.length};break}n+=l.length,t+=c.length-l.length,Ne={done:t,total:e.length},k()}}catch(i){o=!0,_e=ie(i),M={text:_e,tone:"error"}}finally{be=!1,tt=!1,o||(r?M={text:s("\u5DF2\u505C\u6B62\u7FFB\u8BD1\uFF0C\u5DF2\u5B8C\u6210 {done} \u4E2A\u6280\u80FD\u3002",{done:t}),tone:"info"}:n>0?M={text:s("\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\uFF0C{failed} \u4E2A\u5931\u8D25\uFF1B\u53EF\u518D\u70B9\u201C\u7FFB\u8BD1\u201D\u91CD\u8BD5\u3002",{done:t,failed:n}),tone:"warning"}:M={text:s("\u5DF2\u7FFB\u8BD1 {done} \u4E2A\u6280\u80FD\u3002",{done:t}),tone:"success"}),k()}},Sc=async e=>{if(!(!m||be||b)){be=!0,_e=null,Ne={done:0,total:1},M={text:s("\u6B63\u5728\u91CD\u8BD1\u300C{name}\u300D\u2026",{name:e.name}),tone:"info"},k();try{let t=await Ei([e]),n=await me.generate({prompt:t,system:tn,maxOutputTokens:1024});if(!(await Wo(t,n.text)).includes(e.id))M={text:s("\u672A\u80FD\u89E3\u6790\u300C{name}\u300D\u7684\u7FFB\u8BD1\u7ED3\u679C\uFF0C\u8BF7\u91CD\u8BD5\u3002",{name:e.name}),tone:"warning"};else{Le="translated",ut=!0;let r=s("\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u4E2D\u6587\u8BD1\u6587\u3002",{name:e.name});M={text:r,tone:"success"},me.toast({kind:"success",message:r}).catch(()=>{})}}catch(t){_e=ie(t),M={text:_e,tone:"error"}}finally{be=!1,Ne={done:1,total:1},k()}}},dn=async(e=!1)=>{if(!(Ve&&!e||O)){Ve=!0,k();try{j=pn(await Ae("GET","/groups")),ve=null,re&&!j.some(t=>t.id===re)&&(re=null)}catch(t){ve=Fa(t)}finally{Ve=!1,k()}}},Uo=async(e=!1)=>{if(ge)return;ge=!0,e&&k();let[t,n]=await Promise.allSettled([Ae("GET","/skills"),Ae("GET","/translations")]);if(t.status==="fulfilled")try{m=nt(t.value),We=null}catch(o){We=ie(o)}else We=ie(t.reason);if(n.status==="fulfilled")try{pt=Lo(n.value),_e=null,!ut&&Object.keys(pt.entries).length>0&&(Le="translated")}catch(o){_e=ie(o)}else _e=ie(n.reason);if(ge=!1,k(),m&&Rt.length>0){let o=Rt;Rt=[];for(let r of o)_i(r)}},Ro=async(e,t)=>{if(!(b||e.external)){b=`toggle:${e.id}`,ke=null,ue=null,M=null,k();try{m=nt(await Ae("POST","/skills/toggle",{id:e.id,enabled:t})),M={text:t?s("\u5DF2\u542F\u7528 {name}\u3002",{name:e.name}):s("\u5DF2\u5173\u95ED {name}\uFF1BOpenCode \u4E0B\u4E00\u6B21\u626B\u63CF\u540E\u4E0D\u518D\u53D1\u73B0\u5B83\u3002",{name:e.name}),tone:"success"},me.toast({kind:"success",message:t?s("\u5DF2\u542F\u7528 {name}",{name:e.name}):s("\u5DF2\u5173\u95ED {name}",{name:e.name})}).catch(()=>{})}catch(n){M={text:ie(n),tone:"error"},b=null,k(),Mt(!1,!0);return}b=null,k(),hc(e.id)}},Fs=async(e,t)=>{if(b)return;let n=e.activePath??e.disabledPath;if(n){b=`resolve:${n}`,M=null,k();try{let o=await Ae("POST","/skills/resolve",{path:n,keep:t}),r=o&&typeof o=="object"&&typeof o.backupPath=="string"?o.backupPath:null;m=nt(o),M={text:t==="enabled"?s("\u5DF2\u4FDD\u7559\u542F\u7528\u5165\u53E3{suffix}\u3002",{suffix:r?s("\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}",{path:r}):""}):s("\u5DF2\u4FDD\u7559\u5173\u95ED\u5165\u53E3{suffix}\u3002",{suffix:r?s("\uFF1B\u65E7\u505C\u7528\u6587\u4EF6\u5907\u4EFD\u4E3A {path}",{path:r}):""}),tone:"success"},me.toast({kind:"success",message:s("\u5165\u53E3\u51B2\u7A81\u5DF2\u5904\u7406")}).catch(()=>{})}catch(o){M={text:ie(o),tone:"error"},b=null,k(),Mt(!1,!0);return}b=null,k()}},Ti=e=>{!m||b||(ke=e,ue=null,M=null,k(),Re.scrollIntoView({block:"nearest"}),Re.querySelector("button")?.focus())},gc=async()=>{if(ke===null||b)return;let e=ke,t=m?m.skills.filter(n=>n.external).length:0;ke=null,ue=null,b="bulk",M=null,k();try{let n=await Ae("POST","/skills/bulk",{enabled:e}),o=n&&typeof n=="object"&&Array.isArray(n.changed)?n.changed.filter(i=>typeof i=="string"):[];m=nt(n);let r=e?s("\u5DF2\u542F\u7528 {count} \u4E2A\u6280\u80FD\u3002",{count:o.length}):s("\u5DF2\u5173\u95ED {count} \u4E2A\u6280\u80FD\u3002",{count:o.length});M={text:t>0?`${r} ${s("\u5DF2\u8DF3\u8FC7 {count} \u4E2A\u5916\u90E8\u94FE\u63A5\u6280\u80FD\u3002",{count:t})}`:r,tone:"success"},me.toast({kind:"success",message:r}).catch(()=>{})}catch(n){M={text:ie(n),tone:"error"},b=null,k(),Mt(!1,!0);return}b=null,k()},Ks=()=>{wt.setAttribute("aria-label",s("\u6280\u80FD\u5F00\u5173")),Ys.textContent=s("\u6280\u80FD\u5F00\u5173"),fn.setAttribute("aria-label",s("\u6280\u80FD\u8BF4\u660E\u8BED\u8A00")),Qs.update({label:s("\u5168\u90E8\u542F\u7528")}),Zs.update({label:s("\u5168\u90E8\u5173\u95ED")}),Bo.update({value:It,placeholder:s("\u641C\u7D22\u540D\u79F0\u3001\u63CF\u8FF0\u6216 ID\uFF08\u6309 / \u805A\u7126\uFF09")}),Fo(),Ko.update({value:ft,options:$o()}),rn?.setAttribute("aria-label",s("\u72B6\u6001\u7B5B\u9009")),jo.update({value:vt,options:Vo()}),sn?.setAttribute("aria-label",s("\u6392\u5E8F\u65B9\u5F0F")),ai.textContent=s("\u7BA1\u7406 ~/.config/opencode/skills\u3002\u5173\u95ED\u4F1A\u628A\u6280\u80FD\u5165\u53E3\u6539\u540D\u4E3A .disabled\uFF1BOpenCode \u4E0D\u518D\u52A0\u8F7D\uFF0C\u6A21\u578B\u4E5F\u770B\u4E0D\u5230\u3002"),ci.textContent=s("\u53EA\u663E\u793A\u8FD9\u4E2A\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u6280\u80FD\u3002\u505C\u7528\u6216\u5378\u8F7D\u524D\u5148\u5168\u90E8\u542F\u7528\uFF1B\u6280\u80FD\u66F4\u65B0\u540E\u91CD\u65B0\u626B\u63CF\u3002"),an?.setAttribute("aria-label",s("\u5206\u7EC4\u7B5B\u9009")),we.textContent=s(O?"\u5173\u95ED\u7F16\u8F91":"\u7F16\u8F91\u5206\u7EC4"),we.setAttribute("aria-pressed",O?"true":"false"),k()};me.onLateGenerateResult(e=>{_i(e)});me.onReady(e=>{oo(e,document.documentElement);let t=et.setLocale(e.locale);if(ko(et),document.title=s("\u6280\u80FD\u5F00\u5173"),Ls){if(!t)return;M=null,ae=null,Ks(),Uo(!0),dn(!0);return}Ls=!0,t&&Ks(),Uo(!0),dn(!0)});document.title=s("\u6280\u80FD\u5F00\u5173");k();})();
