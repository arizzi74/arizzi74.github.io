var e={label:`carrier-drive`,vertex:`struct PeriluneUniforms {
    pv_power: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_time: f32,
}

struct VertexOutput {
    @location(0) coord: vec2<f32>,
    @location(1) tint: vec3<f32>,
    @location(2) opacity: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> power: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> coord: vec2<f32>;
var<private> tint: vec3<f32>;
var<private> opacity: f32;
var<private> emitter_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec3<f32>;
    var axis: vec3<f32>;
    var size: f32;
    var eye: vec3<f32>;
    var along: f32;
    var across: vec3<f32>;
    var width: f32;
    var spread: f32;

    let _e18 = modelViewMatrix;
    let _e19 = position_1;
    p = (_e18 * vec4<f32>(_e19.x, _e19.y, _e19.z, 1f)).xyz;
    let _e30 = modelViewMatrix[2];
    axis = normalize(_e30.xyz);
    let _e34 = emitter_1;
    let _e39 = modelViewMatrix[0];
    size = (abs(_e34.w) * length(_e39.xyz));
    let _e44 = p;
    eye = normalize(-(_e44));
    let _e48 = emitter_1;
    tint = _e48.xyz;
    let _e50 = uv_1;
    along = _e50.y;
    let _e53 = axis;
    let _e54 = eye;
    across = cross(_e53, _e54);
    let _e57 = across;
    width = length(_e57);
    let _e60 = across;
    let _e61 = width;
    across = (_e60 / vec3(max(_e61, 0.0001f)));
    let _e68 = along;
    spread = (1.1f + (1.25f * _e68));
    let _e72 = p;
    let _e73 = size;
    let _e74 = axis;
    let _e75 = along;
    let _e79 = power;
    let _e83 = across;
    let _e84 = uv_1;
    let _e87 = spread;
    p = (_e72 + (_e73 * (((_e74 * _e75) * (2f + (10f * _e79))) + ((_e83 * _e84.x) * _e87))));
    let _e92 = uv_1;
    let _e94 = spread;
    let _e96 = along;
    coord = vec2<f32>((_e92.x * _e94), _e96);
    let _e98 = power;
    let _e101 = width;
    opacity = (_e98 * smoothstep(0.03f, 0.31f, _e101));
    let _e105 = projectionMatrix;
    let _e106 = p;
    gl_Position = (_e105 * vec4<f32>(_e106.x, _e106.y, _e106.z, 1f));
    return;
}

fn main_1() {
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
fn main(@location(0) emitter: vec4<f32>, @location(1) position: vec3<f32>, @location(2) uv: vec2<f32>) -> VertexOutput {
    emitter_1 = emitter;
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e34 = coord;
    let _e36 = tint;
    let _e38 = opacity;
    let _e40 = gl_Position;
    return VertexOutput(_e34, _e36, _e38, _e40);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_power: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_time: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> time: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> coord_1: vec2<f32>;
var<private> tint_1: vec3<f32>;
var<private> opacity_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var u: f32;
    var x: f32;
    var v: f32;
    var lobe: f32;
    var d: f32;
    var energy: f32;
    var veil: f32;
    var hot: f32;
    var jet: vec3<f32>;

    let _e14 = coord_1;
    u = _e14.y;
    let _e17 = coord_1;
    x = abs(_e17.x);
    let _e21 = u;
    let _e25 = time;
    v = (_e21 * (1f + (0.035f * sin((2.2f * _e25)))));
    let _e33 = v;
    let _e36 = time;
    lobe = sin(((23f * _e33) - (1.6f * _e36)));
    let _e41 = x;
    let _e44 = v;
    let _e48 = lobe;
    d = (_e41 / ((0.57f + (0.56f * _e44)) + (0.046f * _e48)));
    let _e54 = u;
    energy = pow(max((1f - _e54), 0f), 1.8f);
    let _e61 = d;
    let _e63 = d;
    let _e69 = lobe;
    veil = (exp(((-(_e61) * _e63) * 1.03f)) * (0.84f + (_e69 * 0.055f)));
    let _e75 = d;
    let _e77 = d;
    let _e83 = u;
    hot = (exp(((-(_e75) * _e77) * 3f)) * pow(max((1f - _e83), 0f), 3f));
    let _e95 = veil;
    let _e101 = hot;
    jet = ((vec3<f32>(0.16f, 0.45f, 1.46f) * _e95) + (vec3<f32>(1.13f, 1.09f, 0.92f) * _e101));
    let _e105 = jet;
    let _e106 = opacity_1;
    let _e107 = energy;
    let _e112 = d;
    pv_fragColor = vec4<f32>(_e105.x, _e105.y, _e105.z, ((_e106 * _e107) * (1f - smoothstep(0.72f, 1.09f, (_e112 * 0.5f)))));
    return;
}

fn main_1() {
    let _e14 = pv_uniforms;
    time = _e14.pv_time;
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>, @location(1) tint: vec3<f32>, @location(2) opacity: f32) -> FragmentOutput {
    coord_1 = coord;
    tint_1 = tint;
    opacity_1 = opacity;
    main_1();
    let _e26 = pv_fragColor;
    return FragmentOutput(_e26);
}
`,attributes:[{name:`emitter`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`power`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:160,textures:[],points:!1};export{e as default};