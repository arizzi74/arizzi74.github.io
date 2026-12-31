var e={label:`spacetime-branches`,vertex:`struct PeriluneUniforms {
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

fn branchesLight(rd: vec3<f32>, first: vec3<f32>, last: vec3<f32>, arch: vec3<f32>, size_2: f32, seed_1: f32, energy: f32, t: f32, px: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var first_1: vec3<f32>;
    var last_1: vec3<f32>;
    var arch_1: vec3<f32>;
    var size_3: f32;
    var seed_2: f32;
    var energy_1: f32;
    var t_1: f32;
    var px_1: f32;
    var line: vec3<f32>;
    var lateral: vec3<f32>;
    var projectedFirst: vec3<f32>;
    var s_1: f32;
    var coarse: f32;
    var projectedArch: vec3<f32>;
    var iteration: i32 = 0i;
    var curve: vec3<f32>;
    var tangent: vec3<f32>;
    var stepSize: f32;
    var closest: vec3<f32>;
    var rayDepth: f32;
    var gap: vec3<f32>;
    var delta_1: f32;
    var aa: f32;
    var endFade: f32;
    var cloudRadius: f32;
    var cloud: f32;
    var valley: f32;
    var foam: f32;
    var knot: f32;
    var phase: f32;
    var plume: f32;
    var frame: vec3<f32>;
    var strandAxis: vec3<f32>;
    var strandLean: vec3<f32>;
    var bend: vec3<f32>;
    var curl: vec3<f32>;
    var thread: f32;
    var pearl: f32;
    var twin: f32;
    var tracer: f32;
    var ribbon: f32;
    var dustLane: f32;
    var resolved: f32;
    var sparkGrid: vec2<f32>;
    var tile_1: vec2<f32>;
    var chance: f32;
    var offset: vec2<f32>;
    var sparks: f32;
    var gas: vec3<f32>;
    var silk: vec3<f32>;
    var glint: vec3<f32>;
    var light_1: vec3<f32>;

    rd_1 = rd;
    first_1 = first;
    last_1 = last;
    arch_1 = arch;
    size_3 = size_2;
    seed_2 = seed_1;
    energy_1 = energy;
    t_1 = t;
    px_1 = px;
    let _e54 = last_1;
    let _e55 = first_1;
    line = (_e54 - _e55);
    let _e58 = line;
    let _e59 = rd_1;
    let _e60 = rd_1;
    let _e61 = line;
    lateral = (_e58 - (_e59 * dot(_e60, _e61)));
    let _e66 = first_1;
    let _e67 = rd_1;
    let _e68 = rd_1;
    let _e69 = first_1;
    projectedFirst = (_e66 - (_e67 * dot(_e68, _e69)));
    let _e74 = projectedFirst;
    let _e75 = lateral;
    let _e79 = lateral;
    let _e80 = lateral;
    let _e84 = sat((-(dot(_e74, _e75)) / max(0.001f, dot(_e79, _e80))));
    s_1 = _e84;
    let _e86 = projectedFirst;
    let _e87 = s_1;
    let _e88 = lateral;
    coarse = length((_e86 + (_e87 * _e88)));
    let _e93 = coarse;
    let _e94 = size_3;
    let _e98 = arch_1;
    if (_e93 > ((_e94 * 4.2f) + (0.26f * length(_e98)))) {
        return vec3(0f);
    }
    let _e105 = arch_1;
    let _e106 = rd_1;
    let _e107 = rd_1;
    let _e108 = arch_1;
    projectedArch = (_e105 - (_e106 * dot(_e107, _e108)));
    loop {
        let _e115 = iteration;
        if !((_e115 < 2i)) {
            break;
        }
        {
            let _e122 = projectedFirst;
            let _e123 = s_1;
            let _e124 = lateral;
            let _e126 = s_1;
            let _e128 = projectedArch;
            curve = (_e122 + (_e123 * (_e124 + ((1f - _e126) * _e128))));
            let _e134 = lateral;
            let _e137 = s_1;
            let _e140 = projectedArch;
            tangent = (_e134 + ((1f - (2f * _e137)) * _e140));
            let _e144 = curve;
            let _e145 = tangent;
            let _e148 = tangent;
            let _e149 = tangent;
            let _e152 = curve;
            let _e153 = projectedArch;
            stepSize = (dot(_e144, _e145) / max(0.004f, (dot(_e148, _e149) - (2f * dot(_e152, _e153)))));
            let _e160 = s_1;
            let _e161 = stepSize;
            let _e167 = sat((_e160 - clamp(_e161, -0.36f, 0.36f)));
            s_1 = _e167;
        }
        continuing {
            let _e119 = iteration;
            iteration = (_e119 + 1i);
        }
    }
    let _e168 = first_1;
    let _e169 = s_1;
    let _e170 = line;
    let _e172 = s_1;
    let _e174 = arch_1;
    closest = (_e168 + (_e169 * (_e170 + ((1f - _e172) * _e174))));
    let _e180 = rd_1;
    let _e181 = closest;
    rayDepth = dot(_e180, _e181);
    let _e184 = rayDepth;
    if (_e184 <= 0.045f) {
        return vec3(0f);
    }
    let _e189 = rd_1;
    let _e190 = rayDepth;
    let _e192 = closest;
    gap = ((_e189 * _e190) - _e192);
    let _e195 = gap;
    delta_1 = length(_e195);
    let _e199 = px_1;
    let _e202 = rayDepth;
    aa = max(0.002f, ((_e199 * 0.48f) * _e202));
    let _e208 = s_1;
    endFade = mix(0.73f, 1f, sin((PI * _e208)));
    let _e213 = size_3;
    let _e216 = s_1;
    let _e224 = s_1;
    let _e227 = seed_2;
    cloudRadius = (_e213 * ((0.74f + (0.46f * sin(((PI * _e216) + 0.3f)))) + (0.13f * sin(((_e224 * 21f) + _e227)))));
    let _e236 = delta_1;
    let _e237 = cloudRadius;
    let _e239 = sq((_e236 / _e237));
    cloud = exp((-1.6f * _e239));
    let _e243 = closest;
    let _e246 = gap;
    let _e251 = seed_2;
    let _e254 = t_1;
    let _e259 = noise3_((((_e243 * 0.53f) + (_e246 * 3.2f)) + vec3<f32>((13.2f * _e251), 7f, (_e254 * 0.16f))));
    valley = _e259;
    let _e261 = closest;
    let _e264 = gap;
    let _e269 = t_1;
    let _e273 = seed_2;
    let _e278 = noise3_((((_e261 * 1.23f) + (_e264 * 8.7f)) + vec3<f32>(3f, (-(_e269) * 0.12f), (_e273 * 31f))));
    foam = _e278;
    let _e282 = s_1;
    let _e285 = seed_2;
    let _e290 = s_1;
    knot = pow((0.5f + (0.5f * cos((((_e282 * 28f) + (_e285 * 3f)) + (1.85f * cos((_e290 * 59f))))))), 4f);
    let _e302 = s_1;
    let _e305 = seed_2;
    let _e310 = t_1;
    phase = (((_e302 * 16f) + (_e305 * 3f)) + (0.41f * _e310));
    let _e314 = s_1;
    let _e318 = t_1;
    let _e321 = seed_2;
    let _e327 = s_1;
    let _e330 = seed_2;
    plume = (sin((((_e314 * 28f) - (1.25f * _e318)) + (_e321 * 5f))) + (0.64f * sin(((_e327 * 61f) + (_e330 * 3f)))));
    let _e338 = line;
    frame = cross(_e338, vec3<f32>(0f, 1f, 0f));
    let _e345 = frame;
    let _e347 = frame;
    strandAxis = (_e345 / vec3(max(0.01f, length(_e347))));
    let _e353 = strandAxis;
    let _e354 = line;
    let _e356 = line;
    strandLean = cross(_e353, (_e354 / vec3(max(0.01f, length(_e356)))));
    let _e363 = size_3;
    let _e366 = phase;
    let _e368 = strandAxis;
    let _e370 = phase;
    let _e372 = strandLean;
    bend = ((_e363 * 0.24f) * ((cos(_e366) * _e368) + (sin(_e370) * _e372)));
    let _e377 = size_3;
    let _e380 = phase;
    let _e386 = strandAxis;
    let _e388 = phase;
    let _e394 = strandLean;
    curl = ((_e377 * 0.4f) * ((cos(((_e380 * 0.8f) + 1.1f)) * _e386) + (sin(((_e388 * 0.8f) + 1.1f)) * _e394)));
    let _e399 = bend;
    let _e400 = rd_1;
    let _e401 = bend;
    let _e402 = rd_1;
    bend = (_e399 - (_e400 * dot(_e401, _e402)));
    let _e406 = curl;
    let _e407 = rd_1;
    let _e408 = curl;
    let _e409 = rd_1;
    curl = (_e406 - (_e407 * dot(_e408, _e409)));
    let _e413 = size_3;
    let _e416 = aa;
    thread = max((_e413 * 0.095f), _e416);
    let _e421 = gap;
    let _e423 = bend;
    let _e427 = thread;
    let _e429 = sq((length((_e421 + (0.48f * _e423))) / _e427));
    pearl = exp((-1.1f * _e429));
    let _e435 = gap;
    let _e436 = bend;
    let _e439 = aa;
    let _e440 = size_3;
    let _e445 = sq((length((_e435 - _e436)) / max(_e439, (_e440 * 0.06f))));
    twin = exp((-0.88f * _e445));
    let _e451 = gap;
    let _e453 = bend;
    let _e457 = aa;
    let _e458 = size_3;
    let _e463 = sq((length((_e451 + (1.58f * _e453))) / max(_e457, (_e458 * 0.035f))));
    tracer = exp((-0.91f * _e463));
    let _e469 = gap;
    let _e470 = curl;
    let _e473 = aa;
    let _e474 = size_3;
    let _e479 = sq((length((_e469 - _e470)) / max(_e473, (_e474 * 0.108f))));
    ribbon = exp((-1.35f * _e479));
    let _e485 = gap;
    let _e487 = curl;
    let _e491 = size_3;
    let _e495 = sq((length((_e485 + (0.71f * _e487))) / (_e491 * 0.28f)));
    dustLane = exp((-1.1f * _e495));
    let _e499 = size_3;
    let _e502 = aa;
    let _e504 = sat(((_e499 * 0.19f) / _e502));
    resolved = _e504;
    let _e506 = s_1;
    let _e509 = seed_2;
    let _e513 = t_1;
    let _e517 = gap;
    let _e518 = strandAxis;
    let _e522 = size_3;
    sparkGrid = vec2<f32>(((_e506 * (118f + (21f * _e509))) - (_e513 * 2.45f)), ((dot(_e517, _e518) * 73f) / _e522));
    let _e526 = sparkGrid;
    tile_1 = floor(_e526);
    let _e529 = tile_1;
    let _e530 = seed_2;
    let _e535 = hash21_((_e529 + vec2((_e530 * 74.2f))));
    chance = _e535;
    let _e537 = chance;
    let _e538 = tile_1;
    let _e542 = seed_2;
    let _e545 = hash21_(((_e538 + vec2(2.8f)) + vec2(_e542)));
    offset = vec2<f32>(_e537, _e545);
    let _e550 = sparkGrid;
    let _e556 = offset;
    let _e562 = sq((length(((fract(_e550) - vec2(0.23f)) - (0.54f * _e556))) / 0.53f));
    sparks = exp((-4.3f * _e562));
    let _e566 = sparks;
    let _e569 = chance;
    let _e571 = cloud;
    let _e575 = foam;
    sparks = (_e566 * ((smoothstep(0.74f, 0.99f, _e569) * _e571) * (0.2f + (0.8f * _e575))));
    let _e588 = seed_2;
    gas = mix(vec3<f32>(0.52f, 0.17f, 0.055f), vec3<f32>(0.69f, 0.13f, 0.17f), vec3(_e588));
    let _e600 = seed_2;
    silk = mix(vec3<f32>(1f, 0.78f, 0.32f), vec3<f32>(1f, 0.38f, 0.21f), vec3(_e600));
    let _e612 = seed_2;
    glint = mix(vec3<f32>(1f, 0.98f, 0.78f), vec3<f32>(1f, 0.87f, 0.62f), vec3(_e612));
    let _e616 = gas;
    let _e617 = cloud;
    let _e621 = plume;
    let _e625 = valley;
    light_1 = ((_e616 * _e617) * ((0.29f + (0.09f * _e621)) + (0.46f * _e625)));
    let _e630 = light_1;
    let _e631 = silk;
    let _e632 = dustLane;
    let _e636 = foam;
    let _e637 = sq(_e636);
    let _e641 = knot;
    light_1 = (_e630 + ((_e631 * _e632) * ((0.12f + (0.27f * _e637)) + (0.11f * _e641))));
    let _e646 = light_1;
    let _e647 = silk;
    let _e649 = twin;
    let _e652 = pearl;
    let _e656 = tracer;
    let _e661 = valley;
    let _e664 = ribbon;
    let _e668 = resolved;
    light_1 = (_e646 + ((_e647 * ((((0.38f * _e649) + (0.37f * _e652)) + (0.21f * _e656)) + ((0.12f + (0.2f * _e661)) * _e664))) * _e668));
    let _e671 = light_1;
    let _e672 = glint;
    let _e674 = knot;
    let _e677 = foam;
    let _e681 = pearl;
    let _e682 = twin;
    let _e687 = resolved;
    light_1 = (_e671 + (((_e672 * ((0.32f * _e674) + (0.27f * _e677))) * max(_e681, (_e682 * 0.74f))) * _e687));
    let _e690 = light_1;
    let _e691 = glint;
    let _e694 = knot;
    let _e698 = sparks;
    light_1 = (_e690 + ((_e691 * (0.43f + (0.41f * _e694))) * _e698));
    let _e701 = light_1;
    let _e702 = energy_1;
    let _e704 = endFade;
    let _e708 = rayDepth;
    return (((_e701 * _e702) * _e704) * smoothstep(0.04f, 0.58f, _e708));
}

fn journey(rd_2: vec3<f32>, p_14: vec2<f32>, t_2: f32, u: f32, px_2: f32) -> vec3<f32> {
    var rd_3: vec3<f32>;
    var p_15: vec2<f32>;
    var t_3: f32;
    var u_1: f32;
    var px_3: f32;
    var follow: f32;
    var eye: vec3<f32>;
    var cameraTilt: f32;
    var root: vec3<f32> = vec3<f32>(-2.7f, -3.1f, -6.5f);
    var fork: vec3<f32> = vec3<f32>(0.27f, 0.45f, 10.1f);
    var col: vec3<f32>;
    var endpoints: array<vec3<f32>, 64>;
    var local_1: i32;
    var count: i32;
    var node: i32 = 1i;
    var parentNode: i32;
    var start: vec3<f32>;
    var family: f32;
    var generation: f32;
    var side: f32;
    var branchSeed: f32;
    var angle: f32;
    var spread: vec2<f32>;
    var width: f32;
    var reach: f32;
    var drift: vec2<f32>;
    var end: vec3<f32>;
    var bend_1: vec3<f32>;
    var colorSeed: f32;
    var strand: f32;
    var energy_2: f32;

    rd_3 = rd_2;
    p_15 = p_14;
    t_3 = t_2;
    u_1 = u;
    px_3 = px_2;
    let _e48 = u_1;
    follow = smoothstep(0.57f, 0.97f, _e48);
    let _e52 = t_3;
    let _e60 = follow;
    let _e66 = t_3;
    let _e73 = follow;
    let _e78 = t_3;
    eye = vec3<f32>((((0.24f * sin((_e52 * 0.19f))) - 0.03f) + (2.7f * _e60)), ((-0.54f + (0.17f * cos((_e66 * 0.23f)))) + (0.62f * _e73)), (-8.7f + (_e78 * 1.51f)));
    let _e84 = helm;
    if (_e84.w > 0.5f) {
        let _e88 = eye;
        let _e90 = eye;
        let _e92 = helm;
        let _e100 = follow;
        let _e104 = (_e90.xy + ((_e92.xy * vec2<f32>(5.4f, 3.8f)) * (0.82f + (0.42f * _e100))));
        eye.x = _e104.x;
        eye.y = _e104.y;
    }
    let _e111 = u_1;
    cameraTilt = (0.1f * sin(((3.2f * _e111) + 0.04f)));
    let _e118 = rd_3;
    let _e120 = cameraTilt;
    let _e121 = rot(_e120);
    let _e122 = rd_3;
    let _e124 = (_e121 * _e122.xy);
    rd_3.x = _e124.x;
    rd_3.y = _e124.y;
    let _e129 = rd_3;
    let _e133 = follow;
    let _e135 = rot((-0.22f * _e133));
    let _e136 = rd_3;
    let _e138 = (_e135 * _e136.xz);
    rd_3.x = _e138.x;
    rd_3.z = _e138.y;
    let _e157 = rd_3;
    let _e158 = cosmos(_e157);
    col = (0.72f * _e158);
    let _e161 = col;
    let _e162 = rd_3;
    let _e163 = root;
    let _e164 = eye;
    let _e166 = fork;
    let _e167 = eye;
    let _e179 = t_3;
    let _e180 = px_3;
    let _e181 = branchesLight(_e162, (_e163 - _e164), (_e166 - _e167), vec3<f32>(-7.5f, -2.8f, -0.82f), 1.45f, 0.27f, 1.32f, _e179, _e180);
    col = (_e161 + _e181);
    let _e186 = fork;
    endpoints[0i] = _e186;
    let _e187 = detail;
    if (_e187 < 0.5f) {
        local_1 = 30i;
    } else {
        local_1 = 62i;
    }
    let _e193 = local_1;
    count = _e193;
    loop {
        let _e197 = node;
        if !((_e197 <= 62i)) {
            break;
        }
        {
            let _e204 = node;
            let _e205 = count;
            if (_e204 > _e205) {
                break;
            }
            let _e207 = node;
            parentNode = ((_e207 - 1i) / 2i);
            let _e213 = parentNode;
            let _e215 = endpoints[_e213];
            start = _e215;
            let _e217 = node;
            family = f32(_e217);
            let _e220 = family;
            generation = floor(log2((_e220 + 1f)));
            let _e226 = family;
            side = (((_e226 - (floor((_e226 / 2f)) * 2f)) * 2f) - 1f);
            let _e237 = family;
            let _e242 = generation;
            let _e248 = hash21_(vec2<f32>(((_e237 * 1.85f) + 2f), ((_e242 * 11.3f) + 0.83f)));
            branchSeed = _e248;
            let _e252 = parentNode;
            let _e260 = generation;
            angle = ((0.58f + (1.1f * sin((f32(_e252) * 2.79f)))) + (0.38f * cos((_e260 * 2.55f))));
            let _e267 = angle;
            let _e268 = rot(_e267);
            let _e269 = side;
            spread = (_e268 * vec2<f32>(_e269, 0f));
            let _e276 = generation;
            width = (10.7f * pow(0.71f, (_e276 - 1f)));
            let _e284 = branchSeed;
            let _e287 = generation;
            reach = ((7.5f + (3.9f * _e284)) + (_e287 * 0.94f));
            let _e293 = start;
            let _e297 = start;
            drift = (((0.85f * _e293.xy) / vec2(max(12f, _e297.z))) + vec2<f32>(0.08f, 0.22f));
            let _e307 = start;
            let _e308 = width;
            let _e309 = spread;
            let _e310 = drift;
            let _e312 = (_e308 * (_e309 + _e310));
            let _e313 = reach;
            end = (_e307 + vec3<f32>(_e312.x, _e312.y, _e313));
            let _e319 = node;
            let _e321 = end;
            endpoints[_e319] = _e321;
            let _e322 = width;
            let _e325 = spread;
            let _e328 = family;
            let _e332 = branchSeed;
            let _e336 = (_e322 * ((-0.84f * _e325) + vec2<f32>((0.12f * sin(_e328)), (0.48f - _e332))));
            let _e339 = branchSeed;
            bend_1 = vec3<f32>(_e336.x, _e336.y, (1.5f + (1.3f * _e339)));
            let _e347 = side;
            let _e350 = generation;
            let _e356 = branchSeed;
            let _e361 = sat(((0.47f + (_e347 * (0.29f - (0.027f * _e350)))) + (0.25f * (_e356 - 0.5f))));
            colorSeed = _e361;
            let _e365 = generation;
            strand = (1.29f * pow(0.68f, (_e365 - 1f)));
            let _e373 = generation;
            energy_2 = (1.07f * pow(0.75f, (_e373 - 1f)));
            let _e379 = col;
            let _e380 = rd_3;
            let _e381 = start;
            let _e382 = eye;
            let _e384 = end;
            let _e385 = eye;
            let _e387 = bend_1;
            let _e388 = strand;
            let _e389 = colorSeed;
            let _e390 = energy_2;
            let _e391 = t_3;
            let _e392 = px_3;
            let _e393 = branchesLight(_e380, (_e381 - _e382), (_e384 - _e385), _e387, _e388, _e389, _e390, _e391, _e392);
            col = (_e379 + _e393);
        }
        continuing {
            let _e201 = node;
            node = (_e201 + 1i);
        }
    }
    let _e395 = col;
    return _e395;
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_4: vec3<f32>;
    var px_4: f32;
    var visiting: bool;
    var local_2: f32;
    var u_2: f32;
    var light_2: vec3<f32>;
    var veil: f32;
    var arrived: bool;
    var local_3: f32;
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
    rd_4 = normalize(vec3<f32>(_e60.x, _e60.y, 1.08f));
    let _e67 = helm;
    if (_e67.w > 0.5f) {
        {
            let _e71 = rd_4;
            let _e73 = attitude;
            let _e75 = attitude;
            let _e77 = rd_4;
            let _e79 = attitude;
            let _e81 = rd_4;
            rd_4 = normalize((_e71 + (2f * cross(_e73.xyz, (cross(_e75.xyz, _e77) + (_e79.w * _e81))))));
        }
    } else {
        {
            let _e88 = rd_4;
            let _e90 = look;
            let _e93 = rot(-(_e90.y));
            let _e94 = rd_4;
            let _e96 = (_e93 * _e94.yz);
            rd_4.y = _e96.x;
            rd_4.z = _e96.y;
            let _e101 = rd_4;
            let _e103 = look;
            let _e106 = rot(-(_e103.x));
            let _e107 = rd_4;
            let _e109 = (_e106 * _e107.xz);
            rd_4.x = _e109.x;
            rd_4.z = _e109.y;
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
        local_2 = _e129;
    } else {
        let _e132 = phase_1;
        local_2 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_2;
    u_2 = _e135;
    let _e137 = rd_4;
    let _e138 = p_16;
    let _e139 = u_2;
    let _e142 = u_2;
    let _e143 = px_4;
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
            let _e169 = phase_1;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase_1;
                local_3 = (1f - _e175);
            } else {
                let _e177 = phase_1;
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