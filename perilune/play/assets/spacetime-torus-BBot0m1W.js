var e={label:`spacetime-torus`,vertex:`struct PeriluneUniforms {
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
const torusRingPole: vec3<f32> = vec3<f32>(0.26027f, 0.82244f, 0.50568f);
const torusSun: vec3<f32> = vec3<f32>(-0.48637f, 0.6725f, -0.55768f);
const torusPlanetRadius: f32 = 1.33f;

var<private> look: vec4<f32>;
var<private> helm: vec4<f32>;
var<private> attitude: vec4<f32>;
var<private> phase: f32;
var<private> detail: f32;
var<private> aspect_1: f32;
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
    let _e38 = aspect_1;
    let _e42 = aspect_1;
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

fn torusPlanet(normal: vec3<f32>, ray_2: vec3<f32>, u: f32, lod: f32) -> vec3<f32> {
    var normal_1: vec3<f32>;
    var ray_3: vec3<f32>;
    var u_1: f32;
    var lod_1: f32;
    var latitude: f32;
    var sphere: vec3<f32>;
    var turbulent: f32;
    var fine: f32;
    var gas: f32;
    var folds: f32;
    var silk: f32;
    var brew: f32;
    var ocean: vec3<f32> = vec3<f32>(0.022f, 0.235f, 0.292f);
    var jade: vec3<f32> = vec3<f32>(0.116f, 0.57f, 0.6f);
    var cream: vec3<f32> = vec3<f32>(0.84f, 0.83f, 0.61f);
    var copper: vec3<f32> = vec3<f32>(0.78f, 0.33f, 0.18f);
    var color: vec3<f32>;
    var center: vec3<f32> = vec3<f32>(-0.09077951f, -0.121039346f, -0.9884881f);
    var storm: vec2<f32>;
    var eye: f32;
    var spiral: f32;
    var glow: vec3<f32>;
    var sun: f32;
    var day: f32;
    var lit: vec3<f32>;
    var limb: f32;
    var ringPlane: f32 = 0.14449579f;
    var castDistance: f32;
    var shadowRadius: f32;
    var castShadow: f32;

    normal_1 = normal;
    ray_3 = ray_2;
    u_1 = u;
    lod_1 = lod;
    let _e47 = normal_1;
    latitude = dot(_e47, torusRingPole);
    let _e50 = normal_1;
    sphere = _e50;
    let _e52 = sphere;
    let _e55 = u_1;
    let _e60 = rot((0.29f * sin((_e55 * 3f))));
    let _e61 = sphere;
    let _e63 = (_e60 * _e61.xz);
    sphere.x = _e63.x;
    sphere.z = _e63.y;
    let _e68 = sphere;
    let _e79 = fbm3_(((_e68 * vec3<f32>(3.1f, 5.3f, 3.3f)) + vec3<f32>(2.4f, 0.9f, 6.3f)));
    turbulent = _e79;
    let _e81 = sphere;
    let _e89 = fbm3_(((_e81 * 16f) + vec3<f32>(0f, 4.82f, 2.8f)));
    fine = _e89;
    let _e91 = latitude;
    let _e93 = turbulent;
    let _e99 = fine;
    gas = ((_e91 + (0.081f * (_e93 - 0.5f))) + (0.022f * (_e99 - 0.5f)));
    let _e107 = gas;
    let _e111 = gas;
    folds = (0.5f + (0.5f * sin((((_e107 * 37f) + (2.1f * sin((_e111 * 11f)))) + 0.3f))));
    let _e125 = gas;
    let _e129 = gas;
    let _e135 = fine;
    silk = (0.5f + (0.5f * sin((((_e125 * 105f) + (0.85f * cos((_e129 * 22f)))) + _e135))));
    let _e141 = silk;
    let _e145 = lod_1;
    silk = mix(_e141, 0.5f, smoothstep(0.007f, 0.063f, _e145));
    let _e149 = folds;
    let _e152 = silk;
    let _e156 = turbulent;
    let _e159 = sat((((0.48f * _e149) + (0.23f * _e152)) + (0.35f * _e156)));
    brew = _e159;
    let _e181 = ocean;
    let _e182 = jade;
    let _e185 = brew;
    color = mix(_e181, _e182, vec3(smoothstep(0.11f, 0.65f, _e185)));
    let _e190 = color;
    let _e191 = cream;
    let _e195 = brew;
    color = mix(_e190, _e191, vec3((0.94f * smoothstep(0.52f, 0.87f, _e195))));
    let _e200 = color;
    let _e201 = copper;
    let _e205 = brew;
    let _e211 = gas;
    color = mix(_e200, _e201, vec3(((0.63f * smoothstep(0.4f, 0.78f, _e205)) * pow((0.5f + (0.5f * sin(((18f * _e211) + 1.1f)))), 4f))));
    let _e223 = color;
    let _e226 = fine;
    color = (_e223 * (0.79f + (0.34f * _e226)));
    let _e243 = sphere;
    let _e244 = center;
    let _e253 = sphere;
    let _e254 = center;
    storm = vec2<f32>(dot((_e243 - _e244), vec3<f32>(0.97f, -0.23f, -0.06f)), (dot((_e253 - _e254), vec3<f32>(0.22f, 0.97f, -0.14f)) * 1.79f));
    let _e266 = storm;
    eye = length(_e266);
    let _e269 = eye;
    let _e272 = sphere;
    let _e273 = center;
    if ((_e269 < 0.24f) && (dot(_e272, _e273) > 0f)) {
        {
            let _e281 = eye;
            let _e284 = storm;
            let _e286 = storm;
            let _e294 = fine;
            spiral = (0.5f + (0.5f * sin((((74f * _e281) - (5f * atan2(_e284.y, (_e286.x + 0.000001f)))) + (2.8f * _e294)))));
            let _e309 = spiral;
            glow = mix(vec3<f32>(0.48f, 0.17f, 0.15f), vec3<f32>(1f, 0.73f, 0.36f), vec3(_e309));
            let _e313 = color;
            let _e314 = glow;
            let _e319 = eye;
            color = mix(_e313, _e314, vec3((0.86f * (1f - smoothstep(0.105f, 0.229f, _e319)))));
        }
    }
    let _e325 = normal_1;
    sun = dot(_e325, torusSun);
    let _e331 = sun;
    day = smoothstep(-0.16f, 0.86f, _e331);
    let _e334 = color;
    let _e337 = day;
    lit = (_e334 * (0.15f + (1.12f * _e337)));
    let _e343 = normal_1;
    let _e344 = ray_3;
    let _e347 = sat(-(dot(_e343, _e344)));
    limb = pow((1f - _e347), 4f);
    let _e352 = lit;
    let _e357 = limb;
    let _e361 = day;
    lit = (_e352 + ((vec3<f32>(0.14f, 0.55f, 0.82f) * _e357) * (0.13f + (0.65f * _e361))));
    let _e378 = normal_1;
    let _e382 = ringPlane;
    castDistance = (-(dot((_e378 * torusPlanetRadius), torusRingPole)) / _e382);
    let _e385 = normal_1;
    let _e387 = castDistance;
    shadowRadius = length(((_e385 * torusPlanetRadius) + (_e387 * torusSun)));
    let _e394 = castDistance;
    let _e398 = shadowRadius;
    let _e404 = shadowRadius;
    castShadow = ((smoothstep(0f, 0.2f, _e394) * smoothstep(1.47f, 1.63f, _e398)) * (1f - smoothstep(2.35f, 2.54f, _e404)));
    let _e409 = lit;
    let _e412 = castShadow;
    let _e414 = day;
    return (_e409 * (1f - ((0.43f * _e412) * _e414)));
}

fn torusMoon(normal_2: vec3<f32>) -> vec3<f32> {
    var normal_3: vec3<f32>;
    var rock: f32;
    var ridge: f32;
    var sun_1: f32;
    var land: vec3<f32>;

    normal_3 = normal_2;
    let _e41 = normal_3;
    let _e47 = fbm3_(((_e41 * 4.3f) + vec3(0.7f)));
    rock = _e47;
    let _e49 = normal_3;
    let _e55 = noise3_(((_e49 * 24.7f) + vec3(7.3f)));
    ridge = _e55;
    let _e60 = normal_3;
    sun_1 = smoothstep(-0.19f, 0.79f, dot(_e60, torusSun));
    let _e74 = rock;
    land = mix(vec3<f32>(0.28f, 0.116f, 0.17f), vec3<f32>(0.87f, 0.6f, 0.34f), vec3(smoothstep(0.28f, 0.77f, _e74)));
    let _e79 = land;
    let _e82 = ridge;
    land = (_e79 * (0.75f + (0.41f * _e82)));
    let _e86 = land;
    let _e89 = sun_1;
    let _e98 = sun_1;
    return ((_e86 * (0.27f + (0.86f * _e89))) + (vec3<f32>(0.07f, 0.04f, 0.09f) * (1f - _e98)));
}

fn torusRing(q_2: vec3<f32>, rayWidth: f32) -> vec4<f32> {
    var q_3: vec3<f32>;
    var rayWidth_1: f32;
    var radius: f32;
    var lit_1: f32;
    var gap: f32;
    var groove: f32;
    var strands: f32;
    var dust: f32;
    var density_2: f32;
    var c_5: vec3<f32>;
    var behind: f32;
    var castShadow_1: f32;
    var shadow: f32;

    q_3 = q_2;
    rayWidth_1 = rayWidth;
    let _e43 = q_3;
    radius = length(_e43);
    let _e47 = rayWidth_1;
    let _e50 = rayWidth_1;
    let _e52 = radius;
    let _e56 = rayWidth_1;
    let _e59 = rayWidth_1;
    let _e61 = radius;
    lit_1 = (smoothstep((1.44f - _e47), (1.55f + _e50), _e52) * (1f - smoothstep((2.47f - _e56), (2.55f + _e59), _e61)));
    let _e66 = lit_1;
    if (_e66 < 0.001f) {
        return vec4(0f);
    }
    let _e71 = radius;
    let _e75 = rayWidth_1;
    let _e78 = sq(((_e71 - 2.166f) / (0.024f + _e75)));
    gap = exp(-(_e78));
    let _e82 = radius;
    let _e86 = rayWidth_1;
    let _e89 = sq(((_e82 - 2.414f) / (0.01f + _e86)));
    groove = exp(-(_e89));
    let _e95 = radius;
    let _e99 = radius;
    let _e106 = radius;
    strands = (0.5f + (0.5f * sin((((_e95 * 65f) + (1.3f * sin((_e99 * 38f)))) + (0.3f * sin((_e106 * 99f)))))));
    let _e116 = strands;
    let _e120 = rayWidth_1;
    strands = mix(_e116, 0.5f, smoothstep(0.006f, 0.054f, _e120));
    let _e125 = radius;
    let _e129 = radius;
    dust = (0.5f + (0.5f * sin(((_e125 * 20f) + (1.4f * cos((_e129 * 12f)))))));
    let _e139 = lit_1;
    let _e142 = strands;
    let _e146 = dust;
    let _e152 = gap;
    let _e158 = groove;
    density_2 = (((_e139 * ((0.38f + (0.47f * _e142)) + (0.13f * _e146))) * (1f - (0.94f * _e152))) * (1f - (0.78f * _e158)));
    let _e173 = dust;
    let _e177 = strands;
    let _e180 = sat(((0.24f + (0.42f * _e173)) + (0.27f * _e177)));
    c_5 = mix(vec3<f32>(0.45f, 0.34f, 0.52f), vec3<f32>(1f, 0.83f, 0.58f), vec3(_e180));
    let _e184 = c_5;
    let _e192 = radius;
    c_5 = mix(_e184, vec3<f32>(0.32f, 0.68f, 0.75f), vec3((0.59f * smoothstep(2.14f, 2.5f, _e192))));
    let _e197 = q_3;
    behind = dot(_e197, torusSun);
    let _e200 = q_3;
    let _e201 = behind;
    castShadow_1 = length((_e200 - (_e201 * torusSun)));
    let _e209 = castShadow_1;
    let _e217 = behind;
    shadow = ((1f - smoothstep(1.24f, 1.38f, _e209)) * (1f - smoothstep(-0.41f, -0.07f, _e217)));
    let _e222 = c_5;
    let _e225 = q_3;
    let _e237 = sat(dot(normalize((_e225 + vec3(0.00001f))), vec3<f32>(-0.65f, 0.35f, -0.67f)));
    c_5 = (_e222 * (0.98f + (0.23f * _e237)));
    let _e241 = c_5;
    let _e244 = shadow;
    let _e247 = (_e241 * (1f - (0.82f * _e244)));
    let _e248 = density_2;
    return vec4<f32>(_e247.x, _e247.y, _e247.z, _e248);
}

fn torusSphereHit(origin: vec3<f32>, ray_4: vec3<f32>, radius_1: f32, blur_1: f32, coverage: ptr<function, f32>, nearest: ptr<function, f32>) -> f32 {
    var origin_1: vec3<f32>;
    var ray_5: vec3<f32>;
    var radius_2: f32;
    var blur_2: f32;
    var along: f32;
    var front: f32;
    var local_1: f32;

    origin_1 = origin;
    ray_5 = ray_4;
    radius_2 = radius_1;
    blur_2 = blur_1;
    let _e49 = origin_1;
    let _e50 = ray_5;
    along = -(dot(_e49, _e50));
    let _e55 = origin_1;
    let _e56 = origin_1;
    let _e58 = along;
    let _e59 = along;
    (*nearest) = sqrt(max(0f, (dot(_e55, _e56) - (_e58 * _e59))));
    let _e65 = radius_2;
    let _e66 = blur_2;
    let _e68 = radius_2;
    let _e69 = blur_2;
    let _e71 = (*nearest);
    let _e75 = along;
    let _e76 = radius_2;
    (*coverage) = ((1f - smoothstep((_e65 - _e66), (_e68 + _e69), _e71)) * step(0f, (_e75 + _e76)));
    let _e80 = (*coverage);
    if (_e80 < 0.001f) {
        return 10000f;
    }
    let _e84 = along;
    let _e86 = radius_2;
    let _e87 = radius_2;
    let _e89 = (*nearest);
    let _e90 = (*nearest);
    front = (_e84 - sqrt(max(0f, ((_e86 * _e87) - (_e89 * _e90)))));
    let _e97 = front;
    if (_e97 > 0.001f) {
        let _e100 = front;
        local_1 = _e100;
    } else {
        let _e103 = along;
        let _e105 = front;
        local_1 = max(0.001f, ((2f * _e103) - _e105));
    }
    let _e109 = local_1;
    return _e109;
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t: f32, u_2: f32, px: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_1: f32;
    var u_3: f32;
    var px_1: f32;
    var repeatSize: vec3<f32> = vec3<f32>(11.3f, 9.1f, 12.6f);
    var moonCenter: vec3<f32> = vec3<f32>(-2.51f, 1.54f, -0.73f);
    var ro: vec3<f32>;
    var yaw: mat2x2<f32>;
    var pitch: mat2x2<f32>;
    var bank: mat2x2<f32>;
    var lateral: vec3<f32>;
    var background: vec3<f32>;
    var open: f32;
    var color_1: vec3<f32> = vec3(0f);
    var pass_: f32 = 1f;
    var depth: f32 = 0f;
    var index: vec3<f32>;
    var side: vec3<f32>;
    var cellStep: vec3<f32>;
    var inv: vec3<f32>;
    var delta_1: vec3<f32>;
    var next: vec3<f32>;
    var ringAlong: f32;
    var local_2: f32;
    var ringInv: f32;
    var local_3: i32;
    var marchCount: i32;
    var i_1: i32 = 0i;
    var boundary: f32;
    var local_4: vec3<f32>;
    var width: f32;
    var planetCoverage: f32;
    var rim: f32;
    var planet: f32;
    var moonCoverage: f32;
    var moonRim: f32;
    var moon: f32;
    var opaque: f32;
    var ring: f32;
    var ringAlpha: f32;
    var ringTint: vec3<f32>;
    var material: vec4<f32>;
    var ringFog: f32;
    var aspect: f32;
    var fades: f32;
    var visibility: f32;
    var normal_4: vec3<f32>;
    var shade: vec3<f32>;
    var normal_5: vec3<f32>;
    var center_1: f32;
    var halo: f32;
    var crossing: vec3<f32>;

    rd_1 = rd;
    p_15 = p_14;
    t_1 = t;
    u_3 = u_2;
    px_1 = px;
    let _e64 = u_3;
    let _e74 = u_3;
    let _e84 = u_3;
    let _e88 = u_3;
    ro = vec3<f32>((3.1f + (1.17f * sin(((5.8f * _e64) + 0.3f)))), (3.12f + (0.95f * sin(((5.3f * _e74) - 1.6f)))), ((-7.5f + (44.6f * _e84)) + (3.2f * sin((PI * _e88)))));
    let _e98 = u_3;
    let _e103 = rot((-0.08f - (0.153f * sin((PI * _e98)))));
    yaw = _e103;
    let _e109 = u_3;
    let _e116 = rot((-0.12f + (0.095f * sin(((5.7f * _e109) - 0.2f)))));
    pitch = _e116;
    let _e120 = u_3;
    let _e124 = rot((0.19f * sin((6.7f * _e120))));
    bank = _e124;
    let _e126 = rd_1;
    let _e128 = yaw;
    let _e129 = rd_1;
    let _e131 = (_e128 * _e129.xz);
    rd_1.x = _e131.x;
    rd_1.z = _e131.y;
    let _e136 = rd_1;
    let _e138 = pitch;
    let _e139 = rd_1;
    let _e141 = (_e138 * _e139.yz);
    rd_1.y = _e141.x;
    rd_1.z = _e141.y;
    let _e146 = rd_1;
    let _e148 = bank;
    let _e149 = rd_1;
    let _e151 = (_e148 * _e149.xy);
    rd_1.x = _e151.x;
    rd_1.y = _e151.y;
    let _e156 = helm;
    if (_e156.w > 0.5f) {
        {
            let _e160 = helm;
            let _e165 = (_e160.xy * vec2<f32>(16f, 13f));
            lateral = vec3<f32>(_e165.x, _e165.y, 0f);
            let _e171 = lateral;
            let _e173 = yaw;
            let _e174 = lateral;
            let _e176 = (_e173 * _e174.xz);
            lateral.x = _e176.x;
            lateral.z = _e176.y;
            let _e181 = lateral;
            let _e183 = pitch;
            let _e184 = lateral;
            let _e186 = (_e183 * _e184.yz);
            lateral.y = _e186.x;
            lateral.z = _e186.y;
            let _e191 = lateral;
            let _e193 = bank;
            let _e194 = lateral;
            let _e196 = (_e193 * _e194.xy);
            lateral.x = _e196.x;
            lateral.y = _e196.y;
            let _e201 = ro;
            let _e202 = lateral;
            ro = (_e201 + _e202);
        }
    }
    let _e204 = rd_1;
    let _e205 = cosmos(_e204);
    background = (_e205 * vec3<f32>(0.68f, 0.77f, 0.89f));
    let _e212 = rd_1;
    let _e219 = sat(dot(_e212, vec3<f32>(-0.35f, 0.29f, 0.89f)));
    open = pow(_e219, 3f);
    let _e223 = background;
    let _e224 = open;
    let _e232 = rd_1;
    let _e238 = fbm3_(((_e232 * 4.1f) + vec3(4f)));
    background = (_e223 + ((_e224 * vec3<f32>(0.094f, 0.062f, 0.115f)) * (0.44f + (0.56f * _e238))));
    let _e243 = background;
    let _e244 = rd_1;
    let _e246 = sat(dot(_e244, torusSun));
    background = (_e243 + (pow(_e246, 36f) * vec3<f32>(0.37f, 0.21f, 0.11f)));
    let _e262 = ro;
    let _e263 = repeatSize;
    index = floor((_e262 / _e263));
    let _e269 = rd_1;
    side = step(vec3(0f), _e269);
    let _e272 = side;
    cellStep = ((_e272 * 2f) - vec3(1f));
    let _e279 = cellStep;
    let _e282 = rd_1;
    inv = (_e279 / max(vec3(0.00001f), abs(_e282)));
    let _e287 = repeatSize;
    let _e288 = inv;
    delta_1 = (_e287 * abs(_e288));
    let _e292 = index;
    let _e293 = side;
    let _e295 = repeatSize;
    let _e297 = ro;
    let _e299 = inv;
    next = ((((_e292 + _e293) * _e295) - _e297) * _e299);
    let _e302 = rd_1;
    ringAlong = dot(_e302, torusRingPole);
    let _e305 = ringAlong;
    if (_e305 >= 0f) {
        local_2 = 1f;
    } else {
        local_2 = -1f;
    }
    let _e312 = local_2;
    let _e314 = ringAlong;
    ringInv = (_e312 / max(0.0001f, abs(_e314)));
    let _e319 = detail;
    if (_e319 < 0.5f) {
        local_3 = 14i;
    } else {
        local_3 = 19i;
    }
    let _e325 = local_3;
    marchCount = _e325;
    loop {
        let _e329 = i_1;
        if !((_e329 < 19i)) {
            break;
        }
        {
            let _e336 = i_1;
            let _e337 = marchCount;
            let _e339 = pass_;
            let _e343 = depth;
            if (((_e336 >= _e337) || (_e339 < 0.023f)) || (_e343 > 72f)) {
                break;
            }
            let _e347 = next;
            let _e349 = next;
            let _e351 = next;
            boundary = min(_e347.x, min(_e349.y, _e351.z));
            let _e356 = ro;
            let _e357 = index;
            let _e361 = repeatSize;
            local_4 = (_e356 - ((_e357 + vec3(0.5f)) * _e361));
            let _e365 = px_1;
            let _e367 = local_4;
            let _e368 = rd_1;
            width = clamp(((_e365 * max(1f, -(dot(_e367, _e368)))) * 0.39f), 0.0016f, 0.18f);
            let _e381 = local_4;
            let _e382 = rd_1;
            let _e383 = width;
            let _e388 = torusSphereHit(_e381, _e382, torusPlanetRadius, _e383, (&planetCoverage), (&rim));
            planet = _e388;
            let _e392 = local_4;
            let _e393 = moonCenter;
            let _e395 = rd_1;
            let _e397 = width;
            let _e402 = torusSphereHit((_e392 - _e393), _e395, 0.29f, _e397, (&moonCoverage), (&moonRim));
            moon = _e402;
            let _e404 = planet;
            let _e405 = moon;
            opaque = min(_e404, _e405);
            let _e408 = local_4;
            let _e411 = ringInv;
            ring = (-(dot(_e408, torusRingPole)) * _e411);
            ringAlpha = 0f;
            ringTint = vec3(0f);
            let _e419 = ring;
            let _e421 = depth;
            let _e426 = ring;
            let _e427 = boundary;
            let _e432 = ringAlong;
            if (((_e419 > max(0.012f, (_e421 - 0.0003f))) && (_e426 <= (_e427 + 0.0003f))) && (abs(_e432) > 0.0001f)) {
                {
                    let _e437 = local_4;
                    let _e438 = rd_1;
                    let _e439 = ring;
                    let _e443 = width;
                    let _e445 = ringAlong;
                    let _e450 = torusRing((_e437 + (_e438 * _e439)), min(0.095f, (_e443 / max(0.46f, abs(_e445)))));
                    material = _e450;
                    let _e455 = ring;
                    ringFog = (1f - smoothstep(13f, 57f, _e455));
                    let _e462 = width;
                    let _e465 = ringAlong;
                    aspect = smoothstep(0.018f, (0.12f + min(0.03f, _e462)), abs(_e465));
                    let _e469 = material;
                    let _e473 = ring;
                    let _e476 = ringFog;
                    let _e478 = aspect;
                    ringAlpha = (((_e469.w * smoothstep(0.018f, 0.22f, _e473)) * _e476) * _e478);
                    let _e484 = material;
                    let _e490 = ring;
                    ringTint = mix(vec3<f32>(0.16f, 0.15f, 0.235f), _e484.xyz, vec3((0.18f + (0.82f * exp((-0.023f * _e490))))));
                    let _e497 = ring;
                    let _e498 = opaque;
                    if (_e497 < _e498) {
                        {
                            let _e500 = color_1;
                            let _e501 = pass_;
                            let _e502 = ringAlpha;
                            let _e504 = ringTint;
                            color_1 = (_e500 + ((_e501 * _e502) * _e504));
                            let _e507 = pass_;
                            let _e509 = ringAlpha;
                            pass_ = (_e507 * (1f - _e509));
                        }
                    }
                }
            }
            let _e512 = opaque;
            let _e514 = depth;
            let _e519 = opaque;
            let _e520 = boundary;
            if ((_e512 > max(0.002f, (_e514 - 0.0003f))) && (_e519 <= (_e520 + 0.0003f))) {
                {
                    let _e529 = opaque;
                    fades = (0.2f + (0.8f * exp((-0.024f * _e529))));
                    let _e538 = opaque;
                    visibility = (1f - smoothstep(17f, 69f, _e538));
                    let _e542 = planetCoverage;
                    let _e543 = visibility;
                    planetCoverage = (_e542 * _e543);
                    let _e545 = moonCoverage;
                    let _e546 = visibility;
                    moonCoverage = (_e545 * _e546);
                    let _e548 = planet;
                    let _e549 = moon;
                    if (_e548 < _e549) {
                        {
                            let _e551 = local_4;
                            let _e552 = rd_1;
                            let _e553 = planet;
                            normal_4 = normalize(((_e551 + (_e552 * _e553)) + vec3(0.000001f)));
                            let _e561 = normal_4;
                            let _e562 = rd_1;
                            let _e563 = u_3;
                            let _e564 = width;
                            let _e565 = torusPlanet(_e561, _e562, _e563, _e564);
                            shade = _e565;
                            let _e567 = color_1;
                            let _e568 = pass_;
                            let _e569 = planetCoverage;
                            let _e575 = shade;
                            let _e576 = fades;
                            color_1 = (_e567 + ((_e568 * _e569) * mix(vec3<f32>(0.089f, 0.134f, 0.219f), _e575, vec3(_e576))));
                            let _e581 = pass_;
                            let _e583 = planetCoverage;
                            pass_ = (_e581 * (1f - _e583));
                        }
                    } else {
                        {
                            let _e586 = local_4;
                            let _e587 = moonCenter;
                            let _e589 = rd_1;
                            let _e590 = moon;
                            normal_5 = normalize((((_e586 - _e587) + (_e589 * _e590)) + vec3(0.000001f)));
                            let _e598 = color_1;
                            let _e599 = pass_;
                            let _e600 = moonCoverage;
                            let _e606 = normal_5;
                            let _e607 = torusMoon(_e606);
                            let _e608 = fades;
                            color_1 = (_e598 + ((_e599 * _e600) * mix(vec3<f32>(0.122f, 0.094f, 0.146f), _e607, vec3(_e608))));
                            let _e613 = pass_;
                            let _e615 = moonCoverage;
                            pass_ = (_e613 * (1f - _e615));
                        }
                    }
                }
            }
            let _e618 = local_4;
            let _e619 = rd_1;
            center_1 = -(dot(_e618, _e619));
            let _e623 = rim;
            let _e624 = width;
            let _e627 = center_1;
            let _e628 = depth;
            let _e631 = center_1;
            let _e632 = boundary;
            let _e635 = center_1;
            let _e636 = moon;
            if ((((_e623 > (torusPlanetRadius - _e624)) && (_e627 > _e628)) && (_e631 < _e632)) && (_e635 < _e636)) {
                {
                    let _e640 = rim;
                    let _e646 = width;
                    halo = exp((-(max(0f, (_e640 - torusPlanetRadius))) / (0.026f + (0.35f * _e646))));
                    let _e652 = color_1;
                    let _e653 = pass_;
                    let _e654 = halo;
                    let _e662 = planetCoverage;
                    let _e668 = center_1;
                    color_1 = (_e652 + ((((_e653 * _e654) * vec3<f32>(0.06f, 0.23f, 0.42f)) * (1f - _e662)) * (1f - smoothstep(18f, 66f, _e668))));
                }
            }
            let _e673 = ring;
            let _e674 = opaque;
            let _e676 = ringAlpha;
            if ((_e673 >= _e674) && (_e676 > 0f)) {
                {
                    let _e680 = color_1;
                    let _e681 = pass_;
                    let _e682 = ringAlpha;
                    let _e684 = ringTint;
                    color_1 = (_e680 + ((_e681 * _e682) * _e684));
                    let _e687 = pass_;
                    let _e689 = ringAlpha;
                    pass_ = (_e687 * (1f - _e689));
                }
            }
            let _e692 = next;
            let _e693 = boundary;
            crossing = step(_e692, vec3((_e693 + 0.00003f)));
            let _e699 = index;
            let _e700 = crossing;
            let _e701 = cellStep;
            index = (_e699 + (_e700 * _e701));
            let _e704 = next;
            let _e705 = crossing;
            let _e706 = delta_1;
            next = (_e704 + (_e705 * _e706));
            let _e709 = boundary;
            depth = _e709;
        }
        continuing {
            let _e333 = i_1;
            i_1 = (_e333 + 1i);
        }
    }
    let _e710 = color_1;
    let _e711 = pass_;
    let _e712 = background;
    return (_e710 + (_e711 * _e712));
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_2: f32;
    var visiting: bool;
    var local_5: f32;
    var u_4: f32;
    var light_1: vec3<f32>;
    var veil: f32;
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

    let _e39 = aspect_1;
    let _e43 = aspect_1;
    shape_1 = (vec2<f32>(_e39, 1f) / vec2(min(1f, _e43)));
    let _e48 = uv0_1;
    let _e54 = shape_1;
    xy = (((_e48 * 2f) - vec2(1f)) * _e54);
    let _e57 = xy;
    let _e58 = look;
    p_16 = (_e57 / vec2(_e58.z));
    let _e63 = p_16;
    rd_2 = normalize(vec3<f32>(_e63.x, _e63.y, 1.08f));
    let _e70 = helm;
    if (_e70.w > 0.5f) {
        {
            let _e74 = rd_2;
            let _e76 = attitude;
            let _e78 = attitude;
            let _e80 = rd_2;
            let _e82 = attitude;
            let _e84 = rd_2;
            rd_2 = normalize((_e74 + (2f * cross(_e76.xyz, (cross(_e78.xyz, _e80) + (_e82.w * _e84))))));
        }
    } else {
        {
            let _e91 = rd_2;
            let _e93 = look;
            let _e96 = rot(-(_e93.y));
            let _e97 = rd_2;
            let _e99 = (_e96 * _e97.yz);
            rd_2.y = _e99.x;
            rd_2.z = _e99.y;
            let _e104 = rd_2;
            let _e106 = look;
            let _e109 = rot(-(_e106.x));
            let _e110 = rd_2;
            let _e112 = (_e109 * _e110.xz);
            rd_2.x = _e112.x;
            rd_2.z = _e112.y;
        }
    }
    let _e119 = shortSide;
    let _e120 = look;
    px_2 = (2f / max(128f, (_e119 * _e120.z)));
    let _e126 = look;
    visiting = (_e126.w > 0.5f);
    let _e131 = visiting;
    if _e131 {
        let _e132 = phase;
        local_5 = _e132;
    } else {
        let _e135 = phase;
        local_5 = smoothstep(0.045f, 0.97f, _e135);
    }
    let _e138 = local_5;
    u_4 = _e138;
    let _e140 = rd_2;
    let _e141 = p_16;
    let _e142 = u_4;
    let _e145 = u_4;
    let _e146 = px_2;
    let _e147 = journey(_e140, _e141, (_e142 * 20f), _e145, _e146);
    light_1 = _e147;
    let _e153 = uv0_1;
    veil = (1f - (0.19f * smoothstep(0.25f, 1.66f, length(((_e153 * 2f) - vec2(1f))))));
    let _e166 = light_1;
    let _e168 = veil;
    light_1 = (max(vec3(0f), _e166) * _e168);
    let _e170 = visiting;
    if !(_e170) {
        {
            let _e172 = phase;
            arrived = (_e172 >= 0.554f);
            let _e176 = arrived;
            if _e176 {
                let _e178 = phase;
                local_6 = (1f - _e178);
            } else {
                let _e180 = phase;
                local_6 = _e180;
            }
            let _e182 = local_6;
            fraction = _e182;
            let _e184 = xy;
            let _e186 = shape_1;
            proximity = (length(_e184) / length(_e186));
            let _e190 = fraction;
            let _e194 = proximity;
            sweep = ((_e190 * 0.96f) - (0.084f * _e194));
            let _e200 = sweep;
            amount = smoothstep(0.015f, 0.228f, _e200);
            let _e203 = uv0_1;
            outer = (_e203 - vec2(0.5f));
            let _e208 = amount;
            lens = sin((PI * _e208));
            let _e215 = lens;
            let _e218 = outer;
            bent = clamp((vec2(0.5f) + ((1f - (0.13f * _e215)) * _e218)), vec2(0f), vec2(1f));
            let _e229 = arrived;
            if _e229 {
                let _e230 = bent;
                let _e231 = stUV(_e230);
                let _e233 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e231, 0f);
                port = _e233.xyz;
            } else {
                let _e235 = bent;
                let _e236 = stUV(_e235);
                let _e238 = textureSampleLevel(pv_departure_texture, pv_departure_sampler, _e236, 0f);
                port = _e238.xyz;
            }
            let _e240 = port;
            let _e241 = light_1;
            let _e242 = amount;
            let _e245 = lens;
            light_1 = (mix(_e240, _e241, vec3(_e242)) + (_e245 * vec3<f32>(0.024f, 0.068f, 0.14f)));
        }
    }
    let _e252 = light_1;
    let _e253 = pv_fragCoord;
    let _e256 = hash21_(floor(_e253.xy));
    light_1 = (_e252 + vec3(((_e256 - 0.5f) / 369f)));
    let _e263 = light_1;
    let _e268 = clamp(_e263, vec3(0f), vec3(4.5f));
    pv_fragColor = vec4<f32>(_e268.x, _e268.y, _e268.z, 1f);
    return;
}

fn main_1() {
    let _e39 = pv_uniforms;
    look = _e39.pv_look;
    let _e41 = pv_uniforms;
    helm = _e41.pv_helm;
    let _e43 = pv_uniforms;
    attitude = _e43.pv_attitude;
    let _e45 = pv_uniforms;
    phase = _e45.pv_phase;
    let _e47 = pv_uniforms;
    detail = _e47.pv_detail;
    let _e49 = pv_uniforms;
    aspect_1 = _e49.pv_aspect;
    let _e51 = pv_uniforms;
    shortSide = _e51.pv_shortSide;
    let _e53 = pv_uniforms;
    gpuViewportSize = _e53.pv_gpuViewportSize;
    let _e56 = gl_FragCoord_1;
    let _e58 = gpuViewportSize;
    let _e60 = gl_FragCoord_1;
    let _e63 = gl_FragCoord_1;
    let _e64 = _e63.zw;
    pv_fragCoord = vec4<f32>(_e56.x, (_e58.y - _e60.y), _e64.x, _e64.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uv0_: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uv0_1 = uv0_;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e66 = pv_fragColor;
    return FragmentOutput(_e66);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`look`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`helm`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`attitude`,type:`vec4`,count:1,array:!1,offset:32,stride:16,columns:1,rows:4,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:48,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`float`,count:1,array:!1,offset:52,stride:4,columns:1,rows:1,kind:`float`},{name:`aspect`,type:`float`,count:1,array:!1,offset:56,stride:4,columns:1,rows:1,kind:`float`},{name:`shortSide`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:64,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:80,textures:[{name:`grain`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`departure`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`destination`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};