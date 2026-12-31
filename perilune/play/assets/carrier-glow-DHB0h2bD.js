var e={label:`carrier-glow`,vertex:`struct PeriluneUniforms {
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
    var local: f32;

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
    let _e53 = uv_1;
    coord = vec2<f32>(_e50.x, ((2f * _e53.y) - 1f));
    let _e59 = p;
    let _e61 = p;
    let _e63 = coord;
    let _e64 = size;
    let _e68 = (_e61.xy + ((_e63 * _e64) * 0.5f));
    p.x = _e68.x;
    p.y = _e68.y;
    let _e73 = emitter_1;
    if (_e73.w < 0f) {
        let _e79 = power;
        let _e85 = eye;
        let _e86 = axis;
        local = ((0.2f + (1.19f * _e79)) * smoothstep(-0.24f, 0.39f, dot(_e85, _e86)));
    } else {
        local = 0.84f;
    }
    let _e92 = local;
    opacity = _e92;
    let _e94 = projectionMatrix;
    let _e95 = p;
    gl_Position = (_e94 * vec4<f32>(_e95.x, _e95.y, _e95.z, 1f));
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
    var d2_: f32;
    var glow: f32;
    var streak: f32;

    let _e14 = coord_1;
    let _e15 = coord_1;
    d2_ = dot(_e14, _e15);
    let _e19 = d2_;
    let _e26 = d2_;
    glow = ((0.46f * exp((-(_e19) * 5.45f))) + (0.74f * exp((-(_e26) * 31f))));
    let _e35 = coord_1;
    let _e41 = coord_1;
    streak = (0.19f * exp(((-(abs(_e35.y)) * 27f) - (abs(_e41.x) * 3.1f))));
    let _e50 = tint_1;
    let _e51 = opacity_1;
    let _e52 = glow;
    let _e53 = streak;
    pv_fragColor = vec4<f32>(_e50.x, _e50.y, _e50.z, (_e51 * (_e52 + _e53)));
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