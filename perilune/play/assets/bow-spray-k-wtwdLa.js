var e={label:`bow-spray`,vertex:`struct PeriluneUniforms {
    pv_bows: array<vec4<f32>, 2>,
    pv_advance: vec2<f32>,
    pv_timer: f32,
    pv_gravity: f32,
    pv_speed: f32,
    pv_methane: u32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) opacity: f32,
    @location(1) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> bows: array<vec3<f32>, 2>;
var<private> advance: vec2<f32>;
var<private> timer: f32;
var<private> gravity: f32;
var<private> speed: f32;
var<private> methane: bool;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> opacity: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var local: f32;
    var lane: f32;
    var strength: f32;
    var u: f32;
    var w: f32;
    var launch: f32;
    var life: f32;
    var phase: f32;
    var seconds: f32;
    var spray: f32;
    var wake: f32;
    var side: vec2<f32>;
    var local_1: i32;
    var p: vec3<f32>;
    var spread: f32;
    var eye: vec4<f32>;
    var local_2: f32;

    let _e32 = position_1;
    if (_e32.z < 0.5f) {
        local = -1f;
    } else {
        local = 1f;
    }
    let _e40 = local;
    lane = _e40;
    let _e44 = speed;
    strength = smoothstep(0.31f, 5f, abs(_e44));
    let _e48 = position_1;
    u = _e48.x;
    let _e51 = position_1;
    w = fract((_e51.z * 2f));
    let _e58 = gravity;
    let _e62 = u;
    let _e66 = strength;
    launch = (0.28f + ((sqrt(_e58) * (0.114f + (0.38f * _e62))) * _e66));
    let _e71 = launch;
    let _e73 = gravity;
    life = ((2f * _e71) / _e73);
    let _e76 = position_1;
    let _e78 = timer;
    let _e79 = life;
    phase = fract((_e76.y + (_e78 / _e79)));
    let _e84 = life;
    let _e85 = phase;
    seconds = (_e84 * _e85);
    let _e88 = u;
    let _e92 = w;
    spray = fract(((_e88 * 49.23f) + (0.82f * _e92)));
    let _e98 = phase;
    let _e105 = phase;
    wake = ((1f - pow(_e98, 1.8f)) * (1f - (smoothstep(0f, 0.31f, _e105) * 0.31f)));
    let _e112 = advance;
    let _e114 = advance;
    let _e118 = lane;
    side = (vec2<f32>(_e112.y, -(_e114.x)) * _e118);
    let _e121 = position_1;
    if (_e121.z < 0.5f) {
        local_1 = 0i;
    } else {
        local_1 = 1i;
    }
    let _e128 = local_1;
    let _e130 = bows[_e128];
    p = _e130;
    let _e134 = w;
    let _e137 = strength;
    let _e139 = seconds;
    spread = (((0.21f + (2.6f * _e134)) * _e137) * _e139);
    let _e142 = p;
    let _e144 = p;
    let _e146 = side;
    let _e147 = spread;
    let _e149 = u;
    let _e153 = advance;
    let _e154 = speed;
    let _e155 = seconds;
    let _e159 = spray;
    let _e164 = w;
    let _e169 = (_e144.xz + ((_e146 * (_e147 + (0.24f * _e149))) + (_e153 * (((_e154 * _e155) * (0.31f + (0.46f * _e159))) + (0.56f * _e164)))));
    p.x = _e169.x;
    p.z = _e169.y;
    let _e175 = p;
    let _e177 = launch;
    let _e178 = seconds;
    let _e181 = gravity;
    let _e183 = seconds;
    let _e185 = seconds;
    p.y = (_e175.y + (((_e177 * _e178) - (((0.5f * _e181) * _e183) * _e185)) + 0.026f));
    let _e191 = modelViewMatrix;
    let _e192 = p;
    eye = (_e191 * vec4<f32>(_e192.x, _e192.y, _e192.z, 1f));
    let _e201 = projectionMatrix;
    let _e202 = eye;
    gl_Position = (_e201 * _e202);
    let _e206 = spray;
    let _e210 = speed;
    let _e213 = spray;
    let _e217 = eye;
    pv_pointSize = clamp((((3.1f + (23f * _e206)) + ((0.07f * abs(_e210)) * _e213)) / max(0.1f, -(_e217.z))), 1f, 9f);
    let _e225 = strength;
    let _e226 = wake;
    let _e230 = spray;
    let _e234 = methane;
    if _e234 {
        local_2 = 0.54f;
    } else {
        local_2 = 0.91f;
    }
    let _e238 = local_2;
    opacity = (((_e225 * _e226) * (0.31f + (0.63f * _e230))) * _e238);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e38 = pv_uniforms.pv_bows[0];
    bows[0i] = _e38.xyz;
    let _e45 = pv_uniforms.pv_bows[1];
    bows[1i] = _e45.xyz;
    let _e47 = pv_uniforms;
    advance = _e47.pv_advance;
    let _e49 = pv_uniforms;
    timer = _e49.pv_timer;
    let _e51 = pv_uniforms;
    gravity = _e51.pv_gravity;
    let _e53 = pv_uniforms;
    speed = _e53.pv_speed;
    let _e55 = pv_uniforms;
    methane = (_e55.pv_methane != 0u);
    let _e59 = pv_uniforms;
    modelViewMatrix = _e59.pv_modelViewMatrix;
    let _e61 = pv_uniforms;
    projectionMatrix = _e61.pv_projectionMatrix;
    let _e63 = pv_uniforms;
    gpuViewportSize = _e63.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e93 = gl_VertexIndex_1;
    let _e95 = corners[_e93];
    corner = _e95;
    let _e97 = gl_Position;
    let _e99 = gl_Position;
    let _e101 = corner;
    let _e102 = pv_pointSize;
    let _e104 = gl_Position;
    let _e107 = gpuViewportSize;
    let _e109 = (_e99.xy + (((_e101 * _e102) * _e104.w) / _e107));
    gl_Position.x = _e109.x;
    gl_Position.y = _e109.y;
    let _e114 = corner;
    let _e121 = corner;
    pv_pointCoord = vec2<f32>(((_e114.x * 0.5f) + 0.5f), (0.5f - (_e121.y * 0.5f)));
    let _e128 = gl_Position;
    let _e130 = gl_Position;
    gl_Position.z = ((_e128.z + _e130.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e50 = opacity;
    let _e52 = pv_pointCoord;
    let _e54 = gl_Position;
    return VertexOutput(_e50, _e52, _e54);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_bows: array<vec4<f32>, 2>,
    pv_advance: vec2<f32>,
    pv_timer: f32,
    pv_gravity: f32,
    pv_speed: f32,
    pv_methane: u32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> methane: bool;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> opacity_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var r: f32;
    var local: vec3<f32>;
    var color: vec3<f32>;

    let _e23 = pv_pointCoord_1;
    r = distance(_e23, vec2(0.5f));
    let _e28 = methane;
    if _e28 {
        local = vec3<f32>(0.96f, 0.72f, 0.44f);
    } else {
        local = vec3<f32>(0.83f, 0.959f, 1f);
    }
    let _e38 = local;
    color = _e38;
    let _e40 = color;
    let _e41 = opacity_1;
    let _e45 = r;
    pv_fragColor = vec4<f32>(_e40.x, _e40.y, _e40.z, (_e41 * (1f - smoothstep(0.08f, 0.51f, _e45))));
    return;
}

fn main_1() {
    let _e23 = pv_uniforms;
    methane = (_e23.pv_methane != 0u);
    pv_main();
    return;
}

@fragment
fn main(@location(0) opacity: f32, @location(1) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    opacity_1 = opacity;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e32 = pv_fragColor;
    return FragmentOutput(_e32);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`bows`,type:`vec3`,count:2,array:!0,offset:0,stride:16,columns:1,rows:3,kind:`float`},{name:`advance`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`timer`,type:`float`,count:1,array:!1,offset:40,stride:4,columns:1,rows:1,kind:`float`},{name:`gravity`,type:`float`,count:1,array:!1,offset:44,stride:4,columns:1,rows:1,kind:`float`},{name:`speed`,type:`float`,count:1,array:!1,offset:48,stride:4,columns:1,rows:1,kind:`float`},{name:`methane`,type:`bool`,count:1,array:!1,offset:52,stride:4,columns:1,rows:1,kind:`bool`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:208,textures:[],points:!0};export{e as default};