var e={label:`spacetime-strain`,vertex:`struct PeriluneUniforms {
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

fn strainPolarization(displacement: vec2<f32>, phase: f32, strength: f32) -> vec2<f32> {
    var displacement_1: vec2<f32>;
    var phase_1: f32;
    var strength_1: f32;
    var plus: f32;
    var crossMode: f32;
    var change: vec2<f32>;

    displacement_1 = displacement;
    phase_1 = phase;
    strength_1 = strength;
    let _e42 = phase_1;
    plus = cos(_e42);
    let _e46 = phase_1;
    crossMode = (0.65f * sin(_e46));
    let _e50 = plus;
    let _e51 = displacement_1;
    let _e54 = crossMode;
    let _e55 = displacement_1;
    let _e59 = crossMode;
    let _e60 = displacement_1;
    let _e63 = plus;
    let _e64 = displacement_1;
    change = vec2<f32>(((_e50 * _e51.x) + (_e54 * _e55.y)), ((_e59 * _e60.x) - (_e63 * _e64.y)));
    let _e70 = change;
    let _e71 = strength_1;
    return (_e70 * _e71);
}

fn strainStars(ray_2: vec3<f32>, travel: f32, source: vec2<f32>, eye: vec2<f32>, t: f32, px: f32) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var travel_1: f32;
    var source_1: vec2<f32>;
    var eye_1: vec2<f32>;
    var t_1: f32;
    var px_1: f32;
    var light_1: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var layer: f32;
    var depth: f32;
    var distance_: f32;
    var pointOnSheet: vec2<f32>;
    var relative: vec2<f32>;
    var rho: f32;
    var wave: f32;
    var spacing: f32;
    var key: vec2<f32>;
    var cell: vec2<f32>;
    var seed_1: f32;
    var point: vec2<f32>;
    var radius: f32;
    var rare: f32;
    var width: f32;
    var aa: f32;
    var coreWidth: f32;
    var core: f32;
    var halo: f32;
    var spikePoint: vec2<f32>;
    var spikes: f32;
    var hue_2: vec3<f32>;
    var alpha: f32;

    ray_3 = ray_2;
    travel_1 = travel;
    source_1 = source;
    eye_1 = eye;
    t_1 = t;
    px_1 = px;
    let _e51 = ray_3;
    if (_e51.z <= 0.048f) {
        let _e55 = light_1;
        return _e55;
    }
    loop {
        let _e58 = i_1;
        if !((_e58 < 3i)) {
            break;
        }
        {
            let _e65 = i_1;
            layer = f32(_e65);
            let _e70 = layer;
            let _e73 = travel_1;
            depth = ((1.8f + (4.1f * _e70)) - _e73);
            let _e76 = depth;
            let _e77 = ray_3;
            distance_ = (_e76 / _e77.z);
            let _e81 = distance_;
            if (_e81 < 0.16f) {
                continue;
            }
            let _e84 = eye_1;
            let _e85 = ray_3;
            let _e87 = distance_;
            pointOnSheet = (_e84 + (_e85.xy * _e87));
            let _e91 = pointOnSheet;
            let _e92 = source_1;
            relative = (_e91 - _e92);
            let _e95 = relative;
            rho = length(_e95);
            let _e98 = rho;
            let _e100 = t_1;
            let _e105 = layer;
            let _e110 = layer;
            wave = (((_e98 - (0.6f * _e100)) * (4.8f + (0.63f * _e105))) + (0.64f * _e110));
            let _e114 = pointOnSheet;
            let _e115 = relative;
            let _e116 = wave;
            let _e120 = rho;
            let _e124 = strainPolarization(_e115, _e116, (0.092f * exp((-0.25f * _e120))));
            pointOnSheet = (_e114 + _e124);
            let _e128 = layer;
            spacing = (0.32f + (0.31f * _e128));
            let _e132 = pointOnSheet;
            let _e133 = spacing;
            let _e140 = layer;
            key = ((_e132 / vec2(_e133)) + (vec2<f32>(29.3f, 73.1f) * (1f + _e140)));
            let _e145 = key;
            cell = floor(_e145);
            let _e148 = cell;
            let _e149 = hash21_(_e148);
            seed_1 = _e149;
            let _e151 = key;
            let _e155 = cell;
            let _e159 = hash21_((_e155 + vec2(17f)));
            let _e160 = cell;
            let _e164 = hash21_((_e160 - vec2(31.7f)));
            point = (fract(_e151) - (vec2(0.18f) + (0.64f * vec2<f32>(_e159, _e164))));
            let _e171 = point;
            radius = length(_e171);
            let _e176 = seed_1;
            rare = smoothstep(0.895f, 0.998f, _e176);
            let _e181 = rare;
            width = (0.015f + (0.021f * _e181));
            let _e186 = distance_;
            let _e187 = px_1;
            let _e189 = spacing;
            aa = min(0.38f, ((_e186 * _e187) / _e189));
            let _e193 = width;
            let _e194 = aa;
            coreWidth = length(vec2<f32>(_e193, _e194));
            let _e198 = radius;
            let _e199 = coreWidth;
            let _e201 = sq((_e198 / _e199));
            let _e204 = width;
            let _e206 = coreWidth;
            core = ((exp(-(_e201)) * _e204) / _e206);
            let _e209 = rare;
            let _e210 = radius;
            halo = ((_e209 * exp((-(_e210) / 0.095f))) * 0.31f);
            let _e220 = rot(0.23f);
            let _e221 = point;
            spikePoint = (_e220 * _e221);
            let _e226 = radius;
            let _e229 = spikePoint;
            let _e235 = aa;
            let _e241 = spikePoint;
            let _e247 = aa;
            spikes = (exp((-18f * _e226)) * (exp((-(abs(_e229.x)) / (0.008f + (0.25f * _e235)))) + (0.77f * exp((-(abs(_e241.y)) / (0.009f + (0.25f * _e247)))))));
            let _e264 = cell;
            let _e268 = hash21_((_e264 + vec2(22.1f)));
            hue_2 = mix(vec3<f32>(0.32f, 0.5f, 0.98f), vec3<f32>(0.99f, 0.62f, 0.6f), vec3(_e268));
            let _e274 = distance_;
            let _e278 = seed_1;
            alpha = (smoothstep(0.19f, 0.74f, _e274) * smoothstep(0.51f, 0.92f, _e278));
            let _e282 = light_1;
            let _e283 = hue_2;
            let _e284 = alpha;
            let _e286 = core;
            let _e289 = rare;
            let _e293 = halo;
            let _e295 = rare;
            let _e298 = spikes;
            light_1 = (_e282 + ((_e283 * _e284) * (((_e286 * (0.3f + (0.94f * _e289))) + _e293) + ((_e295 * 0.45f) * _e298))));
        }
        continuing {
            let _e62 = i_1;
            i_1 = (_e62 + 1i);
        }
    }
    let _e303 = light_1;
    return _e303;
}

fn strainStar(ray_4: vec3<f32>, point_1: vec3<f32>, radius_1: f32, tint: vec3<f32>, t_2: f32, px_2: f32) -> vec3<f32> {
    var ray_5: vec3<f32>;
    var point_2: vec3<f32>;
    var radius_2: f32;
    var tint_1: vec3<f32>;
    var t_3: f32;
    var px_3: f32;
    var distance_1: f32;
    var perpendicular: vec3<f32>;
    var impact: f32;
    var rr: f32;
    var worldPx: f32;
    var visible: f32;
    var glow: f32;
    var rgb: vec3<f32>;
    var local_1: vec3<f32>;
    var curve: f32;
    var az: f32;
    var tendrils: f32;
    var corona: f32;
    var normal: vec3<f32>;
    var plasma: f32;
    var granules: f32;
    var fault: f32;
    var illumination: f32;
    var hot: vec3<f32>;

    ray_5 = ray_4;
    point_2 = point_1;
    radius_2 = radius_1;
    tint_1 = tint;
    t_3 = t_2;
    px_3 = px_2;
    let _e48 = point_2;
    let _e49 = ray_5;
    distance_1 = dot(_e48, _e49);
    let _e52 = distance_1;
    if (_e52 <= 0f) {
        return vec3(0f);
    }
    let _e57 = distance_1;
    let _e58 = ray_5;
    let _e60 = point_2;
    perpendicular = ((_e57 * _e58) - _e60);
    let _e63 = perpendicular;
    impact = length(_e63);
    let _e66 = impact;
    let _e67 = radius_2;
    rr = (_e66 / _e67);
    let _e70 = px_3;
    let _e71 = distance_1;
    worldPx = ((_e70 * _e71) * 0.7f);
    let _e77 = radius_2;
    let _e78 = worldPx;
    let _e80 = radius_2;
    let _e81 = worldPx;
    let _e83 = impact;
    visible = (1f - smoothstep((_e77 - _e78), (_e80 + _e81), _e83));
    let _e87 = rr;
    glow = exp((-(_e87) / 1.44f));
    let _e93 = tint_1;
    let _e94 = glow;
    let _e98 = tint_1;
    let _e99 = rr;
    rgb = (((_e93 * _e94) * 0.37f) + ((_e98 * exp((-(_e99) / 5.3f))) * 0.059f));
    let _e109 = perpendicular;
    let _e110 = radius_2;
    local_1 = (_e109 / vec3(_e110));
    let _e115 = t_3;
    curve = (0.17f * sin((_e115 * 0.7f)));
    let _e121 = local_1;
    let _e125 = local_1;
    az = atan2((_e121.y + 0.000001f), _e125.x);
    let _e129 = az;
    let _e133 = az;
    let _e138 = t_3;
    let _e141 = noise3_(vec3<f32>((cos(_e129) * 5.3f), (sin(_e133) * 5.3f), (0.11f * _e138)));
    tendrils = _e141;
    let _e144 = rr;
    let _e151 = tendrils;
    corona = exp((-(max(0f, (_e144 - 1f))) / max(0.09f, (0.47f * _e151))));
    let _e157 = rgb;
    let _e158 = tint_1;
    let _e159 = corona;
    let _e163 = tendrils;
    let _e167 = glow;
    rgb = (_e157 + (((_e158 * _e159) * (0.26f + (0.31f * _e163))) * _e167));
    let _e170 = visible;
    if (_e170 > 0.001f) {
        {
            let _e173 = local_1;
            let _e174 = ray_5;
            let _e177 = rr;
            let _e178 = sq(_e177);
            normal = (_e173 - (_e174 * sqrt(max(0f, (1f - _e178)))));
            let _e185 = normal;
            let _e188 = t_3;
            let _e190 = rot((0.41f * _e188));
            let _e191 = normal;
            let _e193 = (_e190 * _e191.xz);
            normal.x = _e193.x;
            normal.z = _e193.y;
            let _e198 = normal;
            let _e206 = fbm3_(((_e198 * 4.9f) + vec3<f32>(2f, 4f, 1f)));
            plasma = _e206;
            let _e208 = normal;
            let _e212 = plasma;
            let _e216 = noise3_(((_e208 * 24f) + vec3((4f * _e212))));
            granules = _e216;
            let _e220 = plasma;
            fault = smoothstep(0.015f, 0.18f, abs((_e220 - 0.52f)));
            let _e228 = normal;
            let _e229 = ray_5;
            let _e232 = sat(-(dot(_e228, _e229)));
            illumination = (0.72f + (0.28f * _e232));
            let _e236 = tint_1;
            let _e246 = granules;
            let _e249 = fault;
            hot = mix((_e236 * 0.72f), vec3<f32>(1.67f, 1.57f, 1.61f), vec3(smoothstep(0.28f, 0.81f, ((0.59f * _e246) + (0.55f * _e249)))));
            let _e256 = rgb;
            let _e257 = hot;
            let _e258 = visible;
            let _e260 = illumination;
            let _e265 = plasma;
            let _e267 = curve;
            rgb = (_e256 + (((_e257 * _e258) * _e260) * (0.77f + (0.24f * sin(((10f * _e265) + _e267))))));
        }
    }
    let _e274 = rgb;
    return _e274;
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t_4: f32, u: f32, px_4: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_5: f32;
    var u_1: f32;
    var px_5: f32;
    var approach: f32;
    var travel_2: f32;
    var center: vec3<f32>;
    var source_2: vec2<f32>;
    var eye_2: vec2<f32>;
    var distance_2: f32;
    var nearest: vec3<f32>;
    var impact_1: f32;
    var face: f32;
    var az_1: f32;
    var tighten: f32;
    var emissionTime: f32;
    var chirp: f32;
    var cycles: f32;
    var phase_2: f32;
    var strength_2: f32;
    var pulled: vec2<f32>;
    var bent: vec3<f32>;
    var rgb_1: vec3<f32>;
    var quadrant: f32;
    var veil: f32;
    var clouds: f32;
    var fan: f32;
    var crest: f32;
    var shock: f32;
    var counter: f32;
    var envelope: f32;
    var cobalt: vec3<f32> = vec3<f32>(0.19f, 0.32f, 0.91f);
    var frost: vec3<f32> = vec3<f32>(0.24f, 0.69f, 1.12f);
    var orchid: vec3<f32> = vec3<f32>(0.76f, 0.25f, 0.75f);
    var hue_3: vec3<f32>;
    var orbitU: vec3<f32> = vec3<f32>(0.951f, 0.309f, 0f);
    var orbitV: vec3<f32> = vec3<f32>(-0.188f, 0.578f, 0.794f);
    var angle: f32;
    var binary: vec3<f32>;
    var separation: f32;
    var pair: f32;
    var plane: vec3<f32>;
    var inclination: f32;
    var depth_1: f32;
    var debris: vec3<f32>;
    var r: f32;
    var theta: f32;
    var braidRadius: f32;
    var arc: f32;
    var clump: f32;
    var merged: f32;
    var flare: f32;
    var shellRadius: f32;
    var ring: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_5 = t_4;
    u_1 = u;
    px_5 = px_4;
    let _e46 = u_1;
    let _e51 = sq(((_e46 - 0.53f) / 0.315f));
    approach = exp(-(_e51));
    let _e56 = approach;
    travel_2 = (4.85f * _e56);
    let _e61 = u_1;
    let _e69 = approach;
    let _e73 = travel_2;
    center = vec3<f32>((0.24f * sin(((2.7f * _e61) - 1.3f))), (0.31f + (0.15f * _e69)), (8.53f - _e73));
    let _e77 = center;
    source_2 = _e77.xy;
    let _e80 = helm;
    let _e83 = helm;
    eye_2 = (_e80.xy * (1.9f * _e83.w));
    let _e88 = center;
    let _e90 = center;
    let _e92 = eye_2;
    let _e93 = (_e90.xy - _e92);
    center.x = _e93.x;
    center.y = _e93.y;
    let _e98 = center;
    let _e99 = rd_1;
    distance_2 = dot(_e98, _e99);
    let _e102 = rd_1;
    let _e103 = distance_2;
    let _e105 = center;
    nearest = ((_e102 * _e103) - _e105);
    let _e108 = nearest;
    impact_1 = length(_e108);
    let _e114 = distance_2;
    face = smoothstep(-0.4f, 0.45f, _e114);
    let _e117 = nearest;
    let _e121 = nearest;
    az_1 = atan2((_e117.y + 0.00001f), _e121.x);
    let _e127 = u_1;
    tighten = smoothstep(0.18f, 0.7f, _e127);
    let _e130 = t_5;
    let _e131 = impact_1;
    emissionTime = (_e130 - (_e131 / 0.495f));
    let _e136 = emissionTime;
    chirp = clamp((_e136 - 3f), 0f, 11f);
    let _e144 = emissionTime;
    let _e147 = chirp;
    let _e149 = chirp;
    let _e154 = emissionTime;
    cycles = (((0.345f * _e144) + ((0.018f * _e147) * _e149)) + (0.396f * max(0f, (_e154 - 14f))));
    let _e163 = az_1;
    let _e166 = t_5;
    let _e171 = cycles;
    phase_2 = ((0.64f * cos(((2f * _e163) - (0.16f * _e166)))) - (TAU * _e171));
    let _e175 = face;
    let _e176 = impact_1;
    strength_2 = ((_e175 * exp((-(_e176) * 0.38f))) * 0.082f);
    let _e185 = nearest;
    let _e187 = phase_2;
    let _e188 = strength_2;
    let _e189 = strainPolarization(_e185.xy, _e187, _e188);
    pulled = _e189;
    let _e191 = rd_1;
    let _e192 = pulled;
    let _e198 = distance_2;
    bent = normalize((_e191 + (vec3<f32>(_e192.x, _e192.y, 0f) / vec3(max(1.2f, abs(_e198))))));
    let _e207 = bent;
    let _e208 = cosmos(_e207);
    let _e210 = rd_1;
    let _e211 = travel_2;
    let _e212 = source_2;
    let _e213 = eye_2;
    let _e214 = t_5;
    let _e215 = px_5;
    let _e216 = strainStars(_e210, _e211, _e212, _e213, _e214, _e215);
    rgb_1 = ((0.82f * _e208) + _e216);
    let _e222 = az_1;
    let _e225 = t_5;
    let _e229 = impact_1;
    quadrant = (0.5f + (0.5f * cos((((4f * _e222) - (0.29f * _e225)) + (0.74f * _e229)))));
    let _e236 = nearest;
    let _e242 = t_5;
    let _e246 = noise3_(((_e236 * 1.5f) + vec3<f32>(2.5f, 1.4f, (0.1f * _e242))));
    veil = _e246;
    let _e248 = nearest;
    let _e254 = t_5;
    let _e258 = fbm3_(((_e248 * 0.63f) + vec3<f32>(3.21f, 1.31f, (0.04f * _e254))));
    clouds = _e258;
    let _e260 = quadrant;
    let _e261 = sat(_e260);
    let _e265 = veil;
    fan = (sqrt(_e261) * (0.44f + (0.79f * _e265)));
    let _e272 = phase_2;
    let _e274 = veil;
    crest = pow((0.5f + (0.5f * cos((_e272 + (0.16f * _e274))))), 14f);
    let _e285 = phase_2;
    let _e291 = sq((0.5f + (0.5f * cos((_e285 - 0.68f)))));
    shock = _e291;
    let _e295 = phase_2;
    let _e299 = clouds;
    counter = pow((0.5f + (0.5f * cos(((_e295 - 0.97f) - (0.15f * _e299))))), 9f);
    let _e308 = face;
    let _e311 = impact_1;
    let _e316 = impact_1;
    envelope = ((_e308 * smoothstep(0.2f, 0.58f, _e311)) * exp((-0.44f * _e316)));
    let _e336 = orchid;
    let _e337 = frost;
    let _e341 = quadrant;
    let _e344 = clouds;
    hue_3 = mix(_e336, _e337, vec3(smoothstep(0.25f, 0.78f, ((0.67f * _e341) + (0.44f * _e344)))));
    let _e351 = rgb_1;
    let _e352 = envelope;
    let _e353 = hue_3;
    let _e354 = crest;
    let _e356 = fan;
    let _e360 = cobalt;
    let _e361 = shock;
    let _e363 = clouds;
    let _e368 = hue_3;
    let _e369 = counter;
    rgb_1 = (_e351 + (_e352 * (((((_e353 * _e354) * _e356) * 0.98f) + (((_e360 * _e361) * _e363) * 0.5f)) + ((_e368 * _e369) * 0.24f))));
    let _e376 = rgb_1;
    let _e381 = face;
    let _e383 = impact_1;
    let _e389 = clouds;
    let _e390 = sq(_e389);
    rgb_1 = (_e376 + ((((vec3<f32>(0.14f, 0.09f, 0.33f) * _e381) * exp((-(_e383) * 0.49f))) * _e390) * 0.8f));
    let _e408 = u_1;
    let _e412 = u_1;
    angle = ((1.62f + (14.8f * _e408)) + (18.5f * pow(_e412, 3f)));
    let _e418 = angle;
    let _e420 = orbitU;
    let _e422 = angle;
    let _e424 = orbitV;
    binary = ((cos(_e418) * _e420) + (sin(_e422) * _e424));
    let _e430 = tighten;
    let _e436 = u_1;
    separation = ((1.34f - (0.51f * _e430)) * (1f - smoothstep(0.58f, 0.696f, _e436)));
    let _e444 = u_1;
    pair = (1f - smoothstep(0.666f, 0.697f, _e444));
    let _e448 = rgb_1;
    let _e449 = pair;
    let _e450 = rd_1;
    let _e451 = center;
    let _e452 = separation;
    let _e453 = binary;
    let _e461 = t_5;
    let _e462 = px_5;
    let _e463 = strainStar(_e450, (_e451 + (_e452 * _e453)), 0.202f, vec3<f32>(0.49f, 0.88f, 1.48f), _e461, _e462);
    rgb_1 = (_e448 + (_e449 * _e463));
    let _e466 = rgb_1;
    let _e467 = pair;
    let _e468 = rd_1;
    let _e469 = center;
    let _e470 = separation;
    let _e473 = binary;
    let _e481 = t_5;
    let _e484 = px_5;
    let _e485 = strainStar(_e468, (_e469 - ((_e470 * 0.86f) * _e473)), 0.252f, vec3<f32>(1.24f, 0.49f, 0.74f), (_e481 + 5.7f), _e484);
    rgb_1 = (_e466 + (_e467 * _e485));
    let _e488 = orbitU;
    let _e489 = orbitV;
    plane = normalize(cross(_e488, _e489));
    let _e493 = rd_1;
    let _e494 = plane;
    inclination = dot(_e493, _e494);
    let _e497 = inclination;
    let _e501 = distance_2;
    if ((abs(_e497) > 0.032f) && (_e501 > 0f)) {
        {
            let _e505 = center;
            let _e506 = plane;
            let _e508 = inclination;
            depth_1 = (dot(_e505, _e506) / _e508);
            let _e511 = rd_1;
            let _e512 = depth_1;
            let _e514 = center;
            debris = ((_e511 * _e512) - _e514);
            let _e517 = debris;
            r = length(_e517);
            let _e520 = debris;
            let _e521 = orbitV;
            let _e525 = debris;
            let _e526 = orbitU;
            theta = atan2((dot(_e520, _e521) + 0.00001f), dot(_e525, _e526));
            let _e531 = separation;
            let _e537 = theta;
            let _e538 = angle;
            braidRadius = (((1.47f * _e531) + 0.23f) + (0.2f * sin((2f * (_e537 - _e538)))));
            let _e545 = r;
            let _e546 = braidRadius;
            let _e550 = r;
            let _e553 = px_5;
            let _e554 = distance_2;
            let _e558 = sq(((_e545 - _e546) / ((0.035f + (0.075f * _e550)) + (_e553 * _e554))));
            arc = exp(-(_e558));
            let _e565 = theta;
            let _e566 = angle;
            let _e570 = r;
            clump = pow((0.5f + (0.5f * cos(((2f * (_e565 - _e566)) + (0.96f * _e570))))), 2f);
            let _e579 = rgb_1;
            let _e584 = pair;
            let _e586 = arc;
            let _e588 = clump;
            let _e591 = depth_1;
            let _e596 = debris;
            let _e599 = noise3_((_e596 * 9f));
            rgb_1 = (_e579 + (((((vec3<f32>(0.82f, 0.29f, 0.66f) * _e584) * _e586) * _e588) * step(0f, _e591)) * (0.17f + (0.65f * _e599))));
        }
    }
    let _e606 = u_1;
    merged = smoothstep(0.676f, 0.71f, _e606);
    let _e609 = u_1;
    let _e614 = sq(((_e609 - 0.694f) / 0.029f));
    flare = exp(-(_e614));
    let _e618 = rgb_1;
    let _e619 = merged;
    let _e620 = rd_1;
    let _e621 = center;
    let _e624 = flare;
    let _e631 = t_5;
    let _e632 = px_5;
    let _e633 = strainStar(_e620, _e621, (0.214f + (0.11f * _e624)), vec3<f32>(0.78f, 0.45f, 1.21f), _e631, _e632);
    let _e637 = flare;
    rgb_1 = (_e618 + ((_e619 * _e633) * (0.66f + (0.53f * _e637))));
    let _e642 = rgb_1;
    let _e647 = flare;
    let _e649 = face;
    let _e653 = impact_1;
    rgb_1 = (_e642 + ((((vec3<f32>(0.83f, 0.51f, 1.04f) * _e647) * _e649) * exp((-2.2f * _e653))) * 0.47f));
    let _e661 = u_1;
    shellRadius = max(0.01f, ((_e661 - 0.675f) * 15f));
    let _e668 = impact_1;
    let _e669 = shellRadius;
    let _e675 = shellRadius;
    ring = exp((-(abs((_e668 - _e669))) / (0.065f + (0.021f * _e675))));
    let _e681 = rgb_1;
    let _e686 = merged;
    let _e688 = face;
    let _e690 = ring;
    let _e694 = shellRadius;
    let _e700 = quadrant;
    rgb_1 = (_e681 + (((((vec3<f32>(0.48f, 0.71f, 1.15f) * _e686) * _e688) * _e690) * exp((-0.51f * _e694))) * (0.33f + (0.36f * _e700))));
    let _e705 = rgb_1;
    return _e705;
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_6: f32;
    var visiting: bool;
    var local_2: f32;
    var u_2: f32;
    var light_2: vec3<f32>;
    var veil_1: f32;
    var arrived: bool;
    var local_3: f32;
    var fraction: f32;
    var proximity: f32;
    var sweep: f32;
    var amount: f32;
    var outer: vec2<f32>;
    var lens: f32;
    var bent_1: vec2<f32>;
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
        let _e129 = phase_3;
        local_2 = _e129;
    } else {
        let _e132 = phase_3;
        local_2 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_2;
    u_2 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_2;
    let _e142 = u_2;
    let _e143 = px_6;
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
            sweep = ((_e187 * 0.96f) - (0.084f * _e191));
            let _e197 = sweep;
            amount = smoothstep(0.015f, 0.228f, _e197);
            let _e200 = uv0_1;
            outer = (_e200 - vec2(0.5f));
            let _e205 = amount;
            lens = sin((PI * _e205));
            let _e212 = lens;
            let _e215 = outer;
            bent_1 = clamp((vec2(0.5f) + ((1f - (0.13f * _e212)) * _e215)), vec2(0f), vec2(1f));
            let _e226 = arrived;
            if _e226 {
                let _e227 = bent_1;
                let _e228 = stUV(_e227);
                let _e230 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e228, 0f);
                port = _e230.xyz;
            } else {
                let _e232 = bent_1;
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