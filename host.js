(()=>{const $h='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',Qh='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',Jh='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',Ps=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",Cs=new URLSearchParams(location.search),g={},Zh=typeof document<"u"?String(document.title||"").trim():"";let nd=null,xl=null;const Us=new Map,e1=e=>{const r=(xl?xl.get(e):null)??Cs.get(e);if(r==null&&e.startsWith("INVAR_")){const n="MBUI_"+e.slice(6);return(xl?xl.get(n):null)??Cs.get(n)??""}return r??""};g.env=e=>{const t=typeof location<"u"?location.search:"";t!==nd&&(nd=t,xl=t?new URLSearchParams(t):null,Us.clear());const r=String(e);if(Us.has(r))return Us.get(r);const n=e1(r);return Us.set(r,n),n};let we=null,Ef=0;const vl=13,La=20,bl=21,_r=22,Tf=_r+1,Fa=_r+2,Rf=[0,2,7,11,La],wl=[];Rf.forEach((e,t)=>{wl[e]=Fa+1+t});const bn=Fa+1+Rf.length,Xr=8,gr=32,io=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function Af(){return Array.from({length:gr},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let Z,a,wn,Wr,Mf,vt=new Array(bn).fill(null),Pa,yl,qn,El,Tl,Rl,Al,bt=0,rt=null,Xn=new Array(Xr+1).fill(null),Wn,Ns,Kr,oo=0,lo,Ml=null,Vt,ye,$e,or,Yt=1,kt=[[0,0]],kf=256,so=null,co=null,fo=!1,Hr=null,Vr=null,Yr=new Array(Xr+1).fill(null),lr=null,sr=null,xr=0,_i=!1,Kn=0,Ca=!1,Ee=null,Te=null,St=0,Hn=!1,vr=null,cr=0,Nt=0,gi=0,Vn=!1,jt=!1,xi=!1,Is=0,Sf=null,Bs=!1;const kl=new Set;let ne="pending",Se=null,wt=0,mt=!1,Sl=!1,Df=!1,ad=!1,Pe=null,qe=null,Lf=0,Os=0,fr=null,id=0,Dt=0;const t1=64*1024*1024;let $t=null,Ua=null,jr=new Map,Ff=!1,zs=null,Pf=!1;g.ready=new Promise(e=>{zs=e});function r1(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),i=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(i.test(t)||i.test(r)||i.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function n1(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function od(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function Cf(){return String(g.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function Uf(){const e=Cf();return e&&e!=="auto"?null:r1()?"wgpu-mobile-fallback":n1()?"wgpu-safari-fallback":null}function Gs(){const e=Cf();return!e||e==="auto"?"webgpu":e}function qs(){return Gs()==="webgpu"&&!Uf()&&!mt}function nt(){return ne==="webgpu"&&!!(Pe&&!Pe.lost&&Pe.device)}function Na(e,t=null){if(ne=e,Se=t,!Pf&&(Pf=!0,zs)){const r=zs;zs=null,r({backend:ne,fallbackReason:Se})}}function Ia(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let $r=-1,Ba=0,yt=[],Oa=[],Ce,Nf=!1,If=!1,Et=new Array(bn).fill(null),br=0,wr=0,yn=1;const Qr=()=>br||Z.width,Jr=()=>wr||Z.height,En=()=>yn||de;let Bf={},It=0,Tt=0,de=1,Dl=0,Ll=0,Yn=!1,De=typeof document<"u"?document:null,vi=window;const at=16,ae=new Array(at).fill(null);let te=0,jn=0,uo=!0,Qt=null;const F=64,ld=1024;let s=new Float32Array(F*4096),$n=!1,Tn=0;window.__logs=[];const sd=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,Xs=Cs.get("shot_at"),it=Xs===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(Xs)?Number(Xs):-2;let Fl=0,za=0,mo=!1,Ws=-1;function Of(e){if($n=!1,Tn=0,typeof e=="number"&&e>=0){if(Ws>=0){const r=e-Ws;r>=3&&r<=25&&(po=po*.8+r*.2)}Ws=e}else Ws=-1;Xf(),mo=!0,Ff=!1,ih();const t=it>=0?Fl:performance.now();if(zf.at=-1,Ga=t,we.frame(It,Math.max(1,Tt-gf()),de,t),Ga=-1,mo=!1,!V){if(it===-2){za++;const r="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(Xs);window.__shot={frame:za,t,fail:r},g.log("SHOT FAIL: "+r);return}if(it<0){za++;return}if(!Ff&&(za++,!(wd>0))){if(t>=it){window.__shot={frame:za,t},g.log(`SHOT ${za} ${t}`);return}Fl=za*(1e3/60),g.requestFrame()}}}let bi=!1,V=!1;g.stop=()=>{V=!0,Tr=null;for(const e of ae)e&&(e.blPyCache=null);Qo.clear(),fn=new Float32Array(0),Pn=null,typeof ml=="function"&&ml(),S1(),typeof bc=="function"&&bc(!1);for(const e of Ae.values())e.kind===1&&bs(e);typeof pf=="function"&&pf(),Pf||Na("none","stopped"),Tn&&cancelAnimationFrame(Tn),$n=!1,Tn=0;for(let e=1;e<at;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof g.micStop=="function"&&g.micStop(),i1(),typeof xh=="function"&&xh(),typeof yh=="function"&&yh(),it>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Ga>=0?Ga:Fl;window.__shot={frame:za,t,fail:e},g.log("SHOT FAIL: "+e)}},g.stopped=()=>V,g.requestFrame=()=>{V||!we||!bi||window.__done!==void 0||window.__shot!==void 0||($n||($n=!0,Tn=requestAnimationFrame(Of)),jn&&kx())};function cd(){!$n||!Tn||it>=0||te!==0||(cancelAnimationFrame(Tn),Of())}g.framesPaced=e=>{it>=0||!(e>0)||1e3/e<=po*1.5?g.requestFrame():g.wakeAfter(Math.max(1,1e3/e-.5*po))};const zf={at:-1};let Ga=-1,po=1e3/60,wi=-1;g.wakeAfter=e=>{if(V||it>=0)return;const t=te,r=t===0?null:ae[t],n=r?r.wake:zf,i=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:requestAnimationFrame,o=(Ga>=0?Ga:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=f=>{if(V){n.at=-1,wi=-1;return}if(wi>=0&&f-wi>0&&f-wi<100&&(po=f-wi),wi=f,n.at===o){if(performance.now()<o-.5){i(l);return}n.at=-1,wi=-1,!(V||!we||!bi||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&Xh(r):$n||($n=!0,Of()))}},c=Math.max(0,o-performance.now()-2*po);setTimeout(()=>{V||i(l)},c)},g.now=()=>it>=0?Fl:performance.now(),g.ownClock=()=>it>=0,g.wallMs=()=>it>=0?179e10+Fl:Date.now(),g.utcOffsetMin=e=>it>=0?0:-new Date(e).getTimezoneOffset();const a1=3,Ks=16*1024*1024,Jt=new Map,Qn=new Map;let fd=1,ud=1;g.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=fd++,i=document.createElement("input");i.type="file",i.multiple=t!==3,t===1&&(i.accept="image/*,video/*"),t===3&&(i.accept="image/*",i.capture="environment"),t===4&&(i.webkitdirectory=!0,i.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};Jt.set(n,o);const l=(c,f=[])=>{if(o.cancelled||Jt.get(n)!==o){for(const u of f)Qn.delete(u);return}o.state===0&&(o.files=c,o.heldIds=f,o.state=1,dd(n,o),g.requestFrame())};return i.addEventListener("cancel",()=>l([])),i.addEventListener("change",async()=>{const c=[],f=[];for(const u of i.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>Ks){const m=ud++;Qn.set(m,u),f.push(m),c.push({name:d,bytes:new Uint8Array(0),info:`${m}	${u.size}	`})}else try{c.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(c,f)}),i.click(),n},g.pickState=e=>{const t=Jt.get(e);return t?(t.drop&&s1(e,t),t.state):-1},g.pickCount=e=>Jt.get(e)?.files.length||0,g.pickName=(e,t)=>Jt.get(e)?.files[t]?.name||"",g.pickBytes=(e,t)=>Jt.get(e)?.files[t]?.bytes||new Uint8Array(0),g.pickInfo=(e,t)=>{const r=Jt.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},g.pickEnd=e=>{const t=Jt.get(e);if(t){if(t.cancelled=!0,t.drop=null,ho.delete(e),!t.taken)for(const r of t.heldIds)Qn.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}Jt.delete(e)};function dd(e,t){ge&&queueMicrotask(()=>{V||!ge||t.cancelled||Jt.get(e)!==t||ge(a1,e,1)})}function i1(){for(const e of Jt.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);Jt.clear(),Qn.clear(),ho.clear(),Pl=Ks}g.heldFile=e=>{const t=Qn.get(e);return Qn.delete(e),t||null},g.pickRelease=e=>{Qn.delete(e)};const md=50,pd=256*1024*1024,o1=32;let Pl=Ks;g.setDropInlineLimit=e=>{const t=Number(e);Pl=!Number.isFinite(t)||t<0?Ks:Math.min(Math.floor(t),pd)},g.dropInlineLimit=()=>Pl;const ho=new Set,l1=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=md)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let c=null;try{c=typeof o.getAsFile=="function"?o.getAsFile():null}catch{c=null}c&&t.push(c)}return t}for(const o of Array.from(e.files||[])){if(t.length>=md)break;o&&t.push(o)}return t};g.dropFiles=e=>{if(V)return 0;const t=l1(e);if(t.length===0)return 0;for(;ho.size>=o1;)g.pickEnd(ho.values().next().value);const r=fd++;return Jt.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),ho.add(r),r};const s1=async(e,t)=>{const r=t.list=t.drop;t.drop=null,ho.delete(e);const n=t.reading=[],i=t.heldIds;let o=0;const l=(c,f)=>{const u=ud++;Qn.set(u,c),i.push(u),n.push({name:f,bytes:new Uint8Array(0),info:`${u}	${c.size}	`})};for(let c=0;c<r.length&&!(t.cancelled||V);c++){const f=r[c];r[c]=null;const u=String(f.name||""),d=Number(f.size)||0;if(Pl===0||d>Pl||o+d>pd){l(f,u);continue}try{const m=new Uint8Array(await f.arrayBuffer());if(t.cancelled||V)break;o+=m.length,n.push({name:u,bytes:m,info:`0	${m.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||V||Jt.get(e)!==t){for(const c of i)Qn.delete(c);return}t.files=n,t.state=1,dd(e,t),g.requestFrame()},_o=new Map,Cl=[],c1=6e4;let f1=1;const hd=e=>{for(let t=Cl.length-1;t>=0;t--)if(!(!e&&performance.now()-Cl[t].at<c1)){try{URL.revokeObjectURL(Cl[t].url)}catch{}Cl.splice(t,1)}};window.addEventListener("pagehide",()=>hd(!0));const u1=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";g.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=f1++;return _o.set(n,{name:u1(e),mime:String(t||""),way:r,parts:[],state:0}),n},g.keepAppend=(e,t)=>{const r=_o.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],g.requestFrame(),0}},g.keepFinish=e=>{const t=_o.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,hd(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Cl.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){g.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],g.requestFrame()}},g.keepState=e=>{const t=_o.get(e);return t?t.state:3},g.keepWhere=e=>{const t=_o.get(e);return t&&t.state===1?t.name:""},g.keepEnd=e=>{_o.delete(e)},g.setAppState=e=>{let t=-1,r="";const n=()=>{if(V)return;const i=g.windowsNow?g.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=g.windowsSaid?g.windowsSaid():"";i===t&&o===r||(t=i,r=o,e(i),g.requestFrame())};g.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const Hs=new Map;let Gf="",Ul=-1;g.pushToken="",g.pushService="",g.noticeTapped=e=>{Gf=String(e),g.requestFrame()};const _d=()=>typeof Notification<"u",gd=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;g.noticeShow=(e,t,r,n,i,o)=>{if(!_d()||Notification.permission!=="granted"){g.log(gd(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),g.noticeTapped(i)},t&&(Hs.get(t)?.close(),Hs.set(t,l))}catch{g.log(gd(t,r,n))}},g.noticeCancel=e=>{Hs.get(e)?.close(),Hs.delete(e)},g.noticeState=e=>{if(!_d())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Ul=-1,Notification.requestPermission().then(t=>{Ul=t==="granted"?1:0,g.requestFrame()},()=>{Ul=0,g.requestFrame()}),1);if(e===2){const t=Ul;return t!==-1&&(Ul=-1),t}return 0},g.noticeText=e=>{if(e===1)return g.pushToken;if(e===2)return g.pushToken?g.pushService:"";if(e!==0)return"";const t=Gf;return Gf="",t};const Bt=[];let qa=[],yi=null;const xd=typeof TextEncoder=="function"?new TextEncoder:null,Vs=e=>{if(!e)return 0;if(xd)return xd.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};g.post=(e,t,r)=>{if(V||!e)return;const n=Bt.length===0,i=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Bt.push([i,o,l,Vs(i)+Vs(o)+l.length]),n&&(ge?queueMicrotask(()=>{V||ge(m1,0,0)}):g.requestFrame())},g.postTake=()=>(Bt.length>0&&(qa=qa.concat(Bt.splice(0))),qa.length),g.postPeekBytes=()=>qa.length===0?-1:qa[0][3],g.postNext=()=>(yi=qa.shift()||null,yi?yi[0]:""),g.postJson=()=>yi?yi[1]:"",g.postBytes=()=>yi?yi[2]:new Uint8Array(0),g.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<Bt.length;n++)Bt[n][0]!==t&&(Bt[r++]=Bt[n]);Bt.length=r,qa=qa.filter(n=>n[0]!==t)},g.autoLaunch=()=>!1,g.setAutoLaunch=()=>!1,g.hotkeySet=()=>!1,g.hotkeyClear=()=>{};const Ke=1,vd=2,bd=6,d1=9,m1=11,p1=13,h1=18,Ys=19,_1=20,g1=21,qf=22,js=23,Nl=26,x1=25;let ge=null,wd=0,v1="";const Ei=new Set;g.setOutside=e=>(ge=e,!0),g.frameAwaiting=(e,t)=>{wd=e,v1=t};function Fe(e,t,r){if(!(V||!ge)){if(r!==0){const n=e+":"+t;if(Ei.has(n))return;Ei.add(n)}queueMicrotask(()=>{!V&&ge&&ge(e,t,r)})}}function Xf(){b1(),Bg()}function b1(){const e=vi.devicePixelRatio||1;let t=!1;if(e!==de&&(de=e,t=!0,pn(),uo=!0),!uo&&Qt)return;uo=!1;const r=Z.getBoundingClientRect();Dl=r.left,Ll=r.top,Yn=!0;const n=It!==r.width||Tt!==r.height;It=r.width,Tt=r.height;const i=Math.round(It*de),o=Math.round(Tt*de),l=Z.width!==i||Z.height!==o;l&&(Z.width=i,Z.height=o),ne==="webgpu"&&qe&&(t||n||l)&&(qe.cvOk=!1,qe.swapOk=!1,kr=!1),Kh&&te===0&&_f()}const yd=`#version 300 es
${Ed("","")}`;function Ed(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
  // (an instance's 16 vec4 a row of 16 texels of u_inst, 64 instances to a row: one attribute, well within WebGL2's 16)
  uniform highp sampler2D u_inst;
  uniform int u_base_inst;
  vec4 a_rect, a_p, a_color, a_c2, a_clip, a_pad, a_rc, a_rs, a_rot, a_rr, a_oclip, a_orc, a_ors, a_fade, a_fadex, a_rclip;
  uniform vec2 u_vp;
  uniform float u_scale;
  uniform vec2 u_origin;
  uniform vec4 u_gb;${e}
  flat out vec4 v_rot;
  flat out vec4 v_rect; flat out vec4 v_packed; flat out vec4 v_color; flat out vec4 v_c2; flat out vec4 v_clip; flat out vec4 v_pad;
  flat out vec4 v_rc; flat out vec4 v_rr; flat out vec4 v_oclip; flat out vec4 v_orc;
  // (both rounded rects' corners' smoothness, -1 to 1, a corner's two in one: 14 varyings, gl_FragCoord the 15th)
  flat out uvec4 v_rs_ors;
  flat out vec4 v_rclip;
  // how far each pixel is into its fades (scene.pion 52-59: from its left, top, right, foot; 1 and past: whole), worked
  // out where it is drawn at its corners and taken across it as it goes straight
  out vec4 v_ramp;
  void main() {
    int inst_i = u_base_inst + gl_InstanceID;
    ivec2 inst_at = ivec2((inst_i & 63) << 4, inst_i >> 6);
    a_rect = texelFetch(u_inst, inst_at, 0);
    a_p = texelFetch(u_inst, inst_at + ivec2(1, 0), 0);
    a_color = texelFetch(u_inst, inst_at + ivec2(2, 0), 0);
    a_c2 = texelFetch(u_inst, inst_at + ivec2(3, 0), 0);
    a_clip = texelFetch(u_inst, inst_at + ivec2(4, 0), 0);
    a_pad = texelFetch(u_inst, inst_at + ivec2(5, 0), 0);
    a_rc = texelFetch(u_inst, inst_at + ivec2(6, 0), 0);
    a_rs = texelFetch(u_inst, inst_at + ivec2(7, 0), 0);
    a_rot = texelFetch(u_inst, inst_at + ivec2(8, 0), 0);
    a_rr = texelFetch(u_inst, inst_at + ivec2(9, 0), 0);
    a_oclip = texelFetch(u_inst, inst_at + ivec2(10, 0), 0);
    a_orc = texelFetch(u_inst, inst_at + ivec2(11, 0), 0);
    a_ors = texelFetch(u_inst, inst_at + ivec2(12, 0), 0);
    a_fade = texelFetch(u_inst, inst_at + ivec2(13, 0), 0);
    a_fadex = texelFetch(u_inst, inst_at + ivec2(14, 0), 0);
    a_rclip = texelFetch(u_inst, inst_at + ivec2(15, 0), 0);
    int vid = int(a_quad.z + 0.5);
    vec2 corner = a_quad.xy;
    ${t?`#ifdef MB_VERTEX_KIND
    const int kind = MB_VERTEX_KIND;
    #else
    ${r}
    #endif`:r}
    bool merged_liquid = kind == 6 && a_pad.w > 0.0;
    bool tail_05 = (kind == 0 || kind == 5) && a_pad.w < -0.5 && a_pad.w > -2.5 && a_pad.y == 0.0 && a_pad.z == 0.0;
    float grow = kind == 2 ? a_p.w * 3.0 + 2.0 : (kind == 6 && a_pad.w <= 0.0) ? ((a_pad.w < -0.5) ? 9.0 : 2.0) : (tail_05 ? 9.0 : ((kind == 0 || kind == 4 || kind == 5 || kind == 8 || kind == 9 || kind == 16) ? 1.0 : 0.0));
    vec2 pos = a_rect.xy - grow + corner * (a_rect.zw + 2.0 * grow);
    if (merged_liquid) pos = mix(u_gb.xy, u_gb.zw, corner);
    // turned (scene.pion 32-35): drawn turned about its point; fragment recovers exact p/cp from gl_FragCoord
    vec2 at = pos;
    // Without rotation, carry the rounded pixel origin in the unused pivot. The stage boundary prevents FMA.
    vec4 vrot = vec4(0.0, 0.0, a_rect.xy * u_scale);
    float pw = 1.0;
    vec2 pq = vec2(0.0);
    if (kind == 17) {
      at = (vid == 0) ? a_rot.xy : ((vid == 1 || vid == 4) ? a_rot.zw : ((vid == 2 || vid == 3) ? a_rr.xy : a_rr.zw));
      pw = max((vid == 0) ? a_fade.x : ((vid == 1 || vid == 4) ? a_fade.y : ((vid == 2 || vid == 3) ? a_fade.z : a_fade.w)), 1e-4);
      float lpad = max(a_pad.y, 0.0);
      pq = vec2(-lpad, -lpad) + corner * (a_p.zw + 2.0 * lpad);
    } else if (a_rot.x != 0.0) {
      float c = cos(a_rot.x), s = sin(a_rot.x);
      vec2 d = pos - a_rot.yz;
      at = a_rot.yz + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
      float k = a_rot.w > 0.5 ? 2.0 : 1.0;
      vrot = vec4(c * k, s * k, a_rot.yz);
    }
    vec2 rel = at - u_origin;
    vec2 ndc = vec2(rel.x / u_vp.x * 2.0 - 1.0, 1.0 - rel.y / u_vp.y * 2.0);
    vec4 rc = a_rc;
    vec4 orc = a_orc;
    bool off_clip = false;
    if (a_rot.x == 0.0 && kind != 17 && !merged_liquid) {
      vec2 p0 = a_rect.xy - grow;
      vec2 p1 = a_rect.xy + a_rect.zw + grow;
      vec2 qlo = min(p0, p1);
      vec2 qhi = max(p0, p1);
      float ep = 1.0 / max(u_scale, 0.25) + 0.5;
      bool rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
      vec2 r_hi = max(a_rclip.zw, a_rclip.xy);
      if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
          qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
          qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
          (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
        off_clip = true;
      } else {
        if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
            qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
            qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
          vec4 lim = rc * mix(vec4(1.75), vec4(1.25), step(vec4(1.0), a_rs)) + 1.0;
          if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) rc.x = 0.0;
          if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) rc.y = 0.0;
          if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) rc.z = 0.0;
          if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) rc.w = 0.0;
        }
        if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
            max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
            qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
            qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
          vec4 olim = orc * mix(vec4(1.75), vec4(1.25), step(vec4(1.0), a_ors)) + 1.0;
          if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) orc.x = 0.0;
          if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) orc.y = 0.0;
          if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) orc.z = 0.0;
          if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) orc.w = 0.0;
        }
      }
    }
    gl_Position = off_clip ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(ndc * pw, 0.0, pw);
    v_rot = vrot;
    vec4 v_p = a_p;
    v_rect = a_rect; v_color = a_color; v_c2 = a_c2; v_clip = a_clip; v_pad = a_pad; v_rc = rc; v_rr = a_rr;${t}
    v_rclip = a_rclip;
    // (a glyph's or shape tile's p.x: how it is turned, for its texels taken whole where it is not;
    // for kind 1, preserve horizontal gradient flag a_p.x in v_p.w before overwriting v_p.x)
    if (kind == 1) v_p.w = a_p.x;
    if (kind == 1 || kind == 3 || kind == 7 || kind == 11) v_p.x = a_rot.x;
    if (kind == 4 && a_pad.z > 0.5) v_pad.x = a_rot.w;
    v_oclip = a_oclip; v_orc = orc;
    v_rs_ors = uvec4(packSnorm2x16(vec2(a_rs.x, a_ors.x)), packSnorm2x16(vec2(a_rs.y, a_ors.y)),
                     packSnorm2x16(vec2(a_rs.z, a_ors.z)), packSnorm2x16(vec2(a_rs.w, a_ors.w)));
    // Leave a varying slot for gl_FragCoord. Kinds are below 32, so adding the four
    // fade flags after the adaptive rewrite preserves even 6.25 exactly.
    float fade_mask = (a_fadex.y < 0.0 ? 1.0 : 0.0) + (a_fade.y < 0.0 ? 2.0 : 0.0)
                    + (a_fadex.w < 0.0 ? 4.0 : 0.0) + (a_fade.w < 0.0 ? 8.0 : 0.0);
    v_packed = v_p;
    v_packed.y += fade_mask * 32.0;
    if (kind == 17) {
      v_rr = a_fadex;
      v_ramp = vec4(pq, 0.0, 0.0);
    } else {
      vec2 cq = a_rot.w > 0.5 ? at : pos;
      v_ramp = vec4(a_fadex.y != 0.0 ? (cq.x - a_fadex.x) / abs(a_fadex.y) : 2.0, a_fade.y != 0.0 ? (cq.y - a_fade.x) / abs(a_fade.y) : 2.0,
        a_fadex.w != 0.0 ? (a_fadex.z - cq.x) / abs(a_fadex.w) : 2.0, a_fade.w != 0.0 ? (a_fade.z - cq.y) / abs(a_fade.w) : 2.0);
    }
  }`}const Td=`
  // corner.sl begin (scripts/chk corner-sl: not edited here)
  #define float2 vec2
  #define float4 vec4
  // smooth.pion's corners for the renderers; scripts/chk corner-sl makes corner_sl.h and web/host.js from it.
  //
  // How smooth a corner of radius r is where room is half its box's shorter side: 0 a circle's or a capsule's end, 1
  // superellipse(1.5) over r a quarter longer; between, as far as the room goes.
  float mb_smoothness(float r, float room) {
    return r <= 0.0 ? 0.0 : clamp((room - r) / (0.25 * r), 0.0, 1.0);
  }
  // How much of its curve a capsule's end has room for along a side of half ha.
  float mb_capsule_room(float ha, float rr) {
    return min((ha - rr) / (0.4 * rr), 1.0);
  }
  // A capsule's end as Apple draws one (smooth.pion capsule_ease): how much further in than the circle it lies, in r, u r
  // from the tip, k the share of the room the curve takes along the edge the box has (mb_capsule_room); an octic from the circle's height and
  // first three rates of change at 1 - 0.675 k to the edge's at 1 + 0.4 k, with k^2.5 t^4 (1 - t)^4: how much it bends
  // never jumps or turns at once.
  float mb_capsule_ease(float u, float k) {
    float u0 = 1.0 - 0.675 * k;
    float u1 = 1.0 + 0.4 * k;
    if (k <= 0.0 || u <= u0 || u >= u1) return 0.0;
    float h = u1 - u0;
    float t = (u - u0) / h;
    float t2 = t * t;
    float t3 = t2 * t;
    float t4 = t3 * t;
    float m = 1.0 - t;
    float m2 = m * m;
    float s = sqrt(u0 * (2.0 - u0));
    float v = 1.0 - u0;
    float s3 = s * s * s;
    float c0 = 1.0 - s;
    float c1 = -v / s * h;
    float c2 = h * h / s3;
    float c3 = -3.0 * v * h * h * h / (s3 * s * s);
    float w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
    float w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
    float w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
    float w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
    float eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
    float circ = u < 1.0 ? 1.0 - sqrt(u * (2.0 - u)) : 0.0;
    return eased - circ;
  }
  #ifndef MB_CORNER_SCALARS
  // The signed distance of p (from a box's middle) from that box, hs its half sides, its corners r (at most the shorter
  // half) s smooth: |x|^n + |y|^n = R^n about each corner's centre, n from 2 to 2^1.5 and R from r to 1.25 r as s goes
  // from 0 to 1. 0 on the curve; off it, the curve's value over how fast it grows there (along its normal, to first
  // order). At s = 0 a round corner's, as before. Only within band of the curve is it worked out (two powers a pixel):
  // the curve lies between the circle of R and that of R 2^(1/2 - 1/n) (under 1.107 R), and further than band inside
  // the one or outside the other the round distance has its sign and is as far, which is all a cover, an edge band
  // wide or a shadow that blurred says of it. (mb_sd_corner below: this and a capsule's end easing into its edges.)
  float mb_corner_shape(float2 p, float2 hs, float r, float s, float band) {
    float R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
    float2 q = abs(p) - hs + R;
    float2 m = max(q, 0.0);
    float l = length(m);
    if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) return l + min(max(q.x, q.y), 0.0) - R;
    float hi = max(m.x, m.y);
    float t = min(m.x, m.y) / hi;
    if (s >= 1.0) {
      // wholly smooth (nearly every corner): the two factors below as polynomials in t, no power (smooth.pion
      // smooth_a, smooth_b: within 2e-5 of them, a hundredth of a pixel over a radius of 200)
      float A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
      float B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
      return hi * A - R * B;
    }
    float n = 2.0 + 0.8284271247461903 * s;
    float tn1 = pow(t, n - 1.0);
    float tn = tn1 * t;
    float u = pow(1.0 + tn, 1.0 / n);
    return (hi * u - R) * (1.0 + tn) / (u * sqrt(1.0 + tn1 * tn1));
  }
  // How much further out than the round corner's (rr) a point is once the corner eases into one of its box's edges:
  // along the point's coordinate that way and ha that half side, across and hc the other's (from the box's middle,
  // positive); as far as the corner has no room across, moved along the round corner's normal
  // (smooth.pion capsule_tail).
  float mb_capsule_tail(float along, float across, float ha, float hc, float rr) {
    float k = mb_capsule_room(ha, rr);
    float tight = 1.0 - mb_smoothness(rr, hc);
    if (k <= 0.0 || tight <= 0.0) return 0.0;
    float e = mb_capsule_ease((ha - along) / rr, k);
    if (e == 0.0) return 0.0;
    float qa = along - ha + rr;
    float qc = across - hc + rr;
    float ma = max(qa, 0.0);
    float mc = max(qc, 0.0);
    float l = sqrt(ma * ma + mc * mc);
    float n = l > 0.0 ? mc / l : (qc >= qa ? 1.0 : 0.0);
    return tight * e * rr * n;
  }
  // The signed distance of p (from a box's middle) from that box (mb_corner_shape's), a capsule's end easing into its
  // long edges.
  float mb_sd_corner(float2 p, float2 hs, float r, float s, float band) {
    if (s < 0.0) return mb_corner_shape(p, hs, r, 0.0, band);
    float d = mb_corner_shape(p, hs, r, s, band);
    float rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
    if (s >= 1.0 || rr <= 0.0) return d;
    float2 a = abs(p);
    return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
  }
  // Which of a box's corners' radii r (top left, top right, bottom right, bottom left: scene.pion 36-39) p (from its
  // middle) is drawn by: the one of its quarter's corner.
  float mb_corner_of(float2 p, float4 r) {
    return p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z);
  }
  // The signed distance of p from a clip (scene.pion 16-19 and 24-31, or its outer's 40-51): c its rect (x0 y0 x1 y1), r
  // its corners (top left, then clockwise; 0 square), s how smooth each is. A corner is the curve of the box whose corner
  // it is, where that box has it (its radius as that box drew it): drawn there whatever the clip's own size, so a band a
  // few points high sharing a frame's corner is cut by the frame's very curve, not by one flattened to its half height.
  // Each corner against its own corner point; the rect's edges straight.
  float mb_clip_corner(float2 p, float2 k, float2 inward, float2 hs, float r, float s, float band) {
    float R = r * (1.0 + 0.25 * max(s, 0.0));
    float2 hv = max(hs, float2(R, R));
    return mb_sd_corner(max(hv - (p - k) * inward, float2(0.0, 0.0)), hv, r, s, band);
  }
  float mb_sd_clip(float2 p, float4 c, float4 r, float4 s, float band) {
    float2 hs = max((c.zw - c.xy) * 0.5, float2(0.0, 0.0));
    float2 q = abs(p - (c.xy + hs)) - hs;
    float d = length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
    float2 tl = p - c.xy;
    float2 br = c.zw - p;
    if (r.x > 0.0) {
      float lx = r.x * (s.x < 0.0 ? 1.0 : (s.x >= 1.0 ? 1.25 : 1.75));
      if (tl.x < lx && tl.y < lx) d = max(d, mb_clip_corner(p, c.xy, float2(1.0, 1.0), hs, r.x, s.x, band));
    }
    if (r.y > 0.0) {
      float ly = r.y * (s.y < 0.0 ? 1.0 : (s.y >= 1.0 ? 1.25 : 1.75));
      if (br.x < ly && tl.y < ly) d = max(d, mb_clip_corner(p, c.zy, float2(-1.0, 1.0), hs, r.y, s.y, band));
    }
    if (r.z > 0.0) {
      float lz = r.z * (s.z < 0.0 ? 1.0 : (s.z >= 1.0 ? 1.25 : 1.75));
      if (br.x < lz && br.y < lz) d = max(d, mb_clip_corner(p, c.zw, float2(-1.0, -1.0), hs, r.z, s.z, band));
    }
    if (r.w > 0.0) {
      float lw = r.w * (s.w < 0.0 ? 1.0 : (s.w >= 1.0 ? 1.25 : 1.75));
      if (tl.x < lw && br.y < lw) d = max(d, mb_clip_corner(p, c.xw, float2(1.0, -1.0), hs, r.w, s.w, band));
    }
    return d;
  }
  // A box's own corners: r at most its shorter half, as smooth as its size has room for (band: mb_sd_corner's).
  // Negative r encodes a circular-arc corner of radius -r (View::circular_corners).
  float mb_sd_box(float2 p, float2 hs, float r, float band) {
    float room = min(hs.x, hs.y);
    if (r < 0.0) return mb_sd_corner(p, hs, min(-r, room), -1.0, band);
    float rr = min(r, room);
    return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
  }
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 2)
  // A shadow as Core Animation draws one (CALayer shadowRadius: a Gaussian blur of the shape, sigma its radius): the box
  // of half sides hs about p, its corners r, blurred by sigma; how much of it covers p, 0 \u2026 1. The blur across worked
  // out whole (erf); along, four samples of the Gaussian over where it is not nothing (Evan Wallace's rounded box shadow).
  float mb_erf(float x) {
    float s = sign(x);
    float a = abs(x);
    float t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
    t = t * t;
    return s - s / (t * t);
  }
  float mb_shadow_row(float x, float y, float sigma, float r, float2 hs) {
    float delta = min(hs.y - r - abs(y), 0.0);
    float curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
    float k = 0.7071067811865476 / sigma;
    return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
  }
  float mb_shadow(float2 p, float2 hs, float r, float sigma) {
    float rr = min(abs(r), min(hs.x, hs.y));
    float lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
    float hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
    float st = (hi - lo) / 4.0;
    float y = lo + st * 0.5;
    float v = 0.0;
    for (int i = 0; i < 4; i++) {
      float g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
      v += mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
      y += st;
    }
    return v;
  }
  #endif
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 18)
  // A convex quad or triangle (kind 18, packages/ui/src/shape.pion): vertices v0..v3 in clockwise order (Y-down),
  // local to the instance's rect; mask bits 0..3 enable analytic AA on exterior edges while interior shared
  // triangulation diagonals clip hard (d <= 0) with zero seam. On the interior side (d <= 0) analytic AA uses
  // distance to the edge segment [a, b] so an obtuse sliver triangle's exterior edge cannot fade pixels past its
  // endpoints, while the exterior side (d > 0) keeps perpendicular line distance so adjacent obtuse exterior edges
  // do not clip each other's outer AA fringe.
  float mb_quad_edge(float2 lp, float2 a, float2 b, int aa, float scale) {
    float2 e = b - a;
    float len = length(e);
    if (len < 1e-6) return 1.0;
    float2 p = lp - a;
    float d = dot(p, float2(e.y, -e.x)) / len;
    if (aa == 0) return d <= 0.0 ? 1.0 : 0.0;
    if (d <= 0.0) {
      float s = dot(p, e) / len;
      float dist = s < 0.0 ? length(p) : (s > len ? length(lp - b) : -d);
      return clamp(0.5 + dist * scale, 0.0, 1.0);
    }
    return clamp(0.5 - d * scale, 0.0, 1.0);
  }
  float mb_quad_cover(float2 lp, float2 v0, float2 v1, float2 v2, float2 v3, int mask, float scale) {
    float c = mb_quad_edge(lp, v0, v1, mask & 1, scale);
    c = min(c, mb_quad_edge(lp, v1, v2, mask & 2, scale));
    c = min(c, mb_quad_edge(lp, v2, v3, mask & 4, scale));
    c = min(c, mb_quad_edge(lp, v3, v0, mask & 8, scale));
    return c;
  }
  #endif
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 1 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 6 || ONE_KIND == 11 || ONE_KIND == 13 || ONE_KIND == 16 || ONE_KIND == 20 || ONE_KIND == 21)
  // How far to move a smooth ground (glass's frost) at the pixel px (in pixels) before it is written to 8 bits a
  // channel, in steps of 1/255: Skia's ordered dither (GrDitherEffect, an 8x8 Bayer matrix by the pixel's place), never
  // half a step either way. Without it a slope of a few steps across a wide frost is written as flat bands, an edge where
  // each step is (contour lines); with it each pixel is the step above or below as often as the slope is near it, and
  // a value already on a step stays it.
  float mb_dither(float2 px) {
    int x = int(floor(px.x)) & 7;
    int y = (int(floor(px.y)) & 7) ^ x;
    int m = ((y & 1) << 5) | ((x & 1) << 4) | ((y & 2) << 2) | ((x & 2) << 1) | ((y & 4) >> 1) | ((x & 4) >> 2);
    return float(m) / 64.0 - 63.0 / 128.0;
  }
  #endif
  #endif
  // corner.sl end
  `,w1=`
  // A contained blur extends the picture at its actual curved boundary, rather than cropping all four straight edges
  // to a corner's inset. Points already in the picture stay where they are. Near a curve, keep a little inside its
  // antialiased edge so the bilinear sample itself cannot bring in the background outside the clip.
  #ifndef MB_CONTAINED_LOOP
  #define MB_CONTAINED_LOOP
  #endif
  float mb_max4(float4 v) { return max(max(v.x, v.y), max(v.z, v.w)); }
  float mb_contained_rect_dist(float2 p, float4 c) {
    float2 hs = (c.zw - c.xy) * 0.5;
    float2 q = abs(p - c.xy - hs) - hs;
    return length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  }
  // The same clip as mb_sd_clip, traversed so a runtime shader compiler need only compile one corner's calculation.
  float mb_contained_clip_dist(float2 p, float4 c, float4 r, float4 s) {
    float2 hs = max((c.zw - c.xy) * 0.5, float2(0.0, 0.0));
    float2 q = abs(p - (c.xy + hs)) - hs;
    float d = length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
    MB_CONTAINED_LOOP for (int i = 0; i < 4; i++) {
      if (r[i] > 0.0) {
        float2 inward = float2(i == 0 || i == 3 ? 1.0 : -1.0, i < 2 ? 1.0 : -1.0);
        float2 corner = float2(inward.x > 0.0 ? c.x : c.z, inward.y > 0.0 ? c.y : c.w);
        d = max(d, mb_clip_corner(p, corner, inward, hs, r[i], s[i], 1e9));
      }
    }
    return d;
  }
  float mb_contained_dist(float2 p, float4 box, float4 rr, float4 clip, float4 rc, float4 rs,
                          float4 outer, float4 orc, float4 ors) {
    float2 hs = (box.zw - box.xy) * 0.5;
    float2 q = p - box.xy - hs;
    float d = max(mb_sd_box(q, hs, mb_corner_of(q, rr), 1e9), mb_contained_clip_dist(p, clip, rc, rs));
    if (mb_max4(orc) > 0.0) d = max(d, mb_contained_clip_dist(p, outer, orc, ors));
    return d;
  }
  // Skip the distance and search entirely along the straight parts of the edges and in the middle of the picture.
  bool mb_contained_corner(float2 p, float4 c, float4 r, float pad) {
    // A capsule's easing can reach two radii along its long edge.
    float4 ar = abs(r);
    float4 R = ar * 2.5 + float4(pad, pad, pad, pad);
    return (ar.x > 0.0 && p.x < c.x + R.x && p.y < c.y + R.x) ||
           (ar.y > 0.0 && p.x > c.z - R.y && p.y < c.y + R.y) ||
           (ar.z > 0.0 && p.x > c.z - R.z && p.y > c.w - R.z) ||
           (ar.w > 0.0 && p.x < c.x + R.w && p.y > c.w - R.w);
  }
  float2 mb_contained_point(float2 p, float4 box, float4 rr, float4 clip, float4 rc, float4 rs,
                            float4 outer, float4 orc, float4 ors, float pixel) {
    float pad = 1.5 * pixel;
    if (!mb_contained_corner(p, box, rr, pad) && !mb_contained_corner(p, clip, rc, pad) &&
        !mb_contained_corner(p, outer, orc, pad)) return p;
    float2 lo = max(box.xy, clip.xy), hi = min(box.zw, clip.zw);
    if (mb_max4(orc) > 0.0) { lo = max(lo, outer.xy); hi = min(hi, outer.zw); }
    float2 inside = (lo + hi) * 0.5;
    float2 outside = p;
    float id = 0.0, inset = 0.0;
    // One distance evaluation in the shader: check p, find an interior point, then bisect towards the edge twelve times.
    // A clip can leave only a corner of the box visible, so try each shape's centre clamped to the intersection too.
    MB_CONTAINED_LOOP for (int i = 0; i < 17; i++) {
      float2 probe = p;
      if (i == 1) probe = (lo + hi) * 0.5;
      else if (i == 2) probe = clamp((clip.xy + clip.zw) * 0.5, lo, hi);
      else if (i == 3) probe = clamp((box.xy + box.zw) * 0.5, lo, hi);
      else if (i == 4) probe = mb_max4(orc) > 0.0 ? clamp((outer.xy + outer.zw) * 0.5, lo, hi) : inside;
      else if (i > 4) probe = (outside + inside) * 0.5;
      float d = mb_contained_dist(probe, box, rr, clip, rc, rs, outer, orc, ors);
      if (i == 0) {
        if (d <= -pad) return p;
        // Near a straight edge, the original pixel is already picture even in the antialiasing band.
        float straight = max(mb_contained_rect_dist(p, box), mb_contained_rect_dist(p, clip));
        if (mb_max4(orc) > 0.0) straight = max(straight, mb_contained_rect_dist(p, outer));
        if (d <= straight + 0.001 * pixel) return p;
      } else if (i <= 4) {
        if (i == 1 || d < id) { inside = probe; id = d; }
        if (i == 4) {
          if (id >= 0.0) return p;
          inset = min(pad, -id * 0.5);
        }
      } else if (d > -inset) outside = probe;
      else inside = probe;
    }
    return inside;
  }
  `,Rd=`
  float mb_srgb_to_lin(float c) {
    return c <= 0.04045 ? (c / 12.92) : pow(max((c + 0.055) / 1.055, 0.0), 2.4);
  }
  float mb_wcag_luma(vec3 c) {
    return 0.2126 * mb_srgb_to_lin(c.r) + 0.7152 * mb_srgb_to_lin(c.g) + 0.0722 * mb_srgb_to_lin(c.b);
  }
  // (the trimmed mean of what is behind box c \xB1 h, and the least and most of it, each but the one most apart)
  vec3 mb_backdrop_wcag_range(vec2 c, vec2 h) {
    float sum = 0.0;
    float mx1 = -1.0, mx2 = -1.0;
    float mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        float y = mb_wcag_luma(backdrop(vec2(px, py)));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    return vec3((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
  }
  float mb_backdrop_wcag_luma_rect(vec2 c, vec2 h) {
    return mb_backdrop_wcag_range(c, h).x;
  }
  float mb_lin_to_srgb(float y) {
    y = clamp(y, 0.0, 1.0);
    return y <= 0.0031308 ? (12.92 * y) : (1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055);
  }
  vec2 mb_bare_half(float v) {
    float w = floor(v / 4096.0);
    return vec2(w, v - w * 4096.0);
  }
  vec3 mb_bare_ink_for(vec3 rgb, float Lbg) {
    float ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
    if (ch > 0.08) return rgb;
    float origL = luma(rgb);
    float origY = mb_wcag_luma(rgb);
    float target = 4.65;
    float out_c;
    if (Lbg >= 0.1792) {
      float pref = origL < 0.5 ? origL : clamp(1.0 - origL, 0.02, 0.45);
      float y_pref = origL < 0.5 ? origY : mb_srgb_to_lin(pref);
      float y_max = max(0.0, (Lbg + 0.05) / target - 0.05);
      if (origL < 0.5 && origY <= y_max) return rgb;
      out_c = mb_lin_to_srgb(min(y_pref, y_max));
    } else {
      float pref = origL >= 0.5 ? origL : clamp(1.06 - origL, 0.55, 0.98);
      float y_pref = origL >= 0.5 ? origY : mb_srgb_to_lin(pref);
      float y_min = min(1.0, target * (Lbg + 0.05) - 0.05);
      if (origL >= 0.5 && origY >= y_min) return rgb;
      out_c = mb_lin_to_srgb(max(y_pref, y_min));
    }
    return vec3(out_c);
  }
  // (the ink bare words of ink rgb take over r, what is behind them: one ink by the trimmed mean r.x)
  vec3 mb_bare_ink_pick(vec3 rgb, vec3 r) {
    return mb_bare_ink_for(rgb, r.x);
  }
`,y1=`
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform float u_through;
  uniform highp sampler2D u_ad;
  uniform vec4 u_ad_box[16];
  uniform int u_ad_n;
  uniform int u_ad_cur;
  uniform highp sampler2D u_veil;
  vec4 backdrop4(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0);
  }
  vec3 backdrop(vec2 p) {
    return backdrop4(p).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_backdrop_luma_rect(vec2 c, vec2 h, float hole_y) {
    float sum = 0.0;
    float mx1 = -1.0, mx2 = -1.0;
    float mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        vec4 smp = backdrop4(vec2(px, py));
        float a = (u_through > 0.5) ? clamp(smp.a, 0.0, 1.0) : 1.0;
        float y = mb_ink_luma(clamp(smp.rgb + vec3((1.0 - a) * hole_y), 0.0, 1.0));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    return (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
  }
  float mb_unpack16(vec2 rg) {
    float hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
    float lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
    return (hi * 256.0 + lo) / 65535.0;
  }
  vec4 ad_sample_ink(vec2 ac, vec2 self_c, float fallback_r, bool prefer_dark) {
    if (u_ad_n > 0) {
      int best = -1, best_score = -1;
      float best_d = 1e9;
      vec4 best_px = vec4(0.0);
      for (int i = 0; i < 16; i++) {
        if (i >= u_ad_n) break;
        vec4 box = u_ad_box[i];
        float d = length(ac - box.xy);
        if (d <= 2.0) {
          vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
          int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          bool slot_dark = (code >= 48 && code <= 95);
          bool in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
          bool in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
          bool in_cur = ((u_ad_cur & (1 << i)) != 0);
          int score = (in_strict ? 8 : (in_box ? 4 : 0)) + (in_cur ? 2 : 0) + (slot_dark == prefer_dark ? 1 : 0);
          if (score > best_score || (score == best_score && d < best_d)) {
            best = i; best_score = score; best_d = d; best_px = px;
          }
        }
      }
      if (best < 0) {
        best_score = -1;
        best_d = 1e9;
        for (int i = 0; i < 16; i++) {
          if (i >= u_ad_n) break;
          vec4 box = u_ad_box[i];
          vec2 diff = abs(ac - box.xy);
          if (diff.x <= box.z + 2.0 && diff.y <= box.w + 2.0) {
            float d = length(diff);
            vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
            int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
            bool slot_dark = (code >= 48 && code <= 95);
            bool in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
            bool in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
            bool in_cur = ((u_ad_cur & (1 << i)) != 0);
            int score = (in_strict ? 8 : (in_box ? 4 : 0)) + (in_cur ? 2 : 0) + (slot_dark == prefer_dark ? 1 : 0);
            if (score > best_score || (score == best_score && d < best_d)) {
              best = i; best_score = score; best_d = d; best_px = px;
            }
          }
        }
      }
      if (best >= 0) {
        return vec4(mb_unpack16(best_px.rg), best_px.a, best_px.b, 1.0);
      }
    }
    float bgL = mb_backdrop_luma_rect(ac, vec2(max(fallback_r, 1.0)), prefer_dark ? 0.0 : 1.0);
    float fbLatch = prefer_dark ? (64.0 / 255.0) : 0.0;
    return vec4(1.0 - smoothstep(0.06, 0.34, bgL), bgL, fbLatch, 0.0);
  }
  vec3 mb_adaptive_ink_at(vec3 rgb, vec2 ac, float fallback_r, vec4 rect) {
    float ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
    float origL = luma(rgb);
    if (ch > 0.08) return rgb;
    vec4 cap = ad_sample_ink(ac, rect.xy + rect.zw * 0.5, fallback_r, origL >= 0.5);
    float capsuleDarkT = cap.x;
    float capsuleBgL = cap.y;
    float capsuleLatch = cap.z;
    if (origL >= 0.5) {
      if (cap.w < 0.5) return rgb;
      int code = int(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
      if (code < 48 || code > 95) return rgb;
      float liftW = smoothstep(0.03, 0.08, capsuleBgL);
      return mix(rgb, max(rgb, vec3(0.95)), liftW);
    }
    int code = int(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
    if (code >= 160) {
      float inkT = smoothstep(0.0, 1.0, capsuleDarkT);
      float lightL = clamp(1.06 - origL, 0.68, 0.98);
      return mix(rgb, vec3(lightL), inkT);
    }
    if (origL > 0.16) {
      float darkT = smoothstep(0.0, 1.0, capsuleDarkT);
      return mix(rgb, min(rgb, vec3(0.20)), darkT);
    }
    return rgb;
  }
  ${Rd}
  vec3 mb_bare_adaptive_ink_at(vec3 rgb, vec2 ac, vec2 h) {
    return mb_bare_ink_pick(rgb, mb_backdrop_wcag_range(ac, max(h, vec2(1.0))));
  }
  // (bare words' ink, their box ac \xB1 h: between their ink on the light side of grey and on the dark side as their state
  // says (st.g, eased over time: VEIL_FS), or picked now where they have none)
  vec3 mb_bare_ink_held(vec3 rgb, vec2 ac, vec2 h, vec4 st) {
    if (st.a < 0.5) return mb_bare_adaptive_ink_at(rgb, ac, h);
    float bg = mb_backdrop_wcag_luma_rect(ac, max(h, vec2(1.0)));
    return mix(mb_bare_ink_for(rgb, min(bg, 0.1791)), mb_bare_ink_for(rgb, max(bg, 0.1792)), st.g);
  }
  // (the state of bare words whose slot the host put in p.z, as -(slot + 1); none: a = 0)
  vec4 mb_bare_state(float pz) {
    return pz < 0.0 ? texelFetch(u_veil, ivec2(int(-pz + 0.5) - 1, 0), 0) : vec4(0.0);
  }
  vec2 ad_sample(vec2 ac, float fallback_r, bool is_dark_glass, float tint_a) {
    if (u_ad_n > 0) {
      int best = -1;
      float best_d = 1e9;
      vec4 best_px = vec4(0.0);
      for (int i = 0; i < 16; i++) {
        if (i >= u_ad_n) break;
        float d = length(ac - u_ad_box[i].xy);
        if (d <= 2.0 && d < best_d) {
          vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
          int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          bool slot_dark = (code >= 48 && code <= 95);
          if (slot_dark != is_dark_glass) continue;
          best = i; best_d = d; best_px = px;
        }
      }
      if (best < 0) {
        best_d = 1e9;
        for (int i = 0; i < 16; i++) {
          if (i >= u_ad_n) break;
          vec2 diff = abs(ac - u_ad_box[i].xy);
          if (diff.x <= u_ad_box[i].z + 2.0 && diff.y <= u_ad_box[i].w + 2.0) {
            float d = length(diff);
            if (d < best_d) {
              vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
              int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
              bool slot_dark = (code >= 48 && code <= 95);
              if (slot_dark != is_dark_glass) continue;
              best = i; best_d = d; best_px = px;
            }
          }
        }
      }
      if (best >= 0) {
        return vec2(mb_unpack16(best_px.rg), 1.0);
      }
    }
    float bgL = mb_backdrop_luma_rect(ac, vec2(max(fallback_r, 1.0)), is_dark_glass ? 0.0 : 1.0);
    float baseDens = mix(0.404, tint_a, smoothstep(0.405, 0.46, tint_a));
    float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    if (is_dark_glass) return vec2(smoothstep(0.08, 0.42, bgL) * (1.0 - extra), 0.0);
    float c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
    float effBgL = c_eq * c_eq;
    return vec2((1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra), 0.0);
  }`,Ad=`#version 300 es
${Ed(y1,`
    if (vid == 2 || vid == 5) {
      if (kind == 7) {
        // inked by how light what is under its glass is, looked at round the glass's middle and locally
        // (bare, slot 23 below 0: one ink for the whole text, from its own box, held over time as its state says)
        v_color.rgb = a_pad.w < 0.0 ? mb_bare_ink_held(a_color.rgb, a_pad.yz, mb_bare_half(-a_pad.w), mb_bare_state(a_p.z))
                                    : mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
      } else if (kind == 10 || kind == 11 || kind == 18) {
        // (bare: inked by what is behind the line's or the shape's own middle (a shape's offset in p.zw), one ink for all of it)
        if (a_pad.w > 0.0) v_color.rgb = mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
        else if (a_pad.w < 0.0)
          v_color.rgb = mb_bare_adaptive_ink_at(a_color.rgb, a_rect.xy + a_rect.zw * 0.5 + ((kind == 11 || kind == 18) ? a_p.zw : vec2(0.0)),
                                                vec2(max(-a_pad.w * 0.5, 1.0)));
      } else if (kind == 0 && a_pad.w < 0.0 && !tail_05) {
        vec4 col = a_color;
        float ch = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
        vec4 cap = ad_sample_ink(a_pad.yz, a_rect.xy + a_rect.zw * 0.5, -a_pad.w * 0.5, false);
        int code = int(floor(clamp(cap.z, 0.0, 1.0) * 255.0 + 0.5));
        float darkT = (code >= 160) ? cap.x : 0.0;
        if (ch <= 0.08 && luma(col.rgb) < 0.5) {
          col.rgb = mix(col.rgb, vec3(1.0), darkT);
          col.a = mix(col.a, (col.a >= 0.75) ? col.a : min(col.a * 1.45, 0.28), darkT);
        } else if (ch > 0.08 && luma(col.rgb) < 0.35) {
          col.rgb = mix(col.rgb, min(col.rgb * 1.65 + vec3(0.28, 0.20, 0.18), vec3(1.0)), darkT);
          col.a = mix(col.a, (col.a >= 0.75) ? col.a : min(col.a * 1.45, 0.36), darkT);
        }
        v_color = col;
      } else if (kind == 6 && a_c2.z < -0.5) {
        if (smoothstep(0.105, 0.305, a_color.a) > 0.0) {
          bool is_dark_v = (luma(a_color.rgb) < 0.35);
          bool merged_v = (a_pad.w > 0.0);
          vec2 ac = merged_v ? ((u_gb.xy + u_gb.zw) * 0.5) : (a_rect.xy + a_rect.zw * 0.5);
          float ar = (merged_v ? max(min(u_gb.z - u_gb.x, u_gb.w - u_gb.y) * 0.5, 1.0) : max(min(a_rect.z, a_rect.w) * 0.5, 1.0)) * 0.5;
          vec2 ad = ad_sample(ac, ar, is_dark_v, a_color.a);
          v_pad.x = ad.x;
          v_p.y = 6.0 + ad.y * 0.25;
        }
      }
    }`)}`;function E1(e){return e===vl||e===La?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function T1(e){if(e===null)return yd;if(e===-1)return Ad;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+Ad.slice(t.length)}function Md(e){return e===0||e===7||e===11}function R1(e,t,r=!1){const n=`#version 300 es
`,i=t?Md(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+i+o+A1.slice(n.length)}const A1=`#version 300 es
  precision highp float;
  precision highp int;
  #ifndef ONE_KIND
  #define ONE_KIND -1
  #endif
  // Liquid glass compile-time specialization:
  //   ONE_KIND 6  : merged liquid group (sd_group, no single shape, no droplet, no bubble tail)
  //   ONE_KIND 20 : regular single liquid glass (col.a > 0.106, no bubble tail, no droplet, no clear branch)
  //   ONE_KIND 21 : clear / droplet single liquid glass (col.a <= 0.104, no bubble tail, no regular glass branches)
  //   ONE_KIND 13 : full single liquid glass (bubble-tail liquid glass & full single-shape parity)
  #if ONE_KIND < 0 || ONE_KIND == 6 || ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21
  #define MB_HAS_LIQUID 1
  #else
  #define MB_HAS_LIQUID 0
  #endif
  #if ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21
  #define MB_SINGLE_LIQUID 1
  #else
  #define MB_SINGLE_LIQUID 0
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 13 || ONE_KIND == 21
  #define MB_HAS_DROPLET 1
  #else
  #define MB_HAS_DROPLET 0
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 13
  #define MB_HAS_BUBBLE 1
  #else
  #define MB_HAS_BUBBLE 0
  #endif
  #if ONE_KIND != 21
  #define MB_HAS_REG_LIQUID 1
  #else
  #define MB_HAS_REG_LIQUID 0
  #endif
  #if ONE_KIND != 20
  #define MB_HAS_CLEAR_LIQUID 1
  #else
  #define MB_HAS_CLEAR_LIQUID 0
  #endif
  flat in vec4 v_rot;
  flat in vec4 v_rect; flat in vec4 v_packed; flat in vec4 v_color; flat in vec4 v_c2; flat in vec4 v_clip; flat in vec4 v_pad;
  flat in vec4 v_rc; flat in vec4 v_rr; flat in vec4 v_oclip; flat in vec4 v_orc;
  flat in uvec4 v_rs_ors;
  flat in vec4 v_rclip;
  in vec4 v_ramp;
  vec4 v_p;
  // (v_rs_ors taken apart: main)
  vec4 v_rs;
  vec4 v_ors;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
  uniform vec2 u_origin;
  // the glyphs' atlas: an array of pages 4096 square (a glyph on page p is p pages down: H.atlasPages)
  uniform highp sampler2DArray u_atlas;
  uniform sampler2D u_img;
  uniform int u_img_mips;
  // glass (packages/ui/src/glass.pion): the blurred copy under it and where a point is in it (uv = p * u_map.xy + u_map.zw, kept
  // in u_uvc), a liquid group's shapes and corners, how many
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  // a liquid group's bounds (as the vertex shader has them)
  uniform vec4 u_gb;
  uniform vec4 u_shape[8];
  uniform vec4 u_rad[8];
  uniform int u_n;
  uniform float u_through;
  uniform vec2 u_glight;
  uniform highp sampler2D u_ad;
  uniform vec4 u_ad_box[16];
  uniform int u_ad_n;
  out vec4 o;
  ${Td}
  #if ONE_KIND == 4
  float mb_cr(float x) {
    x = abs(x);
    if (x >= 2.0) return 0.0;
    if (x < 1.0) return (1.5 * x - 2.5) * x * x + 1.0;
    return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
  }
  void mb_cr5(float tc, float inv_sz, float s, out float u[5], out float w[5]) {
    float c = floor(tc), f = tc - c, is = 1.0 / s;
    float k0 = mb_cr((-3.0 - f) * is), k1 = mb_cr((-2.0 - f) * is);
    float k2 = mb_cr((-1.0 - f) * is), k3 = mb_cr(( 0.0 - f) * is);
    float k4 = mb_cr(( 1.0 - f) * is), k5 = mb_cr(( 2.0 - f) * is);
    float k6 = mb_cr(( 3.0 - f) * is), k7 = mb_cr(( 4.0 - f) * is);
    float wA = k0 + k1, wC = k3 + k4, wE = k6 + k7;
    float sum = wA + k2 + wC + k5 + wE;
    float norm = sum > 1e-6 ? 1.0 / sum : 1.0;
    u[0] = (c - 2.5 + (wA < -1e-6 ? k1 / wA : 0.0)) * inv_sz;
    u[1] = (c - 0.5) * inv_sz;
    u[2] = (c + 0.5 + (wC >  1e-6 ? k4 / wC : 0.0)) * inv_sz;
    u[3] = (c + 2.5) * inv_sz;
    u[4] = (c + 3.5 + (wE < -1e-6 ? k7 / wE : 0.0)) * inv_sz;
    w[0] = wA * norm; w[1] = k2 * norm; w[2] = wC * norm; w[3] = k5 * norm; w[4] = wE * norm;
  }
  vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
    vec2 sz = vec2(textureSize(u_img, 0));
    vec2 rate = vec2(length(dudx * sz), length(dudy * sz));
    if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005)
      return textureLod(u_img, uv, 0.0);
    if (max(rate.x, rate.y) <= 1.005) {
      vec2 pos = uv * sz - 0.5;
      vec2 tc = floor(pos), f = pos - tc;
      vec2 f2 = f * f, f3 = f2 * f;
      vec2 w0 = -0.5 * f3 + f2 - 0.5 * f;
      vec2 w1 =  1.5 * f3 - 2.5 * f2 + 1.0;
      vec2 w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
      vec2 w3 =  0.5 * f3 - 0.5 * f2;
      vec2 w12 = w1 + w2;
      vec2 t0 = (tc - 0.5) / sz;
      vec2 t12 = (tc + 0.5 + w2 / w12) / sz;
      vec2 t3 = (tc + 2.5) / sz;
      vec4 c =
        (textureLod(u_img, vec2(t0.x,  t0.y),  0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t0.y),  0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
        (textureLod(u_img, vec2(t0.x,  t12.y), 0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t12.y), 0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
        (textureLod(u_img, vec2(t0.x,  t3.y),  0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t3.y),  0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
      c.a = clamp(c.a, 0.0, 1.0);
      c.rgb = clamp(c.rgb, 0.0, c.a);
      return c;
    }
    float rmin = min(rate.x, rate.y);
    int mips = max(u_img_mips, 1);
    int L = (mips > 1 && rmin > 2.0) ? min(int(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1) : 0;
    vec2 msz = vec2(textureSize(u_img, L));
    vec2 s = vec2(length(dudx * msz), length(dudy * msz));
    if (max(s.x, s.y) > 2.05) return textureGrad(u_img, uv, dudx, dudy);
    float ux[5], wx[5], uy[5], wy[5];
    mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0), ux, wx);
    mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0), uy, wy);
    vec4 c = vec4(0.0);
    float lv = float(L);
    for (int j = 0; j < 5; j++) {
      vec4 row = vec4(0.0);
      for (int i = 0; i < 5; i++)
        row += textureLod(u_img, vec2(ux[i], uy[j]), lv) * wx[i];
      c += row * wy[j];
    }
    c.a = clamp(c.a, 0.0, 1.0);
    c.rgb = clamp(c.rgb, 0.0, c.a);
    return c;
  }
  #elif ONE_KIND < 0
  vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
    return textureGrad(u_img, uv, dudx, dudy);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 8 || MB_HAS_LIQUID
  float sd_rr(vec2 p, vec4 r, vec4 rad) {
    vec2 hs = r.zw * 0.5;
    return mb_sd_box(p - r.xy - hs, hs, mb_corner_of(p - r.xy - hs, rad), 1e9);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5
  // a notch cut into the top edge (scene.pion 21-23): a circle about the top's middle (pad.y below it, pad.z its
  // radius), met by the edge through fillets (pad.w): the rounded intersection with what is outside the circle
  float notch_cut(float d, vec2 p, vec4 r, vec4 pad) {
    if (pad.z <= 0.0) return d;
    float b = pad.z - length(p - vec2(r.x + r.z * 0.5, r.y + pad.y));
    float f = max(pad.w, 0.0);
    vec2 u = max(vec2(f + d, f + b), 0.0);
    return min(-f, max(d, b)) + length(u);
  }
  #endif
  #if MB_HAS_BUBBLE
  vec2 mb_cbez_dw(vec2 q, vec2 p0, vec2 p1, vec2 p2, vec2 p3, int n) {
    vec2 a = p0;
    float d2 = 1e20;
    float w = 0.0;
    float inv_n = 1.0 / float(n);
    for (int i = 1; i <= 12; i++) {
      if (i > n) break;
      float t = float(i) * inv_n;
      float m = 1.0 - t;
      float m2 = m * m, t2 = t * t;
      vec2 b = (m2 * m) * p0 + (3.0 * m2 * t) * p1 + (3.0 * m * t2) * p2 + (t2 * t) * p3;
      vec2 pa = q - a, ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
      vec2 diff = pa - ba * h;
      d2 = min(d2, dot(diff, diff));
      if ((a.y > q.y) != (b.y > q.y)) {
        if (q.x < a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y)) w = 1.0 - w;
      }
      a = b;
    }
    return vec2(d2, w);
  }
  float sd_bubble_shape(vec2 p, vec4 r, vec4 rad, float pad_w) {
    if (r.z <= 0.0 || r.w <= 0.0) return 1e6;
    if (pad_w > -0.5) {
      vec2 hs0 = r.zw * 0.5;
      return mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    }
    float tail_side = (pad_w > -1.5) ? 1.0 : -1.0;
    float w = r.z, h = r.w;
    vec2 lp = vec2(tail_side > 0.0 ? (p.x - r.x) : (r.x + w - p.x), p.y - r.y);
    float tl = tail_side > 0.0 ? rad.x : rad.y;
    float tr = tail_side > 0.0 ? rad.y : rad.x;
    float bl = tail_side > 0.0 ? rad.w : rad.z;
    vec2 hs = vec2(w * 0.5, h * 0.5);
    vec2 c = lp - hs;
    float r_quad = (c.x < 0.0 && c.y < 0.0) ? tl : ((c.x >= 0.0 && c.y < 0.0) ? tr : ((c.x < 0.0 && c.y >= 0.0) ? bl : 0.0));
    float d_smooth = mb_sd_box(c, hs, r_quad, 1e9);
    float ts = clamp(min(w, h) / 36.0, 0.55, 1.0);
    vec2 q = (lp - vec2(w, h)) / ts;
    if (q.x <= -18.0 && d_smooth > 0.0) return d_smooth;
    if (q.x <= -36.0 || q.y <= -30.0) return d_smooth;
    if (d_smooth <= 0.0 && max(-18.0 - q.x, -11.5 - q.y) * ts >= -d_smooth) return d_smooth;
    vec2 r0 = mb_cbez_dw(q, vec2(0.0, -11.5), vec2(0.0, -5.6), vec2(1.7, -2.2), vec2(4.45, -1.65), 12);
    vec2 r1 = mb_cbez_dw(q, vec2(4.45, -1.65), vec2(5.48, -1.48), vec2(5.45, -0.15), vec2(4.05, 0.0), 6);
    vec2 r2 = mb_cbez_dw(q, vec2(4.05, 0.0), vec2(0.8, 0.0), vec2(-4.2, -0.8), vec2(-7.5, -3.5), 10);
    vec2 r3 = mb_cbez_dw(q, vec2(-7.5, -3.5), vec2(-10.5, -1.2), vec2(-13.8, 0.0), vec2(-18.0, 0.0), 10);
    float ud_t = sqrt(min(min(r0.x, r1.x), min(r2.x, r3.x)));
    if (q.x > -18.0 && q.y > -11.5) {
      int wsum = int(r0.y + r1.y + r2.y + r3.y + 0.5);
      bool in_core = (wsum == 1 || wsum == 3);
      float d_tail = (in_core ? -ud_t : ud_t) * ts;
      return max(d_tail, max(-lp.y, -lp.x));
    }
    if (d_smooth <= 0.0) {
      return max(d_smooth, -ud_t * ts);
    }
    if (q.x > 0.0) {
      return min(d_smooth, ud_t * ts);
    }
    return d_smooth;
  }
  #endif
  #if MB_HAS_LIQUID
  #if MB_HAS_BUBBLE
  #define MB_SD_SINGLE(p, r, rad, pw) sd_bubble_shape(p, r, rad, pw)
  #else
  float mb_sd_single_rr(vec2 p, vec4 r, vec4 rad) {
    if (r.z <= 0.0 || r.w <= 0.0) return 1e6;
    return sd_rr(p, r, rad);
  }
  #define MB_SD_SINGLE(p, r, rad, pw) mb_sd_single_rr(p, r, rad)
  #endif
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 6
  float smin_k(float a, float b, float k) {
    if (k <= 0.0) return min(a, b);
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }
  float sd_group(vec2 p, float k) {
    float d = 1e9;
    for (int i = 0; i < 8; i++) {
      if (i >= u_n) break;
      d = smin_k(d, sd_rr(p, u_shape[i], u_rad[i]), k);
    }
    return d;
  }
  #endif
  #if MB_HAS_LIQUID
  // Integral of linear ramp from 0 to w (contourOffset = 0, width w in device px)
  float mb_contour_int(float t, float w) {
    float u = clamp(t, 0.0, w);
    return u - u * u / (2.0 * w);
  }
  float mb_bevel_F(float t, float w0, float L) {
    if (t <= w0) return t;
    return w0 + L * (1.0 - exp(-(t - w0) / max(L, 0.0001)));
  }
  float mb_bevel_cov(float sd_px, float sc, float w0_pt, float L_pt) {
    float invS = 1.0 / max(sc, 1.0);
    float s0 = max(sd_px - 0.5, 0.0) * invS;
    float s1 = max(sd_px + 0.5, 0.0) * invS;
    if (s1 <= s0) return 0.0;
    return max(sc * (mb_bevel_F(s1, w0_pt, L_pt) - mb_bevel_F(s0, w0_pt, L_pt)), 0.0);
  }
  #endif
  #if MB_HAS_DROPLET
  float mb_snell_intersect(float s, float ior, float H_opt) {
    float invLen = inversesqrt(1.0 + s * s);
    float cosI = invLen;
    float sinI = abs(s) * invLen;
    float eta = 1.0 / ior;
    float sinT = sinI * eta;
    float cosT = sqrt(max(1.0 - sinT * sinT, 0.0001));
    float k = eta * cosI - cosT;
    float Tr = k * (s * invLen);
    float Tz = -eta + k * invLen;
    return H_opt * (Tr / max(-Tz, 0.0001));
  }
  vec2 mb_droplet_snell(float d, float rawAmount, float halfMinor, int role, float ior) {
    float hs = clamp(halfMinor / 19.2, 0.72, 1.25);
    float refScale = clamp(rawAmount / 9.0, 0.0, 2.0);
    float medialTaper = 1.0 - smoothstep(0.68 * halfMinor, 0.96 * halfMinor, d);
    float s_lip = 0.0;
    float s_cap = 0.0;
    float H_opt = 0.0;
    if (role == 1) {
      float r_lip = 5.0 * hs;
      float L_lip = 1.15 * hs;
      s_lip = 10.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
      H_opt = 9.4 * hs * refScale;
    } else if (role == 2) {
      float r_lip = 3.8 * hs;
      float L_lip = 0.52 * hs;
      s_lip = 6.3 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 1.20 * hs, 0.0) / (2.80 * hs);
      s_cap = 1.28 * 1.847264 * u * u * exp(-u) * medialTaper;
      H_opt = 10.6 * hs * refScale;
    } else if (role == 3) {
      float r_lip = 2.15 * hs;
      float L_lip = 0.42 * hs;
      s_lip = 14.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 1.95 * hs, 0.0) / (1.80 * hs);
      float capCut = 1.0 - smoothstep(7.5 * hs, 10.5 * hs, d);
      s_cap = 1.16 * 1.847264 * u * u * exp(-u) * capCut * medialTaper;
      H_opt = 10.6 * hs * refScale;
    } else if (role == 5) {
      float r_lip = 12.0 * hs;
      float L_lip = 4.6 * hs;
      s_lip = 2.6 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      H_opt = 5.4 * hs * min(refScale, 1.5);
    } else {
      float r_lip = 4.4 * hs;
      float L_lip = 1.75 * hs;
      s_lip = 1.45 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 2.6 * hs, 0.0) / (2.4 * hs);
      float capCut = 1.0 - smoothstep(8.5 * hs, 12.0 * hs, d);
      s_cap = 0.55 * 1.847264 * u * u * exp(-u) * capCut * medialTaper;
      H_opt = 3.2 * hs * min(refScale, 1.5);
    }
    return vec2(mb_snell_intersect(s_lip - s_cap, ior, H_opt), s_lip);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 5 || MB_HAS_LIQUID
  vec4 backdrop4(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0);
  }
  vec3 backdrop(vec2 p) {
    return backdrop4(p).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  #endif
  #ifndef MB_PLAIN_CLIP
  // how much of the pixel at p its rounded clip keeps (r: the corners' radii, top left, then clockwise; s: how smooth
  // each is), its edge covered as a box's own (0.5 - d * scale), so what it cuts meets the ground of the box that cuts it
  float clip_cover(vec2 p, vec4 c, vec4 r, vec4 s, float scale) {
    #ifdef MB_COMPACT
    float band = 1.0 + 2.0 / scale;
    float d = mb_sd_clip(p, c, vec4(0.0), vec4(0.0), band);
    vec2 hs = max((c.zw - c.xy) * 0.5, vec2(0.0));
    vec2 tl = p - c.xy, br = c.zw - p;
    for (int i = 0; i < 4; ++i) {
      if (r[i] > 0.0) {
        float lim = r[i] * (s[i] < 0.0 ? 1.0 : (s[i] >= 1.0 ? 1.25 : 1.75));
        bool left = i == 0 || i == 3, top = i < 2;
        if ((left ? tl.x : br.x) < lim && (top ? tl.y : br.y) < lim) {
          vec2 corner = vec2(left ? c.x : c.z, top ? c.y : c.w);
          vec2 inward = vec2(left ? 1.0 : -1.0, top ? 1.0 : -1.0);
          d = max(d, mb_clip_corner(p, corner, inward, hs, r[i], s[i], band));
        }
      }
    }
    #else
    float d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / scale);
    #endif
    return clamp(0.5 - d * scale, 0.0, 1.0);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 10
  float mb_sd_quad_bezier(vec2 pos, vec2 A, vec2 B, vec2 C) {
    vec2 a = B - A;
    vec2 b = A - 2.0 * B + C;
    vec2 c = a * 2.0;
    vec2 d = A - pos;
    vec2 ac = C - A;
    float bb = dot(b, b);
    float t_lin = clamp(dot(pos - A, ac) / max(dot(ac, ac), 1e-12), 0.0, 1.0);
    // Collinear fallback for normalized [0,1] coords (residual <= ~1.25e-6 * chord length)
    if (bb <= 1e-10 * max(dot(a, a), 1e-8)) {
      return length(pos - A - ac * t_lin);
    }
    vec2 vl = d + (c + b * t_lin) * t_lin;
    float bestT = t_lin;
    float res = dot(vl, vl);
    float kk = 1.0 / bb;
    float kx = kk * dot(a, b);
    float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
    float kz = kk * dot(d, a);
    float p = ky - kx * kx;
    float p3 = p * p * p;
    float q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
    float h = q * q + 4.0 * p3;
    if (h >= 0.0) {
      float sh = sqrt(h);
      vec2 x = (vec2(sh, -sh) - q) * 0.5;
      vec2 uv = sign(x) * pow(max(abs(x), vec2(1e-20)), vec2(1.0 / 3.0));
      float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
      vec2 v = d + (c + b * t) * t;
      float dd = dot(v, v);
      if (dd < res) { res = dd; bestT = t; }
    } else {
      float z = sqrt(-p);
      float denom = min(p * z * 2.0, -1e-12);
      float ang = acos(clamp(q / denom, -1.0, 1.0)) / 3.0;
      float m = cos(ang);
      float n = sin(ang) * 1.732050808;
      float t0 = clamp((m + m) * z - kx, 0.0, 1.0);
      float t1 = clamp((-n - m) * z - kx, 0.0, 1.0);
      float t2 = clamp((n - m) * z - kx, 0.0, 1.0);
      vec2 v0 = d + (c + b * t0) * t0;
      vec2 v1 = d + (c + b * t1) * t1;
      vec2 v2 = d + (c + b * t2) * t2;
      float d0 = dot(v0, v0), d1 = dot(v1, v1), d2 = dot(v2, v2);
      if (d0 < res) { res = d0; bestT = t0; }
      if (d1 < res) { res = d1; bestT = t1; }
      if (d2 < res) { res = d2; bestT = t2; }
    }
    // 2 safeguarded Newton-Raphson steps eliminate float32 Cardano cancellation on shallow curves
    for (int ni = 0; ni < 2; ni++) {
      vec2 vn = d + (c + b * bestT) * bestT;
      vec2 dp = c + 2.0 * b * bestT;
      float fp = dot(dp, dp) + 2.0 * dot(vn, b);
      if (fp > 1e-12) {
        float nt = clamp(bestT - dot(vn, dp) / fp, 0.0, 1.0);
        vec2 nv = d + (c + b * nt) * nt;
        float nd = dot(nv, nv);
        if (nd < res) { res = nd; bestT = nt; } else { break; }
      } else { break; }
    }
    return sqrt(res);
  }
  #endif
  // what it shows at p, as if uncut
  void shade(vec2 p, float fade_r, float cover) {
    bool axis_aligned = dot(v_rot.xy, v_rot.xy) == 0.0;
    vec2 screen_px = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) + u_origin * u_scale;
    vec2 local_px = screen_px - v_rot.zw, size_px = v_rect.zw * u_scale;
    int kind = (MB_SINGLE_LIQUID != 0) ? 6 : (ONE_KIND >= 0 ? ONE_KIND : int(v_p.y + 0.5));
    #if ONE_KIND < 0 || ONE_KIND == 9
    // a native view's hole: covered as a box's own edge (mb_sd_box: its smooth or circular corners), erased by that
    // cover (drawn destination-out), so its edge meets the element under the canvas without steps
    if (kind == 9) { vec2 hh = v_rect.zw * 0.5; vec2 hq = p - v_rect.xy - hh; float a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, v_rr), 1.0 + 2.0 / u_scale) * u_scale, 0.0, 1.0); if (a <= 0.0) discard; o = vec4(0.0, 0.0, 0.0, a); return; }
    #endif
    vec4 col = v_color;
    #if ONE_KIND < 0 || ONE_KIND == 18
    if (kind == 18) {
      vec2 lp = p - v_rect.xy;
      float a = mb_quad_cover(lp, v_c2.xy * v_rect.zw, v_c2.zw * v_rect.zw, v_rr.xy * v_rect.zw, v_rr.zw * v_rect.zw, int(v_p.x + 0.5), u_scale);
      o = vec4(col.rgb, 1.0) * (col.a * a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 10
    if (kind == 10) {
      // stroke type in p.z: segment (0), quadratic Bezier (1), circular arc (2)
      // Evaluate in rect-local coordinates (translation-stable to ~1 ulp of world coords).
      vec2 lp = p - v_rect.xy;
      float d;
      if (v_p.z > 1.5) {
        vec2 q0 = lp - v_rr.xy;
        vec2 q = vec2(abs(-q0.x * v_c2.y + q0.y * v_c2.x), q0.x * v_c2.x + q0.y * v_c2.y);
        vec2 sc = v_c2.zw;
        float ra = v_rr.z;
        bool cap = (sc.x <= 0.0 && sc.y > 0.0) || (sc.y * q.x > sc.x * q.y);
        d = (cap ? length(q - sc * ra) : abs(length(q) - ra)) - v_p.x;
      } else if (v_p.z > 0.5) {
        float s = max(max(v_rect.z, v_rect.w), 1.0);
        vec2 sz = v_rect.zw / s;
        d = mb_sd_quad_bezier(lp / s, v_c2.xy * sz, v_rr.xy * sz, v_c2.zw * sz) * s - v_p.x;
      } else {
        vec2 a = v_c2.xy * v_rect.zw, c = v_c2.zw * v_rect.zw;
        vec2 ab = c - a;
        float h = clamp(dot(lp - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
        d = length(lp - a - ab * h) - v_p.x;
      }
      o = vec4(col.rgb, 1.0) * col.a * clamp(0.5 - d * u_scale, 0.0, 1.0);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 1 || ONE_KIND == 3 || ONE_KIND == 7 || ONE_KIND == 11
    if (kind == 1 || kind == 3 || kind == 7 || kind == 11) {
      // within its own cell (c2: where in the atlas, in texels), however its rect is stretched or turned: a sample
      // past the cell's edge texels would blend in what lies beside it (another glyph, one left from before the
      // atlas started over). One drawn as big as its picture, not turned, its corner on a pixel: each pixel its
      // texel's centre, as win_render.cpp takes it (worked out of where it is across the rect, a float's division
      // took a texel's neighbour in where its rounding fell, at 3, 2.625 and 1.5 pixels a point and far across)
      vec2 off = abs(v_rect.zw * u_scale - v_c2.zw);
      vec2 r0 = v_rect.xy * u_scale, r0i = floor(r0 + 0.5);
      bool exact = v_p.x == 0.0 && max(off.x, off.y) <= 0.05 && max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05;
      bool local_glyph = u_blur_layer && axis_aligned && (kind == 1 || kind == 3);
      vec2 tex = exact ? floor((local_glyph ? screen_px : p * u_scale) - r0i) + 0.5
          : (local_glyph ? local_px / size_px : (p - v_rect.xy) / v_rect.zw) * v_c2.zw;
      float layer = max(floor(v_c2.y / 4096.0), 0.0);
      vec2 at = vec2(v_c2.x, v_c2.y - layer * 4096.0);
      vec2 uv = clamp(at + tex, at + 0.5, at + v_c2.zw - 0.5) / 4096.0;
      vec4 t = texture(u_atlas, vec3(uv, layer));
      // Only true kind-1 glyphs support horizontal text gradients; kind-11 icons sharing ONE_KIND=1 may carry a
      // non-zero offset in v_p.w and must not be mistaken for gradient text.
      if (kind == 1 && int(v_p.y + 0.5) == 1 && v_p.w > 0.5) {
        float gt = clamp(local_glyph ? local_px.x / max(size_px.x, 1e-6) : (p.x - v_rect.x) / max(v_rect.z, 1e-6), 0.0, 1.0);
        vec4 c0 = vec4(col.rgb * col.a, col.a);
        vec4 c1 = vec4(v_rr.rgb * v_rr.a, v_rr.a);
        o = mix(c0, c1, gt) * t.a;
        return;
      }
      #if ONE_KIND < 0 || ONE_KIND == 1 || ONE_KIND == 11
      if ((kind == 11 || int(v_p.y + 0.5) == 11) && v_pad.w == 0.0 && (v_pad.y != 0.0 || v_pad.z != 0.0)) {
        vec2 guv = (p - v_rect.xy) / max(v_rect.zw, vec2(1e-6));
        float gt = clamp(v_pad.x + guv.x * v_pad.y + guv.y * v_pad.z, 0.0, 1.0);
        vec4 c0 = vec4(col.rgb * col.a, col.a);
        vec4 c1 = vec4(v_rr.rgb * v_rr.a, v_rr.a);
        vec4 gf = mix(c0, c1, gt);
        gf.rgb = clamp(gf.rgb + vec3(mb_dither(p * u_scale) * gf.a / 255.0), vec3(0.0), vec3(gf.a));
        o = gf * t.a;
        return;
      }
      #endif
      o = (kind == 1 || kind == 7 || kind == 11) ? vec4(col.rgb, 1.0) * (t.a * col.a) : t * col.a;
      return;
    }
    #endif
    #if MB_HAS_LIQUID
    if (kind == 6) {
      // Copyright 2025, Tim Lehmann for whynotmake.it. Adapted from flutter_liquid_glass
      // liquid_glass_final_render_core.glsl, Apache-2.0.
      float k = v_pad.w;
      #if ONE_KIND != 6
      vec4 s_rr = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      #endif
      float d;
      float halfMinor = 1e9;
      vec2 extSpineVec = vec2(0.0, 0.0);
      bool analytic_grad = false;
      vec2 a_normal = vec2(0.0, 0.0);
      #if MB_SINGLE_LIQUID
      vec2 hs = v_rect.zw * 0.5;
      halfMinor = min(hs.x, hs.y);
      vec2 ct = v_rect.xy + hs;
      vec2 ch = max(hs - vec2(halfMinor, halfMinor), vec2(0.0, 0.0));
      extSpineVec = p - clamp(p, ct - ch, ct + ch);
      #ifdef MB_COMPACT
      bool interior = false;
      d = 0.0;
      #endif
      if (v_pad.w >= -0.5 && v_rect.z > 0.0 && v_rect.w > 0.0) {
        float rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
        float reach = ((rmax <= 0.8 * halfMinor) ? (rmax * 1.25) : min(rmax * 1.75, halfMinor * 1.4)) + 0.51;
        vec2 rel = p - ct;
        vec2 ap = abs(rel);
        float dx = ap.x - hs.x;
        float dy = ap.y - hs.y;
        if (ap.x <= hs.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
          d = dy;
          a_normal = vec2(0.0, rel.y >= 0.0 ? 1.0 : -1.0);
          analytic_grad = true;
        } else if (ap.y <= hs.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
          d = dx;
          a_normal = vec2(rel.x >= 0.0 ? 1.0 : -1.0, 0.0);
          analytic_grad = true;
        } else if (ap.x <= hs.x - reach && ap.y <= hs.y - reach) {
          d = max(dx, dy);
      #ifdef MB_COMPACT
          interior = true;
        }
      }
      if (!analytic_grad && !interior) d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
      #else
        } else {
          d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
        }
      } else {
        d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
      }
      #endif
      #else
      #if ONE_KIND != 6
      if (k <= 0.0) {
        vec2 hs = v_rect.zw * 0.5;
        halfMinor = min(hs.x, hs.y);
        vec2 ct = v_rect.xy + hs;
        vec2 ch = max(hs - vec2(halfMinor, halfMinor), vec2(0.0, 0.0));
        extSpineVec = p - clamp(p, ct - ch, ct + ch);
        if (v_pad.w >= -0.5 && v_rect.z > 0.0 && v_rect.w > 0.0) {
          float rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
          float reach = ((rmax <= 0.8 * halfMinor) ? (rmax * 1.25) : min(rmax * 1.75, halfMinor * 1.4)) + 0.51;
          vec2 rel = p - ct;
          vec2 ap = abs(rel);
          float dx = ap.x - hs.x;
          float dy = ap.y - hs.y;
          if (ap.x <= hs.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
            d = dy;
            a_normal = vec2(0.0, rel.y >= 0.0 ? 1.0 : -1.0);
            analytic_grad = true;
          } else if (ap.y <= hs.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
            d = dx;
            a_normal = vec2(rel.x >= 0.0 ? 1.0 : -1.0, 0.0);
            analytic_grad = true;
          } else if (ap.x <= hs.x - reach && ap.y <= hs.y - reach) {
            d = max(dx, dy);
          } else {
            d = sd_bubble_shape(p, v_rect, s_rr, v_pad.w);
          }
        } else {
          d = sd_bubble_shape(p, v_rect, s_rr, v_pad.w);
        }
      } else
      #endif
      {
        d = 1e9;
        for (int i = 0; i < 8; i++) {
          if (i >= u_n) break;
          float di = sd_rr(p, u_shape[i], u_rad[i]);
          vec2 hsi = u_shape[i].zw * 0.5;
          float hi = min(hsi.x, hsi.y);
          vec2 cti = u_shape[i].xy + hsi;
          vec2 chi = max(hsi - vec2(hi, hi), vec2(0.0, 0.0));
          vec2 vi = p - clamp(p, cti - chi, cti + chi);
          if (i == 0) {
            d = di;
            halfMinor = hi;
            extSpineVec = vi;
          } else {
            float h = max(k - abs(d - di), 0.0) / k;
            float w = d < di ? 0.5 * h : 1.0 - 0.5 * h;
            d = min(d, di) - h * h * k * 0.25;
            halfMinor = mix(halfMinor, hi, w);
            extSpineVec = mix(extSpineVec, vi, w);
          }
        }
      }
      #endif
      halfMinor = max(halfMinor, 1.0);
      float sd_px = -d * u_scale;
      float materialAlpha = clamp(sd_px + 0.5, 0.0, 1.0);
      float edgeW = max(0.90 * u_scale, 2.6);
      float outward = -sd_px;
      float ext_cov = (outward > -0.5) ? (mb_contour_int(max(outward + 0.5, 0.0), edgeW)
                    - mb_contour_int(max(outward - 0.5, 0.0), edgeW)) : 0.0;
      if (materialAlpha < 0.01 && ext_cov < 0.01) discard;
      #if !MB_HAS_REG_LIQUID
      const float regMix = 0.0;
      const bool is_clear = true;
      bool is_adaptive = false;
      float spot_raw = (v_c2.z < -0.5) ? (-v_c2.z - 1.0) : v_c2.z;
      const bool is_dark = false;
      float clearVeil = smoothstep(0.005, 0.102, col.a);
      #elif !MB_HAS_CLEAR_LIQUID
      float regMix = smoothstep(0.105, 0.305, col.a);
      const bool is_clear = false;
      bool is_adaptive = v_c2.z < -0.5;
      float spot_raw = is_adaptive ? (-v_c2.z - 1.0) : v_c2.z;
      bool is_dark = (luma(col.rgb) < 0.35);
      const float clearVeil = 0.0;
      #else
      float regMix = smoothstep(0.105, 0.305, col.a);
      bool is_clear = (regMix <= 0.0);
      bool is_adaptive = v_c2.z < -0.5;
      float spot_raw = is_adaptive ? (-v_c2.z - 1.0) : v_c2.z;
      bool is_dark = (!is_clear && luma(col.rgb) < 0.35);
      float clearVeil = is_clear ? smoothstep(0.005, 0.102, col.a) : 0.0;
      #endif
      #if MB_HAS_DROPLET
      float droplet = is_clear ? (1.0 - clearVeil) : 0.0;
      #if MB_SINGLE_LIQUID
      bool is_drop = (droplet > 0.001);
      #else
      bool is_drop = (droplet > 0.001) && (k <= 0.0);
      #endif
      #endif
      float inward = max(-d, 0.0);
      // Negative bezel opts into whole-aperture medial-spine convex-dome minification;
      // abs(v_c2.y) intentionally keeps |bezel| as the interior fog/bevel-shadow width.
      bool convexDome = (v_c2.y < 0.0);
      float rawBevel = abs(v_c2.y);
      float rawAmount = max(v_pad.y, 0.0);
      float colChroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
      float solidFade = 1.0 - smoothstep(0.88, 0.99, col.a);
      float lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
      float clearBevel = min(rawBevel * lensScale, halfMinor * 0.72);
      float clearAmount = min(rawAmount * lensScale, halfMinor * 0.58);
      float regBevel = min(rawBevel * 0.90, 0.58 * halfMinor);
      float regAmount = min(rawAmount * 0.96, 0.88 * halfMinor);
      float bevel = mix(clearBevel, regBevel, regMix);
      float amount = mix(clearAmount, regAmount, regMix);
      vec2 surfaceNormal = vec2(0.0, 0.0);
      float shortening = 0.0;
      vec2 disp = vec2(0.0, 0.0);
      #if MB_HAS_DROPLET
      bool need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0) || is_drop;
      #else
      bool need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0);
      #endif
      if (need_grad) {
        if (analytic_grad) {
          surfaceNormal = a_normal;
          shortening = 1.0;
        } else {
          float e = 0.5;
          #if MB_SINGLE_LIQUID
          #ifdef MB_COMPACT
          vec4 distances = vec4(0.0);
          for (int i = 0; i < 4; ++i) {
            float delta = (i & 1) == 0 ? e : -e;
            vec2 offset = i < 2 ? vec2(delta, 0.0) : vec2(0.0, delta);
            distances[i] = MB_SD_SINGLE(p + offset, v_rect, s_rr, v_pad.w);
          }
          vec2 grad = (distances.xz - distances.yw) / (2.0 * e);
          #else
          vec2 grad = vec2(
              MB_SD_SINGLE(p + vec2(e, 0.0), v_rect, s_rr, v_pad.w) - MB_SD_SINGLE(p - vec2(e, 0.0), v_rect, s_rr, v_pad.w),
              MB_SD_SINGLE(p + vec2(0.0, e), v_rect, s_rr, v_pad.w) - MB_SD_SINGLE(p - vec2(0.0, e), v_rect, s_rr, v_pad.w)
            ) / (2.0 * e);
          #endif
          #elif ONE_KIND == 6
          vec2 grad = vec2(
              sd_group(p + vec2(e, 0.0), k) - sd_group(p - vec2(e, 0.0), k),
              sd_group(p + vec2(0.0, e), k) - sd_group(p - vec2(0.0, e), k)
            ) / (2.0 * e);
          #else
          vec2 grad = k <= 0.0
            ? vec2(
                sd_bubble_shape(p + vec2(e, 0.0), v_rect, s_rr, v_pad.w) - sd_bubble_shape(p - vec2(e, 0.0), v_rect, s_rr, v_pad.w),
                sd_bubble_shape(p + vec2(0.0, e), v_rect, s_rr, v_pad.w) - sd_bubble_shape(p - vec2(0.0, e), v_rect, s_rr, v_pad.w)
              ) / (2.0 * e)
            : vec2(
                sd_group(p + vec2(e, 0.0), k) - sd_group(p - vec2(e, 0.0), k),
                sd_group(p + vec2(0.0, e), k) - sd_group(p - vec2(0.0, e), k)
              ) / (2.0 * e);
          #endif
          float gradLen = length(grad);
          surfaceNormal = gradLen > 0.0001 ? grad / gradLen : vec2(0.0, 0.0);
          shortening = sqrt(clamp(gradLen, 0.0, 1.0));
        }
        if (!convexDome && inward < bevel && bevel > 0.001 && amount > 0.0) {
          float bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
          // iOS 27.0 Glass::clear() inverted-refraction caustic spans ~73% of 14pt bevel (2.20x rawAmount).
          float clearVeilR = smoothstep(0.005, 0.102, col.a) * (1.0 - smoothstep(0.001, 0.008, abs(v_p.w))) * (1.0 - regMix);
          float clearBevelX = pow(bevelX, mix(1.0, 0.78, clearVeilR));
          float clearAmt = amount * mix(1.0, 2.20, clearVeilR);
          float clearMag = clearAmt * (1.0 - sqrt(max(1.0 - clearBevelX * clearBevelX, 0.0))) * shortening;
          float regMag = amount * (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0))) * shortening;
          float mag = mix(clearMag, regMag, regMix);
          disp = surfaceNormal * (-mag);
        }
      }
      if (convexDome && rawAmount > 0.0) {
        float domeR = max(halfMinor, 1.0);
        float sl = length(extSpineVec);
        float rFrac = clamp(sl / domeR, 0.0, 1.0);
        vec2 domeDir = sl > 0.0001 ? (extSpineVec / sl) : vec2(0.0, 0.0);
        disp = domeDir * min(rawAmount, domeR * 0.70) * (0.35 * rFrac + 0.65 * rFrac * rFrac);
      }
      int dropRole = (v_p.w <= -8.0) ? int(floor((-v_p.w + 4.0) / 16.0)) : 0;
      float rawZoomDelta = (v_p.w <= -8.0) ? ((-v_p.w) - float(dropRole) * 16.0) : ((v_p.w < 0.0) ? (-v_p.w) : 0.0);
      float lensZoom = clamp(1.0 + rawZoomDelta, 1.0, 3.0);
      vec2 sampleBase = p;
      if (lensZoom > 1.0001) {
        #if MB_SINGLE_LIQUID
        vec2 zoomC = v_rect.xy + v_rect.zw * 0.5;
        #elif ONE_KIND == 6
        vec2 zoomC = (u_gb.xy + u_gb.zw) * 0.5;
        #else
        vec2 zoomC = (k <= 0.0) ? (v_rect.xy + v_rect.zw * 0.5) : ((u_gb.xy + u_gb.zw) * 0.5);
        #endif
        float zoomMask = (dropRole == 4) ? smoothstep(0.22, 0.52, inward / halfMinor) : 1.0;
        float invZoom = mix(1.0, 1.0 / lensZoom, zoomMask);
        sampleBase = zoomC + (p - zoomC) * invZoom;
      }
      #if MB_HAS_DROPLET
      bool isRoleSlid = (dropRole == 1);
      bool isRoleSw = (dropRole == 2);
      bool isRoleSeg = (dropRole == 3);
      bool isRoleTab = (dropRole == 4);
      bool isRoleLoupe = (dropRole == 5);
      bool isModernDrop = is_drop && (dropRole >= 1) && (dropRole <= 5);
      float snellSLip = 0.0;
      float snellDmag = 0.0;
      float dropHairline = 0.0;
      float pressAmt = 0.0;
      float menAA = 0.0;
      float tabRimS = 0.0;
      if (is_drop) {
        pressAmt = clamp(v_c2.x, 0.0, 1.0);
        dropHairline = (1.0 - smoothstep(0.18, 0.62, inward)) * pressAmt;
        if (isModernDrop) {
          vec2 sn = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, 1.52);
          snellSLip = sn.y;
          snellDmag = clamp(sn.x * shortening, -halfMinor, halfMinor);
          vec2 dropDisp = surfaceNormal * snellDmag;
          if (isRoleSlid && snellSLip > 0.6 && pressAmt > 0.001) {
            menAA = 0.35 * smoothstep(0.6, 2.0, snellSLip) * pressAmt * droplet;
          }
          disp = mix(disp, dropDisp, droplet);
        } else {
          float bevelX = (bevel > 0.001) ? (1.0 - clamp(inward / bevel, 0.0, 1.0)) : 0.0;
          vec2 paraxialDisp = -surfaceNormal * (bevelX * bevelX * 3.6 * pressAmt);
          vec2 dropDisp = mix(paraxialDisp, surfaceNormal * 0.85, dropHairline);
          float dLen = length(dropDisp);
          if (dLen > halfMinor) dropDisp *= (halfMinor / dLen);
          disp = mix(disp, dropDisp, droplet);
        }
      }
      vec3 refractColor;
      if (isModernDrop) {
        // Lifted tab-bar lens (role 4, chroma > 0.04), fitted directly to real iOS 27.0 _UILiquidLensView 3x captures:
        // - Backdrop pass (ClearGlassView) uses pure isotropic zero-at-boundary strictly-monotonic bell magBell
        //   (0 at rimD=0 -> +5.3pt peak at rimD=7.8pt -> 0 at rimD=17.5pt; max slope < 1.0): guarantees C0 zero-gap
        //   upward/downward tab-bar border junction and exact 0.000pt flat crystal interior (rimD >= 17.5pt). Active
        //   icons sit above in their own content_lens (kind == 8) pass for pure outward contour magnification.
        // - Refined subtle chromatic dispersion: silky pastel prism on top/bottom lips, whisper-light on curved sides.
        float rimS = isRoleTab ? clamp((abs(v_pad.z) - 0.04) / 0.12, 0.0, 1.0) * droplet : 0.0;
        tabRimS = rimS;
        float rimW = (rimS > 0.0 && pressAmt > 0.001 && d < 0.25) ? 1.0 - smoothstep(-0.25, 0.25, d) : 0.0;
        if (rimW > 0.0) {
          float rimHs = halfMinor / 36.6;
          float rimD = inward / max(rimHs, 0.001);
          #if MB_SINGLE_LIQUID
          vec2 rimLo = v_rect.xy;
          vec2 rimHi = v_rect.xy + v_rect.zw;
          #else
          vec2 rimLo = (k <= 0.0) ? v_rect.xy : u_gb.xy;
          vec2 rimHi = (k <= 0.0) ? (v_rect.xy + v_rect.zw) : u_gb.zw;
          #endif
          vec2 rimOut = p - (rimLo + rimHi) * 0.5;
          float rimOutL = length(rimOut);
          vec2 rimNv = rimOutL > 0.001 ? normalize(mix(surfaceNormal, rimOut / rimOutL, 0.3)) : surfaceNormal;
          vec2 rimT = vec2(rimNv.y, -rimNv.x);
          float uRim = clamp(rimD / 17.5, 0.0, 1.0);
          float magBell = (uRim > 0.0 && uRim < 1.0) ? (39.0 * pow(uRim, 1.30) * pow(1.0 - uRim, 1.60)) : 0.0;
          vec2 rimDisp = rimNv * (magBell * rimHs * pressAmt);
          float rimM = clamp(0.115 * rimD - 0.08, 0.0, 1.0);
          vec2 rimQ0 = p + rimDisp;
          vec3 rimMid = backdrop(mix(sampleBase + disp, rimQ0, rimS));
          refractColor = rimMid;
          if (rimM < 1.0) {
            float sideScale = 0.20 + 0.80 * rimNv.y * rimNv.y;
            float wR0 = 0.085; float wG0 = 0.380; float wB0 = 0.085;
            vec3 rimAcc = rimMid * vec3(wR0, wG0, wB0);
            float sumR = wR0; float sumG = wG0; float sumB = wB0;
            for (int rk = 1; rk <= 6; rk++) {
              float u = float(rk) / 6.0;
              float wO = 0.05 + 0.36 * u;
              float wG = max(0.0, 0.24 * (1.0 - u / 0.72));
              float tOff = u * 4.9 * sideScale * rimHs * pressAmt;
              float nOff = u * 0.42 * sideScale * rimHs * pressAmt;
              vec2 qA = p + rimDisp + rimNv * nOff + rimT * tOff;
              vec2 qB = p + rimDisp - rimNv * nOff - rimT * tOff;
              vec3 cA = backdrop(mix(sampleBase + disp, qA, rimS));
              vec3 cB = backdrop(mix(sampleBase + disp, qB, rimS));
              rimAcc += vec3(cA.r * wO, (cA.g + cB.g) * wG, cB.b * wO);
              sumR += wO; sumG += 2.0 * wG; sumB += wO;
            }
            rimAcc /= vec3(sumR, sumG, sumB);
            refractColor = mix(rimAcc, rimMid, rimM);
          }
          if (rimW < 1.0) refractColor = mix(backdrop(sampleBase + disp), refractColor, rimW);
        } else if (abs(v_pad.z) > 0.001 && snellSLip > (isRoleLoupe ? 0.05 : 0.15) && pressAmt > 0.001) {
          float iorR = isRoleLoupe ? 1.38 : 1.47;
          float iorB = isRoleLoupe ? 1.70 : 1.58;
          float dispR = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorR).x * shortening;
          float dispB = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorB).x * shortening;
          float caW = (isRoleLoupe ? smoothstep(0.05, 0.40, snellSLip) : smoothstep(0.15, 1.20, snellSLip)) * clamp(abs(v_pad.z) / 0.04, 0.0, 1.0) * droplet;
          float dR = clamp(mix(snellDmag, dispR, caW), -halfMinor, halfMinor);
          float dB = clamp(mix(snellDmag, dispB, caW), -halfMinor, halfMinor);
          vec2 dispR2 = mix(disp, surfaceNormal * dR, droplet);
          vec2 dispB2 = mix(disp, surfaceNormal * dB, droplet);
          refractColor = vec3(
            backdrop(sampleBase + dispR2).r,
            backdrop(sampleBase + disp).g,
            backdrop(sampleBase + dispB2).b
          );
        } else {
          refractColor = backdrop(sampleBase + disp);
        }
      } else if (inward >= bevel || abs(v_pad.z) * (1.0 - regMix) * amount * u_scale <= 0.25) {
        refractColor = backdrop(sampleBase + disp);
      } else {
        float ds = v_pad.z * 0.5 * (1.0 - regMix);
        refractColor = vec3(
          backdrop(sampleBase + disp * (1.0 + ds)).r,
          backdrop(sampleBase + disp).g,
          backdrop(sampleBase + disp * (1.0 - ds)).b
        );
      }
      if (menAA > 0.01) {
        float aaOff = isModernDrop ? 0.25 : 0.35;
        vec2 nOff = surfaceNormal * aaOff;
        vec2 tOff = vec2(-surfaceNormal.y, surfaceNormal.x) * aaOff;
        vec2 mc = sampleBase + disp;
        vec3 menAvg = (backdrop(mc + nOff + tOff) + backdrop(mc + nOff - tOff)
                     + backdrop(mc - nOff + tOff) + backdrop(mc - nOff - tOff)) * 0.25;
        refractColor = mix(refractColor, menAvg, menAA);
      }
      #else
      vec3 refractColor;
      if (inward >= bevel || abs(v_pad.z) * (1.0 - regMix) * amount * u_scale <= 0.25) {
        refractColor = backdrop(sampleBase + disp);
      } else {
        float ds = v_pad.z * 0.5 * (1.0 - regMix);
        refractColor = vec3(
          backdrop(sampleBase + disp * (1.0 + ds)).r,
          backdrop(sampleBase + disp).g,
          backdrop(sampleBase + disp * (1.0 - ds)).b
        );
      }
      #endif
      float bgA = (u_through > 0.5) ? clamp(backdrop4(sampleBase + disp).a, 0.0, 1.0) : 1.0;
      vec3 emission;
      float transmittance;
      float lift;
      float chromaGain;
      float contourStr;
      float contourDirAmt;
      float bevelShadowStr;
      float glintLum;
      float glintFaceGain;
      float glintVib;
      float fogT = 0.0;
      float darkAdGlareW = 0.0;
      float darkMixSaved = 0.0;
      float brightTSaved = 0.0;
      float regExtra = 0.0;
      #if MB_HAS_CLEAR_LIQUID
      if (is_clear) {
        // iOS 27 clear liquid glass: col.a == 0.0 keeps crystal-clear zero-veil optical lens
        // (lifted tab-bar / toggle / slider thumb & loupe), while Glass::clear() (col.a ~ 0.102)
        // matches iOS 27.0 (+32/255 emission, 0.95 transmittance, 1.10 chroma, channel clamp).
        emission = vec3(1.0, 1.0, 1.0) * (0.1255 * clearVeil);
        transmittance = mix(1.0, 0.95, clearVeil);
        lift = 0.0;
        chromaGain = mix(1.08, 1.06, clearVeil);
        contourStr = 0.0;
        contourDirAmt = mix(0.32, 0.77, clearVeil);
        bevelShadowStr = 0.0;
        glintLum = mix(1.85, 1.35, clearVeil);
        glintFaceGain = mix(0.14, 0.25, clearVeil);
        glintVib = mix(2.4, 1.5, clearVeil);
      }
      #endif
      #if MB_HAS_REG_LIQUID
      #if MB_HAS_CLEAR_LIQUID
      else if (is_adaptive) {
      #else
      if (is_adaptive) {
      #endif
        bool is_inverting = (v_p.z < 0.0);
        float val = v_pad.x;
        bool ad_slotted = (v_p.y > 6.1);
        if (u_through > 0.5) val *= bgA;
        float baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        if (is_dark) {
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          float denseT = val * solidFade;
          fogT = denseT * 0.65;
          brightTSaved = 0.0;
          regExtra = extra;
          float darkPow = pow(extra, 1.00);
          float darkCPow = pow(extra, 1.05);
          float darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
          vec3 darkEm = mix(vec3((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
          float darkTrans = mix(0.59, 0.0, darkPow);
          float darkLift = mix(0.55, 0.0, extra);
          float darkChroma = mix(1.05, 0.0, darkCPow);
          emission = darkEm;
          transmittance = mix(darkTrans, min(darkTrans, 0.24), denseT);
          lift = mix(darkLift, 0.10, denseT);
          chromaGain = mix(darkChroma, 0.55, denseT);
          darkAdGlareW = (1.0 - extra);
          contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        } else if (is_inverting && ad_slotted) {
          float darkMix = val * solidFade;
          fogT = 0.0;
          darkMixSaved = darkMix;
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          float lightPow = pow(extra, 1.35);
          float lightBaseDens = mix(0.525, 1.0, lightPow);
          float darkDens = baseDens;
          float darkExtra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          regExtra = mix(extra, darkExtra, darkMix);
          float darkPow = pow(darkExtra, 1.00);
          float darkCPow = pow(darkExtra, 1.05);
          float darkBump = 3.5 * smoothstep(0.0, 0.16, darkExtra) * (1.0 - smoothstep(0.22, 0.38, darkExtra));
          vec3 lightEm = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightBaseDens;
          vec3 darkEm = mix(vec3((34.0 + darkBump) / 255.0), vec3(32.0 / 255.0), pow(darkExtra, 1.5));
          float lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
          emission = mix(lightEm, darkEm, darkMix);
          transmittance = mix(1.0 - lightBaseDens, mix(0.59, 0.0, darkPow), darkMix);
          lift = mix(lightLift, mix(0.55, 0.0, darkExtra), darkMix);
          chromaGain = mix(mix(1.00, 0.0, lightPow), mix(1.05, 0.0, darkCPow), darkMix);
          contourStr = mix(0.43, 0.88, darkMix);
          contourDirAmt = mix(0.77, 1.0, darkMix);
          bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        } else {
          float denseT = val * solidFade;
          fogT = denseT * 0.60;
          darkMixSaved = 0.0;
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          regExtra = extra;
          float lightPow = pow(extra, 1.35);
          float lightBaseDens = mix(0.525, 1.0, lightPow);
          float lightDens = mix(lightBaseDens, max(lightBaseDens, 0.74), denseT);
          float lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
          emission = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
          transmittance = 1.0 - lightDens;
          lift = lightLift * (1.0 - 0.5 * denseT);
          chromaGain = mix(mix(1.00, 0.0, lightPow), 0.55, denseT);
          contourStr = 0.43;
          contourDirAmt = 0.77;
          bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        }
      } else if (is_dark) {
        float darkDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        float extra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        float darkPow = pow(extra, 1.00);
        float darkCPow = pow(extra, 1.05);
        float darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
        emission = mix(vec3((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
        transmittance = mix(0.59, 0.0, darkPow);
        lift = mix(0.55, 0.0, extra);
        chromaGain = mix(1.05, 0.0, darkCPow);
        contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else {
        float baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        float lightPow = pow(extra, 1.35);
        float lightDens = mix(0.525, 1.0, lightPow);
        emission = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
        transmittance = 1.0 - lightDens;
        lift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        chromaGain = mix(1.00, 0.0, lightPow);
        contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      }
      if (regMix > 0.001 && fogT > 0.001) {
        vec2 fc = sampleBase + disp;
        float rD = mix(3.2, 4.2, fogT);
        vec3 s1 = backdrop(fc + vec2( rD,  rD));
        vec3 s2 = backdrop(fc + vec2(-rD,  rD));
        vec3 s3 = backdrop(fc + vec2( rD, -rD));
        vec3 s4 = backdrop(fc + vec2(-rD, -rD));
        vec3 lowC = (refractColor * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);
        float interior = (bevel > 0.001) ? smoothstep(0.30 * bevel, 0.85 * bevel, inward) : 1.0;
        float dampW = interior * (fogT * 0.72) * regMix;
        refractColor = mix(refractColor, lowC, dampW);
      }
      if (regMix > 0.0 && regMix < 1.0) {
        emission = mix(vec3(0.1255, 0.1255, 0.1255), emission, regMix);
        transmittance = mix(0.95, transmittance, regMix);
        lift = mix(0.0, lift, regMix);
        chromaGain = mix(1.06, chromaGain, regMix);
        contourStr = mix(0.0, contourStr, regMix);
        contourDirAmt = mix(0.77, contourDirAmt, regMix);
        bevelShadowStr = mix(0.0, bevelShadowStr, regMix);
        glintLum = mix(1.35, glintLum, regMix);
        glintFaceGain = mix(0.25, glintFaceGain, regMix);
        glintVib = mix(1.5, glintVib, regMix);
      }
      #endif
      vec3 rawRefractColor = refractColor;
      vec3 extRimEnv = refractColor;
      float extRimValid = 0.0;
      float extBlurT = 0.0;
      #if MB_HAS_REG_LIQUID
      float extDensFade = 1.0 - smoothstep(0.35, 0.85, regExtra);
      float extRadLen = length(extSpineVec);
      vec2 extRadDir = extRadLen > 0.001 ? extSpineVec / extRadLen : vec2(0.0, 1.0);
      if (regMix > 0.001 && solidFade > 0.001 && extDensFade > 0.001 && colChroma < 0.16 && inward < 76.0) {
        float extBlur = max(v_p.w, 0.0);
        float extRefrSigned = min(v_pad.y, v_pad.y * (1.0 + abs(v_pad.z)));
        float extRefrGate = smoothstep(-1.0, 0.0, v_pad.y);
        float extMaxReach = max(3.0 * extBlur + extRefrSigned - 2.0, 0.0) * extRefrGate;
        if (extMaxReach > 1.0) {
          extBlurT = smoothstep(2.0, 10.0, extBlur);
          float extBaseValid = smoothstep(1.0, 4.0, extMaxReach) * extDensFade * extRefrGate;
          float extTintGate = 1.0 - smoothstep(0.08, 0.16, colChroma);
          float diffTail = exp(-max(inward - 2.0, 0.0) / 30.0) * (1.0 - smoothstep(52.0, 76.0, inward));
          float radCenterGate = smoothstep(0.18, 0.55, extRadLen / max(halfMinor, 1.0));
          float wideGate = smoothstep(4.0, 10.0, extBlur) * smoothstep(24.0, 48.0, halfMinor) * diffTail * radCenterGate;
          if (wideGate > 0.001) {
            vec2 rDir = extRadDir;
            vec2 tDir = vec2(-rDir.y, rDir.x);
            float dOutNear = inward + min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.60);
            float dOutFar  = inward + min(mix(18.0, 40.0, extBlurT), extMaxReach * 0.88);
            float spread   = min(14.0 + 0.36 * inward, extMaxReach * 0.45);
            float dBack    = min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.45);
            vec3 wNear = backdrop(p + rDir * dOutNear);
            vec3 wFarL = backdrop(p + rDir * dOutFar - tDir * spread);
            vec3 wFarR = backdrop(p + rDir * dOutFar + tDir * spread);
            vec3 wBack = backdrop(p - rDir * dBack);
            vec3 wideAmb = wNear * 0.24 + (wFarL + wFarR) * 0.32 + wBack * 0.12;
            float ambDelta = smoothstep(0.008, 0.052, length(wideAmb - refractColor));
            float ambY = luma(wideAmb);
            vec3 ambCh = wideAmb - vec3(ambY);
            float ambChLen = length(ambCh);
            float refY = luma(refractColor);
            float refChLen = length(refractColor - vec3(refY));
            float neutralRefGate = 1.0 - smoothstep(0.06, 0.16, refChLen);
            float regDarkAmb = is_dark ? (1.0 - brightTSaved) : darkMixSaved;
            float lightHeadroom = min(refY + 0.036 * diffTail * smoothstep(0.01, 0.08, ambChLen) * neutralRefGate, mix(0.995, 0.945, smoothstep(0.015, 0.08, ambChLen)));
            float lightAmbY = clamp(lightHeadroom, 0.0, 0.995);
            vec3 lightAmbD = ambCh * mix(1.00, 1.48, diffTail * neutralRefGate);
            float sLA = 1.0;
            if (lightAmbD.r > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.r); else if (lightAmbD.r < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.r));
            if (lightAmbD.g > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.g); else if (lightAmbD.g < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.g));
            if (lightAmbD.b > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.b); else if (lightAmbD.b < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.b));
            vec3 lightAmbTarget = clamp(vec3(lightAmbY) + lightAmbD * clamp(sLA, 0.0, 1.0), 0.0, 1.0);
            float darkAmbY = clamp(mix(refY, ambY, 0.65) + 0.024 * diffTail * smoothstep(0.01, 0.08, ambChLen), 0.0, 0.995);
            vec3 darkAmbD = ambCh * mix(0.90, 1.12, diffTail);
            float sDA = 1.0;
            if (darkAmbD.r > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.r); else if (darkAmbD.r < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.r));
            if (darkAmbD.g > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.g); else if (darkAmbD.g < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.g));
            if (darkAmbD.b > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.b); else if (darkAmbD.b < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.b));
            vec3 darkAmbTarget = clamp(vec3(darkAmbY) + darkAmbD * clamp(sDA, 0.0, 1.0), 0.0, 1.0);
            vec3 ambTarget = mix(lightAmbTarget, darkAmbTarget, regDarkAmb);
            float ambStr = mix(0.48, 0.30, regDarkAmb) * neutralRefGate;
            float ambW = ambStr * wideGate * extBaseValid * extTintGate * solidFade * regMix * ambDelta * bgA;
            refractColor = mix(refractColor, ambTarget, ambW);
          }
          if (need_grad && inward < 1.3) {
            vec2 rimDirRaw = mix(surfaceNormal, extRadDir, 0.36 * extBlurT);
            float rimDirLen = length(rimDirRaw);
            vec2 rimDir = rimDirLen > 0.001 ? rimDirRaw / rimDirLen : surfaceNormal;
            vec2 pEdge = p + surfaceNormal * inward;
            float dRimNear = min(mix(6.5, 18.0, extBlurT), extMaxReach);
            float dRimFar  = min(mix(10.0, 38.0, extBlurT), extMaxReach);
            vec3 rNear = backdrop(pEdge + rimDir * dRimNear);
            vec3 rFar  = backdrop(pEdge + rimDir * dRimFar);
            extRimEnv = mix(rNear, rFar, mix(0.42, 0.72, extBlurT));
            extRimValid = extBaseValid * shortening * bgA;
          }
        }
      }
      float tintDarkEnv = (1.0 - smoothstep(0.18, 0.55, luma(refractColor))) * bgA;
      float regDarkContour = tintDarkEnv * max(is_dark ? 1.0 : darkMixSaved, smoothstep(0.08, 0.16, colChroma));
      float regExtContour = mix(0.34, 0.85, regDarkContour) * solidFade;
      contourStr = mix(contourStr, regExtContour, regMix);
      #else
      float tintDarkEnv = 0.0;
      #endif
      float Y = luma(refractColor);
      float regDarkOpt = is_dark ? 1.0 : darkMixSaved;
      float transLum = clamp(Y * (1.0 + lift * (1.0 - Y)), 0.0, 1.0);
      float Lt = clamp(transLum * transmittance, 0.0, 1.0);
      float baseLum = Lt;
      float kneeScale = 1.0;
      float darkKneeW = 0.0;
      #if MB_HAS_REG_LIQUID
      // Symmetric monotonic p=4 gentle-knee for non-adaptive Regular overlays (extra > 0.09, e.g. 0x80 Menu/Alert, 0xCC Sheet/Drawer):
      // - Dark overlays (regDarkOpt=1): caps Lt at Lcap=0.295*(1-regExtra) (0x80 Lcap=0.247 -> pure white ~99/255, gray97 ~89/255 vs native 86) while softer chroma knee preserves vivid iOS 27.0 color bleed.
      // - Light overlays (regDarkOpt=0): floors darkness D=max(transmittance-Lt,0) at Dcap=0.205 -> pure black ~202/255 with continuous grayscale translucency.
      // Branchless C1 blend: strictly monotonic in Y and col.a, zero change to 0x67 controls (at frost=0, normal contrast) or adaptive glass.
      float overlayKnee = smoothstep(0.09, 0.16, regExtra) * regMix * (is_adaptive ? 0.0 : 1.0);
      darkKneeW = overlayKnee * regDarkOpt;
      if (overlayKnee > 0.0) {
        float lightKneeW = overlayKnee * (1.0 - regDarkOpt) * bgA;
        float kt = transLum * 2.0;
        float kt2 = kt * kt;
        float kDenom = 1.0 + kt2 * kt2;
        float kInv = pow(kDenom, -0.25);
        float Lc = Lt * kInv;
        float D = max(transmittance - Lt, 0.0);
        float dt = D / 0.205;
        float dt2 = dt * dt;
        float dInv = pow(1.0 + dt2 * dt2, -0.25);
        float Dc = D * dInv;
        baseLum = Lt + (Lc - Lt) * darkKneeW + (max(transmittance - Dc, 0.0) - Lt) * lightKneeW;
        float darkKS = pow(kDenom, -0.075);
        kneeScale = 1.0 + (darkKS - 1.0) * darkKneeW + (dInv - 1.0) * lightKneeW;
      }
      #endif
      vec3 chromaVec = (refractColor - vec3(Y)) * (chromaGain * abs(v_p.z) * kneeScale);
      #if MB_HAS_REG_LIQUID
      if (darkAdGlareW > 0.001) {
        if (baseLum > 0.18) {
          float over = baseLum - 0.18;
          float capped = 0.18 + 0.115 * (over / (over + 0.115));
          float newLum = mix(baseLum, capped, darkAdGlareW);
          chromaVec *= (newLum / max(baseLum, 0.0001));
          baseLum = newLum;
        }
        vec3 testRaw = emission + vec3(baseLum) + chromaVec;
        float peak = max(testRaw.r, max(testRaw.g, testRaw.b));
        if (peak > 0.44) {
          float lum0 = luma(emission) + baseLum;
          float s = clamp((0.44 - lum0) / max(peak - lum0, 0.0001), 0.0, 1.0);
          chromaVec *= mix(1.0, s, darkAdGlareW);
        }
      }
      #endif
      vec3 transmittedColor = vec3(baseLum) + chromaVec;
      vec3 rawBase = emission + transmittedColor;
      // Exact Wave 3 legacy mapping for zero-veil lenses (col.a == 0); channel-clamped saturation for Clear glass
      float maxC = max(rawBase.r, max(rawBase.g, rawBase.b));
      vec3 legacyBase = rawBase;
      if (maxC > 1.0) {
        float lumL = clamp(luma(emission) + baseLum, 0.0, 0.999);
        float sL = clamp((1.0 - lumL) / max(maxC - lumL, 0.0001), 0.0, 1.0);
        legacyBase = vec3(lumL) + (rawBase - vec3(lumL)) * sL;
      }
      legacyBase = clamp(legacyBase, 0.0, 1.0);
      float clearClampW = smoothstep(0.005, 0.102, col.a);
      vec3 baseColor = mix(legacyBase, clamp(rawBase, vec3(0.0), vec3(1.0)), clearClampW);
      #if MB_HAS_REG_LIQUID
      if (regMix > 0.001 && (maxC > 1.0 || min(rawBase.r, min(rawBase.g, rawBase.b)) < 0.0)) {
        float lumR = clamp(luma(emission) + baseLum, 0.001, 0.999);
        vec3 dC = rawBase - vec3(lumR);
        float s = 1.0;
        if (dC.r > 0.0001) s = min(s, (1.0 - lumR) / dC.r);
        else if (dC.r < -0.0001) s = min(s, lumR / (-dC.r));
        if (dC.g > 0.0001) s = min(s, (1.0 - lumR) / dC.g);
        else if (dC.g < -0.0001) s = min(s, lumR / (-dC.g));
        if (dC.b > 0.0001) s = min(s, (1.0 - lumR) / dC.b);
        else if (dC.b < -0.0001) s = min(s, lumR / (-dC.b));
        vec3 regProjected = clamp(vec3(lumR) + dC * clamp(s, 0.0, 1.0), 0.0, 1.0);
        float projMix = mix(0.25, mix(0.08, 0.35, regDarkOpt), smoothstep(0.08, 0.16, regExtra));
        vec3 regMapped = mix(clamp(rawBase, 0.0, 1.0), regProjected, projMix);
        baseColor = mix(baseColor, regMapped, regMix);
      }
      #endif
      float holeTrans = is_dark ? min(transmittance, mix(0.295, 0.247, darkKneeW)) : transmittance;
      float ga = (u_through > 0.5) ? (1.0 - (1.0 - bgA) * clamp(holeTrans, 0.0, 1.0)) : 1.0;
      // Honor explicit chromatic tints (non-neutral) if a caller requests colored liquid glass
      #if MB_HAS_BUBBLE
      bool isTailBubble = (v_pad.w < -0.5);
      #else
      const bool isTailBubble = false;
      #endif
      float prominentT = smoothstep(0.81, 0.85, col.a);
      if (colChroma > 0.08 && col.a > 0.001) {
        float tintW = col.a <= 0.40
          ? col.a * 1.15
          : mix(0.46, 0.98, smoothstep(0.40, 0.58, col.a));
        vec3 prominentBase = mix(baseColor, col.rgb, tintW);
        float prominentGa = mix(ga, 1.0, tintW);
        #if MB_HAS_BUBBLE
        if (isTailBubble && prominentT < 0.999) {
          float tClear = 1.0 - smoothstep(0.54, 0.60, col.a);
          vec3 refChroma = refractColor - vec3(Y);
          vec3 clearGlass = clamp(col.rgb * (0.635 + 0.375 * clamp(Y, 0.0, 1.0)) + refChroma * 0.24, vec3(0.0), vec3(1.0));
          float regTintW = (col.a <= 0.65)
            ? clamp(col.a * (0.67 / 0.65), 0.0, 0.67)
            : mix(0.67, 0.99, clamp((col.a - 0.65) / 0.15, 0.0, 1.0));
          vec3 darkFrost = vec3(34.0 / 255.0) + refractColor * 0.59;
          vec3 lightFrost = vec3(253.0 / 255.0) * 0.525 + refractColor * 0.475;
          vec3 frostedBase = mix(darkFrost, lightFrost, smoothstep(0.20, 0.65, Y));
          vec3 regGlass = clamp(mix(frostedBase, col.rgb, regTintW) + refChroma * mix(0.14, 0.06, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), vec3(0.0), vec3(1.0));
          vec3 glassColor = mix(regGlass, clearGlass, tClear);
          float glassGa = mix(ga, 1.0, clamp(mix(regTintW, col.a * 1.40, tClear), 0.0, 1.0));
          baseColor = mix(glassColor, prominentBase, prominentT);
          ga = mix(glassGa, prominentGa, prominentT);
        } else
        #endif
        {
          baseColor = prominentBase;
          ga = prominentGa;
        }
      }
      float spot = 0.0;
      if (spot_raw > 0.5) {
        float q = spot_raw - 1.0;
        float qx = floor(q * 0.000244140625);
        float qy = q - qx * 4096.0;
        vec2 gp = v_rect.xy + vec2(qx * 0.5 - 256.0, qy * 0.5 - 256.0);
        float gr = max(min(v_rect.z, v_rect.w) * 1.5, 64.0);
        spot = 1.0 - smoothstep(gr * 0.1, gr, length(p - gp));
        float spotGain = (isTailBubble && colChroma > 0.08 && prominentT < 0.999) ? 0.16 : 0.08;
        baseColor = clamp(baseColor + vec3(spotGain * spot), 0.0, 1.0);
      }
      vec2 rn = vec2(0.0, 0.0);
      float tangency = 0.0;
      if (need_grad) {
        vec2 la = u_glight;
        rn = vec2(
          surfaceNormal.x * la.x + surfaceNormal.y * la.y,
          -surfaceNormal.x * la.y + surfaceNormal.y * la.x
        );
        tangency = abs(rn.x);
      }
      vec3 result = baseColor;
      #if MB_HAS_REG_LIQUID
      // (a) Inner bevel shadow (subtracts only transmittedColor; lightFacing = -rn.y)
      if (bevelShadowStr >= 0.001 && inward < 23.0) {
        float lightFacing = -rn.y;
        float shadowShift = 6.0 * lightFacing;
        float penumbra = 2.0 * shadowShift;
        float bevelLeading = penumbra > 0.001 ? smoothstep(0.0, penumbra, inward) : 1.0;
        float bevelFalloff = 1.0 - smoothstep(0.0, 16.0, inward - shadowShift);
        float wrappedFacing = smoothstep(0.0, 1.0, lightFacing * 0.5 + 0.5);
        float bevelDir = mix(1.0, wrappedFacing, 0.5);
        float bevelShadow = clamp(bevelLeading * bevelFalloff * bevelDir * bevelShadowStr, 0.0, 1.0);
        result = max(result - transmittedColor * bevelShadow, vec3(0.0));
      }
      #endif
      // (b) Glint (clear glass top/bottom specular rim + unified bevel wall for Glass::clear)
      float clearVeilC = smoothstep(0.005, 0.102, col.a);
      if (v_c2.x > 0.01 && inward < 6.0 && regMix < 0.999) {
        float glintProfile = mix(
                           clamp(1.0 - inward / 1.2, 0.0, 1.0) + 0.21 * clamp(1.0 - inward / 4.8, 0.0, 1.0),
                           clamp(1.0 - inward / 1.35, 0.0, 1.0) + 0.24 * clamp(1.0 - inward / 5.5, 0.0, 1.0),
                           clearVeilC);
        float dirLobe = pow(max(1.0 - tangency, 0.0), mix(0.85, 1.35, clearVeilC));
        float lobe = mix(mix(0.30, 0.08, clearVeilC), 1.0, dirLobe);
        #if MB_HAS_DROPLET
        float tabRimAmt = droplet * (isRoleTab ? clamp((abs(v_pad.z) - 0.04) / 0.12, 0.0, 1.0) : 0.0);
        float glintGain = max(0.58 * clearVeilC, 0.44 * tabRimAmt);
        #else
        float glintGain = 0.58 * clearVeilC;
        #endif
        float glint = clamp(v_c2.x * glintGain * lobe * glintProfile + spot * 0.08 * glintProfile, 0.0, 1.0) * (1.0 - regMix);
        float resLum = luma(result);
        vec3 glintTarget = vec3(glintLum) + result * glintFaceGain + (result - vec3(resLum)) * glintVib;
        result = clamp(mix(result, glintTarget, glint), 0.0, 1.0);
        ga = mix(ga, 1.0, glint);
      }
      float clrWallW = clearVeilC * (1.0 - regMix);
      if (clrWallW > 0.001 && inward < 4.0) {
        float clrAcross = pow(max(1.0 - rn.y * rn.y, 0.0), 1.8);
        float clrInvS = 1.0 / max(u_scale, 1.0);
        float clrW0 = mix(max(0.20, 0.50 * clrInvS), max(0.28, 0.75 * clrInvS), clrAcross);
        float clrL  = mix(0.06, 0.12, clrAcross);
        float clrCov = mb_bevel_cov(sd_px, u_scale, clrW0, clrL);
        float clrHair = clamp(clrCov / max(materialAlpha, 0.001), 0.0, 1.0) * clrAcross * clrWallW;
        if (clrHair > 0.001) {
          vec3 clrEnv = backdrop(p + surfaceNormal * 1.2);
          float clrBrightGate = smoothstep(0.55, 0.90, luma(clrEnv)) * 0.55;
          vec3 clrWall = pow(max(clrEnv, vec3(1e-6)), vec3(1.75)) * 0.695;
          result = mix(result, clrWall, clrHair * clrBrightGate);
        }
      }
      #if MB_HAS_REG_LIQUID
      if (regMix > 0.001) {
        float regDark = is_dark ? 1.0 : darkMixSaved;
        float regDarkRim = regDark * tintDarkEnv;
        float tintChroma = smoothstep(0.08, 0.16, colChroma);
        if (v_c2.x > 0.01 && inward < 12.0 && solidFade > 0.001) {
          float along = -rn.y;
          float lit = max(along, 0.0);
          float opp = max(-along, 0.0);
          float lit2 = lit * lit;
          float opp2 = opp * opp;
          float diagPos = max(rn.x * rn.y, 0.0) * 2.0;
          float diagNeg = max(-rn.x * rn.y, 0.0) * 2.0;
          float regLobe = 1.0 * (lit2 * lit2) + mix(0.96, 0.94, regDark) * (opp2 * opp2) + mix(0.22, 0.30, regDark) * (diagPos * diagPos) + mix(0.18, 0.24, regDark) * (diagNeg * diagNeg) + 0.06 * regDark;
          float regCore = exp(-max(0.0, inward - 0.15) / 0.55);
          float regTailLight = exp(-inward / 2.2);
          float regTailDark  = exp(-inward / 3.8);
          float regTail = mix(regTailLight, regTailDark, regDark);
          float resY = luma(result);
          float regEaseLight = 1.0 / max(1.0 - 0.75 * resY, 0.25);
          float regEase = mix(regEaseLight, pow(max(1.0 - resY, 0.0), 0.25), regDarkRim);
          float regRimGain = 1.0 * clamp(v_c2.x / 0.6, 0.0, 1.5);
          float regCoreW = mix(0.21, 0.24, regDark) * (1.0 - tintChroma);
          float regTailW = mix(0.030, 0.055, regDark) * (1.0 - tintChroma);
          float lipY = resY;
          if (inward < 3.0 && regDarkRim < 0.999 && tintChroma < 0.999) {
            vec2 tang = vec2(-surfaceNormal.y, surfaceNormal.x) * 3.0;
            vec3 lt1 = backdrop(sampleBase + disp + tang);
            vec3 lt2 = backdrop(sampleBase + disp - tang);
            float avgBgY = (Y + luma(lt1) + luma(lt2)) * (1.0 / 3.0);
            lipY = clamp(luma(emission) + clamp(avgBgY * (1.0 + lift * (1.0 - avgBgY)) * transmittance, 0.0, 1.0), 0.0, 1.0);
          }
          float brightLip = smoothstep(0.77, 0.92, lipY) * (1.0 - regDarkRim) * (1.0 - tintChroma);
          float lipProfile = exp(-max(0.0, inward - 0.70) / 0.55);
          float tailShort = (v_pad.w < -0.5) ? shortening : 1.0;
          float regRim = (regRimGain * regLobe * (regEase * (regCoreW * regCore + regTailW * regTail) + 0.72 * brightLip * lipProfile) + spot * 0.10 * regCore) * solidFade * regMix * tailShort;
          float regDarkEff = is_dark ? (1.0 - brightTSaved) : darkMixSaved;
          float extRimCoreMask = 1.0 - smoothstep(0.55, 0.95, inward);
          vec3 rimSrc = mix(refractColor, extRimEnv, extRimValid * extRimCoreMask * (1.0 - tintChroma));
          float rimSrcY = luma(rimSrc);
          vec3 rimSrcChroma = rimSrc - vec3(rimSrcY);
          float rimPeak = max(0.0, max(rimSrcChroma.r, max(rimSrcChroma.g, rimSrcChroma.b)));
          float extRimW = extRimValid * extRimCoreMask * (1.0 - tintChroma);
          vec3 rimTarget = clamp(vec3(1.0 - rimPeak * 0.25 * extRimW) + rimSrcChroma * mix(1.0, mix(1.12, 1.40, regDarkEff), extRimW), 0.0, 1.0);
          vec3 neutralRimRes = mix(result, rimTarget, clamp(regRim, 0.0, 1.0));
          float gaRim = mix(ga, 1.0, clamp(regRim, 0.0, 1.0));
          if (extRimValid > 0.001 && inward < 1.2 && tintChroma < 0.999) {
            float extRimGate = smoothstep(0.0, 0.6, v_c2.x);
            float extDiff = smoothstep(0.02, 0.18, length(extRimEnv - rawRefractColor));
            float extLip = exp(-inward / 0.28) * (1.0 - smoothstep(0.65, 1.05, inward));
            float extDir = mix(0.62, 1.0, min(abs(rn.y) * 1.15, 1.0));
            float extY = luma(extRimEnv);
            vec3 extCh = extRimEnv - vec3(extY);
            float lightLum = clamp(mix(0.985, extY, mix(0.24, 0.14, extBlurT)), 0.84, 0.985);
            vec3 lightD = extCh * mix(0.95, 0.55, extBlurT);
            float sL = 1.0;
            if (lightD.r > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.r); else if (lightD.r < -0.0001) sL = min(sL, lightLum / (-lightD.r));
            if (lightD.g > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.g); else if (lightD.g < -0.0001) sL = min(sL, lightLum / (-lightD.g));
            if (lightD.b > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.b); else if (lightD.b < -0.0001) sL = min(sL, lightLum / (-lightD.b));
            vec3 extReflLight = clamp(vec3(lightLum) + lightD * clamp(sL, 0.0, 1.0), 0.0, 1.0);
            float darkLum = clamp(extY * 1.28 + 0.16, 0.0, 0.90);
            vec3 darkD = extCh * mix(2.15, 2.75, extBlurT);
            float sD = 1.0;
            if (darkD.r > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.r); else if (darkD.r < -0.0001) sD = min(sD, darkLum / (-darkD.r));
            if (darkD.g > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.g); else if (darkD.g < -0.0001) sD = min(sD, darkLum / (-darkD.g));
            if (darkD.b > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.b); else if (darkD.b < -0.0001) sD = min(sD, darkLum / (-darkD.b));
            vec3 extReflDark = clamp(vec3(darkLum) + darkD * clamp(sD, 0.0, 1.0), 0.0, 1.0);
            vec3 extRefl = mix(extReflLight, extReflDark, regDarkEff);
            float extMixW = clamp(mix(mix(0.65, 0.52, extBlurT), mix(0.88, 0.86, extBlurT), regDarkEff) * extRimGate * extDir * extLip * extDiff * extRimValid * solidFade * regMix * (1.0 - tintChroma), 0.0, 0.90);
            neutralRimRes = mix(neutralRimRes, extRefl, extMixW);
            gaRim = mix(gaRim, 1.0, extMixW);
          }
          if (tintChroma > 0.001) {
            float stainedT = isTailBubble ? (1.0 - smoothstep(0.81, 0.85, col.a)) : 0.0;
            float lightEnv = smoothstep(0.45, 0.85, Y) * stainedT;
            float tintCore = exp(-inward / 0.80);
            float tintTail = exp(-inward / 3.2);
            float lightRimMask = mix(1.0, smoothstep(0.38, 0.65, inward) * 0.40, lightEnv);
            float tintRimAmt = clamp(regRimGain * regLobe * (0.95 * tintCore + 0.12 * tintTail) * solidFade * regMix * tailShort * lightRimMask, 0.0, 1.0);
            vec3 rLin = pow(max(result, vec3(0.0)), vec3(2.2));
            float brightTint = smoothstep(0.40, 0.70, resY);
            vec3 tintLit = pow(clamp(rLin * (1.0 + mix(1.05, 0.65, brightTint) * tintRimAmt) + vec3(mix(0.007, 0.002, brightTint) * tintRimAmt), vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
            #if MB_HAS_BUBBLE
            if (stainedT > 0.001) {
              float tReg = smoothstep(0.54, 0.62, col.a);
              float outerDarkW = (1.0 - smoothstep(0.28, 0.58, inward)) * lightEnv * solidFade * regMix;
              tintLit *= mix(1.0, 0.86, outerDarkW);
              float tintPeak = smoothstep(0.38, 0.62, inward) * exp(-max(0.0, inward - 0.65) / 0.55);
              float tintEdge = exp(-inward / 0.55);
              float rimProfile = mix(tintEdge, tintPeak, lightEnv);
              float rimStrength = mix(1.0, 0.82, lightEnv);
              float rimAmt = clamp(regRimGain * (regLobe * 0.68 + 0.10) * rimProfile * rimStrength * solidFade * regMix * stainedT * tailShort, 0.0, 0.68);
              vec3 specCol = clamp(col.rgb * mix(1.65, 1.45, tReg) + vec3(mix(0.24, 0.12, tReg)), vec3(0.0), vec3(1.0));
              tintLit = mix(tintLit, specCol, rimAmt);
            }
            #endif
            result = mix(neutralRimRes, tintLit, tintChroma);
            ga = mix(gaRim, mix(ga, 1.0, tintRimAmt), tintChroma);
          } else {
            result = neutralRimRes;
            ga = gaRim;
          }
        }
      }
      #endif
      #if MB_HAS_DROPLET
      if (isModernDrop) {
        float backdropLuma = clamp(Y, 0.0, 1.0);
        float brightBg = smoothstep(0.35, 0.75, backdropLuma);
        float liftGain = isRoleLoupe ? 0.020 : (isRoleTab ? 0.025 : (isRoleSeg ? 0.014 : 0.098));
        vec3 dropRes = clamp(refractColor + vec3(liftGain * pressAmt * (1.0 - backdropLuma)), 0.0, 1.0);
        float domeScale = clamp(v_rect.w / 38.4, 0.80, 1.35);
        float sizeGate = smoothstep(28.0, 36.0, v_rect.w);
        float roleVol = isRoleLoupe ? 0.0 : (isRoleSeg ? 0.65 : (isRoleTab ? mix(0.32, 0.30, brightBg) : 1.0));
        float upperFace = smoothstep(-0.15, 0.85, -surfaceNormal.y);
        float qTop = (inward - 8.5 * domeScale) / (6.2 * domeScale);
        float topEnv = exp(-qTop * qTop) * upperFace * smoothstep(0.55, 1.80, inward);
        dropRes *= (1.0 - mix(0.20, 0.082, brightBg) * roleVol * sizeGate * pressAmt * topEnv);
        float sideArc = pow(max(abs(surfaceNormal.x), 0.0), 1.6);
        float sideEnv = exp(-max(inward - 1.5, 0.0) / 4.2) * smoothstep(0.25, 1.20, inward);
        dropRes *= (1.0 - mix(0.16, 0.065, brightBg) * (isRoleLoupe ? 0.0 : (isRoleSeg ? 0.55 : (isRoleTab ? mix(0.25, 0.28, brightBg) : 1.0))) * sizeGate * pressAmt * sideArc * sideEnv);
        float lowerFace = smoothstep(0.10, 0.85, surfaceNormal.y);
        float lowEnv = exp(-max(inward - 2.0, 0.0) / 5.5) * smoothstep(0.50, 1.60, inward);
        dropRes = clamp(dropRes + vec3(mix(0.032, 0.025, brightBg) * lowerFace * lowEnv * (isRoleLoupe ? mix(0.65, 0.45, brightBg) : (isRoleSeg ? 0.45 : (isRoleTab ? mix(0.30, 0.60, brightBg) : 1.0))) * sizeGate * pressAmt), 0.0, 1.0);
        // iOS 27 3D crystal dome volume for lifted tab lens (1.4..13.5pt bevel wall + lower caustic; flat center >= 18pt):
        // silky translucent thickness shading strictly in the 1.4..13.5pt bevel wall + luminous lower caustic bounce;
        // flat center plateau (>= 18pt) stays 100% pure optical transparent glass (zero brightness shift, midDiff == 0).
        if (isRoleTab && tabRimS > 0.001 && pressAmt > 0.001 && inward < 14.0) {
          float wallBand = smoothstep(1.4, 4.2, inward) * (1.0 - smoothstep(8.2, 13.5, inward));
          float dirShade = mix(0.38, 1.0, smoothstep(-0.55, 0.75, -surfaceNormal.y) * 0.62 + 0.38 * abs(surfaceNormal.x));
          dropRes *= (1.0 - mix(0.14, 0.036, brightBg) * wallBand * dirShade * pressAmt * tabRimS);
          float botGlow = smoothstep(0.15, 0.90, surfaceNormal.y) * smoothstep(0.8, 2.6, inward) * (1.0 - smoothstep(5.0, 11.0, inward));
          dropRes = clamp(dropRes + vec3(mix(0.044, 0.026, brightBg) * botGlow * pressAmt * tabRimS), 0.0, 1.0);
        }
        // Stage A: Razor-thin inner 3D crystal specular rim (0.9pt crisp white crescent)
        bool isThinLens = isRoleTab || isRoleLoupe;
        if (pressAmt > 0.001 && inward < 12.0) {
          float litTop = max(-surfaceNormal.y, 0.0);
          float litBot = max(surfaceNormal.y, 0.0);
          float lobeFloor = isRoleTab ? mix(0.10, 0.28, tabRimS) : (isRoleLoupe ? 0.14 : 0.05);
          float dirLobe = 0.96 * (litTop * litTop * litTop) + 1.00 * (litBot * litBot * litBot) + lobeFloor;
          float rimStart = isRoleSw ? 0.60 : 0.45;
          float rimPeak  = isRoleSw ? 0.95 : 0.75;
          float rimRise = smoothstep(rimStart, rimPeak, inward);
          float rimInset = max(inward - rimPeak, 0.0);
          float rimEnv = rimRise * (0.90 * exp(-rimInset / 0.36) + 0.12 * exp(-rimInset / 1.15));
          float tabRimBoost = isRoleTab ? mix(0.28, 0.52, tabRimS) : (isRoleLoupe ? 0.34 : 0.24);
          float tabRimBright = isRoleTab ? mix(0.34, 0.58, tabRimS) : (isRoleLoupe ? 0.34 : 0.14);
          float rimStr = mix(tabRimBoost, tabRimBright, brightBg) * dirLobe * rimEnv * pressAmt;
          dropRes = mix(dropRes, vec3(1.0), clamp(rimStr, 0.0, 1.0));
        }
        // Stage B: Slim Apple-exact closed-form analytic 3D bevel wall (precision pearl-silver lip Y~214 on light, never thick black border)
        float across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.35);
        float invS = 1.0 / max(u_scale, 1.0);
        float hsWall = clamp(halfMinor / 19.2, 0.72, 1.25);
        float w0_top = (isRoleSw ? 0.30 : (isThinLens ? mix(0.18, 0.20, brightBg) : 0.24)) * hsWall;
        float w0_side = isThinLens ? max(0.24 * hsWall, 0.95 * invS) : max(0.52 * hsWall, 1.55 * invS);
        float w0_eff = mix(w0_top, w0_side, across);
        float L_eff  = (isThinLens ? mix(mix(0.08, 0.13, across), mix(0.10, 0.13, across), brightBg) : mix(0.12, 0.42, across)) * hsWall;
        float wallCov = mb_bevel_cov(sd_px, u_scale, w0_eff, L_eff);
        float wallRaw = clamp(wallCov / max(materialAlpha, 0.001), 0.0, 1.0);
        float wallBlend = wallRaw * (isThinLens ? 0.82 : 0.94) * pressAmt;
        if (wallBlend > 0.001) {
          vec3 envBg = backdrop(p + surfaceNormal * 1.2);
          float envY = luma(envBg);
          float envChroma = max(envBg.r, max(envBg.g, envBg.b)) - min(envBg.r, min(envBg.g, envBg.b));
          float brightEnv = smoothstep(0.35, 0.75, envY);
          float satEnv = smoothstep(0.10, 0.35, envChroma);
          float wallMix = isThinLens ? (wallRaw * mix(mix(0.62, 0.56, tabRimS), mix(0.92, 0.76, tabRimS), brightEnv) * pressAmt) : wallBlend;
          float tabMulDark = mix(0.50, 0.62, tabRimS);
          float tabMulBright = mix(mix(0.79, 0.72, across), mix(0.84, 0.79, across), tabRimS);
          float neutralMul = isThinLens ? mix(tabMulDark, tabMulBright, brightEnv) : mix(0.26, mix(0.80, 0.72, across), brightEnv);
          vec3 neutralTint = envBg * neutralMul;
          vec3 satTint = pow(max(envBg, vec3(0.0001)), vec3(1.25)) * mix(0.72, 0.84, isRoleTab ? tabRimS : 0.0);
          dropRes = mix(dropRes, mix(neutralTint, satTint, satEnv), wallMix);
        }
        // Stage C: Segmented prismatic edge dispersion AFTER Stage B
        if (!isRoleLoupe && pressAmt > 0.001 && inward < 12.0 && abs(v_pad.z) > 0.005) {
          float chromaGate = smoothstep(0.005, 0.04, abs(v_pad.z));
          float pBand = smoothstep(0.45, 0.75, inward) * (1.0 - smoothstep(1.35, 2.20, inward)) * pressAmt * chromaGate * (1.0 - tabRimS);
          float hw = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
          vec3 pDark = mix(vec3(-0.025, 0.015, 0.045), vec3(0.048, 0.012, -0.032), hw);
          vec3 pLight = mix(vec3(-0.085, 0.0, 0.0), vec3(-0.015, -0.075, -0.135), hw);
          vec3 pAdd = mix(pDark, pLight, brightBg);
          dropRes = clamp(dropRes + pAdd * pBand, 0.0, 1.0);
        }
        result = mix(result, dropRes, droplet);
      } else if (is_drop) {
        float backdropLuma = clamp(Y, 0.0, 1.0);
        float brightBg = smoothstep(0.35, 0.75, backdropLuma);
        float liftGain = isRoleTab ? 0.025 : (isRoleSeg ? 0.008 : 0.101);
        float lensLift = liftGain * pressAmt * (1.0 - backdropLuma) * (1.0 - dropHairline);
        result = clamp(result + vec3(lensLift), 0.0, 1.0);
        float domeScale = clamp(v_rect.w / 38.0, 0.85, 1.35);
        float sizeGate = smoothstep(28.0, 36.0, v_rect.w);
        float upperFace = smoothstep(0.0, 0.75, -surfaceNormal.y);
        float qDome = (inward - 9.2 * domeScale) / (5.6 * domeScale);
        float domeEnv = exp(-qDome * qDome) * upperFace * smoothstep(0.65, 1.85, inward);
        float domeStr = mix(0.196, 0.086, brightBg) * sizeGate;
        result *= (1.0 - domeStr * domeEnv * pressAmt);
        float lightSh = smoothstep(0.75, 1.80, inward) * (1.0 - smoothstep(4.5, 8.5, inward))
                      * upperFace * brightBg * sizeGate;
        result *= (1.0 - 0.032 * lightSh * pressAmt);
        if (pressAmt > 0.001 && inward < 12.0) {
          float along = surfaceNormal.y;
          float lit = max(along, 0.0);
          float opp = max(-along, 0.0);
          float lobe = 1.0 * (lit * lit * lit) + 1.0 * (opp * opp * opp) + 0.14;
          float insetPt = max(0.0, inward - 0.60);
          float core = exp(-insetPt / 0.48);
          float shoulder = exp(-insetPt / 1.8);
          float ease = pow(max(1.0 - clamp(luma(result), 0.0, 1.0), 0.0), 0.30);
          float rimGain = isRoleSeg ? 0.85 : (isRoleTab ? 0.75 : 1.0);
          float rimLight = pressAmt * rimGain * lobe * ease * (0.205 * core + 0.025 * shoulder) * (1.0 - dropHairline);
          result = mix(result, vec3(1.0), clamp(rimLight, 0.0, 1.0));
        }
        if (isRoleSeg && pressAmt > 0.01) {
          float prismBand = smoothstep(0.40, 0.80, inward) * (1.0 - smoothstep(1.15, 1.85, inward))
                          * (1.0 - dropHairline) * pressAmt;
          if (prismBand > 0.001) {
            float hW = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
            vec3 rawD = mix(vec3(-0.045, 0.015, 0.030), vec3(0.075, -0.015, -0.060), hW);
            vec3 darkPrism = (rawD - vec3(luma(rawD))) * 0.60 * prismBand;
            vec3 lightPrism = mix(vec3(-0.068, 0.0, 0.0), vec3(-0.055, -0.148, -0.188), hW) * prismBand;
            vec3 pD = mix(darkPrism, lightPrism, brightBg);
            float sP = 1.0;
            if (pD.r > 0.0001) sP = min(sP, (1.0 - result.r) / pD.r); else if (pD.r < -0.0001) sP = min(sP, result.r / (-pD.r));
            if (pD.g > 0.0001) sP = min(sP, (1.0 - result.g) / pD.g); else if (pD.g < -0.0001) sP = min(sP, result.g / (-pD.g));
            if (pD.b > 0.0001) sP = min(sP, (1.0 - result.b) / pD.b); else if (pD.b < -0.0001) sP = min(sP, result.b / (-pD.b));
            result = clamp(result + pD * clamp(sP, 0.0, 1.0), 0.0, 1.0);
          }
        }
        if (dropHairline > 0.001) {
          float across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.75);
          float shadeTB = mix(0.047, 0.161, brightBg);
          float shadeEnds = mix(0.063, 0.239, brightBg);
          float shade = mix(shadeTB, shadeEnds, across) * pressAmt;
          result = max(result - vec3(shade * dropHairline), vec3(0.0));
        }
      }
      #endif
      result = clamp(result + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
      // (c) External dark contour (iOS 27.0: Regular controls place their bevel contour strictly outside the silhouette so circles keep full geometric width)
      float extUseCov = ext_cov;
      float contourDir = mix(1.0, tangency, contourDirAmt);
      #if MB_HAS_REG_LIQUID
      if (outward > -0.5 && regMix > 0.001 && solidFade > 0.001) {
        float extAcross = pow(max(1.0 - rn.y * rn.y, 0.0), mix(1.6, 2.2, regDarkContour));
        float extRegDir = mix(mix(0.30, 1.0, extAcross), extAcross, regDarkContour);
        float extW0 = mix(0.28, 0.36, extAcross);
        float extL  = mix(0.08, 0.14, extAcross);
        float regExtCov = mb_bevel_cov(outward, u_scale, extW0, extL);
        extUseCov = mix(ext_cov, regExtCov, regMix);
        contourDir = mix(contourDir, extRegDir, regMix);
      }
      #endif
      float extTintSuppress = isTailBubble ? mix(1.0 - smoothstep(0.08, 0.16, colChroma), 1.0, prominentT) : 1.0;
      float extA = extUseCov * contourStr * contourDir * extTintSuppress * v_c2.w;
      float visA = materialAlpha * v_c2.w;
      if (u_through > 0.5) ga = max(ga, max(result.r, max(result.g, result.b)));
      o = vec4(result * visA, clamp(visA * ga + extA, 0.0, 1.0));
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 8
    if (kind == 8) {
      vec4 s_rr = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      float d = sd_rr(p, v_rect, s_rr);
      float materialAlpha = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (materialAlpha < 0.005) discard;
      float halfMinor = max(min(v_rect.z, v_rect.w) * 0.5, 1.0);
      float inward = max(-d, 0.0);
      float rawBevel = max(v_c2.y, 0.0);
      float rawAmount = max(v_c2.z, 0.0);
      float lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
      float bevel = rawBevel * lensScale;
      float amount = rawAmount * lensScale;
      vec2 disp = vec2(0.0, 0.0);
      if (inward < bevel && bevel > 0.001 && amount > 0.001) {
        float e = 0.5;
        vec2 grad = vec2(
          sd_rr(p + vec2(e, 0.0), v_rect, s_rr) - sd_rr(p - vec2(e, 0.0), v_rect, s_rr),
          sd_rr(p + vec2(0.0, e), v_rect, s_rr) - sd_rr(p - vec2(0.0, e), v_rect, s_rr)
        ) / (2.0 * e);
        float gradLen = length(grad);
        vec2 surfaceNormal = gradLen > 0.0001 ? grad / gradLen : vec2(0.0, 0.0);
        float shortening = sqrt(clamp(gradLen, 0.0, 1.0));
        float bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
        // Sharp optical contour lenses (blur == 0, e.g. lifted tab lens icons) use a strictly monotonic quadratic
        // profile (max |dmag/dinw| = 2*amount/bevel < 1) so thin icon strokes magnify smoothly along the glass contour
        // without ever folding backwards or detaching at inward -> 0; defocused morph lenses keep the spherical curve.
        float curve = (v_p.w <= 0.05) ? (bevelX * bevelX) : (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0)));
        float mag = amount * curve * shortening;
        disp = surfaceNormal * (-mag);
      }
      vec2 uv = (p + disp) * u_map.xy + u_map.zw;
      vec4 fg = vec4(0.0);
      if (uv.x >= u_uvc.x && uv.x <= u_uvc.z && uv.y >= u_uvc.y && uv.y <= u_uvc.w) {
        fg = texture(u_bd, uv);
      }
      o = fg * (materialAlpha * col.a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 2 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 16
    vec2 hs = v_rect.zw * 0.5;
    vec2 c = v_rect.xy + hs;
    // worked out as near the curve as its cover, its edge or its blur reaches
    float band = 1.0 + 2.0 / u_scale + (kind == 2 ? max(v_p.w, 0.5) : max(v_p.z, 0.0));
    // (its corner by p: v_rr, each its own)
    vec2 local_q = axis_aligned && (kind == 4 || (u_blur_layer && (kind == 0 || kind == 2)))
        ? local_px / u_scale - hs : p - c;
    float rad = mb_corner_of(local_q, v_rr);
    float d = mb_sd_box(local_q, hs, rad, band);
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5
    bool tail_05 = (kind == 0 || kind == 5) && v_pad.w < -0.5 && v_pad.w > -2.5 && v_pad.y == 0.0 && v_pad.z == 0.0;
    vec4 s_rr0 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
    if (tail_05) {
      d = sd_bubble_shape(p, v_rect, s_rr0, v_pad.w);
    } else if ((kind == 0 && v_pad.w >= 0.0) || kind == 5) {
      d = notch_cut(d, p, v_rect, v_pad);
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 4
    if (kind == 4) {
      vec2 uv = v_c2.xy + clamp(axis_aligned ? local_px / size_px : (p - v_rect.xy) / v_rect.zw, 0.0, 1.0) * v_c2.zw;
      vec2 dudx = (axis_aligned ? dFdx(vec2(gl_FragCoord.x, u_top - gl_FragCoord.y)) / max(size_px, 1e-6) : dFdx(p) / max(v_rect.zw, 1e-6)) * v_c2.zw;
      vec2 dudy = (axis_aligned ? dFdy(vec2(gl_FragCoord.x, u_top - gl_FragCoord.y)) / max(size_px, 1e-6) : dFdy(p) / max(v_rect.zw, 1e-6)) * v_c2.zw;
      vec4 pic = mb_sample_pic(clamp(uv, 0.0, 1.0), dudx, dudy);
      float edge = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (v_pad.z > 0.5) {
        // Only picture edges inside the frame cut it; the frame's clip covers shared edges once.
        vec2 size = v_rect.zw / v_c2.zw, lo = v_rect.xy - v_c2.xy * size, hi = lo + size;
        vec2 a = lo - p, b = p - hi;
        if (axis_aligned) { a = -v_c2.xy * size - local_px / u_scale; b = local_px / u_scale - (1.0 - v_c2.xy) * size; }
        if (v_c2.x >= 0.0) a.x = -1e9; if (v_c2.y >= 0.0) a.y = -1e9;
        if (v_c2.x + v_c2.z <= 1.0) b.x = -1e9; if (v_c2.y + v_c2.w <= 1.0) b.y = -1e9;
        vec2 q = max(a, b);
        float pd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
        pic *= v_pad.w * clamp(0.5 - pd * u_scale, 0.0, 1.0);
        pic += vec4(col.rgb * v_pad.y, v_pad.y) * (1.0 - pic.a);
        if (v_pad.x < 0.5 && max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) <= 0.0 &&
            max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0 &&
            all(greaterThanEqual(v_clip.xy, v_rect.xy)) && all(lessThanEqual(v_clip.zw, v_rect.xy + v_rect.zw))) edge = 1.0;
      } else if (v_pad.z < -0.5) {
        // Template alpha-mask tint (matches pixels::tinted / SwiftUI .renderingMode(.template)).
        pic = vec4(col.rgb * pic.a, pic.a);
      } else if (v_p.z > 0.0) {
        // the edge it took in (view_host.pion picture_take_ring: p.z its width, col.rgb its colour, pad.y its alpha):
        // over it inside its box, both cut once by its one outer edge below, no a (1 - a) of it left at that edge
        float inner = clamp(0.5 - (d + v_p.z) * u_scale, 0.0, 1.0);
        vec4 bc = vec4(col.rgb, 1.0) * v_pad.y;
        pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
      } else {
        pic.rgb *= col.rgb;
      }
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0
    if (kind == 17) {
      vec2 lp = v_ramp.xy;
      vec2 sz = max(v_p.zw, vec2(1e-6));
      vec2 lhs = sz * 0.5;
      vec2 lq = lp - lhs;
      vec4 r4 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      float kband = v_pad.z > 0.0 ? v_pad.z : 1e9;
      float ld = mb_sd_box(lq, lhs, mb_corner_of(lq, r4), kband);
      float fw = max(length(vec2(dFdx(ld), dFdy(ld))), 1e-4);
      float edge = clamp(0.5 - ld / fw, 0.0, 1.0);
      vec2 uv_raw = v_c2.xy + (lp / sz) * v_c2.zw;
      vec2 uv = v_c2.xy + clamp(lp / sz, 0.0, 1.0) * v_c2.zw;
      vec2 dudx = dFdx(uv_raw);
      vec2 dudy = dFdy(uv_raw);
      vec4 pic = textureGrad(u_img, clamp(uv, 0.0, 1.0), dudx, dudy);
      pic.rgb *= col.rgb;
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 2
    if (kind == 2) {
      // inside its box alone (c2.x below 0, CSS's inset box-shadow): what lies outside the hole its edge makes (moved
      // by c2.yz, pulled in by c2.w, its corners less c2.w) inside the box, blurred by p.w (0: a sharp edge, the
      // box's cover less the hole's, so an edge the hole shares with the box leaves nothing)
      if (v_c2.x < -0.5) {
        vec2 q = local_q - v_c2.yz;
        vec2 hh = max(hs - vec2(v_c2.w), vec2(0.0));
        float r0 = mb_corner_of(q, v_rr); float hr_abs = max(abs(r0) - v_c2.w, 0.0); float hr = r0 < 0.0 ? -hr_abs : hr_abs;
        float inb = clamp(0.5 - d * u_scale, 0.0, 1.0);
        float sa = v_p.w > 0.0 ? inb * (1.0 - mb_shadow(q, hh, hr, v_p.w))
                               : max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u_scale, 0.0, 1.0), 0.0);
        o = vec4(col.rgb, 1.0) * col.a * sa;
        return;
      }
      // as Core Animation's: the shape blurred, sigma its radius (corner.sl mb_shadow)
      float a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
      // glass's: only outside its box (c2.y above it)
      if (v_c2.x > 0.5) {
        vec2 q = local_q + vec2(0.0, v_c2.y);
        float db = mb_sd_box(q, hs, mb_corner_of(q, v_rr), band);
        a *= clamp(0.5 + db * u_scale, 0.0, 1.0);
      }
      o = vec4(col.rgb, 1.0) * col.a * a;
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 16
    float a = clamp(0.5 - d * u_scale, 0.0, 1.0);
    #if ONE_KIND < 0 || ONE_KIND == 16
    // Plain non-adaptive kind-0 boxes share ONE_KIND=16 on the base VS; gate the gradient path on the instance's
    // real kind in v_p.y so kind-0 instances fall through to the fill/border/hollow path below.
    if (kind == 16 && int(v_p.y + 0.5) == 16) {
      // a linear gradient (CSS's): col at its start, c2 at its end, along pad.yz through its middle, as long as its
      // corners need; mixed premultiplied, dithered as it is written to 8 bits (corner.sl mb_dither)
      vec2 gd = v_pad.yz / max(length(v_pad.yz), 1e-6);
      float gt = clamp(dot(p - c, gd) / max(abs(v_rect.z * gd.x) + abs(v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
      vec4 gf = mix(vec4(col.rgb, 1.0) * col.a, vec4(v_c2.rgb, 1.0) * v_c2.a, gt);
      gf.rgb = clamp(gf.rgb + vec3(mb_dither(p * u_scale) * gf.a / 255.0), vec3(0.0), vec3(gf.a));
      o = gf * a;
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 5
    if (kind == 5) {
      // frosted: the blurred copy, saturated, the tint over it; the rim (a hairline inside the edge, the top left lit,
      // the foot and right less), 0.5 wide
      bool prog_glass = (v_pad.z < -0.5);
      vec3 g3 = backdrop(p);
      // UIScrollEdgeEffect.soft's veil and saturation follow its mask, Core Animation's easeInEaseOut
      // (cubic-bezier(0.42, 0, 0.58, 1)) closed form within 1/255: 0.52 smoothstep + 0.48 smootherstep, to the 0.92
      float f_clamped = clamp(fade_r, 0.0, 1.0);
      float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
      float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
      float m_soft = 0.52 * s3 + 0.48 * s5;
      float soft_w = pow(max(m_soft, 0.0), 0.92);
      float ps = prog_glass ? soft_w : 1.0;
      float sat = prog_glass ? mix(1.0, v_p.z, ps) : v_p.z;
      g3 = max(mix(vec3(luma(g3)), g3, sat), 0.0);
      float ta = prog_glass ? (col.a * soft_w) : col.a;
      g3 = g3 * (1.0 - ta) + col.rgb * ta;
      if (v_c2.x + v_c2.y + v_c2.z > 0.0) {
        float edge = clamp(0.5 + (d + 0.5) * u_scale, 0.0, 1.0);
        float lit = clamp(0.5 + (tail_05 ? sd_bubble_shape(p - 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p - 0.5, v_rect, v_rr), p - 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
        float back = clamp(0.5 + (tail_05 ? sd_bubble_shape(p + 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p + 0.5, v_rect, v_rr), p + 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
        g3 = mix(g3, vec3(1.0), v_c2.x * edge);
        g3 = mix(g3, vec3(1.0), v_c2.y * lit);
        g3 = mix(g3, vec3(1.0), v_c2.z * back);
      }
      // dithered as it is written to 8 bits, so its slopes do not band (corner.sl mb_dither)
      g3 += mb_dither(p * u_scale) * ps / 255.0;
      float edge_a = prog_glass ? smoothstep(0.0, 0.04, fade_r) : 1.0;
      o = vec4(g3, 1.0) * (a * v_c2.w * edge_a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 16
    vec4 fill = vec4(col.rgb, 1.0) * col.a;
    if (v_p.z > 0.0) {
      float inner = clamp(0.5 - (d + v_p.z) * u_scale, 0.0, 1.0);
      if (v_c2.a < 0.0) {
        float ra = min(-v_c2.a, 1.0);
        float denom = 1.0 - a * (1.0 - inner) * cover * ra;
        o = (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) ? fill * min((a * inner) / denom, 1.0 / cover) : vec4(0.0);
        return;
      }
      vec4 bc = vec4(v_c2.rgb, 1.0) * v_c2.a;
      fill = mix(bc, fill, inner);
    }
    o = fill * a;
    #endif
    #endif
    #endif
  }
  #if (ONE_KIND < 0 || ONE_KIND == 4) && !defined(MB_PLAIN_CLIP) && !defined(MB_ROUND_CLIP)
  float reveal_cover(vec2 cp, vec2 at_p) {
    vec2 center = 0.5 * (v_oclip.xy + v_oclip.zw);
    float core_r = -v_orc.x;
    float band_w = max(core_r * (-v_ors.x), 1.0 / u_scale);
    float t = clamp((length(cp - center) - core_r) / band_w, 0.0, 1.0);
    float cov = t * t * (3.0 - 2.0 * t);
    if (t > 0.0 && t < 1.0) {
      vec2 px = at_p * u_scale;
      float guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
      cov += mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    return cov;
  }
  #endif
  // cut to its square, hard; then to its rounded rects, covered as edges are
  void main() {
    v_p = v_packed;
    float fade_mask = floor(v_packed.y / 32.0);
    v_p.y -= fade_mask * 32.0;
    vec2 sm0 = unpackSnorm2x16(v_rs_ors.x), sm1 = unpackSnorm2x16(v_rs_ors.y);
    vec2 sm2 = unpackSnorm2x16(v_rs_ors.z), sm3 = unpackSnorm2x16(v_rs_ors.w);
    v_rs = vec4(sm0.x, sm1.x, sm2.x, sm3.x);
    v_ors = vec4(sm0.y, sm1.y, sm2.y, sm3.y);
    vec2 at_p = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) / u_scale + u_origin;
    vec2 p = at_p, cp = at_p;
    float rl = dot(v_rot.xy, v_rot.xy);
    if (rl > 0.5) {
      vec2 cs = rl > 2.0 ? v_rot.xy * 0.5 : v_rot.xy;
      vec2 d = at_p - v_rot.zw;
      p = v_rot.zw + vec2(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = rl > 2.0 ? at_p : p;
    }
    float cover = 1.0;
    // cut to its square, hard; then to its rounded rects, covered as edges are
    if (cp.x < v_clip.x || cp.y < v_clip.y || cp.x > v_clip.z || cp.y > v_clip.w) discard;
  #ifdef MB_PLAIN_CLIP
    bool rounded = max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0;
    // The VS may have cleared all four radii. Where one remains, even a straight side has coverage.
    if (rounded) {
      float d = mb_sd_clip(cp, v_rclip, vec4(0.0), vec4(0.0), 1.0 + 2.0 / u_scale);
      cover = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (cover <= 0.0) discard;
    }
  #elif defined(MB_COMPACT) && !defined(MB_ROUND_CLIP)
    for (int i = 0; i < 2; ++i) {
      bool inner = i == 0;
      vec4 r = inner ? v_rc : v_orc;
      bool positive = max(max(r.x, r.y), max(r.z, r.w)) > 0.0;
      bool exclude = !inner && !positive && min(min(r.x, r.y), min(r.z, r.w)) < 0.0;
      #if ONE_KIND < 0 || ONE_KIND == 4
      if (exclude && v_ors.x < 0.0 && v_ors.x > -0.5) {
        cover *= reveal_cover(cp, at_p);
        if (cover <= 0.0) discard;
      } else
      #endif
      if (positive || exclude) {
        float a = clip_cover(cp, inner ? v_rclip : v_oclip, positive ? r : -r, inner ? v_rs : v_ors, u_scale);
        cover *= exclude ? (1.0 - a) : a;
        if (cover <= 0.0) discard;
      }
    }
  #else
    if (max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0) {
    #ifdef MB_ROUND_CLIP
      cover = clip_cover(cp, v_rclip, v_rc, vec4(0.0), u_scale);
    #else
      cover = clip_cover(cp, v_rclip, v_rc, v_rs, u_scale);
    #endif
      if (cover <= 0.0) discard;
    }
    #ifndef MB_ROUND_CLIP
    // and by the clip outside it, where it has one (positive orc: intersection; negative orc: rounded exclusion)
    bool orc_pos = max(max(v_orc.x, v_orc.y), max(v_orc.z, v_orc.w)) > 0.0;
    bool orc_neg = !orc_pos && min(min(v_orc.x, v_orc.y), min(v_orc.z, v_orc.w)) < 0.0;
    #if ONE_KIND < 0 || ONE_KIND == 4
    if (orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      cover *= reveal_cover(cp, at_p);
      if (cover <= 0.0) discard;
    } else
    #endif
    if (orc_pos || orc_neg) {
      float oc = clip_cover(cp, v_oclip, orc_pos ? v_orc : -v_orc, v_ors, u_scale);
      cover *= orc_pos ? oc : (1.0 - oc);
      if (cover <= 0.0) discard;
    }
    #endif
  #endif
    // and faded out towards a cut, each pixel by where it is (scene.pion 52-59)
    int kind = (MB_SINGLE_LIQUID != 0) ? 6 : (ONE_KIND >= 0 ? ONE_KIND : int(v_p.y + 0.5));
    bool prog_glass = (kind == 5 && v_pad.z < -0.5);
    float fade_r = 1.0;
    if (kind != 17) {
      vec4 ramp = clamp(v_ramp, 0.0, 1.0);
      bvec4 eased = notEqual(ivec4(int(fade_mask)) & ivec4(1, 2, 4, 8), ivec4(0));
      bool in_smooth = false;
      if (!prog_glass && any(eased)) {
        // A zero ramp discards below. Ignore completed smooth edges beside a linear ramp.
        in_smooth = any(lessThan(mix(vec4(1.0), ramp, eased), vec4(1.0)));
        // 1 - u^3 (4 - 3u), u = 1 - t: flat to C2 where it leaves whole, steepest at t = 1/3, flat (C1) at the cut
        vec4 rq = 1.0 - ramp;
        ramp = mix(ramp, 1.0 - rq * rq * rq * (4.0 - 3.0 * rq), eased);
      }
      fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
      if (fade_r <= 0.0) discard;
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 4 || ONE_KIND == 16
      // Plain boxes share ONE_KIND=16 with gradients. Check the actual instance: boxes and pictures, not gradients.
      // Cross the Bayer phases so each 16px row and column has zero mean in window pixels.
      int dk = int(v_p.y + 0.5);
      if (in_smooth && (dk == 0 || dk == 4)) {
        vec2 px = at_p * u_scale;
        float guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
        fade_r += mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
  #endif
      if (!prog_glass) {
        cover *= fade_r;
        if (cover <= 0.0) discard;
      }
    }
    shade(p, fade_r, cover);
    o *= cover;
  }`,Wf=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,Kf=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_rot;
  flat in vec4 v_rect;
  flat in vec4 v_color;
  flat in vec4 v_clip;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
  uniform vec2 u_origin;
  out vec4 o;
  void main() {
    vec2 p = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) / u_scale;
    if (p.x < v_clip.x || p.y < v_clip.y || p.x > v_clip.z || p.y > v_clip.w) discard;
    vec2 hs = v_rect.zw * 0.5;
    vec2 q = abs(u_blur_layer ? (vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) - v_rot.zw) / u_scale - hs : p - (v_rect.xy + hs)) - hs;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    o = (vec4(v_color.rgb, 1.0) * v_color.a) * clamp(0.5 - d * u_scale, 0.0, 1.0);
  }`,M1=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,k1=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${Td}
  ${w1}
  #endif
  // The backdrop's passes: u_a.xy the source's texel, u_a.z 1 halving (dual Kawase's down), 2 a Gaussian along u_b.zw
  // of deviation u_a.w (texels), 7 that Gaussian both ways at once, 8 two halvings at once; u_b.xy the last texel's
  // centre of what the source holds
  uniform highp sampler2D u_src;
  #if POST_MODE == 0 || POST_MODE == 4
  uniform highp sampler2D u_lv1;
  uniform highp sampler2D u_lv2;
  #endif
  #if POST_MODE == 0 || POST_MODE == 4 || POST_MODE == 5
  uniform highp sampler2D u_lv3;
  #endif
  uniform vec4 u_a;
  uniform vec4 u_b;
  #if POST_MODE == 0 || POST_MODE == 3 || POST_MODE == 4 || POST_MODE == 5 || POST_MODE == 7
  uniform vec4 u_c[9];
  #endif
  out vec4 o;
  #if POST_MODE == 0 || POST_MODE == 4
  // A progressive blur's look at deviation target_px (whole-size pixels) from its levels: u_src whole size, u_lv1..3
  // each Gaussian to sp^(j/k); under lv1's an exact 3x3 / 7x7 Gaussian of u_src going over to lv1, above it between
  // the levels by the log of the deviation, at sp or more the top level itself
  vec4 mb_prog_pyr(vec2 fc, vec4 m0, vec4 m1, vec4 m2, vec4 m3, float sp, float kf, float target_px) {
    int ki = int(kf + 0.5);
    if (target_px >= sp) {
      if (ki <= 1) return texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
      if (ki == 2) return texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
      return texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw));
    }
    float sig1 = pow(sp, 1.0 / kf);
    if (target_px <= sig1 || kf <= 1.05) {
      vec2 uv0_min = m0.xy * 0.5, uv0_max = m0.zw;
      vec2 c_uv = fc * m0.xy;
      vec4 g_small;
      if (target_px <= 0.01) {
        g_small = texture(u_src, clamp(c_uv, uv0_min, uv0_max));
      } else if (target_px <= 0.55) {
        // Exact separable 3x3 Gaussian via 2x2 bilinear taps (center weight 0.5 split across +-o1)
        float inv2 = -0.5 / (target_px * target_px);
        float w1 = exp(inv2);
        float o1 = w1 / (0.5 + w1);
        vec2 ox = vec2(o1, 0.0) * m0.xy;
        vec2 oy = vec2(0.0, o1) * m0.xy;
        g_small = (texture(u_src, clamp(c_uv - ox - oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv + ox - oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv - ox + oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv + ox + oy, uv0_min, uv0_max))) * 0.25;
      } else {
        // Exact separable 7x7 Gaussian via 4x4 bilinear taps (zero gaps, zero comb ghosting)
        float inv2 = -0.5 / (target_px * target_px);
        float w1 = exp(inv2);
        float w2 = exp(4.0 * inv2);
        float w3 = exp(9.0 * inv2);
        float W1 = 0.5 + w1;
        float W2 = w2 + w3;
        float o1 = w1 / W1;
        float o2 = (2.0 * w2 + 3.0 * w3) / max(W2, 1e-6);
        float inv_sum = 0.5 / (W1 + W2);
        float p1 = W1 * inv_sum;
        float p2 = W2 * inv_sum;
        float ox[4] = float[4](-o2, -o1, o1, o2);
        float pw[4] = float[4](p2, p1, p1, p2);
        g_small = vec4(0.0);
        for (int iy = 0; iy < 4; iy++) {
          vec4 row = vec4(0.0);
          float uy = clamp(c_uv.y + ox[iy] * m0.y, uv0_min.y, uv0_max.y);
          for (int ix = 0; ix < 4; ix++) {
            float ux = clamp(c_uv.x + ox[ix] * m0.x, uv0_min.x, uv0_max.x);
            row += texture(u_src, vec2(ux, uy)) * pw[ix];
          }
          g_small += row * pw[iy];
        }
      }
      float blend_lo = min(1.1, sig1 * 0.45);
      float bt = clamp((target_px - blend_lo) / max(sig1 - blend_lo, 1e-4), 0.0, 1.0);
      float blend1 = bt > 0.0 ? pow(bt, 1.8) : 0.0;
      if (blend1 > 0.0) return mix(g_small, texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw)), blend1);
      return g_small;
    }
    // three levels (k 3): lv2 at the soft core, 3.25 of 32 (mb_prog_level_px), between lv1 and lv3 by the log of the
    // deviation, so a core of lv2 is a level itself, never lv1 mixed in
    if (kf > 2.5) {
      float sig2 = min(pow(sp, 2.0 / 3.0), max(sig1 * 1.35, sp * 0.1015625));
      if (target_px <= sig2) {
        return mix(texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw)), texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw)), clamp(log(target_px / sig1) / max(log(sig2 / sig1), 1e-4), 0.0, 1.0));
      }
      return mix(texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw)), texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw)), clamp(log(target_px / sig2) / max(log(sp / sig2), 1e-4), 0.0, 1.0));
    }
    float lv_u = clamp(1.0 + (kf - 1.0) * log(target_px / sig1) / max(log(sp / sig1), 1e-4), 1.0, kf);
    int idx = min(int(floor(lv_u)), ki - 1);
    if (idx < 0) idx = 0;
    float f = lv_u - float(idx);
    vec4 c0, c1;
    if (idx == 0) {
      c0 = texture(u_src, clamp(fc * m0.xy, m0.xy * 0.5, m0.zw));
      c1 = texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
    } else if (idx == 1) {
      c0 = texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
      c1 = texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
    } else {
      c0 = texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
      c1 = texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw));
    }
    return mix(c0, c1, f);
  }
  #endif
  void main() {
    vec2 ts = u_a.xy;
    vec2 lo = ts * 0.5, hi = u_b.xy;
    #if POST_MODE == 0 || POST_MODE == 8
    if (POST_MODE == 8 || u_a.z > 7.5) {
      // Two halvings at once, for a level a wide Gaussian follows: their kernel (8 texels each way, variance 3.75
      // texels) as 4 x 4 bilinear looks, the two nearest texels each way one look, the next two the other, the look
      // placed for the same variance
      vec2 off = u_b.zw;
      vec2 lo8 = off + lo;
      vec2 c = floor(gl_FragCoord.xy) * 4.0 + 2.0;
      vec4 o4 = vec4(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
      vec4 w4 = vec4(0.15625, 0.34375, 0.34375, 0.15625);
      vec4 acc = vec4(0.0);
      for (int iy = 0; iy < 4; iy++) {
        float uy = clamp(off.y + (c.y + o4[iy]) * ts.y, lo8.y, hi.y);
        vec4 row = texture(u_src, vec2(clamp(off.x + (c.x + o4.x) * ts.x, lo8.x, hi.x), uy)) * w4.x +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.y) * ts.x, lo8.x, hi.x), uy)) * w4.y +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.z) * ts.x, lo8.x, hi.x), uy)) * w4.z +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.w) * ts.x, lo8.x, hi.x), uy)) * w4.w;
        acc += row * w4[iy];
      }
      o = acc;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 7
    if (POST_MODE == 7 || u_a.z > 6.5) {
      // A Gaussian both ways at once, its looks worked out by the host (blur2dLooks): u_c[4].x of them each way at
      // offsets and weights u_c[0..3] ((offset, weight) pairs, the centre's first: mirrored but for it); u_c[4].y 1:
      // 4 looks each way at u_c[0] offsets, u_c[1] weights, none mirrored
      vec2 uv = gl_FragCoord.xy * ts;
      int m = int(u_c[4].x + 0.5);
      bool flat4 = u_c[4].y > 0.5;
      int taps = flat4 ? 4 : 2 * m - 1;
      vec4 acc = vec4(0.0);
      float wsum = 0.0;
      for (int b = 0; b < 13; b++) {
        if (b >= taps) break;
        int bi = flat4 ? b : (b + 1) / 2;
        vec4 pb = u_c[bi / 2];
        float oy = flat4 ? u_c[0][b] : ((bi & 1) == 0 ? pb.x : pb.z);
        float wy = flat4 ? u_c[1][b] : ((bi & 1) == 0 ? pb.y : pb.w);
        if (!flat4 && (b & 1) == 0 && b > 0) oy = -oy;
        vec4 row = vec4(0.0);
        float rs = 0.0;
        for (int a = 0; a < 13; a++) {
          if (a >= taps) break;
          int ai = flat4 ? a : (a + 1) / 2;
          vec4 pa = u_c[ai / 2];
          float ox = flat4 ? u_c[0][a] : ((ai & 1) == 0 ? pa.x : pa.z);
          float wx = flat4 ? u_c[1][a] : ((ai & 1) == 0 ? pa.y : pa.w);
          if (!flat4 && (a & 1) == 0 && a > 0) ox = -ox;
          row += texture(u_src, clamp(uv + vec2(ox, oy) * ts, lo, hi)) * wx;
          rs += wx;
        }
        acc += row / rs * wy;
        wsum += wy;
      }
      o = acc / wsum;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 6
    if (POST_MODE == 6 || u_a.z > 5.5) {
      vec2 uv = gl_FragCoord.xy * ts;
      vec2 dir = u_b.zw * ts;
      float sg = u_a.w;
      float k = -0.5 / (sg * sg);
      vec4 c0 = texture(u_src, clamp(uv, lo, hi));
      vec4 oS = c0;
      vec3 oL = pow(max(c0.rgb, vec3(0.0)), vec3(2.2));
      float wsum = 1.0;
      int n = int(ceil(sg * 3.0));
      for (int i = 1; i <= 64; i += 2) {
        if (i > n) break;
        float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
        float w = w1 + w2;
        float off = (float(i) * w1 + float(i + 1) * w2) / w;
        vec4 cp = texture(u_src, clamp(uv + dir * off, lo, hi));
        vec4 cm = texture(u_src, clamp(uv - dir * off, lo, hi));
        oS += (cp + cm) * w;
        oL += (pow(max(cp.rgb, vec3(0.0)), vec3(2.2)) + pow(max(cm.rgb, vec3(0.0)), vec3(2.2))) * w;
        wsum += 2.0 * w;
      }
      vec4 outS = oS / wsum;
      // Separable H+V bright-gated linear-light wide blur: exact for axis-aligned features, mildly directional on diagonals.
      vec3 outL = pow(max(oL / wsum, vec3(0.0)), vec3(1.0 / 2.2));
      float bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
      o = vec4(mix(outS.rgb, outL, bw), outS.a);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 5
    if (POST_MODE == 5 || u_a.z > 4.5) {
      vec4 cSharp;
      float sg = u_a.w;
      if (sg > 0.3) {
        vec2 uv = gl_FragCoord.xy * ts;
        vec2 dir = u_b.zw * ts;
        float k = -0.5 / (sg * sg);
        vec4 o_sum = texture(u_src, clamp(uv, lo, hi));
        float wsum = 1.0;
        int n = int(ceil(sg * 3.0));
        for (int i = 1; i <= 64; i += 2) {
          if (i > n) break;
          float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
          float w = w1 + w2;
          float off = (float(i) * w1 + float(i + 1) * w2) / w;
          o_sum += (texture(u_src, clamp(uv + dir * off, lo, hi)) + texture(u_src, clamp(uv - dir * off, lo, hi))) * w;
          wsum += 2.0 * w;
        }
        cSharp = o_sum / wsum;
      } else if (u_c[4].w > 0.001) {
        vec2 uv = gl_FragCoord.xy * ts;
        vec2 ox = vec2(u_c[4].w, 0.0) * ts;
        vec2 oy = vec2(0.0, u_c[4].w) * ts;
        cSharp = (texture(u_src, clamp(uv - ox - oy, lo, hi)) +
                  texture(u_src, clamp(uv + ox - oy, lo, hi)) +
                  texture(u_src, clamp(uv - ox + oy, lo, hi)) +
                  texture(u_src, clamp(uv + ox + oy, lo, hi))) * 0.25;
      } else {
        cSharp = texture(u_src, clamp(gl_FragCoord.xy * ts, lo, hi));
      }
      vec4 cWide = texture(u_lv3, clamp(gl_FragCoord.xy * u_c[5].xy, u_c[5].zw * 0.5, u_c[4].xy));
      o = mix(cWide, cSharp, u_c[4].z);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 4
    if (POST_MODE == 4 || u_a.z > 3.5) {
      vec2 p = u_c[0].xy + gl_FragCoord.xy * u_c[0].zw;
      float ramp = 1.0;
      if (u_c[1].y != 0.0) ramp *= clamp((p.y - u_c[1].x) / abs(u_c[1].y), 0.0, 1.0);
      if (u_c[1].w != 0.0) ramp *= clamp((u_c[1].z - p.y) / abs(u_c[1].w), 0.0, 1.0);
      if (u_c[2].y != 0.0) ramp *= clamp((p.x - u_c[2].x) / abs(u_c[2].y), 0.0, 1.0);
      if (u_c[2].w != 0.0) ramp *= clamp((u_c[2].z - p.x) / abs(u_c[2].w), 0.0, 1.0);
      float sp = max(u_c[3].x, 1.0);
      float kf = u_c[3].y;
      vec4 m0 = u_c[4], m1 = u_c[5], m2 = u_c[6], m3 = u_c[7];
      if (kf < 0.5) { o = texture(u_src, clamp(gl_FragCoord.xy * m0.xy, m0.xy * 0.5, m0.zw)); return; }
      float r = clamp(ramp, 0.0, 1.0);
      if (r <= 0.0) { o = texture(u_src, clamp(gl_FragCoord.xy * m0.xy, m0.xy * 0.5, m0.zw)); return; }
      // UIScrollEdgeEffect.soft: the mask m, easeInEaseOut (0.52 smoothstep + 0.48 smootherstep, within 1/255), drives
      // two Gaussians from the same levels, a core of 3.25/32 of the deviation (lv2 whole) under the whole deviation (lv3;
      // with fewer levels sp sqrt(m)), the halo 0.60 m of it; whole (r 1) the core still shows: no seam where the ramp tops out
      float s3 = r * r * (3.0 - 2.0 * r);
      float s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
      float m = 0.52 * s3 + 0.48 * s5;
      float core_px = sp * 0.1015625 * m;
      float w_halo = 0.60 * m;
      vec4 c_core = mb_prog_pyr(gl_FragCoord.xy, m0, m1, m2, m3, sp, kf, core_px);
      vec4 c_halo = kf > 2.5 ? texture(u_lv3, clamp(gl_FragCoord.xy * m3.xy, m3.xy * 4.0, m3.zw)) : mb_prog_pyr(gl_FragCoord.xy, m0, m1, m2, m3, sp, kf, sp * sqrt(m));
      o = mix(c_core, c_halo, w_halo);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 3
    if (POST_MODE == 3 || u_a.z > 2.5) {
      vec2 p = u_c[0].xy + gl_FragCoord.xy * u_c[0].zw;
      p = mb_contained_point(p, u_c[1], u_c[2], u_c[3], u_c[4], u_c[5], u_c[6], u_c[7], u_c[8], u_c[0].z);
      o = texture(u_src, clamp((p - u_c[0].xy) / u_c[0].zw * ts, lo, hi));
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 1
    if (POST_MODE == 1 || u_a.z < 1.5) {
      vec2 off = u_b.zw;
      vec2 lo1 = off + lo;
      vec2 uv = off + gl_FragCoord.xy * 2.0 * ts;
      vec4 s = texture(u_src, clamp(uv, lo1, hi)) * 4.0;
      s += texture(u_src, clamp(uv - ts, lo1, hi));
      s += texture(u_src, clamp(uv + ts, lo1, hi));
      s += texture(u_src, clamp(uv + vec2(ts.x, -ts.y), lo1, hi));
      s += texture(u_src, clamp(uv + vec2(-ts.x, ts.y), lo1, hi));
      o = s / 8.0;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 2
    vec2 uv = gl_FragCoord.xy * ts;
    vec2 dir = u_b.zw * ts;
    float sg = u_a.w;
    float k = -0.5 / (sg * sg);
    vec4 s = texture(u_src, clamp(uv, lo, hi));
    float wsum = 1.0;
    int n = int(ceil(sg * 3.0));
    for (int i = 1; i <= 64; i += 2) {
      if (i > n) break;
      float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
      float w = w1 + w2;
      float off = (float(i) * w1 + float(i + 1) * w2) / w;
      s += (texture(u_src, clamp(uv + dir * off, lo, hi)) + texture(u_src, clamp(uv - dir * off, lo, hi))) * w;
      wsum += 2.0 * w;
    }
    o = s / wsum;
    #endif
  }`,Hf=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  out vec4 o;
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  void main() {
    int lx = int(gl_FragCoord.x);
    vec2 c = u_box.xy, h = u_box.zw;
    float peak = 0.0;
    if (u_uvc.z > u_uvc.x && u_uvc.w > u_uvc.y) {
      float rx = max(h.x - 4.0, 0.0);
      float ry = max(h.y - 4.0, 0.0);
      int nx = rx > 0.0 ? int(clamp(ceil(rx / 8.0), 1.0, 64.0)) : 0;
      int ny = ry > 0.0 ? int(clamp(ceil(ry / 8.0), 1.0, 8.0)) : 0;
      float sx = nx > 0 ? rx / float(nx) : 0.0;
      float sy = ny > 0 ? ry / float(ny) : 0.0;
      for (int iy = 0; iy <= 16; iy++) {
        if (iy > ny * 2) break;
        float py = c.y + float(iy - ny) * sy;
        for (int ix = lx; ix <= 128; ix += 32) {
          if (ix > nx * 2) break;
          float px = c.x + float(ix - nx) * sx;
          vec2 guv = vec2(px, py) * u_map.xy + u_map.zw;
          if (guv.x >= u_uvc.x && guv.x <= u_uvc.z && guv.y >= u_uvc.y && guv.y <= u_uvc.w) {
            float y = mb_ink_luma(clamp(texture(u_bd, guv).rgb, 0.0, 1.0));
            if (y > peak) {
              peak = y;
              if (peak >= 0.08) break;
            }
          }
        }
        if (peak >= 0.08) break;
      }
    }
    o = vec4(clamp(peak, 0.0, 1.0), 0.0, 0.0, 1.0);
  }`,Vf=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform highp sampler2D u_prev;
  uniform highp sampler2D u_peak;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  uniform vec4 u_param;
  out vec4 o;
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_unpack16(vec2 rg) {
    float hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
    float lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
    return (hi * 256.0 + lo) / 65535.0;
  }
  vec2 mb_pack16(float v) {
    float q = floor(clamp(v, 0.0, 1.0) * 65535.0 + 0.5);
    float hi = floor(q / 256.0);
    float lo = q - hi * 256.0;
    return vec2(hi / 255.0, lo / 255.0);
  }
  void main() {
    float is_dark = u_param.x;
    bool is_inverting = u_param.y > 3.5;
    float p1 = u_param.y - (is_inverting ? 4.0 : 0.0);
    bool is_through = p1 > 1.5;
    float is_new = p1 - (is_through ? 2.0 : 0.0);
    float dt = u_param.z;
    float hole_y = (is_dark > 0.5) ? 0.0 : 1.0;
    vec2 c = u_box.xy, h = u_box.zw;
    float sum = 0.0, mx1 = -1.0, mx2 = -1.0, mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        vec2 uv = clamp(vec2(px, py) * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw);
        vec4 smp = texture(u_bd, uv);
        float a = is_through ? clamp(smp.a, 0.0, 1.0) : 1.0;
        float y = mb_ink_luma(clamp(smp.rgb + vec3((1.0 - a) * hole_y), 0.0, 1.0));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    float bgL = (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
    int sid = int(u_param.w + 0.5);
    vec4 prev = texelFetch(u_prev, ivec2(sid, 0), 0);
    float prevT = mb_unpack16(prev.rg);
    float latch, target;
    float slot_tint_a = (is_dark > 0.5) ? max(is_dark - (is_dark > 1.5 ? 2.0 : 1.0), 0.0) : max(-is_dark, 0.0);
    if (is_dark > 0.5) {
      float baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
      float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      target = smoothstep(0.08, 0.42, bgL) * (1.0 - extra);
      latch = 64.0 / 255.0;
    } else {
      float baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
      float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      float c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
      float effBgL = c_eq * c_eq;
      float q = floor(extra * 46.0 + 0.5);
      if (is_inverting) {
        int pcode = int(floor(clamp(prev.b, 0.0, 1.0) * 255.0 + 0.5));
        bool prev_dark = (is_new <= 0.5) && (pcode > 208);
        bool on = prev_dark ? (effBgL <= 0.21) : (effBgL < 0.14);
        target = on ? 1.0 : 0.0;
        latch = on ? ((255.0 - q) / 255.0) : ((160.0 + q) / 255.0);
      } else {
        target = (1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra);
        latch = q / 255.0;
      }
    }
    float nextT;
    if (is_new > 0.5 || dt >= 1.0 || slot_tint_a >= 0.88) nextT = target;
    else if (dt <= 0.0) nextT = prevT;
    else {
      nextT = mix(prevT, target, 1.0 - exp(-dt / 0.070));
      if (abs(nextT - target) < 0.003) nextT = target;
    }
    float outBgL = bgL;
    if (is_dark > 0.5) {
      outBgL = max(bgL, mx1);
      if (outBgL < 0.08 && u_uvc.z > u_uvc.x && u_uvc.w > u_uvc.y) {
        ivec2 psz = textureSize(u_peak, 0);
        if (psz.x >= 32 && sid < psz.y) {
          for (int lx = 0; lx < 32; lx++) {
            float y = texelFetch(u_peak, ivec2(lx, sid), 0).r;
            if (y > outBgL) {
              outBgL = y;
              if (outBgL >= 0.08) break;
            }
          }
        }
      }
    }
    o = vec4(mb_pack16(nextT), latch, clamp(outBgL, 0.0, 1.0));
  }`,kd=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform highp sampler2D u_prev;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  uniform vec4 u_ink;
  uniform vec4 u_param;
  out vec4 o;
  vec3 backdrop(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  ${Rd}
  void main() {
    vec3 r = mb_backdrop_wcag_range(u_box.xy, max(u_box.zw, vec2(1.0)));
    vec3 ink = mb_bare_ink_pick(u_ink.rgb, r);
    float yi = mb_wcag_luma(ink);
    float cr = yi < r.x ? (r.y + 0.05) / (yi + 0.05) : (yi + 0.05) / (r.z + 0.05);
    vec2 want = vec2(1.0 - smoothstep(2.0, 4.5, cr), luma(ink) < 0.5 ? 1.0 : 0.0);
    vec4 prev = texelFetch(u_prev, ivec2(int(u_param.z + 0.5), 0), 0);
    float k = (u_param.x > 0.5 || prev.a < 0.5) ? 1.0 : (u_param.y <= 0.0 ? 0.0 : 1.0 - exp(-u_param.y / u_param.w));
    vec2 now = mix(prev.rg, want, k);
    // (kept in 8 bits: a step under half of one is lost, so within three of where it goes it is there;
    // b carries exact convergence so async readback never stops early on short dt or high refresh rates)
    if (abs(now.x - want.x) < 0.013) now.x = want.x;
    if (abs(now.y - want.y) < 0.013) now.y = want.y;
    o = vec4(now, (now.x == want.x && now.y == want.y) ? 1.0 : 0.0, 1.0);
  }`;function $s(e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}function Lt(e,t,r){const n=$s(a.FRAGMENT_SHADER,t),i=a.createProgram();return a.attachShader(i,e),a.attachShader(i,n),a.linkProgram(i),{p:i,vs:e,fs:n,label:r}}function Ti(e){const{p:t,vs:r,fs:n,label:i}=e;try{if(a.getProgramParameter(t,a.LINK_STATUS))return t;if(a.isContextLost&&a.isContextLost())return a.deleteProgram(t),null;const o=a.getProgramInfoLog(t)||"",l=r&&!a.getShaderParameter(r,a.COMPILE_STATUS)?"VS: "+a.getShaderInfoLog(r)+`
`:"";if(l&&Wr){for(const[f,u]of Wr)if(u===r){Wr.delete(f),a.deleteShader(u);break}}const c=n&&!a.getShaderParameter(n,a.COMPILE_STATUS)?"FS: "+a.getShaderInfoLog(n)+`
`:"";throw a.deleteProgram(t),new Error(`${i}: ${l}${c}${o||"link failed"}`)}finally{e.done=!0,n&&a.deleteShader(n)}}function yr(e,t=a){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function S1(){if(go(),Bl(),a&&!(a.isContextLost&&a.isContextLost())){for(const e of Et)yr(e,a);for(const e of Yr)yr(e,a);for(const e of[Hr,Vr,lr,sr])yr(e,a);ee&&ee.pending&&(yr(ee.pending,a),ee.pending=null),Ol(Oa,a)}Et=new Array(bn).fill(null),Yr=new Array(Xr+1).fill(null),Hr=null,Vr=null,lr=null,sr=null,yt=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===te)){if(Qs(t.prewarmTimer,t.prewarmIsIdle),Js(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])yr(r,t.gl);for(const r of t.pendingPostProgs||[])yr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])yr(r,t.gl);t.veil&&t.veil.pending&&(yr(t.veil.pending,t.gl),t.veil.pending=null),Ol(t.pendingFences,t.gl),Il(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(bn).fill(null),t.pendingPostProgs=new Array(Xr+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function Qs(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function Il(e=vr,t=a){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===vr&&(vr=null)}}function go(){Qs(Kn,Ca),Kn=0,Ca=!1,Ee&&Ee.drawFence&&vo(Ee.drawFence,!0),Ee=null,Te=null,St=0,Hn=!1,_i=!1,Il(vr,a)}function Js(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function Bl(){Js(cr,te===0?null:ae[te]?.win),cr=0}function Ol(e,t=a){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function Yf(){Tr=null,xr++,te===0&&(Ot(Ce),Ce=void 0),Wr=null,go(),Bl(),Ol(Oa,a),Nt=0,gi=0,Vn=!1,jt=!1,$r=-1,Ba=0,yt=[],Et=new Array(bn).fill(null),Yr=new Array(Xr+1).fill(null),Hr=null,Vr=null,lr=null,sr=null}const Ri=e=>e>=0&&e<=11||e===16,jf=e=>e===vl||e===La||e===bl;function Zs(e){const t=s[e+23];if(t>0)return 6;if(t<-.5)return vl;const r=s[e+11];return r>.106?La:r<=.104?bl:vl}const Sd=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:La},{type:"kind",idx:bl},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],Dd=[11,8,6,bl,La,"post5","post6","ad","peak",5],Ld=e=>{const t=Dd.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?Dd.length:t},$f=Sd.slice().sort((e,t)=>Ld(e)-Ld(t)),Fd=3,D1=4,L1=8,F1=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,Xa=80,Qf=12,Jf=8,P1=48,Ai=12,Pd=200,Cd=20,Ud=100,C1=2e4,ec=5e3,Nd=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,U1=400,N1="invar-cold-first-draw",I1=[0,1,2,3,4,5,6,7,8,9,10,11,16,vl,La,bl,_r],B1=k1.slice(16);function Jn(){return co||(co=$s(a.VERTEX_SHADER,M1)),co}function O1(e){const t=E1(e);return t===null?wn:(Wr||(Wr=new Map),Wr.has(t)||Wr.set(t,$s(a.VERTEX_SHADER,T1(t))),Wr.get(t))}function Zf(e){const t=e>Fa?Rf[e-Fa-1]:e===Tf?1:e===Fa?16:e===_r?-1:e,r=e>_r,n=R1(t,r,te===0&&!!Ce),i=Lt(O1(t),n,"kind "+t+(r?" short clip":""));return i.idx=e,i.kind=t,i}function e0(e){const t=Lt(Jn(),`#version 300 es
#define POST_MODE ${e}
`+B1,"post "+e);return t.postMode=e,t}function z1(e){const t=Ti(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=a.getUniformLocation(t,n);return zt(t),rt=t,r.u_atlas&&a.uniform1i(r.u_atlas,0),r.u_img&&a.uniform1i(r.u_img,1),r.u_img_mips&&a.uniform1i(r.u_img_mips,1),r.u_bd&&a.uniform1i(r.u_bd,2),r.u_ad&&a.uniform1i(r.u_ad,4),r.u_veil&&a.uniform1i(r.u_veil,5),{p:t,u:r,gen:bt-1,adCurSent:-1}}function G1(e){const t=Ti(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=a.getUniformLocation(t,n);return zt(t),rt=t,r.u_src&&a.uniform1i(r.u_src,0),r.u_lv1&&a.uniform1i(r.u_lv1,1),r.u_lv2&&a.uniform1i(r.u_lv2,2),r.u_lv3&&a.uniform1i(r.u_lv3,3),{p:t,u:r}}const t0=e=>e>=0&&(Ri(e)||jf(e))?e:_r;function tc(e,t=!1){let r=vt[e];if(r)return r;const n=Et[e]||Zf(e);return Et[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=z1(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,Et[e]=n):r&&(vt[e]=r),r}function r0(e){let t=Xn[e];if(t)return t;const r=Yr[e]||e0(e);return Yr[e]=null,t=G1(r),t&&(Xn[e]=t),t}function Id(){if(Pa)return!0;const e=Hr||Lt(wn,Wf,"flat");Hr=null;const t=Ti(e);return t?(Pa=t,yl=a.getUniformLocation(t,"u_vp"),!0):!1}function Bd(){if(qn)return!0;const e=Vr||Lt(wn,Kf,"rect");Vr=null;const t=Ti(e);return t?(qn=t,El=a.getUniformLocation(t,"u_vp"),Tl=a.getUniformLocation(t,"u_scale"),Rl=a.getUniformLocation(t,"u_top"),Al=a.getUniformLocation(t,"u_blur_layer"),!0):!1}function Od(){if(Mn)return!0;const e=lr||Lt(Jn(),Vf,"adaptive");lr=null;const t=Ti(e);if(!t)return!1;Mn=t,Ar={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Ar[r]=a.getUniformLocation(t,r);return!0}function zd(){if(kn)return!0;const e=sr||Lt(Jn(),Hf,"ad_peak");sr=null;const t=Ti(e);if(!t)return!1;kn=t,ia={};for(const r of["u_bd","u_map","u_uvc","u_box"])ia[r]=a.getUniformLocation(t,r);return!0}function q1(e,t,r,n){if(t!==6||n)return 0;const i=Math.max(s[e+8],s[e+9],s[e+10])-Math.min(s[e+8],s[e+9],s[e+10]);let o=Math.min(Math.max((s[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((s[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let c=Math.min(Math.max((i-.08)/.08,0),1);c=c*c*(3-2*c);let f=Math.min(Math.max((s[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const m=Math.min(s[e+2],s[e+3]);let _=Math.min(Math.max((m-16)/12,0),1);_=_*_*(3-2*_);let h=Math.min(Math.max((m-44)/18,0),1);return h=h*h*(3-2*h),(.68+.18*h)*u*d*_*o*Math.max(l,c*f)}function xo(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const i=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(i*i-o,0))}}function n0(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const i=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(i*1.35,n*.1015625))}return Math.pow(n,t/r)}function X1(e,t,r){const n=2*t;return n<=0||(s[e+53]!==0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,s[e+17]))),s[e+55]!==0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,s[e+19]))),s[e+57]!==0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,s[e+16]))),s[e+59]!==0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,s[e+18])))),r}function Gd(e,t,r){const n=t===5&&s[e+7]<0,i=t===5&&s[e+22]<-.5,o=t===6&&s[e+7]<0?0:Math.abs(s[e+7]),l=t===6&&s[e+7]>=-.001&&s[e+7]<=.1&&s[e+11]<.12,c=l&&s[e+11]>.01&&o<.1?1.2:o;let f=q1(e,t,c,l),u=f>.005,d=u?14:0,m=Math.min(Math.max((c-1.5)/1.5,0),1);m=m*m*(3-2*m);const _=Math.min(f/.1,1),h=c*(1-_*(1-m))*r;let x=0;for(h>=2.4&&(x=1);x<3&&h/(1<<x+1)>=2;)x++;u&&x===0&&r>=2&&(x=1),i&&(h>=2.5&&x<2?x=2:x===0&&h>.5&&(x=1)),x>=3&&(u=!1,f=0,d=0);const y=h/(1<<x),p=x>0?.75*(1-Math.pow(.25,x))/3+1/6:0,b=Math.sqrt(Math.max(y*y-p,0));return{isContained:n,isProgressive:i,isClearLiq:l,blur:c,dualW:f,isDual:u,dualWsp:d,sp:h,k:x,sg:b}}function a0(e,t){return e===11&&s[t+23]===0?1:e===0&&s[t+23]===0&&s[t+22]===0?16:t0(e)}function zl(e,t){if(s[e+44]!==0||s[e+45]!==0||s[e+46]!==0||s[e+47]!==0)return!1;if(s[e+24]===0&&s[e+25]===0&&s[e+26]===0&&s[e+27]===0)return!0;const r=s[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||s[e+20]!==0||s[e+23]!==0||r===0&&s[e+22]!==0||s[e+32]!==0||s[e+35]!==0||!(t>=.25&&t<=16))return!1;const i=s[e],o=s[e+1],l=s[e+2],c=s[e+3],f=s[e+60],u=s[e+61],d=s[e+62],m=s[e+63];if(!(l>0&&c>0&&f<d&&u<m&&i>=-32768&&o>=-32768&&i+l<=32768&&o+c<=32768&&f>=-32768&&u>=-32768&&d<=32768&&m<=32768))return!1;const _=(n?1:0)+.5/t+.125,h=i-f-_,x=o-u-_,y=d-(i+l)-_,p=m-(o+c)-_,b=1+2/t;for(let A=0;A<4;A++){const w=s[e+24+A];if(w===0)continue;const v=1.25*w;if(!(v>0&&v<=32768&&s[e+28+A]===1))return!1;const T=A===0||A===3?h:y,R=A<2?x:p;if(T>v||R>v)continue;const M=Math.max(v-T,0),k=Math.max(v-R,0);if(!(v>b&&M*M+k*k<(v-b)*(v-b)))return!1}return!0}function W1(e,t){if(wl[e]===void 0||s[t+44]!==0||s[t+45]!==0||s[t+46]!==0||s[t+47]!==0)return!1;const r=t+(Md(e)?28:24);return s[r]===0&&s[r+1]===0&&s[r+2]===0&&s[r+3]===0}function Mi(e,t,r){if(t===void 0)return e;const n=Et[e];return vt[e]||n&&(!vt[t]||r.includes(n))?e:t}function qd(e,t){const r=t<0,n=r?-t:t;if(r?Xn[n]:vt[n])return!1;const i=r?Yr:Et,o=i[n]||(i[n]=r?e0(n):Zf(n));return e.push(o),!0}function Xd(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==_r)}function i0(e,t){if(t&&e.some(Xd))return;const r=e.links;for(;r.length&&!(qd(e,r.shift())&&t););r.length||(e.links=null)}function Wd(e,t,r=!1){if(e<=0)return[];if(fo&&qn&&Pa&&(!ee.pending||ee.prog))return $r=Dn,Ba=t,yt=[],yt;if($r===Dn&&Ba===t){if(yt.length){let v=0;for(let T=0;T<yt.length;T++){const R=yt[T];R&&!R.done&&(yt[v++]=R)}yt.length=v}return!ee.prog&&ee.pending&&!ee.pending.done&&!yt.includes(ee.pending)&&yt.push(ee.pending),yt.links&&i0(yt,r),yt}const n=[];!ee.prog&&ee.pending&&!ee.pending.done&&n.push(ee.pending);let i=!1,o=!1,l=0,c=0,f=!1,u=!1,d=!1,m=!1;const _=v=>{v&&!v.done&&n.push(v)},h=[];let x=0;const y=(v,T=-1)=>{if(vt[v])return;const R=1<<v;l&R||(l|=R,h.push(v)),!(x&R)&&(T<0||!W1(v,T))&&(x|=R)},p=v=>{v>=0&&vt[v]||(r?(n.links||=[]).push(v):qd(n,v))},b=v=>{if(Xn[v])return;const T=1<<v;c&T||(c|=T,p(-v))},A=v=>{Mn||(lr||(lr=Lt(Jn(),Vf,"adaptive")),d||(d=!0,_(lr))),v&&!kn&&(sr||(sr=Lt(Jn(),Hf,"ad_peak")),m||(m=!0,_(sr)))},w=g.env("INVAR_BLUR_FUSED")!=="0"&&!(Ce&&te===0);for(let v=0;v<e;v++){const T=v*F,R=Math.round(s[T+5]);if(R===12)continue;if(R===14){const k=Math.abs(s[T+7]);if(k>0){const{k:L,sg:S}=xo(k*t,3,!1);L>=1&&b(1),S>.3&&b(2)}continue}const M=s[T+20]|0;if(R===8){y(8);const k=s[T+7]*t;if(k>.25){const{k:S,sg:P}=xo(k,2,!0);S>=1&&b(1),P>.3&&b(2)}const L=M0(v,e);for(let S=v+1;S<=v+L;S++){const P=Math.round(s[S*F+5]);P===5||P===6||P===8||P===9||P===12||P===14||P===15||(s[S*F+20]|0)<0||y(Ri(P)?P:_r)}v+=L}else if(R===15)y(4);else if(M<0){if(R===6?y(Zs(T),T):y(t0(R)),R===5||R===6){const k=Gd(T,R,t);if(k.isDual){b(1);const L=(k.dualWsp>0?k.dualWsp:14)*t/8,S=.75*(1-1/64)/3+1/6,P=Math.sqrt(Math.max(L*L-S,0));k.k===1&&P>=Ql&&w&&b(8),P>.3&&b(6),k.sg>(k.k>0?.55:.3)&&b(2),b(5)}else if(k.isProgressive){(s[T+4]!==0||s[T+24]>0||s[T+25]>0||s[T+26]>0||s[T+27]>0||s[T+44]>0||s[T+45]>0||s[T+46]>0||s[T+47]>0)&&b(3);let L=0;for(let S=1;S<=k.k;S++){b(1);const P=n0(k.sp,S,k.k),$=L+.75*(1<<2*S-2),W=Math.max(P*P-$,0),X=Math.sqrt(W)/(1<<S);X>.3&&(w&&X<=h0&&b(7),(!w||X>_0)&&b(2)),L=Math.max($,P*P)}b(4)}else{const L=k.isContained&&(s[T+4]!==0||s[T+24]>0||s[T+25]>0||s[T+26]>0||s[T+27]>0||s[T+44]>0||s[T+45]>0||s[T+46]>0||s[T+47]>0);L&&b(3),k.k>=2&&!L&&k.sg>.3&&(k.k>=3||k.sg>=Ql)&&w?(b(8),k.k>=3&&b(1)):k.k>=1&&b(1),k.sg>.3&&b(2)}if(er>0&&R===6&&s[T+14]<-.5&&!(s[T+7]<=.1&&s[T+11]<.12)){const L=.2126*s[T+8]+.7152*s[T+9]+.0722*s[T+10];A(s[T+11]>=.05&&L<.35)}}}else if(R===6)y(_r);else if(M===0&&R===0&&fs(v))!qn&&!f&&(f=!0,Vr||(Vr=Lt(wn,Kf,"rect")),_(Vr));else{const k=M===0?a0(R,T):t0(R);M===0&&k===16&&zl(T,t)?i=!0:M===0&&k===1&&zl(T,t)?o=!0:y(k,M===0&&k!==La?T:-1),M===0&&R===0&&!Pa&&!u&&(u=!0,Hr||(Hr=Lt(wn,Wf,"flat")),_(Hr))}}for(const v of h)p(x&1<<v?v:Mi(v,wl[v],n));if(i&&!(l&65536)&&p(Mi(16,Fa,n)),o&&!(l&2)&&p(Mi(1,Tf,n)),n.links&&i0(n,!0),!fo){let v=!Mn||!kn;if(!v){for(const T of I1)if(!vt[T]){v=!0;break}}if(!v){for(let T=1;T<=Xr;T++)if(!Xn[T]){v=!0;break}}v||(fo=!0)}return $r=Dn,Ba=t,yt=n,n}const Rn=()=>!!(so&&typeof so.COMPLETION_STATUS_KHR=="number"),rc=()=>!!(a&&typeof a.fenceSync=="function"&&typeof a.getSyncParameter=="function"&&a.SYNC_GPU_COMMANDS_COMPLETE===37143&&a.SYNC_STATUS===37140&&a.UNSIGNALED===37144&&a.SIGNALED===37145);function o0(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return a.flush(),Oa.push(e),e}catch{}return vo(e,!0),e}function vo(e,t){if(e.sync){try{a.deleteSync(e.sync)}catch{}e.sync=null;const r=Oa.indexOf(e);r>=0&&Oa.splice(r,1)}e.signaled=!0,e.failed=t}function l0(e){if(!e||e.signaled)return!0;let t;try{t=a.getSyncParameter(e.sync,a.SYNC_STATUS)}catch{}return t===a.UNSIGNALED?!1:(vo(e,t!==a.SIGNALED),!0)}function Kd(e){if(Rn()||!rc()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const i=e[n];i&&!i.done&&!i.fence&&(t||(t=[]),t.push(i))}if(!t)return;const r=o0();for(let n=0;n<t.length;n++)t[n].fence=r}function Hd(e){return!e||e.done?!0:Rn()?!!a.getProgramParameter(e.p,so.COMPLETION_STATUS_KHR):l0(e.fence)}function K1(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?tc(r.idx):r.postMode!==void 0?r0(r.postMode):r.label==="rect"?Bd():r.label==="flat"?Id():r.label==="adaptive"?Od():r.label==="ad_peak"?zd():r.label==="veil"&&hm())}}function Vd(){return!!((Rn()||rc()&&typeof requestIdleCallback=="function")&&it<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function Yd(e){return e===0&&Te.nonKhrEligible&&Te.items===$f&&!Ce}function s0(){return!!((Rn()||rc())&&it<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!fa&&gn===null)}function jd(){return!Rn()&&rc()&&s0()&&typeof a.flush=="function"&&typeof a.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!a.isContextLost()}function $d(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function H1(){if(!jd())return null;try{const e=g.renderInfo();if(typeof e=="string"&&Nd.test(e))return $d();te===0&&Te&&typeof e=="string"&&F1.test(e)&&(Te.nonKhrEligible=!0)}catch{}return null}function bo(){return document.hidden||Nf||If||window.closed}function Ot(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function V1(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,Ot(e))};try{const i=globalThis.navigator?.locks;return i?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},ec),i.request(N1,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(bo()||t.done||Gr()?.isContextLost()){Ot(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,ec)}catch{return n()}return new Promise(c=>{r.release=c})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function Y1(e,t){const r=e.find(Xd);if(!r)return!1;if(!V1(t,r))return!0;const n=r.postMode!==void 0,i=!n&&!r.prepared&&(jf(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?r0(r.postMode):tc(r.idx,i);if(a.isContextLost())return!1;try{if(o&&Wn&&lo&&ye&&Qd(r,o,n,i)&&!a.isContextLost()){const l=o0();if(!l.failed)return l.draw=!0,l.vertexOnly=i,t.fence=l,t.started=performance.now(),!0}}catch{}return Ce=null,!1}finally{t.fence||Ot(t)}}function Qd(e,t,r,n,i=!1){let o,l=!0;try{if(a.activeTexture(a.TEXTURE0),i&&!r){if(vr||(vr=dc(a.RGBA8,1,1,!0)),o=vr,!o)return!1;l=!1,a.bindFramebuffer(a.FRAMEBUFFER,o.fb)}else if(o=dc(r?a.RGB10_A2:a.RGBA8,1,1,!0),!o)return!1;a.bindTexture(a.TEXTURE_2D,ye),a.bindTexture(a.TEXTURE_2D_ARRAY,Vt);for(let u=1;u<=5;u++)a.activeTexture(a.TEXTURE0+u),a.bindTexture(a.TEXTURE_2D,ye);if(a.bindVertexArray(Wn),a.disable(a.SCISSOR_TEST),r){a.disable(a.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Be({t:ye,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}a.enable(a.BLEND),a.viewport(0,0,1,1);const c=new Float32Array(F);c.set([0,0,1,1,0,jf(e.kind)?6:e.kind,0,1,1,1,1,1]),c.set([0,0,1,1],16),rt!==t.p&&(zt(t.p),rt=t.p),cm(c);const f=t.u;a.uniform2f(f.u_vp,1,1),a.uniform1f(f.u_scale,1),a.uniform1f(f.u_top,1);try{n&&a.enable(a.RASTERIZER_DISCARD),a.drawArraysInstanced(a.TRIANGLES,0,6,1)}finally{n&&a.disable(a.RASTERIZER_DISCARD),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Kr||ye)}return!0}finally{o&&l&&(a.deleteFramebuffer(o.fb),a.deleteTexture(o.t)),ts(),a.bindTexture(a.TEXTURE_2D,null),Ln()}}function Gl(){return jt=!0,et=!0,Jd(te,xr),!1}function Jd(e,t){if(V||cr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:i=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(i):0;if(!r)return;const n=r(()=>{Le(e,()=>{if(!(V||xr!==t||cr!==n)){if(cr=0,!a||!kr||a.isContextLost&&a.isContextLost()){e===0&&Ot(Ce),Nt=0,gi=0,Vn=!1;return}lu(!0)&&c0()}})});cr=n}function Rt(e,t,r){if(Kn)return;const n=i=>{Le(e,()=>{xr===t&&(Kn=0,Ca=!1,j1(e,t,i))})};r>0?typeof setTimeout=="function"&&(Ca=!1,Kn=setTimeout(n,r)):typeof requestIdleCallback=="function"?(Ca=!0,Kn=requestIdleCallback(n,{timeout:P1})):typeof setTimeout=="function"&&(Ca=!1,Kn=setTimeout(n,Ai))}function Zr(){Te&&(Te.nonKhrEligible=!1),Ee&&Ee.drawFence&&vo(Ee.drawFence,!0),Ee=null,St=0,Il(vr,a)}function j1(e,t,r){if(V||!a||!Te||xr!==t||!Vd()||a.isContextLost&&a.isContextLost()){go();return}const n=!Rn();if(n){if(!Yd(e)){Zr();return}if(cr||jt){_i=!1;return}}else if(cr){Rt(e,t,Jf);return}const i=n?Math.min(Te.items.length,Fd):Te.items.length;if(Ee&&Ee.phase!=="draw"){if(Ee.phase==="drawWait"){const d=Ee.drawFence;let m=!1;try{m=l0(d)}catch{Zr(),go();return}if(!d||d.failed){Zr();return}if(!m){if(++St>=Ud){Zr();return}Rt(e,t,St>=Cd?Pd:Ai);return}Ee=null,St=0,Te.cursor<i?(Hn=typeof requestIdleCallback=="function",Rt(e,t,Qf)):Il(vr,a);return}const u=Ee.type==="kind"?Et[Ee.idx]:Ee.type==="post"?Yr[Ee.mode]:Ee.peak?sr:lr;if(u&&u===Ee.pend&&!u.done){let d=!1;try{d=Hd(u)}catch{Zr(),go();return}if(n&&(!u.fence||u.fence.failed)){Zr();return}if(!d){if(++St>=Ud){n&&Zr();return}Rt(e,t,St>=Cd?Pd:Ai);return}if(n&&Ee.type==="kind"&&!vt[Ee.idx]){Ee.phase="draw",St=0,Hn=typeof requestIdleCallback=="function",Rt(e,t,0);return}}else if(n&&Ee.pend?.fence?.failed){Zr();return}Ee=null,St=0,Te.cursor<i&&(Hn=typeof requestIdleCallback=="function",Rt(e,t,Qf));return}if(Hn&&(Hn=!1,typeof requestIdleCallback=="function")){Rt(e,t,0);return}const o=u=>{if((Te.retries=(Te.retries||0)+1)>=L1){_i=!1,Te.retries=0;return}Rt(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){Rt(e,t,0);return}if(bo()||r.didTimeout||r.timeRemaining()<D1){o(Xa);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!Te.checked){try{if(Nd.test(g.renderInfo()))return}catch{return}Te.checked=!0}if(jr.size||l<Te.wheelUntil){n?o(Xa):Rt(e,t,Xa);return}const c=l-Is;if(n&&c<Xa){o(Math.ceil(Xa-Math.max(0,c)));return}if(!n&&c>0&&c<Jf){Rt(e,t,Math.ceil(Jf-c));return}if(n&&Ee&&Ee.phase==="draw"){if(fa){o(Xa);return}const{idx:u,pend:d}=Ee;if(vt[u]||!Et[u]||Et[u]!==d){Ee=null,St=0,Te.cursor<i?(Hn=typeof requestIdleCallback=="function",Rt(e,t,Qf)):Il(vr,a);return}try{const m=tc(u);if(!a||a.isContextLost()){Zr();return}if(m&&Wn&&lo&&ye&&Qd(d,m,!1,!1,!0)&&!a.isContextLost()){const _=o0();if(!_.failed&&_.sync){Ee.phase="drawWait",Ee.drawFence=_,St=0,Te.retries=0,Rt(e,t,Ai);return}}}catch{}Zr();return}const f=()=>{if(!n&&typeof a.flush=="function")try{a.flush()}catch{}};for(;Te.cursor<i;){const u=Te.items[Te.cursor++];if(u.type==="kind"){let d=u.idx;if(d===16&&(!vt[Fa]||vt[0]||Et[0]||vt[16]||Et[16])&&(d=0),vt[d]||Et[d])continue;const m=Zf(d);if(Et[d]=m,n){if(Kd([m]),!m.fence||m.fence.failed||!m.fence.sync){Zr();return}Te.retries=0}else f();Ee={type:"kind",idx:d,pend:m},St=0,Rt(e,t,Ai);return}else if(u.type==="post"){if(Xn[u.mode]||Yr[u.mode])continue;const d=e0(u.mode);Yr[u.mode]=d,f(),Ee={type:"post",mode:u.mode,pend:d},St=0,Rt(e,t,Ai);return}else{if(u.peak?kn||sr:Mn||lr)continue;const d=u.peak?sr=Lt(Jn(),Hf,"ad_peak"):lr=Lt(Jn(),Vf,"adaptive");f(),Ee={type:"ad",peak:u.peak,pend:d},St=0,Rt(e,t,Ai);return}}}function c0(){V||!xi||!Te||_i||!Vd()||!Rn()&&(!Yd(te)||cr||jt||Te.cursor>=Fd&&!Ee)||(_i=!0,Rt(te,xr,Xa))}let ql=null;function f0(e){ql&&ql.u.u_img_mips&&a.uniform1i(ql.u.u_img_mips,e>0?e:1)}function Xl(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function nc(){return Ne&&ze&&Re&&ze===Re[0].fb?J[1]:0}function Zd(){return ze!=null&&(Zt.includes(ze)||Re&&ze===Re[0].fb)?1:0}function wo(e){const t=tc(e);if(!t)return;ql=t;const r=t.gen!==bt,n=!!t.u.u_ad_cur&&t.adCurSent!==Sr;if(rt===t.p&&!r&&!n)return;if(rt!==t.p&&(rt=t.p,zt(t.p)),!r){n&&(t.adCurSent=Sr,a.uniform1i(t.u.u_ad_cur,Sr));return}t.gen=bt;const i=t.u,o=Qr(),l=Jr(),c=En();i.u_vp&&a.uniform2f(i.u_vp,Ka>0?Ka:o/c,Ha>0?Ha:l/c),i.u_origin&&a.uniform2f(i.u_origin,ki,Si),i.u_scale&&a.uniform1f(i.u_scale,c),i.u_blur_layer&&a.uniform1i(i.u_blur_layer,Zd()),i.u_top&&a.uniform1f(i.u_top,Va>0?Va:l-nc()),i.u_map&&a.uniform4fv(i.u_map,pt),i.u_uvc&&a.uniform4fv(i.u_uvc,Ze),i.u_gb&&a.uniform4fv(i.u_gb,Yl),i.u_shape&&a.uniform4fv(i.u_shape,d0),i.u_rad&&a.uniform4fv(i.u_rad,m0),i.u_n&&a.uniform1i(i.u_n,jl),i.u_through&&a.uniform1f(i.u_through,$l),i.u_glight&&a.uniform2f(i.u_glight,Math.cos(Dr),Math.sin(Dr)),i.u_ad_box&&a.uniform4fv(i.u_ad_box,Sn),i.u_ad_n&&a.uniform1i(i.u_ad_n,Fo),i.u_ad_cur&&(t.adCurSent=Sr,a.uniform1i(i.u_ad_cur,Sr))}let u0=0;function em(){u0||typeof setTimeout!="function"||(u0=setTimeout(()=>{u0=0,Cu()},oh))}function ac(e,t){ga(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let i=0;i<8&&!n;i++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),ga(e),em(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function Wa(){if(a=Z.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!a)throw new Error("WebGL2 is required to run this application.");Yf(),so=a.getExtension("KHR_parallel_shader_compile"),Te={items:Sd,cursor:0,checked:!1,wheelUntil:0},kf=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS)|0||256,he=null,Ye=null,ht=!1,tr=!1,vt=new Array(bn).fill(null),Xn=new Array(Xr+1).fill(null),fo=!1,Pa=null,yl=null,rs=-1,ns=-1,qn=null,El=Tl=Rl=Al=null,Mn=null,kn=null,co=null,Mf=null,ql=null,Bf={},Ar={},ia={},wn=$s(a.VERTEX_SHADER,yd),Vr=Lt(wn,Kf,"rect"),Hr=Lt(wn,Wf,"flat"),ee=sc(),bt++,rt=null,Co(),Ml=null,ta=a.getParameter(a.MAX_TEXTURE_SIZE)|0||2048,Wn=a.createVertexArray(),a.bindVertexArray(Wn),Ns=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,Ns),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,12,0),a.vertexAttribDivisor(0,0),Kr=null,oo=0,lo=om(16,1),a.activeTexture(a.TEXTURE0),Vt=ac(a,Yt),ye=a.createTexture(),a.bindTexture(a.TEXTURE_2D,ye),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,1,1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)}let ie=null,Zn=0,ea=0,Qe=null,ot=null,en=0,tn=0,ki=0,Si=0,Ka=0,Ha=0,Va=0;const ic=4,tm=8;function $1(e,t){const r=Math.min(t-1,e+tm+1);for(let n=e+1;n<=r;n++){const i=Math.round(s[n*F+5]);if(i===15)return n>e+1;if(i!==0||s[n*F+20]!==0)return!1}return!1}function rm(e){if(!(s[e+18]<s[e+16]||s[e+19]<s[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(s[e+t]))return!1;for(let t=40;t<F;t++)if(s[e+t]!==0)return!1;return!0}function nm(e,t,r=!1){const n=Math.min(t-1,e+tm+1);for(let i=e+1;i<=n;i++){const o=i*F,l=Math.round(s[o+5]);if(l===15){if(r){for(let c=40;c<F;c++)if(s[o+c]!==0)return-1}return i}if(l!==0&&l!==2||s[o+20]!==0)return-1}return-1}let Er=[null,null,null,null],Zt=[null,null,null,null],Wl=0,Kl=0,Re=null,rn=0,nn=0,Tr=null;function am(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*F;if(s[n+5]!==0&&s[n+5]!==2||s[n+23]!==0||s[n+32]!==0||s[n+35]!==0)return null}return new Uint32Array(s.buffer,s.byteOffset+(e+1)*F*4,(t-e-1)*F)}function im(e,t,r,n,i){const o=r/i,l=n/i,c=Math.fround(i);if(e.length!==t.length||t.length%F!==0)return!1;const f=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let m=0;m<t.length;m+=F){const _=u[m+60]!==0||u[m+61]!==0||u[m+62]!==0||u[m+63]!==0,h=f[m+60]!==0||f[m+61]!==0||f[m+62]!==0||f[m+63]!==0,x=u[m+44]!==0||u[m+45]!==0||u[m+46]!==0||u[m+47]!==0,y=f[m+44]!==0||f[m+45]!==0||f[m+46]!==0||f[m+47]!==0;if(_!==h||x!==y)return!1;for(let p=0;p<F;p++){const b=f[m+p],A=u[m+p];if(Number.isNaN(b)||Number.isNaN(A))return!1;if(p===0){if(!(Math.abs(A-(b+o))<=d))return!1}else if(p===1){if(!(Math.abs(A-(b+l))<=d))return!1}else if(p>=16&&p<=19){const w=p&1?l:o;if(Math.abs(b)>=1e8){if(t[m+p]!==e[m+p])return!1}else{if(!(Math.abs(A-(b+w))<=d))return!1;const v=p&1?n:r,T=b*i,R=A*i,M=p<18,k=M?Math.ceil:Math.floor;if(k(R-.5)-k(T-.5)!==v)return!1;const L=Math.round(T-.5);if(Math.abs(T-(L+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let S=-1;S<=1;S++){const P=Math.fround((L+S+.5)/c),$=Math.fround((L+v+S+.5)/c);if((M?P>=b:P<=b)!=(M?$>=A:$<=A))return!1}}}else if(p>=40&&p<=43){const w=p&1?l:o;if(x){if(Math.abs(b)>=1e8){if(t[m+p]!==e[m+p])return!1}else if(!(Math.abs(A-(b+w))<=d))return!1}else if(t[m+p]!==e[m+p]&&!(Math.abs(A-(b+w))<=d))return!1}else if(p>=60&&p<=63){if(_){const w=p&1?l:o;if(Math.abs(b)>=1e8){if(t[m+p]!==e[m+p])return!1}else if(!(Math.abs(A-(b+w))<=d))return!1}}else if(p===33||p===34){const w=p===33?o:l;if(t[m+p]!==e[m+p]&&!(Math.abs(A-(b+w))<=d))return!1}else if(p===52||p===54||p===56||p===58){const w=p===56||p===58?o:l;if(u[m+p+1]!==0||f[m+p+1]!==0){if(!(Math.abs(A-(b+w))<=d))return!1}else if(t[m+p]!==e[m+p])return!1}else if(t[m+p]!==e[m+p])return!1}}return!0}function Q1(e,t,r,n){const i=Tr;if(!i||i.tw!==t||i.th!==r||i.sc!==n||i.sigma!==e.sigma||i.w!==e.w||i.h!==e.h||i.blPyW!==rn||i.blPyH!==nn||!Re?.[i.k]?.t||i.k!==xo(e.sigma*n,3,!1).k||i.bits.length!==e.bits.length)return!1;if(i.px0===e.px0&&i.py0===e.py0&&i.pb0===e.pb0){for(let f=0;f<i.bits.length;f++)if(i.bits[f]!==e.bits[f])return!1;return!fc()}if(g.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const o=e.px0-i.px0,l=e.py0-i.py0;return e.pb0-i.pb0!==-l?!1:im(i.bits,e.bits,o,l,n)&&!fc()}let ta=2048;function om(e,t){const r=a.createTexture();return a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),r}const lm=new WeakMap;function zt(e){a.useProgram(e),Ml=e}function sm(e){const t=Ml;if(!t)return;let r=lm.get(t);if(!r){const n=a.getUniformLocation(t,"u_inst");n&&a.uniform1i(n,6),r={loc:a.getUniformLocation(t,"u_base_inst"),sent:-1},lm.set(t,r)}r.loc&&r.sent!==e&&(a.uniform1i(r.loc,e),r.sent=e)}function cm(e){a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,lo),a.texSubImage2D(a.TEXTURE_2D,0,0,0,16,1,a.RGBA,a.FLOAT,e,0),sm(0)}const Xe=new Float32Array(F);function oc(e,t){if(!(Re&&rn>=e&&nn>=t)){if(Tr=null,Re&&a)for(const r of Re)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);rn=Math.min(Math.max(Qr(),e),Math.ceil(Math.max(e,rn)/256)*256),nn=Math.min(Math.max(Jr(),t),Math.ceil(Math.max(t,nn)/256)*256),Re=[];for(let r=0;r<4;r++)Re.push(an(a.RGBA8,rn+(1<<r)-1>>r,nn+(1<<r)-1>>r));Re.push(an(a.RGBA8,rn,nn));for(let r=1;r<4;r++)Re.push(an(a.RGBA8,Re[r].w,Re[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function J1(e){return e>0?Re[4+e]:Re[4]}function Z1(e,t,r){if(Wl!==t||Kl!==r){if(a)for(let n=0;n<ic;n++)Er[n]&&(a.deleteTexture(Er[n]),Er[n]=null),Zt[n]&&(a.deleteFramebuffer(Zt[n]),Zt[n]=null);else Er=[null,null,null,null],Zt=[null,null,null,null];Wl=t,Kl=r}if(!Er[e]){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),Er[e]=n,Zt[e]=i}}let ct=Af(),yo=0,Rr=new Int32Array(256),ft=new Int32Array(64);const ra=[0,0,0,0];let na=0,aa=0,Eo=0;const fm=new Float32Array(32),um=new Float32Array(32),e_=new Float32Array(36),Hl=new Float32Array(36);let Vl=0;const pt=new Float32Array(4),Ze=new Float32Array(4),Yl=new Float32Array(4),d0=new Float32Array(32),m0=new Float32Array(32);let jl=0,$l=0;function an(e,t,r){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{t:n,fb:i,w:Math.max(1,t),h:Math.max(1,r),format:e}}const p0=180,Ql=1.5,h0=3.5,dm=32768,_0=1.45,lt=16,lc=32,t_=.42,r_=64,An=32,mm=.09,pm=.5;function g0(){const e=[];for(let t=0;t<lt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Mn=null,Ar={},kn=null,ia={},oa=[null,null],la=[null,null],sa=null,Di=null,Li=0,Ue=g0(),To=0,Mr=0,ca=!1,Ya=0,Ro=0,er=1,Ao=0,Mo=!1,ko=!1;function sc(){const e=[];for(let t=0;t<An;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ee=sc();function n_(){for(const e of ee.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function a_(){if(!ee.tex[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,An,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),ee.tex[e]=t,ee.fb[e]=r}ee.cur=0}}function hm(){if(ee.prog)return;const e=ee.pending;ee.pending=null;const t=Ti(e||Lt(Jn(),kd,"veil"));if(t){ee.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ee.U[r]=a.getUniformLocation(t,r)}}function x0(e,t){if(er<0)return;if(er===0){for(let n=0;n<e;n++){const i=n*F;if(s[i+23]>=0)continue;const o=Math.round(s[i+5]);if(o!==2&&o!==7||!(s[i+6]>0))continue;const l=ee.slots.findIndex(c=>c.who===s[i+6]);l>=0&&(s[i+6]=-(l+1),Mt=-1)}return}let r=!1;for(let n=0;n<e;n++){const i=n*F;if(s[i+23]>=0)continue;const o=Math.round(s[i+5]);if(o!==2&&o!==7||s[i+6]===0)continue;if(s[i+6]<0){const f=Math.round(-s[i+6])-1;f>=0&&f<An&&(ee.slots[f].seen=t);continue}r=!0;const l=s[i+6];let c=ee.slots.findIndex(f=>f.who===l);if(c<0){let f=1/0;for(let u=0;u<An;u++){const d=ee.slots[u];if(d.who===0){c=u;break}d.seen!==t&&d.seen<f&&(f=d.seen,c=u)}if(c<0)continue;Object.assign(ee.slots[c],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ee.slots[c].seen=t,s[i+6]=-(c+1),Mt=-1}r&&!nt()&&(!ee.prog&&!ee.pending&&(ee.pending=Lt(Jn(),kd,"veil")),a_())}function i_(e,t,r,n,i,o,l=null){if(er<=0||!Qe||!ee.tex[0])return;const c=s[e*F+20];let f=!1,u=!1;for(let d=t;d<r;d++){const m=d*F,_=Math.round(s[m+5]);if((_===5||_===6)&&s[m+20]<0&&s[m+20]!==c){if(!l)break;u=!0;continue}if(_!==7||s[m+23]>=0||s[m+6]>=0)continue;const h=l?l[d]:0;if(u?h!==(c|0):h<0)continue;const x=Math.round(-s[m+6])-1;if(x<0||x>=An)continue;const y=ee.slots[x];if(y.updated===o)continue;if(!f){if(!ee.prog&&(hm(),!ee.prog))return;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,ee.fb[ee.cur]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ee.fb[1-ee.cur]),a.blitFramebuffer(0,0,An,1,0,0,An,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ee.fb[1-ee.cur]),a.viewport(0,0,An,1),a.enable(a.SCISSOR_TEST),zt(ee.prog),rt=ee.prog,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Qe),a.uniform1i(ee.U.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]),a.uniform1i(ee.U.u_prev,1),a.uniform4fv(ee.U.u_map,pt),a.uniform4fv(ee.U.u_uvc,Ze),f=!0}const[p,b,A,w]=io(s,m);a.scissor(x,0,1,1),a.uniform4f(ee.U.u_box,p,b,A,w),a.uniform4f(ee.U.u_ink,s[m+8],s[m+9],s[m+10],1),a.uniform4f(ee.U.u_param,y.isNew?1:0,i,x,mm),a.drawArrays(a.TRIANGLES,0,3),y.isNew?y.settleLeft=0:n?y.settleLeft=pm:y.settleLeft=Math.max(y.settleLeft-i,0),y.isNew=!1,y.updated=o,y.cx=p,y.cy=b,y.hx=A,y.hy=w}return f&&(ee.cur=1-ee.cur),f}function o_(e,t){let r=!1;for(let n=0;n<An;n++){const i=ee.slots[n];if(i.who!==0){if(e&&i.seen!==t){Object.assign(i,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}i.settleLeft>0&&(r=!0)}}return r}let ja=0,So=0,Do=0,Lo=0,kr=!1;const Sn=new Float32Array(lt*4);let Fo=0,Sr=0,Po=0,$a=!1;function l_(){for(let e=0;e<lt;e++){const t=Ue[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}To=0,ca=!1,Fo=0,Sr=0}function s_(){if(!oa[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,lt,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),oa[e]=t,la[e]=r}Li=0}}function c_(){if(sa)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_2D,e),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,lc,lt),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const t=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,t),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),sa=e,Di=t}function v0(){if(er<0){Fo=0;return}let e=0;for(let t=0;t<lt;t++){const r=Ue[t];r.active?(Sn[t*4]=r.cx,Sn[t*4+1]=r.cy,Sn[t*4+2]=r.hx,Sn[t*4+3]=r.hy,e=t+1):(Sn[t*4]=-1e9,Sn[t*4+1]=-1e9,Sn[t*4+2]=-1e9,Sn[t*4+3]=-1e9)}Fo=e}function _m(e,t,r,n,i,o,l,c=!1,f=null){if(er<=0||o<0)return[];const u=e*F;if(Math.round(s[u+5])!==6)return[];const m=s[u+23]>0,_=[];if(m){const y=s[u+7]<=.1&&s[u+11]<.12;if(s[u+14]<-.5&&!y){const b=.2126*s[u+8]+.7152*s[u+9]+.0722*s[u+10];_.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:s[u+11]>=.05&&b<.35?s[u+11]>.42?2:1:0,isInverting:s[u+6]<0?1:0,tintA:Math.min(Math.max(s[u+11],0),1)})}}else{const y=s[u+20];for(let p=e;p<t&&_.length<lt;p++){const b=p*F;if(s[b+20]!==y||Math.round(s[b+5])!==6||s[b+23]>0)continue;const A=s[b+7]<=.1&&s[b+11]<.12;if(!(s[b+14]<-.5)||A)continue;const v=.2126*s[b+8]+.7152*s[b+9]+.0722*s[b+10];_.push({cx:s[b]+s[b+2]*.5,cy:s[b+1]+s[b+3]*.5,hx:Math.max(s[b+2]*.5,1),hy:Math.max(s[b+3]*.5,1),isDark:s[b+11]>=.05&&v<.35?s[b+11]>.42?2:1:0,isInverting:s[b+6]<0?1:0,tintA:Math.min(Math.max(s[b+11],0),1)})}}const h=r&&r.through?1:0,x=[];for(const y of _){let p=-1,b=0,A=!1;for(let R=0;R<lt;R++){const M=Ue[R];if(M.active&&M.seenSerial===l&&M.isDark>0==y.isDark>0&&Math.hypot(y.cx-M.cx,y.cy-M.cy)<=2){p=R,(M.isDark!==y.isDark||M.isInverting!==y.isInverting||Math.abs(M.tintA-y.tintA)>.002||M.through!==h)&&(M.isDark=y.isDark,M.isInverting=y.isInverting,M.tintA=y.tintA,M.through=h,A=!0);break}}if(p<0){let R=r_+.001;for(let k=0;k<lt;k++){const L=Ue[k];if(!L.active||L.seenSerial===l||L.isDark>0!=y.isDark>0)continue;const S=Math.hypot(y.cx-L.cx,y.cy-L.cy);S<=R&&(R=S,p=k)}if(p<0){for(let L=0;L<lt;L++)if(!Ue[L].active){p=L;break}if(p<0){let L=1/0;for(let S=0;S<lt;S++)Ue[S].seenSerial!==l&&Ue[S].seenSerial<L&&(L=Ue[S].seenSerial,p=S);p<0&&(p=0)}b=1;const k=Ue[p];k.active=!0,k.isDark=y.isDark,k.isInverting=y.isInverting,k.through=h,k.tintA=y.tintA,k.lastBd=null,k.settleLeft=0,k.updatedSerial=0}else(Ue[p].isDark!==y.isDark||Ue[p].isInverting!==y.isInverting||Math.abs(Ue[p].tintA-y.tintA)>.002||Ue[p].through!==h)&&(Ue[p].isDark=y.isDark,Ue[p].isInverting=y.isInverting,Ue[p].through=h,Ue[p].tintA=y.tintA,A=!0);const M=Ue[p];M.cx=y.cx,M.cy=y.cy,M.hx=y.hx,M.hy=y.hy,M.seenSerial=l}const w=Ue[p];if(!b&&!A&&w.updatedSerial===l)continue;const v=f&&w.lastKey?f!==w.lastKey:w.lastBd!==i,T=n||A||!c&&v;w.lastKey=f,(b||T||w.settleLeft>0)&&(b||w.tintA>=.88?w.settleLeft=0:T?w.settleLeft=t_:w.settleLeft=Math.max(0,w.settleLeft-o),w.lastBd=i,w.updatedSerial=l,x.push({sid:p,isNew:b,isDark:w.isDark,isInverting:w.isInverting,through:w.through,tintA:w.tintA,cx:w.cx,cy:w.cy,hx:w.hx,hy:w.hy}))}return x}function gm(e,t,r,n,i){let o=i?0:Sr;if(er>=0&&e<t){const l=e*F;if(Math.round(s[l+5])===6){const c=s[l+23]>0,f=c?e+1:t;for(let u=e;u<f;u++){const d=u*F;if(Math.round(s[d+5])!==6||!c&&s[d+23]>0)continue;const m=s[d+7]<=.1&&s[d+11]<.12;if(s[d+14]>=-.5||m)continue;const _=.2126*s[d+8]+.7152*s[d+9]+.0722*s[d+10],h=s[d+11]>=.05&&_<.35?s[d+11]>.42?2:1:0,x=c?(r[0]+r[2])*.5:s[d]+s[d+2]*.5,y=c?(r[1]+r[3])*.5:s[d+1]+s[d+3]*.5;let p=-1;for(let b=0;b<lt;b++){const A=Ue[b];if(A.active&&(er===0||A.seenSerial===n)&&A.isDark>0==h>0&&Math.hypot(x-A.cx,y-A.cy)<=2){p=b;break}}if(p>=0){for(let b=0;b<lt;b++)o&1<<b&&Ue[b].active&&Math.hypot(x-Ue[b].cx,y-Ue[b].cy)<=2&&(o&=~(1<<b));o|=1<<p}}}}return o!==Sr?(Sr=o,!0):!1}function f_(e,t){if(!e.length||!Qe||!Od())return;s_();const r=Li,n=1-r,i=e.some(l=>l.isDark>0);a.disable(a.BLEND),a.disable(a.SCISSOR_TEST);let o=!1;if(i&&zd()){c_(),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ye),a.bindFramebuffer(a.FRAMEBUFFER,Di),a.viewport(0,0,lc,lt),a.enable(a.SCISSOR_TEST),zt(kn),rt=kn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Qe),a.uniform1i(ia.u_bd,0),a.uniform4fv(ia.u_map,pt),a.uniform4fv(ia.u_uvc,Ze);for(const l of e)l.isDark<=0||(a.scissor(0,l.sid,lc,1),a.uniform4f(ia.u_box,l.cx,l.cy,l.hx,l.hy),a.drawArrays(a.TRIANGLES,0,3));a.disable(a.SCISSOR_TEST),o=!0}a.bindFramebuffer(a.READ_FRAMEBUFFER,la[r]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,la[n]),a.blitFramebuffer(0,0,lt,1,0,0,lt,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,la[n]),a.viewport(0,0,lt,1),a.enable(a.SCISSOR_TEST),zt(Mn),rt=Mn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Qe),a.uniform1i(Ar.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,oa[r]),a.uniform1i(Ar.u_prev,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,o&&sa?sa:ye),a.uniform1i(Ar.u_peak,2),a.uniform4fv(Ar.u_map,pt),a.uniform4fv(Ar.u_uvc,Ze);for(const l of e)a.scissor(l.sid,0,1,1),a.uniform4f(Ar.u_box,l.cx,l.cy,l.hx,l.hy),a.uniform4f(Ar.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),a.drawArrays(a.TRIANGLES,0,3);a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ye),a.activeTexture(a.TEXTURE0),Li=n}function b0(){if(it>=0)return 1/60;const e=performance.now()/1e3,t=To>0?Math.min(Math.max(e-To,0),.1):1/60;return To=e,t}function w0(e){if(Ya||it>=0||fa)return;Ya=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{Le(e,()=>{if(Ya=0,!(V||!ca&&!Kc()||ja<=0)&&!(cr||jt)){if(e===0?$n:ae[e]?.pending){w0(e);return}Ft=!0,et=!1,At=[],nt()?Pe.backend.presentFromCache():lu(!0)}})})}function y0(e,t){let r=!1;for(let n=0;n<lt;n++){const i=Ue[n];if(i.active){if(e&&i.seenSerial!==t){i.active=!1,i.settleLeft=0,i.lastBd=null;continue}i.settleLeft>0&&(r=!0)}}o_(e,t)&&(r=!0),ca=r,r&&w0(te)}function xm(){for(const e of ct)e.valid=!1,e.refs=null;if(qe&&qe.glassSlots)for(let e=0;e<qe.glassSlots.length;e++)qe.glassSlots[e].valid=!1,qe.glassSlots[e].refs=null}function Jl(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*F+20]===t)return!0;return!1}function Zl(e){const t=Math.fround(e);for(let r=0;r<gr;r++)Jl(ct[r],t)&&(ct[r].valid=!1,ct[r].refs=null);if(qe&&qe.glassSlots)for(let r=0;r<qe.glassSlots.length;r++)Jl(qe.glassSlots[r],t)&&(qe.glassSlots[r].valid=!1,qe.glassSlots[r].refs=null);if(jn)for(let r=0;r<at;r++){const n=ae[r];if(!(!n||r===te)){if(n.glassSlots)for(let i=0;i<gr;i++)Jl(n.glassSlots[i],t)&&(n.glassSlots[i].valid=!1,n.glassSlots[i].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let i=0;i<n.wgpuWin.glassSlots.length;i++)Jl(n.wgpuWin.glassSlots[i],t)&&(n.wgpuWin.glassSlots[i].valid=!1,n.wgpuWin.glassSlots[i].refs=null)}}}function Co(e=!1){ie=null,Zn=0,ea=0,Qe=null,ot=null,en=0,tn=0,ki=0,Si=0,Ka=0,Ha=0,Va=0,Er=[null,null,null,null],Zt=[null,null,null,null],Wl=0,Kl=0,Re=null,rn=0,nn=0,Tr=null;for(let t=0;t<gr;t++){const r=ct[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}oa=[null,null],la=[null,null],sa=null,Di=null,Li=0,xm(),l_(),e||(ee.tex=[null,null],ee.fb=[null,null],ee.cur=0,n_(),kr=!1)}function vm(e=!1){if(ie&&a)for(const t of ie)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(ot&&a)for(const t of ot)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(Tr=null,Re&&a)for(const t of Re)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(a){for(let t=0;t<ic;t++)Er[t]&&a.deleteTexture(Er[t]),Zt[t]&&a.deleteFramebuffer(Zt[t]);for(let t=0;t<gr;t++){const r=ct[t];r.bt&&(a.deleteFramebuffer(r.bfb),a.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)la[t]&&a.deleteFramebuffer(la[t]),oa[t]&&a.deleteTexture(oa[t]),!e&&ee.fb[t]&&a.deleteFramebuffer(ee.fb[t]),!e&&ee.tex[t]&&a.deleteTexture(ee.tex[t]);Di&&a.deleteFramebuffer(Di),sa&&a.deleteTexture(sa)}Co(e)}function cc(){if(Vl++,$a){if(Te&&Te.items!==$f&&(Te.items=$f,Te.cursor=0),Po=0,a)for(let e=0;e<gr;e++){const t=ct[e];t.bt&&Vl-t.lastFrame>=p0&&(a.deleteFramebuffer(t.bfb),a.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Po<p0&&++Po===p0&&(ie||ct.some(e=>e.bt))&&vm();$a=!1}function u_(){for(let e=0;e<at;e++){const t=ae[e];!t||e!==0&&t.closed||Le(e,()=>{vm(e===0&&Ce&&jt&&kr),Po=0,he&&a&&(a.deleteTexture(he.t),a.deleteFramebuffer(he.fb)),Ye&&a&&(a.deleteTexture(Ye.t),a.deleteFramebuffer(Ye.fb)),he=null,Ye=null,ht=!1,tr=!1})}fn.length>F*8192&&(fn=new Float32Array(0)),Rr.length>4096&&(Rr=new Int32Array(256)),Me.kind.length>16384&&w_(),s.length>F*8192&&!(te===0&&Ce&&jt)&&(s=new Float32Array(F*4096))}function E0(){Ce&&(Ot(Ce),Le(0,()=>{Bl(),Nt=0,Vn=!1}))}function T0(){Le(0,()=>{Nt>0&&(Vn=!0)})}function R0(){!Ce||bo()||Le(0,()=>{!jt||!kr||!a||a.isContextLost()||(Ce.fence&&(Ce.started=performance.now()),Jd(0,xr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)T0(),E0(),u_();else{R0();for(const e of Ae.values())e.kind===1&&e.doc===document&&e.videoDirty&&Wc(e)}}),document.addEventListener("freeze",()=>{If=!0,T0(),E0()}),document.addEventListener("resume",()=>{If=!1,R0()}),window.addEventListener("pagehide",e=>{Nf=!0,T0(),E0(),Ce&&!e.persisted&&Le(0,()=>Ol(Oa))}),window.addEventListener("pageshow",()=>{Nf=!1,R0()});function bm(e,t){if(!(ie&&Zn>=e&&ea>=t)){if(ie)for(const r of ie)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);Zn=Math.min(Math.max(Qr(),e),Math.max(512,Math.ceil(Math.max(e,Zn)/256)*256)),ea=Math.min(Math.max(Jr(),t),Math.max(512,Math.ceil(Math.max(t,ea)/256)*256)),ie=[];for(let r=0;r<4;r++)ie.push(an(r===0?a.RGBA8:a.RGB10_A2,Zn+(1<<r)-1>>r,ea+(1<<r)-1>>r));ie.push(an(a.RGB10_A2,Zn,ea));for(let r=1;r<4;r++)ie.push(an(a.RGB10_A2,ie[r].w,ie[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function es(e){return e>0?ie[4+e]:ie[4]}function d_(e,t){return!e||e.fb==null||!a||typeof a.invalidateFramebuffer!="function"||od()?!1:t?!!(Re&&Re.includes(e)):!!(ie&&e!==ie[0]&&ie.includes(e))}function wm(e,t){if(ot&&en>=e&&tn>=t)return;if(ot)for(const l of ot)a.deleteTexture(l.t),a.deleteFramebuffer(l.fb);const r=Math.max(Qr(),2048),n=Math.max(Jr(),2048),i=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));en=Math.max(i,en),tn=Math.max(o,tn),ot=[an(a.RGBA8,en,tn),an(a.RGBA8,en+1>>1,tn+1>>1),an(a.RGBA8,en+3>>2,tn+3>>2),an(a.RGBA8,en,tn)],a.bindFramebuffer(a.FRAMEBUFFER,null)}function Be(e,t,r,n,i,o,l,c,f,u,d=!1,m=null,_=0,h=0){const x=r0(l);if(!x)return!1;rt!==x.p&&(rt=x.p,zt(x.p));const y=x.u;return a.bindFramebuffer(a.FRAMEBUFFER,n.fb),d_(n,d)&&a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),d&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.viewport(0,0,i,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e.t),y.u_a&&a.uniform4f(y.u_a,1/e.w,1/e.h,l,c),y.u_b&&(l===1||l===8?a.uniform4f(y.u_b,(_+t-.5)/e.w,(h+r-.5)/e.h,_/e.w,h/e.h):a.uniform4f(y.u_b,(t-.5)/e.w,(r-.5)/e.h,f,u)),m&&y.u_c&&a.uniform4fv(y.u_c,m),a.drawArrays(a.TRIANGLES,0,3),!0}function ts(){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)}let he=null,Ye=null,ht=!1,ze=null,rs=-1,ns=-1,fa=!1,At=[],et=!1,Ft=!1,on=!1,Gt=!1,Ne=!1,tr=!1,Fi=0,Pi=0,Uo=0,No=0,Qa=0,Ja=0;const J=[0,0,0,0];let Dr=0;function A0(e=!1){if(qe&&(qe.cvOk=!1,qe.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function ym(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==Dr&&(Dr=t,bt++,ht=!1,A0(!1))}function Em(e,t,r,n){Ft=!0,r<0||n<0?et=!0:r>0&&n>0&&At.push([e,t,r,n])}function Tm(e,t,r,n,i,o){const l=i|0,c=o|0;if(!(l===0&&c===0)){if(Ft=!0,tr){et=!0,tr=!1;return}tr=!0,Fi=e,Pi=t,Uo=r,No=n,Qa=l,Ja=c}}function m_(){const e=Z.width,t=Z.height,r=e*4,n=new Uint8Array(r*t),i=new Uint8Array(r*t);a.readPixels(0,0,e,t,a.RGBA,a.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)i.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:i}}function p_(){const e=a.getExtension("WEBGL_debug_renderer_info");return e?a.getParameter(e.UNMASKED_RENDERER_WEBGL):a.getParameter(a.RENDERER)}function h_(e){return e===11?ul:e!==10||(fl=a.getExtension("WEBGL_lose_context"),!fl)?!1:(ul=!1,fl.loseContext(),!0)}function fc(){return!a||typeof a.isContextLost=="function"&&a.isContextLost()}const uc={kind:"webgl2",info:p_,readCanvasRgba:m_,drive:h_,present:$_,canPresentQuiet:Dp,renderDirty:Em,renderScrollShift:Tm,glassLightAngle:ym,isLost:fc};let He=uc;g.backendKind=()=>ne,g.backendInfo=()=>{let e="";if(ne==="webgpu"||ne==="webgl2"&&a)try{e=String(He.info()??"")}catch{e=""}return{backend:ne,requested:Gs(),fallbackReason:Se,renderer:e}},g.glassLightAngle=e=>He.glassLightAngle(e),g.renderDirty=(e,t,r,n)=>He.renderDirty(e,t,r,n),g.renderScrollShift=(e,t,r,n,i,o)=>He.renderScrollShift(e,t,r,n,i,o);function Rm(e,t,r){const n=Ft,i=et,o=At;if(Ft=!1,et=!1,At=[],!n||i||!e||on)return null;const l=Z.width,c=Z.height,f=[];for(let u=0;u<o.length;u++){const[d,m,_,h]=o[u];if(d*de>=l||m*de>=c||(d+_)*de<=0||(m+h)*de<=0)continue;const x=Math.max(0,Math.floor(d*de)-1),y=Math.max(0,Math.floor(m*de)-1),p=Math.min(l,Math.ceil((d+_)*de)+1),b=Math.min(c,Math.ceil((m+h)*de)+1);p>x&&b>y&&(f.push([x,c-b,p-x,b-y]),t&&u>=r&&t.push([x,c-b,p,c-y]))}return f}function dc(e,t,r,n){let i,o;try{if(i=a.createTexture(),!i)return null;if(a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,e,t,r),o=a.createFramebuffer(),o&&(a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),!n||a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))return{t:i,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&a.deleteFramebuffer(o),i&&a.deleteTexture(i),null}function __(e=!1){const t=Z.width,r=Z.height;if(he&&he.w===t&&he.h===r||(he&&(a.deleteTexture(he.t),a.deleteFramebuffer(he.fb)),Ye&&(a.deleteTexture(Ye.t),a.deleteFramebuffer(Ye.fb),Ye=null),he=null,ht=!1,!(t>0&&r>0)))return;const n=te===0&&Ce;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}he=dc(a.RGBA8,t,r,e),e&&!he&&(n.failedCanvas={w:t,h:r})}function g_(){const e=Z.width,t=Z.height;Ye&&Ye.w===e&&Ye.h===t||(Ye&&(a.deleteTexture(Ye.t),a.deleteFramebuffer(Ye.fb)),Ye=null,e>0&&t>0&&(Ye=dc(a.RGBA8,e,t,!0)))}function mc(){return!(It>0)||!(Tt>0)||!(de>0)||Math.abs(It*de-Z.width)>=.5||Math.abs(Tt*de-Z.height)>=.5}function as(e,t,r,n,i,o,l){let c=!0;for(;c&&r>e&&n>t;){c=!1;for(let f=0;f<l.length&&r>e&&n>t;f++){const u=l[f];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],c=!0),u[3]>=n&&u[1]<n&&(n=u[1],c=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],c=!0),u[2]>=r&&u[0]<r&&(r=u[0],c=!0))}}r>e&&n>t&&a.blitFramebuffer(e+i,t+o,r+i,n+o,e,t,r,n,a.COLOR_BUFFER_BIT,a.NEAREST)}function x_(e,t,r){const n=Z.width,i=Z.height;if(!(n>0&&i>0)||mc())return!1;const o=Math.max(0,Math.ceil(Fi*de-1e-6)),l=Math.max(0,Math.ceil(Pi*de-1e-6)),c=Math.min(n,Math.floor((Fi+Uo)*de+1e-6)),f=Math.min(i,Math.floor((Pi+No)*de+1e-6)),u=c-o,d=f-l,m=Math.abs(Qa),_=Math.abs(Ja);if(u<=0||d<=0||m===0&&_===0||m>=u||_>=d)return!1;const h=[];for(let R=0;R<r.length;R++){const M=r[R],k=Math.max(0,M[0]),L=Math.max(0,M[1]),S=Math.min(n,M[0]+M[2]),P=Math.min(i,M[1]+M[3]);S>k&&P>L&&h.push([k,L,S,P])}const x=i-f,y=i-l,p=Qa,b=-Ja;a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,t),x>0&&as(0,0,n,x,0,0,h),y<i&&as(0,y,n,i,0,0,h),o>0&&as(0,x,o,y,0,0,h),c<n&&as(c,x,n,y,0,0,h);const A=Math.max(o,o+p),w=Math.min(c,c+p),v=Math.max(x,x+b),T=Math.min(y,y+b);return w>A&&T>v&&as(A,v,w,T,-p,-b,h),a.bindFramebuffer(a.FRAMEBUFFER,t),!0}function Ci(e,t,r,n=null,i=!1){const o=e*F,l=Math.round(s[o+5]),c=En(),f=Gd(o,l,c),{isContained:u,isProgressive:d,blur:m,dualW:_,isDual:h,dualWsp:x,sp:y,k:p,sg:b}=f,A=l===6&&s[o+23]>0,w=l===6&&!A,v=l===6&&Math.abs(s[o+7])<.01&&s[o+11]>.005&&s[o+11]<.31?2.2:1;let T=u||d?0:3*m+(l===6?s[o+21]*v*(1+Math.abs(s[o+22]))+Math.max(s[o+23],0):0)+2,R=1e9,M=1e9,k=-1e9,L=-1e9,S=0;i||(fm.fill(0),um.fill(0));const P=fm,$=um;for(let O=e;O<t;O++){const G=O*F;let j=Math.max(s[G],s[G+16]),Q=Math.max(s[G+1],s[G+17]),me=Math.min(s[G]+s[G+2],s[G+18]),ue=Math.min(s[G+1]+s[G+3],s[G+19]);if(l===6){const xe=Math.max(w?s[G+23]:s[o+23],0)+(w&&s[G+23]<-.5?8:0);if(j=s[G]-xe,Q=s[G+1]-xe,me=s[G]+s[G+2]+xe,ue=s[G+1]+s[G+3]+xe,!i&&A&&S<8){for(let fe=0;fe<4;fe++)P[S*4+fe]=s[G+fe];if(Math.max(Math.abs(s[G+36]),Math.abs(s[G+37]),Math.abs(s[G+38]),Math.abs(s[G+39]))>0)for(let fe=0;fe<4;fe++)$[S*4+fe]=s[G+36+fe];else for(let fe=0;fe<4;fe++)$[S*4+fe]=s[G+4];S++}if(w){const fe=3*m+s[G+21]*v*(1+Math.abs(s[G+22]))+Math.max(s[G+23],0)+2;fe>T&&(T=fe)}}else l===5&&s[G+21]===0&&s[G+22]===0&&s[G+23]<-.5&&s[G+23]>-2.5&&(j=Math.max(s[G]-8,s[G+16]),Q=Math.max(s[G+1]-8,s[G+17]),me=Math.min(s[G]+s[G+2]+8,s[G+18]),ue=Math.min(s[G+1]+s[G+3]+8,s[G+19]));R=Math.min(R,j),M=Math.min(M,Q),k=Math.max(k,me),L=Math.max(L,ue)}const W=Io(r),X=(l===5||w)&&s[o+20]<0?W.tidAt.get(s[o+20]):null;for(let O=0;X&&O<X.length;O++){const G=X[O];if(G<t)continue;const j=G*F;if(w){const Q=Math.max(s[j+23],0)+(s[j+23]<-.5?8:0);R=Math.min(R,s[j]-Q),M=Math.min(M,s[j+1]-Q),k=Math.max(k,s[j]+s[j+2]+Q),L=Math.max(L,s[j+1]+s[j+3]+Q);{const me=3*m+s[j+21]*v*(1+Math.abs(s[j+22]))+Math.max(s[j+23],0)+2;me>T&&(T=me)}}else{const Q=s[j+21]===0&&s[j+22]===0&&s[j+23]<-.5&&s[j+23]>-2.5?8:0;R=Math.min(R,Math.max(s[j]-Q,s[j+16])),M=Math.min(M,Math.max(s[j+1]-Q,s[j+17])),k=Math.max(k,Math.min(s[j]+s[j+2]+Q,s[j+18])),L=Math.max(L,Math.min(s[j+1]+s[j+3]+Q,s[j+19]))}}let N=R,q=M,U=k,B=L;d&&([N,q,U,B]=X1(o,m,[N,q,U,B]));for(let O=t;O<r;){const G=O*F,j=Math.round(s[G+5]);if(j===8){let Q=Math.round(s[G+12]);Q<0&&(Q=0),O+1+Q>r&&(Q=r-O-1),O+=1+Q;continue}if((j===5||j===6)&&s[G+20]<0&&s[G+20]!==s[o+20])break;if((j===2||j===7||j===10||j===11||j===18)&&s[G+23]<0&&(!n||n[O]>=0)){let Q,me,ue,xe;j===2||j===7?[Q,me,ue,xe]=io(s,G):j===10?(Q=s[G]+s[G+2]*.5,me=s[G+1]+s[G+3]*.5,ue=xe=Math.max(-s[G+23]*.5,1)):(Q=s[G]+s[G+2]*.5+s[G+6],me=s[G+1]+s[G+3]*.5+s[G+7],ue=xe=Math.max(-s[G+23]*.5,1)),N=Math.min(N,Q-ue),q=Math.min(q,me-xe),U=Math.max(U,Q+ue),B=Math.max(B,me+xe)}O++}const Y=Qr(),H=Jr(),re=Math.max(0,Math.floor((N-T)*c)),pe=Math.min(Y,Math.ceil((U+T)*c)),se=Math.max(0,H-Math.ceil((B+T)*c)),ce=Math.min(H,H-Math.floor((q-T)*c));if(pe<=re||ce<=se||k<=R||L<=M)return null;if(i)return{px0:re,pb0:se,w:pe-re,h:ce-se,top:H};if(Ne&&(pe<=J[0]||J[0]+J[2]<=re||ce<=J[1]||J[1]+J[3]<=se))return null;const ke=pe-re,E=ce-se,D=(u||d)&&(s[o+4]!==0||[24,25,26,27,44,45,46,47].some(O=>s[o+O]>0));let K=null;if(D){K=e_,K.set([re/c,(H-se)/c,1/c,-1/c],0),K.set([s[o],s[o+1],s[o]+s[o+2],s[o+1]+s[o+3]],4),d&&(K[4]=Math.min(K[4],N),K[5]=Math.min(K[5],q),K[6]=Math.max(K[6],U),K[7]=Math.max(K[7],B));for(let O=0;O<4;O++)K[8+O]=s[o+36+O],K[12+O]=s[o+(s[o+24]>0||s[o+25]>0||s[o+26]>0||s[o+27]>0?60:16)+O],K[16+O]=s[o+24+O],K[20+O]=s[o+28+O],K[24+O]=s[o+40+O],K[28+O]=s[o+44+O],K[32+O]=s[o+48+O]}const z=d?[s[o+52],s[o+53],s[o+54],s[o+55]]:null,oe=d?[s[o+56],s[o+57],s[o+58],s[o+59]]:null;let le=0,_e=0,ut=ke,On=E;if(d){let O=Math.floor(R*c)-re-2,G=H-Math.ceil(L*c)-se-2,j=Math.ceil(k*c)-re+2,Q=H-Math.floor(M*c)-se+2;O<0&&(O=0),G<0&&(G=0),j>ke&&(j=ke),Q>E&&(Q=E),j<=O&&(O=0,j=ke),Q<=G&&(G=0,Q=E),le=O,_e=G,ut=j-O,On=Q-G}let zn=!1;if(l===6){const O=N-T,G=q-T,j=U+T,Q=B+T;for(let me=0;me<W.holesN;me++){const ue=W.holes[me];if(ue>=e)break;if(W.kind[ue]!==9)continue;const xe=ue*F,fe=Math.max(s[xe],s[xe+16]),Ie=Math.max(s[xe+1],s[xe+17]),tt=Math.min(s[xe]+s[xe+2],s[xe+18]),ve=Math.min(s[xe+1]+s[xe+3],s[xe+19]);if(fe<tt&&Ie<ve&&fe<j&&O<tt&&Ie<Q&&G<ve){zn=!0;break}}}return{px0:re,pb0:se,w:ke,h:E,top:H,k:p,contained:D,progressive:d,dualScale:h,dualW:_,dualWsp:x,n:S,through:zn,sg:b,sp:y,fade:z,fadex:oe,visX:le,visY:_e,visW:ut,visH:On,gb:[R-2,M-2,k+2,L+2],shape:P,rad:$,edge:K}}function M0(e,t){let r=Math.round(s[e*F+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function k0(e){return e===8||e===14||e===15}function Am(e,t,r,n,i=null,o=null,l=null){if(!e||!e.length||t<=0)return;const c=Qr(),f=Jr(),u=[],d=Ne;Ne=!1,ln.clear();const m=new Set;let _=t,h=0,x=0;for(;_>0&&Math.round(s[(_-1)*F+5])===12;)_--;for(let p=0;p<_;){const b=Math.round(s[p*F+5]),A=s[p*F+20]|0;if(b===12){p++;continue}if(k0(b)&&(x=0),b===8){p+=1+M0(p,_);continue}if(b===14||b===15){b===14?h++:h&&h--,p++;continue}if(A>=0||A===x){p++;continue}const w=s[p*F+20];m.has(w)?ln.set(w,null):m.add(w);let v=p+1;for(;v<_&&(s[v*F+20]|0)===A&&Math.round(s[v*F+5])===b;)v++;x=A;const T=Ci(p,v,t,r,!0);if(T){i&&!h&&(b===5||b===6)&&i.set(p,{end:v,m:T});const R=[Math.max(0,T.px0-1),Math.max(0,T.pb0-1),Math.min(c,T.px0+T.w+1),Math.min(f,T.pb0+T.h+1)],M=n&&!h&&(b===5||b===6)&&!o?.some(k=>R[0]<k[2]&&R[2]>k[0]&&R[1]<k[3]&&R[3]>k[1]);u.push({start:p,end:v,box:R,probe:M,hit:!1})}p=v}let y;do{y=!1;for(const p of e){let b=p[0],A=p[1],w=b+p[2],v=A+p[3];for(const T of u){const R=T.box;if(!(b>=R[2]||w<=R[0]||A>=R[3]||v<=R[1])){if(T.probe){T.probe=!1;const M=Ci(T.start,T.end,t,r),k=D0(T.start,t,_,M,r)&&(l?l(M,n,T.start):Nm(M,n,T.start));k&&(l?k.tex:k.bt)&&(Ni.has(k)||Ni.size<gr-Bm-1)?(Ni.add(k),ls.set(T.start,k),ss(T.start,k),T.hit=!0):ss(T.start,null)}T.hit||(b>R[0]||A>R[1]||w<R[2]||v<R[3])&&(b=Math.min(b,R[0]),A=Math.min(A,R[1]),w=Math.max(w,R[2]),v=Math.max(v,R[3]),y=!0)}}p[0]=b,p[1]=A,p[2]=w-b,p[3]=v-A}for(let p=0;p<e.length;p++){const b=e[p];let A=b[0],w=b[1],v=A+b[2],T=w+b[3];for(let R=p+1;R<e.length;){const M=e[R],k=M[0],L=M[1],S=k+M[2],P=L+M[3];A<=S&&k<=v&&w<=P&&L<=T?(A=Math.min(A,k),w=Math.min(w,L),v=Math.max(v,S),T=Math.max(T,P),b[0]=A,b[1]=w,b[2]=v-A,b[3]=T-w,e.splice(R,1),y=!0):R++}}}while(y);Ne=d}function S0(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function Mm(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ie[4]:e.dualScale&&e.sg<=t?es(e.k):ie[e.k]}function v_(e,t,r,n){const[i,o]=S0(e),l=e.progressive?0:e.k,c=1<<l,f=En();for(let u=0;u<4;u++)Yl[u]=e.gb[u];d0.set(e.shape),m0.set(e.rad),jl=e.n,$l=e.through?1:0,Qe=t,pt[0]=f/c/r,pt[1]=-f/c/n,pt[2]=-e.px0/c/r,pt[3]=(e.top-e.pb0)/c/n,e.progressive?(Ze[0]=(e.visX+.5)/r,Ze[1]=(e.visY+.5)/n,Ze[2]=(e.visX+e.visW-.5)/r,Ze[3]=(e.visY+e.visH-.5)/n):(Ze[0]=.5/r,Ze[1]=.5/n,Ze[2]=(i[l]-.5)/r,Ze[3]=(o[l]-.5)/n)}function km(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const i=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),c=.5+i,f=o+l,u=i/c,d=(2*o+3*l)/Math.max(f,1e-6),m=.5/(c+f);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=f*m,r[5]=c*m,r[6]=c*m,r[7]=f*m,r[17]=1}else{const i=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=i&&o<7;l+=2,o++){const c=Math.exp(l*l*n),f=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*c+(l+1)*f)/(c+f),r[o*2+1]=c+f}r[16]=o}}function b_(e){const t=e.w,r=e.h,n=e.k,i=e.contained,o=g.env("INVAR_BLUR_FUSED")!=="0"&&!(Ce&&te===0),l=!!(ze&&he&&ze===he.fb&&he.t&&n>=1&&!e.progressive&&!i);bm(t,r),a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),l||(a.bindFramebuffer(a.READ_FRAMEBUFFER,ze),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ie[0].fb),!od()&&typeof a.invalidateFramebuffer=="function"&&a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)),ts();const[c,f]=S0(e);if(e.dualScale){if(!Be(l?he:ie[0],c[0],f[0],ie[1],c[1],f[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const d=(e.dualWsp>0?e.dualWsp:14)*En()/8,m=.75*(1-1/64)/3+1/6,_=Math.sqrt(Math.max(d*d-m,0));if(n===1&&_>=Ql&&o){if(!Be(ie[1],c[1],f[1],ie[3],c[3],f[3],8,0,0,0))return}else for(let w=2;w<=3;w++)if(!Be(ie[w-1],c[w-1],f[w-1],ie[w],c[w],f[w],1,0,0,0))return;if(_>.3){const w=es(3);if(!Be(ie[3],c[3],f[3],w,c[3],f[3],6,_,1,0)||!Be(w,c[3],f[3],ie[3],c[3],f[3],6,_,0,1))return}const h=Hl;h.fill(0);const x=1<<3-n,y=ie[3].w,p=ie[3].h;h[16]=(c[3]-.5)/y,h[17]=(f[3]-.5)/p,h[18]=1-e.dualW,h[19]=n>0?.277:0,h[20]=1/(x*y),h[21]=1/(x*p),h[22]=1/y,h[23]=1/p;const b=n>0?.55:.3,A=es(n);if(e.sg>b){if(!Be(ie[n],c[n],f[n],A,c[n],f[n],2,e.sg,1,0))return;a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),Be(A,c[n],f[n],ie[n],c[n],f[n],5,e.sg,0,1,!1,h)}else a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),Be(ie[n],c[n],f[n],A,c[n],f[n],5,0,0,0,!1,h);ts();return}if(e.progressive){if(i){if(!Be(ie[0],t,r,ie[4],t,r,3,0,0,0,!1,e.edge))return;a.bindFramebuffer(a.READ_FRAMEBUFFER,ie[4].fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ie[0].fb),a.blitFramebuffer(0,0,t,r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)}let u=0;for(let _=1;_<=n;_++){const h=n0(e.sp,_,n),x=u+.75*(1<<2*_-2),y=Math.max(h*h-x,0),p=Math.sqrt(y)/(1<<_),b=c[_]*f[_]<=dm,A=o&&p>.3&&(b?p<=h0:p<=_0),w=es(_);if(A){if(!Be(ie[_-1],c[_-1],f[_-1],w,c[_],f[_],1,0,0,0)||(km(p,!b,Hl),!Be(w,c[_],f[_],ie[_],c[_],f[_],7,p,0,0,!1,Hl)))return}else if(!Be(ie[_-1],c[_-1],f[_-1],ie[_],c[_],f[_],1,0,0,0)||p>.3&&(!Be(ie[_],c[_],f[_],w,c[_],f[_],2,p,1,0)||!Be(w,c[_],f[_],ie[_],c[_],f[_],2,p,0,1)))return;u=Math.max(x,h*h)}const d=En(),m=Hl;m.fill(0),m[0]=e.px0/d,m[1]=(e.top-e.pb0)/d,m[2]=1/d,m[3]=-1/d;for(let _=0;_<4;_++)m[4+_]=e.fade[_],m[8+_]=e.fadex[_];m[12]=e.sp,m[13]=n;for(let _=0;_<4;_++){const h=1<<_,x=ie[_].w,y=ie[_].h;m[16+_*4+0]=1/(h*x),m[16+_*4+1]=1/(h*y),m[16+_*4+2]=(c[_]-.5)/x,m[16+_*4+3]=(f[_]-.5)/y}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ie[1].t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ie[2].t),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),a.enable(a.SCISSOR_TEST),a.scissor(e.visX,e.visY,e.visW,e.visH),Be(ie[0],t,r,ie[4],t,r,4,0,0,0,!1,m),a.disable(a.SCISSOR_TEST),ts();return}if(!(i&&!Be(ie[0],t,r,ie[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!i&&e.sg>.3&&(n>=3||e.sg>=Ql)&&o){if(!Be(l?he:ie[0],c[0],f[0],ie[2],c[2],f[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let u=3;u<=n;u++)if(!Be(ie[u-1],c[u-1],f[u-1],ie[u],c[u],f[u],1,0,0,0))return}else for(let u=1;u<=n;u++){const d=u===1&&l;if(!Be(d?he:u===1&&i?ie[4]:ie[u-1],c[u-1],f[u-1],ie[u],c[u],f[u],1,0,0,0,!1,null,d?e.px0:0,d?e.pb0:0))return}if(e.sg>.3){const u=Mm(e),d=i&&n===0?ie[0]:es(n);if(!Be(u,c[n],f[n],d,c[n],f[n],2,e.sg,1,0))return;Be(d,c[n],f[n],u,c[n],f[n],2,e.sg,0,1)}}}function Sm(e,t,r,n){const i=e*F,o=Math.round(s[i+5]),l=o===17?0:s[i+32];if(l!==0&&o===6&&(s[i+23]>0||s[t*F+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let c=o===2||o===14||o===15?Math.abs(s[i+7])*3+2:1;const f=(o===0||o===5)&&s[i+21]===0&&s[i+22]===0&&s[i+23]<-.5&&s[i+23]>-2.5;o===6?c=Math.max(s[i+23],s[t*F+23],0)+(s[i+23]<-.5?9:2):f&&(c=9),c+=1;const u=Math.min(s[i],s[i]+s[i+2])-c,d=Math.max(s[i],s[i]+s[i+2])+c,m=Math.min(s[i+1],s[i+1]+s[i+3])-c,_=Math.max(s[i+1],s[i+1]+s[i+3])+c;let h=u,x=d,y=m,p=_;if(l!==0){const b=Math.cos(l),A=Math.sin(l),w=s[i+33],v=s[i+34],T=u-w,R=d-w,M=m-v,k=_-v,L=w+b*T-A*M,S=v+A*T+b*M,P=w+b*R-A*M,$=v+A*R+b*M,W=w+b*T-A*k,X=v+A*T+b*k,N=w+b*R-A*k,q=v+A*R+b*k;h=Math.min(L,P,W,N)-1,x=Math.max(L,P,W,N)+1,y=Math.min(S,$,X,q)-1,p=Math.max(S,$,X,q)+1}if(o!==14&&o!==15&&(l===0||s[i+35]>.5)){const b=o===6&&(s[i+23]>0||s[t*F+23]>0)?t*F:i;if(s[b+16]>h&&(h=s[b+16]),s[b+17]>y&&(y=s[b+17]),s[b+18]<x&&(x=s[b+18]),s[b+19]<p&&(p=s[b+19]),(s[b+24]>0||s[b+25]>0||s[b+26]>0||s[b+27]>0)&&(s[b+60]-1>h&&(h=s[b+60]-1),s[b+61]-1>y&&(y=s[b+61]-1),s[b+62]+1<x&&(x=s[b+62]+1),s[b+63]+1<p&&(p=s[b+63]+1)),(s[b+44]>0||s[b+45]>0||s[b+46]>0||s[b+47]>0)&&(s[b+40]-1>h&&(h=s[b+40]-1),s[b+41]-1>y&&(y=s[b+41]-1),s[b+42]+1<x&&(x=s[b+42]+1),s[b+43]+1<p&&(p=s[b+43]+1)),x<=h||p<=y){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=h,r[n+1]=y,r[n+2]=x,r[n+3]=p}const is=new Float64Array(4);function Dm(e,t,r){return Sm(e,t,is,0),is[2]>r[0]&&is[0]<r[2]&&is[3]>r[1]&&is[1]<r[3]}let Dn=0;const Me={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function w_(){Me.f32=null,Me.gen=-1,Me.n=-1,Me.sc=-1,Me.kind=new Int32Array(0),Me.box=new Float64Array(0),Me.wide=new Int32Array(0),Me.holes=new Int32Array(0),Me.tidAt.clear(),Me.ext.clear()}function Io(e){if(Me.f32===s&&Me.gen===Dn&&Me.n===e)return Me;if(Me.kind.length<e){const c=Math.max(e,Me.kind.length+(Me.kind.length>>1),256);Me.kind=new Int32Array(c),Me.box=new Float64Array(c*4),Me.wide=new Int32Array(c),Me.holes=new Int32Array(c)}const t=Me.kind,r=Me.wide,n=Me.holes,i=Me.tidAt;i.clear(),Me.ext.clear(),Me.boxed=!1;let o=0,l=0;for(let c=0;c<e;c++){const f=c*F,u=s[f+20],d=Math.round(s[f+5]);if(t[c]=d,u<0){const m=i.get(u);m?m.push(c):i.set(u,[c])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&s[f+23]>0)&&(r[o++]=c),d===9&&(n[l++]=c)}return Me.wideN=o,Me.holesN=l,Me.f32=s,Me.gen=Dn,Me.n=e,Me}function pc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&s[n*F+20]!==s[(n-1)*F+20]&&(r=n),Sm(n,r,t,n*4);return e.boxed=!0,t}function Ui(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function Lm(e,t,r,n,i){(e.sc!==n||e.donorOf!==i)&&(e.ext.clear(),e.sc=n,e.donorOf=i);const o=e.ext.get(t);if(o!==void 0)return o;const c=e.tidAt.get(t)[0];let f=c+1;for(;f<r&&s[f*F+20]===t;){const m=e.kind[f];if(m===8||m===14||m===15)break;f++}const u=Ci(c,f,r,i,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function Fm(e){const t=s[e*F+20]|0,r=nt();if(t>je){const n=gt.get(t-je);if(!n||!(r?n.wgpuView&&!(Pe&&Pe.pendingMipTex&&Pe.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&te!==0){const i=ae[te],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>zr)return!0;if(t>0&&Math.round(s[e*F+5])!==9){const n=We.get(t);if(!n||!(r?n.wgpuView&&!(Pe&&Pe.pendingMipTex&&Pe.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&te!==0){const i=ae[te],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function D0(e,t,r,n,i=null){const o=En(),l=ra;l[0]=n.px0/o,l[1]=(n.top-(n.pb0+n.h))/o,l[2]=(n.px0+n.w)/o,l[3]=(n.top-n.pb0)/o;const c=Io(t),f=pc(c),u=c.kind,d=c.wide,m=[];let _=!1;for(let w=0;w<32;w++){let v=!1;const T=(w&1)===1;for(let R=T?0:c.wideN-1;T?R<c.wideN:R>=0;R+=T?1:-1){const M=d[R];if(M>=e||!Ui(f,M,l))continue;const k=M*F,L=s[k+20];if(L<0){if(m.indexOf(L)>=0)continue;if(m.length>=32)return!1;m.push(L);const S=Lm(c,L,t,o,i);S&&(S[0]<l[0]&&(l[0]=S[0],v=!0),S[1]<l[1]&&(l[1]=S[1],v=!0),S[2]>l[2]&&(l[2]=S[2],v=!0),S[3]>l[3]&&(l[3]=S[3],v=!0))}else if(u[M]===8){let S=Math.round(s[k+12]);S<0&&(S=0),M+1+S>e&&(S=e-M-1);for(let P=M+1;P<=M+S;P++){const $=u[P],W=P*F;if($===7&&s[W+23]<0){const[X,N,q,U]=io(s,W);X-q<l[0]&&(l[0]=X-q,v=!0),N-U<l[1]&&(l[1]=N-U,v=!0),X+q>l[2]&&(l[2]=X+q,v=!0),N+U>l[3]&&(l[3]=N+U,v=!0)}else if($===7||($===10||$===11||$===18)&&s[W+23]>0){const X=s[W+23]+4;s[W+21]-X<l[0]&&(l[0]=s[W+21]-X,v=!0),s[W+22]-X<l[1]&&(l[1]=s[W+22]-X,v=!0),s[W+21]+X>l[2]&&(l[2]=s[W+21]+X,v=!0),s[W+22]+X>l[3]&&(l[3]=s[W+22]+X,v=!0)}}}else if(u[M]===7&&s[k+23]<0){const[S,P,$,W]=io(s,k);S-$<l[0]&&(l[0]=S-$,v=!0),P-W<l[1]&&(l[1]=P-W,v=!0),S+$>l[2]&&(l[2]=S+$,v=!0),P+W>l[3]&&(l[3]=P+W,v=!0)}else{const S=s[k+23]+4,P=s[k+21]-S,$=s[k+22]-S,W=s[k+21]+S,X=s[k+22]+S;P<l[0]&&(l[0]=P,v=!0),$<l[1]&&(l[1]=$,v=!0),W>l[2]&&(l[2]=W,v=!0),X>l[3]&&(l[3]=X,v=!0)}}if(!v){_=!0;break}}if(!_)return!1;Rr.length<e&&(Rr=new Int32Array(Math.max(e,Rr.length*2)));const h=t-r;let x=0,y=!1,p=0,b=0,A=0;for(let w=0;w<e;w++){const v=u[w];if(v===8){let R=Math.round(s[w*F+12]);if(R<0&&(R=0),w+1+R>e&&(R=e-w-1),y||Ui(f,w,l))for(let M=w;M<=w+R;M++){if(Fm(M))return!1;Rr[p++]=M,A+=F}w+=R;continue}v===14&&(x===0&&(y=Ui(f,w,l)),x++);const T=y||Ui(f,w,l);if(v===15&&x>0&&--x===0&&(y=!1),!!T){if(Fm(w))return!1;Rr[p++]=w,A+=F}}b=y_(b);for(let w=0;w<b;w+=2)A+=(ft[w+1]-ft[w])*F;return na=A,aa=p,Eo=b,!0}function Pm(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function y_(e){if(e<=2)return e;let t=!0;for(let i=2;i<e;i+=2)if(ft[i]<=ft[i-1]){t=!1;break}if(t)return e;const r=[];for(let i=0;i<e;i+=2)r.push([ft[i],ft[i+1]]);r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let n=0;for(const[i,o]of r)n>0&&i<=ft[n-1]?o>ft[n-1]&&(ft[n-1]=o):(ft[n++]=i,ft[n++]=o);return n}function Cm(e,t,r,n){if(g.env("INVAR_GLASS_SHIFT")==="0")return null;const i=e.grab;if(!i||i.contained||t.contained||i.progressive||t.progressive||i.w!==t.w||i.h!==t.h||i.top!==t.top||i.visX!==t.visX||i.visY!==t.visY||i.visW!==t.visW||i.visH!==t.visH||i.k!==t.k||i.dualScale!==t.dualScale||i.dualW!==t.dualW||i.dualWsp!==t.dualWsp||i.n!==t.n||i.through!==t.through||i.sg!==t.sg||i.sp!==t.sp)return null;const o=r*F;if(e.gkind!==s[o+5]||e.gw!==s[o+2]||e.gh!==s[o+3])return null;const l=s[o]-e.gx,c=s[o+1]-e.gy;if(l===0&&c===0||!(n>0))return null;const f=l*n,u=-c*n,d=Math.round(f),m=Math.round(u);if(Math.abs(f-d)>1/256||Math.abs(u-m)>1/256||t.px0-i.px0!==d||t.pb0-i.pb0!==m)return null;const _=1e-4;if(Math.abs(t.gb[0]-(i.gb[0]+l))>_||Math.abs(t.gb[2]-(i.gb[2]+l))>_||Math.abs(t.gb[1]-(i.gb[1]+c))>_||Math.abs(t.gb[3]-(i.gb[3]+c))>_)return null;for(let h=0;h<t.n;h++){const x=h*4;if(Math.abs(t.shape[x]-(i.shape[x]+l))>_||Math.abs(t.shape[x+1]-(i.shape[x+1]+c))>_||t.shape[x+2]!==i.shape[x+2]||t.shape[x+3]!==i.shape[x+3])return null;for(let y=0;y<4;y++)if(t.rad[x+y]!==i.rad[x+y])return null}return[l,c]}function E_(e){const t=Math.round(s[e+5]);if(t===7)return!0;const r=s[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(s[e+21]===0&&s[e+22]===0&&r<-.5&&r>-2.5):!1}function T_(e,t,r,n,i){if(Math.round(s[e+5])!==0||!(s[e+2]>=0&&s[e+3]>=0&&s[e+6]<=0&&s[e+11]>=1)||s[e+4]!==0||s[e+20]!==0||s[e+21]!==0||s[e+22]!==0||s[e+23]!==0||s[e+32]!==0||s[e+36]!==0||s[e+37]!==0||s[e+38]!==0||s[e+39]!==0||s[e+53]!==0||s[e+55]!==0||s[e+57]!==0||s[e+59]!==0||s[e+24]<0||s[e+25]<0||s[e+26]<0||s[e+27]<0||s[e+44]<0||s[e+45]<0||s[e+46]<0||s[e+47]<0||s[e]>t||s[e+1]>r||s[e]+s[e+2]<n||s[e+1]+s[e+3]<i||s[e+16]>t||s[e+17]>r||s[e+18]<n||s[e+19]<i)return!1;if(s[e+60]!==0||s[e+61]!==0||s[e+62]!==0||s[e+63]!==0||s[e+24]>0||s[e+25]>0||s[e+26]>0||s[e+27]>0){const c=Math.max(s[e+24],s[e+25],s[e+26],s[e+27]),f=c>0?1.75*c+1:0;if(s[e+60]>t-f||s[e+61]>r-f||s[e+62]<n+f||s[e+63]<i+f)return!1}const l=Math.max(s[e+44],s[e+45],s[e+46],s[e+47]);if(l>0){const c=1.75*l+1;if(s[e+40]>t-c||s[e+41]>r-c||s[e+42]<n+c||s[e+43]<i+c)return!1}return!0}function L0(e,t,r,n,i,o,l,c,f,u,d,m){let h=0;if(i>=0)for(let y=0;y<4;y++){const p=s[e+i+y],b=t[r+i+y];if(p!==b)return!1;p<0&&(m=!0),p>h&&(h=p)}const x=h>0?1.75*h+1:0;for(let y=0;y<4;y++){const p=s[e+n+y],b=t[r+n+y],A=y&1?l:o;if(Math.abs(b)>=1e8){if(p!==b)return!1;continue}if(Math.abs(p-(b+A))<=1e-4)continue;if(m||p!==b)return!1;const w=y===0?c:y===1?f:y===2?u:d;if(y<2?!(p<=w-x):!(p>=w+x))return!1}return!0}function hc(e,t,r,n,i,o){const l=Math.fround(n),c=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,f=Math.fround(c*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),m=Math.fround(Math.fround(e[t+2]+c)*l),_=Math.fround(Math.fround(e[t+3]+c)*l),h=Math.max(0,Math.floor(u-f)),x=Math.max(0,Math.floor(d-f)),y=Math.min(i,Math.ceil(u+m)),p=Math.min(o,Math.ceil(d+_));return[h,x,y,p]}function Um(e,t,r,n,i,o,l,c,f,u){const m=Math.min(o.px0/c,l.px0/c,ra[0],ra[0]-n),_=Math.min((o.top-o.pb0-o.h)/c,(l.top-l.pb0-l.h)/c,ra[1],ra[1]-i),h=Math.max((o.px0+o.w)/c,(l.px0+l.w)/c,ra[2],ra[2]-n),x=Math.max((o.top-o.pb0)/c,(l.top-l.pb0)/c,ra[3],ra[3]-i),y=o.px0-l.px0,p=l.pb0-o.pb0;let b=0,A=0;for(let w=0;w<aa;w++){const v=Rr[w]*F,T=s[v+20];if(t&&t[w]&&(!(T<0)||T===s[r*F+20]||ln.get(T)!==t[w]))return!1;let R=!0;for(let N=0;N<F;N++)if(!(N===20&&t&&t[w])&&e[A+N]!==s[v+N]){R=!1;break}const M=Math.round(s[v+5]);if(M===15&&b>0&&b--,R){if(b>0||!T_(v,m,_,h,x))return!1;A+=F;continue}if(M===17)return!1;if(M===14){const N=hc(s,v,Math.abs(s[v+7]),c,f,u),q=hc(e,A,Math.abs(e[A+7]),c,f,u);if(N[0]-q[0]!==y||N[2]-q[2]!==y||N[1]-q[1]!==p||N[3]-q[3]!==p)return!1}const L=s[v+32]!==0&&s[v+35]<=.5||b>0||M===14,S=E_(v),P=s[v+60]!==0||s[v+61]!==0||s[v+62]!==0||s[v+63]!==0,$=e[A+60]!==0||e[A+61]!==0||e[A+62]!==0||e[A+63]!==0,W=s[v+44]!==0||s[v+45]!==0||s[v+46]!==0||s[v+47]!==0,X=e[A+44]!==0||e[A+45]!==0||e[A+46]!==0||e[A+47]!==0;if(P!==$||W!==X)return!1;for(let N=0;N<F;N++){if(N===20&&t&&t[w])continue;const q=e[A+N],U=s[v+N];if(N===0){if(Math.abs(U-(q+n))>1e-4)return!1}else if(N===1){if(Math.abs(U-(q+i))>1e-4)return!1}else if(N===16){if(!L0(v,e,A,16,-1,n,i,m,_,h,x,L))return!1}else{if(N===17||N===18||N===19)continue;if(N===40)if(W){if(!L0(v,e,A,40,44,n,i,m,_,h,x,L))return!1}else for(let B=0;B<4;B++){const Y=B&1?i:n;if(s[v+40+B]!==e[A+40+B]&&Math.abs(s[v+40+B]-(e[A+40+B]+Y))>1e-4)return!1}else{if(N===41||N===42||N===43)continue;if(N===60){if(P&&!L0(v,e,A,60,24,n,i,m,_,h,x,L))return!1}else{if(N===61||N===62||N===63)continue;if(N===33||N===34){const B=N===33?n:i;if(s[v+32]!==0){if(Math.abs(U-(q+B))>1e-4)return!1}else if(U!==q&&Math.abs(U-(q+B))>1e-4)return!1}else if(N===52||N===54||N===56||N===58){const B=N===56||N===58?n:i;if(s[v+N+1]!==0||e[A+N+1]!==0){if(Math.abs(U-(q+B))>1e-4)return!1}else if(U!==q)return!1}else if(S&&N===21){if(Math.abs(U-(q+n))>1e-4)return!1}else if(S&&N===22){if(Math.abs(U-(q+i))>1e-4)return!1}else if(U!==q)return!1}}}}M===14&&b++,A+=F}for(let w=0;w<Eo;w+=2){const v=ft[w]*F,T=ft[w+1]*F;for(let R=v;R<T;R++)if(e[A++]!==s[R])return!1}return!0}function Nm(e,t,r){for(let n=0;n<gr;n++){const i=ct[n];if(!i.valid||i.underN!==na||i.picked!==aa)continue;let o=!0;for(let l=0;l<6;l++)if(i.key[l]!==t[l]){o=!1;break}if(!(!o||!Pm(i.grab,e))&&Im(i.under,i.refs,r))return i}for(let n=0;n<gr;n++){const i=ct[n];if(!i.valid||i.underN!==na||i.picked!==aa)continue;let o=!0;for(let c=0;c<6;c++)if(i.key[c]!==t[c]){o=!1;break}if(!o)continue;const l=Cm(i,e,r,t[2]);if(l&&Um(i.under,i.refs,r,l[0],l[1],e,i.grab,t[2],t[0],t[1]))return i}return null}function Im(e,t,r){let n=0;for(let i=0;i<aa;i++){const o=Rr[i]*F,l=s[o+20];if(t&&t[i]){if(!(l<0)||l===s[r*F+20]||ln.get(l)!==t[i])return!1;for(let c=0;c<F;c++)if(c!==20&&e[n+c]!==s[o+c])return!1}else for(let c=0;c<F;c++)if(e[n+c]!==s[o+c])return!1;n+=F}for(let i=0;i<Eo;i+=2){const o=ft[i]*F,l=ft[i+1]*F;for(let c=o;c<l;c++)if(e[n++]!==s[c])return!1}return!0}const Bm=16;let Za=new Int32Array(0);const os=new Set,_c=new Set,Ni=new Set,ls=new Map,Bo=new Map;function F0(e,t){return e.px0+e.w+t<=J[0]||e.px0>=J[0]+J[2]+t||e.pb0+e.h+t<=J[1]||e.pb0>=J[1]+J[3]+t}let gc=0,Oo=!1,xc=-1;function P0(e,t,r,n){if(os.clear(),gc=0,e<=0)return 0;Za.length<e&&(Za=new Int32Array(e)),Za.fill(0,0,e);const i=new Map;let o=!1;for(let _=0;_<e;){const h=_*F,x=Math.round(s[h+5]);if(x===8){let p=Math.round(s[h+12]);p<0&&(p=0),_+1+p>e&&(p=e-_-1),_+=1+p;continue}const y=s[h+20]|0;y<0&&(i.set(y,(i.get(y)||0)+1),x===5&&s[h+22]<-.5&&(o=!0)),_++}if(!o)return 0;const l=[];let c=-1,f=0,u=0,d=0;const m=1/(n>0?n:1);for(let _=0;_<e;){const h=_*F,x=Math.round(s[h+5]);if(x===8){let p=Math.round(s[h+12]);p<0&&(p=0),_+1+p>e&&(p=e-_-1),_+=1+p;continue}const y=s[h+20]|0;if(y<0&&x===5&&s[h+22]<-.5&&l.length<Bm&&s[h+11]<=.001&&s[h+15]>=.999&&Math.abs(s[h+6]-1)<=.001&&s[h+12]===0&&s[h+13]===0&&s[h+14]===0&&s[h+32]===0&&s[h+24]===0&&s[h+25]===0&&s[h+26]===0&&s[h+27]===0&&s[h+44]===0&&s[h+45]===0&&s[h+46]===0&&s[h+47]===0&&s[h+4]===0&&s[h+36]===0&&s[h+37]===0&&s[h+38]===0&&s[h+39]===0){const p=Math.max(s[h],s[h+16]),b=Math.max(s[h+1],s[h+17]),A=Math.min(s[h]+s[h+2],s[h+18]),w=Math.min(s[h+1]+s[h+3],s[h+19]);A>p&&w>b&&i.get(y)===1&&(l.push({idx:_,tid:y,vx0:p,vy0:b,vx1:A,vy1:w}),os.add(y))}if((x===5||x===6)&&y<0){let p=0;if(x===6){const b=s[h+7]<0?0:Math.abs(s[h+7]),w=s[h+7]>=-.001&&s[h+7]<=.1&&s[h+11]<.12&&s[h+11]>.01&&b<.1?1.2:b,v=Math.abs(s[h+7])<.01&&s[h+11]>.005&&s[h+11]<.31?2.2:1;p=3*w+s[h+21]*v*(1+Math.abs(s[h+22]))+Math.max(s[h+23],0)+2}y!==u?(c=_,f=x,u=y,d=p):x===6&&p>d&&(d=p)}else if((x===2||x===7||x===10||x===11||x===18)&&s[h+23]<0&&s[h+32]===0&&f===6&&l.length>0){const p=Math.max(s[h],0),b=Math.max(s[h+1],0),A=Math.min(s[h]+s[h+2],t),w=Math.min(s[h+1]+s[h+3],r);if(A>p&&w>b){let v,T,R,M;x===2||x===7?[v,T,R,M]=io(s,h):x===10?(v=s[h]+s[h+2]*.5,T=s[h+1]+s[h+3]*.5,R=M=Math.max(-s[h+23]*.5,1)):(v=s[h]+s[h+2]*.5+s[h+6],T=s[h+1]+s[h+3]*.5+s[h+7],R=M=Math.max(-s[h+23]*.5,1));const k=[Math.max(v-.76*R-m,0),Math.max(T-.6*M-m,0),Math.min(v+.76*R+m,t),Math.min(T+.6*M+m,r)];if(k[2]>k[0]&&k[3]>k[1]){const L=Math.min(p,k[0]),S=Math.min(b,k[1]),P=Math.max(A,k[2]),$=Math.max(w,k[3]),W=[k[0]-d,k[1]-d,k[2]+d,k[3]+d];for(let X=l.length-1;X>=0;X--){const N=l[X];if(!(N.idx>=c)&&N.vx0<=L&&N.vy0<=S&&N.vx1>=P&&N.vy1>=$){let q=!1,U=N.idx+1,B=0,Y=!1;for(let H=N.idx+1;H<c;){const re=H*F,pe=Math.round(s[re+5]);if(pe===12){Y=!1,H++;continue}if(pe===8){let ce=Math.round(s[re+12]);if(ce<0&&(ce=0),H+1+ce>e&&(ce=e-H-1),s[re+32]!==0){q=!0;break}const ke=Math.max(s[re+7],0)*3+Math.max(s[re+14],0)+4;let E=s[re],D=s[re+1],K=s[re]+s[re+2],z=s[re+1]+s[re+3];for(let oe=H+1;oe<H+1+ce;oe++){const le=oe*F;Math.round(s[le+5])===12||s[le+2]<=0||s[le+3]<=0||(s[le]<E&&(E=s[le]),s[le+1]<D&&(D=s[le+1]),s[le]+s[le+2]>K&&(K=s[le]+s[le+2]),s[le+1]+s[le+3]>z&&(z=s[le+1]+s[le+3]))}if(K+ke>W[0]&&E-ke<W[2]&&z+ke>W[1]&&D-ke<W[3]){q=!0;break}Y=!1,H+=1+ce;continue}if(pe===9){if(Dm(H,H,W)){q=!0;break}Y=!1,H++;continue}const se=s[re+20];if(se<0?(!Y||se!==B)&&(U=H,B=se,Y=!0):(U=H,Y=!1),Dm(H,U,W)){q=!0;break}H++}q||(Za[_]=N.tid,gc++);break}}}}}_++}return gc}function R_(e,t){const r=Mm(e);let n=-1,i=-1,o=-1,l=-1,c=-1,f=-1;for(let m=0;m<gr;m++){if(_c.has(m)||Ni.has(ct[m]))continue;const _=ct[m];if((f<0||_.used<ct[f].used)&&(f=m),_.used>t)continue;const h=_.bt!==null,x=h&&_.bw===r.w&&_.bh===r.h&&_.bf===r.format;_.valid?x&&(o<0||_.used<ct[o].used)&&(o=m):x?n<0&&(n=m):h?l<0&&(l=m):i<0&&(i=m),(c<0||_.used<ct[c].used)&&(c=m)}const u=n>=0?n:i>=0?i:o>=0?o:l>=0?l:c>=0?c:f,d=ct[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const m=d.bt,_=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=m,r.fb=_}else{d.bt&&(a.deleteFramebuffer(d.bfb),a.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const m=an(d.bf,d.bw,d.bh);r.t=m.t,r.fb=m.fb}return d}function A_(e,t){t.used=++yo,t.lastFrame=Vl+1,v_(e,t.bt,t.bw,t.bh)}const ln=new Map;function ss(e,t){const r=s[e*F+20],n=t&&t.valid?t.key:null;ln.has(r)?ln.get(r)!==n&&ln.set(r,null):ln.set(r,n)}function M_(e,t,r,n){(!e.under||e.under.length<na||e.under.length>Math.max(na*4,F*64))&&(e.under=new Float32Array(Math.max(na,F)));const i=e.under;let o=null,l=0;for(let f=0;f<aa;f++){const u=Rr[f]*F,d=s[u+20];if(d<0){const m=ln.get(d);if(!m||d===s[n*F+20])return;(o??=[])[f]=m}for(let m=0;m<F;m++)i[l+m]=s[u+m];l+=F}for(let f=0;f<Eo;f+=2){const u=ft[f]*F,d=ft[f+1]*F;i.set(s.subarray(u,d),l),l+=d-u}e.underN=na,e.picked=aa,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const c=n*F;e.gx=s[c],e.gy=s[c+1],e.gw=s[c+2],e.gh=s[c+3],e.gkind=s[c+5],e.key=r,e.refs=o,e.valid=!0}function k_(e,t,r,n,i,o,l,c,f=null){xc=-1;const u=Ci(e,t,r,f);if(!u)return ss(e,null),!1;const d=[Qr(),Jr(),En(),i,o,l];let m=ze===he?.fb?ls.get(e):null,_=m||D0(e,r,n,u,f);!m&&_&&(m=Nm(u,d,e));let h=!1;if(!m){h=!0,b_(u),m=R_(u,c);const A=!Ne||u.px0>=J[0]&&u.px0+u.w<=J[0]+J[2]&&u.pb0>=J[1]&&u.pb0+u.h<=J[1]+J[3];_&&!Gt&&A&&(M_(m,u,d,e),m.valid||(_=!1))}ss(e,m),xc=ct.indexOf(m),A_(u,m);const x=h&&(_||!Mo),y=_m(e,r,u,x,Qe,Ro,Mr,h&&!x,m.valid?m.key:null),p=y.length>0;p&&f_(y,Ro);const b=i_(e,t,r,x,Ro,Mr,f);return v0(),h||p||b?Ln():(a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||ye),bt++),!0}function Ln(){a.bindFramebuffer(a.FRAMEBUFFER,ze);const e=nc();a.viewport(0,0-e,Qr(),Jr()),Ne?(a.enable(a.SCISSOR_TEST),a.scissor(J[0],J[1]-e,J[2],J[3])):a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),a.bindVertexArray(Wn),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Kr||ye),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,Vt),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||ye),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,oa[Li]||ye),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]||ye),bt++,rt=null}const zo=4096,Om=16384,zm=2,S_=8,Gm=140,ua=new Int32Array(Gm*5),Pt=new Int32Array(Gm*5),Lr={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Fr={x0:0,y0:0,x1:0,y1:0},_t=new Float32Array(4),Fn=[0,0],Pr=new Int32Array(11),Cr=new Int32Array(11),Ur=new Int32Array(11),Nr=new Int32Array(11);function qm(e,t,r,n){const i=e.x0+r,o=e.y0+r,l=e.x1-r,c=e.y1-r;if(t<o||t>c||l<=i)return!1;const f=t<(e.y0+e.y1)*.5,u=f?e.r0:e.r3,d=f?e.r1:e.r2,m=f?t-o:c-t;let _=0,h=0;const x=u-r;if(x>0&&m<x){const A=x-m;_=x-Math.sqrt(Math.max(x*x-A*A,0))}const y=d-r;if(y>0&&m<y){const A=y-m;h=y-Math.sqrt(Math.max(y*y-A*A,0))}const p=i+_,b=l-h;return Fn[n]=p,Fn[n+1]=b,p<b}function D_(e,t,r,n){const i=qm(e,t,n,0),o=Fn[0],l=Fn[1],c=qm(e,r,n,0),f=Fn[0],u=Fn[1],d=Math.max(o,f),m=Math.min(l,u);return Fn[0]=d,Fn[1]=m,i&&c&&d<m}function C0(e,t,r,n,i){const o=s[e+2]*.5,l=s[e+3]*.5,c=Math.min(o,l);if(c<=r)return!1;for(let u=0;u<4;u++){const d=s[e+36+u];if(d<0){_t[u]=Math.min(-d,c)*n;continue}const m=Math.min(d,c);if(m<=0){_t[u]=0;continue}if(c-m<.25*m)return!1;_t[u]=Math.min(m*1.25,c)*n}const f=r*n;return i.x0=s[e]*n+f,i.y0=(s[e+1]-t)*n+f,i.x1=(s[e]+s[e+2])*n-f,i.y1=(s[e+1]-t+s[e+3])*n-f,i.r0=Math.max(_t[0]-f,0),i.r1=Math.max(_t[1]-f,0),i.r2=Math.max(_t[2]-f,0),i.r3=Math.max(_t[3]-f,0),i.x0<i.x1&&i.y0<i.y1}function L_(e,t){for(let r=16;r<F;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&s[e+r]!==s[t+r])return!1;return!0}function Xm(e,t,r,n,i,o,l){const c=t===2?s[e+7]*3+2:1;let f=Math.floor((s[e]-c)*r),u=Math.floor((s[e+1]-c)*r),d=Math.ceil((s[e]+s[e+2]+c)*r),m=Math.ceil((s[e+1]+s[e+3]+c)*r);s[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(s[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(s[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(s[e+18]*r,1e8))),m=Math.min(m,Math.ceil(Math.min(s[e+19]*r,1e8))),(s[e+24]>0||s[e+25]>0||s[e+26]>0||s[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(s[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(s[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(s[e+62]*r,1e8))+1),m=Math.min(m,Math.ceil(Math.min(s[e+63]*r,1e8))+1))),Fr.x0=Math.max(f,n),Fr.y0=Math.max(u,i),Fr.x1=Math.min(d,o),Fr.y1=Math.min(m,l)}function F_(e,t,r,n,i,o,l,c){for(let B=0;B<4;B++)if(s[e+24+B]>0||s[e+44+B]!==0)return-1;if(s[e+53]!==0||s[e+55]!==0||s[e+57]!==0||s[e+59]!==0||s[e+35]>.5)return-1;Xm(e,0,t,r,n,i,o);const f=s[e+2]*.5,u=s[e+3]*.5,d=Math.min(f,u);for(let B=0;B<4;B++){const Y=s[e+36+B];if(Y<0){_t[B]=Math.min(-Y,d)*t;continue}const H=Math.min(Y,d);if(H<=0){_t[B]=0;continue}if(d-H<.25*H)return-1;_t[B]=Math.min(H*1.25,d)*t}const m=zm,_=s[e]*t,h=s[e+1]*t,x=(s[e]+s[e+2])*t,y=(s[e+1]+s[e+3])*t,p=Math.max(Math.ceil(s[e+16]*t)+1,r),b=Math.max(Math.ceil(s[e+17]*t)+1,n),A=Math.min(Math.floor(s[e+18]*t)-1,i),w=Math.min(Math.floor(s[e+19]*t)-1,o),v=Fr.x0,T=Fr.x1,R=Fr.y0,M=Fr.y1;let k=Math.ceil(_+m),L=Math.floor(x-m),S=Math.ceil(h+m),P=Math.floor(y-m);if(k<p&&(k=p),L>A&&(L=A),S<b&&(S=b),P>w&&(P=w),k<v||S<R||L>T||P>M||k>=L||S>=P)return-1;let $=Math.ceil(_+Math.max(_t[0],_t[3])),W=Math.floor(x-Math.max(_t[1],_t[2])),X=Math.ceil(h+Math.max(_t[0],_t[1])),N=Math.floor(y-Math.max(_t[3],_t[2]));if($<k&&($=k),W>L&&(W=L),X<S&&(X=S),N>P&&(N=P),$>W){const B=($+W)/2|0;$=W=B<k?k:B>L?L:B}if(X>N){const B=(X+N)/2|0;X=N=B<S?S:B>P?P:B}Pr[0]=$,Cr[0]=S,Ur[0]=W,Nr[0]=X,Pr[1]=k,Cr[1]=X,Ur[1]=L,Nr[1]=N,Pr[2]=$,Cr[2]=N,Ur[2]=W,Nr[2]=P,Pr[3]=v,Cr[3]=R,Ur[3]=T,Nr[3]=S,Pr[4]=v,Cr[4]=S,Ur[4]=$,Nr[4]=X,Pr[5]=W,Cr[5]=S,Ur[5]=T,Nr[5]=X,Pr[6]=v,Cr[6]=X,Ur[6]=k,Nr[6]=N,Pr[7]=L,Cr[7]=X,Ur[7]=T,Nr[7]=N,Pr[8]=v,Cr[8]=N,Ur[8]=$,Nr[8]=P,Pr[9]=W,Cr[9]=N,Ur[9]=T,Nr[9]=P,Pr[10]=v,Cr[10]=P,Ur[10]=T,Nr[10]=M;let q=0,U=0;for(let B=0;B<11;B++){const Y=Pr[B],H=Cr[B],re=Ur[B],pe=Nr[B];if(re<=Y||pe<=H)continue;const se=U*5;l[se]=Y,l[se+1]=H,l[se+2]=re,l[se+3]=pe,l[se+4]=B<3?1:0,B<3&&(q+=(re-Y)*(pe-H)),U++}return q<c||q<U*Om?-1:U}function P_(e){const t=Math.round(s[e*F+5]);return t===0||t===2}let vc=!0,cs=!0;function Wm(e,t,r,n,i,o,l,c,f){if(!vc)return-1;const u=e*F,d=Math.round(s[u+5]);if(s[u+32]!==0||s[u+20]!==0||s[u+23]<0)return-1;if(d===2){if(s[u+12]<-.5)return-1;if(s[u+12]>.5){if(!C0(u,s[u+13],0,r,Lr))return-1}else{if(e+1>=t)return-1;const Y=u+F;if(Math.round(s[Y+5])!==0||s[Y+20]!==0||s[Y+11]!==1||s[Y+22]>0||s[Y+6]>0&&s[Y+15]!==1||!L_(u,Y))return-1;for(let H=0;H<4;H++)if(s[Y+24+H]>0||s[Y+44+H]>0)return-1;if(s[Y+53]!==0||s[Y+55]!==0||s[Y+57]!==0||s[Y+59]!==0||!C0(Y,0,0,r,Lr))return-1}}else if(d===0){if(s[u+22]>0)return-1;if(s[u+11]>0&&s[u+6]<=0)return Math.abs(s[u+2])*Math.abs(s[u+3])*r*r<Om?-1:F_(u,r,n,i,o,l,c,f);if(s[u+11]!==0||s[u+6]<=0||!C0(u,0,s[u+6],r,Lr))return-1}else return-1;Xm(u,d,r,n,i,o,l);const m=Fr.x0,_=Fr.y0,h=Fr.x1,x=Fr.y1,y=h>m&&x>_?(h-m)*(x-_):0;if(y<=zo)return-1;const p=zm,b=_,A=x;let w=Math.ceil(Lr.y0+p),v=Math.floor(Lr.y1-p);const T=Math.max(Lr.r0,Lr.r1),R=Math.max(Lr.r2,Lr.r3),M=Math.max(m,Math.ceil(Lr.x0+p)),k=Math.max(_,w),L=Math.min(h,Math.floor(Lr.x1-p)),S=Math.min(x,v);if((L>M&&S>k?(L-M)*(S-k):0)<=2*zo)return-1;let $=w+Math.ceil(T),W=v-Math.ceil(R);$>W&&($=W=($+W)/2|0);const X=Y=>Y<b?b:Y>A?A:Y;w=X(w),v=X(v),$=X($),W=X(W);let N=y+zo,q=-1,U=-1;const B=Math.max($-w,v-W);for(let Y=1;Y<=32&&(Y===1||(B/Y|0)>=S_);Y*=2){let H=0,re=0;for(let pe=0;pe<2*Y+3;pe++){let se,ce;if(w>=v){if(pe>0)break;se=b,ce=A}else if(pe===0)se=b,ce=w;else if(pe<=Y)se=w+(($-w)*(pe-1)/Y|0),ce=w+(($-w)*pe/Y|0);else if(pe===Y+1)se=$,ce=W;else if(pe<=2*Y+1){const D=pe-Y-2;se=W+((v-W)*D/Y|0),ce=W+((v-W)*(D+1)/Y|0)}else se=v,ce=A;if(se>=ce)continue;let ke=0,E=0;if(se>=w&&ce<=v&&D_(Lr,se,ce,p)&&(ke=Math.max(m,Math.ceil(Fn[0])),E=Math.min(h,Math.floor(Fn[1]))),ke>=E){if(h>m){const D=H*5;Pt[D]=m,Pt[D+1]=se,Pt[D+2]=h,Pt[D+3]=ce,Pt[D+4]=0,H++,re+=(h-m)*(ce-se)+zo}}else{if(ke>m){const D=H*5;Pt[D]=m,Pt[D+1]=se,Pt[D+2]=ke,Pt[D+3]=ce,Pt[D+4]=0,H++,re+=(ke-m)*(ce-se)+zo}if(h>E){const D=H*5;Pt[D]=E,Pt[D+1]=se,Pt[D+2]=h,Pt[D+3]=ce,Pt[D+4]=0,H++,re+=(h-E)*(ce-se)+zo}}}if(re<N&&(N=re,U=H,c.set(Pt.subarray(0,H*5),0)),q>=0&&re>=q)break;q=re}return U}function da(e,t){sm(e),a.drawArraysInstanced(a.TRIANGLES,0,6,t)}function fs(e){if(!cs)return!1;const t=e*F;return Math.round(s[t+5])===0&&s[t+6]<=0&&s[t+20]===0&&s[t+21]===0&&s[t+22]===0&&s[t+23]===0&&s[t+24]<=0&&s[t+25]<=0&&s[t+26]<=0&&s[t+27]<=0&&s[t+32]===0&&s[t+4]>=0&&s[t+36]===0&&s[t+37]===0&&s[t+38]===0&&s[t+39]===0&&s[t+44]===0&&s[t+45]===0&&s[t+46]===0&&s[t+47]===0&&s[t+53]===0&&s[t+55]===0&&s[t+57]===0&&s[t+59]===0}function U0(e,t,r,n,i,o){if(!(t>0&&r>0))return!1;const l=e*F;return Math.round(s[l+5])===0&&s[l+2]>0&&s[l+3]>0&&s[l+4]===0&&s[l+6]<=0&&s[l+20]===0&&s[l+21]===0&&s[l+22]===0&&s[l+23]===0&&s[l+24]<=0&&s[l+25]<=0&&s[l+26]<=0&&s[l+27]<=0&&s[l+32]===0&&s[l+36]===0&&s[l+37]===0&&s[l+38]===0&&s[l+39]===0&&s[l+44]===0&&s[l+45]===0&&s[l+46]===0&&s[l+47]===0&&s[l+53]===0&&s[l+55]===0&&s[l+57]===0&&s[l+59]===0&&s[l]<=0&&s[l+1]<=0&&s[l]+s[l+2]>=t&&s[l+1]+s[l+3]>=r&&s[l+16]<=0&&s[l+17]<=0&&s[l+18]>=t&&s[l+19]>=r&&Math.abs(s[l+11]-1)<=1e-6&&Math.abs(s[l+8]-n)<=1e-6&&Math.abs(s[l+9]-i)<=1e-6&&Math.abs(s[l+10]-o)<=1e-6}function C_(e,t,r){const n=Qr(),i=Jr(),o=En(),l=nc(),c=Ne?J[0]:0,f=Ne?i-(J[1]+J[3]):0,u=Ne?J[0]+J[2]:n,d=Ne?i-J[1]:i,m=Ce&&te===0||g.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let _=e;for(let h=e;h<t;h++){if(!P_(h))continue;if(m){const A=h*F;if(Math.round(s[A+5])===0&&s[A+11]>0&&s[A+6]<=0&&(s[A+2]*s[A+3]*o*o<m||s[A+36]===0&&s[A+37]===0&&s[A+38]===0&&s[A+39]===0||s[A+22]!==0||s[A+23]!==0))continue}const x=Wm(h,r,o,c,f,u,d,ua,m);if(x<0)continue;h>_&&da(_,h-_),a.enable(a.SCISSOR_TEST);let y=!1;const p=n/o,b=i/o;for(let A=0;A<x;A++){const w=A*5,v=!!(ua[w+4]&&Id());(A===0||v!==y)&&(zt(v?Pa:rt),v&&(rs!==p||ns!==b)&&(a.uniform2f(yl,p,b),rs=p,ns=b),y=v),a.scissor(ua[w],i-ua[w+3]-l,ua[w+2]-ua[w],ua[w+3]-ua[w+1]),da(h,1)}y&&zt(rt),Ne?a.scissor(J[0],J[1]-l,J[2],J[3]):a.disable(a.SCISSOR_TEST),_=h+1}t>_&&da(_,t-_)}const je=12582912,Km=1048576,Hm=1572863,gt=new Map;let Ii=new Float32Array(F*256);const Bi=new Map;let us=null,Go=null;const N0=new Float32Array(64),I0=new Float32Array(4);function Oi(e){return e>je?gt.get(e-je):e>Xc?Ae.get(e-Xc):e>zr?Ct.get(e-zr):e?We.get(e):null}function Vm(e,t){for(let r=0;r<t;r++){const n=r*F,i=Math.round(e[n+5]);(e[n+20]|0)>je&&(i===4||i===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}g.layerSupported=()=>ne==="webgpu"?nt()?1:0:Gr()?1:0,g.layerRender=(e,t,r,n,i,o)=>{kp(i,o)&&(i=fn,o=Br);const l=Dr;return Le(0,()=>{const c=Dr,f=l!==c;f&&(Dr=l,nt()||bt++);try{if(nt())return bx(e,t,r,n,i,o);if(!a||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=gt.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&a.deleteFramebuffer(u.fb),u.tex&&a.deleteTexture(u.tex));const M=a.createTexture();a.bindTexture(a.TEXTURE_2D,M),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const k=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,M,0),!M||!k||a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return k&&a.deleteFramebuffer(k),M&&a.deleteTexture(M),gt.delete(e),a.bindFramebuffer(a.FRAMEBUFFER,null),0;u={tex:M,fb:k,w:t,h:r,isF16:!1},gt.set(e,u)}const d=o*F;if(Ii.length<d+F&&(Ii=new Float32Array(d*2+F)),d>0){if(typeof i.subarray=="function")Ii.set(i.subarray(0,d),0);else for(let M=0;M<d;M++)Ii[M]=i[M];Vm(Ii,o)}Ii.fill(0,d,d+F),Dn++;const m=s,_=ze,h=br,x=wr,y=yn,p=Ne,b=J[0],A=J[1],w=J[2],v=J[3],T=Gt,R=er;try{s=Ii,ze=u.fb;const M=R>=0&&e>=Km&&e<=Hm&&Math.abs(n-y)<.001&&t===h&&r===x;er=M?0:-1,M&&x0(o,Mr),Mt=-1,Gc(o),qc(o,0,0,0,!1,0,t,r,n)}finally{Ce?.turn?.pend.done&&!Ce.fence&&Ot(Ce),s=m,$r=-1,Ba=0,ze=_,er=R,Mt=-1,br=h,wr=x,yn=y,Ne=p,J[0]=b,J[1]=A,J[2]=w,J[3]=v,Gt=T,bt++,a.bindFramebuffer(a.FRAMEBUFFER,null)}return Zi(je+e),Zl(je+e),ht=!1,1}finally{f&&(Dr=c,nt()||bt++)}})||0},g.layerDestroy=e=>{Le(0,()=>{const t=gt.get(e);t&&(gt.delete(e),t.wgpuTex&&Ls(t.wgpuTex),a&&(t.fb&&a.deleteFramebuffer(t.fb),t.tex&&a.deleteTexture(t.tex)),Zi(je+e),Zl(je+e),ht=!1,A0(!0))})},g.layerReadRgba=(e,t)=>Le(0,()=>{if(ne==="webgpu"||!a||(e|0)<=0||!t||!t.byteLength)return 0;const r=gt.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,i=r.h|0,o=n*4,l=o*i;if(l<=0||t.byteLength<l)return 0;const c=a.getParameter(a.READ_FRAMEBUFFER_BINDING),f=a.getParameter(a.PACK_ALIGNMENT);try{if(ga(a),a.bindFramebuffer(a.READ_FRAMEBUFFER,r.fb),a.getError()!==a.NO_ERROR)return 0;if(a.pixelStorei(a.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.FLOAT,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const m=(i-1-d)*o,_=d*o;for(let h=0;h<o;h++){const x=u[m+h];t[_+h]=x>0?x>=1?255:Math.round(x*255):0}}}else{const u=new Uint8Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.UNSIGNED_BYTE,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const m=(i-1-d)*o;t.set(u.subarray(m,m+o),d*o)}}return l}finally{a.pixelStorei(a.PACK_ALIGNMENT,f||4),a.bindFramebuffer(a.READ_FRAMEBUFFER,c)}})||0;const rr=new Map;let U_=1;function bc(e,t=!1){if(!rr.size)return;const r=[...rr.entries()];rr.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||V||!ge)return;const i=()=>{for(let o=0;o<n.length&&!(V||!ge);o++)ge(Nl,n[o],-1);V||g.requestFrame()};t?queueMicrotask(i):i()}g.layerReadStart=e=>{const t=e|0;if(t<=0||V)return 0;const r=gt.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,i=r.h|0,o=U_++;if(nt()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:wt,cancelled:!1,notified:!1,data:null,w:n,h:i};return rr.set(o,u),Ih(t).then(d=>{if(!(u.cancelled||u.notified||V||rr.get(o)!==u)){if(u.deviceGen!==wt||!d||!d.px){rr.delete(o),u.notified=!0,ge&&ge(Nl,o,-1),g.requestFrame();return}u.data=d.px,u.notified=!0,ge&&ge(Nl,o,d.px.byteLength),g.requestFrame()}},()=>{u.cancelled||u.notified||V||rr.get(o)!==u||(rr.delete(o),u.notified=!0,ge&&ge(Nl,o,-1),g.requestFrame())}),o}const l=new Uint8Array(n*i*4);if(g.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:wt,cancelled:!1,notified:!1,data:l,w:n,h:i};return rr.set(o,f),queueMicrotask(()=>{f.cancelled||f.notified||V||rr.get(o)!==f||(f.notified=!0,ge&&ge(Nl,o,l.byteLength),g.requestFrame())}),o},g.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=rr.get(r);if(!n||n.cancelled||!n.data)return 0;const i=n.data.byteLength;return t.byteLength<i?0:(t.set(n.data),n.data=null,rr.delete(r),i)},g.layerReadCancel=e=>{const t=e|0,r=rr.get(t);r&&(r.cancelled=!0,r.data=null,rr.delete(t))},g.layerReadRgbaAsync=async e=>{if(nt())return Ih(e|0);const t=gt.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return g.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const N_=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,I_=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 invar_res;
uniform vec4 u_data[16];
uniform vec4 u_flip;
uniform sampler2D u_tex0;
uniform sampler2D u_tex1;
uniform sampler2D u_tex2;
uniform sampler2D u_tex3;
vec4 invar_u(int i) { return u_data[clamp(i, 0, 15)]; }
vec2 _iv_uv(vec2 uv, float fl) { return vec2(uv.x, mix(uv.y, 1.0 - uv.y, fl)); }
vec4 invar_tex0(vec2 uv) { return textureLod(u_tex0, _iv_uv(uv, u_flip.x), 0.0); }
vec4 invar_tex0_lod(vec2 uv, float lod) { return textureLod(u_tex0, _iv_uv(uv, u_flip.x), lod); }
vec4 invar_tex1(vec2 uv) { return textureLod(u_tex1, _iv_uv(uv, u_flip.y), 0.0); }
vec4 invar_tex1_lod(vec2 uv, float lod) { return textureLod(u_tex1, _iv_uv(uv, u_flip.y), lod); }
vec4 invar_tex2(vec2 uv) { return textureLod(u_tex2, _iv_uv(uv, u_flip.z), 0.0); }
vec4 invar_tex2_lod(vec2 uv, float lod) { return textureLod(u_tex2, _iv_uv(uv, u_flip.z), lod); }
vec4 invar_tex3(vec2 uv) { return textureLod(u_tex3, _iv_uv(uv, u_flip.w), 0.0); }
vec4 invar_tex3_lod(vec2 uv, float lod) { return textureLod(u_tex3, _iv_uv(uv, u_flip.w), lod); }
`,B_=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function Ym(e){if(!a||!e||!e.src)return!1;const t=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(t,N_),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS))return a.deleteShader(t),!1;const r=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(r,I_+e.src+B_),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return console.error("invar custom shader compile failed:",a.getShaderInfoLog(r)),a.deleteShader(t),a.deleteShader(r),!1;const n=a.createProgram();return a.attachShader(n,t),a.attachShader(n,r),a.linkProgram(n),a.deleteShader(t),a.deleteShader(r),a.getProgramParameter(n,a.LINK_STATUS)?(e.prog&&a.deleteProgram(e.prog),e.prog=n,e.uRes=a.getUniformLocation(n,"invar_res"),e.uData=a.getUniformLocation(n,"u_data"),e.uFlip=a.getUniformLocation(n,"u_flip"),e.uTex=[a.getUniformLocation(n,"u_tex0"),a.getUniformLocation(n,"u_tex1"),a.getUniformLocation(n,"u_tex2"),a.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",a.getProgramInfoLog(n)),a.deleteProgram(n),!1)}g.shaderCreate=(e,t)=>Le(0,()=>{if(V||!Z||e<=0||typeof t!="string"||!t||(ne==="webgpu"||ne==="pending")&&!Ra("wgpu-custom-shader",ne==="webgpu"||Sl,!0)||!a)return 0;const r={id:e,src:t,prog:null,uRes:null,uData:null,uFlip:null,uTex:[]};if(!Ym(r))return 0;const n=Bi.get(e);return n&&n.prog&&a.deleteProgram(n.prog),Bi.set(e,r),1})||0,g.shaderDestroy=e=>{ne==="webgpu"||ne==="pending"||Le(0,()=>{const t=Bi.get(e);t&&(Bi.delete(e),a&&t.prog&&a.deleteProgram(t.prog))})},g.shaderRun=(e,t,r,n,i,o,l,c,f)=>Le(0,()=>{if(ne==="webgpu"||ne==="pending"||!a||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,c|0)),d=je+t;for(let w=0;w<u;w++){const v=l[w]|0;if(v===d)return 0;if(v>=je){const T=gt.get(v-je);if(!T||!T.tex)return 0}}const m=Bi.get(e);if(!m||!m.prog&&!Ym(m))return 0;Go===null&&(Go=!!a.getExtension("EXT_color_buffer_float"));let _=gt.get(t);const h=!_||_.w!==r||_.h!==n,x=!h&&!!_.f16Oom,y=(f&1)!==0&&Go&&!x,p=(f&2)!==0;if(h||_.isF16!==y||!!_.mipmaps!==p){const w=p?32-Math.clz32(Math.max(r,n)):1;_&&(_.fb&&a.deleteFramebuffer(_.fb),_.tex&&a.deleteTexture(_.tex));let v=y,T=!1,R=null,M=null;if(v){ga(a),R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,w,a.RGBA16F,r,n);let k=!1,L=!1,S;for(;(S=a.getError())!==a.NO_ERROR;)S===a.OUT_OF_MEMORY?k=!0:L=!0;let P=a.FRAMEBUFFER_UNSUPPORTED;if(!k&&!L){for(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,p?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0);(S=a.getError())!==a.NO_ERROR;)S===a.OUT_OF_MEMORY?k=!0:L=!0;!k&&!L&&(P=a.checkFramebufferStatus(a.FRAMEBUFFER))}if(k||L||P!==a.FRAMEBUFFER_COMPLETE)for(M&&a.deleteFramebuffer(M),R&&a.deleteTexture(R),R=null,M=null,v=!1,k&&!L?T=!0:Go=!1;a.getError()!==a.NO_ERROR;);}if(!R&&(R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,w,a.RGBA8,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,p?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.deleteFramebuffer(M),a.deleteTexture(R),a.bindFramebuffer(a.FRAMEBUFFER,null),0;_={tex:R,fb:M,w:r,h:n,isF16:v,mipmaps:p,f16Oom:T},gt.set(t,_)}us||(us=a.createVertexArray()),N0.fill(0);const b=Math.min(64,Math.max(0,o|0));for(let w=0;w<b;w++)N0[w]=i[w];I0.fill(0);const A=[ye,ye,ye,ye];for(let w=0;w<u;w++){const v=l[w]|0;if(v<=0)continue;const T=Oi(v);T&&T.tex&&(A[w]=T.tex,v>je&&(I0[w]=1))}a.bindFramebuffer(a.FRAMEBUFFER,_.fb),a.viewport(0,0,r,n),a.disable(a.SCISSOR_TEST),a.disable(a.BLEND),zt(m.prog),m.uRes&&a.uniform2f(m.uRes,r,n),m.uData&&a.uniform4fv(m.uData,N0),m.uFlip&&a.uniform4fv(m.uFlip,I0);for(let w=0;w<4;w++)a.activeTexture(a.TEXTURE0+w),a.bindTexture(a.TEXTURE_2D,A[w]),m.uTex[w]&&a.uniform1i(m.uTex[w],w);a.bindVertexArray(us),a.drawArrays(a.TRIANGLES,0,3),p&&(a.bindTexture(a.TEXTURE_2D,_.tex),a.generateMipmap(a.TEXTURE_2D));for(let w=0;w<4;w++)a.activeTexture(a.TEXTURE0+w),a.bindTexture(a.TEXTURE_2D,ye);return a.activeTexture(a.TEXTURE0),a.bindVertexArray(null),zt(null),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),rt=null,bt++,Zi(je+t),Zl(je+t),ht=!1,1})||0;let B0=null,qo=null,Xo=null,Wo=null,Ko=null,st=null;function O_(){if(B0===a&&qo&&Xo&&Wo&&Ko)return!0;B0=null,qo=null,Xo=null,Wo=null,Ko=null,st=null;const e=`#version 300 es
precision highp float;
layout(location=0) in vec2 a_pos;
layout(location=1) in vec2 a_uv;
uniform vec4 u_view;
out vec2 v_uv;
out vec2 v_ndc;
void main() {
  vec2 p = vec2((a_pos.x - u_view.x) * u_view.z, -(a_pos.y - u_view.y) * u_view.w);
  gl_Position = vec4(p, 0.0, 1.0);
  v_uv = a_uv;
  v_ndc = p;
}`,t=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec2 v_ndc;
uniform vec4 u_sel1;
uniform vec4 u_sel2;
uniform vec4 u_tint;
uniform vec4 u_params;
uniform vec2 u_flip;
uniform sampler2D u_t0;
uniform sampler2D u_t1;
out vec4 o_col;
void main() {
  vec2 uv0 = vec2(v_uv.x, u_flip.x > 0.5 ? (1.0 - v_uv.y) : v_uv.y);
  vec4 c = u_params.y > 0.5 ? texture(u_t0, uv0) : vec4(1.0);
  c = vec4(c.rgb * u_tint.rgb, c.a);
  float mode = u_params.x;
  float alpha = u_tint.a;
  if (mode > 1.5) {
    float a = c.a * alpha;
    o_col = vec4(a, a, a, a);
    return;
  }
  float f = 1.0;
  float s1 = dot(u_sel1, vec4(1.0));
  float s2 = dot(u_sel2, vec4(1.0));
  if (s1 > 0.5 || s2 > 0.5) {
    vec2 scr = vec2(v_ndc.x * 0.5 + 0.5, u_flip.y > 0.5 ? (v_ndc.y * 0.5 + 0.5) : (0.5 - v_ndc.y * 0.5));
    vec4 m = texture(u_t1, clamp(scr, vec2(0.0), vec2(1.0)));
    if (s1 > 0.5) f *= dot(m, u_sel1);
    if (s2 > 0.5) f *= dot(m, u_sel2);
  }
  c *= alpha * f;
  if (mode > 0.5) {
    o_col = vec4(vec3(1.0 - c.a) + c.rgb, 1.0);
    return;
  }
  o_col = c;
}`,r=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(r,e),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return a.deleteShader(r),!1;const n=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(n,t),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))return a.deleteShader(r),a.deleteShader(n),!1;const i=a.createProgram();return a.attachShader(i,r),a.attachShader(i,n),a.linkProgram(i),a.deleteShader(r),a.deleteShader(n),a.getProgramParameter(i,a.LINK_STATUS)?(qo=i,st={view:a.getUniformLocation(i,"u_view"),sel1:a.getUniformLocation(i,"u_sel1"),sel2:a.getUniformLocation(i,"u_sel2"),tint:a.getUniformLocation(i,"u_tint"),params:a.getUniformLocation(i,"u_params"),flip:a.getUniformLocation(i,"u_flip"),t0:a.getUniformLocation(i,"u_t0"),t1:a.getUniformLocation(i,"u_t1")},Xo=a.createVertexArray(),Wo=a.createBuffer(),Ko=a.createBuffer(),B0=a,!0):(a.deleteProgram(i),!1)}function ei(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}g.meshDrawBatch=(e,t,r,n,i,o,l,c,f,u)=>Le(0,()=>{if(ne==="webgpu")return Pe&&Pe.backend&&Pe.backend.meshDrawBatch(e,t,r,n,i,o,l,c,f,u)?1:0;if(!a||e<=0||t<=0||r<=0||o<0||c<0||u<0||o>0&&(!i||i.length<o*4)||c>0&&(!l||l.length<c)||u>0&&(!f||f.length<u*24))return 0;const d=je+e;for(let h=0;h<u;h++){const x=h*24,y=ei(f[x]),p=ei(f[x+1]),b=ei(f[x+2]),A=ei(f[x+3]),w=ei(f[x+4]),v=ei(f[x+5]),T=ei(f[x+6]);if(y===null||p===null||b===null||A===null||w===null||v===null||T===null||A===d||w===d||v<0||v>6||T<0||T>2||p<3||y<0||p>c-y||b<0||b>=o)return 0;const R=o-b;for(let M=0;M<p;M++){const k=l[y+M];if(k<0||k>=R)return 0}}if(!O_())return 0;let m=gt.get(e);if(m&&m.isF16)return 0;let _=!1;if(!m||m.w!==t||m.h!==r){_=!0,m&&(m.fb&&a.deleteFramebuffer(m.fb),m.tex&&a.deleteTexture(m.tex));const h=a.createTexture();a.bindTexture(a.TEXTURE_2D,h),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const x=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,x),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,h,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return a.deleteFramebuffer(x),a.deleteTexture(h),a.bindFramebuffer(a.FRAMEBUFFER,null),0;m={tex:h,fb:x,w:t,h:r,isF16:!1,f16Oom:!1},gt.set(e,m)}if(a.bindFramebuffer(a.FRAMEBUFFER,m.fb),a.viewport(0,0,t,r),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),(n||_)&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),u>0&&o>0&&c>0&&i&&l){a.enable(a.BLEND),zt(qo),a.bindVertexArray(Xo),a.bindBuffer(a.ARRAY_BUFFER,Wo),a.bufferData(a.ARRAY_BUFFER,i.subarray(0,o*4),a.STREAM_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,Ko),a.bufferData(a.ELEMENT_ARRAY_BUFFER,l.subarray(0,c),a.STREAM_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),st.t0&&a.uniform1i(st.t0,0),st.t1&&a.uniform1i(st.t1,1);let h=-1,x=-1;for(let y=0;y<u;y++){const p=y*24,b=f[p]|0,A=f[p+1]|0,w=f[p+2]|0;if(A<3||b<0||b+A>c||w<0||w>=o)continue;const v=f[p+3]|0,T=f[p+4]|0;let R=f[p+5]|0;if((R<0||R>6)&&(R=0),R!==h&&(R===0?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)):R===1?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.DST_COLOR,a.ZERO,a.ZERO,a.ONE)):R===2?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)):(a.colorMask(R===3,R===4,R===5,R===6),a.blendEquationSeparate(a.MAX,a.MAX),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)),h=R),w!==x){const L=w*16;a.vertexAttribPointer(0,2,a.FLOAT,!1,16,L),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,L+8),x=w}st.view&&a.uniform4f(st.view,f[p+8],f[p+9],f[p+10],f[p+11]),st.sel1&&a.uniform4f(st.sel1,f[p+12],f[p+13],f[p+14],f[p+15]),st.sel2&&a.uniform4f(st.sel2,f[p+16],f[p+17],f[p+18],f[p+19]),st.tint&&a.uniform4f(st.tint,f[p+20],f[p+21],f[p+22],f[p+7]),st.params&&a.uniform4f(st.params,f[p+6],v>0?1:0,0,0),st.flip&&a.uniform2f(st.flip,v>je?1:0,T>je?1:0);const M=v>0?Oi(v):null,k=T>0?Oi(T):null;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,M&&M.tex?M.tex:ye),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,k&&k.tex?k.tex:ye),a.drawElements(a.TRIANGLES,A,a.UNSIGNED_INT,b*4)}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ye),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,ye),a.bindVertexArray(null),a.bindBuffer(a.ARRAY_BUFFER,null),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),zt(null)}return a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),m.mipmaps&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,m.tex),a.generateMipmap(a.TEXTURE_2D),a.bindTexture(a.TEXTURE_2D,ye)),rt=null,bt++,Zi(je+e),Zl(je+e),ht=!1,1})||0;const ur=512,wc=16,jm=new Float64Array(ur);let $m=0;for(let e=0;e<ur;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(ur-1)));jm[e]=t,$m+=t*t}const z_=.5*Math.sqrt(ur*$m),yc=new Float64Array(ur),Ec=new Float64Array(ur),Qm=new Float32Array(ur),O0=new Float64Array(wc),Jm=new Int32Array(wc),Zm=new Int32Array(wc);let sn=0,Ho=0,Tc=8,z0=0,G0=0,qt=0,Rc=null,cn=null,Ac=null,ds=0,q0=0,X0=0,zi=null;const ep=16e3,Vo=16e3,tp=new Int16Array(Vo);let Yo=0,Mc=0,Gi=0,jo=0,ms=0,W0=!1,K0=0,H0=0,rp=0,np=1,ap=0,ip=0,op=0,lp=0,sp=1,cp=0,fp=0,up=0,dp=0,kc=0,V0=0,Sc=0,Y0=0,Dc=0,j0=0,Lc=0,$0=0,ps=null,hs=null,Fc=null,_s=null;function G_(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,i=Math.min(6400,r*.45);n>i*.5&&(n=i*.5);const o=(ur>>1)-1,l=i/n,c=r/ur;let f=0;for(let u=0;u<t;u++){const d=t-1-u;let m=u===0?1:f+1;m>o-d&&(m=o-d),m<1&&(m=1);const _=n*Math.pow(l,(u+1)/t);let h=Math.floor(_/c+.5);h<m&&(h=m),h>o-d&&(h=o-d),Jm[u]=m,Zm[u]=h,f=h}}function q_(e,t){const r=ur;for(let n=1,i=0;n<r;n++){let o=r>>1;for(;i&o;o>>=1)i^=o;if(i^=o,n<i){const l=e[n];e[n]=e[i],e[i]=l;const c=t[n];t[n]=t[i],t[i]=c}}for(let n=2;n<=r;n<<=1){const i=-2*Math.PI/n,o=Math.cos(i),l=Math.sin(i),c=n>>1;for(let f=0;f<r;f+=n){let u=1,d=0;for(let m=0;m<c;m++){const _=f+m,h=_+c,x=e[h]*u-t[h]*d,y=e[h]*d+t[h]*u;e[h]=e[_]-x,t[h]=t[_]-y,e[_]+=x,t[_]+=y;const p=u*o-d*l;d=u*l+d*o,u=p}}}}function Q0(){z0=0,G0=0,O0.fill(0),q0=0,X0=0,Yo=0,Mc=0,Gi=0,jo=0,ms=0,W0=!1,K0=0,H0=0,kc=0,V0=0,Sc=0,Y0=0,Dc=0,j0=0,Lc=0,$0=0}function mp(e,t,r){const n=2*Math.PI*t/e,i=Math.cos(n),l=Math.sin(n)/(2*r),c=1+l;return[(1-i)*.5/c,(1-i)/c,(1-i)*.5/c,-2*i/c,(1-l)/c]}function pp(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>ep;if(n&&rp!==r){const o=Math.min(6500,r*.45);[np,ap,ip,op,lp]=mp(r,o,.541196100146197),[sp,cp,fp,up,dp]=mp(r,o,1.3065629648763766),rp=r}const i=ep/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const c=l-K0+.995*H0;K0=l,H0=c;let f=c;if(n){const u=np*f+ap*kc+ip*V0-op*Sc-lp*Y0;V0=kc,kc=f,Y0=Sc,Sc=u;const d=sp*u+cp*Dc+fp*j0-up*Lc-dp*$0;j0=Dc,Dc=u,$0=Lc,Lc=d,f=d}for(W0||(ms=f,W0=!0,jo=0),jo+=i;jo>=1;){jo-=1;let u=i>0?1-jo/i:1;u<0?u=0:u>1&&(u=1);let d=ms+(f-ms)*u;d>1?d=1:d<-1&&(d=-1);let m=Math.floor(d*32767+.5);m>32767?m=32767:m<-32768&&(m=-32768),Gi>=Vo&&(Yo=(Yo+1)%Vo,Gi=Vo-1),tp[Mc]=m,Mc=(Mc+1)%Vo,Gi++}ms=f}}function J0(){if(hs){try{hs.port.onmessage=null,hs.disconnect()}catch{}hs=null}if(Fc){try{URL.revokeObjectURL(Fc)}catch{}Fc=null}if(ps){try{ps.onaudioprocess=null,ps.disconnect()}catch{}ps=null}if(_s){try{_s.disconnect()}catch{}_s=null}if(zi&&(zi(),zi=null),ds&&(cancelAnimationFrame(ds),ds=0),Rc){for(const e of Rc.getTracks())try{e.stop()}catch{}Rc=null}if(Ac=null,cn){const e=cn;cn=null;try{e.close().catch(()=>{})}catch{}}}function hp(){ge&&ge(_1,sn,Ho),g.requestFrame()}function qi(e){sn=e,e!==2&&Q0(),Ho++,hp()}function _p(e){if(V||e!==qt||sn!==2||!Ac)return;Ac.getFloatTimeDomainData(Qm);let t=0,r=0;for(let n=0;n<ur;n++){let i=Qm[n];Number.isFinite(i)?i>4?i=4:i<-4&&(i=-4):i=0;const o=i-q0+.995*X0;q0=i,X0=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),yc[n]=o*jm[n],Ec[n]=0}z0=Math.min(1,Math.max(0,Math.sqrt(t/ur))),G0=Math.min(1,Math.max(0,r)),q_(yc,Ec);for(let n=0;n<Tc;n++){const i=Jm[n],o=Zm[n];let l=0;for(let c=i;c<=o;c++)l+=yc[c]*yc[c]+Ec[c]*Ec[c];O0[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/z_:0))}Ho++,hp(),ds=requestAnimationFrame(()=>_p(e))}g.micStart=e=>{if(V)return 0;const t=Math.max(1,Math.min(wc,e|0));qt++;const r=qt;J0(),Tc=t,Q0(),sn=1,Ho++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!V&&r===qt&&qi(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(V||r!==qt)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(V||r!==qt){for(const h of o.getTracks())try{h.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const h of o.getTracks())try{h.stop()}catch{}qi(4);return}const c=new l,f=c.createMediaStreamSource(o),u=c.createAnalyser();u.fftSize=ur,u.smoothingTimeConstant=0,f.connect(u);const d=()=>{if(typeof c.createScriptProcessor!="function")return!1;try{const h=c.createScriptProcessor(2048,1,1),x=c.createGain();return x.gain.value=0,h.onaudioprocess=y=>{if(r!==qt||sn!==2)return;const p=y.inputBuffer;p&&p.numberOfChannels>0&&pp(p.getChannelData(0),c.sampleRate||48e3)},f.connect(h),h.connect(x),x.connect(c.destination),ps=h,_s=x,!0}catch(h){return console.warn("invar: mic ScriptProcessor PCM capture failed",h),!1}};if(!!(c.audioWorklet&&typeof c.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const h='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',x=URL.createObjectURL(new Blob([h],{type:"application/javascript"}));Fc=x,c.audioWorklet.addModule(x).then(()=>{if(r!==qt||!cn)return;const y=new AudioWorkletNode(c,"invar-mic-pcm"),p=c.createGain();p.gain.value=0,y.port.onmessage=b=>{r!==qt||sn!==2||b.data&&b.data.length&&pp(b.data,c.sampleRate||48e3)},f.connect(y),y.connect(p),p.connect(c.destination),hs=y,_s=p}).catch(()=>{r!==qt||!cn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");Rc=o,cn=c,Ac=u,G_(c.sampleRate||48e3,Tc);for(const h of o.getAudioTracks())h.addEventListener("ended",()=>{r===qt&&(sn===1||sn===2)&&(J0(),qi(5))},{once:!0});const _=()=>{V||r!==qt||sn===2||!cn||cn.state!=="running"||(zi&&(zi(),zi=null),qi(2),ds=requestAnimationFrame(()=>_p(r)))};if(c.state==="running")_();else{const h=()=>{r!==qt||!cn||typeof cn.resume=="function"&&cn.resume().then(()=>_()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const x=()=>h();window.addEventListener("pointerdown",x,{passive:!0}),window.addEventListener("keydown",x,{passive:!0}),zi=()=>{window.removeEventListener("pointerdown",x),window.removeEventListener("keydown",x)}}h()}}).catch(o=>{if(V||r!==qt)return;const l=o&&o.name?o.name:"";qi(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},g.micStop=()=>{qt++,J0(),sn=0,Q0(),Ho++},g.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(Tc,Math.max(0,(t|0)-4));e[0]=sn,e[1]=Ho,e[2]=z0,e[3]=G0;for(let n=0;n<r;n++)e[4+n]=O0[n];return 4+r},g.micReadPcm=(e,t)=>{if(!e||t<2||Gi<=0)return 0;const r=(t|0)>>1,n=Math.min(Gi,r);for(let i=0;i<n;i++){const o=tp[Yo]&65535;Yo=(Yo+1)%Vo,e[i*2]=o&255,e[i*2+1]=o>>8&255}return Gi-=n,n*2};const Z0=Math.PI/180;let Xi=0,ma=0,ti=0,eu=0,tu=0,ru=0,Pc=null,Cc=-1,gs=0;function nu(){eu=0,tu=0,ru=0}function gp(){if(gs){try{clearTimeout(gs)}catch{}gs=0}}function Uc(){if(gp(),Pc&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",Pc)}catch{}Pc=null,Cc=-1}function xp(){ge&&ge(g1,ma,ti),g.requestFrame()}function Nc(e){ma=e,e!==2&&nu(),ti++,xp()}function vp(e){const t=r=>{if(e!==Xi)return;gp();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,i=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(i)&&!Number.isFinite(o)){Uc(),Nc(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(Cc>=0&&l-Cc<15)return;Cc=l,eu=Number.isFinite(n)?n*Z0:0,tu=Number.isFinite(i)?i*Z0:0;let c=Number.isFinite(o)?o:0;c=(c%360+360)%360,c>180&&(c-=360),ru=c*Z0,ma=2,ti++,xp()};Pc=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(gs=setTimeout(()=>{gs=0,!(e!==Xi||ma!==1)&&(Uc(),Nc(4))},1e3))}g.tiltStart=()=>{Xi++;const e=Xi;Uc(),nu();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return ma=4,ti++,0;if(ma=1,ti++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===Xi&&(n==="granted"?vp(e):Nc(3))}).catch(()=>{e===Xi&&Nc(3)})}catch{return ma=3,ti++,0}return 1}return vp(e),1},g.tiltStop=()=>{Xi++,Uc(),ma=0,nu(),ti++},g.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=ma,e[1]=ti,e[2]=eu,e[3]=tu,e[4]=ru,5);const X_=512;let ri=0,Ir=0,pa=0,Ic=0,ni=null,Bc="[]",Oc=0;const ai=new Map;let dr=[],au=!1;function W_(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function xs(){au||(au=!0,Promise.resolve().then(()=>{au=!1,ge&&ge(x1,Ir,pa),g.requestFrame()}))}function bp(){const e=[],t=ni&&ni.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function iu(){return JSON.stringify(bp().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function wp(){ai.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(ai.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),ai.clear(),ni)try{ni.onstatechange=null}catch{}ni=null,Bc="[]",dr=[],Ic=0}function K_(e,t,r){if(t!==ri||Ir!==1||!ai.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const i=W_(n[0]);if(i===0||i!==n.length)return;for(let c=1;c<i;c++)if(n[c]>=128)return;if(dr.length>=X_*3){Ic++,xs();return}const o=i*16777216+n[0]*65536+(i>1?n[1]:0)*256+(i>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:g.now();dr.push(e,o,l),xs()}g.midiStart=()=>{if(Ir===1)return 1;ri++;const e=ri;wp();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Ir=2,pa++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return Ir=3,pa++,0}return Ir=1,pa++,Promise.resolve(n).then(i=>{if(e===ri){ni=i;try{i.onstatechange=()=>{if(e!==ri||Ir!==1)return;const o=iu();o!==Bc&&(Bc=o,pa++,xs())}}catch{}Bc=iu(),pa++,xs()}},i=>{e===ri&&(Ir=i&&i.name==="NotSupportedError"?2:3,pa++,xs())}),1},g.midiStop=()=>{ri++,wp(),Ir=0,pa++},g.midiInputs=()=>Ir===1&&ni?iu():"[]",g.midiOpen=e=>{if(Ir!==1||!ni)return 0;const t=bp().find(o=>String(o.id)===String(e));if(!t)return 0;Oc=Oc>=2147483646?1:Oc+1;const r=Oc,n=ri,i=o=>K_(r,n,o);try{t.addEventListener("midimessage",i);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return ai.set(r,{port:t,listener:i}),r},g.midiClose=e=>{const t=ai.get(e);if(!t)return;ai.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(ai.forEach(i=>{i.port===t.port&&(r=!0)}),!r)try{const i=t.port.close&&t.port.close();i&&i.catch&&i.catch(()=>{})}catch{}const n=[];for(let i=0;i<dr.length;i+=3)dr[i]!==e&&n.push(dr[i],dr[i+1],dr[i+2]);dr=n},g.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,dr.length/3);e[0]=Ir,e[1]=pa,e[2]=Ic,e[3]=n,Ic=0;for(let i=0;i<n*3;i++)e[4+i]=dr[i];return dr=dr.slice(n*3),4+n*3};function zc(e){try{e()}catch(t){try{console.error(t)}catch{}}}function H_(){const e=Sf;if(Sf=null,e&&zc(e),kl.size>0){const t=Array.from(kl);kl.clear();for(const r of t)zc(r.fn)}}function ou(){return He.isLost()?!1:(Is=typeof performance<"u"&&performance.now?performance.now():0,xi||(xi=!0,te===0&&(Bs=!0,Pn=null,H_())),!0)}let Pn=null;function $o(e,t=-1,r=0){if(!(!Pn||te!==0||xi))try{Pn(e,t,r)}catch{}}const V_={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},vs={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},Y_={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};g.setBootStage=e=>{Pn=typeof e=="function"?e:null},g.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const i=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=i!==""&&i!==vs.runtime,c=o!==""&&o!==vs.start;let f=!1,u=!1,d=-1,m=-1,_=-1,h=0,x=t&&t.textContent||(l?i:vs.runtime),y,p;r&&x&&r.setAttribute("aria-valuetext",x);const b=(w,v=-1,T=0)=>{if(f||u&&w!=="ready")return;const R=V_[w];if(R===void 0||R<d)return;let M=Y_[w],k="";if(w==="shaders"&&v>=0&&T>0){if(T!==h)h=T,_=-1;else if(R===d&&v<_)return;const P=Math.min(v,T);_=Math.max(_,P),M=.65+P/T*.29,k=c?o:`Compiling shaders \xB7 ${P}/${T}`}else w!=="ready"&&(k=R<=3?l?i:vs[w]:c?o:vs[w]);const L=w!=="ready"&&M!=null;let S=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));S!==null&&(w!=="ready"&&S>=100&&(S=99),S<m&&(S=m),m=S),d=R,e&&(S===null?y!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),y=null,p=null):(S!==y||L!==p)&&(e.className=L?"run":"",e.style.width=S+"%",r?.setAttribute("aria-valuenow",""+S),y=S,p=L)),k&&k!==x&&(t&&(t.textContent=k),r?.setAttribute("aria-valuetext",k),x=k),w==="ready"&&(f=!0,Pn===b&&(Pn=null))},A=()=>{u=!0,Pn===b&&(Pn=null)};return g.setBootStage(b),{step:b,stop:A}},g.isShaderWaiting=()=>!V&&(cr!==0||ne==="pending"&&qs()||ne==="webgpu"&&(!Bs||Os>0)),g.setOnFirstPresented=e=>{Bs?typeof e=="function"&&zc(e):Sf=typeof e=="function"?e:null},g.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(Bs)return zc(e),()=>{};const t={fn:e};return kl.add(t),()=>{kl.delete(t)}};function lu(e=!1){return e&&!kr?!1:Fp(ja,()=>j_(e))}function j_(e){const t=ja,r=So,n=Do,i=Lo;te===0&&Ce===void 0&&t>0&&gn===null&&(Ce=H1());let o=te===0&&Ce,l=!1;if(o){if(a.isContextLost())return Ot(o),!1;if(!s0()||typeof requestAnimationFrame!="function")Ot(o),o.fence?.draw&&(vo(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(bo())return Ot(o),jt=et=!0,!1;if(o.fence){const T=o.fence.sync;if(l0(o.fence))T&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<ec)return Gl();o.overdue=!0,vo(o.fence,!1)}o.fence.draw&&Ot(o),o.fence.failed?(l=!0,o=Ce=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}er=1,Ro=b0(),Mo=(e||ko)&&Ao===xa,ko=!1,Ao=xa,(!o||!jt||$r!==Dn||Ba!==de)&&(Mr++,x0(t,Mr));const c=Wd(t,de,!!o);if(o&&a.isContextLost())return Ot(o),!1;o?.turn&&!c.includes(o.turn.pend)&&Ot(o);const f=te===0&&!xi&&Pn!==null;if(t>0&&c.length>0&&!l&&s0()&&!(a.isContextLost&&a.isContextLost())&&(te===0?typeof requestAnimationFrame=="function":!!(ae[te]&&!ae[te].closed&&typeof ae[te].win.requestAnimationFrame=="function"))){Kd(c);const R=typeof performance<"u"&&performance.now?performance.now():0;let M=0,k;for(let L=0;L<c.length;L++){const S=c[L],P=o&&o.overdue&&!S.done&&S.fence?.sync;Hd(S)?(M++,P&&!S.fence.failed&&(o.overdue=!1)):k=S}if(o){if(c.some(L=>L.fence?.failed))Ot(o),o=Ce=null;else{if(k)return Ot(o),o.fence=k.fence,o.started=R,f&&$o("shaders",-1,c.length),Gl();if(Y1(c,o))return Gl()}if(a.isContextLost())return!1;if(o=Ce,o&&c.links)return Gl()}else if(M<c.length){f&&$o("shaders",Rn()?M:-1,c.length),(!Nt||M>gi)&&(Nt=R||Number.MIN_VALUE,gi=M),te===0&&bo()&&(Vn=!0);const L=Rn()?C1:ec;if(!(Nt>0&&R>Nt&&R-Nt>=L))return Gl()}else f&&Rn()&&$o("shaders",M,c.length);!o&&te===0&&Ce===null&&!l&&Nt>0&&!Vn&&!bo()&&M===c.length&&jd()&&!c.some(L=>L.fence?.failed)&&R>Nt&&R-Nt>=U1&&(Ce=$d())}Bl(),Nt=0,gi=0,Vn=!1,c.links&&i0(c,!1),K1(c),f&&$o("draw"),P0(t,Z.width/de,Z.height/de,de),Oo=!0;let u=tr;tr=!1;const d=!Ft||et||on||jt;jt=!1,d&&(u=!1);const m=u&&!ht&&!mc();u&&!m&&(!ht||!he||he.w!==Z.width||he.h!==Z.height||mc())&&(u=!1,et=!0);const _=!d&&!et&&ca,h=At.length,x=_?[]:null;if(_){for(let T=0;T<lt;T++){const R=Ue[T];R.active&&R.settleLeft>0&&At.push([R.cx-R.hx-4,R.cy-R.hy-4,R.hx*2+8,R.hy*2+8])}for(const T of ee.slots)T.who!==0&&T.settleLeft>0&&At.push([T.cx-T.hx-2,T.cy-T.hy-2,T.hx*2+4,T.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,et=!0);const y=d||et,p=!!(he&&he.w===Z.width&&he.h===Z.height&&!a.isContextLost()&&gn===null&&!fa&&it<0),b=!!(y&&o&&o.used&&!a.isContextLost()),A=b||y&&p||m;if((!y||A)&&__(b),!he||y&&!A)return Ft=!1,et=!1,At=[],ht=!1,ze=null,Gc(t),$a=!1,qc(t,r,n,i,!1),Oo=!1,on=Gt,y0(!0,Mr),cc(),ou();const w=Rm(!y&&ht,x,h);Ni.clear(),ls.clear(),Bo.clear(),br=Z.width,wr=Z.height,yn=de,w&&Am(w,t,t>0?Za:null,[br,wr,de,r,n,i],Bo,x);let v=!1;if(u&&ht&&w&&(g_(),Ye&&x_(he.fb,Ye.fb,w)&&(v=!0,ze=Ye.fb)),v||(ze=he.fb),Gc(t),$a=!1,!w||u&&!v)qc(t,r,n,i,!1),on=Gt;else if(w.length){let T=!1;for(const R of w){for(let M=0;M<4;M++)J[M]=R[M];qc(t,r,n,i,!0),T=T||Gt}on=T}if(v){const T=he;he=Ye,Ye=T}return Oo=!1,Ni.clear(),ls.clear(),Bo.clear(),y0(!w||u&&!v,Mr),cc(),ht=!on,ze=null,a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,he.fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blitFramebuffer(0,0,he.w,he.h,0,0,he.w,he.h,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),ou()}function $_(e,t,r,n,i){if(ko=Sp(),tg())return ko=!1,b0(),cc(),c0(),"quiet";const o=t*F;if(s.length<o+F&&(s=new Float32Array(o*2+F)),typeof e.subarray=="function")s.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)s[l]=e[l];return Vm(s,t),s.fill(0,o,o+F),s[o]=-16,s[o+1]=-16,s[o+2]=It+32,s[o+3]=Tt+32,s[o+8]=r,s[o+9]=n,s[o+10]=i,s[o+11]=1,s[o+16]=-1e9,s[o+17]=-1e9,s[o+18]=1e9,s[o+19]=1e9,Dn++,Mt=-1,ja=t,So=r,Do=n,Lo=i,kr=!0,lu(!1)?(c0(),"presented"):"deferred"}function su(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const i=n.createImageData(t.w,t.h);i.data.set(t.px),n.putImageData(i,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function Q_(e){if(e){if(He.kind==="webgpu"&&typeof He.readCanvasRgbaAsync=="function"){const t=wt,r=te;He.readCanvasRgbaAsync().then(n=>{!n||wt!==t||V||r!==0&&(!ae[r]||ae[r].closed)||su(e,n)}).catch(()=>{});return}su(e,He.readCanvasRgba())}}function J_(){if(gn===null)return;const e=gn;gn=null,Q_(e)}const Qo=new Map;let fn=new Float32Array(0),Br=0,ha=0;const yp=8,un=new Float32Array(20*yp);function Ep(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Tp(e,t,r){const n=e[t],i=e[t+1],o=e[t+2],l=e[t+3];let c=Math.min(n,n+o)-r,f=Math.min(i,i+l)-r,u=Math.max(n,n+o)+r,d=Math.max(i,i+l)+r;if(e[t+18]<e[t+16]||e[t+19]<e[t+17])return!0;for(const m of Z_){const _=t+(m===60?24:44);if(m!==16&&!(e[_]>0||e[_+1]>0||e[_+2]>0||e[_+3]>0))continue;const h=t+m;if(c=Math.max(c,e[h]-2),f=Math.max(f,e[h+1]-2),u=Math.min(u,Math.max(e[h],e[h+2])+2),d=Math.min(d,Math.max(e[h+1],e[h+3])+2),u<c||d<f)return!0}return!1}const Z_=[16,60,40];g.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*F||r.length<n){Qo.delete(e);return}const i=new Float32Array(n*F),o=new Int32Array(n);i.set(t.length===i.length?t:t.subarray(0,i.length));let l=!1,c=!0,f=!0;for(let u=0;u<n;u++){const d=u*F,m=i[d+5];o[u]=r[u],m===13&&(l=!0);const _=Ep(i,d);(_<0||!Number.isFinite(_))&&(c=!1);for(let h=0;c&&h<4;h++)(!Number.isFinite(i[d+h])||!Number.isFinite(i[d+16+h]))&&(c=!1);(Math.round(m)===8||_>=0&&Tp(i,d,_))&&(f=!1);for(let h=d;f&&h<d+F;h++)(Object.is(i[h],-0)||Number.isNaN(i[h]))&&(f=!1)}Qo.set(e,{owner:te,a:i,masks:o,n,heads:l,allCullable:c,copy:f})};function Rp(e,t,r,n){for(let i=16;i<20;i++)(i<18?e[t+i]<r[n+i]:e[t+i]>r[n+i])&&(e[t+i]=r[n+i])}function Ap(e,t,r,n,i,o){const l=n?n[i]:0,c=n?n[i+1]:0,f=ha?-1:Ep(e,t);if(f>=0&&o){const m=e[t],_=e[t+1],h=e[t+2],x=e[t+3];if(n[i+18]<n[i+16]||n[i+19]<n[i+17]||Math.max(m,m+h)+l+f<n[i+16]-2||Math.min(m,m+h)+l-f>n[i+18]+2||Math.max(_,_+x)+c+f<n[i+17]-2||Math.min(_,_+x)+c-f>n[i+19]+2)return}const u=Br*F,d=fn;if(d.set(e.subarray(t,t+F),u),n){d[u]+=l,d[u+1]+=c;for(let m=0;m<4;m++){const _=m&1?c:l;r&1<<m&&(d[u+16+m]+=_),r&16<<m&&(d[u+40+m]+=_),r&16384<<m&&(d[u+60+m]+=_)}if(d[u+5]===17)for(let m=32;m<40;m+=2)d[u+m]+=l,d[u+m+1]+=c;else r&256&&(d[u+33]+=l,d[u+34]+=c),r&512&&(d[u+52]+=c),r&1024&&(d[u+54]+=c),r&2048&&(d[u+56]+=l),r&4096&&(d[u+58]+=l);o&&Rp(d,u,n,i)}f>=0&&Tp(d,u,f)||(Br++,ha?ha--:Math.round(d[u+5])===8&&(ha=Math.max(0,Math.trunc(Math.fround(d[u+12]+.5)))))}function Mp(e,t,r,n){const i=Math.min(r,Math.max(1,e[t+14]|0)),o=n<yp&&Qo.get(e[t+12]|0),l=e[t+13]|0;let c=0;if(o&&o.owner===te&&(o.heads||l>=0&&l<=o.n-i)){const u=!!(e[t+16]||e[t+17]||e[t+18]||e[t+19]);if(!n&&!ha&&e[t+11]>=1&&o.allCullable)return i;if(!o.heads&&o.copy&&!ha&&!u&&e[t]===0&&e[t+1]===0)return fn.set(l===0&&i===o.n?o.a:o.a.subarray(l*F,(l+i)*F),Br*F),Br+=i,i;for(let d=o.heads?0:l;d<o.n&&c<i;d++){const m=d*F;if(o.a[m+5]!==13){Ap(o.a,m,o.masks[d],e,t,u),c++;continue}const _=n*20;un.set(o.a.subarray(m,m+20),_),un[_]+=e[t],un[_+1]+=e[t+1],un[_+15]+=e[t+15],u&&(un[_+16]||un[_+17]||un[_+18]||un[_+19]?Rp(un,_,e,t):un.set(e.subarray(t+16,t+20),_+16)),c+=Mp(un,_,i-c,n+1)}}const f=Math.min(i-c,ha);return f&&(fn.fill(0,Br*F,(Br+f)*F),Br+=f,ha-=f),i}function eg(e,t){const r=fn,n=1-t;let i=0;for(let o=e;o<Br;o++){const l=o*F,c=r[l+5];if(c===14){i++;continue}c===15&&(i=Math.max(0,i-1)),!i&&(r[l+11]*=n,c===0||c===16?r[l+15]*=n:(c===1&&r[l+4]>.5||c===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function kp(e,t){let r=0;for(;r<t&&e[r*F+5]!==13;)r++;if(r>=t)return!1;fn.length<t*F&&(fn=new Float32Array(2*t*F)),Br=ha=0;for(let n=0;n<t;){const i=n*F;if(e[i+5]!==13)Ap(e,i,0,null,0,!1),n++;else{const o=Br;n+=Mp(e,i,t-n,0),e[i+11]&&eg(o,e[i+11])}}return!0}g.present=(e,t,r,n,i)=>{!(Ft&&He.canPresentQuiet?.())&&kp(e,t)&&(e=fn,t=Br);const o=He.present(e,t,r,n,i);return o==="deferred"&&te===0&&(Ff=!0),gn!==null&&o==="presented"&&J_(),o};function Sp(){return Ft&&!et&&!tr&&At.length===0&&!on&&!!he&&ht&&he.w===Z.width&&he.h===Z.height}function Dp(){return Sp()&&!ca&&!Kc()&&it<0&&!fa&&gn===null}function tg(){return Dp()?(Ft=!1,!0):!1}let Mt=-1;function Gc(e){if(Mt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>ta&&(console.warn("invar: instances past "+ta*64+" not drawn: "+t),r=ta),!Kr||r>oo){let l=oo||16;for(;l<r;)l*=2;l>ta&&(l=r),Kr&&a.deleteTexture(Kr),Kr=om(ld,l),oo=l}a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Kr);const n=Math.min(t,r*64),i=n>>6,o=n&63;i>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,0,ld,i,a.RGBA,a.FLOAT,s,0),o>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,i,o*16,1,a.RGBA,a.FLOAT,s,i*64*F),a.activeTexture(a.TEXTURE0),Mt=e}function Lp(e,t){let r=0,n=0,i=0;for(let o=e;o<t;){if(Math.round(s[o*F+5])===8){o+=1+M0(o,t);continue}const l=s[o*F+20]|0;let c=o+1;if(l<0){for(;c<t&&(s[c*F+20]|0)===l;)c++;if(l!==i){i=l;const f=Ne&&!gc&&Bo.get(o),u=f&&f.end===c?f.m:Ci(o,c,t);u&&(!Ne||!F0(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=c}(r>Zn||n>ea)&&(bm(r,n),Ln())}function qc(e,t,r,n,i,o=1,l=Z.width,c=Z.height,f=de){ln.clear();const u=e*F;vc=g.env("INVAR_STRIPS")!=="0",cs=g.env("INVAR_FAST_RECT")!=="0",Gt=!1,Ne=i;const d=ze,m=Ne,_=J[0],h=J[1],x=J[2],y=J[3];br=l,wr=c,yn=f,a.bindFramebuffer(a.FRAMEBUFFER,ze),a.viewport(0,0,l,c),i?(a.enable(a.SCISSOR_TEST),a.scissor(J[0],J[1],J[2],J[3])):a.disable(a.SCISSOR_TEST);let p=0;if(e&&o===1&&cs&&l<=4096&&c<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&s[0]===0&&s[1]===0&&s[2]*f===l&&s[3]*f===c&&s[11]===1&&(s[8]===0||s[8]===1)&&(s[9]===0||s[9]===1)&&(s[10]===0||s[10]===1)&&U0(0,l/f,c/f,s[8],s[9],s[10]))for(a.clearColor(s[8],s[9],s[10],1),p=1;p<e&&fs(p);){const U=p*F;if(s[U+8]!==s[8]||s[U+9]!==s[9]||s[U+10]!==s[10]||s[U+11]!==1)break;p++}else a.clearColor(t,r,n,o);if(a.clear(a.COLOR_BUFFER_BIT),e===0){i&&(a.disable(a.SCISSOR_TEST),Ne=!1);return}const b=Wd(e,f),A=Mi(16,Fa,b),w=Mi(1,Tf,b);Qe=null,pt.fill(0),Ze.fill(0),Yl.fill(0),jl=0,$l=0,Sr=0,v0(),a.bindVertexArray(Wn),Mt!==e&&Gc(e),Ln();let v=e;for(;v>0&&Math.round(s[(v-1)*F+5])===12;)v--;Oo||P0(e,l/f,c/f,f);const T=e>0?Za:null,R=new Map;_c.clear();let M=0,k=!1,L=!1,S=-1;if(!p&&o>=1&&f>0){const U=l/f,B=c/f;for(;p<v&&U0(p,U,B,t,r,n);)p++}const P=[];let $=0;const W=yo,X=2/(f>0?f:1),N=i?[J[0]/f-X,(c-(J[1]+J[3]))/f-X,(J[0]+J[2])/f+X,(c-J[1])/f+X]:null;let q=null;for(;p<e;){const U=s[p*F+20]|0,B=Math.round(s[p*F+5]);if(B===12){p++;continue}if(k0(B)&&(M=0),B===14){if(P.length>=ic){$++,p++;continue}const O=p*F,G=Math.abs(s[O+7]),j=G<=0&&s[O+6]>.5,[Q,me,ue,xe]=hc(s,O,G,f,l,c),fe=ue-Q,Ie=xe-me,tt=c-(me+Ie);if(fe<=0||Ie<=0||!j&&G<=0){P.push({px0:Q,py0:me,pb0:tt,w:fe,h:Ie,sigma:j?-1:G,active:!1}),p++;continue}if(i&&P.length===0&&(ue+2<=J[0]||Q>=J[0]+J[2]+2||tt+Ie+2<=J[1]||tt>=J[1]+J[3]+2)){const Ht=nm(p,e,!0);if(Ht>=0){!j&&(!Re||fe>rn||Ie>nn)&&(a.activeTexture(a.TEXTURE2),oc(fe,Ie),Ln()),p=Ht+1;continue}}const ve=P.length,Kt={px0:Q,py0:me,pb0:tt,w:fe,h:Ie,sigma:j?-1:G,active:!0};if(!ve&&!j&&G>0&&Number.isFinite(G)&&fe>0&&Ie>0){const Ht=nm(p,e);if(Kt.bits=am(p,Ht),Kt.bits&&Q1(Kt,l,c,f)){Kt.cachedLevel=Tr.k,P.push(Kt),p=Ht;continue}}const eo=ve===0&&!j&&Q===0&&tt===0&&$1(p,e);let xn=ve===0&&!j&&Q===0&&tt>0&&!!Kt.bits&&!Va&&!Ka&&!Ha&&!ki&&!Si&&s[O+5]===14;if(xn){const Ht=p+1+Kt.bits.length/F;xn=s[Ht*F+5]===15;for(let ir=p+1;xn&&ir<Ht;ir++){const xt=ir*F;xn=s[xt+5]===0&&s[xt+6]===0&&s[xt+21]===0&&s[xt+22]===0&&!(T&&T[ir])&&s[xt+53]===0&&s[xt+55]===0&&s[xt+57]===0&&s[xt+59]===0}}const qr=eo||xn;if(qr?oc(fe,Ie):Z1(ve,l,c),ve===0&&p+1<e&&s[O+5]===14&&s[O+F+5]===15&&s[O+7]>0&&Number.isFinite(G)&&rm(O)&&rm(O+F)){oc(fe,Ie),Ln(),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ye),p+=2;continue}!L&&S>=0&&(Lp(S,e),L=!0),Kt.direct=qr,P.push(Kt),qr&&(Tr=null),ze=qr?Re[0].fb:Zt[ve],Ne=!0,J[0]=Q,J[1]=tt,J[2]=fe,J[3]=Ie,a.bindFramebuffer(a.FRAMEBUFFER,ze),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),Ln(),p++;continue}if(B===15){if($>0){$--,p++;continue}if(P.length===0){p++;continue}const O=P.pop();if(!O.active){p++;continue}const G=P.length,j=O.sigma<0;let Q=O.cachedLevel??0;if(!j&&O.cachedLevel===void 0){Tr=null,O.direct||oc(O.w,O.h);const ue=xo(O.sigma*f,3,!1);Q=ue.k;const xe=ue.sg,fe=[O.w,0,0,0],Ie=[O.h,0,0,0];for(let ve=1;ve<=3;ve++)fe[ve]=fe[ve-1]+1>>1,Ie[ve]=Ie[ve-1]+1>>1;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),O.direct||(a.bindFramebuffer(a.FRAMEBUFFER,Re[0].fb),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.bindFramebuffer(a.READ_FRAMEBUFFER,Zt[G]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,Re[0].fb),a.blitFramebuffer(O.px0,O.pb0,O.px0+O.w,O.pb0+O.h,0,0,O.w,O.h,a.COLOR_BUFFER_BIT,a.NEAREST));let tt=!0;for(let ve=1;ve<=Q&&tt;ve++)tt=Be(Re[ve-1],fe[ve-1],Ie[ve-1],Re[ve],fe[ve],Ie[ve],1,0,0,0,!0);if(tt&&xe>.3){const ve=J1(Q);tt=Be(Re[Q],fe[Q],Ie[Q],ve,fe[Q],Ie[Q],2,xe,1,0,!0)&&Be(ve,fe[Q],Ie[Q],Re[Q],fe[Q],Ie[Q],2,xe,0,1,!0)}tt?O.bits&&Re[Q]?.t&&!fc()&&(Tr={...O,tw:l,th:c,sc:f,blPyW:rn,blPyH:nn,k:Q,bits:O.bits.slice()}):Q=0}let me=P.length-1;for(;me>=0&&!P[me].active;)me--;if(me>=0){const ue=P[me];ze=Zt[me],Ne=!0,J[0]=ue.px0,J[1]=ue.pb0,J[2]=ue.w,J[3]=ue.h}else ze=d,Ne=m,J[0]=_,J[1]=h,J[2]=x,J[3]=y;if(Ln(),Xe.set(s.subarray(p*F,(p+1)*F)),Xe[0]=O.px0/f,Xe[1]=O.py0/f,Xe[2]=O.w/f,Xe[3]=O.h/f,Xe[4]=0,Xe[5]=4,Xe[6]=0,Xe[7]=0,Xe[8]=1,Xe[9]=1,Xe[10]=1,j)Xe[12]=O.px0/l,Xe[13]=(O.pb0+O.h)/c,Xe[14]=O.w/l,Xe[15]=-O.h/c;else{const ue=1<<Q,xe=Re[Q].w,fe=Re[Q].h;Xe[12]=0,Xe[13]=O.h/(ue*fe),Xe[14]=O.w/(ue*xe),Xe[15]=-O.h/(ue*fe)}Xe[20]=Xe[21]=Xe[22]=Xe[23]=0,Xe.fill(0,32,40),wo(4),f0(1),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,j?Er[G]:Re[Q].t),cm(Xe),a.drawArraysInstanced(a.TRIANGLES,0,6,1),a.bindTexture(a.TEXTURE_2D,Kr||ye),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ye),p++;continue}if(B===8){let O=Math.round(s[p*F+12]);O<0&&(O=0),p+1+O>e&&(O=e-p-1);const G=p*F;if(O<=0||s[G+11]<=.001||s[G+2]<=0||s[G+3]<=0){p+=1+O;continue}$a=!0;const j=En(),Q=Math.max(s[G+7],0),me=Math.max(s[G+14],0),ue=Q*3+me+4;let xe=s[G],fe=s[G+1],Ie=s[G]+s[G+2],tt=s[G+1]+s[G+3],ve=1e9,Kt=1e9,eo=-1e9,xn=-1e9,qr=!1,Ht=!1;for(let Ve=p+1;Ve<p+1+O;Ve++){const be=Ve*F,no=Math.round(s[be+5]);if(no===12||s[be+2]<=0||s[be+3]<=0)continue;no!==17&&s[be+32]!==0&&(qr=!0);const Da=no===0&&s[be+23]<-.5&&s[be+23]>-2.5&&s[be+21]===0&&s[be+22]===0,hi=no===2?Math.abs(s[be+7])*3+2:Da?9:1,ao=s[be]-hi,Je=s[be+1]-hi,wf=s[be]+s[be+2]+hi,yf=s[be+1]+s[be+3]+hi;ao<xe&&(xe=ao),Je<fe&&(fe=Je),wf>Ie&&(Ie=wf),yf>tt&&(tt=yf),ao<ve&&(ve=ao),Je<Kt&&(Kt=Je),wf>eo&&(eo=wf),yf>xn&&(xn=yf),Ht=!0}if(!Ht){p+=1+O;continue}let ir=s[G]-ue,xt=s[G+1]-ue,pi=s[G]+s[G+2]+ue,Gn=s[G+1]+s[G+3]+ue;if(!qr&&s[G+32]===0){const Ve=Q*3+2;if(ir=Math.max(ir,ve-Ve),xt=Math.max(xt,Kt-Ve),pi=Math.min(pi,eo+Ve),Gn=Math.min(Gn,xn+Ve),pi<=ir||Gn<=xt){p+=1+O;continue}}else ir=xe-ue,xt=fe-ue,pi=Ie+ue,Gn=tt+ue;const Ma=Math.floor(ir*j)/j,td=Math.floor(xt*j)/j,ka=Math.min(Math.max(1,Math.ceil((pi-Ma)*j)),Math.max(Qr(),2048)),vn=Math.min(Math.max(1,Math.ceil((Gn-td)*j)),Math.max(Jr(),2048));if(N&&!P.length&&!Ui(q||(q=pc(Io(e))),p,N)){for(let Ve=p+1;Ve<=p+O;Ve++){const be=s[Ve*F+20]|0;be>0&&be<=zr&&!We.get(be)?.tex&&(Gt=!0)}(!ot||ka>en||vn>tn)&&(a.activeTexture(a.TEXTURE2),wm(ka,vn),Ln()),p+=1+O;continue}wm(ka,vn);const Nx=Qe;a.bindFramebuffer(a.FRAMEBUFFER,ot[0].fb),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ye),a.viewport(0,0,ka,vn),a.enable(a.SCISSOR_TEST),a.scissor(0,0,ka,vn),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),ki=Ma,Si=td,Ka=ka/j,Ha=vn/j,Va=vn,bt++;let Sa=p+1,Yh=p+1+O;for(;Sa<Yh;){const Ve=s[Sa*F+20]|0,be=Math.round(s[Sa*F+5]);if(be===5||be===6||be===8||be===9||be===12||be===14||be===15||Ve<0){Sa++;continue}const no=Ri(be);let Da=Sa+1;for(;Da<Yh&&(s[Da*F+20]|0)===Ve;){const Je=Math.round(s[Da*F+5]);if(Je===5||Je===6||Je===8||Je===9||Je===12||Je===14||Je===15||(no?Je!==be:Ri(Je)))break;Da++}let hi=ye,ao=1;if(Ve>zr){const Je=Oi(Ve);if(!Je||!Je.tex){Sa=Da;continue}hi=Je.tex}else if(Ve>0){const Je=We.get(Ve);Je&&Je.tex?(hi=Je.tex,ao=Je.mips||1):Gt=!0}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,hi),wo(no?be:_r),f0(ao),da(Sa,Da-Sa),Sa=Da}const to=[ka,ka+1>>1,(ka+1>>1)+1>>1],ro=[vn,vn+1>>1,(vn+1>>1)+1>>1],jh=Q*j;let{k:dt,sg:rd}=xo(jh,2,!0);if(jh>.25){a.disable(a.BLEND),ts();let Ve=!0;for(let be=1;be<=dt&&Ve;be++)Ve=Be(ot[be-1],to[be-1],ro[be-1],ot[be],to[be],ro[be],1,0,0,0);Ve&&rd>.3&&(Ve=Be(ot[dt],to[dt],ro[dt],ot[3],to[dt],ro[dt],2,rd,1,0)&&Be(ot[3],to[dt],ro[dt],ot[dt],to[dt],ro[dt],2,rd,0,1)),Ve||(dt=0)}else dt=0;ki=0,Si=0,Ka=0,Ha=0,Va=0,Qe=ot[dt].t;const xf=ot[dt].w,vf=ot[dt].h,bf=1<<dt;pt[0]=j/bf/xf,pt[1]=-j/bf/vf,pt[2]=-(Ma*j)/bf/xf,pt[3]=(vn+td*j)/bf/vf,Ze[0]=.5/xf,Ze[1]=.5/vf,Ze[2]=(to[dt]-.5)/xf,Ze[3]=(ro[dt]-.5)/vf,Ln(),wo(8),da(p,1),Qe=Nx,a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||ye),p+=1+O;continue}const Y=B===9,H=U>=0&&B!==6&&Ri(B),re=U===0&&B===0&&fs(p)&&Bd(),pe=U===0&&!re,se=pe?a0(B,p*F):B;let ce=se;pe&&(se===16||se===1)&&zl(p*F,f)&&(ce=se===16?A:w);const ke=T&&U>=0?T[p]:0;let E=p+1;for(;E<e&&(s[E*F+20]|0)===U;){const O=Math.round(s[E*F+5]);if(O===8||O===14||O===15||O===9!==Y||(U<0||H?O!==B:!Y&&Ri(O))||U===0&&B===0&&fs(E)!==re||pe&&(B===0||B===11)&&a0(B,E*F)!==se||U>=0&&(T?T[E]:0)!==ke)break;ce!==se&&!zl(E*F,f)&&(ce=se),E++}if(U<0){const O=U!==M;$a=!0,S<0&&(S=p);const G=O&&i&&!P.length&&Bo.get(p);if(G&&G.end===E&&!os.has(U)&&F0(G.m,2)){M=U,k=!1,p=E;continue}if(L||(L=!0,Lp(S,e)),U!==M&&(k=k_(p,E,e,v,t,r,n,W,T),M=U,k&&P.length===0&&xc>=0&&os.has(U)&&(_c.add(xc),R.set(U,{bt:Qe,map:Float32Array.from(pt),uvc:Float32Array.from(Ze)}))),k){P.length===0&&gm(p,E,Yl,Mr,O);const j=B===6&&s[p*F+23]>0;if(B===6&&!j){let Q=p;for(;Q<E;){const me=Zs(Q*F);let ue=Q+1;for(;ue<E&&Zs(ue*F)===me;)ue++;wo(Mi(me,wl[me],b)),da(Q,ue-Q),Q=ue}}else{const Q=B===6?6:Ri(B)?B:_r;wo(Q),da(p,j?1:E-p)}}p=E;continue}const D=E;if(re){for(;p<E&&s[p*F+11]===0;)p++;if(p===E)continue;for(;s[(E-1)*F+11]===0;)E--}if(Ne&&N&&P.length===0&&!Y&&B!==17&&(U===0||U>zr||We.get(U)?.tex)){const O=q||(q=pc(Io(e)));let G=!1;for(let j=p;j<E;j++)if(Ui(O,j,N)){G=!0;break}if(!G){p=D;continue}}let K=!1,z=null,oe=null,le=null;if(ke<0){const O=R.get(ke);O&&(z=Qe,oe=Float32Array.from(pt),le=Float32Array.from(Ze),Qe=O.bt,pt.set(O.map),Ze.set(O.uvc),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||ye),bt++,K=!0)}const _e=()=>{K&&(Qe=z,pt.set(oe),Ze.set(le),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||ye),bt++)};re?(rt=qn,zt(qn),a.uniform2f(El,l/f,c/f),a.uniform1f(Tl,f),a.uniform1f(Rl,c-nc()),a.uniform1i(Al,Zd())):(pe&&H&&(ce=Mi(ce,wl[ce],b)),wo(H?ce:_r));const ut=Y?null:Oi(U),On=te===0||U>Xc&&U<=je,zn=!ut||!ut.tex?null:On?ut.tex:Mx(ae[te],U,ut);if(!Y&&U>zr&&!zn){U>je&&(Gt=!0),_e(),p=D;continue}!Y&&U>0&&U<=zr&&!zn&&(Gt=!0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,zn||ye),re||f0(zn&&U>0&&U<=zr&&ut&&ut.mips?ut.mips:1),Y?(a.enable(a.BLEND),a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),da(p,E-p),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)):U===0?C_(p,E,e):da(p,E-p),_e(),p=D}_c.clear(),P.length>0&&(ze=d,Ne=m,J[0]=_,J[1]=h,J[2]=x,J[3]=y,a.bindFramebuffer(a.FRAMEBUFFER,ze)),(i||P.length>0)&&a.disable(a.SCISSOR_TEST),Ne=!1}const Ae=new Map,Xc=8388608;function bs(e){e.inPicture&&!V&&Le(e.wid,()=>{Mt=$r=-1,et=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Ls(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Wc(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!V&&!e.doc.hidden&&Le(e.wid,()=>w0(e.wid)))}function Kc(){for(const e of Ae.values())if(e.wid===te&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function rg(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const i=nt();if((i?e.wgpuView:e.tex&&e.context===a&&e.glGen===xr)&&!e.videoDirty)return e.videoValid;try{if(i){if(!Nh(e,t))return!1}else{if(!a||a.isContextLost()||r>ta||n>ta||(a.activeTexture(a.TEXTURE1),(!e.tex||e.context!==a||e.glGen!==xr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=a,e.glGen=xr,e.tex=ju(),!e.tex)))return!1;a.bindTexture(a.TEXTURE_2D,e.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t)}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return xa++,!0}function Fp(e,t){if(!Ae.size)return t();br=Z.width,wr=Z.height,yn=de;const r=Io(e),n=[],i=s;for(const o of Ae.values())o.kind===1&&o.wid===te&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],c=l*F,f=Ae.get(i[c+20]-Xc);if(!f||f.kind!==1||f.wid!==te||f.clip.style.display==="none")continue;const u=Math.max(0,i[c],i[c+16]),d=Math.max(0,i[c+1],i[c+17]),m=Math.min(br/de,i[c]+i[c+2],i[c+18]),_=Math.min(wr/de,i[c+1]+i[c+3],i[c+19]);if(!(m<=u||_<=d))for(const[h,x]of r.tidAt){if(x[0]<=l||r.kind[x[0]]!==5&&r.kind[x[0]]!==6)continue;const y=Lm(r,h,e,de,null);if(!y||m<=y[0]||u>=y[2]||_<=y[1]||d>=y[3])continue;const p=f.videoRect,b=!!f.inPicture;f.sampled=!0,f.videoRect=[u,d,m-u,_-d],f.inPicture=f.videoValid=rg(f),b!==f.inPicture&&(Mt=$r=-1,f.inPicture||xa++),Ft&&!et&&(b!==f.inPicture||f.inPicture&&f.videoDirty)&&(At.push(f.videoRect),p&&tr&&At.push(p)),f.videoDirty=f.doc.hidden,f.inPicture&&n.push(l);break}}for(const o of Ae.values())if(!(o.wid!==te||!o.videoRect||o.sampled)){if(o.inPicture&&(Mt=$r=-1,xa++),o.inPicture&&Ft&&!et){const[l,c,f,u]=o.videoRect;At.push(o.videoRect),tr&&At.push([l+Qa/de,c+Ja/de,f,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=i[o*F+5]=4;try{return t()}finally{for(const o of n)i[o*F+5]=9,r.f32===i&&(r.kind[o]=9)}}let Pp=0,ng=0,Wi=null;function cu(){return Wi||(Wi=De.createElement("div"),Wi.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",De.body.insertBefore(Wi,De.body.firstChild),Z.style.zIndex="1"),Wi}const ag=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),ig=`<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};Object.defineProperty(window,'mbuiHost',{configurable:true,get:function(){return window.invarHost},set:function(v){window.invarHost=v}});addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>`,fu=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},Cp=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of Ae.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,fu(t),g.requestFrame())};window.addEventListener("message",Cp);const Hc=e=>`${g.siteName||"mbui"}-preview-${e}`,og=e=>e.startsWith(Hc("")),uu=(e,t)=>{e.said.push(JSON.stringify(t)),g.requestFrame()},Vc=(e,t)=>{e.bridged!==!1&&uu(e,{said:JSON.stringify(t)})},lg=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},sg=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),cg=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),uu(e,{gone:t.id})):t.type==="socket"?Vc(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?Vc(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?Vc(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&Vc(e,{p:"sendBinary",sid:t.sid,b64:lg(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),uu(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},Ki=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},Yc=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:Hc("nav"),action:t,path:r},e.origin)},Up=e=>{if(!(typeof e.data?.type!="string"||!og(e.data.type)))for(const t of Ae.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(Hc("").length);if(r==="ready"&&!t.port){const{port1:n,port2:i}=new MessageChannel;t.port=n,n.onmessage=o=>cg(t,o.data),e.source.postMessage({type:Hc("port"),streams:!0},t.origin,[i])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},g.requestFrame())}};window.addEventListener("message",Up);let _a=null,dn=[];const fg=e=>e.kind===3&&e.seen&&e.touch!=="through",Np=()=>{const e=[...Ae.values()].filter(r=>(r.wid||0)===te&&fg(r));Z.style.pointerEvents=e.length?"none":"",e.length&&!_a&&(_a=De.createElement("div"),_a.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",De.body.insertBefore(_a,cu()),Ds(_a));const t=e.flatMap(r=>r.covers);for(;dn.length>t.length;)dn.pop().remove();t.forEach(([r,n,i,o],l)=>{dn[l]||(dn[l]=De.createElement("div"),dn[l].style.cssText="position:fixed;z-index:2;touch-action:none",De.body.appendChild(dn[l]),Ds(dn[l])),Object.assign(dn[l].style,{left:r+"px",top:n+"px",width:i-r+"px",height:o-n+"px"})})},jc=e=>{(e===0||fi(e))&&Le(e,Np)};g.viewSiteNext=e=>{const t=Ae.get(e);return t&&t.said&&t.said.length?t.said.shift():""},g.viewSiteBody=(e,t)=>{const r=Ae.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},g.viewSiteHead=(e,t,r,n)=>{const i=Ae.get(e);!i||i.kind!==3||Ki(i,{id:t,head:{status:r,headers:JSON.parse(n)}})},g.viewSiteChunk=(e,t,r)=>{const n=Ae.get(e);if(!n||n.kind!==3)return;const i=new Uint8Array(r);Ki(n,{id:t,chunk:i},[i.buffer])},g.viewSiteEnd=(e,t,r)=>{const n=Ae.get(e);!n||n.kind!==3||Ki(n,r?{id:t,error:r}:{id:t,end:!0})},g.viewSiteState=e=>{const t=Ae.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},g.viewSiteLoad=(e,t)=>{const r=Ae.get(e);r&&r.kind===3&&Yc(r,"go",t)},g.viewTell=(e,t,r)=>{const n=Ae.get(e);if(n&&t===5){n.clip.style.zIndex=String(++Pp);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",jc(n.wid||0);else if(t===4){const i=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<i.length;o+=4)n.covers.push(i.slice(o,o+4));jc(n.wid||0)}else if(t===7){const[i,o,l,c,f]=JSON.parse(r);if(o==="open")Ki(n,{type:"socket-open",sid:i,protocol:l});else if(o==="text")Ki(n,{type:"socket-message",sid:i,text:l});else if(o==="binary"){const u=sg(l);Ki(n,{type:"socket-message",sid:i,binary:u},[u.buffer])}else o==="close"&&Ki(n,{type:"socket-close",sid:i,code:l,reason:c,failed:f})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),fu(n))};const Hi=(e,t,r)=>{t.ready||!Ae.has(e)||(t.ready=!0,Fe(vd,e,r))};g.viewOpen=(e,t)=>{if(e!==1&&e!==2&&!(e===3&&g.siteFrame))return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const c=t.indexOf(`
`),f=t.slice(c+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(f)?null:JSON.parse(f)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(m=>m==="media_ask"||m==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,c),!d||/[\r\u0000]/.test(t))return 0}const n=++ng,i=c=>(De||document).createElement(c),o=i("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1?"#000":"#fff");const l={kind:e,clip:o,wid:te,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(ag(l),e===1){const c=i("video");c.playsInline=!0;for(const m of["loadeddata","seeked","emptied","error","resize"])c.addEventListener(m,()=>Wc(l));c.style.cssText="position:absolute;object-fit:fill",c.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=c.duration*1e3,l.info[3]=c.videoWidth,l.info[4]=c.videoHeight,Or(n)}),c.addEventListener("loadeddata",()=>{l.info[6]=1,Hi(n,l,1),Or(n)}),c.addEventListener("error",()=>{l.state<0||(l.state=c.error?.code===4||c.error?.code===3?-4:-1,Hi(n,l,-1),Or(n))});for(const m of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])c.addEventListener(m,()=>Or(n));c.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const m=l.pendingSeek;l.pendingSeek=null;const _=Math.max(0,m.ms/1e3);m.near&&typeof c.fastSeek=="function"?c.fastSeek(_):c.currentTime=_}Or(n)});let f=!1;const u=(m,_)=>{if(l.frameRequest=null,V||!Ae.has(n)){f=!1;return}const h=_?_.presentedFrames:c.getVideoPlaybackQuality?.().totalVideoFrames??c.currentTime;h!==l.frameStamp&&(l.frameStamp=h,Wc(l)),Or(n),!V&&!c.paused&&!c.ended&&Ae.has(n)?d():f=!1},d=()=>{if(V){f=!1;return}c.videoWidth&&c.requestVideoFrameCallback?l.frameRequest=c.requestVideoFrameCallback(u):requestAnimationFrame(u)};c.addEventListener("playing",()=>{!V&&!f&&(f=!0,d())}),l.el=c,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=m=>{const _={id:++l.nextRead,offset:m,length:4194304};l.reads.push(_),l.waiting.set(_.id,_),l.ready||Fe(vd,n,0),g.requestFrame()},l.ask(0)}else if(e===3){const c=i("iframe");c.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const f=new URL(g.siteFrame,location.href);l.origin=f.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},f.searchParams.set("n",l.nonce),f.searchParams.set("path",t),c.src=f.href,c.addEventListener("load",()=>{l.state=1,l.info[6]=1,Hi(n,l,1),Or(n)}),c.addEventListener("error",()=>{l.state=-1,Hi(n,l,-1),Or(n)}),l.el=c}else{const c=i("iframe");c.setAttribute("sandbox","allow-scripts"),c.style.cssText="position:absolute;border:0;background:#fff",c.addEventListener("load",()=>{l.state=1,l.info[6]=1,Hi(n,l,1),l.there=!0,fu(l),Or(n)}),c.addEventListener("error",()=>{l.state=-1,Hi(n,l,-1),Or(n)}),l.said=[],l.scripts=[],l.there=!1,c.srcdoc=ig+t,l.info[5]=new TextEncoder().encode(t).length,l.el=c}return o.appendChild(l.el),o.style.zIndex=String(++Pp),l.layer=cu(),l.doc=De,l.layer.appendChild(o),Ae.set(n,l),n},g.viewPlace=(e,t,r,n,i,o,l,c,f,u,d=0,m=0,_=0,h=0)=>{const x=Ae.get(e);if(!x)return;const y=cu();if(x.layer!==y){const R=x.wid||0;if(x.kind===1&&bs(x),x.wid=te,x.layer=y,x.doc!==De)if(x.doc=De,x.kind===3){x.port&&(x.port.close(),x.port=null);try{const M=new URL(x.el.src,location.href);M.searchParams.set("path",x.at&&x.at.path||"/"),x.el.src=M.href}catch{}}else x.kind===2&&(x.there=!1);y.appendChild(x.clip),R!==te&&jc(R)}x.kind===1&&!u&&x.inPicture&&Wc(x),Object.assign(x.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,c-o)+"px",height:Math.max(0,f-l)+"px",display:u?"block":"none"});const p=Math.max(0,Math.min(n,i)/2),b=1.5/(de||1),A=R=>{const M=Math.min(Math.abs(R),p);if(!(M>0))return 0;const k=R<0?0:Math.min(Math.max((p-M)/(.25*M),0),1),L=2+.8284271247461903*k,S=Math.min(M*(1+.25*k),p),P=(Math.SQRT2*S*(1-2**(-1/L))*.995-b)/(Math.SQRT2-1);return Math.max(0,Math.min(P,M*(1-1.5*Math.sqrt(b/M))))},w=[d,m,_,h].map(A),v=w.some(R=>R>0),T=x.scale||1;if(Object.assign(x.el.style,{left:t-o+"px",top:r-l+"px",width:n/T+"px",height:i/T+"px",borderRadius:v?w.map(R=>R/T+"px").join(" "):"",overflow:v?"hidden":""}),x.kind===3&&(x.el.style.transform=T===1?"":`scale(${T})`,x.seen=u&&c>o&&f>l?[o,l,c,f]:null,x.placed=[t,r,n,i,o,l,c,f,u,d,m,_,h],Np()),u&&g.log&&g.env("INVAR_DRAW_LOG")==="1"){const R=de||1,M=x.el.getBoundingClientRect(),k=x.clip.getBoundingClientRect(),L=Z||(De||document).querySelector("canvas"),S=L?L.getBoundingClientRect():{left:0,top:0},P=X=>X.toFixed(4),$=(vi.getComputedStyle?vi:window).getComputedStyle(x.el),W=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(X=>parseFloat($[X])||0);g.log(`VIEWAT ${e} ${P((M.left-S.left)*R)} ${P((M.top-S.top)*R)} ${P(M.width*R)} ${P(M.height*R)} ${P((k.left-S.left)*R)} ${P((k.top-S.top)*R)} ${P((k.right-S.left)*R)} ${P((k.bottom-S.top)*R)} ${P(Math.max(...W)*R)} ${W.map(X=>P(X*R)).join(" ")}`)}},g.viewClose=e=>{const t=Ae.get(e);t&&(Ae.delete(e),t.still=null,t.grab=void 0,t.kind===1&&(t.frameRequest!=null&&t.el.cancelVideoFrameCallback?.(t.frameRequest),bs(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),jc(t.wid||0))},g.viewControl=(e,t,r)=>{const n=Ae.get(e);if(n&&n.kind===3){t===5?Yc(n,"back"):t===6?Yc(n,"forward"):t===7?Yc(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&g.viewPlace(e,...n.placed));return}if(!n||n.kind!==1)return;const i=(o,l)=>{const c=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(c):n.el.currentTime=c};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,i(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,i(r,o))}else if(t===4)n.el.playbackRate=r;else if(t===10)n.el.volume=Math.max(0,Math.min(1,r));else if(t===21||t===22){const o=t===21?Ip(n):null;n.still=o&&o.length?o:null,n.grab=n.still?"2":"-1",Fe(bd,e,n.still?1:-1),Ei.delete(bd+":"+e)}else t===23&&(n.grab=void 0,n.still=null)},g.viewText=(e,t)=>{const r=Ae.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},g.viewStill=e=>{const t=Ae.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return Ip(t)};function Ip(e){if(!e||!e.el||typeof document>"u")return new Uint8Array(0);const t=e.el,r=(t.tagName||"").toUpperCase();if(r!=="VIDEO"&&r!=="CANVAS")return new Uint8Array(0);if(r==="VIDEO"&&typeof t.readyState=="number"&&t.readyState<2)return new Uint8Array(0);const n=r==="VIDEO"?t.videoWidth|0:t.width|0,i=r==="VIDEO"?t.videoHeight|0:t.height|0;if(n<=0||i<=0)return new Uint8Array(0);try{const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)return new Uint8Array(0);l.drawImage(t,0,0,n,i);const c=o.toDataURL("image/png"),f=c.indexOf(",");if(f<0)return new Uint8Array(0);const u=atob(c.slice(f+1)),d=new Uint8Array(u.length);for(let m=0;m<u.length;m++)d[m]=u.charCodeAt(m);return d}catch{return new Uint8Array(0)}}g.viewInfo=(e,t)=>{const r=Ae.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,i=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=i+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const du=new Float64Array(10);function Or(e){const t=Ae.get(e);if(!t)return;const r=g.viewInfo(e,du);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,i)=>n===du[i])||(t.stoodState=r,t.stoodSaid=Array.from(du),Fe(p1,e,0))}g.viewReadNext=(e,t)=>{const r=Ae.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},g.viewReadAnswer=(e,t,r,n,i)=>{const o=Ae.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!i||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Hi(e,o,-1),Or(e);return}const c=new Uint8Array(r);if(o.parts.push(c),o.have+=c.length,l.got=(l.got||0)+c.length,o.info[5]=o.have,Or(e),n>=0&&(o.total=n),!i){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const We=new Map;let mu=0;function ug(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),i=r.getUint32(12,!0);return n<=0||i<=0||n>16384||i>16384||n*i*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:i,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*i*4)}}function Bp(e,t,r,n,i,o,l,c){const f=t*r,u=f*2;for(let d=l;d<c;d++){const m=d*r,_=(d+1)*r,h=Math.floor(m/o),x=Math.floor((_-1)/o),y=d*i*4;for(let p=0;p<i;p++){const b=p*t,A=(p+1)*t,w=Math.floor(b/i),v=Math.floor((A-1)/i),T=w===v?t:(w+1)*i-b,R=w===v?0:A-v*i;let M=0,k=0,L=0,S=0;for(let q=h;q<=x;q++){const U=q*o>m?q*o:m,Y=((q+1)*o<_?(q+1)*o:_)-U,H=q*t*4,re=H+w*4;let pe=e[re]*T,se=e[re+1]*T,ce=e[re+2]*T,ke=e[re+3]*T;if(w+1<v){let E=0,D=0,K=0,z=0;for(let oe=w+1;oe<v;oe++){const le=H+oe*4;E+=e[le],D+=e[le+1],K+=e[le+2],z+=e[le+3]}pe+=E*i,se+=D*i,ce+=K*i,ke+=z*i}if(v>w){const E=H+v*4;pe+=e[E]*R,se+=e[E+1]*R,ce+=e[E+2]*R,ke+=e[E+3]*R}M+=pe*Y,k+=se*Y,L+=ce*Y,S+=ke*Y}let P=Math.floor((S*2+f)/u);P>255&&(P=255);let $=Math.floor((M*2+f)/u),W=Math.floor((k*2+f)/u),X=Math.floor((L*2+f)/u);$>P&&($=P),W>P&&(W=P),X>P&&(X=P);const N=y+p*4;n[N]=$,n[N+1]=W,n[N+2]=X,n[N+3]=P}}}function Ox(e,t,r,n,i){const o=new Uint8Array(n*i*4);if(n<=t&&i<=r)return Bp(e,t,r,o,n,i,0,i),o;const l=t/n,c=r/i;for(let f=0;f<i;f++){const u=(f+.5)*c-.5,d=u<0?0:u>=r?r-1:Math.floor(u),m=d+1<r?d+1:r-1,_=u<0||u>=r-1?0:u-d,h=1-_,x=d*t*4,y=m*t*4,p=f*n*4;for(let b=0;b<n;b++){const A=(b+.5)*l-.5,w=A<0?0:A>=t?t-1:Math.floor(A),v=w+1<t?w+1:t-1,T=A<0||A>=t-1?0:A-w,R=1-T,M=x+w*4,k=x+v*4,L=y+w*4,S=y+v*4,P=R*h,$=T*h,W=R*_,X=T*_;let N=Math.round(e[M+3]*P+e[k+3]*$+e[L+3]*W+e[S+3]*X);N<0?N=0:N>255&&(N=255);const q=p+b*4;for(let U=0;U<3;U++){let B=Math.round(e[M+U]*P+e[k+U]*$+e[L+U]*W+e[S+U]*X);B<0?B=0:B>N&&(B=N),o[q+U]=B}o[q+3]=N}}return o}async function pu(e,t,r,n,i,o){const l=new Uint8Array(n*i*4),c=262144,f=Math.max(1,Math.ceil(r/i)),u=Math.max(1,t*f);if(u<=c){const x=Math.max(1,Math.min(i,Math.floor(c/u)));for(let y=0;y<i;y+=x){if(await new Promise(p=>setTimeout(p,0)),!o())return null;Bp(e,t,r,l,n,i,y,Math.min(i,y+x))}return l}const d=t*r,m=d*2,_=Math.max(1,Math.floor(c/Math.max(1,t))),h=new Float64Array(n*4);for(let x=0;x<i;x++){const y=x*r,p=(x+1)*r,b=Math.floor(y/i),A=Math.floor((p-1)/i);h.fill(0);for(let v=b;v<=A;v+=_){if(await new Promise(R=>setTimeout(R,0)),!o())return null;const T=Math.min(A,v+_-1);for(let R=v;R<=T;R++){const M=R*i>y?R*i:y,L=((R+1)*i<p?(R+1)*i:p)-M,S=R*t*4;for(let P=0;P<n;P++){const $=P*t,W=(P+1)*t,X=Math.floor($/n),N=Math.floor((W-1)/n),q=X===N?t:(X+1)*n-$,U=X===N?0:W-N*n,B=S+X*4;let Y=e[B]*q,H=e[B+1]*q,re=e[B+2]*q,pe=e[B+3]*q;if(X+1<N){let ce=0,ke=0,E=0,D=0;for(let K=X+1;K<N;K++){const z=S+K*4;ce+=e[z],ke+=e[z+1],E+=e[z+2],D+=e[z+3]}Y+=ce*n,H+=ke*n,re+=E*n,pe+=D*n}if(N>X){const ce=S+N*4;Y+=e[ce]*U,H+=e[ce+1]*U,re+=e[ce+2]*U,pe+=e[ce+3]*U}const se=P*4;h[se]+=Y*L,h[se+1]+=H*L,h[se+2]+=re*L,h[se+3]+=pe*L}}}const w=x*n*4;for(let v=0;v<n;v++){const T=v*4;let R=Math.floor((h[T+3]*2+d)/m);R>255&&(R=255);let M=Math.floor((h[T]*2+d)/m),k=Math.floor((h[T+1]*2+d)/m),L=Math.floor((h[T+2]*2+d)/m);M>R&&(M=R),k>R&&(k=R),L>R&&(L=R);const S=w+v*4;l[S]=M,l[S+1]=k,l[S+2]=L,l[S+3]=R}}return l}function $c(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function ga(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function ws(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const dg=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function mg(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return dg.some(r=>r.test(t))}async function pg(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const i=t>0?Math.min(t,300):300;return[i,i]}async function Op(e,t){const r=await mg(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,i=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((h,x)=>{o.onload=h,o.onerror=()=>x(new Error("image did not load")),o.src=i}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,c=o.naturalHeight||o.height||0;if(!(l>0&&c>0)){if(!r)throw new Error("image has no size");[l,c]=await pg(n,t)}const f=t>0?Math.min(1,t/Math.max(l,c)):1,u=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(c*f)),m=document.createElement("canvas");return m.width=u,m.height=d,m.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(m),ow:Math.round(l),oh:Math.round(c),blob:n}}finally{URL.revokeObjectURL(i)}}async function Qc(e,t,r){const n=We.get(e),i=ArrayBuffer.isView(t);if(i){const o=ug(t);if(o!==null){const l=n.gen=(n.gen||0)+1,c=()=>We.get(e)===n&&n.gen===l;if(await Promise.resolve(),!c())return;if(!o.ok){n.state=-1,Fe(Ke,e,-1),g.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(ne==="pending"&&(await g.ready,!c()||V))return;if(ne==="none"){n.state=-1,Fe(Ke,e,-1),g.requestFrame();return}if(ne==="webgpu"){if(!nt()){n.state=0,n.lostRecoverable=!0;return}const y=Pe.device.limits&&Pe.device.limits.maxTextureDimension2D||4096,p=r>0?Math.min(r,y):y;let b=o.w,A=o.h,w=o.pixels;if(Math.max(b,A)>p){const R=p/Math.max(b,A);if(b=Math.max(1,Math.min(p,Math.round(o.w*R))),A=Math.max(1,Math.min(p,Math.round(o.h*R))),w=await pu(o.pixels,o.w,o.h,b,A,c),w===null||!c())return;if(!nt()){n.state=0,n.lostRecoverable=!0;return}}const v=w!==o.pixels;if(v){const R=Ku(n,w.byteLength);if(R==="fallback")return;if(R==="fail"){n.state=-1,Fe(Ke,e,-1),g.requestFrame();return}}const T=Uh(b,A,w);if(T?Object.assign(n,{state:1,tex:null,wgpuTex:T.tex,wgpuView:T.view,w:b,h:A,ow:o.w,oh:o.h,mips:T.mips,cpuPixels:w,cpuPixelsOwned:v,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(v&&(Dt=Math.max(0,Dt-w.byteLength)),n.state=-1),!c())return;Fe(Ke,e,n.state),g.requestFrame();return}let f=Gr();if(!f||f.isContextLost&&f.isContextLost()){n.state=-1,n.lostRecoverable=!0,Fe(Ke,e,-1),g.requestFrame();return}const u=$c(f),d=r>0?Math.min(r,u):u;let m=o.w,_=o.h,h=o.pixels;if(Math.max(m,_)>d){const y=d/Math.max(m,_);if(m=Math.max(1,Math.min(d,Math.round(o.w*y))),_=Math.max(1,Math.min(d,Math.round(o.h*y))),h=await pu(o.pixels,o.w,o.h,m,_,c),h===null||!c())return;if(f=Gr(),!f||f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}ga(f);const x=f.createTexture();if(x){if(f.bindTexture(f.TEXTURE_2D,x),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,m,_,0,f.RGBA,f.UNSIGNED_BYTE,h),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(x),n.state=0,n.lostRecoverable=!0;return}ws(f)?(f.deleteTexture(x),n.state=-1):Object.assign(n,{state:1,tex:x,w:m,h:_,ow:o.w,oh:o.h,mips:Xl(m,_),bytes:t,blob:null,maxPx:r,lostRecoverable:!1})}else{if(f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!c())return;const u=Gr();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!c())return;Fe(Ke,e,n.state),g.requestFrame();return}}try{const o=i?new Blob([t]):t;let l,c,f,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:c,oh:f,blob:u}=await Op(o,r));else{let _=null;try{_=await createImageBitmap(o)}catch{_=null}if(_){l=_,c=l.width,f=l.height;const h=Math.max(c,f),x=h<=4096&&r>0&&h<=r*2?1:r>0?Math.min(1,r/h):1;if(x<1){const y=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(c*x)),resizeHeight:Math.max(1,Math.round(f*x)),resizeQuality:"high"});l.close(),l=y}}else({bmp:l,ow:c,oh:f,blob:u}=await Op(o,r))}if(!We.has(e)||ne==="pending"&&(await g.ready,!We.has(e)||V))return l.close();if(ne==="none"){l.close(),n.state=-1,Fe(Ke,e,-1),g.requestFrame();return}if(ne==="webgpu"){if(!nt()){l.close(),n.state=0,n.lostRecoverable=!0;return}const _=l.width*l.height*4;n.blob=u,n.maxPx=r;const h=Ku(n,_);if(h==="fallback"){l.close();return}if(h==="fail"){l.close(),n.state=-1,Fe(Ke,e,-1),g.requestFrame();return}const x=_x(l),y=x?mx(l):null;l.close(),!x||!y?(Dt=Math.max(0,Dt-_),x&&x.tex&&Ls(x.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:x.tex,wgpuView:x.view,w:x.w,h:x.h,ow:c,oh:f,mips:x.mips,cpuPixels:y,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Fe(Ke,e,n.state),g.requestFrame();return}const d=Gr(),m=d.createTexture();d.bindTexture(d.TEXTURE_2D,m),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:m,w:l.width,h:l.height,ow:c,oh:f,mips:Xl(l.width,l.height),blob:u,maxPx:r}),l.close()}catch{if(!We.has(e))return;n.state=-1}Fe(Ke,e,n.state),g.requestFrame()}g.imageLoad=(e,t)=>{const r=++mu;return We.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>Qc(r,n,t)).catch(()=>{const n=We.get(r);!n||n.state!==0||(n.state=-1,Fe(Ke,r,-1),g.requestFrame())}),r},g.imageLoadBytes=(e,t)=>{const r=++mu;return We.set(r,{state:0}),Qc(r,e,t),r},g.imageInfo=(e,t)=>{const r=We.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},g.imagePixels=(e,t)=>{const r=We.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const c=r.w*r.h*4;if(r.cpuPixels.length<c)return 0;for(let f=0;f<c;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const n=Gr();if(!n)return 0;const i=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const c=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,c);for(let f=0;f<c.length;f++)t[f]=c[f]}return n.bindFramebuffer(n.FRAMEBUFFER,i),n.deleteFramebuffer(o),l?1:0},g.imageFree=e=>{const t=We.get(e);if(t&&(t.wgpuTex&&(Ls(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Dt=Math.max(0,Dt-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Gr();r&&r.deleteTexture(t.tex)}We.delete(e),Ei.delete(Ke+":"+e),Zi(e)};const hu=4096,Jo=new Map;let hg=0;g.pdfProvider=null;function zp(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),c=We.get(l.id);if(c&&c.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Gr(),n=nt()?Pe.device.limits&&Pe.device.limits.maxTextureDimension2D||hu:r?$c(r):hu,i=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(i,n,hu));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const c=We.get(t.id);if(!c||c.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){c.state=-1,Fe(Ke,t.id,-1),g.requestFrame();return}if(ne==="pending"){await g.ready;const h=We.get(t.id);if(!h||h!==c||h.gen!==t.gen||e.closed||V)return}if(ne==="none"){c.state=-1,Fe(Ke,t.id,-1),g.requestFrame();return}if(ne==="webgpu"){if(!nt()){c.state=0,c.lostRecoverable=!0;return}const h=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),x=Ku(c,h.byteLength);if(x==="fallback")return;if(x==="fail"){c.state=-1,Fe(Ke,t.id,-1),g.requestFrame();return}const y=Uh(l.w,l.h,h);if(!y){Dt=Math.max(0,Dt-h.byteLength),c.state=-1,Fe(Ke,t.id,-1),g.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),b=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(c,{state:1,tex:null,wgpuTex:y.tex,wgpuView:y.view,w:l.w,h:l.h,ow:p,oh:b,mips:y.mips,cpuPixels:h,cpuPixelsOwned:!0,lostRecoverable:!1}),Fe(Ke,t.id,1),g.requestFrame();return}const f=Gr();if(!f||f.isContextLost&&f.isContextLost()){c.state=0,c.lostRecoverable=!0;return}ga(f);const u=f.createTexture();if(!u){if(f.isContextLost&&f.isContextLost()){c.state=0,c.lostRecoverable=!0;return}c.state=-1,Fe(Ke,t.id,-1),g.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,u),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(u),c.state=0,c.lostRecoverable=!0;return}if(ws(f)){f.deleteTexture(u),c.state=-1,Fe(Ke,t.id,-1),g.requestFrame();return}const m=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),_=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(c,{state:1,tex:u,w:l.w,h:l.h,ow:m,oh:_,mips:Xl(l.w,l.h),lostRecoverable:!1}),Fe(Ke,t.id,1),g.requestFrame()},()=>{const l=We.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Fe(Ke,t.id,-1),g.requestFrame())}).finally(()=>{e.active=!1,zp(e)})}function _u(e,t){const r=Jo.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Fe(Ke,e,-1),g.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),zp(r)}g.pdfOpen=e=>{const t=g.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++hg,n=typeof AbortController=="function"?new AbortController:null,i={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return Jo.set(r,i),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(i.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){i.state=-1,i.pages=-1,Fe(js,r,-1),g.requestFrame();return}i.handle=o.handle!==void 0?o.handle:r,i.pages=o.pages,i.sizes=o.sizes,i.state=1,Fe(js,r,1),g.requestFrame()},()=>{i.closed||(i.state=-1,i.pages=-1,Fe(js,r,-1),g.requestFrame())}),r},g.pdfPages=e=>{const t=Jo.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},g.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=Jo.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},g.pdfPageLoad=(e,t,r)=>{const n=++mu,i={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return We.set(n,i),_u(n,i),n},g.pdfClose=e=>{const t=Jo.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const i=We.get(n.id);i&&i.gen===n.gen&&(i.state=-1,Fe(Ke,n.id,-1))}if(Jo.delete(e),Ei.delete(js+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const zr=4194304,_g=5e3,gg=2e3,xg=.95,vg=60,bg=.04,wg=500,yg=200,Eg=10,Tg=180,Ct=new Map;let Rg=0,xa=0,gu=!1;const Gp=typeof VideoDecoder>"u"?Promise.resolve():VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0}).then(e=>{gu=!!e.supported},()=>{});g.h264Here=()=>gu?1:0;const mn=e=>String(e),qp=3;function Cn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),g.requestFrame()}}function Ag(e,t,r){const n=r-t/1e3;let i=r-e.lastArrivalMs>=yg;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>wg&&(e.samples=[],e.lows=[],e.holdMs=0,i=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,c={time:r,offset:n,late:0};for(e.samples.push(c);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(c);e.samples[0].time<r-_g;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;c.late=n-f;const u=[];for(let m=e.samples.length-1;m>=0&&e.samples[m].time>=r-gg;m--)u.push(e.samples[m].late);u.sort((m,_)=>m-_);const d=Math.min(vg,u[Math.floor(xg*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*bg),e.lastArrivalMs=r,{base:f,immediate:i}}function xu(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function Mg(e,t){let r=0;for(;r<e.paced.length&&xu(e,e.paced[r],t);)r++;return r}function Xp(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function kg(e,t,r,n,i){return e<=2?"idle":e>Eg||i>Tg?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function Wp(e,t,r=0){let n=Mg(e,t);const i=kg(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(i==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),i!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=Xp(o,t);Cn(e,l>0?`d ${mn(o.ts)} ${l}`:`d ${mn(o.ts)}`)}while(i==="overrun"&&n>2);n<=2&&(e.backlogSince=null),i==="catchUp"&&(e.lastCatchUp=t)}}function Kp(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=Xp(t,r);Cn(e,n>0?`f ${mn(t.ts)} ${t.w} ${t.h} ${n}`:`f ${mn(t.ts)} ${t.w} ${t.h}`)}function Hp(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>Sg(e)))}function Sg(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();Wp(e,t,1);let r=!1;e.paced.length&&xu(e,e.paced[0],t)&&(Kp(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&Hp(e)}function Dg(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),Wp(e,r),n&&e.paced.length&&xu(e,e.paced[0],r)&&Kp(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Hp(e)}function Lg(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function vu(e){const t=e.decodedSinceStart>0;if(ys(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=qp){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}Cn(e,"b")}function Vp(e){if(ys(e),!e.config||e.closed||!gu||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const i=n.timestamp;for(;e.inside.length&&e.inside[0]<=i;)e.inside.shift();const o=e.arrivals.get(i);o&&e.arrivals.delete(i);for(const c of e.arrivals.keys())if(c<i)e.arrivals.delete(c);else break;const l=performance.now();Dg(e,{ts:i,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-i/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),vu(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=qp&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function ys(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&Cn(e,"d "+mn(t)),e.inside=[],Lg(e),e.needKey=!0}g.streamOpen=()=>{const e=++Rg;return Ct.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},g.streamH264=(e,t,r,n)=>{const i=Ct.get(e);if(!i)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let c="";for(let d=0;d<o.length;d++)c+=l(o[d]);const f=o.length>=4&&o[0]===1?`${r}x${n}:${c}`:null,u=f!==i.configKey;i.configKey=f,i.config=f?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(i.failStreak=0,i.configBad=!1),!i.config||i.configBad?ys(i):Vp(i)},g.streamFrame=(e,t,r,n)=>{const i=Ct.get(e);if(!i)return;if(i.decoder&&i.decoder.state==="closed"&&vu(i),!i.decoder&&(!r||!i.config||i.configBad||!Vp(i))||i.needKey&&!r)return Cn(i,"d "+mn(n));i.needKey=!1;const o=performance.now(),l=Ag(i,n,o);i.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{i.inside.push(n),i.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{i.inside=i.inside.filter(f=>f!==n),i.arrivals.delete(n),Cn(i,"d "+mn(n)),vu(i);return}i.inside.length>=2&&Cn(i,"d "+mn(i.inside.shift()))},g.streamFlush=(e,t)=>{const r=Ct.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||ys(r))},g.streamJpeg=(e,t,r)=>{const n=Ct.get(e);if(!n)return;const i=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(i).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),Cn(n,`f ${mn(r)} ${o.width} ${o.height}`)},()=>Cn(n,"d "+mn(r))))},g.streamNext=e=>{const t=Ct.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function Zo(e){if(!e.shown)return;if(ne==="webgpu"){nt()&&Nh(e);return}const t=Gr();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown))}g.streamShow=(e,t)=>{const r=Ct.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const i=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==i&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=i.frame,r.shownGen=(r.shownGen||0)+1,xa++,Zo(r)},g.streamClose=e=>{const t=Ct.get(e);if(t){ys(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(Ls(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Gr();r&&r.deleteTexture(t.tex)}Ct.delete(e),xa++,Zi(zr+e)}};const Fg=new Intl.Segmenter(void 0,{granularity:"grapheme"}),va=document.createElement("canvas").getContext("2d"),bu=16384,Pg=512,Yp=64,mr=new Map,ii=new Map,Es=new Map;let Xt=0,Jc=0;const wu=new Map,jp=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Vi=[];let yu=0,Ge=null;const ba=document.createElement("canvas"),el=ba.getContext("2d",{willReadFrequently:!0});ba.width=ba.height=0;let Zc="",Ts="";const Eu=e=>{e!==Zc&&(va.font=e,Zc=e)},wa=new Set,Tu=e=>{const t=e>>8&31;return t?wa.has(t)?t:0:e&2?wa.has(3)?3:0:e&4?0:e&16&&wa.has(2)?2:wa.has(1)?1:0},tl=(e,t,r)=>{const n=r&2?Jh:r&4?Qh:$h,i=Tu(r),o=i&&r&64&&Cg(i)?`"mbface${i}n", `:"";return`${r&1?"italic ":""}${t} ${e}px ${i?`${o}"mbface${i}", ${n}`:n}`},oi=new Map,Un=new Map,Cg=e=>{const t=Un.get(e);if(t!==void 0)return t;Un.set(e,!1);const r=pr.get(e)||0,n=Yi.get(e)||0,i=rl.get(e),o=[...oi.get(e)||[]];let l=!1;const c=o.map(f=>{const u=af(e,f.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=new FontFace(`mbface${e}n`,f.src,u);return d.load().then(()=>{nf(e,f,!0,d,r,n)&&(As(e),l=!0)},()=>{})});for(const[f,,u]of i||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const m=new FontFace(`mbface${e}n`,f,d);c.push(m.load().then(()=>{(pr.get(e)||0)===r&&rl.get(e)===i&&(Ms.get(e).push(m),document.fonts.add(m),l=!0)},()=>{}))}return Promise.all(c).then(()=>{(pr.get(e)||0)===r&&(l?(Un.set(e,!0),As(e),pn(),g.requestFrame()):Un.get(e)===!1&&(Un.set(e,!0),pn(),g.requestFrame()))},()=>{}),!1},Ug=(e,t,r)=>{oi.has(e)||oi.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,settled:!1,settle:null};return oi.get(e).push(n),n};let ef=!1,tf=!1;const Ru=7,pn=()=>{Zc=Ts="",mr.clear(),ii.clear(),Es.clear(),Xt=0,Jc++,Ge=null,yu++,tf=!1,ef=!0},Ng=e=>{if(e>=Ru&&e<32){Zc=Ts="",mr.clear(),ii.clear(),Es.delete(e),Xt=0,Jc++,Ge=null;return}pn()},Ig=65536;function Bg(){mo||!ef&&Vi.length<=Ig||((!ef||tf)&&pn(),wu.clear(),Vi.length=0,ef=!1)}const pr=new Map,Yi=new Map,Au=new Map,Rs=new Set,Og=e=>{const t=(pr.get(e)||0)+1;return pr.set(e,t),t},$p=e=>{const t=(Yi.get(e)||0)+1;return Yi.set(e,t),t},rf=e=>{if(e<Ru)return 0;const t=(Au.get(e)||0)+1;return Au.set(e,t),t},As=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of oi.get(e)||[])t(r.reg),t(r.narrow);for(const r of Ms.get(e)||[])t(r)},nf=(e,t,r,n,i,o)=>{if((pr.get(e)||0)!==i)return!1;const l=r?t.narrow:t.reg,c=r?t.narrowLigGen:t.regLigGen;return l&&c>=o?!1:(l&&document.fonts.delete(l),r?(t.narrow=n,t.narrowLigGen=o):(t.reg=n,t.regLigGen=o),document.fonts.add(n),!0)},af=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),Rs.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},Mu=(e,t,r)=>{const n=pr.get(e)||0,i=Yi.get(e)||0;let o;try{o=new FontFace(`mbface${e}`,t,af(e,r))}catch(u){return(pr.get(e)||0)===n&&Ia("invar:face",{face:e,weight:r,ok:!1,error:u}),Promise.resolve(!1)}let l;const c=new Promise(u=>{l=u}),f=Ug(e,t,r);return f.settle=(u,d)=>{f.settled||(f.settled=!0,(pr.get(e)||0)===n?(Ia("invar:face",u?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:d}),l(!!u)):l(!1))},o.load().then(()=>{if((pr.get(e)||0)!==n){f.settle(!1);return}if((Yi.get(e)||0)===i){if(!nf(e,f,!1,o,n,i)){f.settle(!1);return}As(e),wa.add(e),rf(e),pn(),g.requestFrame(),f.settle(!0)}},u=>{if((pr.get(e)||0)!==n){f.settle(!1);return}(Yi.get(e)||0)===i&&f.settle(!1,u)}),c},ku=e=>e>0&&e<32&&typeof FontFace=="function";g.faceAdd=(e,t,r)=>ku(e)?(Mu(e,`url(${JSON.stringify(t)})`,r),!0):!1,g.faceAddBytes=(e,t,r)=>ku(e)?(Mu(e,t,r),!0):!1,g.faceAddAsync=(e,t,r)=>ku(e)?Mu(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),g.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(Rs.has(e)===r)return;r?Rs.add(e):Rs.delete(e);const n=oi.get(e);if(!n||!n.length||typeof FontFace!="function")return;const i=pr.get(e)||0,o=$p(e),l=Un.has(e),c=[...n],f=[],u=[],d=()=>(pr.get(e)||0)===i&&(Yi.get(e)||0)===o;for(const m of c){const _=!m.settled;let h;try{h=new FontFace(`mbface${e}`,m.src,af(e,m.weight))}catch(x){_&&m.settle&&d()&&m.settle(!1,x);continue}_?h.load().then(()=>{d()&&nf(e,m,!1,h,i,o)&&(wa.add(e),As(e),rf(e),pn(),g.requestFrame(),!m.settled&&m.settle&&m.settle(!0))},x=>{d()&&!m.settled&&m.settle&&m.settle(!1,x)}):u.push(h.load().then(()=>{f.push({entry:m,narrow:!1,ff:h})},()=>{}))}if(l)for(const m of c){const _=af(e,m.weight);_.featureSettings=_.featureSettings?`${_.featureSettings}, "pwid" 1`:'"pwid" 1';let h;try{h=new FontFace(`mbface${e}n`,m.src,_)}catch{continue}u.push(h.load().then(()=>{f.push({entry:m,narrow:!0,ff:h})},()=>{}))}u.length&&Promise.all(u).then(()=>{if(!d())return;let m=0;for(const{entry:_,narrow:h,ff:x}of f)nf(e,_,h,x,i,o)&&m++;m&&(wa.add(e),As(e),l&&Un.get(e)===!1&&Un.set(e,!0),rf(e),pn(),g.requestFrame())})},g.setHostAutospace=()=>{},g.localFontInfo=()=>"";const zg="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",Gg=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],qg={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},Xg=(e,t)=>{const r=[];for(const n of e){for(const i of qg[t])r.push(`local(${JSON.stringify(`${n} ${i}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${i}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},rl=new Map,Ms=new Map,Qp=e=>{rl.delete(e);for(const t of Ms.get(e)||[])document.fonts.delete(t);Ms.delete(e)};g.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,i=Array.isArray(r)&&r.length?r.map(String):Gg;Qp(e);const o=[];for(let u=100;u<=900;u+=100){const d=Math.min(900,Math.max(100,u+n));o.push([Xg(i,d),u,{weight:String(u),unicodeRange:zg}])}rl.set(e,o);const l=[];Ms.set(e,l);const c=Un.has(e),f=(u,[d,,m],_)=>{const h=new FontFace(u,d,{...m,..._});return h.load().then(()=>rl.get(e)!==o?!1:(document.fonts.add(h),l.push(h),!0),()=>!1)};return Promise.all([...o.map(u=>f(`mbface${e}`,u,{})),...c?o.map(u=>f(`mbface${e}n`,u,{featureSettings:'"pwid" 1'})):[]]).then(u=>{rl.get(e)!==o||!u.some(d=>d)||(wa.add(e),pn(),g.requestFrame())}),!0},g.faceClear=e=>{Og(e),$p(e),rf(e);const t=oi.get(e);if(Rs.delete(e),oi.delete(e),t)for(const r of t)!r.settled&&r.settle&&r.settle(!1);if(Qp(e),Un.delete(e),!!wa.delete(e)){for(const r of[...document.fonts]){const n=r.family.replace(/"/g,"");(n===`mbface${e}`||n===`mbface${e}n`)&&document.fonts.delete(r)}Ng(e)}},g.fontMetrics=(e,t,r,n)=>{const i=tl(e,t,r);let o=ii.get(i);if(o===void 0){Eu(i);const l=va.measureText("H"),c=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(c)&&c>0?c:-1],ii.size>256&&ii.clear(),ii.set(i,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const Wg=new Float64Array(6);g.fontCapHeight=(e,t,r)=>{const n=tl(e,t,r);let i=ii.get(n);return i===void 0&&(g.fontMetrics(e,t,r,Wg),i=ii.get(n),i===void 0)?-1:i[3]};const Jp=(e,t,r)=>{const n=Tu(r),i=n>=Ru&&Au.get(n)||0,o=i?e+""+t+""+r+""+i:e+""+t+""+r;let l=wu.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},wu.set(o,l)),l},nl=(e,t,r,n,i)=>{let o=e.ascii[t];return o<0&&(o=Vi.length,Vi.push({c:jp[t],size:r,weight:n,style:i}),e.ascii[t]=o),o},ji=(e,t,r,n,i)=>{let o=e.other.get(t);return o===void 0&&(o=Vi.length,Vi.push({c:t,size:r,weight:n,style:i}),e.other.set(t,o)),o},Kg=(e,t,r,n)=>{const i=Jp(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return nl(i,o,t,r,n)}return ji(i,e,t,r,n)};g.textKey=Kg;const Zp=e=>{let t=mr.get(e);if(t!==void 0)return mr.size>64&&(mr.delete(e),mr.set(e,t)),t;if(mr.size>=Pg){const r=mr.keys().next().value,n=mr.get(r);mr.delete(r),Xt-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},mr.set(e,t),t},al=e=>{if(Xt<bu)return;for(const[r,n]of mr)if(n!==e&&(mr.delete(r),Xt-=n.count,Xt<bu))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Xt-=t,Xt<bu)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Xt-=e.count,e.count=0)},$i=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=va.measureText(jp[t]).width,al(e),e.asciiAdv[t]=r,e.count++,Xt++),r},il=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return $i(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=va.measureText(t).width,al(e),e.charAdv.set(t,r),e.count++,Xt++),r},Hg=(e,t,r,n)=>{const i=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=i.get(o);return l===void 0&&(l=va.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,al(e),i.set(o,l),e.count++,Xt++),l},Su=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let i=n.get(t);return i===void 0&&(i=va.measureText(t).width,al(e),n.set(t,i),e.count++,Xt++),i},Du=e=>e.length===1&&e>="0"&&e<="9",eh=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=$i(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},th=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},Vg=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,rh=e=>e===32||e===9||e===10||e===12288,Yg=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let hn=256,of=new Uint16Array(hn),hr=new Float64Array(hn),Ut=new Float64Array(hn),lf=new Float64Array(hn);const Lu=e=>{if(!(e<=hn)){for(;hn<e;)hn<<=1;of=new Uint16Array(hn),hr=new Float64Array(hn),Ut=new Float64Array(hn),lf=new Float64Array(hn)}},nh=(e,t,r,n,i)=>{Lu(r);for(let d=0;d<r;d++){const m=t.charCodeAt(d);of[d]=m,hr[d]=$i(e,m)}const o=n?t.split("").join("\u200C"):t,l=va.measureText(o).width;let c=hr[0];Ut[0]=0;for(let d=1;d<r;d++){const m=Hg(e,of[d-1],of[d],n);c+=m-hr[d-1],Ut[d]=c-hr[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-c)>f){Ut[0]=0;for(let d=1;d<r-1;d++){const m=n?o.slice(0,d*2+1):t.slice(0,d+1);Ut[d]=Su(e,m,n)-hr[d]}Ut[r-1]=l-hr[r-1]}const u=i?new Float64Array(r):lf;for(let d=0;d<r;d++){const _=(d+1<r?Ut[d+1]:l)-Ut[d];u[d]=_>0?_:0}return u},jg=(e,t,r,n,i)=>{Lu(r);for(let f=0;f<r;f++){const u=t.charCodeAt(f);hr[f]=u<128?$i(e,u):il(e,t[f])}const o=n?t.split("").join("\u200C"):t;Ut[0]=0;let l=hr[0];for(let f=1;f<r;f++){const u=n?o.slice(0,f*2+1):t.slice(0,f+1);l=Su(e,u,n),Ut[f]=l-hr[f]}const c=i?new Float64Array(r):lf;for(let f=0;f<r;f++){const d=(f+1<r?Ut[f+1]:l)-Ut[f];c[f]=d>0?d:0}return c};g.glyphInkBBox=(e,t,r,n,i)=>{if(!i||i.length<7)return-1;if(!e.length)return 0;const o=Math.floor(i.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),c=g.shape(e,t,r,n,l);if(c<0||c>o)return-1;for(let f=0;f<c;f++){const u=f*4,d=f*7,m=l[u],_=l[u+1];i[d]=m,i[d+1]=_,i[d+2]=l[u+2];const h=e.slice(m,m+_);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(h)){i.fill(0,d+3,d+7);continue}const x=va.measureText(h);if(![x.actualBoundingBoxLeft,x.actualBoundingBoxRight,x.actualBoundingBoxAscent,x.actualBoundingBoxDescent].every(Number.isFinite))return-1;i[d+3]=-x.actualBoundingBoxLeft,i[d+4]=-x.actualBoundingBoxAscent,i[d+5]=x.actualBoundingBoxRight,i[d+6]=x.actualBoundingBoxDescent}return c},g.shape=(e,t,r,n,i)=>{const o=e.length;if(o===0)return 0;const l=tl(t,r,n);Eu(l);const c=Zp(l),f=Jp(t,r,n),u=i.length/4,d=(n&8)!==0,m=(n&32)!==0,_=m?eh(c):0;let h=!0;for(let w=0;w<o;w++)if(!Vg(e.charCodeAt(w))){h=!1;break}if(h){const w=d?c.wordAdvNoLig:c.wordAdv;let v=0,T=0;for(;T<o&&v<u;){const R=e.charCodeAt(T);if(rh(R)){let q=0,U=-1;R!==10&&(q=R<128?$i(c,R):il(c,e[T]),R!==32&&R!==9&&(U=ji(f,e[T],t,r,n)));const B=v*4;i[B]=T,i[B+1]=1,i[B+2]=q,i[B+3]=U,v++,T++;continue}const M=T;let k=R>=33&&R<=126,L=R>=13312&&R<=40959,S=T+1;for(;S<o;){const q=e.charCodeAt(S);if(rh(q))break;const U=q>=13312&&q<=40959;if(L&&U)break;(q<33||q>126)&&(k=!1),L=U,S++}const P=S-M;if(P===1){let q=R<128?$i(c,R):il(c,e[M]);q<0&&(q=0),m&&R>=48&&R<=57&&(q=_);const U=R<128?nl(f,R,t,r,n):ji(f,e[M],t,r,n),B=v*4;i[B]=M,i[B+1]=1,i[B+2]=q,i[B+3]=U,v++,T=S;continue}const $=e.slice(M,S),W=P<=Yp;let X=W?w.get($):void 0;X===void 0&&(X=k?nh(c,$,P,d,W):jg(c,$,P,d,W),W&&(al(c),w.set($,X),c.count++,Xt++));const N=Math.min(P,u-v);for(let q=0;q<N;q++){const U=e.charCodeAt(M+q);let B=X[q];m&&U>=48&&U<=57&&(B=_);const Y=U<128?nl(f,U,t,r,n):ji(f,e[M+q],t,r,n),H=v*4;i[H]=M+q,i[H+1]=1,i[H+2]=B,i[H+3]=Y,v++}T=S}return v}const x=[...Fg.segment(e)],y=w=>/^\s+$/.test(w),p=d?c.wordAdvNoLig:c.wordAdv;let b=0,A=0;for(;A<x.length&&b<u;){const w=x[A],v=w.segment;if(y(v)){let X=0,N=-1;v!==`
`&&(X=il(c,v),v!==" "&&v!=="	"&&(N=v.length===1&&v.charCodeAt(0)<128?nl(f,v.charCodeAt(0),t,r,n):ji(f,v,t,r,n)));const q=b*4;i[q]=w.index,i[q+1]=v.length,i[q+2]=X,i[q+3]=N,b++,A++;continue}const T=A;let R=v.length===1&&v.charCodeAt(0)>=33&&v.charCodeAt(0)<=126,M=th(v),k=A+1;for(;k<x.length;){const X=x[k].segment;if(y(X))break;const N=th(X);if(M&&N)break;(X.length!==1||X.charCodeAt(0)<33||X.charCodeAt(0)>126)&&(R=!1),M=N,k++}const L=k-T;if(L===1){let X=il(c,v);X<0&&(X=0),m&&Du(v)&&(X=_);const N=v.length===1&&v.charCodeAt(0)<128?nl(f,v.charCodeAt(0),t,r,n):ji(f,v,t,r,n),q=b*4;i[q]=w.index,i[q+1]=v.length,i[q+2]=X,i[q+3]=N,b++,A=k;continue}const S=e.slice(x[T].index,x[k-1].index+x[k-1].segment.length),P=L<=Yp;let $=P?p.get(S):void 0;if($===void 0){if(R)$=nh(c,S,L,d,P);else{Lu(L);for(let U=0;U<L;U++)hr[U]=il(c,x[T+U].segment);Ut[0]=0;let X=hr[0],N=x[T].segment;for(let U=1;U<L;U++)N=d?N+"\u200C"+x[T+U].segment:e.slice(x[T].index,x[T+U].index+x[T+U].segment.length),X=Su(c,N,d),Ut[U]=X-hr[U];const q=P?new Float64Array(L):lf;for(let U=0;U<L;U++){const Y=(U+1<L?Ut[U+1]:X)-Ut[U];q[U]=Y>0?Y:0}$=q}P&&(al(c),p.set(S,$),c.count++,Xt++)}const W=Math.min(L,u-b);for(let X=0;X<W;X++){const N=x[T+X],q=N.segment;let U=$[X];m&&Du(q)&&(U=_);const B=q.length===1&&q.charCodeAt(0)<128?nl(f,q.charCodeAt(0),t,r,n):ji(f,q,t,r,n),Y=b*4;i[Y]=N.index,i[Y+1]=q.length,i[Y+2]=U,i[Y+3]=B,b++}A=k}return b},g.atlasGeneration=()=>(tf=!0,yu),g.atlasSize=e=>e?0:4096;const $g=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function Qg(e,t){Ge=null;const r=de,n=t>>>26&7;if(e.bgen!==Jc){const w=tl(e.size,e.weight,e.style);Eu(w);const v=va.measureText(e.c);if(e.bl=v.actualBoundingBoxLeft,e.br=v.actualBoundingBoxRight,e.ba=v.actualBoundingBoxAscent,e.bd=v.actualBoundingBoxDescent,e.style&32&&Du(e.c)){const T=Zp(w);e.tabShift=(eh(T)-$i(T,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=Jc}const i=e.tabShift*r+(n<4?$g(n):0),o=2,l=Math.floor(-e.bl*r+i)-o,c=Math.ceil(e.br*r+i)+o,f=Math.ceil(e.ba*r),u=Math.ceil(e.bd*r),d=c-l,m=f+u+2*o;if(e.w=0,d<=2*o||m<=2*o||d>512+2*(o-1)||m>512+2*(o-1))return;(d>ba.width||m>ba.height)&&(ba.width=Math.max(ba.width,Math.ceil(d/64)*64),ba.height=Math.max(ba.height,Math.ceil(m/64)*64),Ts="",el.fillStyle="#000",el.textBaseline="alphabetic"),el.clearRect(0,0,d,m);const _=tl(e.size*r,e.weight,e.style);_!==Ts&&(el.font=_,Ts=_),el.fillText(e.c,-l+i,o+f);const h=el.getImageData(0,0,d,m);let x=0,y=Yg(e.c),p=0,b=0;if(!y&&(p=Tu(e.style),p>0)){const w=Es.get(p)||0,v=e.c.charCodeAt(0);b=v>=48&&v<=57||v>=65&&v<=90||v>=97&&v<=122?1:v>=33&&v<=126?0:2,(w&4||!(w&(b||1)))&&(y=!0)}if(y){const w=h.data;for(let v=0;v<w.length;v+=4)if(w[v+3]>64&&(w[v]>32||w[v+1]>32||w[v+2]>32)){x=1;break}if(p>0){const v=Es.get(p)||0;Es.set(p,v|b|(x?4:0))}}const A=Jg(h);!A||A.img.width>512||A.img.height>512||(Ge={key:t,img:A.img,pw:A.img.width,ph:A.img.height,color:x},e.w=A.img.width/r,e.h=A.img.height/r,e.ox=(l+A.dx)/r,e.oy=(A.dy-f-o)/r,e.color=x)}function Jg(e){const t=e.width,r=e.height,n=e.data;let i=r,o=-1,l=t,c=-1;for(let h=0;h<r;h++){const x=h*t*4+3;let y=0;for(;y<t&&n[x+y*4]===0;)y++;if(y===t)continue;let p=t-1;for(;n[x+p*4]===0;)p--;i===r&&(i=h),o=h,y<l&&(l=y),p>c&&(c=p)}if(o<0)return null;const f=c-l+1,u=o-i+1,d=f+2,m=u+2;if(d===t&&m===r&&l===1&&i===1)return{img:e,dx:0,dy:0};const _=new ImageData(d,m);if(f<=64&&u>2&&n.byteOffset%4===0){const h=new Uint32Array(n.buffer,n.byteOffset,t*r),x=new Uint32Array(_.data.buffer,_.data.byteOffset,d*m);for(let y=0;y<u;y++){let p=(y+i)*t+l,b=(y+1)*d+1;for(let A=0;A<f;A++)x[b++]=h[p++]}}else for(let h=0;h<u;h++){const x=((h+i)*t+l)*4;_.data.set(n.subarray(x,x+f*4),((h+1)*d+1)*4)}return{img:_,dx:l-1,dy:i-1}}g.glyph=(e,t)=>{const r=e>=0?Vi[e&67108863]:void 0;if(!r){for(let n=0;n<8;n++)t[n]=0;return}Qg(r,e),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0};const ah=(e,t,r,n,i,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t),o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let c=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,Ge.pw,Ge.ph,1,e.RGBA,e.UNSIGNED_BYTE,i)}catch{c=!1}finally{o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}return c},Fu=[],Pu=()=>{yu++,tf=!1;const e=Fu[te]||(Fu[te]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,g.requestFrame())},ih=()=>{const e=Fu[te];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},oh=500;let lh=-1/0;const Zg=()=>Nu().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:Vt)),sh=()=>{Pu(),g.requestFrame()},Cu=()=>{if(!Zg())return;const e=performance.now();if(e-lh<oh){em();return}lh=e;let t=!1;for(const[r,n]of Nu()){if(!r||r.isContextLost()||(n?n.atlasTex:Vt))continue;const i=ac(r,Yt);i&&(n?n.atlasTex=i:Vt=i,t=!0)}t&&sh()};g.glyphPut=(e,t,r)=>{if(!Ge||Ge.key!==e)return!1;Cu();const n=Math.floor(r/4096);if(n<0||n>=Yt||t+Ge.pw>4096||r-n*4096+Ge.ph>4096)return Ge=null,!1;if(ne==="webgpu"){const u=nt()?gx(t,r,Ge.img):!1,d=Ge.pw,m=Ge.ph;if(Ge=null,!u)return Pu(),!1;const _=kt[n];return _[0]=Math.min(4096,Math.max(_[0],t+d)),_[1]=Math.min(4096,Math.max(_[1],r-n*4096+m)),!0}const i=!!Ge.color;let o=ah(a,Vt,t,r,Ge.img,i);if(jn)for(let u=0;u<at;u++){const d=ae[u];u!==te&&d&&!d.closed&&d.gl&&(ah(d.gl,d.atlasTex,t,r,Ge.img,i)||(o=!1))}const l=Ge.pw,c=Ge.ph;if(Ge=null,!o)return Pu(),!1;const f=kt[n];return f[0]=Math.min(4096,Math.max(f[0],t+l)),f[1]=Math.min(4096,Math.max(f[1],r-n*4096+c)),!0},g.glyphPicture=(e,t)=>{if(!Ge||Ge.key!==e)return!1;const r=Ge.pw*Ge.ph;if(t.length<r*4)return!1;const n=Ge.img.data;for(let i=0;i<r*4;i+=4){const o=n[i+3];Ge.color?(t[i]=Math.round(n[i]*o/255),t[i+1]=Math.round(n[i+1]*o/255),t[i+2]=Math.round(n[i+2]*o/255)):t[i]=t[i+1]=t[i+2]=o,t[i+3]=o}return!0};let Uu=null,ch=null,ol=null;g.atlasPut=(e,t,r,n,i)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=Yt||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(i.length<l)return!1;if(!ol||l>ol.length){let _=ol?ol.length:1024;for(;_<l;)_*=2;_>16777216&&(_=16777216),Uu=new ArrayBuffer(_*4),ch=new Uint8Array(Uu),ol=new Uint32Array(Uu)}for(let m=0;m<l;m++)ol[m]=(i[m]&255)*16843009>>>0;const c=ch.subarray(0,l*4);if(ne==="webgpu"){if(!nt()||!xx(e,t,r,n,c))return!1;const m=kt[o];return m[0]=Math.min(4096,Math.max(m[0],e+r)),m[1]=Math.min(4096,Math.max(m[1],t-o*4096+n)),!0}Cu();const f=(m,_)=>{if(!_||m.isContextLost()===!0)return!1;m.bindTexture(m.TEXTURE_2D_ARRAY,_);try{m.texSubImage3D(m.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,m.RGBA,m.UNSIGNED_BYTE,c)}catch{return!1}return!0};let u=f(a,Vt);if(jn)for(let m=0;m<at;m++){const _=ae[m];m!==te&&_&&!_.closed&&_.gl&&!f(_.gl,_.atlasTex)&&(u=!1)}if(!u)return!1;const d=kt[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const Nu=()=>{const e=[[a,null]];if(jn)for(let t=0;t<at;t++){const r=ae[t];t!==te&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};g.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),kf)},g.atlasPagesNow=e=>e?1:Yt,g.atlasPages=(e,t)=>{if(e)return t===1;if(t===Yt)return!0;if(t<1||t>g.atlasPagesMost(!1))return!1;if(ne==="webgpu"){if(!nt()||!vx(t))return!1;for(Yt=t,kt.length=Math.min(kt.length,t);kt.length<t;)kt.push([0,0]);return!0}const r=Math.min(t,Yt),n=[];let i=!0;for(const[l,c]of Nu()){if(!l||l.isContextLost())continue;const f=c?c.atlasTex:Vt,u=ac(l,t);if(!u){i=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),m=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,m),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let _=0;_<r;_++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,_),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,_,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(m)}if(n.push([l,c,u,f]),l.getError()!==l.NO_ERROR){i=!1;break}}if(!i){for(const[l,,c]of n)l.deleteTexture(c);return!1}let o=!1;for(const[l,c,f,u]of n)c?c.atlasTex=f:Vt=f,u?l.deleteTexture(u):o=!0;for(Yt=t,kt.length=Math.min(kt.length,t);kt.length<t;)kt.push([0,0]);return o&&sh(),!0},window.__mbref={};let ya=null,_n=null,gn=null;const fh=e=>"#"+(e&16777215).toString(16).padStart(6,"0");g.refBegin=(e,t,r,n)=>{ya=document.createElement("canvas"),ya.width=Math.round(e*r),ya.height=Math.round(t*r),_n=ya.getContext("2d"),_n.fillStyle=fh(n),_n.fillRect(0,0,ya.width,ya.height),_n.scale(r,r)},g.refText=(e,t,r,n,i,o,l,c)=>{for(let u=0;u<5;u++)c[u]=0;if(!_n)return;_n.font=tl(t,r,n),_n.fillStyle=fh(l),_n.textBaseline="alphabetic",_n.fillText(e,i,o);const f=_n.measureText(e);c[0]=f.width,c[1]=-f.actualBoundingBoxLeft,c[2]=-f.actualBoundingBoxAscent,c[3]=f.actualBoundingBoxRight,c[4]=f.actualBoundingBoxDescent},g.refEnd=e=>ya?(window.__mbref[e]=ya.toDataURL("image/png"),ya=_n=null,!0):!1,g.refFrame=e=>(gn=e,!0);let Qi=!1,Nn=!1,Ea=!1,ll=0,sf=0,cf=20,In=null,sl=null;function ex(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,i=r.slice(n,t);if(!i)return 0;try{const o=vi.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(sl||(sl=De.createElement("canvas")?.getContext?.("2d")||null),sl&&typeof sl.measureText=="function"){sl.font=l;let c=i;if(i.includes("	")){c="";for(const f of i)c+=f==="	"?" ".repeat(8-c.length%8):f}return Math.round(sl.measureText(c).width)}}catch{}return e.scrollLeft||0}let li="";function uh(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const ff=()=>ks===4&&or?or:$e,cl=e=>e!=null&&(e===$e||or!=null&&e===or);g.setIme=(e,t,r,n,i,o,l,c)=>{Qi=e;const f=ff(),u=f===$e?or:$e;if(e&&Nn&&De.activeElement===f?In=[t,r,i]:(In=null,ll=t,sf=r,cf=i,f===$e&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${i}px`),u&&(u.value&&(u.value=""),De.activeElement===u&&(Ss=!0,u.blur(),Ss=!1)),e&&!Nn){const d=f.value!==o||f.selectionStart!==l||f.selectionEnd!==c;f.value!==o&&(f.value=o),(f.selectionStart!==l||f.selectionEnd!==c)&&f.setSelectionRange(l,c),d&&typeof f.scrollWidth=="number"&&(l===0&&c===0?(f.scrollTop=0,f.scrollLeft=0):l===o.length&&c===o.length&&(f.scrollTop=f.scrollHeight,f.scrollLeft=f.scrollWidth)),li=o}e||(Nn=!1,Ea=!1,In=null,$e&&$e.style&&($e.style.width=""),or&&or.value&&(or.value="",f===or&&(li="")),cl(De.activeElement)&&De.activeElement.blur()),e&&De.activeElement!==f&&f.focus({preventScroll:!0})};const dh=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let ks=0,Ss=!1;g.imeAction=e=>{const t=dh[e]?e:0;if(t===ks)return;const r=ff();ks=t;const n=ff(),i=dh[t];for(const o of["inputmode","enterkeyhint","autocorrect"])i[o]?n.setAttribute(o,i[o]):n.removeAttribute(o);r!==n&&(Nn=!1,Ea=!1,In=null,r&&r.style&&(r.style.width=""),r.value="",li=""),De.activeElement===r&&(Nn=!1,Ea=!1,In=null,r&&r.style&&(r.style.width=""),Ss=!0,r.blur(),Ss=!1)};function tx(e,t,r){const n=Math.min(e.length,t.length);let i=t.length-r;if(i>e.length||!e.endsWith(t.slice(r)))for(i=0;i<n&&e[e.length-1-i]===t[t.length-1-i];)i++;let o=0;for(;o<n-i&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,i>0&&(t.charCodeAt(t.length-i)&64512)===56320&&i--,[o,e.length-i,t.slice(o,t.length-i)]}function uf(e){if(!Yn){const t=Z.getBoundingClientRect();Dl=t.left,Ll=t.top,Yn=!0}return[e.clientX-Dl,e.clientY-Ll]}let Iu=-1;function Ta(e,t,r,n){const[i,o]=uf(t);Iu=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;try{we.pointer(e,i,o,r)}finally{Iu=-1}}const mh=()=>{const e=vi.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Ds=null;function ph(e=window,t=0){const r=(E,D,K,z)=>E.addEventListener(D,oe=>Le(t,()=>K(oe)),z),n=()=>!!we&&!V&&ne!=="pending"&&ne!=="none"&&(bi||!qs()||mt),i=(E,D,K,z)=>E.addEventListener(D,oe=>Le(t,()=>{n()&&K(oe)}),z),o=i,l=(E,D)=>D?typeof E=="boolean"?{capture:E,signal:D}:E?{...E,signal:D}:{signal:D}:E,c=E=>E.pointerType==="touch",f=E=>(E.shiftKey?1:0)|(E.ctrlKey?2:0)|(E.altKey?4:0)|(E.metaKey?8:0),u=(E,D=!1)=>{_l=E,bi&&we&&(D||E!==Ef)&&we.key(0,E)},d=(E,D)=>{const K=z=>z.button===2?2:z.button===1?3:0;i(E,"pointerdown",z=>{z.preventDefault(),u(f(z));const oe=E===Z?Z:_a||E,le=z.pointerId|0;if(jr.set(le,{isTouch:c(z),el:oe}),oe&&typeof oe.setPointerCapture=="function")try{oe.setPointerCapture(z.pointerId)}catch{}c(z)?(Ta(10,z,z.pointerId),mh()&&cd()):(z.button===0||z.button===1||z.button===2)&&Ta(0,z,K(z)),Qi&&ff().focus({preventScroll:!0})},l(void 0,D)),i(E,"pointermove",z=>{if(c(z)){const oe=typeof z.getCoalescedEvents=="function"?z.getCoalescedEvents():null;if(oe&&oe.length>0)for(let le=0;le<oe.length;le++)Ta(le+1<oe.length?14:11,oe[le],z.pointerId,z.timeStamp);else Ta(11,z,z.pointerId)}else Ta(1,z,0)},l(void 0,D)),i(E,"pointerup",z=>{jr.delete(z.pointerId|0),c(z)?(Ta(12,z,z.pointerId),mh()&&cd()):(z.button===0||z.button===1||z.button===2)&&Ta(2,z,K(z))},l(void 0,D)),i(E,"touchend",z=>{Qi&&z.cancelable&&z.preventDefault()},l({passive:!1},D)),i(E,"pointercancel",z=>(jr.delete(z.pointerId|0),c(z)?Ta(13,z,z.pointerId):Ta(3,z,0)),l(void 0,D)),i(E,"pointerleave",z=>{const oe=z.relatedTarget,le=oe===Z||oe!=null&&(oe===_a||dn.includes(oe));z.pointerType==="mouse"&&!le&&we.pointer(7,-1,-1,0)},l(void 0,D)),r(E,"contextmenu",z=>z.preventDefault(),l(void 0,D)),r(E,"auxclick",z=>{z.button===1&&z.preventDefault()},l(void 0,D)),i(E,"wheel",z=>{const oe=z.deltaMode===1?16:z.deltaMode===2?Tt:1,[le,_e]=uf(z),ut=(z.shiftKey?1:0)|(z.ctrlKey?18:0)|(z.altKey?4:0)|(z.metaKey?8:0);Te&&(Te.wheelUntil=performance.now()+Xa),g.wheelKept=!0,we.wheel(le,_e,z.deltaX*oe,z.deltaY*oe,(z.deltaMode===1?4:0)|ut<<4),(!z.ctrlKey||g.wheelKept)&&z.preventDefault()},l({passive:!1},D))};Ds=d;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},_={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},h=E=>/^Key[A-Z]$/.test(E)?E.slice(3).toLowerCase():/^Digit[0-9]$/.test(E)?E.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[E]||"",x=new Set(["r","w","t","n","l","q","v"]),y=new Set(["Shift","Control","Alt","Meta","OS"]),p=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),b=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),A=new Map;Ju.set(t,A);const w=new Map,v=E=>{y.has(E.key)&&u(f(E),!0)};i(e,"keydown",E=>{if((E.key==="Meta"||E.key==="OS")&&di()===8){for(const D of A.values())D.meta=!0;for(const D of w.values())D.meta=!0}else if(!p.has(E.key)&&!b.has(E.code)){const D=E.code||E.key;D&&(A.set(D,{meta:!!E.metaKey}),Qu=Qu+1&2147483647)}v(E)},!0),i(e,"keyup",v,!0);const T=E=>ge?.(h1,0,E?1:0),R=(E,D,K)=>{D&&E&&w.set(E.code||E.key,{code:D,meta:!!E.metaKey}),we.key(D,K)},M=(E,D)=>{we.key(E,D),ge?.(Ys,E,D)},k=()=>{if(A.clear(),T(!1),w.size){const E=[...w.values()];w.clear();for(const D of E)ge?.(Ys,D.code,0)}u(0,!0)};i(e,"keyup",E=>{if(E.key==="Meta"||E.key==="OS"){if(di()===8)for(const[z,oe]of A)oe.meta&&A.delete(z)}else{const z=E.code||E.key;z&&A.delete(z)}if(E.code==="Space"&&T(!1),E.isComposing||E.keyCode===229)return;if(E.key==="Meta"||E.key==="OS"){if(di()===8){const z=f(E),oe=[];for(const[le,_e]of w)_e.meta&&(w.delete(le),oe.push(_e.code));for(const le of oe)ge?.(Ys,le,z)}return}const D=E.code||E.key;E.key==="ContextMenu"&&(cl(E.target)||!E.target?.isContentEditable&&!["INPUT","TEXTAREA","SELECT"].includes(E.target?.tagName))&&E.preventDefault();const K=w.get(D);K&&(w.delete(D),ge?.(Ys,K.code,f(E)))},!0),r(e,"contextmenu",E=>{!E.target?.isContentEditable&&!["INPUT","TEXTAREA","SELECT"].includes(E.target?.tagName)&&E.preventDefault()}),r(e,"blur",k);let L=0,S=!1,P=NaN,$=NaN,W=null;const X=E=>{const D=E.dataTransfer&&E.dataTransfer.types;return D?typeof D.contains=="function"&&!Array.isArray(D)?D.contains("Files"):Array.from(D).includes("Files"):!1},N=E=>{E.wid=t,g.post("invar.drop",JSON.stringify(E),null)},q=E=>{S=!0;const[D,K]=uf(E);if(D===P&&K===$)return;P=D,$=K;const z=JSON.stringify({type:"over",x:D,y:K,wid:t});if(W&&Bt.length>0&&Bt[Bt.length-1]===W){W[1]=z,W[3]=Vs("invar.drop")+Vs(z);return}const oe=Bt.length;g.post("invar.drop",z,null),W=Bt.length===oe+1?Bt[oe]:null},U=E=>{const D=S;L=0,S=!1,P=NaN,$=NaN,W=null,D&&E&&N({type:"left"})};r(e,"dragenter",E=>{X(E)&&(E.preventDefault(),L++,q(E))}),r(e,"dragover",E=>{if(X(E)){if(E.preventDefault(),E.dataTransfer)try{E.dataTransfer.dropEffect="copy"}catch{}q(E)}}),r(e,"dragleave",E=>{S&&(L=Math.max(0,L-1),L===0&&U(!0))}),r(e,"drop",E=>{if(!X(E)){U(!0);return}E.preventDefault(),U(!1);const[D,K]=uf(E),z=g.dropFiles(E.dataTransfer);z>0?N({type:"drop",x:D,y:K,pick:z,paths:[]}):N({type:"left"})}),r(e,"blur",()=>U(!0)),r(e,"pagehide",()=>{A.clear(),Ju.delete(t)}),r(De,"visibilitychange",()=>{De.hidden&&k()});const B=E=>di()===8?E.metaKey:E.ctrlKey,Y=(E,D)=>B(E)&&(x.has(D)&&!(D==="l"&&E.shiftKey)||!E.altKey&&!(E.ctrlKey&&E.metaKey)&&["+","=","-","0"].includes(D)),H=E=>{if(di()!==8||!E.ctrlKey||E.metaKey)return 0;const D=/^[a-z]$/i.test(E.key)?E.key.toLowerCase():/^Key[A-Z]$/.test(E.code)?E.code.slice(3).toLowerCase():E.key;return E.altKey?{b:20,f:21}[D]||0:E.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(D)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[D]||0},re=[$e,or].filter(Boolean);for(const E of re)r(E,"contextmenu",D=>D.preventDefault()),o(E,"keydown",D=>{if(D.isComposing||D.keyCode===229)return;const K=f(D);if(ui&&_[D.key]){R(D,_[D.key],K),D.preventDefault();return}if(ui&&(D.metaKey||D.ctrlKey||D.altKey)&&!m[D.key]){if(D.getModifierState?.("AltGraph")&&!D.metaKey)return;const _e=D.key.length===1&&D.key.charCodeAt(0)>=32&&D.key.charCodeAt(0)<127?D.key.toLowerCase():h(D.code);_e&&!Y(D,_e)&&(R(D,1e3+_e.charCodeAt(0),K),D.preventDefault());return}if(!ui&&di()===8&&D.ctrlKey&&!D.altKey&&!D.metaKey&&!D.shiftKey&&D.key.toLowerCase()==="o"){R(D,7,1),we.key(3,0),D.preventDefault();return}const z=!ui&&H(D);if(z){R(D,z,D.shiftKey?1:0),D.preventDefault();return}if((D.metaKey||D.ctrlKey)&&!m[D.key]){const le=D.key.toLowerCase(),_e=B(D)?{a:12,c:13,x:14}[le]:void 0;_e?(R(D,_e,K),D.preventDefault()):le.length===1&&!Y(D,le)&&(R(D,1e3+le.charCodeAt(0),K),D.preventDefault());return}if(!ui&&D.key==="F10"&&K===1){R(D,51,K),D.preventDefault();return}const oe=m[D.key];oe&&(R(D,oe,K),D.preventDefault())});i(e,"keydown",E=>{const D=E===hf;if(D&&(hf=null),E.defaultPrevented&&!D||cl(E.target)||Qi||E.isComposing||E.keyCode===229||E.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(E.target?.tagName)||!ui&&E.altKey&&!E.shiftKey&&!E.ctrlKey&&!E.metaKey&&E.key==="ArrowLeft"&&Th(E))return;const K=f(E);if(!ui&&E.key==="F10"&&K===1){R(E,51,K),E.preventDefault();return}const z=m[E.key];if(z){R(E,z,K),E.preventDefault();return}const oe=E.key.length===1?E.key.toLowerCase():"";if(!oe||Y(E,oe))return;E.code==="Space"&&!E.repeat&&T(!0);const le=B(E)?{a:12,c:13,x:14}[oe]:void 0;R(E,le??1e3+oe.charCodeAt(0),K),E.preventDefault()}),i(e,"mouseup",E=>{E.button===3&&Th(E)});for(const E of re)o(E,"input",D=>{if(D.isComposing||Nn)return;const K=li,z=E.value;li=z;const[oe,le,_e]=tx(K,z,E.selectionStart);if(oe===le&&_e===`
`){M(7,0);return}le>oe&&we.text(3,"",oe,le),(le>oe||_e)&&we.text(0,_e,0,0)});for(const E of re)r(E,"blur",()=>{!Ss&&Qi&&gf()>0&&!cl(De.activeElement)&&(we.text(7,"",0,0),g.requestFrame())});const pe=E=>{const D=[...E.clipboardData?.files||[]];if(D.length)Zu={files:D,text:E.clipboardData.getData("text/plain")||""},M(1118,di());else{const K=E.clipboardData?.getData("text/plain")||"";if(K&&cl(E.target))we.text(0,K,0,0);else if(K)return}E.preventDefault()};for(const E of re)o(E,"paste",pe);i(e,"paste",E=>{cl(E.target)||pe(E)});for(const E of re)o(E,"compositionstart",()=>{if(Nn=!0,Ea=!1,In=null,E===$e){const D=ex(E),K=Math.max(E.scrollWidth||0,D)+1024;E.style.left=`${ll-D}px`,E.style.width=`${K}px`,E.scrollLeft=0}}),o(E,"compositionupdate",D=>{const K=D.data||"";K&&(Ea=!0),we.text(1,K,K.length,0)});for(const E of re)o(E,"compositionend",D=>{const K=Ea;Nn=!1,Ea=!1;const z=In;if(In=null,E===$e&&(E.style.width=""),z&&(D.data||!K)){const[oe,le,_e]=z;ll=oe,sf=le,cf=_e,E.style.left=`${oe}px`,E.style.top=`${le}px`,E.style.height=`${_e}px`}else E===$e&&(E.style.left=`${ll}px`);li=E.value,we.text(1,"",0,0),D.data&&we.text(0,D.data,0,0)});const se=()=>Le(t,()=>{uo=!0,Yn=!1,g.requestFrame()});r(e,"resize",se),r(e,"scroll",()=>{Yn=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{Yn=!1,g.requestFrame()}),r(e.visualViewport,"scroll",()=>{Yn=!1,g.requestFrame()}));const ce=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),ke=E=>{if($t)try{$t.abort()}catch{}$t=typeof AbortController=="function"?new AbortController:null;const D=$t?$t.signal:void 0;if(Qt){try{Qt.disconnect()}catch{}Qt=null}d(E,D),t===0?(E.addEventListener("webglcontextlost",nx,l(void 0,D)),E.addEventListener("webglcontextrestored",()=>Le(0,ax),l(void 0,D))):(E.addEventListener("webglcontextlost",K=>{K.preventDefault(),Le(t,Yf)},l(void 0,D)),E.addEventListener("webglcontextrestored",()=>Le(t,()=>{Wa(),Co(),Mt=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),$u(),g.requestFrame()}),l(void 0,D))),ce&&(Qt=new ce(se),Qt.observe(E))};if(Ua=ke,ke(Z),e.matchMedia){let E;const D=()=>{E&&E.removeEventListener("change",K),E=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),E.addEventListener("change",K)},K=()=>{D(),g.requestFrame()};D()}}const rx=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];g.setCursor=e=>{De.body.style.cursor=rx[e]||"default"},g.setSystemTip=e=>{const t=Z||De.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},g.clipboardSet=e=>g.clipboardSetThen(e),g.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},g.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{if(n&&i.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),i.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function hh(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function _h(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function gh(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,i=r.height;if(!(n>0&&i>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const c=new OffscreenCanvas(n,i),f=c.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),c.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((c,f)=>o.toBlob(u=>u?c(u):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}g.clipboardImageThen=e=>{const t=hh(),r=_h();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=gh(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Bu=0;const si=new Map;function xh(){if(!si.size)return;const e=Array.from(si.values());si.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}g.clipboardImageBegin=e=>{if(V)return 0;const t=hh(),r=_h();if(!t||!t.write||!r)return 0;let n,i;const o=new Promise((d,m)=>{n=d,i=m});o.catch(()=>{});const l=Bu=Bu>=1073741823?1:Bu+1,c={resolveBlob:n,rejectBlob:i,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(c.doneFired||c.cancelled||V)return;c.doneFired=!0,si.delete(l),c.blobSettled||(c.blobSettled=!0,c.rejectBlob(new Error(d?"write settled early":"write rejected")));const m=c.onDone;c.onDone=null,m&&m(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return c.cancelled=!0,c.blobSettled=!0,c.onDone=null,i(d),0}return si.set(l,c),Promise.resolve(u).then(()=>f(!0),()=>f(!1)),l},g.clipboardImageFinish=(e,t)=>{const r=si.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||V)){r.finishCalled=!0;try{const n=gh(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(i=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(i))},i=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},g.clipboardImageCancel=e=>{const t=si.get(e);t&&(si.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Wt=null,vh=[];g.textMenuOwn=e=>{vh=e?e.split(`
`).slice(0,8):[]},g.textMenu=(e,t,r,n,i,o)=>{if(!e){Wt&&(Wt.remove(),Wt=null);return}if(!Wt){Wt=document.createElement("div"),Wt.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Wt.addEventListener(d,m=>m.stopPropagation());document.body.append(Wt)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),c=[[1,l?"\u526A\u5207":"Cut",()=>we.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>we.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,di())],[8,l?"\u5168\u9009":"Select all",()=>we.key(12,0)],...vh.map((d,m)=>[64,d,()=>we.key(60+m,0)])];Wt.replaceChildren();for(const[d,m,_]of c){if(!(o&d)||!m)continue;const h=document.createElement("button");h.textContent=m,h.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",h.addEventListener("click",x=>{x.stopPropagation(),Wt&&(Wt.remove(),Wt=null),_(),g.requestFrame()}),Wt.append(h)}const f=Z.getBoundingClientRect(),u=r-48;Wt.style.left=f.left+t+n/2+"px",Wt.style.top=f.top+(u>=8?u:r+i+12)+"px"};const bh=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;g.wordAt=(e,t)=>{if(!bh)return-1;const r=bh.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},g.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),g.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>sd&&t.splice(0,t.length-sd)},g.benchMode=()=>Number(Cs.get("bench")||0),g.exit=e=>{window.__done=e,document.title="DONE "+e},g.eventTime=()=>Iu;const Ou=new Map,ci=new Map,df=[],wh=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Ou.get(e);if(!t&&(t=matchMedia(e),Ou.set(e,t),t)){const r=n=>{ci.set(e,!!(n&&"matches"in n?n.matches:t.matches)),g.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),ci.set(e,!!t.matches),df.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),ci.set(e,!!t.matches),df.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var yh=()=>{for(const e of df)e();df.length=0,Ou.clear(),ci.clear()};if(g.mediaMatches=e=>{if(ci.has(e))return ci.get(e);const t=wh(e);return ci.has(e)?ci.get(e):!!(t&&t.matches)},g.reduceTransparency=()=>g.mediaMatches("(prefers-reduced-transparency: reduce)"),g.increaseContrast=()=>g.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])wh(e);g.gpuMs=()=>-1,g.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let zu=null,Eh=!1;g.setBack=e=>{zu=e},g.backEnabled=e=>{Eh=e};const Th=e=>!zu||!Eh?!1:(e.preventDefault(),zu(2,0,1,0),!0);let fl=null,ul=!1;const nx=e=>{e.preventDefault(),bc(!0),Le(0,Yf),fl&&requestAnimationFrame(()=>fl.restoreContext())},ax=()=>{if(Yt=1,kt=[[0,0]],jn)for(let e=0;e<at;e++){const t=ae[e];e===te||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=ac(t.gl,1))}Wa(),Co(),gt.clear();for(const e of Bi.values())e.prog=null;us=null,Go=null,qo=null,Xo=null,Wo=null,Ko=null,st=null,Mt=-1,pn();for(const e of Ct.values())e.tex=null,Zo(e);for(const[e,t]of We)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Ei.delete(Ke+":"+e),t.pdf?_u(e,t):Qc(e,t.bytes||t.blob,t.maxPx));fl=null,ul=!0,ge&&ge(qf,0,0),g.requestFrame()};g.drive=e=>He.drive(e);const ix=4*1024*1024;let C=null,I=0,Gu=42;const nr=new Map;let Rh=1;const Ah=typeof TextDecoder<"u"?new TextDecoder:null,qu=e=>{if(Ah)return Ah.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let Ji=null;function ox(){if(C)return Promise.resolve(C);if(Ji)return Ji;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Ps||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),Ji=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const i=new Uint8Array(n,0,4);return i[0]!==0||i[1]!==97||i[2]!==115||i[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const i=n.instance.exports,o=i.ghostty_alloc(0,4096);if(!o)return null;C=i,I=o;try{const l=i.ghostty_type_json(),c=new Uint8Array(i.memory.buffer);let f=l;for(;c[f]!==0;)f++;const d=JSON.parse(qu(c.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Gu=d)}catch{}return C}).then(n=>(n||(Ji=null),n)).catch(()=>(Ji=null,null)),Ji}catch{return Ji=null,Promise.resolve(null)}}function Mh(e){const t=new DataView(C.memory.buffer),r=new Uint8Array(C.memory.buffer),n=I+440,i=l=>(t.setUint16(n,l,!0),r[n+2]=0,C.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return i(1)&&(o|=1),i(2004)&&(o|=2),r[I]=0,C.ghostty_terminal_get(e.term,11,I)===0&&r[I]!==0&&(o|=4),t.setInt32(I,0,!0),C.ghostty_terminal_get(e.term,6,I)===0&&t.getInt32(I,!0)===1&&(o|=8),i(1007)&&(o|=16),i(1004)&&(o|=32),C.ghostty_terminal_get(e.term,31,I+112)===0&&(o|=64),r[I]=1,(C.ghostty_terminal_get(e.term,32,I)!==0||r[I]!==0)&&(o|=128),o}function kh(e,t){if(!C)return null;const r=e>0?e:1,n=t>0?t:1;if(C.ghostty_terminal_new(0,I,r,n)!==0)return null;const i=new DataView(C.memory.buffer).getUint32(I,!0);if(C.ghostty_render_state_new(0,I)!==0)return C.ghostty_terminal_free(i),null;const o=new DataView(C.memory.buffer).getUint32(I,!0);if(C.ghostty_render_state_row_iterator_new(0,I)!==0)return C.ghostty_render_state_free(o),C.ghostty_terminal_free(i),null;const l=new DataView(C.memory.buffer).getUint32(I,!0);if(C.ghostty_render_state_row_cells_new(0,I)!==0)return C.ghostty_render_state_row_iterator_free(l),C.ghostty_render_state_free(o),C.ghostty_terminal_free(i),null;const c=new DataView(C.memory.buffer).getUint32(I,!0);new DataView(C.memory.buffer).setUint32(I,ix,!0),C.ghostty_terminal_set(i,28,I);let f=0,u=0;return C.ghostty_mouse_encoder_new(0,I)===0&&(f=new DataView(C.memory.buffer).getUint32(I,!0),new Uint8Array(C.memory.buffer)[I]=1,C.ghostty_mouse_encoder_set(f,5,I)),C.ghostty_mouse_event_new(0,I)===0&&(u=new DataView(C.memory.buffer).getUint32(I,!0)),{term:i,render:o,rowIt:l,cells:c,mouse:f,mouseEv:u}}function Sh(e,t){const r=t.length;if(r<=2816)new Uint8Array(C.memory.buffer).set(t,I+1280),C.ghostty_terminal_vt_write(e.term,I+1280,r);else{const n=C.ghostty_alloc(0,r);if(!n)return;new Uint8Array(C.memory.buffer).set(t,n),C.ghostty_terminal_vt_write(e.term,n,r),C.ghostty_free(0,n,r)}e.mouseSynced=!1}g.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!C){const l=Rh++,c={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return nr.set(l,c),ox().then(f=>{const u=nr.get(l);if(!u||!u.pending)return;const d=f?kh(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,g.requestFrame();return}Object.assign(u,d),u.pending=!1;const m=u.pendingOps;u.pendingOps=[];for(let _=0;_<m.length;_++){const h=m[_];h.op==="write"?Sh(u,h.data):h.op==="resize"?(C.ghostty_terminal_resize(u.term,h.cols,h.rows,h.cw,h.ch),u.mouseSynced=!1):h.op==="scroll"&&Dh(u,h.kind,h.value)}g.requestFrame()}),l}const i=kh(r,n);if(!i)return 0;const o=Rh++;return nr.set(o,{...i,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},g.termWrite=(e,t)=>{const r=nr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}C&&Sh(r,t)}},g.termResize=(e,t,r,n,i)=>{const o=nr.get(e);if(!o||o.closed)return;const l=t>0?t:1,c=r>0?r:1,f=n>0?n:8,u=i>0?i:16;if(o.pending){o.cols=l,o.rows=c,o.pendingOps.push({op:"resize",cols:l,rows:c,cw:f,ch:u});return}C&&(C.ghostty_terminal_resize(o.term,l,c,f,u),o.mouseSynced=!1)},g.termModes=e=>{const t=nr.get(e);return t&&t.closed?-1:t&&!t.pending&&C?Mh(t):0},g.termFrame=(e,t)=>{const r=nr.get(e);if(!r||r.pending||r.closed||!C||C.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);t&1&&(n.setInt32(I,2,!0),C.ghostty_render_state_set(r.render,1,I)),C.ghostty_render_state_get(r.render,1,I);const o=n.getUint16(I,!0);C.ghostty_render_state_get(r.render,2,I);const l=n.getUint16(I,!0);C.ghostty_render_state_get(r.render,3,I);const c=n.getInt32(I,!0);i[I]=0,C.ghostty_render_state_get(r.render,11,I);const f=i[I]!==0;i[I]=0,C.ghostty_render_state_get(r.render,14,I);const u=i[I]!==0;i[I]=0,C.ghostty_render_state_get(r.render,12,I);const d=i[I]!==0;n.setInt32(I,1,!0),C.ghostty_render_state_get(r.render,10,I);const m=n.getInt32(I,!0);let _=0,h=0,x=!1;u&&(C.ghostty_render_state_get(r.render,15,I),_=n.getUint16(I,!0),C.ghostty_render_state_get(r.render,16,I),h=n.getUint16(I,!0),i[I]=0,C.ghostty_render_state_get(r.render,17,I),x=i[I]!==0);const y=C.ghostty_terminal_get(r.term,18,I)===0,p=y?i[I]:0,b=y?i[I+1]:0,A=y?i[I+2]:0,w=C.ghostty_terminal_get(r.term,19,I)===0,v=w?i[I]:0,T=w?i[I+1]:0,R=w?i[I+2]:0,M=C.ghostty_terminal_get(r.term,20,I)===0,k=M?i[I]:0,L=M?i[I+1]:0,S=M?i[I+2]:0;let P=0;f&&u&&(P|=1),d&&(P|=2),x&&(P|=4),M&&(P|=8),y&&(P|=16),w&&(P|=32);const $=Mh(r);n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);const W=I+16;n.setBigUint64(W,0n,!0),n.setBigUint64(W+8,0n,!0),n.setBigUint64(W+16,0n,!0),C.ghostty_terminal_get(r.term,9,W);const X=Number(n.getBigUint64(W,!0)&0xffffffffn)>>>0,N=Number(n.getBigUint64(W+8,!0)&0xffffffffn)>>>0,q=Number(n.getBigUint64(W+16,!0)&0xffffffffn)>>>0;let U=r.buf,B=0;const Y=_e=>{if(B+_e<=U.length)return;let ut=U.length*2;for(;ut<B+_e;)ut*=2;const On=new Uint8Array(ut);On.set(U.subarray(0,B)),U=r.buf=On},H=_e=>{Y(1),U[B++]=_e&255},re=_e=>{Y(2),U[B++]=_e&255,U[B++]=_e>>>8&255},pe=_e=>{Y(4),U[B++]=_e&255,U[B++]=_e>>>8&255,U[B++]=_e>>>16&255,U[B++]=_e>>>24&255};H(1),H(c===2?2:c===1?1:0),re(o),re(l),re(_),re(h),H(m>=0&&m<=3?m:1),H(P),re($),H(p),H(b),H(A),H(v),H(T),H(R),H(k),H(L),H(S),H(0),pe(X),pe(N),pe(q);const se=B;re(0),pe(0);let ce=0,ke=!1;const E=I+512,D=I+256,K=I+160,z=I+176,oe=I+192,le=BigInt(Gu);if(c!==0&&(n.setUint32(I,r.rowIt,!0),C.ghostty_render_state_get(r.render,4,I)===0))for(;C.ghostty_render_state_row_iterator_next_dirty(r.rowIt,I);){n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);const _e=n.getUint16(I,!0);n.setUint32(D,8,!0);let ut=65535,On=65535;C.ghostty_render_state_row_get(r.rowIt,4,D)===0&&(ut=n.getUint16(D+4,!0),On=n.getUint16(D+6,!0)),re(_e),re(ut),re(On);const zn=B;re(0);let O=0;if(n.setUint32(I,r.cells,!0),C.ghostty_render_state_row_get(r.rowIt,3,I)===0){let G=0;for(;C.ghostty_render_state_row_cells_next(r.cells);){const j=G++;let Q=0;if(C.ghostty_render_state_row_cells_get(r.cells,1,I)===0){const Ma=n.getBigUint64(I,!0);Q=Number(Ma>>le&3n)}if(Q===2||Q===3)continue;n.setUint32(z,oe,!0),n.setUint32(z+4,64,!0),n.setUint32(z+8,0,!0);let me=C.ghostty_render_state_row_cells_get(r.cells,9,z)===0?n.getUint32(z+8,!0):0;me===1&&i[oe]===32&&(me=0),me>64&&(me=64),i.fill(0,K,K+16),C.ghostty_render_state_row_cells_get(r.cells,2,K);const ue=n.getUint16(K+12,!0)&2047,xe=C.ghostty_render_state_row_cells_get(r.cells,6,I)===0,fe=xe?i[I]:0,Ie=xe?i[I+1]:0,tt=xe?i[I+2]:0,ve=C.ghostty_render_state_row_cells_get(r.cells,5,I)===0,Kt=ve?i[I]:0,eo=ve?i[I+1]:0,xn=ve?i[I+2]:0;let qr=!1,Ht=0,ir=0,xt=0;const pi=i[K+8];if(pi===2)Ht=i[K+9],ir=i[K+10],xt=i[K+11],qr=!0;else if(pi===1&&(ke||(ke=C.ghostty_render_state_get(r.render,9,E)===0),ke)){const Ma=i[K+9]*3;Ht=i[E+Ma],ir=i[E+Ma+1],xt=i[E+Ma+2],qr=!0}if(me===0&&!ve&&!(ue&2e3))continue;let Gn=ue;xe&&(Gn|=2048),ve&&(Gn|=4096),qr&&(Gn|=8192),re(j),H(Q===1?2:1),H(me),re(Gn),xe&&(H(fe),H(Ie),H(tt)),ve&&(H(Kt),H(eo),H(xn)),qr&&(H(Ht),H(ir),H(xt)),me>0&&(Y(me),U.set(i.subarray(oe,oe+me),B),B+=me),O++}}U[zn]=O&255,U[zn+1]=O>>>8&255,ce++}return C.ghostty_render_state_clean(r.render),U[se]=ce&255,U[se+1]=ce>>>8&255,U.slice(0,B)};function Dh(e,t,r){const n=I+88,i=new DataView(C.memory.buffer);if(new Uint8Array(C.memory.buffer).fill(0,n,n+24),t===0)i.setInt32(n,2,!0),i.setInt32(n+8,r|0,!0);else if(t===1)i.setInt32(n,0,!0);else if(t===2)i.setInt32(n,1,!0);else if(t===3)i.setInt32(n,3,!0),i.setUint32(n+8,r>0?r>>>0:0,!0);else return;C.ghostty_terminal_scroll_viewport(e.term,n)}g.termScroll=(e,t,r)=>{const n=nr.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}C&&Dh(n,t,r)}},g.termSelect=(e,t,r,n,i,o)=>{const l=nr.get(e);if(!l||l.pending||l.closed||!C)return 0;const c=I+112;if(t===0)return l.dragActive=!1,C.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(C.memory.buffer).fill(0,c,c+20),C.ghostty_terminal_select_all(l.term,c)===0&&C.ghostty_terminal_set(l.term,22,c)===0?1:0;const f=new DataView(C.memory.buffer),u=new Uint8Array(C.memory.buffer);C.ghostty_terminal_get(l.term,1,I);const d=Math.max(1,f.getUint16(I,!0));C.ghostty_terminal_get(l.term,2,I);const m=Math.max(1,f.getUint16(I,!0)),_=(v,T)=>v<=0?0:v>=T?T-1:v|0,h=_(r,d),x=_(n,m),y=_(i,d),p=_(o,m),b=I+40,A=I+64,w=I+136;if(u.fill(0,b,b+48),f.setInt32(b,1,!0),f.setUint16(b+8,h,!0),f.setUint32(b+12,x,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,w,w+24),C.ghostty_terminal_grid_ref(l.term,b,w+4)!==0?0:(f.setUint32(w,t===2?20:24,!0),u.fill(0,c,c+20),(t===2?C.ghostty_terminal_select_word(l.term,w,c):C.ghostty_terminal_select_line(l.term,w,c))===0&&C.ghostty_terminal_set(l.term,22,c)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const v=I+16;f.setBigUint64(v+8,0n,!0),C.ghostty_terminal_get(l.term,9,v);const T=Number(f.getBigUint64(v+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=h,l.dragScreenY0=T+x,l.dragActive=!0}return u.fill(0,b,b+48),f.setInt32(b,2,!0),f.setUint16(b+8,l.dragScreenX0,!0),f.setUint32(b+12,l.dragScreenY0>>>0,!0),f.setInt32(A,1,!0),f.setUint16(A+8,y,!0),f.setUint32(A+12,p,!0),u.fill(0,c,c+20),C.ghostty_terminal_grid_ref(l.term,b,c)!==0||C.ghostty_terminal_grid_ref(l.term,A,c+8)!==0?0:C.ghostty_terminal_set(l.term,22,c)===0?1:0}return 0};function lx(e,t){if(C.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(C.memory.buffer),n=new Uint8Array(C.memory.buffer);if(r.setUint32(I,e.rowIt,!0),C.ghostty_render_state_get(e.render,4,I)!==0)return"";const i=I+256,o=I+176,l=I+192,c=BigInt(Gu),f=[];for(;C.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(C.memory.buffer),n=new Uint8Array(C.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(i,8,!0),C.ghostty_render_state_row_get(e.rowIt,4,i)!==0)continue;u=r.getUint16(i+4,!0),d=r.getUint16(i+6,!0)}if(r.setUint32(I,e.cells,!0),C.ghostty_render_state_row_get(e.rowIt,3,I)!==0)continue;let m=0,_="";for(;C.ghostty_render_state_row_cells_next(e.cells);){const h=m++;if(h<u||h>d)continue;if(C.ghostty_render_state_row_cells_get(e.cells,1,I)===0){const y=Number(r.getBigUint64(I,!0)>>c&3n);if(y===2||y===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const x=C.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;_+=x>0?qu(n.subarray(l,l+Math.min(x,64))):" "}f.push(_.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}g.termText=(e,t)=>{const r=nr.get(e);if(!r||r.pending||r.closed||!C)return"";const n=I+112;if(t!==0&&C.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&C.ghostty_formatter_terminal_new&&C.ghostty_formatter_terminal_new(0,I,r.term)===0){let i=new DataView(C.memory.buffer),o=new Uint8Array(C.memory.buffer);const l=i.getUint32(I,!0);o[I]=1,C.ghostty_formatter_set(l,3,I),C.ghostty_formatter_set(l,2,I),C.ghostty_formatter_set(l,4,n);let c="";if(C.ghostty_formatter_format_alloc(l,0,I,I+4)===0){i=new DataView(C.memory.buffer),o=new Uint8Array(C.memory.buffer);const f=i.getUint32(I,!0),u=i.getUint32(I+4,!0);f&&u&&(c=qu(o.subarray(f,f+u))),C.ghostty_free(0,f,u)}return C.ghostty_formatter_free(l),c}return lx(r,t!==0)},g.termMouse=(e,t,r,n,i,o,l,c,f,u)=>{const d=nr.get(e);if(!d||d.pending||d.closed||!C||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(C.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const m=new DataView(C.memory.buffer),_=new Uint8Array(C.memory.buffer);_[I]=d.mouseButtons!==0?1:0,C.ghostty_mouse_encoder_set(d.mouse,4,I);const h=I+264;_.fill(0,h,h+36),m.setUint32(h,36,!0),m.setUint32(h+4,l>0?l:1,!0),m.setUint32(h+8,c>0?c:1,!0),m.setUint32(h+12,f>0?f:1,!0),m.setUint32(h+16,u>0?u:1,!0),C.ghostty_mouse_encoder_set(d.mouse,3,h),C.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?C.ghostty_mouse_event_set_button(d.mouseEv,r):C.ghostty_mouse_event_clear_button(d.mouseEv),C.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const x=I+432;m.setFloat32(x,i<0?0:i,!0),m.setFloat32(x+4,o<0?0:o,!0),C.ghostty_mouse_event_set_position(d.mouseEv,x);const y=I+304;if(m.setUint32(I,0,!0),C.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,y,128,I)!==0)return new Uint8Array(0);const p=new DataView(C.memory.buffer).getUint32(I,!0);return p?new Uint8Array(C.memory.buffer).slice(y,y+p):new Uint8Array(0)},g.termClose=e=>{const t=nr.get(e);t&&(nr.delete(e),!(t.pending||t.closed||!C)&&(t.mouseEv&&C.ghostty_mouse_event_free(t.mouseEv),t.mouse&&C.ghostty_mouse_encoder_free(t.mouse),C.ghostty_render_state_row_cells_free(t.cells),C.ghostty_render_state_row_iterator_free(t.rowIt),C.ghostty_render_state_free(t.render),C.ghostty_terminal_free(t.term),nr.delete(e)))};const zx=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Gx=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,sx=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Xu=3;function Ls(e){if(e){Pe&&Pe.cancelPendingMipmap&&Pe.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const Lh=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Oe=null,Fs=null,Wu=null,dl=null;function ar(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function cx(e){if(Oe)return Oe;if(typeof e!="function")return null;let t=null;try{t=e(px())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<Lh.length;r++)if(typeof t[Lh[r]]!="function")return null;return Oe=t,Oe}function Fh(e,t){typeof t=="function"&&(mt||V||ne==="webgl2"||ne==="none"||fr&&fr.settled||(Wu=e,Fs=t,fr&&!fr.settled&&typeof fr.onCompanion=="function"&&fr.onCompanion(e===Xu?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(g._registerWebGPUFactory=(e,t)=>{Fh(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&Fh(e.abi,e.factory)}function fx(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(Ps&&typeof URL=="function")try{const n=e?new URL(Ps,e):new URL(Ps),i=new URL("./host_webgpu.js",n);return n.search&&(i.search=n.search),i.href}catch{}return"./host_webgpu.js"}function Ph(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,i=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&i>=64&&o>=262144}function Ku(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Dt=Math.max(0,Dt-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Dt+t<=t1?(Dt+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!mt&&!V&&ne==="webgpu"?(Le(0,()=>Ra("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function ml(){if(dl){const t=dl;dl=null,t({cancelled:!0})}if(!fr)return;const e=fr;if(fr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,ar(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const ux=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function mf(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function dx(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&ux.test(r[n]))return!0}return!1}function Ch(){if(fr||mt||V||!qs())return fr;const e=mf();if(!e)return null;const t=Number(g.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const i={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};i.promise=new Promise(u=>{n=u}),i.settle=u=>{if(i.settled){u&&u.device&&ar(u.device);return}if(i.settled=!0,i.onCompanion=null,i.timer&&(clearTimeout(i.timer),i.timer=0),i.script&&(i.script.onload=null,i.script.onerror=null,i.script=null),!u||!u.ok){if(i.device){const d=i.device;i.device=null,ar(d)}u&&u.device&&ar(u.device)}n(u)},i.promise.catch(()=>{}),fr=i;let o=null,l=null,c=!1;const f=()=>{if(c||i.settled||i.cancelled||V||!o||!l)return;c=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{i.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(i.settled||i.cancelled||V)){if(!d||!d.ok){i.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}i.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{i.settled||i.cancelled||V||i.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(i.onCompanion=u=>{if(i.settled||i.cancelled||V)return;if(!u||!u.ok||typeof u.factory!="function"){i.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=cx(u.factory);if(!d){i.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},i.timer=setTimeout(()=>{i.timedOut=!0,i.timer=0,i.settle({ok:!1,reason:"wgpu-timeout"})},r),Fs)i.onCompanion(Wu===Xu?{ok:!0,factory:Fs}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")i.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=fx();if(!u)i.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");i.script=d,d.async=!0,d.src=u,d.onload=()=>{i.settled||i.cancelled||V||(Fs?i.onCompanion(Wu===Xu?{ok:!0,factory:Fs}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):i.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{i.settled||i.cancelled||V||i.settle({ok:!1,reason:"wgpu-module-load-error"})};const m=document.head||document.documentElement||document.body;!m||typeof m.appendChild!="function"?i.settle({ok:!1,reason:"wgpu-module-load-error"}):m.appendChild(d)}catch{i.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!i.settled&&!i.cancelled&&!V&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||V)return;if(!u)try{u=await e.requestAdapter({})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||V)return;if(!u){i.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=Cf();if((!d||d==="auto")&&dx(u)){i.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!Ph(u.limits)){i.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let m=null;try{m=await u.requestDevice()}catch{i.settle({ok:!1,reason:"wgpu-device-error"});return}if(i.settled||i.cancelled||V){ar(m);return}if(!m){i.settle({ok:!1,reason:"wgpu-no-device"});return}if(i.device=m,m.limits&&!Ph(m.limits)){i.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof m.addEventListener=="function"&&m.addEventListener("uncapturederror",h=>{const x=h&&h.error?String(h.error.message||h.error):"uncaptured WebGPU error";g.log("invar webgpu uncapturederror: "+x)});const _=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:m,surfFmt:_},f()}catch{i.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{i.settle({ok:!1,reason:"wgpu-probe-error"})}),i}function mx(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d");if(!i)return null;i.drawImage(e,0,0);const l=i.getImageData(0,0,t,r).data,c=new Uint8Array(t*r*4);for(let f=0;f<c.length;f+=4){const u=l[f+3];u===255?(c[f]=l[f],c[f+1]=l[f+1],c[f+2]=l[f+2],c[f+3]=255):u===0?(c[f]=0,c[f+1]=0,c[f+2]=0,c[f+3]=0):(c[f]=(l[f]*u+127)/255|0,c[f+1]=(l[f+1]*u+127)/255|0,c[f+2]=(l[f+2]*u+127)/255|0,c[f+3]=u)}return c}catch{return null}}function px(){return{AD_MAX:lt,AD_PEAK_W:lc,ATLAS:4096,BLUR_LAYERS:ic,FRAME_SNAP_ID_MAX:Hm,FRAME_SNAP_ID_MIN:Km,GLASS_SLOTS:gr,H:g,INST:F,LAYER_TEX:je,MB_BLUR_2D_PX:dm,MB_BLUR_2D_SG:h0,MB_BLUR_7X7_SG:_0,MB_WINS:at,MB_X4_SG:Ql,STREAM_TEX:zr,VEIL_MAX:An,VEIL_SETTLE_SEC:pm,VEIL_TAU:mm,adAdvanceCurMask:gm,adCollectAndMatch:_m,adFillUniforms:v0,adFinalizeFrame:y0,adNextDt:b0,bandOut:ua,bareTextBox:io,blur2dLooks:km,blurDownsamplePlan:xo,blurParams:Hl,boxHits:Ui,captureKeys:ln,closeGlassParts:Am,computeDonorPlan:P0,cut:J,damageBounds:Bo,damageHits:ls,damagePinnedSlots:Ni,destroyDeviceOnce:ar,donorEligTids:os,fallbackToWebGL2:Ra,finishPresent:ou,frameBoxes:pc,frameIndex:Io,freeVideoPicture:bs,gadBox:Sn,ggb:Yl,glassIdleTick:cc,gmap:pt,grabLevels:S0,grabOf:Ci,grabSame:Pm,blurLayerBounds:hc,blurBitsShiftEq:im,grabShiftSame:Cm,grad:m0,gshape:d0,guvc:Ze,images:We,inWin:Le,invalidateWgpuSurfaces:A0,isRedundantClearRect:U0,isSimpleRect:fs,isWgpuActive:nt,layers:gt,liquidKindFor:Zs,mbBands:Wm,meshExactInt:ei,mipCount:Xl,outsideCut:F0,plainBlurBits:am,plainClip:zl,progLevelPx:n0,rememberCapture:ss,resetsGlassBinding:k0,rtH:Jr,rtScale:En,rtW:Qr,shiftStretched:mc,shotAt:it,slotGone:Aa,slotsForget:Zi,slotsInvalidate:xm,slotsInvalidateLayer:Zl,streams:Ct,takeParts:Rm,texSourceOf:Oi,underSame:Im,underShiftSame:Um,underTake:D0,veilAssign:x0,views:Ae,webglBackend:uc,webglGlassLightAngle:ym,webglRenderDirty:Em,webglRenderScrollShift:Tm,wins:ae,withVideoPictures:Fp,writeRefFrameDataUrl:su,get activeBackendKind(){return ne},set activeBackendKind(e){ne=e},get adCurDt(){return Ro},set adCurDt(e){Ro=e},get adCurMask(){return Sr},set adCurMask(e){Sr=e},get adFrameSerial(){return Mr},set adFrameSerial(e){Mr=e},get adMode(){return er},set adMode(e){er=e},get adSameAgain(){return Mo},set adSameAgain(e){Mo=e},get adSettling(){return ca},set adSettling(e){ca=e},get adSlots(){return Ue},set adSlots(e){Ue=e},get adStreamsSeen(){return Ao},set adStreamsSeen(e){Ao=e},get adToldSame(){return ko},set adToldSame(e){ko=e},get atlasPagesN(){return Yt},set atlasPagesN(e){Yt=e},get canvas(){return Z},set canvas(e){Z=e},get cb(){return we},set cb(e){we=e},get contextAnew(){return ul},set contextAnew(e){ul=e},get cssH(){return Tt},set cssH(e){Tt=e},get cssW(){return It},set cssW(e){It=e},get curH(){return wr},set curH(e){wr=e},get curScale(){return yn},set curScale(e){yn=e},get curW(){return br},set curW(e){br=e},get cutOn(){return Ne},set cutOn(e){Ne=e},get deviceGen(){return wt},set deviceGen(e){wt=e},get dirty(){return At},set dirty(e){At=e},get dirtyTold(){return Ft},set dirtyTold(e){Ft=e},get dirtyWhole(){return et},set dirtyWhole(e){et=e},get donorOfBuf(){return Za},set donorOfBuf(e){Za=e},get donorPlanReady(){return Oo},set donorPlanReady(e){Oo=e},get dpr(){return de},set dpr(e){de=e},get drewMissing(){return Gt},set drewMissing(e){Gt=e},get f32(){return s},set f32(e){s=e},get f32Gen(){return Dn},set f32Gen(e){Dn=e},get fallbackLocked(){return mt},set fallbackLocked(e){mt=e},get fastRectOn(){return cs},set fastRectOn(e){cs=e},get firstFrameSubmitted(){return ad},set firstFrameSubmitted(e){ad=e},get gadN(){return Fo},set gadN(e){Fo=e},get glassDrawn(){return $a},set glassDrawn(e){$a=e},get glassLightAngle(){return Dr},set glassLightAngle(e){Dr=e},get glassSlotsClock(){return yo},set glassSlotsClock(e){yo=e},get gn(){return jl},set gn(e){jl=e},get gthrough(){return $l},set gthrough(e){$l=e},get lastB(){return Lo},set lastB(e){Lo=e},get lastG(){return Do},set lastG(e){Do=e},get lastKept(){return kr},set lastKept(e){kr=e},get lastN(){return ja},set lastN(e){ja=e},get lastR(){return So},set lastR(e){So=e},get missing(){return on},set missing(e){on=e},get refFrameName(){return gn},set refFrameName(e){gn=e},get renderBackend(){return He},set renderBackend(e){He=e},get rendering(){return fa},set rendering(e){fa=e},get shiftCh(){return No},set shiftCh(e){No=e},get shiftCw(){return Uo},set shiftCw(e){Uo=e},get shiftCx(){return Fi},set shiftCx(e){Fi=e},get shiftCy(){return Pi},set shiftCy(e){Pi=e},get shiftDxPx(){return Qa},set shiftDxPx(e){Qa=e},get shiftDyPx(){return Ja},set shiftDyPx(e){Ja=e},get shiftHas(){return tr},set shiftHas(e){tr=e},get stopped(){return V},set stopped(e){V=e},get streamShows(){return xa},set streamShows(e){xa=e},get stripsOn(){return vc},set stripsOn(e){vc=e},get underIdx(){return Rr},set underIdx(e){Rr=e},get underNowN(){return na},set underNowN(e){na=e},get underPicked(){return aa},set underPicked(e){aa=e},get underRows(){return ft},set underRows(e){ft=e},get underRowsN(){return Eo},set underRowsN(e){Eo=e},get veil(){return ee},set veil(e){ee=e},get videoPending(){return Kc},set videoPending(e){Kc=e},get wgpuFramePipelinesPending(){return Os},set wgpuFramePipelinesPending(e){Os=e},get wgpuLayerGen(){return id},set wgpuLayerGen(e){id=e},get wgpuPipelinesPending(){return Lf},set wgpuPipelinesPending(e){Lf=e},get wgpuState(){return Pe},set wgpuState(e){Pe=e},get wgpuWin(){return qe},set wgpuWin(e){qe=e},get winActive(){return te},set winActive(e){te=e}}}function hx(e){Oe&&Oe.destroyWgpuWin(e)}function pf(){Oe?Oe.destroyWgpuDevice():(Lf=0,Os=0)}function Uh(e,t,r){return Oe?Oe.wgpuUploadRgbaTexture(e,t,r):null}function _x(e){return Oe?Oe.wgpuUploadBitmapTexture(e):null}function Nh(e,t=null){return Oe?Oe.wgpuUploadStream(e,t):!1}function gx(e,t,r){return Oe?Oe.wgpuPutGlyph(e,t,r):!1}function xx(e,t,r,n,i){return Oe?Oe.wgpuAtlasPut(e,t,r,n,i):!1}function vx(e){return Oe?Oe.wgpuAtlasResizePages(e):!1}function bx(e,t,r,n,i,o){return Oe?Oe.wgpuLayerRender(e,t,r,n,i,o):0}function Ih(e){return Oe?Oe.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function wx(e){return Oe?Oe.wgpuSetupPopupWindow(e):!1}function Hu(e,t){const n=(t||De||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const i of[...e.attributes])i&&i.name&&i.name!=="style"&&i.name!=="id"&&i.name!=="class"&&n.setAttribute(i.name,i.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function yx(){if(Tn&&(cancelAnimationFrame(Tn),Tn=0),$n=!1,go(),Bl(),Ya){try{cancelAnimationFrame(Ya)}catch{}Ya=0}for(let e=1;e<at;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,Qs(t.prewarmTimer,t.prewarmIsIdle),Js(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Bh(e,t,r=!1,n=te){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(jr&&jr.size>0){const i=[...jr.entries()];jr.clear();const o=[];for(const[l,c]of i){if(c&&c.el&&typeof c.el.releasePointerCapture=="function")try{c.el.releasePointerCapture(l)}catch{}c&&c.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&we&&typeof we.pointer=="function"){const l=n>0?ae[n]:null,c=()=>{if(!(V||!we||typeof we.pointer!="function"))for(let f=0;f<o.length&&!(V||!we||typeof we.pointer!="function"||n>0&&(ae[n]!==l||!l||l.closed||l.closing));f++){const[u,d]=o[f];try{we.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{V||n>0&&(ae[n]!==l||!l||l.closed||l.closing)||Le(n,c)}):c()}}}function Ex(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;ga(e);const i=e.createTexture();return i?(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||ws(e)?(e.deleteTexture(i),null):i):null}function Ra(e,t,r=!1){if(mt||V)return!1;const n=ne==="webgpu",i=!!(r||mo);mt=!0,wt++,ml(),bc(!0,i),yx(),pf();const o=Z;if(t&&o){if(Bh(o,De,i,0),$t){try{$t.abort()}catch{}$t=null}if(Qt){try{Qt.disconnect()}catch{}Qt=null}Z=Hu(o,De),ae[0]&&(ae[0].canvas=Z)}Sl=!1,Df=!1,He=uc,n&&(Yt=1,kt=[[0,0]]);try{Wa()}catch(l){return a=null,ne="none",Se=e+"+webgl2-failed",Na("none",Se),g.stop(),Ia("invar:fatal",{backend:"none",reason:Se,error:l}),!1}if(ne="webgl2",Se=e,Na("webgl2",e),t&&typeof Ua=="function"&&Ua(Z),n){Co(),gt.clear();for(const c of Bi.values())c.prog=null;us=null,Go=null,qo=null,Xo=null,Wo=null,Ko=null,st=null,Mt=-1,pn();for(const c of Ct.values())c.tex=null,c.wgpuTex=null,c.wgpuView=null,Zo(c);const l=$c(a);for(const[c,f]of We)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const u=Ex(a,f.w,f.h,f.cpuPixels);if(u){f.cpuPixelsOwned&&(Dt=Math.max(0,Dt-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:Xl(f.w,f.h),lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(Dt=Math.max(0,Dt-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Ei.delete(Ke+":"+c),f.pdf?_u(c,f):Qc(c,f.bytes||f.blob,f.maxPx)}for(let c=1;c<at;c++){const f=ae[c];if(!f||f.closed||f.closing)continue;let u=!1;if(Le(c,()=>{try{if(Bh(Z,De,i,c),$t){try{$t.abort()}catch{}$t=null}if(Qt){try{Qt.disconnect()}catch{}Qt=null}Z=Hu(Z,De),f.canvas=Z,Wa(),Co(),Mt=-1,f.texs.clear(),$u(),typeof Ua=="function"&&Ua(Z),u=!0}catch(d){g.log("invar popup fallback rebuild failed ("+c+"): "+d)}}),!u){Aa(f,!0);try{f.win.close()}catch{}}}ul=!0,ge&&(i?queueMicrotask(()=>{!V&&ge&&ge(qf,1,0)}):ge(qf,0,0))}else for(const l of Ct.values())l.shown&&!l.tex&&Zo(l);return Ia("invar:backend",{backend:"webgl2",fallbackReason:e,gen:wt}),et=!0,ht=!1,g.requestFrame(),!0}function Vu(e,t){a=null,ne="none",Se=e,Na("none",Se),g.stop(),Ia("invar:fatal",{backend:"none",reason:Se,error:t})}let pl=null;function Oh({warmPipelines:e=!1}={}){if(V)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(pl)return e?pl.then(async n=>V?{backend:"none",fallbackReason:"stopped"}:ne==="webgpu"&&Pe&&Pe.backend?(await Pe.backend.warmCorePipelines({requireKind0:!0}),V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}):n):pl;if(ne!=="pending")return e&&ne==="webgpu"&&Pe&&Pe.backend?Pe.backend.warmCorePipelines({requireKind0:!0}).then(()=>V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}):Promise.resolve({backend:ne,fallbackReason:Se});const t=(async()=>{const n=++wt,i=Gs();if(i==="webgpu"&&!mt){const A=Uf();A&&(mt=!0,Se=A)}if(i!=="webgpu"||mt){if(ml(),ne==="pending"){try{Wa()}catch(A){const w=Se?Se+"+webgl2-failed":"webgl2-failed";throw Vu(w,A),A}Na("webgl2",Se),Se&&Ia("invar:backend",{backend:"webgl2",fallbackReason:Se,gen:wt})}return V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}}if(!mf()){if(!Ra("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}const l=fr||Ch(),c=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(V)return c&&c.device&&ar(c.device),{backend:"none",fallbackReason:"stopped"};if(mt||wt!==n)return c&&c.device&&ar(c.device),{backend:ne,fallbackReason:Se};if(!c||!c.ok||!Oe){if(c&&c.device&&ar(c.device),!Ra(c&&c.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}const{device:f,surfFmt:u}=c;let d=null;try{d=Z.getContext("webgpu")}catch{d=null}if(!d){if(ar(f),!Ra("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}Sl=!0;let m=null,_=null;const h=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let x=!1;const y=f.lost&&typeof f.lost.then=="function"?f.lost.then(A=>({lost:!0,info:A})):new Promise(()=>{});try{h&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),x=!0),d.configure({device:f,format:u,alphaMode:"premultiplied",usage:sx}),Df=!0;const A=f.createCommandEncoder();if(f.queue.submit([A.finish()]),x){x=!1;let w=null;const v=new Promise(S=>{w=S,dl=S}),T=Number(g.env("INVAR_WEBGPU_TIMEOUT_MS")),R=Number.isFinite(T)&&T>0?T:3e3;let M=0;const k=new Promise(S=>{M=setTimeout(()=>{M=0,S({timedOut:!0})},R)}),L=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);L.catch(()=>{});try{const S=await Promise.race([L.then(P=>({errs:P})),y,v,k]);if(!(S&&S.cancelled)){if(S&&S.timedOut)m="wgpu-init-scope-timeout";else if(S&&S.lost)_="wgpu-lost-before-frame:"+(S.info&&S.info.reason||"unknown");else if(S&&S.errs){const P=S.errs.find(Boolean);P&&(m="wgpu-init-scope-error:"+(P.message||String(P)))}}}finally{M&&(clearTimeout(M),M=0),dl===w&&(dl=null)}}}catch{x&&(x=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),m="wgpu-configure-error"}if(V)return ar(f),{backend:"none",fallbackReason:"stopped"};if(mt||wt!==n)return ar(f),{backend:ne,fallbackReason:Se};if(m||_){if(ar(f),!Ra(m||_,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}const p=n;let b=null;try{kf=Math.min(256,(f.limits&&f.limits.maxTextureArrayLayers)|0||256),b=Oe.createWebGPUBackend(c)}catch{if(ar(f),!Ra("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}Pe=b.state,l&&l.device===f&&(l.device=null),qe={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=qe),He=b,f.lost&&typeof f.lost.then=="function"&&f.lost.then(A=>{V||f.__invarDestroyed||A&&A.reason==="destroyed"||wt!==p||ne!=="webgpu"||Le(0,()=>Ra("wgpu-device-lost:"+(A&&A.reason||"unknown"),!0))}).catch(()=>{}),Na("webgpu",null),Ia("invar:backend",{backend:"webgpu",fallbackReason:null,gen:wt});for(const A of Ct.values())A.shown&&!A.wgpuTex&&Zo(A);return e?await b.warmCorePipelines({requireKind0:!0}):b.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}})();pl=t;const r=()=>{pl===t&&(pl=null)};return t.then(r,r),t}g.run=(e,t,r,n,i,o)=>{document.title=e,Z=document.getElementById("c"),$e=document.getElementById("ime"),$e&&$e.style&&($e.style.whiteSpace="pre",$e.style.overflowWrap="normal",$e.style.pointerEvents="none",$e.style.tabSize="8"),or=uh(document,$e),$o("graphics");let c=Gs()==="webgpu"&&!mt,f=null;if(c){const d=Uf();d?(mt=!0,Se=d,c=!1,f=d):mf()||(mt=!0,Se="wgpu-unsupported",c=!1,f="wgpu-unsupported")}let u=null;if(!c){ml();try{Wa()}catch(d){Vu(f?f+"+webgl2-failed":"webgl2-failed",d);return}Na(He.kind,Se),Se&&Ia("invar:backend",{backend:"webgl2",fallbackReason:Se,gen:wt});for(const d of Ct.values())d.shown&&!d.tex&&Zo(d)}ph(),Lx(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:zf,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:$t,rebindCanvasEl:Ua,activePointers:jr},window.addEventListener("pagehide",()=>{for(let d=1;d<at;d++){const m=ae[d];if(m&&!m.closed){Aa(m,!1);try{m.win.close()}catch{}}}}),Ef=0,we={frame:t,pointer:r,wheel:n,key:(d,m)=>{Ef=m,i(d,m)},text:o},window.__mb=we,Xf(),$o("firstFrame"),c?(u=Oh({warmPipelines:!1}).catch(d=>(g.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([Gp,u]).then(()=>{V||ne==="none"||ne==="pending"||(bi=!0,g.requestFrame())})):Gp.then(()=>{V||ne==="none"||(bi=!0,g.requestFrame())})};const Tx=17,zh=new Map;function Rx(e){Object.assign(e,{canvas:Z,gl:a,vs:wn,vsAd:Wr,prog:Mf,progs:vt,progFlat:Pa,ufVp:yl,progRect:qn,urVp:El,urScale:Tl,urTop:Rl,urBlur:Al,progGen:bt,progNow:rt,postProgs:Xn,adProg:Mn,adPeakProg:kn,vao:Wn,quadBuf:Ns,instTex:Kr,instTexRows:oo,blCompTex:lo,glBound:Ml,maxTex2d:ta,atlasTex:Vt,standTex:ye,ta:$e,pw:or,U:Bf,ADU:Ar,ADPU:ia,extParallel:so,pvs:co,progsAll:fo,glGen:xr,prewarmQueued:_i,prewarmTimer:Kn,prewarmIsIdle:Ca,prewarmInFlight:Ee,prewarmPlan:Te,prewarmPolls:St,prewarmNeedIdle:Hn,prewarmTarget:vr,shaderWaitRaf:cr,shaderWaitStart:Nt,shaderWaitReadyCount:gi,shaderWaitHidden:Vn,shaderDeferred:jt,presentedOnce:xi,lastPresentAt:Is,startNeededGen:$r,startNeededScale:Ba,startNeededPending:yt,pendingFences:Oa,pendingProgs:Et,pendingFlat:Hr,pendingRect:Vr,pendingPostProgs:Yr,pendingAd:lr,pendingAdPeak:sr,cssW:It,cssH:Tt,dpr:de,curW:br,curH:wr,curScale:yn,rectLeft:Dl,rectTop:Ll,rectValid:Yn,sizeDirty:uo,sizeObserver:Qt,lv:ie,lvW:Zn,lvH:ea,bdTex:Qe,lensLv:ot,lensW:en,lensH:tn,lensOx:ki,lensOy:Si,lensVpW:Ka,lensVpH:Ha,lensPh:Va,blTex:Er,blFb:Zt,blW:Wl,blH:Kl,blPy:Re,blPyW:rn,blPyH:nn,blPyCache:Tr,glassSlots:ct,glassSlotsClock:yo,glassFrameSeq:Vl,adTex:oa,adFb:la,adPeakTex:sa,adPeakFb:Di,adCur:Li,adSlots:Ue,veil:ee,adLastTime:To,adFrameSerial:Mr,adSettling:ca,adRaf:Ya,adStreamsSeen:Ao,adSameAgain:Mo,lastN:ja,lastR:So,lastG:Do,lastB:Lo,lastKept:kr,f32:s,cv:he,cv2:Ye,cvOk:ht,ufVpW:rs,ufVpH:ns,target:ze,dirty:At,dirtyWhole:et,dirtyTold:Ft,shiftHas:tr,shiftCx:Fi,shiftCy:Pi,shiftCw:Uo,shiftCh:No,shiftDxPx:Qa,shiftDyPx:Ja,missing:on,drewMissing:Gt,cutOn:Ne,glassLightAngle:Dr,uploadedFor:Mt,imeActive:Qi,composing:Nn,compHasData:Ea,imeX:ll,imeY:sf,imeH:cf,imePendingPos:In,taHad:li,imeKind:ks,viewLayer:Wi,under:_a,coverBoxes:dn,takePresses:Ds,doc:De,hostWin:vi,glassIdle:Po,wgpuWin:qe,canvasAbort:$t,rebindCanvasEl:Ua,activePointers:jr})}function Ax(e){({canvas:Z,gl:a,vs:wn,vsAd:Wr,prog:Mf,progs:vt,progFlat:Pa,ufVp:yl,progRect:qn,urVp:El,urScale:Tl,urTop:Rl,urBlur:Al,progGen:bt,progNow:rt,postProgs:Xn,adProg:Mn,adPeakProg:kn,vao:Wn,quadBuf:Ns,instTex:Kr,instTexRows:oo,blCompTex:lo,glBound:Ml,maxTex2d:ta,atlasTex:Vt,standTex:ye,ta:$e,pw:or,U:Bf,ADU:Ar,ADPU:ia,extParallel:so,pvs:co,progsAll:fo,glGen:xr,prewarmQueued:_i,prewarmTimer:Kn,prewarmIsIdle:Ca,prewarmInFlight:Ee,prewarmPlan:Te,prewarmPolls:St,prewarmNeedIdle:Hn,prewarmTarget:vr,shaderWaitRaf:cr,shaderWaitStart:Nt,shaderWaitReadyCount:gi,shaderWaitHidden:Vn,shaderDeferred:jt,presentedOnce:xi,lastPresentAt:Is,startNeededGen:$r,startNeededScale:Ba,startNeededPending:yt,pendingFences:Oa,pendingProgs:Et,pendingFlat:Hr,pendingRect:Vr,pendingPostProgs:Yr,pendingAd:lr,pendingAdPeak:sr,cssW:It,cssH:Tt,dpr:de,curW:br,curH:wr,curScale:yn,rectLeft:Dl,rectTop:Ll,rectValid:Yn,sizeDirty:uo,sizeObserver:Qt,lv:ie,lvW:Zn,lvH:ea,bdTex:Qe,lensLv:ot,lensW:en,lensH:tn,lensOx:ki,lensOy:Si,lensVpW:Ka,lensVpH:Ha,lensPh:Va,blTex:Er,blFb:Zt,blW:Wl,blH:Kl,blPy:Re,blPyW:rn,blPyH:nn,blPyCache:Tr,glassSlots:ct,glassSlotsClock:yo,glassFrameSeq:Vl,adTex:oa,adFb:la,adPeakTex:sa,adPeakFb:Di,adCur:Li,adSlots:Ue,veil:ee,adLastTime:To,adFrameSerial:Mr,adSettling:ca,adRaf:Ya,adStreamsSeen:Ao,adSameAgain:Mo,lastN:ja,lastR:So,lastG:Do,lastB:Lo,lastKept:kr,f32:s,cv:he,cv2:Ye,cvOk:ht,ufVpW:rs,ufVpH:ns,target:ze,dirty:At,dirtyWhole:et,dirtyTold:Ft,shiftHas:tr,shiftCx:Fi,shiftCy:Pi,shiftCw:Uo,shiftCh:No,shiftDxPx:Qa,shiftDyPx:Ja,missing:on,drewMissing:Gt,cutOn:Ne,glassLightAngle:Dr,uploadedFor:Mt,imeActive:Qi,composing:Nn,compHasData:Ea,imeX:ll,imeY:sf,imeH:cf,imePendingPos:In,taHad:li,imeKind:ks,viewLayer:Wi,under:_a,coverBoxes:dn,takePresses:Ds,doc:De,hostWin:vi,glassIdle:Po,wgpuWin:qe,canvasAbort:$t,rebindCanvasEl:Ua,activePointers:jr}=e)}function Yu(e){if(e===te)return!0;const t=ae[e],r=ae[te];return!t||!r||e!==0&&t.closed?!1:(Rx(r),Ax(t),te=e,!0)}function Le(e,t){if(e===te)return t();const r=te;if(Yu(e))try{return t()}finally{Yu(r)}}const Gr=()=>te===0||!ae[0]?a:ae[0].gl,fi=e=>{const t=e>0&&e<at?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},Gh=()=>it<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function qh(e,t,r,n,i){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),i===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,i);let c=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(c=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,c)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),c}function ju(){const e=a.createTexture();return e?(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),e):null}function Mx(e,t,r){if(!e||!a)return null;let n=e.texs.get(t);if(t>zr&&t<=je){if(!r.shown)return null;const d=r.shownGen||0;if(n&&n.gen===d)return n.tex;if(a.isContextLost&&a.isContextLost())return null;if(a.activeTexture(a.TEXTURE1),!n){const m=ju();if(!m)return null;n={tex:m,gen:-1},e.texs.set(t,n)}return a.bindTexture(a.TEXTURE_2D,n.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r.shown),n.gen=d,n.tex}if(n)return n.tex||null;if(a.isContextLost&&a.isContextLost())return null;const i=qh(ae[0].gl,r.tex,r.w,r.h);if(!i)return null;const o=$c(a);let l=r.w,c=r.h,f=i;if(l>o||c>o){const d=o/Math.max(l,c);l=Math.max(1,Math.min(o,Math.round(r.w*d))),c=Math.max(1,Math.min(o,Math.round(r.h*d)));const m=a,_=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1};e.texs.set(t,h);const x=()=>!e.closed&&e.texs.get(t)===h&&Oi(t)===r&&r.tex===_;return pu(i,r.w,r.h,l,c,x).then(y=>{if(!y||!x()){e.texs.get(t)===h&&e.texs.delete(t);return}const p=e.gl||m;if(!p||p.isContextLost&&p.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{p.activeTexture(p.TEXTURE1),ga(p);const b=p.createTexture();if(!b){e.texs.get(t)===h&&e.texs.delete(t);return}if(p.bindTexture(p.TEXTURE_2D,b),p.pixelStorei(p.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),p.pixelStorei(p.UNPACK_ALIGNMENT,4),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,l,c,0,p.RGBA,p.UNSIGNED_BYTE,y),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR_MIPMAP_LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.generateMipmap(p.TEXTURE_2D),ws(p)||p.isContextLost&&p.isContextLost()){p.deleteTexture(b),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=b,h.pending=!1,e.cvOk=!1,e.glassSlots){const A=Math.fround(t);for(let w=0;w<gr;w++)Jl(e.glassSlots[w],A)&&(e.glassSlots[w].valid=!1,e.glassSlots[w].refs=null)}g.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}a.activeTexture(a.TEXTURE1),ga(a);const u=ju();return u?(a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,l,c,0,a.RGBA,a.UNSIGNED_BYTE,f),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D),ws(a)||a.isContextLost&&a.isContextLost()?(a.deleteTexture(u),null):(e.texs.set(t,{tex:u,gen:0}),u)):null}function Zi(e){if(jn)for(let t=1;t<at;t++){const r=ae[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===te?a:r.gl).deleteTexture(n.tex)}catch{}}}function $u(){if(!(!ae[0]||!ae[0].atlasTex||!Vt))for(let e=0;e<kt.length&&e<Yt;e++){const[t,r]=kt[e];if(!t||!r)continue;const n=qh(ae[0].gl,ae[0].atlasTex,t,r,e);n&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,Vt),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,a.RGBA,a.UNSIGNED_BYTE,n))}}function Aa(e,t){if(e.closed)return;te===e.wid&&Yu(0),e.closed=!0;for(const[n,i]of Qo)i.owner===e.wid&&Qo.delete(n);jn--;try{const n=e.win.innerWidth,i=e.win.innerHeight;e.role&&n>0&&i>0&&zh.set(e.role,{w:n,h:i,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,e.wgpuWin&&(hx(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const i of[e.atlasTex,e.standTex])i&&r.deleteTexture(i);for(const i of e.lv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.lensLv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blPy||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blTex||[])i&&r.deleteTexture(i);for(const i of e.blFb||[])i&&r.deleteFramebuffer(i);for(const i of e.glassSlots||[])i.bt&&(r.deleteFramebuffer(i.bfb),r.deleteTexture(i.bt));for(const i of e.adFb||[])i&&r.deleteFramebuffer(i);for(const i of e.adTex||[])i&&r.deleteTexture(i);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const i of e.progs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.postProgs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.pendingProgs||[])yr(i,r);for(const i of e.pendingPostProgs||[])yr(i,r);Ol(e.pendingFences,r);for(const i of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])yr(i,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){yr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const i of e.veil.fb)i&&r.deleteFramebuffer(i);for(const i of e.veil.tex)i&&r.deleteTexture(i)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const i of e.vsAd.values())r.deleteShader(i);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}Qs(e.prewarmTimer,e.prewarmIsIdle),Js(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(bn).fill(null),postProgs:new Array(Xr+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Xr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(bn).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Af(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:g0(),veil:sc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(F),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of Ae.values())n.wid===e.wid&&(n.kind===1&&bs(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(!t){ae[e.wid]===e&&(ae[e.wid]=null),g.tellState&&g.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),ge&&ge(Tx,e.wid,-1),g.tellState&&g.tellState(),g.requestFrame()})}function kx(){for(let e=1;e<at;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Aa(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(()=>Xh(t))}}}function Xh(e){if(e.pending=!1,e.raf=0,!(V||e.closed||e.closing)){if(e.win.closed){Aa(e,!0);return}!bi||!we||window.__done!==void 0||Le(e.wid,()=>{Xf(),mo=!0,ih();const t=performance.now();e.wake.at=-1,Ga=t;try{we.frame(It,Math.max(1,Tt),de,t)}finally{Ga=-1,mo=!1}})}}function Sx(e){if(!Gh()||!ae[0]||!we||ne==="pending"||ne==="none")return 0;let t=1;for(;t<at&&ae[t];)t++;if(t>=at)return 0;let r={};if(e.startsWith("{"))try{const L=JSON.parse(e);L&&typeof L=="object"&&(r=L)}catch{}const n=L=>typeof L=="number"&&L>0&&Number.isFinite(L)?Math.round(L):0,i=typeof r.role=="string"?r.role:"",o=i?zh.get(i):null,l=o?o.w:n(r.w)||Math.round(It||900),c=o?o.h:n(r.h)||Math.round(Tt||700),f=n(r.minW),u=n(r.minH);let d=o?o.left:null,m=o?o.top:null;for(let L=1;L<at;L++){const S=fi(L);if(!(!S||!i||S.role!==i))try{d=S.win.screenX+28,m=S.win.screenY+28}catch{}}const _=d===null||m===null?"":`,left=${Math.round(d)},top=${Math.round(m)}`;let h=null;try{h=window.open("about:blank","",`popup=yes,width=${l},height=${c}${_}`)}catch{h=null}if(!h)return 0;let x=null;try{x=h.document}catch{x=null}if(!x||!x.body){try{h.close()}catch{}return 0}const y=ae[0],p=document;let b="";try{b=window.getComputedStyle(p.body).backgroundColor||""}catch{b=""}x.title=String(r.title||p.title||"");const A=x.createElement("style");A.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${b||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(x.head||x.documentElement).appendChild(A);const w=x.createElement("canvas"),v=x.createElement("textarea"),T=te===0?$e:y.ta;for(const L of T&&T.attributes?[...T.attributes]:[])L.name!=="id"&&L.name!=="style"&&v.setAttribute(L.name,L.value);x.body.appendChild(w),x.body.appendChild(v);const R=uh(x,v),M={wid:t,win:h,role:i,minW:f,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},texs:new Map,canvas:w,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(bn).fill(null),postProgs:new Array(Xr+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Xr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(bn).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:v,pw:R,U:{},cssW:0,cssH:0,dpr:h.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Af(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:g0(),veil:sc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(F*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:x,hostWin:h,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map};ae[t]=M,jn++;let k=!1;if(Le(t,()=>{try{if(ne==="webgpu"){if(!wx(M))throw new Error("WebGPU popup context setup failed")}else Wa(),$u();ph(h,t),Dx(M),k=!0}catch(L){g.log("window "+t+": "+L)}}),!k){Aa(M,!1);try{h.close()}catch{}return 0}return g.tellState&&g.tellState(),g.requestFrame(),t}function Dx(e){const t=e.win,r=e.wid,n=l=>{_l=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{_l=0});const i=()=>{g.tellState&&g.tellState()};t.addEventListener("focus",i),t.addEventListener("blur",i);try{e.doc.addEventListener("visibilitychange",i)}catch{}t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(hf=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),c=Math.max(0,e.minH-t.innerHeight);if(l||c)try{t.resizeBy(l,c)}catch{}}),t.addEventListener("message",Cp),t.addEventListener("message",Up);const o=()=>{e.closed||Aa(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const hl=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};g.windowsNow=()=>{let e=hl(document);for(let t=1;t<at;t++){const r=fi(t);r&&(e|=hl(r.doc))}return e},g.windowsSaid=()=>{let e=String(hl(document));for(let t=1;t<at;t++){const r=fi(t);r&&(e+=","+t+":"+hl(r.doc))}return e},g.windows=(e,t,r)=>{if(e===0)return Gh()?1:0;if(e===1)return Sx(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=fi(t);if(!n)return 0;if(n.win.closed)return Aa(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=fi(t);return n?(n.closing=!0,queueMicrotask(()=>{Aa(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return te;if(e===5){const n=t<0?te:t,i=String(r||"");if(n===0)return document.title=i,1;const o=fi(n);if(!o)return 0;try{o.doc.title=i}catch{return 0}return 1}if(e===8){if(t===0)return 8|hl(document);const n=fi(t);return n?8|hl(n.doc):0}return 0};let _l=0,hf=null,Qu=0;const Ju=new Map;g.modsHeld=()=>_l,g.nonModKeysHeld=()=>{let e=0;for(const t of Ju.values())e+=t.size;return e},g.nonModKeyDownSeq=()=>Qu;let gl=null,Wh="0,0,0,0",Kh=!1;function _f(){if(!gl&&document.body&&document.body.appendChild){gl=document.createElement("div");const c=gl.style;c.position="fixed",c.left=c.top="0",c.width=c.height="0",c.visibility="hidden",c.pointerEvents="none",c.paddingTop="env(safe-area-inset-top, 0px)",c.paddingRight="env(safe-area-inset-right, 0px)",c.paddingBottom="env(safe-area-inset-bottom, 0px)",c.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(gl)}if(!gl||!window.getComputedStyle)return;const e=window.getComputedStyle(gl),t=c=>{const f=parseFloat(c);return f>0?f:0},r=t(e.paddingTop),n=t(e.paddingRight),i=t(e.paddingLeft),o=gf()>0?0:t(e.paddingBottom),l=[r,o,i,n].join(",");l!==Wh&&(Wh=l,g.post("system",JSON.stringify({bars:{top:r,bottom:o,left:i,right:n}})))}g.barsNow=_f;const Hh=()=>location.pathname+location.search+location.hash;g.historyLocation=Hh,g.historyPush=e=>{history.pushState(null,"",e)},g.historyReplace=e=>{history.replaceState(null,"",e)},g.historyBack=()=>{history.back()},g.setPageTitle=e=>{document.title=e},g.loadedTitle=()=>Zh,g.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function Lx(){const e=n=>{_l=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{_l=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&(hf=n,n.preventDefault())},{capture:!0});const r=()=>{_f()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{g.post("history",JSON.stringify({location:Hh()}))}),Kh=!0,_f()}g.renderInit=(e,t,r)=>{wt++,ml(),pf(),fa=!0,Z=document.getElementById("c"),Sl&&Z&&(Z=Hu(Z,De),ae[0]&&(ae[0].canvas=Z)),Sl=!1,Df=!1,It=e,Tt=t,de=r,Z.width=Math.round(e*r),Z.height=Math.round(t*r),Z.style.width=e+"px",Z.style.height=t+"px",mt=!0,He=uc;try{Wa()}catch(n){throw Vu("webgl2-failed",n),n}Na(He.kind,null)},g.renderInitAsync=async(e,t,r)=>(fa=!0,Z=document.getElementById("c"),It=e,Tt=t,de=r,Z.width=Math.round(e*r),Z.height=Math.round(t*r),Z.style.width=e+"px",Z.style.height=t+"px",ne==="webgpu"&&qe&&(qe.cvOk=!1,qe.swapOk=!1,kr=!1),Oh({warmPipelines:!0})),g.renderPixels=()=>He.readCanvasRgba(),g.renderPixelsAsync=async()=>He.kind==="webgpu"&&typeof He.readCanvasRgbaAsync=="function"?He.readCanvasRgbaAsync():He.readCanvasRgba(),g.renderInfo=()=>He.info(),g.renderGrabOf=(e,t,r,n)=>{const i=n*F,o=s;s=new Float32Array(i+F),s.set(e.subarray(0,i));try{const l=Ci(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{s=o}};let ui=!1;g.keyCatch=e=>{ui=!!e};function gf(){if(te!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Tt-e.height-e.offsetTop;return t>=1?t:0}g.imeInset=gf;const Vh=1<<30,Fx=32<<20,Px=16*1024*1024,Bn=new Map;let Cx=1,Zu=null;const di=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function Ux(e){if(e.type==="image/png")return e.size<=Vh?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Fx)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>Px)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(i=>r.toBlob(i,"image/png"));return n?n.size<=Vh?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}g.clipRead=()=>{const e=Cx++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};Bn.set(e,t);const r=Zu;return Zu=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const i of r.files)i.size>1024*1024*1024||t.files.push([i.name||(i.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await i.arrayBuffer())])}else if(n&&n.read)for(const i of await n.read()){i.types.includes("text/plain")&&(t.text=await(await i.getType("text/plain")).text());const o=i.types.find(l=>l.startsWith("image/"));if(o)try{const[l,c]=await Ux(await i.getType(o));t.picture=l,c&&(t.png=c)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Fe(d1,e,1),g.requestFrame()})(),e},g.clipState=e=>Bn.has(e)?Bn.get(e).state:-1,g.clipPicture=e=>(Bn.get(e)||{}).picture||0,g.clipText=e=>(Bn.get(e)||{}).text||"",g.clipPng=e=>(Bn.get(e)||{}).png||new Uint8Array(0),g.clipFiles=e=>(Bn.get(e)||{}).files?.length||0,g.clipFileName=(e,t)=>(Bn.get(e)||{}).files?.[t]?.[0]||"",g.clipFile=(e,t)=>(Bn.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),g.clipEnd=e=>{Bn.delete(e)},g.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let mi=null,ed=!1;g.keepAwake=e=>{ed=!!e,e&&!mi&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!ed){t.release();return}mi=t,t.addEventListener("release",()=>{mi===t&&(mi=null)})}).catch(()=>{}):!e&&mi&&(mi.release().catch(()=>{}),mi=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&ed&&!mi&&g.keepAwake(!0)}),g.haptic=()=>{},globalThis.__mbhost=g,qs()&&mf()&&Ch()})();
