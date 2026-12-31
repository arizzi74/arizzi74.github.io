var e={label:`steam-low`,vertex:`struct PeriluneUniforms {
    pv_yardEye: vec3<f32>,
    pv_yardSun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_yardNight: f32,
    pv_yardTime: f32,
    pv_yardFlash: f32,
    pv_yardHaze: vec3<f32>,
}

struct VertexOutput {
    @location(0) coord: vec2<f32>,
    @location(1) sunLocal: vec3<f32>,
    @location(2) engineLocal: vec3<f32>,
    @location(3) atmosphere: vec4<f32>,
    @location(4) character: vec4<f32>,
    @location(5) ground: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> yardEye: vec3<f32>;
var<private> yardSun: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> coord: vec2<f32>;
var<private> sunLocal: vec3<f32>;
var<private> engineLocal: vec3<f32>;
var<private> atmosphere: vec4<f32>;
var<private> character: vec4<f32>;
var<private> ground: f32;
var<private> origin_1: vec4<f32>;
var<private> widths_1: vec4<f32>;
var<private> cloud_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var towards: vec3<f32>;
    var across: vec3<f32>;
    var up: vec3<f32>;
    var height: f32;
    var q: vec3<f32>;
    var hot: vec3<f32>;
    var d: f32;

    let _e31 = yardEye;
    let _e32 = origin_1;
    towards = normalize(((_e31 - _e32.xyz) + vec3<f32>(0.00001f, 0f, 0f)));
    let _e42 = towards;
    let _e45 = towards;
    across = normalize(vec3<f32>(_e42.z, 0f, -(_e45.x)));
    let _e51 = towards;
    let _e52 = across;
    up = cross(_e51, _e52);
    let _e55 = widths_1;
    let _e57 = up;
    let _e60 = widths_1;
    let _e62 = towards;
    height = length(vec2<f32>((_e55.y * _e57.y), (_e60.x * _e62.y)));
    let _e68 = origin_1;
    let _e70 = across;
    let _e71 = widths_1;
    let _e74 = position_1;
    let _e78 = up;
    let _e79 = height;
    let _e81 = position_1;
    q = ((_e68.xyz + ((_e70 * _e71.x) * _e74.x)) + ((_e78 * _e79) * _e81.y));
    let _e86 = origin_1;
    let _e88 = widths_1;
    let _e91 = position_1;
    let _e93 = up;
    ground = ((_e86.y / _e88.y) + (_e91.y * _e93.y));
    let _e98 = projectionMatrix;
    let _e99 = modelViewMatrix;
    let _e101 = q;
    gl_Position = ((_e98 * _e99) * vec4<f32>(_e101.x, _e101.y, _e101.z, 1f));
    let _e108 = position_1;
    coord = _e108.xy;
    let _e110 = cloud_1;
    character = _e110;
    let _e111 = across;
    let _e112 = yardSun;
    let _e114 = up;
    let _e115 = yardSun;
    let _e117 = towards;
    let _e118 = yardSun;
    sunLocal = vec3<f32>(dot(_e111, _e112), dot(_e114, _e115), dot(_e117, _e118));
    let _e125 = origin_1;
    hot = normalize((vec3<f32>(0f, 11f, 0f) - _e125.xyz));
    let _e130 = across;
    let _e131 = hot;
    let _e133 = up;
    let _e134 = hot;
    let _e136 = towards;
    let _e137 = hot;
    engineLocal = vec3<f32>(dot(_e130, _e131), dot(_e133, _e134), dot(_e136, _e137));
    let _e140 = yardEye;
    let _e141 = origin_1;
    d = distance(_e140, _e141.xyz);
    let _e145 = origin_1;
    let _e147 = widths_1;
    let _e149 = widths_1;
    let _e155 = d;
    atmosphere = vec4<f32>(_e145.w, _e147.z, _e149.w, (1f - exp((-0.00016f * max(0f, (_e155 - 105f))))));
    return;
}

fn main_1() {
    let _e32 = pv_uniforms;
    yardEye = _e32.pv_yardEye;
    let _e34 = pv_uniforms;
    yardSun = _e34.pv_yardSun;
    let _e36 = pv_uniforms;
    modelViewMatrix = _e36.pv_modelViewMatrix;
    let _e38 = pv_uniforms;
    projectionMatrix = _e38.pv_projectionMatrix;
    pv_main();
    let _e41 = gl_Position;
    let _e43 = gl_Position;
    gl_Position.z = ((_e41.z + _e43.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) origin: vec4<f32>, @location(1) widths: vec4<f32>, @location(2) cloud: vec4<f32>, @location(3) position: vec3<f32>) -> VertexOutput {
    origin_1 = origin;
    widths_1 = widths;
    cloud_1 = cloud;
    position_1 = position;
    main_1();
    let _e54 = coord;
    let _e56 = sunLocal;
    let _e58 = engineLocal;
    let _e60 = atmosphere;
    let _e62 = character;
    let _e64 = ground;
    let _e66 = gl_Position;
    return VertexOutput(_e54, _e56, _e58, _e60, _e62, _e64, _e66);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_yardEye: vec3<f32>,
    pv_yardSun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_yardNight: f32,
    pv_yardTime: f32,
    pv_yardFlash: f32,
    pv_yardHaze: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const spin: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.826f, 0.564f), vec2<f32>(-0.564f, 0.826f));

var<private> yardSun: vec3<f32>;
var<private> yardNight: f32;
var<private> yardTime: f32;
var<private> yardFlash: f32;
var<private> yardHaze: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_yardNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_yardNoise_sampler: sampler;
var<private> coord_1: vec2<f32>;
var<private> sunLocal_1: vec3<f32>;
var<private> engineLocal_1: vec3<f32>;
var<private> atmosphere_1: vec4<f32>;
var<private> character_1: vec4<f32>;
var<private> ground_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn curls(p: vec2<f32>) -> vec2<f32> {
    var p_1: vec2<f32>;
    var s: vec2<f32>;

    p_1 = p;
    let _e34 = p_1;
    s = fract(_e34);
    let _e37 = s;
    let _e38 = s;
    let _e42 = s;
    s = ((_e37 * _e38) * (vec2(3f) - (2f * _e42)));
    let _e47 = p_1;
    let _e49 = s;
    let _e57 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (((floor(_e47) + _e49) + vec2(0.5f)) / vec2(256f)));
    return (_e57.xy - vec2(0.5f));
}

fn pv_main() {
    var r: f32;
    var seed: f32;
    var age: f32;
    var earth: f32;
    var steam: f32;
    var theta: f32;
    var p_2: vec2<f32>;
    var seedUV: vec2<f32>;
    var a: vec2<f32>;
    var b: vec2<f32>;
    var c: vec2<f32>;
    var d: vec2<f32>;
    var churn: f32;
    var rim: f32;
    var edge: f32;
    var column: f32;
    var density: f32;
    var alpha: f32;
    var normal: vec3<f32>;
    var sun: f32;
    var view: f32;
    var day: f32;
    var top: f32;
    var shade: f32;
    var lobe: f32;
    var clay: vec3<f32>;
    var cloud: vec3<f32>;
    var pigment: vec3<f32>;
    var light: vec3<f32>;
    var lighted: vec3<f32>;
    var scatter: f32;
    var col: vec3<f32>;
    var incandescence: f32;

    let _e32 = coord_1;
    let _e33 = coord_1;
    r = dot(_e32, _e33);
    let _e36 = r;
    let _e39 = ground_1;
    if ((_e36 > 1f) || (_e39 < -0.07f)) {
        discard;
    }
    let _e44 = character_1;
    seed = _e44.x;
    let _e47 = character_1;
    age = _e47.y;
    let _e50 = character_1;
    earth = _e50.z;
    let _e53 = character_1;
    steam = _e53.w;
    let _e56 = seed;
    let _e59 = age;
    let _e60 = seed;
    theta = ((_e56 * 31.7f) + ((_e59 * (_e60 - 0.5f)) * 0.81f));
    let _e68 = theta;
    let _e70 = theta;
    let _e72 = theta;
    let _e75 = theta;
    let _e80 = coord_1;
    p_2 = (mat2x2<f32>(vec2<f32>(cos(_e68), sin(_e70)), vec2<f32>(-(sin(_e72)), cos(_e75))) * _e80);
    let _e83 = seed;
    seedUV = (_e83 * vec2<f32>(176.41f, 72.23f));
    let _e89 = seedUV;
    let _e90 = p_2;
    let _e95 = age;
    let _e100 = curls(((_e89 + (_e90 * 2.636f)) + vec2<f32>((0.13f * _e95), 0f)));
    a = _e100;
    let _e102 = seedUV;
    let _e103 = p_2;
    let _e109 = a;
    let _e113 = age;
    let _e118 = curls((((_e102 + ((spin * _e103) * 5.25f)) + (0.84f * _e109)) - vec2<f32>(0f, (_e113 * 0.19f))));
    b = _e118;
    let _e120 = seedUV;
    let _e121 = p_2;
    let _e126 = b;
    let _e130 = a;
    let _e134 = age;
    let _e137 = age;
    let _e141 = curls(((((_e120 + (_e121 * 12.69f)) + (0.87f * _e126)) + (0.49f * _e130)) - vec2<f32>((0.41f * _e134), (0.37f * _e137))));
    c = _e141;
    let _e143 = seedUV;
    let _e144 = p_2;
    let _e149 = c;
    let _e154 = b;
    let _e157 = curls((((_e143 + ((spin * _e144) * 30.7f)) + (_e149 * 1.41f)) + (0.48f * _e154)));
    d = _e157;
    let _e160 = a;
    let _e164 = b;
    let _e169 = c;
    let _e174 = d;
    churn = ((((0.48f * _e160.x) + (0.31f * _e164.x)) + (0.18f * _e169.x)) + (0.099f * _e174.x));
    let _e180 = a;
    let _e184 = b;
    let _e189 = c;
    let _e194 = d;
    rim = ((((0.76f * _e180.y) + (0.49f * _e184.y)) + (0.23f * _e189.y)) + (0.087f * _e194.y));
    let _e202 = r;
    edge = (1f - smoothstep(0.54f, 0.986f, _e202));
    let _e207 = r;
    let _e210 = churn;
    column = clamp(((0.622f - _e207) + (1.45f * _e210)), 0f, 1f);
    let _e217 = atmosphere_1;
    let _e219 = edge;
    let _e221 = column;
    let _e226 = ground_1;
    density = (((_e217.x * _e219) * _e221) * smoothstep(-0.07f, 0.146f, _e226));
    let _e231 = density;
    alpha = (1f - exp(-(_e231)));
    let _e236 = alpha;
    if (_e236 < 0.005f) {
        discard;
    }
    let _e239 = coord_1;
    let _e241 = a;
    let _e245 = b;
    let _e249 = c;
    let _e253 = d;
    let _e255 = ((((_e239 + (0.61f * _e241)) + (0.48f * _e245)) + (0.31f * _e249)) + (0.17f * _e253));
    let _e257 = column;
    normal = normalize(vec3<f32>(_e255.x, _e255.y, (0.16f + _e257)));
    let _e265 = normal;
    let _e266 = sunLocal_1;
    sun = max(0f, dot(_e265, _e266));
    let _e271 = sunLocal_1;
    view = max(0f, _e271.z);
    let _e278 = yardSun;
    day = smoothstep(-0.113f, 0.238f, _e278.y);
    let _e283 = coord_1;
    let _e288 = rim;
    top = clamp(((0.47f + (_e283.y * 0.61f)) + (_e288 * 0.34f)), 0.13f, 1.05f);
    let _e297 = sun;
    let _e300 = top;
    let _e304 = view;
    shade = (((0.77f * _e297) + (0.24f * _e300)) + (0.09f * _e304));
    let _e308 = shade;
    let _e310 = rim;
    let _e313 = churn;
    shade = (_e308 + ((0.47f * _e310) + (0.45f * _e313)));
    let _e317 = shade;
    lobe = clamp(_e317, 0.02f, 1.2f);
    let _e330 = top;
    clay = mix(vec3<f32>(0.286f, 0.232f, 0.173f), vec3<f32>(0.603f, 0.482f, 0.343f), vec3(_e330));
    let _e344 = lobe;
    cloud = mix(vec3<f32>(0.75f, 0.828f, 0.868f), vec3<f32>(0.958f, 0.955f, 0.934f), vec3((0.5f + (0.45f * _e344))));
    let _e350 = cloud;
    let _e351 = clay;
    let _e352 = earth;
    pigment = mix(_e350, _e351, vec3(_e352));
    let _e366 = yardSun;
    light = mix(vec3<f32>(0.99f, 0.623f, 0.372f), vec3<f32>(1f, 0.945f, 0.849f), vec3(smoothstep(0.052f, 0.51f, _e366.y)));
    let _e376 = day;
    let _e381 = light;
    let _e382 = lobe;
    lighted = (vec3<f32>(0.011f, 0.018f, 0.032f) + (_e376 * (vec3<f32>(0.092f, 0.128f, 0.187f) + ((_e381 * _e382) * 0.916f))));
    let _e392 = top;
    let _e396 = rim;
    scatter = ((0.281f + (0.91f * _e392)) + (0.17f * _e396));
    let _e400 = pigment;
    let _e401 = lighted;
    let _e403 = scatter;
    let _e407 = steam;
    col = (((_e400 * _e401) * _e403) * (0.89f + (0.31f * _e407)));
    let _e412 = atmosphere_1;
    let _e414 = yardFlash;
    let _e419 = engineLocal_1;
    let _e420 = normal;
    let _e426 = rim;
    incandescence = ((_e412.y * _e414) * ((0.62f + (0.58f * max(0f, dot(_e419, _e420)))) + (0.39f * _e426)));
    let _e431 = col;
    let _e436 = incandescence;
    col = (_e431 + (vec3<f32>(1f, 0.28f, 0.071f) * _e436));
    let _e439 = col;
    let _e444 = incandescence;
    let _e446 = incandescence;
    col = (_e439 + (((vec3<f32>(0.25f, 0.37f, 0.474f) * _e444) * _e446) * 0.118f));
    let _e451 = col;
    let _e452 = yardNight;
    let _e455 = atmosphere_1;
    let _e465 = top;
    col = (_e451 + (((_e452 * (0.018f + (0.12f * _e455.z))) * vec3<f32>(0.827f, 0.838f, 0.882f)) * _e465));
    let _e468 = col;
    let _e469 = yardHaze;
    let _e470 = atmosphere_1;
    col = mix(_e468, _e469, vec3(_e470.w));
    let _e474 = col;
    let _e475 = alpha;
    pv_fragColor = vec4<f32>(_e474.x, _e474.y, _e474.z, _e475);
    return;
}

fn main_1() {
    let _e32 = pv_uniforms;
    yardSun = _e32.pv_yardSun;
    let _e34 = pv_uniforms;
    yardNight = _e34.pv_yardNight;
    let _e36 = pv_uniforms;
    yardTime = _e36.pv_yardTime;
    let _e38 = pv_uniforms;
    yardFlash = _e38.pv_yardFlash;
    let _e40 = pv_uniforms;
    yardHaze = _e40.pv_yardHaze;
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>, @location(1) sunLocal: vec3<f32>, @location(2) engineLocal: vec3<f32>, @location(3) atmosphere: vec4<f32>, @location(4) character: vec4<f32>, @location(5) ground: f32) -> FragmentOutput {
    coord_1 = coord;
    sunLocal_1 = sunLocal;
    engineLocal_1 = engineLocal;
    atmosphere_1 = atmosphere;
    character_1 = character;
    ground_1 = ground;
    main_1();
    let _e60 = pv_fragColor;
    return FragmentOutput(_e60);
}
`,attributes:[{name:`origin`,type:`vec4`,size:4,location:0,columns:1},{name:`widths`,type:`vec4`,size:4,location:1,columns:1},{name:`cloud`,type:`vec4`,size:4,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`yardEye`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`yardSun`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:32,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`yardNight`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`},{name:`yardTime`,type:`float`,count:1,array:!1,offset:164,stride:4,columns:1,rows:1,kind:`float`},{name:`yardFlash`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`yardHaze`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:192,textures:[{name:`yardNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};