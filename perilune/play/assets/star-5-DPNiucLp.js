var e={label:`star-5`,vertex:`struct PeriluneUniforms {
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
    pv_shadowShift: f32,
    pv_plungeAge: f32,
    pv_plungeRate: f32,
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
    pv_shadowShift: f32,
    pv_plungeAge: f32,
    pv_plungeRate: f32,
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
var<private> time_3: f32;
var<private> quiet: f32;
var<private> scale_2: f32;
var<private> lum: f32;
var<private> spin: vec3<f32>;
var<private> shadowAngle: f32;
var<private> angleRows: f32;
var<private> diskCycle: f32;
var<private> diskRate: f32;
var<private> jetTime: f32;
var<private> shadowShift: f32;
var<private> plungeAge: f32;
var<private> plungeRate: f32;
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
@group(0) @binding(11)
var pv_kerrTable_texture: texture_2d<f32>;
@group(0) @binding(12)
var pv_kerrTable_sampler: sampler;
@group(0) @binding(13)
var pv_outerRays_texture: texture_2d<f32>;
@group(0) @binding(14)
var pv_outerRays_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e92 = value_1;
    let _e93 = dpdy(_e92);
    return -(_e93);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e92 = value_3;
    let _e93 = dpdy(_e92);
    return -(_e93);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e92 = value_5;
    let _e93 = dpdy(_e92);
    return -(_e93);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e92 = value_7;
    let _e93 = dpdy(_e92);
    return -(_e93);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e95 = v_1;
    return clamp(_e95, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e95 = v_3;
    let _e96 = v_3;
    return (_e95 * _e96);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e95 = a_1;
    c = cos(_e95);
    let _e98 = a_1;
    s = sin(_e98);
    let _e101 = c;
    let _e102 = s;
    let _e103 = s;
    let _e105 = c;
    return mat2x2<f32>(vec2<f32>(_e101, _e102), vec2<f32>(-(_e103), _e105));
}

fn ortho(a_2: vec3<f32>) -> vec3<f32> {
    var a_3: vec3<f32>;
    var local: vec3<f32>;

    a_3 = a_2;
    let _e95 = a_3;
    let _e96 = a_3;
    if (abs(_e96.y) > 0.96f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e110 = local;
    return normalize(cross(_e95, _e110));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_4: vec3<f32>;

    p_1 = p;
    let _e95 = p_1;
    a_4 = fract((vec3<f32>(_e95.xyx) * 0.1031f));
    let _e102 = a_4;
    let _e103 = a_4;
    let _e104 = a_4;
    a_4 = (_e102 + vec3(dot(_e103, (_e104.yzx + vec3(33.33f)))));
    let _e112 = a_4;
    let _e114 = a_4;
    let _e117 = a_4;
    return fract(((_e112.x + _e114.y) * _e117.z));
}

fn nz(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e95 = p_3;
    let _e103 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e95 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e103.x;
}

fn n3_(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e95 = p_5;
    let _e103 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e95 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e103.xyz;
}

fn fbm(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var f: f32;

    p_7 = p_6;
    let _e105 = p_7;
    let _e106 = nz(_e105);
    f = (0.5f * _e106);
    let _e109 = r;
    let _e110 = p_7;
    p_7 = (_e109 * _e110);
    let _e112 = f;
    let _e114 = p_7;
    let _e115 = nz(_e114);
    f = (_e112 + (0.25f * _e115));
    let _e118 = r;
    let _e119 = p_7;
    p_7 = (_e118 * _e119);
    let _e121 = f;
    let _e123 = p_7;
    let _e124 = nz(_e123);
    f = (_e121 + (0.14f * _e124));
    let _e127 = r;
    let _e128 = p_7;
    p_7 = (_e127 * _e128);
    let _e130 = f;
    let _e132 = p_7;
    let _e133 = nz(_e132);
    f = (_e130 + (0.075f * _e133));
    let _e136 = f;
    let _e138 = r;
    let _e139 = p_7;
    let _e141 = nz((_e138 * _e139));
    return (_e136 + (0.035f * _e141));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_1: vec3<f32>;
    var i: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e95 = p_9;
    f_1 = fract(_e95);
    let _e98 = p_9;
    i = floor(_e98);
    let _e101 = f_1;
    let _e102 = f_1;
    let _e106 = f_1;
    f_1 = ((_e101 * _e102) * (vec3(3f) - (2f * _e106)));
    let _e111 = i;
    let _e113 = f_1;
    let _e119 = i;
    a_5 = ((_e111.xy + _e113.xy) + (vec2<f32>(37f, 17f) * _e119.z));
    let _e124 = a_5;
    let _e125 = nz(_e124);
    let _e126 = a_5;
    let _e131 = nz((_e126 + vec2<f32>(37f, 17f)));
    let _e132 = f_1;
    return mix(_e125, _e131, _e132.z);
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
    let _e105 = uv_1;
    let _e106 = cells_1;
    let _e109 = cells_1;
    p_10 = (_e105 * vec2<f32>((_e106 * 2f), _e109));
    let _e113 = p_10;
    let _e115 = n3_(floor(_e113));
    data = _e115;
    let _e117 = footprint_1;
    let _e118 = p_10;
    let _e123 = data;
    d = (_e117 * ((fract(_e118) - vec2(0.16f)) - (_e123.xy * 0.68f)));
    let _e130 = fp_1;
    let _e131 = cells_1;
    pixel = (_e130 * _e131);
    let _e134 = pixel;
    if true {
        local_1 = 0.002f;
    } else {
        local_1 = 0.000001f;
    }
    let _e143 = local_1;
    radius = clamp((_e134 * 0.86f), _e143, 0.091f);
    let _e147 = d;
    let _e148 = d;
    let _e150 = radius;
    let _e151 = radius;
    q = (dot(_e147, _e148) / (_e150 * _e151));
    let _e155 = cutoff_1;
    let _e157 = data;
    let _e163 = pixel;
    brightness = (smoothstep(_e155, 1f, _e157.z) * (1f - smoothstep(0.085f, 0.29f, _e163)));
    let _e176 = data;
    let _e180 = energy_1;
    let _e182 = brightness;
    let _e184 = q;
    let _e188 = q;
    return (((mix(vec3<f32>(0.54f, 0.72f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(_e176.x)) * _e180) * _e182) * (exp(-(_e184)) + (0.067f * exp((-(_e188) * 0.16f)))));
}

fn sky(d_1: vec3<f32>) -> vec3<f32> {
    var d_2: vec3<f32>;
    var q_1: vec3<f32>;
    var uv_2: vec2<f32>;
    var dx: vec2<f32>;
    var dy: vec2<f32>;
    var rich: f32 = 0f;
    var dust: vec3<f32>;
    var bg: vec3<f32>;
    var fp_2: f32;
    var pin: vec3<f32>;

    d_2 = d_1;
    let _e95 = d_2;
    q_1 = _e95;
    let _e97 = q_1;
    let _e105 = rot(3.3979998f);
    let _e106 = q_1;
    let _e108 = (_e105 * _e106.xz);
    q_1.x = _e108.x;
    q_1.z = _e108.y;
    let _e113 = q_1;
    let _e116 = rot(0.92f);
    let _e117 = q_1;
    let _e119 = (_e116 * _e117.xy);
    q_1.x = _e119.x;
    q_1.y = _e119.y;
    let _e125 = q_1;
    let _e127 = q_1;
    let _e133 = q_1;
    uv_2 = vec2<f32>((0.5f + (atan2(_e125.z, _e127.x) * invTau)), (0.5f + (asin(clamp(_e133.y, -1f, 1f)) / PI)));
    let _e144 = uv_2;
    let _e145 = dpdx(_e144);
    dx = _e145;
    let _e147 = uv_2;
    let _e148 = pv_dFdy_1(_e147);
    dy = _e148;
    let _e151 = dx;
    let _e153 = dx;
    dx.x = (_e151.x - round(_e153.x));
    let _e158 = dy;
    let _e160 = dy;
    dy.x = (_e158.x - round(_e160.x));
    let _e166 = uv_2;
    let _e167 = dx;
    let _e168 = dy;
    let _e169 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e166, _e167, _e168);
    dust = _e169.xyz;
    let _e178 = dust;
    let _e183 = starsTint;
    bg = (vec3<f32>(0.003f, 0.007f, 0.018f) + (max(vec3(0f), (_e178 - vec3(0.043f))) * _e183));
    let _e187 = dx;
    let _e188 = dx;
    let _e190 = dy;
    let _e191 = dy;
    fp_2 = (sqrt((dot(_e187, _e188) + dot(_e190, _e191))) * 0.97f);
    let _e198 = uv_2;
    let _e199 = fp_2;
    let _e208 = pinLight(_e198, _e199, 64f, 0.78f, 1.48f, mat2x2<f32>(vec2<f32>(1f, 0f), vec2<f32>(0f, 1f)));
    let _e209 = uv_2;
    let _e210 = fp_2;
    let _e219 = pinLight(_e209, _e210, 256f, 0.76f, 0.81f, mat2x2<f32>(vec2<f32>(1f, 0f), vec2<f32>(0f, 1f)));
    let _e221 = uv_2;
    let _e222 = fp_2;
    let _e231 = pinLight(_e221, _e222, 768f, 0.71f, 0.46f, mat2x2<f32>(vec2<f32>(1f, 0f), vec2<f32>(0f, 1f)));
    pin = ((_e208 + _e219) + _e231);
    let _e234 = bg;
    let _e235 = pin;
    return (_e234 + _e235);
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
    var q_2: vec3<f32>;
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
    let _e101 = lamp_1;
    radius_1 = _e101.w;
    let _e104 = radius_1;
    if (_e104 <= 0f) {
        return vec3(0f);
    }
    let _e109 = lamp_1;
    light = _e109.xyz;
    let _e112 = rd_1;
    let _e113 = light;
    facing = dot(_e112, _e113);
    let _e116 = rd_1;
    let _e117 = facing;
    let _e118 = light;
    impact = (_e116 - (_e117 * _e118));
    let _e122 = impact;
    off = length(_e122);
    let _e125 = rd_1;
    let _e126 = light;
    dist = length((_e125 - _e126));
    let _e130 = radius_1;
    core = max(_e130, 0.0012f);
    let _e134 = core;
    if (_e134 > 0.22f) {
        let _e137 = facing;
        let _e144 = core;
        local_2 = (acos(clamp(_e137, -1f, 1f)) / asin(min(0.999999f, _e144)));
    } else {
        let _e148 = off;
        let _e149 = core;
        local_2 = (_e148 / _e149);
    }
    let _e152 = local_2;
    r_1 = _e152;
    let _e156 = r_1;
    let _e157 = fwidth(_e156);
    width = max(0.00001f, (0.5f * _e157));
    let _e161 = impact;
    let _e162 = uRight;
    let _e164 = impact;
    let _e165 = uUp;
    let _e168 = core;
    p_11 = (vec2<f32>(dot(_e161, _e162), dot(_e164, _e165)) / vec2(_e168));
    let _e172 = p_11;
    let _e174 = p_11;
    g = atan2(_e172.y, _e174.x);
    let _e178 = tone_1;
    let _e179 = energy_3;
    let _e182 = dist;
    let _e189 = dist;
    let _e197 = dist;
    result = ((_e178 * _e179) * (((0.19f * exp((-(_e182) * 6f))) + (0.45f * exp((-(_e189) * 17f)))) + (1.66f * exp((-(_e197) * 66f)))));
    let _e206 = result;
    let _e207 = tone_1;
    let _e208 = energy_3;
    let _e213 = dist;
    result = (_e206 + (((_e207 * _e208) * 0.106f) / vec3((0.115f + (_e213 * 7.9f)))));
    let _e220 = facing;
    if (_e220 <= 0f) {
        let _e223 = result;
        return _e223;
    }
    let _e224 = r_1;
    let _e227 = facing;
    if ((_e224 < 1.6f) && (_e227 > 0f)) {
        {
            let _e233 = off;
            let _e234 = core;
            let _e236 = sq((_e233 / _e234));
            mu = sqrt(max(0f, (1f - _e236)));
            let _e241 = impact;
            let _e242 = core;
            let _e245 = mu;
            let _e246 = light;
            n = ((_e241 / vec3(_e242)) - (_e245 * _e246));
            let _e250 = n;
            q_2 = (_e250 * 16f);
            let _e254 = time_3;
            t = (_e254 * 0.039f);
            let _e258 = q_2;
            let _e260 = q_2;
            let _e263 = t;
            let _e266 = noise3_(((_e260 * 0.36f) + vec3(_e263)));
            let _e270 = noise3_((_e258 + vec3((1.1f * _e266))));
            cells_2 = _e270;
            let _e272 = q_2;
            let _e275 = cells_2;
            let _e278 = t;
            let _e283 = noise3_((((_e272 * 0.63f) + vec3(_e275)) + vec3((_e278 * 0.17f))));
            swells = _e283;
            let _e285 = q_2;
            let _e288 = cells_2;
            let _e293 = t;
            let _e298 = noise3_((((_e285 * 3.4f) + vec3((_e288 * 2.7f))) + vec3((_e293 * 0.38f))));
            patches = _e298;
            let _e300 = q_2;
            let _e303 = patches;
            let _e308 = t;
            let _e311 = noise3_((((_e300 * 14f) + vec3((_e303 * 2.6f))) + vec3(_e308)));
            bubbles = _e311;
            let _e315 = swells;
            let _e318 = cells_2;
            spots = smoothstep(0.72f, 0.89f, ((_e315 * 0.69f) + (_e318 * 0.31f)));
            let _e326 = mu;
            let _e331 = swells;
            let _e335 = patches;
            let _e339 = bubbles;
            let _e343 = spots;
            limb = ((0.55f + (0.45f * _e326)) * ((((0.55f + (0.26f * _e331)) + (0.34f * _e335)) + (0.24f * _e339)) - (0.5f * _e343)));
            let _e350 = width;
            let _e353 = width;
            let _e355 = r_1;
            cap = (1f - smoothstep((1f - _e350), (1f + _e353), _e355));
            let _e362 = radius_1;
            far = (1f - smoothstep(0.025f, 0.16f, _e362));
            let _e366 = tone_1;
            let _e375 = mu;
            let _e380 = limb;
            color = (mix((_e366 * 0.8f), vec3<f32>(1f, 0.97f, 0.91f), vec3((0.22f + (0.24f * _e375)))) * _e380);
            let _e383 = color;
            let _e384 = tone_1;
            let _e386 = swells;
            let _e388 = swells;
            let _e391 = patches;
            color = (_e383 + (_e384 * (((0.55f * _e386) * _e388) + (0.09f * _e391))));
            let _e396 = result;
            let _e397 = color;
            let _e398 = tone_1;
            let _e399 = far;
            let _e404 = cap;
            result = mix(_e396, (_e397 + ((_e398 * _e399) * 1.5f)), vec3(_e404));
            let _e407 = g;
            let _e410 = r_1;
            let _e413 = t;
            let _e418 = fbm(vec2<f32>((_e407 * 40f), ((_e410 * 9f) - (_e413 * 1.3f))));
            flare = _e418;
            let _e420 = r_1;
            let _e428 = flare;
            let _e435 = flare;
            let _e437 = flare;
            streamer = (exp((-(abs((_e420 - 1f))) * mix(20f, 100f, (1f - _e428)))) * (0.2f + ((1.28f * _e435) * _e437)));
            let _e442 = result;
            let _e443 = tone_1;
            let _e444 = streamer;
            let _e446 = energy_3;
            result = (_e442 + ((_e443 * _e444) * _e446));
        }
    }
    let _e449 = r_1;
    if (_e449 > 1f) {
        {
            let _e452 = g;
            let _e455 = time_3;
            let _e458 = r_1;
            let _e464 = nz(vec2<f32>((_e452 * 41f), ((_e455 * 0.01f) + (sqrt(_e458) * 0.33f))));
            ray = _e464;
            let _e466 = result;
            let _e467 = tone_1;
            let _e470 = ray;
            let _e472 = ray;
            let _e478 = r_1;
            result = (_e466 + ((_e467 * (0.136f + ((0.38f * _e470) * _e472))) * exp((-4.8f * (_e478 - 1f)))));
        }
    }
    let _e485 = impact;
    let _e486 = uRight;
    let _e488 = impact;
    let _e489 = uUp;
    b = vec2<f32>(dot(_e485, _e486), dot(_e488, _e489));
    let _e496 = radius_1;
    far_1 = (1f - smoothstep(0.028f, 0.12f, _e496));
    let _e500 = b;
    let _e506 = b;
    let _e514 = b;
    let _e520 = b;
    bloom = (exp(((-(abs(_e500.y)) * 435f) - (abs(_e506.x) * 7f))) + (0.32f * exp(((-(abs(_e514.y)) * 95f) - (abs(_e520.x) * 6f)))));
    let _e530 = result;
    let _e531 = tone_1;
    let _e532 = energy_3;
    let _e534 = far_1;
    let _e537 = bloom;
    let _e540 = b;
    let _e546 = b;
    result = (_e530 + (((_e531 * _e532) * _e534) * ((0.47f * _e537) + (0.18f * exp(((-(abs(_e540.x)) * 490f) - (abs(_e546.y) * 30f)))))));
    let _e557 = result;
    return _e557;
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
    let _e103 = textureDimensions(pv_nativePaths_texture, 0i);
    count = f32(vec2<i32>(_e103).x);
    let _e108 = tc_1;
    let _e109 = center;
    if (_e108 < _e109) {
        local_3 = -1f;
    } else {
        local_3 = 1f;
    }
    let _e115 = local_3;
    side = _e115;
    let _e117 = tc_1;
    let _e118 = center;
    let _e121 = side;
    if (_e121 < 0f) {
        let _e124 = center;
        local_4 = _e124;
    } else {
        let _e126 = center;
        local_4 = (1f - _e126);
    }
    let _e129 = local_4;
    x = (abs((_e117 - _e118)) / _e129);
    let _e133 = side;
    let _e134 = x;
    let _e139 = count;
    f_2 = (((1f + (_e133 * sqrt(_e134))) * (0.5f * _e139)) - 0.5f);
    let _e145 = side;
    if (_e145 < 0f) {
        local_5 = 0f;
    } else {
        let _e150 = count;
        local_5 = (0.5f * _e150);
    }
    let _e153 = local_5;
    lo = _e153;
    let _e155 = lo;
    let _e157 = count;
    hi = ((_e155 + (0.5f * _e157)) - 1f);
    let _e163 = f_2;
    let _e164 = lo;
    let _e165 = hi;
    g_1 = clamp(_e163, _e164, _e165);
    let _e168 = g_1;
    let _e170 = hi;
    let _e171 = g_1;
    let _e176 = g_1;
    return vec3<f32>(floor(_e168), min(_e170, (floor(_e171) + 1f)), fract(_e176));
}

fn radialValue(bins: vec3<f32>, row: i32) -> f32 {
    var bins_1: vec3<f32>;
    var row_1: i32;
    var a_6: f32;
    var b_1: f32;

    bins_1 = bins;
    row_1 = row;
    let _e98 = bins_1;
    let _e101 = row_1;
    let _e104 = textureLoad(pv_nativePaths_texture, vec2<i32>(i32(_e98.x), _e101), 0i);
    a_6 = _e104.x;
    let _e107 = bins_1;
    let _e110 = row_1;
    let _e113 = textureLoad(pv_nativePaths_texture, vec2<i32>(i32(_e107.y), _e110), 0i);
    b_1 = _e113.x;
    let _e116 = a_6;
    let _e117 = b_1;
    let _e118 = bins_1;
    return mix(_e116, _e117, _e118.z);
}

fn rayEscape(tc_2: f32) -> f32 {
    var tc_3: f32;

    tc_3 = tc_2;
    let _e96 = tc_3;
    let _e97 = radialBins(_e96);
    let _e99 = textureDimensions(pv_nativePaths_texture, 0i);
    let _e104 = radialValue(_e97, (vec2<i32>(_e99).y - 1i));
    return _e104;
}

fn inverseRadius(tc_4: f32, phi: f32) -> f32 {
    var tc_5: f32;
    var phi_1: f32;
    var steps: i32;
    var u: f32;
    var bins_2: vec3<f32>;

    tc_5 = tc_4;
    phi_1 = phi;
    let _e99 = textureDimensions(pv_nativePaths_texture, 0i);
    steps = (vec2<i32>(_e99).y - 2i);
    let _e105 = phi_1;
    let _e113 = steps;
    u = (clamp((_e105 / 9.424778f), 0f, 1f) * f32(_e113));
    let _e117 = tc_5;
    let _e118 = radialBins(_e117);
    bins_2 = _e118;
    let _e120 = bins_2;
    let _e121 = u;
    let _e123 = radialValue(_e120, i32(_e121));
    let _e124 = bins_2;
    let _e125 = steps;
    let _e126 = u;
    let _e131 = radialValue(_e124, min(_e125, (i32(_e126) + 1i)));
    let _e132 = u;
    return mix(_e123, _e131, fract(_e132));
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
    var shape: f32;
    var ripple: f32;
    var threads: f32;
    var thin: f32;
    var gasVolume: f32;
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
    let _e104 = inv_1;
    let _e107 = inv_1;
    if ((_e104 <= 0.00001f) || (_e107 > 0.336f)) {
        return vec4(0f);
    }
    let _e114 = inv_1;
    r_2 = (1f / _e114);
    let _e119 = r_2;
    let _e120 = edge;
    if (_e119 > _e120) {
        return vec4(0f);
    }
    let _e125 = edge;
    let _e128 = edge;
    let _e129 = r_2;
    let _e134 = r_2;
    fall = ((1f - smoothstep((_e125 * 0.43f), _e128, _e129)) * smoothstep(2.995f, 3.37f, _e134));
    let _e138 = n_2;
    let _e140 = n_2;
    angle = atan2(_e138.z, _e140.x);
    let _e144 = diskCycle;
    cycle = _e144;
    let _e146 = inv_1;
    omega = pow((_e146 * 3f), 1.5f);
    let _e152 = cycle;
    track = (_e152 * 0.091f);
    let _e156 = track;
    age = fract(_e156);
    let _e159 = track;
    other = fract((_e159 + 0.5f));
    let _e164 = r_2;
    radial = log(_e164);
    let _e167 = radial;
    let _e170 = angle;
    let _e173 = radial;
    k = ((_e167 * 6.37f) + (sin(((_e170 * 3f) + (_e173 * 8f))) * 0.082f));
    let _e182 = angle;
    let _e183 = age;
    let _e186 = omega;
    let _e189 = radial;
    let _e193 = k;
    a_7 = vec2<f32>(((_e182 + ((_e183 * 10.99f) * _e186)) + (_e189 * 0.79f)), _e193);
    let _e196 = angle;
    let _e197 = other;
    let _e200 = omega;
    let _e203 = radial;
    let _e207 = k;
    z = vec2<f32>(((_e196 + ((_e197 * 10.99f) * _e200)) + (_e203 * 0.79f)), _e207);
    let _e210 = angle;
    let _e212 = angle;
    seed = vec2<f32>(cos(_e210), sin(_e212));
    let _e216 = seed;
    let _e219 = radial;
    let _e224 = cycle;
    let _e230 = fbm((((_e216 * 2.7f) + vec2((_e219 * 3.4f))) + vec2(sin((_e224 * 0.21f)))));
    vortex = _e230;
    let _e233 = a_7;
    let _e236 = vortex;
    a_7.y = (_e233.y + (0.31f * _e236));
    let _e240 = z;
    let _e243 = vortex;
    z.y = (_e240.y + (0.31f * _e243));
    let _e246 = a_7;
    let _e249 = a_7;
    ta = vec2<f32>(sin(_e246.x), cos(_e249.x));
    let _e254 = z;
    let _e257 = z;
    tz = vec2<f32>(sin(_e254.x), cos(_e257.x));
    let _e265 = age;
    weight = smoothstep(0f, 1f, abs(((2f * _e265) - 1f)));
    let _e272 = ta;
    let _e276 = a_7;
    let _e282 = fbm(((_e272 * 4f) + vec2<f32>(1f, (_e276.y * 2.8f))));
    let _e283 = tz;
    let _e287 = z;
    let _e293 = fbm(((_e283 * 4f) + vec2<f32>(1f, (_e287.y * 2.8f))));
    let _e294 = weight;
    shape = mix(_e282, _e293, _e294);
    let _e298 = seed;
    let _e300 = radial;
    let _e304 = k;
    let _e306 = shape;
    let _e311 = vortex;
    let _e316 = fbm(((44f * _e298) + vec2<f32>((_e300 * 33f), (((68f * _e304) + (_e306 * 2.6f)) + (1.6f * _e311)))));
    ripple = _e316;
    let _e318 = ta;
    let _e319 = tz;
    let _e320 = weight;
    let _e326 = k;
    let _e330 = shape;
    let _e334 = vortex;
    let _e339 = fbm(((mix(_e318, _e319, vec2(_e320)) * 18f) + vec2<f32>(1f, (((_e326 * 18f) + (6f * _e330)) + (1.8f * _e334)))));
    threads = _e339;
    let _e341 = k;
    let _e345 = threads;
    let _e348 = vortex;
    thin = ((sin((((_e341 * 16f) + (3.6f * _e345)) + (_e348 * 5f))) * 0.5f) + 0.5f);
    let _e360 = shape;
    let _e364 = threads;
    let _e370 = ripple;
    let _e376 = thin;
    let _e379 = sat(((((0.18f + (0.9f * _e360)) + (0.37f * (_e364 - 0.48f))) + (0.22f * (_e370 - 0.51f))) + (0.06f * _e376)));
    gasVolume = _e379;
    let _e383 = gasVolume;
    m = smoothstep(0.04f, 1f, _e383);
    let _e389 = inv_1;
    let _e395 = E_1;
    let _e396 = L_1;
    let _e398 = inv_1;
    let _e400 = inv_1;
    let _e402 = inv_1;
    g_2 = (sqrt(max(0f, (1f - (1.5f * _e389)))) / max(0.000001f, (_e395 + (_e396 * sqrt((((0.5f * _e398) * _e400) * _e402))))));
    let _e410 = inv_1;
    let _e417 = inv_1;
    source = ((pow((_e410 * 4f), 3f) * max(0f, (1f - sqrt((_e417 * 3f))))) / 0.134f);
    let _e427 = source;
    let _e428 = g_2;
    let _e432 = fall;
    bolometric = ((_e427 * pow(_e428, 3f)) * _e432);
    let _e436 = bolometric;
    let _e442 = m;
    let _e444 = m;
    let _e448 = ripple;
    intensity = (pow(max(0f, _e436), 0.49f) * ((0.27f + ((1.16f * _e442) * _e444)) + (0.18f * _e448)));
    let _e454 = source;
    let _e458 = g_2;
    let _e462 = exposure_1;
    temp = ((pow(max(0f, _e454), 0.25f) * _e458) / (1f + (0.62f * _e462)));
    let _e484 = cold;
    let _e485 = warm;
    let _e488 = temp;
    col = mix(_e484, _e485, vec3(smoothstep(0.09f, 0.64f, _e488)));
    let _e493 = col;
    let _e494 = hot;
    let _e497 = temp;
    col = mix(_e493, _e494, vec3(smoothstep(0.57f, 1.29f, _e497)));
    let _e501 = col;
    let _e502 = hot;
    let _e510 = temp;
    col = mix(_e501, (_e502 + vec3<f32>(0.06f, 0.32f, 0.72f)), vec3(smoothstep(1.15f, 1.8f, _e510)));
    let _e514 = col;
    let _e515 = intensity;
    let _e516 = emit;
    col = (_e514 * (_e515 * _e516));
    let _e519 = fall;
    let _e522 = m;
    let _e525 = sat((0.28f + (1.3f * _e522)));
    let _e528 = edge;
    let _e531 = edge;
    let _e534 = r_2;
    opacity = ((_e519 * _e525) * (1f - (smoothstep((_e528 * 0.16f), (_e531 * 0.67f), _e534) * 0.61f)));
    let _e541 = col;
    let _e542 = opacity;
    return vec4<f32>(_e541.x, _e541.y, _e541.z, _e542);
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
    let _e102 = relative_1;
    let _e103 = spin;
    c_1 = dot(_e102, _e103);
    let _e108 = c_1;
    let _e109 = c_1;
    s_1 = max(0.002f, (1f - (_e108 * _e109)));
    let _e114 = rEye_1;
    let _e115 = O_1;
    let _e116 = spin;
    let _e118 = c_1;
    let _e120 = O_1;
    let _e121 = relative_1;
    let _e125 = s_1;
    t_1 = ((_e114 * ((dot(_e115, _e116) * _e118) - dot(_e120, _e121))) / _e125);
    let _e128 = t_1;
    if (_e128 <= 0f) {
        return vec3(0f);
    }
    let _e133 = O_1;
    let _e134 = rEye_1;
    let _e136 = t_1;
    let _e137 = relative_1;
    loc = ((_e133 * _e134) + (_e136 * _e137));
    let _e141 = spin;
    let _e142 = loc;
    h = dot(_e141, _e142);
    let _e145 = h;
    z_1 = abs(_e145);
    let _e148 = loc;
    let _e149 = spin;
    let _e150 = h;
    perp = (_e148 - (_e149 * _e150));
    let _e154 = perp;
    let _e155 = side_2;
    x_1 = dot(_e154, _e155);
    let _e158 = perp;
    R = length(_e158);
    let _e161 = z_1;
    let _e164 = jetTime;
    phase = ((_e161 * 0.69f) - (_e164 * 0.61f));
    let _e170 = z_1;
    w = (0.49f + (pow(_e170, 0.76f) * 0.106f));
    let _e177 = R;
    let _e178 = w;
    r_3 = (_e177 / _e178);
    let _e183 = z_1;
    rise = smoothstep(2.9f, 5.1f, _e183);
    let _e186 = phase;
    let _e191 = phase;
    let _e193 = x_1;
    wave = ((sin(_e186) * 0.12f) + (cos(((0.32f * _e191) + (_e193 * 0.48f))) * 0.14f));
    let _e204 = r_3;
    let _e206 = r_3;
    spine = exp(((-6f * _e204) * _e206));
    let _e210 = r_3;
    let _e213 = wave;
    let _e217 = sq((((_e210 - 0.7f) - _e213) * 5f));
    rim = exp(-(_e217));
    let _e221 = x_1;
    let _e222 = w;
    let _e226 = phase;
    let _e229 = wave;
    let _e234 = fbm(vec2<f32>(((_e221 / _e222) * 4.4f), ((_e226 * 0.41f) + (_e229 * 1.6f))));
    thread = _e234;
    let _e239 = thread;
    let _e244 = phase;
    let _e247 = x_1;
    let _e251 = thread;
    knots = smoothstep(0.09f, 0.99f, ((0.43f * _e239) + (0.51f * (0.5f + (0.5f * sin((((_e244 * 0.85f) + (_e247 * 1.5f)) + (_e251 * 4f))))))));
    let _e262 = r_3;
    let _e264 = r_3;
    sheet = exp(((-(_e262) * _e264) * 1.34f));
    let _e270 = rise;
    let _e273 = thread;
    let _e277 = h;
    if (_e277 < 0f) {
        local_6 = 0.28f;
    } else {
        local_6 = 1f;
    }
    let _e283 = local_6;
    let _e286 = z_1;
    power = (((_e270 * (0.42f + (0.58f * _e273))) * _e283) * pow((1f + (_e286 * 0.034f)), -1.15f));
    let _e299 = spine;
    let _e307 = rim;
    col_1 = (((vec3<f32>(0.45f, 0.94f, 1.74f) * _e299) * 2.66f) + ((vec3<f32>(0.1f, 0.31f, 0.89f) * _e307) * 0.91f));
    let _e313 = col_1;
    let _e318 = sheet;
    let _e321 = knots;
    col_1 = (_e313 + ((vec3<f32>(0.28f, 0.65f, 1.38f) * _e318) * (0.61f + (_e321 * 2f))));
    let _e327 = col_1;
    let _e332 = r_3;
    let _e334 = r_3;
    let _e341 = thread;
    col_1 = (_e327 + ((vec3<f32>(0.14f, 0.28f, 0.61f) * exp(((-(_e332) * _e334) * 0.143f))) * (0.27f + _e341)));
    let _e345 = col_1;
    let _e346 = power;
    return (_e345 * _e346);
}

fn fallCone(a_8: f32) -> vec2<f32> {
    var a_9: f32;
    var x_2: f32;
    var local_7: f32;
    var tc_6: f32;
    var packedAngles: vec4<f32>;

    a_9 = a_8;
    let _e96 = a_9;
    let _e97 = shadowAngle;
    x_2 = (_e96 / _e97);
    let _e100 = x_2;
    if (_e100 < 1f) {
        let _e107 = x_2;
        local_7 = (0.25f * (1f - sqrt(max(0f, (1f - _e107)))));
    } else {
        let _e117 = x_2;
        let _e120 = shadowAngle;
        local_7 = (0.25f + (0.75f * sqrt(max(0f, (log(max(1f, _e117)) / log((PI / _e120)))))));
    }
    let _e129 = local_7;
    tc_6 = _e129;
    let _e131 = tc_6;
    let _e135 = textureSampleLevel(pv_fallCurves_texture, pv_fallCurves_sampler, vec2<f32>(_e131, 0.5f), 0f);
    packedAngles = _e135;
    let _e137 = packedAngles;
    let _e139 = packedAngles;
    return (_e137.xz + _e139.yw);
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
    let _e100 = cone_1;
    let _e102 = phi_3;
    let _e104 = cone_1;
    let _e106 = phi_3;
    sweep = min((_e100.x + _e102), (_e104.y - _e106));
    let _e110 = sweep;
    let _e113 = sweep;
    if ((_e110 < 0f) || (_e113 > 2.5f)) {
        return -1f;
    }
    let _e119 = sweep;
    let _e121 = impact_2;
    let _e122 = impact_2;
    let _e128 = impact_2;
    scaled = ((_e119 * sqrt((1f + (_e121 * _e122)))) / max(0.0000000001f, _e128));
    let _e132 = scaled;
    if (_e132 > 2.5f) {
        return -1f;
    }
    let _e138 = textureDimensions(pv_paths_texture, 0i);
    s_2 = vec2<f32>(vec2<i32>(_e138));
    let _e142 = impact_2;
    let _e143 = impact_2;
    let _e147 = scaled;
    coord = vec2<f32>((_e142 / (_e143 + 3f)), (_e147 / 2.5f));
    let _e153 = s_2;
    let _e157 = coord;
    let _e161 = s_2;
    let _e164 = textureSampleLevel(pv_paths_texture, pv_paths_sampler, ((vec2(0.5f) + ((_e153 - vec2(1f)) * _e157)) / _e161), 0f);
    return _e164.x;
}

fn lensImpact(impact_3: f32, cosAzimuth: f32, sine: f32) -> f32 {
    var impact_4: f32;
    var cosAzimuth_1: f32;
    var sine_1: f32;
    var uv_3: vec2<f32>;
    var s_3: vec2<f32>;
    var boundary: f32;
    var influence: f32;

    impact_4 = impact_3;
    cosAzimuth_1 = cosAzimuth;
    sine_1 = sine;
    let _e102 = cosAzimuth_1;
    let _e109 = sine_1;
    uv_3 = vec2<f32>((0.5f + (0.5f * clamp(_e102, -1f, 1f))), _e109);
    let _e113 = textureDimensions(pv_kerrTable_texture, 0i);
    s_3 = vec2<f32>(vec2<i32>(_e113));
    let _e118 = s_3;
    let _e122 = uv_3;
    let _e126 = s_3;
    let _e129 = textureSampleLevel(pv_kerrTable_texture, pv_kerrTable_sampler, ((vec2(0.5f) + ((_e118 - vec2(1f)) * _e122)) / _e126), 0f);
    boundary = _e129.x;
    let _e133 = boundary;
    let _e134 = impact_4;
    let _e137 = boundary;
    let _e138 = boundary;
    let _e141 = impact_4;
    influence = (smoothstep(0f, _e133, _e134) * (1f - smoothstep(_e137, (_e138 + 8f), _e141)));
    let _e146 = impact_4;
    let _e147 = boundary;
    let _e149 = influence;
    return (_e146 + ((critical - _e147) * _e149));
}

fn outwardAngle(aim: f32, uo: f32) -> f32 {
    var aim_1: f32;
    var uo_1: f32;
    var c_2: f32;
    var p2_: f32;
    var k_1: f32;
    var top: f32;
    var sum: f32 = 0f;
    var x_3: array<f32, 5> = array<f32, 5>(0.04691008f, 0.23076534f, 0.5f, 0.76923466f, 0.9530899f);
    var weight_1: array<f32, 5> = array<f32, 5>(0.11846344f, 0.23931433f, 0.28444445f, 0.23931433f, 0.11846344f);
    var i_1: i32 = 0i;
    var w_1: f32;
    var t_2: f32;

    aim_1 = aim;
    uo_1 = uo;
    let _e99 = aim_1;
    c_2 = max(0f, -(_e99));
    let _e104 = c_2;
    let _e105 = c_2;
    let _e109 = uo_1;
    p2_ = ((1f - (_e104 * _e105)) / (1f - _e109));
    let _e113 = p2_;
    let _e116 = uo_1;
    k_1 = (_e113 * (2f - (3f * _e116)));
    let _e121 = c_2;
    let _e122 = c_2;
    let _e124 = k_1;
    top = sqrt(((_e121 * _e122) + _e124));
    loop {
        let _e146 = i_1;
        if !((_e146 < 5i)) {
            break;
        }
        {
            let _e153 = c_2;
            let _e154 = top;
            let _e155 = i_1;
            let _e157 = x_3[_e155];
            w_1 = mix(_e153, _e154, _e157);
            let _e160 = i_1;
            let _e162 = x_3[_e160];
            let _e163 = w_1;
            let _e164 = c_2;
            let _e167 = top;
            let _e168 = c_2;
            t_2 = ((_e162 * (_e163 + _e164)) / (_e167 + _e168));
            let _e172 = sum;
            let _e173 = i_1;
            let _e175 = weight_1[_e173];
            let _e176 = w_1;
            let _e178 = w_1;
            let _e179 = w_1;
            let _e181 = p2_;
            let _e182 = t_2;
            let _e184 = t_2;
            let _e187 = uo_1;
            let _e191 = uo_1;
            let _e192 = t_2;
            sum = (_e172 + ((_e175 * _e176) * inverseSqrt(((_e178 * _e179) + (((_e181 * _e182) * _e184) * (((3f * _e187) - 1f) - (_e191 * _e192)))))));
        }
        continuing {
            let _e150 = i_1;
            i_1 = (_e150 + 1i);
        }
    }
    let _e201 = p2_;
    let _e204 = sum;
    let _e206 = top;
    let _e207 = c_2;
    let _e211 = aim_1;
    let _e216 = uo_1;
    let _e222 = uo_1;
    return ((((2f * sqrt(_e201)) * _e204) / (_e206 + _e207)) + (((max(0f, _e211) * 2f) * sqrt((1f - _e216))) / (2f - (3f * _e222))));
}

fn outwardRadius(sweep_1: f32, impact_5: f32) -> f32 {
    var sweep_2: f32;
    var impact_6: f32;
    var scaled_1: f32;
    var s_4: vec2<f32>;
    var coord_1: vec2<f32>;

    sweep_2 = sweep_1;
    impact_6 = impact_5;
    let _e98 = sweep_2;
    let _e101 = sweep_2;
    if ((_e98 < 0f) || (_e101 > 2.5f)) {
        return -1f;
    }
    let _e107 = sweep_2;
    let _e109 = impact_6;
    let _e110 = impact_6;
    let _e116 = impact_6;
    scaled_1 = ((_e107 * sqrt((1f + (_e109 * _e110)))) / max(0.0000000001f, _e116));
    let _e120 = scaled_1;
    if (_e120 > 2.5f) {
        return -1f;
    }
    let _e126 = textureDimensions(pv_outerRays_texture, 0i);
    s_4 = vec2<f32>(vec2<i32>(_e126));
    let _e130 = impact_6;
    let _e131 = impact_6;
    let _e135 = scaled_1;
    coord_1 = vec2<f32>((_e130 / (_e131 + 3f)), (_e135 / 2.5f));
    let _e141 = s_4;
    let _e145 = coord_1;
    let _e149 = s_4;
    let _e152 = textureSampleLevel(pv_outerRays_texture, pv_outerRays_sampler, ((vec2(0.5f) + ((_e141 - vec2(1f)) * _e145)) / _e149), 0f);
    return _e152.x;
}

fn amber(heat: f32) -> vec3<f32> {
    var heat_1: f32;
    var c_3: vec3<f32>;

    heat_1 = heat;
    let _e106 = heat_1;
    c_3 = mix(vec3<f32>(0.54f, 0.129f, 0.036f), vec3<f32>(1f, 0.55f, 0.18f), vec3(smoothstep(0.1f, 0.74f, _e106)));
    let _e111 = c_3;
    let _e118 = heat_1;
    c_3 = mix(_e111, vec3<f32>(1.09f, 0.935f, 0.683f), vec3(smoothstep(0.64f, 1.18f, _e118)));
    let _e122 = c_3;
    let _e129 = heat_1;
    return mix(_e122, vec3<f32>(0.99f, 1f, 1.05f), vec3(smoothstep(1.18f, 1.9f, _e129)));
}

fn strand(p_12: vec2<f32>, footprint_2: f32) -> f32 {
    var p_13: vec2<f32>;
    var footprint_3: f32;

    p_13 = p_12;
    footprint_3 = footprint_2;
    let _e98 = p_13;
    let _e106 = footprint_3;
    let _e112 = textureSampleLevel(pv_gas_texture, pv_gas_sampler, ((_e98 + vec2(0.5f)) / vec2(256f)), clamp(log2(max(0.01f, _e106)), 0f, 6f));
    return _e112.x;
}

fn billow(p_14: vec2<f32>, footprint_4: f32) -> f32 {
    var p_15: vec2<f32>;
    var footprint_5: f32;
    var rotator: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var n_3: f32;

    p_15 = p_14;
    footprint_5 = footprint_4;
    let _e108 = p_15;
    let _e109 = footprint_5;
    let _e110 = strand(_e108, _e109);
    n_3 = (0.54f * _e110);
    let _e113 = rotator;
    let _e114 = p_15;
    p_15 = (_e113 * _e114);
    let _e116 = n_3;
    let _e118 = p_15;
    let _e119 = footprint_5;
    let _e122 = strand(_e118, (_e119 * 2.08f));
    n_3 = (_e116 + (0.27f * _e122));
    let _e125 = rotator;
    let _e126 = p_15;
    p_15 = (_e125 * _e126);
    let _e128 = n_3;
    let _e130 = p_15;
    let _e131 = footprint_5;
    let _e134 = strand(_e130, (_e131 * 4.34f));
    n_3 = (_e128 + (0.13f * _e134));
    let _e137 = n_3;
    let _e139 = rotator;
    let _e140 = p_15;
    let _e142 = footprint_5;
    let _e145 = strand((_e139 * _e140), (_e142 * 9f));
    return (_e137 + (0.06f * _e145));
}

fn gilt(u_1: f32, n_4: vec3<f32>, L_2: f32, E_2: f32, plunge: f32, scale: f32, phi_4: f32) -> vec4<f32> {
    var u_2: f32;
    var n_5: vec3<f32>;
    var L_3: f32;
    var E_3: f32;
    var plunge_1: f32;
    var scale_1: f32;
    var phi_5: f32;
    var r_4: f32;
    var edge_1: f32;
    var lr: f32;
    var az: f32;
    var speed: f32;
    var blur: f32;
    var lag: f32;
    var cycle_1: f32;
    var h_1: f32;
    var life: f32;
    var alt: f32;
    var w_2: f32;
    var a_10: vec2<f32>;
    var b_2: vec2<f32>;
    var p_16: vec2<f32>;
    var whirl: f32;
    var broad: f32;
    var k_2: f32;
    var low: f32;
    var mid: f32;
    var fine: f32;
    var ring: f32;
    var orbit: f32;
    var drift: vec2<f32>;
    var cloud: f32;
    var veil: f32;
    var clumps: f32;
    var grain: f32;
    var structure: f32;
    var arms: f32;
    var striae: f32;
    var density: f32;
    var sector: f32;
    var knot: f32;
    var filament: f32;
    var g_3: f32;
    var source_1: f32;
    var heat_2: f32;
    var flux: f32;
    var color_1: f32;
    var light_1: vec3<f32>;
    var vapor: vec3<f32>;
    var alpha: f32;

    u_2 = u_1;
    n_5 = n_4;
    L_3 = L_2;
    E_3 = E_2;
    plunge_1 = plunge;
    scale_1 = scale;
    phi_5 = phi_4;
    let _e109 = u_2;
    r_4 = (1f / _e109);
    let _e114 = r_4;
    let _e119 = r_4;
    edge_1 = (smoothstep(3f, 3.18f, _e114) * (1f - smoothstep(13f, 26f, _e119)));
    let _e124 = r_4;
    lr = log((_e124 / 3f));
    let _e129 = n_5;
    let _e131 = n_5;
    az = atan2(_e129.z, _e131.x);
    let _e137 = r_4;
    speed = (14.6969385f / (pow((2f * _e137), 1.5f) + 1f));
    let _e145 = quiet;
    let _e148 = diskRate;
    let _e149 = speed;
    blur = max(_e145, smoothstep(2f, 11f, (_e148 * _e149)));
    let _e154 = r_4;
    let _e155 = phi_5;
    let _e159 = phi_5;
    lag = (((_e154 * cos(_e155)) - (critical * max(0f, (_e159 - PI)))) / 7.3484693f);
    let _e168 = diskCycle;
    let _e169 = lag;
    cycle_1 = (_e168 + _e169);
    let _e172 = cycle_1;
    h_1 = (_e172 * 0.098f);
    let _e176 = h_1;
    life = fract(_e176);
    let _e179 = h_1;
    alt = fract((_e179 + 0.5f));
    let _e186 = life;
    w_2 = smoothstep(0f, 1f, abs(((_e186 * 2f) - 1f)));
    let _e194 = az;
    let _e195 = life;
    let _e198 = speed;
    let _e202 = az;
    let _e203 = life;
    let _e206 = speed;
    a_10 = vec2<f32>(cos((_e194 + ((_e195 * 10.20408f) * _e198))), sin((_e202 + ((_e203 * 10.20408f) * _e206))));
    let _e212 = az;
    let _e213 = alt;
    let _e216 = speed;
    let _e220 = az;
    let _e221 = alt;
    let _e224 = speed;
    b_2 = vec2<f32>(cos((_e212 + ((_e213 * 10.20408f) * _e216))), sin((_e220 + ((_e221 * 10.20408f) * _e224))));
    let _e230 = a_10;
    let _e231 = b_2;
    let _e232 = w_2;
    p_16 = mix(_e230, _e231, vec2(_e232));
    let _e236 = az;
    let _e239 = lr;
    let _e243 = cycle_1;
    whirl = (sin((((_e236 * 2f) + (_e239 * 6.2f)) + (_e243 * 0.35f))) * 0.24f);
    let _e251 = n_5;
    let _e255 = lr;
    let _e258 = lr;
    let _e261 = whirl;
    let _e265 = scale_1;
    let _e268 = billow(((_e251.xz * 5.6f) + vec2<f32>((_e255 * 4f), ((_e258 * 7f) + _e261))), (_e265 * 5f));
    broad = _e268;
    let _e270 = lr;
    let _e273 = whirl;
    let _e276 = broad;
    k_2 = (((_e270 * 10.9f) + _e273) + (0.39f * _e276));
    let _e280 = a_10;
    let _e283 = k_2;
    let _e286 = k_2;
    let _e291 = scale_1;
    let _e294 = billow(((_e280 * 6.2f) + vec2<f32>((_e283 * 1.35f), (_e286 * 0.72f))), (_e291 * 11f));
    let _e295 = b_2;
    let _e298 = k_2;
    let _e301 = k_2;
    let _e306 = scale_1;
    let _e309 = billow(((_e295 * 6.2f) + vec2<f32>((_e298 * 1.35f), (_e301 * 0.72f))), (_e306 * 11f));
    let _e310 = w_2;
    low = mix(_e294, _e309, _e310);
    let _e313 = p_16;
    let _e316 = k_2;
    let _e319 = k_2;
    let _e322 = low;
    let _e328 = scale_1;
    let _e331 = billow(((_e313 * 11.6f) + vec2<f32>((_e316 * 1.73f), ((_e319 * 4.31f) + (_e322 * 1.69f)))), (_e328 * 37f));
    mid = _e331;
    let _e333 = p_16;
    let _e336 = k_2;
    let _e339 = k_2;
    let _e342 = mid;
    let _e348 = scale_1;
    let _e351 = billow(((_e333 * 26f) + vec2<f32>((_e336 * 5.7f), ((_e339 * 15f) + (_e342 * 2.7f)))), (_e348 * 120f));
    fine = _e351;
    let _e353 = lr;
    let _e356 = n_5;
    let _e360 = mid;
    let _e365 = scale_1;
    let _e368 = strand(vec2<f32>((_e353 * 103f), ((_e356.z * 1.61f) + (_e360 * 1.4f))), (_e365 * 87f));
    ring = _e368;
    let _e370 = az;
    let _e371 = cycle_1;
    orbit = (_e370 + (_e371 * 0.331f));
    let _e376 = orbit;
    let _e378 = orbit;
    drift = vec2<f32>(cos(_e376), sin(_e378));
    let _e382 = drift;
    let _e385 = k_2;
    let _e388 = k_2;
    let _e391 = mid;
    let _e397 = scale_1;
    let _e400 = billow(((_e382 * 72f) + vec2<f32>((_e385 * 1.11f), ((_e388 * 2.54f) + (_e391 * 1.4f)))), (_e397 * 21f));
    cloud = _e400;
    let _e402 = n_5;
    let _e406 = k_2;
    let _e409 = cycle_1;
    let _e413 = k_2;
    let _e416 = cloud;
    let _e422 = scale_1;
    let _e425 = billow(((_e402.xz * 113f) + vec2<f32>(((_e406 * 1.63f) + (_e409 * 0.49f)), ((_e413 * 6.32f) + (_e416 * 3f)))), (_e422 * 51f));
    veil = _e425;
    let _e428 = cloud;
    let _e431 = veil;
    let _e437 = blur;
    clumps = mix((((0.71f * _e428) + (0.29f * _e431)) - 0.5f), 0f, _e437);
    let _e441 = low;
    let _e444 = mid;
    let _e448 = fine;
    let _e452 = ring;
    grain = ((((0.45f * _e441) + (0.29f * _e444)) + (0.16f * _e448)) + (0.1f * _e452));
    let _e458 = grain;
    let _e462 = ring;
    structure = ((0.55f + (0.89f * _e458)) + (0.19f * _e462));
    let _e468 = k_2;
    let _e472 = mid;
    let _e476 = low;
    arms = pow((0.5f + (0.5f * cos((((_e468 * 4.9f) + (3.9f * _e472)) + (1.49f * _e476))))), 4f);
    let _e487 = k_2;
    let _e491 = fine;
    let _e495 = mid;
    striae = pow((0.5f + (0.5f * cos((((_e487 * 13.8f) + (4.4f * _e491)) + (2.3f * _e495))))), 3f);
    let _e504 = arms;
    let _e508 = scale_1;
    arms = mix(_e504, 0.2734f, smoothstep(0.019f, 0.065f, _e508));
    let _e511 = striae;
    let _e515 = scale_1;
    striae = mix(_e511, 0.3125f, smoothstep(0.005f, 0.024f, _e515));
    let _e518 = grain;
    let _e524 = arms;
    let _e528 = striae;
    let _e532 = clumps;
    let _e535 = sat((((((_e518 - 0.31f) * 2.17f) + (0.28f * _e524)) + (0.19f * _e528)) + (0.41f * _e532)));
    density = _e535;
    let _e537 = az;
    let _e538 = cycle_1;
    let _e543 = lr;
    sector = ((_e537 + (_e538 * 0.414f)) + (1.52f * _e543));
    let _e549 = sector;
    let _e552 = r_4;
    let _e557 = sq(((_e552 - 5.3f) * 0.84f));
    knot = (smoothstep(0.83f, 1f, cos(_e549)) * exp(-(_e557)));
    let _e564 = az;
    let _e565 = cycle_1;
    let _e570 = lr;
    let _e575 = r_4;
    let _e580 = sq(((_e575 - 7.5f) * 0.49f));
    filament = (smoothstep(0.64f, 1f, sin(((_e564 + (_e565 * 0.253f)) - (2.6f * _e570)))) * exp(-(_e580)));
    let _e585 = density;
    let _e588 = knot;
    let _e592 = filament;
    density = (_e585 * ((1f + (0.95f * _e588)) + (0.56f * _e592)));
    let _e596 = density;
    let _e599 = ring;
    let _e602 = blur;
    density = mix(_e596, (0.46f + (0.37f * _e599)), _e602);
    let _e607 = u_2;
    let _e613 = E_3;
    let _e614 = L_3;
    let _e616 = u_2;
    let _e618 = u_2;
    let _e620 = u_2;
    g_3 = (sqrt(max(0f, (1f - (1.5f * _e607)))) / max(0.000001f, (_e613 + (_e614 * sqrt((((0.5f * _e616) * _e618) * _e620))))));
    let _e629 = u_2;
    let _e636 = u_2;
    source_1 = ((pow((3f * _e629), 3f) * max(0f, (1f - sqrt((3f * _e636))))) / 0.05665f);
    let _e645 = source_1;
    let _e648 = g_3;
    let _e652 = plunge_1;
    heat_2 = ((pow(_e645, 0.25f) * _e648) / (1f + (0.62f * _e652)));
    let _e657 = source_1;
    let _e660 = g_3;
    let _e666 = density;
    let _e668 = density;
    let _e672 = broad;
    flux = ((pow(_e657, 0.44f) * pow(_e660, 1.19f)) * ((0.35f + ((1.42f * _e666) * _e668)) + (0.31f * _e672)));
    let _e679 = density;
    let _e683 = broad;
    let _e687 = clumps;
    color_1 = (((0.61f + (0.376f * _e679)) + (0.35f * _e683)) + (0.49f * _e687));
    let _e691 = heat_2;
    let _e692 = color_1;
    let _e694 = amber((_e691 * _e692));
    let _e696 = flux;
    let _e697 = structure;
    let _e699 = clumps;
    light_1 = (_e694 * min(4.8f, ((_e696 * _e697) * exp2((_e699 * 1.61f)))));
    let _e713 = broad;
    let _e718 = source_1;
    let _e719 = g_3;
    vapor = ((vec3<f32>(0.195f, 0.109f, 0.068f) * (0.35f + (0.85f * _e713))) * sqrt(max(0f, (_e718 * _e719))));
    let _e725 = light_1;
    let _e726 = vapor;
    light_1 = (_e725 + _e726);
    let _e728 = edge_1;
    let _e731 = density;
    let _e734 = sat((0.52f + (0.92f * _e731)));
    let _e740 = r_4;
    alpha = ((_e728 * _e734) * (1f - (0.53f * smoothstep(8f, 23f, _e740))));
    let _e746 = light_1;
    let _e747 = alpha;
    return vec4<f32>(_e746.x, _e746.y, _e746.z, _e747);
}

fn turns(p_17: vec2<f32>) -> f32 {
    var p_18: vec2<f32>;

    p_18 = p_17;
    let _e97 = p_18;
    let _e99 = p_18;
    return (0.5f + (atan2(_e97.y, (_e99.x + 0.000000001f)) * invTau));
}

fn lightSheet(plane: vec2<f32>, delta: f32, pixel_1: f32, t_3: f32, depth: f32) -> vec3<f32> {
    var plane_1: vec2<f32>;
    var delta_1: f32;
    var pixel_2: f32;
    var t_4: f32;
    var depth_1: f32;
    var s_5: f32;
    var motion: f32;
    var p_19: vec2<f32>;
    var billows: f32;
    var fire: f32;
    var vein: f32;
    var flare_1: f32;
    var separation: f32;
    var band: f32;
    var heat_3: f32;
    var sheets: f32;
    var wisps: f32 = 0f;
    var i_2: i32 = 0i;
    var f_3: f32;
    var curve: f32;
    var width_1: f32;
    var aa: f32;
    var uv_4: vec2<f32>;
    var ray_1: f32;
    var needles: f32;
    var hot_1: vec3<f32>;
    var pulse: vec3<f32>;

    plane_1 = plane;
    delta_1 = delta;
    pixel_2 = pixel_1;
    t_4 = t_3;
    depth_1 = depth;
    let _e104 = plane_1;
    let _e105 = turns(_e104);
    let _e106 = t_4;
    s_5 = (_e105 + (_e106 * 0.0076f));
    let _e111 = t_4;
    motion = (_e111 * 0.214f);
    let _e115 = plane_1;
    let _e118 = motion;
    p_19 = ((_e115 * 6.7f) + vec2(_e118));
    let _e122 = p_19;
    let _e123 = pixel_2;
    let _e126 = billow(_e122, (_e123 * 7f));
    billows = _e126;
    let _e128 = plane_1;
    let _e131 = delta_1;
    let _e136 = billows;
    let _e141 = motion;
    let _e144 = pixel_2;
    let _e147 = billow(((((_e128 * 41f) + vec2((_e131 * 4f))) + vec2((_e136 * 2f))) - vec2(_e141)), (_e144 * 36f));
    fire = _e147;
    let _e154 = billows;
    let _e157 = fire;
    vein = mix(0.14f, 1.3f, smoothstep(0.35f, 0.8f, ((0.67f * _e154) + (0.33f * _e157))));
    let _e163 = vein;
    let _e166 = depth_1;
    flare_1 = (_e163 * (0.088f + (0.38f * _e166)));
    let _e173 = depth_1;
    let _e178 = billows;
    separation = ((0.041f + (0.089f * _e173)) * (0.4f + (1.36f * _e178)));
    let _e183 = delta_1;
    let _e184 = separation;
    band = (_e183 - _e184);
    let _e187 = delta_1;
    let _e194 = delta_1;
    heat_3 = (exp((-(abs(_e187)) * 15f)) + (0.22f * exp((-(abs(_e194)) * 3f))));
    let _e203 = band;
    sheets = exp((-(abs(_e203)) * 34f));
    loop {
        let _e214 = i_2;
        if !((_e214 < 3i)) {
            break;
        }
        {
            let _e221 = i_2;
            f_3 = f32(_e221);
            let _e224 = delta_1;
            let _e227 = f_3;
            let _e230 = separation;
            let _e235 = depth_1;
            let _e238 = fire;
            curve = ((_e224 - ((0.63f + (0.57f * _e227)) * _e230)) + ((0.013f + (0.02f * _e235)) * (_e238 - 0.5f)));
            let _e246 = f_3;
            width_1 = (0.0024f + (0.0014f * _e246));
            let _e250 = width_1;
            let _e251 = pixel_2;
            aa = (_e250 + (_e251 * 1.14f));
            let _e256 = wisps;
            let _e257 = curve;
            let _e260 = aa;
            let _e263 = width_1;
            let _e264 = aa;
            wisps = (_e256 + (exp((-(abs(_e257)) / _e260)) * ((_e263 / _e264) + 0.15f)));
        }
        continuing {
            let _e218 = i_2;
            i_2 = (_e218 + 1i);
        }
    }
    let _e271 = s_5;
    let _e273 = delta_1;
    let _e276 = motion;
    uv_4 = vec2<f32>((256f * _e271), ((_e273 * 8f) + _e276));
    let _e280 = uv_4;
    let _e281 = pixel_2;
    let _e284 = strand(_e280, (_e281 * 51f));
    ray_1 = _e284;
    let _e287 = uv_4;
    let _e290 = pixel_2;
    let _e293 = strand((_e287 * 4f), (_e290 * 192f));
    needles = pow(max(0f, _e293), 3f);
    let _e298 = heat_3;
    let _e300 = ray_1;
    let _e303 = needles;
    heat_3 = (_e298 * ((0.41f + _e300) + (0.62f * _e303)));
    let _e317 = billows;
    hot_1 = mix(vec3<f32>(0.32f, 0.54f, 1.1f), vec3<f32>(1f, 0.51f, 0.19f), vec3(smoothstep(0.21f, 0.72f, _e317)));
    let _e330 = fire;
    pulse = mix(vec3<f32>(0.36f, 0.75f, 1f), vec3<f32>(1f, 0.76f, 0.41f), vec3(_e330));
    let _e334 = flare_1;
    let _e335 = hot_1;
    let _e336 = heat_3;
    let _e338 = pulse;
    let _e340 = wisps;
    let _e343 = sheets;
    return (_e334 * ((_e335 * _e336) + (_e338 * ((0.44f * _e340) + (0.39f * _e343)))));
}

fn sparks(a_11: f32, z_2: f32, pixel_3: f32, time: f32, stretch: f32, seed_1: f32, shutter: f32) -> vec3<f32> {
    var a_12: f32;
    var z_3: f32;
    var pixel_4: f32;
    var time_1: f32;
    var stretch_1: f32;
    var seed_2: f32;
    var shutter_1: f32;
    var count_1: f32;
    var col_2: f32;
    var dice: vec3<f32>;
    var x_4: f32;
    var rate: f32;
    var pulse_1: f32;
    var grain_1: f32;
    var noise: vec3<f32>;
    var y: f32;
    var lengthY: f32;
    var behind: f32;
    var trail: f32;
    var size: f32;
    var sigma: f32;
    var head: f32;
    var px: f32;
    var dx_1: f32;
    var aa_1: f32;
    var range: f32;
    var energy_4: f32;
    var color_2: vec3<f32>;

    a_12 = a_11;
    z_3 = z_2;
    pixel_4 = pixel_3;
    time_1 = time;
    stretch_1 = stretch;
    seed_2 = seed_1;
    shutter_1 = shutter;
    let _e109 = seed_2;
    count_1 = (128f * _e109);
    let _e112 = a_12;
    let _e114 = count_1;
    col_2 = (fract(_e112) * _e114);
    let _e117 = col_2;
    let _e120 = seed_2;
    let _e123 = n3_(vec2<f32>(floor(_e117), (17f * _e120)));
    dice = _e123;
    let _e125 = col_2;
    let _e129 = dice;
    x_4 = (fract(_e125) - mix(0.25f, 0.75f, _e129.x));
    let _e136 = dice;
    rate = (0.53f + (0.21f * _e136.z));
    let _e141 = z_3;
    let _e144 = time_1;
    let _e145 = rate;
    let _e147 = seed_2;
    let _e151 = dice;
    pulse_1 = (((_e141 * 0.82f) + ((_e144 * _e145) / sqrt(_e147))) + _e151.y);
    let _e155 = pulse_1;
    grain_1 = floor(_e155);
    let _e158 = col_2;
    let _e160 = grain_1;
    let _e164 = seed_2;
    let _e168 = n3_(vec2<f32>(floor(_e158), ((_e160 * 3f) + (71f * _e164))));
    noise = _e168;
    let _e170 = pulse_1;
    y = (fract(_e170) - 0.4f);
    let _e178 = stretch_1;
    let _e183 = noise;
    lengthY = (0.018f + ((0.044f + (0.225f * _e178)) * (0.37f + (0.62f * _e183.x))));
    let _e190 = y;
    let _e191 = lengthY;
    behind = (_e190 / _e191);
    let _e194 = behind;
    let _e202 = behind;
    trail = exp((-(abs(_e194)) * mix(5f, 1.58f, smoothstep(-0.21f, 0.1f, _e202))));
    let _e210 = stretch_1;
    size = (0.014f + (0.018f * _e210));
    let _e214 = size;
    let _e215 = size;
    let _e217 = shutter_1;
    let _e218 = rate;
    let _e220 = seed_2;
    let _e223 = sq(((_e217 * _e218) / sqrt(_e220)));
    sigma = sqrt(((_e214 * _e215) + _e223));
    let _e227 = y;
    let _e228 = sigma;
    let _e230 = sq((_e227 / _e228));
    let _e233 = size;
    let _e235 = sigma;
    head = ((exp(-(_e230)) * _e233) / _e235);
    let _e238 = pixel_4;
    let _e239 = count_1;
    px = (_e238 * _e239);
    let _e244 = noise;
    dx_1 = (0.024f + (0.036f * _e244.y));
    let _e249 = dx_1;
    let _e250 = dx_1;
    let _e253 = px;
    let _e255 = px;
    aa_1 = sqrt(((_e249 * _e250) + ((0.62f * _e253) * _e255)));
    let _e260 = x_4;
    let _e261 = aa_1;
    let _e263 = sq((_e260 / _e261));
    let _e267 = x_4;
    let _e269 = aa_1;
    let _e272 = sq((_e267 / (2.4f * _e269)));
    range = (exp(-(_e263)) + (0.1f * exp(-(_e272))));
    let _e279 = head;
    let _e281 = trail;
    let _e283 = range;
    let _e285 = dx_1;
    let _e286 = aa_1;
    energy_4 = ((((1.61f * _e279) + _e281) * _e283) * sqrt((_e285 / _e286)));
    let _e291 = energy_4;
    let _e294 = noise;
    let _e300 = px;
    energy_4 = (_e291 * (smoothstep(0.31f, 0.98f, _e294.z) * (1f - smoothstep(0.16f, 0.42f, _e300))));
    let _e305 = energy_4;
    let _e309 = col_2;
    let _e319 = y;
    energy_4 = (_e305 * ((1f - smoothstep(0.38f, 0.5f, abs((fract(_e309) - 0.5f)))) * (1f - smoothstep(0.41f, 0.6f, _e319))));
    let _e334 = dice;
    color_2 = mix(vec3<f32>(0.5f, 0.75f, 1f), vec3<f32>(1f, 0.74f, 0.44f), vec3(smoothstep(0.27f, 0.59f, _e334.z)));
    let _e340 = energy_4;
    let _e341 = color_2;
    let _e346 = head;
    return (_e340 * mix(_e341, vec3<f32>(1f, 0.94f, 0.76f), vec3((_e346 * 0.68f))));
}

fn filaments(turn: f32, z_4: f32, px_1: f32, clock: f32, parity: f32, shift: f32, twist: f32) -> vec3<f32> {
    var turn_1: f32;
    var z_5: f32;
    var px_2: f32;
    var clock_1: f32;
    var parity_1: f32;
    var shift_1: f32;
    var twist_1: f32;
    var along: f32;
    var p_20: vec2<f32>;
    var axis: vec2<f32>;
    var warp: f32;
    var grain_2: f32;
    var swirl: f32;
    var bend: f32;
    var arc: f32;
    var dx_2: f32;
    var dy_1: f32;
    var footprint_6: f32;
    var f_4: vec2<f32>;
    var cloud_1: f32;
    var strength: f32;
    var mid_1: f32;
    var fine_1: f32;
    var glow: f32;
    var ripple_1: f32;
    var gradient: vec2<f32>;
    var stripe: f32;
    var width_2: f32;
    var vein_1: f32;
    var web: f32;
    var opacity_1: f32;
    var polarity: f32;
    var c_4: vec3<f32>;

    turn_1 = turn;
    z_5 = z_4;
    px_2 = px_1;
    clock_1 = clock;
    parity_1 = parity;
    shift_1 = shift;
    twist_1 = twist;
    let _e108 = z_5;
    let _e109 = shift_1;
    let _e111 = clock_1;
    let _e114 = parity_1;
    along = ((_e108 + _e109) + (_e111 * (0.36f + (0.099f * _e114))));
    let _e120 = turn_1;
    let _e122 = along;
    p_20 = vec2<f32>((_e120 * TAU), _e122);
    let _e125 = p_20;
    let _e128 = p_20;
    axis = vec2<f32>(cos(_e125.x), sin(_e128.x));
    let _e133 = axis;
    let _e136 = p_20;
    let _e142 = px_2;
    let _e145 = billow(((_e133 * 2.7f) + vec2((_e136.y * 0.47f))), (_e142 * 16f));
    warp = _e145;
    let _e147 = axis;
    let _e150 = along;
    let _e155 = warp;
    let _e160 = px_2;
    let _e163 = billow((((_e147 * 7f) + vec2((_e150 * 1.12f))) + vec2((_e155 * 1.2f))), (_e160 * 45f));
    grain_2 = _e163;
    let _e165 = warp;
    let _e170 = grain_2;
    swirl = (((_e165 - 0.5f) * 0.011f) + ((_e170 - 0.5f) * 0.0016f));
    let _e177 = z_5;
    let _e180 = twist_1;
    let _e184 = twist_1;
    let _e187 = p_20;
    let _e192 = z_5;
    let _e195 = shift_1;
    bend = ((_e177 * (0.033f + (0.046f * _e180))) + ((_e184 * 0.032f) * sin((((_e187.x * 2f) + (1.8f * _e192)) + _e195))));
    let _e201 = turn_1;
    let _e202 = parity_1;
    let _e203 = bend;
    let _e205 = p_20;
    let _e209 = z_5;
    let _e213 = clock_1;
    let _e220 = swirl;
    arc = (_e201 + (_e202 * ((_e203 + (0.016f * sin((((_e205.x * 3f) + (_e209 * 1.34f)) + (_e213 * 0.118f))))) + _e220)));
    let _e225 = arc;
    let _e226 = dpdx(_e225);
    dx_2 = _e226;
    let _e228 = arc;
    let _e229 = pv_dFdy(_e228);
    dy_1 = _e229;
    let _e231 = dx_2;
    let _e232 = dx_2;
    dx_2 = (_e231 - round(_e232));
    let _e235 = dy_1;
    let _e236 = dy_1;
    dy_1 = (_e235 - round(_e236));
    let _e239 = px_2;
    let _e240 = dx_2;
    let _e241 = dy_1;
    footprint_6 = max(_e239, length(vec2<f32>(_e240, _e241)));
    let _e246 = arc;
    let _e249 = along;
    f_4 = vec2<f32>((_e246 * 256f), (_e249 * 0.92f));
    let _e254 = axis;
    let _e257 = p_20;
    let _e261 = warp;
    let _e266 = px_2;
    let _e269 = billow((((_e254 * 6f) + vec2(_e257.y)) + vec2((_e261 * 1.25f))), (_e266 * 37f));
    cloud_1 = _e269;
    let _e274 = cloud_1;
    let _e277 = grain_2;
    strength = smoothstep(0.41f, 0.72f, ((0.56f * _e274) + (0.44f * _e277)));
    let _e282 = f_4;
    let _e283 = footprint_6;
    let _e286 = strand(_e282, (_e283 * 256f));
    mid_1 = _e286;
    let _e288 = f_4;
    let _e293 = footprint_6;
    let _e296 = strand((_e288 * vec2<f32>(4f, 2f)), (_e293 * 1024f));
    fine_1 = _e296;
    let _e299 = warp;
    let _e302 = mid_1;
    let _e306 = fine_1;
    glow = (((0.34f * _e299) + (0.43f * _e302)) + (0.23f * _e306));
    let _e310 = warp;
    let _e313 = grain_2;
    ripple_1 = ((_e310 * 3f) + _e313);
    let _e316 = dx_2;
    let _e317 = dy_1;
    let _e323 = ripple_1;
    let _e324 = dpdx(_e323);
    let _e325 = ripple_1;
    let _e326 = pv_dFdy(_e325);
    gradient = ((vec2<f32>(_e316, _e317) * 163.36282f) + vec2<f32>(_e324, _e326));
    let _e330 = arc;
    let _e335 = ripple_1;
    stripe = sin(((_e330 * 163.36282f) + _e335));
    let _e341 = gradient;
    let _e344 = gradient;
    let _e349 = footprint_6;
    width_2 = (0.098f + max((0.66f * (abs(_e341.x) + abs(_e344.y))), (_e349 * 118f)));
    let _e355 = width_2;
    let _e357 = plungeRate;
    let _e362 = quiet;
    width_2 = (_e355 + ((0.033f * (_e357 - 1f)) + (0.04f * _e362)));
    let _e367 = stripe;
    let _e368 = width_2;
    let _e370 = sq((_e367 / _e368));
    let _e374 = width_2;
    vein_1 = ((0.11f * exp(-(_e370))) / _e374);
    let _e377 = vein_1;
    let _e381 = width_2;
    vein_1 = mix(_e377, 0.063f, smoothstep(0.42f, 0.85f, _e381));
    let _e385 = glow;
    let _e388 = mid_1;
    let _e394 = fine_1;
    let _e399 = vein_1;
    let _e402 = mid_1;
    web = ((((0.29f * _e385) + (0.91f * pow(_e388, 4f))) + (1.5f * pow(_e394, 6f))) + (_e399 * (0.57f + (1.16f * _e402))));
    let _e409 = strength;
    let _e410 = strength;
    let _e415 = web;
    opacity_1 = ((0.108f + ((_e409 * _e410) * 1.86f)) * _e415);
    let _e420 = parity_1;
    let _e424 = p_20;
    let _e429 = z_5;
    let _e432 = shift_1;
    polarity = ((0.46f + (0.22f * _e420)) + (0.29f * sin((((_e424.x * 3f) + (0.16f * _e429)) + _e432))));
    let _e448 = polarity;
    c_4 = mix(vec3<f32>(0.18f, 0.48f, 0.74f), vec3<f32>(1f, 0.57f, 0.23f), vec3(smoothstep(0.17f, 0.61f, _e448)));
    let _e453 = c_4;
    let _e458 = vein_1;
    let _e461 = opacity_1;
    return ((_e453 + (vec3<f32>(0.44f, 0.49f, 0.58f) * _e458)) * _e461);
}

fn fallLight(light_2: vec3<f32>, ray_2: vec3<f32>, outward: vec3<f32>, right: vec3<f32>, angle_1: f32) -> vec3<f32> {
    var light_3: vec3<f32>;
    var ray_3: vec3<f32>;
    var outward_1: vec3<f32>;
    var right_1: vec3<f32>;
    var angle_2: f32;
    var t_5: f32;
    var depth_2: f32;
    var turn_2: f32;
    var tear: f32;
    var end: f32;
    var motion_1: f32;
    var time_2: f32;
    var up: vec3<f32>;
    var d_3: vec3<f32>;
    var pixel_5: f32;
    var separation_1: f32;
    var plane_2: vec2<f32>;
    var fov: f32;
    var sheet_1: vec3<f32>;
    var r_5: f32;
    var arc_1: f32;
    var z_6: f32;
    var px_3: f32;
    var stretch_2: f32;
    var shutter_2: f32;
    var glow_1: f32;
    var fade: f32;
    var streaks: vec3<f32>;
    var twist_2: f32;
    var ribbons: vec3<f32>;
    var back: f32;
    var halo: f32;
    var pearl: f32;
    var center_1: vec3<f32>;

    light_3 = light_2;
    ray_3 = ray_2;
    outward_1 = outward;
    right_1 = right;
    angle_2 = angle_1;
    let _e104 = plungeAge;
    t_5 = _e104;
    let _e106 = t_5;
    if (_e106 < 10f) {
        let _e109 = light_3;
        return _e109;
    }
    let _e112 = t_5;
    depth_2 = smoothstep(21f, 45f, _e112);
    let _e117 = shadowAngle;
    turn_2 = smoothstep(0.69f, 1.565f, _e117);
    let _e122 = t_5;
    tear = smoothstep(37f, 50f, _e122);
    let _e127 = t_5;
    end = smoothstep(46f, 51.2f, _e127);
    let _e132 = quiet;
    motion_1 = (1f - (0.75f * _e132));
    let _e136 = t_5;
    let _e141 = t_5;
    let _e145 = sq(max(0f, (_e141 - 30f)));
    let _e148 = motion_1;
    time_2 = (((_e136 * 0.64f) + (0.027f * _e145)) * _e148);
    let _e151 = outward_1;
    let _e152 = right_1;
    up = cross(_e151, _e152);
    let _e155 = ray_3;
    let _e156 = right_1;
    let _e158 = ray_3;
    let _e159 = up;
    let _e161 = ray_3;
    let _e162 = outward_1;
    d_3 = vec3<f32>(dot(_e155, _e156), dot(_e158, _e159), -(dot(_e161, _e162)));
    let _e168 = ray_3;
    let _e169 = dpdx(_e168);
    let _e171 = ray_3;
    let _e172 = pv_dFdy_2(_e171);
    pixel_5 = max(0.00001f, max(length(_e169), length(_e172)));
    let _e177 = angle_2;
    let _e178 = shadowAngle;
    separation_1 = (_e177 - _e178);
    let _e181 = d_3;
    let _e184 = d_3;
    plane_2 = (_e181.xy / vec2(max(0.0001f, length(_e184.xy))));
    let _e191 = pixel_5;
    let _e193 = d_3;
    fov = (_e191 / max(0.05f, length(_e193.xy)));
    let _e199 = plane_2;
    let _e200 = separation_1;
    let _e201 = fov;
    let _e202 = time_2;
    let _e203 = depth_2;
    let _e204 = lightSheet(_e199, _e200, _e201, _e202, _e203);
    sheet_1 = _e204;
    let _e206 = light_3;
    let _e207 = sheet_1;
    let _e210 = t_5;
    light_3 = (_e206 + (_e207 * smoothstep(10f, 28f, _e210)));
    let _e214 = t_5;
    if (_e214 < 14f) {
        let _e217 = light_3;
        return _e217;
    }
    let _e218 = d_3;
    let _e222 = turn_2;
    let _e224 = rot((-1.22f * _e222));
    let _e225 = d_3;
    let _e227 = (_e224 * _e225.xz);
    d_3.x = _e227.x;
    d_3.z = _e227.y;
    let _e232 = d_3;
    let _e236 = turn_2;
    let _e238 = rot((-0.19f * _e236));
    let _e239 = d_3;
    let _e241 = (_e238 * _e239.yz);
    d_3.y = _e241.x;
    d_3.z = _e241.y;
    let _e247 = d_3;
    r_5 = max(0.0001f, length(_e247.xy));
    let _e252 = d_3;
    let _e254 = turns(_e252.xy);
    arc_1 = _e254;
    let _e257 = d_3;
    let _e261 = r_5;
    let _e264 = d_3;
    z_6 = (log(((1f + abs(_e257.z)) / _e261)) * sign(_e264.z));
    let _e269 = pixel_5;
    let _e271 = r_5;
    px_3 = ((_e269 * invTau) / _e271);
    let _e276 = depth_2;
    let _e280 = tear;
    stretch_2 = ((0.021f + (0.32f * _e276)) + (0.62f * _e280));
    let _e284 = plungeRate;
    let _e285 = motion_1;
    let _e290 = t_5;
    shutter_2 = (((_e284 * _e285) * (0.64f + (0.054f * max(0f, (_e290 - 30f))))) / 52f);
    let _e302 = t_5;
    let _e306 = depth_2;
    let _e310 = tear;
    glow_1 = (smoothstep(14f, 33f, _e302) * ((0.16f + (0.27f * _e306)) + (0.27f * _e310)));
    let _e315 = glow_1;
    let _e319 = separation_1;
    let _e324 = t_5;
    glow_1 = (_e315 * mix(smoothstep(-0.05f, 0.03f, _e319), 1f, smoothstep(27f, 35f, _e324)));
    let _e330 = r_5;
    fade = smoothstep(0.004f, 0.21f, _e330);
    let _e333 = arc_1;
    let _e335 = z_6;
    let _e338 = d_3;
    let _e340 = r_5;
    let _e342 = px_3;
    let _e343 = time_2;
    let _e344 = stretch_2;
    let _e346 = shutter_2;
    let _e347 = sparks((_e333 + (0.0011f * _e335)), (_e338.z / _e340), _e342, _e343, _e344, 1f, _e346);
    streaks = _e347;
    let _e349 = streaks;
    let _e350 = arc_1;
    let _e354 = z_6;
    let _e357 = z_6;
    let _e360 = px_3;
    let _e361 = time_2;
    let _e362 = stretch_2;
    let _e366 = shutter_2;
    let _e367 = sparks(((_e350 + 0.17f) - (0.001f * _e354)), (_e357 + 0.13f), _e360, _e361, (_e362 * 0.64f), 2f, _e366);
    streaks = (_e349 + _e367);
    let _e369 = streaks;
    let _e370 = arc_1;
    let _e374 = z_6;
    let _e377 = z_6;
    let _e380 = px_3;
    let _e381 = time_2;
    let _e382 = stretch_2;
    let _e386 = shutter_2;
    let _e387 = sparks(((_e370 + 0.32f) + (0.004f * _e374)), (_e377 + 0.33f), _e380, _e381, (_e382 * 0.44f), 4f, _e386);
    streaks = (_e369 + _e387);
    let _e389 = light_3;
    let _e392 = end;
    light_3 = (_e389 * (1f - (0.93f * _e392)));
    let _e396 = light_3;
    let _e397 = streaks;
    let _e398 = glow_1;
    let _e401 = quiet;
    let _e406 = fade;
    light_3 = (_e396 + (((_e397 * _e398) * (1f - (_e401 * 0.72f))) * _e406));
    let _e409 = t_5;
    if (_e409 < 35f) {
        let _e412 = light_3;
        return _e412;
    }
    let _e413 = tear;
    let _e416 = quiet;
    twist_2 = (_e413 * (1f - (0.37f * _e416)));
    let _e421 = arc_1;
    let _e422 = z_6;
    let _e423 = px_3;
    let _e424 = time_2;
    let _e427 = twist_2;
    let _e428 = filaments(_e421, _e422, _e423, _e424, 1f, 0.15f, _e427);
    let _e429 = arc_1;
    let _e430 = z_6;
    let _e431 = px_3;
    let _e432 = time_2;
    let _e436 = twist_2;
    let _e437 = filaments(_e429, _e430, _e431, _e432, -1f, 3.1f, _e436);
    ribbons = (_e428 + _e437);
    let _e442 = d_3;
    back = smoothstep(0.4f, 0.99f, -(_e442.z));
    let _e447 = ribbons;
    let _e454 = back;
    ribbons = (_e447 * mix(vec3(1f), vec3<f32>(0.39f, 0.61f, 0.8f), vec3(_e454)));
    let _e458 = light_3;
    let _e459 = ribbons;
    let _e461 = tear;
    let _e464 = end;
    let _e470 = fade;
    light_3 = (_e458 + ((_e459 * ((0.87f * _e461) + (0.41f * _e464))) * (0.29f + (0.71f * _e470))));
    let _e475 = r_5;
    let _e481 = r_5;
    halo = (exp((-(_e475) * 8.5f)) + (0.26f * exp((-(_e481) * 4.4f))));
    let _e489 = r_5;
    pearl = exp((-(_e489) * 55f));
    let _e503 = back;
    center_1 = mix(vec3<f32>(0.74f, 0.49f, 0.27f), vec3<f32>(0.15f, 0.26f, 0.61f), vec3(_e503));
    let _e507 = light_3;
    let _e508 = center_1;
    let _e509 = halo;
    let _e515 = pearl;
    let _e518 = end;
    light_3 = (_e507 + (((_e508 * _e509) + (vec3<f32>(1.38f, 1.49f, 1.55f) * _e515)) * _e518));
    let _e521 = light_3;
    return _e521;
}

fn blackHole(ray_4: vec3<f32>) -> vec3<f32> {
    var ray_5: vec3<f32>;
    var o: vec3<f32>;
    var uo_2: f32;
    var aim_2: f32;
    var tangent: vec3<f32>;
    var theta: f32;
    var perp_1: vec3<f32>;
    var falling: bool;
    var angle_3: f32;
    var local_8: f32;
    var energy_5: f32;
    var angularMomentum: f32;
    var impact_7: f32;
    var y_1: f32;
    var side_3: vec3<f32>;
    var sine_2: f32;
    var signL: f32;
    var b_3: f32;
    var local_9: vec3<f32>;
    var radius_2: f32;
    var z_7: f32;
    var width_3: f32;
    var tc_7: f32;
    var local_10: vec2<f32>;
    var cone_2: vec2<f32>;
    var local_11: f32;
    var escaped: f32;
    var local_12: bool;
    var capture: bool;
    var exitAngle: f32;
    var local_13: f32;
    var inlet: f32;
    var back_1: vec3<f32>;
    var light_4: vec3<f32>;
    var g_4: f32;
    var tone_2: vec3<f32>;
    var local_14: f32;
    var observer: f32;
    var gain: f32;
    var start: f32;
    var facing_1: f32;
    var limb_1: f32;
    var ring_1: f32;
    var flash: f32;
    var gold: vec3<f32>;
    var local_15: f32;
    var visible: f32;
    var local_16: f32;
    var innerOrbit: f32;
    var local_17: f32;
    var exposure_2: f32;
    var i_3: i32 = 2i;
    var phi_6: f32;
    var local_18: f32;
    var u_3: f32;
    var surface: vec3<f32>;
    var footprint_7: f32;
    var layer: vec4<f32>;
    var peak: f32;
    var high: f32;
    var local_19: f32;
    var edgeFade: f32;
    var ordinate: f32;
    var gap: f32;
    var grazing: f32;
    var atmosphere: f32;
    var strandGas: f32;
    var belt: f32;
    var lobe: f32;
    var haze: f32;
    var inner: f32;
    var fringe: vec3<f32>;
    var skirt: f32;

    ray_5 = ray_4;
    let _e96 = starOne;
    o = -(_e96.xyz);
    let _e100 = starOne;
    uo_2 = _e100.w;
    let _e103 = ray_5;
    let _e104 = o;
    aim_2 = dot(_e103, -(_e104));
    let _e108 = ray_5;
    let _e109 = o;
    let _e110 = aim_2;
    tangent = (_e108 + (_e109 * _e110));
    let _e114 = tangent;
    theta = length(_e114);
    let _e117 = tangent;
    let _e119 = theta;
    perp_1 = (_e117 / vec3(max(0.000000001f, _e119)));
    let _e124 = shadowAngle;
    falling = (_e124 > 0f);
    let _e128 = theta;
    let _e129 = aim_2;
    angle_3 = atan2(_e128, _e129);
    let _e132 = falling;
    if _e132 {
        let _e134 = uo_2;
        let _e136 = aim_2;
        local_8 = (1f - (sqrt(_e134) * _e136));
    } else {
        let _e141 = uo_2;
        local_8 = sqrt(max(0.001f, (1f - _e141)));
    }
    let _e146 = local_8;
    energy_5 = _e146;
    let _e148 = theta;
    let _e149 = uo_2;
    angularMomentum = (_e148 / _e149);
    let _e152 = angularMomentum;
    let _e154 = energy_5;
    impact_7 = (_e152 / max(0.0000001f, _e154));
    let _e158 = o;
    let _e159 = spin;
    y_1 = dot(_e158, _e159);
    let _e162 = spin;
    let _e163 = o;
    side_3 = cross(_e162, _e163);
    let _e166 = side_3;
    sine_2 = length(_e166);
    let _e169 = side_3;
    let _e170 = perp_1;
    signL = dot(_e169, _e170);
    let _e173 = angle_3;
    let _e176 = shadowAngle;
    b_3 = ((_e173 * critical) / max(0.000001f, _e176));
    let _e180 = falling;
    if !(_e180) {
        {
            let _e182 = perp_1;
            let _e183 = impact_7;
            let _e185 = side_3;
            let _e186 = shadowShift;
            let _e190 = impact_7;
            let _e196 = aim_2;
            local_9 = ((_e182 * _e183) - (_e185 * ((_e186 * (1f - smoothstep(4f, 15f, _e190))) * smoothstep(0.26f, 0.75f, _e196))));
            let _e202 = local_9;
            radius_2 = length(_e202);
            let _e205 = local_9;
            let _e207 = radius_2;
            perp_1 = (_e205 / vec3(max(0.000000001f, _e207)));
            let _e211 = radius_2;
            let _e212 = side_3;
            let _e213 = perp_1;
            let _e216 = sine_2;
            let _e219 = sine_2;
            let _e220 = lensImpact(_e211, (dot(_e212, _e213) / max(0.000001f, _e216)), _e219);
            b_3 = _e220;
        }
    }
    let _e221 = perp_1;
    let _e222 = spin;
    z_7 = dot(_e221, _e222);
    let _e226 = b_3;
    let _e227 = fwidth(_e226);
    width_3 = max(0.00001f, _e227);
    let _e230 = b_3;
    let _e232 = b_3;
    tc_7 = (_e230 / (4f + _e232));
    let _e236 = falling;
    if _e236 {
        let _e237 = angle_3;
        let _e238 = fallCone(_e237);
        local_10 = _e238;
    } else {
        local_10 = vec2(0f);
    }
    let _e242 = local_10;
    cone_2 = _e242;
    let _e244 = falling;
    if _e244 {
        let _e245 = cone_2;
        local_11 = _e245.y;
    } else {
        let _e247 = tc_7;
        let _e248 = rayEscape(_e247);
        local_11 = _e248;
    }
    let _e250 = local_11;
    escaped = _e250;
    let _e252 = falling;
    if _e252 {
        let _e253 = angle_3;
        let _e254 = shadowAngle;
        local_12 = (_e253 < _e254);
    } else {
        let _e256 = aim_2;
        let _e259 = b_3;
        local_12 = ((_e256 > 0f) && (_e259 < critical));
    }
    let _e263 = local_12;
    capture = _e263;
    let _e266 = escaped;
    exitAngle = max(0f, _e266);
    let _e269 = falling;
    if _e269 {
        local_13 = 1f;
    } else {
        let _e273 = aim_2;
        local_13 = smoothstep(0.065f, 0.19f, _e273);
    }
    let _e276 = local_13;
    inlet = _e276;
    let _e278 = inlet;
    if (_e278 < 1f) {
        let _e281 = aim_2;
        let _e282 = uo_2;
        let _e283 = outwardAngle(_e281, _e282);
        let _e284 = exitAngle;
        let _e285 = inlet;
        exitAngle = mix(_e283, _e284, _e285);
    }
    let _e287 = o;
    let _e288 = exitAngle;
    let _e291 = perp_1;
    let _e292 = exitAngle;
    back_1 = ((_e287 * cos(_e288)) + (_e291 * sin(_e292)));
    let _e297 = back_1;
    let _e298 = sky(_e297);
    light_4 = _e298;
    let _e300 = falling;
    if _e300 {
        {
            let _e303 = energy_5;
            g_4 = (1f / max(0.0001f, _e303));
            let _e315 = g_4;
            tone_2 = mix(vec3<f32>(1.2f, 0.41f, 0.13f), vec3(1f), vec3(smoothstep(0.1f, 1f, _e315)));
            let _e320 = light_4;
            let _e321 = tone_2;
            let _e328 = g_4;
            let _e332 = g_4;
            light_4 = (_e320 * (mix(_e321, vec3<f32>(0.62f, 0.85f, 1.6f), vec3(smoothstep(1f, 2.8f, _e328))) * clamp(pow(_e332, 1.22f), 0.125f, 8f)));
        }
    }
    let _e340 = capture;
    if _e340 {
        light_4 = vec3<f32>(0.0005f, 0.0006f, 0.001f);
    }
    let _e345 = falling;
    if _e345 {
        let _e346 = uo_2;
        local_14 = _e346;
    } else {
        local_14 = 0f;
    }
    let _e349 = local_14;
    observer = _e349;
    let _e354 = observer;
    let _e359 = observer;
    let _e361 = observer;
    gain = (1f / ((1f + (3.35f * sqrt(_e354))) + ((2.4f * _e359) * sqrt(_e361))));
    let _e367 = y_1;
    let _e369 = z_7;
    let _e373 = (atan2(-(_e367), (_e369 + 0.0000000001f)) + PI);
    start = (_e373 - (floor((_e373 / PI)) * PI));
    let _e381 = signL;
    let _e385 = impact_7;
    let _e389 = sat((0.53f - ((0.38f * _e381) * smoothstep(0.04f, 1.81f, _e385))));
    facing_1 = _e389;
    let _e391 = b_3;
    limb_1 = abs((_e391 - critical));
    let _e397 = limb_1;
    let _e399 = width_3;
    let _e405 = width_3;
    let _e413 = limb_1;
    let _e416 = width_3;
    ring_1 = ((0.73f * exp((-(max(0f, (_e397 - (0.27f * _e399)))) / max(0.014f, (_e405 * 0.53f))))) + (0.27f * exp((-(_e413) / max(0.047f, (_e416 * 0.85f))))));
    let _e425 = limb_1;
    flash = exp((-(_e425) * 6f));
    let _e433 = facing_1;
    let _e436 = amber((0.33f + (1.22f * _e433)));
    gold = _e436;
    let _e438 = falling;
    if _e438 {
        local_15 = 1f;
    } else {
        let _e442 = aim_2;
        local_15 = smoothstep(0.17f, 0.61f, _e442);
    }
    let _e445 = local_15;
    visible = _e445;
    let _e447 = light_4;
    let _e448 = gold;
    let _e450 = ring_1;
    let _e453 = flash;
    let _e459 = facing_1;
    let _e463 = visible;
    light_4 = (_e447 + (((_e448 * ((1.16f * _e450) + (0.19f * _e453))) * (0.68f + (0.74f * _e459))) * _e463));
    let _e466 = falling;
    if _e466 {
        local_16 = 0f;
    } else {
        let _e470 = uo_2;
        local_16 = smoothstep(0.052f, 0.185f, _e470);
    }
    let _e473 = local_16;
    innerOrbit = _e473;
    let _e475 = falling;
    if _e475 {
        local_17 = 1f;
    } else {
        let _e479 = innerOrbit;
        let _e486 = y_1;
        local_17 = ((1f - (0.49f * _e479)) * (1f - (0.22f * smoothstep(0.35f, 0.91f, abs(_e486)))));
    }
    let _e493 = local_17;
    exposure_2 = _e493;
    loop {
        let _e497 = i_3;
        if !((_e497 >= 0i)) {
            break;
        }
        {
            let _e504 = start;
            let _e505 = i_3;
            phi_6 = (_e504 + (f32(_e505) * PI));
            let _e510 = falling;
            if _e510 {
                let _e511 = cone_2;
                let _e512 = phi_6;
                let _e513 = impact_7;
                let _e514 = fallInverse(_e511, _e512, _e513);
                local_18 = _e514;
            } else {
                let _e515 = tc_7;
                let _e516 = phi_6;
                let _e517 = inverseRadius(_e515, _e516);
                local_18 = _e517;
            }
            let _e519 = local_18;
            u_3 = _e519;
            let _e521 = inlet;
            if (_e521 < 1f) {
                let _e524 = exitAngle;
                let _e525 = phi_6;
                let _e527 = impact_7;
                let _e528 = outwardRadius((_e524 - _e525), _e527);
                let _e529 = u_3;
                let _e530 = inlet;
                u_3 = mix(_e528, _e529, _e530);
            }
            let _e532 = o;
            let _e533 = phi_6;
            let _e536 = perp_1;
            let _e537 = phi_6;
            surface = ((_e532 * cos(_e533)) + (_e536 * sin(_e537)));
            let _e542 = u_3;
            let _e543 = fwidth(_e542);
            let _e545 = u_3;
            let _e548 = surface;
            let _e549 = fwidth(_e548);
            footprint_7 = ((_e543 / max(0.038f, _e545)) + (length(_e549) * 0.21f));
            let _e555 = u_3;
            let _e560 = u_3;
            if ((_e555 > 0.03846154f) && (_e560 < 0.33333334f)) {
                {
                    let _e566 = u_3;
                    let _e567 = surface;
                    let _e568 = angularMomentum;
                    let _e569 = signL;
                    let _e571 = energy_5;
                    let _e572 = observer;
                    let _e573 = footprint_7;
                    let _e574 = phi_6;
                    let _e575 = gilt(_e566, _e567, (_e568 * _e569), _e571, _e572, _e573, _e574);
                    layer = _e575;
                    let _e577 = i_3;
                    if (_e577 > 0i) {
                        let _e581 = layer;
                        let _e584 = width_3;
                        let _e587 = width_3;
                        let _e589 = limb_1;
                        layer.w = (_e581.w * smoothstep((0.27f * _e584), (1.66f * _e587), _e589));
                    }
                    let _e592 = falling;
                    if _e592 {
                        {
                            let _e593 = layer;
                            let _e595 = layer;
                            let _e597 = gain;
                            let _e598 = (_e595.xyz * _e597);
                            layer.x = _e598.x;
                            layer.y = _e598.y;
                            layer.z = _e598.z;
                            let _e605 = layer;
                            let _e607 = layer;
                            let _e609 = layer;
                            peak = max(_e605.x, max(_e607.y, _e609.z));
                            let _e614 = layer;
                            let _e616 = layer;
                            let _e621 = peak;
                            let _e628 = (_e616.xyz / vec3((1f + (0.51f * max(0f, (_e621 - 0.89f))))));
                            layer.x = _e628.x;
                            layer.y = _e628.y;
                            layer.z = _e628.z;
                            let _e635 = i_3;
                            let _e638 = uo_2;
                            if ((_e635 > 0i) || (_e638 > 0.334f)) {
                                let _e643 = layer;
                                let _e647 = width_3;
                                let _e649 = b_3;
                                layer.w = (_e643.w * smoothstep(0f, (1.32f * _e647), (_e649 - critical)));
                            }
                        }
                    }
                    let _e653 = i_3;
                    if (_e653 == 0i) {
                        let _e657 = layer;
                        let _e661 = phi_6;
                        layer.w = (_e657.w * smoothstep(0f, 0.022f, _e661));
                    }
                    let _e664 = layer;
                    let _e666 = layer;
                    let _e668 = exposure_2;
                    let _e669 = (_e666.xyz * _e668);
                    layer.x = _e669.x;
                    layer.y = _e669.y;
                    layer.z = _e669.z;
                    let _e676 = layer;
                    let _e678 = layer;
                    let _e680 = layer;
                    high = max(_e676.x, max(_e678.y, _e680.z));
                    let _e685 = layer;
                    let _e687 = layer;
                    let _e691 = innerOrbit;
                    let _e694 = high;
                    let _e701 = (_e687.xyz / vec3((1f + ((0.47f * _e691) * max(0f, (_e694 - 0.58f))))));
                    layer.x = _e701.x;
                    layer.y = _e701.y;
                    layer.z = _e701.z;
                    let _e708 = light_4;
                    let _e709 = layer;
                    let _e711 = layer;
                    light_4 = mix(_e708, _e709.xyz, vec3(_e711.w));
                }
            }
        }
        continuing {
            let _e501 = i_3;
            i_3 = (_e501 - 1i);
        }
    }
    let _e715 = falling;
    if _e715 {
        let _e719 = uo_2;
        local_19 = (1f - smoothstep(0.12f, 0.42f, _e719));
    } else {
        local_19 = 1f;
    }
    let _e724 = local_19;
    let _e727 = sine_2;
    let _e730 = visible;
    edgeFade = ((_e724 * smoothstep(0.24f, 0.91f, _e727)) * _e730);
    let _e733 = ray_5;
    let _e734 = spin;
    let _e736 = aim_2;
    let _e738 = y_1;
    let _e740 = uo_2;
    ordinate = (((dot(_e733, _e734) * _e736) + _e738) / _e740);
    let _e743 = ordinate;
    gap = abs(_e743);
    let _e749 = y_1;
    let _e753 = edgeFade;
    grazing = ((1f - smoothstep(0f, 0.032f, abs(_e749))) * _e753);
    let _e756 = gap;
    let _e760 = b_3;
    let _e765 = edgeFade;
    atmosphere = (exp(((-(_e756) * 1.56f) - (_e760 * 0.072f))) * _e765);
    let _e768 = ray_5;
    let _e769 = side_3;
    let _e771 = uo_2;
    let _e773 = ordinate;
    let _e777 = width_3;
    let _e778 = billow(vec2<f32>((dot(_e768, _e769) / _e771), (_e773 * 23f)), _e777);
    strandGas = _e778;
    let _e780 = gap;
    let _e784 = strandGas;
    let _e788 = b_3;
    let _e793 = grazing;
    let _e797 = strandGas;
    belt = ((exp(((-(_e780) * (9f + (5f * _e784))) - (_e788 * 0.073f))) * _e793) * (0.5f + (1.12f * _e797)));
    let _e803 = facing_1;
    lobe = (0.48f + (_e803 * 0.94f));
    let _e808 = light_4;
    let _e809 = gold;
    let _e811 = ring_1;
    let _e814 = flash;
    let _e817 = visible;
    let _e820 = atmosphere;
    let _e824 = belt;
    let _e828 = lobe;
    light_4 = (_e808 + ((_e809 * (((((0.42f * _e811) + (0.066f * _e814)) * _e817) + (0.22f * _e820)) + (1.27f * _e824))) * _e828));
    let _e831 = gap;
    let _e835 = b_3;
    let _e842 = strandGas;
    haze = (exp(((-(_e831) * 0.854f) - (_e835 * 0.077f))) * (0.51f + (0.84f * _e842)));
    let _e847 = light_4;
    let _e852 = haze;
    let _e854 = lobe;
    let _e856 = edgeFade;
    light_4 = (_e847 + (((vec3<f32>(0.139f, 0.086f, 0.049f) * _e852) * _e854) * _e856));
    let _e859 = light_4;
    let _e870 = b_3;
    let _e878 = b_3;
    let _e881 = lobe;
    let _e883 = edgeFade;
    light_4 = (_e859 + ((((vec3<f32>(0.104499996f, 0.0682f, 0.029700002f) * exp((-(_e870) * 0.127f))) * smoothstep(2f, 3.1f, _e878)) * _e881) * _e883));
    let _e886 = falling;
    if _e886 {
        {
            let _e889 = uo_2;
            inner = smoothstep(0.15f, 2.1f, _e889);
            let _e900 = facing_1;
            fringe = mix(vec3<f32>(0.44f, 0.62f, 1.64f), vec3<f32>(0.85f, 1.23f, 1.86f), vec3(_e900));
            let _e904 = limb_1;
            let _e910 = limb_1;
            skirt = (exp((-(_e904) * 15f)) + (0.22f * exp((-(_e910) * 4.85f))));
            let _e918 = light_4;
            let _e919 = fringe;
            let _e920 = inner;
            let _e926 = uo_2;
            let _e931 = lobe;
            let _e933 = ring_1;
            let _e935 = skirt;
            light_4 = (_e918 + ((((_e919 * _e920) * (0.34f + (0.5f * smoothstep(1.9f, 22f, _e926)))) * _e931) * (_e933 + (0.42f * _e935))));
            let _e940 = light_4;
            let _e941 = ray_5;
            let _e942 = o;
            let _e943 = side_3;
            let _e945 = sine_2;
            let _e949 = angle_3;
            let _e950 = fallLight(_e940, _e941, _e942, (_e943 / vec3(max(0.00001f, _e945))), _e949);
            light_4 = _e950;
        }
    }
    let _e951 = light_4;
    return _e951;
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var shift_2: f32 = 1f;
    var deflection: vec3<f32> = vec3(0f);
    var b2_: f32;
    var g_5: f32;
    var cosine: f32;
    var bg_1: vec3<f32>;
    var k_3: f32;
    var local_20: vec3<f32>;
    var tone_3: vec3<f32>;

    let _e94 = vRay_1;
    rd_2 = normalize(_e94);
    let _e102 = localBeta;
    let _e103 = localBeta;
    b2_ = dot(_e102, _e103);
    let _e106 = b2_;
    if (_e106 >= 0.00000000000000000001f) {
        {
            let _e111 = b2_;
            g_5 = inverseSqrt(max(0.000001f, (1f - _e111)));
            let _e116 = rd_2;
            let _e117 = localBeta;
            cosine = dot(_e116, _e117);
            let _e120 = g_5;
            let _e121 = g_5;
            let _e122 = cosine;
            let _e124 = g_5;
            let _e131 = localBeta;
            deflection = ((_e120 * (((_e121 * _e122) / (_e124 + 1f)) - 1f)) * _e131);
            let _e133 = rd_2;
            let _e134 = deflection;
            rd_2 = normalize((_e133 + _e134));
            let _e138 = g_5;
            let _e140 = cosine;
            shift_2 = (1f / (_e138 * (1f - _e140)));
        }
    }
    let _e145 = rd_2;
    let _e146 = blackHole(_e145);
    bg_1 = _e146;
    let _e147 = bg_1;
    let _e148 = lum;
    bg_1 = (_e147 * _e148);
    let _e150 = b2_;
    if (_e150 > 0.000000000001f) {
        {
            let _e153 = shift_2;
            k_3 = clamp(log2(_e153), -1f, 1f);
            let _e160 = k_3;
            if (_e160 > 0f) {
                let _e165 = k_3;
                let _e170 = k_3;
                let _e175 = k_3;
                local_20 = vec3<f32>((1f - (0.55f * _e165)), (1f - (0.09f * _e170)), (1f + (0.33f * _e175)));
            } else {
                let _e181 = k_3;
                let _e186 = k_3;
                let _e191 = k_3;
                local_20 = vec3<f32>((1f - (0.31f * _e181)), (1f + (0.4f * _e186)), (1f + (0.84f * _e191)));
            }
            let _e196 = local_20;
            tone_3 = _e196;
            let _e198 = bg_1;
            let _e199 = tone_3;
            let _e200 = shift_2;
            bg_1 = (_e198 * (_e199 * clamp(pow(_e200, 1.35f), 0.12f, 3f)));
        }
    }
    let _e208 = bg_1;
    let _e215 = bg_1;
    let _e230 = bg_1;
    bg_1 = mix(_e208, (vec3(0.69f) + (0.31f * (vec3(1f) - exp((-(max(vec3(0f), (_e215 - vec3(0.69f)))) * 3.2258f))))), step(vec3(0.69f), _e230));
    let _e233 = bg_1;
    let _e234 = pv_fragCoord;
    let _e236 = hash(_e234.xy);
    let _e247 = clamp((_e233 + vec3(((_e236 - 0.5f) / 256f))), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e247.x, _e247.y, _e247.z, 1f);
    return;
}

fn main_1() {
    let _e94 = pv_uniforms;
    uRight = _e94.pv_uRight;
    let _e96 = pv_uniforms;
    uUp = _e96.pv_uUp;
    let _e98 = pv_uniforms;
    uLook = _e98.pv_uLook;
    let _e100 = pv_uniforms;
    uSize = _e100.pv_uSize;
    let _e102 = pv_uniforms;
    starOne = _e102.pv_starOne;
    let _e104 = pv_uniforms;
    starTwo = _e104.pv_starTwo;
    let _e106 = pv_uniforms;
    glareMask = _e106.pv_glareMask;
    let _e108 = pv_uniforms;
    starsTint = _e108.pv_starsTint;
    let _e110 = pv_uniforms;
    localBeta = _e110.pv_localBeta;
    let _e112 = pv_uniforms;
    time_3 = _e112.pv_time;
    let _e114 = pv_uniforms;
    quiet = _e114.pv_quiet;
    let _e116 = pv_uniforms;
    scale_2 = _e116.pv_scale;
    let _e118 = pv_uniforms;
    lum = _e118.pv_lum;
    let _e120 = pv_uniforms;
    spin = _e120.pv_spin;
    let _e122 = pv_uniforms;
    shadowAngle = _e122.pv_shadowAngle;
    let _e124 = pv_uniforms;
    angleRows = _e124.pv_angleRows;
    let _e126 = pv_uniforms;
    diskCycle = _e126.pv_diskCycle;
    let _e128 = pv_uniforms;
    diskRate = _e128.pv_diskRate;
    let _e130 = pv_uniforms;
    jetTime = _e130.pv_jetTime;
    let _e132 = pv_uniforms;
    shadowShift = _e132.pv_shadowShift;
    let _e134 = pv_uniforms;
    plungeAge = _e134.pv_plungeAge;
    let _e136 = pv_uniforms;
    plungeRate = _e136.pv_plungeRate;
    let _e138 = pv_uniforms;
    gpuViewportSize = _e138.pv_gpuViewportSize;
    let _e141 = gl_FragCoord_1;
    let _e143 = gpuViewportSize;
    let _e145 = gl_FragCoord_1;
    let _e148 = gl_FragCoord_1;
    let _e149 = _e148.zw;
    pv_fragCoord = vec4<f32>(_e141.x, (_e143.y - _e145.y), _e149.x, _e149.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e146 = pv_fragColor;
    return FragmentOutput(_e146);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`glareMask`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`starsTint`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`localBeta`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:156,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:164,stride:4,columns:1,rows:1,kind:`float`},{name:`lum`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`shadowAngle`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`angleRows`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`diskCycle`,type:`float`,count:1,array:!1,offset:196,stride:4,columns:1,rows:1,kind:`float`},{name:`diskRate`,type:`float`,count:1,array:!1,offset:200,stride:4,columns:1,rows:1,kind:`float`},{name:`jetTime`,type:`float`,count:1,array:!1,offset:204,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowShift`,type:`float`,count:1,array:!1,offset:208,stride:4,columns:1,rows:1,kind:`float`},{name:`plungeAge`,type:`float`,count:1,array:!1,offset:212,stride:4,columns:1,rows:1,kind:`float`},{name:`plungeRate`,type:`float`,count:1,array:!1,offset:216,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:224,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:240,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`gas`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`paths`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`fallCurves`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativePaths`,type:`sampler2D`,textureBinding:9,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1},{name:`kerrTable`,type:`sampler2D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`outerRays`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};