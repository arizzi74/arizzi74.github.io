var e={label:`star-4-spin`,vertex:`struct PeriluneUniforms {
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
    pv_kSpin: f32,
    pv_kEdge: f32,
    pv_kCycle: f32,
    pv_kStep: f32,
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

    let _e49 = position_1;
    let _e51 = uClip;
    let _e54 = uClip;
    p = ((_e49.xy * _e51.zw) + _e54.xy);
    let _e58 = p;
    vScreen = _e58;
    let _e59 = uLook;
    let _e60 = uRight;
    let _e61 = p;
    let _e64 = uSize;
    let _e68 = uUp;
    let _e69 = p;
    let _e72 = uSize;
    vRay = ((_e59 + ((_e60 * _e61.x) * _e64.x)) + ((_e68 * _e69.y) * _e72.y));
    let _e77 = p;
    gl_Position = vec4<f32>(_e77.x, _e77.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e50 = pv_uniforms;
    uRight = _e50.pv_uRight;
    let _e52 = pv_uniforms;
    uUp = _e52.pv_uUp;
    let _e54 = pv_uniforms;
    uLook = _e54.pv_uLook;
    let _e56 = pv_uniforms;
    uSize = _e56.pv_uSize;
    let _e58 = pv_uniforms;
    uClip = _e58.pv_uClip;
    pv_main();
    let _e61 = gl_Position;
    let _e63 = gl_Position;
    gl_Position.z = ((_e61.z + _e63.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e60 = vRay;
    let _e62 = vScreen;
    let _e64 = gl_Position;
    return VertexOutput(_e60, _e62, _e64);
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
    pv_kSpin: f32,
    pv_kEdge: f32,
    pv_kCycle: f32,
    pv_kStep: f32,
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
var<private> starsTint: vec3<f32>;
var<private> localBeta: vec3<f32>;
var<private> time: f32;
var<private> quiet: f32;
var<private> scale_1: f32;
var<private> lum: f32;
var<private> spin: vec3<f32>;
var<private> kSpin: f32;
var<private> kEdge: f32;
var<private> kCycle: f32;
var<private> kStep: f32;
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
    let _e70 = value_1;
    let _e71 = dpdy(_e70);
    return -(_e71);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e70 = value_3;
    let _e71 = dpdy(_e70);
    return -(_e71);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e70 = value_5;
    let _e71 = dpdy(_e70);
    return -(_e71);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e70 = value_7;
    let _e71 = dpdy(_e70);
    return -(_e71);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e73 = v_1;
    return clamp(_e73, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e73 = v_3;
    let _e74 = v_3;
    return (_e73 * _e74);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e73 = a_1;
    c = cos(_e73);
    let _e76 = a_1;
    s = sin(_e76);
    let _e79 = c;
    let _e80 = s;
    let _e81 = s;
    let _e83 = c;
    return mat2x2<f32>(vec2<f32>(_e79, _e80), vec2<f32>(-(_e81), _e83));
}

fn ortho(a_2: vec3<f32>) -> vec3<f32> {
    var a_3: vec3<f32>;
    var local: vec3<f32>;

    a_3 = a_2;
    let _e73 = a_3;
    let _e74 = a_3;
    if (abs(_e74.y) > 0.96f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e88 = local;
    return normalize(cross(_e73, _e88));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_4: vec3<f32>;

    p_1 = p;
    let _e73 = p_1;
    a_4 = fract((vec3<f32>(_e73.xyx) * 0.1031f));
    let _e80 = a_4;
    let _e81 = a_4;
    let _e82 = a_4;
    a_4 = (_e80 + vec3(dot(_e81, (_e82.yzx + vec3(33.33f)))));
    let _e90 = a_4;
    let _e92 = a_4;
    let _e95 = a_4;
    return fract(((_e90.x + _e92.y) * _e95.z));
}

fn nz(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e73 = p_3;
    let _e81 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e73 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e81.x;
}

fn n3_(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e73 = p_5;
    let _e81 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e73 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e81.xyz;
}

fn fbm(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var f: f32;

    p_7 = p_6;
    let _e83 = p_7;
    let _e84 = nz(_e83);
    f = (0.5f * _e84);
    let _e87 = r;
    let _e88 = p_7;
    p_7 = (_e87 * _e88);
    let _e90 = f;
    let _e92 = p_7;
    let _e93 = nz(_e92);
    f = (_e90 + (0.25f * _e93));
    let _e96 = r;
    let _e97 = p_7;
    p_7 = (_e96 * _e97);
    let _e99 = f;
    let _e101 = p_7;
    let _e102 = nz(_e101);
    f = (_e99 + (0.14f * _e102));
    let _e105 = r;
    let _e106 = p_7;
    p_7 = (_e105 * _e106);
    let _e108 = f;
    let _e110 = p_7;
    let _e111 = nz(_e110);
    f = (_e108 + (0.075f * _e111));
    let _e114 = f;
    let _e116 = r;
    let _e117 = p_7;
    let _e119 = nz((_e116 * _e117));
    return (_e114 + (0.035f * _e119));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_1: vec3<f32>;
    var i: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e73 = p_9;
    f_1 = fract(_e73);
    let _e76 = p_9;
    i = floor(_e76);
    let _e79 = f_1;
    let _e80 = f_1;
    let _e84 = f_1;
    f_1 = ((_e79 * _e80) * (vec3(3f) - (2f * _e84)));
    let _e89 = i;
    let _e91 = f_1;
    let _e97 = i;
    a_5 = ((_e89.xy + _e91.xy) + (vec2<f32>(37f, 17f) * _e97.z));
    let _e102 = a_5;
    let _e103 = nz(_e102);
    let _e104 = a_5;
    let _e109 = nz((_e104 + vec2<f32>(37f, 17f)));
    let _e110 = f_1;
    return mix(_e103, _e109, _e110.z);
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
    let _e83 = uv_1;
    let _e84 = cells_1;
    let _e87 = cells_1;
    p_10 = (_e83 * vec2<f32>((_e84 * 2f), _e87));
    let _e91 = p_10;
    let _e93 = n3_(floor(_e91));
    data = _e93;
    let _e95 = footprint_1;
    let _e96 = p_10;
    let _e101 = data;
    d = (_e95 * ((fract(_e96) - vec2(0.16f)) - (_e101.xy * 0.68f)));
    let _e108 = fp_1;
    let _e109 = cells_1;
    pixel = (_e108 * _e109);
    let _e112 = pixel;
    if false {
        local_1 = 0.002f;
    } else {
        local_1 = 0.000001f;
    }
    let _e121 = local_1;
    radius = clamp((_e112 * 0.86f), _e121, 0.091f);
    let _e125 = d;
    let _e126 = d;
    let _e128 = radius;
    let _e129 = radius;
    q = (dot(_e125, _e126) / (_e128 * _e129));
    let _e133 = cutoff_1;
    let _e135 = data;
    let _e141 = pixel;
    brightness = (smoothstep(_e133, 1f, _e135.z) * (1f - smoothstep(0.085f, 0.29f, _e141)));
    let _e154 = data;
    let _e158 = energy_1;
    let _e160 = brightness;
    let _e162 = q;
    let _e166 = q;
    return (((mix(vec3<f32>(0.54f, 0.72f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(_e154.x)) * _e158) * _e160) * (exp(-(_e162)) + (0.067f * exp((-(_e166) * 0.16f)))));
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
    let _e85 = q_2;
    let _e87 = pole_1;
    scale = (0.49f / (1f + (_e85.y * _e87)));
    let _e92 = q_2;
    let _e98 = scale;
    let _e100 = pole_1;
    uv_2 = (((_e92.xz * vec2<f32>(0.5f, 1f)) * _e98) + vec2((_e100 * 0.83f)));
    let _e106 = scale;
    let _e107 = pixel_2;
    size = (_e106 * _e107);
    let _e116 = uv_2;
    let _e117 = size;
    let _e121 = rich_1;
    let _e125 = shape;
    let _e126 = pinLight(_e116, _e117, 63f, (0.78f - (0.13f * _e121)), 1.36f, _e125);
    let _e127 = uv_2;
    let _e128 = size;
    let _e132 = rich_1;
    let _e136 = shape;
    let _e137 = pinLight(_e127, _e128, 197f, (0.74f - (0.25f * _e132)), 0.81f, _e136);
    let _e139 = uv_2;
    let _e140 = size;
    let _e144 = rich_1;
    let _e148 = shape;
    let _e149 = pinLight(_e139, _e140, 512f, (0.76f - (0.35f * _e144)), 0.46f, _e148);
    pins = ((_e126 + _e137) + _e149);
    let _e152 = size;
    if ((_e152 * 1493f) < 0.29f) {
        let _e157 = pins;
        let _e158 = uv_2;
        let _e159 = size;
        let _e163 = rich_1;
        let _e167 = shape;
        let _e168 = pinLight(_e158, _e159, 1493f, (0.74f - (0.23f * _e163)), 0.65f, _e167);
        pins = (_e157 + _e168);
    }
    let _e170 = size;
    if ((_e170 * 4471f) < 0.29f) {
        let _e175 = pins;
        let _e176 = uv_2;
        let _e177 = size;
        let _e181 = rich_1;
        let _e185 = shape;
        let _e186 = pinLight(_e176, _e177, 4471f, (0.76f - (0.19f * _e181)), 0.62f, _e185);
        pins = (_e175 + _e186);
    }
    let _e188 = size;
    if ((_e188 * 13417f) < 0.29f) {
        let _e193 = pins;
        let _e194 = uv_2;
        let _e195 = size;
        let _e199 = rich_1;
        let _e203 = shape;
        let _e204 = pinLight(_e194, _e195, 13417f, (0.77f - (0.17f * _e199)), 0.57f, _e203);
        pins = (_e193 + _e204);
    }
    let _e206 = size;
    if ((_e206 * 40253f) < 0.29f) {
        let _e211 = pins;
        let _e212 = uv_2;
        let _e213 = size;
        let _e217 = rich_1;
        let _e221 = shape;
        let _e222 = pinLight(_e212, _e213, 40253f, (0.77f - (0.17f * _e217)), 0.5f, _e221);
        pins = (_e211 + _e222);
    }
    let _e224 = size;
    if ((_e224 * 120757f) < 0.29f) {
        let _e229 = pins;
        let _e230 = uv_2;
        let _e231 = size;
        let _e235 = rich_1;
        let _e239 = shape;
        let _e240 = pinLight(_e230, _e231, 120757f, (0.79f - (0.17f * _e235)), 0.49f, _e239);
        pins = (_e229 + _e240);
    }
    let _e242 = pins;
    return _e242;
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
    let _e73 = d_2;
    q_3 = _e73;
    let _e75 = q_3;
    let _e83 = rot(2.8079998f);
    let _e84 = q_3;
    let _e86 = (_e83 * _e84.xz);
    q_3.x = _e86.x;
    q_3.z = _e86.y;
    let _e91 = q_3;
    let _e94 = rot(0.92f);
    let _e95 = q_3;
    let _e97 = (_e94 * _e95.xy);
    q_3.x = _e97.x;
    q_3.y = _e97.y;
    let _e103 = q_3;
    let _e105 = q_3;
    let _e111 = q_3;
    uv_3 = vec2<f32>((0.5f + (atan2(_e103.z, _e105.x) * invTau)), (0.5f + (asin(clamp(_e111.y, -1f, 1f)) / PI)));
    let _e122 = uv_3;
    let _e123 = dpdx(_e122);
    dx = _e123;
    let _e125 = uv_3;
    let _e126 = pv_dFdy_1(_e125);
    dy = _e126;
    let _e129 = dx;
    let _e131 = dx;
    dx.x = (_e129.x - round(_e131.x));
    let _e136 = dy;
    let _e138 = dy;
    dy.x = (_e136.x - round(_e138.x));
    let _e144 = uv_3;
    let _e145 = dx;
    let _e146 = dy;
    let _e147 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e144, _e145, _e146);
    dust = _e147.xyz;
    let _e156 = dust;
    let _e161 = starsTint;
    bg = (vec3<f32>(0.003f, 0.007f, 0.018f) + (max(vec3(0f), (_e156 - vec3(0.043f))) * _e161));
    let _e165 = q_3;
    let _e166 = dpdx(_e165);
    horizontal_2 = _e166;
    let _e168 = q_3;
    let _e169 = pv_dFdy_2(_e168);
    vertical_2 = _e169;
    let _e171 = horizontal_2;
    let _e173 = vertical_2;
    pixel_3 = max(length(_e171), length(_e173));
    let _e180 = q_3;
    polar = smoothstep(-0.17f, 0.17f, _e180.y);
    let _e184 = polar;
    if (_e184 > 0.001f) {
        let _e187 = bg;
        let _e188 = polar;
        let _e189 = q_3;
        let _e190 = horizontal_2;
        let _e191 = vertical_2;
        let _e192 = pixel_3;
        let _e194 = rich_2;
        let _e195 = fieldPins(_e189, _e190, _e191, _e192, 1f, _e194);
        bg = (_e187 + (_e188 * _e195));
    }
    let _e198 = polar;
    if (_e198 < 0.999f) {
        let _e201 = bg;
        let _e203 = polar;
        let _e205 = q_3;
        let _e206 = horizontal_2;
        let _e207 = vertical_2;
        let _e208 = pixel_3;
        let _e211 = rich_2;
        let _e212 = fieldPins(_e205, _e206, _e207, _e208, -1f, _e211);
        bg = (_e201 + ((1f - _e203) * _e212));
    }
    let _e215 = bg;
    return _e215;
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
    let _e79 = lamp_1;
    radius_1 = _e79.w;
    let _e82 = radius_1;
    if (_e82 <= 0f) {
        return vec3(0f);
    }
    let _e87 = lamp_1;
    light = _e87.xyz;
    let _e90 = rd_1;
    let _e91 = light;
    facing = dot(_e90, _e91);
    let _e94 = rd_1;
    let _e95 = facing;
    let _e96 = light;
    impact = (_e94 - (_e95 * _e96));
    let _e100 = impact;
    off = length(_e100);
    let _e103 = rd_1;
    let _e104 = light;
    dist = length((_e103 - _e104));
    let _e108 = radius_1;
    core = max(_e108, 0.0012f);
    let _e112 = core;
    if (_e112 > 0.22f) {
        let _e115 = facing;
        let _e122 = core;
        local_2 = (acos(clamp(_e115, -1f, 1f)) / asin(min(0.999999f, _e122)));
    } else {
        let _e126 = off;
        let _e127 = core;
        local_2 = (_e126 / _e127);
    }
    let _e130 = local_2;
    r_1 = _e130;
    let _e134 = r_1;
    let _e135 = fwidth(_e134);
    width = max(0.00001f, (0.5f * _e135));
    let _e139 = impact;
    let _e140 = uRight;
    let _e142 = impact;
    let _e143 = uUp;
    let _e146 = core;
    p_11 = (vec2<f32>(dot(_e139, _e140), dot(_e142, _e143)) / vec2(_e146));
    let _e150 = p_11;
    let _e152 = p_11;
    g = atan2(_e150.y, _e152.x);
    let _e156 = tone_1;
    let _e157 = energy_3;
    let _e160 = dist;
    let _e167 = dist;
    let _e175 = dist;
    result = ((_e156 * _e157) * (((0.19f * exp((-(_e160) * 6f))) + (0.45f * exp((-(_e167) * 17f)))) + (1.66f * exp((-(_e175) * 66f)))));
    let _e184 = result;
    let _e185 = tone_1;
    let _e186 = energy_3;
    let _e191 = dist;
    result = (_e184 + (((_e185 * _e186) * 0.106f) / vec3((0.115f + (_e191 * 7.9f)))));
    let _e198 = facing;
    if (_e198 <= 0f) {
        let _e201 = result;
        return _e201;
    }
    let _e202 = r_1;
    let _e205 = facing;
    if ((_e202 < 1.6f) && (_e205 > 0f)) {
        {
            let _e211 = off;
            let _e212 = core;
            let _e214 = sq((_e211 / _e212));
            mu = sqrt(max(0f, (1f - _e214)));
            let _e219 = impact;
            let _e220 = core;
            let _e223 = mu;
            let _e224 = light;
            n = ((_e219 / vec3(_e220)) - (_e223 * _e224));
            let _e228 = n;
            q_4 = (_e228 * 16f);
            let _e232 = time;
            t = (_e232 * 0.039f);
            let _e236 = q_4;
            let _e238 = q_4;
            let _e241 = t;
            let _e244 = noise3_(((_e238 * 0.36f) + vec3(_e241)));
            let _e248 = noise3_((_e236 + vec3((1.1f * _e244))));
            cells_2 = _e248;
            let _e250 = q_4;
            let _e253 = cells_2;
            let _e256 = t;
            let _e261 = noise3_((((_e250 * 0.63f) + vec3(_e253)) + vec3((_e256 * 0.17f))));
            swells = _e261;
            let _e263 = q_4;
            let _e266 = cells_2;
            let _e271 = t;
            let _e276 = noise3_((((_e263 * 3.4f) + vec3((_e266 * 2.7f))) + vec3((_e271 * 0.38f))));
            patches = _e276;
            let _e278 = q_4;
            let _e281 = patches;
            let _e286 = t;
            let _e289 = noise3_((((_e278 * 14f) + vec3((_e281 * 2.6f))) + vec3(_e286)));
            bubbles = _e289;
            let _e293 = swells;
            let _e296 = cells_2;
            spots = smoothstep(0.72f, 0.89f, ((_e293 * 0.69f) + (_e296 * 0.31f)));
            let _e304 = mu;
            let _e309 = swells;
            let _e313 = patches;
            let _e317 = bubbles;
            let _e321 = spots;
            limb = ((0.55f + (0.45f * _e304)) * ((((0.55f + (0.26f * _e309)) + (0.34f * _e313)) + (0.24f * _e317)) - (0.5f * _e321)));
            let _e328 = width;
            let _e331 = width;
            let _e333 = r_1;
            cap = (1f - smoothstep((1f - _e328), (1f + _e331), _e333));
            let _e340 = radius_1;
            far = (1f - smoothstep(0.025f, 0.16f, _e340));
            let _e344 = tone_1;
            let _e353 = mu;
            let _e358 = limb;
            color = (mix((_e344 * 0.8f), vec3<f32>(1f, 0.97f, 0.91f), vec3((0.22f + (0.24f * _e353)))) * _e358);
            let _e361 = color;
            let _e362 = tone_1;
            let _e364 = swells;
            let _e366 = swells;
            let _e369 = patches;
            color = (_e361 + (_e362 * (((0.55f * _e364) * _e366) + (0.09f * _e369))));
            let _e374 = result;
            let _e375 = color;
            let _e376 = tone_1;
            let _e377 = far;
            let _e382 = cap;
            result = mix(_e374, (_e375 + ((_e376 * _e377) * 1.5f)), vec3(_e382));
            let _e385 = g;
            let _e388 = r_1;
            let _e391 = t;
            let _e396 = fbm(vec2<f32>((_e385 * 40f), ((_e388 * 9f) - (_e391 * 1.3f))));
            flare = _e396;
            let _e398 = r_1;
            let _e406 = flare;
            let _e413 = flare;
            let _e415 = flare;
            streamer = (exp((-(abs((_e398 - 1f))) * mix(20f, 100f, (1f - _e406)))) * (0.2f + ((1.28f * _e413) * _e415)));
            let _e420 = result;
            let _e421 = tone_1;
            let _e422 = streamer;
            let _e424 = energy_3;
            result = (_e420 + ((_e421 * _e422) * _e424));
        }
    }
    let _e427 = r_1;
    if (_e427 > 1f) {
        {
            let _e430 = g;
            let _e433 = time;
            let _e436 = r_1;
            let _e442 = nz(vec2<f32>((_e430 * 41f), ((_e433 * 0.01f) + (sqrt(_e436) * 0.33f))));
            ray = _e442;
            let _e444 = result;
            let _e445 = tone_1;
            let _e448 = ray;
            let _e450 = ray;
            let _e456 = r_1;
            result = (_e444 + ((_e445 * (0.136f + ((0.38f * _e448) * _e450))) * exp((-4.8f * (_e456 - 1f)))));
        }
    }
    let _e463 = impact;
    let _e464 = uRight;
    let _e466 = impact;
    let _e467 = uUp;
    b = vec2<f32>(dot(_e463, _e464), dot(_e466, _e467));
    let _e474 = radius_1;
    far_1 = (1f - smoothstep(0.028f, 0.12f, _e474));
    let _e478 = b;
    let _e484 = b;
    let _e492 = b;
    let _e498 = b;
    bloom = (exp(((-(abs(_e478.y)) * 435f) - (abs(_e484.x) * 7f))) + (0.32f * exp(((-(abs(_e492.y)) * 95f) - (abs(_e498.x) * 6f)))));
    let _e508 = result;
    let _e509 = tone_1;
    let _e510 = energy_3;
    let _e512 = far_1;
    let _e515 = bloom;
    let _e518 = b;
    let _e524 = b;
    result = (_e508 + (((_e509 * _e510) * _e512) * ((0.47f * _e515) + (0.18f * exp(((-(abs(_e518.x)) * 490f) - (abs(_e524.y) * 30f)))))));
    let _e535 = result;
    return _e535;
}

fn aroundY(p_12: vec3<f32>, a_6: f32) -> vec3<f32> {
    var p_13: vec3<f32>;
    var a_7: f32;
    var c_1: f32;
    var s_1: f32;

    p_13 = p_12;
    a_7 = a_6;
    let _e75 = a_7;
    c_1 = cos(_e75);
    let _e78 = a_7;
    s_1 = sin(_e78);
    let _e81 = c_1;
    let _e82 = p_13;
    let _e85 = s_1;
    let _e86 = p_13;
    let _e90 = p_13;
    let _e92 = c_1;
    let _e93 = p_13;
    let _e96 = s_1;
    let _e97 = p_13;
    return vec3<f32>(((_e81 * _e82.x) + (_e85 * _e86.z)), _e90.y, ((_e92 * _e93.z) - (_e96 * _e97.x)));
}

fn emitKerr(radius_2: f32, azimuth: f32, shift: f32) -> vec4<f32> {
    var radius_3: f32;
    var azimuth_1: f32;
    var shift_1: f32;
    var r_2: f32;
    var edge: f32;
    var l: f32;
    var drive: f32;
    var ft: f32;
    var seed: vec2<f32>;
    var perturb: f32;
    var ring: f32;
    var phase: f32;
    var p0_: f32;
    var p1_: f32;
    var t0_: vec2<f32>;
    var t1_: vec2<f32>;
    var blend: f32;
    var lane: f32;
    var spiral: f32;
    var wisps: f32;
    var thread: f32;
    var bands: f32;
    var body: f32;
    var peak: f32;
    var intensity: f32;
    var brightness_1: f32;
    var color_1: f32;
    var cold: vec3<f32> = vec3<f32>(0.24f, 0.062f, 0.17f);
    var mid: vec3<f32> = vec3<f32>(0.86f, 0.43f, 0.42f);
    var hot: vec3<f32> = vec3<f32>(0.83f, 1.44f, 2.1f);
    var rgb: vec3<f32>;
    var alpha: f32;

    radius_3 = radius_2;
    azimuth_1 = azimuth;
    shift_1 = shift;
    let _e77 = radius_3;
    let _e78 = kEdge;
    r_2 = (_e77 / _e78);
    let _e83 = r_2;
    let _e88 = r_2;
    edge = (smoothstep(0.998f, 1.08f, _e83) * (1f - smoothstep(8f, 30f, _e88)));
    let _e93 = edge;
    if (_e93 < 0.0005f) {
        return vec4(0f);
    }
    let _e99 = r_2;
    l = log(max(0.84f, _e99));
    let _e104 = radius_3;
    let _e107 = kSpin;
    drive = (24f / (pow(_e104, 1.5f) + _e107));
    let _e111 = kCycle;
    ft = (_e111 * 0.079f);
    let _e115 = azimuth_1;
    let _e117 = azimuth_1;
    seed = vec2<f32>(cos(_e115), sin(_e117));
    let _e121 = seed;
    let _e124 = l;
    let _e130 = kCycle;
    let _e137 = fbm((((_e121 * 2.7f) + vec2((_e124 * 4.6f))) + vec2((0.34f * sin((_e130 * 0.15f))))));
    perturb = _e137;
    let _e139 = l;
    let _e143 = perturb;
    let _e147 = azimuth_1;
    let _e151 = l;
    ring = (((_e139 * 9.85f) + (0.22f * _e143)) + (0.063f * cos(((_e147 * 2f) + (3.81f * _e151)))));
    let _e158 = azimuth_1;
    let _e160 = l;
    phase = (_e158 + (2.6f * _e160));
    let _e164 = phase;
    let _e165 = ft;
    let _e167 = drive;
    p0_ = (_e164 + (fract(_e165) * _e167));
    let _e171 = phase;
    let _e172 = ft;
    let _e176 = drive;
    p1_ = (_e171 + (fract((_e172 + 0.5f)) * _e176));
    let _e180 = p0_;
    let _e182 = p0_;
    t0_ = vec2<f32>(cos(_e180), sin(_e182));
    let _e186 = p1_;
    let _e188 = p1_;
    t1_ = vec2<f32>(cos(_e186), sin(_e188));
    let _e195 = ft;
    blend = smoothstep(0f, 1f, abs(((2f * fract(_e195)) - 1f)));
    let _e203 = t0_;
    let _e209 = ring;
    let _e214 = fbm(((_e203 * vec2<f32>(4f, 1.4f)) + vec2<f32>(1f, (_e209 * 1.14f))));
    let _e215 = t1_;
    let _e221 = ring;
    let _e226 = fbm(((_e215 * vec2<f32>(4f, 1.4f)) + vec2<f32>(1f, (_e221 * 1.14f))));
    let _e227 = blend;
    lane = mix(_e214, _e226, _e227);
    let _e230 = t0_;
    let _e234 = ring;
    let _e237 = lane;
    let _e243 = fbm(((_e230 * 14f) + vec2<f32>(2f, ((_e234 * 9f) + (_e237 * 6f)))));
    let _e244 = t1_;
    let _e248 = ring;
    let _e251 = lane;
    let _e257 = fbm(((_e244 * 14f) + vec2<f32>(2f, ((_e248 * 9f) + (_e251 * 6f)))));
    let _e258 = blend;
    spiral = mix(_e243, _e257, _e258);
    let _e261 = seed;
    let _e264 = spiral;
    let _e267 = l;
    let _e272 = ring;
    let _e274 = lane;
    let _e280 = fbm(((_e261 * 43f) + vec2<f32>(((_e264 * 1.6f) + (_e267 * 83f)), ((59f * _e272) + (_e274 * 12f)))));
    wisps = _e280;
    let _e284 = ring;
    let _e287 = lane;
    let _e292 = spiral;
    let _e296 = wisps;
    thread = (0.5f + (0.5f * cos(((((_e284 * 16f) + (_e287 * 3f)) + (4f * _e292)) + (0.8f * _e296)))));
    let _e304 = ring;
    let _e307 = ring;
    let _e310 = azimuth_1;
    let _e315 = fbm(vec2<f32>((0.63f * _e304), ((9f * _e307) + (0.5f * sin(_e310)))));
    bands = _e315;
    let _e318 = lane;
    let _e322 = spiral;
    let _e327 = wisps;
    let _e333 = thread;
    let _e339 = bands;
    let _e344 = sat((((((0.09f + (_e318 * 0.64f)) + (_e322 * 0.61f)) + (0.38f * (_e327 - 0.5f))) + (0.19f * (_e333 - 0.5f))) + (0.43f * (_e339 - 0.48f))));
    body = _e344;
    let _e348 = r_2;
    let _e355 = r_2;
    peak = ((pow(max(0f, (1.55f / _e348)), 3f) * max(0f, (1f - inverseSqrt(_e355)))) * 5.2f);
    let _e363 = shift_1;
    intensity = clamp(_e363, 0.03f, 3f);
    let _e369 = peak;
    let _e370 = intensity;
    let _e372 = intensity;
    let _e374 = intensity;
    let _e381 = body;
    let _e383 = body;
    let _e387 = spiral;
    brightness_1 = (pow(max(0f, (((_e369 * _e370) * _e372) * _e374)), 0.41f) * ((0.27f + ((0.91f * _e381) * _e383)) + (0.48f * _e387)));
    let _e393 = peak;
    let _e397 = intensity;
    let _e401 = body;
    color_1 = ((pow(max(0f, _e393), 0.25f) * _e397) * (0.67f + (0.55f * _e401)));
    let _e421 = cold;
    let _e422 = mid;
    let _e425 = color_1;
    rgb = mix(_e421, _e422, vec3(smoothstep(0.08f, 0.57f, _e425)));
    let _e430 = rgb;
    let _e431 = hot;
    let _e434 = color_1;
    rgb = mix(_e430, _e431, vec3(smoothstep(0.48f, 1.27f, _e434)));
    let _e438 = rgb;
    let _e445 = color_1;
    rgb = mix(_e438, vec3<f32>(1.64f, 1.85f, 2.24f), vec3(smoothstep(1.38f, 2.22f, _e445)));
    let _e449 = edge;
    let _e452 = body;
    let _e463 = r_2;
    alpha = ((_e449 * clamp((0.24f + (1.02f * _e452)), 0.18f, 0.99f)) * (1f - (0.7f * smoothstep(5f, 25f, _e463))));
    let _e469 = rgb;
    let _e470 = brightness_1;
    let _e471 = (_e469 * _e470);
    let _e472 = alpha;
    return vec4<f32>(_e471.x, _e471.y, _e471.z, _e472);
}

fn radialAcceleration(u: f32, coeff: vec3<f32>) -> f32 {
    var u_1: f32;
    var coeff_1: vec3<f32>;

    u_1 = u;
    coeff_1 = coeff;
    let _e75 = u_1;
    let _e76 = coeff_1;
    let _e78 = u_1;
    let _e79 = coeff_1;
    let _e81 = u_1;
    let _e82 = coeff_1;
    return (_e75 * (_e76.x + (_e78 * (_e79.y + (_e81 * _e82.z)))));
}

fn omegaK(u_2: f32, a_8: f32, l_1: f32) -> f32 {
    var u_3: f32;
    var a_9: f32;
    var l_2: f32;

    u_3 = u_2;
    a_9 = a_8;
    l_2 = l_1;
    let _e77 = a_9;
    let _e79 = u_3;
    let _e82 = a_9;
    let _e83 = l_2;
    let _e85 = u_3;
    let _e91 = u_3;
    let _e94 = a_9;
    let _e95 = a_9;
    let _e97 = u_3;
    let _e99 = u_3;
    return (((-(_e77) * _e79) * (2f - ((_e82 * _e83) * _e85))) / max(((1f - (2f * _e91)) + (((_e94 * _e95) * _e97) * _e99)), 0.00001f));
}

fn blackHole(ray_1: vec3<f32>) -> vec3<f32> {
    var ray_2: vec3<f32>;
    var axis: vec3<f32> = vec3<f32>(0f, 1f, 0f);
    var n_1: vec3<f32>;
    var a_10: f32;
    var aa: f32;
    var r_3: f32;
    var u_4: f32;
    var s_2: f32;
    var phi: vec3<f32>;
    var north: vec3<f32>;
    var sigma: f32;
    var delta: f32;
    var big: f32;
    var el: f32;
    var E: f32;
    var pn: f32;
    var pe: f32;
    var w: vec3<f32>;
    var lambda: f32;
    var q_5: f32;
    var b2_: f32;
    var limit: f32;
    var coeff_2: vec3<f32>;
    var du: f32;
    var h: f32;
    var drag: f32 = 0f;
    var escape: bool = false;
    var swept: f32 = 0f;
    var lit: vec3<f32> = vec3(0f);
    var transparency: f32 = 1f;
    var hits: i32 = 0i;
    var i_1: i32 = 0i;
    var a1_: f32;
    var um: f32;
    var a2_: f32;
    var endU: f32;
    var a3_: f32;
    var nxt: f32;
    var local_3: f32;
    var local_4: f32;
    var frac: f32;
    var dt: f32;
    var stop: f32;
    var prev: f32;
    var start: vec3<f32>;
    var speed: f32;
    var arc: f32;
    var cosx: f32;
    var sinx: f32;
    var t_1: f32;
    var distance_: f32;
    var outpos: vec3<f32>;
    var az: f32;
    var wphi: f32;
    var g_1: f32;
    var disk: vec4<f32>;
    var bg_1: vec3<f32> = vec3<f32>(0.0005f, 0.001f, 0.002f);
    var d_3: vec3<f32>;
    var loops: f32;

    ray_2 = ray_1;
    let _e78 = starOne;
    n_1 = -(_e78.xyz);
    let _e82 = kSpin;
    a_10 = _e82;
    let _e84 = a_10;
    let _e85 = a_10;
    aa = (_e84 * _e85);
    let _e90 = starOne;
    r_3 = (2f / max(0.000000001f, _e90.w));
    let _e96 = r_3;
    u_4 = (1f / _e96);
    let _e100 = n_1;
    s_2 = max(0.0000001f, length(_e100.xz));
    let _e105 = axis;
    let _e106 = n_1;
    let _e108 = s_2;
    phi = (cross(_e105, _e106) / vec3(_e108));
    let _e112 = s_2;
    if (_e112 < 0.00001f) {
        phi = vec3<f32>(0f, 0f, -1f);
    }
    let _e120 = n_1;
    let _e121 = phi;
    north = cross(_e120, _e121);
    let _e124 = r_3;
    let _e125 = r_3;
    let _e127 = aa;
    let _e128 = n_1;
    let _e131 = n_1;
    sigma = ((_e124 * _e125) + ((_e127 * _e128.y) * _e131.y));
    let _e136 = r_3;
    let _e137 = r_3;
    let _e140 = r_3;
    let _e143 = aa;
    delta = (((_e136 * _e137) - (2f * _e140)) + _e143);
    let _e146 = r_3;
    let _e147 = r_3;
    let _e149 = aa;
    let _e151 = sq(((_e146 * _e147) + _e149));
    let _e152 = aa;
    let _e153 = delta;
    let _e155 = s_2;
    let _e157 = s_2;
    big = (_e151 - (((_e152 * _e153) * _e155) * _e157));
    let _e161 = ray_2;
    let _e162 = phi;
    let _e164 = big;
    let _e165 = sigma;
    el = (dot(_e161, _e162) * sqrt((_e164 / _e165)));
    let _e170 = sigma;
    let _e171 = delta;
    let _e173 = big;
    let _e177 = a_10;
    let _e179 = r_3;
    let _e181 = s_2;
    let _e183 = el;
    let _e185 = big;
    E = (sqrt(((_e170 * _e171) / _e173)) - (((((2f * _e177) * _e179) * _e181) * _e183) / _e185));
    let _e189 = ray_2;
    let _e190 = north;
    let _e192 = sigma;
    let _e195 = E;
    pn = ((dot(_e189, _e190) * sqrt(_e192)) / _e195);
    let _e198 = el;
    let _e199 = E;
    pe = (_e198 / _e199);
    let _e202 = pn;
    let _e203 = north;
    let _e205 = pe;
    let _e206 = phi;
    w = ((_e202 * _e203) + (_e205 * _e206));
    let _e210 = s_2;
    let _e212 = pe;
    lambda = (-(_e210) * _e212);
    let _e215 = pn;
    let _e216 = pn;
    let _e218 = n_1;
    let _e220 = n_1;
    let _e223 = pe;
    let _e224 = pe;
    let _e226 = aa;
    q_5 = ((_e215 * _e216) + ((_e218.y * _e220.y) * ((_e223 * _e224) - _e226)));
    let _e231 = lambda;
    let _e232 = lambda;
    let _e234 = q_5;
    let _e236 = aa;
    b2_ = (((_e231 * _e232) + _e234) - _e236);
    let _e242 = aa;
    limit = (1f / (1f + sqrt((1f - _e242))));
    let _e248 = b2_;
    let _e251 = lambda;
    let _e252 = a_10;
    let _e254 = sq((_e251 - _e252));
    let _e255 = q_5;
    let _e260 = aa;
    let _e262 = q_5;
    coeff_2 = vec3<f32>(-(_e248), (3f * (_e254 + _e255)), ((-2f * _e260) * _e262));
    let _e266 = sigma;
    let _e267 = delta;
    let _e271 = ray_2;
    let _e272 = n_1;
    let _e275 = r_3;
    let _e276 = r_3;
    let _e278 = E;
    du = ((-(sqrt((_e266 * _e267))) * dot(_e271, _e272)) / ((_e275 * _e276) * _e278));
    let _e282 = kStep;
    let _e285 = b2_;
    let _e288 = aa;
    h = (_e282 / max(1.7f, sqrt((max(0f, _e285) + (2f * _e288)))));
    loop {
        let _e310 = i_1;
        if !((_e310 < 152i)) {
            break;
        }
        {
            let _e317 = u_4;
            let _e318 = coeff_2;
            let _e319 = radialAcceleration(_e317, _e318);
            a1_ = _e319;
            let _e321 = u_4;
            let _e323 = h;
            let _e325 = du;
            let _e329 = h;
            let _e331 = h;
            let _e333 = a1_;
            um = ((_e321 + ((0.5f * _e323) * _e325)) + (((0.125f * _e329) * _e331) * _e333));
            let _e337 = um;
            let _e338 = coeff_2;
            let _e339 = radialAcceleration(_e337, _e338);
            a2_ = _e339;
            let _e341 = u_4;
            let _e342 = h;
            let _e343 = du;
            let _e347 = h;
            let _e349 = h;
            let _e351 = a2_;
            endU = ((_e341 + (_e342 * _e343)) + (((0.5f * _e347) * _e349) * _e351));
            let _e355 = endU;
            let _e356 = coeff_2;
            let _e357 = radialAcceleration(_e355, _e356);
            a3_ = _e357;
            let _e359 = u_4;
            let _e360 = h;
            let _e361 = du;
            let _e364 = h;
            let _e365 = h;
            let _e367 = a1_;
            let _e369 = a2_;
            nxt = ((_e359 + (_e360 * _e361)) + (((_e364 * _e365) * (_e367 + (2f * _e369))) / 6f));
            let _e377 = du;
            let _e378 = h;
            let _e379 = a1_;
            let _e381 = a2_;
            let _e384 = a3_;
            du = (_e377 + ((_e378 * ((_e379 + (4f * _e381)) + _e384)) / 6f));
            let _e390 = nxt;
            let _e391 = limit;
            if (_e390 >= _e391) {
                let _e393 = limit;
                let _e394 = u_4;
                let _e396 = nxt;
                let _e397 = u_4;
                local_4 = ((_e393 - _e394) / (_e396 - _e397));
            } else {
                let _e400 = nxt;
                if (_e400 <= 0f) {
                    let _e403 = u_4;
                    let _e404 = u_4;
                    let _e405 = nxt;
                    local_3 = (_e403 / (_e404 - _e405));
                } else {
                    local_3 = 1f;
                }
                let _e410 = local_3;
                local_4 = _e410;
            }
            let _e412 = local_4;
            frac = _e412;
            let _e414 = h;
            let _e415 = frac;
            dt = (_e414 * _e415);
            let _e418 = nxt;
            let _e420 = limit;
            stop = clamp(_e418, 0f, (_e420 * 0.99999f));
            let _e425 = drag;
            prev = _e425;
            let _e427 = drag;
            let _e428 = dt;
            let _e429 = u_4;
            let _e430 = a_10;
            let _e431 = lambda;
            let _e432 = omegaK(_e429, _e430, _e431);
            let _e435 = u_4;
            let _e436 = stop;
            let _e439 = a_10;
            let _e440 = lambda;
            let _e441 = omegaK((0.5f * (_e435 + _e436)), _e439, _e440);
            let _e444 = stop;
            let _e445 = a_10;
            let _e446 = lambda;
            let _e447 = omegaK(_e444, _e445, _e446);
            drag = (_e427 + ((_e428 * ((_e432 + (4f * _e441)) + _e447)) / 6f));
            let _e453 = n_1;
            start = _e453;
            let _e455 = w;
            let _e457 = dt;
            let _e459 = aa;
            let _e461 = n_1;
            let _e464 = axis;
            let _e465 = n_1;
            let _e466 = n_1;
            w = (_e455 + ((((0.5f * _e457) * _e459) * _e461.y) * (_e464 - (_e465 * _e466.y))));
            let _e472 = w;
            speed = length(_e472);
            let _e475 = speed;
            let _e476 = dt;
            arc = (_e475 * _e476);
            let _e479 = arc;
            cosx = cos(_e479);
            let _e482 = arc;
            sinx = sin(_e482);
            let _e485 = n_1;
            let _e486 = cosx;
            let _e488 = w;
            let _e489 = sinx;
            let _e490 = speed;
            n_1 = normalize(((_e485 * _e486) + (_e488 * (_e489 / max(_e490, 0.000000000000001f)))));
            let _e497 = w;
            let _e498 = cosx;
            let _e500 = start;
            let _e501 = speed;
            let _e502 = sinx;
            w = ((_e497 * _e498) - (_e500 * (_e501 * _e502)));
            let _e506 = w;
            let _e508 = dt;
            let _e510 = aa;
            let _e512 = n_1;
            let _e515 = axis;
            let _e516 = n_1;
            let _e517 = n_1;
            w = (_e506 + ((((0.5f * _e508) * _e510) * _e512.y) * (_e515 - (_e516 * _e517.y))));
            let _e523 = swept;
            let _e524 = arc;
            swept = (_e523 + _e524);
            let _e526 = start;
            let _e528 = n_1;
            let _e533 = hits;
            if (((_e526.y * _e528.y) < 0f) && (_e533 < 4i)) {
                {
                    let _e537 = start;
                    let _e539 = start;
                    let _e541 = n_1;
                    t_1 = (_e537.y / (_e539.y - _e541.y));
                    let _e548 = u_4;
                    let _e549 = stop;
                    let _e550 = t_1;
                    distance_ = (1f / max(0.000001f, mix(_e548, _e549, _e550)));
                    let _e555 = distance_;
                    let _e556 = kEdge;
                    let _e558 = distance_;
                    let _e560 = kEdge;
                    if ((_e555 > _e556) && (_e558 < (30f * _e560))) {
                        {
                            let _e564 = start;
                            let _e565 = n_1;
                            let _e566 = t_1;
                            outpos = mix(_e564, _e565, vec3(_e566));
                            let _e570 = outpos;
                            let _e572 = outpos;
                            let _e575 = prev;
                            let _e576 = drag;
                            let _e577 = t_1;
                            az = (atan2(_e570.z, _e572.x) - mix(_e575, _e576, _e577));
                            let _e581 = distance_;
                            let _e582 = distance_;
                            let _e584 = distance_;
                            wphi = inverseSqrt(((_e581 * _e582) * _e584));
                            let _e591 = distance_;
                            let _e595 = a_10;
                            let _e597 = wphi;
                            let _e602 = E;
                            let _e605 = a_10;
                            let _e606 = lambda;
                            let _e608 = wphi;
                            g_1 = (sqrt(max(0f, ((1f - (3f / _e591)) + ((2f * _e595) * _e597)))) / (_e602 * max(0.00001f, (1f + ((_e605 - _e606) * _e608)))));
                            let _e615 = distance_;
                            let _e616 = az;
                            let _e617 = g_1;
                            let _e618 = emitKerr(_e615, _e616, _e617);
                            disk = _e618;
                            let _e620 = lit;
                            let _e621 = transparency;
                            let _e622 = disk;
                            let _e625 = disk;
                            lit = (_e620 + ((_e621 * _e622.xyz) * _e625.w));
                            let _e629 = transparency;
                            let _e631 = disk;
                            transparency = (_e629 * (1f - _e631.w));
                            let _e635 = hits;
                            hits = (_e635 + 1i);
                        }
                    }
                }
            }
            let _e638 = nxt;
            u_4 = _e638;
            let _e639 = u_4;
            let _e640 = limit;
            let _e642 = transparency;
            if ((_e639 >= _e640) || (_e642 < 0.009f)) {
                break;
            }
            let _e646 = u_4;
            if (_e646 <= 0f) {
                {
                    escape = true;
                    break;
                }
            }
        }
        continuing {
            let _e314 = i_1;
            i_1 = (_e314 + 1i);
        }
    }
    let _e655 = n_1;
    let _e656 = drag;
    let _e657 = aroundY(_e655, _e656);
    d_3 = _e657;
    let _e659 = escape;
    if _e659 {
        {
            let _e660 = d_3;
            let _e661 = sky(_e660);
            bg_1 = _e661;
            let _e662 = bg_1;
            let _e667 = d_3;
            let _e672 = d_3;
            let _e676 = fbm((_e672.zy * 3.5f));
            let _e680 = fbm(((_e667.xy * 6f) + vec2((1.9f * _e676))));
            let _e681 = sq(_e680);
            bg_1 = (_e662 + (vec3<f32>(0.057f, 0.092f, 0.183f) * _e681));
            let _e684 = bg_1;
            let _e686 = E;
            let _e687 = E;
            bg_1 = (_e684 * clamp((1f / (_e686 * _e687)), 0.45f, 3f));
        }
    }
    let _e696 = swept;
    loops = smoothstep(5.2f, 12f, _e696);
    let _e699 = lit;
    let _e706 = transparency;
    let _e710 = loops;
    lit = (_e699 + ((vec3<f32>(0.81f, 0.55f, 0.31f) * (0.14f + (0.24f * _e706))) * _e710));
    let _e713 = lit;
    let _e714 = transparency;
    let _e715 = bg_1;
    return (_e713 + (_e714 * _e715));
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var shift_2: f32 = 1f;
    var deflection: vec3<f32> = vec3(0f);
    var b2_1: f32;
    var g_2: f32;
    var cosine: f32;
    var bg_2: vec3<f32>;
    var k: f32;
    var local_5: vec3<f32>;
    var tone_2: vec3<f32>;

    let _e71 = vRay_1;
    rd_2 = normalize(_e71);
    let _e79 = localBeta;
    let _e80 = localBeta;
    b2_1 = dot(_e79, _e80);
    let _e83 = b2_1;
    if (_e83 >= 0.00000000000000000001f) {
        {
            let _e88 = b2_1;
            g_2 = inverseSqrt(max(0.000001f, (1f - _e88)));
            let _e93 = rd_2;
            let _e94 = localBeta;
            cosine = dot(_e93, _e94);
            let _e97 = g_2;
            let _e98 = g_2;
            let _e99 = cosine;
            let _e101 = g_2;
            let _e108 = localBeta;
            deflection = ((_e97 * (((_e98 * _e99) / (_e101 + 1f)) - 1f)) * _e108);
            let _e110 = rd_2;
            let _e111 = deflection;
            rd_2 = normalize((_e110 + _e111));
            let _e115 = g_2;
            let _e117 = cosine;
            shift_2 = (1f / (_e115 * (1f - _e117)));
        }
    }
    let _e122 = rd_2;
    let _e123 = blackHole(_e122);
    bg_2 = _e123;
    let _e124 = bg_2;
    let _e125 = lum;
    bg_2 = (_e124 * _e125);
    let _e127 = b2_1;
    if (_e127 > 0.000000000001f) {
        {
            let _e130 = shift_2;
            k = clamp(log2(_e130), -1f, 1f);
            let _e137 = k;
            if (_e137 > 0f) {
                let _e142 = k;
                let _e147 = k;
                let _e152 = k;
                local_5 = vec3<f32>((1f - (0.55f * _e142)), (1f - (0.09f * _e147)), (1f + (0.33f * _e152)));
            } else {
                let _e158 = k;
                let _e163 = k;
                let _e168 = k;
                local_5 = vec3<f32>((1f - (0.31f * _e158)), (1f + (0.4f * _e163)), (1f + (0.84f * _e168)));
            }
            let _e173 = local_5;
            tone_2 = _e173;
            let _e175 = bg_2;
            let _e176 = tone_2;
            let _e177 = shift_2;
            bg_2 = (_e175 * (_e176 * clamp(pow(_e177, 1.35f), 0.12f, 3f)));
        }
    }
    let _e185 = bg_2;
    let _e192 = bg_2;
    let _e207 = bg_2;
    bg_2 = mix(_e185, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e192 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e207));
    let _e210 = bg_2;
    let _e211 = pv_fragCoord;
    let _e213 = hash(_e211.xy);
    let _e224 = clamp((_e210 + vec3(((_e213 - 0.5f) / 256f))), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e224.x, _e224.y, _e224.z, 1f);
    return;
}

fn main_1() {
    let _e71 = pv_uniforms;
    uRight = _e71.pv_uRight;
    let _e73 = pv_uniforms;
    uUp = _e73.pv_uUp;
    let _e75 = pv_uniforms;
    uLook = _e75.pv_uLook;
    let _e77 = pv_uniforms;
    uSize = _e77.pv_uSize;
    let _e79 = pv_uniforms;
    starOne = _e79.pv_starOne;
    let _e81 = pv_uniforms;
    starTwo = _e81.pv_starTwo;
    let _e83 = pv_uniforms;
    glareMask = _e83.pv_glareMask;
    let _e85 = pv_uniforms;
    starsTint = _e85.pv_starsTint;
    let _e87 = pv_uniforms;
    localBeta = _e87.pv_localBeta;
    let _e89 = pv_uniforms;
    time = _e89.pv_time;
    let _e91 = pv_uniforms;
    quiet = _e91.pv_quiet;
    let _e93 = pv_uniforms;
    scale_1 = _e93.pv_scale;
    let _e95 = pv_uniforms;
    lum = _e95.pv_lum;
    let _e97 = pv_uniforms;
    spin = _e97.pv_spin;
    let _e99 = pv_uniforms;
    kSpin = _e99.pv_kSpin;
    let _e101 = pv_uniforms;
    kEdge = _e101.pv_kEdge;
    let _e103 = pv_uniforms;
    kCycle = _e103.pv_kCycle;
    let _e105 = pv_uniforms;
    kStep = _e105.pv_kStep;
    let _e107 = pv_uniforms;
    gpuViewportSize = _e107.pv_gpuViewportSize;
    let _e110 = gl_FragCoord_1;
    let _e112 = gpuViewportSize;
    let _e114 = gl_FragCoord_1;
    let _e117 = gl_FragCoord_1;
    let _e118 = _e117.zw;
    pv_fragCoord = vec4<f32>(_e110.x, (_e112.y - _e114.y), _e118.x, _e118.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e108 = pv_fragColor;
    return FragmentOutput(_e108);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:156,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:164,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`kSpin`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`kEdge`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`kCycle`,type:`float`,count:1,array:!1,offset:196,stride:4,columns:1,rows:1,kind:`float`},{name:`kStep`,type:`float`,count:1,array:!1,offset:200,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:208,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:224,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};