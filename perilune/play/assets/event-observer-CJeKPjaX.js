var e={label:`event-observer`,vertex:`struct PeriluneUniforms {
    pv_aspect: f32,
    pv_scale: f32,
    pv_t: f32,
    pv_phase: f32,
    pv_quality: f32,
    pv_other: f32,
    pv_quiet: f32,
    pv_orbit: vec2<f32>,
    pv_beacon: vec4<f32>,
    pv_solActivity: vec3<f32>,
    pv_solPhase: f32,
    pv_toICRF: mat3x3<f32>,
    pv_lensFrame: mat3x3<f32>,
    pv_viewer: vec3<f32>,
    pv_angleScale: f32,
    pv_viewShift: vec2<f32>,
    pv_limb: vec4<f32>,
    pv_disks: vec4<f32>,
    pv_ink: vec3<f32>,
    pv_frontInk: vec3<f32>,
    pv_frontLight: vec3<f32>,
    pv_moonLight: vec3<f32>,
    pv_toBody: mat3x3<f32>,
    pv_mapped: f32,
    pv_track: array<vec4<f32>, 21>,
    pv_smallSource: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) uvScreen: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvScreen: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e57 = position_1;
    uvScreen = _e57.xy;
    let _e60 = position_1;
    let _e61 = _e60.xy;
    gl_Position = vec4<f32>(_e61.x, _e61.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e59 = gl_Position;
    let _e61 = gl_Position;
    gl_Position.z = ((_e59.z + _e61.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e62 = uvScreen;
    let _e64 = gl_Position;
    return VertexOutput(_e62, _e64);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_aspect: f32,
    pv_scale: f32,
    pv_t: f32,
    pv_phase: f32,
    pv_quality: f32,
    pv_other: f32,
    pv_quiet: f32,
    pv_orbit: vec2<f32>,
    pv_beacon: vec4<f32>,
    pv_solActivity: vec3<f32>,
    pv_solPhase: f32,
    pv_toICRF: mat3x3<f32>,
    pv_lensFrame: mat3x3<f32>,
    pv_viewer: vec3<f32>,
    pv_angleScale: f32,
    pv_viewShift: vec2<f32>,
    pv_limb: vec4<f32>,
    pv_disks: vec4<f32>,
    pv_ink: vec3<f32>,
    pv_frontInk: vec3<f32>,
    pv_frontLight: vec3<f32>,
    pv_moonLight: vec3<f32>,
    pv_toBody: mat3x3<f32>,
    pv_mapped: f32,
    pv_track: array<vec4<f32>, 21>,
    pv_smallSource: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> aspect: f32;
var<private> scale_2: f32;
var<private> t: f32;
var<private> phase: f32;
var<private> quality: f32;
var<private> other: f32;
var<private> quiet: f32;
var<private> orbit: vec2<f32>;
var<private> beacon: vec4<f32>;
var<private> solActivity: vec3<f32>;
var<private> solPhase: f32;
var<private> toICRF: mat3x3<f32>;
var<private> lensFrame: mat3x3<f32>;
var<private> viewer: vec3<f32>;
var<private> angleScale: f32;
var<private> viewShift: vec2<f32>;
var<private> limb: vec4<f32>;
var<private> disks: vec4<f32>;
var<private> ink: vec3<f32>;
var<private> frontInk: vec3<f32>;
var<private> frontLight: vec3<f32>;
var<private> moonLight: vec3<f32>;
var<private> toBody: mat3x3<f32>;
var<private> mapped: f32;
var<private> track: array<vec2<f32>, 21>;
var<private> smallSource: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_solNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_solNoise_sampler: sampler;
@group(0) @binding(3)
var pv_milkyway_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_milkyway_sampler: sampler;
@group(0) @binding(5)
var pv_face_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_face_sampler: sampler;
var<private> uvScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e93 = value_1;
    let _e94 = dpdy(_e93);
    return -(_e94);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e93 = value_3;
    let _e94 = dpdy(_e93);
    return -(_e94);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e93 = value_5;
    let _e94 = dpdy(_e93);
    return -(_e94);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e93 = value_7;
    let _e94 = dpdy(_e93);
    return -(_e94);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e93 = v_1;
    return clamp(_e93, 0f, 1f);
}

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e93 = a_1;
    c = cos(_e93);
    let _e96 = a_1;
    s = sin(_e96);
    let _e99 = c;
    let _e100 = s;
    let _e101 = s;
    let _e103 = c;
    return mat2x2<f32>(vec2<f32>(_e99, _e100), vec2<f32>(-(_e101), _e103));
}

fn rng(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e93 = p_1;
    let _e102 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, ((floor(_e93) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e102;
}

fn grain(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a_2: vec2<f32>;
    var f: vec2<f32>;

    p_3 = p_2;
    let _e93 = p_3;
    a_2 = floor(_e93);
    let _e96 = p_3;
    f = fract(_e96);
    let _e99 = a_2;
    let _e100 = f;
    let _e101 = f;
    let _e105 = f;
    let _e118 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (((_e99 + ((_e100 * _e101) * (vec2(3f) - (2f * _e105)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e118.y;
}

fn field(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var q: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.26f), vec2<f32>(-1.26f, 1.59f));
    var a_3: f32;

    p_5 = p_4;
    let _e102 = p_5;
    let _e103 = grain(_e102);
    a_3 = _e103;
    let _e105 = q;
    let _e106 = p_5;
    p_5 = ((_e105 * _e106) + vec2(14.3f));
    let _e111 = a_3;
    let _e113 = p_5;
    let _e114 = grain(_e113);
    a_3 = (_e111 + (0.51f * _e114));
    let _e117 = q;
    let _e118 = p_5;
    p_5 = ((_e117 * _e118) + vec2(61.3f));
    let _e123 = a_3;
    let _e125 = p_5;
    let _e126 = grain(_e125);
    a_3 = (_e123 + (0.26f * _e126));
    let _e129 = q;
    let _e130 = p_5;
    p_5 = ((_e129 * _e130) + vec2(37.8f));
    let _e135 = a_3;
    let _e137 = p_5;
    let _e138 = grain(_e137);
    a_3 = (_e135 + (0.13f * _e138));
    let _e141 = a_3;
    let _e143 = q;
    let _e144 = p_5;
    let _e149 = grain(((_e143 * _e144) + vec2(4.7f)));
    return ((_e141 + (0.07f * _e149)) * 0.507f);
}

fn value3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var a_4: vec3<f32>;
    var f_1: vec3<f32>;
    var uv: vec2<f32>;

    p_7 = p_6;
    let _e93 = p_7;
    a_4 = floor(_e93);
    let _e96 = p_7;
    f_1 = fract(_e96);
    let _e99 = f_1;
    let _e100 = f_1;
    let _e104 = f_1;
    f_1 = ((_e99 * _e100) * (vec3(3f) - (2f * _e104)));
    let _e109 = a_4;
    let _e111 = a_4;
    let _e118 = f_1;
    uv = ((((_e109.xy + (_e111.z * vec2<f32>(37f, 17f))) + _e118.xy) + vec2(0.5f)) / vec2(256f));
    let _e128 = uv;
    let _e130 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e128, 0f);
    let _e132 = uv;
    let _e145 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e132 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e147 = f_1;
    return mix(_e130.z, _e145.z, _e147.z);
}

fn fog(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var m: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
    var a_5: f32;

    p_9 = p_8;
    let _e111 = p_9;
    let _e112 = value3_(_e111);
    a_5 = _e112;
    let _e114 = m;
    let _e115 = p_9;
    p_9 = (((_e114 * _e115) * 2.013f) + vec3(27.1f));
    let _e122 = a_5;
    let _e124 = p_9;
    let _e125 = value3_(_e124);
    a_5 = (_e122 + (0.51f * _e125));
    let _e128 = m;
    let _e129 = p_9;
    p_9 = (((_e128 * _e129) * 2.018f) + vec3(43.1f));
    let _e136 = a_5;
    let _e138 = p_9;
    let _e139 = value3_(_e138);
    a_5 = (_e136 + (0.26f * _e139));
    let _e142 = m;
    let _e143 = p_9;
    p_9 = (((_e142 * _e143) * 2.023f) + vec3(38.5f));
    let _e150 = a_5;
    let _e152 = p_9;
    let _e153 = value3_(_e152);
    return ((_e150 + (0.13f * _e153)) * 0.527f);
}

fn sparkle(p_10: vec2<f32>, cut: f32, scale: f32) -> vec3<f32> {
    var p_11: vec2<f32>;
    var cut_1: f32;
    var scale_1: f32;
    var k: vec4<f32>;
    var hit: f32;
    var o: vec2<f32>;
    var d: f32;
    var bloom: f32;
    var tint: vec3<f32>;

    p_11 = p_10;
    cut_1 = cut;
    scale_1 = scale;
    let _e97 = p_11;
    let _e98 = rng(_e97);
    k = _e98;
    let _e100 = cut_1;
    let _e102 = k;
    hit = smoothstep(_e100, 1f, _e102.x);
    let _e106 = p_11;
    let _e111 = k;
    let _e116 = scale_1;
    o = (((fract(_e106) - vec2(0.14f)) - (_e111.yz * 0.72f)) * _e116);
    let _e119 = o;
    let _e120 = o;
    d = dot(_e119, _e120);
    let _e123 = d;
    let _e129 = d;
    bloom = (exp((-(_e123) * 177f)) + (0.08f * exp((-(_e129) * 25f))));
    let _e145 = k;
    tint = mix(vec3<f32>(0.48f, 0.66f, 1f), vec3<f32>(1f, 0.74f, 0.47f), vec3(_e145.w));
    let _e150 = tint;
    let _e151 = bloom;
    let _e153 = hit;
    return ((_e150 * _e151) * _e153);
}

fn stars(p_12: vec2<f32>) -> vec3<f32> {
    var p_13: vec2<f32>;
    var col: vec3<f32> = vec3<f32>(0.004f, 0.009f, 0.023f);
    var sk: vec2<f32>;
    var dust: f32;
    var arm: f32;

    p_13 = p_12;
    let _e93 = p_13;
    let _e94 = orbit;
    p_13 = (_e93 + (_e94 * 0.075f));
    let _e104 = turn(0.39f);
    let _e105 = p_13;
    sk = (_e104 * _e105);
    let _e108 = sk;
    let _e116 = field(((_e108 * vec2<f32>(2.4f, 6.1f)) + vec2(12f)));
    dust = _e116;
    let _e118 = sk;
    let _e123 = dust;
    arm = exp((-(abs(((_e118.y + 0.3f) + (0.38f * (_e123 - 0.5f))))) * 3f));
    let _e134 = col;
    let _e135 = arm;
    let _e136 = dust;
    col = (_e134 + ((_e135 * pow(_e136, 3f)) * vec3<f32>(0.118f, 0.17f, 0.285f)));
    let _e146 = col;
    let _e147 = p_13;
    let _e155 = sparkle(((_e147 * 61f) + vec2(16.3f)), 0.73f, 0.92f);
    col = (_e146 + (_e155 * 0.55f));
    let _e159 = col;
    let _e160 = p_13;
    let _e168 = sparkle(((_e160 * 31.4f) + vec2(84.7f)), 0.89f, 1.22f);
    col = (_e159 + (_e168 * 1.22f));
    let _e172 = col;
    let _e173 = p_13;
    let _e181 = sparkle(((_e173 * 9.8f) + vec2(3f)), 0.94f, 1.82f);
    col = (_e172 + (_e181 * 1.73f));
    let _e185 = col;
    return _e185;
}

fn glare(d_1: vec2<f32>, power: f32, color: vec3<f32>) -> vec3<f32> {
    var d_2: vec2<f32>;
    var power_1: f32;
    var color_1: vec3<f32>;
    var r: f32;

    d_2 = d_1;
    power_1 = power;
    color_1 = color;
    let _e97 = d_2;
    r = length(_e97);
    let _e100 = color_1;
    let _e101 = power_1;
    let _e104 = r;
    let _e111 = r;
    let _e119 = r;
    let _e127 = d_2;
    let _e133 = d_2;
    let _e143 = r;
    let _e147 = d_2;
    let _e150 = d_2;
    return ((_e100 * _e101) * (((((0.4f * exp((-(_e104) * 6.4f))) + (0.59f * exp((-(_e111) * 31f)))) + (1.6f * exp((-(_e119) * 83f)))) + (0.152f * exp(((-(abs(_e127.x)) * 2.8f) - (abs(_e133.y) * 266f))))) + (0.12f * exp(((-(_e143) * 9f) - (min(abs(_e147.x), abs(_e150.y)) * 76f))))));
}

fn cameraRay(uv_1: vec2<f32>) -> vec3<f32> {
    var uv_2: vec2<f32>;

    uv_2 = uv_1;
    let _e93 = lensFrame;
    let _e94 = uv_2;
    let _e95 = viewShift;
    let _e97 = angleScale;
    let _e98 = ((_e94 + _e95) * _e97);
    return normalize((_e93 * vec3<f32>(_e98.x, _e98.y, -1f)));
}

fn skyLight(ray: vec3<f32>) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var rd: vec3<f32>;
    var d_3: vec3<f32>;
    var gal: vec3<f32>;
    var uv_3: vec2<f32>;
    var du: vec2<f32>;
    var dv: vec2<f32>;
    var sky: vec3<f32>;
    var c_1: vec3<f32>;
    var i: i32 = 0i;
    var local: f32;
    var lat: f32;
    var p_14: vec2<f32>;
    var blend: f32;
    var s_1: vec3<f32>;

    ray_1 = ray;
    let _e93 = toICRF;
    let _e94 = ray_1;
    rd = (_e93 * _e94);
    let _e97 = rd;
    let _e99 = rd;
    let _e102 = rd;
    d_3 = vec3<f32>(_e97.x, -(_e99.z), _e102.y);
    let _e106 = d_3;
    let _e115 = d_3;
    let _e122 = d_3;
    gal = vec3<f32>(dot(_e106, vec3<f32>(-0.05487556f, -0.8734371f, -0.483835f)), dot(_e115, vec3<f32>(0.49410942f, -0.44482964f, 0.7469822f)), dot(_e122, vec3<f32>(-0.8676661f, -0.19807637f, 0.4559838f)));
    let _e133 = gal;
    let _e135 = gal;
    let _e142 = gal;
    uv_3 = vec2<f32>((0.5f - (atan2(_e133.y, _e135.x) * 0.15915494f)), (0.5f + (asin(clamp(_e142.z, -1f, 1f)) * 0.31830987f)));
    let _e154 = uv_3;
    let _e155 = dpdx(_e154);
    du = _e155;
    let _e157 = uv_3;
    let _e158 = pv_dFdy_1(_e157);
    dv = _e158;
    let _e161 = du;
    let _e163 = du;
    du.x = (_e161.x - round(_e163.x));
    let _e168 = dv;
    let _e170 = dv;
    dv.x = (_e168.x - round(_e170.x));
    let _e174 = uv_3;
    let _e175 = du;
    let _e176 = dv;
    let _e177 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e174, _e175, _e176);
    sky = _e177.xyz;
    let _e186 = sky;
    c_1 = (vec3<f32>(0.003f, 0.007f, 0.02f) + (max(vec3(0f), (_e186 - vec3(0.033f))) * vec3<f32>(0.37f, 0.45f, 0.57f)));
    loop {
        let _e200 = i;
        if !((_e200 < 2i)) {
            break;
        }
        {
            let _e207 = gal;
            let _e209 = i;
            if (_e209 == 0i) {
                local = 1f;
            } else {
                local = -1f;
            }
            let _e216 = local;
            lat = (_e207.z * _e216);
            let _e219 = gal;
            let _e223 = lat;
            let _e228 = i;
            p_14 = ((_e219.xy / vec2(max(0.43f, (1f + _e223)))) + vec2((f32(_e228) * 12.341f)));
            let _e238 = lat;
            blend = smoothstep(-0.44f, 0.44f, _e238);
            let _e241 = p_14;
            let _e249 = sparkle(((_e241 * 118f) + vec2(14.38f)), 0.65f, 0.82f);
            s_1 = (_e249 * 0.84f);
            let _e253 = s_1;
            let _e254 = p_14;
            let _e262 = sparkle(((_e254 * 52.7f) + vec2(45.29f)), 0.83f, 1.31f);
            s_1 = (_e253 + (_e262 * 1.47f));
            let _e266 = s_1;
            let _e267 = p_14;
            let _e275 = sparkle(((_e267 * 17.16f) + vec2(1.93f)), 0.89f, 2f);
            s_1 = (_e266 + (_e275 * 2.7f));
            let _e279 = c_1;
            let _e280 = s_1;
            let _e281 = blend;
            c_1 = (_e279 + (_e280 * _e281));
        }
        continuing {
            let _e204 = i;
            i = (_e204 + 1i);
        }
    }
    let _e284 = c_1;
    return _e284;
}

fn photosphere(p_15: vec2<f32>, tone: vec3<f32>, z: f32) -> vec3<f32> {
    var p_16: vec2<f32>;
    var tone_1: vec3<f32>;
    var z_1: f32;
    var surface: f32;
    var spot: f32;
    var light: vec3<f32>;

    p_16 = p_15;
    tone_1 = tone;
    z_1 = z;
    let _e98 = p_16;
    let _e101 = z_1;
    let _e105 = field(((17f * _e98) + vec2((15f * _e101))));
    let _e107 = p_16;
    let _e109 = grain((148f * _e107));
    let _e114 = p_16;
    let _e116 = grain((342f * _e114));
    surface = ((_e105 + (_e109 * 0.34f)) + (_e116 * 0.14f));
    let _e124 = p_16;
    let _e129 = field(((8f * _e124) + vec2(16f)));
    let _e131 = surface;
    spot = smoothstep(0.86f, 1.04f, (_e129 + (0.2f * _e131)));
    let _e136 = tone_1;
    let _e137 = tone_1;
    let _e139 = tone_1;
    let _e142 = z_1;
    light = mix((_e136 * _e137), _e139, vec3(smoothstep(0.03f, 0.91f, _e142)));
    let _e147 = light;
    let _e150 = z_1;
    let _e158 = surface;
    let _e162 = spot;
    return ((_e147 * (0.65f + (0.49f * pow(_e150, 0.66f)))) * ((0.73f + (0.43f * _e158)) - (0.4f * _e162)));
}

fn rays(p_17: vec2<f32>, r_1: f32, tone_2: vec3<f32>) -> vec3<f32> {
    var p_18: vec2<f32>;
    var r_2: f32;
    var tone_3: vec3<f32>;
    var d_4: f32;
    var n: vec2<f32>;
    var a_6: f32;

    p_18 = p_17;
    r_2 = r_1;
    tone_3 = tone_2;
    let _e98 = r_2;
    d_4 = max(0f, (_e98 - 1f));
    let _e103 = p_18;
    let _e104 = r_2;
    n = (_e103 / vec2(max(_e104, 0.0001f)));
    let _e111 = n;
    let _e116 = field(((9f * _e111) + vec2(2f)));
    let _e119 = n;
    let _e122 = grain((_e119 * 233f));
    a_6 = ((_e116 * 0.7f) + (_e122 * 0.3f));
    let _e127 = tone_3;
    let _e128 = tone_3;
    let _e132 = a_6;
    let _e137 = d_4;
    let _e144 = d_4;
    let _e152 = d_4;
    return (((_e127 * _e128) * (0.25f + (0.75f * _e132))) * (((0.51f * exp((-(_e137) * 1.9f))) + (1.08f * exp((-(_e144) * 12f)))) + (1.54f * exp((-(_e152) * 119f)))));
}

fn foreground(p_19: vec2<f32>, z_2: f32) -> vec3<f32> {
    var p_20: vec2<f32>;
    var z_3: f32;
    var n_1: vec3<f32>;
    var axis: vec3<f32>;
    var day: f32;
    var edge: f32;
    var coord: vec2<f32>;
    var albedo: vec3<f32>;
    var du_1: vec2<f32>;
    var dv_1: vec2<f32>;
    var cloud: f32;
    var a_7: f32;
    var b: f32;
    var haze: vec3<f32>;
    var direct: vec3<f32>;
    var fill: vec3<f32>;
    var surface_1: vec3<f32>;
    var scatter: f32;

    p_20 = p_19;
    z_3 = z_2;
    let _e95 = disks;
    if (_e95.y > 0.5f) {
        let _e99 = p_20;
        let _e100 = frontInk;
        let _e101 = z_3;
        let _e102 = photosphere(_e99, _e100, _e101);
        return _e102;
    }
    let _e103 = p_20;
    let _e104 = z_3;
    n_1 = vec3<f32>(_e103.x, _e103.y, _e104);
    let _e109 = toBody;
    let _e110 = n_1;
    axis = (_e109 * _e110);
    let _e113 = frontLight;
    let _e114 = n_1;
    day = dot(_e113, _e114);
    let _e118 = z_3;
    edge = pow((1f - _e118), 2.4f);
    let _e124 = axis;
    let _e126 = axis;
    let _e133 = axis;
    coord = vec2<f32>((0.5f + (atan2(_e124.z, _e126.x) * 0.15915494f)), (0.5f + (asin(clamp(_e133.y, -1f, 1f)) * 0.3183099f)));
    let _e146 = mapped;
    if (_e146 > 0.5f) {
        {
            let _e149 = coord;
            let _e150 = dpdx(_e149);
            du_1 = _e150;
            let _e152 = coord;
            let _e153 = pv_dFdy_1(_e152);
            dv_1 = _e153;
            let _e156 = du_1;
            let _e158 = du_1;
            du_1.x = (_e156.x - round(_e158.x));
            let _e163 = dv_1;
            let _e165 = dv_1;
            dv_1.x = (_e163.x - round(_e165.x));
            let _e169 = coord;
            let _e170 = du_1;
            let _e171 = dv_1;
            let _e172 = textureSampleGrad(pv_face_texture, pv_face_sampler, _e169, _e170, _e171);
            albedo = _e172.xyz;
            let _e174 = mapped;
            if (_e174 > 1.5f) {
                {
                    let _e179 = axis;
                    let _e182 = fog((_e179 * 11f));
                    let _e184 = axis;
                    let _e187 = fog((_e184 * 31f));
                    cloud = smoothstep(0.46f, 0.79f, (_e182 + (0.18f * _e187)));
                    let _e192 = albedo;
                    let _e197 = cloud;
                    albedo = mix(_e192, vec3<f32>(0.85f, 0.92f, 1f), vec3((_e197 * 0.87f)));
                }
            }
        }
    } else {
        {
            let _e202 = axis;
            let _e205 = fog((_e202 * 5.7f));
            a_7 = _e205;
            let _e207 = axis;
            let _e210 = a_7;
            let _e215 = fog(((_e207 * 17f) + vec3((_e210 * 1.4f))));
            b = _e215;
            let _e217 = frontInk;
            let _e220 = a_7;
            let _e224 = b;
            albedo = (_e217 * ((0.28f + (1.02f * _e220)) + (0.4f * _e224)));
        }
    }
    let _e228 = frontInk;
    haze = mix(_e228, vec3<f32>(0.19f, 0.59f, 1f), vec3(0.66f));
    let _e242 = day;
    direct = (vec3<f32>(1f, 0.98f, 0.9f) * pow(max(0f, _e242), 0.66f));
    let _e254 = z_3;
    fill = (vec3<f32>(0.082f, 0.117f, 0.18f) * (0.52f + (0.48f * _e254)));
    let _e259 = albedo;
    let _e260 = fill;
    let _e261 = direct;
    surface_1 = ((_e259 * (_e260 + _e261)) + vec3<f32>(0.004f, 0.008f, 0.017f));
    let _e275 = day;
    scatter = (0.22f + (0.78f * smoothstep(-0.21f, 0.66f, _e275)));
    let _e280 = surface_1;
    let _e281 = disks;
    let _e283 = haze;
    let _e285 = edge;
    let _e290 = z_3;
    let _e297 = scatter;
    surface_1 = (_e280 + (((_e281.z * _e283) * ((_e285 * 0.51f) + (0.28f * pow((1f - _e290), 8f)))) * _e297));
    let _e300 = surface_1;
    return _e300;
}

fn observerScene(uv_4: vec2<f32>, sky_1: vec3<f32>) -> vec3<f32> {
    var uv_5: vec2<f32>;
    var sky_2: vec3<f32>;
    var q_1: vec2<f32>;
    var dir: vec2<f32>;
    var edge_1: f32;
    var A: f32;
    var f_2: f32;
    var s_2: f32;
    var offset: vec2<f32>;
    var bulb: vec2<f32>;
    var body: vec2<f32>;
    var source: vec2<f32>;
    var screen: vec2<f32>;
    var dl: f32;
    var h: vec2<f32>;
    var r_3: f32;
    var d_5: f32;
    var aa: f32;
    var ab: f32;
    var visible: f32;
    var cover: f32;
    var c_2: vec3<f32>;
    var z_4: f32;
    var local_1: vec3<f32>;
    var color_2: vec3<f32>;
    var local_2: f32;
    var exposure: f32;
    var alt: f32;
    var strength: f32;
    var local_3: f32;
    var scatter_1: f32;
    var px: f32;
    var ds: f32 = 1000000f;
    var i_1: i32 = 1i;
    var a_8: vec2<f32>;
    var axis_1: vec2<f32>;
    var dd: vec2<f32>;
    var marker: vec2<f32>;
    var delta: f32;
    var dotRadius: f32;
    var radius: f32;
    var focus: f32;
    var path: f32;
    var color_3: vec3<f32> = vec3<f32>(0.51f, 0.91f, 1f);

    uv_5 = uv_4;
    sky_2 = sky_1;
    let _e95 = uv_5;
    let _e96 = viewShift;
    let _e99 = scale_2;
    q_1 = ((_e95 + _e96) / vec2((0.62f * _e99)));
    let _e104 = limb;
    dir = _e104.xy;
    let _e107 = limb;
    edge_1 = _e107.z;
    let _e110 = limb;
    A = max(_e110.w, 0.0000001f);
    let _e117 = A;
    f_2 = (1f / (1f + _e117));
    let _e122 = f_2;
    s_2 = (1f - _e122);
    let _e125 = dir;
    let _e127 = A;
    let _e128 = edge_1;
    let _e132 = f_2;
    offset = ((_e125 * (1f + (_e127 * _e128))) * _e132);
    let _e135 = offset;
    let _e137 = f_2;
    bulb = (-(_e135) * _e137);
    let _e140 = offset;
    let _e141 = s_2;
    body = (_e140 * _e141);
    let _e144 = q_1;
    let _e145 = bulb;
    let _e147 = s_2;
    source = ((_e144 - _e145) / vec2(max(_e147, 0.0000001f)));
    let _e153 = q_1;
    let _e154 = body;
    let _e156 = f_2;
    screen = ((_e153 - _e154) / vec2(_e156));
    let _e160 = screen;
    dl = (length(_e160) - 1f);
    let _e165 = other;
    if (_e165 > 0.5f) {
        {
            let _e168 = q_1;
            source = _e168;
            let _e169 = edge_1;
            let _e170 = dir;
            let _e172 = q_1;
            h = ((_e169 * _e170) - _e172);
            let _e175 = dir;
            let _e177 = A;
            let _e178 = h;
            screen = (-(_e175) - (_e177 * _e178));
            let _e182 = dir;
            let _e183 = h;
            let _e186 = A;
            let _e187 = h;
            let _e188 = h;
            let _e192 = screen;
            dl = (((2f * dot(_e182, _e183)) + (_e186 * dot(_e187, _e188))) / (length(_e192) + 1f));
        }
    }
    let _e197 = source;
    r_3 = length(_e197);
    let _e200 = screen;
    d_5 = length(_e200);
    let _e205 = r_3;
    let _e206 = fwidth(_e205);
    aa = max(0.00001f, (0.58f * _e206));
    let _e212 = dl;
    let _e213 = fwidth(_e212);
    ab = max(0.00001f, (0.58f * _e213));
    let _e219 = aa;
    let _e222 = aa;
    let _e224 = r_3;
    visible = (1f - smoothstep((1f - _e219), (1f + _e222), _e224));
    let _e229 = ab;
    let _e231 = ab;
    let _e232 = dl;
    cover = (1f - smoothstep(-(_e229), _e231, _e232));
    let _e236 = sky_2;
    c_2 = _e236;
    let _e238 = disks;
    let _e242 = r_3;
    if ((_e238.x > 0.5f) && (_e242 < 7f)) {
        let _e246 = c_2;
        let _e247 = source;
        let _e248 = r_3;
        let _e249 = ink;
        let _e250 = rays(_e247, _e248, _e249);
        let _e252 = disks;
        c_2 = (_e246 + (_e250 * (1f - _e252.w)));
    }
    let _e257 = visible;
    if (_e257 > 0f) {
        {
            let _e262 = r_3;
            let _e263 = r_3;
            z_4 = sqrt(max(0f, (1f - (_e262 * _e263))));
            let _e269 = disks;
            if (_e269.x > 0.5f) {
                let _e273 = source;
                let _e274 = ink;
                let _e275 = z_4;
                let _e276 = photosphere(_e273, _e274, _e275);
                local_1 = _e276;
            } else {
                let _e277 = ink;
                let _e280 = source;
                let _e281 = z_4;
                let _e285 = moonLight;
                let _e294 = source;
                let _e297 = field((_e294 * 9f));
                local_1 = ((_e277 * (0.19f + pow(max(0f, dot(vec3<f32>(_e280.x, _e280.y, _e281), _e285)), 0.66f))) * (0.42f + (0.9f * _e297)));
            }
            let _e302 = local_1;
            color_2 = _e302;
            let _e304 = c_2;
            let _e305 = color_2;
            let _e306 = visible;
            c_2 = mix(_e304, _e305, vec3(_e306));
        }
    }
    let _e309 = disks;
    let _e313 = d_5;
    if ((_e309.y > 0.5f) && (_e313 < 7f)) {
        let _e317 = c_2;
        let _e318 = screen;
        let _e319 = d_5;
        let _e320 = frontInk;
        let _e321 = rays(_e318, _e319, _e320);
        c_2 = (_e317 + _e321);
    }
    let _e323 = cover;
    if (_e323 > 0f) {
        {
            let _e326 = other;
            let _e329 = disks;
            if ((_e326 > 0.5f) && (_e329.y < 0.5f)) {
                let _e338 = A;
                local_2 = (0.24f + (0.76f * smoothstep(0.02f, 0.24f, _e338)));
            } else {
                local_2 = 1f;
            }
            let _e344 = local_2;
            exposure = _e344;
            let _e346 = c_2;
            let _e347 = screen;
            let _e350 = d_5;
            let _e351 = d_5;
            let _e356 = foreground(_e347, sqrt(max(0f, (1f - (_e350 * _e351)))));
            let _e357 = exposure;
            let _e359 = cover;
            c_2 = mix(_e346, (_e356 * _e357), vec3(_e359));
        }
    }
    let _e362 = disks;
    if (_e362.z > 0.5f) {
        {
            let _e367 = d_5;
            alt = max(0f, (_e367 - 1f));
            let _e377 = frontLight;
            let _e379 = screen;
            strength = (0.28f + (0.72f * smoothstep(-0.24f, 0.32f, dot(_e377.xy, _e379))));
            let _e385 = other;
            if (_e385 > 0.5f) {
                let _e392 = A;
                local_3 = (0.14f + (0.86f * smoothstep(0.04f, 0.31f, _e392)));
            } else {
                local_3 = 1f;
            }
            let _e398 = local_3;
            scatter_1 = _e398;
            let _e400 = c_2;
            let _e402 = cover;
            let _e405 = visible;
            let _e408 = strength;
            let _e410 = scatter_1;
            let _e418 = alt;
            let _e425 = alt;
            c_2 = (_e400 + ((((((1f - _e402) * (1f - _e405)) * _e408) * _e410) * vec3<f32>(0.17f, 0.55f, 1f)) * ((0.25f * exp((-(_e418) * 24f))) + (0.84f * exp((-(_e425) * 176f))))));
        }
    }
    let _e434 = other;
    if (_e434 < 0.5f) {
        {
            let _e437 = q_1;
            let _e438 = dpdx(_e437);
            let _e440 = q_1;
            let _e441 = pv_dFdy_1(_e440);
            px = max(length(_e438), length(_e441));
            loop {
                let _e449 = i_1;
                if !((_e449 < 21i)) {
                    break;
                }
                {
                    let _e456 = i_1;
                    let _e460 = track[(_e456 - 1i)];
                    a_8 = _e460;
                    let _e462 = i_1;
                    let _e464 = track[_e462];
                    let _e465 = a_8;
                    axis_1 = (_e464 - _e465);
                    let _e468 = q_1;
                    let _e469 = a_8;
                    let _e471 = axis_1;
                    let _e472 = q_1;
                    let _e473 = a_8;
                    let _e475 = axis_1;
                    let _e478 = axis_1;
                    let _e479 = axis_1;
                    let _e483 = sat((dot((_e472 - _e473), _e475) / max(0.0000000000000001f, dot(_e478, _e479))));
                    dd = ((_e468 - _e469) - (_e471 * _e483));
                    let _e487 = ds;
                    let _e488 = dd;
                    let _e489 = dd;
                    ds = min(_e487, dot(_e488, _e489));
                }
                continuing {
                    let _e453 = i_1;
                    i_1 = (_e453 + 1i);
                }
            }
            let _e492 = q_1;
            let _e493 = body;
            let _e494 = bulb;
            let _e495 = smallSource;
            marker = (_e492 - mix(_e493, _e494, vec2(_e495)));
            let _e500 = marker;
            delta = length(_e500);
            let _e504 = px;
            let _e506 = f_2;
            let _e507 = s_2;
            let _e508 = smallSource;
            dotRadius = max((3.2f * _e504), mix(_e506, _e507, _e508));
            let _e512 = dotRadius;
            let _e514 = px;
            radius = (_e512 + (7f * _e514));
            let _e520 = px;
            let _e523 = px;
            let _e525 = delta;
            let _e526 = radius;
            focus = (1f - smoothstep((0.2f * _e520), (1.35f * _e523), abs((_e525 - _e526))));
            let _e532 = focus;
            let _e536 = marker;
            let _e538 = marker;
            focus = (_e532 * smoothstep(0.19f, 0.48f, abs(sin((4f * atan2(_e536.y, _e538.x))))));
            let _e548 = px;
            let _e551 = px;
            let _e553 = ds;
            let _e557 = radius;
            let _e559 = radius;
            let _e561 = delta;
            path = ((1f - smoothstep((0.18f * _e548), (1.05f * _e551), sqrt(_e553))) * smoothstep(_e557, (1.25f * _e559), _e561));
            let _e570 = c_2;
            let _e571 = color_3;
            let _e573 = path;
            c_2 = mix(_e570, _e571, vec3((0.53f * _e573)));
            let _e577 = c_2;
            let _e578 = color_3;
            let _e580 = focus;
            c_2 = mix(_e577, _e578, vec3((0.94f * _e580)));
            let _e584 = disks;
            let _e588 = smallSource;
            let _e592 = s_2;
            let _e594 = px;
            if (((_e584.w < 0.99999f) && (_e588 > 0.5f)) && (_e592 < (3f * _e594))) {
                {
                    let _e598 = c_2;
                    let _e599 = marker;
                    let _e600 = scale_2;
                    let _e607 = disks;
                    let _e611 = ink;
                    let _e612 = glare((_e599 / vec2(max(_e600, 0.6f))), (0.82f * (1f - _e607.w)), _e611);
                    c_2 = (_e598 + _e612);
                }
            }
        }
    }
    let _e614 = c_2;
    return _e614;
}

fn pv_main() {
    var uv_6: vec2<f32>;
    var p_21: vec2<f32>;
    var c_3: vec3<f32>;
    var d_6: f32;

    let _e91 = uvScreen_1;
    let _e92 = aspect;
    uv_6 = (_e91 * vec2<f32>(_e92, 1f));
    let _e97 = uv_6;
    let _e99 = scale_2;
    p_21 = (_e97 / vec2(max(0.15f, _e99)));
    let _e104 = uv_6;
    let _e105 = cameraRay(_e104);
    let _e106 = skyLight(_e105);
    c_3 = _e106;
    let _e108 = beacon;
    if (_e108.w > 0.0001f) {
        {
            let _e112 = uv_6;
            let _e113 = beacon;
            d_6 = length((_e112 - _e113.xy));
            let _e118 = c_3;
            let _e119 = uv_6;
            let _e120 = beacon;
            let _e123 = beacon;
            let _e129 = glare((_e119 - _e120.xy), _e123.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_3 = (_e118 + _e129);
            let _e131 = c_3;
            let _e139 = d_6;
            let _e141 = beacon;
            let _e148 = beacon;
            c_3 = (_e131 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e139 / max(0.0001f, _e141.z))))) * _e148.w));
        }
    }
    let _e152 = uv_6;
    let _e153 = c_3;
    let _e154 = observerScene(_e152, _e153);
    c_3 = _e154;
    let _e155 = c_3;
    let _e156 = pv_fragCoord;
    let _e158 = rng(_e156.xy);
    c_3 = (_e155 + vec3(((_e158.w - 0.5f) / 295f)));
    let _e166 = c_3;
    let _e169 = max(_e166, vec3(0f));
    pv_fragColor = vec4<f32>(_e169.x, _e169.y, _e169.z, 1f);
    return;
}

fn main_1() {
    let _e91 = pv_uniforms;
    aspect = _e91.pv_aspect;
    let _e93 = pv_uniforms;
    scale_2 = _e93.pv_scale;
    let _e95 = pv_uniforms;
    t = _e95.pv_t;
    let _e97 = pv_uniforms;
    phase = _e97.pv_phase;
    let _e99 = pv_uniforms;
    quality = _e99.pv_quality;
    let _e101 = pv_uniforms;
    other = _e101.pv_other;
    let _e103 = pv_uniforms;
    quiet = _e103.pv_quiet;
    let _e105 = pv_uniforms;
    orbit = _e105.pv_orbit;
    let _e107 = pv_uniforms;
    beacon = _e107.pv_beacon;
    let _e109 = pv_uniforms;
    solActivity = _e109.pv_solActivity;
    let _e111 = pv_uniforms;
    solPhase = _e111.pv_solPhase;
    let _e113 = pv_uniforms;
    toICRF = _e113.pv_toICRF;
    let _e115 = pv_uniforms;
    lensFrame = _e115.pv_lensFrame;
    let _e117 = pv_uniforms;
    viewer = _e117.pv_viewer;
    let _e119 = pv_uniforms;
    angleScale = _e119.pv_angleScale;
    let _e121 = pv_uniforms;
    viewShift = _e121.pv_viewShift;
    let _e123 = pv_uniforms;
    limb = _e123.pv_limb;
    let _e125 = pv_uniforms;
    disks = _e125.pv_disks;
    let _e127 = pv_uniforms;
    ink = _e127.pv_ink;
    let _e129 = pv_uniforms;
    frontInk = _e129.pv_frontInk;
    let _e131 = pv_uniforms;
    frontLight = _e131.pv_frontLight;
    let _e133 = pv_uniforms;
    moonLight = _e133.pv_moonLight;
    let _e135 = pv_uniforms;
    toBody = _e135.pv_toBody;
    let _e137 = pv_uniforms;
    mapped = _e137.pv_mapped;
    let _e144 = pv_uniforms.pv_track[0];
    track[0i] = _e144.xy;
    let _e151 = pv_uniforms.pv_track[1];
    track[1i] = _e151.xy;
    let _e158 = pv_uniforms.pv_track[2];
    track[2i] = _e158.xy;
    let _e165 = pv_uniforms.pv_track[3];
    track[3i] = _e165.xy;
    let _e172 = pv_uniforms.pv_track[4];
    track[4i] = _e172.xy;
    let _e179 = pv_uniforms.pv_track[5];
    track[5i] = _e179.xy;
    let _e186 = pv_uniforms.pv_track[6];
    track[6i] = _e186.xy;
    let _e193 = pv_uniforms.pv_track[7];
    track[7i] = _e193.xy;
    let _e200 = pv_uniforms.pv_track[8];
    track[8i] = _e200.xy;
    let _e207 = pv_uniforms.pv_track[9];
    track[9i] = _e207.xy;
    let _e214 = pv_uniforms.pv_track[10];
    track[10i] = _e214.xy;
    let _e221 = pv_uniforms.pv_track[11];
    track[11i] = _e221.xy;
    let _e228 = pv_uniforms.pv_track[12];
    track[12i] = _e228.xy;
    let _e235 = pv_uniforms.pv_track[13];
    track[13i] = _e235.xy;
    let _e242 = pv_uniforms.pv_track[14];
    track[14i] = _e242.xy;
    let _e249 = pv_uniforms.pv_track[15];
    track[15i] = _e249.xy;
    let _e256 = pv_uniforms.pv_track[16];
    track[16i] = _e256.xy;
    let _e263 = pv_uniforms.pv_track[17];
    track[17i] = _e263.xy;
    let _e270 = pv_uniforms.pv_track[18];
    track[18i] = _e270.xy;
    let _e277 = pv_uniforms.pv_track[19];
    track[19i] = _e277.xy;
    let _e284 = pv_uniforms.pv_track[20];
    track[20i] = _e284.xy;
    let _e286 = pv_uniforms;
    smallSource = _e286.pv_smallSource;
    let _e288 = pv_uniforms;
    gpuViewportSize = _e288.pv_gpuViewportSize;
    let _e291 = gl_FragCoord_1;
    let _e293 = gpuViewportSize;
    let _e295 = gl_FragCoord_1;
    let _e298 = gl_FragCoord_1;
    let _e299 = _e298.zw;
    pv_fragCoord = vec4<f32>(_e291.x, (_e293.y - _e295.y), _e299.x, _e299.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uvScreen_1 = uvScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e132 = pv_fragColor;
    return FragmentOutput(_e132);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`aspect`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`t`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`quality`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`other`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`orbit`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`beacon`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`toICRF`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`lensFrame`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`viewer`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`angleScale`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`viewShift`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`},{name:`limb`,type:`vec4`,count:1,array:!1,offset:208,stride:16,columns:1,rows:4,kind:`float`},{name:`disks`,type:`vec4`,count:1,array:!1,offset:224,stride:16,columns:1,rows:4,kind:`float`},{name:`ink`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`frontInk`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`frontLight`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`moonLight`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`toBody`,type:`mat3`,count:1,array:!1,offset:304,stride:48,columns:3,rows:3,kind:`float`},{name:`mapped`,type:`float`,count:1,array:!1,offset:352,stride:4,columns:1,rows:1,kind:`float`},{name:`track`,type:`vec2`,count:21,array:!0,offset:368,stride:16,columns:1,rows:2,kind:`float`},{name:`smallSource`,type:`float`,count:1,array:!1,offset:704,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:712,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:720,textures:[{name:`solNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`milkyway`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`face`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};