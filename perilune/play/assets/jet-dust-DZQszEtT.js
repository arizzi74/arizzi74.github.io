var e={label:`jet-dust`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_pixelScale: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) tint: vec3<f32>,
    @location(1) flux: f32,
    @location(2) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> pixelScale: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint: vec3<f32>;
var<private> flux: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> outflow_1: vec3<f32>;
var<private> phase_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var u: f32;
    var p: vec3<f32>;
    var f: f32;
    var eye: vec4<f32>;
    var dust: f32;
    var local: f32;

    let _e23 = phase_1;
    let _e25 = time;
    let _e26 = phase_1;
    u = fract((_e23.x + (_e25 * _e26.y)));
    let _e32 = position_1;
    let _e33 = outflow_1;
    let _e34 = u;
    let _e37 = u;
    p = (_e32 + (_e33 * (_e34 * (0.89f + (0.11f * _e37)))));
    let _e45 = p;
    let _e48 = u;
    let _e50 = u;
    p.x = (_e45.x + ((0.097f * _e48) * _e50));
    let _e53 = phase_1;
    f = _e53.z;
    let _e56 = modelViewMatrix;
    let _e57 = p;
    eye = (_e56 * vec4<f32>(_e57.x, _e57.y, _e57.z, 1f));
    let _e66 = projectionMatrix;
    let _e67 = eye;
    gl_Position = (_e66 * _e67);
    let _e69 = phase_1;
    let _e71 = pixelScale;
    let _e74 = eye;
    pv_pointSize = clamp(((_e69.z * _e71) / max(0.01f, -(_e74.z))), 1f, 178f);
    let _e90 = phase_1;
    tint = mix(vec3<f32>(0.71f, 0.84f, 1f), vec3<f32>(1f, 0.89f, 0.78f), vec3(_e90.w));
    let _e98 = u;
    dust = (0.016f + (0.017f * smoothstep(0.04f, 0.31f, _e98)));
    let _e104 = u;
    let _e108 = u;
    let _e111 = f;
    if (_e111 > 6f) {
        let _e114 = dust;
        local = _e114;
    } else {
        local = 0.146f;
    }
    let _e117 = local;
    flux = (((1f - _e104) * smoothstep(0f, 0.036f, _e108)) * _e117);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e24 = pv_uniforms;
    time = _e24.pv_time;
    let _e26 = pv_uniforms;
    pixelScale = _e26.pv_pixelScale;
    let _e28 = pv_uniforms;
    modelViewMatrix = _e28.pv_modelViewMatrix;
    let _e30 = pv_uniforms;
    projectionMatrix = _e30.pv_projectionMatrix;
    let _e32 = pv_uniforms;
    gpuViewportSize = _e32.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e62 = gl_VertexIndex_1;
    let _e64 = corners[_e62];
    corner = _e64;
    let _e66 = gl_Position;
    let _e68 = gl_Position;
    let _e70 = corner;
    let _e71 = pv_pointSize;
    let _e73 = gl_Position;
    let _e76 = gpuViewportSize;
    let _e78 = (_e68.xy + (((_e70 * _e71) * _e73.w) / _e76));
    gl_Position.x = _e78.x;
    gl_Position.y = _e78.y;
    let _e83 = corner;
    let _e90 = corner;
    pv_pointCoord = vec2<f32>(((_e83.x * 0.5f) + 0.5f), (0.5f - (_e90.y * 0.5f)));
    let _e97 = gl_Position;
    let _e99 = gl_Position;
    gl_Position.z = ((_e97.z + _e99.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) outflow: vec3<f32>, @location(1) phase: vec4<f32>, @location(2) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    outflow_1 = outflow;
    phase_1 = phase;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e44 = tint;
    let _e46 = flux;
    let _e48 = pv_pointCoord;
    let _e50 = gl_Position;
    return VertexOutput(_e44, _e46, _e48, _e50);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_pixelScale: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint_1: vec3<f32>;
var<private> flux_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec2<f32>;

    let _e15 = pv_pointCoord_1;
    d = ((_e15 * 2f) - vec2(1f));
    let _e22 = tint_1;
    let _e23 = flux_1;
    let _e24 = d;
    let _e25 = d;
    pv_fragColor = vec4<f32>(_e22.x, _e22.y, _e22.z, (_e23 * exp((-(dot(_e24, _e25)) * 6.2f))));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) tint: vec3<f32>, @location(1) flux: f32, @location(2) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    tint_1 = tint;
    flux_1 = flux;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e26 = pv_fragColor;
    return FragmentOutput(_e26);
}
`,attributes:[{name:`outflow`,type:`vec3`,size:3,location:0,columns:1},{name:`phase`,type:`vec4`,size:4,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`pixelScale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:144,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:160,textures:[],points:!0};export{e as default};