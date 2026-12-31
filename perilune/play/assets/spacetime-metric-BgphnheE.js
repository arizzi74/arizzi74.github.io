var e={label:`spacetime-metric`,vertex:`struct PeriluneUniforms {
    pv_look: vec4<f32>,
    pv_helm: vec4<f32>,
    pv_attitude: vec4<f32>,
    pv_phase: f32,
    pv_detail: f32,
    pv_aspect: f32,
    pv_shortSide: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) uv0_: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uv0_: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e20 = uv_1;
    uv0_ = _e20;
    let _e22 = position_1;
    let _e23 = _e22.xy;
    gl_Position = vec4<f32>(_e23.x, _e23.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e22 = gl_Position;
    let _e24 = gl_Position;
    gl_Position.z = ((_e22.z + _e24.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e28 = uv0_;
    let _e30 = gl_Position;
    return VertexOutput(_e28, _e30);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_look: vec4<f32>,
    pv_helm: vec4<f32>,
    pv_attitude: vec4<f32>,
    pv_phase: f32,
    pv_detail: f32,
    pv_aspect: f32,
    pv_shortSide: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const TAU: f32 = 6.2831855f;

var<private> look: vec4<f32>;
var<private> helm: vec4<f32>;
var<private> attitude: vec4<f32>;
var<private> phase_3: f32;
var<private> detail: f32;
var<private> aspect: f32;
var<private> shortSide: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grain_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grain_sampler: sampler;
@group(0) @binding(3)
var pv_departure_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_departure_sampler: sampler;
@group(0) @binding(5)
var pv_destination_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_destination_sampler: sampler;
var<private> uv0_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn sat(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e38 = x_1;
    return clamp(_e38, 0f, 1f);
}

fn sq(x_2: f32) -> f32 {
    var x_3: f32;

    x_3 = x_2;
    let _e38 = x_3;
    let _e39 = x_3;
    return (_e38 * _e39);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e38 = a_1;
    c = cos(_e38);
    let _e41 = a_1;
    s = sin(_e41);
    let _e44 = c;
    let _e45 = s;
    let _e46 = s;
    let _e48 = c;
    return mat2x2<f32>(vec2<f32>(_e44, _e45), vec2<f32>(-(_e46), _e48));
}

fn hash31_(p: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e38 = p_1;
    p_1 = fract((_e38 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e45 = p_1;
    let _e46 = p_1;
    let _e47 = p_1;
    p_1 = (_e45 + vec3(dot(_e46, (_e47.yzx + vec3(33.33f)))));
    let _e55 = p_1;
    let _e57 = p_1;
    let _e60 = p_1;
    return fract(((_e55.x + _e57.y) * _e60.z));
}

fn hash21_(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e38 = p_3;
    let _e43 = hash31_(vec3<f32>(_e38.x, _e38.y, 17.1f));
    return _e43;
}

fn noise2_(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e38 = p_5;
    let _e46 = textureSampleLevel(pv_grain_texture, pv_grain_sampler, ((_e38 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e46.x;
}

fn noise3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var i: vec3<f32>;
    var f: vec3<f32>;
    var q: vec2<f32>;

    p_7 = p_6;
    let _e38 = p_7;
    i = floor(_e38);
    let _e41 = p_7;
    f = fract(_e41);
    let _e44 = f;
    let _e45 = f;
    let _e49 = f;
    f = ((_e44 * _e45) * (vec3(3f) - (2f * _e49)));
    let _e54 = i;
    let _e56 = f;
    let _e59 = i;
    q = ((_e54.xy + _e56.xy) + (_e59.z * vec2<f32>(37f, 113f)));
    let _e67 = q;
    let _e68 = noise2_(_e67);
    let _e69 = q;
    let _e74 = noise2_((_e69 + vec2<f32>(37f, 113f)));
    let _e75 = f;
    return mix(_e68, _e74, _e75.z);
}

fn fbm2_(x_4: vec2<f32>) -> f32 {
    var x_5: vec2<f32>;
    var m: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, 1.22f), vec2<f32>(-1.22f, 1.63f));
    var f_1: f32;

    x_5 = x_4;
    let _e48 = x_5;
    let _e49 = noise2_(_e48);
    f_1 = (0.53333f * _e49);
    let _e52 = m;
    let _e53 = x_5;
    x_5 = (_e52 * _e53);
    let _e55 = f_1;
    let _e57 = x_5;
    let _e58 = noise2_(_e57);
    f_1 = (_e55 + (0.26667f * _e58));
    let _e61 = m;
    let _e62 = x_5;
    x_5 = (_e61 * _e62);
    let _e64 = f_1;
    let _e66 = x_5;
    let _e67 = noise2_(_e66);
    f_1 = (_e64 + (0.13333f * _e67));
    let _e70 = f_1;
    let _e72 = m;
    let _e73 = x_5;
    let _e75 = noise2_((_e72 * _e73));
    return (_e70 + (0.06667f * _e75));
}

fn fbm3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_2: f32;

    p_9 = p_8;
    let _e39 = p_9;
    let _e40 = noise3_(_e39);
    f_2 = (0.53333f * _e40);
    let _e43 = p_9;
    p_9 = ((_e43.zxy * 2.03f) + vec3(12.6f));
    let _e50 = f_2;
    let _e52 = p_9;
    let _e53 = noise3_(_e52);
    f_2 = (_e50 + (0.26667f * _e53));
    let _e56 = p_9;
    p_9 = ((_e56.yzx * 2.04f) + vec3(4.9f));
    let _e63 = f_2;
    let _e65 = p_9;
    let _e66 = noise3_(_e65);
    f_2 = (_e63 + (0.13333f * _e66));
    let _e69 = f_2;
    let _e71 = p_9;
    let _e78 = noise3_(((_e71.zxy * 2.07f) + vec3(3.1f)));
    return (_e69 + (0.06667f * _e78));
}

fn stLayer(ray: vec3<f32>, scale: f32, density: f32, size: f32) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var scale_1: f32;
    var density_1: f32;
    var size_1: f32;
    var local: vec3<f32>;
    var tile: vec3<f32>;
    var seed: f32;
    var pos: vec3<f32>;
    var delta: vec3<f32>;
    var d2_: f32;
    var footprint: f32;
    var rad: f32;
    var blur: f32;
    var light: f32;
    var pin: f32;
    var hue: vec3<f32>;

    ray_1 = ray;
    scale_1 = scale;
    density_1 = density;
    size_1 = size;
    let _e44 = ray_1;
    let _e45 = scale_1;
    local = (_e44 * _e45);
    let _e48 = local;
    tile = floor(_e48);
    let _e51 = tile;
    let _e52 = hash31_(_e51);
    seed = _e52;
    let _e54 = seed;
    let _e55 = density_1;
    if (_e54 > _e55) {
        return vec3(0f);
    }
    let _e65 = seed;
    pos = (vec3(0.21f) + (0.58f * fract((vec3<f32>(43.83f, 71.34f, 29.52f) * (_e65 + 0.741f)))));
    let _e74 = local;
    let _e76 = pos;
    delta = (fract(_e74) - _e76);
    let _e79 = delta;
    let _e80 = delta;
    d2_ = dot(_e79, _e80);
    let _e83 = scale_1;
    let _e85 = shortSide;
    let _e86 = look;
    footprint = clamp((_e83 / max(100f, (_e85 * _e86.z))), 0.001f, 0.25f);
    let _e96 = size_1;
    let _e99 = seed;
    let _e100 = density_1;
    let _e102 = sq((_e99 / _e100));
    rad = (0.041f + ((_e96 * 0.065f) * _e102));
    let _e106 = rad;
    let _e107 = rad;
    let _e109 = footprint;
    let _e110 = footprint;
    blur = ((_e106 * _e107) + ((_e109 * _e110) * 0.57f));
    let _e116 = d2_;
    let _e118 = blur;
    let _e121 = rad;
    let _e123 = rad;
    let _e125 = blur;
    light = (((exp((-(_e116) / _e118)) * _e121) * _e123) / _e125);
    let _e128 = d2_;
    let _e130 = blur;
    pin = (exp((-(_e128) / (_e130 * 0.106f))) * 0.62f);
    let _e149 = seed;
    hue = mix(vec3<f32>(0.58f, 0.75f, 1f), vec3<f32>(1f, 0.75f, 0.48f), vec3(smoothstep(0.42f, 0.93f, fract((574.51f * _e149)))));
    let _e156 = light;
    let _e157 = pin;
    let _e159 = hue;
    let _e163 = seed;
    let _e164 = density_1;
    let _e166 = sq((_e163 / _e164));
    let _e173 = delta;
    let _e176 = delta;
    let _e179 = delta;
    return ((((_e156 + _e157) * _e159) * (0.64f + (1.35f * _e166))) * (1f - smoothstep(0.19f, 0.28f, max(abs(_e173.z), max(abs(_e176.x), abs(_e179.y))))));
}

fn dustStars(dir: vec3<f32>) -> vec3<f32> {
    var dir_1: vec3<f32>;
    var k: vec3<f32>;
    var c_1: vec3<f32>;

    dir_1 = dir;
    let _e38 = dir_1;
    k = _e38;
    let _e40 = k;
    let _e43 = rot(0.36f);
    let _e44 = k;
    let _e46 = (_e43 * _e44.xy);
    k.x = _e46.x;
    k.y = _e46.y;
    let _e51 = k;
    let _e55 = stLayer(_e51, 43f, 0.24f, 1.32f);
    c_1 = _e55;
    let _e57 = k;
    let _e60 = rot(0.71f);
    let _e61 = k;
    let _e63 = (_e60 * _e61.yz);
    k.y = _e63.x;
    k.z = _e63.y;
    let _e68 = c_1;
    let _e70 = k;
    let _e74 = stLayer(_e70, 123f, 0.43f, 1.22f);
    c_1 = (_e68 + (0.84f * _e74));
    let _e77 = detail;
    if (_e77 > 0.5f) {
        let _e80 = c_1;
        let _e82 = k;
        let _e87 = stLayer(_e82.yzx, 233f, 0.48f, 1.12f);
        c_1 = (_e80 + (0.76f * _e87));
    }
    let _e90 = c_1;
    return _e90;
}

fn cosmos(dir_2: vec3<f32>) -> vec3<f32> {
    var dir_3: vec3<f32>;
    var q_1: vec3<f32>;
    var mist: f32;
    var swath: f32;
    var filigree: f32;
    var arm: f32;
    var gaps: f32;
    var grains: f32;
    var hue_1: vec3<f32>;
    var c_2: vec3<f32>;

    dir_3 = dir_2;
    let _e38 = dir_3;
    q_1 = _e38;
    let _e40 = q_1;
    let _e43 = rot(0.41f);
    let _e44 = q_1;
    let _e46 = (_e43 * _e44.xy);
    q_1.x = _e46.x;
    q_1.y = _e46.y;
    let _e51 = q_1;
    let _e57 = fbm3_(((_e51 * 3.4f) + vec3(51f)));
    mist = _e57;
    let _e59 = q_1;
    let _e62 = mist;
    swath = exp((-(abs(((_e59.y - (0.29f * _e62)) + 0.24f))) * 4.7f));
    let _e73 = q_1;
    let _e76 = mist;
    let _e84 = fbm3_((((_e73 * 14f) + vec3((_e76 * 3.3f))) + vec3(5.25f)));
    filigree = _e84;
    let _e88 = filigree;
    let _e90 = swath;
    arm = (smoothstep(0.15f, 0.83f, _e88) * _e90);
    let _e95 = q_1;
    let _e99 = filigree;
    let _e103 = mist;
    let _e108 = fbm3_((((_e95 * 74f) + vec3((4.4f * _e99))) + vec3((_e103 * 6f))));
    gaps = smoothstep(0.22f, 0.82f, _e108);
    let _e111 = q_1;
    let _e113 = q_1;
    let _e123 = textureSampleLevel(pv_grain_texture, pv_grain_sampler, ((_e111.xz + (_e113.y * vec2<f32>(0.5f, 0.2f))) * 3.72f), 0f);
    grains = _e123.z;
    let _e136 = mist;
    hue_1 = mix(vec3<f32>(0.074f, 0.21f, 0.33f), vec3<f32>(0.33f, 0.128f, 0.26f), vec3(smoothstep(0.25f, 0.68f, _e136)));
    let _e145 = hue_1;
    let _e146 = arm;
    let _e148 = gaps;
    let _e154 = mist;
    c_2 = (vec3<f32>(0.004f, 0.008f, 0.024f) + (_e145 * ((_e146 * (0.19f + (_e148 * 0.59f))) + (0.085f * _e154))));
    let _e160 = c_2;
    let _e165 = arm;
    let _e167 = arm;
    let _e171 = grains;
    let _e175 = gaps;
    let _e176 = sq(_e175);
    c_2 = (_e160 + ((((vec3<f32>(0.32f, 0.276f, 0.31f) * _e165) * _e167) * (0.5f + (0.7f * _e171))) * _e176));
    let _e179 = c_2;
    let _e182 = arm;
    let _e185 = dir_3;
    let _e186 = dustStars(_e185);
    return (_e179 + ((0.48f + (0.6f * _e182)) * _e186));
}

fn stUV(p_10: vec2<f32>) -> vec2<f32> {
    var p_11: vec2<f32>;

    p_11 = p_10;
    let _e38 = p_11;
    let _e41 = p_11;
    return vec2<f32>(_e38.x, (1f - _e41.y));
}

fn skyWindow(dir_4: vec3<f32>) -> vec2<f32> {
    var dir_5: vec3<f32>;
    var shape: vec2<f32>;

    dir_5 = dir_4;
    let _e38 = aspect;
    let _e42 = aspect;
    shape = (vec2<f32>(_e38, 1f) / vec2(min(1f, _e42)));
    let _e47 = dir_5;
    let _e52 = dir_5;
    let _e57 = shape;
    return ((((_e47.xy * 0.54f) / vec2(max(0.0001f, _e52.z))) / _e57) + vec2(0.5f));
}

fn homeSky(dir_6: vec3<f32>) -> vec3<f32> {
    var dir_7: vec3<f32>;
    var c_3: vec3<f32>;
    var p_12: vec2<f32>;
    var a_2: f32;

    dir_7 = dir_6;
    let _e38 = dir_7;
    let _e39 = cosmos(_e38);
    c_3 = _e39;
    let _e41 = look;
    let _e45 = dir_7;
    let _e50 = phase_3;
    if (((_e41.w > 0.5f) || (_e45.z < 0.02f)) || (_e50 >= 0.535f)) {
        let _e54 = c_3;
        return _e54;
    }
    let _e55 = dir_7;
    let _e56 = skyWindow(_e55);
    p_12 = _e56;
    let _e61 = p_12;
    let _e66 = p_12;
    a_2 = (1f - smoothstep(0.34f, 0.5f, max(abs((_e61.x - 0.5f)), abs((_e66.y - 0.5f)))));
    let _e75 = c_3;
    let _e76 = p_12;
    let _e82 = stUV(clamp(_e76, vec2(0f), vec2(1f)));
    let _e84 = textureSampleLevel(pv_departure_texture, pv_departure_sampler, _e82, 0f);
    let _e86 = a_2;
    let _e90 = phase_3;
    return mix(_e75, _e84.xyz, vec3((_e86 * (1f - smoothstep(0.39f, 0.535f, _e90)))));
}

fn farSky(dir_8: vec3<f32>) -> vec3<f32> {
    var dir_9: vec3<f32>;
    var d: vec3<f32>;
    var c_4: vec3<f32>;
    var p_13: vec2<f32>;
    var a_3: f32;

    dir_9 = dir_8;
    let _e38 = dir_9;
    d = _e38.zxy;
    let _e41 = d;
    let _e44 = rot(1.04f);
    let _e45 = d;
    let _e47 = (_e44 * _e45.xy);
    d.x = _e47.x;
    d.y = _e47.y;
    let _e52 = d;
    let _e53 = cosmos(_e52);
    c_4 = (_e53.zyx * vec3<f32>(1.04f, 1.23f, 1.36f));
    let _e61 = look;
    let _e65 = dir_9;
    if ((_e61.w > 0.5f) || (_e65.z < 0.02f)) {
        let _e70 = c_4;
        return _e70;
    }
    let _e71 = dir_9;
    let _e72 = skyWindow(_e71);
    p_13 = _e72;
    let _e77 = p_13;
    let _e82 = p_13;
    a_3 = (1f - smoothstep(0.34f, 0.5f, max(abs((_e77.x - 0.5f)), abs((_e82.y - 0.5f)))));
    let _e91 = c_4;
    let _e92 = p_13;
    let _e98 = stUV(clamp(_e92, vec2(0f), vec2(1f)));
    let _e100 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e98, 0f);
    let _e102 = a_3;
    return mix(_e91, _e100.xyz, vec3(_e102));
}

fn mGroove(phase: f32, antialias: f32) -> f32 {
    var phase_1: f32;
    var antialias_1: f32;
    var folded: f32;
    var w: f32;

    phase_1 = phase;
    antialias_1 = antialias;
    let _e40 = phase_1;
    folded = abs((fract((_e40 + 0.5f)) - 0.5f));
    let _e50 = antialias_1;
    w = (0.026f + min(0.48f, _e50));
    let _e56 = w;
    let _e57 = folded;
    let _e62 = w;
    return (((1f - smoothstep(0f, _e56, _e57)) * 0.034f) / _e62);
}

fn mWall(ray_2: vec3<f32>, t: f32, u: f32, px: f32, radius: f32, k_1: f32, speed: f32) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var t_1: f32;
    var u_1: f32;
    var px_1: f32;
    var radius_1: f32;
    var k_2: f32;
    var speed_1: f32;
    var origin: vec3<f32>;
    var d_1: vec3<f32>;
    var b: f32;
    var len: f32;
    var at: vec3<f32>;
    var z: f32;
    var v: vec2<f32>;
    var sweep: f32;
    var current: f32;
    var ripple: f32;
    var fine: f32;
    var pressure: f32;
    var limit: f32;
    var delta_1: f32;
    var lane: f32;
    var phase_2: f32;
    var warp: f32;
    var rings: f32;
    var strings: f32;
    var density_2: f32;
    var thread: f32;
    var tint: vec3<f32>;
    var drips: f32;
    var field: f32;
    var c_5: vec3<f32>;

    ray_3 = ray_2;
    t_1 = t;
    u_1 = u;
    px_1 = px;
    radius_1 = radius;
    k_2 = k_1;
    speed_1 = speed;
    let _e52 = t_1;
    let _e57 = t_1;
    let _e63 = u_1;
    origin = vec3<f32>((0.11f * cos((0.43f * _e52))), (0.068f * sin((_e57 * 0.74f))), (0.17f * sin((_e63 * TAU))));
    let _e69 = origin;
    let _e71 = origin;
    let _e73 = helm;
    let _e76 = helm;
    let _e80 = (_e71.xy + (_e73.xy * (0.56f * _e76.w)));
    origin.x = _e80.x;
    origin.y = _e80.y;
    let _e85 = ray_3;
    d_1 = (_e85 * vec3<f32>(1f, 1f, 0.75f));
    let _e92 = d_1;
    let _e93 = origin;
    b = dot(_e92, _e93);
    let _e97 = b;
    let _e98 = b;
    let _e100 = d_1;
    let _e101 = d_1;
    let _e103 = origin;
    let _e104 = origin;
    let _e106 = radius_1;
    let _e107 = radius_1;
    let _e114 = b;
    let _e116 = d_1;
    let _e117 = d_1;
    len = ((sqrt(max(0f, ((_e97 * _e98) - (dot(_e100, _e101) * (dot(_e103, _e104) - (_e106 * _e107)))))) - _e114) / dot(_e116, _e117));
    let _e121 = origin;
    let _e122 = len;
    let _e123 = d_1;
    let _e126 = radius_1;
    at = ((_e121 + (_e122 * _e123)) / vec3(_e126));
    let _e130 = at;
    z = _e130.z;
    let _e133 = at;
    let _e135 = at;
    v = (_e133.xy / vec2(max(length(_e135.xy), 0.00001f)));
    let _e143 = v;
    let _e145 = v;
    sweep = atan2(_e143.y, (_e145.x + 0.0000001f));
    let _e151 = t_1;
    let _e154 = k_2;
    current = ((_e151 * 0.53f) - (_e154 * 3.4f));
    let _e159 = at;
    let _e162 = t_1;
    let _e166 = k_2;
    let _e169 = t_1;
    let _e173 = noise3_(((_e159 * 4f) - vec3<f32>((_e162 * 0.061f), (0.71f * _e166), (0.47f * _e169))));
    ripple = _e173;
    let _e175 = v;
    let _e179 = t_1;
    let _e182 = z;
    let _e184 = current;
    let _e188 = ripple;
    let _e195 = fbm2_((((_e175 * 7f) + vec2<f32>((0.3f * _e179), ((12f * _e182) - _e184))) + vec2(((_e188 - 0.5f) * 0.8f))));
    fine = _e195;
    let _e200 = z;
    let _e202 = sq((1f - _e200));
    let _e205 = speed_1;
    pressure = ((0.14f + (0.12f * _e202)) * _e205);
    let _e210 = speed_1;
    let _e215 = sweep;
    let _e217 = t_1;
    let _e225 = ripple;
    limit = (((0.73f - (0.09f * _e210)) + (0.017f * sin(((6f * _e215) - (_e217 * 0.53f))))) + (0.044f * (_e225 - 0.5f)));
    let _e231 = z;
    let _e232 = limit;
    delta_1 = (_e231 - _e232);
    let _e235 = z;
    let _e237 = z;
    let _e239 = z;
    let _e243 = fine;
    let _e247 = speed_1;
    lane = ((_e235 + ((0.28f * _e237) * _e239)) + ((0.14f * (_e243 - 0.5f)) * _e247));
    let _e251 = lane;
    let _e253 = speed_1;
    let _e258 = current;
    phase_2 = ((_e251 * (12f + (_e253 * 6f))) + _e258);
    let _e261 = phase_2;
    let _e262 = px_1;
    let _e265 = mGroove(_e261, (_e262 * 14f));
    warp = _e265;
    let _e267 = phase_2;
    let _e270 = px_1;
    let _e273 = mGroove((_e267 * 3f), (_e270 * 42f));
    rings = (_e273 * 0.52f);
    let _e278 = sweep;
    let _e282 = t_1;
    let _e289 = ripple;
    let _e294 = px_1;
    let _e297 = mGroove(((((16f * _e278) / TAU) + (0.11f * sin((_e282 * 0.21f)))) + (0.36f * (_e289 - 0.5f))), (_e294 * 4f));
    strings = _e297;
    let _e299 = delta_1;
    let _e307 = fine;
    density_2 = (exp((-(abs(_e299)) * 7.5f)) * (0.37f + (0.85f * _e307)));
    let _e312 = delta_1;
    let _e320 = delta_1;
    thread = ((exp((-(abs(_e312)) * 320f)) * 0.69f) + (exp((-(abs(_e320)) * 51f)) * 0.4f));
    let _e339 = at;
    let _e345 = sweep;
    let _e348 = current;
    let _e353 = sat(((0.58f + (_e339.x * 0.33f)) + (0.31f * sin(((_e345 * 2f) - _e348)))));
    tint = mix(vec3<f32>(0.02f, 0.94f, 0.65f), vec3<f32>(0.12f, 0.43f, 1f), vec3(_e353));
    let _e361 = tint;
    let _e365 = z;
    tint = mix(vec3<f32>(1f, 0.27f, 0.055f), _e361, vec3(smoothstep(-0.86f, 0.42f, _e365)));
    let _e371 = sweep;
    let _e375 = fine;
    let _e379 = ripple;
    drips = (pow((0.5f + (0.5f * cos((((_e371 * 48f) + (4f * _e375)) + (2.7f * _e379))))), 9f) * 0.65f);
    let _e391 = warp;
    let _e395 = rings;
    let _e397 = strings;
    let _e401 = drips;
    let _e403 = density_2;
    field = (((((0.24f + (_e391 * 0.98f)) + _e395) + (_e397 * 0.6f)) + _e401) * _e403);
    let _e406 = field;
    let _e408 = strings;
    let _e410 = delta_1;
    let _e417 = thread;
    field = (_e406 + (((0.27f * _e408) * exp((-(abs(_e410)) * 3.1f))) + (_e417 * 0.93f)));
    let _e422 = field;
    let _e424 = z;
    let _e433 = warp;
    let _e434 = rings;
    field = (_e422 + ((0.27f * exp((-(abs((_e424 + 0.64f))) * 3f))) * ((_e433 + _e434) + 0.32f)));
    let _e440 = tint;
    let _e441 = field;
    let _e445 = pressure;
    c_5 = ((_e440 * _e441) * (0.45f + (0.92f * _e445)));
    let _e450 = c_5;
    let _e455 = thread;
    let _e459 = density_2;
    return (_e450 + ((vec3<f32>(0.52f, 1f, 0.904f) * _e455) * (0.36f + (0.92f * _e459))));
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t_2: f32, u_2: f32, px_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_3: f32;
    var u_3: f32;
    var px_3: f32;
    var speed_2: f32;
    var d_2: vec3<f32>;
    var face: f32;
    var bend: f32;
    var apparent: vec3<f32>;
    var bg: vec3<f32>;
    var aim: vec3<f32>;
    var dust: f32;
    var stratus: f32;
    var arc: f32;
    var sun: f32;
    var aa: f32;
    var film: vec3<f32>;
    var wire: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var local_1: f32;
    var s_1: f32;
    var y: f32;
    var hit: vec3<f32>;
    var nearLimb: f32;
    var longitudinal: f32;
    var width: f32;
    var scale_2: f32;
    var grid: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_3 = t_2;
    u_3 = u_2;
    px_3 = px_2;
    let _e48 = u_3;
    let _e51 = sq(sin((PI * _e48)));
    speed_2 = (0.22f + (0.78f * _e51));
    let _e55 = rd_1;
    d_2 = _e55;
    let _e57 = d_2;
    let _e60 = t_3;
    let _e65 = rot((0.17f * sin((_e60 * 0.28f))));
    let _e66 = d_2;
    let _e68 = (_e65 * _e66.xy);
    d_2.x = _e68.x;
    d_2.y = _e68.y;
    let _e73 = d_2;
    let _e78 = t_3;
    let _e83 = rot((0.18f + (0.21f * sin((0.44f * _e78)))));
    let _e84 = d_2;
    let _e86 = (_e83 * _e84.yz);
    d_2.y = _e86.x;
    d_2.z = _e86.y;
    let _e91 = d_2;
    let _e95 = t_3;
    let _e99 = rot((0.31f * sin((0.32f * _e95))));
    let _e100 = d_2;
    let _e102 = (_e99 * _e100.xz);
    d_2.x = _e102.x;
    d_2.z = _e102.y;
    let _e107 = d_2;
    face = _e107.z;
    let _e110 = face;
    let _e115 = sq(((_e110 - 0.67f) * 6.7f));
    bend = exp(-(_e115));
    let _e119 = d_2;
    let _e122 = speed_2;
    let _e123 = bend;
    let _e128 = (_e119.xy * (0.98f + ((_e122 * _e123) * 0.75f)));
    let _e129 = d_2;
    let _e132 = speed_2;
    apparent = normalize(vec3<f32>(_e128.x, _e128.y, (_e129.z - (0.36f * _e132))));
    let _e140 = apparent;
    let _e142 = speed_2;
    let _e145 = bend;
    let _e147 = rot(((_e142 * 0.28f) * _e145));
    let _e148 = apparent;
    let _e150 = (_e147 * _e148.xy);
    apparent.x = _e150.x;
    apparent.y = _e150.y;
    let _e155 = apparent;
    let _e156 = cosmos(_e155);
    bg = _e156.yzx;
    let _e159 = apparent;
    aim = _e159;
    let _e161 = aim;
    let _e165 = rot(-0.72f);
    let _e166 = aim;
    let _e168 = (_e165 * _e166.xy);
    aim.x = _e168.x;
    aim.y = _e168.y;
    let _e173 = aim;
    let _e182 = fbm3_(((_e173 * 4.3f) + vec3<f32>(2f, -3f, 5f)));
    dust = _e182;
    let _e184 = aim;
    let _e187 = dust;
    let _e192 = fbm3_(((_e184 * 27f) + vec3((_e187 * 3.1f))));
    stratus = _e192;
    let _e194 = aim;
    let _e199 = dust;
    arc = exp((-(abs(((_e194.y + 0.13f) + (0.22f * (_e199 - 0.5f))))) * 6.1f));
    let _e210 = bg;
    let _e215 = arc;
    let _e220 = dust;
    let _e223 = stratus;
    bg = (_e210 + ((vec3<f32>(0.39f, 0.75f, 0.66f) * _e215) * smoothstep(0.33f, 0.9f, ((0.63f * _e220) + (0.37f * _e223)))));
    let _e229 = aim;
    let _e235 = helm;
    let _e238 = helm;
    let _e239 = _e238.xy;
    sun = length((_e229 - normalize((vec3<f32>(0.44f, 0.11f, 1f) - ((0.18f * _e235.w) * vec3<f32>(_e239.x, _e239.y, 0f))))));
    let _e250 = bg;
    let _e256 = sun;
    let _e263 = sun;
    let _e271 = sun;
    bg = (_e250 + (vec3<f32>(0.74f, 1f, 0.88f) * (((0.87f * exp((-(_e256) * 4.1f))) + (1.2f * exp((-(_e263) * 19f)))) + (1.6f * exp((-(_e271) * 106f))))));
    let _e281 = face;
    aa = pow((1f - abs(_e281)), 2f);
    let _e287 = bg;
    let _e290 = aa;
    bg = (_e287 * (0.62f - (0.14f * _e290)));
    let _e294 = d_2;
    let _e295 = t_3;
    let _e296 = u_3;
    let _e297 = px_3;
    let _e300 = speed_2;
    let _e301 = mWall(_e294, _e295, _e296, _e297, 1f, 0f, _e300);
    film = _e301;
    let _e303 = film;
    let _e305 = d_2;
    let _e306 = t_3;
    let _e307 = u_3;
    let _e308 = px_3;
    let _e311 = speed_2;
    let _e312 = mWall(_e305, _e306, _e307, _e308, 1.61f, 0.3f, _e311);
    film = (_e303 + (0.46f * _e312));
    let _e315 = film;
    let _e317 = d_2;
    let _e318 = t_3;
    let _e319 = u_3;
    let _e320 = px_3;
    let _e323 = speed_2;
    let _e324 = mWall(_e317, _e318, _e319, _e320, 2.1f, 0.61f, _e323);
    film = (_e315 + (0.26f * _e324));
    loop {
        let _e332 = i_1;
        if !((_e332 < 2i)) {
            break;
        }
        {
            let _e339 = i_1;
            if (_e339 == 0i) {
                local_1 = -1f;
            } else {
                local_1 = 1f;
            }
            let _e346 = local_1;
            s_1 = _e346;
            let _e348 = s_1;
            let _e349 = d_2;
            y = (_e348 * _e349.y);
            let _e353 = y;
            if (_e353 < 0.01f) {
                continue;
            }
            let _e356 = d_2;
            let _e358 = y;
            hit = (_e356 * (0.92f / _e358));
            let _e363 = hit;
            let _e365 = helm;
            let _e367 = helm;
            hit.x = (_e363.x + ((_e365.x * _e367.w) * 0.56f));
            let _e375 = hit;
            nearLimb = exp((-0.51f * length(_e375.xz)));
            let _e381 = hit;
            let _e385 = hit;
            let _e392 = speed_2;
            longitudinal = (_e381.z + ((0.58f * tanh((1.38f * (_e385.z - 0.81f)))) * _e392));
            let _e397 = px_3;
            let _e400 = y;
            let _e401 = sq(_e400);
            width = min(0.46f, ((_e397 * 2f) / _e401));
            let _e408 = hit;
            let _e413 = speed_2;
            scale_2 = (1f + ((0.29f * tanh((0.81f * _e408.z))) * _e413));
            let _e418 = longitudinal;
            let _e420 = t_3;
            let _e424 = width;
            let _e425 = mGroove(((2.24f * _e418) + (_e420 * 0.95f)), _e424);
            let _e426 = hit;
            let _e428 = scale_2;
            let _e432 = width;
            let _e433 = mGroove(((_e426.x * _e428) * 1.67f), _e432);
            grid = (_e425 + _e433);
            let _e436 = wire;
            let _e448 = hit;
            let _e453 = grid;
            let _e455 = nearLimb;
            wire = (_e436 + (((mix(vec3<f32>(1f, 0.27f, 0.14f), vec3<f32>(0.04f, 0.77f, 0.94f), vec3(smoothstep(-2f, 1f, _e448.z))) * _e453) * _e455) * 0.36f));
        }
        continuing {
            let _e336 = i_1;
            i_1 = (_e336 + 1i);
        }
    }
    let _e460 = bg;
    let _e461 = film;
    let _e463 = wire;
    return ((_e460 + _e461) + _e463);
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_4: f32;
    var visiting: bool;
    var local_2: f32;
    var u_4: f32;
    var light_1: vec3<f32>;
    var veil: f32;
    var arrived: bool;
    var local_3: f32;
    var fraction: f32;
    var proximity: f32;
    var sweep_1: f32;
    var amount: f32;
    var outer: vec2<f32>;
    var lens: f32;
    var bent: vec2<f32>;
    var port: vec3<f32>;

    let _e36 = aspect;
    let _e40 = aspect;
    shape_1 = (vec2<f32>(_e36, 1f) / vec2(min(1f, _e40)));
    let _e45 = uv0_1;
    let _e51 = shape_1;
    xy = (((_e45 * 2f) - vec2(1f)) * _e51);
    let _e54 = xy;
    let _e55 = look;
    p_16 = (_e54 / vec2(_e55.z));
    let _e60 = p_16;
    rd_2 = normalize(vec3<f32>(_e60.x, _e60.y, 1.08f));
    let _e67 = helm;
    if (_e67.w > 0.5f) {
        {
            let _e71 = rd_2;
            let _e73 = attitude;
            let _e75 = attitude;
            let _e77 = rd_2;
            let _e79 = attitude;
            let _e81 = rd_2;
            rd_2 = normalize((_e71 + (2f * cross(_e73.xyz, (cross(_e75.xyz, _e77) + (_e79.w * _e81))))));
        }
    } else {
        {
            let _e88 = rd_2;
            let _e90 = look;
            let _e93 = rot(-(_e90.y));
            let _e94 = rd_2;
            let _e96 = (_e93 * _e94.yz);
            rd_2.y = _e96.x;
            rd_2.z = _e96.y;
            let _e101 = rd_2;
            let _e103 = look;
            let _e106 = rot(-(_e103.x));
            let _e107 = rd_2;
            let _e109 = (_e106 * _e107.xz);
            rd_2.x = _e109.x;
            rd_2.z = _e109.y;
        }
    }
    let _e116 = shortSide;
    let _e117 = look;
    px_4 = (2f / max(128f, (_e116 * _e117.z)));
    let _e123 = look;
    visiting = (_e123.w > 0.5f);
    let _e128 = visiting;
    if _e128 {
        let _e129 = phase_3;
        local_2 = _e129;
    } else {
        let _e132 = phase_3;
        local_2 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_2;
    u_4 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_4;
    let _e142 = u_4;
    let _e143 = px_4;
    let _e144 = journey(_e137, _e138, (_e139 * 20f), _e142, _e143);
    light_1 = _e144;
    let _e150 = uv0_1;
    veil = (1f - (0.19f * smoothstep(0.25f, 1.66f, length(((_e150 * 2f) - vec2(1f))))));
    let _e163 = light_1;
    let _e165 = veil;
    light_1 = (max(vec3(0f), _e163) * _e165);
    let _e167 = visiting;
    if !(_e167) {
        {
            let _e169 = phase_3;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase_3;
                local_3 = (1f - _e175);
            } else {
                let _e177 = phase_3;
                local_3 = _e177;
            }
            let _e179 = local_3;
            fraction = _e179;
            let _e181 = xy;
            let _e183 = shape_1;
            proximity = (length(_e181) / length(_e183));
            let _e187 = fraction;
            let _e191 = proximity;
            sweep_1 = ((_e187 * 0.96f) - (0.084f * _e191));
            let _e197 = sweep_1;
            amount = smoothstep(0.015f, 0.228f, _e197);
            let _e200 = uv0_1;
            outer = (_e200 - vec2(0.5f));
            let _e205 = amount;
            lens = sin((PI * _e205));
            let _e212 = lens;
            let _e215 = outer;
            bent = clamp((vec2(0.5f) + ((1f - (0.13f * _e212)) * _e215)), vec2(0f), vec2(1f));
            let _e226 = arrived;
            if _e226 {
                let _e227 = bent;
                let _e228 = stUV(_e227);
                let _e230 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e228, 0f);
                port = _e230.xyz;
            } else {
                let _e232 = bent;
                let _e233 = stUV(_e232);
                let _e235 = textureSampleLevel(pv_departure_texture, pv_departure_sampler, _e233, 0f);
                port = _e235.xyz;
            }
            let _e237 = port;
            let _e238 = light_1;
            let _e239 = amount;
            let _e242 = lens;
            light_1 = (mix(_e237, _e238, vec3(_e239)) + (_e242 * vec3<f32>(0.024f, 0.068f, 0.14f)));
        }
    }
    let _e249 = light_1;
    let _e250 = pv_fragCoord;
    let _e253 = hash21_(floor(_e250.xy));
    light_1 = (_e249 + vec3(((_e253 - 0.5f) / 369f)));
    let _e260 = light_1;
    let _e265 = clamp(_e260, vec3(0f), vec3(4.5f));
    pv_fragColor = vec4<f32>(_e265.x, _e265.y, _e265.z, 1f);
    return;
}

fn main_1() {
    let _e36 = pv_uniforms;
    look = _e36.pv_look;
    let _e38 = pv_uniforms;
    helm = _e38.pv_helm;
    let _e40 = pv_uniforms;
    attitude = _e40.pv_attitude;
    let _e42 = pv_uniforms;
    phase_3 = _e42.pv_phase;
    let _e44 = pv_uniforms;
    detail = _e44.pv_detail;
    let _e46 = pv_uniforms;
    aspect = _e46.pv_aspect;
    let _e48 = pv_uniforms;
    shortSide = _e48.pv_shortSide;
    let _e50 = pv_uniforms;
    gpuViewportSize = _e50.pv_gpuViewportSize;
    let _e53 = gl_FragCoord_1;
    let _e55 = gpuViewportSize;
    let _e57 = gl_FragCoord_1;
    let _e60 = gl_FragCoord_1;
    let _e61 = _e60.zw;
    pv_fragCoord = vec4<f32>(_e53.x, (_e55.y - _e57.y), _e61.x, _e61.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uv0_: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uv0_1 = uv0_;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e60 = pv_fragColor;
    return FragmentOutput(_e60);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`look`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`helm`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`attitude`,type:`vec4`,count:1,array:!1,offset:32,stride:16,columns:1,rows:4,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:48,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`float`,count:1,array:!1,offset:52,stride:4,columns:1,rows:1,kind:`float`},{name:`aspect`,type:`float`,count:1,array:!1,offset:56,stride:4,columns:1,rows:1,kind:`float`},{name:`shortSide`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:64,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:80,textures:[{name:`grain`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`departure`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`destination`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};