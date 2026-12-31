var e={label:`spacetime-hypercube`,vertex:`struct PeriluneUniforms {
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

fn hProject(v: vec4<f32>, eyeW: f32) -> vec3<f32> {
    var v_1: vec4<f32>;
    var eyeW_1: f32;

    v_1 = v;
    eyeW_1 = eyeW;
    let _e40 = v_1;
    let _e44 = eyeW_1;
    let _e45 = v_1;
    return (_e40.xyz * (2.85f / max(0.68f, (_e44 - _e45.w))));
}

fn hGirder(ray_2: vec3<f32>, a_4: vec3<f32>, b: vec3<f32>, tint: vec3<f32>, px: f32, clock: f32) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var a_5: vec3<f32>;
    var b_1: vec3<f32>;
    var tint_1: vec3<f32>;
    var px_1: f32;
    var clock_1: f32;
    var e: vec3<f32>;
    var x_6: f32;
    var y: f32;
    var along: f32;
    var pos_1: vec3<f32>;
    var z: f32;
    var d_1: f32;
    var aa: f32;
    var fall: f32;
    var bevel: f32;
    var core: f32;
    var light_1: f32;
    var signal: f32;
    var etch: f32;
    var radiance: vec3<f32>;

    ray_3 = ray_2;
    a_5 = a_4;
    b_1 = b;
    tint_1 = tint;
    px_1 = px;
    clock_1 = clock;
    let _e48 = b_1;
    let _e49 = a_5;
    e = (_e48 - _e49);
    let _e52 = a_5;
    let _e53 = ray_3;
    x_6 = dot(_e52, _e53);
    let _e56 = e;
    let _e57 = ray_3;
    y = dot(_e56, _e57);
    let _e60 = x_6;
    let _e61 = y;
    let _e63 = e;
    let _e64 = a_5;
    let _e68 = e;
    let _e69 = e;
    let _e71 = y;
    let _e72 = y;
    let _e77 = sat((((_e60 * _e61) - dot(_e63, _e64)) / max(0.000001f, (dot(_e68, _e69) - (_e71 * _e72)))));
    along = _e77;
    let _e79 = a_5;
    let _e80 = e;
    let _e81 = along;
    pos_1 = (_e79 + (_e80 * _e81));
    let _e85 = pos_1;
    let _e86 = ray_3;
    z = dot(_e85, _e86);
    let _e89 = z;
    if (_e89 < 0.065f) {
        return vec3(0f);
    }
    let _e94 = pos_1;
    let _e95 = ray_3;
    let _e96 = z;
    d_1 = length((_e94 - (_e95 * _e96)));
    let _e102 = px_1;
    let _e103 = z;
    aa = max(0.0006f, ((_e102 * _e103) * 0.65f));
    let _e111 = d_1;
    let _e112 = d_1;
    fall = (1f / (1f + ((_e111 * _e112) * 203f)));
    let _e121 = aa;
    let _e124 = aa;
    let _e126 = d_1;
    bevel = (1f - smoothstep((0.007f - _e121), (0.011f + _e124), _e126));
    let _e130 = d_1;
    let _e133 = aa;
    let _e142 = aa;
    core = ((exp((-(_e130) / (0.002f + (_e133 * 0.65f)))) * 0.003f) / (0.003f + (_e142 * 0.35f)));
    let _e148 = along;
    let _e151 = clock_1;
    let _e155 = a_5;
    light_1 = sin((((_e148 * 6.283f) - (_e151 * 1.6f)) + (length(_e155) * 2f)));
    let _e166 = light_1;
    let _e168 = sq((1f - _e166));
    signal = (1f / (1f + (190f * _e168)));
    let _e174 = along;
    let _e182 = aa;
    etch = (step(0.49f, fract((_e174 * 44f))) * (1f - smoothstep(0.004f, 0.018f, _e182)));
    let _e187 = tint_1;
    let _e189 = fall;
    let _e192 = d_1;
    let _e200 = bevel;
    let _e203 = etch;
    radiance = (_e187 * (((0.175f * _e189) + (0.31f * exp((-(_e192) * 62f)))) + ((0.17f * _e200) * (1f + _e203))));
    let _e209 = radiance;
    let _e210 = tint_1;
    let _e216 = core;
    let _e219 = signal;
    radiance = (_e209 + ((mix(_e210, vec3(1f), vec3(0.66f)) * _e216) * (1.8f + (_e219 * 0.68f))));
    let _e225 = radiance;
    let _e226 = tint_1;
    let _e227 = fall;
    let _e229 = fall;
    let _e231 = signal;
    let _e238 = z;
    return ((_e225 + ((((_e226 * _e227) * _e229) * _e231) * 0.7f)) * smoothstep(0.07f, 0.31f, _e238));
}

fn hJoint(d_2: vec3<f32>, a_6: vec3<f32>, px_2: f32, tint_2: vec3<f32>) -> vec3<f32> {
    var d_3: vec3<f32>;
    var a_7: vec3<f32>;
    var px_3: f32;
    var tint_3: vec3<f32>;
    var z_1: f32;
    var e_1: vec3<f32>;
    var l: f32;
    var r: f32 = 0.032f;
    var core_1: f32;
    var haze: f32;
    var spark: f32;

    d_3 = d_2;
    a_7 = a_6;
    px_3 = px_2;
    tint_3 = tint_2;
    let _e44 = a_7;
    let _e45 = d_3;
    z_1 = dot(_e44, _e45);
    let _e48 = z_1;
    if (_e48 < 0.08f) {
        return vec3(0f);
    }
    let _e53 = a_7;
    let _e54 = d_3;
    let _e55 = z_1;
    e_1 = (_e53 - (_e54 * _e55));
    let _e59 = e_1;
    l = length(_e59);
    let _e65 = r;
    let _e66 = z_1;
    let _e67 = px_3;
    let _e70 = r;
    let _e71 = z_1;
    let _e72 = px_3;
    let _e75 = l;
    core_1 = (1f - smoothstep((_e65 - (_e66 * _e67)), (_e70 + (_e71 * _e72)), _e75));
    let _e82 = l;
    let _e84 = l;
    haze = (0.46f / (1f + ((131f * _e82) * _e84)));
    let _e89 = e_1;
    let _e95 = l;
    let _e101 = e_1;
    let _e107 = l;
    spark = (exp(((-(abs(_e89.y)) * 145f) - (_e95 * 4f))) + (0.4f * exp(((-(abs(_e101.x)) * 194f) - (_e107 * 7f)))));
    let _e115 = core_1;
    let _e121 = tint_3;
    let _e122 = haze;
    let _e123 = spark;
    let _e131 = z_1;
    return (((_e115 * vec3<f32>(1.33f, 1.42f, 1.52f)) + (_e121 * (_e122 + (_e123 * 0.53f)))) * smoothstep(0.08f, 0.38f, _e131));
}

fn hGlass(d_4: vec3<f32>, a_8: vec3<f32>, b_2: vec3<f32>, c_5: vec3<f32>, e_2: vec3<f32>, hue_2: vec3<f32>) -> vec3<f32> {
    var d_5: vec3<f32>;
    var a_9: vec3<f32>;
    var b_3: vec3<f32>;
    var c_6: vec3<f32>;
    var e_3: vec3<f32>;
    var hue_3: vec3<f32>;
    var u: vec3<f32>;
    var v_2: vec3<f32>;
    var n: vec3<f32>;
    var nd: f32;
    var z_2: f32;
    var s_1: vec3<f32>;
    var score: f32;
    var facing: f32;
    var reflected: vec3<f32>;
    var shine: f32;
    var interference: vec3<f32>;
    var edge: f32;

    d_5 = d_4;
    a_9 = a_8;
    b_3 = b_2;
    c_6 = c_5;
    e_3 = e_2;
    hue_3 = hue_2;
    let _e48 = b_3;
    let _e49 = a_9;
    u = (_e48 - _e49);
    let _e52 = c_6;
    let _e53 = a_9;
    v_2 = (_e52 - _e53);
    let _e56 = u;
    let _e57 = v_2;
    n = cross(_e56, _e57);
    let _e60 = d_5;
    let _e61 = n;
    nd = dot(_e60, _e61);
    let _e64 = nd;
    if (abs(_e64) < 0.00001f) {
        return vec3(0f);
    }
    let _e70 = a_9;
    let _e71 = n;
    let _e73 = nd;
    z_2 = (dot(_e70, _e71) / _e73);
    let _e76 = z_2;
    if (_e76 < 0.05f) {
        return vec3(0f);
    }
    let _e81 = d_5;
    let _e82 = z_2;
    s_1 = (_e81 * _e82);
    let _e85 = n;
    let _e86 = u;
    let _e87 = s_1;
    let _e88 = a_9;
    score = dot(_e85, cross(_e86, (_e87 - _e88)));
    let _e93 = score;
    let _e96 = n;
    let _e97 = e_3;
    let _e98 = b_3;
    let _e100 = s_1;
    let _e101 = b_3;
    let _e108 = n;
    let _e109 = c_6;
    let _e110 = e_3;
    let _e112 = s_1;
    let _e113 = e_3;
    let _e120 = n;
    let _e121 = a_9;
    let _e122 = c_6;
    let _e124 = s_1;
    let _e125 = c_6;
    if ((((_e93 < 0f) || (dot(_e96, cross((_e97 - _e98), (_e100 - _e101))) < 0f)) || (dot(_e108, cross((_e109 - _e110), (_e112 - _e113))) < 0f)) || (dot(_e120, cross((_e121 - _e122), (_e124 - _e125))) < 0f)) {
        return vec3(0f);
    }
    let _e134 = nd;
    let _e137 = n;
    let _e138 = n;
    facing = (abs(_e134) * inverseSqrt(max(0.0000001f, dot(_e137, _e138))));
    let _e144 = d_5;
    let _e145 = n;
    let _e147 = n;
    let _e148 = n;
    reflected = reflect(_e144, (_e145 * inverseSqrt(max(0.0000001f, dot(_e147, _e148)))));
    let _e156 = reflected;
    shine = pow(max(0f, dot(_e156, vec3<f32>(0.27036902f, 0.59481186f, -0.7570333f))), 15f);
    let _e178 = facing;
    let _e184 = s_1;
    interference = (vec3(0.47f) + (0.47f * cos(((vec3<f32>(0.3f, 1.6f, 3.8f) + vec3((_e178 * 12f))) + vec3((0.8f * length(_e184)))))));
    let _e195 = facing;
    let _e197 = sat((1f - _e195));
    edge = pow(_e197, 3f);
    let _e201 = interference;
    let _e204 = hue_3;
    let _e208 = edge;
    let _e212 = shine;
    let _e218 = z_2;
    return ((((_e201 * 0.42f) + _e204) * ((0.008f + (0.11f * _e208)) + (0.12f * _e212))) * smoothstep(0.05f, 0.4f, _e218));
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t: f32, u_1: f32, px_4: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_1: f32;
    var u_2: f32;
    var px_5: f32;
    var dir_10: vec3<f32>;
    var mist_1: f32;
    var dust: f32;
    var sky: vec3<f32>;
    var i_1: vec4<f32> = vec4<f32>(1f, 0f, 0f, 0f);
    var j: vec4<f32> = vec4<f32>(0f, 1f, 0f, 0f);
    var k_1: vec4<f32> = vec4<f32>(0f, 0f, 1f, 0f);
    var l_1: vec4<f32> = vec4<f32>(0f, 0f, 0f, 1f);
    var a_10: mat2x2<f32>;
    var b_4: mat2x2<f32>;
    var c_7: mat2x2<f32>;
    var g: mat2x2<f32>;
    var h: mat2x2<f32>;
    var local_1: f32;
    var fourth: f32;
    var eyeW_2: f32;
    var tilt: mat2x2<f32>;
    var off: vec3<f32>;
    var corners: array<vec3<f32>, 16>;
    var gold: vec3<f32> = vec3<f32>(1.04f, 0.49f, 0.156f);
    var ice: vec3<f32> = vec3<f32>(0.21f, 0.72f, 1.02f);
    var violet: vec3<f32> = vec3<f32>(0.66f, 0.32f, 1.12f);
    var m_1: i32 = 0i;
    var q_2: vec4<f32>;
    var glow: vec3<f32> = vec3(0f);
    var m_2: i32 = 0i;
    var start: vec3<f32>;
    var local_2: vec3<f32>;
    var tint_4: vec3<f32>;
    var w: f32;
    var far: vec3<f32>;
    var m_3: i32 = 0i;
    var start_1: vec3<f32>;

    rd_1 = rd;
    p_15 = p_14;
    t_1 = t;
    u_2 = u_1;
    px_5 = px_4;
    let _e46 = rd_1;
    dir_10 = _e46;
    let _e48 = dir_10;
    let _e51 = t_1;
    let _e53 = rot((0.028f * _e51));
    let _e54 = dir_10;
    let _e56 = (_e53 * _e54.xz);
    dir_10.x = _e56.x;
    dir_10.z = _e56.y;
    let _e61 = dir_10;
    let _e68 = t_1;
    let _e73 = fbm3_(((_e61 * 2.9f) + vec3<f32>(8f, 3f, (1.4f + (0.091f * _e68)))));
    mist_1 = _e73;
    let _e75 = dir_10;
    let _e78 = mist_1;
    let _e86 = fbm3_((((_e75 * 9f) + vec3((_e78 * 3.1f))) + vec3(4f)));
    dust = _e86;
    let _e88 = dir_10;
    let _e89 = cosmos(_e88);
    sky = (_e89 * 0.94f);
    let _e93 = sky;
    let _e99 = mist_1;
    let _e101 = dust;
    let _e103 = sat(((1.22f * _e99) * _e101));
    sky = (_e93 + (vec3<f32>(0.21f, 0.081f, 0.38f) * pow(_e103, 1.81f)));
    let _e108 = sky;
    let _e114 = mist_1;
    let _e116 = dust;
    let _e118 = sat(((1.71f * _e114) * _e116));
    sky = (_e108 + ((vec3<f32>(0.24f, 0.42f, 0.51f) * pow(_e118, 4f)) * 0.52f));
    let _e166 = t_1;
    let _e170 = rot((1.22f + (_e166 * 0.23f)));
    a_10 = _e170;
    let _e173 = t_1;
    let _e177 = rot((0.46f + (_e173 * 0.131f)));
    b_4 = _e177;
    let _e181 = t_1;
    let _e185 = rot((-0.26f + (_e181 * 0.053f)));
    c_7 = _e185;
    let _e188 = t_1;
    let _e192 = rot((0.87f + (_e188 * 0.153f)));
    g = _e192;
    let _e196 = t_1;
    let _e200 = rot((-0.58f + (_e196 * 0.062f)));
    h = _e200;
    let _e202 = i_1;
    let _e204 = a_10;
    let _e205 = i_1;
    let _e207 = (_e204 * _e205.xw);
    i_1.x = _e207.x;
    i_1.w = _e207.y;
    let _e212 = l_1;
    let _e214 = a_10;
    let _e215 = l_1;
    let _e217 = (_e214 * _e215.xw);
    l_1.x = _e217.x;
    l_1.w = _e217.y;
    let _e222 = j;
    let _e224 = b_4;
    let _e225 = j;
    let _e227 = (_e224 * _e225.yz);
    j.y = _e227.x;
    j.z = _e227.y;
    let _e232 = k_1;
    let _e234 = b_4;
    let _e235 = k_1;
    let _e237 = (_e234 * _e235.yz);
    k_1.y = _e237.x;
    k_1.z = _e237.y;
    let _e242 = i_1;
    let _e244 = c_7;
    let _e245 = i_1;
    let _e247 = (_e244 * _e245.xy);
    i_1.x = _e247.x;
    i_1.y = _e247.y;
    let _e252 = j;
    let _e254 = c_7;
    let _e255 = j;
    let _e257 = (_e254 * _e255.xy);
    j.x = _e257.x;
    j.y = _e257.y;
    let _e262 = k_1;
    let _e264 = c_7;
    let _e265 = k_1;
    let _e267 = (_e264 * _e265.xy);
    k_1.x = _e267.x;
    k_1.y = _e267.y;
    let _e272 = l_1;
    let _e274 = c_7;
    let _e275 = l_1;
    let _e277 = (_e274 * _e275.xy);
    l_1.x = _e277.x;
    l_1.y = _e277.y;
    let _e282 = i_1;
    let _e284 = g;
    let _e285 = i_1;
    let _e287 = (_e284 * _e285.zw);
    i_1.z = _e287.x;
    i_1.w = _e287.y;
    let _e292 = j;
    let _e294 = g;
    let _e295 = j;
    let _e297 = (_e294 * _e295.zw);
    j.z = _e297.x;
    j.w = _e297.y;
    let _e302 = k_1;
    let _e304 = g;
    let _e305 = k_1;
    let _e307 = (_e304 * _e305.zw);
    k_1.z = _e307.x;
    k_1.w = _e307.y;
    let _e312 = l_1;
    let _e314 = g;
    let _e315 = l_1;
    let _e317 = (_e314 * _e315.zw);
    l_1.z = _e317.x;
    l_1.w = _e317.y;
    let _e322 = i_1;
    let _e324 = h;
    let _e325 = i_1;
    let _e327 = (_e324 * _e325.xz);
    i_1.x = _e327.x;
    i_1.z = _e327.y;
    let _e332 = j;
    let _e334 = h;
    let _e335 = j;
    let _e337 = (_e334 * _e335.xz);
    j.x = _e337.x;
    j.z = _e337.y;
    let _e342 = k_1;
    let _e344 = h;
    let _e345 = k_1;
    let _e347 = (_e344 * _e345.xz);
    k_1.x = _e347.x;
    k_1.z = _e347.y;
    let _e352 = l_1;
    let _e354 = h;
    let _e355 = l_1;
    let _e357 = (_e354 * _e355.xz);
    l_1.x = _e357.x;
    l_1.z = _e357.y;
    let _e362 = helm;
    if (_e362.w > 0.5f) {
        let _e366 = helm;
        local_1 = clamp(_e366.z, -1f, 1f);
    } else {
        local_1 = 0f;
    }
    let _e374 = local_1;
    fourth = _e374;
    let _e378 = fourth;
    eyeW_2 = (3.78f + (1.1f * _e378));
    let _e382 = fourth;
    if (_e382 != 0f) {
        {
            let _e386 = fourth;
            let _e388 = rot((0.46f * _e386));
            tilt = _e388;
            let _e390 = i_1;
            let _e392 = tilt;
            let _e393 = i_1;
            let _e395 = (_e392 * _e393.yw);
            i_1.y = _e395.x;
            i_1.w = _e395.y;
            let _e400 = j;
            let _e402 = tilt;
            let _e403 = j;
            let _e405 = (_e402 * _e403.yw);
            j.y = _e405.x;
            j.w = _e405.y;
            let _e410 = k_1;
            let _e412 = tilt;
            let _e413 = k_1;
            let _e415 = (_e412 * _e413.yw);
            k_1.y = _e415.x;
            k_1.w = _e415.y;
            let _e420 = l_1;
            let _e422 = tilt;
            let _e423 = l_1;
            let _e425 = (_e422 * _e423.yw);
            l_1.y = _e425.x;
            l_1.w = _e425.y;
        }
    }
    let _e431 = t_1;
    let _e438 = t_1;
    let _e448 = u_2;
    off = vec3<f32>((0.17f * sin((_e431 * 0.51f))), (0.21f + (0.12f * cos((_e438 * 0.46f)))), mix(5.15f, 0.12f, smoothstep(0.04f, 0.89f, _e448)));
    let _e453 = off;
    let _e455 = off;
    let _e457 = helm;
    let _e460 = helm;
    let _e464 = (_e455.xy - (_e457.xy * (2.67f * _e460.w)));
    off.x = _e464.x;
    off.y = _e464.y;
    loop {
        let _e487 = m_1;
        if !((_e487 < 16i)) {
            break;
        }
        {
            let _e494 = i_1;
            let _e495 = m_1;
            let _e504 = j;
            let _e505 = m_1;
            let _e513 = k_1;
            let _e514 = m_1;
            let _e525 = l_1;
            let _e526 = m_1;
            q_2 = ((((_e494 * f32((((_e495 & 1i) * 2i) - 1i))) + (_e504 * f32(((_e505 & 2i) - 1i)))) + (_e513 * f32((((_e514 >> 1u) & 2i) - 1i)))) + (_e525 * f32((((_e526 >> 2u) & 2i) - 1i))));
            let _e538 = m_1;
            let _e540 = off;
            let _e541 = q_2;
            let _e542 = eyeW_2;
            let _e543 = hProject(_e541, _e542);
            corners[_e538] = (_e540 + _e543);
        }
        continuing {
            let _e491 = m_1;
            m_1 = (_e491 + 1i);
        }
    }
    loop {
        let _e550 = m_2;
        if !((_e550 < 16i)) {
            break;
        }
        {
            let _e557 = m_2;
            let _e559 = corners[_e557];
            start = _e559;
            let _e561 = m_2;
            if (_e561 >= 8i) {
                let _e564 = gold;
                local_2 = _e564;
            } else {
                let _e565 = ice;
                local_2 = _e565;
            }
            let _e567 = local_2;
            tint_4 = _e567;
            let _e569 = glow;
            let _e570 = rd_1;
            let _e571 = start;
            let _e572 = px_5;
            let _e573 = tint_4;
            let _e574 = hJoint(_e570, _e571, _e572, _e573);
            glow = (_e569 + _e574);
            let _e576 = m_2;
            if ((_e576 & 1i) == 0i) {
                let _e581 = glow;
                let _e582 = rd_1;
                let _e583 = start;
                let _e584 = m_2;
                let _e588 = corners[(_e584 + 1i)];
                let _e589 = tint_4;
                let _e590 = px_5;
                let _e591 = t_1;
                let _e592 = hGirder(_e582, _e583, _e588, _e589, _e590, _e591);
                glow = (_e581 + _e592);
            }
            let _e594 = m_2;
            if ((_e594 & 2i) == 0i) {
                let _e599 = glow;
                let _e600 = rd_1;
                let _e601 = start;
                let _e602 = m_2;
                let _e606 = corners[(_e602 + 2i)];
                let _e607 = tint_4;
                let _e608 = px_5;
                let _e609 = t_1;
                let _e610 = hGirder(_e600, _e601, _e606, _e607, _e608, _e609);
                glow = (_e599 + _e610);
            }
            let _e612 = m_2;
            if ((_e612 & 4i) == 0i) {
                let _e617 = glow;
                let _e618 = rd_1;
                let _e619 = start;
                let _e620 = m_2;
                let _e624 = corners[(_e620 + 4i)];
                let _e625 = tint_4;
                let _e626 = px_5;
                let _e627 = t_1;
                let _e628 = hGirder(_e618, _e619, _e624, _e625, _e626, _e627);
                glow = (_e617 + _e628);
            }
            let _e630 = m_2;
            if (_e630 < 8i) {
                let _e633 = glow;
                let _e634 = rd_1;
                let _e635 = start;
                let _e636 = m_2;
                let _e640 = corners[(_e636 + 8i)];
                let _e641 = violet;
                let _e642 = px_5;
                let _e643 = t_1;
                let _e644 = hGirder(_e634, _e635, _e640, _e641, _e642, _e643);
                glow = (_e633 + _e644);
            }
            let _e646 = m_2;
            if ((_e646 & 3i) == 0i) {
                let _e651 = glow;
                let _e652 = rd_1;
                let _e653 = start;
                let _e654 = m_2;
                let _e658 = corners[(_e654 + 1i)];
                let _e659 = m_2;
                let _e663 = corners[(_e659 + 2i)];
                let _e664 = m_2;
                let _e668 = corners[(_e664 + 3i)];
                let _e669 = tint_4;
                let _e670 = hGlass(_e652, _e653, _e658, _e663, _e668, _e669);
                glow = (_e651 + _e670);
            }
            let _e672 = m_2;
            if ((_e672 & 5i) == 0i) {
                let _e677 = glow;
                let _e678 = rd_1;
                let _e679 = start;
                let _e680 = m_2;
                let _e684 = corners[(_e680 + 1i)];
                let _e685 = m_2;
                let _e689 = corners[(_e685 + 4i)];
                let _e690 = m_2;
                let _e694 = corners[(_e690 + 5i)];
                let _e695 = tint_4;
                let _e696 = hGlass(_e678, _e679, _e684, _e689, _e694, _e695);
                glow = (_e677 + _e696);
            }
            let _e698 = m_2;
            if ((_e698 & 6i) == 0i) {
                let _e703 = glow;
                let _e704 = rd_1;
                let _e705 = start;
                let _e706 = m_2;
                let _e710 = corners[(_e706 + 2i)];
                let _e711 = m_2;
                let _e715 = corners[(_e711 + 4i)];
                let _e716 = m_2;
                let _e720 = corners[(_e716 + 6i)];
                let _e721 = tint_4;
                let _e722 = hGlass(_e704, _e705, _e710, _e715, _e720, _e721);
                glow = (_e703 + _e722);
            }
        }
        continuing {
            let _e554 = m_2;
            m_2 = (_e554 + 1i);
        }
    }
    let _e724 = u_2;
    if (_e724 > 0.61f) {
        {
            let _e729 = u_2;
            w = smoothstep(0.61f, 0.96f, _e729);
            let _e732 = off;
            far = (_e732 + vec3<f32>(0.3f, 0.4f, 5.6f));
            loop {
                let _e741 = m_3;
                if !((_e741 < 16i)) {
                    break;
                }
                {
                    let _e748 = m_3;
                    let _e750 = corners[_e748];
                    let _e751 = off;
                    let _e753 = far;
                    start_1 = ((_e750 - _e751) + _e753);
                    let _e756 = m_3;
                    if ((_e756 & 1i) == 0i) {
                        let _e761 = glow;
                        let _e762 = w;
                        let _e765 = rd_1;
                        let _e766 = start_1;
                        let _e767 = m_3;
                        let _e771 = corners[(_e767 + 1i)];
                        let _e772 = off;
                        let _e774 = far;
                        let _e776 = ice;
                        let _e777 = px_5;
                        let _e778 = t_1;
                        let _e779 = hGirder(_e765, _e766, ((_e771 - _e772) + _e774), _e776, _e777, _e778);
                        glow = (_e761 + ((_e762 * 0.51f) * _e779));
                    }
                    let _e782 = m_3;
                    if ((_e782 & 2i) == 0i) {
                        let _e787 = glow;
                        let _e788 = w;
                        let _e791 = rd_1;
                        let _e792 = start_1;
                        let _e793 = m_3;
                        let _e797 = corners[(_e793 + 2i)];
                        let _e798 = off;
                        let _e800 = far;
                        let _e802 = ice;
                        let _e803 = px_5;
                        let _e804 = t_1;
                        let _e805 = hGirder(_e791, _e792, ((_e797 - _e798) + _e800), _e802, _e803, _e804);
                        glow = (_e787 + ((_e788 * 0.51f) * _e805));
                    }
                    let _e808 = m_3;
                    if ((_e808 & 4i) == 0i) {
                        let _e813 = glow;
                        let _e814 = w;
                        let _e817 = rd_1;
                        let _e818 = start_1;
                        let _e819 = m_3;
                        let _e823 = corners[(_e819 + 4i)];
                        let _e824 = off;
                        let _e826 = far;
                        let _e828 = violet;
                        let _e829 = px_5;
                        let _e830 = t_1;
                        let _e831 = hGirder(_e817, _e818, ((_e823 - _e824) + _e826), _e828, _e829, _e830);
                        glow = (_e813 + ((_e814 * 0.51f) * _e831));
                    }
                    let _e834 = m_3;
                    if (_e834 < 8i) {
                        let _e837 = glow;
                        let _e838 = w;
                        let _e841 = rd_1;
                        let _e842 = start_1;
                        let _e843 = m_3;
                        let _e847 = corners[(_e843 + 8i)];
                        let _e848 = off;
                        let _e850 = far;
                        let _e852 = gold;
                        let _e853 = px_5;
                        let _e854 = t_1;
                        let _e855 = hGirder(_e841, _e842, ((_e847 - _e848) + _e850), _e852, _e853, _e854);
                        glow = (_e837 + ((_e838 * 0.51f) * _e855));
                    }
                }
                continuing {
                    let _e745 = m_3;
                    m_3 = (_e745 + 1i);
                }
            }
        }
    }
    let _e858 = sky;
    let _e859 = glow;
    let _e864 = glow;
    return (_e858 + ((_e859 * 0.84f) / (vec3(1f) + (0.32f * _e864))));
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_6: f32;
    var visiting: bool;
    var local_3: f32;
    var u_3: f32;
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
    u_3 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_3;
    let _e142 = u_3;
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