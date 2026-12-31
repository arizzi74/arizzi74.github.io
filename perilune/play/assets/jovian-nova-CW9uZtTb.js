var e={label:`jovian-nova`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_uLocal: mat3x3<f32>,
    pv_uObserver: vec4<f32>,
    pv_uNova: vec4<f32>,
    pv_uMotion: vec4<f32>,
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

    let _e27 = position_1;
    let _e29 = uClip;
    let _e32 = uClip;
    p = ((_e27.xy * _e29.zw) + _e32.xy);
    let _e36 = p;
    vScreen = _e36;
    let _e37 = uLook;
    let _e38 = uRight;
    let _e39 = p;
    let _e42 = uSize;
    let _e46 = uUp;
    let _e47 = p;
    let _e50 = uSize;
    vRay = ((_e37 + ((_e38 * _e39.x) * _e42.x)) + ((_e46 * _e47.y) * _e50.y));
    let _e55 = p;
    gl_Position = vec4<f32>(_e55.x, _e55.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e28 = pv_uniforms;
    uRight = _e28.pv_uRight;
    let _e30 = pv_uniforms;
    uUp = _e30.pv_uUp;
    let _e32 = pv_uniforms;
    uLook = _e32.pv_uLook;
    let _e34 = pv_uniforms;
    uSize = _e34.pv_uSize;
    let _e36 = pv_uniforms;
    uClip = _e36.pv_uClip;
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
    let _e38 = vRay;
    let _e40 = vScreen;
    let _e42 = gl_Position;
    return VertexOutput(_e38, _e40, _e42);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_uLocal: mat3x3<f32>,
    pv_uObserver: vec4<f32>,
    pv_uNova: vec4<f32>,
    pv_uMotion: vec4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const copper: vec3<f32> = vec3<f32>(1f, 0.242f, 0.046f);
const gold: vec3<f32> = vec3<f32>(1f, 0.575f, 0.21f);
const ice: vec3<f32> = vec3<f32>(0.195f, 0.634f, 1f);
const pole: vec3<f32> = vec3<f32>(0.234f, 0.929f, 0.287f);

var<private> uLocal: mat3x3<f32>;
var<private> uObserver: vec4<f32>;
var<private> uNova: vec4<f32>;
var<private> uMotion: vec4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_uFlux_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_uFlux_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e29 = value_1;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e29 = value_3;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e29 = value_5;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e29 = value_7;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn unit3_(p: vec3<f32>) -> vec3<f32> {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e33 = p_1;
    let _e35 = p_1;
    let _e36 = p_1;
    return (_e33 * inverseSqrt(max(0.000000000001f, dot(_e35, _e36))));
}

fn flux(p_2: vec3<f32>) -> vec4<f32> {
    var p_3: vec3<f32>;
    var cell: vec3<f32>;
    var f: vec3<f32>;
    var uv: vec2<f32>;

    p_3 = p_2;
    let _e33 = p_3;
    cell = floor(_e33);
    let _e36 = p_3;
    f = fract(_e36);
    let _e39 = f;
    let _e40 = f;
    let _e44 = f;
    f = ((_e39 * _e40) * (vec3(3f) - (2f * _e44)));
    let _e49 = cell;
    let _e51 = cell;
    let _e58 = f;
    uv = ((((_e49.xy + (_e51.z * vec2<f32>(37f, 17f))) + _e58.xy) + vec2(0.5f)) / vec2(256f));
    let _e68 = uv;
    let _e70 = textureSampleLevel(pv_uFlux_texture, pv_uFlux_sampler, _e68, 0f);
    let _e71 = uv;
    let _e84 = textureSampleLevel(pv_uFlux_texture, pv_uFlux_sampler, (_e71 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e85 = f;
    return mix(_e70, _e84, vec4(_e85.z));
}

fn photosphere(n: vec3<f32>, mu: f32, px: f32, flare: f32) -> vec4<f32> {
    var n_1: vec3<f32>;
    var mu_1: f32;
    var px_1: f32;
    var flare_1: f32;
    var age: f32;
    var flow: vec3<f32>;
    var eddy: vec4<f32>;
    var band: vec4<f32>;
    var curl: vec3<f32>;
    var sheet: vec4<f32>;
    var braid: vec4<f32>;
    var branch: f32;
    var wake: f32;
    var lead: f32;
    var on: f32;
    var opening: f32;
    var result: vec4<f32> = vec4(0f);
    var d: f32;
    var fracture: f32;
    var heat: f32;
    var line: f32;
    var seam: vec3<f32>;
    var texel: f32;
    var resolution: f32;
    var filament: f32;
    var cells: f32;
    var fine: f32;
    var grain: vec4<f32>;
    var spot: f32;
    var edge: f32;
    var field: f32;
    var convection: f32;
    var heat_1: f32;
    var sun: vec3<f32>;

    n_1 = n;
    mu_1 = mu;
    px_1 = px;
    flare_1 = flare;
    let _e39 = uNova;
    age = _e39.x;
    let _e42 = uMotion;
    flow = _e42.xyz;
    let _e45 = n_1;
    let _e49 = flow;
    let _e52 = flux(((_e45 * 3.79f) + (0.31f * _e49)));
    eddy = _e52;
    let _e54 = n_1;
    let _e58 = eddy;
    let _e63 = flow;
    let _e66 = flux((((_e54 * 10.4f) + (2.25f * _e58.zyx)) + (0.47f * _e63)));
    band = _e66;
    let _e68 = eddy;
    let _e75 = band;
    curl = (((_e68.xyz - vec3(0.5f)) * 3.02f) + (_e75.zyx - vec3(0.5f)));
    let _e82 = n_1;
    let _e85 = curl;
    let _e90 = flow;
    let _e93 = flux((((_e82 * 32.1f) + (_e85 * 2.35f)) + (0.68f * _e90)));
    sheet = _e93;
    let _e95 = n_1;
    let _e98 = sheet;
    let _e103 = curl;
    let _e107 = uMotion;
    let _e110 = flux(((((_e95 * 97.6f) + (_e98.yzw * 1.76f)) + (_e103 * 4f)) + _e107.zwx));
    braid = _e110;
    let _e112 = eddy;
    let _e115 = band;
    let _e120 = sheet;
    let _e125 = braid;
    branch = (((_e112.x + (0.33f * _e115.w)) + (0.104f * _e120.y)) + (0.042f * _e125.z));
    let _e130 = eddy;
    let _e137 = band;
    let _e142 = sheet;
    wake = ((dot(_e130.zw, vec2<f32>(0.64f, 0.36f)) + (0.182f * _e137.y)) + (0.074f * _e142.z));
    let _e147 = n_1;
    let _e154 = branch;
    lead = (dot(_e147, vec3<f32>(0.19f, 0.35f, 0.23f)) + (0.77f * (_e154 - 0.72f)));
    let _e162 = age;
    let _e163 = lead;
    on = smoothstep(2.07f, 3.54f, (_e162 + _e163));
    let _e169 = age;
    let _e171 = lead;
    opening = smoothstep(0f, 2.8f, (_e169 + (0.33f * _e171)));
    let _e179 = age;
    if (_e179 < 4.8f) {
        {
            let _e182 = branch;
            let _e186 = wake;
            d = min(abs((_e182 - 0.736f)), (abs((_e186 - 0.621f)) * 1.37f));
            let _e194 = d;
            let _e198 = opening;
            let _e201 = px_1;
            fracture = exp((-(_e194) / ((0.0036f + (0.017f * _e198)) + (_e201 * 0.76f))));
            let _e208 = d;
            let _e214 = sheet;
            heat = (exp((-(_e208) * 11.7f)) * (0.3f + _e214.w));
            let _e221 = age;
            let _e225 = band;
            line = (smoothstep(0.03f, 1.9f, _e221) * (0.48f + (0.64f * _e225.z)));
            let _e231 = heat;
            let _e235 = fracture;
            let _e238 = opening;
            let _e242 = line;
            seam = ((((copper * _e231) * 0.72f) + ((gold * _e235) * (1f + _e238))) * _e242);
            let _e245 = seam;
            let _e250 = opening;
            let _e254 = band;
            seam = (_e245 + (((vec3<f32>(0.91f, 0.077f, 0.014f) * pow(_e250, 3f)) * _e254.z) * 1.15f));
            let _e260 = seam;
            let _e262 = line;
            let _e264 = fracture;
            let _e266 = heat;
            result = vec4<f32>(_e260.x, _e260.y, _e260.z, ((0.38f * _e262) * (_e264 + (0.28f * _e266))));
        }
    }
    let _e274 = on;
    if (_e274 > 0f) {
        {
            let _e277 = px_1;
            let _e278 = mu_1;
            texel = (_e277 * inverseSqrt(max(_e278, 0.054f)));
            let _e287 = texel;
            resolution = (1f - smoothstep(0.007f, 0.039f, _e287));
            let _e293 = sheet;
            let _e296 = braid;
            filament = exp((-14f * abs(((_e293.x + (0.225f * _e296.z)) - 0.65f))));
            let _e306 = braid;
            cells = (_e306.x - 0.5f);
            let _e314 = texel;
            fine = (1f - smoothstep(0.0012f, 0.008f, _e314));
            let _e318 = fine;
            if (_e318 > 0f) {
                {
                    let _e321 = n_1;
                    let _e324 = braid;
                    let _e329 = flow;
                    let _e333 = flux((((_e321 * 311.2f) + (_e324.yzw * 1.76f)) + (_e329 * 1.3f)));
                    grain = _e333;
                    let _e335 = cells;
                    let _e336 = fine;
                    let _e337 = grain;
                    cells = (_e335 + ((_e336 * (_e337.w - 0.5f)) * 0.84f));
                    let _e345 = texel;
                    let _e348 = uNova;
                    if ((_e345 < 0.0026f) && (_e348.z < 0.5f)) {
                        let _e353 = cells;
                        let _e358 = texel;
                        let _e362 = n_1;
                        let _e365 = grain;
                        let _e370 = uMotion;
                        let _e375 = flux((((_e362 * 877.4f) + (_e365.xyz * 1.7f)) + (_e370.zwx * 2.1f)));
                        cells = (_e353 + ((0.52f * (1f - smoothstep(0.0008f, 0.0026f, _e358))) * (_e375.z - 0.5f)));
                    }
                }
            }
            let _e384 = eddy;
            let _e388 = band;
            let _e393 = sheet;
            let _e398 = braid;
            spot = smoothstep(0.736f, 0.835f, ((((0.47f * _e384.y) + (0.33f * _e388.x)) + (0.15f * _e393.z)) + (0.05f * _e398.x)));
            let _e404 = mu_1;
            edge = sqrt(_e404);
            let _e408 = wake;
            let _e413 = band;
            field = ((0.31f * (_e408 - 0.62f)) + (0.213f * (_e413.y - 0.5f)));
            let _e421 = sheet;
            let _e427 = cells;
            let _e431 = filament;
            let _e435 = spot;
            convection = ((((0.28f * (_e421.w - 0.5f)) + (0.195f * _e427)) + (0.086f * _e431)) - (0.61f * _e435));
            let _e441 = edge;
            let _e444 = field;
            let _e446 = resolution;
            let _e447 = convection;
            heat_1 = (((0.595f + (0.18f * _e441)) + _e444) + (_e446 * _e447));
            let _e461 = heat_1;
            sun = mix(vec3<f32>(0.33f, 0.031f, 0.009f), vec3<f32>(1.09f, 0.425f, 0.078f), vec3(smoothstep(0.12f, 0.607f, _e461)));
            let _e466 = sun;
            let _e473 = heat_1;
            sun = mix(_e466, vec3<f32>(1.31f, 1.024f, 0.687f), vec3(smoothstep(0.51f, 0.974f, _e473)));
            let _e477 = sun;
            let _e480 = edge;
            sun = (_e477 * (0.66f + (0.36f * _e480)));
            let _e484 = sun;
            let _e489 = filament;
            let _e493 = resolution;
            sun = (_e484 + (((vec3<f32>(1f, 0.35f, 0.096f) * _e489) * 0.176f) * _e493));
            let _e496 = sun;
            let _e497 = flare_1;
            let _e500 = band;
            sun = (_e496 + ((_e497 * (0.18f + (0.45f * _e500.w))) * vec3<f32>(0.79f, 0.71f, 0.581f)));
            let _e511 = sun;
            let _e522 = age;
            let _e523 = lead;
            sun = (_e511 + (vec3<f32>(0.25f, 0.14375f, 0.0525f) * exp((-(abs(((_e522 + _e523) - 3.17f))) * 5f))));
            let _e534 = result;
            let _e535 = sun;
            let _e541 = on;
            result = mix(_e534, vec4<f32>(_e535.x, _e535.y, _e535.z, 1f), vec4(_e541));
        }
    }
    let _e544 = result;
    return _e544;
}

fn arches(rd: vec3<f32>, q: vec3<f32>, start: f32, stop: f32, px_2: f32, flare_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var q_1: vec3<f32>;
    var start_1: f32;
    var stop_1: f32;
    var px_3: f32;
    var flare_3: f32;
    var total: vec3<f32> = vec3(0f);
    var i: i32 = 0i;
    var id: f32;
    var phi: f32;
    var local: f32;
    var y: f32;
    var limb: f32;
    var local_1: vec3<f32>;
    var radial: vec3<f32>;
    var east: vec3<f32>;
    var axis: vec3<f32>;
    var side: vec3<f32>;
    var facing: f32;
    var t: f32;
    var p_4: vec3<f32>;
    var height: f32;
    var life: f32;
    var local_2: f32;
    var width: f32;
    var apex: f32;
    var uv_1: vec2<f32>;
    var a: vec4<f32>;
    var b: vec4<f32>;
    var arc: f32;
    var ds: vec3<f32>;
    var w: f32;
    var strands: vec3<f32>;
    var thread: f32;
    var haze: f32;
    var local_3: f32;
    var power: f32;
    var gain: f32;

    rd_1 = rd;
    q_1 = q;
    start_1 = start;
    stop_1 = stop;
    px_3 = px_2;
    flare_3 = flare_2;
    loop {
        let _e48 = i;
        if !((_e48 < 18i)) {
            break;
        }
        {
            let _e55 = i;
            let _e58 = uNova;
            if ((_e55 >= 10i) && (_e58.z > 0.5f)) {
                break;
            }
            let _e63 = i;
            id = f32(_e63);
            let _e66 = id;
            phi = (_e66 * 2.399963f);
            let _e70 = i;
            if (_e70 < 10i) {
                let _e76 = id;
                local = (-0.85f + (0.187f * _e76));
            } else {
                let _e82 = id;
                local = (-0.87f + (0.246f * (_e82 - 10f)));
            }
            let _e88 = local;
            y = _e88;
            let _e92 = y;
            let _e93 = y;
            limb = sqrt(max(0f, (1f - (_e92 * _e93))));
            let _e99 = i;
            if (_e99 == 0i) {
                local_1 = vec3<f32>(0.09683009f, 0.5946737f, 0.79811466f);
            } else {
                let _e111 = limb;
                let _e112 = phi;
                let _e115 = y;
                let _e116 = limb;
                let _e117 = phi;
                local_1 = vec3<f32>((_e111 * cos(_e112)), _e115, (_e116 * sin(_e117)));
            }
            let _e122 = local_1;
            radial = _e122;
            let _e124 = radial;
            let _e130 = unit3_(cross(_e124, vec3<f32>(0f, 1f, 0f)));
            east = _e130;
            let _e132 = east;
            let _e133 = radial;
            let _e135 = east;
            let _e139 = phi;
            let _e144 = unit3_((cross(_e132, _e133) + ((_e135 * 0.61f) * sin((3.13f * _e139)))));
            axis = _e144;
            let _e146 = radial;
            let _e147 = axis;
            side = cross(_e146, _e147);
            let _e150 = rd_1;
            let _e151 = side;
            facing = dot(_e150, _e151);
            let _e154 = facing;
            if (abs(_e154) < 0.056f) {
                continue;
            }
            let _e158 = q_1;
            let _e159 = side;
            let _e162 = facing;
            t = (-(dot(_e158, _e159)) / _e162);
            let _e165 = t;
            let _e166 = start_1;
            let _e168 = t;
            let _e169 = stop_1;
            if ((_e165 < _e166) || (_e168 > _e169)) {
                continue;
            }
            let _e172 = q_1;
            let _e173 = t;
            let _e174 = rd_1;
            p_4 = (_e172 + (_e173 * _e174));
            let _e178 = p_4;
            let _e179 = radial;
            height = (dot(_e178, _e179) - 0.977f);
            let _e186 = uMotion;
            let _e188 = phi;
            let _e190 = phi;
            life = (0.5f + (0.5f * dot(_e186.xy, vec2<f32>(cos(_e188), sin(_e190)))));
            let _e197 = i;
            if (_e197 == 0i) {
                local_2 = 0.197f;
            } else {
                let _e203 = life;
                local_2 = (0.071f + (0.041f * _e203));
            }
            let _e207 = local_2;
            width = _e207;
            let _e209 = width;
            let _e212 = life;
            let _e216 = flare_3;
            apex = (_e209 * ((0.873f + (0.631f * _e212)) + (0.53f * _e216)));
            let _e221 = p_4;
            let _e222 = axis;
            let _e224 = width;
            let _e226 = height;
            let _e227 = apex;
            uv_1 = vec2<f32>((dot(_e221, _e222) / _e224), (_e226 / _e227));
            let _e231 = height;
            let _e234 = uv_1;
            let _e235 = uv_1;
            if ((_e231 < 0f) || (dot(_e234, _e235) > 2.18f)) {
                continue;
            }
            let _e240 = p_4;
            let _e243 = uMotion;
            let _e248 = flux(((_e240 * 24.1f) + (_e243.xyz * 0.362f)));
            a = _e248;
            let _e250 = p_4;
            let _e253 = a;
            let _e258 = uMotion;
            let _e263 = flux((((_e250 * 91.2f) + (_e253.xyz * 1.21f)) + (_e258.zwx * 0.78f)));
            b = _e263;
            let _e265 = uv_1;
            let _e267 = a;
            let _e276 = b;
            arc = (length((_e265 + (0.073f * (_e267.xy - vec2(0.5f))))) + (0.049f * (_e276.z - 0.5f)));
            let _e283 = arc;
            let _e291 = a;
            ds = abs(((vec3(_e283) - vec3<f32>(1f, 0.895f, 0.746f)) - (0.083f * (_e291.zyx - vec3(0.5f)))));
            let _e301 = px_3;
            let _e302 = width;
            w = max(0.018f, (_e301 / _e302));
            let _e306 = ds;
            let _e308 = ds;
            let _e310 = w;
            let _e311 = w;
            strands = exp(((-(_e306) * _e308) / vec3((_e310 * _e311))));
            let _e317 = strands;
            let _e325 = w;
            thread = (dot(_e317, vec3<f32>(0.93f, 0.65f, 0.41f)) * min(1f, (0.032f / _e325)));
            let _e331 = arc;
            let _e341 = height;
            haze = ((0.392f * exp((-(abs((_e331 - 0.955f))) * 6.13f))) + (0.58f * exp((-(_e341) * 32f))));
            let _e349 = i;
            if (_e349 == 0i) {
                local_3 = 0.94f;
            } else {
                local_3 = 0.43f;
            }
            let _e355 = local_3;
            let _e357 = life;
            let _e361 = flare_3;
            power = ((_e355 + (0.58f * _e357)) + (0.61f * _e361));
            let _e367 = facing;
            let _e373 = arc;
            gain = (smoothstep(0.056f, 0.25f, abs(_e367)) * (1f - smoothstep(1.24f, 1.47f, _e373)));
            let _e378 = total;
            let _e379 = a;
            let _e383 = power;
            let _e385 = gain;
            let _e388 = b;
            let _e392 = haze;
            let _e393 = thread;
            total = (_e378 + ((((mix(copper, gold, vec3(_e379.z)) * _e383) * _e385) * (0.37f + _e388.y)) * (_e392 + _e393)));
        }
        continuing {
            let _e52 = i;
            i = (_e52 + 1i);
        }
    }
    let _e397 = total;
    return _e397;
}

fn corona(direction: vec3<f32>, r: f32, px_4: f32, flare_4: f32) -> vec3<f32> {
    var direction_1: vec3<f32>;
    var r_1: f32;
    var px_5: f32;
    var flare_5: f32;
    var tail: f32;
    var lat: f32;
    var advect: vec3<f32>;
    var field_1: vec4<f32>;
    var plume: vec4<f32>;
    var braid_1: vec4<f32>;
    var current: f32;
    var strand: f32;
    var jet: f32;
    var reach: f32;
    var live: f32;
    var edge_1: f32;
    var sheath: f32;
    var haze_1: f32;
    var spill: f32;
    var light: vec3<f32>;

    direction_1 = direction;
    r_1 = r;
    px_5 = px_4;
    flare_5 = flare_4;
    let _e40 = r_1;
    tail = max(0f, (_e40 - 1f));
    let _e45 = direction_1;
    lat = dot(_e45, pole);
    let _e48 = uMotion;
    let _e52 = direction_1;
    let _e53 = tail;
    advect = ((_e48.xyz * 0.41f) - ((_e52 * _e53) * 0.79f));
    let _e59 = direction_1;
    let _e62 = advect;
    let _e66 = flux(((_e59 * 9.73f) + (_e62 * 0.29f)));
    field_1 = _e66;
    let _e68 = direction_1;
    let _e71 = field_1;
    let _e76 = advect;
    let _e78 = flux((((_e68 * 30.4f) + (_e71.yzw * 1.74f)) + _e76));
    plume = _e78;
    let _e80 = direction_1;
    let _e83 = plume;
    let _e88 = advect;
    let _e92 = flux((((_e80 * 111.3f) + (_e83.wyz * 1.64f)) + (_e88 * 1.52f)));
    braid_1 = _e92;
    let _e95 = field_1;
    let _e99 = plume;
    let _e104 = braid_1;
    current = (((0.51f * _e95.z) + (0.33f * _e99.x)) + (0.16f * _e104.y));
    let _e111 = current;
    let _e119 = px_5;
    strand = mix(pow((0.43f + (1.17f * _e111)), 3.71f), 1f, smoothstep(0.008f, 0.127f, _e119));
    let _e123 = lat;
    jet = (pow(abs(_e123), 6f) * 0.67f);
    let _e131 = jet;
    let _e134 = field_1;
    let _e138 = flare_5;
    reach = (((0.22f + _e131) + (0.44f * _e134.z)) + (_e138 * 0.73f));
    let _e145 = uNova;
    live = smoothstep(0f, 3.8f, _e145.x);
    let _e149 = r_1;
    edge_1 = exp((-(abs((_e149 - 1f))) * 83f));
    let _e158 = tail;
    sheath = exp((-(_e158) * 10.5f));
    let _e164 = tail;
    let _e168 = reach;
    haze_1 = exp(((-(_e164) * 1.68f) / _e168));
    let _e173 = live;
    let _e176 = flare_5;
    spill = ((0.24f * _e173) + (0.25f * _e176));
    let _e181 = sheath;
    let _e184 = haze_1;
    let _e188 = strand;
    let _e190 = live;
    light = (((copper * ((0.45f * _e181) + (0.125f * _e184))) * _e188) * _e190);
    let _e193 = light;
    let _e194 = strand;
    let _e196 = edge_1;
    let _e199 = braid_1;
    let _e203 = live;
    light = (_e193 + ((((gold * _e194) * _e196) * (0.47f + _e199.w)) * _e203));
    let _e206 = light;
    let _e211 = spill;
    let _e213 = haze_1;
    let _e216 = plume;
    light = (_e206 + (((vec3<f32>(1f, 0.703f, 0.457f) * _e211) * _e213) * (0.57f + _e216.z)));
    let _e221 = light;
    let _e226 = strand;
    let _e231 = jet;
    let _e236 = tail;
    let _e242 = live;
    light = (_e221 + ((((vec3<f32>(0.574f, 0.45f, 0.69f) * (_e226 + 0.13f)) * (0.077f + (_e231 * 0.192f))) * exp((-(_e236) * 0.94f))) * _e242));
    let _e245 = light;
    let _e248 = r_1;
    let _e254 = r_1;
    return ((_e245 * smoothstep(0.965f, 1.001f, _e248)) * (1f - smoothstep(5.5f, 9f, _e254)));
}

fn chord(h2_: f32, radius: f32, width_1: f32, start_2: f32, stop_2: f32, side_1: f32) -> f32 {
    var h2_1: f32;
    var radius_1: f32;
    var width_2: f32;
    var start_3: f32;
    var stop_3: f32;
    var side_2: f32;
    var outer: f32;
    var inner: f32;
    var local_4: vec2<f32>;
    var pair: vec2<f32>;

    h2_1 = h2_;
    radius_1 = radius;
    width_2 = width_1;
    start_3 = start_2;
    stop_3 = stop_2;
    side_2 = side_1;
    let _e44 = radius_1;
    let _e45 = radius_1;
    let _e47 = h2_1;
    outer = sqrt(max(0f, ((_e44 * _e45) - _e47)));
    let _e53 = radius_1;
    let _e54 = width_2;
    let _e56 = radius_1;
    let _e57 = width_2;
    let _e60 = h2_1;
    inner = sqrt(max(0f, (((_e53 - _e54) * (_e56 - _e57)) - _e60)));
    let _e65 = side_2;
    if (_e65 > 0f) {
        let _e68 = inner;
        let _e69 = outer;
        local_4 = vec2<f32>(_e68, _e69);
    } else {
        let _e71 = outer;
        let _e73 = inner;
        local_4 = vec2<f32>(-(_e71), -(_e73));
    }
    let _e77 = local_4;
    pair = _e77;
    let _e80 = pair;
    let _e82 = stop_3;
    let _e84 = pair;
    let _e86 = start_3;
    return max(0f, (min(_e80.y, _e82) - max(_e84.x, _e86)));
}

fn wave(rd_2: vec3<f32>, q_2: vec3<f32>, start_4: f32, stop_4: f32, radius_2: f32, px_6: f32) -> vec3<f32> {
    var rd_3: vec3<f32>;
    var q_3: vec3<f32>;
    var start_5: f32;
    var stop_5: f32;
    var radius_3: f32;
    var px_7: f32;
    var v: vec3<f32>;
    var h2_2: f32;
    var a_1: f32;
    var b_1: f32;
    var light_1: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var local_5: f32;
    var side_3: f32;
    var slope: f32;
    var t_1: f32;
    var p_5: vec3<f32>;
    var drift: vec4<f32>;
    var twist: vec4<f32>;
    var fold: vec4<f32>;
    var shape: f32;
    var outer_1: f32;
    var thick: f32;
    var front: f32;
    var bloom: f32;
    var wind: f32;
    var after: f32;
    var haze_2: f32;
    var knot: f32;
    var glow: f32;
    var leading: vec3<f32>;
    var trailing: vec3<f32>;
    var veil: vec3<f32>;

    rd_3 = rd_2;
    q_3 = q_2;
    start_5 = start_4;
    stop_5 = stop_4;
    radius_3 = radius_2;
    px_7 = px_6;
    let _e43 = q_3;
    let _e44 = radius_3;
    v = (_e43 / vec3(_e44));
    let _e48 = v;
    let _e49 = v;
    h2_2 = dot(_e48, _e49);
    let _e52 = start_5;
    let _e53 = radius_3;
    a_1 = (_e52 / _e53);
    let _e56 = stop_5;
    let _e57 = radius_3;
    b_1 = (_e56 / _e57);
    let _e60 = h2_2;
    let _e63 = a_1;
    let _e67 = b_1;
    if (((_e60 > 1.23f) || (_e63 > 1.11f)) || (_e67 < -1.11f)) {
        return vec3(0f);
    }
    loop {
        let _e79 = i_1;
        if !((_e79 < 2i)) {
            break;
        }
        {
            let _e86 = i_1;
            if (_e86 == 0i) {
                local_5 = -1f;
            } else {
                local_5 = 1f;
            }
            let _e93 = local_5;
            side_3 = _e93;
            let _e95 = i_1;
            let _e98 = a_1;
            let _e102 = i_1;
            let _e105 = b_1;
            if (((_e95 == 0i) && (_e98 >= 0f)) || ((_e102 == 1i) && (_e105 <= 0f))) {
                continue;
            }
            let _e111 = h2_2;
            slope = (1f - _e111);
            let _e114 = side_3;
            let _e116 = slope;
            let _e117 = slope;
            let _e118 = slope;
            t_1 = (_e114 * sqrt((0.5f * (_e116 + sqrt(((_e117 * _e118) + 0.00076f))))));
            let _e128 = v;
            let _e129 = rd_3;
            let _e130 = t_1;
            let _e131 = a_1;
            let _e132 = b_1;
            p_5 = (_e128 + (_e129 * clamp(_e130, _e131, _e132)));
            let _e137 = p_5;
            let _e140 = uMotion;
            let _e145 = flux(((_e137 * 4.82f) + (_e140.xyz * 0.11f)));
            drift = _e145;
            let _e147 = p_5;
            let _e150 = drift;
            let _e155 = uMotion;
            let _e160 = flux((((_e147 * 17.35f) + (_e150.xyw * 2.12f)) + (_e155.zwx * 0.27f)));
            twist = _e160;
            let _e162 = p_5;
            let _e165 = twist;
            let _e170 = flux(((_e162 * 59.6f) + (_e165.wzy * 1.423f)));
            fold = _e170;
            let _e173 = drift;
            let _e179 = twist;
            let _e186 = fold;
            shape = (((0.041f * (_e173.y - 0.5f)) + (0.019f * (_e179.x - 0.5f))) + (0.009f * (_e186.w - 0.5f)));
            let _e194 = shape;
            outer_1 = (1f + _e194);
            let _e198 = px_7;
            let _e199 = radius_3;
            thick = max(0.008f, (_e198 / _e199));
            let _e203 = h2_2;
            let _e204 = outer_1;
            let _e205 = thick;
            let _e206 = a_1;
            let _e207 = b_1;
            let _e208 = side_3;
            let _e209 = chord(_e203, _e204, _e205, _e206, _e207, _e208);
            let _e211 = thick;
            front = (_e209 * (0.008f / _e211));
            let _e215 = h2_2;
            let _e216 = outer_1;
            let _e220 = a_1;
            let _e221 = b_1;
            let _e222 = side_3;
            let _e223 = chord(_e215, (_e216 + 0.009f), 0.05f, _e220, _e221, _e222);
            bloom = _e223;
            let _e225 = h2_2;
            let _e226 = outer_1;
            let _e230 = a_1;
            let _e231 = b_1;
            let _e232 = side_3;
            let _e233 = chord(_e225, (_e226 - 0.023f), 0.085f, _e230, _e231, _e232);
            wind = _e233;
            let _e235 = h2_2;
            let _e238 = shape;
            let _e242 = a_1;
            let _e243 = b_1;
            let _e244 = side_3;
            let _e245 = chord(_e235, (0.912f + (2.23f * _e238)), 0.019f, _e242, _e243, _e244);
            after = _e245;
            let _e247 = h2_2;
            let _e250 = shape;
            let _e254 = a_1;
            let _e255 = b_1;
            let _e256 = side_3;
            let _e257 = chord(_e247, (1.062f + (1.31f * _e250)), 0.069f, _e254, _e255, _e256);
            haze_2 = _e257;
            let _e260 = drift;
            let _e264 = twist;
            let _e269 = fold;
            knot = (((0.31f * _e260.x) + (0.44f * _e264.y)) + (0.25f * _e269.z));
            let _e276 = knot;
            let _e278 = knot;
            let _e280 = knot;
            glow = (0.135f + (((3.53f * _e276) * _e278) * _e280));
            let _e288 = twist;
            leading = mix(ice, vec3<f32>(0.77f, 0.902f, 1f), vec3(_e288.w));
            let _e297 = fold;
            trailing = mix(vec3<f32>(0.61f, 0.094f, 0.038f), gold, vec3(_e297.z));
            let _e306 = drift;
            veil = mix(vec3<f32>(0.345f, 0.101f, 0.489f), ice, vec3(_e306.z));
            let _e311 = light_1;
            let _e312 = leading;
            let _e313 = front;
            let _e316 = bloom;
            let _e321 = trailing;
            let _e322 = wind;
            let _e325 = after;
            let _e331 = veil;
            let _e332 = haze_2;
            let _e337 = glow;
            light_1 = (_e311 + ((((_e312 * ((_e313 * 5.61f) + (_e316 * 0.81f))) + (_e321 * ((_e322 * 0.53f) + (_e325 * 1.67f)))) + ((_e331 * _e332) * 0.54f)) * _e337));
        }
        continuing {
            let _e83 = i_1;
            i_1 = (_e83 + 1i);
        }
    }
    let _e340 = light_1;
    return _e340;
}

fn outflow(rd_4: vec3<f32>, q_4: vec3<f32>, start_6: f32, stop_6: f32, age_1: f32) -> vec4<f32> {
    var rd_5: vec3<f32>;
    var q_5: vec3<f32>;
    var start_7: f32;
    var stop_7: f32;
    var age_2: f32;
    var t_2: f32;
    var radius_4: f32;
    var v_1: vec3<f32>;
    var h2_3: f32;
    var l: f32;
    var a_2: f32;
    var b_2: f32;
    var local_6: f32;
    var count: f32;
    var stepSize: f32;
    var light_2: vec3<f32> = vec3(0f);
    var depth: f32 = 0f;
    var i_2: i32 = 0i;
    var p_6: vec3<f32>;
    var r_2: f32;
    var n_2: vec3<f32>;
    var lat_1: f32;
    var mass: vec4<f32>;
    var knots: vec4<f32>;
    var z: f32;
    var dust: f32;
    var shell: f32;
    var bell: f32;
    var ring: f32;
    var skirt: f32;
    var hot: f32;
    var rift: f32;
    var gas: f32;
    var field_2: f32;
    var local_7: f32;
    var detail: f32;
    var fiber: vec4<f32>;
    var line_1: f32;
    var density: f32;
    var hue: vec3<f32>;
    var c: vec3<f32>;

    rd_5 = rd_4;
    q_5 = q_4;
    start_7 = start_6;
    stop_7 = stop_6;
    age_2 = age_1;
    let _e42 = age_2;
    t_2 = max(0f, (_e42 - 3f));
    let _e49 = t_2;
    let _e53 = t_2;
    radius_4 = (1f + ((0.282f * _e49) / (1f + (0.026f * _e53))));
    let _e59 = q_5;
    let _e60 = radius_4;
    v_1 = (_e59 / vec3(_e60));
    let _e64 = v_1;
    let _e65 = v_1;
    h2_3 = dot(_e64, _e65);
    let _e68 = h2_3;
    if (_e68 > 1.239f) {
        return vec4(0f);
    }
    let _e75 = h2_3;
    l = sqrt(max(0f, (1.239f - _e75)));
    let _e80 = start_7;
    let _e81 = radius_4;
    let _e83 = l;
    a_2 = max((_e80 / _e81), -(_e83));
    let _e87 = stop_7;
    let _e88 = radius_4;
    let _e90 = l;
    b_2 = min((_e87 / _e88), _e90);
    let _e93 = b_2;
    let _e94 = a_2;
    if (_e93 <= _e94) {
        return vec4(0f);
    }
    let _e98 = uNova;
    if (_e98.z > 0.5f) {
        local_6 = 8f;
    } else {
        local_6 = 16f;
    }
    let _e105 = local_6;
    count = _e105;
    let _e107 = b_2;
    let _e108 = a_2;
    let _e110 = count;
    stepSize = ((_e107 - _e108) / _e110);
    loop {
        let _e120 = i_2;
        if !((_e120 < 16i)) {
            break;
        }
        {
            let _e127 = i_2;
            let _e129 = count;
            if (f32(_e127) >= _e129) {
                break;
            }
            let _e131 = v_1;
            let _e132 = a_2;
            let _e133 = i_2;
            let _e137 = stepSize;
            let _e140 = rd_5;
            p_6 = (_e131 + ((_e132 + ((f32(_e133) + 0.5f) * _e137)) * _e140));
            let _e144 = p_6;
            r_2 = length(_e144);
            let _e147 = r_2;
            if (_e147 < 0.25f) {
                continue;
            }
            let _e150 = p_6;
            let _e151 = r_2;
            n_2 = (_e150 / vec3(_e151));
            let _e155 = n_2;
            lat_1 = dot(_e155, pole);
            let _e159 = n_2;
            let _e162 = p_6;
            let _e165 = uMotion;
            let _e170 = flux((((3.23f * _e159) + (1.62f * _e162)) + (_e165.xyz * 0.19f)));
            mass = _e170;
            let _e173 = n_2;
            let _e176 = p_6;
            let _e179 = mass;
            let _e184 = uMotion;
            let _e189 = flux(((((10.47f * _e173) + (3.41f * _e176)) + (_e179.yzw * 2.112f)) + (_e184.zwx * 0.341f)));
            knots = _e189;
            let _e191 = lat_1;
            let _e193 = mass;
            let _e200 = knots;
            z = ((_e191 + (0.156f * (_e193.x - 0.5f))) + (0.05f * (_e200.w - 0.5f)));
            let _e207 = mass;
            let _e211 = knots;
            dust = ((_e207.z * 0.56f) + (_e211.x * 0.44f));
            let _e219 = z;
            let _e221 = z;
            let _e225 = mass;
            let _e232 = knots;
            shell = (((0.584f + ((0.373f * _e219) * _e221)) + (0.249f * (_e225.y - 0.5f))) + (0.134f * (_e232.z - 0.5f)));
            let _e239 = r_2;
            let _e240 = shell;
            bell = ((_e239 - _e240) * 6.9f);
            let _e245 = r_2;
            let _e249 = mass;
            ring = (((_e245 - 0.77f) + (0.16f * (_e249.w - 0.5f))) * 9.1f);
            let _e258 = ring;
            let _e260 = ring;
            let _e263 = z;
            let _e265 = z;
            skirt = exp(((-(_e258) * _e260) - ((38f * _e263) * _e265)));
            let _e270 = bell;
            let _e272 = bell;
            hot = exp((-(_e270) * _e272));
            let _e278 = z;
            let _e283 = mass;
            rift = smoothstep(0.03f, 0.294f, abs(((abs(_e278) - 0.39f) + (0.114f * (_e283.w - 0.5f)))));
            let _e292 = hot;
            let _e295 = z;
            let _e302 = rift;
            let _e307 = skirt;
            gas = (((_e292 * (0.42f + (0.59f * abs(_e295)))) * (0.2f + (0.93f * _e302))) + (0.79f * _e307));
            let _e311 = gas;
            if (_e311 < 0.008f) {
                continue;
            }
            field_2 = 1f;
            let _e316 = uNova;
            if (_e316.z > 0.5f) {
                let _e322 = gas;
                local_7 = smoothstep(0.094f, 0.273f, _e322);
            } else {
                local_7 = 1f;
            }
            let _e326 = local_7;
            detail = _e326;
            let _e328 = detail;
            if (_e328 > 0f) {
                {
                    let _e332 = n_2;
                    let _e335 = p_6;
                    let _e338 = knots;
                    let _e343 = uMotion;
                    let _e348 = flux(((((38.1f * _e332) + (4.19f * _e335)) + (_e338.xyz * 1.93f)) + (_e343.zwx * 0.482f)));
                    fiber = _e348;
                    let _e352 = fiber;
                    let _e357 = fiber;
                    let _e360 = knots;
                    line_1 = ((0.32f + (1.54f * _e352.z)) + (1.47f * exp((-(abs(((_e357.x + (0.44f * _e360.z)) - 0.731f))) * 16f))));
                    let _e375 = line_1;
                    let _e376 = detail;
                    field_2 = mix(1f, _e375, _e376);
                }
            }
            let _e378 = gas;
            let _e379 = field_2;
            let _e381 = stepSize;
            let _e384 = dust;
            density = (((_e378 * _e379) * _e381) * pow(max(0f, (_e384 * 1.72f)), 3.7f));
            let _e401 = z;
            hue = mix(vec3<f32>(0.11f, 0.072f, 0.237f), vec3<f32>(0.209f, 0.64f, 0.928f), vec3((0.26f + (abs(_e401) * 0.74f))));
            let _e409 = hue;
            let _e418 = knots;
            let _e424 = dust;
            let _e426 = skirt;
            let _e430 = lat_1;
            c = mix(_e409, mix(vec3<f32>(0.662f, 0.126f, 0.041f), vec3<f32>(1f, 0.681f, 0.262f), vec3(_e418.y)), vec3(smoothstep(0.373f, 0.712f, ((_e424 + (0.23f * _e426)) - (0.172f * abs(_e430))))));
            let _e438 = light_2;
            let _e439 = c;
            let _e440 = density;
            let _e443 = depth;
            light_2 = (_e438 + ((_e439 * _e440) * (1f - _e443)));
            let _e447 = depth;
            let _e449 = depth;
            let _e452 = density;
            depth = (_e447 + ((1f - _e449) * (1f - exp((-(_e452) * 0.74f)))));
        }
        continuing {
            let _e124 = i_2;
            i_2 = (_e124 + 1i);
        }
    }
    let _e460 = light_2;
    let _e461 = depth;
    return vec4<f32>(_e460.x, _e460.y, _e460.z, _e461);
}

fn pv_main() {
    var ro: vec3<f32>;
    var rd_6: vec3<f32>;
    var d_1: f32;
    var px_8: f32;
    var age_3: f32;
    var shock: f32;
    var boost: f32;
    var flare_6: f32;
    var flash: f32;
    var cloud: f32;
    var start_8: f32;
    var q_6: vec3<f32>;
    var h: f32;
    var local_8: f32;
    var reach_1: f32;
    var distant: f32;
    var pointSource: vec4<f32> = vec4(0f);
    var footprint: f32;
    var s: f32;
    var core: f32;
    var halo: f32;
    var response: f32;
    var flatten: f32;
    var scale: vec3<f32>;
    var s_1: vec3<f32>;
    var u: vec3<f32>;
    var closest: vec3<f32>;
    var r_3: f32;
    var axis_1: f32;
    var aa: f32;
    var disc: f32;
    var mu_2: f32;
    var stop_8: f32 = 1000000f;
    var result_1: vec4<f32> = vec4(0f);
    var inside: bool;
    var local_9: f32;
    var n_3: vec3<f32>;
    var local_10: f32;
    var glow_1: vec3<f32> = vec3(0f);
    var glare: f32;
    var dust_1: vec4<f32>;
    var rgb: vec3<f32>;
    var over: vec3<f32>;

    let _e31 = uObserver;
    ro = _e31.xyz;
    let _e34 = uLocal;
    let _e35 = vRay_1;
    rd_6 = normalize((_e34 * _e35));
    let _e39 = ro;
    d_1 = length(_e39);
    let _e43 = rd_6;
    let _e44 = dpdx(_e43);
    let _e46 = rd_6;
    let _e47 = pv_dFdy_2(_e46);
    let _e50 = d_1;
    px_8 = max(0.00001f, (max(length(_e44), length(_e47)) * _e50));
    let _e54 = uNova;
    age_3 = _e54.x;
    let _e57 = uNova;
    shock = _e57.y;
    let _e61 = uNova;
    boost = (1f - (_e61.w * 0.71f));
    let _e69 = age_3;
    let _e74 = age_3;
    let _e78 = boost;
    flare_6 = ((smoothstep(2.14f, 3.84f, _e69) * (1f - smoothstep(4f, 8.42f, _e74))) * _e78);
    let _e83 = age_3;
    let _e88 = age_3;
    flash = (smoothstep(2.8f, 3.74f, _e83) * (1f - smoothstep(15f, 27f, _e88)));
    let _e95 = age_3;
    let _e100 = age_3;
    cloud = (smoothstep(3.45f, 7.8f, _e95) * (1f - smoothstep(22f, 44f, _e100)));
    let _e105 = ro;
    let _e106 = rd_6;
    start_8 = dot(_e105, _e106);
    let _e109 = rd_6;
    let _e110 = ro;
    let _e111 = rd_6;
    q_6 = cross(_e109, cross(_e110, _e111));
    let _e115 = q_6;
    h = length(_e115);
    let _e119 = flash;
    if (_e119 > 0f) {
        let _e122 = shock;
        local_8 = (_e122 * 1.113f);
    } else {
        local_8 = 0f;
    }
    let _e127 = local_8;
    let _e129 = px_8;
    reach_1 = max(max(9f, _e127), (_e129 * 7f));
    let _e134 = age_3;
    let _e137 = h;
    let _e138 = reach_1;
    let _e141 = start_8;
    let _e142 = reach_1;
    if (((_e134 <= 0f) || (_e137 > _e138)) || (_e141 > _e142)) {
        discard;
    }
    let _e147 = px_8;
    distant = smoothstep(0.28f, 1.16f, _e147);
    let _e153 = distant;
    if (_e153 > 0f) {
        {
            let _e156 = start_8;
            if (_e156 >= 0f) {
                discard;
            }
            let _e160 = px_8;
            footprint = max(1f, _e160);
            let _e163 = h;
            let _e164 = footprint;
            s = (_e163 / _e164);
            let _e167 = s;
            let _e169 = s;
            core = exp((-(_e167) * _e169));
            let _e175 = s;
            let _e181 = s;
            halo = (exp((-0.72f * _e175)) * (1f - smoothstep(4f, 7f, _e181)));
            let _e190 = px_8;
            let _e197 = age_3;
            response = ((0.34f + (0.66f * min(1f, (4f / _e190)))) * smoothstep(0.3f, 3.8f, _e197));
            let _e205 = core;
            let _e217 = halo;
            let _e220 = response;
            let _e221 = (((vec3<f32>(1f, 0.89f, 0.621f) * _e205) + (vec3<f32>(0.286f, 0.16445f, 0.060060002f) * _e217)) * _e220);
            let _e222 = core;
            let _e223 = response;
            pointSource = vec4<f32>(_e221.x, _e221.y, _e221.z, (_e222 * _e223));
            let _e229 = distant;
            if (_e229 >= 1f) {
                {
                    let _e232 = pointSource;
                    pv_fragColor = _e232;
                    return;
                }
            }
        }
    }
    let _e233 = uObserver;
    let _e238 = age_3;
    flatten = mix(_e233.w, 1f, smoothstep(2.12f, 4.87f, _e238));
    let _e243 = flatten;
    scale = vec3<f32>(1f, _e243, 1f);
    let _e247 = ro;
    let _e248 = scale;
    s_1 = (_e247 * _e248);
    let _e251 = rd_6;
    let _e252 = scale;
    u = normalize((_e251 * _e252));
    let _e256 = u;
    let _e257 = s_1;
    let _e258 = u;
    closest = cross(_e256, cross(_e257, _e258));
    let _e262 = closest;
    r_3 = length(_e262);
    let _e265 = s_1;
    let _e266 = u;
    axis_1 = dot(_e265, _e266);
    let _e269 = px_8;
    aa = clamp((_e269 * 0.65f), 0.00005f, 0.4f);
    let _e278 = aa;
    let _e281 = aa;
    let _e283 = r_3;
    let _e286 = axis_1;
    disc = ((1f - smoothstep((1f - _e278), (1f + _e281), _e283)) * step(_e286, 0f));
    let _e293 = r_3;
    let _e294 = r_3;
    mu_2 = sqrt(max(0f, (1f - (_e293 * _e294))));
    let _e305 = disc;
    let _e308 = s_1;
    let _e309 = s_1;
    if ((_e305 > 0f) || (dot(_e308, _e309) < 1f)) {
        {
            let _e314 = s_1;
            let _e315 = s_1;
            inside = (dot(_e314, _e315) < 1f);
            let _e320 = closest;
            let _e321 = u;
            let _e322 = inside;
            if _e322 {
                let _e323 = mu_2;
                local_9 = _e323;
            } else {
                let _e324 = mu_2;
                local_9 = -(_e324);
            }
            let _e327 = local_9;
            let _e330 = unit3_((_e320 + (_e321 * _e327)));
            n_3 = _e330;
            let _e332 = inside;
            if _e332 {
                disc = 1f;
            }
            let _e334 = n_3;
            let _e335 = mu_2;
            let _e336 = px_8;
            let _e337 = flare_6;
            let _e338 = photosphere(_e334, _e335, _e336, _e337);
            let _e339 = disc;
            result_1 = (_e338 * _e339);
            let _e341 = disc;
            if (_e341 > 0.5f) {
                let _e344 = inside;
                if _e344 {
                    let _e345 = start_8;
                    local_10 = _e345;
                } else {
                    let _e346 = start_8;
                    let _e348 = axis_1;
                    let _e350 = mu_2;
                    let _e352 = rd_6;
                    let _e353 = scale;
                    local_10 = (_e346 + max(0f, ((-(_e348) - _e350) / length((_e352 * _e353)))));
                }
                let _e360 = local_10;
                stop_8 = _e360;
            }
        }
    }
    let _e364 = axis_1;
    let _e367 = r_3;
    if ((_e364 < 0f) && (_e367 < 9f)) {
        {
            let _e371 = r_3;
            if (_e371 > 0.965f) {
                let _e374 = glow_1;
                let _e375 = closest;
                let _e377 = r_3;
                let _e381 = r_3;
                let _e382 = px_8;
                let _e383 = flare_6;
                let _e384 = corona((_e375 / vec3(max(0.001f, _e377))), _e381, _e382, _e383);
                glow_1 = (_e374 + _e384);
            }
            let _e386 = age_3;
            let _e389 = h;
            let _e393 = h;
            let _e397 = px_8;
            if ((((_e386 > 2f) && (_e389 > 0.86f)) && (_e393 < 1.53f)) && (_e397 < 0.086f)) {
                let _e401 = glow_1;
                let _e402 = rd_6;
                let _e403 = q_6;
                let _e404 = start_8;
                let _e405 = stop_8;
                let _e406 = px_8;
                let _e407 = flare_6;
                let _e408 = arches(_e402, _e403, _e404, _e405, _e406, _e407);
                let _e411 = age_3;
                let _e417 = px_8;
                glow_1 = (_e401 + ((_e408 * smoothstep(2f, 4f, _e411)) * (1f - smoothstep(0.044f, 0.086f, _e417))));
            }
            let _e425 = r_3;
            let _e430 = flare_6;
            let _e434 = r_3;
            glare = ((0.148f * exp((-0.51f * _e425))) + ((0.18f * _e430) * exp((-0.45f * _e434))));
            let _e440 = glow_1;
            let _e445 = glare;
            let _e449 = age_3;
            let _e455 = r_3;
            glow_1 = (_e440 + (((vec3<f32>(1f, 0.593f, 0.309f) * _e445) * smoothstep(0.7f, 3.8f, _e449)) * (1f - smoothstep(5.5f, 9f, _e455))));
        }
    }
    let _e460 = cloud;
    if (_e460 > 0f) {
        {
            let _e463 = rd_6;
            let _e464 = q_6;
            let _e465 = start_8;
            let _e466 = stop_8;
            let _e467 = age_3;
            let _e468 = outflow(_e463, _e464, _e465, _e466, _e467);
            let _e469 = cloud;
            dust_1 = (_e468 * _e469);
            let _e472 = result_1;
            let _e474 = result_1;
            let _e477 = dust_1;
            let _e482 = (_e474.xyz * (1f - (_e477.w * 0.31f)));
            result_1.x = _e482.x;
            result_1.y = _e482.y;
            result_1.z = _e482.z;
            let _e489 = glow_1;
            let _e491 = dust_1;
            let _e497 = dust_1;
            glow_1 = ((_e489 * (1f - (_e491.w * 0.68f))) + (_e497.xyz * 1.28f));
            let _e503 = result_1;
            let _e505 = dust_1;
            let _e508 = result_1;
            result_1.w = (_e503.w + (_e505.w * (1f - _e508.w)));
        }
    }
    let _e513 = flash;
    if (_e513 > 0f) {
        let _e516 = glow_1;
        let _e517 = rd_6;
        let _e518 = q_6;
        let _e519 = start_8;
        let _e520 = stop_8;
        let _e521 = shock;
        let _e522 = px_8;
        let _e523 = wave(_e517, _e518, _e519, _e520, _e521, _e522);
        let _e524 = flash;
        let _e528 = boost;
        glow_1 = (_e516 + ((_e523 * _e524) * (0.5f + (0.5f * _e528))));
    }
    let _e533 = result_1;
    let _e535 = glow_1;
    rgb = (_e533.xyz + _e535);
    let _e538 = rgb;
    over = max((_e538 - vec3(0.773f)), vec3(0f));
    let _e546 = rgb;
    let _e552 = over;
    rgb = (min(_e546, vec3(0.773f)) + (0.227f * (vec3(1f) - exp((-(_e552) / vec3(0.227f))))));
    let _e562 = rgb;
    let _e563 = result_1;
    let _e572 = pointSource;
    let _e573 = distant;
    pv_fragColor = mix(vec4<f32>(_e562.x, _e562.y, _e562.z, clamp(_e563.w, 0f, 1f)), _e572, vec4(_e573));
    return;
}

fn main_1() {
    let _e31 = pv_uniforms;
    uLocal = _e31.pv_uLocal;
    let _e33 = pv_uniforms;
    uObserver = _e33.pv_uObserver;
    let _e35 = pv_uniforms;
    uNova = _e35.pv_uNova;
    let _e37 = pv_uniforms;
    uMotion = _e37.pv_uMotion;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e46 = pv_fragColor;
    return FragmentOutput(_e46);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`uLocal`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`uObserver`,type:`vec4`,count:1,array:!1,offset:128,stride:16,columns:1,rows:4,kind:`float`},{name:`uNova`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`uMotion`,type:`vec4`,count:1,array:!1,offset:160,stride:16,columns:1,rows:4,kind:`float`}],uniformByteLength:176,textures:[{name:`uFlux`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};