var e={label:`event-belt-map`,vertex:`struct PeriluneUniforms {
    pv_year: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) light: vec4<f32>,
    @location(1) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> year: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> light: vec4<f32>;
var<private> pv_pointCoord: vec2<f32>;
var<private> tangentOrbit_1: vec3<f32>;
var<private> motion_1: f32;
var<private> tint_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var a: f32;
    var p: vec3<f32>;
    var eye: vec4<f32>;

    let _e20 = motion_1;
    let _e21 = year;
    a = (_e20 * _e21);
    let _e24 = position_1;
    let _e25 = a;
    let _e28 = tangentOrbit_1;
    let _e29 = a;
    p = ((_e24 * cos(_e25)) + (_e28 * sin(_e29)));
    let _e34 = modelViewMatrix;
    let _e35 = p;
    eye = (_e34 * vec4<f32>(_e35.x, _e35.y, _e35.z, 1f));
    let _e44 = projectionMatrix;
    let _e45 = eye;
    gl_Position = (_e44 * _e45);
    let _e49 = tint_1;
    let _e55 = eye;
    pv_pointSize = clamp((((1.95f + (1.6f * _e49.w)) * 8.55f) / -(_e55.z)), 1f, 15f);
    let _e62 = tint_1;
    light = _e62;
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e21 = pv_uniforms;
    year = _e21.pv_year;
    let _e23 = pv_uniforms;
    modelViewMatrix = _e23.pv_modelViewMatrix;
    let _e25 = pv_uniforms;
    projectionMatrix = _e25.pv_projectionMatrix;
    let _e27 = pv_uniforms;
    gpuViewportSize = _e27.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e57 = gl_VertexIndex_1;
    let _e59 = corners[_e57];
    corner = _e59;
    let _e61 = gl_Position;
    let _e63 = gl_Position;
    let _e65 = corner;
    let _e66 = pv_pointSize;
    let _e68 = gl_Position;
    let _e71 = gpuViewportSize;
    let _e73 = (_e63.xy + (((_e65 * _e66) * _e68.w) / _e71));
    gl_Position.x = _e73.x;
    gl_Position.y = _e73.y;
    let _e78 = corner;
    let _e85 = corner;
    pv_pointCoord = vec2<f32>(((_e78.x * 0.5f) + 0.5f), (0.5f - (_e85.y * 0.5f)));
    let _e92 = gl_Position;
    let _e94 = gl_Position;
    gl_Position.z = ((_e92.z + _e94.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) tangentOrbit: vec3<f32>, @location(1) motion: f32, @location(2) tint: vec4<f32>, @location(3) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    tangentOrbit_1 = tangentOrbit;
    motion_1 = motion;
    tint_1 = tint;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e42 = light;
    let _e44 = pv_pointCoord;
    let _e46 = gl_Position;
    return VertexOutput(_e42, _e44, _e46);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_year: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> light_1: vec4<f32>;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec2<f32>;

    let _e12 = pv_pointCoord_1;
    d = ((_e12 * 2f) - vec2(1f));
    let _e19 = light_1;
    let _e20 = _e19.xyz;
    let _e21 = light_1;
    let _e23 = d;
    let _e24 = d;
    pv_fragColor = vec4<f32>(_e20.x, _e20.y, _e20.z, (_e21.w * exp((-(dot(_e23, _e24)) * 3.48f))));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) light: vec4<f32>, @location(1) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    light_1 = light;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e20 = pv_fragColor;
    return FragmentOutput(_e20);
}
`,attributes:[{name:`tangentOrbit`,type:`vec3`,size:3,location:0,columns:1},{name:`motion`,type:`float`,size:1,location:1,columns:1},{name:`tint`,type:`vec4`,size:4,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`year`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:144,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:160,textures:[],points:!0};export{e as default};