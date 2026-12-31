var e={label:`spacetime-boundary`,vertex:`struct PeriluneUniforms {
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

fn boundaryOrder(q_2: vec3<f32>) -> vec3<f32> {
    var q_3: vec3<f32>;
    var a_4: vec3<f32>;
    var first: f32;
    var third: f32;

    q_3 = q_2;
    let _e38 = q_3;
    a_4 = abs(_e38);
    let _e41 = a_4;
    let _e43 = a_4;
    let _e45 = a_4;
    first = max(_e41.x, max(_e43.y, _e45.z));
    let _e50 = a_4;
    let _e52 = a_4;
    let _e54 = a_4;
    third = min(_e50.x, min(_e52.y, _e54.z));
    let _e59 = first;
    let _e60 = a_4;
    let _e62 = a_4;
    let _e65 = a_4;
    let _e68 = first;
    let _e70 = third;
    let _e72 = third;
    return vec3<f32>(_e59, ((((_e60.x + _e62.y) + _e65.z) - _e68) - _e70), _e72);
}

fn boundaryChartLine(tri: vec3<f32>, repeats: f32, width: f32) -> f32 {
    var tri_1: vec3<f32>;
    var repeats_1: f32;
    var width_1: f32;
    var wave: vec3<f32>;
    var rim: f32;

    tri_1 = tri;
    repeats_1 = repeats;
    width_1 = width;
    let _e42 = tri_1;
    let _e43 = repeats_1;
    wave = abs((fract(((_e42 * _e43) + vec3(0.5f))) - vec3(0.5f)));
    let _e54 = wave;
    let _e56 = wave;
    let _e58 = wave;
    rim = min(_e54.x, min(_e56.y, _e58.z));
    let _e64 = width_1;
    let _e65 = width_1;
    let _e70 = rim;
    return (1f - smoothstep(_e64, ((_e65 * 2.8f) + 0.001f), _e70));
}

fn boundaryWall(surface: vec3<f32>, px: f32, u: f32) -> vec3<f32> {
    var surface_1: vec3<f32>;
    var px_1: f32;
    var u_1: f32;
    var a_5: vec3<f32>;
    var tri_2: vec3<f32>;
    var seam: f32;
    var sector: f32;
    var fine: f32;
    var light_1: f32;
    var cloud: f32;
    var mainSeam: f32;
    var first_1: f32;
    var second: f32;
    var third_1: f32;
    var chart: vec3<f32>;
    var seed_1: f32;
    var data: f32;
    var ripple: f32;
    var blue: vec3<f32>;
    var aqua: vec3<f32> = vec3<f32>(0.2f, 0.52f, 0.94f);
    var gold: vec3<f32> = vec3<f32>(0.96f, 0.54f, 0.16f);
    var color: vec3<f32>;
    var nodes: f32;
    var smaller: f32;

    surface_1 = surface;
    px_1 = px;
    u_1 = u;
    let _e42 = surface_1;
    a_5 = abs(_e42);
    let _e45 = a_5;
    let _e47 = a_5;
    let _e49 = a_5;
    let _e52 = a_5;
    tri_2 = (_e45 / vec3(max(0.001f, ((_e47.x + _e49.y) + _e52.z))));
    let _e59 = tri_2;
    let _e61 = tri_2;
    let _e63 = tri_2;
    seam = min(_e59.x, min(_e61.y, _e63.z));
    let _e68 = tri_2;
    let _e72 = surface_1;
    let _e75 = hash31_((floor((_e68 * 3f)) + sign(_e72)));
    sector = _e75;
    let _e77 = surface_1;
    let _e85 = fbm3_(((_e77 * 24f) + vec3<f32>(1.7f, 1.1f, 8.6f)));
    fine = _e85;
    let _e89 = surface_1;
    let _e98 = sat((dot(_e89, vec3<f32>(-0.44f, 0.6f, 0.51f)) + 0.29f));
    light_1 = (0.39f + (0.55f * _e98));
    let _e102 = surface_1;
    let _e110 = fbm3_(((_e102 * 2.8f) + vec3<f32>(8.7f, 2.7f, 0.3f)));
    cloud = _e110;
    let _e114 = seam;
    mainSeam = exp((-84f * _e114));
    let _e118 = tri_2;
    let _e122 = px_1;
    let _e125 = boundaryChartLine(_e118, 2f, (0.016f + (1.2f * _e122)));
    first_1 = _e125;
    let _e127 = tri_2;
    let _e131 = px_1;
    let _e134 = boundaryChartLine(_e127, 4f, (0.011f + (2.7f * _e131)));
    second = _e134;
    let _e136 = tri_2;
    let _e140 = px_1;
    let _e143 = boundaryChartLine(_e136, 12f, (0.017f + (5.2f * _e140)));
    let _e147 = px_1;
    third_1 = (_e143 * (1f - smoothstep(0.0018f, 0.009f, _e147)));
    let _e152 = tri_2;
    chart = fract((_e152 * 12f));
    let _e157 = tri_2;
    let _e164 = surface_1;
    let _e169 = hash31_((floor(((_e157 * 12f) + vec3(0.03f))) + (sign(_e164) * 9f)));
    seed_1 = _e169;
    let _e173 = chart;
    let _e179 = chart;
    data = (smoothstep(0.28f, 0.34f, _e173.x) * (1f - smoothstep(0.6f, 0.67f, _e179.x)));
    let _e185 = data;
    let _e188 = seed_1;
    let _e194 = px_1;
    let _e197 = chart;
    data = (_e185 * (smoothstep(0.9f, 0.985f, _e188) * (1f - smoothstep(0.041f, (0.095f + (17f * _e194)), _e197.y))));
    let _e205 = sector;
    let _e209 = tri_2;
    let _e211 = tri_2;
    let _e216 = u_1;
    ripple = pow((0.5f + (0.5f * sin((((_e205 * 1.92f) + (13f * (_e209.z - _e211.x))) - (_e216 * 11f))))), 7f);
    let _e234 = cloud;
    blue = mix(vec3<f32>(0.026f, 0.035f, 0.109f), vec3<f32>(0.12f, 0.34f, 0.68f), vec3(_e234));
    let _e248 = blue;
    let _e251 = sector;
    let _e255 = fine;
    let _e259 = light_1;
    color = ((_e248 * ((0.51f + (0.37f * _e251)) + (0.24f * _e255))) * _e259);
    let _e262 = color;
    let _e267 = first_1;
    let _e269 = second;
    let _e273 = third_1;
    let _e279 = fine;
    color = (_e262 + ((vec3<f32>(0.045f, 0.15f, 0.29f) * ((_e267 + (0.44f * _e269)) + (0.29f * _e273))) * (0.43f + (0.57f * _e279))));
    let _e284 = color;
    let _e285 = aqua;
    let _e287 = mainSeam;
    let _e290 = second;
    let _e292 = ripple;
    let _e296 = data;
    let _e300 = light_1;
    color = (_e284 + ((_e285 * (((0.11f * _e287) + ((0.15f * _e290) * _e292)) + (0.73f * _e296))) * _e300));
    let _e303 = color;
    let _e304 = gold;
    let _e306 = first_1;
    let _e308 = ripple;
    let _e311 = mainSeam;
    let _e313 = cloud;
    let _e317 = light_1;
    color = (_e303 + ((_e304 * (((0.17f * _e306) * _e308) + ((0.2f * _e311) * _e313))) * _e317));
    let _e320 = tri_2;
    let _e322 = tri_2;
    let _e324 = tri_2;
    nodes = pow(max(_e320.x, max(_e322.y, _e324.z)), 23f);
    let _e333 = tri_2;
    let _e334 = boundaryOrder(_e333);
    let _e343 = sat((1f - (2.6f * length((_e334 - vec3<f32>(0.5f, 0.5f, 0f))))));
    smaller = pow(_e343, 9f);
    let _e347 = color;
    let _e352 = nodes;
    let _e356 = smaller;
    let _e362 = fine;
    color = (_e347 + ((vec3<f32>(0.53f, 0.78f, 1f) * ((_e352 * 0.8f) + (0.31f * _e356))) * (0.46f + (0.54f * _e362))));
    let _e367 = color;
    return _e367;
}

fn boundaryCap(ro: vec3<f32>, ray_2: vec3<f32>, axis: vec3<f32>, span: f32, px_2: f32, u_2: f32, hue_2: f32, opacity: ptr<function, f32>) -> vec3<f32> {
    var ro_1: vec3<f32>;
    var ray_3: vec3<f32>;
    var axis_1: vec3<f32>;
    var span_1: f32;
    var px_3: f32;
    var u_3: f32;
    var hue_3: f32;
    var center: vec3<f32>;
    var relative: vec3<f32>;
    var ahead: f32;
    var disc: f32;
    var root: f32;
    var distanceAlongRay: f32;
    var q_4: vec3<f32>;
    var ball: f32;
    var outward: vec3<f32>;
    var local_1: vec3<f32>;
    var tangent: vec3<f32>;
    var across: vec3<f32>;
    var chart_1: vec2<f32>;
    var radius: f32;
    var tri_3: vec3<f32>;
    var pixel: f32;
    var coarse: f32;
    var etching: f32;
    var fine_1: f32;
    var silver: f32;
    var repeated: vec3<f32>;
    var junctions: f32;
    var ringing: f32;
    var halo: f32;
    var finePulse: f32;
    var screenPulse: f32;
    var local_2: f32;
    var angle: f32;
    var conduit: f32;
    var web: f32;
    var boundaryGlow: f32;
    var area: f32;
    var cloud_1: f32;
    var projected: vec3<f32>;
    var cyan: vec3<f32> = vec3<f32>(0.115f, 0.65f, 0.95f);
    var amber: vec3<f32> = vec3<f32>(0.99f, 0.53f, 0.125f);
    var violet: vec3<f32> = vec3<f32>(0.44f, 0.32f, 0.94f);
    var dye: vec3<f32>;
    var color_1: vec3<f32>;

    ro_1 = ro;
    ray_3 = ray_2;
    axis_1 = axis;
    span_1 = span;
    px_3 = px_2;
    u_3 = u_2;
    hue_3 = hue_2;
    let _e51 = axis_1;
    let _e52 = span_1;
    center = (_e51 * _e52);
    let _e55 = ro_1;
    let _e56 = center;
    relative = (_e55 - _e56);
    let _e59 = ray_3;
    let _e60 = relative;
    ahead = dot(_e59, _e60);
    let _e63 = ahead;
    let _e64 = sq(_e63);
    let _e65 = relative;
    let _e66 = relative;
    let _e69 = span_1;
    let _e70 = span_1;
    disc = (((_e64 - dot(_e65, _e66)) + (_e69 * _e70)) - 1f);
    (*opacity) = 0f;
    let _e77 = disc;
    if (_e77 <= 0f) {
        return vec3(0f);
    }
    let _e82 = disc;
    root = sqrt(_e82);
    let _e85 = ahead;
    let _e87 = root;
    distanceAlongRay = (-(_e85) - _e87);
    let _e90 = distanceAlongRay;
    if (_e90 < 0.008f) {
        let _e93 = ahead;
        let _e95 = root;
        distanceAlongRay = (-(_e93) + _e95);
    }
    let _e97 = ro_1;
    let _e98 = distanceAlongRay;
    let _e99 = ray_3;
    q_4 = (_e97 + (_e98 * _e99));
    let _e103 = q_4;
    ball = length(_e103);
    let _e106 = ball;
    let _e109 = distanceAlongRay;
    if ((_e106 > 1f) || (_e109 < 0.008f)) {
        return vec3(0f);
    }
    let _e115 = q_4;
    let _e116 = center;
    outward = normalize((_e115 - _e116));
    let _e120 = axis_1;
    let _e121 = axis_1;
    if (abs(_e121.y) < 0.96f) {
        local_1 = vec3<f32>(0f, 1f, 0f);
    } else {
        local_1 = vec3<f32>(1f, 0f, 0f);
    }
    let _e135 = local_1;
    tangent = normalize(cross(_e120, _e135));
    let _e139 = tangent;
    let _e140 = axis_1;
    across = cross(_e139, _e140);
    let _e143 = q_4;
    let _e144 = tangent;
    let _e146 = q_4;
    let _e147 = across;
    let _e152 = axis_1;
    let _e153 = outward;
    chart_1 = (vec2<f32>(dot(_e143, _e144), dot(_e146, _e147)) / vec2((0.64f - (0.3f * dot(_e152, _e153)))));
    let _e160 = chart_1;
    radius = length(_e160);
    let _e163 = chart_1;
    let _e165 = chart_1;
    let _e170 = chart_1;
    tri_3 = vec3<f32>(_e163.x, dot(_e165, vec2<f32>(0.5f, 0.8660254f)), dot(_e170, vec2<f32>(-0.5f, 0.8660254f)));
    let _e179 = px_3;
    let _e180 = distanceAlongRay;
    let _e183 = ray_3;
    let _e184 = outward;
    pixel = min(0.029f, ((_e179 * _e180) / max(0.18f, abs(dot(_e183, _e184)))));
    let _e191 = tri_3;
    let _e195 = pixel;
    let _e198 = boundaryChartLine(_e191, 2.45f, (0.01f + (1.2f * _e195)));
    coarse = _e198;
    let _e200 = tri_3;
    let _e204 = pixel;
    let _e207 = boundaryChartLine(_e200, 2.45f, (0.0031f + (0.68f * _e204)));
    etching = _e207;
    let _e209 = tri_3;
    let _e213 = pixel;
    let _e216 = boundaryChartLine(_e209, 7.35f, (0.009f + (2.4f * _e213)));
    fine_1 = _e216;
    let _e218 = tri_3;
    let _e222 = pixel;
    let _e225 = boundaryChartLine(_e218, 14.7f, (0.011f + (2.6f * _e222)));
    let _e229 = pixel;
    silver = (_e225 * (1f - smoothstep(0.01f, 0.029f, _e229)));
    let _e234 = tri_3;
    repeated = abs((fract(((_e234 * 2.45f) + vec3(0.5f))) - vec3(0.5f)));
    let _e248 = repeated;
    junctions = exp((-12f * length(_e248)));
    let _e255 = radius;
    let _e259 = tri_3;
    ringing = (0.5f + (0.5f * sin(((_e255 * 40f) - (2.7f * _e259.y)))));
    let _e269 = radius;
    halo = exp((-9f * abs((_e269 - 0.51f))));
    let _e279 = ball;
    let _e282 = u_3;
    let _e286 = tri_3;
    finePulse = pow((0.5f + (0.5f * cos((((15f * _e279) + (11f * _e282)) + (2.8f * _e286.x))))), 8f);
    let _e298 = ball;
    let _e302 = u_3;
    let _e305 = hue_3;
    screenPulse = pow((0.5f + (0.5f * sin((((_e298 * 22f) + (11f * _e302)) + (_e305 * 2f))))), 12f);
    let _e315 = chart_1;
    let _e317 = chart_1;
    let _e319 = chart_1;
    if (abs(_e319.x) < 0.000001f) {
        local_2 = 0.000001f;
    } else {
        local_2 = 0f;
    }
    let _e327 = local_2;
    angle = atan2(_e315.y, (_e317.x + _e327));
    let _e331 = radius;
    let _e336 = angle;
    conduit = abs(((_e331 - 0.42f) - (0.042f * cos((6f * _e336)))));
    let _e345 = pixel;
    let _e351 = pixel;
    let _e354 = conduit;
    web = (1f - smoothstep((0.003f + (_e345 * 0.8f)), (0.009f + (1.45f * _e351)), _e354));
    let _e358 = web;
    let _e364 = angle;
    let _e367 = u_3;
    let _e373 = sq((0.5f + (0.5f * cos(((12f * _e364) + (4f * _e367))))));
    web = (_e358 * (0.3f + (0.7f * _e373)));
    let _e377 = ball;
    boundaryGlow = pow(_e377, 13f);
    let _e383 = distanceAlongRay;
    let _e387 = ray_3;
    let _e388 = outward;
    area = (smoothstep(0.014f, 0.22f, _e383) * smoothstep(0.029f, 0.21f, abs(dot(_e387, _e388))));
    let _e395 = q_4;
    let _e402 = fbm3_(((4.5f * _e395) + vec3<f32>(2.2f, 7.6f, 0.9f)));
    cloud_1 = _e402;
    let _e404 = q_4;
    let _e409 = px_3;
    let _e410 = u_3;
    let _e411 = boundaryWall(normalize((_e404 + vec3(0.00001f))), _e409, _e410);
    projected = _e411;
    let _e428 = cyan;
    let _e429 = amber;
    let _e430 = hue_3;
    dye = mix(_e428, _e429, vec3(_e430));
    let _e435 = projected;
    let _e439 = finePulse;
    color_1 = ((0.21f * _e435) * (0.5f + (0.56f * _e439)));
    let _e444 = color_1;
    let _e445 = violet;
    let _e446 = dye;
    let _e447 = cloud_1;
    let _e451 = coarse;
    let _e454 = fine_1;
    let _e458 = silver;
    let _e462 = halo;
    let _e464 = ringing;
    color_1 = (_e444 + (mix(_e445, _e446, vec3(_e447)) * ((((0.24f * _e451) + (0.11f * _e454)) + (0.036f * _e458)) + ((0.069f * _e462) * _e464))));
    let _e469 = color_1;
    let _e470 = dye;
    let _e472 = junctions;
    let _e475 = screenPulse;
    let _e478 = fine_1;
    let _e481 = coarse;
    color_1 = (_e469 + (_e470 * ((0.35f * _e472) + ((0.73f * _e475) * ((0.17f * _e478) + (0.43f * _e481))))));
    let _e488 = color_1;
    let _e497 = hue_3;
    let _e500 = etching;
    let _e504 = screenPulse;
    color_1 = (_e488 + ((mix(vec3<f32>(0.3f, 0.67f, 1f), vec3<f32>(1f, 0.77f, 0.35f), vec3(_e497)) * _e500) * (0.31f + (0.48f * _e504))));
    let _e509 = color_1;
    let _e510 = violet;
    let _e511 = amber;
    let _e514 = hue_3;
    let _e519 = web;
    let _e523 = finePulse;
    color_1 = (_e509 + ((mix(_e510, _e511, vec3((0.58f + (0.28f * _e514)))) * _e519) * (0.27f + (0.48f * _e523))));
    let _e528 = color_1;
    let _e529 = cyan;
    let _e530 = boundaryGlow;
    let _e534 = coarse;
    let _e538 = finePulse;
    color_1 = (_e528 + ((_e529 * _e530) * ((0.12f + (0.22f * _e534)) + (0.23f * _e538))));
    let _e543 = color_1;
    let _e545 = amber;
    let _e547 = coarse;
    let _e549 = finePulse;
    color_1 = (_e543 + (((0.21f * _e545) * _e547) * _e549));
    let _e552 = area;
    let _e555 = coarse;
    (*opacity) = (_e552 * (0.126f + (0.06f * _e555)));
    let _e559 = area;
    let _e560 = color_1;
    let _e564 = cloud_1;
    return ((_e559 * _e560) * (0.64f + (0.36f * _e564)));
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t: f32, u_4: f32, px_4: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_1: f32;
    var u_5: f32;
    var px_5: f32;
    var ro_2: vec3<f32>;
    var bank: mat2x2<f32>;
    var yaw: mat2x2<f32>;
    var pitch: mat2x2<f32>;
    var lateral: vec3<f32>;
    var projection: f32;
    var displacement: f32;
    var clearance: f32;
    var limit: f32;
    var along: f32;
    var edge: f32;
    var shell: vec3<f32>;
    var backdrop: vec3<f32>;
    var shellLight: vec3<f32> = vec3(0f);
    var attenuation: f32 = 0f;
    var i_1: i32 = 0i;
    var j: f32;
    var axis_2: vec3<f32>;
    var opacity_1: f32;
    var i_2: i32 = 0i;
    var j_1: f32;
    var axis_3: vec3<f32>;
    var opacity_2: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_1 = t;
    u_5 = u_4;
    px_5 = px_4;
    let _e49 = u_5;
    let _e58 = u_5;
    let _e67 = u_5;
    ro_2 = vec3<f32>((-0.14f + (0.3f * sin((_e49 * 4.5f)))), (-0.12f + (0.25f * sin((_e58 * 4f)))), (-0.63f + (1.29f * _e67)));
    let _e75 = u_5;
    let _e81 = rot((-0.16f + (0.4f * sin((_e75 * 2.9f)))));
    bank = _e81;
    let _e85 = u_5;
    let _e93 = rot((0.21f + (0.29f * sin(((_e85 * 3.7f) - 0.3f)))));
    yaw = _e93;
    let _e98 = u_5;
    let _e106 = rot((-0.14f + (0.17f * sin(((_e98 * 4.1f) + 0.26f)))));
    pitch = _e106;
    let _e108 = rd_1;
    let _e110 = bank;
    let _e111 = rd_1;
    let _e113 = (_e110 * _e111.xy);
    rd_1.x = _e113.x;
    rd_1.y = _e113.y;
    let _e118 = rd_1;
    let _e120 = yaw;
    let _e121 = rd_1;
    let _e123 = (_e120 * _e121.xz);
    rd_1.x = _e123.x;
    rd_1.z = _e123.y;
    let _e128 = rd_1;
    let _e130 = pitch;
    let _e131 = rd_1;
    let _e133 = (_e130 * _e131.yz);
    rd_1.y = _e133.x;
    rd_1.z = _e133.y;
    let _e138 = helm;
    if (_e138.w > 0.5f) {
        {
            let _e143 = helm;
            let _e145 = (0.65f * _e143.xy);
            lateral = vec3<f32>(_e145.x, _e145.y, 0f);
            let _e151 = lateral;
            let _e153 = bank;
            let _e154 = lateral;
            let _e156 = (_e153 * _e154.xy);
            lateral.x = _e156.x;
            lateral.y = _e156.y;
            let _e161 = lateral;
            let _e163 = yaw;
            let _e164 = lateral;
            let _e166 = (_e163 * _e164.xz);
            lateral.x = _e166.x;
            lateral.z = _e166.y;
            let _e171 = lateral;
            let _e173 = pitch;
            let _e174 = lateral;
            let _e176 = (_e173 * _e174.yz);
            lateral.y = _e176.x;
            lateral.z = _e176.y;
            let _e181 = ro_2;
            let _e182 = lateral;
            projection = dot(_e181, _e182);
            let _e185 = lateral;
            let _e186 = lateral;
            displacement = dot(_e185, _e186);
            let _e190 = sq(0.94f);
            let _e191 = ro_2;
            let _e192 = ro_2;
            clearance = (_e190 - dot(_e191, _e192));
            let _e196 = projection;
            let _e197 = sq(_e196);
            let _e198 = displacement;
            let _e199 = clearance;
            let _e203 = projection;
            let _e206 = displacement;
            limit = ((sqrt((_e197 + (_e198 * _e199))) - _e203) / max(0.000001f, _e206));
            let _e210 = ro_2;
            let _e212 = limit;
            let _e214 = lateral;
            ro_2 = (_e210 + (min(1f, _e212) * _e214));
        }
    }
    let _e217 = ro_2;
    let _e218 = rd_1;
    along = dot(_e217, _e218);
    let _e221 = along;
    let _e224 = along;
    let _e225 = along;
    let _e229 = ro_2;
    let _e230 = ro_2;
    edge = (-(_e221) + sqrt(max(0f, (((_e224 * _e225) + 1f) - dot(_e229, _e230)))));
    let _e237 = ro_2;
    let _e238 = edge;
    let _e239 = rd_1;
    shell = normalize((_e237 + (_e238 * _e239)));
    let _e244 = shell;
    let _e245 = px_5;
    let _e246 = u_5;
    let _e247 = boundaryWall(_e244, _e245, _e246);
    let _e251 = rd_1;
    let _e252 = cosmos(_e251);
    backdrop = ((_e247 * 1.1f) + (0.16f * _e252));
    loop {
        let _e263 = i_1;
        if !((_e263 < 8i)) {
            break;
        }
        {
            let _e270 = i_1;
            j = f32(_e270);
            let _e275 = j;
            let _e282 = floor((vec3(_e275) / vec3<f32>(1f, 2f, 4f)));
            let _e284 = vec3(2f);
            axis_2 = (0.57735026f * ((2f * (_e282 - (floor((_e282 / _e284)) * _e284))) - vec3(1f)));
            let _e296 = shellLight;
            let _e297 = ro_2;
            let _e298 = rd_1;
            let _e299 = axis_2;
            let _e301 = px_5;
            let _e302 = u_5;
            let _e305 = j;
            let _e315 = boundaryCap(_e297, _e298, _e299, 1.44f, _e301, _e302, (0.15f + (0.72f * (_e305 - (floor((_e305 / 2f)) * 2f)))), (&opacity_1));
            shellLight = (_e296 + _e315);
            let _e317 = attenuation;
            let _e318 = opacity_1;
            attenuation = (_e317 + _e318);
        }
        continuing {
            let _e267 = i_1;
            i_1 = (_e267 + 1i);
        }
    }
    loop {
        let _e322 = i_2;
        if !((_e322 < 6i)) {
            break;
        }
        {
            let _e329 = i_2;
            j_1 = f32((_e329 / 2i));
            let _e335 = i_2;
            let _e336 = f32(_e335);
            let _e348 = j_1;
            axis_3 = (((2f * (_e336 - (floor((_e336 / 2f)) * 2f))) - 1f) * (vec3(1f) - step(vec3(0.5f), abs((vec3(_e348) - vec3<f32>(0f, 1f, 2f))))));
            let _e362 = shellLight;
            let _e363 = ro_2;
            let _e364 = rd_1;
            let _e365 = axis_3;
            let _e367 = px_5;
            let _e368 = u_5;
            let _e372 = boundaryCap(_e363, _e364, _e365, 1.2f, _e367, _e368, 0.32f, (&opacity_2));
            shellLight = (_e362 + _e372);
            let _e374 = attenuation;
            let _e375 = opacity_2;
            attenuation = (_e374 + _e375);
        }
        continuing {
            let _e326 = i_2;
            i_2 = (_e326 + 1i);
        }
    }
    let _e377 = backdrop;
    let _e378 = attenuation;
    let _e382 = shellLight;
    let _e384 = attenuation;
    return ((_e377 * exp(-(_e378))) + (_e382 / vec3((1f + (_e384 * 0.42f)))));
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_6: f32;
    var visiting: bool;
    var local_3: f32;
    var u_6: f32;
    var light_2: vec3<f32>;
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
    u_6 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_6;
    let _e142 = u_6;
    let _e143 = px_6;
    let _e144 = journey(_e137, _e138, (_e139 * 20f), _e142, _e143);
    light_2 = _e144;
    let _e150 = uv0_1;
    veil = (1f - (0.19f * smoothstep(0.25f, 1.66f, length(((_e150 * 2f) - vec2(1f))))));
    let _e163 = light_2;
    let _e165 = veil;
    light_2 = (max(vec3(0f), _e163) * _e165);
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
            let _e238 = light_2;
            let _e239 = amount;
            let _e242 = lens;
            light_2 = (mix(_e237, _e238, vec3(_e239)) + (_e242 * vec3<f32>(0.024f, 0.068f, 0.14f)));
        }
    }
    let _e249 = light_2;
    let _e250 = pv_fragCoord;
    let _e253 = hash21_(floor(_e250.xy));
    light_2 = (_e249 + vec3(((_e253 - 0.5f) / 369f)));
    let _e260 = light_2;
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