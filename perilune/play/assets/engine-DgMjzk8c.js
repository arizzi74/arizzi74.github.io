var e={label:`engine`,vertex:`struct PeriluneUniforms {
    pv_clock: f32,
    pv_fire: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_tint: vec3<f32>,
}

struct VertexOutput {
    @location(0) vUV: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> clock: f32;
var<private> fire: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vUV: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var t: f32;
    var p: vec3<f32>;
    var width: f32;

    let _e18 = uv_1;
    vUV = _e18;
    let _e19 = uv_1;
    t = _e19.y;
    let _e22 = position_1;
    p = _e22;
    let _e26 = t;
    let _e30 = t;
    let _e32 = t;
    let _e38 = t;
    let _e40 = clock;
    width = (((0.94f + (0.49f * _e26)) + ((1.79f * _e30) * _e32)) * (0.95f + (0.05f * sin(((24f * _e38) - (_e40 * 30f))))));
    let _e49 = p;
    let _e51 = p;
    let _e53 = width;
    let _e54 = (_e51.xy * _e53);
    p.x = _e54.x;
    p.y = _e54.y;
    let _e60 = p;
    let _e64 = fire;
    p.z = (_e60.z * (0.32f + (0.68f * sqrt(_e64))));
    let _e70 = projectionMatrix;
    let _e71 = modelViewMatrix;
    let _e73 = p;
    gl_Position = ((_e70 * _e71) * vec4<f32>(_e73.x, _e73.y, _e73.z, 1f));
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    clock = _e19.pv_clock;
    let _e21 = pv_uniforms;
    fire = _e21.pv_fire;
    let _e23 = pv_uniforms;
    modelViewMatrix = _e23.pv_modelViewMatrix;
    let _e25 = pv_uniforms;
    projectionMatrix = _e25.pv_projectionMatrix;
    pv_main();
    let _e28 = gl_Position;
    let _e30 = gl_Position;
    gl_Position.z = ((_e28.z + _e30.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e30 = vUV;
    let _e32 = gl_Position;
    return VertexOutput(_e30, _e32);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_clock: f32,
    pv_fire: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_tint: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> clock: f32;
var<private> fire: f32;
var<private> tint: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vUV_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var t: f32;
    var u: f32;
    var jet: f32;
    var core: f32;
    var opacity: f32;
    var c: vec3<f32>;

    let _e16 = vUV_1;
    t = _e16.y;
    let _e19 = vUV_1;
    u = (_e19.x * 6.283185f);
    let _e25 = t;
    let _e28 = clock;
    let _e33 = u;
    let _e40 = t;
    let _e42 = clock;
    let _e47 = u;
    jet = (sin((((21f * _e25) - (29f * _e28)) + (1.3f * sin((5f * _e33))))) * sin((((64f * _e40) - (_e42 * 34f)) + sin((13f * _e47)))));
    let _e56 = t;
    core = exp((-6f * _e56));
    let _e61 = t;
    let _e66 = core;
    let _e71 = jet;
    opacity = (pow((1f - _e61), 2.4f) * ((0.32f + (_e66 * 0.55f)) + (0.08f * _e71)));
    let _e76 = tint;
    let _e81 = core;
    c = mix(_e76, vec3<f32>(0.99f, 0.96f, 0.85f), vec3(_e81));
    let _e85 = c;
    let _e86 = opacity;
    let _e89 = fire;
    let _e94 = fire;
    pv_fragColor = vec4<f32>(_e85.x, _e85.y, _e85.z, ((_e86 * smoothstep(0f, 0.04f, _e89)) * (0.5f + (0.5f * sqrt(_e94)))));
    return;
}

fn main_1() {
    let _e16 = pv_uniforms;
    clock = _e16.pv_clock;
    let _e18 = pv_uniforms;
    fire = _e18.pv_fire;
    let _e20 = pv_uniforms;
    tint = _e20.pv_tint;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vUV: vec2<f32>) -> FragmentOutput {
    vUV_1 = vUV;
    main_1();
    let _e24 = pv_fragColor;
    return FragmentOutput(_e24);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`clock`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`fire`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:160,textures:[],points:!1};export{e as default};