var e={label:`event-meteors`,vertex:`struct PeriluneUniforms {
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

fn meteorShower(p_14: vec2<f32>, bg: vec3<f32>) -> vec3<f32> {
    var p_15: vec2<f32>;
    var bg_1: vec3<f32>;
    var zoom: f32;
    var horizon: f32;
    var high: f32;
    var earth: vec2<f32>;
    var r_1: f32;
    var az: f32;
    var c_1: vec3<f32>;
    var haze: f32;
    var q_1: vec2<f32>;
    var terrain: f32;
    var cloud: f32;
    var ground: vec3<f32>;
    var lights: f32;
    var radiant: vec2<f32>;
    var intensity: f32;
    var front: f32;
    var u: f32;
    var i: i32 = 0i;
    var id: f32;
    var n: f32;
    var a_6: vec4<f32>;
    var f_2: f32;
    var theta: f32;
    var dir: vec2<f32>;
    var d_3: vec2<f32>;
    var along: f32;
    var across: f32;
    var head: f32;
    var span: f32;
    var dist: f32;
    var line: f32;
    var drop: f32;
    var power_2: f32;
    var width: f32;
    var streak: f32;
    var color_2: vec3<f32>;
    var tail: f32;

    p_15 = p_14;
    bg_1 = bg;
    let _e46 = orbit;
    let _e50 = turn((_e46.x * 0.35f));
    let _e51 = p_15;
    let _e53 = orbit;
    let _e56 = orbit;
    p_15 = ((_e50 * _e51) + (vec2<f32>(-(_e53.x), _e56.y) * 0.41f));
    let _e63 = other;
    zoom = (1f - (_e63 * 0.12f));
    let _e71 = p_15;
    let _e74 = p_15;
    let _e79 = other;
    horizon = ((-0.39f - ((0.16f * _e71.x) * _e74.x)) - (1.07f * _e79));
    let _e83 = p_15;
    let _e85 = horizon;
    high = (_e83.y - _e85);
    let _e88 = p_15;
    let _e90 = p_15;
    let _e94 = other;
    earth = vec2<f32>(_e88.x, ((_e90.y + 3.46f) + (_e94 * 1.07f)));
    let _e100 = earth;
    r_1 = length(_e100);
    let _e103 = earth;
    let _e105 = earth;
    az = atan2(_e103.y, (_e105.x + 0.0001f));
    let _e111 = bg_1;
    c_1 = _e111;
    let _e114 = high;
    haze = exp((-(max(0f, _e114)) * 4.7f));
    let _e121 = c_1;
    let _e126 = haze;
    c_1 = (_e121 + (vec3<f32>(0.029f, 0.095f, 0.23f) * _e126));
    let _e129 = c_1;
    let _e134 = high;
    c_1 = (_e129 + (vec3<f32>(0.24f, 0.17f, 0.091f) * exp((-(abs(_e134)) * 10f))));
    let _e142 = c_1;
    let _e147 = high;
    c_1 = (_e142 + (vec3<f32>(0.32f, 0.68f, 0.97f) * exp((-(abs((_e147 - 0.017f))) * 71f))));
    let _e157 = high;
    if (_e157 < 0f) {
        {
            let _e160 = az;
            let _e163 = high;
            q_1 = vec2<f32>((_e160 * 12f), (sqrt(-(_e163)) * 3.2f));
            let _e170 = q_1;
            let _e174 = field((_e170 + vec2(13f)));
            terrain = _e174;
            let _e176 = q_1;
            let _e179 = terrain;
            let _e184 = field(((_e176 * 3.5f) + vec2((_e179 * 3f))));
            cloud = _e184;
            let _e190 = terrain;
            let _e193 = sat((_e190 - 0.25f));
            ground = (vec3<f32>(0.013f, 0.029f, 0.063f) + (pow(_e193, 2f) * vec3<f32>(0.12f, 0.22f, 0.33f)));
            let _e204 = terrain;
            let _e208 = sat((2.42f * (_e204 - 0.43f)));
            let _e211 = q_1;
            let _e214 = grain((_e211 * 91f));
            lights = (pow(_e208, 2f) * pow(_e214, 7f));
            let _e219 = ground;
            let _e224 = lights;
            ground = (_e219 + (vec3<f32>(0.85f, 0.47f, 0.165f) * _e224));
            let _e227 = ground;
            let _e232 = cloud;
            ground = (_e227 + (vec3<f32>(0.11f, 0.137f, 0.16f) * pow(_e232, 3f)));
            let _e237 = c_1;
            let _e238 = ground;
            let _e241 = high;
            c_1 = mix(_e237, _e238, vec3(smoothstep(0f, 0.09f, -(_e241))));
        }
    }
    let _e252 = other;
    radiant = (vec2<f32>(0.29f, 0.64f) - (vec2<f32>(0.31f, 0.55f) * _e252));
    let _e260 = phase;
    let _e262 = phase;
    intensity = (0.4f + (0.6f * exp(((-7f * _e260) * _e262))));
    let _e270 = high;
    front = smoothstep(0f, 0.18f, _e270);
    let _e273 = t;
    u = (_e273 * 19f);
    loop {
        let _e279 = i;
        if !((_e279 < 21i)) {
            break;
        }
        {
            let _e286 = i;
            id = f32(_e286);
            let _e289 = u;
            let _e292 = id;
            n = ((_e289 * 0.74f) + (_e292 * 0.718f));
            let _e297 = id;
            let _e300 = n;
            let _e307 = rng(vec2<f32>((_e297 * 4.14f), ((floor(_e300) * 9.1f) + 37f)));
            a_6 = _e307;
            let _e309 = n;
            f_2 = fract(_e309);
            let _e312 = a_6;
            theta = (_e312.x * 6.283185f);
            let _e317 = other;
            if (_e317 < 0.5f) {
                let _e321 = a_6;
                theta = (3.14f + (_e321.x * 3.14f));
            }
            let _e326 = theta;
            let _e328 = theta;
            dir = vec2<f32>(cos(_e326), sin(_e328));
            let _e332 = p_15;
            let _e333 = radiant;
            d_3 = (_e332 - _e333);
            let _e336 = d_3;
            let _e337 = dir;
            along = dot(_e336, _e337);
            let _e340 = d_3;
            let _e341 = dir;
            let _e344 = dir;
            across = dot(_e340, vec2<f32>(-(_e341.y), _e344.x));
            let _e350 = a_6;
            let _e355 = f_2;
            let _e358 = a_6;
            head = ((0.081f + (_e350.y * 1.17f)) + (_e355 * (0.36f + (0.92f * _e358.z))));
            let _e367 = a_6;
            span = (0.086f + (0.47f * _e367.z));
            let _e372 = across;
            let _e373 = along;
            let _e374 = head;
            dist = length(vec2<f32>(_e372, (_e373 - _e374)));
            let _e380 = head;
            let _e381 = along;
            line = max(0f, (_e380 - _e381));
            let _e387 = f_2;
            let _e392 = f_2;
            drop = (smoothstep(0f, 0.16f, _e387) * (1f - smoothstep(0.52f, 0.98f, _e392)));
            let _e398 = a_6;
            let _e400 = a_6;
            let _e404 = drop;
            let _e406 = intensity;
            power_2 = ((max(0.05f, (_e398.w * _e400.w)) * _e404) * _e406);
            let _e411 = a_6;
            width = (0.001f + (0.0015f * _e411.z));
            let _e416 = across;
            let _e419 = width;
            let _e422 = line;
            let _e426 = span;
            streak = (exp((-(abs(_e416)) / _e419)) * exp(((-(_e422) * 4f) / _e426)));
            let _e431 = streak;
            let _e435 = along;
            let _e436 = head;
            streak = (_e431 * (1f - smoothstep(0f, 0.009f, (_e435 - _e436))));
            let _e449 = a_6;
            color_2 = mix(vec3<f32>(0.37f, 0.87f, 1f), vec3<f32>(1f, 0.79f, 0.52f), vec3(_e449.z));
            let _e455 = across;
            let _e460 = line;
            let _e463 = span;
            let _e471 = along;
            let _e472 = head;
            tail = ((0.26f * exp(((-(abs(_e455)) * 121f) - ((_e460 * 8f) / _e463)))) * (1f - smoothstep(0f, 0.016f, (_e471 - _e472))));
            let _e478 = c_1;
            let _e479 = color_2;
            let _e480 = power_2;
            let _e482 = front;
            let _e485 = streak;
            let _e487 = tail;
            let _e489 = dist;
            c_1 = (_e478 + (((_e479 * _e480) * _e482) * (((3.52f * _e485) + _e487) + (exp((-(_e489) * 48f)) * 1.43f))));
            let _e499 = c_1;
            let _e504 = dist;
            let _e510 = power_2;
            let _e512 = front;
            c_1 = (_e499 + ((((vec3<f32>(1.2f, 1.52f, 1.73f) * exp((-(_e504) * 215f))) * _e510) * _e512) * 1.6f));
        }
        continuing {
            let _e283 = i;
            i = (_e283 + 1i);
        }
    }
    let _e517 = c_1;
    return _e517;
}

fn pv_main() {
    var uv_1: vec2<f32>;
    var p_16: vec2<f32>;
    var c_2: vec3<f32>;
    var d_4: f32;

    let _e42 = uvScreen_1;
    let _e43 = aspect;
    uv_1 = (_e42 * vec2<f32>(_e43, 1f));
    let _e48 = uv_1;
    let _e50 = scale_2;
    p_16 = (_e48 / vec2(max(0.15f, _e50)));
    let _e55 = uv_1;
    let _e56 = stars(_e55);
    c_2 = _e56;
    let _e58 = beacon;
    if (_e58.w > 0.0001f) {
        {
            let _e62 = uv_1;
            let _e63 = beacon;
            d_4 = length((_e62 - _e63.xy));
            let _e68 = c_2;
            let _e69 = uv_1;
            let _e70 = beacon;
            let _e73 = beacon;
            let _e79 = glare((_e69 - _e70.xy), _e73.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_2 = (_e68 + _e79);
            let _e81 = c_2;
            let _e89 = d_4;
            let _e91 = beacon;
            let _e98 = beacon;
            c_2 = (_e81 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e89 / max(0.0001f, _e91.z))))) * _e98.w));
        }
    }
    let _e102 = p_16;
    let _e103 = c_2;
    let _e104 = meteorShower(_e102, _e103);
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