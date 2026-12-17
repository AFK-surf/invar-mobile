(()=>{const Wh='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',Kh='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',Hh='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',Cs=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",Us=new URLSearchParams(location.search),_={},Vh=typeof document<"u"?String(document.title||"").trim():"";let td=null,xl=null;const Ns=new Map,Yh=e=>{const r=(xl?xl.get(e):null)??Us.get(e);if(r==null&&e.startsWith("INVAR_")){const n="MBUI_"+e.slice(6);return(xl?xl.get(n):null)??Us.get(n)??""}return r??""};_.env=e=>{const t=typeof location<"u"?location.search:"";t!==td&&(td=t,xl=t?new URLSearchParams(t):null,Ns.clear());const r=String(e);if(Ns.has(r))return Ns.get(r);const n=Yh(r);return Ns.set(r,n),n};let be=null,yf=0;const vl=13,ka=20,bl=21,br=22,Ef=br+1,Sa=br+2,Tf=[0,2,7,11,ka],wl=[];Tf.forEach((e,t)=>{wl[e]=Sa+1+t});const wn=Sa+1+Tf.length,Kr=8,Hr=32,oo=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function Rf(){return Array.from({length:Hr},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let Z,a,yn,Vr,Af,vt=new Array(wn).fill(null),Da,yl,Kn,El,Tl,Rl,Al,bt=0,et=null,Hn=new Array(Kr+1).fill(null),Vn,Bs,Yr,lo=0,so,Ml=null,Jt,we,je,fr,Zt=1,Lt=[[0,0]],Mf=256,co=null,fo=null,uo=!1,jr=null,$r=null,Qr=new Array(Kr+1).fill(null),ur=null,dr=null,wr=0,_i=!1,Yn=0,La=!1,ye=null,Te=null,Ft=0,jn=!1,yr=null,mr=0,qt=0,gi=0,$n=!1,er=!1,xi=!1,Is=0,kf=null,Os=!1;const kl=new Set;let ne="pending",Se=null,wt=0,ft=!1,Sl=!1,Sf=!1,rd=!1,Pe=null,ze=null,Df=0,zs=0,pr=null,nd=0,Pt=0;const jh=64*1024*1024;let tr=null,Fa=null,Jr=new Map,Lf=!1,Gs=null,Ff=!1;_.ready=new Promise(e=>{Gs=e});function $h(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),i=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(i.test(t)||i.test(r)||i.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function Qh(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Jh(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function Pf(){return String(_.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function Cf(){const e=Pf();return e&&e!=="auto"?null:$h()?"wgpu-mobile-fallback":Qh()?"wgpu-safari-fallback":null}function qs(){const e=Pf();return!e||e==="auto"?"webgpu":e}function Xs(){return qs()==="webgpu"&&!Cf()&&!ft}function tt(){return ne==="webgpu"&&!!(Pe&&!Pe.lost&&Pe.device)}function Pa(e,t=null){if(ne=e,Se=t,!Ff&&(Ff=!0,Gs)){const r=Gs;Gs=null,r({backend:ne,fallbackReason:Se})}}function Ca(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let Zr=-1,Ua=0,yt=[],Na=[],Ce,Uf=!1,Nf=!1,Et=new Array(wn).fill(null),Er=0,Tr=0,En=1;const en=()=>Er||Z.width,tn=()=>Tr||Z.height,Tn=()=>En||ue;let Bf={},Xt=0,Tt=0,ue=1,Dl=0,Ll=0,Qn=!1,De=typeof document<"u"?document:null,vi=window;const rt=16,ae=new Array(rt).fill(null);let te=0,Jn=0,mo=!0,rr=null;const F=64,ad=1024;let c=new Float32Array(F*4096),Zn=!1,Rn=0;window.__logs=[];const id=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,Ws=Us.get("shot_at"),nt=Ws===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(Ws)?Number(Ws):-2;let Fl=0,Ba=0,po=!1,Ks=-1;function If(e){if(Zn=!1,Rn=0,typeof e=="number"&&e>=0){if(Ks>=0){const r=e-Ks;r>=3&&r<=25&&(ho=ho*.8+r*.2)}Ks=e}else Ks=-1;qf(),po=!0,Lf=!1,Zp();const t=nt>=0?Fl:performance.now();if(Of.at=-1,Ia=t,be.frame(Xt,Math.max(1,Tt-_f()),ue,t),Ia=-1,po=!1,!V){if(nt===-2){Ba++;const r="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(Ws);window.__shot={frame:Ba,t,fail:r},_.log("SHOT FAIL: "+r);return}if(nt<0){Ba++;return}if(!Lf&&(Ba++,!(xd>0))){if(t>=nt){window.__shot={frame:Ba,t},_.log(`SHOT ${Ba} ${t}`);return}Fl=Ba*(1e3/60),_.requestFrame()}}}let bi=!1,V=!1;_.stop=()=>{V=!0,Mr=null;for(const e of ae)e&&(e.blPyCache=null);Qo.clear(),mn=new Float32Array(0),Un=null,typeof ml=="function"&&ml(),T_(),typeof vc=="function"&&vc(!1);for(const e of Ae.values())e.kind===1&&ws(e);typeof mf=="function"&&mf(),Ff||Pa("none","stopped"),Rn&&cancelAnimationFrame(Rn),Zn=!1,Rn=0;for(let e=1;e<rt;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof _.micStop=="function"&&_.micStop(),e_(),typeof dh=="function"&&dh(),typeof _h=="function"&&_h(),nt>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Ia>=0?Ia:Fl;window.__shot={frame:Ba,t,fail:e},_.log("SHOT FAIL: "+e)}},_.stopped=()=>V,_.requestFrame=()=>{V||!be||!bi||window.__done!==void 0||window.__shot!==void 0||(Zn||(Zn=!0,Rn=requestAnimationFrame(If)),Jn&&wx())};function od(){!Zn||!Rn||nt>=0||te!==0||(cancelAnimationFrame(Rn),If())}_.framesPaced=e=>{nt>=0||!(e>0)||1e3/e<=ho*1.5?_.requestFrame():_.wakeAfter(Math.max(1,1e3/e-.5*ho))};const Of={at:-1};let Ia=-1,ho=1e3/60,wi=-1;_.wakeAfter=e=>{if(V||nt>=0)return;const t=te,r=t===0?null:ae[t],n=r?r.wake:Of,i=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:requestAnimationFrame,o=(Ia>=0?Ia:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=f=>{if(V){n.at=-1,wi=-1;return}if(wi>=0&&f-wi>0&&f-wi<100&&(ho=f-wi),wi=f,n.at===o){if(performance.now()<o-.5){i(l);return}n.at=-1,wi=-1,!(V||!be||!bi||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&Bh(r):Zn||(Zn=!0,If()))}},s=Math.max(0,o-performance.now()-2*ho);setTimeout(()=>{V||i(l)},s)},_.now=()=>nt>=0?Fl:performance.now(),_.ownClock=()=>nt>=0,_.wallMs=()=>nt>=0?179e10+Fl:Date.now(),_.utcOffsetMin=e=>nt>=0?0:-new Date(e).getTimezoneOffset();const Zh=3,Hs=16*1024*1024,nr=new Map,ea=new Map;let ld=1,sd=1;_.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=ld++,i=document.createElement("input");i.type="file",i.multiple=t!==3,t===1&&(i.accept="image/*,video/*"),t===3&&(i.accept="image/*",i.capture="environment"),t===4&&(i.webkitdirectory=!0,i.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};nr.set(n,o);const l=(s,f=[])=>{if(o.cancelled||nr.get(n)!==o){for(const u of f)ea.delete(u);return}o.state===0&&(o.files=s,o.heldIds=f,o.state=1,cd(n,o),_.requestFrame())};return i.addEventListener("cancel",()=>l([])),i.addEventListener("change",async()=>{const s=[],f=[];for(const u of i.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>Hs){const m=sd++;ea.set(m,u),f.push(m),s.push({name:d,bytes:new Uint8Array(0),info:`${m}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,f)}),i.click(),n},_.pickState=e=>{const t=nr.get(e);return t?(t.drop&&n_(e,t),t.state):-1},_.pickCount=e=>nr.get(e)?.files.length||0,_.pickName=(e,t)=>nr.get(e)?.files[t]?.name||"",_.pickBytes=(e,t)=>nr.get(e)?.files[t]?.bytes||new Uint8Array(0),_.pickInfo=(e,t)=>{const r=nr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},_.pickEnd=e=>{const t=nr.get(e);if(t){if(t.cancelled=!0,t.drop=null,_o.delete(e),!t.taken)for(const r of t.heldIds)ea.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}nr.delete(e)};function cd(e,t){xe&&queueMicrotask(()=>{V||!xe||t.cancelled||nr.get(e)!==t||xe(Zh,e,1)})}function e_(){for(const e of nr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);nr.clear(),ea.clear(),_o.clear(),Pl=Hs}_.heldFile=e=>{const t=ea.get(e);return ea.delete(e),t||null},_.pickRelease=e=>{ea.delete(e)};const fd=50,ud=256*1024*1024,t_=32;let Pl=Hs;_.setDropInlineLimit=e=>{const t=Number(e);Pl=!Number.isFinite(t)||t<0?Hs:Math.min(Math.floor(t),ud)},_.dropInlineLimit=()=>Pl;const _o=new Set,r_=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=fd)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof o.getAsFile=="function"?o.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const o of Array.from(e.files||[])){if(t.length>=fd)break;o&&t.push(o)}return t};_.dropFiles=e=>{if(V)return 0;const t=r_(e);if(t.length===0)return 0;for(;_o.size>=t_;)_.pickEnd(_o.values().next().value);const r=ld++;return nr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),_o.add(r),r};const n_=async(e,t)=>{const r=t.list=t.drop;t.drop=null,_o.delete(e);const n=t.reading=[],i=t.heldIds;let o=0;const l=(s,f)=>{const u=sd++;ea.set(u,s),i.push(u),n.push({name:f,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||V);s++){const f=r[s];r[s]=null;const u=String(f.name||""),d=Number(f.size)||0;if(Pl===0||d>Pl||o+d>ud){l(f,u);continue}try{const m=new Uint8Array(await f.arrayBuffer());if(t.cancelled||V)break;o+=m.length,n.push({name:u,bytes:m,info:`0	${m.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||V||nr.get(e)!==t){for(const s of i)ea.delete(s);return}t.files=n,t.state=1,cd(e,t),_.requestFrame()},go=new Map,Cl=[],a_=6e4;let i_=1;const dd=e=>{for(let t=Cl.length-1;t>=0;t--)if(!(!e&&performance.now()-Cl[t].at<a_)){try{URL.revokeObjectURL(Cl[t].url)}catch{}Cl.splice(t,1)}};window.addEventListener("pagehide",()=>dd(!0));const o_=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";_.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=i_++;return go.set(n,{name:o_(e),mime:String(t||""),way:r,parts:[],state:0}),n},_.keepAppend=(e,t)=>{const r=go.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],_.requestFrame(),0}},_.keepFinish=e=>{const t=go.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,dd(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Cl.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){_.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],_.requestFrame()}},_.keepState=e=>{const t=go.get(e);return t?t.state:3},_.keepWhere=e=>{const t=go.get(e);return t&&t.state===1?t.name:""},_.keepEnd=e=>{go.delete(e)},_.setAppState=e=>{let t=-1,r="";const n=()=>{if(V)return;const i=_.windowsNow?_.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=_.windowsSaid?_.windowsSaid():"";i===t&&o===r||(t=i,r=o,e(i),_.requestFrame())};_.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const Vs=new Map;let zf="",Ul=-1;_.pushToken="",_.pushService="",_.noticeTapped=e=>{zf=String(e),_.requestFrame()};const md=()=>typeof Notification<"u",pd=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;_.noticeShow=(e,t,r,n,i,o)=>{if(!md()||Notification.permission!=="granted"){_.log(pd(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),_.noticeTapped(i)},t&&(Vs.get(t)?.close(),Vs.set(t,l))}catch{_.log(pd(t,r,n))}},_.noticeCancel=e=>{Vs.get(e)?.close(),Vs.delete(e)},_.noticeState=e=>{if(!md())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Ul=-1,Notification.requestPermission().then(t=>{Ul=t==="granted"?1:0,_.requestFrame()},()=>{Ul=0,_.requestFrame()}),1);if(e===2){const t=Ul;return t!==-1&&(Ul=-1),t}return 0},_.noticeText=e=>{if(e===1)return _.pushToken;if(e===2)return _.pushToken?_.pushService:"";if(e!==0)return"";const t=zf;return zf="",t};const Wt=[];let Oa=[],yi=null;const hd=typeof TextEncoder=="function"?new TextEncoder:null,Ys=e=>{if(!e)return 0;if(hd)return hd.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};_.post=(e,t,r)=>{if(V||!e)return;const n=Wt.length===0,i=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Wt.push([i,o,l,Ys(i)+Ys(o)+l.length]),n&&(xe?queueMicrotask(()=>{V||xe(s_,0,0)}):_.requestFrame())},_.postTake=()=>(Wt.length>0&&(Oa=Oa.concat(Wt.splice(0))),Oa.length),_.postPeekBytes=()=>Oa.length===0?-1:Oa[0][3],_.postNext=()=>(yi=Oa.shift()||null,yi?yi[0]:""),_.postJson=()=>yi?yi[1]:"",_.postBytes=()=>yi?yi[2]:new Uint8Array(0),_.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<Wt.length;n++)Wt[n][0]!==t&&(Wt[r++]=Wt[n]);Wt.length=r,Oa=Oa.filter(n=>n[0]!==t)},_.autoLaunch=()=>!1,_.setAutoLaunch=()=>!1,_.hotkeySet=()=>!1,_.hotkeyClear=()=>{};const Xe=1,_d=2,gd=6,l_=9,s_=11,c_=13,f_=18,js=19,u_=20,d_=21,Gf=22,$s=23,Nl=26,m_=25;let xe=null,xd=0,p_="";const Ei=new Set;_.setOutside=e=>(xe=e,!0),_.frameAwaiting=(e,t)=>{xd=e,p_=t};function Fe(e,t,r){if(!(V||!xe)){if(r!==0){const n=e+":"+t;if(Ei.has(n))return;Ei.add(n)}queueMicrotask(()=>{!V&&xe&&xe(e,t,r)})}}function qf(){h_(),Lg()}function h_(){const e=vi.devicePixelRatio||1;let t=!1;if(e!==ue&&(ue=e,t=!0,gn(),mo=!0),!mo&&rr)return;mo=!1;const r=Z.getBoundingClientRect();Dl=r.left,Ll=r.top,Qn=!0;const n=Xt!==r.width||Tt!==r.height;Xt=r.width,Tt=r.height;const i=Math.round(Xt*ue),o=Math.round(Tt*ue),l=Z.width!==i||Z.height!==o;l&&(Z.width=i,Z.height=o),ne==="webgpu"&&ze&&(t||n||l)&&(ze.cvOk=!1,ze.swapOk=!1,Dr=!1),Oh&&te===0&&hf()}const vd=`#version 300 es
${bd("","")}`;function bd(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const wd=`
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
  `,__=`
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
  `,yd=`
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
`,g_=`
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
  ${yd}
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
  }`,Ed=`#version 300 es
${bd(g_,`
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
    }`)}`;function x_(e){return e===vl||e===ka?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function v_(e){if(e===null)return vd;if(e===-1)return Ed;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+Ed.slice(t.length)}function Td(e){return e===0||e===7||e===11}function b_(e,t,r=!1){const n=`#version 300 es
`,i=t?Td(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+i+o+w_.slice(n.length)}const w_=`#version 300 es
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
  ${wd}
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
  }`,Xf=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,Wf=`#version 300 es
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
  }`,y_=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,E_=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${wd}
  ${__}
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
      vec2 c = floor(gl_FragCoord.xy) * 4.0 + 2.0;
      vec4 o4 = vec4(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
      vec4 w4 = vec4(0.15625, 0.34375, 0.34375, 0.15625);
      vec4 acc = vec4(0.0);
      for (int iy = 0; iy < 4; iy++) {
        float uy = clamp((c.y + o4[iy]) * ts.y, lo.y, hi.y);
        vec4 row = texture(u_src, vec2(clamp((c.x + o4.x) * ts.x, lo.x, hi.x), uy)) * w4.x +
                   texture(u_src, vec2(clamp((c.x + o4.y) * ts.x, lo.x, hi.x), uy)) * w4.y +
                   texture(u_src, vec2(clamp((c.x + o4.z) * ts.x, lo.x, hi.x), uy)) * w4.z +
                   texture(u_src, vec2(clamp((c.x + o4.w) * ts.x, lo.x, hi.x), uy)) * w4.w;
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
      vec2 uv = gl_FragCoord.xy * 2.0 * ts;
      vec4 s = texture(u_src, clamp(uv, lo, hi)) * 4.0;
      s += texture(u_src, clamp(uv - ts, lo, hi));
      s += texture(u_src, clamp(uv + ts, lo, hi));
      s += texture(u_src, clamp(uv + vec2(ts.x, -ts.y), lo, hi));
      s += texture(u_src, clamp(uv + vec2(-ts.x, ts.y), lo, hi));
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
  }`,Kf=`#version 300 es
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
  }`,Hf=`#version 300 es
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
  }`,Rd=`#version 300 es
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
  ${yd}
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
  }`;function Qs(e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}function Ct(e,t,r){const n=Qs(a.FRAGMENT_SHADER,t),i=a.createProgram();return a.attachShader(i,e),a.attachShader(i,n),a.linkProgram(i),{p:i,vs:e,fs:n,label:r}}function Ti(e){const{p:t,vs:r,fs:n,label:i}=e;try{if(a.getProgramParameter(t,a.LINK_STATUS))return t;if(a.isContextLost&&a.isContextLost())return a.deleteProgram(t),null;const o=a.getProgramInfoLog(t)||"",l=r&&!a.getShaderParameter(r,a.COMPILE_STATUS)?"VS: "+a.getShaderInfoLog(r)+`
`:"";if(l&&Vr){for(const[f,u]of Vr)if(u===r){Vr.delete(f),a.deleteShader(u);break}}const s=n&&!a.getShaderParameter(n,a.COMPILE_STATUS)?"FS: "+a.getShaderInfoLog(n)+`
`:"";throw a.deleteProgram(t),new Error(`${i}: ${l}${s}${o||"link failed"}`)}finally{e.done=!0,n&&a.deleteShader(n)}}function Rr(e,t=a){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function T_(){if(xo(),Il(),a&&!(a.isContextLost&&a.isContextLost())){for(const e of Et)Rr(e,a);for(const e of Qr)Rr(e,a);for(const e of[jr,$r,ur,dr])Rr(e,a);ee&&ee.pending&&(Rr(ee.pending,a),ee.pending=null),Ol(Na,a)}Et=new Array(wn).fill(null),Qr=new Array(Kr+1).fill(null),jr=null,$r=null,ur=null,dr=null,yt=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===te)){if(Js(t.prewarmTimer,t.prewarmIsIdle),Zs(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Rr(r,t.gl);for(const r of t.pendingPostProgs||[])Rr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Rr(r,t.gl);t.veil&&t.veil.pending&&(Rr(t.veil.pending,t.gl),t.veil.pending=null),Ol(t.pendingFences,t.gl),Bl(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(wn).fill(null),t.pendingPostProgs=new Array(Kr+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function Js(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function Bl(e=yr,t=a){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===yr&&(yr=null)}}function xo(){Js(Yn,La),Yn=0,La=!1,ye&&ye.drawFence&&bo(ye.drawFence,!0),ye=null,Te=null,Ft=0,jn=!1,_i=!1,Bl(yr,a)}function Zs(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function Il(){Zs(mr,te===0?null:ae[te]?.win),mr=0}function Ol(e,t=a){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function Vf(){Mr=null,wr++,te===0&&(Kt(Ce),Ce=void 0),Vr=null,xo(),Il(),Ol(Na,a),qt=0,gi=0,$n=!1,er=!1,Zr=-1,Ua=0,yt=[],Et=new Array(wn).fill(null),Qr=new Array(Kr+1).fill(null),jr=null,$r=null,ur=null,dr=null}const Ri=e=>e>=0&&e<=11||e===16,Yf=e=>e===vl||e===ka||e===bl;function ec(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return vl;const r=c[e+11];return r>.106?ka:r<=.104?bl:vl}const Ad=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:ka},{type:"kind",idx:bl},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],Md=[11,8,6,bl,ka,"post5","post6","ad","peak",5],kd=e=>{const t=Md.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?Md.length:t},jf=Ad.slice().sort((e,t)=>kd(e)-kd(t)),Sd=3,R_=4,A_=8,M_=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,za=80,$f=12,Qf=8,k_=48,Ai=12,Dd=200,Ld=20,Fd=100,S_=2e4,tc=5e3,Pd=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,D_=400,L_="invar-cold-first-draw",F_=[0,1,2,3,4,5,6,7,8,9,10,11,16,vl,ka,bl,br],P_=E_.slice(16);function ta(){return fo||(fo=Qs(a.VERTEX_SHADER,y_)),fo}function C_(e){const t=x_(e);return t===null?yn:(Vr||(Vr=new Map),Vr.has(t)||Vr.set(t,Qs(a.VERTEX_SHADER,v_(t))),Vr.get(t))}function Jf(e){const t=e>Sa?Tf[e-Sa-1]:e===Ef?1:e===Sa?16:e===br?-1:e,r=e>br,n=b_(t,r,te===0&&!!Ce),i=Ct(C_(t),n,"kind "+t+(r?" short clip":""));return i.idx=e,i.kind=t,i}function Zf(e){const t=Ct(ta(),`#version 300 es
#define POST_MODE ${e}
`+P_,"post "+e);return t.postMode=e,t}function U_(e){const t=Ti(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=a.getUniformLocation(t,n);return Ht(t),et=t,r.u_atlas&&a.uniform1i(r.u_atlas,0),r.u_img&&a.uniform1i(r.u_img,1),r.u_img_mips&&a.uniform1i(r.u_img_mips,1),r.u_bd&&a.uniform1i(r.u_bd,2),r.u_ad&&a.uniform1i(r.u_ad,4),r.u_veil&&a.uniform1i(r.u_veil,5),{p:t,u:r,gen:bt-1,adCurSent:-1}}function N_(e){const t=Ti(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=a.getUniformLocation(t,n);return Ht(t),et=t,r.u_src&&a.uniform1i(r.u_src,0),r.u_lv1&&a.uniform1i(r.u_lv1,1),r.u_lv2&&a.uniform1i(r.u_lv2,2),r.u_lv3&&a.uniform1i(r.u_lv3,3),{p:t,u:r}}const e0=e=>e>=0&&(Ri(e)||Yf(e))?e:br;function rc(e,t=!1){let r=vt[e];if(r)return r;const n=Et[e]||Jf(e);return Et[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=U_(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,Et[e]=n):r&&(vt[e]=r),r}function t0(e){let t=Hn[e];if(t)return t;const r=Qr[e]||Zf(e);return Qr[e]=null,t=N_(r),t&&(Hn[e]=t),t}function Cd(){if(Da)return!0;const e=jr||Ct(yn,Xf,"flat");jr=null;const t=Ti(e);return t?(Da=t,yl=a.getUniformLocation(t,"u_vp"),!0):!1}function Ud(){if(Kn)return!0;const e=$r||Ct(yn,Wf,"rect");$r=null;const t=Ti(e);return t?(Kn=t,El=a.getUniformLocation(t,"u_vp"),Tl=a.getUniformLocation(t,"u_scale"),Rl=a.getUniformLocation(t,"u_top"),Al=a.getUniformLocation(t,"u_blur_layer"),!0):!1}function Nd(){if(kn)return!0;const e=ur||Ct(ta(),Hf,"adaptive");ur=null;const t=Ti(e);if(!t)return!1;kn=t,kr={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])kr[r]=a.getUniformLocation(t,r);return!0}function Bd(){if(Sn)return!0;const e=dr||Ct(ta(),Kf,"ad_peak");dr=null;const t=Ti(e);if(!t)return!1;Sn=t,ia={};for(const r of["u_bd","u_map","u_uvc","u_box"])ia[r]=a.getUniformLocation(t,r);return!0}function B_(e,t,r,n){if(t!==6||n)return 0;const i=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let o=Math.min(Math.max((c[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((i-.08)/.08,0),1);s=s*s*(3-2*s);let f=Math.min(Math.max((c[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const m=Math.min(c[e+2],c[e+3]);let g=Math.min(Math.max((m-16)/12,0),1);g=g*g*(3-2*g);let p=Math.min(Math.max((m-44)/18,0),1);return p=p*p*(3-2*p),(.68+.18*p)*u*d*g*o*Math.max(l,s*f)}function vo(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const i=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(i*i-o,0))}}function r0(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const i=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(i*1.35,n*.1015625))}return Math.pow(n,t/r)}function I_(e,t,r){const n=2*t;return n<=0||(c[e+53]!==0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,c[e+17]))),c[e+55]!==0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,c[e+19]))),c[e+57]!==0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,c[e+16]))),c[e+59]!==0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,c[e+18])))),r}function Id(e,t,r){const n=t===5&&c[e+7]<0,i=t===5&&c[e+22]<-.5,o=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,s=l&&c[e+11]>.01&&o<.1?1.2:o;let f=B_(e,t,s,l),u=f>.005,d=u?14:0,m=Math.min(Math.max((s-1.5)/1.5,0),1);m=m*m*(3-2*m);const g=Math.min(f/.1,1),p=s*(1-g*(1-m))*r;let x=0;for(p>=2.4&&(x=1);x<3&&p/(1<<x+1)>=2;)x++;u&&x===0&&r>=2&&(x=1),i&&(p>=2.5&&x<2?x=2:x===0&&p>.5&&(x=1)),x>=3&&(u=!1,f=0,d=0);const E=p/(1<<x),h=x>0?.75*(1-Math.pow(.25,x))/3+1/6:0,v=Math.sqrt(Math.max(E*E-h,0));return{isContained:n,isProgressive:i,isClearLiq:l,blur:s,dualW:f,isDual:u,dualWsp:d,sp:p,k:x,sg:v}}function n0(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:e0(e)}function zl(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const i=c[e],o=c[e+1],l=c[e+2],s=c[e+3],f=c[e+60],u=c[e+61],d=c[e+62],m=c[e+63];if(!(l>0&&s>0&&f<d&&u<m&&i>=-32768&&o>=-32768&&i+l<=32768&&o+s<=32768&&f>=-32768&&u>=-32768&&d<=32768&&m<=32768))return!1;const g=(n?1:0)+.5/t+.125,p=i-f-g,x=o-u-g,E=d-(i+l)-g,h=m-(o+s)-g,v=1+2/t;for(let A=0;A<4;A++){const w=c[e+24+A];if(w===0)continue;const b=1.25*w;if(!(b>0&&b<=32768&&c[e+28+A]===1))return!1;const T=A===0||A===3?p:E,R=A<2?x:h;if(T>b||R>b)continue;const M=Math.max(b-T,0),k=Math.max(b-R,0);if(!(b>v&&M*M+k*k<(b-v)*(b-v)))return!1}return!0}function O_(e,t){if(wl[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(Td(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function Mi(e,t,r){if(t===void 0)return e;const n=Et[e];return vt[e]||n&&(!vt[t]||r.includes(n))?e:t}function Od(e,t){const r=t<0,n=r?-t:t;if(r?Hn[n]:vt[n])return!1;const i=r?Qr:Et,o=i[n]||(i[n]=r?Zf(n):Jf(n));return e.push(o),!0}function zd(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==br)}function a0(e,t){if(t&&e.some(zd))return;const r=e.links;for(;r.length&&!(Od(e,r.shift())&&t););r.length||(e.links=null)}function Gd(e,t,r=!1){if(e<=0)return[];if(uo&&Kn&&Da&&(!ee.pending||ee.prog))return Zr=Ln,Ua=t,yt=[],yt;if(Zr===Ln&&Ua===t){if(yt.length){let b=0;for(let T=0;T<yt.length;T++){const R=yt[T];R&&!R.done&&(yt[b++]=R)}yt.length=b}return!ee.prog&&ee.pending&&!ee.pending.done&&!yt.includes(ee.pending)&&yt.push(ee.pending),yt.links&&a0(yt,r),yt}const n=[];!ee.prog&&ee.pending&&!ee.pending.done&&n.push(ee.pending);let i=!1,o=!1,l=0,s=0,f=!1,u=!1,d=!1,m=!1;const g=b=>{b&&!b.done&&n.push(b)},p=[];let x=0;const E=(b,T=-1)=>{if(vt[b])return;const R=1<<b;l&R||(l|=R,p.push(b)),!(x&R)&&(T<0||!O_(b,T))&&(x|=R)},h=b=>{b>=0&&vt[b]||(r?(n.links||=[]).push(b):Od(n,b))},v=b=>{if(Hn[b])return;const T=1<<b;s&T||(s|=T,h(-b))},A=b=>{kn||(ur||(ur=Ct(ta(),Hf,"adaptive")),d||(d=!0,g(ur))),b&&!Sn&&(dr||(dr=Ct(ta(),Kf,"ad_peak")),m||(m=!0,g(dr)))},w=_.env("INVAR_BLUR_FUSED")!=="0"&&!(Ce&&te===0);for(let b=0;b<e;b++){const T=b*F,R=Math.round(c[T+5]);if(R===12)continue;if(R===14){const k=Math.abs(c[T+7]);if(k>0){const{k:L,sg:S}=vo(k*t,3,!1);L>=1&&v(1),S>.3&&v(2)}continue}const M=c[T+20]|0;if(R===8){E(8);const k=c[T+7]*t;if(k>.25){const{k:S,sg:P}=vo(k,2,!0);S>=1&&v(1),P>.3&&v(2)}const L=M0(b,e);for(let S=b+1;S<=b+L;S++){const P=Math.round(c[S*F+5]);P===5||P===6||P===8||P===9||P===12||P===14||P===15||(c[S*F+20]|0)<0||E(Ri(P)?P:br)}b+=L}else if(R===15)E(4);else if(M<0){if(R===6?E(ec(T),T):E(e0(R)),R===5||R===6){const k=Id(T,R,t);if(k.isDual){v(1);const L=(k.dualWsp>0?k.dualWsp:14)*t/8,S=.75*(1-1/64)/3+1/6,P=Math.sqrt(Math.max(L*L-S,0));k.k===1&&P>=Jl&&w&&v(8),P>.3&&v(6),k.sg>(k.k>0?.55:.3)&&v(2),v(5)}else if(k.isProgressive){(c[T+4]!==0||c[T+24]>0||c[T+25]>0||c[T+26]>0||c[T+27]>0||c[T+44]>0||c[T+45]>0||c[T+46]>0||c[T+47]>0)&&v(3);let L=0;for(let S=1;S<=k.k;S++){v(1);const P=r0(k.sp,S,k.k),Q=L+.75*(1<<2*S-2),q=Math.max(P*P-Q,0),G=Math.sqrt(q)/(1<<S);G>.3&&(w&&G<=p0&&v(7),(!w||G>h0)&&v(2)),L=Math.max(Q,P*P)}v(4)}else{const L=k.isContained&&(c[T+4]!==0||c[T+24]>0||c[T+25]>0||c[T+26]>0||c[T+27]>0||c[T+44]>0||c[T+45]>0||c[T+46]>0||c[T+47]>0);L&&v(3),k.k>=2&&!L&&k.sg>.3&&(k.k>=3||k.sg>=Jl)&&w?(v(8),k.k>=3&&v(1)):k.k>=1&&v(1),k.sg>.3&&v(2)}if(ir>0&&R===6&&c[T+14]<-.5&&!(c[T+7]<=.1&&c[T+11]<.12)){const L=.2126*c[T+8]+.7152*c[T+9]+.0722*c[T+10];A(c[T+11]>=.05&&L<.35)}}}else if(R===6)E(br);else if(M===0&&R===0&&us(b))!Kn&&!f&&(f=!0,$r||($r=Ct(yn,Wf,"rect")),g($r));else{const k=M===0?n0(R,T):e0(R);M===0&&k===16&&zl(T,t)?i=!0:M===0&&k===1&&zl(T,t)?o=!0:E(k,M===0&&k!==ka?T:-1),M===0&&R===0&&!Da&&!u&&(u=!0,jr||(jr=Ct(yn,Xf,"flat")),g(jr))}}for(const b of p)h(x&1<<b?b:Mi(b,wl[b],n));if(i&&!(l&65536)&&h(Mi(16,Sa,n)),o&&!(l&2)&&h(Mi(1,Ef,n)),n.links&&a0(n,!0),!uo){let b=!kn||!Sn;if(!b){for(const T of F_)if(!vt[T]){b=!0;break}}if(!b){for(let T=1;T<=Kr;T++)if(!Hn[T]){b=!0;break}}b||(uo=!0)}return Zr=Ln,Ua=t,yt=n,n}const An=()=>!!(co&&typeof co.COMPLETION_STATUS_KHR=="number"),nc=()=>!!(a&&typeof a.fenceSync=="function"&&typeof a.getSyncParameter=="function"&&a.SYNC_GPU_COMMANDS_COMPLETE===37143&&a.SYNC_STATUS===37140&&a.UNSIGNALED===37144&&a.SIGNALED===37145);function i0(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return a.flush(),Na.push(e),e}catch{}return bo(e,!0),e}function bo(e,t){if(e.sync){try{a.deleteSync(e.sync)}catch{}e.sync=null;const r=Na.indexOf(e);r>=0&&Na.splice(r,1)}e.signaled=!0,e.failed=t}function o0(e){if(!e||e.signaled)return!0;let t;try{t=a.getSyncParameter(e.sync,a.SYNC_STATUS)}catch{}return t===a.UNSIGNALED?!1:(bo(e,t!==a.SIGNALED),!0)}function qd(e){if(An()||!nc()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const i=e[n];i&&!i.done&&!i.fence&&(t||(t=[]),t.push(i))}if(!t)return;const r=i0();for(let n=0;n<t.length;n++)t[n].fence=r}function Xd(e){return!e||e.done?!0:An()?!!a.getProgramParameter(e.p,co.COMPLETION_STATUS_KHR):o0(e.fence)}function z_(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?rc(r.idx):r.postMode!==void 0?t0(r.postMode):r.label==="rect"?Ud():r.label==="flat"?Cd():r.label==="adaptive"?Nd():r.label==="ad_peak"?Bd():r.label==="veil"&&um())}}function Wd(){return!!((An()||nc()&&typeof requestIdleCallback=="function")&&nt<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function Kd(e){return e===0&&Te.nonKhrEligible&&Te.items===jf&&!Ce}function l0(){return!!((An()||nc())&&nt<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!fa&&bn===null)}function Hd(){return!An()&&nc()&&l0()&&typeof a.flush=="function"&&typeof a.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!a.isContextLost()}function Vd(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function G_(){if(!Hd())return null;try{const e=_.renderInfo();if(typeof e=="string"&&Pd.test(e))return Vd();te===0&&Te&&typeof e=="string"&&M_.test(e)&&(Te.nonKhrEligible=!0)}catch{}return null}function wo(){return document.hidden||Uf||Nf||window.closed}function Kt(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function q_(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,Kt(e))};try{const i=globalThis.navigator?.locks;return i?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},tc),i.request(L_,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(wo()||t.done||Xr()?.isContextLost()){Kt(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,tc)}catch{return n()}return new Promise(s=>{r.release=s})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function X_(e,t){const r=e.find(zd);if(!r)return!1;if(!q_(t,r))return!0;const n=r.postMode!==void 0,i=!n&&!r.prepared&&(Yf(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?t0(r.postMode):rc(r.idx,i);if(a.isContextLost())return!1;try{if(o&&Vn&&so&&we&&Yd(r,o,n,i)&&!a.isContextLost()){const l=i0();if(!l.failed)return l.draw=!0,l.vertexOnly=i,t.fence=l,t.started=performance.now(),!0}}catch{}return Ce=null,!1}finally{t.fence||Kt(t)}}function Yd(e,t,r,n,i=!1){let o,l=!0;try{if(a.activeTexture(a.TEXTURE0),i&&!r){if(yr||(yr=dc(a.RGBA8,1,1,!0)),o=yr,!o)return!1;l=!1,a.bindFramebuffer(a.FRAMEBUFFER,o.fb)}else if(o=dc(r?a.RGB10_A2:a.RGBA8,1,1,!0),!o)return!1;a.bindTexture(a.TEXTURE_2D,we),a.bindTexture(a.TEXTURE_2D_ARRAY,Jt);for(let u=1;u<=5;u++)a.activeTexture(a.TEXTURE0+u),a.bindTexture(a.TEXTURE_2D,we);if(a.bindVertexArray(Vn),a.disable(a.SCISSOR_TEST),r){a.disable(a.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Be({t:we,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}a.enable(a.BLEND),a.viewport(0,0,1,1);const s=new Float32Array(F);s.set([0,0,1,1,0,Yf(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),et!==t.p&&(Ht(t.p),et=t.p),im(s);const f=t.u;a.uniform2f(f.u_vp,1,1),a.uniform1f(f.u_scale,1),a.uniform1f(f.u_top,1);try{n&&a.enable(a.RASTERIZER_DISCARD),a.drawArraysInstanced(a.TRIANGLES,0,6,1)}finally{n&&a.disable(a.RASTERIZER_DISCARD),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Yr||we)}return!0}finally{o&&l&&(a.deleteFramebuffer(o.fb),a.deleteTexture(o.t)),rs(),a.bindTexture(a.TEXTURE_2D,null),Pn()}}function Gl(){return er=!0,Ze=!0,jd(te,wr),!1}function jd(e,t){if(V||mr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:i=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(i):0;if(!r)return;const n=r(()=>{Le(e,()=>{if(!(V||wr!==t||mr!==n)){if(mr=0,!a||!Dr||a.isContextLost&&a.isContextLost()){e===0&&Kt(Ce),qt=0,gi=0,$n=!1;return}ou(!0)&&s0()}})});mr=n}function Rt(e,t,r){if(Yn)return;const n=i=>{Le(e,()=>{wr===t&&(Yn=0,La=!1,W_(e,t,i))})};r>0?typeof setTimeout=="function"&&(La=!1,Yn=setTimeout(n,r)):typeof requestIdleCallback=="function"?(La=!0,Yn=requestIdleCallback(n,{timeout:k_})):typeof setTimeout=="function"&&(La=!1,Yn=setTimeout(n,Ai))}function rn(){Te&&(Te.nonKhrEligible=!1),ye&&ye.drawFence&&bo(ye.drawFence,!0),ye=null,Ft=0,Bl(yr,a)}function W_(e,t,r){if(V||!a||!Te||wr!==t||!Wd()||a.isContextLost&&a.isContextLost()){xo();return}const n=!An();if(n){if(!Kd(e)){rn();return}if(mr||er){_i=!1;return}}else if(mr){Rt(e,t,Qf);return}const i=n?Math.min(Te.items.length,Sd):Te.items.length;if(ye&&ye.phase!=="draw"){if(ye.phase==="drawWait"){const d=ye.drawFence;let m=!1;try{m=o0(d)}catch{rn(),xo();return}if(!d||d.failed){rn();return}if(!m){if(++Ft>=Fd){rn();return}Rt(e,t,Ft>=Ld?Dd:Ai);return}ye=null,Ft=0,Te.cursor<i?(jn=typeof requestIdleCallback=="function",Rt(e,t,$f)):Bl(yr,a);return}const u=ye.type==="kind"?Et[ye.idx]:ye.type==="post"?Qr[ye.mode]:ye.peak?dr:ur;if(u&&u===ye.pend&&!u.done){let d=!1;try{d=Xd(u)}catch{rn(),xo();return}if(n&&(!u.fence||u.fence.failed)){rn();return}if(!d){if(++Ft>=Fd){n&&rn();return}Rt(e,t,Ft>=Ld?Dd:Ai);return}if(n&&ye.type==="kind"&&!vt[ye.idx]){ye.phase="draw",Ft=0,jn=typeof requestIdleCallback=="function",Rt(e,t,0);return}}else if(n&&ye.pend?.fence?.failed){rn();return}ye=null,Ft=0,Te.cursor<i&&(jn=typeof requestIdleCallback=="function",Rt(e,t,$f));return}if(jn&&(jn=!1,typeof requestIdleCallback=="function")){Rt(e,t,0);return}const o=u=>{if((Te.retries=(Te.retries||0)+1)>=A_){_i=!1,Te.retries=0;return}Rt(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){Rt(e,t,0);return}if(wo()||r.didTimeout||r.timeRemaining()<R_){o(za);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!Te.checked){try{if(Pd.test(_.renderInfo()))return}catch{return}Te.checked=!0}if(Jr.size||l<Te.wheelUntil){n?o(za):Rt(e,t,za);return}const s=l-Is;if(n&&s<za){o(Math.ceil(za-Math.max(0,s)));return}if(!n&&s>0&&s<Qf){Rt(e,t,Math.ceil(Qf-s));return}if(n&&ye&&ye.phase==="draw"){if(fa){o(za);return}const{idx:u,pend:d}=ye;if(vt[u]||!Et[u]||Et[u]!==d){ye=null,Ft=0,Te.cursor<i?(jn=typeof requestIdleCallback=="function",Rt(e,t,$f)):Bl(yr,a);return}try{const m=rc(u);if(!a||a.isContextLost()){rn();return}if(m&&Vn&&so&&we&&Yd(d,m,!1,!1,!0)&&!a.isContextLost()){const g=i0();if(!g.failed&&g.sync){ye.phase="drawWait",ye.drawFence=g,Ft=0,Te.retries=0,Rt(e,t,Ai);return}}}catch{}rn();return}const f=()=>{if(!n&&typeof a.flush=="function")try{a.flush()}catch{}};for(;Te.cursor<i;){const u=Te.items[Te.cursor++];if(u.type==="kind"){let d=u.idx;if(d===16&&(!vt[Sa]||vt[0]||Et[0]||vt[16]||Et[16])&&(d=0),vt[d]||Et[d])continue;const m=Jf(d);if(Et[d]=m,n){if(qd([m]),!m.fence||m.fence.failed||!m.fence.sync){rn();return}Te.retries=0}else f();ye={type:"kind",idx:d,pend:m},Ft=0,Rt(e,t,Ai);return}else if(u.type==="post"){if(Hn[u.mode]||Qr[u.mode])continue;const d=Zf(u.mode);Qr[u.mode]=d,f(),ye={type:"post",mode:u.mode,pend:d},Ft=0,Rt(e,t,Ai);return}else{if(u.peak?Sn||dr:kn||ur)continue;const d=u.peak?dr=Ct(ta(),Kf,"ad_peak"):ur=Ct(ta(),Hf,"adaptive");f(),ye={type:"ad",peak:u.peak,pend:d},Ft=0,Rt(e,t,Ai);return}}}function s0(){V||!xi||!Te||_i||!Wd()||!An()&&(!Kd(te)||mr||er||Te.cursor>=Sd&&!ye)||(_i=!0,Rt(te,wr,za))}let ql=null;function c0(e){ql&&ql.u.u_img_mips&&a.uniform1i(ql.u.u_img_mips,e>0?e:1)}function Xl(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function ac(){return Ne&&We&&Re&&We===Re[0].fb?$[1]:0}function $d(){return We!=null&&(ar.includes(We)||Re&&We===Re[0].fb)?1:0}function yo(e){const t=rc(e);if(!t)return;ql=t;const r=t.gen!==bt,n=!!t.u.u_ad_cur&&t.adCurSent!==Lr;if(et===t.p&&!r&&!n)return;if(et!==t.p&&(et=t.p,Ht(t.p)),!r){n&&(t.adCurSent=Lr,a.uniform1i(t.u.u_ad_cur,Lr));return}t.gen=bt;const i=t.u,o=en(),l=tn(),s=Tn();i.u_vp&&a.uniform2f(i.u_vp,qa>0?qa:o/s,Xa>0?Xa:l/s),i.u_origin&&a.uniform2f(i.u_origin,ki,Si),i.u_scale&&a.uniform1f(i.u_scale,s),i.u_blur_layer&&a.uniform1i(i.u_blur_layer,$d()),i.u_top&&a.uniform1f(i.u_top,Wa>0?Wa:l-ac()),i.u_map&&a.uniform4fv(i.u_map,dt),i.u_uvc&&a.uniform4fv(i.u_uvc,Je),i.u_gb&&a.uniform4fv(i.u_gb,jl),i.u_shape&&a.uniform4fv(i.u_shape,u0),i.u_rad&&a.uniform4fv(i.u_rad,d0),i.u_n&&a.uniform1i(i.u_n,$l),i.u_through&&a.uniform1f(i.u_through,Ql),i.u_glight&&a.uniform2f(i.u_glight,Math.cos(Fr),Math.sin(Fr)),i.u_ad_box&&a.uniform4fv(i.u_ad_box,Dn),i.u_ad_n&&a.uniform1i(i.u_ad_n,Fo),i.u_ad_cur&&(t.adCurSent=Lr,a.uniform1i(i.u_ad_cur,Lr))}let f0=0;function Qd(){f0||typeof setTimeout!="function"||(f0=setTimeout(()=>{f0=0,Pu()},eh))}function ic(e,t){ga(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let i=0;i<8&&!n;i++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),ga(e),Qd(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function Ga(){if(a=Z.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!a)throw new Error("WebGL2 is required to run this application.");Vf(),co=a.getExtension("KHR_parallel_shader_compile"),Te={items:Ad,cursor:0,checked:!1,wheelUntil:0},Mf=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS)|0||256,Ee=null,Ve=null,mt=!1,or=!1,vt=new Array(wn).fill(null),Hn=new Array(Kr+1).fill(null),uo=!1,Da=null,yl=null,ns=-1,as=-1,Kn=null,El=Tl=Rl=Al=null,kn=null,Sn=null,fo=null,Af=null,ql=null,Bf={},kr={},ia={},yn=Qs(a.VERTEX_SHADER,vd),$r=Ct(yn,Wf,"rect"),jr=Ct(yn,Xf,"flat"),ee=cc(),bt++,et=null,Co(),Ml=null,aa=a.getParameter(a.MAX_TEXTURE_SIZE)|0||2048,Vn=a.createVertexArray(),a.bindVertexArray(Vn),Bs=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,Bs),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,12,0),a.vertexAttribDivisor(0,0),Yr=null,lo=0,so=rm(16,1),a.activeTexture(a.TEXTURE0),Jt=ic(a,Zt),we=a.createTexture(),a.bindTexture(a.TEXTURE_2D,we),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,1,1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)}let ie=null,ra=0,na=0,$e=null,at=null,nn=0,an=0,ki=0,Si=0,qa=0,Xa=0,Wa=0;const oc=4,Jd=8;function K_(e,t){const r=Math.min(t-1,e+Jd+1);for(let n=e+1;n<=r;n++){const i=Math.round(c[n*F+5]);if(i===15)return n>e+1;if(i!==0||c[n*F+20]!==0)return!1}return!1}function Zd(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<F;t++)if(c[e+t]!==0)return!1;return!0}function em(e,t,r=!1){const n=Math.min(t-1,e+Jd+1);for(let i=e+1;i<=n;i++){const o=i*F,l=Math.round(c[o+5]);if(l===15){if(r){for(let s=40;s<F;s++)if(c[o+s]!==0)return-1}return i}if(l!==0&&l!==2||c[o+20]!==0)return-1}return-1}let Ar=[null,null,null,null],ar=[null,null,null,null],Wl=0,Kl=0,Re=null,on=0,ln=0,Mr=null;function tm(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*F;if(c[n+5]!==0&&c[n+5]!==2||c[n+23]!==0||c[n+32]!==0||c[n+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*F*4,(t-e-1)*F)}function H_(e,t,r,n){const i=Mr;if(!i||i.tw!==t||i.th!==r||i.sc!==n||i.sigma!==e.sigma||i.px0!==e.px0||i.py0!==e.py0||i.pb0!==e.pb0||i.w!==e.w||i.h!==e.h||i.blPyW!==on||i.blPyH!==ln||!Re?.[i.k]?.t||i.k!==vo(e.sigma*n,3,!1).k||i.bits.length!==e.bits.length)return!1;for(let o=0;o<i.bits.length;o++)if(i.bits[o]!==e.bits[o])return!1;return!A0()}let aa=2048;function rm(e,t){const r=a.createTexture();return a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),r}const nm=new WeakMap;function Ht(e){a.useProgram(e),Ml=e}function am(e){const t=Ml;if(!t)return;let r=nm.get(t);if(!r){const n=a.getUniformLocation(t,"u_inst");n&&a.uniform1i(n,6),r={loc:a.getUniformLocation(t,"u_base_inst"),sent:-1},nm.set(t,r)}r.loc&&r.sent!==e&&(a.uniform1i(r.loc,e),r.sent=e)}function im(e){a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,so),a.texSubImage2D(a.TEXTURE_2D,0,0,0,16,1,a.RGBA,a.FLOAT,e,0),am(0)}const Ge=new Float32Array(F);function lc(e,t){if(!(Re&&on>=e&&ln>=t)){if(Mr=null,Re&&a)for(const r of Re)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);on=Math.min(Math.max(en(),e),Math.ceil(Math.max(e,on)/256)*256),ln=Math.min(Math.max(tn(),t),Math.ceil(Math.max(t,ln)/256)*256),Re=[];for(let r=0;r<4;r++)Re.push(cn(a.RGBA8,on+(1<<r)-1>>r,ln+(1<<r)-1>>r));Re.push(cn(a.RGBA8,on,ln));for(let r=1;r<4;r++)Re.push(cn(a.RGBA8,Re[r].w,Re[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function V_(e){return e>0?Re[4+e]:Re[4]}function Y_(e,t,r){if(Wl!==t||Kl!==r){if(a)for(let n=0;n<oc;n++)Ar[n]&&(a.deleteTexture(Ar[n]),Ar[n]=null),ar[n]&&(a.deleteFramebuffer(ar[n]),ar[n]=null);else Ar=[null,null,null,null],ar=[null,null,null,null];Wl=t,Kl=r}if(!Ar[e]){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),Ar[e]=n,ar[e]=i}}let ut=Rf(),Eo=0,sn=new Int32Array(256),At=new Int32Array(64),Ka=0,Di=0,Hl=0;const om=new Float32Array(32),lm=new Float32Array(32),j_=new Float32Array(36),Vl=new Float32Array(36);let Yl=0;const dt=new Float32Array(4),Je=new Float32Array(4),jl=new Float32Array(4),u0=new Float32Array(32),d0=new Float32Array(32);let $l=0,Ql=0;function cn(e,t,r){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{t:n,fb:i,w:Math.max(1,t),h:Math.max(1,r),format:e}}const m0=180,Jl=1.5,p0=3.5,sm=32768,h0=1.45,it=16,sc=32,$_=.42,Q_=64,Mn=32,cm=.09,fm=.5;function _0(){const e=[];for(let t=0;t<it;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let kn=null,kr={},Sn=null,ia={},oa=[null,null],la=[null,null],sa=null,Li=null,Fi=0,Ue=_0(),To=0,Sr=0,ca=!1,Ha=0,Ro=0,ir=1,Ao=0,Mo=!1,ko=!1;function cc(){const e=[];for(let t=0;t<Mn;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ee=cc();function J_(){for(const e of ee.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function Z_(){if(!ee.tex[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Mn,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),ee.tex[e]=t,ee.fb[e]=r}ee.cur=0}}function um(){if(ee.prog)return;const e=ee.pending;ee.pending=null;const t=Ti(e||Ct(ta(),Rd,"veil"));if(t){ee.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ee.U[r]=a.getUniformLocation(t,r)}}function g0(e,t){if(ir<0)return;if(ir===0){for(let n=0;n<e;n++){const i=n*F;if(c[i+23]>=0)continue;const o=Math.round(c[i+5]);if(o!==2&&o!==7||!(c[i+6]>0))continue;const l=ee.slots.findIndex(s=>s.who===c[i+6]);l>=0&&(c[i+6]=-(l+1),kt=-1)}return}let r=!1;for(let n=0;n<e;n++){const i=n*F;if(c[i+23]>=0)continue;const o=Math.round(c[i+5]);if(o!==2&&o!==7||c[i+6]===0)continue;if(c[i+6]<0){const f=Math.round(-c[i+6])-1;f>=0&&f<Mn&&(ee.slots[f].seen=t);continue}r=!0;const l=c[i+6];let s=ee.slots.findIndex(f=>f.who===l);if(s<0){let f=1/0;for(let u=0;u<Mn;u++){const d=ee.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<f&&(f=d.seen,s=u)}if(s<0)continue;Object.assign(ee.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ee.slots[s].seen=t,c[i+6]=-(s+1),kt=-1}r&&!tt()&&(!ee.prog&&!ee.pending&&(ee.pending=Ct(ta(),Rd,"veil")),Z_())}function e1(e,t,r,n,i,o,l=null){if(ir<=0||!$e||!ee.tex[0])return;const s=c[e*F+20];let f=!1,u=!1;for(let d=t;d<r;d++){const m=d*F,g=Math.round(c[m+5]);if((g===5||g===6)&&c[m+20]<0&&c[m+20]!==s){if(!l)break;u=!0;continue}if(g!==7||c[m+23]>=0||c[m+6]>=0)continue;const p=l?l[d]:0;if(u?p!==(s|0):p<0)continue;const x=Math.round(-c[m+6])-1;if(x<0||x>=Mn)continue;const E=ee.slots[x];if(E.updated===o)continue;if(!f){if(!ee.prog&&(um(),!ee.prog))return;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,ee.fb[ee.cur]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ee.fb[1-ee.cur]),a.blitFramebuffer(0,0,Mn,1,0,0,Mn,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ee.fb[1-ee.cur]),a.viewport(0,0,Mn,1),a.enable(a.SCISSOR_TEST),Ht(ee.prog),et=ee.prog,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,$e),a.uniform1i(ee.U.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]),a.uniform1i(ee.U.u_prev,1),a.uniform4fv(ee.U.u_map,dt),a.uniform4fv(ee.U.u_uvc,Je),f=!0}const[h,v,A,w]=oo(c,m);a.scissor(x,0,1,1),a.uniform4f(ee.U.u_box,h,v,A,w),a.uniform4f(ee.U.u_ink,c[m+8],c[m+9],c[m+10],1),a.uniform4f(ee.U.u_param,E.isNew?1:0,i,x,cm),a.drawArrays(a.TRIANGLES,0,3),E.isNew?E.settleLeft=0:n?E.settleLeft=fm:E.settleLeft=Math.max(E.settleLeft-i,0),E.isNew=!1,E.updated=o,E.cx=h,E.cy=v,E.hx=A,E.hy=w}return f&&(ee.cur=1-ee.cur),f}function t1(e,t){let r=!1;for(let n=0;n<Mn;n++){const i=ee.slots[n];if(i.who!==0){if(e&&i.seen!==t){Object.assign(i,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}i.settleLeft>0&&(r=!0)}}return r}let Va=0,So=0,Do=0,Lo=0,Dr=!1;const Dn=new Float32Array(it*4);let Fo=0,Lr=0,Po=0,Ya=!1;function r1(){for(let e=0;e<it;e++){const t=Ue[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}To=0,ca=!1,Fo=0,Lr=0}function n1(){if(!oa[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,it,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),oa[e]=t,la[e]=r}Fi=0}}function a1(){if(sa)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_2D,e),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,sc,it),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const t=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,t),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),sa=e,Li=t}function x0(){if(ir<0){Fo=0;return}let e=0;for(let t=0;t<it;t++){const r=Ue[t];r.active?(Dn[t*4]=r.cx,Dn[t*4+1]=r.cy,Dn[t*4+2]=r.hx,Dn[t*4+3]=r.hy,e=t+1):(Dn[t*4]=-1e9,Dn[t*4+1]=-1e9,Dn[t*4+2]=-1e9,Dn[t*4+3]=-1e9)}Fo=e}function dm(e,t,r,n,i,o,l,s=!1,f=null){if(ir<=0||o<0)return[];const u=e*F;if(Math.round(c[u+5])!==6)return[];const m=c[u+23]>0,g=[];if(m){const E=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!E){const v=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];g.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&v<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const E=c[u+20];for(let h=e;h<t&&g.length<it;h++){const v=h*F;if(c[v+20]!==E||Math.round(c[v+5])!==6||c[v+23]>0)continue;const A=c[v+7]<=.1&&c[v+11]<.12;if(!(c[v+14]<-.5)||A)continue;const b=.2126*c[v+8]+.7152*c[v+9]+.0722*c[v+10];g.push({cx:c[v]+c[v+2]*.5,cy:c[v+1]+c[v+3]*.5,hx:Math.max(c[v+2]*.5,1),hy:Math.max(c[v+3]*.5,1),isDark:c[v+11]>=.05&&b<.35?c[v+11]>.42?2:1:0,isInverting:c[v+6]<0?1:0,tintA:Math.min(Math.max(c[v+11],0),1)})}}const p=r&&r.through?1:0,x=[];for(const E of g){let h=-1,v=0,A=!1;for(let R=0;R<it;R++){const M=Ue[R];if(M.active&&M.seenSerial===l&&M.isDark>0==E.isDark>0&&Math.hypot(E.cx-M.cx,E.cy-M.cy)<=2){h=R,(M.isDark!==E.isDark||M.isInverting!==E.isInverting||Math.abs(M.tintA-E.tintA)>.002||M.through!==p)&&(M.isDark=E.isDark,M.isInverting=E.isInverting,M.tintA=E.tintA,M.through=p,A=!0);break}}if(h<0){let R=Q_+.001;for(let k=0;k<it;k++){const L=Ue[k];if(!L.active||L.seenSerial===l||L.isDark>0!=E.isDark>0)continue;const S=Math.hypot(E.cx-L.cx,E.cy-L.cy);S<=R&&(R=S,h=k)}if(h<0){for(let L=0;L<it;L++)if(!Ue[L].active){h=L;break}if(h<0){let L=1/0;for(let S=0;S<it;S++)Ue[S].seenSerial!==l&&Ue[S].seenSerial<L&&(L=Ue[S].seenSerial,h=S);h<0&&(h=0)}v=1;const k=Ue[h];k.active=!0,k.isDark=E.isDark,k.isInverting=E.isInverting,k.through=p,k.tintA=E.tintA,k.lastBd=null,k.settleLeft=0,k.updatedSerial=0}else(Ue[h].isDark!==E.isDark||Ue[h].isInverting!==E.isInverting||Math.abs(Ue[h].tintA-E.tintA)>.002||Ue[h].through!==p)&&(Ue[h].isDark=E.isDark,Ue[h].isInverting=E.isInverting,Ue[h].through=p,Ue[h].tintA=E.tintA,A=!0);const M=Ue[h];M.cx=E.cx,M.cy=E.cy,M.hx=E.hx,M.hy=E.hy,M.seenSerial=l}const w=Ue[h];if(!v&&!A&&w.updatedSerial===l)continue;const b=f&&w.lastKey?f!==w.lastKey:w.lastBd!==i,T=n||A||!s&&b;w.lastKey=f,(v||T||w.settleLeft>0)&&(v||w.tintA>=.88?w.settleLeft=0:T?w.settleLeft=$_:w.settleLeft=Math.max(0,w.settleLeft-o),w.lastBd=i,w.updatedSerial=l,x.push({sid:h,isNew:v,isDark:w.isDark,isInverting:w.isInverting,through:w.through,tintA:w.tintA,cx:w.cx,cy:w.cy,hx:w.hx,hy:w.hy}))}return x}function mm(e,t,r,n,i){let o=i?0:Lr;if(ir>=0&&e<t){const l=e*F;if(Math.round(c[l+5])===6){const s=c[l+23]>0,f=s?e+1:t;for(let u=e;u<f;u++){const d=u*F;if(Math.round(c[d+5])!==6||!s&&c[d+23]>0)continue;const m=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||m)continue;const g=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],p=c[d+11]>=.05&&g<.35?c[d+11]>.42?2:1:0,x=s?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,E=s?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let h=-1;for(let v=0;v<it;v++){const A=Ue[v];if(A.active&&(ir===0||A.seenSerial===n)&&A.isDark>0==p>0&&Math.hypot(x-A.cx,E-A.cy)<=2){h=v;break}}if(h>=0){for(let v=0;v<it;v++)o&1<<v&&Ue[v].active&&Math.hypot(x-Ue[v].cx,E-Ue[v].cy)<=2&&(o&=~(1<<v));o|=1<<h}}}}return o!==Lr?(Lr=o,!0):!1}function i1(e,t){if(!e.length||!$e||!Nd())return;n1();const r=Fi,n=1-r,i=e.some(l=>l.isDark>0);a.disable(a.BLEND),a.disable(a.SCISSOR_TEST);let o=!1;if(i&&Bd()){a1(),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.bindFramebuffer(a.FRAMEBUFFER,Li),a.viewport(0,0,sc,it),a.enable(a.SCISSOR_TEST),Ht(Sn),et=Sn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,$e),a.uniform1i(ia.u_bd,0),a.uniform4fv(ia.u_map,dt),a.uniform4fv(ia.u_uvc,Je);for(const l of e)l.isDark<=0||(a.scissor(0,l.sid,sc,1),a.uniform4f(ia.u_box,l.cx,l.cy,l.hx,l.hy),a.drawArrays(a.TRIANGLES,0,3));a.disable(a.SCISSOR_TEST),o=!0}a.bindFramebuffer(a.READ_FRAMEBUFFER,la[r]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,la[n]),a.blitFramebuffer(0,0,it,1,0,0,it,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,la[n]),a.viewport(0,0,it,1),a.enable(a.SCISSOR_TEST),Ht(kn),et=kn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,$e),a.uniform1i(kr.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,oa[r]),a.uniform1i(kr.u_prev,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,o&&sa?sa:we),a.uniform1i(kr.u_peak,2),a.uniform4fv(kr.u_map,dt),a.uniform4fv(kr.u_uvc,Je);for(const l of e)a.scissor(l.sid,0,1,1),a.uniform4f(kr.u_box,l.cx,l.cy,l.hx,l.hy),a.uniform4f(kr.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),a.drawArrays(a.TRIANGLES,0,3);a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.activeTexture(a.TEXTURE0),Fi=n}function v0(){if(nt>=0)return 1/60;const e=performance.now()/1e3,t=To>0?Math.min(Math.max(e-To,0),.1):1/60;return To=e,t}function b0(e){if(Ha||nt>=0||fa)return;Ha=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{Le(e,()=>{if(Ha=0,!(V||!ca&&!Wc()||Va<=0)&&!(mr||er)){if(e===0?Zn:ae[e]?.pending){b0(e);return}Ut=!0,Ze=!1,Mt=[],tt()?Pe.backend.presentFromCache():ou(!0)}})})}function w0(e,t){let r=!1;for(let n=0;n<it;n++){const i=Ue[n];if(i.active){if(e&&i.seenSerial!==t){i.active=!1,i.settleLeft=0,i.lastBd=null;continue}i.settleLeft>0&&(r=!0)}}t1(e,t)&&(r=!0),ca=r,r&&b0(te)}function pm(){for(const e of ut)e.valid=!1,e.refs=null;if(ze&&ze.glassSlots)for(let e=0;e<ze.glassSlots.length;e++)ze.glassSlots[e].valid=!1,ze.glassSlots[e].refs=null}function Zl(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*F+20]===t)return!0;return!1}function es(e){const t=Math.fround(e);for(let r=0;r<Hr;r++)Zl(ut[r],t)&&(ut[r].valid=!1,ut[r].refs=null);if(ze&&ze.glassSlots)for(let r=0;r<ze.glassSlots.length;r++)Zl(ze.glassSlots[r],t)&&(ze.glassSlots[r].valid=!1,ze.glassSlots[r].refs=null);if(Jn)for(let r=0;r<rt;r++){const n=ae[r];if(!(!n||r===te)){if(n.glassSlots)for(let i=0;i<Hr;i++)Zl(n.glassSlots[i],t)&&(n.glassSlots[i].valid=!1,n.glassSlots[i].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let i=0;i<n.wgpuWin.glassSlots.length;i++)Zl(n.wgpuWin.glassSlots[i],t)&&(n.wgpuWin.glassSlots[i].valid=!1,n.wgpuWin.glassSlots[i].refs=null)}}}function Co(e=!1){ie=null,ra=0,na=0,$e=null,at=null,nn=0,an=0,ki=0,Si=0,qa=0,Xa=0,Wa=0,Ar=[null,null,null,null],ar=[null,null,null,null],Wl=0,Kl=0,Re=null,on=0,ln=0,Mr=null;for(let t=0;t<Hr;t++){const r=ut[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}oa=[null,null],la=[null,null],sa=null,Li=null,Fi=0,pm(),r1(),e||(ee.tex=[null,null],ee.fb=[null,null],ee.cur=0,J_(),Dr=!1)}function hm(e=!1){if(ie&&a)for(const t of ie)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(at&&a)for(const t of at)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(Mr=null,Re&&a)for(const t of Re)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(a){for(let t=0;t<oc;t++)Ar[t]&&a.deleteTexture(Ar[t]),ar[t]&&a.deleteFramebuffer(ar[t]);for(let t=0;t<Hr;t++){const r=ut[t];r.bt&&(a.deleteFramebuffer(r.bfb),a.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)la[t]&&a.deleteFramebuffer(la[t]),oa[t]&&a.deleteTexture(oa[t]),!e&&ee.fb[t]&&a.deleteFramebuffer(ee.fb[t]),!e&&ee.tex[t]&&a.deleteTexture(ee.tex[t]);Li&&a.deleteFramebuffer(Li),sa&&a.deleteTexture(sa)}Co(e)}function fc(){if(Yl++,Ya){if(Te&&Te.items!==jf&&(Te.items=jf,Te.cursor=0),Po=0,a)for(let e=0;e<Hr;e++){const t=ut[e];t.bt&&Yl-t.lastFrame>=m0&&(a.deleteFramebuffer(t.bfb),a.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Po<m0&&++Po===m0&&(ie||ut.some(e=>e.bt))&&hm();Ya=!1}function o1(){for(let e=0;e<rt;e++){const t=ae[e];!t||e!==0&&t.closed||Le(e,()=>{hm(e===0&&Ce&&er&&Dr),Po=0,Ee&&a&&(a.deleteTexture(Ee.t),a.deleteFramebuffer(Ee.fb)),Ve&&a&&(a.deleteTexture(Ve.t),a.deleteFramebuffer(Ve.fb)),Ee=null,Ve=null,mt=!1,or=!1})}mn.length>F*8192&&(mn=new Float32Array(0)),sn.length>4096&&(sn=new Int32Array(256)),Me.kind.length>16384&&_1(),c.length>F*8192&&!(te===0&&Ce&&er)&&(c=new Float32Array(F*4096))}function y0(){Ce&&(Kt(Ce),Le(0,()=>{Il(),qt=0,$n=!1}))}function E0(){Le(0,()=>{qt>0&&($n=!0)})}function T0(){!Ce||wo()||Le(0,()=>{!er||!Dr||!a||a.isContextLost()||(Ce.fence&&(Ce.started=performance.now()),jd(0,wr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)E0(),y0(),o1();else{T0();for(const e of Ae.values())e.kind===1&&e.doc===document&&e.videoDirty&&Xc(e)}}),document.addEventListener("freeze",()=>{Nf=!0,E0(),y0()}),document.addEventListener("resume",()=>{Nf=!1,T0()}),window.addEventListener("pagehide",e=>{Uf=!0,E0(),y0(),Ce&&!e.persisted&&Le(0,()=>Ol(Na))}),window.addEventListener("pageshow",()=>{Uf=!1,T0()});function _m(e,t){if(!(ie&&ra>=e&&na>=t)){if(ie)for(const r of ie)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);ra=Math.min(Math.max(en(),e),Math.max(512,Math.ceil(Math.max(e,ra)/256)*256)),na=Math.min(Math.max(tn(),t),Math.max(512,Math.ceil(Math.max(t,na)/256)*256)),ie=[];for(let r=0;r<4;r++)ie.push(cn(r===0?a.RGBA8:a.RGB10_A2,ra+(1<<r)-1>>r,na+(1<<r)-1>>r));ie.push(cn(a.RGB10_A2,ra,na));for(let r=1;r<4;r++)ie.push(cn(a.RGB10_A2,ie[r].w,ie[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function ts(e){return e>0?ie[4+e]:ie[4]}function l1(e,t){return!e||e.fb==null||!a||typeof a.invalidateFramebuffer!="function"||Jh()?!1:t?!!(Re&&Re.includes(e)):!!(ie&&e!==ie[0]&&ie.includes(e))}function gm(e,t){if(at&&nn>=e&&an>=t)return;if(at)for(const l of at)a.deleteTexture(l.t),a.deleteFramebuffer(l.fb);const r=Math.max(en(),2048),n=Math.max(tn(),2048),i=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));nn=Math.max(i,nn),an=Math.max(o,an),at=[cn(a.RGBA8,nn,an),cn(a.RGBA8,nn+1>>1,an+1>>1),cn(a.RGBA8,nn+3>>2,an+3>>2),cn(a.RGBA8,nn,an)],a.bindFramebuffer(a.FRAMEBUFFER,null)}function Be(e,t,r,n,i,o,l,s,f,u,d=!1,m=null){const g=t0(l);if(!g)return!1;et!==g.p&&(et=g.p,Ht(g.p));const p=g.u;return a.bindFramebuffer(a.FRAMEBUFFER,n.fb),l1(n,d)&&a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),d&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.viewport(0,0,i,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e.t),p.u_a&&a.uniform4f(p.u_a,1/e.w,1/e.h,l,s),p.u_b&&a.uniform4f(p.u_b,(t-.5)/e.w,(r-.5)/e.h,f,u),m&&p.u_c&&a.uniform4fv(p.u_c,m),a.drawArrays(a.TRIANGLES,0,3),!0}function rs(){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)}let Ee=null,Ve=null,mt=!1,We=null,ns=-1,as=-1,fa=!1,Mt=[],Ze=!1,Ut=!1,fn=!1,Vt=!1,Ne=!1,or=!1,Pi=0,Ci=0,Uo=0,No=0,ja=0,$a=0;const $=[0,0,0,0];let Fr=0;function R0(e=!1){if(ze&&(ze.cvOk=!1,ze.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function xm(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==Fr&&(Fr=t,bt++,mt=!1,R0(!1))}function vm(e,t,r,n){Ut=!0,r<0||n<0?Ze=!0:r>0&&n>0&&Mt.push([e,t,r,n])}function bm(e,t,r,n,i,o){const l=i|0,s=o|0;if(!(l===0&&s===0)){if(Ut=!0,or){Ze=!0,or=!1;return}or=!0,Pi=e,Ci=t,Uo=r,No=n,ja=l,$a=s}}function s1(){const e=Z.width,t=Z.height,r=e*4,n=new Uint8Array(r*t),i=new Uint8Array(r*t);a.readPixels(0,0,e,t,a.RGBA,a.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)i.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:i}}function c1(){const e=a.getExtension("WEBGL_debug_renderer_info");return e?a.getParameter(e.UNMASKED_RENDERER_WEBGL):a.getParameter(a.RENDERER)}function f1(e){return e===11?ul:e!==10||(fl=a.getExtension("WEBGL_lose_context"),!fl)?!1:(ul=!1,fl.loseContext(),!0)}function A0(){return!a||typeof a.isContextLost=="function"&&a.isContextLost()}const uc={kind:"webgl2",info:c1,readCanvasRgba:s1,drive:f1,present:X1,canPresentQuiet:Tp,renderDirty:vm,renderScrollShift:bm,glassLightAngle:xm,isLost:A0};let Ke=uc;_.backendKind=()=>ne,_.backendInfo=()=>{let e="";if(ne==="webgpu"||ne==="webgl2"&&a)try{e=String(Ke.info()??"")}catch{e=""}return{backend:ne,requested:qs(),fallbackReason:Se,renderer:e}},_.glassLightAngle=e=>Ke.glassLightAngle(e),_.renderDirty=(e,t,r,n)=>Ke.renderDirty(e,t,r,n),_.renderScrollShift=(e,t,r,n,i,o)=>Ke.renderScrollShift(e,t,r,n,i,o);function wm(e,t,r){const n=Ut,i=Ze,o=Mt;if(Ut=!1,Ze=!1,Mt=[],!n||i||!e||fn)return null;const l=Z.width,s=Z.height,f=[];for(let u=0;u<o.length;u++){const[d,m,g,p]=o[u];if(d*ue>=l||m*ue>=s||(d+g)*ue<=0||(m+p)*ue<=0)continue;const x=Math.max(0,Math.floor(d*ue)-1),E=Math.max(0,Math.floor(m*ue)-1),h=Math.min(l,Math.ceil((d+g)*ue)+1),v=Math.min(s,Math.ceil((m+p)*ue)+1);h>x&&v>E&&(f.push([x,s-v,h-x,v-E]),t&&u>=r&&t.push([x,s-v,h,s-E]))}return f}function dc(e,t,r,n){let i,o;try{if(i=a.createTexture(),!i)return null;if(a.bindTexture(a.TEXTURE_2D,i),a.texStorage2D(a.TEXTURE_2D,1,e,t,r),o=a.createFramebuffer(),o&&(a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),!n||a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))return{t:i,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&a.deleteFramebuffer(o),i&&a.deleteTexture(i),null}function u1(e=!1){const t=Z.width,r=Z.height;if(Ee&&Ee.w===t&&Ee.h===r||(Ee&&(a.deleteTexture(Ee.t),a.deleteFramebuffer(Ee.fb)),Ve&&(a.deleteTexture(Ve.t),a.deleteFramebuffer(Ve.fb),Ve=null),Ee=null,mt=!1,!(t>0&&r>0)))return;const n=te===0&&Ce;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}Ee=dc(a.RGBA8,t,r,e),e&&!Ee&&(n.failedCanvas={w:t,h:r})}function d1(){const e=Z.width,t=Z.height;Ve&&Ve.w===e&&Ve.h===t||(Ve&&(a.deleteTexture(Ve.t),a.deleteFramebuffer(Ve.fb)),Ve=null,e>0&&t>0&&(Ve=dc(a.RGBA8,e,t,!0)))}function mc(){return!(Xt>0)||!(Tt>0)||!(ue>0)||Math.abs(Xt*ue-Z.width)>=.5||Math.abs(Tt*ue-Z.height)>=.5}function is(e,t,r,n,i,o,l){let s=!0;for(;s&&r>e&&n>t;){s=!1;for(let f=0;f<l.length&&r>e&&n>t;f++){const u=l[f];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=n&&u[1]<n&&(n=u[1],s=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&n>t&&a.blitFramebuffer(e+i,t+o,r+i,n+o,e,t,r,n,a.COLOR_BUFFER_BIT,a.NEAREST)}function m1(e,t,r){const n=Z.width,i=Z.height;if(!(n>0&&i>0)||mc())return!1;const o=Math.max(0,Math.ceil(Pi*ue-1e-6)),l=Math.max(0,Math.ceil(Ci*ue-1e-6)),s=Math.min(n,Math.floor((Pi+Uo)*ue+1e-6)),f=Math.min(i,Math.floor((Ci+No)*ue+1e-6)),u=s-o,d=f-l,m=Math.abs(ja),g=Math.abs($a);if(u<=0||d<=0||m===0&&g===0||m>=u||g>=d)return!1;const p=[];for(let R=0;R<r.length;R++){const M=r[R],k=Math.max(0,M[0]),L=Math.max(0,M[1]),S=Math.min(n,M[0]+M[2]),P=Math.min(i,M[1]+M[3]);S>k&&P>L&&p.push([k,L,S,P])}const x=i-f,E=i-l,h=ja,v=-$a;a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,t),x>0&&is(0,0,n,x,0,0,p),E<i&&is(0,E,n,i,0,0,p),o>0&&is(0,x,o,E,0,0,p),s<n&&is(s,x,n,E,0,0,p);const A=Math.max(o,o+h),w=Math.min(s,s+h),b=Math.max(x,x+v),T=Math.min(E,E+v);return w>A&&T>b&&is(A,b,w,T,-h,-v,p),a.bindFramebuffer(a.FRAMEBUFFER,t),!0}function Ui(e,t,r,n=null,i=!1){const o=e*F,l=Math.round(c[o+5]),s=Tn(),f=Id(o,l,s),{isContained:u,isProgressive:d,blur:m,dualW:g,isDual:p,dualWsp:x,sp:E,k:h,sg:v}=f,A=l===6&&c[o+23]>0,w=l===6&&!A,b=l===6&&Math.abs(c[o+7])<.01&&c[o+11]>.005&&c[o+11]<.31?2.2:1;let T=u||d?0:3*m+(l===6?c[o+21]*b*(1+Math.abs(c[o+22]))+Math.max(c[o+23],0):0)+2,R=1e9,M=1e9,k=-1e9,L=-1e9,S=0;i||(om.fill(0),lm.fill(0));const P=om,Q=lm;for(let B=e;B<t;B++){const z=B*F;let j=Math.max(c[z],c[z+16]),J=Math.max(c[z+1],c[z+17]),me=Math.min(c[z]+c[z+2],c[z+18]),fe=Math.min(c[z+1]+c[z+3],c[z+19]);if(l===6){const he=Math.max(w?c[z+23]:c[o+23],0)+(w&&c[z+23]<-.5?8:0);if(j=c[z]-he,J=c[z+1]-he,me=c[z]+c[z+2]+he,fe=c[z+1]+c[z+3]+he,!i&&A&&S<8){for(let _e=0;_e<4;_e++)P[S*4+_e]=c[z+_e];if(Math.max(Math.abs(c[z+36]),Math.abs(c[z+37]),Math.abs(c[z+38]),Math.abs(c[z+39]))>0)for(let _e=0;_e<4;_e++)Q[S*4+_e]=c[z+36+_e];else for(let _e=0;_e<4;_e++)Q[S*4+_e]=c[z+4];S++}if(w){const _e=3*m+c[z+21]*b*(1+Math.abs(c[z+22]))+Math.max(c[z+23],0)+2;_e>T&&(T=_e)}}else l===5&&c[z+21]===0&&c[z+22]===0&&c[z+23]<-.5&&c[z+23]>-2.5&&(j=Math.max(c[z]-8,c[z+16]),J=Math.max(c[z+1]-8,c[z+17]),me=Math.min(c[z]+c[z+2]+8,c[z+18]),fe=Math.min(c[z+1]+c[z+3]+8,c[z+19]));R=Math.min(R,j),M=Math.min(M,J),k=Math.max(k,me),L=Math.max(L,fe)}const q=Bo(r),G=(l===5||w)&&c[o+20]<0?q.tidAt.get(c[o+20]):null;for(let B=0;G&&B<G.length;B++){const z=G[B];if(z<t)continue;const j=z*F;if(w){const J=Math.max(c[j+23],0)+(c[j+23]<-.5?8:0);R=Math.min(R,c[j]-J),M=Math.min(M,c[j+1]-J),k=Math.max(k,c[j]+c[j+2]+J),L=Math.max(L,c[j+1]+c[j+3]+J);{const me=3*m+c[j+21]*b*(1+Math.abs(c[j+22]))+Math.max(c[j+23],0)+2;me>T&&(T=me)}}else{const J=c[j+21]===0&&c[j+22]===0&&c[j+23]<-.5&&c[j+23]>-2.5?8:0;R=Math.min(R,Math.max(c[j]-J,c[j+16])),M=Math.min(M,Math.max(c[j+1]-J,c[j+17])),k=Math.max(k,Math.min(c[j]+c[j+2]+J,c[j+18])),L=Math.max(L,Math.min(c[j+1]+c[j+3]+J,c[j+19]))}}let H=R,X=M,U=k,O=L;d&&([H,X,U,O]=I_(o,m,[H,X,U,O]));for(let B=t;B<r;){const z=B*F,j=Math.round(c[z+5]);if(j===8){let J=Math.round(c[z+12]);J<0&&(J=0),B+1+J>r&&(J=r-B-1),B+=1+J;continue}if((j===5||j===6)&&c[z+20]<0&&c[z+20]!==c[o+20])break;if((j===2||j===7||j===10||j===11||j===18)&&c[z+23]<0&&(!n||n[B]>=0)){let J,me,fe,he;j===2||j===7?[J,me,fe,he]=oo(c,z):j===10?(J=c[z]+c[z+2]*.5,me=c[z+1]+c[z+3]*.5,fe=he=Math.max(-c[z+23]*.5,1)):(J=c[z]+c[z+2]*.5+c[z+6],me=c[z+1]+c[z+3]*.5+c[z+7],fe=he=Math.max(-c[z+23]*.5,1)),H=Math.min(H,J-fe),X=Math.min(X,me-he),U=Math.max(U,J+fe),O=Math.max(O,me+he)}B++}const Y=en(),K=tn(),re=Math.max(0,Math.floor((H-T)*s)),de=Math.min(Y,Math.ceil((U+T)*s)),se=Math.max(0,K-Math.ceil((O+T)*s)),ce=Math.min(K,K-Math.floor((X-T)*s));if(de<=re||ce<=se||k<=R||L<=M)return null;if(i)return{px0:re,pb0:se,w:de-re,h:ce-se,top:K};if(Ne&&(de<=$[0]||$[0]+$[2]<=re||ce<=$[1]||$[1]+$[3]<=se))return null;const ke=de-re,y=ce-se,D=(u||d)&&(c[o+4]!==0||[24,25,26,27,44,45,46,47].some(B=>c[o+B]>0));let W=null;if(D){W=j_,W.set([re/s,(K-se)/s,1/s,-1/s],0),W.set([c[o],c[o+1],c[o]+c[o+2],c[o+1]+c[o+3]],4),d&&(W[4]=Math.min(W[4],H),W[5]=Math.min(W[5],X),W[6]=Math.max(W[6],U),W[7]=Math.max(W[7],O));for(let B=0;B<4;B++)W[8+B]=c[o+36+B],W[12+B]=c[o+(c[o+24]>0||c[o+25]>0||c[o+26]>0||c[o+27]>0?60:16)+B],W[16+B]=c[o+24+B],W[20+B]=c[o+28+B],W[24+B]=c[o+40+B],W[28+B]=c[o+44+B],W[32+B]=c[o+48+B]}const I=d?[c[o+52],c[o+53],c[o+54],c[o+55]]:null,oe=d?[c[o+56],c[o+57],c[o+58],c[o+59]]:null;let le=0,pe=0,lt=ke,Gn=y;if(d){let B=Math.floor(R*s)-re-2,z=K-Math.ceil(L*s)-se-2,j=Math.ceil(k*s)-re+2,J=K-Math.floor(M*s)-se+2;B<0&&(B=0),z<0&&(z=0),j>ke&&(j=ke),J>y&&(J=y),j<=B&&(B=0,j=ke),J<=z&&(z=0,J=y),le=B,pe=z,lt=j-B,Gn=J-z}let qn=!1;if(l===6){const B=H-T,z=X-T,j=U+T,J=O+T;for(let me=0;me<q.holesN;me++){const fe=q.holes[me];if(fe>=e)break;if(q.kind[fe]!==9)continue;const he=fe*F,_e=Math.max(c[he],c[he+16]),st=Math.max(c[he+1],c[he+17]),Ot=Math.min(c[he]+c[he+2],c[he+18]),ge=Math.min(c[he+1]+c[he+3],c[he+19]);if(_e<Ot&&st<ge&&_e<j&&B<Ot&&st<J&&z<ge){qn=!0;break}}}return{px0:re,pb0:se,w:ke,h:y,top:K,k:h,contained:D,progressive:d,dualScale:p,dualW:g,dualWsp:x,n:S,through:qn,sg:v,sp:E,fade:I,fadex:oe,visX:le,visY:pe,visW:lt,visH:Gn,gb:[R-2,M-2,k+2,L+2],shape:P,rad:Q,edge:W}}function M0(e,t){let r=Math.round(c[e*F+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function k0(e){return e===8||e===14||e===15}function ym(e,t,r,n,i=null,o=null,l=null){if(!e||!e.length||t<=0)return;const s=en(),f=tn(),u=[],d=Ne;Ne=!1,Fn.clear();const m=new Set;let g=t,p=0,x=0;for(;g>0&&Math.round(c[(g-1)*F+5])===12;)g--;for(let h=0;h<g;){const v=Math.round(c[h*F+5]),A=c[h*F+20]|0;if(v===12){h++;continue}if(k0(v)&&(x=0),v===8){h+=1+M0(h,g);continue}if(v===14||v===15){v===14?p++:p&&p--,h++;continue}if(A>=0||A===x){h++;continue}const w=c[h*F+20];m.has(w)?Fn.set(w,null):m.add(w);let b=h+1;for(;b<g&&(c[b*F+20]|0)===A&&Math.round(c[b*F+5])===v;)b++;x=A;const T=Ui(h,b,t,r,!0);if(T){i&&!p&&(v===5||v===6)&&i.set(h,{end:b,m:T});const R=[Math.max(0,T.px0-1),Math.max(0,T.pb0-1),Math.min(s,T.px0+T.w+1),Math.min(f,T.pb0+T.h+1)],M=n&&!p&&(v===5||v===6)&&!o?.some(k=>R[0]<k[2]&&R[2]>k[0]&&R[1]<k[3]&&R[3]>k[1]);u.push({start:h,end:b,box:R,probe:M,hit:!1})}h=b}let E;do{E=!1;for(const h of e){let v=h[0],A=h[1],w=v+h[2],b=A+h[3];for(const T of u){const R=T.box;if(!(v>=R[2]||w<=R[0]||A>=R[3]||b<=R[1])){if(T.probe){T.probe=!1;const M=Ui(T.start,T.end,t,r),k=D0(T.start,t,g,M,r)&&(l?l(M,n,T.start):Dm(M,n,T.start));k&&(l?k.tex:k.bt)&&(Bi.has(k)||Bi.size<Hr-Fm-1)?(Bi.add(k),ss.set(T.start,k),cs(T.start,k),T.hit=!0):cs(T.start,null)}T.hit||(v>R[0]||A>R[1]||w<R[2]||b<R[3])&&(v=Math.min(v,R[0]),A=Math.min(A,R[1]),w=Math.max(w,R[2]),b=Math.max(b,R[3]),E=!0)}}h[0]=v,h[1]=A,h[2]=w-v,h[3]=b-A}for(let h=0;h<e.length;h++){const v=e[h];let A=v[0],w=v[1],b=A+v[2],T=w+v[3];for(let R=h+1;R<e.length;){const M=e[R],k=M[0],L=M[1],S=k+M[2],P=L+M[3];A<=S&&k<=b&&w<=P&&L<=T?(A=Math.min(A,k),w=Math.min(w,L),b=Math.max(b,S),T=Math.max(T,P),v[0]=A,v[1]=w,v[2]=b-A,v[3]=T-w,e.splice(R,1),E=!0):R++}}}while(E);Ne=d}function S0(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function Em(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ie[4]:e.dualScale&&e.sg<=t?ts(e.k):ie[e.k]}function p1(e,t,r,n){const[i,o]=S0(e),l=e.progressive?0:e.k,s=1<<l,f=Tn();for(let u=0;u<4;u++)jl[u]=e.gb[u];u0.set(e.shape),d0.set(e.rad),$l=e.n,Ql=e.through?1:0,$e=t,dt[0]=f/s/r,dt[1]=-f/s/n,dt[2]=-e.px0/s/r,dt[3]=(e.top-e.pb0)/s/n,e.progressive?(Je[0]=(e.visX+.5)/r,Je[1]=(e.visY+.5)/n,Je[2]=(e.visX+e.visW-.5)/r,Je[3]=(e.visY+e.visH-.5)/n):(Je[0]=.5/r,Je[1]=.5/n,Je[2]=(i[l]-.5)/r,Je[3]=(o[l]-.5)/n)}function Tm(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const i=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),s=.5+i,f=o+l,u=i/s,d=(2*o+3*l)/Math.max(f,1e-6),m=.5/(s+f);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=f*m,r[5]=s*m,r[6]=s*m,r[7]=f*m,r[17]=1}else{const i=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=i&&o<7;l+=2,o++){const s=Math.exp(l*l*n),f=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*s+(l+1)*f)/(s+f),r[o*2+1]=s+f}r[16]=o}}function h1(e){const t=e.w,r=e.h,n=e.k,i=e.contained,o=_.env("INVAR_BLUR_FUSED")!=="0"&&!(Ce&&te===0);_m(t,r),a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,We),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ie[0].fb),a.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST),rs();const[l,s]=S0(e);if(e.dualScale){if(!Be(ie[0],l[0],s[0],ie[1],l[1],s[1],1,0,0,0))return;const u=(e.dualWsp>0?e.dualWsp:14)*Tn()/8,d=.75*(1-1/64)/3+1/6,m=Math.sqrt(Math.max(u*u-d,0));if(n===1&&m>=Jl&&o){if(!Be(ie[1],l[1],s[1],ie[3],l[3],s[3],8,0,0,0))return}else for(let A=2;A<=3;A++)if(!Be(ie[A-1],l[A-1],s[A-1],ie[A],l[A],s[A],1,0,0,0))return;if(m>.3){const A=ts(3);if(!Be(ie[3],l[3],s[3],A,l[3],s[3],6,m,1,0)||!Be(A,l[3],s[3],ie[3],l[3],s[3],6,m,0,1))return}const g=Vl;g.fill(0);const p=1<<3-n,x=ie[3].w,E=ie[3].h;g[16]=(l[3]-.5)/x,g[17]=(s[3]-.5)/E,g[18]=1-e.dualW,g[19]=n>0?.277:0,g[20]=1/(p*x),g[21]=1/(p*E),g[22]=1/x,g[23]=1/E;const h=n>0?.55:.3,v=ts(n);if(e.sg>h){if(!Be(ie[n],l[n],s[n],v,l[n],s[n],2,e.sg,1,0))return;a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),Be(v,l[n],s[n],ie[n],l[n],s[n],5,e.sg,0,1,!1,g)}else a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),Be(ie[n],l[n],s[n],v,l[n],s[n],5,0,0,0,!1,g);rs();return}if(e.progressive){if(i){if(!Be(ie[0],t,r,ie[4],t,r,3,0,0,0,!1,e.edge))return;a.bindFramebuffer(a.READ_FRAMEBUFFER,ie[4].fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ie[0].fb),a.blitFramebuffer(0,0,t,r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)}let f=0;for(let m=1;m<=n;m++){const g=r0(e.sp,m,n),p=f+.75*(1<<2*m-2),x=Math.max(g*g-p,0),E=Math.sqrt(x)/(1<<m),h=l[m]*s[m]<=sm,v=o&&E>.3&&(h?E<=p0:E<=h0),A=ts(m);if(v){if(!Be(ie[m-1],l[m-1],s[m-1],A,l[m],s[m],1,0,0,0)||(Tm(E,!h,Vl),!Be(A,l[m],s[m],ie[m],l[m],s[m],7,E,0,0,!1,Vl)))return}else if(!Be(ie[m-1],l[m-1],s[m-1],ie[m],l[m],s[m],1,0,0,0)||E>.3&&(!Be(ie[m],l[m],s[m],A,l[m],s[m],2,E,1,0)||!Be(A,l[m],s[m],ie[m],l[m],s[m],2,E,0,1)))return;f=Math.max(p,g*g)}const u=Tn(),d=Vl;d.fill(0),d[0]=e.px0/u,d[1]=(e.top-e.pb0)/u,d[2]=1/u,d[3]=-1/u;for(let m=0;m<4;m++)d[4+m]=e.fade[m],d[8+m]=e.fadex[m];d[12]=e.sp,d[13]=n;for(let m=0;m<4;m++){const g=1<<m,p=ie[m].w,x=ie[m].h;d[16+m*4+0]=1/(g*p),d[16+m*4+1]=1/(g*x),d[16+m*4+2]=(l[m]-.5)/p,d[16+m*4+3]=(s[m]-.5)/x}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ie[1].t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ie[2].t),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),a.enable(a.SCISSOR_TEST),a.scissor(e.visX,e.visY,e.visW,e.visH),Be(ie[0],t,r,ie[4],t,r,4,0,0,0,!1,d),a.disable(a.SCISSOR_TEST),rs();return}if(!(i&&!Be(ie[0],t,r,ie[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!i&&e.sg>.3&&(n>=3||e.sg>=Jl)&&o){if(!Be(ie[0],l[0],s[0],ie[2],l[2],s[2],8,0,0,0))return;for(let f=3;f<=n;f++)if(!Be(ie[f-1],l[f-1],s[f-1],ie[f],l[f],s[f],1,0,0,0))return}else for(let f=1;f<=n;f++)if(!Be(f===1&&i?ie[4]:ie[f-1],l[f-1],s[f-1],ie[f],l[f],s[f],1,0,0,0))return;if(e.sg>.3){const f=Em(e),u=i&&n===0?ie[0]:ts(n);if(!Be(f,l[n],s[n],u,l[n],s[n],2,e.sg,1,0))return;Be(u,l[n],s[n],f,l[n],s[n],2,e.sg,0,1)}}}function Rm(e,t,r,n){const i=e*F,o=Math.round(c[i+5]),l=o===17?0:c[i+32];if(l!==0&&o===6&&(c[i+23]>0||c[t*F+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let s=o===2||o===14||o===15?Math.abs(c[i+7])*3+2:1;const f=(o===0||o===5)&&c[i+21]===0&&c[i+22]===0&&c[i+23]<-.5&&c[i+23]>-2.5;o===6?s=Math.max(c[i+23],c[t*F+23],0)+(c[i+23]<-.5?9:2):f&&(s=9),s+=1;const u=Math.min(c[i],c[i]+c[i+2])-s,d=Math.max(c[i],c[i]+c[i+2])+s,m=Math.min(c[i+1],c[i+1]+c[i+3])-s,g=Math.max(c[i+1],c[i+1]+c[i+3])+s;let p=u,x=d,E=m,h=g;if(l!==0){const v=Math.cos(l),A=Math.sin(l),w=c[i+33],b=c[i+34],T=u-w,R=d-w,M=m-b,k=g-b,L=w+v*T-A*M,S=b+A*T+v*M,P=w+v*R-A*M,Q=b+A*R+v*M,q=w+v*T-A*k,G=b+A*T+v*k,H=w+v*R-A*k,X=b+A*R+v*k;p=Math.min(L,P,q,H)-1,x=Math.max(L,P,q,H)+1,E=Math.min(S,Q,G,X)-1,h=Math.max(S,Q,G,X)+1}if(o!==14&&o!==15&&(l===0||c[i+35]>.5)){const v=o===6&&(c[i+23]>0||c[t*F+23]>0)?t*F:i;if(c[v+16]>p&&(p=c[v+16]),c[v+17]>E&&(E=c[v+17]),c[v+18]<x&&(x=c[v+18]),c[v+19]<h&&(h=c[v+19]),(c[v+24]>0||c[v+25]>0||c[v+26]>0||c[v+27]>0)&&(c[v+60]-1>p&&(p=c[v+60]-1),c[v+61]-1>E&&(E=c[v+61]-1),c[v+62]+1<x&&(x=c[v+62]+1),c[v+63]+1<h&&(h=c[v+63]+1)),(c[v+44]>0||c[v+45]>0||c[v+46]>0||c[v+47]>0)&&(c[v+40]-1>p&&(p=c[v+40]-1),c[v+41]-1>E&&(E=c[v+41]-1),c[v+42]+1<x&&(x=c[v+42]+1),c[v+43]+1<h&&(h=c[v+43]+1)),x<=p||h<=E){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=p,r[n+1]=E,r[n+2]=x,r[n+3]=h}const os=new Float64Array(4);function Am(e,t,r){return Rm(e,t,os,0),os[2]>r[0]&&os[0]<r[2]&&os[3]>r[1]&&os[1]<r[3]}let Ln=0;const Me={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function _1(){Me.f32=null,Me.gen=-1,Me.n=-1,Me.sc=-1,Me.kind=new Int32Array(0),Me.box=new Float64Array(0),Me.wide=new Int32Array(0),Me.holes=new Int32Array(0),Me.tidAt.clear(),Me.ext.clear()}function Bo(e){if(Me.f32===c&&Me.gen===Ln&&Me.n===e)return Me;if(Me.kind.length<e){const s=Math.max(e,Me.kind.length+(Me.kind.length>>1),256);Me.kind=new Int32Array(s),Me.box=new Float64Array(s*4),Me.wide=new Int32Array(s),Me.holes=new Int32Array(s)}const t=Me.kind,r=Me.wide,n=Me.holes,i=Me.tidAt;i.clear(),Me.ext.clear(),Me.boxed=!1;let o=0,l=0;for(let s=0;s<e;s++){const f=s*F,u=c[f+20],d=Math.round(c[f+5]);if(t[s]=d,u<0){const m=i.get(u);m?m.push(s):i.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[f+23]>0)&&(r[o++]=s),d===9&&(n[l++]=s)}return Me.wideN=o,Me.holesN=l,Me.f32=c,Me.gen=Ln,Me.n=e,Me}function pc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&c[n*F+20]!==c[(n-1)*F+20]&&(r=n),Rm(n,r,t,n*4);return e.boxed=!0,t}function Ni(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function Mm(e,t,r,n,i){(e.sc!==n||e.donorOf!==i)&&(e.ext.clear(),e.sc=n,e.donorOf=i);const o=e.ext.get(t);if(o!==void 0)return o;const s=e.tidAt.get(t)[0];let f=s+1;for(;f<r&&c[f*F+20]===t;){const m=e.kind[f];if(m===8||m===14||m===15)break;f++}const u=Ui(s,f,r,i,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function km(e){const t=c[e*F+20]|0,r=tt();if(t>Ye){const n=ht.get(t-Ye);if(!n||!(r?n.wgpuView&&!(Pe&&Pe.pendingMipTex&&Pe.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&te!==0){const i=ae[te],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>qr)return!0;if(t>0&&Math.round(c[e*F+5])!==9){const n=qe.get(t);if(!n||!(r?n.wgpuView&&!(Pe&&Pe.pendingMipTex&&Pe.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&te!==0){const i=ae[te],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function D0(e,t,r,n,i=null){const o=Tn(),l=[n.px0/o,(n.top-(n.pb0+n.h))/o,(n.px0+n.w)/o,(n.top-n.pb0)/o],s=Bo(t),f=pc(s),u=s.kind,d=s.wide,m=[];let g=!1;for(let w=0;w<32;w++){let b=!1;const T=(w&1)===1;for(let R=T?0:s.wideN-1;T?R<s.wideN:R>=0;R+=T?1:-1){const M=d[R];if(M>=e||!Ni(f,M,l))continue;const k=M*F,L=c[k+20];if(L<0){if(m.indexOf(L)>=0)continue;if(m.length>=32)return!1;m.push(L);const S=Mm(s,L,t,o,i);S&&(S[0]<l[0]&&(l[0]=S[0],b=!0),S[1]<l[1]&&(l[1]=S[1],b=!0),S[2]>l[2]&&(l[2]=S[2],b=!0),S[3]>l[3]&&(l[3]=S[3],b=!0))}else if(u[M]===8){let S=Math.round(c[k+12]);S<0&&(S=0),M+1+S>e&&(S=e-M-1);for(let P=M+1;P<=M+S;P++){const Q=u[P],q=P*F;if(Q===7&&c[q+23]<0){const[G,H,X,U]=oo(c,q);G-X<l[0]&&(l[0]=G-X,b=!0),H-U<l[1]&&(l[1]=H-U,b=!0),G+X>l[2]&&(l[2]=G+X,b=!0),H+U>l[3]&&(l[3]=H+U,b=!0)}else if(Q===7||(Q===10||Q===11||Q===18)&&c[q+23]>0){const G=c[q+23]+4;c[q+21]-G<l[0]&&(l[0]=c[q+21]-G,b=!0),c[q+22]-G<l[1]&&(l[1]=c[q+22]-G,b=!0),c[q+21]+G>l[2]&&(l[2]=c[q+21]+G,b=!0),c[q+22]+G>l[3]&&(l[3]=c[q+22]+G,b=!0)}}}else if(u[M]===7&&c[k+23]<0){const[S,P,Q,q]=oo(c,k);S-Q<l[0]&&(l[0]=S-Q,b=!0),P-q<l[1]&&(l[1]=P-q,b=!0),S+Q>l[2]&&(l[2]=S+Q,b=!0),P+q>l[3]&&(l[3]=P+q,b=!0)}else{const S=c[k+23]+4,P=c[k+21]-S,Q=c[k+22]-S,q=c[k+21]+S,G=c[k+22]+S;P<l[0]&&(l[0]=P,b=!0),Q<l[1]&&(l[1]=Q,b=!0),q>l[2]&&(l[2]=q,b=!0),G>l[3]&&(l[3]=G,b=!0)}}if(!b){g=!0;break}}if(!g)return!1;sn.length<e&&(sn=new Int32Array(Math.max(e,sn.length*2)));const p=t-r;let x=0,E=!1,h=0,v=0,A=0;for(let w=0;w<e;w++){const b=u[w];if(b===8){let R=Math.round(c[w*F+12]);if(R<0&&(R=0),w+1+R>e&&(R=e-w-1),E||Ni(f,w,l))for(let M=w;M<=w+R;M++){if(km(M))return!1;sn[h++]=M,A+=F}w+=R;continue}b===14&&(x===0&&(E=Ni(f,w,l)),x++);const T=E||Ni(f,w,l);if(b===15&&x>0&&--x===0&&(E=!1),!!T){if(km(w))return!1;sn[h++]=w,A+=F}}v=g1(v);for(let w=0;w<v;w+=2)A+=(At[w+1]-At[w])*F;return Ka=A,Di=h,Hl=v,!0}function Sm(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function g1(e){if(e<=2)return e;let t=!0;for(let i=2;i<e;i+=2)if(At[i]<=At[i-1]){t=!1;break}if(t)return e;const r=[];for(let i=0;i<e;i+=2)r.push([At[i],At[i+1]]);r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let n=0;for(const[i,o]of r)n>0&&i<=At[n-1]?o>At[n-1]&&(At[n-1]=o):(At[n++]=i,At[n++]=o);return n}function Dm(e,t,r){for(let n=0;n<Hr;n++){const i=ut[n];if(!i.valid||i.underN!==Ka||i.picked!==Di)continue;let o=!0;for(let l=0;l<6;l++)if(i.key[l]!==t[l]){o=!1;break}if(!(!o||!Sm(i.grab,e))&&Lm(i.under,i.refs,r))return i}return null}function Lm(e,t,r){let n=0;for(let i=0;i<Di;i++){const o=sn[i]*F,l=c[o+20];if(t&&t[i]){if(!(l<0)||l===c[r*F+20]||Fn.get(l)!==t[i])return!1;for(let s=0;s<F;s++)if(s!==20&&e[n+s]!==c[o+s])return!1}else for(let s=0;s<F;s++)if(e[n+s]!==c[o+s])return!1;n+=F}for(let i=0;i<Hl;i+=2){const o=At[i]*F,l=At[i+1]*F;for(let s=o;s<l;s++)if(e[n++]!==c[s])return!1}return!0}const Fm=16;let Qa=new Int32Array(0);const ls=new Set,hc=new Set,Bi=new Set,ss=new Map,Io=new Map;function L0(e,t){return e.px0+e.w+t<=$[0]||e.px0>=$[0]+$[2]+t||e.pb0+e.h+t<=$[1]||e.pb0>=$[1]+$[3]+t}let _c=0,Oo=!1,gc=-1;function F0(e,t,r,n){if(ls.clear(),_c=0,e<=0)return 0;Qa.length<e&&(Qa=new Int32Array(e)),Qa.fill(0,0,e);const i=new Map;let o=!1;for(let g=0;g<e;){const p=g*F,x=Math.round(c[p+5]);if(x===8){let h=Math.round(c[p+12]);h<0&&(h=0),g+1+h>e&&(h=e-g-1),g+=1+h;continue}const E=c[p+20]|0;E<0&&(i.set(E,(i.get(E)||0)+1),x===5&&c[p+22]<-.5&&(o=!0)),g++}if(!o)return 0;const l=[];let s=-1,f=0,u=0,d=0;const m=1/(n>0?n:1);for(let g=0;g<e;){const p=g*F,x=Math.round(c[p+5]);if(x===8){let h=Math.round(c[p+12]);h<0&&(h=0),g+1+h>e&&(h=e-g-1),g+=1+h;continue}const E=c[p+20]|0;if(E<0&&x===5&&c[p+22]<-.5&&l.length<Fm&&c[p+11]<=.001&&c[p+15]>=.999&&Math.abs(c[p+6]-1)<=.001&&c[p+12]===0&&c[p+13]===0&&c[p+14]===0&&c[p+32]===0&&c[p+24]===0&&c[p+25]===0&&c[p+26]===0&&c[p+27]===0&&c[p+44]===0&&c[p+45]===0&&c[p+46]===0&&c[p+47]===0&&c[p+4]===0&&c[p+36]===0&&c[p+37]===0&&c[p+38]===0&&c[p+39]===0){const h=Math.max(c[p],c[p+16]),v=Math.max(c[p+1],c[p+17]),A=Math.min(c[p]+c[p+2],c[p+18]),w=Math.min(c[p+1]+c[p+3],c[p+19]);A>h&&w>v&&i.get(E)===1&&(l.push({idx:g,tid:E,vx0:h,vy0:v,vx1:A,vy1:w}),ls.add(E))}if((x===5||x===6)&&E<0){let h=0;if(x===6){const v=c[p+7]<0?0:Math.abs(c[p+7]),w=c[p+7]>=-.001&&c[p+7]<=.1&&c[p+11]<.12&&c[p+11]>.01&&v<.1?1.2:v,b=Math.abs(c[p+7])<.01&&c[p+11]>.005&&c[p+11]<.31?2.2:1;h=3*w+c[p+21]*b*(1+Math.abs(c[p+22]))+Math.max(c[p+23],0)+2}E!==u?(s=g,f=x,u=E,d=h):x===6&&h>d&&(d=h)}else if((x===2||x===7||x===10||x===11||x===18)&&c[p+23]<0&&c[p+32]===0&&f===6&&l.length>0){const h=Math.max(c[p],0),v=Math.max(c[p+1],0),A=Math.min(c[p]+c[p+2],t),w=Math.min(c[p+1]+c[p+3],r);if(A>h&&w>v){let b,T,R,M;x===2||x===7?[b,T,R,M]=oo(c,p):x===10?(b=c[p]+c[p+2]*.5,T=c[p+1]+c[p+3]*.5,R=M=Math.max(-c[p+23]*.5,1)):(b=c[p]+c[p+2]*.5+c[p+6],T=c[p+1]+c[p+3]*.5+c[p+7],R=M=Math.max(-c[p+23]*.5,1));const k=[Math.max(b-.76*R-m,0),Math.max(T-.6*M-m,0),Math.min(b+.76*R+m,t),Math.min(T+.6*M+m,r)];if(k[2]>k[0]&&k[3]>k[1]){const L=Math.min(h,k[0]),S=Math.min(v,k[1]),P=Math.max(A,k[2]),Q=Math.max(w,k[3]),q=[k[0]-d,k[1]-d,k[2]+d,k[3]+d];for(let G=l.length-1;G>=0;G--){const H=l[G];if(!(H.idx>=s)&&H.vx0<=L&&H.vy0<=S&&H.vx1>=P&&H.vy1>=Q){let X=!1,U=H.idx+1,O=0,Y=!1;for(let K=H.idx+1;K<s;){const re=K*F,de=Math.round(c[re+5]);if(de===12){Y=!1,K++;continue}if(de===8){let ce=Math.round(c[re+12]);if(ce<0&&(ce=0),K+1+ce>e&&(ce=e-K-1),c[re+32]!==0){X=!0;break}const ke=Math.max(c[re+7],0)*3+Math.max(c[re+14],0)+4;let y=c[re],D=c[re+1],W=c[re]+c[re+2],I=c[re+1]+c[re+3];for(let oe=K+1;oe<K+1+ce;oe++){const le=oe*F;Math.round(c[le+5])===12||c[le+2]<=0||c[le+3]<=0||(c[le]<y&&(y=c[le]),c[le+1]<D&&(D=c[le+1]),c[le]+c[le+2]>W&&(W=c[le]+c[le+2]),c[le+1]+c[le+3]>I&&(I=c[le+1]+c[le+3]))}if(W+ke>q[0]&&y-ke<q[2]&&I+ke>q[1]&&D-ke<q[3]){X=!0;break}Y=!1,K+=1+ce;continue}if(de===9){if(Am(K,K,q)){X=!0;break}Y=!1,K++;continue}const se=c[re+20];if(se<0?(!Y||se!==O)&&(U=K,O=se,Y=!0):(U=K,Y=!1),Am(K,U,q)){X=!0;break}K++}X||(Qa[g]=H.tid,_c++);break}}}}}g++}return _c}function x1(e,t){const r=Em(e);let n=-1,i=-1,o=-1,l=-1,s=-1,f=-1;for(let m=0;m<Hr;m++){if(hc.has(m)||Bi.has(ut[m]))continue;const g=ut[m];if((f<0||g.used<ut[f].used)&&(f=m),g.used>t)continue;const p=g.bt!==null,x=p&&g.bw===r.w&&g.bh===r.h&&g.bf===r.format;g.valid?x&&(o<0||g.used<ut[o].used)&&(o=m):x?n<0&&(n=m):p?l<0&&(l=m):i<0&&(i=m),(s<0||g.used<ut[s].used)&&(s=m)}const u=n>=0?n:i>=0?i:o>=0?o:l>=0?l:s>=0?s:f,d=ut[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const m=d.bt,g=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=m,r.fb=g}else{d.bt&&(a.deleteFramebuffer(d.bfb),a.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const m=cn(d.bf,d.bw,d.bh);r.t=m.t,r.fb=m.fb}return d}function v1(e,t){t.used=++Eo,t.lastFrame=Yl+1,p1(e,t.bt,t.bw,t.bh)}const Fn=new Map;function cs(e,t){const r=c[e*F+20],n=t&&t.valid?t.key:null;Fn.has(r)?Fn.get(r)!==n&&Fn.set(r,null):Fn.set(r,n)}function b1(e,t,r,n){(!e.under||e.under.length<Ka||e.under.length>Math.max(Ka*4,F*64))&&(e.under=new Float32Array(Math.max(Ka,F)));const i=e.under;let o=null,l=0;for(let s=0;s<Di;s++){const f=sn[s]*F,u=c[f+20];if(u<0){const d=Fn.get(u);if(!d||u===c[n*F+20])return;(o??=[])[s]=d}for(let d=0;d<F;d++)i[l+d]=c[f+d];l+=F}for(let s=0;s<Hl;s+=2){const f=At[s]*F,u=At[s+1]*F;i.set(c.subarray(f,u),l),l+=u-f}e.underN=Ka,e.picked=Di,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null},e.key=r,e.refs=o,e.valid=!0}function w1(e,t,r,n,i,o,l,s,f=null){gc=-1;const u=Ui(e,t,r,f);if(!u)return cs(e,null),!1;const d=[en(),tn(),Tn(),i,o,l];let m=We===Ee?.fb?ss.get(e):null,g=m||D0(e,r,n,u,f);!m&&g&&(m=Dm(u,d,e));let p=!1;if(!m){p=!0,h1(u),m=x1(u,s);const A=!Ne||u.px0>=$[0]&&u.px0+u.w<=$[0]+$[2]&&u.pb0>=$[1]&&u.pb0+u.h<=$[1]+$[3];g&&!Vt&&A&&(b1(m,u,d,e),m.valid||(g=!1))}cs(e,m),gc=ut.indexOf(m),v1(u,m);const x=p&&(g||!Mo),E=dm(e,r,u,x,$e,Ro,Sr,p&&!x,m.valid?m.key:null),h=E.length>0;h&&i1(E,Ro);const v=e1(e,t,r,x,Ro,Sr,f);return x0(),p||h||v?Pn():(a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,$e||we),bt++),!0}function Pn(){a.bindFramebuffer(a.FRAMEBUFFER,We);const e=ac();a.viewport(0,0-e,en(),tn()),Ne?(a.enable(a.SCISSOR_TEST),a.scissor($[0],$[1]-e,$[2],$[3])):a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),a.bindVertexArray(Vn),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Yr||we),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,Jt),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,$e||we),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,oa[Fi]||we),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]||we),bt++,et=null}const zo=4096,Pm=16384,Cm=2,y1=8,Um=140,ua=new Int32Array(Um*5),Nt=new Int32Array(Um*5),Pr={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Cr={x0:0,y0:0,x1:0,y1:0},pt=new Float32Array(4),Cn=[0,0],Ur=new Int32Array(11),Nr=new Int32Array(11),Br=new Int32Array(11),Ir=new Int32Array(11);function Nm(e,t,r,n){const i=e.x0+r,o=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<o||t>s||l<=i)return!1;const f=t<(e.y0+e.y1)*.5,u=f?e.r0:e.r3,d=f?e.r1:e.r2,m=f?t-o:s-t;let g=0,p=0;const x=u-r;if(x>0&&m<x){const A=x-m;g=x-Math.sqrt(Math.max(x*x-A*A,0))}const E=d-r;if(E>0&&m<E){const A=E-m;p=E-Math.sqrt(Math.max(E*E-A*A,0))}const h=i+g,v=l-p;return Cn[n]=h,Cn[n+1]=v,h<v}function E1(e,t,r,n){const i=Nm(e,t,n,0),o=Cn[0],l=Cn[1],s=Nm(e,r,n,0),f=Cn[0],u=Cn[1],d=Math.max(o,f),m=Math.min(l,u);return Cn[0]=d,Cn[1]=m,i&&s&&d<m}function P0(e,t,r,n,i){const o=c[e+2]*.5,l=c[e+3]*.5,s=Math.min(o,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){pt[u]=Math.min(-d,s)*n;continue}const m=Math.min(d,s);if(m<=0){pt[u]=0;continue}if(s-m<.25*m)return!1;pt[u]=Math.min(m*1.25,s)*n}const f=r*n;return i.x0=c[e]*n+f,i.y0=(c[e+1]-t)*n+f,i.x1=(c[e]+c[e+2])*n-f,i.y1=(c[e+1]-t+c[e+3])*n-f,i.r0=Math.max(pt[0]-f,0),i.r1=Math.max(pt[1]-f,0),i.r2=Math.max(pt[2]-f,0),i.r3=Math.max(pt[3]-f,0),i.x0<i.x1&&i.y0<i.y1}function T1(e,t){for(let r=16;r<F;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function Bm(e,t,r,n,i,o,l){const s=t===2?c[e+7]*3+2:1;let f=Math.floor((c[e]-s)*r),u=Math.floor((c[e+1]-s)*r),d=Math.ceil((c[e]+c[e+2]+s)*r),m=Math.ceil((c[e+1]+c[e+3]+s)*r);c[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),m=Math.min(m,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),m=Math.min(m,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),Cr.x0=Math.max(f,n),Cr.y0=Math.max(u,i),Cr.x1=Math.min(d,o),Cr.y1=Math.min(m,l)}function R1(e,t,r,n,i,o,l,s){for(let O=0;O<4;O++)if(c[e+24+O]>0||c[e+44+O]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;Bm(e,0,t,r,n,i,o);const f=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(f,u);for(let O=0;O<4;O++){const Y=c[e+36+O];if(Y<0){pt[O]=Math.min(-Y,d)*t;continue}const K=Math.min(Y,d);if(K<=0){pt[O]=0;continue}if(d-K<.25*K)return-1;pt[O]=Math.min(K*1.25,d)*t}const m=Cm,g=c[e]*t,p=c[e+1]*t,x=(c[e]+c[e+2])*t,E=(c[e+1]+c[e+3])*t,h=Math.max(Math.ceil(c[e+16]*t)+1,r),v=Math.max(Math.ceil(c[e+17]*t)+1,n),A=Math.min(Math.floor(c[e+18]*t)-1,i),w=Math.min(Math.floor(c[e+19]*t)-1,o),b=Cr.x0,T=Cr.x1,R=Cr.y0,M=Cr.y1;let k=Math.ceil(g+m),L=Math.floor(x-m),S=Math.ceil(p+m),P=Math.floor(E-m);if(k<h&&(k=h),L>A&&(L=A),S<v&&(S=v),P>w&&(P=w),k<b||S<R||L>T||P>M||k>=L||S>=P)return-1;let Q=Math.ceil(g+Math.max(pt[0],pt[3])),q=Math.floor(x-Math.max(pt[1],pt[2])),G=Math.ceil(p+Math.max(pt[0],pt[1])),H=Math.floor(E-Math.max(pt[3],pt[2]));if(Q<k&&(Q=k),q>L&&(q=L),G<S&&(G=S),H>P&&(H=P),Q>q){const O=(Q+q)/2|0;Q=q=O<k?k:O>L?L:O}if(G>H){const O=(G+H)/2|0;G=H=O<S?S:O>P?P:O}Ur[0]=Q,Nr[0]=S,Br[0]=q,Ir[0]=G,Ur[1]=k,Nr[1]=G,Br[1]=L,Ir[1]=H,Ur[2]=Q,Nr[2]=H,Br[2]=q,Ir[2]=P,Ur[3]=b,Nr[3]=R,Br[3]=T,Ir[3]=S,Ur[4]=b,Nr[4]=S,Br[4]=Q,Ir[4]=G,Ur[5]=q,Nr[5]=S,Br[5]=T,Ir[5]=G,Ur[6]=b,Nr[6]=G,Br[6]=k,Ir[6]=H,Ur[7]=L,Nr[7]=G,Br[7]=T,Ir[7]=H,Ur[8]=b,Nr[8]=H,Br[8]=Q,Ir[8]=P,Ur[9]=q,Nr[9]=H,Br[9]=T,Ir[9]=P,Ur[10]=b,Nr[10]=P,Br[10]=T,Ir[10]=M;let X=0,U=0;for(let O=0;O<11;O++){const Y=Ur[O],K=Nr[O],re=Br[O],de=Ir[O];if(re<=Y||de<=K)continue;const se=U*5;l[se]=Y,l[se+1]=K,l[se+2]=re,l[se+3]=de,l[se+4]=O<3?1:0,O<3&&(X+=(re-Y)*(de-K)),U++}return X<s||X<U*Pm?-1:U}function A1(e){const t=Math.round(c[e*F+5]);return t===0||t===2}let xc=!0,fs=!0;function Im(e,t,r,n,i,o,l,s,f){if(!xc)return-1;const u=e*F,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!P0(u,c[u+13],0,r,Pr))return-1}else{if(e+1>=t)return-1;const Y=u+F;if(Math.round(c[Y+5])!==0||c[Y+20]!==0||c[Y+11]!==1||c[Y+22]>0||c[Y+6]>0&&c[Y+15]!==1||!T1(u,Y))return-1;for(let K=0;K<4;K++)if(c[Y+24+K]>0||c[Y+44+K]>0)return-1;if(c[Y+53]!==0||c[Y+55]!==0||c[Y+57]!==0||c[Y+59]!==0||!P0(Y,0,0,r,Pr))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<Pm?-1:R1(u,r,n,i,o,l,s,f);if(c[u+11]!==0||c[u+6]<=0||!P0(u,0,c[u+6],r,Pr))return-1}else return-1;Bm(u,d,r,n,i,o,l);const m=Cr.x0,g=Cr.y0,p=Cr.x1,x=Cr.y1,E=p>m&&x>g?(p-m)*(x-g):0;if(E<=zo)return-1;const h=Cm,v=g,A=x;let w=Math.ceil(Pr.y0+h),b=Math.floor(Pr.y1-h);const T=Math.max(Pr.r0,Pr.r1),R=Math.max(Pr.r2,Pr.r3),M=Math.max(m,Math.ceil(Pr.x0+h)),k=Math.max(g,w),L=Math.min(p,Math.floor(Pr.x1-h)),S=Math.min(x,b);if((L>M&&S>k?(L-M)*(S-k):0)<=2*zo)return-1;let Q=w+Math.ceil(T),q=b-Math.ceil(R);Q>q&&(Q=q=(Q+q)/2|0);const G=Y=>Y<v?v:Y>A?A:Y;w=G(w),b=G(b),Q=G(Q),q=G(q);let H=E+zo,X=-1,U=-1;const O=Math.max(Q-w,b-q);for(let Y=1;Y<=32&&(Y===1||(O/Y|0)>=y1);Y*=2){let K=0,re=0;for(let de=0;de<2*Y+3;de++){let se,ce;if(w>=b){if(de>0)break;se=v,ce=A}else if(de===0)se=v,ce=w;else if(de<=Y)se=w+((Q-w)*(de-1)/Y|0),ce=w+((Q-w)*de/Y|0);else if(de===Y+1)se=Q,ce=q;else if(de<=2*Y+1){const D=de-Y-2;se=q+((b-q)*D/Y|0),ce=q+((b-q)*(D+1)/Y|0)}else se=b,ce=A;if(se>=ce)continue;let ke=0,y=0;if(se>=w&&ce<=b&&E1(Pr,se,ce,h)&&(ke=Math.max(m,Math.ceil(Cn[0])),y=Math.min(p,Math.floor(Cn[1]))),ke>=y){if(p>m){const D=K*5;Nt[D]=m,Nt[D+1]=se,Nt[D+2]=p,Nt[D+3]=ce,Nt[D+4]=0,K++,re+=(p-m)*(ce-se)+zo}}else{if(ke>m){const D=K*5;Nt[D]=m,Nt[D+1]=se,Nt[D+2]=ke,Nt[D+3]=ce,Nt[D+4]=0,K++,re+=(ke-m)*(ce-se)+zo}if(p>y){const D=K*5;Nt[D]=y,Nt[D+1]=se,Nt[D+2]=p,Nt[D+3]=ce,Nt[D+4]=0,K++,re+=(p-y)*(ce-se)+zo}}}if(re<H&&(H=re,U=K,s.set(Nt.subarray(0,K*5),0)),X>=0&&re>=X)break;X=re}return U}function da(e,t){am(e),a.drawArraysInstanced(a.TRIANGLES,0,6,t)}function us(e){if(!fs)return!1;const t=e*F;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function C0(e,t,r,n,i,o){if(!(t>0&&r>0))return!1;const l=e*F;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-n)<=1e-6&&Math.abs(c[l+9]-i)<=1e-6&&Math.abs(c[l+10]-o)<=1e-6}function M1(e,t,r){const n=en(),i=tn(),o=Tn(),l=ac(),s=Ne?$[0]:0,f=Ne?i-($[1]+$[3]):0,u=Ne?$[0]+$[2]:n,d=Ne?i-$[1]:i,m=Ce&&te===0||_.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let g=e;for(let p=e;p<t;p++){if(!A1(p))continue;if(m){const A=p*F;if(Math.round(c[A+5])===0&&c[A+11]>0&&c[A+6]<=0&&(c[A+2]*c[A+3]*o*o<m||c[A+36]===0&&c[A+37]===0&&c[A+38]===0&&c[A+39]===0||c[A+22]!==0||c[A+23]!==0))continue}const x=Im(p,r,o,s,f,u,d,ua,m);if(x<0)continue;p>g&&da(g,p-g),a.enable(a.SCISSOR_TEST);let E=!1;const h=n/o,v=i/o;for(let A=0;A<x;A++){const w=A*5,b=!!(ua[w+4]&&Cd());(A===0||b!==E)&&(Ht(b?Da:et),b&&(ns!==h||as!==v)&&(a.uniform2f(yl,h,v),ns=h,as=v),E=b),a.scissor(ua[w],i-ua[w+3]-l,ua[w+2]-ua[w],ua[w+3]-ua[w+1]),da(p,1)}E&&Ht(et),Ne?a.scissor($[0],$[1]-l,$[2],$[3]):a.disable(a.SCISSOR_TEST),g=p+1}t>g&&da(g,t-g)}const Ye=12582912,Om=1048576,zm=1572863,ht=new Map;let Ii=new Float32Array(F*256);const Oi=new Map;let ds=null,Go=null;const U0=new Float32Array(64),N0=new Float32Array(4);function zi(e){return e>Ye?ht.get(e-Ye):e>qc?Ae.get(e-qc):e>qr?Bt.get(e-qr):e?qe.get(e):null}function Gm(e,t){for(let r=0;r<t;r++){const n=r*F,i=Math.round(e[n+5]);(e[n+20]|0)>Ye&&(i===4||i===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}_.layerSupported=()=>ne==="webgpu"?tt()?1:0:Xr()?1:0,_.layerRender=(e,t,r,n,i,o)=>{yp(i,o)&&(i=mn,o=zr);const l=Fr;return Le(0,()=>{const s=Fr,f=l!==s;f&&(Fr=l,tt()||bt++);try{if(tt())return mx(e,t,r,n,i,o);if(!a||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=ht.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&a.deleteFramebuffer(u.fb),u.tex&&a.deleteTexture(u.tex));const M=a.createTexture();a.bindTexture(a.TEXTURE_2D,M),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const k=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,M,0),!M||!k||a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return k&&a.deleteFramebuffer(k),M&&a.deleteTexture(M),ht.delete(e),a.bindFramebuffer(a.FRAMEBUFFER,null),0;u={tex:M,fb:k,w:t,h:r,isF16:!1},ht.set(e,u)}const d=o*F;if(Ii.length<d+F&&(Ii=new Float32Array(d*2+F)),d>0){if(typeof i.subarray=="function")Ii.set(i.subarray(0,d),0);else for(let M=0;M<d;M++)Ii[M]=i[M];Gm(Ii,o)}Ii.fill(0,d,d+F),Ln++;const m=c,g=We,p=Er,x=Tr,E=En,h=Ne,v=$[0],A=$[1],w=$[2],b=$[3],T=Vt,R=ir;try{c=Ii,We=u.fb;const M=R>=0&&e>=Om&&e<=zm&&Math.abs(n-E)<.001&&t===p&&r===x;ir=M?0:-1,M&&g0(o,Sr),kt=-1,zc(o),Gc(o,0,0,0,!1,0,t,r,n)}finally{Ce?.turn?.pend.done&&!Ce.fence&&Kt(Ce),c=m,Zr=-1,Ua=0,We=g,ir=R,kt=-1,Er=p,Tr=x,En=E,Ne=h,$[0]=v,$[1]=A,$[2]=w,$[3]=b,Vt=T,bt++,a.bindFramebuffer(a.FRAMEBUFFER,null)}return eo(Ye+e),es(Ye+e),mt=!1,1}finally{f&&(Fr=s,tt()||bt++)}})||0},_.layerDestroy=e=>{Le(0,()=>{const t=ht.get(e);t&&(ht.delete(e),t.wgpuTex&&Fs(t.wgpuTex),a&&(t.fb&&a.deleteFramebuffer(t.fb),t.tex&&a.deleteTexture(t.tex)),eo(Ye+e),es(Ye+e),mt=!1,R0(!0))})},_.layerReadRgba=(e,t)=>Le(0,()=>{if(ne==="webgpu"||!a||(e|0)<=0||!t||!t.byteLength)return 0;const r=ht.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,i=r.h|0,o=n*4,l=o*i;if(l<=0||t.byteLength<l)return 0;const s=a.getParameter(a.READ_FRAMEBUFFER_BINDING),f=a.getParameter(a.PACK_ALIGNMENT);try{if(ga(a),a.bindFramebuffer(a.READ_FRAMEBUFFER,r.fb),a.getError()!==a.NO_ERROR)return 0;if(a.pixelStorei(a.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.FLOAT,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const m=(i-1-d)*o,g=d*o;for(let p=0;p<o;p++){const x=u[m+p];t[g+p]=x>0?x>=1?255:Math.round(x*255):0}}}else{const u=new Uint8Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.UNSIGNED_BYTE,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const m=(i-1-d)*o;t.set(u.subarray(m,m+o),d*o)}}return l}finally{a.pixelStorei(a.PACK_ALIGNMENT,f||4),a.bindFramebuffer(a.READ_FRAMEBUFFER,s)}})||0;const lr=new Map;let k1=1;function vc(e,t=!1){if(!lr.size)return;const r=[...lr.entries()];lr.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||V||!xe)return;const i=()=>{for(let o=0;o<n.length&&!(V||!xe);o++)xe(Nl,n[o],-1);V||_.requestFrame()};t?queueMicrotask(i):i()}_.layerReadStart=e=>{const t=e|0;if(t<=0||V)return 0;const r=ht.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,i=r.h|0,o=k1++;if(tt()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:wt,cancelled:!1,notified:!1,data:null,w:n,h:i};return lr.set(o,u),Lh(t).then(d=>{if(!(u.cancelled||u.notified||V||lr.get(o)!==u)){if(u.deviceGen!==wt||!d||!d.px){lr.delete(o),u.notified=!0,xe&&xe(Nl,o,-1),_.requestFrame();return}u.data=d.px,u.notified=!0,xe&&xe(Nl,o,d.px.byteLength),_.requestFrame()}},()=>{u.cancelled||u.notified||V||lr.get(o)!==u||(lr.delete(o),u.notified=!0,xe&&xe(Nl,o,-1),_.requestFrame())}),o}const l=new Uint8Array(n*i*4);if(_.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:wt,cancelled:!1,notified:!1,data:l,w:n,h:i};return lr.set(o,f),queueMicrotask(()=>{f.cancelled||f.notified||V||lr.get(o)!==f||(f.notified=!0,xe&&xe(Nl,o,l.byteLength),_.requestFrame())}),o},_.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=lr.get(r);if(!n||n.cancelled||!n.data)return 0;const i=n.data.byteLength;return t.byteLength<i?0:(t.set(n.data),n.data=null,lr.delete(r),i)},_.layerReadCancel=e=>{const t=e|0,r=lr.get(t);r&&(r.cancelled=!0,r.data=null,lr.delete(t))},_.layerReadRgbaAsync=async e=>{if(tt())return Lh(e|0);const t=ht.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return _.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const S1=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,D1=`#version 300 es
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
`,L1=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function qm(e){if(!a||!e||!e.src)return!1;const t=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(t,S1),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS))return a.deleteShader(t),!1;const r=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(r,D1+e.src+L1),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return console.error("invar custom shader compile failed:",a.getShaderInfoLog(r)),a.deleteShader(t),a.deleteShader(r),!1;const n=a.createProgram();return a.attachShader(n,t),a.attachShader(n,r),a.linkProgram(n),a.deleteShader(t),a.deleteShader(r),a.getProgramParameter(n,a.LINK_STATUS)?(e.prog&&a.deleteProgram(e.prog),e.prog=n,e.uRes=a.getUniformLocation(n,"invar_res"),e.uData=a.getUniformLocation(n,"u_data"),e.uFlip=a.getUniformLocation(n,"u_flip"),e.uTex=[a.getUniformLocation(n,"u_tex0"),a.getUniformLocation(n,"u_tex1"),a.getUniformLocation(n,"u_tex2"),a.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",a.getProgramInfoLog(n)),a.deleteProgram(n),!1)}_.shaderCreate=(e,t)=>Le(0,()=>{if(V||!Z||e<=0||typeof t!="string"||!t||(ne==="webgpu"||ne==="pending")&&!Ta("wgpu-custom-shader",ne==="webgpu"||Sl,!0)||!a)return 0;const r={id:e,src:t,prog:null,uRes:null,uData:null,uFlip:null,uTex:[]};if(!qm(r))return 0;const n=Oi.get(e);return n&&n.prog&&a.deleteProgram(n.prog),Oi.set(e,r),1})||0,_.shaderDestroy=e=>{ne==="webgpu"||ne==="pending"||Le(0,()=>{const t=Oi.get(e);t&&(Oi.delete(e),a&&t.prog&&a.deleteProgram(t.prog))})},_.shaderRun=(e,t,r,n,i,o,l,s,f)=>Le(0,()=>{if(ne==="webgpu"||ne==="pending"||!a||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=Ye+t;for(let w=0;w<u;w++){const b=l[w]|0;if(b===d)return 0;if(b>=Ye){const T=ht.get(b-Ye);if(!T||!T.tex)return 0}}const m=Oi.get(e);if(!m||!m.prog&&!qm(m))return 0;Go===null&&(Go=!!a.getExtension("EXT_color_buffer_float"));let g=ht.get(t);const p=!g||g.w!==r||g.h!==n,x=!p&&!!g.f16Oom,E=(f&1)!==0&&Go&&!x,h=(f&2)!==0;if(p||g.isF16!==E||!!g.mipmaps!==h){const w=h?32-Math.clz32(Math.max(r,n)):1;g&&(g.fb&&a.deleteFramebuffer(g.fb),g.tex&&a.deleteTexture(g.tex));let b=E,T=!1,R=null,M=null;if(b){ga(a),R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,w,a.RGBA16F,r,n);let k=!1,L=!1,S;for(;(S=a.getError())!==a.NO_ERROR;)S===a.OUT_OF_MEMORY?k=!0:L=!0;let P=a.FRAMEBUFFER_UNSUPPORTED;if(!k&&!L){for(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,h?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0);(S=a.getError())!==a.NO_ERROR;)S===a.OUT_OF_MEMORY?k=!0:L=!0;!k&&!L&&(P=a.checkFramebufferStatus(a.FRAMEBUFFER))}if(k||L||P!==a.FRAMEBUFFER_COMPLETE)for(M&&a.deleteFramebuffer(M),R&&a.deleteTexture(R),R=null,M=null,b=!1,k&&!L?T=!0:Go=!1;a.getError()!==a.NO_ERROR;);}if(!R&&(R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,w,a.RGBA8,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,h?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.deleteFramebuffer(M),a.deleteTexture(R),a.bindFramebuffer(a.FRAMEBUFFER,null),0;g={tex:R,fb:M,w:r,h:n,isF16:b,mipmaps:h,f16Oom:T},ht.set(t,g)}ds||(ds=a.createVertexArray()),U0.fill(0);const v=Math.min(64,Math.max(0,o|0));for(let w=0;w<v;w++)U0[w]=i[w];N0.fill(0);const A=[we,we,we,we];for(let w=0;w<u;w++){const b=l[w]|0;if(b<=0)continue;const T=zi(b);T&&T.tex&&(A[w]=T.tex,b>Ye&&(N0[w]=1))}a.bindFramebuffer(a.FRAMEBUFFER,g.fb),a.viewport(0,0,r,n),a.disable(a.SCISSOR_TEST),a.disable(a.BLEND),Ht(m.prog),m.uRes&&a.uniform2f(m.uRes,r,n),m.uData&&a.uniform4fv(m.uData,U0),m.uFlip&&a.uniform4fv(m.uFlip,N0);for(let w=0;w<4;w++)a.activeTexture(a.TEXTURE0+w),a.bindTexture(a.TEXTURE_2D,A[w]),m.uTex[w]&&a.uniform1i(m.uTex[w],w);a.bindVertexArray(ds),a.drawArrays(a.TRIANGLES,0,3),h&&(a.bindTexture(a.TEXTURE_2D,g.tex),a.generateMipmap(a.TEXTURE_2D));for(let w=0;w<4;w++)a.activeTexture(a.TEXTURE0+w),a.bindTexture(a.TEXTURE_2D,we);return a.activeTexture(a.TEXTURE0),a.bindVertexArray(null),Ht(null),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),et=null,bt++,eo(Ye+t),es(Ye+t),mt=!1,1})||0;let B0=null,qo=null,Xo=null,Wo=null,Ko=null,ot=null;function F1(){if(B0===a&&qo&&Xo&&Wo&&Ko)return!0;B0=null,qo=null,Xo=null,Wo=null,Ko=null,ot=null;const e=`#version 300 es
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
}`,r=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(r,e),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return a.deleteShader(r),!1;const n=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(n,t),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))return a.deleteShader(r),a.deleteShader(n),!1;const i=a.createProgram();return a.attachShader(i,r),a.attachShader(i,n),a.linkProgram(i),a.deleteShader(r),a.deleteShader(n),a.getProgramParameter(i,a.LINK_STATUS)?(qo=i,ot={view:a.getUniformLocation(i,"u_view"),sel1:a.getUniformLocation(i,"u_sel1"),sel2:a.getUniformLocation(i,"u_sel2"),tint:a.getUniformLocation(i,"u_tint"),params:a.getUniformLocation(i,"u_params"),flip:a.getUniformLocation(i,"u_flip"),t0:a.getUniformLocation(i,"u_t0"),t1:a.getUniformLocation(i,"u_t1")},Xo=a.createVertexArray(),Wo=a.createBuffer(),Ko=a.createBuffer(),B0=a,!0):(a.deleteProgram(i),!1)}function Ja(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}_.meshDrawBatch=(e,t,r,n,i,o,l,s,f,u)=>Le(0,()=>{if(ne==="webgpu")return Pe&&Pe.backend&&Pe.backend.meshDrawBatch(e,t,r,n,i,o,l,s,f,u)?1:0;if(!a||e<=0||t<=0||r<=0||o<0||s<0||u<0||o>0&&(!i||i.length<o*4)||s>0&&(!l||l.length<s)||u>0&&(!f||f.length<u*24))return 0;const d=Ye+e;for(let p=0;p<u;p++){const x=p*24,E=Ja(f[x]),h=Ja(f[x+1]),v=Ja(f[x+2]),A=Ja(f[x+3]),w=Ja(f[x+4]),b=Ja(f[x+5]),T=Ja(f[x+6]);if(E===null||h===null||v===null||A===null||w===null||b===null||T===null||A===d||w===d||b<0||b>6||T<0||T>2||h<3||E<0||h>s-E||v<0||v>=o)return 0;const R=o-v;for(let M=0;M<h;M++){const k=l[E+M];if(k<0||k>=R)return 0}}if(!F1())return 0;let m=ht.get(e);if(m&&m.isF16)return 0;let g=!1;if(!m||m.w!==t||m.h!==r){g=!0,m&&(m.fb&&a.deleteFramebuffer(m.fb),m.tex&&a.deleteTexture(m.tex));const p=a.createTexture();a.bindTexture(a.TEXTURE_2D,p),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const x=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,x),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,p,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return a.deleteFramebuffer(x),a.deleteTexture(p),a.bindFramebuffer(a.FRAMEBUFFER,null),0;m={tex:p,fb:x,w:t,h:r,isF16:!1,f16Oom:!1},ht.set(e,m)}if(a.bindFramebuffer(a.FRAMEBUFFER,m.fb),a.viewport(0,0,t,r),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),(n||g)&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),u>0&&o>0&&s>0&&i&&l){a.enable(a.BLEND),Ht(qo),a.bindVertexArray(Xo),a.bindBuffer(a.ARRAY_BUFFER,Wo),a.bufferData(a.ARRAY_BUFFER,i.subarray(0,o*4),a.STREAM_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,Ko),a.bufferData(a.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),a.STREAM_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),ot.t0&&a.uniform1i(ot.t0,0),ot.t1&&a.uniform1i(ot.t1,1);let p=-1,x=-1;for(let E=0;E<u;E++){const h=E*24,v=f[h]|0,A=f[h+1]|0,w=f[h+2]|0;if(A<3||v<0||v+A>s||w<0||w>=o)continue;const b=f[h+3]|0,T=f[h+4]|0;let R=f[h+5]|0;if((R<0||R>6)&&(R=0),R!==p&&(R===0?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)):R===1?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.DST_COLOR,a.ZERO,a.ZERO,a.ONE)):R===2?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)):(a.colorMask(R===3,R===4,R===5,R===6),a.blendEquationSeparate(a.MAX,a.MAX),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)),p=R),w!==x){const L=w*16;a.vertexAttribPointer(0,2,a.FLOAT,!1,16,L),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,L+8),x=w}ot.view&&a.uniform4f(ot.view,f[h+8],f[h+9],f[h+10],f[h+11]),ot.sel1&&a.uniform4f(ot.sel1,f[h+12],f[h+13],f[h+14],f[h+15]),ot.sel2&&a.uniform4f(ot.sel2,f[h+16],f[h+17],f[h+18],f[h+19]),ot.tint&&a.uniform4f(ot.tint,f[h+20],f[h+21],f[h+22],f[h+7]),ot.params&&a.uniform4f(ot.params,f[h+6],b>0?1:0,0,0),ot.flip&&a.uniform2f(ot.flip,b>Ye?1:0,T>Ye?1:0);const M=b>0?zi(b):null,k=T>0?zi(T):null;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,M&&M.tex?M.tex:we),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,k&&k.tex?k.tex:we),a.drawElements(a.TRIANGLES,A,a.UNSIGNED_INT,v*4)}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,we),a.bindVertexArray(null),a.bindBuffer(a.ARRAY_BUFFER,null),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),Ht(null)}return a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),m.mipmaps&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,m.tex),a.generateMipmap(a.TEXTURE_2D),a.bindTexture(a.TEXTURE_2D,we)),et=null,bt++,eo(Ye+e),es(Ye+e),mt=!1,1})||0;const hr=512,bc=16,Xm=new Float64Array(hr);let Wm=0;for(let e=0;e<hr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(hr-1)));Xm[e]=t,Wm+=t*t}const P1=.5*Math.sqrt(hr*Wm),wc=new Float64Array(hr),yc=new Float64Array(hr),Km=new Float32Array(hr),I0=new Float64Array(bc),Hm=new Int32Array(bc),Vm=new Int32Array(bc);let un=0,Ho=0,Ec=8,O0=0,z0=0,Yt=0,Tc=null,dn=null,Rc=null,ms=0,G0=0,q0=0,Gi=null;const Ym=16e3,Vo=16e3,jm=new Int16Array(Vo);let Yo=0,Ac=0,qi=0,jo=0,ps=0,X0=!1,W0=0,K0=0,$m=0,Qm=1,Jm=0,Zm=0,ep=0,tp=0,rp=1,np=0,ap=0,ip=0,op=0,Mc=0,H0=0,kc=0,V0=0,Sc=0,Y0=0,Dc=0,j0=0,hs=null,_s=null,Lc=null,gs=null;function C1(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,i=Math.min(6400,r*.45);n>i*.5&&(n=i*.5);const o=(hr>>1)-1,l=i/n,s=r/hr;let f=0;for(let u=0;u<t;u++){const d=t-1-u;let m=u===0?1:f+1;m>o-d&&(m=o-d),m<1&&(m=1);const g=n*Math.pow(l,(u+1)/t);let p=Math.floor(g/s+.5);p<m&&(p=m),p>o-d&&(p=o-d),Hm[u]=m,Vm[u]=p,f=p}}function U1(e,t){const r=hr;for(let n=1,i=0;n<r;n++){let o=r>>1;for(;i&o;o>>=1)i^=o;if(i^=o,n<i){const l=e[n];e[n]=e[i],e[i]=l;const s=t[n];t[n]=t[i],t[i]=s}}for(let n=2;n<=r;n<<=1){const i=-2*Math.PI/n,o=Math.cos(i),l=Math.sin(i),s=n>>1;for(let f=0;f<r;f+=n){let u=1,d=0;for(let m=0;m<s;m++){const g=f+m,p=g+s,x=e[p]*u-t[p]*d,E=e[p]*d+t[p]*u;e[p]=e[g]-x,t[p]=t[g]-E,e[g]+=x,t[g]+=E;const h=u*o-d*l;d=u*l+d*o,u=h}}}}function $0(){O0=0,z0=0,I0.fill(0),G0=0,q0=0,Yo=0,Ac=0,qi=0,jo=0,ps=0,X0=!1,W0=0,K0=0,Mc=0,H0=0,kc=0,V0=0,Sc=0,Y0=0,Dc=0,j0=0}function lp(e,t,r){const n=2*Math.PI*t/e,i=Math.cos(n),l=Math.sin(n)/(2*r),s=1+l;return[(1-i)*.5/s,(1-i)/s,(1-i)*.5/s,-2*i/s,(1-l)/s]}function sp(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>Ym;if(n&&$m!==r){const o=Math.min(6500,r*.45);[Qm,Jm,Zm,ep,tp]=lp(r,o,.541196100146197),[rp,np,ap,ip,op]=lp(r,o,1.3065629648763766),$m=r}const i=Ym/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-W0+.995*K0;W0=l,K0=s;let f=s;if(n){const u=Qm*f+Jm*Mc+Zm*H0-ep*kc-tp*V0;H0=Mc,Mc=f,V0=kc,kc=u;const d=rp*u+np*Sc+ap*Y0-ip*Dc-op*j0;Y0=Sc,Sc=u,j0=Dc,Dc=d,f=d}for(X0||(ps=f,X0=!0,jo=0),jo+=i;jo>=1;){jo-=1;let u=i>0?1-jo/i:1;u<0?u=0:u>1&&(u=1);let d=ps+(f-ps)*u;d>1?d=1:d<-1&&(d=-1);let m=Math.floor(d*32767+.5);m>32767?m=32767:m<-32768&&(m=-32768),qi>=Vo&&(Yo=(Yo+1)%Vo,qi=Vo-1),jm[Ac]=m,Ac=(Ac+1)%Vo,qi++}ps=f}}function Q0(){if(_s){try{_s.port.onmessage=null,_s.disconnect()}catch{}_s=null}if(Lc){try{URL.revokeObjectURL(Lc)}catch{}Lc=null}if(hs){try{hs.onaudioprocess=null,hs.disconnect()}catch{}hs=null}if(gs){try{gs.disconnect()}catch{}gs=null}if(Gi&&(Gi(),Gi=null),ms&&(cancelAnimationFrame(ms),ms=0),Tc){for(const e of Tc.getTracks())try{e.stop()}catch{}Tc=null}if(Rc=null,dn){const e=dn;dn=null;try{e.close().catch(()=>{})}catch{}}}function cp(){xe&&xe(u_,un,Ho),_.requestFrame()}function Xi(e){un=e,e!==2&&$0(),Ho++,cp()}function fp(e){if(V||e!==Yt||un!==2||!Rc)return;Rc.getFloatTimeDomainData(Km);let t=0,r=0;for(let n=0;n<hr;n++){let i=Km[n];Number.isFinite(i)?i>4?i=4:i<-4&&(i=-4):i=0;const o=i-G0+.995*q0;G0=i,q0=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),wc[n]=o*Xm[n],yc[n]=0}O0=Math.min(1,Math.max(0,Math.sqrt(t/hr))),z0=Math.min(1,Math.max(0,r)),U1(wc,yc);for(let n=0;n<Ec;n++){const i=Hm[n],o=Vm[n];let l=0;for(let s=i;s<=o;s++)l+=wc[s]*wc[s]+yc[s]*yc[s];I0[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/P1:0))}Ho++,cp(),ms=requestAnimationFrame(()=>fp(e))}_.micStart=e=>{if(V)return 0;const t=Math.max(1,Math.min(bc,e|0));Yt++;const r=Yt;Q0(),Ec=t,$0(),un=1,Ho++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!V&&r===Yt&&Xi(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(V||r!==Yt)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(V||r!==Yt){for(const p of o.getTracks())try{p.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const p of o.getTracks())try{p.stop()}catch{}Xi(4);return}const s=new l,f=s.createMediaStreamSource(o),u=s.createAnalyser();u.fftSize=hr,u.smoothingTimeConstant=0,f.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const p=s.createScriptProcessor(2048,1,1),x=s.createGain();return x.gain.value=0,p.onaudioprocess=E=>{if(r!==Yt||un!==2)return;const h=E.inputBuffer;h&&h.numberOfChannels>0&&sp(h.getChannelData(0),s.sampleRate||48e3)},f.connect(p),p.connect(x),x.connect(s.destination),hs=p,gs=x,!0}catch(p){return console.warn("invar: mic ScriptProcessor PCM capture failed",p),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const p='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',x=URL.createObjectURL(new Blob([p],{type:"application/javascript"}));Lc=x,s.audioWorklet.addModule(x).then(()=>{if(r!==Yt||!dn)return;const E=new AudioWorkletNode(s,"invar-mic-pcm"),h=s.createGain();h.gain.value=0,E.port.onmessage=v=>{r!==Yt||un!==2||v.data&&v.data.length&&sp(v.data,s.sampleRate||48e3)},f.connect(E),E.connect(h),h.connect(s.destination),_s=E,gs=h}).catch(()=>{r!==Yt||!dn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");Tc=o,dn=s,Rc=u,C1(s.sampleRate||48e3,Ec);for(const p of o.getAudioTracks())p.addEventListener("ended",()=>{r===Yt&&(un===1||un===2)&&(Q0(),Xi(5))},{once:!0});const g=()=>{V||r!==Yt||un===2||!dn||dn.state!=="running"||(Gi&&(Gi(),Gi=null),Xi(2),ms=requestAnimationFrame(()=>fp(r)))};if(s.state==="running")g();else{const p=()=>{r!==Yt||!dn||typeof dn.resume=="function"&&dn.resume().then(()=>g()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const x=()=>p();window.addEventListener("pointerdown",x,{passive:!0}),window.addEventListener("keydown",x,{passive:!0}),Gi=()=>{window.removeEventListener("pointerdown",x),window.removeEventListener("keydown",x)}}p()}}).catch(o=>{if(V||r!==Yt)return;const l=o&&o.name?o.name:"";Xi(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},_.micStop=()=>{Yt++,Q0(),un=0,$0(),Ho++},_.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(Ec,Math.max(0,(t|0)-4));e[0]=un,e[1]=Ho,e[2]=O0,e[3]=z0;for(let n=0;n<r;n++)e[4+n]=I0[n];return 4+r},_.micReadPcm=(e,t)=>{if(!e||t<2||qi<=0)return 0;const r=(t|0)>>1,n=Math.min(qi,r);for(let i=0;i<n;i++){const o=jm[Yo]&65535;Yo=(Yo+1)%Vo,e[i*2]=o&255,e[i*2+1]=o>>8&255}return qi-=n,n*2};const J0=Math.PI/180;let Wi=0,ma=0,Za=0,Z0=0,eu=0,tu=0,Fc=null,Pc=-1,xs=0;function ru(){Z0=0,eu=0,tu=0}function up(){if(xs){try{clearTimeout(xs)}catch{}xs=0}}function Cc(){if(up(),Fc&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",Fc)}catch{}Fc=null,Pc=-1}function dp(){xe&&xe(d_,ma,Za),_.requestFrame()}function Uc(e){ma=e,e!==2&&ru(),Za++,dp()}function mp(e){const t=r=>{if(e!==Wi)return;up();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,i=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(i)&&!Number.isFinite(o)){Cc(),Uc(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(Pc>=0&&l-Pc<15)return;Pc=l,Z0=Number.isFinite(n)?n*J0:0,eu=Number.isFinite(i)?i*J0:0;let s=Number.isFinite(o)?o:0;s=(s%360+360)%360,s>180&&(s-=360),tu=s*J0,ma=2,Za++,dp()};Fc=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(xs=setTimeout(()=>{xs=0,!(e!==Wi||ma!==1)&&(Cc(),Uc(4))},1e3))}_.tiltStart=()=>{Wi++;const e=Wi;Cc(),ru();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return ma=4,Za++,0;if(ma=1,Za++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===Wi&&(n==="granted"?mp(e):Uc(3))}).catch(()=>{e===Wi&&Uc(3)})}catch{return ma=3,Za++,0}return 1}return mp(e),1},_.tiltStop=()=>{Wi++,Cc(),ma=0,ru(),Za++},_.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=ma,e[1]=Za,e[2]=Z0,e[3]=eu,e[4]=tu,5);const N1=512;let ei=0,Or=0,pa=0,Nc=0,ti=null,Bc="[]",Ic=0;const ri=new Map;let _r=[],nu=!1;function B1(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function vs(){nu||(nu=!0,Promise.resolve().then(()=>{nu=!1,xe&&xe(m_,Or,pa),_.requestFrame()}))}function pp(){const e=[],t=ti&&ti.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function au(){return JSON.stringify(pp().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function hp(){ri.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(ri.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),ri.clear(),ti)try{ti.onstatechange=null}catch{}ti=null,Bc="[]",_r=[],Nc=0}function I1(e,t,r){if(t!==ei||Or!==1||!ri.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const i=B1(n[0]);if(i===0||i!==n.length)return;for(let s=1;s<i;s++)if(n[s]>=128)return;if(_r.length>=N1*3){Nc++,vs();return}const o=i*16777216+n[0]*65536+(i>1?n[1]:0)*256+(i>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:_.now();_r.push(e,o,l),vs()}_.midiStart=()=>{if(Or===1)return 1;ei++;const e=ei;hp();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Or=2,pa++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return Or=3,pa++,0}return Or=1,pa++,Promise.resolve(n).then(i=>{if(e===ei){ti=i;try{i.onstatechange=()=>{if(e!==ei||Or!==1)return;const o=au();o!==Bc&&(Bc=o,pa++,vs())}}catch{}Bc=au(),pa++,vs()}},i=>{e===ei&&(Or=i&&i.name==="NotSupportedError"?2:3,pa++,vs())}),1},_.midiStop=()=>{ei++,hp(),Or=0,pa++},_.midiInputs=()=>Or===1&&ti?au():"[]",_.midiOpen=e=>{if(Or!==1||!ti)return 0;const t=pp().find(o=>String(o.id)===String(e));if(!t)return 0;Ic=Ic>=2147483646?1:Ic+1;const r=Ic,n=ei,i=o=>I1(r,n,o);try{t.addEventListener("midimessage",i);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return ri.set(r,{port:t,listener:i}),r},_.midiClose=e=>{const t=ri.get(e);if(!t)return;ri.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(ri.forEach(i=>{i.port===t.port&&(r=!0)}),!r)try{const i=t.port.close&&t.port.close();i&&i.catch&&i.catch(()=>{})}catch{}const n=[];for(let i=0;i<_r.length;i+=3)_r[i]!==e&&n.push(_r[i],_r[i+1],_r[i+2]);_r=n},_.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,_r.length/3);e[0]=Or,e[1]=pa,e[2]=Nc,e[3]=n,Nc=0;for(let i=0;i<n*3;i++)e[4+i]=_r[i];return _r=_r.slice(n*3),4+n*3};function Oc(e){try{e()}catch(t){try{console.error(t)}catch{}}}function O1(){const e=kf;if(kf=null,e&&Oc(e),kl.size>0){const t=Array.from(kl);kl.clear();for(const r of t)Oc(r.fn)}}function iu(){return Ke.isLost()?!1:(Is=typeof performance<"u"&&performance.now?performance.now():0,xi||(xi=!0,te===0&&(Os=!0,Un=null,O1())),!0)}let Un=null;function $o(e,t=-1,r=0){if(!(!Un||te!==0||xi))try{Un(e,t,r)}catch{}}const z1={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},bs={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},G1={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};_.setBootStage=e=>{Un=typeof e=="function"?e:null},_.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const i=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=i!==""&&i!==bs.runtime,s=o!==""&&o!==bs.start;let f=!1,u=!1,d=-1,m=-1,g=-1,p=0,x=t&&t.textContent||(l?i:bs.runtime),E,h;r&&x&&r.setAttribute("aria-valuetext",x);const v=(w,b=-1,T=0)=>{if(f||u&&w!=="ready")return;const R=z1[w];if(R===void 0||R<d)return;let M=G1[w],k="";if(w==="shaders"&&b>=0&&T>0){if(T!==p)p=T,g=-1;else if(R===d&&b<g)return;const P=Math.min(b,T);g=Math.max(g,P),M=.65+P/T*.29,k=s?o:`Compiling shaders \xB7 ${P}/${T}`}else w!=="ready"&&(k=R<=3?l?i:bs[w]:s?o:bs[w]);const L=w!=="ready"&&M!=null;let S=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));S!==null&&(w!=="ready"&&S>=100&&(S=99),S<m&&(S=m),m=S),d=R,e&&(S===null?E!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),E=null,h=null):(S!==E||L!==h)&&(e.className=L?"run":"",e.style.width=S+"%",r?.setAttribute("aria-valuenow",""+S),E=S,h=L)),k&&k!==x&&(t&&(t.textContent=k),r?.setAttribute("aria-valuetext",k),x=k),w==="ready"&&(f=!0,Un===v&&(Un=null))},A=()=>{u=!0,Un===v&&(Un=null)};return _.setBootStage(v),{step:v,stop:A}},_.isShaderWaiting=()=>!V&&(mr!==0||ne==="pending"&&Xs()||ne==="webgpu"&&(!Os||zs>0)),_.setOnFirstPresented=e=>{Os?typeof e=="function"&&Oc(e):kf=typeof e=="function"?e:null},_.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(Os)return Oc(e),()=>{};const t={fn:e};return kl.add(t),()=>{kl.delete(t)}};function ou(e=!1){return e&&!Dr?!1:Ap(Va,()=>q1(e))}function q1(e){const t=Va,r=So,n=Do,i=Lo;te===0&&Ce===void 0&&t>0&&bn===null&&(Ce=G_());let o=te===0&&Ce,l=!1;if(o){if(a.isContextLost())return Kt(o),!1;if(!l0()||typeof requestAnimationFrame!="function")Kt(o),o.fence?.draw&&(bo(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(wo())return Kt(o),er=Ze=!0,!1;if(o.fence){const T=o.fence.sync;if(o0(o.fence))T&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<tc)return Gl();o.overdue=!0,bo(o.fence,!1)}o.fence.draw&&Kt(o),o.fence.failed?(l=!0,o=Ce=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}ir=1,Ro=v0(),Mo=(e||ko)&&Ao===xa,ko=!1,Ao=xa,(!o||!er||Zr!==Ln||Ua!==ue)&&(Sr++,g0(t,Sr));const s=Gd(t,ue,!!o);if(o&&a.isContextLost())return Kt(o),!1;o?.turn&&!s.includes(o.turn.pend)&&Kt(o);const f=te===0&&!xi&&Un!==null;if(t>0&&s.length>0&&!l&&l0()&&!(a.isContextLost&&a.isContextLost())&&(te===0?typeof requestAnimationFrame=="function":!!(ae[te]&&!ae[te].closed&&typeof ae[te].win.requestAnimationFrame=="function"))){qd(s);const R=typeof performance<"u"&&performance.now?performance.now():0;let M=0,k;for(let L=0;L<s.length;L++){const S=s[L],P=o&&o.overdue&&!S.done&&S.fence?.sync;Xd(S)?(M++,P&&!S.fence.failed&&(o.overdue=!1)):k=S}if(o){if(s.some(L=>L.fence?.failed))Kt(o),o=Ce=null;else{if(k)return Kt(o),o.fence=k.fence,o.started=R,f&&$o("shaders",-1,s.length),Gl();if(X_(s,o))return Gl()}if(a.isContextLost())return!1;if(o=Ce,o&&s.links)return Gl()}else if(M<s.length){f&&$o("shaders",An()?M:-1,s.length),(!qt||M>gi)&&(qt=R||Number.MIN_VALUE,gi=M),te===0&&wo()&&($n=!0);const L=An()?S_:tc;if(!(qt>0&&R>qt&&R-qt>=L))return Gl()}else f&&An()&&$o("shaders",M,s.length);!o&&te===0&&Ce===null&&!l&&qt>0&&!$n&&!wo()&&M===s.length&&Hd()&&!s.some(L=>L.fence?.failed)&&R>qt&&R-qt>=D_&&(Ce=Vd())}Il(),qt=0,gi=0,$n=!1,s.links&&a0(s,!1),z_(s),f&&$o("draw"),F0(t,Z.width/ue,Z.height/ue,ue),Oo=!0;let u=or;or=!1;const d=!Ut||Ze||fn||er;er=!1,d&&(u=!1);const m=u&&!mt&&!mc();u&&!m&&(!mt||!Ee||Ee.w!==Z.width||Ee.h!==Z.height||mc())&&(u=!1,Ze=!0);const g=!d&&!Ze&&ca,p=Mt.length,x=g?[]:null;if(g){for(let T=0;T<it;T++){const R=Ue[T];R.active&&R.settleLeft>0&&Mt.push([R.cx-R.hx-4,R.cy-R.hy-4,R.hx*2+8,R.hy*2+8])}for(const T of ee.slots)T.who!==0&&T.settleLeft>0&&Mt.push([T.cx-T.hx-2,T.cy-T.hy-2,T.hx*2+4,T.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,Ze=!0);const E=d||Ze,h=!!(Ee&&Ee.w===Z.width&&Ee.h===Z.height&&!a.isContextLost()&&bn===null&&!fa&&nt<0),v=!!(E&&o&&o.used&&!a.isContextLost()),A=v||E&&h||m;if((!E||A)&&u1(v),!Ee||E&&!A)return Ut=!1,Ze=!1,Mt=[],mt=!1,We=null,zc(t),Ya=!1,Gc(t,r,n,i,!1),Oo=!1,fn=Vt,w0(!0,Sr),fc(),iu();const w=wm(!E&&mt,x,p);Bi.clear(),ss.clear(),Io.clear(),Er=Z.width,Tr=Z.height,En=ue,w&&ym(w,t,t>0?Qa:null,[Er,Tr,ue,r,n,i],Io,x);let b=!1;if(u&&mt&&w&&(d1(),Ve&&m1(Ee.fb,Ve.fb,w)&&(b=!0,We=Ve.fb)),b||(We=Ee.fb),zc(t),Ya=!1,!w||u&&!b)Gc(t,r,n,i,!1),fn=Vt;else if(w.length){let T=!1;for(const R of w){for(let M=0;M<4;M++)$[M]=R[M];Gc(t,r,n,i,!0),T=T||Vt}fn=T}if(b){const T=Ee;Ee=Ve,Ve=T}return Oo=!1,Bi.clear(),ss.clear(),Io.clear(),w0(!w||u&&!b,Sr),fc(),mt=!fn,We=null,a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,Ee.fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blitFramebuffer(0,0,Ee.w,Ee.h,0,0,Ee.w,Ee.h,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),iu()}function X1(e,t,r,n,i){if(ko=Ep(),Y1())return ko=!1,v0(),fc(),s0(),"quiet";const o=t*F;if(c.length<o+F&&(c=new Float32Array(o*2+F)),typeof e.subarray=="function")c.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)c[l]=e[l];return Gm(c,t),c.fill(0,o,o+F),c[o]=-16,c[o+1]=-16,c[o+2]=Xt+32,c[o+3]=Tt+32,c[o+8]=r,c[o+9]=n,c[o+10]=i,c[o+11]=1,c[o+16]=-1e9,c[o+17]=-1e9,c[o+18]=1e9,c[o+19]=1e9,Ln++,kt=-1,Va=t,So=r,Do=n,Lo=i,Dr=!0,ou(!1)?(s0(),"presented"):"deferred"}function lu(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const i=n.createImageData(t.w,t.h);i.data.set(t.px),n.putImageData(i,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function W1(e){if(e){if(Ke.kind==="webgpu"&&typeof Ke.readCanvasRgbaAsync=="function"){const t=wt,r=te;Ke.readCanvasRgbaAsync().then(n=>{!n||wt!==t||V||r!==0&&(!ae[r]||ae[r].closed)||lu(e,n)}).catch(()=>{});return}lu(e,Ke.readCanvasRgba())}}function K1(){if(bn===null)return;const e=bn;bn=null,W1(e)}const Qo=new Map;let mn=new Float32Array(0),zr=0,ha=0;const _p=8,pn=new Float32Array(20*_p);function gp(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function xp(e,t,r){const n=e[t],i=e[t+1],o=e[t+2],l=e[t+3];let s=Math.min(n,n+o)-r,f=Math.min(i,i+l)-r,u=Math.max(n,n+o)+r,d=Math.max(i,i+l)+r;if(e[t+18]<e[t+16]||e[t+19]<e[t+17])return!0;for(const m of H1){const g=t+(m===60?24:44);if(m!==16&&!(e[g]>0||e[g+1]>0||e[g+2]>0||e[g+3]>0))continue;const p=t+m;if(s=Math.max(s,e[p]-2),f=Math.max(f,e[p+1]-2),u=Math.min(u,Math.max(e[p],e[p+2])+2),d=Math.min(d,Math.max(e[p+1],e[p+3])+2),u<s||d<f)return!0}return!1}const H1=[16,60,40];_.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*F||r.length<n){Qo.delete(e);return}const i=new Float32Array(n*F),o=new Int32Array(n);i.set(t.length===i.length?t:t.subarray(0,i.length));let l=!1,s=!0,f=!0;for(let u=0;u<n;u++){const d=u*F,m=i[d+5];o[u]=r[u],m===13&&(l=!0);const g=gp(i,d);(g<0||!Number.isFinite(g))&&(s=!1);for(let p=0;s&&p<4;p++)(!Number.isFinite(i[d+p])||!Number.isFinite(i[d+16+p]))&&(s=!1);(Math.round(m)===8||g>=0&&xp(i,d,g))&&(f=!1);for(let p=d;f&&p<d+F;p++)(Object.is(i[p],-0)||Number.isNaN(i[p]))&&(f=!1)}Qo.set(e,{owner:te,a:i,masks:o,n,heads:l,allCullable:s,copy:f})};function vp(e,t,r,n){for(let i=16;i<20;i++)(i<18?e[t+i]<r[n+i]:e[t+i]>r[n+i])&&(e[t+i]=r[n+i])}function bp(e,t,r,n,i,o){const l=n?n[i]:0,s=n?n[i+1]:0,f=ha?-1:gp(e,t);if(f>=0&&o){const m=e[t],g=e[t+1],p=e[t+2],x=e[t+3];if(n[i+18]<n[i+16]||n[i+19]<n[i+17]||Math.max(m,m+p)+l+f<n[i+16]-2||Math.min(m,m+p)+l-f>n[i+18]+2||Math.max(g,g+x)+s+f<n[i+17]-2||Math.min(g,g+x)+s-f>n[i+19]+2)return}const u=zr*F,d=mn;if(d.set(e.subarray(t,t+F),u),n){d[u]+=l,d[u+1]+=s;for(let m=0;m<4;m++){const g=m&1?s:l;r&1<<m&&(d[u+16+m]+=g),r&16<<m&&(d[u+40+m]+=g),r&16384<<m&&(d[u+60+m]+=g)}if(d[u+5]===17)for(let m=32;m<40;m+=2)d[u+m]+=l,d[u+m+1]+=s;else r&256&&(d[u+33]+=l,d[u+34]+=s),r&512&&(d[u+52]+=s),r&1024&&(d[u+54]+=s),r&2048&&(d[u+56]+=l),r&4096&&(d[u+58]+=l);o&&vp(d,u,n,i)}f>=0&&xp(d,u,f)||(zr++,ha?ha--:Math.round(d[u+5])===8&&(ha=Math.max(0,Math.trunc(Math.fround(d[u+12]+.5)))))}function wp(e,t,r,n){const i=Math.min(r,Math.max(1,e[t+14]|0)),o=n<_p&&Qo.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(o&&o.owner===te&&(o.heads||l>=0&&l<=o.n-i)){const u=!!(e[t+16]||e[t+17]||e[t+18]||e[t+19]);if(!n&&!ha&&e[t+11]>=1&&o.allCullable)return i;if(!o.heads&&o.copy&&!ha&&!u&&e[t]===0&&e[t+1]===0)return mn.set(l===0&&i===o.n?o.a:o.a.subarray(l*F,(l+i)*F),zr*F),zr+=i,i;for(let d=o.heads?0:l;d<o.n&&s<i;d++){const m=d*F;if(o.a[m+5]!==13){bp(o.a,m,o.masks[d],e,t,u),s++;continue}const g=n*20;pn.set(o.a.subarray(m,m+20),g),pn[g]+=e[t],pn[g+1]+=e[t+1],pn[g+15]+=e[t+15],u&&(pn[g+16]||pn[g+17]||pn[g+18]||pn[g+19]?vp(pn,g,e,t):pn.set(e.subarray(t+16,t+20),g+16)),s+=wp(pn,g,i-s,n+1)}}const f=Math.min(i-s,ha);return f&&(mn.fill(0,zr*F,(zr+f)*F),zr+=f,ha-=f),i}function V1(e,t){const r=mn,n=1-t;let i=0;for(let o=e;o<zr;o++){const l=o*F,s=r[l+5];if(s===14){i++;continue}s===15&&(i=Math.max(0,i-1)),!i&&(r[l+11]*=n,s===0||s===16?r[l+15]*=n:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function yp(e,t){let r=0;for(;r<t&&e[r*F+5]!==13;)r++;if(r>=t)return!1;mn.length<t*F&&(mn=new Float32Array(2*t*F)),zr=ha=0;for(let n=0;n<t;){const i=n*F;if(e[i+5]!==13)bp(e,i,0,null,0,!1),n++;else{const o=zr;n+=wp(e,i,t-n,0),e[i+11]&&V1(o,e[i+11])}}return!0}_.present=(e,t,r,n,i)=>{!(Ut&&Ke.canPresentQuiet?.())&&yp(e,t)&&(e=mn,t=zr);const o=Ke.present(e,t,r,n,i);return o==="deferred"&&te===0&&(Lf=!0),bn!==null&&o==="presented"&&K1(),o};function Ep(){return Ut&&!Ze&&!or&&Mt.length===0&&!fn&&!!Ee&&mt&&Ee.w===Z.width&&Ee.h===Z.height}function Tp(){return Ep()&&!ca&&!Wc()&&nt<0&&!fa&&bn===null}function Y1(){return Tp()?(Ut=!1,!0):!1}let kt=-1;function zc(e){if(kt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>aa&&(console.warn("invar: instances past "+aa*64+" not drawn: "+t),r=aa),!Yr||r>lo){let l=lo||16;for(;l<r;)l*=2;l>aa&&(l=r),Yr&&a.deleteTexture(Yr),Yr=rm(ad,l),lo=l}a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Yr);const n=Math.min(t,r*64),i=n>>6,o=n&63;i>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,0,ad,i,a.RGBA,a.FLOAT,c,0),o>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,i,o*16,1,a.RGBA,a.FLOAT,c,i*64*F),a.activeTexture(a.TEXTURE0),kt=e}function Rp(e,t){let r=0,n=0,i=0;for(let o=e;o<t;){if(Math.round(c[o*F+5])===8){o+=1+M0(o,t);continue}const l=c[o*F+20]|0;let s=o+1;if(l<0){for(;s<t&&(c[s*F+20]|0)===l;)s++;if(l!==i){i=l;const f=Ne&&!_c&&Io.get(o),u=f&&f.end===s?f.m:Ui(o,s,t);u&&(!Ne||!L0(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=s}(r>ra||n>na)&&(_m(r,n),Pn())}function Gc(e,t,r,n,i,o=1,l=Z.width,s=Z.height,f=ue){Fn.clear();const u=e*F;xc=_.env("INVAR_STRIPS")!=="0",fs=_.env("INVAR_FAST_RECT")!=="0",Vt=!1,Ne=i;const d=We,m=Ne,g=$[0],p=$[1],x=$[2],E=$[3];Er=l,Tr=s,En=f,a.bindFramebuffer(a.FRAMEBUFFER,We),a.viewport(0,0,l,s),i?(a.enable(a.SCISSOR_TEST),a.scissor($[0],$[1],$[2],$[3])):a.disable(a.SCISSOR_TEST);let h=0;if(e&&o===1&&fs&&l<=4096&&s<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&c[0]===0&&c[1]===0&&c[2]*f===l&&c[3]*f===s&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&C0(0,l/f,s/f,c[8],c[9],c[10]))for(a.clearColor(c[8],c[9],c[10],1),h=1;h<e&&us(h);){const U=h*F;if(c[U+8]!==c[8]||c[U+9]!==c[9]||c[U+10]!==c[10]||c[U+11]!==1)break;h++}else a.clearColor(t,r,n,o);if(a.clear(a.COLOR_BUFFER_BIT),e===0){i&&(a.disable(a.SCISSOR_TEST),Ne=!1);return}const v=Gd(e,f),A=Mi(16,Sa,v),w=Mi(1,Ef,v);$e=null,dt.fill(0),Je.fill(0),jl.fill(0),$l=0,Ql=0,Lr=0,x0(),a.bindVertexArray(Vn),kt!==e&&zc(e),Pn();let b=e;for(;b>0&&Math.round(c[(b-1)*F+5])===12;)b--;Oo||F0(e,l/f,s/f,f);const T=e>0?Qa:null,R=new Map;hc.clear();let M=0,k=!1,L=!1,S=-1;if(!h&&o>=1&&f>0){const U=l/f,O=s/f;for(;h<b&&C0(h,U,O,t,r,n);)h++}const P=[];let Q=0;const q=Eo,G=2/(f>0?f:1),H=i?[$[0]/f-G,(s-($[1]+$[3]))/f-G,($[0]+$[2])/f+G,(s-$[1])/f+G]:null;let X=null;for(;h<e;){const U=c[h*F+20]|0,O=Math.round(c[h*F+5]);if(O===12){h++;continue}if(k0(O)&&(M=0),O===14){if(P.length>=oc){Q++,h++;continue}const B=h*F,z=Math.abs(c[B+7]),j=z<=0&&c[B+6]>.5,J=Math.fround(f),me=z>0?Math.fround(Math.ceil(Math.fround(3*z))+2):0,fe=Math.fround(me*J),he=Math.fround(c[B]*J),_e=Math.fround(c[B+1]*J),st=Math.fround(Math.fround(c[B+2]+me)*J),Ot=Math.fround(Math.fround(c[B+3]+me)*J),ge=Math.max(0,Math.floor(he-fe)),Xn=Math.max(0,Math.floor(_e-fe)),mi=Math.min(l,Math.ceil(he+st)),to=Math.min(s,Math.ceil(_e+Ot)),St=mi-ge,_t=to-Xn,Dt=s-(Xn+_t);if(St<=0||_t<=0||!j&&z<=0){P.push({px0:ge,py0:Xn,pb0:Dt,w:St,h:_t,sigma:j?-1:z,active:!1}),h++;continue}if(i&&P.length===0&&(mi+2<=$[0]||ge>=$[0]+$[2]+2||Dt+_t+2<=$[1]||Dt>=$[1]+$[3]+2)){const xt=em(h,e,!0);if(xt>=0){!j&&(!Re||St>on||_t>ln)&&(a.activeTexture(a.TEXTURE2),lc(St,_t),Pn()),h=xt+1;continue}}const zt=P.length,gt={px0:ge,py0:Xn,pb0:Dt,w:St,h:_t,sigma:j?-1:z,active:!0};if(!zt&&!j&&z>0&&Number.isFinite(z)&&St>0&&_t>0){const xt=em(h,e);if(gt.bits=tm(h,xt),gt.bits&&H_(gt,l,s,f)){gt.cachedLevel=Mr.k,P.push(gt),h=xt;continue}}const Wr=zt===0&&!j&&ge===0&&Dt===0&&K_(h,e);let Qt=zt===0&&!j&&ge===0&&Dt>0&&!!gt.bits&&!Wa&&!qa&&!Xa&&!ki&&!Si&&c[B+5]===14;if(Qt){const xt=h+1+gt.bits.length/F;Qt=c[xt*F+5]===15;for(let Gt=h+1;Qt&&Gt<xt;Gt++){const Wn=Gt*F;Qt=c[Wn+5]===0&&c[Wn+6]===0&&c[Wn+21]===0&&c[Wn+22]===0&&!(T&&T[Gt])&&c[Wn+53]===0&&c[Wn+55]===0&&c[Wn+57]===0&&c[Wn+59]===0}}const pi=Wr||Qt;if(pi?lc(St,_t):Y_(zt,l,s),zt===0&&h+1<e&&c[B+5]===14&&c[B+F+5]===15&&c[B+7]>0&&Number.isFinite(z)&&Zd(B)&&Zd(B+F)){lc(St,_t),Pn(),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),h+=2;continue}!L&&S>=0&&(Rp(S,e),L=!0),gt.direct=pi,P.push(gt),pi&&(Mr=null),We=pi?Re[0].fb:ar[zt],Ne=!0,$[0]=ge,$[1]=Dt,$[2]=St,$[3]=_t,a.bindFramebuffer(a.FRAMEBUFFER,We),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),Pn(),h++;continue}if(O===15){if(Q>0){Q--,h++;continue}if(P.length===0){h++;continue}const B=P.pop();if(!B.active){h++;continue}const z=P.length,j=B.sigma<0;let J=B.cachedLevel??0;if(!j&&B.cachedLevel===void 0){Mr=null,B.direct||lc(B.w,B.h);const fe=vo(B.sigma*f,3,!1);J=fe.k;const he=fe.sg,_e=[B.w,0,0,0],st=[B.h,0,0,0];for(let ge=1;ge<=3;ge++)_e[ge]=_e[ge-1]+1>>1,st[ge]=st[ge-1]+1>>1;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),B.direct||(a.bindFramebuffer(a.FRAMEBUFFER,Re[0].fb),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.bindFramebuffer(a.READ_FRAMEBUFFER,ar[z]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,Re[0].fb),a.blitFramebuffer(B.px0,B.pb0,B.px0+B.w,B.pb0+B.h,0,0,B.w,B.h,a.COLOR_BUFFER_BIT,a.NEAREST));let Ot=!0;for(let ge=1;ge<=J&&Ot;ge++)Ot=Be(Re[ge-1],_e[ge-1],st[ge-1],Re[ge],_e[ge],st[ge],1,0,0,0,!0);if(Ot&&he>.3){const ge=V_(J);Ot=Be(Re[J],_e[J],st[J],ge,_e[J],st[J],2,he,1,0,!0)&&Be(ge,_e[J],st[J],Re[J],_e[J],st[J],2,he,0,1,!0)}Ot?B.bits&&Re[J]?.t&&!A0()&&(Mr={...B,tw:l,th:s,sc:f,blPyW:on,blPyH:ln,k:J,bits:B.bits.slice()}):J=0}let me=P.length-1;for(;me>=0&&!P[me].active;)me--;if(me>=0){const fe=P[me];We=ar[me],Ne=!0,$[0]=fe.px0,$[1]=fe.pb0,$[2]=fe.w,$[3]=fe.h}else We=d,Ne=m,$[0]=g,$[1]=p,$[2]=x,$[3]=E;if(Pn(),Ge.set(c.subarray(h*F,(h+1)*F)),Ge[0]=B.px0/f,Ge[1]=B.py0/f,Ge[2]=B.w/f,Ge[3]=B.h/f,Ge[4]=0,Ge[5]=4,Ge[6]=0,Ge[7]=0,Ge[8]=1,Ge[9]=1,Ge[10]=1,j)Ge[12]=B.px0/l,Ge[13]=(B.pb0+B.h)/s,Ge[14]=B.w/l,Ge[15]=-B.h/s;else{const fe=1<<J,he=Re[J].w,_e=Re[J].h;Ge[12]=0,Ge[13]=B.h/(fe*_e),Ge[14]=B.w/(fe*he),Ge[15]=-B.h/(fe*_e)}Ge[20]=Ge[21]=Ge[22]=Ge[23]=0,Ge.fill(0,32,40),yo(4),c0(1),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,j?Ar[z]:Re[J].t),im(Ge),a.drawArraysInstanced(a.TRIANGLES,0,6,1),a.bindTexture(a.TEXTURE_2D,Yr||we),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),h++;continue}if(O===8){let B=Math.round(c[h*F+12]);B<0&&(B=0),h+1+B>e&&(B=e-h-1);const z=h*F;if(B<=0||c[z+11]<=.001||c[z+2]<=0||c[z+3]<=0){h+=1+B;continue}Ya=!0;const j=Tn(),J=Math.max(c[z+7],0),me=Math.max(c[z+14],0),fe=J*3+me+4;let he=c[z],_e=c[z+1],st=c[z]+c[z+2],Ot=c[z+1]+c[z+3],ge=1e9,Xn=1e9,mi=-1e9,to=-1e9,St=!1,_t=!1;for(let He=h+1;He<h+1+B;He++){const ve=He*F,ao=Math.round(c[ve+5]);if(ao===12||c[ve+2]<=0||c[ve+3]<=0)continue;ao!==17&&c[ve+32]!==0&&(St=!0);const Ma=ao===0&&c[ve+23]<-.5&&c[ve+23]>-2.5&&c[ve+21]===0&&c[ve+22]===0,hi=ao===2?Math.abs(c[ve+7])*3+2:Ma?9:1,io=c[ve]-hi,Qe=c[ve+1]-hi,bf=c[ve]+c[ve+2]+hi,wf=c[ve+1]+c[ve+3]+hi;io<he&&(he=io),Qe<_e&&(_e=Qe),bf>st&&(st=bf),wf>Ot&&(Ot=wf),io<ge&&(ge=io),Qe<Xn&&(Xn=Qe),bf>mi&&(mi=bf),wf>to&&(to=wf),_t=!0}if(!_t){h+=1+B;continue}let Dt=c[z]-fe,zt=c[z+1]-fe,gt=c[z]+c[z+2]+fe,Wr=c[z+1]+c[z+3]+fe;if(!St&&c[z+32]===0){const He=J*3+2;if(Dt=Math.max(Dt,ge-He),zt=Math.max(zt,Xn-He),gt=Math.min(gt,mi+He),Wr=Math.min(Wr,to+He),gt<=Dt||Wr<=zt){h+=1+B;continue}}else Dt=he-fe,zt=_e-fe,gt=st+fe,Wr=Ot+fe;const Qt=Math.floor(Dt*j)/j,pi=Math.floor(zt*j)/j,xt=Math.min(Math.max(1,Math.ceil((gt-Qt)*j)),Math.max(en(),2048)),Gt=Math.min(Math.max(1,Math.ceil((Wr-pi)*j)),Math.max(tn(),2048));if(H&&!P.length&&!Ni(X||(X=pc(Bo(e))),h,H)){for(let He=h+1;He<=h+B;He++){const ve=c[He*F+20]|0;ve>0&&ve<=qr&&!qe.get(ve)?.tex&&(Vt=!0)}(!at||xt>nn||Gt>an)&&(a.activeTexture(a.TEXTURE2),gm(xt,Gt),Pn()),h+=1+B;continue}gm(xt,Gt);const Wn=$e;a.bindFramebuffer(a.FRAMEBUFFER,at[0].fb),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.viewport(0,0,xt,Gt),a.enable(a.SCISSOR_TEST),a.scissor(0,0,xt,Gt),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),ki=Qt,Si=pi,qa=xt/j,Xa=Gt/j,Wa=Gt,bt++;let Aa=h+1,qh=h+1+B;for(;Aa<qh;){const He=c[Aa*F+20]|0,ve=Math.round(c[Aa*F+5]);if(ve===5||ve===6||ve===8||ve===9||ve===12||ve===14||ve===15||He<0){Aa++;continue}const ao=Ri(ve);let Ma=Aa+1;for(;Ma<qh&&(c[Ma*F+20]|0)===He;){const Qe=Math.round(c[Ma*F+5]);if(Qe===5||Qe===6||Qe===8||Qe===9||Qe===12||Qe===14||Qe===15||(ao?Qe!==ve:Ri(Qe)))break;Ma++}let hi=we,io=1;if(He>qr){const Qe=zi(He);if(!Qe||!Qe.tex){Aa=Ma;continue}hi=Qe.tex}else if(He>0){const Qe=qe.get(He);Qe&&Qe.tex?(hi=Qe.tex,io=Qe.mips||1):Vt=!0}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,hi),yo(ao?ve:br),c0(io),da(Aa,Ma-Aa),Aa=Ma}const ro=[xt,xt+1>>1,(xt+1>>1)+1>>1],no=[Gt,Gt+1>>1,(Gt+1>>1)+1>>1],Xh=J*j;let{k:ct,sg:ed}=vo(Xh,2,!0);if(Xh>.25){a.disable(a.BLEND),rs();let He=!0;for(let ve=1;ve<=ct&&He;ve++)He=Be(at[ve-1],ro[ve-1],no[ve-1],at[ve],ro[ve],no[ve],1,0,0,0);He&&ed>.3&&(He=Be(at[ct],ro[ct],no[ct],at[3],ro[ct],no[ct],2,ed,1,0)&&Be(at[3],ro[ct],no[ct],at[ct],ro[ct],no[ct],2,ed,0,1)),He||(ct=0)}else ct=0;ki=0,Si=0,qa=0,Xa=0,Wa=0,$e=at[ct].t;const gf=at[ct].w,xf=at[ct].h,vf=1<<ct;dt[0]=j/vf/gf,dt[1]=-j/vf/xf,dt[2]=-(Qt*j)/vf/gf,dt[3]=(Gt+pi*j)/vf/xf,Je[0]=.5/gf,Je[1]=.5/xf,Je[2]=(ro[ct]-.5)/gf,Je[3]=(no[ct]-.5)/xf,Pn(),yo(8),da(h,1),$e=Wn,a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,$e||we),h+=1+B;continue}const Y=O===9,K=U>=0&&O!==6&&Ri(O),re=U===0&&O===0&&us(h)&&Ud(),de=U===0&&!re,se=de?n0(O,h*F):O;let ce=se;de&&(se===16||se===1)&&zl(h*F,f)&&(ce=se===16?A:w);const ke=T&&U>=0?T[h]:0;let y=h+1;for(;y<e&&(c[y*F+20]|0)===U;){const B=Math.round(c[y*F+5]);if(B===8||B===14||B===15||B===9!==Y||(U<0||K?B!==O:!Y&&Ri(B))||U===0&&O===0&&us(y)!==re||de&&(O===0||O===11)&&n0(O,y*F)!==se||U>=0&&(T?T[y]:0)!==ke)break;ce!==se&&!zl(y*F,f)&&(ce=se),y++}if(U<0){const B=U!==M;Ya=!0,S<0&&(S=h);const z=B&&i&&!P.length&&Io.get(h);if(z&&z.end===y&&!ls.has(U)&&L0(z.m,2)){M=U,k=!1,h=y;continue}if(L||(L=!0,Rp(S,e)),U!==M&&(k=w1(h,y,e,b,t,r,n,q,T),M=U,k&&P.length===0&&gc>=0&&ls.has(U)&&(hc.add(gc),R.set(U,{bt:$e,map:Float32Array.from(dt),uvc:Float32Array.from(Je)}))),k){P.length===0&&mm(h,y,jl,Sr,B);const j=O===6&&c[h*F+23]>0;if(O===6&&!j){let J=h;for(;J<y;){const me=ec(J*F);let fe=J+1;for(;fe<y&&ec(fe*F)===me;)fe++;yo(Mi(me,wl[me],v)),da(J,fe-J),J=fe}}else{const J=O===6?6:Ri(O)?O:br;yo(J),da(h,j?1:y-h)}}h=y;continue}const D=y;if(re){for(;h<y&&c[h*F+11]===0;)h++;if(h===y)continue;for(;c[(y-1)*F+11]===0;)y--}if(Ne&&H&&P.length===0&&!Y&&O!==17&&(U===0||U>qr||qe.get(U)?.tex)){const B=X||(X=pc(Bo(e)));let z=!1;for(let j=h;j<y;j++)if(Ni(B,j,H)){z=!0;break}if(!z){h=D;continue}}let W=!1,I=null,oe=null,le=null;if(ke<0){const B=R.get(ke);B&&(I=$e,oe=Float32Array.from(dt),le=Float32Array.from(Je),$e=B.bt,dt.set(B.map),Je.set(B.uvc),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,$e||we),bt++,W=!0)}const pe=()=>{W&&($e=I,dt.set(oe),Je.set(le),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,$e||we),bt++)};re?(et=Kn,Ht(Kn),a.uniform2f(El,l/f,s/f),a.uniform1f(Tl,f),a.uniform1f(Rl,s-ac()),a.uniform1i(Al,$d())):(de&&K&&(ce=Mi(ce,wl[ce],v)),yo(K?ce:br));const lt=Y?null:zi(U),Gn=te===0||U>qc&&U<=Ye,qn=!lt||!lt.tex?null:Gn?lt.tex:bx(ae[te],U,lt);if(!Y&&U>qr&&!qn){U>Ye&&(Vt=!0),pe(),h=D;continue}!Y&&U>0&&U<=qr&&!qn&&(Vt=!0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,qn||we),re||c0(qn&&U>0&&U<=qr&&lt&&lt.mips?lt.mips:1),Y?(a.enable(a.BLEND),a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),da(h,y-h),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)):U===0?M1(h,y,e):da(h,y-h),pe(),h=D}hc.clear(),P.length>0&&(We=d,Ne=m,$[0]=g,$[1]=p,$[2]=x,$[3]=E,a.bindFramebuffer(a.FRAMEBUFFER,We)),(i||P.length>0)&&a.disable(a.SCISSOR_TEST),Ne=!1}const Ae=new Map,qc=8388608;function ws(e){e.inPicture&&!V&&Le(e.wid,()=>{kt=Zr=-1,Ze=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Fs(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Xc(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!V&&!e.doc.hidden&&Le(e.wid,()=>b0(e.wid)))}function Wc(){for(const e of Ae.values())if(e.wid===te&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function j1(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const i=tt();if((i?e.wgpuView:e.tex&&e.context===a&&e.glGen===wr)&&!e.videoDirty)return e.videoValid;try{if(i){if(!Dh(e,t))return!1}else{if(!a||a.isContextLost()||r>aa||n>aa||(a.activeTexture(a.TEXTURE1),(!e.tex||e.context!==a||e.glGen!==wr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=a,e.glGen=wr,e.tex=Yu(),!e.tex)))return!1;a.bindTexture(a.TEXTURE_2D,e.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t)}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return xa++,!0}function Ap(e,t){if(!Ae.size)return t();Er=Z.width,Tr=Z.height,En=ue;const r=Bo(e),n=[],i=c;for(const o of Ae.values())o.kind===1&&o.wid===te&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],s=l*F,f=Ae.get(i[s+20]-qc);if(!f||f.kind!==1||f.wid!==te||f.clip.style.display==="none")continue;const u=Math.max(0,i[s],i[s+16]),d=Math.max(0,i[s+1],i[s+17]),m=Math.min(Er/ue,i[s]+i[s+2],i[s+18]),g=Math.min(Tr/ue,i[s+1]+i[s+3],i[s+19]);if(!(m<=u||g<=d))for(const[p,x]of r.tidAt){if(x[0]<=l||r.kind[x[0]]!==5&&r.kind[x[0]]!==6)continue;const E=Mm(r,p,e,ue,null);if(!E||m<=E[0]||u>=E[2]||g<=E[1]||d>=E[3])continue;const h=f.videoRect,v=!!f.inPicture;f.sampled=!0,f.videoRect=[u,d,m-u,g-d],f.inPicture=f.videoValid=j1(f),v!==f.inPicture&&(kt=Zr=-1,f.inPicture||xa++),Ut&&!Ze&&(v!==f.inPicture||f.inPicture&&f.videoDirty)&&(Mt.push(f.videoRect),h&&or&&Mt.push(h)),f.videoDirty=f.doc.hidden,f.inPicture&&n.push(l);break}}for(const o of Ae.values())if(!(o.wid!==te||!o.videoRect||o.sampled)){if(o.inPicture&&(kt=Zr=-1,xa++),o.inPicture&&Ut&&!Ze){const[l,s,f,u]=o.videoRect;Mt.push(o.videoRect),or&&Mt.push([l+ja/ue,s+$a/ue,f,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=i[o*F+5]=4;try{return t()}finally{for(const o of n)i[o*F+5]=9,r.f32===i&&(r.kind[o]=9)}}let Mp=0,$1=0,Ki=null;function su(){return Ki||(Ki=De.createElement("div"),Ki.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",De.body.insertBefore(Ki,De.body.firstChild),Z.style.zIndex="1"),Ki}const Q1=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),J1=`<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};Object.defineProperty(window,'mbuiHost',{configurable:true,get:function(){return window.invarHost},set:function(v){window.invarHost=v}});addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>`,cu=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},kp=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of Ae.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,cu(t),_.requestFrame())};window.addEventListener("message",kp);const Kc=e=>`${_.siteName||"mbui"}-preview-${e}`,Z1=e=>e.startsWith(Kc("")),fu=(e,t)=>{e.said.push(JSON.stringify(t)),_.requestFrame()},Hc=(e,t)=>{e.bridged!==!1&&fu(e,{said:JSON.stringify(t)})},eg=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},tg=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),rg=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),fu(e,{gone:t.id})):t.type==="socket"?Hc(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?Hc(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?Hc(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&Hc(e,{p:"sendBinary",sid:t.sid,b64:eg(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),fu(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},Hi=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},Vc=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:Kc("nav"),action:t,path:r},e.origin)},Sp=e=>{if(!(typeof e.data?.type!="string"||!Z1(e.data.type)))for(const t of Ae.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(Kc("").length);if(r==="ready"&&!t.port){const{port1:n,port2:i}=new MessageChannel;t.port=n,n.onmessage=o=>rg(t,o.data),e.source.postMessage({type:Kc("port"),streams:!0},t.origin,[i])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},_.requestFrame())}};window.addEventListener("message",Sp);let _a=null,hn=[];const ng=e=>e.kind===3&&e.seen&&e.touch!=="through",Dp=()=>{const e=[...Ae.values()].filter(r=>(r.wid||0)===te&&ng(r));Z.style.pointerEvents=e.length?"none":"",e.length&&!_a&&(_a=De.createElement("div"),_a.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",De.body.insertBefore(_a,su()),Ls(_a));const t=e.flatMap(r=>r.covers);for(;hn.length>t.length;)hn.pop().remove();t.forEach(([r,n,i,o],l)=>{hn[l]||(hn[l]=De.createElement("div"),hn[l].style.cssText="position:fixed;z-index:2;touch-action:none",De.body.appendChild(hn[l]),Ls(hn[l])),Object.assign(hn[l].style,{left:r+"px",top:n+"px",width:i-r+"px",height:o-n+"px"})})},Yc=e=>{(e===0||ci(e))&&Le(e,Dp)};_.viewSiteNext=e=>{const t=Ae.get(e);return t&&t.said&&t.said.length?t.said.shift():""},_.viewSiteBody=(e,t)=>{const r=Ae.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},_.viewSiteHead=(e,t,r,n)=>{const i=Ae.get(e);!i||i.kind!==3||Hi(i,{id:t,head:{status:r,headers:JSON.parse(n)}})},_.viewSiteChunk=(e,t,r)=>{const n=Ae.get(e);if(!n||n.kind!==3)return;const i=new Uint8Array(r);Hi(n,{id:t,chunk:i},[i.buffer])},_.viewSiteEnd=(e,t,r)=>{const n=Ae.get(e);!n||n.kind!==3||Hi(n,r?{id:t,error:r}:{id:t,end:!0})},_.viewSiteState=e=>{const t=Ae.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},_.viewSiteLoad=(e,t)=>{const r=Ae.get(e);r&&r.kind===3&&Vc(r,"go",t)},_.viewTell=(e,t,r)=>{const n=Ae.get(e);if(n&&t===5){n.clip.style.zIndex=String(++Mp);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",Yc(n.wid||0);else if(t===4){const i=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<i.length;o+=4)n.covers.push(i.slice(o,o+4));Yc(n.wid||0)}else if(t===7){const[i,o,l,s,f]=JSON.parse(r);if(o==="open")Hi(n,{type:"socket-open",sid:i,protocol:l});else if(o==="text")Hi(n,{type:"socket-message",sid:i,text:l});else if(o==="binary"){const u=tg(l);Hi(n,{type:"socket-message",sid:i,binary:u},[u.buffer])}else o==="close"&&Hi(n,{type:"socket-close",sid:i,code:l,reason:s,failed:f})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),cu(n))};const Vi=(e,t,r)=>{t.ready||!Ae.has(e)||(t.ready=!0,Fe(_d,e,r))};_.viewOpen=(e,t)=>{if(e!==1&&e!==2&&!(e===3&&_.siteFrame))return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),f=t.slice(s+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(f)?null:JSON.parse(f)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(m=>m==="media_ask"||m==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,s),!d||/[\r\u0000]/.test(t))return 0}const n=++$1,i=s=>(De||document).createElement(s),o=i("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1?"#000":"#fff");const l={kind:e,clip:o,wid:te,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(Q1(l),e===1){const s=i("video");s.playsInline=!0;for(const m of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(m,()=>Xc(l));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=s.duration*1e3,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Gr(n)}),s.addEventListener("loadeddata",()=>{l.info[6]=1,Vi(n,l,1),Gr(n)}),s.addEventListener("error",()=>{l.state<0||(l.state=s.error?.code===4||s.error?.code===3?-4:-1,Vi(n,l,-1),Gr(n))});for(const m of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(m,()=>Gr(n));s.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const m=l.pendingSeek;l.pendingSeek=null;const g=Math.max(0,m.ms/1e3);m.near&&typeof s.fastSeek=="function"?s.fastSeek(g):s.currentTime=g}Gr(n)});let f=!1;const u=(m,g)=>{if(l.frameRequest=null,V||!Ae.has(n)){f=!1;return}const p=g?g.presentedFrames:s.getVideoPlaybackQuality?.().totalVideoFrames??s.currentTime;p!==l.frameStamp&&(l.frameStamp=p,Xc(l)),Gr(n),!V&&!s.paused&&!s.ended&&Ae.has(n)?d():f=!1},d=()=>{if(V){f=!1;return}s.videoWidth&&s.requestVideoFrameCallback?l.frameRequest=s.requestVideoFrameCallback(u):requestAnimationFrame(u)};s.addEventListener("playing",()=>{!V&&!f&&(f=!0,d())}),l.el=s,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=m=>{const g={id:++l.nextRead,offset:m,length:4194304};l.reads.push(g),l.waiting.set(g.id,g),l.ready||Fe(_d,n,0),_.requestFrame()},l.ask(0)}else if(e===3){const s=i("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const f=new URL(_.siteFrame,location.href);l.origin=f.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},f.searchParams.set("n",l.nonce),f.searchParams.set("path",t),s.src=f.href,s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Vi(n,l,1),Gr(n)}),s.addEventListener("error",()=>{l.state=-1,Vi(n,l,-1),Gr(n)}),l.el=s}else{const s=i("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Vi(n,l,1),l.there=!0,cu(l),Gr(n)}),s.addEventListener("error",()=>{l.state=-1,Vi(n,l,-1),Gr(n)}),l.said=[],l.scripts=[],l.there=!1,s.srcdoc=J1+t,l.info[5]=new TextEncoder().encode(t).length,l.el=s}return o.appendChild(l.el),o.style.zIndex=String(++Mp),l.layer=su(),l.doc=De,l.layer.appendChild(o),Ae.set(n,l),n},_.viewPlace=(e,t,r,n,i,o,l,s,f,u,d=0,m=0,g=0,p=0)=>{const x=Ae.get(e);if(!x)return;const E=su();if(x.layer!==E){const R=x.wid||0;if(x.kind===1&&ws(x),x.wid=te,x.layer=E,x.doc!==De)if(x.doc=De,x.kind===3){x.port&&(x.port.close(),x.port=null);try{const M=new URL(x.el.src,location.href);M.searchParams.set("path",x.at&&x.at.path||"/"),x.el.src=M.href}catch{}}else x.kind===2&&(x.there=!1);E.appendChild(x.clip),R!==te&&Yc(R)}x.kind===1&&!u&&x.inPicture&&Xc(x),Object.assign(x.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,s-o)+"px",height:Math.max(0,f-l)+"px",display:u?"block":"none"});const h=Math.max(0,Math.min(n,i)/2),v=1.5/(ue||1),A=R=>{const M=Math.min(Math.abs(R),h);if(!(M>0))return 0;const k=R<0?0:Math.min(Math.max((h-M)/(.25*M),0),1),L=2+.8284271247461903*k,S=Math.min(M*(1+.25*k),h),P=(Math.SQRT2*S*(1-2**(-1/L))*.995-v)/(Math.SQRT2-1);return Math.max(0,Math.min(P,M*(1-1.5*Math.sqrt(v/M))))},w=[d,m,g,p].map(A),b=w.some(R=>R>0),T=x.scale||1;if(Object.assign(x.el.style,{left:t-o+"px",top:r-l+"px",width:n/T+"px",height:i/T+"px",borderRadius:b?w.map(R=>R/T+"px").join(" "):"",overflow:b?"hidden":""}),x.kind===3&&(x.el.style.transform=T===1?"":`scale(${T})`,x.seen=u&&s>o&&f>l?[o,l,s,f]:null,x.placed=[t,r,n,i,o,l,s,f,u,d,m,g,p],Dp()),u&&_.log&&_.env("INVAR_DRAW_LOG")==="1"){const R=ue||1,M=x.el.getBoundingClientRect(),k=x.clip.getBoundingClientRect(),L=Z||(De||document).querySelector("canvas"),S=L?L.getBoundingClientRect():{left:0,top:0},P=G=>G.toFixed(4),Q=(vi.getComputedStyle?vi:window).getComputedStyle(x.el),q=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(G=>parseFloat(Q[G])||0);_.log(`VIEWAT ${e} ${P((M.left-S.left)*R)} ${P((M.top-S.top)*R)} ${P(M.width*R)} ${P(M.height*R)} ${P((k.left-S.left)*R)} ${P((k.top-S.top)*R)} ${P((k.right-S.left)*R)} ${P((k.bottom-S.top)*R)} ${P(Math.max(...q)*R)} ${q.map(G=>P(G*R)).join(" ")}`)}},_.viewClose=e=>{const t=Ae.get(e);t&&(Ae.delete(e),t.still=null,t.grab=void 0,t.kind===1&&(t.frameRequest!=null&&t.el.cancelVideoFrameCallback?.(t.frameRequest),ws(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),Yc(t.wid||0))},_.viewControl=(e,t,r)=>{const n=Ae.get(e);if(n&&n.kind===3){t===5?Vc(n,"back"):t===6?Vc(n,"forward"):t===7?Vc(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&_.viewPlace(e,...n.placed));return}if(!n||n.kind!==1)return;const i=(o,l)=>{const s=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(s):n.el.currentTime=s};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,i(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,i(r,o))}else if(t===4)n.el.playbackRate=r;else if(t===10)n.el.volume=Math.max(0,Math.min(1,r));else if(t===21||t===22){const o=t===21?Lp(n):null;n.still=o&&o.length?o:null,n.grab=n.still?"2":"-1",Fe(gd,e,n.still?1:-1),Ei.delete(gd+":"+e)}else t===23&&(n.grab=void 0,n.still=null)},_.viewText=(e,t)=>{const r=Ae.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},_.viewStill=e=>{const t=Ae.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return Lp(t)};function Lp(e){if(!e||!e.el||typeof document>"u")return new Uint8Array(0);const t=e.el,r=(t.tagName||"").toUpperCase();if(r!=="VIDEO"&&r!=="CANVAS")return new Uint8Array(0);if(r==="VIDEO"&&typeof t.readyState=="number"&&t.readyState<2)return new Uint8Array(0);const n=r==="VIDEO"?t.videoWidth|0:t.width|0,i=r==="VIDEO"?t.videoHeight|0:t.height|0;if(n<=0||i<=0)return new Uint8Array(0);try{const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)return new Uint8Array(0);l.drawImage(t,0,0,n,i);const s=o.toDataURL("image/png"),f=s.indexOf(",");if(f<0)return new Uint8Array(0);const u=atob(s.slice(f+1)),d=new Uint8Array(u.length);for(let m=0;m<u.length;m++)d[m]=u.charCodeAt(m);return d}catch{return new Uint8Array(0)}}_.viewInfo=(e,t)=>{const r=Ae.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,i=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=i+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const uu=new Float64Array(10);function Gr(e){const t=Ae.get(e);if(!t)return;const r=_.viewInfo(e,uu);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,i)=>n===uu[i])||(t.stoodState=r,t.stoodSaid=Array.from(uu),Fe(c_,e,0))}_.viewReadNext=(e,t)=>{const r=Ae.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},_.viewReadAnswer=(e,t,r,n,i)=>{const o=Ae.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!i||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Vi(e,o,-1),Gr(e);return}const s=new Uint8Array(r);if(o.parts.push(s),o.have+=s.length,l.got=(l.got||0)+s.length,o.info[5]=o.have,Gr(e),n>=0&&(o.total=n),!i){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const qe=new Map;let du=0;function ag(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),i=r.getUint32(12,!0);return n<=0||i<=0||n>16384||i>16384||n*i*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:i,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*i*4)}}function Fp(e,t,r,n,i,o,l,s){const f=t*r,u=f*2;for(let d=l;d<s;d++){const m=d*r,g=(d+1)*r,p=Math.floor(m/o),x=Math.floor((g-1)/o),E=d*i*4;for(let h=0;h<i;h++){const v=h*t,A=(h+1)*t,w=Math.floor(v/i),b=Math.floor((A-1)/i),T=w===b?t:(w+1)*i-v,R=w===b?0:A-b*i;let M=0,k=0,L=0,S=0;for(let X=p;X<=x;X++){const U=X*o>m?X*o:m,Y=((X+1)*o<g?(X+1)*o:g)-U,K=X*t*4,re=K+w*4;let de=e[re]*T,se=e[re+1]*T,ce=e[re+2]*T,ke=e[re+3]*T;if(w+1<b){let y=0,D=0,W=0,I=0;for(let oe=w+1;oe<b;oe++){const le=K+oe*4;y+=e[le],D+=e[le+1],W+=e[le+2],I+=e[le+3]}de+=y*i,se+=D*i,ce+=W*i,ke+=I*i}if(b>w){const y=K+b*4;de+=e[y]*R,se+=e[y+1]*R,ce+=e[y+2]*R,ke+=e[y+3]*R}M+=de*Y,k+=se*Y,L+=ce*Y,S+=ke*Y}let P=Math.floor((S*2+f)/u);P>255&&(P=255);let Q=Math.floor((M*2+f)/u),q=Math.floor((k*2+f)/u),G=Math.floor((L*2+f)/u);Q>P&&(Q=P),q>P&&(q=P),G>P&&(G=P);const H=E+h*4;n[H]=Q,n[H+1]=q,n[H+2]=G,n[H+3]=P}}}function Lx(e,t,r,n,i){const o=new Uint8Array(n*i*4);if(n<=t&&i<=r)return Fp(e,t,r,o,n,i,0,i),o;const l=t/n,s=r/i;for(let f=0;f<i;f++){const u=(f+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),m=d+1<r?d+1:r-1,g=u<0||u>=r-1?0:u-d,p=1-g,x=d*t*4,E=m*t*4,h=f*n*4;for(let v=0;v<n;v++){const A=(v+.5)*l-.5,w=A<0?0:A>=t?t-1:Math.floor(A),b=w+1<t?w+1:t-1,T=A<0||A>=t-1?0:A-w,R=1-T,M=x+w*4,k=x+b*4,L=E+w*4,S=E+b*4,P=R*p,Q=T*p,q=R*g,G=T*g;let H=Math.round(e[M+3]*P+e[k+3]*Q+e[L+3]*q+e[S+3]*G);H<0?H=0:H>255&&(H=255);const X=h+v*4;for(let U=0;U<3;U++){let O=Math.round(e[M+U]*P+e[k+U]*Q+e[L+U]*q+e[S+U]*G);O<0?O=0:O>H&&(O=H),o[X+U]=O}o[X+3]=H}}return o}async function mu(e,t,r,n,i,o){const l=new Uint8Array(n*i*4),s=262144,f=Math.max(1,Math.ceil(r/i)),u=Math.max(1,t*f);if(u<=s){const x=Math.max(1,Math.min(i,Math.floor(s/u)));for(let E=0;E<i;E+=x){if(await new Promise(h=>setTimeout(h,0)),!o())return null;Fp(e,t,r,l,n,i,E,Math.min(i,E+x))}return l}const d=t*r,m=d*2,g=Math.max(1,Math.floor(s/Math.max(1,t))),p=new Float64Array(n*4);for(let x=0;x<i;x++){const E=x*r,h=(x+1)*r,v=Math.floor(E/i),A=Math.floor((h-1)/i);p.fill(0);for(let b=v;b<=A;b+=g){if(await new Promise(R=>setTimeout(R,0)),!o())return null;const T=Math.min(A,b+g-1);for(let R=b;R<=T;R++){const M=R*i>E?R*i:E,L=((R+1)*i<h?(R+1)*i:h)-M,S=R*t*4;for(let P=0;P<n;P++){const Q=P*t,q=(P+1)*t,G=Math.floor(Q/n),H=Math.floor((q-1)/n),X=G===H?t:(G+1)*n-Q,U=G===H?0:q-H*n,O=S+G*4;let Y=e[O]*X,K=e[O+1]*X,re=e[O+2]*X,de=e[O+3]*X;if(G+1<H){let ce=0,ke=0,y=0,D=0;for(let W=G+1;W<H;W++){const I=S+W*4;ce+=e[I],ke+=e[I+1],y+=e[I+2],D+=e[I+3]}Y+=ce*n,K+=ke*n,re+=y*n,de+=D*n}if(H>G){const ce=S+H*4;Y+=e[ce]*U,K+=e[ce+1]*U,re+=e[ce+2]*U,de+=e[ce+3]*U}const se=P*4;p[se]+=Y*L,p[se+1]+=K*L,p[se+2]+=re*L,p[se+3]+=de*L}}}const w=x*n*4;for(let b=0;b<n;b++){const T=b*4;let R=Math.floor((p[T+3]*2+d)/m);R>255&&(R=255);let M=Math.floor((p[T]*2+d)/m),k=Math.floor((p[T+1]*2+d)/m),L=Math.floor((p[T+2]*2+d)/m);M>R&&(M=R),k>R&&(k=R),L>R&&(L=R);const S=w+b*4;l[S]=M,l[S+1]=k,l[S+2]=L,l[S+3]=R}}return l}function jc(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function ga(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function ys(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const ig=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function og(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return ig.some(r=>r.test(t))}async function lg(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const i=t>0?Math.min(t,300):300;return[i,i]}async function Pp(e,t){const r=await og(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,i=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((p,x)=>{o.onload=p,o.onerror=()=>x(new Error("image did not load")),o.src=i}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,s=o.naturalHeight||o.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await lg(n,t)}const f=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(s*f)),m=document.createElement("canvas");return m.width=u,m.height=d,m.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(m),ow:Math.round(l),oh:Math.round(s),blob:n}}finally{URL.revokeObjectURL(i)}}async function $c(e,t,r){const n=qe.get(e),i=ArrayBuffer.isView(t);if(i){const o=ag(t);if(o!==null){const l=n.gen=(n.gen||0)+1,s=()=>qe.get(e)===n&&n.gen===l;if(await Promise.resolve(),!s())return;if(!o.ok){n.state=-1,Fe(Xe,e,-1),_.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(ne==="pending"&&(await _.ready,!s()||V))return;if(ne==="none"){n.state=-1,Fe(Xe,e,-1),_.requestFrame();return}if(ne==="webgpu"){if(!tt()){n.state=0,n.lostRecoverable=!0;return}const E=Pe.device.limits&&Pe.device.limits.maxTextureDimension2D||4096,h=r>0?Math.min(r,E):E;let v=o.w,A=o.h,w=o.pixels;if(Math.max(v,A)>h){const R=h/Math.max(v,A);if(v=Math.max(1,Math.min(h,Math.round(o.w*R))),A=Math.max(1,Math.min(h,Math.round(o.h*R))),w=await mu(o.pixels,o.w,o.h,v,A,s),w===null||!s())return;if(!tt()){n.state=0,n.lostRecoverable=!0;return}}const b=w!==o.pixels;if(b){const R=Wu(n,w.byteLength);if(R==="fallback")return;if(R==="fail"){n.state=-1,Fe(Xe,e,-1),_.requestFrame();return}}const T=Sh(v,A,w);if(T?Object.assign(n,{state:1,tex:null,wgpuTex:T.tex,wgpuView:T.view,w:v,h:A,ow:o.w,oh:o.h,mips:T.mips,cpuPixels:w,cpuPixelsOwned:b,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(b&&(Pt=Math.max(0,Pt-w.byteLength)),n.state=-1),!s())return;Fe(Xe,e,n.state),_.requestFrame();return}let f=Xr();if(!f||f.isContextLost&&f.isContextLost()){n.state=-1,n.lostRecoverable=!0,Fe(Xe,e,-1),_.requestFrame();return}const u=jc(f),d=r>0?Math.min(r,u):u;let m=o.w,g=o.h,p=o.pixels;if(Math.max(m,g)>d){const E=d/Math.max(m,g);if(m=Math.max(1,Math.min(d,Math.round(o.w*E))),g=Math.max(1,Math.min(d,Math.round(o.h*E))),p=await mu(o.pixels,o.w,o.h,m,g,s),p===null||!s())return;if(f=Xr(),!f||f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}ga(f);const x=f.createTexture();if(x){if(f.bindTexture(f.TEXTURE_2D,x),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,m,g,0,f.RGBA,f.UNSIGNED_BYTE,p),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(x),n.state=0,n.lostRecoverable=!0;return}ys(f)?(f.deleteTexture(x),n.state=-1):Object.assign(n,{state:1,tex:x,w:m,h:g,ow:o.w,oh:o.h,mips:Xl(m,g),bytes:t,blob:null,maxPx:r,lostRecoverable:!1})}else{if(f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!s())return;const u=Xr();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!s())return;Fe(Xe,e,n.state),_.requestFrame();return}}try{const o=i?new Blob([t]):t;let l,s,f,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:s,oh:f,blob:u}=await Pp(o,r));else{let g=null;try{g=await createImageBitmap(o)}catch{g=null}if(g){l=g,s=l.width,f=l.height;const p=Math.max(s,f),x=p<=4096&&r>0&&p<=r*2?1:r>0?Math.min(1,r/p):1;if(x<1){const E=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*x)),resizeHeight:Math.max(1,Math.round(f*x)),resizeQuality:"high"});l.close(),l=E}}else({bmp:l,ow:s,oh:f,blob:u}=await Pp(o,r))}if(!qe.has(e)||ne==="pending"&&(await _.ready,!qe.has(e)||V))return l.close();if(ne==="none"){l.close(),n.state=-1,Fe(Xe,e,-1),_.requestFrame();return}if(ne==="webgpu"){if(!tt()){l.close(),n.state=0,n.lostRecoverable=!0;return}const g=l.width*l.height*4;n.blob=u,n.maxPx=r;const p=Wu(n,g);if(p==="fallback"){l.close();return}if(p==="fail"){l.close(),n.state=-1,Fe(Xe,e,-1),_.requestFrame();return}const x=cx(l),E=x?ox(l):null;l.close(),!x||!E?(Pt=Math.max(0,Pt-g),x&&x.tex&&Fs(x.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:x.tex,wgpuView:x.view,w:x.w,h:x.h,ow:s,oh:f,mips:x.mips,cpuPixels:E,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Fe(Xe,e,n.state),_.requestFrame();return}const d=Xr(),m=d.createTexture();d.bindTexture(d.TEXTURE_2D,m),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:m,w:l.width,h:l.height,ow:s,oh:f,mips:Xl(l.width,l.height),blob:u,maxPx:r}),l.close()}catch{if(!qe.has(e))return;n.state=-1}Fe(Xe,e,n.state),_.requestFrame()}_.imageLoad=(e,t)=>{const r=++du;return qe.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>$c(r,n,t)).catch(()=>{const n=qe.get(r);!n||n.state!==0||(n.state=-1,Fe(Xe,r,-1),_.requestFrame())}),r},_.imageLoadBytes=(e,t)=>{const r=++du;return qe.set(r,{state:0}),$c(r,e,t),r},_.imageInfo=(e,t)=>{const r=qe.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},_.imagePixels=(e,t)=>{const r=qe.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let f=0;f<s;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const n=Xr();if(!n)return 0;const i=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,s);for(let f=0;f<s.length;f++)t[f]=s[f]}return n.bindFramebuffer(n.FRAMEBUFFER,i),n.deleteFramebuffer(o),l?1:0},_.imageFree=e=>{const t=qe.get(e);if(t&&(t.wgpuTex&&(Fs(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Pt=Math.max(0,Pt-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Xr();r&&r.deleteTexture(t.tex)}qe.delete(e),Ei.delete(Xe+":"+e),eo(e)};const pu=4096,Jo=new Map;let sg=0;_.pdfProvider=null;function Cp(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=qe.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Xr(),n=tt()?Pe.device.limits&&Pe.device.limits.maxTextureDimension2D||pu:r?jc(r):pu,i=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(i,n,pu));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const s=qe.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,Fe(Xe,t.id,-1),_.requestFrame();return}if(ne==="pending"){await _.ready;const p=qe.get(t.id);if(!p||p!==s||p.gen!==t.gen||e.closed||V)return}if(ne==="none"){s.state=-1,Fe(Xe,t.id,-1),_.requestFrame();return}if(ne==="webgpu"){if(!tt()){s.state=0,s.lostRecoverable=!0;return}const p=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),x=Wu(s,p.byteLength);if(x==="fallback")return;if(x==="fail"){s.state=-1,Fe(Xe,t.id,-1),_.requestFrame();return}const E=Sh(l.w,l.h,p);if(!E){Pt=Math.max(0,Pt-p.byteLength),s.state=-1,Fe(Xe,t.id,-1),_.requestFrame();return}const h=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),v=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:E.tex,wgpuView:E.view,w:l.w,h:l.h,ow:h,oh:v,mips:E.mips,cpuPixels:p,cpuPixelsOwned:!0,lostRecoverable:!1}),Fe(Xe,t.id,1),_.requestFrame();return}const f=Xr();if(!f||f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}ga(f);const u=f.createTexture();if(!u){if(f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,Fe(Xe,t.id,-1),_.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,u),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(ys(f)){f.deleteTexture(u),s.state=-1,Fe(Xe,t.id,-1),_.requestFrame();return}const m=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),g=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:m,oh:g,mips:Xl(l.w,l.h),lostRecoverable:!1}),Fe(Xe,t.id,1),_.requestFrame()},()=>{const l=qe.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Fe(Xe,t.id,-1),_.requestFrame())}).finally(()=>{e.active=!1,Cp(e)})}function hu(e,t){const r=Jo.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Fe(Xe,e,-1),_.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),Cp(r)}_.pdfOpen=e=>{const t=_.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++sg,n=typeof AbortController=="function"?new AbortController:null,i={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return Jo.set(r,i),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(i.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){i.state=-1,i.pages=-1,Fe($s,r,-1),_.requestFrame();return}i.handle=o.handle!==void 0?o.handle:r,i.pages=o.pages,i.sizes=o.sizes,i.state=1,Fe($s,r,1),_.requestFrame()},()=>{i.closed||(i.state=-1,i.pages=-1,Fe($s,r,-1),_.requestFrame())}),r},_.pdfPages=e=>{const t=Jo.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},_.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=Jo.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},_.pdfPageLoad=(e,t,r)=>{const n=++du,i={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return qe.set(n,i),hu(n,i),n},_.pdfClose=e=>{const t=Jo.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const i=qe.get(n.id);i&&i.gen===n.gen&&(i.state=-1,Fe(Xe,n.id,-1))}if(Jo.delete(e),Ei.delete($s+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const qr=4194304,cg=5e3,fg=2e3,ug=.95,dg=60,mg=.04,pg=500,hg=200,_g=10,gg=180,Bt=new Map;let xg=0,xa=0,_u=!1;const Up=typeof VideoDecoder>"u"?Promise.resolve():VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0}).then(e=>{_u=!!e.supported},()=>{});_.h264Here=()=>_u?1:0;const _n=e=>String(e),Np=3;function Nn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),_.requestFrame()}}function vg(e,t,r){const n=r-t/1e3;let i=r-e.lastArrivalMs>=hg;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>pg&&(e.samples=[],e.lows=[],e.holdMs=0,i=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:n,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-cg;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;s.late=n-f;const u=[];for(let m=e.samples.length-1;m>=0&&e.samples[m].time>=r-fg;m--)u.push(e.samples[m].late);u.sort((m,g)=>m-g);const d=Math.min(dg,u[Math.floor(ug*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*mg),e.lastArrivalMs=r,{base:f,immediate:i}}function gu(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function bg(e,t){let r=0;for(;r<e.paced.length&&gu(e,e.paced[r],t);)r++;return r}function Bp(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function wg(e,t,r,n,i){return e<=2?"idle":e>_g||i>gg?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function Ip(e,t,r=0){let n=bg(e,t);const i=wg(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(i==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),i!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=Bp(o,t);Nn(e,l>0?`d ${_n(o.ts)} ${l}`:`d ${_n(o.ts)}`)}while(i==="overrun"&&n>2);n<=2&&(e.backlogSince=null),i==="catchUp"&&(e.lastCatchUp=t)}}function Op(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=Bp(t,r);Nn(e,n>0?`f ${_n(t.ts)} ${t.w} ${t.h} ${n}`:`f ${_n(t.ts)} ${t.w} ${t.h}`)}function zp(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>yg(e)))}function yg(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();Ip(e,t,1);let r=!1;e.paced.length&&gu(e,e.paced[0],t)&&(Op(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&zp(e)}function Eg(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),Ip(e,r),n&&e.paced.length&&gu(e,e.paced[0],r)&&Op(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&zp(e)}function Tg(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function xu(e){const t=e.decodedSinceStart>0;if(Es(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=Np){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}Nn(e,"b")}function Gp(e){if(Es(e),!e.config||e.closed||!_u||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const i=n.timestamp;for(;e.inside.length&&e.inside[0]<=i;)e.inside.shift();const o=e.arrivals.get(i);o&&e.arrivals.delete(i);for(const s of e.arrivals.keys())if(s<i)e.arrivals.delete(s);else break;const l=performance.now();Eg(e,{ts:i,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-i/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),xu(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=Np&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Es(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&Nn(e,"d "+_n(t)),e.inside=[],Tg(e),e.needKey=!0}_.streamOpen=()=>{const e=++xg;return Bt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},_.streamH264=(e,t,r,n)=>{const i=Bt.get(e);if(!i)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<o.length;d++)s+=l(o[d]);const f=o.length>=4&&o[0]===1?`${r}x${n}:${s}`:null,u=f!==i.configKey;i.configKey=f,i.config=f?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(i.failStreak=0,i.configBad=!1),!i.config||i.configBad?Es(i):Gp(i)},_.streamFrame=(e,t,r,n)=>{const i=Bt.get(e);if(!i)return;if(i.decoder&&i.decoder.state==="closed"&&xu(i),!i.decoder&&(!r||!i.config||i.configBad||!Gp(i))||i.needKey&&!r)return Nn(i,"d "+_n(n));i.needKey=!1;const o=performance.now(),l=vg(i,n,o);i.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{i.inside.push(n),i.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{i.inside=i.inside.filter(f=>f!==n),i.arrivals.delete(n),Nn(i,"d "+_n(n)),xu(i);return}i.inside.length>=2&&Nn(i,"d "+_n(i.inside.shift()))},_.streamFlush=(e,t)=>{const r=Bt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Es(r))},_.streamJpeg=(e,t,r)=>{const n=Bt.get(e);if(!n)return;const i=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(i).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),Nn(n,`f ${_n(r)} ${o.width} ${o.height}`)},()=>Nn(n,"d "+_n(r))))},_.streamNext=e=>{const t=Bt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function Zo(e){if(!e.shown)return;if(ne==="webgpu"){tt()&&Dh(e);return}const t=Xr();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown))}_.streamShow=(e,t)=>{const r=Bt.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const i=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==i&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=i.frame,r.shownGen=(r.shownGen||0)+1,xa++,Zo(r)},_.streamClose=e=>{const t=Bt.get(e);if(t){Es(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(Fs(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Xr();r&&r.deleteTexture(t.tex)}Bt.delete(e),xa++,eo(qr+e)}};const Rg=new Intl.Segmenter(void 0,{granularity:"grapheme"}),ni=document.createElement("canvas").getContext("2d"),vu=16384,Ag=512,qp=64,gr=new Map,ai=new Map,Ts=new Map;let jt=0,Qc=0;const bu=new Map,Xp=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Yi=[];let wu=0,Oe=null;const va=document.createElement("canvas"),el=va.getContext("2d",{willReadFrequently:!0});va.width=va.height=0;let Jc="",Rs="";const yu=e=>{e!==Jc&&(ni.font=e,Jc=e)},ba=new Set,Eu=e=>{const t=e>>8&31;return t?ba.has(t)?t:0:e&2?ba.has(3)?3:0:e&4?0:e&16&&ba.has(2)?2:ba.has(1)?1:0},tl=(e,t,r)=>{const n=r&2?Hh:r&4?Kh:Wh,i=Eu(r),o=i&&r&64&&Mg(i)?`"mbface${i}n", `:"";return`${r&1?"italic ":""}${t} ${e}px ${i?`${o}"mbface${i}", ${n}`:n}`},ii=new Map,Bn=new Map,Mg=e=>{const t=Bn.get(e);if(t!==void 0)return t;Bn.set(e,!1);const r=xr.get(e)||0,n=ji.get(e)||0,i=rl.get(e),o=[...ii.get(e)||[]];let l=!1;const s=o.map(f=>{const u=nf(e,f.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=new FontFace(`mbface${e}n`,f.src,u);return d.load().then(()=>{rf(e,f,!0,d,r,n)&&(Ms(e),l=!0)},()=>{})});for(const[f,,u]of i||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const m=new FontFace(`mbface${e}n`,f,d);s.push(m.load().then(()=>{(xr.get(e)||0)===r&&rl.get(e)===i&&(ks.get(e).push(m),document.fonts.add(m),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(xr.get(e)||0)===r&&(l?(Bn.set(e,!0),Ms(e),gn(),_.requestFrame()):Bn.get(e)===!1&&(Bn.set(e,!0),gn(),_.requestFrame()))},()=>{}),!1},kg=(e,t,r)=>{ii.has(e)||ii.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,settled:!1,settle:null};return ii.get(e).push(n),n};let Zc=!1,ef=!1;const Tu=7,gn=()=>{Jc=Rs="",gr.clear(),ai.clear(),Ts.clear(),jt=0,Qc++,Oe=null,wu++,ef=!1,Zc=!0},Sg=e=>{if(e>=Tu&&e<32){Jc=Rs="",gr.clear(),ai.clear(),Ts.delete(e),jt=0,Qc++,Oe=null;return}gn()},Dg=65536;function Lg(){po||!Zc&&Yi.length<=Dg||((!Zc||ef)&&gn(),bu.clear(),Yi.length=0,Zc=!1)}const xr=new Map,ji=new Map,Ru=new Map,As=new Set,Fg=e=>{const t=(xr.get(e)||0)+1;return xr.set(e,t),t},Wp=e=>{const t=(ji.get(e)||0)+1;return ji.set(e,t),t},tf=e=>{if(e<Tu)return 0;const t=(Ru.get(e)||0)+1;return Ru.set(e,t),t},Ms=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of ii.get(e)||[])t(r.reg),t(r.narrow);for(const r of ks.get(e)||[])t(r)},rf=(e,t,r,n,i,o)=>{if((xr.get(e)||0)!==i)return!1;const l=r?t.narrow:t.reg,s=r?t.narrowLigGen:t.regLigGen;return l&&s>=o?!1:(l&&document.fonts.delete(l),r?(t.narrow=n,t.narrowLigGen=o):(t.reg=n,t.regLigGen=o),document.fonts.add(n),!0)},nf=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),As.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},Au=(e,t,r)=>{const n=xr.get(e)||0,i=ji.get(e)||0;let o;try{o=new FontFace(`mbface${e}`,t,nf(e,r))}catch(u){return(xr.get(e)||0)===n&&Ca("invar:face",{face:e,weight:r,ok:!1,error:u}),Promise.resolve(!1)}let l;const s=new Promise(u=>{l=u}),f=kg(e,t,r);return f.settle=(u,d)=>{f.settled||(f.settled=!0,(xr.get(e)||0)===n?(Ca("invar:face",u?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:d}),l(!!u)):l(!1))},o.load().then(()=>{if((xr.get(e)||0)!==n){f.settle(!1);return}if((ji.get(e)||0)===i){if(!rf(e,f,!1,o,n,i)){f.settle(!1);return}Ms(e),ba.add(e),tf(e),gn(),_.requestFrame(),f.settle(!0)}},u=>{if((xr.get(e)||0)!==n){f.settle(!1);return}(ji.get(e)||0)===i&&f.settle(!1,u)}),s},Mu=e=>e>0&&e<32&&typeof FontFace=="function";_.faceAdd=(e,t,r)=>Mu(e)?(Au(e,`url(${JSON.stringify(t)})`,r),!0):!1,_.faceAddBytes=(e,t,r)=>Mu(e)?(Au(e,t,r),!0):!1,_.faceAddAsync=(e,t,r)=>Mu(e)?Au(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),_.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(As.has(e)===r)return;r?As.add(e):As.delete(e);const n=ii.get(e);if(!n||!n.length||typeof FontFace!="function")return;const i=xr.get(e)||0,o=Wp(e),l=Bn.has(e),s=[...n],f=[],u=[],d=()=>(xr.get(e)||0)===i&&(ji.get(e)||0)===o;for(const m of s){const g=!m.settled;let p;try{p=new FontFace(`mbface${e}`,m.src,nf(e,m.weight))}catch(x){g&&m.settle&&d()&&m.settle(!1,x);continue}g?p.load().then(()=>{d()&&rf(e,m,!1,p,i,o)&&(ba.add(e),Ms(e),tf(e),gn(),_.requestFrame(),!m.settled&&m.settle&&m.settle(!0))},x=>{d()&&!m.settled&&m.settle&&m.settle(!1,x)}):u.push(p.load().then(()=>{f.push({entry:m,narrow:!1,ff:p})},()=>{}))}if(l)for(const m of s){const g=nf(e,m.weight);g.featureSettings=g.featureSettings?`${g.featureSettings}, "pwid" 1`:'"pwid" 1';let p;try{p=new FontFace(`mbface${e}n`,m.src,g)}catch{continue}u.push(p.load().then(()=>{f.push({entry:m,narrow:!0,ff:p})},()=>{}))}u.length&&Promise.all(u).then(()=>{if(!d())return;let m=0;for(const{entry:g,narrow:p,ff:x}of f)rf(e,g,p,x,i,o)&&m++;m&&(ba.add(e),Ms(e),l&&Bn.get(e)===!1&&Bn.set(e,!0),tf(e),gn(),_.requestFrame())})},_.setHostAutospace=()=>{},_.localFontInfo=()=>"";const Pg="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",Cg=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],Ug={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},Ng=(e,t)=>{const r=[];for(const n of e){for(const i of Ug[t])r.push(`local(${JSON.stringify(`${n} ${i}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${i}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},rl=new Map,ks=new Map,Kp=e=>{rl.delete(e);for(const t of ks.get(e)||[])document.fonts.delete(t);ks.delete(e)};_.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,i=Array.isArray(r)&&r.length?r.map(String):Cg;Kp(e);const o=[];for(let u=100;u<=900;u+=100){const d=Math.min(900,Math.max(100,u+n));o.push([Ng(i,d),u,{weight:String(u),unicodeRange:Pg}])}rl.set(e,o);const l=[];ks.set(e,l);const s=Bn.has(e),f=(u,[d,,m],g)=>{const p=new FontFace(u,d,{...m,...g});return p.load().then(()=>rl.get(e)!==o?!1:(document.fonts.add(p),l.push(p),!0),()=>!1)};return Promise.all([...o.map(u=>f(`mbface${e}`,u,{})),...s?o.map(u=>f(`mbface${e}n`,u,{featureSettings:'"pwid" 1'})):[]]).then(u=>{rl.get(e)!==o||!u.some(d=>d)||(ba.add(e),gn(),_.requestFrame())}),!0},_.faceClear=e=>{Fg(e),Wp(e),tf(e);const t=ii.get(e);if(As.delete(e),ii.delete(e),t)for(const r of t)!r.settled&&r.settle&&r.settle(!1);if(Kp(e),Bn.delete(e),!!ba.delete(e)){for(const r of[...document.fonts]){const n=r.family.replace(/"/g,"");(n===`mbface${e}`||n===`mbface${e}n`)&&document.fonts.delete(r)}Sg(e)}},_.fontMetrics=(e,t,r,n)=>{const i=tl(e,t,r);let o=ai.get(i);if(o===void 0){yu(i);const l=ni.measureText("H"),s=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],ai.size>256&&ai.clear(),ai.set(i,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const Bg=new Float64Array(6);_.fontCapHeight=(e,t,r)=>{const n=tl(e,t,r);let i=ai.get(n);return i===void 0&&(_.fontMetrics(e,t,r,Bg),i=ai.get(n),i===void 0)?-1:i[3]};const Hp=(e,t,r)=>{const n=Eu(r),i=n>=Tu&&Ru.get(n)||0,o=i?e+""+t+""+r+""+i:e+""+t+""+r;let l=bu.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},bu.set(o,l)),l},nl=(e,t,r,n,i)=>{let o=e.ascii[t];return o<0&&(o=Yi.length,Yi.push({c:Xp[t],size:r,weight:n,style:i}),e.ascii[t]=o),o},$i=(e,t,r,n,i)=>{let o=e.other.get(t);return o===void 0&&(o=Yi.length,Yi.push({c:t,size:r,weight:n,style:i}),e.other.set(t,o)),o},Ig=(e,t,r,n)=>{const i=Hp(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return nl(i,o,t,r,n)}return $i(i,e,t,r,n)};_.textKey=Ig;const Vp=e=>{let t=gr.get(e);if(t!==void 0)return gr.size>64&&(gr.delete(e),gr.set(e,t)),t;if(gr.size>=Ag){const r=gr.keys().next().value,n=gr.get(r);gr.delete(r),jt-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},gr.set(e,t),t},al=e=>{if(jt<vu)return;for(const[r,n]of gr)if(n!==e&&(gr.delete(r),jt-=n.count,jt<vu))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,jt-=t,jt<vu)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,jt-=e.count,e.count=0)},Qi=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=ni.measureText(Xp[t]).width,al(e),e.asciiAdv[t]=r,e.count++,jt++),r},il=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return Qi(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=ni.measureText(t).width,al(e),e.charAdv.set(t,r),e.count++,jt++),r},Og=(e,t,r,n)=>{const i=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=i.get(o);return l===void 0&&(l=ni.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,al(e),i.set(o,l),e.count++,jt++),l},ku=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let i=n.get(t);return i===void 0&&(i=ni.measureText(t).width,al(e),n.set(t,i),e.count++,jt++),i},Su=e=>e.length===1&&e>="0"&&e<="9",Yp=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=Qi(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},jp=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},zg=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,$p=e=>e===32||e===9||e===10||e===12288,Gg=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let xn=256,af=new Uint16Array(xn),vr=new Float64Array(xn),It=new Float64Array(xn),of=new Float64Array(xn);const Du=e=>{if(!(e<=xn)){for(;xn<e;)xn<<=1;af=new Uint16Array(xn),vr=new Float64Array(xn),It=new Float64Array(xn),of=new Float64Array(xn)}},Qp=(e,t,r,n,i)=>{Du(r);for(let d=0;d<r;d++){const m=t.charCodeAt(d);af[d]=m,vr[d]=Qi(e,m)}const o=n?t.split("").join("\u200C"):t,l=ni.measureText(o).width;let s=vr[0];It[0]=0;for(let d=1;d<r;d++){const m=Og(e,af[d-1],af[d],n);s+=m-vr[d-1],It[d]=s-vr[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>f){It[0]=0;for(let d=1;d<r-1;d++){const m=n?o.slice(0,d*2+1):t.slice(0,d+1);It[d]=ku(e,m,n)-vr[d]}It[r-1]=l-vr[r-1]}const u=i?new Float64Array(r):of;for(let d=0;d<r;d++){const g=(d+1<r?It[d+1]:l)-It[d];u[d]=g>0?g:0}return u},qg=(e,t,r,n,i)=>{Du(r);for(let f=0;f<r;f++){const u=t.charCodeAt(f);vr[f]=u<128?Qi(e,u):il(e,t[f])}const o=n?t.split("").join("\u200C"):t;It[0]=0;let l=vr[0];for(let f=1;f<r;f++){const u=n?o.slice(0,f*2+1):t.slice(0,f+1);l=ku(e,u,n),It[f]=l-vr[f]}const s=i?new Float64Array(r):of;for(let f=0;f<r;f++){const d=(f+1<r?It[f+1]:l)-It[f];s[f]=d>0?d:0}return s};_.shape=(e,t,r,n,i)=>{const o=e.length;if(o===0)return 0;const l=tl(t,r,n);yu(l);const s=Vp(l),f=Hp(t,r,n),u=i.length/4,d=(n&8)!==0,m=(n&32)!==0,g=m?Yp(s):0;let p=!0;for(let w=0;w<o;w++)if(!zg(e.charCodeAt(w))){p=!1;break}if(p){const w=d?s.wordAdvNoLig:s.wordAdv;let b=0,T=0;for(;T<o&&b<u;){const R=e.charCodeAt(T);if($p(R)){let X=0,U=-1;R!==10&&(X=R<128?Qi(s,R):il(s,e[T]),R!==32&&R!==9&&(U=$i(f,e[T],t,r,n)));const O=b*4;i[O]=T,i[O+1]=1,i[O+2]=X,i[O+3]=U,b++,T++;continue}const M=T;let k=R>=33&&R<=126,L=R>=13312&&R<=40959,S=T+1;for(;S<o;){const X=e.charCodeAt(S);if($p(X))break;const U=X>=13312&&X<=40959;if(L&&U)break;(X<33||X>126)&&(k=!1),L=U,S++}const P=S-M;if(P===1){let X=R<128?Qi(s,R):il(s,e[M]);X<0&&(X=0),m&&R>=48&&R<=57&&(X=g);const U=R<128?nl(f,R,t,r,n):$i(f,e[M],t,r,n),O=b*4;i[O]=M,i[O+1]=1,i[O+2]=X,i[O+3]=U,b++,T=S;continue}const Q=e.slice(M,S),q=P<=qp;let G=q?w.get(Q):void 0;G===void 0&&(G=k?Qp(s,Q,P,d,q):qg(s,Q,P,d,q),q&&(al(s),w.set(Q,G),s.count++,jt++));const H=Math.min(P,u-b);for(let X=0;X<H;X++){const U=e.charCodeAt(M+X);let O=G[X];m&&U>=48&&U<=57&&(O=g);const Y=U<128?nl(f,U,t,r,n):$i(f,e[M+X],t,r,n),K=b*4;i[K]=M+X,i[K+1]=1,i[K+2]=O,i[K+3]=Y,b++}T=S}return b}const x=[...Rg.segment(e)],E=w=>/^\s+$/.test(w),h=d?s.wordAdvNoLig:s.wordAdv;let v=0,A=0;for(;A<x.length&&v<u;){const w=x[A],b=w.segment;if(E(b)){let G=0,H=-1;b!==`
`&&(G=il(s,b),b!==" "&&b!=="	"&&(H=b.length===1&&b.charCodeAt(0)<128?nl(f,b.charCodeAt(0),t,r,n):$i(f,b,t,r,n)));const X=v*4;i[X]=w.index,i[X+1]=b.length,i[X+2]=G,i[X+3]=H,v++,A++;continue}const T=A;let R=b.length===1&&b.charCodeAt(0)>=33&&b.charCodeAt(0)<=126,M=jp(b),k=A+1;for(;k<x.length;){const G=x[k].segment;if(E(G))break;const H=jp(G);if(M&&H)break;(G.length!==1||G.charCodeAt(0)<33||G.charCodeAt(0)>126)&&(R=!1),M=H,k++}const L=k-T;if(L===1){let G=il(s,b);G<0&&(G=0),m&&Su(b)&&(G=g);const H=b.length===1&&b.charCodeAt(0)<128?nl(f,b.charCodeAt(0),t,r,n):$i(f,b,t,r,n),X=v*4;i[X]=w.index,i[X+1]=b.length,i[X+2]=G,i[X+3]=H,v++,A=k;continue}const S=e.slice(x[T].index,x[k-1].index+x[k-1].segment.length),P=L<=qp;let Q=P?h.get(S):void 0;if(Q===void 0){if(R)Q=Qp(s,S,L,d,P);else{Du(L);for(let U=0;U<L;U++)vr[U]=il(s,x[T+U].segment);It[0]=0;let G=vr[0],H=x[T].segment;for(let U=1;U<L;U++)H=d?H+"\u200C"+x[T+U].segment:e.slice(x[T].index,x[T+U].index+x[T+U].segment.length),G=ku(s,H,d),It[U]=G-vr[U];const X=P?new Float64Array(L):of;for(let U=0;U<L;U++){const Y=(U+1<L?It[U+1]:G)-It[U];X[U]=Y>0?Y:0}Q=X}P&&(al(s),h.set(S,Q),s.count++,jt++)}const q=Math.min(L,u-v);for(let G=0;G<q;G++){const H=x[T+G],X=H.segment;let U=Q[G];m&&Su(X)&&(U=g);const O=X.length===1&&X.charCodeAt(0)<128?nl(f,X.charCodeAt(0),t,r,n):$i(f,X,t,r,n),Y=v*4;i[Y]=H.index,i[Y+1]=X.length,i[Y+2]=U,i[Y+3]=O,v++}A=k}return v},_.atlasGeneration=()=>(ef=!0,wu),_.atlasSize=e=>e?0:4096;const Xg=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function Wg(e,t){Oe=null;const r=ue,n=t>>>26&7;if(e.bgen!==Qc){const w=tl(e.size,e.weight,e.style);yu(w);const b=ni.measureText(e.c);if(e.bl=b.actualBoundingBoxLeft,e.br=b.actualBoundingBoxRight,e.ba=b.actualBoundingBoxAscent,e.bd=b.actualBoundingBoxDescent,e.style&32&&Su(e.c)){const T=Vp(w);e.tabShift=(Yp(T)-Qi(T,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=Qc}const i=e.tabShift*r+(n<4?Xg(n):0),o=2,l=Math.floor(-e.bl*r+i)-o,s=Math.ceil(e.br*r+i)+o,f=Math.ceil(e.ba*r),u=Math.ceil(e.bd*r),d=s-l,m=f+u+2*o;if(e.w=0,d<=2*o||m<=2*o||d>512+2*(o-1)||m>512+2*(o-1))return;(d>va.width||m>va.height)&&(va.width=Math.max(va.width,Math.ceil(d/64)*64),va.height=Math.max(va.height,Math.ceil(m/64)*64),Rs="",el.fillStyle="#000",el.textBaseline="alphabetic"),el.clearRect(0,0,d,m);const g=tl(e.size*r,e.weight,e.style);g!==Rs&&(el.font=g,Rs=g),el.fillText(e.c,-l+i,o+f);const p=el.getImageData(0,0,d,m);let x=0,E=Gg(e.c),h=0,v=0;if(!E&&(h=Eu(e.style),h>0)){const w=Ts.get(h)||0,b=e.c.charCodeAt(0);v=b>=48&&b<=57||b>=65&&b<=90||b>=97&&b<=122?1:b>=33&&b<=126?0:2,(w&4||!(w&(v||1)))&&(E=!0)}if(E){const w=p.data;for(let b=0;b<w.length;b+=4)if(w[b+3]>64&&(w[b]>32||w[b+1]>32||w[b+2]>32)){x=1;break}if(h>0){const b=Ts.get(h)||0;Ts.set(h,b|v|(x?4:0))}}const A=Kg(p);!A||A.img.width>512||A.img.height>512||(Oe={key:t,img:A.img,pw:A.img.width,ph:A.img.height,color:x},e.w=A.img.width/r,e.h=A.img.height/r,e.ox=(l+A.dx)/r,e.oy=(A.dy-f-o)/r,e.color=x)}function Kg(e){const t=e.width,r=e.height,n=e.data;let i=r,o=-1,l=t,s=-1;for(let p=0;p<r;p++){const x=p*t*4+3;let E=0;for(;E<t&&n[x+E*4]===0;)E++;if(E===t)continue;let h=t-1;for(;n[x+h*4]===0;)h--;i===r&&(i=p),o=p,E<l&&(l=E),h>s&&(s=h)}if(o<0)return null;const f=s-l+1,u=o-i+1,d=f+2,m=u+2;if(d===t&&m===r&&l===1&&i===1)return{img:e,dx:0,dy:0};const g=new ImageData(d,m);if(f<=64&&u>2&&n.byteOffset%4===0){const p=new Uint32Array(n.buffer,n.byteOffset,t*r),x=new Uint32Array(g.data.buffer,g.data.byteOffset,d*m);for(let E=0;E<u;E++){let h=(E+i)*t+l,v=(E+1)*d+1;for(let A=0;A<f;A++)x[v++]=p[h++]}}else for(let p=0;p<u;p++){const x=((p+i)*t+l)*4;g.data.set(n.subarray(x,x+f*4),((p+1)*d+1)*4)}return{img:g,dx:l-1,dy:i-1}}_.glyph=(e,t)=>{const r=e>=0?Yi[e&67108863]:void 0;if(!r){for(let n=0;n<8;n++)t[n]=0;return}Wg(r,e),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0};const Jp=(e,t,r,n,i,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t),o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let s=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,Oe.pw,Oe.ph,1,e.RGBA,e.UNSIGNED_BYTE,i)}catch{s=!1}finally{o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}return s},Lu=[],Fu=()=>{wu++,ef=!1;const e=Lu[te]||(Lu[te]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,_.requestFrame())},Zp=()=>{const e=Lu[te];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},eh=500;let th=-1/0;const Hg=()=>Uu().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:Jt)),rh=()=>{Fu(),_.requestFrame()},Pu=()=>{if(!Hg())return;const e=performance.now();if(e-th<eh){Qd();return}th=e;let t=!1;for(const[r,n]of Uu()){if(!r||r.isContextLost()||(n?n.atlasTex:Jt))continue;const i=ic(r,Zt);i&&(n?n.atlasTex=i:Jt=i,t=!0)}t&&rh()};_.glyphPut=(e,t,r)=>{if(!Oe||Oe.key!==e)return!1;Pu();const n=Math.floor(r/4096);if(n<0||n>=Zt||t+Oe.pw>4096||r-n*4096+Oe.ph>4096)return Oe=null,!1;if(ne==="webgpu"){const u=tt()?fx(t,r,Oe.img):!1,d=Oe.pw,m=Oe.ph;if(Oe=null,!u)return Fu(),!1;const g=Lt[n];return g[0]=Math.min(4096,Math.max(g[0],t+d)),g[1]=Math.min(4096,Math.max(g[1],r-n*4096+m)),!0}const i=!!Oe.color;let o=Jp(a,Jt,t,r,Oe.img,i);if(Jn)for(let u=0;u<rt;u++){const d=ae[u];u!==te&&d&&!d.closed&&d.gl&&(Jp(d.gl,d.atlasTex,t,r,Oe.img,i)||(o=!1))}const l=Oe.pw,s=Oe.ph;if(Oe=null,!o)return Fu(),!1;const f=Lt[n];return f[0]=Math.min(4096,Math.max(f[0],t+l)),f[1]=Math.min(4096,Math.max(f[1],r-n*4096+s)),!0},_.glyphPicture=(e,t)=>{if(!Oe||Oe.key!==e)return!1;const r=Oe.pw*Oe.ph;if(t.length<r*4)return!1;const n=Oe.img.data;for(let i=0;i<r*4;i+=4){const o=n[i+3];Oe.color?(t[i]=Math.round(n[i]*o/255),t[i+1]=Math.round(n[i+1]*o/255),t[i+2]=Math.round(n[i+2]*o/255)):t[i]=t[i+1]=t[i+2]=o,t[i+3]=o}return!0};let Cu=null,nh=null,ol=null;_.atlasPut=(e,t,r,n,i)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=Zt||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(i.length<l)return!1;if(!ol||l>ol.length){let g=ol?ol.length:1024;for(;g<l;)g*=2;g>16777216&&(g=16777216),Cu=new ArrayBuffer(g*4),nh=new Uint8Array(Cu),ol=new Uint32Array(Cu)}for(let m=0;m<l;m++)ol[m]=(i[m]&255)*16843009>>>0;const s=nh.subarray(0,l*4);if(ne==="webgpu"){if(!tt()||!ux(e,t,r,n,s))return!1;const m=Lt[o];return m[0]=Math.min(4096,Math.max(m[0],e+r)),m[1]=Math.min(4096,Math.max(m[1],t-o*4096+n)),!0}Pu();const f=(m,g)=>{if(!g||m.isContextLost()===!0)return!1;m.bindTexture(m.TEXTURE_2D_ARRAY,g);try{m.texSubImage3D(m.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,m.RGBA,m.UNSIGNED_BYTE,s)}catch{return!1}return!0};let u=f(a,Jt);if(Jn)for(let m=0;m<rt;m++){const g=ae[m];m!==te&&g&&!g.closed&&g.gl&&!f(g.gl,g.atlasTex)&&(u=!1)}if(!u)return!1;const d=Lt[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const Uu=()=>{const e=[[a,null]];if(Jn)for(let t=0;t<rt;t++){const r=ae[t];t!==te&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};_.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),Mf)},_.atlasPagesNow=e=>e?1:Zt,_.atlasPages=(e,t)=>{if(e)return t===1;if(t===Zt)return!0;if(t<1||t>_.atlasPagesMost(!1))return!1;if(ne==="webgpu"){if(!tt()||!dx(t))return!1;for(Zt=t,Lt.length=Math.min(Lt.length,t);Lt.length<t;)Lt.push([0,0]);return!0}const r=Math.min(t,Zt),n=[];let i=!0;for(const[l,s]of Uu()){if(!l||l.isContextLost())continue;const f=s?s.atlasTex:Jt,u=ic(l,t);if(!u){i=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),m=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,m),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let g=0;g<r;g++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,g),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,g,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(m)}if(n.push([l,s,u,f]),l.getError()!==l.NO_ERROR){i=!1;break}}if(!i){for(const[l,,s]of n)l.deleteTexture(s);return!1}let o=!1;for(const[l,s,f,u]of n)s?s.atlasTex=f:Jt=f,u?l.deleteTexture(u):o=!0;for(Zt=t,Lt.length=Math.min(Lt.length,t);Lt.length<t;)Lt.push([0,0]);return o&&rh(),!0},window.__mbref={};let wa=null,vn=null,bn=null;const ah=e=>"#"+(e&16777215).toString(16).padStart(6,"0");_.refBegin=(e,t,r,n)=>{wa=document.createElement("canvas"),wa.width=Math.round(e*r),wa.height=Math.round(t*r),vn=wa.getContext("2d"),vn.fillStyle=ah(n),vn.fillRect(0,0,wa.width,wa.height),vn.scale(r,r)},_.refText=(e,t,r,n,i,o,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!vn)return;vn.font=tl(t,r,n),vn.fillStyle=ah(l),vn.textBaseline="alphabetic",vn.fillText(e,i,o);const f=vn.measureText(e);s[0]=f.width,s[1]=-f.actualBoundingBoxLeft,s[2]=-f.actualBoundingBoxAscent,s[3]=f.actualBoundingBoxRight,s[4]=f.actualBoundingBoxDescent},_.refEnd=e=>wa?(window.__mbref[e]=wa.toDataURL("image/png"),wa=vn=null,!0):!1,_.refFrame=e=>(bn=e,!0);let Ji=!1,In=!1,ya=!1,ll=0,lf=0,sf=20,On=null,sl=null;function Vg(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,i=r.slice(n,t);if(!i)return 0;try{const o=vi.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(sl||(sl=De.createElement("canvas")?.getContext?.("2d")||null),sl&&typeof sl.measureText=="function"){sl.font=l;let s=i;if(i.includes("	")){s="";for(const f of i)s+=f==="	"?" ".repeat(8-s.length%8):f}return Math.round(sl.measureText(s).width)}}catch{}return e.scrollLeft||0}let oi="";function ih(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const cf=()=>Ss===4&&fr?fr:je,cl=e=>e!=null&&(e===je||fr!=null&&e===fr);_.setIme=(e,t,r,n,i,o,l,s)=>{Ji=e;const f=cf(),u=f===je?fr:je;if(e&&In&&De.activeElement===f?On=[t,r,i]:(On=null,ll=t,lf=r,sf=i,f===je&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${i}px`),u&&(u.value&&(u.value=""),De.activeElement===u&&(Ds=!0,u.blur(),Ds=!1)),e&&!In){const d=f.value!==o||f.selectionStart!==l||f.selectionEnd!==s;f.value!==o&&(f.value=o),(f.selectionStart!==l||f.selectionEnd!==s)&&f.setSelectionRange(l,s),d&&typeof f.scrollWidth=="number"&&(l===0&&s===0?(f.scrollTop=0,f.scrollLeft=0):l===o.length&&s===o.length&&(f.scrollTop=f.scrollHeight,f.scrollLeft=f.scrollWidth)),oi=o}e||(In=!1,ya=!1,On=null,je&&je.style&&(je.style.width=""),fr&&fr.value&&(fr.value="",f===fr&&(oi="")),cl(De.activeElement)&&De.activeElement.blur()),e&&De.activeElement!==f&&f.focus({preventScroll:!0})};const oh=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let Ss=0,Ds=!1;_.imeAction=e=>{const t=oh[e]?e:0;if(t===Ss)return;const r=cf();Ss=t;const n=cf(),i=oh[t];for(const o of["inputmode","enterkeyhint","autocorrect"])i[o]?n.setAttribute(o,i[o]):n.removeAttribute(o);r!==n&&(In=!1,ya=!1,On=null,r&&r.style&&(r.style.width=""),r.value="",oi=""),De.activeElement===r&&(In=!1,ya=!1,On=null,r&&r.style&&(r.style.width=""),Ds=!0,r.blur(),Ds=!1)};function Yg(e,t,r){const n=Math.min(e.length,t.length);let i=t.length-r;if(i>e.length||!e.endsWith(t.slice(r)))for(i=0;i<n&&e[e.length-1-i]===t[t.length-1-i];)i++;let o=0;for(;o<n-i&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,i>0&&(t.charCodeAt(t.length-i)&64512)===56320&&i--,[o,e.length-i,t.slice(o,t.length-i)]}function ff(e){if(!Qn){const t=Z.getBoundingClientRect();Dl=t.left,Ll=t.top,Qn=!0}return[e.clientX-Dl,e.clientY-Ll]}let Nu=-1;function Ea(e,t,r,n){const[i,o]=ff(t);Nu=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;try{be.pointer(e,i,o,r)}finally{Nu=-1}}const lh=()=>{const e=vi.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Ls=null;function sh(e=window,t=0){const r=(y,D,W,I)=>y.addEventListener(D,oe=>Le(t,()=>W(oe)),I),n=()=>!!be&&!V&&ne!=="pending"&&ne!=="none"&&(bi||!Xs()||ft),i=(y,D,W,I)=>y.addEventListener(D,oe=>Le(t,()=>{n()&&W(oe)}),I),o=i,l=(y,D)=>D?typeof y=="boolean"?{capture:y,signal:D}:y?{...y,signal:D}:{signal:D}:y,s=y=>y.pointerType==="touch",f=y=>(y.shiftKey?1:0)|(y.ctrlKey?2:0)|(y.altKey?4:0)|(y.metaKey?8:0),u=(y,D=!1)=>{_l=y,bi&&be&&(D||y!==yf)&&be.key(0,y)},d=(y,D)=>{const W=I=>I.button===2?2:I.button===1?3:0;i(y,"pointerdown",I=>{I.preventDefault(),u(f(I));const oe=y===Z?Z:_a||y,le=I.pointerId|0;if(Jr.set(le,{isTouch:s(I),el:oe}),oe&&typeof oe.setPointerCapture=="function")try{oe.setPointerCapture(I.pointerId)}catch{}s(I)?(Ea(10,I,I.pointerId),lh()&&od()):(I.button===0||I.button===1||I.button===2)&&Ea(0,I,W(I)),Ji&&cf().focus({preventScroll:!0})},l(void 0,D)),i(y,"pointermove",I=>{if(s(I)){const oe=typeof I.getCoalescedEvents=="function"?I.getCoalescedEvents():null;if(oe&&oe.length>0)for(let le=0;le<oe.length;le++)Ea(le+1<oe.length?14:11,oe[le],I.pointerId,I.timeStamp);else Ea(11,I,I.pointerId)}else Ea(1,I,0)},l(void 0,D)),i(y,"pointerup",I=>{Jr.delete(I.pointerId|0),s(I)?(Ea(12,I,I.pointerId),lh()&&od()):(I.button===0||I.button===1||I.button===2)&&Ea(2,I,W(I))},l(void 0,D)),i(y,"touchend",I=>{Ji&&I.cancelable&&I.preventDefault()},l({passive:!1},D)),i(y,"pointercancel",I=>(Jr.delete(I.pointerId|0),s(I)?Ea(13,I,I.pointerId):Ea(3,I,0)),l(void 0,D)),i(y,"pointerleave",I=>{const oe=I.relatedTarget,le=oe===Z||oe!=null&&(oe===_a||hn.includes(oe));I.pointerType==="mouse"&&!le&&be.pointer(7,-1,-1,0)},l(void 0,D)),r(y,"contextmenu",I=>I.preventDefault(),l(void 0,D)),r(y,"auxclick",I=>{I.button===1&&I.preventDefault()},l(void 0,D)),i(y,"wheel",I=>{const oe=I.deltaMode===1?16:I.deltaMode===2?Tt:1,[le,pe]=ff(I),lt=(I.shiftKey?1:0)|(I.ctrlKey?18:0)|(I.altKey?4:0)|(I.metaKey?8:0);Te&&(Te.wheelUntil=performance.now()+za),_.wheelKept=!0,be.wheel(le,pe,I.deltaX*oe,I.deltaY*oe,(I.deltaMode===1?4:0)|lt<<4),(!I.ctrlKey||_.wheelKept)&&I.preventDefault()},l({passive:!1},D))};Ls=d;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},g={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},p=y=>/^Key[A-Z]$/.test(y)?y.slice(3).toLowerCase():/^Digit[0-9]$/.test(y)?y.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[y]||"",x=new Set(["r","w","t","n","l","q","v"]),E=new Set(["Shift","Control","Alt","Meta","OS"]),h=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),v=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),A=new Map;Qu.set(t,A);const w=new Map,b=y=>{E.has(y.key)&&u(f(y),!0)};i(e,"keydown",y=>{if((y.key==="Meta"||y.key==="OS")&&ui()===8){for(const D of A.values())D.meta=!0;for(const D of w.values())D.meta=!0}else if(!h.has(y.key)&&!v.has(y.code)){const D=y.code||y.key;D&&(A.set(D,{meta:!!y.metaKey}),$u=$u+1&2147483647)}b(y)},!0),i(e,"keyup",b,!0);const T=y=>xe?.(f_,0,y?1:0),R=(y,D,W)=>{D&&y&&w.set(y.code||y.key,{code:D,meta:!!y.metaKey}),be.key(D,W)},M=(y,D)=>{be.key(y,D),xe?.(js,y,D)},k=()=>{if(A.clear(),T(!1),w.size){const y=[...w.values()];w.clear();for(const D of y)xe?.(js,D.code,0)}u(0,!0)};i(e,"keyup",y=>{if(y.key==="Meta"||y.key==="OS"){if(ui()===8)for(const[I,oe]of A)oe.meta&&A.delete(I)}else{const I=y.code||y.key;I&&A.delete(I)}if(y.code==="Space"&&T(!1),y.isComposing||y.keyCode===229)return;if(y.key==="Meta"||y.key==="OS"){if(ui()===8){const I=f(y),oe=[];for(const[le,pe]of w)pe.meta&&(w.delete(le),oe.push(pe.code));for(const le of oe)xe?.(js,le,I)}return}const D=y.code||y.key;y.key==="ContextMenu"&&(cl(y.target)||!y.target?.isContentEditable&&!["INPUT","TEXTAREA","SELECT"].includes(y.target?.tagName))&&y.preventDefault();const W=w.get(D);W&&(w.delete(D),xe?.(js,W.code,f(y)))},!0),r(e,"contextmenu",y=>{!y.target?.isContentEditable&&!["INPUT","TEXTAREA","SELECT"].includes(y.target?.tagName)&&y.preventDefault()}),r(e,"blur",k);let L=0,S=!1,P=NaN,Q=NaN,q=null;const G=y=>{const D=y.dataTransfer&&y.dataTransfer.types;return D?typeof D.contains=="function"&&!Array.isArray(D)?D.contains("Files"):Array.from(D).includes("Files"):!1},H=y=>{y.wid=t,_.post("invar.drop",JSON.stringify(y),null)},X=y=>{S=!0;const[D,W]=ff(y);if(D===P&&W===Q)return;P=D,Q=W;const I=JSON.stringify({type:"over",x:D,y:W,wid:t});if(q&&Wt.length>0&&Wt[Wt.length-1]===q){q[1]=I,q[3]=Ys("invar.drop")+Ys(I);return}const oe=Wt.length;_.post("invar.drop",I,null),q=Wt.length===oe+1?Wt[oe]:null},U=y=>{const D=S;L=0,S=!1,P=NaN,Q=NaN,q=null,D&&y&&H({type:"left"})};r(e,"dragenter",y=>{G(y)&&(y.preventDefault(),L++,X(y))}),r(e,"dragover",y=>{if(G(y)){if(y.preventDefault(),y.dataTransfer)try{y.dataTransfer.dropEffect="copy"}catch{}X(y)}}),r(e,"dragleave",y=>{S&&(L=Math.max(0,L-1),L===0&&U(!0))}),r(e,"drop",y=>{if(!G(y)){U(!0);return}y.preventDefault(),U(!1);const[D,W]=ff(y),I=_.dropFiles(y.dataTransfer);I>0?H({type:"drop",x:D,y:W,pick:I,paths:[]}):H({type:"left"})}),r(e,"blur",()=>U(!0)),r(e,"pagehide",()=>{A.clear(),Qu.delete(t)}),r(De,"visibilitychange",()=>{De.hidden&&k()});const O=y=>ui()===8?y.metaKey:y.ctrlKey,Y=(y,D)=>O(y)&&(x.has(D)&&!(D==="l"&&y.shiftKey)||!y.altKey&&!(y.ctrlKey&&y.metaKey)&&["+","=","-","0"].includes(D)),K=y=>{if(ui()!==8||!y.ctrlKey||y.metaKey)return 0;const D=/^[a-z]$/i.test(y.key)?y.key.toLowerCase():/^Key[A-Z]$/.test(y.code)?y.code.slice(3).toLowerCase():y.key;return y.altKey?{b:20,f:21}[D]||0:y.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(D)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[D]||0},re=[je,fr].filter(Boolean);for(const y of re)r(y,"contextmenu",D=>D.preventDefault()),o(y,"keydown",D=>{if(D.isComposing||D.keyCode===229)return;const W=f(D);if(fi&&g[D.key]){R(D,g[D.key],W),D.preventDefault();return}if(fi&&(D.metaKey||D.ctrlKey||D.altKey)&&!m[D.key]){if(D.getModifierState?.("AltGraph")&&!D.metaKey)return;const pe=D.key.length===1&&D.key.charCodeAt(0)>=32&&D.key.charCodeAt(0)<127?D.key.toLowerCase():p(D.code);pe&&!Y(D,pe)&&(R(D,1e3+pe.charCodeAt(0),W),D.preventDefault());return}if(!fi&&ui()===8&&D.ctrlKey&&!D.altKey&&!D.metaKey&&!D.shiftKey&&D.key.toLowerCase()==="o"){R(D,7,1),be.key(3,0),D.preventDefault();return}const I=!fi&&K(D);if(I){R(D,I,D.shiftKey?1:0),D.preventDefault();return}if((D.metaKey||D.ctrlKey)&&!m[D.key]){const le=D.key.toLowerCase(),pe=O(D)?{a:12,c:13,x:14}[le]:void 0;pe?(R(D,pe,W),D.preventDefault()):le.length===1&&!Y(D,le)&&(R(D,1e3+le.charCodeAt(0),W),D.preventDefault());return}if(!fi&&D.key==="F10"&&W===1){R(D,51,W),D.preventDefault();return}const oe=m[D.key];oe&&(R(D,oe,W),D.preventDefault())});i(e,"keydown",y=>{const D=y===pf;if(D&&(pf=null),y.defaultPrevented&&!D||cl(y.target)||Ji||y.isComposing||y.keyCode===229||y.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(y.target?.tagName)||!fi&&y.altKey&&!y.shiftKey&&!y.ctrlKey&&!y.metaKey&&y.key==="ArrowLeft"&&xh(y))return;const W=f(y);if(!fi&&y.key==="F10"&&W===1){R(y,51,W),y.preventDefault();return}const I=m[y.key];if(I){R(y,I,W),y.preventDefault();return}const oe=y.key.length===1?y.key.toLowerCase():"";if(!oe||Y(y,oe))return;y.code==="Space"&&!y.repeat&&T(!0);const le=O(y)?{a:12,c:13,x:14}[oe]:void 0;R(y,le??1e3+oe.charCodeAt(0),W),y.preventDefault()}),i(e,"mouseup",y=>{y.button===3&&xh(y)});for(const y of re)o(y,"input",D=>{if(D.isComposing||In)return;const W=oi,I=y.value;oi=I;const[oe,le,pe]=Yg(W,I,y.selectionStart);if(oe===le&&pe===`
`){M(7,0);return}le>oe&&be.text(3,"",oe,le),(le>oe||pe)&&be.text(0,pe,0,0)});for(const y of re)r(y,"blur",()=>{!Ds&&Ji&&_f()>0&&!cl(De.activeElement)&&(be.text(7,"",0,0),_.requestFrame())});const de=y=>{const D=[...y.clipboardData?.files||[]];if(D.length)Ju={files:D,text:y.clipboardData.getData("text/plain")||""},M(1118,ui());else{const W=y.clipboardData?.getData("text/plain")||"";if(W&&cl(y.target))be.text(0,W,0,0);else if(W)return}y.preventDefault()};for(const y of re)o(y,"paste",de);i(e,"paste",y=>{cl(y.target)||de(y)});for(const y of re)o(y,"compositionstart",()=>{if(In=!0,ya=!1,On=null,y===je){const D=Vg(y),W=Math.max(y.scrollWidth||0,D)+1024;y.style.left=`${ll-D}px`,y.style.width=`${W}px`,y.scrollLeft=0}}),o(y,"compositionupdate",D=>{const W=D.data||"";W&&(ya=!0),be.text(1,W,W.length,0)});for(const y of re)o(y,"compositionend",D=>{const W=ya;In=!1,ya=!1;const I=On;if(On=null,y===je&&(y.style.width=""),I&&(D.data||!W)){const[oe,le,pe]=I;ll=oe,lf=le,sf=pe,y.style.left=`${oe}px`,y.style.top=`${le}px`,y.style.height=`${pe}px`}else y===je&&(y.style.left=`${ll}px`);oi=y.value,be.text(1,"",0,0),D.data&&be.text(0,D.data,0,0)});const se=()=>Le(t,()=>{mo=!0,Qn=!1,_.requestFrame()});r(e,"resize",se),r(e,"scroll",()=>{Qn=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{Qn=!1,_.requestFrame()}),r(e.visualViewport,"scroll",()=>{Qn=!1,_.requestFrame()}));const ce=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),ke=y=>{if(tr)try{tr.abort()}catch{}tr=typeof AbortController=="function"?new AbortController:null;const D=tr?tr.signal:void 0;if(rr){try{rr.disconnect()}catch{}rr=null}d(y,D),t===0?(y.addEventListener("webglcontextlost",$g,l(void 0,D)),y.addEventListener("webglcontextrestored",()=>Le(0,Qg),l(void 0,D))):(y.addEventListener("webglcontextlost",W=>{W.preventDefault(),Le(t,Vf)},l(void 0,D)),y.addEventListener("webglcontextrestored",()=>Le(t,()=>{Ga(),Co(),kt=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),ju(),_.requestFrame()}),l(void 0,D))),ce&&(rr=new ce(se),rr.observe(y))};if(Fa=ke,ke(Z),e.matchMedia){let y;const D=()=>{y&&y.removeEventListener("change",W),y=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),y.addEventListener("change",W)},W=()=>{D(),_.requestFrame()};D()}}const jg=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];_.setCursor=e=>{De.body.style.cursor=jg[e]||"default"},_.setSystemTip=e=>{const t=Z||De.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},_.clipboardSet=e=>_.clipboardSetThen(e),_.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},_.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{if(n&&i.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),i.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function ch(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function fh(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function uh(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,i=r.height;if(!(n>0&&i>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(n,i),f=s.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,f)=>o.toBlob(u=>u?s(u):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}_.clipboardImageThen=e=>{const t=ch(),r=fh();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=uh(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Bu=0;const li=new Map;function dh(){if(!li.size)return;const e=Array.from(li.values());li.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}_.clipboardImageBegin=e=>{if(V)return 0;const t=ch(),r=fh();if(!t||!t.write||!r)return 0;let n,i;const o=new Promise((d,m)=>{n=d,i=m});o.catch(()=>{});const l=Bu=Bu>=1073741823?1:Bu+1,s={resolveBlob:n,rejectBlob:i,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(s.doneFired||s.cancelled||V)return;s.doneFired=!0,li.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const m=s.onDone;s.onDone=null,m&&m(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,i(d),0}return li.set(l,s),Promise.resolve(u).then(()=>f(!0),()=>f(!1)),l},_.clipboardImageFinish=(e,t)=>{const r=li.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||V)){r.finishCalled=!0;try{const n=uh(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(i=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(i))},i=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},_.clipboardImageCancel=e=>{const t=li.get(e);t&&(li.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let $t=null,mh=[];_.textMenuOwn=e=>{mh=e?e.split(`
`).slice(0,8):[]},_.textMenu=(e,t,r,n,i,o)=>{if(!e){$t&&($t.remove(),$t=null);return}if(!$t){$t=document.createElement("div"),$t.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])$t.addEventListener(d,m=>m.stopPropagation());document.body.append($t)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>be.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>be.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,ui())],[8,l?"\u5168\u9009":"Select all",()=>be.key(12,0)],...mh.map((d,m)=>[64,d,()=>be.key(60+m,0)])];$t.replaceChildren();for(const[d,m,g]of s){if(!(o&d)||!m)continue;const p=document.createElement("button");p.textContent=m,p.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",p.addEventListener("click",x=>{x.stopPropagation(),$t&&($t.remove(),$t=null),g(),_.requestFrame()}),$t.append(p)}const f=Z.getBoundingClientRect(),u=r-48;$t.style.left=f.left+t+n/2+"px",$t.style.top=f.top+(u>=8?u:r+i+12)+"px"};const ph=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;_.wordAt=(e,t)=>{if(!ph)return-1;const r=ph.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},_.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),_.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>id&&t.splice(0,t.length-id)},_.benchMode=()=>Number(Us.get("bench")||0),_.exit=e=>{window.__done=e,document.title="DONE "+e},_.eventTime=()=>Nu;const Iu=new Map,si=new Map,uf=[],hh=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Iu.get(e);if(!t&&(t=matchMedia(e),Iu.set(e,t),t)){const r=n=>{si.set(e,!!(n&&"matches"in n?n.matches:t.matches)),_.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),si.set(e,!!t.matches),uf.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),si.set(e,!!t.matches),uf.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var _h=()=>{for(const e of uf)e();uf.length=0,Iu.clear(),si.clear()};if(_.mediaMatches=e=>{if(si.has(e))return si.get(e);const t=hh(e);return si.has(e)?si.get(e):!!(t&&t.matches)},_.reduceTransparency=()=>_.mediaMatches("(prefers-reduced-transparency: reduce)"),_.increaseContrast=()=>_.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])hh(e);_.gpuMs=()=>-1,_.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Ou=null,gh=!1;_.setBack=e=>{Ou=e},_.backEnabled=e=>{gh=e};const xh=e=>!Ou||!gh?!1:(e.preventDefault(),Ou(2,0,1,0),!0);let fl=null,ul=!1;const $g=e=>{e.preventDefault(),vc(!0),Le(0,Vf),fl&&requestAnimationFrame(()=>fl.restoreContext())},Qg=()=>{if(Zt=1,Lt=[[0,0]],Jn)for(let e=0;e<rt;e++){const t=ae[e];e===te||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=ic(t.gl,1))}Ga(),Co(),ht.clear();for(const e of Oi.values())e.prog=null;ds=null,Go=null,qo=null,Xo=null,Wo=null,Ko=null,ot=null,kt=-1,gn();for(const e of Bt.values())e.tex=null,Zo(e);for(const[e,t]of qe)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Ei.delete(Xe+":"+e),t.pdf?hu(e,t):$c(e,t.bytes||t.blob,t.maxPx));fl=null,ul=!0,xe&&xe(Gf,0,0),_.requestFrame()};_.drive=e=>Ke.drive(e);const Jg=4*1024*1024;let C=null,N=0,zu=42;const sr=new Map;let vh=1;const bh=typeof TextDecoder<"u"?new TextDecoder:null,Gu=e=>{if(bh)return bh.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let Zi=null;function Zg(){if(C)return Promise.resolve(C);if(Zi)return Zi;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Cs||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),Zi=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const i=new Uint8Array(n,0,4);return i[0]!==0||i[1]!==97||i[2]!==115||i[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const i=n.instance.exports,o=i.ghostty_alloc(0,4096);if(!o)return null;C=i,N=o;try{const l=i.ghostty_type_json(),s=new Uint8Array(i.memory.buffer);let f=l;for(;s[f]!==0;)f++;const d=JSON.parse(Gu(s.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(zu=d)}catch{}return C}).then(n=>(n||(Zi=null),n)).catch(()=>(Zi=null,null)),Zi}catch{return Zi=null,Promise.resolve(null)}}function wh(e){const t=new DataView(C.memory.buffer),r=new Uint8Array(C.memory.buffer),n=N+440,i=l=>(t.setUint16(n,l,!0),r[n+2]=0,C.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return i(1)&&(o|=1),i(2004)&&(o|=2),r[N]=0,C.ghostty_terminal_get(e.term,11,N)===0&&r[N]!==0&&(o|=4),t.setInt32(N,0,!0),C.ghostty_terminal_get(e.term,6,N)===0&&t.getInt32(N,!0)===1&&(o|=8),i(1007)&&(o|=16),i(1004)&&(o|=32),C.ghostty_terminal_get(e.term,31,N+112)===0&&(o|=64),r[N]=1,(C.ghostty_terminal_get(e.term,32,N)!==0||r[N]!==0)&&(o|=128),o}function yh(e,t){if(!C)return null;const r=e>0?e:1,n=t>0?t:1;if(C.ghostty_terminal_new(0,N,r,n)!==0)return null;const i=new DataView(C.memory.buffer).getUint32(N,!0);if(C.ghostty_render_state_new(0,N)!==0)return C.ghostty_terminal_free(i),null;const o=new DataView(C.memory.buffer).getUint32(N,!0);if(C.ghostty_render_state_row_iterator_new(0,N)!==0)return C.ghostty_render_state_free(o),C.ghostty_terminal_free(i),null;const l=new DataView(C.memory.buffer).getUint32(N,!0);if(C.ghostty_render_state_row_cells_new(0,N)!==0)return C.ghostty_render_state_row_iterator_free(l),C.ghostty_render_state_free(o),C.ghostty_terminal_free(i),null;const s=new DataView(C.memory.buffer).getUint32(N,!0);new DataView(C.memory.buffer).setUint32(N,Jg,!0),C.ghostty_terminal_set(i,28,N);let f=0,u=0;return C.ghostty_mouse_encoder_new(0,N)===0&&(f=new DataView(C.memory.buffer).getUint32(N,!0),new Uint8Array(C.memory.buffer)[N]=1,C.ghostty_mouse_encoder_set(f,5,N)),C.ghostty_mouse_event_new(0,N)===0&&(u=new DataView(C.memory.buffer).getUint32(N,!0)),{term:i,render:o,rowIt:l,cells:s,mouse:f,mouseEv:u}}function Eh(e,t){const r=t.length;if(r<=2816)new Uint8Array(C.memory.buffer).set(t,N+1280),C.ghostty_terminal_vt_write(e.term,N+1280,r);else{const n=C.ghostty_alloc(0,r);if(!n)return;new Uint8Array(C.memory.buffer).set(t,n),C.ghostty_terminal_vt_write(e.term,n,r),C.ghostty_free(0,n,r)}e.mouseSynced=!1}_.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!C){const l=vh++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return sr.set(l,s),Zg().then(f=>{const u=sr.get(l);if(!u||!u.pending)return;const d=f?yh(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,_.requestFrame();return}Object.assign(u,d),u.pending=!1;const m=u.pendingOps;u.pendingOps=[];for(let g=0;g<m.length;g++){const p=m[g];p.op==="write"?Eh(u,p.data):p.op==="resize"?(C.ghostty_terminal_resize(u.term,p.cols,p.rows,p.cw,p.ch),u.mouseSynced=!1):p.op==="scroll"&&Th(u,p.kind,p.value)}_.requestFrame()}),l}const i=yh(r,n);if(!i)return 0;const o=vh++;return sr.set(o,{...i,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},_.termWrite=(e,t)=>{const r=sr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}C&&Eh(r,t)}},_.termResize=(e,t,r,n,i)=>{const o=sr.get(e);if(!o||o.closed)return;const l=t>0?t:1,s=r>0?r:1,f=n>0?n:8,u=i>0?i:16;if(o.pending){o.cols=l,o.rows=s,o.pendingOps.push({op:"resize",cols:l,rows:s,cw:f,ch:u});return}C&&(C.ghostty_terminal_resize(o.term,l,s,f,u),o.mouseSynced=!1)},_.termModes=e=>{const t=sr.get(e);return t&&t.closed?-1:t&&!t.pending&&C?wh(t):0},_.termFrame=(e,t)=>{const r=sr.get(e);if(!r||r.pending||r.closed||!C||C.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);t&1&&(n.setInt32(N,2,!0),C.ghostty_render_state_set(r.render,1,N)),C.ghostty_render_state_get(r.render,1,N);const o=n.getUint16(N,!0);C.ghostty_render_state_get(r.render,2,N);const l=n.getUint16(N,!0);C.ghostty_render_state_get(r.render,3,N);const s=n.getInt32(N,!0);i[N]=0,C.ghostty_render_state_get(r.render,11,N);const f=i[N]!==0;i[N]=0,C.ghostty_render_state_get(r.render,14,N);const u=i[N]!==0;i[N]=0,C.ghostty_render_state_get(r.render,12,N);const d=i[N]!==0;n.setInt32(N,1,!0),C.ghostty_render_state_get(r.render,10,N);const m=n.getInt32(N,!0);let g=0,p=0,x=!1;u&&(C.ghostty_render_state_get(r.render,15,N),g=n.getUint16(N,!0),C.ghostty_render_state_get(r.render,16,N),p=n.getUint16(N,!0),i[N]=0,C.ghostty_render_state_get(r.render,17,N),x=i[N]!==0);const E=C.ghostty_terminal_get(r.term,18,N)===0,h=E?i[N]:0,v=E?i[N+1]:0,A=E?i[N+2]:0,w=C.ghostty_terminal_get(r.term,19,N)===0,b=w?i[N]:0,T=w?i[N+1]:0,R=w?i[N+2]:0,M=C.ghostty_terminal_get(r.term,20,N)===0,k=M?i[N]:0,L=M?i[N+1]:0,S=M?i[N+2]:0;let P=0;f&&u&&(P|=1),d&&(P|=2),x&&(P|=4),M&&(P|=8),E&&(P|=16),w&&(P|=32);const Q=wh(r);n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);const q=N+16;n.setBigUint64(q,0n,!0),n.setBigUint64(q+8,0n,!0),n.setBigUint64(q+16,0n,!0),C.ghostty_terminal_get(r.term,9,q);const G=Number(n.getBigUint64(q,!0)&0xffffffffn)>>>0,H=Number(n.getBigUint64(q+8,!0)&0xffffffffn)>>>0,X=Number(n.getBigUint64(q+16,!0)&0xffffffffn)>>>0;let U=r.buf,O=0;const Y=pe=>{if(O+pe<=U.length)return;let lt=U.length*2;for(;lt<O+pe;)lt*=2;const Gn=new Uint8Array(lt);Gn.set(U.subarray(0,O)),U=r.buf=Gn},K=pe=>{Y(1),U[O++]=pe&255},re=pe=>{Y(2),U[O++]=pe&255,U[O++]=pe>>>8&255},de=pe=>{Y(4),U[O++]=pe&255,U[O++]=pe>>>8&255,U[O++]=pe>>>16&255,U[O++]=pe>>>24&255};K(1),K(s===2?2:s===1?1:0),re(o),re(l),re(g),re(p),K(m>=0&&m<=3?m:1),K(P),re(Q),K(h),K(v),K(A),K(b),K(T),K(R),K(k),K(L),K(S),K(0),de(G),de(H),de(X);const se=O;re(0),de(0);let ce=0,ke=!1;const y=N+512,D=N+256,W=N+160,I=N+176,oe=N+192,le=BigInt(zu);if(s!==0&&(n.setUint32(N,r.rowIt,!0),C.ghostty_render_state_get(r.render,4,N)===0))for(;C.ghostty_render_state_row_iterator_next_dirty(r.rowIt,N);){n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);const pe=n.getUint16(N,!0);n.setUint32(D,8,!0);let lt=65535,Gn=65535;C.ghostty_render_state_row_get(r.rowIt,4,D)===0&&(lt=n.getUint16(D+4,!0),Gn=n.getUint16(D+6,!0)),re(pe),re(lt),re(Gn);const qn=O;re(0);let B=0;if(n.setUint32(N,r.cells,!0),C.ghostty_render_state_row_get(r.rowIt,3,N)===0){let z=0;for(;C.ghostty_render_state_row_cells_next(r.cells);){const j=z++;let J=0;if(C.ghostty_render_state_row_cells_get(r.cells,1,N)===0){const Qt=n.getBigUint64(N,!0);J=Number(Qt>>le&3n)}if(J===2||J===3)continue;n.setUint32(I,oe,!0),n.setUint32(I+4,64,!0),n.setUint32(I+8,0,!0);let me=C.ghostty_render_state_row_cells_get(r.cells,9,I)===0?n.getUint32(I+8,!0):0;me===1&&i[oe]===32&&(me=0),me>64&&(me=64),i.fill(0,W,W+16),C.ghostty_render_state_row_cells_get(r.cells,2,W);const fe=n.getUint16(W+12,!0)&2047,he=C.ghostty_render_state_row_cells_get(r.cells,6,N)===0,_e=he?i[N]:0,st=he?i[N+1]:0,Ot=he?i[N+2]:0,ge=C.ghostty_render_state_row_cells_get(r.cells,5,N)===0,Xn=ge?i[N]:0,mi=ge?i[N+1]:0,to=ge?i[N+2]:0;let St=!1,_t=0,Dt=0,zt=0;const gt=i[W+8];if(gt===2)_t=i[W+9],Dt=i[W+10],zt=i[W+11],St=!0;else if(gt===1&&(ke||(ke=C.ghostty_render_state_get(r.render,9,y)===0),ke)){const Qt=i[W+9]*3;_t=i[y+Qt],Dt=i[y+Qt+1],zt=i[y+Qt+2],St=!0}if(me===0&&!ge&&!(fe&2e3))continue;let Wr=fe;he&&(Wr|=2048),ge&&(Wr|=4096),St&&(Wr|=8192),re(j),K(J===1?2:1),K(me),re(Wr),he&&(K(_e),K(st),K(Ot)),ge&&(K(Xn),K(mi),K(to)),St&&(K(_t),K(Dt),K(zt)),me>0&&(Y(me),U.set(i.subarray(oe,oe+me),O),O+=me),B++}}U[qn]=B&255,U[qn+1]=B>>>8&255,ce++}return C.ghostty_render_state_clean(r.render),U[se]=ce&255,U[se+1]=ce>>>8&255,U.slice(0,O)};function Th(e,t,r){const n=N+88,i=new DataView(C.memory.buffer);if(new Uint8Array(C.memory.buffer).fill(0,n,n+24),t===0)i.setInt32(n,2,!0),i.setInt32(n+8,r|0,!0);else if(t===1)i.setInt32(n,0,!0);else if(t===2)i.setInt32(n,1,!0);else if(t===3)i.setInt32(n,3,!0),i.setUint32(n+8,r>0?r>>>0:0,!0);else return;C.ghostty_terminal_scroll_viewport(e.term,n)}_.termScroll=(e,t,r)=>{const n=sr.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}C&&Th(n,t,r)}},_.termSelect=(e,t,r,n,i,o)=>{const l=sr.get(e);if(!l||l.pending||l.closed||!C)return 0;const s=N+112;if(t===0)return l.dragActive=!1,C.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(C.memory.buffer).fill(0,s,s+20),C.ghostty_terminal_select_all(l.term,s)===0&&C.ghostty_terminal_set(l.term,22,s)===0?1:0;const f=new DataView(C.memory.buffer),u=new Uint8Array(C.memory.buffer);C.ghostty_terminal_get(l.term,1,N);const d=Math.max(1,f.getUint16(N,!0));C.ghostty_terminal_get(l.term,2,N);const m=Math.max(1,f.getUint16(N,!0)),g=(b,T)=>b<=0?0:b>=T?T-1:b|0,p=g(r,d),x=g(n,m),E=g(i,d),h=g(o,m),v=N+40,A=N+64,w=N+136;if(u.fill(0,v,v+48),f.setInt32(v,1,!0),f.setUint16(v+8,p,!0),f.setUint32(v+12,x,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,w,w+24),C.ghostty_terminal_grid_ref(l.term,v,w+4)!==0?0:(f.setUint32(w,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?C.ghostty_terminal_select_word(l.term,w,s):C.ghostty_terminal_select_line(l.term,w,s))===0&&C.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const b=N+16;f.setBigUint64(b+8,0n,!0),C.ghostty_terminal_get(l.term,9,b);const T=Number(f.getBigUint64(b+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=p,l.dragScreenY0=T+x,l.dragActive=!0}return u.fill(0,v,v+48),f.setInt32(v,2,!0),f.setUint16(v+8,l.dragScreenX0,!0),f.setUint32(v+12,l.dragScreenY0>>>0,!0),f.setInt32(A,1,!0),f.setUint16(A+8,E,!0),f.setUint32(A+12,h,!0),u.fill(0,s,s+20),C.ghostty_terminal_grid_ref(l.term,v,s)!==0||C.ghostty_terminal_grid_ref(l.term,A,s+8)!==0?0:C.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function ex(e,t){if(C.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(C.memory.buffer),n=new Uint8Array(C.memory.buffer);if(r.setUint32(N,e.rowIt,!0),C.ghostty_render_state_get(e.render,4,N)!==0)return"";const i=N+256,o=N+176,l=N+192,s=BigInt(zu),f=[];for(;C.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(C.memory.buffer),n=new Uint8Array(C.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(i,8,!0),C.ghostty_render_state_row_get(e.rowIt,4,i)!==0)continue;u=r.getUint16(i+4,!0),d=r.getUint16(i+6,!0)}if(r.setUint32(N,e.cells,!0),C.ghostty_render_state_row_get(e.rowIt,3,N)!==0)continue;let m=0,g="";for(;C.ghostty_render_state_row_cells_next(e.cells);){const p=m++;if(p<u||p>d)continue;if(C.ghostty_render_state_row_cells_get(e.cells,1,N)===0){const E=Number(r.getBigUint64(N,!0)>>s&3n);if(E===2||E===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const x=C.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;g+=x>0?Gu(n.subarray(l,l+Math.min(x,64))):" "}f.push(g.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}_.termText=(e,t)=>{const r=sr.get(e);if(!r||r.pending||r.closed||!C)return"";const n=N+112;if(t!==0&&C.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&C.ghostty_formatter_terminal_new&&C.ghostty_formatter_terminal_new(0,N,r.term)===0){let i=new DataView(C.memory.buffer),o=new Uint8Array(C.memory.buffer);const l=i.getUint32(N,!0);o[N]=1,C.ghostty_formatter_set(l,3,N),C.ghostty_formatter_set(l,2,N),C.ghostty_formatter_set(l,4,n);let s="";if(C.ghostty_formatter_format_alloc(l,0,N,N+4)===0){i=new DataView(C.memory.buffer),o=new Uint8Array(C.memory.buffer);const f=i.getUint32(N,!0),u=i.getUint32(N+4,!0);f&&u&&(s=Gu(o.subarray(f,f+u))),C.ghostty_free(0,f,u)}return C.ghostty_formatter_free(l),s}return ex(r,t!==0)},_.termMouse=(e,t,r,n,i,o,l,s,f,u)=>{const d=sr.get(e);if(!d||d.pending||d.closed||!C||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(C.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const m=new DataView(C.memory.buffer),g=new Uint8Array(C.memory.buffer);g[N]=d.mouseButtons!==0?1:0,C.ghostty_mouse_encoder_set(d.mouse,4,N);const p=N+264;g.fill(0,p,p+36),m.setUint32(p,36,!0),m.setUint32(p+4,l>0?l:1,!0),m.setUint32(p+8,s>0?s:1,!0),m.setUint32(p+12,f>0?f:1,!0),m.setUint32(p+16,u>0?u:1,!0),C.ghostty_mouse_encoder_set(d.mouse,3,p),C.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?C.ghostty_mouse_event_set_button(d.mouseEv,r):C.ghostty_mouse_event_clear_button(d.mouseEv),C.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const x=N+432;m.setFloat32(x,i<0?0:i,!0),m.setFloat32(x+4,o<0?0:o,!0),C.ghostty_mouse_event_set_position(d.mouseEv,x);const E=N+304;if(m.setUint32(N,0,!0),C.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,E,128,N)!==0)return new Uint8Array(0);const h=new DataView(C.memory.buffer).getUint32(N,!0);return h?new Uint8Array(C.memory.buffer).slice(E,E+h):new Uint8Array(0)},_.termClose=e=>{const t=sr.get(e);t&&(sr.delete(e),!(t.pending||t.closed||!C)&&(t.mouseEv&&C.ghostty_mouse_event_free(t.mouseEv),t.mouse&&C.ghostty_mouse_encoder_free(t.mouse),C.ghostty_render_state_row_cells_free(t.cells),C.ghostty_render_state_row_iterator_free(t.rowIt),C.ghostty_render_state_free(t.render),C.ghostty_terminal_free(t.term),sr.delete(e)))};const Fx=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Px=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,tx=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,qu=3;function Fs(e){if(e){Pe&&Pe.cancelPendingMipmap&&Pe.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const Rh=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Ie=null,Ps=null,Xu=null,dl=null;function cr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function rx(e){if(Ie)return Ie;if(typeof e!="function")return null;let t=null;try{t=e(lx())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<Rh.length;r++)if(typeof t[Rh[r]]!="function")return null;return Ie=t,Ie}function Ah(e,t){typeof t=="function"&&(ft||V||ne==="webgl2"||ne==="none"||pr&&pr.settled||(Xu=e,Ps=t,pr&&!pr.settled&&typeof pr.onCompanion=="function"&&pr.onCompanion(e===qu?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(_._registerWebGPUFactory=(e,t)=>{Ah(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&Ah(e.abi,e.factory)}function nx(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(Cs&&typeof URL=="function")try{const n=e?new URL(Cs,e):new URL(Cs),i=new URL("./host_webgpu.js",n);return n.search&&(i.search=n.search),i.href}catch{}return"./host_webgpu.js"}function Mh(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,i=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&i>=64&&o>=262144}function Wu(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Pt=Math.max(0,Pt-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Pt+t<=jh?(Pt+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!ft&&!V&&ne==="webgpu"?(Le(0,()=>Ta("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function ml(){if(dl){const t=dl;dl=null,t({cancelled:!0})}if(!pr)return;const e=pr;if(pr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,cr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const ax=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function df(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function ix(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&ax.test(r[n]))return!0}return!1}function kh(){if(pr||ft||V||!Xs())return pr;const e=df();if(!e)return null;const t=Number(_.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const i={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};i.promise=new Promise(u=>{n=u}),i.settle=u=>{if(i.settled){u&&u.device&&cr(u.device);return}if(i.settled=!0,i.onCompanion=null,i.timer&&(clearTimeout(i.timer),i.timer=0),i.script&&(i.script.onload=null,i.script.onerror=null,i.script=null),!u||!u.ok){if(i.device){const d=i.device;i.device=null,cr(d)}u&&u.device&&cr(u.device)}n(u)},i.promise.catch(()=>{}),pr=i;let o=null,l=null,s=!1;const f=()=>{if(s||i.settled||i.cancelled||V||!o||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{i.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(i.settled||i.cancelled||V)){if(!d||!d.ok){i.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}i.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{i.settled||i.cancelled||V||i.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(i.onCompanion=u=>{if(i.settled||i.cancelled||V)return;if(!u||!u.ok||typeof u.factory!="function"){i.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=rx(u.factory);if(!d){i.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},i.timer=setTimeout(()=>{i.timedOut=!0,i.timer=0,i.settle({ok:!1,reason:"wgpu-timeout"})},r),Ps)i.onCompanion(Xu===qu?{ok:!0,factory:Ps}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")i.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=nx();if(!u)i.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");i.script=d,d.async=!0,d.src=u,d.onload=()=>{i.settled||i.cancelled||V||(Ps?i.onCompanion(Xu===qu?{ok:!0,factory:Ps}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):i.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{i.settled||i.cancelled||V||i.settle({ok:!1,reason:"wgpu-module-load-error"})};const m=document.head||document.documentElement||document.body;!m||typeof m.appendChild!="function"?i.settle({ok:!1,reason:"wgpu-module-load-error"}):m.appendChild(d)}catch{i.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!i.settled&&!i.cancelled&&!V&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||V)return;if(!u)try{u=await e.requestAdapter({})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||V)return;if(!u){i.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=Pf();if((!d||d==="auto")&&ix(u)){i.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!Mh(u.limits)){i.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let m=null;try{m=await u.requestDevice()}catch{i.settle({ok:!1,reason:"wgpu-device-error"});return}if(i.settled||i.cancelled||V){cr(m);return}if(!m){i.settle({ok:!1,reason:"wgpu-no-device"});return}if(i.device=m,m.limits&&!Mh(m.limits)){i.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof m.addEventListener=="function"&&m.addEventListener("uncapturederror",p=>{const x=p&&p.error?String(p.error.message||p.error):"uncaptured WebGPU error";_.log("invar webgpu uncapturederror: "+x)});const g=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:m,surfFmt:g},f()}catch{i.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{i.settle({ok:!1,reason:"wgpu-probe-error"})}),i}function ox(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d");if(!i)return null;i.drawImage(e,0,0);const l=i.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let f=0;f<s.length;f+=4){const u=l[f+3];u===255?(s[f]=l[f],s[f+1]=l[f+1],s[f+2]=l[f+2],s[f+3]=255):u===0?(s[f]=0,s[f+1]=0,s[f+2]=0,s[f+3]=0):(s[f]=(l[f]*u+127)/255|0,s[f+1]=(l[f+1]*u+127)/255|0,s[f+2]=(l[f+2]*u+127)/255|0,s[f+3]=u)}return s}catch{return null}}function lx(){return{AD_MAX:it,AD_PEAK_W:sc,ATLAS:4096,BLUR_LAYERS:oc,FRAME_SNAP_ID_MAX:zm,FRAME_SNAP_ID_MIN:Om,GLASS_SLOTS:Hr,H:_,INST:F,LAYER_TEX:Ye,MB_BLUR_2D_PX:sm,MB_BLUR_2D_SG:p0,MB_BLUR_7X7_SG:h0,MB_WINS:rt,MB_X4_SG:Jl,STREAM_TEX:qr,VEIL_MAX:Mn,VEIL_SETTLE_SEC:fm,VEIL_TAU:cm,adAdvanceCurMask:mm,adCollectAndMatch:dm,adFillUniforms:x0,adFinalizeFrame:w0,adNextDt:v0,bandOut:ua,bareTextBox:oo,blur2dLooks:Tm,blurDownsamplePlan:vo,blurParams:Vl,boxHits:Ni,captureKeys:Fn,closeGlassParts:ym,computeDonorPlan:F0,cut:$,damageBounds:Io,damageHits:ss,damagePinnedSlots:Bi,destroyDeviceOnce:cr,donorEligTids:ls,fallbackToWebGL2:Ta,finishPresent:iu,frameBoxes:pc,frameIndex:Bo,freeVideoPicture:ws,gadBox:Dn,ggb:jl,glassIdleTick:fc,gmap:dt,grabLevels:S0,grabOf:Ui,grabSame:Sm,grad:d0,gshape:u0,guvc:Je,images:qe,inWin:Le,invalidateWgpuSurfaces:R0,isRedundantClearRect:C0,isSimpleRect:us,isWgpuActive:tt,layers:ht,liquidKindFor:ec,mbBands:Im,meshExactInt:Ja,mipCount:Xl,outsideCut:L0,plainBlurBits:tm,plainClip:zl,progLevelPx:r0,rememberCapture:cs,resetsGlassBinding:k0,rtH:tn,rtScale:Tn,rtW:en,shiftStretched:mc,shotAt:nt,slotGone:Ra,slotsForget:eo,slotsInvalidate:pm,slotsInvalidateLayer:es,streams:Bt,takeParts:wm,texSourceOf:zi,underSame:Lm,underTake:D0,veilAssign:g0,views:Ae,webglBackend:uc,webglGlassLightAngle:xm,webglRenderDirty:vm,webglRenderScrollShift:bm,wins:ae,withVideoPictures:Ap,writeRefFrameDataUrl:lu,get activeBackendKind(){return ne},set activeBackendKind(e){ne=e},get adCurDt(){return Ro},set adCurDt(e){Ro=e},get adCurMask(){return Lr},set adCurMask(e){Lr=e},get adFrameSerial(){return Sr},set adFrameSerial(e){Sr=e},get adMode(){return ir},set adMode(e){ir=e},get adSameAgain(){return Mo},set adSameAgain(e){Mo=e},get adSettling(){return ca},set adSettling(e){ca=e},get adSlots(){return Ue},set adSlots(e){Ue=e},get adStreamsSeen(){return Ao},set adStreamsSeen(e){Ao=e},get adToldSame(){return ko},set adToldSame(e){ko=e},get atlasPagesN(){return Zt},set atlasPagesN(e){Zt=e},get canvas(){return Z},set canvas(e){Z=e},get cb(){return be},set cb(e){be=e},get contextAnew(){return ul},set contextAnew(e){ul=e},get cssH(){return Tt},set cssH(e){Tt=e},get cssW(){return Xt},set cssW(e){Xt=e},get curH(){return Tr},set curH(e){Tr=e},get curScale(){return En},set curScale(e){En=e},get curW(){return Er},set curW(e){Er=e},get cutOn(){return Ne},set cutOn(e){Ne=e},get deviceGen(){return wt},set deviceGen(e){wt=e},get dirty(){return Mt},set dirty(e){Mt=e},get dirtyTold(){return Ut},set dirtyTold(e){Ut=e},get dirtyWhole(){return Ze},set dirtyWhole(e){Ze=e},get donorOfBuf(){return Qa},set donorOfBuf(e){Qa=e},get donorPlanReady(){return Oo},set donorPlanReady(e){Oo=e},get dpr(){return ue},set dpr(e){ue=e},get drewMissing(){return Vt},set drewMissing(e){Vt=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return Ln},set f32Gen(e){Ln=e},get fallbackLocked(){return ft},set fallbackLocked(e){ft=e},get fastRectOn(){return fs},set fastRectOn(e){fs=e},get firstFrameSubmitted(){return rd},set firstFrameSubmitted(e){rd=e},get gadN(){return Fo},set gadN(e){Fo=e},get glassDrawn(){return Ya},set glassDrawn(e){Ya=e},get glassLightAngle(){return Fr},set glassLightAngle(e){Fr=e},get glassSlotsClock(){return Eo},set glassSlotsClock(e){Eo=e},get gn(){return $l},set gn(e){$l=e},get gthrough(){return Ql},set gthrough(e){Ql=e},get lastB(){return Lo},set lastB(e){Lo=e},get lastG(){return Do},set lastG(e){Do=e},get lastKept(){return Dr},set lastKept(e){Dr=e},get lastN(){return Va},set lastN(e){Va=e},get lastR(){return So},set lastR(e){So=e},get missing(){return fn},set missing(e){fn=e},get refFrameName(){return bn},set refFrameName(e){bn=e},get renderBackend(){return Ke},set renderBackend(e){Ke=e},get rendering(){return fa},set rendering(e){fa=e},get shiftCh(){return No},set shiftCh(e){No=e},get shiftCw(){return Uo},set shiftCw(e){Uo=e},get shiftCx(){return Pi},set shiftCx(e){Pi=e},get shiftCy(){return Ci},set shiftCy(e){Ci=e},get shiftDxPx(){return ja},set shiftDxPx(e){ja=e},get shiftDyPx(){return $a},set shiftDyPx(e){$a=e},get shiftHas(){return or},set shiftHas(e){or=e},get stopped(){return V},set stopped(e){V=e},get streamShows(){return xa},set streamShows(e){xa=e},get stripsOn(){return xc},set stripsOn(e){xc=e},get underIdx(){return sn},set underIdx(e){sn=e},get underNowN(){return Ka},set underNowN(e){Ka=e},get underPicked(){return Di},set underPicked(e){Di=e},get underRows(){return At},set underRows(e){At=e},get underRowsN(){return Hl},set underRowsN(e){Hl=e},get veil(){return ee},set veil(e){ee=e},get videoPending(){return Wc},set videoPending(e){Wc=e},get wgpuFramePipelinesPending(){return zs},set wgpuFramePipelinesPending(e){zs=e},get wgpuLayerGen(){return nd},set wgpuLayerGen(e){nd=e},get wgpuPipelinesPending(){return Df},set wgpuPipelinesPending(e){Df=e},get wgpuState(){return Pe},set wgpuState(e){Pe=e},get wgpuWin(){return ze},set wgpuWin(e){ze=e},get winActive(){return te},set winActive(e){te=e}}}function sx(e){Ie&&Ie.destroyWgpuWin(e)}function mf(){Ie?Ie.destroyWgpuDevice():(Df=0,zs=0)}function Sh(e,t,r){return Ie?Ie.wgpuUploadRgbaTexture(e,t,r):null}function cx(e){return Ie?Ie.wgpuUploadBitmapTexture(e):null}function Dh(e,t=null){return Ie?Ie.wgpuUploadStream(e,t):!1}function fx(e,t,r){return Ie?Ie.wgpuPutGlyph(e,t,r):!1}function ux(e,t,r,n,i){return Ie?Ie.wgpuAtlasPut(e,t,r,n,i):!1}function dx(e){return Ie?Ie.wgpuAtlasResizePages(e):!1}function mx(e,t,r,n,i,o){return Ie?Ie.wgpuLayerRender(e,t,r,n,i,o):0}function Lh(e){return Ie?Ie.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function px(e){return Ie?Ie.wgpuSetupPopupWindow(e):!1}function Ku(e,t){const n=(t||De||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const i of[...e.attributes])i&&i.name&&i.name!=="style"&&i.name!=="id"&&i.name!=="class"&&n.setAttribute(i.name,i.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function hx(){if(Rn&&(cancelAnimationFrame(Rn),Rn=0),Zn=!1,xo(),Il(),Ha){try{cancelAnimationFrame(Ha)}catch{}Ha=0}for(let e=1;e<rt;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,Js(t.prewarmTimer,t.prewarmIsIdle),Zs(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Fh(e,t,r=!1,n=te){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(Jr&&Jr.size>0){const i=[...Jr.entries()];Jr.clear();const o=[];for(const[l,s]of i){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&be&&typeof be.pointer=="function"){const l=n>0?ae[n]:null,s=()=>{if(!(V||!be||typeof be.pointer!="function"))for(let f=0;f<o.length&&!(V||!be||typeof be.pointer!="function"||n>0&&(ae[n]!==l||!l||l.closed||l.closing));f++){const[u,d]=o[f];try{be.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{V||n>0&&(ae[n]!==l||!l||l.closed||l.closing)||Le(n,s)}):s()}}}function _x(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;ga(e);const i=e.createTexture();return i?(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||ys(e)?(e.deleteTexture(i),null):i):null}function Ta(e,t,r=!1){if(ft||V)return!1;const n=ne==="webgpu",i=!!(r||po);ft=!0,wt++,ml(),vc(!0,i),hx(),mf();const o=Z;if(t&&o){if(Fh(o,De,i,0),tr){try{tr.abort()}catch{}tr=null}if(rr){try{rr.disconnect()}catch{}rr=null}Z=Ku(o,De),ae[0]&&(ae[0].canvas=Z)}Sl=!1,Sf=!1,Ke=uc,n&&(Zt=1,Lt=[[0,0]]);try{Ga()}catch(l){return a=null,ne="none",Se=e+"+webgl2-failed",Pa("none",Se),_.stop(),Ca("invar:fatal",{backend:"none",reason:Se,error:l}),!1}if(ne="webgl2",Se=e,Pa("webgl2",e),t&&typeof Fa=="function"&&Fa(Z),n){Co(),ht.clear();for(const s of Oi.values())s.prog=null;ds=null,Go=null,qo=null,Xo=null,Wo=null,Ko=null,ot=null,kt=-1,gn();for(const s of Bt.values())s.tex=null,s.wgpuTex=null,s.wgpuView=null,Zo(s);const l=jc(a);for(const[s,f]of qe)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const u=_x(a,f.w,f.h,f.cpuPixels);if(u){f.cpuPixelsOwned&&(Pt=Math.max(0,Pt-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:Xl(f.w,f.h),lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(Pt=Math.max(0,Pt-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Ei.delete(Xe+":"+s),f.pdf?hu(s,f):$c(s,f.bytes||f.blob,f.maxPx)}for(let s=1;s<rt;s++){const f=ae[s];if(!f||f.closed||f.closing)continue;let u=!1;if(Le(s,()=>{try{if(Fh(Z,De,i,s),tr){try{tr.abort()}catch{}tr=null}if(rr){try{rr.disconnect()}catch{}rr=null}Z=Ku(Z,De),f.canvas=Z,Ga(),Co(),kt=-1,f.texs.clear(),ju(),typeof Fa=="function"&&Fa(Z),u=!0}catch(d){_.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),!u){Ra(f,!0);try{f.win.close()}catch{}}}ul=!0,xe&&(i?queueMicrotask(()=>{!V&&xe&&xe(Gf,1,0)}):xe(Gf,0,0))}else for(const l of Bt.values())l.shown&&!l.tex&&Zo(l);return Ca("invar:backend",{backend:"webgl2",fallbackReason:e,gen:wt}),Ze=!0,mt=!1,_.requestFrame(),!0}function Hu(e,t){a=null,ne="none",Se=e,Pa("none",Se),_.stop(),Ca("invar:fatal",{backend:"none",reason:Se,error:t})}let pl=null;function Ph({warmPipelines:e=!1}={}){if(V)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(pl)return e?pl.then(async n=>V?{backend:"none",fallbackReason:"stopped"}:ne==="webgpu"&&Pe&&Pe.backend?(await Pe.backend.warmCorePipelines({requireKind0:!0}),V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}):n):pl;if(ne!=="pending")return e&&ne==="webgpu"&&Pe&&Pe.backend?Pe.backend.warmCorePipelines({requireKind0:!0}).then(()=>V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}):Promise.resolve({backend:ne,fallbackReason:Se});const t=(async()=>{const n=++wt,i=qs();if(i==="webgpu"&&!ft){const A=Cf();A&&(ft=!0,Se=A)}if(i!=="webgpu"||ft){if(ml(),ne==="pending"){try{Ga()}catch(A){const w=Se?Se+"+webgl2-failed":"webgl2-failed";throw Hu(w,A),A}Pa("webgl2",Se),Se&&Ca("invar:backend",{backend:"webgl2",fallbackReason:Se,gen:wt})}return V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}}if(!df()){if(!Ta("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}const l=pr||kh(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(V)return s&&s.device&&cr(s.device),{backend:"none",fallbackReason:"stopped"};if(ft||wt!==n)return s&&s.device&&cr(s.device),{backend:ne,fallbackReason:Se};if(!s||!s.ok||!Ie){if(s&&s.device&&cr(s.device),!Ta(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}const{device:f,surfFmt:u}=s;let d=null;try{d=Z.getContext("webgpu")}catch{d=null}if(!d){if(cr(f),!Ta("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}Sl=!0;let m=null,g=null;const p=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let x=!1;const E=f.lost&&typeof f.lost.then=="function"?f.lost.then(A=>({lost:!0,info:A})):new Promise(()=>{});try{p&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),x=!0),d.configure({device:f,format:u,alphaMode:"premultiplied",usage:tx}),Sf=!0;const A=f.createCommandEncoder();if(f.queue.submit([A.finish()]),x){x=!1;let w=null;const b=new Promise(S=>{w=S,dl=S}),T=Number(_.env("INVAR_WEBGPU_TIMEOUT_MS")),R=Number.isFinite(T)&&T>0?T:3e3;let M=0;const k=new Promise(S=>{M=setTimeout(()=>{M=0,S({timedOut:!0})},R)}),L=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);L.catch(()=>{});try{const S=await Promise.race([L.then(P=>({errs:P})),E,b,k]);if(!(S&&S.cancelled)){if(S&&S.timedOut)m="wgpu-init-scope-timeout";else if(S&&S.lost)g="wgpu-lost-before-frame:"+(S.info&&S.info.reason||"unknown");else if(S&&S.errs){const P=S.errs.find(Boolean);P&&(m="wgpu-init-scope-error:"+(P.message||String(P)))}}}finally{M&&(clearTimeout(M),M=0),dl===w&&(dl=null)}}}catch{x&&(x=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),m="wgpu-configure-error"}if(V)return cr(f),{backend:"none",fallbackReason:"stopped"};if(ft||wt!==n)return cr(f),{backend:ne,fallbackReason:Se};if(m||g){if(cr(f),!Ta(m||g,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}const h=n;let v=null;try{Mf=Math.min(256,(f.limits&&f.limits.maxTextureArrayLayers)|0||256),v=Ie.createWebGPUBackend(s)}catch{if(cr(f),!Ta("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ne,fallbackReason:Se}}Pe=v.state,l&&l.device===f&&(l.device=null),ze={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=ze),Ke=v,f.lost&&typeof f.lost.then=="function"&&f.lost.then(A=>{V||f.__invarDestroyed||A&&A.reason==="destroyed"||wt!==h||ne!=="webgpu"||Le(0,()=>Ta("wgpu-device-lost:"+(A&&A.reason||"unknown"),!0))}).catch(()=>{}),Pa("webgpu",null),Ca("invar:backend",{backend:"webgpu",fallbackReason:null,gen:wt});for(const A of Bt.values())A.shown&&!A.wgpuTex&&Zo(A);return e?await v.warmCorePipelines({requireKind0:!0}):v.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),V?{backend:"none",fallbackReason:"stopped"}:{backend:ne,fallbackReason:Se}})();pl=t;const r=()=>{pl===t&&(pl=null)};return t.then(r,r),t}_.run=(e,t,r,n,i,o)=>{document.title=e,Z=document.getElementById("c"),je=document.getElementById("ime"),je&&je.style&&(je.style.whiteSpace="pre",je.style.overflowWrap="normal",je.style.pointerEvents="none",je.style.tabSize="8"),fr=ih(document,je),$o("graphics");let s=qs()==="webgpu"&&!ft,f=null;if(s){const d=Cf();d?(ft=!0,Se=d,s=!1,f=d):df()||(ft=!0,Se="wgpu-unsupported",s=!1,f="wgpu-unsupported")}let u=null;if(!s){ml();try{Ga()}catch(d){Hu(f?f+"+webgl2-failed":"webgl2-failed",d);return}Pa(Ke.kind,Se),Se&&Ca("invar:backend",{backend:"webgl2",fallbackReason:Se,gen:wt});for(const d of Bt.values())d.shown&&!d.tex&&Zo(d)}sh(),Tx(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:Of,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:tr,rebindCanvasEl:Fa,activePointers:Jr},window.addEventListener("pagehide",()=>{for(let d=1;d<rt;d++){const m=ae[d];if(m&&!m.closed){Ra(m,!1);try{m.win.close()}catch{}}}}),yf=0,be={frame:t,pointer:r,wheel:n,key:(d,m)=>{yf=m,i(d,m)},text:o},window.__mb=be,qf(),$o("firstFrame"),s?(u=Ph({warmPipelines:!1}).catch(d=>(_.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([Up,u]).then(()=>{V||ne==="none"||ne==="pending"||(bi=!0,_.requestFrame())})):Up.then(()=>{V||ne==="none"||(bi=!0,_.requestFrame())})};const gx=17,Ch=new Map;function xx(e){Object.assign(e,{canvas:Z,gl:a,vs:yn,vsAd:Vr,prog:Af,progs:vt,progFlat:Da,ufVp:yl,progRect:Kn,urVp:El,urScale:Tl,urTop:Rl,urBlur:Al,progGen:bt,progNow:et,postProgs:Hn,adProg:kn,adPeakProg:Sn,vao:Vn,quadBuf:Bs,instTex:Yr,instTexRows:lo,blCompTex:so,glBound:Ml,maxTex2d:aa,atlasTex:Jt,standTex:we,ta:je,pw:fr,U:Bf,ADU:kr,ADPU:ia,extParallel:co,pvs:fo,progsAll:uo,glGen:wr,prewarmQueued:_i,prewarmTimer:Yn,prewarmIsIdle:La,prewarmInFlight:ye,prewarmPlan:Te,prewarmPolls:Ft,prewarmNeedIdle:jn,prewarmTarget:yr,shaderWaitRaf:mr,shaderWaitStart:qt,shaderWaitReadyCount:gi,shaderWaitHidden:$n,shaderDeferred:er,presentedOnce:xi,lastPresentAt:Is,startNeededGen:Zr,startNeededScale:Ua,startNeededPending:yt,pendingFences:Na,pendingProgs:Et,pendingFlat:jr,pendingRect:$r,pendingPostProgs:Qr,pendingAd:ur,pendingAdPeak:dr,cssW:Xt,cssH:Tt,dpr:ue,curW:Er,curH:Tr,curScale:En,rectLeft:Dl,rectTop:Ll,rectValid:Qn,sizeDirty:mo,sizeObserver:rr,lv:ie,lvW:ra,lvH:na,bdTex:$e,lensLv:at,lensW:nn,lensH:an,lensOx:ki,lensOy:Si,lensVpW:qa,lensVpH:Xa,lensPh:Wa,blTex:Ar,blFb:ar,blW:Wl,blH:Kl,blPy:Re,blPyW:on,blPyH:ln,blPyCache:Mr,glassSlots:ut,glassSlotsClock:Eo,glassFrameSeq:Yl,adTex:oa,adFb:la,adPeakTex:sa,adPeakFb:Li,adCur:Fi,adSlots:Ue,veil:ee,adLastTime:To,adFrameSerial:Sr,adSettling:ca,adRaf:Ha,adStreamsSeen:Ao,adSameAgain:Mo,lastN:Va,lastR:So,lastG:Do,lastB:Lo,lastKept:Dr,f32:c,cv:Ee,cv2:Ve,cvOk:mt,ufVpW:ns,ufVpH:as,target:We,dirty:Mt,dirtyWhole:Ze,dirtyTold:Ut,shiftHas:or,shiftCx:Pi,shiftCy:Ci,shiftCw:Uo,shiftCh:No,shiftDxPx:ja,shiftDyPx:$a,missing:fn,drewMissing:Vt,cutOn:Ne,glassLightAngle:Fr,uploadedFor:kt,imeActive:Ji,composing:In,compHasData:ya,imeX:ll,imeY:lf,imeH:sf,imePendingPos:On,taHad:oi,imeKind:Ss,viewLayer:Ki,under:_a,coverBoxes:hn,takePresses:Ls,doc:De,hostWin:vi,glassIdle:Po,wgpuWin:ze,canvasAbort:tr,rebindCanvasEl:Fa,activePointers:Jr})}function vx(e){({canvas:Z,gl:a,vs:yn,vsAd:Vr,prog:Af,progs:vt,progFlat:Da,ufVp:yl,progRect:Kn,urVp:El,urScale:Tl,urTop:Rl,urBlur:Al,progGen:bt,progNow:et,postProgs:Hn,adProg:kn,adPeakProg:Sn,vao:Vn,quadBuf:Bs,instTex:Yr,instTexRows:lo,blCompTex:so,glBound:Ml,maxTex2d:aa,atlasTex:Jt,standTex:we,ta:je,pw:fr,U:Bf,ADU:kr,ADPU:ia,extParallel:co,pvs:fo,progsAll:uo,glGen:wr,prewarmQueued:_i,prewarmTimer:Yn,prewarmIsIdle:La,prewarmInFlight:ye,prewarmPlan:Te,prewarmPolls:Ft,prewarmNeedIdle:jn,prewarmTarget:yr,shaderWaitRaf:mr,shaderWaitStart:qt,shaderWaitReadyCount:gi,shaderWaitHidden:$n,shaderDeferred:er,presentedOnce:xi,lastPresentAt:Is,startNeededGen:Zr,startNeededScale:Ua,startNeededPending:yt,pendingFences:Na,pendingProgs:Et,pendingFlat:jr,pendingRect:$r,pendingPostProgs:Qr,pendingAd:ur,pendingAdPeak:dr,cssW:Xt,cssH:Tt,dpr:ue,curW:Er,curH:Tr,curScale:En,rectLeft:Dl,rectTop:Ll,rectValid:Qn,sizeDirty:mo,sizeObserver:rr,lv:ie,lvW:ra,lvH:na,bdTex:$e,lensLv:at,lensW:nn,lensH:an,lensOx:ki,lensOy:Si,lensVpW:qa,lensVpH:Xa,lensPh:Wa,blTex:Ar,blFb:ar,blW:Wl,blH:Kl,blPy:Re,blPyW:on,blPyH:ln,blPyCache:Mr,glassSlots:ut,glassSlotsClock:Eo,glassFrameSeq:Yl,adTex:oa,adFb:la,adPeakTex:sa,adPeakFb:Li,adCur:Fi,adSlots:Ue,veil:ee,adLastTime:To,adFrameSerial:Sr,adSettling:ca,adRaf:Ha,adStreamsSeen:Ao,adSameAgain:Mo,lastN:Va,lastR:So,lastG:Do,lastB:Lo,lastKept:Dr,f32:c,cv:Ee,cv2:Ve,cvOk:mt,ufVpW:ns,ufVpH:as,target:We,dirty:Mt,dirtyWhole:Ze,dirtyTold:Ut,shiftHas:or,shiftCx:Pi,shiftCy:Ci,shiftCw:Uo,shiftCh:No,shiftDxPx:ja,shiftDyPx:$a,missing:fn,drewMissing:Vt,cutOn:Ne,glassLightAngle:Fr,uploadedFor:kt,imeActive:Ji,composing:In,compHasData:ya,imeX:ll,imeY:lf,imeH:sf,imePendingPos:On,taHad:oi,imeKind:Ss,viewLayer:Ki,under:_a,coverBoxes:hn,takePresses:Ls,doc:De,hostWin:vi,glassIdle:Po,wgpuWin:ze,canvasAbort:tr,rebindCanvasEl:Fa,activePointers:Jr}=e)}function Vu(e){if(e===te)return!0;const t=ae[e],r=ae[te];return!t||!r||e!==0&&t.closed?!1:(xx(r),vx(t),te=e,!0)}function Le(e,t){if(e===te)return t();const r=te;if(Vu(e))try{return t()}finally{Vu(r)}}const Xr=()=>te===0||!ae[0]?a:ae[0].gl,ci=e=>{const t=e>0&&e<rt?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},Uh=()=>nt<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function Nh(e,t,r,n,i){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),i===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,i);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),s}function Yu(){const e=a.createTexture();return e?(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),e):null}function bx(e,t,r){if(!e||!a)return null;let n=e.texs.get(t);if(t>qr&&t<=Ye){if(!r.shown)return null;const d=r.shownGen||0;if(n&&n.gen===d)return n.tex;if(a.isContextLost&&a.isContextLost())return null;if(a.activeTexture(a.TEXTURE1),!n){const m=Yu();if(!m)return null;n={tex:m,gen:-1},e.texs.set(t,n)}return a.bindTexture(a.TEXTURE_2D,n.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r.shown),n.gen=d,n.tex}if(n)return n.tex||null;if(a.isContextLost&&a.isContextLost())return null;const i=Nh(ae[0].gl,r.tex,r.w,r.h);if(!i)return null;const o=jc(a);let l=r.w,s=r.h,f=i;if(l>o||s>o){const d=o/Math.max(l,s);l=Math.max(1,Math.min(o,Math.round(r.w*d))),s=Math.max(1,Math.min(o,Math.round(r.h*d)));const m=a,g=r.tex,p={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1};e.texs.set(t,p);const x=()=>!e.closed&&e.texs.get(t)===p&&zi(t)===r&&r.tex===g;return mu(i,r.w,r.h,l,s,x).then(E=>{if(!E||!x()){e.texs.get(t)===p&&e.texs.delete(t);return}const h=e.gl||m;if(!h||h.isContextLost&&h.isContextLost()){e.texs.get(t)===p&&e.texs.delete(t);return}try{h.activeTexture(h.TEXTURE1),ga(h);const v=h.createTexture();if(!v){e.texs.get(t)===p&&e.texs.delete(t);return}if(h.bindTexture(h.TEXTURE_2D,v),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.pixelStorei(h.UNPACK_ALIGNMENT,4),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,l,s,0,h.RGBA,h.UNSIGNED_BYTE,E),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE),h.generateMipmap(h.TEXTURE_2D),ys(h)||h.isContextLost&&h.isContextLost()){h.deleteTexture(v),e.texs.get(t)===p&&e.texs.delete(t);return}if(p.tex=v,p.pending=!1,e.cvOk=!1,e.glassSlots){const A=Math.fround(t);for(let w=0;w<Hr;w++)Zl(e.glassSlots[w],A)&&(e.glassSlots[w].valid=!1,e.glassSlots[w].refs=null)}_.requestFrame()}catch{e.texs.get(t)===p&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===p&&e.texs.delete(t)}),null}a.activeTexture(a.TEXTURE1),ga(a);const u=Yu();return u?(a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,l,s,0,a.RGBA,a.UNSIGNED_BYTE,f),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D),ys(a)||a.isContextLost&&a.isContextLost()?(a.deleteTexture(u),null):(e.texs.set(t,{tex:u,gen:0}),u)):null}function eo(e){if(Jn)for(let t=1;t<rt;t++){const r=ae[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===te?a:r.gl).deleteTexture(n.tex)}catch{}}}function ju(){if(!(!ae[0]||!ae[0].atlasTex||!Jt))for(let e=0;e<Lt.length&&e<Zt;e++){const[t,r]=Lt[e];if(!t||!r)continue;const n=Nh(ae[0].gl,ae[0].atlasTex,t,r,e);n&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,Jt),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,a.RGBA,a.UNSIGNED_BYTE,n))}}function Ra(e,t){if(e.closed)return;te===e.wid&&Vu(0),e.closed=!0;for(const[n,i]of Qo)i.owner===e.wid&&Qo.delete(n);Jn--;try{const n=e.win.innerWidth,i=e.win.innerHeight;e.role&&n>0&&i>0&&Ch.set(e.role,{w:n,h:i,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,e.wgpuWin&&(sx(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const i of[e.atlasTex,e.standTex])i&&r.deleteTexture(i);for(const i of e.lv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.lensLv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blPy||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blTex||[])i&&r.deleteTexture(i);for(const i of e.blFb||[])i&&r.deleteFramebuffer(i);for(const i of e.glassSlots||[])i.bt&&(r.deleteFramebuffer(i.bfb),r.deleteTexture(i.bt));for(const i of e.adFb||[])i&&r.deleteFramebuffer(i);for(const i of e.adTex||[])i&&r.deleteTexture(i);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const i of e.progs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.postProgs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.pendingProgs||[])Rr(i,r);for(const i of e.pendingPostProgs||[])Rr(i,r);Ol(e.pendingFences,r);for(const i of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Rr(i,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Rr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const i of e.veil.fb)i&&r.deleteFramebuffer(i);for(const i of e.veil.tex)i&&r.deleteTexture(i)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const i of e.vsAd.values())r.deleteShader(i);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}Js(e.prewarmTimer,e.prewarmIsIdle),Zs(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(wn).fill(null),postProgs:new Array(Kr+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Kr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(wn).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Rf(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:_0(),veil:cc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(F),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of Ae.values())n.wid===e.wid&&(n.kind===1&&ws(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(!t){ae[e.wid]===e&&(ae[e.wid]=null),_.tellState&&_.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),xe&&xe(gx,e.wid,-1),_.tellState&&_.tellState(),_.requestFrame()})}function wx(){for(let e=1;e<rt;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Ra(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(()=>Bh(t))}}}function Bh(e){if(e.pending=!1,e.raf=0,!(V||e.closed||e.closing)){if(e.win.closed){Ra(e,!0);return}!bi||!be||window.__done!==void 0||Le(e.wid,()=>{qf(),po=!0,Zp();const t=performance.now();e.wake.at=-1,Ia=t;try{be.frame(Xt,Math.max(1,Tt),ue,t)}finally{Ia=-1,po=!1}})}}function yx(e){if(!Uh()||!ae[0]||!be||ne==="pending"||ne==="none")return 0;let t=1;for(;t<rt&&ae[t];)t++;if(t>=rt)return 0;let r={};if(e.startsWith("{"))try{const L=JSON.parse(e);L&&typeof L=="object"&&(r=L)}catch{}const n=L=>typeof L=="number"&&L>0&&Number.isFinite(L)?Math.round(L):0,i=typeof r.role=="string"?r.role:"",o=i?Ch.get(i):null,l=o?o.w:n(r.w)||Math.round(Xt||900),s=o?o.h:n(r.h)||Math.round(Tt||700),f=n(r.minW),u=n(r.minH);let d=o?o.left:null,m=o?o.top:null;for(let L=1;L<rt;L++){const S=ci(L);if(!(!S||!i||S.role!==i))try{d=S.win.screenX+28,m=S.win.screenY+28}catch{}}const g=d===null||m===null?"":`,left=${Math.round(d)},top=${Math.round(m)}`;let p=null;try{p=window.open("about:blank","",`popup=yes,width=${l},height=${s}${g}`)}catch{p=null}if(!p)return 0;let x=null;try{x=p.document}catch{x=null}if(!x||!x.body){try{p.close()}catch{}return 0}const E=ae[0],h=document;let v="";try{v=window.getComputedStyle(h.body).backgroundColor||""}catch{v=""}x.title=String(r.title||h.title||"");const A=x.createElement("style");A.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${v||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(x.head||x.documentElement).appendChild(A);const w=x.createElement("canvas"),b=x.createElement("textarea"),T=te===0?je:E.ta;for(const L of T&&T.attributes?[...T.attributes]:[])L.name!=="id"&&L.name!=="style"&&b.setAttribute(L.name,L.value);x.body.appendChild(w),x.body.appendChild(b);const R=ih(x,b),M={wid:t,win:p,role:i,minW:f,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},texs:new Map,canvas:w,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(wn).fill(null),postProgs:new Array(Kr+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Kr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(wn).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:b,pw:R,U:{},cssW:0,cssH:0,dpr:p.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Rf(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:_0(),veil:cc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(F*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:x,hostWin:p,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map};ae[t]=M,Jn++;let k=!1;if(Le(t,()=>{try{if(ne==="webgpu"){if(!px(M))throw new Error("WebGPU popup context setup failed")}else Ga(),ju();sh(p,t),Ex(M),k=!0}catch(L){_.log("window "+t+": "+L)}}),!k){Ra(M,!1);try{p.close()}catch{}return 0}return _.tellState&&_.tellState(),_.requestFrame(),t}function Ex(e){const t=e.win,r=e.wid,n=l=>{_l=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{_l=0});const i=()=>{_.tellState&&_.tellState()};t.addEventListener("focus",i),t.addEventListener("blur",i);try{e.doc.addEventListener("visibilitychange",i)}catch{}t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(pf=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",kp),t.addEventListener("message",Sp);const o=()=>{e.closed||Ra(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const hl=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};_.windowsNow=()=>{let e=hl(document);for(let t=1;t<rt;t++){const r=ci(t);r&&(e|=hl(r.doc))}return e},_.windowsSaid=()=>{let e=String(hl(document));for(let t=1;t<rt;t++){const r=ci(t);r&&(e+=","+t+":"+hl(r.doc))}return e},_.windows=(e,t,r)=>{if(e===0)return Uh()?1:0;if(e===1)return yx(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=ci(t);if(!n)return 0;if(n.win.closed)return Ra(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=ci(t);return n?(n.closing=!0,queueMicrotask(()=>{Ra(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return te;if(e===5){const n=t<0?te:t,i=String(r||"");if(n===0)return document.title=i,1;const o=ci(n);if(!o)return 0;try{o.doc.title=i}catch{return 0}return 1}if(e===8){if(t===0)return 8|hl(document);const n=ci(t);return n?8|hl(n.doc):0}return 0};let _l=0,pf=null,$u=0;const Qu=new Map;_.modsHeld=()=>_l,_.nonModKeysHeld=()=>{let e=0;for(const t of Qu.values())e+=t.size;return e},_.nonModKeyDownSeq=()=>$u;let gl=null,Ih="0,0,0,0",Oh=!1;function hf(){if(!gl&&document.body&&document.body.appendChild){gl=document.createElement("div");const s=gl.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(gl)}if(!gl||!window.getComputedStyle)return;const e=window.getComputedStyle(gl),t=s=>{const f=parseFloat(s);return f>0?f:0},r=t(e.paddingTop),n=t(e.paddingRight),i=t(e.paddingLeft),o=_f()>0?0:t(e.paddingBottom),l=[r,o,i,n].join(",");l!==Ih&&(Ih=l,_.post("system",JSON.stringify({bars:{top:r,bottom:o,left:i,right:n}})))}_.barsNow=hf;const zh=()=>location.pathname+location.search+location.hash;_.historyLocation=zh,_.historyPush=e=>{history.pushState(null,"",e)},_.historyReplace=e=>{history.replaceState(null,"",e)},_.historyBack=()=>{history.back()},_.setPageTitle=e=>{document.title=e},_.loadedTitle=()=>Vh,_.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function Tx(){const e=n=>{_l=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{_l=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&(pf=n,n.preventDefault())},{capture:!0});const r=()=>{hf()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{_.post("history",JSON.stringify({location:zh()}))}),Oh=!0,hf()}_.renderInit=(e,t,r)=>{wt++,ml(),mf(),fa=!0,Z=document.getElementById("c"),Sl&&Z&&(Z=Ku(Z,De),ae[0]&&(ae[0].canvas=Z)),Sl=!1,Sf=!1,Xt=e,Tt=t,ue=r,Z.width=Math.round(e*r),Z.height=Math.round(t*r),Z.style.width=e+"px",Z.style.height=t+"px",ft=!0,Ke=uc;try{Ga()}catch(n){throw Hu("webgl2-failed",n),n}Pa(Ke.kind,null)},_.renderInitAsync=async(e,t,r)=>(fa=!0,Z=document.getElementById("c"),Xt=e,Tt=t,ue=r,Z.width=Math.round(e*r),Z.height=Math.round(t*r),Z.style.width=e+"px",Z.style.height=t+"px",ne==="webgpu"&&ze&&(ze.cvOk=!1,ze.swapOk=!1,Dr=!1),Ph({warmPipelines:!0})),_.renderPixels=()=>Ke.readCanvasRgba(),_.renderPixelsAsync=async()=>Ke.kind==="webgpu"&&typeof Ke.readCanvasRgbaAsync=="function"?Ke.readCanvasRgbaAsync():Ke.readCanvasRgba(),_.renderInfo=()=>Ke.info(),_.renderGrabOf=(e,t,r,n)=>{const i=n*F,o=c;c=new Float32Array(i+F),c.set(e.subarray(0,i));try{const l=Ui(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=o}};let fi=!1;_.keyCatch=e=>{fi=!!e};function _f(){if(te!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Tt-e.height-e.offsetTop;return t>=1?t:0}_.imeInset=_f;const Gh=1<<30,Rx=32<<20,Ax=16*1024*1024,zn=new Map;let Mx=1,Ju=null;const ui=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function kx(e){if(e.type==="image/png")return e.size<=Gh?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Rx)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>Ax)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(i=>r.toBlob(i,"image/png"));return n?n.size<=Gh?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}_.clipRead=()=>{const e=Mx++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};zn.set(e,t);const r=Ju;return Ju=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const i of r.files)i.size>1024*1024*1024||t.files.push([i.name||(i.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await i.arrayBuffer())])}else if(n&&n.read)for(const i of await n.read()){i.types.includes("text/plain")&&(t.text=await(await i.getType("text/plain")).text());const o=i.types.find(l=>l.startsWith("image/"));if(o)try{const[l,s]=await kx(await i.getType(o));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Fe(l_,e,1),_.requestFrame()})(),e},_.clipState=e=>zn.has(e)?zn.get(e).state:-1,_.clipPicture=e=>(zn.get(e)||{}).picture||0,_.clipText=e=>(zn.get(e)||{}).text||"",_.clipPng=e=>(zn.get(e)||{}).png||new Uint8Array(0),_.clipFiles=e=>(zn.get(e)||{}).files?.length||0,_.clipFileName=(e,t)=>(zn.get(e)||{}).files?.[t]?.[0]||"",_.clipFile=(e,t)=>(zn.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),_.clipEnd=e=>{zn.delete(e)},_.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let di=null,Zu=!1;_.keepAwake=e=>{Zu=!!e,e&&!di&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Zu){t.release();return}di=t,t.addEventListener("release",()=>{di===t&&(di=null)})}).catch(()=>{}):!e&&di&&(di.release().catch(()=>{}),di=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Zu&&!di&&_.keepAwake(!0)}),_.haptic=()=>{},globalThis.__mbhost=_,Xs()&&df()&&kh()})();
