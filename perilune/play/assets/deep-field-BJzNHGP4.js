var e={label:`deep-field`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_deepGain: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) vRay: vec3<f32>,
    @location(1) vScreen: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> uRight: vec3<f32>;
var<private> uUp: vec3<f32>;
var<private> uLook: vec3<f32>;
var<private> uSize: vec2<f32>;
var<private> uClip: vec4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vRay: vec3<f32>;
var<private> vScreen: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;

    let _e23 = position_1;
    let _e25 = uClip;
    let _e28 = uClip;
    p = ((_e23.xy * _e25.zw) + _e28.xy);
    let _e32 = p;
    vScreen = _e32;
    let _e33 = uLook;
    let _e34 = uRight;
    let _e35 = p;
    let _e38 = uSize;
    let _e42 = uUp;
    let _e43 = p;
    let _e46 = uSize;
    vRay = ((_e33 + ((_e34 * _e35.x) * _e38.x)) + ((_e42 * _e43.y) * _e46.y));
    let _e51 = p;
    gl_Position = vec4<f32>(_e51.x, _e51.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e24 = pv_uniforms;
    uRight = _e24.pv_uRight;
    let _e26 = pv_uniforms;
    uUp = _e26.pv_uUp;
    let _e28 = pv_uniforms;
    uLook = _e28.pv_uLook;
    let _e30 = pv_uniforms;
    uSize = _e30.pv_uSize;
    let _e32 = pv_uniforms;
    uClip = _e32.pv_uClip;
    pv_main();
    let _e35 = gl_Position;
    let _e37 = gl_Position;
    gl_Position.z = ((_e35.z + _e37.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e34 = vRay;
    let _e36 = vScreen;
    let _e38 = gl_Position;
    return VertexOutput(_e34, _e36, _e38);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_deepGain: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> deepGain: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_galaxyNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_galaxyNoise_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e24 = value_1;
    let _e25 = dpdy(_e24);
    return -(_e25);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e24 = value_3;
    let _e25 = dpdy(_e24);
    return -(_e25);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e24 = value_5;
    let _e25 = dpdy(_e24);
    return -(_e25);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e24 = value_7;
    let _e25 = dpdy(_e24);
    return -(_e25);
}

fn fieldHash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e24 = p_1;
    q = fract((vec3<f32>(_e24.xyx) * vec3<f32>(0.1031f, 0.11369f, 0.13787f)));
    let _e34 = q;
    let _e35 = q;
    let _e36 = q;
    q = (_e34 + vec3(dot(_e35, (_e36.yzx + vec3(19.19f)))));
    let _e44 = q;
    let _e46 = q;
    let _e49 = q;
    return fract(((_e44.x + _e46.y) * _e49.z));
}

fn fieldNoise(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e24 = p_3;
    let _e32 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, ((_e24 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e32.x;
}

fn deepPopulation(uv: vec2<f32>, pixel: f32, grid: f32, limit: f32, strength: f32) -> vec3<f32> {
    var uv_1: vec2<f32>;
    var pixel_1: f32;
    var grid_1: f32;
    var limit_1: f32;
    var strength_1: f32;
    var p_4: vec2<f32>;
    var cell: vec2<f32>;
    var random: vec4<f32>;
    var q_1: vec2<f32>;
    var angle: f32;
    var c: f32;
    var s: f32;
    var disk: vec2<f32>;
    var light: f32;
    var size: f32;
    var axis: f32;
    var blur: f32;
    var breadth: vec2<f32>;
    var x: vec2<f32>;
    var r: f32;
    var core: f32;
    var halo: f32;
    var soft: f32;
    var visible: f32;
    var activity: f32;
    var old: vec3<f32> = vec3<f32>(1f, 0.765f, 0.585f);
    var young: vec3<f32> = vec3<f32>(0.57f, 0.74f, 1f);
    var color: vec3<f32>;

    uv_1 = uv;
    pixel_1 = pixel;
    grid_1 = grid;
    limit_1 = limit;
    strength_1 = strength;
    let _e32 = uv_1;
    let _e33 = grid_1;
    p_4 = (_e32 * _e33);
    let _e36 = p_4;
    cell = floor(_e36);
    let _e39 = cell;
    let _e48 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, fract(((_e39 + vec2(0.5f)) / vec2(256f))), 0f);
    random = _e48;
    let _e50 = random;
    let _e52 = limit_1;
    if (_e50.x < _e52) {
        return vec3(0f);
    }
    let _e56 = p_4;
    let _e60 = random;
    q_1 = (fract(_e56) - (vec2(0.5f) + ((_e60.yz - vec2(0.5f)) * 0.51f)));
    let _e71 = random;
    angle = (6.2831855f * _e71.w);
    let _e75 = angle;
    c = cos(_e75);
    let _e78 = angle;
    s = sin(_e78);
    let _e81 = q_1;
    let _e83 = c;
    let _e85 = q_1;
    let _e87 = s;
    let _e90 = q_1;
    let _e92 = s;
    let _e94 = q_1;
    let _e96 = c;
    disk = vec2<f32>(((_e81.x * _e83) - (_e85.y * _e87)), ((_e90.x * _e92) + (_e94.y * _e96)));
    let _e101 = random;
    let _e103 = limit_1;
    let _e106 = limit_1;
    light = pow(((_e101.x - _e103) / (1f - _e106)), 2.3f);
    let _e114 = light;
    let _e118 = random;
    size = (mix(0.013f, 0.109f, _e114) * (0.72f + (0.38f * _e118.z)));
    let _e124 = size;
    let _e125 = size;
    let _e128 = random;
    axis = min(_e124, (_e125 * (0.21f + (0.7f * _e128.y))));
    let _e135 = pixel_1;
    let _e136 = grid_1;
    blur = clamp(((_e135 * _e136) * 0.63f), 0.0004f, 0.26f);
    let _e144 = size;
    let _e145 = size;
    let _e147 = axis;
    let _e148 = axis;
    let _e151 = blur;
    let _e152 = blur;
    breadth = sqrt((vec2<f32>((_e144 * _e145), (_e147 * _e148)) + vec2((_e151 * _e152))));
    let _e158 = disk;
    let _e159 = breadth;
    x = (_e158 / _e159);
    let _e162 = x;
    let _e163 = x;
    r = dot(_e162, _e163);
    let _e166 = r;
    core = exp((-(_e166) * 1.1f));
    let _e173 = r;
    halo = (0.17f * exp((-(_e173) * 0.36f)));
    let _e180 = core;
    let _e181 = halo;
    soft = (_e180 + _e181);
    let _e184 = size;
    let _e185 = axis;
    let _e187 = breadth;
    let _e189 = breadth;
    visible = ((_e184 * _e185) / (_e187.x * _e189.y));
    let _e194 = cell;
    let _e198 = fieldHash((_e194 + vec2(19.16f)));
    activity = _e198;
    let _e210 = old;
    let _e211 = young;
    let _e212 = activity;
    let _e217 = random;
    color = (mix(_e210, _e211, vec3(_e212)) * (0.8f + (0.2f * _e217.z)));
    let _e223 = color;
    let _e224 = soft;
    let _e226 = visible;
    let _e228 = strength_1;
    let _e232 = light;
    return ((((_e223 * _e224) * _e226) * _e228) * (0.23f + (0.77f * _e232)));
}

fn hemisphere(d: vec3<f32>, pixel_2: f32, signY: f32) -> vec3<f32> {
    var d_1: vec3<f32>;
    var pixel_3: f32;
    var signY_1: f32;
    var depth: f32;
    var uv_2: vec2<f32>;
    var footprint: f32;
    var cloud: f32;
    var group: f32;
    var haze: f32;
    var sky: vec3<f32>;

    d_1 = d;
    pixel_3 = pixel_2;
    signY_1 = signY;
    let _e29 = signY_1;
    let _e30 = d_1;
    depth = (1f + (_e29 * _e30.y));
    let _e35 = signY_1;
    let _e36 = d_1;
    let _e39 = depth;
    let _e43 = signY_1;
    uv_2 = (((_e35 * _e36.xz) / vec2(_e39)) + vec2<f32>((0.17f * _e43), -0.313f));
    let _e50 = pixel_3;
    let _e51 = depth;
    footprint = (_e50 / _e51);
    let _e54 = uv_2;
    let _e57 = fieldNoise((_e54 * 16.8f));
    cloud = _e57;
    let _e59 = uv_2;
    let _e66 = fieldNoise(((_e59 * 4.1f) + vec2<f32>(12f, 17f)));
    group = _e66;
    let _e68 = cloud;
    let _e71 = group;
    haze = (pow(_e68, 3f) * pow(_e71, 2f));
    let _e84 = haze;
    sky = (vec3<f32>(0.0051f, 0.0074f, 0.0141f) + (vec3<f32>(0.013f, 0.017f, 0.031f) * _e84));
    let _e88 = sky;
    let _e89 = uv_2;
    let _e90 = footprint;
    let _e94 = deepPopulation(_e89, _e90, 19f, 0.988f, 0.39f);
    sky = (_e88 + _e94);
    let _e96 = sky;
    let _e97 = uv_2;
    let _e98 = footprint;
    let _e102 = deepPopulation(_e97, _e98, 61f, 0.967f, 0.53f);
    sky = (_e96 + _e102);
    let _e104 = sky;
    let _e105 = uv_2;
    let _e106 = footprint;
    let _e110 = deepPopulation(_e105, _e106, 153f, 0.937f, 0.34f);
    sky = (_e104 + _e110);
    let _e112 = footprint;
    if ((_e112 * 459f) < 0.64f) {
        let _e117 = sky;
        let _e118 = uv_2;
        let _e119 = footprint;
        let _e123 = deepPopulation(_e118, _e119, 459f, 0.924f, 0.24f);
        let _e127 = footprint;
        sky = (_e117 + (_e123 * (1f - smoothstep(0.2f, 0.64f, (_e127 * 459f)))));
    }
    let _e134 = sky;
    return _e134;
}

fn pv_main() {
    var rd: vec3<f32>;
    var dx: vec3<f32>;
    var dy: vec3<f32>;
    var pixel_4: f32;
    var blend: f32;
    var sky_1: vec3<f32> = vec3(0f);
    var gain: f32;

    let _e22 = vRay_1;
    rd = normalize(_e22);
    let _e25 = rd;
    let _e26 = dpdx(_e25);
    dx = _e26;
    let _e28 = rd;
    let _e29 = pv_dFdy_2(_e28);
    dy = _e29;
    let _e31 = dx;
    let _e33 = dy;
    pixel_4 = max(length(_e31), length(_e33));
    let _e40 = rd;
    blend = smoothstep(-0.125f, 0.125f, _e40.y);
    let _e47 = blend;
    if (_e47 > 0f) {
        let _e50 = sky_1;
        let _e51 = blend;
        let _e52 = rd;
        let _e53 = pixel_4;
        let _e55 = hemisphere(_e52, _e53, 1f);
        sky_1 = (_e50 + (_e51 * _e55));
    }
    let _e58 = blend;
    if (_e58 < 1f) {
        let _e61 = sky_1;
        let _e63 = blend;
        let _e65 = rd;
        let _e66 = pixel_4;
        let _e69 = hemisphere(_e65, _e66, -1f);
        sky_1 = (_e61 + ((1f - _e63) * _e69));
    }
    let _e72 = deepGain;
    gain = pow(clamp(_e72, 0.04f, 24f), 0.53f);
    let _e79 = sky_1;
    let _e80 = gain;
    sky_1 = (_e79 * _e80);
    let _e82 = sky_1;
    let _e83 = pv_fragCoord;
    let _e85 = fieldHash(_e83.xy);
    sky_1 = (_e82 + vec3(((_e85 - 0.5f) / 315f)));
    let _e92 = sky_1;
    let _e97 = clamp(_e92, vec3(0f), vec3(0.95f));
    pv_fragColor = vec4<f32>(_e97.x, _e97.y, _e97.z, 1f);
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    deepGain = _e22.pv_deepGain;
    let _e24 = pv_uniforms;
    gpuViewportSize = _e24.pv_gpuViewportSize;
    let _e27 = gl_FragCoord_1;
    let _e29 = gpuViewportSize;
    let _e31 = gl_FragCoord_1;
    let _e34 = gl_FragCoord_1;
    let _e35 = _e34.zw;
    pv_fragCoord = vec4<f32>(_e27.x, (_e29.y - _e31.y), _e35.x, _e35.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e34 = pv_fragColor;
    return FragmentOutput(_e34);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`deepGain`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:88,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:96,textures:[{name:`galaxyNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};