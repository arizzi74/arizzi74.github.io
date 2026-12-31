var e={label:`spacetime-bounce`,vertex:`struct PeriluneUniforms {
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

fn bounceFrame(point: vec3<f32>) -> vec3<f32> {
    var point_1: vec3<f32>;

    point_1 = point;
    let _e38 = point_1;
    let _e42 = rot(-0.49f);
    let _e43 = point_1;
    let _e45 = (_e42 * _e43.xy);
    point_1.x = _e45.x;
    point_1.y = _e45.y;
    let _e50 = point_1;
    return (_e50 * vec3<f32>(0.9f, 1.16f, 0.96f));
}

fn bounceWorld(point_2: vec3<f32>) -> vec3<f32> {
    var point_3: vec3<f32>;

    point_3 = point_2;
    let _e38 = point_3;
    point_3 = (_e38 / vec3<f32>(0.9f, 1.16f, 0.96f));
    let _e44 = point_3;
    let _e47 = rot(0.49f);
    let _e48 = point_3;
    let _e50 = (_e47 * _e48.xy);
    point_3.x = _e50.x;
    point_3.y = _e50.y;
    let _e55 = point_3;
    return _e55;
}

fn bounceFilaments(rd: vec3<f32>, center: vec3<f32>, size_2: f32, wind: f32, heat: f32, newborn: f32, front: f32, lengthInside: f32, transmittance: f32, t: f32, px: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var center_1: vec3<f32>;
    var size_3: f32;
    var wind_1: f32;
    var heat_1: f32;
    var newborn_1: f32;
    var front_1: f32;
    var lengthInside_1: f32;
    var transmittance_1: f32;
    var t_1: f32;
    var px_1: f32;
    var col: vec3<f32> = vec3(0f);
    var local_1: i32;
    var local_2: i32;
    var strands: i32;
    var index: i32 = 0i;
    var i_1: f32;
    var seed_1: f32;
    var orbit: f32;
    var h: f32;
    var radial: f32;
    var n: vec3<f32>;
    var side: vec3<f32>;
    var crosswise: vec3<f32>;
    var edge: f32;
    var nearPoint: vec3<f32>;
    var farPoint: vec3<f32>;
    var first: vec3<f32>;
    var line: vec3<f32>;
    var bow: vec3<f32>;
    var projectedFirst: vec3<f32>;
    var projectedLine: vec3<f32>;
    var projectedBow: vec3<f32>;
    var s_1: f32;
    var refinement: i32;
    var gap: vec3<f32>;
    var tangent: vec3<f32>;
    var shift: f32;
    var where_: vec3<f32>;
    var depth: f32;
    var gap_1: vec3<f32>;
    var d_1: f32;
    var aa: f32;
    var fray: f32;
    var sharp: f32;
    var corona: f32;
    var variance: f32;
    var knots: f32;
    var gate: f32;
    var anchor: f32;
    var knotPosition: vec3<f32>;
    var knotDepth: f32;
    var knotGap: vec3<f32>;
    var point_4: f32;
    var diffraction: f32;
    var knotLight: f32;
    var depthFade: f32;
    var hot: vec3<f32>;
    var cold: vec3<f32>;
    var glow: vec3<f32>;

    rd_1 = rd;
    center_1 = center;
    size_3 = size_2;
    wind_1 = wind;
    heat_1 = heat;
    newborn_1 = newborn;
    front_1 = front;
    lengthInside_1 = lengthInside;
    transmittance_1 = transmittance;
    t_1 = t;
    px_1 = px;
    let _e61 = detail;
    if (_e61 < 0.5f) {
        local_2 = 21i;
    } else {
        let _e65 = detail;
        if (_e65 < 1.5f) {
            local_1 = 34i;
        } else {
            local_1 = 43i;
        }
        let _e71 = local_1;
        local_2 = _e71;
    }
    let _e73 = local_2;
    strands = _e73;
    loop {
        let _e77 = index;
        if !((_e77 < 43i)) {
            break;
        }
        {
            let _e84 = index;
            let _e85 = strands;
            if (_e84 >= _e85) {
                break;
            }
            let _e87 = index;
            i_1 = f32(_e87);
            let _e91 = i_1;
            let _e97 = hash21_(vec2<f32>(((17.3f * _e91) + 2.71f), 2.94f));
            seed_1 = _e97;
            let _e100 = i_1;
            let _e104 = wind_1;
            orbit = ((0.35f + (_e100 * 2.39996f)) + (_e104 * 0.54f));
            let _e109 = i_1;
            let _e112 = strands;
            h = ((((_e109 + 0.49f) / f32(_e112)) * 2f) - 1f);
            let _e122 = h;
            let _e123 = h;
            radial = sqrt(max(0f, (1f - (_e122 * _e123))));
            let _e129 = radial;
            let _e130 = orbit;
            let _e133 = radial;
            let _e134 = orbit;
            let _e137 = h;
            n = vec3<f32>((_e129 * cos(_e130)), (_e133 * sin(_e134)), _e137);
            let _e140 = orbit;
            let _e143 = orbit;
            side = vec3<f32>(-(sin(_e140)), cos(_e143), 0f);
            let _e148 = n;
            let _e149 = side;
            crosswise = cross(_e148, _e149);
            let _e154 = seed_1;
            edge = (0.6f + (0.35f * _e154));
            let _e158 = size_3;
            let _e161 = seed_1;
            let _e162 = sq(_e161);
            let _e165 = n;
            let _e168 = side;
            let _e171 = bounceWorld((((0.08f + (0.48f * _e162)) * _e165) + (0.11f * _e168)));
            nearPoint = (_e158 * _e171);
            let _e174 = size_3;
            let _e175 = edge;
            let _e176 = n;
            let _e179 = i_1;
            let _e184 = side;
            let _e187 = bounceWorld(((_e175 * _e176) + ((0.21f * cos((_e179 * 6.3f))) * _e184)));
            farPoint = (_e174 * _e187);
            let _e190 = center_1;
            let _e191 = nearPoint;
            first = (_e190 + _e191);
            let _e194 = farPoint;
            let _e195 = nearPoint;
            line = (_e194 - _e195);
            let _e198 = size_3;
            let _e201 = seed_1;
            let _e204 = side;
            let _e206 = crosswise;
            let _e211 = i_1;
            let _e216 = wind_1;
            let _e220 = crosswise;
            let _e223 = bounceWorld((((0.74f - (1.15f * _e201)) * (_e204 + (0.34f * _e206))) + (((0.32f * sin((_e211 * 7.7f))) + (_e216 * 0.13f)) * _e220)));
            bow = (_e198 * _e223);
            let _e226 = first;
            let _e227 = rd_1;
            let _e228 = rd_1;
            let _e229 = first;
            projectedFirst = (_e226 - (_e227 * dot(_e228, _e229)));
            let _e234 = line;
            let _e235 = rd_1;
            let _e236 = rd_1;
            let _e237 = line;
            projectedLine = (_e234 - (_e235 * dot(_e236, _e237)));
            let _e242 = bow;
            let _e243 = rd_1;
            let _e244 = rd_1;
            let _e245 = bow;
            projectedBow = (_e242 - (_e243 * dot(_e244, _e245)));
            let _e250 = projectedFirst;
            let _e251 = projectedLine;
            let _e255 = projectedLine;
            let _e256 = projectedLine;
            let _e260 = sat((-(dot(_e250, _e251)) / max(0.0004f, dot(_e255, _e256))));
            s_1 = _e260;
            let _e262 = projectedFirst;
            let _e263 = s_1;
            let _e264 = projectedLine;
            let _e268 = size_3;
            let _e272 = bow;
            if (length((_e262 + (_e263 * _e264))) > ((_e268 * 0.081f) + (0.26f * length(_e272)))) {
                continue;
            }
            refinement = 0i;
            loop {
                let _e279 = refinement;
                if !((_e279 < 2i)) {
                    break;
                }
                {
                    let _e286 = projectedFirst;
                    let _e287 = s_1;
                    let _e288 = projectedLine;
                    let _e290 = s_1;
                    let _e292 = projectedBow;
                    gap = (_e286 + (_e287 * (_e288 + ((1f - _e290) * _e292))));
                    let _e298 = projectedLine;
                    let _e301 = s_1;
                    let _e304 = projectedBow;
                    tangent = (_e298 + ((1f - (2f * _e301)) * _e304));
                    let _e308 = gap;
                    let _e309 = tangent;
                    let _e312 = tangent;
                    let _e313 = tangent;
                    let _e316 = gap;
                    let _e317 = projectedBow;
                    shift = (dot(_e308, _e309) / max(0.0006f, (dot(_e312, _e313) - (2f * dot(_e316, _e317)))));
                    let _e324 = s_1;
                    let _e325 = shift;
                    let _e331 = sat((_e324 - clamp(_e325, -0.31f, 0.31f)));
                    s_1 = _e331;
                }
                continuing {
                    let _e283 = refinement;
                    refinement = (_e283 + 1i);
                }
            }
            let _e332 = first;
            let _e333 = s_1;
            let _e334 = line;
            let _e336 = s_1;
            let _e338 = bow;
            where_ = (_e332 + (_e333 * (_e334 + ((1f - _e336) * _e338))));
            let _e344 = where_;
            let _e345 = rd_1;
            depth = dot(_e344, _e345);
            let _e348 = depth;
            if (_e348 < 0.038f) {
                continue;
            }
            let _e351 = where_;
            let _e352 = rd_1;
            let _e353 = depth;
            gap_1 = (_e351 - (_e352 * _e353));
            let _e357 = gap_1;
            d_1 = length(_e357);
            let _e361 = px_1;
            let _e362 = depth;
            aa = max(0.002f, ((_e361 * _e362) * 0.5f));
            let _e368 = where_;
            let _e369 = size_3;
            let _e375 = t_1;
            let _e378 = seed_1;
            let _e383 = noise3_((((_e368 / vec3(_e369)) * 16f) + vec3<f32>((0.14f * _e375), 3.2f, (_e378 * 12f))));
            fray = _e383;
            let _e387 = d_1;
            let _e388 = aa;
            let _e389 = size_3;
            let _e392 = fray;
            let _e398 = sq((_e387 / max(_e388, (_e389 * (0.0014f + (0.0039f * _e392))))));
            sharp = exp((-1.3f * _e398));
            let _e404 = d_1;
            let _e405 = size_3;
            let _e408 = fray;
            let _e413 = sq((_e404 / (_e405 * (0.011f + (0.01f * _e408)))));
            corona = exp((-1.55f * _e413));
            let _e417 = s_1;
            let _e420 = seed_1;
            let _e423 = t_1;
            let _e428 = noise3_(vec3<f32>((_e417 * 14.3f), (_e420 * 21f), (-(_e423) * 0.16f)));
            variance = _e428;
            let _e432 = variance;
            knots = smoothstep(0.43f, 0.85f, _e432);
            let _e437 = s_1;
            let _e442 = s_1;
            gate = (smoothstep(0.018f, 0.25f, _e437) * (1f - smoothstep(0.69f, 1f, _e442)));
            let _e449 = seed_1;
            anchor = (0.26f + (0.59f * _e449));
            let _e453 = first;
            let _e454 = anchor;
            let _e455 = line;
            let _e457 = anchor;
            let _e459 = bow;
            knotPosition = (_e453 + (_e454 * (_e455 + ((1f - _e457) * _e459))));
            let _e465 = knotPosition;
            let _e466 = rd_1;
            knotDepth = dot(_e465, _e466);
            let _e469 = knotPosition;
            let _e470 = rd_1;
            let _e471 = knotDepth;
            knotGap = (_e469 - (_e470 * _e471));
            let _e477 = knotGap;
            let _e479 = aa;
            let _e482 = size_3;
            let _e487 = sq((length(_e477) / max((_e479 * 1.19f), (_e482 * 0.004f))));
            point_4 = exp((-1.8f * _e487));
            let _e493 = knotGap;
            let _e500 = aa;
            let _e501 = size_3;
            let _e506 = sq((length((_e493 * vec3<f32>(0.21f, 1f, 1f))) / max(_e500, (_e501 * 0.0028f))));
            diffraction = exp((-1.9f * _e506));
            let _e511 = point_4;
            let _e514 = diffraction;
            let _e519 = knotDepth;
            knotLight = (((0.34f * _e511) + (0.1f * _e514)) * smoothstep(0.038f, 0.2f, _e519));
            let _e524 = transmittance_1;
            let _e525 = depth;
            let _e526 = front_1;
            let _e529 = lengthInside_1;
            let _e532 = sat(((_e525 - _e526) / max(0.01f, _e529)));
            depthFade = mix(1f, _e524, _e532);
            let _e543 = heat_1;
            let _e546 = seed_1;
            hot = mix(vec3<f32>(0.83f, 0.29f, 0.36f), vec3<f32>(1f, 0.67f, 0.25f), vec3((_e543 * (0.42f + (0.58f * _e546)))));
            let _e561 = seed_1;
            cold = mix(vec3<f32>(0.22f, 0.64f, 0.89f), vec3<f32>(0.62f, 1f, 0.88f), vec3(_e561));
            let _e565 = hot;
            let _e566 = cold;
            let _e567 = newborn_1;
            glow = mix(_e565, _e566, vec3(_e567));
            let _e571 = col;
            let _e572 = glow;
            let _e573 = gate;
            let _e576 = knots;
            let _e579 = corona;
            let _e583 = knots;
            let _e586 = sharp;
            let _e590 = knotLight;
            let _e593 = heat_1;
            let _e599 = depthFade;
            let _e603 = depth;
            col = (_e571 + (((_e572 * ((_e573 * (((0.04f + (0.1f * _e576)) * _e579) + ((0.11f + (0.44f * _e583)) * _e586))) + (_e590 * (0.52f + (0.66f * _e593))))) * _e599) * smoothstep(0.038f, 0.38f, _e603)));
        }
        continuing {
            let _e81 = index;
            index = (_e81 + 1i);
        }
    }
    let _e607 = col;
    return _e607;
}

fn bounceStars(rd_2: vec3<f32>, origin: vec3<f32>, size_4: f32, newborn_2: f32, t_2: f32, px_2: f32) -> vec3<f32> {
    var rd_3: vec3<f32>;
    var origin_1: vec3<f32>;
    var size_5: f32;
    var newborn_3: f32;
    var t_3: f32;
    var px_3: f32;
    var col_1: vec3<f32> = vec3(0f);
    var star: i32 = 0i;
    var i_2: f32;
    var seed_2: f32;
    var height: f32;
    var angle: f32;
    var outward: vec3<f32>;
    var position: vec3<f32>;
    var depth_1: f32;
    var gap_2: vec3<f32>;
    var d_2: f32;
    var spread: f32;
    var light_1: f32;
    var corona_1: f32;
    var streak: f32;
    var tint: vec3<f32>;

    rd_3 = rd_2;
    origin_1 = origin;
    size_5 = size_4;
    newborn_3 = newborn_2;
    t_3 = t_2;
    px_3 = px_2;
    loop {
        let _e53 = star;
        if !((_e53 < 32i)) {
            break;
        }
        {
            let _e60 = star;
            i_2 = f32(_e60);
            let _e64 = i_2;
            let _e68 = hash21_(vec2<f32>(48.2f, (_e64 + 0.43f)));
            seed_2 = _e68;
            let _e70 = i_2;
            height = (((_e70 + 0.5f) / 16f) - 1f);
            let _e79 = i_2;
            let _e82 = t_3;
            angle = ((2.39996f * _e79) + (0.04f * _e82));
            let _e86 = angle;
            let _e89 = height;
            let _e90 = height;
            let _e95 = height;
            let _e96 = angle;
            let _e99 = height;
            let _e100 = height;
            outward = vec3<f32>((cos(_e86) * sqrt((1f - (_e89 * _e90)))), _e95, (sin(_e96) * sqrt((1f - (_e99 * _e100)))));
            let _e107 = origin_1;
            let _e108 = outward;
            let _e109 = size_5;
            let _e113 = seed_2;
            position = (_e107 + ((_e108 * _e109) * (0.18f + (0.65f * _e113))));
            let _e119 = rd_3;
            let _e120 = position;
            depth_1 = dot(_e119, _e120);
            let _e123 = depth_1;
            if (_e123 < 0.08f) {
                continue;
            }
            let _e126 = rd_3;
            let _e127 = depth_1;
            let _e129 = position;
            gap_2 = ((_e126 * _e127) - _e129);
            let _e132 = gap_2;
            d_2 = length(_e132);
            let _e136 = px_3;
            let _e137 = depth_1;
            spread = max(0.007f, ((_e136 * _e137) * 0.52f));
            let _e145 = d_2;
            let _e146 = spread;
            let _e148 = sq((_e145 / _e146));
            light_1 = exp((-1.75f * _e148));
            let _e154 = d_2;
            let _e157 = seed_2;
            let _e161 = sq((_e154 / (0.039f + (0.039f * _e157))));
            corona_1 = exp((-2.2f * _e161));
            let _e167 = gap_2;
            let _e174 = spread;
            let _e178 = sq((length((_e167 * vec3<f32>(0.18f, 1.6f, 1f))) / (_e174 * 0.78f)));
            streak = exp((-2.3f * _e178));
            let _e190 = seed_2;
            tint = mix(vec3<f32>(0.39f, 0.8f, 1f), vec3<f32>(1f, 0.76f, 0.39f), vec3(_e190));
            let _e194 = col_1;
            let _e195 = tint;
            let _e196 = light_1;
            let _e199 = seed_2;
            let _e204 = corona_1;
            let _e208 = streak;
            let _e214 = depth_1;
            col_1 = (_e194 + ((_e195 * (((_e196 * (0.59f + (0.92f * _e199))) + (0.29f * _e204)) + (0.19f * _e208))) * smoothstep(0.08f, 0.52f, _e214)));
        }
        continuing {
            let _e57 = star;
            star = (_e57 + 1i);
        }
    }
    let _e218 = col_1;
    let _e219 = newborn_3;
    return (_e218 * _e219);
}

fn journey(rd_4: vec3<f32>, p_14: vec2<f32>, t_4: f32, u: f32, px_4: f32) -> vec3<f32> {
    var rd_5: vec3<f32>;
    var p_15: vec2<f32>;
    var t_5: f32;
    var u_1: f32;
    var px_5: f32;
    var compression: f32;
    var expansion: f32;
    var heat_2: f32;
    var newborn_4: f32;
    var size_6: f32;
    var source: vec3<f32> = vec3<f32>(0.13f, 0.32f, 6.05f);
    var eye: vec3<f32>;
    var center_2: vec3<f32>;
    var from_: vec3<f32>;
    var ray_2: vec3<f32>;
    var rayLength2_: f32;
    var along: f32;
    var discriminant: f32;
    var distant: vec3<f32>;
    var col_2: vec3<f32>;
    var entry: f32;
    var exitDistance: f32;
    var lengthInside_2: f32;
    var local_3: f32;
    var local_4: f32;
    var samples: f32;
    var stride: f32;
    var opticalStride: f32;
    var transmittance_2: f32 = 1f;
    var light_2: vec3<f32> = vec3(0f);
    var pulseRadius: f32;
    var wave: f32;
    var wind_2: f32;
    var gasColor: vec3<f32>;
    var coolThread: vec3<f32>;
    var layer: i32 = 0i;
    var depth_2: f32;
    var q_2: vec3<f32>;
    var radius: f32;
    var radial_1: vec3<f32>;
    var roll: f32;
    var weather: f32;
    var grainField: f32;
    var warped: vec3<f32>;
    var crease: f32;
    var crossweave: f32;
    var ridge: f32;
    var curls: f32;
    var web: f32;
    var cloud: f32;
    var envelope: f32;
    var pressureFront: f32;
    var frontGlow: f32;
    var inner: f32;
    var embers: f32;
    var filament: vec3<f32>;
    var radiant: vec3<f32>;
    var density_2: f32;
    var nearest: f32;
    var gap_3: f32;
    var heart: f32;
    var heartGlow: f32;
    var core: vec3<f32>;

    rd_5 = rd_4;
    p_15 = p_14;
    t_5 = t_4;
    u_1 = u;
    px_5 = px_4;
    let _e49 = u_1;
    compression = (1f - smoothstep(0.03f, 0.52f, _e49));
    let _e55 = u_1;
    expansion = smoothstep(0.52f, 1f, _e55);
    let _e58 = u_1;
    let _e63 = sq(((_e58 - 0.515f) / 0.102f));
    heat_2 = exp(-(_e63));
    let _e69 = u_1;
    newborn_4 = smoothstep(0.56f, 0.89f, _e69);
    let _e74 = compression;
    let _e78 = expansion;
    size_6 = ((3.32f + (5.38f * _e74)) + (7.77f * _e78));
    let _e89 = u_1;
    let _e101 = u_1;
    let _e109 = u_1;
    eye = vec3<f32>(((0.62f * cos(((4f * _e89) + 0.4f))) - 0.16f), (-0.27f + (0.31f * sin((3.9f * _e101)))), (-8.7f + (16.9f * _e109)));
    let _e114 = helm;
    if (_e114.w > 0.5f) {
        let _e118 = eye;
        let _e120 = eye;
        let _e122 = helm;
        let _e130 = size_6;
        let _e134 = (_e120.xy + ((_e122.xy * vec2<f32>(1f, 0.78f)) * (3.82f + (0.2f * _e130))));
        eye.x = _e134.x;
        eye.y = _e134.y;
    }
    let _e139 = source;
    let _e140 = eye;
    center_2 = (_e139 - _e140);
    let _e143 = center_2;
    let _e145 = bounceFrame(-(_e143));
    let _e146 = size_6;
    from_ = (_e145 / vec3(_e146));
    let _e150 = rd_5;
    let _e151 = bounceFrame(_e150);
    let _e152 = size_6;
    ray_2 = (_e151 / vec3(_e152));
    let _e156 = ray_2;
    let _e157 = ray_2;
    rayLength2_ = dot(_e156, _e157);
    let _e160 = from_;
    let _e161 = ray_2;
    along = dot(_e160, _e161);
    let _e164 = along;
    let _e165 = along;
    let _e167 = rayLength2_;
    let _e168 = from_;
    let _e169 = from_;
    discriminant = ((_e164 * _e165) - (_e167 * (dot(_e168, _e169) - 1f)));
    let _e176 = rd_5;
    let _e177 = cosmos(_e176);
    distant = _e177;
    let _e179 = distant;
    let _e188 = newborn_4;
    col_2 = (_e179 * mix(vec3<f32>(0.75f, 0.59f, 0.82f), vec3<f32>(0.66f, 0.92f, 0.96f), vec3(_e188)));
    let _e193 = col_2;
    let _e195 = newborn_4;
    let _e197 = rd_5;
    let _e198 = farSky(_e197);
    col_2 = (_e193 + ((0.14f * _e195) * _e198));
    let _e201 = discriminant;
    if (_e201 <= 0f) {
        let _e204 = col_2;
        return _e204;
    }
    let _e206 = along;
    let _e208 = discriminant;
    let _e211 = rayLength2_;
    entry = max(0.034f, ((-(_e206) - sqrt(_e208)) / _e211));
    let _e215 = along;
    let _e217 = discriminant;
    let _e220 = rayLength2_;
    exitDistance = ((-(_e215) + sqrt(_e217)) / _e220);
    let _e223 = exitDistance;
    let _e224 = entry;
    if (_e223 <= _e224) {
        let _e226 = col_2;
        return _e226;
    }
    let _e227 = exitDistance;
    let _e228 = entry;
    lengthInside_2 = (_e227 - _e228);
    let _e231 = detail;
    if (_e231 < 0.5f) {
        local_4 = 27f;
    } else {
        let _e235 = detail;
        if (_e235 < 1.5f) {
            local_3 = 43f;
        } else {
            local_3 = 61f;
        }
        let _e241 = local_3;
        local_4 = _e241;
    }
    let _e243 = local_4;
    samples = _e243;
    let _e245 = lengthInside_2;
    let _e246 = samples;
    stride = (_e245 / _e246);
    let _e249 = stride;
    let _e250 = size_6;
    opticalStride = (_e249 / _e250);
    let _e262 = u_1;
    pulseRadius = (0.18f + (0.93f * smoothstep(0.48f, 0.78f, _e262)));
    let _e269 = u_1;
    let _e274 = u_1;
    wave = (smoothstep(0.44f, 0.53f, _e269) * (1f - smoothstep(0.66f, 0.82f, _e274)));
    let _e279 = u_1;
    wind_2 = ((_e279 - 0.52f) * 2.2f);
    let _e293 = newborn_4;
    gasColor = mix(vec3<f32>(0.47f, 0.15f, 0.55f), vec3<f32>(0.059f, 0.44f, 0.66f), vec3(_e293));
    let _e305 = newborn_4;
    coolThread = mix(vec3<f32>(0.58f, 0.18f, 0.66f), vec3<f32>(0.23f, 0.9f, 0.98f), vec3(_e305));
    loop {
        let _e311 = layer;
        if !((_e311 < 61i)) {
            break;
        }
        {
            let _e318 = layer;
            let _e320 = samples;
            let _e322 = transmittance_2;
            if ((f32(_e318) >= _e320) || (_e322 < 0.012f)) {
                break;
            }
            let _e326 = entry;
            let _e327 = layer;
            let _e331 = stride;
            depth_2 = (_e326 + ((f32(_e327) + 0.5f) * _e331));
            let _e335 = from_;
            let _e336 = ray_2;
            let _e337 = depth_2;
            q_2 = (_e335 + (_e336 * _e337));
            let _e341 = q_2;
            radius = length(_e341);
            let _e344 = q_2;
            let _e346 = radius;
            radial_1 = (_e344 / vec3(max(0.12f, _e346)));
            let _e352 = radius;
            let _e354 = wind_2;
            let _e357 = radius;
            let _e361 = wind_2;
            roll = (((0.52f * _e352) + _e354) + (0.16f * sin(((_e357 * 10f) - (5.5f * _e361)))));
            let _e368 = radial_1;
            let _e370 = roll;
            let _e371 = rot(_e370);
            let _e372 = radial_1;
            let _e374 = (_e371 * _e372.xy);
            radial_1.x = _e374.x;
            radial_1.y = _e374.y;
            let _e379 = q_2;
            let _e383 = wind_2;
            let _e390 = noise3_(((_e379 * 6.1f) + vec3<f32>(3.8f, (-(_e383) * 0.41f), 5.1f)));
            weather = _e390;
            let _e392 = q_2;
            let _e395 = wind_2;
            let _e402 = noise3_(((_e392 * 14.9f) - (_e395 * vec3<f32>(1.3f, 0.7f, 0.62f))));
            grainField = _e402;
            let _e404 = radial_1;
            let _e405 = weather;
            warped = (_e404 + ((_e405 - 0.5f) * vec3<f32>(0.43f, -0.57f, 0.32f)));
            let _e417 = warped;
            let _e421 = warped;
            let _e426 = warped;
            let _e430 = radius;
            let _e438 = warped;
            let _e442 = warped;
            let _e447 = wind_2;
            crease = (sin((((6.6f * _e417.x) + (3.1f * _e421.z)) + sin(((5.1f * _e426.y) - (2.9f * _e430))))) + (0.59f * sin((((8.7f * _e438.y) + (2.7f * _e442.z)) - (1.3f * _e447)))));
            let _e455 = warped;
            let _e459 = warped;
            let _e464 = warped;
            let _e468 = radius;
            let _e476 = warped;
            let _e480 = warped;
            let _e485 = radius;
            let _e488 = wind_2;
            crossweave = (sin((((6.8f * _e455.z) - (2.8f * _e459.y)) + sin(((5.4f * _e464.x) + (3.4f * _e468))))) + (0.54f * sin(((((8.1f * _e476.x) + (5.9f * _e480.y)) + (3.8f * _e485)) + _e488))));
            let _e496 = crease;
            let _e497 = sq(_e496);
            let _e498 = crossweave;
            let _e499 = sq(_e498);
            ridge = exp((-5.4f * (_e497 + _e499)));
            let _e506 = crease;
            let _e507 = sq(_e506);
            let _e512 = grainField;
            curls = (exp((-3.7f * _e507)) * (0.2f + (0.8f * _e512)));
            let _e517 = ridge;
            let _e520 = grainField;
            web = (_e517 * (0.27f + (0.73f * _e520)));
            let _e527 = weather;
            let _e530 = grainField;
            cloud = smoothstep(0.32f, 0.82f, ((_e527 * 0.74f) + (_e530 * 0.48f)));
            let _e539 = radius;
            let _e544 = radius;
            envelope = ((1f - smoothstep(0.55f, 1f, _e539)) * smoothstep(0.035f, 0.17f, _e544));
            let _e548 = radius;
            let _e549 = pulseRadius;
            let _e551 = weather;
            let _e559 = sq((((_e548 - _e549) + ((_e551 - 0.5f) * 0.083f)) / 0.052f));
            pressureFront = exp(-(_e559));
            let _e563 = pressureFront;
            let _e564 = wave;
            let _e568 = ridge;
            let _e572 = cloud;
            frontGlow = ((_e563 * _e564) * ((0.09f + (0.64f * _e568)) + (0.28f * _e572)));
            let _e577 = radius;
            let _e581 = heat_2;
            inner = exp((-(_e577) * (4.8f + (1.7f * _e581))));
            let _e587 = cloud;
            let _e588 = web;
            let _e592 = grainField;
            embers = ((_e587 * _e588) * smoothstep(0.35f, 0.8f, _e592));
            let _e596 = coolThread;
            let _e603 = newborn_4;
            let _e607 = heat_2;
            let _e611 = inner;
            let _e614 = sat((((0.3f * (1f - _e603)) + (0.68f * _e607)) + (0.21f * _e611)));
            filament = mix(_e596, vec3<f32>(1f, 0.32f, 0.086f), vec3(_e614));
            let _e618 = gasColor;
            let _e620 = cloud;
            let _e623 = curls;
            let _e627 = envelope;
            radiant = ((_e618 * ((0.4f * _e620) + (0.24f * _e623))) * _e627);
            let _e630 = radiant;
            let _e631 = filament;
            let _e633 = web;
            let _e636 = embers;
            let _e640 = envelope;
            radiant = (_e630 + ((_e631 * ((3.23f * _e633) + (2.7f * _e636))) * _e640));
            let _e643 = radiant;
            let _e648 = frontGlow;
            radiant = (_e643 + ((vec3<f32>(1f, 0.49f, 0.14f) * _e648) * 2.17f));
            let _e653 = radiant;
            let _e658 = inner;
            let _e662 = heat_2;
            let _e668 = weather;
            radiant = (_e653 + (((vec3<f32>(1f, 0.47f, 0.16f) * _e658) * (0.24f + (1.67f * _e662))) * (0.42f + (0.58f * _e668))));
            let _e674 = cloud;
            let _e676 = envelope;
            let _e679 = curls;
            let _e681 = envelope;
            let _e685 = frontGlow;
            density_2 = ((((0.83f * _e674) * _e676) + ((0.55f * _e679) * _e681)) + (0.24f * _e685));
            let _e689 = light_2;
            let _e690 = transmittance_2;
            let _e691 = radiant;
            let _e693 = opticalStride;
            light_2 = (_e689 + ((_e690 * _e691) * _e693));
            let _e696 = transmittance_2;
            let _e697 = density_2;
            let _e699 = opticalStride;
            transmittance_2 = (_e696 * exp((-(_e697) * _e699)));
        }
        continuing {
            let _e315 = layer;
            layer = (_e315 + 1i);
        }
    }
    let _e703 = center_2;
    let _e704 = rd_5;
    nearest = dot(_e703, _e704);
    let _e707 = center_2;
    let _e708 = rd_5;
    let _e709 = nearest;
    gap_3 = length((_e707 - (_e708 * _e709)));
    let _e716 = heat_2;
    let _e719 = size_6;
    heart = ((0.08f + (0.14f * _e716)) * _e719);
    let _e724 = gap_3;
    let _e725 = heart;
    let _e727 = sq((_e724 / _e725));
    let _e732 = nearest;
    heartGlow = (exp((-1.45f * _e727)) * smoothstep(0.035f, 0.73f, _e732));
    let _e744 = heat_2;
    core = mix(vec3<f32>(0.93f, 0.37f, 0.14f), vec3<f32>(1f, 0.87f, 0.59f), vec3(_e744));
    let _e748 = col_2;
    let _e749 = transmittance_2;
    let _e751 = light_2;
    let _e753 = core;
    let _e754 = heartGlow;
    let _e758 = heat_2;
    let _e762 = transmittance_2;
    col_2 = (((_e748 * _e749) + _e751) + (((_e753 * _e754) * (0.22f + (0.75f * _e758))) * _e762));
    let _e765 = col_2;
    let _e766 = rd_5;
    let _e767 = center_2;
    let _e768 = size_6;
    let _e769 = wind_2;
    let _e770 = heat_2;
    let _e771 = newborn_4;
    let _e772 = entry;
    let _e773 = lengthInside_2;
    let _e774 = transmittance_2;
    let _e775 = t_5;
    let _e776 = px_5;
    let _e777 = bounceFilaments(_e766, _e767, _e768, _e769, _e770, _e771, _e772, _e773, _e774, _e775, _e776);
    col_2 = (_e765 + _e777);
    let _e779 = newborn_4;
    if (_e779 > 0f) {
        let _e782 = col_2;
        let _e783 = rd_5;
        let _e784 = center_2;
        let _e785 = size_6;
        let _e786 = newborn_4;
        let _e787 = t_5;
        let _e788 = px_5;
        let _e789 = bounceStars(_e783, _e784, _e785, _e786, _e787, _e788);
        let _e790 = transmittance_2;
        col_2 = (_e782 + (_e789 * _e790));
    }
    let _e793 = col_2;
    return _e793;
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_6: vec3<f32>;
    var px_6: f32;
    var visiting: bool;
    var local_5: f32;
    var u_2: f32;
    var light_3: vec3<f32>;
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
    rd_6 = normalize(vec3<f32>(_e60.x, _e60.y, 1.08f));
    let _e67 = helm;
    if (_e67.w > 0.5f) {
        {
            let _e71 = rd_6;
            let _e73 = attitude;
            let _e75 = attitude;
            let _e77 = rd_6;
            let _e79 = attitude;
            let _e81 = rd_6;
            rd_6 = normalize((_e71 + (2f * cross(_e73.xyz, (cross(_e75.xyz, _e77) + (_e79.w * _e81))))));
        }
    } else {
        {
            let _e88 = rd_6;
            let _e90 = look;
            let _e93 = rot(-(_e90.y));
            let _e94 = rd_6;
            let _e96 = (_e93 * _e94.yz);
            rd_6.y = _e96.x;
            rd_6.z = _e96.y;
            let _e101 = rd_6;
            let _e103 = look;
            let _e106 = rot(-(_e103.x));
            let _e107 = rd_6;
            let _e109 = (_e106 * _e107.xz);
            rd_6.x = _e109.x;
            rd_6.z = _e109.y;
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
        local_5 = _e129;
    } else {
        let _e132 = phase;
        local_5 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_5;
    u_2 = _e135;
    let _e137 = rd_6;
    let _e138 = p_16;
    let _e139 = u_2;
    let _e142 = u_2;
    let _e143 = px_6;
    let _e144 = journey(_e137, _e138, (_e139 * 20f), _e142, _e143);
    light_3 = _e144;
    let _e150 = uv0_1;
    veil = (1f - (0.19f * smoothstep(0.25f, 1.66f, length(((_e150 * 2f) - vec2(1f))))));
    let _e163 = light_3;
    let _e165 = veil;
    light_3 = (max(vec3(0f), _e163) * _e165);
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
            let _e238 = light_3;
            let _e239 = amount;
            let _e242 = lens;
            light_3 = (mix(_e237, _e238, vec3(_e239)) + (_e242 * vec3<f32>(0.024f, 0.068f, 0.14f)));
        }
    }
    let _e249 = light_3;
    let _e250 = pv_fragCoord;
    let _e253 = hash21_(floor(_e250.xy));
    light_3 = (_e249 + vec3(((_e253 - 0.5f) / 369f)));
    let _e260 = light_3;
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