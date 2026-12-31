var e={label:`spray`,vertex:`struct PeriluneUniforms {
    pv_yardTime: f32,
    pv_yardMist: f32,
    pv_yardNight: f32,
    pv_yardFlash: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) uvSpray: vec2<f32>,
    @location(1) hue: vec4<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> yardTime: f32;
var<private> yardMist: f32;
var<private> yardNight: f32;
var<private> yardFlash: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvSpray: vec2<f32>;
var<private> hue: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn salt(t: f32) -> f32 {
    var t_1: f32;

    t_1 = t;
    let _e24 = t_1;
    return fract((sin(((_e24 * 23.145f) + 3.455f)) * 3711.53f));
}

fn path(aim: vec2<f32>, u: f32, width: f32, height: f32) -> vec3<f32> {
    var aim_1: vec2<f32>;
    var u_1: f32;
    var width_1: f32;
    var height_1: f32;
    var r: f32;

    aim_1 = aim;
    u_1 = u;
    width_1 = width;
    height_1 = height;
    let _e31 = u_1;
    let _e32 = width_1;
    r = (8.5f + (_e31 * _e32));
    let _e36 = r;
    let _e37 = aim_1;
    let _e41 = height_1;
    let _e44 = u_1;
    let _e47 = u_1;
    let _e51 = r;
    let _e52 = aim_1;
    return vec3<f32>((_e36 * _e37.x), (0.73f + (((_e41 * 4f) * _e44) * (1f - _e47))), (_e51 * _e52.y));
}

fn pv_main() {
    var i: f32;
    var a: f32;
    var aim_2: vec2<f32>;
    var u_2: f32;
    var width_2: f32;
    var h: f32;
    var p: vec4<f32>;
    var other: vec3<f32>;
    var dir: vec2<f32>;

    let _e23 = gl_InstanceIndex_1;
    i = f32(_e23);
    let _e26 = i;
    let _e35 = i;
    let _e36 = salt(_e35);
    a = (((_e26 - (floor((_e26 / 22f)) * 22f)) * 0.285599f) + (0.078f * (_e36 - 0.53f)));
    let _e42 = a;
    let _e44 = a;
    aim_2 = vec2<f32>(cos(_e42), sin(_e44));
    let _e48 = yardTime;
    let _e51 = i;
    let _e54 = salt((_e51 + 421f));
    let _e58 = i;
    let _e61 = salt((_e58 + 27.1f));
    u_2 = fract(((_e48 * (0.47f + (0.61f * _e54))) + _e61));
    let _e67 = i;
    let _e70 = salt((_e67 + 77f));
    width_2 = (4.2f + (14.2f * _e70));
    let _e76 = i;
    let _e79 = salt((_e76 + 33f));
    let _e82 = yardMist;
    h = ((1.61f + (5.23f * _e79)) * _e82);
    let _e85 = modelViewMatrix;
    let _e86 = aim_2;
    let _e87 = u_2;
    let _e88 = width_2;
    let _e89 = h;
    let _e90 = path(_e86, _e87, _e88, _e89);
    p = (_e85 * vec4<f32>(_e90.x, _e90.y, _e90.z, 1f));
    let _e98 = modelViewMatrix;
    let _e99 = aim_2;
    let _e100 = u_2;
    let _e103 = width_2;
    let _e104 = h;
    let _e105 = path(_e99, (_e100 + 0.061f), _e103, _e104);
    other = (_e98 * vec4<f32>(_e105.x, _e105.y, _e105.z, 1f)).xyz;
    let _e114 = other;
    let _e116 = p;
    dir = normalize(((_e114.xy - _e116.xy) + vec2(0.0001f)));
    let _e124 = p;
    let _e126 = p;
    let _e128 = position_1;
    let _e130 = other;
    let _e132 = p;
    let _e138 = position_1;
    let _e140 = dir;
    let _e142 = dir;
    let _e150 = (_e126.xy + (((_e128.y * (_e130.xy - _e132.xy)) * 0.545f) + ((_e138.x * vec2<f32>(_e140.y, -(_e142.x))) * 0.089f)));
    p.x = _e150.x;
    p.y = _e150.y;
    let _e156 = projectionMatrix;
    let _e157 = p;
    gl_Position = (_e156 * _e157);
    let _e159 = position_1;
    uvSpray = _e159.xy;
    let _e168 = yardNight;
    let _e177 = yardFlash;
    let _e179 = ((vec3<f32>(0.694f, 0.863f, 0.988f) * (0.136f + (1.23f * (1f - _e168)))) + (vec3<f32>(1f, 0.57f, 0.29f) * _e177));
    let _e180 = yardMist;
    let _e183 = i;
    let _e186 = salt((_e183 + 30f));
    let _e191 = u_2;
    let _e198 = p;
    hue = vec4<f32>(_e179.x, _e179.y, _e179.z, (((_e180 * (0.36f + (0.14f * _e186))) * sin((3.141592f * _e191))) * (1f - smoothstep(235f, 716f, -(_e198.z)))));
    return;
}

fn main_1() {
    let _e24 = pv_uniforms;
    yardTime = _e24.pv_yardTime;
    let _e26 = pv_uniforms;
    yardMist = _e26.pv_yardMist;
    let _e28 = pv_uniforms;
    yardNight = _e28.pv_yardNight;
    let _e30 = pv_uniforms;
    yardFlash = _e30.pv_yardFlash;
    let _e32 = pv_uniforms;
    modelViewMatrix = _e32.pv_modelViewMatrix;
    let _e34 = pv_uniforms;
    projectionMatrix = _e34.pv_projectionMatrix;
    pv_main();
    let _e37 = gl_Position;
    let _e39 = gl_Position;
    gl_Position.z = ((_e37.z + _e39.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    position_1 = position;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e36 = uvSpray;
    let _e38 = hue;
    let _e40 = gl_Position;
    return VertexOutput(_e36, _e38, _e40);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_yardTime: f32,
    pv_yardMist: f32,
    pv_yardNight: f32,
    pv_yardFlash: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvSpray_1: vec2<f32>;
var<private> hue_1: vec4<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var v: f32;

    let _e18 = uvSpray_1;
    let _e25 = uvSpray_1;
    let _e27 = uvSpray_1;
    v = (max(0f, (1f - abs(_e18.x))) * max(0f, (1f - (_e25.y * _e27.y))));
    let _e34 = hue_1;
    let _e35 = _e34.xyz;
    let _e36 = hue_1;
    let _e38 = v;
    pv_fragColor = vec4<f32>(_e35.x, _e35.y, _e35.z, (_e36.w * _e38));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvSpray: vec2<f32>, @location(1) hue: vec4<f32>) -> FragmentOutput {
    uvSpray_1 = uvSpray;
    hue_1 = hue;
    main_1();
    let _e24 = pv_fragColor;
    return FragmentOutput(_e24);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`yardTime`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`yardMist`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`yardNight`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`yardFlash`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};