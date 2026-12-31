var e={label:`spacetime-ergosphere`,vertex:`struct PeriluneUniforms {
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

fn ergSpin(p_14: vec3<f32>, angle: f32) -> vec3<f32> {
    var p_15: vec3<f32>;
    var angle_1: f32;
    var c_5: f32;
    var s_1: f32;

    p_15 = p_14;
    angle_1 = angle;
    let _e40 = angle_1;
    c_5 = cos(_e40);
    let _e43 = angle_1;
    s_1 = sin(_e43);
    let _e46 = c_5;
    let _e47 = p_15;
    let _e50 = s_1;
    let _e51 = p_15;
    let _e55 = p_15;
    let _e57 = c_5;
    let _e58 = p_15;
    let _e61 = s_1;
    let _e62 = p_15;
    return vec3<f32>(((_e46 * _e47.x) + (_e50 * _e51.z)), _e55.y, ((_e57 * _e58.z) - (_e61 * _e62.x)));
}

fn ergDisk(r: f32, theta: f32, shift: f32, t: f32, aa: f32) -> vec4<f32> {
    var r_1: f32;
    var theta_1: f32;
    var shift_1: f32;
    var t_1: f32;
    var aa_1: f32;
    var inner: f32 = 2.19f;
    var edge: f32;
    var l: f32;
    var shear: f32;
    var az: f32;
    var seed_1: vec2<f32>;
    var flare: f32;
    var wave: f32;
    var lane: f32;
    var shearLayer: f32;
    var whirl: f32;
    var ripples: f32;
    var fine: f32;
    var dust: f32;
    var detailWeight: f32;
    var wisps: f32;
    var ribbon: f32;
    var filament: f32;
    var ash: f32;
    var hot: f32;
    var beaming: f32;
    var deep: vec3<f32> = vec3<f32>(0.41f, 0.105f, 0.062f);
    var copper: vec3<f32> = vec3<f32>(1.27f, 0.49f, 0.27f);
    var gold: vec3<f32> = vec3<f32>(1.48f, 0.96f, 0.64f);
    var cream: vec3<f32> = vec3<f32>(1.68f, 1.49f, 1.22f);
    var rgb: vec3<f32>;
    var heat: f32;
    var glow: f32;
    var alpha: f32;

    r_1 = r;
    theta_1 = theta;
    shift_1 = shift;
    t_1 = t;
    aa_1 = aa;
    let _e48 = inner;
    let _e49 = inner;
    let _e52 = r_1;
    let _e57 = r_1;
    edge = (smoothstep(_e48, (_e49 + 0.22f), _e52) * (1f - smoothstep(13f, 23f, _e57)));
    let _e62 = edge;
    if (_e62 < 0.001f) {
        return vec4(0f);
    }
    let _e67 = r_1;
    let _e68 = inner;
    l = log((_e67 / _e68));
    let _e73 = t_1;
    let _e75 = r_1;
    shear = ((6.7f * _e73) / (pow(_e75, 1.37f) + 1.9f));
    let _e82 = theta_1;
    let _e83 = shear;
    az = (_e82 + _e83);
    let _e86 = az;
    let _e88 = az;
    seed_1 = vec2<f32>(cos(_e86), sin(_e88));
    let _e92 = seed_1;
    let _e96 = l;
    let _e100 = l;
    let _e104 = fbm2_(((_e92 * 3.1f) + vec2<f32>((5.9f * _e96), (-3.1f * _e100))));
    flare = _e104;
    let _e107 = l;
    let _e111 = theta_1;
    let _e114 = l;
    let _e121 = flare;
    wave = (((46f * _e107) + (2.4f * sin(((3f * _e111) + (6.1f * _e114))))) + (4.7f * _e121));
    let _e125 = wave;
    let _e127 = l;
    let _e130 = seed_1;
    let _e134 = noise2_((vec2<f32>(_e125, (13f * _e127)) + (_e130 * 12f)));
    lane = _e134;
    let _e136 = seed_1;
    let _e140 = l;
    let _e143 = l;
    let _e148 = lane;
    let _e152 = noise2_((((_e136 * 16f) + vec2<f32>((34f * _e140), (72f * _e143))) + vec2((4f * _e148))));
    shearLayer = _e152;
    let _e157 = az;
    let _e160 = l;
    let _e164 = flare;
    whirl = (0.5f + (0.5f * cos((((4f * _e157) + (20f * _e160)) + (3f * _e164)))));
    let _e174 = l;
    let _e177 = shearLayer;
    let _e181 = whirl;
    ripples = (0.5f + (0.5f * cos((((118f * _e174) + (5f * _e177)) + (2f * _e181)))));
    let _e188 = seed_1;
    let _e192 = l;
    let _e195 = l;
    let _e200 = shearLayer;
    let _e204 = noise2_((((_e188 * 57f) + vec2<f32>((143f * _e192), (88f * _e195))) + vec2((4f * _e200))));
    fine = _e204;
    let _e206 = seed_1;
    let _e210 = l;
    let _e213 = l;
    let _e218 = fine;
    let _e222 = noise2_((((_e206 * 112f) + vec2<f32>((240f * _e210), (190f * _e213))) + vec2((1.6f * _e218))));
    dust = _e222;
    let _e227 = aa_1;
    detailWeight = (1f - smoothstep(0.036f, 0.168f, _e227));
    let _e231 = shearLayer;
    let _e233 = shearLayer;
    let _e236 = ripples;
    let _e240 = fine;
    let _e244 = dust;
    let _e247 = detailWeight;
    wisps = mix(_e231, ((((0.54f * _e233) + (0.21f * _e236)) + (0.18f * _e240)) + (0.14f * _e244)), _e247);
    let _e251 = flare;
    let _e254 = lane;
    let _e258 = wisps;
    let _e262 = whirl;
    let _e265 = sat(((((0.2f * _e251) + (0.28f * _e254)) + (0.48f * _e258)) + (0.13f * _e262)));
    ribbon = _e265;
    let _e270 = wisps;
    let _e273 = lane;
    filament = smoothstep(0.5f, 0.79f, ((0.84f * _e270) + (0.32f * _e273)));
    let _e281 = flare;
    let _e284 = lane;
    let _e288 = wisps;
    ash = smoothstep(0.23f, 0.79f, (((0.66f * _e281) + (0.35f * _e284)) + (0.17f * _e288)));
    let _e295 = l;
    let _e300 = ribbon;
    hot = (exp((-0.78f * _e295)) * (0.71f + (0.42f * _e300)));
    let _e305 = shift_1;
    beaming = pow(clamp(_e305, 0.24f, 1.7f), 1.22f);
    let _e332 = deep;
    let _e333 = copper;
    let _e336 = ribbon;
    let _e340 = ash;
    let _e343 = sat(((0.21f + (0.43f * _e336)) + (0.39f * _e340)));
    rgb = mix(_e332, _e333, vec3(_e343));
    let _e347 = hot;
    let _e348 = beaming;
    let _e351 = filament;
    heat = ((_e347 * _e348) + (0.28f * _e351));
    let _e355 = rgb;
    let _e356 = gold;
    let _e359 = heat;
    rgb = mix(_e355, _e356, vec3(smoothstep(0.3f, 0.91f, _e359)));
    let _e363 = rgb;
    let _e364 = cream;
    let _e367 = heat;
    let _e369 = filament;
    rgb = mix(_e363, _e364, vec3(smoothstep(0.7f, 1.41f, (_e367 + (0.17f * _e369)))));
    let _e375 = hot;
    let _e378 = ribbon;
    let _e386 = beaming;
    let _e392 = ash;
    glow = ((((_e375 * (0.66f + (0.66f * _e378))) + 0.11f) * (0.31f + (0.69f * _e386))) * (0.7f + (0.3f * _e392)));
    let _e397 = glow;
    let _e399 = filament;
    let _e403 = l;
    glow = (_e397 + ((0.23f * _e399) * exp((-0.93f * _e403))));
    let _e408 = edge;
    let _e411 = ribbon;
    let _e414 = sat((0.68f + (0.52f * _e411)));
    let _e420 = r_1;
    alpha = ((_e408 * _e414) * (1f - (0.75f * smoothstep(4.2f, 22f, _e420))));
    let _e426 = rgb;
    let _e427 = glow;
    let _e428 = (_e426 * _e427);
    let _e429 = alpha;
    return vec4<f32>(_e428.x, _e428.y, _e428.z, _e429);
}

fn ergAcceleration(invR: f32, coeff: vec3<f32>) -> f32 {
    var invR_1: f32;
    var coeff_1: vec3<f32>;

    invR_1 = invR;
    coeff_1 = coeff;
    let _e40 = invR_1;
    let _e41 = coeff_1;
    let _e43 = invR_1;
    let _e44 = coeff_1;
    let _e46 = invR_1;
    let _e47 = coeff_1;
    return (_e40 * (_e41.x + (_e43 * (_e44.y + (_e46 * _e47.z)))));
}

fn ergDrag(invR_2: f32, spin: f32, lambda: f32) -> f32 {
    var invR_3: f32;
    var spin_1: f32;
    var lambda_1: f32;

    invR_3 = invR_2;
    spin_1 = spin;
    lambda_1 = lambda;
    let _e42 = spin_1;
    let _e44 = invR_3;
    let _e47 = spin_1;
    let _e48 = lambda_1;
    let _e50 = invR_3;
    let _e56 = invR_3;
    let _e59 = spin_1;
    let _e60 = invR_3;
    let _e62 = sq((_e59 * _e60));
    return (((-(_e42) * _e44) * (2f - ((_e47 * _e48) * _e50))) / max(((1f - (2f * _e56)) + _e62), 0.001f));
}

fn ergCoronalLight(eye: vec3<f32>, ray_2: vec3<f32>, t_2: f32, px: f32) -> vec3<f32> {
    var eye_1: vec3<f32>;
    var ray_3: vec3<f32>;
    var t_3: f32;
    var px_1: f32;
    var xyz: f32;
    var closest: vec3<f32>;
    var impact: f32;
    var halo: f32;
    var dust_1: f32;
    var sheath: f32;
    var fine_1: f32;
    var color: vec3<f32>;
    var jetNear: f32;
    var streak: vec3<f32>;
    var height: f32;
    var width: f32;
    var jetRadius: f32;
    var plume: f32;
    var drape: f32;

    eye_1 = eye;
    ray_3 = ray_2;
    t_3 = t_2;
    px_1 = px;
    let _e44 = eye_1;
    let _e45 = ray_3;
    xyz = -(dot(_e44, _e45));
    let _e49 = eye_1;
    let _e50 = ray_3;
    let _e51 = xyz;
    closest = (_e49 + (_e50 * _e51));
    let _e55 = closest;
    impact = length(_e55);
    let _e59 = xyz;
    let _e61 = impact;
    halo = (step(0f, _e59) * exp((-(abs((_e61 - 5.7f))) / 6.1f)));
    let _e71 = closest;
    let _e75 = t_3;
    let _e81 = fbm3_(((_e71 * 0.44f) + vec3<f32>((0.03f * _e75), 3.8f, 1.7f)));
    dust_1 = _e81;
    let _e83 = closest;
    let _e89 = impact;
    sheath = exp((-(abs(_e83.y)) / (1.1f + (0.24f * _e89))));
    let _e95 = closest;
    let _e99 = t_3;
    let _e105 = noise3_(((_e95 * 1.24f) + vec3<f32>((0.09f * _e99), 3.8f, 1.7f)));
    fine_1 = _e105;
    let _e111 = halo;
    let _e113 = sheath;
    let _e117 = dust_1;
    let _e119 = fine_1;
    color = (((vec3<f32>(0.27f, 0.112f, 0.081f) * _e111) * _e113) * (0.22f + ((0.63f * _e117) * _e119)));
    let _e124 = eye_1;
    let _e126 = ray_3;
    let _e131 = ray_3;
    let _e133 = ray_3;
    jetNear = (-(dot(_e124.xz, _e126.xz)) / max(0.002f, dot(_e131.xz, _e133.xz)));
    let _e139 = eye_1;
    let _e140 = ray_3;
    let _e141 = jetNear;
    streak = (_e139 + (_e140 * _e141));
    let _e145 = streak;
    height = abs(_e145.y);
    let _e151 = height;
    let _e155 = px_1;
    width = ((0.2f + (0.071f * _e151)) + (1.2f * _e155));
    let _e159 = streak;
    jetRadius = length(_e159.xz);
    let _e164 = jetNear;
    let _e168 = height;
    let _e171 = height;
    plume = ((step(0f, _e164) * smoothstep(4.3f, 7.6f, _e168)) * exp((-(_e171) / 10f)));
    let _e178 = streak;
    let _e187 = t_3;
    let _e192 = noise3_(((_e178 * vec3<f32>(2.9f, 0.71f, 2.9f)) + vec3<f32>(2f, (-0.39f * _e187), 0f)));
    drape = _e192;
    let _e194 = color;
    let _e199 = plume;
    let _e201 = jetRadius;
    let _e204 = width;
    let _e211 = drape;
    color = (_e194 + (((vec3<f32>(0.29f, 0.2f, 0.39f) * _e199) * exp((-(_e201) / (2.6f * _e204)))) * (0.34f + (0.66f * _e211))));
    let _e216 = color;
    let _e221 = plume;
    let _e223 = jetRadius;
    let _e224 = width;
    let _e226 = sq((_e223 / _e224));
    let _e232 = drape;
    let _e233 = sq(_e232);
    color = (_e216 + ((((vec3<f32>(0.87f, 0.43f, 0.28f) * _e221) * exp(-(_e226))) * 0.61f) * _e233));
    let _e236 = color;
    return _e236;
}

fn journey(rd: vec3<f32>, p_16: vec2<f32>, t_4: f32, u: f32, px_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_17: vec2<f32>;
    var t_5: f32;
    var u_1: f32;
    var px_3: f32;
    var spin_2: f32 = 0.91f;
    var axis: vec3<f32> = vec3<f32>(0f, 1f, 0f);
    var encounter: f32;
    var r_2: f32;
    var roll: f32;
    var lift: f32;
    var n: vec3<f32>;
    var eye_2: vec3<f32>;
    var lateral: vec2<f32>;
    var translation: vec3<f32>;
    var ray_4: vec3<f32>;
    var a2_: f32;
    var minor: f32;
    var phi: vec3<f32>;
    var north: vec3<f32>;
    var sigma: f32;
    var delta_1: f32;
    var metric: f32;
    var momentum: f32;
    var energy: f32;
    var pn: f32;
    var pe: f32;
    var tangent: vec3<f32>;
    var lambda_2: f32;
    var q_2: f32;
    var b2_: f32;
    var horizon: f32;
    var coeff_2: vec3<f32>;
    var invR_4: f32;
    var velocity: f32;
    var h: f32;
    var drag: f32 = 0f;
    var swept: f32 = 0f;
    var alpha_1: f32 = 1f;
    var light_1: vec3<f32> = vec3(0f);
    var escaped: bool = false;
    var hits: i32 = 0i;
    var steps: i32;
    var i_1: i32 = 0i;
    var a1_: f32;
    var mid: f32;
    var a2step: f32;
    var endR: f32;
    var a3_: f32;
    var next: f32;
    var local_1: f32;
    var local_2: f32;
    var part: f32;
    var dt: f32;
    var stop: f32;
    var oldDrag: f32;
    var last: vec3<f32>;
    var speed: f32;
    var arc: f32;
    var c_6: f32;
    var s_2: f32;
    var slice: f32;
    var radius: f32;
    var point: vec3<f32>;
    var angle_2: f32;
    var orbital: f32;
    var shift_2: f32;
    var disk: vec4<f32>;
    var backdrop: vec3<f32> = vec3<f32>(0.0017f, 0.0011f, 0.0032f);
    var d_1: vec3<f32>;
    var violet: f32;
    var veil: f32;
    var photon: f32;

    rd_1 = rd;
    p_17 = p_16;
    t_5 = t_4;
    u_1 = u;
    px_3 = px_2;
    let _e53 = u_1;
    let _e58 = sq(((_e53 - 0.49f) / 0.31f));
    encounter = exp(-(_e58));
    let _e64 = encounter;
    let _e68 = u_1;
    r_2 = ((17.7f - (8.5f * _e64)) + (0.9f * _e68));
    let _e74 = u_1;
    roll = (0.41f - (0.39f * _e74));
    let _e80 = u_1;
    lift = (0.19f + (0.24f * sin((PI * (_e80 + 0.08f)))));
    let _e90 = u_1;
    n = normalize(vec3<f32>((0.29f * sin((2.6f * (_e90 - 0.44f)))), 0.029f, -1f));
    let _e102 = n;
    let _e104 = lift;
    let _e105 = rot(_e104);
    let _e106 = n;
    let _e108 = (_e105 * _e106.yz);
    n.y = _e108.x;
    n.z = _e108.y;
    let _e113 = n;
    let _e114 = r_2;
    eye_2 = (_e113 * _e114);
    let _e117 = helm;
    let _e120 = helm;
    lateral = (_e117.xy * (5.4f * _e120.w));
    let _e125 = lateral;
    let _e126 = lateral;
    if (dot(_e125, _e126) > 0f) {
        {
            let _e130 = roll;
            let _e132 = rot(-(_e130));
            let _e133 = lateral;
            let _e134 = (_e132 * _e133);
            translation = vec3<f32>(_e134.x, _e134.y, 0f);
            let _e140 = translation;
            let _e142 = lift;
            let _e143 = rot(_e142);
            let _e144 = translation;
            let _e146 = (_e143 * _e144.yz);
            translation.y = _e146.x;
            translation.z = _e146.y;
            let _e151 = eye_2;
            let _e152 = translation;
            eye_2 = (_e151 + _e152);
            let _e154 = eye_2;
            r_2 = length(_e154);
            let _e156 = eye_2;
            let _e157 = r_2;
            n = (_e156 / vec3(_e157));
        }
    }
    let _e160 = rd_1;
    ray_4 = _e160;
    let _e162 = ray_4;
    let _e164 = roll;
    let _e166 = rot(-(_e164));
    let _e167 = ray_4;
    let _e169 = (_e166 * _e167.xy);
    ray_4.x = _e169.x;
    ray_4.y = _e169.y;
    let _e174 = ray_4;
    let _e176 = lift;
    let _e177 = rot(_e176);
    let _e178 = ray_4;
    let _e180 = (_e177 * _e178.yz);
    ray_4.y = _e180.x;
    ray_4.z = _e180.y;
    let _e185 = spin_2;
    let _e186 = spin_2;
    a2_ = (_e185 * _e186);
    let _e190 = n;
    minor = max(0.0001f, length(_e190.xz));
    let _e195 = axis;
    let _e196 = n;
    let _e198 = minor;
    phi = (cross(_e195, _e196) / vec3(_e198));
    let _e202 = n;
    let _e203 = phi;
    north = cross(_e202, _e203);
    let _e206 = r_2;
    let _e207 = r_2;
    let _e209 = a2_;
    let _e210 = n;
    let _e213 = n;
    sigma = ((_e206 * _e207) + ((_e209 * _e210.y) * _e213.y));
    let _e218 = r_2;
    let _e219 = r_2;
    let _e222 = r_2;
    let _e225 = a2_;
    delta_1 = (((_e218 * _e219) - (2f * _e222)) + _e225);
    let _e228 = r_2;
    let _e229 = r_2;
    let _e231 = a2_;
    let _e233 = sq(((_e228 * _e229) + _e231));
    let _e234 = a2_;
    let _e235 = delta_1;
    let _e237 = minor;
    let _e239 = minor;
    metric = (_e233 - (((_e234 * _e235) * _e237) * _e239));
    let _e243 = ray_4;
    let _e244 = phi;
    let _e246 = metric;
    let _e247 = sigma;
    momentum = (dot(_e243, _e244) * sqrt((_e246 / _e247)));
    let _e252 = sigma;
    let _e253 = delta_1;
    let _e255 = metric;
    let _e259 = spin_2;
    let _e261 = r_2;
    let _e263 = minor;
    let _e265 = momentum;
    let _e267 = metric;
    energy = (sqrt(((_e252 * _e253) / _e255)) - (((((2f * _e259) * _e261) * _e263) * _e265) / _e267));
    let _e271 = ray_4;
    let _e272 = north;
    let _e274 = sigma;
    let _e277 = energy;
    pn = ((dot(_e271, _e272) * sqrt(_e274)) / _e277);
    let _e280 = momentum;
    let _e281 = energy;
    pe = (_e280 / _e281);
    let _e284 = pn;
    let _e285 = north;
    let _e287 = pe;
    let _e288 = phi;
    tangent = ((_e284 * _e285) + (_e287 * _e288));
    let _e292 = minor;
    let _e294 = pe;
    lambda_2 = (-(_e292) * _e294);
    let _e297 = pn;
    let _e298 = pn;
    let _e300 = n;
    let _e302 = n;
    let _e305 = pe;
    let _e306 = pe;
    let _e308 = a2_;
    q_2 = ((_e297 * _e298) + ((_e300.y * _e302.y) * ((_e305 * _e306) - _e308)));
    let _e313 = lambda_2;
    let _e314 = lambda_2;
    let _e316 = q_2;
    let _e318 = a2_;
    b2_ = (((_e313 * _e314) + _e316) - _e318);
    let _e324 = a2_;
    horizon = (1f / (1f + sqrt((1f - _e324))));
    let _e330 = b2_;
    let _e333 = lambda_2;
    let _e334 = spin_2;
    let _e336 = sq((_e333 - _e334));
    let _e337 = q_2;
    let _e342 = a2_;
    let _e344 = q_2;
    coeff_2 = vec3<f32>(-(_e330), (3f * (_e336 + _e337)), ((-2f * _e342) * _e344));
    let _e349 = r_2;
    invR_4 = (1f / _e349);
    let _e352 = sigma;
    let _e353 = delta_1;
    let _e357 = ray_4;
    let _e358 = n;
    let _e361 = r_2;
    let _e362 = r_2;
    let _e364 = energy;
    velocity = ((-(sqrt((_e352 * _e353))) * dot(_e357, _e358)) / ((_e361 * _e362) * _e364));
    let _e370 = detail;
    let _e373 = sat((_e370 * 0.82f));
    let _e377 = b2_;
    let _e380 = a2_;
    h = (mix(0.154f, 0.105f, _e373) / max(1.7f, sqrt((max(0f, _e377) + (2f * _e380)))));
    let _e402 = detail;
    let _e409 = detail;
    steps = i32(((82f + (29f * min(_e402, 1f))) + (15f * max(0f, (_e409 - 1f)))));
    loop {
        let _e419 = i_1;
        if !((_e419 < 126i)) {
            break;
        }
        {
            let _e426 = i_1;
            let _e427 = steps;
            if (_e426 >= _e427) {
                break;
            }
            let _e429 = invR_4;
            let _e430 = coeff_2;
            let _e431 = ergAcceleration(_e429, _e430);
            a1_ = _e431;
            let _e433 = invR_4;
            let _e435 = h;
            let _e437 = velocity;
            let _e441 = h;
            let _e443 = h;
            let _e445 = a1_;
            mid = ((_e433 + ((0.5f * _e435) * _e437)) + (((0.125f * _e441) * _e443) * _e445));
            let _e449 = mid;
            let _e450 = coeff_2;
            let _e451 = ergAcceleration(_e449, _e450);
            a2step = _e451;
            let _e453 = invR_4;
            let _e454 = h;
            let _e455 = velocity;
            let _e459 = h;
            let _e461 = h;
            let _e463 = a2step;
            endR = ((_e453 + (_e454 * _e455)) + (((0.5f * _e459) * _e461) * _e463));
            let _e467 = endR;
            let _e468 = coeff_2;
            let _e469 = ergAcceleration(_e467, _e468);
            a3_ = _e469;
            let _e471 = invR_4;
            let _e472 = h;
            let _e473 = velocity;
            let _e476 = h;
            let _e477 = h;
            let _e479 = a1_;
            let _e481 = a2step;
            next = ((_e471 + (_e472 * _e473)) + (((_e476 * _e477) * (_e479 + (2f * _e481))) / 6f));
            let _e489 = velocity;
            let _e490 = h;
            let _e491 = a1_;
            let _e493 = a2step;
            let _e496 = a3_;
            velocity = (_e489 + ((_e490 * ((_e491 + (4f * _e493)) + _e496)) / 6f));
            let _e502 = next;
            let _e503 = horizon;
            if (_e502 >= _e503) {
                let _e505 = horizon;
                let _e506 = invR_4;
                let _e509 = next;
                let _e510 = invR_4;
                local_2 = ((_e505 - _e506) / max(0.00001f, (_e509 - _e510)));
            } else {
                let _e514 = next;
                if (_e514 <= 0f) {
                    let _e517 = invR_4;
                    let _e519 = invR_4;
                    let _e520 = next;
                    local_1 = (_e517 / max(0.00001f, (_e519 - _e520)));
                } else {
                    local_1 = 1f;
                }
                let _e526 = local_1;
                local_2 = _e526;
            }
            let _e528 = local_2;
            part = _e528;
            let _e530 = h;
            let _e531 = part;
            dt = (_e530 * _e531);
            let _e534 = next;
            let _e536 = horizon;
            stop = clamp(_e534, 0f, (_e536 * 0.999f));
            let _e541 = drag;
            oldDrag = _e541;
            let _e543 = drag;
            let _e544 = dt;
            let _e545 = invR_4;
            let _e546 = spin_2;
            let _e547 = lambda_2;
            let _e548 = ergDrag(_e545, _e546, _e547);
            let _e551 = invR_4;
            let _e552 = stop;
            let _e555 = spin_2;
            let _e556 = lambda_2;
            let _e557 = ergDrag((0.5f * (_e551 + _e552)), _e555, _e556);
            let _e560 = stop;
            let _e561 = spin_2;
            let _e562 = lambda_2;
            let _e563 = ergDrag(_e560, _e561, _e562);
            drag = (_e543 + ((_e544 * ((_e548 + (4f * _e557)) + _e563)) / 6f));
            let _e569 = n;
            last = _e569;
            let _e571 = tangent;
            let _e573 = dt;
            let _e575 = a2_;
            let _e577 = n;
            let _e580 = axis;
            let _e581 = n;
            let _e582 = n;
            tangent = (_e571 + ((((0.5f * _e573) * _e575) * _e577.y) * (_e580 - (_e581 * _e582.y))));
            let _e588 = tangent;
            speed = length(_e588);
            let _e591 = speed;
            let _e592 = dt;
            arc = (_e591 * _e592);
            let _e595 = arc;
            c_6 = cos(_e595);
            let _e598 = arc;
            s_2 = sin(_e598);
            let _e601 = n;
            let _e602 = c_6;
            let _e604 = tangent;
            let _e605 = s_2;
            let _e606 = speed;
            n = normalize(((_e601 * _e602) + (_e604 * (_e605 / max(_e606, 0.000001f)))));
            let _e613 = tangent;
            let _e614 = c_6;
            let _e616 = last;
            let _e617 = speed;
            let _e618 = s_2;
            tangent = ((_e613 * _e614) - (_e616 * (_e617 * _e618)));
            let _e622 = tangent;
            let _e624 = dt;
            let _e626 = a2_;
            let _e628 = n;
            let _e631 = axis;
            let _e632 = n;
            let _e633 = n;
            tangent = (_e622 + ((((0.5f * _e624) * _e626) * _e628.y) * (_e631 - (_e632 * _e633.y))));
            let _e639 = swept;
            let _e640 = arc;
            swept = (_e639 + _e640);
            let _e642 = last;
            let _e644 = n;
            let _e649 = hits;
            if (((_e642.y * _e644.y) < 0f) && (_e649 < 4i)) {
                {
                    let _e653 = last;
                    let _e655 = last;
                    let _e657 = n;
                    slice = (_e653.y / (_e655.y - _e657.y));
                    let _e664 = invR_4;
                    let _e665 = stop;
                    let _e666 = slice;
                    radius = (1f / max(0.000001f, mix(_e664, _e665, _e666)));
                    let _e671 = radius;
                    let _e674 = radius;
                    if ((_e671 > 2.19f) && (_e674 < 23f)) {
                        {
                            let _e678 = last;
                            let _e679 = n;
                            let _e680 = slice;
                            point = mix(_e678, _e679, vec3(_e680));
                            let _e684 = point;
                            let _e688 = point;
                            let _e691 = oldDrag;
                            let _e692 = drag;
                            let _e693 = slice;
                            angle_2 = (atan2((_e684.z + 0.000001f), _e688.x) - mix(_e691, _e692, _e693));
                            let _e697 = radius;
                            let _e698 = radius;
                            let _e700 = radius;
                            orbital = inverseSqrt(((_e697 * _e698) * _e700));
                            let _e707 = radius;
                            let _e711 = spin_2;
                            let _e713 = orbital;
                            let _e718 = energy;
                            let _e721 = spin_2;
                            let _e722 = lambda_2;
                            let _e724 = orbital;
                            shift_2 = (sqrt(max(0f, ((1f - (3f / _e707)) + ((2f * _e711) * _e713)))) / (_e718 * max(0.0001f, (1f + ((_e721 - _e722) * _e724)))));
                            let _e731 = radius;
                            let _e732 = angle_2;
                            let _e733 = shift_2;
                            let _e734 = t_5;
                            let _e735 = px_3;
                            let _e736 = radius;
                            let _e738 = ergDisk(_e731, _e732, _e733, _e734, (_e735 * _e736));
                            disk = _e738;
                            let _e740 = light_1;
                            let _e741 = alpha_1;
                            let _e742 = disk;
                            let _e745 = disk;
                            light_1 = (_e740 + ((_e741 * _e742.xyz) * _e745.w));
                            let _e749 = alpha_1;
                            let _e751 = disk;
                            alpha_1 = (_e749 * (1f - _e751.w));
                            let _e755 = hits;
                            hits = (_e755 + 1i);
                        }
                    }
                }
            }
            let _e758 = next;
            invR_4 = _e758;
            let _e759 = invR_4;
            let _e760 = horizon;
            let _e762 = alpha_1;
            if ((_e759 >= _e760) || (_e762 < 0.012f)) {
                break;
            }
            let _e766 = invR_4;
            if (_e766 <= 0f) {
                {
                    escaped = true;
                    break;
                }
            }
        }
        continuing {
            let _e423 = i_1;
            i_1 = (_e423 + 1i);
        }
    }
    let _e775 = escaped;
    if _e775 {
        {
            let _e776 = n;
            let _e777 = drag;
            let _e778 = ergSpin(_e776, _e777);
            d_1 = normalize(_e778);
            let _e781 = d_1;
            let _e789 = noise3_(((_e781 * 4f) + vec3<f32>(3f, 1f, 0f)));
            violet = _e789;
            let _e793 = d_1;
            let _e796 = d_1;
            let _e802 = sq(((_e793.y + (0.47f * _e796.x)) + 0.26f));
            veil = exp((-8f * _e802));
            let _e807 = d_1;
            let _e808 = cosmos(_e807);
            let _e814 = veil;
            let _e816 = violet;
            let _e817 = sq(_e816);
            backdrop = ((0.69f * _e808) + ((vec3<f32>(0.13f, 0.045f, 0.116f) * _e814) * _e817));
        }
    }
    let _e822 = swept;
    photon = smoothstep(4.67f, 8.8f, _e822);
    let _e825 = light_1;
    let _e830 = photon;
    let _e834 = alpha_1;
    light_1 = (_e825 + ((vec3<f32>(0.86f, 0.32f, 0.15f) * _e830) * (0.19f + (0.38f * _e834))));
    let _e839 = light_1;
    let _e844 = swept;
    let _e855 = alpha_1;
    light_1 = (_e839 + ((vec3<f32>(1.3f, 0.89f, 0.58f) * exp((-(abs((_e844 - 6.5f))) / 0.52f))) * (0.16f + (0.16f * _e855))));
    let _e860 = light_1;
    let _e861 = alpha_1;
    let _e862 = backdrop;
    let _e865 = eye_2;
    let _e866 = ray_4;
    let _e867 = t_5;
    let _e868 = px_3;
    let _e869 = ergCoronalLight(_e865, _e866, _e867, _e868);
    return ((_e860 + (_e861 * _e862)) + _e869);
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_18: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_4: f32;
    var visiting: bool;
    var local_3: f32;
    var u_2: f32;
    var light_2: vec3<f32>;
    var veil_1: f32;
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
    p_18 = (_e54 / vec2(_e55.z));
    let _e60 = p_18;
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
        local_3 = _e129;
    } else {
        let _e132 = phase;
        local_3 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_3;
    u_2 = _e135;
    let _e137 = rd_2;
    let _e138 = p_18;
    let _e139 = u_2;
    let _e142 = u_2;
    let _e143 = px_4;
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