var e={label:`vent`,vertex:`struct PeriluneUniforms {
    pv_clock: f32,
    pv_lift: f32,
    pv_steam: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_daylight: f32,
    pv_fire: f32,
}

struct VertexOutput {
    @location(0) q: vec2<f32>,
    @location(1) offset: vec2<f32>,
    @location(2) colour: vec3<f32>,
    @location(3) opacity: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> clock: f32;
var<private> lift: f32;
var<private> steam: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> q: vec2<f32>;
var<private> offset: vec2<f32>;
var<private> colour: vec3<f32>;
var<private> opacity: f32;
var<private> position_1: vec3<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var start: vec3<f32>;
    var path: vec4<f32>;
    var phase: vec4<f32>;
    var turb: vec4<f32>;
    var t: f32;
    var age: f32;
    var speed: f32;
    var reach: f32;
    var pos: vec3<f32>;
    var center: vec4<f32>;
    var radius: f32;
    var fade: f32;

    let _e32 = instanceMatrix[3];
    start = _e32.xyz;
    let _e35 = start;
    let _e37 = normalize(_e35.xy);
    let _e40 = instanceMatrix[0];
    let _e41 = _e40.xy;
    path = vec4<f32>(_e37.x, _e37.y, _e41.x, _e41.y);
    let _e50 = instanceMatrix[0];
    let _e54 = instanceMatrix[1];
    let _e55 = _e54.xyz;
    phase = vec4<f32>(_e50.z, _e55.x, _e55.y, _e55.z);
    let _e63 = instanceMatrix[2];
    let _e64 = _e63.xyz;
    let _e65 = phase;
    turb = vec4<f32>(_e64.x, _e64.y, _e64.z, fract((_e65.z * 11f)));
    let _e75 = clock;
    let _e76 = phase;
    let _e79 = phase;
    t = fract(((_e75 * _e76.x) + _e79.y));
    let _e84 = t;
    let _e85 = t;
    age = (_e84 * _e85);
    let _e88 = path;
    speed = _e88.z;
    let _e94 = t;
    let _e98 = speed;
    reach = (((1f - exp((-3.3f * _e94))) * _e98) * 1.275f);
    let _e103 = start;
    pos = _e103;
    let _e105 = pos;
    let _e107 = pos;
    let _e109 = path;
    let _e111 = reach;
    let _e117 = age;
    let _e119 = speed;
    let _e122 = (_e107.xy + ((_e109.xy * _e111) + ((vec2<f32>(0.73f, -0.84f) * _e117) * _e119)));
    pos.x = _e122.x;
    pos.y = _e122.y;
    let _e127 = pos;
    let _e129 = pos;
    let _e131 = turb;
    let _e134 = t;
    let _e136 = phase;
    let _e141 = turb;
    let _e144 = t;
    let _e146 = phase;
    let _e153 = t;
    let _e156 = age;
    let _e160 = (_e129.xy + (vec2<f32>((_e131.x * sin(((8f * _e134) + _e136.y))), (_e141.y * cos(((9f * _e144) + _e146.z)))) * ((0.32f * _e153) + (1.6f * _e156))));
    pos.x = _e160.x;
    pos.y = _e160.y;
    let _e166 = pos;
    let _e168 = t;
    let _e169 = phase;
    let _e172 = age;
    let _e173 = speed;
    let _e175 = lift;
    let _e180 = turb;
    pos.z = (_e166.z + ((_e168 * _e169.w) + (_e172 * ((_e173 * (2.46f + (_e175 * 6f))) + (_e180.z * 3f)))));
    let _e188 = modelViewMatrix;
    let _e189 = pos;
    center = (_e188 * vec4<f32>(_e189.x, _e189.y, _e189.z, 1f));
    let _e197 = path;
    let _e200 = speed;
    let _e202 = t;
    let _e205 = age;
    let _e212 = lift;
    let _e213 = age;
    radius = ((_e197.w * (0.19f + (_e200 * ((0.38f * _e202) + (0.884f * _e205))))) * (1f + ((_e212 * _e213) * 1.14f)));
    let _e220 = radius;
    let _e223 = radius;
    let _e226 = center;
    fade = smoothstep((_e220 * 0.64f), (_e223 * 2.7f), -(_e226.z));
    let _e231 = position_1;
    q = (_e231.xy * 2f);
    let _e235 = center;
    let _e237 = center;
    let _e239 = q;
    let _e240 = radius;
    let _e242 = (_e237.xy + (_e239 * _e240));
    center.x = _e242.x;
    center.y = _e242.y;
    let _e247 = steam;
    let _e248 = fade;
    let _e253 = t;
    let _e259 = t;
    opacity = (((_e247 * _e248) * (1f - smoothstep(0.24f, 1f, _e253))) * smoothstep(0f, 0.09f, _e259));
    let _e272 = turb;
    colour = mix(vec3<f32>(0.32f, 0.43f, 0.58f), vec3<f32>(0.99f, 1f, 1f), vec3((0.54f + (0.32f * _e272.w))));
    let _e278 = phase;
    let _e280 = turb;
    let _e282 = t;
    offset = (_e278.yz + ((_e280.xy * _e282) * 0.1f));
    let _e288 = projectionMatrix;
    let _e289 = center;
    gl_Position = (_e288 * _e289);
    return;
}

fn main_1() {
    let _e31 = pv_uniforms;
    clock = _e31.pv_clock;
    let _e33 = pv_uniforms;
    lift = _e33.pv_lift;
    let _e35 = pv_uniforms;
    steam = _e35.pv_steam;
    let _e37 = pv_uniforms;
    modelViewMatrix = _e37.pv_modelViewMatrix;
    let _e39 = pv_uniforms;
    projectionMatrix = _e39.pv_projectionMatrix;
    let _e41 = pv_instanceMatrix_0_1;
    let _e42 = pv_instanceMatrix_1_1;
    let _e43 = pv_instanceMatrix_2_1;
    let _e44 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e41.x, _e41.y, _e41.z, _e41.w), vec4<f32>(_e42.x, _e42.y, _e42.z, _e42.w), vec4<f32>(_e43.x, _e43.y, _e43.z, _e43.w), vec4<f32>(_e44.x, _e44.y, _e44.z, _e44.w));
    pv_main();
    let _e67 = gl_Position;
    let _e69 = gl_Position;
    gl_Position.z = ((_e67.z + _e69.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) pv_instanceMatrix_0_: vec4<f32>, @location(2) pv_instanceMatrix_1_: vec4<f32>, @location(3) pv_instanceMatrix_2_: vec4<f32>, @location(4) pv_instanceMatrix_3_: vec4<f32>) -> VertexOutput {
    position_1 = position;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    main_1();
    let _e56 = q;
    let _e58 = offset;
    let _e60 = colour;
    let _e62 = opacity;
    let _e64 = gl_Position;
    return VertexOutput(_e56, _e58, _e60, _e62, _e64);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_clock: f32,
    pv_lift: f32,
    pv_steam: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_daylight: f32,
    pv_fire: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> daylight: f32;
var<private> fire: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_field_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_field_sampler: sampler;
var<private> q_1: vec2<f32>;
var<private> offset_1: vec2<f32>;
var<private> colour_1: vec3<f32>;
var<private> opacity_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var cell: vec4<f32>;
    var n: f32;
    var fog: f32;
    var tint: vec3<f32>;

    let _e24 = q_1;
    let _e27 = offset_1;
    let _e29 = textureSample(pv_field_texture, pv_field_sampler, ((_e24 * 0.176f) + _e27));
    cell = _e29;
    let _e31 = cell;
    n = (dot(_e31, vec4<f32>(0.42f, 0.27f, 0.19f, 0.12f)) - 0.5f);
    let _e44 = q_1;
    let _e45 = q_1;
    let _e48 = n;
    fog = (1f - smoothstep(0f, 0.91f, (dot(_e44, _e45) + (0.53f * _e48))));
    let _e54 = fog;
    let _e56 = n;
    fog = (_e54 * clamp((0.65f + (_e56 * 1.6f)), 0f, 1f));
    let _e64 = colour_1;
    let _e65 = daylight;
    let _e68 = fire;
    let _e79 = cell;
    let _e84 = q_1;
    tint = ((_e64 * (vec3((_e65 + 0.088f)) + (_e68 * vec3<f32>(1f, 0.51f, 0.27f)))) * ((1.04f + (0.22f * _e79.w)) + (0.22f * _e84.y)));
    let _e90 = tint;
    let _e91 = opacity_1;
    let _e92 = fog;
    pv_fragColor = vec4<f32>(_e90.x, _e90.y, _e90.z, ((_e91 * _e92) * 0.58f));
    return;
}

fn main_1() {
    let _e24 = pv_uniforms;
    daylight = _e24.pv_daylight;
    let _e26 = pv_uniforms;
    fire = _e26.pv_fire;
    pv_main();
    return;
}

@fragment
fn main(@location(0) q: vec2<f32>, @location(1) offset: vec2<f32>, @location(2) colour: vec3<f32>, @location(3) opacity: f32) -> FragmentOutput {
    q_1 = q;
    offset_1 = offset;
    colour_1 = colour;
    opacity_1 = opacity;
    main_1();
    let _e42 = pv_fragColor;
    return FragmentOutput(_e42);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:1,columns:4}],uniforms:[{name:`clock`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`lift`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`steam`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`daylight`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`fire`,type:`float`,count:1,array:!1,offset:148,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:160,textures:[{name:`field`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};