var e={label:`spacetime-string`,vertex:`struct PeriluneUniforms {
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

fn stringRotate(v: vec3<f32>, axis: vec3<f32>, angle: f32) -> vec3<f32> {
    var v_1: vec3<f32>;
    var axis_1: vec3<f32>;
    var angle_1: f32;
    var c_5: f32;
    var s_1: f32;

    v_1 = v;
    axis_1 = axis;
    angle_1 = angle;
    let _e42 = angle_1;
    c_5 = cos(_e42);
    let _e45 = angle_1;
    s_1 = sin(_e45);
    let _e48 = v_1;
    let _e49 = c_5;
    let _e51 = axis_1;
    let _e52 = v_1;
    let _e54 = s_1;
    let _e57 = axis_1;
    let _e58 = axis_1;
    let _e59 = v_1;
    let _e63 = c_5;
    return normalize((((_e48 * _e49) + (cross(_e51, _e52) * _e54)) + ((_e57 * dot(_e58, _e59)) * (1f - _e63))));
}

fn stringStellarKnots(q_2: vec2<f32>, width: f32, nursery: f32) -> vec3<f32> {
    var q_3: vec2<f32>;
    var width_1: f32;
    var nursery_1: f32;
    var seed_1: vec2<f32>;
    var cell: vec2<f32>;
    var mask: f32;
    var gap: vec2<f32>;
    var r: f32;
    var angular: f32;
    var point: f32;
    var dust: f32;
    var color: vec3<f32>;

    q_3 = q_2;
    width_1 = width;
    nursery_1 = nursery;
    let _e42 = q_3;
    seed_1 = (_e42 * 58f);
    let _e46 = seed_1;
    cell = floor(_e46);
    let _e49 = cell;
    let _e53 = hash21_((_e49 + vec2(19.3f)));
    mask = _e53;
    let _e55 = mask;
    if (_e55 < 0.72f) {
        return vec3(0f);
    }
    let _e60 = seed_1;
    let _e64 = cell;
    let _e68 = hash21_((_e64 + vec2(1.7f)));
    let _e69 = cell;
    let _e73 = hash21_((_e69 - vec2(13f)));
    gap = (fract(_e60) - (vec2(0.16f) + (0.68f * vec2<f32>(_e68, _e73))));
    let _e80 = gap;
    r = length(_e80);
    let _e84 = width_1;
    angular = max(0.064f, (_e84 * 29f));
    let _e89 = r;
    let _e90 = angular;
    let _e92 = sq((_e89 / _e90));
    let _e96 = angular;
    point = (exp(-(_e92)) * (0.064f / _e96));
    let _e100 = r;
    dust = exp((-(_e100) * 7f));
    let _e114 = cell;
    let _e118 = hash21_((_e114 + vec2(51f)));
    color = mix(vec3<f32>(1.22f, 0.39f, 0.5f), vec3<f32>(0.71f, 0.86f, 1.37f), vec3(_e118));
    let _e122 = color;
    let _e123 = nursery_1;
    let _e125 = mask;
    let _e126 = sq(_e125);
    let _e129 = point;
    let _e132 = dust;
    return (((_e122 * _e123) * _e126) * ((0.8f * _e129) + (0.24f * _e132)));
}

fn stringGalaxy(ray_2: vec3<f32>, eye: vec3<f32>, t: f32, u: f32, px: f32) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var eye_1: vec3<f32>;
    var t_1: f32;
    var u_1: f32;
    var px_1: f32;
    var pass_: f32;
    var center: vec3<f32>;
    var normal: vec3<f32>;
    var basisA: vec3<f32>;
    var basisB: vec3<f32>;
    var incidence: f32;
    var distance_: f32;
    var peak: vec3<f32>;
    var clouds: f32;
    var clouds2_: f32;
    var trellis: f32;
    var rgb: vec3<f32>;
    var alpha: f32 = 1f;
    var emission: vec3<f32> = vec3(0f);
    var aa: f32;
    var rose: vec3<f32> = vec3<f32>(1.24f, 0.24f, 0.4f);
    var coral: vec3<f32> = vec3<f32>(1.16f, 0.4f, 0.3f);
    var pearl: vec3<f32> = vec3<f32>(1.68f, 1.02f, 0.76f);
    var azure: vec3<f32> = vec3<f32>(0.34f, 0.51f, 0.9f);
    var i_1: i32 = 0i;
    var sheet: f32;
    var height: f32;
    var loc: vec3<f32>;
    var pointOnSheet: vec2<f32>;
    var r_1: f32;
    var az: f32;
    var taper: f32;
    var q_4: vec3<f32>;
    var fluid: f32;
    var fold: f32;
    var intricate: f32;
    var armPhase: f32;
    var arm_1: f32;
    var arc: f32;
    var veining: f32;
    var profile: f32;
    var ring: f32;
    var clinker: f32;
    var nursery_2: f32;
    var gold: f32;
    var core: f32;
    var absorption: f32;
    var pale: f32;
    var tint: vec3<f32>;
    var cloud: vec3<f32>;
    var luminous: vec3<f32>;
    var focal: vec2<f32>;
    var nuclear: f32;
    var aureole: f32;

    ray_3 = ray_2;
    eye_1 = eye;
    t_1 = t;
    u_1 = u;
    px_1 = px;
    let _e46 = u_1;
    let _e51 = sq(((_e46 - 0.53f) / 0.42f));
    pass_ = exp(-(_e51));
    let _e58 = u_1;
    let _e68 = pass_;
    let _e72 = eye_1;
    center = (vec3<f32>((0.031f + (0.19f * sin(((2.4f * _e58) - 1.32f)))), 0.21f, (3.19f - (0.96f * _e68))) - _e72);
    let _e77 = u_1;
    normal = normalize(vec3<f32>((0.39f + (0.13f * _e77)), 0.5f, 0.78f));
    let _e89 = normal;
    basisA = normalize(cross(vec3<f32>(0.1f, 1f, 0f), _e89));
    let _e93 = normal;
    let _e94 = basisA;
    basisB = cross(_e93, _e94);
    let _e97 = normal;
    let _e98 = ray_3;
    incidence = dot(_e97, _e98);
    let _e101 = normal;
    let _e102 = center;
    let _e105 = incidence;
    distance_ = (dot(_e101, _e102) / max(0.035f, _e105));
    let _e109 = distance_;
    let _e110 = ray_3;
    let _e112 = center;
    peak = ((_e109 * _e110) - _e112);
    let _e115 = ray_3;
    let _e123 = fbm3_(((_e115 * 3.8f) + vec3<f32>(12.1f, 3.6f, 4.7f)));
    clouds = _e123;
    let _e125 = ray_3;
    let _e133 = noise3_(((_e125 * 13.1f) + vec3<f32>(10.2f, 9.6f, 3.5f)));
    clouds2_ = _e133;
    let _e137 = ray_3;
    let _e140 = ray_3;
    trellis = exp((-2.2f * abs(((_e137.y - (0.77f * _e140.x)) + 0.26f))));
    let _e151 = ray_3;
    let _e152 = cosmos(_e151);
    let _e158 = clouds;
    let _e159 = sq(_e158);
    let _e161 = trellis;
    let _e168 = clouds2_;
    let _e172 = trellis;
    rgb = (((0.7f * _e152) + ((vec3<f32>(0.19f, 0.035f, 0.15f) * _e159) * _e161)) + (((vec3<f32>(0.14f, 0.053f, 0.098f) * pow(_e168, 3f)) * _e172) * 0.54f));
    let _e178 = incidence;
    let _e181 = peak;
    if ((_e178 <= 0.035f) || (length(_e181) > 3.35f)) {
        let _e186 = rgb;
        return _e186;
    }
    let _e192 = px_1;
    let _e193 = distance_;
    aa = (_e192 * _e193);
    loop {
        let _e218 = i_1;
        if !((_e218 < 6i)) {
            break;
        }
        {
            let _e225 = i_1;
            sheet = (f32(_e225) - 2.5f);
            let _e230 = sheet;
            height = (_e230 * 0.084f);
            let _e234 = ray_3;
            let _e235 = distance_;
            let _e236 = height;
            let _e237 = incidence;
            let _e241 = center;
            loc = ((_e234 * (_e235 + (_e236 / _e237))) - _e241);
            let _e244 = loc;
            let _e245 = basisA;
            let _e247 = loc;
            let _e248 = basisB;
            pointOnSheet = vec2<f32>(dot(_e244, _e245), dot(_e247, _e248));
            let _e254 = t_1;
            let _e257 = rot((0.43f - (0.021f * _e254)));
            let _e258 = pointOnSheet;
            pointOnSheet = ((_e257 * _e258) / vec2(1.64f));
            let _e263 = pointOnSheet;
            r_1 = length((_e263 * vec2<f32>(0.93f, 1.1f)));
            let _e270 = pointOnSheet;
            let _e274 = pointOnSheet;
            az = atan2((_e270.y + 0.000001f), _e274.x);
            let _e281 = r_1;
            taper = (1f - smoothstep(0.83f, 1.32f, _e281));
            let _e285 = taper;
            if (_e285 < 0.001f) {
                continue;
            }
            let _e288 = pointOnSheet;
            let _e289 = height;
            q_4 = vec3<f32>(_e288.x, _e288.y, (_e289 * 2.7f));
            let _e296 = q_4;
            let _e304 = fbm3_(((_e296 * 7f) + vec3<f32>(3.6f, 1.9f, 0f)));
            fluid = _e304;
            let _e306 = q_4;
            let _e315 = fluid;
            let _e319 = noise3_((((_e306 * 17f) + vec3<f32>(7.1f, 8.9f, 4.1f)) + vec3((2.7f * _e315))));
            fold = _e319;
            let _e321 = q_4;
            let _e330 = fold;
            let _e334 = noise3_((((_e321 * 47f) + vec3<f32>(29.1f, 75.6f, 15.1f)) + vec3((3f * _e330))));
            intricate = _e334;
            let _e337 = az;
            let _e340 = r_1;
            let _e347 = fluid;
            let _e354 = az;
            let _e357 = r_1;
            armPhase = ((((2f * _e337) + (5.2f * log((_e340 + 0.146f)))) + (2.1f * (_e347 - 0.5f))) + (0.53f * sin(((3f * _e354) - (3.9f * _e357)))));
            let _e366 = armPhase;
            arm_1 = pow((0.5f + (0.5f * cos(_e366))), 2.45f);
            let _e377 = az;
            let _e381 = r_1;
            let _e385 = fold;
            arc = pow((0.5f + (0.5f * cos((((0.74f + (3f * _e377)) + (7.4f * _e381)) + (2.5f * _e385))))), 3.3f);
            let _e396 = armPhase;
            let _e400 = fold;
            veining = pow((0.5f + (0.5f * cos(((_e396 - 0.52f) + (1.75f * (_e400 - 0.5f)))))), 5.2f);
            let _e411 = sheet;
            let _e414 = r_1;
            let _e417 = sq((_e411 / mix(1.25f, 2.8f, _e414)));
            profile = exp(-(_e417));
            let _e423 = r_1;
            let _e428 = r_1;
            ring = (exp((-1.35f * _e423)) * smoothstep(0.05f, 0.26f, _e428));
            let _e435 = fluid;
            let _e438 = fold;
            let _e442 = intricate;
            clinker = smoothstep(0.24f, 0.77f, (((0.39f * _e435) + (0.53f * _e438)) + (0.36f * _e442)));
            let _e447 = arm_1;
            let _e450 = clinker;
            let _e455 = arc;
            let _e457 = fluid;
            nursery_2 = ((_e447 * (0.28f + (1.01f * _e450))) + ((0.25f * _e455) * _e457));
            let _e463 = pointOnSheet;
            let _e473 = sheet;
            let _e475 = sheet;
            gold = (exp((-10.8f * length((_e463 * vec2<f32>(0.81f, 1.5f))))) * exp(((-0.28f * _e473) * _e475)));
            let _e480 = r_1;
            let _e483 = sq((_e480 / 0.056f));
            let _e486 = sheet;
            let _e488 = sheet;
            core = exp((-(_e483) - ((0.31f * _e486) * _e488)));
            let _e493 = ring;
            let _e496 = veining;
            let _e500 = arm_1;
            let _e504 = fold;
            let _e505 = sq(_e504);
            let _e509 = clinker;
            absorption = (((_e493 * ((0.17f + (0.53f * _e496)) + (0.29f * _e500))) * _e505) * (1.24f - (0.6f * _e509)));
            let _e517 = fluid;
            let _e520 = intricate;
            let _e526 = arm_1;
            pale = (smoothstep(0.58f, 0.86f, ((0.51f * _e517) + (0.59f * _e520))) * (0.31f + (0.6f * _e526)));
            let _e531 = rose;
            let _e532 = coral;
            let _e535 = fluid;
            tint = mix(_e531, _e532, vec3(smoothstep(0.26f, 0.79f, _e535)));
            let _e540 = ring;
            let _e541 = tint;
            let _e542 = nursery_2;
            let _e546 = intricate;
            let _e550 = azure;
            let _e551 = pale;
            let _e560 = fluid;
            cloud = (_e540 * ((((_e541 * _e542) * (0.28f + (0.36f * _e546))) + ((_e550 * _e551) * 0.37f)) + ((vec3<f32>(0.34f, 0.1f, 0.25f) * _e560) * 0.16f)));
            let _e567 = cloud;
            let _e568 = profile;
            let _e570 = taper;
            let _e572 = pearl;
            let _e574 = gold;
            let _e577 = core;
            luminous = (((_e567 * _e568) * _e570) + (_e572 * ((0.33f * _e574) + (0.45f * _e577))));
            let _e583 = i_1;
            let _e586 = i_1;
            if ((_e583 == 2i) || (_e586 == 3i)) {
                {
                    let _e590 = luminous;
                    let _e591 = pointOnSheet;
                    let _e592 = aa;
                    let _e593 = taper;
                    let _e594 = ring;
                    let _e596 = nursery_2;
                    let _e598 = stringStellarKnots(_e591, _e592, ((_e593 * _e594) * _e596));
                    luminous = (_e590 + (_e598 * 0.81f));
                }
            }
            let _e602 = emission;
            let _e603 = luminous;
            let _e604 = alpha;
            emission = (_e602 + ((_e603 * _e604) * 0.65f));
            let _e609 = alpha;
            let _e610 = absorption;
            let _e612 = profile;
            alpha = (_e609 * exp((-(_e610) * _e612)));
        }
        continuing {
            let _e222 = i_1;
            i_1 = (_e222 + 1i);
        }
    }
    let _e616 = peak;
    let _e617 = basisA;
    let _e619 = peak;
    let _e620 = basisB;
    focal = vec2<f32>(dot(_e616, _e617), dot(_e619, _e620));
    let _e624 = focal;
    let _e632 = sq((length((_e624 * vec2<f32>(1f, 1.35f))) / 0.08f));
    nuclear = exp(-(_e632));
    let _e636 = focal;
    aureole = exp((-(length(_e636)) / 0.22f));
    let _e643 = rgb;
    let _e644 = alpha;
    let _e646 = emission;
    let _e648 = pearl;
    let _e650 = aureole;
    let _e653 = nuclear;
    return (((_e643 * _e644) + _e646) + (_e648 * ((0.47f * _e650) + (0.91f * _e653))));
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t_2: f32, u_2: f32, px_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_3: f32;
    var u_3: f32;
    var px_3: f32;
    var axis_2: vec3<f32>;
    var side: vec3<f32>;
    var slip: f32;
    var proximity: f32;
    var eye_2: vec3<f32>;
    var point_1: vec3<f32>;
    var plane: vec3<f32>;
    var cut: f32;
    var measure: f32;
    var spread: f32;
    var cone: f32;
    var local_1: f32;
    var stepSign: f32;
    var ray_4: vec3<f32>;
    var rgb_1: vec3<f32>;
    var adjacent: vec3<f32>;
    var facing: vec3<f32>;
    var base: vec3<f32>;
    var depth: f32;
    var lengthwise: f32;
    var tensile: f32;
    var twists: f32;
    var exposure: f32;
    var thread: f32;
    var glow: f32;
    var glimmer: f32;
    var white: vec3<f32> = vec3<f32>(1.34f, 0.99f, 0.87f);
    var ember: vec3<f32> = vec3<f32>(0.78f, 0.16f, 0.37f);

    rd_1 = rd;
    p_15 = p_14;
    t_3 = t_2;
    u_3 = u_2;
    px_3 = px_2;
    let _e48 = u_3;
    axis_2 = normalize(vec3<f32>((0.48f - (0.13f * _e48)), 0.87f, 0.15f));
    let _e56 = axis_2;
    let _e58 = axis_2;
    side = normalize(vec3<f32>(_e56.y, -(_e58.x), 0f));
    let _e70 = u_3;
    slip = (mix(-0.3f, 0.3f, smoothstep(0.07f, 0.9f, _e70)) - 0.023f);
    let _e76 = u_3;
    let _e81 = sq(((_e76 - 0.51f) / 0.24f));
    proximity = exp(-(_e81));
    let _e85 = helm;
    let _e88 = helm;
    let _e91 = (_e85.xy * (0.88f * _e88.w));
    eye_2 = vec3<f32>(_e91.x, _e91.y, 0f);
    let _e101 = slip;
    let _e102 = side;
    let _e107 = proximity;
    let _e111 = eye_2;
    point_1 = (((vec3<f32>(0f, 0f, 1f) + (_e101 * _e102)) * (2.21f - (1.44f * _e107))) - _e111);
    let _e114 = axis_2;
    let _e115 = point_1;
    plane = normalize(cross(_e114, _e115));
    let _e119 = rd_1;
    let _e120 = plane;
    cut = dot(_e119, _e120);
    let _e125 = px_3;
    measure = max(0.0012f, (0.6f * _e125));
    let _e131 = proximity;
    spread = (0.183f + (0.074f * _e131));
    let _e135 = spread;
    let _e139 = rd_1;
    let _e140 = point_1;
    cone = (_e135 * smoothstep(-0.4f, 0.45f, dot(_e139, normalize(_e140))));
    let _e146 = cut;
    if (_e146 > 0f) {
        local_1 = -1f;
    } else {
        local_1 = 1f;
    }
    let _e153 = local_1;
    stepSign = _e153;
    let _e155 = rd_1;
    let _e156 = axis_2;
    let _e157 = stepSign;
    let _e158 = cone;
    let _e160 = stringRotate(_e155, _e156, (_e157 * _e158));
    ray_4 = _e160;
    let _e162 = ray_4;
    let _e163 = eye_2;
    let _e164 = t_3;
    let _e165 = u_3;
    let _e166 = px_3;
    let _e167 = stringGalaxy(_e162, _e163, _e164, _e165, _e166);
    rgb_1 = _e167;
    let _e169 = cut;
    let _e171 = measure;
    if (abs(_e169) < _e171) {
        {
            let _e173 = rd_1;
            let _e174 = axis_2;
            let _e175 = stepSign;
            let _e177 = cone;
            let _e179 = stringRotate(_e173, _e174, (-(_e175) * _e177));
            adjacent = _e179;
            let _e181 = adjacent;
            let _e182 = eye_2;
            let _e183 = t_3;
            let _e184 = u_3;
            let _e185 = px_3;
            let _e186 = stringGalaxy(_e181, _e182, _e183, _e184, _e185);
            let _e187 = rgb_1;
            let _e191 = measure;
            let _e192 = cut;
            rgb_1 = mix(_e186, _e187, vec3((0.5f + (0.5f * smoothstep(0f, _e191, abs(_e192))))));
        }
    }
    let _e199 = rd_1;
    let _e200 = axis_2;
    let _e201 = rd_1;
    let _e202 = axis_2;
    facing = (_e199 - (_e200 * dot(_e201, _e202)));
    let _e207 = point_1;
    let _e208 = axis_2;
    let _e209 = point_1;
    let _e210 = axis_2;
    base = (_e207 - (_e208 * dot(_e209, _e210)));
    let _e215 = base;
    let _e216 = facing;
    let _e219 = facing;
    let _e220 = facing;
    depth = (dot(_e215, _e216) / max(0.0001f, dot(_e219, _e220)));
    let _e225 = depth;
    let _e226 = rd_1;
    let _e227 = axis_2;
    let _e230 = point_1;
    let _e231 = axis_2;
    lengthwise = ((_e225 * dot(_e226, _e227)) - dot(_e230, _e231));
    let _e235 = lengthwise;
    let _e241 = t_3;
    let _e244 = noise2_(vec2<f32>(((_e235 * 10.1f) + 4.3f), (0.11f * _e241)));
    tensile = _e244;
    let _e248 = lengthwise;
    let _e252 = tensile;
    let _e256 = t_3;
    twists = (0.5f + (0.5f * sin((((_e248 * 27.1f) + (3.4f * _e252)) - (0.25f * _e256)))));
    let _e265 = depth;
    let _e269 = lengthwise;
    exposure = (smoothstep(0.12f, 0.43f, _e265) * exp((-0.12f * abs(_e269))));
    let _e275 = cut;
    let _e278 = measure;
    thread = exp((-(abs(_e275)) / _e278));
    let _e282 = cut;
    let _e287 = proximity;
    glow = exp((-(abs(_e282)) / (0.018f + (0.012f * _e287))));
    let _e295 = tensile;
    let _e299 = twists;
    glimmer = (smoothstep(0.64f, 0.89f, _e295) * (0.64f + (0.36f * _e299)));
    let _e314 = rgb_1;
    let _e315 = exposure;
    let _e316 = white;
    let _e317 = thread;
    let _e321 = glimmer;
    let _e325 = ember;
    let _e326 = glow;
    let _e330 = tensile;
    rgb_1 = (_e314 + (_e315 * (((_e316 * _e317) * (0.63f + (0.83f * _e321))) + ((_e325 * _e326) * (0.16f + (0.23f * _e330))))));
    let _e337 = rgb_1;
    return _e337;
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
    var proximity_1: f32;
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
    px_4 = (2f / max(128f, (_e116 * _e117.z)));
    let _e123 = look;
    visiting = (_e123.w > 0.5f);
    let _e128 = visiting;
    if _e128 {
        let _e129 = phase;
        local_2 = _e129;
    } else {
        let _e132 = phase;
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
            let _e169 = phase;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase;
                local_3 = (1f - _e175);
            } else {
                let _e177 = phase;
                local_3 = _e177;
            }
            let _e179 = local_3;
            fraction = _e179;
            let _e181 = xy;
            let _e183 = shape_1;
            proximity_1 = (length(_e181) / length(_e183));
            let _e187 = fraction;
            let _e191 = proximity_1;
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