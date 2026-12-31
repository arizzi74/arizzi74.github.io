var e={label:`ice-dust`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_pixels: f32,
    pv_pole: vec3<f32>,
    pv_sun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
    pv_lit: f32,
    pv_viewMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) surface: vec3<f32>,
    @location(1) smoothN: vec3<f32>,
    @location(2) eye: vec3<f32>,
    @location(3) seed: f32,
    @location(4) sunlight: f32,
    @location(5) power: f32,
    @location(6) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> pixels: f32;
var<private> pole: vec3<f32>;
var<private> sun: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> surface: vec3<f32>;
var<private> smoothN: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> seed: f32;
var<private> sunlight: f32;
var<private> power: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> centerSize_1: vec4<f32>;
var<private> grain_1: f32;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e41 = a_1;
    c = cos(_e41);
    let _e44 = a_1;
    s = sin(_e44);
    let _e47 = c;
    let _e48 = s;
    let _e49 = s;
    let _e51 = c;
    return mat2x2<f32>(vec2<f32>(_e47, _e48), vec2<f32>(-(_e49), _e51));
}

fn pv_main() {
    var r: f32;
    var p: vec3<f32>;
    var view: vec4<f32>;
    var size: f32;

    let _e39 = centerSize_1;
    r = _e39.w;
    let _e42 = centerSize_1;
    p = _e42.xyz;
    let _e45 = grain_1;
    seed = _e45;
    let _e49 = seed;
    let _e55 = sun;
    let _e56 = pole;
    let _e60 = p;
    let _e61 = pole;
    sunlight = clamp(((0.19f + (0.64f * fract((136.1f * _e49)))) + (((0.27f * sign(dot(_e55, _e56))) * dot(_e60, _e61)) * 0.23f)), 0.12f, 1f);
    let _e70 = cameraPosition;
    let _e71 = p;
    eye = normalize((_e70 - _e71));
    let _e74 = modelViewMatrix;
    let _e75 = p;
    view = (_e74 * vec4<f32>(_e75.x, _e75.y, _e75.z, 1f));
    let _e84 = projectionMatrix;
    let _e85 = view;
    gl_Position = (_e84 * _e85);
    let _e88 = pixels;
    let _e90 = r;
    let _e93 = view;
    size = (((2f * _e88) * _e90) / max(0.1f, -(_e93.z)));
    let _e101 = size;
    power = smoothstep(0.04f, 1f, _e101);
    let _e103 = size;
    pv_pointSize = clamp(_e103, 1f, 32f);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e40 = pv_uniforms;
    time = _e40.pv_time;
    let _e42 = pv_uniforms;
    pixels = _e42.pv_pixels;
    let _e44 = pv_uniforms;
    pole = _e44.pv_pole;
    let _e46 = pv_uniforms;
    sun = _e46.pv_sun;
    let _e48 = pv_uniforms;
    modelViewMatrix = _e48.pv_modelViewMatrix;
    let _e50 = pv_uniforms;
    projectionMatrix = _e50.pv_projectionMatrix;
    let _e52 = pv_uniforms;
    cameraPosition = _e52.pv_cameraPosition;
    let _e54 = pv_uniforms;
    gpuViewportSize = _e54.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e84 = gl_VertexIndex_1;
    let _e86 = corners[_e84];
    corner = _e86;
    let _e88 = gl_Position;
    let _e90 = gl_Position;
    let _e92 = corner;
    let _e93 = pv_pointSize;
    let _e95 = gl_Position;
    let _e98 = gpuViewportSize;
    let _e100 = (_e90.xy + (((_e92 * _e93) * _e95.w) / _e98));
    gl_Position.x = _e100.x;
    gl_Position.y = _e100.y;
    let _e105 = corner;
    let _e112 = corner;
    pv_pointCoord = vec2<f32>(((_e105.x * 0.5f) + 0.5f), (0.5f - (_e112.y * 0.5f)));
    let _e119 = gl_Position;
    let _e121 = gl_Position;
    gl_Position.z = ((_e119.z + _e121.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) centerSize: vec4<f32>, @location(1) grain: f32, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    centerSize_1 = centerSize;
    grain_1 = grain;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e64 = surface;
    let _e66 = smoothN;
    let _e68 = eye;
    let _e70 = seed;
    let _e72 = sunlight;
    let _e74 = power;
    let _e76 = pv_pointCoord;
    let _e78 = gl_Position;
    return VertexOutput(_e64, _e66, _e68, _e70, _e72, _e74, _e76, _e78);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_pixels: f32,
    pv_pole: vec3<f32>,
    pv_sun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
    pv_lit: f32,
    pv_viewMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sun: vec3<f32>;
var<private> lit: f32;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> surface_1: vec3<f32>;
var<private> smoothN_1: vec3<f32>;
var<private> eye_1: vec3<f32>;
var<private> seed_1: f32;
var<private> sunlight_1: f32;
var<private> power_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn crystal(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a: vec2<f32>;
    var d: vec2<f32>;

    p_1 = p;
    let _e36 = p_1;
    a = floor(_e36);
    let _e39 = p_1;
    d = fract(_e39);
    let _e42 = a;
    let _e43 = d;
    let _e44 = d;
    let _e48 = d;
    let _e61 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e42 + ((_e43 * _e44) * (vec2(3f) - (2f * _e48)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e61.x;
}

fn pv_main() {
    var n: vec3<f32>;
    var albedo: f32 = 0.95f;
    var p_2: vec2<f32>;
    var d_1: f32;
    var local: vec3<f32>;
    var lambert: f32;
    var rim: f32;
    var glint: f32;
    var tint: vec3<f32>;
    var irradiance: f32;
    var light: vec3<f32>;
    var c: vec3<f32>;

    let _e37 = pv_pointCoord_1;
    p_2 = ((_e37 * 2f) - vec2(1f));
    let _e44 = p_2;
    let _e45 = p_2;
    d_1 = dot(_e44, _e45);
    let _e48 = d_1;
    let _e51 = seed_1;
    let _e54 = p_2;
    let _e59 = p_2;
    if (_e48 > (0.84f + (0.13f * sin((((_e51 * 511f) + (_e54.y * 4f)) + (_e59.x * 3.4f)))))) {
        discard;
    }
    let _e68 = p_2;
    let _e70 = p_2;
    let _e75 = d_1;
    local = vec3<f32>(_e68.x, -(_e70.y), sqrt(max(0f, (1f - _e75))));
    let _e81 = local;
    let _e82 = viewMatrix;
    n = normalize((_e81 * mat3x3<f32>(_e82[0].xyz, _e82[1].xyz, _e82[2].xyz)));
    let _e95 = n;
    let _e96 = sun;
    lambert = max(0f, dot(_e95, _e96));
    let _e101 = n;
    let _e102 = eye_1;
    rim = pow((1f - clamp(dot(_e101, _e102), 0f, 1f)), 3f);
    let _e112 = sun;
    let _e114 = n;
    let _e116 = eye_1;
    glint = pow(max(0f, dot(reflect(-(_e112), _e114), _e116)), 31f);
    let _e130 = seed_1;
    tint = mix(vec3<f32>(0.69f, 0.8f, 0.97f), vec3<f32>(1.09f, 0.979f, 0.81f), vec3(fract((_e130 * 681f))));
    let _e139 = sunlight_1;
    irradiance = (0.24f + (0.76f * _e139));
    let _e149 = lit;
    let _e153 = lit;
    let _e154 = irradiance;
    let _e158 = lambert;
    light = ((vec3<f32>(0.11f, 0.144f, 0.186f) * (0.43f + (0.57f * _e149))) + (((_e153 * _e154) * (0.139f + (1.15f * _e158))) * vec3<f32>(1f, 0.98f, 0.93f)));
    let _e169 = tint;
    let _e170 = albedo;
    let _e174 = seed_1;
    let _e181 = light;
    c = (((_e169 * _e170) * (0.75f + (0.28f * fract((_e174 * 59f))))) * _e181);
    let _e184 = c;
    let _e185 = lit;
    let _e187 = rim;
    let _e190 = glint;
    c = (_e184 + ((_e185 * ((0.07f * _e187) + (0.58f * _e190))) * vec3<f32>(0.77f, 0.91f, 1f)));
    let _e200 = c;
    c = (_e200 + vec3<f32>(0.013f, 0.014f, 0.017f));
    let _e206 = c;
    let _e207 = power_1;
    let _e208 = (_e206 * _e207);
    pv_fragColor = vec4<f32>(_e208.x, _e208.y, _e208.z, 1f);
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    sun = _e34.pv_sun;
    let _e36 = pv_uniforms;
    lit = _e36.pv_lit;
    let _e38 = pv_uniforms;
    viewMatrix = _e38.pv_viewMatrix;
    pv_main();
    return;
}

@fragment
fn main(@location(0) surface: vec3<f32>, @location(1) smoothN: vec3<f32>, @location(2) eye: vec3<f32>, @location(3) seed: f32, @location(4) sunlight: f32, @location(5) power: f32, @location(6) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    surface_1 = surface;
    smoothN_1 = smoothN;
    eye_1 = eye;
    seed_1 = seed;
    sunlight_1 = sunlight;
    power_1 = power;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e62 = pv_fragColor;
    return FragmentOutput(_e62);
}
`,attributes:[{name:`centerSize`,type:`vec4`,size:4,location:0,columns:1},{name:`grain`,type:`float`,size:1,location:1,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`pixels`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`pole`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`sun`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`},{name:`lit`,type:`float`,count:1,array:!1,offset:200,stride:4,columns:1,rows:1,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:208,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:272,textures:[],points:!0};export{e as default};