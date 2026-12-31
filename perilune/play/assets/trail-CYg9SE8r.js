var e={label:`trail`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_tint: vec3<f32>,
}

struct VertexOutput {
    @location(0) seed: vec3<f32>,
    @location(1) fog: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> seed: vec3<f32>;
var<private> fog: f32;
var<private> parcel_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_2: vec2<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var age: f32;
    var h: f32;
    var cold: f32;
    var life: f32;
    var root: f32;
    var size: f32;
    var at: vec3<f32>;
    var rnd: f32;
    var wave: f32;
    var breeze: vec2<f32>;
    var center: vec4<f32>;
    var uv_1: vec2<f32>;
    var p: vec2<f32>;
    var ang: f32;

    let _e17 = time;
    let _e18 = parcel_1;
    age = (_e17 - _e18.w);
    let _e22 = parcel_1;
    h = _e22.y;
    let _e27 = h;
    let _e32 = h;
    cold = (smoothstep(2100f, 7800f, _e27) * (1f - smoothstep(9600f, 17400f, _e32)));
    let _e39 = cold;
    life = mix(13f, 37f, _e39);
    let _e43 = age;
    root = sqrt(max(0f, _e43));
    let _e51 = h;
    let _e57 = root;
    size = ((15f + (26f * smoothstep(0f, 23000f, _e51))) * (1f + (0.88f * _e57)));
    let _e62 = parcel_1;
    at = _e62.xyz;
    let _e66 = gl_InstanceIndex_1;
    rnd = fract((f32(_e66) * 0.618034f));
    let _e72 = parcel_1;
    let _e78 = parcel_1;
    wave = (sin((_e72.w * 6.41f)) + (0.55f * cos((_e78.w * 15.3f))));
    let _e88 = h;
    let _e92 = h;
    breeze = vec2<f32>((2.7f + (0.00037f * _e88)), (1.9f * sin((_e92 * 0.00092f))));
    let _e99 = at;
    let _e101 = at;
    let _e103 = age;
    let _e104 = breeze;
    let _e106 = (_e101.xz + (_e103 * _e104));
    at.x = _e106.x;
    at.z = _e106.y;
    let _e112 = at;
    let _e115 = age;
    at.y = (_e112.y + (1.2f * _e115));
    let _e118 = at;
    let _e120 = at;
    let _e123 = size;
    let _e125 = wave;
    let _e126 = parcel_1;
    let _e133 = (_e120.xz + ((0.085f * _e123) * vec2<f32>(_e125, cos((_e126.w * 8.46f)))));
    at.x = _e133.x;
    at.z = _e133.y;
    let _e138 = modelViewMatrix;
    let _e139 = at;
    center = (_e138 * vec4<f32>(_e139.x, _e139.y, _e139.z, 1f));
    let _e147 = position_1;
    uv_1 = _e147.xy;
    let _e150 = uv_1;
    let _e151 = size;
    p = (_e150 * _e151);
    let _e154 = rnd;
    let _e157 = root;
    ang = ((_e154 * 6.283185f) + (_e157 * 0.26f));
    let _e162 = center;
    let _e164 = center;
    let _e166 = ang;
    let _e168 = ang;
    let _e170 = ang;
    let _e173 = ang;
    let _e178 = p;
    let _e180 = (_e164.xy + (mat2x2<f32>(vec2<f32>(cos(_e166), sin(_e168)), vec2<f32>(-(sin(_e170)), cos(_e173))) * _e178));
    center.x = _e180.x;
    center.y = _e180.y;
    let _e187 = cold;
    let _e192 = h;
    let _e198 = h;
    fog = (((0.23f + (0.46f * _e187)) * smoothstep(12f, 82f, _e192)) * (1f - smoothstep(12500f, 28200f, _e198)));
    let _e202 = fog;
    let _e205 = age;
    let _e208 = life;
    let _e211 = life;
    let _e212 = age;
    fog = (_e202 * (smoothstep(0f, 0.28f, _e205) * (1f - smoothstep((_e208 * 0.22f), _e211, _e212))));
    let _e217 = fog;
    let _e218 = size;
    let _e221 = size;
    let _e224 = center;
    fog = (_e217 * smoothstep((_e218 * 0.67f), (_e221 * 1.65f), -(_e224.z)));
    let _e229 = uv_1;
    let _e230 = rnd;
    let _e231 = age;
    seed = vec3<f32>(_e229.x, _e229.y, (_e230 + (_e231 * 0.0013f)));
    let _e239 = projectionMatrix;
    let _e240 = center;
    gl_Position = (_e239 * _e240);
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    time = _e19.pv_time;
    let _e21 = pv_uniforms;
    modelViewMatrix = _e21.pv_modelViewMatrix;
    let _e23 = pv_uniforms;
    projectionMatrix = _e23.pv_projectionMatrix;
    pv_main();
    let _e26 = gl_Position;
    let _e28 = gl_Position;
    gl_Position.z = ((_e26.z + _e28.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) parcel: vec4<f32>, @location(1) position: vec3<f32>, @location(2) uv: vec2<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    parcel_1 = parcel;
    position_1 = position;
    uv_2 = uv;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e34 = seed;
    let _e36 = fog;
    let _e38 = gl_Position;
    return VertexOutput(_e34, _e36, _e38);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_tint: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> tint: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_field_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_field_sampler: sampler;
var<private> seed_1: vec3<f32>;
var<private> fog_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;
    var weather: vec4<f32>;
    var n: f32;
    var cloud: f32;
    var color: vec3<f32>;

    let _e15 = fog_1;
    if (_e15 < 0.002f) {
        discard;
    }
    let _e18 = seed_1;
    p = _e18.xy;
    let _e21 = p;
    let _e24 = seed_1;
    let _e31 = textureSample(pv_field_texture, pv_field_sampler, ((_e21 * 0.105f) + (_e24.z * vec2<f32>(3.2f, 1.47f))));
    weather = _e31;
    let _e33 = weather;
    n = (dot(_e33, vec4<f32>(0.48f, 0.27f, 0.15f, 0.1f)) - 0.5f);
    let _e46 = p;
    let _e47 = p;
    let _e50 = n;
    cloud = (1f - smoothstep(0.012f, 0.9f, (dot(_e46, _e47) + (0.78f * _e50))));
    let _e56 = tint;
    let _e59 = n;
    let _e63 = p;
    color = (_e56 * ((1f + (0.32f * _e59)) + (0.19f * _e63.y)));
    let _e69 = color;
    let _e70 = cloud;
    let _e71 = fog_1;
    let _e74 = n;
    pv_fragColor = vec4<f32>(_e69.x, _e69.y, _e69.z, ((_e70 * _e71) * clamp((0.65f + (_e74 * 1.46f)), 0f, 1f)));
    return;
}

fn main_1() {
    let _e15 = pv_uniforms;
    tint = _e15.pv_tint;
    pv_main();
    return;
}

@fragment
fn main(@location(0) seed: vec3<f32>, @location(1) fog: f32) -> FragmentOutput {
    seed_1 = seed;
    fog_1 = fog;
    main_1();
    let _e26 = pv_fragColor;
    return FragmentOutput(_e26);
}
`,attributes:[{name:`parcel`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:160,textures:[{name:`field`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};