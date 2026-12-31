var e={label:`snow`,vertex:`struct PeriluneUniforms {
    pv_localSun: vec3<f32>,
    pv_phase: f32,
    pv_fine: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
    pv_lightColor: vec3<f32>,
}

struct VertexOutput {
    @location(0) alpha: f32,
    @location(1) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> localSun: vec3<f32>;
var<private> phase: f32;
var<private> fine: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> alpha: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> crystal_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var p: vec4<f32>;
    var V: vec3<f32>;
    var range: f32;
    var a: f32;
    var axis: vec3<f32>;
    var halfVector: vec3<f32>;
    var gloss: f32;
    var glint: f32;
    var fade: f32;
    var size: f32;

    let _e26 = modelViewMatrix;
    let _e27 = position_1;
    p = (_e26 * vec4<f32>(_e27.x, _e27.y, _e27.z, 1f));
    let _e35 = p;
    let _e39 = modelViewMatrix;
    V = (normalize(-(_e35.xyz)) * mat3x3<f32>(_e39[0].xyz, _e39[1].xyz, _e39[2].xyz));
    let _e51 = p;
    range = length(_e51.xyz);
    let _e55 = phase;
    let _e56 = crystal_1;
    a = (_e55 + _e56.x);
    let _e60 = a;
    let _e64 = crystal_1;
    let _e68 = a;
    axis = normalize(vec3<f32>(cos(_e60), (0.24f + (0.66f * _e64.y)), sin(_e68)));
    let _e73 = localSun;
    let _e74 = V;
    halfVector = (_e73 + _e74);
    let _e77 = axis;
    let _e78 = halfVector;
    let _e82 = halfVector;
    gloss = (abs(dot(_e77, _e78)) / max(0.001f, length(_e82)));
    let _e88 = gloss;
    glint = pow(min(1f, _e88), 15f);
    let _e95 = range;
    let _e100 = range;
    fade = (smoothstep(4f, 12f, _e95) * (1f - smoothstep(36f, 68f, _e100)));
    let _e106 = range;
    size = clamp((35f / max(_e106, 1f)), 1.3f, 3.8f);
    let _e114 = size;
    let _e117 = crystal_1;
    size = (_e114 * (0.82f + (0.45f * _e117.y)));
    let _e122 = fade;
    let _e123 = crystal_1;
    let _e126 = fine;
    let _e130 = glint;
    alpha = (((_e122 * _e123.z) * _e126) * (0.23f + (0.59f * _e130)));
    let _e134 = size;
    pv_pointSize = _e134;
    let _e136 = projectionMatrix;
    let _e137 = p;
    gl_Position = (_e136 * _e137);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e27 = pv_uniforms;
    localSun = _e27.pv_localSun;
    let _e29 = pv_uniforms;
    phase = _e29.pv_phase;
    let _e31 = pv_uniforms;
    fine = _e31.pv_fine;
    let _e33 = pv_uniforms;
    modelViewMatrix = _e33.pv_modelViewMatrix;
    let _e35 = pv_uniforms;
    projectionMatrix = _e35.pv_projectionMatrix;
    let _e37 = pv_uniforms;
    gpuViewportSize = _e37.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e67 = gl_VertexIndex_1;
    let _e69 = corners[_e67];
    corner = _e69;
    let _e71 = gl_Position;
    let _e73 = gl_Position;
    let _e75 = corner;
    let _e76 = pv_pointSize;
    let _e78 = gl_Position;
    let _e81 = gpuViewportSize;
    let _e83 = (_e73.xy + (((_e75 * _e76) * _e78.w) / _e81));
    gl_Position.x = _e83.x;
    gl_Position.y = _e83.y;
    let _e88 = corner;
    let _e95 = corner;
    pv_pointCoord = vec2<f32>(((_e88.x * 0.5f) + 0.5f), (0.5f - (_e95.y * 0.5f)));
    let _e102 = gl_Position;
    let _e104 = gl_Position;
    gl_Position.z = ((_e102.z + _e104.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) crystal: vec3<f32>, @location(1) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    crystal_1 = crystal;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e44 = alpha;
    let _e46 = pv_pointCoord;
    let _e48 = gl_Position;
    return VertexOutput(_e44, _e46, _e48);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_localSun: vec3<f32>,
    pv_phase: f32,
    pv_fine: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
    pv_lightColor: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> lightColor: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> alpha_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec2<f32>;

    let _e19 = pv_pointCoord_1;
    d = ((_e19 * 2f) - vec2(1f));
    let _e26 = lightColor;
    let _e28 = (_e26 * 1.58f);
    let _e29 = alpha_1;
    let _e33 = d;
    let _e34 = d;
    pv_fragColor = vec4<f32>(_e28.x, _e28.y, _e28.z, (_e29 * (1f - smoothstep(0.05f, 1f, dot(_e33, _e34)))));
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    lightColor = _e19.pv_lightColor;
    pv_main();
    return;
}

@fragment
fn main(@location(0) alpha: f32, @location(1) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    alpha_1 = alpha;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e28 = pv_fragColor;
    return FragmentOutput(_e28);
}
`,attributes:[{name:`crystal`,type:`vec3`,size:3,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`localSun`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`fine`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:32,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:160,stride:8,columns:1,rows:2,kind:`float`},{name:`lightColor`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:192,textures:[],points:!0};export{e as default};