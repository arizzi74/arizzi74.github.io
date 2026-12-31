var e={label:`spacetime-foam`,vertex:`struct PeriluneUniforms {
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

fn foamAxis(z: f32, pulse: f32) -> vec2<f32> {
    var z_1: f32;
    var pulse_1: f32;

    z_1 = z;
    pulse_1 = pulse;
    let _e41 = z_1;
    let _e44 = pulse_1;
    let _e49 = z_1;
    let _e52 = pulse_1;
    return vec2<f32>((0.55f * sin(((_e41 * 0.54f) + _e44))), (0.46f * cos(((_e49 * 0.71f) - _e52))));
}

fn foamOpening(z_2: f32, pulse_2: f32) -> f32 {
    var z_3: f32;
    var pulse_3: f32;

    z_3 = z_2;
    pulse_3 = pulse_2;
    let _e42 = z_3;
    let _e45 = pulse_3;
    return (0.5f + (0.13f * cos(((_e42 * 1.17f) + _e45))));
}

fn foamRoundMax(a_4: f32, b: f32, radius: f32) -> f32 {
    var a_5: f32;
    var b_1: f32;
    var radius_1: f32;
    var arc: f32;

    a_5 = a_4;
    b_1 = b;
    radius_1 = radius;
    let _e42 = radius_1;
    let _e43 = a_5;
    let _e44 = b_1;
    let _e50 = radius_1;
    arc = (max((_e42 - abs((_e43 - _e44))), 0f) / _e50);
    let _e53 = a_5;
    let _e54 = b_1;
    let _e57 = radius_1;
    let _e59 = arc;
    let _e61 = arc;
    return (max(_e53, _e54) + (((0.25f * _e57) * _e59) * _e61));
}

fn foamDistance(point: vec3<f32>, pulse_4: f32) -> f32 {
    var point_1: vec3<f32>;
    var pulse_5: f32;
    var axis: vec2<f32>;
    var radial: vec2<f32>;
    var q_2: vec3<f32>;
    var membrane: f32;
    var thickness: f32;
    var skin: f32;
    var pockets: f32;
    var passage: f32;

    point_1 = point;
    pulse_5 = pulse_4;
    let _e40 = point_1;
    let _e42 = pulse_5;
    let _e43 = foamAxis(_e40.z, _e42);
    axis = _e43;
    let _e45 = point_1;
    let _e47 = axis;
    radial = (_e45.xy - _e47);
    let _e50 = point_1;
    q_2 = (_e50 * vec3<f32>(1.63f, 1.77f, 1.58f));
    let _e57 = q_2;
    let _e59 = q_2;
    let _e68 = pulse_5;
    q_2 = (_e57 + (0.52f * sin((((_e59.yzx * 0.62f) + vec3<f32>(1.2f, 0.6f, 2.8f)) + (_e68 * vec3<f32>(0.7f, -0.5f, 0.6f))))));
    let _e79 = q_2;
    let _e81 = q_2;
    let _e85 = pulse_5;
    q_2 = (_e79 + (0.24f * sin(((_e81.zxy * 1.45f) - vec3((_e85 * 1.6f))))));
    let _e93 = q_2;
    let _e95 = q_2;
    membrane = dot(sin(_e93), cos(_e95.yzx));
    let _e102 = q_2;
    let _e106 = q_2;
    let _e111 = q_2;
    let _e114 = pulse_5;
    thickness = (0.19f + (0.085f * sin(((((_e102.x * 1.8f) + (_e106.y * 1.1f)) + _e111.z) + _e114))));
    let _e120 = membrane;
    let _e122 = thickness;
    skin = ((abs(_e120) - _e122) * 0.205f);
    let _e127 = q_2;
    let _e134 = q_2;
    let _e138 = pulse_5;
    pockets = ((dot(sin(((_e127 * 0.57f) - vec3(0.7f))), cos(((_e134.zxy * 0.83f) + vec3((_e138 * 0.7f))))) - 0.98f) * 0.23f);
    let _e150 = point_1;
    let _e152 = pulse_5;
    let _e153 = foamOpening(_e150.z, _e152);
    let _e154 = radial;
    passage = ((_e153 - length((_e154 * vec2<f32>(1f, 0.85f)))) * 0.72f);
    let _e164 = skin;
    let _e165 = pockets;
    let _e167 = foamRoundMax(_e164, _e165, 0.067f);
    let _e168 = passage;
    let _e170 = foamRoundMax(_e167, _e168, 0.093f);
    return _e170;
}

fn foamNormal(point_2: vec3<f32>, pulse_6: f32, edge: f32) -> vec3<f32> {
    var point_3: vec3<f32>;
    var pulse_7: f32;
    var edge_1: f32;
    var a_6: vec3<f32> = vec3<f32>(1f, -1f, -1f);
    var b_2: vec3<f32> = vec3<f32>(-1f, -1f, 1f);
    var c_5: vec3<f32> = vec3<f32>(-1f, 1f, -1f);
    var d_1: vec3<f32> = vec3<f32>(1f, 1f, 1f);
    var gradient: vec3<f32>;

    point_3 = point_2;
    pulse_7 = pulse_6;
    edge_1 = edge;
    let _e68 = a_6;
    let _e69 = point_3;
    let _e70 = edge_1;
    let _e71 = a_6;
    let _e74 = pulse_7;
    let _e75 = foamDistance((_e69 + (_e70 * _e71)), _e74);
    let _e77 = b_2;
    let _e78 = point_3;
    let _e79 = edge_1;
    let _e80 = b_2;
    let _e83 = pulse_7;
    let _e84 = foamDistance((_e78 + (_e79 * _e80)), _e83);
    let _e87 = c_5;
    let _e88 = point_3;
    let _e89 = edge_1;
    let _e90 = c_5;
    let _e93 = pulse_7;
    let _e94 = foamDistance((_e88 + (_e89 * _e90)), _e93);
    let _e97 = d_1;
    let _e98 = point_3;
    let _e99 = edge_1;
    let _e100 = d_1;
    let _e103 = pulse_7;
    let _e104 = foamDistance((_e98 + (_e99 * _e100)), _e103);
    gradient = ((((_e68 * _e75) + (_e77 * _e84)) + (_e87 * _e94)) + (_e97 * _e104));
    let _e108 = gradient;
    let _e109 = gradient;
    return (_e108 / vec3(max(length(_e109), 0.00001f)));
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t: f32, u: f32, px: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_1: f32;
    var u_1: f32;
    var px_1: f32;
    var pulse_8: f32;
    var rise: f32;
    var z_4: f32;
    var local_1: vec2<f32>;
    var steer: vec2<f32>;
    var clearance: vec2<f32>;
    var eye: vec3<f32>;
    var col: vec3<f32>;
    var depth: f32 = 0.045f;
    var vapor: f32 = 0f;
    var surface: bool = false;
    var edge_2: f32 = 0.003f;
    var local_2: i32;
    var local_3: i32;
    var steps: i32;
    var stepIndex: i32 = 0i;
    var distanceToSkin: f32;
    var stride: f32;
    var loc: vec3<f32>;
    var n: vec3<f32>;
    var face: f32;
    var rim: f32;
    var light_1: vec3<f32> = vec3<f32>(-0.55429476f, 0.6880901f, -0.4682835f);
    var blueLight: vec3<f32> = vec3<f32>(0.61457896f, -0.33846375f, 0.7125553f);
    var illumination: f32;
    var local_4: f32;
    var growth: f32;
    var wave: f32;
    var iridescence: vec3<f32>;
    var base: vec3<f32>;
    var skin_1: vec3<f32>;
    var plate: f32;
    var pores: f32;
    var beads: f32;
    var sparks: f32;
    var lightGlint: f32;
    var blueGlint: f32;
    var ribbons: f32;
    var pearl: vec3<f32>;
    var veil: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_1 = t;
    u_1 = u;
    px_1 = px;
    let _e47 = t_1;
    let _e50 = t_1;
    pulse_8 = ((0.3f * _e47) + (0.34f * sin((_e50 * 0.36f))));
    let _e57 = u_1;
    rise = sin((PI * _e57));
    let _e62 = t_1;
    z_4 = (0.32f + (_e62 * 0.67f));
    let _e67 = helm;
    if (_e67.w > 0.5f) {
        let _e71 = helm;
        local_1 = _e71.xy;
    } else {
        local_1 = vec2(0f);
    }
    let _e76 = local_1;
    steer = _e76;
    let _e78 = steer;
    let _e80 = steer;
    let _e85 = z_4;
    let _e86 = pulse_8;
    let _e87 = foamOpening(_e85, _e86);
    clearance = ((_e78 / vec2(max(1f, length(_e80)))) * (_e87 - 0.092f));
    let _e92 = z_4;
    let _e93 = pulse_8;
    let _e94 = foamAxis(_e92, _e93);
    let _e99 = clearance;
    let _e104 = ((_e94 + vec2<f32>(0.05f, 0.015f)) + (_e99 / vec2<f32>(1f, 0.85f)));
    let _e105 = z_4;
    eye = vec3<f32>(_e104.x, _e104.y, _e105);
    let _e111 = rd_1;
    let _e112 = cosmos(_e111);
    col = ((0.29f * _e112) + vec3<f32>(0.017f, 0.032f, 0.073f));
    let _e128 = detail;
    if (_e128 < 0.5f) {
        local_3 = 61i;
    } else {
        let _e132 = detail;
        if (_e132 < 1.5f) {
            local_2 = 84i;
        } else {
            local_2 = 106i;
        }
        let _e138 = local_2;
        local_3 = _e138;
    }
    let _e140 = local_3;
    steps = _e140;
    loop {
        let _e144 = stepIndex;
        if !((_e144 < 106i)) {
            break;
        }
        {
            let _e151 = stepIndex;
            let _e152 = steps;
            let _e154 = depth;
            if ((_e151 >= _e152) || (_e154 > 12f)) {
                break;
            }
            let _e158 = eye;
            let _e159 = depth;
            let _e160 = rd_1;
            let _e163 = pulse_8;
            let _e164 = foamDistance((_e158 + (_e159 * _e160)), _e163);
            distanceToSkin = _e164;
            let _e169 = px_1;
            let _e171 = depth;
            edge_2 = (0.002f + min(0.012f, ((0.16f * _e169) * _e171)));
            let _e175 = distanceToSkin;
            let _e176 = edge_2;
            if (_e175 < _e176) {
                {
                    surface = true;
                    break;
                }
            }
            let _e179 = distanceToSkin;
            stride = clamp((_e179 * 0.88f), 0.008f, 0.34f);
            let _e186 = vapor;
            let _e187 = stride;
            let _e192 = distanceToSkin;
            let _e200 = depth;
            vapor = (_e186 + ((_e187 * (0.016f + (0.084f * exp((-8.1f * _e192))))) / (1f + (0.21f * _e200))));
            let _e205 = depth;
            let _e206 = stride;
            depth = (_e205 + _e206);
        }
        continuing {
            let _e148 = stepIndex;
            stepIndex = (_e148 + 1i);
        }
    }
    let _e208 = surface;
    if _e208 {
        {
            let _e209 = eye;
            let _e210 = rd_1;
            let _e211 = depth;
            loc = (_e209 + (_e210 * _e211));
            let _e215 = loc;
            let _e216 = pulse_8;
            let _e218 = edge_2;
            let _e220 = foamNormal(_e215, _e216, max(0.009f, _e218));
            n = _e220;
            let _e222 = n;
            let _e223 = rd_1;
            let _e226 = sat(dot(_e222, -(_e223)));
            face = _e226;
            let _e229 = face;
            let _e231 = sq((1f - _e229));
            rim = _e231;
            let _e258 = n;
            let _e259 = light_1;
            let _e261 = sat(dot(_e258, _e259));
            let _e265 = n;
            let _e266 = blueLight;
            let _e268 = sat(dot(_e265, _e266));
            illumination = ((0.16f + (0.82f * _e261)) + (0.35f * _e268));
            let _e272 = loc;
            let _e276 = pulse_8;
            let _e283 = noise3_(((_e272 * 2.35f) + vec3<f32>(1.2f, (-(_e276) * 0.22f), 3.8f)));
            local_4 = _e283;
            let _e285 = loc;
            let _e290 = pulse_8;
            let _e295 = noise3_(((_e285 * 0.69f) + vec3<f32>(0.2f, 4.1f, (_e290 * 0.13f))));
            growth = _e295;
            let _e298 = local_4;
            let _e301 = growth;
            let _e305 = rim;
            let _e309 = pulse_8;
            let _e310 = loc;
            wave = ((((6.4f * _e298) + (3.4f * _e301)) + (4.6f * _e305)) + (0.43f * sin((_e309 + (_e310.z * 0.56f)))));
            let _e321 = wave;
            iridescence = (vec3(0.34f) + (0.5f * cos((vec3(_e321) + vec3<f32>(0.7f, 2.74f, 3.79f)))));
            let _e333 = iridescence;
            iridescence = max(_e333, vec3(0f));
            let _e345 = growth;
            base = mix(vec3<f32>(0.09f, 0.17f, 0.33f), vec3<f32>(0.22f, 0.048f, 0.19f), vec3(_e345));
            let _e349 = base;
            let _e351 = iridescence;
            let _e354 = illumination;
            skin_1 = ((_e349 + (0.49f * _e351)) * _e354);
            let _e357 = loc;
            let _e358 = n;
            let _e362 = pulse_8;
            let _e363 = foamDistance((_e357 + (_e358 * 0.15f)), _e362);
            plate = _e363;
            let _e365 = skin_1;
            let _e370 = plate;
            skin_1 = (_e365 * (0.58f + (0.42f * smoothstep(0.024f, 0.12f, _e370))));
            let _e375 = loc;
            let _e379 = local_4;
            let _e383 = noise3_(((_e375 * 13.7f) + vec3((4.2f * _e379))));
            pores = _e383;
            let _e387 = pores;
            let _e391 = growth;
            beads = (smoothstep(0.65f, 0.86f, _e387) * smoothstep(0.29f, 0.68f, _e391));
            let _e397 = loc;
            let _e401 = growth;
            let _e405 = noise3_(((_e397 * 29f) - vec3((4.1f * _e401))));
            sparks = smoothstep(0.79f, 0.95f, _e405);
            let _e408 = rd_1;
            let _e409 = n;
            let _e411 = light_1;
            let _e413 = sat(dot(reflect(_e408, _e409), _e411));
            lightGlint = pow(_e413, 15f);
            let _e417 = rd_1;
            let _e418 = n;
            let _e420 = blueLight;
            let _e422 = sat(dot(reflect(_e417, _e418), _e420));
            blueGlint = pow(_e422, 8f);
            let _e428 = wave;
            let _e432 = pores;
            ribbons = pow((0.5f + (0.5f * sin(((_e428 * 2.17f) + (3f * _e432))))), 8f);
            let _e451 = growth;
            pearl = mix(vec3<f32>(0.16f, 0.86f, 0.88f), vec3<f32>(1f, 0.41f, 0.62f), vec3(smoothstep(0.4f, 0.71f, _e451)));
            let _e456 = skin_1;
            let _e457 = pearl;
            let _e458 = rim;
            let _e461 = ribbons;
            let _e465 = beads;
            let _e468 = rise;
            let _e474 = sparks;
            skin_1 = (_e456 + (_e457 * (((_e458 * (0.39f + (0.78f * _e461))) + (_e465 * (0.21f + (0.52f * _e468)))) + (0.47f * _e474))));
            let _e479 = skin_1;
            let _e484 = lightGlint;
            let _e488 = local_4;
            skin_1 = (_e479 + ((vec3<f32>(1f, 0.76f, 0.48f) * _e484) * (0.34f + (0.73f * _e488))));
            let _e493 = skin_1;
            let _e499 = blueGlint;
            let _e502 = rim;
            skin_1 = (_e493 + (vec3<f32>(0.22f, 0.56f, 1f) * ((0.31f * _e499) + (0.14f * _e502))));
            let _e508 = depth;
            veil = (1f - exp((-(_e508) * 0.086f)));
            let _e515 = skin_1;
            let _e516 = col;
            let _e522 = veil;
            col = mix(_e515, (_e516 + vec3<f32>(0.009f, 0.046f, 0.094f)), vec3(_e522));
        }
    }
    let _e525 = col;
    let _e526 = vapor;
    return (_e525 + (_e526 * vec3<f32>(0.27f, 0.56f, 0.81f)));
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_2: f32;
    var visiting: bool;
    var local_5: f32;
    var u_2: f32;
    var light_2: vec3<f32>;
    var veil_1: f32;
    var arrived: bool;
    var local_6: f32;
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
    px_2 = (2f / max(128f, (_e116 * _e117.z)));
    let _e123 = look;
    visiting = (_e123.w > 0.5f);
    let _e128 = visiting;
    if _e128 {
        let _e129 = phase;
        local_5 = _e129;
    } else {
        let _e132 = phase;
        local_5 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_5;
    u_2 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_2;
    let _e142 = u_2;
    let _e143 = px_2;
    let _e144 = journey(_e137, _e138, (_e139 * 20f), _e142, _e143);
    light_2 = _e144;
    let _e150 = uv0_1;
    veil_1 = (1f - (0.19f * smoothstep(0.25f, 1.66f, length(((_e150 * 2f) - vec2(1f))))));
    let _e163 = light_2;
    let _e165 = veil_1;
    light_2 = (max(vec3(0f), _e163) * _e165);
    let _e167 = visiting;
    if !(_e167) {
        {
            let _e169 = phase;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase;
                local_6 = (1f - _e175);
            } else {
                let _e177 = phase;
                local_6 = _e177;
            }
            let _e179 = local_6;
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