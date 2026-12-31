var e={label:`manta`,vertex:`struct PeriluneUniforms {
    pv_medium: vec3<f32>,
    pv_source: vec3<f32>,
    pv_timer: f32,
    pv_extinction: f32,
    pv_daylight: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct VertexOutput {
    @location(0) pigment: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> medium: vec3<f32>;
var<private> source: vec3<f32>;
var<private> timer: f32;
var<private> extinction: f32;
var<private> daylight: f32;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pigment: vec3<f32>;
var<private> swim_1: vec4<f32>;
var<private> start_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> color_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var size: f32;
    var phase: f32;
    var v: f32;
    var signX: f32;
    var t: f32;
    var p: vec3<f32>;
    var bank: vec3<f32>;
    var range: vec2<f32> = vec2<f32>(98f, 102f);
    var world: vec3<f32>;
    var lamp: vec3<f32>;
    var d: f32;
    var vis: f32;
    var sunlight: f32;
    var glow: f32;
    var scales: vec3<f32>;

    let _e30 = swim_1;
    size = _e30.x;
    let _e33 = swim_1;
    phase = _e33.y;
    let _e36 = swim_1;
    v = _e36.z;
    let _e39 = swim_1;
    signX = _e39.w;
    let _e42 = timer;
    let _e43 = v;
    t = (_e42 * _e43);
    let _e46 = position_1;
    p = _e46;
    let _e49 = p;
    let _e51 = t;
    let _e54 = phase;
    let _e56 = p;
    let _e63 = p;
    let _e66 = p;
    p.y = (_e49.y + (((sin((((_e51 * 1.65f) + _e54) - (abs(_e56.z) * 1.3f))) * _e63.z) * _e66.z) * 0.38f));
    let _e73 = p;
    let _e75 = t;
    let _e78 = phase;
    let _e82 = p;
    p.z = (_e73.z + ((sin(((_e75 * 2.08f) + _e78)) * max(0f, (-(_e82.x) - 0.38f))) * 0.17f));
    let _e93 = p;
    let _e95 = signX;
    p.x = (_e93.x * _e95);
    let _e97 = start_1;
    let _e98 = t;
    let _e99 = signX;
    let _e102 = t;
    let _e105 = phase;
    let _e111 = t;
    let _e113 = phase;
    bank = (_e97 + vec3<f32>((_e98 * _e99), (0.46f * sin(((_e102 * 0.71f) + _e105))), (1.6f * sin(((0.21f * _e111) + (_e113 * 0.28f))))));
    let _e126 = bank;
    let _e128 = bank;
    let _e130 = cameraPosition;
    let _e133 = range;
    let _e136 = ((_e128.xz - _e130.xz) + (_e133 * 0.5f));
    let _e137 = range;
    let _e142 = cameraPosition;
    let _e145 = range;
    let _e148 = (((_e136 - (floor((_e136 / _e137)) * _e137)) + _e142.xz) - (_e145 * 0.5f));
    bank.x = _e148.x;
    bank.z = _e148.y;
    let _e153 = bank;
    let _e154 = p;
    let _e155 = size;
    world = (_e153 + (_e154 * _e155));
    let _e159 = world;
    let _e160 = source;
    lamp = (_e159 - _e160);
    let _e163 = world;
    let _e164 = cameraPosition;
    d = distance(_e163, _e164);
    let _e167 = d;
    let _e169 = d;
    let _e171 = extinction;
    let _e173 = extinction;
    vis = exp((((-(_e167) * _e169) * _e171) * _e173));
    let _e179 = daylight;
    sunlight = (0.13f + (0.87f * _e179));
    let _e186 = lamp;
    let _e187 = lamp;
    glow = (2.1f / (1f + (0.2f * dot(_e186, _e187))));
    let _e193 = color_1;
    let _e199 = sunlight;
    let _e200 = glow;
    let _e205 = t;
    let _e208 = phase;
    scales = (((_e193 * vec3<f32>(0.69f, 0.94f, 1f)) * (_e199 + _e200)) * (0.66f + (0.26f * sin(((_e205 * 4.3f) + _e208)))));
    let _e215 = medium;
    let _e216 = scales;
    let _e217 = vis;
    pigment = mix(_e215, _e216, vec3(_e217));
    let _e221 = projectionMatrix;
    let _e222 = viewMatrix;
    let _e224 = world;
    gl_Position = ((_e221 * _e222) * vec4<f32>(_e224.x, _e224.y, _e224.z, 1f));
    let _e231 = vis;
    let _e234 = bank;
    let _e235 = source;
    let _e240 = cameraPosition;
    let _e241 = bank;
    if (((_e231 < 0.068f) || (distance(_e234, _e235) < 2.13f)) || (distance(_e240, _e241) < 3.15f)) {
        gl_Position = vec4<f32>(3f, 3f, 3f, 1f);
        return;
    } else {
        return;
    }
}

fn main_1() {
    let _e31 = pv_uniforms;
    medium = _e31.pv_medium;
    let _e33 = pv_uniforms;
    source = _e33.pv_source;
    let _e35 = pv_uniforms;
    timer = _e35.pv_timer;
    let _e37 = pv_uniforms;
    extinction = _e37.pv_extinction;
    let _e39 = pv_uniforms;
    daylight = _e39.pv_daylight;
    let _e41 = pv_uniforms;
    projectionMatrix = _e41.pv_projectionMatrix;
    let _e43 = pv_uniforms;
    viewMatrix = _e43.pv_viewMatrix;
    let _e45 = pv_uniforms;
    cameraPosition = _e45.pv_cameraPosition;
    pv_main();
    let _e48 = gl_Position;
    let _e50 = gl_Position;
    gl_Position.z = ((_e48.z + _e50.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) swim: vec4<f32>, @location(1) start: vec3<f32>, @location(2) position: vec3<f32>, @location(3) color: vec3<f32>) -> VertexOutput {
    swim_1 = swim;
    start_1 = start;
    position_1 = position;
    color_1 = color;
    main_1();
    let _e52 = pigment;
    let _e54 = gl_Position;
    return VertexOutput(_e52, _e54);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_medium: vec3<f32>,
    pv_source: vec3<f32>,
    pv_timer: f32,
    pv_extinction: f32,
    pv_daylight: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pigment_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    let _e19 = pigment_1;
    pv_fragColor = vec4<f32>(_e19.x, _e19.y, _e19.z, 1f);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) pigment: vec3<f32>) -> FragmentOutput {
    pigment_1 = pigment;
    main_1();
    let _e24 = pv_fragColor;
    return FragmentOutput(_e24);
}
`,attributes:[{name:`swim`,type:`vec4`,size:4,location:0,columns:1},{name:`start`,type:`vec3`,size:3,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1},{name:`color`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`medium`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`source`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`timer`,type:`float`,count:1,array:!1,offset:28,stride:4,columns:1,rows:1,kind:`float`},{name:`extinction`,type:`float`,count:1,array:!1,offset:32,stride:4,columns:1,rows:1,kind:`float`},{name:`daylight`,type:`float`,count:1,array:!1,offset:36,stride:4,columns:1,rows:1,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:192,textures:[],points:!1};export{e as default};