var e={label:`sparks`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_power: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) alpha: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> power: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> alpha: f32;
var<private> params_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var t: f32;
    var a: f32;
    var r: f32;
    var p: vec3<f32>;

    let _e16 = params_1;
    let _e18 = time;
    let _e20 = params_1;
    t = fract((_e16.z + (_e18 * (1.3f + (_e20.y * 0.68f)))));
    let _e29 = params_1;
    let _e32 = t;
    let _e35 = params_1;
    a = (_e29.x + (0.021f * sin(((_e32 * 7f) + (_e35.z * 413f)))));
    let _e45 = t;
    let _e46 = params_1;
    r = (9.8f + ((_e45 * _e46.y) * 6.9f));
    let _e53 = a;
    let _e55 = r;
    let _e57 = a;
    let _e59 = r;
    let _e62 = t;
    let _e66 = position_1;
    let _e69 = params_1;
    p = vec3<f32>((cos(_e53) * _e55), (sin(_e57) * _e59), ((9f - (_e62 * 49f)) - (_e66.z * (0.6f + (_e69.y * 5.5f)))));
    let _e79 = t;
    let _e82 = position_1;
    let _e88 = power;
    alpha = (((1f - _e79) * (1f - (_e82.z * 0.86f))) * _e88);
    let _e91 = projectionMatrix;
    let _e92 = modelViewMatrix;
    let _e94 = p;
    gl_Position = ((_e91 * _e92) * vec4<f32>(_e94.x, _e94.y, _e94.z, 1f));
    return;
}

fn main_1() {
    let _e17 = pv_uniforms;
    time = _e17.pv_time;
    let _e19 = pv_uniforms;
    power = _e19.pv_power;
    let _e21 = pv_uniforms;
    modelViewMatrix = _e21.pv_modelViewMatrix;
    let _e23 = pv_uniforms;
    projectionMatrix = _e23.pv_projectionMatrix;
    pv_main();
    let _e26 = gl_Position;
    let _e28 = gl_Position;
    gl_Position.z = ((_e26.z + _e28.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) params: vec3<f32>, @location(1) position: vec3<f32>) -> VertexOutput {
    params_1 = params;
    position_1 = position;
    main_1();
    let _e28 = alpha;
    let _e30 = gl_Position;
    return VertexOutput(_e28, _e30);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_power: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> alpha_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    let _e14 = alpha_1;
    pv_fragColor = vec4<f32>(1f, 0.43f, 0.123f, _e14);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) alpha: f32) -> FragmentOutput {
    alpha_1 = alpha;
    main_1();
    let _e16 = pv_fragColor;
    return FragmentOutput(_e16);
}
`,attributes:[{name:`params`,type:`vec3`,size:3,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`power`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};