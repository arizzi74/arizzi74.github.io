var e={label:`jovian-nova`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_uLocal: mat3x3<f32>,
    pv_foregroundA: vec4<f32>,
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

    let _e29 = position_1;
    let _e31 = uClip;
    let _e34 = uClip;
    p = ((_e29.xy * _e31.zw) + _e34.xy);
    let _e38 = p;
    vScreen = _e38;
    let _e39 = uLook;
    let _e40 = uRight;
    let _e41 = p;
    let _e44 = uSize;
    let _e48 = uUp;
    let _e49 = p;
    let _e52 = uSize;
    vRay = ((_e39 + ((_e40 * _e41.x) * _e44.x)) + ((_e48 * _e49.y) * _e52.y));
    let _e57 = p;
    gl_Position = vec4<f32>(_e57.x, _e57.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e30 = pv_uniforms;
    uRight = _e30.pv_uRight;
    let _e32 = pv_uniforms;
    uUp = _e32.pv_uUp;
    let _e34 = pv_uniforms;
    uLook = _e34.pv_uLook;
    let _e36 = pv_uniforms;
    uSize = _e36.pv_uSize;
    let _e38 = pv_uniforms;
    uClip = _e38.pv_uClip;
    pv_main();
    let _e41 = gl_Position;
    let _e43 = gl_Position;
    gl_Position.z = ((_e41.z + _e43.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e40 = vRay;
    let _e42 = vScreen;
    let _e44 = gl_Position;
    return VertexOutput(_e40, _e42, _e44);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_uLocal: mat3x3<f32>,
    pv_foregroundA: vec4<f32>,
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
var<private> foregroundA: vec4<f32>;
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
    let _e32 = value_1;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e32 = value_3;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e32 = value_5;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e32 = value_7;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn unit3_(p: vec3<f32>) -> vec3<f32> {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e36 = p_1;
    let _e38 = p_1;
    let _e39 = p_1;
    return (_e36 * inverseSqrt(max(0.000000000001f, dot(_e38, _e39))));
}

fn flux(p_2: vec3<f32>) -> vec4<f32> {
    var p_3: vec3<f32>;
    var cell: vec3<f32>;
    var f: vec3<f32>;
    var uv: vec2<f32>;

    p_3 = p_2;
    let _e36 = p_3;
    cell = floor(_e36);
    let _e39 = p_3;
    f = fract(_e39);
    let _e42 = f;
    let _e43 = f;
    let _e47 = f;
    f = ((_e42 * _e43) * (vec3(3f) - (2f * _e47)));
    let _e52 = cell;
    let _e54 = cell;
    let _e61 = f;
    uv = ((((_e52.xy + (_e54.z * vec2<f32>(37f, 17f))) + _e61.xy) + vec2(0.5f)) / vec2(256f));
    let _e71 = uv;
    let _e73 = textureSampleLevel(pv_uFlux_texture, pv_uFlux_sampler, _e71, 0f);
    let _e74 = uv;
    let _e87 = textureSampleLevel(pv_uFlux_texture, pv_uFlux_sampler, (_e74 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e88 = f;
    return mix(_e73, _e87, vec4(_e88.z));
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
    let _e42 = uNova;
    age = _e42.x;
    let _e45 = uMotion;
    flow = _e45.xyz;
    let _e48 = n_1;
    let _e52 = flow;
    let _e55 = flux(((_e48 * 3.79f) + (0.31f * _e52)));
    eddy = _e55;
    let _e57 = n_1;
    let _e61 = eddy;
    let _e66 = flow;
    let _e69 = flux((((_e57 * 10.4f) + (2.25f * _e61.zyx)) + (0.47f * _e66)));
    band = _e69;
    let _e71 = eddy;
    let _e78 = band;
    curl = (((_e71.xyz - vec3(0.5f)) * 3.02f) + (_e78.zyx - vec3(0.5f)));
    let _e85 = n_1;
    let _e88 = curl;
    let _e93 = flow;
    let _e96 = flux((((_e85 * 32.1f) + (_e88 * 2.35f)) + (0.68f * _e93)));
    sheet = _e96;
    let _e98 = n_1;
    let _e101 = sheet;
    let _e106 = curl;
    let _e110 = uMotion;
    let _e113 = flux(((((_e98 * 97.6f) + (_e101.yzw * 1.76f)) + (_e106 * 4f)) + _e110.zwx));
    braid = _e113;
    let _e115 = eddy;
    let _e118 = band;
    let _e123 = sheet;
    let _e128 = braid;
    branch = (((_e115.x + (0.33f * _e118.w)) + (0.104f * _e123.y)) + (0.042f * _e128.z));
    let _e133 = eddy;
    let _e140 = band;
    let _e145 = sheet;
    wake = ((dot(_e133.zw, vec2<f32>(0.64f, 0.36f)) + (0.182f * _e140.y)) + (0.074f * _e145.z));
    let _e150 = n_1;
    let _e157 = branch;
    lead = (dot(_e150, vec3<f32>(0.19f, 0.35f, 0.23f)) + (0.77f * (_e157 - 0.72f)));
    let _e165 = age;
    let _e166 = lead;
    on = smoothstep(2.07f, 3.54f, (_e165 + _e166));
    let _e172 = age;
    let _e174 = lead;
    opening = smoothstep(0f, 2.8f, (_e172 + (0.33f * _e174)));
    let _e182 = age;
    if (_e182 < 4.8f) {
        {
            let _e185 = branch;
            let _e189 = wake;
            d = min(abs((_e185 - 0.736f)), (abs((_e189 - 0.621f)) * 1.37f));
            let _e197 = d;
            let _e201 = opening;
            let _e204 = px_1;
            fracture = exp((-(_e197) / ((0.0036f + (0.017f * _e201)) + (_e204 * 0.76f))));
            let _e211 = d;
            let _e217 = sheet;
            heat = (exp((-(_e211) * 11.7f)) * (0.3f + _e217.w));
            let _e224 = age;
            let _e228 = band;
            line = (smoothstep(0.03f, 1.9f, _e224) * (0.48f + (0.64f * _e228.z)));
            let _e234 = heat;
            let _e238 = fracture;
            let _e241 = opening;
            let _e245 = line;
            seam = ((((copper * _e234) * 0.72f) + ((gold * _e238) * (1f + _e241))) * _e245);
            let _e248 = seam;
            let _e253 = opening;
            let _e257 = band;
            seam = (_e248 + (((vec3<f32>(0.91f, 0.077f, 0.014f) * pow(_e253, 3f)) * _e257.z) * 1.15f));
            let _e263 = seam;
            let _e265 = line;
            let _e267 = fracture;
            let _e269 = heat;
            result = vec4<f32>(_e263.x, _e263.y, _e263.z, ((0.38f * _e265) * (_e267 + (0.28f * _e269))));
        }
    }
    let _e277 = on;
    if (_e277 > 0f) {
        {
            let _e280 = px_1;
            let _e281 = mu_1;
            texel = (_e280 * inverseSqrt(max(_e281, 0.054f)));
            let _e290 = texel;
            resolution = (1f - smoothstep(0.007f, 0.039f, _e290));
            let _e296 = sheet;
            let _e299 = braid;
            filament = exp((-14f * abs(((_e296.x + (0.225f * _e299.z)) - 0.65f))));
            let _e309 = braid;
            cells = (_e309.x - 0.5f);
            let _e317 = texel;
            fine = (1f - smoothstep(0.0012f, 0.008f, _e317));
            let _e321 = fine;
            if (_e321 > 0f) {
                {
                    let _e324 = n_1;
                    let _e327 = braid;
                    let _e332 = flow;
                    let _e336 = flux((((_e324 * 311.2f) + (_e327.yzw * 1.76f)) + (_e332 * 1.3f)));
                    grain = _e336;
                    let _e338 = cells;
                    let _e339 = fine;
                    let _e340 = grain;
                    cells = (_e338 + ((_e339 * (_e340.w - 0.5f)) * 0.84f));
                    let _e348 = texel;
                    let _e351 = uNova;
                    if ((_e348 < 0.0026f) && (_e351.z < 0.5f)) {
                        let _e356 = cells;
                        let _e361 = texel;
                        let _e365 = n_1;
                        let _e368 = grain;
                        let _e373 = uMotion;
                        let _e378 = flux((((_e365 * 877.4f) + (_e368.xyz * 1.7f)) + (_e373.zwx * 2.1f)));
                        cells = (_e356 + ((0.52f * (1f - smoothstep(0.0008f, 0.0026f, _e361))) * (_e378.z - 0.5f)));
                    }
                }
            }
            let _e387 = eddy;
            let _e391 = band;
            let _e396 = sheet;
            let _e401 = braid;
            spot = smoothstep(0.736f, 0.835f, ((((0.47f * _e387.y) + (0.33f * _e391.x)) + (0.15f * _e396.z)) + (0.05f * _e401.x)));
            let _e407 = mu_1;
            edge = sqrt(_e407);
            let _e411 = wake;
            let _e416 = band;
            field = ((0.31f * (_e411 - 0.62f)) + (0.213f * (_e416.y - 0.5f)));
            let _e424 = sheet;
            let _e430 = cells;
            let _e434 = filament;
            let _e438 = spot;
            convection = ((((0.28f * (_e424.w - 0.5f)) + (0.195f * _e430)) + (0.086f * _e434)) - (0.61f * _e438));
            let _e444 = edge;
            let _e447 = field;
            let _e449 = resolution;
            let _e450 = convection;
            heat_1 = (((0.595f + (0.18f * _e444)) + _e447) + (_e449 * _e450));
            let _e464 = heat_1;
            sun = mix(vec3<f32>(0.33f, 0.031f, 0.009f), vec3<f32>(1.09f, 0.425f, 0.078f), vec3(smoothstep(0.12f, 0.607f, _e464)));
            let _e469 = sun;
            let _e476 = heat_1;
            sun = mix(_e469, vec3<f32>(1.31f, 1.024f, 0.687f), vec3(smoothstep(0.51f, 0.974f, _e476)));
            let _e480 = sun;
            let _e483 = edge;
            sun = (_e480 * (0.66f + (0.36f * _e483)));
            let _e487 = sun;
            let _e492 = filament;
            let _e496 = resolution;
            sun = (_e487 + (((vec3<f32>(1f, 0.35f, 0.096f) * _e492) * 0.176f) * _e496));
            let _e499 = sun;
            let _e500 = flare_1;
            let _e503 = band;
            sun = (_e499 + ((_e500 * (0.18f + (0.45f * _e503.w))) * vec3<f32>(0.79f, 0.71f, 0.581f)));
            let _e514 = sun;
            let _e525 = age;
            let _e526 = lead;
            sun = (_e514 + (vec3<f32>(0.25f, 0.14375f, 0.0525f) * exp((-(abs(((_e525 + _e526) - 3.17f))) * 5f))));
            let _e537 = result;
            let _e538 = sun;
            let _e544 = on;
            result = mix(_e537, vec4<f32>(_e538.x, _e538.y, _e538.z, 1f), vec4(_e544));
        }
    }
    let _e547 = result;
    return _e547;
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
        let _e51 = i;
        if !((_e51 < 18i)) {
            break;
        }
        {
            let _e58 = i;
            let _e61 = uNova;
            if ((_e58 >= 10i) && (_e61.z > 0.5f)) {
                break;
            }
            let _e66 = i;
            id = f32(_e66);
            let _e69 = id;
            phi = (_e69 * 2.399963f);
            let _e73 = i;
            if (_e73 < 10i) {
                let _e79 = id;
                local = (-0.85f + (0.187f * _e79));
            } else {
                let _e85 = id;
                local = (-0.87f + (0.246f * (_e85 - 10f)));
            }
            let _e91 = local;
            y = _e91;
            let _e95 = y;
            let _e96 = y;
            limb = sqrt(max(0f, (1f - (_e95 * _e96))));
            let _e102 = i;
            if (_e102 == 0i) {
                local_1 = vec3<f32>(0.09683009f, 0.5946737f, 0.79811466f);
            } else {
                let _e114 = limb;
                let _e115 = phi;
                let _e118 = y;
                let _e119 = limb;
                let _e120 = phi;
                local_1 = vec3<f32>((_e114 * cos(_e115)), _e118, (_e119 * sin(_e120)));
            }
            let _e125 = local_1;
            radial = _e125;
            let _e127 = radial;
            let _e133 = unit3_(cross(_e127, vec3<f32>(0f, 1f, 0f)));
            east = _e133;
            let _e135 = east;
            let _e136 = radial;
            let _e138 = east;
            let _e142 = phi;
            let _e147 = unit3_((cross(_e135, _e136) + ((_e138 * 0.61f) * sin((3.13f * _e142)))));
            axis = _e147;
            let _e149 = radial;
            let _e150 = axis;
            side = cross(_e149, _e150);
            let _e153 = rd_1;
            let _e154 = side;
            facing = dot(_e153, _e154);
            let _e157 = facing;
            if (abs(_e157) < 0.056f) {
                continue;
            }
            let _e161 = q_1;
            let _e162 = side;
            let _e165 = facing;
            t = (-(dot(_e161, _e162)) / _e165);
            let _e168 = t;
            let _e169 = start_1;
            let _e171 = t;
            let _e172 = stop_1;
            if ((_e168 < _e169) || (_e171 > _e172)) {
                continue;
            }
            let _e175 = q_1;
            let _e176 = t;
            let _e177 = rd_1;
            p_4 = (_e175 + (_e176 * _e177));
            let _e181 = p_4;
            let _e182 = radial;
            height = (dot(_e181, _e182) - 0.977f);
            let _e189 = uMotion;
            let _e191 = phi;
            let _e193 = phi;
            life = (0.5f + (0.5f * dot(_e189.xy, vec2<f32>(cos(_e191), sin(_e193)))));
            let _e200 = i;
            if (_e200 == 0i) {
                local_2 = 0.197f;
            } else {
                let _e206 = life;
                local_2 = (0.071f + (0.041f * _e206));
            }
            let _e210 = local_2;
            width = _e210;
            let _e212 = width;
            let _e215 = life;
            let _e219 = flare_3;
            apex = (_e212 * ((0.873f + (0.631f * _e215)) + (0.53f * _e219)));
            let _e224 = p_4;
            let _e225 = axis;
            let _e227 = width;
            let _e229 = height;
            let _e230 = apex;
            uv_1 = vec2<f32>((dot(_e224, _e225) / _e227), (_e229 / _e230));
            let _e234 = height;
            let _e237 = uv_1;
            let _e238 = uv_1;
            if ((_e234 < 0f) || (dot(_e237, _e238) > 2.18f)) {
                continue;
            }
            let _e243 = p_4;
            let _e246 = uMotion;
            let _e251 = flux(((_e243 * 24.1f) + (_e246.xyz * 0.362f)));
            a = _e251;
            let _e253 = p_4;
            let _e256 = a;
            let _e261 = uMotion;
            let _e266 = flux((((_e253 * 91.2f) + (_e256.xyz * 1.21f)) + (_e261.zwx * 0.78f)));
            b = _e266;
            let _e268 = uv_1;
            let _e270 = a;
            let _e279 = b;
            arc = (length((_e268 + (0.073f * (_e270.xy - vec2(0.5f))))) + (0.049f * (_e279.z - 0.5f)));
            let _e286 = arc;
            let _e294 = a;
            ds = abs(((vec3(_e286) - vec3<f32>(1f, 0.895f, 0.746f)) - (0.083f * (_e294.zyx - vec3(0.5f)))));
            let _e304 = px_3;
            let _e305 = width;
            w = max(0.018f, (_e304 / _e305));
            let _e309 = ds;
            let _e311 = ds;
            let _e313 = w;
            let _e314 = w;
            strands = exp(((-(_e309) * _e311) / vec3((_e313 * _e314))));
            let _e320 = strands;
            let _e328 = w;
            thread = (dot(_e320, vec3<f32>(0.93f, 0.65f, 0.41f)) * min(1f, (0.032f / _e328)));
            let _e334 = arc;
            let _e344 = height;
            haze = ((0.392f * exp((-(abs((_e334 - 0.955f))) * 6.13f))) + (0.58f * exp((-(_e344) * 32f))));
            let _e352 = i;
            if (_e352 == 0i) {
                local_3 = 0.94f;
            } else {
                local_3 = 0.43f;
            }
            let _e358 = local_3;
            let _e360 = life;
            let _e364 = flare_3;
            power = ((_e358 + (0.58f * _e360)) + (0.61f * _e364));
            let _e370 = facing;
            let _e376 = arc;
            gain = (smoothstep(0.056f, 0.25f, abs(_e370)) * (1f - smoothstep(1.24f, 1.47f, _e376)));
            let _e381 = total;
            let _e382 = a;
            let _e386 = power;
            let _e388 = gain;
            let _e391 = b;
            let _e395 = haze;
            let _e396 = thread;
            total = (_e381 + ((((mix(copper, gold, vec3(_e382.z)) * _e386) * _e388) * (0.37f + _e391.y)) * (_e395 + _e396)));
        }
        continuing {
            let _e55 = i;
            i = (_e55 + 1i);
        }
    }
    let _e400 = total;
    return _e400;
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
    let _e43 = r_1;
    tail = max(0f, (_e43 - 1f));
    let _e48 = direction_1;
    lat = dot(_e48, pole);
    let _e51 = uMotion;
    let _e55 = direction_1;
    let _e56 = tail;
    advect = ((_e51.xyz * 0.41f) - ((_e55 * _e56) * 0.79f));
    let _e62 = direction_1;
    let _e65 = advect;
    let _e69 = flux(((_e62 * 9.73f) + (_e65 * 0.29f)));
    field_1 = _e69;
    let _e71 = direction_1;
    let _e74 = field_1;
    let _e79 = advect;
    let _e81 = flux((((_e71 * 30.4f) + (_e74.yzw * 1.74f)) + _e79));
    plume = _e81;
    let _e83 = direction_1;
    let _e86 = plume;
    let _e91 = advect;
    let _e95 = flux((((_e83 * 111.3f) + (_e86.wyz * 1.64f)) + (_e91 * 1.52f)));
    braid_1 = _e95;
    let _e98 = field_1;
    let _e102 = plume;
    let _e107 = braid_1;
    current = (((0.51f * _e98.z) + (0.33f * _e102.x)) + (0.16f * _e107.y));
    let _e114 = current;
    let _e122 = px_5;
    strand = mix(pow((0.43f + (1.17f * _e114)), 3.71f), 1f, smoothstep(0.008f, 0.127f, _e122));
    let _e126 = lat;
    jet = (pow(abs(_e126), 6f) * 0.67f);
    let _e134 = jet;
    let _e137 = field_1;
    let _e141 = flare_5;
    reach = (((0.22f + _e134) + (0.44f * _e137.z)) + (_e141 * 0.73f));
    let _e148 = uNova;
    live = smoothstep(0f, 3.8f, _e148.x);
    let _e152 = r_1;
    edge_1 = exp((-(abs((_e152 - 1f))) * 83f));
    let _e161 = tail;
    sheath = exp((-(_e161) * 10.5f));
    let _e167 = tail;
    let _e171 = reach;
    haze_1 = exp(((-(_e167) * 1.68f) / _e171));
    let _e176 = live;
    let _e179 = flare_5;
    spill = ((0.24f * _e176) + (0.25f * _e179));
    let _e184 = sheath;
    let _e187 = haze_1;
    let _e191 = strand;
    let _e193 = live;
    light = (((copper * ((0.45f * _e184) + (0.125f * _e187))) * _e191) * _e193);
    let _e196 = light;
    let _e197 = strand;
    let _e199 = edge_1;
    let _e202 = braid_1;
    let _e206 = live;
    light = (_e196 + ((((gold * _e197) * _e199) * (0.47f + _e202.w)) * _e206));
    let _e209 = light;
    let _e214 = spill;
    let _e216 = haze_1;
    let _e219 = plume;
    light = (_e209 + (((vec3<f32>(1f, 0.703f, 0.457f) * _e214) * _e216) * (0.57f + _e219.z)));
    let _e224 = light;
    let _e229 = strand;
    let _e234 = jet;
    let _e239 = tail;
    let _e245 = live;
    light = (_e224 + ((((vec3<f32>(0.574f, 0.45f, 0.69f) * (_e229 + 0.13f)) * (0.077f + (_e234 * 0.192f))) * exp((-(_e239) * 0.94f))) * _e245));
    let _e248 = light;
    let _e251 = r_1;
    let _e257 = r_1;
    return ((_e248 * smoothstep(0.965f, 1.001f, _e251)) * (1f - smoothstep(5.5f, 9f, _e257)));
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
    let _e47 = radius_1;
    let _e48 = radius_1;
    let _e50 = h2_1;
    outer = sqrt(max(0f, ((_e47 * _e48) - _e50)));
    let _e56 = radius_1;
    let _e57 = width_2;
    let _e59 = radius_1;
    let _e60 = width_2;
    let _e63 = h2_1;
    inner = sqrt(max(0f, (((_e56 - _e57) * (_e59 - _e60)) - _e63)));
    let _e68 = side_2;
    if (_e68 > 0f) {
        let _e71 = inner;
        let _e72 = outer;
        local_4 = vec2<f32>(_e71, _e72);
    } else {
        let _e74 = outer;
        let _e76 = inner;
        local_4 = vec2<f32>(-(_e74), -(_e76));
    }
    let _e80 = local_4;
    pair = _e80;
    let _e83 = pair;
    let _e85 = stop_3;
    let _e87 = pair;
    let _e89 = start_3;
    return max(0f, (min(_e83.y, _e85) - max(_e87.x, _e89)));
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
    let _e46 = q_3;
    let _e47 = radius_3;
    v = (_e46 / vec3(_e47));
    let _e51 = v;
    let _e52 = v;
    h2_2 = dot(_e51, _e52);
    let _e55 = start_5;
    let _e56 = radius_3;
    a_1 = (_e55 / _e56);
    let _e59 = stop_5;
    let _e60 = radius_3;
    b_1 = (_e59 / _e60);
    let _e63 = h2_2;
    let _e66 = a_1;
    let _e70 = b_1;
    if (((_e63 > 1.23f) || (_e66 > 1.11f)) || (_e70 < -1.11f)) {
        return vec3(0f);
    }
    loop {
        let _e82 = i_1;
        if !((_e82 < 2i)) {
            break;
        }
        {
            let _e89 = i_1;
            if (_e89 == 0i) {
                local_5 = -1f;
            } else {
                local_5 = 1f;
            }
            let _e96 = local_5;
            side_3 = _e96;
            let _e98 = i_1;
            let _e101 = a_1;
            let _e105 = i_1;
            let _e108 = b_1;
            if (((_e98 == 0i) && (_e101 >= 0f)) || ((_e105 == 1i) && (_e108 <= 0f))) {
                continue;
            }
            let _e114 = h2_2;
            slope = (1f - _e114);
            let _e117 = side_3;
            let _e119 = slope;
            let _e120 = slope;
            let _e121 = slope;
            t_1 = (_e117 * sqrt((0.5f * (_e119 + sqrt(((_e120 * _e121) + 0.00076f))))));
            let _e131 = v;
            let _e132 = rd_3;
            let _e133 = t_1;
            let _e134 = a_1;
            let _e135 = b_1;
            p_5 = (_e131 + (_e132 * clamp(_e133, _e134, _e135)));
            let _e140 = p_5;
            let _e143 = uMotion;
            let _e148 = flux(((_e140 * 4.82f) + (_e143.xyz * 0.11f)));
            drift = _e148;
            let _e150 = p_5;
            let _e153 = drift;
            let _e158 = uMotion;
            let _e163 = flux((((_e150 * 17.35f) + (_e153.xyw * 2.12f)) + (_e158.zwx * 0.27f)));
            twist = _e163;
            let _e165 = p_5;
            let _e168 = twist;
            let _e173 = flux(((_e165 * 59.6f) + (_e168.wzy * 1.423f)));
            fold = _e173;
            let _e176 = drift;
            let _e182 = twist;
            let _e189 = fold;
            shape = (((0.041f * (_e176.y - 0.5f)) + (0.019f * (_e182.x - 0.5f))) + (0.009f * (_e189.w - 0.5f)));
            let _e197 = shape;
            outer_1 = (1f + _e197);
            let _e201 = px_7;
            let _e202 = radius_3;
            thick = max(0.008f, (_e201 / _e202));
            let _e206 = h2_2;
            let _e207 = outer_1;
            let _e208 = thick;
            let _e209 = a_1;
            let _e210 = b_1;
            let _e211 = side_3;
            let _e212 = chord(_e206, _e207, _e208, _e209, _e210, _e211);
            let _e214 = thick;
            front = (_e212 * (0.008f / _e214));
            let _e218 = h2_2;
            let _e219 = outer_1;
            let _e223 = a_1;
            let _e224 = b_1;
            let _e225 = side_3;
            let _e226 = chord(_e218, (_e219 + 0.009f), 0.05f, _e223, _e224, _e225);
            bloom = _e226;
            let _e228 = h2_2;
            let _e229 = outer_1;
            let _e233 = a_1;
            let _e234 = b_1;
            let _e235 = side_3;
            let _e236 = chord(_e228, (_e229 - 0.023f), 0.085f, _e233, _e234, _e235);
            wind = _e236;
            let _e238 = h2_2;
            let _e241 = shape;
            let _e245 = a_1;
            let _e246 = b_1;
            let _e247 = side_3;
            let _e248 = chord(_e238, (0.912f + (2.23f * _e241)), 0.019f, _e245, _e246, _e247);
            after = _e248;
            let _e250 = h2_2;
            let _e253 = shape;
            let _e257 = a_1;
            let _e258 = b_1;
            let _e259 = side_3;
            let _e260 = chord(_e250, (1.062f + (1.31f * _e253)), 0.069f, _e257, _e258, _e259);
            haze_2 = _e260;
            let _e263 = drift;
            let _e267 = twist;
            let _e272 = fold;
            knot = (((0.31f * _e263.x) + (0.44f * _e267.y)) + (0.25f * _e272.z));
            let _e279 = knot;
            let _e281 = knot;
            let _e283 = knot;
            glow = (0.135f + (((3.53f * _e279) * _e281) * _e283));
            let _e291 = twist;
            leading = mix(ice, vec3<f32>(0.77f, 0.902f, 1f), vec3(_e291.w));
            let _e300 = fold;
            trailing = mix(vec3<f32>(0.61f, 0.094f, 0.038f), gold, vec3(_e300.z));
            let _e309 = drift;
            veil = mix(vec3<f32>(0.345f, 0.101f, 0.489f), ice, vec3(_e309.z));
            let _e314 = light_1;
            let _e315 = leading;
            let _e316 = front;
            let _e319 = bloom;
            let _e324 = trailing;
            let _e325 = wind;
            let _e328 = after;
            let _e334 = veil;
            let _e335 = haze_2;
            let _e340 = glow;
            light_1 = (_e314 + ((((_e315 * ((_e316 * 5.61f) + (_e319 * 0.81f))) + (_e324 * ((_e325 * 0.53f) + (_e328 * 1.67f)))) + ((_e334 * _e335) * 0.54f)) * _e340));
        }
        continuing {
            let _e86 = i_1;
            i_1 = (_e86 + 1i);
        }
    }
    let _e343 = light_1;
    return _e343;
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
    let _e45 = age_2;
    t_2 = max(0f, (_e45 - 3f));
    let _e52 = t_2;
    let _e56 = t_2;
    radius_4 = (1f + ((0.282f * _e52) / (1f + (0.026f * _e56))));
    let _e62 = q_5;
    let _e63 = radius_4;
    v_1 = (_e62 / vec3(_e63));
    let _e67 = v_1;
    let _e68 = v_1;
    h2_3 = dot(_e67, _e68);
    let _e71 = h2_3;
    if (_e71 > 1.239f) {
        return vec4(0f);
    }
    let _e78 = h2_3;
    l = sqrt(max(0f, (1.239f - _e78)));
    let _e83 = start_7;
    let _e84 = radius_4;
    let _e86 = l;
    a_2 = max((_e83 / _e84), -(_e86));
    let _e90 = stop_7;
    let _e91 = radius_4;
    let _e93 = l;
    b_2 = min((_e90 / _e91), _e93);
    let _e96 = b_2;
    let _e97 = a_2;
    if (_e96 <= _e97) {
        return vec4(0f);
    }
    let _e101 = uNova;
    if (_e101.z > 0.5f) {
        local_6 = 8f;
    } else {
        local_6 = 16f;
    }
    let _e108 = local_6;
    count = _e108;
    let _e110 = b_2;
    let _e111 = a_2;
    let _e113 = count;
    stepSize = ((_e110 - _e111) / _e113);
    loop {
        let _e123 = i_2;
        if !((_e123 < 16i)) {
            break;
        }
        {
            let _e130 = i_2;
            let _e132 = count;
            if (f32(_e130) >= _e132) {
                break;
            }
            let _e134 = v_1;
            let _e135 = a_2;
            let _e136 = i_2;
            let _e140 = stepSize;
            let _e143 = rd_5;
            p_6 = (_e134 + ((_e135 + ((f32(_e136) + 0.5f) * _e140)) * _e143));
            let _e147 = p_6;
            r_2 = length(_e147);
            let _e150 = r_2;
            if (_e150 < 0.25f) {
                continue;
            }
            let _e153 = p_6;
            let _e154 = r_2;
            n_2 = (_e153 / vec3(_e154));
            let _e158 = n_2;
            lat_1 = dot(_e158, pole);
            let _e162 = n_2;
            let _e165 = p_6;
            let _e168 = uMotion;
            let _e173 = flux((((3.23f * _e162) + (1.62f * _e165)) + (_e168.xyz * 0.19f)));
            mass = _e173;
            let _e176 = n_2;
            let _e179 = p_6;
            let _e182 = mass;
            let _e187 = uMotion;
            let _e192 = flux(((((10.47f * _e176) + (3.41f * _e179)) + (_e182.yzw * 2.112f)) + (_e187.zwx * 0.341f)));
            knots = _e192;
            let _e194 = lat_1;
            let _e196 = mass;
            let _e203 = knots;
            z = ((_e194 + (0.156f * (_e196.x - 0.5f))) + (0.05f * (_e203.w - 0.5f)));
            let _e210 = mass;
            let _e214 = knots;
            dust = ((_e210.z * 0.56f) + (_e214.x * 0.44f));
            let _e222 = z;
            let _e224 = z;
            let _e228 = mass;
            let _e235 = knots;
            shell = (((0.584f + ((0.373f * _e222) * _e224)) + (0.249f * (_e228.y - 0.5f))) + (0.134f * (_e235.z - 0.5f)));
            let _e242 = r_2;
            let _e243 = shell;
            bell = ((_e242 - _e243) * 6.9f);
            let _e248 = r_2;
            let _e252 = mass;
            ring = (((_e248 - 0.77f) + (0.16f * (_e252.w - 0.5f))) * 9.1f);
            let _e261 = ring;
            let _e263 = ring;
            let _e266 = z;
            let _e268 = z;
            skirt = exp(((-(_e261) * _e263) - ((38f * _e266) * _e268)));
            let _e273 = bell;
            let _e275 = bell;
            hot = exp((-(_e273) * _e275));
            let _e281 = z;
            let _e286 = mass;
            rift = smoothstep(0.03f, 0.294f, abs(((abs(_e281) - 0.39f) + (0.114f * (_e286.w - 0.5f)))));
            let _e295 = hot;
            let _e298 = z;
            let _e305 = rift;
            let _e310 = skirt;
            gas = (((_e295 * (0.42f + (0.59f * abs(_e298)))) * (0.2f + (0.93f * _e305))) + (0.79f * _e310));
            let _e314 = gas;
            if (_e314 < 0.008f) {
                continue;
            }
            field_2 = 1f;
            let _e319 = uNova;
            if (_e319.z > 0.5f) {
                let _e325 = gas;
                local_7 = smoothstep(0.094f, 0.273f, _e325);
            } else {
                local_7 = 1f;
            }
            let _e329 = local_7;
            detail = _e329;
            let _e331 = detail;
            if (_e331 > 0f) {
                {
                    let _e335 = n_2;
                    let _e338 = p_6;
                    let _e341 = knots;
                    let _e346 = uMotion;
                    let _e351 = flux(((((38.1f * _e335) + (4.19f * _e338)) + (_e341.xyz * 1.93f)) + (_e346.zwx * 0.482f)));
                    fiber = _e351;
                    let _e355 = fiber;
                    let _e360 = fiber;
                    let _e363 = knots;
                    line_1 = ((0.32f + (1.54f * _e355.z)) + (1.47f * exp((-(abs(((_e360.x + (0.44f * _e363.z)) - 0.731f))) * 16f))));
                    let _e378 = line_1;
                    let _e379 = detail;
                    field_2 = mix(1f, _e378, _e379);
                }
            }
            let _e381 = gas;
            let _e382 = field_2;
            let _e384 = stepSize;
            let _e387 = dust;
            density = (((_e381 * _e382) * _e384) * pow(max(0f, (_e387 * 1.72f)), 3.7f));
            let _e404 = z;
            hue = mix(vec3<f32>(0.11f, 0.072f, 0.237f), vec3<f32>(0.209f, 0.64f, 0.928f), vec3((0.26f + (abs(_e404) * 0.74f))));
            let _e412 = hue;
            let _e421 = knots;
            let _e427 = dust;
            let _e429 = skirt;
            let _e433 = lat_1;
            c = mix(_e412, mix(vec3<f32>(0.662f, 0.126f, 0.041f), vec3<f32>(1f, 0.681f, 0.262f), vec3(_e421.y)), vec3(smoothstep(0.373f, 0.712f, ((_e427 + (0.23f * _e429)) - (0.172f * abs(_e433))))));
            let _e441 = light_2;
            let _e442 = c;
            let _e443 = density;
            let _e446 = depth;
            light_2 = (_e441 + ((_e442 * _e443) * (1f - _e446)));
            let _e450 = depth;
            let _e452 = depth;
            let _e455 = density;
            depth = (_e450 + ((1f - _e452) * (1f - exp((-(_e455) * 0.74f)))));
        }
        continuing {
            let _e127 = i_2;
            i_2 = (_e127 + 1i);
        }
    }
    let _e463 = light_2;
    let _e464 = depth;
    return vec4<f32>(_e463.x, _e463.y, _e463.z, _e464);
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
    var ray: vec3<f32>;
    var distant: f32;
    var pointSource: vec4<f32> = vec4(0f);
    var footprint: f32;
    var s: f32;
    var core: f32;
    var halo: f32;
    var response: f32;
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
    var column: f32;
    var back: f32;
    var local_11: f32;
    var tailRadius: f32;
    var glare: f32;
    var dust_1: vec4<f32>;
    var rgb: vec3<f32>;
    var over: vec3<f32>;

    let _e34 = uObserver;
    ro = _e34.xyz;
    let _e37 = uLocal;
    let _e38 = vRay_1;
    rd_6 = normalize((_e37 * _e38));
    let _e42 = ro;
    d_1 = length(_e42);
    let _e46 = rd_6;
    let _e47 = dpdx(_e46);
    let _e49 = rd_6;
    let _e50 = pv_dFdy_2(_e49);
    let _e53 = d_1;
    px_8 = max(0.00001f, (max(length(_e47), length(_e50)) * _e53));
    let _e57 = uNova;
    age_3 = _e57.x;
    let _e60 = uNova;
    shock = _e60.y;
    let _e64 = uNova;
    boost = (1f - (_e64.w * 0.71f));
    let _e72 = age_3;
    let _e77 = age_3;
    let _e81 = boost;
    flare_6 = ((smoothstep(2.14f, 3.84f, _e72) * (1f - smoothstep(4f, 8.42f, _e77))) * _e81);
    let _e86 = age_3;
    let _e91 = age_3;
    flash = (smoothstep(2.8f, 3.74f, _e86) * (1f - smoothstep(15f, 27f, _e91)));
    let _e98 = age_3;
    let _e103 = age_3;
    cloud = (smoothstep(3.45f, 7.8f, _e98) * (1f - smoothstep(22f, 44f, _e103)));
    let _e108 = ro;
    let _e109 = rd_6;
    start_8 = dot(_e108, _e109);
    let _e112 = rd_6;
    let _e113 = ro;
    let _e114 = rd_6;
    q_6 = cross(_e112, cross(_e113, _e114));
    let _e118 = q_6;
    h = length(_e118);
    let _e122 = flash;
    if (_e122 > 0f) {
        let _e125 = shock;
        local_8 = (_e125 * 1.113f);
    } else {
        local_8 = 0f;
    }
    let _e130 = local_8;
    let _e132 = px_8;
    reach_1 = max(max(9f, _e130), (_e132 * 7f));
    let _e137 = age_3;
    let _e140 = h;
    let _e141 = reach_1;
    let _e144 = start_8;
    let _e145 = reach_1;
    if (((_e137 <= 0f) || (_e140 > _e141)) || (_e144 > _e145)) {
        discard;
    }
    let _e148 = foregroundA;
    if (_e148.w > 0f) {
        {
            let _e152 = vRay_1;
            ray = normalize(_e152);
            let _e155 = ray;
            let _e156 = foregroundA;
            let _e161 = ray;
            let _e162 = foregroundA;
            let _e166 = foregroundA;
            if ((dot(_e155, _e156.xyz) > 0f) && (length(cross(_e161, _e162.xyz)) < _e166.w)) {
                discard;
            }
        }
    }
    let _e172 = px_8;
    distant = smoothstep(0.28f, 1.16f, _e172);
    let _e178 = distant;
    if (_e178 > 0f) {
        {
            let _e181 = start_8;
            if (_e181 >= 0f) {
                discard;
            }
            let _e185 = px_8;
            footprint = max(1f, _e185);
            let _e188 = h;
            let _e189 = footprint;
            s = (_e188 / _e189);
            let _e192 = s;
            let _e194 = s;
            core = exp((-(_e192) * _e194));
            let _e200 = s;
            let _e206 = s;
            halo = (exp((-0.72f * _e200)) * (1f - smoothstep(4f, 7f, _e206)));
            let _e215 = px_8;
            let _e222 = age_3;
            response = ((0.34f + (0.66f * min(1f, (4f / _e215)))) * smoothstep(0.3f, 3.8f, _e222));
            let _e230 = core;
            let _e242 = halo;
            let _e245 = response;
            let _e246 = (((vec3<f32>(1f, 0.89f, 0.621f) * _e230) + (vec3<f32>(0.286f, 0.16445f, 0.060060002f) * _e242)) * _e245);
            let _e247 = core;
            let _e248 = response;
            pointSource = vec4<f32>(_e246.x, _e246.y, _e246.z, (_e247 * _e248));
            let _e254 = distant;
            if (_e254 >= 1f) {
                {
                    let _e257 = pointSource;
                    pv_fragColor = _e257;
                    return;
                }
            }
        }
    }
    let _e259 = uObserver;
    scale = vec3<f32>(1f, _e259.w, 1f);
    let _e264 = ro;
    let _e265 = scale;
    s_1 = (_e264 * _e265);
    let _e268 = rd_6;
    let _e269 = scale;
    u = normalize((_e268 * _e269));
    let _e273 = u;
    let _e274 = s_1;
    let _e275 = u;
    closest = cross(_e273, cross(_e274, _e275));
    let _e279 = closest;
    r_3 = length(_e279);
    let _e282 = s_1;
    let _e283 = u;
    axis_1 = dot(_e282, _e283);
    let _e286 = px_8;
    aa = clamp((_e286 * 0.65f), 0.00005f, 0.4f);
    let _e295 = aa;
    let _e298 = aa;
    let _e300 = r_3;
    let _e303 = axis_1;
    disc = ((1f - smoothstep((1f - _e295), (1f + _e298), _e300)) * step(_e303, 0f));
    let _e310 = r_3;
    let _e311 = r_3;
    mu_2 = sqrt(max(0f, (1f - (_e310 * _e311))));
    let _e322 = disc;
    let _e325 = s_1;
    let _e326 = s_1;
    if ((_e322 > 0f) || (dot(_e325, _e326) < 1f)) {
        {
            let _e331 = s_1;
            let _e332 = s_1;
            inside = (dot(_e331, _e332) < 1f);
            let _e337 = closest;
            let _e338 = u;
            let _e339 = inside;
            if _e339 {
                let _e340 = mu_2;
                local_9 = _e340;
            } else {
                let _e341 = mu_2;
                local_9 = -(_e341);
            }
            let _e344 = local_9;
            let _e347 = unit3_((_e337 + (_e338 * _e344)));
            n_3 = _e347;
            let _e349 = inside;
            if _e349 {
                disc = 1f;
            }
            let _e351 = n_3;
            let _e352 = mu_2;
            let _e353 = px_8;
            let _e354 = flare_6;
            let _e355 = photosphere(_e351, _e352, _e353, _e354);
            let _e356 = disc;
            result_1 = (_e355 * _e356);
            let _e358 = disc;
            if (_e358 > 0.5f) {
                let _e361 = inside;
                if _e361 {
                    let _e362 = start_8;
                    local_10 = _e362;
                } else {
                    let _e363 = start_8;
                    let _e365 = axis_1;
                    let _e367 = mu_2;
                    let _e369 = rd_6;
                    let _e370 = scale;
                    local_10 = (_e363 + max(0f, ((-(_e365) - _e367) / length((_e369 * _e370)))));
                }
                let _e377 = local_10;
                stop_8 = _e377;
            }
        }
    }
    let _e385 = axis_1;
    column = (1f - smoothstep(-0.28f, 0.32f, _e385));
    let _e389 = column;
    let _e392 = r_3;
    if ((_e389 > 0f) && (_e392 < 9f)) {
        {
            let _e397 = axis_1;
            back = max(0f, _e397);
            let _e400 = axis_1;
            if (_e400 <= 0f) {
                let _e403 = r_3;
                local_11 = _e403;
            } else {
                let _e404 = r_3;
                let _e405 = r_3;
                let _e408 = back;
                let _e410 = back;
                local_11 = sqrt(((_e404 * _e405) + ((1.85f * _e408) * _e410)));
            }
            let _e415 = local_11;
            tailRadius = _e415;
            let _e417 = tailRadius;
            if (_e417 > 0.965f) {
                let _e420 = glow_1;
                let _e421 = closest;
                let _e423 = r_3;
                let _e427 = tailRadius;
                let _e428 = px_8;
                let _e429 = flare_6;
                let _e430 = corona((_e421 / vec3(max(0.001f, _e423))), _e427, _e428, _e429);
                glow_1 = (_e420 + _e430);
            }
            let _e432 = age_3;
            let _e435 = h;
            let _e439 = h;
            let _e443 = px_8;
            if ((((_e432 > 2f) && (_e435 > 0.86f)) && (_e439 < 1.53f)) && (_e443 < 0.086f)) {
                let _e447 = glow_1;
                let _e448 = rd_6;
                let _e449 = q_6;
                let _e450 = start_8;
                let _e451 = stop_8;
                let _e452 = px_8;
                let _e453 = flare_6;
                let _e454 = arches(_e448, _e449, _e450, _e451, _e452, _e453);
                let _e457 = age_3;
                let _e463 = px_8;
                glow_1 = (_e447 + ((_e454 * smoothstep(2f, 4f, _e457)) * (1f - smoothstep(0.044f, 0.086f, _e463))));
            }
            let _e471 = tailRadius;
            let _e476 = flare_6;
            let _e480 = tailRadius;
            glare = ((0.148f * exp((-0.51f * _e471))) + ((0.18f * _e476) * exp((-0.45f * _e480))));
            let _e486 = glow_1;
            let _e491 = glare;
            let _e495 = age_3;
            let _e501 = tailRadius;
            glow_1 = (_e486 + (((vec3<f32>(1f, 0.593f, 0.309f) * _e491) * smoothstep(0.7f, 3.8f, _e495)) * (1f - smoothstep(5.5f, 9f, _e501))));
            let _e506 = glow_1;
            let _e507 = column;
            glow_1 = (_e506 * _e507);
        }
    }
    let _e509 = cloud;
    if (_e509 > 0f) {
        {
            let _e512 = rd_6;
            let _e513 = q_6;
            let _e514 = start_8;
            let _e515 = stop_8;
            let _e516 = age_3;
            let _e517 = outflow(_e512, _e513, _e514, _e515, _e516);
            let _e518 = cloud;
            dust_1 = (_e517 * _e518);
            let _e521 = result_1;
            let _e523 = result_1;
            let _e526 = dust_1;
            let _e531 = (_e523.xyz * (1f - (_e526.w * 0.31f)));
            result_1.x = _e531.x;
            result_1.y = _e531.y;
            result_1.z = _e531.z;
            let _e538 = glow_1;
            let _e540 = dust_1;
            let _e546 = dust_1;
            glow_1 = ((_e538 * (1f - (_e540.w * 0.68f))) + (_e546.xyz * 1.28f));
            let _e552 = result_1;
            let _e554 = dust_1;
            let _e557 = result_1;
            result_1.w = (_e552.w + (_e554.w * (1f - _e557.w)));
        }
    }
    let _e562 = flash;
    if (_e562 > 0f) {
        let _e565 = glow_1;
        let _e566 = rd_6;
        let _e567 = q_6;
        let _e568 = start_8;
        let _e569 = stop_8;
        let _e570 = shock;
        let _e571 = px_8;
        let _e572 = wave(_e566, _e567, _e568, _e569, _e570, _e571);
        let _e573 = flash;
        let _e577 = boost;
        glow_1 = (_e565 + ((_e572 * _e573) * (0.5f + (0.5f * _e577))));
    }
    let _e582 = result_1;
    let _e584 = glow_1;
    rgb = (_e582.xyz + _e584);
    let _e587 = rgb;
    over = max((_e587 - vec3(0.773f)), vec3(0f));
    let _e595 = rgb;
    let _e601 = over;
    rgb = (min(_e595, vec3(0.773f)) + (0.227f * (vec3(1f) - exp((-(_e601) / vec3(0.227f))))));
    let _e611 = rgb;
    let _e612 = result_1;
    let _e621 = pointSource;
    let _e622 = distant;
    pv_fragColor = mix(vec4<f32>(_e611.x, _e611.y, _e611.z, clamp(_e612.w, 0f, 1f)), _e621, vec4(_e622));
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    uLocal = _e34.pv_uLocal;
    let _e36 = pv_uniforms;
    foregroundA = _e36.pv_foregroundA;
    let _e38 = pv_uniforms;
    uObserver = _e38.pv_uObserver;
    let _e40 = pv_uniforms;
    uNova = _e40.pv_uNova;
    let _e42 = pv_uniforms;
    uMotion = _e42.pv_uMotion;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e50 = pv_fragColor;
    return FragmentOutput(_e50);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`uLocal`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:128,stride:16,columns:1,rows:4,kind:`float`},{name:`uObserver`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`uNova`,type:`vec4`,count:1,array:!1,offset:160,stride:16,columns:1,rows:4,kind:`float`},{name:`uMotion`,type:`vec4`,count:1,array:!1,offset:176,stride:16,columns:1,rows:4,kind:`float`}],uniformByteLength:192,textures:[{name:`uFlux`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};