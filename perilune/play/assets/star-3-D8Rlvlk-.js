var e={label:`star-3`,vertex:`struct PeriluneUniforms {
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
    pv_pulseOffset: vec3<f32>,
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

    let _e43 = position_1;
    let _e45 = uClip;
    let _e48 = uClip;
    p = ((_e43.xy * _e45.zw) + _e48.xy);
    let _e52 = p;
    vScreen = _e52;
    let _e53 = uLook;
    let _e54 = uRight;
    let _e55 = p;
    let _e58 = uSize;
    let _e62 = uUp;
    let _e63 = p;
    let _e66 = uSize;
    vRay = ((_e53 + ((_e54 * _e55.x) * _e58.x)) + ((_e62 * _e63.y) * _e66.y));
    let _e71 = p;
    gl_Position = vec4<f32>(_e71.x, _e71.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e44 = pv_uniforms;
    uRight = _e44.pv_uRight;
    let _e46 = pv_uniforms;
    uUp = _e46.pv_uUp;
    let _e48 = pv_uniforms;
    uLook = _e48.pv_uLook;
    let _e50 = pv_uniforms;
    uSize = _e50.pv_uSize;
    let _e52 = pv_uniforms;
    uClip = _e52.pv_uClip;
    pv_main();
    let _e55 = gl_Position;
    let _e57 = gl_Position;
    gl_Position.z = ((_e55.z + _e57.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e54 = vRay;
    let _e56 = vScreen;
    let _e58 = gl_Position;
    return VertexOutput(_e54, _e56, _e58);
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
    pv_pulseOffset: vec3<f32>,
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
var<private> pulseOffset: vec3<f32>;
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
    let _e61 = value_1;
    let _e62 = dpdy(_e61);
    return -(_e62);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e61 = value_3;
    let _e62 = dpdy(_e61);
    return -(_e62);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e61 = value_5;
    let _e62 = dpdy(_e61);
    return -(_e62);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e61 = value_7;
    let _e62 = dpdy(_e61);
    return -(_e62);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e64 = v_1;
    return clamp(_e64, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e64 = v_3;
    let _e65 = v_3;
    return (_e64 * _e65);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e64 = a_1;
    c = cos(_e64);
    let _e67 = a_1;
    s = sin(_e67);
    let _e70 = c;
    let _e71 = s;
    let _e72 = s;
    let _e74 = c;
    return mat2x2<f32>(vec2<f32>(_e70, _e71), vec2<f32>(-(_e72), _e74));
}

fn ortho(a_2: vec3<f32>) -> vec3<f32> {
    var a_3: vec3<f32>;
    var local: vec3<f32>;

    a_3 = a_2;
    let _e64 = a_3;
    let _e65 = a_3;
    if (abs(_e65.y) > 0.96f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e79 = local;
    return normalize(cross(_e64, _e79));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_4: vec3<f32>;

    p_1 = p;
    let _e64 = p_1;
    a_4 = fract((vec3<f32>(_e64.xyx) * 0.1031f));
    let _e71 = a_4;
    let _e72 = a_4;
    let _e73 = a_4;
    a_4 = (_e71 + vec3(dot(_e72, (_e73.yzx + vec3(33.33f)))));
    let _e81 = a_4;
    let _e83 = a_4;
    let _e86 = a_4;
    return fract(((_e81.x + _e83.y) * _e86.z));
}

fn nz(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e64 = p_3;
    let _e72 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e64 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e72.x;
}

fn n3_(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e64 = p_5;
    let _e72 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e64 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e72.xyz;
}

fn fbm(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var f: f32;

    p_7 = p_6;
    let _e74 = p_7;
    let _e75 = nz(_e74);
    f = (0.5f * _e75);
    let _e78 = r;
    let _e79 = p_7;
    p_7 = (_e78 * _e79);
    let _e81 = f;
    let _e83 = p_7;
    let _e84 = nz(_e83);
    f = (_e81 + (0.25f * _e84));
    let _e87 = r;
    let _e88 = p_7;
    p_7 = (_e87 * _e88);
    let _e90 = f;
    let _e92 = p_7;
    let _e93 = nz(_e92);
    f = (_e90 + (0.14f * _e93));
    let _e96 = r;
    let _e97 = p_7;
    p_7 = (_e96 * _e97);
    let _e99 = f;
    let _e101 = p_7;
    let _e102 = nz(_e101);
    f = (_e99 + (0.075f * _e102));
    let _e105 = f;
    let _e107 = r;
    let _e108 = p_7;
    let _e110 = nz((_e107 * _e108));
    return (_e105 + (0.035f * _e110));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_1: vec3<f32>;
    var i: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e64 = p_9;
    f_1 = fract(_e64);
    let _e67 = p_9;
    i = floor(_e67);
    let _e70 = f_1;
    let _e71 = f_1;
    let _e75 = f_1;
    f_1 = ((_e70 * _e71) * (vec3(3f) - (2f * _e75)));
    let _e80 = i;
    let _e82 = f_1;
    let _e88 = i;
    a_5 = ((_e80.xy + _e82.xy) + (vec2<f32>(37f, 17f) * _e88.z));
    let _e93 = a_5;
    let _e94 = nz(_e93);
    let _e95 = a_5;
    let _e100 = nz((_e95 + vec2<f32>(37f, 17f)));
    let _e101 = f_1;
    return mix(_e94, _e100, _e101.z);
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
    let _e74 = uv_1;
    let _e75 = cells_1;
    let _e78 = cells_1;
    p_10 = (_e74 * vec2<f32>((_e75 * 2f), _e78));
    let _e82 = p_10;
    let _e84 = n3_(floor(_e82));
    data = _e84;
    let _e86 = footprint_1;
    let _e87 = p_10;
    let _e92 = data;
    d = (_e86 * ((fract(_e87) - vec2(0.16f)) - (_e92.xy * 0.68f)));
    let _e99 = fp_1;
    let _e100 = cells_1;
    pixel = (_e99 * _e100);
    let _e103 = pixel;
    if false {
        local_1 = 0.002f;
    } else {
        local_1 = 0.000001f;
    }
    let _e112 = local_1;
    radius = clamp((_e103 * 0.86f), _e112, 0.091f);
    let _e116 = d;
    let _e117 = d;
    let _e119 = radius;
    let _e120 = radius;
    q = (dot(_e116, _e117) / (_e119 * _e120));
    let _e124 = cutoff_1;
    let _e126 = data;
    let _e132 = pixel;
    brightness = (smoothstep(_e124, 1f, _e126.z) * (1f - smoothstep(0.085f, 0.29f, _e132)));
    let _e145 = data;
    let _e149 = energy_1;
    let _e151 = brightness;
    let _e153 = q;
    let _e157 = q;
    return (((mix(vec3<f32>(0.54f, 0.72f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(_e145.x)) * _e149) * _e151) * (exp(-(_e153)) + (0.067f * exp((-(_e157) * 0.16f)))));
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
    let _e76 = q_2;
    let _e78 = pole_1;
    scale = (0.49f / (1f + (_e76.y * _e78)));
    let _e83 = q_2;
    let _e89 = scale;
    let _e91 = pole_1;
    uv_2 = (((_e83.xz * vec2<f32>(0.5f, 1f)) * _e89) + vec2((_e91 * 0.83f)));
    let _e97 = scale;
    let _e98 = pixel_2;
    size = (_e97 * _e98);
    let _e107 = uv_2;
    let _e108 = size;
    let _e112 = rich_1;
    let _e116 = shape;
    let _e117 = pinLight(_e107, _e108, 63f, (0.78f - (0.13f * _e112)), 1.36f, _e116);
    let _e118 = uv_2;
    let _e119 = size;
    let _e123 = rich_1;
    let _e127 = shape;
    let _e128 = pinLight(_e118, _e119, 197f, (0.74f - (0.25f * _e123)), 0.81f, _e127);
    let _e130 = uv_2;
    let _e131 = size;
    let _e135 = rich_1;
    let _e139 = shape;
    let _e140 = pinLight(_e130, _e131, 512f, (0.76f - (0.35f * _e135)), 0.46f, _e139);
    pins = ((_e117 + _e128) + _e140);
    let _e143 = size;
    if ((_e143 * 1493f) < 0.29f) {
        let _e148 = pins;
        let _e149 = uv_2;
        let _e150 = size;
        let _e154 = rich_1;
        let _e158 = shape;
        let _e159 = pinLight(_e149, _e150, 1493f, (0.74f - (0.23f * _e154)), 0.65f, _e158);
        pins = (_e148 + _e159);
    }
    let _e161 = size;
    if ((_e161 * 4471f) < 0.29f) {
        let _e166 = pins;
        let _e167 = uv_2;
        let _e168 = size;
        let _e172 = rich_1;
        let _e176 = shape;
        let _e177 = pinLight(_e167, _e168, 4471f, (0.76f - (0.19f * _e172)), 0.62f, _e176);
        pins = (_e166 + _e177);
    }
    let _e179 = size;
    if ((_e179 * 13417f) < 0.29f) {
        let _e184 = pins;
        let _e185 = uv_2;
        let _e186 = size;
        let _e190 = rich_1;
        let _e194 = shape;
        let _e195 = pinLight(_e185, _e186, 13417f, (0.77f - (0.17f * _e190)), 0.57f, _e194);
        pins = (_e184 + _e195);
    }
    let _e197 = size;
    if ((_e197 * 40253f) < 0.29f) {
        let _e202 = pins;
        let _e203 = uv_2;
        let _e204 = size;
        let _e208 = rich_1;
        let _e212 = shape;
        let _e213 = pinLight(_e203, _e204, 40253f, (0.77f - (0.17f * _e208)), 0.5f, _e212);
        pins = (_e202 + _e213);
    }
    let _e215 = size;
    if ((_e215 * 120757f) < 0.29f) {
        let _e220 = pins;
        let _e221 = uv_2;
        let _e222 = size;
        let _e226 = rich_1;
        let _e230 = shape;
        let _e231 = pinLight(_e221, _e222, 120757f, (0.79f - (0.17f * _e226)), 0.49f, _e230);
        pins = (_e220 + _e231);
    }
    let _e233 = pins;
    return _e233;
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
    let _e64 = d_2;
    q_3 = _e64;
    let _e66 = q_3;
    let _e74 = rot(2.218f);
    let _e75 = q_3;
    let _e77 = (_e74 * _e75.xz);
    q_3.x = _e77.x;
    q_3.z = _e77.y;
    let _e82 = q_3;
    let _e85 = rot(0.92f);
    let _e86 = q_3;
    let _e88 = (_e85 * _e86.xy);
    q_3.x = _e88.x;
    q_3.y = _e88.y;
    let _e94 = q_3;
    let _e96 = q_3;
    let _e102 = q_3;
    uv_3 = vec2<f32>((0.5f + (atan2(_e94.z, _e96.x) * invTau)), (0.5f + (asin(clamp(_e102.y, -1f, 1f)) / PI)));
    let _e113 = uv_3;
    let _e114 = dpdx(_e113);
    dx = _e114;
    let _e116 = uv_3;
    let _e117 = pv_dFdy_1(_e116);
    dy = _e117;
    let _e120 = dx;
    let _e122 = dx;
    dx.x = (_e120.x - round(_e122.x));
    let _e127 = dy;
    let _e129 = dy;
    dy.x = (_e127.x - round(_e129.x));
    let _e135 = uv_3;
    let _e136 = dx;
    let _e137 = dy;
    let _e138 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e135, _e136, _e137);
    dust = _e138.xyz;
    let _e147 = dust;
    let _e152 = starsTint;
    bg = (vec3<f32>(0.003f, 0.007f, 0.018f) + (max(vec3(0f), (_e147 - vec3(0.043f))) * _e152));
    let _e156 = q_3;
    let _e157 = dpdx(_e156);
    horizontal_2 = _e157;
    let _e159 = q_3;
    let _e160 = pv_dFdy_2(_e159);
    vertical_2 = _e160;
    let _e162 = horizontal_2;
    let _e164 = vertical_2;
    pixel_3 = max(length(_e162), length(_e164));
    let _e171 = q_3;
    polar = smoothstep(-0.17f, 0.17f, _e171.y);
    let _e175 = polar;
    if (_e175 > 0.001f) {
        let _e178 = bg;
        let _e179 = polar;
        let _e180 = q_3;
        let _e181 = horizontal_2;
        let _e182 = vertical_2;
        let _e183 = pixel_3;
        let _e185 = rich_2;
        let _e186 = fieldPins(_e180, _e181, _e182, _e183, 1f, _e185);
        bg = (_e178 + (_e179 * _e186));
    }
    let _e189 = polar;
    if (_e189 < 0.999f) {
        let _e192 = bg;
        let _e194 = polar;
        let _e196 = q_3;
        let _e197 = horizontal_2;
        let _e198 = vertical_2;
        let _e199 = pixel_3;
        let _e202 = rich_2;
        let _e203 = fieldPins(_e196, _e197, _e198, _e199, -1f, _e202);
        bg = (_e192 + ((1f - _e194) * _e203));
    }
    let _e206 = bg;
    return _e206;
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
    let _e70 = lamp_1;
    radius_1 = _e70.w;
    let _e73 = radius_1;
    if (_e73 <= 0f) {
        return vec3(0f);
    }
    let _e78 = lamp_1;
    light = _e78.xyz;
    let _e81 = rd_1;
    let _e82 = light;
    facing = dot(_e81, _e82);
    let _e85 = rd_1;
    let _e86 = facing;
    let _e87 = light;
    impact = (_e85 - (_e86 * _e87));
    let _e91 = impact;
    off = length(_e91);
    let _e94 = rd_1;
    let _e95 = light;
    dist = length((_e94 - _e95));
    let _e99 = radius_1;
    core = max(_e99, 0.0012f);
    let _e103 = core;
    if (_e103 > 0.22f) {
        let _e106 = facing;
        let _e113 = core;
        local_2 = (acos(clamp(_e106, -1f, 1f)) / asin(min(0.999999f, _e113)));
    } else {
        let _e117 = off;
        let _e118 = core;
        local_2 = (_e117 / _e118);
    }
    let _e121 = local_2;
    r_1 = _e121;
    let _e125 = r_1;
    let _e126 = fwidth(_e125);
    width = max(0.00001f, (0.5f * _e126));
    let _e130 = impact;
    let _e131 = uRight;
    let _e133 = impact;
    let _e134 = uUp;
    let _e137 = core;
    p_11 = (vec2<f32>(dot(_e130, _e131), dot(_e133, _e134)) / vec2(_e137));
    let _e141 = p_11;
    let _e143 = p_11;
    g = atan2(_e141.y, _e143.x);
    let _e147 = tone_1;
    let _e148 = energy_3;
    let _e151 = dist;
    let _e158 = dist;
    let _e166 = dist;
    result = ((_e147 * _e148) * (((0.19f * exp((-(_e151) * 6f))) + (0.45f * exp((-(_e158) * 17f)))) + (1.66f * exp((-(_e166) * 66f)))));
    let _e175 = result;
    let _e176 = tone_1;
    let _e177 = energy_3;
    let _e182 = dist;
    result = (_e175 + (((_e176 * _e177) * 0.106f) / vec3((0.115f + (_e182 * 7.9f)))));
    let _e189 = facing;
    if (_e189 <= 0f) {
        let _e192 = result;
        return _e192;
    }
    let _e193 = r_1;
    let _e196 = facing;
    if ((_e193 < 1.6f) && (_e196 > 0f)) {
        {
            let _e202 = off;
            let _e203 = core;
            let _e205 = sq((_e202 / _e203));
            mu = sqrt(max(0f, (1f - _e205)));
            let _e210 = impact;
            let _e211 = core;
            let _e214 = mu;
            let _e215 = light;
            n = ((_e210 / vec3(_e211)) - (_e214 * _e215));
            let _e219 = n;
            q_4 = (_e219 * 16f);
            let _e223 = time;
            t = (_e223 * 0.039f);
            let _e227 = q_4;
            let _e229 = q_4;
            let _e232 = t;
            let _e235 = noise3_(((_e229 * 0.36f) + vec3(_e232)));
            let _e239 = noise3_((_e227 + vec3((1.1f * _e235))));
            cells_2 = _e239;
            let _e241 = q_4;
            let _e244 = cells_2;
            let _e247 = t;
            let _e252 = noise3_((((_e241 * 0.63f) + vec3(_e244)) + vec3((_e247 * 0.17f))));
            swells = _e252;
            let _e254 = q_4;
            let _e257 = cells_2;
            let _e262 = t;
            let _e267 = noise3_((((_e254 * 3.4f) + vec3((_e257 * 2.7f))) + vec3((_e262 * 0.38f))));
            patches = _e267;
            let _e269 = q_4;
            let _e272 = patches;
            let _e277 = t;
            let _e280 = noise3_((((_e269 * 14f) + vec3((_e272 * 2.6f))) + vec3(_e277)));
            bubbles = _e280;
            let _e284 = swells;
            let _e287 = cells_2;
            spots = smoothstep(0.72f, 0.89f, ((_e284 * 0.69f) + (_e287 * 0.31f)));
            let _e295 = mu;
            let _e300 = swells;
            let _e304 = patches;
            let _e308 = bubbles;
            let _e312 = spots;
            limb = ((0.55f + (0.45f * _e295)) * ((((0.55f + (0.26f * _e300)) + (0.34f * _e304)) + (0.24f * _e308)) - (0.5f * _e312)));
            let _e319 = width;
            let _e322 = width;
            let _e324 = r_1;
            cap = (1f - smoothstep((1f - _e319), (1f + _e322), _e324));
            let _e331 = radius_1;
            far = (1f - smoothstep(0.025f, 0.16f, _e331));
            let _e335 = tone_1;
            let _e344 = mu;
            let _e349 = limb;
            color = (mix((_e335 * 0.8f), vec3<f32>(1f, 0.97f, 0.91f), vec3((0.22f + (0.24f * _e344)))) * _e349);
            let _e352 = color;
            let _e353 = tone_1;
            let _e355 = swells;
            let _e357 = swells;
            let _e360 = patches;
            color = (_e352 + (_e353 * (((0.55f * _e355) * _e357) + (0.09f * _e360))));
            let _e365 = result;
            let _e366 = color;
            let _e367 = tone_1;
            let _e368 = far;
            let _e373 = cap;
            result = mix(_e365, (_e366 + ((_e367 * _e368) * 1.5f)), vec3(_e373));
            let _e376 = g;
            let _e379 = r_1;
            let _e382 = t;
            let _e387 = fbm(vec2<f32>((_e376 * 40f), ((_e379 * 9f) - (_e382 * 1.3f))));
            flare = _e387;
            let _e389 = r_1;
            let _e397 = flare;
            let _e404 = flare;
            let _e406 = flare;
            streamer = (exp((-(abs((_e389 - 1f))) * mix(20f, 100f, (1f - _e397)))) * (0.2f + ((1.28f * _e404) * _e406)));
            let _e411 = result;
            let _e412 = tone_1;
            let _e413 = streamer;
            let _e415 = energy_3;
            result = (_e411 + ((_e412 * _e413) * _e415));
        }
    }
    let _e418 = r_1;
    if (_e418 > 1f) {
        {
            let _e421 = g;
            let _e424 = time;
            let _e427 = r_1;
            let _e433 = nz(vec2<f32>((_e421 * 41f), ((_e424 * 0.01f) + (sqrt(_e427) * 0.33f))));
            ray = _e433;
            let _e435 = result;
            let _e436 = tone_1;
            let _e439 = ray;
            let _e441 = ray;
            let _e447 = r_1;
            result = (_e435 + ((_e436 * (0.136f + ((0.38f * _e439) * _e441))) * exp((-4.8f * (_e447 - 1f)))));
        }
    }
    let _e454 = impact;
    let _e455 = uRight;
    let _e457 = impact;
    let _e458 = uUp;
    b = vec2<f32>(dot(_e454, _e455), dot(_e457, _e458));
    let _e465 = radius_1;
    far_1 = (1f - smoothstep(0.028f, 0.12f, _e465));
    let _e469 = b;
    let _e475 = b;
    let _e483 = b;
    let _e489 = b;
    bloom = (exp(((-(abs(_e469.y)) * 435f) - (abs(_e475.x) * 7f))) + (0.32f * exp(((-(abs(_e483.y)) * 95f) - (abs(_e489.x) * 6f)))));
    let _e499 = result;
    let _e500 = tone_1;
    let _e501 = energy_3;
    let _e503 = far_1;
    let _e506 = bloom;
    let _e509 = b;
    let _e515 = b;
    result = (_e499 + (((_e500 * _e501) * _e503) * ((0.47f * _e506) + (0.18f * exp(((-(abs(_e509.x)) * 490f) - (abs(_e515.y) * 30f)))))));
    let _e526 = result;
    return _e526;
}

fn pulsar(rd_2: vec3<f32>, bg_1: vec3<f32>, deflection: vec3<f32>) -> vec3<f32> {
    var rd_3: vec3<f32>;
    var bg_2: vec3<f32>;
    var deflection_1: vec3<f32>;
    var inv: f32;
    var aim: f32;
    var t_1: f32;
    var slope: vec2<f32>;
    var offset: vec3<f32>;
    var impact_1: vec3<f32>;
    var lens: f32;
    var scope: f32;
    var small: f32;
    var blue: vec3<f32> = vec3<f32>(0.31f, 0.75f, 1.35f);
    var flare_1: f32 = 0f;
    var halo: vec3<f32>;
    var th: f32;
    var glow: f32;
    var p_12: vec2<f32>;
    var dir: vec2<f32>;
    var screen: vec3<f32>;
    var r_2: f32;
    var side: vec3<f32>;
    var other: vec3<f32>;
    var phase: f32;
    var magnetic: vec3<f32>;
    var alpha: f32;
    var edge: f32;
    var reach: f32;
    var base: f32;
    var closest: vec3<f32>;
    var h: f32;
    var sideVec: vec3<f32>;
    var d_3: f32;
    var hollow: f32;
    var range: f32;
    var power: vec3<f32>;
    var b_1: f32;
    var l: f32;
    var ribbon: f32;
    var eq: f32;
    var w: f32;
    var p_13: vec2<f32>;
    var angle: f32;
    var curved: f32;
    var wind: f32;
    var ring: f32;
    var sweep: f32;
    var R: f32;
    var jitter: f32;
    var value_8: f32 = 0f;
    var hot: f32 = 0f;
    var j: i32 = 0i;
    var z: f32;
    var q_5: vec3<f32>;
    var len: f32;
    var n_1: vec3<f32>;
    var lat: f32;
    var path: f32;
    var a_6: f32;
    var ripple: f32;
    var plasma: f32;
    var emission: f32;
    var strength: f32;
    var radius_2: f32;
    var conic: f32;
    var flow: f32;
    var filament: f32;
    var strand: f32;
    var core_1: f32;
    var fan: f32;
    var brightness_1: f32;
    var jets: vec3<f32>;
    var mu_1: f32;
    var n_2: vec3<f32>;
    var soft: f32;
    var star_1: vec3<f32>;
    var spot: f32;

    rd_3 = rd_2;
    bg_2 = bg_1;
    deflection_1 = deflection;
    let _e68 = starOne;
    inv = max(_e68.w, 0.000000000001f);
    let _e73 = rd_3;
    let _e74 = starOne;
    aim = dot(_e73, _e74.xyz);
    let _e78 = aim;
    if (_e78 <= 0f) {
        let _e81 = bg_2;
        return _e81;
    }
    let _e82 = time;
    let _e84 = quiet;
    t_1 = (_e82 * (1f - _e84));
    let _e88 = vScreen_1;
    let _e89 = uSize;
    slope = (_e88 * _e89);
    let _e92 = pulseOffset;
    let _e93 = deflection_1;
    let _e95 = uRight;
    let _e96 = slope;
    let _e99 = uUp;
    let _e100 = slope;
    offset = ((_e92 + _e93) + ((_e95 * _e96.x) + (_e99 * _e100.y)));
    let _e106 = offset;
    let _e107 = rd_3;
    let _e108 = rd_3;
    let _e109 = offset;
    impact_1 = (_e106 - (_e107 * dot(_e108, _e109)));
    let _e115 = uSize;
    let _e117 = uSize;
    lens = clamp((2f * min(_e115.x, _e117.y)), 0.000001f, 1f);
    let _e128 = lens;
    scope = (1f - smoothstep(0.05f, 0.5f, _e128));
    let _e135 = scope;
    let _e139 = scope;
    let _e141 = inv;
    let _e142 = lens;
    small = (1f - smoothstep(mix(0.000001f, 0.0001f, _e135), mix(0.00009f, 0.00125f, _e139), (_e141 / _e142)));
    let _e154 = small;
    if (_e154 > 0.001f) {
        {
            let _e157 = impact_1;
            let _e158 = lens;
            halo = (_e157 / vec3(_e158));
            let _e162 = halo;
            let _e166 = aim;
            th = (length(_e162) * sqrt((2f / (1f + _e166))));
            let _e172 = th;
            let _e179 = th;
            let _e187 = th;
            glow = (((exp((-(_e172) * 9f)) * 0.33f) + (exp((-(_e179) * 69f)) * 2.7f)) + (exp((-(_e187) * 255f)) * 3f));
            let _e196 = halo;
            let _e197 = uRight;
            let _e199 = halo;
            let _e200 = uUp;
            p_12 = vec2<f32>(dot(_e196, _e197), dot(_e199, _e200));
            let _e204 = glow;
            let _e205 = p_12;
            let _e211 = p_12;
            glow = (_e204 + (exp(((-(abs(_e205.y)) * 520f) - (abs(_e211.x) * 6f))) * 0.56f));
            let _e221 = glow;
            let _e222 = p_12;
            let _e224 = p_12;
            let _e233 = p_12;
            glow = (_e221 + (exp(((-(abs((_e222.y + (_e224.x * 0.19f)))) * 230f) - (abs(_e233.x) * 12f))) * 0.3f));
            let _e243 = spin;
            let _e244 = uRight;
            let _e246 = spin;
            let _e247 = uUp;
            dir = normalize((vec2<f32>(dot(_e243, _e244), dot(_e246, _e247)) + vec2(0.00001f)));
            let _e255 = glow;
            let _e257 = dir;
            let _e259 = p_12;
            let _e262 = dir;
            let _e264 = p_12;
            let _e272 = th;
            glow = (_e255 + (0.88f * exp(((-(abs(((_e257.y * _e259.x) - (_e262.x * _e264.y)))) * 156f) - (_e272 * 12f)))));
            let _e279 = glow;
            let _e280 = small;
            flare_1 = (_e279 * _e280);
            let _e282 = small;
            if (_e282 >= 0.999f) {
                let _e285 = bg_2;
                let _e286 = blue;
                let _e287 = flare_1;
                return (_e285 + (_e286 * _e287));
            }
        }
    }
    let _e290 = impact_1;
    let _e291 = inv;
    screen = (_e290 / vec3(_e291));
    let _e295 = screen;
    r_2 = length(_e295);
    let _e298 = r_2;
    if (_e298 > 148f) {
        let _e301 = bg_2;
        let _e302 = blue;
        let _e303 = flare_1;
        return (_e301 + (_e302 * _e303));
    }
    let _e306 = spin;
    let _e307 = ortho(_e306);
    side = _e307;
    let _e309 = side;
    let _e310 = spin;
    other = cross(_e309, _e310);
    let _e313 = t_1;
    phase = ((_e313 * 0.64f) + 0.89f);
    let _e319 = spin;
    let _e321 = side;
    let _e322 = phase;
    let _e325 = other;
    let _e326 = phase;
    magnetic = normalize((_e319 + (0.54f * ((_e321 * cos(_e322)) + (_e325 * sin(_e326))))));
    let _e334 = magnetic;
    let _e335 = rd_3;
    alpha = dot(_e334, _e335);
    let _e339 = alpha;
    let _e340 = alpha;
    edge = (1f - (_e339 * _e340));
    let _e344 = magnetic;
    let _e345 = screen;
    let _e348 = edge;
    reach = (dot(_e344, _e345) / max(0.001f, _e348));
    let _e352 = rd_3;
    let _e353 = magnetic;
    let _e355 = reach;
    base = (dot(_e352, _e353) * _e355);
    let _e358 = screen;
    let _e359 = rd_3;
    let _e360 = base;
    closest = (_e358 + (_e359 * _e360));
    let _e364 = reach;
    h = abs(_e364);
    let _e367 = magnetic;
    let _e368 = rd_3;
    sideVec = cross(_e367, _e368);
    let _e371 = screen;
    let _e372 = sideVec;
    let _e375 = sideVec;
    d_3 = (dot(_e371, _e372) / max(0.001f, length(_e375)));
    let _e380 = d_3;
    hollow = abs(_e380);
    let _e383 = screen;
    let _e384 = rd_3;
    let _e385 = rd_3;
    let _e386 = screen;
    range = length((_e383 - (_e384 * dot(_e385, _e386))));
    let _e392 = blue;
    let _e395 = r_2;
    let _e401 = blue;
    let _e405 = r_2;
    power = (((_e392 * 2.4f) * exp((-(_e395) * 1.04f))) + ((_e401 * 0.45f) / vec3((1f + (_e405 * 0.55f)))));
    let _e413 = screen;
    let _e414 = spin;
    b_1 = dot(_e413, _e414);
    let _e417 = screen;
    let _e418 = spin;
    let _e419 = rd_3;
    l = dot(_e417, normalize((cross(_e418, _e419) + vec3(0.0001f))));
    let _e427 = b_1;
    let _e429 = l;
    let _e432 = t_1;
    ribbon = (_e427 + (0.6f * sin(((_e429 * 0.31f) + (_e432 * 0.49f)))));
    let _e440 = ribbon;
    let _e446 = r_2;
    let _e451 = r_2;
    eq = exp((((-(abs(_e440)) * 1.61f) / (1f + (_e446 * 0.024f))) - (_e451 * 0.08f)));
    let _e457 = r_2;
    w = exp((-(_e457) * 0.049f));
    let _e463 = l;
    let _e464 = b_1;
    p_13 = vec2<f32>(_e463, _e464);
    let _e467 = b_1;
    let _e468 = l;
    angle = atan2(_e467, _e468);
    let _e471 = angle;
    let _e474 = r_2;
    let _e478 = t_1;
    curved = cos((((_e471 * 2.12f) + (_e474 * 0.72f)) - (_e478 * 0.53f)));
    let _e484 = angle;
    let _e487 = r_2;
    let _e490 = curved;
    let _e492 = t_1;
    let _e497 = fbm(vec2<f32>((_e484 * 8f), (((_e487 * 0.34f) + _e490) - (_e492 * 0.3f))));
    wind = _e497;
    let _e499 = power;
    let _e504 = eq;
    let _e508 = wind;
    let _e510 = wind;
    power = (_e499 + ((vec3<f32>(0.16f, 0.36f, 0.95f) * _e504) * (0.23f + ((1.9f * _e508) * _e510))));
    let _e515 = power;
    let _e520 = wind;
    let _e524 = w;
    power = (_e515 + ((vec3<f32>(0.32f, 0.23f, 0.7f) * pow(_e520, 3f)) * _e524));
    let _e527 = l;
    let _e528 = b_1;
    let _e529 = rd_3;
    let _e530 = spin;
    ring = length(vec2<f32>(_e527, (_e528 / (abs(dot(_e529, _e530)) + 0.095f))));
    let _e541 = ring;
    let _e544 = angle;
    let _e548 = t_1;
    sweep = (0.5f + (0.5f * sin((((_e541 * 1.3f) + (_e544 * 2f)) - _e548))));
    let _e554 = power;
    let _e559 = ring;
    let _e570 = sweep;
    let _e574 = wind;
    power = (_e554 + (((vec3<f32>(0.15f, 0.43f, 0.72f) * exp((-(abs((_e559 - 24.7f))) * 0.64f))) * (0.09f + (0.37f * _e570))) * _e574));
    let _e577 = r_2;
    if (_e577 < 27f) {
        {
            let _e584 = r_2;
            let _e585 = r_2;
            R = sqrt(max(0f, (729f - (_e584 * _e585))));
            let _e591 = pv_fragCoord;
            let _e594 = hash(floor(_e591.xy));
            jitter = _e594;
            loop {
                let _e602 = j;
                if !((_e602 < 20i)) {
                    break;
                }
                {
                    let _e609 = j;
                    let _e613 = jitter;
                    z = ((((f32(_e609) + 0.14f) + (_e613 * 0.72f)) / 20f) - 0.5f);
                    let _e622 = screen;
                    let _e623 = rd_3;
                    let _e625 = R;
                    let _e627 = z;
                    let _e631 = z;
                    q_5 = (_e622 + (_e623 * (((2f * _e625) * _e627) * (0.26f + (1.48f * abs(_e631))))));
                    let _e639 = q_5;
                    len = length(_e639);
                    let _e642 = len;
                    if (_e642 < 1.2f) {
                        continue;
                    }
                    let _e645 = q_5;
                    let _e646 = len;
                    n_1 = (_e645 / vec3(_e646));
                    let _e650 = n_1;
                    let _e651 = magnetic;
                    lat = dot(_e650, _e651);
                    let _e654 = len;
                    let _e657 = lat;
                    let _e658 = lat;
                    path = (_e654 / max(0.018f, (1f - (_e657 * _e658))));
                    let _e664 = n_1;
                    let _e665 = side;
                    let _e667 = n_1;
                    let _e668 = other;
                    a_6 = atan2(dot(_e664, _e665), dot(_e667, _e668));
                    let _e673 = path;
                    let _e676 = a_6;
                    let _e679 = len;
                    let _e683 = t_1;
                    ripple = sin(((14f * log(_e673)) + (sin((((_e676 * 5f) + (_e679 * 0.44f)) + (_e683 * 0.36f))) * 0.32f)));
                    let _e693 = a_6;
                    let _e696 = path;
                    let _e699 = t_1;
                    let _e704 = nz(vec2<f32>((_e693 * 6.6f), ((_e696 * 0.93f) + (_e699 * 0.11f))));
                    plasma = _e704;
                    let _e708 = ripple;
                    let _e711 = sat((0.47f + (0.53f * _e708)));
                    let _e716 = plasma;
                    emission = (pow(_e711, 4f) * (0.25f + (0.75f * _e716)));
                    let _e721 = path;
                    let _e729 = len;
                    strength = (exp((-(_e721) * 0.088f)) * (1f - smoothstep(20f, 27f, _e729)));
                    let _e734 = value_8;
                    let _e735 = emission;
                    let _e736 = strength;
                    value_8 = (_e734 + (_e735 * _e736));
                    let _e739 = hot;
                    let _e740 = emission;
                    let _e741 = strength;
                    let _e743 = lat;
                    let _e745 = lat;
                    hot = (_e739 + (((_e740 * _e741) * _e743) * _e745));
                }
                continuing {
                    let _e606 = j;
                    j = (_e606 + 1i);
                }
            }
            let _e748 = power;
            let _e753 = value_8;
            let _e757 = blue;
            let _e758 = hot;
            power = (_e748 + (((vec3<f32>(0.208f, 0.112f, 0.44f) * _e753) * 0.45f) + ((_e757 * _e758) * 0.72f)));
        }
    }
    let _e766 = h;
    radius_2 = (0.17f + (0.096f * _e766));
    let _e770 = hollow;
    let _e771 = radius_2;
    conic = (_e770 / _e771);
    let _e774 = h;
    let _e777 = t_1;
    let _e782 = d_3;
    flow = (((_e774 * 0.93f) - (_e777 * 2f)) + (0.18f * _e782));
    let _e786 = d_3;
    let _e789 = radius_2;
    let _e791 = flow;
    let _e795 = fbm(vec2<f32>(((_e786 * 4f) / _e789), (_e791 * 0.44f)));
    filament = _e795;
    let _e797 = conic;
    let _e800 = sq((_e797 * 3.1f));
    let _e804 = conic;
    let _e809 = sq(((_e804 - 0.68f) * 5f));
    strand = (exp(-(_e800)) + (0.72f * exp(-(_e809))));
    let _e815 = conic;
    let _e818 = sq((_e815 * 1.18f));
    core_1 = exp(-(_e818));
    let _e822 = conic;
    let _e825 = sq((_e822 * 0.57f));
    fan = exp(-(_e825));
    let _e831 = flow;
    let _e835 = sq(sin((_e831 * 0.7f)));
    let _e838 = h;
    let _e846 = h;
    brightness_1 = (((0.74f + (0.26f * _e835)) * exp((-(_e838) * 0.033f))) * smoothstep(0.8f, 2.1f, _e846));
    let _e854 = core_1;
    let _e857 = strand;
    let _e864 = fan;
    let _e868 = filament;
    jets = ((((vec3<f32>(0.32f, 0.97f, 1.72f) * _e854) * (1.12f + _e857)) + (vec3<f32>(0.074f, 0.36f, 1.08f) * _e864)) * (0.31f + _e868));
    let _e872 = jets;
    let _e877 = strand;
    let _e882 = blue;
    let _e884 = conic;
    jets = (_e872 + (((vec3<f32>(0.46f, 0.79f, 1f) * _e877) * 1.74f) + ((0.09f * _e882) * exp((-(_e884) * 0.42f)))));
    let _e892 = power;
    let _e893 = jets;
    let _e894 = brightness_1;
    power = (_e892 + (_e893 * _e894));
    let _e897 = r_2;
    if (_e897 < 1.25f) {
        {
            let _e902 = r_2;
            let _e905 = sq((_e902 / 1.236f));
            mu_1 = sqrt(max(0f, (1f - _e905)));
            let _e910 = screen;
            let _e914 = rd_3;
            let _e915 = mu_1;
            n_2 = ((_e910 / vec3(1.236f)) - (_e914 * _e915));
            let _e919 = n_2;
            let _e922 = n_2;
            let _e925 = t_1;
            let _e930 = noise3_(((_e922 * 3f) + vec3((_e925 * 0.035f))));
            let _e933 = noise3_(((_e919 * 8.6f) + vec3(_e930)));
            soft = _e933;
            let _e941 = mu_1;
            let _e944 = soft;
            star_1 = (vec3<f32>(0.77f, 0.94f, 1.26f) * ((0.63f + (0.52f * _e941)) + (_e944 * 0.33f)));
            let _e950 = n_2;
            let _e951 = magnetic;
            spot = pow(abs(dot(_e950, _e951)), 19f);
            let _e957 = star_1;
            let _e958 = blue;
            let _e960 = spot;
            let _e963 = mu_1;
            let _e968 = jets;
            let _e971 = brightness_1;
            power = ((_e957 + (_e958 * ((0.88f * _e960) + (0.2f * _e963)))) + ((_e968 * 0.35f) * _e971));
            let _e974 = bg_2;
            let _e977 = r_2;
            bg_2 = (_e974 * smoothstep(1.1f, 1.25f, _e977));
        }
    }
    let _e980 = power;
    let _e982 = blue;
    let _e984 = r_2;
    power = (_e980 + ((0.86f * _e982) * exp((-(abs((_e984 - 1.238f))) * 11f))));
    let _e994 = power;
    let _e995 = blue;
    let _e996 = p_13;
    let _e1002 = p_13;
    power = (_e994 + ((_e995 * exp(((-(abs(_e996.y)) * 13f) - (abs(_e1002.x) * 0.15f)))) * 0.64f));
    let _e1013 = bg_2;
    let _e1014 = blue;
    let _e1015 = flare_1;
    let _e1018 = power;
    let _e1020 = small;
    let _e1021 = small;
    return ((_e1013 + (_e1014 * _e1015)) + (_e1018 * (1f - (_e1020 * _e1021))));
}

fn pv_main() {
    var rd_4: vec3<f32>;
    var shift: f32 = 1f;
    var deflection_2: vec3<f32> = vec3(0f);
    var b2_: f32;
    var g_1: f32;
    var cosine: f32;
    var bg_3: vec3<f32>;
    var k: f32;
    var local_3: vec3<f32>;
    var tone_2: vec3<f32>;

    let _e62 = vRay_1;
    rd_4 = normalize(_e62);
    let _e70 = localBeta;
    let _e71 = localBeta;
    b2_ = dot(_e70, _e71);
    let _e74 = b2_;
    if (_e74 >= 0.00000000000000000001f) {
        {
            let _e79 = b2_;
            g_1 = inverseSqrt(max(0.000001f, (1f - _e79)));
            let _e84 = rd_4;
            let _e85 = localBeta;
            cosine = dot(_e84, _e85);
            let _e88 = g_1;
            let _e89 = g_1;
            let _e90 = cosine;
            let _e92 = g_1;
            let _e99 = localBeta;
            deflection_2 = ((_e88 * (((_e89 * _e90) / (_e92 + 1f)) - 1f)) * _e99);
            let _e101 = rd_4;
            let _e102 = deflection_2;
            rd_4 = normalize((_e101 + _e102));
            let _e106 = g_1;
            let _e108 = cosine;
            shift = (1f / (_e106 * (1f - _e108)));
        }
    }
    let _e113 = rd_4;
    let _e114 = rd_4;
    let _e115 = sky(_e114);
    let _e116 = vRay_1;
    let _e118 = deflection_2;
    let _e120 = pulsar(_e113, _e115, (length(_e116) * _e118));
    bg_3 = _e120;
    let _e121 = bg_3;
    let _e122 = lum;
    bg_3 = (_e121 * _e122);
    let _e124 = b2_;
    if (_e124 > 0.000000000001f) {
        {
            let _e127 = shift;
            k = clamp(log2(_e127), -1f, 1f);
            let _e134 = k;
            if (_e134 > 0f) {
                let _e139 = k;
                let _e144 = k;
                let _e149 = k;
                local_3 = vec3<f32>((1f - (0.55f * _e139)), (1f - (0.09f * _e144)), (1f + (0.33f * _e149)));
            } else {
                let _e155 = k;
                let _e160 = k;
                let _e165 = k;
                local_3 = vec3<f32>((1f - (0.31f * _e155)), (1f + (0.4f * _e160)), (1f + (0.84f * _e165)));
            }
            let _e170 = local_3;
            tone_2 = _e170;
            let _e172 = bg_3;
            let _e173 = tone_2;
            let _e174 = shift;
            bg_3 = (_e172 * (_e173 * clamp(pow(_e174, 1.35f), 0.12f, 3f)));
        }
    }
    let _e182 = bg_3;
    let _e189 = bg_3;
    let _e204 = bg_3;
    bg_3 = mix(_e182, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e189 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e204));
    let _e207 = bg_3;
    let _e208 = pv_fragCoord;
    let _e210 = hash(_e208.xy);
    let _e221 = clamp((_e207 + vec3(((_e210 - 0.5f) / 256f))), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e221.x, _e221.y, _e221.z, 1f);
    return;
}

fn main_1() {
    let _e62 = pv_uniforms;
    uRight = _e62.pv_uRight;
    let _e64 = pv_uniforms;
    uUp = _e64.pv_uUp;
    let _e66 = pv_uniforms;
    uLook = _e66.pv_uLook;
    let _e68 = pv_uniforms;
    uSize = _e68.pv_uSize;
    let _e70 = pv_uniforms;
    starOne = _e70.pv_starOne;
    let _e72 = pv_uniforms;
    starTwo = _e72.pv_starTwo;
    let _e74 = pv_uniforms;
    glareMask = _e74.pv_glareMask;
    let _e76 = pv_uniforms;
    starsTint = _e76.pv_starsTint;
    let _e78 = pv_uniforms;
    localBeta = _e78.pv_localBeta;
    let _e80 = pv_uniforms;
    time = _e80.pv_time;
    let _e82 = pv_uniforms;
    quiet = _e82.pv_quiet;
    let _e84 = pv_uniforms;
    scale_1 = _e84.pv_scale;
    let _e86 = pv_uniforms;
    lum = _e86.pv_lum;
    let _e88 = pv_uniforms;
    spin = _e88.pv_spin;
    let _e90 = pv_uniforms;
    pulseOffset = _e90.pv_pulseOffset;
    let _e92 = pv_uniforms;
    gpuViewportSize = _e92.pv_gpuViewportSize;
    let _e95 = gl_FragCoord_1;
    let _e97 = gpuViewportSize;
    let _e99 = gl_FragCoord_1;
    let _e102 = gl_FragCoord_1;
    let _e103 = _e102.zw;
    pv_fragCoord = vec4<f32>(_e95.x, (_e97.y - _e99.y), _e103.x, _e103.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e96 = pv_fragColor;
    return FragmentOutput(_e96);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:156,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:164,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`pulseOffset`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:208,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:224,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};