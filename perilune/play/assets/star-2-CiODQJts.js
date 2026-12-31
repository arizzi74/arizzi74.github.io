var e={label:`star-2`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_starOne: vec4<f32>,
    pv_starTwo: vec4<f32>,
    pv_glareMask: vec2<f32>,
    pv_starsTint: vec3<f32>,
    pv_localBeta: vec3<f32>,
    pv_time: f32,
    pv_quiet: f32,
    pv_scale: f32,
    pv_lum: f32,
    pv_spin: vec3<f32>,
    pv_shadowAngle: f32,
    pv_angleRows: f32,
    pv_diskCycle: f32,
    pv_diskRate: f32,
    pv_jetTime: f32,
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

    let _e51 = position_1;
    let _e53 = uClip;
    let _e56 = uClip;
    p = ((_e51.xy * _e53.zw) + _e56.xy);
    let _e60 = p;
    vScreen = _e60;
    let _e61 = uLook;
    let _e62 = uRight;
    let _e63 = p;
    let _e66 = uSize;
    let _e70 = uUp;
    let _e71 = p;
    let _e74 = uSize;
    vRay = ((_e61 + ((_e62 * _e63.x) * _e66.x)) + ((_e70 * _e71.y) * _e74.y));
    let _e79 = p;
    gl_Position = vec4<f32>(_e79.x, _e79.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e52 = pv_uniforms;
    uRight = _e52.pv_uRight;
    let _e54 = pv_uniforms;
    uUp = _e54.pv_uUp;
    let _e56 = pv_uniforms;
    uLook = _e56.pv_uLook;
    let _e58 = pv_uniforms;
    uSize = _e58.pv_uSize;
    let _e60 = pv_uniforms;
    uClip = _e60.pv_uClip;
    pv_main();
    let _e63 = gl_Position;
    let _e65 = gl_Position;
    gl_Position.z = ((_e63.z + _e65.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e62 = vRay;
    let _e64 = vScreen;
    let _e66 = gl_Position;
    return VertexOutput(_e62, _e64, _e66);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_starOne: vec4<f32>,
    pv_starTwo: vec4<f32>,
    pv_glareMask: vec2<f32>,
    pv_starsTint: vec3<f32>,
    pv_localBeta: vec3<f32>,
    pv_time: f32,
    pv_quiet: f32,
    pv_scale: f32,
    pv_lum: f32,
    pv_spin: vec3<f32>,
    pv_shadowAngle: f32,
    pv_angleRows: f32,
    pv_diskCycle: f32,
    pv_diskRate: f32,
    pv_jetTime: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const TAU: f32 = 6.2831855f;
const invTau: f32 = 0.15915494f;
const critical: f32 = 2.598076f;

var<private> uRight: vec3<f32>;
var<private> uUp: vec3<f32>;
var<private> uLook: vec3<f32>;
var<private> uSize: vec2<f32>;
var<private> starOne: vec4<f32>;
var<private> starTwo: vec4<f32>;
var<private> glareMask: vec2<f32>;
var<private> starsTint: vec3<f32>;
var<private> localBeta: vec3<f32>;
var<private> time: f32;
var<private> quiet: f32;
var<private> scale_1: f32;
var<private> lum: f32;
var<private> spin: vec3<f32>;
var<private> shadowAngle: f32;
var<private> angleRows: f32;
var<private> diskCycle: f32;
var<private> diskRate: f32;
var<private> jetTime: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_milkyway_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_milkyway_sampler: sampler;
@group(0) @binding(3)
var pv_gas_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_gas_sampler: sampler;
@group(0) @binding(5)
var pv_paths_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_paths_sampler: sampler;
@group(0) @binding(7)
var pv_fallCurves_texture: texture_2d<f32>;
@group(0) @binding(8)
var pv_fallCurves_sampler: sampler;
@group(0) @binding(9)
var pv_nativePaths_texture: texture_2d<f32>;
@group(0) @binding(10)
var pv_nativePaths_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e79 = value_1;
    let _e80 = dpdy(_e79);
    return -(_e80);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e79 = value_3;
    let _e80 = dpdy(_e79);
    return -(_e80);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e79 = value_5;
    let _e80 = dpdy(_e79);
    return -(_e80);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e79 = value_7;
    let _e80 = dpdy(_e79);
    return -(_e80);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e82 = v_1;
    return clamp(_e82, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e82 = v_3;
    let _e83 = v_3;
    return (_e82 * _e83);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e82 = a_1;
    c = cos(_e82);
    let _e85 = a_1;
    s = sin(_e85);
    let _e88 = c;
    let _e89 = s;
    let _e90 = s;
    let _e92 = c;
    return mat2x2<f32>(vec2<f32>(_e88, _e89), vec2<f32>(-(_e90), _e92));
}

fn ortho(a_2: vec3<f32>) -> vec3<f32> {
    var a_3: vec3<f32>;
    var local: vec3<f32>;

    a_3 = a_2;
    let _e82 = a_3;
    let _e83 = a_3;
    if (abs(_e83.y) > 0.96f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e97 = local;
    return normalize(cross(_e82, _e97));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_4: vec3<f32>;

    p_1 = p;
    let _e82 = p_1;
    a_4 = fract((vec3<f32>(_e82.xyx) * 0.1031f));
    let _e89 = a_4;
    let _e90 = a_4;
    let _e91 = a_4;
    a_4 = (_e89 + vec3(dot(_e90, (_e91.yzx + vec3(33.33f)))));
    let _e99 = a_4;
    let _e101 = a_4;
    let _e104 = a_4;
    return fract(((_e99.x + _e101.y) * _e104.z));
}

fn nz(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e82 = p_3;
    let _e90 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e82 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e90.x;
}

fn n3_(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e82 = p_5;
    let _e90 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e82 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e90.xyz;
}

fn fbm(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var f: f32;

    p_7 = p_6;
    let _e92 = p_7;
    let _e93 = nz(_e92);
    f = (0.5f * _e93);
    let _e96 = r;
    let _e97 = p_7;
    p_7 = (_e96 * _e97);
    let _e99 = f;
    let _e101 = p_7;
    let _e102 = nz(_e101);
    f = (_e99 + (0.25f * _e102));
    let _e105 = r;
    let _e106 = p_7;
    p_7 = (_e105 * _e106);
    let _e108 = f;
    let _e110 = p_7;
    let _e111 = nz(_e110);
    f = (_e108 + (0.14f * _e111));
    let _e114 = r;
    let _e115 = p_7;
    p_7 = (_e114 * _e115);
    let _e117 = f;
    let _e119 = p_7;
    let _e120 = nz(_e119);
    f = (_e117 + (0.075f * _e120));
    let _e123 = f;
    let _e125 = r;
    let _e126 = p_7;
    let _e128 = nz((_e125 * _e126));
    return (_e123 + (0.035f * _e128));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_1: vec3<f32>;
    var i: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e82 = p_9;
    f_1 = fract(_e82);
    let _e85 = p_9;
    i = floor(_e85);
    let _e88 = f_1;
    let _e89 = f_1;
    let _e93 = f_1;
    f_1 = ((_e88 * _e89) * (vec3(3f) - (2f * _e93)));
    let _e98 = i;
    let _e100 = f_1;
    let _e106 = i;
    a_5 = ((_e98.xy + _e100.xy) + (vec2<f32>(37f, 17f) * _e106.z));
    let _e111 = a_5;
    let _e112 = nz(_e111);
    let _e113 = a_5;
    let _e118 = nz((_e113 + vec2<f32>(37f, 17f)));
    let _e119 = f_1;
    return mix(_e112, _e118, _e119.z);
}

fn pinLight(uv: vec2<f32>, fp: f32, cells: f32, cutoff: f32, energy: f32, footprint: mat2x2<f32>) -> vec3<f32> {
    var uv_1: vec2<f32>;
    var fp_1: f32;
    var cells_1: f32;
    var cutoff_1: f32;
    var energy_1: f32;
    var footprint_1: mat2x2<f32>;
    var p_10: vec2<f32>;
    var data: vec3<f32>;
    var d: vec2<f32>;
    var pixel: f32;
    var local_1: f32;
    var radius: f32;
    var q: f32;
    var brightness: f32;

    uv_1 = uv;
    fp_1 = fp;
    cells_1 = cells;
    cutoff_1 = cutoff;
    energy_1 = energy;
    footprint_1 = footprint;
    let _e92 = uv_1;
    let _e93 = cells_1;
    let _e96 = cells_1;
    p_10 = (_e92 * vec2<f32>((_e93 * 2f), _e96));
    let _e100 = p_10;
    let _e102 = n3_(floor(_e100));
    data = _e102;
    let _e104 = footprint_1;
    let _e105 = p_10;
    let _e110 = data;
    d = (_e104 * ((fract(_e105) - vec2(0.16f)) - (_e110.xy * 0.68f)));
    let _e117 = fp_1;
    let _e118 = cells_1;
    pixel = (_e117 * _e118);
    let _e121 = pixel;
    if false {
        local_1 = 0.002f;
    } else {
        local_1 = 0.000001f;
    }
    let _e130 = local_1;
    radius = clamp((_e121 * 0.86f), _e130, 0.091f);
    let _e134 = d;
    let _e135 = d;
    let _e137 = radius;
    let _e138 = radius;
    q = (dot(_e134, _e135) / (_e137 * _e138));
    let _e142 = cutoff_1;
    let _e144 = data;
    let _e150 = pixel;
    brightness = (smoothstep(_e142, 1f, _e144.z) * (1f - smoothstep(0.085f, 0.29f, _e150)));
    let _e163 = data;
    let _e167 = energy_1;
    let _e169 = brightness;
    let _e171 = q;
    let _e175 = q;
    return (((mix(vec3<f32>(0.54f, 0.72f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(_e163.x)) * _e167) * _e169) * (exp(-(_e171)) + (0.067f * exp((-(_e175) * 0.16f)))));
}

fn fieldPins(q_1: vec3<f32>, horizontal: vec3<f32>, vertical: vec3<f32>, pixel_1: f32, pole: f32, rich: f32) -> vec3<f32> {
    var q_2: vec3<f32>;
    var horizontal_1: vec3<f32>;
    var vertical_1: vec3<f32>;
    var pixel_2: f32;
    var pole_1: f32;
    var rich_1: f32;
    var scale: f32;
    var uv_2: vec2<f32>;
    var size: f32;
    var shape: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1f, 0f), vec2<f32>(0f, 1f));
    var pins: vec3<f32>;

    q_2 = q_1;
    horizontal_1 = horizontal;
    vertical_1 = vertical;
    pixel_2 = pixel_1;
    pole_1 = pole;
    rich_1 = rich;
    let _e94 = q_2;
    let _e96 = pole_1;
    scale = (0.49f / (1f + (_e94.y * _e96)));
    let _e101 = q_2;
    let _e107 = scale;
    let _e109 = pole_1;
    uv_2 = (((_e101.xz * vec2<f32>(0.5f, 1f)) * _e107) + vec2((_e109 * 0.83f)));
    let _e115 = scale;
    let _e116 = pixel_2;
    size = (_e115 * _e116);
    let _e125 = uv_2;
    let _e126 = size;
    let _e130 = rich_1;
    let _e134 = shape;
    let _e135 = pinLight(_e125, _e126, 63f, (0.78f - (0.13f * _e130)), 1.36f, _e134);
    let _e136 = uv_2;
    let _e137 = size;
    let _e141 = rich_1;
    let _e145 = shape;
    let _e146 = pinLight(_e136, _e137, 197f, (0.74f - (0.25f * _e141)), 0.81f, _e145);
    let _e148 = uv_2;
    let _e149 = size;
    let _e153 = rich_1;
    let _e157 = shape;
    let _e158 = pinLight(_e148, _e149, 512f, (0.76f - (0.35f * _e153)), 0.46f, _e157);
    pins = ((_e135 + _e146) + _e158);
    let _e161 = size;
    if ((_e161 * 1493f) < 0.29f) {
        let _e166 = pins;
        let _e167 = uv_2;
        let _e168 = size;
        let _e172 = rich_1;
        let _e176 = shape;
        let _e177 = pinLight(_e167, _e168, 1493f, (0.74f - (0.23f * _e172)), 0.65f, _e176);
        pins = (_e166 + _e177);
    }
    let _e179 = size;
    if ((_e179 * 4471f) < 0.29f) {
        let _e184 = pins;
        let _e185 = uv_2;
        let _e186 = size;
        let _e190 = rich_1;
        let _e194 = shape;
        let _e195 = pinLight(_e185, _e186, 4471f, (0.76f - (0.19f * _e190)), 0.62f, _e194);
        pins = (_e184 + _e195);
    }
    let _e197 = size;
    if ((_e197 * 13417f) < 0.29f) {
        let _e202 = pins;
        let _e203 = uv_2;
        let _e204 = size;
        let _e208 = rich_1;
        let _e212 = shape;
        let _e213 = pinLight(_e203, _e204, 13417f, (0.77f - (0.17f * _e208)), 0.57f, _e212);
        pins = (_e202 + _e213);
    }
    let _e215 = size;
    if ((_e215 * 40253f) < 0.29f) {
        let _e220 = pins;
        let _e221 = uv_2;
        let _e222 = size;
        let _e226 = rich_1;
        let _e230 = shape;
        let _e231 = pinLight(_e221, _e222, 40253f, (0.77f - (0.17f * _e226)), 0.5f, _e230);
        pins = (_e220 + _e231);
    }
    let _e233 = size;
    if ((_e233 * 120757f) < 0.29f) {
        let _e238 = pins;
        let _e239 = uv_2;
        let _e240 = size;
        let _e244 = rich_1;
        let _e248 = shape;
        let _e249 = pinLight(_e239, _e240, 120757f, (0.79f - (0.17f * _e244)), 0.49f, _e248);
        pins = (_e238 + _e249);
    }
    let _e251 = pins;
    return _e251;
}

fn sky(d_1: vec3<f32>) -> vec3<f32> {
    var d_2: vec3<f32>;
    var q_3: vec3<f32>;
    var uv_3: vec2<f32>;
    var dx: vec2<f32>;
    var dy: vec2<f32>;
    var rich_2: f32 = 0f;
    var dust: vec3<f32>;
    var bg: vec3<f32>;
    var horizontal_2: vec3<f32>;
    var vertical_2: vec3<f32>;
    var pixel_3: f32;
    var polar: f32;

    d_2 = d_1;
    let _e82 = d_2;
    q_3 = _e82;
    let _e84 = q_3;
    let _e92 = rot(1.628f);
    let _e93 = q_3;
    let _e95 = (_e92 * _e93.xz);
    q_3.x = _e95.x;
    q_3.z = _e95.y;
    let _e100 = q_3;
    let _e103 = rot(0.92f);
    let _e104 = q_3;
    let _e106 = (_e103 * _e104.xy);
    q_3.x = _e106.x;
    q_3.y = _e106.y;
    let _e112 = q_3;
    let _e114 = q_3;
    let _e120 = q_3;
    uv_3 = vec2<f32>((0.5f + (atan2(_e112.z, _e114.x) * invTau)), (0.5f + (asin(clamp(_e120.y, -1f, 1f)) / PI)));
    let _e131 = uv_3;
    let _e132 = dpdx(_e131);
    dx = _e132;
    let _e134 = uv_3;
    let _e135 = pv_dFdy_1(_e134);
    dy = _e135;
    let _e138 = dx;
    let _e140 = dx;
    dx.x = (_e138.x - round(_e140.x));
    let _e145 = dy;
    let _e147 = dy;
    dy.x = (_e145.x - round(_e147.x));
    let _e153 = uv_3;
    let _e154 = dx;
    let _e155 = dy;
    let _e156 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e153, _e154, _e155);
    dust = _e156.xyz;
    let _e165 = dust;
    let _e170 = starsTint;
    bg = (vec3<f32>(0.003f, 0.007f, 0.018f) + (max(vec3(0f), (_e165 - vec3(0.043f))) * _e170));
    let _e174 = q_3;
    let _e175 = dpdx(_e174);
    horizontal_2 = _e175;
    let _e177 = q_3;
    let _e178 = pv_dFdy_2(_e177);
    vertical_2 = _e178;
    let _e180 = horizontal_2;
    let _e182 = vertical_2;
    pixel_3 = max(length(_e180), length(_e182));
    let _e189 = q_3;
    polar = smoothstep(-0.17f, 0.17f, _e189.y);
    let _e193 = polar;
    if (_e193 > 0.001f) {
        let _e196 = bg;
        let _e197 = polar;
        let _e198 = q_3;
        let _e199 = horizontal_2;
        let _e200 = vertical_2;
        let _e201 = pixel_3;
        let _e203 = rich_2;
        let _e204 = fieldPins(_e198, _e199, _e200, _e201, 1f, _e203);
        bg = (_e196 + (_e197 * _e204));
    }
    let _e207 = polar;
    if (_e207 < 0.999f) {
        let _e210 = bg;
        let _e212 = polar;
        let _e214 = q_3;
        let _e215 = horizontal_2;
        let _e216 = vertical_2;
        let _e217 = pixel_3;
        let _e220 = rich_2;
        let _e221 = fieldPins(_e214, _e215, _e216, _e217, -1f, _e220);
        bg = (_e210 + ((1f - _e212) * _e221));
    }
    let _e224 = bg;
    return _e224;
}

fn star(rd: vec3<f32>, lamp: vec4<f32>, tone: vec3<f32>, energy_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var lamp_1: vec4<f32>;
    var tone_1: vec3<f32>;
    var energy_3: f32;
    var radius_1: f32;
    var light: vec3<f32>;
    var facing: f32;
    var impact: vec3<f32>;
    var off: f32;
    var dist: f32;
    var core: f32;
    var local_2: f32;
    var r_1: f32;
    var width: f32;
    var p_11: vec2<f32>;
    var g: f32;
    var result: vec3<f32>;
    var mu: f32;
    var n: vec3<f32>;
    var q_4: vec3<f32>;
    var t: f32;
    var cells_2: f32;
    var swells: f32;
    var patches: f32;
    var bubbles: f32;
    var spots: f32;
    var limb: f32;
    var cap: f32;
    var far: f32;
    var color: vec3<f32>;
    var flare: f32;
    var streamer: f32;
    var ray: f32;
    var b: vec2<f32>;
    var far_1: f32;
    var bloom: f32;

    rd_1 = rd;
    lamp_1 = lamp;
    tone_1 = tone;
    energy_3 = energy_2;
    let _e88 = lamp_1;
    radius_1 = _e88.w;
    let _e91 = radius_1;
    if (_e91 <= 0f) {
        return vec3(0f);
    }
    let _e96 = lamp_1;
    light = _e96.xyz;
    let _e99 = rd_1;
    let _e100 = light;
    facing = dot(_e99, _e100);
    let _e103 = rd_1;
    let _e104 = facing;
    let _e105 = light;
    impact = (_e103 - (_e104 * _e105));
    let _e109 = impact;
    off = length(_e109);
    let _e112 = rd_1;
    let _e113 = light;
    dist = length((_e112 - _e113));
    let _e117 = radius_1;
    core = max(_e117, 0.0012f);
    let _e121 = core;
    if (_e121 > 0.22f) {
        let _e124 = facing;
        let _e131 = core;
        local_2 = (acos(clamp(_e124, -1f, 1f)) / asin(min(0.999999f, _e131)));
    } else {
        let _e135 = off;
        let _e136 = core;
        local_2 = (_e135 / _e136);
    }
    let _e139 = local_2;
    r_1 = _e139;
    let _e143 = r_1;
    let _e144 = fwidth(_e143);
    width = max(0.00001f, (0.5f * _e144));
    let _e148 = impact;
    let _e149 = uRight;
    let _e151 = impact;
    let _e152 = uUp;
    let _e155 = core;
    p_11 = (vec2<f32>(dot(_e148, _e149), dot(_e151, _e152)) / vec2(_e155));
    let _e159 = p_11;
    let _e161 = p_11;
    g = atan2(_e159.y, _e161.x);
    let _e165 = tone_1;
    let _e166 = energy_3;
    let _e169 = dist;
    let _e176 = dist;
    let _e184 = dist;
    result = ((_e165 * _e166) * (((0.19f * exp((-(_e169) * 6f))) + (0.45f * exp((-(_e176) * 17f)))) + (1.66f * exp((-(_e184) * 66f)))));
    let _e193 = result;
    let _e194 = tone_1;
    let _e195 = energy_3;
    let _e200 = dist;
    result = (_e193 + (((_e194 * _e195) * 0.106f) / vec3((0.115f + (_e200 * 7.9f)))));
    let _e207 = facing;
    if (_e207 <= 0f) {
        let _e210 = result;
        return _e210;
    }
    let _e211 = r_1;
    let _e214 = facing;
    if ((_e211 < 1.6f) && (_e214 > 0f)) {
        {
            let _e220 = off;
            let _e221 = core;
            let _e223 = sq((_e220 / _e221));
            mu = sqrt(max(0f, (1f - _e223)));
            let _e228 = impact;
            let _e229 = core;
            let _e232 = mu;
            let _e233 = light;
            n = ((_e228 / vec3(_e229)) - (_e232 * _e233));
            let _e237 = n;
            q_4 = (_e237 * 16f);
            let _e241 = time;
            t = (_e241 * 0.039f);
            let _e245 = q_4;
            let _e247 = q_4;
            let _e250 = t;
            let _e253 = noise3_(((_e247 * 0.36f) + vec3(_e250)));
            let _e257 = noise3_((_e245 + vec3((1.1f * _e253))));
            cells_2 = _e257;
            let _e259 = q_4;
            let _e262 = cells_2;
            let _e265 = t;
            let _e270 = noise3_((((_e259 * 0.63f) + vec3(_e262)) + vec3((_e265 * 0.17f))));
            swells = _e270;
            let _e272 = q_4;
            let _e275 = cells_2;
            let _e280 = t;
            let _e285 = noise3_((((_e272 * 3.4f) + vec3((_e275 * 2.7f))) + vec3((_e280 * 0.38f))));
            patches = _e285;
            let _e287 = q_4;
            let _e290 = patches;
            let _e295 = t;
            let _e298 = noise3_((((_e287 * 14f) + vec3((_e290 * 2.6f))) + vec3(_e295)));
            bubbles = _e298;
            let _e302 = swells;
            let _e305 = cells_2;
            spots = smoothstep(0.72f, 0.89f, ((_e302 * 0.69f) + (_e305 * 0.31f)));
            let _e313 = mu;
            let _e318 = swells;
            let _e322 = patches;
            let _e326 = bubbles;
            let _e330 = spots;
            limb = ((0.55f + (0.45f * _e313)) * ((((0.55f + (0.26f * _e318)) + (0.34f * _e322)) + (0.24f * _e326)) - (0.5f * _e330)));
            let _e337 = width;
            let _e340 = width;
            let _e342 = r_1;
            cap = (1f - smoothstep((1f - _e337), (1f + _e340), _e342));
            let _e349 = radius_1;
            far = (1f - smoothstep(0.025f, 0.16f, _e349));
            let _e353 = tone_1;
            let _e362 = mu;
            let _e367 = limb;
            color = (mix((_e353 * 0.8f), vec3<f32>(1f, 0.97f, 0.91f), vec3((0.22f + (0.24f * _e362)))) * _e367);
            let _e370 = color;
            let _e371 = tone_1;
            let _e373 = swells;
            let _e375 = swells;
            let _e378 = patches;
            color = (_e370 + (_e371 * (((0.55f * _e373) * _e375) + (0.09f * _e378))));
            let _e383 = result;
            let _e384 = color;
            let _e385 = tone_1;
            let _e386 = far;
            let _e391 = cap;
            result = mix(_e383, (_e384 + ((_e385 * _e386) * 1.5f)), vec3(_e391));
            let _e394 = g;
            let _e397 = r_1;
            let _e400 = t;
            let _e405 = fbm(vec2<f32>((_e394 * 40f), ((_e397 * 9f) - (_e400 * 1.3f))));
            flare = _e405;
            let _e407 = r_1;
            let _e415 = flare;
            let _e422 = flare;
            let _e424 = flare;
            streamer = (exp((-(abs((_e407 - 1f))) * mix(20f, 100f, (1f - _e415)))) * (0.2f + ((1.28f * _e422) * _e424)));
            let _e429 = result;
            let _e430 = tone_1;
            let _e431 = streamer;
            let _e433 = energy_3;
            result = (_e429 + ((_e430 * _e431) * _e433));
        }
    }
    let _e436 = r_1;
    if (_e436 > 1f) {
        {
            let _e439 = g;
            let _e442 = time;
            let _e445 = r_1;
            let _e451 = nz(vec2<f32>((_e439 * 41f), ((_e442 * 0.01f) + (sqrt(_e445) * 0.33f))));
            ray = _e451;
            let _e453 = result;
            let _e454 = tone_1;
            let _e457 = ray;
            let _e459 = ray;
            let _e465 = r_1;
            result = (_e453 + ((_e454 * (0.136f + ((0.38f * _e457) * _e459))) * exp((-4.8f * (_e465 - 1f)))));
        }
    }
    let _e472 = impact;
    let _e473 = uRight;
    let _e475 = impact;
    let _e476 = uUp;
    b = vec2<f32>(dot(_e472, _e473), dot(_e475, _e476));
    let _e483 = radius_1;
    far_1 = (1f - smoothstep(0.028f, 0.12f, _e483));
    let _e487 = b;
    let _e493 = b;
    let _e501 = b;
    let _e507 = b;
    bloom = (exp(((-(abs(_e487.y)) * 435f) - (abs(_e493.x) * 7f))) + (0.32f * exp(((-(abs(_e501.y)) * 95f) - (abs(_e507.x) * 6f)))));
    let _e517 = result;
    let _e518 = tone_1;
    let _e519 = energy_3;
    let _e521 = far_1;
    let _e524 = bloom;
    let _e527 = b;
    let _e533 = b;
    result = (_e517 + (((_e518 * _e519) * _e521) * ((0.47f * _e524) + (0.18f * exp(((-(abs(_e527.x)) * 490f) - (abs(_e533.y) * 30f)))))));
    let _e544 = result;
    return _e544;
}

fn radialBins(tc: f32) -> vec3<f32> {
    var tc_1: f32;
    var center: f32 = 0.39376268f;
    var count: f32;
    var local_3: f32;
    var side: f32;
    var local_4: f32;
    var x: f32;
    var f_2: f32;
    var local_5: f32;
    var lo: f32;
    var hi: f32;
    var g_1: f32;

    tc_1 = tc;
    let _e90 = textureDimensions(pv_nativePaths_texture, 0i);
    count = f32(vec2<i32>(_e90).x);
    let _e95 = tc_1;
    let _e96 = center;
    if (_e95 < _e96) {
        local_3 = -1f;
    } else {
        local_3 = 1f;
    }
    let _e102 = local_3;
    side = _e102;
    let _e104 = tc_1;
    let _e105 = center;
    let _e108 = side;
    if (_e108 < 0f) {
        let _e111 = center;
        local_4 = _e111;
    } else {
        let _e113 = center;
        local_4 = (1f - _e113);
    }
    let _e116 = local_4;
    x = (abs((_e104 - _e105)) / _e116);
    let _e120 = side;
    let _e121 = x;
    let _e126 = count;
    f_2 = (((1f + (_e120 * sqrt(_e121))) * (0.5f * _e126)) - 0.5f);
    let _e132 = side;
    if (_e132 < 0f) {
        local_5 = 0f;
    } else {
        let _e137 = count;
        local_5 = (0.5f * _e137);
    }
    let _e140 = local_5;
    lo = _e140;
    let _e142 = lo;
    let _e144 = count;
    hi = ((_e142 + (0.5f * _e144)) - 1f);
    let _e150 = f_2;
    let _e151 = lo;
    let _e152 = hi;
    g_1 = clamp(_e150, _e151, _e152);
    let _e155 = g_1;
    let _e157 = hi;
    let _e158 = g_1;
    let _e163 = g_1;
    return vec3<f32>(floor(_e155), min(_e157, (floor(_e158) + 1f)), fract(_e163));
}

fn radialValue(bins: vec3<f32>, row: i32) -> f32 {
    var bins_1: vec3<f32>;
    var row_1: i32;
    var a_6: f32;
    var b_1: f32;

    bins_1 = bins;
    row_1 = row;
    let _e85 = bins_1;
    let _e88 = row_1;
    let _e91 = textureLoad(pv_nativePaths_texture, vec2<i32>(i32(_e85.x), _e88), 0i);
    a_6 = _e91.x;
    let _e94 = bins_1;
    let _e97 = row_1;
    let _e100 = textureLoad(pv_nativePaths_texture, vec2<i32>(i32(_e94.y), _e97), 0i);
    b_1 = _e100.x;
    let _e103 = a_6;
    let _e104 = b_1;
    let _e105 = bins_1;
    return mix(_e103, _e104, _e105.z);
}

fn rayEscape(tc_2: f32) -> f32 {
    var tc_3: f32;

    tc_3 = tc_2;
    let _e83 = tc_3;
    let _e84 = radialBins(_e83);
    let _e86 = textureDimensions(pv_nativePaths_texture, 0i);
    let _e91 = radialValue(_e84, (vec2<i32>(_e86).y - 1i));
    return _e91;
}

fn inverseRadius(tc_4: f32, phi: f32) -> f32 {
    var tc_5: f32;
    var phi_1: f32;
    var steps: i32;
    var u: f32;
    var bins_2: vec3<f32>;

    tc_5 = tc_4;
    phi_1 = phi;
    let _e86 = textureDimensions(pv_nativePaths_texture, 0i);
    steps = (vec2<i32>(_e86).y - 2i);
    let _e92 = phi_1;
    let _e100 = steps;
    u = (clamp((_e92 / 9.424778f), 0f, 1f) * f32(_e100));
    let _e104 = tc_5;
    let _e105 = radialBins(_e104);
    bins_2 = _e105;
    let _e107 = bins_2;
    let _e108 = u;
    let _e110 = radialValue(_e107, i32(_e108));
    let _e111 = bins_2;
    let _e112 = steps;
    let _e113 = u;
    let _e118 = radialValue(_e111, min(_e112, (i32(_e113) + 1i)));
    let _e119 = u;
    return mix(_e110, _e118, fract(_e119));
}

fn annulus(inv: f32, n_1: vec3<f32>, L: f32, E: f32, exposure: f32) -> vec4<f32> {
    var inv_1: f32;
    var n_2: vec3<f32>;
    var L_1: f32;
    var E_1: f32;
    var exposure_1: f32;
    var r_2: f32;
    var edge: f32 = 80f;
    var fall: f32;
    var angle: f32;
    var cycle: f32;
    var omega: f32;
    var track: f32;
    var age: f32;
    var other: f32;
    var radial: f32;
    var k: f32;
    var a_7: vec2<f32>;
    var z: vec2<f32>;
    var seed: vec2<f32>;
    var vortex: f32;
    var ta: vec2<f32>;
    var tz: vec2<f32>;
    var weight: f32;
    var shape_1: f32;
    var ripple: f32;
    var threads: f32;
    var thin: f32;
    var gasVolume: f32;
    var blur: f32;
    var bands: f32;
    var m: f32;
    var g_2: f32;
    var source: f32;
    var bolometric: f32;
    var intensity: f32;
    var temp: f32;
    var cold: vec3<f32> = vec3<f32>(0.56f, 0.078f, 0.018f);
    var warm: vec3<f32> = vec3<f32>(1.49f, 0.62f, 0.18f);
    var hot: vec3<f32> = vec3<f32>(1.98f, 1.78f, 1.24f);
    var emit: f32 = 1.16f;
    var col: vec3<f32>;
    var opacity: f32;

    inv_1 = inv;
    n_2 = n_1;
    L_1 = L;
    E_1 = E;
    exposure_1 = exposure;
    let _e91 = inv_1;
    let _e94 = inv_1;
    if ((_e91 <= 0.00001f) || (_e94 > 0.336f)) {
        return vec4(0f);
    }
    let _e101 = inv_1;
    r_2 = (1f / _e101);
    let _e106 = r_2;
    let _e107 = edge;
    if (_e106 > _e107) {
        return vec4(0f);
    }
    let _e112 = edge;
    let _e115 = edge;
    let _e116 = r_2;
    let _e121 = r_2;
    fall = ((1f - smoothstep((_e112 * 0.43f), _e115, _e116)) * smoothstep(2.995f, 3.37f, _e121));
    let _e125 = n_2;
    let _e127 = n_2;
    angle = atan2(_e125.z, _e127.x);
    let _e131 = diskCycle;
    cycle = _e131;
    let _e133 = inv_1;
    omega = pow((_e133 * 3f), 1.5f);
    let _e139 = cycle;
    track = (_e139 * 0.091f);
    let _e143 = track;
    age = fract(_e143);
    let _e146 = track;
    other = fract((_e146 + 0.5f));
    let _e151 = r_2;
    radial = log(_e151);
    let _e154 = radial;
    let _e157 = angle;
    let _e160 = radial;
    k = ((_e154 * 6.37f) + (sin(((_e157 * 3f) + (_e160 * 8f))) * 0.082f));
    let _e169 = angle;
    let _e170 = age;
    let _e173 = omega;
    let _e176 = radial;
    let _e180 = k;
    a_7 = vec2<f32>(((_e169 + ((_e170 * 10.99f) * _e173)) + (_e176 * 0.79f)), _e180);
    let _e183 = angle;
    let _e184 = other;
    let _e187 = omega;
    let _e190 = radial;
    let _e194 = k;
    z = vec2<f32>(((_e183 + ((_e184 * 10.99f) * _e187)) + (_e190 * 0.79f)), _e194);
    let _e197 = angle;
    let _e199 = angle;
    seed = vec2<f32>(cos(_e197), sin(_e199));
    let _e203 = seed;
    let _e206 = radial;
    let _e211 = cycle;
    let _e217 = fbm((((_e203 * 2.7f) + vec2((_e206 * 3.4f))) + vec2(sin((_e211 * 0.21f)))));
    vortex = _e217;
    let _e220 = a_7;
    let _e223 = vortex;
    a_7.y = (_e220.y + (0.31f * _e223));
    let _e227 = z;
    let _e230 = vortex;
    z.y = (_e227.y + (0.31f * _e230));
    let _e233 = a_7;
    let _e236 = a_7;
    ta = vec2<f32>(sin(_e233.x), cos(_e236.x));
    let _e241 = z;
    let _e244 = z;
    tz = vec2<f32>(sin(_e241.x), cos(_e244.x));
    let _e252 = age;
    weight = smoothstep(0f, 1f, abs(((2f * _e252) - 1f)));
    let _e259 = ta;
    let _e263 = a_7;
    let _e269 = fbm(((_e259 * 4f) + vec2<f32>(1f, (_e263.y * 2.8f))));
    let _e270 = tz;
    let _e274 = z;
    let _e280 = fbm(((_e270 * 4f) + vec2<f32>(1f, (_e274.y * 2.8f))));
    let _e281 = weight;
    shape_1 = mix(_e269, _e280, _e281);
    let _e285 = seed;
    let _e287 = radial;
    let _e291 = k;
    let _e293 = shape_1;
    let _e298 = vortex;
    let _e303 = fbm(((44f * _e285) + vec2<f32>((_e287 * 33f), (((68f * _e291) + (_e293 * 2.6f)) + (1.6f * _e298)))));
    ripple = _e303;
    let _e305 = ta;
    let _e306 = tz;
    let _e307 = weight;
    let _e313 = k;
    let _e317 = shape_1;
    let _e321 = vortex;
    let _e326 = fbm(((mix(_e305, _e306, vec2(_e307)) * 18f) + vec2<f32>(1f, (((_e313 * 18f) + (6f * _e317)) + (1.8f * _e321)))));
    threads = _e326;
    let _e328 = k;
    let _e332 = threads;
    let _e335 = vortex;
    thin = ((sin((((_e328 * 16f) + (3.6f * _e332)) + (_e335 * 5f))) * 0.5f) + 0.5f);
    let _e347 = shape_1;
    let _e351 = threads;
    let _e357 = ripple;
    let _e363 = thin;
    let _e366 = sat(((((0.18f + (0.9f * _e347)) + (0.37f * (_e351 - 0.48f))) + (0.22f * (_e357 - 0.51f))) + (0.06f * _e363)));
    gasVolume = _e366;
    let _e368 = quiet;
    let _e371 = omega;
    let _e372 = diskRate;
    blur = max(_e368, smoothstep(3f, 12f, (_e371 * _e372)));
    let _e377 = k;
    let _e381 = angle;
    let _e384 = radial;
    let _e389 = fbm(vec2<f32>((_e377 * 10f), ((2f * cos(_e381)) + (_e384 * 0.27f))));
    bands = _e389;
    let _e391 = gasVolume;
    let _e394 = bands;
    let _e397 = blur;
    gasVolume = mix(_e391, (0.39f + (0.49f * _e394)), _e397);
    let _e399 = ripple;
    let _e400 = bands;
    let _e401 = blur;
    ripple = mix(_e399, _e400, _e401);
    let _e405 = gasVolume;
    m = smoothstep(0.04f, 1f, _e405);
    let _e411 = inv_1;
    let _e417 = E_1;
    let _e418 = L_1;
    let _e420 = inv_1;
    let _e422 = inv_1;
    let _e424 = inv_1;
    g_2 = (sqrt(max(0f, (1f - (1.5f * _e411)))) / max(0.000001f, (_e417 + (_e418 * sqrt((((0.5f * _e420) * _e422) * _e424))))));
    let _e432 = inv_1;
    let _e439 = inv_1;
    source = ((pow((_e432 * 4f), 3f) * max(0f, (1f - sqrt((_e439 * 3f))))) / 0.134f);
    let _e449 = source;
    let _e450 = g_2;
    let _e454 = fall;
    bolometric = ((_e449 * pow(_e450, 3f)) * _e454);
    let _e458 = bolometric;
    let _e464 = m;
    let _e466 = m;
    let _e470 = ripple;
    intensity = (pow(max(0f, _e458), 0.49f) * ((0.27f + ((1.16f * _e464) * _e466)) + (0.18f * _e470)));
    let _e476 = source;
    let _e480 = g_2;
    let _e484 = exposure_1;
    temp = ((pow(max(0f, _e476), 0.25f) * _e480) / (1f + (0.62f * _e484)));
    let _e506 = cold;
    let _e507 = warm;
    let _e510 = temp;
    col = mix(_e506, _e507, vec3(smoothstep(0.09f, 0.64f, _e510)));
    let _e515 = col;
    let _e516 = hot;
    let _e519 = temp;
    col = mix(_e515, _e516, vec3(smoothstep(0.57f, 1.29f, _e519)));
    let _e523 = col;
    let _e524 = hot;
    let _e532 = temp;
    col = mix(_e523, (_e524 + vec3<f32>(0.06f, 0.32f, 0.72f)), vec3(smoothstep(1.15f, 1.8f, _e532)));
    let _e536 = col;
    let _e537 = intensity;
    let _e538 = emit;
    col = (_e536 * (_e537 * _e538));
    let _e541 = fall;
    let _e544 = m;
    let _e547 = sat((0.28f + (1.3f * _e544)));
    let _e550 = edge;
    let _e553 = edge;
    let _e556 = r_2;
    opacity = ((_e541 * _e547) * (1f - (smoothstep((_e550 * 0.16f), (_e553 * 0.67f), _e556) * 0.61f)));
    let _e563 = col;
    let _e564 = opacity;
    return vec4<f32>(_e563.x, _e563.y, _e563.z, _e564);
}

fn jet(relative: vec3<f32>, O: vec3<f32>, side_1: vec3<f32>, rEye: f32) -> vec3<f32> {
    var relative_1: vec3<f32>;
    var O_1: vec3<f32>;
    var side_2: vec3<f32>;
    var rEye_1: f32;
    var c_1: f32;
    var s_1: f32;
    var t_1: f32;
    var loc: vec3<f32>;
    var h: f32;
    var z_1: f32;
    var perp: vec3<f32>;
    var x_1: f32;
    var R: f32;
    var phase: f32;
    var w: f32;
    var r_3: f32;
    var rise: f32;
    var wave: f32;
    var spine: f32;
    var rim: f32;
    var thread: f32;
    var knots: f32;
    var sheet: f32;
    var local_6: f32;
    var power: f32;
    var col_1: vec3<f32>;

    relative_1 = relative;
    O_1 = O;
    side_2 = side_1;
    rEye_1 = rEye;
    let _e89 = relative_1;
    let _e90 = spin;
    c_1 = dot(_e89, _e90);
    let _e95 = c_1;
    let _e96 = c_1;
    s_1 = max(0.002f, (1f - (_e95 * _e96)));
    let _e101 = rEye_1;
    let _e102 = O_1;
    let _e103 = spin;
    let _e105 = c_1;
    let _e107 = O_1;
    let _e108 = relative_1;
    let _e112 = s_1;
    t_1 = ((_e101 * ((dot(_e102, _e103) * _e105) - dot(_e107, _e108))) / _e112);
    let _e115 = t_1;
    if (_e115 <= 0f) {
        return vec3(0f);
    }
    let _e120 = O_1;
    let _e121 = rEye_1;
    let _e123 = t_1;
    let _e124 = relative_1;
    loc = ((_e120 * _e121) + (_e123 * _e124));
    let _e128 = spin;
    let _e129 = loc;
    h = dot(_e128, _e129);
    let _e132 = h;
    z_1 = abs(_e132);
    let _e135 = loc;
    let _e136 = spin;
    let _e137 = h;
    perp = (_e135 - (_e136 * _e137));
    let _e141 = perp;
    let _e142 = side_2;
    x_1 = dot(_e141, _e142);
    let _e145 = perp;
    R = length(_e145);
    let _e148 = z_1;
    let _e151 = jetTime;
    phase = ((_e148 * 0.69f) - (_e151 * 0.61f));
    let _e157 = z_1;
    w = (0.49f + (pow(_e157, 0.76f) * 0.106f));
    let _e164 = R;
    let _e165 = w;
    r_3 = (_e164 / _e165);
    let _e170 = z_1;
    rise = smoothstep(2.9f, 5.1f, _e170);
    let _e173 = phase;
    let _e178 = phase;
    let _e180 = x_1;
    wave = ((sin(_e173) * 0.12f) + (cos(((0.32f * _e178) + (_e180 * 0.48f))) * 0.14f));
    let _e191 = r_3;
    let _e193 = r_3;
    spine = exp(((-6f * _e191) * _e193));
    let _e197 = r_3;
    let _e200 = wave;
    let _e204 = sq((((_e197 - 0.7f) - _e200) * 5f));
    rim = exp(-(_e204));
    let _e208 = x_1;
    let _e209 = w;
    let _e213 = phase;
    let _e216 = wave;
    let _e221 = fbm(vec2<f32>(((_e208 / _e209) * 4.4f), ((_e213 * 0.41f) + (_e216 * 1.6f))));
    thread = _e221;
    let _e226 = thread;
    let _e231 = phase;
    let _e234 = x_1;
    let _e238 = thread;
    knots = smoothstep(0.09f, 0.99f, ((0.43f * _e226) + (0.51f * (0.5f + (0.5f * sin((((_e231 * 0.85f) + (_e234 * 1.5f)) + (_e238 * 4f))))))));
    let _e249 = r_3;
    let _e251 = r_3;
    sheet = exp(((-(_e249) * _e251) * 1.34f));
    let _e257 = rise;
    let _e260 = thread;
    let _e264 = h;
    if (_e264 < 0f) {
        local_6 = 0.28f;
    } else {
        local_6 = 1f;
    }
    let _e270 = local_6;
    let _e273 = z_1;
    power = (((_e257 * (0.42f + (0.58f * _e260))) * _e270) * pow((1f + (_e273 * 0.034f)), -1.15f));
    let _e286 = spine;
    let _e294 = rim;
    col_1 = (((vec3<f32>(0.45f, 0.94f, 1.74f) * _e286) * 2.66f) + ((vec3<f32>(0.1f, 0.31f, 0.89f) * _e294) * 0.91f));
    let _e300 = col_1;
    let _e305 = sheet;
    let _e308 = knots;
    col_1 = (_e300 + ((vec3<f32>(0.28f, 0.65f, 1.38f) * _e305) * (0.61f + (_e308 * 2f))));
    let _e314 = col_1;
    let _e319 = r_3;
    let _e321 = r_3;
    let _e328 = thread;
    col_1 = (_e314 + ((vec3<f32>(0.14f, 0.28f, 0.61f) * exp(((-(_e319) * _e321) * 0.143f))) * (0.27f + _e328)));
    let _e332 = col_1;
    let _e333 = power;
    return (_e332 * _e333);
}

fn fallCone(a_8: f32) -> vec2<f32> {
    var a_9: f32;
    var x_2: f32;
    var local_7: f32;
    var tc_6: f32;
    var packedAngles: vec4<f32>;

    a_9 = a_8;
    let _e83 = a_9;
    let _e84 = shadowAngle;
    x_2 = (_e83 / _e84);
    let _e87 = x_2;
    if (_e87 < 1f) {
        let _e94 = x_2;
        local_7 = (0.25f * (1f - sqrt(max(0f, (1f - _e94)))));
    } else {
        let _e104 = x_2;
        let _e107 = shadowAngle;
        local_7 = (0.25f + (0.75f * sqrt(max(0f, (log(max(1f, _e104)) / log((PI / _e107)))))));
    }
    let _e116 = local_7;
    tc_6 = _e116;
    let _e118 = tc_6;
    let _e122 = textureSampleLevel(pv_fallCurves_texture, pv_fallCurves_sampler, vec2<f32>(_e118, 0.5f), 0f);
    packedAngles = _e122;
    let _e124 = packedAngles;
    let _e126 = packedAngles;
    return (_e124.xz + _e126.yw);
}

fn fallInverse(cone: vec2<f32>, phi_2: f32, impact_1: f32) -> f32 {
    var cone_1: vec2<f32>;
    var phi_3: f32;
    var impact_2: f32;
    var sweep: f32;
    var scaled: f32;
    var s_2: vec2<f32>;
    var coord: vec2<f32>;

    cone_1 = cone;
    phi_3 = phi_2;
    impact_2 = impact_1;
    let _e87 = cone_1;
    let _e89 = phi_3;
    let _e91 = cone_1;
    let _e93 = phi_3;
    sweep = min((_e87.x + _e89), (_e91.y - _e93));
    let _e97 = sweep;
    let _e100 = sweep;
    if ((_e97 < 0f) || (_e100 > 2.5f)) {
        return -1f;
    }
    let _e106 = sweep;
    let _e108 = impact_2;
    let _e109 = impact_2;
    let _e115 = impact_2;
    scaled = ((_e106 * sqrt((1f + (_e108 * _e109)))) / max(0.0000000001f, _e115));
    let _e119 = scaled;
    if (_e119 > 2.5f) {
        return -1f;
    }
    let _e125 = textureDimensions(pv_paths_texture, 0i);
    s_2 = vec2<f32>(vec2<i32>(_e125));
    let _e129 = impact_2;
    let _e130 = impact_2;
    let _e134 = scaled;
    coord = vec2<f32>((_e129 / (_e130 + 3f)), (_e134 / 2.5f));
    let _e140 = s_2;
    let _e144 = coord;
    let _e148 = s_2;
    let _e151 = textureSampleLevel(pv_paths_texture, pv_paths_sampler, ((vec2(0.5f) + ((_e140 - vec2(1f)) * _e144)) / _e148), 0f);
    return _e151.x;
}

fn blackHole(ray_1: vec3<f32>) -> vec3<f32> {
    var ray_2: vec3<f32>;
    var o: vec3<f32>;
    var uo: f32;
    var aim: f32;
    var tangent: vec3<f32>;
    var theta: f32;
    var perpendicular: vec3<f32>;
    var falling: bool;
    var angle_1: f32;
    var local_8: f32;
    var energy_4: f32;
    var angularMomentum: f32;
    var impact_3: f32;
    var local_9: f32;
    var b_2: f32;
    var front: bool;
    var tc_7: f32;
    var local_10: vec2<f32>;
    var cone_2: vec2<f32>;
    var local_11: f32;
    var escaped: f32;
    var local_12: bool;
    var capture: bool;
    var local_13: f32;
    var exitAngle: f32;
    var backgroundRay: vec3<f32>;
    var outLight: vec3<f32>;
    var g_3: f32;
    var red: vec3<f32> = vec3<f32>(1.34f, 0.62f, 0.34f);
    var blue: vec3<f32> = vec3<f32>(0.56f, 0.92f, 1.38f);
    var tint: vec3<f32>;
    var y: f32;
    var z_2: f32;
    var start: f32;
    var angularSign: f32;
    var line: f32;
    var depth: f32 = 0f;
    var width_1: f32;
    var local_14: f32;
    var gain: f32;
    var i_1: i32 = 2i;
    var phi_4: f32;
    var local_15: f32;
    var u_1: f32;
    var surface: vec3<f32>;
    var local_16: f32;
    var layer: vec4<f32>;
    var peak: f32;
    var local_17: f32;
    var horizonSize: f32;
    var limb_1: f32;
    var local_18: f32;
    var ring: f32;
    var caustic: f32;
    var beam: f32;
    var side_3: vec3<f32>;
    var rScreen: f32;
    var gap: f32;
    var halo: f32;
    var color_1: vec3<f32> = vec3<f32>(1f, 0.51f, 0.19f);
    var glow: f32;
    var inner: f32;
    var fringe: vec3<f32>;
    var skirt: f32;
    var flare_1: f32;
    var local_19: f32;

    ray_2 = ray_1;
    let _e83 = starOne;
    o = -(_e83.xyz);
    let _e87 = starOne;
    uo = _e87.w;
    let _e90 = ray_2;
    let _e91 = o;
    aim = dot(_e90, -(_e91));
    let _e95 = ray_2;
    let _e96 = o;
    let _e97 = aim;
    tangent = (_e95 + (_e96 * _e97));
    let _e101 = tangent;
    theta = length(_e101);
    let _e104 = tangent;
    let _e106 = theta;
    perpendicular = (_e104 / vec3(max(0.000000001f, _e106)));
    let _e111 = shadowAngle;
    falling = (_e111 > 0f);
    let _e115 = theta;
    let _e116 = aim;
    angle_1 = atan2(_e115, _e116);
    let _e119 = falling;
    if _e119 {
        let _e121 = uo;
        let _e123 = aim;
        local_8 = (1f - (sqrt(_e121) * _e123));
    } else {
        let _e128 = uo;
        local_8 = sqrt(max(0.001f, (1f - _e128)));
    }
    let _e133 = local_8;
    energy_4 = _e133;
    let _e135 = theta;
    let _e136 = uo;
    angularMomentum = (_e135 / _e136);
    let _e139 = angularMomentum;
    let _e141 = energy_4;
    impact_3 = (_e139 / max(0.0000001f, _e141));
    let _e145 = falling;
    if _e145 {
        let _e146 = angle_1;
        let _e148 = shadowAngle;
        local_9 = ((_e146 * critical) / _e148);
    } else {
        let _e150 = impact_3;
        local_9 = _e150;
    }
    let _e152 = local_9;
    b_2 = _e152;
    let _e154 = aim;
    front = (_e154 > 0f);
    let _e158 = b_2;
    let _e160 = b_2;
    tc_7 = (_e158 / (4f + _e160));
    let _e164 = falling;
    if _e164 {
        let _e165 = angle_1;
        let _e166 = fallCone(_e165);
        local_10 = _e166;
    } else {
        local_10 = vec2(0f);
    }
    let _e170 = local_10;
    cone_2 = _e170;
    let _e172 = falling;
    if _e172 {
        let _e173 = cone_2;
        local_11 = _e173.y;
    } else {
        let _e175 = tc_7;
        let _e176 = rayEscape(_e175);
        local_11 = _e176;
    }
    let _e178 = local_11;
    escaped = _e178;
    let _e180 = falling;
    if _e180 {
        let _e181 = angle_1;
        let _e182 = shadowAngle;
        local_12 = (_e181 < _e182);
    } else {
        let _e184 = front;
        let _e185 = b_2;
        local_12 = (_e184 && (_e185 < critical));
    }
    let _e189 = local_12;
    capture = _e189;
    let _e191 = escaped;
    if (_e191 < 0f) {
        local_13 = 0f;
    } else {
        let _e195 = escaped;
        local_13 = _e195;
    }
    let _e197 = local_13;
    exitAngle = _e197;
    let _e199 = o;
    let _e200 = exitAngle;
    let _e203 = perpendicular;
    let _e204 = exitAngle;
    backgroundRay = ((_e199 * cos(_e200)) + (_e203 * sin(_e204)));
    let _e209 = falling;
    if !(_e209) {
        {
            let _e211 = front;
            let _e213 = b_2;
            if (!(_e211) || (_e213 > 650f)) {
                let _e217 = ray_2;
                backgroundRay = _e217;
            } else {
                let _e218 = b_2;
                if (_e218 > 250f) {
                    let _e221 = backgroundRay;
                    let _e222 = ray_2;
                    let _e225 = b_2;
                    backgroundRay = normalize(mix(_e221, _e222, vec3(smoothstep(250f, 650f, _e225))));
                }
            }
        }
    }
    let _e230 = backgroundRay;
    let _e231 = sky(_e230);
    outLight = _e231;
    let _e233 = starTwo;
    if (_e233.w > 0f) {
        {
            let _e237 = backgroundRay;
            let _e238 = starTwo;
            let _e243 = backgroundRay;
            let _e244 = starTwo;
            let _e248 = starTwo;
            if ((dot(_e237, _e238.xyz) > 0f) && (length(cross(_e243, _e244.xyz)) < _e248.w)) {
                outLight = vec3(0f);
            }
            let _e254 = outLight;
            let _e255 = backgroundRay;
            let _e256 = starTwo;
            let _e262 = star(_e255, _e256, vec3<f32>(0.416f, 0.735f, 1.37f), 0.88f);
            outLight = (_e254 + _e262);
        }
    }
    let _e264 = falling;
    if _e264 {
        {
            let _e267 = energy_4;
            g_3 = (1f / max(0.0001f, _e267));
            let _e281 = red;
            let _e286 = g_3;
            tint = mix(_e281, vec3(1f), vec3(smoothstep(0.17f, 1f, _e286)));
            let _e291 = outLight;
            let _e292 = tint;
            let _e293 = blue;
            let _e296 = g_3;
            let _e300 = g_3;
            outLight = (_e291 * (mix(_e292, _e293, vec3(smoothstep(1f, 2.8f, _e296))) * clamp(pow(_e300, 1.22f), 0.125f, 8f)));
        }
    }
    let _e308 = capture;
    if _e308 {
        outLight = vec3<f32>(0.0005f, 0.001f, 0.002f);
    }
    let _e313 = falling;
    let _e315 = front;
    let _e317 = b_2;
    if (!(_e313) && (!(_e315) || (_e317 > 200f))) {
        let _e322 = outLight;
        return _e322;
    }
    let _e323 = o;
    let _e324 = spin;
    y = dot(_e323, _e324);
    let _e327 = perpendicular;
    let _e328 = spin;
    z_2 = dot(_e327, _e328);
    let _e331 = y;
    let _e333 = z_2;
    let _e337 = (atan2(-(_e331), (_e333 + 0.0000000001f)) + PI);
    start = (_e337 - (floor((_e337 / PI)) * PI));
    let _e343 = spin;
    let _e344 = o;
    let _e345 = perpendicular;
    angularSign = dot(_e343, cross(_e344, _e345));
    let _e349 = b_2;
    let _e350 = angularSign;
    line = (_e349 * _e350);
    let _e356 = b_2;
    let _e357 = fwidth(_e356);
    width_1 = max(0.00001f, _e357);
    let _e360 = falling;
    if _e360 {
        let _e364 = uo;
        let _e369 = uo;
        let _e371 = uo;
        local_14 = (1f / ((1f + (3.35f * sqrt(_e364))) + ((2.4f * _e369) * sqrt(_e371))));
    } else {
        local_14 = 1f;
    }
    let _e378 = local_14;
    gain = _e378;
    loop {
        let _e382 = i_1;
        if !((_e382 >= 0i)) {
            break;
        }
        {
            let _e389 = start;
            let _e390 = i_1;
            phi_4 = (_e389 + (f32(_e390) * PI));
            let _e395 = falling;
            if _e395 {
                let _e396 = cone_2;
                let _e397 = phi_4;
                let _e398 = impact_3;
                let _e399 = fallInverse(_e396, _e397, _e398);
                local_15 = _e399;
            } else {
                let _e400 = tc_7;
                let _e401 = phi_4;
                let _e402 = inverseRadius(_e400, _e401);
                local_15 = _e402;
            }
            let _e404 = local_15;
            u_1 = _e404;
            let _e406 = u_1;
            let _e409 = u_1;
            if ((_e406 > 0.0001f) && (_e409 < 0.336f)) {
                {
                    let _e413 = o;
                    let _e414 = phi_4;
                    let _e417 = perpendicular;
                    let _e418 = phi_4;
                    surface = ((_e413 * cos(_e414)) + (_e417 * sin(_e418)));
                    let _e423 = u_1;
                    let _e424 = surface;
                    let _e425 = angularMomentum;
                    let _e426 = angularSign;
                    let _e428 = energy_4;
                    let _e429 = falling;
                    if _e429 {
                        let _e430 = uo;
                        local_16 = _e430;
                    } else {
                        local_16 = 0f;
                    }
                    let _e433 = local_16;
                    let _e434 = annulus(_e423, _e424, (_e425 * _e426), _e428, _e433);
                    layer = _e434;
                    let _e436 = falling;
                    if _e436 {
                        {
                            let _e437 = layer;
                            let _e439 = layer;
                            let _e441 = gain;
                            let _e442 = (_e439.xyz * _e441);
                            layer.x = _e442.x;
                            layer.y = _e442.y;
                            layer.z = _e442.z;
                            let _e449 = layer;
                            let _e451 = layer;
                            let _e453 = layer;
                            peak = max(_e449.x, max(_e451.y, _e453.z));
                            let _e458 = layer;
                            let _e460 = layer;
                            let _e465 = peak;
                            let _e472 = (_e460.xyz / vec3((1f + (0.51f * max(0f, (_e465 - 0.89f))))));
                            layer.x = _e472.x;
                            layer.y = _e472.y;
                            layer.z = _e472.z;
                            let _e479 = i_1;
                            let _e482 = uo;
                            if ((_e479 > 0i) || (_e482 > 0.334f)) {
                                let _e487 = layer;
                                let _e491 = width_1;
                                let _e493 = b_2;
                                layer.w = (_e487.w * smoothstep(0f, (1.32f * _e491), (_e493 - critical)));
                            }
                        }
                    }
                    let _e497 = outLight;
                    let _e498 = layer;
                    let _e500 = layer;
                    outLight = mix(_e497, _e498.xyz, vec3(_e500.w));
                    let _e504 = layer;
                    let _e506 = depth;
                    depth = max(_e504.w, _e506);
                }
            }
        }
        continuing {
            let _e386 = i_1;
            i_1 = (_e386 - 1i);
        }
    }
    let _e508 = falling;
    if _e508 {
        local_17 = 0.002f;
    } else {
        local_17 = 0.014f;
    }
    let _e512 = local_17;
    let _e513 = width_1;
    horizonSize = max(_e512, _e513);
    let _e516 = b_2;
    limb_1 = abs((_e516 - critical));
    let _e520 = limb_1;
    let _e522 = falling;
    if _e522 {
        local_18 = 0.011f;
    } else {
        local_18 = 0.024f;
    }
    let _e526 = local_18;
    let _e527 = horizonSize;
    ring = exp((-(_e520) / max(_e526, (_e527 * 0.82f))));
    let _e534 = limb_1;
    caustic = exp((-(_e534) * 6f));
    let _e541 = line;
    let _e545 = sat((0.52f - (_e541 * 0.133f)));
    beam = _e545;
    let _e547 = spin;
    let _e548 = o;
    side_3 = normalize((cross(_e547, _e548) + vec3(0.0000001f)));
    let _e555 = ray_2;
    let _e556 = spin;
    let _e558 = aim;
    let _e559 = uo;
    let _e562 = o;
    let _e563 = spin;
    let _e565 = uo;
    rScreen = ((dot(_e555, _e556) * (_e558 / _e559)) + (dot(_e562, _e563) / _e565));
    let _e569 = rScreen;
    gap = abs(_e569);
    let _e572 = gap;
    let _e576 = b_2;
    let _e583 = b_2;
    halo = (exp(((-(_e572) * 1.35f) - (_e576 * 0.077f))) * smoothstep(1.77f, 3.9f, _e583));
    let _e587 = falling;
    if _e587 {
        let _e588 = halo;
        let _e592 = uo;
        halo = (_e588 * (1f - smoothstep(0.13f, 0.41f, _e592)));
    }
    let _e602 = beam;
    glow = (0.37f + (_e602 * 0.85f));
    let _e607 = falling;
    if _e607 {
        {
            let _e610 = uo;
            inner = smoothstep(0.15f, 2.1f, _e610);
            let _e621 = beam;
            fringe = mix(vec3<f32>(0.39f, 0.75f, 1.53f), vec3<f32>(0.69f, 1.23f, 1.94f), vec3(_e621));
            let _e625 = color_1;
            let _e626 = fringe;
            let _e627 = inner;
            color_1 = mix(_e625, _e626, vec3(_e627));
            let _e630 = limb_1;
            let _e636 = limb_1;
            skirt = (exp((-(_e630) * 15f)) + (0.22f * exp((-(_e636) * 4.85f))));
            let _e644 = inner;
            let _e649 = uo;
            flare_1 = (_e644 * (0.34f + (0.5f * smoothstep(1.9f, 22f, _e649))));
            let _e655 = outLight;
            let _e656 = fringe;
            let _e657 = glow;
            let _e659 = flare_1;
            let _e661 = ring;
            let _e663 = skirt;
            outLight = (_e655 + (((_e656 * _e657) * _e659) * (_e661 + (0.42f * _e663))));
        }
    }
    let _e668 = outLight;
    let _e669 = color_1;
    let _e670 = glow;
    let _e673 = ring;
    let _e676 = caustic;
    let _e680 = halo;
    outLight = (_e668 + ((_e669 * _e670) * (((0.54f * _e673) + (0.088f * _e676)) + (0.36f * _e680))));
    let _e685 = outLight;
    let _e686 = color_1;
    let _e689 = b_2;
    let _e695 = glow;
    let _e699 = b_2;
    let _e702 = falling;
    if _e702 {
        let _e706 = uo;
        local_19 = (1f - smoothstep(0.25f, 1.1f, _e706));
    } else {
        local_19 = 1f;
    }
    let _e711 = local_19;
    outLight = (_e685 + (((((_e686 * 0.15f) * exp((-(_e689) * 0.127f))) * _e695) * smoothstep(1.76f, 3.15f, _e699)) * _e711));
    let _e714 = outLight;
    return _e714;
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var shift: f32 = 1f;
    var deflection: vec3<f32> = vec3(0f);
    var b2_: f32;
    var g_4: f32;
    var cosine: f32;
    var bg_1: vec3<f32>;
    var k_1: f32;
    var local_20: vec3<f32>;
    var tone_2: vec3<f32>;

    let _e81 = vRay_1;
    rd_2 = normalize(_e81);
    let _e89 = localBeta;
    let _e90 = localBeta;
    b2_ = dot(_e89, _e90);
    let _e93 = b2_;
    if (_e93 >= 0.00000000000000000001f) {
        {
            let _e98 = b2_;
            g_4 = inverseSqrt(max(0.000001f, (1f - _e98)));
            let _e103 = rd_2;
            let _e104 = localBeta;
            cosine = dot(_e103, _e104);
            let _e107 = g_4;
            let _e108 = g_4;
            let _e109 = cosine;
            let _e111 = g_4;
            let _e118 = localBeta;
            deflection = ((_e107 * (((_e108 * _e109) / (_e111 + 1f)) - 1f)) * _e118);
            let _e120 = rd_2;
            let _e121 = deflection;
            rd_2 = normalize((_e120 + _e121));
            let _e125 = g_4;
            let _e127 = cosine;
            shift = (1f / (_e125 * (1f - _e127)));
        }
    }
    let _e132 = rd_2;
    let _e133 = blackHole(_e132);
    bg_1 = _e133;
    let _e134 = bg_1;
    let _e135 = lum;
    bg_1 = (_e134 * _e135);
    let _e137 = b2_;
    if (_e137 > 0.000000000001f) {
        {
            let _e140 = shift;
            k_1 = clamp(log2(_e140), -1f, 1f);
            let _e147 = k_1;
            if (_e147 > 0f) {
                let _e152 = k_1;
                let _e157 = k_1;
                let _e162 = k_1;
                local_20 = vec3<f32>((1f - (0.55f * _e152)), (1f - (0.09f * _e157)), (1f + (0.33f * _e162)));
            } else {
                let _e168 = k_1;
                let _e173 = k_1;
                let _e178 = k_1;
                local_20 = vec3<f32>((1f - (0.31f * _e168)), (1f + (0.4f * _e173)), (1f + (0.84f * _e178)));
            }
            let _e183 = local_20;
            tone_2 = _e183;
            let _e185 = bg_1;
            let _e186 = tone_2;
            let _e187 = shift;
            bg_1 = (_e185 * (_e186 * clamp(pow(_e187, 1.35f), 0.12f, 3f)));
        }
    }
    let _e195 = bg_1;
    let _e202 = bg_1;
    let _e217 = bg_1;
    bg_1 = mix(_e195, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e202 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e217));
    let _e220 = bg_1;
    let _e221 = pv_fragCoord;
    let _e223 = hash(_e221.xy);
    let _e234 = clamp((_e220 + vec3(((_e223 - 0.5f) / 256f))), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e234.x, _e234.y, _e234.z, 1f);
    return;
}

fn main_1() {
    let _e81 = pv_uniforms;
    uRight = _e81.pv_uRight;
    let _e83 = pv_uniforms;
    uUp = _e83.pv_uUp;
    let _e85 = pv_uniforms;
    uLook = _e85.pv_uLook;
    let _e87 = pv_uniforms;
    uSize = _e87.pv_uSize;
    let _e89 = pv_uniforms;
    starOne = _e89.pv_starOne;
    let _e91 = pv_uniforms;
    starTwo = _e91.pv_starTwo;
    let _e93 = pv_uniforms;
    glareMask = _e93.pv_glareMask;
    let _e95 = pv_uniforms;
    starsTint = _e95.pv_starsTint;
    let _e97 = pv_uniforms;
    localBeta = _e97.pv_localBeta;
    let _e99 = pv_uniforms;
    time = _e99.pv_time;
    let _e101 = pv_uniforms;
    quiet = _e101.pv_quiet;
    let _e103 = pv_uniforms;
    scale_1 = _e103.pv_scale;
    let _e105 = pv_uniforms;
    lum = _e105.pv_lum;
    let _e107 = pv_uniforms;
    spin = _e107.pv_spin;
    let _e109 = pv_uniforms;
    shadowAngle = _e109.pv_shadowAngle;
    let _e111 = pv_uniforms;
    angleRows = _e111.pv_angleRows;
    let _e113 = pv_uniforms;
    diskCycle = _e113.pv_diskCycle;
    let _e115 = pv_uniforms;
    diskRate = _e115.pv_diskRate;
    let _e117 = pv_uniforms;
    jetTime = _e117.pv_jetTime;
    let _e119 = pv_uniforms;
    gpuViewportSize = _e119.pv_gpuViewportSize;
    let _e122 = gl_FragCoord_1;
    let _e124 = gpuViewportSize;
    let _e126 = gl_FragCoord_1;
    let _e129 = gl_FragCoord_1;
    let _e130 = _e129.zw;
    pv_fragCoord = vec4<f32>(_e122.x, (_e124.y - _e126.y), _e130.x, _e130.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e126 = pv_fragColor;
    return FragmentOutput(_e126);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:156,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:164,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`shadowAngle`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`angleRows`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`diskCycle`,type:`float`,count:1,array:!1,offset:196,stride:4,columns:1,rows:1,kind:`float`},{name:`diskRate`,type:`float`,count:1,array:!1,offset:200,stride:4,columns:1,rows:1,kind:`float`},{name:`jetTime`,type:`float`,count:1,array:!1,offset:204,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:208,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:224,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`paths`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`fallCurves`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativePaths`,type:`sampler2D`,textureBinding:9,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};