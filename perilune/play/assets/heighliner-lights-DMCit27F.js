var e={label:`heighliner-lights`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_signalPhase: vec3<f32>,
}

struct VertexOutput {
    @location(0) localUV: vec2<f32>,
    @location(1) axial: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> localUV: vec2<f32>;
var<private> axial: f32;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e13 = uv_1;
    localUV = _e13;
    let _e14 = position_1;
    axial = _e14.z;
    let _e17 = projectionMatrix;
    let _e18 = modelViewMatrix;
    let _e20 = position_1;
    gl_Position = ((_e17 * _e18) * vec4<f32>(_e20.x, _e20.y, _e20.z, 1f));
    return;
}

fn main_1() {
    let _e14 = pv_uniforms;
    modelViewMatrix = _e14.pv_modelViewMatrix;
    let _e16 = pv_uniforms;
    projectionMatrix = _e16.pv_projectionMatrix;
    pv_main();
    let _e19 = gl_Position;
    let _e21 = gl_Position;
    gl_Position.z = ((_e19.z + _e21.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e24 = localUV;
    let _e26 = axial;
    let _e28 = gl_Position;
    return VertexOutput(_e24, _e26, _e28);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_signalPhase: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> signalPhase: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> localUV_1: vec2<f32>;
var<private> axial_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var lane: f32;
    var crest: f32;
    var pulse: f32;
    var level: f32;
    var p: vec2<f32>;
    var r2_: f32;
    var diffusion: f32;
    var inset: f32;
    var dx: f32;
    var core: f32;
    var light: vec3<f32>;
    var col: vec3<f32>;

    let _e11 = signalPhase;
    lane = _e11.z;
    let _e17 = axial_1;
    let _e19 = signalPhase;
    let _e21 = lane;
    crest = (0.5f + (0.5f * cos(((0.0017f * _e17) + (_e19.x * _e21)))));
    let _e28 = crest;
    let _e29 = crest;
    let _e31 = crest;
    let _e33 = crest;
    pulse = (((_e28 * _e29) * _e31) * _e33);
    let _e38 = pulse;
    level = (0.46f + (0.64f * _e38));
    let _e42 = localUV_1;
    p = ((_e42 * 2f) - vec2(1f));
    let _e49 = p;
    let _e50 = p;
    r2_ = dot(_e49, _e50);
    let _e53 = r2_;
    let _e61 = r2_;
    diffusion = (exp((-(_e53) * 5f)) * (1f - smoothstep(0.72f, 1f, _e61)));
    let _e66 = p;
    let _e70 = p;
    inset = length(vec2<f32>((_e66.x * 1.78f), _e70.y));
    let _e75 = inset;
    let _e76 = fwidth(_e75);
    dx = clamp(_e76, 0.012f, 0.72f);
    let _e83 = dx;
    let _e86 = dx;
    let _e88 = inset;
    let _e93 = dx;
    core = ((1f - smoothstep((0.11f - _e83), (0.11f + _e86), _e88)) * min(1f, (0.165f / _e93)));
    let _e106 = signalPhase;
    light = mix(vec3<f32>(1f, 0.43f, 0.085f), vec3<f32>(0.39f, 0.75f, 1f), vec3(_e106.y));
    let _e111 = light;
    let _e113 = diffusion;
    let _e116 = core;
    let _e124 = core;
    col = ((_e111 * ((0.32f * _e113) + (1.6f * _e116))) + (vec3<f32>(1f, 0.85f, 0.56f) * _e124));
    let _e128 = level;
    let _e129 = col;
    let _e130 = (_e128 * _e129);
    pv_fragColor = vec4<f32>(_e130.x, _e130.y, _e130.z, 0f);
    return;
}

fn main_1() {
    let _e11 = pv_uniforms;
    signalPhase = _e11.pv_signalPhase;
    pv_main();
    return;
}

@fragment
fn main(@location(0) localUV: vec2<f32>, @location(1) axial: f32) -> FragmentOutput {
    localUV_1 = localUV;
    axial_1 = axial;
    main_1();
    let _e20 = pv_fragColor;
    return FragmentOutput(_e20);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`signalPhase`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};