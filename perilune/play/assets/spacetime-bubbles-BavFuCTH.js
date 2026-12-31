var e={label:`spacetime-bubbles`,vertex:`struct PeriluneUniforms {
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

fn bubblesFilm(normal: vec3<f32>, fresnel: f32, seed_1: f32, t: f32, palette: vec3<f32>) -> vec3<f32> {
    var normal_1: vec3<f32>;
    var fresnel_1: f32;
    var seed_2: f32;
    var t_1: f32;
    var palette_1: vec3<f32>;
    var light_1: vec3<f32> = vec3<f32>(-0.5305092f, 0.71716976f, -0.4519152f);
    var fine: f32;
    var fold: f32;
    var pressure: f32;
    var rainbow: vec3<f32>;
    var band: f32;
    var reflection: f32;
    var iridescence: f32;

    normal_1 = normal;
    fresnel_1 = fresnel;
    seed_2 = seed_1;
    t_1 = t;
    palette_1 = palette;
    let _e58 = normal_1;
    let _e62 = seed_2;
    let _e66 = t_1;
    let _e71 = noise3_(((_e58 * 4.1f) + vec3<f32>((3.2f * _e62), (-0.056f * _e66), 2f)));
    fine = _e71;
    let _e73 = normal_1;
    let _e78 = t_1;
    let _e81 = seed_2;
    let _e85 = noise3_(((_e73 * 11.6f) + vec3<f32>(1.7f, (0.1f * _e78), (4.8f * _e81))));
    fold = _e85;
    let _e88 = fine;
    let _e91 = fold;
    let _e95 = fresnel_1;
    let _e99 = t_1;
    pressure = ((((4.4f * _e88) + (1.1f * _e91)) + (3.8f * _e95)) + (0.22f * _e99));
    let _e108 = pressure;
    rainbow = max(vec3(0f), (vec3(0.5f) + (0.62f * cos((vec3(_e108) + vec3<f32>(0.3f, 2.4f, 4.2f))))));
    let _e122 = pressure;
    let _e126 = normal_1;
    band = pow((0.5f + (0.5f * sin(((_e122 * 1.9f) + (0.91f * _e126.y))))), 7f);
    let _e136 = normal_1;
    let _e137 = light_1;
    let _e139 = sat(dot(_e136, _e137));
    reflection = pow(_e139, 7f);
    let _e145 = band;
    let _e150 = fresnel_1;
    iridescence = ((0.08f + (0.22f * _e145)) * (0.25f + (0.75f * _e150)));
    let _e155 = rainbow;
    let _e156 = iridescence;
    let _e158 = palette_1;
    let _e166 = reflection;
    let _e170 = band;
    return ((_e155 * _e156) + ((((_e158 * 0.36f) + vec3<f32>(0.06f, 0.08f, 0.12f)) * _e166) * (0.38f + (0.62f * _e170))));
}

fn bubblesGalaxy(rd: vec3<f32>, center: vec3<f32>, radius: f32, seed_3: f32, palette_2: vec3<f32>, t_2: f32, px: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var center_1: vec3<f32>;
    var radius_1: f32;
    var seed_4: f32;
    var palette_3: vec3<f32>;
    var t_3: f32;
    var px_1: f32;
    var face: vec3<f32>;
    var axis: vec3<f32>;
    var other: vec3<f32>;
    var tilt: f32;
    var local_1: f32;
    var viewTilt: f32;
    var where_: f32;
    var along: f32;
    var coreDistance: f32;
    var visible: f32;
    var pearl: f32;
    var lantern: vec3<f32>;
    var col: vec3<f32>;
    var relative: vec3<f32>;
    var disk: vec2<f32>;
    var distanceToCore: f32;
    var angle: f32;
    var dust: f32;
    var arms: f32;
    var haze: f32;
    var outline: f32;
    var colorBand: f32;
    var silk: vec3<f32>;
    var weightedDust: f32;
    var cells: vec2<f32>;
    var tile_1: vec2<f32>;
    var chance: f32;
    var loc: vec2<f32>;
    var starRadius: f32;
    var star: f32;

    rd_1 = rd;
    center_1 = center;
    radius_1 = radius;
    seed_4 = seed_3;
    palette_3 = palette_2;
    t_3 = t_2;
    px_1 = px;
    let _e52 = seed_4;
    let _e58 = seed_4;
    face = normalize(vec3<f32>((0.82f * cos((15.1f * _e52))), (0.73f * sin((9.3f * _e58))), -0.79f));
    let _e67 = face;
    axis = normalize(cross(_e67, vec3<f32>(0f, 1f, 0f)));
    let _e75 = face;
    let _e76 = axis;
    other = cross(_e75, _e76);
    let _e79 = rd_1;
    let _e80 = face;
    tilt = dot(_e79, _e80);
    let _e83 = tilt;
    if (_e83 < 0f) {
        local_1 = -1f;
    } else {
        local_1 = 1f;
    }
    let _e90 = local_1;
    let _e92 = tilt;
    viewTilt = (_e90 * max(0.027f, abs(_e92)));
    let _e97 = center_1;
    let _e98 = face;
    let _e100 = viewTilt;
    where_ = (dot(_e97, _e98) / _e100);
    let _e103 = center_1;
    let _e104 = rd_1;
    along = dot(_e103, _e104);
    let _e107 = rd_1;
    let _e109 = along;
    let _e112 = center_1;
    let _e115 = radius_1;
    coreDistance = (length(((_e107 * max(0f, _e109)) - _e112)) / _e115);
    let _e120 = radius_1;
    let _e122 = along;
    visible = smoothstep(0.02f, (0.25f * _e120), _e122);
    let _e127 = coreDistance;
    let _e134 = coreDistance;
    pearl = ((exp((-20f * _e127)) * 0.52f) + (exp((-6.3f * _e134)) * 0.19f));
    let _e141 = palette_3;
    lantern = mix(_e141, vec3<f32>(1f, 0.79f, 0.53f), vec3(0.58f));
    let _e150 = lantern;
    let _e151 = pearl;
    let _e153 = visible;
    col = ((_e150 * _e151) * _e153);
    let _e156 = where_;
    let _e159 = tilt;
    if ((_e156 < 0.014f) || (abs(_e159) < 0.025f)) {
        let _e164 = col;
        return _e164;
    }
    let _e165 = rd_1;
    let _e166 = where_;
    let _e168 = center_1;
    let _e170 = radius_1;
    relative = (((_e165 * _e166) - _e168) / vec3(_e170));
    let _e174 = relative;
    let _e175 = axis;
    let _e177 = relative;
    let _e178 = other;
    disk = vec2<f32>(dot(_e174, _e175), dot(_e177, _e178));
    let _e182 = disk;
    distanceToCore = length(_e182);
    let _e185 = distanceToCore;
    if (_e185 > 0.89f) {
        let _e188 = col;
        return _e188;
    }
    let _e189 = disk;
    let _e191 = disk;
    angle = atan2(_e189.y, (_e191.x + 0.00001f));
    let _e197 = disk;
    let _e200 = seed_4;
    let _e205 = fbm2_(((_e197 * 31f) + vec2((_e200 * 22f))));
    dust = _e205;
    let _e208 = angle;
    let _e212 = distanceToCore;
    let _e217 = seed_4;
    let _e221 = t_3;
    let _e225 = dust;
    arms = sin((((((3f * _e208) - (7.3f * log((0.085f + _e212)))) + (_e217 * TAU)) + (0.038f * _e221)) + (2.3f * _e225)));
    let _e232 = distanceToCore;
    let _e239 = arms;
    haze = (exp((-3.55f * _e232)) * (0.32f + (0.71f * pow((0.5f + (0.5f * _e239)), 6f))));
    let _e251 = distanceToCore;
    outline = (1f - smoothstep(0.58f, 0.89f, _e251));
    let _e257 = dust;
    let _e261 = arms;
    colorBand = smoothstep(0.24f, 0.7f, ((_e257 * 0.64f) + (0.4f * _e261)));
    let _e266 = palette_3;
    let _e269 = lantern;
    let _e270 = colorBand;
    silk = mix((_e266 * 0.83f), _e269, vec3(_e270));
    let _e278 = dust;
    weightedDust = (0.27f + (0.91f * smoothstep(0.27f, 0.78f, _e278)));
    let _e283 = col;
    let _e284 = silk;
    let _e285 = outline;
    let _e287 = haze;
    let _e289 = weightedDust;
    let _e293 = tilt;
    col = (_e283 + ((((_e284 * _e285) * _e287) * _e289) * (0.57f + (0.44f * abs(_e293)))));
    let _e299 = disk;
    cells = (_e299 * 76f);
    let _e303 = cells;
    tile_1 = floor(_e303);
    let _e306 = tile_1;
    let _e307 = seed_4;
    let _e310 = seed_4;
    let _e315 = hash21_((_e306 + vec2<f32>((_e307 * 50f), (_e310 + 9f))));
    chance = _e315;
    let _e317 = chance;
    let _e318 = tile_1;
    let _e322 = hash21_((_e318 + vec2(23.8f)));
    loc = vec2<f32>(_e317, _e322);
    let _e328 = px_1;
    let _e330 = where_;
    let _e332 = radius_1;
    starRadius = min(0.41f, max(0.044f, (((39f * _e328) * _e330) / _e332)));
    let _e339 = cells;
    let _e345 = loc;
    let _e349 = starRadius;
    let _e351 = sq((length(((fract(_e339) - vec2(0.25f)) - (0.5f * _e345))) / _e349));
    star = exp((-2.2f * _e351));
    let _e355 = col;
    let _e356 = lantern;
    let _e357 = star;
    let _e361 = chance;
    let _e364 = haze;
    let _e366 = outline;
    col = (_e355 + (((((_e356 * _e357) * smoothstep(0.79f, 0.98f, _e361)) * _e364) * _e366) * 0.52f));
    let _e371 = col;
    return _e371;
}

fn bubblesWorld(rd_2: vec3<f32>, center_2: vec3<f32>, radius_2: f32, palette_4: vec3<f32>, seed_5: f32, t_4: f32, px_2: f32) -> vec3<f32> {
    var rd_3: vec3<f32>;
    var center_3: vec3<f32>;
    var radius_3: f32;
    var palette_5: vec3<f32>;
    var seed_6: f32;
    var t_5: f32;
    var px_3: f32;
    var along_1: f32;
    var halfDiameter2_: f32;
    var halfDiameter: f32;
    var front: f32;
    var back: f32;
    var inside: bool;
    var backNormal: vec3<f32>;
    var local_2: vec3<f32>;
    var frontNormal: vec3<f32>;
    var grazing: f32;
    var rim: f32;
    var glass: f32;
    var attenuation: f32;
    var light_2: vec3<f32> = vec3<f32>(-0.4053846f, 0.711895f, -0.5734709f);
    var highlight: f32;
    var cove: f32;
    var ripples: f32;
    var col_1: vec3<f32>;
    var local_3: f32;

    rd_3 = rd_2;
    center_3 = center_2;
    radius_3 = radius_2;
    palette_5 = palette_4;
    seed_6 = seed_5;
    t_5 = t_4;
    px_3 = px_2;
    let _e50 = center_3;
    let _e51 = rd_3;
    along_1 = dot(_e50, _e51);
    let _e54 = radius_3;
    let _e55 = radius_3;
    let _e57 = center_3;
    let _e58 = center_3;
    let _e61 = along_1;
    let _e62 = along_1;
    halfDiameter2_ = (((_e54 * _e55) - dot(_e57, _e58)) + (_e61 * _e62));
    let _e66 = halfDiameter2_;
    if (_e66 <= 0f) {
        return vec3(0f);
    }
    let _e71 = halfDiameter2_;
    halfDiameter = sqrt(_e71);
    let _e74 = along_1;
    let _e75 = halfDiameter;
    front = (_e74 - _e75);
    let _e78 = along_1;
    let _e79 = halfDiameter;
    back = (_e78 + _e79);
    let _e82 = back;
    if (_e82 <= 0f) {
        return vec3(0f);
    }
    let _e87 = front;
    inside = (_e87 < 0f);
    let _e91 = rd_3;
    let _e92 = back;
    let _e94 = center_3;
    let _e96 = radius_3;
    backNormal = (((_e91 * _e92) - _e94) / vec3(_e96));
    let _e100 = inside;
    if _e100 {
        let _e101 = backNormal;
        local_2 = -(_e101);
    } else {
        let _e103 = rd_3;
        let _e104 = front;
        let _e106 = center_3;
        let _e108 = radius_3;
        local_2 = (((_e103 * _e104) - _e106) / vec3(_e108));
    }
    let _e112 = local_2;
    frontNormal = _e112;
    let _e115 = halfDiameter;
    let _e116 = radius_3;
    let _e119 = sat((1f - (_e115 / _e116)));
    grazing = _e119;
    let _e121 = grazing;
    rim = pow(_e121, 4.5f);
    let _e125 = grazing;
    glass = pow(_e125, 1.65f);
    let _e133 = along_1;
    let _e134 = radius_3;
    attenuation = (1f / (1f + (0.025f * max(0f, (_e133 - _e134)))));
    let _e153 = frontNormal;
    let _e154 = light_2;
    let _e156 = sat(dot(_e153, _e154));
    highlight = pow(_e156, 25f);
    let _e160 = frontNormal;
    let _e167 = sat(dot(_e160, vec3<f32>(0.52f, -0.84f, 0.13f)));
    cove = pow(_e167, 8f);
    let _e174 = t_5;
    let _e176 = seed_6;
    let _e181 = frontNormal;
    ripples = (0.73f + (0.27f * sin((((1.4f * _e174) + (_e176 * 12f)) + (9.3f * _e181.y)))));
    let _e189 = frontNormal;
    let _e190 = grazing;
    let _e191 = seed_6;
    let _e192 = t_5;
    let _e193 = palette_5;
    let _e194 = bubblesFilm(_e189, _e190, _e191, _e192, _e193);
    let _e197 = glass;
    col_1 = (_e194 * (0.48f + (0.59f * _e197)));
    let _e202 = inside;
    if !(_e202) {
        let _e204 = col_1;
        let _e206 = backNormal;
        let _e207 = grazing;
        let _e208 = seed_6;
        let _e211 = t_5;
        let _e212 = palette_5;
        let _e213 = bubblesFilm(_e206, _e207, (_e208 + 0.13f), _e211, _e212);
        col_1 = (_e204 + (0.38f * _e213));
    }
    let _e216 = col_1;
    let _e217 = palette_5;
    let _e219 = glass;
    let _e222 = rim;
    let _e224 = ripples;
    let _e228 = cove;
    col_1 = (_e216 + (_e217 * (((0.31f * _e219) + ((0.64f * _e222) * _e224)) + (0.17f * _e228))));
    let _e233 = col_1;
    let _e234 = palette_5;
    let _e243 = highlight;
    let _e246 = rim;
    col_1 = (_e233 + (mix(_e234, vec3<f32>(1f, 0.87f, 0.68f), vec3(0.56f)) * ((0.83f * _e243) + (0.26f * _e246))));
    let _e251 = col_1;
    let _e252 = rd_3;
    let _e253 = center_3;
    let _e254 = radius_3;
    let _e255 = seed_6;
    let _e256 = palette_5;
    let _e257 = t_5;
    let _e258 = px_3;
    let _e259 = bubblesGalaxy(_e252, _e253, _e254, _e255, _e256, _e257, _e258);
    col_1 = (_e251 + _e259);
    let _e261 = attenuation;
    let _e262 = col_1;
    let _e264 = inside;
    if _e264 {
        local_3 = 0.77f;
    } else {
        local_3 = 1f;
    }
    let _e268 = local_3;
    return ((_e261 * _e262) * _e268);
}

fn bubblesContact(rd_4: vec3<f32>, a_4: vec3<f32>, b: vec3<f32>, ra: f32, rb: f32, u: f32, px_4: f32) -> vec3<f32> {
    var rd_5: vec3<f32>;
    var a_5: vec3<f32>;
    var b_1: vec3<f32>;
    var ra_1: f32;
    var rb_1: f32;
    var u_1: f32;
    var px_5: f32;
    var displacement: vec3<f32>;
    var separation: f32;
    var overlap: f32;
    var axis_1: vec3<f32>;
    var plane: f32;
    var center_4: vec3<f32>;
    var circle: f32;
    var first: vec3<f32>;
    var second: vec3<f32>;
    var col_2: vec3<f32> = vec3(0f);
    var previous: vec3<f32>;
    var section: i32 = 1i;
    var q_2: f32;
    var current: vec3<f32>;
    var line: vec3<f32>;
    var start: vec3<f32>;
    var tangent: vec3<f32>;
    var s_1: f32;
    var loc_1: vec3<f32>;
    var where_1: f32;
    var d_1: f32;
    var sparkle: f32;
    var color: vec3<f32>;
    var edge: f32;
    var diffusion: f32;

    rd_5 = rd_4;
    a_5 = a_4;
    b_1 = b;
    ra_1 = ra;
    rb_1 = rb;
    u_1 = u;
    px_5 = px_4;
    let _e50 = b_1;
    let _e51 = a_5;
    displacement = (_e50 - _e51);
    let _e54 = displacement;
    separation = length(_e54);
    let _e57 = ra_1;
    let _e58 = rb_1;
    let _e60 = separation;
    overlap = ((_e57 + _e58) - _e60);
    let _e63 = overlap;
    if (_e63 < 0f) {
        return vec3(0f);
    }
    let _e68 = displacement;
    let _e69 = separation;
    axis_1 = (_e68 / vec3(_e69));
    let _e73 = ra_1;
    let _e74 = ra_1;
    let _e76 = rb_1;
    let _e77 = rb_1;
    let _e80 = separation;
    let _e81 = separation;
    let _e85 = separation;
    plane = ((((_e73 * _e74) - (_e76 * _e77)) + (_e80 * _e81)) / (2f * _e85));
    let _e89 = a_5;
    let _e90 = axis_1;
    let _e91 = plane;
    center_4 = (_e89 + (_e90 * _e91));
    let _e96 = ra_1;
    let _e97 = ra_1;
    let _e99 = plane;
    let _e100 = plane;
    circle = sqrt(max(0f, ((_e96 * _e97) - (_e99 * _e100))));
    let _e106 = circle;
    if (_e106 < 0.04f) {
        return vec3(0f);
    }
    let _e111 = axis_1;
    first = normalize(cross(_e111, vec3<f32>(0f, 1f, 0f)));
    let _e119 = axis_1;
    let _e120 = first;
    second = cross(_e119, _e120);
    let _e126 = center_4;
    let _e127 = circle;
    let _e128 = first;
    previous = (_e126 + (_e127 * _e128));
    loop {
        let _e134 = section;
        if !((_e134 <= 20i)) {
            break;
        }
        {
            let _e141 = section;
            q_2 = ((TAU * f32(_e141)) / 20f);
            let _e147 = center_4;
            let _e148 = circle;
            let _e149 = q_2;
            let _e151 = first;
            let _e153 = q_2;
            let _e155 = second;
            current = (_e147 + (_e148 * ((cos(_e149) * _e151) + (sin(_e153) * _e155))));
            let _e161 = current;
            let _e162 = previous;
            line = (_e161 - _e162);
            let _e165 = previous;
            let _e166 = rd_5;
            let _e167 = previous;
            let _e168 = rd_5;
            start = (_e165 - (_e166 * dot(_e167, _e168)));
            let _e173 = line;
            let _e174 = rd_5;
            let _e175 = line;
            let _e176 = rd_5;
            tangent = (_e173 - (_e174 * dot(_e175, _e176)));
            let _e181 = start;
            let _e182 = tangent;
            let _e186 = tangent;
            let _e187 = tangent;
            let _e191 = sat((-(dot(_e181, _e182)) / max(0.0001f, dot(_e186, _e187))));
            s_1 = _e191;
            let _e193 = previous;
            let _e194 = s_1;
            let _e195 = line;
            loc_1 = (_e193 + (_e194 * _e195));
            let _e199 = loc_1;
            let _e200 = rd_5;
            where_1 = dot(_e199, _e200);
            let _e203 = where_1;
            if (_e203 > 0f) {
                {
                    let _e206 = loc_1;
                    let _e207 = where_1;
                    let _e208 = rd_5;
                    d_1 = length((_e206 - (_e207 * _e208)));
                    let _e215 = q_2;
                    let _e219 = u_1;
                    let _e223 = q_2;
                    sparkle = (0.64f + (0.36f * sin((((_e215 * 7f) - (24f * _e219)) + (2f * sin((_e223 * 3f)))))));
                    let _e241 = q_2;
                    let _e243 = u_1;
                    color = mix(vec3<f32>(0.98f, 0.32f, 0.23f), vec3<f32>(0.2f, 0.85f, 1f), vec3(((sin((_e241 + (24f * _e243))) * 0.5f) + 0.5f)));
                    let _e256 = d_1;
                    let _e258 = px_5;
                    let _e259 = where_1;
                    let _e265 = sq((_e256 / max(0.021f, ((_e258 * _e259) * 0.83f))));
                    edge = exp((-1.3f * _e265));
                    let _e271 = d_1;
                    let _e274 = sq((_e271 / 0.107f));
                    diffusion = exp((-0.94f * _e274));
                    let _e278 = col_2;
                    let _e279 = color;
                    let _e280 = edge;
                    let _e283 = diffusion;
                    let _e288 = sparkle;
                    col_2 = max(_e278, ((_e279 * ((_e280 * 1.17f) + (_e283 * 0.46f))) * _e288));
                }
            }
            let _e291 = current;
            previous = _e291;
        }
        continuing {
            let _e138 = section;
            section = (_e138 + 1i);
        }
    }
    let _e292 = col_2;
    let _e295 = overlap;
    return (_e292 * smoothstep(0.004f, 0.14f, _e295));
}

fn journey(rd_6: vec3<f32>, p_14: vec2<f32>, t_6: f32, u_2: f32, px_6: f32) -> vec3<f32> {
    var rd_7: vec3<f32>;
    var p_15: vec2<f32>;
    var t_7: f32;
    var u_3: f32;
    var px_7: f32;
    var merge: f32;
    var eye: vec3<f32>;
    var a_6: vec3<f32>;
    var b_2: vec3<f32>;
    var col_3: vec3<f32>;
    var local_4: i32;
    var worlds: i32;
    var index: i32 = 0i;
    var i_1: f32;
    var seed_7: f32;
    var angle_1: f32;
    var layer: f32;
    var spread: vec2<f32>;
    var center_5: vec3<f32>;
    var radius_4: f32;
    var tint: vec3<f32>;

    rd_7 = rd_6;
    p_15 = p_14;
    t_7 = t_6;
    u_3 = u_2;
    px_7 = px_6;
    let _e48 = u_3;
    merge = smoothstep(0.17f, 0.6f, _e48);
    let _e56 = u_3;
    let _e62 = t_7;
    let _e71 = u_3;
    eye = vec3<f32>((-0.1f - (2.1f * smoothstep(0.44f, 1f, _e56))), (0.2f + (0.28f * sin((_e62 * 0.2f)))), (-7.9f + (18.9f * pow(_e71, 1.18f))));
    let _e78 = helm;
    if (_e78.w > 0.5f) {
        let _e82 = eye;
        let _e84 = eye;
        let _e86 = helm;
        let _e92 = (_e84.xy + (_e86.xy * vec2<f32>(4.7f, 3.7f)));
        eye.x = _e92.x;
        eye.y = _e92.y;
    }
    let _e101 = merge;
    let _e106 = eye;
    a_6 = (vec3<f32>(mix(-5.3f, -3.64f, _e101), 0.69f, 8.8f) - _e106);
    let _e111 = merge;
    let _e117 = eye;
    b_2 = (vec3<f32>(mix(4.98f, 3.63f, _e111), -0.84f, 7.9f) - _e117);
    let _e120 = rd_7;
    let _e121 = cosmos(_e120);
    col_3 = (_e121 * vec3<f32>(0.58f, 0.66f, 0.9f));
    let _e128 = col_3;
    let _e129 = rd_7;
    let _e130 = a_6;
    let _e137 = t_7;
    let _e138 = px_7;
    let _e139 = bubblesWorld(_e129, _e130, 4.54f, vec3<f32>(0.2f, 0.78f, 0.96f), 0.62f, _e137, _e138);
    col_3 = (_e128 + _e139);
    let _e141 = col_3;
    let _e142 = rd_7;
    let _e143 = b_2;
    let _e150 = t_7;
    let _e151 = px_7;
    let _e152 = bubblesWorld(_e142, _e143, 4.13f, vec3<f32>(1f, 0.36f, 0.32f), 0.17f, _e150, _e151);
    col_3 = (_e141 + _e152);
    let _e154 = col_3;
    let _e155 = rd_7;
    let _e156 = a_6;
    let _e157 = b_2;
    let _e160 = u_3;
    let _e161 = px_7;
    let _e162 = bubblesContact(_e155, _e156, _e157, 4.54f, 4.13f, _e160, _e161);
    col_3 = (_e154 + _e162);
    let _e164 = detail;
    if (_e164 < 0.5f) {
        local_4 = 13i;
    } else {
        local_4 = 18i;
    }
    let _e170 = local_4;
    worlds = _e170;
    loop {
        let _e174 = index;
        if !((_e174 < 18i)) {
            break;
        }
        {
            let _e181 = index;
            let _e182 = worlds;
            if (_e181 >= _e182) {
                break;
            }
            let _e184 = index;
            i_1 = f32(_e184);
            let _e187 = i_1;
            let _e194 = hash21_(vec2<f32>(((_e187 * 2.42f) + 0.32f), 5.3f));
            seed_7 = _e194;
            let _e197 = i_1;
            angle_1 = (1.38f + (_e197 * 2.39996f));
            let _e202 = i_1;
            layer = sqrt((_e202 + 0.64f));
            let _e207 = angle_1;
            let _e209 = angle_1;
            let _e214 = layer;
            spread = (vec2<f32>(cos(_e207), sin(_e209)) * (3.3f + (2.24f * _e214)));
            let _e219 = spread;
            let _e222 = i_1;
            let _e226 = seed_7;
            center_5 = vec3<f32>(_e219.x, _e219.y, ((14.7f + (1.41f * _e222)) + (5.4f * _e226)));
            let _e234 = seed_7;
            radius_4 = (1.6f + (_e234 * 2.9f));
            let _e241 = angle_1;
            tint = (vec3(0.62f) + (0.41f * cos((vec3(_e241) + vec3<f32>(0.1f, 2.2f, 4f)))));
            let _e253 = col_3;
            let _e254 = rd_7;
            let _e255 = center_5;
            let _e256 = eye;
            let _e258 = radius_4;
            let _e259 = tint;
            let _e260 = seed_7;
            let _e261 = t_7;
            let _e262 = px_7;
            let _e263 = bubblesWorld(_e254, (_e255 - _e256), _e258, _e259, _e260, _e261, _e262);
            let _e266 = seed_7;
            col_3 = (_e253 + (_e263 * (0.61f + (0.37f * _e266))));
        }
        continuing {
            let _e178 = index;
            index = (_e178 + 1i);
        }
    }
    let _e271 = col_3;
    let _e273 = rd_7;
    let _e278 = eye;
    let _e286 = t_7;
    let _e287 = px_7;
    let _e288 = bubblesWorld(_e273, (vec3<f32>(4.3f, 4.5f, 1.2f) - _e278), 2.2f, vec3<f32>(0.52f, 0.37f, 1f), 0.88f, _e286, _e287);
    col_3 = (_e271 + (0.53f * _e288));
    let _e291 = col_3;
    return _e291;
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_8: vec3<f32>;
    var px_8: f32;
    var visiting: bool;
    var local_5: f32;
    var u_4: f32;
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
    rd_8 = normalize(vec3<f32>(_e60.x, _e60.y, 1.08f));
    let _e67 = helm;
    if (_e67.w > 0.5f) {
        {
            let _e71 = rd_8;
            let _e73 = attitude;
            let _e75 = attitude;
            let _e77 = rd_8;
            let _e79 = attitude;
            let _e81 = rd_8;
            rd_8 = normalize((_e71 + (2f * cross(_e73.xyz, (cross(_e75.xyz, _e77) + (_e79.w * _e81))))));
        }
    } else {
        {
            let _e88 = rd_8;
            let _e90 = look;
            let _e93 = rot(-(_e90.y));
            let _e94 = rd_8;
            let _e96 = (_e93 * _e94.yz);
            rd_8.y = _e96.x;
            rd_8.z = _e96.y;
            let _e101 = rd_8;
            let _e103 = look;
            let _e106 = rot(-(_e103.x));
            let _e107 = rd_8;
            let _e109 = (_e106 * _e107.xz);
            rd_8.x = _e109.x;
            rd_8.z = _e109.y;
        }
    }
    let _e116 = shortSide;
    let _e117 = look;
    px_8 = (2f / max(128f, (_e116 * _e117.z)));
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
    u_4 = _e135;
    let _e137 = rd_8;
    let _e138 = p_16;
    let _e139 = u_4;
    let _e142 = u_4;
    let _e143 = px_8;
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