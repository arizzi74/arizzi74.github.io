var e={label:`raptor-glow`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_fire: f32,
}

struct VertexOutput {
    @location(0) p: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> p: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var center: vec4<f32>;

    let _e16 = position_1;
    p = _e16.xy;
    let _e18 = modelViewMatrix;
    let _e19 = instanceMatrix;
    center = ((_e18 * _e19) * vec4<f32>(0f, 0f, 0f, 1f));
    let _e28 = center;
    let _e30 = center;
    let _e32 = p;
    let _e35 = modelViewMatrix[0];
    let _e41 = instanceMatrix[0];
    let _e44 = (_e30.xy + ((_e32 * length(_e35.xyz)) * _e41.x));
    center.x = _e44.x;
    center.y = _e44.y;
    let _e50 = projectionMatrix;
    let _e51 = center;
    gl_Position = (_e50 * _e51);
    return;
}

fn main_1() {
    let _e17 = pv_uniforms;
    modelViewMatrix = _e17.pv_modelViewMatrix;
    let _e19 = pv_uniforms;
    projectionMatrix = _e19.pv_projectionMatrix;
    let _e21 = pv_instanceMatrix_0_1;
    let _e22 = pv_instanceMatrix_1_1;
    let _e23 = pv_instanceMatrix_2_1;
    let _e24 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e21.x, _e21.y, _e21.z, _e21.w), vec4<f32>(_e22.x, _e22.y, _e22.z, _e22.w), vec4<f32>(_e23.x, _e23.y, _e23.z, _e23.w), vec4<f32>(_e24.x, _e24.y, _e24.z, _e24.w));
    pv_main();
    let _e47 = gl_Position;
    let _e49 = gl_Position;
    gl_Position.z = ((_e47.z + _e49.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) pv_instanceMatrix_0_: vec4<f32>, @location(2) pv_instanceMatrix_1_: vec4<f32>, @location(3) pv_instanceMatrix_2_: vec4<f32>, @location(4) pv_instanceMatrix_3_: vec4<f32>) -> VertexOutput {
    position_1 = position;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    main_1();
    let _e36 = p;
    let _e38 = gl_Position;
    return VertexOutput(_e36, _e38);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_fire: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> fire: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> p_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var r: f32;

    let _e10 = p_1;
    let _e11 = p_1;
    r = dot(_e10, _e11);
    let _e17 = fire;
    let _e19 = r;
    let _e26 = r;
    pv_fragColor = vec4<f32>(0.49f, 0.71f, 1f, (_e17 * ((0.43f * exp((-(_e19) * 22f))) + (0.73f * exp((-(_e26) * 98f))))));
    return;
}

fn main_1() {
    let _e10 = pv_uniforms;
    fire = _e10.pv_fire;
    pv_main();
    return;
}

@fragment
fn main(@location(0) p: vec2<f32>) -> FragmentOutput {
    p_1 = p;
    main_1();
    let _e16 = pv_fragColor;
    return FragmentOutput(_e16);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:1,columns:4}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`fire`,type:`float`,count:1,array:!1,offset:128,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};