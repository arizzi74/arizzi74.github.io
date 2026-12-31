var e={label:`launch-glow`,vertex:`struct PeriluneUniforms {
    pv_banks: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) p: vec2<f32>,
    @location(1) power: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> banks: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> p: vec2<f32>;
var<private> power: f32;
var<private> position_1: vec3<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var local: f32;
    var local_1: f32;
    var centre: vec4<f32>;
    var radius: f32;

    let _e19 = gl_InstanceIndex_1;
    if (_e19 < 3u) {
        let _e23 = banks;
        local_1 = _e23.x;
    } else {
        let _e25 = gl_InstanceIndex_1;
        if (_e25 < 13u) {
            let _e29 = banks;
            local = _e29.y;
        } else {
            let _e31 = banks;
            local = _e31.z;
        }
        let _e34 = local;
        local_1 = _e34;
    }
    let _e36 = local_1;
    power = sqrt(_e36);
    let _e38 = modelViewMatrix;
    let _e39 = instanceMatrix;
    centre = ((_e38 * _e39) * vec4<f32>(0f, 0f, 0.068f, 1f));
    let _e48 = position_1;
    p = (_e48.xy * 2f);
    let _e53 = modelViewMatrix;
    let _e54 = instanceMatrix;
    radius = length((_e53 * _e54)[0].xyz);
    let _e60 = centre;
    let _e62 = centre;
    let _e64 = p;
    let _e65 = radius;
    let _e69 = (_e62.xy + ((_e64 * _e65) * 3.23f));
    centre.x = _e69.x;
    centre.y = _e69.y;
    let _e75 = projectionMatrix;
    let _e76 = centre;
    gl_Position = (_e75 * _e76);
    return;
}

fn main_1() {
    let _e20 = pv_uniforms;
    banks = _e20.pv_banks;
    let _e22 = pv_uniforms;
    modelViewMatrix = _e22.pv_modelViewMatrix;
    let _e24 = pv_uniforms;
    projectionMatrix = _e24.pv_projectionMatrix;
    let _e26 = pv_instanceMatrix_0_1;
    let _e27 = pv_instanceMatrix_1_1;
    let _e28 = pv_instanceMatrix_2_1;
    let _e29 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e26.x, _e26.y, _e26.z, _e26.w), vec4<f32>(_e27.x, _e27.y, _e27.z, _e27.w), vec4<f32>(_e28.x, _e28.y, _e28.z, _e28.w), vec4<f32>(_e29.x, _e29.y, _e29.z, _e29.w));
    pv_main();
    let _e52 = gl_Position;
    let _e54 = gl_Position;
    gl_Position.z = ((_e52.z + _e54.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) pv_instanceMatrix_0_: vec4<f32>, @location(2) pv_instanceMatrix_1_: vec4<f32>, @location(3) pv_instanceMatrix_2_: vec4<f32>, @location(4) pv_instanceMatrix_3_: vec4<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    position_1 = position;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e42 = p;
    let _e44 = power;
    let _e46 = gl_Position;
    return VertexOutput(_e42, _e44, _e46);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_banks: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> p_1: vec2<f32>;
var<private> power_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var r: f32;

    let _e10 = p_1;
    let _e11 = p_1;
    r = dot(_e10, _e11);
    let _e17 = power_1;
    let _e19 = r;
    let _e26 = r;
    pv_fragColor = vec4<f32>(0.92f, 0.74f, 1f, (_e17 * ((0.088f * exp((-(_e19) * 5f))) + (0.56f * exp((-(_e26) * 17f))))));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) p: vec2<f32>, @location(1) power: f32) -> FragmentOutput {
    p_1 = p;
    power_1 = power;
    main_1();
    let _e18 = pv_fragColor;
    return FragmentOutput(_e18);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:1,columns:4}],uniforms:[{name:`banks`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};