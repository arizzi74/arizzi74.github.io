var e={label:`jump`,vertex:`struct PeriluneUniforms {
    pv_phase: f32,
    pv_cruising: f32,
    pv_sphere: vec4<f32>,
    pv_fieldAxis: vec4<f32>,
    pv_engines: vec4<f32>,
    pv_prism: f32,
    pv_aspect: f32,
    pv_soften: f32,
    pv_cockpit: f32,
    pv_shortSide: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) uv0_: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uv0_: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e26 = uv_1;
    uv0_ = _e26;
    let _e28 = position_1;
    let _e29 = _e28.xy;
    gl_Position = vec4<f32>(_e29.x, _e29.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e28 = gl_Position;
    let _e30 = gl_Position;
    gl_Position.z = ((_e28.z + _e30.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e34 = uv0_;
    let _e36 = gl_Position;
    return VertexOutput(_e34, _e36);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_phase: f32,
    pv_cruising: f32,
    pv_sphere: vec4<f32>,
    pv_fieldAxis: vec4<f32>,
    pv_engines: vec4<f32>,
    pv_prism: f32,
    pv_aspect: f32,
    pv_soften: f32,
    pv_cockpit: f32,
    pv_shortSide: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;

var<private> phase_2: f32;
var<private> cruising: f32;
var<private> sphere: vec4<f32>;
var<private> fieldAxis: vec4<f32>;
var<private> engines: vec4<f32>;
var<private> prism: f32;
var<private> aspect: f32;
var<private> soften: f32;
var<private> cockpit: f32;
var<private> shortSide: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_departure_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_departure_sampler: sampler;
@group(0) @binding(3)
var pv_destination_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_destination_sampler: sampler;
@group(0) @binding(5)
var pv_grain_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_grain_sampler: sampler;
var<private> uv0_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn sq(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e46 = a_1;
    let _e47 = a_1;
    return (_e46 * _e47);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a_2: vec3<f32>;

    p_1 = p;
    let _e46 = p_1;
    a_2 = fract((vec3<f32>(_e46.xyx) * 0.1031f));
    let _e53 = a_2;
    let _e54 = a_2;
    let _e55 = a_2;
    a_2 = (_e53 + vec3(dot(_e54, (_e55.yzx + vec3(33.33f)))));
    let _e63 = a_2;
    let _e65 = a_2;
    let _e68 = a_2;
    return fract(((_e63.x + _e65.y) * _e68.z));
}

fn value(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e46 = p_3;
    let _e51 = textureSampleLevel(pv_grain_texture, pv_grain_sampler, (_e46 / vec2(256f)), 0f);
    return _e51.x;
}

fn smoke(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.46f, -1.47f), vec2<f32>(1.47f, 1.46f));
    var n: f32;

    p_5 = p_4;
    let _e56 = p_5;
    let _e57 = value(_e56);
    n = (0.5f * _e57);
    let _e60 = r;
    let _e61 = p_5;
    p_5 = (_e60 * _e61);
    let _e63 = n;
    let _e65 = p_5;
    let _e66 = value(_e65);
    n = (_e63 + (0.25f * _e66));
    let _e69 = r;
    let _e70 = p_5;
    p_5 = (_e69 * _e70);
    let _e72 = n;
    let _e74 = p_5;
    let _e75 = value(_e74);
    n = (_e72 + (0.14f * _e75));
    let _e78 = r;
    let _e79 = p_5;
    p_5 = (_e78 * _e79);
    let _e81 = n;
    let _e83 = p_5;
    let _e84 = value(_e83);
    n = (_e81 + (0.075f * _e84));
    let _e87 = n;
    let _e89 = r;
    let _e90 = p_5;
    let _e92 = value((_e89 * _e90));
    return (_e87 + (0.035f * _e92));
}

fn guarded(p_6: vec2<f32>) -> vec2<f32> {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e48 = p_7;
    let _e50 = vec2(2f);
    return (vec2(1f) - abs(((_e48 - (floor((_e48 / _e50)) * _e50)) - vec2(1f))));
}

fn imageUV(p_8: vec2<f32>) -> vec2<f32> {
    var p_9: vec2<f32>;

    p_9 = p_8;
    let _e46 = p_9;
    let _e49 = p_9;
    return vec2<f32>(_e46.x, (1f - _e49.y));
}

fn chromatic(pv_image_texture: texture_2d<f32>, pv_image_sampler: sampler, center: vec2<f32>, uv: vec2<f32>, split: f32) -> vec3<f32> {
    var center_1: vec2<f32>;
    var uv_1: vec2<f32>;
    var split_1: f32;
    var x: vec2<f32>;

    center_1 = center;
    uv_1 = uv;
    split_1 = split;
    let _e52 = uv_1;
    let _e53 = center_1;
    x = (_e52 - _e53);
    let _e56 = uv_1;
    let _e57 = split_1;
    let _e58 = x;
    let _e61 = guarded((_e56 + (_e57 * _e58)));
    let _e62 = imageUV(_e61);
    let _e63 = textureSample(pv_image_texture, pv_image_sampler, _e62);
    let _e65 = uv_1;
    let _e66 = guarded(_e65);
    let _e67 = imageUV(_e66);
    let _e68 = textureSample(pv_image_texture, pv_image_sampler, _e67);
    let _e70 = uv_1;
    let _e71 = split_1;
    let _e72 = x;
    let _e75 = guarded((_e70 - (_e71 * _e72)));
    let _e76 = imageUV(_e75);
    let _e77 = textureSample(pv_image_texture, pv_image_sampler, _e76);
    return vec3<f32>(_e63.x, _e68.y, _e77.z);
}

fn membrane(rad: f32, diff: f32, a_3: f32, normal: vec2<f32>, t: f32, px: f32, energy: f32, amber: f32) -> vec3<f32> {
    var rad_1: f32;
    var diff_1: f32;
    var a_4: f32;
    var normal_1: vec2<f32>;
    var t_1: f32;
    var px_1: f32;
    var energy_1: f32;
    var amber_1: f32;
    var bell: f32;
    var p_10: vec2<f32>;
    var cells: f32;
    var torus: f32;
    var lift: f32;
    var optic: f32;
    var azure: vec3<f32>;
    var bronze: vec3<f32>;
    var hue: vec3<f32>;
    var reply: vec3<f32>;
    var path: f32;
    var hot: f32;
    var fine: f32;
    var arc: f32;
    var color: vec3<f32>;
    var u: f32;
    var loop_: f32;
    var sparks: f32;
    var rim: f32;
    var fil: f32;
    var ridge: f32;
    var winding: f32;
    var distance2_: f32;
    var highlights: f32;
    var glow: f32;
    var wave: f32;
    var spark: f32;

    rad_1 = rad;
    diff_1 = diff;
    a_4 = a_3;
    normal_1 = normal;
    t_1 = t;
    px_1 = px;
    energy_1 = energy;
    amber_1 = amber;
    let _e60 = diff_1;
    bell = exp((-(abs(_e60)) * 6.55f));
    let _e67 = normal_1;
    let _e69 = diff_1;
    p_10 = (_e67 * (4.35f + (_e69 * 4.9f)));
    let _e75 = p_10;
    let _e78 = t_1;
    let _e81 = t_1;
    let _e85 = smoke((_e75 + vec2<f32>((-0.45f * _e78), (0.83f * _e81))));
    cells = _e85;
    let _e88 = a_4;
    let _e91 = t_1;
    let _e95 = cells;
    let _e102 = a_4;
    let _e105 = t_1;
    torus = ((sin((((3f * _e88) - (0.71f * _e91)) + (1.3f * _e95))) * 0.051f) + (sin(((7f * _e102) + (0.9f * _e105))) * 0.015f));
    let _e115 = rad_1;
    lift = smoothstep(0.03f, 0.13f, _e115);
    let _e118 = a_4;
    let _e121 = t_1;
    optic = ((sin(((_e118 * 2f) + (_e121 * 0.4f))) * 0.5f) + 0.5f);
    let _e139 = optic;
    azure = mix(vec3<f32>(0.32f, 0.23f, 0.94f), vec3<f32>(0.07f, 0.88f, 1.14f), vec3(_e139));
    let _e151 = optic;
    bronze = mix(vec3<f32>(1.02f, 0.35f, 0.12f), vec3<f32>(1.05f, 0.81f, 0.39f), vec3(_e151));
    let _e155 = azure;
    let _e156 = bronze;
    let _e157 = amber_1;
    hue = mix(_e155, _e156, vec3(_e157));
    let _e169 = amber_1;
    reply = mix(vec3<f32>(1f, 0.51f, 0.25f), vec3<f32>(0.11f, 0.88f, 1f), vec3(_e169));
    let _e173 = diff_1;
    let _e174 = torus;
    let _e175 = lift;
    path = (_e173 - (_e174 * _e175));
    let _e179 = path;
    hot = exp((-(abs(_e179)) * 105f));
    let _e186 = path;
    let _e189 = px_1;
    fine = exp((-(abs(_e186)) / max((_e189 * 0.8f), 0.0011f)));
    let _e198 = a_4;
    let _e200 = cells;
    let _e204 = t_1;
    arc = sin((((6f * _e198) + (_e200 * 4f)) + _e204));
    let _e208 = hue;
    let _e209 = hot;
    let _e212 = fine;
    let _e219 = arc;
    let _e223 = cells;
    color = ((_e208 * ((_e209 * 0.26f) + (_e212 * 0.27f))) * ((0.36f + (0.35f * _e219)) + (0.73f * _e223)));
    let _e228 = diff_1;
    let _e231 = cells;
    let _e235 = cells;
    u = ((_e228 * (29f + (13f * _e231))) + (_e235 * 2.7f));
    let _e240 = u;
    let _e244 = a_4;
    let _e247 = t_1;
    let _e252 = a_4;
    let _e254 = u;
    let _e258 = t_1;
    loop_ = (sin((((_e240 * 2.3f) + (2f * _e244)) - _e247)) + (0.37f * sin((((5f * _e252) + (_e254 * 0.88f)) + (_e258 * 1.52f)))));
    let _e266 = loop_;
    let _e272 = hot;
    sparks = (exp((-(abs(_e266)) * 5.5f)) * _e272);
    let _e275 = color;
    let _e280 = sparks;
    color = (_e275 + ((vec3<f32>(0.86f, 0.94f, 1f) * _e280) * 0.75f));
    let _e285 = diff_1;
    let _e289 = a_4;
    let _e291 = t_1;
    let _e298 = a_4;
    let _e300 = t_1;
    let _e305 = lift;
    rim = (_e285 - (((0.162f + (0.076f * sin(((2f * _e289) + _e291)))) + (0.021f * cos(((5f * _e298) - _e300)))) * _e305));
    let _e309 = rim;
    fil = exp((-(abs(_e309)) * 23f));
    let _e316 = rim;
    let _e319 = px_1;
    ridge = exp((-(abs(_e316)) / max((_e319 * 0.72f), 0.0008f)));
    let _e327 = a_4;
    let _e330 = t_1;
    winding = cos((((_e327 * 3f) + (_e330 * 0.68f)) - 0.42f));
    let _e338 = diff_1;
    let _e341 = winding;
    let _e344 = lift;
    distance2_ = (_e338 + ((0.057f + (0.035f * _e341)) * _e344));
    let _e348 = distance2_;
    let _e351 = sq((_e348 * 87f));
    let _e356 = distance2_;
    let _e359 = px_1;
    highlights = ((exp(-(_e351)) * 0.17f) + (exp((-(abs(_e356)) / max(_e359, 0.001f))) * 0.4f));
    let _e370 = a_4;
    let _e373 = t_1;
    glow = (0.5f + (0.5f * cos(((_e370 * 3f) + (_e373 * 0.43f)))));
    let _e381 = color;
    let _e382 = hue;
    let _e383 = reply;
    let _e388 = fil;
    let _e391 = ridge;
    let _e396 = glow;
    let _e397 = glow;
    let _e399 = glow;
    let _e405 = rad_1;
    color = (_e381 + (((mix(_e382, _e383, vec3(0.73f)) * ((0.13f * _e388) + (0.78f * _e391))) * (0.04f + ((_e396 * _e397) * _e399))) * smoothstep(0.07f, 0.28f, _e405)));
    let _e409 = color;
    let _e410 = hue;
    let _e411 = highlights;
    let _e416 = winding;
    color = (_e409 + ((_e410 * _e411) * (0.24f + (0.36f * (1f + _e416)))));
    let _e422 = a_4;
    let _e425 = t_1;
    let _e429 = diff_1;
    let _e433 = cells;
    wave = sin(((((_e422 * 9f) - (_e425 * 1.3f)) + (_e429 * 62f)) + (_e433 * 1.8f)));
    let _e439 = color;
    let _e440 = hue;
    let _e441 = reply;
    let _e444 = wave;
    let _e452 = u;
    let _e455 = wave;
    let _e462 = bell;
    let _e464 = glow;
    color = (_e439 + (((mix(_e440, _e441, vec3((0.16f + (0.15f * _e444)))) * (0.046f + (0.043f * cos(((12f * _e452) + (4f * _e455)))))) * _e462) * _e464));
    let _e469 = a_4;
    let _e471 = t_1;
    let _e475 = cells;
    spark = pow(max(0f, cos((((3f * _e469) - (_e471 * 0.61f)) + (_e475 * 0.43f)))), 128f);
    let _e484 = color;
    let _e489 = reply;
    let _e493 = spark;
    let _e496 = bell;
    let _e499 = hot;
    let _e503 = fine;
    let _e507 = lift;
    color = (_e484 + ((((vec3<f32>(0.51f, 0.89f, 1f) + (_e489 * 0.6f)) * _e493) * (((0.15f * _e496) + (0.89f * _e499)) + (0.53f * _e503))) * _e507));
    let _e510 = color;
    let _e511 = energy_1;
    return (_e510 * _e511);
}

fn profile(x_1: f32) -> f32 {
    var x_2: f32;

    x_2 = x_1;
    let _e48 = x_2;
    let _e56 = x_2;
    return ((tanh(min(10f, (7.5f * (_e48 + 1f)))) - tanh(min(10f, (7.5f * (_e56 - 1f))))) * 0.5f);
}

fn achromat(x_3: f32) -> vec3<f32> {
    var x_4: f32;
    var ice: vec3<f32> = vec3<f32>(0.21f, 0.89f, 1.3f);
    var gold: vec3<f32> = vec3<f32>(1.38f, 0.49f, 0.14f);

    x_4 = x_3;
    let _e56 = gold;
    let _e57 = ice;
    let _e61 = x_4;
    return mix(_e56, _e57, vec3(smoothstep(-0.49f, 0.46f, _e61)));
}

fn collector(p_11: vec2<f32>, axis: vec2<f32>, t_2: f32, amp: f32, pixel: f32) -> vec3<f32> {
    var p_12: vec2<f32>;
    var axis_1: vec2<f32>;
    var t_3: f32;
    var amp_1: f32;
    var pixel_1: f32;
    var right: vec2<f32>;
    var h: f32;
    var l: f32;
    var fade: f32;
    var trail: f32;
    var width: f32;
    var path_1: f32;
    var core: f32;
    var halo: f32;
    var hue_1: vec3<f32>;

    p_12 = p_11;
    axis_1 = axis;
    t_3 = t_2;
    amp_1 = amp;
    pixel_1 = pixel;
    let _e54 = axis_1;
    let _e57 = axis_1;
    right = vec2<f32>(-(_e54.y), _e57.x);
    let _e61 = p_12;
    let _e62 = axis_1;
    h = dot(_e61, _e62);
    let _e65 = p_12;
    let _e66 = right;
    l = dot(_e65, _e66);
    let _e69 = h;
    let _e78 = h;
    fade = (exp((-(abs(_e69)) * 4.5f)) * (1f - smoothstep(0f, 0.13f, _e78)));
    let _e85 = h;
    let _e88 = t_3;
    let _e95 = h;
    trail = ((0.018f + (0.016f * sin(((_e85 * 12f) + (_e88 * 1.6f))))) * _e95);
    let _e98 = pixel_1;
    width = max(_e98, 0.001f);
    let _e102 = l;
    let _e103 = trail;
    path_1 = abs((_e102 - _e103));
    let _e107 = path_1;
    let _e109 = width;
    let _e111 = h;
    core = exp((-(_e107) / (_e109 + (0.014f * abs(_e111)))));
    let _e118 = path_1;
    let _e125 = h;
    let _e128 = t_3;
    halo = (exp((-(_e118) * 38f)) * (0.46f + (0.28f * cos(((_e125 * 21f) + (_e128 * 2.7f))))));
    let _e147 = h;
    let _e151 = t_3;
    hue_1 = mix(vec3<f32>(0.26f, 0.26f, 1f), vec3<f32>(0.05f, 0.87f, 1.2f), vec3((0.5f + (0.45f * cos(((_e147 * 13f) + (1.8f * _e151)))))));
    let _e160 = amp_1;
    let _e161 = fade;
    let _e163 = hue_1;
    let _e164 = core;
    let _e167 = halo;
    let _e176 = p_12;
    return ((_e160 * _e161) * ((_e163 * ((_e164 * 0.57f) + (_e167 * 0.32f))) + (vec3<f32>(0.6f, 0.81f, 1.1f) * exp((-(length(_e176)) * 38f)))));
}

fn glider(phase: f32, span: f32) -> f32 {
    var phase_1: f32;
    var span_1: f32;
    var s: f32;

    phase_1 = phase;
    span_1 = span;
    let _e48 = phase_1;
    let _e52 = span_1;
    s = ((fract(_e48) - 0.63f) / _e52);
    let _e59 = s;
    let _e65 = s;
    let _e71 = s;
    return ((smoothstep(-1f, -0.12f, _e59) * (1f - smoothstep(-0.04f, 0.105f, _e65))) * (0.12f + (0.88f * exp((-(abs(_e71)) * 4.8f)))));
}

fn currents(ray: vec2<f32>, count: f32, t_4: f32, back: f32, px_2: f32, warp: f32) -> vec3<f32> {
    var ray_1: vec2<f32>;
    var count_1: f32;
    var t_5: f32;
    var back_1: f32;
    var px_3: f32;
    var warp_1: f32;
    var radius: f32;
    var lane: f32;
    var seed: f32;
    var tag: f32;
    var width_1: f32;
    var gap: f32;
    var core_1: f32;
    var footprint: f32;
    var strand: f32;
    var haze: f32;
    var depth: f32;
    var time: f32;
    var span_2: f32;
    var wave_1: f32;
    var weight: f32;
    var cool: vec3<f32>;
    var tint: vec3<f32>;

    ray_1 = ray;
    count_1 = count;
    t_5 = t_4;
    back_1 = back;
    px_3 = px_2;
    warp_1 = warp;
    let _e57 = ray_1;
    radius = max(0.0001f, length(_e57));
    let _e61 = ray_1;
    let _e63 = ray_1;
    let _e74 = count_1;
    lane = (((atan2(_e61.y, (_e63.x + 0.000001f)) / 6.2831855f) + 0.5f) * _e74);
    let _e77 = lane;
    let _e79 = count_1;
    let _e81 = hash(vec2<f32>(floor(_e77), _e79));
    seed = _e81;
    let _e83 = seed;
    tag = fract(((_e83 * 17.27f) + 0.38f));
    let _e93 = radius;
    let _e95 = count_1;
    width_1 = ((6.2831855f * _e93) / _e95);
    let _e98 = lane;
    let _e103 = tag;
    let _e109 = width_1;
    gap = (abs(((fract(_e98) - 0.5f) + (0.36f * (_e103 - 0.5f)))) * _e109);
    let _e114 = tag;
    let _e116 = tag;
    core_1 = (0.00044f + ((0.00065f * _e114) * _e116));
    let _e120 = px_3;
    let _e123 = core_1;
    footprint = max((_e120 * 0.66f), _e123);
    let _e126 = gap;
    let _e128 = footprint;
    let _e131 = core_1;
    let _e133 = footprint;
    strand = ((exp((-(_e126) / _e128)) * _e131) / _e133);
    let _e136 = gap;
    let _e139 = px_3;
    haze = (exp((-(_e136) / (0.0036f + _e139))) * 0.102f);
    let _e147 = radius;
    let _e150 = seed;
    depth = ((0.58f * log(_e147)) + (_e150 * 4.7f));
    let _e155 = t_5;
    let _e158 = tag;
    time = (_e155 * (0.73f + (0.54f * _e158)));
    let _e165 = seed;
    span_2 = (0.22f + (0.24f * _e165));
    let _e169 = depth;
    let _e170 = time;
    let _e172 = span_2;
    let _e173 = glider((_e169 - _e170), _e172);
    let _e174 = depth;
    let _e176 = time;
    let _e178 = span_2;
    let _e179 = glider((-(_e174) - _e176), _e178);
    let _e180 = back_1;
    wave_1 = mix(_e173, _e179, _e180);
    let _e185 = radius;
    let _e188 = px_3;
    let _e191 = px_3;
    let _e193 = width_1;
    weight = (smoothstep(0.04f, 0.31f, _e185) * smoothstep((3f * _e188), (8f * _e191), _e193));
    let _e205 = warp_1;
    cool = mix(vec3<f32>(0.06f, 0.68f, 1.26f), vec3<f32>(0.25f, 0.31f, 1.42f), vec3(_e205));
    let _e209 = cool;
    let _e214 = tag;
    tint = mix(_e209, vec3<f32>(0.73f, 0.96f, 1.29f), vec3(_e214));
    let _e218 = tint;
    let _e225 = seed;
    let _e229 = warp_1;
    tint = mix(_e218, vec3<f32>(1.3f, 0.46f, 0.18f), vec3((smoothstep(0.88f, 0.97f, _e225) * (0.85f - (0.37f * _e229)))));
    let _e235 = tint;
    let _e236 = strand;
    let _e237 = haze;
    let _e240 = wave_1;
    let _e242 = weight;
    let _e246 = seed;
    return ((((_e235 * (_e236 + _e237)) * _e240) * _e242) * (0.5f + (1.9f * _e246)));
}

fn fieldSky(shape: vec2<f32>, crossed: bool) -> vec3<f32> {
    var shape_1: vec2<f32>;
    var crossed_1: bool;
    var live: bool;
    var surge: f32;
    var warp_2: bool;
    var local: f32;
    var warpAmount: f32;
    var t_6: f32;
    var px_4: f32;
    var energy_2: f32;
    var local_1: f32;
    var load: f32;
    var local_2: f32;
    var release: f32;
    var local_3: f32;
    var echo: f32;
    var pole: vec2<f32>;
    var local_4: vec2<f32>;
    var axis_2: vec2<f32>;
    var normal_2: vec2<f32>;
    var center_2: vec2<f32>;
    var extent: f32;
    var size: f32;
    var p_13: vec2<f32>;
    var axial: f32;
    var lateral: f32;
    var local_5: f32;
    var stretch: f32;
    var path_2: vec2<f32>;
    var r_1: f32;
    var dir: vec2<f32>;
    var a_5: f32;
    var mu: f32;
    var v: f32;
    var x_5: f32;
    var wall: f32;
    var shell: f32;
    var trace: f32;
    var ripple: f32;
    var thin: f32;
    var atPole: f32;
    var front: f32;
    var shear: f32;
    var focused: f32;
    var lens: f32;
    var inset: vec2<f32>;
    var guard: f32;
    var bend: vec2<f32>;
    var shift: vec2<f32>;
    var split_2: f32;
    var bg: vec3<f32>;
    var start: vec3<f32>;
    var farUV: vec2<f32>;
    var end: vec3<f32>;
    var opening: f32;
    var aperture: f32;
    var glow_1: vec3<f32> = vec3(0f);
    var g: f32;
    var ray_2: f32;
    var line: f32;
    var flare: f32;
    var facet: f32;
    var pool: f32;
    var silk: f32;
    var ring: f32;
    var inner: f32;
    var spot: f32;
    var tint_1: vec3<f32>;
    var knots: f32;
    var psi: f32;
    var bow: f32;
    var depth_1: f32;
    var arcs: f32;
    var b: f32;
    var seam: f32;
    var pulse: f32;
    var blue: f32;
    var red: f32;
    var fan: f32;
    var wing: f32;
    var hue_2: vec3<f32>;
    var radiant: f32;
    var back_2: f32;
    var source: vec2<f32>;
    var outside: f32;
    var streams: vec3<f32>;
    var phaseR: f32;
    var curl: f32;
    var bow_1: f32;
    var wake: f32;
    var lobes: f32;
    var contour: vec3<f32>;
    var attenuation: f32;
    var radiance: vec3<f32>;
    var flash: f32;
    var local_6: vec3<f32>;
    var star: vec3<f32>;
    var rays: f32;

    shape_1 = shape;
    crossed_1 = crossed;
    let _e48 = cruising;
    live = (_e48 > 0.5f);
    let _e53 = cruising;
    surge = max(0f, (_e53 - 1f));
    let _e58 = prism;
    warp_2 = (_e58 > 3.5f);
    let _e62 = warp_2;
    if _e62 {
        local = 1f;
    } else {
        local = 0f;
    }
    let _e66 = local;
    warpAmount = _e66;
    let _e68 = fieldAxis;
    t_6 = _e68.w;
    let _e72 = shortSide;
    px_4 = (1f / _e72);
    let _e75 = sphere;
    energy_2 = _e75.w;
    let _e78 = live;
    if _e78 {
        let _e79 = energy_2;
        local_1 = _e79;
    } else {
        let _e82 = phase_2;
        let _e87 = phase_2;
        local_1 = (smoothstep(0.018f, 0.28f, _e82) * (1f - smoothstep(0.655f, 0.99f, _e87)));
    }
    let _e92 = local_1;
    load = _e92;
    let _e94 = live;
    if _e94 {
        local_2 = 0f;
    } else {
        let _e98 = phase_2;
        local_2 = smoothstep(0.35f, 0.551f, _e98);
    }
    let _e101 = local_2;
    release = _e101;
    let _e103 = live;
    if _e103 {
        local_3 = 0f;
    } else {
        let _e107 = phase_2;
        local_3 = smoothstep(0.554f, 0.96f, _e107);
    }
    let _e110 = local_3;
    echo = _e110;
    let _e112 = fieldAxis;
    pole = _e112.xy;
    let _e115 = pole;
    if (length(_e115) > 0.01f) {
        let _e119 = pole;
        local_4 = normalize(_e119);
    } else {
        local_4 = vec2<f32>(0.975f, 0.2222f);
    }
    let _e125 = local_4;
    axis_2 = _e125;
    let _e127 = axis_2;
    let _e130 = axis_2;
    normal_2 = vec2<f32>(-(_e127.y), _e130.x);
    let _e134 = sphere;
    center_2 = _e134.xy;
    let _e137 = shape_1;
    extent = (length(_e137) * 0.58f);
    let _e142 = sphere;
    size = _e142.z;
    let _e145 = live;
    if !(_e145) {
        {
            let _e147 = center_2;
            let _e150 = release;
            center_2 = mix(_e147, vec2(0.5f), vec2(_e150));
            let _e153 = size;
            let _e156 = load;
            let _e160 = extent;
            let _e163 = release;
            let _e164 = release;
            size = mix((_e153 * (0.82f + (0.18f * _e156))), (_e160 + 0.165f), (_e163 * _e164));
            let _e167 = crossed_1;
            if _e167 {
                let _e169 = extent;
                let _e174 = echo;
                let _e176 = sq((1f - _e174));
                size = mix(0.05f, (_e169 + 0.34f), (1f - _e176));
            }
        }
    }
    let _e179 = uv0_1;
    let _e180 = center_2;
    let _e182 = shape_1;
    p_13 = ((_e179 - _e180) * _e182);
    let _e185 = p_13;
    let _e186 = axis_2;
    axial = dot(_e185, _e186);
    let _e189 = p_13;
    let _e190 = normal_2;
    lateral = dot(_e189, _e190);
    let _e193 = pole;
    let _e195 = warp_2;
    if _e195 {
        local_5 = 0.28f;
    } else {
        local_5 = 0.12f;
    }
    let _e199 = local_5;
    let _e201 = surge;
    stretch = (length(_e193) * (_e199 + (0.19f * _e201)));
    let _e206 = axis_2;
    let _e207 = axial;
    let _e209 = stretch;
    let _e213 = normal_2;
    let _e214 = lateral;
    path_2 = ((_e206 * (_e207 / (1f + _e209))) + (_e213 * _e214));
    let _e218 = path_2;
    r_1 = length(_e218);
    let _e221 = path_2;
    let _e222 = r_1;
    dir = (_e221 / vec2(max(_e222, 0.000001f)));
    let _e228 = dir;
    let _e230 = dir;
    a_5 = atan2(_e228.y, (_e230.x + 0.0000001f));
    let _e236 = dir;
    let _e237 = pole;
    mu = dot(_e236, _e237);
    let _e240 = dir;
    let _e241 = normal_2;
    v = dot(_e240, _e241);
    let _e244 = r_1;
    let _e245 = size;
    x_5 = (_e244 / _e245);
    let _e248 = x_5;
    let _e249 = profile(_e248);
    wall = _e249;
    let _e252 = wall;
    let _e255 = wall;
    shell = ((4f * _e252) * (1f - _e255));
    let _e259 = r_1;
    let _e260 = size;
    trace = abs((_e259 - _e260));
    let _e264 = dir;
    let _e268 = t_6;
    let _e272 = t_6;
    let _e276 = smoke(((_e264 * 4.2f) + vec2<f32>((0.19f * _e268), (-0.35f * _e272))));
    ripple = _e276;
    let _e278 = dir;
    let _e283 = t_6;
    let _e286 = t_6;
    let _e291 = ripple;
    let _e295 = smoke((((_e278 * 17.5f) + vec2<f32>((-0.81f * _e283), (0.46f * _e286))) + vec2((2.4f * _e291))));
    thin = _e295;
    let _e297 = mu;
    let _e298 = mu;
    atPole = (_e297 * _e298);
    let _e301 = mu;
    let _e303 = fieldAxis;
    let _e307 = a_5;
    front = (_e301 + ((0.3f * _e303.z) * cos((2f * _e307))));
    let _e314 = ripple;
    let _e318 = a_5;
    let _e321 = t_6;
    shear = (((0.5f - _e314) * 0.011f) + (sin(((_e318 * 5f) + (_e321 * 0.84f))) * 0.0012f));
    let _e332 = x_5;
    focused = smoothstep(0f, 0.22f, _e332);
    let _e335 = load;
    let _e336 = focused;
    lens = (_e335 * _e336);
    let _e339 = uv0_1;
    let _e341 = uv0_1;
    let _e345 = shape_1;
    inset = (min(_e339, (vec2(1f) - _e341)) * _e345);
    let _e350 = inset;
    let _e352 = inset;
    guard = smoothstep(0f, 0.074f, min(_e350.x, _e352.y));
    let _e357 = dir;
    let _e360 = mu;
    let _e363 = shell;
    let _e366 = wall;
    let _e368 = x_5;
    let _e371 = shear;
    let _e372 = shell;
    bend = (_e357 * ((((0.046f + (0.036f * _e360)) * _e363) + ((0.007f * _e366) * _e368)) + (_e371 * _e372)));
    let _e377 = bend;
    let _e378 = pole;
    let _e380 = wall;
    let _e383 = shell;
    bend = (_e377 + (_e378 * ((0.023f * _e380) - (0.018f * _e383))));
    let _e388 = bend;
    let _e389 = normal_2;
    let _e391 = v;
    let _e393 = mu;
    let _e395 = shell;
    bend = (_e388 + (_e389 * (((0.014f * _e391) * _e393) * _e395)));
    let _e399 = warp_2;
    if _e399 {
        let _e400 = dir;
        let _e402 = wall;
        let _e404 = x_5;
        let _e407 = shell;
        let _e411 = pole;
        let _e414 = wall;
        bend = ((_e400 * (((0.045f * _e402) * _e404) + (0.033f * _e407))) + ((_e411 * 0.035f) * _e414));
    }
    let _e417 = bend;
    let _e418 = surge;
    let _e419 = shell;
    let _e422 = dir;
    let _e425 = pole;
    bend = (_e417 + ((_e418 * _e419) * ((0.019f * _e422) - (0.012f * _e425))));
    let _e430 = guard;
    let _e431 = lens;
    let _e433 = bend;
    let _e435 = shape_1;
    shift = (((_e430 * _e431) * _e433) / _e435);
    let _e439 = wall;
    let _e442 = shell;
    let _e445 = lens;
    let _e447 = guard;
    split_2 = ((((0.003f * _e439) + (0.029f * _e442)) * _e445) * _e447);
    let _e450 = live;
    if _e450 {
        let _e451 = split_2;
        let _e453 = wall;
        let _e456 = shell;
        let _e459 = px_4;
        let _e462 = p_13;
        split_2 = min(_e451, ((((0.29f * _e453) + (1.24f * _e456)) * _e459) / max(0.12f, length(_e462))));
    }
    let _e468 = live;
    let _e469 = crossed_1;
    if (_e468 || _e469) {
        {
            let _e471 = center_2;
            let _e472 = uv0_1;
            let _e473 = shift;
            let _e475 = split_2;
            let _e476 = chromatic(pv_destination_texture, pv_destination_sampler, _e471, (_e472 - _e473), _e475);
            bg = _e476;
        }
    } else {
        {
            let _e477 = center_2;
            let _e478 = uv0_1;
            let _e479 = shift;
            let _e481 = split_2;
            let _e483 = chromatic(pv_departure_texture, pv_departure_sampler, _e477, (_e478 + _e479), -(_e481));
            start = _e483;
            let _e487 = uv0_1;
            let _e488 = center_2;
            let _e493 = warpAmount;
            let _e496 = load;
            let _e499 = release;
            let _e505 = shift;
            farUV = ((vec2(0.5f) + ((_e487 - _e488) * (1f + (((0.52f + (0.3f * _e493)) * _e496) * (1f - _e499))))) - _e505);
            let _e510 = farUV;
            let _e511 = split_2;
            let _e512 = chromatic(pv_destination_texture, pv_destination_sampler, vec2(0.5f), _e510, _e511);
            end = _e512;
            let _e516 = phase_2;
            opening = smoothstep(0.212f, 0.476f, _e516);
            let _e523 = r_1;
            let _e524 = size;
            let _e525 = opening;
            let _e529 = shear;
            aperture = (1f - smoothstep(-0.04f, 0.04f, ((_e523 - (_e524 * _e525)) + (0.32f * _e529))));
            let _e535 = start;
            let _e536 = end;
            let _e537 = aperture;
            let _e540 = phase_2;
            bg = mix(_e535, _e536, vec3((_e537 * smoothstep(0.209f, 0.321f, _e540))));
        }
    }
    let _e548 = warp_2;
    if !(_e548) {
        {
            let _e550 = r_1;
            let _e551 = size;
            let _e553 = shear;
            g = ((_e550 - _e551) + _e553);
            let _e557 = a_5;
            let _e560 = t_6;
            let _e563 = ripple;
            ray_2 = sin((((3f * _e557) - (0.86f * _e560)) + (_e563 * 4.7f)));
            let _e569 = g;
            let _e574 = px_4;
            line = exp((-(abs(_e569)) / max(0.00115f, (0.98f * _e574))));
            let _e580 = g;
            flare = exp((-(abs(_e580)) / 0.014f));
            let _e589 = ray_2;
            let _e590 = sq(_e589);
            let _e594 = atPole;
            facet = ((0.22f + (0.53f * _e590)) + (0.82f * _e594));
            let _e598 = g;
            let _e603 = sq(((_e598 + 0.012f) * 19f));
            pool = exp(-(_e603));
            let _e608 = g;
            let _e610 = thin;
            let _e614 = ripple;
            let _e619 = t_6;
            silk = cos(((((179f * _e608) + (_e610 * 4.1f)) + (_e614 * 6.4f)) + (0.84f * _e619)));
            let _e624 = g;
            let _e628 = ray_2;
            let _e632 = v;
            let _e639 = px_4;
            ring = exp((-(abs((((_e624 - 0.024f) - (0.013f * _e628)) - (0.031f * _e632)))) / max(0.0012f, (1.28f * _e639))));
            let _e645 = g;
            let _e649 = v;
            let _e653 = a_5;
            let _e656 = t_6;
            let _e666 = px_4;
            inner = exp((-(abs((((_e645 + 0.056f) + (0.033f * _e649)) + (0.027f * sin(((_e653 * 2f) - (_e656 * 0.62f))))))) / max((1.22f * _e666), 0.0011f)));
            let _e673 = dir;
            let _e674 = axis_2;
            spot = pow(abs(clamp(dot(_e673, _e674), -1f, 1f)), 28f);
            let _e684 = front;
            let _e685 = achromat(_e684);
            tint_1 = _e685;
            let _e687 = glow_1;
            let _e688 = tint_1;
            let _e689 = line;
            let _e692 = flare;
            let _e696 = pool;
            let _e699 = silk;
            let _e705 = facet;
            glow_1 = (_e687 + ((_e688 * (((_e689 * 0.84f) + (_e692 * 0.27f)) + (_e696 * (0.051f + (0.047f * _e699))))) * _e705));
            let _e708 = glow_1;
            let _e709 = tint_1;
            let _e718 = line;
            let _e721 = flare;
            let _e727 = spot;
            glow_1 = (_e708 + ((mix(_e709, vec3<f32>(0.98f, 0.92f, 1f), vec3(0.61f)) * ((0.31f * _e718) + (0.13f * _e721))) * (0.17f + (2.6f * _e727))));
            let _e732 = glow_1;
            let _e733 = tint_1;
            let _e741 = ring;
            let _e744 = inner;
            let _e749 = ray_2;
            let _e750 = sq(_e749);
            glow_1 = (_e732 + ((mix(_e733, vec3<f32>(0.48f, 0.35f, 1f), vec3(0.38f)) * ((_e741 * 0.47f) + (_e744 * 0.23f))) * _e750));
            let _e753 = glow_1;
            let _e754 = tint_1;
            let _e755 = trace;
            let _e763 = atPole;
            let _e769 = thin;
            glow_1 = (_e753 + (((_e754 * exp((-(_e755) * 10f))) * (0.014f + (0.072f * _e763))) * (0.45f + (0.82f * _e769))));
            let _e776 = a_5;
            let _e779 = t_6;
            let _e783 = ripple;
            knots = pow(max(0f, cos((((5f * _e776) + (0.66f * _e779)) + (2.2f * _e783)))), 50f);
            let _e791 = glow_1;
            let _e796 = knots;
            let _e798 = line;
            let _e800 = pool;
            glow_1 = (_e791 + (((vec3<f32>(0.56f, 0.94f, 1.1f) * _e796) * (_e798 + (0.24f * _e800))) * 0.84f));
            let _e807 = bg;
            let _e809 = load;
            let _e810 = shell;
            let _e813 = front;
            bg = (_e807 * (1f + ((_e809 * _e810) * ((0.23f * _e813) - 0.14f))));
        }
    } else {
        {
            let _e820 = dir;
            let _e821 = axis_2;
            psi = dot(_e820, _e821);
            let _e828 = psi;
            bow = (1f - smoothstep(-0.98f, 0.46f, _e828));
            let _e832 = r_1;
            let _e833 = size;
            let _e836 = size;
            depth_1 = ((_e832 - _e833) / max(0.21f, _e836));
            let _e841 = a_5;
            let _e844 = ripple;
            let _e848 = t_6;
            let _e854 = a_5;
            let _e857 = t_6;
            arcs = (sin((((3f * _e841) + (1.55f * _e844)) + (0.62f * _e848))) + (0.64f * cos(((6f * _e854) - (0.71f * _e857)))));
            let _e864 = depth_1;
            let _e866 = arcs;
            let _e870 = thin;
            let _e874 = bow;
            b = (((_e864 + (0.048f * _e866)) + (0.016f * _e870)) + (0.097f * _e874));
            let _e878 = b;
            let _e881 = size;
            let _e885 = px_4;
            seam = exp(((-(abs(_e878)) * _e881) / max(0.0014f, (1.1f * _e885))));
            let _e891 = b;
            pulse = exp((-(abs(_e891)) * 12f));
            let _e898 = b;
            let _e903 = a_5;
            let _e906 = t_6;
            blue = exp((-(abs(((_e898 - 0.059f) - (0.047f * sin(((4f * _e903) - (0.7f * _e906))))))) * 87f));
            let _e918 = b;
            let _e923 = a_5;
            let _e926 = t_6;
            red = exp((-(abs(((_e918 - 0.091f) - (0.061f * sin(((4f * _e923) - (0.7f * _e926))))))) * 150f));
            let _e939 = b;
            let _e941 = arcs;
            let _e946 = thin;
            let _e950 = t_6;
            fan = cos(((((63f * _e939) + (_e941 * 6f)) + (4.7f * _e946)) + (2.55f * _e950)));
            let _e957 = lateral;
            let _e960 = size;
            wing = pow((1f - min(1f, (abs(_e957) / max(0.001f, _e960)))), 3f);
            let _e979 = a_5;
            let _e982 = t_6;
            hue_2 = mix(vec3<f32>(0.25f, 0.22f, 0.98f), vec3<f32>(0.09f, 0.8f, 1.42f), vec3((0.55f + (0.45f * cos(((2f * _e979) + (0.72f * _e982)))))));
            let _e992 = wing;
            let _e996 = bow;
            let _e1000 = arcs;
            let _e1001 = sq(_e1000);
            radiant = (((0.22f + (_e992 * 1.18f)) + (_e996 * 0.34f)) + (_e1001 * 0.18f));
            let _e1006 = glow_1;
            let _e1007 = hue_2;
            let _e1009 = seam;
            let _e1012 = pulse;
            let _e1016 = blue;
            let _e1020 = radiant;
            glow_1 = (_e1006 + ((_e1007 * (((0.76f * _e1009) + (0.22f * _e1012)) + (0.094f * _e1016))) * _e1020));
            let _e1023 = glow_1;
            let _e1028 = red;
            let _e1030 = arcs;
            glow_1 = (_e1023 + ((vec3<f32>(1.06f, 0.22f, 0.1f) * _e1028) * pow((abs(_e1030) * 0.6f), 3f)));
            let _e1038 = glow_1;
            let _e1039 = hue_2;
            let _e1040 = shell;
            let _e1044 = fan;
            let _e1049 = bow;
            let _e1051 = thin;
            glow_1 = (_e1038 + (((_e1039 * _e1040) * (0.048f + (0.036f * _e1044))) * ((0.32f + _e1049) + _e1051)));
            let _e1055 = glow_1;
            let _e1060 = pulse;
            let _e1064 = wing;
            let _e1070 = fan;
            glow_1 = (_e1055 + (((vec3<f32>(0.69f, 0.85f, 1.23f) * _e1060) * (0.25f + (0.75f * _e1064))) * (0.55f + (0.35f * _e1070))));
            let _e1075 = cockpit;
            if (_e1075 < 0.5f) {
                {
                    let _e1078 = glow_1;
                    let _e1079 = uv0_1;
                    let _e1080 = engines;
                    let _e1083 = shape_1;
                    let _e1085 = axis_2;
                    let _e1086 = t_6;
                    let _e1088 = px_4;
                    let _e1089 = collector(((_e1079 - _e1080.xy) * _e1083), _e1085, _e1086, 0.85f, _e1088);
                    glow_1 = (_e1078 + _e1089);
                    let _e1091 = glow_1;
                    let _e1092 = uv0_1;
                    let _e1093 = engines;
                    let _e1096 = shape_1;
                    let _e1098 = axis_2;
                    let _e1099 = t_6;
                    let _e1103 = px_4;
                    let _e1104 = collector(((_e1092 - _e1093.zw) * _e1096), _e1098, (_e1099 + 0.77f), 0.85f, _e1103);
                    glow_1 = (_e1091 + _e1104);
                }
            }
            let _e1106 = bg;
            let _e1109 = load;
            let _e1111 = wall;
            bg = (_e1106 * (1f - ((0.18f * _e1109) * _e1111)));
        }
    }
    let _e1115 = surge;
    if (_e1115 > 0.001f) {
        {
            let _e1123 = fieldAxis;
            back_2 = (1f - smoothstep(-0.82f, -0.15f, _e1123.z));
            let _e1128 = p_13;
            let _e1129 = pole;
            let _e1130 = size;
            source = (_e1128 - ((_e1129 * _e1130) * 0.85f));
            let _e1138 = x_5;
            outside = smoothstep(0.53f, 1.24f, _e1138);
            let _e1141 = source;
            let _e1143 = t_6;
            let _e1146 = back_2;
            let _e1147 = px_4;
            let _e1148 = warpAmount;
            let _e1149 = currents(_e1141, 86f, (_e1143 * 0.74f), _e1146, _e1147, _e1148);
            streams = _e1149;
            let _e1151 = streams;
            let _e1152 = source;
            let _e1154 = t_6;
            let _e1157 = back_2;
            let _e1158 = px_4;
            let _e1159 = warpAmount;
            let _e1160 = currents(_e1152, 163f, (_e1154 + 0.68f), _e1157, _e1158, _e1159);
            let _e1161 = surge;
            streams = (_e1151 + ((_e1160 * _e1161) * 0.83f));
            let _e1167 = x_5;
            phaseR = (log(max(0.25f, _e1167)) * 1.56f);
            let _e1175 = a_5;
            let _e1178 = t_6;
            let _e1185 = a_5;
            let _e1188 = t_6;
            curl = ((0.031f * sin(((4f * _e1175) + (1.2f * _e1178)))) + (0.019f * sin(((7f * _e1185) - (0.89f * _e1188)))));
            let _e1195 = phaseR;
            let _e1196 = t_6;
            let _e1200 = curl;
            let _e1203 = glider(((_e1195 - (_e1196 * 0.85f)) + _e1200), 0.44f);
            bow_1 = _e1203;
            let _e1205 = phaseR;
            let _e1207 = t_6;
            let _e1211 = curl;
            let _e1215 = glider(((_e1205 - (1.42f * _e1207)) - (0.5f * _e1211)), 0.27f);
            wake = _e1215;
            let _e1220 = a_5;
            let _e1223 = t_6;
            let _e1227 = sq(cos(((2f * _e1220) + (0.38f * _e1223))));
            lobes = (0.27f + (0.73f * _e1227));
            let _e1231 = front;
            let _e1232 = achromat(_e1231);
            let _e1237 = warpAmount;
            contour = mix(_e1232, vec3<f32>(0.19f, 0.53f, 1.26f), vec3((_e1237 * 0.86f)));
            let _e1245 = x_5;
            attenuation = exp((-1.55f * abs((_e1245 - 1.05f))));
            let _e1252 = glow_1;
            let _e1253 = surge;
            let _e1254 = contour;
            let _e1256 = lobes;
            let _e1258 = attenuation;
            let _e1261 = bow_1;
            let _e1264 = surge;
            let _e1266 = wake;
            let _e1270 = shell;
            glow_1 = (_e1252 + ((((_e1253 * _e1254) * _e1256) * _e1258) * (((0.18f * _e1261) + ((0.13f * _e1264) * _e1266)) + (0.043f * _e1270))));
            let _e1275 = glow_1;
            let _e1276 = surge;
            let _e1277 = streams;
            let _e1279 = outside;
            let _e1283 = guard;
            glow_1 = (_e1275 + (((_e1276 * _e1277) * _e1279) * (1.15f + (0.36f * _e1283))));
        }
    }
    let _e1288 = bg;
    let _e1289 = glow_1;
    let _e1290 = load;
    let _e1292 = focused;
    let _e1296 = guard;
    radiance = (_e1288 + (((_e1289 * _e1290) * _e1292) * (0.58f + (0.42f * _e1296))));
    let _e1302 = live;
    if !(_e1302) {
        {
            let _e1304 = phase_2;
            let _e1309 = sq(((_e1304 - 0.554f) * 18.5f));
            flash = exp(-(_e1309));
            let _e1313 = warp_2;
            if _e1313 {
                local_6 = vec3<f32>(0.46f, 0.69f, 1.35f);
            } else {
                local_6 = vec3<f32>(0.46f, 1.09f, 1.28f);
            }
            let _e1323 = local_6;
            star = _e1323;
            let _e1325 = p_13;
            let _e1332 = p_13;
            let _e1340 = p_13;
            rays = ((exp((-(abs(_e1325.y)) * 118f)) * exp((-(abs(_e1332.x)) * 2.1f))) + (exp((-(length(_e1340)) * 17f)) * 1.8f));
            let _e1350 = radiance;
            let _e1351 = star;
            let _e1352 = flash;
            let _e1356 = rays;
            let _e1360 = p_13;
            radiance = (_e1350 + ((_e1351 * _e1352) * ((0.12f + (1.34f * _e1356)) + (0.33f * exp((-(length(_e1360)) * 2.7f))))));
        }
    }
    let _e1370 = radiance;
    let _e1371 = pv_fragCoord;
    let _e1373 = hash(_e1371.xy);
    return (_e1370 + vec3(((_e1373 - 0.5f) / 320f)));
}

fn pv_main() {
    var shape_2: vec2<f32>;
    var crossed_2: bool;
    var grand: f32;
    var amber_2: f32;
    var k: f32;
    var base: vec3<f32>;
    var sky: vec3<f32>;
    var center_3: vec2<f32>;
    var p_14: vec2<f32>;
    var r_2: f32;
    var dir_1: vec2<f32>;
    var angle: f32;
    var side: vec2<f32>;
    var extent_1: f32;
    var grow: f32;
    var surge_1: f32;
    var radius_1: f32;
    var sec: f32;
    var energy_3: f32;
    var pressure: f32;
    var lens_1: f32;
    var fold: f32;
    var difference: f32;
    var d: f32;
    var width_2: f32;
    var micro: f32;
    var caustic: f32;
    var refraction: f32;
    var k_1: f32;
    var offset: vec2<f32>;
    var base_1: vec3<f32>;
    var magnification: f32;
    var portalUV: vec2<f32>;
    var through: vec3<f32>;
    var from_: vec3<f32>;
    var coord: vec2<f32>;
    var foam: f32;
    var broad: f32;
    var thread: f32;
    var ridges: f32;
    var veil: f32;
    var fringe: f32;
    var fire: f32;
    var shapeA: f32;
    var tone: vec3<f32>;
    var heat: vec3<f32>;
    var cut: f32;
    var outer: f32;
    var inner_1: f32;
    var speck: f32;
    var arc_1: f32;
    var electric: vec3<f32>;
    var spark_1: f32;
    var echo_1: f32;
    var comoving: f32;
    var wake_1: f32;
    var curve: vec2<f32>;
    var crinkle: f32;
    var path_3: f32;
    var halo_1: f32;
    var trace_1: f32;
    var glow_2: f32;
    var sheet: f32;
    var tint_2: vec3<f32>;

    let _e44 = aspect;
    let _e47 = aspect;
    shape_2 = (vec2<f32>(_e44, 1f) / vec2(min(_e47, 1f)));
    let _e53 = phase_2;
    crossed_2 = (_e53 >= 0.554f);
    let _e58 = prism;
    grand = min(1f, _e58);
    let _e61 = prism;
    amber_2 = clamp((_e61 - 1f), 0f, 1f);
    let _e68 = soften;
    if (_e68 > 0.5f) {
        {
            let _e73 = phase_2;
            k = smoothstep(0.22f, 0.554f, _e73);
            let _e76 = uv0_1;
            let _e77 = imageUV(_e76);
            let _e78 = textureSample(pv_destination_texture, pv_destination_sampler, _e77);
            base = _e78.xyz;
            let _e81 = crossed_2;
            if !(_e81) {
                let _e83 = uv0_1;
                let _e84 = imageUV(_e83);
                let _e85 = textureSample(pv_departure_texture, pv_departure_sampler, _e84);
                let _e87 = base;
                let _e88 = k;
                base = mix(_e85.xyz, _e87, vec3(_e88));
            }
            let _e91 = base;
            let _e96 = phase_2;
            let _e101 = sq(((_e96 - 0.554f) * 7f));
            let _e105 = (_e91 + (vec3<f32>(0.044f, 0.075f, 0.097f) * exp(-(_e101))));
            pv_fragColor = vec4<f32>(_e105.x, _e105.y, _e105.z, 1f);
            return;
        }
    }
    let _e111 = prism;
    if (_e111 > 2.5f) {
        {
            let _e114 = shape_2;
            let _e115 = crossed_2;
            let _e116 = fieldSky(_e114, _e115);
            sky = _e116;
            let _e118 = sky;
            let _e123 = clamp(_e118, vec3(0f), vec3(4.2f));
            pv_fragColor = vec4<f32>(_e123.x, _e123.y, _e123.z, 1f);
            return;
        }
    }
    let _e133 = cockpit;
    let _e138 = cockpit;
    let _e142 = shape_2;
    let _e147 = phase_2;
    center_3 = (vec2(0.5f) + ((vec2<f32>((0.124f * (1f - _e133)), (0.124f - (0.055f * _e138))) / _e142) * (1f - smoothstep(0.31f, 0.548f, _e147))));
    let _e153 = uv0_1;
    let _e154 = center_3;
    let _e156 = shape_2;
    p_14 = ((_e153 - _e154) * _e156);
    let _e159 = p_14;
    r_2 = length(_e159);
    let _e162 = p_14;
    let _e164 = r_2;
    dir_1 = (_e162 / vec2(max(0.0001f, _e164)));
    let _e169 = p_14;
    let _e171 = p_14;
    angle = atan2(_e169.y, (_e171.x + 0.0000001f));
    let _e177 = dir_1;
    let _e180 = dir_1;
    side = vec2<f32>(-(_e177.y), _e180.x);
    let _e184 = shape_2;
    extent_1 = (length(_e184) * 0.53f);
    let _e191 = phase_2;
    grow = smoothstep(0.025f, 0.305f, _e191);
    let _e196 = phase_2;
    surge_1 = smoothstep(0.345f, 0.552f, _e196);
    let _e199 = surge_1;
    let _e200 = surge_1;
    surge_1 = (_e199 * _e200);
    let _e204 = grow;
    let _e210 = phase_2;
    let _e214 = extent_1;
    let _e217 = surge_1;
    radius_1 = mix(((0.018f + (0.242f * _e204)) + (0.093f * smoothstep(0.228f, 0.43f, _e210))), (_e214 + 0.26f), _e217);
    let _e220 = crossed_2;
    if _e220 {
        let _e221 = extent_1;
        radius_1 = (_e221 + 0.26f);
    }
    let _e224 = phase_2;
    sec = (_e224 * 3.45f);
    let _e230 = phase_2;
    let _e235 = phase_2;
    energy_3 = (smoothstep(0f, 0.154f, _e230) * (1f - smoothstep(0.504f, 0.575f, _e235)));
    let _e240 = dir_1;
    let _e243 = sec;
    let _e246 = sec;
    let _e252 = smoke(((_e240 * 5.7f) + vec2<f32>((_e243 * 1.3f), (-(_e246) * 2.9f))));
    pressure = _e252;
    let _e254 = dir_1;
    let _e257 = sec;
    let _e260 = sec;
    let _e267 = pressure;
    let _e271 = smoke((((_e254 * 16.8f) + vec2<f32>((_e257 * 1.8f), (-(_e260) * 5.3f))) + vec2((4.3f * _e267))));
    lens_1 = _e271;
    let _e273 = pressure;
    let _e278 = lens_1;
    fold = (((_e273 - 0.53f) * 0.027f) + ((_e278 - 0.5f) * 0.01f));
    let _e285 = r_2;
    let _e286 = radius_1;
    let _e288 = fold;
    let _e289 = energy_3;
    difference = ((_e285 - _e286) + (_e288 * _e289));
    let _e293 = difference;
    d = abs(_e293);
    let _e297 = shortSide;
    width_2 = max((1.28f / _e297), 0.00117f);
    let _e304 = shortSide;
    micro = smoothstep(360f, 1070f, _e304);
    let _e307 = d;
    caustic = exp((-(_e307) * 28f));
    let _e313 = d;
    let _e318 = energy_3;
    refraction = (exp((-(_e313) * 10f)) * _e318);
    let _e324 = width_2;
    let _e326 = width_2;
    let _e327 = difference;
    k_1 = (1f - smoothstep((-2f * _e324), _e326, _e327));
    let _e331 = dir_1;
    let _e334 = lens_1;
    let _e339 = refraction;
    let _e345 = surge_1;
    offset = (((_e331 * (0.054f + (0.029f * _e334))) * pow(max(0f, _e339), 0.78f)) * (1f - (_e345 * 0.72f)));
    let _e351 = offset;
    let _e352 = side;
    let _e354 = refraction;
    let _e356 = pressure;
    offset = (_e351 + (_e352 * ((0.018f * _e354) * (_e356 - 0.33f))));
    let _e363 = crossed_2;
    if !(_e363) {
        {
            let _e367 = grand;
            let _e371 = grow;
            let _e376 = phase_2;
            magnification = (1f + (((0.105f + (_e367 * 0.48f)) * _e371) * (1f - smoothstep(0.33f, 0.55f, _e376))));
            let _e383 = uv0_1;
            let _e384 = center_3;
            let _e386 = magnification;
            let _e390 = offset;
            let _e391 = shape_2;
            portalUV = ((vec2(0.5f) + ((_e383 - _e384) * _e386)) + (_e390 / _e391));
            let _e397 = portalUV;
            let _e399 = refraction;
            let _e401 = chromatic(pv_destination_texture, pv_destination_sampler, vec2(0.5f), _e397, (0.032f * _e399));
            through = _e401;
            let _e403 = center_3;
            let _e404 = uv0_1;
            let _e405 = offset;
            let _e406 = shape_2;
            let _e410 = refraction;
            let _e412 = chromatic(pv_departure_texture, pv_departure_sampler, _e403, (_e404 - (_e405 / _e406)), (0.035f * _e410));
            from_ = _e412;
            let _e414 = from_;
            let _e415 = through;
            let _e416 = k_1;
            let _e417 = grow;
            base_1 = mix(_e414, _e415, vec3((_e416 * _e417)));
            let _e421 = dir_1;
            let _e423 = difference;
            let _e428 = sec;
            let _e431 = sec;
            coord = ((_e421 * (9f + (_e423 * 26f))) + vec2<f32>((_e428 * 2f), (-(_e431) * 1.6f)));
            let _e438 = coord;
            let _e439 = pressure;
            let _e442 = difference;
            let _e447 = smoke((_e438 + vec2<f32>((_e439 * 4f), (_e442 * 57f))));
            foam = _e447;
            let _e449 = coord;
            let _e452 = lens_1;
            let _e455 = difference;
            let _e460 = smoke(((_e449 * 2.9f) + vec2<f32>((_e452 * 6f), (_e455 * 91f))));
            broad = _e460;
            let _e462 = broad;
            let _e463 = coord;
            let _e465 = micro;
            let _e470 = foam;
            let _e473 = difference;
            let _e475 = micro;
            let _e482 = smoke(((_e463 * (5f + (_e465 * 5f))) + vec2<f32>((_e470 * 7f), (_e473 * (198f + (_e475 * 218f))))));
            let _e485 = micro;
            thread = mix(_e462, _e482, (0.5f + (0.5f * _e485)));
            let _e490 = difference;
            let _e492 = foam;
            let _e499 = micro;
            let _e502 = lens_1;
            ridges = pow(abs(sin((((_e490 + (0.015f * (_e492 - 0.5f))) * mix(121f, 210f, _e499)) + (_e502 * 3.6f)))), 4f);
            let _e513 = foam;
            let _e516 = broad;
            let _e520 = thread;
            veil = smoothstep(0.29f, 0.83f, (((_e513 * 0.58f) + (_e516 * 0.34f)) + (_e520 * 0.2f)));
            let _e526 = d;
            let _e533 = veil;
            let _e535 = veil;
            let _e541 = ridges;
            fringe = ((exp((-(_e526) * 21f)) * (0.25f + ((1.93f * _e533) * _e535))) * (0.41f + (0.62f * _e541)));
            let _e546 = difference;
            let _e548 = foam;
            let _e560 = broad;
            let _e562 = broad;
            fire = (exp((-(abs((_e546 - (0.016f * (_e548 - 0.4f))))) * 88f)) * (0.16f + ((1.47f * _e560) * _e562)));
            let _e567 = pressure;
            let _e570 = angle;
            let _e572 = sec;
            let _e580 = side;
            shapeA = ((_e567 + (0.19f * sin(((3f * _e570) + (_e572 * 0.9f))))) + (0.21f * _e580.y));
            let _e595 = shapeA;
            tone = mix(vec3<f32>(0.26f, 0.22f, 0.93f), vec3<f32>(0.099f, 0.765f, 1.18f), vec3(smoothstep(0.13f, 0.75f, _e595)));
            let _e600 = tone;
            let _e607 = shapeA;
            heat = mix(_e600, vec3<f32>(1f, 0.44f, 0.2f), vec3(smoothstep(0.79f, 0.99f, _e607)));
            let _e612 = heat;
            let _e623 = shapeA;
            let _e627 = amber_2;
            heat = mix(_e612, mix(vec3<f32>(1f, 0.4f, 0.15f), vec3<f32>(1f, 0.85f, 0.4f), vec3(smoothstep(0.14f, 0.83f, _e623))), vec3(_e627));
            let _e630 = d;
            let _e632 = width_2;
            cut = exp((-(_e630) / (_e632 * 1.05f)));
            let _e638 = difference;
            let _e640 = pressure;
            outer = exp((-(abs((_e638 - (0.017f * _e640)))) * 271f));
            let _e649 = difference;
            let _e651 = foam;
            inner_1 = exp((-(abs((_e649 + (0.023f * _e651)))) * 302f));
            let _e660 = dir_1;
            let _e663 = difference;
            let _e666 = sec;
            let _e671 = value(((_e660 * 104f) + vec2<f32>((_e663 * 226f), (_e666 * 9f))));
            speck = pow(_e671, 10f);
            let _e675 = dir_1;
            let _e678 = sec;
            let _e684 = value(((_e675 * 61f) + vec2<f32>((_e678 * 0.51f), 0f)));
            let _e687 = d;
            arc_1 = (pow(_e684, 4f) * exp((-(_e687) * 13f)));
            let _e694 = heat;
            let _e696 = refraction;
            let _e699 = fringe;
            let _e702 = fire;
            let _e704 = outer;
            let _e708 = inner_1;
            let _e712 = speck;
            let _e713 = caustic;
            let _e718 = arc_1;
            electric = (_e694 * (((((((0.16f * _e696) + (0.46f * _e699)) + _e702) + (_e704 * 0.64f)) + (_e708 * 0.48f)) + ((_e712 * _e713) * 3.2f)) + (_e718 * 0.16f)));
            let _e724 = electric;
            let _e729 = cut;
            let _e733 = refraction;
            let _e737 = fire;
            electric = (_e724 + (vec3<f32>(0.84f, 0.99f, 1f) * (((_e729 * 1.72f) + (0.12f * _e733)) + (0.53f * _e737))));
            let _e742 = base_1;
            let _e745 = refraction;
            base_1 = (_e742 * (1f - (0.32f * _e745)));
            let _e749 = base_1;
            let _e750 = energy_3;
            let _e751 = electric;
            base_1 = (_e749 + (_e750 * _e751));
            let _e754 = prism;
            let _e757 = d;
            if ((_e754 > 0.5f) && (_e757 < 0.48f)) {
                {
                    let _e761 = base_1;
                    let _e762 = radius_1;
                    let _e763 = difference;
                    let _e764 = angle;
                    let _e765 = dir_1;
                    let _e766 = sec;
                    let _e767 = width_2;
                    let _e768 = energy_3;
                    let _e769 = amber_2;
                    let _e770 = membrane(_e762, _e763, _e764, _e765, _e766, _e767, _e768, _e769);
                    let _e774 = d;
                    base_1 = (_e761 + (_e770 * (1f - smoothstep(0.4f, 0.48f, _e774))));
                    let _e779 = p_14;
                    let _e786 = p_14;
                    let _e794 = energy_3;
                    let _e796 = grow;
                    spark_1 = (((exp((-(abs(_e779.y)) * 155f)) * exp((-(abs(_e786.x)) * 2.65f))) * _e794) * _e796);
                    let _e799 = base_1;
                    let _e808 = amber_2;
                    let _e811 = spark_1;
                    base_1 = (_e799 + ((mix(vec3<f32>(0.07f, 0.3f, 0.56f), vec3<f32>(0.69f, 0.31f, 0.06f), vec3(_e808)) * _e811) * 0.62f));
                }
            }
        }
    } else {
        {
            let _e816 = phase_2;
            echo_1 = ((_e816 - 0.554f) / 0.446f);
            let _e824 = extent_1;
            let _e829 = echo_1;
            comoving = (-0.12f + ((_e824 * 1.35f) * (1f - pow((1f - _e829), 2.1f))));
            let _e837 = r_2;
            let _e838 = comoving;
            let _e842 = sq(((_e837 - _e838) * 8f));
            wake_1 = exp(-(_e842));
            let _e846 = dir_1;
            let _e848 = wake_1;
            let _e856 = echo_1;
            curve = ((_e846 * ((0.034f * _e848) + 0.048f)) * (1f - smoothstep(0f, 0.77f, _e856)));
            let _e863 = uv0_1;
            let _e864 = curve;
            let _e865 = shape_2;
            let _e869 = wake_1;
            let _e874 = echo_1;
            let _e877 = chromatic(pv_destination_texture, pv_destination_sampler, vec2(0.5f), (_e863 + (_e864 / _e865)), (((0.062f * _e869) + 0.018f) * (1f - _e874)));
            base_1 = _e877;
            let _e878 = base_1;
            let _e887 = amber_2;
            let _e890 = wake_1;
            let _e893 = echo_1;
            base_1 = (_e878 + ((mix(vec3<f32>(0.031f, 0.153f, 0.235f), vec3<f32>(0.22f, 0.105f, 0.032f), vec3(_e887)) * _e890) * (1f - _e893)));
            let _e897 = prism;
            if (_e897 > 0.5f) {
                {
                    let _e902 = angle;
                    let _e904 = sec;
                    let _e912 = angle;
                    let _e914 = sec;
                    crinkle = ((0.039f * sin(((3f * _e902) + (_e904 * 0.74f)))) + (0.014f * sin(((7f * _e912) - (_e914 * 1.72f)))));
                    let _e922 = r_2;
                    let _e923 = comoving;
                    let _e925 = crinkle;
                    path_3 = ((_e922 - _e923) + _e925);
                    let _e928 = path_3;
                    let _e936 = path_3;
                    halo_1 = ((exp((-(abs(_e928)) * 27f)) * 0.175f) + (exp((-(abs(_e936)) * 228f)) * 0.091f));
                    let _e946 = path_3;
                    let _e951 = angle;
                    let _e953 = sec;
                    trace_1 = (exp((-(abs(((_e946 + 0.067f) + (0.043f * cos(((3f * _e951) - _e953)))))) * 49f)) * 0.138f);
                    let _e968 = angle;
                    let _e971 = sec;
                    let _e976 = sq(cos(((_e968 * 2f) + (_e971 * 0.29f))));
                    glow_2 = (0.38f + (0.61f * _e976));
                    let _e980 = base_1;
                    let _e989 = amber_2;
                    let _e992 = halo_1;
                    let _e993 = trace_1;
                    let _e996 = glow_2;
                    let _e999 = echo_1;
                    base_1 = (_e980 + (((mix(vec3<f32>(0.23f, 0.72f, 1f), vec3<f32>(1f, 0.48f, 0.21f), vec3(_e989)) * (_e992 + _e993)) * _e996) * (1f - _e999)));
                }
            }
        }
    }
    let _e1003 = phase_2;
    let _e1008 = sq(((_e1003 - 0.551f) * 15.7f));
    sheet = exp(-(_e1008));
    let _e1019 = phase_2;
    tint_2 = (vec3<f32>(0.285f, 0.53f, 0.66f) * (1f - smoothstep(0.535f, 0.72f, _e1019)));
    let _e1024 = base_1;
    let _e1033 = amber_2;
    let _e1036 = sheet;
    base_1 = mix(_e1024, mix(vec3<f32>(0.78f, 0.93f, 1f), vec3<f32>(1f, 0.84f, 0.65f), vec3(_e1033)), vec3((_e1036 * 0.62f)));
    let _e1041 = base_1;
    let _e1042 = tint_2;
    let _e1043 = sheet;
    let _e1046 = r_2;
    base_1 = (_e1041 + ((_e1042 * _e1043) * (0.58f - (_e1046 * 0.32f))));
    let _e1052 = base_1;
    let _e1053 = pv_fragCoord;
    let _e1055 = hash(_e1053.xy);
    base_1 = (_e1052 + vec3(((_e1055 - 0.5f) / 256f)));
    let _e1062 = base_1;
    let _e1065 = grand;
    let _e1071 = clamp(_e1062, vec3(0f), vec3((1f + (_e1065 * 1.65f))));
    pv_fragColor = vec4<f32>(_e1071.x, _e1071.y, _e1071.z, 1f);
    return;
}

fn main_1() {
    let _e44 = pv_uniforms;
    phase_2 = _e44.pv_phase;
    let _e46 = pv_uniforms;
    cruising = _e46.pv_cruising;
    let _e48 = pv_uniforms;
    sphere = _e48.pv_sphere;
    let _e50 = pv_uniforms;
    fieldAxis = _e50.pv_fieldAxis;
    let _e52 = pv_uniforms;
    engines = _e52.pv_engines;
    let _e54 = pv_uniforms;
    prism = _e54.pv_prism;
    let _e56 = pv_uniforms;
    aspect = _e56.pv_aspect;
    let _e58 = pv_uniforms;
    soften = _e58.pv_soften;
    let _e60 = pv_uniforms;
    cockpit = _e60.pv_cockpit;
    let _e62 = pv_uniforms;
    shortSide = _e62.pv_shortSide;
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
fn main(@location(0) uv0_: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uv0_1 = uv0_;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e70 = pv_fragColor;
    return FragmentOutput(_e70);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`phase`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`cruising`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`sphere`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`fieldAxis`,type:`vec4`,count:1,array:!1,offset:32,stride:16,columns:1,rows:4,kind:`float`},{name:`engines`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`prism`,type:`float`,count:1,array:!1,offset:64,stride:4,columns:1,rows:1,kind:`float`},{name:`aspect`,type:`float`,count:1,array:!1,offset:68,stride:4,columns:1,rows:1,kind:`float`},{name:`soften`,type:`float`,count:1,array:!1,offset:72,stride:4,columns:1,rows:1,kind:`float`},{name:`cockpit`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`shortSide`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:88,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:96,textures:[{name:`departure`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`destination`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`grain`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};