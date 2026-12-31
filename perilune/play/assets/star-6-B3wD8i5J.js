var e={label:`star-6`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_starOne: vec4<f32>,
    pv_starTwo: vec4<f32>,
    pv_glareMask: vec2<f32>,
    pv_toChart: mat3x3<f32>,
    pv_spectrumA: vec4<f32>,
    pv_spectrumB: vec4<f32>,
    pv_profileA: vec4<f32>,
    pv_profileB: vec4<f32>,
    pv_dustKind: i32,
    pv_dustEye: vec3<f32>,
    pv_starsTint: vec3<f32>,
    pv_localBeta: vec3<f32>,
    pv_time: f32,
    pv_quiet: f32,
    pv_scale: f32,
    pv_lum: f32,
    pv_spin: vec3<f32>,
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

    let _e55 = position_1;
    let _e57 = uClip;
    let _e60 = uClip;
    p = ((_e55.xy * _e57.zw) + _e60.xy);
    let _e64 = p;
    vScreen = _e64;
    let _e65 = uLook;
    let _e66 = uRight;
    let _e67 = p;
    let _e70 = uSize;
    let _e74 = uUp;
    let _e75 = p;
    let _e78 = uSize;
    vRay = ((_e65 + ((_e66 * _e67.x) * _e70.x)) + ((_e74 * _e75.y) * _e78.y));
    let _e83 = p;
    gl_Position = vec4<f32>(_e83.x, _e83.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e56 = pv_uniforms;
    uRight = _e56.pv_uRight;
    let _e58 = pv_uniforms;
    uUp = _e58.pv_uUp;
    let _e60 = pv_uniforms;
    uLook = _e60.pv_uLook;
    let _e62 = pv_uniforms;
    uSize = _e62.pv_uSize;
    let _e64 = pv_uniforms;
    uClip = _e64.pv_uClip;
    pv_main();
    let _e67 = gl_Position;
    let _e69 = gl_Position;
    gl_Position.z = ((_e67.z + _e69.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e66 = vRay;
    let _e68 = vScreen;
    let _e70 = gl_Position;
    return VertexOutput(_e66, _e68, _e70);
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
    pv_toChart: mat3x3<f32>,
    pv_spectrumA: vec4<f32>,
    pv_spectrumB: vec4<f32>,
    pv_profileA: vec4<f32>,
    pv_profileB: vec4<f32>,
    pv_dustKind: i32,
    pv_dustEye: vec3<f32>,
    pv_starsTint: vec3<f32>,
    pv_localBeta: vec3<f32>,
    pv_time: f32,
    pv_quiet: f32,
    pv_scale: f32,
    pv_lum: f32,
    pv_spin: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const TAU: f32 = 6.2831855f;
const invTau: f32 = 0.15915494f;

var<private> uRight: vec3<f32>;
var<private> uUp: vec3<f32>;
var<private> uLook: vec3<f32>;
var<private> uSize: vec2<f32>;
var<private> starOne: vec4<f32>;
var<private> starTwo: vec4<f32>;
var<private> glareMask: vec2<f32>;
var<private> toChart: mat3x3<f32>;
var<private> spectrumA: vec4<f32>;
var<private> spectrumB: vec4<f32>;
var<private> profileA: vec4<f32>;
var<private> profileB: vec4<f32>;
var<private> dustKind: i32;
var<private> dustEye: vec3<f32>;
var<private> starsTint: vec3<f32>;
var<private> localBeta: vec3<f32>;
var<private> time: f32;
var<private> quiet: f32;
var<private> scale_2: f32;
var<private> lum: f32;
var<private> spin: vec3<f32>;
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
    var local_2: f32;
    var local_3: f32;
    var gal: vec3<f32>;
    var latitude: f32;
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
    let _e86 = dustKind;
    if (_e86 == 0i) {
        let _e90 = profileA;
        let _e92 = starTwo;
        if (_e92.w > 0f) {
            let _e96 = profileB;
            local_2 = _e96.w;
        } else {
            local_2 = 0f;
        }
        let _e100 = local_2;
        local_3 = (0.23f * (_e90.w + _e100));
    } else {
        local_3 = 0.84f;
    }
    let _e105 = local_3;
    let _e106 = rot(_e105);
    let _e107 = q_3;
    let _e109 = (_e106 * _e107.yz);
    q_3.y = _e109.x;
    q_3.z = _e109.y;
    let _e114 = q_3;
    let _e122 = rot(3.988f);
    let _e123 = q_3;
    let _e125 = (_e122 * _e123.xz);
    q_3.x = _e125.x;
    q_3.z = _e125.y;
    let _e130 = q_3;
    let _e133 = rot(0.92f);
    let _e134 = q_3;
    let _e136 = (_e133 * _e134.xy);
    q_3.x = _e136.x;
    q_3.y = _e136.y;
    let _e141 = toChart;
    let _e142 = d_2;
    gal = (_e141 * _e142);
    let _e145 = gal;
    latitude = (asin(clamp(_e145.y, -1f, 1f)) / PI);
    let _e155 = gal;
    let _e157 = gal;
    let _e164 = latitude;
    uv_3 = vec2<f32>((0.5f - (atan2(_e155.z, -(_e157.x)) * invTau)), (0.5f + _e164));
    let _e168 = uv_3;
    let _e169 = dpdx(_e168);
    dx = _e169;
    let _e171 = uv_3;
    let _e172 = pv_dFdy_1(_e171);
    dy = _e172;
    let _e175 = dx;
    let _e177 = dx;
    dx.x = (_e175.x - round(_e177.x));
    let _e182 = dy;
    let _e184 = dy;
    dy.x = (_e182.x - round(_e184.x));
    let _e190 = uv_3;
    let _e191 = dx;
    let _e192 = dy;
    let _e193 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e190, _e191, _e192);
    dust = _e193.xyz;
    let _e202 = dust;
    let _e207 = starsTint;
    bg = (vec3<f32>(0.003f, 0.007f, 0.018f) + (max(vec3(0f), (_e202 - vec3(0.043f))) * _e207));
    let _e211 = q_3;
    let _e212 = dpdx(_e211);
    horizontal_2 = _e212;
    let _e214 = q_3;
    let _e215 = pv_dFdy_2(_e214);
    vertical_2 = _e215;
    let _e217 = horizontal_2;
    let _e219 = vertical_2;
    pixel_3 = max(length(_e217), length(_e219));
    let _e226 = q_3;
    polar = smoothstep(-0.17f, 0.17f, _e226.y);
    let _e230 = polar;
    if (_e230 > 0.001f) {
        let _e233 = bg;
        let _e234 = polar;
        let _e235 = q_3;
        let _e236 = horizontal_2;
        let _e237 = vertical_2;
        let _e238 = pixel_3;
        let _e240 = rich_2;
        let _e241 = fieldPins(_e235, _e236, _e237, _e238, 1f, _e240);
        bg = (_e233 + (_e234 * _e241));
    }
    let _e244 = polar;
    if (_e244 < 0.999f) {
        let _e247 = bg;
        let _e249 = polar;
        let _e251 = q_3;
        let _e252 = horizontal_2;
        let _e253 = vertical_2;
        let _e254 = pixel_3;
        let _e257 = rich_2;
        let _e258 = fieldPins(_e251, _e252, _e253, _e254, -1f, _e257);
        bg = (_e247 + ((1f - _e249) * _e258));
    }
    let _e261 = bg;
    return _e261;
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
    var local_4: f32;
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
        local_4 = (acos(clamp(_e124, -1f, 1f)) / asin(min(0.999999f, _e131)));
    } else {
        let _e135 = off;
        let _e136 = core;
        local_4 = (_e135 / _e136);
    }
    let _e139 = local_4;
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

fn prominences(rd_2: vec3<f32>, closest: vec3<f32>, mu_1: f32, disk: f32, profile: vec4<f32>, tone_2: vec3<f32>, pixel_4: f32) -> vec3<f32> {
    var rd_3: vec3<f32>;
    var closest_1: vec3<f32>;
    var mu_2: f32;
    var disk_1: f32;
    var profile_1: vec4<f32>;
    var tone_3: vec3<f32>;
    var pixel_5: f32;
    var activity: f32;
    var arcs: vec3<f32> = vec3(0f);
    var slow: f32;
    var i_1: i32 = 0i;
    var phase: f32;
    var major: bool;
    var longitude: f32;
    var latitude_1: f32;
    var radial: vec3<f32>;
    var meridian: vec3<f32>;
    var north: vec3<f32>;
    var axis: vec3<f32>;
    var side: vec3<f32>;
    var proj: f32;
    var t_1: f32;
    var p_12: vec3<f32>;
    var y: f32;
    var local_5: f32;
    var burst: f32;
    var width_1: f32;
    var height: f32;
    var q_5: vec2<f32>;
    var span: f32;
    var fold: f32;
    var drift: f32;
    var edge: f32;
    var line: f32;
    var loop_: f32;
    var hot: f32;
    var color_1: vec3<f32>;

    rd_3 = rd_2;
    closest_1 = closest;
    mu_2 = mu_1;
    disk_1 = disk;
    profile_1 = profile;
    tone_3 = tone_2;
    pixel_5 = pixel_4;
    let _e94 = profile_1;
    activity = _e94.z;
    let _e97 = activity;
    let _e100 = pixel_5;
    if ((_e97 < 0.19f) || (_e100 > 0.104f)) {
        return vec3(0f);
    }
    let _e109 = time;
    let _e111 = quiet;
    slow = (_e109 * (1f - _e111));
    loop {
        let _e117 = i_1;
        if !((_e117 < 6i)) {
            break;
        }
        {
            let _e124 = profile_1;
            let _e126 = i_1;
            phase = (_e124.w + (f32(_e126) * 2.399963f));
            let _e132 = i_1;
            let _e135 = activity;
            major = ((_e132 == 0i) && (_e135 > 0.75f));
            let _e140 = phase;
            let _e141 = profile_1;
            longitude = (_e140 - _e141.y);
            let _e146 = phase;
            latitude_1 = (0.47f * sin((_e146 * 3.13f)));
            let _e152 = major;
            if _e152 {
                {
                    let _e156 = phase;
                    let _e160 = profile_1;
                    longitude = ((-1.122f + (0.085f * sin(_e156))) - _e160.y);
                    let _e165 = phase;
                    latitude_1 = (0.551f + (0.16f * cos(_e165)));
                }
            }
            let _e169 = longitude;
            let _e171 = latitude_1;
            let _e174 = latitude_1;
            let _e176 = longitude;
            let _e178 = latitude_1;
            radial = vec3<f32>((cos(_e169) * cos(_e171)), sin(_e174), (sin(_e176) * cos(_e178)));
            let _e183 = longitude;
            let _e187 = longitude;
            meridian = vec3<f32>(-(sin(_e183)), 0f, cos(_e187));
            let _e191 = meridian;
            let _e192 = radial;
            north = cross(_e191, _e192);
            let _e195 = north;
            let _e196 = meridian;
            let _e199 = phase;
            axis = normalize((_e195 + ((_e196 * 0.59f) * sin((_e199 * 3.76f)))));
            let _e207 = axis;
            let _e208 = radial;
            side = cross(_e207, _e208);
            let _e211 = rd_3;
            let _e212 = side;
            proj = dot(_e211, _e212);
            let _e215 = proj;
            if (abs(_e215) < 0.069f) {
                continue;
            }
            let _e219 = closest_1;
            let _e220 = side;
            let _e223 = proj;
            t_1 = (-(dot(_e219, _e220)) / _e223);
            let _e226 = disk_1;
            let _e229 = t_1;
            let _e230 = mu_2;
            let _e234 = t_1;
            if (((_e226 > 0.5f) && (_e229 > -(_e230))) || (abs(_e234) > 1.5f)) {
                continue;
            }
            let _e239 = closest_1;
            let _e240 = rd_3;
            let _e241 = t_1;
            p_12 = (_e239 + (_e240 * _e241));
            let _e245 = p_12;
            let _e246 = radial;
            y = (dot(_e245, _e246) - 0.977f);
            let _e251 = y;
            let _e254 = y;
            if ((_e251 < 0f) || (_e254 > 0.381f)) {
                continue;
            }
            let _e260 = slow;
            let _e263 = major;
            if _e263 {
                local_5 = 1.27f;
            } else {
                let _e265 = phase;
                local_5 = (_e265 * 1.41f);
            }
            let _e269 = local_5;
            burst = pow((0.5f + (0.5f * sin(((_e260 * 0.186f) + _e269)))), 5f);
            let _e279 = activity;
            let _e284 = phase;
            width_1 = ((0.049f + (0.081f * _e279)) * (0.84f + (0.19f * sin((_e284 * 6f)))));
            let _e292 = width_1;
            let _e295 = burst;
            let _e299 = activity;
            height = (_e292 * ((0.63f + (0.78f * _e295)) + (0.64f * _e299)));
            let _e304 = p_12;
            let _e305 = axis;
            let _e307 = width_1;
            let _e309 = y;
            let _e310 = height;
            q_5 = vec2<f32>((dot(_e304, _e305) / _e307), (_e309 / _e310));
            let _e314 = q_5;
            span = length(_e314);
            let _e317 = span;
            if (_e317 > 1.82f) {
                continue;
            }
            let _e320 = p_12;
            let _e323 = slow;
            let _e328 = noise3_(((_e320 * 37f) + vec3((_e323 * 0.157f))));
            fold = _e328;
            let _e330 = p_12;
            let _e333 = slow;
            let _e338 = noise3_(((_e330 * 16f) + vec3((_e333 * 0.093f))));
            drift = (_e338 - 0.5f);
            let _e342 = span;
            let _e344 = fold;
            let _e350 = drift;
            let _e355 = q_5;
            let _e358 = slow;
            edge = (((_e342 + (0.094f * (_e344 - 0.5f))) + (0.16f * _e350)) + (0.014f * sin(((21f * _e355.x) + (_e358 * 0.53f)))));
            let _e367 = pixel_5;
            let _e368 = width_1;
            line = max(0.034f, ((_e367 / _e368) * 0.96f));
            let _e374 = edge;
            let _e377 = line;
            let _e379 = sq(((_e374 - 0.94f) / _e377));
            let _e383 = edge;
            let _e387 = drift;
            let _e390 = line;
            let _e392 = sq((((_e383 - 0.81f) - (0.22f * _e387)) / _e390));
            let _e398 = edge;
            let _e402 = drift;
            let _e406 = q_5;
            let _e410 = line;
            let _e412 = sq(((((_e398 - 1.086f) + (0.19f * _e402)) + (0.06f * _e406.x)) / _e410));
            loop_ = ((exp(-(_e379)) + (0.35f * exp(-(_e392)))) + (0.53f * exp(-(_e412))));
            let _e419 = edge;
            let _e424 = sq(((_e419 - 0.95f) * 2.68f));
            let _e429 = loop_;
            let _e433 = line;
            hot = ((0.216f * exp(-(_e424))) + ((1.06f * _e429) * min(1f, (0.049f / _e433))));
            let _e439 = tone_3;
            let _e445 = burst;
            color_1 = mix(_e439, vec3<f32>(1f, 0.792f, 0.527f), vec3((0.45f * _e445)));
            let _e450 = arcs;
            let _e451 = color_1;
            let _e452 = hot;
            let _e454 = activity;
            let _e457 = burst;
            let _e462 = fold;
            let _e468 = proj;
            arcs = (_e450 + (((((_e451 * _e452) * _e454) * (0.54f + _e457)) * (0.35f + (1.12f * _e462))) * smoothstep(0.069f, 0.31f, abs(_e468))));
        }
        continuing {
            let _e121 = i_1;
            i_1 = (_e121 + 1i);
        }
    }
    let _e473 = arcs;
    return _e473;
}

fn photosphere(n_1: vec3<f32>, mu_3: f32, pixel_6: f32, profile_2: vec4<f32>, spectrum: vec4<f32>) -> vec3<f32> {
    var n_2: vec3<f32>;
    var mu_4: f32;
    var pixel_7: f32;
    var profile_3: vec4<f32>;
    var spectrum_1: vec4<f32>;
    var tint: vec3<f32>;
    var activity_1: f32;
    var blue: f32;
    var cold: f32;
    var giant: bool;
    var dwarf: bool;
    var seed: f32;
    var local_6: f32;
    var t_2: f32;
    var local_7: f32;
    var local_8: f32;
    var scale_1: f32;
    var q_6: vec3<f32>;
    var cells_3: f32;
    var patches_1: f32;
    var detail: f32;
    var contrast: f32;
    var resolution: f32;
    var grains: f32 = 0f;
    var fine: f32;
    var network: f32;
    var local_9: f32;
    var mesh: f32;
    var band: f32;
    var spots_1: f32;
    var gentle: f32;
    var turbulence: f32;
    var rolls: f32;
    var lanes: f32;
    var local_10: f32;
    var local_11: f32;
    var intensity: f32;
    var local_12: f32;
    var local_13: f32;
    var limb_1: f32;
    var tone_4: vec3<f32>;
    var surface: vec3<f32>;
    var convection: f32;
    var local_14: f32;
    var plage: f32;
    var pulse: f32;

    n_2 = n_1;
    mu_4 = mu_3;
    pixel_7 = pixel_6;
    profile_3 = profile_2;
    spectrum_1 = spectrum;
    let _e90 = spectrum_1;
    tint = _e90.xyz;
    let _e93 = profile_3;
    activity_1 = _e93.z;
    let _e98 = profile_3;
    blue = smoothstep(6100f, 11000f, _e98.x);
    let _e105 = profile_3;
    cold = (1f - smoothstep(2580f, 5630f, _e105.x));
    let _e110 = spectrum_1;
    giant = (_e110.w == 1f);
    let _e115 = spectrum_1;
    dwarf = (_e115.w == 2f);
    let _e120 = profile_3;
    seed = _e120.w;
    let _e123 = time;
    let _e125 = quiet;
    let _e128 = giant;
    if _e128 {
        local_6 = 0.024f;
    } else {
        local_6 = 0.071f;
    }
    let _e132 = local_6;
    t_2 = ((_e123 * (1f - _e125)) * _e132);
    let _e135 = n_2;
    let _e137 = profile_3;
    let _e139 = rot(_e137.y);
    let _e140 = n_2;
    let _e142 = (_e139 * _e140.xz);
    n_2.x = _e142.x;
    n_2.z = _e142.y;
    let _e147 = giant;
    if _e147 {
        local_8 = 2.54f;
    } else {
        let _e149 = dwarf;
        if _e149 {
            local_7 = 34f;
        } else {
            let _e153 = cold;
            local_7 = mix(15f, 10f, _e153);
        }
        let _e156 = local_7;
        local_8 = _e156;
    }
    let _e158 = local_8;
    scale_1 = _e158;
    let _e160 = n_2;
    let _e161 = scale_1;
    let _e163 = seed;
    let _e164 = seed;
    let _e167 = seed;
    q_6 = ((_e160 * _e161) + vec3<f32>(_e163, (_e164 * 0.39f), (_e167 * 1.72f)));
    let _e173 = q_6;
    let _e175 = t_2;
    let _e178 = t_2;
    let _e181 = t_2;
    let _e185 = noise3_((_e173 + vec3<f32>((0.17f * _e175), (0.28f * _e178), (0.42f * _e181))));
    cells_3 = (_e185 - 0.5f);
    let _e189 = q_6;
    let _e192 = cells_3;
    let _e198 = t_2;
    let _e204 = noise3_((((_e189 * 2.35f) + vec3((_e192 * 1.43f))) + vec3<f32>(0.87f, (_e198 * 0.57f), 0.32f)));
    patches_1 = (_e204 - 0.5f);
    let _e208 = q_6;
    let _e212 = patches_1;
    let _e216 = cells_3;
    let _e219 = t_2;
    let _e224 = noise3_(((((_e208 * 6.24f) + vec3((1.79f * _e212))) + vec3(_e216)) + vec3((_e219 * 0.78f))));
    detail = (_e224 - 0.5f);
    let _e231 = pixel_7;
    let _e232 = scale_1;
    contrast = (1f - smoothstep(0.18f, 1.42f, (_e231 * _e232)));
    let _e240 = pixel_7;
    let _e241 = scale_1;
    resolution = (1f - smoothstep(0.19f, 1.46f, ((_e240 * _e241) * 6.24f)));
    let _e250 = pixel_7;
    let _e251 = scale_1;
    if ((_e250 * _e251) < 0.107f) {
        {
            let _e255 = q_6;
            let _e258 = detail;
            let _e263 = t_2;
            let _e266 = noise3_((((_e255 * 19.7f) + vec3((_e258 * 2.7f))) + vec3(_e263)));
            fine = (_e266 - 0.5f);
            let _e273 = fine;
            let _e275 = detail;
            network = (1f - smoothstep(0.006f, 0.079f, abs((_e273 + (0.33f * _e275)))));
            let _e283 = fine;
            let _e285 = giant;
            if _e285 {
                local_9 = 0.032f;
            } else {
                local_9 = 0.114f;
            }
            let _e289 = local_9;
            let _e290 = network;
            let _e298 = pixel_7;
            let _e299 = scale_1;
            grains = ((((0.27f * _e283) - (_e289 * _e290)) + 0.017f) * (1f - smoothstep(0.019f, 0.107f, (_e298 * _e299))));
            let _e304 = giant;
            if _e304 {
                let _e305 = grains;
                let _e306 = q_6;
                let _e310 = fine;
                let _e314 = t_2;
                let _e319 = noise3_((((_e306 * 64f) + vec3((3f * _e310))) + vec3((_e314 * 3f))));
                let _e327 = pixel_7;
                let _e328 = scale_1;
                grains = (_e305 + (((_e319 - 0.5f) * 0.164f) * (1f - smoothstep(0.005f, 0.031f, (_e327 * _e328)))));
            }
        }
    }
    let _e334 = detail;
    let _e335 = resolution;
    mesh = (_e334 * _e335);
    let _e341 = n_2;
    band = (1f - smoothstep(0.25f, 0.68f, abs(_e341.y)));
    let _e349 = cells_3;
    let _e352 = patches_1;
    let _e357 = mesh;
    let _e361 = band;
    let _e363 = contrast;
    spots_1 = ((smoothstep(0.196f, 0.354f, (((_e349 * 0.67f) + (_e352 * 0.46f)) + (0.17f * _e357))) * _e361) * _e363);
    let _e366 = contrast;
    let _e368 = cells_3;
    let _e371 = patches_1;
    let _e376 = mesh;
    let _e379 = grains;
    gentle = (((_e366 * ((0.238f * _e368) + (0.299f * _e371))) + (0.33f * _e376)) + _e379);
    let _e382 = gentle;
    let _e385 = blue;
    turbulence = (_e382 * (1f - (0.24f * _e385)));
    let _e390 = giant;
    if _e390 {
        {
            let _e391 = q_6;
            let _e394 = cells_3;
            let _e395 = patches_1;
            let _e396 = detail;
            let _e402 = t_2;
            let _e406 = noise3_((((_e391 * 1.14f) + (vec3<f32>(_e394, _e395, _e396) * 1.44f)) + vec3((0.07f * _e402))));
            rolls = (_e406 - 0.5f);
            let _e412 = rolls;
            let _e414 = cells_3;
            let _e418 = patches_1;
            let _e424 = contrast;
            lanes = (exp((-19f * abs(((_e412 + (0.42f * _e414)) + (0.14f * _e418))))) * _e424);
            let _e428 = cells_3;
            let _e431 = patches_1;
            let _e435 = mesh;
            let _e438 = grains;
            let _e441 = rolls;
            let _e445 = lanes;
            turbulence = ((((((1.09f * _e428) + (0.57f * _e431)) + (0.52f * _e435)) + _e438) + (0.53f * _e441)) - (0.187f * _e445));
        }
    }
    let _e449 = turbulence;
    let _e450 = dwarf;
    if _e450 {
        local_10 = 0.193f;
    } else {
        local_10 = 1f;
    }
    let _e454 = local_10;
    let _e457 = spots_1;
    let _e458 = dwarf;
    if _e458 {
        local_11 = 0f;
    } else {
        let _e462 = activity_1;
        let _e467 = blue;
        local_11 = ((0.28f + (0.57f * _e462)) * (1f - (0.72f * _e467)));
    }
    let _e472 = local_11;
    intensity = ((1f + (_e449 * _e454)) - (_e457 * _e472));
    let _e478 = mu_4;
    let _e480 = giant;
    if _e480 {
        local_13 = 0.63f;
    } else {
        let _e482 = dwarf;
        if _e482 {
            local_12 = 0.19f;
        } else {
            let _e486 = blue;
            local_12 = mix(0.49f, 0.29f, _e486);
        }
        let _e489 = local_12;
        local_13 = _e489;
    }
    let _e491 = local_13;
    limb_1 = (1f - ((1f - _e478) * _e491));
    let _e495 = tint;
    let _e502 = cold;
    tone_4 = (_e495 * mix(vec3(1f), vec3<f32>(1f, 0.857f, 0.707f), vec3(_e502)));
    let _e507 = giant;
    if _e507 {
        let _e508 = tone_4;
        tone_4 = (_e508 * vec3<f32>(1f, 0.671f, 0.534f));
    } else {
        let _e514 = dwarf;
        if !(_e514) {
            let _e516 = tone_4;
            let _e517 = tone_4;
            let _e523 = blue;
            tone_4 = mix(_e516, (_e517 * vec3<f32>(0.895f, 0.956f, 1f)), vec3(_e523));
        }
    }
    let _e526 = dwarf;
    if _e526 {
        let _e527 = tone_4;
        tone_4 = mix(_e527, vec3(1f), vec3(0.29f));
    }
    let _e533 = tone_4;
    let _e536 = mu_4;
    let _e540 = blue;
    let _e544 = limb_1;
    let _e547 = intensity;
    surface = (((_e533 * ((0.971f + (0.13f * _e536)) + (0.17f * _e540))) * _e544) * max(0.15f, _e547));
    let _e553 = turbulence;
    convection = smoothstep(0.12f, 0.49f, _e553);
    let _e556 = surface;
    let _e557 = tone_4;
    let _e563 = convection;
    let _e565 = giant;
    if _e565 {
        local_14 = 0.346f;
    } else {
        local_14 = 0.134f;
    }
    let _e569 = local_14;
    let _e572 = spots_1;
    let _e575 = limb_1;
    surface = (_e556 + ((((mix(_e557, vec3(1f), vec3(0.55f)) * _e563) * _e569) * (1f - _e572)) * _e575));
    let _e580 = patches_1;
    let _e581 = cells_3;
    let _e585 = mesh;
    let _e590 = band;
    let _e592 = contrast;
    plage = ((smoothstep(0.21f, 0.424f, ((_e580 + (_e581 * 0.38f)) + (_e585 * 0.28f))) * _e590) * _e592);
    let _e597 = t_2;
    let _e600 = seed;
    pulse = pow((0.5f + (0.5f * sin(((_e597 * 2.34f) + _e600)))), 6f);
    let _e608 = surface;
    let _e613 = plage;
    let _e617 = pulse;
    let _e621 = activity_1;
    surface = (_e608 + (((vec3<f32>(1f, 0.74f, 0.47f) * _e613) * (0.149f + (0.368f * _e617))) * _e621));
    let _e624 = giant;
    if _e624 {
        let _e625 = surface;
        let _e637 = turbulence;
        surface = (_e625 * mix(vec3<f32>(0.71f, 0.34f, 0.21f), vec3<f32>(1f, 1f, 1f), vec3(smoothstep(-0.73f, 0.11f, _e637))));
    }
    let _e642 = surface;
    return _e642;
}

fn inLens(starData: vec4<f32>, visibility: f32) -> f32 {
    var starData_1: vec4<f32>;
    var visibility_1: f32;
    var z: f32;
    var p_13: vec2<f32>;
    var frame: vec2<f32>;
    var cover: f32;

    starData_1 = starData;
    visibility_1 = visibility;
    let _e84 = starData_1;
    let _e86 = uLook;
    z = dot(_e84.xyz, _e86);
    let _e89 = z;
    let _e92 = starData_1;
    if ((_e89 <= 0f) || (_e92.w <= 0f)) {
        return 0f;
    }
    let _e98 = starData_1;
    let _e100 = uRight;
    let _e102 = starData_1;
    let _e104 = uUp;
    p_13 = abs(vec2<f32>(dot(_e98.xyz, _e100), dot(_e102.xyz, _e104)));
    let _e109 = p_13;
    let _e110 = starData_1;
    let _e114 = z;
    let _e115 = uSize;
    frame = ((_e109 - vec2(_e110.w)) / max((_e114 * _e115), vec2(0.000001f)));
    let _e125 = frame;
    let _e127 = frame;
    cover = (1f - smoothstep(0.72f, 1.46f, max(_e125.x, _e127.y)));
    let _e133 = visibility_1;
    let _e134 = cover;
    let _e138 = starData_1;
    let _e140 = uSize;
    let _e142 = uSize;
    return ((_e133 * _e134) * smoothstep(0.0005f, 0.018f, (_e138.w / min(_e140.x, _e142.y))));
}

fn surveyStar(bg_1: vec3<f32>, rd_4: vec3<f32>, starData_2: vec4<f32>, profile_4: vec4<f32>, spectrum_2: vec4<f32>, pixel_8: f32, visibility_2: f32) -> vec3<f32> {
    var bg_2: vec3<f32>;
    var rd_5: vec3<f32>;
    var starData_3: vec4<f32>;
    var profile_5: vec4<f32>;
    var spectrum_3: vec4<f32>;
    var pixel_9: f32;
    var visibility_3: f32;
    var tone_5: vec3<f32>;
    var radius_2: f32;
    var light_1: vec3<f32>;
    var facing_1: f32;
    var chord: vec3<f32>;
    var off_1: f32;
    var z_1: f32;
    var power: f32;
    var energy_4: f32;
    var resolved: f32;
    var optics: f32;
    var wide: f32;
    var bloomWidth: f32;
    var d_3: f32;
    var corona: vec3<f32>;
    var halo: f32;
    var lens: vec3<f32>;
    var point: f32;
    var s_1: vec2<f32>;
    var b_1: vec2<f32>;
    var v_4: vec2<f32>;
    var rays: f32;
    var closest_2: vec3<f32>;
    var mu_5: f32;
    var aa: f32;
    var cap_1: f32;
    var footprint_2: f32;
    var result_1: vec3<f32>;
    var n_3: vec3<f32>;
    var disk_2: vec3<f32>;
    var stellarTime: f32;
    var local_15: f32;
    var local_16: f32;
    var chroma: f32;
    var rim: vec3<f32>;
    var flare_1: f32;
    var filament: f32;
    var wind: f32;
    var flame: f32;
    var extent: f32;
    var tail: f32;
    var jets: f32;
    var coronaLine: f32;
    var streams: f32;
    var heat: f32;
    var radiance: f32;

    bg_2 = bg_1;
    rd_5 = rd_4;
    starData_3 = starData_2;
    profile_5 = profile_4;
    spectrum_3 = spectrum_2;
    pixel_9 = pixel_8;
    visibility_3 = visibility_2;
    let _e94 = spectrum_3;
    tone_5 = _e94.xyz;
    let _e97 = starData_3;
    radius_2 = _e97.w;
    let _e100 = starData_3;
    light_1 = _e100.xyz;
    let _e103 = rd_5;
    let _e104 = light_1;
    facing_1 = dot(_e103, _e104);
    let _e107 = radius_2;
    let _e110 = facing_1;
    if ((_e107 <= 0f) || (_e110 <= 0f)) {
        let _e114 = bg_2;
        return _e114;
    }
    let _e115 = rd_5;
    let _e116 = rd_5;
    let _e117 = light_1;
    chord = cross(_e115, cross(_e116, _e117));
    let _e121 = chord;
    off_1 = length(_e121);
    let _e124 = off_1;
    let _e125 = radius_2;
    z_1 = (_e124 / max(_e125, 0.0000000001f));
    let _e130 = radius_2;
    let _e133 = profile_5;
    let _e137 = sq((_e133.x / 5772f));
    power = ((_e130 / 0.00465047f) * _e137);
    let _e140 = power;
    energy_4 = clamp(pow(_e140, 0.345f), 0.062f, 2.38f);
    let _e149 = radius_2;
    let _e150 = pixel_9;
    resolved = smoothstep(1.41f, 6f, (_e149 / _e150));
    let _e155 = uSize;
    optics = clamp((2f * _e155.y), 0.00001f, 1f);
    let _e165 = radius_2;
    let _e166 = optics;
    wide = (1f - smoothstep(0.018f, 0.151f, (_e165 / _e166)));
    let _e172 = pixel_9;
    let _e176 = energy_4;
    let _e179 = optics;
    bloomWidth = max((1.23f * _e172), ((0.00054f + (0.00192f * _e176)) * _e179));
    let _e184 = off_1;
    let _e185 = radius_2;
    d_3 = max(0f, (_e184 - _e185));
    let _e189 = tone_5;
    corona = _e189;
    let _e191 = spectrum_3;
    if (_e191.w == 1f) {
        let _e195 = corona;
        corona = (_e195 * vec3<f32>(1f, 0.68f, 0.56f));
    }
    let _e201 = energy_4;
    let _e203 = d_3;
    let _e207 = optics;
    let _e212 = d_3;
    let _e216 = optics;
    halo = (_e201 * ((0.177f * exp(((-(_e203) * 7.7f) / _e207))) + (0.106f * exp(((-(_e212) * 24f) / _e216)))));
    let _e223 = halo;
    let _e224 = wide;
    let _e227 = wide;
    halo = (_e223 * (_e224 + (0.27f * (1f - _e227))));
    let _e232 = halo;
    let _e233 = energy_4;
    let _e235 = wide;
    let _e240 = d_3;
    let _e242 = bloomWidth;
    let _e246 = radius_2;
    halo = (_e232 + ((_e233 * (0.381f + (_e235 * 0.64f))) * exp((-(_e240) / ((_e242 * 2.32f) + (0.027f * _e246))))));
    let _e253 = corona;
    let _e254 = halo;
    lens = (_e253 * _e254);
    let _e257 = wide;
    if (_e257 > 0f) {
        {
            let _e260 = off_1;
            let _e261 = bloomWidth;
            let _e263 = sq((_e260 / _e261));
            point = exp(-(_e263));
            let _e267 = chord;
            let _e268 = uRight;
            let _e270 = chord;
            let _e271 = uUp;
            s_1 = vec2<f32>(dot(_e267, _e268), dot(_e270, _e271));
            let _e275 = s_1;
            let _e278 = energy_4;
            let _e280 = optics;
            let _e282 = bloomWidth;
            b_1 = (abs(_e275) / vec2<f32>(((0.082f * _e278) * _e280), (_e282 * 0.47f)));
            let _e288 = s_1;
            let _e292 = energy_4;
            let _e294 = optics;
            let _e296 = bloomWidth;
            v_4 = (abs(_e288.yx) / vec2<f32>(((0.025f * _e292) * _e294), (_e296 * 0.42f)));
            let _e303 = b_1;
            let _e306 = b_1;
            let _e312 = v_4;
            let _e315 = v_4;
            rays = ((0.46f * exp((-(_e303.x) - _e306.y))) + (0.17f * exp((-(_e312.x) - _e315.y))));
            let _e322 = lens;
            let _e323 = corona;
            let _e324 = energy_4;
            let _e326 = wide;
            let _e328 = rays;
            let _e330 = d_3;
            let _e334 = optics;
            lens = (_e322 + (((_e323 * _e324) * _e326) * (_e328 + (0.266f * exp(((-(_e330) * 42f) / _e334))))));
            let _e341 = lens;
            let _e342 = corona;
            let _e348 = point;
            let _e351 = resolved;
            let _e356 = energy_4;
            lens = (_e341 + (((mix(_e342, vec3(1f), vec3(0.79f)) * _e348) * (1f - _e351)) * (1.27f + (1.97f * sqrt(_e356)))));
        }
    }
    let _e362 = lens;
    let _e363 = visibility_3;
    lens = (_e362 * _e363);
    let _e365 = z_1;
    let _e368 = radius_2;
    let _e369 = pixel_9;
    if ((_e365 > 2.26f) || (_e368 < (_e369 * 0.41f))) {
        let _e374 = bg_2;
        let _e375 = lens;
        return (_e374 + _e375);
    }
    let _e377 = chord;
    let _e378 = radius_2;
    closest_2 = (_e377 / vec3(_e378));
    let _e384 = z_1;
    let _e385 = z_1;
    mu_5 = sqrt(max(0f, (1f - (_e384 * _e385))));
    let _e393 = pixel_9;
    let _e395 = radius_2;
    aa = max(0.00001f, ((0.67f * _e393) / _e395));
    let _e401 = aa;
    let _e404 = aa;
    let _e406 = z_1;
    let _e411 = radius_2;
    let _e412 = pixel_9;
    cap_1 = ((1f - smoothstep((1f - _e401), (1f + _e404), _e406)) * smoothstep(0.41f, 1.66f, (_e411 / _e412)));
    let _e417 = pixel_9;
    let _e418 = radius_2;
    footprint_2 = (_e417 / _e418);
    let _e421 = bg_2;
    result_1 = _e421;
    let _e423 = cap_1;
    if (_e423 > 0f) {
        {
            let _e426 = closest_2;
            let _e427 = rd_5;
            let _e428 = mu_5;
            n_3 = normalize((_e426 - (_e427 * _e428)));
            let _e433 = n_3;
            let _e434 = mu_5;
            let _e435 = footprint_2;
            let _e436 = profile_5;
            let _e437 = spectrum_3;
            let _e438 = photosphere(_e433, _e434, _e435, _e436, _e437);
            disk_2 = _e438;
            let _e440 = disk_2;
            let _e441 = wide;
            let _e442 = tone_5;
            let _e445 = energy_4;
            disk_2 = (_e440 + ((_e441 * _e442) * (0.61f + (_e445 * 0.49f))));
            let _e451 = result_1;
            let _e452 = disk_2;
            let _e453 = cap_1;
            result_1 = mix(_e451, _e452, vec3(_e453));
        }
    }
    let _e456 = time;
    let _e458 = quiet;
    stellarTime = ((_e456 * (1f - _e458)) * 0.061f);
    let _e464 = spectrum_3;
    if (_e464.w == 2f) {
        local_16 = 0.17f;
    } else {
        let _e469 = spectrum_3;
        if (_e469.w == 1f) {
            local_15 = 0.59f;
        } else {
            local_15 = 1f;
        }
        let _e476 = local_15;
        local_16 = _e476;
    }
    let _e478 = local_16;
    chroma = _e478;
    let _e480 = z_1;
    if (_e480 > 0.682f) {
        {
            let _e483 = closest_2;
            let _e484 = z_1;
            rim = (_e483 / vec3(_e484));
            let _e488 = rim;
            let _e490 = profile_5;
            let _e492 = rot(_e490.y);
            let _e493 = rim;
            let _e495 = (_e492 * _e493.xz);
            rim.x = _e495.x;
            rim.z = _e495.y;
            let _e500 = rim;
            let _e503 = profile_5;
            let _e507 = stellarTime;
            let _e512 = noise3_((((_e500 * 13f) + vec3(_e503.w)) + vec3((_e507 * 0.42f))));
            flare_1 = _e512;
            let _e514 = rim;
            let _e517 = flare_1;
            let _e518 = stellarTime;
            let _e519 = z_1;
            let _e524 = noise3_(((_e514 * 78f) + (vec3<f32>(_e517, _e518, _e519) * 2.67f)));
            filament = _e524;
            let _e526 = rim;
            let _e531 = z_1;
            let _e534 = stellarTime;
            let _e538 = noise3_(((_e526 * 31f) + vec3<f32>(0f, 0f, ((_e531 * 1.13f) - _e534))));
            wind = _e538;
            let _e540 = flare_1;
            let _e543 = wind;
            flame = ((_e540 * 0.56f) + (_e543 * 0.44f));
            let _e550 = flame;
            let _e551 = sq(_e550);
            let _e555 = profile_5;
            extent = ((0.018f + (0.141f * _e551)) + (0.034f * _e555.z));
            let _e561 = z_1;
            tail = max(0f, (_e561 - 1f));
            let _e566 = tail;
            let _e568 = extent;
            let _e573 = flame;
            let _e574 = sq(_e573);
            let _e578 = filament;
            jets = (exp((-(_e566) / _e568)) * (0.063f + ((1.06f * _e574) * (0.37f + (0.96f * _e578)))));
            let _e585 = z_1;
            let _e592 = filament;
            coronaLine = exp((-(abs((_e585 - 1f))) / (0.005f + (0.012f * _e592))));
            let _e598 = spectrum_3;
            let _e602 = profile_5;
            let _e607 = tail;
            if (((_e598.w == 0f) && (_e602.x > 8300f)) && (_e607 > 0f)) {
                {
                    let _e611 = rim;
                    let _e614 = wind;
                    let _e621 = tail;
                    let _e624 = stellarTime;
                    let _e628 = noise3_((((_e611 * 201f) + vec3((_e614 * 2.7f))) + vec3<f32>(0f, 0f, ((_e621 * 2f) - _e624))));
                    streams = _e628;
                    let _e632 = profile_5;
                    heat = smoothstep(8300f, 16900f, _e632.x);
                    let _e637 = flare_1;
                    let _e640 = wind;
                    let _e644 = streams;
                    radiance = pow((((0.42f * _e637) + (0.39f * _e640)) + (0.53f * _e644)), 4f);
                    let _e650 = jets;
                    let _e651 = heat;
                    let _e652 = tail;
                    let _e658 = radiance;
                    jets = (_e650 + (((_e651 * exp((-(_e652) * 5.7f))) * _e658) * 0.31f));
                }
            }
            let _e663 = result_1;
            let _e664 = corona;
            let _e665 = chroma;
            let _e668 = coronaLine;
            let _e670 = jets;
            let _e672 = cap_1;
            let _e677 = resolved;
            result_1 = (_e663 + (((_e664 * _e665) * ((0.438f * _e668) + (_e670 * (1f - _e672)))) * _e677));
        }
    }
    let _e680 = z_1;
    if (_e680 < 1.46f) {
        let _e683 = result_1;
        let _e684 = rd_5;
        let _e685 = closest_2;
        let _e686 = mu_5;
        let _e687 = cap_1;
        let _e688 = profile_5;
        let _e689 = corona;
        let _e690 = footprint_2;
        let _e691 = prominences(_e684, _e685, _e686, _e687, _e688, _e689, _e690);
        let _e692 = resolved;
        result_1 = (_e683 + (_e691 * _e692));
    }
    let _e695 = result_1;
    let _e696 = lens;
    let _e699 = cap_1;
    return (_e695 + (_e696 * (1f - (0.94f * _e699))));
}

fn beltGrains(radial_1: vec3<f32>, seed_1: f32, beta: bool) -> vec3<f32> {
    var radial_2: vec3<f32>;
    var seed_2: f32;
    var beta_1: bool;
    var y_1: f32;
    var local_17: f32;
    var h: f32;
    var haze: f32;
    var fine_1: f32;
    var primary: f32;
    var secondary: f32;
    var wisps: f32;
    var knots: f32;
    var scatter: f32;
    var local_18: vec3<f32>;
    var mainColor: vec3<f32>;
    var dust_1: vec3<f32>;

    radial_2 = radial_1;
    seed_2 = seed_1;
    beta_1 = beta;
    let _e86 = radial_2;
    y_1 = _e86.y;
    let _e89 = beta_1;
    if _e89 {
        let _e90 = radial_2;
        local_17 = dot(_e90, vec3<f32>(0.078f, 0.99619f, -0.038f));
    } else {
        let _e97 = y_1;
        local_17 = _e97;
    }
    let _e99 = local_17;
    h = _e99;
    let _e101 = y_1;
    let _e104 = sq((_e101 / 0.084f));
    haze = exp(-(_e104));
    let _e108 = y_1;
    let _e111 = sq((_e108 / 0.018f));
    fine_1 = exp(-(_e111));
    let _e115 = y_1;
    let _e118 = sq((_e115 / 0.037f));
    primary = exp(-(_e118));
    let _e122 = h;
    let _e125 = sq((_e122 / 0.015f));
    secondary = exp(-(_e125));
    let _e129 = radial_2;
    let _e135 = seed_2;
    let _e138 = noise3_(((_e129 * vec3<f32>(16f, 57f, 16f)) + vec3(_e135)));
    wisps = _e138;
    let _e140 = radial_2;
    let _e146 = wisps;
    let _e151 = seed_2;
    let _e154 = noise3_((((_e140 * vec3<f32>(108f, 287f, 108f)) + vec3((_e146 * 1.95f))) + vec3(_e151)));
    knots = _e154;
    let _e158 = wisps;
    let _e162 = knots;
    scatter = ((0.339f + (0.764f * _e158)) + (0.421f * _e162));
    let _e166 = beta_1;
    if _e166 {
        local_18 = vec3<f32>(0.57f, 0.687f, 0.93f);
    } else {
        local_18 = vec3<f32>(0.747f, 0.719f, 0.608f);
    }
    let _e176 = local_18;
    mainColor = _e176;
    let _e178 = mainColor;
    let _e180 = haze;
    let _e183 = primary;
    let _e187 = fine_1;
    let _e189 = scatter;
    dust_1 = (_e178 * (((0.227f * _e180) + (0.527f * _e183)) + ((0.83f * _e187) * _e189)));
    let _e194 = beta_1;
    if _e194 {
        let _e195 = dust_1;
        let _e200 = secondary;
        let _e204 = wisps;
        dust_1 = (_e195 + ((vec3<f32>(0.91f, 0.522f, 0.266f) * _e200) * (0.41f + (0.6f * _e204))));
    }
    let _e209 = dust_1;
    let _e210 = scatter;
    return (_e209 * _e210);
}

fn debris(rd_6: vec3<f32>) -> vec3<f32> {
    var rd_7: vec3<f32>;
    var beta_2: bool;
    var local_19: f32;
    var first: f32;
    var b_2: f32;
    var perpendicular: vec3<f32>;
    var impact2_: f32;
    var dust_2: vec3<f32> = vec3(0f);
    var i_2: i32 = 0i;
    var u: f32;
    var local_20: f32;
    var r_2: f32;
    var det: f32;
    var t_3: f32;
    var radial_3: vec3<f32>;
    var edge_1: f32;
    var r_3: f32 = 11f;
    var x: f32;
    var t_4: f32;
    var radial_4: vec3<f32>;
    var hot_1: f32;
    var local_21: f32;

    rd_7 = rd_6;
    let _e82 = dustKind;
    beta_2 = (_e82 == 2i);
    let _e86 = beta_2;
    if _e86 {
        local_19 = 46f;
    } else {
        local_19 = 145f;
    }
    let _e90 = local_19;
    first = _e90;
    let _e92 = rd_7;
    let _e97 = dustEye;
    let _e100 = first;
    let _e104 = beta_2;
    let _e107 = rd_7;
    let _e108 = dustEye;
    if (((abs(_e92.y) > (0.269f + ((2f * length(_e97)) / _e100))) && !(_e104)) && (dot(_e107, _e108) > 0f)) {
        return vec3(0f);
    }
    let _e115 = dustEye;
    let _e116 = rd_7;
    b_2 = dot(_e115, _e116);
    let _e119 = dustEye;
    let _e120 = rd_7;
    perpendicular = cross(_e119, _e120);
    let _e123 = perpendicular;
    let _e124 = perpendicular;
    impact2_ = dot(_e123, _e124);
    loop {
        let _e132 = i_2;
        if !((_e132 < 5i)) {
            break;
        }
        {
            let _e139 = i_2;
            u = ((f32(_e139) + 0.5f) / 5f);
            let _e146 = first;
            let _e147 = beta_2;
            if _e147 {
                local_20 = 227f;
            } else {
                local_20 = 429f;
            }
            let _e151 = local_20;
            let _e152 = u;
            let _e153 = u;
            r_2 = mix(_e146, _e151, (_e152 * _e153));
            let _e157 = r_2;
            let _e158 = r_2;
            let _e160 = impact2_;
            det = ((_e157 * _e158) - _e160);
            let _e163 = det;
            if (_e163 <= 0f) {
                continue;
            }
            let _e166 = det;
            let _e168 = b_2;
            t_3 = (sqrt(_e166) - _e168);
            let _e171 = t_3;
            if (_e171 <= 0f) {
                continue;
            }
            let _e174 = dustEye;
            let _e175 = rd_7;
            let _e176 = t_3;
            let _e179 = r_2;
            radial_3 = ((_e174 + (_e175 * _e176)) / vec3(_e179));
            let _e183 = radial_3;
            if (abs(_e183.y) > 0.286f) {
                continue;
            }
            let _e190 = r_2;
            let _e192 = r_2;
            let _e194 = det;
            let _e198 = r_2;
            let _e200 = t_3;
            edge_1 = (smoothstep(0f, ((0.065f * _e190) * _e192), _e194) * smoothstep(0f, (0.07f * _e198), _e200));
            let _e204 = dust_2;
            let _e205 = edge_1;
            let _e208 = u;
            let _e212 = radial_3;
            let _e213 = i_2;
            let _e217 = beta_2;
            let _e218 = beltGrains(_e212, (f32(_e213) * 3.11f), _e217);
            dust_2 = (_e204 + ((_e205 * (0.72f - (0.37f * _e208))) * _e218));
        }
        continuing {
            let _e136 = i_2;
            i_2 = (_e136 + 1i);
        }
    }
    let _e221 = beta_2;
    if !(_e221) {
        {
            let _e225 = r_3;
            let _e226 = r_3;
            let _e228 = impact2_;
            x = ((_e225 * _e226) - _e228);
            let _e231 = x;
            if (_e231 > 0f) {
                {
                    let _e234 = b_2;
                    let _e236 = x;
                    t_4 = (-(_e234) + sqrt(_e236));
                    let _e240 = dustEye;
                    let _e241 = rd_7;
                    let _e242 = t_4;
                    let _e245 = r_3;
                    radial_4 = ((_e240 + (_e241 * _e242)) / vec3(_e245));
                    let _e249 = radial_4;
                    let _e253 = sq((_e249.y / 0.042f));
                    let _e258 = t_4;
                    let _e263 = r_3;
                    let _e265 = r_3;
                    let _e267 = x;
                    hot_1 = ((exp(-(_e253)) * smoothstep(0f, 2.8f, _e258)) * smoothstep(0f, ((0.49f * _e263) * _e265), _e267));
                    let _e271 = dust_2;
                    let _e276 = hot_1;
                    dust_2 = (_e271 + ((vec3<f32>(1f, 0.51f, 0.207f) * _e276) * 1.64f));
                }
            }
        }
    }
    let _e281 = dust_2;
    let _e282 = beta_2;
    if _e282 {
        local_21 = 0.087f;
    } else {
        local_21 = 0.067f;
    }
    let _e286 = local_21;
    return (_e281 * _e286);
}

fn ejecta(color_2: vec3<f32>, rd_8: vec3<f32>) -> vec3<f32> {
    var color_3: vec3<f32>;
    var rd_9: vec3<f32>;
    var b_3: f32;
    var t_5: f32;
    var rEye: f32;
    var impact_1: f32;
    var i_3: i32 = 0i;
    var k: f32;
    var r_4: f32;
    var det_1: f32;
    var local_22: f32;
    var depth: f32;
    var p_14: vec3<f32>;
    var plume: f32;
    var cloud: f32;
    var flakes: f32;
    var veil: f32;
    var limb_2: f32;
    var tau: f32;
    var dust_3: vec3<f32>;

    color_3 = color_2;
    rd_9 = rd_8;
    let _e84 = dustEye;
    let _e85 = rd_9;
    b_3 = dot(_e84, _e85);
    let _e88 = time;
    let _e90 = quiet;
    t_5 = ((_e88 * (1f - _e90)) * 0.007f);
    let _e96 = dustEye;
    rEye = length(_e96);
    let _e99 = dustEye;
    let _e100 = rd_9;
    impact_1 = length(cross(_e99, _e100));
    loop {
        let _e106 = i_3;
        if !((_e106 < 3i)) {
            break;
        }
        {
            let _e113 = i_3;
            k = f32(_e113);
            let _e118 = k;
            let _e122 = t_5;
            let _e124 = k;
            r_4 = ((12.4f - (4.46f * _e118)) + (0.186f * sin((_e122 + (0.7f * _e124)))));
            let _e131 = r_4;
            let _e132 = r_4;
            let _e134 = impact_1;
            let _e135 = impact_1;
            det_1 = ((_e131 * _e132) - (_e134 * _e135));
            let _e139 = det_1;
            if (_e139 <= 0f) {
                continue;
            }
            let _e142 = rEye;
            let _e143 = r_4;
            if (_e142 > _e143) {
                local_22 = -1f;
            } else {
                local_22 = 1f;
            }
            let _e149 = local_22;
            let _e150 = det_1;
            let _e153 = b_3;
            depth = ((_e149 * sqrt(_e150)) - _e153);
            let _e156 = depth;
            let _e159 = rEye;
            let _e160 = r_4;
            let _e162 = impact_1;
            let _e166 = b_3;
            if ((_e156 <= 0f) || (((_e159 < _e160) && (_e162 < 1f)) && (_e166 < 0f))) {
                continue;
            }
            let _e171 = dustEye;
            let _e172 = depth;
            let _e173 = rd_9;
            let _e176 = r_4;
            p_14 = ((_e171 + (_e172 * _e173)) / vec3(_e176));
            let _e180 = p_14;
            let _e183 = t_5;
            let _e184 = k;
            let _e190 = noise3_(((_e180 * 3.47f) + vec3<f32>(_e183, (_e184 * 6.37f), 0f)));
            plume = _e190;
            let _e192 = p_14;
            let _e195 = k;
            let _e196 = plume;
            let _e199 = t_5;
            let _e202 = noise3_(((_e192 * 9.3f) + vec3<f32>(_e195, (_e196 * 1.84f), _e199)));
            cloud = _e202;
            let _e204 = p_14;
            let _e207 = plume;
            let _e208 = cloud;
            let _e209 = t_5;
            let _e214 = noise3_(((_e204 * 44f) + (vec3<f32>(_e207, _e208, _e209) * 2f)));
            flakes = _e214;
            let _e219 = plume;
            let _e222 = cloud;
            let _e226 = flakes;
            veil = smoothstep(0.35f, 0.82f, (((0.59f * _e219) + (0.31f * _e222)) + (0.1f * _e226)));
            let _e233 = det_1;
            let _e234 = r_4;
            let _e235 = r_4;
            limb_2 = smoothstep(0f, 0.19f, (_e233 / (_e234 * _e235)));
            let _e240 = veil;
            let _e241 = limb_2;
            let _e245 = k;
            let _e251 = depth;
            tau = (((_e240 * _e241) * (0.24f + (0.085f * _e245))) * smoothstep(0f, 0.84f, _e251));
            let _e263 = cloud;
            let _e264 = flakes;
            dust_3 = mix(vec3<f32>(0.228f, 0.064f, 0.035f), vec3<f32>(0.724f, 0.293f, 0.123f), vec3((_e263 * _e264)));
            let _e269 = color_3;
            let _e270 = dust_3;
            let _e271 = tau;
            color_3 = mix(_e269, _e270, vec3(_e271));
        }
        continuing {
            let _e110 = i_3;
            i_3 = (_e110 + 1i);
        }
    }
    let _e274 = color_3;
    return _e274;
}

fn pv_main() {
    var rd_10: vec3<f32>;
    var shift: f32 = 1f;
    var deflection: vec3<f32> = vec3(0f);
    var b2_: f32;
    var g_1: f32;
    var cosine: f32;
    var bg_3: vec3<f32>;
    var pixel_10: f32;
    var glare: f32;
    var k_1: f32;
    var local_23: vec3<f32>;
    var tone_6: vec3<f32>;

    let _e80 = vRay_1;
    rd_10 = normalize(_e80);
    let _e88 = localBeta;
    let _e89 = localBeta;
    b2_ = dot(_e88, _e89);
    let _e92 = b2_;
    if (_e92 >= 0.00000000000000000001f) {
        {
            let _e97 = b2_;
            g_1 = inverseSqrt(max(0.000001f, (1f - _e97)));
            let _e102 = rd_10;
            let _e103 = localBeta;
            cosine = dot(_e102, _e103);
            let _e106 = g_1;
            let _e107 = g_1;
            let _e108 = cosine;
            let _e110 = g_1;
            let _e117 = localBeta;
            deflection = ((_e106 * (((_e107 * _e108) / (_e110 + 1f)) - 1f)) * _e117);
            let _e119 = rd_10;
            let _e120 = deflection;
            rd_10 = normalize((_e119 + _e120));
            let _e124 = g_1;
            let _e126 = cosine;
            shift = (1f / (_e124 * (1f - _e126)));
        }
    }
    let _e131 = rd_10;
    let _e132 = dpdx(_e131);
    let _e134 = rd_10;
    let _e135 = pv_dFdy_2(_e134);
    pixel_10 = max(length(_e132), length(_e135));
    let _e139 = rd_10;
    let _e140 = sky(_e139);
    bg_3 = _e140;
    let _e141 = dustKind;
    let _e144 = dustKind;
    if ((_e141 == 2i) || (_e144 == 3i)) {
        let _e148 = bg_3;
        let _e149 = rd_10;
        let _e150 = debris(_e149);
        bg_3 = (_e148 + _e150);
    }
    let _e152 = starOne;
    let _e153 = glareMask;
    let _e155 = inLens(_e152, _e153.x);
    let _e156 = starTwo;
    let _e157 = glareMask;
    let _e159 = inLens(_e156, _e157.y);
    glare = max(_e155, _e159);
    let _e162 = bg_3;
    let _e164 = glare;
    let _e170 = uSize;
    bg_3 = (_e162 * (1f - ((_e164 * 0.857f) * (1f - smoothstep(0.015f, 0.23f, _e170.y)))));
    let _e177 = bg_3;
    let _e178 = rd_10;
    let _e179 = starOne;
    let _e180 = profileA;
    let _e181 = spectrumA;
    let _e182 = pixel_10;
    let _e183 = glareMask;
    let _e185 = surveyStar(_e177, _e178, _e179, _e180, _e181, _e182, _e183.x);
    bg_3 = _e185;
    let _e186 = starTwo;
    if (_e186.w > 0f) {
        let _e190 = bg_3;
        let _e191 = rd_10;
        let _e192 = starTwo;
        let _e193 = profileB;
        let _e194 = spectrumB;
        let _e195 = pixel_10;
        let _e196 = glareMask;
        let _e198 = surveyStar(_e190, _e191, _e192, _e193, _e194, _e195, _e196.y);
        bg_3 = _e198;
    }
    let _e199 = dustKind;
    if (_e199 == 1i) {
        let _e202 = bg_3;
        let _e203 = rd_10;
        let _e204 = ejecta(_e202, _e203);
        bg_3 = _e204;
    }
    let _e205 = bg_3;
    let _e206 = lum;
    bg_3 = (_e205 * _e206);
    let _e208 = b2_;
    if (_e208 > 0.000000000001f) {
        {
            let _e211 = shift;
            k_1 = clamp(log2(_e211), -1f, 1f);
            let _e218 = k_1;
            if (_e218 > 0f) {
                let _e223 = k_1;
                let _e228 = k_1;
                let _e233 = k_1;
                local_23 = vec3<f32>((1f - (0.55f * _e223)), (1f - (0.09f * _e228)), (1f + (0.33f * _e233)));
            } else {
                let _e239 = k_1;
                let _e244 = k_1;
                let _e249 = k_1;
                local_23 = vec3<f32>((1f - (0.31f * _e239)), (1f + (0.4f * _e244)), (1f + (0.84f * _e249)));
            }
            let _e254 = local_23;
            tone_6 = _e254;
            let _e256 = bg_3;
            let _e257 = tone_6;
            let _e258 = shift;
            bg_3 = (_e256 * (_e257 * clamp(pow(_e258, 1.35f), 0.12f, 3f)));
        }
    }
    let _e266 = bg_3;
    let _e273 = bg_3;
    let _e288 = bg_3;
    bg_3 = mix(_e266, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e273 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e288));
    let _e291 = bg_3;
    let _e292 = pv_fragCoord;
    let _e294 = hash(_e292.xy);
    let _e305 = clamp((_e291 + vec3(((_e294 - 0.5f) / 256f))), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e305.x, _e305.y, _e305.z, 1f);
    return;
}

fn main_1() {
    let _e80 = pv_uniforms;
    uRight = _e80.pv_uRight;
    let _e82 = pv_uniforms;
    uUp = _e82.pv_uUp;
    let _e84 = pv_uniforms;
    uLook = _e84.pv_uLook;
    let _e86 = pv_uniforms;
    uSize = _e86.pv_uSize;
    let _e88 = pv_uniforms;
    starOne = _e88.pv_starOne;
    let _e90 = pv_uniforms;
    starTwo = _e90.pv_starTwo;
    let _e92 = pv_uniforms;
    glareMask = _e92.pv_glareMask;
    let _e94 = pv_uniforms;
    toChart = _e94.pv_toChart;
    let _e96 = pv_uniforms;
    spectrumA = _e96.pv_spectrumA;
    let _e98 = pv_uniforms;
    spectrumB = _e98.pv_spectrumB;
    let _e100 = pv_uniforms;
    profileA = _e100.pv_profileA;
    let _e102 = pv_uniforms;
    profileB = _e102.pv_profileB;
    let _e104 = pv_uniforms;
    dustKind = _e104.pv_dustKind;
    let _e106 = pv_uniforms;
    dustEye = _e106.pv_dustEye;
    let _e108 = pv_uniforms;
    starsTint = _e108.pv_starsTint;
    let _e110 = pv_uniforms;
    localBeta = _e110.pv_localBeta;
    let _e112 = pv_uniforms;
    time = _e112.pv_time;
    let _e114 = pv_uniforms;
    quiet = _e114.pv_quiet;
    let _e116 = pv_uniforms;
    scale_2 = _e116.pv_scale;
    let _e118 = pv_uniforms;
    lum = _e118.pv_lum;
    let _e120 = pv_uniforms;
    spin = _e120.pv_spin;
    let _e122 = pv_uniforms;
    gpuViewportSize = _e122.pv_gpuViewportSize;
    let _e125 = gl_FragCoord_1;
    let _e127 = gpuViewportSize;
    let _e129 = gl_FragCoord_1;
    let _e132 = gl_FragCoord_1;
    let _e133 = _e132.zw;
    pv_fragCoord = vec4<f32>(_e125.x, (_e127.y - _e129.y), _e133.x, _e133.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e120 = pv_fragColor;
    return FragmentOutput(_e120);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`toChart`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`spectrumA`,type:`vec4`,count:1,array:!1,offset:176,stride:16,columns:1,rows:4,kind:`float`},{name:`spectrumB`,type:`vec4`,count:1,array:!1,offset:192,stride:16,columns:1,rows:4,kind:`float`},{name:`profileA`,type:`vec4`,count:1,array:!1,offset:208,stride:16,columns:1,rows:4,kind:`float`},{name:`profileB`,type:`vec4`,count:1,array:!1,offset:224,stride:16,columns:1,rows:4,kind:`float`},{name:`dustKind`,type:`int`,count:1,array:!1,offset:240,stride:4,columns:1,rows:1,kind:`int`},{name:`dustEye`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:312,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:320,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:336,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:352,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};