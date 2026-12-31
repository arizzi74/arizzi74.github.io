var e={label:`jets`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
}

struct VertexOutput {
    @location(0) h: f32,
    @location(1) edge: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> h: f32;
var<private> edge: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var cam: vec4<f32>;
    var axis: vec3<f32>;
    var face: vec3<f32>;

    let _e20 = uv_1;
    h = _e20.y;
    let _e22 = modelViewMatrix;
    let _e23 = instanceMatrix;
    let _e25 = position_1;
    cam = ((_e22 * _e23) * vec4<f32>(_e25.x, _e25.y, _e25.z, 1f));
    let _e33 = normalMatrix;
    let _e34 = instanceMatrix;
    axis = normalize(((_e33 * mat3x3<f32>(_e34[0].xyz, _e34[1].xyz, _e34[2].xyz)) * vec3<f32>(0f, 1f, 0f)));
    let _e52 = normalMatrix;
    let _e53 = instanceMatrix;
    let _e64 = normal_1;
    let _e67 = normal_1;
    face = normalize(((_e52 * mat3x3<f32>(_e53[0].xyz, _e53[1].xyz, _e53[2].xyz)) * vec3<f32>(_e64.x, 0f, _e67.z)));
    let _e75 = cam;
    let _e78 = face;
    let _e80 = axis;
    edge = (0.24f + (0.76f * abs(dot(normalize(_e75.xyz), normalize((_e78 - (0.41f * _e80)))))));
    let _e89 = projectionMatrix;
    let _e90 = cam;
    gl_Position = (_e89 * _e90);
    return;
}

fn main_1() {
    let _e21 = pv_uniforms;
    modelViewMatrix = _e21.pv_modelViewMatrix;
    let _e23 = pv_uniforms;
    projectionMatrix = _e23.pv_projectionMatrix;
    let _e25 = pv_uniforms;
    normalMatrix = _e25.pv_normalMatrix;
    let _e27 = pv_instanceMatrix_0_1;
    let _e28 = pv_instanceMatrix_1_1;
    let _e29 = pv_instanceMatrix_2_1;
    let _e30 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e27.x, _e27.y, _e27.z, _e27.w), vec4<f32>(_e28.x, _e28.y, _e28.z, _e28.w), vec4<f32>(_e29.x, _e29.y, _e29.z, _e29.w), vec4<f32>(_e30.x, _e30.y, _e30.z, _e30.w));
    pv_main();
    let _e53 = gl_Position;
    let _e55 = gl_Position;
    gl_Position.z = ((_e53.z + _e55.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>, @location(3) pv_instanceMatrix_0_: vec4<f32>, @location(4) pv_instanceMatrix_1_: vec4<f32>, @location(5) pv_instanceMatrix_2_: vec4<f32>, @location(6) pv_instanceMatrix_3_: vec4<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    uv_1 = uv;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    main_1();
    let _e48 = h;
    let _e50 = edge;
    let _e52 = gl_Position;
    return VertexOutput(_e48, _e50, _e52);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> h_1: f32;
var<private> edge_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var core: f32;
    var val: f32;

    let _e10 = h_1;
    core = exp((-(_e10) * 12f));
    let _e17 = core;
    let _e21 = h_1;
    let _e27 = edge_1;
    val = (((0.81f * _e17) + (0.42f * pow((1f - _e21), 2.4f))) * sqrt(_e27));
    let _e39 = core;
    let _e41 = mix(vec3<f32>(0.33f, 0.63f, 1f), vec3<f32>(0.99f, 0.961f, 0.825f), vec3(_e39));
    let _e42 = val;
    pv_fragColor = vec4<f32>(_e41.x, _e41.y, _e41.z, _e42);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) h: f32, @location(1) edge: f32) -> FragmentOutput {
    h_1 = h;
    edge_1 = edge;
    main_1();
    let _e18 = pv_fragColor;
    return FragmentOutput(_e18);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:3,columns:4}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`}],uniformByteLength:176,textures:[],points:!1};export{e as default};