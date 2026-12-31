var e={label:`event-supernova`,vertex:`struct PeriluneUniforms {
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

fn spinShell(n: vec3<f32>, pitch: f32, yaw: f32) -> vec3<f32> {
    var n_1: vec3<f32>;
    var pitch_1: f32;
    var yaw_1: f32;

    n_1 = n;
    pitch_1 = pitch;
    yaw_1 = yaw;
    let _e48 = n_1;
    let _e50 = pitch_1;
    let _e51 = turn(_e50);
    let _e52 = n_1;
    let _e54 = (_e51 * _e52.yz);
    n_1.y = _e54.x;
    n_1.z = _e54.y;
    let _e59 = n_1;
    let _e61 = yaw_1;
    let _e62 = turn(_e61);
    let _e63 = n_1;
    let _e65 = (_e62 * _e63.xz);
    n_1.x = _e65.x;
    n_1.z = _e65.y;
    let _e70 = n_1;
    return _e70;
}

fn shell(p_14: vec2<f32>, age: f32, pitch_2: f32, yaw_2: f32, merger: bool) -> vec3<f32> {
    var p_15: vec2<f32>;
    var age_1: f32;
    var pitch_3: f32;
    var yaw_3: f32;
    var merger_1: bool;
    var rad: f32;
    var col_1: vec3<f32> = vec3(0f);
    var r_1: f32;
    var origin: vec3<f32>;
    var ray: vec3<f32>;
    var i: i32 = 0i;
    var f_2: f32;
    var size: f32;
    var z: f32;
    var n_2: vec3<f32>;
    var q_1: vec3<f32>;
    var folds: f32;
    var pile: f32;
    var streaks: vec3<f32>;
    var grit: f32;
    var den: f32;
    var edge: f32;
    var shock: f32;
    var thread: f32;
    var ridge: f32;
    var alpha: f32;
    var region: f32;
    var hot: vec3<f32>;
    var warm: vec3<f32>;
    var tint_1: vec3<f32>;
    var polar: f32;
    var red: f32;
    var glow: f32;
    var expel: f32;
    var visibility: f32;

    p_15 = p_14;
    age_1 = age;
    pitch_3 = pitch_2;
    yaw_3 = yaw_2;
    merger_1 = merger;
    let _e52 = p_15;
    rad = length(_e52);
    let _e55 = rad;
    if (_e55 > 1.47f) {
        return vec3(0f);
    }
    let _e63 = rad;
    r_1 = (_e63 + 0.001f);
    let _e67 = p_15;
    let _e72 = pitch_3;
    let _e73 = yaw_3;
    let _e74 = spinShell(vec3<f32>(_e67.x, _e67.y, 0f), _e72, _e73);
    origin = _e74;
    let _e80 = pitch_3;
    let _e81 = yaw_3;
    let _e82 = spinShell(vec3<f32>(0f, 0f, 1f), _e80, _e81);
    ray = _e82;
    loop {
        let _e86 = i;
        if !((_e86 < 8i)) {
            break;
        }
        {
            let _e93 = i;
            f_2 = (f32(_e93) / 7f);
            let _e100 = f_2;
            size = (0.195f + (0.99f * pow(_e100, 0.72f)));
            let _e106 = r_1;
            let _e107 = size;
            if (_e106 > _e107) {
                continue;
            }
            let _e110 = size;
            let _e111 = size;
            let _e113 = r_1;
            let _e114 = r_1;
            z = sqrt(max(0f, ((_e110 * _e111) - (_e113 * _e114))));
            let _e120 = origin;
            let _e121 = ray;
            let _e122 = z;
            let _e124 = i;
            let _e125 = f32(_e124);
            let _e137 = size;
            n_2 = ((_e120 + ((_e121 * _e122) * (((_e125 - (floor((_e125 / 2f)) * 2f)) * 2f) - 1f))) / vec3(_e137));
            let _e141 = n_2;
            let _e147 = f_2;
            q_1 = ((_e141 * vec3<f32>(1f, 0.94f, 1f)) + vec3((_e147 * 0.032f)));
            let _e153 = q_1;
            let _e155 = age_1;
            let _e159 = n_2;
            let _e163 = turn(((_e155 * 0.18f) + (0.26f * _e159.y)));
            let _e164 = q_1;
            let _e166 = (_e163 * _e164.xz);
            q_1.x = _e166.x;
            q_1.z = _e166.y;
            let _e171 = q_1;
            let _e174 = f_2;
            let _e179 = fog(((_e171 * 3.1f) + vec3((_e174 * 1.35f))));
            folds = _e179;
            let _e181 = q_1;
            let _e184 = folds;
            let _e192 = fog((((_e181 * 8.6f) + vec3((_e184 * 3.6f))) + vec3(37.8f)));
            pile = _e192;
            let _e194 = q_1;
            let _e197 = folds;
            let _e201 = pile;
            let _e204 = folds;
            let _e207 = pile;
            streaks = ((_e194 * (13f + (9f * _e197))) + vec3<f32>((_e201 * 4.9f), (_e204 * 1.8f), (_e207 * 3.7f)));
            let _e213 = streaks;
            let _e214 = f_2;
            let _e217 = fog((_e213 + vec3(_e214)));
            grit = _e217;
            let _e220 = folds;
            let _e223 = pile;
            let _e227 = grit;
            den = (((0.2f * _e220) + (0.41f * _e223)) + (0.39f * _e227));
            let _e233 = den;
            edge = smoothstep(0.35f, 0.68f, _e233);
            let _e238 = den;
            let _e242 = q_1;
            let _e246 = folds;
            shock = exp((-19f * abs(((_e238 - 0.58f) - (0.053f * sin(((_e242.y * 13f) + (_e246 * 5f))))))));
            let _e259 = grit;
            let _e263 = pile;
            thread = exp((-81f * abs(((_e259 - 0.84f) + (0.53f * _e263)))));
            let _e272 = pile;
            let _e276 = folds;
            ridge = exp((-20f * abs(((_e272 - 0.41f) + (0.11f * (_e276 - 0.5f))))));
            let _e287 = edge;
            let _e289 = edge;
            let _e292 = shock;
            let _e296 = thread;
            let _e300 = ridge;
            alpha = max(0.045f, (((((0.65f * _e287) * _e289) + (0.41f * _e292)) + (0.54f * _e296)) + (0.24f * _e300)));
            let _e306 = folds;
            let _e309 = pile;
            region = ((0.72f * _e306) + (0.28f * _e309));
            let _e323 = region;
            hot = mix(vec3<f32>(0.073f, 0.151f, 0.37f), vec3<f32>(0.146f, 0.72f, 0.95f), vec3(smoothstep(0.21f, 0.57f, _e323)));
            let _e338 = pile;
            warm = mix(vec3<f32>(0.42f, 0.083f, 0.045f), vec3<f32>(1.37f, 0.68f, 0.28f), vec3(smoothstep(0.27f, 0.75f, _e338)));
            let _e343 = hot;
            let _e344 = warm;
            let _e347 = region;
            let _e349 = f_2;
            tint_1 = mix(_e343, _e344, vec3(smoothstep(0.37f, 0.69f, (_e347 + (0.29f * (_e349 - 0.4f))))));
            let _e358 = merger_1;
            if _e358 {
                {
                    let _e359 = n_2;
                    polar = abs(_e359.y);
                    let _e366 = polar;
                    red = smoothstep(0.14f, 0.66f, (0.82f - _e366));
                    let _e378 = red;
                    tint_1 = mix(vec3<f32>(0.21f, 0.55f, 1.52f), vec3<f32>(1.42f, 0.34f, 0.125f), vec3(_e378));
                    let _e381 = alpha;
                    let _e384 = n_2;
                    alpha = (_e381 * (0.63f + (0.67f * abs(_e384.y))));
                }
            }
            let _e392 = f_2;
            let _e393 = sat(_e392);
            let _e399 = r_1;
            let _e400 = size;
            glow = ((0.52f + (0.48f * _e393)) * smoothstep(0f, 0.39f, (1f - (_e399 / _e400))));
            let _e409 = size;
            let _e411 = pile;
            let _e417 = folds;
            expel = (1f - smoothstep(0.72f, 1.17f, ((_e409 - (0.46f * (_e411 - 0.5f))) - (0.38f * (_e417 - 0.5f)))));
            let _e429 = den;
            visibility = (0.46f + (0.64f * smoothstep(0.36f, 0.88f, _e429)));
            let _e434 = col_1;
            let _e435 = tint_1;
            let _e436 = alpha;
            let _e438 = visibility;
            let _e442 = glow;
            let _e446 = expel;
            col_1 = (_e434 + ((((_e435 * _e436) * _e438) * (0.2f + (0.67f * _e442))) * _e446));
        }
        continuing {
            let _e90 = i;
            i = (_e90 + 1i);
        }
    }
    let _e449 = col_1;
    return _e449;
}

fn collapse(p_16: vec2<f32>, bg: vec3<f32>) -> vec3<f32> {
    var p_17: vec2<f32>;
    var bg_1: vec3<f32>;
    var age_2: f32;
    var r_2: f32;
    var fade: f32;
    var pulse: f32;
    var ang: f32;
    var c_1: vec3<f32>;
    var R: f32;
    var normal: vec3<f32>;
    var f_3: f32;
    var white: f32;
    var star: vec3<f32>;
    var volume: f32;
    var R_1: f32;
    var q_2: vec2<f32>;
    var neb: vec3<f32>;
    var band: f32;
    var shock_1: f32;

    p_17 = p_16;
    bg_1 = bg;
    let _e46 = p_17;
    let _e49 = other;
    p_17 = (_e46 / vec2(mix(1f, 1.61f, _e49)));
    let _e53 = phase;
    let _e56 = sat((_e53 / 0.814f));
    age_2 = _e56;
    let _e58 = p_17;
    r_2 = length(_e58);
    let _e65 = phase;
    fade = (1f - smoothstep(-0.012f, 0.077f, _e65));
    let _e69 = phase;
    let _e76 = quiet;
    pulse = (exp((-(abs(_e69)) * 17f)) * (1f - (_e76 * 0.84f)));
    let _e82 = p_17;
    let _e84 = p_17;
    ang = atan2(_e82.y, (_e84.x + 0.00001f));
    let _e90 = bg_1;
    let _e95 = r_2;
    c_1 = (_e90 + (vec3<f32>(0.124f, 0.021f, 0.017f) * exp((-(_e95) * 1.49f))));
    let _e103 = fade;
    if (_e103 > 0f) {
        {
            let _e112 = phase;
            R = (0.41f * (1f - (0.72f * smoothstep(-0.011f, 0.086f, _e112))));
            let _e118 = r_2;
            let _e119 = R;
            if (_e118 < _e119) {
                {
                    let _e121 = p_17;
                    let _e122 = R;
                    let _e124 = (_e121 / vec2(_e122));
                    let _e127 = r_2;
                    let _e128 = r_2;
                    let _e130 = R;
                    let _e131 = R;
                    normal = vec3<f32>(_e124.x, _e124.y, sqrt(max(0f, (1f - ((_e127 * _e128) / (_e130 * _e131))))));
                    let _e141 = normal;
                    let _e143 = orbit;
                    let _e146 = orbit;
                    let _e148 = t;
                    let _e152 = spinShell(_e141, (0.17f + _e143.y), (_e146.x + (_e148 * 0.64f)));
                    normal = _e152;
                    let _e153 = normal;
                    let _e156 = t;
                    let _e159 = fog(((_e153 * 5.3f) + vec3(_e156)));
                    f_3 = _e159;
                    let _e161 = normal;
                    let _e164 = f_3;
                    let _e169 = t;
                    let _e174 = fog((((_e161 * 21.6f) + vec3((_e164 * 4.2f))) + vec3((_e169 * 1.6f))));
                    let _e176 = normal;
                    let _e179 = value3_((_e176 * 151f));
                    white = (_e174 + (0.25f * _e179));
                    let _e192 = white;
                    let _e195 = f_3;
                    let _e200 = sat((((0.96f * _e192) + (0.49f * _e195)) - 0.3f));
                    star = mix(vec3<f32>(0.49f, 0.04f, 0.012f), vec3<f32>(1.39f, 0.65f, 0.227f), vec3(_e200));
                    let _e204 = c_1;
                    let _e205 = star;
                    let _e210 = r_2;
                    let _e211 = R;
                    let _e219 = fade;
                    c_1 = mix(_e204, (_e205 * (0.68f + (0.46f * sqrt(max(0f, (1f - (_e210 / _e211))))))), vec3(_e219));
                }
            }
            let _e222 = ang;
            let _e225 = r_2;
            let _e228 = t;
            let _e233 = field(vec2<f32>((_e222 * 13f), ((_e225 * 8f) - (_e228 * 2f))));
            volume = _e233;
            let _e235 = c_1;
            let _e242 = r_2;
            let _e243 = R;
            let _e249 = fade;
            let _e253 = volume;
            let _e255 = volume;
            c_1 = (_e235 + (((vec3<f32>(1.32f, 0.37f, 0.09f) * exp((-12f * abs((_e242 - _e243))))) * _e249) * (0.2f + ((1.6f * _e253) * _e255))));
        }
    }
    let _e260 = phase;
    if (_e260 > 0f) {
        {
            let _e265 = age_2;
            R_1 = (0.29f + (0.88f * pow(_e265, 0.57f)));
            let _e271 = p_17;
            let _e272 = R_1;
            q_2 = (_e271 / vec2(_e272));
            let _e276 = q_2;
            let _e277 = age_2;
            let _e278 = orbit;
            let _e282 = orbit;
            let _e287 = shell(_e276, _e277, (_e278.y + 0.23f), (_e282.x + 0.32f), false);
            neb = _e287;
            let _e289 = ang;
            let _e294 = q_2;
            let _e298 = phase;
            let _e301 = field(vec2<f32>(((_e289 * 7f) + 0.4f), ((length(_e294) * 23f) - _e298)));
            band = _e301;
            let _e305 = q_2;
            let _e310 = band;
            shock_1 = exp((-28f * abs(((length(_e305) - 0.92f) - (0.1f * _e310)))));
            let _e317 = c_1;
            let _e318 = neb;
            let _e321 = age_2;
            let _e324 = sat((_e321 * 4f));
            let _e330 = age_2;
            c_1 = (_e317 + ((_e318 * (0.69f + (0.3f * _e324))) * smoothstep(0f, 0.18f, _e330)));
            let _e334 = c_1;
            let _e339 = shock_1;
            let _e343 = band;
            let _e345 = band;
            let _e351 = age_2;
            c_1 = (_e334 + (((vec3<f32>(0.25f, 0.55f, 1.31f) * _e339) * (0.05f + ((0.19f * _e343) * _e345))) * smoothstep(0f, 0.42f, _e351)));
            let _e355 = c_1;
            let _e356 = p_17;
            let _e362 = glare(_e356, 0.72f, vec3<f32>(0.64f, 0.83f, 1f));
            c_1 = (_e355 + _e362);
            let _e364 = c_1;
            let _e369 = r_2;
            c_1 = (_e364 + (vec3<f32>(0.185f, 0.24f, 0.47f) * exp((-(_e369) * 3f))));
        }
    }
    let _e376 = c_1;
    let _e377 = p_17;
    let _e378 = pulse;
    let _e385 = glare(_e377, (_e378 * 3.5f), vec3<f32>(0.85f, 0.96f, 1.12f));
    c_1 = (_e376 + _e385);
    let _e387 = c_1;
    let _e392 = pulse;
    let _e394 = r_2;
    let _e399 = phase;
    c_1 = (_e387 + ((vec3<f32>(0.84f, 0.9f, 1f) * _e392) * exp((-(_e394) * (2.5f + (17f * max(0f, _e399)))))));
    let _e407 = c_1;
    return _e407;
}

fn merger_2(p_18: vec2<f32>, bg_2: vec3<f32>) -> vec3<f32> {
    var p_19: vec2<f32>;
    var bg_3: vec3<f32>;
    var tilt: f32;
    var sky: vec2<f32>;
    var age_3: f32;
    var fade_1: f32;
    var angle: f32;
    var d_3: f32;
    var rad_1: f32;
    var phi: f32;
    var c_2: vec3<f32>;
    var curl: f32;
    var ripples: f32;
    var j: i32 = 0i;
    var w: f32;
    var xy: vec2<f32>;
    var r_3: f32;
    var local: vec3<f32>;
    var hue: vec3<f32>;
    var q_3: vec2<f32>;
    var ring: f32;
    var f_4: f32;
    var arc: f32;
    var k_1: f32;
    var R_2: f32;
    var q_4: vec2<f32>;
    var eject: vec3<f32>;
    var x: f32;
    var y: f32;
    var h: f32;
    var noise: f32;
    var width: f32;
    var beam: f32;
    var jet: f32;
    var pulse_1: f32;

    p_19 = p_18;
    bg_3 = bg_2;
    let _e47 = orbit;
    let _e51 = other;
    tilt = clamp(((0.17f + _e47.y) + (1.19f * _e51)), -1.47f, 1.47f);
    let _e60 = orbit;
    let _e65 = turn((0.28f + (_e60.x * 0.42f)));
    let _e66 = p_19;
    sky = (_e65 * _e66);
    let _e69 = phase;
    age_3 = _e69;
    let _e74 = age_3;
    fade_1 = (1f - smoothstep(0f, 0.017f, _e74));
    let _e81 = age_3;
    let _e85 = sat((-(_e81) / 0.42f));
    angle = (6.28318f * (4.22f - (4.22f * pow(_e85, 0.625f))));
    let _e93 = age_3;
    let _e97 = sat((-(_e93) / 0.42f));
    d_3 = (0.45f * pow(_e97, 0.25f));
    let _e102 = sky;
    rad_1 = length(_e102);
    let _e105 = sky;
    let _e107 = sky;
    phi = atan2(_e105.y, (_e107.x + 0.00001f));
    let _e113 = bg_3;
    c_2 = _e113;
    let _e115 = age_3;
    if (_e115 < 0.017f) {
        {
            let _e118 = angle;
            let _e121 = rad_1;
            let _e125 = phi;
            curl = (((_e118 * 2f) - (_e121 * 15f)) - (_e125 * 2f));
            let _e132 = curl;
            let _e136 = sat((0.47f + (0.53f * cos(_e132))));
            let _e139 = rad_1;
            ripples = (pow(_e136, 16f) * exp((-(_e139) * 1.9f)));
            let _e146 = c_2;
            let _e151 = ripples;
            let _e153 = fade_1;
            c_2 = (_e146 + (((vec3<f32>(0.19f, 0.28f, 0.61f) * _e151) * _e153) * 0.34f));
            loop {
                let _e160 = j;
                if !((_e160 < 2i)) {
                    break;
                }
                {
                    let _e167 = angle;
                    let _e168 = j;
                    let _e173 = orbit;
                    w = ((_e167 + (f32(_e168) * 3.141593f)) + _e173.x);
                    let _e177 = d_3;
                    let _e178 = w;
                    let _e180 = w;
                    let _e182 = tilt;
                    xy = (_e177 * vec2<f32>(cos(_e178), (sin(_e180) * sin(_e182))));
                    let _e188 = sky;
                    let _e189 = xy;
                    r_3 = length((_e188 - _e189));
                    let _e193 = j;
                    if (_e193 == 0i) {
                        local = vec3<f32>(0.35f, 0.59f, 1.05f);
                    } else {
                        local = vec3<f32>(0.83f, 0.57f, 1.04f);
                    }
                    let _e205 = local;
                    hue = _e205;
                    let _e207 = sky;
                    let _e208 = xy;
                    q_3 = ((_e207 - _e208) / vec2(0.083f));
                    let _e214 = r_3;
                    ring = abs((_e214 - 0.087f));
                    let _e219 = q_3;
                    let _e222 = t;
                    let _e227 = field(((_e219 * 2f) + vec2((_e222 * 7.7f))));
                    f_4 = _e227;
                    let _e229 = c_2;
                    let _e230 = fade_1;
                    let _e231 = hue;
                    let _e234 = ring;
                    let _e239 = f_4;
                    let _e242 = sky;
                    let _e243 = xy;
                    let _e246 = hue;
                    let _e247 = glare((_e242 - _e243), 1.1f, _e246);
                    c_2 = (_e229 + (_e230 * (((_e231 * exp((-28f * _e234))) * (0.22f + _e239)) + _e247)));
                    let _e251 = c_2;
                    let _e259 = r_3;
                    let _e263 = fade_1;
                    c_2 = (_e251 + ((vec3<f32>(1.04f, 1.03f, 1.24f) * (1f - smoothstep(0.067f, 0.084f, _e259))) * _e263));
                    let _e266 = q_3;
                    let _e268 = q_3;
                    arc = atan2(_e266.y, (_e268.x + 0.000001f));
                    let _e274 = c_2;
                    let _e275 = hue;
                    let _e280 = r_3;
                    let _e286 = r_3;
                    let _e289 = arc;
                    let _e294 = t;
                    let _e301 = sat((0.5f + (0.5f * cos((((_e286 * 69f) + sin((_e289 * 4f))) - (_e294 * 33f))))));
                    c_2 = (_e274 + (((_e275 * 0.12f) * exp((-4.4f * _e280))) * pow(_e301, 6f)));
                }
                continuing {
                    let _e164 = j;
                    j = (_e164 + 1i);
                }
            }
        }
    }
    let _e306 = age_3;
    if (_e306 > 0f) {
        {
            let _e309 = age_3;
            k_1 = (_e309 / 0.58f);
            let _e314 = k_1;
            R_2 = (0.17f + (pow(_e314, 0.64f) * 1.01f));
            let _e321 = sky;
            let _e322 = R_2;
            q_4 = (_e321 / vec2(_e322));
            let _e326 = q_4;
            let _e327 = k_1;
            let _e328 = tilt;
            let _e329 = orbit;
            let _e332 = shell(_e326, _e327, _e328, _e329.x, true);
            eject = _e332;
            let _e334 = c_2;
            let _e335 = eject;
            let _e338 = k_1;
            let _e343 = k_1;
            c_2 = (_e334 + ((_e335 * smoothstep(0f, 0.085f, _e338)) * (0.97f - (0.19f * _e343))));
            let _e348 = sky;
            x = abs(_e348.x);
            let _e352 = sky;
            y = abs(_e352.y);
            let _e356 = tilt;
            h = cos(_e356);
            let _e359 = sky;
            let _e363 = sky;
            let _e367 = sky;
            let _e370 = k_1;
            let _e376 = field(vec2<f32>((_e359.x * 17f), ((_e363.y * 5f) - ((sign(_e367.y) * _e370) * 11f))));
            noise = _e376;
            let _e381 = k_1;
            let _e384 = y;
            let _e387 = h;
            width = (0.021f + (((0.072f + (0.073f * _e381)) * _e384) / (0.26f + _e387)));
            let _e394 = x;
            let _e396 = x;
            let _e398 = width;
            let _e399 = width;
            let _e404 = noise;
            let _e411 = y;
            let _e414 = h;
            beam = ((exp((((-1.61f * _e394) * _e396) / (_e398 * _e399))) * (0.2f + (_e404 * 1.33f))) * exp(((-1.97f * _e411) / (0.16f + _e414))));
            let _e420 = beam;
            let _e423 = noise;
            let _e430 = k_1;
            jet = ((_e420 * (0.9f + (0.3f * _e423))) * (1f - smoothstep(0.15f, 1f, _e430)));
            let _e435 = c_2;
            let _e440 = jet;
            c_2 = (_e435 + ((vec3<f32>(0.37f, 0.68f, 1.53f) * _e440) * 2.1f));
            let _e445 = c_2;
            let _e446 = sky;
            let _e452 = glare(_e446, 0.64f, vec3<f32>(0.77f, 0.85f, 1.43f));
            c_2 = (_e445 + _e452);
            let _e454 = c_2;
            let _e459 = rad_1;
            let _e467 = noise;
            c_2 = (_e454 + ((vec3<f32>(0.34f, 0.45f, 1.03f) * exp((-(_e459) * 3.6f))) * (0.9f + (0.21f * _e467))));
        }
    }
    let _e472 = age_3;
    let _e479 = quiet;
    pulse_1 = (exp((-(abs(_e472)) * 24f)) * (1f - (_e479 * 0.87f)));
    let _e485 = c_2;
    let _e486 = p_19;
    let _e487 = pulse_1;
    let _e494 = glare(_e486, (_e487 * 2.9f), vec3<f32>(0.92f, 0.84f, 1.12f));
    let _e500 = pulse_1;
    let _e502 = rad_1;
    return ((_e485 + _e494) + ((vec3<f32>(0.66f, 0.79f, 0.99f) * _e500) * exp((-(_e502) * 1.8f))));
}

fn pv_main() {
    var uv_1: vec2<f32>;
    var p_20: vec2<f32>;
    var c_3: vec3<f32>;
    var d_4: f32;

    let _e42 = uvScreen_1;
    let _e43 = aspect;
    uv_1 = (_e42 * vec2<f32>(_e43, 1f));
    let _e48 = uv_1;
    let _e50 = scale_2;
    p_20 = (_e48 / vec2(max(0.15f, _e50)));
    let _e55 = uv_1;
    let _e56 = stars(_e55);
    c_3 = _e56;
    let _e58 = beacon;
    if (_e58.w > 0.0001f) {
        {
            let _e62 = uv_1;
            let _e63 = beacon;
            d_4 = length((_e62 - _e63.xy));
            let _e68 = c_3;
            let _e69 = uv_1;
            let _e70 = beacon;
            let _e73 = beacon;
            let _e79 = glare((_e69 - _e70.xy), _e73.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_3 = (_e68 + _e79);
            let _e81 = c_3;
            let _e89 = d_4;
            let _e91 = beacon;
            let _e98 = beacon;
            c_3 = (_e81 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e89 / max(0.0001f, _e91.z))))) * _e98.w));
        }
    }
    let _e102 = p_20;
    let _e103 = c_3;
    let _e104 = collapse(_e102, _e103);
    c_3 = _e104;
    let _e105 = c_3;
    let _e106 = pv_fragCoord;
    let _e108 = rng(_e106.xy);
    c_3 = (_e105 + vec3(((_e108.w - 0.5f) / 295f)));
    let _e116 = c_3;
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