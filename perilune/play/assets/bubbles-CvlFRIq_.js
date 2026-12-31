var e={label:`bubbles`,vertex:`struct PeriluneUniforms {
    pv_timer: f32,
    pv_extinction: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) bubble: f32,
    @location(1) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> timer: f32;
var<private> extinction: f32;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> bubble: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> life_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var p: vec3<f32>;
    var t: f32;
    var eye: vec4<f32>;
    var d: f32;

    let _e21 = position_1;
    p = _e21;
    let _e23 = life_1;
    let _e25 = timer;
    let _e28 = life_1;
    let _e34 = p;
    t = fract((_e23.x + ((_e25 * (0.21f + (0.24f * _e28.y))) / max(1f, -(_e34.y)))));
    let _e43 = p;
    let _e46 = t;
    p.y = (_e43.y * (1f - _e46));
    let _e50 = p;
    let _e53 = t;
    let _e56 = life_1;
    let _e63 = t;
    p.x = (_e50.x + ((0.85f * sin(((_e53 * 16f) + (_e56.z * 3f)))) + (_e63 * 0.68f)));
    let _e69 = p;
    let _e72 = t;
    let _e75 = life_1;
    p.z = (_e69.z + (0.51f * cos(((_e72 * 22f) + (_e75.y * 3f)))));
    let _e83 = viewMatrix;
    let _e84 = p;
    eye = (_e83 * vec4<f32>(_e84.x, _e84.y, _e84.z, 1f));
    let _e93 = eye;
    d = max(0.1f, -(_e93.z));
    let _e100 = life_1;
    let _e104 = extinction;
    let _e106 = d;
    bubble = ((0.49f + (0.43f * _e100.z)) * exp((-(_e104) * _e106)));
    let _e111 = projectionMatrix;
    let _e112 = eye;
    gl_Position = (_e111 * _e112);
    let _e116 = life_1;
    let _e120 = d;
    pv_pointSize = clamp(((14f + (64f * _e116.z)) / _e120), 0.1f, 9f);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e22 = pv_uniforms;
    timer = _e22.pv_timer;
    let _e24 = pv_uniforms;
    extinction = _e24.pv_extinction;
    let _e26 = pv_uniforms;
    projectionMatrix = _e26.pv_projectionMatrix;
    let _e28 = pv_uniforms;
    viewMatrix = _e28.pv_viewMatrix;
    let _e30 = pv_uniforms;
    gpuViewportSize = _e30.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e60 = gl_VertexIndex_1;
    let _e62 = corners[_e60];
    corner = _e62;
    let _e64 = gl_Position;
    let _e66 = gl_Position;
    let _e68 = corner;
    let _e69 = pv_pointSize;
    let _e71 = gl_Position;
    let _e74 = gpuViewportSize;
    let _e76 = (_e66.xy + (((_e68 * _e69) * _e71.w) / _e74));
    gl_Position.x = _e76.x;
    gl_Position.y = _e76.y;
    let _e81 = corner;
    let _e88 = corner;
    pv_pointCoord = vec2<f32>(((_e81.x * 0.5f) + 0.5f), (0.5f - (_e88.y * 0.5f)));
    let _e95 = gl_Position;
    let _e97 = gl_Position;
    gl_Position.z = ((_e95.z + _e97.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) life: vec3<f32>, @location(1) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    life_1 = life;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e38 = bubble;
    let _e40 = pv_pointCoord;
    let _e42 = gl_Position;
    return VertexOutput(_e38, _e40, _e42);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_timer: f32,
    pv_extinction: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> bubble_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: f32;
    var ring: f32;
    var edge: f32;

    let _e14 = pv_pointCoord_1;
    d = distance(_e14, vec2(0.5f));
    let _e21 = d;
    let _e26 = d;
    ring = (smoothstep(0.15f, 0.31f, _e21) * (1f - smoothstep(0.31f, 0.5f, _e26)));
    let _e34 = pv_pointCoord_1;
    edge = (1f - smoothstep(0.08f, 0.26f, distance(_e34, vec2(0.31f))));
    let _e44 = bubble_1;
    let _e45 = ring;
    let _e48 = edge;
    pv_fragColor = vec4<f32>(1f, 0.75f, 0.41f, (_e44 * ((_e45 * 0.65f) + _e48)));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) bubble: f32, @location(1) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    bubble_1 = bubble;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e22 = pv_fragColor;
    return FragmentOutput(_e22);
}
`,attributes:[{name:`life`,type:`vec3`,size:3,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`timer`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`extinction`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:144,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:160,textures:[],points:!0};export{e as default};