var e={label:`raptor-jet`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) t: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> t: f32;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e15 = uv_1;
    t = _e15.y;
    let _e18 = projectionMatrix;
    let _e19 = modelViewMatrix;
    let _e21 = instanceMatrix;
    let _e23 = position_1;
    gl_Position = (((_e18 * _e19) * _e21) * vec4<f32>(_e23.x, _e23.y, _e23.z, 1f));
    return;
}

fn main_1() {
    let _e16 = pv_uniforms;
    modelViewMatrix = _e16.pv_modelViewMatrix;
    let _e18 = pv_uniforms;
    projectionMatrix = _e18.pv_projectionMatrix;
    let _e20 = pv_instanceMatrix_0_1;
    let _e21 = pv_instanceMatrix_1_1;
    let _e22 = pv_instanceMatrix_2_1;
    let _e23 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e20.x, _e20.y, _e20.z, _e20.w), vec4<f32>(_e21.x, _e21.y, _e21.z, _e21.w), vec4<f32>(_e22.x, _e22.y, _e22.z, _e22.w), vec4<f32>(_e23.x, _e23.y, _e23.z, _e23.w));
    pv_main();
    let _e46 = gl_Position;
    let _e48 = gl_Position;
    gl_Position.z = ((_e46.z + _e48.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>, @location(2) pv_instanceMatrix_0_: vec4<f32>, @location(3) pv_instanceMatrix_1_: vec4<f32>, @location(4) pv_instanceMatrix_2_: vec4<f32>, @location(5) pv_instanceMatrix_3_: vec4<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    main_1();
    let _e38 = t;
    let _e40 = gl_Position;
    return VertexOutput(_e38, _e40);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> t_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    let _e12 = t_1;
    pv_fragColor = vec4<f32>(0.55f, 0.77f, 1f, (0.45f * pow((1f - _e12), 3.2f)));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) t: f32) -> FragmentOutput {
    t_1 = t;
    main_1();
    let _e12 = pv_fragColor;
    return FragmentOutput(_e12);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:2,columns:4}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:128,textures:[],points:!1};export{e as default};