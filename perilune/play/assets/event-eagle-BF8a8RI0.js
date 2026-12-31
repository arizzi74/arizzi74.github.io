var e={label:`event-eagle`,vertex:`struct PeriluneUniforms {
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
    let _e37 = position_1;
    uvScreen = _e37.xy;
    let _e40 = position_1;
    let _e41 = _e40.xy;
    gl_Position = vec4<f32>(_e41.x, _e41.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e39 = gl_Position;
    let _e41 = gl_Position;
    gl_Position.z = ((_e39.z + _e41.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e42 = uvScreen;
    let _e44 = gl_Position;
    return VertexOutput(_e42, _e44);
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
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const twist: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));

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
var pv_vapor_texture: texture_3d<f32>;
@group(0) @binding(6)
var pv_vapor_sampler: sampler;
var<private> uvScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e63 = value_1;
    let _e64 = dpdy(_e63);
    return -(_e64);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e63 = value_3;
    let _e64 = dpdy(_e63);
    return -(_e64);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e63 = value_5;
    let _e64 = dpdy(_e63);
    return -(_e64);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e63 = value_7;
    let _e64 = dpdy(_e63);
    return -(_e64);
}

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e63 = v_1;
    return clamp(_e63, 0f, 1f);
}

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e63 = a_1;
    c = cos(_e63);
    let _e66 = a_1;
    s = sin(_e66);
    let _e69 = c;
    let _e70 = s;
    let _e71 = s;
    let _e73 = c;
    return mat2x2<f32>(vec2<f32>(_e69, _e70), vec2<f32>(-(_e71), _e73));
}

fn rng(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e63 = p_1;
    let _e72 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, ((floor(_e63) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e72;
}

fn grain(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a_2: vec2<f32>;
    var f: vec2<f32>;

    p_3 = p_2;
    let _e63 = p_3;
    a_2 = floor(_e63);
    let _e66 = p_3;
    f = fract(_e66);
    let _e69 = a_2;
    let _e70 = f;
    let _e71 = f;
    let _e75 = f;
    let _e88 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (((_e69 + ((_e70 * _e71) * (vec2(3f) - (2f * _e75)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e88.y;
}

fn field(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var q: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.26f), vec2<f32>(-1.26f, 1.59f));
    var a_3: f32;

    p_5 = p_4;
    let _e72 = p_5;
    let _e73 = grain(_e72);
    a_3 = _e73;
    let _e75 = q;
    let _e76 = p_5;
    p_5 = ((_e75 * _e76) + vec2(14.3f));
    let _e81 = a_3;
    let _e83 = p_5;
    let _e84 = grain(_e83);
    a_3 = (_e81 + (0.51f * _e84));
    let _e87 = q;
    let _e88 = p_5;
    p_5 = ((_e87 * _e88) + vec2(61.3f));
    let _e93 = a_3;
    let _e95 = p_5;
    let _e96 = grain(_e95);
    a_3 = (_e93 + (0.26f * _e96));
    let _e99 = q;
    let _e100 = p_5;
    p_5 = ((_e99 * _e100) + vec2(37.8f));
    let _e105 = a_3;
    let _e107 = p_5;
    let _e108 = grain(_e107);
    a_3 = (_e105 + (0.13f * _e108));
    let _e111 = a_3;
    let _e113 = q;
    let _e114 = p_5;
    let _e119 = grain(((_e113 * _e114) + vec2(4.7f)));
    return ((_e111 + (0.07f * _e119)) * 0.507f);
}

fn value3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var a_4: vec3<f32>;
    var f_1: vec3<f32>;
    var uv: vec2<f32>;

    p_7 = p_6;
    let _e63 = p_7;
    a_4 = floor(_e63);
    let _e66 = p_7;
    f_1 = fract(_e66);
    let _e69 = f_1;
    let _e70 = f_1;
    let _e74 = f_1;
    f_1 = ((_e69 * _e70) * (vec3(3f) - (2f * _e74)));
    let _e79 = a_4;
    let _e81 = a_4;
    let _e88 = f_1;
    uv = ((((_e79.xy + (_e81.z * vec2<f32>(37f, 17f))) + _e88.xy) + vec2(0.5f)) / vec2(256f));
    let _e98 = uv;
    let _e100 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e98, 0f);
    let _e102 = uv;
    let _e115 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e102 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e117 = f_1;
    return mix(_e100.z, _e115.z, _e117.z);
}

fn fog(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var m: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
    var a_5: f32;

    p_9 = p_8;
    let _e81 = p_9;
    let _e82 = value3_(_e81);
    a_5 = _e82;
    let _e84 = m;
    let _e85 = p_9;
    p_9 = (((_e84 * _e85) * 2.013f) + vec3(27.1f));
    let _e92 = a_5;
    let _e94 = p_9;
    let _e95 = value3_(_e94);
    a_5 = (_e92 + (0.51f * _e95));
    let _e98 = m;
    let _e99 = p_9;
    p_9 = (((_e98 * _e99) * 2.018f) + vec3(43.1f));
    let _e106 = a_5;
    let _e108 = p_9;
    let _e109 = value3_(_e108);
    a_5 = (_e106 + (0.26f * _e109));
    let _e112 = m;
    let _e113 = p_9;
    p_9 = (((_e112 * _e113) * 2.023f) + vec3(38.5f));
    let _e120 = a_5;
    let _e122 = p_9;
    let _e123 = value3_(_e122);
    return ((_e120 + (0.13f * _e123)) * 0.527f);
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
    let _e67 = p_11;
    let _e68 = rng(_e67);
    k = _e68;
    let _e70 = cut_1;
    let _e72 = k;
    hit = smoothstep(_e70, 1f, _e72.x);
    let _e76 = p_11;
    let _e81 = k;
    let _e86 = scale_1;
    o = (((fract(_e76) - vec2(0.14f)) - (_e81.yz * 0.72f)) * _e86);
    let _e89 = o;
    let _e90 = o;
    d = dot(_e89, _e90);
    let _e93 = d;
    let _e99 = d;
    bloom = (exp((-(_e93) * 177f)) + (0.08f * exp((-(_e99) * 25f))));
    let _e115 = k;
    tint = mix(vec3<f32>(0.48f, 0.66f, 1f), vec3<f32>(1f, 0.74f, 0.47f), vec3(_e115.w));
    let _e120 = tint;
    let _e121 = bloom;
    let _e123 = hit;
    return ((_e120 * _e121) * _e123);
}

fn stars(p_12: vec2<f32>) -> vec3<f32> {
    var p_13: vec2<f32>;
    var col: vec3<f32> = vec3<f32>(0.004f, 0.009f, 0.023f);
    var sk: vec2<f32>;
    var dust: f32;
    var arm: f32;

    p_13 = p_12;
    let _e63 = p_13;
    let _e64 = orbit;
    p_13 = (_e63 + (_e64 * 0.075f));
    let _e74 = turn(0.39f);
    let _e75 = p_13;
    sk = (_e74 * _e75);
    let _e78 = sk;
    let _e86 = field(((_e78 * vec2<f32>(2.4f, 6.1f)) + vec2(12f)));
    dust = _e86;
    let _e88 = sk;
    let _e93 = dust;
    arm = exp((-(abs(((_e88.y + 0.3f) + (0.38f * (_e93 - 0.5f))))) * 3f));
    let _e104 = col;
    let _e105 = arm;
    let _e106 = dust;
    col = (_e104 + ((_e105 * pow(_e106, 3f)) * vec3<f32>(0.118f, 0.17f, 0.285f)));
    let _e116 = col;
    let _e117 = p_13;
    let _e125 = sparkle(((_e117 * 61f) + vec2(16.3f)), 0.73f, 0.92f);
    col = (_e116 + (_e125 * 0.55f));
    let _e129 = col;
    let _e130 = p_13;
    let _e138 = sparkle(((_e130 * 31.4f) + vec2(84.7f)), 0.89f, 1.22f);
    col = (_e129 + (_e138 * 1.22f));
    let _e142 = col;
    let _e143 = p_13;
    let _e151 = sparkle(((_e143 * 9.8f) + vec2(3f)), 0.94f, 1.82f);
    col = (_e142 + (_e151 * 1.73f));
    let _e155 = col;
    return _e155;
}

fn glare(d_1: vec2<f32>, power: f32, color: vec3<f32>) -> vec3<f32> {
    var d_2: vec2<f32>;
    var power_1: f32;
    var color_1: vec3<f32>;
    var r: f32;

    d_2 = d_1;
    power_1 = power;
    color_1 = color;
    let _e67 = d_2;
    r = length(_e67);
    let _e70 = color_1;
    let _e71 = power_1;
    let _e74 = r;
    let _e81 = r;
    let _e89 = r;
    let _e97 = d_2;
    let _e103 = d_2;
    let _e113 = r;
    let _e117 = d_2;
    let _e120 = d_2;
    return ((_e70 * _e71) * (((((0.4f * exp((-(_e74) * 6.4f))) + (0.59f * exp((-(_e81) * 31f)))) + (1.6f * exp((-(_e89) * 83f)))) + (0.152f * exp(((-(abs(_e97.x)) * 2.8f) - (abs(_e103.y) * 266f))))) + (0.12f * exp(((-(_e113) * 9f) - (min(abs(_e117.x), abs(_e120.y)) * 76f))))));
}

fn cameraRay(uv_1: vec2<f32>) -> vec3<f32> {
    var uv_2: vec2<f32>;

    uv_2 = uv_1;
    let _e63 = lensFrame;
    let _e64 = uv_2;
    let _e65 = viewShift;
    let _e67 = angleScale;
    let _e68 = ((_e64 + _e65) * _e67);
    return normalize((_e63 * vec3<f32>(_e68.x, _e68.y, -1f)));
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
    let _e63 = toICRF;
    let _e64 = ray_1;
    rd = (_e63 * _e64);
    let _e67 = rd;
    let _e69 = rd;
    let _e72 = rd;
    d_3 = vec3<f32>(_e67.x, -(_e69.z), _e72.y);
    let _e76 = d_3;
    let _e85 = d_3;
    let _e92 = d_3;
    gal = vec3<f32>(dot(_e76, vec3<f32>(-0.05487556f, -0.8734371f, -0.483835f)), dot(_e85, vec3<f32>(0.49410942f, -0.44482964f, 0.7469822f)), dot(_e92, vec3<f32>(-0.8676661f, -0.19807637f, 0.4559838f)));
    let _e103 = gal;
    let _e105 = gal;
    let _e112 = gal;
    uv_3 = vec2<f32>((0.5f - (atan2(_e103.y, _e105.x) * 0.15915494f)), (0.5f + (asin(clamp(_e112.z, -1f, 1f)) * 0.31830987f)));
    let _e124 = uv_3;
    let _e125 = dpdx(_e124);
    du = _e125;
    let _e127 = uv_3;
    let _e128 = pv_dFdy_1(_e127);
    dv = _e128;
    let _e131 = du;
    let _e133 = du;
    du.x = (_e131.x - round(_e133.x));
    let _e138 = dv;
    let _e140 = dv;
    dv.x = (_e138.x - round(_e140.x));
    let _e144 = uv_3;
    let _e145 = du;
    let _e146 = dv;
    let _e147 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e144, _e145, _e146);
    sky = _e147.xyz;
    let _e156 = sky;
    c_1 = (vec3<f32>(0.003f, 0.007f, 0.02f) + (max(vec3(0f), (_e156 - vec3(0.033f))) * vec3<f32>(0.37f, 0.45f, 0.57f)));
    loop {
        let _e170 = i;
        if !((_e170 < 2i)) {
            break;
        }
        {
            let _e177 = gal;
            let _e179 = i;
            if (_e179 == 0i) {
                local = 1f;
            } else {
                local = -1f;
            }
            let _e186 = local;
            lat = (_e177.z * _e186);
            let _e189 = gal;
            let _e193 = lat;
            let _e198 = i;
            p_14 = ((_e189.xy / vec2(max(0.43f, (1f + _e193)))) + vec2((f32(_e198) * 12.341f)));
            let _e208 = lat;
            blend = smoothstep(-0.44f, 0.44f, _e208);
            let _e211 = p_14;
            let _e219 = sparkle(((_e211 * 118f) + vec2(14.38f)), 0.65f, 0.82f);
            s_1 = (_e219 * 0.84f);
            let _e223 = s_1;
            let _e224 = p_14;
            let _e232 = sparkle(((_e224 * 52.7f) + vec2(45.29f)), 0.83f, 1.31f);
            s_1 = (_e223 + (_e232 * 1.47f));
            let _e236 = s_1;
            let _e237 = p_14;
            let _e245 = sparkle(((_e237 * 17.16f) + vec2(1.93f)), 0.89f, 2f);
            s_1 = (_e236 + (_e245 * 2.7f));
            let _e249 = c_1;
            let _e250 = s_1;
            let _e251 = blend;
            c_1 = (_e249 + (_e250 * _e251));
        }
        continuing {
            let _e174 = i;
            i = (_e174 + 1i);
        }
    }
    let _e254 = c_1;
    return _e254;
}

fn rnd3_(p_15: vec3<f32>) -> vec4<f32> {
    var p_16: vec3<f32>;

    p_16 = p_15;
    let _e63 = p_16;
    let _e71 = textureSampleLevel(pv_vapor_texture, pv_vapor_sampler, ((_e63 + vec3(0.5f)) / vec3(64f)), 0f);
    return _e71;
}

fn billow(p_17: vec3<f32>) -> vec4<f32> {
    var p_18: vec3<f32>;
    var n: vec4<f32>;

    p_18 = p_17;
    let _e64 = p_18;
    let _e65 = rnd3_(_e64);
    n = _e65;
    let _e67 = p_18;
    p_18 = (((twist * _e67) * 2.037f) + vec3(11.7f));
    let _e74 = n;
    let _e75 = p_18;
    let _e76 = rnd3_(_e75);
    n = (_e74 + (_e76 * 0.565f));
    let _e80 = p_18;
    p_18 = (((twist * _e80) * 2.051f) + vec3(13.8f));
    let _e87 = n;
    let _e88 = p_18;
    let _e89 = rnd3_(_e88);
    n = (_e87 + (_e89 * 0.327f));
    let _e93 = p_18;
    p_18 = (((twist * _e93) * 2.016f) + vec3(37.8f));
    let _e100 = n;
    let _e101 = p_18;
    let _e102 = rnd3_(_e101);
    n = (_e100 + (_e102 * 0.189f));
    let _e106 = p_18;
    p_18 = (((twist * _e106) * 2.039f) + vec3(8.23f));
    let _e113 = n;
    let _e114 = p_18;
    let _e115 = rnd3_(_e114);
    n = (_e113 + (_e115 * 0.109f));
    let _e119 = n;
    return (_e119 * 0.45662f);
}

fn sq(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e64 = x_1;
    let _e65 = x_1;
    return (_e64 * _e65);
}

fn hotStar(ray_2: vec3<f32>, pt: vec3<f32>, size: f32, tint_1: vec3<f32>) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var pt_1: vec3<f32>;
    var size_1: f32;
    var tint_2: vec3<f32>;
    var d_4: vec3<f32>;
    var r_1: f32;
    var p_19: vec2<f32>;
    var m_1: f32;
    var beam: f32;

    ray_3 = ray_2;
    pt_1 = pt;
    size_1 = size;
    tint_2 = tint_1;
    let _e70 = pt_1;
    let _e71 = viewer;
    d_4 = (_e70 - _e71);
    let _e74 = d_4;
    r_1 = length(_e74);
    let _e77 = d_4;
    let _e79 = r_1;
    d_4 = (_e77 / vec3(max(0.001f, _e79)));
    let _e83 = ray_3;
    let _e84 = d_4;
    let _e88 = lensFrame[0];
    let _e90 = ray_3;
    let _e91 = d_4;
    let _e95 = lensFrame[1];
    let _e98 = size_1;
    p_19 = (vec2<f32>(dot((_e83 - _e84), _e88), dot((_e90 - _e91), _e95)) / vec2(_e98));
    let _e102 = p_19;
    m_1 = length(_e102);
    let _e105 = m_1;
    let _e111 = m_1;
    let _e119 = m_1;
    beam = ((exp((-(_e105) * 15f)) + (3f * exp((-(_e111) * 128f)))) + (8f * exp((-(_e119) * 345f))));
    let _e127 = beam;
    let _e129 = p_19;
    let _e135 = p_19;
    let _e144 = p_19;
    let _e150 = p_19;
    beam = (_e127 + ((0.31f * exp(((-(abs(_e129.x)) * 4f) - (abs(_e135.y) * 881f)))) + (0.35f * exp(((-(abs(_e144.y)) * 4f) - (abs(_e150.x) * 856f))))));
    let _e160 = tint_2;
    let _e161 = beam;
    let _e165 = r_1;
    let _e167 = r_1;
    let _e174 = ray_3;
    let _e175 = d_4;
    return (((_e160 * _e161) / vec3((0.38f + ((0.21f * _e165) * _e167)))) * smoothstep(0.76f, 1f, dot(_e174, _e175)));
}

fn finger(p_20: vec3<f32>, offset: vec2<f32>, height: f32, width: f32, lean: f32) -> f32 {
    var p_21: vec3<f32>;
    var offset_1: vec2<f32>;
    var height_1: f32;
    var width_1: f32;
    var lean_1: f32;
    var d_5: vec3<f32>;
    var w: f32;

    p_21 = p_20;
    offset_1 = offset;
    height_1 = height;
    width_1 = width;
    lean_1 = lean;
    let _e72 = p_21;
    d_5 = _e72;
    let _e74 = d_5;
    let _e76 = d_5;
    let _e78 = offset_1;
    let _e79 = (_e76.xz - _e78);
    d_5.x = _e79.x;
    d_5.z = _e79.y;
    let _e85 = d_5;
    let _e87 = height_1;
    d_5.y = (_e85.y - _e87);
    let _e90 = d_5;
    let _e92 = d_5;
    let _e94 = lean_1;
    d_5.x = (_e90.x + (_e92.y * _e94));
    let _e98 = d_5;
    let _e100 = d_5;
    d_5.z = (_e98.z - (_e100.y * 0.07f));
    let _e105 = width_1;
    let _e112 = d_5;
    let _e120 = d_5;
    w = (_e105 * ((0.72f + (0.29f * smoothstep(-0.36f, -0.023f, _e112.y))) + (0.65f * smoothstep(0.84f, 1.55f, -(_e120.y)))));
    let _e128 = d_5;
    let _e130 = d_5;
    let _e134 = d_5;
    let _e138 = w;
    return (length(vec3<f32>(_e128.x, max(_e130.y, 0f), _e134.z)) - _e138);
}

fn sampleMatter(p_22: vec3<f32>) -> vec4<f32> {
    var p_23: vec3<f32>;
    var low: vec4<f32>;
    var hi: vec4<f32>;
    var q_1: vec3<f32>;
    var a_6: f32;
    var b: f32;
    var c_2: f32;
    var inner: f32;
    var taper: f32;
    var core: f32;
    var noise: f32;
    var cloud: f32;
    var strand: f32;
    var shine: f32;
    var torch: f32;
    var mist: f32;
    var halo: f32;
    var teal: vec3<f32>;
    var orange: vec3<f32>;
    var amber: vec3<f32> = vec3<f32>(0.68f, 0.28f, 0.036f);
    var excited: vec3<f32> = vec3<f32>(0.99f, 0.78f, 0.28f);
    var plume: vec3<f32>;
    var emit: vec3<f32>;
    var absorb: f32;

    p_23 = p_22;
    let _e64 = p_23;
    let _e70 = billow(((_e64 * 2.63f) + vec3(28.6f)));
    low = _e70;
    let _e72 = p_23;
    let _e75 = low;
    let _e80 = billow(((_e72 * 12.01f) + (_e75.xyz * 2.43f)));
    hi = _e80;
    let _e82 = p_23;
    let _e83 = low;
    let _e91 = hi;
    q_1 = ((_e82 + ((_e83.xyz - vec3(0.5f)) * 0.354f)) + ((_e91.xyz - vec3(0.5f)) * 0.148f));
    let _e100 = q_1;
    let _e109 = finger(_e100, vec2<f32>(-0.52f, -0.13f), 0.71f, 0.221f, 0.28f);
    a_6 = _e109;
    let _e111 = q_1;
    let _e118 = finger(_e111, vec2<f32>(0.052f, 0.15f), 0.19f, 0.168f, 0.294f);
    b = _e118;
    let _e120 = q_1;
    let _e129 = finger(_e120, vec2<f32>(0.51f, -0.14f), -0.13f, 0.136f, 0.224f);
    c_2 = _e129;
    let _e131 = a_6;
    let _e132 = b;
    let _e133 = c_2;
    inner = min(_e131, min(_e132, _e133));
    let _e137 = inner;
    let _e138 = q_1;
    let _e147 = finger(_e138, vec2<f32>(-0.545f, -0.12f), 0.916f, 0.049f, 0.46f);
    inner = min(_e137, _e147);
    let _e149 = inner;
    let _e150 = q_1;
    let _e159 = finger(_e150, vec2<f32>(-0.735f, -0.069f), 0.803f, 0.054f, 0.31f);
    inner = min(_e149, _e159);
    let _e161 = inner;
    let _e162 = q_1;
    let _e170 = finger(_e162, vec2<f32>(-0.051f, 0.109f), 0.38f, 0.042f, 0.38f);
    inner = min(_e161, _e170);
    let _e172 = inner;
    let _e173 = q_1;
    let _e182 = finger(_e173, vec2<f32>(0.457f, -0.19f), -0.024f, 0.053f, 0.26f);
    inner = min(_e172, _e182);
    let _e184 = inner;
    let _e186 = q_1;
    let _e190 = q_1;
    let _e195 = hi;
    inner = min(_e184, (((0.95f + _e186.y) + (0.22f * _e190.x)) + (0.15f * (_e195.x - 0.5f))));
    let _e205 = p_23;
    taper = (1f - smoothstep(1.13f, 1.49f, length(_e205)));
    let _e214 = inner;
    core = (1f - smoothstep(-0.035f, 0.037f, _e214));
    let _e219 = low;
    let _e223 = hi;
    noise = ((0.44f * _e219.w) + (0.56f * _e223.w));
    let _e230 = noise;
    cloud = smoothstep(0.27f, 0.79f, _e230);
    let _e235 = inner;
    strand = exp((-44f * abs((_e235 - 0.019f))));
    let _e244 = low;
    let _e247 = hi;
    let _e252 = q_1;
    shine = smoothstep(0.25f, 0.68f, ((_e244.x + (0.29f * _e247.y)) - (0.089f * _e252.y)));
    let _e260 = q_1;
    torch = exp((-3.3f * length((_e260 - vec3<f32>(-0.77f, 0.84f, 0.42f)))));
    let _e273 = cloud;
    mist = (0.37f + (0.68f * _e273));
    let _e280 = inner;
    let _e286 = cloud;
    halo = (exp((-6.3f * max(0f, _e280))) * (0.31f + (1.46f * _e286)));
    let _e299 = cloud;
    teal = mix(vec3<f32>(0.061f, 0.32f, 0.54f), vec3<f32>(0.36f, 1.13f, 1.12f), vec3(_e299));
    let _e311 = shine;
    orange = mix(vec3<f32>(0.6f, 0.103f, 0.015f), vec3<f32>(2.17f, 1.09f, 0.24f), vec3(_e311));
    let _e327 = noise;
    let _e330 = teal;
    let _e334 = mist;
    let _e343 = p_23;
    plume = ((((0.23f + (0.72f * _e327)) * _e330) * (0.26f + (0.56f * _e334))) * (0.43f + (0.61f * smoothstep(-0.47f, 0.13f, -(_e343.z)))));
    let _e351 = plume;
    let _e352 = amber;
    let _e353 = excited;
    let _e354 = shine;
    let _e358 = halo;
    let _e361 = strand;
    let _e367 = shine;
    let _e371 = torch;
    plume = (_e351 + ((mix(_e352, _e353, vec3(_e354)) * ((0.68f * _e358) + (7.86f * _e361))) * ((0.28f + (0.95f * _e367)) + (0.62f * _e371))));
    let _e376 = plume;
    let _e377 = orange;
    let _e380 = cloud;
    let _e384 = strand;
    let _e388 = core;
    emit = mix(_e376, (_e377 * ((0.28f + (1.2f * _e380)) + (0.13f * _e384))), vec3(_e388));
    let _e392 = emit;
    let _e397 = torch;
    emit = (_e392 + ((vec3<f32>(1.32f, 1.44f, 0.87f) * _e397) * 0.41f));
    let _e403 = mist;
    let _e407 = core;
    let _e410 = cloud;
    absorb = ((0.39f + (_e403 * 0.28f)) + (_e407 * (13f + (19f * _e410))));
    let _e416 = emit;
    let _e417 = taper;
    let _e418 = (_e416 * _e417);
    let _e419 = absorb;
    let _e420 = taper;
    return vec4<f32>(_e418.x, _e418.y, _e418.z, (_e419 * _e420));
}

fn journey(uv_4: vec2<f32>) -> vec3<f32> {
    var uv_5: vec2<f32>;
    var ray_4: vec3<f32>;
    var sky_1: vec3<f32>;
    var light: vec3<f32> = vec3(0f);
    var range: f32;
    var b_1: f32;
    var det: f32;
    var transmission: f32 = 1f;
    var spark: f32 = 1f;
    var lit: vec3<f32> = vec3(0f);
    var edge: f32;
    var nearT: f32;
    var farT: f32;
    var local_1: i32;
    var count: i32;
    var stepT: f32;
    var depth: f32;
    var i_1: i32 = 0i;
    var loc: vec3<f32>;
    var gas: vec4<f32>;
    var ext: f32;
    var color_2: vec3<f32>;

    uv_5 = uv_4;
    let _e64 = uv_5;
    let _e65 = cameraRay(_e64);
    ray_4 = _e65;
    let _e67 = ray_4;
    let _e68 = skyLight(_e67);
    sky_1 = _e68;
    let _e74 = light;
    let _e75 = ray_4;
    let _e86 = hotStar(_e75, vec3<f32>(-0.873f, 0.928f, 0.46f), 1.01f, vec3<f32>(0.78f, 1.09f, 1.23f));
    light = (_e74 + _e86);
    let _e88 = light;
    let _e89 = ray_4;
    let _e99 = hotStar(_e89, vec3<f32>(0.218f, 0.59f, 0.22f), 0.71f, vec3<f32>(1.16f, 0.94f, 0.653f));
    light = (_e88 + _e99);
    let _e101 = light;
    let _e102 = ray_4;
    let _e112 = hotStar(_e102, vec3<f32>(0.398f, 0.27f, 0.12f), 0.58f, vec3<f32>(0.81f, 1f, 1.32f));
    light = (_e101 + _e112);
    let _e114 = viewer;
    range = length((_e114 - vec3<f32>(-0.3f, 0.51f, 0.36f)));
    let _e122 = viewer;
    let _e123 = ray_4;
    b_1 = dot(_e122, _e123);
    let _e126 = b_1;
    let _e127 = b_1;
    let _e131 = viewer;
    let _e132 = viewer;
    det = (((_e126 * _e127) + 2.25f) - dot(_e131, _e132));
    let _e143 = det;
    if (_e143 > 0f) {
        {
            let _e146 = det;
            edge = sqrt(_e146);
            let _e150 = b_1;
            let _e152 = edge;
            nearT = max(0f, (-(_e150) - _e152));
            let _e156 = b_1;
            let _e158 = edge;
            farT = (-(_e156) + _e158);
            let _e161 = farT;
            let _e162 = nearT;
            if (_e161 > _e162) {
                {
                    let _e164 = quality;
                    if (_e164 > 0.5f) {
                        local_1 = 56i;
                    } else {
                        local_1 = 36i;
                    }
                    let _e170 = local_1;
                    count = _e170;
                    let _e172 = farT;
                    let _e173 = nearT;
                    let _e175 = count;
                    stepT = ((_e172 - _e173) / f32(_e175));
                    let _e179 = nearT;
                    let _e182 = pv_fragCoord;
                    let _e184 = rng(_e182.xy);
                    let _e188 = stepT;
                    depth = (_e179 + ((0.424f + (0.152f * _e184.z)) * _e188));
                    loop {
                        let _e194 = i_1;
                        if !((_e194 < 56i)) {
                            break;
                        }
                        {
                            let _e201 = i_1;
                            let _e202 = count;
                            let _e204 = transmission;
                            if ((_e201 >= _e202) || (_e204 < 0.014f)) {
                                break;
                            }
                            let _e208 = viewer;
                            let _e209 = depth;
                            let _e210 = ray_4;
                            loc = (_e208 + (_e209 * _e210));
                            let _e214 = loc;
                            let _e215 = sampleMatter(_e214);
                            gas = _e215;
                            let _e217 = gas;
                            let _e220 = stepT;
                            ext = exp((-(_e217.w) * _e220));
                            let _e224 = lit;
                            let _e225 = transmission;
                            let _e226 = gas;
                            let _e229 = stepT;
                            let _e231 = ext;
                            lit = (_e224 + (((_e225 * _e226.xyz) * _e229) * sqrt(_e231)));
                            let _e235 = transmission;
                            let _e236 = ext;
                            transmission = (_e235 * _e236);
                            let _e238 = depth;
                            let _e239 = range;
                            if (_e238 < _e239) {
                                let _e241 = transmission;
                                spark = _e241;
                            }
                            let _e242 = depth;
                            let _e243 = stepT;
                            depth = (_e242 + _e243);
                        }
                        continuing {
                            let _e198 = i_1;
                            i_1 = (_e198 + 1i);
                        }
                    }
                }
            }
        }
    }
    let _e245 = lit;
    let _e246 = transmission;
    let _e247 = sky_1;
    let _e250 = light;
    let _e251 = spark;
    color_2 = ((_e245 + (_e246 * _e247)) + (_e250 * _e251));
    let _e256 = color_2;
    return (vec3(1f) - exp((-(_e256) * 1.36f)));
}

fn pv_main() {
    var uv_6: vec2<f32>;
    var p_24: vec2<f32>;
    var c_3: vec3<f32>;
    var d_6: f32;

    let _e62 = uvScreen_1;
    let _e63 = aspect;
    uv_6 = (_e62 * vec2<f32>(_e63, 1f));
    let _e68 = uv_6;
    let _e70 = scale_2;
    p_24 = (_e68 / vec2(max(0.15f, _e70)));
    let _e75 = uv_6;
    let _e76 = stars(_e75);
    c_3 = _e76;
    let _e78 = beacon;
    if (_e78.w > 0.0001f) {
        {
            let _e82 = uv_6;
            let _e83 = beacon;
            d_6 = length((_e82 - _e83.xy));
            let _e88 = c_3;
            let _e89 = uv_6;
            let _e90 = beacon;
            let _e93 = beacon;
            let _e99 = glare((_e89 - _e90.xy), _e93.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_3 = (_e88 + _e99);
            let _e101 = c_3;
            let _e109 = d_6;
            let _e111 = beacon;
            let _e118 = beacon;
            c_3 = (_e101 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e109 / max(0.0001f, _e111.z))))) * _e118.w));
        }
    }
    let _e122 = uv_6;
    let _e123 = journey(_e122);
    c_3 = _e123;
    let _e124 = c_3;
    let _e125 = pv_fragCoord;
    let _e127 = rng(_e125.xy);
    c_3 = (_e124 + vec3(((_e127.w - 0.5f) / 295f)));
    let _e135 = c_3;
    let _e138 = max(_e135, vec3(0f));
    pv_fragColor = vec4<f32>(_e138.x, _e138.y, _e138.z, 1f);
    return;
}

fn main_1() {
    let _e62 = pv_uniforms;
    aspect = _e62.pv_aspect;
    let _e64 = pv_uniforms;
    scale_2 = _e64.pv_scale;
    let _e66 = pv_uniforms;
    t = _e66.pv_t;
    let _e68 = pv_uniforms;
    phase = _e68.pv_phase;
    let _e70 = pv_uniforms;
    quality = _e70.pv_quality;
    let _e72 = pv_uniforms;
    other = _e72.pv_other;
    let _e74 = pv_uniforms;
    quiet = _e74.pv_quiet;
    let _e76 = pv_uniforms;
    orbit = _e76.pv_orbit;
    let _e78 = pv_uniforms;
    beacon = _e78.pv_beacon;
    let _e80 = pv_uniforms;
    solActivity = _e80.pv_solActivity;
    let _e82 = pv_uniforms;
    solPhase = _e82.pv_solPhase;
    let _e84 = pv_uniforms;
    toICRF = _e84.pv_toICRF;
    let _e86 = pv_uniforms;
    lensFrame = _e86.pv_lensFrame;
    let _e88 = pv_uniforms;
    viewer = _e88.pv_viewer;
    let _e90 = pv_uniforms;
    angleScale = _e90.pv_angleScale;
    let _e92 = pv_uniforms;
    viewShift = _e92.pv_viewShift;
    let _e94 = pv_uniforms;
    gpuViewportSize = _e94.pv_gpuViewportSize;
    let _e97 = gl_FragCoord_1;
    let _e99 = gpuViewportSize;
    let _e101 = gl_FragCoord_1;
    let _e104 = gl_FragCoord_1;
    let _e105 = _e104.zw;
    pv_fragCoord = vec4<f32>(_e97.x, (_e99.y - _e101.y), _e105.x, _e105.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uvScreen_1 = uvScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e94 = pv_fragColor;
    return FragmentOutput(_e94);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`aspect`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`t`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`quality`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`other`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`orbit`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`beacon`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`toICRF`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`lensFrame`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`viewer`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`angleScale`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`viewShift`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:200,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:208,textures:[{name:`solNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`milkyway`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`vapor`,type:`sampler3D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};