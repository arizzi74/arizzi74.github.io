var e={label:`forest`,vertex:`struct PeriluneUniforms {
    pv_grSun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grFade: f32,
    pv_grHaze: vec3<f32>,
    pv_grFog: vec4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) leaf: vec2<f32>,
    @location(1) plant: vec4<f32>,
    @location(2) fog: vec3<f32>,
    @location(3) top: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> grSun: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> leaf: vec2<f32>;
var<private> plant: vec4<f32>;
var<private> fog: vec3<f32>;
var<private> top: f32;
var<private> rooted_1: vec4<f32>;
var<private> variety_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec3<f32>;
    var a: f32;
    var ca: f32;
    var sa: f32;
    var cam: vec4<f32>;

    let _e30 = position_1;
    p = _e30;
    let _e33 = variety_1;
    a = (3.14f * _e33.x);
    let _e37 = a;
    ca = cos(_e37);
    let _e40 = a;
    sa = sin(_e40);
    let _e43 = p;
    let _e45 = ca;
    let _e46 = sa;
    let _e47 = sa;
    let _e49 = ca;
    let _e53 = p;
    let _e55 = (mat2x2<f32>(vec2<f32>(_e45, _e46), vec2<f32>(-(_e47), _e49)) * _e53.xz);
    p.x = _e55.x;
    p.z = _e55.y;
    let _e61 = p;
    let _e64 = p;
    top = (step(0.02f, _e61.y) * step(_e64.y, 0.92f));
    let _e69 = p;
    let _e71 = p;
    let _e75 = variety_1;
    let _e78 = (_e71.xz * mix(0.523f, 0.273f, _e75.z));
    p.x = _e78.x;
    p.z = _e78.y;
    let _e84 = p;
    let _e86 = top;
    let _e88 = variety_1;
    let _e92 = variety_1;
    p.y = (_e84.y + (_e86 * ((0.09f * _e88.x) - (0.28f * _e92.z))));
    let _e98 = modelViewMatrix;
    let _e99 = p;
    let _e100 = rooted_1;
    let _e103 = rooted_1;
    let _e105 = ((_e99 * _e100.w) + _e103.xyz);
    cam = (_e98 * vec4<f32>(_e105.x, _e105.y, _e105.z, 1f));
    let _e114 = projectionMatrix;
    let _e115 = cam;
    gl_Position = (_e114 * _e115);
    let _e117 = uv_1;
    leaf = _e117;
    let _e118 = variety_1;
    let _e119 = grSun;
    let _e120 = p;
    let _e123 = p;
    plant = vec4<f32>(_e118.x, _e118.y, _e118.z, dot(_e119, normalize(vec3<f32>(_e120.x, 0.29f, _e123.z))));
    let _e132 = cam;
    fog = _e132.xyz;
    return;
}

fn main_1() {
    let _e31 = pv_uniforms;
    grSun = _e31.pv_grSun;
    let _e33 = pv_uniforms;
    modelViewMatrix = _e33.pv_modelViewMatrix;
    let _e35 = pv_uniforms;
    projectionMatrix = _e35.pv_projectionMatrix;
    pv_main();
    let _e38 = gl_Position;
    let _e40 = gl_Position;
    gl_Position.z = ((_e38.z + _e40.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) rooted: vec4<f32>, @location(1) variety: vec3<f32>, @location(2) position: vec3<f32>, @location(3) uv: vec2<f32>) -> VertexOutput {
    rooted_1 = rooted;
    variety_1 = variety;
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e50 = leaf;
    let _e52 = plant;
    let _e54 = fog;
    let _e56 = top;
    let _e58 = gl_Position;
    return VertexOutput(_e50, _e52, _e54, _e56, _e58);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_grSun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grFade: f32,
    pv_grHaze: vec3<f32>,
    pv_grFog: vec4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> grDay: f32;
var<private> grFlash: f32;
var<private> grFade: f32;
var<private> grHaze: vec3<f32>;
var<private> grFog: vec4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> leaf_1: vec2<f32>;
var<private> plant_1: vec4<f32>;
var<private> fog_1: vec3<f32>;
var<private> top_1: f32;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_main() {
    var t: vec2<f32>;
    var n: f32;
    var branches: f32;
    var bark: f32;
    var edge: f32;
    var roundTop: f32;
    var tier: f32;
    var evergreen: f32;
    var tree: f32;
    var wood: bool;
    var sun: f32;
    var pine: vec3<f32> = vec3<f32>(0.096f, 0.178f, 0.121f);
    var oak: vec3<f32> = vec3<f32>(0.185f, 0.276f, 0.119f);
    var c: vec3<f32>;
    var color: vec3<f32>;
    var haze: f32;

    let _e33 = grFade;
    let _e37 = pv_fragCoord;
    let _e46 = grFade;
    if ((_e33 < 0.995f) && (fract((52.982f * fract(dot(_e37.xy, vec2<f32>(0.06711056f, 0.00583715f))))) > _e46)) {
        discard;
    }
    let _e49 = leaf_1;
    let _e50 = plant_1;
    t = (_e49 + (_e50.xy * 9f));
    let _e56 = t;
    let _e59 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e56 * 0.0193f));
    n = _e59.x;
    let _e62 = t;
    let _e65 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e62 * 0.06321f));
    branches = _e65.y;
    let _e68 = t;
    let _e73 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e68 * vec2<f32>(0.176f, 0.099f)));
    bark = _e73.z;
    let _e77 = n;
    let _e82 = branches;
    let _e88 = bark;
    edge = (((0.157f * (_e77 - 0.5f)) + (0.172f * (_e82 - 0.5f))) + (0.081f * (_e88 - 0.5f)));
    let _e94 = leaf_1;
    roundTop = (length(((_e94 - vec2<f32>(0f, 0.61f)) * vec2<f32>(0.47f, 1.11f))) - 0.401f);
    let _e108 = leaf_1;
    let _e112 = plant_1;
    let _e117 = n;
    tier = (0.051f * sin((((_e108.y * 49f) + (_e112.x * 4f)) + _e117)));
    let _e123 = leaf_1;
    let _e126 = leaf_1;
    let _e131 = leaf_1;
    let _e138 = tier;
    evergreen = max((0.113f - _e123.y), ((((abs(_e126.x) * 0.44f) + (_e131.y * 0.586f)) - 0.568f) + _e138));
    let _e142 = roundTop;
    let _e143 = evergreen;
    let _e144 = plant_1;
    let _e147 = leaf_1;
    let _e164 = top_1;
    tree = mix(mix(_e142, _e143, _e144.z), (length(((_e147 - vec2<f32>(0f, 0.5f)) * vec2<f32>(0.45f, 0.94f))) - 0.401f), _e164);
    let _e167 = top_1;
    let _e170 = leaf_1;
    let _e176 = leaf_1;
    wood = (((_e167 < 0.5f) && (abs(_e170.x) < 0.039f)) && (_e176.y < 0.56f));
    let _e182 = wood;
    let _e184 = tree;
    let _e185 = edge;
    if (!(_e182) && (_e184 > _e185)) {
        discard;
    }
    let _e190 = plant_1;
    let _e195 = leaf_1;
    let _e200 = n;
    let _e204 = top_1;
    sun = ((((0.36f + (0.37f * _e190.w)) + (0.44f * _e195.y)) + (0.31f * _e200)) + (0.12f * _e204));
    let _e218 = oak;
    let _e219 = pine;
    let _e220 = plant_1;
    let _e226 = plant_1;
    let _e233 = branches;
    c = ((mix(_e218, _e219, vec3(_e220.z)) * (0.74f + (0.52f * _e226.x))) * (0.78f + (0.46f * _e233)));
    let _e238 = wood;
    let _e239 = tree;
    let _e240 = edge;
    if (_e238 && (_e239 > _e240)) {
        c = vec3<f32>(0.113f, 0.084f, 0.052f);
    }
    let _e247 = c;
    let _e248 = sun;
    let _e252 = grDay;
    let _e256 = grFlash;
    color = ((_e247 * _e248) * ((0.16f + (0.84f * _e252)) + (0.18f * _e256)));
    let _e262 = fog_1;
    let _e265 = grFog;
    haze = (1f - exp(((-(length(_e262)) * _e265.w) * 1.27f)));
    let _e273 = color;
    let _e274 = grHaze;
    let _e275 = haze;
    let _e277 = mix(_e273, _e274, vec3(_e275));
    pv_fragColor = vec4<f32>(_e277.x, _e277.y, _e277.z, 1f);
    return;
}

fn main_1() {
    let _e33 = pv_uniforms;
    grDay = _e33.pv_grDay;
    let _e35 = pv_uniforms;
    grFlash = _e35.pv_grFlash;
    let _e37 = pv_uniforms;
    grFade = _e37.pv_grFade;
    let _e39 = pv_uniforms;
    grHaze = _e39.pv_grHaze;
    let _e41 = pv_uniforms;
    grFog = _e41.pv_grFog;
    let _e43 = pv_uniforms;
    gpuViewportSize = _e43.pv_gpuViewportSize;
    let _e46 = gl_FragCoord_1;
    let _e48 = gpuViewportSize;
    let _e50 = gl_FragCoord_1;
    let _e53 = gl_FragCoord_1;
    let _e54 = _e53.zw;
    pv_fragCoord = vec4<f32>(_e46.x, (_e48.y - _e50.y), _e54.x, _e54.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) leaf: vec2<f32>, @location(1) plant: vec4<f32>, @location(2) fog: vec3<f32>, @location(3) top: f32, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    leaf_1 = leaf;
    plant_1 = plant;
    fog_1 = fog;
    top_1 = top;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e58 = pv_fragColor;
    return FragmentOutput(_e58);
}
`,attributes:[{name:`rooted`,type:`vec4`,size:4,location:0,columns:1},{name:`variety`,type:`vec3`,size:3,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1},{name:`uv`,type:`vec2`,size:2,location:3,columns:1}],uniforms:[{name:`grSun`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:148,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:152,stride:4,columns:1,rows:1,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`grFog`,type:`vec4`,count:1,array:!1,offset:176,stride:16,columns:1,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:208,textures:[{name:`grNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};