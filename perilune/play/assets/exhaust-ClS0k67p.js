var e={label:`exhaust`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_flame: f32,
    pv_time: f32,
    pv_plume: f32,
}

struct VertexOutput {
    @location(0) vUv: vec2<f32>,
    @location(1) edge: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vUv: vec2<f32>;
var<private> edge: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var vp: vec4<f32>;

    let _e21 = uv_1;
    vUv = _e21;
    let _e22 = modelViewMatrix;
    let _e23 = position_1;
    vp = (_e22 * vec4<f32>(_e23.x, _e23.y, _e23.z, 1f));
    let _e31 = normalMatrix;
    let _e32 = normal_1;
    let _e35 = vp;
    edge = abs(dot(normalize((_e31 * _e32)), normalize(_e35.xyz)));
    let _e41 = projectionMatrix;
    let _e42 = vp;
    gl_Position = (_e41 * _e42);
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    modelViewMatrix = _e22.pv_modelViewMatrix;
    let _e24 = pv_uniforms;
    projectionMatrix = _e24.pv_projectionMatrix;
    let _e26 = pv_uniforms;
    normalMatrix = _e26.pv_normalMatrix;
    pv_main();
    let _e29 = gl_Position;
    let _e31 = gl_Position;
    gl_Position.z = ((_e29.z + _e31.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    uv_1 = uv;
    main_1();
    let _e36 = vUv;
    let _e38 = edge;
    let _e40 = gl_Position;
    return VertexOutput(_e36, _e38, _e40);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_flame: f32,
    pv_time: f32,
    pv_plume: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> flame: f32;
var<private> time: f32;
var<private> plume: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vUv_1: vec2<f32>;
var<private> edge_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var z: f32;
    var wisps: f32;
    var cells: f32;
    var val: f32;
    var col: vec3<f32>;

    let _e20 = vUv_1;
    z = (1f - _e20.y);
    let _e24 = vUv_1;
    let _e28 = z;
    let _e32 = time;
    let _e39 = vUv_1;
    let _e43 = time;
    wisps = ((sin((((_e24.x * 62.83f) + (_e28 * 2f)) + (_e32 * 4f))) * 0.057f) + (sin(((_e39.x * 150.8f) - (_e43 * 14f))) * 0.076f));
    let _e52 = z;
    let _e55 = time;
    cells = ((sin(((_e52 * 22f) - (_e55 * 2f))) * 0.13f) + 0.88f);
    let _e65 = cells;
    let _e66 = wisps;
    let _e69 = z;
    let _e74 = edge_1;
    let _e78 = flame;
    val = ((((_e65 + _e66) * pow((1f - _e69), 2.1f)) * pow(_e74, 0.45f)) * _e78);
    let _e89 = z;
    col = mix(vec3<f32>(0.123f, 0.36f, 0.95f), vec3<f32>(0.85f, 0.96f, 1f), vec3((exp((-(_e89) * 12f)) * 0.96f)));
    let _e99 = col;
    let _e104 = plume;
    col = mix(_e99, vec3<f32>(1f, 0.51f, 0.19f), vec3((_e104 * 0.67f)));
    let _e109 = col;
    let _e110 = val;
    pv_fragColor = vec4<f32>(_e109.x, _e109.y, _e109.z, _e110);
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    flame = _e19.pv_flame;
    let _e21 = pv_uniforms;
    time = _e21.pv_time;
    let _e23 = pv_uniforms;
    plume = _e23.pv_plume;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vUv: vec2<f32>, @location(1) edge: f32) -> FragmentOutput {
    vUv_1 = vUv;
    edge_1 = edge;
    main_1();
    let _e30 = pv_fragColor;
    return FragmentOutput(_e30);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`flame`,type:`float`,count:1,array:!1,offset:176,stride:4,columns:1,rows:1,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:180,stride:4,columns:1,rows:1,kind:`float`},{name:`plume`,type:`float`,count:1,array:!1,offset:184,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:192,textures:[],points:!1};export{e as default};