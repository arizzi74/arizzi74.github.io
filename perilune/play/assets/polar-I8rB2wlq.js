var e={label:`polar`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_flatten: f32,
    pv_phase: f32,
    pv_shimmer: f32,
    pv_pixel: f32,
    pv_dipole: vec3<f32>,
    pv_meridian: vec3<f32>,
    pv_east: vec3<f32>,
    pv_northFoot: array<vec4<f32>, 4>,
    pv_southFoot: array<vec4<f32>, 4>,
    pv_shell: vec4<f32>,
    pv_planet: i32,
    pv_steps: i32,
    pv_ringLimits: vec2<f32>,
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

    let _e53 = position_1;
    let _e55 = uClip;
    let _e58 = uClip;
    p = ((_e53.xy * _e55.zw) + _e58.xy);
    let _e62 = p;
    vScreen = _e62;
    let _e63 = uLook;
    let _e64 = uRight;
    let _e65 = p;
    let _e68 = uSize;
    let _e72 = uUp;
    let _e73 = p;
    let _e76 = uSize;
    vRay = ((_e63 + ((_e64 * _e65.x) * _e68.x)) + ((_e72 * _e73.y) * _e76.y));
    let _e81 = p;
    gl_Position = vec4<f32>(_e81.x, _e81.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e54 = pv_uniforms;
    uRight = _e54.pv_uRight;
    let _e56 = pv_uniforms;
    uUp = _e56.pv_uUp;
    let _e58 = pv_uniforms;
    uLook = _e58.pv_uLook;
    let _e60 = pv_uniforms;
    uSize = _e60.pv_uSize;
    let _e62 = pv_uniforms;
    uClip = _e62.pv_uClip;
    pv_main();
    let _e65 = gl_Position;
    let _e67 = gl_Position;
    gl_Position.z = ((_e65.z + _e67.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e64 = vRay;
    let _e66 = vScreen;
    let _e68 = gl_Position;
    return VertexOutput(_e64, _e66, _e68);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_flatten: f32,
    pv_phase: f32,
    pv_shimmer: f32,
    pv_pixel: f32,
    pv_dipole: vec3<f32>,
    pv_meridian: vec3<f32>,
    pv_east: vec3<f32>,
    pv_northFoot: array<vec4<f32>, 4>,
    pv_southFoot: array<vec4<f32>, 4>,
    pv_shell: vec4<f32>,
    pv_planet: i32,
    pv_steps: i32,
    pv_ringLimits: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> flatten: f32;
var<private> phase: f32;
var<private> shimmer: f32;
var<private> pixel: f32;
var<private> dipole: vec3<f32>;
var<private> meridian: vec3<f32>;
var<private> east: vec3<f32>;
var<private> northFoot: array<vec3<f32>, 4>;
var<private> southFoot: array<vec3<f32>, 4>;
var<private> shell: vec4<f32>;
var<private> planet: i32;
var<private> steps: i32;
var<private> ringLimits: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_flow_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_flow_sampler: sampler;
@group(0) @binding(3)
var pv_ringProfile_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_ringProfile_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn bell(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e70 = x_1;
    let _e72 = x_1;
    return exp((-(_e70) * _e72));
}

fn gauss2_(x_2: vec2<f32>) -> f32 {
    var x_3: vec2<f32>;

    x_3 = x_2;
    let _e70 = x_3;
    let _e71 = x_3;
    return exp(-(dot(_e70, _e71)));
}

fn turn(t: f32) -> mat2x2<f32> {
    var t_1: f32;
    var c: f32;
    var s: f32;

    t_1 = t;
    let _e70 = t_1;
    c = cos(_e70);
    let _e73 = t_1;
    s = sin(_e73);
    let _e76 = c;
    let _e77 = s;
    let _e78 = s;
    let _e80 = c;
    return mat2x2<f32>(vec2<f32>(_e76, _e77), vec2<f32>(-(_e78), _e80));
}

fn jitter(uv: vec2<f32>) -> vec3<f32> {
    var uv_1: vec2<f32>;
    var i: vec2<f32>;
    var t_2: vec2<f32>;

    uv_1 = uv;
    let _e70 = uv_1;
    i = floor(_e70);
    let _e73 = uv_1;
    t_2 = fract(_e73);
    let _e76 = i;
    let _e80 = t_2;
    let _e81 = t_2;
    let _e85 = t_2;
    let _e95 = textureSampleLevel(pv_flow_texture, pv_flow_sampler, (((_e76 + vec2(0.5f)) + ((_e80 * _e81) * (vec2(3f) - (2f * _e85)))) / vec2(256f)), 0f);
    return (_e95.xyz - vec3(0.5f));
}

fn magnet(p: vec3<f32>) -> vec2<f32> {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e70 = p_1;
    let _e71 = meridian;
    let _e73 = p_1;
    let _e74 = east;
    return vec2<f32>(dot(_e70, _e71), dot(_e73, _e74));
}

fn spots(xy: vec2<f32>, side: f32, blur: f32) -> vec3<f32> {
    var xy_1: vec2<f32>;
    var side_1: f32;
    var blur_1: f32;
    var color: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var local: vec3<f32>;
    var spot: vec3<f32>;
    var foot: vec2<f32>;
    var r: f32;
    var arc: f32;
    var lat: f32;
    var local_1: f32;
    var local_2: f32;
    var local_3: f32;
    var intensity: f32;
    var local_4: f32;
    var local_5: f32;
    var width: f32;
    var point: f32;
    var halo: f32;
    var local_6: f32;
    var trail: f32;
    var path: f32;
    var rib: f32;

    xy_1 = xy;
    side_1 = side;
    blur_1 = blur;
    loop {
        let _e79 = i_1;
        if !((_e79 < 4i)) {
            break;
        }
        {
            let _e86 = side_1;
            if (_e86 > 0f) {
                let _e89 = i_1;
                let _e91 = northFoot[_e89];
                local = _e91;
            } else {
                let _e92 = i_1;
                let _e94 = southFoot[_e92];
                local = _e94;
            }
            let _e96 = local;
            spot = _e96;
            let _e98 = spot;
            let _e99 = magnet(_e98);
            foot = _e99;
            let _e101 = foot;
            r = length(_e101);
            let _e104 = xy_1;
            let _e106 = foot;
            let _e109 = xy_1;
            let _e111 = foot;
            let _e115 = r;
            arc = (((_e104.y * _e106.x) - (_e109.x * _e111.y)) / max(_e115, 0.01f));
            let _e120 = xy_1;
            let _e122 = r;
            lat = (length(_e120) - _e122);
            let _e125 = xy_1;
            let _e126 = foot;
            let _e130 = lat;
            if ((dot(_e125, _e126) < 0f) || (abs(_e130) > 0.075f)) {
                continue;
            }
            let _e135 = i_1;
            if (_e135 == 0i) {
                local_3 = 1f;
            } else {
                let _e139 = i_1;
                if (_e139 == 1i) {
                    local_2 = 0.44f;
                } else {
                    let _e143 = i_1;
                    if (_e143 == 2i) {
                        local_1 = 0.61f;
                    } else {
                        local_1 = 0.18f;
                    }
                    let _e149 = local_1;
                    local_2 = _e149;
                }
                let _e151 = local_2;
                local_3 = _e151;
            }
            let _e153 = local_3;
            intensity = _e153;
            let _e155 = i_1;
            if (_e155 == 0i) {
                local_5 = 0.009f;
            } else {
                let _e159 = i_1;
                if (_e159 == 1i) {
                    local_4 = 0.0055f;
                } else {
                    local_4 = 0.0064f;
                }
                let _e165 = local_4;
                local_5 = _e165;
            }
            let _e167 = local_5;
            let _e168 = blur_1;
            width = (_e167 + _e168);
            let _e171 = arc;
            let _e174 = lat;
            let _e176 = width;
            let _e179 = gauss2_((vec2<f32>((_e171 * 0.65f), _e174) / vec2(_e176)));
            point = _e179;
            let _e181 = arc;
            let _e184 = lat;
            let _e186 = width;
            let _e191 = gauss2_((vec2<f32>((_e181 * 0.58f), _e184) / vec2((_e186 * 3.1f))));
            halo = _e191;
            let _e193 = arc;
            let _e196 = i_1;
            if (_e196 == 0i) {
                local_6 = 7f;
            } else {
                local_6 = 27f;
            }
            let _e202 = local_6;
            let _e208 = arc;
            trail = (exp((-(abs(_e193)) * _e202)) * smoothstep(-0.012f, 0.013f, _e208));
            let _e212 = lat;
            let _e214 = arc;
            let _e217 = phase;
            let _e223 = arc;
            path = (_e212 - ((0.004f * sin(((_e214 * 52f) + _e217))) * smoothstep(0f, 0.04f, _e223)));
            let _e228 = path;
            let _e230 = width;
            let _e233 = bell((_e228 / (0.55f * _e230)));
            let _e236 = arc;
            let _e239 = phase;
            rib = (_e233 * (0.8f + (0.2f * cos(((_e236 * 177f) - _e239)))));
            let _e246 = color;
            let _e247 = intensity;
            let _e252 = point;
            let _e260 = halo;
            let _e269 = trail;
            let _e271 = rib;
            let _e272 = path;
            let _e273 = width;
            let _e277 = bell((_e272 / (_e273 * 1.6f)));
            color = (_e246 + (_e247 * ((((vec3<f32>(1f, 0.98f, 0.88f) * _e252) * 1.6f) + ((vec3<f32>(0.17f, 0.48f, 1f) * _e260) * 0.75f)) + ((vec3<f32>(0.33f, 0.66f, 1f) * _e269) * (_e271 + (_e277 * 0.3f))))));
        }
        continuing {
            let _e83 = i_1;
            i_1 = (_e83 + 1i);
        }
    }
    let _e285 = color;
    return _e285;
}

fn radiance(p_2: vec3<f32>, dh: f32, blur_2: f32) -> vec3<f32> {
    var p_3: vec3<f32>;
    var dh_1: f32;
    var blur_3: f32;
    var m: f32;
    var side_2: f32;
    var uv_2: vec2<f32>;
    var xy_2: vec2<f32>;
    var rho: f32;
    var radial: vec2<f32>;
    var angle: f32;
    var u: vec2<f32>;
    var n: vec3<f32>;
    var eddies: vec3<f32>;
    var fine: vec3<f32>;
    var wrinkle: f32;
    var shade: f32;
    var flowRate: f32;
    var fold: f32;
    var d: f32;
    var arcDir: vec2<f32>;
    var widening: f32;
    var kink: f32;
    var w: f32;
    var arc_1: f32;
    var layer: f32;
    var diffuse: f32;
    var second: f32;
    var outer: f32;
    var rift: f32;
    var along: vec2<f32>;
    var stripe: f32;
    var rays: f32;
    var flutter: f32;
    var bright: f32;
    var cap: f32;
    var color_1: vec3<f32> = vec3(0f);
    var knots: f32;
    var intensity_1: f32;
    var whole: f32;
    var loop_: f32;
    var polarArc: f32;
    var dawn: f32;
    var strength: f32;
    var twirl: f32;
    var q: vec2<f32>;
    var local_7: vec2<f32>;
    var center: vec2<f32>;
    var a: f32;
    var b: f32;
    var local_8: f32;
    var local_9: f32;
    var hotRegion: f32;
    var spotPower: f32;
    var local_10: f32;
    var band: f32;
    var thin: f32;
    var glow: f32;

    p_3 = p_2;
    dh_1 = dh;
    blur_3 = blur_2;
    let _e74 = p_3;
    let _e75 = dipole;
    m = dot(_e74, _e75);
    let _e78 = m;
    if (abs(_e78) < 0.778f) {
        return vec3(0f);
    }
    let _e84 = m;
    side_2 = sign(_e84);
    let _e87 = p_3;
    let _e88 = magnet(_e87);
    uv_2 = _e88;
    let _e90 = uv_2;
    let _e93 = dh_1;
    let _e94 = shell;
    let _e97 = shell;
    xy_2 = (_e90 * inverseSqrt(max(0.9f, (1f + ((_e93 * _e94.z) / _e97.x)))));
    let _e105 = xy_2;
    rho = length(_e105);
    let _e108 = xy_2;
    let _e110 = rho;
    radial = (_e108 / vec2(max(0.001f, _e110)));
    let _e115 = rho;
    angle = asin(clamp(_e115, 0f, 1f));
    let _e122 = phase;
    let _e124 = side_2;
    let _e126 = turn(((0.235f * _e122) * _e124));
    let _e127 = xy_2;
    u = (_e126 * _e127);
    let _e131 = u;
    let _e134 = side_2;
    let _e139 = jitter(((11f * _e131) + vec2<f32>(0.65f, (_e134 * 3.5f))));
    n = _e139;
    let _e142 = u;
    let _e145 = n;
    let _e153 = phase;
    let _e156 = jitter((((46f * _e142) + (1.07f * _e145.xy)) + (vec2<f32>(-0.33f, 0.16f) * _e153)));
    eddies = _e156;
    let _e159 = u;
    let _e162 = eddies;
    let _e169 = phase;
    let _e172 = jitter((((154f * _e159) + (1.41f * _e162.xy)) + (vec2<f32>(0.21f, 0.56f) * _e169)));
    fine = _e172;
    let _e175 = eddies;
    let _e179 = fine;
    wrinkle = ((0.009f * _e175.x) + (0.003f * _e179.y));
    let _e186 = n;
    let _e191 = eddies;
    let _e196 = fine;
    shade = (((0.42f + (0.41f * _e186.z)) + (0.38f * _e191.z)) + (0.29f * _e196.z));
    let _e201 = phase;
    let _e202 = side_2;
    flowRate = (_e201 * _e202);
    let _e206 = flowRate;
    let _e208 = turn((0.21f * _e206));
    let _e209 = radial;
    fold = dot((_e208 * _e209), vec2<f32>(0.7f, 0.64f));
    let _e216 = angle;
    let _e217 = shell;
    let _e221 = n;
    let _e225 = wrinkle;
    let _e228 = fold;
    d = ((((_e216 - _e217.w) - (0.033f * _e221.y)) - _e225) - (0.014f * _e228));
    let _e233 = side_2;
    let _e235 = turn((0.78f * _e233));
    let _e236 = radial;
    arcDir = (_e235 * _e236);
    let _e239 = arcDir;
    let _e245 = bell(((_e239.y - 0.36f) / 0.39f));
    let _e248 = arcDir;
    widening = (_e245 * smoothstep(0f, 0.56f, _e248.x));
    let _e253 = arcDir;
    let _e259 = bell(((_e253.x + 0.35f) / 0.31f));
    let _e262 = arcDir;
    kink = (_e259 * smoothstep(0.25f, 0.91f, -(_e262.y)));
    let _e268 = planet;
    if (_e268 == 0i) {
        let _e271 = d;
        let _e273 = widening;
        let _e276 = kink;
        let _e280 = arcDir;
        let _e283 = arcDir;
        d = (_e271 + (((0.039f * _e273) - (0.028f * _e276)) + ((0.019f * _e280.x) * _e283.y)));
    }
    let _e289 = blur_3;
    w = (0.0044f + _e289);
    let _e292 = d;
    let _e293 = w;
    let _e295 = bell((_e292 / _e293));
    let _e297 = w;
    arc_1 = (_e295 * (0.0044f / _e297));
    let _e301 = d;
    let _e306 = bell(((_e301 - 0.004f) / 0.019f));
    layer = _e306;
    let _e308 = d;
    let _e311 = bell((_e308 / 0.058f));
    diffuse = _e311;
    let _e313 = d;
    let _e317 = n;
    let _e322 = eddies;
    second = (((_e313 - 0.046f) - (0.03f * _e317.x)) - (0.013f * _e322.z));
    let _e327 = second;
    let _e329 = blur_3;
    let _e332 = bell((_e327 / (0.0036f + _e329)));
    let _e336 = blur_3;
    outer = ((_e332 * 0.004f) / (0.004f + _e336));
    let _e340 = d;
    let _e344 = n;
    let _e349 = blur_3;
    let _e352 = bell((((_e340 + 0.021f) + (0.019f * _e344.y)) / (0.0024f + _e349)));
    let _e356 = blur_3;
    rift = ((_e352 * 0.003f) / (0.003f + _e356));
    let _e361 = shimmer;
    let _e363 = turn((0.03f * _e361));
    let _e364 = radial;
    along = (_e363 * _e364);
    let _e367 = along;
    let _e370 = eddies;
    let _e375 = jitter(((_e367 * 40f) + (_e370.xy * 0.5f)));
    stripe = _e375.y;
    let _e380 = stripe;
    let _e384 = fine;
    rays = ((0.94f + (0.3f * _e380)) + (0.12f * _e384.x));
    let _e392 = shimmer;
    let _e395 = n;
    let _e402 = rays;
    flutter = ((0.93f + (0.07f * sin(((2f * _e392) + (15f * _e395.y))))) * _e402);
    let _e406 = shade;
    let _e410 = flutter;
    bright = (pow(max(0.04f, _e406), 1.25f) * _e410);
    let _e415 = shell;
    let _e417 = angle;
    cap = (1f - smoothstep(0.08f, _e415.w, _e417));
    let _e424 = planet;
    if (_e424 == 0i) {
        {
            let _e429 = n;
            let _e436 = eddies;
            knots = (pow(max(0f, (0.64f + _e429.z)), 2f) * (0.55f + _e436.x));
            let _e443 = arcDir;
            let _e448 = kink;
            intensity_1 = ((0.9f + (0.45f * _e443.x)) + (0.88f * _e448));
            let _e454 = bright;
            let _e457 = arc_1;
            let _e460 = rift;
            let _e463 = outer;
            let _e464 = knots;
            whole = ((((0.29f + (1.75f * _e454)) * _e457) + (0.14f * _e460)) + ((_e463 * _e464) * 0.71f));
            let _e474 = whole;
            let _e476 = intensity_1;
            let _e482 = layer;
            let _e484 = bright;
            let _e488 = intensity_1;
            let _e495 = diffuse;
            let _e497 = bright;
            color_1 = ((((vec3<f32>(0.35f, 0.91f, 1f) * _e474) * _e476) + (((vec3<f32>(0.023f, 0.44f, 1f) * _e482) * (_e484 + 0.24f)) * _e488)) + ((vec3<f32>(0.065f, 0.13f, 0.92f) * _e495) * (_e497 + 0.18f)));
            let _e502 = xy_2;
            let _e511 = n;
            let _e516 = eddies;
            loop_ = (((length((_e502 + vec2<f32>(0.088f, 0.037f))) - 0.143f) + (0.033f * _e511.z)) + (0.012f * _e516.x));
            let _e521 = loop_;
            let _e524 = bell((_e521 / 0.019f));
            let _e527 = shade;
            polarArc = (_e524 * (0.21f + (0.48f * _e527)));
            let _e532 = color_1;
            let _e537 = cap;
            let _e540 = polarArc;
            let _e542 = knots;
            let _e548 = fine;
            color_1 = (_e532 + (((vec3<f32>(0.07f, 0.38f, 0.99f) * _e537) * ((0.17f + _e540) + (_e542 * 0.62f))) * (0.53f + (_e548.x * 0.42f))));
            let _e555 = color_1;
            let _e556 = xy_2;
            let _e557 = side_2;
            let _e558 = blur_3;
            let _e559 = spots(_e556, _e557, _e558);
            color_1 = (_e555 + _e559);
        }
    } else {
        let _e561 = planet;
        if (_e561 == 1i) {
            {
                let _e564 = flowRate;
                let _e568 = turn((-(_e564) * 0.41f));
                let _e569 = radial;
                dawn = dot((_e568 * _e569), vec2<f32>(0.84f, -0.54f));
                let _e580 = dawn;
                let _e584 = bright;
                strength = (0.24f + (max(0f, (0.92f + _e580)) * (0.69f + (_e584 * 1.35f))));
                let _e591 = d;
                let _e595 = eddies;
                let _e600 = blur_3;
                let _e603 = bell((((_e591 + 0.045f) - (0.04f * _e595.z)) / (0.005f + _e600)));
                let _e606 = n;
                twirl = (_e603 * (0.35f + (0.68f * _e606.y)));
                let _e616 = arc_1;
                let _e618 = rift;
                let _e622 = twirl;
                let _e626 = strength;
                let _e632 = layer;
                let _e634 = bright;
                let _e638 = strength;
                let _e645 = diffuse;
                let _e648 = bright;
                let _e651 = strength;
                let _e658 = cap;
                let _e662 = shade;
                color_1 = (((((vec3<f32>(0.99f, 0.52f, 0.84f) * ((_e616 + (0.36f * _e618)) + (0.33f * _e622))) * _e626) + (((vec3<f32>(0.99f, 0.087f, 0.41f) * _e632) * (_e634 + 0.17f)) * _e638)) + (((vec3<f32>(0.35f, 0.063f, 0.72f) * _e645) * (0.4f + _e648)) * _e651)) + ((vec3<f32>(0.18f, 0.087f, 0.54f) * _e658) * (0.06f + (0.13f * _e662))));
            }
        } else {
            {
                let _e668 = flowRate;
                let _e670 = turn((0.29f * _e668));
                let _e671 = radial;
                q = (_e670 * _e671);
                let _e674 = planet;
                if (_e674 == 2i) {
                    local_7 = vec2<f32>(0.74f, -0.673f);
                } else {
                    local_7 = vec2<f32>(0.97f, 0.243f);
                }
                let _e685 = local_7;
                center = _e685;
                let _e687 = q;
                let _e688 = center;
                a = length((_e687 - _e688));
                let _e692 = q;
                let _e694 = turn(0.95f);
                let _e695 = center;
                b = length((_e692 + (_e694 * _e695)));
                let _e700 = a;
                let _e701 = planet;
                if (_e701 == 2i) {
                    local_8 = 0.29f;
                } else {
                    local_8 = 0.57f;
                }
                let _e707 = local_8;
                let _e709 = bell((_e700 / _e707));
                let _e710 = planet;
                if (_e710 == 2i) {
                    local_9 = 0.81f;
                } else {
                    local_9 = 0.38f;
                }
                let _e716 = local_9;
                let _e717 = b;
                let _e720 = bell((_e717 / 0.43f));
                hotRegion = (_e709 + (_e716 * _e720));
                let _e724 = hotRegion;
                let _e726 = bright;
                spotPower = (_e724 * (0.19f + (_e726 * 1.8f)));
                let _e732 = d;
                let _e733 = planet;
                if (_e733 == 2i) {
                    local_10 = 0.025f;
                } else {
                    local_10 = 0.051f;
                }
                let _e739 = local_10;
                let _e741 = bell((_e732 / _e739));
                band = _e741;
                let _e743 = d;
                let _e747 = blur_3;
                let _e750 = bell(((_e743 + 0.013f) / (0.008f + _e747)));
                thin = _e750;
                let _e752 = d;
                let _e755 = bell((_e752 / 0.103f));
                let _e758 = bright;
                glow = (_e755 * (0.22f + (0.53f * _e758)));
                let _e763 = planet;
                if (_e763 == 2i) {
                    {
                        let _e770 = spotPower;
                        let _e772 = thin;
                        let _e775 = band;
                        let _e784 = glow;
                        let _e785 = spotPower;
                        let _e790 = layer;
                        let _e792 = spotPower;
                        let _e801 = arc_1;
                        color_1 = ((((vec3<f32>(0.35f, 0.9f, 1f) * _e770) * ((_e772 * 0.73f) + (_e775 * 0.96f))) + (vec3<f32>(0.26f, 0.26f, 1f) * ((_e784 * (_e785 + 0.065f)) + ((0.57f * _e790) * _e792)))) + ((vec3<f32>(0.43f, 0.58f, 0.97f) * _e801) * 0.026f));
                    }
                } else {
                    {
                        let _e810 = spotPower;
                        let _e812 = band;
                        let _e815 = thin;
                        let _e824 = glow;
                        let _e825 = spotPower;
                        let _e830 = diffuse;
                        let _e832 = spotPower;
                        let _e841 = band;
                        color_1 = ((((vec3<f32>(0.12f, 0.95f, 0.94f) * _e810) * ((_e812 * 0.8f) + (_e815 * 0.28f))) + (vec3<f32>(0f, 0.48f, 0.92f) * ((_e824 * (_e825 + 0.06f)) + ((0.25f * _e830) * _e832)))) + ((vec3<f32>(0.44f, 0.77f, 0.94f) * _e841) * 0.026f));
                    }
                }
            }
        }
    }
    let _e846 = color_1;
    let _e858 = dh_1;
    return (_e846 * mix(vec3<f32>(1f, 0.8f, 0.93f), vec3<f32>(0.82f, 0.94f, 1f), vec3(smoothstep(-1f, 1f, _e858))));
}

fn pv_main() {
    var rd: vec3<f32>;
    var b_1: f32;
    var m_1: f32;
    var top: f32;
    var first: f32;
    var local_11: f32;
    var last: f32;
    var pole: vec3<f32>;
    var bound: f32;
    var ringT: f32 = 1f;
    var ringZ: f32 = 1000000f;
    var r_1: f32;
    var t_3: f32;
    var level: f32;
    var opacity: f32;
    var result: vec3<f32> = vec3(0f);
    var norm: f32 = 0f;
    var i_2: i32 = 0i;
    var dh_2: f32;
    var wt: f32;
    var height: f32;
    var y: f32;
    var s_1: f32;
    var root: f32;
    var gain: f32;
    var j: i32;
    var local_12: f32;
    var t_4: f32;
    var p_4: vec3<f32>;
    var local_13: f32;
    var col: vec3<f32>;

    let _e68 = vRay_1;
    let _e69 = axisX;
    let _e71 = vRay_1;
    let _e72 = axisY;
    let _e74 = flatten;
    let _e76 = vRay_1;
    let _e77 = axisZ;
    rd = normalize(vec3<f32>(dot(_e68, _e69), (dot(_e71, _e72) * _e74), dot(_e76, _e77)));
    let _e82 = eye;
    let _e83 = rd;
    b_1 = -(dot(_e82, _e83));
    let _e87 = eye;
    let _e88 = rd;
    let _e90 = eye;
    let _e91 = rd;
    m_1 = dot(cross(_e87, _e88), cross(_e90, _e91));
    let _e96 = shell;
    let _e99 = shell;
    let _e103 = flatten;
    let _e105 = shell;
    top = (1f + (((_e96.y + (2.7f * _e99.z)) * _e103) / _e105.x));
    let _e110 = b_1;
    let _e113 = m_1;
    let _e114 = top;
    let _e115 = top;
    if ((_e110 < 0f) || (_e113 >= (_e114 * _e115))) {
        discard;
    }
    let _e119 = b_1;
    let _e121 = top;
    let _e122 = top;
    let _e124 = m_1;
    first = (_e119 - sqrt(max(0f, ((_e121 * _e122) - _e124))));
    let _e130 = m_1;
    if (_e130 < 1f) {
        let _e133 = b_1;
        let _e135 = m_1;
        local_11 = (_e133 - sqrt((1f - _e135)));
    } else {
        let _e139 = b_1;
        let _e141 = top;
        let _e142 = top;
        let _e144 = m_1;
        local_11 = (_e139 + sqrt(max(0f, ((_e141 * _e142) - _e144))));
    }
    let _e150 = local_11;
    last = _e150;
    let _e152 = dipole;
    let _e155 = flatten;
    pole = (_e152 * vec3<f32>(1f, (1f / _e155), 1f));
    let _e161 = eye;
    let _e162 = first;
    let _e163 = rd;
    let _e166 = pole;
    let _e169 = eye;
    let _e170 = last;
    let _e171 = rd;
    let _e174 = pole;
    bound = max(abs(dot((_e161 + (_e162 * _e163)), _e166)), abs(dot((_e169 + (_e170 * _e171)), _e174)));
    let _e179 = bound;
    let _e180 = flatten;
    if ((_e179 * _e180) < 0.764f) {
        discard;
    }
    let _e188 = eye;
    let _e190 = rd;
    if ((_e188.y * _e190.y) < 0f) {
        {
            let _e195 = eye;
            let _e198 = rd;
            ringZ = (-(_e195.y) / _e198.y);
            let _e201 = eye;
            let _e203 = ringZ;
            let _e204 = rd;
            r_1 = length((_e201.xz + (_e203 * _e204.xz)));
            let _e210 = r_1;
            let _e211 = ringLimits;
            let _e214 = r_1;
            let _e215 = ringLimits;
            if ((_e210 > _e211.x) && (_e214 < _e215.y)) {
                {
                    let _e219 = r_1;
                    let _e220 = ringLimits;
                    let _e223 = ringLimits;
                    let _e225 = ringLimits;
                    t_3 = ((_e219 - _e220.x) / (_e223.y - _e225.x));
                    let _e231 = pixel;
                    let _e233 = textureDimensions(pv_ringProfile_texture, 0i);
                    level = log2(max(1f, (_e231 * f32(vec2<i32>(_e233).x))));
                    let _e241 = t_3;
                    let _e244 = level;
                    let _e245 = textureSampleLevel(pv_ringProfile_texture, pv_ringProfile_sampler, vec2<f32>(_e241, 0.5f), _e244);
                    opacity = _e245.x;
                    let _e250 = opacity;
                    let _e255 = rd;
                    ringT = pow(max(0.001f, (1f - _e250)), (1f / max(0.045f, abs(_e255.y))));
                }
            }
        }
    }
    loop {
        let _e268 = i_2;
        if !((_e268 < 5i)) {
            break;
        }
        {
            let _e275 = i_2;
            let _e276 = steps;
            if (_e275 >= _e276) {
                break;
            }
            let _e279 = i_2;
            let _e283 = steps;
            dh_2 = (4f * (((f32(_e279) + 0.5f) / f32(_e283)) - 0.5f));
            let _e290 = dh_2;
            let _e291 = bell(_e290);
            wt = _e291;
            let _e293 = norm;
            let _e294 = wt;
            norm = (_e293 + _e294);
            let _e296 = shell;
            let _e298 = dh_2;
            let _e299 = shell;
            height = (_e296.y + (_e298 * _e299.z));
            let _e304 = eye;
            let _e305 = first;
            let _e306 = rd;
            y = (_e304 + (_e305 * _e306)).y;
            let _e312 = height;
            let _e313 = shell;
            let _e319 = flatten;
            let _e320 = flatten;
            let _e324 = y;
            let _e325 = y;
            s_1 = (1f + ((_e312 / _e313.x) * inverseSqrt((1f - ((1f - (1f / (_e319 * _e320))) * min((_e324 * _e325), 1f))))));
            let _e335 = m_1;
            let _e336 = s_1;
            let _e337 = s_1;
            if (_e335 >= (_e336 * _e337)) {
                continue;
            }
            let _e340 = s_1;
            let _e341 = s_1;
            let _e343 = m_1;
            root = sqrt(((_e340 * _e341) - _e343));
            let _e349 = s_1;
            let _e352 = root;
            let _e358 = root;
            gain = (min(3f, ((0.965f * _e349) / max(0.08f, _e352))) * smoothstep(0f, 0.021f, _e358));
            j = 0i;
            loop {
                let _e364 = j;
                if !((_e364 < 2i)) {
                    break;
                }
                {
                    let _e371 = j;
                    let _e374 = m_1;
                    if ((_e371 == 1i) && (_e374 < 1f)) {
                        break;
                    }
                    let _e378 = b_1;
                    let _e379 = j;
                    if (_e379 == 0i) {
                        let _e382 = root;
                        local_12 = -(_e382);
                    } else {
                        let _e384 = root;
                        local_12 = _e384;
                    }
                    let _e386 = local_12;
                    t_4 = (_e378 + _e386);
                    let _e389 = eye;
                    let _e390 = t_4;
                    let _e391 = rd;
                    let _e396 = flatten;
                    p_4 = normalize(((_e389 + (_e390 * _e391)) * vec3<f32>(1f, (1f / _e396), 1f)));
                    let _e403 = result;
                    let _e404 = p_4;
                    let _e405 = dh_2;
                    let _e406 = pixel;
                    let _e407 = t_4;
                    let _e411 = radiance(_e404, _e405, ((_e406 * _e407) * 0.42f));
                    let _e412 = gain;
                    let _e413 = wt;
                    let _e415 = t_4;
                    let _e416 = ringZ;
                    if (_e415 > _e416) {
                        let _e418 = ringT;
                        local_13 = _e418;
                    } else {
                        local_13 = 1f;
                    }
                    let _e421 = local_13;
                    result = (_e403 + (_e411 * ((_e412 * _e413) * _e421)));
                }
                continuing {
                    let _e368 = j;
                    j = (_e368 + 1i);
                }
            }
        }
        continuing {
            let _e272 = i_2;
            i_2 = (_e272 + 1i);
        }
    }
    let _e426 = result;
    let _e429 = norm;
    col = (vec3(1f) - exp((-(_e426) / vec3(max(0.0001f, _e429)))));
    let _e437 = col;
    let _e438 = col;
    if (dot(_e437, _e438) < 0.000001f) {
        discard;
    }
    let _e442 = col;
    pv_fragColor = vec4<f32>(_e442.x, _e442.y, _e442.z, 1f);
    return;
}

fn main_1() {
    let _e68 = pv_uniforms;
    axisX = _e68.pv_axisX;
    let _e70 = pv_uniforms;
    axisY = _e70.pv_axisY;
    let _e72 = pv_uniforms;
    axisZ = _e72.pv_axisZ;
    let _e74 = pv_uniforms;
    eye = _e74.pv_eye;
    let _e76 = pv_uniforms;
    flatten = _e76.pv_flatten;
    let _e78 = pv_uniforms;
    phase = _e78.pv_phase;
    let _e80 = pv_uniforms;
    shimmer = _e80.pv_shimmer;
    let _e82 = pv_uniforms;
    pixel = _e82.pv_pixel;
    let _e84 = pv_uniforms;
    dipole = _e84.pv_dipole;
    let _e86 = pv_uniforms;
    meridian = _e86.pv_meridian;
    let _e88 = pv_uniforms;
    east = _e88.pv_east;
    let _e95 = pv_uniforms.pv_northFoot[0];
    northFoot[0i] = _e95.xyz;
    let _e102 = pv_uniforms.pv_northFoot[1];
    northFoot[1i] = _e102.xyz;
    let _e109 = pv_uniforms.pv_northFoot[2];
    northFoot[2i] = _e109.xyz;
    let _e116 = pv_uniforms.pv_northFoot[3];
    northFoot[3i] = _e116.xyz;
    let _e123 = pv_uniforms.pv_southFoot[0];
    southFoot[0i] = _e123.xyz;
    let _e130 = pv_uniforms.pv_southFoot[1];
    southFoot[1i] = _e130.xyz;
    let _e137 = pv_uniforms.pv_southFoot[2];
    southFoot[2i] = _e137.xyz;
    let _e144 = pv_uniforms.pv_southFoot[3];
    southFoot[3i] = _e144.xyz;
    let _e146 = pv_uniforms;
    shell = _e146.pv_shell;
    let _e148 = pv_uniforms;
    planet = _e148.pv_planet;
    let _e150 = pv_uniforms;
    steps = _e150.pv_steps;
    let _e152 = pv_uniforms;
    ringLimits = _e152.pv_ringLimits;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e94 = pv_fragColor;
    return FragmentOutput(_e94);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:112,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:140,stride:4,columns:1,rows:1,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`shimmer`,type:`float`,count:1,array:!1,offset:148,stride:4,columns:1,rows:1,kind:`float`},{name:`pixel`,type:`float`,count:1,array:!1,offset:152,stride:4,columns:1,rows:1,kind:`float`},{name:`dipole`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`meridian`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`east`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`northFoot`,type:`vec3`,count:4,array:!0,offset:208,stride:16,columns:1,rows:3,kind:`float`},{name:`southFoot`,type:`vec3`,count:4,array:!0,offset:272,stride:16,columns:1,rows:3,kind:`float`},{name:`shell`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`planet`,type:`int`,count:1,array:!1,offset:352,stride:4,columns:1,rows:1,kind:`int`},{name:`steps`,type:`int`,count:1,array:!1,offset:356,stride:4,columns:1,rows:1,kind:`int`},{name:`ringLimits`,type:`vec2`,count:1,array:!1,offset:360,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:368,textures:[{name:`flow`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ringProfile`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};