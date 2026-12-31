var e={label:`deflect`,vertex:`struct PeriluneUniforms {
    pv_clock: f32,
    pv_rush: f32,
    pv_age: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) q: vec2<f32>,
    @location(1) w: f32,
    @location(2) layer: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> clock: f32;
var<private> rush: f32;
var<private> age: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> q: vec2<f32>;
var<private> w: f32;
var<private> layer: f32;
var<private> uv_1: vec2<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var a: f32;
    var r: f32;
    var dir: vec2<f32>;
    var split: f32;
    var t: f32;
    var scatter: f32;
    var roll: f32;
    var span: f32;
    var radius: f32;
    var depth: f32;
    var p: vec3<f32>;
    var mv: vec4<f32>;

    let _e20 = uv_1;
    a = (_e20.x * 6.2831855f);
    let _e25 = uv_1;
    r = _e25.y;
    let _e28 = a;
    let _e30 = a;
    dir = vec2<f32>(sin(_e28), cos(_e30));
    let _e35 = gl_InstanceIndex_1;
    split = (f32(_e35) - 1f);
    let _e40 = r;
    let _e41 = r;
    t = (_e40 * _e41);
    let _e45 = a;
    let _e47 = clock;
    let _e55 = a;
    scatter = ((sin(((11f * _e45) + (_e47 * 0.82f))) * 0.032f) + (cos(((6f * _e55) - 0.34f)) * 0.074f));
    let _e65 = a;
    let _e68 = t;
    let _e71 = clock;
    let _e78 = a;
    let _e81 = t;
    let _e85 = clock;
    roll = ((sin((((5f * _e65) - (9f * _e68)) + (_e71 * 3.86f))) * 0.56f) + (sin((((_e78 * 16f) + (_e81 * 9f)) - (_e85 * 4f))) * 0.31f));
    let _e95 = rush;
    let _e99 = age;
    let _e104 = scatter;
    span = (((16f + (_e95 * 20f)) + (_e99 * 15f)) * (1f + _e104));
    let _e109 = t;
    let _e110 = span;
    radius = (3.63f + (_e109 * _e110));
    let _e116 = age;
    let _e120 = t;
    let _e122 = span;
    depth = (0.42f + (((0.16f + (_e116 * 0.07f)) * _e120) * _e122));
    let _e126 = dir;
    let _e127 = radius;
    let _e128 = (_e126 * _e127);
    let _e131 = split;
    let _e132 = roll;
    let _e133 = t;
    let _e136 = depth;
    let _e139 = t;
    let _e140 = t;
    let _e142 = span;
    p = vec3<f32>(_e128.x, _e128.y, ((-34.54f + ((_e131 + (_e132 * _e133)) * _e136)) + (((_e139 * _e140) * _e142) * 0.142f)));
    let _e151 = modelViewMatrix;
    let _e152 = p;
    mv = (_e151 * vec4<f32>(_e152.x, _e152.y, _e152.z, 1f));
    let _e161 = projectionMatrix;
    let _e162 = mv;
    gl_Position = (_e161 * _e162);
    let _e164 = uv_1;
    let _e166 = t;
    q = vec2<f32>(_e164.x, _e166);
    let _e168 = split;
    layer = _e168;
    let _e171 = mv;
    w = smoothstep(0.22f, 2.7f, -(_e171.z));
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    clock = _e22.pv_clock;
    let _e24 = pv_uniforms;
    rush = _e24.pv_rush;
    let _e26 = pv_uniforms;
    age = _e26.pv_age;
    let _e28 = pv_uniforms;
    modelViewMatrix = _e28.pv_modelViewMatrix;
    let _e30 = pv_uniforms;
    projectionMatrix = _e30.pv_projectionMatrix;
    pv_main();
    let _e33 = gl_Position;
    let _e35 = gl_Position;
    gl_Position.z = ((_e33.z + _e35.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) uv: vec2<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    uv_1 = uv;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e34 = q;
    let _e36 = w;
    let _e38 = layer;
    let _e40 = gl_Position;
    return VertexOutput(_e34, _e36, _e38, _e40);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_clock: f32,
    pv_rush: f32,
    pv_age: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> clock: f32;
var<private> rush: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_field_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_field_sampler: sampler;
var<private> q_1: vec2<f32>;
var<private> w_1: f32;
var<private> layer_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var x: f32;
    var t: f32;
    var eddy: vec4<f32>;
    var n: f32;
    var strake: f32;
    var scallop: f32;
    var rim: f32;
    var intensity: f32;
    var gaseous: f32;
    var core: f32;
    var alpha: f32;
    var tint: vec3<f32>;

    let _e19 = q_1;
    x = _e19.x;
    let _e22 = q_1;
    t = _e22.y;
    let _e25 = x;
    let _e28 = t;
    let _e31 = clock;
    let _e36 = textureSample(pv_field_texture, pv_field_sampler, vec2<f32>((_e25 * 3f), ((_e28 * 0.38f) - (_e31 * 0.38f))));
    eddy = _e36;
    let _e38 = eddy;
    n = (dot(_e38, vec4<f32>(0.44f, 0.34f, 0.15f, 0.07f)) - 0.5f);
    let _e49 = x;
    let _e53 = n;
    let _e55 = t;
    strake = pow(max(0f, sin(((_e49 * 452.38934f) + ((3.46f * _e53) * _e55)))), 2f);
    let _e66 = x;
    scallop = (0.825f + (0.175f * cos((37.699f * _e66))));
    let _e74 = t;
    rim = exp((-19f * _e74));
    let _e79 = n;
    let _e83 = strake;
    intensity = clamp(((0.83f + (_e79 * 1.31f)) + (_e83 * 0.24f)), 0f, 1.4f);
    let _e92 = t;
    let _e96 = intensity;
    let _e98 = scallop;
    gaseous = ((pow((1f - _e92), 2.43f) * _e96) * _e98);
    let _e103 = rim;
    let _e108 = t;
    core = ((0.39f + (0.29f * _e103)) * exp((-9f * _e108)));
    let _e113 = rush;
    let _e114 = w_1;
    let _e116 = core;
    let _e117 = gaseous;
    let _e124 = layer_1;
    alpha = (((_e113 * _e114) * (_e116 + (_e117 * 0.345f))) * (1f - (0.27f * abs(_e124))));
    let _e138 = rim;
    let _e140 = gaseous;
    tint = mix(vec3<f32>(0.87f, 0.487f, 0.397f), vec3<f32>(1f, 0.84f, 0.64f), vec3((_e138 + (0.23f * _e140))));
    let _e146 = tint;
    let _e153 = t;
    tint = mix(_e146, vec3<f32>(0.29f, 0.44f, 0.84f), vec3(smoothstep(0.09f, 0.84f, _e153)));
    let _e157 = tint;
    let _e158 = alpha;
    pv_fragColor = vec4<f32>(_e157.x, _e157.y, _e157.z, _e158);
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    clock = _e19.pv_clock;
    let _e21 = pv_uniforms;
    rush = _e21.pv_rush;
    pv_main();
    return;
}

@fragment
fn main(@location(0) q: vec2<f32>, @location(1) w: f32, @location(2) layer: f32) -> FragmentOutput {
    q_1 = q;
    w_1 = w;
    layer_1 = layer;
    main_1();
    let _e34 = pv_fragColor;
    return FragmentOutput(_e34);
}
`,attributes:[{name:`uv`,type:`vec2`,size:2,location:0,columns:1}],uniforms:[{name:`clock`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`rush`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`age`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:144,textures:[{name:`field`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};