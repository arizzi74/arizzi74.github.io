var e={label:`raptor`,vertex:`struct PeriluneUniforms {
    pv_seconds: f32,
    pv_pressure: f32,
    pv_fire: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
}

struct VertexOutput {
    @location(0) along: vec2<f32>,
    @location(1) edge: f32,
    @location(2) outer: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> seconds: f32;
var<private> pressure: f32;
var<private> fire: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> along: vec2<f32>;
var<private> edge: f32;
var<private> outer: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var t: f32;
    var pulse: f32;
    var phase: f32;
    var cone: f32;
    var cell: f32;
    var p: vec3<f32>;
    var mv: vec4<f32>;
    var n: vec3<f32>;

    let _e31 = gl_InstanceIndex_1;
    outer = f32((_e31 % 2u));
    let _e36 = uv_1;
    along = _e36;
    let _e37 = uv_1;
    t = _e37.y;
    let _e41 = seconds;
    let _e44 = gl_InstanceIndex_1;
    pulse = (0.033f * sin(((_e41 * 74f) + (f32((_e44 / 2u)) * 3f))));
    let _e55 = t;
    let _e58 = t;
    let _e61 = seconds;
    phase = ((_e55 * 37.7f) + (sin(((_e58 * 17f) + (_e61 * 9f))) * 0.14f));
    let _e71 = t;
    let _e76 = t;
    let _e80 = pressure;
    cone = mix((1f + (_e71 * 3.1f)), (1f - (_e76 * 0.31f)), _e80);
    let _e84 = phase;
    let _e87 = pressure;
    cell = ((0.082f * cos(_e84)) * _e87);
    let _e90 = position_1;
    p = _e90;
    let _e92 = p;
    let _e94 = p;
    let _e98 = outer;
    let _e100 = cone;
    let _e103 = cell;
    let _e105 = pulse;
    let _e106 = t;
    let _e110 = (_e94.xy * ((mix(0.53f, 1.04f, _e98) * _e100) * ((1f + _e103) + (_e105 * _e106))));
    p.x = _e110.x;
    p.y = _e110.y;
    let _e116 = p;
    let _e118 = fire;
    let _e121 = outer;
    let _e124 = pulse;
    p.z = (_e116.z * (_e118 * ((0.88f + (0.12f * _e121)) + _e124)));
    let _e128 = modelViewMatrix;
    let _e129 = instanceMatrix;
    let _e131 = p;
    mv = ((_e128 * _e129) * vec4<f32>(_e131.x, _e131.y, _e131.z, 1f));
    let _e139 = normalMatrix;
    let _e140 = normal_1;
    n = normalize((_e139 * _e140));
    let _e144 = n;
    let _e145 = mv;
    edge = abs(dot(_e144, normalize(_e145.xyz)));
    let _e151 = projectionMatrix;
    let _e152 = mv;
    gl_Position = (_e151 * _e152);
    return;
}

fn main_1() {
    let _e32 = pv_uniforms;
    seconds = _e32.pv_seconds;
    let _e34 = pv_uniforms;
    pressure = _e34.pv_pressure;
    let _e36 = pv_uniforms;
    fire = _e36.pv_fire;
    let _e38 = pv_uniforms;
    modelViewMatrix = _e38.pv_modelViewMatrix;
    let _e40 = pv_uniforms;
    projectionMatrix = _e40.pv_projectionMatrix;
    let _e42 = pv_uniforms;
    normalMatrix = _e42.pv_normalMatrix;
    let _e44 = pv_instanceMatrix_0_1;
    let _e45 = pv_instanceMatrix_1_1;
    let _e46 = pv_instanceMatrix_2_1;
    let _e47 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e44.x, _e44.y, _e44.z, _e44.w), vec4<f32>(_e45.x, _e45.y, _e45.z, _e45.w), vec4<f32>(_e46.x, _e46.y, _e46.z, _e46.w), vec4<f32>(_e47.x, _e47.y, _e47.z, _e47.w));
    pv_main();
    let _e70 = gl_Position;
    let _e72 = gl_Position;
    gl_Position.z = ((_e70.z + _e72.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>, @location(3) pv_instanceMatrix_0_: vec4<f32>, @location(4) pv_instanceMatrix_1_: vec4<f32>, @location(5) pv_instanceMatrix_2_: vec4<f32>, @location(6) pv_instanceMatrix_3_: vec4<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    uv_1 = uv;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e64 = along;
    let _e66 = edge;
    let _e68 = outer;
    let _e70 = gl_Position;
    return VertexOutput(_e64, _e66, _e68, _e70);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_seconds: f32,
    pv_pressure: f32,
    pv_fire: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> seconds: f32;
var<private> pressure: f32;
var<private> fire: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> along_1: vec2<f32>;
var<private> edge_1: f32;
var<private> outer_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var a: f32;
    var t: f32;
    var noise: f32;
    var cell: f32;
    var bright: f32;
    var plume: vec3<f32>;
    var core: vec3<f32>;
    var tint: vec3<f32>;
    var alpha: f32;

    let _e20 = along_1;
    a = (_e20.x * 6.2831855f);
    let _e25 = along_1;
    t = _e25.y;
    let _e30 = a;
    let _e33 = t;
    let _e36 = seconds;
    let _e44 = a;
    let _e47 = t;
    let _e50 = seconds;
    let _e59 = a;
    let _e62 = t;
    let _e65 = seconds;
    let _e71 = t;
    noise = (((0.071f * sin((((19f * _e30) - (39f * _e33)) + (_e36 * 23f)))) + (0.094f * sin((((11f * _e44) + (59f * _e47)) - (_e50 * 31f))))) + ((0.2f * sin((((7f * _e59) - (36f * _e62)) + (_e65 * 18f)))) * _e71));
    let _e76 = t;
    let _e79 = noise;
    cell = pow(max(0f, cos(((_e76 * 37.7f) + (_e79 * 0.68f)))), 3f);
    let _e89 = t;
    let _e95 = cell;
    let _e97 = pressure;
    let _e100 = noise;
    bright = (pow((1f - _e89), 2.1f) * ((0.73f + ((0.28f * _e95) * _e97)) + _e100));
    let _e114 = t;
    plume = mix(vec3<f32>(0.16f, 0.42f, 1f), vec3<f32>(0.39f, 0.21f, 0.92f), vec3(smoothstep(0f, 0.48f, _e114)));
    let _e119 = plume;
    let _e124 = pressure;
    let _e127 = t;
    plume = mix(_e119, vec3<f32>(1f, 0.43f, 0.16f), vec3((_e124 * smoothstep(0.18f, 0.88f, _e127))));
    let _e140 = pressure;
    core = mix(vec3<f32>(0.55f, 0.82f, 1f), vec3<f32>(1f, 0.88f, 0.62f), vec3(_e140));
    let _e144 = core;
    let _e145 = plume;
    let _e148 = outer_1;
    tint = mix(_e144, _e145, vec3((0.28f + (0.69f * _e148))));
    let _e154 = tint;
    let _e160 = t;
    tint = mix(_e154, vec3<f32>(1f, 0.97f, 0.94f), vec3((0.7f * exp((-(_e160) * 18f)))));
    let _e170 = outer_1;
    let _e172 = bright;
    let _e176 = edge_1;
    let _e181 = fire;
    alpha = (((mix(0.81f, 0.46f, _e170) * _e172) * sqrt((0.08f + (0.92f * _e176)))) * _e181);
    let _e184 = tint;
    let _e185 = alpha;
    pv_fragColor = vec4<f32>(_e184.x, _e184.y, _e184.z, _e185);
    return;
}

fn main_1() {
    let _e20 = pv_uniforms;
    seconds = _e20.pv_seconds;
    let _e22 = pv_uniforms;
    pressure = _e22.pv_pressure;
    let _e24 = pv_uniforms;
    fire = _e24.pv_fire;
    pv_main();
    return;
}

@fragment
fn main(@location(0) along: vec2<f32>, @location(1) edge: f32, @location(2) outer: f32) -> FragmentOutput {
    along_1 = along;
    edge_1 = edge;
    outer_1 = outer;
    main_1();
    let _e34 = pv_fragColor;
    return FragmentOutput(_e34);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:3,columns:4}],uniforms:[{name:`seconds`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`fire`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`}],uniformByteLength:192,textures:[],points:!1};export{e as default};