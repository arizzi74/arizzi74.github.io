var e={label:`imperial-front`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_eye: vec3<f32>,
    pv_toSun: vec3<f32>,
    pv_conditions: vec4<f32>,
    pv_front: vec4<f32>,
    pv_cameraClip: vec4<f32>,
    pv_transport: vec2<f32>,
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

    let _e33 = position_1;
    let _e35 = uClip;
    let _e38 = uClip;
    p = ((_e33.xy * _e35.zw) + _e38.xy);
    let _e42 = p;
    vScreen = _e42;
    let _e43 = uLook;
    let _e44 = uRight;
    let _e45 = p;
    let _e48 = uSize;
    let _e52 = uUp;
    let _e53 = p;
    let _e56 = uSize;
    vRay = ((_e43 + ((_e44 * _e45.x) * _e48.x)) + ((_e52 * _e53.y) * _e56.y));
    let _e61 = p;
    gl_Position = vec4<f32>(_e61.x, _e61.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    uRight = _e34.pv_uRight;
    let _e36 = pv_uniforms;
    uUp = _e36.pv_uUp;
    let _e38 = pv_uniforms;
    uLook = _e38.pv_uLook;
    let _e40 = pv_uniforms;
    uSize = _e40.pv_uSize;
    let _e42 = pv_uniforms;
    uClip = _e42.pv_uClip;
    pv_main();
    let _e45 = gl_Position;
    let _e47 = gl_Position;
    gl_Position.z = ((_e45.z + _e47.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e44 = vRay;
    let _e46 = vScreen;
    let _e48 = gl_Position;
    return VertexOutput(_e44, _e46, _e48);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_eye: vec3<f32>,
    pv_toSun: vec3<f32>,
    pv_conditions: vec4<f32>,
    pv_front: vec4<f32>,
    pv_cameraClip: vec4<f32>,
    pv_transport: vec2<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
    @builtin(frag_depth) gl_FragDepth: f32,
}

const flow: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));

var<private> eye: vec3<f32>;
var<private> toSun: vec3<f32>;
var<private> conditions: vec4<f32>;
var<private> front: vec4<f32>;
var<private> cameraClip: vec4<f32>;
var<private> transport: vec2<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragDepth: f32;
var<private> gl_FragCoord_1: vec4<f32>;

fn noise3_(p: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;
    var f: vec3<f32>;
    var cell: vec3<f32>;
    var a: vec2<f32>;

    p_1 = p;
    let _e41 = p_1;
    f = fract(_e41);
    let _e44 = p_1;
    cell = floor(_e44);
    let _e47 = f;
    let _e48 = f;
    let _e52 = f;
    f = ((_e47 * _e48) * (vec3(3f) - (2f * _e52)));
    let _e57 = cell;
    let _e59 = f;
    let _e65 = cell;
    a = ((_e57.xy + _e59.xy) + (vec2<f32>(37f, 17f) * _e65.z));
    let _e70 = a;
    let _e78 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e70 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e80 = a;
    let _e89 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e80 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e91 = f;
    return mix(_e78.x, _e89.x, _e91.z);
}

fn channel(y: f32, seed: f32) -> f32 {
    var y_1: f32;
    var seed_1: f32;
    var p_2: vec3<f32>;

    y_1 = y;
    seed_1 = seed;
    let _e43 = y_1;
    let _e46 = seed_1;
    p_2 = vec3<f32>((_e43 * 0.002f), _e46, 0.89f);
    let _e50 = p_2;
    let _e51 = noise3_(_e50);
    let _e56 = p_2;
    let _e59 = noise3_((_e56 * 2.7f));
    let _e65 = p_2;
    let _e68 = noise3_((_e65 * 7.9f));
    let _e74 = p_2;
    let _e77 = noise3_((_e74 * 22f));
    return (((((_e51 - 0.5f) * 336f) + ((_e59 - 0.5f) * 154f)) + ((_e68 - 0.5f) * 64f)) + ((_e77 - 0.5f) * 23f));
}

fn arc(p_3: vec3<f32>) -> f32 {
    var p_4: vec3<f32>;
    var y_2: f32;
    var x: f32;
    var trunk: f32;
    var h: f32;
    var fork: f32;
    var split: f32;
    var filament: f32;

    p_4 = p_3;
    let _e41 = p_4;
    y_2 = _e41.y;
    let _e44 = p_4;
    let _e46 = transport;
    let _e49 = conditions;
    x = ((_e44.x - _e46.y) - _e49.x);
    let _e53 = x;
    let _e54 = y_2;
    let _e56 = channel(_e54, 11.8f);
    trunk = (_e53 - _e56);
    let _e59 = y_2;
    h = clamp((_e59 / 2310f), 0f, 1f);
    let _e66 = trunk;
    let _e70 = y_2;
    let _e75 = y_2;
    let _e79 = y_2;
    let _e81 = channel(_e79, 14.2f);
    fork = (_e66 + ((1f - smoothstep(1004f, 1860f, _e70)) * ((0.36f * (1860f - _e75)) + (0.59f * _e81))));
    let _e87 = trunk;
    let _e91 = y_2;
    let _e96 = y_2;
    let _e100 = y_2;
    let _e102 = channel(_e100, 71.8f);
    split = (_e87 - ((1f - smoothstep(516f, 980f, _e91)) * ((0.49f * (980f - _e96)) + (0.37f * _e102))));
    let _e108 = trunk;
    let _e115 = fork;
    let _e124 = split;
    filament = ((exp((-(abs(_e108)) * 0.071f)) + (0.39f * exp((-(abs(_e115)) * 0.131f)))) + (0.24f * exp((-(abs(_e124)) * 0.09f))));
    let _e134 = trunk;
    let _e142 = filament;
    let _e147 = h;
    return (((0.91f * exp((-(abs(_e134)) * 0.00146f))) + (0.94f * _e142)) * (0.43f + (0.62f * _e147)));
}

fn plume(p_5: vec3<f32>) -> f32 {
    var p_6: vec3<f32>;
    var t: f32;
    var h_1: f32;
    var q: vec3<f32>;
    var billow: f32;
    var folds: f32;
    var fracture: f32;
    var grit: f32 = 0.5f;

    p_6 = p_5;
    let _e41 = transport;
    t = _e41.x;
    let _e45 = p_6;
    h_1 = max(0f, (_e45.y * 0.00032f));
    let _e51 = p_6;
    let _e54 = t;
    let _e57 = t;
    let _e61 = t;
    q = ((_e51 * 0.00128f) + vec3<f32>((_e54 * 0.013f), (-(_e57) * 0.073f), (_e61 * 0.027f)));
    let _e67 = q;
    let _e70 = h_1;
    let _e71 = h_1;
    let _e75 = h_1;
    let _e76 = h_1;
    let _e81 = noise3_((_e67 + (3.1f * vec3<f32>(0f, (_e70 * (_e71 - 0.52f)), (_e75 * _e76)))));
    billow = _e81;
    let _e83 = q;
    let _e86 = billow;
    q = (flow * ((_e83 * 2.08f) + vec3((_e86 * 0.51f))));
    let _e92 = q;
    let _e97 = t;
    let _e102 = noise3_((_e92 - ((vec3<f32>(0.18f, 0.92f, 0.16f) * _e97) * 0.091f)));
    folds = _e102;
    let _e104 = q;
    let _e107 = folds;
    q = (flow * ((_e104 * 2.23f) + vec3((_e107 * 0.64f))));
    let _e113 = q;
    let _e119 = t;
    let _e124 = noise3_((_e113 + ((vec3<f32>(0.36f, 0.1f, -0.28f) * _e119) * 0.21f)));
    fracture = _e124;
    let _e128 = cameraClip;
    if (_e128.w > 0.5f) {
        let _e167 = q;
        let _e169 = noise3_((mat3x3<f32>(vec3<f32>(0f, 2.272f, 1.704f), vec3<f32>(-2.272f, 1.0224f, -1.3632f), vec3<f32>(-1.704f, -1.3632f, 1.8175999f)) * _e167));
        let _e173 = q;
        let _e176 = fracture;
        let _e180 = noise3_(((6.91f * _e173) + vec3((2.7f * _e176))));
        grit = ((0.73f * _e169) + (0.27f * _e180));
    }
    let _e183 = billow;
    let _e187 = folds;
    let _e191 = fracture;
    let _e195 = grit;
    return ((((_e183 * 0.448f) + (0.267f * _e187)) + (0.177f * _e191)) + (0.108f * _e195));
}

fn dust(p_7: vec3<f32>, detail: f32) -> f32 {
    var p_8: vec3<f32>;
    var detail_1: f32;
    var h_2: f32;
    var roll: f32;
    var head: f32;
    var tail: f32;
    var roof: f32;
    var top: f32;
    var base: f32;
    var back: f32;
    var knots: f32;
    var body: f32;
    var skirt: f32;

    p_8 = p_7;
    detail_1 = detail;
    let _e44 = p_8;
    let _e46 = front;
    h_2 = max(0f, (_e44.y / _e46.w));
    let _e52 = h_2;
    roll = (1f - (abs((_e52 - 0.45f)) * 1.8f));
    let _e62 = roll;
    let _e66 = h_2;
    let _e68 = h_2;
    let _e71 = detail_1;
    head = (((180f + (310f * _e62)) - ((1170f * _e66) * _e68)) + ((_e71 - 0.54f) * 1950f));
    let _e78 = front;
    let _e82 = h_2;
    let _e86 = detail_1;
    tail = ((-(_e78.z) + (910f * _e82)) + (495f * (_e86 - 0.5f)));
    let _e95 = detail_1;
    let _e99 = h_2;
    roof = smoothstep(0.04f, 0.31f, ((0.397f + (_e95 * 1.13f)) - _e99));
    let _e106 = h_2;
    top = (1f - smoothstep(0.75f, 1.1f, _e106));
    let _e114 = p_8;
    let _e116 = head;
    base = (1f - smoothstep(-230f, 105f, (_e114.z - _e116)));
    let _e121 = tail;
    let _e124 = tail;
    let _e127 = p_8;
    back = smoothstep((_e121 - 475f), (_e124 + 80f), _e127.z);
    let _e133 = detail_1;
    knots = smoothstep(0.285f, 0.73f, _e133);
    let _e136 = base;
    let _e137 = back;
    let _e139 = roof;
    let _e141 = top;
    let _e146 = p_8;
    body = ((((_e136 * _e137) * _e139) * _e141) * smoothstep(-175f, 90f, _e146.y));
    let _e154 = p_8;
    let _e158 = front;
    let _e162 = p_8;
    let _e169 = p_8;
    skirt = (((1f - smoothstep(41f, 516f, _e154.y)) * smoothstep(-(_e158.z), 50f, _e162.z)) * (1f - smoothstep(250f, 990f, _e169.z)));
    let _e175 = body;
    let _e177 = knots;
    let _e182 = skirt;
    let _e183 = knots;
    return ((_e175 * (0.23f + (_e177 * 1.4f))) + ((_e182 * _e183) * 0.43f));
}

fn interval(at: f32, rate: f32, a_1: f32, b: f32) -> vec2<f32> {
    var at_1: f32;
    var rate_1: f32;
    var a_2: f32;
    var b_1: f32;
    var local: f32;
    var inv: f32;
    var t_1: vec2<f32>;

    at_1 = at;
    rate_1 = rate;
    a_2 = a_1;
    b_1 = b;
    let _e48 = rate_1;
    if (_e48 < 0f) {
        let _e53 = rate_1;
        local = min(-0.0001f, _e53);
    } else {
        let _e56 = rate_1;
        local = max(0.0001f, _e56);
    }
    let _e59 = local;
    inv = (1f / _e59);
    let _e62 = a_2;
    let _e63 = b_1;
    let _e65 = at_1;
    let _e68 = inv;
    t_1 = ((vec2<f32>(_e62, _e63) - vec2(_e65)) * _e68);
    let _e71 = t_1;
    let _e73 = t_1;
    let _e76 = t_1;
    let _e78 = t_1;
    return vec2<f32>(min(_e71.x, _e73.y), max(_e76.x, _e78.y));
}

fn pv_main() {
    var rd: vec3<f32>;
    var start: vec3<f32>;
    var march: vec3<f32>;
    var z: vec2<f32>;
    var y_3: vec2<f32>;
    var enter: f32;
    var leave: f32;
    var steps: f32;
    var grain: f32;
    var spacing: f32;
    var t_2: f32;
    var transmission: f32 = 1f;
    var first: f32;
    var radiance: vec3<f32> = vec3(0f);
    var forward: f32;
    var day: vec3<f32>;
    var raySun: vec3<f32>;
    var i: i32 = 0i;
    var p_9: vec3<f32>;
    var turbulence: f32;
    var thick: f32;
    var h_3: f32;
    var q_1: vec3<f32>;
    var shade: f32;
    var sun: f32;
    var scallop: f32;
    var shelf: f32;
    var smoked: vec3<f32>;
    var light: vec3<f32>;
    var extinction: f32;
    var alpha: f32;
    var weight: f32;
    var col: vec3<f32>;
    var aerial: f32;
    var advect: vec3<f32>;
    var whorl: vec3<f32>;
    var nearCloud: f32;
    var shear: f32;
    var dustLight: vec3<f32>;
    var along: f32;
    var distance_: f32;

    let _e39 = vRay_1;
    rd = normalize(_e39);
    let _e42 = eye;
    let _e44 = eye;
    let _e46 = eye;
    let _e48 = front;
    let _e51 = eye;
    let _e53 = front;
    start = vec3<f32>(_e42.x, _e44.y, ((_e46.z - _e48.x) - (_e51.x * _e53.y)));
    let _e59 = rd;
    let _e61 = rd;
    let _e63 = rd;
    let _e65 = rd;
    let _e67 = front;
    march = vec3<f32>(_e59.x, _e61.y, (_e63.z - (_e65.x * _e67.y)));
    let _e73 = start;
    let _e75 = march;
    let _e77 = front;
    let _e83 = interval(_e73.z, _e75.z, (-(_e77.z) - 545f), 1120f);
    z = _e83;
    let _e85 = start;
    let _e87 = march;
    let _e91 = front;
    let _e95 = interval(_e85.y, _e87.y, -120f, (_e91.w * 1.12f));
    y_3 = _e95;
    let _e97 = z;
    let _e99 = y_3;
    enter = max(max(_e97.x, _e99.x), 8f);
    let _e105 = z;
    let _e107 = y_3;
    leave = min(min(_e105.y, _e107.y), 20500f);
    let _e113 = leave;
    let _e114 = enter;
    if (_e113 <= _e114) {
        discard;
    }
    let _e118 = cameraClip;
    steps = mix(13f, 31f, _e118.w);
    let _e125 = pv_fragCoord;
    grain = fract((52.929016f * fract(dot(_e125.xy, vec2<f32>(0.06711056f, 0.00583715f)))));
    let _e135 = leave;
    let _e136 = enter;
    let _e138 = steps;
    spacing = min(((_e135 - _e136) / _e138), 328f);
    let _e143 = enter;
    let _e145 = grain;
    let _e149 = spacing;
    t_2 = (_e143 + ((0.35f + (_e145 * 0.3f)) * _e149));
    let _e155 = z;
    let _e159 = z;
    let _e161 = z;
    let _e167 = enter;
    let _e168 = leave;
    first = clamp((_e155.x + min(980f, (0.31f * (_e159.y - _e161.x)))), _e167, _e168);
    let _e175 = rd;
    let _e176 = toSun;
    forward = pow(max(0f, dot(_e175, _e176)), 8f);
    let _e187 = forward;
    day = (vec3<f32>(1f, 0.693f, 0.327f) * (0.66f + (_e187 * 0.47f)));
    let _e193 = toSun;
    let _e195 = toSun;
    let _e197 = toSun;
    let _e199 = front;
    let _e201 = toSun;
    raySun = vec3<f32>(_e193.x, _e195.y, (_e197.z - (_e199.y * _e201.x)));
    loop {
        let _e209 = i;
        if !((_e209 < 31i)) {
            break;
        }
        {
            let _e216 = i;
            let _e218 = steps;
            let _e220 = t_2;
            let _e221 = leave;
            let _e224 = transmission;
            if (((f32(_e216) >= _e218) || (_e220 > _e221)) || (_e224 < 0.014f)) {
                break;
            }
            let _e228 = start;
            let _e229 = march;
            let _e230 = t_2;
            p_9 = (_e228 + (_e229 * _e230));
            let _e234 = p_9;
            let _e235 = plume(_e234);
            turbulence = _e235;
            let _e237 = p_9;
            let _e238 = turbulence;
            let _e239 = dust(_e237, _e238);
            thick = _e239;
            let _e241 = thick;
            if (_e241 > 0.004f) {
                {
                    let _e244 = p_9;
                    let _e246 = front;
                    h_3 = clamp((_e244.y / _e246.w), 0f, 1f);
                    let _e253 = p_9;
                    let _e254 = raySun;
                    q_1 = (_e253 + (_e254 * 271f));
                    let _e259 = q_1;
                    let _e260 = q_1;
                    let _e263 = transport;
                    let _e267 = transport;
                    let _e272 = transport;
                    let _e278 = noise3_(((_e260 * 0.0013f) + vec3<f32>((_e263.x * 0.013f), (-(_e267.x) * 0.073f), (_e272.x * 0.027f))));
                    let _e279 = dust(_e259, _e278);
                    shade = _e279;
                    let _e281 = shade;
                    sun = exp((-(_e281) * 2.16f));
                    let _e289 = turbulence;
                    scallop = smoothstep(0.18f, 0.92f, _e289);
                    let _e295 = p_9;
                    shelf = smoothstep(-1270f, 250f, _e295.z);
                    let _e308 = shelf;
                    let _e312 = scallop;
                    let _e316 = h_3;
                    smoked = mix(vec3<f32>(0.056f, 0.013f, 0.004f), vec3<f32>(0.39f, 0.115f, 0.024f), vec3(clamp((((0.079f + (_e308 * 0.29f)) + (_e312 * 0.52f)) + (_e316 * 0.29f)), 0f, 1f)));
                    let _e326 = smoked;
                    let _e329 = sun;
                    let _e333 = scallop;
                    let _e337 = day;
                    let _e340 = sun;
                    let _e346 = h_3;
                    let _e350 = scallop;
                    light = ((_e326 * ((0.41f + (0.84f * _e329)) + (0.32f * _e333))) + ((_e337 * (0.027f + (0.48f * _e340))) * ((0.27f + (0.89f * _e346)) + (0.21f * _e350))));
                    let _e356 = conditions;
                    if (_e356.y > 0.009f) {
                        let _e360 = light;
                        let _e361 = conditions;
                        let _e363 = p_9;
                        let _e364 = arc(_e363);
                        light = (_e360 + ((_e361.y * _e364) * vec3<f32>(1.5f, 0.87f, 0.58f)));
                    }
                    let _e375 = thick;
                    let _e377 = spacing;
                    extinction = (1f - exp(((-0.0056f * _e375) * _e377)));
                    let _e382 = radiance;
                    let _e383 = transmission;
                    let _e384 = light;
                    let _e386 = extinction;
                    radiance = (_e382 + ((_e383 * _e384) * _e386));
                    let _e389 = transmission;
                    let _e391 = extinction;
                    transmission = (_e389 * (1f - _e391));
                }
            }
            let _e394 = t_2;
            let _e395 = spacing;
            t_2 = (_e394 + _e395);
        }
        continuing {
            let _e213 = i;
            i = (_e213 + 1i);
        }
    }
    let _e398 = transmission;
    alpha = (1f - _e398);
    let _e401 = alpha;
    if (_e401 < 0.009f) {
        discard;
    }
    let _e404 = conditions;
    let _e409 = first;
    weight = (_e404.w * (1f - smoothstep(13200f, 20200f, _e409)));
    let _e414 = radiance;
    let _e416 = alpha;
    col = (_e414 / vec3(max(0.007f, _e416)));
    let _e422 = first;
    aerial = ((1f - exp((-(_e422) * 0.000057f))) * 0.66f);
    let _e431 = col;
    let _e436 = aerial;
    col = mix(_e431, vec3<f32>(0.93f, 0.73f, 0.47f), vec3(_e436));
    let _e439 = conditions;
    if (_e439.z > 0.001f) {
        {
            let _e448 = transport;
            advect = (vec3<f32>(-12f, 2f, 67f) * _e448.x);
            let _e452 = eye;
            let _e453 = rd;
            let _e457 = advect;
            whorl = (((_e452 + (_e453 * 77f)) - _e457) * vec3<f32>(0.016f, 0.038f, 0.007f));
            let _e465 = whorl;
            let _e468 = plume((_e465 * 638f));
            nearCloud = _e468;
            let _e470 = whorl;
            let _e476 = nearCloud;
            let _e481 = noise3_(((_e470 * vec3<f32>(1.72f, 5.6f, 1.91f)) + vec3((_e476 * 1.82f))));
            shear = _e481;
            let _e493 = nearCloud;
            let _e496 = shear;
            dustLight = mix(vec3<f32>(0.194f, 0.055f, 0.012f), vec3<f32>(0.673f, 0.265f, 0.073f), vec3(smoothstep(0.2f, 0.84f, ((_e493 * 0.62f) + (_e496 * 0.38f)))));
            let _e504 = col;
            let _e505 = dustLight;
            let _e507 = conditions;
            let _e513 = conditions;
            col = mix(_e504, (_e505 * (1f + (_e507.y * 0.86f))), vec3((_e513.z * 0.74f)));
        }
    }
    let _e519 = cameraClip;
    let _e521 = first;
    let _e523 = vRay_1;
    along = max(_e519.x, (_e521 / max(0.01f, length(_e523))));
    let _e529 = along;
    let _e530 = conditions;
    let _e532 = cameraClip;
    distance_ = max(_e529, (_e530.z * _e532.z));
    let _e538 = cameraClip;
    let _e540 = cameraClip;
    let _e542 = cameraClip;
    let _e545 = distance_;
    let _e548 = cameraClip;
    let _e550 = cameraClip;
    gl_FragDepth = ((_e538.y - ((_e540.y * _e542.x) / _e545)) / (_e548.y - _e550.x));
    let _e554 = col;
    let _e555 = alpha;
    let _e556 = weight;
    pv_fragColor = vec4<f32>(_e554.x, _e554.y, _e554.z, (_e555 * _e556));
    return;
}

fn main_1() {
    let _e40 = pv_uniforms;
    eye = _e40.pv_eye;
    let _e42 = pv_uniforms;
    toSun = _e42.pv_toSun;
    let _e44 = pv_uniforms;
    conditions = _e44.pv_conditions;
    let _e46 = pv_uniforms;
    front = _e46.pv_front;
    let _e48 = pv_uniforms;
    cameraClip = _e48.pv_cameraClip;
    let _e50 = pv_uniforms;
    transport = _e50.pv_transport;
    let _e52 = pv_uniforms;
    gpuViewportSize = _e52.pv_gpuViewportSize;
    let _e55 = gl_FragCoord_1;
    let _e57 = gpuViewportSize;
    let _e59 = gl_FragCoord_1;
    let _e62 = gl_FragCoord_1;
    let _e63 = _e62.zw;
    pv_fragCoord = vec4<f32>(_e55.x, (_e57.y - _e59.y), _e63.x, _e63.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e60 = pv_fragColor;
    let _e62 = gl_FragDepth;
    return FragmentOutput(_e60, _e62);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`toSun`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`conditions`,type:`vec4`,count:1,array:!1,offset:112,stride:16,columns:1,rows:4,kind:`float`},{name:`front`,type:`vec4`,count:1,array:!1,offset:128,stride:16,columns:1,rows:4,kind:`float`},{name:`cameraClip`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`transport`,type:`vec2`,count:1,array:!1,offset:160,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:168,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:176,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};