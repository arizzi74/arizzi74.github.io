var e={label:`monolith-shell`,vertex:`struct PeriluneUniforms {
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
    pv_foregroundA: vec4<f32>,
    pv_moment: mat3x3<f32>,
    pv_flatten: f32,
    pv_c: f32,
    pv_progress: f32,
    pv_novaAge: f32,
    pv_activity: f32,
    pv_opacityScale: f32,
    pv_exposure: f32,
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

    let _e47 = position_1;
    let _e49 = uClip;
    let _e52 = uClip;
    p = ((_e47.xy * _e49.zw) + _e52.xy);
    let _e56 = p;
    vScreen = _e56;
    let _e57 = uLook;
    let _e58 = uRight;
    let _e59 = p;
    let _e62 = uSize;
    let _e66 = uUp;
    let _e67 = p;
    let _e70 = uSize;
    vRay = ((_e57 + ((_e58 * _e59.x) * _e62.x)) + ((_e66 * _e67.y) * _e70.y));
    let _e75 = p;
    gl_Position = vec4<f32>(_e75.x, _e75.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e48 = pv_uniforms;
    uRight = _e48.pv_uRight;
    let _e50 = pv_uniforms;
    uUp = _e50.pv_uUp;
    let _e52 = pv_uniforms;
    uLook = _e52.pv_uLook;
    let _e54 = pv_uniforms;
    uSize = _e54.pv_uSize;
    let _e56 = pv_uniforms;
    uClip = _e56.pv_uClip;
    pv_main();
    let _e59 = gl_Position;
    let _e61 = gl_Position;
    gl_Position.z = ((_e59.z + _e61.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e58 = vRay;
    let _e60 = vScreen;
    let _e62 = gl_Position;
    return VertexOutput(_e58, _e60, _e62);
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
    pv_foregroundA: vec4<f32>,
    pv_moment: mat3x3<f32>,
    pv_flatten: f32,
    pv_c: f32,
    pv_progress: f32,
    pv_novaAge: f32,
    pv_activity: f32,
    pv_opacityScale: f32,
    pv_exposure: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const SHELL: f32 = 1.006f;

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> light: vec3<f32>;
var<private> foregroundA: vec4<f32>;
var<private> moment: mat3x3<f32>;
var<private> flatten: f32;
var<private> c: f32;
var<private> progress: f32;
var<private> novaAge: f32;
var<private> activity: f32;
var<private> opacityScale: f32;
var<private> exposure: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e60 = value_1;
    let _e61 = dpdy(_e60);
    return -(_e61);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e60 = value_3;
    let _e61 = dpdy(_e60);
    return -(_e61);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e60 = value_5;
    let _e61 = dpdy(_e60);
    return -(_e61);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e60 = value_7;
    let _e61 = dpdy(_e60);
    return -(_e61);
}

fn noiseField(point: vec3<f32>) -> f32 {
    var point_1: vec3<f32>;
    var cell: vec3<f32>;
    var f: vec3<f32>;
    var p: vec2<f32>;

    point_1 = point;
    let _e62 = point_1;
    cell = floor(_e62);
    let _e65 = point_1;
    f = fract(_e65);
    let _e68 = f;
    let _e69 = f;
    let _e73 = f;
    f = ((_e68 * _e69) * (vec3(3f) - (2f * _e73)));
    let _e78 = cell;
    let _e80 = f;
    let _e86 = cell;
    p = ((_e78.xy + _e80.xy) + (vec2<f32>(37f, 17f) * _e86.z));
    let _e91 = p;
    let _e99 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e91 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e101 = p;
    let _e110 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e101 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e112 = f;
    return mix(_e99.x, _e110.x, _e112.z);
}

fn randomCell(id: vec2<f32>) -> f32 {
    var id_1: vec2<f32>;

    id_1 = id;
    let _e62 = id_1;
    let _e64 = vec2(256f);
    let _e76 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e62 - (floor((_e62 / _e64)) * _e64)) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e76.x;
}

fn arrivalAt(p_1: vec3<f32>, detail: f32) -> f32 {
    var p_2: vec3<f32>;
    var detail_1: f32;
    var shear: f32;
    var age: f32;
    var wind: vec3<f32>;
    var channel: f32;
    var ridges: f32;
    var breakup: f32;

    p_2 = p_1;
    detail_1 = detail;
    let _e65 = p_2;
    let _e74 = p_2;
    shear = ((0.118f * sin(((_e65.y * 8f) - 0.48f))) + (0.037f * cos((_e74.y * 19.6f))));
    let _e82 = p_2;
    let _e84 = shear;
    let _e86 = shear;
    let _e88 = shear;
    let _e91 = shear;
    let _e96 = p_2;
    let _e98 = (mat2x2<f32>(vec2<f32>(cos(_e84), sin(_e86)), vec2<f32>(-(sin(_e88)), cos(_e91))) * _e96.xz);
    p_2.x = _e98.x;
    p_2.z = _e98.y;
    let _e105 = p_2;
    age = (0.173f + (0.546f * length((_e105 - vec3<f32>(-0.821f, 0.519f, 0.24f)))));
    let _e116 = age;
    let _e119 = p_2;
    age = min(_e116, (0.331f + (0.469f * length((_e119 - vec3<f32>(-0.739f, -0.253f, -0.625f))))));
    let _e132 = age;
    let _e135 = p_2;
    age = min(_e132, (0.361f + (0.457f * length((_e135 - vec3<f32>(0.11f, 0.189f, 0.976f))))));
    let _e145 = age;
    let _e148 = p_2;
    age = min(_e145, (0.427f + (0.454f * length((_e148 - vec3<f32>(0.306f, 0.934f, -0.187f))))));
    let _e159 = age;
    let _e162 = p_2;
    age = min(_e159, (0.297f + (0.511f * length((_e162 - vec3<f32>(0.866f, -0.151f, -0.477f))))));
    let _e174 = age;
    let _e177 = p_2;
    age = min(_e174, (0.476f + (0.493f * length((_e177 - vec3<f32>(-0.164f, -0.98f, 0.114f))))));
    let _e189 = p_2;
    wind = (_e189 * vec3<f32>(3.4f, 6.1f, 3.4f));
    let _e196 = wind;
    let _e202 = noiseField((_e196 + vec3<f32>(8.7f, 1.3f, 9.1f)));
    channel = _e202;
    let _e205 = wind;
    let _e208 = channel;
    let _e212 = noiseField(((3.7f * _e205) + vec3((2.35f * _e208))));
    ridges = _e212;
    let _e215 = wind;
    let _e218 = ridges;
    let _e222 = noiseField(((13.9f * _e215) + vec3((4.2f * _e218))));
    breakup = _e222;
    let _e224 = age;
    let _e226 = channel;
    let _e231 = ridges;
    let _e237 = breakup;
    let _e241 = detail_1;
    let _e246 = age;
    age = (_e224 + ((((0.187f * (_e226 - 0.5f)) + (0.118f * (_e231 - 0.5f))) + ((0.071f * (_e237 - 0.5f)) * _e241)) * smoothstep(0.15f, 0.43f, _e246)));
    let _e250 = age;
    return clamp(_e250, 0.151f, 0.861f);
}

fn pv_main() {
    var ray: vec3<f32>;
    var dir: vec3<f32>;
    var a: f32;
    var local: vec3<f32>;
    var angular: vec3<f32>;
    var disc: f32;
    var aa: f32;
    var hit: vec3<f32>;
    var n: vec3<f32>;
    var footprint: f32;
    var normal: vec3<f32>;
    var mu: f32;
    var rim: f32;
    var detail_2: f32;
    var birth: f32;
    var age_1: f32;
    var rows: f32 = 146f;
    var latitude: f32;
    var longitude: f32;
    var row: f32;
    var band: f32;
    var columns: f32;
    var u: f32;
    var cell_1: vec2<f32>;
    var index: vec2<f32>;
    var seed: f32;
    var size: f32;
    var resolved: f32;
    var uv: vec2<f32>;
    var border: vec2<f32>;
    var dist: f32;
    var grow: f32;
    var edge: f32;
    var plate: f32;
    var shade: f32;
    var mask: f32;
    var limb: f32;
    var sunlight: f32;
    var day: f32;
    var halfVector: vec3<f32>;
    var frost: f32;
    var metal: f32;
    var ice: vec3<f32> = vec3<f32>(0.54f, 0.691f, 0.935f);
    var bronze: vec3<f32> = vec3<f32>(1f, 0.802f, 0.631f);
    var ground: vec3<f32>;
    var bevel: f32;
    var fresh: f32;
    var fineBorder: vec2<f32>;
    var fineDist: f32;
    var hairline: f32;
    var heat: f32;
    var compression: f32;
    var stress: f32;
    var fissure: f32;
    var phase: f32;
    var pulse: f32;
    var hot: f32;
    var vein: f32;
    var copper: vec3<f32> = vec3<f32>(1f, 0.465f, 0.171f);
    var color: vec3<f32>;

    let _e60 = vRay_1;
    ray = normalize(_e60);
    let _e63 = ray;
    let _e64 = axisX;
    let _e66 = ray;
    let _e67 = axisY;
    let _e69 = flatten;
    let _e71 = ray;
    let _e72 = axisZ;
    dir = vec3<f32>(dot(_e63, _e64), (dot(_e66, _e67) * _e69), dot(_e71, _e72));
    let _e76 = dir;
    let _e77 = dir;
    a = dot(_e76, _e77);
    let _e80 = c;
    if (_e80 > 1f) {
        let _e83 = moment;
        let _e84 = vScreen_1;
        let _e90 = vRay_1;
        local = ((_e83 * vec3<f32>(_e84.x, _e84.y, 1f)) / vec3(length(_e90)));
    } else {
        let _e94 = eye;
        let _e95 = dir;
        local = cross(_e94, _e95);
    }
    let _e98 = local;
    angular = _e98;
    let _e103 = a;
    let _e105 = angular;
    let _e106 = angular;
    disc = ((1.0120361f * _e103) - dot(_e105, _e106));
    let _e111 = disc;
    let _e112 = fwidth(_e111);
    aa = max(0.000001f, (_e112 * 0.6f));
    let _e117 = dir;
    let _e118 = angular;
    let _e121 = disc;
    let _e124 = dir;
    let _e127 = a;
    hit = ((cross(_e117, _e118) - (sqrt(max(0f, _e121)) * _e124)) / vec3(_e127));
    let _e131 = hit;
    n = (_e131 / vec3(1.006f));
    let _e136 = n;
    let _e137 = dpdx(_e136);
    let _e139 = n;
    let _e140 = pv_dFdy_2(_e139);
    footprint = max(length(_e137), length(_e140));
    let _e144 = disc;
    let _e145 = aa;
    let _e148 = eye;
    let _e149 = dir;
    if ((_e144 < -(_e145)) || (dot(_e148, _e149) >= 0f)) {
        discard;
    }
    let _e154 = foregroundA;
    let _e158 = ray;
    let _e159 = foregroundA;
    let _e165 = ray;
    let _e166 = foregroundA;
    let _e170 = foregroundA;
    if (((_e154.w > 0f) && (dot(_e158, _e159.xyz) > 0f)) && (length(cross(_e165, _e166.xyz)) < _e170.w)) {
        discard;
    }
    let _e174 = n;
    let _e176 = flatten;
    normal = normalize((_e174 * vec3<f32>(1f, _e176, 1f)));
    let _e183 = disc;
    let _e185 = a;
    mu = (sqrt((max(0f, _e183) / _e185)) / SHELL);
    let _e191 = mu;
    rim = pow(clamp((1f - _e191), 0f, 1f), 3f);
    let _e202 = footprint;
    detail_2 = (1f - smoothstep(0.009f, 0.058f, _e202));
    let _e206 = n;
    let _e207 = detail_2;
    let _e208 = arrivalAt(_e206, _e207);
    birth = _e208;
    let _e210 = progress;
    let _e211 = birth;
    age_1 = (_e210 - _e211);
    let _e214 = age_1;
    if (_e214 < -0.106f) {
        discard;
    }
    let _e220 = n;
    latitude = ((asin(clamp(_e220.y, -1f, 1f)) / PI) + 0.5f);
    let _e231 = n;
    let _e233 = n;
    longitude = ((atan2(_e231.z, _e233.x) / 6.2831855f) + 0.5f);
    let _e243 = rows;
    let _e246 = latitude;
    let _e247 = rows;
    row = min((_e243 - 0.001f), (_e246 * _e247));
    let _e251 = row;
    band = floor(_e251);
    let _e256 = rows;
    let _e258 = band;
    let _e262 = rows;
    columns = max(4f, floor((((4.62f * _e256) * sin((((_e258 + 0.5f) * PI) / _e262))) + 0.5f)));
    let _e271 = longitude;
    let _e272 = columns;
    let _e274 = band;
    let _e277 = randomCell(vec2<f32>(_e274, 41f));
    u = ((_e271 * _e272) + _e277);
    let _e280 = u;
    let _e281 = row;
    cell_1 = vec2<f32>(_e280, _e281);
    let _e284 = u;
    let _e285 = floor(_e284);
    let _e286 = columns;
    let _e291 = band;
    index = vec2<f32>((_e285 - (floor((_e285 / _e286)) * _e286)), _e291);
    let _e294 = index;
    let _e295 = randomCell(_e294);
    seed = _e295;
    let _e297 = footprint;
    let _e298 = rows;
    size = clamp(((_e297 * _e298) / PI), 0.0001f, 2f);
    let _e308 = size;
    resolved = (1f - smoothstep(0.16f, 0.88f, _e308));
    let _e312 = cell_1;
    uv = (fract(_e312) - vec2(0.5f));
    let _e319 = uv;
    border = (vec2(0.5f) - abs(_e319));
    let _e324 = border;
    let _e328 = border;
    dist = min((_e324.x * 0.433f), _e328.y);
    let _e332 = age_1;
    let _e334 = seed;
    let _e340 = resolved;
    grow = (_e332 + ((0.104f * (_e334 - 0.5f)) * (0.36f + (0.64f * _e340))));
    let _e349 = resolved;
    edge = (0.004f + (0.064f * (1f - _e349)));
    let _e354 = edge;
    let _e356 = edge;
    let _e357 = grow;
    let _e359 = dist;
    let _e363 = resolved;
    plate = smoothstep(-(_e354), _e356, (_e357 + (min(0.034f, (_e359 * 0.19f)) * _e363)));
    let _e371 = age_1;
    let _e373 = plate;
    let _e374 = resolved;
    plate = mix(smoothstep(-0.046f, 0.044f, _e371), _e373, _e374);
    let _e376 = plate;
    let _e380 = progress;
    plate = mix(_e376, 1f, smoothstep(0.888f, 0.94f, _e380));
    let _e386 = age_1;
    shade = (smoothstep(-0.098f, 0.023f, _e386) * 0.66f);
    let _e391 = plate;
    let _e393 = plate;
    let _e395 = shade;
    mask = (_e391 + ((1f - _e393) * _e395));
    let _e399 = aa;
    let _e401 = aa;
    let _e402 = disc;
    limb = smoothstep(-(_e399), _e401, _e402);
    let _e405 = normal;
    let _e406 = light;
    sunlight = dot(_e405, _e406);
    let _e412 = sunlight;
    day = smoothstep(-0.13f, 0.91f, _e412);
    let _e415 = light;
    let _e416 = ray;
    let _e417 = axisX;
    let _e419 = ray;
    let _e420 = axisY;
    let _e422 = ray;
    let _e423 = axisZ;
    halfVector = (_e415 - vec3<f32>(dot(_e416, _e417), dot(_e419, _e420), dot(_e422, _e423)));
    let _e428 = normal;
    let _e429 = halfVector;
    let _e432 = halfVector;
    frost = pow(clamp((dot(_e428, _e429) / max(0.0001f, length(_e432))), 0f, 1f), 41f);
    let _e443 = day;
    let _e448 = seed;
    let _e453 = resolved;
    metal = ((0.29f + (_e443 * 0.71f)) * (0.68f + (((_e448 - 0.5f) * 0.8f) * _e453)));
    let _e472 = ice;
    let _e473 = metal;
    let _e477 = rim;
    ground = (vec3<f32>(0.005f, 0.007f, 0.012f) + ((_e472 * _e473) * (0.042f + (0.113f * _e477))));
    let _e483 = ground;
    let _e484 = bronze;
    let _e486 = frost;
    let _e489 = day;
    let _e494 = seed;
    let _e495 = resolved;
    ground = (_e483 + ((_e484 * ((0.066f * _e486) + (0.014f * _e489))) * (0.68f + (_e494 * _e495))));
    let _e503 = size;
    let _e507 = dist;
    bevel = (1f - smoothstep(0f, (0.009f + (_e503 * 0.81f)), _e507));
    let _e511 = ground;
    let _e512 = ice;
    let _e513 = bronze;
    let _e514 = day;
    let _e517 = bevel;
    let _e519 = resolved;
    let _e523 = day;
    let _e527 = rim;
    ground = (_e511 + (((mix(_e512, _e513, vec3(_e514)) * _e517) * _e519) * ((0.026f + (0.047f * _e523)) + (0.066f * _e527))));
    let _e535 = grow;
    let _e540 = grow;
    fresh = (smoothstep(-0.012f, 0.025f, _e535) * (1f - smoothstep(0.024f, 0.131f, _e540)));
    let _e545 = ground;
    let _e546 = bronze;
    let _e547 = day;
    let _e549 = resolved;
    let _e551 = fresh;
    let _e554 = bevel;
    let _e557 = seed;
    ground = (_e545 + ((((_e546 * _e547) * _e549) * _e551) * ((0.083f * _e554) + (0.179f * pow(_e557, 7f)))));
    let _e565 = cell_1;
    fineBorder = (vec2(0.5f) - abs((fract((_e565 * 4f)) - vec2(0.5f))));
    let _e576 = fineBorder;
    let _e580 = fineBorder;
    fineDist = min((_e576.x * 0.433f), _e580.y);
    let _e587 = size;
    let _e591 = fineDist;
    let _e597 = size;
    hairline = ((1f - smoothstep(0f, (0.017f + (_e587 * 2f)), _e591)) * (1f - smoothstep(0.034f, 0.12f, _e597)));
    let _e602 = ground;
    let _e603 = ice;
    let _e604 = hairline;
    let _e608 = day;
    ground = (_e602 + ((_e603 * _e604) * (0.019f + (0.026f * _e608))));
    let _e613 = ground;
    let _e614 = ice;
    let _e615 = rim;
    let _e621 = day;
    ground = (_e613 + ((_e614 * pow(_e615, 2f)) * (0.101f + (0.25f * _e621))));
    let _e628 = progress;
    heat = smoothstep(0.683f, 0.966f, _e628);
    let _e633 = novaAge;
    compression = smoothstep(0f, 2.85f, _e633);
    let _e636 = n;
    let _e640 = n;
    let _e643 = noiseField((_e640 * 2.96f));
    let _e647 = noiseField(((_e636 * 6.28f) + vec3((3.1f * _e643))));
    stress = _e647;
    let _e653 = compression;
    let _e656 = stress;
    fissure = (1f - smoothstep(0.016f, (0.194f + (0.075f * _e653)), abs((_e656 - 0.528f))));
    let _e663 = progress;
    let _e666 = novaAge;
    phase = ((_e663 * 29f) + (_e666 * 0.57f));
    let _e672 = activity;
    let _e675 = phase;
    let _e676 = stress;
    pulse = (1f + ((_e672 * 0.16f) * sin((_e675 + (_e676 * 24f)))));
    let _e684 = heat;
    let _e685 = pulse;
    let _e688 = fissure;
    let _e695 = seed;
    hot = (((_e684 * _e685) * (0.29f + (_e688 * 0.71f))) * (0.19f + (0.81f * _e695)));
    let _e701 = bevel;
    let _e702 = resolved;
    let _e705 = hairline;
    vein = (mix(0.046f, _e701, _e702) + (0.093f * _e705));
    let _e714 = ground;
    let _e715 = copper;
    let _e716 = hot;
    let _e720 = compression;
    let _e724 = vein;
    let _e726 = fissure;
    let _e730 = compression;
    ground = (_e714 + (((_e715 * _e716) * (0.42f + (0.86f * _e720))) * ((_e724 + (0.068f * _e726)) + (0.065f * _e730))));
    let _e735 = ground;
    let _e740 = heat;
    let _e742 = rim;
    let _e748 = compression;
    ground = (_e735 + (((vec3<f32>(1f, 0.481f, 0.215f) * _e740) * pow(_e742, 1.45f)) * (0.075f + (0.31f * _e748))));
    let _e753 = ground;
    let _e754 = plate;
    let _e757 = mask;
    color = ((_e753 * _e754) / vec3(max(0.0001f, _e757)));
    let _e762 = color;
    let _e763 = exposure;
    let _e764 = (_e762 * _e763);
    let _e765 = limb;
    let _e766 = mask;
    let _e768 = opacityScale;
    pv_fragColor = vec4<f32>(_e764.x, _e764.y, _e764.z, ((_e765 * _e766) * _e768));
    return;
}

fn main_1() {
    let _e60 = pv_uniforms;
    axisX = _e60.pv_axisX;
    let _e62 = pv_uniforms;
    axisY = _e62.pv_axisY;
    let _e64 = pv_uniforms;
    axisZ = _e64.pv_axisZ;
    let _e66 = pv_uniforms;
    eye = _e66.pv_eye;
    let _e68 = pv_uniforms;
    light = _e68.pv_light;
    let _e70 = pv_uniforms;
    foregroundA = _e70.pv_foregroundA;
    let _e72 = pv_uniforms;
    moment = _e72.pv_moment;
    let _e74 = pv_uniforms;
    flatten = _e74.pv_flatten;
    let _e76 = pv_uniforms;
    c = _e76.pv_c;
    let _e78 = pv_uniforms;
    progress = _e78.pv_progress;
    let _e80 = pv_uniforms;
    novaAge = _e80.pv_novaAge;
    let _e82 = pv_uniforms;
    activity = _e82.pv_activity;
    let _e84 = pv_uniforms;
    opacityScale = _e84.pv_opacityScale;
    let _e86 = pv_uniforms;
    exposure = _e86.pv_exposure;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    main_1();
    let _e86 = pv_fragColor;
    return FragmentOutput(_e86);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:112,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:160,stride:16,columns:1,rows:4,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:176,stride:48,columns:3,rows:3,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:224,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:228,stride:4,columns:1,rows:1,kind:`float`},{name:`progress`,type:`float`,count:1,array:!1,offset:232,stride:4,columns:1,rows:1,kind:`float`},{name:`novaAge`,type:`float`,count:1,array:!1,offset:236,stride:4,columns:1,rows:1,kind:`float`},{name:`activity`,type:`float`,count:1,array:!1,offset:240,stride:4,columns:1,rows:1,kind:`float`},{name:`opacityScale`,type:`float`,count:1,array:!1,offset:244,stride:4,columns:1,rows:1,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:248,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:256,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};