var e={label:`spacetime-branes`,vertex:`struct PeriluneUniforms {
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

fn braneHeight(v: vec2<f32>) -> f32 {
    var v_1: vec2<f32>;

    v_1 = v;
    let _e39 = v_1;
    let _e49 = v_1;
    let _e59 = v_1;
    let _e70 = v_1;
    return ((((0.91f * sin((dot(_e39, vec2<f32>(0.43f, 0.26f)) + 0.66f))) + (0.54f * sin(dot(_e49, vec2<f32>(-0.29f, 0.92f))))) + (0.46f * sin((dot(_e59, vec2<f32>(0.69f, 0.49f)) + 1.1f)))) + (0.11f * sin(dot(_e70, vec2<f32>(1.77f, -0.46f)))));
}

fn braneNormal(v_2: vec2<f32>) -> vec3<f32> {
    var v_3: vec2<f32>;
    var slope: vec2<f32>;

    v_3 = v_2;
    let _e46 = v_3;
    let _e64 = v_3;
    let _e81 = v_3;
    let _e100 = v_3;
    slope = ((((vec2<f32>(0.39130002f, 0.2366f) * cos((dot(_e46, vec2<f32>(0.43f, 0.26f)) + 0.66f))) + (vec2<f32>(-0.1566f, 0.49680004f) * cos(dot(_e64, vec2<f32>(-0.29f, 0.92f))))) + (vec2<f32>(0.3174f, 0.22540002f) * cos((dot(_e81, vec2<f32>(0.69f, 0.49f)) + 1.1f)))) + (vec2<f32>(0.1947f, -0.0506f) * cos(dot(_e100, vec2<f32>(1.77f, -0.46f)))));
    let _e110 = slope;
    let _e114 = slope;
    return normalize(vec3<f32>(-(_e110.x), 1f, -(_e114.y)));
}

fn braneLight(point: vec3<f32>, ray_2: vec3<f32>, layer: f32, travel: f32, px: f32, opacity: ptr<function, f32>) -> vec3<f32> {
    var point_1: vec3<f32>;
    var ray_3: vec3<f32>;
    var layer_1: f32;
    var travel_1: f32;
    var px_1: f32;
    var normal: vec3<f32>;
    var incidence: f32;
    var surface: vec2<f32>;
    var current: vec2<f32>;
    var eddy: f32;
    var plume: f32;
    var strand: f32;
    var width: f32;
    var glimmer: f32;
    var spun: f32;
    var shift: f32;
    var warm: vec3<f32>;
    var cool: vec3<f32>;
    var alternate: f32;
    var dye: vec3<f32>;
    var key: vec3<f32> = vec3<f32>(-0.47011754f, 0.5501376f, 0.69017255f);
    var local_1: vec3<f32>;
    var face: vec3<f32>;
    var relief: f32;
    var grazing: f32;
    var gloss: vec3<f32>;
    var sheen: f32;
    var pearl: vec3<f32>;
    var radiance: vec3<f32>;
    var focal: vec2<f32>;
    var flare: f32;

    point_1 = point;
    ray_3 = ray_2;
    layer_1 = layer;
    travel_1 = travel;
    px_1 = px;
    let _e47 = point_1;
    let _e49 = braneNormal(_e47.xz);
    normal = _e49;
    let _e51 = normal;
    let _e52 = ray_3;
    incidence = abs(dot(_e51, _e52));
    let _e56 = point_1;
    let _e62 = layer_1;
    surface = (_e56.xz + (vec2<f32>(2.84f, -1.6f) * _e62));
    let _e66 = surface;
    let _e71 = surface;
    current = vec2<f32>(dot(_e66, vec2<f32>(0.75f, 0.43f)), dot(_e71, vec2<f32>(-0.18f, 0.64f)));
    let _e79 = current;
    let _e82 = fbm2_((_e79 * 0.64f));
    eddy = _e82;
    let _e84 = current;
    let _e88 = eddy;
    let _e92 = current;
    let _e97 = fbm2_(vec2<f32>(((_e84.x * 0.25f) + (_e88 * 0.38f)), (_e92.y * 1.6f)));
    plume = _e97;
    let _e99 = current;
    let _e104 = eddy;
    let _e108 = current;
    strand = sin((((_e99.y * 2.7f) + (7f * _e104)) + (0.31f * sin((_e108.x * 2.2f)))));
    let _e119 = px_1;
    let _e120 = travel_1;
    let _e125 = incidence;
    width = (0.072f + min(0.34f, (((_e119 * _e120) * 1.2f) / (0.31f + _e125))));
    let _e133 = width;
    let _e134 = strand;
    let _e140 = plume;
    let _e142 = eddy;
    glimmer = ((1f - smoothstep(0.015f, _e133, abs(_e134))) * smoothstep(0.36f, 0.74f, (_e140 + (0.18f * _e142))));
    let _e148 = current;
    let _e152 = eddy;
    let _e157 = normal;
    spun = sin((((_e148.y * 1.3f) + (_e152 * 4.4f)) + (3.8f * _e157.z)));
    let _e165 = spun;
    let _e169 = plume;
    let _e174 = sat(((0.48f + (0.42f * _e165)) + (0.44f * (_e169 - 0.5f))));
    shift = _e174;
    let _e184 = shift;
    warm = mix(vec3<f32>(0.021f, 0.24f, 0.285f), vec3<f32>(0.32f, 0.94f, 0.79f), vec3(_e184));
    let _e188 = warm;
    let _e196 = plume;
    let _e199 = incidence;
    warm = mix(_e188, vec3<f32>(1f, 0.49f, 0.24f), vec3((0.83f * smoothstep(0.55f, 0.91f, (_e196 + (0.21f * (1f - _e199)))))));
    let _e215 = shift;
    cool = mix(vec3<f32>(0.072f, 0.029f, 0.21f), vec3<f32>(0.56f, 0.26f, 0.79f), vec3(_e215));
    let _e219 = cool;
    let _e227 = plume;
    let _e230 = incidence;
    cool = mix(_e219, vec3<f32>(0.98f, 0.5f, 0.76f), vec3((0.69f * smoothstep(0.51f, 0.95f, (_e227 + (0.18f * (1f - _e230)))))));
    let _e238 = layer_1;
    alternate = (_e238 - (floor((_e238 / 2f)) * 2f));
    let _e245 = warm;
    let _e246 = cool;
    let _e247 = alternate;
    dye = mix(_e245, _e246, vec3(_e247));
    let _e262 = ray_3;
    let _e263 = normal;
    if (dot(_e262, _e263) < 0f) {
        let _e267 = normal;
        local_1 = _e267;
    } else {
        let _e268 = normal;
        local_1 = -(_e268);
    }
    let _e271 = local_1;
    face = _e271;
    let _e275 = normal;
    let _e276 = key;
    relief = (0.32f + (0.68f * abs(dot(_e275, _e276))));
    let _e284 = incidence;
    grazing = pow(max(0f, (1f - _e284)), 3.15f);
    let _e290 = ray_3;
    let _e291 = face;
    gloss = reflect(_e290, _e291);
    let _e294 = gloss;
    let _e295 = key;
    let _e297 = sat(dot(_e294, _e295));
    let _e301 = gloss;
    let _e309 = sat(dot(_e301, vec3<f32>(0.08f, -0.71f, -0.7f)));
    sheen = (pow(_e297, 10f) + (0.3f * pow(_e309, 7f)));
    let _e323 = alternate;
    pearl = mix(vec3<f32>(1f, 0.75f, 0.56f), vec3<f32>(0.66f, 0.64f, 1f), vec3(_e323));
    let _e327 = dye;
    let _e330 = relief;
    let _e332 = plume;
    let _e336 = pearl;
    let _e338 = grazing;
    let _e341 = sheen;
    radiance = ((_e327 * (0.44f + ((0.91f * _e330) * _e332))) + (_e336 * ((0.39f * _e338) + (0.68f * _e341))));
    let _e347 = radiance;
    let _e349 = dye;
    let _e352 = pearl;
    let _e355 = glimmer;
    let _e359 = grazing;
    radiance = (_e347 + ((((0.55f * _e349) + (0.33f * _e352)) * _e355) * (0.38f + (1.14f * _e359))));
    let _e364 = point_1;
    focal = ((_e364.xz - vec2<f32>(0.05f, 8.3f)) * vec2<f32>(0.39f, 0.24f));
    let _e375 = focal;
    let _e376 = focal;
    let _e382 = layer_1;
    flare = (exp(-(dot(_e375, _e376))) * exp((-0.76f * abs(_e382))));
    let _e388 = radiance;
    let _e389 = flare;
    let _e390 = pearl;
    let _e392 = dye;
    let _e398 = glimmer;
    let _e402 = grazing;
    let _e406 = sheen;
    radiance = (_e388 + ((_e389 * (_e390 + (0.54f * _e392))) * (((0.21f + (0.82f * _e398)) + (0.81f * _e402)) + (0.31f * _e406))));
    let _e413 = plume;
    let _e417 = grazing;
    let _e422 = travel_1;
    (*opacity) = (((0.18f + (0.21f * _e413)) + (0.43f * _e417)) * smoothstep(0.08f, 0.68f, _e422));
    let _e429 = radiance;
    let _e434 = travel_1;
    return mix(vec3<f32>(0.105f, 0.062f, 0.2f), _e429, vec3((0.32f + (0.68f * exp((-0.014f * _e434))))));
}

fn braneMotes(ro: vec3<f32>, ray_4: vec3<f32>, u: f32, px_2: f32) -> vec3<f32> {
    var ro_1: vec3<f32>;
    var ray_5: vec3<f32>;
    var u_1: f32;
    var px_3: f32;
    var motes: vec3<f32> = vec3(0f);
    var start: f32;
    var i_1: i32 = 0i;
    var j: f32;
    var seed_1: f32;
    var stream: f32;
    var layer_2: f32;
    var mote: vec3<f32>;
    var offset: vec3<f32>;
    var ahead: f32;
    var depth: f32;
    var crossRay: f32;
    var radius: f32;
    var spark: f32;
    var halo: f32;
    var hue_2: vec3<f32>;
    var visibility: f32;

    ro_1 = ro;
    ray_5 = ray_4;
    u_1 = u;
    px_3 = px_2;
    let _e47 = ro_1;
    start = floor((_e47.z / 1.6f));
    loop {
        let _e55 = i_1;
        if !((_e55 < 18i)) {
            break;
        }
        {
            let _e62 = i_1;
            let _e64 = start;
            j = ((f32(_e62) + _e64) - 4f);
            let _e69 = j;
            let _e72 = hash21_(vec2<f32>(_e69, 17.3f));
            seed_1 = _e72;
            let _e74 = j;
            let _e77 = hash21_(vec2<f32>(_e74, 73.9f));
            stream = _e77;
            let _e80 = j;
            let _e83 = hash21_(vec2<f32>(_e80, 6.1f));
            layer_2 = (floor((5f * _e83)) - 2f);
            let _e90 = seed_1;
            let _e95 = j;
            let _e96 = u_1;
            let _e105 = j;
            let _e106 = stream;
            mote = vec3<f32>((((12f * _e90) - 5.7f) + (0.28f * sin((_e95 + (_e96 * 2.7f))))), 0f, (1.6f * (_e105 + _e106)));
            let _e112 = mote;
            let _e114 = braneHeight(_e112.xz);
            let _e115 = layer_2;
            let _e122 = j;
            let _e125 = u_1;
            mote.y = (((_e114 + (_e115 * 3.05f)) + 0.42f) + (0.54f * sin(((_e122 * 3.7f) + (_e125 * 2.8f)))));
            let _e132 = mote;
            let _e133 = ro_1;
            offset = (_e132 - _e133);
            let _e136 = offset;
            let _e137 = ray_5;
            ahead = dot(_e136, _e137);
            let _e140 = offset;
            depth = length(_e140);
            let _e143 = offset;
            let _e144 = ray_5;
            let _e145 = ahead;
            crossRay = length((_e143 - (_e144 * _e145)));
            let _e152 = seed_1;
            let _e156 = px_3;
            let _e158 = depth;
            radius = max((0.012f + (0.02f * _e152)), ((0.65f * _e156) * _e158));
            let _e164 = crossRay;
            let _e165 = radius;
            let _e167 = sq((_e164 / _e165));
            spark = exp((-1.9f * _e167));
            let _e173 = crossRay;
            let _e176 = radius;
            halo = exp(((-2f * _e173) / (5f * _e176)));
            let _e189 = seed_1;
            hue_2 = mix(vec3<f32>(1f, 0.68f, 0.47f), vec3<f32>(0.51f, 0.87f, 0.94f), vec3(_e189));
            let _e195 = ahead;
            let _e199 = depth;
            visibility = (smoothstep(0.4f, 2.4f, _e195) * exp((-0.115f * _e199)));
            let _e204 = motes;
            let _e205 = visibility;
            let _e206 = hue_2;
            let _e209 = spark;
            let _e212 = halo;
            motes = (_e204 + ((_e205 * _e206) * ((0.75f * _e209) + (0.18f * _e212))));
        }
        continuing {
            let _e59 = i_1;
            i_1 = (_e59 + 1i);
        }
    }
    let _e217 = motes;
    return _e217;
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t: f32, u_2: f32, px_4: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_1: f32;
    var u_3: f32;
    var px_5: f32;
    var separation: f32 = 3.05f;
    var ro_2: vec3<f32>;
    var bank: mat2x2<f32>;
    var pitch: mat2x2<f32>;
    var lateral: vec3<f32>;
    var bulk: f32;
    var normal_1: vec3<f32>;
    var height: f32;
    var down: f32;
    var backdrop: vec3<f32>;
    var daylight: f32;
    var color: vec3<f32> = vec3(0f);
    var pass_: f32 = 1f;
    var travel_2: f32 = 0.063f;
    var faint: f32 = 0f;
    var point_2: vec3<f32>;
    var vertical: f32;
    var local_2: i32;
    var marchCount: i32;
    var i_2: i32 = 0i;
    var distanceToSheet: f32;
    var stride: f32;
    var nextPoint: vec3<f32>;
    var nextVertical: f32;
    var previousSlab: f32;
    var nextSlab: f32;
    var layer_3: f32;
    var planeHeight: f32;
    var range: f32;
    var contact: f32;
    var hit: vec3<f32>;
    var residual: f32;
    var opacity_1: f32;
    var radiance_1: vec3<f32>;
    var angle: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_1 = t;
    u_3 = u_2;
    px_5 = px_4;
    let _e51 = u_3;
    let _e61 = u_3;
    let _e67 = u_3;
    ro_2 = vec3<f32>((0.48f + (0.65f * sin(((5.1f * _e51) - 0.2f)))), (-4.7f + (10.1f * _e61)), (-8.7f + (25.7f * _e67)));
    let _e75 = u_3;
    let _e80 = rot((-0.103f + (0.12f * sin((TAU * _e75)))));
    bank = _e80;
    let _e85 = u_3;
    let _e92 = rot((0.015f + (0.13f * sin(((4.5f * _e85) - 0.62f)))));
    pitch = _e92;
    let _e94 = rd_1;
    let _e96 = bank;
    let _e97 = rd_1;
    let _e99 = (_e96 * _e97.xy);
    rd_1.x = _e99.x;
    rd_1.y = _e99.y;
    let _e104 = rd_1;
    let _e106 = pitch;
    let _e107 = rd_1;
    let _e109 = (_e106 * _e107.yz);
    rd_1.y = _e109.x;
    rd_1.z = _e109.y;
    let _e114 = helm;
    if (_e114.w > 0.5f) {
        {
            let _e118 = helm;
            let _e123 = (_e118.xy * vec2<f32>(8.6f, 6.4f));
            lateral = vec3<f32>(_e123.x, _e123.y, 0f);
            let _e129 = lateral;
            let _e131 = bank;
            let _e132 = lateral;
            let _e134 = (_e131 * _e132.xy);
            lateral.x = _e134.x;
            lateral.y = _e134.y;
            let _e139 = lateral;
            let _e141 = pitch;
            let _e142 = lateral;
            let _e144 = (_e141 * _e142.yz);
            lateral.y = _e144.x;
            lateral.z = _e144.y;
            let _e149 = ro_2;
            let _e150 = lateral;
            ro_2 = (_e149 + _e150);
            let _e152 = helm;
            if (_e152.z != 0f) {
                {
                    let _e156 = helm;
                    let _e163 = separation;
                    bulk = (clamp(_e156.z, -1f, 1f) * (2.12f * _e163));
                    let _e167 = ro_2;
                    let _e169 = braneNormal(_e167.xz);
                    normal_1 = _e169;
                    let _e171 = ro_2;
                    let _e173 = braneHeight(_e171.xz);
                    height = _e173;
                    let _e175 = ro_2;
                    let _e177 = ro_2;
                    let _e179 = normal_1;
                    let _e181 = normal_1;
                    let _e183 = bulk;
                    let _e186 = (_e177.xz + (_e179.xz * (_e181.y * _e183)));
                    ro_2.x = _e186.x;
                    ro_2.z = _e186.y;
                    let _e192 = ro_2;
                    let _e194 = bulk;
                    let _e195 = ro_2;
                    let _e197 = braneHeight(_e195.xz);
                    let _e198 = height;
                    ro_2.y = (_e192.y + (_e194 + (_e197 - _e198)));
                }
            }
        }
    }
    let _e203 = rd_1;
    let _e208 = sat((0.52f - (_e203.y * 0.72f)));
    down = _e208;
    let _e210 = rd_1;
    let _e211 = cosmos(_e210);
    backdrop = (_e211 * vec3<f32>(0.69f, 0.79f, 0.98f));
    let _e218 = backdrop;
    let _e227 = down;
    let _e233 = rd_1;
    let _e240 = fbm3_(((2.4f * _e233) + vec3<f32>(3.1f, 0f, 4.7f)));
    backdrop = (_e218 + (mix(vec3<f32>(0.07f, 0.026f, 0.126f), vec3<f32>(0.039f, 0.135f, 0.152f), vec3(_e227)) * (0.34f + (0.66f * _e240))));
    let _e245 = rd_1;
    let _e257 = sat(dot(_e245, vec3<f32>(-0.54679865f, 0.31982565f, 0.77377176f)));
    daylight = pow(_e257, 16f);
    let _e261 = backdrop;
    let _e262 = daylight;
    backdrop = (_e261 + (_e262 * vec3<f32>(0.21f, 0.09f, 0.084f)));
    let _e278 = ro_2;
    let _e279 = travel_2;
    let _e280 = rd_1;
    point_2 = (_e278 + (_e279 * _e280));
    let _e284 = point_2;
    let _e286 = point_2;
    let _e288 = braneHeight(_e286.xz);
    vertical = (_e284.y - _e288);
    let _e291 = detail;
    if (_e291 < 0.5f) {
        local_2 = 46i;
    } else {
        local_2 = 70i;
    }
    let _e297 = local_2;
    marchCount = _e297;
    loop {
        let _e301 = i_2;
        if !((_e301 < 70i)) {
            break;
        }
        {
            let _e308 = i_2;
            let _e309 = marchCount;
            let _e311 = pass_;
            let _e315 = travel_2;
            if (((_e308 >= _e309) || (_e311 < 0.028f)) || (_e315 > 53f)) {
                break;
            }
            let _e319 = vertical;
            let _e320 = separation;
            let _e322 = vertical;
            let _e323 = separation;
            distanceToSheet = abs((_e319 - (_e320 * floor((0.5f + (_e322 / _e323))))));
            let _e332 = distanceToSheet;
            stride = clamp((0.13f + (_e332 * 0.52f)), 0.13f, 0.8f);
            let _e340 = ro_2;
            let _e341 = travel_2;
            let _e342 = stride;
            let _e344 = rd_1;
            nextPoint = (_e340 + ((_e341 + _e342) * _e344));
            let _e348 = nextPoint;
            let _e350 = nextPoint;
            let _e352 = braneHeight(_e350.xz);
            nextVertical = (_e348.y - _e352);
            let _e355 = vertical;
            let _e356 = separation;
            previousSlab = floor((_e355 / _e356));
            let _e360 = nextVertical;
            let _e361 = separation;
            nextSlab = floor((_e360 / _e361));
            let _e365 = previousSlab;
            let _e366 = nextSlab;
            if (_e365 != _e366) {
                {
                    let _e368 = previousSlab;
                    let _e369 = nextSlab;
                    layer_3 = max(_e368, _e369);
                    let _e372 = layer_3;
                    let _e373 = separation;
                    planeHeight = (_e372 * _e373);
                    let _e376 = nextVertical;
                    let _e377 = vertical;
                    range = (_e376 - _e377);
                    let _e380 = travel_2;
                    let _e381 = stride;
                    let _e382 = planeHeight;
                    let _e383 = vertical;
                    let _e386 = range;
                    contact = (_e380 + ((_e381 * (_e382 - _e383)) / _e386));
                    let _e390 = ro_2;
                    let _e391 = rd_1;
                    let _e392 = contact;
                    hit = (_e390 + (_e391 * _e392));
                    let _e396 = hit;
                    let _e398 = hit;
                    let _e400 = braneHeight(_e398.xz);
                    let _e402 = planeHeight;
                    residual = ((_e396.y - _e400) - _e402);
                    let _e405 = contact;
                    let _e406 = residual;
                    let _e407 = stride;
                    let _e409 = range;
                    let _e412 = travel_2;
                    let _e413 = travel_2;
                    let _e414 = stride;
                    contact = clamp((_e405 - ((_e406 * _e407) / _e409)), _e412, (_e413 + _e414));
                    let _e417 = ro_2;
                    let _e418 = rd_1;
                    let _e419 = contact;
                    hit = (_e417 + (_e418 * _e419));
                    let _e423 = hit;
                    let _e424 = rd_1;
                    let _e425 = layer_3;
                    let _e426 = contact;
                    let _e427 = px_5;
                    let _e430 = braneLight(_e423, _e424, _e425, _e426, _e427, (&opacity_1));
                    radiance_1 = _e430;
                    let _e432 = rd_1;
                    let _e433 = hit;
                    let _e435 = braneNormal(_e433.xz);
                    angle = abs(dot(_e432, _e435));
                    let _e439 = opacity_1;
                    let _e443 = contact;
                    let _e444 = px_5;
                    let _e448 = angle;
                    opacity_1 = (_e439 * smoothstep(0.001f, (0.14f + min(0.15f, (_e443 * _e444))), _e448));
                    let _e451 = color;
                    let _e452 = pass_;
                    let _e453 = opacity_1;
                    let _e455 = radiance_1;
                    color = (_e451 + ((_e452 * _e453) * _e455));
                    let _e458 = pass_;
                    let _e460 = opacity_1;
                    pass_ = (_e458 * (1f - _e460));
                }
            }
            let _e463 = faint;
            let _e464 = pass_;
            let _e465 = stride;
            let _e469 = distanceToSheet;
            let _e475 = travel_2;
            faint = (_e463 + (((_e464 * _e465) * exp((-8f * _e469))) / (1f + (0.11f * _e475))));
            let _e480 = travel_2;
            let _e481 = stride;
            travel_2 = (_e480 + _e481);
            let _e483 = nextVertical;
            vertical = _e483;
        }
        continuing {
            let _e305 = i_2;
            i_2 = (_e305 + 1i);
        }
    }
    let _e484 = color;
    let _e485 = pass_;
    let _e486 = backdrop;
    let _e494 = faint;
    let _e498 = ro_2;
    let _e499 = rd_1;
    let _e500 = u_3;
    let _e501 = px_5;
    let _e502 = braneMotes(_e498, _e499, _e500, _e501);
    let _e505 = pass_;
    return (((_e484 + (_e485 * _e486)) + (vec3<f32>(0.079f, 0.062f, 0.139f) * min(0.48f, _e494))) + (_e502 * (0.38f + (0.62f * _e505))));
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