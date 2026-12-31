var e={label:`imperial-vault`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_eye: vec3<f32>,
    pv_toSun: vec3<f32>,
    pv_haze: vec3<f32>,
    pv_weather: vec2<f32>,
}

struct VertexOutput {
    @location(0) chamber: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> chamber: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e17 = position_1;
    chamber = _e17;
    let _e19 = projectionMatrix;
    let _e20 = modelViewMatrix;
    let _e22 = position_1;
    gl_Position = ((_e19 * _e20) * vec4<f32>(_e22.x, _e22.y, _e22.z, 1f));
    return;
}

fn main_1() {
    let _e18 = pv_uniforms;
    modelViewMatrix = _e18.pv_modelViewMatrix;
    let _e20 = pv_uniforms;
    projectionMatrix = _e20.pv_projectionMatrix;
    pv_main();
    let _e23 = gl_Position;
    let _e25 = gl_Position;
    gl_Position.z = ((_e23.z + _e25.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e24 = chamber;
    let _e26 = gl_Position;
    return VertexOutput(_e24, _e26);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_eye: vec3<f32>,
    pv_toSun: vec3<f32>,
    pv_haze: vec3<f32>,
    pv_weather: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const turn: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));

var<private> eye: vec3<f32>;
var<private> toSun: vec3<f32>;
var<private> haze: vec3<f32>;
var<private> weather: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> chamber_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn grain(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a: vec2<f32>;
    var b: vec2<f32>;

    p_1 = p;
    let _e24 = p_1;
    a = floor(_e24);
    let _e27 = p_1;
    b = fract(_e27);
    let _e30 = b;
    let _e31 = b;
    let _e35 = b;
    b = ((_e30 * _e31) * (vec2(3f) - (2f * _e35)));
    let _e40 = a;
    let _e41 = b;
    let _e50 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e40 + _e41) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e50.x;
}

fn turbulence(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var v: f32;

    p_3 = p_2;
    let _e24 = p_3;
    let _e25 = grain(_e24);
    v = (_e25 * 0.531f);
    let _e29 = p_3;
    p_3 = ((turn * _e29) * 2.08f);
    let _e33 = v;
    let _e34 = p_3;
    let _e35 = grain(_e34);
    v = (_e33 + (_e35 * 0.255f));
    let _e39 = p_3;
    p_3 = ((turn * _e39) * 2.12f);
    let _e43 = v;
    let _e44 = p_3;
    let _e45 = grain(_e44);
    v = (_e43 + (_e45 * 0.125f));
    let _e49 = p_3;
    p_3 = ((turn * _e49) * 2.04f);
    let _e53 = v;
    let _e54 = p_3;
    let _e55 = grain(_e54);
    v = (_e53 + (_e55 * 0.062f));
    let _e59 = v;
    let _e60 = p_3;
    let _e64 = grain(((turn * _e60) * 2.09f));
    return (_e59 + (_e64 * 0.031f));
}

fn sat(v_1: f32) -> f32 {
    var v_2: f32;

    v_2 = v_1;
    let _e24 = v_2;
    return clamp(_e24, 0f, 1f);
}

fn fissure(a_1: f32, wide: f32, fade: f32) -> f32 {
    var a_2: f32;
    var wide_1: f32;
    var fade_1: f32;
    var d: f32;

    a_2 = a_1;
    wide_1 = wide;
    fade_1 = fade;
    let _e28 = a_2;
    d = abs((fract((_e28 + 0.5f)) - 0.5f));
    let _e37 = wide_1;
    let _e38 = wide_1;
    let _e39 = fade_1;
    let _e41 = d;
    return (1f - smoothstep(_e37, (_e38 + _e39), _e41));
}

fn skyGlass(p_4: vec3<f32>, ray: vec3<f32>, range: f32) -> vec3<f32> {
    var p_5: vec3<f32>;
    var ray_1: vec3<f32>;
    var range_1: f32;
    var q: vec2<f32>;
    var r: f32;
    var time: f32;
    var day: f32;
    var theta: f32;
    var wind: vec2<f32>;
    var broad: f32;
    var billow: f32;
    var cotton: f32;
    var storm: f32;
    var light: vec3<f32>;
    var direction: vec3<f32>;
    var incident: f32;
    var halo: f32;
    var contour: f32;
    var sky: vec3<f32>;
    var cloud: vec3<f32>;
    var col: vec3<f32>;
    var pixel: f32;
    var segment: f32;
    var radial: f32;
    var detail: f32;
    var line: f32;
    var rib: f32;
    var facet: f32;
    var lightSeam: f32;

    p_5 = p_4;
    ray_1 = ray;
    range_1 = range;
    let _e28 = p_5;
    q = (_e28.xz * 0.00106f);
    let _e33 = q;
    r = length(_e33);
    let _e36 = weather;
    time = _e36.x;
    let _e39 = weather;
    day = _e39.y;
    let _e42 = q;
    let _e44 = q;
    theta = atan2(_e42.y, _e44.x);
    let _e51 = time;
    wind = (vec2<f32>(0.00198f, 0.00054f) * _e51);
    let _e54 = q;
    let _e57 = wind;
    let _e59 = turbulence(((_e54 * 1.73f) + _e57));
    broad = _e59;
    let _e61 = q;
    let _e64 = wind;
    let _e68 = broad;
    let _e71 = broad;
    let _e77 = turbulence((((_e61 * 5.31f) + (_e64 * 3.47f)) + vec2<f32>((_e68 * 0.74f), (-(_e71) * 0.57f))));
    billow = _e77;
    let _e79 = q;
    let _e82 = wind;
    let _e86 = billow;
    let _e89 = turbulence((((_e79 * 12.7f) - (_e82 * 1.72f)) + vec2(_e86)));
    cotton = _e89;
    let _e93 = broad;
    let _e96 = billow;
    let _e100 = cotton;
    storm = smoothstep(0.18f, 0.84f, (((_e93 * 0.61f) + (_e96 * 0.35f)) + (_e100 * 0.21f)));
    let _e115 = toSun;
    let _e117 = day;
    light = normalize(mix(vec3<f32>(0.43643576f, 0.8728715f, 0.21821788f), _e115, vec3((0.32f * _e117))));
    let _e123 = q;
    let _e126 = q;
    direction = normalize(vec3<f32>(_e123.x, 1.3f, _e126.y));
    let _e131 = direction;
    let _e132 = light;
    let _e134 = sat(dot(_e131, _e132));
    incident = _e134;
    let _e136 = incident;
    let _e140 = incident;
    let _e146 = incident;
    halo = ((pow(_e136, 28f) + (0.57f * pow(_e140, 7f))) + (1.6f * pow(_e146, 360f)));
    let _e153 = storm;
    let _e158 = sat((1f - abs((_e153 - 0.51f))));
    contour = pow(_e158, 5f);
    let _e171 = billow;
    let _e174 = incident;
    let _e177 = sat(((0.58f * _e171) + (0.4f * _e174)));
    sky = mix(vec3<f32>(0.047f, 0.115f, 0.2f), vec3<f32>(0.143f, 0.255f, 0.37f), vec3(_e177));
    let _e189 = storm;
    let _e190 = cotton;
    let _e194 = sat((_e189 + (_e190 * 0.26f)));
    cloud = mix(vec3<f32>(0.42f, 0.49f, 0.54f), vec3<f32>(0.134f, 0.164f, 0.186f), vec3(_e194));
    let _e198 = sky;
    let _e199 = cloud;
    let _e200 = storm;
    let _e207 = halo;
    let _e211 = storm;
    let _e215 = contour;
    col = (mix(_e198, _e199, vec3(_e200)) + ((vec3<f32>(1f, 0.817f, 0.62f) * _e207) * ((0.32f - (0.235f * _e211)) + (0.39f * _e215))));
    let _e221 = col;
    let _e223 = day;
    col = (_e221 * (0.16f + (_e223 * 0.99f)));
    let _e231 = range_1;
    pixel = min(0.031f, (0.002f + (0.0000068f * _e231)));
    let _e236 = theta;
    segment = (_e236 * 19.098593f);
    let _e240 = r;
    radial = (_e240 * 6f);
    let _e247 = range_1;
    detail = (1f - smoothstep(1220f, 3550f, _e247));
    let _e251 = segment;
    let _e253 = pixel;
    let _e256 = fissure(_e251, 0.008f, (_e253 * 1.8f));
    let _e257 = detail;
    let _e259 = radial;
    let _e261 = pixel;
    let _e262 = fissure(_e259, 0.004f, _e261);
    line = max((_e256 * _e257), _e262);
    let _e265 = segment;
    let _e269 = pixel;
    let _e272 = fissure((_e265 * 0.1666667f), 0.003f, (_e269 * 0.26f));
    let _e273 = radial;
    let _e277 = pixel;
    let _e280 = fissure((_e273 * 0.25f), 0.005f, (_e277 * 0.37f));
    rib = max(_e272, _e280);
    let _e283 = radial;
    let _e285 = segment;
    let _e288 = grain(vec2<f32>(floor(_e283), floor(_e285)));
    facet = _e288;
    let _e290 = col;
    let _e292 = facet;
    col = (_e290 * (0.927f + (_e292 * 0.136f)));
    let _e297 = col;
    let _e300 = line;
    col = (_e297 * (1f - (0.53f * _e300)));
    let _e304 = col;
    let _e309 = rib;
    col = mix(_e304, vec3<f32>(0.017f, 0.023f, 0.025f), vec3((_e309 * 0.82f)));
    let _e314 = radial;
    let _e320 = pixel;
    let _e323 = fissure(((_e314 * 0.25f) + 0.014f), 0.002f, (_e320 * 0.16f));
    let _e324 = segment;
    let _e329 = fissure((_e324 * 0.5f), 0.135f, 0.021f);
    lightSeam = (_e323 * _e329);
    let _e332 = col;
    let _e337 = lightSeam;
    let _e339 = detail;
    col = (_e332 + ((vec3<f32>(0.71f, 0.378f, 0.132f) * _e337) * _e339));
    let _e342 = col;
    let _e347 = r;
    return (_e342 * (1f - (0.84f * smoothstep(1.63f, 3.54f, _e347))));
}

fn rockWall(p_6: vec3<f32>, distanceEye: f32) -> vec3<f32> {
    var p_7: vec3<f32>;
    var distanceEye_1: f32;
    var q_1: vec2<f32>;
    var cave: f32;
    var stone: f32;
    var cut: f32;
    var ridge: f32;
    var exposed: f32;
    var col_1: vec3<f32>;
    var layer: f32;
    var occupation: f32;
    var strip: f32;
    var lit: f32;
    var flare: f32;

    p_7 = p_6;
    distanceEye_1 = distanceEye;
    let _e26 = p_7;
    let _e28 = p_7;
    let _e33 = p_7;
    q_1 = vec2<f32>((atan2(_e26.z, _e28.x) * 522f), (_e33.y * 0.152f));
    let _e39 = q_1;
    let _e44 = turbulence((_e39 * vec2<f32>(0.031f, 0.017f)));
    cave = _e44;
    let _e46 = q_1;
    let _e51 = cave;
    let _e56 = turbulence(((_e46 * vec2<f32>(0.134f, 0.077f)) + vec2((_e51 * 2.3f))));
    stone = _e56;
    let _e58 = q_1;
    cut = fract((_e58.y * 0.054f));
    let _e67 = cave;
    let _e70 = stone;
    ridge = smoothstep(0.33f, 0.86f, ((0.54f * _e67) + (0.59f * _e70)));
    let _e78 = cave;
    let _e79 = stone;
    let _e83 = cut;
    exposed = (1f - smoothstep(0.76f, 0.985f, ((_e78 + (_e79 * 0.51f)) + (_e83 * 0.17f))));
    let _e98 = ridge;
    let _e103 = cave;
    let _e109 = exposed;
    col_1 = ((mix(vec3<f32>(0.054f, 0.066f, 0.071f), vec3<f32>(0.041f, 0.032f, 0.029f), vec3(_e98)) * (0.42f + (0.64f * _e103))) * (0.39f + (0.61f * _e109)));
    let _e114 = q_1;
    let _e119 = q_1;
    let _e125 = grain(vec2<f32>(floor((_e114.x * 0.072f)), floor((_e119.y * 0.054f))));
    layer = _e125;
    let _e129 = layer;
    let _e131 = exposed;
    occupation = (smoothstep(0.39f, 0.54f, _e129) * _e131);
    let _e134 = q_1;
    let _e140 = fissure((_e134.y * 0.054f), 0.008f, 0.024f);
    let _e142 = q_1;
    let _e150 = fissure(((_e142.y * 0.054f) - 0.19f), 0.005f, 0.017f);
    strip = (_e140 + (0.67f * _e150));
    let _e154 = q_1;
    let _e160 = grain(floor((_e154 * vec2<f32>(0.78f, 0.51f))));
    lit = _e160;
    let _e162 = col_1;
    let _e173 = layer;
    let _e177 = strip;
    let _e181 = lit;
    let _e187 = occupation;
    col_1 = (_e162 + (((mix(vec3<f32>(0.38f, 0.62f, 0.97f), vec3<f32>(1f, 0.46f, 0.171f), vec3(smoothstep(0.31f, 0.41f, _e173))) * _e177) * min(1f, (0.13f + (_e181 * 1.36f)))) * _e187));
    let _e190 = layer;
    let _e191 = sat(_e190);
    let _e194 = q_1;
    let _e200 = fissure((_e194.x * 0.072f), 0.022f, 0.03f);
    let _e202 = strip;
    flare = ((pow(_e191, 8f) * _e200) * _e202);
    let _e205 = col_1;
    let _e210 = flare;
    return (_e205 + (vec3<f32>(1.42f, 0.621f, 0.33f) * _e210));
}

fn basin(p_8: vec3<f32>, ray_2: vec3<f32>) -> vec3<f32> {
    var p_9: vec3<f32>;
    var ray_3: vec3<f32>;
    var t: f32;
    var wind_1: vec2<f32>;
    var q_2: vec2<f32>;
    var waves: f32;
    var fine: f32;
    var noise: f32;
    var coastline: f32;
    var bare: f32;
    var reflected: vec2<f32>;
    var water: vec3<f32>;
    var n: vec3<f32>;
    var grazing: f32;
    var bronze: f32;
    var lamp: f32;
    var gleam: f32;
    var slip: f32;

    p_9 = p_8;
    ray_3 = ray_2;
    let _e26 = weather;
    t = _e26.x;
    let _e33 = t;
    wind_1 = (vec2<f32>(0.096f, -0.13f) * _e33);
    let _e36 = p_9;
    q_2 = _e36.xz;
    let _e39 = q_2;
    let _e42 = wind_1;
    let _e44 = turbulence(((_e39 * 0.021f) + _e42));
    waves = _e44;
    let _e46 = q_2;
    let _e51 = wind_1;
    let _e55 = waves;
    let _e60 = turbulence((((_e46 * vec2<f32>(0.082f, 0.235f)) - (_e51 * 0.83f)) + vec2((_e55 * 0.61f))));
    fine = _e60;
    let _e62 = q_2;
    let _e65 = turbulence((_e62 * 0.0032f));
    noise = _e65;
    let _e67 = noise;
    let _e71 = waves;
    let _e75 = fine;
    let _e81 = q_2;
    coastline = ((((_e67 * 0.53f) + (0.29f * _e71)) + (0.086f * _e75)) + (0.26f * smoothstep(210f, 2450f, length(_e81))));
    let _e89 = coastline;
    bare = smoothstep(0.705f, 0.72f, _e89);
    let _e92 = q_2;
    let _e93 = fine;
    let _e98 = waves;
    reflected = (_e92 + vec2<f32>(((_e93 - 0.48f) * 115f), ((_e98 - 0.5f) * 53f)));
    let _e111 = waves;
    water = (vec3<f32>(0.017f, 0.067f, 0.083f) * (0.46f + _e111));
    let _e116 = fine;
    let _e122 = waves;
    n = normalize(vec3<f32>((0.47f * (_e116 - 0.5f)), 1f, (0.46f * (_e122 - 0.5f))));
    let _e130 = n;
    let _e131 = ray_3;
    let _e134 = sat(dot(_e130, -(_e131)));
    grazing = pow((1f - _e134), 3f);
    let _e139 = water;
    let _e145 = grazing;
    let _e149 = fine;
    water = (_e139 + ((vec3<f32>(0.073f, 0.124f, 0.16f) * (0.31f + _e145)) * (0.42f + _e149)));
    let _e153 = reflected;
    let _e166 = reflected;
    bronze = (exp((-(abs((_e153.x - 17f))) * 0.013f)) * (1f - smoothstep(-205f, 0f, _e166.y)));
    let _e174 = waves;
    let _e179 = fine;
    let _e182 = bronze;
    lamp = (((0.31f + (0.8f * _e174)) * smoothstep(0.43f, 0.64f, _e179)) * _e182);
    let _e185 = ray_3;
    let _e186 = n;
    let _e198 = sat(dot(reflect(_e185, _e186), vec3<f32>(0.45283914f, 0.83523667f, 0.31195587f)));
    gleam = pow(_e198, 37f);
    let _e202 = water;
    let _e207 = lamp;
    let _e213 = gleam;
    water = (_e202 + ((vec3<f32>(1f, 0.47f, 0.19f) * _e207) + (vec3<f32>(0.63f, 0.73f, 0.77f) * _e213)));
    let _e218 = coastline;
    let _e225 = sat((1f - (abs((_e218 - 0.706f)) * 47f)));
    slip = pow(_e225, 2f);
    let _e229 = water;
    let _e235 = waves;
    let _e238 = bare;
    let _e245 = slip;
    return (mix(_e229, (vec3<f32>(0.037f, 0.038f, 0.034f) * (0.86f + _e235)), vec3(_e238)) + ((vec3<f32>(0.24f, 0.51f, 0.51f) * _e245) * 0.24f));
}

fn pv_main() {
    var direction_1: vec3<f32>;
    var range_2: f32;
    var ray_4: vec3<f32>;
    var roof: bool;
    var water_1: bool;
    var col_2: vec3<f32>;
    var local: f32;
    var local_1: f32;
    var opacity: f32;
    var mist: vec3<f32>;

    let _e22 = chamber_1;
    let _e23 = eye;
    direction_1 = (_e22 - _e23);
    let _e26 = direction_1;
    range_2 = max(length(_e26), 0.01f);
    let _e31 = direction_1;
    let _e32 = range_2;
    ray_4 = (_e31 / vec3(_e32));
    let _e36 = chamber_1;
    roof = (_e36.y > 699.95f);
    let _e41 = chamber_1;
    water_1 = (_e41.y < -467.95f);
    let _e48 = roof;
    if _e48 {
        let _e49 = chamber_1;
        let _e50 = ray_4;
        let _e51 = range_2;
        let _e52 = skyGlass(_e49, _e50, _e51);
        col_2 = _e52;
    } else {
        let _e53 = water_1;
        if _e53 {
            let _e54 = chamber_1;
            let _e55 = ray_4;
            let _e56 = basin(_e54, _e55);
            col_2 = _e56;
        } else {
            let _e57 = chamber_1;
            let _e58 = range_2;
            let _e59 = rockWall(_e57, _e58);
            col_2 = _e59;
        }
    }
    let _e61 = range_2;
    let _e63 = range_2;
    let _e65 = roof;
    if _e65 {
        local_1 = 0.00000013f;
    } else {
        let _e67 = water_1;
        if _e67 {
            local = 0.00000023f;
        } else {
            local = 0.000000078f;
        }
        let _e71 = local;
        local_1 = _e71;
    }
    let _e73 = local_1;
    opacity = (1f - exp(((-(_e61) * _e63) * _e73)));
    let _e78 = haze;
    let _e84 = chamber_1;
    mist = (_e78 * mix(0.5f, 1.43f, smoothstep(-454f, 650f, _e84.y)));
    let _e90 = col_2;
    let _e91 = mist;
    let _e92 = opacity;
    col_2 = mix(_e90, _e91, vec3(_e92));
    let _e95 = col_2;
    let _e98 = max(_e95, vec3(0f));
    pv_fragColor = vec4<f32>(_e98.x, _e98.y, _e98.z, 1f);
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    eye = _e22.pv_eye;
    let _e24 = pv_uniforms;
    toSun = _e24.pv_toSun;
    let _e26 = pv_uniforms;
    haze = _e26.pv_haze;
    let _e28 = pv_uniforms;
    weather = _e28.pv_weather;
    pv_main();
    return;
}

@fragment
fn main(@location(0) chamber: vec3<f32>) -> FragmentOutput {
    chamber_1 = chamber;
    main_1();
    let _e34 = pv_fragColor;
    return FragmentOutput(_e34);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`toSun`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`haze`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`weather`,type:`vec2`,count:1,array:!1,offset:176,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:192,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};