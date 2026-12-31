var e={label:`galaxy-stars`,vertex:`struct PeriluneUniforms {
    pv_gain: f32,
    pv_pixelRatio: f32,
    pv_dist: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) spectrum: vec3<f32>,
    @location(1) size: f32,
    @location(2) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> gain: f32;
var<private> pixelRatio: f32;
var<private> dist: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> spectrum: vec3<f32>;
var<private> size: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> tint_1: vec3<f32>;
var<private> source_1: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var local: vec4<f32>;
    var scale: f32;
    var factor: f32;

    let _e26 = modelViewMatrix;
    let _e27 = position_1;
    local = (_e26 * vec4<f32>(_e27.x, _e27.y, _e27.z, 1f));
    let _e36 = projectionMatrix;
    let _e37 = local;
    gl_Position = (_e36 * _e37);
    let _e39 = dist;
    let _e40 = local;
    scale = clamp(pow((_e39 / max(-(_e40.z), 0.05f)), 0.86f), 0.27f, 5f);
    let _e53 = local;
    let _e57 = dist;
    factor = min(1f, (-(_e53.z) / (0.18f * _e57)));
    let _e62 = pixelRatio;
    let _e63 = source_1;
    let _e66 = scale;
    size = clamp(((_e62 * _e63.x) * _e66), 1f, 27f);
    let _e71 = size;
    pv_pointSize = _e71;
    let _e72 = tint_1;
    let _e73 = source_1;
    let _e75 = gain;
    let _e77 = factor;
    spectrum = (_e72 * ((_e73.y * _e75) * _e77));
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e27 = pv_uniforms;
    gain = _e27.pv_gain;
    let _e29 = pv_uniforms;
    pixelRatio = _e29.pv_pixelRatio;
    let _e31 = pv_uniforms;
    dist = _e31.pv_dist;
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
fn main(@location(0) tint: vec3<f32>, @location(1) source: vec2<f32>, @location(2) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    tint_1 = tint;
    source_1 = source;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e48 = spectrum;
    let _e50 = size;
    let _e52 = pv_pointCoord;
    let _e54 = gl_Position;
    return VertexOutput(_e48, _e50, _e52, _e54);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_gain: f32,
    pv_pixelRatio: f32,
    pv_dist: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> spectrum_1: vec3<f32>;
var<private> size_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;
    var r: f32;
    var halo: f32;

    let _e17 = pv_pointCoord_1;
    p = ((_e17 * 2f) - vec2(1f));
    let _e24 = p;
    let _e25 = p;
    r = dot(_e24, _e25);
    let _e28 = r;
    if (_e28 > 1f) {
        discard;
    }
    let _e34 = r;
    let _e41 = r;
    let _e49 = r;
    halo = (((0.29f * exp((-3.9f * _e34))) + (0.62f * exp((-15f * _e41)))) + (0.84f * exp((-53f * _e49))));
    let _e55 = size_1;
    if (_e55 < 2f) {
        let _e59 = r;
        halo = max((1f - _e59), 0.23f);
    }
    let _e63 = size_1;
    if (_e63 > 7f) {
        let _e66 = halo;
        let _e70 = p;
        let _e72 = p;
        let _e80 = r;
        halo = (_e66 + ((0.08f * exp((-26f * abs((_e70.x * _e72.y))))) * (1f - _e80)));
    }
    let _e84 = spectrum_1;
    let _e85 = halo;
    let _e86 = (_e84 * _e85);
    pv_fragColor = vec4<f32>(_e86.x, _e86.y, _e86.z, 1f);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) spectrum: vec3<f32>, @location(1) size: f32, @location(2) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    spectrum_1 = spectrum;
    size_1 = size;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e28 = pv_fragColor;
    return FragmentOutput(_e28);
}
`,attributes:[{name:`tint`,type:`vec3`,size:3,location:0,columns:1},{name:`source`,type:`vec2`,size:2,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`gain`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`pixelRatio`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`dist`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:144,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:160,textures:[],points:!0};export{e as default};