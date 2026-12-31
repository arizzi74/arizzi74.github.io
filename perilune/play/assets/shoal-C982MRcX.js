var e={label:`shoal`,vertex:`struct PeriluneUniforms {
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
    let _e52 = t;
    let _e54 = phase;
    let _e57 = p;
    let _e68 = p;
    p.z = (_e49.z + (sin((((7.7f * _e52) + _e54) + (4.4f * _e57.x))) * (0.027f + (0.11f * (1f - smoothstep(-0.49f, 0.14f, _e68.x))))));
    let _e77 = p;
    let _e79 = signX;
    p.x = (_e77.x * _e79);
    let _e81 = start_1;
    let _e82 = t;
    let _e83 = signX;
    let _e86 = t;
    let _e89 = phase;
    let _e95 = t;
    let _e97 = phase;
    bank = (_e81 + vec3<f32>((_e82 * _e83), (0.46f * sin(((_e86 * 0.71f) + _e89))), (1.6f * sin(((0.21f * _e95) + (_e97 * 0.28f))))));
    let _e110 = bank;
    let _e112 = bank;
    let _e114 = cameraPosition;
    let _e117 = range;
    let _e120 = ((_e112.xz - _e114.xz) + (_e117 * 0.5f));
    let _e121 = range;
    let _e126 = cameraPosition;
    let _e129 = range;
    let _e132 = (((_e120 - (floor((_e120 / _e121)) * _e121)) + _e126.xz) - (_e129 * 0.5f));
    bank.x = _e132.x;
    bank.z = _e132.y;
    let _e137 = bank;
    let _e138 = p;
    let _e139 = size;
    world = (_e137 + (_e138 * _e139));
    let _e143 = world;
    let _e144 = source;
    lamp = (_e143 - _e144);
    let _e147 = world;
    let _e148 = cameraPosition;
    d = distance(_e147, _e148);
    let _e151 = d;
    let _e153 = d;
    let _e155 = extinction;
    let _e157 = extinction;
    vis = exp((((-(_e151) * _e153) * _e155) * _e157));
    let _e163 = daylight;
    sunlight = (0.13f + (0.87f * _e163));
    let _e170 = lamp;
    let _e171 = lamp;
    glow = (2.1f / (1f + (0.2f * dot(_e170, _e171))));
    let _e177 = color_1;
    let _e183 = sunlight;
    let _e184 = glow;
    let _e189 = t;
    let _e192 = phase;
    scales = (((_e177 * vec3<f32>(0.69f, 0.94f, 1f)) * (_e183 + _e184)) * (0.66f + (0.26f * sin(((_e189 * 4.3f) + _e192)))));
    let _e199 = bank;
    if (_e199.y < -145f) {
        let _e204 = scales;
        let _e209 = position_1;
        scales = (_e204 + ((vec3<f32>(0.033f, 0.26f, 0.23f) * step(_e209.y, 0f)) * 0.62f));
    }
    let _e217 = medium;
    let _e218 = scales;
    let _e219 = vis;
    pigment = mix(_e217, _e218, vec3(_e219));
    let _e223 = projectionMatrix;
    let _e224 = viewMatrix;
    let _e226 = world;
    gl_Position = ((_e223 * _e224) * vec4<f32>(_e226.x, _e226.y, _e226.z, 1f));
    let _e233 = vis;
    let _e236 = bank;
    let _e237 = source;
    let _e242 = cameraPosition;
    let _e243 = bank;
    if (((_e233 < 0.068f) || (distance(_e236, _e237) < 2.13f)) || (distance(_e242, _e243) < 3.15f)) {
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