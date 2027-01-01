var e={label:`solar`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_earthLimb: vec4<f32>,
    pv_earthAxis: vec3<f32>,
    pv_skyExposure: f32,
    pv_sun: vec3<f32>,
    pv_angle: f32,
    pv_sunVisible: f32,
    pv_toSun: mat3x3<f32>,
    pv_time: f32,
    pv_solActivity: vec3<f32>,
    pv_solPhase: f32,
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

    let _e41 = position_1;
    let _e43 = uClip;
    let _e46 = uClip;
    p = ((_e41.xy * _e43.zw) + _e46.xy);
    let _e50 = p;
    vScreen = _e50;
    let _e51 = uLook;
    let _e52 = uRight;
    let _e53 = p;
    let _e56 = uSize;
    let _e60 = uUp;
    let _e61 = p;
    let _e64 = uSize;
    vRay = ((_e51 + ((_e52 * _e53.x) * _e56.x)) + ((_e60 * _e61.y) * _e64.y));
    let _e69 = p;
    gl_Position = vec4<f32>(_e69.x, _e69.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e42 = pv_uniforms;
    uRight = _e42.pv_uRight;
    let _e44 = pv_uniforms;
    uUp = _e44.pv_uUp;
    let _e46 = pv_uniforms;
    uLook = _e46.pv_uLook;
    let _e48 = pv_uniforms;
    uSize = _e48.pv_uSize;
    let _e50 = pv_uniforms;
    uClip = _e50.pv_uClip;
    pv_main();
    let _e53 = gl_Position;
    let _e55 = gl_Position;
    gl_Position.z = ((_e53.z + _e55.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e52 = vRay;
    let _e54 = vScreen;
    let _e56 = gl_Position;
    return VertexOutput(_e52, _e54, _e56);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_earthLimb: vec4<f32>,
    pv_earthAxis: vec3<f32>,
    pv_skyExposure: f32,
    pv_sun: vec3<f32>,
    pv_angle: f32,
    pv_sunVisible: f32,
    pv_toSun: mat3x3<f32>,
    pv_time: f32,
    pv_solActivity: vec3<f32>,
    pv_solPhase: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const activePole: vec3<f32> = vec3<f32>(0.935111f, 0.304834f, 0.180363f);

var<private> uLook: vec3<f32>;
var<private> uSize: vec2<f32>;
var<private> earthLimb: vec4<f32>;
var<private> earthAxis: vec3<f32>;
var<private> skyExposure: f32;
var<private> sun: vec3<f32>;
var<private> angle: f32;
var<private> sunVisible: f32;
var<private> toSun: mat3x3<f32>;
var<private> time: f32;
var<private> solActivity: vec3<f32>;
var<private> solPhase: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_milkyway_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_milkyway_sampler: sampler;
@group(0) @binding(3)
var pv_solNoise_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_solNoise_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e56 = value_1;
    let _e57 = dpdy(_e56);
    return -(_e57);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e56 = value_3;
    let _e57 = dpdy(_e56);
    return -(_e57);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e56 = value_5;
    let _e57 = dpdy(_e56);
    return -(_e57);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e56 = value_7;
    let _e57 = dpdy(_e56);
    return -(_e57);
}

fn bendAir(r: f32, along: f32) -> f32 {
    var r_1: f32;
    var along_1: f32;
    var invH: f32 = 817.7099f;
    var closest: f32;
    var unit: f32 = 0.0098902f;
    var q: f32;
    var incoming: f32;

    r_1 = r;
    along_1 = along;
    let _e63 = r_1;
    let _e64 = r_1;
    let _e66 = along_1;
    let _e67 = along_1;
    closest = sqrt(max(0f, ((_e63 * _e64) - (_e66 * _e67))));
    let _e75 = along_1;
    q = (abs(_e75) * 20.2202f);
    let _e80 = along_1;
    if (_e80 >= 0f) {
        {
            let _e83 = unit;
            let _e85 = r_1;
            let _e90 = invH;
            let _e95 = q;
            let _e98 = q;
            let _e101 = q;
            let _e110 = along_1;
            let _e111 = along_1;
            let _e113 = r_1;
            let _e114 = r_1;
            return (((_e83 * exp((-(max(0f, (_e85 - 1f))) * _e90))) / (1f + (_e95 * (1.12838f + ((0.64f * _e98) / (1f + _e101)))))) * sqrt(max(0f, (1f - ((_e110 * _e111) / (_e113 * _e114))))));
        }
    }
    let _e121 = closest;
    if (_e121 > 1.015f) {
        return 0f;
    }
    let _e126 = q;
    let _e129 = q;
    let _e131 = q;
    incoming = tanh(min(10f, (_e126 * (1.12838f + ((0.086f * _e129) * _e131)))));
    let _e138 = unit;
    let _e140 = incoming;
    let _e144 = closest;
    let _e149 = invH;
    return ((_e138 * (1f + _e140)) * exp((-(max(0f, (_e144 - 1f))) * _e149)));
}

fn projectEarth(ray: vec3<f32>) -> vec3<f32> {
    var ray_1: vec3<f32>;

    ray_1 = ray;
    let _e56 = ray_1;
    let _e58 = earthAxis;
    let _e60 = ray_1;
    let _e61 = earthAxis;
    return normalize((_e56 + ((0.00336409f * _e58) * dot(_e60, _e61))));
}

fn limbAngle(ray_2: vec3<f32>) -> f32 {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e56 = earthLimb;
    let _e59 = ray_3;
    let _e60 = projectEarth(_e59);
    let _e61 = earthLimb;
    let _e64 = bendAir(length(_e56.xyz), dot(_e60, _e61.xyz));
    let _e65 = earthLimb;
    return (_e64 * _e65.w);
}

fn shiftRay(rd: vec3<f32>, radians_: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var radians_1: f32;
    var vertical: vec3<f32>;

    rd_1 = rd;
    radians_1 = radians_;
    let _e58 = earthLimb;
    let _e60 = rd_1;
    let _e61 = earthLimb;
    let _e63 = rd_1;
    vertical = (_e58.xyz - (_e60 * dot(_e61.xyz, _e63)));
    let _e68 = rd_1;
    let _e69 = vertical;
    let _e70 = radians_1;
    let _e71 = vertical;
    return normalize((_e68 + (_e69 * (_e70 / max(length(_e71), 0.001f)))));
}

fn limbExtinction(a: f32) -> vec3<f32> {
    var a_1: f32;

    a_1 = a;
    let _e65 = a_1;
    return exp((vec3<f32>(-1.72f, -3.98f, -9.4f) * (_e65 / 0.0197804f)));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e56 = p_1;
    p3_ = fract((vec3<f32>(_e56.xyx) * 0.1031f));
    let _e63 = p3_;
    let _e64 = p3_;
    let _e65 = p3_;
    p3_ = (_e63 + vec3(dot(_e64, (_e65.yzx + vec3(33.33f)))));
    let _e73 = p3_;
    let _e75 = p3_;
    let _e78 = p3_;
    return fract(((_e73.x + _e75.y) * _e78.z));
}

fn granulation(p_2: vec3<f32>) -> vec4<f32> {
    var p_3: vec3<f32>;
    var i: vec3<f32>;
    var f: vec3<f32>;
    var a_2: vec2<f32>;

    p_3 = p_2;
    let _e57 = p_3;
    i = floor(_e57);
    let _e60 = p_3;
    f = fract(_e60);
    let _e63 = f;
    let _e64 = f;
    let _e68 = f;
    f = ((_e63 * _e64) * (vec3(3f) - (2f * _e68)));
    let _e73 = i;
    let _e75 = i;
    let _e82 = f;
    a_2 = ((((_e73.xy + (_e75.z * vec2<f32>(37f, 17f))) + _e82.xy) + vec2(0.5f)) / vec2(256f));
    let _e92 = a_2;
    let _e94 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e92, 0f);
    let _e95 = a_2;
    let _e108 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e95 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e109 = f;
    return mix(_e94, _e108, vec4(_e109.z));
}

fn solarDisk(n: vec3<f32>, mu: f32, pixel: f32, flow: vec3<f32>) -> vec3<f32> {
    var n_1: vec3<f32>;
    var mu_1: f32;
    var pixel_1: f32;
    var flow_1: vec3<f32>;
    var network: vec4<f32>;
    var whorl: vec3<f32>;
    var region: vec4<f32>;
    var plume: vec4<f32>;
    var cell: vec4<f32>;
    var fine: f32;
    var detail: f32;
    var grain: f32;
    var belt: f32;
    var activity: f32;
    var spot: f32;
    var penumbra: f32;
    var field: f32;
    var arc: f32;
    var heat: f32;
    var c: vec3<f32>;
    var d: f32;

    n_1 = n;
    mu_1 = mu;
    pixel_1 = pixel;
    flow_1 = flow;
    let _e64 = n_1;
    let _e66 = flow_1;
    let _e70 = granulation(((7.37f * _e64) + (_e66 * 0.141f)));
    network = _e70;
    let _e72 = network;
    whorl = (_e72.xyz - vec3(0.5f));
    let _e79 = n_1;
    let _e81 = whorl;
    let _e85 = flow_1;
    let _e89 = granulation((((19f * _e79) + (_e81 * 2.7f)) + (_e85 * 0.18f)));
    region = _e89;
    let _e92 = n_1;
    let _e94 = whorl;
    let _e98 = region;
    let _e103 = flow_1;
    let _e107 = granulation(((((47.55f * _e92) + (_e94 * 4.8f)) + (_e98.yzx * 1.72f)) + (_e103 * 0.22f)));
    plume = _e107;
    let _e110 = n_1;
    let _e112 = whorl;
    let _e116 = plume;
    let _e121 = flow_1;
    let _e125 = granulation(((((137f * _e110) + (_e112 * 7f)) + (_e116.xyz * 1.39f)) + (_e121 * 0.79f)));
    cell = _e125;
    let _e130 = pixel_1;
    fine = (1f - smoothstep(0.001f, 0.007f, _e130));
    let _e137 = pixel_1;
    detail = (1f - smoothstep(0.003f, 0.038f, _e137));
    let _e141 = cell;
    grain = (_e141.x - 0.5f);
    let _e146 = fine;
    if (_e146 > 0f) {
        let _e149 = grain;
        let _e150 = fine;
        let _e154 = n_1;
        let _e156 = cell;
        let _e161 = flow_1;
        let _e165 = granulation((((435f * _e154) + (_e156.xyz * 1.3f)) + (_e161 * 1.21f)));
        grain = (_e149 + ((_e150 * 0.83f) * (_e165.y - 0.5f)));
    }
    let _e174 = n_1;
    belt = (1f - smoothstep(0.28f, 0.65f, abs(_e174.y)));
    let _e180 = network;
    let _e184 = region;
    let _e189 = plume;
    activity = (((_e180.w * 0.36f) + (_e184.x * 0.44f)) + (_e189.w * 0.2f));
    let _e197 = activity;
    let _e199 = belt;
    spot = (smoothstep(0.727f, 0.794f, _e197) * _e199);
    let _e204 = activity;
    let _e206 = belt;
    penumbra = (smoothstep(0.656f, 0.757f, _e204) * _e206);
    let _e209 = plume;
    let _e212 = cell;
    field = abs(((_e209.z + (0.24f * _e212.y)) - 0.574f));
    let _e222 = field;
    let _e227 = region;
    arc = (exp((-19f * _e222)) * smoothstep(0.481f, 0.797f, _e227.y));
    let _e234 = network;
    let _e241 = region;
    let _e247 = detail;
    let _e249 = plume;
    let _e255 = grain;
    let _e259 = arc;
    let _e263 = spot;
    let _e267 = penumbra;
    heat = (((0.47f + (0.117f * (_e234.x - 0.5f))) + (0.172f * (_e241.x - 0.5f))) + (_e247 * (((((0.238f * (_e249.y - 0.5f)) + (0.133f * _e255)) + (0.117f * _e259)) - (0.427f * _e263)) - (0.116f * _e267))));
    let _e283 = heat;
    c = mix(vec3<f32>(0.238f, 0.021f, 0.007f), vec3<f32>(0.981f, 0.307f, 0.041f), vec3(smoothstep(0.041f, 0.47f, _e283)));
    let _e288 = c;
    let _e295 = heat;
    c = mix(_e288, vec3<f32>(1.19f, 0.843f, 0.394f), vec3(smoothstep(0.389f, 0.786f, _e295)));
    let _e299 = c;
    let _e302 = mu_1;
    c = (_e299 * (0.673f + (0.423f * _e302)));
    let _e306 = c;
    let _e311 = arc;
    let _e313 = detail;
    c = (_e306 + (((vec3<f32>(0.853f, 0.289f, 0.073f) * _e311) * _e313) * 0.52f));
    let _e318 = n_1;
    d = distance(_e318, activePole);
    let _e321 = c;
    let _e327 = solActivity;
    let _e333 = d;
    let _e339 = plume;
    c = (_e321 + (((vec3<f32>(1.15f, 0.539f, 0.115f) * (0.3f + _e327.x)) * exp((-9.2f * _e333))) * (1f + (2.9f * _e339.x))));
    let _e345 = c;
    return _e345;
}

fn solarLoops(ray_4: vec3<f32>, closest_1: vec3<f32>, start: f32, end: f32, pixel_2: f32, flow_2: vec3<f32>) -> vec3<f32> {
    var ray_5: vec3<f32>;
    var closest_2: vec3<f32>;
    var start_1: f32;
    var end_1: f32;
    var pixel_3: f32;
    var flow_3: vec3<f32>;
    var arcs: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var id: f32;
    var phase: f32;
    var local: vec3<f32>;
    var radial: vec3<f32>;
    var east: vec3<f32>;
    var axis: vec3<f32>;
    var side: vec3<f32>;
    var facing: f32;
    var t: f32;
    var p_4: vec3<f32>;
    var h: f32;
    var local_1: f32;
    var local_2: f32;
    var width: f32;
    var local_3: f32;
    var local_4: f32;
    var power: f32;
    var q_1: vec2<f32>;
    var r_2: f32;
    var a_3: vec4<f32>;
    var b: vec4<f32>;
    var radius: f32;
    var w: f32;
    var edges: vec3<f32>;
    var shells: vec3<f32>;
    var strands: f32;
    var sheath: f32;
    var color: vec3<f32>;

    ray_5 = ray_4;
    closest_2 = closest_1;
    start_1 = start;
    end_1 = end;
    pixel_3 = pixel_2;
    flow_3 = flow_2;
    let _e67 = pixel_3;
    if (_e67 > 0.094f) {
        return vec3(0f);
    }
    loop {
        let _e77 = i_1;
        if !((_e77 < 6i)) {
            break;
        }
        {
            let _e84 = i_1;
            id = f32(_e84);
            let _e87 = id;
            phase = (_e87 * 2.414f);
            let _e91 = i_1;
            if (_e91 == 0i) {
                local = activePole;
            } else {
                let _e94 = phase;
                let _e97 = phase;
                let _e102 = phase;
                local = normalize(vec3<f32>(cos(_e94), (0.38f * cos((_e97 * 1.61f))), sin(_e102)));
            }
            let _e107 = local;
            radial = _e107;
            let _e109 = i_1;
            if (_e109 == 5i) {
                radial = vec3<f32>(0.9124687f, 0.34607333f, 0.21825261f);
            }
            let _e132 = radial;
            east = normalize(cross(_e132, vec3<f32>(0f, 1f, 0f)));
            let _e140 = east;
            let _e141 = radial;
            let _e143 = east;
            let _e146 = phase;
            axis = normalize((cross(_e140, _e141) + ((_e143 * 0.43f) * cos((_e146 * 5.73f)))));
            let _e154 = axis;
            let _e155 = radial;
            side = cross(_e154, _e155);
            let _e158 = ray_5;
            let _e159 = side;
            facing = dot(_e158, _e159);
            let _e162 = facing;
            if (abs(_e162) < 0.047f) {
                continue;
            }
            let _e166 = closest_2;
            let _e167 = side;
            let _e170 = facing;
            t = (-(dot(_e166, _e167)) / _e170);
            let _e173 = t;
            let _e174 = start_1;
            let _e176 = t;
            let _e177 = end_1;
            if ((_e173 < _e174) || (_e176 > _e177)) {
                continue;
            }
            let _e180 = closest_2;
            let _e181 = t;
            let _e182 = ray_5;
            p_4 = (_e180 + (_e181 * _e182));
            let _e186 = p_4;
            let _e187 = radial;
            h = (dot(_e186, _e187) - 0.977f);
            let _e192 = i_1;
            if (_e192 == 0i) {
                local_2 = 0.167f;
            } else {
                let _e196 = i_1;
                if (_e196 == 5i) {
                    local_1 = 0.119f;
                } else {
                    let _e202 = phase;
                    local_1 = (0.079f + (0.019f * cos(_e202)));
                }
                let _e207 = local_1;
                local_2 = _e207;
            }
            let _e209 = local_2;
            width = _e209;
            let _e211 = i_1;
            if (_e211 == 0i) {
                let _e216 = solActivity;
                local_4 = (0.482f + (1.12f * _e216.x));
            } else {
                let _e220 = i_1;
                if (_e220 == 5i) {
                    let _e225 = solActivity;
                    local_3 = (0.331f + (0.94f * _e225.x));
                } else {
                    let _e231 = flow_3;
                    local_3 = (0.244f + (0.21f * _e231.x));
                }
                let _e236 = local_3;
                local_4 = _e236;
            }
            let _e238 = local_4;
            power = _e238;
            let _e240 = p_4;
            let _e241 = axis;
            let _e243 = width;
            let _e245 = h;
            let _e246 = width;
            let _e249 = power;
            q_1 = vec2<f32>((dot(_e240, _e241) / _e243), (_e245 / (_e246 * (0.845f + (0.57f * _e249)))));
            let _e256 = q_1;
            r_2 = length(_e256);
            let _e259 = h;
            let _e262 = r_2;
            if ((_e259 < 0f) || (_e262 > 1.55f)) {
                continue;
            }
            let _e266 = p_4;
            let _e269 = flow_3;
            let _e273 = granulation(((_e266 * 43f) + (_e269 * 0.47f)));
            a_3 = _e273;
            let _e275 = p_4;
            let _e278 = flow_3;
            let _e282 = a_3;
            let _e288 = granulation((((_e275 * 107f) + (_e278 * 0.71f)) + vec3((_e282.w * 1.4f))));
            b = _e288;
            let _e290 = r_2;
            let _e292 = b;
            let _e299 = a_3;
            radius = ((_e290 + (0.057f * (_e292.y - 0.5f))) + (0.092f * (_e299.x - 0.5f)));
            let _e308 = pixel_3;
            let _e310 = width;
            w = max(0.025f, ((1.14f * _e308) / _e310));
            let _e314 = radius;
            let _e322 = a_3;
            edges = abs(((vec3(_e314) - vec3<f32>(0.974f, 0.918f, 0.809f)) - (0.069f * (_e322.zxy - vec3(0.5f)))));
            let _e331 = edges;
            let _e333 = edges;
            let _e335 = w;
            let _e336 = w;
            shells = exp(((-(_e331) * _e333) / vec3((_e335 * _e336))));
            let _e342 = shells;
            let _e350 = w;
            strands = (dot(_e342, vec3<f32>(0.84f, 0.5f, 0.385f)) * min(1f, (0.049f / _e350)));
            let _e357 = radius;
            sheath = exp((-6.48f * abs((_e357 - 0.951f))));
            let _e372 = a_3;
            color = mix(vec3<f32>(1f, 0.216f, 0.025f), vec3<f32>(1.16f, 0.632f, 0.19f), vec3(_e372.y));
            let _e377 = arcs;
            let _e378 = color;
            let _e379 = power;
            let _e383 = facing;
            let _e388 = b;
            let _e392 = strands;
            let _e394 = sheath;
            let _e398 = h;
            arcs = (_e377 + ((((_e378 * _e379) * smoothstep(0.047f, 0.285f, abs(_e383))) * (0.48f + _e388.w)) * ((_e392 + (0.572f * _e394)) + (0.72f * exp((-(_e398) * 31f))))));
        }
        continuing {
            let _e81 = i_1;
            i_1 = (_e81 + 1i);
        }
    }
    let _e407 = arcs;
    return _e407;
}

fn ejectaShell(ray_6: vec3<f32>, closest_3: vec3<f32>, start_2: f32, end_2: f32, flow_4: vec3<f32>) -> vec3<f32> {
    var ray_7: vec3<f32>;
    var closest_4: vec3<f32>;
    var start_3: f32;
    var end_3: f32;
    var flow_5: vec3<f32>;
    var size: f32;
    var center: vec3<f32>;
    var p_5: vec3<f32>;
    var d_1: vec3<f32>;
    var origin: vec3<f32>;
    var rate: f32;
    var t_1: f32;
    var impact: vec3<f32>;
    var r_3: f32;
    var low: vec4<f32>;
    var fine_1: vec4<f32>;
    var fiber: vec4<f32>;
    var reach: f32;
    var arc_1: f32;
    var edge: f32;
    var fold: f32;
    var dust: f32;
    var surface: vec3<f32>;
    var outward: f32;
    var front: f32;
    var ridges: f32;
    var color_1: vec3<f32>;

    ray_7 = ray_6;
    closest_4 = closest_3;
    start_3 = start_2;
    end_3 = end_2;
    flow_5 = flow_4;
    let _e65 = solActivity;
    if (_e65.y <= 0.0001f) {
        return vec3(0f);
    }
    let _e73 = solActivity;
    size = (0.24f + (5.25f * _e73.z));
    let _e80 = size;
    center = (activePole * (0.925f + (0.59f * _e80)));
    let _e85 = closest_4;
    let _e86 = center;
    p_5 = (_e85 - _e86);
    let _e89 = ray_7;
    let _e91 = ray_7;
    d_1 = (_e89 + ((0.38f * _e91.z) * vec3<f32>(0f, 0f, 1f)));
    let _e101 = p_5;
    let _e103 = p_5;
    origin = (_e101 + ((0.38f * _e103.z) * vec3<f32>(0f, 0f, 1f)));
    let _e113 = d_1;
    let _e114 = d_1;
    rate = dot(_e113, _e114);
    let _e117 = origin;
    let _e118 = d_1;
    let _e121 = rate;
    t_1 = (-(dot(_e117, _e118)) / _e121);
    let _e124 = origin;
    let _e125 = t_1;
    let _e126 = d_1;
    impact = (_e124 + (_e125 * _e126));
    let _e130 = impact;
    let _e132 = size;
    r_3 = (length(_e130) / _e132);
    let _e135 = r_3;
    let _e138 = t_1;
    let _e139 = size;
    let _e141 = end_3;
    let _e144 = t_1;
    let _e145 = size;
    let _e147 = start_3;
    if (((_e135 > 1.31f) || ((_e138 - _e139) > _e141)) || ((_e144 + _e145) < _e147)) {
        return vec3(0f);
    }
    let _e152 = impact;
    let _e155 = size;
    let _e158 = flow_5;
    let _e162 = granulation((((_e152 * 4.82f) / vec3(_e155)) + (_e158 * 0.092f)));
    low = _e162;
    let _e164 = impact;
    let _e167 = size;
    let _e170 = low;
    let _e175 = flow_5;
    let _e179 = granulation(((((_e164 * 18.6f) / vec3(_e167)) + (_e170.xyz * 2.5f)) + (_e175 * 0.31f)));
    fine_1 = _e179;
    let _e181 = impact;
    let _e184 = size;
    let _e187 = fine_1;
    let _e192 = granulation((((_e181 * 43f) / vec3(_e184)) + (_e187.xyz * 1.14f)));
    fiber = _e192;
    let _e196 = low;
    let _e203 = fine_1;
    let _e210 = fiber;
    reach = (((0.91f + (0.119f * (_e196.x - 0.5f))) + (0.063f * (_e203.x - 0.5f))) + (0.024f * (_e210.x - 0.5f)));
    let _e218 = reach;
    let _e219 = reach;
    let _e221 = r_3;
    let _e222 = r_3;
    let _e226 = rate;
    let _e229 = size;
    arc_1 = (sqrt((max(0f, ((_e218 * _e219) - (_e221 * _e222))) / _e226)) * _e229);
    let _e232 = t_1;
    let _e233 = arc_1;
    let _e235 = end_3;
    let _e237 = t_1;
    let _e238 = arc_1;
    let _e240 = start_3;
    if (((_e232 - _e233) > _e235) || ((_e237 + _e238) < _e240)) {
        return vec3(0f);
    }
    let _e245 = r_3;
    let _e246 = reach;
    edge = abs((_e245 - _e246));
    let _e250 = r_3;
    let _e251 = reach;
    let _e256 = low;
    fold = abs((((_e250 - _e251) + 0.132f) + (0.065f * (_e256.w - 0.5f))));
    let _e267 = edge;
    let _e274 = edge;
    let _e282 = edge;
    dust = (((0.41f * exp((-5f * _e267))) + (0.69f * exp((-29f * _e274)))) + (0.59f * exp((-150f * _e282))));
    let _e288 = dust;
    let _e292 = fold;
    let _e299 = fold;
    dust = (_e288 + ((0.32f * exp((-16f * _e292))) + (0.27f * exp((-110f * _e299)))));
    let _e305 = closest_4;
    let _e306 = start_3;
    let _e307 = t_1;
    let _e308 = arc_1;
    let _e311 = ray_7;
    surface = (_e305 + (max(_e306, (_e307 - _e308)) * _e311));
    let _e315 = surface;
    outward = dot(_e315, activePole);
    let _e320 = outward;
    let _e325 = r_3;
    front = (smoothstep(0.71f, 0.96f, _e320) * (1f - smoothstep(1.032f, 1.31f, _e325)));
    let _e330 = low;
    let _e335 = fine_1;
    let _e340 = fiber;
    ridges = (((_e330.z * 0.39f) + (0.38f * _e335.y)) + (0.23f * _e340.x));
    let _e353 = ridges;
    color_1 = mix(vec3<f32>(0.913f, 0.103f, 0.015f), vec3<f32>(1.17f, 0.816f, 0.517f), vec3(_e353));
    let _e357 = color_1;
    let _e358 = solActivity;
    let _e361 = dust;
    let _e363 = front;
    let _e367 = ridges;
    let _e369 = ridges;
    return ((((_e357 * _e358.y) * _e361) * _e363) * (0.154f + ((2.94f * _e367) * _e369)));
}

fn solarEmitter(ray_8: vec3<f32>, closest_5: vec3<f32>, start_4: f32, footprint: f32, disk: f32) -> vec3<f32> {
    var ray_9: vec3<f32>;
    var closest_6: vec3<f32>;
    var start_5: f32;
    var footprint_1: f32;
    var disk_1: f32;
    var r_4: f32;
    var mu_2: f32;
    var local_5: f32;
    var end_4: f32;
    var phase_1: f32;
    var flow_6: vec3<f32>;
    var result: vec3<f32> = vec3(0f);
    var tail: f32;
    var rim: vec3<f32>;
    var sheet: vec4<f32>;
    var swirls: vec4<f32>;
    var strand: vec4<f32>;
    var thread: f32;
    var stream: f32;
    var haze: f32;
    var edge_1: f32;
    var burst: vec3<f32> = vec3<f32>(0.98093146f, 0.31977087f, 0.18920079f);
    var t_2: f32;
    var d_2: f32;

    ray_9 = ray_8;
    closest_6 = closest_5;
    start_5 = start_4;
    footprint_1 = footprint;
    disk_1 = disk;
    let _e65 = closest_6;
    r_4 = length(_e65);
    let _e70 = r_4;
    let _e71 = r_4;
    mu_2 = sqrt(max(0f, (1f - (_e70 * _e71))));
    let _e77 = r_4;
    if (_e77 < 1f) {
        let _e80 = mu_2;
        local_5 = -(_e80);
    } else {
        local_5 = 99f;
    }
    let _e84 = local_5;
    end_4 = _e84;
    let _e86 = solPhase;
    phase_1 = (_e86 * 0.02617994f);
    let _e90 = phase_1;
    let _e94 = phase_1;
    let _e98 = phase_1;
    flow_6 = vec3<f32>(sin((_e90 * 15f)), cos((_e94 * 18f)), sin((_e98 * 32f)));
    let _e107 = disk_1;
    if (_e107 > 0.001f) {
        let _e110 = result;
        let _e111 = disk_1;
        let _e112 = closest_6;
        let _e113 = ray_9;
        let _e114 = mu_2;
        let _e118 = mu_2;
        let _e119 = footprint_1;
        let _e120 = flow_6;
        let _e121 = solarDisk(normalize((_e112 - (_e113 * _e114))), _e118, _e119, _e120);
        result = (_e110 + (_e111 * _e121));
    }
    let _e124 = r_4;
    if (_e124 > 0.98f) {
        {
            let _e128 = r_4;
            tail = max(0f, (_e128 - 1f));
            let _e133 = closest_6;
            let _e134 = r_4;
            rim = (_e133 / vec3(_e134));
            let _e138 = rim;
            let _e141 = flow_6;
            let _e145 = granulation(((_e138 * 32f) + (_e141 * 0.179f)));
            sheet = _e145;
            let _e147 = rim;
            let _e150 = sheet;
            let _e155 = tail;
            let _e160 = flow_6;
            let _e164 = granulation(((((_e147 * 106f) + (_e150.yzw * 2.3f)) - vec3((_e155 * 0.73f))) + (_e160 * 0.471f)));
            swirls = _e164;
            let _e166 = rim;
            let _e169 = swirls;
            let _e174 = tail;
            let _e179 = flow_6;
            let _e181 = granulation(((((_e166 * 339f) + (_e169.yzx * 1.67f)) - vec3((_e174 * 1.41f))) + _e179));
            strand = _e181;
            let _e184 = sheet;
            let _e188 = swirls;
            let _e193 = strand;
            thread = (((0.45f * _e184.x) + (0.32f * _e188.w)) + (0.23f * _e193.y));
            let _e199 = thread;
            let _e207 = strand;
            stream = (pow((0.38f + (_e199 * 1.14f)), 4f) * (0.23f + (0.72f * _e207.z)));
            let _e216 = tail;
            let _e223 = tail;
            let _e231 = tail;
            haze = (((0.61f * exp((-11f * _e216))) + (0.24f * exp((-2.51f * _e223)))) + (0.073f * exp((-1.07f * _e231))));
            let _e238 = r_4;
            let _e246 = strand;
            edge_1 = (0.65f * exp(((-(abs((_e238 - 1f))) * 127f) + (1.47f * _e246.z))));
            let _e253 = result;
            let _e258 = haze;
            let _e259 = stream;
            let _e261 = edge_1;
            let _e266 = r_4;
            result = (_e253 + ((vec3<f32>(1f, 0.389f, 0.126f) * ((_e258 * _e259) + _e261)) * smoothstep(0.98f, 1f, _e266)));
            let _e270 = result;
            let _e277 = tail;
            let _e283 = sheet;
            let _e290 = r_4;
            result = (_e270 + (((vec3<f32>(0.212f, 0.157f, 0.111f) * exp((-1.8f * _e277))) * (0.42f + (0.74f * _e283.z))) * smoothstep(1f, 1.4f, _e290)));
        }
    }
    let _e294 = r_4;
    if (_e294 < 1.6f) {
        let _e297 = result;
        let _e298 = ray_9;
        let _e299 = closest_6;
        let _e300 = start_5;
        let _e301 = end_4;
        let _e302 = footprint_1;
        let _e303 = flow_6;
        let _e304 = solarLoops(_e298, _e299, _e300, _e301, _e302, _e303);
        result = (_e297 + _e304);
    }
    let _e306 = solActivity;
    if (_e306.x > 0f) {
        {
            let _e321 = burst;
            let _e322 = closest_6;
            let _e324 = ray_9;
            t_2 = dot((_e321 - _e322), _e324);
            let _e327 = t_2;
            let _e328 = start_5;
            let _e330 = t_2;
            let _e331 = end_4;
            if ((_e327 > _e328) && (_e330 < _e331)) {
                {
                    let _e334 = closest_6;
                    let _e335 = ray_9;
                    let _e336 = t_2;
                    let _e339 = burst;
                    d_2 = distance((_e334 + (_e335 * _e336)), _e339);
                    let _e342 = result;
                    let _e347 = solActivity;
                    let _e351 = d_2;
                    let _e358 = d_2;
                    let _e366 = d_2;
                    result = (_e342 + ((vec3<f32>(1.23f, 0.86f, 0.54f) * _e347.x) * (((0.47f * exp((-(_e351) * 7f))) + (1.62f * exp((-(_e358) * 29f)))) + (3.1f * exp((-(_e366) * 78f))))));
                }
            }
        }
    }
    let _e375 = result;
    let _e376 = ray_9;
    let _e377 = closest_6;
    let _e378 = start_5;
    let _e379 = end_4;
    let _e380 = flow_6;
    let _e381 = ejectaShell(_e376, _e377, _e378, _e379, _e380);
    result = (_e375 + _e381);
    let _e383 = result;
    return _e383;
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var angleShift: f32 = 0f;
    var d_3: vec3<f32>;
    var gal: vec3<f32>;
    var uv: vec2<f32>;
    var du: vec2<f32>;
    var dv: vec2<f32>;
    var stars: vec3<f32>;
    var dust_1: f32;
    var bg: vec3<f32>;
    var optics: f32;
    var a_4: f32;
    var apparent: f32;
    var power_1: f32;
    var off: f32;
    var aa: f32;
    var facing_1: bool;
    var local_6: f32;
    var disk_2: f32;
    var point: vec3<f32>;
    var glare: vec3<f32>;
    var light: vec3<f32>;
    var r_5: f32;
    var k: f32;
    var ray_10: vec3<f32>;
    var center_1: vec3<f32>;
    var closest_7: vec3<f32>;
    var resolved: vec3<f32>;
    var bloom: f32;

    let _e55 = vRay_1;
    rd_2 = normalize(_e55);
    let _e60 = earthLimb;
    if (_e60.w > 0.001f) {
        {
            let _e64 = rd_2;
            let _e65 = limbAngle(_e64);
            angleShift = _e65;
            let _e66 = angleShift;
            if (_e66 > 0.0000001f) {
                let _e69 = rd_2;
                let _e70 = angleShift;
                let _e72 = shiftRay(_e69, -(_e70));
                rd_2 = _e72;
            }
        }
    }
    let _e73 = rd_2;
    let _e75 = rd_2;
    let _e78 = rd_2;
    d_3 = vec3<f32>(_e73.x, -(_e75.z), _e78.y);
    let _e82 = d_3;
    let _e91 = d_3;
    let _e98 = d_3;
    gal = vec3<f32>(dot(_e82, vec3<f32>(-0.05487556f, -0.8734371f, -0.483835f)), dot(_e91, vec3<f32>(0.49410942f, -0.44482964f, 0.7469822f)), dot(_e98, vec3<f32>(-0.8676661f, -0.19807637f, 0.4559838f)));
    let _e109 = gal;
    let _e111 = gal;
    let _e118 = gal;
    uv = vec2<f32>((0.5f - (atan2(_e109.y, _e111.x) * 0.15915494f)), (0.5f + (asin(clamp(_e118.z, -1f, 1f)) * 0.31830987f)));
    let _e130 = uv;
    let _e131 = dpdx(_e130);
    du = _e131;
    let _e133 = uv;
    let _e134 = pv_dFdy_1(_e133);
    dv = _e134;
    let _e137 = du;
    let _e139 = du;
    du.x = (_e137.x - round(_e139.x));
    let _e144 = dv;
    let _e146 = dv;
    dv.x = (_e144.x - round(_e146.x));
    let _e150 = uv;
    let _e151 = du;
    let _e152 = dv;
    let _e153 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e150, _e151, _e152);
    stars = _e153.xyz;
    let _e156 = stars;
    let _e160 = stars;
    let _e165 = stars;
    dust_1 = (((_e156.x * 0.28f) + (_e160.y * 0.54f)) + (_e165.z * 0.18f));
    let _e177 = stars;
    bg = (vec3<f32>(0.004f, 0.009f, 0.021f) + (max(vec3(0f), (_e177 - vec3(0.041f))) * vec3<f32>(0.28f, 0.39f, 0.62f)));
    let _e189 = bg;
    let _e192 = dust_1;
    bg = (_e189 + (smoothstep(0.07f, 0.34f, _e192) * vec3<f32>(0.008f, 0.01f, 0.018f)));
    let _e200 = bg;
    let _e201 = skyExposure;
    bg = (_e200 * _e201);
    let _e204 = uSize;
    optics = clamp((2f * _e204.y), 0.00001f, 1f);
    let _e211 = rd_2;
    let _e212 = sun;
    let _e215 = optics;
    a_4 = (length((_e211 - _e212)) / _e215);
    let _e218 = angle;
    let _e219 = optics;
    apparent = (_e218 / _e219);
    let _e222 = angle;
    power_1 = clamp((_e222 / 0.0046f), 0f, 2f);
    let _e229 = rd_2;
    let _e230 = sun;
    off = length(cross(_e229, _e230));
    let _e236 = rd_2;
    let _e237 = dpdx(_e236);
    let _e239 = rd_2;
    let _e240 = pv_dFdy_2(_e239);
    aa = max(0.0000001f, (0.61f * max(length(_e237), length(_e240))));
    let _e246 = rd_2;
    let _e247 = sun;
    facing_1 = (dot(_e246, _e247) > 0f);
    let _e252 = facing_1;
    if _e252 {
        let _e254 = angle;
        let _e255 = aa;
        let _e257 = angle;
        let _e258 = aa;
        let _e260 = off;
        let _e265 = apparent;
        local_6 = ((1f - smoothstep((_e254 - _e255), (_e257 + _e258), _e260)) * smoothstep(0f, 0.00005f, _e265));
    } else {
        local_6 = 0f;
    }
    let _e270 = local_6;
    disk_2 = _e270;
    let _e276 = disk_2;
    point = ((vec3<f32>(1f, 0.94f, 0.83f) * _e276) * 3f);
    let _e286 = a_4;
    let _e296 = power_1;
    glare = (((vec3<f32>(1f, 0.94f, 0.83f) * pow((1f + (_e286 * 50f)), -2f)) * 1.3f) * _e296);
    let _e299 = glare;
    let _e304 = a_4;
    let _e310 = power_1;
    let _e316 = a_4;
    let _e322 = power_1;
    glare = (_e299 + (((vec3<f32>(0.75f, 0.74f, 0.72f) * exp((-(_e304) * 22f))) * _e310) + (((vec3<f32>(0.66f, 0.65f, 0.59f) * exp((-(_e316) * 5f))) * _e322) * 0.13f)));
    let _e328 = point;
    let _e329 = glare;
    let _e330 = sunVisible;
    light = (_e328 + (_e329 * _e330));
    let _e334 = facing_1;
    let _e335 = off;
    let _e336 = angle;
    let _e341 = apparent;
    if ((_e334 && (_e335 < (_e336 * 11f))) && (_e341 > 0.00002f)) {
        {
            let _e345 = off;
            let _e346 = angle;
            r_5 = (_e345 / _e346);
            let _e351 = apparent;
            let _e356 = r_5;
            k = (smoothstep(0.003f, 0.03f, _e351) * (1f - smoothstep(7f, 10f, _e356)));
            let _e361 = toSun;
            let _e362 = rd_2;
            ray_10 = (_e361 * _e362);
            let _e365 = toSun;
            let _e366 = sun;
            center_1 = (_e365 * _e366);
            let _e369 = ray_10;
            let _e370 = ray_10;
            let _e371 = center_1;
            let _e374 = angle;
            closest_7 = (cross(_e369, cross(_e370, _e371)) / vec3(_e374));
            let _e378 = ray_10;
            let _e379 = closest_7;
            let _e380 = ray_10;
            let _e381 = center_1;
            let _e384 = angle;
            let _e386 = aa;
            let _e387 = angle;
            let _e389 = disk_2;
            let _e390 = solarEmitter(_e378, _e379, (-(dot(_e380, _e381)) / _e384), (_e386 / _e387), _e389);
            resolved = _e390;
            let _e392 = solActivity;
            let _e394 = a_4;
            bloom = (_e392.x * exp((-(_e394) * 27f)));
            let _e401 = light;
            let _e402 = resolved;
            let _e404 = glare;
            let _e406 = sunVisible;
            let _e409 = r_5;
            let _e413 = k;
            let _e417 = k;
            let _e420 = resolved;
            let _e423 = bloom;
            light = (mix(_e401, (_e402 + (((0.16f * _e404) * _e406) * step(1f, _e409))), vec3(_e413)) + ((1f - _e417) * ((0.3f * _e420) + vec3((0.18f * _e423)))));
        }
    }
    let _e429 = bg;
    let _e431 = disk_2;
    let _e434 = light;
    let _e436 = angleShift;
    let _e437 = limbExtinction(_e436);
    bg = (((_e429 * (1f - _e431)) + _e434) * _e437);
    let _e439 = bg;
    let _e440 = pv_fragCoord;
    let _e442 = hash(_e440.xy);
    bg = (_e439 + vec3(((_e442 - 0.5f) / 320f)));
    let _e449 = bg;
    pv_fragColor = vec4<f32>(_e449.x, _e449.y, _e449.z, 1f);
    return;
}

fn main_1() {
    let _e55 = pv_uniforms;
    uLook = _e55.pv_uLook;
    let _e57 = pv_uniforms;
    uSize = _e57.pv_uSize;
    let _e59 = pv_uniforms;
    earthLimb = _e59.pv_earthLimb;
    let _e61 = pv_uniforms;
    earthAxis = _e61.pv_earthAxis;
    let _e63 = pv_uniforms;
    skyExposure = _e63.pv_skyExposure;
    let _e65 = pv_uniforms;
    sun = _e65.pv_sun;
    let _e67 = pv_uniforms;
    angle = _e67.pv_angle;
    let _e69 = pv_uniforms;
    sunVisible = _e69.pv_sunVisible;
    let _e71 = pv_uniforms;
    toSun = _e71.pv_toSun;
    let _e73 = pv_uniforms;
    time = _e73.pv_time;
    let _e75 = pv_uniforms;
    solActivity = _e75.pv_solActivity;
    let _e77 = pv_uniforms;
    solPhase = _e77.pv_solPhase;
    let _e79 = pv_uniforms;
    gpuViewportSize = _e79.pv_gpuViewportSize;
    let _e82 = gl_FragCoord_1;
    let _e84 = gpuViewportSize;
    let _e86 = gl_FragCoord_1;
    let _e89 = gl_FragCoord_1;
    let _e90 = _e89.zw;
    pv_fragCoord = vec4<f32>(_e82.x, (_e84.y - _e86.y), _e90.x, _e90.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e84 = pv_fragColor;
    return FragmentOutput(_e84);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`earthLimb`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`earthAxis`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`skyExposure`,type:`float`,count:1,array:!1,offset:108,stride:4,columns:1,rows:1,kind:`float`},{name:`sun`,type:`vec3`,count:1,array:!1,offset:112,stride:12,columns:1,rows:3,kind:`float`},{name:`angle`,type:`float`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`float`},{name:`sunVisible`,type:`float`,count:1,array:!1,offset:128,stride:4,columns:1,rows:1,kind:`float`},{name:`toSun`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:220,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:224,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:240,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`solNoise`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};