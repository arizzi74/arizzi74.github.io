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

    let _e45 = position_1;
    let _e47 = uClip;
    let _e50 = uClip;
    p = ((_e45.xy * _e47.zw) + _e50.xy);
    let _e54 = p;
    vScreen = _e54;
    let _e55 = uLook;
    let _e56 = uRight;
    let _e57 = p;
    let _e60 = uSize;
    let _e64 = uUp;
    let _e65 = p;
    let _e68 = uSize;
    vRay = ((_e55 + ((_e56 * _e57.x) * _e60.x)) + ((_e64 * _e65.y) * _e68.y));
    let _e73 = p;
    gl_Position = vec4<f32>(_e73.x, _e73.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e46 = pv_uniforms;
    uRight = _e46.pv_uRight;
    let _e48 = pv_uniforms;
    uUp = _e48.pv_uUp;
    let _e50 = pv_uniforms;
    uLook = _e50.pv_uLook;
    let _e52 = pv_uniforms;
    uSize = _e52.pv_uSize;
    let _e54 = pv_uniforms;
    uClip = _e54.pv_uClip;
    pv_main();
    let _e57 = gl_Position;
    let _e59 = gl_Position;
    gl_Position.z = ((_e57.z + _e59.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e56 = vRay;
    let _e58 = vScreen;
    let _e60 = gl_Position;
    return VertexOutput(_e56, _e58, _e60);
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
    let _e57 = value_1;
    let _e58 = dpdy(_e57);
    return -(_e58);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e57 = value_3;
    let _e58 = dpdy(_e57);
    return -(_e58);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e57 = value_5;
    let _e58 = dpdy(_e57);
    return -(_e58);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e57 = value_7;
    let _e58 = dpdy(_e57);
    return -(_e58);
}

fn noiseField(point: vec3<f32>) -> f32 {
    var point_1: vec3<f32>;
    var cell: vec3<f32>;
    var f: vec3<f32>;
    var p: vec2<f32>;

    point_1 = point;
    let _e59 = point_1;
    cell = floor(_e59);
    let _e62 = point_1;
    f = fract(_e62);
    let _e65 = f;
    let _e66 = f;
    let _e70 = f;
    f = ((_e65 * _e66) * (vec3(3f) - (2f * _e70)));
    let _e75 = cell;
    let _e77 = f;
    let _e83 = cell;
    p = ((_e75.xy + _e77.xy) + (vec2<f32>(37f, 17f) * _e83.z));
    let _e88 = p;
    let _e96 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e88 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e98 = p;
    let _e107 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e98 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e109 = f;
    return mix(_e96.x, _e107.x, _e109.z);
}

fn randomCell(id: vec2<f32>) -> f32 {
    var id_1: vec2<f32>;

    id_1 = id;
    let _e59 = id_1;
    let _e61 = vec2(256f);
    let _e73 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e59 - (floor((_e59 / _e61)) * _e61)) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e73.x;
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
    let _e62 = p_2;
    let _e71 = p_2;
    shear = ((0.118f * sin(((_e62.y * 8f) - 0.48f))) + (0.037f * cos((_e71.y * 19.6f))));
    let _e79 = p_2;
    let _e81 = shear;
    let _e83 = shear;
    let _e85 = shear;
    let _e88 = shear;
    let _e93 = p_2;
    let _e95 = (mat2x2<f32>(vec2<f32>(cos(_e81), sin(_e83)), vec2<f32>(-(sin(_e85)), cos(_e88))) * _e93.xz);
    p_2.x = _e95.x;
    p_2.z = _e95.y;
    let _e102 = p_2;
    age = (0.173f + (0.546f * length((_e102 - vec3<f32>(-0.821f, 0.519f, 0.24f)))));
    let _e113 = age;
    let _e116 = p_2;
    age = min(_e113, (0.331f + (0.469f * length((_e116 - vec3<f32>(-0.739f, -0.253f, -0.625f))))));
    let _e129 = age;
    let _e132 = p_2;
    age = min(_e129, (0.361f + (0.457f * length((_e132 - vec3<f32>(0.11f, 0.189f, 0.976f))))));
    let _e142 = age;
    let _e145 = p_2;
    age = min(_e142, (0.427f + (0.454f * length((_e145 - vec3<f32>(0.306f, 0.934f, -0.187f))))));
    let _e156 = age;
    let _e159 = p_2;
    age = min(_e156, (0.297f + (0.511f * length((_e159 - vec3<f32>(0.866f, -0.151f, -0.477f))))));
    let _e171 = age;
    let _e174 = p_2;
    age = min(_e171, (0.476f + (0.493f * length((_e174 - vec3<f32>(-0.164f, -0.98f, 0.114f))))));
    let _e186 = p_2;
    wind = (_e186 * vec3<f32>(3.4f, 6.1f, 3.4f));
    let _e193 = wind;
    let _e199 = noiseField((_e193 + vec3<f32>(8.7f, 1.3f, 9.1f)));
    channel = _e199;
    let _e202 = wind;
    let _e205 = channel;
    let _e209 = noiseField(((3.7f * _e202) + vec3((2.35f * _e205))));
    ridges = _e209;
    let _e212 = wind;
    let _e215 = ridges;
    let _e219 = noiseField(((13.9f * _e212) + vec3((4.2f * _e215))));
    breakup = _e219;
    let _e221 = age;
    let _e223 = channel;
    let _e228 = ridges;
    let _e234 = breakup;
    let _e238 = detail_1;
    let _e243 = age;
    age = (_e221 + ((((0.187f * (_e223 - 0.5f)) + (0.118f * (_e228 - 0.5f))) + ((0.071f * (_e234 - 0.5f)) * _e238)) * smoothstep(0.15f, 0.43f, _e243)));
    let _e247 = age;
    return clamp(_e247, 0.151f, 0.861f);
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

    let _e57 = vRay_1;
    ray = normalize(_e57);
    let _e60 = ray;
    let _e61 = axisX;
    let _e63 = ray;
    let _e64 = axisY;
    let _e66 = flatten;
    let _e68 = ray;
    let _e69 = axisZ;
    dir = vec3<f32>(dot(_e60, _e61), (dot(_e63, _e64) * _e66), dot(_e68, _e69));
    let _e73 = dir;
    let _e74 = dir;
    a = dot(_e73, _e74);
    let _e77 = c;
    if (_e77 > 1f) {
        let _e80 = moment;
        let _e81 = vScreen_1;
        let _e87 = vRay_1;
        local = ((_e80 * vec3<f32>(_e81.x, _e81.y, 1f)) / vec3(length(_e87)));
    } else {
        let _e91 = eye;
        let _e92 = dir;
        local = cross(_e91, _e92);
    }
    let _e95 = local;
    angular = _e95;
    let _e100 = a;
    let _e102 = angular;
    let _e103 = angular;
    disc = ((1.0120361f * _e100) - dot(_e102, _e103));
    let _e108 = disc;
    let _e109 = fwidth(_e108);
    aa = max(0.000001f, (_e109 * 0.6f));
    let _e114 = dir;
    let _e115 = angular;
    let _e118 = disc;
    let _e121 = dir;
    let _e124 = a;
    hit = ((cross(_e114, _e115) - (sqrt(max(0f, _e118)) * _e121)) / vec3(_e124));
    let _e128 = hit;
    n = (_e128 / vec3(1.006f));
    let _e133 = n;
    let _e134 = dpdx(_e133);
    let _e136 = n;
    let _e137 = pv_dFdy_2(_e136);
    footprint = max(length(_e134), length(_e137));
    let _e141 = disc;
    let _e142 = aa;
    let _e145 = eye;
    let _e146 = dir;
    if ((_e141 < -(_e142)) || (dot(_e145, _e146) >= 0f)) {
        discard;
    }
    let _e151 = n;
    let _e153 = flatten;
    normal = normalize((_e151 * vec3<f32>(1f, _e153, 1f)));
    let _e160 = disc;
    let _e162 = a;
    mu = (sqrt((max(0f, _e160) / _e162)) / SHELL);
    let _e168 = mu;
    rim = pow(clamp((1f - _e168), 0f, 1f), 3f);
    let _e179 = footprint;
    detail_2 = (1f - smoothstep(0.009f, 0.058f, _e179));
    let _e183 = n;
    let _e184 = detail_2;
    let _e185 = arrivalAt(_e183, _e184);
    birth = _e185;
    let _e187 = progress;
    let _e188 = birth;
    age_1 = (_e187 - _e188);
    let _e191 = age_1;
    if (_e191 < -0.106f) {
        discard;
    }
    let _e197 = n;
    latitude = ((asin(clamp(_e197.y, -1f, 1f)) / PI) + 0.5f);
    let _e208 = n;
    let _e210 = n;
    longitude = ((atan2(_e208.z, _e210.x) / 6.2831855f) + 0.5f);
    let _e220 = rows;
    let _e223 = latitude;
    let _e224 = rows;
    row = min((_e220 - 0.001f), (_e223 * _e224));
    let _e228 = row;
    band = floor(_e228);
    let _e233 = rows;
    let _e235 = band;
    let _e239 = rows;
    columns = max(4f, floor((((4.62f * _e233) * sin((((_e235 + 0.5f) * PI) / _e239))) + 0.5f)));
    let _e248 = longitude;
    let _e249 = columns;
    let _e251 = band;
    let _e254 = randomCell(vec2<f32>(_e251, 41f));
    u = ((_e248 * _e249) + _e254);
    let _e257 = u;
    let _e258 = row;
    cell_1 = vec2<f32>(_e257, _e258);
    let _e261 = u;
    let _e262 = floor(_e261);
    let _e263 = columns;
    let _e268 = band;
    index = vec2<f32>((_e262 - (floor((_e262 / _e263)) * _e263)), _e268);
    let _e271 = index;
    let _e272 = randomCell(_e271);
    seed = _e272;
    let _e274 = footprint;
    let _e275 = rows;
    size = clamp(((_e274 * _e275) / PI), 0.0001f, 2f);
    let _e285 = size;
    resolved = (1f - smoothstep(0.16f, 0.88f, _e285));
    let _e289 = cell_1;
    uv = (fract(_e289) - vec2(0.5f));
    let _e296 = uv;
    border = (vec2(0.5f) - abs(_e296));
    let _e301 = border;
    let _e305 = border;
    dist = min((_e301.x * 0.433f), _e305.y);
    let _e309 = age_1;
    let _e311 = seed;
    let _e317 = resolved;
    grow = (_e309 + ((0.104f * (_e311 - 0.5f)) * (0.36f + (0.64f * _e317))));
    let _e326 = resolved;
    edge = (0.004f + (0.064f * (1f - _e326)));
    let _e331 = edge;
    let _e333 = edge;
    let _e334 = grow;
    let _e336 = dist;
    let _e340 = resolved;
    plate = smoothstep(-(_e331), _e333, (_e334 + (min(0.034f, (_e336 * 0.19f)) * _e340)));
    let _e348 = age_1;
    let _e350 = plate;
    let _e351 = resolved;
    plate = mix(smoothstep(-0.046f, 0.044f, _e348), _e350, _e351);
    let _e353 = plate;
    let _e357 = progress;
    plate = mix(_e353, 1f, smoothstep(0.888f, 0.94f, _e357));
    let _e363 = age_1;
    shade = (smoothstep(-0.098f, 0.023f, _e363) * 0.66f);
    let _e368 = plate;
    let _e370 = plate;
    let _e372 = shade;
    mask = (_e368 + ((1f - _e370) * _e372));
    let _e376 = aa;
    let _e378 = aa;
    let _e379 = disc;
    limb = smoothstep(-(_e376), _e378, _e379);
    let _e382 = normal;
    let _e383 = light;
    sunlight = dot(_e382, _e383);
    let _e389 = sunlight;
    day = smoothstep(-0.13f, 0.91f, _e389);
    let _e392 = light;
    let _e393 = ray;
    let _e394 = axisX;
    let _e396 = ray;
    let _e397 = axisY;
    let _e399 = ray;
    let _e400 = axisZ;
    halfVector = (_e392 - vec3<f32>(dot(_e393, _e394), dot(_e396, _e397), dot(_e399, _e400)));
    let _e405 = normal;
    let _e406 = halfVector;
    let _e409 = halfVector;
    frost = pow(clamp((dot(_e405, _e406) / max(0.0001f, length(_e409))), 0f, 1f), 41f);
    let _e420 = day;
    let _e425 = seed;
    let _e430 = resolved;
    metal = ((0.29f + (_e420 * 0.71f)) * (0.68f + (((_e425 - 0.5f) * 0.8f) * _e430)));
    let _e449 = ice;
    let _e450 = metal;
    let _e454 = rim;
    ground = (vec3<f32>(0.005f, 0.007f, 0.012f) + ((_e449 * _e450) * (0.042f + (0.113f * _e454))));
    let _e460 = ground;
    let _e461 = bronze;
    let _e463 = frost;
    let _e466 = day;
    let _e471 = seed;
    let _e472 = resolved;
    ground = (_e460 + ((_e461 * ((0.066f * _e463) + (0.014f * _e466))) * (0.68f + (_e471 * _e472))));
    let _e480 = size;
    let _e484 = dist;
    bevel = (1f - smoothstep(0f, (0.009f + (_e480 * 0.81f)), _e484));
    let _e488 = ground;
    let _e489 = ice;
    let _e490 = bronze;
    let _e491 = day;
    let _e494 = bevel;
    let _e496 = resolved;
    let _e500 = day;
    let _e504 = rim;
    ground = (_e488 + (((mix(_e489, _e490, vec3(_e491)) * _e494) * _e496) * ((0.026f + (0.047f * _e500)) + (0.066f * _e504))));
    let _e512 = grow;
    let _e517 = grow;
    fresh = (smoothstep(-0.012f, 0.025f, _e512) * (1f - smoothstep(0.024f, 0.131f, _e517)));
    let _e522 = ground;
    let _e523 = bronze;
    let _e524 = day;
    let _e526 = resolved;
    let _e528 = fresh;
    let _e531 = bevel;
    let _e534 = seed;
    ground = (_e522 + ((((_e523 * _e524) * _e526) * _e528) * ((0.083f * _e531) + (0.179f * pow(_e534, 7f)))));
    let _e542 = cell_1;
    fineBorder = (vec2(0.5f) - abs((fract((_e542 * 4f)) - vec2(0.5f))));
    let _e553 = fineBorder;
    let _e557 = fineBorder;
    fineDist = min((_e553.x * 0.433f), _e557.y);
    let _e564 = size;
    let _e568 = fineDist;
    let _e574 = size;
    hairline = ((1f - smoothstep(0f, (0.017f + (_e564 * 2f)), _e568)) * (1f - smoothstep(0.034f, 0.12f, _e574)));
    let _e579 = ground;
    let _e580 = ice;
    let _e581 = hairline;
    let _e585 = day;
    ground = (_e579 + ((_e580 * _e581) * (0.019f + (0.026f * _e585))));
    let _e590 = ground;
    let _e591 = ice;
    let _e592 = rim;
    let _e598 = day;
    ground = (_e590 + ((_e591 * pow(_e592, 2f)) * (0.101f + (0.25f * _e598))));
    let _e605 = progress;
    heat = smoothstep(0.683f, 0.966f, _e605);
    let _e610 = novaAge;
    compression = smoothstep(0f, 2.85f, _e610);
    let _e613 = n;
    let _e617 = n;
    let _e620 = noiseField((_e617 * 2.96f));
    let _e624 = noiseField(((_e613 * 6.28f) + vec3((3.1f * _e620))));
    stress = _e624;
    let _e630 = compression;
    let _e633 = stress;
    fissure = (1f - smoothstep(0.016f, (0.194f + (0.075f * _e630)), abs((_e633 - 0.528f))));
    let _e640 = progress;
    let _e643 = novaAge;
    phase = ((_e640 * 29f) + (_e643 * 0.57f));
    let _e649 = activity;
    let _e652 = phase;
    let _e653 = stress;
    pulse = (1f + ((_e649 * 0.16f) * sin((_e652 + (_e653 * 24f)))));
    let _e661 = heat;
    let _e662 = pulse;
    let _e665 = fissure;
    let _e672 = seed;
    hot = (((_e661 * _e662) * (0.29f + (_e665 * 0.71f))) * (0.19f + (0.81f * _e672)));
    let _e678 = bevel;
    let _e679 = resolved;
    let _e682 = hairline;
    vein = (mix(0.046f, _e678, _e679) + (0.093f * _e682));
    let _e691 = ground;
    let _e692 = copper;
    let _e693 = hot;
    let _e697 = compression;
    let _e701 = vein;
    let _e703 = fissure;
    let _e707 = compression;
    ground = (_e691 + (((_e692 * _e693) * (0.42f + (0.86f * _e697))) * ((_e701 + (0.068f * _e703)) + (0.065f * _e707))));
    let _e712 = ground;
    let _e717 = heat;
    let _e719 = rim;
    let _e725 = compression;
    ground = (_e712 + (((vec3<f32>(1f, 0.481f, 0.215f) * _e717) * pow(_e719, 1.45f)) * (0.075f + (0.31f * _e725))));
    let _e730 = ground;
    let _e731 = plate;
    let _e734 = mask;
    color = ((_e730 * _e731) / vec3(max(0.0001f, _e734)));
    let _e739 = color;
    let _e740 = exposure;
    let _e741 = (_e739 * _e740);
    let _e742 = limb;
    let _e743 = mask;
    let _e745 = opacityScale;
    pv_fragColor = vec4<f32>(_e741.x, _e741.y, _e741.z, ((_e742 * _e743) * _e745));
    return;
}

fn main_1() {
    let _e57 = pv_uniforms;
    axisX = _e57.pv_axisX;
    let _e59 = pv_uniforms;
    axisY = _e59.pv_axisY;
    let _e61 = pv_uniforms;
    axisZ = _e61.pv_axisZ;
    let _e63 = pv_uniforms;
    eye = _e63.pv_eye;
    let _e65 = pv_uniforms;
    light = _e65.pv_light;
    let _e67 = pv_uniforms;
    moment = _e67.pv_moment;
    let _e69 = pv_uniforms;
    flatten = _e69.pv_flatten;
    let _e71 = pv_uniforms;
    c = _e71.pv_c;
    let _e73 = pv_uniforms;
    progress = _e73.pv_progress;
    let _e75 = pv_uniforms;
    novaAge = _e75.pv_novaAge;
    let _e77 = pv_uniforms;
    activity = _e77.pv_activity;
    let _e79 = pv_uniforms;
    opacityScale = _e79.pv_opacityScale;
    let _e81 = pv_uniforms;
    exposure = _e81.pv_exposure;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    main_1();
    let _e82 = pv_fragColor;
    return FragmentOutput(_e82);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:112,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:160,stride:48,columns:3,rows:3,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:208,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:212,stride:4,columns:1,rows:1,kind:`float`},{name:`progress`,type:`float`,count:1,array:!1,offset:216,stride:4,columns:1,rows:1,kind:`float`},{name:`novaAge`,type:`float`,count:1,array:!1,offset:220,stride:4,columns:1,rows:1,kind:`float`},{name:`activity`,type:`float`,count:1,array:!1,offset:224,stride:4,columns:1,rows:1,kind:`float`},{name:`opacityScale`,type:`float`,count:1,array:!1,offset:228,stride:4,columns:1,rows:1,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:232,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:240,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};