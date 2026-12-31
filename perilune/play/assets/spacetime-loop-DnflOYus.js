var e={label:`spacetime-loop`,vertex:`struct PeriluneUniforms {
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
var<private> phase: f32;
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
    let _e50 = phase;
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
    let _e90 = phase;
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

fn knot(a_4: f32, t: f32) -> vec3<f32> {
    var a_5: f32;
    var t_1: f32;
    var x_6: vec3<f32>;

    a_5 = a_4;
    t_1 = t;
    let _e41 = a_5;
    let _e46 = a_5;
    let _e51 = a_5;
    x_6 = vec3<f32>((1.42f * sin(_e41)), (0.738f * sin((2f * _e46))), (0.86f * cos(_e51)));
    let _e56 = x_6;
    let _e59 = t_1;
    let _e66 = rot(((0.29f * sin((_e59 * 0.4f))) + 0.04f));
    let _e67 = x_6;
    let _e69 = (_e66 * _e67.xy);
    x_6.x = _e69.x;
    x_6.y = _e69.y;
    let _e74 = x_6;
    let _e77 = t_1;
    let _e84 = rot((0.4f * sin(((_e77 * 0.28f) - 0.62f))));
    let _e85 = x_6;
    let _e87 = (_e84 * _e85.xz);
    x_6.x = _e87.x;
    x_6.z = _e87.y;
    let _e92 = x_6;
    let _e95 = t_1;
    let _e100 = rot((0.21f * cos((_e95 * 0.32f))));
    let _e101 = x_6;
    let _e103 = (_e100 * _e101.yz);
    x_6.y = _e103.x;
    x_6.z = _e103.y;
    let _e108 = x_6;
    return _e108;
}

fn pathLight(d_1: vec3<f32>, a_6: vec3<f32>, b: vec3<f32>, t_2: f32, u: f32, kick: f32, px: f32) -> vec3<f32> {
    var d_2: vec3<f32>;
    var a_7: vec3<f32>;
    var b_1: vec3<f32>;
    var t_3: f32;
    var u_1: f32;
    var kick_1: f32;
    var px_1: f32;
    var e: vec3<f32>;
    var x_7: f32;
    var y: f32;
    var m_1: f32;
    var pos_1: vec3<f32>;
    var z: f32;
    var normal: vec3<f32>;
    var delta_1: vec3<f32>;
    var width: f32;
    var transverse: f32;
    var r: f32;
    var aa: f32;
    var l: f32;
    var ridge: f32;
    var side: f32;
    var align: f32;
    var interference: f32;
    var thread: f32;
    var etch: f32;
    var current: f32;
    var hot: f32;
    var rose: vec3<f32> = vec3<f32>(0.99f, 0.231f, 0.093f);
    var cyan: vec3<f32> = vec3<f32>(0.08f, 0.81f, 0.94f);
    var hue_2: vec3<f32>;
    var c_5: vec3<f32>;

    d_2 = d_1;
    a_7 = a_6;
    b_1 = b;
    t_3 = t_2;
    u_1 = u;
    kick_1 = kick;
    px_1 = px;
    let _e50 = b_1;
    let _e51 = a_7;
    e = (_e50 - _e51);
    let _e54 = a_7;
    let _e55 = d_2;
    x_7 = dot(_e54, _e55);
    let _e58 = e;
    let _e59 = d_2;
    y = dot(_e58, _e59);
    let _e62 = x_7;
    let _e63 = y;
    let _e65 = e;
    let _e66 = a_7;
    let _e70 = e;
    let _e71 = e;
    let _e73 = y;
    let _e74 = y;
    let _e79 = sat((((_e62 * _e63) - dot(_e65, _e66)) / max(0.000001f, (dot(_e70, _e71) - (_e73 * _e74)))));
    m_1 = _e79;
    let _e81 = a_7;
    let _e82 = e;
    let _e83 = m_1;
    pos_1 = (_e81 + (_e82 * _e83));
    let _e87 = pos_1;
    let _e88 = d_2;
    z = dot(_e87, _e88);
    let _e91 = z;
    if (_e91 < 0.065f) {
        return vec3(0f);
    }
    let _e96 = d_2;
    let _e97 = e;
    normal = cross(_e96, _e97);
    let _e100 = normal;
    let _e102 = normal;
    let _e103 = normal;
    normal = (_e100 * inverseSqrt(max(0.0000001f, dot(_e102, _e103))));
    let _e108 = pos_1;
    let _e109 = d_2;
    let _e110 = z;
    delta_1 = (_e108 - (_e109 * _e110));
    let _e116 = u_1;
    let _e120 = t_3;
    width = (0.084f + (0.052f * abs(cos(((_e116 * 2.7f) + (0.17f * _e120))))));
    let _e128 = delta_1;
    let _e129 = normal;
    transverse = dot(_e128, _e129);
    let _e132 = delta_1;
    r = length(_e132);
    let _e136 = px_1;
    let _e137 = z;
    aa = max(0.0006f, ((_e136 * _e137) * 0.65f));
    let _e143 = u_1;
    let _e144 = kick_1;
    let _e145 = m_1;
    l = ((_e143 + (_e144 * _e145)) / TAU);
    let _e150 = r;
    let _e152 = r;
    let _e154 = width;
    let _e155 = width;
    ridge = exp(((-(_e150) * _e152) / ((_e154 * _e155) * 1.14f)));
    let _e162 = transverse;
    let _e163 = width;
    side = (_e162 / _e163);
    let _e167 = delta_1;
    let _e168 = delta_1;
    let _e170 = transverse;
    let _e171 = sq(_e170);
    let _e175 = width;
    let _e178 = sq((_e175 * 0.75f));
    align = exp((-(max(0f, (dot(_e167, _e168) - _e171))) / _e178));
    let _e182 = side;
    let _e185 = l;
    let _e190 = t_3;
    interference = sin((((_e182 * 67f) + (_e185 * 65f)) - (2.17f * _e190)));
    let _e197 = side;
    let _e199 = u_1;
    let _e201 = t_3;
    let _e211 = sq(((_e197 - (sin(((2f * _e199) + (_e201 * 0.76f))) * 0.56f)) * 21f));
    thread = (1f / (1f + _e211));
    let _e217 = l;
    let _e224 = sat((0.5f + (0.5f * cos(((_e217 * TAU) * 128f)))));
    etch = pow(_e224, 6f);
    let _e230 = l;
    let _e235 = t_3;
    current = (0.5f + (0.5f * cos((((_e230 * TAU) * 3f) - (1.68f * _e235)))));
    let _e242 = current;
    hot = pow(_e242, 19f);
    let _e256 = rose;
    let _e257 = cyan;
    let _e260 = u_1;
    let _e261 = kick_1;
    let _e262 = m_1;
    let _e267 = t_3;
    let _e272 = side;
    hue_2 = mix(_e256, _e257, vec3((0.5f + (0.5f * cos(((((_e260 + (_e261 * _e262)) * 2f) - (_e267 * 0.32f)) + (0.88f * _e272)))))));
    let _e281 = hue_2;
    let _e284 = r;
    let _e285 = r;
    let _e292 = ridge;
    c_5 = (_e281 * ((0.004f / (0.019f + ((_e284 * _e285) * 5f))) + (0.16f * _e292)));
    let _e297 = c_5;
    let _e298 = hue_2;
    let _e299 = ridge;
    let _e302 = interference;
    let _e305 = thread;
    let _e309 = etch;
    let _e313 = align;
    c_5 = (_e297 + (((_e298 * _e299) * (((0.083f * _e302) + (0.52f * _e305)) + (0.33f * _e309))) * _e313));
    let _e316 = c_5;
    let _e317 = hue_2;
    let _e327 = hot;
    let _e331 = r;
    let _e334 = aa;
    let _e341 = aa;
    c_5 = (_e316 + (((mix(_e317, vec3<f32>(0.95f, 0.88f, 0.69f), vec3(0.55f)) * (0.42f + (0.8f * _e327))) * exp((-(_e331) / (0.006f + _e334)))) * (0.016f / (0.012f + _e341))));
    let _e346 = c_5;
    let _e347 = hue_2;
    let _e348 = r;
    let _e349 = width;
    let _e356 = aa;
    let _e363 = align;
    c_5 = (_e346 + (((_e347 * exp((-(abs((_e348 - (_e349 * 0.93f)))) / (0.004f + _e356)))) * 0.21f) * _e363));
    let _e366 = c_5;
    let _e367 = hue_2;
    let _e368 = ridge;
    let _e370 = hot;
    c_5 = (_e366 + (((_e367 * _e368) * _e370) * 0.81f));
    let _e375 = c_5;
    let _e378 = z;
    return (_e375 * smoothstep(0.065f, 0.25f, _e378));
}

fn timePearl(d_3: vec3<f32>, a_8: vec3<f32>, px_2: f32, sun: vec3<f32>) -> vec3<f32> {
    var d_4: vec3<f32>;
    var a_9: vec3<f32>;
    var px_3: f32;
    var sun_1: vec3<f32>;
    var z_1: f32;
    var e_1: vec3<f32>;
    var r_1: f32;
    var core: f32 = 0.054f;
    var aa_1: f32;
    var star: f32;
    var flare: f32;

    d_4 = d_3;
    a_9 = a_8;
    px_3 = px_2;
    sun_1 = sun;
    let _e44 = a_9;
    let _e45 = d_4;
    z_1 = dot(_e44, _e45);
    let _e48 = z_1;
    if (_e48 < 0.05f) {
        return vec3(0f);
    }
    let _e53 = a_9;
    let _e54 = d_4;
    let _e55 = z_1;
    e_1 = (_e53 - (_e54 * _e55));
    let _e59 = e_1;
    r_1 = length(_e59);
    let _e64 = px_3;
    let _e65 = z_1;
    aa_1 = (_e64 * _e65);
    let _e69 = core;
    let _e70 = aa_1;
    let _e72 = core;
    let _e73 = aa_1;
    let _e75 = r_1;
    star = (1f - smoothstep((_e69 - _e70), (_e72 + _e73), _e75));
    let _e79 = e_1;
    let _e85 = z_1;
    let _e90 = r_1;
    flare = (exp(((-(abs(_e79.y)) * 94f) / (_e85 + 0.1f))) * exp((-(_e90) * 1.9f)));
    let _e101 = star;
    let _e103 = sun_1;
    let _e106 = r_1;
    let _e107 = r_1;
    let _e114 = flare;
    let _e121 = z_1;
    return (((vec3<f32>(1.34f, 1.56f, 1.82f) * _e101) + (_e103 * ((1.3f / (1f + ((_e106 * _e107) * 132f))) + (0.34f * _e114)))) * smoothstep(0.05f, 0.4f, _e121));
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t_4: f32, u_2: f32, px_4: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_5: f32;
    var u_3: f32;
    var px_5: f32;
    var dir_10: vec3<f32>;
    var sky: vec3<f32>;
    var band: f32;
    var clouds: f32;
    var nearBeat: f32;
    var off: vec3<f32>;
    var total: vec3<f32> = vec3(0f);
    var local_1: i32;
    var count: i32;
    var da: f32;
    var a_10: vec3<f32>;
    var i_1: i32 = 0i;
    var v: f32;
    var b_2: vec3<f32>;
    var i_2: i32 = 0i;
    var f_3: f32;
    var v_1: vec3<f32>;
    var power: f32;
    var local_2: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_5 = t_4;
    u_3 = u_2;
    px_5 = px_4;
    let _e46 = rd_1;
    dir_10 = _e46;
    let _e48 = dir_10;
    let _e50 = t_5;
    let _e53 = rot((_e50 * 0.043f));
    let _e54 = dir_10;
    let _e56 = (_e53 * _e54.xy);
    dir_10.x = _e56.x;
    dir_10.y = _e56.y;
    let _e61 = dir_10;
    let _e62 = cosmos(_e61);
    sky = _e62.zxy;
    let _e65 = dir_10;
    let _e71 = fbm3_(((_e65 * 5f) - vec3(3.2f)));
    band = _e71;
    let _e73 = dir_10;
    let _e76 = band;
    let _e81 = fbm3_(((_e73 * 17f) + vec3((_e76 * 7f))));
    clouds = _e81;
    let _e83 = sky;
    let _e91 = band;
    let _e94 = clouds;
    sky = (_e83 + ((vec3<f32>(0.44f, 0.126f, 0.05f) * smoothstep(0.43f, 0.88f, ((0.6f * _e91) + (0.4f * _e94)))) * 0.54f));
    let _e102 = u_3;
    let _e107 = sq(((_e102 - 0.72f) * 5.5f));
    nearBeat = exp(-(_e107));
    let _e112 = nearBeat;
    let _e117 = u_3;
    let _e121 = nearBeat;
    off = vec3<f32>((0.42f * _e112), 0.137f, ((3.54f - (1.42f * _e117)) - (1.43f * _e121)));
    let _e126 = off;
    let _e128 = off;
    let _e130 = helm;
    let _e136 = helm;
    let _e139 = (_e128.xy - ((_e130.xy * vec2<f32>(2.51f, 1.9f)) * _e136.w));
    off.x = _e139.x;
    off.y = _e139.y;
    let _e147 = detail;
    if (_e147 > 0.5f) {
        local_1 = 84i;
    } else {
        local_1 = 60i;
    }
    let _e153 = local_1;
    count = _e153;
    let _e155 = count;
    da = (TAU / f32(_e155));
    let _e160 = t_5;
    let _e161 = knot(0f, _e160);
    let _e162 = off;
    a_10 = (_e161 + _e162);
    loop {
        let _e167 = i_1;
        if !((_e167 < 84i)) {
            break;
        }
        {
            let _e174 = i_1;
            let _e175 = count;
            if (_e174 >= _e175) {
                break;
            }
            let _e177 = i_1;
            let _e179 = da;
            v = (f32(_e177) * _e179);
            let _e182 = off;
            let _e183 = v;
            let _e184 = da;
            let _e186 = t_5;
            let _e187 = knot((_e183 + _e184), _e186);
            b_2 = (_e182 + _e187);
            let _e190 = total;
            let _e191 = rd_1;
            let _e192 = a_10;
            let _e193 = b_2;
            let _e194 = t_5;
            let _e195 = v;
            let _e196 = da;
            let _e197 = px_5;
            let _e198 = pathLight(_e191, _e192, _e193, _e194, _e195, _e196, _e197);
            total = (_e190 + _e198);
            let _e200 = b_2;
            a_10 = _e200;
        }
        continuing {
            let _e171 = i_1;
            i_1 = (_e171 + 1i);
        }
    }
    loop {
        let _e203 = i_2;
        if !((_e203 < 6i)) {
            break;
        }
        {
            let _e210 = i_2;
            f_3 = f32(_e210);
            let _e214 = t_5;
            let _e217 = f_3;
            let _e220 = t_5;
            let _e221 = knot(((0.56f * _e214) - (0.34f * _e217)), _e220);
            let _e222 = off;
            v_1 = (_e221 + _e222);
            let _e227 = f_3;
            power = exp((-0.51f * _e227));
            let _e231 = total;
            let _e232 = rd_1;
            let _e233 = v_1;
            let _e234 = px_5;
            let _e239 = timePearl(_e232, _e233, _e234, vec3<f32>(0.88f, 0.7f, 0.41f));
            let _e240 = power;
            total = (_e231 + (_e239 * _e240));
        }
        continuing {
            let _e207 = i_2;
            i_2 = (_e207 + 1i);
        }
    }
    let _e243 = total;
    let _e244 = detail;
    if (_e244 > 0.5f) {
        local_2 = 0.54f;
    } else {
        local_2 = 0.68f;
    }
    let _e250 = local_2;
    total = (_e243 * _e250);
    let _e252 = sky;
    let _e255 = total;
    let _e258 = total;
    return ((_e252 * 0.94f) + (_e255 / (vec3(1f) + (0.26f * _e258))));
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_6: f32;
    var visiting: bool;
    var local_3: f32;
    var u_4: f32;
    var light_1: vec3<f32>;
    var veil: f32;
    var arrived: bool;
    var local_4: f32;
    var fraction: f32;
    var proximity: f32;
    var sweep: f32;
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
    px_6 = (2f / max(128f, (_e116 * _e117.z)));
    let _e123 = look;
    visiting = (_e123.w > 0.5f);
    let _e128 = visiting;
    if _e128 {
        let _e129 = phase;
        local_3 = _e129;
    } else {
        let _e132 = phase;
        local_3 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_3;
    u_4 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_4;
    let _e142 = u_4;
    let _e143 = px_6;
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
            let _e169 = phase;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase;
                local_4 = (1f - _e175);
            } else {
                let _e177 = phase;
                local_4 = _e177;
            }
            let _e179 = local_4;
            fraction = _e179;
            let _e181 = xy;
            let _e183 = shape_1;
            proximity = (length(_e181) / length(_e183));
            let _e187 = fraction;
            let _e191 = proximity;
            sweep = ((_e187 * 0.96f) - (0.084f * _e191));
            let _e197 = sweep;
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
    phase = _e42.pv_phase;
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