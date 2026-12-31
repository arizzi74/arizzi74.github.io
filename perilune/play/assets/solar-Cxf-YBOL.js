var e={label:`solar`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_earthLimb: vec4<f32>,
    pv_earthAxis: vec3<f32>,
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

    let _e39 = position_1;
    let _e41 = uClip;
    let _e44 = uClip;
    p = ((_e39.xy * _e41.zw) + _e44.xy);
    let _e48 = p;
    vScreen = _e48;
    let _e49 = uLook;
    let _e50 = uRight;
    let _e51 = p;
    let _e54 = uSize;
    let _e58 = uUp;
    let _e59 = p;
    let _e62 = uSize;
    vRay = ((_e49 + ((_e50 * _e51.x) * _e54.x)) + ((_e58 * _e59.y) * _e62.y));
    let _e67 = p;
    gl_Position = vec4<f32>(_e67.x, _e67.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e40 = pv_uniforms;
    uRight = _e40.pv_uRight;
    let _e42 = pv_uniforms;
    uUp = _e42.pv_uUp;
    let _e44 = pv_uniforms;
    uLook = _e44.pv_uLook;
    let _e46 = pv_uniforms;
    uSize = _e46.pv_uSize;
    let _e48 = pv_uniforms;
    uClip = _e48.pv_uClip;
    pv_main();
    let _e51 = gl_Position;
    let _e53 = gl_Position;
    gl_Position.z = ((_e51.z + _e53.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e50 = vRay;
    let _e52 = vScreen;
    let _e54 = gl_Position;
    return VertexOutput(_e50, _e52, _e54);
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
    let _e53 = value_1;
    let _e54 = dpdy(_e53);
    return -(_e54);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e53 = value_3;
    let _e54 = dpdy(_e53);
    return -(_e54);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e53 = value_5;
    let _e54 = dpdy(_e53);
    return -(_e54);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e53 = value_7;
    let _e54 = dpdy(_e53);
    return -(_e54);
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
    let _e60 = r_1;
    let _e61 = r_1;
    let _e63 = along_1;
    let _e64 = along_1;
    closest = sqrt(max(0f, ((_e60 * _e61) - (_e63 * _e64))));
    let _e72 = along_1;
    q = (abs(_e72) * 20.2202f);
    let _e77 = along_1;
    if (_e77 >= 0f) {
        {
            let _e80 = unit;
            let _e82 = r_1;
            let _e87 = invH;
            let _e92 = q;
            let _e95 = q;
            let _e98 = q;
            let _e107 = along_1;
            let _e108 = along_1;
            let _e110 = r_1;
            let _e111 = r_1;
            return (((_e80 * exp((-(max(0f, (_e82 - 1f))) * _e87))) / (1f + (_e92 * (1.12838f + ((0.64f * _e95) / (1f + _e98)))))) * sqrt(max(0f, (1f - ((_e107 * _e108) / (_e110 * _e111))))));
        }
    }
    let _e118 = closest;
    if (_e118 > 1.015f) {
        return 0f;
    }
    let _e123 = q;
    let _e126 = q;
    let _e128 = q;
    incoming = tanh(min(10f, (_e123 * (1.12838f + ((0.086f * _e126) * _e128)))));
    let _e135 = unit;
    let _e137 = incoming;
    let _e141 = closest;
    let _e146 = invH;
    return ((_e135 * (1f + _e137)) * exp((-(max(0f, (_e141 - 1f))) * _e146)));
}

fn projectEarth(ray: vec3<f32>) -> vec3<f32> {
    var ray_1: vec3<f32>;

    ray_1 = ray;
    let _e53 = ray_1;
    let _e55 = earthAxis;
    let _e57 = ray_1;
    let _e58 = earthAxis;
    return normalize((_e53 + ((0.00336409f * _e55) * dot(_e57, _e58))));
}

fn limbAngle(ray_2: vec3<f32>) -> f32 {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e53 = earthLimb;
    let _e56 = ray_3;
    let _e57 = projectEarth(_e56);
    let _e58 = earthLimb;
    let _e61 = bendAir(length(_e53.xyz), dot(_e57, _e58.xyz));
    let _e62 = earthLimb;
    return (_e61 * _e62.w);
}

fn shiftRay(rd: vec3<f32>, radians_: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var radians_1: f32;
    var vertical: vec3<f32>;

    rd_1 = rd;
    radians_1 = radians_;
    let _e55 = earthLimb;
    let _e57 = rd_1;
    let _e58 = earthLimb;
    let _e60 = rd_1;
    vertical = (_e55.xyz - (_e57 * dot(_e58.xyz, _e60)));
    let _e65 = rd_1;
    let _e66 = vertical;
    let _e67 = radians_1;
    let _e68 = vertical;
    return normalize((_e65 + (_e66 * (_e67 / max(length(_e68), 0.001f)))));
}

fn limbExtinction(a: f32) -> vec3<f32> {
    var a_1: f32;

    a_1 = a;
    let _e62 = a_1;
    return exp((vec3<f32>(-1.72f, -3.98f, -9.4f) * (_e62 / 0.0197804f)));
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e53 = p_1;
    p3_ = fract((vec3<f32>(_e53.xyx) * 0.1031f));
    let _e60 = p3_;
    let _e61 = p3_;
    let _e62 = p3_;
    p3_ = (_e60 + vec3(dot(_e61, (_e62.yzx + vec3(33.33f)))));
    let _e70 = p3_;
    let _e72 = p3_;
    let _e75 = p3_;
    return fract(((_e70.x + _e72.y) * _e75.z));
}

fn granulation(p_2: vec3<f32>) -> vec4<f32> {
    var p_3: vec3<f32>;
    var i: vec3<f32>;
    var f: vec3<f32>;
    var a_2: vec2<f32>;

    p_3 = p_2;
    let _e54 = p_3;
    i = floor(_e54);
    let _e57 = p_3;
    f = fract(_e57);
    let _e60 = f;
    let _e61 = f;
    let _e65 = f;
    f = ((_e60 * _e61) * (vec3(3f) - (2f * _e65)));
    let _e70 = i;
    let _e72 = i;
    let _e79 = f;
    a_2 = ((((_e70.xy + (_e72.z * vec2<f32>(37f, 17f))) + _e79.xy) + vec2(0.5f)) / vec2(256f));
    let _e89 = a_2;
    let _e91 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, _e89, 0f);
    let _e92 = a_2;
    let _e105 = textureSampleLevel(pv_solNoise_texture, pv_solNoise_sampler, (_e92 + vec2<f32>(0.14453125f, 0.06640625f)), 0f);
    let _e106 = f;
    return mix(_e91, _e105, vec4(_e106.z));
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
    let _e61 = n_1;
    let _e63 = flow_1;
    let _e67 = granulation(((7.37f * _e61) + (_e63 * 0.141f)));
    network = _e67;
    let _e69 = network;
    whorl = (_e69.xyz - vec3(0.5f));
    let _e76 = n_1;
    let _e78 = whorl;
    let _e82 = flow_1;
    let _e86 = granulation((((19f * _e76) + (_e78 * 2.7f)) + (_e82 * 0.18f)));
    region = _e86;
    let _e89 = n_1;
    let _e91 = whorl;
    let _e95 = region;
    let _e100 = flow_1;
    let _e104 = granulation(((((47.55f * _e89) + (_e91 * 4.8f)) + (_e95.yzx * 1.72f)) + (_e100 * 0.22f)));
    plume = _e104;
    let _e107 = n_1;
    let _e109 = whorl;
    let _e113 = plume;
    let _e118 = flow_1;
    let _e122 = granulation(((((137f * _e107) + (_e109 * 7f)) + (_e113.xyz * 1.39f)) + (_e118 * 0.79f)));
    cell = _e122;
    let _e127 = pixel_1;
    fine = (1f - smoothstep(0.001f, 0.007f, _e127));
    let _e134 = pixel_1;
    detail = (1f - smoothstep(0.003f, 0.038f, _e134));
    let _e138 = cell;
    grain = (_e138.x - 0.5f);
    let _e143 = fine;
    if (_e143 > 0f) {
        let _e146 = grain;
        let _e147 = fine;
        let _e151 = n_1;
        let _e153 = cell;
        let _e158 = flow_1;
        let _e162 = granulation((((435f * _e151) + (_e153.xyz * 1.3f)) + (_e158 * 1.21f)));
        grain = (_e146 + ((_e147 * 0.83f) * (_e162.y - 0.5f)));
    }
    let _e171 = n_1;
    belt = (1f - smoothstep(0.28f, 0.65f, abs(_e171.y)));
    let _e177 = network;
    let _e181 = region;
    let _e186 = plume;
    activity = (((_e177.w * 0.36f) + (_e181.x * 0.44f)) + (_e186.w * 0.2f));
    let _e194 = activity;
    let _e196 = belt;
    spot = (smoothstep(0.727f, 0.794f, _e194) * _e196);
    let _e201 = activity;
    let _e203 = belt;
    penumbra = (smoothstep(0.656f, 0.757f, _e201) * _e203);
    let _e206 = plume;
    let _e209 = cell;
    field = abs(((_e206.z + (0.24f * _e209.y)) - 0.574f));
    let _e219 = field;
    let _e224 = region;
    arc = (exp((-19f * _e219)) * smoothstep(0.481f, 0.797f, _e224.y));
    let _e231 = network;
    let _e238 = region;
    let _e244 = detail;
    let _e246 = plume;
    let _e252 = grain;
    let _e256 = arc;
    let _e260 = spot;
    let _e264 = penumbra;
    heat = (((0.47f + (0.117f * (_e231.x - 0.5f))) + (0.172f * (_e238.x - 0.5f))) + (_e244 * (((((0.238f * (_e246.y - 0.5f)) + (0.133f * _e252)) + (0.117f * _e256)) - (0.427f * _e260)) - (0.116f * _e264))));
    let _e280 = heat;
    c = mix(vec3<f32>(0.238f, 0.021f, 0.007f), vec3<f32>(0.981f, 0.307f, 0.041f), vec3(smoothstep(0.041f, 0.47f, _e280)));
    let _e285 = c;
    let _e292 = heat;
    c = mix(_e285, vec3<f32>(1.19f, 0.843f, 0.394f), vec3(smoothstep(0.389f, 0.786f, _e292)));
    let _e296 = c;
    let _e299 = mu_1;
    c = (_e296 * (0.673f + (0.423f * _e299)));
    let _e303 = c;
    let _e308 = arc;
    let _e310 = detail;
    c = (_e303 + (((vec3<f32>(0.853f, 0.289f, 0.073f) * _e308) * _e310) * 0.52f));
    let _e315 = n_1;
    d = distance(_e315, activePole);
    let _e318 = c;
    let _e324 = solActivity;
    let _e330 = d;
    let _e336 = plume;
    c = (_e318 + (((vec3<f32>(1.15f, 0.539f, 0.115f) * (0.3f + _e324.x)) * exp((-9.2f * _e330))) * (1f + (2.9f * _e336.x))));
    let _e342 = c;
    return _e342;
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
    let _e64 = pixel_3;
    if (_e64 > 0.094f) {
        return vec3(0f);
    }
    loop {
        let _e74 = i_1;
        if !((_e74 < 6i)) {
            break;
        }
        {
            let _e81 = i_1;
            id = f32(_e81);
            let _e84 = id;
            phase = (_e84 * 2.414f);
            let _e88 = i_1;
            if (_e88 == 0i) {
                local = activePole;
            } else {
                let _e91 = phase;
                let _e94 = phase;
                let _e99 = phase;
                local = normalize(vec3<f32>(cos(_e91), (0.38f * cos((_e94 * 1.61f))), sin(_e99)));
            }
            let _e104 = local;
            radial = _e104;
            let _e106 = i_1;
            if (_e106 == 5i) {
                radial = vec3<f32>(0.9124687f, 0.34607333f, 0.21825261f);
            }
            let _e129 = radial;
            east = normalize(cross(_e129, vec3<f32>(0f, 1f, 0f)));
            let _e137 = east;
            let _e138 = radial;
            let _e140 = east;
            let _e143 = phase;
            axis = normalize((cross(_e137, _e138) + ((_e140 * 0.43f) * cos((_e143 * 5.73f)))));
            let _e151 = axis;
            let _e152 = radial;
            side = cross(_e151, _e152);
            let _e155 = ray_5;
            let _e156 = side;
            facing = dot(_e155, _e156);
            let _e159 = facing;
            if (abs(_e159) < 0.047f) {
                continue;
            }
            let _e163 = closest_2;
            let _e164 = side;
            let _e167 = facing;
            t = (-(dot(_e163, _e164)) / _e167);
            let _e170 = t;
            let _e171 = start_1;
            let _e173 = t;
            let _e174 = end_1;
            if ((_e170 < _e171) || (_e173 > _e174)) {
                continue;
            }
            let _e177 = closest_2;
            let _e178 = t;
            let _e179 = ray_5;
            p_4 = (_e177 + (_e178 * _e179));
            let _e183 = p_4;
            let _e184 = radial;
            h = (dot(_e183, _e184) - 0.977f);
            let _e189 = i_1;
            if (_e189 == 0i) {
                local_2 = 0.167f;
            } else {
                let _e193 = i_1;
                if (_e193 == 5i) {
                    local_1 = 0.119f;
                } else {
                    let _e199 = phase;
                    local_1 = (0.079f + (0.019f * cos(_e199)));
                }
                let _e204 = local_1;
                local_2 = _e204;
            }
            let _e206 = local_2;
            width = _e206;
            let _e208 = i_1;
            if (_e208 == 0i) {
                let _e213 = solActivity;
                local_4 = (0.482f + (1.12f * _e213.x));
            } else {
                let _e217 = i_1;
                if (_e217 == 5i) {
                    let _e222 = solActivity;
                    local_3 = (0.331f + (0.94f * _e222.x));
                } else {
                    let _e228 = flow_3;
                    local_3 = (0.244f + (0.21f * _e228.x));
                }
                let _e233 = local_3;
                local_4 = _e233;
            }
            let _e235 = local_4;
            power = _e235;
            let _e237 = p_4;
            let _e238 = axis;
            let _e240 = width;
            let _e242 = h;
            let _e243 = width;
            let _e246 = power;
            q_1 = vec2<f32>((dot(_e237, _e238) / _e240), (_e242 / (_e243 * (0.845f + (0.57f * _e246)))));
            let _e253 = q_1;
            r_2 = length(_e253);
            let _e256 = h;
            let _e259 = r_2;
            if ((_e256 < 0f) || (_e259 > 1.55f)) {
                continue;
            }
            let _e263 = p_4;
            let _e266 = flow_3;
            let _e270 = granulation(((_e263 * 43f) + (_e266 * 0.47f)));
            a_3 = _e270;
            let _e272 = p_4;
            let _e275 = flow_3;
            let _e279 = a_3;
            let _e285 = granulation((((_e272 * 107f) + (_e275 * 0.71f)) + vec3((_e279.w * 1.4f))));
            b = _e285;
            let _e287 = r_2;
            let _e289 = b;
            let _e296 = a_3;
            radius = ((_e287 + (0.057f * (_e289.y - 0.5f))) + (0.092f * (_e296.x - 0.5f)));
            let _e305 = pixel_3;
            let _e307 = width;
            w = max(0.025f, ((1.14f * _e305) / _e307));
            let _e311 = radius;
            let _e319 = a_3;
            edges = abs(((vec3(_e311) - vec3<f32>(0.974f, 0.918f, 0.809f)) - (0.069f * (_e319.zxy - vec3(0.5f)))));
            let _e328 = edges;
            let _e330 = edges;
            let _e332 = w;
            let _e333 = w;
            shells = exp(((-(_e328) * _e330) / vec3((_e332 * _e333))));
            let _e339 = shells;
            let _e347 = w;
            strands = (dot(_e339, vec3<f32>(0.84f, 0.5f, 0.385f)) * min(1f, (0.049f / _e347)));
            let _e354 = radius;
            sheath = exp((-6.48f * abs((_e354 - 0.951f))));
            let _e369 = a_3;
            color = mix(vec3<f32>(1f, 0.216f, 0.025f), vec3<f32>(1.16f, 0.632f, 0.19f), vec3(_e369.y));
            let _e374 = arcs;
            let _e375 = color;
            let _e376 = power;
            let _e380 = facing;
            let _e385 = b;
            let _e389 = strands;
            let _e391 = sheath;
            let _e395 = h;
            arcs = (_e374 + ((((_e375 * _e376) * smoothstep(0.047f, 0.285f, abs(_e380))) * (0.48f + _e385.w)) * ((_e389 + (0.572f * _e391)) + (0.72f * exp((-(_e395) * 31f))))));
        }
        continuing {
            let _e78 = i_1;
            i_1 = (_e78 + 1i);
        }
    }
    let _e404 = arcs;
    return _e404;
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
    let _e62 = solActivity;
    if (_e62.y <= 0.0001f) {
        return vec3(0f);
    }
    let _e70 = solActivity;
    size = (0.24f + (5.25f * _e70.z));
    let _e77 = size;
    center = (activePole * (0.925f + (0.59f * _e77)));
    let _e82 = closest_4;
    let _e83 = center;
    p_5 = (_e82 - _e83);
    let _e86 = ray_7;
    let _e88 = ray_7;
    d_1 = (_e86 + ((0.38f * _e88.z) * vec3<f32>(0f, 0f, 1f)));
    let _e98 = p_5;
    let _e100 = p_5;
    origin = (_e98 + ((0.38f * _e100.z) * vec3<f32>(0f, 0f, 1f)));
    let _e110 = d_1;
    let _e111 = d_1;
    rate = dot(_e110, _e111);
    let _e114 = origin;
    let _e115 = d_1;
    let _e118 = rate;
    t_1 = (-(dot(_e114, _e115)) / _e118);
    let _e121 = origin;
    let _e122 = t_1;
    let _e123 = d_1;
    impact = (_e121 + (_e122 * _e123));
    let _e127 = impact;
    let _e129 = size;
    r_3 = (length(_e127) / _e129);
    let _e132 = r_3;
    let _e135 = t_1;
    let _e136 = size;
    let _e138 = end_3;
    let _e141 = t_1;
    let _e142 = size;
    let _e144 = start_3;
    if (((_e132 > 1.31f) || ((_e135 - _e136) > _e138)) || ((_e141 + _e142) < _e144)) {
        return vec3(0f);
    }
    let _e149 = impact;
    let _e152 = size;
    let _e155 = flow_5;
    let _e159 = granulation((((_e149 * 4.82f) / vec3(_e152)) + (_e155 * 0.092f)));
    low = _e159;
    let _e161 = impact;
    let _e164 = size;
    let _e167 = low;
    let _e172 = flow_5;
    let _e176 = granulation(((((_e161 * 18.6f) / vec3(_e164)) + (_e167.xyz * 2.5f)) + (_e172 * 0.31f)));
    fine_1 = _e176;
    let _e178 = impact;
    let _e181 = size;
    let _e184 = fine_1;
    let _e189 = granulation((((_e178 * 43f) / vec3(_e181)) + (_e184.xyz * 1.14f)));
    fiber = _e189;
    let _e193 = low;
    let _e200 = fine_1;
    let _e207 = fiber;
    reach = (((0.91f + (0.119f * (_e193.x - 0.5f))) + (0.063f * (_e200.x - 0.5f))) + (0.024f * (_e207.x - 0.5f)));
    let _e215 = reach;
    let _e216 = reach;
    let _e218 = r_3;
    let _e219 = r_3;
    let _e223 = rate;
    let _e226 = size;
    arc_1 = (sqrt((max(0f, ((_e215 * _e216) - (_e218 * _e219))) / _e223)) * _e226);
    let _e229 = t_1;
    let _e230 = arc_1;
    let _e232 = end_3;
    let _e234 = t_1;
    let _e235 = arc_1;
    let _e237 = start_3;
    if (((_e229 - _e230) > _e232) || ((_e234 + _e235) < _e237)) {
        return vec3(0f);
    }
    let _e242 = r_3;
    let _e243 = reach;
    edge = abs((_e242 - _e243));
    let _e247 = r_3;
    let _e248 = reach;
    let _e253 = low;
    fold = abs((((_e247 - _e248) + 0.132f) + (0.065f * (_e253.w - 0.5f))));
    let _e264 = edge;
    let _e271 = edge;
    let _e279 = edge;
    dust = (((0.41f * exp((-5f * _e264))) + (0.69f * exp((-29f * _e271)))) + (0.59f * exp((-150f * _e279))));
    let _e285 = dust;
    let _e289 = fold;
    let _e296 = fold;
    dust = (_e285 + ((0.32f * exp((-16f * _e289))) + (0.27f * exp((-110f * _e296)))));
    let _e302 = closest_4;
    let _e303 = start_3;
    let _e304 = t_1;
    let _e305 = arc_1;
    let _e308 = ray_7;
    surface = (_e302 + (max(_e303, (_e304 - _e305)) * _e308));
    let _e312 = surface;
    outward = dot(_e312, activePole);
    let _e317 = outward;
    let _e322 = r_3;
    front = (smoothstep(0.71f, 0.96f, _e317) * (1f - smoothstep(1.032f, 1.31f, _e322)));
    let _e327 = low;
    let _e332 = fine_1;
    let _e337 = fiber;
    ridges = (((_e327.z * 0.39f) + (0.38f * _e332.y)) + (0.23f * _e337.x));
    let _e350 = ridges;
    color_1 = mix(vec3<f32>(0.913f, 0.103f, 0.015f), vec3<f32>(1.17f, 0.816f, 0.517f), vec3(_e350));
    let _e354 = color_1;
    let _e355 = solActivity;
    let _e358 = dust;
    let _e360 = front;
    let _e364 = ridges;
    let _e366 = ridges;
    return ((((_e354 * _e355.y) * _e358) * _e360) * (0.154f + ((2.94f * _e364) * _e366)));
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
    let _e62 = closest_6;
    r_4 = length(_e62);
    let _e67 = r_4;
    let _e68 = r_4;
    mu_2 = sqrt(max(0f, (1f - (_e67 * _e68))));
    let _e74 = r_4;
    if (_e74 < 1f) {
        let _e77 = mu_2;
        local_5 = -(_e77);
    } else {
        local_5 = 99f;
    }
    let _e81 = local_5;
    end_4 = _e81;
    let _e83 = solPhase;
    phase_1 = (_e83 * 0.02617994f);
    let _e87 = phase_1;
    let _e91 = phase_1;
    let _e95 = phase_1;
    flow_6 = vec3<f32>(sin((_e87 * 15f)), cos((_e91 * 18f)), sin((_e95 * 32f)));
    let _e104 = disk_1;
    if (_e104 > 0.001f) {
        let _e107 = result;
        let _e108 = disk_1;
        let _e109 = closest_6;
        let _e110 = ray_9;
        let _e111 = mu_2;
        let _e115 = mu_2;
        let _e116 = footprint_1;
        let _e117 = flow_6;
        let _e118 = solarDisk(normalize((_e109 - (_e110 * _e111))), _e115, _e116, _e117);
        result = (_e107 + (_e108 * _e118));
    }
    let _e121 = r_4;
    if (_e121 > 0.98f) {
        {
            let _e125 = r_4;
            tail = max(0f, (_e125 - 1f));
            let _e130 = closest_6;
            let _e131 = r_4;
            rim = (_e130 / vec3(_e131));
            let _e135 = rim;
            let _e138 = flow_6;
            let _e142 = granulation(((_e135 * 32f) + (_e138 * 0.179f)));
            sheet = _e142;
            let _e144 = rim;
            let _e147 = sheet;
            let _e152 = tail;
            let _e157 = flow_6;
            let _e161 = granulation(((((_e144 * 106f) + (_e147.yzw * 2.3f)) - vec3((_e152 * 0.73f))) + (_e157 * 0.471f)));
            swirls = _e161;
            let _e163 = rim;
            let _e166 = swirls;
            let _e171 = tail;
            let _e176 = flow_6;
            let _e178 = granulation(((((_e163 * 339f) + (_e166.yzx * 1.67f)) - vec3((_e171 * 1.41f))) + _e176));
            strand = _e178;
            let _e181 = sheet;
            let _e185 = swirls;
            let _e190 = strand;
            thread = (((0.45f * _e181.x) + (0.32f * _e185.w)) + (0.23f * _e190.y));
            let _e196 = thread;
            let _e204 = strand;
            stream = (pow((0.38f + (_e196 * 1.14f)), 4f) * (0.23f + (0.72f * _e204.z)));
            let _e213 = tail;
            let _e220 = tail;
            let _e228 = tail;
            haze = (((0.61f * exp((-11f * _e213))) + (0.24f * exp((-2.51f * _e220)))) + (0.073f * exp((-1.07f * _e228))));
            let _e235 = r_4;
            let _e243 = strand;
            edge_1 = (0.65f * exp(((-(abs((_e235 - 1f))) * 127f) + (1.47f * _e243.z))));
            let _e250 = result;
            let _e255 = haze;
            let _e256 = stream;
            let _e258 = edge_1;
            let _e263 = r_4;
            result = (_e250 + ((vec3<f32>(1f, 0.389f, 0.126f) * ((_e255 * _e256) + _e258)) * smoothstep(0.98f, 1f, _e263)));
            let _e267 = result;
            let _e274 = tail;
            let _e280 = sheet;
            let _e287 = r_4;
            result = (_e267 + (((vec3<f32>(0.212f, 0.157f, 0.111f) * exp((-1.8f * _e274))) * (0.42f + (0.74f * _e280.z))) * smoothstep(1f, 1.4f, _e287)));
        }
    }
    let _e291 = r_4;
    if (_e291 < 1.6f) {
        let _e294 = result;
        let _e295 = ray_9;
        let _e296 = closest_6;
        let _e297 = start_5;
        let _e298 = end_4;
        let _e299 = footprint_1;
        let _e300 = flow_6;
        let _e301 = solarLoops(_e295, _e296, _e297, _e298, _e299, _e300);
        result = (_e294 + _e301);
    }
    let _e303 = solActivity;
    if (_e303.x > 0f) {
        {
            let _e318 = burst;
            let _e319 = closest_6;
            let _e321 = ray_9;
            t_2 = dot((_e318 - _e319), _e321);
            let _e324 = t_2;
            let _e325 = start_5;
            let _e327 = t_2;
            let _e328 = end_4;
            if ((_e324 > _e325) && (_e327 < _e328)) {
                {
                    let _e331 = closest_6;
                    let _e332 = ray_9;
                    let _e333 = t_2;
                    let _e336 = burst;
                    d_2 = distance((_e331 + (_e332 * _e333)), _e336);
                    let _e339 = result;
                    let _e344 = solActivity;
                    let _e348 = d_2;
                    let _e355 = d_2;
                    let _e363 = d_2;
                    result = (_e339 + ((vec3<f32>(1.23f, 0.86f, 0.54f) * _e344.x) * (((0.47f * exp((-(_e348) * 7f))) + (1.62f * exp((-(_e355) * 29f)))) + (3.1f * exp((-(_e363) * 78f))))));
                }
            }
        }
    }
    let _e372 = result;
    let _e373 = ray_9;
    let _e374 = closest_6;
    let _e375 = start_5;
    let _e376 = end_4;
    let _e377 = flow_6;
    let _e378 = ejectaShell(_e373, _e374, _e375, _e376, _e377);
    result = (_e372 + _e378);
    let _e380 = result;
    return _e380;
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

    let _e52 = vRay_1;
    rd_2 = normalize(_e52);
    let _e57 = earthLimb;
    if (_e57.w > 0.001f) {
        {
            let _e61 = rd_2;
            let _e62 = limbAngle(_e61);
            angleShift = _e62;
            let _e63 = angleShift;
            if (_e63 > 0.0000001f) {
                let _e66 = rd_2;
                let _e67 = angleShift;
                let _e69 = shiftRay(_e66, -(_e67));
                rd_2 = _e69;
            }
        }
    }
    let _e70 = rd_2;
    let _e72 = rd_2;
    let _e75 = rd_2;
    d_3 = vec3<f32>(_e70.x, -(_e72.z), _e75.y);
    let _e79 = d_3;
    let _e88 = d_3;
    let _e95 = d_3;
    gal = vec3<f32>(dot(_e79, vec3<f32>(-0.05487556f, -0.8734371f, -0.483835f)), dot(_e88, vec3<f32>(0.49410942f, -0.44482964f, 0.7469822f)), dot(_e95, vec3<f32>(-0.8676661f, -0.19807637f, 0.4559838f)));
    let _e106 = gal;
    let _e108 = gal;
    let _e115 = gal;
    uv = vec2<f32>((0.5f - (atan2(_e106.y, _e108.x) * 0.15915494f)), (0.5f + (asin(clamp(_e115.z, -1f, 1f)) * 0.31830987f)));
    let _e127 = uv;
    let _e128 = dpdx(_e127);
    du = _e128;
    let _e130 = uv;
    let _e131 = pv_dFdy_1(_e130);
    dv = _e131;
    let _e134 = du;
    let _e136 = du;
    du.x = (_e134.x - round(_e136.x));
    let _e141 = dv;
    let _e143 = dv;
    dv.x = (_e141.x - round(_e143.x));
    let _e147 = uv;
    let _e148 = du;
    let _e149 = dv;
    let _e150 = textureSampleGrad(pv_milkyway_texture, pv_milkyway_sampler, _e147, _e148, _e149);
    stars = _e150.xyz;
    let _e153 = stars;
    let _e157 = stars;
    let _e162 = stars;
    dust_1 = (((_e153.x * 0.28f) + (_e157.y * 0.54f)) + (_e162.z * 0.18f));
    let _e174 = stars;
    bg = (vec3<f32>(0.004f, 0.009f, 0.021f) + (max(vec3(0f), (_e174 - vec3(0.041f))) * vec3<f32>(0.28f, 0.39f, 0.62f)));
    let _e186 = bg;
    let _e189 = dust_1;
    bg = (_e186 + (smoothstep(0.07f, 0.34f, _e189) * vec3<f32>(0.008f, 0.01f, 0.018f)));
    let _e198 = uSize;
    optics = clamp((2f * _e198.y), 0.00001f, 1f);
    let _e205 = rd_2;
    let _e206 = sun;
    let _e209 = optics;
    a_4 = (length((_e205 - _e206)) / _e209);
    let _e212 = angle;
    let _e213 = optics;
    apparent = (_e212 / _e213);
    let _e216 = angle;
    power_1 = clamp((_e216 / 0.0046f), 0f, 2f);
    let _e223 = rd_2;
    let _e224 = sun;
    off = length(cross(_e223, _e224));
    let _e230 = rd_2;
    let _e231 = dpdx(_e230);
    let _e233 = rd_2;
    let _e234 = pv_dFdy_2(_e233);
    aa = max(0.0000001f, (0.61f * max(length(_e231), length(_e234))));
    let _e240 = rd_2;
    let _e241 = sun;
    facing_1 = (dot(_e240, _e241) > 0f);
    let _e246 = facing_1;
    if _e246 {
        let _e248 = angle;
        let _e249 = aa;
        let _e251 = angle;
        let _e252 = aa;
        let _e254 = off;
        let _e259 = apparent;
        local_6 = ((1f - smoothstep((_e248 - _e249), (_e251 + _e252), _e254)) * smoothstep(0f, 0.00005f, _e259));
    } else {
        local_6 = 0f;
    }
    let _e264 = local_6;
    disk_2 = _e264;
    let _e270 = disk_2;
    point = ((vec3<f32>(1f, 0.94f, 0.83f) * _e270) * 3f);
    let _e280 = a_4;
    let _e290 = power_1;
    glare = (((vec3<f32>(1f, 0.94f, 0.83f) * pow((1f + (_e280 * 50f)), -2f)) * 1.3f) * _e290);
    let _e293 = glare;
    let _e298 = a_4;
    let _e304 = power_1;
    let _e310 = a_4;
    let _e316 = power_1;
    glare = (_e293 + (((vec3<f32>(0.75f, 0.74f, 0.72f) * exp((-(_e298) * 22f))) * _e304) + (((vec3<f32>(0.66f, 0.65f, 0.59f) * exp((-(_e310) * 5f))) * _e316) * 0.13f)));
    let _e322 = point;
    let _e323 = glare;
    let _e324 = sunVisible;
    light = (_e322 + (_e323 * _e324));
    let _e328 = facing_1;
    let _e329 = off;
    let _e330 = angle;
    let _e335 = apparent;
    if ((_e328 && (_e329 < (_e330 * 11f))) && (_e335 > 0.00002f)) {
        {
            let _e339 = off;
            let _e340 = angle;
            r_5 = (_e339 / _e340);
            let _e345 = apparent;
            let _e350 = r_5;
            k = (smoothstep(0.003f, 0.03f, _e345) * (1f - smoothstep(7f, 10f, _e350)));
            let _e355 = toSun;
            let _e356 = rd_2;
            ray_10 = (_e355 * _e356);
            let _e359 = toSun;
            let _e360 = sun;
            center_1 = (_e359 * _e360);
            let _e363 = ray_10;
            let _e364 = ray_10;
            let _e365 = center_1;
            let _e368 = angle;
            closest_7 = (cross(_e363, cross(_e364, _e365)) / vec3(_e368));
            let _e372 = ray_10;
            let _e373 = closest_7;
            let _e374 = ray_10;
            let _e375 = center_1;
            let _e378 = angle;
            let _e380 = aa;
            let _e381 = angle;
            let _e383 = disk_2;
            let _e384 = solarEmitter(_e372, _e373, (-(dot(_e374, _e375)) / _e378), (_e380 / _e381), _e383);
            resolved = _e384;
            let _e386 = solActivity;
            let _e388 = a_4;
            bloom = (_e386.x * exp((-(_e388) * 27f)));
            let _e395 = light;
            let _e396 = resolved;
            let _e398 = glare;
            let _e400 = sunVisible;
            let _e403 = r_5;
            let _e407 = k;
            let _e411 = k;
            let _e414 = resolved;
            let _e417 = bloom;
            light = (mix(_e395, (_e396 + (((0.16f * _e398) * _e400) * step(1f, _e403))), vec3(_e407)) + ((1f - _e411) * ((0.3f * _e414) + vec3((0.18f * _e417)))));
        }
    }
    let _e423 = bg;
    let _e425 = disk_2;
    let _e428 = light;
    let _e430 = angleShift;
    let _e431 = limbExtinction(_e430);
    bg = (((_e423 * (1f - _e425)) + _e428) * _e431);
    let _e433 = bg;
    let _e434 = pv_fragCoord;
    let _e436 = hash(_e434.xy);
    bg = (_e433 + vec3(((_e436 - 0.5f) / 320f)));
    let _e443 = bg;
    pv_fragColor = vec4<f32>(_e443.x, _e443.y, _e443.z, 1f);
    return;
}

fn main_1() {
    let _e52 = pv_uniforms;
    uLook = _e52.pv_uLook;
    let _e54 = pv_uniforms;
    uSize = _e54.pv_uSize;
    let _e56 = pv_uniforms;
    earthLimb = _e56.pv_earthLimb;
    let _e58 = pv_uniforms;
    earthAxis = _e58.pv_earthAxis;
    let _e60 = pv_uniforms;
    sun = _e60.pv_sun;
    let _e62 = pv_uniforms;
    angle = _e62.pv_angle;
    let _e64 = pv_uniforms;
    sunVisible = _e64.pv_sunVisible;
    let _e66 = pv_uniforms;
    toSun = _e66.pv_toSun;
    let _e68 = pv_uniforms;
    time = _e68.pv_time;
    let _e70 = pv_uniforms;
    solActivity = _e70.pv_solActivity;
    let _e72 = pv_uniforms;
    solPhase = _e72.pv_solPhase;
    let _e74 = pv_uniforms;
    gpuViewportSize = _e74.pv_gpuViewportSize;
    let _e77 = gl_FragCoord_1;
    let _e79 = gpuViewportSize;
    let _e81 = gl_FragCoord_1;
    let _e84 = gl_FragCoord_1;
    let _e85 = _e84.zw;
    pv_fragCoord = vec4<f32>(_e77.x, (_e79.y - _e81.y), _e85.x, _e85.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e80 = pv_fragColor;
    return FragmentOutput(_e80);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`earthLimb`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`earthAxis`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`sun`,type:`vec3`,count:1,array:!1,offset:112,stride:12,columns:1,rows:3,kind:`float`},{name:`angle`,type:`float`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`float`},{name:`sunVisible`,type:`float`,count:1,array:!1,offset:128,stride:4,columns:1,rows:1,kind:`float`},{name:`toSun`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`solActivity`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`solPhase`,type:`float`,count:1,array:!1,offset:220,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:224,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:240,textures:[{name:`milkyway`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`solNoise`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};