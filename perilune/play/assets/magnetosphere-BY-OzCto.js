var e={label:`magnetosphere`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_light: vec3<f32>,
    pv_magnetic: vec3<f32>,
    pv_flatten: f32,
    pv_phase: f32,
    pv_altitude: f32,
    pv_samples: i32,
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

    let _e39 = position_1;
    let _e41 = uClip;
    let _e44 = uClip;
    p = ((_e39.xy * _e41.zw) + _e44.xy);
    let _e48 = p;
    vScreen = _e48;
    let _e49 = uLook;
    let _e50 = uRight;
    let _e51 = p;
    let _e54 = uSize;
    let _e58 = uUp;
    let _e59 = p;
    let _e62 = uSize;
    vRay = ((_e49 + ((_e50 * _e51.x) * _e54.x)) + ((_e58 * _e59.y) * _e62.y));
    let _e67 = p;
    gl_Position = vec4<f32>(_e67.x, _e67.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e40 = pv_uniforms;
    uRight = _e40.pv_uRight;
    let _e42 = pv_uniforms;
    uUp = _e42.pv_uUp;
    let _e44 = pv_uniforms;
    uLook = _e44.pv_uLook;
    let _e46 = pv_uniforms;
    uSize = _e46.pv_uSize;
    let _e48 = pv_uniforms;
    uClip = _e48.pv_uClip;
    pv_main();
    let _e51 = gl_Position;
    let _e53 = gl_Position;
    gl_Position.z = ((_e51.z + _e53.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e50 = vRay;
    let _e52 = vScreen;
    let _e54 = gl_Position;
    return VertexOutput(_e50, _e52, _e54);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_light: vec3<f32>,
    pv_magnetic: vec3<f32>,
    pv_flatten: f32,
    pv_phase: f32,
    pv_altitude: f32,
    pv_samples: i32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const R: f32 = 6378.137f;
const low: f32 = 1.0130132f;
const high: f32 = 1.0528368f;

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> light: vec3<f32>;
var<private> magnetic: vec3<f32>;
var<private> flatten: f32;
var<private> phase: f32;
var<private> altitude: f32;
var<private> samples: i32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_flow_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_flow_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn sq(t: f32) -> f32 {
    var t_1: f32;

    t_1 = t;
    let _e50 = t_1;
    let _e51 = t_1;
    return (_e50 * _e51);
}

fn bell(t_2: f32) -> f32 {
    var t_3: f32;

    t_3 = t_2;
    let _e50 = t_3;
    let _e52 = t_3;
    return exp((-(_e50) * _e52));
}

fn turbulence(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;
    var t_4: vec2<f32>;
    var u: vec2<f32>;

    p_1 = p;
    let _e50 = p_1;
    t_4 = floor(_e50);
    let _e53 = p_1;
    u = fract(_e53);
    let _e56 = t_4;
    let _e57 = u;
    let _e58 = u;
    let _e62 = u;
    let _e75 = textureSampleLevel(pv_flow_texture, pv_flow_sampler, (((_e56 + ((_e57 * _e58) * (vec2(3f) - (2f * _e62)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e75;
}

fn curtains(p_2: vec3<f32>, h: f32, e1_: vec3<f32>, e2_: vec3<f32>) -> vec3<f32> {
    var p_3: vec3<f32>;
    var h_1: f32;
    var e1_1: vec3<f32>;
    var e2_1: vec3<f32>;
    var r: f32;
    var unit: vec3<f32>;
    var latitude: f32;
    var night: f32;
    var polar: vec2<f32>;
    var rad: f32;
    var angle: vec2<f32>;
    var wave: vec2<f32>;
    var side: f32;
    var base: f32;
    var across: f32;
    var ring: vec2<f32>;
    var broad: vec4<f32>;
    var vortex: vec2<f32>;
    var arc: vec4<f32>;
    var warp: vec2<f32>;
    var fold: vec4<f32>;
    var fold2_: vec4<f32>;
    var ribbon: f32;
    var broadGlow: f32;
    var fine: f32;
    var narrow: f32;
    var farArc: f32;
    var bands: f32;
    var raylets: f32;
    var intensity: f32;
    var floorKm: f32;
    var z: f32;
    var green: f32;
    var red: f32;
    var nitrogen: f32;
    var emissive: vec3<f32>;

    p_3 = p_2;
    h_1 = h;
    e1_1 = e1_;
    e2_1 = e2_;
    let _e56 = p_3;
    r = length(_e56);
    let _e59 = p_3;
    let _e60 = r;
    unit = (_e59 / vec3(_e60));
    let _e64 = unit;
    let _e65 = magnetic;
    latitude = dot(_e64, _e65);
    let _e73 = unit;
    let _e74 = light;
    night = (1f - smoothstep(-0.31f, -0.015f, dot(_e73, _e74)));
    let _e79 = latitude;
    let _e83 = night;
    if ((abs(_e79) < 0.844f) || (_e83 < 0.003f)) {
        return vec3(0f);
    }
    let _e89 = unit;
    let _e90 = e1_1;
    let _e92 = unit;
    let _e93 = e2_1;
    let _e96 = r;
    polar = (vec2<f32>(dot(_e89, _e90), dot(_e92, _e93)) / vec2(sqrt(_e96)));
    let _e101 = polar;
    rad = length(_e101);
    let _e104 = polar;
    let _e105 = rad;
    angle = (_e104 / vec2(max(_e105, 0.0001f)));
    let _e111 = phase;
    let _e115 = phase;
    wave = vec2<f32>(sin((_e111 * 6f)), cos((_e115 * 6f)));
    let _e121 = latitude;
    side = sign(_e121);
    let _e126 = angle;
    let _e134 = side;
    let _e138 = phase;
    base = (((0.361f + (0.017f * dot(_e126, vec2<f32>(0.76f, 0.64f)))) + (0.012f * _e134)) + (0.0035f * cos((_e138 * 12f))));
    let _e145 = rad;
    let _e146 = base;
    across = (_e145 - _e146);
    let _e149 = across;
    if (abs(_e149) > 0.124f) {
        return vec3(0f);
    }
    let _e155 = angle;
    let _e158 = side;
    ring = ((_e155 * 11f) + vec2((_e158 * 33f)));
    let _e164 = ring;
    let _e167 = wave;
    let _e171 = turbulence(((_e164 * 0.326f) + (_e167 * 0.79f)));
    broad = _e171;
    let _e173 = broad;
    vortex = ((_e173.yz - vec2(0.5f)) * 2f);
    let _e181 = ring;
    let _e184 = wave;
    let _e188 = vortex;
    let _e190 = turbulence((((_e181 * 0.897f) + (_e184 * 1.1f)) + _e188));
    arc = _e190;
    let _e192 = ring;
    let _e195 = vortex;
    let _e199 = arc;
    let _e207 = wave;
    warp = ((((_e192 * 2.88f) + (_e195 * 1.95f)) + ((_e199.xy - vec2(0.5f)) * 1.3f)) + (_e207 * 1.6f));
    let _e212 = warp;
    let _e213 = turbulence(_e212);
    fold = _e213;
    let _e216 = warp;
    let _e218 = fold;
    let _e223 = vortex;
    let _e225 = wave;
    let _e227 = turbulence(((((4.35f * _e216) + (_e218.zw * 2f)) + _e223) + _e225));
    fold2_ = _e227;
    let _e229 = across;
    let _e231 = broad;
    let _e238 = arc;
    let _e245 = fold;
    let _e252 = fold2_;
    ribbon = ((((_e229 + (0.064f * (_e231.x - 0.5f))) + (0.028f * (_e238.z - 0.5f))) + (0.012f * (_e245.x - 0.5f))) + (0.0023f * (_e252.x - 0.5f)));
    let _e259 = ribbon;
    let _e262 = bell((_e259 * 29f));
    broadGlow = _e262;
    let _e264 = ribbon;
    let _e267 = bell((_e264 * 193f));
    fine = _e267;
    let _e269 = ribbon;
    let _e273 = arc;
    let _e281 = bell((((_e269 + 0.011f) + (0.014f * (_e273.y - 0.5f))) * 322f));
    narrow = _e281;
    let _e283 = ribbon;
    let _e287 = arc;
    let _e294 = fold;
    farArc = (((_e283 - 0.046f) + (0.037f * (_e287.y - 0.5f))) + (0.024f * (_e294.z - 0.5f)));
    let _e302 = fine;
    let _e307 = narrow;
    let _e310 = farArc;
    let _e313 = bell((_e310 * 156f));
    let _e316 = broad;
    let _e323 = ribbon;
    let _e327 = arc;
    let _e335 = bell((((_e323 - 0.019f) - (0.024f * (_e327.w - 0.5f))) * 122f));
    bands = (((((1.45f * _e302) * 0.74f) + (0.7f * _e307)) + (_e313 * (0.09f + (0.63f * _e316.w)))) + (0.27f * _e335));
    let _e341 = fold2_;
    let _e347 = warp;
    let _e349 = wave;
    let _e353 = turbulence(((19f * _e347) + (_e349 * 4.4f)));
    raylets = ((0.62f + (0.82f * _e341.y)) + (0.42f * _e353.z));
    let _e359 = broadGlow;
    let _e361 = bands;
    let _e364 = arc;
    let _e368 = fold;
    let _e374 = raylets;
    let _e379 = broad;
    let _e386 = phase;
    let _e389 = broad;
    intensity = ((((0.064f * _e359) + ((_e361 * ((0.22f + (0.68f * _e364.x)) + (_e368.w * 0.39f))) * _e374)) * (0.47f + (0.84f * _e379.y))) * (0.74f + (0.26f * sin(((_e386 * 4f) + (_e389.x * 8f))))));
    let _e401 = fold2_;
    let _e406 = arc;
    floorKm = ((94f + (12f * _e401.z)) + (7f * _e406.y));
    let _e411 = h_1;
    let _e412 = floorKm;
    z = (_e411 - _e412);
    let _e418 = z;
    let _e421 = z;
    let _e428 = arc;
    green = (smoothstep(-6f, 11f, _e418) * exp((-(max(0f, (_e421 - 8f))) * (0.017f + (0.017f * _e428.y)))));
    let _e436 = h_1;
    let _e440 = arc;
    let _e446 = bell((((_e436 - 227f) - (46f * _e440.x)) / 68f));
    red = _e446;
    let _e448 = z;
    let _e453 = bell(((_e448 + 0.9f) / 8.6f));
    nitrogen = _e453;
    let _e459 = green;
    let _e465 = red;
    let _e474 = nitrogen;
    let _e483 = z;
    let _e488 = bell(((_e483 - 41f) / 41f));
    emissive = ((((vec3<f32>(0.102f, 1.08f, 0.51f) * _e459) + ((vec3<f32>(0.412f, 0.072f, 0.185f) * _e465) * 0.46f)) + ((vec3<f32>(0.56f, 0.099f, 0.46f) * _e474) * 0.68f)) + ((vec3<f32>(0.128f, 0.134f, 0.57f) * _e488) * 0.176f));
    let _e494 = night;
    let _e495 = intensity;
    let _e497 = emissive;
    let _e502 = h_1;
    return (((_e494 * _e495) * _e497) * (1f - smoothstep(291f, 337f, _e502)));
}

fn pv_main() {
    var rd: vec3<f32>;
    var b: f32;
    var c: f32;
    var m: f32;
    var top: f32;
    var root: f32;
    var first: f32;
    var last: f32;
    var inner: f32;
    var exitA: f32;
    var enterB: f32;
    var lengthA: f32;
    var span: f32;
    var p_4: vec3<f32>;
    var sum: vec3<f32> = vec3(0f);
    var tangentKm: f32;
    var dark: f32;
    var atFirst: f32;
    var atLast: f32;
    var east: vec3<f32>;
    var south: vec3<f32>;
    var color: vec3<f32> = vec3(0f);
    var branch: i32 = 0i;
    var outbound: bool;
    var local: f32;
    var innerEnd: f32;
    var local_1: f32;
    var path: f32;
    var local_2: f32;
    var attenuation: f32;
    var z_1: f32;
    var local_3: i32;
    var count: i32;
    var k: f32;
    var part: vec3<f32>;
    var start: f32;
    var j: i32;
    var u_1: f32;
    var stop: f32;
    var t_5: f32;
    var local_4: f32;
    var loc: vec3<f32>;
    var filterByHeight: f32;

    let _e48 = vRay_1;
    let _e49 = axisX;
    let _e51 = vRay_1;
    let _e52 = axisY;
    let _e54 = flatten;
    let _e56 = vRay_1;
    let _e57 = axisZ;
    rd = normalize(vec3<f32>(dot(_e48, _e49), (dot(_e51, _e52) * _e54), dot(_e56, _e57)));
    let _e62 = eye;
    let _e63 = rd;
    b = dot(_e62, _e63);
    let _e66 = eye;
    let _e67 = eye;
    c = dot(_e66, _e67);
    let _e70 = c;
    let _e71 = b;
    let _e72 = b;
    m = (_e70 - (_e71 * _e72));
    let _e79 = m;
    top = (1.1084653f - _e79);
    let _e82 = top;
    if (_e82 <= 0f) {
        discard;
    }
    let _e85 = top;
    root = sqrt(_e85);
    let _e89 = b;
    let _e91 = root;
    first = max(0f, (-(_e89) - _e91));
    let _e95 = b;
    let _e97 = root;
    last = (-(_e95) + _e97);
    let _e100 = m;
    let _e103 = b;
    if ((_e100 < 1f) && (_e103 < 0f)) {
        let _e107 = last;
        let _e108 = b;
        let _e111 = m;
        last = min(_e107, (-(_e108) - sqrt((1f - _e111))));
    }
    let _e116 = last;
    let _e117 = first;
    if (_e116 <= _e117) {
        discard;
    }
    let _e123 = m;
    inner = sqrt(max(0f, (1.0261959f - _e123)));
    let _e128 = b;
    let _e130 = inner;
    let _e132 = first;
    let _e133 = last;
    exitA = clamp((-(_e128) - _e130), _e132, _e133);
    let _e136 = b;
    let _e138 = inner;
    let _e140 = first;
    let _e141 = last;
    enterB = clamp((-(_e136) + _e138), _e140, _e141);
    let _e144 = exitA;
    let _e145 = first;
    lengthA = (_e144 - _e145);
    let _e148 = lengthA;
    let _e149 = last;
    let _e151 = enterB;
    span = ((_e148 + _e149) - _e151);
    let _e154 = span;
    if (_e154 <= 0.00001f) {
        discard;
    }
    let _e157 = eye;
    let _e158 = rd;
    let _e159 = first;
    let _e160 = span;
    p_4 = (_e157 + (_e158 * (_e159 + (_e160 * 0.45f))));
    let _e167 = p_4;
    let _e168 = light;
    let _e172 = eye;
    let _e173 = rd;
    let _e174 = last;
    let _e177 = light;
    if ((dot(_e167, _e168) > 0.42f) && (dot((_e172 + (_e173 * _e174)), _e177) > 0.31f)) {
        discard;
    }
    let _e185 = m;
    let _e188 = b;
    let _e192 = b;
    let _e193 = first;
    if (((_e185 > 1f) && (_e188 < 0f)) && ((_e192 + _e193) < 0f)) {
        {
            let _e198 = m;
            tangentKm = ((sqrt(_e198) - 1f) * R);
            let _e208 = eye;
            let _e209 = rd;
            let _e210 = b;
            let _e213 = light;
            dark = (1f - smoothstep(-0.27f, 0f, dot((_e208 - (_e209 * _e210)), _e213)));
            let _e218 = sum;
            let _e219 = dark;
            let _e224 = tangentKm;
            let _e229 = bell(((_e224 - 91f) / 11f));
            let _e235 = tangentKm;
            let _e240 = bell(((_e235 - 96f) / 6f));
            let _e247 = tangentKm;
            let _e252 = bell(((_e247 - 201f) / 53f));
            sum = (_e218 + (_e219 * (((vec3<f32>(0.018f, 0.069f, 0.056f) * _e229) + (vec3<f32>(0.063f, 0.022f, 0.012f) * _e240)) + (vec3<f32>(0.022f, 0.007f, 0.012f) * _e252))));
        }
    }
    let _e257 = eye;
    let _e258 = rd;
    let _e259 = first;
    let _e262 = magnetic;
    atFirst = dot((_e257 + (_e258 * _e259)), _e262);
    let _e265 = eye;
    let _e266 = rd;
    let _e267 = last;
    let _e270 = magnetic;
    atLast = dot((_e265 + (_e266 * _e267)), _e270);
    let _e273 = atFirst;
    let _e275 = atLast;
    if (max(abs(_e273), abs(_e275)) > 0.84f) {
        {
            let _e280 = magnetic;
            east = normalize(cross(_e280, vec3<f32>(1f, 0f, 0f)));
            let _e288 = east;
            let _e289 = magnetic;
            south = cross(_e288, _e289);
            loop {
                let _e297 = branch;
                if !((_e297 < 2i)) {
                    break;
                }
                {
                    let _e304 = branch;
                    outbound = (_e304 == 1i);
                    let _e308 = outbound;
                    if _e308 {
                        let _e309 = enterB;
                        local = _e309;
                    } else {
                        let _e310 = exitA;
                        local = _e310;
                    }
                    let _e312 = local;
                    innerEnd = _e312;
                    let _e314 = outbound;
                    if _e314 {
                        let _e315 = last;
                        let _e316 = enterB;
                        local_1 = (_e315 - _e316);
                    } else {
                        let _e318 = lengthA;
                        local_1 = _e318;
                    }
                    let _e320 = local_1;
                    path = _e320;
                    let _e322 = path;
                    if (_e322 <= 0.000001f) {
                        continue;
                    }
                    let _e325 = outbound;
                    let _e326 = b;
                    if (_e325 && (_e326 < 0f)) {
                        let _e332 = m;
                        local_2 = smoothstep(1f, 1.014f, _e332);
                    } else {
                        local_2 = 1f;
                    }
                    let _e336 = local_2;
                    attenuation = _e336;
                    let _e338 = attenuation;
                    if (_e338 <= 0.0001f) {
                        continue;
                    }
                    let _e342 = path;
                    z_1 = clamp((1f - (_e342 * 1.76f)), 0.08f, 0.56f);
                    let _e350 = outbound;
                    let _e351 = b;
                    if (_e350 && (_e351 < 0f)) {
                        let _e356 = samples;
                        local_3 = max(6i, (_e356 / 2i));
                    } else {
                        let _e360 = samples;
                        local_3 = _e360;
                    }
                    let _e362 = local_3;
                    count = _e362;
                    let _e365 = count;
                    k = (1f / f32(_e365));
                    part = vec3(0f);
                    start = 0f;
                    j = 0i;
                    loop {
                        let _e376 = j;
                        if !((_e376 < 28i)) {
                            break;
                        }
                        {
                            let _e383 = j;
                            let _e384 = count;
                            if (_e383 >= _e384) {
                                break;
                            }
                            let _e386 = j;
                            let _e390 = k;
                            u_1 = (f32((_e386 + 1i)) * _e390);
                            let _e393 = u_1;
                            let _e395 = z_1;
                            let _e397 = z_1;
                            let _e398 = u_1;
                            stop = (_e393 * ((1f - _e395) + (_e397 * _e398)));
                            let _e404 = start;
                            let _e405 = stop;
                            let _e408 = path;
                            t_5 = ((0.5f * (_e404 + _e405)) * _e408);
                            let _e411 = eye;
                            let _e412 = rd;
                            let _e413 = innerEnd;
                            let _e414 = outbound;
                            if _e414 {
                                let _e415 = t_5;
                                local_4 = _e415;
                            } else {
                                let _e416 = t_5;
                                local_4 = -(_e416);
                            }
                            let _e419 = local_4;
                            loc = (_e411 + (_e412 * (_e413 + _e419)));
                            let _e424 = part;
                            let _e425 = loc;
                            let _e426 = loc;
                            let _e431 = east;
                            let _e432 = south;
                            let _e433 = curtains(_e425, ((length(_e426) - 1f) * R), _e431, _e432);
                            let _e435 = stop;
                            let _e436 = start;
                            let _e438 = path;
                            part = (_e424 + (_e433 * min(93f, (((_e435 - _e436) * _e438) * R))));
                            let _e444 = stop;
                            start = _e444;
                        }
                        continuing {
                            let _e380 = j;
                            j = (_e380 + 1i);
                        }
                    }
                    let _e445 = color;
                    let _e446 = attenuation;
                    let _e447 = part;
                    color = (_e445 + (_e446 * _e447));
                }
                continuing {
                    let _e301 = branch;
                    branch = (_e301 + 1i);
                }
            }
            let _e454 = altitude;
            filterByHeight = mix(0.82f, 1f, smoothstep(0f, 9500f, _e454));
            let _e458 = sum;
            let _e459 = filterByHeight;
            let _e461 = color;
            sum = (_e458 + (_e459 * (vec3(1f) - exp((-(_e461) * 0.0066f)))));
        }
    }
    let _e470 = sum;
    pv_fragColor = vec4<f32>(_e470.x, _e470.y, _e470.z, 1f);
    return;
}

fn main_1() {
    let _e48 = pv_uniforms;
    axisX = _e48.pv_axisX;
    let _e50 = pv_uniforms;
    axisY = _e50.pv_axisY;
    let _e52 = pv_uniforms;
    axisZ = _e52.pv_axisZ;
    let _e54 = pv_uniforms;
    eye = _e54.pv_eye;
    let _e56 = pv_uniforms;
    light = _e56.pv_light;
    let _e58 = pv_uniforms;
    magnetic = _e58.pv_magnetic;
    let _e60 = pv_uniforms;
    flatten = _e60.pv_flatten;
    let _e62 = pv_uniforms;
    phase = _e62.pv_phase;
    let _e64 = pv_uniforms;
    altitude = _e64.pv_altitude;
    let _e66 = pv_uniforms;
    samples = _e66.pv_samples;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e68 = pv_fragColor;
    return FragmentOutput(_e68);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:112,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`magnetic`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:172,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:176,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:180,stride:4,columns:1,rows:1,kind:`float`},{name:`samples`,type:`int`,count:1,array:!1,offset:184,stride:4,columns:1,rows:1,kind:`int`}],uniformByteLength:192,textures:[{name:`flow`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};