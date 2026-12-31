var e={label:`event-plasma`,vertex:`struct PeriluneUniforms {
    pv_aspect: f32,
    pv_scale: f32,
    pv_t: f32,
    pv_phase: f32,
    pv_quality: f32,
    pv_other: f32,
    pv_quiet: f32,
    pv_orbit: vec2<f32>,
    pv_beacon: vec4<f32>,
    pv_solActivity: vec3<f32>,
    pv_solPhase: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) uvScreen: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvScreen: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e27 = position_1;
    uvScreen = _e27.xy;
    let _e30 = position_1;
    let _e31 = _e30.xy;
    gl_Position = vec4<f32>(_e31.x, _e31.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e29 = gl_Position;
    let _e31 = gl_Position;
    gl_Position.z = ((_e29.z + _e31.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e32 = uvScreen;
    let _e34 = gl_Position;
    return VertexOutput(_e32, _e34);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_aspect: f32,
    pv_scale: f32,
    pv_t: f32,
    pv_phase: f32,
    pv_quality: f32,
    pv_other: f32,
    pv_quiet: f32,
    pv_orbit: vec2<f32>,
    pv_beacon: vec4<f32>,
    pv_solActivity: vec3<f32>,
    pv_solPhase: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const activePole: vec3<f32> = vec3<f32>(0.935111f, 0.304834f, 0.180363f);

var<private> aspect: f32;
var<private> scale_2: f32;
var<private> t_3: f32;
var<private> phase_2: f32;
var<private> quality: f32;
var<private> other: f32;
var<private> quiet: f32;
var<private> orbit: vec2<f32>;
var<private> beacon: vec4<f32>;
var<private> solActivity: vec3<f32>;
var<private> solPhase: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_solNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_solNoise_sampler: sampler;
var<private> uvScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e44 = value_1;
    let _e45 = dpdy(_e44);
    return -(_e45);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e44 = value_3;
    let _e45 = dpdy(_e44);
    return -(_e45);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e44 = value_5;
    let _e45 = dpdy(_e44);
    return -(_e45);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e44 = value_7;
    let _e45 = dpdy(_e44);
    return -(_e45);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e44 = v_1;
    return clamp(_e44, 0f, 1f);
}

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e44 = a_1;
    c = cos(_e44);
    let _e47 = a_1;
    s = sin(_e47);
    let _e50 = c;
    let _e51 = s;
    let _e52 = s;
    let _e54 = c;
    return mat2x2<f32>(vec2<f32>(_e50, _e51), vec2<f32>(-(_e52), _e54));
}

fn rng(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e44 = p_1;
    let _e53 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, ((floor(_e44) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e53;
}

fn grain(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a_2: vec2<f32>;
    var f: vec2<f32>;

    p_3 = p_2;
    let _e44 = p_3;
    a_2 = floor(_e44);
    let _e47 = p_3;
    f = fract(_e47);
    let _e50 = a_2;
    let _e51 = f;
    let _e52 = f;
    let _e56 = f;
    let _e69 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (((_e50 + ((_e51 * _e52) * (vec2(3f) - (2f * _e56)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e69.y;
}

fn field(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var q: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.26f), vec2<f32>(-1.26f, 1.59f));
    var a_3: f32;

    p_5 = p_4;
    let _e53 = p_5;
    let _e54 = grain(_e53);
    a_3 = _e54;
    let _e56 = q;
    let _e57 = p_5;
    p_5 = ((_e56 * _e57) + vec2(14.3f));
    let _e62 = a_3;
    let _e64 = p_5;
    let _e65 = grain(_e64);
    a_3 = (_e62 + (0.51f * _e65));
    let _e68 = q;
    let _e69 = p_5;
    p_5 = ((_e68 * _e69) + vec2(61.3f));
    let _e74 = a_3;
    let _e76 = p_5;
    let _e77 = grain(_e76);
    a_3 = (_e74 + (0.26f * _e77));
    let _e80 = q;
    let _e81 = p_5;
    p_5 = ((_e80 * _e81) + vec2(37.8f));
    let _e86 = a_3;
    let _e88 = p_5;
    let _e89 = grain(_e88);
    a_3 = (_e86 + (0.13f * _e89));
    let _e92 = a_3;
    let _e94 = q;
    let _e95 = p_5;
    let _e100 = grain(((_e94 * _e95) + vec2(4.7f)));
    return ((_e92 + (0.07f * _e100)) * 0.507f);
}

fn value3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var a_4: vec3<f32>;
    var f_1: vec3<f32>;
    var uv: vec2<f32>;

    p_7 = p_6;
    let _e44 = p_7;
    a_4 = floor(_e44);
    let _e47 = p_7;
    f_1 = fract(_e47);
    let _e50 = f_1;
    let _e51 = f_1;
    let _e55 = f_1;
    f_1 = ((_e50 * _e51) * (vec3(3f) - (2f * _e55)));
    let _e60 = a_4;
    let _e62 = a_4;
    let _e69 = f_1;
    uv = ((((_e60.xy + (_e62.z * vec2<f32>(37f, 17f))) + _e69.xy) + vec2(0.5f)) / vec2(256f));
    let _e79 = uv;
    let _e81 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e79, 0f);
    let _e83 = uv;
    let _e96 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e83 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e98 = f_1;
    return mix(_e81.z, _e96.z, _e98.z);
}

fn fog(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var m: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
    var a_5: f32;

    p_9 = p_8;
    let _e62 = p_9;
    let _e63 = value3_(_e62);
    a_5 = _e63;
    let _e65 = m;
    let _e66 = p_9;
    p_9 = (((_e65 * _e66) * 2.013f) + vec3(27.1f));
    let _e73 = a_5;
    let _e75 = p_9;
    let _e76 = value3_(_e75);
    a_5 = (_e73 + (0.51f * _e76));
    let _e79 = m;
    let _e80 = p_9;
    p_9 = (((_e79 * _e80) * 2.018f) + vec3(43.1f));
    let _e87 = a_5;
    let _e89 = p_9;
    let _e90 = value3_(_e89);
    a_5 = (_e87 + (0.26f * _e90));
    let _e93 = m;
    let _e94 = p_9;
    p_9 = (((_e93 * _e94) * 2.023f) + vec3(38.5f));
    let _e101 = a_5;
    let _e103 = p_9;
    let _e104 = value3_(_e103);
    return ((_e101 + (0.13f * _e104)) * 0.527f);
}

fn sparkle(p_10: vec2<f32>, cut: f32, scale: f32) -> vec3<f32> {
    var p_11: vec2<f32>;
    var cut_1: f32;
    var scale_1: f32;
    var k: vec4<f32>;
    var hit: f32;
    var o: vec2<f32>;
    var d: f32;
    var bloom: f32;
    var tint: vec3<f32>;

    p_11 = p_10;
    cut_1 = cut;
    scale_1 = scale;
    let _e48 = p_11;
    let _e49 = rng(_e48);
    k = _e49;
    let _e51 = cut_1;
    let _e53 = k;
    hit = smoothstep(_e51, 1f, _e53.x);
    let _e57 = p_11;
    let _e62 = k;
    let _e67 = scale_1;
    o = (((fract(_e57) - vec2(0.14f)) - (_e62.yz * 0.72f)) * _e67);
    let _e70 = o;
    let _e71 = o;
    d = dot(_e70, _e71);
    let _e74 = d;
    let _e80 = d;
    bloom = (exp((-(_e74) * 177f)) + (0.08f * exp((-(_e80) * 25f))));
    let _e96 = k;
    tint = mix(vec3<f32>(0.48f, 0.66f, 1f), vec3<f32>(1f, 0.74f, 0.47f), vec3(_e96.w));
    let _e101 = tint;
    let _e102 = bloom;
    let _e104 = hit;
    return ((_e101 * _e102) * _e104);
}

fn stars(p_12: vec2<f32>) -> vec3<f32> {
    var p_13: vec2<f32>;
    var col: vec3<f32> = vec3<f32>(0.004f, 0.009f, 0.023f);
    var sk: vec2<f32>;
    var dust: f32;
    var arm: f32;

    p_13 = p_12;
    let _e44 = p_13;
    let _e45 = orbit;
    p_13 = (_e44 + (_e45 * 0.075f));
    let _e55 = turn(0.39f);
    let _e56 = p_13;
    sk = (_e55 * _e56);
    let _e59 = sk;
    let _e67 = field(((_e59 * vec2<f32>(2.4f, 6.1f)) + vec2(12f)));
    dust = _e67;
    let _e69 = sk;
    let _e74 = dust;
    arm = exp((-(abs(((_e69.y + 0.3f) + (0.38f * (_e74 - 0.5f))))) * 3f));
    let _e85 = col;
    let _e86 = arm;
    let _e87 = dust;
    col = (_e85 + ((_e86 * pow(_e87, 3f)) * vec3<f32>(0.118f, 0.17f, 0.285f)));
    let _e97 = col;
    let _e98 = p_13;
    let _e106 = sparkle(((_e98 * 61f) + vec2(16.3f)), 0.73f, 0.92f);
    col = (_e97 + (_e106 * 0.55f));
    let _e110 = col;
    let _e111 = p_13;
    let _e119 = sparkle(((_e111 * 31.4f) + vec2(84.7f)), 0.89f, 1.22f);
    col = (_e110 + (_e119 * 1.22f));
    let _e123 = col;
    let _e124 = p_13;
    let _e132 = sparkle(((_e124 * 9.8f) + vec2(3f)), 0.94f, 1.82f);
    col = (_e123 + (_e132 * 1.73f));
    let _e136 = col;
    return _e136;
}

fn glare(d_1: vec2<f32>, power: f32, color: vec3<f32>) -> vec3<f32> {
    var d_2: vec2<f32>;
    var power_1: f32;
    var color_1: vec3<f32>;
    var r: f32;

    d_2 = d_1;
    power_1 = power;
    color_1 = color;
    let _e48 = d_2;
    r = length(_e48);
    let _e51 = color_1;
    let _e52 = power_1;
    let _e55 = r;
    let _e62 = r;
    let _e70 = r;
    let _e78 = d_2;
    let _e84 = d_2;
    let _e94 = r;
    let _e98 = d_2;
    let _e101 = d_2;
    return ((_e51 * _e52) * (((((0.4f * exp((-(_e55) * 6.4f))) + (0.59f * exp((-(_e62) * 31f)))) + (1.6f * exp((-(_e70) * 83f)))) + (0.152f * exp(((-(abs(_e78.x)) * 2.8f) - (abs(_e84.y) * 266f))))) + (0.12f * exp(((-(_e94) * 9f) - (min(abs(_e98.x), abs(_e101.y)) * 76f))))));
}

fn granulation(p_14: vec3<f32>) -> vec4<f32> {
    var p_15: vec3<f32>;
    var i: vec3<f32>;
    var f_2: vec3<f32>;
    var a_6: vec2<f32>;

    p_15 = p_14;
    let _e45 = p_15;
    i = floor(_e45);
    let _e48 = p_15;
    f_2 = fract(_e48);
    let _e51 = f_2;
    let _e52 = f_2;
    let _e56 = f_2;
    f_2 = ((_e51 * _e52) * (vec3(3f) - (2f * _e56)));
    let _e61 = i;
    let _e63 = i;
    let _e70 = f_2;
    a_6 = ((((_e61.xy + (_e63.z * vec2<f32>(37f, 17f))) + _e70.xy) + vec2(0.5f)) / vec2(256f));
    let _e80 = a_6;
    let _e82 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e80, 0f);
    let _e83 = a_6;
    let _e96 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e83 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e97 = f_2;
    return mix(_e82, _e96, vec4(_e97.z));
}

fn solarDisk(n: vec3<f32>, mu: f32, pixel: f32, flow: vec3<f32>) -> vec3<f32> {
    var n_1: vec3<f32>;
    var mu_1: f32;
    var pixel_1: f32;
    var flow_1: vec3<f32>;
    var network: vec4<f32>;
    var whorl: vec3<f32>;
    var region: vec4<f32>;
    var plume: vec4<f32>;
    var cell: vec4<f32>;
    var fine: f32;
    var detail: f32;
    var grain_1: f32;
    var belt: f32;
    var activity: f32;
    var spot: f32;
    var penumbra: f32;
    var field_1: f32;
    var arc: f32;
    var heat: f32;
    var c_1: vec3<f32>;
    var d_3: f32;

    n_1 = n;
    mu_1 = mu;
    pixel_1 = pixel;
    flow_1 = flow;
    let _e52 = n_1;
    let _e54 = flow_1;
    let _e58 = granulation(((7.37f * _e52) + (_e54 * 0.141f)));
    network = _e58;
    let _e60 = network;
    whorl = (_e60.xyz - vec3(0.5f));
    let _e67 = n_1;
    let _e69 = whorl;
    let _e73 = flow_1;
    let _e77 = granulation((((19f * _e67) + (_e69 * 2.7f)) + (_e73 * 0.18f)));
    region = _e77;
    let _e80 = n_1;
    let _e82 = whorl;
    let _e86 = region;
    let _e91 = flow_1;
    let _e95 = granulation(((((47.55f * _e80) + (_e82 * 4.8f)) + (_e86.yzx * 1.72f)) + (_e91 * 0.22f)));
    plume = _e95;
    let _e98 = n_1;
    let _e100 = whorl;
    let _e104 = plume;
    let _e109 = flow_1;
    let _e113 = granulation(((((137f * _e98) + (_e100 * 7f)) + (_e104.xyz * 1.39f)) + (_e109 * 0.79f)));
    cell = _e113;
    let _e118 = pixel_1;
    fine = (1f - smoothstep(0.001f, 0.007f, _e118));
    let _e125 = pixel_1;
    detail = (1f - smoothstep(0.003f, 0.038f, _e125));
    let _e129 = cell;
    grain_1 = (_e129.x - 0.5f);
    let _e134 = fine;
    if (_e134 > 0f) {
        let _e137 = grain_1;
        let _e138 = fine;
        let _e142 = n_1;
        let _e144 = cell;
        let _e149 = flow_1;
        let _e153 = granulation((((435f * _e142) + (_e144.xyz * 1.3f)) + (_e149 * 1.21f)));
        grain_1 = (_e137 + ((_e138 * 0.83f) * (_e153.y - 0.5f)));
    }
    let _e162 = n_1;
    belt = (1f - smoothstep(0.28f, 0.65f, abs(_e162.y)));
    let _e168 = network;
    let _e172 = region;
    let _e177 = plume;
    activity = (((_e168.w * 0.36f) + (_e172.x * 0.44f)) + (_e177.w * 0.2f));
    let _e185 = activity;
    let _e187 = belt;
    spot = (smoothstep(0.727f, 0.794f, _e185) * _e187);
    let _e192 = activity;
    let _e194 = belt;
    penumbra = (smoothstep(0.656f, 0.757f, _e192) * _e194);
    let _e197 = plume;
    let _e200 = cell;
    field_1 = abs(((_e197.z + (0.24f * _e200.y)) - 0.574f));
    let _e210 = field_1;
    let _e215 = region;
    arc = (exp((-19f * _e210)) * smoothstep(0.481f, 0.797f, _e215.y));
    let _e222 = network;
    let _e229 = region;
    let _e235 = detail;
    let _e237 = plume;
    let _e243 = grain_1;
    let _e247 = arc;
    let _e251 = spot;
    let _e255 = penumbra;
    heat = (((0.47f + (0.117f * (_e222.x - 0.5f))) + (0.172f * (_e229.x - 0.5f))) + (_e235 * (((((0.238f * (_e237.y - 0.5f)) + (0.133f * _e243)) + (0.117f * _e247)) - (0.427f * _e251)) - (0.116f * _e255))));
    let _e271 = heat;
    c_1 = mix(vec3<f32>(0.238f, 0.021f, 0.007f), vec3<f32>(0.981f, 0.307f, 0.041f), vec3(smoothstep(0.041f, 0.47f, _e271)));
    let _e276 = c_1;
    let _e283 = heat;
    c_1 = mix(_e276, vec3<f32>(1.19f, 0.843f, 0.394f), vec3(smoothstep(0.389f, 0.786f, _e283)));
    let _e287 = c_1;
    let _e290 = mu_1;
    c_1 = (_e287 * (0.673f + (0.423f * _e290)));
    let _e294 = c_1;
    let _e299 = arc;
    let _e301 = detail;
    c_1 = (_e294 + (((vec3<f32>(0.853f, 0.289f, 0.073f) * _e299) * _e301) * 0.52f));
    let _e306 = n_1;
    d_3 = distance(_e306, activePole);
    let _e309 = c_1;
    let _e315 = solActivity;
    let _e321 = d_3;
    let _e327 = plume;
    c_1 = (_e309 + (((vec3<f32>(1.15f, 0.539f, 0.115f) * (0.3f + _e315.x)) * exp((-9.2f * _e321))) * (1f + (2.9f * _e327.x))));
    let _e333 = c_1;
    return _e333;
}

fn solarLoops(ray: vec3<f32>, closest: vec3<f32>, start: f32, end: f32, pixel_2: f32, flow_2: vec3<f32>) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var closest_1: vec3<f32>;
    var start_1: f32;
    var end_1: f32;
    var pixel_3: f32;
    var flow_3: vec3<f32>;
    var arcs: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var id: f32;
    var phase: f32;
    var local: vec3<f32>;
    var radial: vec3<f32>;
    var east: vec3<f32>;
    var axis: vec3<f32>;
    var side: vec3<f32>;
    var facing: f32;
    var t: f32;
    var p_16: vec3<f32>;
    var h: f32;
    var local_1: f32;
    var local_2: f32;
    var width: f32;
    var local_3: f32;
    var local_4: f32;
    var power_2: f32;
    var q_1: vec2<f32>;
    var r_1: f32;
    var a_7: vec4<f32>;
    var b: vec4<f32>;
    var radius: f32;
    var w: f32;
    var edges: vec3<f32>;
    var shells: vec3<f32>;
    var strands: f32;
    var sheath: f32;
    var color_2: vec3<f32>;

    ray_1 = ray;
    closest_1 = closest;
    start_1 = start;
    end_1 = end;
    pixel_3 = pixel_2;
    flow_3 = flow_2;
    let _e55 = pixel_3;
    if (_e55 > 0.094f) {
        return vec3(0f);
    }
    loop {
        let _e65 = i_1;
        if !((_e65 < 6i)) {
            break;
        }
        {
            let _e72 = i_1;
            id = f32(_e72);
            let _e75 = id;
            phase = (_e75 * 2.414f);
            let _e79 = i_1;
            if (_e79 == 0i) {
                local = activePole;
            } else {
                let _e82 = phase;
                let _e85 = phase;
                let _e90 = phase;
                local = normalize(vec3<f32>(cos(_e82), (0.38f * cos((_e85 * 1.61f))), sin(_e90)));
            }
            let _e95 = local;
            radial = _e95;
            let _e97 = i_1;
            if (_e97 == 5i) {
                radial = vec3<f32>(0.9124687f, 0.34607333f, 0.21825261f);
            }
            let _e120 = radial;
            east = normalize(cross(_e120, vec3<f32>(0f, 1f, 0f)));
            let _e128 = east;
            let _e129 = radial;
            let _e131 = east;
            let _e134 = phase;
            axis = normalize((cross(_e128, _e129) + ((_e131 * 0.43f) * cos((_e134 * 5.73f)))));
            let _e142 = axis;
            let _e143 = radial;
            side = cross(_e142, _e143);
            let _e146 = ray_1;
            let _e147 = side;
            facing = dot(_e146, _e147);
            let _e150 = facing;
            if (abs(_e150) < 0.047f) {
                continue;
            }
            let _e154 = closest_1;
            let _e155 = side;
            let _e158 = facing;
            t = (-(dot(_e154, _e155)) / _e158);
            let _e161 = t;
            let _e162 = start_1;
            let _e164 = t;
            let _e165 = end_1;
            if ((_e161 < _e162) || (_e164 > _e165)) {
                continue;
            }
            let _e168 = closest_1;
            let _e169 = t;
            let _e170 = ray_1;
            p_16 = (_e168 + (_e169 * _e170));
            let _e174 = p_16;
            let _e175 = radial;
            h = (dot(_e174, _e175) - 0.977f);
            let _e180 = i_1;
            if (_e180 == 0i) {
                local_2 = 0.167f;
            } else {
                let _e184 = i_1;
                if (_e184 == 5i) {
                    local_1 = 0.119f;
                } else {
                    let _e190 = phase;
                    local_1 = (0.079f + (0.019f * cos(_e190)));
                }
                let _e195 = local_1;
                local_2 = _e195;
            }
            let _e197 = local_2;
            width = _e197;
            let _e199 = i_1;
            if (_e199 == 0i) {
                let _e204 = solActivity;
                local_4 = (0.482f + (1.12f * _e204.x));
            } else {
                let _e208 = i_1;
                if (_e208 == 5i) {
                    let _e213 = solActivity;
                    local_3 = (0.331f + (0.94f * _e213.x));
                } else {
                    let _e219 = flow_3;
                    local_3 = (0.244f + (0.21f * _e219.x));
                }
                let _e224 = local_3;
                local_4 = _e224;
            }
            let _e226 = local_4;
            power_2 = _e226;
            let _e228 = p_16;
            let _e229 = axis;
            let _e231 = width;
            let _e233 = h;
            let _e234 = width;
            let _e237 = power_2;
            q_1 = vec2<f32>((dot(_e228, _e229) / _e231), (_e233 / (_e234 * (0.845f + (0.57f * _e237)))));
            let _e244 = q_1;
            r_1 = length(_e244);
            let _e247 = h;
            let _e250 = r_1;
            if ((_e247 < 0f) || (_e250 > 1.55f)) {
                continue;
            }
            let _e254 = p_16;
            let _e257 = flow_3;
            let _e261 = granulation(((_e254 * 43f) + (_e257 * 0.47f)));
            a_7 = _e261;
            let _e263 = p_16;
            let _e266 = flow_3;
            let _e270 = a_7;
            let _e276 = granulation((((_e263 * 107f) + (_e266 * 0.71f)) + vec3((_e270.w * 1.4f))));
            b = _e276;
            let _e278 = r_1;
            let _e280 = b;
            let _e287 = a_7;
            radius = ((_e278 + (0.057f * (_e280.y - 0.5f))) + (0.092f * (_e287.x - 0.5f)));
            let _e296 = pixel_3;
            let _e298 = width;
            w = max(0.025f, ((1.14f * _e296) / _e298));
            let _e302 = radius;
            let _e310 = a_7;
            edges = abs(((vec3(_e302) - vec3<f32>(0.974f, 0.918f, 0.809f)) - (0.069f * (_e310.zxy - vec3(0.5f)))));
            let _e319 = edges;
            let _e321 = edges;
            let _e323 = w;
            let _e324 = w;
            shells = exp(((-(_e319) * _e321) / vec3((_e323 * _e324))));
            let _e330 = shells;
            let _e338 = w;
            strands = (dot(_e330, vec3<f32>(0.84f, 0.5f, 0.385f)) * min(1f, (0.049f / _e338)));
            let _e345 = radius;
            sheath = exp((-6.48f * abs((_e345 - 0.951f))));
            let _e360 = a_7;
            color_2 = mix(vec3<f32>(1f, 0.216f, 0.025f), vec3<f32>(1.16f, 0.632f, 0.19f), vec3(_e360.y));
            let _e365 = arcs;
            let _e366 = color_2;
            let _e367 = power_2;
            let _e371 = facing;
            let _e376 = b;
            let _e380 = strands;
            let _e382 = sheath;
            let _e386 = h;
            arcs = (_e365 + ((((_e366 * _e367) * smoothstep(0.047f, 0.285f, abs(_e371))) * (0.48f + _e376.w)) * ((_e380 + (0.572f * _e382)) + (0.72f * exp((-(_e386) * 31f))))));
        }
        continuing {
            let _e69 = i_1;
            i_1 = (_e69 + 1i);
        }
    }
    let _e395 = arcs;
    return _e395;
}

fn ejectaShell(ray_2: vec3<f32>, closest_2: vec3<f32>, start_2: f32, end_2: f32, flow_4: vec3<f32>) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var closest_3: vec3<f32>;
    var start_3: f32;
    var end_3: f32;
    var flow_5: vec3<f32>;
    var size: f32;
    var center: vec3<f32>;
    var p_17: vec3<f32>;
    var d_4: vec3<f32>;
    var origin: vec3<f32>;
    var rate: f32;
    var t_1: f32;
    var impact: vec3<f32>;
    var r_2: f32;
    var low: vec4<f32>;
    var fine_1: vec4<f32>;
    var fiber: vec4<f32>;
    var reach: f32;
    var arc_1: f32;
    var edge: f32;
    var fold: f32;
    var dust_1: f32;
    var surface: vec3<f32>;
    var outward: f32;
    var front: f32;
    var ridges: f32;
    var color_3: vec3<f32>;

    ray_3 = ray_2;
    closest_3 = closest_2;
    start_3 = start_2;
    end_3 = end_2;
    flow_5 = flow_4;
    let _e53 = solActivity;
    if (_e53.y <= 0.0001f) {
        return vec3(0f);
    }
    let _e61 = solActivity;
    size = (0.24f + (5.25f * _e61.z));
    let _e68 = size;
    center = (activePole * (0.925f + (0.59f * _e68)));
    let _e73 = closest_3;
    let _e74 = center;
    p_17 = (_e73 - _e74);
    let _e77 = ray_3;
    let _e79 = ray_3;
    d_4 = (_e77 + ((0.38f * _e79.z) * vec3<f32>(0f, 0f, 1f)));
    let _e89 = p_17;
    let _e91 = p_17;
    origin = (_e89 + ((0.38f * _e91.z) * vec3<f32>(0f, 0f, 1f)));
    let _e101 = d_4;
    let _e102 = d_4;
    rate = dot(_e101, _e102);
    let _e105 = origin;
    let _e106 = d_4;
    let _e109 = rate;
    t_1 = (-(dot(_e105, _e106)) / _e109);
    let _e112 = origin;
    let _e113 = t_1;
    let _e114 = d_4;
    impact = (_e112 + (_e113 * _e114));
    let _e118 = impact;
    let _e120 = size;
    r_2 = (length(_e118) / _e120);
    let _e123 = r_2;
    let _e126 = t_1;
    let _e127 = size;
    let _e129 = end_3;
    let _e132 = t_1;
    let _e133 = size;
    let _e135 = start_3;
    if (((_e123 > 1.31f) || ((_e126 - _e127) > _e129)) || ((_e132 + _e133) < _e135)) {
        return vec3(0f);
    }
    let _e140 = impact;
    let _e143 = size;
    let _e146 = flow_5;
    let _e150 = granulation((((_e140 * 4.82f) / vec3(_e143)) + (_e146 * 0.092f)));
    low = _e150;
    let _e152 = impact;
    let _e155 = size;
    let _e158 = low;
    let _e163 = flow_5;
    let _e167 = granulation(((((_e152 * 18.6f) / vec3(_e155)) + (_e158.xyz * 2.5f)) + (_e163 * 0.31f)));
    fine_1 = _e167;
    let _e169 = impact;
    let _e172 = size;
    let _e175 = fine_1;
    let _e180 = granulation((((_e169 * 43f) / vec3(_e172)) + (_e175.xyz * 1.14f)));
    fiber = _e180;
    let _e184 = low;
    let _e191 = fine_1;
    let _e198 = fiber;
    reach = (((0.91f + (0.119f * (_e184.x - 0.5f))) + (0.063f * (_e191.x - 0.5f))) + (0.024f * (_e198.x - 0.5f)));
    let _e206 = reach;
    let _e207 = reach;
    let _e209 = r_2;
    let _e210 = r_2;
    let _e214 = rate;
    let _e217 = size;
    arc_1 = (sqrt((max(0f, ((_e206 * _e207) - (_e209 * _e210))) / _e214)) * _e217);
    let _e220 = t_1;
    let _e221 = arc_1;
    let _e223 = end_3;
    let _e225 = t_1;
    let _e226 = arc_1;
    let _e228 = start_3;
    if (((_e220 - _e221) > _e223) || ((_e225 + _e226) < _e228)) {
        return vec3(0f);
    }
    let _e233 = r_2;
    let _e234 = reach;
    edge = abs((_e233 - _e234));
    let _e238 = r_2;
    let _e239 = reach;
    let _e244 = low;
    fold = abs((((_e238 - _e239) + 0.132f) + (0.065f * (_e244.w - 0.5f))));
    let _e255 = edge;
    let _e262 = edge;
    let _e270 = edge;
    dust_1 = (((0.41f * exp((-5f * _e255))) + (0.69f * exp((-29f * _e262)))) + (0.59f * exp((-150f * _e270))));
    let _e276 = dust_1;
    let _e280 = fold;
    let _e287 = fold;
    dust_1 = (_e276 + ((0.32f * exp((-16f * _e280))) + (0.27f * exp((-110f * _e287)))));
    let _e293 = closest_3;
    let _e294 = start_3;
    let _e295 = t_1;
    let _e296 = arc_1;
    let _e299 = ray_3;
    surface = (_e293 + (max(_e294, (_e295 - _e296)) * _e299));
    let _e303 = surface;
    outward = dot(_e303, activePole);
    let _e308 = outward;
    let _e313 = r_2;
    front = (smoothstep(0.71f, 0.96f, _e308) * (1f - smoothstep(1.032f, 1.31f, _e313)));
    let _e318 = low;
    let _e323 = fine_1;
    let _e328 = fiber;
    ridges = (((_e318.z * 0.39f) + (0.38f * _e323.y)) + (0.23f * _e328.x));
    let _e341 = ridges;
    color_3 = mix(vec3<f32>(0.913f, 0.103f, 0.015f), vec3<f32>(1.17f, 0.816f, 0.517f), vec3(_e341));
    let _e345 = color_3;
    let _e346 = solActivity;
    let _e349 = dust_1;
    let _e351 = front;
    let _e355 = ridges;
    let _e357 = ridges;
    return ((((_e345 * _e346.y) * _e349) * _e351) * (0.154f + ((2.94f * _e355) * _e357)));
}

fn solarEmitter(ray_4: vec3<f32>, closest_4: vec3<f32>, start_4: f32, footprint: f32, disk: f32) -> vec3<f32> {
    var ray_5: vec3<f32>;
    var closest_5: vec3<f32>;
    var start_5: f32;
    var footprint_1: f32;
    var disk_1: f32;
    var r_3: f32;
    var mu_2: f32;
    var local_5: f32;
    var end_4: f32;
    var phase_1: f32;
    var flow_6: vec3<f32>;
    var result: vec3<f32> = vec3(0f);
    var tail: f32;
    var rim: vec3<f32>;
    var sheet: vec4<f32>;
    var swirls: vec4<f32>;
    var strand: vec4<f32>;
    var thread: f32;
    var stream: f32;
    var haze: f32;
    var edge_1: f32;
    var burst: vec3<f32> = vec3<f32>(0.98093146f, 0.31977087f, 0.18920079f);
    var t_2: f32;
    var d_5: f32;

    ray_5 = ray_4;
    closest_5 = closest_4;
    start_5 = start_4;
    footprint_1 = footprint;
    disk_1 = disk;
    let _e53 = closest_5;
    r_3 = length(_e53);
    let _e58 = r_3;
    let _e59 = r_3;
    mu_2 = sqrt(max(0f, (1f - (_e58 * _e59))));
    let _e65 = r_3;
    if (_e65 < 1f) {
        let _e68 = mu_2;
        local_5 = -(_e68);
    } else {
        local_5 = 99f;
    }
    let _e72 = local_5;
    end_4 = _e72;
    let _e74 = solPhase;
    phase_1 = (_e74 * 0.02617994f);
    let _e78 = phase_1;
    let _e82 = phase_1;
    let _e86 = phase_1;
    flow_6 = vec3<f32>(sin((_e78 * 15f)), cos((_e82 * 18f)), sin((_e86 * 32f)));
    let _e95 = disk_1;
    if (_e95 > 0.001f) {
        let _e98 = result;
        let _e99 = disk_1;
        let _e100 = closest_5;
        let _e101 = ray_5;
        let _e102 = mu_2;
        let _e106 = mu_2;
        let _e107 = footprint_1;
        let _e108 = flow_6;
        let _e109 = solarDisk(normalize((_e100 - (_e101 * _e102))), _e106, _e107, _e108);
        result = (_e98 + (_e99 * _e109));
    }
    let _e112 = r_3;
    if (_e112 > 0.98f) {
        {
            let _e116 = r_3;
            tail = max(0f, (_e116 - 1f));
            let _e121 = closest_5;
            let _e122 = r_3;
            rim = (_e121 / vec3(_e122));
            let _e126 = rim;
            let _e129 = flow_6;
            let _e133 = granulation(((_e126 * 32f) + (_e129 * 0.179f)));
            sheet = _e133;
            let _e135 = rim;
            let _e138 = sheet;
            let _e143 = tail;
            let _e148 = flow_6;
            let _e152 = granulation(((((_e135 * 106f) + (_e138.yzw * 2.3f)) - vec3((_e143 * 0.73f))) + (_e148 * 0.471f)));
            swirls = _e152;
            let _e154 = rim;
            let _e157 = swirls;
            let _e162 = tail;
            let _e167 = flow_6;
            let _e169 = granulation(((((_e154 * 339f) + (_e157.yzx * 1.67f)) - vec3((_e162 * 1.41f))) + _e167));
            strand = _e169;
            let _e172 = sheet;
            let _e176 = swirls;
            let _e181 = strand;
            thread = (((0.45f * _e172.x) + (0.32f * _e176.w)) + (0.23f * _e181.y));
            let _e187 = thread;
            let _e195 = strand;
            stream = (pow((0.38f + (_e187 * 1.14f)), 4f) * (0.23f + (0.72f * _e195.z)));
            let _e204 = tail;
            let _e211 = tail;
            let _e219 = tail;
            haze = (((0.61f * exp((-11f * _e204))) + (0.24f * exp((-2.51f * _e211)))) + (0.073f * exp((-1.07f * _e219))));
            let _e226 = r_3;
            let _e234 = strand;
            edge_1 = (0.65f * exp(((-(abs((_e226 - 1f))) * 127f) + (1.47f * _e234.z))));
            let _e241 = result;
            let _e246 = haze;
            let _e247 = stream;
            let _e249 = edge_1;
            let _e254 = r_3;
            result = (_e241 + ((vec3<f32>(1f, 0.389f, 0.126f) * ((_e246 * _e247) + _e249)) * smoothstep(0.98f, 1f, _e254)));
            let _e258 = result;
            let _e265 = tail;
            let _e271 = sheet;
            let _e278 = r_3;
            result = (_e258 + (((vec3<f32>(0.212f, 0.157f, 0.111f) * exp((-1.8f * _e265))) * (0.42f + (0.74f * _e271.z))) * smoothstep(1f, 1.4f, _e278)));
        }
    }
    let _e282 = r_3;
    if (_e282 < 1.6f) {
        let _e285 = result;
        let _e286 = ray_5;
        let _e287 = closest_5;
        let _e288 = start_5;
        let _e289 = end_4;
        let _e290 = footprint_1;
        let _e291 = flow_6;
        let _e292 = solarLoops(_e286, _e287, _e288, _e289, _e290, _e291);
        result = (_e285 + _e292);
    }
    let _e294 = solActivity;
    if (_e294.x > 0f) {
        {
            let _e309 = burst;
            let _e310 = closest_5;
            let _e312 = ray_5;
            t_2 = dot((_e309 - _e310), _e312);
            let _e315 = t_2;
            let _e316 = start_5;
            let _e318 = t_2;
            let _e319 = end_4;
            if ((_e315 > _e316) && (_e318 < _e319)) {
                {
                    let _e322 = closest_5;
                    let _e323 = ray_5;
                    let _e324 = t_2;
                    let _e327 = burst;
                    d_5 = distance((_e322 + (_e323 * _e324)), _e327);
                    let _e330 = result;
                    let _e335 = solActivity;
                    let _e339 = d_5;
                    let _e346 = d_5;
                    let _e354 = d_5;
                    result = (_e330 + ((vec3<f32>(1.23f, 0.86f, 0.54f) * _e335.x) * (((0.47f * exp((-(_e339) * 7f))) + (1.62f * exp((-(_e346) * 29f)))) + (3.1f * exp((-(_e354) * 78f))))));
                }
            }
        }
    }
    let _e363 = result;
    let _e364 = ray_5;
    let _e365 = closest_5;
    let _e366 = start_5;
    let _e367 = end_4;
    let _e368 = flow_6;
    let _e369 = ejectaShell(_e364, _e365, _e366, _e367, _e368);
    result = (_e363 + _e369);
    let _e371 = result;
    return _e371;
}

fn solarScene(p_18: vec2<f32>, bg: vec3<f32>) -> vec3<f32> {
    var p_19: vec2<f32>;
    var bg_1: vec3<f32>;
    var cme: bool;
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var zoom: f32;
    var local_9: vec2<f32>;
    var local_10: vec2<f32>;
    var local_11: vec2<f32>;
    var offset: vec2<f32>;
    var loc: vec2<f32>;
    var ray_6: vec3<f32> = vec3<f32>(0f, 0f, -1f);
    var closest_6: vec3<f32>;
    var r_4: f32;
    var pixel_4: f32;
    var disk_2: f32;
    var occulted: bool;
    var local_12: vec3<f32>;
    var flare: vec3<f32>;
    var local_13: vec3<f32>;
    var col_1: vec3<f32>;

    p_19 = p_18;
    bg_1 = bg;
    let _e47 = phase_2;
    cme = (_e47 > 1.5f);
    let _e51 = cme;
    if _e51 {
        let _e52 = other;
        if (_e52 > 0.5f) {
            local_6 = 0.331f;
        } else {
            local_6 = 0.41f;
        }
        let _e58 = local_6;
        local_8 = _e58;
    } else {
        let _e59 = other;
        if (_e59 > 0.5f) {
            local_7 = 0.741f;
        } else {
            local_7 = 1.04f;
        }
        let _e65 = local_7;
        local_8 = _e65;
    }
    let _e67 = local_8;
    zoom = _e67;
    let _e69 = cme;
    if _e69 {
        let _e70 = other;
        if (_e70 > 0.5f) {
            local_9 = vec2<f32>(-0.08f, -0.09f);
        } else {
            local_9 = vec2<f32>(-0.54f, -0.22f);
        }
        let _e84 = local_9;
        local_11 = _e84;
    } else {
        let _e85 = other;
        if (_e85 > 0.5f) {
            local_10 = vec2(0f);
        } else {
            local_10 = vec2<f32>(-0.72f, -0.26f);
        }
        let _e96 = local_10;
        local_11 = _e96;
    }
    let _e98 = local_11;
    offset = _e98;
    let _e100 = p_19;
    let _e101 = offset;
    let _e103 = zoom;
    loc = ((_e100 - _e101) / vec2(_e103));
    let _e113 = loc;
    closest_6 = vec3<f32>(_e113.x, _e113.y, 0f);
    let _e119 = ray_6;
    let _e121 = orbit;
    let _e123 = turn(_e121.y);
    let _e124 = ray_6;
    let _e126 = (_e123 * _e124.yz);
    ray_6.y = _e126.x;
    ray_6.z = _e126.y;
    let _e131 = closest_6;
    let _e133 = orbit;
    let _e135 = turn(_e133.y);
    let _e136 = closest_6;
    let _e138 = (_e135 * _e136.yz);
    closest_6.y = _e138.x;
    closest_6.z = _e138.y;
    let _e143 = ray_6;
    let _e145 = orbit;
    let _e147 = turn(_e145.x);
    let _e148 = ray_6;
    let _e150 = (_e147 * _e148.xz);
    ray_6.x = _e150.x;
    ray_6.z = _e150.y;
    let _e155 = closest_6;
    let _e157 = orbit;
    let _e159 = turn(_e157.x);
    let _e160 = closest_6;
    let _e162 = (_e159 * _e160.xz);
    closest_6.x = _e162.x;
    closest_6.z = _e162.y;
    let _e167 = loc;
    r_4 = length(_e167);
    let _e172 = closest_6;
    let _e173 = pv_dFdy_2(_e172);
    pixel_4 = max(0.00001f, (0.72f * length(_e173)));
    let _e180 = pixel_4;
    let _e183 = pixel_4;
    let _e185 = r_4;
    disk_2 = (1f - smoothstep((1f - _e180), (1f + _e183), _e185));
    let _e189 = cme;
    let _e190 = other;
    let _e194 = r_4;
    occulted = ((_e189 && (_e190 > 0.5f)) && (_e194 < 1.074f));
    let _e199 = occulted;
    if _e199 {
        local_12 = vec3<f32>(0.022f, 0.032f, 0.046f);
    } else {
        let _e204 = ray_6;
        let _e205 = closest_6;
        let _e208 = pixel_4;
        let _e209 = disk_2;
        let _e210 = solarEmitter(_e204, _e205, -99f, _e208, _e209);
        local_12 = _e210;
    }
    let _e212 = local_12;
    flare = _e212;
    let _e214 = r_4;
    if (_e214 > 1.01f) {
        let _e217 = bg_1;
        local_13 = _e217;
    } else {
        local_13 = vec3(0f);
    }
    let _e221 = local_13;
    let _e222 = flare;
    col_1 = (_e221 + _e222);
    let _e225 = cme;
    let _e226 = other;
    if (_e225 && (_e226 > 0.5f)) {
        {
            let _e230 = col_1;
            col_1 = ((_e230 * vec3<f32>(0.82f, 0.98f, 1.24f)) + vec3<f32>(0.0119f, 0.028900001f, 0.04845f));
            let _e247 = col_1;
            let _e254 = r_4;
            col_1 = (_e247 + (vec3<f32>(0.47f, 0.67f, 0.87f) * exp((-270f * abs((_e254 - 1f))))));
        }
    }
    let _e262 = col_1;
    return _e262;
}

fn pv_main() {
    var uv_1: vec2<f32>;
    var p_20: vec2<f32>;
    var c_2: vec3<f32>;
    var d_6: f32;

    let _e43 = uvScreen_1;
    let _e44 = aspect;
    uv_1 = (_e43 * vec2<f32>(_e44, 1f));
    let _e49 = uv_1;
    let _e51 = scale_2;
    p_20 = (_e49 / vec2(max(0.15f, _e51)));
    let _e56 = uv_1;
    let _e57 = stars(_e56);
    c_2 = _e57;
    let _e59 = beacon;
    if (_e59.w > 0.0001f) {
        {
            let _e63 = uv_1;
            let _e64 = beacon;
            d_6 = length((_e63 - _e64.xy));
            let _e69 = c_2;
            let _e70 = uv_1;
            let _e71 = beacon;
            let _e74 = beacon;
            let _e80 = glare((_e70 - _e71.xy), _e74.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_2 = (_e69 + _e80);
            let _e82 = c_2;
            let _e90 = d_6;
            let _e92 = beacon;
            let _e99 = beacon;
            c_2 = (_e82 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e90 / max(0.0001f, _e92.z))))) * _e99.w));
        }
    }
    let _e103 = p_20;
    let _e104 = c_2;
    let _e105 = solarScene(_e103, _e104);
    c_2 = _e105;
    let _e106 = c_2;
    let _e107 = pv_fragCoord;
    let _e109 = rng(_e107.xy);
    c_2 = (_e106 + vec3(((_e109.w - 0.5f) / 295f)));
    let _e117 = c_2;
    let _e120 = max(_e117, vec3(0f));
    pv_fragColor = vec4<f32>(_e120.x, _e120.y, _e120.z, 1f);
    return;
}

fn main_1() {
    let _e43 = pv_uniforms;
    aspect = _e43.pv_aspect;
    let _e45 = pv_uniforms;
    scale_2 = _e45.pv_scale;
    let _e47 = pv_uniforms;
    t_3 = _e47.pv_t;
    let _e49 = pv_uniforms;
    phase_2 = _e49.pv_phase;
    let _e51 = pv_uniforms;
    quality = _e51.pv_quality;
    let _e53 = pv_uniforms;
    other = _e53.pv_other;
    let _e55 = pv_uniforms;
    quiet = _e55.pv_quiet;
    let _e57 = pv_uniforms;
    orbit = _e57.pv_orbit;
    let _e59 = pv_uniforms;
    beacon = _e59.pv_beacon;
    let _e61 = pv_uniforms;
    solActivity = _e61.pv_solActivity;
    let _e63 = pv_uniforms;
    solPhase = _e63.pv_solPhase;
    let _e65 = pv_uniforms;
    gpuViewportSize = _e65.pv_gpuViewportSize;
    let _e68 = gl_FragCoord_1;
    let _e70 = gpuViewportSize;
    let _e72 = gl_FragCoord_1;
    let _e75 = gl_FragCoord_1;
    let _e76 = _e75.zw;
    pv_fragCoord = vec4<f32>(_e68.x, (_e70.y - _e72.y), _e76.x, _e76.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uvScreen_1 = uvScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e66 = pv_fragColor;
    return FragmentOutput(_e66);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`aspect`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`t`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`quality`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`other`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`orbit`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`beacon`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:80,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:96,textures:[{name:`solNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};