var e={label:`shock`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_power: f32,
    pv_jovian: f32,
}

struct VertexOutput {
    @location(0) vUV: vec2<f32>,
    @location(1) vRim: f32,
    @location(2) local: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vUV: vec2<f32>;
var<private> vRim: f32;
var<private> local: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec3<f32>;
    var noise: f32;
    var view: vec4<f32>;

    let _e23 = uv_1;
    vUV = _e23;
    let _e24 = position_1;
    p = _e24;
    let _e26 = uv_1;
    let _e30 = time;
    let _e34 = uv_1;
    let _e42 = uv_1;
    let _e46 = time;
    let _e50 = uv_1;
    noise = ((sin((((_e26.x * 125.66f) + (_e30 * 11f)) + (_e34.y * 8f))) * 0.23f) + (sin((((_e42.x * 31.416f) - (_e46 * 17f)) - (_e50.y * 22f))) * 0.28f));
    let _e60 = p;
    let _e62 = p;
    let _e65 = noise;
    let _e66 = uv_1;
    let _e72 = (_e62.xy * (1f + ((_e65 * _e66.y) * 0.39f)));
    p.x = _e72.x;
    p.y = _e72.y;
    let _e77 = p;
    local = _e77;
    let _e78 = modelViewMatrix;
    let _e79 = p;
    view = (_e78 * vec4<f32>(_e79.x, _e79.y, _e79.z, 1f));
    let _e88 = view;
    let _e92 = normalMatrix;
    let _e93 = normal_1;
    vRim = (1f - abs(dot(normalize(-(_e88.xyz)), normalize((_e92 * _e93)))));
    let _e100 = projectionMatrix;
    let _e101 = view;
    gl_Position = (_e100 * _e101);
    return;
}

fn main_1() {
    let _e24 = pv_uniforms;
    time = _e24.pv_time;
    let _e26 = pv_uniforms;
    modelViewMatrix = _e26.pv_modelViewMatrix;
    let _e28 = pv_uniforms;
    projectionMatrix = _e28.pv_projectionMatrix;
    let _e30 = pv_uniforms;
    normalMatrix = _e30.pv_normalMatrix;
    pv_main();
    let _e33 = gl_Position;
    let _e35 = gl_Position;
    gl_Position.z = ((_e33.z + _e35.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    uv_1 = uv;
    main_1();
    let _e40 = vUV;
    let _e42 = vRim;
    let _e44 = local;
    let _e46 = gl_Position;
    return VertexOutput(_e40, _e42, _e44, _e46);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_power: f32,
    pv_jovian: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> time: f32;
var<private> power: f32;
var<private> jovian: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_rand_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_rand_sampler: sampler;
var<private> vUV_1: vec2<f32>;
var<private> vRim_1: f32;
var<private> local_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn noise(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e24 = p_1;
    let _e28 = textureSample(pv_rand_texture, pv_rand_sampler, (_e24 / vec2(256f)));
    return _e28.x;
}

fn pv_main() {
    var st: vec2<f32>;
    var x: f32;
    var y: f32;
    var ridge: f32;
    var n1_: f32;
    var n2_: f32;
    var rough: f32;
    var tail: f32;
    var erosion: f32;
    var plume: f32;
    var lip: f32;
    var front: f32;
    var bright: f32;
    var fade: f32;
    var tint: vec3<f32>;
    var color: vec3<f32>;
    var density: f32;

    let _e22 = vUV_1;
    st = _e22;
    let _e24 = st;
    x = _e24.x;
    let _e27 = st;
    y = _e27.y;
    let _e31 = x;
    let _e34 = y;
    let _e36 = time;
    let _e41 = noise(vec2<f32>((66f * _e31), ((1.7f * _e34) - (_e36 * 1.6f))));
    ridge = _e41;
    let _e43 = x;
    let _e46 = ridge;
    let _e51 = y;
    let _e53 = time;
    let _e58 = noise(vec2<f32>(((_e43 * 123f) + (_e46 * 1.3f)), ((7f * _e51) - (_e53 * 4.8f))));
    n1_ = _e58;
    let _e60 = x;
    let _e63 = ridge;
    let _e68 = y;
    let _e70 = time;
    let _e75 = noise(vec2<f32>(((_e60 * 285f) - (_e63 * 1.6f)), ((18f * _e68) - (_e70 * 10f))));
    n2_ = _e75;
    let _e77 = ridge;
    let _e80 = n1_;
    let _e84 = n2_;
    rough = clamp((((_e77 * 0.57f) + (_e80 * 0.32f)) + (_e84 * 0.27f)), 0.01f, 1f);
    let _e94 = y;
    tail = smoothstep(0.15f, 0.83f, _e94);
    let _e98 = tail;
    let _e103 = tail;
    let _e107 = rough;
    erosion = smoothstep((0.23f + (_e98 * 0.53f)), (0.63f + (_e103 * 0.42f)), _e107);
    let _e111 = y;
    let _e116 = erosion;
    plume = (pow((1f - _e111), 2f) * (0.25f + (_e116 * 1.3f)));
    let _e122 = y;
    lip = exp((-(abs((_e122 - 0.147f))) * 22f));
    let _e134 = y;
    front = (1f - smoothstep(0f, 0.24f, _e134));
    let _e138 = lip;
    let _e141 = front;
    let _e145 = plume;
    let _e146 = power;
    let _e150 = vRim_1;
    let _e151 = vRim_1;
    bright = ((((_e138 * 1.45f) + (_e141 * 1.3f)) + (_e145 * _e146)) * (0.36f + ((_e150 * _e151) * 1.96f)));
    let _e160 = power;
    fade = smoothstep(0f, 0.22f, _e160);
    let _e171 = jovian;
    tint = mix(vec3<f32>(1f, 0.112f, 0.024f), vec3<f32>(0.39f, 0.45f, 1f), vec3((_e171 * 0.6f)));
    let _e177 = tint;
    let _e182 = bright;
    color = mix(_e177, vec3<f32>(1f, 0.5f, 0.105f), vec3(clamp((_e182 * 0.73f), 0f, 1f)));
    let _e191 = color;
    let _e196 = lip;
    let _e197 = front;
    let _e199 = power;
    let _e202 = bright;
    color = mix(_e191, vec3<f32>(1f, 0.895f, 0.75f), vec3(clamp((((_e196 + _e197) * _e199) + (0.18f * _e202)), 0f, 1f)));
    let _e210 = color;
    let _e215 = jovian;
    let _e217 = erosion;
    color = (_e210 + ((vec3<f32>(0.24f, 0.34f, 0.58f) * _e215) * _e217));
    let _e220 = power;
    let _e222 = vRim_1;
    let _e227 = bright;
    let _e232 = y;
    density = (((_e220 * (0.25f + (_e222 * 0.75f))) * _e227) * (1f - smoothstep(0.4f, 0.99f, _e232)));
    let _e237 = color;
    let _e238 = fade;
    let _e240 = density;
    pv_fragColor = vec4<f32>(_e237.x, _e237.y, _e237.z, (_e238 * min(0.76f, (_e240 * 0.71f))));
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    time = _e22.pv_time;
    let _e24 = pv_uniforms;
    power = _e24.pv_power;
    let _e26 = pv_uniforms;
    jovian = _e26.pv_jovian;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vUV: vec2<f32>, @location(1) vRim: f32, @location(2) local: vec3<f32>) -> FragmentOutput {
    vUV_1 = vUV;
    vRim_1 = vRim;
    local_1 = local;
    main_1();
    let _e38 = pv_fragColor;
    return FragmentOutput(_e38);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`power`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`jovian`,type:`float`,count:1,array:!1,offset:196,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:208,textures:[{name:`rand`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};