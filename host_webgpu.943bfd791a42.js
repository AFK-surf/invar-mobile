(()=>{"use strict";function Er(l){const{AD_MAX:jt,AD_PEAK_W:Ul,ATLAS:ot,BLUR_LAYERS:Wr,FRAME_SNAP_ID_MAX:Ha,FRAME_SNAP_ID_MIN:Ya,GLASS_SLOTS:Dl,H:be,INST:D,LAYER_TEX:qt,MB_BLUR_2D_PX:ja,MB_BLUR_2D_SG:$a,MB_BLUR_7X7_SG:Xa,MB_WINS:Ja,MB_X4_SG:cl,STREAM_TEX:ai,VEIL_MAX:Pi,VEIL_SETTLE_SEC:Qa,VEIL_TAU:Za,adAdvanceCurMask:es,adCollectAndMatch:ts,adFillUniforms:Al,adFinalizeFrame:Ir,adNextDt:Fl,bandOut:$t,bareTextBox:is,blur2dLooks:ls,blurDownsamplePlan:Gl,blurParams:Ti,boxHits:Br,captureKeys:Nr,closeGlassParts:rs,computeDonorPlan:Ol,cut:Je,damageBounds:Mi,damageHits:Wi,damagePinnedSlots:Ii,destroyDeviceOnce:as,donorEligTids:Vr,fallbackToWebGL2:bi,finishPresent:ql,frameBoxes:Kr,frameIndex:Hr,freeVideoPicture:ss,gadBox:ns,ggb:Xt,glassIdleTick:os,gmap:Ye,grabLevels:Yr,grabOf:cs,grabSame:us,grad:jr,gshape:$r,guvc:Ee,images:fs,inWin:si,invalidateWgpuSurfaces:Bi,isSimpleRect:yo,isWgpuActive:ps,layers:Ri,liquidKindFor:El,mbBands:Ji,meshExactInt:zi,mipCount:Xr,outsideCut:ds,plainBlurBits:ms,progLevelPx:vs,rememberCapture:Wl,resetsGlassBinding:Il,rtH:Jr,rtScale:Ui,rtW:Qr,shiftStretched:Zr,shotAt:ea,slotGone:_s,slotsForget:ta,slotsInvalidate:Qi,slotsInvalidateLayer:ia,streams:xs,takeParts:gs,texSourceOf:hi,underSame:bs,underTake:hs,veilAssign:la,views:Bl,webglBackend:ys,webglGlassLightAngle:ws,webglRenderDirty:Ss,webglRenderScrollShift:ks,wins:Jt,withVideoPictures:Cs,writeRefFrameDataUrl:Ls}=l,Dt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,kt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,dt=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,ul=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,vt=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Ps=32,Ts=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,tt=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,At=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Di=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,Ms=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,Rs=typeof GPUMapMode<"u"?GPUMapMode.READ:1,Zi=1024,Nl=256,zs=65536,Us=8,Ds=1024*1024,ra=16384,As=256,aa=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,Fs=n=>{if(!ArrayBuffer.isView(n))return"";if(aa)return aa.call(n)||"";const b=Object.prototype.toString.call(n);return b.startsWith("[object ")?b.slice(8,-1):""},Ni=()=>be.env("INVAR_WEB_GPU_DRIVEN")!=="0";function Vi(n){n&&(n.instShadowValid=!1,n.instShadowN=-1,n.instShadowWin=null,n.instShadowF32Ref=null,n.instShadowF32Gen=-1)}function Ki(n){n&&(n.uboShadowValid=!1,n.uboShadowLen=0,n.uboShadowWin=null)}function Hi(n){n&&(n.cullUboShadowValid=!1,n.cullUboShadowLen=0,n.cullUboShadowWin=null)}const Gs=[0,1,2,3,4,7,9,10,11,16,17,18],Vl=[0,1,2,3,4,11,16],Kl=new Set(Vl),Os=[0,1,2,4,11,16],sa=64,Yi=n=>n===-1||Kl.has(n),Hl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),na=8,Yl=`
fn mb_smoothness(r: f32, room: f32) -> f32 {
  if (r <= 0.0) { return 0.0; }
  return clamp((room - r) / (0.25 * r), 0.0, 1.0);
}
fn mb_capsule_room(ha: f32, rr: f32) -> f32 {
  return min((ha - rr) / (0.4 * rr), 1.0);
}
fn mb_capsule_ease(u_in: f32, k: f32) -> f32 {
  let u0 = 1.0 - 0.675 * k;
  let u1 = 1.0 + 0.4 * k;
  if (k <= 0.0 || u_in <= u0 || u_in >= u1) { return 0.0; }
  let h = u1 - u0;
  let t = (u_in - u0) / h;
  let t2 = t * t;
  let t3 = t2 * t;
  let t4 = t3 * t;
  let m = 1.0 - t;
  let m2 = m * m;
  let s = sqrt(u0 * (2.0 - u0));
  let v = 1.0 - u0;
  let s3 = s * s * s;
  let c0 = 1.0 - s;
  let c1 = -v / s * h;
  let c2 = h * h / s3;
  let c3 = -3.0 * v * h * h * h / (s3 * s * s);
  let w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
  let w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
  let w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
  let w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
  let eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
  let circ = select(0.0, 1.0 - sqrt(u_in * (2.0 - u_in)), u_in < 1.0);
  return eased - circ;
}
fn mb_corner_shape(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  let q = abs(p) - hs + vec2<f32>(R);
  let m = max(q, vec2<f32>(0.0));
  let l = length(m);
  if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) {
    return l + min(max(q.x, q.y), 0.0) - R;
  }
  let hi = max(m.x, m.y);
  let t = min(m.x, m.y) / hi;
  if (s >= 1.0) {
    let A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
    let B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
    return hi * A - R * B;
  }
  let n = 2.0 + 0.8284271247461903 * s;
  let tn1 = pow(t, n - 1.0);
  let tn = tn1 * t;
  let uu = pow(1.0 + tn, 1.0 / n);
  return (hi * uu - R) * (1.0 + tn) / (uu * sqrt(1.0 + tn1 * tn1));
}
fn mb_capsule_tail(along: f32, across: f32, ha: f32, hc: f32, rr: f32) -> f32 {
  let k = mb_capsule_room(ha, rr);
  let tight = 1.0 - mb_smoothness(rr, hc);
  if (k <= 0.0 || tight <= 0.0) { return 0.0; }
  let e = mb_capsule_ease((ha - along) / rr, k);
  if (e == 0.0) { return 0.0; }
  let qa = along - ha + rr;
  let qc = across - hc + rr;
  let ma = max(qa, 0.0);
  let mc = max(qc, 0.0);
  let l = sqrt(ma * ma + mc * mc);
  let n = select(select(0.0, 1.0, qc >= qa), mc / l, l > 0.0);
  return tight * e * rr * n;
}
fn mb_sd_corner(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  if (s < 0.0) { return mb_corner_shape(p, hs, r, 0.0, band); }
  let d = mb_corner_shape(p, hs, r, s, band);
  let rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  if (s >= 1.0 || rr <= 0.0) { return d; }
  let a = abs(p);
  return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
}
fn mb_corner_of(p: vec2<f32>, r: vec4<f32>) -> f32 {
  return select(select(r.z, r.y, p.y < 0.0), select(r.w, r.x, p.y < 0.0), p.x < 0.0);
}
fn mb_clip_corner(p: vec2<f32>, k: vec2<f32>, inward: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = r * (1.0 + 0.25 * max(s, 0.0));
  let hv = max(hs, vec2<f32>(R, R));
  return mb_sd_corner(max(hv - (p - k) * inward, vec2<f32>(0.0, 0.0)), hv, r, s, band);
}
fn mb_sd_clip(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, band: f32) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  let tl = p - c.xy;
  let br = c.zw - p;
  if (r.x > 0.0) {
    let lx = r.x * select(select(1.75, 1.25, s.x >= 1.0), 1.0, s.x < 0.0);
    if (tl.x < lx && tl.y < lx) { d = max(d, mb_clip_corner(p, c.xy, vec2<f32>(1.0, 1.0), hs, r.x, s.x, band)); }
  }
  if (r.y > 0.0) {
    let ly = r.y * select(select(1.75, 1.25, s.y >= 1.0), 1.0, s.y < 0.0);
    if (br.x < ly && tl.y < ly) { d = max(d, mb_clip_corner(p, c.zy, vec2<f32>(-1.0, 1.0), hs, r.y, s.y, band)); }
  }
  if (r.z > 0.0) {
    let lz = r.z * select(select(1.75, 1.25, s.z >= 1.0), 1.0, s.z < 0.0);
    if (br.x < lz && br.y < lz) { d = max(d, mb_clip_corner(p, c.zw, vec2<f32>(-1.0, -1.0), hs, r.z, s.z, band)); }
  }
  if (r.w > 0.0) {
    let lw = r.w * select(select(1.75, 1.25, s.w >= 1.0), 1.0, s.w < 0.0);
    if (tl.x < lw && br.y < lw) { d = max(d, mb_clip_corner(p, c.xw, vec2<f32>(1.0, -1.0), hs, r.w, s.w, band)); }
  }
  return d;
}
fn mb_sd_box(p: vec2<f32>, hs: vec2<f32>, r: f32, band: f32) -> f32 {
  let room = min(hs.x, hs.y);
  if (r < 0.0) { return mb_sd_corner(p, hs, min(-r, room), -1.0, band); }
  let rr = min(r, room);
  return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
}
`,qs=`
override POST_MODE: i32 = 0;

struct PostUniforms {
  u_a: vec4<f32>,
  u_b: vec4<f32>,
  u_c: array<vec4<f32>, 9>,
};

@group(0) @binding(0) var<uniform> pu: PostUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;
@group(0) @binding(2) var u_lv1: texture_2d<f32>;
@group(0) @binding(3) var u_lv2: texture_2d<f32>;
@group(0) @binding(4) var u_lv3: texture_2d<f32>;
@group(0) @binding(5) var s_post: sampler;

${Yl}

fn mb_max4(v: vec4<f32>) -> f32 { return max(max(v.x, v.y), max(v.z, v.w)); }
fn mb_contained_rect_dist(p: vec2<f32>, c: vec4<f32>) -> f32 {
  let hs = (c.zw - c.xy) * 0.5;
  let q = abs(p - c.xy - hs) - hs;
  return length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
}
fn mb_contained_clip_dist(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  if (r.x > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.x, c.y), vec2<f32>( 1.0,  1.0), hs, r.x, s.x, 1e9)); }
  if (r.y > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.z, c.y), vec2<f32>(-1.0,  1.0), hs, r.y, s.y, 1e9)); }
  if (r.z > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.z, c.w), vec2<f32>(-1.0, -1.0), hs, r.z, s.z, 1e9)); }
  if (r.w > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.x, c.w), vec2<f32>( 1.0, -1.0), hs, r.w, s.w, 1e9)); }
  return d;
}
fn mb_contained_dist(p: vec2<f32>, box: vec4<f32>, rr: vec4<f32>, clip: vec4<f32>, rc: vec4<f32>, rs: vec4<f32>,
                     outer: vec4<f32>, orc: vec4<f32>, ors: vec4<f32>) -> f32 {
  let hs = (box.zw - box.xy) * 0.5;
  let q = p - box.xy - hs;
  var d = max(mb_sd_box(q, hs, mb_corner_of(q, rr), 1e9), mb_contained_clip_dist(p, clip, rc, rs));
  if (mb_max4(orc) > 0.0) { d = max(d, mb_contained_clip_dist(p, outer, orc, ors)); }
  return d;
}
fn mb_contained_corner(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, pad: f32) -> bool {
  let ar = abs(r);
  let R = ar * 2.5 + vec4<f32>(pad, pad, pad, pad);
  return (ar.x > 0.0 && p.x < c.x + R.x && p.y < c.y + R.x) ||
         (ar.y > 0.0 && p.x > c.z - R.y && p.y < c.y + R.y) ||
         (ar.z > 0.0 && p.x > c.z - R.z && p.y > c.w - R.z) ||
         (ar.w > 0.0 && p.x < c.x + R.w && p.y > c.w - R.w);
}
fn mb_contained_point(p: vec2<f32>, box: vec4<f32>, rr: vec4<f32>, clip: vec4<f32>, rc: vec4<f32>, rs: vec4<f32>,
                      outer: vec4<f32>, orc: vec4<f32>, ors: vec4<f32>, pixel: f32) -> vec2<f32> {
  let pad = 1.5 * pixel;
  if (!mb_contained_corner(p, box, rr, pad) && !mb_contained_corner(p, clip, rc, pad) &&
      !mb_contained_corner(p, outer, orc, pad)) { return p; }
  var lo = max(box.xy, clip.xy);
  var hi = min(box.zw, clip.zw);
  if (mb_max4(orc) > 0.0) { lo = max(lo, outer.xy); hi = min(hi, outer.zw); }
  var inside = (lo + hi) * 0.5;
  var outside = p;
  var id: f32 = 0.0;
  var inset: f32 = 0.0;
  for (var i = 0; i < 17; i = i + 1) {
    var probe = p;
    if (i == 1) { probe = (lo + hi) * 0.5; }
    else if (i == 2) { probe = clamp((clip.xy + clip.zw) * 0.5, lo, hi); }
    else if (i == 3) { probe = clamp((box.xy + box.zw) * 0.5, lo, hi); }
    else if (i == 4) { probe = select(inside, clamp((outer.xy + outer.zw) * 0.5, lo, hi), mb_max4(orc) > 0.0); }
    else if (i > 4) { probe = (outside + inside) * 0.5; }
    let d = mb_contained_dist(probe, box, rr, clip, rc, rs, outer, orc, ors);
    if (i == 0) {
      if (d <= -pad) { return p; }
      var straight = max(mb_contained_rect_dist(p, box), mb_contained_rect_dist(p, clip));
      if (mb_max4(orc) > 0.0) { straight = max(straight, mb_contained_rect_dist(p, outer)); }
      if (d <= straight + 0.001 * pixel) { return p; }
    } else if (i <= 4) {
      if (i == 1 || d < id) { inside = probe; id = d; }
      if (i == 4) {
        if (id >= 0.0) { return p; }
        inset = min(pad, -id * 0.5);
      }
    } else if (d > -inset) {
      outside = probe;
    } else {
      inside = probe;
    }
  }
  return inside;
}

@vertex
fn vs_post(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

// A progressive blur's look at deviation target_px (whole-size pixels) from its levels: u_src whole size, u_lv1..3
// each Gaussian to sp^(j/k); under lv1's an exact 3x3 / 7x7 Gaussian of u_src going over to lv1, above it between
// the levels by the log of the deviation, at sp or more the top level itself
fn mb_prog_pyr(fc: vec4<f32>, m0: vec4<f32>, m1: vec4<f32>, m2: vec4<f32>, m3: vec4<f32>, sp: f32, kf: f32, target_px: f32) -> vec4<f32> {
  let ki = i32(kf + 0.5);
  if (target_px >= sp) {
    if (ki <= 1) { return textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0); }
    if (ki == 2) { return textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0); }
    return textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
  }
  let sig1 = pow(sp, 1.0 / kf);
  if (target_px <= sig1 || kf <= 1.05) {
    let uv0_min = m0.xy * 0.5;
    let uv0_max = m0.zw;
    let c_uv = fc.xy * m0.xy;
    var g_small: vec4<f32>;
    if (target_px <= 0.01) {
      g_small = textureSampleLevel(u_src, s_post, clamp(c_uv, uv0_min, uv0_max), 0.0);
    } else if (target_px <= 0.55) {
      let inv2 = -0.5 / (target_px * target_px);
      let w1 = exp(inv2);
      let o1 = w1 / (0.5 + w1);
      let ox = vec2<f32>(o1, 0.0) * m0.xy;
      let oy = vec2<f32>(0.0, o1) * m0.xy;
      g_small = (textureSampleLevel(u_src, s_post, clamp(c_uv - ox - oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv + ox - oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv - ox + oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv + ox + oy, uv0_min, uv0_max), 0.0)) * 0.25;
    } else {
      let inv2 = -0.5 / (target_px * target_px);
      let w1 = exp(inv2);
      let w2 = exp(4.0 * inv2);
      let w3 = exp(9.0 * inv2);
      let W1 = 0.5 + w1;
      let W2 = w2 + w3;
      let o1 = w1 / W1;
      let o2 = (2.0 * w2 + 3.0 * w3) / max(W2, 1e-6);
      let inv_sum = 0.5 / (W1 + W2);
      let p1 = W1 * inv_sum;
      let p2 = W2 * inv_sum;
      var ox = array<f32, 4>(-o2, -o1, o1, o2);
      var pw = array<f32, 4>(p2, p1, p1, p2);
      g_small = vec4<f32>(0.0);
      for (var iy = 0; iy < 4; iy = iy + 1) {
        var row = vec4<f32>(0.0);
        let uy = clamp(c_uv.y + ox[iy] * m0.y, uv0_min.y, uv0_max.y);
        for (var ix = 0; ix < 4; ix = ix + 1) {
          let ux = clamp(c_uv.x + ox[ix] * m0.x, uv0_min.x, uv0_max.x);
          row = row + textureSampleLevel(u_src, s_post, vec2<f32>(ux, uy), 0.0) * pw[ix];
        }
        g_small = g_small + row * pw[iy];
      }
    }
    let blend_lo = min(1.1, sig1 * 0.45);
    let bt = clamp((target_px - blend_lo) / max(sig1 - blend_lo, 1e-4), 0.0, 1.0);
    let blend1 = select(0.0, pow(bt, 1.8), bt > 0.0);
    if (blend1 > 0.0) {
      let c_lv1 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
      return mix(g_small, c_lv1, blend1);
    }
    return g_small;
  }
  // three levels (k 3): lv2 at the soft core, 3.25 of 32 (mb_prog_level_px), between lv1 and lv3 by the log of the
  // deviation, so a core of lv2 is a level itself, never lv1 mixed in
  if (kf > 2.5) {
    let sig2 = min(pow(sp, 2.0 / 3.0), max(sig1 * 1.35, sp * 0.1015625));
    if (target_px <= sig2) {
      return mix(textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0), textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0), clamp(log(target_px / sig1) / max(log(sig2 / sig1), 1e-4), 0.0, 1.0));
    }
    return mix(textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0), textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0), clamp(log(target_px / sig2) / max(log(sp / sig2), 1e-4), 0.0, 1.0));
  }
  let lv_u = clamp(1.0 + (kf - 1.0) * log(target_px / sig1) / max(log(sp / sig1), 1e-4), 1.0, kf);
  var idx = min(i32(floor(lv_u)), ki - 1);
  if (idx < 0) { idx = 0; }
  let f = lv_u - f32(idx);
  var c0: vec4<f32>;
  var c1: vec4<f32>;
  if (idx == 0) {
    c0 = textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0);
    c1 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
  } else if (idx == 1) {
    c0 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
    c1 = textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0);
  } else {
    c0 = textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0);
    c1 = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
  }
  return mix(c0, c1, f);
}

@fragment
fn fs_post(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let ts = pu.u_a.xy;
  let lo = ts * 0.5;
  let hi = pu.u_b.xy;
  if (POST_MODE == 8) {
    let c = floor(fc.xy) * 4.0 + vec2<f32>(2.0);
    let o4 = vec4<f32>(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
    let w4 = vec4<f32>(0.15625, 0.34375, 0.34375, 0.15625);
    var acc = vec4<f32>(0.0);
    for (var iy = 0; iy < 4; iy = iy + 1) {
      let uy = clamp((c.y + o4[iy]) * ts.y, lo.y, hi.y);
      let row = textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.x) * ts.x, lo.x, hi.x), uy), 0.0) * w4.x +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.y) * ts.x, lo.x, hi.x), uy), 0.0) * w4.y +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.z) * ts.x, lo.x, hi.x), uy), 0.0) * w4.z +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.w) * ts.x, lo.x, hi.x), uy), 0.0) * w4.w;
      acc = acc + row * w4[iy];
    }
    return acc;
  }
  if (POST_MODE == 7) {
    let uv = fc.xy * ts;
    let m = i32(pu.u_c[4].x + 0.5);
    let flat4 = pu.u_c[4].y > 0.5;
    let taps = select(2 * m - 1, 4, flat4);
    var acc = vec4<f32>(0.0);
    var wsum: f32 = 0.0;
    for (var b = 0; b < 13; b = b + 1) {
      if (b >= taps) { break; }
      let bi = select((b + 1) / 2, b, flat4);
      let pb = pu.u_c[bi / 2];
      var oy = select(select(pb.z, pb.x, (bi & 1) == 0), pu.u_c[0][b], flat4);
      let wy = select(select(pb.w, pb.y, (bi & 1) == 0), pu.u_c[1][b], flat4);
      if (!flat4 && (b & 1) == 0 && b > 0) { oy = -oy; }
      var row = vec4<f32>(0.0);
      var rs: f32 = 0.0;
      for (var a = 0; a < 13; a = a + 1) {
        if (a >= taps) { break; }
        let ai = select((a + 1) / 2, a, flat4);
        let pa = pu.u_c[ai / 2];
        var ox = select(select(pa.z, pa.x, (ai & 1) == 0), pu.u_c[0][a], flat4);
        let wx = select(select(pa.w, pa.y, (ai & 1) == 0), pu.u_c[1][a], flat4);
        if (!flat4 && (a & 1) == 0 && a > 0) { ox = -ox; }
        row = row + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(ox, oy) * ts, lo, hi), 0.0) * wx;
        rs = rs + wx;
      }
      acc = acc + (row / rs) * wy;
      wsum = wsum + wy;
    }
    return acc / wsum;
  }
  if (POST_MODE == 6) {
    let uv = fc.xy * ts;
    let dir = pu.u_b.zw * ts;
    let sg = pu.u_a.w;
    let k = -0.5 / (sg * sg);
    let c0 = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
    var oS = c0;
    var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
    var wsum: f32 = 1.0;
    let n = i32(ceil(sg * 3.0));
    for (var i = 1; i <= 64; i = i + 2) {
      if (i > n) { break; }
      let fi = f32(i);
      let fi1 = f32(i + 1);
      let w1 = exp((fi * fi) * k);
      let w2 = exp((fi1 * fi1) * k);
      let w = w1 + w2;
      let off = (fi * w1 + fi1 * w2) / w;
      let cp = textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0);
      let cm = textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0);
      oS = oS + (cp + cm) * w;
      oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
      wsum = wsum + 2.0 * w;
    }
    let outS = oS / wsum;
    let outL = pow(max(oL / wsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
    let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
    return vec4<f32>(mix(outS.rgb, outL, bw), outS.a);
  }
  if (POST_MODE == 5) {
    var cSharp: vec4<f32>;
    let sg = pu.u_a.w;
    if (sg > 0.3) {
      let uv = fc.xy * ts;
      let dir = pu.u_b.zw * ts;
      let k = -0.5 / (sg * sg);
      var o_sum = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
      var wsum: f32 = 1.0;
      let n = i32(ceil(sg * 3.0));
      for (var i = 1; i <= 64; i = i + 2) {
        if (i > n) { break; }
        let fi = f32(i);
        let fi1 = f32(i + 1);
        let w1 = exp((fi * fi) * k);
        let w2 = exp((fi1 * fi1) * k);
        let w = w1 + w2;
        let off = (fi * w1 + fi1 * w2) / w;
        o_sum = o_sum + (textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0) +
                         textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0)) * w;
        wsum = wsum + 2.0 * w;
      }
      cSharp = o_sum / wsum;
    } else if (pu.u_c[4].w > 0.001) {
      let uv = fc.xy * ts;
      let ox = vec2<f32>(pu.u_c[4].w, 0.0) * ts;
      let oy = vec2<f32>(0.0, pu.u_c[4].w) * ts;
      cSharp = (textureSampleLevel(u_src, s_post, clamp(uv - ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv + ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv - ox + oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv + ox + oy, lo, hi), 0.0)) * 0.25;
    } else {
      cSharp = textureSampleLevel(u_src, s_post, clamp(fc.xy * ts, lo, hi), 0.0);
    }
    let cWide = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * pu.u_c[5].xy, pu.u_c[5].zw * 0.5, pu.u_c[4].xy), 0.0);
    return mix(cWide, cSharp, pu.u_c[4].z);
  }
  if (POST_MODE == 4) {
    let p = pu.u_c[0].xy + fc.xy * pu.u_c[0].zw;
    var ramp: f32 = 1.0;
    if (pu.u_c[1].y != 0.0) { ramp = ramp * clamp((p.y - pu.u_c[1].x) / abs(pu.u_c[1].y), 0.0, 1.0); }
    if (pu.u_c[1].w != 0.0) { ramp = ramp * clamp((pu.u_c[1].z - p.y) / abs(pu.u_c[1].w), 0.0, 1.0); }
    if (pu.u_c[2].y != 0.0) { ramp = ramp * clamp((p.x - pu.u_c[2].x) / abs(pu.u_c[2].y), 0.0, 1.0); }
    if (pu.u_c[2].w != 0.0) { ramp = ramp * clamp((pu.u_c[2].z - p.x) / abs(pu.u_c[2].w), 0.0, 1.0); }
    let sp = max(pu.u_c[3].x, 1.0);
    let kf = pu.u_c[3].y;
    let m0 = pu.u_c[4];
    let m1 = pu.u_c[5];
    let m2 = pu.u_c[6];
    let m3 = pu.u_c[7];
    if (kf < 0.5) { return textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0); }
    let r = clamp(ramp, 0.0, 1.0);
    if (r <= 0.0) { return textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0); }
    // UIScrollEdgeEffect.soft: the mask m, easeInEaseOut (0.52 smoothstep + 0.48 smootherstep, within 1/255), drives
    // two Gaussians from the same levels, a core of 3.25/32 of the deviation (lv2 whole) under the whole deviation (lv3;
    // with fewer levels sp sqrt(m)), the halo 0.60 m of it; whole (r 1) the core still shows: no seam where the ramp tops out
    let s3 = r * r * (3.0 - 2.0 * r);
    let s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
    let m = 0.52 * s3 + 0.48 * s5;
    let core_px = sp * 0.1015625 * m;
    let w_halo = 0.60 * m;
    let c_core = mb_prog_pyr(fc, m0, m1, m2, m3, sp, kf, core_px);
    var c_halo: vec4<f32>;
    if (kf > 2.5) {
      c_halo = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
    } else {
      c_halo = mb_prog_pyr(fc, m0, m1, m2, m3, sp, kf, sp * sqrt(m));
    }
    return mix(c_core, c_halo, w_halo);
  }
  if (POST_MODE == 3) {
    var p = pu.u_c[0].xy + fc.xy * pu.u_c[0].zw;
    p = mb_contained_point(p, pu.u_c[1], pu.u_c[2], pu.u_c[3], pu.u_c[4], pu.u_c[5], pu.u_c[6], pu.u_c[7], pu.u_c[8], pu.u_c[0].z);
    return textureSampleLevel(u_src, s_post, clamp((p - pu.u_c[0].xy) / pu.u_c[0].zw * ts, lo, hi), 0.0);
  }
  if (POST_MODE == 1) {
    let uv = fc.xy * 2.0 * ts;
    var s = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0) * 4.0;
    s = s + textureSampleLevel(u_src, s_post, clamp(uv - ts, lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + ts, lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(ts.x, -ts.y), lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(-ts.x, ts.y), lo, hi), 0.0);
    return s / 8.0;
  }
  let uv = fc.xy * ts;
  let dir = pu.u_b.zw * ts;
  let sg = pu.u_a.w;
  let k = -0.5 / (sg * sg);
  var s = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
  var wsum: f32 = 1.0;
  let n = i32(ceil(sg * 3.0));
  for (var i = 1; i <= 64; i = i + 2) {
    if (i > n) { break; }
    let fi = f32(i);
    let fi1 = f32(i + 1);
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    let off = (fi * w1 + fi1 * w2) / w;
    s = s + (textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0) +
             textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0)) * w;
    wsum = wsum + 2.0 * w;
  }
  return s / wsum;
}
`,Es=`
struct BlurCsUniforms {
  dims: vec4<u32>,
  crop: vec4<f32>,
  params: vec4<f32>,
  lv3map: vec4<f32>,
  lv3lim: vec4<f32>,
};

@group(0) @binding(0) var<uniform> cu: BlurCsUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;
@group(0) @binding(2) var u_lv3: texture_2d<f32>;
@group(0) @binding(3) var s_lin: sampler;
@group(0) @binding(4) var u_dst: texture_storage_2d<rgba8unorm, write>;

var<workgroup> cs_tile: array<u32, 512>;
var<workgroup> cs_w: array<f32, 33>;
var<workgroup> cs_hw: array<f32, 16>;
var<workgroup> cs_hoff: array<f32, 16>;

@compute @workgroup_size(16, 16, 1)
fn cs_down2_crop(@builtin(global_invocation_id) gid: vec3<u32>) {
  let gx = gid.x;
  let gy = gid.y;
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(cu.dims.x), f32(cu.dims.y)) - vec2<f32>(0.5)) * inv;
  let uv = (cu.crop.xy + vec2<f32>(f32(gx) * 2.0 + 1.0, f32(gy) * 2.0 + 1.0)) * inv;
  var s = textureSampleLevel(u_src, s_lin, clamp(uv, lo, hi), 0.0) * 4.0;
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv - inv, lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + inv, lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + vec2<f32>(inv.x, -inv.y), lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + vec2<f32>(-inv.x, inv.y), lo, hi), 0.0);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), s * 0.125);
}

@compute @workgroup_size(16, 16, 1)
fn cs_down4_crop(@builtin(global_invocation_id) gid: vec3<u32>) {
  let gx = gid.x;
  let gy = gid.y;
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(cu.dims.x), f32(cu.dims.y)) - vec2<f32>(0.5)) * inv;
  let c = cu.crop.xy + vec2<f32>(f32(gx) * 4.0 + 2.0, f32(gy) * 4.0 + 2.0);
  let o4 = vec4<f32>(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
  let w4 = vec4<f32>(0.15625, 0.34375, 0.34375, 0.15625);
  var acc = vec4<f32>(0.0);
  for (var iy = 0; iy < 4; iy = iy + 1) {
    let uy = clamp((c.y + o4[iy]) * inv.y, lo.y, hi.y);
    let row = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.x) * inv.x, lo.x, hi.x), uy), 0.0) * w4.x +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.y) * inv.x, lo.x, hi.x), uy), 0.0) * w4.y +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.z) * inv.x, lo.x, hi.x), uy), 0.0) * w4.z +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.w) * inv.x, lo.x, hi.x), uy), 0.0) * w4.w;
    acc = acc + row * w4[iy];
  }
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), acc);
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let k = -0.5 / (sg * sg);
  let n = i32(ceil(sg * 3.0));
  let r = min(n + (n & 1), 32);
  let pairs = min((n + 1) >> 1, 16);
  let totalRows = 64 + 2 * r;
  if (lid.x == 0u && lid.y <= 32u) {
    let fi = f32(lid.y);
    cs_w[lid.y] = exp((fi * fi) * k);
  } else if (lid.x == 1u && lid.y < 16u) {
    let fi = f32(lid.y * 2u + 1u);
    let fi1 = fi + 1.0;
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    cs_hw[lid.y] = w;
    cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
  }
  workgroupBarrier();

  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
  let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
  let baseY = i32(wgid.y) * 64 - r;

  for (var row = i32(lid.y); row < totalRows; row = row + 64) {
    let cy = clamp(baseY + row, 0, sh - 1);
    let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
    var s = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
    var wsum: f32 = 1.0;
    for (var pi = 0; pi < pairs; pi = pi + 1) {
      let w = cs_hw[u32(pi)];
      let off = cs_hoff[u32(pi)];
      s = s + (textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0) +
               textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0)) * w;
      wsum = wsum + 2.0 * w;
    }
    cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(s / wsum);
  }
  workgroupBarrier();

  let gx = gid.x;
  let gy = gid.y;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let centerRow = i32(lid.y) + r;
  var vs = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
  var vwsum: f32 = 1.0;
  for (var i = 1; i <= r; i = i + 1) {
    let w = cs_w[u32(i)];
    let cp = unpack4x8unorm(cs_tile[u32(centerRow + i) * 4u + lid.x]);
    let cm = unpack4x8unorm(cs_tile[u32(centerRow - i) * 4u + lid.x]);
    vs = vs + (cp + cm) * w;
    vwsum = vwsum + 2.0 * w;
  }
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vs / vwsum);
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv_wide(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let k = -0.5 / (sg * sg);
  let n = i32(ceil(sg * 3.0));
  let r = min(n + (n & 1), 32);
  let pairs = min((n + 1) >> 1, 16);
  let totalRows = 64 + 2 * r;
  if (lid.x == 0u && lid.y < 16u) {
    let fi = f32(lid.y * 2u + 1u);
    let fi1 = fi + 1.0;
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    cs_hw[lid.y] = w;
    cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
  }
  workgroupBarrier();

  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
  let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
  let baseY = i32(wgid.y) * 64 - r;

  for (var row = i32(lid.y); row < totalRows; row = row + 64) {
    let cy = clamp(baseY + row, 0, sh - 1);
    let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
    let c0 = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
    var oS = c0;
    var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
    var wsum: f32 = 1.0;
    for (var pi = 0; pi < pairs; pi = pi + 1) {
      let w = cs_hw[u32(pi)];
      let off = cs_hoff[u32(pi)];
      let cp = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0);
      let cm = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0);
      oS = oS + (cp + cm) * w;
      oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
      wsum = wsum + 2.0 * w;
    }
    let outS = oS / wsum;
    let outL = pow(max(oL / wsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
    let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
    cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(vec4<f32>(mix(outS.rgb, outL, bw), outS.a));
  }
  workgroupBarrier();

  let gx = gid.x;
  let gy = gid.y;
  if (gx >= dw || gy >= dh) { return; }
  let centerRow = i32(lid.y) + r;
  let c0 = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
  var oS = c0;
  var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
  var vwsum: f32 = 1.0;
  for (var pi = 0; pi < pairs; pi = pi + 1) {
    let w = cs_hw[u32(pi)];
    let off = cs_hoff[u32(pi)];
    let lo_i = pi * 2 + 1;
    let f = off - f32(lo_i);
    let cp = mix(
      unpack4x8unorm(cs_tile[u32(centerRow + lo_i) * 4u + lid.x]),
      unpack4x8unorm(cs_tile[u32(centerRow + lo_i + 1) * 4u + lid.x]),
      f
    );
    let cm = mix(
      unpack4x8unorm(cs_tile[u32(centerRow - lo_i) * 4u + lid.x]),
      unpack4x8unorm(cs_tile[u32(centerRow - lo_i - 1) * 4u + lid.x]),
      f
    );
    oS = oS + (cp + cm) * w;
    oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
    vwsum = vwsum + 2.0 * w;
  }
  let outS = oS / vwsum;
  let outL = pow(max(oL / vwsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
  let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(mix(outS.rgb, outL, bw), outS.a));
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv_dual(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let gx = gid.x;
  let gy = gid.y;
  var cSharp: vec4<f32> = vec4<f32>(0.0);

  if (sg > 0.3) {
    let k = -0.5 / (sg * sg);
    let n = i32(ceil(sg * 3.0));
    let r = min(n + (n & 1), 32);
    let pairs = min((n + 1) >> 1, 16);
    let totalRows = 64 + 2 * r;
    if (lid.x == 0u && lid.y <= 32u) {
      let fi = f32(lid.y);
      cs_w[lid.y] = exp((fi * fi) * k);
    } else if (lid.x == 1u && lid.y < 16u) {
      let fi = f32(lid.y * 2u + 1u);
      let fi1 = fi + 1.0;
      let w1 = exp((fi * fi) * k);
      let w2 = exp((fi1 * fi1) * k);
      let w = w1 + w2;
      cs_hw[lid.y] = w;
      cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
    }
    workgroupBarrier();

    let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
    let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
    let baseY = i32(wgid.y) * 64 - r;

    for (var row = i32(lid.y); row < totalRows; row = row + 64) {
      let cy = clamp(baseY + row, 0, sh - 1);
      let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
      var s = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
      var wsum: f32 = 1.0;
      for (var pi = 0; pi < pairs; pi = pi + 1) {
        let w = cs_hw[u32(pi)];
        let off = cs_hoff[u32(pi)];
        s = s + (textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0) +
                 textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0)) * w;
        wsum = wsum + 2.0 * w;
      }
      cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(s / wsum);
    }
    workgroupBarrier();

    if (gx >= dw || gy >= dh) { return; }
    let centerRow = i32(lid.y) + r;
    var vs = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
    var vwsum: f32 = 1.0;
    for (var i = 1; i <= r; i = i + 1) {
      let w = cs_w[u32(i)];
      let cp = unpack4x8unorm(cs_tile[u32(centerRow + i) * 4u + lid.x]);
      let cm = unpack4x8unorm(cs_tile[u32(centerRow - i) * 4u + lid.x]);
      vs = vs + (cp + cm) * w;
      vwsum = vwsum + 2.0 * w;
    }
    cSharp = vs / vwsum;
  } else {
    if (gx >= dw || gy >= dh) { return; }
    let fc = vec2<f32>(f32(gx) + 0.5, f32(gy) + 0.5);
    let uv = (cu.crop.xy + fc) * inv;
    if (cu.params.z > 0.001) {
      let ox = vec2<f32>(cu.params.z, 0.0) * inv;
      let oy = vec2<f32>(0.0, cu.params.z) * inv;
      cSharp = (textureSampleLevel(u_src, s_lin, clamp(uv - ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv + ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv - ox + oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv + ox + oy, lo, hi), 0.0)) * 0.25;
    } else {
      cSharp = textureSampleLevel(u_src, s_lin, clamp(uv, lo, hi), 0.0);
    }
  }
  let fc = vec2<f32>(f32(gx) + 0.5, f32(gy) + 0.5);
  let cWide = textureSampleLevel(u_lv3, s_lin, clamp(fc * cu.lv3map.xy, cu.lv3map.zw * 0.5, cu.lv3lim.xy), 0.0);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), mix(cWide, cSharp, cu.params.y));
}
`,Ws=`
struct AdUniforms {
  u_map: vec4<f32>,
  u_uvc: vec4<f32>,
  u_box: vec4<f32>,
  u_param: vec4<f32>,
  u_ink: vec4<f32>,
};

@group(0) @binding(0) var<uniform> au: AdUniforms;
@group(0) @binding(1) var u_bd: texture_2d<f32>;
@group(0) @binding(2) var u_prev: texture_2d<f32>;
@group(0) @binding(3) var u_peak: texture_2d<f32>;
@group(0) @binding(4) var s_ad: sampler;

@vertex
fn vs_ad_quad(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

fn ad_luma(c: vec3<f32>) -> f32 { return dot(c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn ad_ink_luma(c: vec3<f32>) -> f32 { return dot(c * c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn ad_unpack16(rg: vec2<f32>) -> f32 {
  let hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
  let lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
  return (hi * 256.0 + lo) / 65535.0;
}
fn ad_pack16(v: f32) -> vec2<f32> {
  let q = floor(clamp(v, 0.0, 1.0) * 65535.0 + 0.5);
  let hi = floor(q / 256.0);
  let lo = q - hi * 256.0;
  return vec2<f32>(hi / 255.0, lo / 255.0);
}
fn ad_srgb_to_lin(c: f32) -> f32 {
  return select(pow(max((c + 0.055) / 1.055, 0.0), 2.4), c / 12.92, c <= 0.04045);
}
fn ad_wcag_luma(c: vec3<f32>) -> f32 {
  return 0.2126 * ad_srgb_to_lin(c.r) + 0.7152 * ad_srgb_to_lin(c.g) + 0.0722 * ad_srgb_to_lin(c.b);
}
fn ad_lin_to_srgb(y_in: f32) -> f32 {
  let y = clamp(y_in, 0.0, 1.0);
  return select(1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055, 12.92 * y, y <= 0.0031308);
}
fn ad_bare_ink_for(rgb: vec3<f32>, Lbg: f32) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  if (ch > 0.08) { return rgb; }
  let origL = ad_luma(rgb);
  let origY = ad_wcag_luma(rgb);
  let tgt = 4.65;
  var out_c: f32 = 0.0;
  if (Lbg >= 0.1792) {
    let pref = select(clamp(1.0 - origL, 0.02, 0.45), origL, origL < 0.5);
    let y_pref = select(ad_srgb_to_lin(pref), origY, origL < 0.5);
    let y_max = max(0.0, (Lbg + 0.05) / tgt - 0.05);
    if (origL < 0.5 && origY <= y_max) { return rgb; }
    out_c = ad_lin_to_srgb(min(y_pref, y_max));
  } else {
    let pref = select(clamp(1.06 - origL, 0.55, 0.98), origL, origL >= 0.5);
    let y_pref = select(ad_srgb_to_lin(pref), origY, origL >= 0.5);
    let y_min = min(1.0, tgt * (Lbg + 0.05) - 0.05);
    if (origL >= 0.5 && origY >= y_min) { return rgb; }
    out_c = ad_lin_to_srgb(max(y_pref, y_min));
  }
  return vec3<f32>(out_c);
}

@fragment
fn fs_ad_peak(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let lx = i32(fc.x);
  let c = au.u_box.xy;
  let h = au.u_box.zw;
  var peak: f32 = 0.0;
  if (au.u_uvc.z > au.u_uvc.x && au.u_uvc.w > au.u_uvc.y) {
    let rx = max(h.x - 4.0, 0.0);
    let ry = max(h.y - 4.0, 0.0);
    let nx = select(0, i32(clamp(ceil(rx / 8.0), 1.0, 64.0)), rx > 0.0);
    let ny = select(0, i32(clamp(ceil(ry / 8.0), 1.0, 8.0)), ry > 0.0);
    let sx = select(0.0, rx / f32(nx), nx > 0);
    let sy = select(0.0, ry / f32(ny), ny > 0);
    for (var iy = 0; iy <= 16; iy = iy + 1) {
      if (iy > ny * 2) { break; }
      let py = c.y + f32(iy - ny) * sy;
      for (var ix = lx; ix <= 128; ix = ix + 32) {
        if (ix > nx * 2) { break; }
        let px = c.x + f32(ix - nx) * sx;
        let guv = vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw;
        if (guv.x >= au.u_uvc.x && guv.x <= au.u_uvc.z && guv.y >= au.u_uvc.y && guv.y <= au.u_uvc.w) {
          let y = ad_ink_luma(clamp(textureSampleLevel(u_bd, s_ad, guv, 0.0).rgb, vec3<f32>(0.0), vec3<f32>(1.0)));
          if (y > peak) {
            peak = y;
            if (peak >= 0.08) { break; }
          }
        }
      }
      if (peak >= 0.08) { break; }
    }
  }
  return vec4<f32>(clamp(peak, 0.0, 1.0), 0.0, 0.0, 1.0);
}

@fragment
fn fs_ad(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let is_dark = au.u_param.x;
  let is_inverting = au.u_param.y > 3.5;
  let p1 = au.u_param.y - select(0.0, 4.0, is_inverting);
  let is_through = p1 > 1.5;
  let is_new = p1 - select(0.0, 2.0, is_through);
  let dt = au.u_param.z;
  let hole_y = select(1.0, 0.0, is_dark > 0.5);
  let c = au.u_box.xy;
  let h = au.u_box.zw;
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0;
  var mx2: f32 = -1.0;
  var mn1: f32 = 2.0;
  var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let uv = clamp(vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw, au.u_uvc.xy, au.u_uvc.zw);
      let smp = textureSampleLevel(u_bd, s_ad, uv, 0.0);
      let a = select(1.0, clamp(smp.a, 0.0, 1.0), is_through);
      let y = ad_ink_luma(clamp(smp.rgb + vec3<f32>((1.0 - a) * hole_y), vec3<f32>(0.0), vec3<f32>(1.0)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  let bgL = (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
  let sid = i32(au.u_param.w + 0.5);
  let prev = textureLoad(u_prev, vec2<i32>(sid, 0), 0);
  let prevT = ad_unpack16(prev.rg);
  var latch: f32 = 0.0;
  var tgt: f32 = 0.0;
  let slot_tint_a = select(max(-is_dark, 0.0), max(is_dark - select(1.0, 2.0, is_dark > 1.5), 0.0), is_dark > 0.5);
  if (is_dark > 0.5) {
    let baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
    let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    tgt = smoothstep(0.08, 0.42, bgL) * (1.0 - extra);
    latch = 64.0 / 255.0;
  } else {
    let baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
    let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    let c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
    let effBgL = c_eq * c_eq;
    let q = floor(extra * 46.0 + 0.5);
    if (is_inverting) {
      let pcode = i32(floor(clamp(prev.b, 0.0, 1.0) * 255.0 + 0.5));
      let prev_dark = (is_new <= 0.5) && (pcode > 208);
      let on = select(effBgL < 0.14, effBgL <= 0.21, prev_dark);
      tgt = select(0.0, 1.0, on);
      latch = select((160.0 + q) / 255.0, (255.0 - q) / 255.0, on);
    } else {
      tgt = (1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra);
      latch = q / 255.0;
    }
  }
  var nextT: f32 = prevT;
  if (is_new > 0.5 || dt >= 1.0 || slot_tint_a >= 0.88) {
    nextT = tgt;
  } else if (dt > 0.0) {
    nextT = mix(prevT, tgt, 1.0 - exp(-dt / 0.070));
    if (abs(nextT - tgt) < 0.003) { nextT = tgt; }
  }
  var outBgL = bgL;
  if (is_dark > 0.5) {
    outBgL = max(bgL, mx1);
    if (outBgL < 0.08 && au.u_uvc.z > au.u_uvc.x && au.u_uvc.w > au.u_uvc.y) {
      let psz = vec2<i32>(textureDimensions(u_peak, 0));
      if (psz.x >= 32 && sid < psz.y) {
        for (var lx = 0; lx < 32; lx = lx + 1) {
          let y = textureLoad(u_peak, vec2<i32>(lx, sid), 0).r;
          if (y > outBgL) {
            outBgL = y;
            if (outBgL >= 0.08) { break; }
          }
        }
      }
    }
  }
  return vec4<f32>(ad_pack16(nextT), latch, clamp(outBgL, 0.0, 1.0));
}

@fragment
fn fs_veil(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let c = au.u_box.xy;
  let h = max(au.u_box.zw, vec2<f32>(1.0));
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0;
  var mx2: f32 = -1.0;
  var mn1: f32 = 2.0;
  var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let uv = clamp(vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw, au.u_uvc.xy, au.u_uvc.zw);
      let y = ad_wcag_luma(textureSampleLevel(u_bd, s_ad, uv, 0.0).rgb);
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  let r = vec3<f32>((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
  let ink = ad_bare_ink_for(au.u_ink.rgb, r.x);
  let yi = ad_wcag_luma(ink);
  let cr = select((yi + 0.05) / (r.z + 0.05), (r.y + 0.05) / (yi + 0.05), yi < r.x);
  let want = vec2<f32>(1.0 - smoothstep(2.0, 4.5, cr), select(0.0, 1.0, ad_luma(ink) < 0.5));
  let prev = textureLoad(u_prev, vec2<i32>(i32(au.u_param.z + 0.5), 0), 0);
  let k = select(select(1.0 - exp(-au.u_param.y / au.u_param.w), 0.0, au.u_param.y <= 0.0), 1.0, au.u_param.x > 0.5 || prev.a < 0.5);
  var now = mix(prev.rg, want, k);
  if (abs(now.x - want.x) < 0.013) { now.x = want.x; }
  if (abs(now.y - want.y) < 0.013) { now.y = want.y; }
  return vec4<f32>(now, select(0.0, 1.0, now.x == want.x && now.y == want.y), 1.0);
}
`,Is=`
struct MeshUniforms {
  u_view: vec4<f32>,
  u_sel1: vec4<f32>,
  u_sel2: vec4<f32>,
  u_tint: vec4<f32>,
  u_params: vec4<f32>,
  u_flip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> mu: MeshUniforms;
@group(0) @binding(1) var u_t0: texture_2d<f32>;
@group(0) @binding(2) var u_t1: texture_2d<f32>;
@group(0) @binding(3) var s_mesh: sampler;

struct MeshIn {
  @location(0) a_pos: vec2<f32>,
  @location(1) a_uv: vec2<f32>,
};

struct MeshOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) v_uv: vec2<f32>,
  @location(1) v_ndc: vec2<f32>,
};

@vertex
fn vs_mesh(in: MeshIn) -> MeshOut {
  let p = vec2<f32>((in.a_pos.x - mu.u_view.x) * mu.u_view.z, -(in.a_pos.y - mu.u_view.y) * mu.u_view.w);
  var out: MeshOut;
  out.pos = vec4<f32>(p, 0.0, 1.0);
  out.v_uv = in.a_uv;
  out.v_ndc = p;
  return out;
}

@fragment
fn fs_mesh(in: MeshOut) -> @location(0) vec4<f32> {
  let uv0 = vec2<f32>(in.v_uv.x, select(in.v_uv.y, 1.0 - in.v_uv.y, mu.u_flip.x > 0.5));
  var c = select(vec4<f32>(1.0), textureSampleLevel(u_t0, s_mesh, uv0, 0.0), mu.u_params.y > 0.5);
  c = vec4<f32>(c.rgb * mu.u_tint.rgb, c.a);
  let mode = mu.u_params.x;
  let alpha = mu.u_tint.a;
  if (mode > 1.5) {
    let a = c.a * alpha;
    return vec4<f32>(a, a, a, a);
  }
  var f: f32 = 1.0;
  let s1 = dot(mu.u_sel1, vec4<f32>(1.0));
  let s2 = dot(mu.u_sel2, vec4<f32>(1.0));
  if (s1 > 0.5 || s2 > 0.5) {
    let scr = vec2<f32>(in.v_ndc.x * 0.5 + 0.5, select(0.5 - in.v_ndc.y * 0.5, in.v_ndc.y * 0.5 + 0.5, mu.u_flip.y > 0.5));
    let m = textureSampleLevel(u_t1, s_mesh, clamp(scr, vec2<f32>(0.0), vec2<f32>(1.0)), 0.0);
    if (s1 > 0.5) { f = f * dot(m, mu.u_sel1); }
    if (s2 > 0.5) { f = f * dot(m, mu.u_sel2); }
  }
  c = c * (alpha * f);
  if (mode > 0.5) {
    return vec4<f32>(vec3<f32>(1.0 - c.a) + c.rgb, 1.0);
  }
  return c;
}
`,Bs=`
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var src_smp: sampler;

struct MipOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_mip(@builtin(vertex_index) vid: u32) -> MipOut {
  var p = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  let xy = p[vid];
  var out: MipOut;
  out.pos = vec4<f32>(xy, 0.0, 1.0);
  out.uv = vec2<f32>(xy.x * 0.5 + 0.5, 0.5 - xy.y * 0.5);
  return out;
}

@fragment
fn fs_mip(in: MipOut) -> @location(0) vec4<f32> {
  return textureSample(src_tex, src_smp, in.uv);
}
`,Ns=`
struct BlitUniforms {
  offset: vec2<i32>,
  _pad: vec2<i32>,
};
@group(0) @binding(0) var<uniform> bu: BlitUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;

@vertex
fn vs_blit(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

@fragment
fn fs_blit(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  return textureLoad(u_src, vec2<i32>(fc.xy) + bu.offset, 0);
}
`,Vs=`
struct CullUniforms {
  first_inst: u32,
  count: u32,
  wg_count: u32,
  cull_base: u32,
  indirect_slot: u32,
  wg_base: u32,
  vp_w: f32,
  vp_h: f32,
  scale: f32,
  cut_x0: f32,
  cut_y0: f32,
  cut_x1: f32,
  cut_y1: f32,
  _pad0: u32,
  _pad1: u32,
  _pad2: u32,
};

struct CullInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: CullUniforms;
@group(0) @binding(1) var<storage, read> insts: array<CullInst>;
@group(0) @binding(2) var<storage, read_write> wg_counts: array<u32>;
@group(0) @binding(3) var<storage, read_write> wg_offsets: array<u32>;
@group(0) @binding(4) var<storage, read_write> indirect_buf: array<u32>;
@group(0) @binding(5) var<storage, read_write> cull_idx: array<u32>;

var<workgroup> wg_scan: array<u32, 256>;

fn cull_rot_pt(pt: vec2<f32>, piv: vec2<f32>, cs: f32, sn: f32) -> vec2<f32> {
  let d = pt - piv;
  return piv + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
}

fn cull_is_visible(inst: CullInst) -> bool {
  let kind = i32(floor(inst.p.y + 0.5));
  var grow: f32 = 2.0;
  if (kind == 2) {
    grow = abs(inst.p.w) * 3.0 + 4.0;
  } else if (kind != 0 && kind != 1 && kind != 3 && kind != 4 && kind != 11 && kind != 16) {
    return true;
  }
  let a_clip = inst.clip;
  if (a_clip.z < a_clip.x || a_clip.w < a_clip.y) {
    return false;
  }
  let rlo = min(inst.rect.xy, inst.rect.xy + inst.rect.zw);
  let rhi = max(inst.rect.xy, inst.rect.xy + inst.rect.zw);
  let p0 = rlo - vec2<f32>(grow);
  let p1 = rhi + vec2<f32>(grow);
  var qlo = p0;
  var qhi = p1;
  if (inst.rot.x != 0.0) {
    let cs = cos(inst.rot.x);
    let sn = sin(inst.rot.x);
    let piv = inst.rot.yz;
    let c0 = cull_rot_pt(vec2<f32>(p0.x, p0.y), piv, cs, sn);
    let c1 = cull_rot_pt(vec2<f32>(p1.x, p0.y), piv, cs, sn);
    let c2 = cull_rot_pt(vec2<f32>(p0.x, p1.y), piv, cs, sn);
    let c3 = cull_rot_pt(vec2<f32>(p1.x, p1.y), piv, cs, sn);
    qlo = min(min(c0, c1), min(c2, c3));
    qhi = max(max(c0, c1), max(c2, c3));
  }
  let ep = 1.0 / max(u.scale, 0.25) + 2.0;
  let use_screen_clip = inst.rot.x != 0.0 && inst.rot.w > 0.5;
  let clip_lo = select(p0, qlo, use_screen_clip);
  let clip_hi = select(p1, qhi, use_screen_clip);
  if (clip_hi.x < a_clip.x - ep || clip_lo.x > a_clip.z + ep ||
      clip_hi.y < a_clip.y - ep || clip_lo.y > a_clip.w + ep) {
    return false;
  }
  if (qhi.x < u.cut_x0 - ep || qlo.x > u.cut_x1 + ep ||
      qhi.y < u.cut_y0 - ep || qlo.y > u.cut_y1 + ep) {
    return false;
  }
  if (inst.rot.x == 0.0) {
    let rc = inst.rc;
    if (max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0) {
      let r_hi = max(inst.rclip.zw, inst.rclip.xy);
      if (qhi.x < inst.rclip.x - ep || qlo.x > r_hi.x + ep ||
          qhi.y < inst.rclip.y - ep || qlo.y > r_hi.y + ep) {
        return false;
      }
    }
  }
  return true;
}

fn cull_wg_exclusive_scan(lid: u32, val: u32) -> u32 {
  wg_scan[lid] = val;
  workgroupBarrier();
  for (var step: u32 = 1u; step < 256u; step = step << 1u) {
    var add_val: u32 = 0u;
    if (lid >= step) {
      add_val = wg_scan[lid - step];
    }
    workgroupBarrier();
    wg_scan[lid] = wg_scan[lid] + add_val;
    workgroupBarrier();
  }
  return wg_scan[lid] - val;
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_count(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let gid = wg_id.x * 256u + lid.x;
  var vis: u32 = 0u;
  if (gid < u.count) {
    if (cull_is_visible(insts[u.first_inst + gid])) {
      vis = 1u;
    }
  }
  let _ex = cull_wg_exclusive_scan(lid.x, vis);
  if (lid.x == 255u) {
    wg_counts[u.wg_base + wg_id.x] = wg_scan[255u];
  }
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_scan(@builtin(local_invocation_id) lid: vec3<u32>) {
  var c: u32 = 0u;
  if (lid.x < u.wg_count) {
    c = wg_counts[u.wg_base + lid.x];
  }
  let ex = cull_wg_exclusive_scan(lid.x, c);
  if (lid.x < u.wg_count) {
    wg_offsets[u.wg_base + lid.x] = ex;
  }
  if (lid.x == 255u) {
    let base = u.indirect_slot * 4u;
    indirect_buf[base + 0u] = 6u;
    indirect_buf[base + 1u] = wg_scan[255u];
    indirect_buf[base + 2u] = 0u;
    indirect_buf[base + 3u] = 0u;
  }
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_scatter(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let gid = wg_id.x * 256u + lid.x;
  var vis: u32 = 0u;
  if (gid < u.count) {
    if (cull_is_visible(insts[u.first_inst + gid])) {
      vis = 1u;
    }
  }
  let local_off = cull_wg_exclusive_scan(lid.x, vis);
  if (vis != 0u) {
    let out_i = u.cull_base + wg_offsets[u.wg_base + wg_id.x] + local_off;
    cull_idx[out_i] = u.first_inst + gid;
  }
}
`,Ks=`
override ONE_KIND: i32 = -1;
override SHORT_CLIP: bool = false;
override USE_CULL_IDX: bool = false;

struct FrameUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};

struct Inst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: FrameUniforms;
@group(0) @binding(1) var<storage, read> insts: array<Inst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

@group(1) @binding(0) var u_img: texture_2d<f32>;
@group(1) @binding(1) var s_img: sampler;

struct VsOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rot: vec4<f32>,
  @location(1) @interpolate(flat) v_rect: vec4<f32>,
  @location(2) @interpolate(flat) v_packed: vec4<f32>,
  @location(3) @interpolate(flat) v_color: vec4<f32>,
  @location(4) @interpolate(flat) v_c2: vec4<f32>,
  @location(5) @interpolate(flat) v_clip: vec4<f32>,
  @location(6) @interpolate(flat) v_pad: vec4<f32>,
  @location(7) @interpolate(flat) v_rc: vec4<f32>,
  @location(8) @interpolate(flat) v_rr: vec4<f32>,
  @location(9) @interpolate(flat) v_oclip: vec4<f32>,
  @location(10) @interpolate(flat) v_orc: vec4<f32>,
  @location(11) @interpolate(flat) v_rs_ors: vec4<u32>,
  @location(12) @interpolate(flat) v_rclip: vec4<f32>,
  @location(13) v_ramp: vec4<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> VsOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  let corner = corners[vid];
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_p = inst.p;
  let a_color = inst.color;
  let a_c2 = inst.c2;
  let a_clip = inst.clip;
  let a_pad = inst.pad;
  let a_rc = inst.rc;
  let a_rs = inst.rs;
  let a_rot = inst.rot;
  let a_rr = inst.rr;
  let a_oclip = inst.oclip;
  let a_orc = inst.orc;
  let a_ors = inst.ors;
  let a_fade = inst.fade;
  let a_fadex = inst.fadex;
  let a_rclip = inst.rclip;

  let kind = i32(floor(a_p.y + 0.5));
  var grow: f32 = 0.0;
  if (kind == 2) {
    grow = a_p.w * 3.0 + 2.0;
  } else if (kind == 0 || kind == 4 || kind == 16) {
    grow = 1.0;
  }
  let pos = a_rect.xy - vec2<f32>(grow) + corner * (a_rect.zw + vec2<f32>(2.0 * grow));
  var at = pos;
  // The unused pivot carries the pixel origin, rounded before fragment subtraction.
  var vrot = vec4<f32>(0.0, 0.0, a_rect.xy * u.scale);
  if (a_rot.x != 0.0) {
    let cs = cos(a_rot.x);
    let sn = sin(a_rot.x);
    let d = pos - a_rot.yz;
    at = a_rot.yz + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
    let k = select(1.0, 2.0, a_rot.w > 0.5);
    vrot = vec4<f32>(cs * k, sn * k, a_rot.y, a_rot.z);
  }
  let rel = at - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var rc = a_rc;
  var orc = a_orc;
  var off_clip = false;
  if (a_rot.x == 0.0) {
    let p0 = a_rect.xy - vec2<f32>(grow);
    let p1 = a_rect.xy + a_rect.zw + vec2<f32>(grow);
    let qlo = min(p0, p1);
    let qhi = max(p0, p1);
    let ep = 1.0 / max(u.scale, 0.25) + 0.5;
    let rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
    let r_hi = max(a_rclip.zw, a_rclip.xy);
    if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
        qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
        qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
        (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
      off_clip = true;
    } else {
      if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
          qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
          qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
        let lim = rc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_rs)) + vec4<f32>(1.0);
        if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) { rc.x = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) { rc.y = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) { rc.z = 0.0; }
        if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) { rc.w = 0.0; }
      }
      if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
          max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
          qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
          qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
        let olim = orc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_ors)) + vec4<f32>(1.0);
        if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) { orc.x = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) { orc.y = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) { orc.z = 0.0; }
        if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) { orc.w = 0.0; }
      }
    }
  }

  var out: VsOut;
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rot = vrot;
  var vp = a_p;
  var vpad = a_pad;
  if (kind == 1) { vp.w = a_p.x; }
  if (kind == 1 || kind == 3 || kind == 11) { vp.x = a_rot.x; }
  if (kind == 4 && a_pad.z > 0.5) { vpad.x = a_rot.w; }
  let fade_mask = select(0.0, 1.0, a_fadex.y < 0.0) + select(0.0, 2.0, a_fade.y < 0.0)
                + select(0.0, 4.0, a_fadex.w < 0.0) + select(0.0, 8.0, a_fade.w < 0.0);
  vp.y = vp.y + fade_mask * 32.0;

  out.v_rect = a_rect;
  out.v_packed = vp;
  out.v_color = a_color;
  out.v_c2 = a_c2;
  out.v_clip = a_clip;
  out.v_pad = vpad;
  out.v_rc = rc;
  out.v_oclip = a_oclip;
  out.v_orc = orc;
  out.v_rs_ors = vec4<u32>(
    pack2x16snorm(vec2<f32>(a_rs.x, a_ors.x)),
    pack2x16snorm(vec2<f32>(a_rs.y, a_ors.y)),
    pack2x16snorm(vec2<f32>(a_rs.z, a_ors.z)),
    pack2x16snorm(vec2<f32>(a_rs.w, a_ors.w))
  );
  out.v_rclip = a_rclip;
  out.v_rr = a_rr;
  let cq = select(pos, at, a_rot.w > 0.5);
  out.v_ramp = vec4<f32>(
    select(2.0, (cq.x - a_fadex.x) / abs(a_fadex.y), a_fadex.y != 0.0),
    select(2.0, (cq.y - a_fade.x) / abs(a_fade.y), a_fade.y != 0.0),
    select(2.0, (a_fadex.z - cq.x) / abs(a_fadex.w), a_fadex.w != 0.0),
    select(2.0, (a_fade.z - cq.y) / abs(a_fade.w), a_fade.w != 0.0)
  );
  return out;
}

${Yl}

fn clip_cover(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  let d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / sc);
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

fn mb_dither(px: vec2<f32>) -> f32 {
  let x = u32(i32(floor(px.x)) & 7);
  let y = u32(i32(floor(px.y)) & 7) ^ x;
  let m = ((y & 1u) << 5u) | ((x & 1u) << 4u) | ((y & 2u) << 2u) | ((x & 2u) << 1u) | ((y & 4u) >> 1u) | ((x & 4u) >> 2u);
  return f32(m) / 64.0 - 63.0 / 128.0;
}

fn mb_erf(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  var t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  t = t * t;
  return s - s / (t * t);
}

fn mb_shadow_row(x: f32, y: f32, sigma: f32, r: f32, hs: vec2<f32>) -> f32 {
  let delta = min(hs.y - r - abs(y), 0.0);
  let curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
  let k = 0.7071067811865476 / sigma;
  return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
}

fn mb_shadow(p: vec2<f32>, hs: vec2<f32>, r: f32, sigma: f32) -> f32 {
  let rr = min(abs(r), min(hs.x, hs.y));
  let lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let st = (hi - lo) / 4.0;
  var y = lo + st * 0.5;
  var v: f32 = 0.0;
  for (var i = 0; i < 4; i = i + 1) {
    let g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
    v = v + mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
    y = y + st;
  }
  return v;
}

fn notch_cut(d: f32, p: vec2<f32>, r: vec4<f32>, pad: vec4<f32>) -> f32 {
  if (pad.z <= 0.0) { return d; }
  let b = pad.z - length(p - vec2<f32>(r.x + r.z * 0.5, r.y + pad.y));
  let f = max(pad.w, 0.0);
  let uu = max(vec2<f32>(f + d, f + b), vec2<f32>(0.0));
  return min(-f, max(d, b)) + length(uu);
}

fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}

struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};

fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}

fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  let rmin = min(rate.x, rate.y);
  let mips = max(u.img_mips, 1);
  let L = select(0, min(i32(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1), mips > 1 && rmin > 2.0);
  let msz = vec2<f32>(textureDimensions(u_img, L));
  let s = vec2<f32>(length(dudx * msz), length(dudy * msz));
  if (max(s.x, s.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0));
  let cy = mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0));
  var c = vec4<f32>(0.0);
  let lv = f32(L);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), lv) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
  var v_p = in.v_packed;
  let fade_mask = select(floor(in.v_packed.y / 32.0), 0.0, SHORT_CLIP);
  if (!SHORT_CLIP) {
    v_p.y = v_p.y - fade_mask * 32.0;
  }

  let at_p = in.pos.xy / u.scale + u.origin;
  let axis_aligned = all(in.v_rot.xy == vec2<f32>(0.0));
  let screen_px = in.pos.xy + u.origin * u.scale;
  let local_px = screen_px - in.v_rot.zw;
  let size_px = in.v_rect.zw * u.scale;
  var p = at_p;
  var cp = at_p;
  var dpdx_p = vec2<f32>(1.0 / u.scale, 0.0);
  var dpdy_p = vec2<f32>(0.0, 1.0 / u.scale);
  if (!SHORT_CLIP) {
    let rl = dot(in.v_rot.xy, in.v_rot.xy);
    if (rl > 0.5) {
      let cs = select(in.v_rot.xy, in.v_rot.xy * 0.5, rl > 2.0);
      let d = at_p - in.v_rot.zw;
      p = in.v_rot.zw + vec2<f32>(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = select(p, at_p, rl > 2.0);
      dpdx_p = vec2<f32>(cs.x, -cs.y) / u.scale;
      dpdy_p = vec2<f32>(cs.y, cs.x) / u.scale;
    }
  }

  if (cp.x < in.v_clip.x || cp.y < in.v_clip.y || cp.x > in.v_clip.z || cp.y > in.v_clip.w) {
    discard;
  }
  var cover: f32 = 1.0;
  if (!SHORT_CLIP) {
    let sm0 = unpack2x16snorm(in.v_rs_ors.x);
    let sm1 = unpack2x16snorm(in.v_rs_ors.y);
    let sm2 = unpack2x16snorm(in.v_rs_ors.z);
    let sm3 = unpack2x16snorm(in.v_rs_ors.w);
    let v_rs = vec4<f32>(sm0.x, sm1.x, sm2.x, sm3.x);
    let v_ors = vec4<f32>(sm0.y, sm1.y, sm2.y, sm3.y);
    if (max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0) {
      cover = clip_cover(cp, in.v_rclip, in.v_rc, v_rs, u.scale);
      if (cover <= 0.0) { discard; }
    }
    let orc_pos = max(max(in.v_orc.x, in.v_orc.y), max(in.v_orc.z, in.v_orc.w)) > 0.0;
    let orc_neg = !orc_pos && (min(min(in.v_orc.x, in.v_orc.y), min(in.v_orc.z, in.v_orc.w)) < 0.0);
    if ((ONE_KIND < 0 || ONE_KIND == 4) && orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      let center = 0.5 * (in.v_oclip.xy + in.v_oclip.zw);
      let core_r = -in.v_orc.x;
      let band_w = max(core_r * (-v_ors.x), 1.0 / u.scale);
      let t = clamp((length(cp - center) - core_r) / band_w, 0.0, 1.0);
      var cov = t * t * (3.0 - 2.0 * t);
      if (t > 0.0 && t < 1.0) {
        let px = at_p * u.scale;
        let guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
        cov = cov + mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
      cover = cover * cov;
      if (cover <= 0.0) { discard; }
    } else if (orc_pos || orc_neg) {
      let oc = clip_cover(cp, in.v_oclip, select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale);
      cover = cover * select(1.0 - oc, oc, orc_pos);
      if (cover <= 0.0) { discard; }
    }
  }

  let kind = select(i32(floor(v_p.y + 0.5)), ONE_KIND, ONE_KIND >= 0);
  if (!SHORT_CLIP) {
    var ramp = clamp(in.v_ramp, vec4<f32>(0.0), vec4<f32>(1.0));
    let fm = i32(fade_mask);
    let eased = vec4<bool>((fm & 1) != 0, (fm & 2) != 0, (fm & 4) != 0, (fm & 8) != 0);
    var in_smooth = false;
    if (any(eased)) {
      in_smooth = any(select(vec4<f32>(1.0), ramp, eased) < vec4<f32>(1.0));
      let rq = vec4<f32>(1.0) - ramp;
      ramp = select(ramp, vec4<f32>(1.0) - rq * rq * rq * (vec4<f32>(4.0) - 3.0 * rq), eased);
    }
    var fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
    if (fade_r <= 0.0) { discard; }
    let dk = i32(floor(v_p.y + 0.5));
    if (in_smooth && (dk == 0 || dk == 4)) {
      let px = at_p * u.scale;
      let guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
      fade_r = fade_r + mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    cover = cover * fade_r;
    if (cover <= 0.0) { discard; }
  }

  let col = in.v_color;
  var o = vec4<f32>(0.0);

  if (kind == 1 || kind == 3 || kind == 11) {
    let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
    let r0 = in.v_rect.xy * u.scale;
    let r0i = floor(r0 + vec2<f32>(0.5));
    let exact = (v_p.x == 0.0) && (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
    let local_glyph = u.opt_f.y > 0.0 && axis_aligned && (kind == 1 || kind == 3);
    let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, local_glyph) * in.v_c2.zw,
        floor(select(p * u.scale, screen_px, local_glyph) - r0i) + vec2<f32>(0.5), exact);
    let layer = max(floor(in.v_c2.y / ${ot}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${ot}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${ot}.0;
    let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
    if (kind == 1 && i32(floor(v_p.y + 0.5)) == 1 && v_p.w > 0.5) {
      let gt = clamp(select((p.x - in.v_rect.x) / max(in.v_rect.z, 1e-6), local_px.x / max(size_px.x, 1e-6), local_glyph), 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      o = mix(c0, c1, gt) * t.a;
      return o * cover;
    }
    if ((kind == 11 || i32(floor(v_p.y + 0.5)) == 11) && in.v_pad.w == 0.0 && (in.v_pad.y != 0.0 || in.v_pad.z != 0.0)) {
      let guv = (p - in.v_rect.xy) / max(in.v_rect.zw, vec2<f32>(1e-6));
      let gt = clamp(in.v_pad.x + guv.x * in.v_pad.y + guv.y * in.v_pad.z, 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      var gf = mix(c0, c1, gt);
      let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
      o = vec4<f32>(gfrgb, gf.a) * t.a;
      return o * cover;
    }
    o = select(t * col.a, vec4<f32>(col.rgb, 1.0) * (t.a * col.a), kind == 1 || kind == 11);
    return o * cover;
  }

  let hs = in.v_rect.zw * 0.5;
  let c = in.v_rect.xy + hs;
  let band = 1.0 + 2.0 / u.scale + select(max(v_p.z, 0.0), max(v_p.w, 0.5), kind == 2);
  let local_q = select(p - c, local_px / u.scale - hs,
      axis_aligned && (kind == 4 || (u.opt_f.y > 0.0 && (kind == 0 || kind == 2))));
  let rad = mb_corner_of(local_q, in.v_rr);
  var d = mb_sd_box(local_q, hs, rad, band);

  if (!SHORT_CLIP && kind == 0 && in.v_pad.w >= 0.0) {
    d = notch_cut(d, p, in.v_rect, in.v_pad);
  }

  if (ONE_KIND == 4) {
    let uv = in.v_c2.xy + clamp(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, axis_aligned), vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let extent = max(select(in.v_rect.zw, size_px, axis_aligned), vec2<f32>(1e-6));
    let dudx = select(dpdx_p, vec2<f32>(1.0, 0.0), axis_aligned) / extent * in.v_c2.zw;
    let dudy = select(dpdy_p, vec2<f32>(0.0, 1.0), axis_aligned) / extent * in.v_c2.zw;
    var pic = mb_sample_pic(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    var edge = clamp(0.5 - d * u.scale, 0.0, 1.0);
    if (in.v_pad.z > 0.5) {
      let size = in.v_rect.zw / in.v_c2.zw;
      let lo = in.v_rect.xy - in.v_c2.xy * size;
      let hi = lo + size;
      var a = lo - p;
      var b = p - hi;
      if (axis_aligned) {
        a = -in.v_c2.xy * size - local_px / u.scale;
        b = local_px / u.scale - (vec2<f32>(1.0) - in.v_c2.xy) * size;
      }
      if (in.v_c2.x >= 0.0) { a.x = -1e9; }
      if (in.v_c2.y >= 0.0) { a.y = -1e9; }
      if (in.v_c2.x + in.v_c2.z <= 1.0) { b.x = -1e9; }
      if (in.v_c2.y + in.v_c2.w <= 1.0) { b.y = -1e9; }
      let q = max(a, b);
      let pd = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
      pic = pic * (in.v_pad.w * clamp(0.5 - pd * u.scale, 0.0, 1.0));
      pic = pic + vec4<f32>(col.rgb * in.v_pad.y, in.v_pad.y) * (1.0 - pic.a);
      if (in.v_pad.x < 0.5 && max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) <= 0.0 &&
          max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0 &&
          all(in.v_clip.xy >= in.v_rect.xy) && all(in.v_clip.zw <= in.v_rect.xy + in.v_rect.zw)) {
        edge = 1.0;
      }
    } else if (in.v_pad.z < -0.5) {
      pic = vec4<f32>(col.rgb * pic.a, pic.a);
    } else if (v_p.z > 0.0) {
      let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
      let bc = vec4<f32>(col.rgb, 1.0) * in.v_pad.y;
      pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
    } else {
      pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
    if (in.v_c2.x < -0.5) {
      let q = local_q - in.v_c2.yz;
      let hh = max(hs - vec2<f32>(in.v_c2.w), vec2<f32>(0.0));
      let r0 = mb_corner_of(q, in.v_rr);
      let hr_abs = max(abs(r0) - in.v_c2.w, 0.0);
      let hr = select(hr_abs, -hr_abs, r0 < 0.0);
      let inb = clamp(0.5 - d * u.scale, 0.0, 1.0);
      let sa = select(
        max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u.scale, 0.0, 1.0), 0.0),
        inb * (1.0 - mb_shadow(q, hh, hr, v_p.w)),
        v_p.w > 0.0
      );
      o = vec4<f32>(col.rgb, 1.0) * (col.a * sa);
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
    return o * cover;
  }

  let a = clamp(0.5 - d * u.scale, 0.0, 1.0);
  if (kind == 16 && i32(floor(v_p.y + 0.5)) == 16) {
    let gd = in.v_pad.yz / max(length(in.v_pad.yz), 1e-6);
    let gt = clamp(dot(p - c, gd) / max(abs(in.v_rect.z * gd.x) + abs(in.v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
    let gf = mix(vec4<f32>(col.rgb, 1.0) * col.a, vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a, gt);
    let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
    o = vec4<f32>(gfrgb, gf.a) * a;
    return o * cover;
  }

  var fill = vec4<f32>(col.rgb, 1.0) * col.a;
  if (v_p.z > 0.0) {
    let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
    if (in.v_c2.a < 0.0) {
      let ra = min(-in.v_c2.a, 1.0);
      let denom = 1.0 - a * (1.0 - inner) * cover * ra;
      if (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) {
        o = fill * min((a * inner) / denom, 1.0 / cover);
      } else {
        o = vec4<f32>(0.0);
      }
      return o * cover;
    }
    let bc = vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a;
    fill = mix(bc, fill, inner);
  }
  o = fill * a;
  return o * cover;
}
`,Hs=`
override ONE_KIND: i32 = -1;
override SHORT_CLIP: bool = false;

struct FrameUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  glight: vec2<f32>,
  gb: vec4<f32>,
  map: vec4<f32>,
  uvc: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<i32>,
  shape: array<vec4<f32>, 8>,
  rad: array<vec4<f32>, 8>,
  ad_box: array<vec4<f32>, 16>,
};

struct Inst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: FrameUniforms;
@group(0) @binding(1) var<storage, read> insts: array<Inst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;

@group(1) @binding(0) var u_img: texture_2d<f32>;
@group(1) @binding(1) var s_img: sampler;

@group(2) @binding(0) var u_bd: texture_2d<f32>;
@group(2) @binding(1) var u_ad: texture_2d<f32>;
@group(2) @binding(2) var u_veil: texture_2d<f32>;
@group(2) @binding(3) var s_bd: sampler;

fn backdrop4(p: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(u_bd, s_bd, clamp(p * u.map.xy + u.map.zw, u.uvc.xy, u.uvc.zw), 0.0);
}
fn backdrop(p: vec2<f32>) -> vec3<f32> { return backdrop4(p).rgb; }
fn luma(c: vec3<f32>) -> f32 { return dot(c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn mb_ink_luma(c: vec3<f32>) -> f32 { return dot(c * c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn mb_srgb_to_lin(c: f32) -> f32 {
  return select(pow(max((c + 0.055) / 1.055, 0.0), 2.4), c / 12.92, c <= 0.04045);
}
fn mb_wcag_luma(c: vec3<f32>) -> f32 {
  return 0.2126 * mb_srgb_to_lin(c.r) + 0.7152 * mb_srgb_to_lin(c.g) + 0.0722 * mb_srgb_to_lin(c.b);
}
fn mb_lin_to_srgb(y_in: f32) -> f32 {
  let y = clamp(y_in, 0.0, 1.0);
  return select(1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055, 12.92 * y, y <= 0.0031308);
}
fn mb_bare_half(v: f32) -> vec2<f32> {
  let w = floor(v / 4096.0);
  return vec2<f32>(w, v - w * 4096.0);
}
fn mb_backdrop_wcag_range(c: vec2<f32>, h: vec2<f32>) -> vec3<f32> {
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0; var mx2: f32 = -1.0;
  var mn1: f32 = 2.0; var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let y = mb_wcag_luma(backdrop(vec2<f32>(px, py)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  return vec3<f32>((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
}
fn mb_bare_ink_for(rgb: vec3<f32>, Lbg: f32) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  if (ch > 0.08) { return rgb; }
  let origL = luma(rgb);
  let origY = mb_wcag_luma(rgb);
  let tgt = 4.65;
  var out_c: f32 = 0.0;
  if (Lbg >= 0.1792) {
    let pref = select(clamp(1.0 - origL, 0.02, 0.45), origL, origL < 0.5);
    let y_pref = select(mb_srgb_to_lin(pref), origY, origL < 0.5);
    let y_max = max(0.0, (Lbg + 0.05) / tgt - 0.05);
    if (origL < 0.5 && origY <= y_max) { return rgb; }
    out_c = mb_lin_to_srgb(min(y_pref, y_max));
  } else {
    let pref = select(clamp(1.06 - origL, 0.55, 0.98), origL, origL >= 0.5);
    let y_pref = select(mb_srgb_to_lin(pref), origY, origL >= 0.5);
    let y_min = min(1.0, tgt * (Lbg + 0.05) - 0.05);
    if (origL >= 0.5 && origY >= y_min) { return rgb; }
    out_c = mb_lin_to_srgb(max(y_pref, y_min));
  }
  return vec3<f32>(out_c);
}
fn mb_bare_adaptive_ink_at(rgb: vec3<f32>, ac: vec2<f32>, h: vec2<f32>) -> vec3<f32> {
  return mb_bare_ink_for(rgb, mb_backdrop_wcag_range(ac, max(h, vec2<f32>(1.0))).x);
}
fn mb_bare_ink_held(rgb: vec3<f32>, ac: vec2<f32>, h: vec2<f32>, st: vec4<f32>) -> vec3<f32> {
  if (st.a < 0.5) { return mb_bare_adaptive_ink_at(rgb, ac, h); }
  let bg = mb_backdrop_wcag_range(ac, max(h, vec2<f32>(1.0))).x;
  return mix(mb_bare_ink_for(rgb, min(bg, 0.1791)), mb_bare_ink_for(rgb, max(bg, 0.1792)), st.g);
}
fn mb_bare_state(pz: f32) -> vec4<f32> {
  if (pz < 0.0) { return textureLoad(u_veil, vec2<i32>(i32(-pz + 0.5) - 1, 0), 0); }
  return vec4<f32>(0.0);
}
fn mb_backdrop_luma_rect(c: vec2<f32>, h: vec2<f32>, hole_y: f32) -> f32 {
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0; var mx2: f32 = -1.0;
  var mn1: f32 = 2.0; var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let smp = backdrop4(vec2<f32>(px, py));
      let a = select(1.0, clamp(smp.a, 0.0, 1.0), u.opt_f.x > 0.5);
      let y = mb_ink_luma(clamp(smp.rgb + vec3<f32>((1.0 - a) * hole_y), vec3<f32>(0.0), vec3<f32>(1.0)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  return (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
}
fn mb_unpack16(rg: vec2<f32>) -> f32 {
  let hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
  let lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
  return (hi * 256.0 + lo) / 65535.0;
}
fn ad_sample_ink(ac: vec2<f32>, self_c: vec2<f32>, fallback_r: f32, prefer_dark: bool) -> vec4<f32> {
  let ad_n = u.opt_i.y;
  let ad_cur = u.opt_i.z;
  if (ad_n > 0) {
    var best: i32 = -1;
    var best_score: i32 = -1;
    var best_d: f32 = 1e9;
    var best_px = vec4<f32>(0.0);
    for (var i = 0; i < 16; i = i + 1) {
      if (i >= ad_n) { break; }
      let box = u.ad_box[i];
      let d = length(ac - box.xy);
      if (d <= 2.0) {
        let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
        let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
        let slot_dark = (code >= 48 && code <= 95);
        let in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
        let in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
        let in_cur = ((ad_cur & (1 << u32(i))) != 0);
        let score = select(select(0, 4, in_box), 8, in_strict) + select(0, 2, in_cur) + select(0, 1, slot_dark == prefer_dark);
        if (score > best_score || (score == best_score && d < best_d)) {
          best = i; best_score = score; best_d = d; best_px = px;
        }
      }
    }
    if (best < 0) {
      best_score = -1;
      best_d = 1e9;
      for (var i = 0; i < 16; i = i + 1) {
        if (i >= ad_n) { break; }
        let box = u.ad_box[i];
        let diff = abs(ac - box.xy);
        if (diff.x <= box.z + 2.0 && diff.y <= box.w + 2.0) {
          let d = length(diff);
          let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
          let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          let slot_dark = (code >= 48 && code <= 95);
          let in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
          let in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
          let in_cur = ((ad_cur & (1 << u32(i))) != 0);
          let score = select(select(0, 4, in_box), 8, in_strict) + select(0, 2, in_cur) + select(0, 1, slot_dark == prefer_dark);
          if (score > best_score || (score == best_score && d < best_d)) {
            best = i; best_score = score; best_d = d; best_px = px;
          }
        }
      }
    }
    if (best >= 0) {
      return vec4<f32>(mb_unpack16(best_px.rg), best_px.a, best_px.b, 1.0);
    }
  }
  let bgL = mb_backdrop_luma_rect(ac, vec2<f32>(max(fallback_r, 1.0)), select(1.0, 0.0, prefer_dark));
  let fbLatch = select(0.0, 64.0 / 255.0, prefer_dark);
  return vec4<f32>(1.0 - smoothstep(0.06, 0.34, bgL), bgL, fbLatch, 0.0);
}
fn mb_adaptive_ink_at(rgb: vec3<f32>, ac: vec2<f32>, fallback_r: f32, rect: vec4<f32>) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  let origL = luma(rgb);
  if (ch > 0.08) { return rgb; }
  let cap = ad_sample_ink(ac, rect.xy + rect.zw * 0.5, fallback_r, origL >= 0.5);
  let capsuleDarkT = cap.x;
  let capsuleBgL = cap.y;
  let capsuleLatch = cap.z;
  let code = i32(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
  if (origL >= 0.5) {
    if (cap.w < 0.5) { return rgb; }
    if (code < 48 || code > 95) { return rgb; }
    let liftW = smoothstep(0.03, 0.08, capsuleBgL);
    return mix(rgb, max(rgb, vec3<f32>(0.95)), liftW);
  }
  if (code >= 160) {
    let inkT = smoothstep(0.0, 1.0, capsuleDarkT);
    let lightL = clamp(1.06 - origL, 0.68, 0.98);
    return mix(rgb, vec3<f32>(lightL), inkT);
  }
  if (origL > 0.16) {
    let darkT = smoothstep(0.0, 1.0, capsuleDarkT);
    return mix(rgb, min(rgb, vec3<f32>(0.20)), darkT);
  }
  return rgb;
}
fn ad_sample(ac: vec2<f32>, fallback_r: f32, is_dark_glass: bool, tint_a: f32) -> vec2<f32> {
  let ad_n = u.opt_i.y;
  if (ad_n > 0) {
    var best: i32 = -1;
    var best_d: f32 = 1e9;
    var best_px = vec4<f32>(0.0);
    for (var i = 0; i < 16; i = i + 1) {
      if (i >= ad_n) { break; }
      let d = length(ac - u.ad_box[i].xy);
      if (d <= 2.0 && d < best_d) {
        let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
        let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
        let slot_dark = (code >= 48 && code <= 95);
        if (slot_dark != is_dark_glass) { continue; }
        best = i; best_d = d; best_px = px;
      }
    }
    if (best < 0) {
      best_d = 1e9;
      for (var i = 0; i < 16; i = i + 1) {
        if (i >= ad_n) { break; }
        let diff = abs(ac - u.ad_box[i].xy);
        if (diff.x <= u.ad_box[i].z + 2.0 && diff.y <= u.ad_box[i].w + 2.0) {
          let d = length(diff);
          if (d < best_d) {
            let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
            let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
            let slot_dark = (code >= 48 && code <= 95);
            if (slot_dark != is_dark_glass) { continue; }
            best = i; best_d = d; best_px = px;
          }
        }
      }
    }
    if (best >= 0) {
      return vec2<f32>(mb_unpack16(best_px.rg), 1.0);
    }
  }
  let bgL = mb_backdrop_luma_rect(ac, vec2<f32>(max(fallback_r, 1.0)), select(1.0, 0.0, is_dark_glass));
  let baseDens = mix(0.404, tint_a, smoothstep(0.405, 0.46, tint_a));
  let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
  if (is_dark_glass) { return vec2<f32>(smoothstep(0.08, 0.42, bgL) * (1.0 - extra), 0.0); }
  let c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
  let effBgL = c_eq * c_eq;
  return vec2<f32>((1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra), 0.0);
}

struct VsOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rot: vec4<f32>,
  @location(1) @interpolate(flat) v_rect: vec4<f32>,
  @location(2) @interpolate(flat) v_packed: vec4<f32>,
  @location(3) @interpolate(flat) v_color: vec4<f32>,
  @location(4) @interpolate(flat) v_c2: vec4<f32>,
  @location(5) @interpolate(flat) v_clip: vec4<f32>,
  @location(6) @interpolate(flat) v_pad: vec4<f32>,
  @location(7) @interpolate(flat) v_rc: vec4<f32>,
  @location(8) @interpolate(flat) v_rr: vec4<f32>,
  @location(9) @interpolate(flat) v_oclip: vec4<f32>,
  @location(10) @interpolate(flat) v_orc: vec4<f32>,
  @location(11) @interpolate(flat) v_rs_ors: vec4<u32>,
  @location(12) @interpolate(flat) v_rclip: vec4<f32>,
  @location(13) v_ramp: vec4<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> VsOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  let corner = corners[vid];
  let inst = insts[inst_i];
  let a_rect = inst.rect;
  let a_p = inst.p;
  let a_color = inst.color;
  let a_c2 = inst.c2;
  let a_clip = inst.clip;
  let a_pad = inst.pad;
  let a_rc = inst.rc;
  let a_rs = inst.rs;
  let a_rot = inst.rot;
  let a_rr = inst.rr;
  let a_oclip = inst.oclip;
  let a_orc = inst.orc;
  let a_ors = inst.ors;
  let a_fade = inst.fade;
  let a_fadex = inst.fadex;
  let a_rclip = inst.rclip;

  let kind = i32(floor(a_p.y + 0.5));
  let merged_liquid = (kind == 6) && (a_pad.w > 0.0);
  let tail_05 = (kind == 0 || kind == 5) && (a_pad.w < -0.5) && (a_pad.w > -2.5) && (a_pad.y == 0.0) && (a_pad.z == 0.0);
  var grow: f32 = 0.0;
  if (kind == 2) {
    grow = a_p.w * 3.0 + 2.0;
  } else if (kind == 6 && a_pad.w <= 0.0) {
    grow = select(2.0, 9.0, a_pad.w < -0.5);
  } else if (tail_05) {
    grow = 9.0;
  } else if (kind == 0 || kind == 4 || kind == 5 || kind == 8 || kind == 9 || kind == 16) {
    grow = 1.0;
  }
  var pos = a_rect.xy - vec2<f32>(grow) + corner * (a_rect.zw + vec2<f32>(2.0 * grow));
  if (merged_liquid) {
    pos = mix(u.gb.xy, u.gb.zw, corner);
  }
  var at = pos;
  // The unused pivot carries the pixel origin, rounded before fragment subtraction.
  var vrot = vec4<f32>(0.0, 0.0, a_rect.xy * u.scale);
  var pw: f32 = 1.0;
  var pq = vec2<f32>(0.0);
  if (kind == 17) {
    if (vid == 0u) {
      at = a_rot.xy;
      pw = max(a_fade.x, 1e-4);
    } else if (vid == 1u || vid == 4u) {
      at = a_rot.zw;
      pw = max(a_fade.y, 1e-4);
    } else if (vid == 2u || vid == 3u) {
      at = a_rr.xy;
      pw = max(a_fade.z, 1e-4);
    } else {
      at = a_rr.zw;
      pw = max(a_fade.w, 1e-4);
    }
    let lpad = max(a_pad.y, 0.0);
    pq = vec2<f32>(-lpad, -lpad) + corner * (a_p.zw + vec2<f32>(2.0 * lpad));
  } else if (a_rot.x != 0.0) {
    let cs = cos(a_rot.x);
    let sn = sin(a_rot.x);
    let d = pos - a_rot.yz;
    at = a_rot.yz + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
    let k = select(1.0, 2.0, a_rot.w > 0.5);
    vrot = vec4<f32>(cs * k, sn * k, a_rot.y, a_rot.z);
  }
  let rel = at - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var rc = a_rc;
  var orc = a_orc;
  var off_clip = false;
  if (a_rot.x == 0.0 && kind != 17 && !merged_liquid) {
    let p0 = a_rect.xy - vec2<f32>(grow);
    let p1 = a_rect.xy + a_rect.zw + vec2<f32>(grow);
    let qlo = min(p0, p1);
    let qhi = max(p0, p1);
    let ep = 1.0 / max(u.scale, 0.25) + 0.5;
    let rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
    let r_hi = max(a_rclip.zw, a_rclip.xy);
    if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
        qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
        qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
        (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
      off_clip = true;
    } else {
      if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
          qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
          qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
        let lim = rc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_rs)) + vec4<f32>(1.0);
        if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) { rc.x = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) { rc.y = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) { rc.z = 0.0; }
        if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) { rc.w = 0.0; }
      }
      if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
          max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
          qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
          qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
        let olim = orc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_ors)) + vec4<f32>(1.0);
        if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) { orc.x = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) { orc.y = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) { orc.z = 0.0; }
        if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) { orc.w = 0.0; }
      }
    }
  }

  var out: VsOut;
  out.pos = select(vec4<f32>(ndc * pw, 0.0, pw), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rot = vrot;
  var vp = a_p;
  var vpad = a_pad;
  var vrr = a_rr;
  var vcol = a_color;
  if (kind == 1) { vp.w = a_p.x; }
  if (kind == 1 || kind == 3 || kind == 7 || kind == 11) { vp.x = a_rot.x; }
  if (kind == 4 && a_pad.z > 0.5) { vpad.x = a_rot.w; }
  if (vid == 0u || vid == 3u) {
    if ((ONE_KIND < 0 || ONE_KIND == 7) && kind == 7) {
      let rgb7 = select(
        mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect),
        mb_bare_ink_held(a_color.rgb, a_pad.yz, mb_bare_half(-a_pad.w), mb_bare_state(a_p.z)),
        a_pad.w < 0.0
      );
      vcol = vec4<f32>(rgb7, a_color.a);
    } else if ((ONE_KIND < 0 || ONE_KIND == 10 || ONE_KIND == 11 || ONE_KIND == 18) && (kind == 10 || kind == 11 || kind == 18)) {
      if (a_pad.w > 0.0) {
        vcol = vec4<f32>(mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect), a_color.a);
      } else if (a_pad.w < 0.0) {
        let off = select(vec2<f32>(0.0), a_p.zw, kind == 11 || kind == 18);
        vcol = vec4<f32>(mb_bare_adaptive_ink_at(a_color.rgb, a_rect.xy + a_rect.zw * 0.5 + off, vec2<f32>(max(-a_pad.w * 0.5, 1.0))), a_color.a);
      }
    } else if ((ONE_KIND < 0 || ONE_KIND == 0) && kind == 0 && a_pad.w < 0.0 && !tail_05) {
      var col0 = a_color;
      let ch = max(max(col0.r, col0.g), col0.b) - min(min(col0.r, col0.g), col0.b);
      let cap = ad_sample_ink(a_pad.yz, a_rect.xy + a_rect.zw * 0.5, -a_pad.w * 0.5, false);
      let code = i32(floor(clamp(cap.z, 0.0, 1.0) * 255.0 + 0.5));
      let darkT = select(0.0, cap.x, code >= 160);
      if (ch <= 0.08 && luma(col0.rgb) < 0.5) {
        col0 = vec4<f32>(mix(col0.rgb, vec3<f32>(1.0), darkT), mix(col0.a, select(min(col0.a * 1.45, 0.28), col0.a, col0.a >= 0.75), darkT));
      } else if (ch > 0.08 && luma(col0.rgb) < 0.35) {
        col0 = vec4<f32>(mix(col0.rgb, min(col0.rgb * 1.65 + vec3<f32>(0.28, 0.20, 0.18), vec3<f32>(1.0)), darkT), mix(col0.a, select(min(col0.a * 1.45, 0.36), col0.a, col0.a >= 0.75), darkT));
      }
      vcol = col0;
    } else if ((ONE_KIND < 0 || ONE_KIND == 6 || ONE_KIND == 13 || ONE_KIND == 20) && kind == 6 && a_c2.z < -0.5) {
      if (smoothstep(0.105, 0.305, a_color.a) > 0.0) {
        let is_dark_v = (luma(a_color.rgb) < 0.35);
        let merged_v = (ONE_KIND < 0 || ONE_KIND == 6) && (a_pad.w > 0.0);
        let ac = select(a_rect.xy + a_rect.zw * 0.5, (u.gb.xy + u.gb.zw) * 0.5, merged_v);
        let ar = select(max(min(a_rect.z, a_rect.w) * 0.5, 1.0), max(min(u.gb.z - u.gb.x, u.gb.w - u.gb.y) * 0.5, 1.0), merged_v) * 0.5;
        let ad = ad_sample(ac, ar, is_dark_v, a_color.a);
        vpad.x = ad.x;
        vp.y = 6.0 + ad.y * 0.25;
      }
    }
  }
  let fade_mask = select(0.0, 1.0, a_fadex.y < 0.0) + select(0.0, 2.0, a_fade.y < 0.0)
                + select(0.0, 4.0, a_fadex.w < 0.0) + select(0.0, 8.0, a_fade.w < 0.0);
  vp.y = vp.y + fade_mask * 32.0;

  out.v_rect = a_rect;
  out.v_packed = vp;
  out.v_color = vcol;
  out.v_c2 = a_c2;
  out.v_clip = a_clip;
  out.v_pad = vpad;
  out.v_rc = rc;
  out.v_oclip = a_oclip;
  out.v_orc = orc;
  out.v_rs_ors = vec4<u32>(
    pack2x16snorm(vec2<f32>(a_rs.x, a_ors.x)),
    pack2x16snorm(vec2<f32>(a_rs.y, a_ors.y)),
    pack2x16snorm(vec2<f32>(a_rs.z, a_ors.z)),
    pack2x16snorm(vec2<f32>(a_rs.w, a_ors.w))
  );
  out.v_rclip = a_rclip;
  if (kind == 17) {
    out.v_rr = a_fadex;
    out.v_ramp = vec4<f32>(pq, 0.0, 0.0);
  } else {
    out.v_rr = vrr;
    let cq = select(pos, at, a_rot.w > 0.5);
    out.v_ramp = vec4<f32>(
      select(2.0, (cq.x - a_fadex.x) / abs(a_fadex.y), a_fadex.y != 0.0),
      select(2.0, (cq.y - a_fade.x) / abs(a_fade.y), a_fade.y != 0.0),
      select(2.0, (a_fadex.z - cq.x) / abs(a_fadex.w), a_fadex.w != 0.0),
      select(2.0, (a_fade.z - cq.y) / abs(a_fade.w), a_fade.w != 0.0)
    );
  }
  return out;
}

fn mb_smoothness(r: f32, room: f32) -> f32 {
  if (r <= 0.0) { return 0.0; }
  return clamp((room - r) / (0.25 * r), 0.0, 1.0);
}

fn mb_capsule_room(ha: f32, rr: f32) -> f32 {
  return min((ha - rr) / (0.4 * rr), 1.0);
}

fn mb_capsule_ease(u_in: f32, k: f32) -> f32 {
  let u0 = 1.0 - 0.675 * k;
  let u1 = 1.0 + 0.4 * k;
  if (k <= 0.0 || u_in <= u0 || u_in >= u1) { return 0.0; }
  let h = u1 - u0;
  let t = (u_in - u0) / h;
  let t2 = t * t;
  let t3 = t2 * t;
  let t4 = t3 * t;
  let m = 1.0 - t;
  let m2 = m * m;
  let s = sqrt(u0 * (2.0 - u0));
  let v = 1.0 - u0;
  let s3 = s * s * s;
  let c0 = 1.0 - s;
  let c1 = -v / s * h;
  let c2 = h * h / s3;
  let c3 = -3.0 * v * h * h * h / (s3 * s * s);
  let w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
  let w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
  let w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
  let w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
  let eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
  let circ = select(0.0, 1.0 - sqrt(u_in * (2.0 - u_in)), u_in < 1.0);
  return eased - circ;
}

fn mb_corner_shape(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  let q = abs(p) - hs + vec2<f32>(R);
  let m = max(q, vec2<f32>(0.0));
  let l = length(m);
  if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) {
    return l + min(max(q.x, q.y), 0.0) - R;
  }
  let hi = max(m.x, m.y);
  let t = min(m.x, m.y) / hi;
  if (s >= 1.0) {
    let A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
    let B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
    return hi * A - R * B;
  }
  let n = 2.0 + 0.8284271247461903 * s;
  let tn1 = pow(t, n - 1.0);
  let tn = tn1 * t;
  let uu = pow(1.0 + tn, 1.0 / n);
  return (hi * uu - R) * (1.0 + tn) / (uu * sqrt(1.0 + tn1 * tn1));
}

fn mb_capsule_tail(along: f32, across: f32, ha: f32, hc: f32, rr: f32) -> f32 {
  let k = mb_capsule_room(ha, rr);
  let tight = 1.0 - mb_smoothness(rr, hc);
  if (k <= 0.0 || tight <= 0.0) { return 0.0; }
  let e = mb_capsule_ease((ha - along) / rr, k);
  if (e == 0.0) { return 0.0; }
  let qa = along - ha + rr;
  let qc = across - hc + rr;
  let ma = max(qa, 0.0);
  let mc = max(qc, 0.0);
  let l = sqrt(ma * ma + mc * mc);
  let n = select(select(0.0, 1.0, qc >= qa), mc / l, l > 0.0);
  return tight * e * rr * n;
}

fn mb_sd_corner(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  if (s < 0.0) { return mb_corner_shape(p, hs, r, 0.0, band); }
  let d = mb_corner_shape(p, hs, r, s, band);
  let rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  if (s >= 1.0 || rr <= 0.0) { return d; }
  let a = abs(p);
  return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
}

fn mb_corner_of(p: vec2<f32>, r: vec4<f32>) -> f32 {
  return select(select(r.z, r.y, p.y < 0.0), select(r.w, r.x, p.y < 0.0), p.x < 0.0);
}

fn mb_clip_corner(p: vec2<f32>, k: vec2<f32>, inward: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = r * (1.0 + 0.25 * max(s, 0.0));
  let hv = max(hs, vec2<f32>(R, R));
  return mb_sd_corner(max(hv - (p - k) * inward, vec2<f32>(0.0, 0.0)), hv, r, s, band);
}

fn mb_sd_clip(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, band: f32) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  let tl = p - c.xy;
  let br = c.zw - p;
  if (r.x > 0.0) {
    let lx = r.x * select(select(1.75, 1.25, s.x >= 1.0), 1.0, s.x < 0.0);
    if (tl.x < lx && tl.y < lx) { d = max(d, mb_clip_corner(p, c.xy, vec2<f32>(1.0, 1.0), hs, r.x, s.x, band)); }
  }
  if (r.y > 0.0) {
    let ly = r.y * select(select(1.75, 1.25, s.y >= 1.0), 1.0, s.y < 0.0);
    if (br.x < ly && tl.y < ly) { d = max(d, mb_clip_corner(p, c.zy, vec2<f32>(-1.0, 1.0), hs, r.y, s.y, band)); }
  }
  if (r.z > 0.0) {
    let lz = r.z * select(select(1.75, 1.25, s.z >= 1.0), 1.0, s.z < 0.0);
    if (br.x < lz && br.y < lz) { d = max(d, mb_clip_corner(p, c.zw, vec2<f32>(-1.0, -1.0), hs, r.z, s.z, band)); }
  }
  if (r.w > 0.0) {
    let lw = r.w * select(select(1.75, 1.25, s.w >= 1.0), 1.0, s.w < 0.0);
    if (tl.x < lw && br.y < lw) { d = max(d, mb_clip_corner(p, c.xw, vec2<f32>(1.0, -1.0), hs, r.w, s.w, band)); }
  }
  return d;
}

fn mb_sd_box(p: vec2<f32>, hs: vec2<f32>, r: f32, band: f32) -> f32 {
  let room = min(hs.x, hs.y);
  if (r < 0.0) { return mb_sd_corner(p, hs, min(-r, room), -1.0, band); }
  let rr = min(r, room);
  return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
}

fn clip_cover(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  let d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / sc);
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

fn mb_dither(px: vec2<f32>) -> f32 {
  let x = u32(i32(floor(px.x)) & 7);
  let y = u32(i32(floor(px.y)) & 7) ^ x;
  let m = ((y & 1u) << 5u) | ((x & 1u) << 4u) | ((y & 2u) << 2u) | ((x & 2u) << 1u) | ((y & 4u) >> 1u) | ((x & 4u) >> 2u);
  return f32(m) / 64.0 - 63.0 / 128.0;
}

fn mb_erf(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  var t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  t = t * t;
  return s - s / (t * t);
}

fn mb_shadow_row(x: f32, y: f32, sigma: f32, r: f32, hs: vec2<f32>) -> f32 {
  let delta = min(hs.y - r - abs(y), 0.0);
  let curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
  let k = 0.7071067811865476 / sigma;
  return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
}

fn mb_shadow(p: vec2<f32>, hs: vec2<f32>, r: f32, sigma: f32) -> f32 {
  let rr = min(abs(r), min(hs.x, hs.y));
  let lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let st = (hi - lo) / 4.0;
  var y = lo + st * 0.5;
  var v: f32 = 0.0;
  for (var i = 0; i < 4; i = i + 1) {
    let g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
    v = v + mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
    y = y + st;
  }
  return v;
}

fn mb_quad_edge(lp: vec2<f32>, a: vec2<f32>, b: vec2<f32>, aa: i32, sc: f32) -> f32 {
  let e = b - a;
  let len = length(e);
  if (len < 1e-6) { return 1.0; }
  let p = lp - a;
  let d = dot(p, vec2<f32>(e.y, -e.x)) / len;
  if (aa == 0) { return select(0.0, 1.0, d <= 0.0); }
  if (d <= 0.0) {
    let s = dot(p, e) / len;
    var dist = -d;
    if (s < 0.0) {
      dist = length(p);
    } else if (s > len) {
      dist = length(lp - b);
    }
    return clamp(0.5 + dist * sc, 0.0, 1.0);
  }
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

fn mb_quad_cover(lp: vec2<f32>, v0: vec2<f32>, v1: vec2<f32>, v2: vec2<f32>, v3: vec2<f32>, mask: i32, sc: f32) -> f32 {
  var c = mb_quad_edge(lp, v0, v1, mask & 1, sc);
  c = min(c, mb_quad_edge(lp, v1, v2, mask & 2, sc));
  c = min(c, mb_quad_edge(lp, v2, v3, mask & 4, sc));
  c = min(c, mb_quad_edge(lp, v3, v0, mask & 8, sc));
  return c;
}

fn notch_cut(d: f32, p: vec2<f32>, r: vec4<f32>, pad: vec4<f32>) -> f32 {
  if (pad.z <= 0.0) { return d; }
  let b = pad.z - length(p - vec2<f32>(r.x + r.z * 0.5, r.y + pad.y));
  let f = max(pad.w, 0.0);
  let uu = max(vec2<f32>(f + d, f + b), vec2<f32>(0.0));
  return min(-f, max(d, b)) + length(uu);
}

fn mb_cbez_dw(q: vec2<f32>, p0: vec2<f32>, p1: vec2<f32>, p2: vec2<f32>, p3: vec2<f32>, n: i32) -> vec2<f32> {
  var a = p0;
  var d2: f32 = 1e20;
  var w: f32 = 0.0;
  let inv_n = 1.0 / f32(n);
  for (var i = 1; i <= 12; i = i + 1) {
    if (i > n) { break; }
    let t = f32(i) * inv_n;
    let m = 1.0 - t;
    let m2 = m * m;
    let t2 = t * t;
    let b = (m2 * m) * p0 + (3.0 * m2 * t) * p1 + (3.0 * m * t2) * p2 + (t2 * t) * p3;
    let pa = q - a;
    let ba = b - a;
    let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
    let diff = pa - ba * h;
    d2 = min(d2, dot(diff, diff));
    if ((a.y > q.y) != (b.y > q.y)) {
      if (q.x < a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y)) { w = 1.0 - w; }
    }
    a = b;
  }
  return vec2<f32>(d2, w);
}

fn sd_bubble_shape(p: vec2<f32>, r: vec4<f32>, rad: vec4<f32>, pad_w: f32) -> f32 {
  if (r.z <= 0.0 || r.w <= 0.0) { return 1e6; }
  if (pad_w > -0.5) {
    let hs0 = r.zw * 0.5;
    return mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
  }
  let tail_side = select(-1.0, 1.0, pad_w > -1.5);
  let w = r.z;
  let h = r.w;
  let lp = vec2<f32>(select(r.x + w - p.x, p.x - r.x, tail_side > 0.0), p.y - r.y);
  let tl = select(rad.y, rad.x, tail_side > 0.0);
  let tr = select(rad.x, rad.y, tail_side > 0.0);
  let bl = select(rad.z, rad.w, tail_side > 0.0);
  let hs = vec2<f32>(w * 0.5, h * 0.5);
  let c = lp - hs;
  var r_quad: f32 = 0.0;
  if (c.x < 0.0 && c.y < 0.0) { r_quad = tl; }
  else if (c.x >= 0.0 && c.y < 0.0) { r_quad = tr; }
  else if (c.x < 0.0 && c.y >= 0.0) { r_quad = bl; }
  let d_smooth = mb_sd_box(c, hs, r_quad, 1e9);
  let ts = clamp(min(w, h) / 36.0, 0.55, 1.0);
  let q = (lp - vec2<f32>(w, h)) / ts;
  if (q.x <= -18.0 && d_smooth > 0.0) { return d_smooth; }
  if (q.x <= -36.0 || q.y <= -30.0) { return d_smooth; }
  if (d_smooth <= 0.0 && max(-18.0 - q.x, -11.5 - q.y) * ts >= -d_smooth) { return d_smooth; }
  let r0 = mb_cbez_dw(q, vec2<f32>(0.0, -11.5), vec2<f32>(0.0, -5.6), vec2<f32>(1.7, -2.2), vec2<f32>(4.45, -1.65), 12);
  let r1 = mb_cbez_dw(q, vec2<f32>(4.45, -1.65), vec2<f32>(5.48, -1.48), vec2<f32>(5.45, -0.15), vec2<f32>(4.05, 0.0), 6);
  let r2 = mb_cbez_dw(q, vec2<f32>(4.05, 0.0), vec2<f32>(0.8, 0.0), vec2<f32>(-4.2, -0.8), vec2<f32>(-7.5, -3.5), 10);
  let r3 = mb_cbez_dw(q, vec2<f32>(-7.5, -3.5), vec2<f32>(-10.5, -1.2), vec2<f32>(-13.8, 0.0), vec2<f32>(-18.0, 0.0), 10);
  let ud_t = sqrt(min(min(r0.x, r1.x), min(r2.x, r3.x)));
  if (q.x > -18.0 && q.y > -11.5) {
    let wsum = i32(r0.y + r1.y + r2.y + r3.y + 0.5);
    let in_core = (wsum == 1 || wsum == 3);
    let d_tail = select(ud_t, -ud_t, in_core) * ts;
    return max(d_tail, max(-lp.y, -lp.x));
  }
  if (d_smooth <= 0.0) { return max(d_smooth, -ud_t * ts); }
  if (q.x > 0.0) { return min(d_smooth, ud_t * ts); }
  return d_smooth;
}

fn mb_sd_quad_bezier(pos: vec2<f32>, A: vec2<f32>, B: vec2<f32>, C: vec2<f32>) -> f32 {
  let a = B - A;
  let b = A - 2.0 * B + C;
  let c = a * 2.0;
  let d = A - pos;
  let ac = C - A;
  let bb = dot(b, b);
  let t_lin = clamp(dot(pos - A, ac) / max(dot(ac, ac), 1e-12), 0.0, 1.0);
  if (bb <= 1e-10 * max(dot(a, a), 1e-8)) {
    return length(pos - A - ac * t_lin);
  }
  let vl = d + (c + b * t_lin) * t_lin;
  var bestT = t_lin;
  var res = dot(vl, vl);
  let kk = 1.0 / bb;
  let kx = kk * dot(a, b);
  let ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  let kz = kk * dot(d, a);
  let p = ky - kx * kx;
  let p3 = p * p * p;
  let q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  let h = q * q + 4.0 * p3;
  if (h >= 0.0) {
    let sh = sqrt(h);
    let x = (vec2<f32>(sh, -sh) - vec2<f32>(q)) * 0.5;
    let uv = sign(x) * pow(max(abs(x), vec2<f32>(1e-20)), vec2<f32>(1.0 / 3.0));
    let t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    let v = d + (c + b * t) * t;
    let dd = dot(v, v);
    if (dd < res) { res = dd; bestT = t; }
  } else {
    let z = sqrt(-p);
    let denom = min(p * z * 2.0, -1e-12);
    let ang = acos(clamp(q / denom, -1.0, 1.0)) / 3.0;
    let m = cos(ang);
    let n = sin(ang) * 1.732050808;
    let t0 = clamp((m + m) * z - kx, 0.0, 1.0);
    let t1 = clamp((-n - m) * z - kx, 0.0, 1.0);
    let t2 = clamp((n - m) * z - kx, 0.0, 1.0);
    let v0 = d + (c + b * t0) * t0;
    let v1 = d + (c + b * t1) * t1;
    let v2 = d + (c + b * t2) * t2;
    let d0 = dot(v0, v0);
    let d1 = dot(v1, v1);
    let d2 = dot(v2, v2);
    if (d0 < res) { res = d0; bestT = t0; }
    if (d1 < res) { res = d1; bestT = t1; }
    if (d2 < res) { res = d2; bestT = t2; }
  }
  for (var ni = 0; ni < 2; ni = ni + 1) {
    let vn = d + (c + b * bestT) * bestT;
    let dp = c + 2.0 * b * bestT;
    let fp = dot(dp, dp) + 2.0 * dot(vn, b);
    if (fp > 1e-12) {
      let nt = clamp(bestT - dot(vn, dp) / fp, 0.0, 1.0);
      let nv = d + (c + b * nt) * nt;
      let nd = dot(nv, nv);
      if (nd < res) { res = nd; bestT = nt; } else { break; }
    } else { break; }
  }
  return sqrt(res);
}

fn sd_rr(p: vec2<f32>, r: vec4<f32>, rad: vec4<f32>) -> f32 {
  let hs = r.zw * 0.5;
  let q = p - r.xy - hs;
  return mb_sd_box(q, hs, mb_corner_of(q, rad), 1e9);
}
fn smin_k(a: f32, b: f32, k: f32) -> f32 {
  if (k <= 0.0) { return min(a, b); }
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
fn sd_group(p: vec2<f32>, k: f32) -> f32 {
  var d: f32 = 1e9;
  let un = u.opt_i.x;
  for (var i = 0; i < 8; i = i + 1) {
    if (i >= un) { break; }
    d = smin_k(d, sd_rr(p, u.shape[i], u.rad[i]), k);
  }
  return d;
}
fn mb_contour_int(t: f32, w: f32) -> f32 {
  let uu = clamp(t, 0.0, w);
  return uu - uu * uu / (2.0 * w);
}
fn mb_bevel_F(t: f32, w0: f32, L: f32) -> f32 {
  if (t <= w0) { return t; }
  return w0 + L * (1.0 - exp(-(t - w0) / max(L, 0.0001)));
}
fn mb_bevel_cov(sd_px: f32, sc: f32, w0_pt: f32, L_pt: f32) -> f32 {
  let invS = 1.0 / max(sc, 1.0);
  let s0 = max(sd_px - 0.5, 0.0) * invS;
  let s1 = max(sd_px + 0.5, 0.0) * invS;
  if (s1 <= s0) { return 0.0; }
  return max(sc * (mb_bevel_F(s1, w0_pt, L_pt) - mb_bevel_F(s0, w0_pt, L_pt)), 0.0);
}
fn mb_snell_intersect(s: f32, ior: f32, H_opt: f32) -> f32 {
  let invLen = inverseSqrt(1.0 + s * s);
  let cosI = invLen;
  let sinI = abs(s) * invLen;
  let eta = 1.0 / ior;
  let sinT = sinI * eta;
  let cosT = sqrt(max(1.0 - sinT * sinT, 0.0001));
  let k = eta * cosI - cosT;
  let Tr = k * (s * invLen);
  let Tz = -eta + k * invLen;
  return H_opt * (Tr / max(-Tz, 0.0001));
}
fn mb_droplet_snell(d: f32, rawAmount: f32, halfMinor: f32, role: i32, ior: f32) -> vec2<f32> {
  let hs = clamp(halfMinor / 19.2, 0.72, 1.25);
  let refScale = clamp(rawAmount / 9.0, 0.0, 2.0);
  let medialTaper = 1.0 - smoothstep(0.68 * halfMinor, 0.96 * halfMinor, d);
  var s_lip: f32 = 0.0;
  var s_cap: f32 = 0.0;
  var H_opt: f32 = 0.0;
  if (role == 1) {
    let r_lip = 5.0 * hs;
    let L_lip = 1.15 * hs;
    s_lip = 10.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
    H_opt = 9.4 * hs * refScale;
  } else if (role == 2) {
    let r_lip = 3.8 * hs;
    let L_lip = 0.52 * hs;
    s_lip = 6.3 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 1.20 * hs, 0.0) / (2.80 * hs);
    s_cap = 1.28 * 1.847264 * uu * uu * exp(-uu) * medialTaper;
    H_opt = 10.6 * hs * refScale;
  } else if (role == 3) {
    let r_lip = 2.15 * hs;
    let L_lip = 0.42 * hs;
    s_lip = 14.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 1.95 * hs, 0.0) / (1.80 * hs);
    let capCut = 1.0 - smoothstep(7.5 * hs, 10.5 * hs, d);
    s_cap = 1.16 * 1.847264 * uu * uu * exp(-uu) * capCut * medialTaper;
    H_opt = 10.6 * hs * refScale;
  } else if (role == 5) {
    let r_lip = 12.0 * hs;
    let L_lip = 4.6 * hs;
    s_lip = 2.6 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    H_opt = 5.4 * hs * min(refScale, 1.5);
  } else {
    let r_lip = 4.4 * hs;
    let L_lip = 1.75 * hs;
    s_lip = 1.45 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 2.6 * hs, 0.0) / (2.4 * hs);
    let capCut = 1.0 - smoothstep(8.5 * hs, 12.0 * hs, d);
    s_cap = 0.55 * 1.847264 * uu * uu * exp(-uu) * capCut * medialTaper;
    H_opt = 3.2 * hs * min(refScale, 1.5);
  }
  return vec2<f32>(mb_snell_intersect(s_lip - s_cap, ior, H_opt), s_lip);
}

fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}

struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};

fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}

fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  let rmin = min(rate.x, rate.y);
  let mips = max(u.img_mips, 1);
  let L = select(0, min(i32(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1), mips > 1 && rmin > 2.0);
  let msz = vec2<f32>(textureDimensions(u_img, L));
  let s = vec2<f32>(length(dudx * msz), length(dudy * msz));
  if (max(s.x, s.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0));
  let cy = mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0));
  var c = vec4<f32>(0.0);
  let lv = f32(L);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), lv) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
  // Compute derivatives in uniform control flow before any discard.
  let d_lp_dx = dpdx(in.v_ramp.xy);
  let d_lp_dy = dpdy(in.v_ramp.xy);
  var ld17: f32 = 0.0;
  var fw17: f32 = 1e-4;
  if (ONE_KIND == 17) {
    let lp17 = in.v_ramp.xy;
    let sz17 = max(in.v_packed.zw, vec2<f32>(1e-6));
    let lhs17 = sz17 * 0.5;
    let lq17 = lp17 - lhs17;
    let r4_17 = select(vec4<f32>(in.v_packed.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    let kband17 = select(1e9, in.v_pad.z, in.v_pad.z > 0.0);
    ld17 = mb_sd_box(lq17, lhs17, mb_corner_of(lq17, r4_17), kband17);
    fw17 = max(length(vec2<f32>(dpdx(ld17), dpdy(ld17))), 1e-4);
  }

  var v_p = in.v_packed;
  let fade_mask = select(floor(in.v_packed.y / 32.0), 0.0, SHORT_CLIP);
  if (!SHORT_CLIP) {
    v_p.y = v_p.y - fade_mask * 32.0;
  }

  let at_p = in.pos.xy / u.scale + u.origin;
  let axis_aligned = all(in.v_rot.xy == vec2<f32>(0.0));
  let screen_px = in.pos.xy + u.origin * u.scale;
  let local_px = screen_px - in.v_rot.zw;
  let size_px = in.v_rect.zw * u.scale;
  var p = at_p;
  var cp = at_p;
  var dpdx_p = vec2<f32>(1.0 / u.scale, 0.0);
  var dpdy_p = vec2<f32>(0.0, 1.0 / u.scale);
  if (!SHORT_CLIP) {
    let rl = dot(in.v_rot.xy, in.v_rot.xy);
    if (rl > 0.5) {
      let cs = select(in.v_rot.xy, in.v_rot.xy * 0.5, rl > 2.0);
      let d = at_p - in.v_rot.zw;
      p = in.v_rot.zw + vec2<f32>(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = select(p, at_p, rl > 2.0);
      dpdx_p = vec2<f32>(cs.x, -cs.y) / u.scale;
      dpdy_p = vec2<f32>(cs.y, cs.x) / u.scale;
    }
  }

  if (cp.x < in.v_clip.x || cp.y < in.v_clip.y || cp.x > in.v_clip.z || cp.y > in.v_clip.w) {
    discard;
  }
  var cover: f32 = 1.0;
  if (!SHORT_CLIP) {
    let sm0 = unpack2x16snorm(in.v_rs_ors.x);
    let sm1 = unpack2x16snorm(in.v_rs_ors.y);
    let sm2 = unpack2x16snorm(in.v_rs_ors.z);
    let sm3 = unpack2x16snorm(in.v_rs_ors.w);
    let v_rs = vec4<f32>(sm0.x, sm1.x, sm2.x, sm3.x);
    let v_ors = vec4<f32>(sm0.y, sm1.y, sm2.y, sm3.y);
    if (max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0) {
      cover = clip_cover(cp, in.v_rclip, in.v_rc, v_rs, u.scale);
      if (cover <= 0.0) { discard; }
    }
    let orc_pos = max(max(in.v_orc.x, in.v_orc.y), max(in.v_orc.z, in.v_orc.w)) > 0.0;
    let orc_neg = !orc_pos && (min(min(in.v_orc.x, in.v_orc.y), min(in.v_orc.z, in.v_orc.w)) < 0.0);
    if ((ONE_KIND < 0 || ONE_KIND == 4) && orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      let center = 0.5 * (in.v_oclip.xy + in.v_oclip.zw);
      let core_r = -in.v_orc.x;
      let band_w = max(core_r * (-v_ors.x), 1.0 / u.scale);
      let t = clamp((length(cp - center) - core_r) / band_w, 0.0, 1.0);
      var cov = t * t * (3.0 - 2.0 * t);
      if (t > 0.0 && t < 1.0) {
        let px = at_p * u.scale;
        let guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
        cov = cov + mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
      cover = cover * cov;
      if (cover <= 0.0) { discard; }
    } else if (orc_pos || orc_neg) {
      let oc = clip_cover(cp, in.v_oclip, select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale);
      cover = cover * select(1.0 - oc, oc, orc_pos);
      if (cover <= 0.0) { discard; }
    }
  }

  let is_single_liquid = (ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21);
  let kind = select(select(i32(floor(v_p.y + 0.5)), ONE_KIND, ONE_KIND >= 0), 6, is_single_liquid);
  let prog_glass = (!SHORT_CLIP && kind == 5 && in.v_pad.z < -0.5);
  var fade_r: f32 = 1.0;
  if (!SHORT_CLIP && kind != 17) {
    var ramp = clamp(in.v_ramp, vec4<f32>(0.0), vec4<f32>(1.0));
    let fm = i32(fade_mask);
    let eased = vec4<bool>((fm & 1) != 0, (fm & 2) != 0, (fm & 4) != 0, (fm & 8) != 0);
    var in_smooth = false;
    if (!prog_glass && any(eased)) {
      in_smooth = any(select(vec4<f32>(1.0), ramp, eased) < vec4<f32>(1.0));
      let rq = vec4<f32>(1.0) - ramp;
      ramp = select(ramp, vec4<f32>(1.0) - rq * rq * rq * (vec4<f32>(4.0) - 3.0 * rq), eased);
    }
    fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
    if (fade_r <= 0.0) { discard; }
    let dk = i32(floor(v_p.y + 0.5));
    if (in_smooth && (dk == 0 || dk == 4)) {
      let px = at_p * u.scale;
      let guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
      fade_r = fade_r + mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    if (!prog_glass) {
      cover = cover * fade_r;
      if (cover <= 0.0) { discard; }
    }
  }

  let col = in.v_color;
  var o = vec4<f32>(0.0);

  if (kind == 9) {
    let hh = in.v_rect.zw * 0.5;
    let hq = p - in.v_rect.xy - hh;
    let a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, in.v_rr), 1.0 + 2.0 / u.scale) * u.scale, 0.0, 1.0);
    if (a <= 0.0) { discard; }
    o = vec4<f32>(0.0, 0.0, 0.0, a);
    return o * cover;
  }

  if (kind == 18) {
    let lp = p - in.v_rect.xy;
    let a = mb_quad_cover(lp, in.v_c2.xy * in.v_rect.zw, in.v_c2.zw * in.v_rect.zw, in.v_rr.xy * in.v_rect.zw, in.v_rr.zw * in.v_rect.zw, i32(floor(v_p.x + 0.5)), u.scale);
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
    return o * cover;
  }

  if (kind == 10) {
    let lp = p - in.v_rect.xy;
    var d: f32 = 0.0;
    if (v_p.z > 1.5) {
      let q0 = lp - in.v_rr.xy;
      let q = vec2<f32>(abs(-q0.x * in.v_c2.y + q0.y * in.v_c2.x), q0.x * in.v_c2.x + q0.y * in.v_c2.y);
      let sc = in.v_c2.zw;
      let ra = in.v_rr.z;
      let cap = (sc.x <= 0.0 && sc.y > 0.0) || (sc.y * q.x > sc.x * q.y);
      d = select(abs(length(q) - ra), length(q - sc * ra), cap) - v_p.x;
    } else if (v_p.z > 0.5) {
      let s = max(max(in.v_rect.z, in.v_rect.w), 1.0);
      let sz = in.v_rect.zw / s;
      d = mb_sd_quad_bezier(lp / s, in.v_c2.xy * sz, in.v_rr.xy * sz, in.v_c2.zw * sz) * s - v_p.x;
    } else {
      let a = in.v_c2.xy * in.v_rect.zw;
      let c = in.v_c2.zw * in.v_rect.zw;
      let ab = c - a;
      let h = clamp(dot(lp - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      d = length(lp - a - ab * h) - v_p.x;
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * clamp(0.5 - d * u.scale, 0.0, 1.0));
    return o * cover;
  }

  if (kind == 1 || kind == 3 || kind == 7 || kind == 11) {
    let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
    let r0 = in.v_rect.xy * u.scale;
    let r0i = floor(r0 + vec2<f32>(0.5));
    let exact = (v_p.x == 0.0) && (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
    let local_glyph = u.opt_f.y > 0.0 && axis_aligned && (kind == 1 || kind == 3);
    let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, local_glyph) * in.v_c2.zw,
        floor(select(p * u.scale, screen_px, local_glyph) - r0i) + vec2<f32>(0.5), exact);
    let layer = max(floor(in.v_c2.y / ${ot}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${ot}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${ot}.0;
    let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
    if (kind == 1 && i32(floor(v_p.y + 0.5)) == 1 && v_p.w > 0.5) {
      let gt = clamp(select((p.x - in.v_rect.x) / max(in.v_rect.z, 1e-6), local_px.x / max(size_px.x, 1e-6), local_glyph), 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      o = mix(c0, c1, gt) * t.a;
      return o * cover;
    }
    if ((kind == 11 || i32(floor(v_p.y + 0.5)) == 11) && in.v_pad.w == 0.0 && (in.v_pad.y != 0.0 || in.v_pad.z != 0.0)) {
      let guv = (p - in.v_rect.xy) / max(in.v_rect.zw, vec2<f32>(1e-6));
      let gt = clamp(in.v_pad.x + guv.x * in.v_pad.y + guv.y * in.v_pad.z, 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      var gf = mix(c0, c1, gt);
      let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
      o = vec4<f32>(gfrgb, gf.a) * t.a;
      return o * cover;
    }
    o = select(t * col.a, vec4<f32>(col.rgb, 1.0) * (t.a * col.a), kind == 1 || kind == 7 || kind == 11);
    return o * cover;
  }

  if (kind == 6) {
    let has_single_liquid = (ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21);
    let has_merged_liquid = (ONE_KIND < 0 || ONE_KIND == 6);
    let has_droplet = (ONE_KIND < 0 || ONE_KIND == 13 || ONE_KIND == 21);
    let has_bubble = (ONE_KIND < 0 || ONE_KIND == 13);
    let has_reg_liquid = (ONE_KIND != 21);
    let has_clear_liquid = (ONE_KIND != 20);
    let k = in.v_pad.w;
    let s_rr = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    var d6: f32 = 0.0;
    var halfMinor: f32 = 1e9;
    var extSpineVec = vec2<f32>(0.0, 0.0);
    var analytic_grad = false;
    var a_normal = vec2<f32>(0.0, 0.0);
    if (has_single_liquid || !has_merged_liquid || k <= 0.0) {
      let hs6 = in.v_rect.zw * 0.5;
      halfMinor = min(hs6.x, hs6.y);
      let ct = in.v_rect.xy + hs6;
      let ch = max(hs6 - vec2<f32>(halfMinor, halfMinor), vec2<f32>(0.0, 0.0));
      extSpineVec = p - clamp(p, ct - ch, ct + ch);
      if ((!has_bubble || in.v_pad.w >= -0.5) && in.v_rect.z > 0.0 && in.v_rect.w > 0.0) {
        let rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
        let reach = select(min(rmax * 1.75, halfMinor * 1.4), rmax * 1.25, rmax <= 0.8 * halfMinor) + 0.51;
        let rel = p - ct;
        let ap = abs(rel);
        let dx = ap.x - hs6.x;
        let dy = ap.y - hs6.y;
        if (ap.x <= hs6.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
          d6 = dy;
          a_normal = vec2<f32>(0.0, select(-1.0, 1.0, rel.y >= 0.0));
          analytic_grad = true;
        } else if (ap.y <= hs6.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
          d6 = dx;
          a_normal = vec2<f32>(select(-1.0, 1.0, rel.x >= 0.0), 0.0);
          analytic_grad = true;
        } else if (ap.x <= hs6.x - reach && ap.y <= hs6.y - reach) {
          d6 = max(dx, dy);
        } else if (has_bubble) {
          d6 = sd_bubble_shape(p, in.v_rect, s_rr, in.v_pad.w);
        } else {
          d6 = sd_rr(p, in.v_rect, s_rr);
        }
      } else if (has_bubble) {
        d6 = sd_bubble_shape(p, in.v_rect, s_rr, in.v_pad.w);
      } else {
        d6 = sd_rr(p, in.v_rect, s_rr);
      }
    } else {
      d6 = 1e9;
      let un = u.opt_i.x;
      for (var i = 0; i < 8; i = i + 1) {
        if (i >= un) { break; }
        let di = sd_rr(p, u.shape[i], u.rad[i]);
        let hsi = u.shape[i].zw * 0.5;
        let hi = min(hsi.x, hsi.y);
        let cti = u.shape[i].xy + hsi;
        let chi = max(hsi - vec2<f32>(hi, hi), vec2<f32>(0.0, 0.0));
        let vi = p - clamp(p, cti - chi, cti + chi);
        if (i == 0) {
          d6 = di; halfMinor = hi; extSpineVec = vi;
        } else {
          let hh = max(k - abs(d6 - di), 0.0) / k;
          let w = select(1.0 - 0.5 * hh, 0.5 * hh, d6 < di);
          d6 = min(d6, di) - hh * hh * k * 0.25;
          halfMinor = mix(halfMinor, hi, w);
          extSpineVec = mix(extSpineVec, vi, w);
        }
      }
    }
    halfMinor = max(halfMinor, 1.0);
    let sd_px = -d6 * u.scale;
    let materialAlpha = clamp(sd_px + 0.5, 0.0, 1.0);
    let edgeW = max(0.90 * u.scale, 2.6);
    let outward = -sd_px;
    let ext_cov = select(0.0, mb_contour_int(max(outward + 0.5, 0.0), edgeW) - mb_contour_int(max(outward - 0.5, 0.0), edgeW), outward > -0.5);
    if (materialAlpha < 0.01 && ext_cov < 0.01) { discard; }
    let regMix = select(smoothstep(0.105, 0.305, col.a), 0.0, !has_reg_liquid);
    let is_clear = has_clear_liquid && (regMix <= 0.0);
    let is_adaptive = has_reg_liquid && (!is_clear && in.v_c2.z < -0.5);
    let spot_raw = select(in.v_c2.z, -in.v_c2.z - 1.0, in.v_c2.z < -0.5);
    let is_dark = has_reg_liquid && (!is_clear && luma(col.rgb) < 0.35);
    let clearVeil = select(0.0, smoothstep(0.005, 0.102, col.a), is_clear);
    let droplet = select(0.0, 1.0 - clearVeil, has_droplet && is_clear);
    let is_drop = has_droplet && (droplet > 0.001) && (has_single_liquid || !has_merged_liquid || k <= 0.0);
    let inward = max(-d6, 0.0);
    let convexDome = (in.v_c2.y < 0.0);
    let rawBevel = abs(in.v_c2.y);
    let rawAmount = max(in.v_pad.y, 0.0);
    let colChroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
    let solidFade = 1.0 - smoothstep(0.88, 0.99, col.a);
    let lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
    let clearBevel = min(rawBevel * lensScale, halfMinor * 0.72);
    let clearAmount = min(rawAmount * lensScale, halfMinor * 0.58);
    let regBevel = min(rawBevel * 0.90, 0.58 * halfMinor);
    let regAmount = min(rawAmount * 0.96, 0.88 * halfMinor);
    let bevel = mix(clearBevel, regBevel, regMix);
    let amount = mix(clearAmount, regAmount, regMix);
    var surfaceNormal = vec2<f32>(0.0, 0.0);
    var shortening: f32 = 0.0;
    var disp = vec2<f32>(0.0, 0.0);
    let need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0) || is_drop;
    if (need_grad) {
      if (analytic_grad) {
        surfaceNormal = a_normal;
        shortening = 1.0;
      } else {
        let e = 0.5;
        var grad: vec2<f32>;
        if (has_single_liquid || !has_merged_liquid || k <= 0.0) {
          if (has_bubble) {
            grad = vec2<f32>(
              sd_bubble_shape(p + vec2<f32>(e, 0.0), in.v_rect, s_rr, in.v_pad.w) - sd_bubble_shape(p - vec2<f32>(e, 0.0), in.v_rect, s_rr, in.v_pad.w),
              sd_bubble_shape(p + vec2<f32>(0.0, e), in.v_rect, s_rr, in.v_pad.w) - sd_bubble_shape(p - vec2<f32>(0.0, e), in.v_rect, s_rr, in.v_pad.w)
            ) / (2.0 * e);
          } else {
            grad = vec2<f32>(
              sd_rr(p + vec2<f32>(e, 0.0), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(e, 0.0), in.v_rect, s_rr),
              sd_rr(p + vec2<f32>(0.0, e), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(0.0, e), in.v_rect, s_rr)
            ) / (2.0 * e);
          }
        } else {
          grad = vec2<f32>(
            sd_group(p + vec2<f32>(e, 0.0), k) - sd_group(p - vec2<f32>(e, 0.0), k),
            sd_group(p + vec2<f32>(0.0, e), k) - sd_group(p - vec2<f32>(0.0, e), k)
          ) / (2.0 * e);
        }
        let gradLen = length(grad);
        surfaceNormal = select(vec2<f32>(0.0, 0.0), grad / gradLen, gradLen > 0.0001);
        shortening = sqrt(clamp(gradLen, 0.0, 1.0));
      }
      if (!convexDome && inward < bevel && bevel > 0.001 && amount > 0.0) {
        let bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
        let clearVeilR = smoothstep(0.005, 0.102, col.a) * (1.0 - smoothstep(0.001, 0.008, abs(v_p.w))) * (1.0 - regMix);
        let clearBevelX = pow(bevelX, mix(1.0, 0.78, clearVeilR));
        let clearAmt = amount * mix(1.0, 2.20, clearVeilR);
        let clearMag = clearAmt * (1.0 - sqrt(max(1.0 - clearBevelX * clearBevelX, 0.0))) * shortening;
        let regMag = amount * (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0))) * shortening;
        let mag = mix(clearMag, regMag, regMix);
        disp = surfaceNormal * (-mag);
      }
    }
    if (convexDome && rawAmount > 0.0) {
      let domeR = max(halfMinor, 1.0);
      let sl = length(extSpineVec);
      let rFrac = clamp(sl / domeR, 0.0, 1.0);
      let domeDir = select(vec2<f32>(0.0, 0.0), extSpineVec / sl, sl > 0.0001);
      disp = domeDir * min(rawAmount, domeR * 0.70) * (0.35 * rFrac + 0.65 * rFrac * rFrac);
    }
    let dropRole = select(0, i32(floor((-v_p.w + 4.0) / 16.0)), v_p.w <= -8.0);
    let rawZoomDelta = select(select(0.0, -v_p.w, v_p.w < 0.0), (-v_p.w) - f32(dropRole) * 16.0, v_p.w <= -8.0);
    let lensZoom = clamp(1.0 + rawZoomDelta, 1.0, 3.0);
    var sampleBase = p;
    if (lensZoom > 1.0001) {
      let zoomC = select((u.gb.xy + u.gb.zw) * 0.5, in.v_rect.xy + in.v_rect.zw * 0.5, is_single_liquid || k <= 0.0);
      let zoomMask = select(1.0, smoothstep(0.22, 0.52, inward / halfMinor), dropRole == 4);
      let invZoom = mix(1.0, 1.0 / lensZoom, zoomMask);
      sampleBase = zoomC + (p - zoomC) * invZoom;
    }
    let isRoleSlid = (dropRole == 1);
    let isRoleSw = (dropRole == 2);
    let isRoleSeg = (dropRole == 3);
    let isRoleTab = (dropRole == 4);
    let isRoleLoupe = (dropRole == 5);
    let isModernDrop = is_drop && (dropRole >= 1) && (dropRole <= 5);
    var snellSLip: f32 = 0.0;
    var snellDmag: f32 = 0.0;
    var dropHairline: f32 = 0.0;
    var pressAmt: f32 = 0.0;
    var menAA: f32 = 0.0;
    var tabRimS: f32 = 0.0;
    if (is_drop) {
      pressAmt = clamp(in.v_c2.x, 0.0, 1.0);
      dropHairline = (1.0 - smoothstep(0.18, 0.62, inward)) * pressAmt;
      if (isModernDrop) {
        let sn = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, 1.52);
        snellSLip = sn.y;
        snellDmag = clamp(sn.x * shortening, -halfMinor, halfMinor);
        let dropDisp = surfaceNormal * snellDmag;
        if (isRoleSlid && snellSLip > 0.6 && pressAmt > 0.001) {
          menAA = 0.35 * smoothstep(0.6, 2.0, snellSLip) * pressAmt * droplet;
        }
        disp = mix(disp, dropDisp, droplet);
      } else {
        let bevelX = select(0.0, 1.0 - clamp(inward / bevel, 0.0, 1.0), bevel > 0.001);
        let paraxialDisp = -surfaceNormal * (bevelX * bevelX * 3.6 * pressAmt);
        var dropDisp = mix(paraxialDisp, surfaceNormal * 0.85, dropHairline);
        let dLen = length(dropDisp);
        if (dLen > halfMinor) { dropDisp = dropDisp * (halfMinor / dLen); }
        disp = mix(disp, dropDisp, droplet);
      }
    }
    var refractColor: vec3<f32>;
    if (isModernDrop) {
      let rimS = select(0.0, clamp((abs(in.v_pad.z) - 0.04) / 0.12, 0.0, 1.0) * droplet, isRoleTab);
      tabRimS = rimS;
      let rimW = select(0.0, 1.0 - smoothstep(-0.25, 0.25, d6), rimS > 0.0 && pressAmt > 0.001 && d6 < 0.25);
      if (rimW > 0.0) {
        let rimHs = halfMinor / 36.6;
        let rimD = inward / max(rimHs, 0.001);
        let rimLo = select(u.gb.xy, in.v_rect.xy, is_single_liquid || k <= 0.0);
        let rimHi = select(u.gb.zw, in.v_rect.xy + in.v_rect.zw, is_single_liquid || k <= 0.0);
        let rimOut = p - (rimLo + rimHi) * 0.5;
        let rimOutL = length(rimOut);
        let rimNv = select(surfaceNormal, normalize(mix(surfaceNormal, rimOut / rimOutL, 0.3)), rimOutL > 0.001);
        let rimT = vec2<f32>(rimNv.y, -rimNv.x);
        let uRim = clamp(rimD / 17.5, 0.0, 1.0);
        let magBell = select(0.0, 39.0 * pow(uRim, 1.30) * pow(1.0 - uRim, 1.60), uRim > 0.0 && uRim < 1.0);
        let rimDisp = rimNv * (magBell * rimHs * pressAmt);
        let rimM = clamp(0.115 * rimD - 0.08, 0.0, 1.0);
        let rimQ0 = p + rimDisp;
        let rimMid = backdrop(mix(sampleBase + disp, rimQ0, rimS));
        refractColor = rimMid;
        if (rimM < 1.0) {
          let sideScale = 0.20 + 0.80 * rimNv.y * rimNv.y;
          let wR0 = 0.085; let wG0 = 0.380; let wB0 = 0.085;
          var rimAcc = rimMid * vec3<f32>(wR0, wG0, wB0);
          var sumR = wR0; var sumG = wG0; var sumB = wB0;
          for (var rk = 1; rk <= 6; rk = rk + 1) {
            let uu = f32(rk) / 6.0;
            let wO = 0.05 + 0.36 * uu;
            let wG = max(0.0, 0.24 * (1.0 - uu / 0.72));
            let tOff = uu * 4.9 * sideScale * rimHs * pressAmt;
            let nOff = uu * 0.42 * sideScale * rimHs * pressAmt;
            let qA = p + rimDisp + rimNv * nOff + rimT * tOff;
            let qB = p + rimDisp - rimNv * nOff - rimT * tOff;
            let cA = backdrop(mix(sampleBase + disp, qA, rimS));
            let cB = backdrop(mix(sampleBase + disp, qB, rimS));
            rimAcc = rimAcc + vec3<f32>(cA.r * wO, (cA.g + cB.g) * wG, cB.b * wO);
            sumR = sumR + wO; sumG = sumG + 2.0 * wG; sumB = sumB + wO;
          }
          rimAcc = rimAcc / vec3<f32>(sumR, sumG, sumB);
          refractColor = mix(rimAcc, rimMid, rimM);
        }
        if (rimW < 1.0) { refractColor = mix(backdrop(sampleBase + disp), refractColor, rimW); }
      } else if (abs(in.v_pad.z) > 0.001 && snellSLip > select(0.15, 0.05, isRoleLoupe) && pressAmt > 0.001) {
        let iorR = select(1.47, 1.38, isRoleLoupe);
        let iorB = select(1.58, 1.70, isRoleLoupe);
        let dispR = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorR).x * shortening;
        let dispB = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorB).x * shortening;
        let caW = select(smoothstep(0.15, 1.20, snellSLip), smoothstep(0.05, 0.40, snellSLip), isRoleLoupe) * clamp(abs(in.v_pad.z) / 0.04, 0.0, 1.0) * droplet;
        let dR = clamp(mix(snellDmag, dispR, caW), -halfMinor, halfMinor);
        let dB = clamp(mix(snellDmag, dispB, caW), -halfMinor, halfMinor);
        let dispR2 = mix(disp, surfaceNormal * dR, droplet);
        let dispB2 = mix(disp, surfaceNormal * dB, droplet);
        refractColor = vec3<f32>(backdrop(sampleBase + dispR2).r, backdrop(sampleBase + disp).g, backdrop(sampleBase + dispB2).b);
      } else {
        refractColor = backdrop(sampleBase + disp);
      }
    } else if (inward >= bevel || abs(in.v_pad.z) * (1.0 - regMix) * amount * u.scale <= 0.25) {
      refractColor = backdrop(sampleBase + disp);
    } else {
      let ds = in.v_pad.z * 0.5 * (1.0 - regMix);
      refractColor = vec3<f32>(backdrop(sampleBase + disp * (1.0 + ds)).r, backdrop(sampleBase + disp).g, backdrop(sampleBase + disp * (1.0 - ds)).b);
    }
    if (menAA > 0.01) {
      let aaOff = select(0.35, 0.25, isModernDrop);
      let nOff = surfaceNormal * aaOff;
      let tOff = vec2<f32>(-surfaceNormal.y, surfaceNormal.x) * aaOff;
      let mc = sampleBase + disp;
      let menAvg = (backdrop(mc + nOff + tOff) + backdrop(mc + nOff - tOff) + backdrop(mc - nOff + tOff) + backdrop(mc - nOff - tOff)) * 0.25;
      refractColor = mix(refractColor, menAvg, menAA);
    }
    let bgA = select(1.0, clamp(backdrop4(sampleBase + disp).a, 0.0, 1.0), u.opt_f.x > 0.5);
    var emission = vec3<f32>(0.0);
    var transmittance: f32 = 1.0;
    var lift: f32 = 0.0;
    var chromaGain: f32 = 1.0;
    var contourStr: f32 = 0.0;
    var contourDirAmt: f32 = 0.77;
    var bevelShadowStr: f32 = 0.0;
    var glintLum: f32 = 1.35;
    var glintFaceGain: f32 = 0.25;
    var glintVib: f32 = 1.5;
    var fogT: f32 = 0.0;
    var darkAdGlareW: f32 = 0.0;
    var darkMixSaved: f32 = 0.0;
    var brightTSaved: f32 = 0.0;
    var regExtra: f32 = 0.0;
    if (is_clear) {
      emission = vec3<f32>(1.0, 1.0, 1.0) * (0.1255 * clearVeil);
      transmittance = mix(1.0, 0.95, clearVeil);
      lift = 0.0;
      chromaGain = mix(1.08, 1.06, clearVeil);
      contourStr = 0.0;
      contourDirAmt = mix(0.32, 0.77, clearVeil);
      bevelShadowStr = 0.0;
      glintLum = mix(1.85, 1.35, clearVeil);
      glintFaceGain = mix(0.14, 0.25, clearVeil);
      glintVib = mix(2.4, 1.5, clearVeil);
    } else if (is_adaptive) {
      let is_inverting = (v_p.z < 0.0);
      var val = in.v_pad.x;
      let ad_slotted = (v_p.y > 6.1);
      if (u.opt_f.x > 0.5) { val = val * bgA; }
      let baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      if (is_dark) {
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        let denseT = val * solidFade;
        fogT = denseT * 0.65;
        brightTSaved = 0.0;
        regExtra = extra;
        let darkPow = pow(extra, 1.00);
        let darkCPow = pow(extra, 1.05);
        let darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
        let darkEm = mix(vec3<f32>((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
        let darkTrans = mix(0.59, 0.0, darkPow);
        let darkLift = mix(0.55, 0.0, extra);
        let darkChroma = mix(1.05, 0.0, darkCPow);
        emission = darkEm;
        transmittance = mix(darkTrans, min(darkTrans, 0.24), denseT);
        lift = mix(darkLift, 0.10, denseT);
        chromaGain = mix(darkChroma, 0.55, denseT);
        darkAdGlareW = (1.0 - extra);
        contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else if (is_inverting && ad_slotted) {
        let darkMix = val * solidFade;
        fogT = 0.0;
        darkMixSaved = darkMix;
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        let lightPow = pow(extra, 1.35);
        let lightBaseDens = mix(0.525, 1.0, lightPow);
        let darkExtra = extra;
        regExtra = mix(extra, darkExtra, darkMix);
        let darkPow = pow(darkExtra, 1.00);
        let darkCPow = pow(darkExtra, 1.05);
        let darkBump = 3.5 * smoothstep(0.0, 0.16, darkExtra) * (1.0 - smoothstep(0.22, 0.38, darkExtra));
        let lightEm = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightBaseDens;
        let darkEm = mix(vec3<f32>((34.0 + darkBump) / 255.0), vec3<f32>(32.0 / 255.0), pow(darkExtra, 1.5));
        let lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        emission = mix(lightEm, darkEm, darkMix);
        transmittance = mix(1.0 - lightBaseDens, mix(0.59, 0.0, darkPow), darkMix);
        lift = mix(lightLift, mix(0.55, 0.0, darkExtra), darkMix);
        chromaGain = mix(mix(1.00, 0.0, lightPow), mix(1.05, 0.0, darkCPow), darkMix);
        contourStr = mix(0.43, 0.88, darkMix);
        contourDirAmt = mix(0.77, 1.0, darkMix);
        bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else {
        let denseT = val * solidFade;
        fogT = denseT * 0.60;
        darkMixSaved = 0.0;
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        let lightPow = pow(extra, 1.35);
        let lightBaseDens = mix(0.525, 1.0, lightPow);
        let lightDens = mix(lightBaseDens, max(lightBaseDens, 0.74), denseT);
        let lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        emission = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
        transmittance = 1.0 - lightDens;
        lift = lightLift * (1.0 - 0.5 * denseT);
        chromaGain = mix(mix(1.00, 0.0, lightPow), 0.55, denseT);
        contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      }
    } else if (is_dark) {
      let darkDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      let extra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      regExtra = extra;
      let darkPow = pow(extra, 1.00);
      let darkCPow = pow(extra, 1.05);
      let darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
      emission = mix(vec3<f32>((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
      transmittance = mix(0.59, 0.0, darkPow);
      lift = mix(0.55, 0.0, extra);
      chromaGain = mix(1.05, 0.0, darkCPow);
      contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
      glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
    } else {
      let baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      regExtra = extra;
      let lightPow = pow(extra, 1.35);
      let lightDens = mix(0.525, 1.0, lightPow);
      emission = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
      transmittance = 1.0 - lightDens;
      lift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
      chromaGain = mix(1.00, 0.0, lightPow);
      contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
      glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
    }
    if (regMix > 0.001 && fogT > 0.001) {
      let fc = sampleBase + disp;
      let rD = mix(3.2, 4.2, fogT);
      let s1 = backdrop(fc + vec2<f32>( rD,  rD));
      let s2 = backdrop(fc + vec2<f32>(-rD,  rD));
      let s3 = backdrop(fc + vec2<f32>( rD, -rD));
      let s4 = backdrop(fc + vec2<f32>(-rD, -rD));
      let lowC = (refractColor * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);
      let interior = select(1.0, smoothstep(0.30 * bevel, 0.85 * bevel, inward), bevel > 0.001);
      let dampW = interior * (fogT * 0.72) * regMix;
      refractColor = mix(refractColor, lowC, dampW);
    }
    if (regMix > 0.0 && regMix < 1.0) {
      emission = mix(vec3<f32>(0.1255, 0.1255, 0.1255), emission, regMix);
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
    let rawRefractColor = refractColor;
    var extRimEnv = refractColor;
    var extRimValid: f32 = 0.0;
    var extBlurT: f32 = 0.0;
    let extDensFade = 1.0 - smoothstep(0.35, 0.85, regExtra);
    let extRadLen = length(extSpineVec);
    let extRadDir = select(vec2<f32>(0.0, 1.0), extSpineVec / extRadLen, extRadLen > 0.001);
    if (regMix > 0.001 && solidFade > 0.001 && extDensFade > 0.001 && colChroma < 0.16 && inward < 76.0) {
      let extBlur = max(v_p.w, 0.0);
      let extRefrSigned = min(in.v_pad.y, in.v_pad.y * (1.0 + abs(in.v_pad.z)));
      let extRefrGate = smoothstep(-1.0, 0.0, in.v_pad.y);
      let extMaxReach = max(3.0 * extBlur + extRefrSigned - 2.0, 0.0) * extRefrGate;
      if (extMaxReach > 1.0) {
        extBlurT = smoothstep(2.0, 10.0, extBlur);
        let extBaseValid = smoothstep(1.0, 4.0, extMaxReach) * extDensFade * extRefrGate;
        let extTintGate = 1.0 - smoothstep(0.08, 0.16, colChroma);
        let diffTail = exp(-max(inward - 2.0, 0.0) / 30.0) * (1.0 - smoothstep(52.0, 76.0, inward));
        let radCenterGate = smoothstep(0.18, 0.55, extRadLen / max(halfMinor, 1.0));
        let wideGate = smoothstep(4.0, 10.0, extBlur) * smoothstep(24.0, 48.0, halfMinor) * diffTail * radCenterGate;
        if (wideGate > 0.001) {
          let rDir = extRadDir;
          let tDir = vec2<f32>(-rDir.y, rDir.x);
          let dOutNear = inward + min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.60);
          let dOutFar  = inward + min(mix(18.0, 40.0, extBlurT), extMaxReach * 0.88);
          let spread   = min(14.0 + 0.36 * inward, extMaxReach * 0.45);
          let dBack    = min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.45);
          let wNear = backdrop(p + rDir * dOutNear);
          let wFarL = backdrop(p + rDir * dOutFar - tDir * spread);
          let wFarR = backdrop(p + rDir * dOutFar + tDir * spread);
          let wBack = backdrop(p - rDir * dBack);
          let wideAmb = wNear * 0.24 + (wFarL + wFarR) * 0.32 + wBack * 0.12;
          let ambDelta = smoothstep(0.008, 0.052, length(wideAmb - refractColor));
          let ambY = luma(wideAmb);
          let ambCh = wideAmb - vec3<f32>(ambY);
          let ambChLen = length(ambCh);
          let refY = luma(refractColor);
          let refChLen = length(refractColor - vec3<f32>(refY));
          let neutralRefGate = 1.0 - smoothstep(0.06, 0.16, refChLen);
          let regDarkAmb = select(darkMixSaved, 1.0 - brightTSaved, is_dark);
          let lightHeadroom = min(refY + 0.036 * diffTail * smoothstep(0.01, 0.08, ambChLen) * neutralRefGate, mix(0.995, 0.945, smoothstep(0.015, 0.08, ambChLen)));
          let lightAmbY = clamp(lightHeadroom, 0.0, 0.995);
          let lightAmbD = ambCh * mix(1.00, 1.48, diffTail * neutralRefGate);
          var sLA: f32 = 1.0;
          if (lightAmbD.r > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.r); } else if (lightAmbD.r < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.r)); }
          if (lightAmbD.g > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.g); } else if (lightAmbD.g < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.g)); }
          if (lightAmbD.b > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.b); } else if (lightAmbD.b < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.b)); }
          let lightAmbTarget = clamp(vec3<f32>(lightAmbY) + lightAmbD * clamp(sLA, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let darkAmbY = clamp(mix(refY, ambY, 0.65) + 0.024 * diffTail * smoothstep(0.01, 0.08, ambChLen), 0.0, 0.995);
          let darkAmbD = ambCh * mix(0.90, 1.12, diffTail);
          var sDA: f32 = 1.0;
          if (darkAmbD.r > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.r); } else if (darkAmbD.r < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.r)); }
          if (darkAmbD.g > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.g); } else if (darkAmbD.g < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.g)); }
          if (darkAmbD.b > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.b); } else if (darkAmbD.b < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.b)); }
          let darkAmbTarget = clamp(vec3<f32>(darkAmbY) + darkAmbD * clamp(sDA, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let ambTarget = mix(lightAmbTarget, darkAmbTarget, regDarkAmb);
          let ambStr = mix(0.48, 0.30, regDarkAmb) * neutralRefGate;
          let ambW = ambStr * wideGate * extBaseValid * extTintGate * solidFade * regMix * ambDelta * bgA;
          refractColor = mix(refractColor, ambTarget, ambW);
        }
        if (need_grad && inward < 1.3) {
          let rimDirRaw = mix(surfaceNormal, extRadDir, 0.36 * extBlurT);
          let rimDirLen = length(rimDirRaw);
          let rimDir = select(surfaceNormal, rimDirRaw / rimDirLen, rimDirLen > 0.001);
          let pEdge = p + surfaceNormal * inward;
          let dRimNear = min(mix(6.5, 18.0, extBlurT), extMaxReach);
          let dRimFar  = min(mix(10.0, 38.0, extBlurT), extMaxReach);
          let rNear = backdrop(pEdge + rimDir * dRimNear);
          let rFar  = backdrop(pEdge + rimDir * dRimFar);
          extRimEnv = mix(rNear, rFar, mix(0.42, 0.72, extBlurT));
          extRimValid = extBaseValid * shortening * bgA;
        }
      }
    }
    let tintDarkEnv = (1.0 - smoothstep(0.18, 0.55, luma(refractColor))) * bgA;
    let regDarkContour = tintDarkEnv * max(select(darkMixSaved, 1.0, is_dark), smoothstep(0.08, 0.16, colChroma));
    let regExtContour = mix(0.34, 0.85, regDarkContour) * solidFade;
    contourStr = mix(contourStr, regExtContour, regMix);
    let Y = luma(refractColor);
    let regDarkOpt = select(darkMixSaved, 1.0, is_dark);
    let transLum = clamp(Y * (1.0 + lift * (1.0 - Y)), 0.0, 1.0);
    let Lt = clamp(transLum * transmittance, 0.0, 1.0);
    var baseLum = Lt;
    var kneeScale: f32 = 1.0;
    var darkKneeW: f32 = 0.0;
    let overlayKnee = smoothstep(0.09, 0.16, regExtra) * regMix * select(1.0, 0.0, is_adaptive);
    darkKneeW = overlayKnee * regDarkOpt;
    if (overlayKnee > 0.0) {
      let lightKneeW = overlayKnee * (1.0 - regDarkOpt) * bgA;
      let kt = transLum * 2.0;
      let kt2 = kt * kt;
      let kDenom = 1.0 + kt2 * kt2;
      let kInv = pow(kDenom, -0.25);
      let Lc = Lt * kInv;
      let D = max(transmittance - Lt, 0.0);
      let dt = D / 0.205;
      let dt2 = dt * dt;
      let dInv = pow(1.0 + dt2 * dt2, -0.25);
      let Dc = D * dInv;
      baseLum = Lt + (Lc - Lt) * darkKneeW + (max(transmittance - Dc, 0.0) - Lt) * lightKneeW;
      let darkKS = pow(kDenom, -0.075);
      kneeScale = 1.0 + (darkKS - 1.0) * darkKneeW + (dInv - 1.0) * lightKneeW;
    }
    var chromaVec = (refractColor - vec3<f32>(Y)) * (chromaGain * abs(v_p.z) * kneeScale);
    if (darkAdGlareW > 0.001) {
      if (baseLum > 0.18) {
        let over = baseLum - 0.18;
        let capped = 0.18 + 0.115 * (over / (over + 0.115));
        let newLum = mix(baseLum, capped, darkAdGlareW);
        chromaVec = chromaVec * (newLum / max(baseLum, 0.0001));
        baseLum = newLum;
      }
      let testRaw = emission + vec3<f32>(baseLum) + chromaVec;
      let peak = max(testRaw.r, max(testRaw.g, testRaw.b));
      if (peak > 0.44) {
        let lum0 = luma(emission) + baseLum;
        let s = clamp((0.44 - lum0) / max(peak - lum0, 0.0001), 0.0, 1.0);
        chromaVec = chromaVec * mix(1.0, s, darkAdGlareW);
      }
    }
    let transmittedColor = vec3<f32>(baseLum) + chromaVec;
    let rawBase = emission + transmittedColor;
    let maxC = max(rawBase.r, max(rawBase.g, rawBase.b));
    var legacyBase = rawBase;
    if (maxC > 1.0) {
      let lumL = clamp(luma(emission) + baseLum, 0.0, 0.999);
      let sL = clamp((1.0 - lumL) / max(maxC - lumL, 0.0001), 0.0, 1.0);
      legacyBase = vec3<f32>(lumL) + (rawBase - vec3<f32>(lumL)) * sL;
    }
    legacyBase = clamp(legacyBase, vec3<f32>(0.0), vec3<f32>(1.0));
    let clearClampW = smoothstep(0.005, 0.102, col.a);
    var baseColor = mix(legacyBase, clamp(rawBase, vec3<f32>(0.0), vec3<f32>(1.0)), clearClampW);
    if (regMix > 0.001 && (maxC > 1.0 || min(rawBase.r, min(rawBase.g, rawBase.b)) < 0.0)) {
      let lumR = clamp(luma(emission) + baseLum, 0.001, 0.999);
      let dC = rawBase - vec3<f32>(lumR);
      var s: f32 = 1.0;
      if (dC.r > 0.0001) { s = min(s, (1.0 - lumR) / dC.r); } else if (dC.r < -0.0001) { s = min(s, lumR / (-dC.r)); }
      if (dC.g > 0.0001) { s = min(s, (1.0 - lumR) / dC.g); } else if (dC.g < -0.0001) { s = min(s, lumR / (-dC.g)); }
      if (dC.b > 0.0001) { s = min(s, (1.0 - lumR) / dC.b); } else if (dC.b < -0.0001) { s = min(s, lumR / (-dC.b)); }
      let regProjected = clamp(vec3<f32>(lumR) + dC * clamp(s, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
      let projMix = mix(0.25, mix(0.08, 0.35, regDarkOpt), smoothstep(0.08, 0.16, regExtra));
      let regMapped = mix(clamp(rawBase, vec3<f32>(0.0), vec3<f32>(1.0)), regProjected, projMix);
      baseColor = mix(baseColor, regMapped, regMix);
    }
    let holeTrans = select(transmittance, min(transmittance, mix(0.295, 0.247, darkKneeW)), is_dark);
    var ga = select(1.0, 1.0 - (1.0 - bgA) * clamp(holeTrans, 0.0, 1.0), u.opt_f.x > 0.5);
    let isTailBubble = has_bubble && (in.v_pad.w < -0.5);
    let prominentT = smoothstep(0.81, 0.85, col.a);
    if (colChroma > 0.08 && col.a > 0.001) {
      let tintW = select(mix(0.46, 0.98, smoothstep(0.40, 0.58, col.a)), col.a * 1.15, col.a <= 0.40);
      let prominentBase = mix(baseColor, col.rgb, tintW);
      let prominentGa = mix(ga, 1.0, tintW);
      if (isTailBubble && prominentT < 0.999) {
        let tClear = 1.0 - smoothstep(0.54, 0.60, col.a);
        let refChroma = refractColor - vec3<f32>(Y);
        let clearGlass = clamp(col.rgb * (0.635 + 0.375 * clamp(Y, 0.0, 1.0)) + refChroma * 0.24, vec3<f32>(0.0), vec3<f32>(1.0));
        let regTintW = select(mix(0.67, 0.99, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), clamp(col.a * (0.67 / 0.65), 0.0, 0.67), col.a <= 0.65);
        let darkFrost = vec3<f32>(34.0 / 255.0) + refractColor * 0.59;
        let lightFrost = vec3<f32>(253.0 / 255.0) * 0.525 + refractColor * 0.475;
        let frostedBase = mix(darkFrost, lightFrost, smoothstep(0.20, 0.65, Y));
        let regGlass = clamp(mix(frostedBase, col.rgb, regTintW) + refChroma * mix(0.14, 0.06, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), vec3<f32>(0.0), vec3<f32>(1.0));
        let glassColor = mix(regGlass, clearGlass, tClear);
        let glassGa = mix(ga, 1.0, clamp(mix(regTintW, col.a * 1.40, tClear), 0.0, 1.0));
        baseColor = mix(glassColor, prominentBase, prominentT);
        ga = mix(glassGa, prominentGa, prominentT);
      } else {
        baseColor = prominentBase;
        ga = prominentGa;
      }
    }
    var spot: f32 = 0.0;
    if (spot_raw > 0.5) {
      let q = spot_raw - 1.0;
      let qx = floor(q * 0.000244140625);
      let qy = q - qx * 4096.0;
      let gp = in.v_rect.xy + vec2<f32>(qx * 0.5 - 256.0, qy * 0.5 - 256.0);
      let gr = max(min(in.v_rect.z, in.v_rect.w) * 1.5, 64.0);
      spot = 1.0 - smoothstep(gr * 0.1, gr, length(p - gp));
      let spotGain = select(0.08, 0.16, isTailBubble && colChroma > 0.08 && prominentT < 0.999);
      baseColor = clamp(baseColor + vec3<f32>(spotGain * spot), vec3<f32>(0.0), vec3<f32>(1.0));
    }
    var rn = vec2<f32>(0.0, 0.0);
    var tangency: f32 = 0.0;
    if (need_grad) {
      let la = u.glight;
      rn = vec2<f32>(surfaceNormal.x * la.x + surfaceNormal.y * la.y, -surfaceNormal.x * la.y + surfaceNormal.y * la.x);
      tangency = abs(rn.x);
    }
    var result = baseColor;
    if (bevelShadowStr >= 0.001 && inward < 23.0) {
      let lightFacing = -rn.y;
      let shadowShift = 6.0 * lightFacing;
      let penumbra = 2.0 * shadowShift;
      let bevelLeading = select(1.0, smoothstep(0.0, penumbra, inward), penumbra > 0.001);
      let bevelFalloff = 1.0 - smoothstep(0.0, 16.0, inward - shadowShift);
      let wrappedFacing = smoothstep(0.0, 1.0, lightFacing * 0.5 + 0.5);
      let bevelDir = mix(1.0, wrappedFacing, 0.5);
      let bevelShadow = clamp(bevelLeading * bevelFalloff * bevelDir * bevelShadowStr, 0.0, 1.0);
      result = max(result - transmittedColor * bevelShadow, vec3<f32>(0.0));
    }
    let clearVeilC = smoothstep(0.005, 0.102, col.a);
    if (in.v_c2.x > 0.01 && inward < 6.0 && regMix < 0.999) {
      let glintProfile = mix(
        clamp(1.0 - inward / 1.2, 0.0, 1.0) + 0.21 * clamp(1.0 - inward / 4.8, 0.0, 1.0),
        clamp(1.0 - inward / 1.35, 0.0, 1.0) + 0.24 * clamp(1.0 - inward / 5.5, 0.0, 1.0),
        clearVeilC
      );
      let dirLobe = pow(max(1.0 - tangency, 0.0), mix(0.85, 1.35, clearVeilC));
      let lobe = mix(mix(0.30, 0.08, clearVeilC), 1.0, dirLobe);
      let tabRimAmt = droplet * select(0.0, clamp((abs(in.v_pad.z) - 0.04) / 0.12, 0.0, 1.0), isRoleTab);
      let glintGain = max(0.58 * clearVeilC, 0.44 * tabRimAmt);
      let glint = clamp(in.v_c2.x * glintGain * lobe * glintProfile + spot * 0.08 * glintProfile, 0.0, 1.0) * (1.0 - regMix);
      let resLum = luma(result);
      let glintTarget = vec3<f32>(glintLum) + result * glintFaceGain + (result - vec3<f32>(resLum)) * glintVib;
      result = clamp(mix(result, glintTarget, glint), vec3<f32>(0.0), vec3<f32>(1.0));
      ga = mix(ga, 1.0, glint);
    }
    let clrWallW = clearVeilC * (1.0 - regMix);
    if (clrWallW > 0.001 && inward < 4.0) {
      let clrAcross = pow(max(1.0 - rn.y * rn.y, 0.0), 1.8);
      let clrInvS = 1.0 / max(u.scale, 1.0);
      let clrW0 = mix(max(0.20, 0.50 * clrInvS), max(0.28, 0.75 * clrInvS), clrAcross);
      let clrL  = mix(0.06, 0.12, clrAcross);
      let clrCov = mb_bevel_cov(sd_px, u.scale, clrW0, clrL);
      let clrHair = clamp(clrCov / max(materialAlpha, 0.001), 0.0, 1.0) * clrAcross * clrWallW;
      if (clrHair > 0.001) {
        let clrEnv = backdrop(p + surfaceNormal * 1.2);
        let clrBrightGate = smoothstep(0.55, 0.90, luma(clrEnv)) * 0.55;
        let clrWall = pow(max(clrEnv, vec3<f32>(1e-6)), vec3<f32>(1.75)) * 0.695;
        result = mix(result, clrWall, clrHair * clrBrightGate);
      }
    }
    if (regMix > 0.001) {
      let regDark = select(darkMixSaved, 1.0, is_dark);
      let regDarkRim = regDark * tintDarkEnv;
      let tintChroma = smoothstep(0.08, 0.16, colChroma);
      if (in.v_c2.x > 0.01 && inward < 12.0 && solidFade > 0.001) {
        let along = -rn.y;
        let lit = max(along, 0.0);
        let opp = max(-along, 0.0);
        let lit2 = lit * lit;
        let opp2 = opp * opp;
        let diagPos = max(rn.x * rn.y, 0.0) * 2.0;
        let diagNeg = max(-rn.x * rn.y, 0.0) * 2.0;
        let regLobe = 1.0 * (lit2 * lit2) + mix(0.96, 0.94, regDark) * (opp2 * opp2) + mix(0.22, 0.30, regDark) * (diagPos * diagPos) + mix(0.18, 0.24, regDark) * (diagNeg * diagNeg) + 0.06 * regDark;
        let regCore = exp(-max(0.0, inward - 0.15) / 0.55);
        let regTailLight = exp(-inward / 2.2);
        let regTailDark  = exp(-inward / 3.8);
        let regTail = mix(regTailLight, regTailDark, regDark);
        let resY = luma(result);
        let regEaseLight = 1.0 / max(1.0 - 0.75 * resY, 0.25);
        let regEase = mix(regEaseLight, pow(max(1.0 - resY, 0.0), 0.25), regDarkRim);
        let regRimGain = 1.0 * clamp(in.v_c2.x / 0.6, 0.0, 1.5);
        let regCoreW = mix(0.21, 0.24, regDark) * (1.0 - tintChroma);
        let regTailW = mix(0.030, 0.055, regDark) * (1.0 - tintChroma);
        var lipY = resY;
        if (inward < 3.0 && regDarkRim < 0.999 && tintChroma < 0.999) {
          let tang = vec2<f32>(-surfaceNormal.y, surfaceNormal.x) * 3.0;
          let lt1 = backdrop(sampleBase + disp + tang);
          let lt2 = backdrop(sampleBase + disp - tang);
          let avgBgY = (Y + luma(lt1) + luma(lt2)) * (1.0 / 3.0);
          lipY = clamp(luma(emission) + clamp(avgBgY * (1.0 + lift * (1.0 - avgBgY)) * transmittance, 0.0, 1.0), 0.0, 1.0);
        }
        let brightLip = smoothstep(0.77, 0.92, lipY) * (1.0 - regDarkRim) * (1.0 - tintChroma);
        let lipProfile = exp(-max(0.0, inward - 0.70) / 0.55);
        let tailShort = select(1.0, shortening, in.v_pad.w < -0.5);
        let regRim = (regRimGain * regLobe * (regEase * (regCoreW * regCore + regTailW * regTail) + 0.72 * brightLip * lipProfile) + spot * 0.10 * regCore) * solidFade * regMix * tailShort;
        let regDarkEff = select(darkMixSaved, 1.0 - brightTSaved, is_dark);
        let extRimCoreMask = 1.0 - smoothstep(0.55, 0.95, inward);
        let rimSrc = mix(refractColor, extRimEnv, extRimValid * extRimCoreMask * (1.0 - tintChroma));
        let rimSrcY = luma(rimSrc);
        let rimSrcChroma = rimSrc - vec3<f32>(rimSrcY);
        let rimPeak = max(0.0, max(rimSrcChroma.r, max(rimSrcChroma.g, rimSrcChroma.b)));
        let extRimW = extRimValid * extRimCoreMask * (1.0 - tintChroma);
        let rimTarget = clamp(vec3<f32>(1.0 - rimPeak * 0.25 * extRimW) + rimSrcChroma * mix(1.0, mix(1.12, 1.40, regDarkEff), extRimW), vec3<f32>(0.0), vec3<f32>(1.0));
        var neutralRimRes = mix(result, rimTarget, clamp(regRim, 0.0, 1.0));
        var gaRim = mix(ga, 1.0, clamp(regRim, 0.0, 1.0));
        if (extRimValid > 0.001 && inward < 1.2 && tintChroma < 0.999) {
          let extRimGate = smoothstep(0.0, 0.6, in.v_c2.x);
          let extDiff = smoothstep(0.02, 0.18, length(extRimEnv - rawRefractColor));
          let extLip = exp(-inward / 0.28) * (1.0 - smoothstep(0.65, 1.05, inward));
          let extDir = mix(0.62, 1.0, min(abs(rn.y) * 1.15, 1.0));
          let extY = luma(extRimEnv);
          let extCh = extRimEnv - vec3<f32>(extY);
          let lightLum = clamp(mix(0.985, extY, mix(0.24, 0.14, extBlurT)), 0.84, 0.985);
          let lightD = extCh * mix(0.95, 0.55, extBlurT);
          var sL: f32 = 1.0;
          if (lightD.r > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.r); } else if (lightD.r < -0.0001) { sL = min(sL, lightLum / (-lightD.r)); }
          if (lightD.g > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.g); } else if (lightD.g < -0.0001) { sL = min(sL, lightLum / (-lightD.g)); }
          if (lightD.b > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.b); } else if (lightD.b < -0.0001) { sL = min(sL, lightLum / (-lightD.b)); }
          let extReflLight = clamp(vec3<f32>(lightLum) + lightD * clamp(sL, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let darkLum = clamp(extY * 1.28 + 0.16, 0.0, 0.90);
          let darkD = extCh * mix(2.15, 2.75, extBlurT);
          var sD: f32 = 1.0;
          if (darkD.r > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.r); } else if (darkD.r < -0.0001) { sD = min(sD, darkLum / (-darkD.r)); }
          if (darkD.g > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.g); } else if (darkD.g < -0.0001) { sD = min(sD, darkLum / (-darkD.g)); }
          if (darkD.b > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.b); } else if (darkD.b < -0.0001) { sD = min(sD, darkLum / (-darkD.b)); }
          let extReflDark = clamp(vec3<f32>(darkLum) + darkD * clamp(sD, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let extRefl = mix(extReflLight, extReflDark, regDarkEff);
          let extMixW = clamp(mix(mix(0.65, 0.52, extBlurT), mix(0.88, 0.86, extBlurT), regDarkEff) * extRimGate * extDir * extLip * extDiff * extRimValid * solidFade * regMix * (1.0 - tintChroma), 0.0, 0.90);
          neutralRimRes = mix(neutralRimRes, extRefl, extMixW);
          gaRim = mix(gaRim, 1.0, extMixW);
        }
        if (tintChroma > 0.001) {
          let stainedT = select(0.0, 1.0 - smoothstep(0.81, 0.85, col.a), isTailBubble);
          let lightEnv = smoothstep(0.45, 0.85, Y) * stainedT;
          let tintCore = exp(-inward / 0.80);
          let tintTail = exp(-inward / 3.2);
          let lightRimMask = mix(1.0, smoothstep(0.38, 0.65, inward) * 0.40, lightEnv);
          let tintRimAmt = clamp(regRimGain * regLobe * (0.95 * tintCore + 0.12 * tintTail) * solidFade * regMix * tailShort * lightRimMask, 0.0, 1.0);
          let rLin = pow(max(result, vec3<f32>(0.0)), vec3<f32>(2.2));
          let brightTint = smoothstep(0.40, 0.70, resY);
          var tintLit = pow(clamp(rLin * (1.0 + mix(1.05, 0.65, brightTint) * tintRimAmt) + vec3<f32>(mix(0.007, 0.002, brightTint) * tintRimAmt), vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
          if (stainedT > 0.001) {
            let tReg = smoothstep(0.54, 0.62, col.a);
            let outerDarkW = (1.0 - smoothstep(0.28, 0.58, inward)) * lightEnv * solidFade * regMix;
            tintLit = tintLit * mix(1.0, 0.86, outerDarkW);
            let tintPeak = smoothstep(0.38, 0.62, inward) * exp(-max(0.0, inward - 0.65) / 0.55);
            let tintEdge = exp(-inward / 0.55);
            let rimProfile = mix(tintEdge, tintPeak, lightEnv);
            let rimStrength = mix(1.0, 0.82, lightEnv);
            let rimAmt = clamp(regRimGain * (regLobe * 0.68 + 0.10) * rimProfile * rimStrength * solidFade * regMix * stainedT * tailShort, 0.0, 0.68);
            let specCol = clamp(col.rgb * mix(1.65, 1.45, tReg) + vec3<f32>(mix(0.24, 0.12, tReg)), vec3<f32>(0.0), vec3<f32>(1.0));
            tintLit = mix(tintLit, specCol, rimAmt);
          }
          result = mix(neutralRimRes, tintLit, tintChroma);
          ga = mix(gaRim, mix(ga, 1.0, tintRimAmt), tintChroma);
        } else {
          result = neutralRimRes;
          ga = gaRim;
        }
      }
    }
    if (isModernDrop) {
      let backdropLuma = clamp(Y, 0.0, 1.0);
      let brightBg = smoothstep(0.35, 0.75, backdropLuma);
      let liftGain = select(select(select(0.098, 0.014, isRoleSeg), 0.025, isRoleTab), 0.020, isRoleLoupe);
      var dropRes = clamp(refractColor + vec3<f32>(liftGain * pressAmt * (1.0 - backdropLuma)), vec3<f32>(0.0), vec3<f32>(1.0));
      let domeScale = clamp(in.v_rect.w / 38.4, 0.80, 1.35);
      let sizeGate = smoothstep(28.0, 36.0, in.v_rect.w);
      let roleVol = select(select(select(1.0, mix(0.32, 0.30, brightBg), isRoleTab), 0.65, isRoleSeg), 0.0, isRoleLoupe);
      let upperFace = smoothstep(-0.15, 0.85, -surfaceNormal.y);
      let qTop = (inward - 8.5 * domeScale) / (6.2 * domeScale);
      let topEnv = exp(-qTop * qTop) * upperFace * smoothstep(0.55, 1.80, inward);
      dropRes = dropRes * (1.0 - mix(0.20, 0.082, brightBg) * roleVol * sizeGate * pressAmt * topEnv);
      let sideArc = pow(max(abs(surfaceNormal.x), 0.0), 1.6);
      let sideEnv = exp(-max(inward - 1.5, 0.0) / 4.2) * smoothstep(0.25, 1.20, inward);
      let sideVol = select(select(select(1.0, mix(0.25, 0.28, brightBg), isRoleTab), 0.55, isRoleSeg), 0.0, isRoleLoupe);
      dropRes = dropRes * (1.0 - mix(0.16, 0.065, brightBg) * sideVol * sizeGate * pressAmt * sideArc * sideEnv);
      let lowerFace = smoothstep(0.10, 0.85, surfaceNormal.y);
      let lowEnv = exp(-max(inward - 2.0, 0.0) / 5.5) * smoothstep(0.50, 1.60, inward);
      let lowVol = select(select(select(1.0, mix(0.30, 0.60, brightBg), isRoleTab), 0.45, isRoleSeg), mix(0.65, 0.45, brightBg), isRoleLoupe);
      dropRes = clamp(dropRes + vec3<f32>(mix(0.032, 0.025, brightBg) * lowerFace * lowEnv * lowVol * sizeGate * pressAmt), vec3<f32>(0.0), vec3<f32>(1.0));
      if (isRoleTab && tabRimS > 0.001 && pressAmt > 0.001 && inward < 14.0) {
        let wallBand = smoothstep(1.4, 4.2, inward) * (1.0 - smoothstep(8.2, 13.5, inward));
        let dirShade = mix(0.38, 1.0, smoothstep(-0.55, 0.75, -surfaceNormal.y) * 0.62 + 0.38 * abs(surfaceNormal.x));
        dropRes = dropRes * (1.0 - mix(0.14, 0.036, brightBg) * wallBand * dirShade * pressAmt * tabRimS);
        let botGlow = smoothstep(0.15, 0.90, surfaceNormal.y) * smoothstep(0.8, 2.6, inward) * (1.0 - smoothstep(5.0, 11.0, inward));
        dropRes = clamp(dropRes + vec3<f32>(mix(0.044, 0.026, brightBg) * botGlow * pressAmt * tabRimS), vec3<f32>(0.0), vec3<f32>(1.0));
      }
      let isThinLens = isRoleTab || isRoleLoupe;
      if (pressAmt > 0.001 && inward < 12.0) {
        let litTop = max(-surfaceNormal.y, 0.0);
        let litBot = max(surfaceNormal.y, 0.0);
        let lobeFloor = select(select(0.05, 0.14, isRoleLoupe), mix(0.10, 0.28, tabRimS), isRoleTab);
        let dirLobe = 0.96 * (litTop * litTop * litTop) + 1.00 * (litBot * litBot * litBot) + lobeFloor;
        let rimStart = select(0.45, 0.60, isRoleSw);
        let rimPeak  = select(0.75, 0.95, isRoleSw);
        let rimRise = smoothstep(rimStart, rimPeak, inward);
        let rimInset = max(inward - rimPeak, 0.0);
        let rimEnv = rimRise * (0.90 * exp(-rimInset / 0.36) + 0.12 * exp(-rimInset / 1.15));
        let tabRimBoost = select(select(0.24, 0.34, isRoleLoupe), mix(0.28, 0.52, tabRimS), isRoleTab);
        let tabRimBright = select(select(0.14, 0.34, isRoleLoupe), mix(0.34, 0.58, tabRimS), isRoleTab);
        let rimStr = mix(tabRimBoost, tabRimBright, brightBg) * dirLobe * rimEnv * pressAmt;
        dropRes = mix(dropRes, vec3<f32>(1.0), clamp(rimStr, 0.0, 1.0));
      }
      let across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.35);
      let invS = 1.0 / max(u.scale, 1.0);
      let hsWall = clamp(halfMinor / 19.2, 0.72, 1.25);
      let w0_top = select(select(0.24, mix(0.18, 0.20, brightBg), isThinLens), 0.30, isRoleSw) * hsWall;
      let w0_side = select(max(0.52 * hsWall, 1.55 * invS), max(0.24 * hsWall, 0.95 * invS), isThinLens);
      let w0_eff = mix(w0_top, w0_side, across);
      let L_eff  = select(mix(0.12, 0.42, across), mix(mix(0.08, 0.13, across), mix(0.10, 0.13, across), brightBg), isThinLens) * hsWall;
      let wallCov = mb_bevel_cov(sd_px, u.scale, w0_eff, L_eff);
      let wallRaw = clamp(wallCov / max(materialAlpha, 0.001), 0.0, 1.0);
      let wallBlend = wallRaw * select(0.94, 0.82, isThinLens) * pressAmt;
      if (wallBlend > 0.001) {
        let envBg = backdrop(p + surfaceNormal * 1.2);
        let envY = luma(envBg);
        let envChroma = max(envBg.r, max(envBg.g, envBg.b)) - min(envBg.r, min(envBg.g, envBg.b));
        let brightEnv = smoothstep(0.35, 0.75, envY);
        let satEnv = smoothstep(0.10, 0.35, envChroma);
        let wallMix = select(wallBlend, wallRaw * mix(mix(0.62, 0.56, tabRimS), mix(0.92, 0.76, tabRimS), brightEnv) * pressAmt, isThinLens);
        let tabMulDark = mix(0.50, 0.62, tabRimS);
        let tabMulBright = mix(mix(0.79, 0.72, across), mix(0.84, 0.79, across), tabRimS);
        let neutralMul = select(mix(0.26, mix(0.80, 0.72, across), brightEnv), mix(tabMulDark, tabMulBright, brightEnv), isThinLens);
        let neutralTint = envBg * neutralMul;
        let satTint = pow(max(envBg, vec3<f32>(0.0001)), vec3<f32>(1.25)) * mix(0.72, 0.84, select(0.0, tabRimS, isRoleTab));
        dropRes = mix(dropRes, mix(neutralTint, satTint, satEnv), wallMix);
      }
      if (!isRoleLoupe && pressAmt > 0.001 && inward < 12.0 && abs(in.v_pad.z) > 0.005) {
        let chromaGate = smoothstep(0.005, 0.04, abs(in.v_pad.z));
        let pBand = smoothstep(0.45, 0.75, inward) * (1.0 - smoothstep(1.35, 2.20, inward)) * pressAmt * chromaGate * (1.0 - tabRimS);
        let hw = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
        let pDark = mix(vec3<f32>(-0.025, 0.015, 0.045), vec3<f32>(0.048, 0.012, -0.032), hw);
        let pLight = mix(vec3<f32>(-0.085, 0.0, 0.0), vec3<f32>(-0.015, -0.075, -0.135), hw);
        let pAdd = mix(pDark, pLight, brightBg);
        dropRes = clamp(dropRes + pAdd * pBand, vec3<f32>(0.0), vec3<f32>(1.0));
      }
      result = mix(result, dropRes, droplet);
    } else if (is_drop) {
      let backdropLuma = clamp(Y, 0.0, 1.0);
      let brightBg = smoothstep(0.35, 0.75, backdropLuma);
      let liftGain = select(select(0.101, 0.008, isRoleSeg), 0.025, isRoleTab);
      let lensLift = liftGain * pressAmt * (1.0 - backdropLuma) * (1.0 - dropHairline);
      result = clamp(result + vec3<f32>(lensLift), vec3<f32>(0.0), vec3<f32>(1.0));
      let domeScale = clamp(in.v_rect.w / 38.0, 0.85, 1.35);
      let sizeGate = smoothstep(28.0, 36.0, in.v_rect.w);
      let upperFace = smoothstep(0.0, 0.75, -surfaceNormal.y);
      let qDome = (inward - 9.2 * domeScale) / (5.6 * domeScale);
      let domeEnv = exp(-qDome * qDome) * upperFace * smoothstep(0.65, 1.85, inward);
      let domeStr = mix(0.196, 0.086, brightBg) * sizeGate;
      result = result * (1.0 - domeStr * domeEnv * pressAmt);
      let lightSh = smoothstep(0.75, 1.80, inward) * (1.0 - smoothstep(4.5, 8.5, inward)) * upperFace * brightBg * sizeGate;
      result = result * (1.0 - 0.032 * lightSh * pressAmt);
      if (pressAmt > 0.001 && inward < 12.0) {
        let along = surfaceNormal.y;
        let lit = max(along, 0.0);
        let opp = max(-along, 0.0);
        let lobe = 1.0 * (lit * lit * lit) + 1.0 * (opp * opp * opp) + 0.14;
        let insetPt = max(0.0, inward - 0.60);
        let core = exp(-insetPt / 0.48);
        let shoulder = exp(-insetPt / 1.8);
        let ease = pow(max(1.0 - clamp(luma(result), 0.0, 1.0), 0.0), 0.30);
        let rimGain = select(select(1.0, 0.75, isRoleTab), 0.85, isRoleSeg);
        let rimLight = pressAmt * rimGain * lobe * ease * (0.205 * core + 0.025 * shoulder) * (1.0 - dropHairline);
        result = mix(result, vec3<f32>(1.0), clamp(rimLight, 0.0, 1.0));
      }
      if (isRoleSeg && pressAmt > 0.01) {
        let prismBand = smoothstep(0.40, 0.80, inward) * (1.0 - smoothstep(1.15, 1.85, inward)) * (1.0 - dropHairline) * pressAmt;
        if (prismBand > 0.001) {
          let hW = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
          let rawD = mix(vec3<f32>(-0.045, 0.015, 0.030), vec3<f32>(0.075, -0.015, -0.060), hW);
          let darkPrism = (rawD - vec3<f32>(luma(rawD))) * 0.60 * prismBand;
          let lightPrism = mix(vec3<f32>(-0.068, 0.0, 0.0), vec3<f32>(-0.055, -0.148, -0.188), hW) * prismBand;
          let pD = mix(darkPrism, lightPrism, brightBg);
          var sP: f32 = 1.0;
          if (pD.r > 0.0001) { sP = min(sP, (1.0 - result.r) / pD.r); } else if (pD.r < -0.0001) { sP = min(sP, result.r / (-pD.r)); }
          if (pD.g > 0.0001) { sP = min(sP, (1.0 - result.g) / pD.g); } else if (pD.g < -0.0001) { sP = min(sP, result.g / (-pD.g)); }
          if (pD.b > 0.0001) { sP = min(sP, (1.0 - result.b) / pD.b); } else if (pD.b < -0.0001) { sP = min(sP, result.b / (-pD.b)); }
          result = clamp(result + pD * clamp(sP, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
        }
      }
      if (dropHairline > 0.001) {
        let across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.75);
        let shadeTB = mix(0.047, 0.161, brightBg);
        let shadeEnds = mix(0.063, 0.239, brightBg);
        let shade = mix(shadeTB, shadeEnds, across) * pressAmt;
        result = max(result - vec3<f32>(shade * dropHairline), vec3<f32>(0.0));
      }
    }
    result = clamp(result + vec3<f32>(mb_dither(p * u.scale) / 255.0), vec3<f32>(0.0), vec3<f32>(1.0));
    var extUseCov = ext_cov;
    var contourDir = mix(1.0, tangency, contourDirAmt);
    if (outward > -0.5 && regMix > 0.001 && solidFade > 0.001) {
      let extAcross = pow(max(1.0 - rn.y * rn.y, 0.0), mix(1.6, 2.2, regDarkContour));
      let extRegDir = mix(mix(0.30, 1.0, extAcross), extAcross, regDarkContour);
      let extW0 = mix(0.28, 0.36, extAcross);
      let extL  = mix(0.08, 0.14, extAcross);
      let regExtCov = mb_bevel_cov(outward, u.scale, extW0, extL);
      extUseCov = mix(ext_cov, regExtCov, regMix);
      contourDir = mix(contourDir, extRegDir, regMix);
    }
    let extTintSuppress = select(1.0, mix(1.0 - smoothstep(0.08, 0.16, colChroma), 1.0, prominentT), isTailBubble);
    let extA = extUseCov * contourStr * contourDir * extTintSuppress * in.v_c2.w;
    let visA = materialAlpha * in.v_c2.w;
    if (u.opt_f.x > 0.5) { ga = max(ga, max(result.r, max(result.g, result.b))); }
    o = vec4<f32>(result * visA, clamp(visA * ga + extA, 0.0, 1.0));
    return o * cover;
  }

  if (kind == 8) {
    let s_rr = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    let d8 = sd_rr(p, in.v_rect, s_rr);
    let materialAlpha = clamp(0.5 - d8 * u.scale, 0.0, 1.0);
    if (materialAlpha < 0.005) { discard; }
    let halfMinor = max(min(in.v_rect.z, in.v_rect.w) * 0.5, 1.0);
    let inward = max(-d8, 0.0);
    let rawBevel = max(in.v_c2.y, 0.0);
    let rawAmount = max(in.v_c2.z, 0.0);
    let lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
    let bevel = rawBevel * lensScale;
    let amount = rawAmount * lensScale;
    var disp = vec2<f32>(0.0, 0.0);
    if (inward < bevel && bevel > 0.001 && amount > 0.001) {
      let e = 0.5;
      let grad = vec2<f32>(
        sd_rr(p + vec2<f32>(e, 0.0), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(e, 0.0), in.v_rect, s_rr),
        sd_rr(p + vec2<f32>(0.0, e), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(0.0, e), in.v_rect, s_rr)
      ) / (2.0 * e);
      let gradLen = length(grad);
      let surfaceNormal = select(vec2<f32>(0.0, 0.0), grad / gradLen, gradLen > 0.0001);
      let shortening = sqrt(clamp(gradLen, 0.0, 1.0));
      let bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
      let curve = select(1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0)), bevelX * bevelX, v_p.w <= 0.05);
      let mag = amount * curve * shortening;
      disp = surfaceNormal * (-mag);
    }
    let uv = (p + disp) * u.map.xy + u.map.zw;
    var fg = vec4<f32>(0.0);
    if (uv.x >= u.uvc.x && uv.x <= u.uvc.z && uv.y >= u.uvc.y && uv.y <= u.uvc.w) {
      fg = textureSampleLevel(u_bd, s_bd, uv, 0.0);
    }
    o = fg * (materialAlpha * col.a);
    return o * cover;
  }

  if (kind == 17) {
    let lp = in.v_ramp.xy;
    let sz = max(v_p.zw, vec2<f32>(1e-6));
    let edge = clamp(0.5 - ld17 / fw17, 0.0, 1.0);
    let uv = in.v_c2.xy + clamp(lp / sz, vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let dudx = (d_lp_dx / sz) * in.v_c2.zw;
    let dudy = (d_lp_dy / sz) * in.v_c2.zw;
    var pic = textureSampleGrad(u_img, s_img, clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    o = pic * (col.a * edge);
    return o * cover;
  }

  let hs = in.v_rect.zw * 0.5;
  let c = in.v_rect.xy + hs;
  let band = 1.0 + 2.0 / u.scale + select(max(v_p.z, 0.0), max(v_p.w, 0.5), kind == 2);
  let local_q = select(p - c, local_px / u.scale - hs,
      axis_aligned && (kind == 4 || (u.opt_f.y > 0.0 && (kind == 0 || kind == 2))));
  let rad = mb_corner_of(local_q, in.v_rr);
  var d = mb_sd_box(local_q, hs, rad, band);

  let tail_05 = (!SHORT_CLIP) && (kind == 0 || kind == 5) && (in.v_pad.w < -0.5) && (in.v_pad.w > -2.5) && (in.v_pad.y == 0.0) && (in.v_pad.z == 0.0);
  let s_rr0 = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
  if (!SHORT_CLIP) {
    if (tail_05) {
      d = sd_bubble_shape(p, in.v_rect, s_rr0, in.v_pad.w);
    } else if ((kind == 0 && in.v_pad.w >= 0.0) || kind == 5) {
      d = notch_cut(d, p, in.v_rect, in.v_pad);
    }
  }

  if (ONE_KIND == 4) {
    let uv = in.v_c2.xy + clamp(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, axis_aligned), vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let extent = max(select(in.v_rect.zw, size_px, axis_aligned), vec2<f32>(1e-6));
    let dudx = select(dpdx_p, vec2<f32>(1.0, 0.0), axis_aligned) / extent * in.v_c2.zw;
    let dudy = select(dpdy_p, vec2<f32>(0.0, 1.0), axis_aligned) / extent * in.v_c2.zw;
    var pic = mb_sample_pic(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    var edge = clamp(0.5 - d * u.scale, 0.0, 1.0);
    if (in.v_pad.z > 0.5) {
      let size = in.v_rect.zw / in.v_c2.zw;
      let lo = in.v_rect.xy - in.v_c2.xy * size;
      let hi = lo + size;
      var a = lo - p;
      var b = p - hi;
      if (axis_aligned) {
        a = -in.v_c2.xy * size - local_px / u.scale;
        b = local_px / u.scale - (vec2<f32>(1.0) - in.v_c2.xy) * size;
      }
      if (in.v_c2.x >= 0.0) { a.x = -1e9; }
      if (in.v_c2.y >= 0.0) { a.y = -1e9; }
      if (in.v_c2.x + in.v_c2.z <= 1.0) { b.x = -1e9; }
      if (in.v_c2.y + in.v_c2.w <= 1.0) { b.y = -1e9; }
      let q = max(a, b);
      let pd = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
      pic = pic * (in.v_pad.w * clamp(0.5 - pd * u.scale, 0.0, 1.0));
      pic = pic + vec4<f32>(col.rgb * in.v_pad.y, in.v_pad.y) * (1.0 - pic.a);
      if (in.v_pad.x < 0.5 && max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) <= 0.0 &&
          max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0 &&
          all(in.v_clip.xy >= in.v_rect.xy) && all(in.v_clip.zw <= in.v_rect.xy + in.v_rect.zw)) {
        edge = 1.0;
      }
    } else if (in.v_pad.z < -0.5) {
      pic = vec4<f32>(col.rgb * pic.a, pic.a);
    } else if (v_p.z > 0.0) {
      let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
      let bc = vec4<f32>(col.rgb, 1.0) * in.v_pad.y;
      pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
    } else {
      pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
    if (in.v_c2.x < -0.5) {
      let q = local_q - in.v_c2.yz;
      let hh = max(hs - vec2<f32>(in.v_c2.w), vec2<f32>(0.0));
      let r0 = mb_corner_of(q, in.v_rr);
      let hr_abs = max(abs(r0) - in.v_c2.w, 0.0);
      let hr = select(hr_abs, -hr_abs, r0 < 0.0);
      let inb = clamp(0.5 - d * u.scale, 0.0, 1.0);
      let sa = select(
        max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u.scale, 0.0, 1.0), 0.0),
        inb * (1.0 - mb_shadow(q, hh, hr, v_p.w)),
        v_p.w > 0.0
      );
      o = vec4<f32>(col.rgb, 1.0) * (col.a * sa);
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
    return o * cover;
  }

  let a = clamp(0.5 - d * u.scale, 0.0, 1.0);
  if (kind == 5) {
    var g3 = backdrop(p);
    // UIScrollEdgeEffect.soft's veil and saturation follow its mask, Core Animation's easeInEaseOut
    // (cubic-bezier(0.42, 0, 0.58, 1)) closed form within 1/255: 0.52 smoothstep + 0.48 smootherstep, to the 0.92
    let f_clamped = clamp(fade_r, 0.0, 1.0);
    let s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
    let s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
    let m_soft = 0.52 * s3 + 0.48 * s5;
    let soft_w = pow(max(m_soft, 0.0), 0.92);
    let ps = select(1.0, soft_w, prog_glass);
    let sat = select(v_p.z, mix(1.0, v_p.z, ps), prog_glass);
    g3 = max(mix(vec3<f32>(luma(g3)), g3, sat), vec3<f32>(0.0));
    let ta = select(col.a, col.a * soft_w, prog_glass);
    g3 = g3 * (1.0 - ta) + col.rgb * ta;
    if (in.v_c2.x + in.v_c2.y + in.v_c2.z > 0.0) {
      let edge = clamp(0.5 + (d + 0.5) * u.scale, 0.0, 1.0);
      var dLit: f32 = sd_rr(p - vec2<f32>(0.5), in.v_rect, in.v_rr);
      var dBack: f32 = sd_rr(p + vec2<f32>(0.5), in.v_rect, in.v_rr);
      if (!SHORT_CLIP) {
        dLit = select(notch_cut(dLit, p - vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p - vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
        dBack = select(notch_cut(dBack, p + vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p + vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
      }
      let lit = clamp(0.5 + dLit * u.scale, 0.0, 1.0);
      let back = clamp(0.5 + dBack * u.scale, 0.0, 1.0);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.x * edge);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.y * lit);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.z * back);
    }
    g3 = g3 + vec3<f32>(mb_dither(p * u.scale) * ps / 255.0);
    let edge_a = select(1.0, smoothstep(0.0, 0.04, fade_r), prog_glass);
    o = vec4<f32>(g3, 1.0) * (a * in.v_c2.w * edge_a);
    return o * cover;
  }
  if (kind == 16 && i32(floor(v_p.y + 0.5)) == 16) {
    let gd = in.v_pad.yz / max(length(in.v_pad.yz), 1e-6);
    let gt = clamp(dot(p - c, gd) / max(abs(in.v_rect.z * gd.x) + abs(in.v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
    let gf = mix(vec4<f32>(col.rgb, 1.0) * col.a, vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a, gt);
    let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
    o = vec4<f32>(gfrgb, gf.a) * a;
    return o * cover;
  }

  var fill = vec4<f32>(col.rgb, 1.0) * col.a;
  if (v_p.z > 0.0) {
    let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
    if (in.v_c2.a < 0.0) {
      let ra = min(-in.v_c2.a, 1.0);
      let denom = 1.0 - a * (1.0 - inner) * cover * ra;
      if (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) {
        o = fill * min((a * inner) / denom, 1.0 / cover);
      } else {
        o = vec4<f32>(0.0);
      }
      return o * cover;
    }
    let bc = vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a;
    fill = mix(bc, fill, inner);
  }
  o = fill * a;
  return o * cover;
}
`,Ys=`
override USE_CULL_IDX: bool = false;
struct FastUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};
struct FastInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  _r0: vec4<f32>, _r1: vec4<f32>, _r2: vec4<f32>, _r3: vec4<f32>,
  rr: vec4<f32>,
  _r5: vec4<f32>, _r6: vec4<f32>, _r7: vec4<f32>, _r8: vec4<f32>,
  _r9: vec4<f32>, _r10: vec4<f32>,
};
@group(0) @binding(0) var<uniform> u: FastUniforms;
@group(0) @binding(1) var<storage, read> insts: array<FastInst>;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

${Yl}

struct RectOut {
  @location(4) @interpolate(flat) rect_px: vec4<f32>,
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rect: vec4<f32>,
  @location(1) @interpolate(flat) v_color: vec4<f32>,
  @location(2) @interpolate(flat) v_clip: vec4<f32>,
  @location(3) @interpolate(flat) v_rr: vec4<f32>,
};

@vertex
fn vs_rect(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> RectOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_clip = inst.clip;
  let p0 = a_rect.xy - vec2<f32>(1.0);
  let p1 = a_rect.xy + a_rect.zw + vec2<f32>(1.0);
  let qlo = min(p0, p1);
  let qhi = max(p0, p1);
  let ep = 1.0 / max(u.scale, 0.25) + 0.5;
  let off_clip = (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
      qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
      qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep);
  let pos = p0 + corners[vid] * (a_rect.zw + vec2<f32>(2.0));
  let rel = pos - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var out: RectOut;
  out.rect_px = a_rect * u.scale;
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rect = a_rect;
  out.v_color = inst.color;
  out.v_clip = a_clip;
  out.v_rr = inst.rr;
  return out;
}

@fragment
fn fs_rect(in: RectOut) -> @location(0) vec4<f32> {
  let p = in.pos.xy / u.scale + u.origin;
  if (p.x < in.v_clip.x || p.y < in.v_clip.y || p.x > in.v_clip.z || p.y > in.v_clip.w) {
    discard;
  }
  let hs = in.v_rect.zw * 0.5;
  let rel = select(p - (in.v_rect.xy + hs), (in.pos.xy + u.origin * u.scale - in.rect_px.xy) / u.scale - hs, u.opt_f.y > 0.0);
  let rad = mb_corner_of(rel, in.v_rr);
  var d: f32;
  if (rad == 0.0) {
    let q = abs(rel) - hs;
    d = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
  } else {
    d = mb_sd_box(rel, hs, rad, 1.0 + 2.0 / u.scale);
  }
  return (vec4<f32>(in.v_color.rgb, 1.0) * in.v_color.a) * clamp(0.5 - d * u.scale, 0.0, 1.0);
}

@fragment
fn fs_flat(in: RectOut) -> @location(0) vec4<f32> {
  return vec4<f32>(in.v_color.rgb, 1.0) * in.v_color.a;
}
`,js=`
override USE_CULL_IDX: bool = false;
struct FastUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};
struct FastInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  _r0: vec4<f32>, _r1: vec4<f32>, _r2: vec4<f32>,
  _r3: vec4<f32>, _r4: vec4<f32>, _r5: vec4<f32>, _r6: vec4<f32>,
  _r7: vec4<f32>, _r8: vec4<f32>, _r9: vec4<f32>, _r10: vec4<f32>,
};
@group(0) @binding(0) var<uniform> u: FastUniforms;
@group(0) @binding(1) var<storage, read> insts: array<FastInst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

struct GlyphOut {
  @location(4) @interpolate(flat) rect_px: vec4<f32>,
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rect: vec4<f32>,
  @location(1) @interpolate(flat) v_color: vec4<f32>,
  @location(2) @interpolate(flat) v_c2: vec4<f32>,
  @location(3) @interpolate(flat) v_clip: vec4<f32>,
};

@vertex
fn vs_glyph(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> GlyphOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_clip = inst.clip;
  let qlo = min(a_rect.xy, a_rect.xy + a_rect.zw);
  let qhi = max(a_rect.xy, a_rect.xy + a_rect.zw);
  let ep = 1.0 / max(u.scale, 0.25) + 0.5;
  let off_clip = (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
      qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
      qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep);
  let pos = a_rect.xy + corners[vid] * a_rect.zw;
  let rel = pos - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var out: GlyphOut;
  out.rect_px = a_rect * u.scale;
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rect = a_rect;
  out.v_color = inst.color;
  out.v_c2 = inst.c2;
  out.v_clip = a_clip;
  return out;
}

@fragment
fn fs_glyph(in: GlyphOut) -> @location(0) vec4<f32> {
  let p = in.pos.xy / u.scale + u.origin;
  if (p.x < in.v_clip.x || p.y < in.v_clip.y || p.x > in.v_clip.z || p.y > in.v_clip.w) {
    discard;
  }
  let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
  let r0 = in.v_rect.xy * u.scale;
  let r0i = floor(r0 + vec2<f32>(0.5));
  let exact = (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
  let px = in.pos.xy + u.origin * u.scale;
  let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, (px - in.rect_px.xy) / in.rect_px.zw, u.opt_f.y > 0.0) * in.v_c2.zw,
      floor(select(p * u.scale, px, u.opt_f.y > 0.0) - r0i) + vec2<f32>(0.5), exact);
  let layer = max(floor(in.v_c2.y / ${ot}.0), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${ot}.0);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${ot}.0;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function jl(n){if(!n)return;if(n.destroyed=!0,n.frameScopeTimers){for(const p of n.frameScopeTimers)clearTimeout(p),n.deviceFrameScopeTimers&&n.deviceFrameScopeTimers.delete(p);n.frameScopeTimers.clear(),n.deviceFrameScopeTimers=null}const b=p=>{if(p&&p.tex)try{p.tex.destroy()}catch{}};if(b(n.cv),b(n.cv2),n.lvSets){for(const p of n.lvSets.values()){if(p.lv)for(const B of p.lv)b(B);if(p.lvTmp)for(const B of p.lvTmp)b(B)}n.lvSets.clear()}else{if(n.lv)for(const p of n.lv)b(p);if(n.lvTmp)for(const p of n.lvTmp)b(p)}if(n.lv=null,n.lvTmp=null,n.lvW=0,n.lvH=0,n.lensLv){for(const p of n.lensLv)b(p);n.lensLv=null}if(n.blTex){for(const p of n.blTex)b(p);n.blTex=null}if(n.blPy){for(const p of n.blPy)b(p);n.blPy=null}if(n.blPyW=0,n.blPyH=0,n.blPyCache=null,n.glassSlots){for(const p of n.glassSlots)b(p),p.tex=null,p.view=null,p.under=null,p.underN=0,p.refs=null,p.valid=!1;n.glassSlots=null}if(n.adTex){for(const p of n.adTex)b(p);n.adTex=null}if(b(n.adPeakTex),n.adPeakTex=null,n.veilTex){for(const p of n.veilTex)b(p);n.veilTex=null}if(n.ctx&&typeof n.ctx.unconfigure=="function")try{n.ctx.unconfigure()}catch{}n.cv=null,n.cv2=null,n.cvOk=!1,n.swapOk=!1,n.solidBundle=null,n.ctx=null}function yi(n){if(n){if(n.prewarmTimer&&(clearTimeout(n.prewarmTimer),n.prewarmTimer=0),n.frameScopeTimers){for(const b of n.frameScopeTimers)clearTimeout(b);n.frameScopeTimers.clear()}if(n.fullCoreTimer&&(clearTimeout(n.fullCoreTimer),n.fullCoreTimer=0),n.fullCoreCancel){const b=n.fullCoreCancel;n.fullCoreCancel=null;try{b()}catch{}}if(n.pipelineJobs){for(const b of n.pipelineJobs.values())b.finished=!0,b.timer&&(clearTimeout(b.timer),b.timer=0);n.pipelineJobs.clear()}for(;n.pipelineQueue&&n.pipelineQueue.length>0;){const b=n.pipelineQueue.shift();b.finished=!0,b.timer&&(clearTimeout(b.timer),b.timer=0);try{b.resolve(null)}catch{}}if(n.pipelineWaiters){for(const b of[...n.pipelineWaiters])try{b(null)}catch{}n.pipelineWaiters.clear()}n.pipelinePromises&&n.pipelinePromises.clear(),n.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function $s(){const n=l.wgpuState;l.wgpuState=null,n?(n.lost=!0,yi(n)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),jl(l.wgpuWin),l.wgpuWin=null;for(let b=0;b<Ja;b++){const p=Jt[b];p&&p.wgpuWin&&(jl(p.wgpuWin),p.wgpuWin=null)}for(const b of Ri.values())if(b&&b.wgpuTex){try{b.wgpuTex.destroy()}catch{}b.wgpuTex=null,b.wgpuView=null,b.wgpuView0=null}for(const b of fs.values())if(b&&b.wgpuTex){try{b.wgpuTex.destroy()}catch{}b.wgpuTex=null,b.wgpuView=null,b.wgpuView0=null}for(const b of Bl.values())b.wgpuTex&&ss(b);for(const b of xs.values())if(b&&b.wgpuTex){try{b.wgpuTex.destroy()}catch{}b.wgpuTex=null,b.wgpuView=null}if(n){n.lost=!0;try{n.atlasTex&&n.atlasTex.destroy()}catch{}try{n.standTex&&n.standTex.destroy()}catch{}try{n.instBuf&&n.instBuf.destroy()}catch{}n.instShadowU32=null,n.instShadowI32=null,n.instShadowF32=null,Vi(n);try{n.uboBuf&&n.uboBuf.destroy()}catch{}n.uboShadowU32=null,Ki(n);try{n.postUboBuf&&n.postUboBuf.destroy()}catch{}try{n.adUboBuf&&n.adUboBuf.destroy()}catch{}try{n.meshUboBuf&&n.meshUboBuf.destroy()}catch{}try{n.blitUboBuf&&n.blitUboBuf.destroy()}catch{}try{n.blurCsUboBuf&&n.blurCsUboBuf.destroy()}catch{}n.blurCsUboBuf=null;try{n.cullDummyIdxBuf&&n.cullDummyIdxBuf.destroy()}catch{}n.cullDummyIdxBuf=null;try{n.cullIdxBuf&&n.cullIdxBuf.destroy()}catch{}n.cullIdxBuf=null;try{n.wgCountsBuf&&n.wgCountsBuf.destroy()}catch{}n.wgCountsBuf=null;try{n.wgOffsetsBuf&&n.wgOffsetsBuf.destroy()}catch{}n.wgOffsetsBuf=null;try{n.indirectBuf&&n.indirectBuf.destroy()}catch{}n.indirectBuf=null;try{n.cullUboBuf&&n.cullUboBuf.destroy()}catch{}n.cullUboBuf=null,n.cullUboShadowU32=null,Hi(n),n.cullBg=null;try{n.meshVbo&&n.meshVbo.destroy()}catch{}try{n.meshIbo&&n.meshIbo.destroy()}catch{}n.pendingMipmaps&&(n.pendingMipmaps.length=0),n.pendingMipTex&&n.pendingMipTex.clear(),n.mipBaseOnlyTex&&n.mipBaseOnlyTex.clear(),n.device&&as(n.device)}}function fl(n,b){if(!n||!b||b.length===0)return;let p=!1;for(let B=0;B<b.length;B++){const L=b[B];!L||!L.tex||(n.pendingMipTex&&n.pendingMipTex.delete(L.tex),n.mipBaseOnlyTex&&n.mipBaseOnlyTex.delete(L.tex),(L.retries||0)>0&&(p=!0))}p&&!n.lost&&!l.stopped&&(Bi(!0),be.requestFrame())}function ni(n,b){if(!n||n.lost||!b||b.length===0)return;n.pendingMipmaps||(n.pendingMipmaps=[]);let p=!1;for(let B=b.length-1;B>=0;B--){const L=b[B];if(!L||!L.tex||L.mips<=1)continue;const V=(L.retries||0)+1;V<=3?(L.retries=V,n.pendingMipTex&&n.pendingMipTex.add(L.tex),n.pendingMipmaps.some(ye=>ye.tex===L.tex)||(n.pendingMipmaps.unshift(L),p=!0)):(n.pendingMipTex&&n.pendingMipTex.delete(L.tex),n.mipBaseOnlyTex&&n.mipBaseOnlyTex.add(L.tex),be.log("invar webgpu mipmap generation dropped after 3 retries"))}p&&dl(n)}function pl(n,b,p,B=null,L=null){if(!n||n.lost||!p||p.length===0)return!1;let V=!1;for(let ye=0;ye<p.length;ye++){const de=p[ye];if(!de||!de.tex||de.mips<=1)continue;let $e=null;try{$e=n.getMipPipeline?n.getMipPipeline(de.format):null}catch(Oe){be.log("invar webgpu mipmap pipeline error: "+Oe),$e=null}if(!$e){B&&B.push(de);continue}try{for(let Oe=1;Oe<de.mips;Oe++){const Ct=de.tex.createView({baseMipLevel:Oe-1,mipLevelCount:1}),Ft=de.tex.createView({baseMipLevel:Oe,mipLevelCount:1}),Qt=n.device.createBindGroup({layout:n.mipBgl,entries:[{binding:0,resource:Ct},{binding:1,resource:n.linearClamp}]}),Zt=b.beginRenderPass({colorAttachments:[{view:Ft,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});Zt.setPipeline($e),Zt.setBindGroup(0,Qt),Zt.draw(3,1,0,0),Zt.end()}V=!0,L&&L.push(de)}catch(Oe){be.log("invar webgpu mipmap encode error: "+Oe),B&&B.push(de)}}return V}function dl(n){if(!n||n.lost||n.mipmapFlushScheduled||!n.pendingMipmaps||n.pendingMipmaps.length===0)return;n.mipmapFlushScheduled=!0;const b=n.gen;queueMicrotask(()=>{if(n.mipmapFlushScheduled=!1,n.lost||n.gen!==b||l.deviceGen!==b){n.pendingMipmaps&&(n.pendingMipmaps.length=0),n.pendingMipTex&&n.pendingMipTex.clear();return}if(!n.pendingMipmaps||n.pendingMipmaps.length===0)return;const p=n.pendingMipmaps.splice(0),B=[],L=[];try{const V=n.device.createCommandEncoder();pl(n,V,p,B,L)&&(n.queue.submit([V.finish()]),fl(n,L)),B.length>0&&ni(n,B)}catch(V){be.log("invar webgpu mipmap flush error: "+V),ni(n,p)}})}function $l(n,b,p,B,L="rgba8unorm"){const V=l.wgpuState;if(!(!V||V.lost||!n||B<=1)){V.pendingMipmaps||(V.pendingMipmaps=[]),V.pendingMipTex&&V.pendingMipTex.add(n),V.mipBaseOnlyTex&&V.mipBaseOnlyTex.delete(n);for(let ye=0;ye<V.pendingMipmaps.length;ye++)if(V.pendingMipmaps[ye].tex===n){V.pendingMipmaps[ye].mips=B,V.pendingMipmaps[ye].format=L,V.pendingMipmaps[ye].retries=0,dl(V);return}V.pendingMipmaps.push({tex:n,mips:B,format:L,retries:0}),dl(V)}}function Xs(n,b,p){const B=l.wgpuState;if(!B||B.lost||!(n>0&&b>0))return null;const L=Xr(n,b);try{const V=B.device.createTexture({size:[n,b,1],mipLevelCount:L,format:"rgba8unorm",usage:dt|kt|vt});return B.queue.writeTexture({texture:V,mipLevel:0},p,{bytesPerRow:n*4,rowsPerImage:b},[n,b,1]),L>1&&$l(V,n,b,L),Bi(!0),{tex:V,view:V.createView(),w:n,h:b,mips:L}}catch{return null}}function Js(n){const b=l.wgpuState;if(!b||b.lost||!n)return null;const p=n.width|0,B=n.height|0;if(!(p>0&&B>0))return null;const L=Xr(p,B);try{const V=b.device.createTexture({size:[p,B,1],mipLevelCount:L,format:"rgba8unorm",usage:dt|kt|vt});return b.queue.copyExternalImageToTexture({source:n},{texture:V,premultipliedAlpha:!0},[p,B]),L>1&&$l(V,p,B,L),Bi(!0),{tex:V,view:V.createView(),w:p,h:B,mips:L}}catch{return null}}function Qs(n,b=null){const p=l.wgpuState;if(!p||p.lost||!n)return!1;const B=b||n.shown;if(!B)return!1;const L=(B.videoWidth||B.displayWidth||B.codedWidth||B.width||0)|0,V=(B.videoHeight||B.displayHeight||B.codedHeight||B.height||0)|0;if(L>0&&V>0){if(b&&Math.max(L,V)>p.device.limits.maxTextureDimension2D)return!1;if(!n.wgpuTex||n.wgpuW!==L||n.wgpuH!==V){if(n.wgpuTex)try{n.wgpuTex.destroy()}catch{}n.wgpuTex=p.device.createTexture({size:[L,V,1],format:"rgba8unorm",usage:dt|kt|vt}),n.wgpuView=n.wgpuTex.createView(),n.wgpuW=L,n.wgpuH=V}try{return p.queue.copyExternalImageToTexture({source:B},{texture:n.wgpuTex,premultipliedAlpha:!0},[L,V]),b||Bi(!0),!0}catch(ye){if(b)throw ye;return!1}}}function Zs(n,b,p){const B=l.wgpuState;if(!B||B.lost||!B.atlasTex||!p)return!1;const L=Math.floor(b/ot),V=p.width|0,ye=p.height|0;if(L<0||L>=l.atlasPagesN||!(V>0&&ye>0))return!1;const de=p.data,$e=new Uint8Array(V*ye*4);for(let Oe=0;Oe<$e.length;Oe+=4){const Ct=de[Oe+3];Ct===255?($e[Oe]=de[Oe],$e[Oe+1]=de[Oe+1],$e[Oe+2]=de[Oe+2],$e[Oe+3]=255):Ct>0&&($e[Oe]=(de[Oe]*Ct+127)/255|0,$e[Oe+1]=(de[Oe+1]*Ct+127)/255|0,$e[Oe+2]=(de[Oe+2]*Ct+127)/255|0,$e[Oe+3]=Ct)}try{return B.queue.writeTexture({texture:B.atlasTex,origin:[n,b-L*ot,L]},$e,{bytesPerRow:V*4,rowsPerImage:ye},[V,ye,1]),!0}catch{return!1}}function en(n,b,p,B,L){const V=l.wgpuState;if(!V||V.lost||!V.atlasTex)return!1;const ye=Math.floor(b/ot);try{return V.queue.writeTexture({texture:V.atlasTex,origin:[n,b-ye*ot,ye]},L,{bytesPerRow:p*4,rowsPerImage:B},[p,B,1]),!0}catch{return!1}}function tn(n){const b=l.wgpuState;if(!b||b.lost)return!1;const p=Math.min(n,l.atlasPagesN);try{const B=b.device.createTexture({size:[ot,ot,Math.max(1,n)],format:"rgba8unorm",usage:dt|kt|Dt});if(b.atlasTex&&p>0){const L=b.device.createCommandEncoder();for(let V=0;V<p;V++)L.copyTextureToTexture({texture:b.atlasTex,origin:[0,0,V]},{texture:B,origin:[0,0,V]},[ot,ot,1]);b.queue.submit([L.finish()])}if(b.atlasTex)try{b.atlasTex.destroy()}catch{}return b.atlasTex=B,b.atlasView=B.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,n)}),b.frameBg=null,!0}catch{return!1}}function ln(n){const b=n&32768?-1:1,p=n>>10&31,B=n&1023;return p===0?b*Math.pow(2,-14)*(B/1024):p===31?B?NaN:b*(1/0):b*Math.pow(2,p-15)*(1+B/1024)}async function Xl(n,b,p,B,L,V=null,ye=null){const de=l.wgpuState;if(!de||de.lost||!n||!(b>0&&p>0))return null;const $e=l.deviceGen,Ct=b*(L?8:4),Ft=b*4,Qt=Math.ceil(Ct/256)*256,Zt=Qt*p,ei=de.device.createBuffer({size:Zt,usage:Ts|tt});let oi=null;try{const el=de.device.createCommandEncoder();let ml=n;if(V&&ye&&de.blitIntoView&&(oi=de.device.createTexture({size:[b,p,1],format:ye,usage:vt|Dt}),de.blitIntoView(el,V,oi.createView(),ye,b,p,0,0),ml=oi),el.copyTextureToBuffer({texture:ml},{buffer:ei,bytesPerRow:Qt,rowsPerImage:p},[b,p,1]),de.queue.submit([el.finish()]),await ei.mapAsync(Rs),l.deviceGen!==$e||!l.wgpuState||l.wgpuState.lost){try{ei.unmap()}catch{}return null}const vl=ei.getMappedRange(),ci=new Uint8Array(Ft*p);if(L){const ui=new Uint16Array(vl),wi=Qt>>1;for(let Tt=0;Tt<p;Tt++){const pe=Tt*wi,_t=Tt*Ft;for(let rt=0;rt<Ft;rt++){const Si=ln(ui[pe+rt]);ci[_t+rt]=Si>0?Si>=1?255:Math.round(Si*255):0}}}else{const ui=new Uint8Array(vl);for(let wi=0;wi<p;wi++){const Tt=wi*Qt,pe=wi*Ft;if(B)for(let _t=0;_t<Ft;_t+=4)ci[pe+_t]=ui[Tt+_t+2],ci[pe+_t+1]=ui[Tt+_t+1],ci[pe+_t+2]=ui[Tt+_t],ci[pe+_t+3]=ui[Tt+_t+3];else ci.set(ui.subarray(Tt,Tt+Ft),pe)}}return ei.unmap(),{w:b,h:p,px:ci}}catch{return null}finally{try{oi&&oi.destroy()}catch{}try{ei.destroy()}catch{}}}function rn(n){const{adapter:b,device:p,coreMod:B,surfFmt:L}=n,V=B;let ye=null,de="idle",$e=null,Oe=null,Ct=null,Ft=null,Qt=null,Zt=null,ei=null,oi=null;const el=()=>(oi||(oi=p.createShaderModule({label:"invar-blit",code:Ns})),oi),ml=()=>(Oe||(Oe=p.createShaderModule({label:"invar-mip",code:Bs})),Oe),vl=()=>(Ct||(Ct=p.createShaderModule({label:"invar-post",code:qs})),Ct),ci=()=>(Ft||(Ft=p.createShaderModule({label:"invar-ad",code:Ws})),Ft),ui=()=>(Qt||(Qt=p.createShaderModule({label:"invar-mesh",code:Is})),Qt),wi=()=>(Zt||(Zt=p.createShaderModule({label:"invar-rect",code:Ys})),Zt),Tt=()=>(ei||(ei=p.createShaderModule({label:"invar-glyph",code:js})),ei),pe=p.queue,_t=p.limits||{},rt=Math.max(256,_t.minUniformBufferOffsetAlignment||256),Si=Math.ceil(624/rt)*rt,oa=Si/4,Jl=Math.ceil(176/rt)*rt,ca=Jl/4,Ql=Math.ceil(80/rt)*rt,ua=Ql/4,Zl=Math.ceil(96/rt)*rt,fa=Zl/4,er=Math.ceil(16/rt)*rt,pa=er/4,da=Math.ceil(80/rt)*rt,cn=da/4,ma=Math.ceil(64/rt)*rt,un=ma/4,tr=Math.min(_t.maxStorageBufferBindingSize||128*1024*1024,_t.maxBufferSize||256*1024*1024),fi=p.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),ir=p.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),_l=p.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),xl=p.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),lr=p.createPipelineLayout({bindGroupLayouts:[ir,_l,xl]}),rr=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),va=p.createPipelineLayout({bindGroupLayouts:[rr]}),ar=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),_a=p.createPipelineLayout({bindGroupLayouts:[ar]}),sr=p.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),xa=p.createPipelineLayout({bindGroupLayouts:[sr]}),ga=p.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),fn=p.createPipelineLayout({bindGroupLayouts:[ga]}),nr=new Map,or=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),ba=p.createPipelineLayout({bindGroupLayouts:[or]}),cr=new Map,ur=p.createTexture({size:[1,1,1],format:"rgba8unorm",usage:dt|kt});pe.writeTexture({texture:ur},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const tl=ur.createView(),pn=p.createBindGroup({layout:_l,entries:[{binding:0,resource:tl},{binding:1,resource:fi}]}),dn=p.createBindGroup({layout:xl,entries:[{binding:0,resource:tl},{binding:1,resource:tl},{binding:2,resource:tl},{binding:3,resource:fi}]}),ha=p.createTexture({size:[ot,ot,Math.max(1,l.atlasPagesN)],format:"rgba8unorm",usage:dt|kt|Dt}),mn=ha.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,l.atlasPagesN)});let gl=4096*D*4;gl>tr&&(gl=Math.floor(tr/(D*4))*(D*4));let vn=p.createBuffer({size:Math.max(D*4*16,gl),usage:Di|tt});const _n=p.createBuffer({size:16,usage:Di|tt}),ya=_t.maxBufferSize||256*1024*1024;let fr=Math.min(512,Math.max(16,Math.floor(ya/Si))),xn=p.createBuffer({size:fr*Si,usage:At|tt}),wa=new Float32Array(fr*oa),gn=new Int32Array(wa.buffer),pr=256,bn=p.createBuffer({size:pr*Jl,usage:At|tt}),hn=new Float32Array(pr*ca),dr=128,yn=p.createBuffer({size:dr*Ql,usage:At|tt}),wn=new Float32Array(dr*ua),mr=128,Sn=p.createBuffer({size:mr*Zl,usage:At|tt}),kn=new Float32Array(mr*fa),vr=64,Cn=p.createBuffer({size:vr*er,usage:At|tt}),Ln=new Int32Array(vr*pa);const Sa=new WeakMap,t={adapter:b,device:p,queue:pe,surfFmt:L,coreMod:B,linearClamp:fi,bglFrame:ir,bglImg:_l,bglOpt:xl,pipelineLayout:lr,bglPost:rr,postLayout:va,bglAd:ar,adLayout:_a,bglMesh:sr,meshLayout:xa,mipBgl:ga,mipPipelines:nr,getMipPipeline:null,bglBlit:or,blitLayout:ba,blitPipelines:cr,blitIntoView:null,standTex:ur,standView:tl,standImgBg:pn,standOptBg:dn,atlasTex:ha,atlasView:mn,instBuf:vn,instBufBytes:gl,maxStorageBytes:tr,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:rt,uboStride:Si,uboFloats:oa,uboCapSlots:fr,maxUboBufBytes:ya,uboBuf:xn,uboCpu:wa,uboI32:gn,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:Jl,postUboFloats:ca,postUboCap:pr,postUboBuf:bn,postUboCpu:hn,adUboStride:Ql,adUboFloats:ua,adUboCap:dr,adUboBuf:yn,adUboCpu:wn,meshUboStride:Zl,meshUboFloats:fa,meshUboCap:mr,meshUboBuf:Sn,meshUboCpu:kn,blitUboStride:er,blitUboFloats:pa,blitUboCap:vr,blitUboBuf:Cn,blitUboI32:Ln,blurCsUboStride:da,blurCsUboFloats:cn,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:_n,cullUboStride:ma,cullUboFloats:un,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let r=t.pendingMipmaps.length-1;r>=0;r--)t.pendingMipmaps[r].tex===e&&t.pendingMipmaps.splice(r,1)},lost:!1,gen:l.deviceGen};function _r(e){if(!e)return t.standImgBg;let r=Sa.get(e);return r||(r=p.createBindGroup({layout:_l,entries:[{binding:0,resource:e},{binding:1,resource:fi}]}),Sa.set(e,r)),r}const Pn=new WeakMap,Tn=new WeakMap,Mn=new WeakMap,Rn=new WeakMap,zn=new WeakMap;function il(e,r,i){let s=e;for(let m=0;m<r.length-1;m++){let a=s.get(r[m]);a||(a=new WeakMap,s.set(r[m],a)),s=a}const o=r[r.length-1];let u=s.get(o);return u||(u=i(),s.set(o,u)),u}function Un(e,r,i){const s=e||t.standView,o=r||t.standView,u=i||t.standView;return s===t.standView&&o===t.standView&&u===t.standView?t.standOptBg:il(Pn,[s,o,u],()=>p.createBindGroup({layout:xl,entries:[{binding:0,resource:s},{binding:1,resource:o},{binding:2,resource:u},{binding:3,resource:fi}]}))}function bl(){return t.frameBg||(t.frameBg=p.createBindGroup({layout:ir,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function ka(e){const r=e*D*4;if(r>t.maxStorageBytes)return!1;if(r<=t.instBufBytes)return!0;let i=t.instBufBytes;for(;i<r;)i=Math.min(t.maxStorageBytes,i*2);if(i<r)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=i,t.instBuf=p.createBuffer({size:i,usage:Di|tt}),t.frameBg=null,t.cullBg=null,Vi(t),!0}function xr(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let i=t.uboCapSlots;for(;i<e;)i*=2;if(i*t.uboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.uboStride)),i<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=i,t.uboBuf=p.createBuffer({size:i*t.uboStride,usage:At|tt});const s=new Float32Array(i*t.uboFloats);return s.set(t.uboCpu),t.uboCpu=s,t.uboI32=new Int32Array(s.buffer),t.frameBg=null,Ki(t),!0}const hl=76007|1<<20|1<<21;function Dn(e,r,i){if(e[r+44]!==0||e[r+45]!==0||e[r+46]!==0||e[r+47]!==0)return!1;if(e[r+24]===0&&e[r+25]===0&&e[r+26]===0&&e[r+27]===0)return!0;const s=e[r+5],o=s===0||s===16;if(!o&&s!==1&&s!==11||e[r+20]!==0||e[r+23]!==0||s===0&&e[r+22]!==0||e[r+32]!==0||e[r+35]!==0||!(i>=.25&&i<=16))return!1;const u=e[r],m=e[r+1],a=e[r+2],d=e[r+3],f=e[r+60],v=e[r+61],c=e[r+62],w=e[r+63];if(!(a>0&&d>0&&f<c&&v<w&&u>=-32768&&m>=-32768&&u+a<=32768&&m+d<=32768&&f>=-32768&&v>=-32768&&c<=32768&&w<=32768))return!1;const g=(o?1:0)+.5/i+.125,y=u-f-g,Z=m-v-g,z=c-(u+a)-g,H=w-(m+d)-g,O=1+2/i;for(let M=0;M<4;M++){const S=e[r+24+M];if(S===0)continue;const h=1.25*S;if(!(h>0&&h<=32768&&e[r+28+M]===1))return!1;const x=M===0||M===3?y:z,Y=M<2?Z:H;if(x>h||Y>h)continue;const k=Math.max(h-x,0),$=Math.max(h-Y,0);if(!(h>O&&k*k+$*$<(h-O)*(h-O)))return!1}return!0}function An(e,r){if(!l.fastRectOn)return!1;const i=r*D;return Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0&&e[i+32]===0&&e[i+4]>=0&&e[i+36]===0&&e[i+37]===0&&e[i+38]===0&&e[i+39]===0&&e[i+44]===0&&e[i+45]===0&&e[i+46]===0&&e[i+47]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0}function Ca(e,r,i,s,o,u,m){if(!(i>0&&s>0))return!1;const a=r*D;return Math.round(e[a+5])===0&&e[a+2]>0&&e[a+3]>0&&e[a+4]===0&&e[a+6]<=0&&e[a+20]===0&&e[a+21]===0&&e[a+22]===0&&e[a+23]===0&&e[a+24]<=0&&e[a+25]<=0&&e[a+26]<=0&&e[a+27]<=0&&e[a+32]===0&&e[a+36]===0&&e[a+37]===0&&e[a+38]===0&&e[a+39]===0&&e[a+44]===0&&e[a+45]===0&&e[a+46]===0&&e[a+47]===0&&e[a+53]===0&&e[a+55]===0&&e[a+57]===0&&e[a+59]===0&&e[a]<=0&&e[a+1]<=0&&e[a]+e[a+2]>=i&&e[a+1]+e[a+3]>=s&&e[a+16]<=0&&e[a+17]<=0&&e[a+18]>=i&&e[a+19]>=s&&Math.abs(e[a+11]-1)<=1e-6&&Math.abs(e[a+8]-o)<=1e-6&&Math.abs(e[a+9]-u)<=1e-6&&Math.abs(e[a+10]-m)<=1e-6}function gr(e,r,i,s,o,u,m,a,d){let f=u,v=m,c=a,w=0,g=!1;if(r>0&&d===1&&l.fastRectOn&&i<=4096&&s<=4096&&Number.isInteger(o)&&o>=1&&o<=4&&e[0]===0&&e[1]===0&&e[2]*o===i&&e[3]*o===s&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&Ca(e,0,i/o,s/o,e[8],e[9],e[10]))for(f=e[8],v=e[9],c=e[10],g=!0,w=1;w<r&&An(e,w);){const y=w*D;if(e[y+8]!==f||e[y+9]!==v||e[y+10]!==c||e[y+11]!==1)break;w++}else if(d>=1&&o>0){const y=i/o,Z=s/o;for(;w<r&&Ca(e,w,y,Z,u,m,a);)w++}return{clearR:f,clearG:v,clearB:c,start:w,usedOpaqueFillClear:g}}function La(e,r,i,s=!1){const o=Math.min(i-1,r+Us+1);for(let u=r+1;u<=o;u++){const m=u*D,a=Math.round(e[m+5]);if(a===15){if(s){for(let d=40;d<D;d++)if(e[m+d]!==0)return-1}return u}if(a!==0&&a!==2||e[m+20]!==0)return-1}return-1}function Fn(e,r,i,s,o){const u=e.blPyCache;if(!u||u.tw!==i||u.th!==s||u.sc!==o||u.sigma!==r.sigma||u.px0!==r.px0||u.py0!==r.py0||u.pb0!==r.pb0||u.w!==r.w||u.h!==r.h||u.blPyW!==e.blPyW||u.blPyH!==e.blPyH||!e.blPy?.[u.k]?.view||u.k!==Gl(r.sigma*o,3,!1).k||u.bits.length!==r.bits.length)return!1;for(let m=0;m<u.bits.length;m++)if(u.bits[m]!==r.bits[m])return!1;return!t.lost}function br(){l.stripsOn=be.env("INVAR_STRIPS")!=="0",l.fastRectOn=be.env("INVAR_FAST_RECT")!=="0"}function yl(){return be.env("INVAR_STRIPS")==="pieces"?0:Ds}function ki(e,r,i,s){return e[r+11]===0&&e[r+6]>0?!0:e[r+11]>0&&e[r+6]<=0&&e[r+22]===0&&e[r+23]===0&&e[r+32]===0&&(e[r+36]!==0||e[r+37]!==0||e[r+38]!==0||e[r+39]!==0)&&e[r+2]>0&&e[r+3]>0?e[r+2]*e[r+3]*i*i>=(s>ra?s:ra):!1}function wl(e,r,i,s,o,u,m,a){if(!l.stripsOn)return!1;const d=r*D;if(e[d+20]|0)return!1;const f=Math.round(e[d+5]);if(f!==2&&!(f===0&&ki(e,d,s,m))||f===0&&e[d+11]>0&&e[d+6]<=0&&!a)return!1;if(l.f32===e)return Ji(r,i,s,0,0,o,u,$t,m)>=0;const c=l.f32;try{return l.f32=e,Ji(r,i,s,0,0,o,u,$t,m)>=0}finally{l.f32=c}}function hr(e,r,i){if(e[r+44]!==0||e[r+45]!==0||e[r+46]!==0||e[r+47]!==0)return!1;if(e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0)return!0;if(!(i>0&&Dn(e,r,i)))return!1;const s=Math.round(e[r+5]),o=(s===0||s===16?1:0)+1/i+.25,u=e[r],m=e[r+1],a=e[r+2],d=e[r+3];return u-o>=e[r+60]&&m-o>=e[r+61]&&u+a+o<=e[r+62]&&m+d+o<=e[r+63]}function ll(e,r,i){return l.fastRectOn?Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+32]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0&&hr(e,r,i):!1}function rl(e,r,i){return Math.round(e[r+5])===1&&(e[r+20]|0)===0&&e[r+4]<=.5&&e[r+6]===0&&e[r+23]>=0&&e[r+32]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0&&hr(e,r,i)}function Ci(e,r,i){return!Kl.has(i)||e[r+23]<0||i===11&&e[r+23]!==0}function pi(e,r,i){return!(i!==0&&i!==1&&i!==3&&i!==11&&i!==16||e[r+23]<0||Ci(e,r,i))}function Gn(e,r,i,s,o,u,m,a,d,f){const v=i*D;if(e[v+5]!==r[v+5])return!1;const c=Math.round(e[v+5]);if(e[v+20]!==r[v+20])return!1;const w=e[v+20]|0,g=e[v+23]<0,y=r[v+23]<0;return!(g!==y||y&&(c===7||c===2)&&e[v+6]!==0!=(r[v+6]!==0)||Ci(e,v,c)!==Ci(r,v,c)||pi(e,v,c)!==pi(r,v,c)||Mt(e,v,c,o)!==Mt(r,v,c,o)||c===0&&(a.fastRectReady&&ll(e,v,o)!==ll(r,v,o)||a.fastRectReady&&e[v+11]===0!=(r[v+11]===0))||w===0&&l.stripsOn&&(c===0||c===2)&&wl(e,i,s,o,u,m,d,a.flatReady)!==wl(r,i,s,o,u,m,d,f)||c===1&&a.fastGlyphReady&&rl(e,v,o)!==rl(r,v,o))}function yr(e,r,i){let s=0;const o=i-3;for(;s<o&&e[s]===r[s]&&e[s+1]===r[s+1]&&e[s+2]===r[s+2]&&e[s+3]===r[s+3];)s+=4;for(;s<i&&e[s]===r[s];)s++;if(s>=i)return{first:i,last:-1};let u=i-1;for(;u>s+3&&e[u]===r[u]&&e[u-1]===r[u-1]&&e[u-2]===r[u-2]&&e[u-3]===r[u-3];)u-=4;for(;u>s&&e[u]===r[u];)u--;return{first:s,last:u}}function Sl(e,r,i=null){if(!e||!e.wgpuView)return null;const s=e.wgpuTex;return s&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(s)&&!(i&&i.has(s))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(s))?(e.wgpuView0||(e.wgpuView0=s.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:r}}function Pa(e,r=null){const i=e&&e.adTex?e.adTex[e.adCur].view:t.standView,s=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,o=r||t.standView;return Un(o,i,s)}function wr(e,r,i,s,o,u,m,a,d){d===void 0&&(d=yl());const f=r*D,v=e[f+20]|0,c=Math.round(e[f+5]),w=o?o[r]:0;if(v===0&&pi(e,f,c)){const H=!!(u&&c===0&&ll(e,f,s)),O=!!(m&&c===1&&rl(e,f,s));let M=!H&&!O&&Mt(e,f,c,s),S=c===0&&ki(e,f,s,d)?1:0,h=r+1;for(;h<i&&!(e[h*D+20]|0);){const q=h*D,ne=Math.round(e[q+5]);if(ne!==c||o&&o[h]!==w||c===0&&u&&ll(e,q,s)!==H||c===1&&m&&rl(e,q,s)!==O||!pi(e,q,ne))break;M&&!Mt(e,q,ne,s)&&(M=!1),ne===0&&ki(e,q,s,d)&&S++,h++}const Y=h<i&&(e[h*D+20]|0)===0&&(!o||o[h]===w)&&pi(e,h*D,Math.round(e[h*D+5]))&&!((H||O)&&h-r>=sa);if(!Y||!a)return{start:r,end:h,pipeKind:c,fastTag:H?"rect":O?"glyph":"",runCore:!1,multi:!1,wantMulti:Y,allShort:M,bandableCount:S};(H||O)&&(M=!0);let k=h,$=-1,C=-1;for(;k<i&&!(e[k*D+20]|0);){const q=k*D,ne=Math.round(e[q+5]);if(o&&o[k]!==w||!pi(e,q,ne))break;const N=ne===0&&u&&ll(e,q,s)?0:ne===1&&m&&rl(e,q,s)?1:-1;if(N>=0){if(N!==$&&($=N,C=k),k-C+1>=sa){k=C;break}}else $=-1,C=-1;M&&!Mt(e,q,ne,s)&&(M=!1),ne===0&&ki(e,q,s,d)&&S++,k++}return k===h?{start:r,end:h,pipeKind:c,fastTag:H?"rect":O?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:M,bandableCount:S}:{start:r,end:k,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:M,bandableCount:S}}const g=Ci(e,f,c);let y=c!==9&&Mt(e,f,c,s),Z=v===0&&(c===2||c===0&&ki(e,f,s,d))?1:0,z=r+1;for(;z<i&&(e[z*D+20]|0)===v;){const H=z*D,O=Math.round(e[H+5]);if(O===8||O===14||O===15||O!==c||Ci(e,H,O)!==g||o&&o[z]!==w)break;y&&!Mt(e,H,O,s)&&(y=!1),v===0&&(O===2||O===0&&ki(e,H,s,d))&&Z++,z++}return{start:r,end:z,pipeKind:c,fastTag:"",runCore:g,multi:!1,wantMulti:!1,allShort:y,bandableCount:Z}}function Sr(e,r){de="failed",r&&be.log(r),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(yi(t),si(0,()=>bi("wgpu-shader-compile-error",!0)))})}function Ta(){if(de==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!ye)try{ye=p.createShaderModule({label:"invar-core-full",code:Hs})}catch(r){return Sr(e,"invar webgpu invar-core-full compile error: "+r),{mod:null,validPromise:Promise.resolve(null)}}if(!$e){const r=ye;de="validating",$e=(async()=>{try{if(r&&typeof r.getCompilationInfo=="function"){const i=await Promise.race([r.getCompilationInfo(),new Promise((s,o)=>{t.fullCoreCancel=()=>s({__cancelled:!0}),t.fullCoreTimer=setTimeout(()=>{t.fullCoreTimer=0,t.fullCoreCancel=null,o(new Error("invar-core-full compile timeout"))},Cr())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(i&&i.__cancelled)return de="failed",null;if(i&&Array.isArray(i.messages)&&i.messages.some(s=>s&&s.type==="error")){const s=i.messages.filter(o=>o&&o.type==="error").map(o=>`${o.lineNum}:${o.linePos} ${o.message}`).join("; ");return Sr(e,"invar webgpu invar-core-full compile error: "+s),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(de="failed",null):(de="validated",r)}catch(i){return Sr(e,"invar webgpu invar-core-full compile error: "+i),null}})()}return{mod:ye,validPromise:$e}}function On(){return de==="validated"&&ye?Promise.resolve(ye):Ta().validPromise}function qn(){return Ta().mod}function kr(e,r){const i=e==="glyph"?Tt():wi();return{layout:lr,vertex:{module:i,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:i,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:r,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function kl(e,r,i,s,o=!1){const u=e===-1?31:e;if(u<0||u>31)return-1;const m=r===L?0:r==="rgba8unorm"?4:-1;return m<0?-1:(o?256:0)|u<<3|m|(i==="destout"?2:0)|(s?1:0)}function Mt(e,r,i,s=0){return!(!(hl&1<<i)||e[r+32]!==0||!hr(e,r,s)||e[r+53]!==0||e[r+55]!==0||e[r+57]!==0||e[r+59]!==0||(i===0||i===5)&&(e[r+21]!==0||e[r+22]!==0||e[r+23]!==0))}function Cl(e,r,i,s=!1,o=null){const u=o||V;return{layout:lr,vertex:{module:u,entryPoint:"vs_main"},fragment:{module:u,entryPoint:"fs_main",constants:s?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:r,blend:i==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Cr(){const e=Number(be.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function Lr(e){if(e.timer||e.finished||t.lost||l.stopped)return;const r=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)){if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const i=t.pipelineQueue.indexOf(e);i>=0&&t.pipelineQueue.splice(i,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(yi(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&si(0,()=>bi("wgpu-pipeline-timeout:"+e.key,!0))):ji()}},Cr())}function ji(){if(t.lost||l.stopped||t.gen!==l.deviceGen){yi(t);return}for(;t.pipelineInFlight<na&&t.pipelineQueue.length>0;){const e=t.pipelineQueue.shift();if(e.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){e.timer&&(clearTimeout(e.timer),e.timer=0),e.finished=!0,e.settle(null),yi(t);return}e.inFlight=!0,t.pipelineInFlight++;const r=t.gen;let i;try{if(e.fastTag){const s=kr(e.fastTag,e.format);i=typeof p.createRenderPipelineAsync=="function"?p.createRenderPipelineAsync(s):Promise.resolve(p.createRenderPipeline(s))}else if(e.useCore&&de!=="validated")i=On().then(s=>{if(!s||e.finished||e.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const o=Cl(e.kind,e.format,e.blendMode,e.shortClip,s);return typeof p.createRenderPipelineAsync=="function"?p.createRenderPipelineAsync(o):p.createRenderPipeline(o)});else{const s=e.useCore?ye:V,o=Cl(e.kind,e.format,e.blendMode,e.shortClip,s);i=typeof p.createRenderPipelineAsync=="function"?p.createRenderPipelineAsync(o):Promise.resolve(p.createRenderPipeline(o))}}catch(s){i=Promise.reject(s)}i.then(s=>{if(!(e.finished||e.timedOut)){if(e.finished=!0,e.inFlight=!1,e.timer&&(clearTimeout(e.timer),e.timer=0),t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){e.settle(null),yi(t);return}if(!s){t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(yi(t),si(0,()=>bi("wgpu-pipeline-null:"+e.key,!0))):ji();return}e.fastTag?t.fastPipes.set(e.fastTag+":"+e.format,s):(t.pipelines.set(e.key,s),e.idx>=0&&(t.pipeArr[e.idx]=s)),t.pipelinePromises.delete(e.key),e.settle(s),ji(),l.wgpuFramePipelinesPending===0&&be.requestFrame()}},s=>{e.finished||e.timedOut||(e.finished=!0,e.inFlight=!1,e.timer&&(clearTimeout(e.timer),e.timer=0),t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),be.log("invar webgpu pipeline error ("+e.key+"): "+s),e.settle(null),e.urgent?(yi(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&si(0,()=>bi("wgpu-pipeline-error:"+e.key,!0))):ji())})}}function Xe(e,r,i,s=!1,o=!1,u=!1){Yi(e)||(u=!0);const m=kl(e,r,i,o,u);if(m>=0){const c=t.pipeArr[m];if(c)return Promise.resolve(c)}const a=`${e}:${r}:${i}:${o?1:0}:${u?1:0}`,d=t.pipelines.get(a);if(d)return m>=0&&(t.pipeArr[m]=d),Promise.resolve(d);if(t.lost||l.stopped)return Promise.resolve(null);const f=t.pipelinePromises.get(a);if(f){if(s){const c=t.pipelineJobs.get(a);c&&!c.finished&&(c.urgent||(c.urgent=!0,l.wgpuFramePipelinesPending++),Lr(c));const w=t.pipelineQueue.findIndex(g=>g.key===a);if(w>0){const[g]=t.pipelineQueue.splice(w,1);t.pipelineQueue.unshift(g)}}return f}l.wgpuPipelinesPending++,s&&l.wgpuFramePipelinesPending++;const v=new Promise(c=>{let w=!1;const g=Z=>{w||(w=!0,t.pipelineWaiters.delete(g),c(Z))};t.pipelineWaiters.add(g);const y={key:a,idx:m,kind:e,format:r,blendMode:i,shortClip:o,useCore:u,urgent:s,resolve:g,settle:g,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(a,y),Lr(y),s?t.pipelineQueue.unshift(y):t.pipelineQueue.push(y),ji()});return t.pipelinePromises.set(a,v),v}function wo(e,r,i,s=!1,o=!1){Yi(e)||(o=!0);const u=kl(e,r,i,s,o);if(u>=0){const d=t.pipeArr[u];if(d)return d}const m=`${e}:${r}:${i}:${s?1:0}:${o?1:0}`,a=t.pipelines.get(m);return a?(u>=0&&(t.pipeArr[u]=a),a):(Xe(e,r,i,!0,s,o),null)}function di(e,r){const i=e+":"+r,s=t.fastPipes.get(i);if(s)return Promise.resolve(s);if(t.lost||l.stopped)return Promise.resolve(null);const o="fast:"+i,u=t.pipelinePromises.get(o);if(u)return u;l.wgpuPipelinesPending++;const m=new Promise(a=>{let d=!1;const f=c=>{d||(d=!0,t.pipelineWaiters.delete(f),a(c))};t.pipelineWaiters.add(f);const v={key:o,idx:-1,kind:-1,fastTag:e,format:r,blendMode:"premul",shortClip:!1,urgent:!1,resolve:f,settle:f,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(o,v),Lr(v),t.pipelineQueue.push(v),ji()});return t.pipelinePromises.set(o,m),m}function mi(e,r,i=!1){const s=e+":"+r,o=t.fastPipes.get(s);if(o)return o;if(i)try{const u=p.createRenderPipeline(kr(e,r));return t.fastPipes.set(s,u),u}catch{return null}return l.firstFrameSubmitted&&di(e,r),null}function Rt(e,r,i,s=!1,o=!1){Yi(e)||(o=!0);const u=kl(e,r,i,s,o);if(u>=0&&t.pipeArr[u])return!0;const m=`${e}:${r}:${i}:${s?1:0}:${o?1:0}`,a=t.pipelines.get(m);return a?(u>=0&&(t.pipeArr[u]=a),!0):!1}function Pr(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,r=[()=>di("rect",L),()=>di("flat",L),()=>di("glyph",L),()=>Xe(-1,L,"premul",!1,!1,!1),()=>Xe(-1,L,"premul",!1,!0,!1)];for(const o of Vl)r.push(()=>Xe(o,L,"premul",!1,!1,!1));for(const o of[0,1,2,11,16])r.push(()=>Xe(o,L,"premul",!1,!0,!1));if(L!=="rgba8unorm"){r.push(()=>Xe(-1,"rgba8unorm","premul",!1,!1,!1));for(const o of Vl)r.push(()=>Xe(o,"rgba8unorm","premul",!1,!1,!1))}let i=0;const s=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let o=0;for(;i<r.length&&o<2&&t.pipelineQueue.length<na;)r[i++](),o++;i<r.length&&(t.prewarmTimer=setTimeout(s,32))};t.prewarmTimer=setTimeout(s,120)}async function En({requireKind0:e=!1,minimal:r=!1}={}){const i=[];if(r&&!e){i.push(di("rect",L)),i.push(di("glyph",L));for(const u of Os)i.push(Xe(u,L,"premul",!1,!1,!1))}else{i.push(di("rect",L)),i.push(di("flat",L)),i.push(di("glyph",L));const u=L==="rgba8unorm"?["rgba8unorm"]:[L,"rgba8unorm"];for(const m of u){i.push(Xe(-1,m,"premul",!1,!1,!1)),m===L&&i.push(Xe(-1,m,"premul",!1,!0,!1));for(const a of Gs){const d=e&&m===L&&a===0,f=!Kl.has(a);i.push(Xe(a,m,a===9?"destout":"premul",d,!1,f)),!f&&(a===0||a===11)&&i.push(Xe(a,m,"premul",!1,!1,!0)),m===L&&(a===0||a===1||a===2||a===7||a===11||a===16)&&i.push(Xe(a,m,"premul",!1,!0,f))}}}const s=t.gen,o=p.lost&&typeof p.lost.then=="function"?p.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(i).then(()=>"done"),o]),e&&!l.stopped&&!t.lost&&l.deviceGen===s&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+L+":premul:0:0")||si(0,()=>bi("wgpu-pipeline-error:0:"+L,!0)))}function Wn(e,r,i,s){const o=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(r>0&&i>0)||r>o||i>o)return!1;if(!e.cv||e.cv.w!==r||e.cv.h!==i){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const u=p.createTexture({size:[r,i,1],format:L,usage:vt|dt});e.cv={tex:u,view:u.createView(),w:r,h:i},e.cvOk=!1}if(s&&(!e.cv2||e.cv2.w!==r||e.cv2.h!==i)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const u=p.createTexture({size:[r,i,1],format:L,usage:vt|dt});e.cv2={tex:u,view:u.createView(),w:r,h:i}}return!0}function Ll(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let i=t.blitUboCap;for(;i<e;)i*=2;if(i*t.blitUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.blitUboStride)),i<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=i,t.blitUboBuf=p.createBuffer({size:i*t.blitUboStride,usage:At|tt});const s=new Int32Array(i*t.blitUboFloats);return s.set(t.blitUboI32),t.blitUboI32=s,2}function Tr(e){let r=cr.get(e);if(!r){const i=el();r=sl("blit:"+e,{layout:ba,vertex:{module:i,entryPoint:"vs_blit"},fragment:{module:i,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),cr.set(e,r)}return r}function Mr(e){return il(Rn,[t.blitUboBuf,e],()=>p.createBindGroup({layout:or,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function Pl(e,r,i,s,o,u,m,a,d,f=null){const v=r.blitCursor++,c=Ll(r.blitCursor);if(c===0)return-1;c===2&&(r.grew=!0);const w=v*t.blitUboFloats;t.blitUboI32[w+0]=a|0,t.blitUboI32[w+1]=d|0,t.blitUboI32[w+2]=0,t.blitUboI32[w+3]=0;const g=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return g.setViewport(0,0,u,m,0,1),f?g.setScissorRect(f[0],f[1],f[2],f[3]):g.setScissorRect(0,0,u,m),g.setPipeline(Tr(o)),g.setBindGroup(0,Mr(i),[v*t.blitUboStride]),g.draw(3,1,0,0),g.end(),1}t.blitIntoView=(e,r,i,s,o,u,m,a)=>{t.blitUboI32[0]=m|0,t.blitUboI32[1]=a|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,pe.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const d=e.beginRenderPass({colorAttachments:[{view:i,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});d.setViewport(0,0,o,u,0,1),d.setScissorRect(0,0,o,u),d.setPipeline(Tr(s)),d.setBindGroup(0,Mr(r),[0]),d.draw(3,1,0,0),d.end()};function al(e,r,i,s,o,u,m,a){let d=!0;for(;d&&s>r&&o>i;){d=!1;for(let f=0;f<a.length&&s>r&&o>i;f++){const v=a[f];v[0]<=r&&v[2]>=s&&(v[1]<=i&&v[3]>i&&(i=v[3],d=!0),v[3]>=o&&v[1]<o&&(o=v[1],d=!0)),o>i&&v[1]<=i&&v[3]>=o&&(v[0]<=r&&v[2]>r&&(r=v[2],d=!0),v[2]>=s&&v[0]<s&&(s=v[0],d=!0))}}s>r&&o>i&&e.push([r,i,s-r,o-i,u,m])}function In(e,r,i,s,o,u,m){if(!(o>0&&u>0)||Zr())return!1;const a=Math.max(0,Math.ceil(l.shiftCx*l.dpr-1e-6)),d=Math.max(0,Math.ceil(l.shiftCy*l.dpr-1e-6)),f=Math.min(o,Math.floor((l.shiftCx+l.shiftCw)*l.dpr+1e-6)),v=Math.min(u,Math.floor((l.shiftCy+l.shiftCh)*l.dpr+1e-6)),c=f-a,w=v-d,g=Math.abs(l.shiftDxPx),y=Math.abs(l.shiftDyPx);if(c<=0||w<=0||g===0&&y===0||g>=c||y>=w)return!1;const Z=[];for(let k=0;k<m.length;k++){const $=m[k],C=Math.max(0,$[0]),q=Math.max(0,$[1]),ne=Math.min(o,$[0]+$[2]),N=Math.min(u,$[1]+$[3]);ne>C&&N>q&&Z.push([C,q,ne,N])}const z=[];d>0&&al(z,0,0,o,d,0,0,Z),v<u&&al(z,0,v,o,u,0,0,Z),a>0&&al(z,0,d,a,v,0,0,Z),f<o&&al(z,f,d,o,v,0,0,Z);const H=Math.max(a,a+l.shiftDxPx),O=Math.min(f,f+l.shiftDxPx),M=Math.max(d,d+l.shiftDyPx),S=Math.min(v,v+l.shiftDyPx);if(O>H&&S>M&&al(z,H,M,O,S,-l.shiftDxPx,-l.shiftDyPx,Z),z.length===0)return!0;const h=Ll(r.blitCursor+z.length);if(h===0)return!1;h===2&&(r.grew=!0);const x=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});x.setViewport(0,0,o,u,0,1),x.setPipeline(Tr(L));const Y=Mr(i);for(let k=0;k<z.length;k++){const $=z[k],C=r.blitCursor++,q=C*t.blitUboFloats;t.blitUboI32[q+0]=$[4]|0,t.blitUboI32[q+1]=$[5]|0,t.blitUboI32[q+2]=0,t.blitUboI32[q+3]=0,x.setScissorRect($[0],$[1],$[2],$[3]),x.setBindGroup(0,Y,[C*t.blitUboStride]),x.draw(3,1,0,0)}return x.end(),!0}function Rr(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let i=t.postUboCap;for(;i<e;)i*=2;if(i*t.postUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.postUboStride)),i<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=i,t.postUboBuf=p.createBuffer({size:i*t.postUboStride,usage:At|tt});const s=new Float32Array(i*t.postUboFloats);return s.set(t.postUboCpu),t.postUboCpu=s,2}function zr(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let i=Math.max(64,t.blurCsUboCap||64);for(;i<e;)i*=2;if(i*t.blurCsUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),i<e)return 0;const s=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=i,t.blurCsUboBuf=p.createBuffer({size:i*t.blurCsUboStride,usage:At|tt});const o=new Float32Array(i*t.blurCsUboFloats);return t.blurCsUboCpu&&o.set(t.blurCsUboCpu),t.blurCsUboCpu=o,t.blurCsUboU32=new Uint32Array(o.buffer),s?2:1}function Bn(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof p.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function",r=t.gen;e&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"));try{const i=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=p.createBindGroupLayout({entries:[{binding:0,visibility:i,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:i,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:i,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:i,sampler:{type:"filtering"}},{binding:4,visibility:i,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=p.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=p.createShaderModule({label:"invar-blur-cs",code:Es})}catch(i){return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,be.log("invar webgpu blur compute setup failed (staying on render pass): "+i),!1}return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(i=>{if(t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return;const s=i&&i.find(Boolean);s&&(t.blurCsFailed=!0,t.blurCsReady=!1,be.log("invar webgpu blur compute setup scope error (staying on render pass): "+(s.message||s)))},()=>{}),!0}function Nn(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!Bn())return;t.blurCsCompiling=!0;const e=t.gen,r=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(r.map(i=>p.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:i}}))).then(i=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!i||i.some(s=>!s)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:i[0],down4:i[1],blurHv:i[2],blurHvWide:i[3],blurHvDual:i[4]},t.blurCsReady=!0}},i=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,be.log("invar webgpu blur compute compile failed (staying on render pass): "+i)})}function Ai(e){if(!(e>.3))return!0;const r=Math.ceil(e*3);return r+(r&1)<=Ps}function Ur(e=!1){return be.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||Nn(),!1)}function Vn(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof p.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function",r=t.gen;e&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"));try{const i=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=p.createBindGroupLayout({entries:[{binding:0,visibility:i,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:i,buffer:{type:"read-only-storage"}},{binding:2,visibility:i,buffer:{type:"storage"}},{binding:3,visibility:i,buffer:{type:"storage"}},{binding:4,visibility:i,buffer:{type:"storage"}},{binding:5,visibility:i,buffer:{type:"storage"}}]}),t.cullCsLayout=p.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=p.createShaderModule({label:"invar-cull-cs",code:Vs})}catch(i){return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,be.log("invar webgpu cull compute setup failed (staying on direct draw): "+i),!1}return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(i=>{if(t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return;const s=i&&i.find(Boolean);s&&(t.cullCsFailed=!0,t.cullCsReady=!1,be.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(s.message||s)))},()=>{}),!0}function Kn(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!Vn())return;t.cullCsCompiling=!0;const e=t.gen,r=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(r.map(async i=>p.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:i}}))).then(i=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!i||i.some(s=>!s)){t.cullCsFailed=!0;return}t.cullCsPipes={count:i[0],scan:i[1],scatter:i[2]},t.cullCsReady=!0}},i=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,be.log("invar webgpu cull compute compile failed (staying on direct draw): "+i)})}function Hn(e=!1){return!Ni()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||Kn(),!1)}function Yn(e,r){const i=`fast:${e}:${r}`,s=t.cullRenderPipes.get(i);if(s)return s;if(t.cullRenderFailed.has(i)||t.cullRenderPending.has(i)||t.lost||l.stopped)return null;if(typeof p.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(i),null;t.cullRenderPending.add(i);const o=t.gen;let u;try{const m=kr(e,r);m.vertex={...m.vertex,constants:{USE_CULL_IDX:!0}},u=p.createRenderPipelineAsync(m)}catch(m){return t.cullRenderPending.delete(i),t.cullRenderFailed.add(i),be.log("invar webgpu cull fast pipeline error ("+i+"): "+m),null}return u.then(m=>{if(t.cullRenderPending.delete(i),!(t.lost||l.stopped||t.gen!==o||l.deviceGen!==o||l.activeBackendKind!=="webgpu")){if(!m){t.cullRenderFailed.add(i);return}t.cullRenderPipes.set(i,m)}},m=>{t.cullRenderPending.delete(i),t.cullRenderFailed.add(i),be.log("invar webgpu cull fast pipeline compile failed ("+i+"): "+m)}),null}function jn(e,r,i,s){const o=`basic:${e}:${r}:${i}:${s?1:0}`,u=t.cullRenderPipes.get(o);if(u)return u;if(t.cullRenderFailed.has(o)||t.cullRenderPending.has(o)||t.lost||l.stopped)return null;if(typeof p.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(o),null;t.cullRenderPending.add(o);const m=t.gen;let a;try{const d=Cl(e,r,i,s,V);d.vertex={...d.vertex,constants:{USE_CULL_IDX:!0}},a=p.createRenderPipelineAsync(d)}catch(d){return t.cullRenderPending.delete(o),t.cullRenderFailed.add(o),be.log("invar webgpu cull basic pipeline error ("+o+"): "+d),null}return a.then(d=>{if(t.cullRenderPending.delete(o),!(t.lost||l.stopped||t.gen!==m||l.deviceGen!==m||l.activeBackendKind!=="webgpu")){if(!d){t.cullRenderFailed.add(o);return}t.cullRenderPipes.set(o,d)}},d=>{t.cullRenderPending.delete(o),t.cullRenderFailed.add(o),be.log("invar webgpu cull basic pipeline compile failed ("+o+"): "+d)}),null}function Dr(e,r,i){let s=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const d=!!t.cullIdxBuf;let f=Math.max(65536,t.cullIdxCap||65536);for(;f<e;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=f,t.cullIdxBuf=p.createBuffer({size:f*4,usage:Di|tt}),t.frameBg=null,t.cullBg=null,d&&(s=!0)}if(Math.max(16,r*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||r>t.cullWgCap){const d=!!t.wgCountsBuf;let f=Math.max(512,t.cullWgCap||512);for(;f<r;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<r)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=f,t.wgCountsBuf=p.createBuffer({size:f*4,usage:Di|tt}),t.wgOffsetsBuf=p.createBuffer({size:f*4,usage:Di|tt}),t.cullBg=null,d&&(s=!0)}if(Math.max(64,i*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||i>t.indirectCap){const d=!!t.indirectBuf;let f=Math.max(64,t.indirectCap||64);for(;f<i;)f*=2;if(f*16>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/16)),f<i)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=f,t.indirectBuf=p.createBuffer({size:f*16,usage:Di|Ms|tt}),t.cullBg=null,d&&(s=!0)}if(Math.max(t.cullUboStride,i*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||i>t.cullUboCap){const d=!!t.cullUboBuf;let f=Math.max(64,t.cullUboCap||64);for(;f<i;)f*=2;if(f*t.cullUboStride>t.maxUboBufBytes&&(f=Math.floor(t.maxUboBufBytes/t.cullUboStride)),f<i)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=f,t.cullUboBuf=p.createBuffer({size:f*t.cullUboStride,usage:At|tt});const v=new Float32Array(f*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,Hi(t),d&&(s=!0)}return s?2:1}function Ma(){return t.cullBg||(t.cullBg=p.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function je(e,r,i,s,o,u,m,a,d,f,v,c,w,g=0,y=null,Z=0,z=0,H=0,O=0,M=0,S=0,h=0,x=0,Y=0){const k=r.blurCsCursor++,$=zr(r.blurCsCursor);if($===0)return-1;$===2&&(r.grew=!0);const C=k*t.blurCsUboFloats,q=t.blurCsUboCpu,ne=t.blurCsUboU32;ne[C+0]=d>>>0,ne[C+1]=f>>>0,ne[C+2]=c>>>0,ne[C+3]=w>>>0,q[C+4]=m,q[C+5]=a,q[C+6]=1/o,q[C+7]=1/u,q[C+8]=g,q[C+9]=Z,q[C+10]=z,q[C+11]=Y,q[C+12]=H,q[C+13]=O,q[C+14]=M,q[C+15]=S,q[C+16]=h,q[C+17]=x,q[C+18]=0,q[C+19]=0;const N=y||t.standView,ee=il(zn,[t.blurCsUboBuf,s,N,v],()=>p.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:s},{binding:2,resource:N},{binding:3,resource:fi},{binding:4,resource:v}]}));e.setPipeline(i),e.setBindGroup(0,ee,[k*t.blurCsUboStride]);const T=i===t.blurCsPipes.blurHv||i===t.blurCsPipes.blurHvWide||i===t.blurCsPipes.blurHvDual,R=Y?c+2:c,_=Y?w+2:w,A=T?R+3>>2:R+15>>4,j=T?_+63>>6:_+15>>4;return e.dispatchWorkgroups(Math.max(1,A),Math.max(1,j),1),1}function Ar(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let i=t.adUboCap;for(;i<e;)i*=2;if(i*t.adUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.adUboStride)),i<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=i,t.adUboBuf=p.createBuffer({size:i*t.adUboStride,usage:At|tt});const s=new Float32Array(i*t.adUboFloats);return s.set(t.adUboCpu),t.adUboCpu=s,2}function $n(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let i=t.meshUboCap;for(;i<e;)i*=2;if(i*t.meshUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.meshUboStride)),i<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=i,t.meshUboBuf=p.createBuffer({size:i*t.meshUboStride,usage:At|tt});const s=new Float32Array(i*t.meshUboFloats);return s.set(t.meshUboCpu),t.meshUboCpu=s,!0}function Et(e,r,i,s=!1,o=!1,u=!1){Yi(e)||(u=!0);const m=kl(e,r,i,o,u);if(m>=0){const f=t.pipeArr[m];if(f)return f}const a=`${e}:${r}:${i}:${o?1:0}:${u?1:0}`,d=t.pipelines.get(a);if(d)return m>=0&&(t.pipeArr[m]=d),d;if(s)try{const f=u?qn():V;if(!f)return null;const v=p.createRenderPipeline(Cl(e,r,i,o,f));return t.pipelines.set(a,v),m>=0&&(t.pipeArr[m]=v),v}catch{return null}return o?(l.firstFrameSubmitted&&Xe(e,r,i,!1,!0,u),Et(e,r,i,!1,!1,u)):(Xe(e,r,i,!0,!1,u),null)}function sl(e,r){const i=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function",s=t.gen;i&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"));let o;try{o=p.createRenderPipeline(r)}catch(u){throw i&&Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>{}),u}return i&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(u=>{if(l.stopped||t.lost||t.gen!==s||l.deviceGen!==s||l.activeBackendKind!=="webgpu")return;const m=u.find(Boolean);m&&(be.log("invar webgpu sync pipeline scope error ("+e+"): "+(m.message||m)),si(0,()=>bi("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),o}function Ra(e="rgba8unorm"){let r=nr.get(e);if(!r)try{const i=ml();r=sl("mip:"+e,{layout:fn,vertex:{module:i,entryPoint:"vs_mip"},fragment:{module:i,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),nr.set(e,r)}catch{return e!=="rgba8unorm"?Ra("rgba8unorm"):null}return r}t.getMipPipeline=Ra;function Xn(e,r){const i=`${e}:${r}`;let s=t.postPipes.get(i);if(!s){const o=vl();s=sl("post:"+i,{layout:va,vertex:{module:o,entryPoint:"vs_post"},fragment:{module:o,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:r}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(i,s)}return s}function Fr(e){let r=t.adPipes.get(e);if(!r){const i=ci();r=sl("ad:"+e,{layout:_a,vertex:{module:i,entryPoint:"vs_ad_quad"},fragment:{module:i,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,r)}return r}function Jn(e){let r=t.meshPipes.get(e);if(!r){const i=ui();let s,o=15;e===0?s={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?s={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?s={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(o=1<<e-3,s={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),r=sl("mesh:"+e,{layout:xa,vertex:{module:i,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:i,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:s,writeMask:o}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,r)}return r}function Qe(e,r,i,s){const o=p.createTexture({size:[e,r,1],format:i,usage:s});return{tex:o,view:o.createView(),w:e,h:r,fmt:i}}function $i(e,r){if(r)if(e&&e.deferDestroy)e.deferDestroy.push(r);else try{r.destroy()}catch{}}function vi(e,r){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const i=e.deferDestroy;if(e.deferDestroy=[],r&&typeof pe.onSubmittedWorkDone=="function")pe.onSubmittedWorkDone().then(()=>{for(const s of i)try{s.destroy()}catch{}},()=>{});else for(const s of i)try{s.destroy()}catch{}}function Qn(e,r,i,s,o,u=null){e.lvSets||(e.lvSets=new Map);const m=s+":"+o;let a=e.lvSets.get(m);if(!a||a.w<r||a.h<i){const d=Math.max(a?a.w:0,r),f=Math.max(a?a.h:0,i);if(a){if(a.lv)for(const M of a.lv)M&&M.tex&&$i(u,M.tex);if(a.lvTmp)for(const M of a.lvTmp)M&&M.tex&&$i(u,M.tex)}const v=M=>vt|dt|(M==="rgba8unorm"?ul:0)|Dt|kt,c=v(s),w=v(o),g=d+1>>1,y=f+1>>1,Z=g+1>>1,z=y+1>>1,H=Z+1>>1,O=z+1>>1;a={lv:[Qe(d,f,s,c),Qe(g,y,o,w),Qe(Z,z,o,w),Qe(H,O,o,w),Qe(d,f,o,w)],lvTmp:[null,Qe(g,y,o,w),Qe(Z,z,o,w),Qe(H,O,o,w)],w:d,h:f},e.lvSets.set(m,a)}e.lv=a.lv,e.lvTmp=a.lvTmp,e.lvW=a.w,e.lvH=a.h}function za(e,r,i,s=null){if(e.lensLv&&e.lensW>=r&&e.lensH>=i)return;const o=Math.max(e.lensW||0,r),u=Math.max(e.lensH||0,i);if(e.lensLv)for(const c of e.lensLv)c&&c.tex&&$i(s,c.tex);const m=vt|dt|ul|Dt,a=o+1>>1,d=u+1>>1,f=a+1>>1,v=d+1>>1;e.lensLv=[Qe(o,u,"rgba8unorm",m),Qe(a,d,"rgba8unorm",m),Qe(f,v,"rgba8unorm",m),Qe(o,u,"rgba8unorm",m)],e.lensW=o,e.lensH=u}function Zn(e,r,i,s,o=null){e.blTex||(e.blTex=[null,null,null,null]);const u=e.blTex[r];if(u&&u.w===i&&u.h===s)return u;u&&u.tex&&$i(o,u.tex);const m=vt|dt|Dt|kt;return e.blTex[r]=Qe(i,s,"rgba8unorm",m),e.blTex[r]}function Ua(e,r,i,s=null){if(e.blPy&&e.blPyW>=r&&e.blPyH>=i)return;e.blPyCache=null;const o=Math.max(e.blPyW||0,r),u=Math.max(e.blPyH||0,i);if(e.blPy)for(const g of e.blPy)g&&g.tex&&$i(s,g.tex);const m=vt|dt|ul|Dt|kt,a=o+1>>1,d=u+1>>1,f=a+1>>1,v=d+1>>1,c=f+1>>1,w=v+1>>1;e.blPy=[Qe(o,u,"rgba8unorm",m),Qe(a,d,"rgba8unorm",m),Qe(f,v,"rgba8unorm",m),Qe(c,w,"rgba8unorm",m),Qe(o,u,"rgba8unorm",m)],e.blPyW=o,e.blPyH=u}function Da(e){return e.glassSlots||(e.glassSlots=Array.from({length:Dl},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Aa(e){if(!e.adTex){const r=vt|dt|Dt|kt;e.adTex=[Qe(jt,1,"rgba8unorm",r),Qe(jt,1,"rgba8unorm",r)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=Qe(Ul,jt,"rgba8unorm",vt|dt)),!e.veilTex){const r=vt|dt|Dt|kt;e.veilTex=[Qe(Pi,1,"rgba8unorm",r),Qe(Pi,1,"rgba8unorm",r)],e.veilCur=0}}function Fa(e,r){const i=r.k>0?.55:.3;return r.dualScale&&r.sg<=i?r.k>0?e.lvTmp[r.k]:e.lv[4]:r.progressive||r.contained&&r.k===0?e.lv[4]:e.lv[r.k]}function eo(e,r,i,s){const[o,u]=Yr(e),m=e.progressive?0:e.k,a=1<<m,d=Ui(),f=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)Xt[v]=e.gb[v];if($r.set(e.shape),jr.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,Ye[0]=d/a/i,Ye[1]=d/a/s,Ye[2]=-e.px0/a/i,Ye[3]=-f/a/s,e.progressive){const v=e.h-(e.visY+e.visH);Ee[0]=(e.visX+.5)/i,Ee[1]=(v+.5)/s,Ee[2]=(e.visX+e.visW-.5)/i,Ee[3]=(v+e.visH-.5)/s}else Ee[0]=.5/i,Ee[1]=.5/s,Ee[2]=(o[m]-.5)/i,Ee[3]=(u[m]-.5)/s;return r}function Ga(e,r,i,s){const o=Da(e);for(let u=0;u<Dl;u++){const m=o[u];if(!m.valid||!m.tex||m.underN!==l.underNowN||m.picked!==l.underPicked||!m.key||m.key.length!==i.length)continue;let a=!0;for(let d=0;d<i.length;d++)if(m.key[d]!==i[d]){a=!1;break}if(!(!a||!us(m.grab,r))&&bs(m.under,m.refs,s))return m}return null}function to(e,r,i,s,o,u=null){const m=Da(r),a=Fa(r,i);let d=-1,f=1/0,v=-1,c=1/0;for(let O=0;O<Dl;O++){if(o&&o.has(O)||Ii.has(m[O]))continue;const M=m[O];if(!M.valid){d=O;break}M.lastFrame<f&&(f=M.lastFrame,d=O),M.tex&&M.bw===a.w&&M.bh===a.h&&M.fmt===a.fmt&&M.lastFrame<c&&(c=M.lastFrame,v=O)}d>=0&&m[d].valid&&v>=0&&(c===f||c<s-1)&&(d=v),d<0&&(d=0);const w=m[d],g=w.tex,y=w.view,Z=w.bw,z=w.bh,H=w.fmt;if(w.tex=a.tex,w.view=a.view,w.bw=a.w,w.bh=a.h,w.fmt=a.fmt,w.valid=!1,w.refs=null,w.lastFrame=s,g&&Z===a.w&&z===a.h&&H===a.fmt)a.tex=g,a.view=y;else{g&&$i(u,g);const O=vt|dt|(a.fmt==="rgba8unorm"?ul:0)|Dt|kt,M=p.createTexture({size:[a.w,a.h,1],format:a.fmt,usage:O});a.tex=M,a.view=M.createView()}return{slot:w,idx:d}}function io(e,r,i,s){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,D*64))&&(e.under=new Float32Array(Math.max(l.underNowN,D)));const o=e.under;let u=null,m=0;for(let a=0;a<l.underPicked;a++){const d=l.underIdx[a]*D,f=l.f32[d+20];if(f<0){const v=Nr.get(f);if(!v||f===l.f32[s*D+20])return;(u??=[])[a]=v}for(let v=0;v<D;v++)o[m+v]=l.f32[d+v];m+=D}for(let a=0;a<l.underRowsN;a+=2){const d=l.underRows[a]*D,f=l.underRows[a+1]*D;o.set(l.f32.subarray(d,f),m),m+=f-d}e.underN=l.underNowN,e.picked=l.underPicked,e.key=i.slice(),e.grab={...r,shape:r.shape.slice(0,r.n*4),rad:r.rad.slice(0,r.n*4),edge:r.edge?r.edge.slice():null},e.refs=u,e.valid=!0}function Re(e,r,i,s,o,u,m,a,d,f,v,c,w=!1,g=null,y=null,Z=null,z=null,H=null){const O=r.postCursor++,M=Rr(r.postCursor);if(M===0)return-1;M===2&&(r.grew=!0);const S=O*t.postUboFloats,h=t.postUboCpu;if(h[S+0]=1/i.w,h[S+1]=1/i.h,h[S+2]=d,h[S+3]=f,h[S+4]=(s-.5)/i.w,h[S+5]=(o-.5)/i.h,h[S+6]=v,h[S+7]=c,g){const q=Math.min(36,g.length);for(let ne=0;ne<q;ne++)h[S+8+ne]=g[ne];for(let ne=q;ne<36;ne++)h[S+8+ne]=0}else h.fill(0,S+8,S+44);const x=y?y.view:t.standView,Y=Z?Z.view:t.standView,k=z?z.view:t.standView,$=il(Tn,[t.postUboBuf,i.view,x,Y,k],()=>p.createBindGroup({layout:rr,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:i.view},{binding:2,resource:x},{binding:3,resource:Y},{binding:4,resource:k},{binding:5,resource:fi}]})),C=e.beginRenderPass({colorAttachments:[{view:u.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return C.setViewport(0,0,m,a,0,1),H?C.setScissorRect(H[0],H[1],H[2],H[3]):C.setScissorRect(0,0,m,a),C.setPipeline(Xn(d,u.fmt)),C.setBindGroup(0,$,[O*t.postUboStride]),C.draw(3,1,0,0),C.end(),1}function lo(e,r,i,s,o,u,m,a,d=!1){const f=a.w,v=a.h,c=a.k,w=a.contained,g=a.top-(a.pb0+v),y=be.env("INVAR_WEB_BLUR_FUSED")!=="0"&&be.env("INVAR_BLUR_FUSED")!=="0",Z=!a.through&&Ur(d),z=Z?t.blurCsPipes:null,H=Z&&!w&&!a.progressive&&(c>=1||(a.dualScale||a.sg>.3)&&Ai(a.sg)),O=a.through?o:"rgba8unorm",M=a.through?"rgb10a2unorm":"rgba8unorm";if(Qn(i,f,v,O,M,r),!H&&Pl(e,r,s,i.lv[0].view,i.lv[0].fmt,f,v,a.px0,g)<0)return-1;const[S,h]=Yr(a),x=i.lv,Y=i.lvTmp;let k=null;const $=()=>(k||(k=e.beginComputePass()),k),C=()=>{k&&(k.end(),k=null)};if(a.dualScale){const ee=(a.dualWsp>0?a.dualWsp:14)*Ui()/8,T=.75*(1-1/64)/3+1/6,R=Math.sqrt(Math.max(ee*ee-T,0)),_=Z&&Ai(R);if(Z){const U=$();if(H){if(je(U,r,z.down2,s,u,m,a.px0,g,f,v,x[1].view,S[1],h[1])<0)return C(),-1}else if(je(U,r,z.down2,x[0].view,x[0].w,x[0].h,0,0,S[0],h[0],x[1].view,S[1],h[1])<0)return C(),-1;const se=R>.3&&_?Y[3]:x[3];if(c===1&&R>=cl&&y){if(je(U,r,z.down4,x[1].view,x[1].w,x[1].h,0,0,S[1],h[1],se.view,S[3],h[3])<0)return C(),-1}else if(je(U,r,z.down2,x[1].view,x[1].w,x[1].h,0,0,S[1],h[1],x[2].view,S[2],h[2])<0||je(U,r,z.down2,x[2].view,x[2].w,x[2].h,0,0,S[2],h[2],se.view,S[3],h[3])<0)return C(),-1;if(R>.3){if(_){if(je(U,r,z.blurHvWide,Y[3].view,Y[3].w,Y[3].h,0,0,S[3],h[3],x[3].view,S[3],h[3],R)<0)return C(),-1}else if(C(),Re(e,r,x[3],S[3],h[3],Y[3],S[3],h[3],6,R,1,0)<0||Re(e,r,Y[3],S[3],h[3],x[3],S[3],h[3],6,R,0,1)<0)return-1}}else{if(Re(e,r,x[0],S[0],h[0],x[1],S[1],h[1],1,0,0,0)<0)return-1;if(c===1&&R>=cl&&y){if(Re(e,r,x[1],S[1],h[1],x[3],S[3],h[3],8,0,0,0)<0)return-1}else for(let U=2;U<=3;U++)if(Re(e,r,x[U-1],S[U-1],h[U-1],x[U],S[U],h[U],1,0,0,0)<0)return-1;if(R>.3&&(Re(e,r,x[3],S[3],h[3],Y[3],S[3],h[3],6,R,1,0)<0||Re(e,r,Y[3],S[3],h[3],x[3],S[3],h[3],6,R,0,1)<0))return-1}const A=1<<3-c,j=x[3].w,ve=x[3].h,Q=(S[3]-.5)/j,W=(h[3]-.5)/ve,I=1-a.dualW,ae=c>0?.277:0,le=1/(A*j),te=1/(A*ve),xe=1/j,E=1/ve,ue=c>0?.55:.3,X=c>0?Y[c]:x[4];if(a.sg>ue)if(Z&&Ai(a.sg)){const U=$();if(H&&c===0){if(je(U,r,z.blurHvDual,s,u,m,a.px0,g,f,v,x[0].view,S[0],h[0],a.sg,x[3].view,I,ae,le,te,xe,E,Q,W)<0)return C(),-1}else{if(je(U,r,z.blurHvDual,x[c].view,x[c].w,x[c].h,0,0,S[c],h[c],X.view,S[c],h[c],a.sg,x[3].view,I,ae,le,te,xe,E,Q,W)<0)return C(),-1;if(c>0){const se=x[c];x[c]=Y[c],Y[c]=se}else{const se=x[0];x[0]=x[4],x[4]=se}}C()}else{C();const U=Ti;if(U.fill(0),U[16]=Q,U[17]=W,U[18]=I,U[19]=ae,U[20]=le,U[21]=te,U[22]=xe,U[23]=E,Re(e,r,x[c],S[c],h[c],X,S[c],h[c],2,a.sg,1,0)<0||Re(e,r,X,S[c],h[c],x[c],S[c],h[c],5,a.sg,0,1,!1,U,null,null,x[3])<0)return-1}else if(Z){const U=$(),se=H&&c===0?s:x[c].view,me=H&&c===0?u:x[c].w,bt=H&&c===0?m:x[c].h,Li=H&&c===0?a.px0:0,Wt=H&&c===0?g:0;if(je(U,r,z.blurHvDual,se,me,bt,Li,Wt,S[c],h[c],X.view,S[c],h[c],0,x[3].view,I,ae,le,te,xe,E,Q,W)<0)return C(),-1;C()}else{C();const U=Ti;if(U.fill(0),U[16]=Q,U[17]=W,U[18]=I,U[19]=ae,U[20]=le,U[21]=te,U[22]=xe,U[23]=E,Re(e,r,x[c],S[c],h[c],X,S[c],h[c],5,0,0,0,!1,U,null,null,x[3])<0)return-1}return 1}if(a.progressive){if(w){const _=Ui(),A=Ti;if(A.set(a.edge),A[0]=a.px0/_,A[1]=g/_,A[2]=1/_,A[3]=1/_,Re(e,r,x[0],f,v,x[4],f,v,3,0,0,0,!1,A)<0||Pl(e,r,x[4].view,x[0].view,x[0].fmt,f,v,0,0)<0)return-1}let N=0;for(let _=1;_<=c;_++){const A=vs(a.sp,_,c),j=N+.75*(1<<2*_-2),ve=Math.max(A*A-j,0),Q=Math.sqrt(ve)/(1<<_),W=Y[_];if(Z&&(Q<=.3||Ai(Q))){const I=$();if(Q>.3){if(je(I,r,z.down2,x[_-1].view,x[_-1].w,x[_-1].h,0,0,S[_-1],h[_-1],W.view,S[_],h[_])<0||je(I,r,z.blurHv,W.view,W.w,W.h,0,0,S[_],h[_],x[_].view,S[_],h[_],Q)<0)return C(),-1}else if(je(I,r,z.down2,x[_-1].view,x[_-1].w,x[_-1].h,0,0,S[_-1],h[_-1],x[_].view,S[_],h[_])<0)return C(),-1}else{C();const I=S[_]*h[_]<=ja;if(y&&Q>.3&&(I?Q<=$a:Q<=Xa)){if(Re(e,r,x[_-1],S[_-1],h[_-1],W,S[_],h[_],1,0,0,0)<0||(ls(Q,!I,Ti),Re(e,r,W,S[_],h[_],x[_],S[_],h[_],7,Q,0,0,!1,Ti)<0))return-1}else if(Re(e,r,x[_-1],S[_-1],h[_-1],x[_],S[_],h[_],1,0,0,0)<0||Q>.3&&(Re(e,r,x[_],S[_],h[_],W,S[_],h[_],2,Q,1,0)<0||Re(e,r,W,S[_],h[_],x[_],S[_],h[_],2,Q,0,1)<0))return-1}N=Math.max(j,A*A)}C();const ee=Ui(),T=Ti;T.fill(0),T[0]=a.px0/ee,T[1]=g/ee,T[2]=1/ee,T[3]=1/ee;for(let _=0;_<4;_++)T[4+_]=a.fade[_],T[8+_]=a.fadex[_];T[12]=a.sp,T[13]=c;for(let _=0;_<4;_++){const A=1<<_,j=x[_].w,ve=x[_].h;T[16+_*4+0]=1/(A*j),T[16+_*4+1]=1/(A*ve),T[16+_*4+2]=(S[_]-.5)/j,T[16+_*4+3]=(h[_]-.5)/ve}const R=a.h-(a.visY+a.visH);return Re(e,r,x[0],f,v,x[4],f,v,4,0,0,0,!1,T,x[1],x[2],x[3],[a.visX,R,a.visW,a.visH])<0?-1:1}if(w){const N=Ui(),ee=Ti;if(ee.set(a.edge),ee[0]=a.px0/N,ee[1]=g/N,ee[2]=1/N,ee[3]=1/N,Re(e,r,x[0],f,v,x[4],f,v,3,0,0,0,!1,ee)<0)return-1}const q=a.sg>.3,ne=q&&Z&&Ai(a.sg);if(Z&&(c>=1||ne)){const N=$();if(c>=2&&!w&&q&&(c>=3||a.sg>=cl)&&y){const ee=c===2&&ne?Y[2]:x[2];if(H){if(je(N,r,z.down4,s,u,m,a.px0,g,f,v,ee.view,S[2],h[2])<0)return C(),-1}else if(je(N,r,z.down4,x[0].view,x[0].w,x[0].h,0,0,S[0],h[0],ee.view,S[2],h[2])<0)return C(),-1;for(let T=3;T<=c;T++){const R=T===c&&ne?Y[T]:x[T];if(je(N,r,z.down2,x[T-1].view,x[T-1].w,x[T-1].h,0,0,S[T-1],h[T-1],R.view,S[T],h[T])<0)return C(),-1}}else for(let ee=1;ee<=c;ee++){const T=ee===c&&ne?Y[ee]:x[ee];if(ee===1&&H){if(je(N,r,z.down2,s,u,m,a.px0,g,f,v,T.view,S[1],h[1])<0)return C(),-1}else{const R=ee===1&&w?x[4]:x[ee-1];if(je(N,r,z.down2,R.view,R.w,R.h,0,0,S[ee-1],h[ee-1],T.view,S[ee],h[ee])<0)return C(),-1}}if(ne){if(c===0)if(H){if(je(N,r,z.blurHv,s,u,m,a.px0,g,f,v,x[0].view,S[0],h[0],a.sg)<0)return C(),-1}else{if(je(N,r,z.blurHv,x[4].view,x[4].w,x[4].h,0,0,S[0],h[0],x[0].view,S[0],h[0],a.sg)<0)return C(),-1;const ee=x[4];x[4]=x[0],x[0]=ee}else if(je(N,r,z.blurHv,Y[c].view,Y[c].w,Y[c].h,0,0,S[c],h[c],x[c].view,S[c],h[c],a.sg)<0)return C(),-1;return C(),1}C()}else if(c>=2&&!w&&q&&(c>=3||a.sg>=cl)&&y){if(Re(e,r,x[0],S[0],h[0],x[2],S[2],h[2],8,0,0,0)<0)return-1;for(let N=3;N<=c;N++)if(Re(e,r,x[N-1],S[N-1],h[N-1],x[N],S[N],h[N],1,0,0,0)<0)return-1}else for(let N=1;N<=c;N++)if(Re(e,r,N===1&&w?x[4]:x[N-1],S[N-1],h[N-1],x[N],S[N],h[N],1,0,0,0)<0)return-1;if(q){const N=Fa(i,a),ee=w&&c===0?x[0]:c>0?Y[c]:x[4];if(Re(e,r,N,S[c],h[c],ee,S[c],h[c],2,a.sg,1,0)<0||Re(e,r,ee,S[c],h[c],N,S[c],h[c],2,a.sg,0,1)<0)return-1}return 1}function Gr(e,r,i,s,o,u,m,a,d,f){const v=r.adCursor++,c=Ar(r.adCursor);if(c===0)return-1;c===2&&(r.grew=!0);const w=v*t.adUboFloats,g=t.adUboCpu;g[w+0]=Ye[0],g[w+1]=Ye[1],g[w+2]=Ye[2],g[w+3]=Ye[3],g[w+4]=Ee[0],g[w+5]=Ee[1],g[w+6]=Ee[2],g[w+7]=Ee[3],g[w+8]=a[0],g[w+9]=a[1],g[w+10]=a[2],g[w+11]=a[3],g[w+12]=d[0],g[w+13]=d[1],g[w+14]=d[2],g[w+15]=d[3],g[w+16]=f[0],g[w+17]=f[1],g[w+18]=f[2],g[w+19]=f[3];const y=o||t.standView,Z=u||t.standView,z=m||t.standView,H=il(Mn,[t.adUboBuf,y,Z,z],()=>p.createBindGroup({layout:ar,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:y},{binding:2,resource:Z},{binding:3,resource:z},{binding:4,resource:fi}]}));return e.setScissorRect(s[0],s[1],s[2],s[3]),e.setBindGroup(0,H,[v*t.adUboStride]),e.draw(3,1,0,0),1}function ro(e,r,i,s,o,u){if(!o.length||!s)return 1;Aa(i);const m=i.adCur,a=1-m,d=o.some(v=>v.isDark>0);if(d){const v=e.beginRenderPass({colorAttachments:[{view:i.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,Ul,jt,0,1),v.setPipeline(Fr("fs_ad_peak"));for(const c of o)if(!(c.isDark<=0)&&Gr(v,r,"fs_ad_peak",[0,c.sid,Ul,1],s,null,null,[c.cx,c.cy,c.hx,c.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:i.adTex[m].tex},{texture:i.adTex[a].tex},[jt,1,1]);const f=e.beginRenderPass({colorAttachments:[{view:i.adTex[a].view,loadOp:"load",storeOp:"store"}]});f.setViewport(0,0,jt,1,0,1),f.setPipeline(Fr("fs_ad"));for(const v of o)if(Gr(f,r,"fs_ad",[v.sid,0,1,1],s,i.adTex[m].view,d?i.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),u,v.sid],[0,0,0,0])<0)return f.end(),-1;return f.end(),i.adCur=a,1}function ao(e,r,i,s,o,u,m,a,d,f,v=null,c=null){if(l.adMode<=0||!s)return 1;const w=l.f32[o*D+20];let g=null,y=0,Z=0,z=!1;for(let H=u;H<m;H++){const O=H*D,M=Math.round(l.f32[O+5]);if((M===5||M===6)&&l.f32[O+20]<0&&l.f32[O+20]!==w){if(!v)break;z=!0;continue}if(M!==7||l.f32[O+23]>=0||l.f32[O+6]>=0)continue;const S=v?v[H]:0;if(z?S!==(w|0):S<0)continue;const h=Math.round(-l.f32[O+6])-1;if(h<0||h>=Pi)continue;const x=l.veil.slots[h];if(x.updated===f)continue;g||(c&&c(),Aa(i),y=i.veilCur,Z=1-y,e.copyTextureToTexture({texture:i.veilTex[y].tex},{texture:i.veilTex[Z].tex},[Pi,1,1]),g=e.beginRenderPass({colorAttachments:[{view:i.veilTex[Z].view,loadOp:"load",storeOp:"store"}]}),g.setViewport(0,0,Pi,1,0,1),g.setPipeline(Fr("fs_veil")));const[Y,k,$,C]=is(l.f32,O);if(Gr(g,r,"fs_veil",[h,0,1,1],s,i.veilTex[y].view,null,[Y,k,$,C],[x.isNew?1:0,d,h,Za],[l.f32[O+8],l.f32[O+9],l.f32[O+10],1])<0)return g.end(),-1;x.isNew?x.settleLeft=0:a?x.settleLeft=Qa:x.settleLeft=Math.max(x.settleLeft-d,0),x.isNew=!1,x.updated=f,x.cx=Y,x.cy=k,x.hx=$,x.hy=C}return g&&(g.end(),i.veilCur=Z),1}function Oa(e,r,i,s,o,u,m,a,d,f,v,c,w,g,y,Z=1,z=!1,H=!0,O=null,M=!1,S=!1,h=!1,x=!1,Y=null,k=null,$=!0){const C=(l.fastRectOn?mi("rect",u,z):null)||Et(0,u,"premul",z);if(!C)return 0;const q=yl(),ne=(K,we,Se,wt,ct,ut,at=0)=>{const ht=r.uboCursor++,yt=t.uboBuf;if(!xr(r.uboCursor))return-1;t.uboBuf!==yt&&(r.grew=!0);const re=ht*t.uboFloats,ge=t.uboCpu,Te=t.uboI32;if(ge[re+0]=K,ge[re+1]=we,ge[re+2]=Se,Te[re+3]=wt|0,ge[re+4]=ct,ge[re+5]=ut,ge[re+6]=Math.cos(l.glassLightAngle),ge[re+7]=Math.sin(l.glassLightAngle),ge[re+8]=Xt[0],ge[re+9]=Xt[1],ge[re+10]=Xt[2],ge[re+11]=Xt[3],ge[re+12]=Ye[0],ge[re+13]=Ye[1],ge[re+14]=Ye[2],ge[re+15]=Ye[3],ge[re+16]=Ee[0],ge[re+17]=Ee[1],ge[re+18]=Ee[2],ge[re+19]=Ee[3],ge[re+20]=l.gthrough,ge[re+21]=T!==o?1:0,ge[re+22]=0,ge[re+23]=0,Te[re+24]=l.gn|0,Te[re+25]=l.gadN|0,Te[re+26]=l.adCurMask|0,Te[re+27]=at|0,l.gn>0){const We=Math.min(l.gn,8)*4;for(let G=0;G<We;G++)ge[re+28+G]=$r[G],ge[re+60+G]=jr[G]}if(l.gadN>0){const We=Math.min(l.gadN,16)*4;for(let G=0;G<We;G++)ge[re+92+G]=ns[G]}return ht};let N=null,ee=s,T=o,R=u,_=[0,0,m,a],A=null,j=null,ve=null,Q=null,W=null,I=null,ae=-1,le=-1,te=-1,xe=!0;const E=()=>{j&&(j.end(),j=null,ve=null,Q=null,W=null,I=null,ae=-1,le=-1,te=-1,xe=!0)},ue=(K,we=null)=>{E();const Se={view:T,loadOp:K,storeOp:"store"};K==="clear"&&(Se.clearValue=we||{r:0,g:0,b:0,a:0}),j=e.beginRenderPass({colorAttachments:[Se]}),j.setViewport(0,0,m,a,0,1),j.setScissorRect(_[0],_[1],_[2],_[3]),I=bl()},X=()=>{j||ue("load")},U=()=>Pa(i,A),se=(K,we,Se,wt=null,ct=0)=>{X();let ut=ae,at=!1;if(xe||ut<0||Se!==le||ct!==te){if(ut=ne(m/d,a/d,d,Se,0,0,ct),ut<0)return-1;ae=ut,le=Se,te=ct,xe=!1,at=!0}const ht=bl();ht!==I&&(r.grew=!0,I=ht,at=!0),K!==ve&&(j.setPipeline(K),ve=K),at&&j.setBindGroup(0,I,[ut*t.uboStride]);const yt=we||t.standView;yt!==Q&&(j.setBindGroup(1,_r(yt)),Q=yt);const re=wt||U();return re!==W&&(j.setBindGroup(2,re),W=re),1},me=(K,we,Se,wt,ct,ut=null)=>se(K,we,Se,ut)<0?-1:(j.draw(6,ct,0,wt),1),bt=(K,we,Se,wt,ct)=>{const ut=_[0],at=_[1],ht=_[0]+_[2],yt=_[1]+_[3];let re=null,ge=!1,Te=wt;for(let We=wt;We<ct;We++){const G=We*D,ti=Math.round(f[G+5]);if(ti!==2&&!(ti===0&&ki(f,G,d,q))||ti===0&&f[G+11]>0&&f[G+6]<=0&&(ge||(ge=!0,re=mi("flat",R,z)),!re))continue;const Fe=Ji(We,v,d,ut,at,ht,yt,$t,q);if(!(Fe<0)){if(We>Te&&me(K,we,Se,Te,We-Te)<0)return-1;if(Fe>0){let it=null;for(let lt=0;lt<Fe;lt++){const Gt=lt*5,_i=$t[Gt],Fi=$t[Gt+1],Gi=$t[Gt+2]-_i,ii=$t[Gt+3]-Fi;if(Gi>0&&ii>0){const st=$t[Gt+4]===1&&re?re:K;if(st!==it){if(se(st,we,Se)<0)return-1;it=st}j.setScissorRect(_i,Fi,Gi,ii),j.draw(6,1,0,We)}}j.setScissorRect(_[0],_[1],_[2],_[3])}Te=We+1}}return ct>Te&&me(K,we,Se,Te,ct-Te)<0?-1:1},Li=++l.glassSlotsClock,Wt=(K,we)=>{Nr.clear(),ee=s,T=o,R=u,_=K?[K[0],K[1],K[2],K[3]]:[0,0,m,a],l.cutOn=!!K,K&&(Je[0]=K[0],Je[1]=a-(K[1]+K[3]),Je[2]=K[2],Je[3]=K[3]);const Se=2/(d>0?d:1),wt=K?[K[0]/d-Se,K[1]/d-Se,(K[0]+K[2])/d+Se,(K[1]+K[3])/d+Se]:null;A=null,Ye.fill(0),Ee.fill(0),Xt.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Al(),xe=!0;const ct=we?{clearR:c,clearG:w,clearB:g,start:0,usedOpaqueFillClear:!1}:gr(f,v,m,a,d,c,w,g,Z);if(we){if(j?j.setScissorRect(_[0],_[1],_[2],_[3]):ue("load"),me(C,t.standView,1,v,1,t.standOptBg)<0)return E(),-1}else ue("clear",{r:ct.clearR,g:ct.clearG,b:ct.clearB,a:Z});if(v===0)return 1;let ut=v;for(;ut>0&&Math.round(f[(ut-1)*D+5])===12;)ut--;H&&!l.donorPlanReady&&Ol(v,m/d,a/d,d);const at=H&&v>0?l.donorOfBuf:null,ht=new Map,yt=new Set,re=[];let ge=0,Te=0,We=!1,G=ct.start;const ti=!!(Y&&k&&!z&&!H&&!M&&!S&&!x&&k.format===u&&k.sc===d&&k.minFlat===q);let It=0;for(;G<v;){const Fe=f[G*D+20]|0,it=Math.round(f[G*D+5]);if(it===12){G++;continue}if(Il(it)&&(Te=0),it===14){if(re.length>=Wr){ge++,G++;continue}const P=G*D,J=Math.abs(f[P+7]),_e=J<=0&&f[P+6]>.5,F=Math.fround(d),Ue=J>0?Math.fround(Math.ceil(Math.fround(3*J))+2):0,ie=Math.fround(Ue*F),oe=Math.fround(f[P]*F),Ke=Math.fround(f[P+1]*F),De=Math.fround(Math.fround(f[P+2]+Ue)*F),Ge=Math.fround(Math.fround(f[P+3]+Ue)*F),qe=Math.max(0,Math.floor(oe-ie)),Ce=Math.max(0,Math.floor(Ke-ie)),He=Math.min(m,Math.ceil(oe+De)),Ot=Math.min(a,Math.ceil(Ke+Ge)),Ae=He-qe,Ze=Ot-Ce,Me=a-(Ce+Ze);if(Ae<=0||Ze<=0||!_e&&J<=0){re.push({px0:qe,py0:Ce,pb0:Me,w:Ae,h:Ze,sigma:_e?-1:J,active:!1}),G++;continue}if(K&&re.length===0&&(He+2<=K[0]||qe>=K[0]+K[2]+2||Ot+2<=K[1]||Ce>=K[1]+K[3]+2)){const Ut=La(f,G,v,!0);if(Ut>=0){!_e&&(!i.blPy||Ae>i.blPyW||Ze>i.blPyH)&&Ua(i,Ae,Ze,r),G=Ut+1;continue}}const ft=re.length,Ie={px0:qe,py0:Ce,pb0:Me,w:Ae,h:Ze,sigma:_e?-1:J,active:!0};if($&&!ft&&!_e&&J>0&&Number.isFinite(J)&&Ae>0&&Ze>0){const Ut=La(f,G,v);if(Ie.bits=ms(G,Ut),Ie.bits&&Fn(i,Ie,m,a,d)){Ie.cachedLevel=i.blPyCache.k,re.push(Ie),G=Ut;continue}}const ri=Zn(i,ft,m,a,r);re.push(Ie),E(),ee=ri.tex,T=ri.view,R="rgba8unorm",_=[qe,Ce,Ae,Ze],l.cutOn=!0,Je[0]=qe,Je[1]=Me,Je[2]=Ae,Je[3]=Ze,ue("clear",{r:0,g:0,b:0,a:0}),G++;continue}if(it===15){if(ge>0){ge--,G++;continue}if(re.length===0){G++;continue}const P=re.pop();if(!P.active){G++;continue}const J=re.length,_e=P.sigma<0;let F=P.cachedLevel??0;if(P.cachedLevel===void 0){if(E(),!_e){i.blPyCache=null,Ua(i,P.w,P.h,r);const Ge=Gl(P.sigma*d,3,!1);F=Ge.k;const qe=Ge.sg,Ce=[P.w,0,0,0],He=[P.h,0,0,0];for(let Me=1;Me<=3;Me++)Ce[Me]=Ce[Me-1]+1>>1,He[Me]=He[Me-1]+1>>1;const Ot=Ur(z),Ae=Ot&&Ai(qe);if(Ot&&(F>=1||qe>.3&&Ae)){const Me=t.blurCsPipes,ft=e.beginComputePass();if(F===0){if(je(ft,r,Me.blurHv,i.blTex[J].view,m,a,P.px0,P.py0,P.w,P.h,i.blPy[0].view,P.w,P.h,qe,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else{for(let Ie=1;Ie<=F;Ie++){const ri=Ie===1?i.blTex[J].view:i.blPy[Ie-1].view,Ut=Ie===1?m:i.blPy[Ie-1].w,nl=Ie===1?a:i.blPy[Ie-1].h,ol=Ie===1?P.px0:0,Bt=Ie===1?P.py0:0,Nt=Ie===F&&qe>.3&&Ae?i.blPy[4]:i.blPy[Ie],Vt=Ie===F&&!(qe>.3)?1:0;if(je(ft,r,Me.down2,ri,Ut,nl,ol,Bt,Ce[Ie-1],He[Ie-1],Nt.view,Ce[Ie],He[Ie],0,null,0,0,0,0,0,0,0,0,Vt)<0)return ft.end(),-1}if(qe>.3){if(Ae){if(je(ft,r,Me.blurHv,i.blPy[4].view,i.blPy[4].w,i.blPy[4].h,0,0,Ce[F],He[F],i.blPy[F].view,Ce[F],He[F],qe,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else if(ft.end(),Re(e,r,i.blPy[F],Ce[F],He[F],i.blPy[4],Ce[F],He[F],2,qe,1,0,!0)<0||Re(e,r,i.blPy[4],Ce[F],He[F],i.blPy[F],Ce[F],He[F],2,qe,0,1,!0)<0)return-1}else ft.end()}}else{if(Pl(e,r,i.blTex[J].view,i.blPy[0].view,"rgba8unorm",P.w,P.h,P.px0,P.py0)<0)return-1;for(let Me=1;Me<=F;Me++)if(Re(e,r,i.blPy[Me-1],Ce[Me-1],He[Me-1],i.blPy[Me],Ce[Me],He[Me],1,0,0,0,!0)<0)return-1;if(qe>.3&&(Re(e,r,i.blPy[F],Ce[F],He[F],i.blPy[4],Ce[F],He[F],2,qe,1,0,!0)<0||Re(e,r,i.blPy[4],Ce[F],He[F],i.blPy[F],Ce[F],He[F],2,qe,0,1,!0)<0))return-1}$&&P.bits&&i.blPy?.[F]?.view&&!t.lost&&(i.blPyCache={px0:P.px0,py0:P.py0,pb0:P.pb0,w:P.w,h:P.h,sigma:P.sigma,tw:m,th:a,sc:d,blPyW:i.blPyW,blPyH:i.blPyH,k:F,bits:P.bits.slice()})}let De=re.length-1;for(;De>=0&&!re[De].active;)De--;if(De>=0){const Ge=re[De];ee=i.blTex[De].tex,T=i.blTex[De].view,R="rgba8unorm",_=[Ge.px0,Ge.py0,Ge.w,Ge.h],l.cutOn=!0,Je[0]=Ge.px0,Je[1]=Ge.pb0,Je[2]=Ge.w,Je[3]=Ge.h}else ee=s,T=o,R=u,_=K?[K[0],K[1],K[2],K[3]]:[0,0,m,a],l.cutOn=!!K,K&&(Je[0]=K[0],Je[1]=a-(K[1]+K[3]),Je[2]=K[2],Je[3]=K[3])}const Ue=Et(4,R,"premul",z);if(!Ue)return E(),0;const ie=new Float32Array(D);if(ie.set(f.subarray(G*D,(G+1)*D)),ie[0]=P.px0/d,ie[1]=P.py0/d,ie[2]=P.w/d,ie[3]=P.h/d,ie[4]=0,ie[5]=4,ie[6]=0,ie[7]=0,ie[8]=1,ie[9]=1,ie[10]=1,_e)ie[12]=P.px0/m,ie[13]=P.py0/a,ie[14]=P.w/m,ie[15]=P.h/a;else{const De=1<<F,Ge=i.blPy[F].w,qe=i.blPy[F].h;ie[12]=0,ie[13]=0,ie[14]=P.w/(De*Ge),ie[15]=P.h/(De*qe)}ie[20]=ie[21]=ie[22]=ie[23]=0,ie.fill(0,32,40);const oe=v+1+r.compInsts.length;r.compInsts.push(ie);const Ke=_e?i.blTex[J].view:i.blPy[F].view;if(me(Ue,Ke,1,oe,1)<0)return E(),-1;G++;continue}if(it===8){let P=Math.round(f[G*D+12]);P<0&&(P=0),G+1+P>v&&(P=v-G-1);const J=G*D;if(P<=0||f[J+11]<=.001||f[J+2]<=0||f[J+3]<=0){G+=1+P;continue}const _e=Et(8,R,"premul",z);if(!_e)return E(),0;l.glassDrawn=!0;const F=Ui(),Ue=Math.max(f[J+7],0),ie=Math.max(f[J+14],0),oe=Ue*3+ie+4;let Ke=f[J],De=f[J+1],Ge=f[J]+f[J+2],qe=f[J+1]+f[J+3],Ce=1e9,He=1e9,Ot=-1e9,Ae=-1e9,Ze=!1,Me=!1;for(let et=G+1;et<G+1+P;et++){const Le=et*D,Pe=Math.round(f[Le+5]);if(Pe===12||f[Le+2]<=0||f[Le+3]<=0)continue;Pe!==17&&f[Le+32]!==0&&(Ze=!0);const pt=Pe===0&&f[Le+23]<-.5&&f[Le+23]>-2.5&&f[Le+21]===0&&f[Le+22]===0,nt=Pe===2?Math.abs(f[Le+7])*3+2:pt?9:1,gi=f[Le]-nt,Oi=f[Le+1]-nt,qi=f[Le]+f[Le+2]+nt,Ei=f[Le+1]+f[Le+3]+nt;gi<Ke&&(Ke=gi),Oi<De&&(De=Oi),qi>Ge&&(Ge=qi),Ei>qe&&(qe=Ei),gi<Ce&&(Ce=gi),Oi<He&&(He=Oi),qi>Ot&&(Ot=qi),Ei>Ae&&(Ae=Ei),Me=!0}if(!Me){G+=1+P;continue}let ft=f[J]-oe,Ie=f[J+1]-oe,ri=f[J]+f[J+2]+oe,Ut=f[J+1]+f[J+3]+oe;if(!Ze&&f[J+32]===0){const et=Ue*3+2;if(ft=Math.max(ft,Ce-et),Ie=Math.max(Ie,He-et),ri=Math.min(ri,Ot+et),Ut=Math.min(Ut,Ae+et),ri<=ft||Ut<=Ie){G+=1+P;continue}}else ft=Ke-oe,Ie=De-oe,ri=Ge+oe,Ut=qe+oe;const nl=Math.floor(ft*F)/F,ol=Math.floor(Ie*F)/F,Bt=Math.min(Math.max(1,Math.ceil((ri-nl)*F)),Math.max(Qr(),2048)),Nt=Math.min(Math.max(1,Math.ceil((Ut-ol)*F)),Math.max(Jr(),2048));if(wt&&!re.length&&!Br(N||(N=Kr(Hr(v))),G,wt)){for(let et=G+1;et<=G+P;et++){const Le=et*D,Pe=Math.round(f[Le+5]);if(Pe===5||Pe===6||Pe===8||Pe===9||Pe===12||Pe===14||Pe===15)continue;const pt=f[Le+20]|0;pt>0&&(pt<=ai||pt>qt)&&!hi(pt)?.wgpuView&&(l.drewMissing=!0)}(!i.lensLv||Bt>i.lensW||Nt>i.lensH)&&za(i,Bt,Nt,r),G+=1+P;continue}za(i,Bt,Nt,r),E();const Vt=e.beginRenderPass({colorAttachments:[{view:i.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});Vt.setViewport(0,0,Bt,Nt,0,1),Vt.setScissorRect(0,0,Bt,Nt);const _o=bl();let Kt=G+1,Na=G+1+P,Va=!0;for(;Kt<Na;){const et=f[Kt*D+20]|0,Le=Math.round(f[Kt*D+5]);if(Le===5||Le===6||Le===8||Le===9||Le===12||Le===14||Le===15||et<0){Kt++;continue}let Pe=Kt+1;const pt=Ci(f,Kt*D,Le);for(;Pe<Na&&(f[Pe*D+20]|0)===et&&Math.round(f[Pe*D+5])===Le&&Ci(f,Pe*D,Le)===pt;)Pe++;let nt=(hl&1<<Le)!==0;if(nt){for(let Yt=Kt;Yt<Pe;Yt++)if(!Mt(f,Yt*D,Le)){nt=!1;break}}const gi=Et(Le,"rgba8unorm","premul",z,nt,pt);if(!gi){Va=!1,Kt=Pe;continue}let Oi=t.standView,qi=1,Ei=!1;if(et>0){const Yt=hi(et),qr=Sl(Yt,et<=ai&&Yt&&Yt.mips?Yt.mips:1,O);qr?(Oi=qr.view,qi=qr.mips):et>ai?(et>qt&&(l.drewMissing=!0),Ei=!0):l.drewMissing=!0}if(!Ei){const Yt=ne(Bt/F,Nt/F,F,qi,nl,ol);if(Yt<0)return Vt.end(),-1;Vt.setPipeline(gi),Vt.setBindGroup(0,_o,[Yt*t.uboStride]),Vt.setBindGroup(1,_r(Oi)),Vt.setBindGroup(2,t.standOptBg),Vt.draw(6,Pe-Kt,0,Kt)}Kt=Pe}if(Vt.end(),!Va)return 0;const xt=[Bt,Bt+1>>1,(Bt+1>>1)+1>>1],gt=[Nt,Nt+1>>1,(Nt+1>>1)+1>>1],Ka=Ue*F;let{k:he,sg:Ht}=Gl(Ka,2,!0),xi=i.lensLv[0];if(Ka>.25){const et=Ur(z),Le=et&&Ai(Ht);if(et&&(he>0||Ht>.3)){const Pe=t.blurCsPipes,pt=e.beginComputePass();for(let nt=1;nt<=he;nt++){const gi=nt===he&&Ht>.3&&Le?i.lensLv[3]:i.lensLv[nt];if(je(pt,r,Pe.down2,i.lensLv[nt-1].view,i.lensLv[nt-1].w,i.lensLv[nt-1].h,0,0,xt[nt-1],gt[nt-1],gi.view,xt[nt],gt[nt])<0)return pt.end(),-1}if(Ht>.3)if(Le){if(he===0){if(je(pt,r,Pe.blurHv,i.lensLv[0].view,i.lensLv[0].w,i.lensLv[0].h,0,0,xt[0],gt[0],i.lensLv[3].view,xt[0],gt[0],Ht)<0)return pt.end(),-1;xi=i.lensLv[3]}else{if(je(pt,r,Pe.blurHv,i.lensLv[3].view,i.lensLv[3].w,i.lensLv[3].h,0,0,xt[he],gt[he],i.lensLv[he].view,xt[he],gt[he],Ht)<0)return pt.end(),-1;xi=i.lensLv[he]}pt.end()}else{if(pt.end(),Re(e,r,i.lensLv[he],xt[he],gt[he],i.lensLv[3],xt[he],gt[he],2,Ht,1,0)<0||Re(e,r,i.lensLv[3],xt[he],gt[he],i.lensLv[he],xt[he],gt[he],2,Ht,0,1)<0)return-1;xi=i.lensLv[he]}else pt.end(),xi=i.lensLv[he]}else{for(let Pe=1;Pe<=he;Pe++)if(Re(e,r,i.lensLv[Pe-1],xt[Pe-1],gt[Pe-1],i.lensLv[Pe],xt[Pe],gt[Pe],1,0,0,0)<0)return-1;if(Ht>.3&&(Re(e,r,i.lensLv[he],xt[he],gt[he],i.lensLv[3],xt[he],gt[he],2,Ht,1,0)<0||Re(e,r,i.lensLv[3],xt[he],gt[he],i.lensLv[he],xt[he],gt[he],2,Ht,0,1)<0))return-1;xi=i.lensLv[he]}}else he=0,xi=i.lensLv[0];const xo=A,go=Float32Array.from(Ye),bo=Float32Array.from(Ee);A=xi.view;const Ml=xi.w,Rl=xi.h,zl=1<<he;if(Ye[0]=F/zl/Ml,Ye[1]=F/zl/Rl,Ye[2]=-(nl*F)/zl/Ml,Ye[3]=-(ol*F)/zl/Rl,Ee[0]=.5/Ml,Ee[1]=.5/Rl,Ee[2]=(xt[he]-.5)/Ml,Ee[3]=(gt[he]-.5)/Rl,xe=!0,me(_e,t.standView,1,G,1)<0)return E(),-1;A=xo,Ye.set(go),Ee.set(bo),xe=!0,G+=1+P;continue}const lt=it===9;if(Fe<0){let P=G+1;for(;P<v&&(f[P*D+20]|0)===Fe;){const F=Math.round(f[P*D+5]);if(F===8||F===14||F===15||F!==it)break;P++}const J=Fe!==Te;l.glassDrawn=!0;const _e=J&&K&&!re.length&&Mi.get(G);if(_e&&_e.end===P&&!Vr.has(Fe)&&ds(_e.m,2)){Wl(G,null),Te=Fe,We=!1,G=P;continue}if(J){const F=cs(G,P,v,at);if(!F)Wl(G,null),We=!1,Te=Fe;else{const Ue=[Qr(),Jr(),Ui(),c,w,g,Z,$?1:0];let ie=T===o?Wi.get(G):null,oe=ie||hs(G,v,ut,F,at);!ie&&oe&&(ie=Ga(i,F,Ue,G));let Ke=!1,De=-1;if(ie)ie.lastFrame=Li,De=i.glassSlots.indexOf(ie);else{if(Ke=!0,E(),lo(e,r,i,T,R,m,a,F,z)<0)return-1;const Ce=to(e,i,F,Li,yt,r);ie=Ce.slot,De=Ce.idx;const He=!l.cutOn||F.px0>=Je[0]&&F.px0+F.w<=Je[0]+Je[2]&&F.pb0>=Je[1]&&F.pb0+F.h<=Je[1]+Je[3];oe&&!l.drewMissing&&He&&(io(ie,F,Ue,G),ie.valid||(oe=!1))}Wl(G,ie),A=eo(F,ie.view,ie.bw,ie.bh);const Ge=Ke&&(oe||!l.adSameAgain),qe=ts(G,v,F,Ge,ie.tex,l.adCurDt,l.adFrameSerial,Ke&&!Ge,ie.valid?ie.key:null);if(qe.length&&(E(),ro(e,r,i,A,qe,l.adCurDt)<0)||l.adMode>0&&ao(e,r,i,A,G,P,v,Ge,l.adCurDt,l.adFrameSerial,at,E)<0)return-1;Al(),xe=!0,We=!0,Te=Fe,re.length===0&&De>=0&&Vr.has(Fe)&&(yt.add(De),ht.set(Fe,{btView:A,map:Float32Array.from(Ye),uvc:Float32Array.from(Ee)}))}}if(We){if(re.length===0){const Ue=l.adCurMask;es(G,P,Xt,l.adFrameSerial,J),l.adCurMask!==Ue&&(xe=!0)}const F=it===6&&f[G*D+23]>0;if(it===6&&!F){let Ue=G;for(;Ue<P;){const ie=El(Ue*D);let oe=Ue+1;for(;oe<P&&El(oe*D)===ie;)oe++;let Ke=(hl&1<<ie)!==0;if(Ke){for(let Ge=Ue;Ge<oe;Ge++)if(!Mt(f,Ge*D,ie)){Ke=!1;break}}const De=Et(ie,R,"premul",z,Ke,!0);if(!De)return E(),0;if(me(De,t.standView,1,Ue,oe-Ue)<0)return E(),-1;Ue=oe}}else{const Ue=F?1:P-G;let ie=(hl&1<<it)!==0;if(ie){for(let Ke=G;Ke<G+Ue;Ke++)if(!Mt(f,Ke*D,it)){ie=!1;break}}const oe=Et(it,R,"premul",z,ie,!0);if(!oe)return E(),0;if(me(oe,t.standView,1,G,Ue)<0)return E(),-1}}G=P;continue}const Gt=Fe===0&&it===0&&l.fastRectOn?mi("rect",R,z):null,_i=Fe===0&&it===1?mi("glyph",R,z):null,Fi=!!(Gt||Fe===0&&l.fastRectOn&&t.fastPipes.has("rect:"+R)),Gi=!!(_i||Fe===0&&t.fastPipes.has("glyph:"+R)),ii=Rt(-1,R,"premul",!1,!1);let st=null;if(ti&&re.length===0&&R===u&&(l.fastRectOn&&t.fastPipes.has("rect:"+R))===k.fastRectReady&&t.fastPipes.has("glyph:"+R)===k.fastGlyphReady&&ii===k.allowMulti){for(;It<Y.length&&Y[It].start<G;)It++;It<Y.length&&Y[It].start===G&&(st=Y[It++])}st||(st=wr(f,G,v,d,at,Fi,Gi,ii,q)),st.wantMulti&&!ii&&l.firstFrameSubmitted&&Xe(-1,R,"premul",!1,!1,!1);const Xi=st.end;let ke=G,ce=st.end;if(st.fastTag==="rect"){for(;ke<ce&&f[ke*D+11]===0;)ke++;if(ke===ce){G=Xi;continue}for(;f[(ce-1)*D+11]===0;)ce--}const ze=at?at[G]:0;if(wt&&re.length===0&&!lt&&it!==17&&(Fe===0||Fe>ai&&Fe<=qt||hi(Fe)?.wgpuView)){const P=N||(N=Kr(Hr(v)));let J=!1;for(let _e=ke;_e<ce;_e++)if(Br(P,_e,wt)){J=!0;break}if(!J){G=Xi;continue}}let fe=!1,zt=null,Ne=null,mt=null;if(ze<0){const P=ht.get(ze);P&&(zt=A,Ne=Float32Array.from(Ye),mt=Float32Array.from(Ee),A=P.btView,Ye.set(P.map),Ee.set(P.uvc),xe=!0,fe=!0)}const Lt=()=>{fe&&(A=zt,Ye.set(Ne),Ee.set(mt),xe=!0)},St=lt?"destout":"premul";let Pt=null;if(st.fastTag==="rect")Pt=Gt;else if(st.fastTag==="glyph")Pt=_i;else{let P=st.pipeKind;Fe===0&&!st.multi&&!st.runCore&&!lt&&ii&&pi(f,G*D,P)&&!Rt(P,R,St,!1,!1)&&(l.firstFrameSubmitted&&Xe(P,R,St,!1,!1,!1),P=-1);let J=!lt&&st.allShort;P===-1&&J&&!Rt(-1,R,St,!0,!1)&&(l.firstFrameSubmitted&&Xe(-1,R,St,!1,!0,!1),J=!1),Pt=Et(P,R,St,z,J,st.runCore)}if(!Pt)return Lt(),E(),0;let li=t.standView,Ve=1,Be=!1;if(!lt&&Fe>0){const P=hi(Fe),J=Sl(P,Fe<=ai&&P&&P.mips?P.mips:1,O);J?(li=J.view,Ve=J.mips):Fe>ai?(Fe>qt&&(l.drewMissing=!0),Be=!0):l.drewMissing=!0}if(!Be&&(l.stripsOn&&Fe===0&&!lt&&st.bandableCount>0?bt(Pt,li,Ve,ke,ce):me(Pt,li,Ve,ke,ce-ke))<0)return Lt(),E(),-1;Lt(),G=Xi}return T!==o&&E(),1};if(!y){if(Ni()&&!H&&!M&&!S&&!x&&!z){ee=s,T=o,R=u,_=[0,0,m,a],l.cutOn=!1,A=null,Ye.fill(0),Ee.fill(0),Xt.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Al(),xe=!0;const we=gr(f,v,m,a,d,c,w,g,Z);let Se=we.start;const wt=Se,ct=l.fastRectOn?mi("rect",R,!1):null,ut=mi("glyph",R,!1),at=!!ct,ht=!!ut,yt=Rt(-1,R,"premul",!1,!1),re=!!(Y&&k&&k.format===R&&k.sc===d&&k.fastRectReady===at&&k.fastGlyphReady===ht&&k.allowMulti===yt&&k.minFlat===q);let ge=0;const Te=[],We=[],G=[];let ti=null,It=0,Fe=0,it=!0,lt=!1;const Gt=m/d,_i=a/d;let Fi=null,Gi=!1;const ii=(ke,ce)=>{for(let ze=ke;ze<ce;ze++){const fe=ze*D,zt=Math.round(f[fe+5]);if(zt!==2&&!(zt===0&&ki(f,fe,d,q)))continue;if(zt===0&&f[fe+11]>0&&f[fe+6]<=0){if(Gi||(Gi=!0,Fi=mi("flat",R,!1)),Ji(ze,v,d,0,0,m,a,$t,q)>=0){if(Fi)return!0;lt=!0}}else if(Ji(ze,v,d,0,0,m,a,$t,q)>=0)return!0}return!1};for(;Se<v;){const ke=f[Se*D+20]|0,ce=Math.round(f[Se*D+5]);if(ce===12){Se++;continue}const ze=ce===9;ke===0&&ce===0&&l.fastRectOn&&!at&&(lt=!0),ke===0&&ce===1&&!ht&&(lt=!0);let fe=null;if(re){for(;ge<Y.length&&Y[ge].start<Se;)ge++;ge<Y.length&&Y[ge].start===Se&&(fe=Y[ge++])}fe||(fe=wr(f,Se,v,d,null,at,ht,yt,q)),fe.wantMulti&&!yt&&(lt=!0,l.firstFrameSubmitted&&Xe(-1,R,"premul",!1,!1,!1)),fe.multi&&(l.fastRectOn&&!at||!ht)&&(lt=!0);const zt=fe.end;let Ne=Se,mt=fe.end;if(fe.fastTag==="rect"){for(;Ne<mt&&f[Ne*D+11]===0;)Ne++;if(Ne===mt){Se=zt;continue}for(;f[(mt-1)*D+11]===0;)mt--}const Lt=ze?"destout":"premul";let St=null,Pt=fe.pipeKind,li=!1;if(fe.fastTag==="rect")St=ct;else if(fe.fastTag==="glyph")St=ut;else{let J=fe.pipeKind;ke===0&&!fe.multi&&!fe.runCore&&!ze&&yt&&pi(f,Se*D,J)&&!Rt(J,R,Lt,!1,!1)&&(lt=!0,l.firstFrameSubmitted&&Xe(J,R,Lt,!1,!1,!1),J=-1);let _e=!ze&&fe.allShort;J===-1&&_e&&!Rt(-1,R,Lt,!0,!1)?(lt=!0,l.firstFrameSubmitted&&Xe(-1,R,Lt,!1,!0,!1),_e=!1):_e&&!Rt(J,R,Lt,!0,fe.runCore)&&(lt=!0),Pt=J,li=_e,St=Et(J,R,Lt,!1,_e,fe.runCore)}if(!St)return 0;let Ve=t.standView,Be=1,P=!1;if(!ze&&ke>0){const J=hi(ke),_e=Sl(J,ke<=ai&&J&&J.mips?J.mips:1,O);ti||(ti=new Set),ti.has(ke)||(ti.add(ke),G.push({tid:ke,view:_e?_e.view:null,mips:_e?_e.mips:0})),_e?(Ve=_e.view,Be=_e.mips):ke>ai?(ke>qt&&(l.drewMissing=!0),P=!0):l.drewMissing=!0}if(!P){const J=mt-Ne,_e=J>=Zi&&!ze&&!fe.runCore&&(fe.fastTag==="rect"||fe.fastTag==="glyph"||Yi(Pt));let F=!1;if(_e){const Ue=Hn(!1),ie=fe.fastTag?Yn(fe.fastTag,R):jn(Pt,R,Lt,li);if(Ue&&ie){let oe=Ne,Ke=!0;for(;oe<mt;){const De=Math.min(zs,mt-oe),Ge=De+Nl-1>>>8,qe=Dr(It+De,Fe+Ge,r.cullCursor+1);if(qe===0){Ke=!1;break}qe===2&&(r.grew=!0);const Ce=r.cullCursor++,He=Fe,Ot=It;Fe+=Ge,It+=De;const Ae=Ce*t.cullUboFloats,Ze=t.cullUboU32,Me=t.cullUboCpu;Ze[Ae+0]=oe>>>0,Ze[Ae+1]=De>>>0,Ze[Ae+2]=Ge>>>0,Ze[Ae+3]=Ot>>>0,Ze[Ae+4]=Ce>>>0,Ze[Ae+5]=He>>>0,Me[Ae+6]=Gt,Me[Ae+7]=_i,Me[Ae+8]=d,Me[Ae+9]=0,Me[Ae+10]=0,Me[Ae+11]=Gt,Me[Ae+12]=_i,Ze[Ae+13]=0,Ze[Ae+14]=0,Ze[Ae+15]=0,We.push({uboSlot:Ce,wgCount:Ge}),Te.push({pipe:ie,imgView:Ve,mips:Be,start:0,count:0,indirectOff:Ce*16,cullBase:Ot,bandable:!1,uboSlot:-1}),oe+=De}if(!Ke&&oe<mt){const De=l.stripsOn&&ke===0&&!ze&&fe.bandableCount>0&&ii(oe,mt);De&&(it=!1),Te.push({pipe:St,imgView:Ve,mips:Be,start:oe,count:mt-oe,indirectOff:-1,cullBase:0,bandable:De,uboSlot:-1})}F=!0}else{const oe=fe.fastTag?`fast:${fe.fastTag}:${R}`:`basic:${Pt}:${R}:${Lt}:${li?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(oe)&&(lt=!0)}}if(!F){const Ue=l.stripsOn&&ke===0&&!ze&&fe.bandableCount>0&&ii(Ne,mt);Ue&&(it=!1),Te.push({pipe:St,imgView:Ve,mips:Be,start:Ne,count:J,indirectOff:-1,cullBase:0,bandable:Ue,uboSlot:-1})}}Se=zt}if(r.grew)return i&&(i.solidBundle=null),1;if(We.length>0){const ke=Ma(),ce=e.beginComputePass();ce.setPipeline(t.cullCsPipes.count);for(let ze=0;ze<We.length;ze++){const fe=We[ze];ce.setBindGroup(0,ke,[fe.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(fe.wgCount,1,1)}ce.setPipeline(t.cullCsPipes.scan);for(let ze=0;ze<We.length;ze++){const fe=We[ze];ce.setBindGroup(0,ke,[fe.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(1,1,1)}ce.setPipeline(t.cullCsPipes.scatter);for(let ze=0;ze<We.length;ze++){const fe=We[ze];ce.setBindGroup(0,ke,[fe.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(fe.wgCount,1,1)}ce.end()}if(Te.length===0)return i&&(i.solidBundle=null),ue("clear",{r:we.clearR,g:we.clearG,b:we.clearB,a:Z}),E(),1;if(it&&i&&i.firstValidated&&!h&&typeof p.createRenderBundleEncoder=="function"){let ke=-1,ce=-1,ze=-1;for(let Ve=0;Ve<Te.length;Ve++){const Be=Te[Ve];if(ze<0||Be.mips!==ke||Be.cullBase!==ce){if(ze=ne(Gt,_i,d,Be.mips,0,0,Be.cullBase),ze<0)return i.solidBundle=null,-1;ke=Be.mips,ce=Be.cullBase}Be.uboSlot=ze}if(r.grew)return i.solidBundle=null,1;const fe=t.cullIdxBuf||t.cullDummyIdxBuf,zt=U(),Ne=i.solidBundle;let mt=!!(Ne&&Ne.fmt===u&&Ne.gen===t.gen&&Ne.instBuf===t.instBuf&&Ne.uboBuf===t.uboBuf&&Ne.atlasView===t.atlasView&&Ne.cullIdxBuf===fe&&Ne.indirectBuf===t.indirectBuf&&Ne.optBg===zt&&Ne.W===m&&Ne.Hh===a&&Ne.sc===d&&Ne.ops.length===Te.length);if(mt)for(let Ve=0;Ve<Te.length;Ve++){const Be=Ne.ops[Ve],P=Te[Ve];if(Be.pipe!==P.pipe||Be.imgView!==P.imgView||Be.mips!==P.mips||Be.start!==P.start||Be.count!==P.count||Be.indirectOff!==P.indirectOff||Be.uboSlot!==P.uboSlot||Be.cullBase!==P.cullBase){mt=!1;break}}const Lt=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!lt&&l.gadN===0),St=r.uboCursor,Pt=r.cullCursor,li=Ve=>{const Be=St*t.uboFloats,P=Be>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Be).slice():null,J=Pt*t.cullUboFloats,_e=J>0&&t.cullUboU32?t.cullUboU32.slice(0,J):null;return{bundle:Ve,fmt:u,gen:t.gen,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:fe,indirectBuf:t.indirectBuf,cullUboBuf:We.length>0?t.cullUboBuf:null,wgCountsBuf:We.length>0?t.wgCountsBuf:null,wgOffsetsBuf:We.length>0?t.wgOffsetsBuf:null,optBg:zt,W:m,Hh:a,sc:d,n:v,cssW:l.cssW,cssH:l.cssH,r:c,g:w,b:g,clearR:we.clearR,clearG:we.clearG,clearB:we.clearB,usedOpaqueFillClear:we.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:wt,stripsOn:l.stripsOn,minFlat:q,fastRectOn:l.fastRectOn,fastRectReady:at,fastGlyphReady:ht,flatReady:t.fastPipes.has("flat:"+R),allowMulti:yt,cullCsReady:t.cullCsReady,fullyUpgraded:Lt,cullJobs:We,cullCount:Pt,cullUboSnapshot:_e,uboCount:St,uboSnapshot:P,usedTids:G,ops:Te}};if(mt)i.solidBundle=li(Ne.bundle);else{const Ve=p.createRenderBundleEncoder({colorFormats:[u]}),Be=bl();let P=null,J=null,_e=-1,F=!1;for(let ie=0;ie<Te.length;ie++){const oe=Te[ie];oe.pipe!==P&&(Ve.setPipeline(oe.pipe),P=oe.pipe),oe.uboSlot!==_e&&(Ve.setBindGroup(0,Be,[oe.uboSlot*t.uboStride]),_e=oe.uboSlot);const Ke=oe.imgView||t.standView;Ke!==J&&(Ve.setBindGroup(1,_r(Ke)),J=Ke),F||(Ve.setBindGroup(2,zt),F=!0),oe.indirectOff>=0?Ve.drawIndirect(t.indirectBuf,oe.indirectOff):Ve.draw(6,oe.count,0,oe.start)}const Ue=Ve.finish();i.solidBundle=li(Ue)}return ue("clear",{r:we.clearR,g:we.clearG,b:we.clearB,a:Z}),j.executeBundles([i.solidBundle.bundle]),E(),1}i&&(i.solidBundle=null);const Xi=U();ue("clear",{r:we.clearR,g:we.clearG,b:we.clearB,a:Z});for(let ke=0;ke<Te.length;ke++){const ce=Te[ke];if(ce.indirectOff>=0){if(se(ce.pipe,ce.imgView,ce.mips,Xi,ce.cullBase)<0)return E(),-1;j.drawIndirect(t.indirectBuf,ce.indirectOff)}else if(ce.bandable){if(bt(ce.pipe,ce.imgView,ce.mips,ce.start,ce.start+ce.count)<0)return E(),-1}else if(me(ce.pipe,ce.imgView,ce.mips,ce.start,ce.count,Xi)<0)return E(),-1}return E(),1}i&&(i.solidBundle=null);const K=Wt(null,!1);return E(),K}if(i&&(i.solidBundle=null),y.length>0)for(const K of y){const we=Wt(K,!0);if(we!==1)return E(),we}return E(),1}function Tl(e,r,i,s,o,u){return si(0,()=>bi(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?ys.present(r,i,s,o,u):"fallback"}function so(e,r,i){let s=-1;const o=yl(),u=l.fastRectOn?mi("rect",i,!1):null,m=mi("glyph",i,!1),a=l.fastRectOn&&i!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:u,d=i!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:m,f=Rt(-1,i,"premul",!1,!1);let v=!!(u||Et(0,i,"premul",!1,!1,!1)),c=0,w=0,g=0,y=0,Z=0,z=0,H=!1,O=!1,M=!1;const S=[];let h=!0,x=0,Y=0,k=-1,$=0,C=0,q=u?0:1,ne=0,N=0,ee=0,T=0,R=0,_=0,A=0;const j=(Q,W,I,ae,le=!1)=>{Yi(Q)||(le=!0);const te=1<<(Q===-1?30:Q),xe=W?"rgba8unorm":i;if(ae){if(W)if(le){if(A&te)return;A|=te}else{if(R&te)return;R|=te}else if(le){if(ee&te)return;ee|=te}else{if(ne&te)return;ne|=te}if(Rt(Q,xe,I,!0,le))return;l.firstFrameSubmitted&&Xe(Q,xe,I,!1,!0,le),j(Q,W,I,!1,le);return}if(W)if(le){if(_&te)return;_|=te}else{if(T&te)return;T|=te}else if(le){if(N&te)return;N|=te}else{if(q&te)return;q|=te}Et(Q,xe,I,!1,!1,le)||(v=!1)};for(let Q=0;Q<r;){const W=Q*D,I=Math.round(e[W+5]);if(I===12){Q++;continue}if(I<0||I>21||!Hl.has(I)){s=I;break}const ae=e[W+20]|0;ae<0?(H=!0,ae!==Y&&(w++,Y=ae)):Il(I)&&(Y=0);const le=x>0;if(I===14){H=!0,O=!0,k=-1;const U=Math.abs(e[W+7]),se=U<=0&&e[W+6]>.5;x<Wr&&(se||U>0)&&x++,Q++;continue}if(I===15){H=!0,O=!0,k=-1,c++,x>0&&x--,j(4,x>0,"premul",!1),Q++;continue}if(I===8){H=!0,k=-1,g++,y++,j(8,le,"premul",!1);let U=Math.round(e[W+12]);U<0&&(U=0),Q+1+U>r&&(U=r-Q-1);let se=-1,me=0,bt=!1;for(let Li=Q+1;Li<Q+1+U;Li++){const Wt=Li*D,K=Math.round(e[Wt+5]);if(K===12){se=-1,me=0,bt=!1;continue}if(K<0||K>21||!Hl.has(K)){s=K;break}const we=e[Wt+20]|0;if(K===5||K===6||K===8||K===9||K===14||K===15||we<0){se=-1,me=0,bt=!1;continue}const Se=Ci(e,Wt,K);(K!==se||we!==me||Se!==bt)&&(y++,se=K,me=we,bt=Se),(K===7||K===2)&&e[Wt+23]<0&&e[Wt+6]!==0&&(M=!0),j(K,!0,"premul",Mt(e,Wt,K,l.dpr),Se)}if(s>=0)break;Q+=1+U;continue}if((I===5||I===6)&&(H=!0),ae<0){if((I===7||I===2)&&e[W+23]<0&&e[W+6]!==0&&(M=!0),I===6&&e[W+23]<=0){const U=El(W);(U!==k||ae!==$)&&(y++,k=U,$=ae,C=0),j(U,le,"premul",Mt(e,W,U,l.dpr),!0)}else(I!==k||ae!==$)&&(y++,k=I,$=ae,C=0),j(I,le,I===9?"destout":"premul",I!==9&&Mt(e,W,I,l.dpr),!0);Q++;continue}k=-1,$=0,C=0;const te=!!(le?a:u),xe=!!(le?d:m),E=le?"rgba8unorm":i,ue=le?Rt(-1,E,"premul",!1,!1):f,X=wr(e,Q,r,l.dpr,null,te,xe,ue,o);if(X.wantMulti&&!ue&&l.firstFrameSubmitted&&Xe(-1,E,"premul",!1,!1,!1),y++,Z+=X.bandableCount,!X.multi)for(let U=Q;U<X.end;U++){const se=U*D;e[se+23]<0&&(z++,(I===7||I===2)&&e[se+6]!==0&&(M=!0))}if(h&&(H||O||g>0||M||le?h=!1:S.push(X)),!X.fastTag){const U=X.pipeKind===9?"destout":"premul";let se=X.pipeKind;ae===0&&!X.multi&&!X.runCore&&se!==9&&ue&&pi(e,Q*D,se)&&!Rt(se,E,U,!1,!1)&&(l.firstFrameSubmitted&&Xe(se,E,U,!1,!1,!1),se=-1);let me=se!==9&&X.allShort;se===-1&&me&&!Rt(-1,E,U,!0,!1)&&(l.firstFrameSubmitted&&Xe(-1,E,U,!1,!0,!1),me=!1),j(se,le,U,me,X.runCore)}Q=X.end}const ve=h&&!H&&!O&&g===0&&!M&&s<0;return{unsupKind:s,ready:v,blurPops:c,glassCaptures:w,lensCount:g,runCount:y,bandable:Z,adaptiveNonGlass:z,hasGlass:H,hasBlurLayer:O,hasLens:g>0,hasVeil:M,runs:ve?S:null,runsMeta:ve?{format:i,sc:l.dpr,fastRectReady:!!u,fastGlyphReady:!!m,allowMulti:f,minFlat:o}:null}}function qa(e,r,i){let s=t.uboShadowValid&&t.uboShadowWin===i&&t.uboShadowLen===r&&t.uboShadowU32&&t.uboShadowU32.length>=r;if(s){const o=t.uboShadowU32;for(let u=0;u<r;u++)if(e[u]!==o[u]){s=!1;break}}s||((!t.uboShadowU32||t.uboShadowU32.length<r)&&(t.uboShadowU32=new Uint32Array(Math.max(r,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=r,t.uboShadowWin=i,t.uboShadowValid=!0,pe.writeBuffer(t.uboBuf,0,e,0,r))}function Ea(e,r,i){let s=t.cullUboShadowValid&&t.cullUboShadowWin===i&&t.cullUboShadowLen===r&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=r;if(s){const o=t.cullUboShadowU32;for(let u=0;u<r;u++)if(e[u]!==o[u]){s=!1;break}}s||((!t.cullUboShadowU32||t.cullUboShadowU32.length<r)&&(t.cullUboShadowU32=new Uint32Array(Math.max(r,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=r,t.cullUboShadowWin=i,t.cullUboShadowValid=!0,pe.writeBuffer(t.cullUboBuf,0,e,0,r))}function no(e,r,i,s,o,u,m,a){if(u||!Ni()||!(r>0))return null;const d=Fs(e),f=d==="Float32Array"&&(e.byteOffset&3)===0,v=d==="Float64Array";if(!f&&!v)return null;const c=r*D,w=c+D;if(e.length<c)return null;const g=l.wgpuWin,y=g&&g.solidBundle;if(!y||!y.fullyUpgraded||y.n!==r||y.fmt!==L||y.gen!==t.gen||y.W!==m||y.Hh!==a||y.sc!==l.dpr)return null;const Z=t.cullIdxBuf||t.cullDummyIdxBuf;if(y.instBuf!==t.instBuf||y.uboBuf!==t.uboBuf||y.atlasView!==t.atlasView||y.cullIdxBuf!==Z||y.indirectBuf!==t.indirectBuf)return null;const z=yl();if(y.stripsOn!==l.stripsOn||y.minFlat!==z||y.fastRectOn!==l.fastRectOn||y.glassLightAngle!==l.glassLightAngle)return null;const H=!!(l.fastRectOn&&t.fastPipes.has("rect:"+L)),O=t.fastPipes.has("glyph:"+L),M=t.fastPipes.has("flat:"+L),S=Rt(-1,L,"premul",!1,!1);if(y.fastRectReady!==H||y.fastGlyphReady!==O||y.flatReady!==M||y.allowMulti!==S||y.cullCsReady!==t.cullCsReady||y.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||y.cullUboBuf!==t.cullUboBuf||y.wgCountsBuf!==t.wgCountsBuf||y.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const h=!g.firstValidated||g.validatedW!==m||g.validatedH!==a;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||Bl.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||h||!t.instShadowValid||t.instShadowWin!==g||t.instShadowN!==r||!l.lastKept||l.lastN!==r||l.f32.length<w||!t.instShadowU32||t.instShadowU32.length<w||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||y.optBg!==Pa(g,null))return null;if(y.usedTids.length>0)for(let _=0;_<y.usedTids.length;_++){const A=y.usedTids[_],j=hi(A.tid),ve=Sl(j,A.tid<=ai&&j&&j.mips?j.mips:1,null),Q=ve?ve.view:null,W=ve?ve.mips:0;if(Q!==A.view||W!==A.mips)return null}let x,Y;if(f){const _=new Int32Array(e.buffer,e.byteOffset,c);x=yr(_,t.instShadowI32,c),Y=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,c),0);const _=new Int32Array(l.f32.buffer,l.f32.byteOffset,c);x=yr(_,t.instShadowI32,c),Y=l.f32}const k=!Object.is(i,l.lastR)||!Object.is(s,l.lastG)||!Object.is(o,l.lastB)||!Object.is(l.cssW,y.cssW)||!Object.is(l.cssH,y.cssH),$=x.first<c,C=$?x.first/D|0:0,q=$?x.last/D|0:-1,ne=$?q-C+1:0;let N=!0,ee=y.clearR,T=y.clearG,R=y.clearB;if(i!==y.r||s!==y.g||o!==y.b||$&&C<=y.firstClearSkipped){const _=gr(Y,r,m,a,l.dpr,i,s,o,1);_.start!==y.firstClearSkipped||_.usedOpaqueFillClear!==y.usedOpaqueFillClear||_.usedOpaqueFillClear&&(_.clearR!==y.clearR||_.clearG!==y.clearG||_.clearB!==y.clearB)?N=!1:(ee=_.clearR,T=_.clearG,R=_.clearB)}if(N&&ne>Math.min(As,r)&&(N=!1),N&&$){const _=t.instShadowF32;if(l.stripsOn&&C>y.firstClearSkipped){const j=C-1,ve=j*D;!(_[ve+20]|0)&&Math.round(_[ve+5])===2&&wl(_,j,r,l.dpr,m,a,z,y.flatReady)!==wl(Y,j,r,l.dpr,m,a,z,M)&&(N=!1)}const A=C<y.firstClearSkipped?y.firstClearSkipped:C;for(let j=A;N&&j<=q;j++)if(!Gn(_,Y,j,r,l.dpr,m,a,y,z,M)){N=!1;break}}if(!N)return{status:null,copiedF32:v,diff:x,sentinelDirty:k};try{const A=g.ctx.getCurrentTexture().createView(),j=p.createCommandEncoder();if(y.cullJobs.length>0){const W=Ma(),I=j.beginComputePass();I.setPipeline(t.cullCsPipes.count);for(let ae=0;ae<y.cullJobs.length;ae++){const le=y.cullJobs[ae];I.setBindGroup(0,W,[le.uboSlot*t.cullUboStride]),I.dispatchWorkgroups(le.wgCount,1,1)}I.setPipeline(t.cullCsPipes.scan);for(let ae=0;ae<y.cullJobs.length;ae++){const le=y.cullJobs[ae];I.setBindGroup(0,W,[le.uboSlot*t.cullUboStride]),I.dispatchWorkgroups(1,1,1)}I.setPipeline(t.cullCsPipes.scatter);for(let ae=0;ae<y.cullJobs.length;ae++){const le=y.cullJobs[ae];I.setBindGroup(0,W,[le.uboSlot*t.cullUboStride]),I.dispatchWorkgroups(le.wgCount,1,1)}I.end()}const ve=j.beginRenderPass({colorAttachments:[{view:A,loadOp:"clear",storeOp:"store",clearValue:{r:ee,g:T,b:R,a:1}}]});ve.setViewport(0,0,m,a,0,1),ve.setScissorRect(0,0,m,a),ve.executeBundles([y.bundle]),ve.end();const Q=j.finish();if(t.instShadowF32Gen=-1,$){const W=x.first,I=x.last,ae=I+1-W;f&&l.f32.set(e.subarray(W,I+1),W);const le=new Uint32Array(Y.buffer,Y.byteOffset,c);ae*10<w*6?(t.instShadowU32.set(le.subarray(W,I+1),W),pe.writeBuffer(t.instBuf,W*4,le,W,ae)):(t.instShadowU32.set(le,0),pe.writeBuffer(t.instBuf,0,le,0,c))}if(k){l.f32.fill(0,c,c+D),l.f32[c]=-16,l.f32[c+1]=-16,l.f32[c+2]=l.cssW+32,l.f32[c+3]=l.cssH+32,l.f32[c+8]=i,l.f32[c+9]=s,l.f32[c+10]=o,l.f32[c+11]=1,l.f32[c+16]=-1e9,l.f32[c+17]=-1e9,l.f32[c+18]=1e9,l.f32[c+19]=1e9;const W=new Uint32Array(l.f32.buffer,l.f32.byteOffset+c*4,D);t.instShadowU32.set(W,c),pe.writeBuffer(t.instBuf,c*4,W,0,D),y.r=i,y.g=s,y.b=o,y.clearR=ee,y.clearG=T,y.clearB=R,y.cssW=l.cssW,y.cssH=l.cssH}y.uboCount>0&&y.uboSnapshot&&qa(y.uboSnapshot,y.uboCount*t.uboFloats,g),y.cullCount>0&&y.cullUboSnapshot&&t.cullUboBuf&&Ea(y.cullUboSnapshot,y.cullCount*t.cullUboFloats,g),pe.submit([Q])}catch(_){return Vi(t),Ki(t),Hi(t),g.solidBundle=null,be.log("invar webgpu present error: "+_),{status:Tl("wgpu-present-error",e,r,i,s,o)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=r,l.lastR=i,l.lastG=s,l.lastB=o,l.lastKept=!0,l.adMode=1,l.adCurDt=Fl(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=m,l.curH=a,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,Ir(!0,l.adFrameSerial),g.swapOk=!0,g.swapW=m,g.swapH=a,g.swapDpr=l.dpr,g.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),g.validatedW=m,g.validatedH=a,g.firstValidated=!0,l.firstFrameSubmitted&&Pr(),ql(),{status:"presented"}}function Wa(e,r){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===r&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===r&&l.wgpuWin.swapDpr===l.dpr}function Ia(e){return e&&!l.adSettling&&!l.videoPending()&&ea<0&&!l.rendering&&l.refFrameName===null}function oo(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing)return!1;const e=l.canvas.width|0,r=l.canvas.height|0,i=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=i&&r<=i&&Ia(Wa(e,r))}function Or(e,r,i,s,o,u,m=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";br();const a=l.canvas.width|0,d=l.canvas.height|0;if(!(a>0&&d>0))return"deferred";const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(a>f||d>f)return Tl("wgpu-canvas-oversized:"+a+"x"+d,r,i,s,o,u);const v=Wa(a,d);let c=null;if(e){if(!l.lastKept)return"deferred";i=l.lastN,s=l.lastR,o=l.lastG,u=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,Ia(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,Fl(),os(),"quiet";const w=no(r,i,s,o,u,m,a,d);if(w&&w.status!==null)return w.status;const g=i*D;if(t.instShadowF32Gen=-1,w)!w.copiedF32&&w.diff.first<g&&((w.diff.last+1-w.diff.first)*10<g*6?l.f32.set(r.subarray(w.diff.first,w.diff.last+1),w.diff.first):l.f32.set(r.subarray(0,g),0)),c={first:w.diff.first,last:w.diff.last,sentinelDirty:w.sentinelDirty};else if(l.f32.length<g+D&&(l.f32=new Float32Array(g*2+D)),typeof r.subarray=="function")l.f32.set(r.subarray(0,g),0);else for(let y=0;y<g;y++)l.f32[y]=r[y];l.f32Gen++,l.f32.fill(0,g,g+D),l.f32[g]=-16,l.f32[g+1]=-16,l.f32[g+2]=l.cssW+32,l.f32[g+3]=l.cssH+32,l.f32[g+8]=s,l.f32[g+9]=o,l.f32[g+10]=u,l.f32[g+11]=1,l.f32[g+16]=-1e9,l.f32[g+17]=-1e9,l.f32[g+18]=1e9,l.f32[g+19]=1e9,l.lastN=i,l.lastR=s,l.lastG=o,l.lastB=u,l.lastKept=!0}return Cs(i,()=>co(e,r,i,s,o,u,m,a,d,v,c))}function co(e,r,i,s,o,u,m,a,d,f,v=null){br();const c=so(l.f32,i,L);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(c.unsupKind>=0)return Tl("wgpu-unsupported-kind:"+c.unsupKind,r,i,s,o,u);if(!c.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=Fl(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,Bl.size!==0&&(v=null),c.hasVeil&&(la(i,l.adFrameSerial),v=null);let w=l.shiftHas;l.shiftHas=!1;const g=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===a&&l.wgpuWin.cv.h===d&&l.wgpuWin.cvDpr===l.dpr),y=!l.dirtyTold||l.dirtyWhole||l.missing,Z=y||!g;Z&&(w=!1),w&&(!g||Zr())&&(w=!1,l.dirtyWhole=!0);const z=!Z&&!l.dirtyWhole&&l.adSettling,H=l.dirty.length,O=z?[]:null;if(z){for(let T=0;T<jt;T++){const R=l.adSlots[T];R.active&&R.settleLeft>0&&l.dirty.push([R.cx-R.hx-4,R.cy-R.hy-4,R.hx*2+8,R.hy*2+8])}for(const T of l.veil.slots)T.who!==0&&T.settleLeft>0&&l.dirty.push([T.cx-T.hx-2,T.cy-T.hy-2,T.hx*2+4,T.hy*2+4])}const M=Z||l.dirtyWhole,h=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==a||l.wgpuWin.validatedH!==d)&&typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function";let x=!1;const Y=t.gen,k=l.wgpuWin,$=l.winActive,C=!m&&M&&y&&!w&&!l.rendering&&l.refFrameName===null&&!c.hasGlass;let q=null,ne=M;const N=c.hasGlass||c.hasVeil?{adCur:k.adCur||0,veilCur:k.veilCur||0,adSlots:l.adSlots.map(T=>({...T})),veilSlots:l.veil.slots.map(T=>({...T}))}:null,ee=()=>{if(N){k.adTex&&(k.adCur=N.adCur),k.veilTex&&(k.veilCur=N.veilCur);for(let T=0;T<l.adSlots.length;T++)Object.assign(l.adSlots[T],N.adSlots[T]);for(let T=0;T<l.veil.slots.length;T++)Object.assign(l.veil.slots[T],N.veilSlots[T])}};try{h&&(p.pushErrorScope("validation"),p.pushErrorScope("out-of-memory"),p.pushErrorScope("internal"),x=!0);let T=null,R=null;if(C)T=k.ctx.getCurrentTexture(),R=T.createView();else if(!Wn(k,a,d,w))throw new Error("canvas texture allocation failed");l.curW=a,l.curH=d,l.curScale=l.dpr,l.donorPlanReady=!1,c.hasGlass?Ol(i,a/l.dpr,d/l.dpr,l.dpr):l.donorPlanReady=!0,Ii.clear(),Wi.clear(),Mi.clear();const _=C?null:gs(!M&&k.cvOk,O,H);_&&_.length>0&&c.hasGlass&&rs(_,i,i>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,s,o,u,1,1],Mi,O,(E,ue,X)=>Ga(k,E,ue,X)),C&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let A=_?_.map(([E,ue,X,U])=>[E,d-(ue+U),X,U]):null,j=Math.max(1,A?A.length:1);const ve=E=>{const ue=i+1+c.blurPops*E,X=(c.runCount+c.bandable*2+c.blurPops+(c.hasGlass?c.adaptiveNonGlass*2+c.glassCaptures*4:0)+16)*E,U=(c.glassCaptures*14+c.blurPops*8+c.lensCount*6+16)*E,se=((jt*2+Pi)*Math.max(1,c.glassCaptures)+16)*E,me=(c.glassCaptures+c.blurPops+8)*E,bt=t.blurCsReady?(c.glassCaptures*8+c.blurPops*6+c.lensCount*4+8)*E:0;return ka(ue)&&xr(X)&&Rr(U)&&Ar(se)&&Ll(me)>0&&(bt===0||zr(bt)>0)};if(!ve(j)&&(j>1&&(A=null,j=1,w=!1,Ii.clear(),Wi.clear(),Mi.clear()),!ve(j)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&Ni()&&!A&&!c.hasGlass&&!c.hasBlurLayer&&!c.hasLens&&!c.hasVeil&&i>=Zi&&Dr(i,Math.ceil(i/Nl)+16,Math.max(16,Math.ceil(i/Zi)+16)),l.drewMissing=!1,l.glassDrawn=!1;let Q=null,W=null,I=!1,ae=null,le=null;for(let E=0;E<2;E++){Q=p.createCommandEncoder(),ae=[],le=[];let ue=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(q=t.pendingMipmaps.splice(0),pl(t,Q,q,ae,le),le.length>0)){ue=new Set;for(let bt=0;bt<le.length;bt++)ue.add(le[bt].tex)}W={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},I=!1,!C&&w&&k.cvOk&&A&&k.cv2&&In(Q,W,k.cv.view,k.cv2.view,a,d,A)&&(I=!0);const X=C?T:I?k.cv2.tex:k.cv.tex,U=C?R:I?k.cv2.view:k.cv.view,se=!A||w&&!I?null:A;ne=!se,se||(Ii.clear(),Wi.clear(),Mi.clear());const me=Oa(Q,W,k,X,U,L,a,d,l.dpr,l.f32,i,s,o,u,se,1,!1,c.hasGlass,ue,c.hasBlurLayer,c.hasLens,w,c.hasVeil,c.runs,c.runsMeta,!0);if(me!==1&&(Qi(),k.blPyCache=null),me===0)return ee(),q&&(t.pendingMipmaps.unshift(...q),q=null,dl(t)),vi(W,!1),x&&(x=!1,Promise.all([p.popErrorScope(),p.popErrorScope(),p.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,k.cvOk=!1,k.swapOk=!1,"deferred";if(me===-1)throw ee(),vi(W,!1),new Error("UBO buffer limit exceeded");if(!C&&(T||(T=k.ctx.getCurrentTexture()),Pl(Q,W,(I?k.cv2:k.cv).view,T.createView(),L,a,d,0,0)<0))throw ee(),vi(W,!1),new Error("UBO buffer limit exceeded");if(W.grew){if(Qi(),k.blPyCache=null,Ii.clear(),Wi.clear(),Mi.clear(),ee(),l.drewMissing=!1,l.glassDrawn=!1,A&&(A=null,w=!1,t.cullCsReady&&Ni()&&!c.hasGlass&&!c.hasBlurLayer&&!c.hasLens&&!c.hasVeil&&i>=Zi&&Dr(i,Math.ceil(i/Nl)+16,Math.max(16,Math.ceil(i/Zi)+16))),q&&(t.pendingMipmaps.unshift(...q),q=null),vi(W,!1),E===1)throw new Error("UBO buffer limit exceeded");continue}break}if(I){const E=k.cv;k.cv=k.cv2,k.cv2=E}const te=(i+1)*D,xe=Ni();if(!xe||W.compInsts.length>0){pe.writeBuffer(t.instBuf,0,l.f32.subarray(0,te));for(let E=0;E<W.compInsts.length;E++)pe.writeBuffer(t.instBuf,(i+1+E)*D*4,W.compInsts[E]);Vi(t)}else{const E=new Uint32Array(l.f32.buffer,l.f32.byteOffset,te);if(t.instShadowValid&&t.instShadowWin===k&&t.instShadowN===i&&t.instShadowU32&&t.instShadowU32.length>=te&&t.instShadowI32){const ue=t.instShadowU32;let X,U;if(v){const se=i*D;X=v.first,U=v.last;for(let me=se;me<te;me++)E[me]!==ue[me]&&(U<0&&(X=me),U=me);X>=se&&U<0&&(X=te)}else{const se=new Int32Array(l.f32.buffer,l.f32.byteOffset,te),me=yr(se,t.instShadowI32,te);X=me.first,U=me.last}if(X<te){const se=U+1-X;se*10<te*6?(ue.set(E.subarray(X,U+1),X),pe.writeBuffer(t.instBuf,X*4,E,X,se)):(ue.set(E,0),pe.writeBuffer(t.instBuf,0,E,0,te))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<te){let ue=t.instShadowU32?t.instShadowU32.length:4096*D;for(;ue<te;)ue*=2;t.instShadowU32=new Uint32Array(ue),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(E,0),t.instShadowN=i,t.instShadowWin=k,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,pe.writeBuffer(t.instBuf,0,E,0,te)}}if(W.uboCursor>0){const E=W.uboCursor*t.uboFloats;if(!xe)pe.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,E)),Ki(t);else{const ue=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,E);qa(ue,E,k)}}if(W.postCursor>0&&pe.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,W.postCursor*t.postUboFloats)),W.adCursor>0&&pe.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,W.adCursor*t.adUboFloats)),W.blitCursor>0&&pe.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,W.blitCursor*t.blitUboFloats)),W.blurCsCursor>0&&t.blurCsUboBuf&&pe.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,W.blurCsCursor*t.blurCsUboFloats)),W.cullCursor>0&&t.cullUboBuf){const E=W.cullCursor*t.cullUboFloats,ue=t.cullUboU32.subarray(0,E);xe?Ea(ue,E,k):(pe.writeBuffer(t.cullUboBuf,0,ue),Hi(t))}pe.submit([Q.finish()]),q=null,le&&le.length>0&&fl(t,le),ae&&ae.length>0&&ni(t,ae),vi(W,!0)}catch(T){return ee(),Vi(t),Ki(t),Hi(t),k&&(k.solidBundle=null,k.blPyCache=null),q&&(ni(t,q),q=null),x&&(x=!1,Promise.all([p.popErrorScope(),p.popErrorScope(),p.popErrorScope()]).catch(()=>{})),be.log("invar webgpu present error: "+T),Tl("wgpu-present-error",r||l.f32,i,s,o,u)}finally{Ii.clear(),Wi.clear(),Mi.clear()}if(z&&!ne){for(let T=0;T<jt;T++){const R=l.adSlots[T];R.active&&R.settleLeft>0&&R.seenSerial!==l.adFrameSerial&&(R.active=!1,R.settleLeft=0,R.lastBd=null,R.lastKey=null)}for(const T of l.veil.slots)T.who!==0&&T.settleLeft>0&&T.updated!==l.adFrameSerial&&(T.who=0,T.settleLeft=0)}if(Ir(ne,l.adFrameSerial),l.missing=l.drewMissing,C?(k.swapOk=!l.missing,k.swapW=a,k.swapH=d,k.swapDpr=l.dpr,k.cvOk=!1):(k.cvOk=!l.missing,k.cvDpr=l.dpr,k.swapOk=!1),$===0&&(l.firstFrameSubmitted=!0),x){x=!1;const T=l.refFrameName;T!==null&&(l.refFrameName=null);const R=Promise.all([p.popErrorScope(),p.popErrorScope(),p.popErrorScope()]),_=T!==null?Xl(k.cv.tex,a,d,L==="bgra8unorm",!1,k.cv.view,L):null;let A=!1;const j=()=>k.destroyed||$!==0&&(!Jt[$]||Jt[$].closed||Jt[$].closing||Jt[$].wgpuWin!==k),ve=I=>{_&&_.catch(()=>{}),!(j()||l.stopped||t.lost||l.deviceGen!==Y||l.activeBackendKind!=="webgpu")&&(T!==null&&l.refFrameName===null&&(l.refFrameName=T),si(0,()=>bi(I,!0)))};k.frameScopeTimers||(k.frameScopeTimers=new Set),k.deviceFrameScopeTimers=t.frameScopeTimers;let Q=setTimeout(()=>{if(t.frameScopeTimers.delete(Q),k.frameScopeTimers&&k.frameScopeTimers.delete(Q),Q=0,!A){if(A=!0,j()){_&&_.catch(()=>{});return}be.log("invar webgpu frame scope timed out"),ve("wgpu-frame-scope-timeout")}},Cr());t.frameScopeTimers.add(Q),k.frameScopeTimers.add(Q);const W=()=>{if(Q){const I=Q;Q=0;const ae=t.frameScopeTimers.delete(I),le=k.frameScopeTimers?k.frameScopeTimers.delete(I):!1;(ae||le)&&clearTimeout(I)}};return R.then(I=>{if(A){_&&_.catch(()=>{});return}if(A=!0,W(),j()||l.stopped||t.lost||l.deviceGen!==Y||l.activeBackendKind!=="webgpu"){_&&_.catch(()=>{});return}const ae=I.find(Boolean);if(ae){be.log("invar webgpu frame scope error: "+(ae.message||ae)),ve("wgpu-canvas-error");return}k.validatedW=a,k.validatedH=d,k.firstValidated=!0,l.firstFrameSubmitted&&Pr(),si($,()=>{j()||l.stopped||t.lost||l.deviceGen!==Y||l.activeBackendKind!=="webgpu"||(ql(),_&&_.then(le=>{!le||l.deviceGen!==Y||l.stopped||j()||Ls(T,le)}).catch(()=>{}),$===0&&ea>=0&&be.requestFrame())})},I=>{if(A){_&&_.catch(()=>{});return}if(A=!0,W(),j()){_&&_.catch(()=>{});return}be.log("invar webgpu frame scope rejected: "+I),ve("wgpu-scope-rejected")}),"pending-scope"}return k.validatedW=a,k.validatedH=d,k.firstValidated=!0,l.firstFrameSubmitted&&Pr(),ql(),"presented"}function uo(e,r,i,s,o){return Or(!1,e,r,i,s,o)}function fo(){return Or(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function po(e,r,i,s,o,u){if(t.lost||e<=0||r<=0||i<=0||!(s>0)||u<0)return 0;br();const m=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>m||i>m)return 0;const a=qt+e;let d=0,f=0,v=0,c=0;for(let X=0;X<u;X++){const U=X*D,se=Math.round(o[U+5]);if(se!==12&&!Hl.has(se))return 0;const me=o[U+20]|0;if(me===a)return 0;me<0&&me!==c?(f++,c=me):me>=0&&Il(se)&&(c=0),se===15&&d++,se===8&&v++}if(!ka(u+1+d))return 0;const w=u*2+d+16,g=f*14+d*8+v*6+16,y=(jt*2+Pi)*Math.max(1,f)+16,Z=f+d+8,z=t.blurCsReady?f*8+d*6+v*4+8:0;if(!xr(w)||!Rr(g)||!Ar(y)||Ll(Z)===0||z>0&&zr(z)===0)return 0;const H=Ri.get(e);let O=H,M=null;if(!O||O.w!==r||O.h!==i||!O.wgpuTex||O.isF16||O.mipmaps)try{M=p.createTexture({size:[r,i,1],format:"rgba8unorm",usage:vt|dt|Dt|kt});const X=M.createView();O={tex:null,fb:null,wgpuTex:M,wgpuView:X,wgpuRenderView:X,w:r,h:i,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(M)try{M.destroy()}catch{}return 0}const S=u*D,h=new Float32Array(S+D);if(S>0)if(typeof o.subarray=="function")h.set(o.subarray(0,S),0);else for(let X=0;X<S;X++)h[X]=o[X];const x=l.wgpuWin||{cv:null,cv2:null},Y=l.f32,k=l.f32Gen,$=l.curW,C=l.curH,q=l.curScale,ne=l.cutOn,N=Je.slice(),ee=l.adMode,T=l.donorPlanReady,R=Float32Array.from(Ye),_=Float32Array.from(Ee),A=Float32Array.from(Xt),j=l.gn,ve=l.gthrough,Q=l.adCurMask,W=l.gadN,I=e>=Ya&&e<=Ha&&r===l.canvas.width&&i===l.canvas.height&&s===l.dpr;let ae=0,le=null,te=null,xe=null,E=null,ue=null;try{l.f32=h,l.f32Gen++,l.curW=r,l.curH=i,l.curScale=s,l.cutOn=!1,l.adMode=I?0:-1,I&&la(u,l.adFrameSerial),l.donorPlanReady=!1,Ol(u,r/s,i/s,s);for(let X=0;X<2;X++){le=p.createCommandEncoder(),E=[],ue=[];let U=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(xe=t.pendingMipmaps.splice(0),pl(t,le,xe,E,ue),ue.length>0)){U=new Set;for(let se=0;se<ue.length;se++)U.add(ue[se].tex)}if(te={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},ae=Oa(le,te,x,O.wgpuTex,O.wgpuRenderView||O.wgpuView,"rgba8unorm",r,i,s,h,u,0,0,0,null,0,!0,!0,U,!1,!1,!1,!1,null,null,!1),ae===1&&te.grew){if(Qi(),x.blPyCache=null,xe&&(t.pendingMipmaps.unshift(...xe),xe=null),vi(te,!1),X===1){ae=-1;break}continue}break}}catch(X){be.log("invar webgpu layerRender encode error: "+X),ae=-1}finally{l.f32=Y,l.f32Gen=k,l.curW=$,l.curH=C,l.curScale=q,l.cutOn=ne;for(let X=0;X<4;X++)Je[X]=N[X];l.adMode=ee,l.donorPlanReady=T,Ye.set(R),Ee.set(_),Xt.set(A),l.gn=j,l.gthrough=ve,l.adCurMask=Q,l.gadN=W}if(ae!==1){if(xe&&(ni(t,xe),xe=null),Qi(),x.blPyCache=null,vi(te,!1),M)try{M.destroy()}catch{}return 0}try{Vi(t),Ki(t),Hi(t),pe.writeBuffer(t.instBuf,0,h.subarray(0,(u+1)*D));for(let X=0;X<te.compInsts.length;X++)pe.writeBuffer(t.instBuf,(u+1+X)*D*4,te.compInsts[X]);te.uboCursor>0&&pe.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,te.uboCursor*t.uboFloats)),te.postCursor>0&&pe.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,te.postCursor*t.postUboFloats)),te.adCursor>0&&pe.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,te.adCursor*t.adUboFloats)),te.blitCursor>0&&pe.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,te.blitCursor*t.blitUboFloats)),te.blurCsCursor>0&&t.blurCsUboBuf&&pe.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,te.blurCsCursor*t.blurCsUboFloats)),te.cullCursor>0&&t.cullUboBuf&&pe.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,te.cullCursor*t.cullUboFloats)),pe.submit([le.finish()])}catch(X){if(xe&&(ni(t,xe),xe=null),Qi(),x.blPyCache=null,vi(te,!1),M)try{M.destroy()}catch{}return be.log("invar webgpu layerRender submit error: "+X),0}if(xe=null,ue&&ue.length>0&&fl(t,ue),E&&E.length>0&&ni(t,E),vi(te,!0),M){if(H&&H.wgpuTex){t.cancelPendingMipmap(H.wgpuTex);try{H.wgpuTex.destroy()}catch{}}Ri.set(e,O)}return ta(qt+e),ia(qt+e),Bi(!0),1}function mo(e,r,i,s,o,u,m,a,d,f){if(t.lost||e<=0||r<=0||i<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>v||i>v||u<0||a<0||f<0||u>0&&(!o||o.length<u*4)||a>0&&(!m||m.length<a)||f>0&&(!d||d.length<f*24))return 0;const c=qt+e;for(let M=0;M<f;M++){const S=M*24,h=zi(d[S]),x=zi(d[S+1]),Y=zi(d[S+2]),k=zi(d[S+3]),$=zi(d[S+4]),C=zi(d[S+5]),q=zi(d[S+6]);if(h===null||x===null||Y===null||k===null||$===null||C===null||q===null||k===c||$===c||C<0||C>6||q<0||q>2||x<3||h<0||x>a-h||Y<0||Y>=u)return 0;const ne=u-Y;for(let N=0;N<x;N++){const ee=m[h+N];if(ee<0||ee>=ne)return 0}}let w=Ri.get(e),g=w;if(g&&g.isF16||f>0&&!$n(f))return 0;let y=!1;if(!g||g.w!==r||g.h!==i||!g.wgpuTex){y=!0;let M=null;try{M=p.createTexture({size:[r,i,1],format:"rgba8unorm",usage:vt|dt|Dt|kt})}catch{if(M)try{M.destroy()}catch{}return 0}if(w&&w.wgpuTex){t.cancelPendingMipmap(w.wgpuTex);try{w.wgpuTex.destroy()}catch{}}const S=M.createView();g={tex:null,fb:null,wgpuTex:M,wgpuView:S,wgpuRenderView:S,w:r,h:i,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ri.set(e,g)}const Z=p.createCommandEncoder();let z=null;const H=[],O=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(z=t.pendingMipmaps.splice(0),pl(t,Z,z,H,O));try{const M=Z.beginRenderPass({colorAttachments:[{view:g.wgpuRenderView||g.wgpuView,loadOp:s||y?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(M.setViewport(0,0,r,i,0,1),M.setScissorRect(0,0,r,i),f>0&&u>0&&a>0&&o&&m){const S=Math.max(16,Math.ceil(u*16/4)*4);if(!t.meshVbo||t.meshVboBytes<S){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(S,4096),t.meshVbo=p.createBuffer({size:t.meshVboBytes,usage:32|tt})}const h=Math.max(4,Math.ceil(a*4/4)*4);if(!t.meshIbo||t.meshIboBytes<h){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(h,4096),t.meshIbo=p.createBuffer({size:t.meshIboBytes,usage:16|tt})}const x=o instanceof Float32Array?o.subarray(0,u*4):Float32Array.from(o.slice(0,u*4)),Y=m instanceof Uint32Array?m.subarray(0,a):Uint32Array.from(m.slice(0,a));pe.writeBuffer(t.meshVbo,0,x),pe.writeBuffer(t.meshIbo,0,Y),M.setVertexBuffer(0,t.meshVbo),M.setIndexBuffer(t.meshIbo,"uint32");let k=-1;for(let $=0;$<f;$++){const C=$*24,q=d[C]|0,ne=d[C+1]|0,N=d[C+2]|0,ee=d[C+3]|0,T=d[C+4]|0,R=d[C+5]|0,_=$*t.meshUboFloats,A=t.meshUboCpu;A[_+0]=d[C+8],A[_+1]=d[C+9],A[_+2]=d[C+10],A[_+3]=d[C+11],A[_+4]=d[C+12],A[_+5]=d[C+13],A[_+6]=d[C+14],A[_+7]=d[C+15],A[_+8]=d[C+16],A[_+9]=d[C+17],A[_+10]=d[C+18],A[_+11]=d[C+19],A[_+12]=d[C+20],A[_+13]=d[C+21],A[_+14]=d[C+22],A[_+15]=d[C+7],A[_+16]=d[C+6],A[_+17]=ee>0?1:0,A[_+18]=0,A[_+19]=0,A[_+20]=0,A[_+21]=0,A[_+22]=0,A[_+23]=0,R!==k&&(M.setPipeline(Jn(R)),k=R);const j=ee>0?hi(ee):null,ve=T>0?hi(T):null,Q=p.createBindGroup({layout:sr,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:j&&j.wgpuView?j.wgpuView:t.standView},{binding:2,resource:ve&&ve.wgpuView?ve.wgpuView:t.standView},{binding:3,resource:fi}]});M.setBindGroup(0,Q,[$*t.meshUboStride]),M.drawIndexed(ne,1,q,N,0)}pe.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,f*t.meshUboFloats))}M.end(),pe.submit([Z.finish()]),z=null,O.length>0&&fl(t,O),H.length>0&&ni(t,H)}catch(M){return z&&(ni(t,z),z=null),be.log("invar webgpu meshDrawBatch error: "+M),0}return g.mipmaps&&g.mips>1&&$l(g.wgpuTex,r,i,g.mips,"rgba8unorm"),ta(qt+e),ia(qt+e),Bi(!0),1}function vo(){try{const e=b&&b.info;if(e){const r=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(r.length)return"WebGPU ("+r.join(" / ")+")"}}catch{}return"WebGPU"}const Ba={kind:"webgpu",state:t,info:vo,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,r=l.winActive;if(!e)return null;const i=l.canvas.width|0,s=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&e.cv.w===i&&e.cv.h===s&&e.cvDpr===l.dpr)&&l.lastKept&&Or(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.w!==i||e.cv.h!==s||e.cvDpr!==l.dpr)return null;const u=await Xl(e.cv.tex,e.cv.w,e.cv.h,L==="bgra8unorm",!1,e.cv.view,L);return!u||r!==0&&(!Jt[r]||Jt[r].closed||Jt[r].wgpuWin!==e)||r===0&&(Jt[0]?Jt[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:u},drive:e=>e===11?l.contextAnew:!1,present:uo,canPresentQuiet:oo,presentFromCache:fo,renderDirty:Ss,renderScrollShift:ks,glassLightAngle:ws,isLost:()=>t.lost,warmCorePipelines:En,layerRender:po,meshDrawBatch:mo};return t.backend=Ba,Ba}function an(n,b,p,B,L,V){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(n,b,p,B,L,V):0}async function sn(n){const b=n|0,p=Ri.get(b);if(!p||!p.wgpuTex||!(p.w>0&&p.h>0))return null;const B=p.layerGen,L=await Xl(p.wgpuTex,p.w,p.h,!1,!!p.isF16);if(!L)return null;const V=Ri.get(b);return!V||V!==p||V.layerGen!==B?null:L}function nn(n){if(!ps())return!1;const b=l.wgpuState.device,p=l.deviceGen,B=typeof b.pushErrorScope=="function"&&typeof b.popErrorScope=="function";let L=!1;try{const V=n.canvas.getContext("webgpu");if(!V)return!1;if(B&&(b.pushErrorScope("validation"),b.pushErrorScope("out-of-memory"),b.pushErrorScope("internal"),L=!0),V.configure({device:b,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:vt}),l.wgpuWin={ctx:V,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},n.wgpuWin=l.wgpuWin,L){L=!1;const ye=de=>{if(!(l.stopped||l.deviceGen!==p||n.closed||n.closing)){be.log(de),_s(n,!0);try{n.win.close()}catch{}}};Promise.all([b.popErrorScope(),b.popErrorScope(),b.popErrorScope()]).then(de=>{const $e=de.find(Boolean);$e&&ye("invar webgpu popup configure scope error: "+($e.message||$e))},de=>{ye("invar webgpu popup configure scope rejected: "+de)})}return!0}catch{return L&&Promise.all([b.popErrorScope(),b.popErrorScope(),b.popErrorScope()]).catch(()=>{}),!1}}async function on(n){try{const b=n.createShaderModule({label:"invar-basic",code:Ks});if(b&&typeof b.getCompilationInfo=="function"){const p=await b.getCompilationInfo();if(p&&Array.isArray(p.messages)&&p.messages.some(B=>B&&B.type==="error")){const B=p.messages.filter(L=>L&&L.type==="error").map(L=>`${L.lineNum}:${L.linePos} ${L.message}`).join("; ");return be.log("invar webgpu invar-basic compile error: "+B),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:b}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:on,createWebGPUBackend:rn,destroyWgpuWin:jl,destroyWgpuDevice:$s,wgpuUploadRgbaTexture:Xs,wgpuUploadBitmapTexture:Js,wgpuUploadStream:Qs,wgpuPutGlyph:Zs,wgpuAtlasPut:en,wgpuAtlasResizePages:tn,wgpuLayerRender:an,wgpuLayerReadRgbaAsync:sn,wgpuSetupPopupWindow:nn}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(3,Er):globalThis.__invarPendingWebGPU={abi:3,factory:Er})})();
