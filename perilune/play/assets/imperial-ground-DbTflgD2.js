var e={label:`imperial-ground`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_toSun: vec3<f32>,
    pv_localEye: vec3<f32>,
    pv_haze: vec3<f32>,
    pv_ceiling: vec3<f32>,
    pv_lowland: vec3<f32>,
    pv_cliff: vec3<f32>,
    pv_sunColor: vec3<f32>,
    pv_fillColor: vec3<f32>,
    pv_terrain: vec4<f32>,
    pv_mood: vec4<f32>,
    pv_craft: vec4<f32>,
    pv_stormLevel: f32,
    pv_time: f32,
    pv_radius: f32,
    pv_sunSlope: vec2<f32>,
}

struct VertexOutput {
    @location(0) groundPos: vec3<f32>,
    @location(1) groundNormal: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> groundPos: vec3<f32>;
var<private> groundNormal: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e41 = position_1;
    groundPos = _e41;
    let _e42 = normal_1;
    groundNormal = _e42;
    let _e44 = projectionMatrix;
    let _e45 = modelViewMatrix;
    let _e47 = position_1;
    gl_Position = ((_e44 * _e45) * vec4<f32>(_e47.x, _e47.y, _e47.z, 1f));
    return;
}

fn main_1() {
    let _e42 = pv_uniforms;
    modelViewMatrix = _e42.pv_modelViewMatrix;
    let _e44 = pv_uniforms;
    projectionMatrix = _e44.pv_projectionMatrix;
    pv_main();
    let _e47 = gl_Position;
    let _e49 = gl_Position;
    gl_Position.z = ((_e47.z + _e49.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e52 = groundPos;
    let _e54 = groundNormal;
    let _e56 = gl_Position;
    return VertexOutput(_e52, _e54, _e56);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_toSun: vec3<f32>,
    pv_localEye: vec3<f32>,
    pv_haze: vec3<f32>,
    pv_ceiling: vec3<f32>,
    pv_lowland: vec3<f32>,
    pv_cliff: vec3<f32>,
    pv_sunColor: vec3<f32>,
    pv_fillColor: vec3<f32>,
    pv_terrain: vec4<f32>,
    pv_mood: vec4<f32>,
    pv_craft: vec4<f32>,
    pv_stormLevel: f32,
    pv_time: f32,
    pv_radius: f32,
    pv_sunSlope: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const rotate: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));

var<private> toSun: vec3<f32>;
var<private> localEye: vec3<f32>;
var<private> haze: vec3<f32>;
var<private> ceiling: vec3<f32>;
var<private> lowland: vec3<f32>;
var<private> cliff: vec3<f32>;
var<private> sunColor: vec3<f32>;
var<private> fillColor: vec3<f32>;
var<private> terrain: vec4<f32>;
var<private> mood: vec4<f32>;
var<private> craft: vec4<f32>;
var<private> stormLevel: f32;
var<private> time: f32;
var<private> radius: f32;
var<private> sunSlope: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
@group(0) @binding(3)
var pv_siteDepth_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_siteDepth_sampler: sampler;
@group(0) @binding(5)
var pv_craftDepth_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_craftDepth_sampler: sampler;
var<private> groundPos_1: vec3<f32>;
var<private> groundNormal_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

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

fn grain(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var i: vec2<f32>;
    var f: vec2<f32>;

    p_1 = p;
    let _e62 = p_1;
    i = floor(_e62);
    let _e65 = p_1;
    f = fract(_e65);
    let _e68 = f;
    let _e69 = f;
    let _e73 = f;
    f = ((_e68 * _e69) * (vec2(3f) - (2f * _e73)));
    let _e78 = i;
    let _e79 = f;
    let _e88 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e78 + _e79) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e88.x;
}

fn fbm(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a: f32;

    p_3 = p_2;
    let _e63 = p_3;
    let _e64 = grain(_e63);
    a = (0.51f * _e64);
    let _e67 = p_3;
    p_3 = ((rotate * _e67) * 2.08f);
    let _e71 = a;
    let _e73 = p_3;
    let _e74 = grain(_e73);
    a = (_e71 + (0.26f * _e74));
    let _e77 = p_3;
    p_3 = ((rotate * _e77) * 2.06f);
    let _e81 = a;
    let _e83 = p_3;
    let _e84 = grain(_e83);
    a = (_e81 + (0.132f * _e84));
    let _e87 = p_3;
    p_3 = ((rotate * _e87) * 2.14f);
    let _e91 = a;
    let _e93 = p_3;
    let _e94 = grain(_e93);
    a = (_e91 + (0.066f * _e94));
    let _e97 = a;
    let _e99 = p_3;
    let _e103 = grain(((rotate * _e99) * 2.04f));
    return (_e97 + (0.033f * _e103));
}

fn unitRange(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e62 = x_1;
    return clamp(_e62, 0f, 1f);
}

fn atlasUV(uv: vec2<f32>, page: f32) -> vec2<f32> {
    var uv_1: vec2<f32>;
    var page_1: f32;

    uv_1 = uv;
    page_1 = page;
    let _e64 = mood;
    if (_e64.w != 4f) {
        let _e68 = uv_1;
        return _e68;
    }
    let _e69 = uv_1;
    let _e71 = page_1;
    let _e75 = uv_1;
    return vec2<f32>(((_e69.x + _e71) / 3f), _e75.y);
}

fn coverage(uv_2: vec2<f32>, h: f32) -> f32 {
    var uv_3: vec2<f32>;
    var h_1: f32;
    var top: f32;

    uv_3 = uv_2;
    h_1 = h;
    let _e64 = uv_3;
    let _e66 = textureSampleLevel(pv_siteDepth_texture, pv_siteDepth_sampler, _e64, 0f);
    top = (_e66.x * 1020f);
    let _e71 = h_1;
    let _e74 = h_1;
    let _e77 = top;
    return smoothstep((_e71 + 1.6f), (_e74 + 7f), _e77);
}

fn visibility(p_4: vec3<f32>) -> f32 {
    var p_5: vec3<f32>;
    var page_2: f32 = 0f;
    var origin: f32;
    var local: f32;
    var uv_4: vec2<f32>;
    var h_2: f32;
    var level: f32;
    var a_1: vec2<f32>;
    var b: vec2<f32>;
    var shade: f32;

    p_5 = p_4;
    let _e64 = mood;
    let _e68 = p_5;
    if ((_e64.w == 4f) && (abs(_e68.x) > 3265f)) {
        {
            let _e74 = p_5;
            origin = (sign(_e74.x) * 6530f);
            let _e81 = p_5;
            let _e83 = p_5;
            let _e86 = origin;
            let _e89 = origin;
            let _e91 = radius;
            p_5.y = (_e81.y + (((_e83.x - (0.5f * _e86)) * _e89) / _e91));
            let _e95 = p_5;
            let _e97 = origin;
            p_5.x = (_e95.x - _e97);
            let _e99 = origin;
            if (_e99 < 0f) {
                local = 1f;
            } else {
                local = 2f;
            }
            let _e105 = local;
            page_2 = _e105;
        }
    }
    let _e106 = p_5;
    let _e108 = sunSlope;
    let _e109 = p_5;
    uv_4 = ((((_e106.xz + (_e108 * _e109.y)) / vec2(4096f)) + vec2<f32>(0.45f, 0.72f)) + vec2(0.00048828125f));
    let _e126 = uv_4;
    let _e131 = uv_4;
    if (max(abs((_e126.x - 0.5f)), abs((_e131.y - 0.5f))) > 0.498f) {
        return 1f;
    }
    let _e142 = p_5;
    h_2 = max(-1.3f, _e142.y);
    let _e146 = uv_4;
    let _e147 = page_2;
    let _e148 = atlasUV(_e146, _e147);
    uv_4 = _e148;
    let _e149 = uv_4;
    let _e151 = textureSampleLevel(pv_siteDepth_texture, pv_siteDepth_sampler, _e149, 0f);
    level = (_e151.x * 1020f);
    let _e162 = level;
    let _e163 = h_2;
    a_1 = ((vec2<f32>(0.871f, 0.413f) * (0.83f + (smoothstep(42f, 450f, (_e162 - _e163)) * 0.648f))) / vec2(1024f));
    let _e174 = a_1;
    let _e177 = a_1;
    b = vec2<f32>(-(_e174.y), _e177.x);
    let _e181 = mood;
    if (_e181.w == 4f) {
        {
            let _e186 = a_1;
            a_1.x = (_e186.x / 3f);
            let _e191 = b;
            b.x = (_e191.x / 3f);
        }
    }
    let _e196 = uv_4;
    let _e197 = h_2;
    let _e198 = coverage(_e196, _e197);
    let _e201 = uv_4;
    let _e202 = a_1;
    let _e204 = h_2;
    let _e205 = coverage((_e201 + _e202), _e204);
    let _e206 = uv_4;
    let _e207 = a_1;
    let _e209 = h_2;
    let _e210 = coverage((_e206 - _e207), _e209);
    let _e212 = uv_4;
    let _e213 = b;
    let _e215 = h_2;
    let _e216 = coverage((_e212 + _e213), _e215);
    let _e218 = uv_4;
    let _e219 = b;
    let _e221 = h_2;
    let _e222 = coverage((_e218 - _e219), _e221);
    shade = ((0.4f * _e198) + (0.15f * (((_e205 + _e210) + _e216) + _e222)));
    let _e228 = shade;
    let _e231 = toSun;
    return (1f - (_e228 * smoothstep(0f, 0.09f, _e231.y)));
}

fn venNoise(x_2: vec3<f32>) -> f32 {
    var x_3: vec3<f32>;
    var i_1: vec3<f32>;
    var f_1: vec3<f32>;
    var p_6: vec2<f32>;

    x_3 = x_2;
    let _e62 = x_3;
    i_1 = floor(_e62);
    let _e65 = x_3;
    f_1 = fract(_e65);
    let _e68 = f_1;
    let _e69 = f_1;
    let _e73 = f_1;
    f_1 = ((_e68 * _e69) * (vec3(3f) - (2f * _e73)));
    let _e78 = i_1;
    let _e80 = f_1;
    let _e83 = i_1;
    p_6 = ((_e78.xy + _e80.xy) + (_e83.z * vec2<f32>(37f, 17f)));
    let _e91 = p_6;
    let _e99 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e91 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e101 = p_6;
    let _e110 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e101 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e112 = f_1;
    return mix(_e99.x, _e110.x, _e112.z);
}

fn cloudSea(p_7: vec3<f32>, v: vec3<f32>, height: f32, day: f32, lightMask: f32) -> vec3<f32> {
    var p_8: vec3<f32>;
    var v_1: vec3<f32>;
    var height_1: f32;
    var day_1: f32;
    var lightMask_1: f32;
    var rayScale: f32;
    var wind: vec3<f32>;
    var through: f32 = 1f;
    var scattered: vec3<f32> = vec3(0f);
    var halo: f32;
    var ref_: vec3<f32>;
    var shadowInk: vec3<f32> = vec3<f32>(0.128f, 0.033f, 0.171f);
    var sunward: vec3<f32> = vec3<f32>(1f, 0.526f, 0.462f);
    var phase: vec3<f32>;
    var offset: vec3<f32>;
    var i_2: i32 = 0i;
    var u: f32;
    var y: f32;
    var q: vec3<f32>;
    var uv_5: vec3<f32>;
    var large: f32;
    var billows: f32;
    var lenses: f32;
    var texture3_: f32;
    var lumps: f32;
    var thick: f32;
    var shadow: f32;
    var exposed: f32;
    var tint: vec3<f32>;
    var light: vec3<f32>;
    var scatter: f32;

    p_8 = p_7;
    v_1 = v;
    height_1 = height;
    day_1 = day;
    lightMask_1 = lightMask;
    let _e72 = v_1;
    rayScale = (1f / max(0.067f, _e72.y));
    let _e77 = time;
    wind = (_e77 * vec3<f32>(19f, 0f, 5.8f));
    let _e90 = v_1;
    let _e92 = toSun;
    halo = pow(max(0f, dot(-(_e90), _e92)), 8f);
    let _e98 = p_8;
    let _e100 = height_1;
    let _e101 = p_8;
    ref_ = vec3<f32>(_e98.x, _e100, _e101.z);
    let _e119 = halo;
    phase = (vec3<f32>(1f, 0.48f, 0.29f) * _e119);
    let _e122 = toSun;
    offset = ((_e122 * vec3<f32>(0.0029f, 0.0038f, 0.0029f)) * 77f);
    loop {
        let _e133 = i_2;
        if !((_e133 < 18i)) {
            break;
        }
        {
            let _e140 = i_2;
            u = ((f32(_e140) + 0.5f) / 18f);
            let _e149 = u;
            y = (-29f - (_e149 * 384f));
            let _e154 = ref_;
            let _e155 = v_1;
            let _e156 = y;
            let _e157 = height_1;
            let _e159 = rayScale;
            q = (_e154 + (_e155 * ((_e156 - _e157) * _e159)));
            let _e165 = y;
            q.y = _e165;
            let _e166 = q;
            let _e167 = wind;
            uv_5 = ((_e166 + _e167) * vec3<f32>(0.0029f, 0.0038f, 0.0029f));
            let _e175 = uv_5;
            let _e178 = u;
            let _e183 = venNoise((_e175 + vec3<f32>(0f, 0.61f, (_e178 * 0.32f))));
            large = _e183;
            let _e185 = uv_5;
            let _e188 = large;
            let _e196 = wind;
            let _e200 = venNoise(((((_e185 * 2.35f) + vec3(_e188)) + vec3<f32>(13.9f, 1.3f, 1.9f)) + (_e196 * 0.00036f)));
            billows = _e200;
            let _e202 = uv_5;
            let _e205 = billows;
            let _e216 = venNoise((((_e202 * 6.28f) + vec3((_e205 * 0.9f))) + vec3<f32>(1.7f, -9f, 12.2f)));
            lenses = _e216;
            let _e218 = uv_5;
            let _e221 = lenses;
            let _e225 = wind;
            let _e228 = venNoise((((_e218 * 15.3f) + vec3(_e221)) + (0.00091f * _e225)));
            texture3_ = _e228;
            let _e231 = large;
            let _e234 = billows;
            let _e238 = lenses;
            let _e242 = texture3_;
            lumps = ((((0.5f * _e231) + (0.27f * _e234)) + (0.16f * _e238)) + (0.07f * _e242));
            let _e248 = lumps;
            let _e250 = u;
            let _e256 = u;
            thick = (smoothstep(0.71f, 0.9f, (_e248 + (0.72f * _e250))) * smoothstep(0f, 0.11f, _e256));
            let _e260 = thick;
            if (_e260 > 0.001f) {
                {
                    let _e263 = uv_5;
                    let _e264 = offset;
                    let _e268 = u;
                    let _e273 = venNoise(((_e263 + _e264) + vec3<f32>(0f, 0.61f, (_e268 * 0.32f))));
                    shadow = _e273;
                    let _e276 = large;
                    let _e277 = shadow;
                    let _e282 = billows;
                    let _e288 = lenses;
                    let _e294 = u;
                    exposed = clamp(((((0.65f + ((_e276 - _e277) * 3.1f)) + ((_e282 - 0.5f) * 0.49f)) + ((_e288 - 0.5f) * 0.47f)) - (_e294 * 0.45f)), 0f, 1.2f);
                    let _e302 = shadowInk;
                    let _e307 = exposed;
                    let _e311 = lumps;
                    tint = mix(_e302, vec3<f32>(0.654f, 0.168f, 0.261f), vec3(((_e307 * 0.58f) + (0.32f * _e311))));
                    let _e317 = tint;
                    let _e320 = lightMask_1;
                    let _e324 = sunward;
                    let _e327 = halo;
                    let _e331 = exposed;
                    let _e334 = phase;
                    light = (((_e317 * (0.21f + (0.53f * _e320))) + ((_e324 * (0.31f + (0.47f * _e327))) * _e331)) + (_e334 * 0.21f));
                    let _e340 = thick;
                    let _e345 = rayScale;
                    scatter = (1f - exp(((-(_e340) * 0.382f) * min(3f, _e345))));
                    let _e351 = scattered;
                    let _e352 = through;
                    let _e353 = scatter;
                    let _e355 = light;
                    let _e356 = day_1;
                    let _e358 = shadowInk;
                    let _e366 = mood;
                    let _e370 = billows;
                    scattered = (_e351 + ((_e352 * _e353) * (((_e355 * _e356) + (_e358 * 0.143f)) + ((vec3<f32>(1.46f, 1.6f, 2.4f) * _e366.y) * (0.38f + _e370)))));
                    let _e376 = through;
                    let _e378 = scatter;
                    through = (_e376 * (1f - _e378));
                    let _e381 = through;
                    if (_e381 < 0.014f) {
                        break;
                    }
                }
            }
        }
        continuing {
            let _e137 = i_2;
            i_2 = (_e137 + 1i);
        }
    }
    let _e384 = scattered;
    let _e385 = shadowInk;
    let _e386 = through;
    let _e389 = day_1;
    return (_e384 + ((_e385 * _e386) * (0.29f + _e389)));
}

fn pv_main() {
    var ray: vec3<f32>;
    var dist: f32;
    var view: vec3<f32>;
    var n: vec3<f32>;
    var p_9: vec2<f32>;
    var height_2: f32;
    var climate: f32;
    var seed: f32;
    var wet: f32;
    var density: f32;
    var drift: vec2<f32>;
    var sunlit: f32;
    var uv_6: vec2<f32>;
    var broad: f32;
    var lightMask_2: f32;
    var q_1: vec2<f32>;
    var ridge: f32;
    var rock: f32;
    var dv: vec2<f32>;
    var footprint: f32;
    var close: f32;
    var fines: f32;
    var grit: f32;
    var perturb: vec2<f32>;
    var slope: f32;
    var hard: f32;
    var diff: f32;
    var albedo: vec3<f32>;
    var basin: vec2<f32>;
    var local_1: f32;
    var royal: f32;
    var water: f32;
    var seams: f32;
    var foamEdge: f32;
    var wind_1: f32;
    var frost: f32;
    var glaze: f32;
    var sheared: vec2<f32>;
    var flows: f32;
    var fineWaves: f32;
    var nearRipple: f32;
    var crest: f32;
    var stratum: f32;
    var dust: f32;
    var rise: f32;
    var streaks: f32;
    var grid: f32;
    var band: f32;
    var woods: f32;
    var treeline: f32;
    var wind_2: f32;
    var exposed_1: f32;
    var edge: f32;
    var split: f32;
    var joint: f32;
    var ice: vec3<f32>;
    var melt: f32;
    var floe: vec3<f32>;
    var iris: f32;
    var lawn: f32;
    var bloom: f32;
    var drift_1: f32;
    var ripple: f32;
    var sand: vec3<f32>;
    var centre: f32;
    var channel: f32;
    var basin_1: f32;
    var gravel: f32;
    var salt: f32;
    var grains: f32;
    var seams_1: f32;
    var split_1: f32;
    var breccia: f32;
    var rhyolite: vec3<f32>;
    var alpine: f32;
    var folded: vec2<f32>;
    var ravine: f32;
    var divide: f32;
    var groove: f32;
    var crag: f32;
    var snow: f32;
    var slate: vec3<f32>;
    var peaks: vec3<f32>;
    var lambert: f32;
    var day_2: f32;
    var direct: vec3<f32>;
    var diffuse: vec3<f32>;
    var col: vec3<f32>;
    var fres: f32;
    var fresnel: f32;
    var refl: vec3<f32>;
    var shine: f32;
    var ocean: vec2<f32>;
    var wind_3: vec2<f32>;
    var waves: f32;
    var ripples: f32;
    var foam: f32;
    var inshore: f32;
    var depth: f32;
    var waveNormal: vec3<f32>;
    var refl_1: vec3<f32>;
    var fresnel_1: f32;
    var wash: vec3<f32>;
    var abyss: vec3<f32>;
    var reef: f32;
    var oil: f32;
    var shine_1: f32;
    var cap: f32;
    var sea: vec3<f32>;
    var norm: vec3<f32>;
    var skyRay: vec3<f32>;
    var rim: vec2<f32>;
    var shadowWall: f32;
    var facing: f32;
    var arcade: vec3<f32>;
    var mirror: vec3<f32>;
    var fissure: f32;
    var melt_1: f32;
    var delta: vec2<f32>;
    var coord: vec2<f32>;
    var shadow_1: f32;
    var thin: f32;
    var slant: f32;
    var fog: f32;
    var veil: f32;
    var fogCol: vec3<f32>;
    var local_2: f32;
    var dusty: f32;
    var intoHaze: f32;
    var distant: vec3<f32>;
    var local_3: f32;
    var horizon: f32;

    let _e60 = localEye;
    let _e61 = groundPos_1;
    ray = (_e60 - _e61);
    let _e64 = ray;
    dist = length(_e64);
    let _e67 = ray;
    let _e68 = dist;
    view = (_e67 / vec3(max(_e68, 0.02f)));
    let _e74 = groundNormal_1;
    n = normalize(_e74);
    let _e77 = groundPos_1;
    p_9 = _e77.xz;
    let _e80 = mood;
    let _e84 = p_9;
    let _e85 = p_9;
    if ((_e80.w == 15f) && (dot(_e84, _e85) < 12769f)) {
        discard;
    }
    let _e90 = groundPos_1;
    let _e92 = p_9;
    let _e93 = p_9;
    let _e96 = radius;
    height_2 = (_e90.y + (dot(_e92, _e93) * (0.5f / _e96)));
    let _e101 = terrain;
    climate = _e101.x;
    let _e104 = terrain;
    seed = _e104.y;
    let _e107 = terrain;
    wet = _e107.z;
    let _e110 = terrain;
    density = _e110.w;
    let _e117 = time;
    drift = (vec2<f32>(1f, -0.28f) * _e117);
    let _e120 = groundPos_1;
    let _e121 = visibility(_e120);
    let _e125 = toSun;
    sunlit = (_e121 * smoothstep(-0.075f, 0.037f, _e125.y));
    let _e130 = p_9;
    let _e131 = groundPos_1;
    uv_6 = (_e130 + (_e131.y * vec2<f32>(0.51f, -0.358f)));
    let _e140 = uv_6;
    let _e143 = seed;
    let _e148 = fbm(((_e140 * 0.00183f) + vec2((_e143 * 179f))));
    broad = _e148;
    let _e151 = mood;
    let _e157 = uv_6;
    let _e160 = drift;
    let _e164 = seed;
    let _e169 = fbm((((_e157 * 0.00049f) + (_e160 * 0.0085f)) + vec2((_e164 * 384f))));
    lightMask_2 = (1f - ((_e151.x * 0.78f) * smoothstep(0.35f, 0.76f, _e169)));
    let _e174 = uv_6;
    q_1 = (_e174 * 0.0127f);
    let _e178 = q_1;
    let _e179 = broad;
    let _e184 = fbm((_e178 + vec2((_e179 * 3.1f))));
    ridge = _e184;
    let _e186 = uv_6;
    let _e189 = ridge;
    let _e194 = fbm(((_e186 * 0.077f) + vec2((_e189 * 2.3f))));
    rock = _e194;
    let _e196 = uv_6;
    let _e197 = dpdx(_e196);
    let _e199 = uv_6;
    let _e200 = pv_dFdy_1(_e199);
    dv = max(abs(_e197), abs(_e200));
    let _e204 = dv;
    let _e206 = dv;
    footprint = max(_e204.x, _e206.y);
    let _e213 = footprint;
    close = (1f - smoothstep(0.75f, 8f, _e213));
    let _e218 = uv_6;
    let _e221 = rock;
    let _e224 = fbm(((_e218 * 0.64f) + vec2(_e221)));
    let _e225 = close;
    fines = mix(0.5f, _e224, _e225);
    let _e229 = uv_6;
    let _e232 = grain((_e229 * 8.46f));
    let _e236 = footprint;
    grit = mix(0.5f, _e232, (1f - smoothstep(0.058f, 0.49f, _e236)));
    let _e241 = uv_6;
    let _e244 = rock;
    let _e254 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e241 * 0.12f) + vec2<f32>((_e244 * 0.92f), 0f)) / vec2(256f)), 0f);
    perturb = (_e254.xy - vec2(0.5f));
    let _e261 = n;
    slope = (1f - _e261.y);
    let _e267 = slope;
    let _e269 = ridge;
    hard = smoothstep(0.048f, 0.48f, ((_e267 + (0.25f * _e269)) - 0.103f));
    let _e276 = n;
    let _e277 = toSun;
    diff = dot(_e276, _e277);
    let _e280 = lowland;
    let _e281 = cliff;
    let _e282 = hard;
    albedo = mix(_e280, _e281, vec3(_e282));
    let _e286 = p_9;
    basin = (_e286 + vec2<f32>(6530f, 1050f));
    let _e292 = mood;
    if (_e292.w == 4f) {
        let _e299 = basin;
        let _e304 = basin;
        local_1 = (1f - smoothstep(0.97f, 1f, max((abs(_e299.x) / 1310f), (abs(_e304.y) / 856f))));
    } else {
        local_1 = 0f;
    }
    let _e314 = local_1;
    royal = _e314;
    let _e316 = wet;
    let _e321 = height_2;
    water = (_e316 * (1f - smoothstep(-1.25f, 1.9f, _e321)));
    let _e326 = mood;
    if (_e326.w == 2f) {
        {
            let _e330 = q_1;
            let _e334 = q_1;
            let _e339 = fines;
            let _e344 = grain((vec2<f32>((_e330.x * 0.74f), (_e334.y * 3.1f)) + vec2((_e339 * 0.21f))));
            seams = _e344;
            let _e347 = time;
            let _e350 = rock;
            let _e354 = p_9;
            foamEdge = (0.057f * sin((((_e347 * 0.78f) + (_e350 * 4f)) + (_e354.x * 0.018f))));
            let _e367 = height_2;
            let _e368 = foamEdge;
            water = (1f - smoothstep(-0.79f, -0.08f, (_e367 + _e368)));
            let _e372 = cliff;
            let _e373 = lowland;
            let _e376 = broad;
            let _e383 = ridge;
            let _e387 = seams;
            let _e391 = rock;
            albedo = (mix(_e372, _e373, vec3((0.33f + (0.58f * _e376)))) * (((0.52f + (0.28f * _e383)) + (0.46f * _e387)) + (0.27f * _e391)));
            let _e395 = n;
            let _e396 = perturb;
            let _e399 = perturb;
            let _e404 = close;
            n = normalize((_e395 + (vec3<f32>(_e396.x, 0f, _e399.y) * (0.053f + (0.034f * _e404)))));
        }
    } else {
        let _e410 = mood;
        if (_e410.w == 3f) {
            {
                let _e414 = uv_6;
                let _e419 = ridge;
                let _e424 = fbm(((_e414 * vec2<f32>(0.0038f, 0.046f)) + vec2((_e419 * 1.76f))));
                wind_1 = _e424;
                let _e428 = broad;
                let _e431 = ridge;
                let _e436 = wind_1;
                let _e439 = fines;
                let _e443 = rock;
                let _e448 = hard;
                frost = smoothstep(0.367f, 0.62f, ((((((_e428 * 0.39f) + (_e431 * 0.25f)) + (0.16f * _e436)) + (_e439 * 0.116f)) + (_e443 * 0.22f)) - (0.37f * _e448)));
                let _e455 = ridge;
                let _e459 = wind_1;
                let _e463 = fines;
                glaze = smoothstep(0.5f, 0.73f, (((_e455 * 0.49f) + (0.45f * _e459)) + (0.139f * _e463)));
                let _e468 = cliff;
                let _e471 = rock;
                let _e475 = lowland;
                let _e478 = wind_1;
                let _e482 = frost;
                albedo = mix((_e468 * (0.59f + (0.69f * _e471))), (_e475 * (0.86f + (0.44f * _e478))), vec3(_e482));
                let _e485 = albedo;
                let _e490 = glaze;
                let _e492 = frost;
                albedo = (_e485 + ((vec3<f32>(0.047f, 0.108f, 0.174f) * _e490) * _e492));
                let _e495 = n;
                let _e496 = perturb;
                let _e499 = perturb;
                let _e504 = frost;
                let _e508 = close;
                n = normalize((_e495 + ((vec3<f32>(_e496.x, 0f, _e499.y) * (0.26f - (0.16f * _e504))) * _e508)));
            }
        } else {
            let _e512 = climate;
            if (_e512 == 0f) {
                {
                    let _e515 = p_9;
                    let _e517 = broad;
                    let _e520 = ridge;
                    sheared = (rotate * (_e515 + vec2<f32>((151f * _e517), (105f * _e520))));
                    let _e526 = sheared;
                    let _e531 = ridge;
                    let _e535 = broad;
                    let _e540 = rock;
                    flows = (((dot(_e526, vec2<f32>(0.053f, 0.102f)) + (_e531 * 17.73f)) + (_e535 * 13.92f)) + (2.8f * _e540));
                    let _e544 = p_9;
                    let _e550 = rock;
                    let _e554 = fines;
                    fineWaves = cos(((dot(_e544, vec2<f32>(4.21f, 9.12f)) + (8f * _e550)) + (3f * _e554)));
                    let _e559 = fineWaves;
                    let _e563 = footprint;
                    nearRipple = (_e559 * (1f - smoothstep(0.086f, 0.74f, _e563)));
                    let _e568 = flows;
                    let _e572 = ridge;
                    let _e577 = nearRipple;
                    let _e583 = footprint;
                    crest = (((sin(_e568) * (0.023f + (0.05f * _e572))) + (0.031f * _e577)) * (1f - smoothstep(8f, 22f, _e583)));
                    let _e590 = height_2;
                    let _e594 = ridge;
                    let _e598 = rock;
                    let _e602 = broad;
                    stratum = (0.5f + (0.5f * cos(((((_e590 * 0.155f) + (18.6f * _e594)) + (4.91f * _e598)) + (6.78f * _e602)))));
                    let _e609 = q_1;
                    let _e613 = q_1;
                    let _e618 = q_1;
                    let _e623 = drift;
                    let _e627 = rock;
                    let _e630 = grain(((vec2<f32>(((_e609.x * 0.072f) + (_e613.y * 0.38f)), (_e618.y * 1.38f)) + (_e623 * 0.046f)) + vec2(_e627)));
                    dust = _e630;
                    let _e634 = height_2;
                    rise = smoothstep(120f, 306f, _e634);
                    let _e638 = dust;
                    let _e644 = broad;
                    streaks = (pow(max(0f, _e638), 2f) * smoothstep(0.35f, 0.65f, _e644));
                    let _e648 = lowland;
                    let _e651 = rock;
                    let _e655 = broad;
                    let _e659 = ridge;
                    let _e662 = crest;
                    let _e665 = cliff;
                    let _e667 = stratum;
                    let _e671 = ridge;
                    let _e676 = hard;
                    let _e677 = rise;
                    let _e681 = unitRange((_e676 + (_e677 * 0.66f)));
                    albedo = mix((_e648 * ((((0.756f + (0.245f * _e651)) + (0.26f * _e655)) + (0.076f * _e659)) + _e662)), (_e665 * ((0.665f + (_e667 * 0.29f)) + (_e671 * 0.61f))), vec3(_e681));
                    let _e684 = albedo;
                    let _e685 = haze;
                    let _e687 = streaks;
                    albedo = mix(_e684, _e685, vec3((0.12f * _e687)));
                    let _e691 = n;
                    let _e692 = perturb;
                    let _e697 = perturb;
                    let _e701 = nearRipple;
                    let _e705 = flows;
                    n = normalize((_e691 + vec3<f32>((_e692.x * 0.052f), 0f, (((_e697.y * 0.051f) + (_e701 * 0.036f)) + (cos(_e705) * 0.012f)))));
                }
            } else {
                let _e713 = climate;
                if (_e713 == 4f) {
                    {
                        let _e716 = lowland;
                        let _e719 = cliff;
                        let _e723 = slope;
                        let _e726 = rock;
                        let _e730 = ridge;
                        albedo = mix((_e716 * 1.15f), _e719, vec3(smoothstep(0.32f, 0.68f, (((0.86f * _e723) + (0.39f * _e726)) + (0.12f * _e730)))));
                    }
                } else {
                    let _e736 = climate;
                    let _e739 = mood;
                    if ((_e736 == 7f) && (_e739.w == 1f)) {
                        {
                            let _e744 = p_9;
                            let _e748 = grain(floor((_e744 * 0.039f)));
                            grid = _e748;
                            let _e750 = albedo;
                            let _e751 = lowland;
                            let _e754 = grid;
                            albedo = mix(_e750, (_e751 * (0.62f + (0.54f * _e754))), vec3(0.42f));
                        }
                    } else {
                        {
                            let _e762 = height_2;
                            let _e764 = ridge;
                            let _e769 = rock;
                            band = cos((((0.157f * _e762) + (_e764 * 23f)) + (6.2f * _e769)));
                            let _e776 = broad;
                            let _e779 = ridge;
                            let _e784 = rock;
                            let _e788 = fines;
                            woods = smoothstep(0.41f, 0.7f, ((((_e776 * 0.42f) + (_e779 * 0.31f)) + (0.146f * _e784)) + (0.164f * _e788)));
                            let _e795 = height_2;
                            let _e797 = ridge;
                            let _e803 = mood;
                            treeline = (smoothstep(680f, 1700f, (_e795 + (215f * (_e797 - 0.5f)))) * _e803.z);
                            let _e807 = albedo;
                            let _e808 = albedo;
                            let _e814 = woods;
                            let _e818 = hard;
                            albedo = mix(_e807, (_e808 * vec3<f32>(0.39f, 0.451f, 0.316f)), vec3(((_e814 * 0.82f) * (1f - _e818))));
                            let _e823 = albedo;
                            let _e828 = treeline;
                            let _e830 = hard;
                            let _e835 = rock;
                            albedo = mix(_e823, vec3<f32>(0.43f, 0.48f, 0.54f), vec3(((_e828 * (1f - _e830)) * (0.47f + (0.5f * _e835)))));
                            let _e841 = wet;
                            if (_e841 > 0.5f) {
                                let _e844 = cliff;
                                let _e847 = rock;
                                let _e851 = albedo;
                                let _e854 = height_2;
                                albedo = mix((_e844 * (0.31f + (0.46f * _e847))), _e851, vec3(smoothstep(3f, 74f, _e854)));
                            }
                            let _e858 = albedo;
                            let _e861 = ridge;
                            let _e865 = rock;
                            let _e869 = band;
                            let _e871 = hard;
                            albedo = (_e858 * (((0.76f + (0.28f * _e861)) + (0.19f * _e865)) + ((0.086f * _e869) * _e871)));
                            let _e875 = n;
                            let _e876 = perturb;
                            let _e879 = perturb;
                            let _e884 = hard;
                            let _e888 = close;
                            n = normalize((_e875 + ((vec3<f32>(_e876.x, 0f, _e879.y) * (0.24f + (0.09f * _e884))) * _e888)));
                        }
                    }
                }
            }
        }
    }
    let _e892 = mood;
    if (_e892.w == 6f) {
        {
            let _e896 = uv_6;
            let _e901 = ridge;
            let _e906 = fbm(((_e896 * vec2<f32>(0.033f, 0.006f)) + vec2((_e901 * 1.1f))));
            wind_2 = _e906;
            let _e910 = slope;
            let _e912 = ridge;
            let _e916 = wind_2;
            let _e920 = rock;
            exposed_1 = smoothstep(0.35f, 0.68f, (((_e910 + (0.29f * _e912)) + (0.25f * _e916)) + (0.11f * _e920)));
            let _e925 = uv_6;
            let _e929 = ridge;
            let _e933 = fbm(((_e925 * 0.0043f) + vec2((0.061f * _e929))));
            edge = abs((_e933 - 0.493f));
            let _e943 = footprint;
            let _e947 = edge;
            split = (1f - smoothstep(0f, (0.034f + (0.002f * min(8f, _e943))), _e947));
            let _e951 = split;
            let _e954 = rock;
            let _e958 = unitRange((_e951 * (0.53f + (0.66f * _e954))));
            joint = _e958;
            let _e968 = ridge;
            let _e971 = wind_2;
            ice = mix(vec3<f32>(0.047f, 0.285f, 0.348f), vec3<f32>(0.436f, 0.707f, 0.831f), vec3(((_e968 * 0.62f) + (_e971 * 0.53f))));
            let _e981 = wind_2;
            let _e984 = broad;
            let _e988 = joint;
            melt = smoothstep(0.38f, 0.67f, (((0.53f * _e981) + (0.6f * _e984)) - (0.29f * _e988)));
            let _e993 = ice;
            let _e994 = lowland;
            let _e995 = melt;
            let _e1000 = rock;
            floe = (mix(_e993, _e994, vec3(_e995)) * (0.83f + (0.29f * _e1000)));
            let _e1005 = floe;
            let _e1007 = joint;
            let _e1013 = footprint;
            floe = (_e1005 * (1f - ((_e1007 * 0.55f) * (1f - smoothstep(8f, 55f, _e1013)))));
            let _e1019 = floe;
            let _e1020 = cliff;
            let _e1022 = ridge;
            let _e1025 = rock;
            let _e1029 = exposed_1;
            albedo = mix(_e1019, (_e1020 * ((0.4f + _e1022) + (0.2f * _e1025))), vec3(_e1029));
            let _e1032 = n;
            let _e1033 = perturb;
            let _e1036 = perturb;
            let _e1041 = joint;
            let _e1045 = exposed_1;
            n = normalize((_e1032 + (vec3<f32>(_e1033.x, 0f, _e1036.y) * ((0.013f + (0.092f * _e1041)) + (0.051f * _e1045)))));
        }
    } else {
        let _e1051 = mood;
        if (_e1051.w == 8f) {
            {
                let _e1055 = uv_6;
                let _e1060 = broad;
                let _e1065 = fbm(((_e1055 * vec2<f32>(0.004f, 0.023f)) + vec2((_e1060 * 0.29f))));
                iris = _e1065;
                let _e1069 = iris;
                let _e1073 = fines;
                lawn = ((0.67f + (0.63f * _e1069)) + (0.14f * (_e1073 - 0.5f)));
                let _e1079 = albedo;
                let _e1080 = lowland;
                let _e1086 = lawn;
                let _e1091 = height_2;
                albedo = mix(_e1079, ((_e1080 * vec3<f32>(0.91f, 1f, 0.86f)) * _e1086), vec3((1f - smoothstep(97f, 232f, _e1091))));
            }
        } else {
            let _e1096 = mood;
            if (_e1096.w == 9f) {
                {
                    let _e1103 = ridge;
                    let _e1106 = rock;
                    let _e1110 = fines;
                    bloom = smoothstep(0.39f, 0.66f, (((0.63f * _e1103) + (0.33f * _e1106)) + (0.17f * _e1110)));
                    let _e1115 = albedo;
                    let _e1122 = ridge;
                    let _e1126 = bloom;
                    albedo = mix(_e1115, (vec3<f32>(0.194f, 0.11f, 0.217f) * (0.52f + (0.92f * _e1122))), vec3(_e1126));
                }
            } else {
                let _e1129 = mood;
                if (_e1129.w == 10f) {
                    {
                        let _e1135 = p_9;
                        let _e1138 = broad;
                        let _e1142 = ridge;
                        drift_1 = smoothstep(736f, 1830f, ((_e1135.x + (628f * _e1138)) + (211f * _e1142)));
                        let _e1147 = p_9;
                        let _e1151 = p_9;
                        let _e1157 = ridge;
                        ripple = sin((((_e1147.x * 0.081f) + (_e1151.y * 0.145f)) + (8f * _e1157)));
                        let _e1168 = rock;
                        let _e1172 = ridge;
                        let _e1176 = ripple;
                        sand = (vec3<f32>(0.813f, 0.594f, 0.345f) * (((0.76f + (0.32f * _e1168)) + (0.21f * _e1172)) + (0.051f * _e1176)));
                        let _e1181 = albedo;
                        let _e1182 = sand;
                        let _e1183 = drift_1;
                        albedo = mix(_e1181, _e1182, vec3(_e1183));
                    }
                } else {
                    let _e1186 = mood;
                    if (_e1186.w == 11f) {
                        {
                            let _e1194 = p_9;
                            let _e1202 = p_9;
                            centre = ((-450f + (51f * sin((0.0029f * _e1194.x)))) + (18f * sin(((0.0053f * _e1202.x) + 0.94f))));
                            let _e1211 = p_9;
                            let _e1213 = centre;
                            channel = abs((_e1211.y - _e1213));
                            let _e1220 = channel;
                            let _e1222 = rock;
                            water = (1f - smoothstep(90f, 95f, (_e1220 + (0.76f * _e1222))));
                            let _e1227 = lowland;
                            let _e1233 = albedo;
                            let _e1236 = channel;
                            albedo = mix((_e1227 * vec3<f32>(0.45f, 0.46f, 0.38f)), _e1233, vec3(smoothstep(89f, 111f, _e1236)));
                        }
                    }
                }
            }
        }
    }
    let _e1240 = mood;
    let _e1244 = mood;
    if ((_e1240.w == 13f) || (_e1244.w == 14f)) {
        {
            let _e1252 = ridge;
            let _e1255 = broad;
            let _e1259 = fines;
            basin_1 = smoothstep(0.22f, 0.645f, (((0.47f * _e1252) + (0.236f * _e1255)) + (0.31f * _e1259)));
            let _e1264 = uv_6;
            let _e1267 = ridge;
            let _e1272 = grain(((_e1264 * 0.329f) + vec2((_e1267 * 0.49f))));
            gravel = _e1272;
            let _e1274 = uv_6;
            let _e1277 = gravel;
            let _e1280 = grain(((_e1274 * 1.791f) + vec2(_e1277)));
            salt = _e1280;
            let _e1283 = gravel;
            let _e1286 = salt;
            let _e1291 = close;
            grains = ((((0.67f * _e1283) + (0.4f * _e1286)) - 0.31f) * _e1291);
            let _e1294 = uv_6;
            let _e1297 = rock;
            let _e1302 = grain(((_e1294 * 0.036f) + vec2((_e1297 * 0.27f))));
            seams_1 = abs((_e1302 - 0.51f));
            let _e1312 = footprint;
            let _e1316 = seams_1;
            split_1 = (1f - smoothstep(0f, (0.058f + (0.003f * min(8f, _e1312))), _e1316));
            let _e1321 = basin_1;
            let _e1324 = grains;
            let _e1328 = split_1;
            let _e1332 = hard;
            let _e1335 = unitRange(((((0.48f * _e1321) + (0.166f * _e1324)) + (0.1f * _e1328)) + (0.42f * _e1332)));
            breccia = _e1335;
            let _e1337 = lowland;
            let _e1340 = cliff;
            let _e1341 = breccia;
            rhyolite = mix((_e1337 * 1.1f), _e1340, vec3(_e1341));
            let _e1345 = rhyolite;
            let _e1348 = rock;
            let _e1352 = grit;
            let _e1356 = split_1;
            let _e1358 = hard;
            albedo = (_e1345 * (((0.84f + (0.3f * _e1348)) + (0.15f * _e1352)) - ((0.195f * _e1356) * _e1358)));
            let _e1362 = n;
            let _e1363 = perturb;
            let _e1366 = perturb;
            let _e1371 = close;
            let _e1375 = breccia;
            n = normalize((_e1362 + (vec3<f32>(_e1363.x, 0f, _e1366.y) * ((0.079f + (0.164f * _e1371)) + (0.096f * _e1375)))));
        }
    }
    let _e1381 = mood;
    let _e1385 = height_2;
    if ((_e1381.z > 0.5f) && (_e1385 > 84f)) {
        {
            let _e1391 = height_2;
            let _e1396 = footprint;
            alpine = (smoothstep(84f, 393f, _e1391) * (1f - smoothstep(27f, 166f, _e1396)));
            let _e1401 = p_9;
            let _e1407 = height_2;
            let _e1411 = broad;
            let _e1414 = ridge;
            folded = (rotate * (((_e1401 * 0.008f) + (vec2<f32>(0.00091f, 0.00123f) * _e1407)) + vec2<f32>((0.62f * _e1411), (0.117f * _e1414))));
            let _e1420 = folded;
            let _e1421 = fbm(_e1420);
            ravine = abs(((_e1421 * 2f) - 1f));
            let _e1428 = folded;
            let _e1431 = ridge;
            let _e1436 = grain(((_e1428 * 1.83f) + vec2((_e1431 * 0.39f))));
            divide = _e1436;
            let _e1440 = ravine;
            let _e1442 = divide;
            let _e1446 = rock;
            groove = smoothstep(0.04f, 0.44f, ((_e1440 + (0.15f * _e1442)) + (0.11f * (_e1446 - 0.5f))));
            let _e1454 = rock;
            let _e1457 = ridge;
            let _e1461 = groove;
            let _e1466 = unitRange(((((0.6f * _e1454) + (0.46f * _e1457)) + (0.26f * _e1461)) - 0.14f));
            crag = _e1466;
            let _e1471 = n;
            let _e1475 = diff;
            let _e1478 = height_2;
            let _e1483 = crag;
            snow = smoothstep(0.86f, 1.37f, ((((0.54f * _e1471.y) - (0.19f * _e1475)) + (_e1478 * 0.00039f)) + (0.39f * _e1483)));
            let _e1488 = cliff;
            let _e1491 = albedo;
            let _e1495 = crag;
            slate = mix((_e1488 * 0.75f), (_e1491 * 1.39f), vec3((0.06f + (_e1495 * 0.83f))));
            let _e1502 = slate;
            let _e1507 = snow;
            let _e1510 = ridge;
            peaks = mix(_e1502, vec3<f32>(0.69f, 0.75f, 0.81f), vec3((_e1507 * (0.6f + (0.31f * _e1510)))));
            let _e1517 = albedo;
            let _e1518 = peaks;
            let _e1521 = groove;
            let _e1525 = crag;
            let _e1529 = alpine;
            albedo = mix(_e1517, (_e1518 * ((0.56f + (0.31f * _e1521)) + (0.42f * _e1525))), vec3(_e1529));
            let _e1532 = n;
            let _e1533 = alpine;
            let _e1534 = divide;
            let _e1538 = rock;
            let _e1542 = ridge;
            let _e1549 = hard;
            n = normalize((_e1532 + ((_e1533 * vec3<f32>((_e1534 - 0.5f), (0.14f * (_e1538 - 0.5f)), (_e1542 - 0.5f))) * (0.34f + (0.68f * _e1549)))));
        }
    }
    let _e1555 = albedo;
    let _e1558 = fines;
    let _e1562 = grit;
    albedo = (_e1555 * ((0.799f + (0.266f * _e1558)) + (0.132f * _e1562)));
    let _e1567 = n;
    let _e1568 = toSun;
    lambert = max(0f, dot(_e1567, _e1568));
    let _e1575 = toSun;
    day_2 = smoothstep(-0.2f, 0.17f, _e1575.y);
    let _e1579 = sunColor;
    let _e1582 = lambert;
    let _e1586 = lightMask_2;
    let _e1588 = sunlit;
    let _e1592 = stormLevel;
    direct = ((((_e1579 * (0.148f + (1.57f * _e1582))) * _e1586) * _e1588) * (1f - (0.86f * _e1592)));
    let _e1597 = fillColor;
    let _e1600 = n;
    let _e1609 = day_2;
    diffuse = ((_e1597 * (0.26f + (0.54f * max(_e1600.y, 0f)))) * (0.108f + (0.892f * _e1609)));
    let _e1614 = albedo;
    let _e1615 = diffuse;
    let _e1616 = direct;
    let _e1621 = ridge;
    col = ((_e1614 * (_e1615 + _e1616)) * (0.85f + (0.21f * _e1621)));
    let _e1626 = mood;
    let _e1630 = mood;
    if ((_e1626.w == 2f) || (_e1630.w == 3f)) {
        {
            let _e1637 = view;
            let _e1638 = n;
            let _e1640 = unitRange(dot(_e1637, _e1638));
            fres = pow(max(0f, (1f - _e1640)), 3f);
            let _e1648 = ridge;
            let _e1652 = rock;
            let _e1655 = fres;
            fresnel = (((0.31f + (0.64f * _e1648)) + (0.43f * _e1652)) * _e1655);
            let _e1658 = col;
            let _e1659 = ceiling;
            let _e1662 = fresnel;
            let _e1666 = day_2;
            col = (_e1658 + ((_e1659 * (0.073f + (0.45f * _e1662))) * _e1666));
            let _e1669 = col;
            let _e1670 = sunColor;
            let _e1671 = sunlit;
            let _e1674 = view;
            let _e1676 = n;
            let _e1678 = toSun;
            col = (_e1669 + (((_e1670 * _e1671) * pow(max(0f, dot(reflect(-(_e1674), _e1676), _e1678)), 54f)) * 0.24f));
        }
    }
    let _e1687 = climate;
    if (_e1687 == 8f) {
        {
            let _e1690 = view;
            let _e1692 = n;
            refl = reflect(-(_e1690), _e1692);
            let _e1696 = refl;
            let _e1697 = toSun;
            shine = (pow(max(0f, dot(_e1696, _e1697)), 38f) * 0.17f);
            let _e1705 = col;
            let _e1706 = ceiling;
            let _e1709 = rock;
            let _e1714 = view;
            let _e1715 = n;
            let _e1717 = unitRange(dot(_e1714, _e1715));
            let _e1722 = sunColor;
            let _e1723 = shine;
            col = (_e1705 + (((_e1706 * (0.059f + (0.17f * _e1709))) * pow((1f - _e1717), 3f)) + (_e1722 * _e1723)));
        }
    }
    let _e1727 = water;
    let _e1728 = royal;
    water = max(_e1727, _e1728);
    let _e1730 = water;
    if (_e1730 > 0f) {
        {
            let _e1733 = p_9;
            ocean = (_e1733 * vec2<f32>(0.164f, 0.276f));
            let _e1739 = time;
            let _e1742 = time;
            wind_3 = vec2<f32>((_e1739 * 0.213f), (_e1742 * 0.36f));
            let _e1747 = mood;
            if (_e1747.w == 11f) {
                let _e1751 = time;
                let _e1755 = time;
                wind_3 = vec2<f32>((-(_e1751) * 0.397f), (_e1755 * 0.067f));
            }
            let _e1759 = ocean;
            let _e1762 = wind_3;
            let _e1766 = fbm(((_e1759 * 0.28f) + (_e1762 * 0.53f)));
            waves = _e1766;
            let _e1768 = ocean;
            let _e1770 = wind_3;
            let _e1772 = fbm(((rotate * _e1768) + _e1770));
            ripples = _e1772;
            let _e1774 = ocean;
            let _e1777 = wind_3;
            let _e1781 = waves;
            let _e1786 = fbm((((_e1774 * 0.059f) + (_e1777 * 0.081f)) + vec2((_e1781 * 1.7f))));
            foam = _e1786;
            let _e1791 = p_9;
            inshore = (1f - smoothstep(102f, 161f, length(_e1791)));
            let _e1799 = footprint;
            depth = (1f - smoothstep(36f, 240f, _e1799));
            let _e1803 = waves;
            let _e1808 = fines;
            let _e1815 = ripples;
            waveNormal = normalize(vec3<f32>((((_e1803 - 0.49f) * 0.63f) + ((_e1808 - 0.5f) * 0.045f)), 1f, ((_e1815 - 0.503f) * 0.71f)));
            let _e1823 = view;
            let _e1825 = waveNormal;
            refl_1 = reflect(-(_e1823), _e1825);
            let _e1831 = view;
            let _e1832 = waveNormal;
            let _e1834 = unitRange(dot(_e1831, _e1832));
            fresnel_1 = (0.069f + (0.931f * pow((1f - _e1834), 4f)));
            let _e1841 = haze;
            let _e1842 = ceiling;
            let _e1845 = refl_1;
            wash = mix(_e1841, _e1842, vec3(smoothstep(0f, 0.78f, _e1845.y)));
            let _e1861 = foam;
            let _e1865 = waves;
            let _e1868 = unitRange(((0.51f + (0.47f * _e1861)) + (0.32f * _e1865)));
            abyss = mix(vec3<f32>(0.009f, 0.042f, 0.062f), vec3<f32>(0.021f, 0.097f, 0.106f), vec3(_e1868));
            let _e1872 = mood;
            if (_e1872.w == 5f) {
                {
                    let _e1878 = broad;
                    let _e1881 = foam;
                    reef = smoothstep(0.27f, 0.75f, ((_e1878 * 0.74f) + (_e1881 * 0.47f)));
                    let _e1895 = reef;
                    abyss = mix(vec3<f32>(0.005f, 0.051f, 0.096f), vec3<f32>(0.023f, 0.384f, 0.343f), vec3((_e1895 * 0.81f)));
                }
            }
            let _e1900 = mood;
            if (_e1900.w == 7f) {
                {
                    let _e1906 = ridge;
                    let _e1909 = waves;
                    let _e1913 = refl_1;
                    oil = (0.5f + (0.5f * cos((((_e1906 * 16f) + (_e1909 * 6f)) + (_e1913.y * 5.2f)))));
                    let _e1930 = oil;
                    let _e1935 = waves;
                    abyss = (mix(vec3<f32>(0.014f, 0.059f, 0.078f), vec3<f32>(0.052f, 0.073f, 0.151f), vec3(_e1930)) * (0.63f + (0.39f * _e1935)));
                }
            }
            let _e1939 = mood;
            if (_e1939.w == 11f) {
                {
                    let _e1951 = waves;
                    abyss = mix(vec3<f32>(0.032f, 0.086f, 0.084f), vec3<f32>(0.075f, 0.163f, 0.149f), vec3(_e1951));
                    let _e1954 = fresnel_1;
                    fresnel_1 = (_e1954 * 0.8f);
                }
            }
            let _e1958 = refl_1;
            let _e1959 = toSun;
            let _e1966 = footprint;
            shine_1 = pow(max(0f, dot(_e1958, _e1959)), mix(87f, 26f, smoothstep(0.35f, 5f, _e1966)));
            let _e1973 = waves;
            let _e1976 = ripples;
            let _e1980 = foam;
            let _e1984 = inshore;
            let _e1989 = depth;
            cap = (smoothstep(0.678f, 0.795f, ((((_e1973 * 0.55f) + (_e1976 * 0.26f)) + (_e1980 * 0.19f)) + (_e1984 * 0.11f))) * _e1989);
            let _e1992 = abyss;
            let _e1993 = wash;
            let _e1996 = royal;
            let _e2000 = fresnel_1;
            let _e2005 = lightMask_2;
            let _e2011 = ripples;
            sea = ((mix(_e1992, (_e1993 * (0.53f + (0.14f * _e1996))), vec3(_e2000)) * (0.54f + (0.46f * _e2005))) * (0.7f + (0.4f * _e2011)));
            let _e2016 = sea;
            let _e2021 = cap;
            let _e2023 = sunColor;
            let _e2024 = shine_1;
            let _e2030 = footprint;
            let _e2034 = sunlit;
            sea = (_e2016 + ((vec3<f32>(0.49f, 0.57f, 0.6f) * _e2021) + (((_e2023 * _e2024) * mix(1.62f, 0.135f, smoothstep(0.3f, 4f, _e2030))) * _e2034)));
            let _e2038 = royal;
            if (_e2038 > 0f) {
                {
                    let _e2041 = n;
                    let _e2042 = waveNormal;
                    norm = normalize(mix(_e2041, _e2042, vec3(0.27f)));
                    let _e2048 = view;
                    let _e2050 = norm;
                    skyRay = reflect(-(_e2048), _e2050);
                    let _e2053 = basin;
                    let _e2054 = skyRay;
                    let _e2058 = skyRay;
                    rim = (_e2053 + (_e2054.xz * (370f / max(0.035f, _e2058.y))));
                    let _e2068 = rim;
                    let _e2073 = rim;
                    shadowWall = (1f - smoothstep(0.94f, 1.05f, max((abs(_e2068.x) / 774f), (abs(_e2073.y) / 553f))));
                    let _e2085 = view;
                    let _e2086 = norm;
                    let _e2088 = unitRange(dot(_e2085, _e2086));
                    facing = (0.085f + (0.81f * pow((1f - _e2088), 4f)));
                    let _e2105 = waves;
                    let _e2110 = rim;
                    arcade = mix(vec3<f32>(0.036f, 0.024f, 0.016f), vec3<f32>(0.29f, 0.178f, 0.081f), vec3(((0.32f + (0.31f * _e2105)) - (0.28f * sin((0.37f * _e2110.x))))));
                    let _e2119 = wash;
                    let _e2122 = arcade;
                    let _e2123 = shadowWall;
                    mirror = mix((_e2119 * 0.69f), _e2122, vec3(_e2123));
                    let _e2127 = sea;
                    let _e2134 = ripples;
                    let _e2138 = mirror;
                    let _e2139 = facing;
                    let _e2142 = royal;
                    sea = mix(_e2127, mix((vec3<f32>(0.012f, 0.065f, 0.067f) * (0.42f + (0.64f * _e2134))), _e2138, vec3(_e2139)), vec3(_e2142));
                }
            }
            let _e2145 = sea;
            let _e2146 = day_2;
            sea = (_e2145 * ((_e2146 * 0.97f) + 0.03f));
            let _e2152 = col;
            let _e2153 = sea;
            let _e2154 = water;
            col = mix(_e2152, _e2153, vec3(_e2154));
        }
    }
    let _e2157 = climate;
    let _e2160 = mood;
    if ((_e2157 == 6f) && (_e2160.w != 3f)) {
        {
            let _e2168 = ridge;
            fissure = (1f - smoothstep(0f, 0.021f, abs((_e2168 - 0.52f))));
            let _e2177 = broad;
            let _e2181 = p_9;
            melt_1 = (smoothstep(0.527f, 0.724f, _e2177) * smoothstep(169f, 434f, length(_e2181)));
            let _e2186 = col;
            let _e2191 = fissure;
            let _e2193 = melt_1;
            let _e2197 = rock;
            let _e2200 = time;
            col = (_e2186 + (((vec3<f32>(2.2f, 0.285f, 0.019f) * _e2191) * _e2193) * (0.92f + (0.08f * sin(((_e2197 * 25f) + _e2200))))));
        }
    }
    let _e2207 = mood;
    if (_e2207.w == 12f) {
        let _e2211 = groundPos_1;
        let _e2212 = view;
        let _e2213 = height_2;
        let _e2214 = day_2;
        let _e2215 = lightMask_2;
        let _e2218 = sunlit;
        let _e2222 = cloudSea(_e2211, _e2212, _e2213, _e2214, (_e2215 * (0.41f + (0.59f * _e2218))));
        col = _e2222;
    }
    let _e2223 = craft;
    if (_e2223.w > 0f) {
        {
            let _e2227 = p_9;
            let _e2228 = craft;
            let _e2231 = toSun;
            let _e2233 = height_2;
            let _e2235 = toSun;
            delta = ((_e2227 - _e2228.xy) - (_e2231.xz * (_e2233 / max(0.065f, _e2235.y))));
            let _e2243 = delta;
            let _e2245 = delta;
            let _e2249 = craft;
            coord = (vec2(0.5f) + (vec2<f32>(_e2243.x, -(_e2245.y)) * _e2249.z));
            let _e2255 = coord;
            let _e2260 = coord;
            if (max(abs((_e2255.x - 0.5f)), abs((_e2260.y - 0.5f))) < 0.5f) {
                {
                    let _e2268 = coord;
                    let _e2270 = textureSampleLevel(pv_craftDepth_texture, pv_craftDepth_sampler, _e2268, 0f);
                    shadow_1 = _e2270.w;
                    let _e2273 = col;
                    let _e2275 = craft;
                    let _e2277 = shadow_1;
                    let _e2281 = sunlit;
                    col = (_e2273 * (1f - ((_e2275.w * _e2277) * (0.18f + (0.82f * _e2281)))));
                }
            }
        }
    }
    let _e2287 = col;
    let _e2288 = mood;
    let _e2297 = n;
    col = (_e2287 + ((_e2288.y * vec3<f32>(0.17f, 0.21f, 0.32f)) * (0.56f + (0.44f * _e2297.y))));
    let _e2306 = localEye;
    thin = (1f - (smoothstep(1800f, 12600f, _e2306.y) * 0.57f));
    let _e2313 = dist;
    let _e2315 = thin;
    let _e2318 = view;
    slant = (_e2313 * mix(1f, _e2315, smoothstep(0.04f, 0.69f, _e2318.y)));
    let _e2325 = slant;
    let _e2327 = slant;
    let _e2329 = density;
    let _e2331 = density;
    fog = (1f - exp((((-(_e2325) * _e2327) * _e2329) * _e2331)));
    let _e2337 = slant;
    let _e2339 = density;
    veil = (1f - exp(((-(_e2337) * _e2339) * 0.416f)));
    let _e2346 = fog;
    let _e2347 = veil;
    fog = mix(_e2346, _e2347, 0.34f);
    let _e2350 = haze;
    let _e2353 = day_2;
    let _e2361 = mood;
    fogCol = ((_e2350 * (0.052f + (0.948f * _e2353))) + (vec3<f32>(0.14f, 0.21f, 0.33f) * _e2361.y));
    let _e2366 = climate;
    if (_e2366 == 0f) {
        let _e2369 = p_9;
        let _e2375 = time;
        let _e2380 = fbm(((_e2369 * 0.00088f) + ((vec2<f32>(1f, 0.1f) * _e2375) * 0.011f)));
        local_2 = _e2380;
    } else {
        local_2 = 0.54f;
    }
    let _e2383 = local_2;
    dusty = _e2383;
    let _e2385 = fog;
    let _e2388 = dusty;
    let _e2393 = fog;
    let _e2398 = unitRange((_e2385 * (1f + ((0.179f * (_e2388 - 0.45f)) * (1f - _e2393)))));
    fog = _e2398;
    let _e2399 = col;
    let _e2400 = fogCol;
    let _e2401 = fog;
    col = mix(_e2399, _e2400, vec3(_e2401));
    let _e2404 = mood;
    if (_e2404.w == 1f) {
        let _e2408 = col;
        col = vec3(dot(_e2408, vec3<f32>(0.23f, 0.66f, 0.11f)));
    }
    let _e2417 = dist;
    intoHaze = smoothstep(6800f, 25400f, _e2417);
    let _e2420 = fogCol;
    let _e2425 = view;
    distant = (_e2420 * mix(0.68f, 0.92f, smoothstep(0.04f, 0.44f, _e2425.y)));
    let _e2431 = col;
    let _e2432 = distant;
    let _e2433 = intoHaze;
    let _e2437 = localEye;
    let _e2442 = density;
    if (_e2442 > 0f) {
        local_3 = 0.69f;
    } else {
        local_3 = 0f;
    }
    let _e2448 = local_3;
    col = mix(_e2431, _e2432, vec3(((_e2433 * (1f - smoothstep(11800f, 19500f, _e2437.y))) * _e2448)));
    let _e2455 = dist;
    horizon = (1f - smoothstep(18700f, 34400f, _e2455));
    let _e2459 = horizon;
    let _e2463 = localEye;
    horizon = (_e2459 * (1f - smoothstep(8650f, 18600f, _e2463.y)));
    let _e2468 = horizon;
    let _e2472 = localEye;
    horizon = (_e2468 * (1f - smoothstep(18300f, 23700f, length(_e2472.xz))));
    let _e2478 = col;
    let _e2481 = max(_e2478, vec3(0f));
    let _e2482 = horizon;
    pv_fragColor = vec4<f32>(_e2481.x, _e2481.y, _e2481.z, _e2482);
    return;
}

fn main_1() {
    let _e60 = pv_uniforms;
    toSun = _e60.pv_toSun;
    let _e62 = pv_uniforms;
    localEye = _e62.pv_localEye;
    let _e64 = pv_uniforms;
    haze = _e64.pv_haze;
    let _e66 = pv_uniforms;
    ceiling = _e66.pv_ceiling;
    let _e68 = pv_uniforms;
    lowland = _e68.pv_lowland;
    let _e70 = pv_uniforms;
    cliff = _e70.pv_cliff;
    let _e72 = pv_uniforms;
    sunColor = _e72.pv_sunColor;
    let _e74 = pv_uniforms;
    fillColor = _e74.pv_fillColor;
    let _e76 = pv_uniforms;
    terrain = _e76.pv_terrain;
    let _e78 = pv_uniforms;
    mood = _e78.pv_mood;
    let _e80 = pv_uniforms;
    craft = _e80.pv_craft;
    let _e82 = pv_uniforms;
    stormLevel = _e82.pv_stormLevel;
    let _e84 = pv_uniforms;
    time = _e84.pv_time;
    let _e86 = pv_uniforms;
    radius = _e86.pv_radius;
    let _e88 = pv_uniforms;
    sunSlope = _e88.pv_sunSlope;
    pv_main();
    return;
}

@fragment
fn main(@location(0) groundPos: vec3<f32>, @location(1) groundNormal: vec3<f32>) -> FragmentOutput {
    groundPos_1 = groundPos;
    groundNormal_1 = groundNormal;
    main_1();
    let _e90 = pv_fragColor;
    return FragmentOutput(_e90);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`toSun`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`localEye`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`haze`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`ceiling`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`lowland`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`cliff`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`sunColor`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`fillColor`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`terrain`,type:`vec4`,count:1,array:!1,offset:256,stride:16,columns:1,rows:4,kind:`float`},{name:`mood`,type:`vec4`,count:1,array:!1,offset:272,stride:16,columns:1,rows:4,kind:`float`},{name:`craft`,type:`vec4`,count:1,array:!1,offset:288,stride:16,columns:1,rows:4,kind:`float`},{name:`stormLevel`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:312,stride:4,columns:1,rows:1,kind:`float`},{name:`sunSlope`,type:`vec2`,count:1,array:!1,offset:320,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:336,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`siteDepth`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`craftDepth`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};