var e={label:`ice`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_pixels: f32,
    pv_pole: vec3<f32>,
    pv_sun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_lit: f32,
}

struct VertexOutput {
    @location(0) surface: vec3<f32>,
    @location(1) smoothN: vec3<f32>,
    @location(2) eye: vec3<f32>,
    @location(3) seed: f32,
    @location(4) sunlight: f32,
    @location(5) power: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> pixels: f32;
var<private> pole: vec3<f32>;
var<private> sun: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> surface: vec3<f32>;
var<private> smoothN: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> seed: f32;
var<private> sunlight: f32;
var<private> power: f32;
var<private> centerSize_1: vec4<f32>;
var<private> grain_1: f32;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e35 = a_1;
    c = cos(_e35);
    let _e38 = a_1;
    s = sin(_e38);
    let _e41 = c;
    let _e42 = s;
    let _e43 = s;
    let _e45 = c;
    return mat2x2<f32>(vec2<f32>(_e41, _e42), vec2<f32>(-(_e43), _e45));
}

fn pv_main() {
    var r: f32;
    var p: vec3<f32>;
    var q: vec3<f32>;
    var stretch: vec3<f32>;
    var jag: f32;
    var pitch: mat2x2<f32>;
    var roll: mat2x2<f32>;

    let _e33 = centerSize_1;
    r = _e33.w;
    let _e36 = centerSize_1;
    p = _e36.xyz;
    let _e39 = grain_1;
    seed = _e39;
    let _e43 = seed;
    let _e49 = sun;
    let _e50 = pole;
    let _e54 = p;
    let _e55 = pole;
    sunlight = clamp(((0.19f + (0.64f * fract((136.1f * _e43)))) + (((0.27f * sign(dot(_e49, _e50))) * dot(_e54, _e55)) * 0.23f)), 0.12f, 1f);
    let _e64 = cameraPosition;
    let _e65 = p;
    eye = normalize((_e64 - _e65));
    let _e68 = position_1;
    q = _e68;
    let _e72 = seed;
    let _e80 = seed;
    let _e88 = seed;
    stretch = vec3<f32>((1f + (0.27f * fract((_e72 * 7.31f)))), (0.62f + (0.42f * fract((_e80 * 571f)))), (0.7f + (0.39f * fract((_e88 * 52.01f)))));
    let _e98 = q;
    let _e105 = seed;
    let _e113 = q;
    let _e120 = seed;
    jag = ((0.94f + (0.094f * sin((dot(_e98, vec3<f32>(11.9f, 18.42f, -7.42f)) + (_e105 * 83.13f))))) + (0.069f * sin((dot(_e113, vec3<f32>(4f, 2f, -7f)) + (_e120 * 61.18f)))));
    let _e128 = q;
    surface = _e128;
    let _e129 = q;
    let _e130 = stretch;
    smoothN = normalize((_e129 / _e130));
    let _e133 = q;
    let _e134 = stretch;
    let _e135 = jag;
    q = (_e133 * (_e134 * _e135));
    let _e139 = seed;
    let _e142 = time;
    let _e145 = seed;
    let _e152 = turn(((218.1f * _e139) + ((0.24f * _e142) * (fract((421f * _e145)) - 0.5f))));
    pitch = _e152;
    let _e155 = seed;
    let _e158 = time;
    let _e161 = seed;
    let _e168 = turn(((828.7f * _e155) + ((0.14f * _e158) * (fract((871f * _e161)) - 0.5f))));
    roll = _e168;
    let _e170 = q;
    let _e172 = pitch;
    let _e173 = q;
    let _e175 = (_e172 * _e173.yz);
    q.y = _e175.x;
    q.z = _e175.y;
    let _e180 = q;
    let _e182 = roll;
    let _e183 = q;
    let _e185 = (_e182 * _e183.xy);
    q.x = _e185.x;
    q.y = _e185.y;
    let _e190 = smoothN;
    let _e192 = pitch;
    let _e193 = smoothN;
    let _e195 = (_e192 * _e193.yz);
    smoothN.y = _e195.x;
    smoothN.z = _e195.y;
    let _e200 = smoothN;
    let _e202 = roll;
    let _e203 = smoothN;
    let _e205 = (_e202 * _e203.xy);
    smoothN.x = _e205.x;
    smoothN.y = _e205.y;
    let _e211 = projectionMatrix;
    let _e212 = modelViewMatrix;
    let _e214 = p;
    let _e215 = r;
    let _e216 = q;
    let _e218 = (_e214 + (_e215 * _e216));
    gl_Position = ((_e211 * _e212) * vec4<f32>(_e218.x, _e218.y, _e218.z, 1f));
    power = 1f;
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    time = _e34.pv_time;
    let _e36 = pv_uniforms;
    pixels = _e36.pv_pixels;
    let _e38 = pv_uniforms;
    pole = _e38.pv_pole;
    let _e40 = pv_uniforms;
    sun = _e40.pv_sun;
    let _e42 = pv_uniforms;
    modelViewMatrix = _e42.pv_modelViewMatrix;
    let _e44 = pv_uniforms;
    projectionMatrix = _e44.pv_projectionMatrix;
    let _e46 = pv_uniforms;
    cameraPosition = _e46.pv_cameraPosition;
    pv_main();
    let _e49 = gl_Position;
    let _e51 = gl_Position;
    gl_Position.z = ((_e49.z + _e51.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) centerSize: vec4<f32>, @location(1) grain: f32, @location(2) position: vec3<f32>) -> VertexOutput {
    centerSize_1 = centerSize;
    grain_1 = grain;
    position_1 = position;
    main_1();
    let _e56 = surface;
    let _e58 = smoothN;
    let _e60 = eye;
    let _e62 = seed;
    let _e64 = sunlight;
    let _e66 = power;
    let _e68 = gl_Position;
    return VertexOutput(_e56, _e58, _e60, _e62, _e64, _e66, _e68);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_pixels: f32,
    pv_pole: vec3<f32>,
    pv_sun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_lit: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sun: vec3<f32>;
var<private> lit: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> surface_1: vec3<f32>;
var<private> smoothN_1: vec3<f32>;
var<private> eye_1: vec3<f32>;
var<private> seed_1: f32;
var<private> sunlight_1: f32;
var<private> power_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e30 = value_1;
    let _e31 = dpdy(_e30);
    return -(_e31);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e30 = value_3;
    let _e31 = dpdy(_e30);
    return -(_e31);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e30 = value_5;
    let _e31 = dpdy(_e30);
    return -(_e31);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e30 = value_7;
    let _e31 = dpdy(_e30);
    return -(_e31);
}

fn crystal(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a: vec2<f32>;
    var d: vec2<f32>;

    p_1 = p;
    let _e30 = p_1;
    a = floor(_e30);
    let _e33 = p_1;
    d = fract(_e33);
    let _e36 = a;
    let _e37 = d;
    let _e38 = d;
    let _e42 = d;
    let _e55 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e36 + ((_e37 * _e38) * (vec2(3f) - (2f * _e42)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e55.x;
}

fn pv_main() {
    var n: vec3<f32>;
    var albedo: f32 = 0.95f;
    var actual: vec3<f32>;
    var uv: vec2<f32>;
    var uv2_: vec2<f32>;
    var a_1: f32;
    var chunks: vec3<f32>;
    var lambert: f32;
    var rim: f32;
    var glint: f32;
    var tint: vec3<f32>;
    var irradiance: f32;
    var light: vec3<f32>;
    var c: vec3<f32>;

    let _e31 = surface_1;
    let _e32 = dpdx(_e31);
    let _e33 = surface_1;
    let _e34 = pv_dFdy_2(_e33);
    actual = normalize(cross(_e32, _e34));
    let _e38 = surface_1;
    let _e40 = surface_1;
    let _e47 = seed_1;
    let _e50 = seed_1;
    uv = ((_e38.xy + (_e40.z * vec2<f32>(0.71f, 0.34f))) + vec2<f32>((_e47 * 48f), (_e50 * 13f)));
    let _e56 = surface_1;
    let _e58 = surface_1;
    let _e66 = seed_1;
    let _e69 = seed_1;
    uv2_ = ((_e56.zy + (_e58.x * vec2<f32>(-0.37f, 0.68f))) + vec2<f32>((_e66 * 17f), (_e69 * 45f)));
    let _e75 = uv;
    let _e78 = crystal((_e75 * 8.7f));
    let _e80 = uv2_;
    let _e83 = crystal((_e80 * 17.9f));
    let _e87 = uv;
    let _e90 = crystal((_e87 * 37f));
    let _e94 = uv2_;
    let _e97 = crystal((_e94 * 127f));
    a_1 = (((_e78 + (0.54f * _e83)) + (0.34f * _e90)) + (0.17f * _e97));
    let _e102 = a_1;
    albedo = (0.57f + (_e102 * 0.39f));
    let _e106 = smoothN_1;
    n = normalize(_e106);
    let _e108 = n;
    let _e109 = dpdx(_e108);
    let _e110 = n;
    let _e111 = pv_dFdy_2(_e110);
    chunks = normalize(cross(_e109, _e111));
    let _e115 = n;
    let _e118 = chunks;
    let _e122 = actual;
    let _e123 = a_1;
    n = normalize((((_e115 * 0.61f) + (_e118 * 0.39f)) + ((_e122 * (_e123 - 0.97f)) * 0.26f)));
    let _e132 = n;
    let _e133 = sun;
    lambert = max(0f, dot(_e132, _e133));
    let _e138 = n;
    let _e139 = eye_1;
    rim = pow((1f - clamp(dot(_e138, _e139), 0f, 1f)), 3f);
    let _e149 = sun;
    let _e151 = n;
    let _e153 = eye_1;
    glint = pow(max(0f, dot(reflect(-(_e149), _e151), _e153)), 31f);
    let _e167 = seed_1;
    tint = mix(vec3<f32>(0.69f, 0.8f, 0.97f), vec3<f32>(1.09f, 0.979f, 0.81f), vec3(fract((_e167 * 681f))));
    let _e176 = sunlight_1;
    irradiance = (0.24f + (0.76f * _e176));
    let _e186 = lit;
    let _e190 = lit;
    let _e191 = irradiance;
    let _e195 = lambert;
    light = ((vec3<f32>(0.11f, 0.144f, 0.186f) * (0.43f + (0.57f * _e186))) + (((_e190 * _e191) * (0.139f + (1.15f * _e195))) * vec3<f32>(1f, 0.98f, 0.93f)));
    let _e206 = tint;
    let _e207 = albedo;
    let _e211 = seed_1;
    let _e218 = light;
    c = (((_e206 * _e207) * (0.75f + (0.28f * fract((_e211 * 59f))))) * _e218);
    let _e221 = c;
    let _e222 = lit;
    let _e224 = rim;
    let _e227 = glint;
    c = (_e221 + ((_e222 * ((0.07f * _e224) + (0.58f * _e227))) * vec3<f32>(0.77f, 0.91f, 1f)));
    let _e237 = c;
    c = (_e237 + vec3<f32>(0.013f, 0.014f, 0.017f));
    let _e243 = c;
    let _e244 = power_1;
    let _e245 = (_e243 * _e244);
    pv_fragColor = vec4<f32>(_e245.x, _e245.y, _e245.z, 1f);
    return;
}

fn main_1() {
    let _e28 = pv_uniforms;
    sun = _e28.pv_sun;
    let _e30 = pv_uniforms;
    lit = _e30.pv_lit;
    pv_main();
    return;
}

@fragment
fn main(@location(0) surface: vec3<f32>, @location(1) smoothN: vec3<f32>, @location(2) eye: vec3<f32>, @location(3) seed: f32, @location(4) sunlight: f32, @location(5) power: f32) -> FragmentOutput {
    surface_1 = surface;
    smoothN_1 = smoothN;
    eye_1 = eye;
    seed_1 = seed;
    sunlight_1 = sunlight;
    power_1 = power;
    main_1();
    let _e52 = pv_fragColor;
    return FragmentOutput(_e52);
}
`,attributes:[{name:`centerSize`,type:`vec4`,size:4,location:0,columns:1},{name:`grain`,type:`float`,size:1,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`pixels`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`pole`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`sun`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`lit`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:192,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};