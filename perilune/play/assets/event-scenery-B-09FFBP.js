var e={label:`event-scenery`,vertex:`struct PeriluneUniforms {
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
var<private> uvScreen_1: vec2<f32>;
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
    let _e61 = v_1;
    return clamp(_e61, 0f, 1f);
}

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e61 = a_1;
    c = cos(_e61);
    let _e64 = a_1;
    s = sin(_e64);
    let _e67 = c;
    let _e68 = s;
    let _e69 = s;
    let _e71 = c;
    return mat2x2<f32>(vec2<f32>(_e67, _e68), vec2<f32>(-(_e69), _e71));
}

fn rng(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e61 = p_1;
    let _e70 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, ((floor(_e61) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e70;
}

fn grain(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a_2: vec2<f32>;
    var f: vec2<f32>;

    p_3 = p_2;
    let _e61 = p_3;
    a_2 = floor(_e61);
    let _e64 = p_3;
    f = fract(_e64);
    let _e67 = a_2;
    let _e68 = f;
    let _e69 = f;
    let _e73 = f;
    let _e86 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (((_e67 + ((_e68 * _e69) * (vec2(3f) - (2f * _e73)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e86.y;
}

fn field(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var q: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.26f), vec2<f32>(-1.26f, 1.59f));
    var a_3: f32;

    p_5 = p_4;
    let _e70 = p_5;
    let _e71 = grain(_e70);
    a_3 = _e71;
    let _e73 = q;
    let _e74 = p_5;
    p_5 = ((_e73 * _e74) + vec2(14.3f));
    let _e79 = a_3;
    let _e81 = p_5;
    let _e82 = grain(_e81);
    a_3 = (_e79 + (0.51f * _e82));
    let _e85 = q;
    let _e86 = p_5;
    p_5 = ((_e85 * _e86) + vec2(61.3f));
    let _e91 = a_3;
    let _e93 = p_5;
    let _e94 = grain(_e93);
    a_3 = (_e91 + (0.26f * _e94));
    let _e97 = q;
    let _e98 = p_5;
    p_5 = ((_e97 * _e98) + vec2(37.8f));
    let _e103 = a_3;
    let _e105 = p_5;
    let _e106 = grain(_e105);
    a_3 = (_e103 + (0.13f * _e106));
    let _e109 = a_3;
    let _e111 = q;
    let _e112 = p_5;
    let _e117 = grain(((_e111 * _e112) + vec2(4.7f)));
    return ((_e109 + (0.07f * _e117)) * 0.507f);
}

fn value3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var a_4: vec3<f32>;
    var f_1: vec3<f32>;
    var uv: vec2<f32>;

    p_7 = p_6;
    let _e61 = p_7;
    a_4 = floor(_e61);
    let _e64 = p_7;
    f_1 = fract(_e64);
    let _e67 = f_1;
    let _e68 = f_1;
    let _e72 = f_1;
    f_1 = ((_e67 * _e68) * (vec3(3f) - (2f * _e72)));
    let _e77 = a_4;
    let _e79 = a_4;
    let _e86 = f_1;
    uv = ((((_e77.xy + (_e79.z * vec2<f32>(37f, 17f))) + _e86.xy) + vec2(0.5f)) / vec2(256f));
    let _e96 = uv;
    let _e98 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e96, 0f);
    let _e100 = uv;
    let _e113 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e100 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e115 = f_1;
    return mix(_e98.z, _e113.z, _e115.z);
}

fn fog(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var m: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
    var a_5: f32;

    p_9 = p_8;
    let _e79 = p_9;
    let _e80 = value3_(_e79);
    a_5 = _e80;
    let _e82 = m;
    let _e83 = p_9;
    p_9 = (((_e82 * _e83) * 2.013f) + vec3(27.1f));
    let _e90 = a_5;
    let _e92 = p_9;
    let _e93 = value3_(_e92);
    a_5 = (_e90 + (0.51f * _e93));
    let _e96 = m;
    let _e97 = p_9;
    p_9 = (((_e96 * _e97) * 2.018f) + vec3(43.1f));
    let _e104 = a_5;
    let _e106 = p_9;
    let _e107 = value3_(_e106);
    a_5 = (_e104 + (0.26f * _e107));
    let _e110 = m;
    let _e111 = p_9;
    p_9 = (((_e110 * _e111) * 2.023f) + vec3(38.5f));
    let _e118 = a_5;
    let _e120 = p_9;
    let _e121 = value3_(_e120);
    return ((_e118 + (0.13f * _e121)) * 0.527f);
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
    let _e65 = p_11;
    let _e66 = rng(_e65);
    k = _e66;
    let _e68 = cut_1;
    let _e70 = k;
    hit = smoothstep(_e68, 1f, _e70.x);
    let _e74 = p_11;
    let _e79 = k;
    let _e84 = scale_1;
    o = (((fract(_e74) - vec2(0.14f)) - (_e79.yz * 0.72f)) * _e84);
    let _e87 = o;
    let _e88 = o;
    d = dot(_e87, _e88);
    let _e91 = d;
    let _e97 = d;
    bloom = (exp((-(_e91) * 177f)) + (0.08f * exp((-(_e97) * 25f))));
    let _e113 = k;
    tint = mix(vec3<f32>(0.48f, 0.66f, 1f), vec3<f32>(1f, 0.74f, 0.47f), vec3(_e113.w));
    let _e118 = tint;
    let _e119 = bloom;
    let _e121 = hit;
    return ((_e118 * _e119) * _e121);
}

fn stars(p_12: vec2<f32>) -> vec3<f32> {
    var p_13: vec2<f32>;
    var col: vec3<f32> = vec3<f32>(0.004f, 0.009f, 0.023f);
    var sk: vec2<f32>;
    var dust: f32;
    var arm: f32;

    p_13 = p_12;
    let _e61 = p_13;
    let _e62 = orbit;
    p_13 = (_e61 + (_e62 * 0.075f));
    let _e72 = turn(0.39f);
    let _e73 = p_13;
    sk = (_e72 * _e73);
    let _e76 = sk;
    let _e84 = field(((_e76 * vec2<f32>(2.4f, 6.1f)) + vec2(12f)));
    dust = _e84;
    let _e86 = sk;
    let _e91 = dust;
    arm = exp((-(abs(((_e86.y + 0.3f) + (0.38f * (_e91 - 0.5f))))) * 3f));
    let _e102 = col;
    let _e103 = arm;
    let _e104 = dust;
    col = (_e102 + ((_e103 * pow(_e104, 3f)) * vec3<f32>(0.118f, 0.17f, 0.285f)));
    let _e114 = col;
    let _e115 = p_13;
    let _e123 = sparkle(((_e115 * 61f) + vec2(16.3f)), 0.73f, 0.92f);
    col = (_e114 + (_e123 * 0.55f));
    let _e127 = col;
    let _e128 = p_13;
    let _e136 = sparkle(((_e128 * 31.4f) + vec2(84.7f)), 0.89f, 1.22f);
    col = (_e127 + (_e136 * 1.22f));
    let _e140 = col;
    let _e141 = p_13;
    let _e149 = sparkle(((_e141 * 9.8f) + vec2(3f)), 0.94f, 1.82f);
    col = (_e140 + (_e149 * 1.73f));
    let _e153 = col;
    return _e153;
}

fn glare(d_1: vec2<f32>, power: f32, color: vec3<f32>) -> vec3<f32> {
    var d_2: vec2<f32>;
    var power_1: f32;
    var color_1: vec3<f32>;
    var r: f32;

    d_2 = d_1;
    power_1 = power;
    color_1 = color;
    let _e65 = d_2;
    r = length(_e65);
    let _e68 = color_1;
    let _e69 = power_1;
    let _e72 = r;
    let _e79 = r;
    let _e87 = r;
    let _e95 = d_2;
    let _e101 = d_2;
    let _e111 = r;
    let _e115 = d_2;
    let _e118 = d_2;
    return ((_e68 * _e69) * (((((0.4f * exp((-(_e72) * 6.4f))) + (0.59f * exp((-(_e79) * 31f)))) + (1.6f * exp((-(_e87) * 83f)))) + (0.152f * exp(((-(abs(_e95.x)) * 2.8f) - (abs(_e101.y) * 266f))))) + (0.12f * exp(((-(_e111) * 9f) - (min(abs(_e115.x), abs(_e118.y)) * 76f))))));
}

fn cameraRay(uv_1: vec2<f32>) -> vec3<f32> {
    var uv_2: vec2<f32>;

    uv_2 = uv_1;
    let _e61 = lensFrame;
    let _e62 = uv_2;
    let _e63 = viewShift;
    let _e65 = angleScale;
    let _e66 = ((_e62 + _e63) * _e65);
    return normalize((_e61 * vec3<f32>(_e66.x, _e66.y, -1f)));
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
    let _e61 = toICRF;
    let _e62 = ray_1;
    rd = (_e61 * _e62);
    let _e65 = rd;
    let _e67 = rd;
    let _e70 = rd;
    d_3 = vec3<f32>(_e65.x, -(_e67.z), _e70.y);
    let _e74 = d_3;
    let _e83 = d_3;
    let _e90 = d_3;
    gal = vec3<f32>(dot(_e74, vec3<f32>(-0.05487556f, -0.8734371f, -0.483835f)), dot(_e83, vec3<f32>(0.49410942f, -0.44482964f, 0.7469822f)), dot(_e90, vec3<f32>(-0.8676661f, -0.19807637f, 0.4559838f)));
    let _e101 = gal;
    let _e103 = gal;
    let _e110 = gal;
    uv_3 = vec2<f32>((0.5f - (atan2(_e101.y, _e103.x) * 0.15915494f)), (0.5f + (asin(clamp(_e110.z, -1f, 1f)) * 0.31830987f)));
    let _e122 = uv_3;
    let _e123 = dpdx(_e122);
    du = _e123;
    let _e125 = uv_3;
    let _e126 = pv_dFdy_1(_e125);
    dv = _e126;
    let _e129 = du;
    let _e131 = du;
    du.x = (_e129.x - round(_e131.x));
    let _e136 = dv;
    let _e138 = dv;
    dv.x = (_e136.x - round(_e138.x));
    let _e142 = uv_3;
    let _e143 = du;
    let _e144 = dv;
    let _e145 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e142, _e143, _e144);
    sky = _e145.xyz;
    let _e154 = sky;
    c_1 = (vec3<f32>(0.003f, 0.007f, 0.02f) + (max(vec3(0f), (_e154 - vec3(0.033f))) * vec3<f32>(0.37f, 0.45f, 0.57f)));
    loop {
        let _e168 = i;
        if !((_e168 < 2i)) {
            break;
        }
        {
            let _e175 = gal;
            let _e177 = i;
            if (_e177 == 0i) {
                local = 1f;
            } else {
                local = -1f;
            }
            let _e184 = local;
            lat = (_e175.z * _e184);
            let _e187 = gal;
            let _e191 = lat;
            let _e196 = i;
            p_14 = ((_e187.xy / vec2(max(0.43f, (1f + _e191)))) + vec2((f32(_e196) * 12.341f)));
            let _e206 = lat;
            blend = smoothstep(-0.44f, 0.44f, _e206);
            let _e209 = p_14;
            let _e217 = sparkle(((_e209 * 118f) + vec2(14.38f)), 0.65f, 0.82f);
            s_1 = (_e217 * 0.84f);
            let _e221 = s_1;
            let _e222 = p_14;
            let _e230 = sparkle(((_e222 * 52.7f) + vec2(45.29f)), 0.83f, 1.31f);
            s_1 = (_e221 + (_e230 * 1.47f));
            let _e234 = s_1;
            let _e235 = p_14;
            let _e243 = sparkle(((_e235 * 17.16f) + vec2(1.93f)), 0.89f, 2f);
            s_1 = (_e234 + (_e243 * 2.7f));
            let _e247 = c_1;
            let _e248 = s_1;
            let _e249 = blend;
            c_1 = (_e247 + (_e248 * _e249));
        }
        continuing {
            let _e172 = i;
            i = (_e172 + 1i);
        }
    }
    let _e252 = c_1;
    return _e252;
}

fn pv_main() {
    var uv_4: vec2<f32>;
    var p_15: vec2<f32>;
    var c_2: vec3<f32>;
    var d_4: f32;

    let _e59 = uvScreen_1;
    let _e60 = aspect;
    uv_4 = (_e59 * vec2<f32>(_e60, 1f));
    let _e65 = uv_4;
    let _e67 = scale_2;
    p_15 = (_e65 / vec2(max(0.15f, _e67)));
    let _e72 = uv_4;
    let _e73 = cameraRay(_e72);
    let _e74 = skyLight(_e73);
    c_2 = _e74;
    let _e76 = beacon;
    if (_e76.w > 0.0001f) {
        {
            let _e80 = uv_4;
            let _e81 = beacon;
            d_4 = length((_e80 - _e81.xy));
            let _e86 = c_2;
            let _e87 = uv_4;
            let _e88 = beacon;
            let _e91 = beacon;
            let _e97 = glare((_e87 - _e88.xy), _e91.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_2 = (_e86 + _e97);
            let _e99 = c_2;
            let _e107 = d_4;
            let _e109 = beacon;
            let _e116 = beacon;
            c_2 = (_e99 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e107 / max(0.0001f, _e109.z))))) * _e116.w));
        }
    }
    let _e120 = c_2;
    let _e121 = pv_fragCoord;
    let _e123 = rng(_e121.xy);
    c_2 = (_e120 + vec3(((_e123.w - 0.5f) / 295f)));
    let _e131 = c_2;
    let _e134 = max(_e131, vec3(0f));
    pv_fragColor = vec4<f32>(_e134.x, _e134.y, _e134.z, 1f);
    return;
}

fn main_1() {
    let _e59 = pv_uniforms;
    aspect = _e59.pv_aspect;
    let _e61 = pv_uniforms;
    scale_2 = _e61.pv_scale;
    let _e63 = pv_uniforms;
    t = _e63.pv_t;
    let _e65 = pv_uniforms;
    phase = _e65.pv_phase;
    let _e67 = pv_uniforms;
    quality = _e67.pv_quality;
    let _e69 = pv_uniforms;
    other = _e69.pv_other;
    let _e71 = pv_uniforms;
    quiet = _e71.pv_quiet;
    let _e73 = pv_uniforms;
    orbit = _e73.pv_orbit;
    let _e75 = pv_uniforms;
    beacon = _e75.pv_beacon;
    let _e77 = pv_uniforms;
    solActivity = _e77.pv_solActivity;
    let _e79 = pv_uniforms;
    solPhase = _e79.pv_solPhase;
    let _e81 = pv_uniforms;
    toICRF = _e81.pv_toICRF;
    let _e83 = pv_uniforms;
    lensFrame = _e83.pv_lensFrame;
    let _e85 = pv_uniforms;
    viewer = _e85.pv_viewer;
    let _e87 = pv_uniforms;
    angleScale = _e87.pv_angleScale;
    let _e89 = pv_uniforms;
    viewShift = _e89.pv_viewShift;
    let _e91 = pv_uniforms;
    gpuViewportSize = _e91.pv_gpuViewportSize;
    let _e94 = gl_FragCoord_1;
    let _e96 = gpuViewportSize;
    let _e98 = gl_FragCoord_1;
    let _e101 = gl_FragCoord_1;
    let _e102 = _e101.zw;
    pv_fragCoord = vec4<f32>(_e94.x, (_e96.y - _e98.y), _e102.x, _e102.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uvScreen_1 = uvScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e88 = pv_fragColor;
    return FragmentOutput(_e88);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`aspect`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`t`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`quality`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`other`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`orbit`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`beacon`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`toICRF`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`lensFrame`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`viewer`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`angleScale`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`viewShift`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:200,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:208,textures:[{name:`solNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`milkyway`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};