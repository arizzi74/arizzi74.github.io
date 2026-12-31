var e={label:`spacetime-compact`,vertex:`struct PeriluneUniforms {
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
var<private> phase_1: f32;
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
    let _e50 = phase_1;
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
    let _e90 = phase_1;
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

fn compactCoordinates(world: vec3<f32>, cell: ptr<function, f32>) -> vec3<f32> {
    var world_1: vec3<f32>;
    var q_2: vec3<f32>;

    world_1 = world;
    let _e39 = world_1;
    (*cell) = floor(((_e39.z / 6.4f) + 0.5f));
    let _e46 = world_1;
    let _e48 = (*cell);
    let _e56 = (*cell);
    let _e63 = (*cell);
    q_2 = (_e46 - vec3<f32>((0.83f * sin(((_e48 * 2.4f) + 0.36f))), (0.44f * cos(((_e56 * 2.1f) + 0.83f))), (_e63 * 6.4f)));
    let _e69 = q_2;
    let _e74 = (*cell);
    let _e79 = rot((0.34f + (0.19f * sin((1.7f * _e74)))));
    let _e80 = q_2;
    let _e82 = (_e79 * _e80.xz);
    q_2.x = _e82.x;
    q_2.z = _e82.y;
    let _e87 = q_2;
    let _e93 = (*cell);
    let _e98 = rot((-0.2f + (0.21f * cos((1.3f * _e93)))));
    let _e99 = q_2;
    let _e101 = (_e98 * _e99.yz);
    q_2.y = _e101.x;
    q_2.z = _e101.y;
    let _e106 = q_2;
    let _e108 = (*cell);
    let _e113 = rot(((_e108 * 1.67f) + 0.24f));
    let _e114 = q_2;
    let _e116 = (_e113 * _e114.xy);
    q_2.x = _e116.x;
    q_2.y = _e116.y;
    let _e121 = q_2;
    return _e121;
}

fn compactShape(q_3: vec3<f32>, slice: vec2<f32>) -> vec2<f32> {
    var q_4: vec3<f32>;
    var slice_1: vec2<f32>;
    var radial: f32;
    var local_1: f32;
    var phase: f32;
    var innerPhase: f32;
    var outerPhase: f32;
    var petal: f32;
    var pleat: f32;
    var fold: f32;
    var innerRadius: f32;
    var innerHeight: f32;
    var section: vec2<f32>;
    var lip: f32;
    var inner: f32;
    var innerLining: f32;
    var local_2: f32;
    var outerPleat: f32;
    var local_3: f32;
    var outerFold: f32;
    var outerRadius: f32;
    var outerHeight: f32;
    var petalSection: vec2<f32>;
    var roll: f32;
    var outer: f32;
    var outerLining: f32;
    var thread: f32;
    var crossing: f32;
    var local_4: vec2<f32>;
    var local_5: vec2<f32>;
    var local_6: vec2<f32>;

    q_4 = q_3;
    slice_1 = slice;
    let _e40 = q_4;
    radial = length(_e40.xy);
    let _e44 = radial;
    let _e47 = q_4;
    if ((_e44 > 3.08f) || (abs(_e47.z) > 1.95f)) {
        let _e53 = radial;
        let _e56 = q_4;
        return vec2<f32>(max((_e53 - 3.02f), (abs(_e56.z) - 1.89f)), 0f);
    }
    let _e65 = q_4;
    let _e67 = q_4;
    let _e69 = q_4;
    if (abs(_e69.x) < 0.000001f) {
        local_1 = 0.000001f;
    } else {
        local_1 = 0f;
    }
    let _e77 = local_1;
    phase = (5f * atan2(_e65.y, (_e67.x + _e77)));
    let _e82 = phase;
    let _e83 = slice_1;
    innerPhase = (_e82 + _e83.x);
    let _e87 = phase;
    let _e88 = slice_1;
    outerPhase = (_e87 - _e88.x);
    let _e92 = innerPhase;
    petal = cos(_e92);
    let _e95 = innerPhase;
    pleat = sin(_e95);
    let _e98 = innerPhase;
    fold = cos(((_e98 * 2f) + 0.8f));
    let _e107 = petal;
    let _e111 = fold;
    innerRadius = ((1.13f + (0.34f * _e107)) + (0.075f * _e111));
    let _e116 = pleat;
    let _e120 = innerPhase;
    innerHeight = ((0.26f * _e116) + (0.15f * sin(((2f * _e120) + 0.6f))));
    let _e128 = innerHeight;
    let _e130 = slice_1;
    innerHeight = (_e128 + (0.2f * _e130.y));
    let _e136 = pleat;
    let _e139 = slice_1;
    let _e142 = rot(((0.8f + (1.45f * _e136)) + _e139.y));
    let _e143 = radial;
    let _e144 = innerRadius;
    let _e146 = q_4;
    let _e148 = innerHeight;
    section = (_e142 * vec2<f32>((_e143 - _e144), (_e146.z - _e148)));
    let _e153 = section;
    let _e161 = petal;
    lip = (length((_e153 * vec2<f32>(0.93f, 1.4f))) - (0.41f + (0.066f * _e161)));
    let _e166 = lip;
    let _e170 = section;
    let _e176 = fold;
    inner = max((abs(_e166) - 0.025f), ((-(_e170.y) - 0.15f) - (0.1f * _e176)));
    let _e181 = lip;
    let _e182 = section;
    let _e187 = fold;
    innerLining = (length(vec2<f32>(_e181, ((_e182.y + 0.15f) + (0.1f * _e187)))) - 0.039f);
    let _e195 = innerLining;
    let _e196 = inner;
    if (_e195 < _e196) {
        let _e198 = innerLining;
        inner = _e198;
    }
    let _e199 = slice_1;
    if (_e199.x == 0f) {
        let _e203 = pleat;
        local_2 = _e203;
    } else {
        let _e204 = outerPhase;
        local_2 = sin(_e204);
    }
    let _e207 = local_2;
    outerPleat = _e207;
    let _e209 = slice_1;
    if (_e209.x == 0f) {
        let _e213 = fold;
        local_3 = _e213;
    } else {
        let _e214 = outerPhase;
        local_3 = cos(((_e214 * 2f) + 0.8f));
    }
    let _e221 = local_3;
    outerFold = _e221;
    let _e225 = outerPhase;
    let _e233 = outerPhase;
    outerRadius = ((1.91f + (0.45f * cos((_e225 - 0.77f)))) + (0.11f * sin((2f * _e233))));
    let _e240 = outerPhase;
    let _e246 = outerPhase;
    outerHeight = ((0.3f * cos((_e240 + 0.34f))) + (0.15f * sin(((_e246 * 2f) - 0.7f))));
    let _e255 = outerHeight;
    let _e257 = slice_1;
    outerHeight = (_e255 - (0.2f * _e257.y));
    let _e264 = outerPhase;
    let _e270 = slice_1;
    let _e273 = rot(((-0.69f + (1.52f * cos((_e264 - 0.4f)))) - _e270.y));
    let _e274 = radial;
    let _e275 = outerRadius;
    let _e277 = q_4;
    let _e279 = outerHeight;
    petalSection = (_e273 * vec2<f32>((_e274 - _e275), (_e277.z - _e279)));
    let _e284 = petalSection;
    let _e292 = outerPleat;
    roll = (length((_e284 * vec2<f32>(1f, 1.43f))) - (0.33f + (0.047f * _e292)));
    let _e297 = roll;
    let _e301 = petalSection;
    let _e306 = outerFold;
    outer = max((abs(_e297) - 0.02f), ((_e301.y - 0.115f) - (0.092f * _e306)));
    let _e311 = roll;
    let _e312 = petalSection;
    let _e317 = outerFold;
    outerLining = (length(vec2<f32>(_e311, ((_e312.y - 0.115f) - (0.092f * _e317)))) - 0.029f);
    let _e325 = outerLining;
    let _e326 = outer;
    if (_e325 < _e326) {
        let _e328 = outerLining;
        outer = _e328;
    }
    let _e329 = radial;
    let _e333 = outerPleat;
    let _e337 = outerFold;
    let _e340 = q_4;
    let _e343 = outerPhase;
    let _e350 = slice_1;
    thread = (length(vec2<f32>((((_e329 - 2.68f) + (0.16f * _e333)) + (0.1f * _e337)), ((_e340.z - (0.64f * sin((_e343 + 0.59f)))) + (0.2f * _e350.y)))) - 0.026f);
    let _e359 = thread;
    let _e360 = radial;
    let _e364 = fold;
    let _e367 = q_4;
    let _e370 = pleat;
    thread = min(_e359, (length(vec2<f32>(((_e360 - 0.44f) - (0.095f * _e364)), (_e367.z + (0.16f * _e370)))) - 0.047f));
    let _e378 = radial;
    let _e382 = innerPhase;
    let _e388 = q_4;
    let _e391 = pleat;
    crossing = (length(vec2<f32>(((_e378 - 0.65f) - (0.18f * cos((_e382 - 0.5f)))), (_e388.z - (0.36f * _e391)))) - 0.033f);
    let _e399 = inner;
    let _e400 = outer;
    let _e401 = thread;
    let _e402 = crossing;
    if (_e399 < min(_e400, min(_e401, _e402))) {
        let _e406 = inner;
        local_6 = vec2<f32>(_e406, 0f);
    } else {
        let _e409 = outer;
        let _e410 = thread;
        let _e411 = crossing;
        if (_e409 < min(_e410, _e411)) {
            let _e414 = outer;
            local_5 = vec2<f32>(_e414, 1f);
        } else {
            let _e417 = thread;
            let _e418 = crossing;
            if (_e417 < _e418) {
                let _e420 = thread;
                local_4 = vec2<f32>(_e420, 2f);
            } else {
                let _e423 = crossing;
                local_4 = vec2<f32>(_e423, 3f);
            }
            let _e427 = local_4;
            local_5 = _e427;
        }
        let _e429 = local_5;
        local_6 = _e429;
    }
    let _e431 = local_6;
    return _e431;
}

fn compactGarden(q_5: vec3<f32>, cell_1: f32, slice_2: vec2<f32>, surface: ptr<function, vec3<f32>>) -> vec2<f32> {
    var q_6: vec3<f32>;
    var cell_2: f32;
    var slice_3: vec2<f32>;
    var primary: vec2<f32>;
    var bud: vec3<f32>;
    var bound: f32;
    var secondary: vec2<f32>;

    q_6 = q_5;
    cell_2 = cell_1;
    slice_3 = slice_2;
    let _e43 = q_6;
    let _e44 = slice_3;
    let _e45 = compactShape(_e43, _e44);
    primary = _e45;
    let _e47 = q_6;
    (*surface) = _e47;
    let _e48 = q_6;
    let _e52 = cell_2;
    bud = ((_e48 - vec3<f32>((-3.18f + (0.19f * sin(_e52))), 1.17f, 0.71f)) / vec3(0.37f));
    let _e64 = bud;
    let _e69 = bud;
    bound = (max((length(_e64.xy) - 3.08f), (abs(_e69.z) - 1.95f)) * 0.37f);
    let _e78 = bound;
    let _e79 = primary;
    if (_e78 < _e79.x) {
        {
            let _e82 = bud;
            let _e84 = cell_2;
            let _e87 = rot((_e84 + 0.76f));
            let _e88 = bud;
            let _e90 = (_e87 * _e88.xy);
            bud.x = _e90.x;
            bud.y = _e90.y;
            let _e95 = bud;
            let _e98 = rot(0.39f);
            let _e99 = bud;
            let _e101 = (_e98 * _e99.yz);
            bud.y = _e101.x;
            bud.z = _e101.y;
            let _e106 = bud;
            let _e107 = slice_3;
            let _e108 = compactShape(_e106, _e107);
            secondary = _e108;
            let _e111 = secondary;
            secondary.x = (_e111.x * 0.37f);
            let _e115 = secondary;
            let _e117 = primary;
            if (_e115.x < _e117.x) {
                {
                    let _e120 = bud;
                    (*surface) = _e120;
                    let _e121 = secondary;
                    return _e121;
                }
            }
        }
    }
    let _e122 = primary;
    return _e122;
}

fn compactDistance(world_2: vec3<f32>, slice_4: vec2<f32>) -> f32 {
    var world_3: vec3<f32>;
    var slice_5: vec2<f32>;
    var cell_3: f32;
    var surface_1: vec3<f32>;
    var q_7: vec3<f32>;

    world_3 = world_2;
    slice_5 = slice_4;
    let _e42 = world_3;
    let _e45 = compactCoordinates(_e42, (&cell_3));
    q_7 = _e45;
    let _e47 = q_7;
    let _e48 = cell_3;
    let _e49 = slice_5;
    let _e52 = compactGarden(_e47, _e48, _e49, (&surface_1));
    return _e52.x;
}

fn compactNormal(point: vec3<f32>, slice_6: vec2<f32>) -> vec3<f32> {
    var point_1: vec3<f32>;
    var slice_7: vec2<f32>;
    var e: vec2<f32> = vec2<f32>(0.0036f, -0.0036f);

    point_1 = point;
    slice_7 = slice_6;
    let _e47 = e;
    let _e49 = point_1;
    let _e50 = e;
    let _e53 = slice_7;
    let _e54 = compactDistance((_e49 + _e50.xyy), _e53);
    let _e57 = e;
    let _e59 = point_1;
    let _e60 = e;
    let _e63 = slice_7;
    let _e64 = compactDistance((_e59 + _e60.yyx), _e63);
    let _e67 = e;
    let _e69 = point_1;
    let _e70 = e;
    let _e73 = slice_7;
    let _e74 = compactDistance((_e69 + _e70.yxy), _e73);
    let _e77 = e;
    let _e79 = point_1;
    let _e80 = e;
    let _e83 = slice_7;
    let _e84 = compactDistance((_e79 + _e80.xxx), _e83);
    return normalize(((((vec3(0.000001f) + (_e47.xyy * _e54)) + (_e57.yyx * _e64)) + (_e67.yxy * _e74)) + (_e77.xxx * _e84)));
}

fn compactLight(point_2: vec3<f32>, q_8: vec3<f32>, ray_2: vec3<f32>, cell_4: f32, material: f32, distanceAlongRay: f32, px: f32, slice_8: vec2<f32>, opacity: ptr<function, f32>) -> vec3<f32> {
    var point_3: vec3<f32>;
    var q_9: vec3<f32>;
    var ray_3: vec3<f32>;
    var cell_5: f32;
    var material_1: f32;
    var distanceAlongRay_1: f32;
    var px_1: f32;
    var slice_9: vec2<f32>;
    var normal: vec3<f32>;
    var facing: f32;
    var fresnel: f32;
    var key: vec3<f32> = vec3<f32>(-0.4462695f, 0.73025924f, -0.5172669f);
    var fill: vec3<f32> = vec3<f32>(0.809272f, 0.38964948f, 0.43960455f);
    var reflected: vec3<f32>;
    var diffuse: f32;
    var pearl: f32;
    var prism: f32;
    var wave: f32;
    var local_7: f32;
    var angle: f32;
    var local_8: f32;
    var weave: f32;
    var ripples: f32;
    var carved: f32;
    var veins: f32;
    var aqua: vec3<f32>;
    var wine: vec3<f32>;
    var gold: vec3<f32>;
    var hue_2: f32;
    var local_9: vec3<f32>;
    var tint: vec3<f32>;
    var local_10: vec3<f32>;
    var color: vec3<f32>;

    point_3 = point_2;
    q_9 = q_8;
    ray_3 = ray_2;
    cell_5 = cell_4;
    material_1 = material;
    distanceAlongRay_1 = distanceAlongRay;
    px_1 = px;
    slice_9 = slice_8;
    let _e53 = point_3;
    let _e54 = slice_9;
    let _e55 = compactNormal(_e53, _e54);
    normal = _e55;
    let _e57 = normal;
    let _e58 = ray_3;
    if (dot(_e57, _e58) > 0f) {
        let _e62 = normal;
        normal = (_e62 * -1f);
    }
    let _e66 = normal;
    let _e67 = ray_3;
    let _e70 = sat(-(dot(_e66, _e67)));
    facing = _e70;
    let _e75 = facing;
    fresnel = (0.14f + (0.86f * pow((1f - _e75), 3f)));
    let _e104 = ray_3;
    let _e105 = normal;
    reflected = reflect(_e104, _e105);
    let _e108 = normal;
    let _e109 = key;
    let _e115 = sat(((dot(_e108, _e109) * 0.55f) + 0.45f));
    diffuse = _e115;
    let _e117 = reflected;
    let _e118 = key;
    let _e120 = sat(dot(_e117, _e118));
    pearl = pow(_e120, 11f);
    let _e124 = reflected;
    let _e125 = fill;
    let _e127 = sat(dot(_e124, _e125));
    prism = pow(_e127, 6f);
    let _e131 = q_9;
    let _e142 = fbm3_(((_e131 * vec3<f32>(2.2f, 2.4f, 3.7f)) + vec3<f32>(1.3f, 0.7f, 0.4f)));
    wave = _e142;
    let _e144 = q_9;
    let _e146 = q_9;
    let _e148 = q_9;
    if (abs(_e148.x) < 0.000001f) {
        local_7 = 0.000001f;
    } else {
        local_7 = 0f;
    }
    let _e156 = local_7;
    angle = atan2(_e144.y, (_e146.x + _e156));
    let _e160 = material_1;
    let _e163 = material_1;
    if ((_e160 < 0.5f) || (_e163 > 2.5f)) {
        let _e167 = slice_9;
        local_8 = _e167.x;
    } else {
        let _e169 = slice_9;
        local_8 = -(_e169.x);
    }
    let _e173 = local_8;
    weave = _e173;
    let _e177 = q_9;
    let _e182 = angle;
    let _e185 = wave;
    let _e189 = weave;
    ripples = (0.5f + (0.5f * sin(((((_e177.z * 17f) + (5f * _e182)) + (_e185 * 3.7f)) + _e189))));
    let _e199 = ripples;
    let _e204 = wave;
    carved = (mix(0.73f, 1.2f, smoothstep(0.12f, 0.88f, _e199)) * (0.69f + (0.61f * _e204)));
    let _e211 = ripples;
    let _e216 = px_1;
    let _e217 = distanceAlongRay_1;
    veins = (smoothstep(0.88f, 0.99f, _e211) * (1f - smoothstep(0.012f, 0.075f, (_e216 * _e217))));
    let _e223 = carved;
    let _e227 = px_1;
    let _e228 = distanceAlongRay_1;
    carved = mix(_e223, 1f, smoothstep(0.014f, 0.085f, (_e227 * _e228)));
    let _e242 = wave;
    let _e245 = sat((0.25f + (0.96f * _e242)));
    aqua = mix(vec3<f32>(0.023f, 0.26f, 0.43f), vec3<f32>(0.27f, 1f, 0.88f), vec3(_e245));
    let _e257 = wave;
    wine = mix(vec3<f32>(0.36f, 0.061f, 0.31f), vec3<f32>(0.97f, 0.44f, 0.6f), vec3(_e257));
    let _e269 = wave;
    gold = mix(vec3<f32>(0.55f, 0.23f, 0.36f), vec3<f32>(1f, 0.71f, 0.34f), vec3(_e269));
    let _e276 = angle;
    let _e279 = q_9;
    let _e284 = cell_5;
    let _e287 = weave;
    hue_2 = (0.5f + (0.5f * sin(((((5f * _e276) + (5f * _e279.z)) + (0.61f * _e284)) + _e287))));
    let _e293 = material_1;
    if (_e293 < 0.5f) {
        let _e296 = aqua;
        let _e297 = wine;
        let _e299 = hue_2;
        local_9 = mix(_e296, _e297, vec3((0.62f * _e299)));
    } else {
        let _e303 = wine;
        let _e304 = gold;
        let _e306 = hue_2;
        local_9 = mix(_e303, _e304, vec3((0.67f * _e306)));
    }
    let _e311 = local_9;
    tint = _e311;
    let _e313 = material_1;
    if (_e313 > 1.5f) {
        let _e316 = material_1;
        if (_e316 > 2.5f) {
            let _e319 = aqua;
            local_10 = _e319;
        } else {
            let _e320 = gold;
            let _e325 = hue_2;
            local_10 = mix(_e320, vec3<f32>(0.8f, 0.57f, 1f), vec3(_e325));
        }
        let _e329 = local_10;
        tint = _e329;
    }
    let _e330 = tint;
    let _e331 = carved;
    let _e335 = diffuse;
    let _e339 = fresnel;
    color = ((_e330 * _e331) * ((0.35f + (0.8f * _e335)) + (0.54f * _e339)));
    let _e344 = color;
    let _e350 = pearl;
    let _e352 = fresnel;
    color = (_e344 + (vec3<f32>(0.87f, 0.94f, 1f) * ((0.92f * _e350) + (_e352 * 0.22f))));
    let _e358 = color;
    let _e369 = prism;
    color = (_e358 + (vec3<f32>(0.168f, 0.312f, 0.372f) * _e369));
    let _e372 = color;
    let _e374 = tint;
    let _e381 = veins;
    let _e385 = fresnel;
    color = (_e372 + ((((0.37f * _e374) + vec3<f32>(0.09f, 0.12f, 0.16f)) * _e381) * (0.45f + (0.55f * _e385))));
    let _e390 = material_1;
    if (_e390 > 1.5f) {
        let _e393 = color;
        let _e394 = tint;
        color = (_e393 + (_e394 * 0.42f));
    }
    let _e400 = fresnel;
    let _e405 = material_1;
    (*opacity) = mix((0.43f + (0.43f * _e400)), 0.73f, step(1.5f, _e405));
    let _e408 = (*opacity);
    let _e411 = distanceAlongRay_1;
    (*opacity) = (_e408 * smoothstep(0.035f, 0.4f, _e411));
    let _e414 = color;
    return _e414;
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t: f32, u: f32, px_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_1: f32;
    var u_1: f32;
    var px_3: f32;
    var ro: vec3<f32>;
    var bank: mat2x2<f32>;
    var yaw: mat2x2<f32>;
    var slice_10: vec2<f32> = vec2(0f);
    var lateral: vec3<f32>;
    var backdrop: vec3<f32>;
    var cloud: f32;
    var color_1: vec3<f32> = vec3(0f);
    var pass_: f32 = 1f;
    var trace: f32 = 0.048f;
    var previous: f32 = 0.048f;
    var local_11: i32;
    var marchCount: i32;
    var i_1: i32 = 0i;
    var cell_6: f32;
    var point_4: vec3<f32>;
    var q_10: vec3<f32>;
    var surface_2: vec3<f32>;
    var shape_1: vec2<f32>;
    var width: f32;
    var contact: f32;
    var first: f32;
    var last: f32;
    var j: i32;
    var between: f32;
    var opacity_1: f32;
    var shade: vec3<f32>;
    var haze: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_1 = t;
    u_1 = u;
    px_3 = px_2;
    let _e49 = u_1;
    let _e58 = u_1;
    let _e68 = u_1;
    ro = vec3<f32>((0.3f + (0.46f * sin((5.9f * _e49)))), (-0.12f + (0.25f * sin(((8.1f * _e58) - 0.2f)))), (-4.1f + (29f * _e68)));
    let _e77 = u_1;
    let _e82 = rot((-0.09f + (0.24f * sin((4.5f * _e77)))));
    bank = _e82;
    let _e86 = u_1;
    let _e90 = rot((0.074f * sin((6.7f * _e86))));
    yaw = _e90;
    let _e92 = rd_1;
    let _e94 = bank;
    let _e95 = rd_1;
    let _e97 = (_e94 * _e95.xy);
    rd_1.x = _e97.x;
    rd_1.y = _e97.y;
    let _e102 = rd_1;
    let _e104 = yaw;
    let _e105 = rd_1;
    let _e107 = (_e104 * _e105.xz);
    rd_1.x = _e107.x;
    rd_1.z = _e107.y;
    let _e115 = helm;
    if (_e115.w > 0.5f) {
        {
            let _e119 = helm;
            let _e124 = (_e119.xy * vec2<f32>(4.4f, 3.8f));
            lateral = vec3<f32>(_e124.x, _e124.y, 0f);
            let _e130 = lateral;
            let _e132 = bank;
            let _e133 = lateral;
            let _e135 = (_e132 * _e133.xy);
            lateral.x = _e135.x;
            lateral.y = _e135.y;
            let _e140 = lateral;
            let _e142 = yaw;
            let _e143 = lateral;
            let _e145 = (_e142 * _e143.xz);
            lateral.x = _e145.x;
            lateral.z = _e145.y;
            let _e150 = ro;
            let _e151 = lateral;
            ro = (_e150 + _e151);
            let _e155 = helm;
            slice_10.x = (1.72f * clamp(_e155.z, -1f, 1f));
            let _e164 = slice_10;
            slice_10.y = (0.62f * sin(_e164.x));
        }
    }
    let _e168 = rd_1;
    let _e169 = cosmos(_e168);
    backdrop = (_e169 * vec3<f32>(0.52f, 0.64f, 0.77f));
    let _e176 = rd_1;
    let _e188 = sat(dot(_e176, vec3<f32>(-0.38900927f, 0.3092125f, 0.8677899f)));
    cloud = pow(_e188, 2.4f);
    let _e192 = backdrop;
    let _e193 = cloud;
    let _e201 = rd_1;
    let _e207 = fbm3_(((_e201 * 4f) - vec3(2.5f)));
    backdrop = (_e192 + ((_e193 * vec3<f32>(0.091f, 0.022f, 0.095f)) * (0.38f + (0.62f * _e207))));
    let _e212 = backdrop;
    backdrop = (_e212 + vec3<f32>(0.024f, 0.031f, 0.067f));
    let _e227 = detail;
    if (_e227 < 0.5f) {
        local_11 = 68i;
    } else {
        local_11 = 91i;
    }
    let _e233 = local_11;
    marchCount = _e233;
    loop {
        let _e237 = i_1;
        if !((_e237 < 91i)) {
            break;
        }
        {
            let _e244 = i_1;
            let _e245 = marchCount;
            let _e247 = pass_;
            let _e251 = trace;
            if (((_e244 >= _e245) || (_e247 < 0.028f)) || (_e251 > 42f)) {
                break;
            }
            let _e256 = ro;
            let _e257 = rd_1;
            let _e258 = trace;
            point_4 = (_e256 + (_e257 * _e258));
            let _e262 = point_4;
            let _e265 = compactCoordinates(_e262, (&cell_6));
            q_10 = _e265;
            let _e268 = q_10;
            let _e269 = cell_6;
            let _e270 = slice_10;
            let _e273 = compactGarden(_e268, _e269, _e270, (&surface_2));
            shape_1 = _e273;
            let _e277 = trace;
            let _e278 = px_3;
            width = (0.0026f + min(0.022f, ((_e277 * _e278) * 0.3f)));
            let _e285 = shape_1;
            let _e287 = width;
            if (_e285.x < _e287) {
                {
                    let _e289 = trace;
                    contact = _e289;
                    let _e291 = shape_1;
                    let _e295 = trace;
                    let _e296 = previous;
                    if ((_e291.x < 0f) && ((_e295 - _e296) < 0.25f)) {
                        {
                            let _e301 = previous;
                            first = _e301;
                            let _e303 = trace;
                            last = _e303;
                            j = 0i;
                            loop {
                                let _e307 = j;
                                if !((_e307 < 4i)) {
                                    break;
                                }
                                {
                                    let _e315 = first;
                                    let _e316 = last;
                                    between = (0.5f * (_e315 + _e316));
                                    let _e320 = ro;
                                    let _e321 = rd_1;
                                    let _e322 = between;
                                    let _e325 = slice_10;
                                    let _e326 = compactDistance((_e320 + (_e321 * _e322)), _e325);
                                    if (_e326 < 0f) {
                                        let _e329 = between;
                                        last = _e329;
                                    } else {
                                        let _e330 = between;
                                        first = _e330;
                                    }
                                }
                                continuing {
                                    let _e311 = j;
                                    j = (_e311 + 1i);
                                }
                            }
                            let _e332 = first;
                            let _e333 = last;
                            contact = (0.5f * (_e332 + _e333));
                            let _e336 = ro;
                            let _e337 = rd_1;
                            let _e338 = contact;
                            point_4 = (_e336 + (_e337 * _e338));
                            let _e341 = point_4;
                            let _e344 = compactCoordinates(_e341, (&cell_6));
                            q_10 = _e344;
                            let _e345 = q_10;
                            let _e346 = cell_6;
                            let _e347 = slice_10;
                            let _e350 = compactGarden(_e345, _e346, _e347, (&surface_2));
                            shape_1 = _e350;
                        }
                    }
                    let _e352 = point_4;
                    let _e353 = surface_2;
                    let _e354 = rd_1;
                    let _e355 = cell_6;
                    let _e356 = shape_1;
                    let _e358 = contact;
                    let _e359 = px_3;
                    let _e360 = slice_10;
                    let _e363 = compactLight(_e352, _e353, _e354, _e355, _e356.y, _e358, _e359, _e360, (&opacity_1));
                    shade = _e363;
                    let _e367 = trace;
                    haze = exp((-0.031f * _e367));
                    let _e371 = color_1;
                    let _e376 = shade;
                    let _e377 = haze;
                    let _e380 = opacity_1;
                    let _e382 = pass_;
                    color_1 = (_e371 + ((mix(vec3<f32>(0.08f, 0.069f, 0.13f), _e376, vec3(_e377)) * _e380) * _e382));
                    let _e385 = pass_;
                    let _e387 = opacity_1;
                    pass_ = (_e385 * (1f - _e387));
                    let _e390 = trace;
                    let _e393 = width;
                    trace = (_e390 + (0.102f + min(0.08f, (_e393 * 2.1f))));
                    let _e399 = trace;
                    previous = _e399;
                }
            } else {
                {
                    let _e400 = trace;
                    previous = _e400;
                    let _e401 = trace;
                    let _e402 = shape_1;
                    trace = (_e401 + clamp((_e402.x * 0.49f), 0.013f, 0.91f));
                }
            }
        }
        continuing {
            let _e241 = i_1;
            i_1 = (_e241 + 1i);
        }
    }
    let _e410 = color_1;
    let _e411 = pass_;
    let _e412 = backdrop;
    return (_e410 + (_e411 * _e412));
}

fn pv_main() {
    var shape_2: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_4: f32;
    var visiting: bool;
    var local_12: f32;
    var u_2: f32;
    var light_1: vec3<f32>;
    var veil: f32;
    var arrived: bool;
    var local_13: f32;
    var fraction: f32;
    var proximity: f32;
    var sweep: f32;
    var amount: f32;
    var outer_1: vec2<f32>;
    var lens: f32;
    var bent: vec2<f32>;
    var port: vec3<f32>;

    let _e36 = aspect;
    let _e40 = aspect;
    shape_2 = (vec2<f32>(_e36, 1f) / vec2(min(1f, _e40)));
    let _e45 = uv0_1;
    let _e51 = shape_2;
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
        let _e129 = phase_1;
        local_12 = _e129;
    } else {
        let _e132 = phase_1;
        local_12 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_12;
    u_2 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_2;
    let _e142 = u_2;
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
            let _e169 = phase_1;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase_1;
                local_13 = (1f - _e175);
            } else {
                let _e177 = phase_1;
                local_13 = _e177;
            }
            let _e179 = local_13;
            fraction = _e179;
            let _e181 = xy;
            let _e183 = shape_2;
            proximity = (length(_e181) / length(_e183));
            let _e187 = fraction;
            let _e191 = proximity;
            sweep = ((_e187 * 0.96f) - (0.084f * _e191));
            let _e197 = sweep;
            amount = smoothstep(0.015f, 0.228f, _e197);
            let _e200 = uv0_1;
            outer_1 = (_e200 - vec2(0.5f));
            let _e205 = amount;
            lens = sin((PI * _e205));
            let _e212 = lens;
            let _e215 = outer_1;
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
    phase_1 = _e42.pv_phase;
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