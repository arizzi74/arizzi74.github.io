var e={label:`deep-galaxy`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_galaxyBasis: mat3x3<f32>,
    pv_galaxyEye: vec3<f32>,
    pv_galaxyDirection: vec3<f32>,
    pv_galaxyTint: vec3<f32>,
    pv_galaxyShape: vec4<f32>,
    pv_galaxyOptics: vec4<f32>,
    pv_galaxySeed: f32,
    pv_galaxyAngular: f32,
    pv_galaxyInterior: f32,
}

struct VertexOutput {
    @location(0) vRay: vec3<f32>,
    @location(1) vScreen: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> uRight: vec3<f32>;
var<private> uUp: vec3<f32>;
var<private> uLook: vec3<f32>;
var<private> uSize: vec2<f32>;
var<private> uClip: vec4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vRay: vec3<f32>;
var<private> vScreen: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;

    let _e37 = position_1;
    let _e39 = uClip;
    let _e42 = uClip;
    p = ((_e37.xy * _e39.zw) + _e42.xy);
    let _e46 = p;
    vScreen = _e46;
    let _e47 = uLook;
    let _e48 = uRight;
    let _e49 = p;
    let _e52 = uSize;
    let _e56 = uUp;
    let _e57 = p;
    let _e60 = uSize;
    vRay = ((_e47 + ((_e48 * _e49.x) * _e52.x)) + ((_e56 * _e57.y) * _e60.y));
    let _e65 = p;
    gl_Position = vec4<f32>(_e65.x, _e65.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e38 = pv_uniforms;
    uRight = _e38.pv_uRight;
    let _e40 = pv_uniforms;
    uUp = _e40.pv_uUp;
    let _e42 = pv_uniforms;
    uLook = _e42.pv_uLook;
    let _e44 = pv_uniforms;
    uSize = _e44.pv_uSize;
    let _e46 = pv_uniforms;
    uClip = _e46.pv_uClip;
    pv_main();
    let _e49 = gl_Position;
    let _e51 = gl_Position;
    gl_Position.z = ((_e49.z + _e51.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e48 = vRay;
    let _e50 = vScreen;
    let _e52 = gl_Position;
    return VertexOutput(_e48, _e50, _e52);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_galaxyBasis: mat3x3<f32>,
    pv_galaxyEye: vec3<f32>,
    pv_galaxyDirection: vec3<f32>,
    pv_galaxyTint: vec3<f32>,
    pv_galaxyShape: vec4<f32>,
    pv_galaxyOptics: vec4<f32>,
    pv_galaxySeed: f32,
    pv_galaxyAngular: f32,
    pv_galaxyInterior: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const OLD: vec3<f32> = vec3<f32>(1f, 0.738f, 0.472f);
const YOUNG: vec3<f32> = vec3<f32>(0.374f, 0.578f, 1f);
const ION: vec3<f32> = vec3<f32>(1f, 0.127f, 0.329f);
const EXTINCTION: vec3<f32> = vec3<f32>(0.73f, 1.02f, 1.46f);
const COMPANION: vec2<f32> = vec2<f32>(-0.815f, 0.538f);
const TIDE: vec2<f32> = vec2<f32>(-0.835f, 0.551f);

var<private> galaxyBasis: mat3x3<f32>;
var<private> galaxyEye: vec3<f32>;
var<private> galaxyDirection: vec3<f32>;
var<private> galaxyTint: vec3<f32>;
var<private> galaxyShape: vec4<f32>;
var<private> galaxyOptics: vec4<f32>;
var<private> galaxySeed: f32;
var<private> galaxyAngular: f32;
var<private> galaxyInterior: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_galaxyNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_galaxyNoise_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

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

fn squared(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e50 = x_1;
    let _e51 = x_1;
    return (_e50 * _e51);
}

fn gaussian(x_2: f32) -> f32 {
    var x_3: f32;

    x_3 = x_2;
    let _e50 = x_3;
    let _e52 = x_3;
    return exp((-(_e50) * _e52));
}

fn softCap(x_4: f32) -> f32 {
    var x_5: f32;

    x_5 = x_4;
    let _e51 = x_5;
    let _e54 = x_5;
    let _e55 = x_5;
    return ((0.5f * _e51) * inverseSqrt((1f + (_e54 * _e55))));
}

fn grain(p: vec2<f32>, scale: f32, width: f32) -> vec4<f32> {
    var p_1: vec2<f32>;
    var scale_1: f32;
    var width_1: f32;
    var mip: f32;

    p_1 = p;
    scale_1 = scale;
    width_1 = width;
    let _e56 = width_1;
    let _e57 = scale_1;
    mip = max(0f, log2(max(0.001f, (_e56 * _e57))));
    let _e63 = p_1;
    let _e64 = scale_1;
    let _e72 = mip;
    let _e73 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, (((_e63 * _e64) + vec2(0.5f)) / vec2(256f)), _e72);
    return _e73;
}

fn nursery(p_2: vec2<f32>, width_2: f32, clouds: f32, veils: f32) -> f32 {
    var p_3: vec2<f32>;
    var width_3: f32;
    var clouds_1: f32;
    var veils_1: f32;
    var r: f32;
    var shell: f32;
    var core: f32;

    p_3 = p_2;
    width_3 = width_2;
    clouds_1 = clouds;
    veils_1 = veils;
    let _e56 = p_3;
    r = length(_e56);
    let _e59 = r;
    let _e60 = width_3;
    let _e63 = clouds_1;
    let _e68 = width_3;
    let _e72 = gaussian(((_e59 - (_e60 * (0.78f + (0.34f * _e63)))) / (_e68 * 0.24f)));
    shell = _e72;
    let _e74 = r;
    let _e75 = width_3;
    let _e79 = gaussian((_e74 / (_e75 * 0.32f)));
    core = _e79;
    let _e83 = veils_1;
    let _e87 = shell;
    let _e90 = core;
    let _e94 = r;
    let _e95 = width_3;
    let _e99 = gaussian((_e94 / (_e95 * 1.73f)));
    return (((0.2f + (0.98f * _e83)) * ((0.31f * _e87) + (0.17f * _e90))) * _e99);
}

fn association(p_4: vec2<f32>, width_4: f32) -> f32 {
    var p_5: vec2<f32>;
    var width_5: f32;
    var local: vec2<f32>;
    var cell: vec2<f32>;
    var data: vec4<f32>;
    var q: vec2<f32>;
    var spread: f32;
    var extent: f32;

    p_5 = p_4;
    width_5 = width_4;
    let _e52 = p_5;
    local = (_e52 * 162f);
    let _e56 = local;
    cell = floor(_e56);
    let _e59 = cell;
    let _e67 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, ((_e59 + vec2(0.5f)) / vec2(256f)), 0f);
    data = _e67;
    let _e69 = data;
    if (_e69.w < 0.933f) {
        return 0f;
    }
    let _e74 = local;
    let _e78 = data;
    q = (fract(_e74) - (vec2(0.5f) + (0.47f * (_e78.yz - vec2(0.5f)))));
    let _e90 = data;
    spread = (0.073f + (0.057f * _e90.x));
    let _e95 = spread;
    let _e96 = width_5;
    extent = length(vec2<f32>(_e95, (_e96 * 100f)));
    let _e102 = q;
    let _e103 = q;
    let _e106 = extent;
    let _e107 = extent;
    let _e111 = spread;
    let _e112 = extent;
    let _e114 = squared((_e111 / _e112));
    let _e118 = data;
    return ((exp((-(dot(_e102, _e103)) / (_e106 * _e107))) * _e114) * smoothstep(0.933f, 0.999f, _e118.w));
}

fn column(y: f32, dy: f32, height: f32) -> f32 {
    var y_1: f32;
    var dy_1: f32;
    var height_1: f32;
    var a: f32;
    var b: f32;

    y_1 = y;
    dy_1 = dy;
    height_1 = height;
    let _e54 = y_1;
    let _e55 = height_1;
    a = (_e54 / _e55);
    let _e58 = dy_1;
    let _e59 = height_1;
    b = (_e58 / _e59);
    let _e62 = b;
    if (abs(_e62) < 0.04f) {
        let _e68 = a;
        let _e69 = a;
        let _e76 = height_1;
        return ((0.5f * pow((1f + (_e68 * _e69)), -1.5f)) / _e76);
    }
    let _e78 = a;
    let _e80 = b;
    let _e83 = softCap((_e78 + (0.5f * _e80)));
    let _e84 = a;
    let _e86 = b;
    let _e89 = softCap((_e84 - (0.5f * _e86)));
    let _e91 = dy_1;
    return ((_e83 - _e89) / _e91);
}

fn diskWarp(p_6: vec2<f32>, r_1: f32) -> f32 {
    var p_7: vec2<f32>;
    var r_2: f32;

    p_7 = p_6;
    r_2 = r_1;
    let _e54 = r_2;
    let _e60 = p_7;
    let _e64 = p_7;
    let _e68 = galaxyShape;
    return ((0.036f * max(0f, (_e54 - 0.39f))) * sin((((2.4f * _e60.x) + (4.3f * _e64.y)) + _e68.w)));
}

fn spiral(p_8: vec2<f32>, r_3: f32, width_6: f32, profile: i32) -> vec4<f32> {
    var p_9: vec2<f32>;
    var r_4: f32;
    var width_7: f32;
    var profile_1: i32;
    var seed: vec2<f32>;
    var large: vec4<f32>;
    var mid: vec4<f32>;
    var q_1: vec2<f32>;
    var small: vec4<f32>;
    var fine: vec4<f32>;
    var angle: f32;
    var phase: f32;
    var wave: f32;
    var armDrift: f32;
    var companionWave: f32;
    var arms: f32;
    var spur: f32;
    var lane: f32;
    var outer: f32;
    var inner: f32;
    var broad: f32;
    var old: f32;
    var young: f32;
    var dust: f32;
    var starFormation: f32;
    var barAngle: f32;
    var c: f32;
    var s: f32;
    var bar: vec2<f32>;
    var barRadius: f32;
    var spindle: f32;
    var feeder: f32;
    var offsetRing: f32;
    var arc: f32;
    var bulgedRing: f32;
    var ring: f32;
    var thread: f32;
    var laneA: f32;
    var laneB: f32;
    var fringe: f32;
    var giant: f32;
    var knot: f32;
    var across: vec2<f32> = vec2<f32>(-0.551f, -0.835f);
    var along: f32;
    var crossing: f32;
    var arc_1: f32;
    var bridge: f32;
    var ribbon: f32;
    var filament: f32;
    var knot_1: f32;
    var web: f32;
    var grainy: f32;
    var filaments: f32;
    var ion: f32;
    var local_1: f32;
    var resolved: f32;
    var filament_1: vec4<f32>;
    var aggregate: vec4<f32>;
    var cells: f32;
    var powder: f32;
    var clusters: f32;
    var blueCloud: f32;
    var outerCloud: f32;

    p_9 = p_8;
    r_4 = r_3;
    width_7 = width_6;
    profile_1 = profile;
    let _e56 = galaxySeed;
    let _e59 = galaxySeed;
    seed = vec2<f32>((_e56 * 79.17f), (_e59 * 53.89f));
    let _e64 = p_9;
    let _e65 = seed;
    let _e68 = width_7;
    let _e69 = grain((_e64 + _e65), 9.23f, _e68);
    large = _e69;
    let _e71 = p_9;
    let _e72 = seed;
    let _e76 = large;
    let _e85 = width_7;
    let _e86 = grain(((_e71 + (_e72 * 0.61f)) + ((_e76.yz - vec2(0.5f)) * 0.064f)), 28.5f, _e85);
    mid = _e86;
    let _e89 = p_9;
    let _e93 = p_9;
    let _e99 = p_9;
    let _e103 = p_9;
    q_1 = vec2<f32>(((0.765f * _e89.x) + (0.644f * _e93.y)), ((-0.644f * _e99.x) + (0.765f * _e103.y)));
    let _e109 = q_1;
    let _e110 = seed;
    let _e114 = mid;
    let _e123 = width_7;
    let _e124 = grain(((_e109 + (_e110 * 0.31f)) + ((_e114.yz - vec2(0.5f)) * 0.074f)), 91f, _e123);
    small = _e124;
    let _e126 = q_1;
    let _e127 = seed;
    let _e131 = small;
    let _e140 = width_7;
    let _e141 = grain(((_e126 - (_e127 * 0.43f)) + ((_e131.zw - vec2(0.5f)) * 0.011f)), 301f, _e140);
    fine = _e141;
    let _e143 = p_9;
    let _e145 = p_9;
    angle = atan2(_e143.y, _e145.x);
    let _e149 = galaxyShape;
    let _e151 = angle;
    let _e152 = galaxyShape;
    let _e154 = r_4;
    let _e161 = galaxyShape;
    phase = ((_e149.y * (_e151 + (_e152.z * log((_e154 + 0.124f))))) + _e161.w);
    let _e165 = phase;
    let _e167 = large;
    let _e174 = angle;
    let _e182 = angle;
    let _e184 = r_4;
    phase = (_e165 + (((1.29f * (_e167.x - 0.5f)) + (0.57f * sin(((3f * _e174) + 0.7f)))) + (0.46f * sin((_e182 - (4f * _e184))))));
    let _e191 = profile_1;
    if (_e191 == 2i) {
        let _e194 = phase;
        let _e197 = angle;
        let _e200 = r_4;
        let _e207 = r_4;
        let _e210 = angle;
        phase = (_e194 + ((0.91f * sin(((2f * _e197) - (4.9f * _e200)))) + (0.69f * sin(((7f * _e207) + (2f * _e210))))));
    }
    let _e219 = phase;
    wave = (0.5f + (0.5f * cos(_e219)));
    let _e224 = phase;
    let _e225 = galaxyShape;
    let _e227 = angle;
    armDrift = (_e224 - (_e225.y * _e227));
    let _e233 = phase;
    let _e241 = angle;
    let _e243 = armDrift;
    companionWave = (0.5f + ((0.5f * cos(((_e233 * 2f) - 0.74f))) * cos((((2f * _e241) + (_e243 * 0.5f)) + 0.71f))));
    let _e253 = wave;
    let _e258 = large;
    let _e264 = companionWave;
    arms = ((pow(_e253, 3.8f) * (0.36f + (0.83f * _e258.y))) + (0.24f * pow(_e264, 4.7f)));
    let _e270 = profile_1;
    if (_e270 == 2i) {
        {
            let _e276 = angle;
            let _e278 = armDrift;
            let _e283 = r_4;
            let _e287 = large;
            spur = (0.5f + (0.5f * cos(((((2f * _e276) + (_e278 * 0.674f)) - (2.8f * _e283)) + (0.98f * _e287.z)))));
            let _e295 = arms;
            let _e300 = large;
            let _e307 = spur;
            let _e313 = large;
            arms = ((_e295 * (0.17f + (0.95f * smoothstep(0.17f, 0.79f, _e300.y)))) + ((0.37f * pow(_e307, 5.1f)) * (0.29f + (0.92f * _e313.z))));
        }
    }
    let _e321 = phase;
    let _e325 = mid;
    lane = pow((0.5f + (0.5f * cos(((_e321 + 0.62f) + (0.28f * _e325.x))))), 6.2f);
    let _e338 = large;
    let _e344 = large;
    let _e348 = r_4;
    outer = (1f - smoothstep((0.76f + (0.15f * _e338.w)), (1.1f + (0.11f * _e344.y)), _e348));
    let _e354 = r_4;
    inner = smoothstep(0.096f, 0.255f, _e354);
    let _e357 = r_4;
    broad = exp((-(_e357) * 3.35f));
    let _e363 = broad;
    let _e367 = mid;
    let _e371 = arms;
    let _e373 = inner;
    old = (_e363 * (0.29f + (((0.46f + (0.4f * _e367.y)) * _e371) * _e373)));
    let _e378 = outer;
    let _e379 = inner;
    let _e381 = r_4;
    let _e389 = arms;
    let _e395 = mid;
    young = ((((_e378 * _e379) * exp((-(_e381) * 1.52f))) * (0.045f + (0.68f * _e389))) * (0.24f + (0.87f * _e395.x)));
    let _e403 = lane;
    let _e406 = inner;
    let _e408 = r_4;
    dust = (((0.12f + (0.92f * _e403)) * _e406) * exp((-(_e408) * 2.35f)));
    let _e415 = young;
    let _e418 = small;
    starFormation = (_e415 * (0.49f + (0.87f * _e418.y)));
    let _e424 = profile_1;
    if (_e424 == 0i) {
        {
            let _e427 = galaxyShape;
            barAngle = (_e427.w - 0.82f);
            let _e432 = barAngle;
            c = cos(_e432);
            let _e435 = barAngle;
            s = sin(_e435);
            let _e438 = p_9;
            let _e440 = c;
            let _e442 = p_9;
            let _e444 = s;
            let _e447 = p_9;
            let _e449 = s;
            let _e451 = p_9;
            let _e453 = c;
            bar = vec2<f32>(((_e438.x * _e440) - (_e442.y * _e444)), ((_e447.x * _e449) + (_e451.y * _e453)));
            let _e458 = bar;
            barRadius = length((_e458 / vec2<f32>(0.258f, 0.055f)));
            let _e465 = barRadius;
            spindle = exp(-(pow(_e465, 1.6f)));
            let _e471 = old;
            let _e472 = spindle;
            let _e475 = large;
            old = (_e471 + (_e472 * (0.29f + (0.54f * _e475.x))));
            let _e481 = bar;
            let _e485 = bar;
            let _e492 = gaussian(((abs(_e481.y) - (0.07f * abs(_e485.x))) / 0.018f));
            let _e495 = bar;
            let _e500 = bar;
            let _e504 = squared((_e500.x / 0.29f));
            feeder = ((_e492 * smoothstep(0.045f, 0.19f, abs(_e495.x))) * exp(-(_e504)));
            let _e509 = dust;
            let _e511 = feeder;
            dust = (_e509 + (0.23f * _e511));
        }
    } else {
        let _e514 = profile_1;
        if (_e514 == 1i) {
            {
                let _e517 = p_9;
                offsetRing = length((_e517 - vec2<f32>(-0.041f, 0.033f)));
                let _e527 = angle;
                let _e529 = r_4;
                let _e537 = angle;
                arc = ((0.74f + (0.24f * sin((_e527 + (4.38f * _e529))))) + (0.19f * cos(((2f * _e537) - 0.61f))));
                let _e547 = angle;
                let _e553 = angle;
                let _e561 = large;
                bulgedRing = (((0.435f + (0.016f * cos(_e547))) + (0.013f * cos(((2f * _e553) + 0.42f)))) + (0.045f * (_e561.w - 0.5f)));
                let _e568 = offsetRing;
                let _e569 = bulgedRing;
                let _e573 = large;
                let _e578 = gaussian(((_e568 - _e569) / (0.054f + (0.029f * _e573.z))));
                ring = _e578;
                let _e580 = offsetRing;
                let _e581 = bulgedRing;
                let _e586 = mid;
                let _e593 = angle;
                thread = ((((_e580 - _e581) - 0.05f) - (0.019f * (_e586.x - 0.5f))) - (0.013f * sin((_e593 * 8f))));
                let _e600 = thread;
                let _e601 = galaxyOptics;
                let _e604 = small;
                let _e610 = fine;
                thread = (_e600 + (_e601.w * ((0.013f * (_e604.y - 0.5f)) + (0.004f * (_e610.x - 0.5f)))));
                let _e618 = thread;
                let _e621 = mid;
                let _e626 = gaussian((_e618 / (0.014f + (0.021f * _e621.w))));
                laneA = _e626;
                let _e628 = offsetRing;
                let _e629 = bulgedRing;
                let _e634 = small;
                let _e642 = gaussian(((((_e628 - _e629) + 0.087f) - (0.028f * (_e634.y - 0.5f))) / 0.018f));
                laneB = _e642;
                let _e644 = thread;
                let _e648 = small;
                let _e656 = gaussian((((_e644 - 0.035f) - (0.012f * (_e648.z - 0.5f))) / 0.011f));
                let _e659 = large;
                fringe = (_e656 * (0.43f + (0.61f * _e659.w)));
                let _e665 = old;
                let _e668 = arc;
                old = (_e665 * (1.09f + (0.38f * _e668)));
                let _e672 = old;
                let _e674 = ring;
                let _e676 = arc;
                old = (_e672 + ((0.075f * _e674) * _e676));
                let _e679 = young;
                let _e683 = ring;
                let _e687 = mid;
                let _e694 = wave;
                let _e698 = arc;
                young = ((_e679 * 0.63f) + ((((0.24f * _e683) * (0.29f + (1.05f * _e687.z))) * (0.51f + (0.42f * _e694))) * _e698));
                let _e701 = dust;
                let _e703 = laneA;
                let _e706 = laneB;
                let _e710 = fringe;
                let _e714 = galaxyOptics;
                let _e718 = small;
                dust = (_e701 + ((((0.68f * _e703) + (0.53f * _e706)) + (0.29f * _e710)) * (1f + ((_e714.w * 0.85f) * (_e718.x - 0.5f)))));
                let _e726 = starFormation;
                let _e728 = ring;
                let _e732 = arms;
                let _e736 = arc;
                starFormation = (_e726 + (((0.16f * _e728) * (0.32f + (0.82f * _e732))) * _e736));
            }
        } else {
            let _e739 = profile_1;
            if (_e739 == 2i) {
                {
                    let _e742 = old;
                    old = (_e742 * 0.6f);
                    let _e745 = young;
                    young = (_e745 * 1.32f);
                    let _e748 = starFormation;
                    starFormation = (_e748 * 1.8f);
                    let _e751 = p_9;
                    let _e759 = gaussian((length((_e751 - vec2<f32>(0.194f, 0.326f))) / 0.046f));
                    giant = _e759;
                    let _e761 = p_9;
                    let _e771 = gaussian((length((_e761 - vec2<f32>(-0.286f, -0.31f))) / 0.061f));
                    knot = _e771;
                    let _e773 = starFormation;
                    let _e775 = giant;
                    let _e778 = knot;
                    let _e783 = small;
                    starFormation = (_e773 + (((0.57f * _e775) + (0.19f * _e778)) * (0.47f + (1.6f * _e783.x))));
                }
            } else {
                let _e789 = profile_1;
                if (_e789 == 5i) {
                    {
                        let _e792 = old;
                        old = (_e792 * 0.86f);
                        let _e795 = young;
                        young = (_e795 * 1.32f);
                        let _e807 = p_9;
                        along = dot(_e807, TIDE);
                        let _e810 = p_9;
                        let _e811 = across;
                        crossing = dot(_e810, _e811);
                        let _e815 = along;
                        let _e820 = along;
                        let _e824 = large;
                        arc_1 = (((0.78f * (_e815 - 0.48f)) * (0.98f - _e820)) + (0.037f * (_e824.y - 0.5f)));
                        let _e833 = along;
                        let _e838 = along;
                        bridge = (smoothstep(0.43f, 0.64f, _e833) * (1f - smoothstep(0.89f, 1.09f, _e838)));
                        let _e843 = crossing;
                        let _e844 = arc_1;
                        let _e848 = large;
                        let _e853 = gaussian(((_e843 - _e844) / (0.05f + (0.022f * _e848.z))));
                        ribbon = _e853;
                        let _e855 = crossing;
                        let _e856 = arc_1;
                        let _e861 = mid;
                        let _e869 = gaussian(((((_e855 - _e856) + 0.04f) + (0.023f * (_e861.y - 0.5f))) / 0.023f));
                        filament = _e869;
                        let _e871 = old;
                        let _e873 = bridge;
                        let _e875 = ribbon;
                        let _e879 = small;
                        old = (_e871 + (((0.22f * _e873) * _e875) * (0.56f + (0.73f * _e879.z))));
                        let _e885 = young;
                        let _e887 = bridge;
                        let _e889 = ribbon;
                        let _e892 = small;
                        young = (_e885 + (((0.22f * _e887) * _e889) * (0.27f + _e892.x)));
                        let _e897 = dust;
                        let _e899 = bridge;
                        let _e901 = filament;
                        dust = (_e897 + ((0.4f * _e899) * _e901));
                        let _e904 = starFormation;
                        let _e906 = bridge;
                        let _e908 = ribbon;
                        starFormation = (_e904 + ((0.22f * _e906) * _e908));
                    }
                }
            }
        }
    }
    let _e911 = mid;
    let _e915 = small;
    let _e920 = fine;
    knot_1 = (((_e911.w * 0.41f) + (_e915.x * 0.38f)) + (_e920.y * 0.21f));
    let _e929 = small;
    let _e934 = fine;
    web = (1f - smoothstep(0.053f, 0.21f, abs(((_e929.w - 0.53f) + (0.39f * (_e934.x - 0.5f))))));
    let _e946 = small;
    let _e951 = fine;
    grainy = ((0.31f + (0.76f * _e946.z)) + (0.39f * _e951.w));
    let _e956 = dust;
    let _e957 = outer;
    let _e958 = grainy;
    let _e964 = knot_1;
    let _e969 = web;
    dust = (_e956 * ((_e957 * _e958) * ((0.36f + (1.19f * smoothstep(0.32f, 0.68f, _e964))) + (0.52f * _e969))));
    let _e974 = old;
    let _e975 = outer;
    let _e978 = mid;
    let _e983 = small;
    old = (_e974 * (_e975 * ((0.83f + (0.24f * _e978.y)) + (0.13f * _e983.z))));
    let _e989 = young;
    let _e990 = outer;
    let _e993 = small;
    let _e1001 = fine;
    let _e1005 = small;
    young = (_e989 * (_e990 * ((0.54f + (0.71f * _e993.z)) + (0.53f * smoothstep(0.61f, 0.86f, ((0.54f * _e1001.y) + (0.58f * _e1005.y)))))));
    let _e1014 = web;
    let _e1015 = squared(_e1014);
    let _e1018 = fine;
    let _e1022 = squared((0.43f + (0.83f * _e1018.z)));
    filaments = (_e1015 * _e1022);
    let _e1025 = starFormation;
    let _e1026 = outer;
    let _e1031 = mid;
    let _e1035 = small;
    let _e1040 = fine;
    ion = ((_e1025 * _e1026) * smoothstep(0.57f, 0.84f, (((0.24f * _e1031.z) + (0.5f * _e1035.y)) + (0.33f * _e1040.x))));
    let _e1047 = ion;
    let _e1049 = filaments;
    let _e1053 = profile_1;
    if (_e1053 == 1i) {
        local_1 = 0.58f;
    } else {
        local_1 = 1f;
    }
    let _e1059 = local_1;
    ion = (_e1047 * ((0.21f + (_e1049 * 1.3f)) * _e1059));
    let _e1065 = width_7;
    let _e1068 = galaxyOptics;
    resolved = ((1f - smoothstep(0.00054f, 0.00173f, _e1065)) * _e1068.w);
    let _e1072 = resolved;
    if (_e1072 > 0f) {
        {
            let _e1075 = q_1;
            let _e1076 = seed;
            let _e1080 = fine;
            let _e1089 = width_7;
            let _e1090 = grain(((_e1075 + (_e1076 * 0.29f)) + ((_e1080.yw - vec2(0.5f)) * 0.0031f)), 747f, _e1089);
            filament_1 = _e1090;
            let _e1092 = q_1;
            let _e1093 = seed;
            let _e1097 = filament_1;
            let _e1106 = width_7;
            let _e1107 = grain(((_e1092 - (_e1093 * 0.53f)) + ((_e1097.xy - vec2(0.5f)) * 0.00128f)), 2069f, _e1106);
            aggregate = _e1107;
            let _e1113 = filament_1;
            let _e1117 = aggregate;
            cells = (1f - smoothstep(0.027f, 0.133f, abs((((0.64f * _e1113.z) + (0.36f * _e1117.x)) - 0.49f))));
            let _e1128 = filament_1;
            let _e1132 = aggregate;
            powder = ((0.58f * _e1128.y) + (0.42f * _e1132.w));
            let _e1137 = dust;
            let _e1139 = resolved;
            let _e1141 = cells;
            let _e1146 = powder;
            dust = (_e1137 * (1f + (_e1139 * ((0.63f * (_e1141 - 0.35f)) + (1.08f * (_e1146 - 0.5f))))));
            let _e1154 = young;
            let _e1156 = resolved;
            let _e1159 = filament_1;
            young = (_e1154 * (1f + ((_e1156 * 0.86f) * (_e1159.x - 0.5f))));
            let _e1166 = ion;
            let _e1168 = resolved;
            let _e1170 = cells;
            let _e1173 = aggregate;
            ion = (_e1166 * (1f + (_e1168 * ((0.47f * _e1170) + (0.71f * (_e1173.y - 0.5f))))));
        }
    }
    let _e1182 = q_1;
    let _e1183 = seed;
    let _e1187 = width_7;
    let _e1188 = association((_e1182 - (_e1183 * 0.21f)), _e1187);
    let _e1189 = young;
    clusters = (_e1188 * _e1189);
    let _e1192 = young;
    let _e1194 = clusters;
    young = (_e1192 + (2.4f * _e1194));
    let _e1197 = ion;
    let _e1199 = clusters;
    let _e1201 = small;
    ion = (_e1197 + ((0.32f * _e1199) * _e1201.x));
    let _e1205 = profile_1;
    if (_e1205 == 1i) {
        {
            let _e1208 = p_9;
            let _e1219 = gaussian(length(((_e1208 - vec2<f32>(-0.367f, 0.284f)) / vec2<f32>(0.036f, 0.054f))));
            blueCloud = _e1219;
            let _e1221 = p_9;
            let _e1232 = gaussian(length(((_e1221 - vec2<f32>(0.23f, -0.308f)) / vec2<f32>(0.04f, 0.027f))));
            outerCloud = _e1232;
            let _e1234 = young;
            let _e1236 = blueCloud;
            let _e1239 = outerCloud;
            let _e1244 = small;
            let _e1249 = clusters;
            young = (_e1234 + (((0.27f * _e1236) + (0.15f * _e1239)) * ((0.18f + (1.08f * _e1244.z)) + (0.86f * _e1249))));
            let _e1254 = ion;
            let _e1255 = p_9;
            let _e1262 = small;
            let _e1264 = fine;
            let _e1266 = nursery((_e1255 - vec2<f32>(-0.383f, 0.293f)), 0.022f, _e1262.x, _e1264.x);
            ion = (_e1254 + (_e1266 * 0.65f));
            let _e1270 = ion;
            let _e1271 = p_9;
            let _e1278 = small;
            let _e1280 = fine;
            let _e1282 = nursery((_e1271 - vec2<f32>(0.218f, -0.297f)), 0.016f, _e1278.y, _e1280.y);
            ion = (_e1270 + (_e1282 * 0.42f));
            let _e1286 = ion;
            let _e1287 = p_9;
            let _e1295 = small;
            let _e1297 = fine;
            let _e1299 = nursery((_e1287 - vec2<f32>(-0.451f, -0.244f)), 0.018f, _e1295.y, _e1297.y);
            ion = (_e1286 + (_e1299 * 0.36f));
        }
    } else {
        let _e1303 = profile_1;
        if (_e1303 == 2i) {
            {
                let _e1306 = ion;
                let _e1307 = p_9;
                let _e1313 = small;
                let _e1315 = fine;
                let _e1317 = nursery((_e1307 - vec2<f32>(0.194f, 0.326f)), 0.027f, _e1313.x, _e1315.x);
                ion = (_e1306 + (_e1317 * 0.94f));
                let _e1321 = ion;
                let _e1322 = p_9;
                let _e1330 = small;
                let _e1332 = fine;
                let _e1334 = nursery((_e1322 - vec2<f32>(-0.286f, -0.31f)), 0.019f, _e1330.y, _e1332.y);
                ion = (_e1321 + (_e1334 * 0.62f));
            }
        }
    }
    let _e1338 = old;
    let _e1339 = young;
    let _e1340 = ion;
    let _e1341 = dust;
    return vec4<f32>(_e1338, _e1339, _e1340, _e1341);
}

fn stellarKernel(impact: f32, radius: f32, pixel: f32) -> f32 {
    var impact_1: f32;
    var radius_1: f32;
    var pixel_1: f32;
    var spread_1: f32;

    impact_1 = impact;
    radius_1 = radius;
    pixel_1 = pixel;
    let _e54 = radius_1;
    let _e55 = pixel_1;
    spread_1 = length(vec2<f32>(_e54, (_e55 * 0.62f)));
    let _e61 = radius_1;
    let _e62 = spread_1;
    let _e64 = squared((_e61 / _e62));
    let _e65 = impact_1;
    let _e66 = spread_1;
    let _e68 = gaussian((_e65 / _e66));
    return (_e64 * _e68);
}

fn spiralSites(p_10: vec2<f32>, ray: vec3<f32>, pixel_2: f32, cloud: vec4<f32>, profile_2: i32) -> vec3<f32> {
    var p_11: vec2<f32>;
    var ray_1: vec3<f32>;
    var pixel_3: f32;
    var cloud_1: vec4<f32>;
    var profile_3: i32;
    var across_1: vec2<f32> = vec2<f32>(0.649f, -0.761f);
    var q_2: vec2<f32>;
    var light: vec3<f32> = vec3(0f);
    var activity: f32;
    var i: i32 = 0i;
    var band: f32;
    var scale_2: f32;
    var local_2: vec2<f32>;
    var chart: vec2<f32>;
    var cell_1: vec2<f32>;
    var data_1: vec4<f32>;
    var clusterFlux: f32;
    var local_3: vec2<f32>;
    var d: vec2<f32>;
    var inside: f32;
    var local_4: vec2<f32>;
    var disk: vec2<f32>;
    var impact_2: f32;
    var radius_2: f32;
    var core_1: f32;
    var group: f32;
    var young_1: vec3<f32>;
    var shellRadius: f32;
    var shell_1: f32;
    var broken: f32;
    var local_5: f32;

    p_11 = p_10;
    ray_1 = ray;
    pixel_3 = pixel_2;
    cloud_1 = cloud;
    profile_3 = profile_2;
    let _e63 = p_11;
    let _e64 = across_1;
    let _e66 = p_11;
    q_2 = vec2<f32>(dot(_e63, _e64), dot(_e66, vec2<f32>(0.761f, 0.649f)));
    let _e78 = cloud_1;
    activity = smoothstep(0.066f, 0.36f, _e78.y);
    let _e82 = activity;
    if (_e82 <= 0f) {
        let _e85 = light;
        return _e85;
    }
    loop {
        let _e88 = i;
        if !((_e88 < 2i)) {
            break;
        }
        {
            let _e95 = i;
            band = f32(_e95);
            let _e100 = band;
            scale_2 = (79f + (58f * _e100));
            let _e104 = i;
            if (_e104 == 0i) {
                let _e107 = q_2;
                local_2 = _e107;
            } else {
                let _e108 = q_2;
                let _e110 = q_2;
                local_2 = vec2<f32>(_e108.y, -(_e110.x));
            }
            let _e115 = local_2;
            let _e116 = scale_2;
            let _e121 = galaxySeed;
            let _e124 = band;
            chart = (((_e115 * _e116) + (vec2<f32>(71.3f, 91.7f) * _e121)) + vec2((_e124 * 59.7f)));
            let _e130 = chart;
            cell_1 = floor(_e130);
            let _e133 = cell_1;
            let _e141 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, ((_e133 + vec2(0.5f)) / vec2(256f)), 0f);
            data_1 = _e141;
            let _e145 = activity;
            let _e149 = data_1;
            let _e152 = activity;
            clusterFlux = (smoothstep((0.91f - (0.13f * _e145)), 0.99f, _e149.w) * _e152);
            let _e155 = clusterFlux;
            if (_e155 <= 0f) {
                continue;
            }
            let _e158 = chart;
            local_3 = (fract(_e158) - vec2(0.5f));
            let _e164 = local_3;
            let _e166 = data_1;
            d = (_e164 - (0.68f * (_e166.xy - vec2(0.5f))));
            let _e177 = local_3;
            let _e180 = local_3;
            inside = (1f - smoothstep(0.395f, 0.495f, max(abs(_e177.x), abs(_e180.y))));
            let _e187 = i;
            if (_e187 == 0i) {
                let _e191 = d;
                let _e195 = d;
                let _e201 = d;
                let _e205 = d;
                local_4 = vec2<f32>(((0.649f * _e191.x) + (0.761f * _e195.y)), ((-0.761f * _e201.x) + (0.649f * _e205.y)));
            } else {
                let _e211 = d;
                let _e215 = d;
                let _e220 = d;
                let _e224 = d;
                local_4 = vec2<f32>(((0.761f * _e211.x) - (0.649f * _e215.y)), ((0.649f * _e220.x) + (0.761f * _e224.y)));
            }
            let _e230 = local_4;
            disk = _e230;
            let _e232 = ray_1;
            let _e233 = disk;
            let _e236 = disk;
            let _e241 = scale_2;
            impact_2 = (length(cross(_e232, vec3<f32>(_e233.x, 0f, _e236.y))) / _e241);
            let _e246 = band;
            let _e250 = data_1;
            radius_2 = (mix(0.00155f, 0.00094f, _e246) * (0.78f + (0.46f * _e250.z)));
            let _e256 = impact_2;
            let _e257 = radius_2;
            let _e258 = pixel_3;
            let _e259 = stellarKernel(_e256, _e257, _e258);
            core_1 = _e259;
            let _e261 = impact_2;
            let _e262 = radius_2;
            let _e265 = pixel_3;
            let _e266 = stellarKernel(_e261, (_e262 * 2.15f), _e265);
            group = _e266;
            let _e276 = data_1;
            young_1 = mix(vec3<f32>(0.3f, 0.58f, 1f), vec3<f32>(0.59f, 0.77f, 1f), vec3(_e276.y));
            let _e281 = light;
            let _e282 = inside;
            let _e283 = clusterFlux;
            let _e285 = young_1;
            let _e288 = activity;
            let _e293 = core_1;
            let _e296 = group;
            light = (_e281 + ((((_e282 * _e283) * _e285) * (0.053f + (_e288 * 0.134f))) * ((_e293 * 0.72f) + (_e296 * 0.23f))));
            let _e302 = i;
            if (_e302 == 0i) {
                {
                    let _e305 = radius_2;
                    let _e308 = data_1;
                    shellRadius = (_e305 * (1.9f + (0.8f * _e308.y)));
                    let _e314 = impact_2;
                    let _e315 = shellRadius;
                    let _e318 = radius_2;
                    let _e321 = pixel_3;
                    let _e322 = stellarKernel(abs((_e314 - _e315)), (_e318 * 0.49f), _e321);
                    shell_1 = _e322;
                    let _e327 = data_1;
                    let _e331 = d;
                    let _e336 = d;
                    broken = smoothstep(0.25f, 0.78f, (((0.7f * _e327.x) + (0.6f * _e331.x)) - (0.21f * _e336.y)));
                    let _e342 = light;
                    let _e343 = inside;
                    let _e344 = clusterFlux;
                    let _e346 = shell_1;
                    let _e348 = broken;
                    let _e357 = activity;
                    let _e361 = cloud_1;
                    light = (_e342 + (((((_e343 * _e344) * _e346) * _e348) * vec3<f32>(1f, 0.29f, 0.4f)) * ((0.028f + (0.086f * _e357)) + (0.061f * _e361.z))));
                }
            }
        }
        continuing {
            let _e92 = i;
            i = (_e92 + 1i);
        }
    }
    let _e367 = light;
    let _e368 = profile_3;
    if (_e368 == 1i) {
        local_5 = 0.86f;
    } else {
        local_5 = 1.04f;
    }
    let _e374 = local_5;
    return (_e367 * _e374);
}

fn companion(ray_2: vec3<f32>, width_8: f32, transmission: vec3<f32>) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var width_9: f32;
    var transmission_1: vec3<f32>;
    var center: vec3<f32> = vec3<f32>(-0.815f, 0.011f, 0.538f);
    var relative: vec3<f32>;
    var distance_: f32;
    var closest: vec3<f32>;
    var side: vec2<f32> = vec2<f32>(-0.551f, -0.835f);
    var axis: vec2<f32>;
    var equator: vec2<f32>;
    var p_12: vec2<f32>;
    var q_3: vec2<f32>;
    var vertical: f32;
    var clouds_2: vec4<f32>;
    var wisps: vec4<f32>;
    var uneven: f32;
    var envelope: f32;
    var body: f32;
    var lens: f32;
    var core_2: f32;
    var curved: f32;
    var fan: f32;
    var lane_1: f32;
    var tail: f32;
    var dust_1: vec3<f32>;
    var amber: vec3<f32> = vec3<f32>(1f, 0.79f, 0.58f);
    var warm: vec3<f32> = vec3<f32>(1f, 0.88f, 0.7f);
    var glow: vec3<f32>;

    ray_3 = ray_2;
    width_9 = width_8;
    transmission_1 = transmission;
    let _e63 = galaxyEye;
    let _e64 = center;
    relative = (_e63 - _e64);
    let _e67 = relative;
    let _e68 = ray_3;
    distance_ = -(dot(_e67, _e68));
    let _e72 = distance_;
    if (_e72 <= 0f) {
        return vec3(0f);
    }
    let _e77 = relative;
    let _e78 = distance_;
    let _e79 = ray_3;
    closest = (_e77 + (_e78 * _e79));
    let _e83 = closest;
    let _e84 = closest;
    if (dot(_e83, _e84) > 0.09f) {
        return vec3(0f);
    }
    let _e107 = side;
    axis = (vec2<f32>(-0.790745f, 0.521797f) + (_e107 * 0.321f));
    let _e112 = axis;
    let _e114 = axis;
    equator = vec2<f32>(_e112.y, -(_e114.x));
    let _e119 = closest;
    let _e121 = axis;
    let _e123 = closest;
    let _e125 = equator;
    p_12 = vec2<f32>(dot(_e119.xz, _e121), dot(_e123.xz, _e125));
    let _e129 = p_12;
    let _e131 = p_12;
    let _e134 = p_12;
    q_3 = vec2<f32>(_e129.x, (_e131.y - (0.14f * _e134.x)));
    let _e140 = closest;
    vertical = _e140.y;
    let _e143 = p_12;
    let _e144 = galaxySeed;
    let _e150 = width_9;
    let _e151 = grain((_e143 + vec2((_e144 * 0.37f))), 55f, _e150);
    clouds_2 = _e151;
    let _e153 = q_3;
    let _e154 = galaxySeed;
    let _e159 = clouds_2;
    let _e168 = width_9;
    let _e169 = grain(((_e153 - vec2((_e154 * 0.66f))) + ((_e159.yz - vec2(0.5f)) * 0.021f)), 142f, _e168);
    wisps = _e169;
    let _e172 = clouds_2;
    uneven = (0.014f * (_e172.y - 0.5f));
    let _e178 = q_3;
    let _e184 = q_3;
    let _e186 = uneven;
    let _e190 = vertical;
    envelope = length(vec3<f32>(((_e178.x + 0.004f) / 0.183f), ((_e184.y + _e186) / 0.102f), (_e190 / 0.074f)));
    let _e198 = envelope;
    let _e204 = envelope;
    body = (exp((-2.51f * _e198)) * (1f - smoothstep(1.05f, 1.55f, _e204)));
    let _e209 = p_12;
    let _e215 = p_12;
    let _e221 = vertical;
    let _e226 = gaussian(length(vec3<f32>(((_e209.x - 0.006f) / 0.071f), ((_e215.y + 0.006f) / 0.037f), (_e221 / 0.039f))));
    lens = _e226;
    let _e228 = p_12;
    let _e232 = p_12;
    let _e236 = vertical;
    let _e241 = gaussian(length(vec3<f32>((_e228.x / 0.023f), (_e232.y / 0.017f), (_e236 / 0.021f))));
    core_2 = _e241;
    let _e243 = q_3;
    let _e246 = p_12;
    let _e251 = p_12;
    let _e254 = p_12;
    let _e259 = clouds_2;
    curved = (((_e243.y - (0.1f * _e246.x)) - ((0.72f * _e251.x) * _e254.x)) + (0.019f * (_e259.w - 0.5f)));
    let _e266 = p_12;
    let _e272 = curved;
    let _e277 = vertical;
    let _e282 = gaussian(length(vec3<f32>(((_e266.x - 0.108f) / 0.149f), ((_e272 - 0.039f) / 0.056f), (_e277 / 0.083f))));
    fan = _e282;
    let _e284 = fan;
    let _e288 = p_12;
    let _e294 = p_12;
    fan = (_e284 * (smoothstep(-0.02f, 0.08f, _e288.x) * (1f - smoothstep(0.137f, 0.219f, _e294.x))));
    let _e300 = q_3;
    let _e306 = p_12;
    let _e313 = clouds_2;
    let _e321 = gaussian(((((_e300.y + 0.024f) + (0.038f * sin((12f * _e306.x)))) + (0.013f * (_e313.x - 0.5f))) / 0.013f));
    let _e322 = p_12;
    let _e328 = vertical;
    let _e333 = gaussian(length(vec2<f32>(((_e322.x + 0.031f) / 0.115f), (_e328 / 0.068f))));
    lane_1 = (_e321 * _e333);
    let _e336 = p_12;
    let _e342 = curved;
    let _e347 = vertical;
    let _e352 = gaussian(length(vec3<f32>(((_e336.x + 0.092f) / 0.111f), ((_e342 + 0.056f) / 0.034f), (_e347 / 0.058f))));
    tail = _e352;
    let _e363 = lane_1;
    let _e367 = wisps;
    dust_1 = exp(((vec3<f32>(-0.73f, -1.02f, -1.46f) * _e363) * (0.52f + (0.71f * _e367.z))));
    let _e384 = amber;
    let _e386 = body;
    let _e389 = fan;
    let _e393 = clouds_2;
    let _e400 = warm;
    let _e402 = lens;
    let _e405 = core_2;
    let _e420 = tail;
    let _e423 = dust_1;
    glow = ((((_e384 * ((0.69f * _e386) + ((0.088f * _e389) * (0.35f + (0.83f * _e393.z))))) + (_e400 * ((0.46f * _e402) + (0.39f * _e405)))) + (vec3<f32>(0.026400002f, 0.0312f, 0.043199997f) * _e420)) * _e423);
    let _e426 = glow;
    let _e429 = transmission_1;
    let _e437 = closest;
    return ((_e426 * mix(vec3(1f), _e429, vec3(0.37f))) * (1f - smoothstep(0.247f, 0.3f, length(_e437))));
}

fn irregular(p_13: vec2<f32>, r_5: f32, width_10: f32, smallCloud: bool) -> vec4<f32> {
    var p_14: vec2<f32>;
    var r_6: f32;
    var width_11: f32;
    var smallCloud_1: bool;
    var seed_1: vec2<f32>;
    var broad_1: vec4<f32>;
    var mid_1: vec4<f32>;
    var fine_1: vec4<f32>;
    var wisps_1: vec4<f32>;
    var q_4: vec2<f32>;
    var band_1: vec2<f32>;
    var asymmetric: f32;
    var bulge: f32;
    var tail_1: f32;
    var bar_1: f32;
    var outskirts: f32;
    var clouds_3: f32;
    var filaments_1: f32;
    var pools: f32;
    var local_6: f32;
    var tarantula: f32;
    var pink: f32;
    var local_7: f32;
    var old_1: f32;
    var young_2: f32;
    var dust_2: f32;

    p_14 = p_13;
    r_6 = r_5;
    width_11 = width_10;
    smallCloud_1 = smallCloud;
    let _e56 = galaxySeed;
    let _e59 = galaxySeed;
    seed_1 = vec2<f32>((_e56 * 79.17f), (_e59 * 53.89f));
    let _e64 = p_14;
    let _e65 = seed_1;
    let _e68 = width_11;
    let _e69 = grain((_e64 + _e65), 8.2f, _e68);
    broad_1 = _e69;
    let _e71 = p_14;
    let _e72 = seed_1;
    let _e76 = broad_1;
    let _e85 = width_11;
    let _e86 = grain(((_e71 + (_e72 * 0.4f)) + ((_e76.yw - vec2(0.5f)) * 0.105f)), 38.2f, _e85);
    mid_1 = _e86;
    let _e88 = p_14;
    let _e89 = seed_1;
    let _e93 = mid_1;
    let _e102 = width_11;
    let _e103 = grain(((_e88 - (_e89 * 0.21f)) + ((_e93.yz - vec2(0.5f)) * 0.041f)), 131.7f, _e102);
    fine_1 = _e103;
    let _e105 = p_14;
    let _e106 = seed_1;
    let _e110 = fine_1;
    let _e119 = width_11;
    let _e120 = grain(((_e105 + (_e106 * 0.8f)) + ((_e110.xw - vec2(0.5f)) * 0.006f)), 377f, _e119);
    wisps_1 = _e120;
    let _e122 = p_14;
    let _e128 = broad_1;
    q_4 = ((_e122 + vec2<f32>(0.065f, -0.076f)) + ((_e128.yw - vec2(0.5f)) * 0.23f));
    let _e138 = q_4;
    let _e142 = q_4;
    let _e148 = q_4;
    let _e152 = q_4;
    band_1 = vec2<f32>(((0.906f * _e138.x) + (0.424f * _e142.y)), ((-0.424f * _e148.x) + (0.906f * _e152.y)));
    let _e158 = band_1;
    let _e164 = gaussian(length((_e158 / vec2<f32>(0.66f, 0.38f))));
    asymmetric = _e164;
    let _e166 = band_1;
    let _e177 = gaussian(length(((_e166 - vec2<f32>(-0.21f, 0.08f)) / vec2<f32>(0.45f, 0.14f))));
    bulge = _e177;
    let _e179 = band_1;
    let _e190 = gaussian(length(((_e179 - vec2<f32>(0.36f, -0.22f)) / vec2<f32>(0.53f, 0.19f))));
    tail_1 = _e190;
    let _e192 = band_1;
    let _e196 = mid_1;
    let _e203 = gaussian(length((_e192 / vec2<f32>(0.54f, (0.107f + (0.033f * _e196.w))))));
    bar_1 = _e203;
    let _e208 = r_6;
    outskirts = (1f - smoothstep(0.67f, 1.14f, _e208));
    let _e212 = outskirts;
    let _e213 = asymmetric;
    let _e214 = tail_1;
    let _e221 = broad_1;
    let _e226 = mid_1;
    let _e233 = fine_1;
    clouds_3 = (((_e212 * (_e213 + (_e214 * 0.54f))) * ((0.15f + (0.65f * _e221.z)) + (0.44f * _e226.z))) * (0.41f + (0.69f * _e233.x)));
    let _e242 = fine_1;
    let _e245 = wisps_1;
    filaments_1 = (1f - smoothstep(0.026f, 0.189f, abs(((_e242.y + (0.4f * (_e245.w - 0.5f))) - 0.55f))));
    let _e257 = clouds_3;
    let _e262 = fine_1;
    pools = (_e257 * (0.22f + (0.78f * smoothstep(0.32f, 0.7f, _e262.w))));
    let _e269 = smallCloud_1;
    if _e269 {
        local_6 = 0f;
    } else {
        let _e271 = p_14;
        let _e280 = gaussian((length((_e271 - vec2<f32>(0.325f, -0.193f))) / 0.095f));
        let _e283 = mid_1;
        local_6 = (_e280 * (0.32f + (2.1f * _e283.x)));
    }
    let _e289 = local_6;
    tarantula = _e289;
    let _e291 = clouds_3;
    let _e295 = fine_1;
    let _e299 = wisps_1;
    let _e307 = filaments_1;
    pink = ((_e291 * smoothstep(0.59f, 0.84f, ((0.52f * _e295.z) + (0.53f * _e299.x)))) * (0.24f + (0.75f * _e307)));
    let _e312 = pink;
    let _e314 = tarantula;
    let _e318 = filaments_1;
    let _e319 = squared(_e318);
    let _e323 = wisps_1;
    pink = (_e312 + ((0.27f * _e314) * ((0.27f + (0.66f * _e319)) + (0.13f * _e323.z))));
    let _e329 = smallCloud_1;
    if !(_e329) {
        let _e331 = pink;
        let _e333 = p_14;
        let _e340 = fine_1;
        let _e342 = wisps_1;
        let _e344 = nursery((_e333 - vec2<f32>(0.325f, -0.193f)), 0.056f, _e340.y, _e342.w);
        pink = (_e331 + (1.3f * _e344));
    }
    let _e348 = asymmetric;
    let _e351 = bulge;
    let _e354 = smallCloud_1;
    if _e354 {
        local_7 = 0.079f;
    } else {
        local_7 = 0.18f;
    }
    let _e358 = local_7;
    let _e359 = bar_1;
    let _e362 = outskirts;
    let _e366 = mid_1;
    old_1 = (((((0.19f * _e348) + (0.17f * _e351)) + (_e358 * _e359)) * _e362) * (0.55f + (0.72f * _e366.x)));
    let _e373 = clouds_3;
    let _e376 = pools;
    let _e380 = tarantula;
    let _e385 = fine_1;
    let _e390 = wisps_1;
    young_2 = ((((0.25f * _e373) + (0.079f * _e376)) + (0.21f * _e380)) * ((0.4f + (0.77f * _e385.y)) + (0.48f * _e390.w)));
    let _e396 = young_2;
    let _e398 = p_14;
    let _e399 = seed_1;
    let _e403 = width_11;
    let _e404 = association((_e398 - (_e399 * 0.22f)), _e403);
    let _e406 = clouds_3;
    young_2 = (_e396 + ((0.43f * _e404) * _e406));
    let _e410 = clouds_3;
    let _e413 = bar_1;
    let _e417 = tarantula;
    let _e422 = filaments_1;
    let _e428 = mid_1;
    dust_2 = (((((0.09f * _e410) + (0.17f * _e413)) + (0.2f * _e417)) * (0.35f + (1.21f * _e422))) * (0.43f + (0.78f * _e428.x)));
    let _e434 = old_1;
    let _e435 = young_2;
    let _e436 = pink;
    let _e437 = dust_2;
    return vec4<f32>(_e434, _e435, _e436, _e437);
}

fn dustGalaxy(p_15: vec2<f32>, r_7: f32, width_12: f32, sombrero: bool) -> vec4<f32> {
    var p_16: vec2<f32>;
    var r_8: f32;
    var width_13: f32;
    var sombrero_1: bool;
    var large_1: vec4<f32>;
    var mid_2: vec4<f32>;
    var fine_2: vec4<f32>;
    var warp: f32;
    var ring_1: f32;
    var outer_1: f32;
    var split: f32;
    var strip: f32;
    var braid: f32;
    var ribbon_1: f32;
    var clouds_4: f32;

    p_16 = p_15;
    r_8 = r_7;
    width_13 = width_12;
    sombrero_1 = sombrero;
    let _e56 = p_16;
    let _e57 = galaxySeed;
    let _e63 = width_13;
    let _e64 = grain((_e56 + vec2((_e57 * 7.7f))), 14f, _e63);
    large_1 = _e64;
    let _e66 = p_16;
    let _e67 = galaxySeed;
    let _e72 = large_1;
    let _e81 = width_13;
    let _e82 = grain(((_e66 - vec2((_e67 * 5.4f))) + ((_e72.yw - vec2(0.5f)) * 0.046f)), 72.3f, _e81);
    mid_2 = _e82;
    let _e84 = p_16;
    let _e85 = galaxySeed;
    let _e90 = mid_2;
    let _e99 = width_13;
    let _e100 = grain(((_e84 + vec2((_e85 * 2.6f))) + ((_e90.yz - vec2(0.5f)) * 0.018f)), 227f, _e99);
    fine_2 = _e100;
    let _e102 = large_1;
    warp = (_e102.x - 0.5f);
    let _e107 = r_8;
    let _e111 = warp;
    let _e116 = gaussian((((_e107 - 0.738f) + (0.013f * _e111)) / 0.157f));
    ring_1 = _e116;
    let _e121 = r_8;
    outer_1 = (1f - smoothstep(0.98f, 1.17f, _e121));
    let _e129 = mid_2;
    let _e133 = fine_2;
    split = (1f - smoothstep(0.035f, 0.18f, abs((((0.58f * _e129.y) + (0.38f * _e133.x)) - 0.487f))));
    let _e143 = sombrero_1;
    if _e143 {
        {
            let _e144 = r_8;
            let _e148 = warp;
            let _e153 = gaussian((((_e144 - 0.718f) + (0.03f * _e148)) / 0.077f));
            strip = _e153;
            let _e155 = r_8;
            let _e159 = warp;
            let _e164 = gaussian((((_e155 - 0.847f) + (0.032f * _e159)) / 0.034f));
            braid = _e164;
            let _e167 = ring_1;
            let _e172 = r_8;
            let _e178 = ring_1;
            let _e181 = fine_2;
            let _e186 = outer_1;
            let _e188 = ring_1;
            let _e191 = strip;
            let _e195 = braid;
            let _e201 = mid_2;
            let _e206 = split;
            return vec4<f32>(((0.087f * _e167) + (0.15f * exp((-4.4f * _e172)))), ((0.022f * _e178) * (0.4f + _e181.y)), 0f, ((_e186 * (((0.55f * _e188) + (0.43f * _e191)) + (0.28f * _e195))) * ((0.47f + (0.57f * _e201.y)) + (0.34f * _e206))));
        }
    }
    let _e213 = large_1;
    let _e219 = r_8;
    let _e222 = r_8;
    ribbon_1 = (((0.41f + (0.79f * _e213.y)) * smoothstep(0.039f, 0.2f, _e219)) * exp((-(_e222) * 2.2f)));
    let _e230 = large_1;
    let _e234 = mid_2;
    let _e239 = fine_2;
    clouds_4 = pow((((0.55f * _e230.z) + (0.32f * _e234.x)) + (0.26f * _e239.y)), 2f);
    let _e247 = ribbon_1;
    let _e250 = ribbon_1;
    let _e252 = clouds_4;
    let _e255 = ribbon_1;
    let _e257 = split;
    let _e259 = clouds_4;
    let _e261 = outer_1;
    let _e263 = ribbon_1;
    let _e267 = split;
    let _e271 = mid_2;
    let _e277 = ring_1;
    let _e283 = fine_2;
    return vec4<f32>((0.039f * _e247), ((0.018f * _e250) * _e252), (((0.026f * _e255) * _e257) * _e259), ((_e261 * (((2.08f * _e263) * ((0.48f + (0.85f * _e267)) + (0.42f * _e271.w))) + (0.21f * _e277))) * (0.72f + (0.68f * _e283.w))));
}

fn impact_3(ray_4: vec3<f32>, flatten: f32) -> f32 {
    var ray_5: vec3<f32>;
    var flatten_1: f32;
    var stretch: vec3<f32>;

    ray_5 = ray_4;
    flatten_1 = flatten;
    let _e54 = flatten_1;
    stretch = vec3<f32>(1f, (1f / _e54), 1f);
    let _e59 = galaxyEye;
    let _e60 = stretch;
    let _e62 = ray_5;
    let _e63 = stretch;
    return length(cross((_e59 * _e60), normalize((_e62 * _e63))));
}

fn spheroid(ray_6: vec3<f32>, profile_4: i32) -> vec3<f32> {
    var ray_7: vec3<f32>;
    var profile_5: i32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var b_1: f32;
    var core_3: f32 = 0.067f;
    var head: f32 = 0.69f;
    var halo: f32 = 0.079f;
    var nucleus: f32;
    var local_11: f32;
    var local_12: f32;
    var extended: f32;
    var envelope_1: f32;
    var color: vec3<f32>;

    ray_7 = ray_6;
    profile_5 = profile_4;
    let _e52 = ray_7;
    let _e53 = profile_5;
    if (_e53 == 8i) {
        local_10 = 0.83f;
    } else {
        let _e57 = profile_5;
        if (_e57 == 6i) {
            local_9 = 0.72f;
        } else {
            let _e61 = profile_5;
            if (_e61 == 7i) {
                local_8 = 0.54f;
            } else {
                local_8 = 0.49f;
            }
            let _e67 = local_8;
            local_9 = _e67;
        }
        let _e69 = local_9;
        local_10 = _e69;
    }
    let _e71 = local_10;
    let _e72 = impact_3(_e52, _e71);
    b_1 = _e72;
    let _e80 = profile_5;
    if (_e80 == 1i) {
        {
            core_3 = 0.072f;
            head = 1.38f;
            halo = 0.15f;
        }
    } else {
        let _e86 = profile_5;
        if (_e86 == 2i) {
            {
                core_3 = 0.053f;
                head = 0.35f;
                halo = 0.036f;
            }
        } else {
            let _e92 = profile_5;
            let _e95 = profile_5;
            if ((_e92 == 3i) || (_e95 == 4i)) {
                {
                    core_3 = 0.069f;
                    head = 0.065f;
                    halo = 0.015f;
                }
            } else {
                let _e102 = profile_5;
                if (_e102 == 5i) {
                    {
                        core_3 = 0.079f;
                        head = 0.95f;
                        halo = 0.092f;
                    }
                } else {
                    let _e108 = profile_5;
                    if (_e108 == 6i) {
                        {
                            core_3 = 0.103f;
                            head = 1.57f;
                            halo = 0.51f;
                        }
                    } else {
                        let _e114 = profile_5;
                        if (_e114 == 7i) {
                            {
                                core_3 = 0.129f;
                                head = 1.88f;
                                halo = 0.44f;
                            }
                        } else {
                            let _e120 = profile_5;
                            if (_e120 == 8i) {
                                {
                                    core_3 = 0.087f;
                                    head = 1.81f;
                                    halo = 0.37f;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e126 = head;
    let _e128 = b_1;
    let _e129 = core_3;
    let _e131 = squared((_e128 / _e129));
    nucleus = (_e126 * pow((1f + _e131), -1.42f));
    let _e138 = halo;
    let _e139 = b_1;
    let _e141 = profile_5;
    if (_e141 == 6i) {
        local_12 = 4.25f;
    } else {
        let _e145 = profile_5;
        let _e148 = profile_5;
        if ((_e145 == 7i) || (_e148 == 8i)) {
            local_11 = 4.7f;
        } else {
            local_11 = 5.7f;
        }
        let _e155 = local_11;
        local_12 = _e155;
    }
    let _e157 = local_12;
    extended = (_e138 * exp((-(_e139) * _e157)));
    let _e165 = b_1;
    envelope_1 = (1f - smoothstep(0.86f, 1.25f, _e165));
    let _e175 = b_1;
    color = mix(OLD, vec3<f32>(1f, 0.88f, 0.71f), vec3((0.35f + (0.32f * exp((-(_e175) * 12f))))));
    let _e185 = color;
    let _e186 = nucleus;
    let _e187 = extended;
    let _e190 = envelope_1;
    return ((_e185 * (_e186 + _e187)) * _e190);
}

fn jet(ray_8: vec3<f32>, width_14: f32, m87_: bool) -> vec3<f32> {
    var ray_9: vec3<f32>;
    var width_15: f32;
    var m87_1: bool;
    var local_13: vec3<f32>;
    var axis_1: vec3<f32>;
    var normal: vec3<f32>;
    var side2_: f32;
    var altitude: f32;
    var r_9: f32;
    var local_14: f32;
    var jetLength: f32;
    var local_15: f32;
    var width0_: f32;
    var spread_2: f32;
    var cord: f32;
    var knots: f32;
    var end: f32;
    var glow_1: f32;
    var local_16: f32;

    ray_9 = ray_8;
    width_15 = width_14;
    m87_1 = m87_;
    let _e54 = m87_1;
    if _e54 {
        local_13 = vec3<f32>(0.3f, 0.944f, -0.152f);
    } else {
        local_13 = vec3<f32>(0.12f, 0.98f, 0.15f);
    }
    let _e65 = local_13;
    axis_1 = normalize(_e65);
    let _e68 = axis_1;
    let _e69 = ray_9;
    normal = cross(_e68, _e69);
    let _e73 = normal;
    let _e74 = normal;
    side2_ = max(0.00004f, dot(_e73, _e74));
    let _e78 = galaxyEye;
    let _e79 = ray_9;
    let _e81 = normal;
    let _e83 = side2_;
    altitude = (dot(cross(_e78, _e79), _e81) / _e83);
    let _e86 = galaxyEye;
    let _e87 = axis_1;
    let _e88 = altitude;
    let _e91 = ray_9;
    r_9 = length(cross((_e86 - (_e87 * _e88)), _e91));
    let _e95 = m87_1;
    if _e95 {
        local_14 = 0.117f;
    } else {
        local_14 = 0.115f;
    }
    let _e99 = local_14;
    jetLength = _e99;
    let _e101 = m87_1;
    if _e101 {
        local_15 = 0.0042f;
    } else {
        local_15 = 0.0025f;
    }
    let _e105 = local_15;
    let _e107 = altitude;
    width0_ = (_e105 + (max(0f, _e107) * 0.038f));
    let _e113 = width0_;
    let _e114 = width_15;
    spread_2 = length(vec2<f32>(_e113, (_e114 * 0.57f)));
    let _e120 = r_9;
    let _e121 = spread_2;
    let _e123 = gaussian((_e120 / _e121));
    let _e124 = width0_;
    let _e126 = spread_2;
    cord = ((_e123 * _e124) / _e126);
    let _e131 = altitude;
    let _e136 = gaussian(((_e131 - 0.032f) / 0.0071f));
    let _e140 = altitude;
    let _e145 = gaussian(((_e140 - 0.049f) / 0.004f));
    let _e149 = altitude;
    let _e154 = gaussian(((_e149 - 0.076f) / 0.0079f));
    let _e158 = altitude;
    let _e163 = gaussian(((_e158 - 0.098f) / 0.0059f));
    knots = ((((0.2f + (0.75f * _e136)) + (0.56f * _e145)) + (0.97f * _e154)) + (0.28f * _e163));
    let _e168 = jetLength;
    let _e171 = jetLength;
    let _e172 = altitude;
    end = (1f - smoothstep((_e168 * 0.62f), _e171, _e172));
    let _e176 = r_9;
    let _e177 = spread_2;
    let _e181 = gaussian((_e176 / (_e177 * 3.8f)));
    glow_1 = (_e181 * 0.067f);
    let _e187 = altitude;
    let _e189 = end;
    let _e191 = cord;
    let _e192 = knots;
    let _e194 = m87_1;
    if _e194 {
        local_16 = 1.34f;
    } else {
        local_16 = 0.61f;
    }
    let _e198 = local_16;
    let _e200 = glow_1;
    return (((smoothstep(0.009f, 0.022f, _e187) * _e189) * (((_e191 * _e192) * _e198) + _e200)) * vec3<f32>(0.454f, 0.668f, 1f));
}

fn globulars(ray_10: vec3<f32>, anchor: vec3<f32>, closest_1: f32, width_16: f32) -> vec3<f32> {
    var ray_11: vec3<f32>;
    var anchor_1: vec3<f32>;
    var closest_2: f32;
    var width_17: f32;
    var glow_2: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var height_2: f32;
    var t: f32;
    var p_17: vec3<f32>;
    var q_5: vec2<f32>;
    var cell_2: vec2<f32>;
    var chart_1: vec2<f32>;
    var data_2: vec4<f32>;
    var density: f32;
    var center_1: vec2<f32>;
    var offset: vec3<f32>;
    var impact_4: f32;
    var resolution: f32;
    var visible: f32;
    var energy: f32;

    ray_11 = ray_10;
    anchor_1 = anchor;
    closest_2 = closest_1;
    width_17 = width_16;
    let _e59 = ray_11;
    if (abs(_e59.y) < 0.085f) {
        let _e64 = glow_2;
        return _e64;
    }
    loop {
        let _e67 = i_1;
        if !((_e67 < 5i)) {
            break;
        }
        {
            let _e75 = i_1;
            height_2 = (0.178f * (f32(_e75) - 2f));
            let _e81 = height_2;
            let _e82 = anchor_1;
            let _e85 = ray_11;
            t = ((_e81 - _e82.y) / _e85.y);
            let _e89 = t;
            let _e90 = closest_2;
            if ((_e89 + _e90) <= 0f) {
                continue;
            }
            let _e94 = anchor_1;
            let _e95 = t;
            let _e96 = ray_11;
            p_17 = (_e94 + (_e95 * _e96));
            let _e100 = p_17;
            q_5 = (_e100.xz * 66f);
            let _e105 = q_5;
            cell_2 = floor(_e105);
            let _e108 = cell_2;
            let _e109 = i_1;
            let _e113 = i_1;
            chart_1 = (((_e108 + vec2<f32>((f32(_e109) * 31.4f), (f32(_e113) * 13.17f))) + vec2(0.5f)) / vec2(256f));
            let _e126 = chart_1;
            let _e128 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, _e126, 0f);
            data_2 = _e128;
            let _e130 = p_17;
            let _e131 = p_17;
            density = exp((-(dot(_e130, _e131)) * 5.1f));
            let _e138 = data_2;
            let _e141 = density;
            if (_e138.w < (1f - (_e141 * 0.086f))) {
                continue;
            }
            let _e146 = cell_2;
            let _e150 = data_2;
            center_1 = ((_e146 + vec2(0.5f)) + ((_e150.yz - vec2(0.5f)) * 0.49f));
            let _e159 = center_1;
            let _e163 = p_17;
            let _e167 = center_1;
            let _e171 = p_17;
            offset = vec3<f32>(((_e159.x / 66f) - _e163.x), 0f, ((_e167.y / 66f) - _e171.z));
            let _e176 = ray_11;
            let _e177 = offset;
            impact_4 = length(cross(_e176, _e177));
            let _e181 = width_17;
            resolution = length(vec2<f32>((_e181 * 0.61f), 0.00112f));
            let _e189 = resolution;
            visible = (0.00112f / _e189);
            let _e193 = impact_4;
            let _e194 = resolution;
            let _e196 = gaussian((_e193 / _e194));
            let _e199 = impact_4;
            let _e200 = resolution;
            let _e204 = gaussian((_e199 / (_e200 * 2.9f)));
            energy = ((0.25f * _e196) + (0.051f * _e204));
            let _e208 = glow_2;
            let _e217 = data_2;
            let _e221 = energy;
            let _e223 = visible;
            let _e225 = visible;
            glow_2 = (_e208 + (((mix(vec3<f32>(1f, 0.53f, 0.29f), vec3<f32>(0.6f, 0.78f, 1f), vec3(_e217.x)) * _e221) * _e223) * _e225));
        }
        continuing {
            let _e71 = i_1;
            i_1 = (_e71 + 1i);
        }
    }
    let _e228 = glow_2;
    let _e231 = ray_11;
    return (_e228 * smoothstep(0.085f, 0.18f, abs(_e231.y)));
}

fn unresolved(ray_12: vec3<f32>, pixel_4: f32, profile_6: i32) -> vec3<f32> {
    var ray_13: vec3<f32>;
    var pixel_5: f32;
    var profile_7: i32;
    var chord: vec3<f32>;
    var width_18: f32;
    var offset_1: f32;
    var ratio: f32;
    var visible_1: f32;
    var light_1: f32;
    var halo_1: f32;
    var local_17: f32;
    var color_1: vec3<f32>;

    ray_13 = ray_12;
    pixel_5 = pixel_4;
    profile_7 = profile_6;
    let _e54 = ray_13;
    let _e55 = galaxyDirection;
    chord = cross(_e54, _e55);
    let _e58 = pixel_5;
    let _e61 = galaxyAngular;
    width_18 = length(vec2<f32>((_e58 * 0.7f), (_e61 * 0.34f)));
    let _e67 = chord;
    offset_1 = length(_e67);
    let _e70 = galaxyAngular;
    let _e71 = pixel_5;
    ratio = (_e70 / max(_e71, 0.0000001f));
    let _e77 = ratio;
    let _e78 = ratio;
    visible_1 = min(1f, ((_e77 * _e78) * 1.8f));
    let _e84 = offset_1;
    let _e85 = width_18;
    let _e87 = gaussian((_e84 / _e85));
    light_1 = _e87;
    let _e89 = offset_1;
    let _e90 = width_18;
    let _e94 = gaussian((_e89 / (_e90 * 2.1f)));
    halo_1 = _e94;
    let _e104 = profile_7;
    if (_e104 >= 6i) {
        local_17 = 0.84f;
    } else {
        local_17 = 0.25f;
    }
    let _e110 = local_17;
    color_1 = mix(vec3<f32>(0.51f, 0.67f, 0.95f), vec3<f32>(0.95f, 0.76f, 0.58f), vec3(_e110));
    let _e114 = color_1;
    let _e115 = visible_1;
    let _e118 = light_1;
    let _e121 = halo_1;
    return ((_e114 * _e115) * ((0.315f * _e118) + (0.08f * _e121)));
}

fn pv_main() {
    var world: vec3<f32>;
    var pixel_6: f32;
    var angle_1: f32;
    var profile_8: i32;
    var gain: f32;
    var ratio_1: f32;
    var ray_14: vec3<f32>;
    var extent_1: vec3<f32>;
    var eye: vec3<f32>;
    var direction: vec3<f32>;
    var speed: f32;
    var line: vec3<f32>;
    var chord_1: vec3<f32>;
    var determinant_: f32;
    var halfPath: f32;
    var closest_3: f32;
    var anchor_2: vec3<f32>;
    var footprint: f32;
    var observerDistance: f32;
    var bulge_1: vec3<f32>;
    var total: vec3<f32> = vec3(0f);
    var transmission_2: vec3<f32> = vec3(1f);
    var sites: vec3<f32> = vec3(0f);
    var start: f32;
    var end_1: f32;
    var local_18: f32;
    var local_19: f32;
    var slab: f32;
    var t_1: f32;
    var exit: f32;
    var span: f32;
    var narrow: bool;
    var detail: f32;
    var inclination: f32;
    var centerSpan: f32;
    var local_20: f32;
    var samples: f32;
    var width_19: f32;
    var spiralDetail: bool;
    var diskTime: f32;
    var p_18: vec2<f32>;
    var r_10: f32;
    var dt: f32;
    var dy_2: f32;
    var i_2: i32 = 0i;
    var loc: vec3<f32>;
    var local_21: f32;
    var offset_2: f32;
    var p_19: vec2<f32>;
    var r_11: f32;
    var density_1: vec4<f32>;
    var warp_1: f32;
    var height_3: f32;
    var local_22: f32;
    var local_23: f32;
    var local_24: f32;
    var dH: f32;
    var disk_1: f32;
    var gas: f32;
    var lane_2: f32;
    var optical: f32;
    var extinction: vec3<f32>;
    var diskTint: vec3<f32>;
    var youngTint: vec3<f32>;
    var light_2: vec3<f32>;
    var glow_3: vec3<f32>;
    var energy_1: vec3<f32>;
    var rgb: vec3<f32>;
    var alpha: f32;

    let _e48 = vRay_1;
    world = normalize(_e48);
    let _e51 = world;
    let _e52 = dpdx(_e51);
    let _e54 = world;
    let _e55 = pv_dFdy_2(_e54);
    pixel_6 = max(length(_e52), length(_e55));
    let _e59 = world;
    let _e60 = galaxyDirection;
    angle_1 = dot(_e59, _e60);
    let _e63 = galaxyShape;
    profile_8 = i32(_e63.x);
    let _e67 = galaxyOptics;
    let _e74 = galaxyOptics;
    gain = (pow(clamp(_e67.z, 0.04f, 24f), 0.74f) * _e74.y);
    let _e78 = angle_1;
    let _e82 = galaxyAngular;
    if ((_e78 < -0.03f) && (_e82 < 0.78f)) {
        {
            pv_fragColor = vec4(0f);
            return;
        }
    }
    let _e88 = galaxyAngular;
    let _e89 = pixel_6;
    ratio_1 = (_e88 / max(_e89, 0.0000001f));
    let _e94 = ratio_1;
    if (_e94 < 3f) {
        {
            let _e97 = world;
            let _e98 = pixel_6;
            let _e99 = profile_8;
            let _e100 = unresolved(_e97, _e98, _e99);
            let _e101 = gain;
            let _e102 = (_e100 * _e101);
            pv_fragColor = vec4<f32>(_e102.x, _e102.y, _e102.z, 0f);
            return;
        }
    }
    let _e108 = galaxyBasis;
    let _e109 = world;
    ray_14 = (_e108 * _e109);
    let _e114 = galaxyOptics;
    extent_1 = vec3<f32>(1f, (1f / _e114.x), 1f);
    let _e120 = galaxyEye;
    let _e121 = extent_1;
    eye = (_e120 * _e121);
    let _e124 = ray_14;
    let _e125 = extent_1;
    direction = (_e124 * _e125);
    let _e128 = direction;
    speed = length(_e128);
    let _e131 = direction;
    let _e132 = speed;
    line = (_e131 / vec3(_e132));
    let _e136 = eye;
    let _e137 = line;
    chord_1 = cross(_e136, _e137);
    let _e143 = chord_1;
    let _e144 = chord_1;
    determinant_ = (1.6384f - dot(_e143, _e144));
    let _e148 = determinant_;
    if (_e148 <= 0f) {
        {
            pv_fragColor = vec4(0f);
            return;
        }
    }
    let _e153 = determinant_;
    let _e155 = speed;
    halfPath = (sqrt(_e153) / _e155);
    let _e158 = eye;
    let _e159 = line;
    let _e162 = speed;
    closest_3 = (-(dot(_e158, _e159)) / _e162);
    let _e165 = closest_3;
    let _e166 = halfPath;
    if ((_e165 + _e166) <= 0f) {
        {
            pv_fragColor = vec4(0f);
            return;
        }
    }
    let _e172 = line;
    let _e173 = chord_1;
    let _e175 = extent_1;
    anchor_2 = (cross(_e172, _e173) / _e175);
    let _e179 = pixel_6;
    let _e181 = closest_3;
    footprint = max(0.000024f, (_e179 * max(0.35f, _e181)));
    let _e186 = galaxyEye;
    observerDistance = length(_e186);
    let _e189 = ray_14;
    let _e190 = profile_8;
    let _e191 = spheroid(_e189, _e190);
    bulge_1 = _e191;
    let _e193 = observerDistance;
    if (_e193 < 0.79f) {
        let _e196 = bulge_1;
        let _e200 = galaxyEye;
        let _e201 = ray_14;
        bulge_1 = (_e196 * smoothstep(-0.046f, 0.043f, -(dot(_e200, _e201))));
    }
    let _e215 = profile_8;
    if (_e215 != 8i) {
        {
            let _e218 = closest_3;
            let _e220 = halfPath;
            start = max(-(_e218), -(_e220));
            let _e224 = halfPath;
            end_1 = _e224;
            let _e226 = profile_8;
            let _e229 = profile_8;
            if ((_e226 == 3i) || (_e229 == 4i)) {
                local_19 = 0.185f;
            } else {
                let _e234 = profile_8;
                if (_e234 == 6i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.119f;
                }
                let _e240 = local_18;
                local_19 = _e240;
            }
            let _e242 = local_19;
            slab = _e242;
            let _e244 = ray_14;
            if (abs(_e244.y) > 0.001f) {
                {
                    let _e249 = slab;
                    let _e251 = anchor_2;
                    let _e254 = ray_14;
                    t_1 = ((-(_e249) - _e251.y) / _e254.y);
                    let _e258 = slab;
                    let _e259 = anchor_2;
                    let _e262 = ray_14;
                    exit = ((_e258 - _e259.y) / _e262.y);
                    let _e266 = start;
                    let _e267 = t_1;
                    let _e268 = exit;
                    start = max(_e266, min(_e267, _e268));
                    let _e271 = end_1;
                    let _e272 = t_1;
                    let _e273 = exit;
                    end_1 = min(_e271, max(_e272, _e273));
                }
            }
            let _e276 = end_1;
            let _e277 = start;
            span = (_e276 - _e277);
            let _e280 = ray_14;
            let _e285 = anchor_2;
            let _e288 = slab;
            narrow = ((abs(_e280.y) < 0.055f) && (abs(_e285.y) > (_e288 + 0.08f)));
            let _e294 = span;
            let _e297 = narrow;
            if ((_e294 > 0f) && !(_e297)) {
                {
                    let _e300 = galaxyOptics;
                    detail = _e300.w;
                    let _e303 = galaxyEye;
                    let _e307 = observerDistance;
                    inclination = (abs(_e303.y) / max(0.001f, _e307));
                    let _e312 = slab;
                    let _e316 = galaxyAngular;
                    let _e321 = inclination;
                    centerSpan = (((2f * _e312) * (1f + (0.27f * _e316))) / max(0.051f, _e321));
                    let _e325 = galaxyInterior;
                    if (_e325 > 0.5f) {
                        let _e330 = detail;
                        local_20 = mix(12f, 20f, _e330);
                    } else {
                        let _e332 = centerSpan;
                        let _e335 = detail;
                        let _e340 = detail;
                        let _e344 = detail;
                        local_20 = ceil(clamp((_e332 * mix(13f, 24f, _e335)), mix(6f, 9f, _e340), mix(20f, 34f, _e344)));
                    }
                    let _e349 = local_20;
                    samples = _e349;
                    let _e351 = footprint;
                    let _e352 = galaxyInterior;
                    width_19 = max(_e351, (_e352 * 0.011f));
                    let _e357 = profile_8;
                    let _e360 = profile_8;
                    let _e364 = detail;
                    spiralDetail = (((_e357 == 1i) || (_e360 == 5i)) && (_e364 > 0.5f));
                    let _e369 = spiralDetail;
                    let _e370 = width_19;
                    let _e374 = ray_14;
                    if ((_e369 && (_e370 < 0.007f)) && (abs(_e374.y) > 0.16f)) {
                        {
                            let _e380 = anchor_2;
                            let _e383 = ray_14;
                            diskTime = (-(_e380.y) / _e383.y);
                            let _e387 = anchor_2;
                            let _e388 = diskTime;
                            let _e389 = ray_14;
                            p_18 = (_e387 + (_e388 * _e389)).xz;
                            let _e394 = diskTime;
                            let _e395 = p_18;
                            let _e396 = p_18;
                            let _e398 = diskWarp(_e395, length(_e396));
                            let _e399 = ray_14;
                            diskTime = (_e394 + (_e398 / _e399.y));
                            let _e403 = anchor_2;
                            let _e404 = diskTime;
                            let _e405 = ray_14;
                            p_18 = (_e403 + (_e404 * _e405)).xz;
                            let _e409 = p_18;
                            r_10 = length(_e409);
                            let _e412 = r_10;
                            let _e415 = diskTime;
                            let _e416 = start;
                            let _e419 = diskTime;
                            let _e420 = end_1;
                            if (((_e412 < 1.12f) && (_e415 >= _e416)) && (_e419 <= _e420)) {
                                let _e423 = p_18;
                                let _e424 = ray_14;
                                let _e425 = width_19;
                                let _e426 = p_18;
                                let _e427 = r_10;
                                let _e428 = width_19;
                                let _e429 = profile_8;
                                let _e430 = spiral(_e426, _e427, _e428, _e429);
                                let _e431 = profile_8;
                                let _e432 = spiralSites(_e423, _e424, _e425, _e430, _e431);
                                let _e435 = ray_14;
                                let _e443 = width_19;
                                let _e450 = r_10;
                                sites = (((_e432 * smoothstep(0.16f, 0.44f, abs(_e435.y))) * (1f - smoothstep(0.0029f, 0.007f, _e443))) * (1f - smoothstep(0.96f, 1.12f, _e450)));
                            }
                        }
                    }
                    let _e454 = span;
                    let _e455 = samples;
                    dt = (_e454 / _e455);
                    let _e458 = ray_14;
                    let _e460 = dt;
                    dy_2 = (_e458.y * _e460);
                    loop {
                        let _e465 = i_2;
                        if !((_e465 < 34i)) {
                            break;
                        }
                        {
                            let _e472 = i_2;
                            let _e474 = samples;
                            if (f32(_e472) >= _e474) {
                                break;
                            }
                            let _e476 = anchor_2;
                            let _e477 = start;
                            let _e478 = i_2;
                            let _e482 = dt;
                            let _e485 = ray_14;
                            loc = (_e476 + ((_e477 + ((f32(_e478) + 0.5f) * _e482)) * _e485));
                            let _e489 = spiralDetail;
                            if _e489 {
                                let _e491 = i_2;
                                local_21 = (0.28f * (fract(((f32(_e491) + 0.5f) * 0.618034f)) - 0.5f));
                            } else {
                                local_21 = 0f;
                            }
                            let _e503 = local_21;
                            offset_2 = _e503;
                            let _e505 = loc;
                            let _e507 = ray_14;
                            let _e509 = offset_2;
                            let _e510 = dt;
                            p_19 = (_e505.xz + (_e507.xz * (_e509 * _e510)));
                            let _e515 = p_19;
                            r_11 = length(_e515);
                            let _e518 = r_11;
                            if (_e518 > 1.17f) {
                                continue;
                            }
                            let _e522 = profile_8;
                            let _e525 = profile_8;
                            if ((_e522 == 3i) || (_e525 == 4i)) {
                                let _e529 = p_19;
                                let _e530 = r_11;
                                let _e531 = width_19;
                                let _e532 = profile_8;
                                let _e535 = irregular(_e529, _e530, _e531, (_e532 == 4i));
                                density_1 = _e535;
                            } else {
                                let _e536 = profile_8;
                                let _e539 = profile_8;
                                if ((_e536 == 6i) || (_e539 == 7i)) {
                                    let _e543 = p_19;
                                    let _e544 = r_11;
                                    let _e545 = width_19;
                                    let _e546 = profile_8;
                                    let _e549 = dustGalaxy(_e543, _e544, _e545, (_e546 == 7i));
                                    density_1 = _e549;
                                } else {
                                    let _e550 = p_19;
                                    let _e551 = r_11;
                                    let _e552 = width_19;
                                    let _e553 = profile_8;
                                    let _e554 = spiral(_e550, _e551, _e552, _e553);
                                    density_1 = _e554;
                                }
                            }
                            let _e555 = p_19;
                            let _e556 = r_11;
                            let _e557 = diskWarp(_e555, _e556);
                            warp_1 = _e557;
                            let _e559 = profile_8;
                            if (_e559 == 6i) {
                                let _e564 = p_19;
                                let _e568 = p_19;
                                let _e576 = p_19;
                                warp_1 = ((0.029f * sin(((5.5f * _e564.x) - (2.4f * _e568.y)))) + (0.014f * sin((7f * _e576.y))));
                            }
                            let _e582 = loc;
                            let _e584 = warp_1;
                            height_3 = (_e582.y - _e584);
                            let _e587 = profile_8;
                            if (_e587 == 7i) {
                                local_24 = 0.008f;
                            } else {
                                let _e591 = profile_8;
                                if (_e591 == 6i) {
                                    local_23 = 0.013f;
                                } else {
                                    let _e595 = profile_8;
                                    let _e598 = profile_8;
                                    if ((_e595 == 3i) || (_e598 == 4i)) {
                                        local_22 = 0.032f;
                                    } else {
                                        local_22 = 0.0093f;
                                    }
                                    let _e605 = local_22;
                                    local_23 = _e605;
                                }
                                let _e607 = local_23;
                                local_24 = _e607;
                            }
                            let _e609 = local_24;
                            dH = _e609;
                            let _e611 = height_3;
                            let _e612 = dy_2;
                            let _e615 = r_11;
                            let _e618 = column(_e611, _e612, (0.021f + (0.025f * _e615)));
                            disk_1 = _e618;
                            let _e620 = height_3;
                            let _e621 = dy_2;
                            let _e624 = r_11;
                            let _e627 = column(_e620, _e621, (0.011f + (0.012f * _e624)));
                            gas = _e627;
                            let _e629 = height_3;
                            let _e630 = dy_2;
                            let _e631 = dH;
                            let _e632 = footprint;
                            let _e637 = column(_e629, _e630, length(vec2<f32>(_e631, (_e632 * 0.43f))));
                            lane_2 = _e637;
                            let _e639 = density_1;
                            let _e641 = lane_2;
                            let _e643 = dt;
                            optical = ((_e639.w * _e641) * _e643);
                            let _e655 = optical;
                            extinction = exp((vec3<f32>(-0.73f, -1.02f, -1.46f) * _e655));
                            let _e665 = r_11;
                            diskTint = mix(OLD, vec3<f32>(1f, 0.891f, 0.759f), vec3((0.4f + (0.21f * cos((_e665 * 4.4f))))));
                            let _e676 = galaxyTint;
                            youngTint = (YOUNG * mix(vec3(1f), (_e676 * vec3<f32>(2.02f, 1.35f, 1f)), vec3(0.29f)));
                            let _e687 = diskTint;
                            let _e688 = density_1;
                            let _e691 = disk_1;
                            let _e697 = density_1;
                            let _e700 = disk_1;
                            let _e705 = youngTint;
                            let _e706 = density_1;
                            let _e709 = gas;
                            light_2 = ((((_e687 * _e688.x) * _e691) + (((vec3<f32>(0.245f, 0.46f, 0.91f) * _e697.y) * _e700) * 0.18f)) + ((_e705 * _e706.y) * _e709));
                            let _e713 = light_2;
                            let _e714 = density_1;
                            let _e717 = gas;
                            light_2 = (_e713 + (((ION * _e714.z) * _e717) * 1.4f));
                            let _e722 = total;
                            let _e723 = transmission_2;
                            let _e724 = extinction;
                            let _e727 = light_2;
                            let _e729 = dt;
                            total = (_e722 + (((_e723 * sqrt(_e724)) * _e727) * _e729));
                            let _e732 = transmission_2;
                            let _e733 = extinction;
                            transmission_2 = (_e732 * _e733);
                        }
                        continuing {
                            let _e469 = i_2;
                            i_2 = (_e469 + 1i);
                        }
                    }
                }
            }
        }
    }
    let _e735 = bulge_1;
    let _e738 = transmission_2;
    let _e743 = sites;
    let _e744 = transmission_2;
    glow_3 = ((_e735 * (vec3(0.42f) + (0.58f * _e738))) + (_e743 * sqrt(_e744)));
    let _e749 = profile_8;
    if (_e749 == 5i) {
        {
            let _e752 = glow_3;
            let _e753 = ray_14;
            let _e754 = footprint;
            let _e755 = transmission_2;
            let _e756 = companion(_e753, _e754, _e755);
            glow_3 = (_e752 + _e756);
        }
    }
    let _e758 = profile_8;
    let _e761 = profile_8;
    if ((_e758 == 8i) || (_e761 == 6i)) {
        let _e765 = glow_3;
        let _e766 = ray_14;
        let _e767 = footprint;
        let _e768 = profile_8;
        let _e771 = jet(_e766, _e767, (_e768 == 8i));
        glow_3 = (_e765 + _e771);
    }
    let _e773 = profile_8;
    let _e776 = ratio_1;
    let _e780 = galaxyOptics;
    if (((_e773 == 8i) && (_e776 > 65f)) && (_e780.w > 0.5f)) {
        let _e785 = glow_3;
        let _e786 = ray_14;
        let _e787 = anchor_2;
        let _e788 = closest_3;
        let _e789 = footprint;
        let _e790 = globulars(_e786, _e787, _e788, _e789);
        let _e793 = ratio_1;
        glow_3 = (_e785 + (_e790 * smoothstep(65f, 108f, _e793)));
    }
    let _e799 = total;
    let _e800 = glow_3;
    energy_1 = max(vec3(0f), (_e799 + _e800));
    let _e805 = energy_1;
    let _e807 = gain;
    rgb = pow((vec3(1f) - exp(((-(_e805) * _e807) * 1.35f))), vec3(0.7f));
    let _e818 = rgb;
    let _e819 = world;
    let _e820 = pixel_6;
    let _e821 = profile_8;
    let _e822 = unresolved(_e819, _e820, _e821);
    let _e823 = gain;
    let _e828 = ratio_1;
    rgb = mix(_e818, (_e822 * _e823), vec3((1f - smoothstep(3f, 7f, _e828))));
    let _e834 = transmission_2;
    let _e843 = ratio_1;
    alpha = ((1f - dot(_e834, vec3<f32>(0.25f, 0.55f, 0.2f))) * smoothstep(3f, 7f, _e843));
    let _e847 = rgb;
    let _e850 = min(_e847, vec3(0.996f));
    let _e851 = alpha;
    pv_fragColor = vec4<f32>(_e850.x, _e850.y, _e850.z, _e851);
    return;
}

fn main_1() {
    let _e48 = pv_uniforms;
    galaxyBasis = _e48.pv_galaxyBasis;
    let _e50 = pv_uniforms;
    galaxyEye = _e50.pv_galaxyEye;
    let _e52 = pv_uniforms;
    galaxyDirection = _e52.pv_galaxyDirection;
    let _e54 = pv_uniforms;
    galaxyTint = _e54.pv_galaxyTint;
    let _e56 = pv_uniforms;
    galaxyShape = _e56.pv_galaxyShape;
    let _e58 = pv_uniforms;
    galaxyOptics = _e58.pv_galaxyOptics;
    let _e60 = pv_uniforms;
    galaxySeed = _e60.pv_galaxySeed;
    let _e62 = pv_uniforms;
    galaxyAngular = _e62.pv_galaxyAngular;
    let _e64 = pv_uniforms;
    galaxyInterior = _e64.pv_galaxyInterior;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e70 = pv_fragColor;
    return FragmentOutput(_e70);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`galaxyBasis`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`galaxyEye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`galaxyDirection`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`galaxyTint`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`galaxyShape`,type:`vec4`,count:1,array:!1,offset:176,stride:16,columns:1,rows:4,kind:`float`},{name:`galaxyOptics`,type:`vec4`,count:1,array:!1,offset:192,stride:16,columns:1,rows:4,kind:`float`},{name:`galaxySeed`,type:`float`,count:1,array:!1,offset:208,stride:4,columns:1,rows:1,kind:`float`},{name:`galaxyAngular`,type:`float`,count:1,array:!1,offset:212,stride:4,columns:1,rows:1,kind:`float`},{name:`galaxyInterior`,type:`float`,count:1,array:!1,offset:216,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:224,textures:[{name:`galaxyNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};