var e={label:`star-6-chart`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_starOne: vec4<f32>,
    pv_starTwo: vec4<f32>,
    pv_glareMask: vec2<f32>,
    pv_toChart: mat3x3<f32>,
    pv_chartOrigin: vec4<f32>,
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

    let _e57 = position_1;
    let _e59 = uClip;
    let _e62 = uClip;
    p = ((_e57.xy * _e59.zw) + _e62.xy);
    let _e66 = p;
    vScreen = _e66;
    let _e67 = uLook;
    let _e68 = uRight;
    let _e69 = p;
    let _e72 = uSize;
    let _e76 = uUp;
    let _e77 = p;
    let _e80 = uSize;
    vRay = ((_e67 + ((_e68 * _e69.x) * _e72.x)) + ((_e76 * _e77.y) * _e80.y));
    let _e85 = p;
    gl_Position = vec4<f32>(_e85.x, _e85.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e58 = pv_uniforms;
    uRight = _e58.pv_uRight;
    let _e60 = pv_uniforms;
    uUp = _e60.pv_uUp;
    let _e62 = pv_uniforms;
    uLook = _e62.pv_uLook;
    let _e64 = pv_uniforms;
    uSize = _e64.pv_uSize;
    let _e66 = pv_uniforms;
    uClip = _e66.pv_uClip;
    pv_main();
    let _e69 = gl_Position;
    let _e71 = gl_Position;
    gl_Position.z = ((_e69.z + _e71.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e68 = vRay;
    let _e70 = vScreen;
    let _e72 = gl_Position;
    return VertexOutput(_e68, _e70, _e72);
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
    pv_chartOrigin: vec4<f32>,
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
var<private> chartOrigin: vec4<f32>;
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
@group(0) @binding(5)
var pv_chartSky_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_chartSky_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e84 = value_1;
    let _e85 = dpdy(_e84);
    return -(_e85);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e84 = value_3;
    let _e85 = dpdy(_e84);
    return -(_e85);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e84 = value_5;
    let _e85 = dpdy(_e84);
    return -(_e85);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e84 = value_7;
    let _e85 = dpdy(_e84);
    return -(_e85);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e87 = v_1;
    return clamp(_e87, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e87 = v_3;
    let _e88 = v_3;
    return (_e87 * _e88);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e87 = a_1;
    c = cos(_e87);
    let _e90 = a_1;
    s = sin(_e90);
    let _e93 = c;
    let _e94 = s;
    let _e95 = s;
    let _e97 = c;
    return mat2x2<f32>(vec2<f32>(_e93, _e94), vec2<f32>(-(_e95), _e97));
}

fn ortho(a_2: vec3<f32>) -> vec3<f32> {
    var a_3: vec3<f32>;
    var local: vec3<f32>;

    a_3 = a_2;
    let _e87 = a_3;
    let _e88 = a_3;
    if (abs(_e88.y) > 0.96f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e102 = local;
    return normalize(cross(_e87, _e102));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_4: vec3<f32>;

    p_1 = p;
    let _e87 = p_1;
    a_4 = fract((vec3<f32>(_e87.xyx) * 0.1031f));
    let _e94 = a_4;
    let _e95 = a_4;
    let _e96 = a_4;
    a_4 = (_e94 + vec3(dot(_e95, (_e96.yzx + vec3(33.33f)))));
    let _e104 = a_4;
    let _e106 = a_4;
    let _e109 = a_4;
    return fract(((_e104.x + _e106.y) * _e109.z));
}

fn nz(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e87 = p_3;
    let _e95 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e87 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e95.x;
}

fn n3_(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e87 = p_5;
    let _e95 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e87 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e95.xyz;
}

fn fbm(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var f: f32;

    p_7 = p_6;
    let _e97 = p_7;
    let _e98 = nz(_e97);
    f = (0.5f * _e98);
    let _e101 = r;
    let _e102 = p_7;
    p_7 = (_e101 * _e102);
    let _e104 = f;
    let _e106 = p_7;
    let _e107 = nz(_e106);
    f = (_e104 + (0.25f * _e107));
    let _e110 = r;
    let _e111 = p_7;
    p_7 = (_e110 * _e111);
    let _e113 = f;
    let _e115 = p_7;
    let _e116 = nz(_e115);
    f = (_e113 + (0.14f * _e116));
    let _e119 = r;
    let _e120 = p_7;
    p_7 = (_e119 * _e120);
    let _e122 = f;
    let _e124 = p_7;
    let _e125 = nz(_e124);
    f = (_e122 + (0.075f * _e125));
    let _e128 = f;
    let _e130 = r;
    let _e131 = p_7;
    let _e133 = nz((_e130 * _e131));
    return (_e128 + (0.035f * _e133));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_1: vec3<f32>;
    var i: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e87 = p_9;
    f_1 = fract(_e87);
    let _e90 = p_9;
    i = floor(_e90);
    let _e93 = f_1;
    let _e94 = f_1;
    let _e98 = f_1;
    f_1 = ((_e93 * _e94) * (vec3(3f) - (2f * _e98)));
    let _e103 = i;
    let _e105 = f_1;
    let _e111 = i;
    a_5 = ((_e103.xy + _e105.xy) + (vec2<f32>(37f, 17f) * _e111.z));
    let _e116 = a_5;
    let _e117 = nz(_e116);
    let _e118 = a_5;
    let _e123 = nz((_e118 + vec2<f32>(37f, 17f)));
    let _e124 = f_1;
    return mix(_e117, _e123, _e124.z);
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
    let _e97 = uv_1;
    let _e98 = cells_1;
    let _e101 = cells_1;
    p_10 = (_e97 * vec2<f32>((_e98 * 2f), _e101));
    let _e105 = p_10;
    let _e107 = n3_(floor(_e105));
    data = _e107;
    let _e109 = footprint_1;
    let _e110 = p_10;
    let _e115 = data;
    d = (_e109 * ((fract(_e110) - vec2(0.16f)) - (_e115.xy * 0.68f)));
    let _e122 = fp_1;
    let _e123 = cells_1;
    pixel = (_e122 * _e123);
    let _e126 = pixel;
    if false {
        local_1 = 0.002f;
    } else {
        local_1 = 0.000001f;
    }
    let _e135 = local_1;
    radius = clamp((_e126 * 0.86f), _e135, 0.091f);
    let _e139 = d;
    let _e140 = d;
    let _e142 = radius;
    let _e143 = radius;
    q = (dot(_e139, _e140) / (_e142 * _e143));
    let _e147 = cutoff_1;
    let _e149 = data;
    let _e155 = pixel;
    brightness = (smoothstep(_e147, 1f, _e149.z) * (1f - smoothstep(0.085f, 0.29f, _e155)));
    let _e168 = data;
    let _e172 = energy_1;
    let _e174 = brightness;
    let _e176 = q;
    let _e180 = q;
    return (((mix(vec3<f32>(0.54f, 0.72f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(_e168.x)) * _e172) * _e174) * (exp(-(_e176)) + (0.067f * exp((-(_e180) * 0.16f)))));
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
    var tilt: vec2<f32>;
    var projected: mat2x2<f32>;
    var pins: vec3<f32>;

    q_2 = q_1;
    horizontal_1 = horizontal;
    vertical_1 = vertical;
    pixel_2 = pixel_1;
    pole_1 = pole;
    rich_1 = rich;
    let _e99 = q_2;
    let _e101 = pole_1;
    scale = (0.49f / (1f + (_e99.y * _e101)));
    let _e106 = q_2;
    let _e112 = scale;
    let _e114 = pole_1;
    uv_2 = (((_e106.xz * vec2<f32>(0.5f, 1f)) * _e112) + vec2((_e114 * 0.83f)));
    let _e120 = scale;
    let _e121 = pixel_2;
    size = (_e120 * _e121);
    let _e130 = q_2;
    let _e132 = pole_1;
    let _e134 = q_2;
    let _e136 = pole_1;
    tilt = (_e130.xz * (_e132 / (1f + (_e134.y * _e136))));
    let _e142 = horizontal_1;
    let _e144 = tilt;
    let _e145 = horizontal_1;
    let _e148 = (_e142.xz - (_e144 * _e145.y));
    let _e149 = vertical_1;
    let _e151 = tilt;
    let _e152 = vertical_1;
    let _e155 = (_e149.xz - (_e151 * _e152.y));
    let _e162 = mat2x2<f32>(vec2<f32>(_e148.x, _e148.y), vec2<f32>(_e155.x, _e155.y));
    let _e164 = pixel_2;
    let _e166 = vec2(max(0.0000000001f, _e164));
    projected = mat2x2<f32>((_e162[0] / _e166), (_e162[1] / _e166));
    let _e173 = projected;
    if (abs(determinant(_e173)) > 0.08f) {
        let _e178 = projected;
        shape = _naga_inverse_2x2_f32(_e178);
    }
    let _e180 = uv_2;
    let _e181 = size;
    let _e185 = rich_1;
    let _e189 = shape;
    let _e190 = pinLight(_e180, _e181, 63f, (0.78f - (0.13f * _e185)), 1.36f, _e189);
    let _e191 = uv_2;
    let _e192 = size;
    let _e196 = rich_1;
    let _e200 = shape;
    let _e201 = pinLight(_e191, _e192, 197f, (0.74f - (0.25f * _e196)), 0.81f, _e200);
    let _e203 = uv_2;
    let _e204 = size;
    let _e208 = rich_1;
    let _e212 = shape;
    let _e213 = pinLight(_e203, _e204, 512f, (0.76f - (0.35f * _e208)), 0.46f, _e212);
    pins = ((_e190 + _e201) + _e213);
    let _e216 = size;
    if ((_e216 * 1493f) < 0.29f) {
        let _e221 = pins;
        let _e222 = uv_2;
        let _e223 = size;
        let _e227 = rich_1;
        let _e231 = shape;
        let _e232 = pinLight(_e222, _e223, 1493f, (0.74f - (0.23f * _e227)), 0.65f, _e231);
        pins = (_e221 + _e232);
    }
    let _e234 = size;
    if ((_e234 * 4471f) < 0.29f) {
        let _e239 = pins;
        let _e240 = uv_2;
        let _e241 = size;
        let _e245 = rich_1;
        let _e249 = shape;
        let _e250 = pinLight(_e240, _e241, 4471f, (0.76f - (0.19f * _e245)), 0.62f, _e249);
        pins = (_e239 + _e250);
    }
    let _e252 = size;
    if ((_e252 * 13417f) < 0.29f) {
        let _e257 = pins;
        let _e258 = uv_2;
        let _e259 = size;
        let _e263 = rich_1;
        let _e267 = shape;
        let _e268 = pinLight(_e258, _e259, 13417f, (0.77f - (0.17f * _e263)), 0.57f, _e267);
        pins = (_e257 + _e268);
    }
    let _e270 = size;
    if ((_e270 * 40253f) < 0.29f) {
        let _e275 = pins;
        let _e276 = uv_2;
        let _e277 = size;
        let _e281 = rich_1;
        let _e285 = shape;
        let _e286 = pinLight(_e276, _e277, 40253f, (0.77f - (0.17f * _e281)), 0.5f, _e285);
        pins = (_e275 + _e286);
    }
    let _e288 = size;
    if ((_e288 * 120757f) < 0.29f) {
        let _e293 = pins;
        let _e294 = uv_2;
        let _e295 = size;
        let _e299 = rich_1;
        let _e303 = shape;
        let _e304 = pinLight(_e294, _e295, 120757f, (0.79f - (0.17f * _e299)), 0.49f, _e303);
        pins = (_e293 + _e304);
    }
    let _e306 = pins;
    return _e306;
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
    var converge: f32;
    var light: vec4<f32>;
    var radiance: vec3<f32>;
    var rich_2: f32;
    var width: f32;
    var fine: vec3<f32>;
    var medium: f32;
    var small: f32;
    var tiny: f32;
    var grain: f32;
    var bg: vec3<f32>;
    var horizontal_2: vec3<f32>;
    var vertical_2: vec3<f32>;
    var pixel_3: f32;
    var polar: f32;

    d_2 = d_1;
    let _e87 = d_2;
    q_3 = _e87;
    let _e89 = q_3;
    let _e91 = dustKind;
    if (_e91 == 0i) {
        let _e95 = profileA;
        let _e97 = starTwo;
        if (_e97.w > 0f) {
            let _e101 = profileB;
            local_2 = _e101.w;
        } else {
            local_2 = 0f;
        }
        let _e105 = local_2;
        local_3 = (0.23f * (_e95.w + _e105));
    } else {
        local_3 = 0.84f;
    }
    let _e110 = local_3;
    let _e111 = rot(_e110);
    let _e112 = q_3;
    let _e114 = (_e111 * _e112.yz);
    q_3.y = _e114.x;
    q_3.z = _e114.y;
    let _e119 = q_3;
    let _e127 = rot(3.988f);
    let _e128 = q_3;
    let _e130 = (_e127 * _e128.xz);
    q_3.x = _e130.x;
    q_3.z = _e130.y;
    let _e135 = q_3;
    let _e138 = rot(0.92f);
    let _e139 = q_3;
    let _e141 = (_e138 * _e139.xy);
    q_3.x = _e141.x;
    q_3.y = _e141.y;
    let _e146 = toChart;
    let _e147 = d_2;
    gal = (_e146 * _e147);
    let _e150 = gal;
    latitude = (asin(clamp(_e150.y, -1f, 1f)) / PI);
    let _e159 = latitude;
    let _e163 = latitude;
    latitude = ((sign(_e159) * (sqrt((0.0625f + (6f * abs(_e163)))) - 0.25f)) / 3f);
    let _e174 = gal;
    let _e176 = gal;
    let _e183 = latitude;
    uv_3 = vec2<f32>((0.5f - (atan2(_e174.z, -(_e176.x)) * invTau)), (0.5f + _e183));
    let _e187 = uv_3;
    let _e188 = dpdx(_e187);
    dx = _e188;
    let _e190 = uv_3;
    let _e191 = pv_dFdy_1(_e190);
    dy = _e191;
    let _e194 = dx;
    let _e196 = dx;
    dx.x = (_e194.x - round(_e196.x));
    let _e201 = dy;
    let _e203 = dy;
    dy.x = (_e201.x - round(_e203.x));
    let _e207 = gal;
    converge = length(_e207.xz);
    let _e212 = dx;
    let _e214 = converge;
    dx.x = (_e212.x * _e214);
    let _e217 = dy;
    let _e219 = converge;
    dy.x = (_e217.x * _e219);
    let _e221 = uv_3;
    let _e222 = dx;
    let _e223 = dy;
    let _e224 = textureSampleGrad(pv_chartSky_texture, pv_chartSky_sampler, _e221, _e222, _e223);
    light = _e224;
    let _e226 = light;
    let _e228 = light;
    radiance = (_e226.xyz * _e228.xyz);
    let _e232 = light;
    rich_2 = _e232.w;
    let _e235 = gal;
    let _e236 = dpdx(_e235);
    let _e238 = gal;
    let _e239 = pv_dFdy_2(_e238);
    width = max(length(_e236), length(_e239));
    let _e243 = rich_2;
    if (_e243 > 0.019f) {
        {
            let _e246 = gal;
            let _e252 = chartOrigin;
            fine = ((_e246 * vec3<f32>(56f, 84f, 56f)) + (_e252.xyz * 11.37f));
            let _e258 = fine;
            let _e259 = noise3_(_e258);
            medium = (_e259 - 0.5f);
            let _e263 = fine;
            let _e266 = medium;
            let _e271 = noise3_(((_e263 * 2.68f) + vec3((_e266 * 3.1f))));
            small = (_e271 - 0.5f);
            let _e275 = fine;
            let _e278 = small;
            let _e283 = noise3_(((_e275 * 6.49f) + vec3((_e278 * 3.8f))));
            tiny = (_e283 - 0.5f);
            let _e287 = medium;
            let _e290 = small;
            let _e296 = width;
            let _e301 = tiny;
            let _e307 = width;
            grain = (((_e287 * 0.9f) + ((_e290 * 0.62f) * (1f - smoothstep(0.0025f, 0.008f, _e296)))) + ((_e301 * 0.44f) * (1f - smoothstep(0.001f, 0.0035f, _e307))));
            let _e313 = grain;
            let _e316 = rich_2;
            grain = (_e313 * smoothstep(0.019f, 0.186f, _e316));
            let _e319 = radiance;
            let _e321 = grain;
            radiance = (_e319 * (vec3(1f) + (_e321 * vec3<f32>(0.69f, 0.85f, 0.96f))));
            let _e330 = rich_2;
            let _e332 = grain;
            rich_2 = clamp((_e330 * (1f + (_e332 * 0.97f))), 0f, 1.2f);
        }
    }
    let _e340 = rich_2;
    let _e343 = chartOrigin;
    let _e350 = rich_2;
    rich_2 = (_e340 - ((0.48f * (1f - _e343.w)) * (1f - smoothstep(0f, 0.32f, _e350))));
    let _e359 = radiance;
    bg = (vec3<f32>(0.004f, 0.008f, 0.019f) + _e359);
    let _e362 = q_3;
    let _e363 = dpdx(_e362);
    horizontal_2 = _e363;
    let _e365 = q_3;
    let _e366 = pv_dFdy_2(_e365);
    vertical_2 = _e366;
    let _e368 = horizontal_2;
    let _e370 = vertical_2;
    pixel_3 = max(length(_e368), length(_e370));
    let _e377 = q_3;
    polar = smoothstep(-0.17f, 0.17f, _e377.y);
    let _e381 = polar;
    if (_e381 > 0.001f) {
        let _e384 = bg;
        let _e385 = polar;
        let _e386 = q_3;
        let _e387 = horizontal_2;
        let _e388 = vertical_2;
        let _e389 = pixel_3;
        let _e391 = rich_2;
        let _e392 = fieldPins(_e386, _e387, _e388, _e389, 1f, _e391);
        bg = (_e384 + (_e385 * _e392));
    }
    let _e395 = polar;
    if (_e395 < 0.999f) {
        let _e398 = bg;
        let _e400 = polar;
        let _e402 = q_3;
        let _e403 = horizontal_2;
        let _e404 = vertical_2;
        let _e405 = pixel_3;
        let _e408 = rich_2;
        let _e409 = fieldPins(_e402, _e403, _e404, _e405, -1f, _e408);
        bg = (_e398 + ((1f - _e400) * _e409));
    }
    let _e412 = bg;
    return _e412;
}

fn star(rd: vec3<f32>, lamp: vec4<f32>, tone: vec3<f32>, energy_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var lamp_1: vec4<f32>;
    var tone_1: vec3<f32>;
    var energy_3: f32;
    var radius_1: f32;
    var light_1: vec3<f32>;
    var facing: f32;
    var impact: vec3<f32>;
    var off: f32;
    var dist: f32;
    var core: f32;
    var local_4: f32;
    var r_1: f32;
    var width_1: f32;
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
    let _e93 = lamp_1;
    radius_1 = _e93.w;
    let _e96 = radius_1;
    if (_e96 <= 0f) {
        return vec3(0f);
    }
    let _e101 = lamp_1;
    light_1 = _e101.xyz;
    let _e104 = rd_1;
    let _e105 = light_1;
    facing = dot(_e104, _e105);
    let _e108 = rd_1;
    let _e109 = facing;
    let _e110 = light_1;
    impact = (_e108 - (_e109 * _e110));
    let _e114 = impact;
    off = length(_e114);
    let _e117 = rd_1;
    let _e118 = light_1;
    dist = length((_e117 - _e118));
    let _e122 = radius_1;
    core = max(_e122, 0.0012f);
    let _e126 = core;
    if (_e126 > 0.22f) {
        let _e129 = facing;
        let _e136 = core;
        local_4 = (acos(clamp(_e129, -1f, 1f)) / asin(min(0.999999f, _e136)));
    } else {
        let _e140 = off;
        let _e141 = core;
        local_4 = (_e140 / _e141);
    }
    let _e144 = local_4;
    r_1 = _e144;
    let _e148 = r_1;
    let _e149 = fwidth(_e148);
    width_1 = max(0.00001f, (0.5f * _e149));
    let _e153 = impact;
    let _e154 = uRight;
    let _e156 = impact;
    let _e157 = uUp;
    let _e160 = core;
    p_11 = (vec2<f32>(dot(_e153, _e154), dot(_e156, _e157)) / vec2(_e160));
    let _e164 = p_11;
    let _e166 = p_11;
    g = atan2(_e164.y, _e166.x);
    let _e170 = tone_1;
    let _e171 = energy_3;
    let _e174 = dist;
    let _e181 = dist;
    let _e189 = dist;
    result = ((_e170 * _e171) * (((0.19f * exp((-(_e174) * 6f))) + (0.45f * exp((-(_e181) * 17f)))) + (1.66f * exp((-(_e189) * 66f)))));
    let _e198 = result;
    let _e199 = tone_1;
    let _e200 = energy_3;
    let _e205 = dist;
    result = (_e198 + (((_e199 * _e200) * 0.106f) / vec3((0.115f + (_e205 * 7.9f)))));
    let _e212 = facing;
    if (_e212 <= 0f) {
        let _e215 = result;
        return _e215;
    }
    let _e216 = r_1;
    let _e219 = facing;
    if ((_e216 < 1.6f) && (_e219 > 0f)) {
        {
            let _e225 = off;
            let _e226 = core;
            let _e228 = sq((_e225 / _e226));
            mu = sqrt(max(0f, (1f - _e228)));
            let _e233 = impact;
            let _e234 = core;
            let _e237 = mu;
            let _e238 = light_1;
            n = ((_e233 / vec3(_e234)) - (_e237 * _e238));
            let _e242 = n;
            q_4 = (_e242 * 16f);
            let _e246 = time;
            t = (_e246 * 0.039f);
            let _e250 = q_4;
            let _e252 = q_4;
            let _e255 = t;
            let _e258 = noise3_(((_e252 * 0.36f) + vec3(_e255)));
            let _e262 = noise3_((_e250 + vec3((1.1f * _e258))));
            cells_2 = _e262;
            let _e264 = q_4;
            let _e267 = cells_2;
            let _e270 = t;
            let _e275 = noise3_((((_e264 * 0.63f) + vec3(_e267)) + vec3((_e270 * 0.17f))));
            swells = _e275;
            let _e277 = q_4;
            let _e280 = cells_2;
            let _e285 = t;
            let _e290 = noise3_((((_e277 * 3.4f) + vec3((_e280 * 2.7f))) + vec3((_e285 * 0.38f))));
            patches = _e290;
            let _e292 = q_4;
            let _e295 = patches;
            let _e300 = t;
            let _e303 = noise3_((((_e292 * 14f) + vec3((_e295 * 2.6f))) + vec3(_e300)));
            bubbles = _e303;
            let _e307 = swells;
            let _e310 = cells_2;
            spots = smoothstep(0.72f, 0.89f, ((_e307 * 0.69f) + (_e310 * 0.31f)));
            let _e318 = mu;
            let _e323 = swells;
            let _e327 = patches;
            let _e331 = bubbles;
            let _e335 = spots;
            limb = ((0.55f + (0.45f * _e318)) * ((((0.55f + (0.26f * _e323)) + (0.34f * _e327)) + (0.24f * _e331)) - (0.5f * _e335)));
            let _e342 = width_1;
            let _e345 = width_1;
            let _e347 = r_1;
            cap = (1f - smoothstep((1f - _e342), (1f + _e345), _e347));
            let _e354 = radius_1;
            far = (1f - smoothstep(0.025f, 0.16f, _e354));
            let _e358 = tone_1;
            let _e367 = mu;
            let _e372 = limb;
            color = (mix((_e358 * 0.8f), vec3<f32>(1f, 0.97f, 0.91f), vec3((0.22f + (0.24f * _e367)))) * _e372);
            let _e375 = color;
            let _e376 = tone_1;
            let _e378 = swells;
            let _e380 = swells;
            let _e383 = patches;
            color = (_e375 + (_e376 * (((0.55f * _e378) * _e380) + (0.09f * _e383))));
            let _e388 = result;
            let _e389 = color;
            let _e390 = tone_1;
            let _e391 = far;
            let _e396 = cap;
            result = mix(_e388, (_e389 + ((_e390 * _e391) * 1.5f)), vec3(_e396));
            let _e399 = g;
            let _e402 = r_1;
            let _e405 = t;
            let _e410 = fbm(vec2<f32>((_e399 * 40f), ((_e402 * 9f) - (_e405 * 1.3f))));
            flare = _e410;
            let _e412 = r_1;
            let _e420 = flare;
            let _e427 = flare;
            let _e429 = flare;
            streamer = (exp((-(abs((_e412 - 1f))) * mix(20f, 100f, (1f - _e420)))) * (0.2f + ((1.28f * _e427) * _e429)));
            let _e434 = result;
            let _e435 = tone_1;
            let _e436 = streamer;
            let _e438 = energy_3;
            result = (_e434 + ((_e435 * _e436) * _e438));
        }
    }
    let _e441 = r_1;
    if (_e441 > 1f) {
        {
            let _e444 = g;
            let _e447 = time;
            let _e450 = r_1;
            let _e456 = nz(vec2<f32>((_e444 * 41f), ((_e447 * 0.01f) + (sqrt(_e450) * 0.33f))));
            ray = _e456;
            let _e458 = result;
            let _e459 = tone_1;
            let _e462 = ray;
            let _e464 = ray;
            let _e470 = r_1;
            result = (_e458 + ((_e459 * (0.136f + ((0.38f * _e462) * _e464))) * exp((-4.8f * (_e470 - 1f)))));
        }
    }
    let _e477 = impact;
    let _e478 = uRight;
    let _e480 = impact;
    let _e481 = uUp;
    b = vec2<f32>(dot(_e477, _e478), dot(_e480, _e481));
    let _e488 = radius_1;
    far_1 = (1f - smoothstep(0.028f, 0.12f, _e488));
    let _e492 = b;
    let _e498 = b;
    let _e506 = b;
    let _e512 = b;
    bloom = (exp(((-(abs(_e492.y)) * 435f) - (abs(_e498.x) * 7f))) + (0.32f * exp(((-(abs(_e506.y)) * 95f) - (abs(_e512.x) * 6f)))));
    let _e522 = result;
    let _e523 = tone_1;
    let _e524 = energy_3;
    let _e526 = far_1;
    let _e529 = bloom;
    let _e532 = b;
    let _e538 = b;
    result = (_e522 + (((_e523 * _e524) * _e526) * ((0.47f * _e529) + (0.18f * exp(((-(abs(_e532.x)) * 490f) - (abs(_e538.y) * 30f)))))));
    let _e549 = result;
    return _e549;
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
    var width_2: f32;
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
    let _e99 = profile_1;
    activity = _e99.z;
    let _e102 = activity;
    let _e105 = pixel_5;
    if ((_e102 < 0.19f) || (_e105 > 0.104f)) {
        return vec3(0f);
    }
    let _e114 = time;
    let _e116 = quiet;
    slow = (_e114 * (1f - _e116));
    loop {
        let _e122 = i_1;
        if !((_e122 < 6i)) {
            break;
        }
        {
            let _e129 = profile_1;
            let _e131 = i_1;
            phase = (_e129.w + (f32(_e131) * 2.399963f));
            let _e137 = i_1;
            let _e140 = activity;
            major = ((_e137 == 0i) && (_e140 > 0.75f));
            let _e145 = phase;
            let _e146 = profile_1;
            longitude = (_e145 - _e146.y);
            let _e151 = phase;
            latitude_1 = (0.47f * sin((_e151 * 3.13f)));
            let _e157 = major;
            if _e157 {
                {
                    let _e161 = phase;
                    let _e165 = profile_1;
                    longitude = ((-1.122f + (0.085f * sin(_e161))) - _e165.y);
                    let _e170 = phase;
                    latitude_1 = (0.551f + (0.16f * cos(_e170)));
                }
            }
            let _e174 = longitude;
            let _e176 = latitude_1;
            let _e179 = latitude_1;
            let _e181 = longitude;
            let _e183 = latitude_1;
            radial = vec3<f32>((cos(_e174) * cos(_e176)), sin(_e179), (sin(_e181) * cos(_e183)));
            let _e188 = longitude;
            let _e192 = longitude;
            meridian = vec3<f32>(-(sin(_e188)), 0f, cos(_e192));
            let _e196 = meridian;
            let _e197 = radial;
            north = cross(_e196, _e197);
            let _e200 = north;
            let _e201 = meridian;
            let _e204 = phase;
            axis = normalize((_e200 + ((_e201 * 0.59f) * sin((_e204 * 3.76f)))));
            let _e212 = axis;
            let _e213 = radial;
            side = cross(_e212, _e213);
            let _e216 = rd_3;
            let _e217 = side;
            proj = dot(_e216, _e217);
            let _e220 = proj;
            if (abs(_e220) < 0.069f) {
                continue;
            }
            let _e224 = closest_1;
            let _e225 = side;
            let _e228 = proj;
            t_1 = (-(dot(_e224, _e225)) / _e228);
            let _e231 = disk_1;
            let _e234 = t_1;
            let _e235 = mu_2;
            let _e239 = t_1;
            if (((_e231 > 0.5f) && (_e234 > -(_e235))) || (abs(_e239) > 1.5f)) {
                continue;
            }
            let _e244 = closest_1;
            let _e245 = rd_3;
            let _e246 = t_1;
            p_12 = (_e244 + (_e245 * _e246));
            let _e250 = p_12;
            let _e251 = radial;
            y = (dot(_e250, _e251) - 0.977f);
            let _e256 = y;
            let _e259 = y;
            if ((_e256 < 0f) || (_e259 > 0.381f)) {
                continue;
            }
            let _e265 = slow;
            let _e268 = major;
            if _e268 {
                local_5 = 1.27f;
            } else {
                let _e270 = phase;
                local_5 = (_e270 * 1.41f);
            }
            let _e274 = local_5;
            burst = pow((0.5f + (0.5f * sin(((_e265 * 0.186f) + _e274)))), 5f);
            let _e284 = activity;
            let _e289 = phase;
            width_2 = ((0.049f + (0.081f * _e284)) * (0.84f + (0.19f * sin((_e289 * 6f)))));
            let _e297 = width_2;
            let _e300 = burst;
            let _e304 = activity;
            height = (_e297 * ((0.63f + (0.78f * _e300)) + (0.64f * _e304)));
            let _e309 = p_12;
            let _e310 = axis;
            let _e312 = width_2;
            let _e314 = y;
            let _e315 = height;
            q_5 = vec2<f32>((dot(_e309, _e310) / _e312), (_e314 / _e315));
            let _e319 = q_5;
            span = length(_e319);
            let _e322 = span;
            if (_e322 > 1.82f) {
                continue;
            }
            let _e325 = p_12;
            let _e328 = slow;
            let _e333 = noise3_(((_e325 * 37f) + vec3((_e328 * 0.157f))));
            fold = _e333;
            let _e335 = p_12;
            let _e338 = slow;
            let _e343 = noise3_(((_e335 * 16f) + vec3((_e338 * 0.093f))));
            drift = (_e343 - 0.5f);
            let _e347 = span;
            let _e349 = fold;
            let _e355 = drift;
            let _e360 = q_5;
            let _e363 = slow;
            edge = (((_e347 + (0.094f * (_e349 - 0.5f))) + (0.16f * _e355)) + (0.014f * sin(((21f * _e360.x) + (_e363 * 0.53f)))));
            let _e372 = pixel_5;
            let _e373 = width_2;
            line = max(0.034f, ((_e372 / _e373) * 0.96f));
            let _e379 = edge;
            let _e382 = line;
            let _e384 = sq(((_e379 - 0.94f) / _e382));
            let _e388 = edge;
            let _e392 = drift;
            let _e395 = line;
            let _e397 = sq((((_e388 - 0.81f) - (0.22f * _e392)) / _e395));
            let _e403 = edge;
            let _e407 = drift;
            let _e411 = q_5;
            let _e415 = line;
            let _e417 = sq(((((_e403 - 1.086f) + (0.19f * _e407)) + (0.06f * _e411.x)) / _e415));
            loop_ = ((exp(-(_e384)) + (0.35f * exp(-(_e397)))) + (0.53f * exp(-(_e417))));
            let _e424 = edge;
            let _e429 = sq(((_e424 - 0.95f) * 2.68f));
            let _e434 = loop_;
            let _e438 = line;
            hot = ((0.216f * exp(-(_e429))) + ((1.06f * _e434) * min(1f, (0.049f / _e438))));
            let _e444 = tone_3;
            let _e450 = burst;
            color_1 = mix(_e444, vec3<f32>(1f, 0.792f, 0.527f), vec3((0.45f * _e450)));
            let _e455 = arcs;
            let _e456 = color_1;
            let _e457 = hot;
            let _e459 = activity;
            let _e462 = burst;
            let _e467 = fold;
            let _e473 = proj;
            arcs = (_e455 + (((((_e456 * _e457) * _e459) * (0.54f + _e462)) * (0.35f + (1.12f * _e467))) * smoothstep(0.069f, 0.31f, abs(_e473))));
        }
        continuing {
            let _e126 = i_1;
            i_1 = (_e126 + 1i);
        }
    }
    let _e478 = arcs;
    return _e478;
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
    var fine_1: f32;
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
    let _e95 = spectrum_1;
    tint = _e95.xyz;
    let _e98 = profile_3;
    activity_1 = _e98.z;
    let _e103 = profile_3;
    blue = smoothstep(6100f, 11000f, _e103.x);
    let _e110 = profile_3;
    cold = (1f - smoothstep(2580f, 5630f, _e110.x));
    let _e115 = spectrum_1;
    giant = (_e115.w == 1f);
    let _e120 = spectrum_1;
    dwarf = (_e120.w == 2f);
    let _e125 = profile_3;
    seed = _e125.w;
    let _e128 = time;
    let _e130 = quiet;
    let _e133 = giant;
    if _e133 {
        local_6 = 0.024f;
    } else {
        local_6 = 0.071f;
    }
    let _e137 = local_6;
    t_2 = ((_e128 * (1f - _e130)) * _e137);
    let _e140 = n_2;
    let _e142 = profile_3;
    let _e144 = rot(_e142.y);
    let _e145 = n_2;
    let _e147 = (_e144 * _e145.xz);
    n_2.x = _e147.x;
    n_2.z = _e147.y;
    let _e152 = giant;
    if _e152 {
        local_8 = 2.54f;
    } else {
        let _e154 = dwarf;
        if _e154 {
            local_7 = 34f;
        } else {
            let _e158 = cold;
            local_7 = mix(15f, 10f, _e158);
        }
        let _e161 = local_7;
        local_8 = _e161;
    }
    let _e163 = local_8;
    scale_1 = _e163;
    let _e165 = n_2;
    let _e166 = scale_1;
    let _e168 = seed;
    let _e169 = seed;
    let _e172 = seed;
    q_6 = ((_e165 * _e166) + vec3<f32>(_e168, (_e169 * 0.39f), (_e172 * 1.72f)));
    let _e178 = q_6;
    let _e180 = t_2;
    let _e183 = t_2;
    let _e186 = t_2;
    let _e190 = noise3_((_e178 + vec3<f32>((0.17f * _e180), (0.28f * _e183), (0.42f * _e186))));
    cells_3 = (_e190 - 0.5f);
    let _e194 = q_6;
    let _e197 = cells_3;
    let _e203 = t_2;
    let _e209 = noise3_((((_e194 * 2.35f) + vec3((_e197 * 1.43f))) + vec3<f32>(0.87f, (_e203 * 0.57f), 0.32f)));
    patches_1 = (_e209 - 0.5f);
    let _e213 = q_6;
    let _e217 = patches_1;
    let _e221 = cells_3;
    let _e224 = t_2;
    let _e229 = noise3_(((((_e213 * 6.24f) + vec3((1.79f * _e217))) + vec3(_e221)) + vec3((_e224 * 0.78f))));
    detail = (_e229 - 0.5f);
    let _e236 = pixel_7;
    let _e237 = scale_1;
    contrast = (1f - smoothstep(0.18f, 1.42f, (_e236 * _e237)));
    let _e245 = pixel_7;
    let _e246 = scale_1;
    resolution = (1f - smoothstep(0.19f, 1.46f, ((_e245 * _e246) * 6.24f)));
    let _e255 = pixel_7;
    let _e256 = scale_1;
    if ((_e255 * _e256) < 0.107f) {
        {
            let _e260 = q_6;
            let _e263 = detail;
            let _e268 = t_2;
            let _e271 = noise3_((((_e260 * 19.7f) + vec3((_e263 * 2.7f))) + vec3(_e268)));
            fine_1 = (_e271 - 0.5f);
            let _e278 = fine_1;
            let _e280 = detail;
            network = (1f - smoothstep(0.006f, 0.079f, abs((_e278 + (0.33f * _e280)))));
            let _e288 = fine_1;
            let _e290 = giant;
            if _e290 {
                local_9 = 0.032f;
            } else {
                local_9 = 0.114f;
            }
            let _e294 = local_9;
            let _e295 = network;
            let _e303 = pixel_7;
            let _e304 = scale_1;
            grains = ((((0.27f * _e288) - (_e294 * _e295)) + 0.017f) * (1f - smoothstep(0.019f, 0.107f, (_e303 * _e304))));
            let _e309 = giant;
            if _e309 {
                let _e310 = grains;
                let _e311 = q_6;
                let _e315 = fine_1;
                let _e319 = t_2;
                let _e324 = noise3_((((_e311 * 64f) + vec3((3f * _e315))) + vec3((_e319 * 3f))));
                let _e332 = pixel_7;
                let _e333 = scale_1;
                grains = (_e310 + (((_e324 - 0.5f) * 0.164f) * (1f - smoothstep(0.005f, 0.031f, (_e332 * _e333)))));
            }
        }
    }
    let _e339 = detail;
    let _e340 = resolution;
    mesh = (_e339 * _e340);
    let _e346 = n_2;
    band = (1f - smoothstep(0.25f, 0.68f, abs(_e346.y)));
    let _e354 = cells_3;
    let _e357 = patches_1;
    let _e362 = mesh;
    let _e366 = band;
    let _e368 = contrast;
    spots_1 = ((smoothstep(0.196f, 0.354f, (((_e354 * 0.67f) + (_e357 * 0.46f)) + (0.17f * _e362))) * _e366) * _e368);
    let _e371 = contrast;
    let _e373 = cells_3;
    let _e376 = patches_1;
    let _e381 = mesh;
    let _e384 = grains;
    gentle = (((_e371 * ((0.238f * _e373) + (0.299f * _e376))) + (0.33f * _e381)) + _e384);
    let _e387 = gentle;
    let _e390 = blue;
    turbulence = (_e387 * (1f - (0.24f * _e390)));
    let _e395 = giant;
    if _e395 {
        {
            let _e396 = q_6;
            let _e399 = cells_3;
            let _e400 = patches_1;
            let _e401 = detail;
            let _e407 = t_2;
            let _e411 = noise3_((((_e396 * 1.14f) + (vec3<f32>(_e399, _e400, _e401) * 1.44f)) + vec3((0.07f * _e407))));
            rolls = (_e411 - 0.5f);
            let _e417 = rolls;
            let _e419 = cells_3;
            let _e423 = patches_1;
            let _e429 = contrast;
            lanes = (exp((-19f * abs(((_e417 + (0.42f * _e419)) + (0.14f * _e423))))) * _e429);
            let _e433 = cells_3;
            let _e436 = patches_1;
            let _e440 = mesh;
            let _e443 = grains;
            let _e446 = rolls;
            let _e450 = lanes;
            turbulence = ((((((1.09f * _e433) + (0.57f * _e436)) + (0.52f * _e440)) + _e443) + (0.53f * _e446)) - (0.187f * _e450));
        }
    }
    let _e454 = turbulence;
    let _e455 = dwarf;
    if _e455 {
        local_10 = 0.193f;
    } else {
        local_10 = 1f;
    }
    let _e459 = local_10;
    let _e462 = spots_1;
    let _e463 = dwarf;
    if _e463 {
        local_11 = 0f;
    } else {
        let _e467 = activity_1;
        let _e472 = blue;
        local_11 = ((0.28f + (0.57f * _e467)) * (1f - (0.72f * _e472)));
    }
    let _e477 = local_11;
    intensity = ((1f + (_e454 * _e459)) - (_e462 * _e477));
    let _e483 = mu_4;
    let _e485 = giant;
    if _e485 {
        local_13 = 0.63f;
    } else {
        let _e487 = dwarf;
        if _e487 {
            local_12 = 0.19f;
        } else {
            let _e491 = blue;
            local_12 = mix(0.49f, 0.29f, _e491);
        }
        let _e494 = local_12;
        local_13 = _e494;
    }
    let _e496 = local_13;
    limb_1 = (1f - ((1f - _e483) * _e496));
    let _e500 = tint;
    let _e507 = cold;
    tone_4 = (_e500 * mix(vec3(1f), vec3<f32>(1f, 0.857f, 0.707f), vec3(_e507)));
    let _e512 = giant;
    if _e512 {
        let _e513 = tone_4;
        tone_4 = (_e513 * vec3<f32>(1f, 0.671f, 0.534f));
    } else {
        let _e519 = dwarf;
        if !(_e519) {
            let _e521 = tone_4;
            let _e522 = tone_4;
            let _e528 = blue;
            tone_4 = mix(_e521, (_e522 * vec3<f32>(0.895f, 0.956f, 1f)), vec3(_e528));
        }
    }
    let _e531 = dwarf;
    if _e531 {
        let _e532 = tone_4;
        tone_4 = mix(_e532, vec3(1f), vec3(0.29f));
    }
    let _e538 = tone_4;
    let _e541 = mu_4;
    let _e545 = blue;
    let _e549 = limb_1;
    let _e552 = intensity;
    surface = (((_e538 * ((0.971f + (0.13f * _e541)) + (0.17f * _e545))) * _e549) * max(0.15f, _e552));
    let _e558 = turbulence;
    convection = smoothstep(0.12f, 0.49f, _e558);
    let _e561 = surface;
    let _e562 = tone_4;
    let _e568 = convection;
    let _e570 = giant;
    if _e570 {
        local_14 = 0.346f;
    } else {
        local_14 = 0.134f;
    }
    let _e574 = local_14;
    let _e577 = spots_1;
    let _e580 = limb_1;
    surface = (_e561 + ((((mix(_e562, vec3(1f), vec3(0.55f)) * _e568) * _e574) * (1f - _e577)) * _e580));
    let _e585 = patches_1;
    let _e586 = cells_3;
    let _e590 = mesh;
    let _e595 = band;
    let _e597 = contrast;
    plage = ((smoothstep(0.21f, 0.424f, ((_e585 + (_e586 * 0.38f)) + (_e590 * 0.28f))) * _e595) * _e597);
    let _e602 = t_2;
    let _e605 = seed;
    pulse = pow((0.5f + (0.5f * sin(((_e602 * 2.34f) + _e605)))), 6f);
    let _e613 = surface;
    let _e618 = plage;
    let _e622 = pulse;
    let _e626 = activity_1;
    surface = (_e613 + (((vec3<f32>(1f, 0.74f, 0.47f) * _e618) * (0.149f + (0.368f * _e622))) * _e626));
    let _e629 = giant;
    if _e629 {
        let _e630 = surface;
        let _e642 = turbulence;
        surface = (_e630 * mix(vec3<f32>(0.71f, 0.34f, 0.21f), vec3<f32>(1f, 1f, 1f), vec3(smoothstep(-0.73f, 0.11f, _e642))));
    }
    let _e647 = surface;
    return _e647;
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
    let _e89 = starData_1;
    let _e91 = uLook;
    z = dot(_e89.xyz, _e91);
    let _e94 = z;
    let _e97 = starData_1;
    if ((_e94 <= 0f) || (_e97.w <= 0f)) {
        return 0f;
    }
    let _e103 = starData_1;
    let _e105 = uRight;
    let _e107 = starData_1;
    let _e109 = uUp;
    p_13 = abs(vec2<f32>(dot(_e103.xyz, _e105), dot(_e107.xyz, _e109)));
    let _e114 = p_13;
    let _e115 = starData_1;
    let _e119 = z;
    let _e120 = uSize;
    frame = ((_e114 - vec2(_e115.w)) / max((_e119 * _e120), vec2(0.000001f)));
    let _e130 = frame;
    let _e132 = frame;
    cover = (1f - smoothstep(0.72f, 1.46f, max(_e130.x, _e132.y)));
    let _e138 = visibility_1;
    let _e139 = cover;
    let _e143 = starData_1;
    let _e145 = uSize;
    let _e147 = uSize;
    return ((_e138 * _e139) * smoothstep(0.0005f, 0.018f, (_e143.w / min(_e145.x, _e147.y))));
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
    var light_2: vec3<f32>;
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
    var radiance_1: f32;

    bg_2 = bg_1;
    rd_5 = rd_4;
    starData_3 = starData_2;
    profile_5 = profile_4;
    spectrum_3 = spectrum_2;
    pixel_9 = pixel_8;
    visibility_3 = visibility_2;
    let _e99 = spectrum_3;
    tone_5 = _e99.xyz;
    let _e102 = starData_3;
    radius_2 = _e102.w;
    let _e105 = starData_3;
    light_2 = _e105.xyz;
    let _e108 = rd_5;
    let _e109 = light_2;
    facing_1 = dot(_e108, _e109);
    let _e112 = radius_2;
    let _e115 = facing_1;
    if ((_e112 <= 0f) || (_e115 <= 0f)) {
        let _e119 = bg_2;
        return _e119;
    }
    let _e120 = rd_5;
    let _e121 = rd_5;
    let _e122 = light_2;
    chord = cross(_e120, cross(_e121, _e122));
    let _e126 = chord;
    off_1 = length(_e126);
    let _e129 = off_1;
    let _e130 = radius_2;
    z_1 = (_e129 / max(_e130, 0.0000000001f));
    let _e135 = radius_2;
    let _e138 = profile_5;
    let _e142 = sq((_e138.x / 5772f));
    power = ((_e135 / 0.00465047f) * _e142);
    let _e145 = power;
    energy_4 = clamp(pow(_e145, 0.345f), 0.062f, 2.38f);
    let _e154 = radius_2;
    let _e155 = pixel_9;
    resolved = smoothstep(1.41f, 6f, (_e154 / _e155));
    let _e160 = uSize;
    optics = clamp((2f * _e160.y), 0.00001f, 1f);
    let _e170 = radius_2;
    let _e171 = optics;
    wide = (1f - smoothstep(0.018f, 0.151f, (_e170 / _e171)));
    let _e177 = pixel_9;
    let _e181 = energy_4;
    let _e184 = optics;
    bloomWidth = max((1.23f * _e177), ((0.00054f + (0.00192f * _e181)) * _e184));
    let _e189 = off_1;
    let _e190 = radius_2;
    d_3 = max(0f, (_e189 - _e190));
    let _e194 = tone_5;
    corona = _e194;
    let _e196 = spectrum_3;
    if (_e196.w == 1f) {
        let _e200 = corona;
        corona = (_e200 * vec3<f32>(1f, 0.68f, 0.56f));
    }
    let _e206 = energy_4;
    let _e208 = d_3;
    let _e212 = optics;
    let _e217 = d_3;
    let _e221 = optics;
    halo = (_e206 * ((0.177f * exp(((-(_e208) * 7.7f) / _e212))) + (0.106f * exp(((-(_e217) * 24f) / _e221)))));
    let _e228 = halo;
    let _e229 = wide;
    let _e232 = wide;
    halo = (_e228 * (_e229 + (0.27f * (1f - _e232))));
    let _e237 = halo;
    let _e238 = energy_4;
    let _e240 = wide;
    let _e245 = d_3;
    let _e247 = bloomWidth;
    let _e251 = radius_2;
    halo = (_e237 + ((_e238 * (0.381f + (_e240 * 0.64f))) * exp((-(_e245) / ((_e247 * 2.32f) + (0.027f * _e251))))));
    let _e258 = corona;
    let _e259 = halo;
    lens = (_e258 * _e259);
    let _e262 = wide;
    if (_e262 > 0f) {
        {
            let _e265 = off_1;
            let _e266 = bloomWidth;
            let _e268 = sq((_e265 / _e266));
            point = exp(-(_e268));
            let _e272 = chord;
            let _e273 = uRight;
            let _e275 = chord;
            let _e276 = uUp;
            s_1 = vec2<f32>(dot(_e272, _e273), dot(_e275, _e276));
            let _e280 = s_1;
            let _e283 = energy_4;
            let _e285 = optics;
            let _e287 = bloomWidth;
            b_1 = (abs(_e280) / vec2<f32>(((0.082f * _e283) * _e285), (_e287 * 0.47f)));
            let _e293 = s_1;
            let _e297 = energy_4;
            let _e299 = optics;
            let _e301 = bloomWidth;
            v_4 = (abs(_e293.yx) / vec2<f32>(((0.025f * _e297) * _e299), (_e301 * 0.42f)));
            let _e308 = b_1;
            let _e311 = b_1;
            let _e317 = v_4;
            let _e320 = v_4;
            rays = ((0.46f * exp((-(_e308.x) - _e311.y))) + (0.17f * exp((-(_e317.x) - _e320.y))));
            let _e327 = lens;
            let _e328 = corona;
            let _e329 = energy_4;
            let _e331 = wide;
            let _e333 = rays;
            let _e335 = d_3;
            let _e339 = optics;
            lens = (_e327 + (((_e328 * _e329) * _e331) * (_e333 + (0.266f * exp(((-(_e335) * 42f) / _e339))))));
            let _e346 = lens;
            let _e347 = corona;
            let _e353 = point;
            let _e356 = resolved;
            let _e361 = energy_4;
            lens = (_e346 + (((mix(_e347, vec3(1f), vec3(0.79f)) * _e353) * (1f - _e356)) * (1.27f + (1.97f * sqrt(_e361)))));
        }
    }
    let _e367 = lens;
    let _e368 = visibility_3;
    lens = (_e367 * _e368);
    let _e370 = z_1;
    let _e373 = radius_2;
    let _e374 = pixel_9;
    if ((_e370 > 2.26f) || (_e373 < (_e374 * 0.41f))) {
        let _e379 = bg_2;
        let _e380 = lens;
        return (_e379 + _e380);
    }
    let _e382 = chord;
    let _e383 = radius_2;
    closest_2 = (_e382 / vec3(_e383));
    let _e389 = z_1;
    let _e390 = z_1;
    mu_5 = sqrt(max(0f, (1f - (_e389 * _e390))));
    let _e398 = pixel_9;
    let _e400 = radius_2;
    aa = max(0.00001f, ((0.67f * _e398) / _e400));
    let _e406 = aa;
    let _e409 = aa;
    let _e411 = z_1;
    let _e416 = radius_2;
    let _e417 = pixel_9;
    cap_1 = ((1f - smoothstep((1f - _e406), (1f + _e409), _e411)) * smoothstep(0.41f, 1.66f, (_e416 / _e417)));
    let _e422 = pixel_9;
    let _e423 = radius_2;
    footprint_2 = (_e422 / _e423);
    let _e426 = bg_2;
    result_1 = _e426;
    let _e428 = cap_1;
    if (_e428 > 0f) {
        {
            let _e431 = closest_2;
            let _e432 = rd_5;
            let _e433 = mu_5;
            n_3 = normalize((_e431 - (_e432 * _e433)));
            let _e438 = n_3;
            let _e439 = mu_5;
            let _e440 = footprint_2;
            let _e441 = profile_5;
            let _e442 = spectrum_3;
            let _e443 = photosphere(_e438, _e439, _e440, _e441, _e442);
            disk_2 = _e443;
            let _e445 = disk_2;
            let _e446 = wide;
            let _e447 = tone_5;
            let _e450 = energy_4;
            disk_2 = (_e445 + ((_e446 * _e447) * (0.61f + (_e450 * 0.49f))));
            let _e456 = result_1;
            let _e457 = disk_2;
            let _e458 = cap_1;
            result_1 = mix(_e456, _e457, vec3(_e458));
        }
    }
    let _e461 = time;
    let _e463 = quiet;
    stellarTime = ((_e461 * (1f - _e463)) * 0.061f);
    let _e469 = spectrum_3;
    if (_e469.w == 2f) {
        local_16 = 0.17f;
    } else {
        let _e474 = spectrum_3;
        if (_e474.w == 1f) {
            local_15 = 0.59f;
        } else {
            local_15 = 1f;
        }
        let _e481 = local_15;
        local_16 = _e481;
    }
    let _e483 = local_16;
    chroma = _e483;
    let _e485 = z_1;
    if (_e485 > 0.682f) {
        {
            let _e488 = closest_2;
            let _e489 = z_1;
            rim = (_e488 / vec3(_e489));
            let _e493 = rim;
            let _e495 = profile_5;
            let _e497 = rot(_e495.y);
            let _e498 = rim;
            let _e500 = (_e497 * _e498.xz);
            rim.x = _e500.x;
            rim.z = _e500.y;
            let _e505 = rim;
            let _e508 = profile_5;
            let _e512 = stellarTime;
            let _e517 = noise3_((((_e505 * 13f) + vec3(_e508.w)) + vec3((_e512 * 0.42f))));
            flare_1 = _e517;
            let _e519 = rim;
            let _e522 = flare_1;
            let _e523 = stellarTime;
            let _e524 = z_1;
            let _e529 = noise3_(((_e519 * 78f) + (vec3<f32>(_e522, _e523, _e524) * 2.67f)));
            filament = _e529;
            let _e531 = rim;
            let _e536 = z_1;
            let _e539 = stellarTime;
            let _e543 = noise3_(((_e531 * 31f) + vec3<f32>(0f, 0f, ((_e536 * 1.13f) - _e539))));
            wind = _e543;
            let _e545 = flare_1;
            let _e548 = wind;
            flame = ((_e545 * 0.56f) + (_e548 * 0.44f));
            let _e555 = flame;
            let _e556 = sq(_e555);
            let _e560 = profile_5;
            extent = ((0.018f + (0.141f * _e556)) + (0.034f * _e560.z));
            let _e566 = z_1;
            tail = max(0f, (_e566 - 1f));
            let _e571 = tail;
            let _e573 = extent;
            let _e578 = flame;
            let _e579 = sq(_e578);
            let _e583 = filament;
            jets = (exp((-(_e571) / _e573)) * (0.063f + ((1.06f * _e579) * (0.37f + (0.96f * _e583)))));
            let _e590 = z_1;
            let _e597 = filament;
            coronaLine = exp((-(abs((_e590 - 1f))) / (0.005f + (0.012f * _e597))));
            let _e603 = spectrum_3;
            let _e607 = profile_5;
            let _e612 = tail;
            if (((_e603.w == 0f) && (_e607.x > 8300f)) && (_e612 > 0f)) {
                {
                    let _e616 = rim;
                    let _e619 = wind;
                    let _e626 = tail;
                    let _e629 = stellarTime;
                    let _e633 = noise3_((((_e616 * 201f) + vec3((_e619 * 2.7f))) + vec3<f32>(0f, 0f, ((_e626 * 2f) - _e629))));
                    streams = _e633;
                    let _e637 = profile_5;
                    heat = smoothstep(8300f, 16900f, _e637.x);
                    let _e642 = flare_1;
                    let _e645 = wind;
                    let _e649 = streams;
                    radiance_1 = pow((((0.42f * _e642) + (0.39f * _e645)) + (0.53f * _e649)), 4f);
                    let _e655 = jets;
                    let _e656 = heat;
                    let _e657 = tail;
                    let _e663 = radiance_1;
                    jets = (_e655 + (((_e656 * exp((-(_e657) * 5.7f))) * _e663) * 0.31f));
                }
            }
            let _e668 = result_1;
            let _e669 = corona;
            let _e670 = chroma;
            let _e673 = coronaLine;
            let _e675 = jets;
            let _e677 = cap_1;
            let _e682 = resolved;
            result_1 = (_e668 + (((_e669 * _e670) * ((0.438f * _e673) + (_e675 * (1f - _e677)))) * _e682));
        }
    }
    let _e685 = z_1;
    if (_e685 < 1.46f) {
        let _e688 = result_1;
        let _e689 = rd_5;
        let _e690 = closest_2;
        let _e691 = mu_5;
        let _e692 = cap_1;
        let _e693 = profile_5;
        let _e694 = corona;
        let _e695 = footprint_2;
        let _e696 = prominences(_e689, _e690, _e691, _e692, _e693, _e694, _e695);
        let _e697 = resolved;
        result_1 = (_e688 + (_e696 * _e697));
    }
    let _e700 = result_1;
    let _e701 = lens;
    let _e704 = cap_1;
    return (_e700 + (_e701 * (1f - (0.94f * _e704))));
}

fn beltGrains(radial_1: vec3<f32>, seed_1: f32, beta: bool) -> vec3<f32> {
    var radial_2: vec3<f32>;
    var seed_2: f32;
    var beta_1: bool;
    var y_1: f32;
    var local_17: f32;
    var h: f32;
    var haze: f32;
    var fine_2: f32;
    var primary: f32;
    var secondary: f32;
    var wisps: f32;
    var knots: f32;
    var scatter: f32;
    var local_18: vec3<f32>;
    var mainColor: vec3<f32>;
    var dust: vec3<f32>;

    radial_2 = radial_1;
    seed_2 = seed_1;
    beta_1 = beta;
    let _e91 = radial_2;
    y_1 = _e91.y;
    let _e94 = beta_1;
    if _e94 {
        let _e95 = radial_2;
        local_17 = dot(_e95, vec3<f32>(0.078f, 0.99619f, -0.038f));
    } else {
        let _e102 = y_1;
        local_17 = _e102;
    }
    let _e104 = local_17;
    h = _e104;
    let _e106 = y_1;
    let _e109 = sq((_e106 / 0.084f));
    haze = exp(-(_e109));
    let _e113 = y_1;
    let _e116 = sq((_e113 / 0.018f));
    fine_2 = exp(-(_e116));
    let _e120 = y_1;
    let _e123 = sq((_e120 / 0.037f));
    primary = exp(-(_e123));
    let _e127 = h;
    let _e130 = sq((_e127 / 0.015f));
    secondary = exp(-(_e130));
    let _e134 = radial_2;
    let _e140 = seed_2;
    let _e143 = noise3_(((_e134 * vec3<f32>(16f, 57f, 16f)) + vec3(_e140)));
    wisps = _e143;
    let _e145 = radial_2;
    let _e151 = wisps;
    let _e156 = seed_2;
    let _e159 = noise3_((((_e145 * vec3<f32>(108f, 287f, 108f)) + vec3((_e151 * 1.95f))) + vec3(_e156)));
    knots = _e159;
    let _e163 = wisps;
    let _e167 = knots;
    scatter = ((0.339f + (0.764f * _e163)) + (0.421f * _e167));
    let _e171 = beta_1;
    if _e171 {
        local_18 = vec3<f32>(0.57f, 0.687f, 0.93f);
    } else {
        local_18 = vec3<f32>(0.747f, 0.719f, 0.608f);
    }
    let _e181 = local_18;
    mainColor = _e181;
    let _e183 = mainColor;
    let _e185 = haze;
    let _e188 = primary;
    let _e192 = fine_2;
    let _e194 = scatter;
    dust = (_e183 * (((0.227f * _e185) + (0.527f * _e188)) + ((0.83f * _e192) * _e194)));
    let _e199 = beta_1;
    if _e199 {
        let _e200 = dust;
        let _e205 = secondary;
        let _e209 = wisps;
        dust = (_e200 + ((vec3<f32>(0.91f, 0.522f, 0.266f) * _e205) * (0.41f + (0.6f * _e209))));
    }
    let _e214 = dust;
    let _e215 = scatter;
    return (_e214 * _e215);
}

fn debris(rd_6: vec3<f32>) -> vec3<f32> {
    var rd_7: vec3<f32>;
    var beta_2: bool;
    var local_19: f32;
    var first: f32;
    var b_2: f32;
    var perpendicular: vec3<f32>;
    var impact2_: f32;
    var dust_1: vec3<f32> = vec3(0f);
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
    let _e87 = dustKind;
    beta_2 = (_e87 == 2i);
    let _e91 = beta_2;
    if _e91 {
        local_19 = 46f;
    } else {
        local_19 = 145f;
    }
    let _e95 = local_19;
    first = _e95;
    let _e97 = rd_7;
    let _e102 = dustEye;
    let _e105 = first;
    let _e109 = beta_2;
    let _e112 = rd_7;
    let _e113 = dustEye;
    if (((abs(_e97.y) > (0.269f + ((2f * length(_e102)) / _e105))) && !(_e109)) && (dot(_e112, _e113) > 0f)) {
        return vec3(0f);
    }
    let _e120 = dustEye;
    let _e121 = rd_7;
    b_2 = dot(_e120, _e121);
    let _e124 = dustEye;
    let _e125 = rd_7;
    perpendicular = cross(_e124, _e125);
    let _e128 = perpendicular;
    let _e129 = perpendicular;
    impact2_ = dot(_e128, _e129);
    loop {
        let _e137 = i_2;
        if !((_e137 < 5i)) {
            break;
        }
        {
            let _e144 = i_2;
            u = ((f32(_e144) + 0.5f) / 5f);
            let _e151 = first;
            let _e152 = beta_2;
            if _e152 {
                local_20 = 227f;
            } else {
                local_20 = 429f;
            }
            let _e156 = local_20;
            let _e157 = u;
            let _e158 = u;
            r_2 = mix(_e151, _e156, (_e157 * _e158));
            let _e162 = r_2;
            let _e163 = r_2;
            let _e165 = impact2_;
            det = ((_e162 * _e163) - _e165);
            let _e168 = det;
            if (_e168 <= 0f) {
                continue;
            }
            let _e171 = det;
            let _e173 = b_2;
            t_3 = (sqrt(_e171) - _e173);
            let _e176 = t_3;
            if (_e176 <= 0f) {
                continue;
            }
            let _e179 = dustEye;
            let _e180 = rd_7;
            let _e181 = t_3;
            let _e184 = r_2;
            radial_3 = ((_e179 + (_e180 * _e181)) / vec3(_e184));
            let _e188 = radial_3;
            if (abs(_e188.y) > 0.286f) {
                continue;
            }
            let _e195 = r_2;
            let _e197 = r_2;
            let _e199 = det;
            let _e203 = r_2;
            let _e205 = t_3;
            edge_1 = (smoothstep(0f, ((0.065f * _e195) * _e197), _e199) * smoothstep(0f, (0.07f * _e203), _e205));
            let _e209 = dust_1;
            let _e210 = edge_1;
            let _e213 = u;
            let _e217 = radial_3;
            let _e218 = i_2;
            let _e222 = beta_2;
            let _e223 = beltGrains(_e217, (f32(_e218) * 3.11f), _e222);
            dust_1 = (_e209 + ((_e210 * (0.72f - (0.37f * _e213))) * _e223));
        }
        continuing {
            let _e141 = i_2;
            i_2 = (_e141 + 1i);
        }
    }
    let _e226 = beta_2;
    if !(_e226) {
        {
            let _e230 = r_3;
            let _e231 = r_3;
            let _e233 = impact2_;
            x = ((_e230 * _e231) - _e233);
            let _e236 = x;
            if (_e236 > 0f) {
                {
                    let _e239 = b_2;
                    let _e241 = x;
                    t_4 = (-(_e239) + sqrt(_e241));
                    let _e245 = dustEye;
                    let _e246 = rd_7;
                    let _e247 = t_4;
                    let _e250 = r_3;
                    radial_4 = ((_e245 + (_e246 * _e247)) / vec3(_e250));
                    let _e254 = radial_4;
                    let _e258 = sq((_e254.y / 0.042f));
                    let _e263 = t_4;
                    let _e268 = r_3;
                    let _e270 = r_3;
                    let _e272 = x;
                    hot_1 = ((exp(-(_e258)) * smoothstep(0f, 2.8f, _e263)) * smoothstep(0f, ((0.49f * _e268) * _e270), _e272));
                    let _e276 = dust_1;
                    let _e281 = hot_1;
                    dust_1 = (_e276 + ((vec3<f32>(1f, 0.51f, 0.207f) * _e281) * 1.64f));
                }
            }
        }
    }
    let _e286 = dust_1;
    let _e287 = beta_2;
    if _e287 {
        local_21 = 0.087f;
    } else {
        local_21 = 0.067f;
    }
    let _e291 = local_21;
    return (_e286 * _e291);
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
    var dust_2: vec3<f32>;

    color_3 = color_2;
    rd_9 = rd_8;
    let _e89 = dustEye;
    let _e90 = rd_9;
    b_3 = dot(_e89, _e90);
    let _e93 = time;
    let _e95 = quiet;
    t_5 = ((_e93 * (1f - _e95)) * 0.007f);
    let _e101 = dustEye;
    rEye = length(_e101);
    let _e104 = dustEye;
    let _e105 = rd_9;
    impact_1 = length(cross(_e104, _e105));
    loop {
        let _e111 = i_3;
        if !((_e111 < 3i)) {
            break;
        }
        {
            let _e118 = i_3;
            k = f32(_e118);
            let _e123 = k;
            let _e127 = t_5;
            let _e129 = k;
            r_4 = ((12.4f - (4.46f * _e123)) + (0.186f * sin((_e127 + (0.7f * _e129)))));
            let _e136 = r_4;
            let _e137 = r_4;
            let _e139 = impact_1;
            let _e140 = impact_1;
            det_1 = ((_e136 * _e137) - (_e139 * _e140));
            let _e144 = det_1;
            if (_e144 <= 0f) {
                continue;
            }
            let _e147 = rEye;
            let _e148 = r_4;
            if (_e147 > _e148) {
                local_22 = -1f;
            } else {
                local_22 = 1f;
            }
            let _e154 = local_22;
            let _e155 = det_1;
            let _e158 = b_3;
            depth = ((_e154 * sqrt(_e155)) - _e158);
            let _e161 = depth;
            let _e164 = rEye;
            let _e165 = r_4;
            let _e167 = impact_1;
            let _e171 = b_3;
            if ((_e161 <= 0f) || (((_e164 < _e165) && (_e167 < 1f)) && (_e171 < 0f))) {
                continue;
            }
            let _e176 = dustEye;
            let _e177 = depth;
            let _e178 = rd_9;
            let _e181 = r_4;
            p_14 = ((_e176 + (_e177 * _e178)) / vec3(_e181));
            let _e185 = p_14;
            let _e188 = t_5;
            let _e189 = k;
            let _e195 = noise3_(((_e185 * 3.47f) + vec3<f32>(_e188, (_e189 * 6.37f), 0f)));
            plume = _e195;
            let _e197 = p_14;
            let _e200 = k;
            let _e201 = plume;
            let _e204 = t_5;
            let _e207 = noise3_(((_e197 * 9.3f) + vec3<f32>(_e200, (_e201 * 1.84f), _e204)));
            cloud = _e207;
            let _e209 = p_14;
            let _e212 = plume;
            let _e213 = cloud;
            let _e214 = t_5;
            let _e219 = noise3_(((_e209 * 44f) + (vec3<f32>(_e212, _e213, _e214) * 2f)));
            flakes = _e219;
            let _e224 = plume;
            let _e227 = cloud;
            let _e231 = flakes;
            veil = smoothstep(0.35f, 0.82f, (((0.59f * _e224) + (0.31f * _e227)) + (0.1f * _e231)));
            let _e238 = det_1;
            let _e239 = r_4;
            let _e240 = r_4;
            limb_2 = smoothstep(0f, 0.19f, (_e238 / (_e239 * _e240)));
            let _e245 = veil;
            let _e246 = limb_2;
            let _e250 = k;
            let _e256 = depth;
            tau = (((_e245 * _e246) * (0.24f + (0.085f * _e250))) * smoothstep(0f, 0.84f, _e256));
            let _e268 = cloud;
            let _e269 = flakes;
            dust_2 = mix(vec3<f32>(0.228f, 0.064f, 0.035f), vec3<f32>(0.724f, 0.293f, 0.123f), vec3((_e268 * _e269)));
            let _e274 = color_3;
            let _e275 = dust_2;
            let _e276 = tau;
            color_3 = mix(_e274, _e275, vec3(_e276));
        }
        continuing {
            let _e115 = i_3;
            i_3 = (_e115 + 1i);
        }
    }
    let _e279 = color_3;
    return _e279;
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

    let _e85 = vRay_1;
    rd_10 = normalize(_e85);
    let _e93 = localBeta;
    let _e94 = localBeta;
    b2_ = dot(_e93, _e94);
    let _e97 = b2_;
    if (_e97 >= 0.00000000000000000001f) {
        {
            let _e102 = b2_;
            g_1 = inverseSqrt(max(0.000001f, (1f - _e102)));
            let _e107 = rd_10;
            let _e108 = localBeta;
            cosine = dot(_e107, _e108);
            let _e111 = g_1;
            let _e112 = g_1;
            let _e113 = cosine;
            let _e115 = g_1;
            let _e122 = localBeta;
            deflection = ((_e111 * (((_e112 * _e113) / (_e115 + 1f)) - 1f)) * _e122);
            let _e124 = rd_10;
            let _e125 = deflection;
            rd_10 = normalize((_e124 + _e125));
            let _e129 = g_1;
            let _e131 = cosine;
            shift = (1f / (_e129 * (1f - _e131)));
        }
    }
    let _e136 = rd_10;
    let _e137 = dpdx(_e136);
    let _e139 = rd_10;
    let _e140 = pv_dFdy_2(_e139);
    pixel_10 = max(length(_e137), length(_e140));
    let _e144 = rd_10;
    let _e145 = sky(_e144);
    bg_3 = _e145;
    let _e146 = dustKind;
    let _e149 = dustKind;
    if ((_e146 == 2i) || (_e149 == 3i)) {
        let _e153 = bg_3;
        let _e154 = rd_10;
        let _e155 = debris(_e154);
        bg_3 = (_e153 + _e155);
    }
    let _e157 = starOne;
    let _e158 = glareMask;
    let _e160 = inLens(_e157, _e158.x);
    let _e161 = starTwo;
    let _e162 = glareMask;
    let _e164 = inLens(_e161, _e162.y);
    glare = max(_e160, _e164);
    let _e167 = bg_3;
    let _e169 = glare;
    let _e175 = uSize;
    bg_3 = (_e167 * (1f - ((_e169 * 0.857f) * (1f - smoothstep(0.015f, 0.23f, _e175.y)))));
    let _e182 = bg_3;
    let _e183 = rd_10;
    let _e184 = starOne;
    let _e185 = profileA;
    let _e186 = spectrumA;
    let _e187 = pixel_10;
    let _e188 = glareMask;
    let _e190 = surveyStar(_e182, _e183, _e184, _e185, _e186, _e187, _e188.x);
    bg_3 = _e190;
    let _e191 = starTwo;
    if (_e191.w > 0f) {
        let _e195 = bg_3;
        let _e196 = rd_10;
        let _e197 = starTwo;
        let _e198 = profileB;
        let _e199 = spectrumB;
        let _e200 = pixel_10;
        let _e201 = glareMask;
        let _e203 = surveyStar(_e195, _e196, _e197, _e198, _e199, _e200, _e201.y);
        bg_3 = _e203;
    }
    let _e204 = dustKind;
    if (_e204 == 1i) {
        let _e207 = bg_3;
        let _e208 = rd_10;
        let _e209 = ejecta(_e207, _e208);
        bg_3 = _e209;
    }
    let _e210 = bg_3;
    let _e211 = lum;
    bg_3 = (_e210 * _e211);
    let _e213 = b2_;
    if (_e213 > 0.000000000001f) {
        {
            let _e216 = shift;
            k_1 = clamp(log2(_e216), -1f, 1f);
            let _e223 = k_1;
            if (_e223 > 0f) {
                let _e228 = k_1;
                let _e233 = k_1;
                let _e238 = k_1;
                local_23 = vec3<f32>((1f - (0.55f * _e228)), (1f - (0.09f * _e233)), (1f + (0.33f * _e238)));
            } else {
                let _e244 = k_1;
                let _e249 = k_1;
                let _e254 = k_1;
                local_23 = vec3<f32>((1f - (0.31f * _e244)), (1f + (0.4f * _e249)), (1f + (0.84f * _e254)));
            }
            let _e259 = local_23;
            tone_6 = _e259;
            let _e261 = bg_3;
            let _e262 = tone_6;
            let _e263 = shift;
            bg_3 = (_e261 * (_e262 * clamp(pow(_e263, 1.35f), 0.12f, 3f)));
        }
    }
    let _e271 = bg_3;
    let _e278 = bg_3;
    let _e293 = bg_3;
    bg_3 = mix(_e271, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e278 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e293));
    let _e296 = bg_3;
    let _e297 = pv_fragCoord;
    let _e299 = hash(_e297.xy);
    let _e310 = clamp((_e296 + vec3(((_e299 - 0.5f) / 256f))), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e310.x, _e310.y, _e310.z, 1f);
    return;
}

fn main_1() {
    let _e85 = pv_uniforms;
    uRight = _e85.pv_uRight;
    let _e87 = pv_uniforms;
    uUp = _e87.pv_uUp;
    let _e89 = pv_uniforms;
    uLook = _e89.pv_uLook;
    let _e91 = pv_uniforms;
    uSize = _e91.pv_uSize;
    let _e93 = pv_uniforms;
    starOne = _e93.pv_starOne;
    let _e95 = pv_uniforms;
    starTwo = _e95.pv_starTwo;
    let _e97 = pv_uniforms;
    glareMask = _e97.pv_glareMask;
    let _e99 = pv_uniforms;
    toChart = _e99.pv_toChart;
    let _e101 = pv_uniforms;
    chartOrigin = _e101.pv_chartOrigin;
    let _e103 = pv_uniforms;
    spectrumA = _e103.pv_spectrumA;
    let _e105 = pv_uniforms;
    spectrumB = _e105.pv_spectrumB;
    let _e107 = pv_uniforms;
    profileA = _e107.pv_profileA;
    let _e109 = pv_uniforms;
    profileB = _e109.pv_profileB;
    let _e111 = pv_uniforms;
    dustKind = _e111.pv_dustKind;
    let _e113 = pv_uniforms;
    dustEye = _e113.pv_dustEye;
    let _e115 = pv_uniforms;
    starsTint = _e115.pv_starsTint;
    let _e117 = pv_uniforms;
    localBeta = _e117.pv_localBeta;
    let _e119 = pv_uniforms;
    time = _e119.pv_time;
    let _e121 = pv_uniforms;
    quiet = _e121.pv_quiet;
    let _e123 = pv_uniforms;
    scale_2 = _e123.pv_scale;
    let _e125 = pv_uniforms;
    lum = _e125.pv_lum;
    let _e127 = pv_uniforms;
    spin = _e127.pv_spin;
    let _e129 = pv_uniforms;
    gpuViewportSize = _e129.pv_gpuViewportSize;
    let _e132 = gl_FragCoord_1;
    let _e134 = gpuViewportSize;
    let _e136 = gl_FragCoord_1;
    let _e139 = gl_FragCoord_1;
    let _e140 = _e139.zw;
    pv_fragCoord = vec4<f32>(_e132.x, (_e134.y - _e136.y), _e140.x, _e140.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e128 = pv_fragColor;
    return FragmentOutput(_e128);
}

fn _naga_inverse_2x2_f32(m: mat2x2<f32>) -> mat2x2<f32> {
    var adj: mat2x2<f32>;
    adj[0][0] = m[1][1];
    adj[0][1] = -m[0][1];
    adj[1][0] = -m[1][0];
    adj[1][1] = m[0][0];

    let det: f32 = m[0][0] * m[1][1] - m[1][0] * m[0][1];
    return adj * (1 / det);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`toChart`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`chartOrigin`,type:`vec4`,count:1,array:!1,offset:176,stride:16,columns:1,rows:4,kind:`float`},{name:`spectrumA`,type:`vec4`,count:1,array:!1,offset:192,stride:16,columns:1,rows:4,kind:`float`},{name:`spectrumB`,type:`vec4`,count:1,array:!1,offset:208,stride:16,columns:1,rows:4,kind:`float`},{name:`profileA`,type:`vec4`,count:1,array:!1,offset:224,stride:16,columns:1,rows:4,kind:`float`},{name:`profileB`,type:`vec4`,count:1,array:!1,offset:240,stride:16,columns:1,rows:4,kind:`float`},{name:`dustKind`,type:`int`,count:1,array:!1,offset:256,stride:4,columns:1,rows:1,kind:`int`},{name:`dustEye`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:304,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:316,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:324,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:328,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:352,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:368,textures:[{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`chartSky`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};