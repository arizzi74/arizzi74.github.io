var e={label:`stone-shadow`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e11 = projectionMatrix;
    let _e12 = modelViewMatrix;
    let _e14 = position_1;
    gl_Position = ((_e11 * _e12) * vec4<f32>(_e14.x, _e14.y, _e14.z, 1f));
    return;
}

fn main_1() {
    let _e11 = pv_uniforms;
    modelViewMatrix = _e11.pv_modelViewMatrix;
    let _e13 = pv_uniforms;
    projectionMatrix = _e13.pv_projectionMatrix;
    pv_main();
    let _e16 = gl_Position;
    let _e18 = gl_Position;
    gl_Position.z = ((_e16.z + _e18.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e16 = gl_Position;
    return VertexOutput(_e16);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_main() {
    let _e10 = pv_fragCoord;
    let _e12 = vec3(_e10.z);
    pv_fragColor = vec4<f32>(_e12.x, _e12.y, _e12.z, 1f);
    return;
}

fn main_1() {
    let _e10 = pv_uniforms;
    gpuViewportSize = _e10.pv_gpuViewportSize;
    let _e13 = gl_FragCoord_1;
    let _e15 = gpuViewportSize;
    let _e17 = gl_FragCoord_1;
    let _e20 = gl_FragCoord_1;
    let _e21 = _e20.zw;
    pv_fragCoord = vec4<f32>(_e13.x, (_e15.y - _e17.y), _e21.x, _e21.y);
    pv_main();
    return;
}

@fragment
fn main(@builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e16 = pv_fragColor;
    return FragmentOutput(_e16);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:128,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};