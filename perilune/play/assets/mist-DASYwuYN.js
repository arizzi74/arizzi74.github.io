var e={label:`mist`,vertex:`struct PeriluneUniforms {
    pv_intensity: f32,
    pv_clock: f32,
    pv_mach: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_day: f32,
}

struct VertexOutput {
    @location(0) q: vec2<f32>,
    @location(1) opacity: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> intensity: f32;
var<private> clock: f32;
var<private> mach: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> q: vec2<f32>;
var<private> opacity: f32;
var<private> uv_1: vec2<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var a: f32;
    var t: f32;
    var layer: f32;
    var aft: f32;
    var dir: vec2<f32>;
    var billow: f32;
    var shock: f32;
    var radius: f32;
    var z: f32;
    var mv: vec4<f32>;

    let _e21 = uv_1;
    a = (_e21.x * 6.2831855f);
    let _e26 = uv_1;
    t = _e26.y;
    let _e30 = gl_InstanceIndex_1;
    layer = (f32((_e30 % 3u)) * 0.5f);
    let _e38 = gl_InstanceIndex_1;
    aft = f32((_e38 / 3u));
    let _e44 = a;
    let _e46 = a;
    dir = vec2<f32>(sin(_e44), cos(_e46));
    let _e51 = a;
    let _e54 = clock;
    let _e61 = a;
    let _e64 = clock;
    let _e68 = t;
    billow = ((0.083f * sin(((_e51 * 7f) + (_e54 * 2.7f)))) + (0.043f * sin((((_e61 * 21f) - (_e64 * 4.85f)) + (_e68 * 8f)))));
    let _e79 = a;
    let _e84 = billow;
    shock = ((1f + (0.133f * cos((2f * _e79)))) + _e84);
    let _e88 = t;
    let _e90 = aft;
    let _e97 = intensity;
    let _e101 = shock;
    radius = (4.2f + (((_e88 * (9f + (_e90 * 7f))) * (0.56f + (0.44f * _e97))) * _e101));
    let _e108 = aft;
    let _e110 = mach;
    let _e116 = t;
    let _e118 = aft;
    let _e124 = t;
    let _e125 = t;
    let _e130 = layer;
    let _e134 = billow;
    let _e135 = t;
    z = (((((mix(-14f, 19f, _e108) + ((_e110 - 1f) * 19f)) + (_e116 * (8f + (_e118 * 3f)))) + ((_e124 * _e125) * 3f)) + (_e130 * 2.91f)) + ((_e134 * _e135) * 6f));
    let _e141 = modelViewMatrix;
    let _e142 = dir;
    let _e143 = radius;
    let _e144 = (_e142 * _e143);
    let _e145 = z;
    mv = (_e141 * vec4<f32>(_e144.x, _e144.y, _e145, 1f));
    let _e152 = uv_1;
    q = _e152;
    let _e153 = intensity;
    let _e156 = mv;
    let _e163 = aft;
    opacity = ((_e153 * smoothstep(3f, 22f, -(_e156.z))) * (0.53f + (0.33f * _e163)));
    let _e168 = projectionMatrix;
    let _e169 = mv;
    gl_Position = (_e168 * _e169);
    return;
}

fn main_1() {
    let _e23 = pv_uniforms;
    intensity = _e23.pv_intensity;
    let _e25 = pv_uniforms;
    clock = _e25.pv_clock;
    let _e27 = pv_uniforms;
    mach = _e27.pv_mach;
    let _e29 = pv_uniforms;
    modelViewMatrix = _e29.pv_modelViewMatrix;
    let _e31 = pv_uniforms;
    projectionMatrix = _e31.pv_projectionMatrix;
    pv_main();
    let _e34 = gl_Position;
    let _e36 = gl_Position;
    gl_Position.z = ((_e34.z + _e36.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) uv: vec2<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    uv_1 = uv;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e34 = q;
    let _e36 = opacity;
    let _e38 = gl_Position;
    return VertexOutput(_e34, _e36, _e38);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_intensity: f32,
    pv_clock: f32,
    pv_mach: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_day: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> clock: f32;
var<private> day: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_field_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_field_sampler: sampler;
var<private> q_1: vec2<f32>;
var<private> opacity_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var cloud: vec4<f32>;
    var t: f32;
    var n: f32;
    var x: f32;
    var a: f32;
    var c: vec3<f32>;

    let _e20 = q_1;
    let _e24 = q_1;
    let _e28 = clock;
    let _e33 = textureSample(pv_field_texture, pv_field_sampler, vec2<f32>((_e20.x * 4f), ((_e24.y * 0.63f) - (_e28 * 0.29f))));
    cloud = _e33;
    let _e35 = q_1;
    t = _e35.y;
    let _e38 = cloud;
    n = (dot(_e38, vec4<f32>(0.42f, 0.26f, 0.18f, 0.14f)) - 0.5f);
    let _e49 = n;
    x = clamp((0.65f + (_e49 * 1.67f)), 0f, 1f);
    let _e57 = opacity_1;
    let _e58 = x;
    let _e63 = t;
    let _e64 = n;
    let _e73 = t;
    a = (((_e57 * _e58) * (1f - smoothstep(0.19f, 0.97f, (_e63 - (_e64 * 0.36f))))) * smoothstep(0f, 0.22f, _e73));
    let _e82 = day;
    let _e85 = cloud;
    c = (vec3<f32>(0.86f, 0.926f, 1f) * (0.078f + (_e82 * (0.94f + (0.28f * _e85.w)))));
    let _e93 = c;
    let _e94 = a;
    pv_fragColor = vec4<f32>(_e93.x, _e93.y, _e93.z, (_e94 * 0.49f));
    return;
}

fn main_1() {
    let _e20 = pv_uniforms;
    clock = _e20.pv_clock;
    let _e22 = pv_uniforms;
    day = _e22.pv_day;
    pv_main();
    return;
}

@fragment
fn main(@location(0) q: vec2<f32>, @location(1) opacity: f32) -> FragmentOutput {
    q_1 = q;
    opacity_1 = opacity;
    main_1();
    let _e32 = pv_fragColor;
    return FragmentOutput(_e32);
}
`,attributes:[{name:`uv`,type:`vec2`,size:2,location:0,columns:1}],uniforms:[{name:`intensity`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`clock`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`mach`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`day`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:160,textures:[{name:`field`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};