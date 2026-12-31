var e={label:`tesseract-fiber`,vertex:`struct PeriluneUniforms {
    pv_points4_: array<vec4<f32>, 16>,
    pv_eye: vec3<f32>,
    pv_time: f32,
    pv_gentle: f32,
    pv_frame: vec2<f32>,
    pv_lens: vec2<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) tint: vec3<f32>,
    @location(1) fiber: vec4<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> points4_: array<vec3<f32>, 16>;
var<private> eye: vec3<f32>;
var<private> time: f32;
var<private> gentle: f32;
var<private> frame: vec2<f32>;
var<private> lens: vec2<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint: vec3<f32>;
var<private> fiber: vec4<f32>;
var<private> strand_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var a: f32;
    var j: f32;
    var s: f32;
    var seed: f32;
    var t: f32;
    var u: f32;
    var p: vec3<f32>;
    var local: f32;
    var octant: vec3<f32>;
    var clock: f32;
    var tip: vec3<f32>;
    var k: f32;
    var outward: vec3<f32>;
    var slide: vec3<f32>;
    var lift: vec3<f32>;
    var A: vec3<f32>;
    var D: vec3<f32>;
    var local_1: f32;
    var arc: f32;
    var B: vec3<f32>;
    var C: vec3<f32>;
    var phase: f32;
    var phi: f32;
    var bend: vec3<f32>;
    var tube: f32;
    var center: vec3<f32>;
    var fiberAxis: vec3<f32>;
    var right: vec3<f32>;
    var z: f32;
    var px: f32;
    var r: f32;
    var full: f32;
    var alpha: f32;
    var pos: vec3<f32>;
    var phase2_: f32;
    var pulse: f32;
    var fade: f32;
    var power: f32;

    let _e29 = strand_1;
    a = _e29.x;
    let _e32 = strand_1;
    j = _e32.y;
    let _e35 = strand_1;
    s = _e35.z;
    let _e38 = a;
    let _e41 = s;
    seed = ((_e38 * 13.612f) + _e41);
    let _e44 = position_1;
    t = ((_e44.x * 0.5f) + 0.5f);
    let _e52 = t;
    u = (1f - _e52);
    let _e55 = a;
    let _e58 = points4_[i32(_e55)];
    p = _e58;
    let _e60 = a;
    if ((_e60 - (floor((_e60 / 2f)) * 2f)) < 0.5f) {
        local = -1f;
    } else {
        local = 1f;
    }
    let _e72 = local;
    let _e73 = p;
    let _e76 = p;
    octant = vec3<f32>(_e72, sign(_e73.y), sign(_e76.z));
    let _e81 = time;
    let _e83 = gentle;
    clock = (_e81 * (1f - (_e83 * 0.86f)));
    let _e90 = p;
    let _e94 = octant;
    let _e99 = octant;
    let _e103 = octant;
    tip = vec3<f32>(((3.9f * _e90.x) + (2.35f * _e94.x)), (9.15f * _e99.y), (9.15f * _e103.z));
    let _e109 = tip;
    let _e111 = j;
    tip.x = (_e109.x + (_e111 * 1.41f));
    let _e115 = a;
    k = (_e115 - (floor((_e115 / 4f)) * 4f));
    let _e122 = p;
    outward = normalize(_e122);
    let _e125 = p;
    let _e127 = p;
    slide = normalize(vec3<f32>(_e125.y, -(_e127.x), 0.001f));
    let _e134 = outward;
    let _e135 = slide;
    lift = cross(_e134, _e135);
    let _e138 = p;
    let _e140 = j;
    let _e142 = slide;
    A = (_e138 + ((0.012f * _e140) * _e142));
    let _e146 = tip;
    D = _e146;
    let _e148 = a;
    if (_e148 > 7.5f) {
        local_1 = -1f;
    } else {
        local_1 = 1f;
    }
    let _e155 = local_1;
    arc = _e155;
    let _e157 = p;
    let _e158 = outward;
    let _e161 = s;
    let _e166 = arc;
    let _e167 = slide;
    B = ((_e157 + (_e158 * (1.9f + (0.44f * _e161)))) + ((_e166 * _e167) * 0.34f));
    let _e173 = tip;
    let _e177 = a;
    let _e183 = arc;
    let _e185 = octant;
    let _e190 = arc;
    let _e192 = octant;
    C = ((_e173 * 0.7f) + vec3<f32>((1.81f * sin((_e177 * 16.1f))), ((1.77f * _e183) * _e185.y), ((-1.7f * _e190) * _e192.z)));
    let _e198 = t;
    let _e201 = a;
    let _e205 = clock;
    phase = (((_e198 * 6.283f) - (_e201 * 4.15f)) - (_e205 * 0.32f));
    let _e210 = phase;
    let _e212 = j;
    let _e216 = seed;
    phi = ((_e210 + (0.67f * _e212)) + (0.093f * _e216));
    let _e220 = slide;
    let _e221 = phi;
    let _e223 = j;
    let _e228 = lift;
    let _e229 = phi;
    let _e231 = j;
    bend = ((_e220 * (cos(_e221) + (_e223 * 0.66f))) + (_e228 * (sin(_e229) + (_e231 * 0.28f))));
    let _e240 = s;
    let _e243 = t;
    tube = ((0.22f + (0.12f * _e240)) * sin((_e243 * 3.141592f)));
    let _e249 = A;
    let _e250 = u;
    let _e252 = u;
    let _e254 = u;
    let _e257 = B;
    let _e259 = u;
    let _e261 = u;
    let _e263 = t;
    let _e267 = C;
    let _e269 = t;
    let _e271 = t;
    let _e273 = u;
    let _e276 = D;
    let _e277 = t;
    let _e279 = t;
    let _e281 = t;
    let _e284 = tube;
    let _e285 = bend;
    center = (((((((_e249 * _e250) * _e252) * _e254) + ((((3f * _e257) * _e259) * _e261) * _e263)) + ((((3f * _e267) * _e269) * _e271) * _e273)) + (((_e276 * _e277) * _e279) * _e281)) + (_e284 * _e285));
    let _e289 = B;
    let _e290 = A;
    let _e292 = u;
    let _e294 = u;
    let _e296 = C;
    let _e297 = B;
    let _e301 = t;
    let _e303 = u;
    let _e306 = D;
    let _e307 = C;
    let _e309 = t;
    let _e311 = t;
    fiberAxis = (((((_e289 - _e290) * _e292) * _e294) + ((((_e296 - _e297) * 2f) * _e301) * _e303)) + (((_e306 - _e307) * _e309) * _e311));
    let _e315 = eye;
    let _e316 = center;
    let _e318 = fiberAxis;
    right = normalize((cross((_e315 - _e316), _e318) + vec3(0.000001f)));
    let _e325 = eye;
    let _e326 = center;
    z = length((_e325 - _e326));
    let _e331 = lens;
    let _e334 = z;
    let _e336 = frame;
    px = (((2f * _e331.y) * _e334) / _e336.y);
    let _e340 = strand_1;
    let _e343 = t;
    r = (_e340.w * (0.53f + sin((_e343 * 3.14f))));
    let _e351 = px;
    let _e353 = r;
    full = max((1.4f * _e351), _e353);
    let _e357 = r;
    let _e358 = px;
    alpha = min(1f, (_e357 / max(_e358, 0.0001f)));
    let _e364 = center;
    let _e365 = right;
    let _e366 = full;
    let _e368 = position_1;
    pos = (_e364 + ((_e365 * _e366) * _e368.y));
    let _e374 = projectionMatrix;
    let _e375 = viewMatrix;
    let _e377 = pos;
    gl_Position = ((_e374 * _e375) * vec4<f32>(_e377.x, _e377.y, _e377.z, 1f));
    let _e393 = a;
    tint = mix(vec3<f32>(0.31f, 0.67f, 1f), vec3<f32>(1f, 0.62f, 0.24f), vec3(step(7.5f, _e393)));
    let _e397 = tint;
    let _e402 = s;
    tint = mix(_e397, vec3<f32>(1f, 0.93f, 0.74f), vec3((_e402 * 0.36f)));
    let _e407 = t;
    let _e408 = arc;
    let _e409 = clock;
    let _e413 = s;
    let _e418 = seed;
    phase2_ = fract(((_e407 - ((_e408 * _e409) * (0.08f + (0.023f * _e413)))) + (_e418 * 0.133f)));
    let _e425 = phase2_;
    pulse = pow(max(0f, cos((_e425 * 6.283f))), 14f);
    let _e435 = z;
    let _e440 = t;
    fade = (smoothstep(0.04f, 1.3f, _e435) * (1f - smoothstep(0.72f, 1f, _e440)));
    let _e447 = pulse;
    let _e452 = strand_1;
    let _e457 = alpha;
    let _e459 = fade;
    power = ((((0.13f + (0.61f * _e447)) * (0.36f + (0.64f * _e452.z))) * _e457) * _e459);
    let _e462 = position_1;
    let _e464 = power;
    let _e465 = power;
    let _e469 = strand_1;
    let _e473 = t;
    let _e474 = s;
    fiber = vec4<f32>(_e462.y, mix(_e464, (_e465 * 0.17f), step(0.02f, _e469.w)), _e473, _e474);
    return;
}

fn main_1() {
    let _e35 = pv_uniforms.pv_points4_[0];
    points4_[0i] = _e35.xyz;
    let _e42 = pv_uniforms.pv_points4_[1];
    points4_[1i] = _e42.xyz;
    let _e49 = pv_uniforms.pv_points4_[2];
    points4_[2i] = _e49.xyz;
    let _e56 = pv_uniforms.pv_points4_[3];
    points4_[3i] = _e56.xyz;
    let _e63 = pv_uniforms.pv_points4_[4];
    points4_[4i] = _e63.xyz;
    let _e70 = pv_uniforms.pv_points4_[5];
    points4_[5i] = _e70.xyz;
    let _e77 = pv_uniforms.pv_points4_[6];
    points4_[6i] = _e77.xyz;
    let _e84 = pv_uniforms.pv_points4_[7];
    points4_[7i] = _e84.xyz;
    let _e91 = pv_uniforms.pv_points4_[8];
    points4_[8i] = _e91.xyz;
    let _e98 = pv_uniforms.pv_points4_[9];
    points4_[9i] = _e98.xyz;
    let _e105 = pv_uniforms.pv_points4_[10];
    points4_[10i] = _e105.xyz;
    let _e112 = pv_uniforms.pv_points4_[11];
    points4_[11i] = _e112.xyz;
    let _e119 = pv_uniforms.pv_points4_[12];
    points4_[12i] = _e119.xyz;
    let _e126 = pv_uniforms.pv_points4_[13];
    points4_[13i] = _e126.xyz;
    let _e133 = pv_uniforms.pv_points4_[14];
    points4_[14i] = _e133.xyz;
    let _e140 = pv_uniforms.pv_points4_[15];
    points4_[15i] = _e140.xyz;
    let _e142 = pv_uniforms;
    eye = _e142.pv_eye;
    let _e144 = pv_uniforms;
    time = _e144.pv_time;
    let _e146 = pv_uniforms;
    gentle = _e146.pv_gentle;
    let _e148 = pv_uniforms;
    frame = _e148.pv_frame;
    let _e150 = pv_uniforms;
    lens = _e150.pv_lens;
    let _e152 = pv_uniforms;
    projectionMatrix = _e152.pv_projectionMatrix;
    let _e154 = pv_uniforms;
    viewMatrix = _e154.pv_viewMatrix;
    pv_main();
    let _e157 = gl_Position;
    let _e159 = gl_Position;
    gl_Position.z = ((_e157.z + _e159.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) strand: vec4<f32>, @location(1) position: vec3<f32>) -> VertexOutput {
    strand_1 = strand;
    position_1 = position;
    main_1();
    let _e46 = tint;
    let _e48 = fiber;
    let _e50 = gl_Position;
    return VertexOutput(_e46, _e48, _e50);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_points4_: array<vec4<f32>, 16>,
    pv_eye: vec3<f32>,
    pv_time: f32,
    pv_gentle: f32,
    pv_frame: vec2<f32>,
    pv_lens: vec2<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint_1: vec3<f32>;
var<private> fiber_1: vec4<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var x: f32;
    var profile: f32;

    let _e20 = fiber_1;
    x = abs(_e20.x);
    let _e26 = x;
    let _e28 = x;
    profile = exp(((-6.5f * _e26) * _e28));
    let _e32 = tint_1;
    let _e33 = profile;
    let _e34 = fiber_1;
    pv_fragColor = vec4<f32>(_e32.x, _e32.y, _e32.z, (_e33 * _e34.y));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) tint: vec3<f32>, @location(1) fiber: vec4<f32>) -> FragmentOutput {
    tint_1 = tint;
    fiber_1 = fiber;
    main_1();
    let _e28 = pv_fragColor;
    return FragmentOutput(_e28);
}
`,attributes:[{name:`strand`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`points4`,type:`vec3`,count:16,array:!0,offset:0,stride:16,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`gentle`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`frame`,type:`vec2`,count:1,array:!1,offset:280,stride:8,columns:1,rows:2,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:288,stride:8,columns:1,rows:2,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:304,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:368,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:432,textures:[],points:!1};export{e as default};