var e={label:`event-collision`,vertex:`struct PeriluneUniforms {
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
    let _e27 = position_1;
    uvScreen = _e27.xy;
    let _e30 = position_1;
    let _e31 = _e30.xy;
    gl_Position = vec4<f32>(_e31.x, _e31.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e29 = gl_Position;
    let _e31 = gl_Position;
    gl_Position.z = ((_e29.z + _e31.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e32 = uvScreen;
    let _e34 = gl_Position;
    return VertexOutput(_e32, _e34);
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
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_solNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_solNoise_sampler: sampler;
var<private> uvScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e44 = v_1;
    return clamp(_e44, 0f, 1f);
}

fn turn(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e44 = a_1;
    c = cos(_e44);
    let _e47 = a_1;
    s = sin(_e47);
    let _e50 = c;
    let _e51 = s;
    let _e52 = s;
    let _e54 = c;
    return mat2x2<f32>(vec2<f32>(_e50, _e51), vec2<f32>(-(_e52), _e54));
}

fn rng(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e44 = p_1;
    let _e53 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, ((floor(_e44) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e53;
}

fn grain(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a_2: vec2<f32>;
    var f: vec2<f32>;

    p_3 = p_2;
    let _e44 = p_3;
    a_2 = floor(_e44);
    let _e47 = p_3;
    f = fract(_e47);
    let _e50 = a_2;
    let _e51 = f;
    let _e52 = f;
    let _e56 = f;
    let _e69 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (((_e50 + ((_e51 * _e52) * (vec2(3f) - (2f * _e56)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e69.y;
}

fn field(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var q: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.26f), vec2<f32>(-1.26f, 1.59f));
    var a_3: f32;

    p_5 = p_4;
    let _e53 = p_5;
    let _e54 = grain(_e53);
    a_3 = _e54;
    let _e56 = q;
    let _e57 = p_5;
    p_5 = ((_e56 * _e57) + vec2(14.3f));
    let _e62 = a_3;
    let _e64 = p_5;
    let _e65 = grain(_e64);
    a_3 = (_e62 + (0.51f * _e65));
    let _e68 = q;
    let _e69 = p_5;
    p_5 = ((_e68 * _e69) + vec2(61.3f));
    let _e74 = a_3;
    let _e76 = p_5;
    let _e77 = grain(_e76);
    a_3 = (_e74 + (0.26f * _e77));
    let _e80 = q;
    let _e81 = p_5;
    p_5 = ((_e80 * _e81) + vec2(37.8f));
    let _e86 = a_3;
    let _e88 = p_5;
    let _e89 = grain(_e88);
    a_3 = (_e86 + (0.13f * _e89));
    let _e92 = a_3;
    let _e94 = q;
    let _e95 = p_5;
    let _e100 = grain(((_e94 * _e95) + vec2(4.7f)));
    return ((_e92 + (0.07f * _e100)) * 0.507f);
}

fn value3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var a_4: vec3<f32>;
    var f_1: vec3<f32>;
    var uv: vec2<f32>;

    p_7 = p_6;
    let _e44 = p_7;
    a_4 = floor(_e44);
    let _e47 = p_7;
    f_1 = fract(_e47);
    let _e50 = f_1;
    let _e51 = f_1;
    let _e55 = f_1;
    f_1 = ((_e50 * _e51) * (vec3(3f) - (2f * _e55)));
    let _e60 = a_4;
    let _e62 = a_4;
    let _e69 = f_1;
    uv = ((((_e60.xy + (_e62.z * vec2<f32>(37f, 17f))) + _e69.xy) + vec2(0.5f)) / vec2(256f));
    let _e79 = uv;
    let _e81 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e79, 0f);
    let _e83 = uv;
    let _e96 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e83 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e98 = f_1;
    return mix(_e81.z, _e96.z, _e98.z);
}

fn fog(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var m: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
    var a_5: f32;

    p_9 = p_8;
    let _e62 = p_9;
    let _e63 = value3_(_e62);
    a_5 = _e63;
    let _e65 = m;
    let _e66 = p_9;
    p_9 = (((_e65 * _e66) * 2.013f) + vec3(27.1f));
    let _e73 = a_5;
    let _e75 = p_9;
    let _e76 = value3_(_e75);
    a_5 = (_e73 + (0.51f * _e76));
    let _e79 = m;
    let _e80 = p_9;
    p_9 = (((_e79 * _e80) * 2.018f) + vec3(43.1f));
    let _e87 = a_5;
    let _e89 = p_9;
    let _e90 = value3_(_e89);
    a_5 = (_e87 + (0.26f * _e90));
    let _e93 = m;
    let _e94 = p_9;
    p_9 = (((_e93 * _e94) * 2.023f) + vec3(38.5f));
    let _e101 = a_5;
    let _e103 = p_9;
    let _e104 = value3_(_e103);
    return ((_e101 + (0.13f * _e104)) * 0.527f);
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
    let _e48 = p_11;
    let _e49 = rng(_e48);
    k = _e49;
    let _e51 = cut_1;
    let _e53 = k;
    hit = smoothstep(_e51, 1f, _e53.x);
    let _e57 = p_11;
    let _e62 = k;
    let _e67 = scale_1;
    o = (((fract(_e57) - vec2(0.14f)) - (_e62.yz * 0.72f)) * _e67);
    let _e70 = o;
    let _e71 = o;
    d = dot(_e70, _e71);
    let _e74 = d;
    let _e80 = d;
    bloom = (exp((-(_e74) * 177f)) + (0.08f * exp((-(_e80) * 25f))));
    let _e96 = k;
    tint = mix(vec3<f32>(0.48f, 0.66f, 1f), vec3<f32>(1f, 0.74f, 0.47f), vec3(_e96.w));
    let _e101 = tint;
    let _e102 = bloom;
    let _e104 = hit;
    return ((_e101 * _e102) * _e104);
}

fn stars(p_12: vec2<f32>) -> vec3<f32> {
    var p_13: vec2<f32>;
    var col: vec3<f32> = vec3<f32>(0.004f, 0.009f, 0.023f);
    var sk: vec2<f32>;
    var dust: f32;
    var arm: f32;

    p_13 = p_12;
    let _e44 = p_13;
    let _e45 = orbit;
    p_13 = (_e44 + (_e45 * 0.075f));
    let _e55 = turn(0.39f);
    let _e56 = p_13;
    sk = (_e55 * _e56);
    let _e59 = sk;
    let _e67 = field(((_e59 * vec2<f32>(2.4f, 6.1f)) + vec2(12f)));
    dust = _e67;
    let _e69 = sk;
    let _e74 = dust;
    arm = exp((-(abs(((_e69.y + 0.3f) + (0.38f * (_e74 - 0.5f))))) * 3f));
    let _e85 = col;
    let _e86 = arm;
    let _e87 = dust;
    col = (_e85 + ((_e86 * pow(_e87, 3f)) * vec3<f32>(0.118f, 0.17f, 0.285f)));
    let _e97 = col;
    let _e98 = p_13;
    let _e106 = sparkle(((_e98 * 61f) + vec2(16.3f)), 0.73f, 0.92f);
    col = (_e97 + (_e106 * 0.55f));
    let _e110 = col;
    let _e111 = p_13;
    let _e119 = sparkle(((_e111 * 31.4f) + vec2(84.7f)), 0.89f, 1.22f);
    col = (_e110 + (_e119 * 1.22f));
    let _e123 = col;
    let _e124 = p_13;
    let _e132 = sparkle(((_e124 * 9.8f) + vec2(3f)), 0.94f, 1.82f);
    col = (_e123 + (_e132 * 1.73f));
    let _e136 = col;
    return _e136;
}

fn glare(d_1: vec2<f32>, power: f32, color: vec3<f32>) -> vec3<f32> {
    var d_2: vec2<f32>;
    var power_1: f32;
    var color_1: vec3<f32>;
    var r: f32;

    d_2 = d_1;
    power_1 = power;
    color_1 = color;
    let _e48 = d_2;
    r = length(_e48);
    let _e51 = color_1;
    let _e52 = power_1;
    let _e55 = r;
    let _e62 = r;
    let _e70 = r;
    let _e78 = d_2;
    let _e84 = d_2;
    let _e94 = r;
    let _e98 = d_2;
    let _e101 = d_2;
    return ((_e51 * _e52) * (((((0.4f * exp((-(_e55) * 6.4f))) + (0.59f * exp((-(_e62) * 31f)))) + (1.6f * exp((-(_e70) * 83f)))) + (0.152f * exp(((-(abs(_e78.x)) * 2.8f) - (abs(_e84.y) * 266f))))) + (0.12f * exp(((-(_e94) * 9f) - (min(abs(_e98.x), abs(_e101.y)) * 76f))))));
}

fn slag(n: vec3<f32>, hot: f32, age: f32) -> vec3<f32> {
    var n_1: vec3<f32>;
    var hot_1: f32;
    var age_1: f32;
    var q_1: vec3<f32>;
    var low: f32;
    var shear: vec3<f32>;
    var m_1: f32;
    var f_2: f32;
    var grains: f32;
    var seam: f32;
    var crust: f32;
    var vein: f32;
    var light: f32;
    var mineral: vec3<f32>;
    var lava: f32;
    var melt: vec3<f32>;
    var c_1: vec3<f32>;

    n_1 = n;
    hot_1 = hot;
    age_1 = age;
    let _e48 = n_1;
    q_1 = _e48;
    let _e50 = q_1;
    let _e53 = age_1;
    let _e55 = turn((0.39f * _e53));
    let _e56 = q_1;
    let _e58 = (_e55 * _e56.xz);
    q_1.x = _e58.x;
    q_1.z = _e58.y;
    let _e63 = q_1;
    let _e69 = fog(((_e63 * 4.2f) - vec3(15f)));
    low = _e69;
    let _e71 = low;
    let _e72 = q_1;
    let _e78 = fog(((_e72 * 4.2f) + vec3(0.67f)));
    let _e79 = q_1;
    let _e85 = fog(((_e79 * 3.1f) - vec3(5.67f)));
    shear = (vec3<f32>(_e71, _e78, _e85) - vec3(0.5f));
    let _e91 = q_1;
    let _e94 = shear;
    let _e99 = age_1;
    let _e103 = fog((((_e91 * 11.3f) + (_e94 * 2.7f)) + vec3((0.23f * _e99))));
    m_1 = _e103;
    let _e105 = q_1;
    let _e108 = m_1;
    let _e113 = fog(((_e105 * 38.1f) - vec3((_e108 * 3.23f))));
    f_2 = _e113;
    let _e115 = q_1;
    let _e118 = value3_((_e115 * 151f));
    grains = _e118;
    let _e120 = m_1;
    let _e123 = low;
    seam = abs(((_e120 - 0.45f) - ((_e123 - 0.5f) * 0.24f)));
    let _e133 = seam;
    crust = exp((-19f * _e133));
    let _e139 = f_2;
    let _e141 = m_1;
    vein = exp((-79f * abs(((_e139 + (0.22f * _e141)) - 0.581f))));
    let _e150 = n_1;
    light = dot(_e150, vec3<f32>(-0.19795188f, 0.7126268f, 0.6730364f));
    let _e171 = f_2;
    let _e174 = low;
    mineral = mix(vec3<f32>(0.21f, 0.132f, 0.102f), vec3<f32>(0.69f, 0.505f, 0.366f), vec3(((_e171 * 0.52f) + (_e174 * 0.38f))));
    let _e181 = mineral;
    let _e183 = grains;
    mineral = (_e181 * (0.86f + (_e183 * 0.26f)));
    let _e188 = mineral;
    let _e191 = light;
    mineral = (_e188 * (0.17f + (0.85f * pow(max(_e191, 0f), 0.85f))));
    let _e201 = hot_1;
    let _e204 = crust;
    let _e207 = f_2;
    let _e212 = hot_1;
    let _e213 = low;
    let _e218 = sat(((_e213 * 1.6f) - 0.13f));
    let _e222 = vein;
    let _e224 = hot_1;
    let _e227 = sat((((((0.36f + (1.12f * _e201)) * _e204) * (0.24f + (_e207 * 1.15f))) + (_e212 * _e218)) + ((0.18f * _e222) * _e224)));
    lava = _e227;
    let _e237 = lava;
    melt = mix(vec3<f32>(0.63f, 0.064f, 0.008f), vec3<f32>(1.43f, 0.57f, 0.119f), vec3(_e237));
    let _e241 = mineral;
    let _e242 = lava;
    let _e243 = melt;
    c_1 = (_e241 + (_e242 * _e243));
    let _e247 = c_1;
    let _e253 = lava;
    let _e255 = sat((0.12f + _e253));
    let _e261 = grains;
    c_1 = (_e247 + ((vec3<f32>(0.89f, 0.405f, 0.071f) * pow(_e255, 6f)) * (0.46f + (0.47f * _e261))));
    let _e266 = c_1;
    let _e272 = n_1;
    let _e275 = sat((1f - _e272.z));
    c_1 = (_e266 + (vec3<f32>(0.34f, 0.14f, 0.027f) * pow(_e275, 4f)));
    let _e280 = c_1;
    return _e280;
}

fn worldHit(p_14: vec2<f32>, bg: vec3<f32>) -> vec3<f32> {
    var p_15: vec2<f32>;
    var bg_1: vec3<f32>;
    var center: vec2<f32> = vec2<f32>(-0.37f, -0.103f);
    var R: f32 = 0.622f;
    var dt: f32;
    var approach: f32;
    var speed: f32;
    var after: f32;
    var dir: vec2<f32> = vec2<f32>(0.865f, 0.5018f);
    var site: vec2<f32>;
    var front: vec2<f32>;
    var body: f32;
    var p1_: vec2<f32>;
    var d_3: vec2<f32>;
    var r_1: f32;
    var a_6: f32;
    var age_2: f32;
    var flash: f32;
    var blast: f32;
    var z: f32;
    var c_2: vec3<f32>;
    var n_2: vec3<f32>;
    var impact: vec3<f32>;
    var distance_: f32;
    var q_2: f32;
    var frontRadius: f32;
    var shock: f32;
    var crust_1: f32;
    var q_3: vec2<f32>;
    var x: f32;
    var n_3: vec3<f32>;
    var size: f32;
    var q_4: vec2<f32>;
    var stream: vec2<f32>;
    var plume: f32;
    var ag: f32;
    var mist: f32;
    var curl: vec2<f32>;
    var edge: f32;
    var wall: f32;
    var streak: f32;
    var sparks: f32;
    var jet: f32;
    var heat: f32;

    p_15 = p_14;
    bg_1 = bg;
    let _e48 = orbit;
    let _e53 = turn((-0.23f + (_e48.x * 0.32f)));
    let _e54 = p_15;
    let _e57 = other;
    let _e62 = other;
    let _e65 = other;
    p_15 = (_e53 * ((_e54 / vec2(mix(1f, 1.72f, _e57))) + vec2<f32>((0.13f * _e62), (0.07f * _e65))));
    let _e71 = p_15;
    let _e73 = orbit;
    p_15.y = (_e71.y + (_e73.y * 0.38f));
    let _e86 = phase;
    dt = _e86;
    let _e88 = dt;
    approach = max(-(_e88), 0f);
    let _e96 = dt;
    speed = smoothstep(-0.15f, 0f, _e96);
    let _e99 = dt;
    let _e102 = sat((_e99 / 0.71f));
    after = _e102;
    let _e108 = center;
    let _e109 = R;
    let _e110 = dir;
    site = (_e108 + (_e109 * _e110));
    let _e114 = site;
    let _e118 = dir;
    let _e121 = approach;
    front = ((_e114 + (0.26f * _e118)) + (_e121 * vec2<f32>(4.66f, 1.8f)));
    let _e132 = dt;
    body = (0.26f * (1f - smoothstep(0f, 0.159f, _e132)));
    let _e137 = front;
    let _e138 = dt;
    let _e142 = dt;
    front = (_e137 + ((min(_e138, 0.159f) * step(0f, _e142)) * vec2<f32>(-3.96f, -1.7f)));
    let _e152 = p_15;
    let _e153 = center;
    let _e155 = R;
    p1_ = ((_e152 - _e153) / vec2(_e155));
    let _e159 = p_15;
    let _e160 = site;
    d_3 = (_e159 - _e160);
    let _e163 = d_3;
    r_1 = length(_e163);
    let _e166 = d_3;
    let _e168 = d_3;
    a_6 = atan2(_e166.y, (_e168.x + 0.00001f));
    let _e176 = dt;
    age_2 = smoothstep(0f, 0.34f, _e176);
    let _e180 = dt;
    let _e185 = dt;
    let _e192 = quiet;
    flash = ((step(0f, _e180) * exp((-9.7f * max(0f, _e185)))) * (1f - (0.78f * _e192)));
    let _e199 = dt;
    let _e203 = age_2;
    blast = (smoothstep(0f, 0.09f, _e199) * (1f - (0.58f * _e203)));
    let _e208 = p1_;
    z = length(_e208);
    let _e211 = bg_1;
    let _e218 = p_15;
    let _e219 = center;
    let _e226 = blast;
    c_2 = (_e211 + ((vec3<f32>(0.47f, 0.072f, 0.013f) * exp((-0.91f * length((_e218 - _e219))))) * max(0.08f, _e226)));
    let _e231 = z;
    if (_e231 < 1f) {
        {
            let _e234 = p1_;
            let _e237 = z;
            let _e238 = z;
            n_2 = vec3<f32>(_e234.x, _e234.y, sqrt(max(0f, (1f - (_e237 * _e238)))));
            let _e247 = dir;
            impact = vec3<f32>(_e247.x, _e247.y, 0f);
            let _e253 = impact;
            let _e254 = n_2;
            distance_ = length((_e253 - _e254));
            let _e258 = n_2;
            let _e261 = dt;
            let _e266 = fog(((_e258 * 19.4f) + vec3((_e261 * 0.3f))));
            q_2 = _e266;
            let _e269 = dt;
            frontRadius = (pow(max(0f, _e269), 0.67f) * 2.73f);
            let _e278 = distance_;
            let _e279 = frontRadius;
            let _e282 = q_2;
            shock = exp((-20f * abs(((_e278 - _e279) + (0.085f * _e282)))));
            let _e292 = frontRadius;
            let _e293 = distance_;
            let _e296 = q_2;
            crust_1 = smoothstep(-0.04f, 0.21f, ((_e292 - _e293) + (0.18f * (_e296 - 0.5f))));
            let _e303 = n_2;
            let _e306 = age_2;
            let _e309 = crust_1;
            let _e313 = dt;
            let _e314 = slag(_e303, ((0.064f + (0.32f * _e306)) + (_e309 * 0.41f)), _e313);
            c_2 = _e314;
            let _e315 = c_2;
            let _e320 = shock;
            let _e323 = dt;
            let _e328 = after;
            c_2 = (_e315 + (((vec3<f32>(1.33f, 0.49f, 0.038f) * _e320) * step(0f, _e323)) * (1f - (0.92f * _e328))));
            let _e333 = c_2;
            let _e340 = distance_;
            let _e344 = blast;
            c_2 = (_e333 + ((vec3<f32>(0.85f, 0.251f, 0.022f) * exp((-4.3f * _e340))) * _e344));
        }
    }
    let _e347 = c_2;
    let _e354 = z;
    let _e363 = age_2;
    c_2 = (_e347 + ((vec3<f32>(1.01f, 0.31f, 0.043f) * exp((-58f * abs((_e354 - 1f))))) * (0.21f + (0.53f * _e363))));
    let _e368 = body;
    let _e371 = z;
    let _e374 = dt;
    if ((_e368 > 0.001f) && ((_e371 >= 1f) || (_e374 <= 0f))) {
        {
            let _e379 = p_15;
            let _e380 = front;
            let _e382 = body;
            q_3 = ((_e379 - _e380) / vec2(_e382));
            let _e386 = q_3;
            x = length(_e386);
            let _e389 = x;
            if (_e389 < 1f) {
                {
                    let _e392 = q_3;
                    let _e395 = x;
                    let _e396 = x;
                    n_3 = vec3<f32>(_e392.x, _e392.y, sqrt(max(0f, (1f - (_e395 * _e396)))));
                    let _e405 = n_3;
                    let _e408 = speed;
                    let _e411 = t;
                    let _e414 = slag(_e405, (0.17f + (0.39f * _e408)), (_e411 + 0.63f));
                    c_2 = _e414;
                    let _e415 = c_2;
                    let _e420 = dir;
                    let _e422 = q_3;
                    let _e424 = sat(dot(-(_e420), _e422));
                    let _e428 = speed;
                    c_2 = (_e415 + ((vec3<f32>(0.91f, 0.42f, 0.13f) * pow(_e424, 4f)) * _e428));
                }
            }
            let _e431 = c_2;
            let _e438 = x;
            c_2 = (_e431 + ((vec3<f32>(0.96f, 0.28f, 0.05f) * exp((-51f * abs((_e438 - 1f))))) * 0.38f));
        }
    }
    let _e448 = dt;
    if (_e448 > 0f) {
        {
            let _e453 = dt;
            size = (0.072f + (1.67f * sqrt(_e453)));
            let _e458 = d_3;
            let _e459 = size;
            q_4 = (_e458 / vec2(_e459));
            let _e465 = turn(-0.77f);
            let _e466 = q_4;
            stream = (_e465 * _e466);
            let _e470 = stream;
            stream.y = (_e470.y * 1.24f);
            let _e474 = q_4;
            let _e477 = dt;
            let _e482 = field(((_e474 * 3.4f) + vec2((_e477 * 1.2f))));
            plume = _e482;
            let _e484 = stream;
            let _e486 = stream;
            ag = atan2(_e484.y, (_e486.x + 0.0001f));
            let _e492 = ag;
            let _e495 = q_4;
            let _e500 = plume;
            let _e505 = field((vec2<f32>((_e492 * 5.1f), (length(_e495) * 19f)) + vec2((_e500 * 3.74f))));
            mist = _e505;
            let _e507 = stream;
            curl = (_e507 - vec2<f32>(0.51f, -0.26f));
            let _e514 = curl;
            let _e517 = plume;
            let _e523 = mist;
            edge = ((length(_e514) + (0.18f * (_e517 - 0.52f))) + (0.069f * (_e523 - 0.45f)));
            let _e532 = edge;
            let _e541 = edge;
            wall = (exp((-18f * abs((0.58f - _e532)))) + (0.56f * exp((-5f * abs((0.52f - _e541))))));
            let _e549 = ag;
            let _e552 = plume;
            let _e556 = q_4;
            let _e561 = field(vec2<f32>(((_e549 * 32f) + (_e552 * 0.41f)), (length(_e556) * 5.3f)));
            let _e562 = ag;
            let _e565 = q_4;
            let _e570 = grain(vec2<f32>((_e562 * 157f), (length(_e565) * 8f)));
            streak = (_e561 + (_e570 * 0.29f));
            let _e575 = streak;
            let _e578 = sat((_e575 - 0.04f));
            sparks = pow(_e578, 5f);
            let _e582 = q_4;
            let _e591 = ag;
            jet = (exp((-(length(_e582)) * 1.6f)) * smoothstep(-0.36f, 0.63f, cos(_e591)));
            let _e596 = wall;
            let _e597 = mist;
            let _e603 = sparks;
            let _e604 = jet;
            let _e609 = jet;
            heat = (((_e596 * pow((_e597 + 0.28f), 2.1f)) + ((_e603 * _e604) * 3.6f)) + (_e609 * 0.64f));
            let _e614 = c_2;
            let _e623 = mist;
            let _e626 = heat;
            let _e628 = blast;
            c_2 = (_e614 + (((mix(vec3<f32>(1.73f, 0.253f, 0.03f), vec3<f32>(1.2f, 0.82f, 0.39f), vec3(_e623)) * _e626) * _e628) * 1.53f));
            let _e633 = c_2;
            let _e640 = r_1;
            let _e645 = flash;
            c_2 = (_e633 + ((vec3<f32>(1f, 0.51f, 0.19f) * exp((-5f * _e640))) * (0.67f + _e645)));
            let _e649 = c_2;
            let _e650 = d_3;
            let _e651 = flash;
            let _e658 = glare(_e650, (_e651 * 3.6f), vec3<f32>(1.2f, 0.97f, 0.81f));
            c_2 = (_e649 + _e658);
        }
    }
    let _e660 = c_2;
    return _e660;
}

fn pv_main() {
    var uv_1: vec2<f32>;
    var p_16: vec2<f32>;
    var c_3: vec3<f32>;
    var d_4: f32;

    let _e42 = uvScreen_1;
    let _e43 = aspect;
    uv_1 = (_e42 * vec2<f32>(_e43, 1f));
    let _e48 = uv_1;
    let _e50 = scale_2;
    p_16 = (_e48 / vec2(max(0.15f, _e50)));
    let _e55 = uv_1;
    let _e56 = stars(_e55);
    c_3 = _e56;
    let _e58 = beacon;
    if (_e58.w > 0.0001f) {
        {
            let _e62 = uv_1;
            let _e63 = beacon;
            d_4 = length((_e62 - _e63.xy));
            let _e68 = c_3;
            let _e69 = uv_1;
            let _e70 = beacon;
            let _e73 = beacon;
            let _e79 = glare((_e69 - _e70.xy), _e73.w, vec3<f32>(1f, 0.91f, 0.73f));
            c_3 = (_e68 + _e79);
            let _e81 = c_3;
            let _e89 = d_4;
            let _e91 = beacon;
            let _e98 = beacon;
            c_3 = (_e81 + ((vec3<f32>(1.7f, 1.56f, 1.36f) * (1f - smoothstep(0.85f, 1.07f, (_e89 / max(0.0001f, _e91.z))))) * _e98.w));
        }
    }
    let _e102 = p_16;
    let _e103 = c_3;
    let _e104 = worldHit(_e102, _e103);
    c_3 = _e104;
    let _e105 = c_3;
    let _e106 = pv_fragCoord;
    let _e108 = rng(_e106.xy);
    c_3 = (_e105 + vec3(((_e108.w - 0.5f) / 295f)));
    let _e116 = c_3;
    let _e119 = max(_e116, vec3(0f));
    pv_fragColor = vec4<f32>(_e119.x, _e119.y, _e119.z, 1f);
    return;
}

fn main_1() {
    let _e42 = pv_uniforms;
    aspect = _e42.pv_aspect;
    let _e44 = pv_uniforms;
    scale_2 = _e44.pv_scale;
    let _e46 = pv_uniforms;
    t = _e46.pv_t;
    let _e48 = pv_uniforms;
    phase = _e48.pv_phase;
    let _e50 = pv_uniforms;
    quality = _e50.pv_quality;
    let _e52 = pv_uniforms;
    other = _e52.pv_other;
    let _e54 = pv_uniforms;
    quiet = _e54.pv_quiet;
    let _e56 = pv_uniforms;
    orbit = _e56.pv_orbit;
    let _e58 = pv_uniforms;
    beacon = _e58.pv_beacon;
    let _e60 = pv_uniforms;
    solActivity = _e60.pv_solActivity;
    let _e62 = pv_uniforms;
    solPhase = _e62.pv_solPhase;
    let _e64 = pv_uniforms;
    gpuViewportSize = _e64.pv_gpuViewportSize;
    let _e67 = gl_FragCoord_1;
    let _e69 = gpuViewportSize;
    let _e71 = gl_FragCoord_1;
    let _e74 = gl_FragCoord_1;
    let _e75 = _e74.zw;
    pv_fragCoord = vec4<f32>(_e67.x, (_e69.y - _e71.y), _e75.x, _e75.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uvScreen_1 = uvScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e64 = pv_fragColor;
    return FragmentOutput(_e64);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`aspect`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`t`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`quality`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`other`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`quiet`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`orbit`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`beacon`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:80,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:96,textures:[{name:`solNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};