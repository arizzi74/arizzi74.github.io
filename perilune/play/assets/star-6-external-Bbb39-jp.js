var e={label:`star-6-external`,vertex:`struct PeriluneUniforms {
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
    pv_externalAxis: vec3<f32>,
    pv_externalSeed: f32,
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
    pv_externalAxis: vec3<f32>,
    pv_externalSeed: f32,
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
var<private> externalAxis: vec3<f32>;
var<private> externalSeed: f32;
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

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e81 = value_1;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e81 = value_3;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e81 = value_5;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e81 = value_7;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e84 = v_1;
    return clamp(_e84, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e84 = v_3;
    let _e85 = v_3;
    return (_e84 * _e85);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e84 = a_1;
    c = cos(_e84);
    let _e87 = a_1;
    s = sin(_e87);
    let _e90 = c;
    let _e91 = s;
    let _e92 = s;
    let _e94 = c;
    return mat2x2<f32>(vec2<f32>(_e90, _e91), vec2<f32>(-(_e92), _e94));
}

fn ortho(a_2: vec3<f32>) -> vec3<f32> {
    var a_3: vec3<f32>;
    var local: vec3<f32>;

    a_3 = a_2;
    let _e84 = a_3;
    let _e85 = a_3;
    if (abs(_e85.y) > 0.96f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e99 = local;
    return normalize(cross(_e84, _e99));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_4: vec3<f32>;

    p_1 = p;
    let _e84 = p_1;
    a_4 = fract((vec3<f32>(_e84.xyx) * 0.1031f));
    let _e91 = a_4;
    let _e92 = a_4;
    let _e93 = a_4;
    a_4 = (_e91 + vec3(dot(_e92, (_e93.yzx + vec3(33.33f)))));
    let _e101 = a_4;
    let _e103 = a_4;
    let _e106 = a_4;
    return fract(((_e101.x + _e103.y) * _e106.z));
}

fn nz(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e84 = p_3;
    let _e92 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e84 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e92.x;
}

fn n3_(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e84 = p_5;
    let _e92 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e84 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e92.xyz;
}

fn fbm(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var f: f32;

    p_7 = p_6;
    let _e94 = p_7;
    let _e95 = nz(_e94);
    f = (0.5f * _e95);
    let _e98 = r;
    let _e99 = p_7;
    p_7 = (_e98 * _e99);
    let _e101 = f;
    let _e103 = p_7;
    let _e104 = nz(_e103);
    f = (_e101 + (0.25f * _e104));
    let _e107 = r;
    let _e108 = p_7;
    p_7 = (_e107 * _e108);
    let _e110 = f;
    let _e112 = p_7;
    let _e113 = nz(_e112);
    f = (_e110 + (0.14f * _e113));
    let _e116 = r;
    let _e117 = p_7;
    p_7 = (_e116 * _e117);
    let _e119 = f;
    let _e121 = p_7;
    let _e122 = nz(_e121);
    f = (_e119 + (0.075f * _e122));
    let _e125 = f;
    let _e127 = r;
    let _e128 = p_7;
    let _e130 = nz((_e127 * _e128));
    return (_e125 + (0.035f * _e130));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_1: vec3<f32>;
    var i: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e84 = p_9;
    f_1 = fract(_e84);
    let _e87 = p_9;
    i = floor(_e87);
    let _e90 = f_1;
    let _e91 = f_1;
    let _e95 = f_1;
    f_1 = ((_e90 * _e91) * (vec3(3f) - (2f * _e95)));
    let _e100 = i;
    let _e102 = f_1;
    let _e108 = i;
    a_5 = ((_e100.xy + _e102.xy) + (vec2<f32>(37f, 17f) * _e108.z));
    let _e113 = a_5;
    let _e114 = nz(_e113);
    let _e115 = a_5;
    let _e120 = nz((_e115 + vec2<f32>(37f, 17f)));
    let _e121 = f_1;
    return mix(_e114, _e120, _e121.z);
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
    let _e94 = uv_1;
    let _e95 = cells_1;
    let _e98 = cells_1;
    p_10 = (_e94 * vec2<f32>((_e95 * 2f), _e98));
    let _e102 = p_10;
    let _e104 = n3_(floor(_e102));
    data = _e104;
    let _e106 = footprint_1;
    let _e107 = p_10;
    let _e112 = data;
    d = (_e106 * ((fract(_e107) - vec2(0.16f)) - (_e112.xy * 0.68f)));
    let _e119 = fp_1;
    let _e120 = cells_1;
    pixel = (_e119 * _e120);
    let _e123 = pixel;
    if false {
        local_1 = 0.002f;
    } else {
        local_1 = 0.000001f;
    }
    let _e132 = local_1;
    radius = clamp((_e123 * 0.86f), _e132, 0.091f);
    let _e136 = d;
    let _e137 = d;
    let _e139 = radius;
    let _e140 = radius;
    q = (dot(_e136, _e137) / (_e139 * _e140));
    let _e144 = cutoff_1;
    let _e146 = data;
    let _e152 = pixel;
    brightness = (smoothstep(_e144, 1f, _e146.z) * (1f - smoothstep(0.085f, 0.29f, _e152)));
    let _e165 = data;
    let _e169 = energy_1;
    let _e171 = brightness;
    let _e173 = q;
    let _e177 = q;
    return (((mix(vec3<f32>(0.54f, 0.72f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(_e165.x)) * _e169) * _e171) * (exp(-(_e173)) + (0.067f * exp((-(_e177) * 0.16f)))));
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
    let _e96 = q_2;
    let _e98 = pole_1;
    scale = (0.49f / (1f + (_e96.y * _e98)));
    let _e103 = q_2;
    let _e109 = scale;
    let _e111 = pole_1;
    uv_2 = (((_e103.xz * vec2<f32>(0.5f, 1f)) * _e109) + vec2((_e111 * 0.83f)));
    let _e117 = scale;
    let _e118 = pixel_2;
    size = (_e117 * _e118);
    let _e127 = uv_2;
    let _e128 = size;
    let _e132 = rich_1;
    let _e136 = shape;
    let _e137 = pinLight(_e127, _e128, 63f, (0.78f - (0.13f * _e132)), 1.36f, _e136);
    let _e138 = uv_2;
    let _e139 = size;
    let _e143 = rich_1;
    let _e147 = shape;
    let _e148 = pinLight(_e138, _e139, 197f, (0.74f - (0.25f * _e143)), 0.81f, _e147);
    let _e150 = uv_2;
    let _e151 = size;
    let _e155 = rich_1;
    let _e159 = shape;
    let _e160 = pinLight(_e150, _e151, 512f, (0.76f - (0.35f * _e155)), 0.46f, _e159);
    pins = ((_e137 + _e148) + _e160);
    let _e163 = size;
    if ((_e163 * 1493f) < 0.29f) {
        let _e168 = pins;
        let _e169 = uv_2;
        let _e170 = size;
        let _e174 = rich_1;
        let _e178 = shape;
        let _e179 = pinLight(_e169, _e170, 1493f, (0.74f - (0.23f * _e174)), 0.65f, _e178);
        pins = (_e168 + _e179);
    }
    let _e181 = size;
    if ((_e181 * 4471f) < 0.29f) {
        let _e186 = pins;
        let _e187 = uv_2;
        let _e188 = size;
        let _e192 = rich_1;
        let _e196 = shape;
        let _e197 = pinLight(_e187, _e188, 4471f, (0.76f - (0.19f * _e192)), 0.62f, _e196);
        pins = (_e186 + _e197);
    }
    let _e199 = size;
    if ((_e199 * 13417f) < 0.29f) {
        let _e204 = pins;
        let _e205 = uv_2;
        let _e206 = size;
        let _e210 = rich_1;
        let _e214 = shape;
        let _e215 = pinLight(_e205, _e206, 13417f, (0.77f - (0.17f * _e210)), 0.57f, _e214);
        pins = (_e204 + _e215);
    }
    let _e217 = size;
    if ((_e217 * 40253f) < 0.29f) {
        let _e222 = pins;
        let _e223 = uv_2;
        let _e224 = size;
        let _e228 = rich_1;
        let _e232 = shape;
        let _e233 = pinLight(_e223, _e224, 40253f, (0.77f - (0.17f * _e228)), 0.5f, _e232);
        pins = (_e222 + _e233);
    }
    let _e235 = size;
    if ((_e235 * 120757f) < 0.29f) {
        let _e240 = pins;
        let _e241 = uv_2;
        let _e242 = size;
        let _e246 = rich_1;
        let _e250 = shape;
        let _e251 = pinLight(_e241, _e242, 120757f, (0.79f - (0.17f * _e246)), 0.49f, _e250);
        pins = (_e240 + _e251);
    }
    let _e253 = pins;
    return _e253;
}

fn sky(d_1: vec3<f32>) -> vec3<f32> {
    var d_2: vec3<f32>;
    var q_3: vec3<f32>;
    var dx: vec3<f32>;
    var dy: vec3<f32>;
    var pixel_3: f32;
    var rich_2: f32;
    var blend: f32;
    var points: vec3<f32> = vec3(0f);

    d_2 = d_1;
    let _e84 = d_2;
    q_3 = _e84;
    let _e86 = q_3;
    let _e89 = externalSeed;
    let _e91 = rot((0.449f + _e89));
    let _e92 = q_3;
    let _e94 = (_e91 * _e92.yz);
    q_3.y = _e94.x;
    q_3.z = _e94.y;
    let _e99 = q_3;
    let _e102 = externalSeed;
    let _e106 = rot((0.71f + (_e102 * 0.618f)));
    let _e107 = q_3;
    let _e109 = (_e106 * _e107.xy);
    q_3.x = _e109.x;
    q_3.y = _e109.y;
    let _e114 = q_3;
    let _e115 = dpdx(_e114);
    dx = _e115;
    let _e117 = q_3;
    let _e118 = pv_dFdy_2(_e117);
    dy = _e118;
    let _e120 = dx;
    let _e122 = dy;
    pixel_3 = max(length(_e120), length(_e122));
    let _e128 = d_2;
    let _e129 = externalAxis;
    rich_2 = (0.15f + (0.82f * exp((-(abs(dot(_e128, _e129))) * 4.79f))));
    let _e142 = q_3;
    blend = smoothstep(-0.17f, 0.17f, _e142.y);
    let _e149 = blend;
    if (_e149 > 0.001f) {
        let _e152 = points;
        let _e153 = blend;
        let _e154 = q_3;
        let _e155 = dx;
        let _e156 = dy;
        let _e157 = pixel_3;
        let _e159 = rich_2;
        let _e160 = fieldPins(_e154, _e155, _e156, _e157, 1f, _e159);
        points = (_e152 + (_e153 * _e160));
    }
    let _e163 = blend;
    if (_e163 < 0.999f) {
        let _e166 = points;
        let _e168 = blend;
        let _e170 = q_3;
        let _e171 = dx;
        let _e172 = dy;
        let _e173 = pixel_3;
        let _e176 = rich_2;
        let _e177 = fieldPins(_e170, _e171, _e172, _e173, -1f, _e176);
        points = (_e166 + ((1f - _e168) * _e177));
    }
    let _e180 = points;
    let _e183 = rich_2;
    return (_e180 * (0.25f + (0.35f * _e183)));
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
    let _e90 = lamp_1;
    radius_1 = _e90.w;
    let _e93 = radius_1;
    if (_e93 <= 0f) {
        return vec3(0f);
    }
    let _e98 = lamp_1;
    light = _e98.xyz;
    let _e101 = rd_1;
    let _e102 = light;
    facing = dot(_e101, _e102);
    let _e105 = rd_1;
    let _e106 = facing;
    let _e107 = light;
    impact = (_e105 - (_e106 * _e107));
    let _e111 = impact;
    off = length(_e111);
    let _e114 = rd_1;
    let _e115 = light;
    dist = length((_e114 - _e115));
    let _e119 = radius_1;
    core = max(_e119, 0.0012f);
    let _e123 = core;
    if (_e123 > 0.22f) {
        let _e126 = facing;
        let _e133 = core;
        local_2 = (acos(clamp(_e126, -1f, 1f)) / asin(min(0.999999f, _e133)));
    } else {
        let _e137 = off;
        let _e138 = core;
        local_2 = (_e137 / _e138);
    }
    let _e141 = local_2;
    r_1 = _e141;
    let _e145 = r_1;
    let _e146 = fwidth(_e145);
    width = max(0.00001f, (0.5f * _e146));
    let _e150 = impact;
    let _e151 = uRight;
    let _e153 = impact;
    let _e154 = uUp;
    let _e157 = core;
    p_11 = (vec2<f32>(dot(_e150, _e151), dot(_e153, _e154)) / vec2(_e157));
    let _e161 = p_11;
    let _e163 = p_11;
    g = atan2(_e161.y, _e163.x);
    let _e167 = tone_1;
    let _e168 = energy_3;
    let _e171 = dist;
    let _e178 = dist;
    let _e186 = dist;
    result = ((_e167 * _e168) * (((0.19f * exp((-(_e171) * 6f))) + (0.45f * exp((-(_e178) * 17f)))) + (1.66f * exp((-(_e186) * 66f)))));
    let _e195 = result;
    let _e196 = tone_1;
    let _e197 = energy_3;
    let _e202 = dist;
    result = (_e195 + (((_e196 * _e197) * 0.106f) / vec3((0.115f + (_e202 * 7.9f)))));
    let _e209 = facing;
    if (_e209 <= 0f) {
        let _e212 = result;
        return _e212;
    }
    let _e213 = r_1;
    let _e216 = facing;
    if ((_e213 < 1.6f) && (_e216 > 0f)) {
        {
            let _e222 = off;
            let _e223 = core;
            let _e225 = sq((_e222 / _e223));
            mu = sqrt(max(0f, (1f - _e225)));
            let _e230 = impact;
            let _e231 = core;
            let _e234 = mu;
            let _e235 = light;
            n = ((_e230 / vec3(_e231)) - (_e234 * _e235));
            let _e239 = n;
            q_4 = (_e239 * 16f);
            let _e243 = time;
            t = (_e243 * 0.039f);
            let _e247 = q_4;
            let _e249 = q_4;
            let _e252 = t;
            let _e255 = noise3_(((_e249 * 0.36f) + vec3(_e252)));
            let _e259 = noise3_((_e247 + vec3((1.1f * _e255))));
            cells_2 = _e259;
            let _e261 = q_4;
            let _e264 = cells_2;
            let _e267 = t;
            let _e272 = noise3_((((_e261 * 0.63f) + vec3(_e264)) + vec3((_e267 * 0.17f))));
            swells = _e272;
            let _e274 = q_4;
            let _e277 = cells_2;
            let _e282 = t;
            let _e287 = noise3_((((_e274 * 3.4f) + vec3((_e277 * 2.7f))) + vec3((_e282 * 0.38f))));
            patches = _e287;
            let _e289 = q_4;
            let _e292 = patches;
            let _e297 = t;
            let _e300 = noise3_((((_e289 * 14f) + vec3((_e292 * 2.6f))) + vec3(_e297)));
            bubbles = _e300;
            let _e304 = swells;
            let _e307 = cells_2;
            spots = smoothstep(0.72f, 0.89f, ((_e304 * 0.69f) + (_e307 * 0.31f)));
            let _e315 = mu;
            let _e320 = swells;
            let _e324 = patches;
            let _e328 = bubbles;
            let _e332 = spots;
            limb = ((0.55f + (0.45f * _e315)) * ((((0.55f + (0.26f * _e320)) + (0.34f * _e324)) + (0.24f * _e328)) - (0.5f * _e332)));
            let _e339 = width;
            let _e342 = width;
            let _e344 = r_1;
            cap = (1f - smoothstep((1f - _e339), (1f + _e342), _e344));
            let _e351 = radius_1;
            far = (1f - smoothstep(0.025f, 0.16f, _e351));
            let _e355 = tone_1;
            let _e364 = mu;
            let _e369 = limb;
            color = (mix((_e355 * 0.8f), vec3<f32>(1f, 0.97f, 0.91f), vec3((0.22f + (0.24f * _e364)))) * _e369);
            let _e372 = color;
            let _e373 = tone_1;
            let _e375 = swells;
            let _e377 = swells;
            let _e380 = patches;
            color = (_e372 + (_e373 * (((0.55f * _e375) * _e377) + (0.09f * _e380))));
            let _e385 = result;
            let _e386 = color;
            let _e387 = tone_1;
            let _e388 = far;
            let _e393 = cap;
            result = mix(_e385, (_e386 + ((_e387 * _e388) * 1.5f)), vec3(_e393));
            let _e396 = g;
            let _e399 = r_1;
            let _e402 = t;
            let _e407 = fbm(vec2<f32>((_e396 * 40f), ((_e399 * 9f) - (_e402 * 1.3f))));
            flare = _e407;
            let _e409 = r_1;
            let _e417 = flare;
            let _e424 = flare;
            let _e426 = flare;
            streamer = (exp((-(abs((_e409 - 1f))) * mix(20f, 100f, (1f - _e417)))) * (0.2f + ((1.28f * _e424) * _e426)));
            let _e431 = result;
            let _e432 = tone_1;
            let _e433 = streamer;
            let _e435 = energy_3;
            result = (_e431 + ((_e432 * _e433) * _e435));
        }
    }
    let _e438 = r_1;
    if (_e438 > 1f) {
        {
            let _e441 = g;
            let _e444 = time;
            let _e447 = r_1;
            let _e453 = nz(vec2<f32>((_e441 * 41f), ((_e444 * 0.01f) + (sqrt(_e447) * 0.33f))));
            ray = _e453;
            let _e455 = result;
            let _e456 = tone_1;
            let _e459 = ray;
            let _e461 = ray;
            let _e467 = r_1;
            result = (_e455 + ((_e456 * (0.136f + ((0.38f * _e459) * _e461))) * exp((-4.8f * (_e467 - 1f)))));
        }
    }
    let _e474 = impact;
    let _e475 = uRight;
    let _e477 = impact;
    let _e478 = uUp;
    b = vec2<f32>(dot(_e474, _e475), dot(_e477, _e478));
    let _e485 = radius_1;
    far_1 = (1f - smoothstep(0.028f, 0.12f, _e485));
    let _e489 = b;
    let _e495 = b;
    let _e503 = b;
    let _e509 = b;
    bloom = (exp(((-(abs(_e489.y)) * 435f) - (abs(_e495.x) * 7f))) + (0.32f * exp(((-(abs(_e503.y)) * 95f) - (abs(_e509.x) * 6f)))));
    let _e519 = result;
    let _e520 = tone_1;
    let _e521 = energy_3;
    let _e523 = far_1;
    let _e526 = bloom;
    let _e529 = b;
    let _e535 = b;
    result = (_e519 + (((_e520 * _e521) * _e523) * ((0.47f * _e526) + (0.18f * exp(((-(abs(_e529.x)) * 490f) - (abs(_e535.y) * 30f)))))));
    let _e546 = result;
    return _e546;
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
    var latitude: f32;
    var radial: vec3<f32>;
    var meridian: vec3<f32>;
    var north: vec3<f32>;
    var axis: vec3<f32>;
    var side: vec3<f32>;
    var proj: f32;
    var t_1: f32;
    var p_12: vec3<f32>;
    var y: f32;
    var local_3: f32;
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
    let _e96 = profile_1;
    activity = _e96.z;
    let _e99 = activity;
    let _e102 = pixel_5;
    if ((_e99 < 0.19f) || (_e102 > 0.104f)) {
        return vec3(0f);
    }
    let _e111 = time;
    let _e113 = quiet;
    slow = (_e111 * (1f - _e113));
    loop {
        let _e119 = i_1;
        if !((_e119 < 6i)) {
            break;
        }
        {
            let _e126 = profile_1;
            let _e128 = i_1;
            phase = (_e126.w + (f32(_e128) * 2.399963f));
            let _e134 = i_1;
            let _e137 = activity;
            major = ((_e134 == 0i) && (_e137 > 0.75f));
            let _e142 = phase;
            let _e143 = profile_1;
            longitude = (_e142 - _e143.y);
            let _e148 = phase;
            latitude = (0.47f * sin((_e148 * 3.13f)));
            let _e154 = major;
            if _e154 {
                {
                    let _e158 = phase;
                    let _e162 = profile_1;
                    longitude = ((-1.122f + (0.085f * sin(_e158))) - _e162.y);
                    let _e167 = phase;
                    latitude = (0.551f + (0.16f * cos(_e167)));
                }
            }
            let _e171 = longitude;
            let _e173 = latitude;
            let _e176 = latitude;
            let _e178 = longitude;
            let _e180 = latitude;
            radial = vec3<f32>((cos(_e171) * cos(_e173)), sin(_e176), (sin(_e178) * cos(_e180)));
            let _e185 = longitude;
            let _e189 = longitude;
            meridian = vec3<f32>(-(sin(_e185)), 0f, cos(_e189));
            let _e193 = meridian;
            let _e194 = radial;
            north = cross(_e193, _e194);
            let _e197 = north;
            let _e198 = meridian;
            let _e201 = phase;
            axis = normalize((_e197 + ((_e198 * 0.59f) * sin((_e201 * 3.76f)))));
            let _e209 = axis;
            let _e210 = radial;
            side = cross(_e209, _e210);
            let _e213 = rd_3;
            let _e214 = side;
            proj = dot(_e213, _e214);
            let _e217 = proj;
            if (abs(_e217) < 0.069f) {
                continue;
            }
            let _e221 = closest_1;
            let _e222 = side;
            let _e225 = proj;
            t_1 = (-(dot(_e221, _e222)) / _e225);
            let _e228 = disk_1;
            let _e231 = t_1;
            let _e232 = mu_2;
            let _e236 = t_1;
            if (((_e228 > 0.5f) && (_e231 > -(_e232))) || (abs(_e236) > 1.5f)) {
                continue;
            }
            let _e241 = closest_1;
            let _e242 = rd_3;
            let _e243 = t_1;
            p_12 = (_e241 + (_e242 * _e243));
            let _e247 = p_12;
            let _e248 = radial;
            y = (dot(_e247, _e248) - 0.977f);
            let _e253 = y;
            let _e256 = y;
            if ((_e253 < 0f) || (_e256 > 0.381f)) {
                continue;
            }
            let _e262 = slow;
            let _e265 = major;
            if _e265 {
                local_3 = 1.27f;
            } else {
                let _e267 = phase;
                local_3 = (_e267 * 1.41f);
            }
            let _e271 = local_3;
            burst = pow((0.5f + (0.5f * sin(((_e262 * 0.186f) + _e271)))), 5f);
            let _e281 = activity;
            let _e286 = phase;
            width_1 = ((0.049f + (0.081f * _e281)) * (0.84f + (0.19f * sin((_e286 * 6f)))));
            let _e294 = width_1;
            let _e297 = burst;
            let _e301 = activity;
            height = (_e294 * ((0.63f + (0.78f * _e297)) + (0.64f * _e301)));
            let _e306 = p_12;
            let _e307 = axis;
            let _e309 = width_1;
            let _e311 = y;
            let _e312 = height;
            q_5 = vec2<f32>((dot(_e306, _e307) / _e309), (_e311 / _e312));
            let _e316 = q_5;
            span = length(_e316);
            let _e319 = span;
            if (_e319 > 1.82f) {
                continue;
            }
            let _e322 = p_12;
            let _e325 = slow;
            let _e330 = noise3_(((_e322 * 37f) + vec3((_e325 * 0.157f))));
            fold = _e330;
            let _e332 = p_12;
            let _e335 = slow;
            let _e340 = noise3_(((_e332 * 16f) + vec3((_e335 * 0.093f))));
            drift = (_e340 - 0.5f);
            let _e344 = span;
            let _e346 = fold;
            let _e352 = drift;
            let _e357 = q_5;
            let _e360 = slow;
            edge = (((_e344 + (0.094f * (_e346 - 0.5f))) + (0.16f * _e352)) + (0.014f * sin(((21f * _e357.x) + (_e360 * 0.53f)))));
            let _e369 = pixel_5;
            let _e370 = width_1;
            line = max(0.034f, ((_e369 / _e370) * 0.96f));
            let _e376 = edge;
            let _e379 = line;
            let _e381 = sq(((_e376 - 0.94f) / _e379));
            let _e385 = edge;
            let _e389 = drift;
            let _e392 = line;
            let _e394 = sq((((_e385 - 0.81f) - (0.22f * _e389)) / _e392));
            let _e400 = edge;
            let _e404 = drift;
            let _e408 = q_5;
            let _e412 = line;
            let _e414 = sq(((((_e400 - 1.086f) + (0.19f * _e404)) + (0.06f * _e408.x)) / _e412));
            loop_ = ((exp(-(_e381)) + (0.35f * exp(-(_e394)))) + (0.53f * exp(-(_e414))));
            let _e421 = edge;
            let _e426 = sq(((_e421 - 0.95f) * 2.68f));
            let _e431 = loop_;
            let _e435 = line;
            hot = ((0.216f * exp(-(_e426))) + ((1.06f * _e431) * min(1f, (0.049f / _e435))));
            let _e441 = tone_3;
            let _e447 = burst;
            color_1 = mix(_e441, vec3<f32>(1f, 0.792f, 0.527f), vec3((0.45f * _e447)));
            let _e452 = arcs;
            let _e453 = color_1;
            let _e454 = hot;
            let _e456 = activity;
            let _e459 = burst;
            let _e464 = fold;
            let _e470 = proj;
            arcs = (_e452 + (((((_e453 * _e454) * _e456) * (0.54f + _e459)) * (0.35f + (1.12f * _e464))) * smoothstep(0.069f, 0.31f, abs(_e470))));
        }
        continuing {
            let _e123 = i_1;
            i_1 = (_e123 + 1i);
        }
    }
    let _e475 = arcs;
    return _e475;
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
    var local_4: f32;
    var t_2: f32;
    var local_5: f32;
    var local_6: f32;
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
    var local_7: f32;
    var mesh: f32;
    var band: f32;
    var spots_1: f32;
    var gentle: f32;
    var turbulence: f32;
    var rolls: f32;
    var lanes: f32;
    var local_8: f32;
    var local_9: f32;
    var intensity: f32;
    var local_10: f32;
    var local_11: f32;
    var limb_1: f32;
    var tone_4: vec3<f32>;
    var surface: vec3<f32>;
    var convection: f32;
    var local_12: f32;
    var plage: f32;
    var pulse: f32;

    n_2 = n_1;
    mu_4 = mu_3;
    pixel_7 = pixel_6;
    profile_3 = profile_2;
    spectrum_1 = spectrum;
    let _e92 = spectrum_1;
    tint = _e92.xyz;
    let _e95 = profile_3;
    activity_1 = _e95.z;
    let _e100 = profile_3;
    blue = smoothstep(6100f, 11000f, _e100.x);
    let _e107 = profile_3;
    cold = (1f - smoothstep(2580f, 5630f, _e107.x));
    let _e112 = spectrum_1;
    giant = (_e112.w == 1f);
    let _e117 = spectrum_1;
    dwarf = (_e117.w == 2f);
    let _e122 = profile_3;
    seed = _e122.w;
    let _e125 = time;
    let _e127 = quiet;
    let _e130 = giant;
    if _e130 {
        local_4 = 0.024f;
    } else {
        local_4 = 0.071f;
    }
    let _e134 = local_4;
    t_2 = ((_e125 * (1f - _e127)) * _e134);
    let _e137 = n_2;
    let _e139 = profile_3;
    let _e141 = rot(_e139.y);
    let _e142 = n_2;
    let _e144 = (_e141 * _e142.xz);
    n_2.x = _e144.x;
    n_2.z = _e144.y;
    let _e149 = giant;
    if _e149 {
        local_6 = 2.54f;
    } else {
        let _e151 = dwarf;
        if _e151 {
            local_5 = 34f;
        } else {
            let _e155 = cold;
            local_5 = mix(15f, 10f, _e155);
        }
        let _e158 = local_5;
        local_6 = _e158;
    }
    let _e160 = local_6;
    scale_1 = _e160;
    let _e162 = n_2;
    let _e163 = scale_1;
    let _e165 = seed;
    let _e166 = seed;
    let _e169 = seed;
    q_6 = ((_e162 * _e163) + vec3<f32>(_e165, (_e166 * 0.39f), (_e169 * 1.72f)));
    let _e175 = q_6;
    let _e177 = t_2;
    let _e180 = t_2;
    let _e183 = t_2;
    let _e187 = noise3_((_e175 + vec3<f32>((0.17f * _e177), (0.28f * _e180), (0.42f * _e183))));
    cells_3 = (_e187 - 0.5f);
    let _e191 = q_6;
    let _e194 = cells_3;
    let _e200 = t_2;
    let _e206 = noise3_((((_e191 * 2.35f) + vec3((_e194 * 1.43f))) + vec3<f32>(0.87f, (_e200 * 0.57f), 0.32f)));
    patches_1 = (_e206 - 0.5f);
    let _e210 = q_6;
    let _e214 = patches_1;
    let _e218 = cells_3;
    let _e221 = t_2;
    let _e226 = noise3_(((((_e210 * 6.24f) + vec3((1.79f * _e214))) + vec3(_e218)) + vec3((_e221 * 0.78f))));
    detail = (_e226 - 0.5f);
    let _e233 = pixel_7;
    let _e234 = scale_1;
    contrast = (1f - smoothstep(0.18f, 1.42f, (_e233 * _e234)));
    let _e242 = pixel_7;
    let _e243 = scale_1;
    resolution = (1f - smoothstep(0.19f, 1.46f, ((_e242 * _e243) * 6.24f)));
    let _e252 = pixel_7;
    let _e253 = scale_1;
    if ((_e252 * _e253) < 0.107f) {
        {
            let _e257 = q_6;
            let _e260 = detail;
            let _e265 = t_2;
            let _e268 = noise3_((((_e257 * 19.7f) + vec3((_e260 * 2.7f))) + vec3(_e265)));
            fine = (_e268 - 0.5f);
            let _e275 = fine;
            let _e277 = detail;
            network = (1f - smoothstep(0.006f, 0.079f, abs((_e275 + (0.33f * _e277)))));
            let _e285 = fine;
            let _e287 = giant;
            if _e287 {
                local_7 = 0.032f;
            } else {
                local_7 = 0.114f;
            }
            let _e291 = local_7;
            let _e292 = network;
            let _e300 = pixel_7;
            let _e301 = scale_1;
            grains = ((((0.27f * _e285) - (_e291 * _e292)) + 0.017f) * (1f - smoothstep(0.019f, 0.107f, (_e300 * _e301))));
            let _e306 = giant;
            if _e306 {
                let _e307 = grains;
                let _e308 = q_6;
                let _e312 = fine;
                let _e316 = t_2;
                let _e321 = noise3_((((_e308 * 64f) + vec3((3f * _e312))) + vec3((_e316 * 3f))));
                let _e329 = pixel_7;
                let _e330 = scale_1;
                grains = (_e307 + (((_e321 - 0.5f) * 0.164f) * (1f - smoothstep(0.005f, 0.031f, (_e329 * _e330)))));
            }
        }
    }
    let _e336 = detail;
    let _e337 = resolution;
    mesh = (_e336 * _e337);
    let _e343 = n_2;
    band = (1f - smoothstep(0.25f, 0.68f, abs(_e343.y)));
    let _e351 = cells_3;
    let _e354 = patches_1;
    let _e359 = mesh;
    let _e363 = band;
    let _e365 = contrast;
    spots_1 = ((smoothstep(0.196f, 0.354f, (((_e351 * 0.67f) + (_e354 * 0.46f)) + (0.17f * _e359))) * _e363) * _e365);
    let _e368 = contrast;
    let _e370 = cells_3;
    let _e373 = patches_1;
    let _e378 = mesh;
    let _e381 = grains;
    gentle = (((_e368 * ((0.238f * _e370) + (0.299f * _e373))) + (0.33f * _e378)) + _e381);
    let _e384 = gentle;
    let _e387 = blue;
    turbulence = (_e384 * (1f - (0.24f * _e387)));
    let _e392 = giant;
    if _e392 {
        {
            let _e393 = q_6;
            let _e396 = cells_3;
            let _e397 = patches_1;
            let _e398 = detail;
            let _e404 = t_2;
            let _e408 = noise3_((((_e393 * 1.14f) + (vec3<f32>(_e396, _e397, _e398) * 1.44f)) + vec3((0.07f * _e404))));
            rolls = (_e408 - 0.5f);
            let _e414 = rolls;
            let _e416 = cells_3;
            let _e420 = patches_1;
            let _e426 = contrast;
            lanes = (exp((-19f * abs(((_e414 + (0.42f * _e416)) + (0.14f * _e420))))) * _e426);
            let _e430 = cells_3;
            let _e433 = patches_1;
            let _e437 = mesh;
            let _e440 = grains;
            let _e443 = rolls;
            let _e447 = lanes;
            turbulence = ((((((1.09f * _e430) + (0.57f * _e433)) + (0.52f * _e437)) + _e440) + (0.53f * _e443)) - (0.187f * _e447));
        }
    }
    let _e451 = turbulence;
    let _e452 = dwarf;
    if _e452 {
        local_8 = 0.193f;
    } else {
        local_8 = 1f;
    }
    let _e456 = local_8;
    let _e459 = spots_1;
    let _e460 = dwarf;
    if _e460 {
        local_9 = 0f;
    } else {
        let _e464 = activity_1;
        let _e469 = blue;
        local_9 = ((0.28f + (0.57f * _e464)) * (1f - (0.72f * _e469)));
    }
    let _e474 = local_9;
    intensity = ((1f + (_e451 * _e456)) - (_e459 * _e474));
    let _e480 = mu_4;
    let _e482 = giant;
    if _e482 {
        local_11 = 0.63f;
    } else {
        let _e484 = dwarf;
        if _e484 {
            local_10 = 0.19f;
        } else {
            let _e488 = blue;
            local_10 = mix(0.49f, 0.29f, _e488);
        }
        let _e491 = local_10;
        local_11 = _e491;
    }
    let _e493 = local_11;
    limb_1 = (1f - ((1f - _e480) * _e493));
    let _e497 = tint;
    let _e504 = cold;
    tone_4 = (_e497 * mix(vec3(1f), vec3<f32>(1f, 0.857f, 0.707f), vec3(_e504)));
    let _e509 = giant;
    if _e509 {
        let _e510 = tone_4;
        tone_4 = (_e510 * vec3<f32>(1f, 0.671f, 0.534f));
    } else {
        let _e516 = dwarf;
        if !(_e516) {
            let _e518 = tone_4;
            let _e519 = tone_4;
            let _e525 = blue;
            tone_4 = mix(_e518, (_e519 * vec3<f32>(0.895f, 0.956f, 1f)), vec3(_e525));
        }
    }
    let _e528 = dwarf;
    if _e528 {
        let _e529 = tone_4;
        tone_4 = mix(_e529, vec3(1f), vec3(0.29f));
    }
    let _e535 = tone_4;
    let _e538 = mu_4;
    let _e542 = blue;
    let _e546 = limb_1;
    let _e549 = intensity;
    surface = (((_e535 * ((0.971f + (0.13f * _e538)) + (0.17f * _e542))) * _e546) * max(0.15f, _e549));
    let _e555 = turbulence;
    convection = smoothstep(0.12f, 0.49f, _e555);
    let _e558 = surface;
    let _e559 = tone_4;
    let _e565 = convection;
    let _e567 = giant;
    if _e567 {
        local_12 = 0.346f;
    } else {
        local_12 = 0.134f;
    }
    let _e571 = local_12;
    let _e574 = spots_1;
    let _e577 = limb_1;
    surface = (_e558 + ((((mix(_e559, vec3(1f), vec3(0.55f)) * _e565) * _e571) * (1f - _e574)) * _e577));
    let _e582 = patches_1;
    let _e583 = cells_3;
    let _e587 = mesh;
    let _e592 = band;
    let _e594 = contrast;
    plage = ((smoothstep(0.21f, 0.424f, ((_e582 + (_e583 * 0.38f)) + (_e587 * 0.28f))) * _e592) * _e594);
    let _e599 = t_2;
    let _e602 = seed;
    pulse = pow((0.5f + (0.5f * sin(((_e599 * 2.34f) + _e602)))), 6f);
    let _e610 = surface;
    let _e615 = plage;
    let _e619 = pulse;
    let _e623 = activity_1;
    surface = (_e610 + (((vec3<f32>(1f, 0.74f, 0.47f) * _e615) * (0.149f + (0.368f * _e619))) * _e623));
    let _e626 = giant;
    if _e626 {
        let _e627 = surface;
        let _e639 = turbulence;
        surface = (_e627 * mix(vec3<f32>(0.71f, 0.34f, 0.21f), vec3<f32>(1f, 1f, 1f), vec3(smoothstep(-0.73f, 0.11f, _e639))));
    }
    let _e644 = surface;
    return _e644;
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
    let _e86 = starData_1;
    let _e88 = uLook;
    z = dot(_e86.xyz, _e88);
    let _e91 = z;
    let _e94 = starData_1;
    if ((_e91 <= 0f) || (_e94.w <= 0f)) {
        return 0f;
    }
    let _e100 = starData_1;
    let _e102 = uRight;
    let _e104 = starData_1;
    let _e106 = uUp;
    p_13 = abs(vec2<f32>(dot(_e100.xyz, _e102), dot(_e104.xyz, _e106)));
    let _e111 = p_13;
    let _e112 = starData_1;
    let _e116 = z;
    let _e117 = uSize;
    frame = ((_e111 - vec2(_e112.w)) / max((_e116 * _e117), vec2(0.000001f)));
    let _e127 = frame;
    let _e129 = frame;
    cover = (1f - smoothstep(0.72f, 1.46f, max(_e127.x, _e129.y)));
    let _e135 = visibility_1;
    let _e136 = cover;
    let _e140 = starData_1;
    let _e142 = uSize;
    let _e144 = uSize;
    return ((_e135 * _e136) * smoothstep(0.0005f, 0.018f, (_e140.w / min(_e142.x, _e144.y))));
}

fn surveyStar(bg: vec3<f32>, rd_4: vec3<f32>, starData_2: vec4<f32>, profile_4: vec4<f32>, spectrum_2: vec4<f32>, pixel_8: f32, visibility_2: f32) -> vec3<f32> {
    var bg_1: vec3<f32>;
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
    var local_13: f32;
    var local_14: f32;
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

    bg_1 = bg;
    rd_5 = rd_4;
    starData_3 = starData_2;
    profile_5 = profile_4;
    spectrum_3 = spectrum_2;
    pixel_9 = pixel_8;
    visibility_3 = visibility_2;
    let _e96 = spectrum_3;
    tone_5 = _e96.xyz;
    let _e99 = starData_3;
    radius_2 = _e99.w;
    let _e102 = starData_3;
    light_1 = _e102.xyz;
    let _e105 = rd_5;
    let _e106 = light_1;
    facing_1 = dot(_e105, _e106);
    let _e109 = radius_2;
    let _e112 = facing_1;
    if ((_e109 <= 0f) || (_e112 <= 0f)) {
        let _e116 = bg_1;
        return _e116;
    }
    let _e117 = rd_5;
    let _e118 = rd_5;
    let _e119 = light_1;
    chord = cross(_e117, cross(_e118, _e119));
    let _e123 = chord;
    off_1 = length(_e123);
    let _e126 = off_1;
    let _e127 = radius_2;
    z_1 = (_e126 / max(_e127, 0.0000000001f));
    let _e132 = radius_2;
    let _e135 = profile_5;
    let _e139 = sq((_e135.x / 5772f));
    power = ((_e132 / 0.00465047f) * _e139);
    let _e142 = power;
    energy_4 = clamp(pow(_e142, 0.345f), 0.062f, 2.38f);
    let _e151 = radius_2;
    let _e152 = pixel_9;
    resolved = smoothstep(1.41f, 6f, (_e151 / _e152));
    let _e157 = uSize;
    optics = clamp((2f * _e157.y), 0.00001f, 1f);
    let _e167 = radius_2;
    let _e168 = optics;
    wide = (1f - smoothstep(0.018f, 0.151f, (_e167 / _e168)));
    let _e174 = pixel_9;
    let _e178 = energy_4;
    let _e181 = optics;
    bloomWidth = max((1.23f * _e174), ((0.00054f + (0.00192f * _e178)) * _e181));
    let _e186 = off_1;
    let _e187 = radius_2;
    d_3 = max(0f, (_e186 - _e187));
    let _e191 = tone_5;
    corona = _e191;
    let _e193 = spectrum_3;
    if (_e193.w == 1f) {
        let _e197 = corona;
        corona = (_e197 * vec3<f32>(1f, 0.68f, 0.56f));
    }
    let _e203 = energy_4;
    let _e205 = d_3;
    let _e209 = optics;
    let _e214 = d_3;
    let _e218 = optics;
    halo = (_e203 * ((0.177f * exp(((-(_e205) * 7.7f) / _e209))) + (0.106f * exp(((-(_e214) * 24f) / _e218)))));
    let _e225 = halo;
    let _e226 = wide;
    let _e229 = wide;
    halo = (_e225 * (_e226 + (0.27f * (1f - _e229))));
    let _e234 = halo;
    let _e235 = energy_4;
    let _e237 = wide;
    let _e242 = d_3;
    let _e244 = bloomWidth;
    let _e248 = radius_2;
    halo = (_e234 + ((_e235 * (0.381f + (_e237 * 0.64f))) * exp((-(_e242) / ((_e244 * 2.32f) + (0.027f * _e248))))));
    let _e255 = corona;
    let _e256 = halo;
    lens = (_e255 * _e256);
    let _e259 = wide;
    if (_e259 > 0f) {
        {
            let _e262 = off_1;
            let _e263 = bloomWidth;
            let _e265 = sq((_e262 / _e263));
            point = exp(-(_e265));
            let _e269 = chord;
            let _e270 = uRight;
            let _e272 = chord;
            let _e273 = uUp;
            s_1 = vec2<f32>(dot(_e269, _e270), dot(_e272, _e273));
            let _e277 = s_1;
            let _e280 = energy_4;
            let _e282 = optics;
            let _e284 = bloomWidth;
            b_1 = (abs(_e277) / vec2<f32>(((0.082f * _e280) * _e282), (_e284 * 0.47f)));
            let _e290 = s_1;
            let _e294 = energy_4;
            let _e296 = optics;
            let _e298 = bloomWidth;
            v_4 = (abs(_e290.yx) / vec2<f32>(((0.025f * _e294) * _e296), (_e298 * 0.42f)));
            let _e305 = b_1;
            let _e308 = b_1;
            let _e314 = v_4;
            let _e317 = v_4;
            rays = ((0.46f * exp((-(_e305.x) - _e308.y))) + (0.17f * exp((-(_e314.x) - _e317.y))));
            let _e324 = lens;
            let _e325 = corona;
            let _e326 = energy_4;
            let _e328 = wide;
            let _e330 = rays;
            let _e332 = d_3;
            let _e336 = optics;
            lens = (_e324 + (((_e325 * _e326) * _e328) * (_e330 + (0.266f * exp(((-(_e332) * 42f) / _e336))))));
            let _e343 = lens;
            let _e344 = corona;
            let _e350 = point;
            let _e353 = resolved;
            let _e358 = energy_4;
            lens = (_e343 + (((mix(_e344, vec3(1f), vec3(0.79f)) * _e350) * (1f - _e353)) * (1.27f + (1.97f * sqrt(_e358)))));
        }
    }
    let _e364 = lens;
    let _e365 = visibility_3;
    lens = (_e364 * _e365);
    let _e367 = z_1;
    let _e370 = radius_2;
    let _e371 = pixel_9;
    if ((_e367 > 2.26f) || (_e370 < (_e371 * 0.41f))) {
        let _e376 = bg_1;
        let _e377 = lens;
        return (_e376 + _e377);
    }
    let _e379 = chord;
    let _e380 = radius_2;
    closest_2 = (_e379 / vec3(_e380));
    let _e386 = z_1;
    let _e387 = z_1;
    mu_5 = sqrt(max(0f, (1f - (_e386 * _e387))));
    let _e395 = pixel_9;
    let _e397 = radius_2;
    aa = max(0.00001f, ((0.67f * _e395) / _e397));
    let _e403 = aa;
    let _e406 = aa;
    let _e408 = z_1;
    let _e413 = radius_2;
    let _e414 = pixel_9;
    cap_1 = ((1f - smoothstep((1f - _e403), (1f + _e406), _e408)) * smoothstep(0.41f, 1.66f, (_e413 / _e414)));
    let _e419 = pixel_9;
    let _e420 = radius_2;
    footprint_2 = (_e419 / _e420);
    let _e423 = bg_1;
    result_1 = _e423;
    let _e425 = cap_1;
    if (_e425 > 0f) {
        {
            let _e428 = closest_2;
            let _e429 = rd_5;
            let _e430 = mu_5;
            n_3 = normalize((_e428 - (_e429 * _e430)));
            let _e435 = n_3;
            let _e436 = mu_5;
            let _e437 = footprint_2;
            let _e438 = profile_5;
            let _e439 = spectrum_3;
            let _e440 = photosphere(_e435, _e436, _e437, _e438, _e439);
            disk_2 = _e440;
            let _e442 = disk_2;
            let _e443 = wide;
            let _e444 = tone_5;
            let _e447 = energy_4;
            disk_2 = (_e442 + ((_e443 * _e444) * (0.61f + (_e447 * 0.49f))));
            let _e453 = result_1;
            let _e454 = disk_2;
            let _e455 = cap_1;
            result_1 = mix(_e453, _e454, vec3(_e455));
        }
    }
    let _e458 = time;
    let _e460 = quiet;
    stellarTime = ((_e458 * (1f - _e460)) * 0.061f);
    let _e466 = spectrum_3;
    if (_e466.w == 2f) {
        local_14 = 0.17f;
    } else {
        let _e471 = spectrum_3;
        if (_e471.w == 1f) {
            local_13 = 0.59f;
        } else {
            local_13 = 1f;
        }
        let _e478 = local_13;
        local_14 = _e478;
    }
    let _e480 = local_14;
    chroma = _e480;
    let _e482 = z_1;
    if (_e482 > 0.682f) {
        {
            let _e485 = closest_2;
            let _e486 = z_1;
            rim = (_e485 / vec3(_e486));
            let _e490 = rim;
            let _e492 = profile_5;
            let _e494 = rot(_e492.y);
            let _e495 = rim;
            let _e497 = (_e494 * _e495.xz);
            rim.x = _e497.x;
            rim.z = _e497.y;
            let _e502 = rim;
            let _e505 = profile_5;
            let _e509 = stellarTime;
            let _e514 = noise3_((((_e502 * 13f) + vec3(_e505.w)) + vec3((_e509 * 0.42f))));
            flare_1 = _e514;
            let _e516 = rim;
            let _e519 = flare_1;
            let _e520 = stellarTime;
            let _e521 = z_1;
            let _e526 = noise3_(((_e516 * 78f) + (vec3<f32>(_e519, _e520, _e521) * 2.67f)));
            filament = _e526;
            let _e528 = rim;
            let _e533 = z_1;
            let _e536 = stellarTime;
            let _e540 = noise3_(((_e528 * 31f) + vec3<f32>(0f, 0f, ((_e533 * 1.13f) - _e536))));
            wind = _e540;
            let _e542 = flare_1;
            let _e545 = wind;
            flame = ((_e542 * 0.56f) + (_e545 * 0.44f));
            let _e552 = flame;
            let _e553 = sq(_e552);
            let _e557 = profile_5;
            extent = ((0.018f + (0.141f * _e553)) + (0.034f * _e557.z));
            let _e563 = z_1;
            tail = max(0f, (_e563 - 1f));
            let _e568 = tail;
            let _e570 = extent;
            let _e575 = flame;
            let _e576 = sq(_e575);
            let _e580 = filament;
            jets = (exp((-(_e568) / _e570)) * (0.063f + ((1.06f * _e576) * (0.37f + (0.96f * _e580)))));
            let _e587 = z_1;
            let _e594 = filament;
            coronaLine = exp((-(abs((_e587 - 1f))) / (0.005f + (0.012f * _e594))));
            let _e600 = spectrum_3;
            let _e604 = profile_5;
            let _e609 = tail;
            if (((_e600.w == 0f) && (_e604.x > 8300f)) && (_e609 > 0f)) {
                {
                    let _e613 = rim;
                    let _e616 = wind;
                    let _e623 = tail;
                    let _e626 = stellarTime;
                    let _e630 = noise3_((((_e613 * 201f) + vec3((_e616 * 2.7f))) + vec3<f32>(0f, 0f, ((_e623 * 2f) - _e626))));
                    streams = _e630;
                    let _e634 = profile_5;
                    heat = smoothstep(8300f, 16900f, _e634.x);
                    let _e639 = flare_1;
                    let _e642 = wind;
                    let _e646 = streams;
                    radiance = pow((((0.42f * _e639) + (0.39f * _e642)) + (0.53f * _e646)), 4f);
                    let _e652 = jets;
                    let _e653 = heat;
                    let _e654 = tail;
                    let _e660 = radiance;
                    jets = (_e652 + (((_e653 * exp((-(_e654) * 5.7f))) * _e660) * 0.31f));
                }
            }
            let _e665 = result_1;
            let _e666 = corona;
            let _e667 = chroma;
            let _e670 = coronaLine;
            let _e672 = jets;
            let _e674 = cap_1;
            let _e679 = resolved;
            result_1 = (_e665 + (((_e666 * _e667) * ((0.438f * _e670) + (_e672 * (1f - _e674)))) * _e679));
        }
    }
    let _e682 = z_1;
    if (_e682 < 1.46f) {
        let _e685 = result_1;
        let _e686 = rd_5;
        let _e687 = closest_2;
        let _e688 = mu_5;
        let _e689 = cap_1;
        let _e690 = profile_5;
        let _e691 = corona;
        let _e692 = footprint_2;
        let _e693 = prominences(_e686, _e687, _e688, _e689, _e690, _e691, _e692);
        let _e694 = resolved;
        result_1 = (_e685 + (_e693 * _e694));
    }
    let _e697 = result_1;
    let _e698 = lens;
    let _e701 = cap_1;
    return (_e697 + (_e698 * (1f - (0.94f * _e701))));
}

fn beltGrains(radial_1: vec3<f32>, seed_1: f32, beta: bool) -> vec3<f32> {
    var radial_2: vec3<f32>;
    var seed_2: f32;
    var beta_1: bool;
    var y_1: f32;
    var local_15: f32;
    var h: f32;
    var haze: f32;
    var fine_1: f32;
    var primary: f32;
    var secondary: f32;
    var wisps: f32;
    var knots: f32;
    var scatter: f32;
    var local_16: vec3<f32>;
    var mainColor: vec3<f32>;
    var dust: vec3<f32>;

    radial_2 = radial_1;
    seed_2 = seed_1;
    beta_1 = beta;
    let _e88 = radial_2;
    y_1 = _e88.y;
    let _e91 = beta_1;
    if _e91 {
        let _e92 = radial_2;
        local_15 = dot(_e92, vec3<f32>(0.078f, 0.99619f, -0.038f));
    } else {
        let _e99 = y_1;
        local_15 = _e99;
    }
    let _e101 = local_15;
    h = _e101;
    let _e103 = y_1;
    let _e106 = sq((_e103 / 0.084f));
    haze = exp(-(_e106));
    let _e110 = y_1;
    let _e113 = sq((_e110 / 0.018f));
    fine_1 = exp(-(_e113));
    let _e117 = y_1;
    let _e120 = sq((_e117 / 0.037f));
    primary = exp(-(_e120));
    let _e124 = h;
    let _e127 = sq((_e124 / 0.015f));
    secondary = exp(-(_e127));
    let _e131 = radial_2;
    let _e137 = seed_2;
    let _e140 = noise3_(((_e131 * vec3<f32>(16f, 57f, 16f)) + vec3(_e137)));
    wisps = _e140;
    let _e142 = radial_2;
    let _e148 = wisps;
    let _e153 = seed_2;
    let _e156 = noise3_((((_e142 * vec3<f32>(108f, 287f, 108f)) + vec3((_e148 * 1.95f))) + vec3(_e153)));
    knots = _e156;
    let _e160 = wisps;
    let _e164 = knots;
    scatter = ((0.339f + (0.764f * _e160)) + (0.421f * _e164));
    let _e168 = beta_1;
    if _e168 {
        local_16 = vec3<f32>(0.57f, 0.687f, 0.93f);
    } else {
        local_16 = vec3<f32>(0.747f, 0.719f, 0.608f);
    }
    let _e178 = local_16;
    mainColor = _e178;
    let _e180 = mainColor;
    let _e182 = haze;
    let _e185 = primary;
    let _e189 = fine_1;
    let _e191 = scatter;
    dust = (_e180 * (((0.227f * _e182) + (0.527f * _e185)) + ((0.83f * _e189) * _e191)));
    let _e196 = beta_1;
    if _e196 {
        let _e197 = dust;
        let _e202 = secondary;
        let _e206 = wisps;
        dust = (_e197 + ((vec3<f32>(0.91f, 0.522f, 0.266f) * _e202) * (0.41f + (0.6f * _e206))));
    }
    let _e211 = dust;
    let _e212 = scatter;
    return (_e211 * _e212);
}

fn debris(rd_6: vec3<f32>) -> vec3<f32> {
    var rd_7: vec3<f32>;
    var beta_2: bool;
    var local_17: f32;
    var first: f32;
    var b_2: f32;
    var perpendicular: vec3<f32>;
    var impact2_: f32;
    var dust_1: vec3<f32> = vec3(0f);
    var i_2: i32 = 0i;
    var u: f32;
    var local_18: f32;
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
    var local_19: f32;

    rd_7 = rd_6;
    let _e84 = dustKind;
    beta_2 = (_e84 == 2i);
    let _e88 = beta_2;
    if _e88 {
        local_17 = 46f;
    } else {
        local_17 = 145f;
    }
    let _e92 = local_17;
    first = _e92;
    let _e94 = rd_7;
    let _e99 = dustEye;
    let _e102 = first;
    let _e106 = beta_2;
    let _e109 = rd_7;
    let _e110 = dustEye;
    if (((abs(_e94.y) > (0.269f + ((2f * length(_e99)) / _e102))) && !(_e106)) && (dot(_e109, _e110) > 0f)) {
        return vec3(0f);
    }
    let _e117 = dustEye;
    let _e118 = rd_7;
    b_2 = dot(_e117, _e118);
    let _e121 = dustEye;
    let _e122 = rd_7;
    perpendicular = cross(_e121, _e122);
    let _e125 = perpendicular;
    let _e126 = perpendicular;
    impact2_ = dot(_e125, _e126);
    loop {
        let _e134 = i_2;
        if !((_e134 < 5i)) {
            break;
        }
        {
            let _e141 = i_2;
            u = ((f32(_e141) + 0.5f) / 5f);
            let _e148 = first;
            let _e149 = beta_2;
            if _e149 {
                local_18 = 227f;
            } else {
                local_18 = 429f;
            }
            let _e153 = local_18;
            let _e154 = u;
            let _e155 = u;
            r_2 = mix(_e148, _e153, (_e154 * _e155));
            let _e159 = r_2;
            let _e160 = r_2;
            let _e162 = impact2_;
            det = ((_e159 * _e160) - _e162);
            let _e165 = det;
            if (_e165 <= 0f) {
                continue;
            }
            let _e168 = det;
            let _e170 = b_2;
            t_3 = (sqrt(_e168) - _e170);
            let _e173 = t_3;
            if (_e173 <= 0f) {
                continue;
            }
            let _e176 = dustEye;
            let _e177 = rd_7;
            let _e178 = t_3;
            let _e181 = r_2;
            radial_3 = ((_e176 + (_e177 * _e178)) / vec3(_e181));
            let _e185 = radial_3;
            if (abs(_e185.y) > 0.286f) {
                continue;
            }
            let _e192 = r_2;
            let _e194 = r_2;
            let _e196 = det;
            let _e200 = r_2;
            let _e202 = t_3;
            edge_1 = (smoothstep(0f, ((0.065f * _e192) * _e194), _e196) * smoothstep(0f, (0.07f * _e200), _e202));
            let _e206 = dust_1;
            let _e207 = edge_1;
            let _e210 = u;
            let _e214 = radial_3;
            let _e215 = i_2;
            let _e219 = beta_2;
            let _e220 = beltGrains(_e214, (f32(_e215) * 3.11f), _e219);
            dust_1 = (_e206 + ((_e207 * (0.72f - (0.37f * _e210))) * _e220));
        }
        continuing {
            let _e138 = i_2;
            i_2 = (_e138 + 1i);
        }
    }
    let _e223 = beta_2;
    if !(_e223) {
        {
            let _e227 = r_3;
            let _e228 = r_3;
            let _e230 = impact2_;
            x = ((_e227 * _e228) - _e230);
            let _e233 = x;
            if (_e233 > 0f) {
                {
                    let _e236 = b_2;
                    let _e238 = x;
                    t_4 = (-(_e236) + sqrt(_e238));
                    let _e242 = dustEye;
                    let _e243 = rd_7;
                    let _e244 = t_4;
                    let _e247 = r_3;
                    radial_4 = ((_e242 + (_e243 * _e244)) / vec3(_e247));
                    let _e251 = radial_4;
                    let _e255 = sq((_e251.y / 0.042f));
                    let _e260 = t_4;
                    let _e265 = r_3;
                    let _e267 = r_3;
                    let _e269 = x;
                    hot_1 = ((exp(-(_e255)) * smoothstep(0f, 2.8f, _e260)) * smoothstep(0f, ((0.49f * _e265) * _e267), _e269));
                    let _e273 = dust_1;
                    let _e278 = hot_1;
                    dust_1 = (_e273 + ((vec3<f32>(1f, 0.51f, 0.207f) * _e278) * 1.64f));
                }
            }
        }
    }
    let _e283 = dust_1;
    let _e284 = beta_2;
    if _e284 {
        local_19 = 0.087f;
    } else {
        local_19 = 0.067f;
    }
    let _e288 = local_19;
    return (_e283 * _e288);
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
    var local_20: f32;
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
    let _e86 = dustEye;
    let _e87 = rd_9;
    b_3 = dot(_e86, _e87);
    let _e90 = time;
    let _e92 = quiet;
    t_5 = ((_e90 * (1f - _e92)) * 0.007f);
    let _e98 = dustEye;
    rEye = length(_e98);
    let _e101 = dustEye;
    let _e102 = rd_9;
    impact_1 = length(cross(_e101, _e102));
    loop {
        let _e108 = i_3;
        if !((_e108 < 3i)) {
            break;
        }
        {
            let _e115 = i_3;
            k = f32(_e115);
            let _e120 = k;
            let _e124 = t_5;
            let _e126 = k;
            r_4 = ((12.4f - (4.46f * _e120)) + (0.186f * sin((_e124 + (0.7f * _e126)))));
            let _e133 = r_4;
            let _e134 = r_4;
            let _e136 = impact_1;
            let _e137 = impact_1;
            det_1 = ((_e133 * _e134) - (_e136 * _e137));
            let _e141 = det_1;
            if (_e141 <= 0f) {
                continue;
            }
            let _e144 = rEye;
            let _e145 = r_4;
            if (_e144 > _e145) {
                local_20 = -1f;
            } else {
                local_20 = 1f;
            }
            let _e151 = local_20;
            let _e152 = det_1;
            let _e155 = b_3;
            depth = ((_e151 * sqrt(_e152)) - _e155);
            let _e158 = depth;
            let _e161 = rEye;
            let _e162 = r_4;
            let _e164 = impact_1;
            let _e168 = b_3;
            if ((_e158 <= 0f) || (((_e161 < _e162) && (_e164 < 1f)) && (_e168 < 0f))) {
                continue;
            }
            let _e173 = dustEye;
            let _e174 = depth;
            let _e175 = rd_9;
            let _e178 = r_4;
            p_14 = ((_e173 + (_e174 * _e175)) / vec3(_e178));
            let _e182 = p_14;
            let _e185 = t_5;
            let _e186 = k;
            let _e192 = noise3_(((_e182 * 3.47f) + vec3<f32>(_e185, (_e186 * 6.37f), 0f)));
            plume = _e192;
            let _e194 = p_14;
            let _e197 = k;
            let _e198 = plume;
            let _e201 = t_5;
            let _e204 = noise3_(((_e194 * 9.3f) + vec3<f32>(_e197, (_e198 * 1.84f), _e201)));
            cloud = _e204;
            let _e206 = p_14;
            let _e209 = plume;
            let _e210 = cloud;
            let _e211 = t_5;
            let _e216 = noise3_(((_e206 * 44f) + (vec3<f32>(_e209, _e210, _e211) * 2f)));
            flakes = _e216;
            let _e221 = plume;
            let _e224 = cloud;
            let _e228 = flakes;
            veil = smoothstep(0.35f, 0.82f, (((0.59f * _e221) + (0.31f * _e224)) + (0.1f * _e228)));
            let _e235 = det_1;
            let _e236 = r_4;
            let _e237 = r_4;
            limb_2 = smoothstep(0f, 0.19f, (_e235 / (_e236 * _e237)));
            let _e242 = veil;
            let _e243 = limb_2;
            let _e247 = k;
            let _e253 = depth;
            tau = (((_e242 * _e243) * (0.24f + (0.085f * _e247))) * smoothstep(0f, 0.84f, _e253));
            let _e265 = cloud;
            let _e266 = flakes;
            dust_2 = mix(vec3<f32>(0.228f, 0.064f, 0.035f), vec3<f32>(0.724f, 0.293f, 0.123f), vec3((_e265 * _e266)));
            let _e271 = color_3;
            let _e272 = dust_2;
            let _e273 = tau;
            color_3 = mix(_e271, _e272, vec3(_e273));
        }
        continuing {
            let _e112 = i_3;
            i_3 = (_e112 + 1i);
        }
    }
    let _e276 = color_3;
    return _e276;
}

fn photosphereCoverage(ray_1: vec3<f32>, lamp_2: vec4<f32>, pixel_10: f32) -> f32 {
    var ray_2: vec3<f32>;
    var lamp_3: vec4<f32>;
    var pixel_11: f32;
    var z_2: f32;
    var width_2: f32;

    ray_2 = ray_1;
    lamp_3 = lamp_2;
    pixel_11 = pixel_10;
    let _e88 = lamp_3;
    let _e92 = ray_2;
    let _e93 = lamp_3;
    if ((_e88.w <= 0f) || (dot(_e92, _e93.xyz) <= 0f)) {
        return 0f;
    }
    let _e100 = ray_2;
    let _e101 = lamp_3;
    let _e105 = lamp_3;
    z_2 = (length(cross(_e100, _e101.xyz)) / _e105.w);
    let _e111 = pixel_11;
    let _e113 = lamp_3;
    width_2 = max(0.00001f, ((0.67f * _e111) / _e113.w));
    let _e120 = width_2;
    let _e123 = width_2;
    let _e125 = z_2;
    let _e130 = lamp_3;
    let _e132 = pixel_11;
    return ((1f - smoothstep((1f - _e120), (1f + _e123), _e125)) * smoothstep(0.41f, 1.66f, (_e130.w / _e132)));
}

fn pv_main() {
    var rd_10: vec3<f32>;
    var shift: f32 = 1f;
    var deflection: vec3<f32> = vec3(0f);
    var b2_: f32;
    var g_1: f32;
    var cosine: f32;
    var bg_2: vec3<f32>;
    var alpha: f32;
    var pixel_12: f32;
    var glare: f32;
    var surface_1: f32;
    var k_1: f32;
    var local_21: vec3<f32>;
    var tone_6: vec3<f32>;

    let _e82 = vRay_1;
    rd_10 = normalize(_e82);
    let _e90 = localBeta;
    let _e91 = localBeta;
    b2_ = dot(_e90, _e91);
    let _e94 = b2_;
    if (_e94 >= 0.00000000000000000001f) {
        {
            let _e99 = b2_;
            g_1 = inverseSqrt(max(0.000001f, (1f - _e99)));
            let _e104 = rd_10;
            let _e105 = localBeta;
            cosine = dot(_e104, _e105);
            let _e108 = g_1;
            let _e109 = g_1;
            let _e110 = cosine;
            let _e112 = g_1;
            let _e119 = localBeta;
            deflection = ((_e108 * (((_e109 * _e110) / (_e112 + 1f)) - 1f)) * _e119);
            let _e121 = rd_10;
            let _e122 = deflection;
            rd_10 = normalize((_e121 + _e122));
            let _e126 = g_1;
            let _e128 = cosine;
            shift = (1f / (_e126 * (1f - _e128)));
        }
    }
    let _e134 = rd_10;
    let _e135 = dpdx(_e134);
    let _e137 = rd_10;
    let _e138 = pv_dFdy_2(_e137);
    pixel_12 = max(length(_e135), length(_e138));
    let _e142 = rd_10;
    let _e143 = sky(_e142);
    bg_2 = _e143;
    let _e144 = dustKind;
    let _e147 = dustKind;
    if ((_e144 == 2i) || (_e147 == 3i)) {
        let _e151 = bg_2;
        let _e152 = rd_10;
        let _e153 = debris(_e152);
        bg_2 = (_e151 + _e153);
    }
    let _e155 = starOne;
    let _e156 = glareMask;
    let _e158 = inLens(_e155, _e156.x);
    let _e159 = starTwo;
    let _e160 = glareMask;
    let _e162 = inLens(_e159, _e160.y);
    glare = max(_e158, _e162);
    let _e165 = bg_2;
    let _e167 = glare;
    let _e173 = uSize;
    bg_2 = (_e165 * (1f - ((_e167 * 0.857f) * (1f - smoothstep(0.015f, 0.23f, _e173.y)))));
    let _e180 = bg_2;
    let _e181 = rd_10;
    let _e182 = starOne;
    let _e183 = profileA;
    let _e184 = spectrumA;
    let _e185 = pixel_12;
    let _e186 = glareMask;
    let _e188 = surveyStar(_e180, _e181, _e182, _e183, _e184, _e185, _e186.x);
    bg_2 = _e188;
    let _e189 = starTwo;
    if (_e189.w > 0f) {
        let _e193 = bg_2;
        let _e194 = rd_10;
        let _e195 = starTwo;
        let _e196 = profileB;
        let _e197 = spectrumB;
        let _e198 = pixel_12;
        let _e199 = glareMask;
        let _e201 = surveyStar(_e193, _e194, _e195, _e196, _e197, _e198, _e199.y);
        bg_2 = _e201;
    }
    let _e202 = dustKind;
    if (_e202 == 1i) {
        let _e205 = bg_2;
        let _e206 = rd_10;
        let _e207 = ejecta(_e205, _e206);
        bg_2 = _e207;
    }
    let _e208 = rd_10;
    let _e209 = starOne;
    let _e210 = pixel_12;
    let _e211 = photosphereCoverage(_e208, _e209, _e210);
    let _e212 = rd_10;
    let _e213 = starTwo;
    let _e214 = pixel_12;
    let _e215 = photosphereCoverage(_e212, _e213, _e214);
    surface_1 = max(_e211, _e215);
    let _e218 = surface_1;
    let _e219 = glare;
    let _e225 = uSize;
    alpha = max(_e218, ((_e219 * 0.857f) * (1f - smoothstep(0.015f, 0.23f, _e225.y))));
    let _e231 = bg_2;
    let _e232 = lum;
    bg_2 = (_e231 * _e232);
    let _e234 = b2_;
    if (_e234 > 0.000000000001f) {
        {
            let _e237 = shift;
            k_1 = clamp(log2(_e237), -1f, 1f);
            let _e244 = k_1;
            if (_e244 > 0f) {
                let _e249 = k_1;
                let _e254 = k_1;
                let _e259 = k_1;
                local_21 = vec3<f32>((1f - (0.55f * _e249)), (1f - (0.09f * _e254)), (1f + (0.33f * _e259)));
            } else {
                let _e265 = k_1;
                let _e270 = k_1;
                let _e275 = k_1;
                local_21 = vec3<f32>((1f - (0.31f * _e265)), (1f + (0.4f * _e270)), (1f + (0.84f * _e275)));
            }
            let _e280 = local_21;
            tone_6 = _e280;
            let _e282 = bg_2;
            let _e283 = tone_6;
            let _e284 = shift;
            bg_2 = (_e282 * (_e283 * clamp(pow(_e284, 1.35f), 0.12f, 3f)));
        }
    }
    let _e292 = bg_2;
    let _e299 = bg_2;
    let _e314 = bg_2;
    bg_2 = mix(_e292, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e299 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e314));
    let _e317 = bg_2;
    let _e322 = clamp(_e317, vec3(0f), vec3(1f));
    let _e323 = alpha;
    pv_fragColor = vec4<f32>(_e322.x, _e322.y, _e322.z, _e323);
    return;
}

fn main_1() {
    let _e82 = pv_uniforms;
    uRight = _e82.pv_uRight;
    let _e84 = pv_uniforms;
    uUp = _e84.pv_uUp;
    let _e86 = pv_uniforms;
    uLook = _e86.pv_uLook;
    let _e88 = pv_uniforms;
    uSize = _e88.pv_uSize;
    let _e90 = pv_uniforms;
    starOne = _e90.pv_starOne;
    let _e92 = pv_uniforms;
    starTwo = _e92.pv_starTwo;
    let _e94 = pv_uniforms;
    glareMask = _e94.pv_glareMask;
    let _e96 = pv_uniforms;
    toChart = _e96.pv_toChart;
    let _e98 = pv_uniforms;
    spectrumA = _e98.pv_spectrumA;
    let _e100 = pv_uniforms;
    spectrumB = _e100.pv_spectrumB;
    let _e102 = pv_uniforms;
    profileA = _e102.pv_profileA;
    let _e104 = pv_uniforms;
    profileB = _e104.pv_profileB;
    let _e106 = pv_uniforms;
    dustKind = _e106.pv_dustKind;
    let _e108 = pv_uniforms;
    dustEye = _e108.pv_dustEye;
    let _e110 = pv_uniforms;
    starsTint = _e110.pv_starsTint;
    let _e112 = pv_uniforms;
    localBeta = _e112.pv_localBeta;
    let _e114 = pv_uniforms;
    time = _e114.pv_time;
    let _e116 = pv_uniforms;
    quiet = _e116.pv_quiet;
    let _e118 = pv_uniforms;
    scale_2 = _e118.pv_scale;
    let _e120 = pv_uniforms;
    lum = _e120.pv_lum;
    let _e122 = pv_uniforms;
    spin = _e122.pv_spin;
    let _e124 = pv_uniforms;
    externalAxis = _e124.pv_externalAxis;
    let _e126 = pv_uniforms;
    externalSeed = _e126.pv_externalSeed;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    main_1();
    let _e120 = pv_fragColor;
    return FragmentOutput(_e120);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`toChart`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`spectrumA`,type:`vec4`,count:1,array:!1,offset:176,stride:16,columns:1,rows:4,kind:`float`},{name:`spectrumB`,type:`vec4`,count:1,array:!1,offset:192,stride:16,columns:1,rows:4,kind:`float`},{name:`profileA`,type:`vec4`,count:1,array:!1,offset:208,stride:16,columns:1,rows:4,kind:`float`},{name:`profileB`,type:`vec4`,count:1,array:!1,offset:224,stride:16,columns:1,rows:4,kind:`float`},{name:`dustKind`,type:`int`,count:1,array:!1,offset:240,stride:4,columns:1,rows:1,kind:`int`},{name:`dustEye`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:312,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:320,stride:12,columns:1,rows:3,kind:`float`},{name:`externalAxis`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`externalSeed`,type:`float`,count:1,array:!1,offset:348,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:352,textures:[{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};