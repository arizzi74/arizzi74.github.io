var e={label:`imperium`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_eye: vec3<f32>,
    pv_moment: mat3x3<f32>,
    pv_light: vec3<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_hazeRGB: vec3<f32>,
    pv_skyRGB: vec3<f32>,
    pv_bedRGB: vec3<f32>,
    pv_rockRGB: vec3<f32>,
    pv_planetInfo: vec4<f32>,
    pv_c: f32,
    pv_altitude: f32,
    pv_airTop: f32,
    pv_radius: f32,
    pv_simTime: f32,
    pv_exposure: f32,
    pv_dustFlash: f32,
    pv_detail: u32,
    pv_shadowCount: i32,
    pv_shadowSource: vec4<f32>,
    pv_casters: array<vec4<f32>, 4>,
    pv_foregroundA: vec4<f32>,
    pv_foregroundB: vec4<f32>,
    pv_satelliteA: vec4<f32>,
    pv_satelliteB: vec4<f32>,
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

    let _e71 = position_1;
    let _e73 = uClip;
    let _e76 = uClip;
    p = ((_e71.xy * _e73.zw) + _e76.xy);
    let _e80 = p;
    vScreen = _e80;
    let _e81 = uLook;
    let _e82 = uRight;
    let _e83 = p;
    let _e86 = uSize;
    let _e90 = uUp;
    let _e91 = p;
    let _e94 = uSize;
    vRay = ((_e81 + ((_e82 * _e83.x) * _e86.x)) + ((_e90 * _e91.y) * _e94.y));
    let _e99 = p;
    gl_Position = vec4<f32>(_e99.x, _e99.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e72 = pv_uniforms;
    uRight = _e72.pv_uRight;
    let _e74 = pv_uniforms;
    uUp = _e74.pv_uUp;
    let _e76 = pv_uniforms;
    uLook = _e76.pv_uLook;
    let _e78 = pv_uniforms;
    uSize = _e78.pv_uSize;
    let _e80 = pv_uniforms;
    uClip = _e80.pv_uClip;
    pv_main();
    let _e83 = gl_Position;
    let _e85 = gl_Position;
    gl_Position.z = ((_e83.z + _e85.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e82 = vRay;
    let _e84 = vScreen;
    let _e86 = gl_Position;
    return VertexOutput(_e82, _e84, _e86);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_eye: vec3<f32>,
    pv_moment: mat3x3<f32>,
    pv_light: vec3<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_hazeRGB: vec3<f32>,
    pv_skyRGB: vec3<f32>,
    pv_bedRGB: vec3<f32>,
    pv_rockRGB: vec3<f32>,
    pv_planetInfo: vec4<f32>,
    pv_c: f32,
    pv_altitude: f32,
    pv_airTop: f32,
    pv_radius: f32,
    pv_simTime: f32,
    pv_exposure: f32,
    pv_dustFlash: f32,
    pv_detail: u32,
    pv_shadowCount: i32,
    pv_shadowSource: vec4<f32>,
    pv_casters: array<vec4<f32>, 4>,
    pv_foregroundA: vec4<f32>,
    pv_foregroundB: vec4<f32>,
    pv_satelliteA: vec4<f32>,
    pv_satelliteB: vec4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const twist: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
const spin: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));

var<private> eye: vec3<f32>;
var<private> moment: mat3x3<f32>;
var<private> light: vec3<f32>;
var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> hazeRGB: vec3<f32>;
var<private> skyRGB: vec3<f32>;
var<private> bedRGB: vec3<f32>;
var<private> rockRGB: vec3<f32>;
var<private> planetInfo: vec4<f32>;
var<private> c: f32;
var<private> altitude: f32;
var<private> airTop: f32;
var<private> radius: f32;
var<private> simTime: f32;
var<private> exposure: f32;
var<private> dustFlash: f32;
var<private> detail: bool;
var<private> shadowCount: i32;
var<private> shadowSource: vec4<f32>;
var<private> casters: array<vec4<f32>, 4>;
var<private> foregroundA: vec4<f32>;
var<private> foregroundB: vec4<f32>;
var<private> satelliteA: vec4<f32>;
var<private> satelliteB: vec4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn sat(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e98 = x_1;
    return clamp(_e98, 0f, 1f);
}

fn noise(p: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;
    var f: vec3<f32>;
    var i: vec3<f32>;
    var a: vec2<f32>;

    p_1 = p;
    let _e98 = p_1;
    f = fract(_e98);
    let _e101 = p_1;
    i = floor(_e101);
    let _e104 = f;
    let _e105 = f;
    let _e109 = f;
    f = ((_e104 * _e105) * (vec3(3f) - (2f * _e109)));
    let _e114 = i;
    let _e116 = f;
    let _e122 = i;
    a = ((_e114.xy + _e116.xy) + (vec2<f32>(37f, 17f) * _e122.z));
    let _e127 = a;
    let _e135 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e127 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e137 = a;
    let _e146 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e137 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e148 = f;
    return mix(_e135.x, _e146.x, _e148.z);
}

fn terrain(p_2: vec3<f32>) -> f32 {
    var p_3: vec3<f32>;
    var value: f32;

    p_3 = p_2;
    let _e99 = p_3;
    let _e100 = noise(_e99);
    value = (0.502f * _e100);
    let _e103 = p_3;
    p_3 = ((twist * _e103) * 2.08f);
    let _e107 = value;
    let _e109 = p_3;
    let _e110 = noise(_e109);
    value = (_e107 + (0.26f * _e110));
    let _e113 = p_3;
    p_3 = ((twist * _e113) * 2.13f);
    let _e117 = value;
    let _e119 = p_3;
    let _e120 = noise(_e119);
    value = (_e117 + (0.13f * _e120));
    let _e123 = p_3;
    p_3 = ((twist * _e123) * 2.09f);
    let _e127 = value;
    let _e129 = p_3;
    let _e130 = noise(_e129);
    value = (_e127 + (0.066f * _e130));
    let _e133 = detail;
    if _e133 {
        {
            let _e134 = p_3;
            p_3 = ((twist * _e134) * 2.15f);
            let _e138 = value;
            let _e140 = p_3;
            let _e141 = noise(_e140);
            value = (_e138 + (0.032f * _e141));
            let _e144 = value;
            let _e146 = p_3;
            let _e150 = noise(((twist * _e146) * 2.1f));
            value = (_e144 + (0.016f * _e150));
        }
    } else {
        let _e153 = value;
        value = (_e153 + 0.024f);
    }
    let _e156 = value;
    return _e156;
}

fn fine(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var i_1: vec2<f32>;
    var f_1: vec2<f32>;

    p_5 = p_4;
    let _e98 = p_5;
    i_1 = floor(_e98);
    let _e101 = p_5;
    f_1 = fract(_e101);
    let _e104 = f_1;
    let _e105 = f_1;
    let _e109 = f_1;
    f_1 = ((_e104 * _e105) * (vec2(3f) - (2f * _e109)));
    let _e114 = i_1;
    let _e115 = f_1;
    let _e124 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e114 + _e115) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e124.x;
}

fn vapor(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var a_1: f32;

    p_7 = p_6;
    let _e99 = p_7;
    let _e100 = fine(_e99);
    a_1 = (0.5f * _e100);
    let _e103 = p_7;
    p_7 = ((spin * _e103) * 2.08f);
    let _e107 = a_1;
    let _e109 = p_7;
    let _e110 = fine(_e109);
    a_1 = (_e107 + (0.26f * _e110));
    let _e113 = p_7;
    p_7 = ((spin * _e113) * 2.04f);
    let _e117 = a_1;
    let _e119 = p_7;
    let _e120 = fine(_e119);
    a_1 = (_e117 + (0.134f * _e120));
    let _e123 = p_7;
    p_7 = ((spin * _e123) * 2.13f);
    let _e127 = a_1;
    let _e129 = p_7;
    let _e130 = fine(_e129);
    a_1 = (_e127 + (0.067f * _e130));
    let _e133 = p_7;
    p_7 = ((spin * _e133) * 2.13f);
    let _e137 = a_1;
    let _e139 = p_7;
    let _e140 = fine(_e139);
    a_1 = (_e137 + (0.036f * _e140));
    let _e143 = a_1;
    return _e143;
}

fn skyColor(ray: vec3<f32>, up: vec3<f32>, mu: f32, level: f32) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var up_1: vec3<f32>;
    var mu_1: f32;
    var level_1: f32;
    var y: f32;
    var sun: f32;
    var day: f32;
    var sunWidth: f32;
    var wide: f32;
    var sky: vec3<f32>;
    var warm: vec3<f32>;
    var cover: f32;
    var east: vec3<f32>;
    var north: vec3<f32>;
    var slope: vec2<f32>;
    var wind: vec2<f32>;
    var local: f32;
    var plane: vec2<f32>;
    var cirrus: f32;
    var mask: f32;
    var deep: f32;
    var curl: f32;
    var opacity: f32;
    var silver: vec3<f32>;
    var floorRGB: vec3<f32>;
    var cloud: vec3<f32>;
    var mauve: vec3<f32>;
    var seam: f32;
    var crepuscular: f32;
    var local_1: f32;
    var arid: f32;
    var afterglow: f32;
    var horizon: f32;
    var dust: vec3<f32>;
    var beam: vec3<f32>;
    var starWidth: f32;
    var core: f32;
    var ir: f32;

    ray_1 = ray;
    up_1 = up;
    mu_1 = mu;
    level_1 = level;
    let _e104 = up_1;
    let _e105 = ray_1;
    y = clamp(dot(_e104, _e105), -0.25f, 1f);
    let _e113 = ray_1;
    let _e114 = light;
    sun = max(0f, dot(_e113, _e114));
    let _e121 = mu_1;
    day = smoothstep(-0.18f, 0.16f, _e121);
    let _e124 = ray_1;
    let _e125 = light;
    sunWidth = length((_e124 - _e125));
    let _e129 = sun;
    wide = pow(_e129, 6f);
    let _e133 = hazeRGB;
    let _e134 = skyRGB;
    let _e139 = y;
    sky = mix(_e133, _e134, vec3((1f - exp((-3.14f * max(0f, _e139))))));
    let _e147 = planetInfo;
    if (_e147.w == 4f) {
        let _e151 = sky;
        let _e158 = y;
        sky = mix(_e151, vec3<f32>(0.056f, 0.146f, 0.19f), vec3(smoothstep(0.011f, 0.425f, _e158)));
    }
    let _e172 = mu_1;
    warm = mix(vec3<f32>(1f, 0.51f, 0.19f), vec3<f32>(1f, 0.93f, 0.84f), vec3(smoothstep(0f, 0.5f, _e172)));
    let _e177 = planetInfo;
    cover = _e177.z;
    let _e180 = cover;
    let _e183 = y;
    if ((_e180 > 0.02f) && (_e183 > -0.02f)) {
        {
            let _e188 = up_1;
            east = cross(_e188, vec3<f32>(0.01f, 1f, 0.02f));
            let _e195 = east;
            let _e196 = up_1;
            north = normalize(cross(_e195, _e196));
            let _e200 = ray_1;
            let _e201 = east;
            let _e203 = ray_1;
            let _e204 = north;
            let _e209 = y;
            slope = (vec2<f32>(dot(_e200, _e201), dot(_e203, _e204)) / vec2((0.11f + max(0f, _e209))));
            let _e215 = simTime;
            let _e218 = simTime;
            wind = vec2<f32>((_e215 * 0.0036f), (_e218 * 0.00081f));
            let _e223 = slope;
            let _e224 = cover;
            if (_e224 > 0.66f) {
                local = 1.86f;
            } else {
                local = 1.04f;
            }
            let _e230 = local;
            let _e232 = up_1;
            let _e234 = radius;
            let _e240 = planetInfo;
            plane = (((_e223 * _e230) + ((_e232.yz * _e234) / vec2(5500f))) + vec2((_e240.y * 156f)));
            let _e247 = plane;
            let _e252 = wind;
            let _e256 = vapor(((_e247 * vec2<f32>(0.72f, 2.1f)) + (_e252 * 1.67f)));
            cirrus = _e256;
            let _e258 = plane;
            let _e261 = wind;
            let _e263 = cirrus;
            let _e268 = vapor((((_e258 * 0.84f) + _e261) + vec2((_e263 * 0.72f))));
            mask = _e268;
            let _e271 = cover;
            let _e276 = cover;
            let _e280 = mask;
            let _e282 = cirrus;
            deep = smoothstep((0.69f - (_e271 * 0.54f)), (0.843f - (_e276 * 0.37f)), (_e280 + (0.106f * _e282)));
            let _e287 = detail;
            if _e287 {
                {
                    let _e288 = plane;
                    let _e291 = wind;
                    let _e295 = mask;
                    let _e300 = vapor((((_e288 * 4.3f) + (_e291 * 3.84f)) + vec2((_e295 * 4.95f))));
                    curl = _e300;
                    let _e302 = deep;
                    let _e304 = cover;
                    let _e309 = cover;
                    let _e313 = mask;
                    let _e314 = curl;
                    deep = mix(_e302, smoothstep((0.53f - (_e304 * 0.44f)), (0.943f - (_e309 * 0.388f)), (_e313 + (_e314 * 0.13f))), 0.44f);
                    let _e321 = cirrus;
                    let _e322 = curl;
                    cirrus = mix(_e321, _e322, 0.32f);
                }
            }
            let _e327 = cirrus;
            let _e332 = deep;
            let _e337 = y;
            opacity = (mix((smoothstep(0.31f, 0.67f, _e327) * 0.28f), 0.97f, _e332) * smoothstep(-0.016f, 0.226f, _e337));
            let _e341 = hazeRGB;
            silver = mix((_e341 * 1.047f), vec3<f32>(0.96f, 0.96f, 0.93f), vec3(0.36f));
            let _e352 = skyRGB;
            let _e361 = cover;
            floorRGB = mix((_e352 * 0.92f), vec3<f32>(0.156f, 0.208f, 0.248f), vec3(smoothstep(0.66f, 1f, _e361)));
            let _e366 = silver;
            let _e367 = floorRGB;
            let _e368 = deep;
            let _e371 = cirrus;
            cloud = mix(_e366, _e367, vec3((_e368 * (0.24f + (0.87f * _e371)))));
            let _e378 = cloud;
            let _e380 = cirrus;
            let _e385 = wide;
            let _e388 = dustFlash;
            let _e391 = deep;
            cloud = (_e378 + vec3(((0.081f * (_e380 - 0.42f)) + (((0.53f * _e385) + (0.63f * _e388)) * _e391))));
            let _e396 = planetInfo;
            if (_e396.w == 2f) {
                {
                    let _e409 = mask;
                    let _e412 = cirrus;
                    let _e415 = sat(((0.77f * _e409) + (0.58f * _e412)));
                    mauve = mix(vec3<f32>(0.325f, 0.125f, 0.238f), vec3<f32>(0.961f, 0.542f, 0.432f), vec3(_e415));
                    let _e421 = deep;
                    let _e422 = wide;
                    seam = smoothstep(0.16f, 0.71f, (_e421 + (_e422 * 0.49f)));
                    let _e428 = mauve;
                    let _e431 = mauve;
                    let _e437 = seam;
                    let _e438 = cirrus;
                    cloud = mix((_e428 * 1.14f), (_e431 * vec3<f32>(0.48f, 0.37f, 0.67f)), vec3((_e437 * _e438)));
                    let _e442 = cloud;
                    let _e447 = wide;
                    let _e451 = mask;
                    let _e459 = dustFlash;
                    let _e461 = deep;
                    cloud = (_e442 + (((vec3<f32>(1f, 0.56f, 0.31f) * _e447) * (0.36f + (0.73f * _e451))) + ((vec3<f32>(0.45f, 0.44f, 0.67f) * _e459) * _e461)));
                }
            }
            let _e465 = planetInfo;
            if (_e465.w == 4f) {
                let _e469 = opacity;
                opacity = (_e469 * 0.108f);
            }
            let _e472 = sky;
            let _e473 = cloud;
            let _e474 = opacity;
            let _e478 = altitude;
            sky = mix(_e472, _e473, vec3((_e474 * (1f - smoothstep(2900f, 12500f, _e478)))));
        }
    }
    let _e487 = mu_1;
    let _e492 = mu_1;
    crepuscular = (smoothstep(-0.13f, 0.052f, _e487) * (1f - smoothstep(0.06f, 0.32f, _e492)));
    let _e497 = sky;
    let _e498 = sky;
    let _e499 = warm;
    let _e503 = wide;
    let _e507 = crepuscular;
    sky = mix(_e497, ((_e498 * _e499) * (1f + (0.22f * _e503))), vec3(_e507));
    let _e510 = planetInfo;
    if (_e510.x == 0f) {
        local_1 = 1f;
    } else {
        local_1 = 0.52f;
    }
    let _e517 = local_1;
    arid = _e517;
    let _e519 = crepuscular;
    let _e520 = arid;
    afterglow = (_e519 * _e520);
    let _e523 = y;
    horizon = exp((-(abs(_e523)) * 5f));
    let _e538 = wide;
    dust = mix(vec3<f32>(0.655f, 0.283f, 0.084f), vec3<f32>(1f, 0.51f, 0.151f), vec3(_e538));
    let _e542 = sky;
    let _e543 = dust;
    let _e546 = horizon;
    let _e550 = wide;
    let _e554 = afterglow;
    sky = mix(_e542, (_e543 * ((0.62f + (0.43f * _e546)) + (0.21f * _e550))), vec3((_e554 * 0.84f)));
    let _e559 = sky;
    let _e566 = day;
    sky = (_e559 * mix(vec3<f32>(0.029f, 0.05f, 0.083f), vec3(1f), vec3(_e566)));
    let _e570 = warm;
    let _e575 = afterglow;
    beam = mix(_e570, vec3<f32>(1f, 0.581f, 0.201f), vec3(_e575));
    let _e579 = sky;
    let _e580 = beam;
    let _e581 = day;
    let _e584 = wide;
    let _e587 = sun;
    let _e593 = sun;
    sky = (_e579 + ((_e580 * _e581) * (((0.184f * _e584) + (0.29f * pow(_e587, 51f))) + (0.352f * pow(_e593, 510f)))));
    let _e600 = sky;
    let _e601 = afterglow;
    let _e608 = sun;
    let _e613 = horizon;
    sky = (_e600 + (((_e601 * vec3<f32>(0.29f, 0.128f, 0.057f)) * pow(max(0f, _e608), 5f)) * _e613));
    let _e616 = shadowSource;
    starWidth = clamp(_e616.x, 0.0021f, 0.04f);
    let _e623 = starWidth;
    let _e626 = starWidth;
    let _e629 = sunWidth;
    core = (1f - smoothstep((_e623 * 0.86f), (_e626 * 1.24f), _e629));
    let _e633 = planetInfo;
    if (_e633.w == 1f) {
        {
            let _e637 = sky;
            ir = dot(_e637, vec3<f32>(0.24f, 0.62f, 0.14f));
            let _e644 = ir;
            let _e647 = day;
            sky = vec3(mix(_e644, 1f, (0.25f * _e647)));
            let _e651 = sky;
            let _e657 = sunWidth;
            sky = mix(_e651, vec3(0.018f), vec3((1f - smoothstep(0.016f, 0.0178f, _e657))));
        }
    } else {
        let _e662 = sky;
        let _e663 = core;
        let _e664 = day;
        sky = (_e662 + ((_e663 * _e664) * vec3<f32>(1.7f, 1.53f, 1.43f)));
    }
    let _e672 = sky;
    let _e675 = level_1;
    let _e679 = dustFlash;
    return ((_e672 * (1f - (0.75f * _e675))) + (_e679 * vec3<f32>(0.101f, 0.143f, 0.2f)));
}

fn satelliteCone(ray_2: vec3<f32>, s: vec4<f32>) -> f32 {
    var ray_3: vec3<f32>;
    var s_1: vec4<f32>;

    ray_3 = ray_2;
    s_1 = s;
    let _e100 = s_1;
    let _e104 = ray_3;
    let _e105 = s_1;
    if ((_e100.w <= 0f) || (dot(_e104, _e105.xyz) < 0f)) {
        return 0f;
    }
    let _e113 = s_1;
    let _e117 = s_1;
    let _e121 = ray_3;
    let _e122 = s_1;
    return (1f - smoothstep((_e113.w * 0.96f), (_e117.w * 1.04f), length(cross(_e121, _e122.xyz))));
}

fn eclipse(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var e: f32 = 1f;
    var i_2: i32 = 0i;
    var ray_4: vec3<f32>;
    var v: vec3<f32>;
    var t: f32;
    var pen: f32;

    p_9 = p_8;
    loop {
        let _e102 = i_2;
        if !((_e102 < 4i)) {
            break;
        }
        {
            let _e109 = i_2;
            let _e110 = shadowCount;
            if (_e109 >= _e110) {
                break;
            }
            let _e112 = light;
            let _e113 = p_9;
            let _e114 = shadowSource;
            ray_4 = normalize((_e112 - (_e113 * _e114.y)));
            let _e120 = i_2;
            let _e122 = casters[_e120];
            let _e124 = p_9;
            v = (_e122.xyz - _e124);
            let _e127 = ray_4;
            let _e128 = v;
            t = dot(_e127, _e128);
            let _e131 = t;
            if (_e131 > 0f) {
                {
                    let _e135 = t;
                    let _e136 = shadowSource;
                    pen = max(0.00001f, (_e135 * _e136.x));
                    let _e141 = e;
                    let _e143 = i_2;
                    let _e145 = casters[_e143];
                    let _e147 = pen;
                    let _e149 = i_2;
                    let _e151 = casters[_e149];
                    let _e153 = pen;
                    let _e155 = v;
                    let _e156 = ray_4;
                    let _e157 = t;
                    let _e162 = i_2;
                    let _e164 = casters[_e162];
                    let _e166 = pen;
                    let _e168 = sat((_e164.w / _e166));
                    e = (_e141 * mix(1f, smoothstep((_e145.w - _e147), (_e151.w + _e153), length((_e155 - (_e156 * _e157)))), _e168));
                }
            }
        }
        continuing {
            let _e106 = i_2;
            i_2 = (_e106 + 1i);
        }
    }
    let _e171 = e;
    return _e171;
}

fn craterField(point: vec3<f32>, sunward: vec3<f32>) -> f32 {
    var point_1: vec3<f32>;
    var sunward_1: vec3<f32>;
    var cell: vec3<f32>;
    var stagger: vec3<f32>;
    var local_2: vec3<f32>;
    var dist: f32;
    var lip: f32;
    var inside: f32;
    var tilt: f32;
    var apron: f32;

    point_1 = point;
    sunward_1 = sunward;
    let _e100 = point_1;
    cell = floor(_e100);
    let _e103 = cell;
    let _e104 = noise(_e103);
    let _e105 = cell;
    let _e109 = noise((_e105 + vec3(21.4f)));
    let _e110 = cell;
    let _e114 = noise((_e110 - vec3(11.8f)));
    stagger = (vec3<f32>(_e104, _e109, _e114) - vec3(0.5f));
    let _e120 = point_1;
    let _e125 = stagger;
    local_2 = ((fract(_e120) - vec3(0.5f)) - (_e125 * 0.27f));
    let _e130 = local_2;
    let _e134 = stagger;
    let _e139 = stagger;
    dist = (length(_e130) / ((0.26f + (0.13f * _e134.x)) + (0.045f * _e139.z)));
    let _e148 = dist;
    lip = (1f - smoothstep(0f, 0.19f, abs((_e148 - 0.932f))));
    let _e158 = dist;
    inside = (1f - smoothstep(0.68f, 0.969f, _e158));
    let _e162 = local_2;
    let _e163 = sunward_1;
    tilt = (dot(_e162, _e163) * 4f);
    let _e171 = dist;
    apron = (1f - smoothstep(1f, 1.62f, _e171));
    let _e175 = apron;
    let _e177 = lip;
    let _e180 = tilt;
    let _e184 = inside;
    let _e188 = tilt;
    let _e190 = lip;
    return (_e175 * (((0.24f * _e177) + (((0.4f * _e180) - 0.26f) * _e184)) - ((0.32f * _e188) * _e190)));
}

fn lunarMark(n: vec3<f32>, crags: f32) -> f32 {
    var n_1: vec3<f32>;
    var crags_1: f32;
    var smaller: bool;
    var local_3: vec3<f32>;
    var origin: vec3<f32>;
    var side: vec3<f32>;
    var p_10: vec2<f32>;
    var mark: f32 = 0f;
    var tail: f32;
    var j: i32 = 0i;
    var i_3: f32;
    var spoke: vec2<f32>;
    var q: vec2<f32>;
    var valley: f32;

    n_1 = n;
    crags_1 = crags;
    let _e100 = planetInfo;
    smaller = (_e100.w == 12f);
    let _e105 = smaller;
    if _e105 {
        local_3 = vec3<f32>(0.261f, -0.878f, -0.401f);
    } else {
        local_3 = vec3<f32>(0.21f, -0.277f, -0.938f);
    }
    let _e119 = local_3;
    origin = normalize(_e119);
    let _e122 = n_1;
    let _e123 = origin;
    if (dot(_e122, _e123) < 0.29f) {
        return 0f;
    }
    let _e128 = origin;
    side = normalize(cross(_e128, vec3<f32>(0f, 1f, 0f)));
    let _e136 = n_1;
    let _e137 = side;
    let _e139 = n_1;
    let _e140 = side;
    let _e141 = origin;
    p_10 = vec2<f32>(dot(_e136, _e137), dot(_e139, cross(_e140, _e141)));
    let _e146 = p_10;
    let _e148 = crags_1;
    let _e152 = n_1;
    let _e155 = noise((_e152 * 11.13f));
    p_10 = (_e146 + (0.088f * vec2<f32>((_e148 - 0.51f), (0.48f - _e155))));
    let _e162 = smaller;
    if _e162 {
        {
            let _e166 = p_10;
            mark = (1f - smoothstep(0.184f, 0.344f, length(((_e166 + vec2<f32>(0.17f, 0.066f)) * vec2<f32>(0.856f, 1.3f)))));
            let _e178 = p_10;
            let _e184 = p_10;
            tail = abs(((_e178.y + 0.19f) - (0.134f * cos(((7f * _e184.x) - 0.32f)))));
            let _e194 = mark;
            let _e199 = tail;
            let _e206 = p_10;
            let _e213 = p_10;
            mark = (_e194 + (((0.63f * (1f - smoothstep(0.019f, 0.079f, _e199))) * smoothstep(-0.06f, 0.22f, _e206.x)) * (1f - smoothstep(0.51f, 0.705f, _e213.x))));
            let _e219 = mark;
            let _e223 = p_10;
            mark = (_e219 + (1f - smoothstep(0.081f, 0.191f, length((_e223 + vec2<f32>(0.437f, -0.12f))))));
            let _e233 = mark;
            let _e238 = p_10;
            mark = (_e233 + (0.66f * (1f - smoothstep(0.045f, 0.133f, length((_e238 + vec2<f32>(0.319f, -0.288f)))))));
        }
    } else {
        {
            let _e252 = p_10;
            mark = (1f - smoothstep(0.19f, 0.331f, length((_e252 + vec2<f32>(0f, 0.194f)))));
            loop {
                let _e262 = j;
                if !((_e262 < 5i)) {
                    break;
                }
                {
                    let _e269 = j;
                    i_3 = (f32(_e269) - 2f);
                    let _e274 = i_3;
                    let _e278 = i_3;
                    spoke = vec2<f32>(sin((_e274 * 0.394f)), cos((_e278 * 0.394f)));
                    let _e284 = p_10;
                    q = (_e284 + vec2<f32>(0f, 0.18f));
                    let _e290 = q;
                    let _e291 = spoke;
                    let _e292 = q;
                    let _e293 = spoke;
                    let _e298 = i_3;
                    let _e300 = i_3;
                    valley = length((_e290 - (_e291 * clamp(dot(_e292, _e293), 0.125f, (0.78f - ((0.055f * _e298) * _e300))))));
                    let _e308 = mark;
                    let _e313 = valley;
                    mark = (_e308 + (0.95f * (1f - smoothstep(0.031f, 0.099f, _e313))));
                }
                continuing {
                    let _e266 = j;
                    j = (_e266 + 1i);
                }
            }
        }
    }
    let _e318 = mark;
    let _e319 = sat(_e318);
    let _e322 = n_1;
    let _e323 = origin;
    return (_e319 * smoothstep(0.36f, 0.6f, dot(_e322, _e323)));
}

fn surface(n_2: vec3<f32>, rd: vec3<f32>, dist_1: f32, mu_2: f32) -> vec3<f32> {
    var n_3: vec3<f32>;
    var rd_1: vec3<f32>;
    var dist_2: f32;
    var mu_3: f32;
    var b: f32;
    var seed: f32;
    var cover_1: f32;
    var ocean: bool;
    var daylight: f32;
    var lambert: f32;
    var cp: vec3<f32>;
    var broad: f32;
    var a_2: f32;
    var shelf: f32;
    var ridge: f32;
    var gullies: f32;
    var sand: f32;
    var shape: f32;
    var local_4: f32;
    var local_5: f32;
    var local_6: f32;
    var swell: f32;
    var local_7: f32;
    var sea: f32;
    var local_8: f32;
    var shore: f32;
    var temper: f32;
    var local_9: f32;
    var ice: f32;
    var slopes: f32;
    var soil: vec3<f32>;
    var erosion: f32;
    var erg: f32;
    var flats: f32;
    var cities: f32;
    var water: vec3<f32>;
    var lagoon: f32;
    var dunes: f32;
    var bowls: f32;
    var mask_1: f32;
    var col: vec3<f32>;
    var detailRock: f32;
    var detailErode: f32;
    var clouds: f32 = 0f;
    var shadow: f32 = 0f;
    var drift: f32;
    var ca: f32;
    var sa: f32;
    var flow: vec3<f32>;
    var swirl: f32;
    var front: vec3<f32>;
    var storms: f32;
    var high: vec3<f32>;
    var detailCloud: f32;
    var cloudField: f32;
    var streams: f32;
    var band: f32;
    var curls: f32;
    var glint: f32;
    var cloud_1: vec3<f32>;
    var lit: vec3<f32>;
    var twilight: f32;
    var towns: f32;

    n_3 = n_2;
    rd_1 = rd;
    dist_2 = dist_1;
    mu_3 = mu_2;
    let _e104 = planetInfo;
    b = _e104.x;
    let _e107 = planetInfo;
    seed = (_e107.y * 459.87f);
    let _e112 = planetInfo;
    cover_1 = _e112.z;
    let _e115 = b;
    let _e118 = b;
    let _e122 = b;
    let _e126 = b;
    let _e130 = b;
    ocean = (((((_e115 == 2f) || (_e118 == 3f)) || (_e122 == 4f)) || (_e126 == 8f)) || (_e130 == 9f));
    let _e138 = mu_3;
    let _e140 = n_3;
    let _e141 = eclipse(_e140);
    daylight = (smoothstep(-0.114f, 0.176f, _e138) * _e141);
    let _e145 = mu_3;
    lambert = pow(max(0f, _e145), 0.49f);
    let _e150 = n_3;
    let _e153 = seed;
    let _e156 = seed;
    let _e159 = seed;
    cp = ((_e150 * 3.42f) + vec3<f32>(_e153, (-0.43f * _e156), (0.2f * _e159)));
    let _e164 = cp;
    let _e165 = terrain(_e164);
    broad = _e165;
    let _e167 = cp;
    let _e172 = broad;
    let _e176 = terrain((((twist * _e167) * 2.4f) + vec3((6.84f * _e172))));
    a_2 = _e176;
    let _e178 = cp;
    let _e182 = a_2;
    let _e186 = terrain(((_e178 * 2.83f) + vec3((2.3f * _e182))));
    shelf = _e186;
    let _e190 = shelf;
    ridge = (1f - abs(((2f * _e190) - 1f)));
    let _e197 = n_3;
    let _e200 = seed;
    let _e201 = a_2;
    let _e204 = ridge;
    let _e209 = terrain(((_e197 * 58f) + vec3<f32>(_e200, (_e201 * 7f), (_e204 * 4.51f))));
    gullies = _e209;
    let _e211 = n_3;
    let _e215 = ridge;
    let _e216 = gullies;
    let _e221 = terrain(((_e211 * 213f) + (vec3<f32>(0f, _e215, _e216) * 6.17f)));
    sand = _e221;
    let _e223 = broad;
    let _e226 = a_2;
    let _e230 = shelf;
    let _e234 = gullies;
    shape = ((((_e223 * 0.524f) + (_e226 * 0.313f)) + (_e230 * 0.117f)) + (_e234 * 0.046f));
    let _e239 = b;
    if (_e239 == 2f) {
        local_6 = 0.583f;
    } else {
        let _e243 = b;
        if (_e243 == 9f) {
            local_5 = 0.433f;
        } else {
            let _e247 = b;
            if (_e247 == 8f) {
                local_4 = 0.517f;
            } else {
                local_4 = 0.493f;
            }
            let _e253 = local_4;
            local_5 = _e253;
        }
        let _e255 = local_5;
        local_6 = _e255;
    }
    let _e257 = local_6;
    swell = _e257;
    let _e259 = ocean;
    if _e259 {
        let _e261 = swell;
        let _e264 = swell;
        let _e267 = shape;
        local_7 = (1f - smoothstep((_e261 - 0.004f), (_e264 + 0.004f), _e267));
    } else {
        local_7 = 0f;
    }
    let _e272 = local_7;
    sea = _e272;
    let _e274 = ocean;
    if _e274 {
        let _e275 = swell;
        let _e278 = swell;
        let _e281 = shape;
        let _e283 = sea;
        local_8 = (smoothstep((_e275 - 0.028f), (_e278 - 0.001f), _e281) * _e283);
    } else {
        local_8 = 0f;
    }
    let _e287 = local_8;
    shore = _e287;
    let _e289 = n_3;
    let _e293 = gullies;
    let _e299 = shelf;
    temper = ((abs(_e289.y) + (0.11f * (_e293 - 0.5f))) + (0.086f * (_e299 - 0.5f)));
    let _e305 = b;
    if (_e305 == 4f) {
        let _e310 = temper;
        let _e311 = shelf;
        local_9 = smoothstep(0.04f, 0.44f, (_e310 + (_e311 * 0.27f)));
    } else {
        let _e318 = temper;
        local_9 = smoothstep(0.872f, 0.968f, _e318);
    }
    let _e321 = local_9;
    ice = _e321;
    let _e323 = planetInfo;
    if (_e323.w == 4f) {
        let _e329 = broad;
        let _e333 = gullies;
        let _e337 = sand;
        let _e341 = temper;
        ice = smoothstep(0.41f, 0.7f, ((((_e329 * 0.46f) + (0.41f * _e333)) + (0.26f * _e337)) + (0.054f * _e341)));
    }
    let _e347 = shelf;
    let _e350 = gullies;
    let _e355 = a_2;
    let _e359 = sand;
    slopes = smoothstep(0.46f, 0.79f, ((((_e347 * 0.48f) + (_e350 * 0.22f)) + (0.26f * _e355)) + (0.091f * _e359)));
    let _e364 = bedRGB;
    let _e365 = rockRGB;
    let _e366 = slopes;
    soil = mix(_e364, _e365, vec3(_e366));
    let _e370 = b;
    if (_e370 == 0f) {
        {
            let _e375 = broad;
            let _e379 = ridge;
            let _e383 = gullies;
            let _e387 = sand;
            let _e391 = shelf;
            erosion = smoothstep(0.45f, 0.705f, (((((_e375 * 0.45f) + (0.17f * _e379)) + (0.28f * _e383)) + (0.08f * _e387)) + (0.044f * _e391)));
            let _e398 = n_3;
            let _e403 = a_2;
            let _e407 = gullies;
            let _e411 = broad;
            let _e415 = sand;
            erg = (0.5f + (0.5f * sin((((((_e398.y * 340f) + (45f * _e403)) + (57f * _e407)) + (21f * _e411)) + (5f * _e415)))));
            let _e425 = shape;
            flats = (1f - smoothstep(0.261f, 0.56f, _e425));
            let _e429 = bedRGB;
            let _e432 = rockRGB;
            let _e435 = erosion;
            let _e438 = ridge;
            soil = mix((_e429 * 1.052f), (_e432 * 0.868f), vec3((_e435 * (0.3f + (0.68f * _e438)))));
            let _e444 = soil;
            let _e447 = sand;
            let _e451 = erg;
            let _e455 = flats;
            soil = (_e444 * (((0.91f + (0.131f * _e447)) + (0.064f * _e451)) + (0.17f * _e455)));
            ice = 0f;
        }
    } else {
        let _e460 = planetInfo;
        if (_e460.w == 5f) {
            {
                let _e467 = shape;
                sea = (1f - smoothstep(0.59f, 0.613f, _e467));
                let _e470 = soil;
                let _e473 = ridge;
                let _e477 = gullies;
                soil = (_e470 * ((0.49f + (0.32f * _e473)) + (0.13f * _e477)));
            }
        } else {
            let _e481 = b;
            if (_e481 == 7f) {
                {
                    let _e486 = sand;
                    let _e487 = gullies;
                    cities = smoothstep(0.34f, 0.81f, (_e486 + (_e487 * 0.08f)));
                    let _e493 = soil;
                    let _e496 = ridge;
                    let _e500 = cities;
                    soil = (_e493 * ((0.72f + (0.21f * _e496)) + (0.317f * _e500)));
                }
            } else {
                let _e504 = b;
                let _e507 = b;
                if ((_e504 == 5f) || (_e507 == 4f)) {
                    {
                        let _e511 = soil;
                        let _e514 = ridge;
                        let _e518 = gullies;
                        soil = (_e511 * ((0.66f + (0.48f * _e514)) + (0.13f * _e518)));
                    }
                }
            }
        }
    }
    let _e530 = shape;
    let _e534 = gullies;
    water = mix(vec3<f32>(0.046f, 0.124f, 0.196f), vec3<f32>(0.08f, 0.255f, 0.348f), vec3(((_e530 * 0.78f) + (0.23f * _e534))));
    let _e540 = water;
    let _e545 = shore;
    water = mix(_e540, vec3<f32>(0.128f, 0.427f, 0.448f), vec3((_e545 * 0.64f)));
    let _e550 = planetInfo;
    if (_e550.w == 6f) {
        {
            let _e556 = temper;
            let _e558 = ridge;
            let _e562 = gullies;
            let _e566 = sea;
            ice = smoothstep(0.22f, 0.62f, (((_e556 + (0.49f * _e558)) + (0.181f * _e562)) - (0.13f * _e566)));
            let _e578 = shore;
            water = mix(vec3<f32>(0.073f, 0.172f, 0.231f), vec3<f32>(0.39f, 0.694f, 0.727f), vec3(_e578));
        }
    } else {
        let _e581 = planetInfo;
        let _e585 = planetInfo;
        if ((_e581.w == 7f) || (_e585.w == 8f)) {
            {
                let _e592 = shape;
                let _e594 = gullies;
                lagoon = smoothstep(0.463f, 0.61f, (_e592 + (0.043f * _e594)));
                let _e599 = planetInfo;
                if (_e599.w == 7f) {
                    let _e611 = lagoon;
                    water = mix(vec3<f32>(0.029f, 0.157f, 0.239f), vec3<f32>(0.171f, 0.668f, 0.611f), vec3(_e611));
                } else {
                    let _e622 = lagoon;
                    water = mix(vec3<f32>(0.058f, 0.093f, 0.173f), vec3<f32>(0.138f, 0.315f, 0.348f), vec3(_e622));
                }
                let _e628 = shape;
                sea = (1f - smoothstep(0.59f, 0.607f, _e628));
            }
        } else {
            let _e631 = planetInfo;
            if (_e631.w == 9f) {
                {
                    let _e638 = n_3;
                    let _e641 = gullies;
                    let _e647 = broad;
                    dunes = smoothstep(-0.26f, 0.092f, ((_e638.z + (0.31f * (_e641 - 0.54f))) + (0.33f * (_e647 - 0.5f))));
                    let _e654 = soil;
                    let _e661 = sand;
                    let _e665 = dunes;
                    soil = mix(_e654, (vec3<f32>(0.81f, 0.623f, 0.382f) * (0.76f + (0.4f * _e661))), vec3(_e665));
                    let _e668 = sea;
                    let _e670 = dunes;
                    sea = (_e668 * (1f - _e670));
                }
            } else {
                let _e673 = planetInfo;
                if (_e673.w == 11f) {
                    let _e677 = soil;
                    let _e683 = ridge;
                    soil = mix(_e677, vec3<f32>(0.522f, 0.356f, 0.598f), vec3(((0.57f * _e683) + 0.32f)));
                }
            }
        }
    }
    let _e689 = planetInfo;
    let _e693 = planetInfo;
    if ((_e689.w == 12f) || (_e693.w == 13f)) {
        {
            let _e698 = n_3;
            let _e701 = seed;
            let _e704 = light;
            let _e705 = craterField(((_e698 * 6.4f) + vec3(_e701)), _e704);
            let _e707 = n_3;
            let _e713 = light;
            let _e714 = craterField(((_e707 * 18.7f) + vec3(27f)), _e713);
            bowls = (_e705 + (0.79f * _e714));
            let _e718 = detail;
            if _e718 {
                let _e719 = bowls;
                let _e721 = n_3;
                let _e724 = shelf;
                let _e729 = light;
                let _e730 = craterField(((_e721 * 61.1f) - vec3((_e724 * 0.33f))), _e729);
                let _e733 = n_3;
                let _e736 = light;
                let _e737 = craterField((_e733 * 174.7f), _e736);
                bowls = (_e719 + ((0.64f * _e730) + (0.45f * _e737)));
            }
            let _e741 = n_3;
            let _e742 = gullies;
            let _e743 = lunarMark(_e741, _e742);
            mask_1 = _e743;
            let _e745 = soil;
            let _e749 = sand;
            let _e753 = gullies;
            let _e757 = mask_1;
            let _e760 = bowls;
            soil = (_e745 * max(0.136f, ((((0.72f + (0.26f * _e749)) + (0.23f * _e753)) - (0.43f * _e757)) + _e760)));
            ice = 0f;
        }
    }
    let _e765 = soil;
    let _e766 = water;
    let _e767 = sea;
    col = mix(_e765, _e766, vec3(_e767));
    let _e771 = col;
    let _e776 = ice;
    let _e779 = gullies;
    col = mix(_e771, vec3<f32>(0.858f, 0.892f, 0.932f), vec3((_e776 * (0.82f + (0.15f * _e779)))));
    let _e785 = col;
    let _e788 = gullies;
    let _e792 = sand;
    col = (_e785 * ((0.83f + (0.28f * _e788)) + (0.136f * _e792)));
    let _e796 = detail;
    let _e797 = dist_2;
    if (_e796 && (_e797 < 0.36f)) {
        {
            let _e801 = n_3;
            let _e804 = sand;
            let _e809 = terrain(((_e801 * 1200f) + vec3((_e804 * 4.1f))));
            detailRock = _e809;
            let _e811 = n_3;
            let _e814 = detailRock;
            let _e819 = terrain(((_e811 * 6104f) + vec3((_e814 * 9.1f))));
            detailErode = _e819;
            let _e821 = col;
            let _e824 = detailRock;
            let _e829 = detailErode;
            let _e835 = sea;
            let _e841 = dist_2;
            col = (_e821 * (1f + ((((0.16f * (_e824 - 0.5f)) + (0.18f * (_e829 - 0.5f))) * (1f - _e835)) * (1f - smoothstep(0.03f, 0.36f, _e841)))));
        }
    }
    let _e851 = cover_1;
    if (_e851 > 0f) {
        {
            let _e854 = simTime;
            let _e859 = n_3;
            drift = ((_e854 * 0.000016f) * (1f - (0.48f * cos((_e859.y * 12f)))));
            let _e868 = drift;
            ca = cos(_e868);
            let _e871 = drift;
            sa = sin(_e871);
            let _e874 = ca;
            let _e875 = n_3;
            let _e878 = sa;
            let _e879 = n_3;
            let _e883 = n_3;
            let _e885 = ca;
            let _e886 = n_3;
            let _e889 = sa;
            let _e890 = n_3;
            flow = vec3<f32>(((_e874 * _e875.x) + (_e878 * _e879.z)), _e883.y, ((_e885 * _e886.z) - (_e889 * _e890.x)));
            let _e896 = flow;
            let _e899 = seed;
            let _e904 = terrain(((_e896 * 6.7f) + vec3((_e899 * 0.713f))));
            swirl = _e904;
            let _e906 = flow;
            let _e917 = swirl;
            front = ((_e906 * vec3<f32>(7.5f, 12f, 7.5f)) + (vec3<f32>(3.41f, 2f, -3.8f) * _e917));
            let _e921 = front;
            let _e922 = seed;
            let _e925 = terrain((_e921 + vec3(_e922)));
            storms = _e925;
            let _e927 = front;
            let _e935 = storms;
            high = ((_e927 * 3f) + (vec3<f32>(-4f, 2f, 4f) * _e935));
            let _e939 = high;
            let _e940 = simTime;
            let _e944 = seed;
            let _e947 = terrain((_e939 + vec3<f32>((_e940 * 0.00028f), 0f, _e944)));
            detailCloud = _e947;
            let _e950 = storms;
            let _e953 = detailCloud;
            let _e957 = swirl;
            cloudField = (((0.41f * _e950) + (0.34f * _e953)) + (0.25f * _e957));
            let _e963 = cover_1;
            let _e968 = cover_1;
            let _e971 = cloudField;
            let _e975 = cover_1;
            clouds = (smoothstep((0.64f - (0.262f * _e963)), (0.82f - (0.23f * _e968)), _e971) * mix(0.44f, 0.94f, _e975));
            let _e978 = clouds;
            let _e980 = clouds;
            shadow = (_e978 * (1f - _e980));
            let _e983 = planetInfo;
            if (_e983.w == 2f) {
                {
                    let _e987 = n_3;
                    let _e993 = swirl;
                    let _e998 = drift;
                    let _e1001 = terrain((((_e987 * vec3<f32>(7f, 54f, 7f)) + vec3((_e993 * 6.2f))) + vec3(_e998)));
                    streams = _e1001;
                    let _e1004 = n_3;
                    let _e1008 = swirl;
                    let _e1012 = streams;
                    band = sin((((74f * _e1004.y) + (9.1f * _e1008)) + (3.3f * _e1012)));
                    let _e1017 = n_3;
                    let _e1023 = swirl;
                    let _e1028 = drift;
                    let _e1033 = terrain((((_e1017 * vec3<f32>(47f, 468f, 47f)) + vec3((_e1023 * 13.7f))) + vec3((_e1028 * 4.1f))));
                    curls = _e1033;
                    let _e1035 = rockRGB;
                    let _e1036 = bedRGB;
                    let _e1039 = streams;
                    let _e1043 = swirl;
                    let _e1049 = band;
                    let _e1053 = curls;
                    let _e1056 = sat(((((0.18f + (0.64f * _e1039)) + (0.48f * (_e1043 - 0.5f))) + (0.19f * _e1049)) + (0.31f * _e1053)));
                    col = mix(_e1035, _e1036, vec3(_e1056));
                    let _e1061 = clouds;
                    let _e1067 = curls;
                    let _e1069 = band;
                    clouds = ((0.077f + (0.41f * _e1061)) + (0.218f * smoothstep(0.52f, 0.96f, (_e1067 + (0.176f * _e1069)))));
                    sea = 0f;
                }
            }
        }
    }
    let _e1077 = rd_1;
    let _e1078 = n_3;
    let _e1080 = light;
    let _e1085 = sea;
    glint = (pow(max(0f, dot(reflect(_e1077, _e1078), _e1080)), 92f) * _e1085);
    let _e1098 = gullies;
    let _e1101 = sat((0.42f + (0.64f * _e1098)));
    cloud_1 = mix(vec3<f32>(0.62f, 0.65f, 0.68f), vec3<f32>(1f, 0.99f, 0.968f), vec3(_e1101));
    let _e1105 = b;
    if (_e1105 == 0f) {
        let _e1108 = soil;
        let _e1109 = hazeRGB;
        let _e1111 = sand;
        cloud_1 = mix(_e1108, _e1109, vec3(clamp((0.24f + _e1111), 0f, 1f)));
    }
    let _e1118 = planetInfo;
    if (_e1118.w == 2f) {
        let _e1122 = cloud_1;
        cloud_1 = (_e1122 * vec3<f32>(1.18f, 0.79f, 0.69f));
    }
    let _e1128 = col;
    let _e1130 = shadow;
    let _e1139 = glint;
    let _e1142 = cloud_1;
    let _e1143 = clouds;
    col = mix(((_e1128 * (1f - (_e1130 * 0.37f))) + (vec3<f32>(0.59f, 0.55f, 0.49f) * _e1139)), _e1142, vec3(_e1143));
    let _e1146 = col;
    let _e1149 = col;
    let _e1152 = lambert;
    let _e1156 = daylight;
    lit = mix((_e1146 * 0.061f), (_e1149 * (0.24f + (0.83f * _e1152))), vec3(_e1156));
    let _e1162 = mu_3;
    twilight = exp((-19f * abs(_e1162)));
    let _e1167 = airTop;
    if (_e1167 > 0f) {
        let _e1170 = lit;
        let _e1171 = hazeRGB;
        let _e1172 = twilight;
        lit = (_e1170 + ((_e1171 * _e1172) * vec3<f32>(0.194f, 0.089f, 0.056f)));
    }
    let _e1182 = gullies;
    let _e1185 = sand;
    let _e1189 = shelf;
    towns = smoothstep(0.74f, 0.866f, (((_e1182 * 0.36f) + (_e1185 * 0.45f)) + (_e1189 * 0.19f)));
    let _e1195 = b;
    let _e1198 = b;
    let _e1202 = b;
    let _e1206 = b;
    if ((((_e1195 == 7f) || (_e1198 == 9f)) || (_e1202 == 3f)) || (_e1206 == 2f)) {
        let _e1210 = lit;
        let _e1216 = daylight;
        let _e1219 = towns;
        let _e1222 = sea;
        let _e1226 = clouds;
        lit = (_e1210 + ((((vec3<f32>(0.958f, 0.559f, 0.239f) * (1f - _e1216)) * _e1219) * (1f - _e1222)) * (1f - _e1226)));
    }
    let _e1230 = b;
    let _e1233 = planetInfo;
    if ((_e1230 == 6f) && (_e1233.w != 4f)) {
        let _e1238 = lit;
        let _e1246 = gullies;
        let _e1258 = a_2;
        lit = (_e1238 + ((vec3<f32>(1.3f, 0.324f, 0.08f) * pow(max(0f, (1f - (abs((0.54f - _e1246)) * 29f))), 2f)) * smoothstep(0.56f, 0.71f, _e1258)));
    }
    let _e1262 = planetInfo;
    if (_e1262.w == 10f) {
        let _e1266 = lit;
        lit = (_e1266 * vec3<f32>(1.17f, 0.728f, 0.56f));
    }
    let _e1272 = planetInfo;
    if (_e1272.w == 1f) {
        let _e1276 = lit;
        lit = vec3(dot(_e1276, vec3<f32>(0.256f, 0.63f, 0.114f)));
    }
    let _e1283 = lit;
    return _e1283;
}

fn pv_main() {
    var ray_5: vec3<f32>;
    var rd_2: vec3<f32>;
    var q_1: f32;
    var disc: f32;
    var angular: vec3<f32> = vec3(0f);
    var air: bool;
    var hit: bool;
    var local_10: f32;
    var closest: f32;
    var limb: f32;
    var local_11: f32;
    var h: f32;
    var local_12: f32;
    var d: f32;
    var local_13: vec3<f32>;
    var p_11: vec3<f32>;
    var n_4: vec3<f32>;
    var mu_4: f32;
    var col_1: vec3<f32> = vec3(0f);
    var local_14: f32;
    var opacity_1: f32;
    var level_2: f32;
    var local_15: f32;
    var nearSurface: f32;
    var pathLength: f32;
    var local_16: f32;
    var farSurface: f32;
    var local_17: f32;
    var nadir: f32;
    var aerial: f32;
    var nearHaze: f32;
    var rim: f32;
    var sun_1: f32;
    var atmosphere: vec3<f32>;
    var t_1: f32;
    var density: f32;
    var up_2: vec3<f32>;
    var sky_1: vec3<f32>;
    var day_1: f32;
    var scatter: f32;
    var moons: f32;
    var open: f32;
    var path: f32;
    var airlight: f32;

    let _e96 = vRay_1;
    ray_5 = normalize(_e96);
    let _e99 = foregroundA;
    let _e103 = ray_5;
    let _e104 = foregroundA;
    let _e110 = ray_5;
    let _e111 = foregroundA;
    let _e115 = foregroundA;
    let _e119 = foregroundB;
    let _e123 = ray_5;
    let _e124 = foregroundB;
    let _e130 = ray_5;
    let _e131 = foregroundB;
    let _e135 = foregroundB;
    if ((((_e99.w > 0f) && (dot(_e103, _e104.xyz) > 0f)) && (length(cross(_e110, _e111.xyz)) < _e115.w)) || (((_e119.w > 0f) && (dot(_e123, _e124.xyz) > 0f)) && (length(cross(_e130, _e131.xyz)) < _e135.w))) {
        discard;
    }
    let _e140 = ray_5;
    let _e141 = axisX;
    let _e143 = ray_5;
    let _e144 = axisY;
    let _e146 = ray_5;
    let _e147 = axisZ;
    rd_2 = vec3<f32>(dot(_e140, _e141), dot(_e143, _e144), dot(_e146, _e147));
    let _e151 = eye;
    let _e152 = rd_2;
    q_1 = dot(_e151, _e152);
    let _e155 = q_1;
    let _e156 = q_1;
    let _e158 = c;
    disc = ((_e155 * _e156) - _e158);
    let _e164 = c;
    if (_e164 > 1f) {
        {
            let _e167 = moment;
            let _e168 = vScreen_1;
            let _e174 = vRay_1;
            angular = ((_e167 * vec3<f32>(_e168.x, _e168.y, 1f)) / vec3(length(_e174)));
            let _e179 = angular;
            let _e180 = angular;
            disc = (1f - dot(_e179, _e180));
        }
    }
    let _e183 = airTop;
    air = (_e183 > 0f);
    let _e187 = disc;
    let _e190 = q_1;
    hit = ((_e187 >= 0f) && (_e190 < 0f));
    let _e196 = q_1;
    if (_e196 < 0f) {
        let _e200 = disc;
        local_10 = (1f - _e200);
    } else {
        let _e202 = c;
        local_10 = (_e202 + 1f);
    }
    let _e206 = local_10;
    closest = sqrt(max(0f, _e206));
    let _e211 = closest;
    let _e214 = radius;
    limb = max(0f, ((_e211 - 1f) * _e214));
    let _e218 = planetInfo;
    if (_e218.x == 0f) {
        local_11 = 9300f;
    } else {
        local_11 = 8100f;
    }
    let _e225 = local_11;
    h = _e225;
    let _e227 = hit;
    let _e229 = air;
    let _e231 = limb;
    let _e232 = h;
    if (!(_e227) && (!(_e229) || (_e231 > (_e232 * 9.5f)))) {
        discard;
    }
    let _e238 = hit;
    if _e238 {
        let _e240 = c;
        let _e243 = q_1;
        let _e246 = disc;
        local_12 = (max(0f, _e240) / max(0.000001f, (-(_e243) + sqrt(max(0f, _e246)))));
    } else {
        let _e253 = q_1;
        local_12 = max(0f, -(_e253));
    }
    let _e257 = local_12;
    d = _e257;
    let _e259 = c;
    let _e262 = q_1;
    if ((_e259 > 1f) && (_e262 < 0f)) {
        let _e266 = rd_2;
        let _e267 = angular;
        let _e270 = disc;
        let _e273 = rd_2;
        local_13 = (cross(_e266, _e267) - (sqrt(max(0f, _e270)) * _e273));
    } else {
        let _e276 = eye;
        let _e277 = d;
        let _e278 = rd_2;
        local_13 = (_e276 + (_e277 * _e278));
    }
    let _e282 = local_13;
    p_11 = _e282;
    let _e284 = p_11;
    n_4 = normalize(_e284);
    let _e287 = n_4;
    let _e288 = light;
    mu_4 = dot(_e287, _e288);
    let _e294 = hit;
    if _e294 {
        local_14 = 1f;
    } else {
        local_14 = 0f;
    }
    let _e298 = local_14;
    opacity_1 = _e298;
    let _e302 = altitude;
    level_2 = smoothstep(1200f, 50000f, _e302);
    let _e305 = air;
    if _e305 {
        let _e309 = altitude;
        local_15 = (1f - smoothstep(4800f, 51000f, _e309));
    } else {
        local_15 = 0f;
    }
    let _e314 = local_15;
    nearSurface = _e314;
    let _e316 = d;
    let _e317 = radius;
    pathLength = (_e316 * _e317);
    let _e320 = hit;
    if _e320 {
        let _e322 = pathLength;
        let _e325 = planetInfo;
        local_16 = (1f - exp((-(_e322) * (0.00019f + (_e325.z * 0.00022f)))));
    } else {
        local_16 = 1f;
    }
    let _e335 = local_16;
    farSurface = _e335;
    let _e337 = hit;
    if _e337 {
        let _e340 = n_4;
        let _e341 = rd_2;
        local_17 = smoothstep(0.09f, 0.79f, -(dot(_e340, _e341)));
    } else {
        local_17 = 0f;
    }
    let _e347 = local_17;
    nadir = _e347;
    let _e351 = nadir;
    let _e355 = altitude;
    aerial = (1f - ((0.77f * _e351) * smoothstep(3800f, 18400f, _e355)));
    let _e360 = nearSurface;
    let _e361 = farSurface;
    let _e363 = aerial;
    nearHaze = ((_e360 * _e361) * _e363);
    let _e366 = hit;
    let _e367 = nearHaze;
    if (_e366 && (_e367 < 0.998f)) {
        let _e371 = n_4;
        let _e372 = rd_2;
        let _e373 = d;
        let _e374 = mu_4;
        let _e375 = surface(_e371, _e372, _e373, _e374);
        col_1 = _e375;
    }
    let _e376 = air;
    if _e376 {
        {
            let _e377 = limb;
            let _e379 = h;
            rim = exp((-(_e377) / _e379));
            let _e386 = mu_4;
            sun_1 = smoothstep(-0.205f, 0.34f, _e386);
            let _e389 = skyRGB;
            let _e390 = hazeRGB;
            let _e394 = light;
            let _e395 = rd_2;
            atmosphere = mix(_e389, _e390, vec3((0.466f + (0.398f * pow(max(0f, dot(_e394, _e395)), 7f)))));
            let _e405 = hit;
            if _e405 {
                {
                    let _e407 = n_4;
                    let _e408 = rd_2;
                    let _e411 = sat(-(dot(_e407, _e408)));
                    t_1 = pow((1f - _e411), 3f);
                    let _e417 = pathLength;
                    density = (1f - exp((-(_e417) / 135000f)));
                    let _e424 = col_1;
                    let _e425 = atmosphere;
                    let _e428 = sun_1;
                    let _e432 = density;
                    let _e435 = t_1;
                    col_1 = mix(_e424, (_e425 * (0.09f + (0.96f * _e428))), vec3((_e432 * (0.105f + (0.88f * _e435)))));
                }
            } else {
                {
                    let _e441 = skyRGB;
                    let _e442 = atmosphere;
                    let _e443 = rim;
                    let _e449 = sun_1;
                    col_1 = (mix(_e441, _e442, vec3(sqrt(_e443))) * (0.056f + (1.13f * _e449)));
                    let _e456 = rim;
                    let _e462 = sun_1;
                    opacity_1 = ((1f - exp((-2.87f * _e456))) * (0.23f + (0.77f * _e462)));
                }
            }
            let _e466 = nearHaze;
            if (_e466 > 0.001f) {
                {
                    let _e469 = eye;
                    up_2 = normalize(_e469);
                    let _e472 = rd_2;
                    let _e473 = up_2;
                    let _e474 = up_2;
                    let _e475 = light;
                    let _e477 = level_2;
                    let _e478 = skyColor(_e472, _e473, dot(_e474, _e475), _e477);
                    sky_1 = _e478;
                    let _e483 = up_2;
                    let _e484 = light;
                    day_1 = smoothstep(-0.17f, 0.16f, dot(_e483, _e484));
                    let _e488 = col_1;
                    let _e489 = sky_1;
                    let _e490 = nearHaze;
                    col_1 = mix(_e488, _e489, vec3(_e490));
                    let _e495 = planetInfo;
                    let _e500 = day_1;
                    scatter = mix((0.16f + (0.51f * _e495.z)), 0.993f, _e500);
                    let _e503 = ray_5;
                    let _e504 = satelliteA;
                    let _e505 = satelliteCone(_e503, _e504);
                    let _e506 = ray_5;
                    let _e507 = satelliteB;
                    let _e508 = satelliteCone(_e506, _e507);
                    moons = max(_e505, _e508);
                    let _e511 = hit;
                    if !(_e511) {
                        {
                            let _e514 = rd_2;
                            let _e515 = up_2;
                            open = max(0f, dot(_e514, _e515));
                            let _e521 = open;
                            path = smoothstep(0.014f, 0.29f, _e521);
                            let _e524 = scatter;
                            let _e526 = moons;
                            let _e527 = path;
                            let _e531 = planetInfo;
                            airlight = (_e524 * (1f - ((_e526 * _e527) * (0.64f - (0.36f * _e531.z)))));
                            let _e539 = planetInfo;
                            if (_e539.w == 4f) {
                                let _e543 = airlight;
                                let _e546 = day_1;
                                let _e550 = open;
                                airlight = (_e543 * (1f - ((0.37f * _e546) * smoothstep(0.094f, 0.485f, _e550))));
                            }
                            let _e555 = opacity_1;
                            let _e556 = airlight;
                            let _e557 = nearHaze;
                            opacity_1 = mix(_e555, _e556, _e557);
                        }
                    }
                }
            }
        }
    }
    let _e559 = col_1;
    let _e560 = exposure;
    let _e566 = clamp((_e559 * _e560), vec3(0f), vec3(1f));
    let _e567 = opacity_1;
    pv_fragColor = vec4<f32>(_e566.x, _e566.y, _e566.z, _e567);
    return;
}

fn main_1() {
    let _e96 = pv_uniforms;
    eye = _e96.pv_eye;
    let _e98 = pv_uniforms;
    moment = _e98.pv_moment;
    let _e100 = pv_uniforms;
    light = _e100.pv_light;
    let _e102 = pv_uniforms;
    axisX = _e102.pv_axisX;
    let _e104 = pv_uniforms;
    axisY = _e104.pv_axisY;
    let _e106 = pv_uniforms;
    axisZ = _e106.pv_axisZ;
    let _e108 = pv_uniforms;
    hazeRGB = _e108.pv_hazeRGB;
    let _e110 = pv_uniforms;
    skyRGB = _e110.pv_skyRGB;
    let _e112 = pv_uniforms;
    bedRGB = _e112.pv_bedRGB;
    let _e114 = pv_uniforms;
    rockRGB = _e114.pv_rockRGB;
    let _e116 = pv_uniforms;
    planetInfo = _e116.pv_planetInfo;
    let _e118 = pv_uniforms;
    c = _e118.pv_c;
    let _e120 = pv_uniforms;
    altitude = _e120.pv_altitude;
    let _e122 = pv_uniforms;
    airTop = _e122.pv_airTop;
    let _e124 = pv_uniforms;
    radius = _e124.pv_radius;
    let _e126 = pv_uniforms;
    simTime = _e126.pv_simTime;
    let _e128 = pv_uniforms;
    exposure = _e128.pv_exposure;
    let _e130 = pv_uniforms;
    dustFlash = _e130.pv_dustFlash;
    let _e132 = pv_uniforms;
    detail = (_e132.pv_detail != 0u);
    let _e136 = pv_uniforms;
    shadowCount = _e136.pv_shadowCount;
    let _e138 = pv_uniforms;
    shadowSource = _e138.pv_shadowSource;
    let _e145 = pv_uniforms.pv_casters[0];
    casters[0i] = _e145;
    let _e151 = pv_uniforms.pv_casters[1];
    casters[1i] = _e151;
    let _e157 = pv_uniforms.pv_casters[2];
    casters[2i] = _e157;
    let _e163 = pv_uniforms.pv_casters[3];
    casters[3i] = _e163;
    let _e164 = pv_uniforms;
    foregroundA = _e164.pv_foregroundA;
    let _e166 = pv_uniforms;
    foregroundB = _e166.pv_foregroundB;
    let _e168 = pv_uniforms;
    satelliteA = _e168.pv_satelliteA;
    let _e170 = pv_uniforms;
    satelliteB = _e170.pv_satelliteB;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    main_1();
    let _e134 = pv_fragColor;
    return FragmentOutput(_e134);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:96,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`hazeRGB`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`skyRGB`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`bedRGB`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`rockRGB`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`planetInfo`,type:`vec4`,count:1,array:!1,offset:272,stride:16,columns:1,rows:4,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:296,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`dustFlash`,type:`float`,count:1,array:!1,offset:312,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:316,stride:4,columns:1,rows:1,kind:`bool`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:432,stride:16,columns:1,rows:4,kind:`float`},{name:`satelliteA`,type:`vec4`,count:1,array:!1,offset:448,stride:16,columns:1,rows:4,kind:`float`},{name:`satelliteB`,type:`vec4`,count:1,array:!1,offset:464,stride:16,columns:1,rows:4,kind:`float`}],uniformByteLength:480,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};