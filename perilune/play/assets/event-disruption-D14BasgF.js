var e={label:`event-disruption`,vertex:`struct PeriluneUniforms {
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

var<private> aspect: f32;
var<private> scale_2: f32;
var<private> t: f32;
var<private> phase: f32;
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

fn diskTexture(d_3: vec2<f32>, age: f32) -> f32 {
    var d_4: vec2<f32>;
    var age_1: f32;
    var phi: f32;
    var r_1: f32;
    var sweep: f32;
    var q_1: vec2<f32>;
    var swell: f32;
    var curl: f32;
    var cirrus: f32;

    d_4 = d_3;
    age_1 = age;
    let _e46 = d_4;
    let _e48 = d_4;
    phi = atan2(_e46.y, (_e48.x + 0.000001f));
    let _e54 = d_4;
    r_1 = length(_e54);
    let _e57 = age_1;
    let _e61 = r_1;
    let _e62 = r_1;
    let _e64 = r_1;
    sweep = ((_e57 * 3.8f) * inverseSqrt(max(0.18f, ((_e61 * _e62) * _e64))));
    let _e70 = sweep;
    let _e71 = turn(_e70);
    let _e72 = d_4;
    q_1 = (_e71 * _e72);
    let _e75 = q_1;
    let _e78 = field((_e75 * 3.7f));
    swell = _e78;
    let _e80 = phi;
    let _e83 = sweep;
    let _e87 = r_1;
    let _e90 = swell;
    let _e95 = field(vec2<f32>(((_e80 * 3f) - (_e83 * 3f)), ((_e87 * 48f) + (_e90 * 6f))));
    curl = _e95;
    let _e97 = phi;
    let _e100 = sweep;
    let _e104 = r_1;
    let _e107 = swell;
    let _e111 = curl;
    let _e114 = field(vec2<f32>(((_e97 * 4f) - (_e100 * 5.2f)), (((_e104 * 104f) + (_e107 * 9f)) + _e111)));
    cirrus = _e114;
    let _e119 = curl;
    let _e122 = cirrus;
    let _e127 = sat((((1.16f * _e119) + (0.74f * _e122)) - 0.42f));
    let _e134 = swell;
    return ((0.24f + (0.86f * pow(_e127, 2f))) * (0.5f + (0.81f * _e134)));
}

fn disruption(uv_1: vec2<f32>, bg: vec3<f32>) -> vec3<f32> {
    var uv_2: vec2<f32>;
    var bg_1: vec3<f32>;
    var p_14: vec2<f32>;
    var angle: f32;
    var tilt: f32;
    var r_2: f32;
    var phi_1: f32;
    var horizon: f32 = 0.201f;
    var plane: vec2<f32>;
    var farSide: f32;
    var bend: vec2<f32>;
    var scene: vec2<f32>;
    var rho: f32;
    var theta: f32;
    var age_2: f32;
    var build: f32;
    var c_1: vec3<f32>;
    var swirl: f32;
    var rim: f32;
    var doppler: f32;
    var amber: vec3<f32>;
    var cool: f32;
    var glow: f32;
    var ring: f32;
    var stream: f32 = 0f;
    var head: f32;
    var len: f32;
    var dr: f32;
    var track: vec2<f32>;
    var radial: f32;
    var a_6: f32;
    var i: i32 = -1i;
    var turnAngle: f32;
    var lag: f32;
    var d_5: f32;
    var ratio: f32;
    var thick: f32;
    var dist: f32;
    var u: f32;
    var on: f32;
    var heat: f32;
    var dist_1: f32;
    var pos: vec2<f32>;
    var q_2: vec2<f32>;
    var deform: f32;
    var starSize: f32;
    var radius: f32;
    var alive: f32;
    var n: vec3<f32>;
    var cells: f32;

    uv_2 = uv_1;
    bg_1 = bg;
    let _e48 = orbit;
    let _e53 = turn((-0.23f + (_e48.x * 0.42f)));
    let _e54 = uv_2;
    let _e61 = other;
    p_14 = (_e53 * ((_e54 + vec2<f32>(0.17f, 0f)) / vec2(mix(1f, 1.21f, _e61))));
    let _e69 = other;
    let _e72 = orbit;
    angle = clamp(((0.325f + (0.68f * _e69)) + _e72.y), 0.13f, 1.35f);
    let _e79 = angle;
    tilt = sin(_e79);
    let _e82 = p_14;
    r_2 = max(length(_e82), 0.0001f);
    let _e87 = p_14;
    let _e89 = p_14;
    phi_1 = atan2(_e87.y, (_e89.x + 0.0001f));
    let _e97 = p_14;
    let _e100 = tilt;
    plane = (_e97 * vec2<f32>(1f, (1f / _e100)));
    let _e108 = p_14;
    farSide = smoothstep(-0.05f, 0.14f, _e108.y);
    let _e112 = p_14;
    let _e116 = farSide;
    let _e119 = r_2;
    let _e120 = r_2;
    bend = (_e112 * (1f - ((0.065f + (0.083f * _e116)) / (_e119 * _e120))));
    let _e126 = plane;
    let _e128 = plane;
    let _e130 = bend;
    let _e132 = tilt;
    let _e136 = p_14;
    scene = vec2<f32>(_e126.x, mix(_e128.y, (_e130.y / _e132), smoothstep(0.03f, 0.24f, _e136.y)));
    let _e142 = scene;
    rho = length(_e142);
    let _e145 = scene;
    let _e147 = scene;
    theta = atan2(_e145.y, (_e147.x + 0.00001f));
    let _e153 = phase;
    age_2 = _e153;
    let _e158 = age_2;
    build = smoothstep(-0.036f, 0.32f, _e158);
    let _e161 = uv_2;
    let _e162 = p_14;
    let _e164 = r_2;
    let _e165 = r_2;
    let _e170 = stars((_e161 - (_e162 * (0.038f / (_e164 * _e165)))));
    c_1 = _e170;
    let _e172 = scene;
    let _e173 = age_2;
    let _e174 = diskTexture(_e172, _e173);
    swirl = _e174;
    let _e178 = rho;
    let _e184 = swirl;
    let _e187 = rho;
    rim = (smoothstep(0.17f, 0.315f, _e178) * (1f - smoothstep(0.41f, (0.95f + (0.14f * _e184)), _e187)));
    let _e194 = p_14;
    let _e198 = rho;
    let _e202 = sat((0.49f - ((0.48f * _e194.x) / max(0.28f, _e198))));
    doppler = _e202;
    let _e212 = doppler;
    amber = mix(vec3<f32>(1.23f, 0.246f, 0.086f), vec3<f32>(1.61f, 0.91f, 0.53f), vec3(_e212));
    let _e219 = rho;
    cool = exp((-2.51f * max(0f, (_e219 - 0.36f))));
    let _e226 = c_1;
    let _e227 = amber;
    let _e228 = rim;
    let _e230 = swirl;
    let _e233 = build;
    let _e236 = cool;
    let _e240 = doppler;
    c_1 = (_e226 + (((((_e227 * _e228) * _e230) * (0.031f + _e233)) * _e236) * (0.61f + (1.24f * _e240))));
    let _e247 = r_2;
    let _e252 = build;
    glow = (exp((-3.9f * _e247)) * (0.27f + (0.93f * _e252)));
    let _e257 = c_1;
    let _e262 = glow;
    c_1 = (_e257 + (vec3<f32>(0.77f, 0.22f, 0.094f) * _e262));
    let _e268 = r_2;
    let _e269 = horizon;
    let _e278 = r_2;
    let _e279 = horizon;
    ring = ((0.68f * exp((-405f * abs((_e268 - _e269))))) + (0.46f * exp((-71f * abs((_e278 - _e279))))));
    let _e287 = c_1;
    let _e292 = ring;
    let _e295 = build;
    let _e301 = doppler;
    c_1 = (_e287 + (((vec3<f32>(1f, 0.51f, 0.23f) * _e292) * (0.28f + (_e295 * 0.91f))) * (0.46f + _e301)));
    let _e305 = r_2;
    let _e306 = horizon;
    if (_e305 < _e306) {
        let _e308 = c_1;
        let _e311 = r_2;
        let _e312 = horizon;
        c_1 = (_e308 * smoothstep(0.965f, 1f, (_e311 / _e312)));
    }
    let _e321 = age_2;
    head = (-0.44f + ((0.65f + (_e321 * 7.9f)) * 0.81f));
    let _e333 = age_2;
    len = (0.24f + (smoothstep(-0.18f, 0.24f, _e333) * 4.7f));
    let _e342 = age_2;
    dr = smoothstep(-0.12f, 0.34f, _e342);
    let _e345 = p_14;
    let _e349 = tilt;
    track = (_e345 * vec2<f32>(1f, (1f / max(0.47f, _e349))));
    let _e355 = track;
    radial = length(_e355);
    let _e358 = track;
    let _e360 = track;
    a_6 = atan2(_e358.y, (_e360.x + 0.000001f));
    loop {
        let _e369 = i;
        if !((_e369 <= 1i)) {
            break;
        }
        {
            let _e376 = a_6;
            let _e377 = i;
            turnAngle = (_e376 + (f32(_e377) * 6.283185f));
            let _e383 = head;
            let _e384 = turnAngle;
            lag = (_e383 - _e384);
            let _e390 = turnAngle;
            let _e401 = lag;
            d_5 = ((0.43f + (0.075f * pow(max(0f, (-(_e390) * 2.7f)), 2f))) + (0.105f * max(0f, _e401)));
            let _e406 = d_5;
            let _e408 = turnAngle;
            let _e413 = dr;
            d_5 = (_e406 + ((0.058f * sin((_e408 * 2.31f))) * _e413));
            let _e416 = lag;
            let _e417 = len;
            let _e419 = sat((_e416 / _e417));
            ratio = _e419;
            let _e424 = ratio;
            let _e429 = dr;
            thick = ((0.031f + (0.048f * (1f - _e424))) + (0.039f * _e429));
            let _e433 = radial;
            let _e434 = d_5;
            dist = abs((_e433 - _e434));
            let _e438 = dist;
            let _e440 = dist;
            let _e442 = thick;
            let _e443 = thick;
            u = exp(((-(_e438) * _e440) / (_e442 * _e443)));
            let _e451 = lag;
            let _e454 = len;
            let _e457 = len;
            let _e458 = lag;
            on = (smoothstep(-0.13f, 0.14f, _e451) * (1f - smoothstep((_e454 * 0.69f), _e457, _e458)));
            let _e463 = lag;
            let _e466 = radial;
            let _e467 = d_5;
            let _e473 = lag;
            let _e479 = age_2;
            let _e484 = field((vec2<f32>((_e463 * 2f), (((_e466 - _e467) * 47f) + (0.29f * sin((13f * _e473))))) + vec2((_e479 * 4f))));
            heat = _e484;
            let _e486 = stream;
            let _e487 = u;
            let _e491 = dist;
            let _e496 = on;
            let _e500 = heat;
            let _e502 = heat;
            stream = (_e486 + (((_e487 + (0.24f * exp((-6f * _e491)))) * _e496) * (0.24f + ((2.67f * _e500) * _e502))));
        }
        continuing {
            let _e373 = i;
            i = (_e373 + 1i);
        }
    }
    let _e507 = c_1;
    let _e510 = r_2;
    let _e512 = stream;
    let _e522 = swirl;
    let _e530 = age_2;
    let _e536 = age_2;
    c_1 = (_e507 + ((((smoothstep(0.196f, 0.209f, _e510) * _e512) * mix(vec3<f32>(1.07f, 0.42f, 0.18f), vec3<f32>(1.51f, 0.98f, 0.69f), vec3(_e522))) * smoothstep(-0.19f, -0.03f, _e530)) * (1f - smoothstep(0.51f, 0.81f, _e536))));
    let _e544 = head;
    let _e554 = head;
    let _e559 = dr;
    dist_1 = ((0.43f + (0.075f * pow(max(0f, (-(_e544) * 2.7f)), 2f))) + ((0.058f * sin((_e554 * 2.31f))) * _e559));
    let _e563 = dist_1;
    let _e564 = head;
    let _e566 = head;
    let _e569 = tilt;
    pos = (_e563 * vec2<f32>(cos(_e564), (sin(_e566) * max(0.47f, _e569))));
    let _e575 = head;
    let _e577 = turn(-(_e575));
    let _e578 = p_14;
    let _e579 = pos;
    q_2 = (_e577 * (_e578 - _e579));
    let _e586 = age_2;
    deform = smoothstep(-0.19f, 0.052f, _e586);
    let _e589 = q_2;
    let _e592 = deform;
    let _e597 = deform;
    q_2 = (_e589 * vec2<f32>((1.1f - (0.39f * _e592)), (0.92f + (0.43f * _e597))));
    let _e607 = age_2;
    starSize = (0.175f * (1f - smoothstep(-0.025f, 0.227f, _e607)));
    let _e612 = q_2;
    radius = length(_e612);
    let _e619 = age_2;
    alive = (1f - smoothstep(-0.018f, 0.17f, _e619));
    let _e623 = radius;
    let _e624 = starSize;
    if (_e623 < max(_e624, 0.0001f)) {
        {
            let _e628 = q_2;
            let _e630 = starSize;
            let _e631 = starSize;
            let _e633 = radius;
            let _e634 = radius;
            let _e643 = starSize;
            n = (vec3<f32>(_e628.x, _e628.y, sqrt(max(0f, ((_e630 * _e631) - (_e633 * _e634))))) / vec3(max(0.0001f, _e643)));
            let _e648 = n;
            let _e651 = t;
            let _e656 = fog(((_e648 * 11f) + vec3((_e651 * 9f))));
            cells = _e656;
            let _e658 = c_1;
            let _e667 = cells;
            let _e670 = alive;
            c_1 = mix(_e658, mix(vec3<f32>(1.08f, 0.45f, 0.24f), vec3<f32>(1.32f, 1.08f, 0.84f), vec3(_e667)), vec3(_e670));
        }
    }
    let _e673 = c_1;
    let _e674 = q_2;
    let _e675 = alive;
    let _e682 = glare(_e674, (_e675 * 1.23f), vec3<f32>(1f, 0.59f, 0.34f));
    c_1 = (_e673 + _e682);
    let _e684 = c_1;
    let _e691 = radius;
    let _e692 = starSize;
    let _e698 = alive;
    c_1 = (_e684 + (((vec3<f32>(1.2f, 0.43f, 0.12f) * exp((-17f * abs((_e691 - _e692))))) * _e698) * 0.61f));
    let _e703 = c_1;
    return _e703;
}

fn pv_main() {
    var uv_3: vec2<f32>;
    var p_15: vec2<f32>;
    var c_2: vec3<f32>;
    var d_6: f32;

    let _e42 = uvScreen_1;
    let _e43 = aspect;
    uv_3 = (_e42 * vec2<f32>(_e43, 1f));
    let _e48 = uv_3;
    let _e50 = scale_2;
    p_15 = (_e48 / vec2(max(0.15f, _e50)));
    let _e55 = uv_3;
    let _e56 = stars(_e55);
    c_2 = _e56;
    let _e58 = beacon;
    if (_e58.w > 0.0001f) {
        {
            let _e62 = uv_3;
            let _e63 = beacon;
            d_6 = length((_e62 - _e63.xy));
            let _e68 = c_2;
            let _e69 = uv_3;
            let _e70 = beacon;
            let _e73 = beacon;
            let _e79 = glare((_e69 - _e70.xy), _e73.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_2 = (_e68 + _e79);
            let _e81 = c_2;
            let _e89 = d_6;
            let _e91 = beacon;
            let _e98 = beacon;
            c_2 = (_e81 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e89 / max(0.0001f, _e91.z))))) * _e98.w));
        }
    }
    let _e102 = p_15;
    let _e103 = c_2;
    let _e104 = disruption(_e102, _e103);
    c_2 = _e104;
    let _e105 = c_2;
    let _e106 = pv_fragCoord;
    let _e108 = rng(_e106.xy);
    c_2 = (_e105 + vec3(((_e108.w - 0.5f) / 295f)));
    let _e116 = c_2;
    let _e119 = max(_e116, vec3(0f));
    pv_fragColor = vec4<f32>(_e119.x, _e119.y, _e119.z, 1f);
    return;
}

fn main_1() {
    let _e42 = pv_uniforms;
    aspect = _e42.pv_aspect;
    let _e44 = pv_uniforms;
    scale_2 = _e44.pv_scale;
    let _e46 = pv_uniforms;
    t = _e46.pv_t;
    let _e48 = pv_uniforms;
    phase = _e48.pv_phase;
    let _e50 = pv_uniforms;
    quality = _e50.pv_quality;
    let _e52 = pv_uniforms;
    other = _e52.pv_other;
    let _e54 = pv_uniforms;
    quiet = _e54.pv_quiet;
    let _e56 = pv_uniforms;
    orbit = _e56.pv_orbit;
    let _e58 = pv_uniforms;
    beacon = _e58.pv_beacon;
    let _e60 = pv_uniforms;
    solActivity = _e60.pv_solActivity;
    let _e62 = pv_uniforms;
    solPhase = _e62.pv_solPhase;
    let _e64 = pv_uniforms;
    gpuViewportSize = _e64.pv_gpuViewportSize;
    let _e67 = gl_FragCoord_1;
    let _e69 = gpuViewportSize;
    let _e71 = gl_FragCoord_1;
    let _e74 = gl_FragCoord_1;
    let _e75 = _e74.zw;
    pv_fragCoord = vec4<f32>(_e67.x, (_e69.y - _e71.y), _e75.x, _e75.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uvScreen_1 = uvScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e64 = pv_fragColor;
    return FragmentOutput(_e64);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`aspect`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`t`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`quality`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`other`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`orbit`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`beacon`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:80,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:96,textures:[{name:`solNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};