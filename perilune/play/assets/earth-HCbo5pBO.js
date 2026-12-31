var e={label:`earth`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_foregroundA: vec4<f32>,
    pv_foregroundB: vec4<f32>,
    pv_tileOrigin: vec2<f32>,
    pv_tileWeight: f32,
    pv_tileBody: i32,
    pv_eye: vec3<f32>,
    pv_moment: mat3x3<f32>,
    pv_light: vec3<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_tint: vec3<f32>,
    pv_time: f32,
    pv_simTime: f32,
    pv_radius: f32,
    pv_flatten: f32,
    pv_c: f32,
    pv_altitude: f32,
    pv_shadowCount: i32,
    pv_shadowSource: vec4<f32>,
    pv_shadowSun: vec4<f32>,
    pv_shadowPartner: vec3<f32>,
    pv_casters: array<vec4<f32>, 4>,
    pv_shadowStretch: array<vec4<f32>, 4>,
    pv_exposure: f32,
    pv_pressure: f32,
    pv_artificial: f32,
    pv_detail: u32,
    pv_weatherTime: f32,
    pv_giantScale: f32,
    pv_mwStorm: vec4<f32>,
    pv_giantType: i32,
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

    let _e85 = position_1;
    let _e87 = uClip;
    let _e90 = uClip;
    p = ((_e85.xy * _e87.zw) + _e90.xy);
    let _e94 = p;
    vScreen = _e94;
    let _e95 = uLook;
    let _e96 = uRight;
    let _e97 = p;
    let _e100 = uSize;
    let _e104 = uUp;
    let _e105 = p;
    let _e108 = uSize;
    vRay = ((_e95 + ((_e96 * _e97.x) * _e100.x)) + ((_e104 * _e105.y) * _e108.y));
    let _e113 = p;
    gl_Position = vec4<f32>(_e113.x, _e113.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e86 = pv_uniforms;
    uRight = _e86.pv_uRight;
    let _e88 = pv_uniforms;
    uUp = _e88.pv_uUp;
    let _e90 = pv_uniforms;
    uLook = _e90.pv_uLook;
    let _e92 = pv_uniforms;
    uSize = _e92.pv_uSize;
    let _e94 = pv_uniforms;
    uClip = _e94.pv_uClip;
    pv_main();
    let _e97 = gl_Position;
    let _e99 = gl_Position;
    gl_Position.z = ((_e97.z + _e99.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e96 = vRay;
    let _e98 = vScreen;
    let _e100 = gl_Position;
    return VertexOutput(_e96, _e98, _e100);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_foregroundA: vec4<f32>,
    pv_foregroundB: vec4<f32>,
    pv_tileOrigin: vec2<f32>,
    pv_tileWeight: f32,
    pv_tileBody: i32,
    pv_eye: vec3<f32>,
    pv_moment: mat3x3<f32>,
    pv_light: vec3<f32>,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_tint: vec3<f32>,
    pv_time: f32,
    pv_simTime: f32,
    pv_radius: f32,
    pv_flatten: f32,
    pv_c: f32,
    pv_altitude: f32,
    pv_shadowCount: i32,
    pv_shadowSource: vec4<f32>,
    pv_shadowSun: vec4<f32>,
    pv_shadowPartner: vec3<f32>,
    pv_casters: array<vec4<f32>, 4>,
    pv_shadowStretch: array<vec4<f32>, 4>,
    pv_exposure: f32,
    pv_pressure: f32,
    pv_artificial: f32,
    pv_detail: u32,
    pv_weatherTime: f32,
    pv_giantScale: f32,
    pv_mwStorm: vec4<f32>,
    pv_giantType: i32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const body: i32 = 0i;
const PI: f32 = 3.1415927f;
const dayLength: f32 = 86400f;
const cycloneKm: f32 = 438f;

var<private> uRight: vec3<f32>;
var<private> uUp: vec3<f32>;
var<private> uSize: vec2<f32>;
var<private> foregroundA: vec4<f32>;
var<private> foregroundB: vec4<f32>;
var<private> tileOrigin: vec2<f32>;
var<private> tileWeight: f32;
var<private> tileBody: i32;
var<private> eye_3: vec3<f32>;
var<private> moment: mat3x3<f32>;
var<private> light: vec3<f32>;
var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> tint: vec3<f32>;
var<private> time: f32;
var<private> simTime: f32;
var<private> radius: f32;
var<private> flatten: f32;
var<private> c_3: f32;
var<private> altitude: f32;
var<private> shadowCount: i32;
var<private> shadowSource: vec4<f32>;
var<private> shadowSun: vec4<f32>;
var<private> shadowPartner: vec3<f32>;
var<private> casters: array<vec4<f32>, 4>;
var<private> shadowStretch: array<vec4<f32>, 4>;
var<private> exposure: f32;
var<private> pressure: f32;
var<private> artificial: f32;
var<private> detail_1: bool;
var<private> weatherTime: f32;
var<private> giantScale: f32;
var<private> mwStorm: vec4<f32>;
var<private> giantType: i32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_albedo_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_albedo_sampler: sampler;
@group(0) @binding(3)
var pv_weather_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_weather_sampler: sampler;
@group(0) @binding(5)
var pv_ocean_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_ocean_sampler: sampler;
@group(0) @binding(7)
var pv_heightTex_texture: texture_2d<f32>;
@group(0) @binding(8)
var pv_heightTex_sampler: sampler;
@group(0) @binding(9)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(10)
var pv_randomMap_sampler: sampler;
@group(0) @binding(11)
var pv_localTile_texture: texture_2d<f32>;
@group(0) @binding(12)
var pv_localTile_sampler: sampler;
@group(0) @binding(13)
var pv_nativeWeather_texture: texture_2d<f32>;
@group(0) @binding(14)
var pv_nativeWeather_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> sunlit: f32;
var<private> gl_FragCoord_1: vec4<f32>;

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
    let _e140 = r_1;
    let _e141 = r_1;
    let _e143 = along_1;
    let _e144 = along_1;
    closest = sqrt(max(0f, ((_e140 * _e141) - (_e143 * _e144))));
    let _e152 = along_1;
    q = (abs(_e152) * 20.2202f);
    let _e157 = along_1;
    if (_e157 >= 0f) {
        {
            let _e160 = unit;
            let _e162 = r_1;
            let _e167 = invH;
            let _e172 = q;
            let _e175 = q;
            let _e178 = q;
            let _e187 = along_1;
            let _e188 = along_1;
            let _e190 = r_1;
            let _e191 = r_1;
            return (((_e160 * exp((-(max(0f, (_e162 - 1f))) * _e167))) / (1f + (_e172 * (1.12838f + ((0.64f * _e175) / (1f + _e178)))))) * sqrt(max(0f, (1f - ((_e187 * _e188) / (_e190 * _e191))))));
        }
    }
    let _e198 = closest;
    if (_e198 > 1.015f) {
        return 0f;
    }
    let _e203 = q;
    let _e206 = q;
    let _e208 = q;
    incoming = tanh(min(10f, (_e203 * (1.12838f + ((0.086f * _e206) * _e208)))));
    let _e215 = unit;
    let _e217 = incoming;
    let _e221 = closest;
    let _e226 = invH;
    return ((_e215 * (1f + _e217)) * exp((-(max(0f, (_e221 - 1f))) * _e226)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e135 = lamp_1;
    let _e139 = ray_1;
    let _e140 = lamp_1;
    let _e146 = ray_1;
    let _e147 = lamp_1;
    let _e151 = lamp_1;
    return (((_e135.w > 0f) && (dot(_e139, _e140.xyz) > 0f)) && (length(cross(_e146, _e147.xyz)) < _e151.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e133 = ray_3;
    let _e134 = foregroundA;
    let _e135 = eclipsed(_e133, _e134);
    let _e136 = ray_3;
    let _e137 = foregroundB;
    let _e138 = eclipsed(_e136, _e137);
    if (_e135 || _e138) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e136 = a_1;
    return clamp(_e136, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e136 = a_3;
    let _e137 = a_3;
    return (_e136 * _e137);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e136 = x_1;
    x_1 = clamp(_e136, -1f, 1f);
    let _e141 = x_1;
    let _e143 = x_1;
    let _e146 = x_1;
    let _e147 = x_1;
    return (acos(_e141) - (_e143 * sqrt(max(0f, (1f - (_e146 * _e147))))));
}

fn transmitted(d: f32, r_2: f32, s: f32) -> f32 {
    var d_1: f32;
    var r_3: f32;
    var s_1: f32;
    var local: f32;
    var x_2: f32;

    d_1 = d;
    r_3 = r_2;
    s_1 = s;
    let _e140 = d_1;
    let _e141 = r_3;
    let _e142 = s_1;
    if (_e140 >= (_e141 + _e142)) {
        return 1f;
    }
    let _e146 = d_1;
    let _e147 = r_3;
    let _e148 = s_1;
    if (_e146 <= abs((_e147 - _e148))) {
        let _e152 = r_3;
        let _e153 = s_1;
        if (_e152 >= _e153) {
            local = 0f;
        } else {
            let _e157 = r_3;
            let _e158 = s_1;
            let _e160 = sq((_e157 / _e158));
            local = (1f - _e160);
        }
        let _e163 = local;
        return _e163;
    }
    let _e164 = d_1;
    let _e165 = d_1;
    let _e167 = r_3;
    let _e168 = s_1;
    let _e170 = r_3;
    let _e171 = s_1;
    let _e176 = d_1;
    x_2 = (((_e164 * _e165) + ((_e167 - _e168) * (_e170 + _e171))) / (2f * _e176));
    let _e181 = x_2;
    let _e182 = r_3;
    let _e184 = capArea((_e181 / _e182));
    let _e185 = r_3;
    let _e186 = s_1;
    let _e188 = sq((_e185 / _e186));
    let _e190 = d_1;
    let _e191 = x_2;
    let _e193 = s_1;
    let _e195 = capArea(((_e190 - _e191) / _e193));
    let _e199 = sat((1f - (((_e184 * _e188) + _e195) / PI)));
    return _e199;
}

fn illumination(point: vec3<f32>) -> f32 {
    var point_1: vec3<f32>;
    var visible: f32 = 1f;
    var secondary: f32 = 1f;
    var i: i32 = 0i;
    var companion: bool;
    var local_1: vec2<f32>;
    var size: vec2<f32>;
    var local_2: vec3<f32>;
    var ray_4: vec3<f32>;
    var width: f32;
    var offset: vec3<f32>;
    var stretch: vec3<f32>;
    var z: f32;
    var disk: f32;

    point_1 = point;
    let _e136 = shadowCount;
    if (_e136 == 0i) {
        return 1f;
    }
    loop {
        let _e146 = i;
        if !((_e146 < 4i)) {
            break;
        }
        {
            let _e153 = i;
            let _e154 = shadowCount;
            if (_e153 >= _e154) {
                break;
            }
            let _e156 = i;
            let _e158 = shadowStretch[_e156];
            companion = (_e158.w > 0f);
            let _e163 = companion;
            if _e163 {
                let _e164 = shadowSource;
                local_1 = _e164.zw;
            } else {
                let _e166 = shadowSource;
                local_1 = _e166.xy;
            }
            let _e169 = local_1;
            size = _e169;
            let _e171 = companion;
            if _e171 {
                let _e172 = shadowPartner;
                local_2 = _e172;
            } else {
                let _e173 = shadowSun;
                local_2 = _e173.xyz;
            }
            let _e176 = local_2;
            let _e177 = size;
            let _e179 = point_1;
            ray_4 = (_e176 - (_e177.y * _e179));
            let _e183 = size;
            let _e185 = ray_4;
            let _e186 = ray_4;
            width = (_e183.x * inverseSqrt(dot(_e185, _e186)));
            let _e191 = i;
            let _e193 = casters[_e191];
            let _e195 = point_1;
            offset = (_e193.xyz - _e195);
            let _e198 = i;
            let _e200 = shadowStretch[_e198];
            stretch = _e200.xyz;
            let _e203 = offset;
            let _e204 = stretch;
            let _e205 = stretch;
            let _e206 = offset;
            offset = (_e203 + (_e204 * dot(_e205, _e206)));
            let _e210 = ray_4;
            let _e211 = stretch;
            let _e212 = stretch;
            let _e213 = ray_4;
            ray_4 = normalize((_e210 + (_e211 * dot(_e212, _e213))));
            let _e218 = offset;
            let _e219 = ray_4;
            z = dot(_e218, _e219);
            let _e222 = z;
            if (_e222 > 0f) {
                {
                    let _e225 = offset;
                    let _e226 = z;
                    let _e227 = ray_4;
                    let _e231 = i;
                    let _e233 = casters[_e231];
                    let _e236 = z;
                    let _e237 = width;
                    let _e240 = transmitted(length((_e225 - (_e226 * _e227))), _e233.w, max(0.0000001f, (_e236 * _e237)));
                    disk = _e240;
                    let _e242 = companion;
                    if _e242 {
                        let _e243 = secondary;
                        let _e244 = disk;
                        secondary = min(_e243, _e244);
                    } else {
                        let _e246 = visible;
                        let _e247 = disk;
                        visible = min(_e246, _e247);
                    }
                }
            }
        }
        continuing {
            let _e150 = i;
            i = (_e150 + 1i);
        }
    }
    let _e249 = visible;
    let _e250 = secondary;
    let _e251 = shadowSun;
    return mix(_e249, _e250, _e251.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e136 = p_1;
    p3_ = fract((vec3<f32>(_e136.xyx) * 0.1031f));
    let _e143 = p3_;
    let _e144 = p3_;
    let _e145 = p3_;
    p3_ = (_e143 + vec3(dot(_e144, (_e145.yzx + vec3(33.33f)))));
    let _e153 = p3_;
    let _e155 = p3_;
    let _e158 = p3_;
    return fract(((_e153.x + _e155.y) * _e158.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;
    var local_3: f32;
    var longitude: f32;

    n_1 = n;
    let _e136 = n_1;
    if (abs(_e136.x) < 0.0000001f) {
        let _e141 = n_1;
        local_3 = (sign(_e141.z) * 1.5707964f);
    } else {
        let _e148 = n_1;
        let _e150 = n_1;
        local_3 = atan2(_e148.z, _e150.x);
    }
    let _e154 = local_3;
    longitude = _e154;
    let _e156 = longitude;
    let _e162 = n_1;
    return vec2<f32>(((_e156 * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e162.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e136 = v_1;
    let _e137 = axisX;
    let _e139 = v_1;
    let _e140 = axisY;
    let _e142 = v_1;
    let _e143 = axisZ;
    return vec3<f32>(dot(_e136, _e137), dot(_e139, _e140), dot(_e142, _e143));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e136 = uv_1;
    let _e138 = uv_1;
    return vec2<f32>(_e136.x, clamp(_e138.y, 0.001f, 0.999f));
}

fn projectedStep(step_: vec3<f32>, rd: vec3<f32>, dir: vec3<f32>, normal: vec3<f32>, stretch_1: vec3<f32>) -> vec3<f32> {
    var step_1: vec3<f32>;
    var rd_1: vec3<f32>;
    var dir_1: vec3<f32>;
    var normal_1: vec3<f32>;
    var stretch_2: vec3<f32>;
    var rayStep: vec3<f32>;
    var facing: f32;
    var local_4: f32;
    var grazing: f32;
    var stepOnSphere: vec3<f32>;

    step_1 = step_;
    rd_1 = rd;
    dir_1 = dir;
    normal_1 = normal;
    stretch_2 = stretch_1;
    let _e144 = step_1;
    let _e145 = rd_1;
    let _e146 = rd_1;
    let _e147 = step_1;
    let _e151 = stretch_2;
    rayStep = ((_e144 - (_e145 * dot(_e146, _e147))) * _e151);
    let _e154 = normal_1;
    let _e155 = dir_1;
    facing = dot(_e154, _e155);
    let _e158 = facing;
    if (_e158 < 0f) {
        local_4 = -1f;
    } else {
        local_4 = 1f;
    }
    let _e165 = local_4;
    let _e167 = facing;
    grazing = (_e165 * max(0.015f, abs(_e167)));
    let _e172 = rayStep;
    let _e173 = dir_1;
    let _e174 = normal_1;
    let _e175 = rayStep;
    let _e178 = grazing;
    stepOnSphere = (_e172 - ((_e173 * dot(_e174, _e175)) / vec3(_e178)));
    let _e183 = stepOnSphere;
    let _e184 = normal_1;
    let _e185 = normal_1;
    let _e186 = stepOnSphere;
    return (_e183 - (_e184 * dot(_e185, _e186)));
}

fn uvStep(normal_2: vec3<f32>, step_2: vec3<f32>) -> vec2<f32> {
    var normal_3: vec3<f32>;
    var step_3: vec3<f32>;
    var parallel: f32;
    var span: vec2<f32>;
    var exponent: vec2<u32>;

    normal_3 = normal_2;
    step_3 = step_2;
    let _e139 = normal_3;
    let _e141 = normal_3;
    parallel = max(0.000001f, dot(_e139.xz, _e141.xz));
    let _e146 = normal_3;
    let _e148 = step_3;
    let _e151 = normal_3;
    let _e153 = step_3;
    let _e159 = parallel;
    let _e161 = step_3;
    let _e165 = parallel;
    span = vec2<f32>(((((_e146.x * _e148.z) - (_e151.z * _e153.x)) * 0.15915494f) / _e159), ((_e161.y * 0.31830987f) / sqrt(_e165)));
    let _e170 = span;
    exponent = (bitcast<vec2<u32>>(_e170) & vec2(2139095040u));
    let _e176 = exponent;
    if any((_e176 == vec2(2139095040u))) {
        return vec2(0f);
    }
    let _e183 = span;
    return clamp(_e183, vec2(-1f), vec2(1f));
}

fn earthFootprint(rd_2: vec3<f32>, point_2: vec3<f32>, distance_: f32, stretch_3: vec3<f32>, km: ptr<function, f32>) -> mat2x2<f32> {
    var rd_3: vec3<f32>;
    var point_3: vec3<f32>;
    var distance_1: f32;
    var stretch_4: vec3<f32>;
    var size_1: f32;
    var normal_4: vec3<f32>;
    var dir_2: vec3<f32>;
    var pixel: vec2<f32>;
    var x_3: vec3<f32>;
    var y: vec3<f32>;

    rd_3 = rd_2;
    point_3 = point_2;
    distance_1 = distance_;
    stretch_4 = stretch_3;
    let _e144 = point_3;
    size_1 = max(0.001f, length(_e144));
    let _e148 = point_3;
    let _e149 = size_1;
    normal_4 = (_e148 / vec3(_e149));
    let _e153 = rd_3;
    let _e154 = stretch_4;
    dir_2 = (_e153 * _e154);
    let _e158 = uSize;
    let _e162 = gpuViewportSize;
    let _e166 = vRay_1;
    pixel = (((2f * _e158) / max(vec2(1f), _e162)) / vec2(max(0.000001f, length(_e166))));
    let _e172 = uRight;
    let _e173 = modelSpace(_e172);
    let _e174 = pixel;
    let _e177 = rd_3;
    let _e178 = dir_2;
    let _e179 = normal_4;
    let _e180 = stretch_4;
    let _e181 = projectedStep((_e173 * _e174.x), _e177, _e178, _e179, _e180);
    let _e182 = distance_1;
    let _e183 = size_1;
    x_3 = (_e181 * (_e182 / _e183));
    let _e187 = uUp;
    let _e188 = modelSpace(_e187);
    let _e189 = pixel;
    let _e192 = rd_3;
    let _e193 = dir_2;
    let _e194 = normal_4;
    let _e195 = stretch_4;
    let _e196 = projectedStep((_e188 * _e189.y), _e192, _e193, _e194, _e195);
    let _e197 = distance_1;
    let _e198 = size_1;
    y = (_e196 * (_e197 / _e198));
    let _e202 = radius;
    let _e205 = x_3;
    let _e207 = y;
    (*km) = ((_e202 * 0.001f) * length((abs(_e205) + abs(_e207))));
    let _e212 = normal_4;
    let _e213 = x_3;
    let _e214 = uvStep(_e212, _e213);
    let _e215 = normal_4;
    let _e216 = y;
    let _e217 = uvStep(_e215, _e216);
    return mat2x2<f32>(vec2<f32>(_e214.x, _e214.y), vec2<f32>(_e217.x, _e217.y));
}

fn uvFootprint(gradient: mat2x2<f32>) -> vec2<f32> {
    var gradient_1: mat2x2<f32>;

    gradient_1 = gradient;
    let _e138 = gradient_1[0];
    let _e142 = gradient_1[1];
    return (abs(_e138) + abs(_e142));
}

fn earthNormal(p_2: vec3<f32>) -> vec3<f32> {
    var p_3: vec3<f32>;

    p_3 = p_2;
    let _e136 = p_3;
    let _e138 = p_3;
    let _e139 = p_3;
    return (_e136 * inverseSqrt(max(0.0000000001f, dot(_e138, _e139))));
}

fn earthPow(x_4: f32, y_1: f32) -> f32 {
    var x_5: f32;
    var y_2: f32;
    var exponent_1: f32;
    var local_5: f32;

    x_5 = x_4;
    y_2 = y_1;
    let _e138 = y_2;
    let _e139 = x_5;
    exponent_1 = (_e138 * log2(clamp(_e139, 0.0000000001f, 1f)));
    let _e146 = x_5;
    let _e149 = exponent_1;
    if ((_e146 > 0f) && (_e149 >= -60f)) {
        let _e156 = exponent_1;
        local_5 = exp2(max(-60f, _e156));
    } else {
        local_5 = 0f;
    }
    let _e161 = local_5;
    return _e161;
}

fn readEarthMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>, gradient_2: mat2x2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var gradient_3: mat2x2<f32>;
    var dimensions: vec2<f32>;
    var dx: vec2<f32>;
    var dy: vec2<f32>;
    var major: f32;
    var level: f32;

    uv_3 = uv_2;
    gradient_3 = gradient_2;
    let _e141 = textureDimensions(pv_map_texture, 0i);
    dimensions = vec2<f32>(vec2<i32>(_e141));
    let _e147 = gradient_3[0];
    let _e148 = dimensions;
    dx = (_e147 * _e148);
    let _e153 = gradient_3[1];
    let _e154 = dimensions;
    dy = (_e153 * _e154);
    let _e157 = dx;
    let _e158 = dx;
    let _e160 = dy;
    let _e161 = dy;
    major = max(dot(_e157, _e158), dot(_e160, _e161));
    let _e167 = major;
    let _e171 = textureNumLevels(pv_map_texture);
    level = min((0.5f * log2(max(1f, _e167))), f32((i32(_e171) - 1i)));
    let _e178 = uv_3;
    let _e179 = coord(_e178);
    let _e180 = level;
    let _e181 = textureSampleLevel(pv_map_texture, pv_map_sampler, _e179, _e180);
    return _e181;
}

fn noisePixels(scale: vec2<f32>, gradient_4: mat2x2<f32>) -> f32 {
    var scale_1: vec2<f32>;
    var gradient_5: mat2x2<f32>;
    var texels: vec2<f32>;

    scale_1 = scale;
    gradient_5 = gradient_4;
    let _e138 = gradient_5;
    let _e139 = uvFootprint(_e138);
    let _e140 = scale_1;
    texels = (_e139 * _e140);
    let _e143 = texels;
    let _e145 = texels;
    return max(_e143.x, _e145.y);
}

fn noise(p_4: vec2<f32>, pixels: f32) -> f32 {
    var p_5: vec2<f32>;
    var pixels_1: f32;

    p_5 = p_4;
    pixels_1 = pixels;
    let _e138 = p_5;
    let _e143 = pixels_1;
    let _e146 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e138 / vec2(256f)), log2(max(1f, _e143)));
    return _e146.x;
}

fn fbm(p_6: vec2<f32>, scale_2: vec2<f32>, gradient_6: mat2x2<f32>) -> f32 {
    var p_7: vec2<f32>;
    var scale_3: vec2<f32>;
    var gradient_7: mat2x2<f32>;
    var r_4: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var pixels_2: f32;
    var n_2: f32;

    p_7 = p_6;
    scale_3 = scale_2;
    gradient_7 = gradient_6;
    let _e149 = scale_3;
    let _e150 = gradient_7;
    let _e151 = noisePixels(_e149, _e150);
    pixels_2 = _e151;
    let _e154 = p_7;
    let _e155 = pixels_2;
    let _e156 = noise(_e154, _e155);
    n_2 = (0.5f * _e156);
    let _e159 = r_4;
    let _e160 = p_7;
    p_7 = (_e159 * _e160);
    let _e162 = pixels_2;
    pixels_2 = (_e162 * 2.09f);
    let _e165 = n_2;
    let _e167 = p_7;
    let _e168 = pixels_2;
    let _e169 = noise(_e167, _e168);
    n_2 = (_e165 + (0.25f * _e169));
    let _e172 = r_4;
    let _e173 = p_7;
    p_7 = (_e172 * _e173);
    let _e175 = pixels_2;
    pixels_2 = (_e175 * 2.09f);
    let _e178 = n_2;
    let _e180 = p_7;
    let _e181 = pixels_2;
    let _e182 = noise(_e180, _e181);
    n_2 = (_e178 + (0.14f * _e182));
    let _e185 = r_4;
    let _e186 = p_7;
    p_7 = (_e185 * _e186);
    let _e188 = pixels_2;
    pixels_2 = (_e188 * 2.09f);
    let _e191 = n_2;
    let _e193 = p_7;
    let _e194 = pixels_2;
    let _e195 = noise(_e193, _e194);
    n_2 = (_e191 + (0.075f * _e195));
    let _e198 = n_2;
    let _e200 = r_4;
    let _e201 = p_7;
    let _e203 = pixels_2;
    let _e206 = noise((_e200 * _e201), (_e203 * 2.09f));
    return (_e198 + (0.035f * _e206));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_4: vec2<f32>;

    p_9 = p_8;
    let _e136 = p_9;
    f = fract(_e136);
    let _e139 = p_9;
    i_1 = floor(_e139);
    let _e142 = f;
    let _e143 = f;
    let _e147 = f;
    f = ((_e142 * _e143) * (vec3(3f) - (2f * _e147)));
    let _e152 = i_1;
    let _e154 = f;
    let _e160 = i_1;
    a_4 = ((_e152.xy + _e154.xy) + (vec2<f32>(37f, 17f) * _e160.z));
    let _e165 = a_4;
    let _e173 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e165 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e175 = a_4;
    let _e184 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e175 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e186 = f;
    return mix(_e173.x, _e184.x, _e186.z);
}

fn advectedWeather(uv_4: vec2<f32>) -> vec3<f32> {
    var uv_5: vec2<f32>;
    var field: vec4<f32>;

    uv_5 = uv_4;
    let _e137 = uv_5;
    let _e140 = uv_5;
    let _e147 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e137.x), clamp(_e140.y, 0f, 1f)), 0f);
    field = _e147;
    let _e150 = field;
    let _e156 = field;
    return (((2f * _e150.xyz) - vec3(1f)) * _e156.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e141 = density_1;
    let _e146 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e141) * (1f - smoothstep(0.76f, 1f, _e146)));
    let _e151 = density_1;
    let _e153 = tracer_1;
    let _e155 = edge;
    let _e158 = sat((_e151 + ((0.24f * _e153) * _e155)));
    return _e158;
}

fn turn(a_5: f32) -> mat2x2<f32> {
    var a_6: f32;
    var c: f32;
    var s_2: f32;

    a_6 = a_5;
    let _e137 = a_6;
    c = cos(_e137);
    let _e140 = a_6;
    s_2 = sin(_e140);
    let _e143 = c;
    let _e144 = s_2;
    let _e145 = s_2;
    let _e147 = c;
    return mat2x2<f32>(vec2<f32>(_e143, _e144), vec2<f32>(-(_e145), _e147));
}

fn stormOffset(uv_6: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_7: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_7 = uv_6;
    center_1 = center;
    axes_1 = axes;
    let _e141 = uv_7;
    let _e142 = center_1;
    p_10 = (_e141 - _e142);
    let _e146 = p_10;
    let _e148 = p_10;
    p_10.x = (_e146.x - round(_e148.x));
    let _e152 = p_10;
    let _e153 = axes_1;
    return (_e152 / _e153);
}

fn vortex(uv_8: vec2<f32>, origin: vec2<f32>, axes_2: vec2<f32>, phase: f32) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var origin_1: vec2<f32>;
    var axes_3: vec2<f32>;
    var phase_1: f32;
    var p_11: vec2<f32>;
    var r_5: f32;
    var core: vec2<f32>;
    var rim: vec2<f32>;
    var diff: vec2<f32>;

    uv_9 = uv_8;
    origin_1 = origin;
    axes_3 = axes_2;
    phase_1 = phase;
    let _e143 = uv_9;
    let _e144 = origin_1;
    let _e145 = axes_3;
    let _e146 = stormOffset(_e143, _e144, _e145);
    p_11 = _e146;
    let _e148 = p_11;
    r_5 = length(_e148);
    let _e151 = phase_1;
    let _e152 = turn(_e151);
    let _e153 = p_11;
    core = (_e152 * _e153);
    let _e156 = phase_1;
    let _e160 = phase_1;
    let _e163 = r_5;
    let _e171 = turn(((sin(_e156) * 0.31f) + (sin(((_e160 * 2f) + (_e163 * 7f))) * 0.076f)));
    let _e172 = p_11;
    rim = (_e171 * _e172);
    let _e175 = rim;
    let _e176 = core;
    let _e180 = r_5;
    diff = mix(_e175, _e176, vec2((1f - smoothstep(0.46f, 1.03f, _e180))));
    let _e186 = uv_9;
    let _e187 = diff;
    let _e188 = p_11;
    let _e190 = axes_3;
    let _e195 = r_5;
    let _e196 = r_5;
    return (_e186 + (((_e187 - _e188) * _e190) * (1f - smoothstep(0.24f, 1.15f, (_e195 * _e196)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_7: f32;

    t_1 = t;
    let _e138 = t_1;
    a_7 = (fract((_e138 + 0.5f)) - 0.5f);
    let _e147 = a_7;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e147));
    let _e150 = a_7;
    let _e151 = t_1;
    return vec2<f32>(_e150, (fract(_e151) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e140 = u_1;
    let _e146 = u_1;
    return vec2<f32>(cos((6.2831855f * _e140)), sin((6.2831855f * _e146)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_6: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e137 = lat_1;
    x_6 = abs(_e137);
    let _e143 = lat_1;
    west = (-9f - (5f * cos((_e143 * 13f))));
    let _e151 = x_6;
    let _e156 = sq(((_e151 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e156)));
    let _e163 = x_6;
    let _e168 = sq(((_e163 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e168)));
    let _e173 = west;
    let _e174 = east;
    let _e176 = polar;
    return ((_e173 + _e174) + _e176);
}

fn earthDrift(uv_10: vec2<f32>, age: f32) -> vec2<f32> {
    var uv_11: vec2<f32>;
    var age_1: f32;
    var phi: f32;
    var t_2: f32;
    var cosLat: f32;
    var zonal: f32;
    var unit_1: vec2<f32>;
    var eddy: vec2<f32>;
    var wave: f32;
    var wind: vec2<f32>;
    var q_1: vec2<f32>;

    uv_11 = uv_10;
    age_1 = age;
    let _e139 = uv_11;
    phi = (PI * (_e139.y - 0.5f));
    let _e145 = weatherTime;
    t_2 = (_e145 / dayLength);
    let _e149 = phi;
    cosLat = max(0.22f, cos(_e149));
    let _e153 = phi;
    let _e154 = earthJet(_e153);
    zonal = _e154;
    let _e156 = uv_11;
    let _e158 = parallelCircle(_e156.x);
    unit_1 = _e158;
    let _e160 = unit_1;
    let _e163 = phi;
    let _e166 = t_2;
    let _e172 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e160 * 0.024f) + vec2<f32>((_e163 * 0.093f), (_e166 * 0.002f))), 0f);
    eddy = (_e172.yz - vec2(0.5f));
    let _e178 = phi;
    let _e181 = unit_1;
    let _e186 = t_2;
    wave = sin((((_e178 * 16f) + (_e181.y * 4f)) + (_e186 * 0.81f)));
    let _e192 = zonal;
    let _e193 = eddy;
    let _e200 = cosLat;
    let _e203 = wave;
    let _e205 = eddy;
    wind = vec2<f32>((((_e192 + (_e193.x * 12f)) * 0.002156f) / _e200), (((0.57f * _e203) + _e205.y) * 0.019f));
    let _e212 = uv_11;
    let _e213 = wind;
    let _e214 = age_1;
    q_1 = (_e212 - (_e213 * _e214));
    let _e218 = q_1;
    let _e220 = t_2;
    let _e223 = phi;
    let _e230 = t_2;
    let _e233 = unit_1;
    q_1 = (_e218 + vec2<f32>((0.00067f * cos(((_e220 * 5.2f) + (_e223 * 14f)))), (0.0012f * sin(((_e230 * 4.6f) + (_e233.x * 13f))))));
    let _e242 = q_1;
    let _e249 = t_2;
    let _e253 = vortex(_e242, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e249) * 1.94f));
    q_1 = _e253;
    let _e254 = q_1;
    let _e261 = t_2;
    let _e265 = vortex(_e254, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e261) * 2.83f));
    q_1 = _e265;
    let _e266 = q_1;
    let _e273 = t_2;
    let _e276 = vortex(_e266, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e273 * 2.22f));
    q_1 = _e276;
    let _e277 = q_1;
    return _e277;
}

fn highDrift(uv_12: vec2<f32>, age_2: f32) -> vec2<f32> {
    var uv_13: vec2<f32>;
    var age_3: f32;
    var phi_1: f32;
    var unit_2: vec2<f32>;
    var wave_1: f32;
    var jet: f32;
    var jump: f32;

    uv_13 = uv_12;
    age_3 = age_2;
    let _e139 = uv_13;
    phi_1 = (PI * (_e139.y - 0.5f));
    let _e145 = uv_13;
    let _e147 = parallelCircle(_e145.x);
    unit_2 = _e147;
    let _e150 = phi_1;
    let _e153 = unit_2;
    let _e158 = unit_2;
    let _e162 = weatherTime;
    wave_1 = sin(((((21f * _e150) + (3.3f * _e153.y)) + (7.7f * _e158.x)) + (_e162 * 0.000035f)));
    let _e168 = phi_1;
    let _e169 = earthJet(_e168);
    jet = _e169;
    let _e171 = jet;
    let _e181 = jet;
    jump = ((clamp((_e171 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e181));
    let _e185 = uv_13;
    let _e186 = jet;
    let _e187 = jump;
    let _e192 = phi_1;
    let _e197 = wave_1;
    let _e200 = age_3;
    let _e204 = wave_1;
    return ((_e185 - (vec2<f32>((((_e186 + _e187) * 0.002156f) / max(0.24f, cos(_e192))), (0.009f * _e197)) * _e200)) + vec2<f32>((0.0038f * _e204), 0.0015f));
}

fn cycloneOffset(uv_14: vec2<f32>) -> vec3<f32> {
    var uv_15: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_6: f32;

    uv_15 = uv_14;
    let _e139 = uv_15;
    let _e143 = uv_15;
    let _e148 = uv_15;
    let _e153 = uv_15;
    if ((((_e139.x > 0.62f) && (_e143.x < 0.717f)) && (_e148.y > 0.54f)) && (_e153.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e161 = uv_15;
        let _e165 = uv_15;
        let _e170 = uv_15;
        let _e175 = uv_15;
        if ((((_e161.x > 0.31f) && (_e165.x < 0.391f)) && (_e170.y > 0.551f)) && (_e175.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e183 = uv_15;
            let _e187 = uv_15;
            let _e192 = uv_15;
            let _e197 = uv_15;
            if ((((_e183.x > 0.834f) && (_e187.x < 0.952f)) && (_e192.y > 0.532f)) && (_e197.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e205 = uv_15;
                let _e209 = uv_15;
                let _e214 = uv_15;
                let _e219 = uv_15;
                if ((((_e205.x > 0.68f) && (_e209.x < 0.78f)) && (_e214.y > 0.361f)) && (_e219.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e229 = weatherTime;
    t_3 = (_e229 / dayLength);
    let _e235 = t_3;
    let _e241 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e235))), (0.0032f * sin((1.58f * _e241))));
    let _e248 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e248.y - 0.5f)))), 20015f) / vec2(438f));
    let _e261 = uv_15;
    let _e262 = origin_2;
    let _e264 = movement;
    let _e266 = scale_4;
    let _e267 = (((_e261 - _e262) - _e264) * _e266);
    let _e268 = origin_2;
    if (_e268.y > 0.5f) {
        local_6 = 1f;
    } else {
        local_6 = -1f;
    }
    let _e276 = local_6;
    return vec3<f32>(_e267.x, _e267.y, _e276);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e140 = p_13;
    let _e148 = mip_1;
    let _e149 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e140 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e148);
    return (_e149.xy - vec2(0.5f));
}

fn cycloneCloud(local_7: vec3<f32>, footprintKm: f32) -> vec4<f32> {
    var local_8: vec3<f32>;
    var footprintKm_1: f32;
    var u_2: vec2<f32>;
    var r_6: f32;
    var t_4: f32;
    var theta: f32;
    var a_8: vec2<f32>;
    var mixing: f32;
    var age_4: vec2<f32>;
    var spin: f32;
    var b: vec2<f32>;
    var c_1: vec2<f32>;
    var mip_2: f32;
    var outer: vec2<f32>;
    var squall: vec2<f32>;
    var tower: vec2<f32>;
    var lobe: vec2<f32>;
    var fine: vec2<f32>;
    var curl: f32 = 0f;
    var cu: vec2<f32>;
    var detailOffset: vec2<f32>;
    var tuftMip: f32;
    var tuft: vec2<f32>;
    var billow: f32;
    var cell: f32;
    var stormRadius: f32;
    var phase_2: f32;
    var bands: f32;
    var spiral: f32;
    var eyewall: f32;
    var central: f32;
    var density_2: f32;
    var cloud: f32;
    var eye: f32;
    var weight: f32;
    var shade: f32;

    local_8 = local_7;
    footprintKm_1 = footprintKm;
    let _e140 = local_8;
    let _e142 = local_8;
    let _e144 = local_8;
    u_2 = vec2<f32>(_e140.x, (_e142.y * _e144.z));
    let _e149 = u_2;
    r_6 = length(_e149);
    let _e152 = r_6;
    if (_e152 > 1.16f) {
        return vec4(0f);
    }
    let _e157 = weatherTime;
    t_4 = (_e157 / dayLength);
    let _e160 = u_2;
    let _e162 = u_2;
    theta = atan2(_e160.y, (_e162.x + 0.0000001f));
    let _e170 = t_4;
    let _e173 = r_6;
    let _e179 = turn(((-5.4f * _e170) + (1.61f * log((_e173 + 0.056f)))));
    let _e180 = u_2;
    a_8 = (_e179 * _e180);
    let _e184 = t_4;
    let _e189 = weatherAge((_e184 / 0.016f), (&mixing));
    age_4 = (_e189 * 0.016f);
    let _e195 = r_6;
    let _e196 = r_6;
    spin = (73f / (1f + ((_e195 * _e196) * 69f)));
    let _e203 = age_4;
    let _e206 = spin;
    let _e208 = turn((-(_e203.x) * _e206));
    let _e209 = a_8;
    b = (_e208 * _e209);
    let _e212 = age_4;
    let _e215 = spin;
    let _e217 = turn((-(_e212.y) * _e215));
    let _e218 = a_8;
    c_1 = (_e217 * _e218);
    let _e223 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e223) * 0.027f)));
    let _e230 = a_8;
    let _e233 = mip_2;
    let _e234 = cycloneTexture((_e230 * 6.4f), _e233);
    outer = _e234;
    let _e238 = t_4;
    let _e240 = turn((-3.9f * _e238));
    let _e241 = u_2;
    let _e245 = mip_2;
    let _e246 = cycloneTexture(((_e240 * _e241) * 9f), _e245);
    squall = _e246;
    let _e249 = b;
    let _e252 = outer;
    let _e255 = mip_2;
    let _e256 = cycloneTexture(((17f * _e249) + (0.91f * _e252)), _e255);
    let _e258 = c_1;
    let _e261 = outer;
    let _e264 = mip_2;
    let _e265 = cycloneTexture(((17f * _e258) + (0.91f * _e261)), _e264);
    let _e266 = mixing;
    tower = mix(_e256, _e265, vec2(_e266));
    let _e270 = b;
    let _e273 = tower;
    let _e277 = mip_2;
    let _e278 = cycloneTexture(((_e270 * 53f) + (_e273 * 2f)), _e277);
    let _e279 = c_1;
    let _e282 = tower;
    let _e286 = mip_2;
    let _e287 = cycloneTexture(((_e279 * 53f) + (_e282 * 2f)), _e286);
    let _e288 = mixing;
    lobe = mix(_e278, _e287, vec2(_e288));
    let _e293 = a_8;
    let _e296 = lobe;
    let _e300 = tower;
    let _e303 = mip_2;
    let _e306 = cycloneTexture((((142f * _e293) + (2.6f * _e296)) + (2.1f * _e300)), (_e303 + 0.07f));
    fine = _e306;
    let _e310 = footprintKm_1;
    if (_e310 < 6f) {
        {
            let _e314 = a_8;
            let _e317 = lobe;
            let _e321 = fine;
            let _e325 = footprintKm_1;
            let _e333 = cycloneTexture((((461f * _e314) + (1.79f * _e317)) + (1.35f * _e321)), clamp(log2((max(0.001f, _e325) * 0.89f)), 0f, 3f));
            cu = _e333;
            let _e335 = cu;
            let _e339 = cu;
            let _e347 = footprintKm_1;
            curl = (((_e335.x * 0.29f) + (_e339.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e347)));
            let _e351 = footprintKm_1;
            if (_e351 < 1.6f) {
                {
                    let _e355 = cu;
                    let _e358 = fine;
                    detailOffset = ((1.63f * _e355) + (1.17f * _e358));
                    let _e363 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e363) * 1.72f)), 0f, 2f);
                    let _e373 = b;
                    let _e375 = detailOffset;
                    let _e377 = tuftMip;
                    let _e378 = cycloneTexture(((1216f * _e373) + _e375), _e377);
                    let _e380 = c_1;
                    let _e382 = detailOffset;
                    let _e384 = tuftMip;
                    let _e385 = cycloneTexture(((1216f * _e380) + _e382), _e384);
                    let _e386 = mixing;
                    tuft = mix(_e378, _e385, vec2(_e386));
                    let _e390 = curl;
                    let _e391 = tuft;
                    let _e398 = footprintKm_1;
                    curl = (_e390 + ((_e391.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e398))));
                }
            }
        }
    }
    let _e404 = outer;
    let _e408 = tower;
    let _e413 = lobe;
    let _e418 = fine;
    billow = ((((0.54f * _e404.x) + (0.42f * _e408.y)) + (0.29f * _e413.x)) + (0.17f * _e418.x));
    let _e424 = tower;
    let _e428 = lobe;
    let _e433 = fine;
    cell = (((0.43f * _e424.x) + (0.43f * _e428.y)) + (0.28f * _e433.y));
    let _e438 = r_6;
    let _e441 = outer;
    let _e446 = tower;
    let _e451 = squall;
    let _e457 = lobe;
    stormRadius = ((_e438 * (((1f + (0.14f * _e441.y)) + (0.13f * _e446.x)) + (0.23f * _e451.x))) + (0.014f * _e457.x));
    let _e462 = theta;
    let _e464 = t_4;
    let _e468 = r_6;
    let _e475 = outer;
    let _e480 = tower;
    phase_2 = ((((_e462 - (5.4f * _e464)) + (1.91f * log((_e468 + 0.054f)))) + (0.69f * _e475.x)) + (0.25f * _e480.x));
    let _e486 = phase_2;
    let _e494 = phase_2;
    let _e497 = r_6;
    let _e505 = phase_2;
    bands = (((0.52f * sin(((_e486 * 3f) + 1.48f))) + (0.28f * sin(((_e494 * 5f) + (_e497 * 7f))))) + (0.18f * sin(((_e505 * 7f) + 0.4f))));
    let _e514 = bands;
    let _e517 = billow;
    let _e521 = squall;
    spiral = (((_e514 * 0.154f) + (_e517 * 0.63f)) + (_e521.y * 0.16f));
    let _e527 = stormRadius;
    let _e532 = sq(((_e527 - 0.084f) / 0.047f));
    eyewall = exp(-(_e532));
    let _e539 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e539)) * 0.53f);
    let _e546 = central;
    let _e548 = spiral;
    let _e551 = eyewall;
    let _e555 = curl;
    density_2 = ((((0.31f + _e546) + _e548) + (0.39f * _e551)) + (0.39f * _e555));
    let _e561 = density_2;
    let _e563 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e561 - (0.21f * _e563)));
    let _e570 = stormRadius;
    let _e573 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e570 + (0.21f * min(0.32f, (_e573 / cycloneKm)))));
    let _e583 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e583));
    let _e589 = cell;
    let _e593 = billow;
    let _e597 = eyewall;
    let _e601 = spiral;
    let _e604 = curl;
    let _e607 = squall;
    shade = ((((((0.37f + (0.47f * _e589)) + (0.29f * _e593)) + (0.075f * _e597)) + (0.11f * _e601)) + _e604) + (0.21f * _e607.x));
    let _e612 = weight;
    let _e613 = cloud;
    let _e614 = eye;
    let _e616 = shade;
    let _e617 = sat(_e616);
    let _e618 = eyewall;
    let _e619 = eye;
    return vec4<f32>(_e612, (_e613 * _e614), _e617, (_e618 * _e619));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_9: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e138 = lat_3;
    a_9 = abs(_e138);
    let _e141 = giantType;
    if (_e141 == 0i) {
        {
            let _e145 = a_9;
            let _e148 = sq((_e145 / 0.164f));
            let _e153 = a_9;
            let _e158 = sq(((_e153 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e148))) + (48f * exp(-(_e158))));
            let _e166 = a_9;
            let _e171 = sq(((_e166 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e171)));
            let _e177 = a_9;
            let _e185 = lat_3;
            temperate = ((58f * sin(((_e177 * 35f) - 1.4f))) + (27f * sin(((_e185 * 63f) + 0.5f))));
            let _e194 = direct;
            let _e195 = west_1;
            let _e197 = temperate;
            let _e200 = a_9;
            return ((_e194 + _e195) + (_e197 * smoothstep(0.25f, 0.55f, _e200)));
        }
    }
    let _e204 = giantType;
    if (_e204 == 1i) {
        let _e208 = a_9;
        let _e211 = sq((_e208 / 0.31f));
        let _e216 = lat_3;
        let _e223 = lat_3;
        return (((408f * exp(-(_e211))) + (73f * cos((_e216 * 26f)))) + (34f * sin((_e223 * 55f))));
    }
    let _e229 = giantType;
    if (_e229 == 2i) {
        let _e237 = a_9;
        let _e243 = a_9;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e237))) + (21f * sin((18f * _e243))));
    }
    let _e248 = giantType;
    if (_e248 == 3i) {
        let _e256 = a_9;
        let _e262 = a_9;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e256))) + (81f * sin((14f * _e262))));
    }
    let _e267 = giantType;
    if (_e267 == 4i) {
        let _e271 = a_9;
        let _e274 = sq((_e271 / 0.61f));
        let _e280 = lat_3;
        return ((2850f * exp(-(_e274))) + (361f * cos((11f * _e280))));
    }
    let _e285 = giantType;
    if (_e285 == 10i) {
        let _e289 = a_9;
        let _e292 = sq((_e289 / 0.68f));
        let _e298 = lat_3;
        return ((2070f * exp(-(_e292))) + (344f * cos((17f * _e298))));
    }
    let _e303 = giantType;
    if (_e303 == 11i) {
        let _e307 = a_9;
        let _e310 = sq((_e307 / 0.31f));
        let _e315 = lat_3;
        let _e322 = lat_3;
        return (((253f * exp(-(_e310))) + (83f * sin((_e315 * 26f)))) + (51f * cos((_e322 * 43f))));
    }
    let _e328 = giantType;
    if (_e328 == 9i) {
        let _e332 = lat_3;
        let _e340 = lat_3;
        let _e348 = lat_3;
        return (((92f * cos(((_e332 * 24f) + 0.57f))) + (57f * sin((_e340 * 53f)))) + (37f * cos((11f * _e348))));
    }
    let _e353 = giantType;
    k = (f32(_e353) - 4f);
    let _e359 = lat_3;
    let _e361 = k;
    let _e364 = k;
    let _e371 = lat_3;
    let _e373 = k;
    let _e382 = a_9;
    let _e385 = sq((_e382 / 0.26f));
    return (((248f * cos(((_e359 * (9f + _e361)) + (_e364 * 0.35f)))) + (87f * sin((_e371 * (24f + (_e373 * 3f)))))) + (147f * exp(-(_e385))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var local_12: f32;
    var local_13: f32;
    var local_14: f32;
    var days: f32;

    let _e137 = giantType;
    if (_e137 == 0i) {
        local_14 = 2.45f;
    } else {
        let _e141 = giantType;
        if (_e141 == 1i) {
            local_13 = 0.94f;
        } else {
            let _e145 = giantType;
            if (_e145 == 2i) {
                local_12 = 0.71f;
            } else {
                let _e149 = giantType;
                if (_e149 == 3i) {
                    local_11 = 0.48f;
                } else {
                    let _e153 = giantType;
                    let _e156 = giantType;
                    if ((_e153 == 4i) || (_e156 == 10i)) {
                        local_10 = 0.37f;
                    } else {
                        let _e161 = giantType;
                        if (_e161 == 9i) {
                            local_9 = 1.84f;
                        } else {
                            local_9 = 1.04f;
                        }
                        let _e167 = local_9;
                        local_10 = _e167;
                    }
                    let _e169 = local_10;
                    local_11 = _e169;
                }
                let _e171 = local_11;
                local_12 = _e171;
            }
            let _e173 = local_12;
            local_13 = _e173;
        }
        let _e175 = local_13;
        local_14 = _e175;
    }
    let _e177 = local_14;
    days = _e177;
    let _e179 = weatherTime;
    let _e180 = days;
    let _e185 = weatherAge((_e179 / (dayLength * _e180)), w_1);
    let _e186 = days;
    return (_e185 * _e186);
}

fn belt(uv_16: vec2<f32>, age_5: f32) -> vec2<f32> {
    var uv_17: vec2<f32>;
    var age_6: f32;
    var f_1: f32;
    var lat_4: f32;
    var c_2: f32;
    var lon: f32;
    var u_3: f32;
    var local_15: f32;
    var local_16: f32;
    var local_17: f32;
    var local_18: f32;
    var local_19: f32;
    var local_20: f32;
    var current: f32;
    var turns: f32;
    var curl_1: vec2<f32>;
    var vel: vec2<f32>;
    var q_2: vec2<f32>;
    var a_10: vec2<f32>;

    uv_17 = uv_16;
    age_6 = age_5;
    let _e140 = weatherTime;
    f_1 = (_e140 / dayLength);
    let _e143 = uv_17;
    lat_4 = ((_e143.y - 0.5f) * PI);
    let _e150 = lat_4;
    c_2 = max(0.29f, cos(_e150));
    let _e157 = uv_17;
    lon = (6.2831855f * _e157.x);
    let _e161 = lat_4;
    let _e162 = giantWind(_e161);
    u_3 = _e162;
    let _e164 = giantType;
    if (_e164 == 1i) {
        local_20 = 77f;
    } else {
        let _e168 = giantType;
        if (_e168 == 2i) {
            local_19 = -51f;
        } else {
            let _e173 = giantType;
            if (_e173 == 3i) {
                local_18 = -153f;
            } else {
                let _e178 = giantType;
                let _e181 = giantType;
                if ((_e178 == 4i) || (_e181 == 10i)) {
                    local_17 = 1070f;
                } else {
                    let _e186 = giantType;
                    if (_e186 == 9i) {
                        local_16 = 0f;
                    } else {
                        let _e190 = giantType;
                        if (_e190 > 4i) {
                            local_15 = 72f;
                        } else {
                            local_15 = 0f;
                        }
                        let _e196 = local_15;
                        local_16 = _e196;
                    }
                    let _e198 = local_16;
                    local_17 = _e198;
                }
                let _e200 = local_17;
                local_18 = _e200;
            }
            let _e202 = local_18;
            local_19 = _e202;
        }
        let _e204 = local_19;
        local_20 = _e204;
    }
    let _e206 = local_20;
    current = _e206;
    let _e211 = radius;
    turns = (dayLength / (6.2831855f * _e211));
    let _e215 = uv_17;
    let _e217 = parallelCircle(_e215.x);
    let _e220 = lat_4;
    let _e223 = f_1;
    let _e229 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e217 * 0.016f) + vec2<f32>((_e220 * 0.1f), (_e223 * 0.003f))), 0f);
    curl_1 = (_e229.xy - vec2(0.5f));
    let _e235 = u_3;
    let _e236 = c_2;
    let _e238 = current;
    let _e240 = curl_1;
    let _e245 = turns;
    let _e248 = curl_1;
    let _e251 = lon;
    let _e254 = lat_4;
    let _e258 = f_1;
    vel = vec2<f32>(((((_e235 / _e236) - _e238) + (_e240.x * 16f)) * _e245), (0.0024f * (_e248.y + (0.36f * sin((((_e251 * 8f) + (_e254 * 38f)) - (_e258 * 2f)))))));
    let _e268 = uv_17;
    let _e269 = vel;
    let _e270 = age_6;
    let _e273 = current;
    let _e274 = f_1;
    let _e276 = turns;
    q_2 = ((_e268 - (_e269 * _e270)) - vec2<f32>(fract(((_e273 * _e274) * _e276)), 0f));
    let _e283 = giantType;
    if (_e283 == 0i) {
        {
            let _e286 = uv_17;
            let _e293 = stormOffset(_e286, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_10 = _e293;
            let _e295 = q_2;
            let _e296 = uv_17;
            let _e300 = a_10;
            q_2 = mix(_e295, _e296, vec2((1f - smoothstep(0.87f, 2.14f, length(_e300)))));
            let _e306 = q_2;
            let _e313 = f_1;
            let _e317 = vortex(_e306, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e313) * 1.82f));
            q_2 = _e317;
            let _e318 = q_2;
            let _e325 = f_1;
            let _e329 = vortex(_e318, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e325) * 1.71f));
            q_2 = _e329;
        }
    }
    let _e330 = giantType;
    if (_e330 == 9i) {
        {
            let _e333 = q_2;
            let _e340 = age_6;
            let _e344 = vortex(_e333, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e340) * 1.72f));
            q_2 = _e344;
            let _e345 = q_2;
            let _e352 = age_6;
            let _e355 = vortex(_e345, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e352 * 1.11f));
            q_2 = _e355;
            let _e356 = q_2;
            let _e363 = age_6;
            let _e367 = vortex(_e356, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e363) * 1.4f));
            q_2 = _e367;
        }
    }
    let _e368 = q_2;
    return _e368;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_11: vec2<f32>;

    p_15 = p_14;
    let _e138 = p_15;
    i_2 = floor(_e138);
    let _e141 = p_15;
    f_2 = fract(_e141);
    let _e144 = f_2;
    let _e145 = f_2;
    let _e149 = f_2;
    f_2 = ((_e144 * _e145) * (vec3(3f) - (2f * _e149)));
    let _e154 = i_2;
    let _e156 = f_2;
    let _e162 = i_2;
    a_11 = ((_e154.xy + _e156.xy) + (vec2<f32>(37f, 17f) * _e162.z));
    let _e167 = a_11;
    let _e175 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e167 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e177 = a_11;
    let _e186 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e177 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e188 = f_2;
    return (mix(_e175.xy, _e186.xy, vec2(_e188.z)) - vec2(0.5f));
}

fn redSpotCloud(mapped: vec3<f32>, oval: vec2<f32>, pixel_1: f32) -> vec3<f32> {
    var mapped_1: vec3<f32>;
    var oval_1: vec2<f32>;
    var pixel_2: f32;
    var r_7: f32;
    var days_1: f32;
    var p_16: vec2<f32>;
    var swell: vec2<f32>;
    var streamline: vec2<f32>;
    var h: f32;
    var flow: vec2<f32>;
    var radial: f32;
    var roll: vec2<f32>;
    var wake: f32;
    var cloud_1: f32;
    var winds: f32;
    var filaments: vec2<f32>;
    var outer_1: f32;
    var middle: f32;
    var white: f32;
    var rust: vec3<f32>;
    var windColor: vec3<f32>;
    var outflow: vec3<f32>;

    mapped_1 = mapped;
    oval_1 = oval;
    pixel_2 = pixel_1;
    let _e142 = oval_1;
    r_7 = length(_e142);
    let _e145 = r_7;
    if (_e145 > 1.38f) {
        let _e148 = mapped_1;
        return _e148;
    }
    let _e149 = weatherTime;
    days_1 = (_e149 / dayLength);
    let _e152 = days_1;
    let _e156 = turn((-(_e152) * 1.0471976f));
    let _e157 = oval_1;
    p_16 = (_e156 * _e157);
    let _e160 = p_16;
    let _e162 = (_e160 * 2.7f);
    let _e163 = r_7;
    let _e169 = turbulentPair(vec3<f32>(_e162.x, _e162.y, (_e163 * 2.2f)));
    swell = _e169;
    let _e172 = r_7;
    let _e175 = swell;
    let _e179 = turn(((1.38f * _e172) + (0.27f * _e175.y)));
    let _e180 = p_16;
    streamline = (_e179 * _e180);
    let _e184 = swell;
    let _e187 = r_7;
    let _e189 = swell;
    let _e194 = swell;
    let _e200 = r_7;
    h = mix((0.15f * _e184.y), ((_e187 + (0.14f * _e189.x)) + (0.062f * _e194.y)), smoothstep(0.04f, 0.31f, _e200));
    let _e204 = streamline;
    let _e206 = (_e204 * 6.1f);
    let _e207 = h;
    let _e213 = turbulentPair(vec3<f32>(_e206.x, _e206.y, (_e207 * 16f)));
    flow = _e213;
    let _e215 = h;
    let _e217 = flow;
    radial = (_e215 + (0.059f * _e217.y));
    let _e222 = streamline;
    let _e225 = flow;
    let _e228 = ((_e222 * 18f) + (_e225 * 1.31f));
    let _e229 = radial;
    let _e235 = turbulentPair(vec3<f32>(_e228.x, _e228.y, (_e229 * 48f)));
    roll = _e235;
    let _e237 = radial;
    let _e239 = roll;
    radial = (_e237 + (0.014f * _e239.x));
    let _e245 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e245);
    let _e248 = flow;
    let _e252 = roll;
    let _e257 = swell;
    cloud_1 = (((_e248.x * 0.39f) + (_e252.y * 0.29f)) + (_e257.y * 0.61f));
    let _e264 = radial;
    let _e267 = flow;
    let _e275 = radial;
    let _e278 = roll;
    winds = ((0.34f * sin(((_e264 * 41f) + (_e267.x * 2.48f)))) + (0.21f * sin(((_e275 * 107f) + (_e278.x * 2.6f)))));
    let _e287 = winds;
    let _e291 = pixel_2;
    winds = (_e287 * (1f - smoothstep(0.0008f, 0.0037f, _e291)));
    let _e295 = p_16;
    let _e298 = roll;
    let _e301 = ((_e295 * 48f) + (_e298 * 2.58f));
    let _e302 = radial;
    let _e308 = turbulentPair(vec3<f32>(_e301.x, _e301.y, (_e302 * 211f)));
    filaments = _e308;
    let _e310 = radial;
    let _e315 = sq(((_e310 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e315));
    let _e319 = radial;
    let _e324 = sq(((_e319 - 0.48f) / 0.245f));
    middle = exp(-(_e324));
    let _e330 = filaments;
    let _e334 = roll;
    let _e339 = cloud_1;
    let _e344 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e330.y * 0.46f) + (_e334.x * 0.46f)) + (_e339 * 0.67f)) + (0.23f * _e344)));
    let _e359 = cloud_1;
    let _e363 = winds;
    let _e366 = sat(((0.42f + (0.74f * _e359)) + (0.17f * _e363)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e366));
    let _e370 = rust;
    let _e375 = middle;
    rust = (_e370 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e375));
    let _e378 = rust;
    let _e384 = outer_1;
    let _e387 = white;
    let _e391 = wake;
    let _e394 = sat((((0.85f * _e384) + (0.49f * _e387)) + (0.21f * _e391)));
    windColor = mix(_e378, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e394));
    let _e398 = windColor;
    let _e401 = winds;
    let _e405 = cloud_1;
    let _e409 = filaments;
    windColor = (_e398 * (((0.94f + (0.16f * _e401)) + (0.39f * _e405)) + (0.17f * _e409.x)));
    let _e414 = mapped_1;
    let _e415 = windColor;
    let _e420 = r_7;
    outflow = mix(_e414, _e415, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e420)))));
    let _e427 = outflow;
    let _e433 = outer_1;
    let _e437 = white;
    let _e442 = white;
    let _e445 = sat((((0.19f * _e433) * (0.5f + (0.69f * _e437))) + (0.26f * _e442)));
    let _e449 = r_7;
    return mix(_e427, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e445 * (1f - smoothstep(0.81f, 1.29f, _e449)))));
}

fn cloudSheet(q_3: vec2<f32>, footprint: f32) -> vec4<f32> {
    var q_4: vec2<f32>;
    var footprint_1: f32;
    var lat_5: f32;
    var p_17: vec3<f32>;
    var k_1: f32;
    var t_5: f32;
    var seed: vec3<f32>;
    var a_12: vec2<f32>;
    var b_1: vec2<f32>;
    var d_2: vec2<f32>;
    var fade: f32;
    var e: vec2<f32>;
    var fine_1: f32;
    var grain: vec2<f32>;
    var roll_1: f32;
    var local_21: f32;
    var local_22: f32;
    var local_23: f32;
    var local_24: f32;
    var amp: f32;
    var height: f32;
    var cloud_2: f32;
    var ice: f32;

    q_4 = q_3;
    footprint_1 = footprint;
    let _e140 = q_4;
    lat_5 = ((_e140.y - 0.5f) * PI);
    let _e146 = q_4;
    let _e148 = parallelCircle(_e146.x);
    let _e149 = lat_5;
    let _e151 = (_e148 * cos(_e149));
    let _e152 = lat_5;
    p_17 = vec3<f32>(_e151.x, _e151.y, _e152);
    let _e157 = giantType;
    k_1 = f32(_e157);
    let _e160 = weatherTime;
    t_5 = (_e160 / dayLength);
    let _e163 = k_1;
    let _e166 = k_1;
    let _e170 = t_5;
    seed = vec3<f32>((_e163 * 17.16f), (_e166 * 2.49f), (0.53f * _e170));
    let _e174 = p_17;
    let _e180 = seed;
    let _e182 = turbulentPair(((_e174 * vec3<f32>(5f, 5f, 14f)) + _e180));
    a_12 = _e182;
    let _e184 = p_17;
    let _e190 = seed;
    let _e193 = a_12;
    let _e194 = a_12;
    let _e202 = turbulentPair((((_e184 * vec3<f32>(12f, 12f, 31f)) + _e190.yzx) + (vec3<f32>(_e193.x, _e193.y, _e194.x) * 1.38f)));
    b_1 = _e202;
    let _e204 = p_17;
    let _e210 = seed;
    let _e213 = a_12;
    let _e215 = b_1;
    let _e222 = b_1;
    let _e223 = a_12;
    let _e231 = turbulentPair(((((_e204 * vec3<f32>(26f, 26f, 79f)) + _e210.zxy) + (vec3<f32>(_e213.y, _e215.x, _e215.y) * 1.31f)) + (vec3<f32>(_e222.x, _e222.y, _e223.x) * 0.73f)));
    d_2 = _e231;
    let _e236 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e236));
    let _e240 = p_17;
    let _e246 = seed;
    let _e248 = d_2;
    let _e249 = b_1;
    let _e257 = b_1;
    let _e258 = a_12;
    let _e266 = turbulentPair(((((_e240 * vec3<f32>(68f, 68f, 149f)) + _e246) + (vec3<f32>(_e248.x, _e248.y, _e249.x) * 1.23f)) + (vec3<f32>(_e257.x, _e257.y, _e258.y) * 1.13f)));
    let _e267 = fade;
    e = (_e266 * _e267);
    let _e271 = d_2;
    let _e275 = e;
    fine_1 = ((0.53f * _e271.y) + (0.47f * _e275.x));
    let _e280 = detail_1;
    let _e281 = footprint_1;
    if (_e280 && (_e281 < 0.015f)) {
        {
            let _e285 = p_17;
            let _e291 = e;
            let _e292 = d_2;
            let _e300 = b_1;
            let _e301 = d_2;
            let _e309 = turbulentPair((((_e285 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e291.x, _e291.y, _e292.x) * 1.76f)) + (vec3<f32>(_e300.x, _e300.y, _e301.y) * 2.1f)));
            grain = _e309;
            let _e311 = fine_1;
            let _e312 = grain;
            let _e319 = footprint_1;
            fine_1 = (_e311 + ((_e312.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e319))));
        }
    }
    let _e324 = a_12;
    let _e328 = b_1;
    let _e333 = d_2;
    let _e338 = fine_1;
    roll_1 = ((((_e324.y * 0.53f) + (_e328.x * 0.31f)) + (_e333.x * 0.16f)) + (_e338 * 0.089f));
    let _e343 = giantType;
    if (_e343 == 1i) {
        local_24 = 0.025f;
    } else {
        let _e347 = giantType;
        if (_e347 == 2i) {
            local_23 = 0.018f;
        } else {
            let _e351 = giantType;
            if (_e351 == 3i) {
                local_22 = 0.047f;
            } else {
                let _e355 = giantType;
                if (_e355 == 4i) {
                    local_21 = 0.115f;
                } else {
                    local_21 = 0.054f;
                }
                let _e361 = local_21;
                local_22 = _e361;
            }
            let _e363 = local_22;
            local_23 = _e363;
        }
        let _e365 = local_23;
        local_24 = _e365;
    }
    let _e367 = local_24;
    amp = _e367;
    let _e369 = lat_5;
    let _e370 = roll_1;
    let _e371 = amp;
    height = (_e369 + (_e370 * _e371));
    let _e375 = a_12;
    let _e379 = b_1;
    let _e384 = d_2;
    let _e389 = fine_1;
    cloud_2 = ((((_e375.x * 0.51f) + (_e379.y * 0.39f)) + (_e384.y * 0.24f)) + (_e389 * 0.25f));
    let _e394 = a_12;
    let _e398 = b_1;
    let _e403 = d_2;
    let _e408 = e;
    ice = ((((_e394.y * 0.51f) + (_e398.x * 0.49f)) + (_e403.x * 0.35f)) + (_e408.y * 0.43f));
    let _e414 = height;
    let _e415 = cloud_2;
    let _e416 = fine_1;
    let _e417 = ice;
    return vec4<f32>(_e414, _e415, _e416, _e417);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e142 = h_2;
    let _e143 = mid_1;
    let _e145 = width_2;
    let _e147 = sq(((_e142 - _e143) / _e145));
    return exp(-(_e147));
}

fn plume(p_18: vec2<f32>, rolls: f32) -> f32 {
    var p_19: vec2<f32>;
    var rolls_1: f32;
    var x_7: f32;
    var y_3: f32;
    var head: f32;
    var tail: f32;
    var plumeTop: f32;

    p_19 = p_18;
    rolls_1 = rolls;
    let _e140 = p_19;
    x_7 = _e140.x;
    let _e143 = p_19;
    let _e147 = x_7;
    let _e153 = rolls_1;
    y_3 = ((_e143.y + (0.33f * sin((2.61f * _e147)))) + (0.49f * _e153));
    let _e159 = x_7;
    let _e162 = sq((_e159 + 0.33f));
    let _e165 = y_3;
    let _e168 = sq((_e165 + 0.04f));
    head = exp(((-3.1f * _e162) - (2.3f * _e168)));
    let _e175 = x_7;
    let _e178 = sq((_e175 - 0.88f));
    let _e181 = y_3;
    let _e182 = sq(_e181);
    tail = exp(((-0.48f * _e178) - (7.4f * _e182)));
    let _e187 = head;
    let _e190 = rolls_1;
    let _e194 = tail;
    let _e197 = rolls_1;
    plumeTop = ((_e187 * (0.67f + (1.06f * _e190))) + (_e194 * (0.47f + (1.43f * _e197))));
    let _e205 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e205);
}

fn saturnClouds(uv_18: vec2<f32>, sheet: vec4<f32>, bands_1: f32) -> vec3<f32> {
    var uv_19: vec2<f32>;
    var sheet_1: vec4<f32>;
    var bands_2: f32;
    var height_1: f32;
    var a_13: f32;
    var t_6: f32;
    var equator: f32;
    var belt_1: f32;
    var col: vec3<f32>;
    var speed: f32;
    var p_20: vec2<f32>;
    var white_1: f32;
    var theta_1: f32;
    var sector: f32;
    var polar_1: f32;
    var hex: f32;
    var dark: vec3<f32>;

    uv_19 = uv_18;
    sheet_1 = sheet;
    bands_2 = bands_1;
    let _e142 = sheet_1;
    height_1 = _e142.x;
    let _e145 = height_1;
    a_13 = abs(_e145);
    let _e148 = weatherTime;
    t_6 = (_e148 / dayLength);
    let _e154 = a_13;
    equator = (1f - smoothstep(0.19f, 0.42f, _e154));
    let _e158 = a_13;
    let _e161 = lane(_e158, 0.28f, 0.036f);
    let _e163 = a_13;
    let _e166 = lane(_e163, 0.54f, 0.092f);
    let _e170 = a_13;
    let _e173 = lane(_e170, 0.79f, 0.055f);
    let _e177 = a_13;
    let _e180 = lane(_e177, 1.08f, 0.085f);
    belt_1 = (((_e161 + (0.76f * _e166)) + (0.46f * _e173)) + (0.7f * _e180));
    let _e192 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e192));
    let _e196 = col;
    let _e201 = belt_1;
    col = (_e196 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e201));
    let _e204 = col;
    let _e209 = bands_2;
    let _e215 = sheet_1;
    let _e220 = sheet_1;
    col = (_e204 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e209) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e215.y)) + vec3((0.063f * _e220.z))));
    let _e226 = col;
    let _e232 = bands_2;
    let _e235 = sheet_1;
    let _e244 = a_13;
    col = mix(_e226, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e232) + (0.106f * _e235.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e244))));
    let _e252 = radius;
    speed = (dayLength / (6.2831855f * _e252));
    let _e256 = uv_19;
    let _e259 = t_6;
    let _e261 = speed;
    let _e269 = stormOffset(_e256, vec2<f32>((0.064f + ((92f * _e259) * _e261)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e269;
    let _e271 = p_20;
    let _e272 = sheet_1;
    let _e274 = sheet_1;
    let _e279 = plume(_e271, (_e272.w + (_e274.z * 0.39f)));
    white_1 = _e279;
    let _e281 = uv_19;
    let _e284 = t_6;
    let _e286 = speed;
    let _e294 = stormOffset(_e281, vec2<f32>((0.162f + ((177f * _e284) * _e286)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e294;
    let _e295 = white_1;
    let _e297 = p_20;
    let _e298 = sheet_1;
    let _e300 = plume(_e297, _e298.w);
    white_1 = (_e295 + (0.91f * _e300));
    let _e303 = col;
    let _e309 = white_1;
    let _e310 = sat(_e309);
    col = mix(_e303, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e310)));
    let _e314 = height_1;
    if (_e314 > 1.17f) {
        {
            let _e320 = uv_19;
            theta_1 = (6.2831855f * _e320.x);
            let _e324 = theta_1;
            let _e328 = (_e324 + 0.5235988f);
            sector = ((_e328 - (floor((_e328 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e344 = height_1;
            polar_1 = (1.5707964f - _e344);
            let _e347 = polar_1;
            let _e348 = sector;
            let _e352 = sheet_1;
            let _e357 = sheet_1;
            hex = (((_e347 * cos(_e348)) + (0.012f * _e352.y)) + (0.007f * _e357.w));
            let _e367 = sheet_1;
            let _e371 = sheet_1;
            let _e376 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e367.y) + (0.065f * _e371.z)) + (0.052f * _e376))));
            let _e382 = dark;
            let _e383 = col;
            let _e386 = hex;
            col = mix(_e382, _e383, vec3(smoothstep(0.189f, 0.251f, _e386)));
            let _e390 = col;
            let _e395 = hex;
            let _e398 = lane(_e395, 0.171f, 0.035f);
            col = (_e390 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e398));
            let _e401 = col;
            let _e406 = hex;
            let _e409 = lane(_e406, 0.239f, 0.008f);
            col = (_e401 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e409));
            let _e412 = col;
            let _e417 = hex;
            let _e420 = lane(_e417, 0.219f, 0.006f);
            col = (_e412 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e420));
            let _e423 = col;
            let _e428 = polar_1;
            let _e431 = lane(_e428, 0.049f, 0.016f);
            col = (_e423 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e431));
            let _e438 = sheet_1;
            let _e444 = col;
            let _e447 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e438.z * 0.14f))), _e444, vec3(smoothstep(0.012f, 0.036f, _e447)));
        }
    }
    let _e451 = col;
    return _e451;
}

fn methaneClouds(uv_20: vec2<f32>, sheet_2: vec4<f32>, bands_3: f32) -> vec3<f32> {
    var uv_21: vec2<f32>;
    var sheet_3: vec4<f32>;
    var bands_4: f32;
    var t_7: f32;
    var h_3: f32;
    var a_14: f32;
    var pale: bool;
    var local_25: f32;
    var current_1: f32;
    var rows: f32;
    var streaks: f32;
    var veil: f32;
    var cap: f32;
    var paint: vec3<f32>;
    var squall_1: f32;
    var paint_1: vec3<f32>;
    var p_21: vec2<f32>;
    var q_5: vec2<f32>;
    var dark_1: f32;
    var eddy_1: f32;
    var eye_1: f32;
    var companion_1: f32;
    var lee: vec2<f32>;
    var band: f32;
    var tail_1: f32;
    var cloud_3: f32;
    var shadow: f32;
    var high: vec2<f32>;
    var thread: f32;

    uv_21 = uv_20;
    sheet_3 = sheet_2;
    bands_4 = bands_3;
    let _e142 = weatherTime;
    t_7 = (_e142 / dayLength);
    let _e145 = sheet_3;
    h_3 = _e145.x;
    let _e148 = h_3;
    a_14 = abs(_e148);
    let _e151 = giantType;
    pale = (_e151 == 2i);
    let _e155 = pale;
    if _e155 {
        local_25 = -58f;
    } else {
        local_25 = -153f;
    }
    let _e161 = local_25;
    let _e162 = t_7;
    let _e168 = radius;
    current_1 = (((_e161 * _e162) * dayLength) / (6.2831855f * _e168));
    let _e172 = sheet_3;
    let _e174 = sheet_3;
    rows = (_e172.y + (_e174.z * 0.42f));
    let _e180 = h_3;
    let _e183 = lane(_e180, 0.584f, 0.079f);
    let _e185 = h_3;
    let _e189 = lane(_e185, -0.73f, 0.095f);
    let _e193 = h_3;
    let _e196 = lane(_e193, 0.038f, 0.045f);
    let _e200 = h_3;
    let _e204 = lane(_e200, -0.38f, 0.043f);
    streaks = (((_e183 + (0.91f * _e189)) + (0.74f * _e196)) + (0.78f * _e204));
    let _e210 = sheet_3;
    let _e213 = sheet_3;
    let _e218 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e210.w + (0.39f * _e213.z))) * _e218);
    let _e221 = pale;
    if _e221 {
        {
            let _e224 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e224);
            let _e235 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e235));
            let _e239 = paint;
            let _e245 = bands_4;
            let _e248 = rows;
            paint = (_e239 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e245) + (1.91f * _e248))));
            let _e253 = paint;
            let _e258 = h_3;
            let _e261 = lane(_e258, 0.772f, 0.023f);
            paint = (_e253 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e261));
            let _e264 = paint;
            let _e269 = h_3;
            let _e272 = lane(_e269, 0.666f, 0.037f);
            let _e273 = h_3;
            let _e277 = lane(_e273, -0.394f, 0.116f);
            paint = (_e264 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e272 + _e277)));
            let _e281 = uv_21;
            let _e283 = current_1;
            let _e290 = stormOffset(_e281, vec2<f32>((0.096f + _e283), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e291 = sheet_3;
            let _e293 = plume(_e290, _e291.w);
            squall_1 = _e293;
            let _e295 = squall_1;
            let _e297 = uv_21;
            let _e300 = current_1;
            let _e308 = stormOffset(_e297, vec2<f32>((0.028f + (1.4f * _e300)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e309 = sheet_3;
            let _e311 = plume(_e308, _e309.z);
            squall_1 = (_e295 + (0.87f * _e311));
            let _e314 = paint;
            let _e320 = squall_1;
            let _e323 = veil;
            let _e326 = sat(((0.66f * _e320) + (0.42f * _e323)));
            return mix(_e314, vec3<f32>(0.942f, 1f, 1f), vec3(_e326));
        }
    }
    let _e339 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e339 * 7.3f))))));
    let _e348 = paint_1;
    let _e354 = bands_4;
    let _e357 = rows;
    paint_1 = (_e348 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e354) + (1.67f * _e357))));
    let _e362 = paint_1;
    let _e367 = h_3;
    let _e371 = lane(_e367, -0.44f, 0.076f);
    let _e372 = h_3;
    let _e375 = lane(_e372, 0.298f, 0.137f);
    paint_1 = (_e362 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e371 + _e375)));
    let _e379 = paint_1;
    let _e386 = a_14;
    paint_1 = (_e379 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e386)));
    let _e390 = uv_21;
    let _e392 = current_1;
    let _e396 = t_7;
    let _e406 = stormOffset(_e390, vec2<f32>((0.055f + _e392), (0.379f + (0.002f * sin((_e396 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e406;
    let _e408 = uv_21;
    let _e410 = current_1;
    let _e419 = stormOffset(_e408, vec2<f32>((0.183f + (_e410 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e419;
    let _e422 = p_21;
    let _e424 = p_21;
    p_21.y = (_e422.y + (_e424.x * 0.15f));
    let _e429 = p_21;
    let _e431 = q_5;
    dark_1 = min(length(_e429), length(_e431));
    let _e435 = t_7;
    let _e438 = turn((_e435 * 1.38f));
    let _e439 = p_21;
    let _e442 = ((_e438 * _e439) * 2.7f);
    let _e444 = t_7;
    let _e449 = noise3_(vec3<f32>(_e442.x, _e442.y, (0.35f * _e444)));
    eddy_1 = (_e449 - 0.5f);
    let _e456 = dark_1;
    let _e458 = rows;
    let _e462 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e456 + (0.21f * _e458)) + (0.21f * _e462))));
    let _e468 = paint_1;
    let _e474 = eddy_1;
    let _e479 = rows;
    let _e483 = eye_1;
    paint_1 = mix(_e468, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e474))) + vec3((0.062f * _e479))), vec3((_e483 * 0.89f)));
    let _e488 = p_21;
    let _e498 = sheet_3;
    let _e501 = sheet_3;
    let _e505 = plume(((_e488 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e498.w + (0.31f * _e501.z)));
    companion_1 = _e505;
    let _e507 = companion_1;
    let _e509 = p_21;
    let _e520 = sheet_3;
    let _e524 = sheet_3;
    let _e528 = plume(((_e509 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e520.z) + (0.37f * _e524.w)));
    companion_1 = (_e507 + (0.92f * _e528));
    let _e531 = companion_1;
    let _e533 = p_21;
    let _e544 = sheet_3;
    let _e547 = sheet_3;
    let _e551 = plume(((_e533 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e544.z - (0.22f * _e547.w)));
    companion_1 = (_e531 + (0.56f * _e551));
    let _e554 = companion_1;
    let _e556 = q_5;
    let _e566 = sheet_3;
    let _e568 = plume(((_e556 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e566.y);
    companion_1 = (_e554 + (0.72f * _e568));
    let _e571 = p_21;
    let _e574 = t_7;
    lee = (_e571 - vec2<f32>((0.43f + (0.061f * sin((_e574 * 2.7f)))), -0.956f));
    let _e585 = lee;
    let _e588 = lee;
    let _e592 = t_7;
    let _e600 = sheet_3;
    band = ((_e585.y + (0.161f * sin(((_e588.x * 3.1f) + (_e592 * 0.18f))))) + (0.196f * _e600.z));
    let _e605 = lee;
    let _e611 = sq(((_e605.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e611));
    let _e615 = band;
    let _e618 = lane(_e615, 0.022f, 0.068f);
    let _e620 = band;
    let _e624 = lane(_e620, -0.129f, 0.042f);
    let _e628 = band;
    let _e631 = lane(_e628, 0.202f, 0.036f);
    cloud_3 = ((_e618 + (0.58f * _e624)) + (0.45f * _e631));
    let _e635 = cloud_3;
    let _e636 = tail_1;
    let _e640 = sheet_3;
    let _e643 = sheet_3;
    cloud_3 = (_e635 * (_e636 * smoothstep(-0.28f, 0.2f, (_e640.w + (0.43f * _e643.z)))));
    let _e650 = tail_1;
    let _e651 = band;
    let _e654 = lane(_e651, 0.121f, 0.121f);
    shadow = (_e650 * _e654);
    let _e657 = uv_21;
    let _e660 = current_1;
    let _e668 = stormOffset(_e657, vec2<f32>((0.411f + (1.57f * _e660)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e668;
    let _e670 = high;
    let _e671 = sheet_3;
    let _e674 = sheet_3;
    let _e678 = plume(_e670, (_e671.w + (0.14f * _e674.z)));
    thread = _e678;
    let _e680 = thread;
    let _e682 = high;
    let _e691 = sheet_3;
    let _e693 = plume(((_e682 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e691.z);
    thread = (_e680 + (0.42f * _e693));
    let _e696 = paint_1;
    let _e699 = shadow;
    let _e703 = veil;
    paint_1 = (_e696 * ((1f - (0.206f * _e699)) - (0.124f * _e703)));
    let _e707 = paint_1;
    let _e713 = companion_1;
    let _e716 = veil;
    let _e720 = cloud_3;
    let _e724 = thread;
    let _e727 = sat(((((0.89f * _e713) + (0.66f * _e716)) + (0.74f * _e720)) + (0.89f * _e724)));
    return mix(_e707, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e727));
}

fn youngClouds(sheet_4: vec4<f32>, bands_5: f32, mu: f32) -> vec3<f32> {
    var sheet_5: vec4<f32>;
    var bands_6: f32;
    var mu_1: f32;
    var k_2: f32;
    var pattern: f32;
    var bright: f32;
    var dark_2: vec3<f32> = vec3<f32>(0.133f, 0.118f, 0.165f);
    var high_1: vec3<f32> = vec3<f32>(0.652f, 0.571f, 0.499f);
    var dust: vec3<f32>;
    var day: f32;
    var heat: f32;

    sheet_5 = sheet_4;
    bands_6 = bands_5;
    mu_1 = mu;
    let _e142 = giantType;
    k_2 = (f32(_e142) - 4f);
    let _e148 = sheet_5;
    let _e154 = sheet_5;
    let _e159 = bands_6;
    let _e163 = sheet_5;
    let _e166 = k_2;
    let _e169 = k_2;
    pattern = ((((0.48f + (_e148.y * 0.63f)) + (0.15f * _e154.z)) + (0.32f * _e159)) + (0.172f * sin(((_e163.x * (12f + _e166)) + _e169))));
    let _e177 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e177);
    let _e190 = giantType;
    if (_e190 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e201 = giantType;
    if (_e201 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e212 = giantType;
    if (_e212 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e223 = dark_2;
    let _e224 = high_1;
    let _e225 = bright;
    dust = mix(_e223, _e224, vec3(_e225));
    let _e229 = dust;
    let _e236 = pattern;
    let _e237 = sheet_5;
    dust = (_e229 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e236 + (_e237.w * 0.36f)))));
    let _e245 = giantType;
    if (_e245 == 4i) {
        {
            let _e251 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e251);
            let _e256 = day;
            let _e260 = sheet_5;
            let _e265 = bands_6;
            heat = (((0.28f + (0.63f * _e256)) + (0.39f * _e260.y)) + (0.12f * _e265));
            let _e277 = heat;
            let _e278 = sat(_e277);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e278));
            let _e281 = dust;
            let _e288 = heat;
            let _e289 = sheet_5;
            dust = (_e281 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e288 + (_e289.w * 0.16f)))));
            let _e297 = dust;
            let _e303 = bright;
            let _e309 = day;
            dust = mix(_e297, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e303))), vec3((0.54f * (1f - _e309))));
        }
    }
    let _e314 = dust;
    return _e314;
}

fn surveyDeck(uv_22: vec2<f32>, sheet_6: vec4<f32>, bands_7: f32) -> vec3<f32> {
    var uv_23: vec2<f32>;
    var sheet_7: vec4<f32>;
    var bands_8: f32;
    var ice_1: bool;
    var dye: vec3<f32>;
    var lat_6: f32;
    var seed_1: f32;
    var pattern_1: f32;
    var local_26: vec3<f32>;
    var deep: vec3<f32>;
    var local_27: f32;
    var high_2: vec3<f32>;
    var paint_2: vec3<f32>;
    var hemisphere: f32;
    var axes_4: vec2<f32>;
    var p_22: vec2<f32>;
    var timeDays: f32;
    var phase_3: f32;
    var q_6: vec2<f32>;
    var curl_2: vec2<f32>;
    var r_8: f32;
    var s_3: f32;
    var flow_1: vec2<f32>;
    var eddy_2: vec2<f32>;
    var channels: vec2<f32>;
    var rolls_2: f32;
    var haze: f32;
    var local_28: vec3<f32>;
    var core_1: vec3<f32>;
    var eye_2: vec3<f32>;
    var crown: f32;
    var bright_1: vec3<f32>;
    var spin_1: f32;
    var tail_2: f32;

    uv_23 = uv_22;
    sheet_7 = sheet_6;
    bands_8 = bands_7;
    let _e142 = giantType;
    ice_1 = (_e142 == 3i);
    let _e146 = tint;
    dye = sqrt(_e146);
    let _e149 = sheet_7;
    lat_6 = _e149.x;
    let _e152 = mwStorm;
    seed_1 = fract((_e152.z * 411.61f));
    let _e160 = bands_8;
    let _e164 = sheet_7;
    let _e169 = sheet_7;
    let _e174 = lat_6;
    let _e176 = seed_1;
    let _e181 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e160)) + (0.65f * _e164.y)) + (0.21f * _e169.z)) + (0.134f * sin(((_e174 * (14f + (_e176 * 8f))) + (_e181 * 27f)))));
    let _e189 = ice_1;
    if _e189 {
        let _e194 = dye;
        let _e200 = seed_1;
        local_26 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e194 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e200));
    } else {
        let _e207 = dye;
        let _e213 = seed_1;
        local_26 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e207 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e213));
    }
    let _e217 = local_26;
    deep = _e217;
    let _e219 = dye;
    let _e222 = ice_1;
    if _e222 {
        local_27 = 0.21f;
    } else {
        local_27 = 0.35f;
    }
    let _e226 = local_27;
    high_2 = mix(_e219, vec3(1f), vec3(_e226));
    let _e230 = deep;
    let _e231 = high_2;
    let _e235 = pattern_1;
    paint_2 = mix(_e230, _e231, vec3(smoothstep(-0.19f, 1.08f, _e235)));
    let _e240 = paint_2;
    let _e247 = pattern_1;
    let _e249 = sheet_7;
    paint_2 = (_e240 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e247 + (0.35f * _e249.w)))));
    let _e256 = mwStorm;
    hemisphere = sign((_e256.y - 0.5f));
    let _e262 = mwStorm;
    let _e267 = seed_1;
    axes_4 = (_e262.z * vec2<f32>(1f, (1.16f + (0.42f * _e267))));
    let _e273 = uv_23;
    let _e274 = mwStorm;
    let _e276 = axes_4;
    let _e277 = stormOffset(_e273, _e274.xy, _e276);
    p_22 = _e277;
    let _e280 = p_22;
    let _e282 = hemisphere;
    p_22.y = (_e280.y * _e282);
    let _e284 = weatherTime;
    timeDays = (_e284 / dayLength);
    let _e287 = p_22;
    let _e292 = p_22;
    if ((abs(_e287.x) < 4.4f) && (abs(_e292.y) < 3.7f)) {
        {
            let _e298 = timeDays;
            let _e300 = seed_1;
            phase_3 = (_e298 * (1.13f + (_e300 * 0.78f)));
            let _e306 = p_22;
            q_6 = ((_e306 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e316 = p_22;
            let _e318 = (_e316 * 2.35f);
            let _e320 = timeDays;
            let _e325 = turbulentPair(vec3<f32>(_e318.x, _e318.y, (0.27f * _e320)));
            curl_2 = _e325;
            let _e327 = p_22;
            let _e329 = curl_2;
            r_8 = length((_e327 + (0.11f * _e329)));
            let _e334 = q_6;
            let _e336 = curl_2;
            s_3 = length((_e334 - (0.19f * _e336)));
            let _e341 = phase_3;
            let _e343 = r_8;
            let _e346 = turn((_e341 + (0.98f * _e343)));
            let _e347 = p_22;
            flow_1 = (_e346 * _e347);
            let _e350 = phase_3;
            let _e355 = s_3;
            let _e358 = turn(((-(_e350) * 1.57f) - (1.42f * _e355)));
            let _e359 = q_6;
            eddy_2 = (_e358 * _e359);
            let _e362 = flow_1;
            let _e364 = (_e362 * 5.2f);
            let _e366 = timeDays;
            let _e372 = curl_2;
            let _e373 = (1.3f * _e372);
            let _e374 = seed_1;
            let _e379 = turbulentPair((vec3<f32>(_e364.x, _e364.y, (0.43f * _e366)) + vec3<f32>(_e373.x, _e373.y, _e374)));
            channels = _e379;
            let _e381 = channels;
            let _e384 = flow_1;
            let _e386 = (_e384 * 16.3f);
            let _e388 = channels;
            let _e394 = turbulentPair(vec3<f32>(_e386.x, _e386.y, (1.7f * _e388.y)));
            rolls_2 = (_e381.x + (0.42f * _e394.y));
            let _e401 = sheet_7;
            let _e406 = rolls_2;
            haze = ((0.61f + (0.21f * _e401.w)) + (0.53f * _e406));
            let _e410 = ice_1;
            if _e410 {
                let _e411 = deep;
                local_28 = (_e411 * 0.61f);
            } else {
                let _e414 = deep;
                let _e423 = seed_1;
                local_28 = mix((_e414 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e423))));
            }
            let _e429 = local_28;
            core_1 = _e429;
            let _e431 = core_1;
            let _e432 = high_2;
            let _e435 = rolls_2;
            let _e440 = r_8;
            let _e442 = rolls_2;
            eye_2 = mix(_e431, _e432, vec3(((0.23f + (0.24f * _e435)) + (0.12f * sin(((18f * _e440) + (_e442 * 3.4f)))))));
            let _e452 = r_8;
            let _e455 = rolls_2;
            let _e459 = lane(_e452, (0.91f + (0.045f * _e455)), 0.164f);
            let _e461 = r_8;
            let _e464 = sheet_7;
            let _e469 = lane(_e461, (1.23f + (0.052f * _e464.w)), 0.094f);
            crown = (_e459 + (0.54f * _e469));
            let _e473 = paint_2;
            let _e474 = eye_2;
            let _e478 = r_8;
            let _e480 = rolls_2;
            paint_2 = mix(_e473, _e474, vec3((1f - smoothstep(0.69f, 1.1f, (_e478 + (0.079f * _e480))))));
            let _e487 = high_2;
            bright_1 = mix(_e487, vec3(1f), vec3(0.73f));
            let _e494 = paint_2;
            let _e495 = bright_1;
            let _e496 = crown;
            let _e497 = haze;
            let _e500 = r_8;
            let _e503 = lane(_e500, 0.43f, 0.09f);
            let _e506 = sat(((_e496 * _e497) + (0.21f * _e503)));
            paint_2 = mix(_e494, _e495, vec3(_e506));
            let _e509 = eddy_2;
            let _e511 = (_e509 * 5.4f);
            let _e513 = timeDays;
            let _e518 = turbulentPair(vec3<f32>(_e511.x, _e511.y, (0.39f * _e513)));
            spin_1 = _e518.x;
            let _e521 = paint_2;
            let _e522 = deep;
            let _e527 = s_3;
            let _e529 = spin_1;
            paint_2 = mix(_e521, _e522, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e527 + (0.16f * _e529)))))));
            let _e537 = paint_2;
            let _e538 = bright_1;
            let _e541 = spin_1;
            let _e544 = s_3;
            let _e547 = spin_1;
            let _e551 = lane(_e544, (0.91f + (0.09f * _e547)), 0.23f);
            let _e553 = sat(((0.78f + (0.72f * _e541)) * _e551));
            paint_2 = mix(_e537, _e538, vec3(_e553));
            let _e556 = p_22;
            let _e562 = sq(((_e556.x - 1.52f) * 0.64f));
            let _e565 = p_22;
            let _e570 = curl_2;
            let _e575 = p_22;
            let _e580 = lane(_e565.y, ((-0.92f + (0.19f * _e570.y)) + (0.14f * _e575.x)), 0.13f);
            tail_2 = (exp(-(_e562)) * _e580);
            let _e583 = paint_2;
            let _e584 = bright_1;
            let _e585 = tail_2;
            let _e587 = sheet_7;
            let _e590 = sat((0.63f + _e587.w));
            paint_2 = mix(_e583, _e584, vec3((_e585 * _e590)));
        }
    }
    let _e594 = paint_2;
    return _e594;
}

fn giantDeck(uv_24: vec2<f32>, sheet_8: vec4<f32>, mu_2: f32) -> vec3<f32> {
    var uv_25: vec2<f32>;
    var sheet_9: vec4<f32>;
    var mu_3: f32;
    var h_4: f32;
    var rows_1: f32;
    var band_1: f32;
    var clouds: vec3<f32>;
    var jet_1: f32;
    var band_2: f32;
    var gold: vec3<f32>;
    var f_3: f32;
    var ice_2: vec3<f32>;
    var brass: f32;
    var a_15: f32;
    var b_2: f32;

    uv_25 = uv_24;
    sheet_9 = sheet_8;
    mu_3 = mu_2;
    let _e142 = sheet_9;
    h_4 = _e142.x;
    let _e145 = h_4;
    let _e151 = h_4;
    let _e160 = h_4;
    let _e167 = h_4;
    rows_1 = ((((sin((_e145 * 23f)) * 0.31f) + (sin(((_e151 * 43f) + 0.7f)) * 0.221f)) + (sin((_e160 * 98f)) * 0.16f)) + (sin(((_e167 * 166f) + 0.9f)) * 0.091f));
    let _e177 = rows_1;
    let _e180 = h_4;
    let _e185 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e180 * 0.26f)), 0f);
    rows_1 = (_e177 + (0.37f * (_e185.z - 0.5f)));
    let _e191 = rows_1;
    let _e194 = h_4;
    let _e199 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e194 * 0.75f)), 0f);
    rows_1 = (_e191 + (0.18f * (_e199.y - 0.5f)));
    let _e205 = mwStorm;
    if (_e205.z > 0f) {
        let _e209 = uv_25;
        let _e210 = sheet_9;
        let _e211 = rows_1;
        let _e212 = surveyDeck(_e209, _e210, _e211);
        return _e212;
    }
    let _e213 = giantType;
    if (_e213 == 1i) {
        let _e216 = uv_25;
        let _e217 = sheet_9;
        let _e218 = rows_1;
        let _e219 = saturnClouds(_e216, _e217, _e218);
        return _e219;
    }
    let _e220 = giantType;
    let _e223 = giantType;
    if ((_e220 == 2i) || (_e223 == 3i)) {
        let _e227 = uv_25;
        let _e228 = sheet_9;
        let _e229 = rows_1;
        let _e230 = methaneClouds(_e227, _e228, _e229);
        return _e230;
    }
    let _e231 = giantType;
    if (_e231 == 10i) {
        {
            let _e236 = h_4;
            let _e243 = rows_1;
            let _e247 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e236 * 7.9f)))) + (0.32f * _e243)) + (0.61f * _e247.y));
            let _e262 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e262)));
            let _e267 = h_4;
            let _e270 = lane(_e267, 0.21f, 0.066f);
            let _e271 = h_4;
            let _e275 = lane(_e271, -0.38f, 0.13f);
            let _e277 = h_4;
            let _e280 = lane(_e277, 0.68f, 0.16f);
            jet_1 = ((_e270 + _e275) + _e280);
            let _e283 = clouds;
            let _e290 = band_1;
            let _e292 = sheet_9;
            let _e299 = jet_1;
            return mix(_e283, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e290 + (0.42f * _e292.w))) * (0.28f + (0.62f * _e299)))));
        }
    }
    let _e305 = giantType;
    if (_e305 == 11i) {
        {
            let _e310 = rows_1;
            let _e314 = sheet_9;
            let _e319 = sheet_9;
            let _e324 = h_4;
            band_2 = ((((0.57f + (0.47f * _e310)) + (0.49f * _e314.y)) + (0.19f * _e319.z)) + (0.093f * cos((_e324 * 16f))));
            let _e341 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e341)));
            let _e346 = gold;
            let _e353 = band_2;
            let _e355 = sheet_9;
            return mix(_e346, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e353 + (0.26f * _e355.w))) * 0.793f)));
        }
    }
    let _e364 = giantType;
    if (_e364 == 9i) {
        {
            let _e368 = rows_1;
            let _e373 = sheet_9;
            let _e378 = sheet_9;
            f_3 = (((0.484f + (_e368 * 0.41f)) + (0.43f * _e373.y)) + (0.11f * _e378.z));
            let _e393 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e393)));
            let _e398 = ice_2;
            let _e405 = f_3;
            ice_2 = mix(_e398, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e405)));
            let _e411 = h_4;
            let _e415 = sheet_9;
            let _e423 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e411 * 13f) + (0.53f * _e415.w)))) * smoothstep(0.06f, 0.68f, abs(_e423)));
            let _e428 = ice_2;
            let _e435 = f_3;
            let _e440 = brass;
            return mix(_e428, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e435))), vec3((0.62f * _e440)));
        }
    }
    let _e444 = giantType;
    if (_e444 == 0i) {
        {
            let _e447 = h_4;
            a_15 = abs(_e447);
            let _e450 = a_15;
            let _e453 = lane(_e450, 0.22f, 0.077f);
            let _e455 = a_15;
            let _e458 = lane(_e455, 0.49f, 0.088f);
            let _e462 = a_15;
            let _e465 = lane(_e462, 0.81f, 0.053f);
            b_2 = ((_e453 + (0.69f * _e458)) + (0.49f * _e465));
            let _e478 = b_2;
            let _e483 = rows_1;
            let _e486 = sheet_9;
            let _e491 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e478))) + vec3((((0.14f * _e483) + (0.24f * _e486.y)) + (0.11f * _e491.z))));
        }
    }
    let _e497 = sheet_9;
    let _e498 = rows_1;
    let _e499 = mu_3;
    let _e500 = youngClouds(_e497, _e498, _e499);
    return _e500;
}

fn cloudDetail(p_23: vec2<f32>, scale_5: f32, gradient_8: mat2x2<f32>) -> f32 {
    var p_24: vec2<f32>;
    var scale_6: f32;
    var gradient_9: mat2x2<f32>;
    var frequency: vec2<f32> = vec2<f32>(0.0006f, 0.0003f);
    var shape: vec2<f32> = vec2<f32>(1f, 0.52f);
    var lod: f32;
    var warp: vec2<f32>;

    p_24 = p_23;
    scale_6 = scale_5;
    gradient_9 = gradient_8;
    let _e151 = scale_6;
    let _e152 = frequency;
    let _e156 = gradient_9;
    let _e157 = noisePixels(((_e151 * _e152) * 256f), _e156);
    lod = log2(max(1f, _e157));
    let _e161 = p_24;
    let _e162 = frequency;
    let _e164 = lod;
    let _e165 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e161 * _e162), _e164);
    warp = _e165.yz;
    let _e168 = p_24;
    let _e169 = shape;
    let _e172 = warp;
    let _e175 = scale_6;
    let _e176 = shape;
    let _e178 = gradient_9;
    let _e179 = fbm(((_e168 * _e169) + (4f * _e172)), (_e175 * _e176), _e178);
    return _e179;
}

fn tile(uv_26: vec2<f32>, gradient_10: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_27 = uv_26;
    gradient_11 = gradient_10;
    let _e141 = tileWeight;
    let _e144 = tileBody;
    if ((_e141 <= 0.001f) || (_e144 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e150 = uv_27;
    let _e151 = tileOrigin;
    p_25 = (_e150 - _e151);
    let _e155 = p_25;
    p_25.x = fract(_e155.x);
    let _e158 = p_25;
    p_25 = (_e158 * vec2<f32>(6f, 3f));
    let _e163 = tileWeight;
    let _e167 = p_25;
    let _e172 = p_25;
    (*strength) = (_e163 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e167.x - 0.5f)), abs((_e172.y - 0.5f))))));
    let _e183 = gradient_11[0];
    let _e187 = (_e183 * vec2<f32>(6f, 3f));
    let _e190 = gradient_11[1];
    let _e194 = (_e190 * vec2<f32>(6f, 3f));
    gradient_11 = mat2x2<f32>(vec2<f32>(_e187.x, _e187.y), vec2<f32>(_e194.x, _e194.y));
    let _e202 = p_25;
    let _e203 = gradient_11;
    let _e204 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e202, _e203);
    tex = _e204;
    let _e207 = tex;
    let _e213 = sat(((_e207.w - 0.156863f) * 1.187f));
    tex.w = _e213;
    let _e214 = tex;
    return _e214;
}

fn rawCloud(p_26: vec2<f32>, gradient_12: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_13: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_13 = gradient_12;
    let _e141 = p_27;
    let _e142 = gradient_13;
    let _e145 = tile(_e141, _e142, (&w_2));
    detailMap = _e145;
    let _e147 = p_27;
    let _e148 = gradient_13;
    let _e149 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e147, _e148);
    let _e151 = detailMap;
    let _e153 = w_2;
    return mix(_e149.x, _e151.w, _e153);
}

fn cloud_4(p_28: vec2<f32>, gradient_14: mat2x2<f32>) -> f32 {
    var p_29: vec2<f32>;
    var gradient_15: mat2x2<f32>;
    var alpha: f32;
    var close: f32;
    var scale_7: vec2<f32> = vec2<f32>(7823f, 3947f);
    var q_7: vec2<f32>;
    var pixels_3: f32;
    var cell_1: f32;
    var tuft_1: f32;
    var ripple: f32;
    var f_4: f32;
    var cumulus: f32;
    var cells: f32;
    var d_3: f32;

    p_29 = p_28;
    gradient_15 = gradient_14;
    let _e140 = p_29;
    let _e141 = gradient_15;
    let _e142 = rawCloud(_e140, _e141);
    alpha = _e142;
    let _e144 = detail_1;
    if !(_e144) {
        {
            let _e149 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e149));
            let _e153 = close;
            if (_e153 < 0.005f) {
                let _e156 = alpha;
                return _e156;
            }
            let _e161 = p_29;
            let _e162 = scale_7;
            q_7 = (_e161 * _e162);
            let _e165 = scale_7;
            let _e166 = gradient_15;
            let _e167 = noisePixels(_e165, _e166);
            pixels_3 = _e167;
            let _e169 = q_7;
            let _e170 = pixels_3;
            let _e171 = noise(_e169, _e170);
            cell_1 = _e171;
            let _e173 = q_7;
            let _e176 = cell_1;
            let _e181 = pixels_3;
            let _e184 = noise(((_e173 * 4.3f) + vec2((_e176 * 0.71f))), (_e181 * 4.3f));
            tuft_1 = _e184;
            let _e186 = q_7;
            let _e189 = tuft_1;
            let _e194 = pixels_3;
            let _e197 = noise(((_e186 * 13.9f) + vec2((_e189 * 1.6f))), (_e194 * 13.9f));
            ripple = _e197;
            let _e199 = alpha;
            let _e201 = cell_1;
            let _e204 = tuft_1;
            let _e208 = ripple;
            let _e213 = close;
            let _e217 = alpha;
            let _e221 = sat((_e199 + ((((((0.49f * _e201) + (0.35f * _e204)) + (0.25f * _e208)) - 0.53f) * _e213) * smoothstep(0f, 0.28f, _e217))));
            return _e221;
        }
    }
    let _e222 = p_29;
    let _e226 = gradient_15;
    let _e227 = cloudDetail((_e222 * 26400f), 26400f, _e226);
    f_4 = _e227;
    let _e229 = p_29;
    let _e232 = f_4;
    let _e238 = gradient_15;
    let _e239 = cloudDetail(((_e229 * 78200f) + vec2((_e232 * 1.6f))), 78200f, _e238);
    cumulus = _e239;
    let _e241 = p_29;
    let _e244 = f_4;
    let _e250 = gradient_15;
    let _e251 = cloudDetail(((_e241 * 8700f) + vec2((_e244 * 1.4f))), 8700f, _e250);
    cells = _e251;
    let _e253 = f_4;
    let _e258 = cumulus;
    let _e264 = cells;
    d_3 = ((((_e253 - 0.5f) * 0.81f) + ((_e258 - 0.52f) * 0.69f)) + ((_e264 - 0.44f) * 0.63f));
    let _e271 = alpha;
    let _e272 = d_3;
    let _e275 = alpha;
    let _e283 = alpha;
    let _e290 = cumulus;
    let _e295 = cells;
    let _e299 = sat(((_e271 + ((_e272 * min(1f, (0.51f + (_e275 * 2f)))) * smoothstep(0.004f, 0.19f, _e283))) + ((0.17f * smoothstep(0.64f, 0.81f, _e290)) * smoothstep(0.4f, 0.69f, _e295))));
    return _e299;
}

fn layerDist(dir_3: vec3<f32>, shell: f32) -> f32 {
    var dir_4: vec3<f32>;
    var shell_1: f32;
    var q_8: f32;
    var a_16: f32;
    var k_3: f32;
    var disc: f32;
    var r_9: f32;
    var local_29: f32;

    dir_4 = dir_3;
    shell_1 = shell;
    let _e140 = eye_3;
    let _e141 = dir_4;
    q_8 = dot(_e140, _e141);
    let _e144 = dir_4;
    let _e145 = dir_4;
    a_16 = dot(_e144, _e145);
    let _e148 = c_3;
    let _e149 = shell_1;
    let _e151 = shell_1;
    k_3 = (_e148 - (_e149 * (2f + _e151)));
    let _e156 = k_3;
    let _e159 = q_8;
    if ((_e156 >= 0f) && (_e159 >= 0f)) {
        return -1f;
    }
    let _e165 = q_8;
    let _e166 = q_8;
    let _e168 = a_16;
    let _e169 = k_3;
    disc = ((_e165 * _e166) - (_e168 * _e169));
    let _e173 = disc;
    if (_e173 <= 0f) {
        return -1f;
    }
    let _e178 = disc;
    r_9 = sqrt(_e178);
    let _e181 = k_3;
    if (_e181 < 0f) {
        let _e184 = q_8;
        let _e186 = r_9;
        let _e188 = a_16;
        local_29 = ((-(_e184) + _e186) / _e188);
    } else {
        let _e190 = k_3;
        let _e191 = q_8;
        let _e193 = r_9;
        local_29 = (_e190 / (-(_e191) + _e193));
    }
    let _e197 = local_29;
    return _e197;
}

fn avenue(p_30: vec2<f32>, width_3: f32, footprint_2: vec2<f32>) -> f32 {
    var p_31: vec2<f32>;
    var width_4: f32;
    var footprint_3: vec2<f32>;
    var w_3: vec2<f32>;
    var lamp_2: vec2<f32>;

    p_31 = p_30;
    width_4 = width_3;
    footprint_3 = footprint_2;
    let _e142 = width_4;
    let _e147 = footprint_3;
    w_3 = (vec2(_e142) + min(vec2(0.48f), (0.65f * _e147)));
    let _e155 = w_3;
    let _e156 = p_31;
    let _e165 = width_4;
    let _e167 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e155, abs((fract(_e156) - vec2(0.5f))))) * _e165) / _e167);
    let _e170 = lamp_2;
    let _e172 = lamp_2;
    return max(_e170.x, _e172.y);
}

fn nightDistrict(uv_28: vec2<f32>, p_32: vec3<f32>, distanceKm: f32, radiance: vec3<f32>, gradient_16: mat2x2<f32>) -> vec3<f32> {
    var uv_29: vec2<f32>;
    var p_33: vec3<f32>;
    var distanceKm_1: f32;
    var radiance_1: vec3<f32>;
    var gradient_17: mat2x2<f32>;
    var xy: vec2<f32>;
    var local_30: vec2<f32>;
    var river: bool;
    var coarse: vec2<f32>;
    var zone: vec2<f32>;
    var q_9: vec2<f32>;
    var pixel_3: vec2<f32>;
    var block: f32;
    var ring: f32;
    var trunk: f32;
    var bypass: f32;
    var spread: f32;
    var belt_2: f32;
    var detail: f32;
    var housing: f32;
    var busy: f32;
    var regional: f32;
    var density_3: f32;
    var band_3: f32;
    var lights: vec3<f32>;

    uv_29 = uv_28;
    p_33 = p_32;
    distanceKm_1 = distanceKm;
    radiance_1 = radiance;
    gradient_17 = gradient_16;
    let _e146 = uv_29;
    xy = ((_e146 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e156 = p_33;
    let _e159 = flatten;
    let _e164 = earthNormal((_e156 * vec3<f32>(1f, (1f / _e159), 1f)));
    let _e165 = uvmap(_e164);
    local_30 = (_e165 - vec2<f32>(0.83741665f, 0.6735f));
    let _e171 = local_30;
    local_30 = (_e171 * vec2<f32>(34280f, -20015f));
    let _e177 = local_30;
    let _e178 = local_30;
    river = (dot(_e177, _e178) < 1230f);
    let _e183 = river;
    if _e183 {
        let _e184 = local_30;
        xy = _e184;
    }
    let _e185 = xy;
    let _e189 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e185 * 0.00121f), 0f);
    coarse = _e189.yz;
    let _e192 = xy;
    let _e196 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e192 * 0.00564f), 0f);
    zone = _e196.xw;
    let _e199 = xy;
    let _e204 = xy;
    let _e209 = coarse;
    let _e216 = zone;
    q_9 = ((_e199 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e204)))) * (_e209 - vec2(0.5f)))) + (0.22f * (_e216 - vec2(0.5f))));
    let _e223 = gradient_17;
    let _e224 = uvFootprint(_e223);
    pixel_3 = (_e224 * vec2<f32>(34280f, 20015f));
    let _e230 = q_9;
    let _e236 = pixel_3;
    let _e241 = avenue((_e230 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e236 / vec2<f32>(0.112f, 0.098f)));
    block = _e241;
    let _e243 = q_9;
    let _e253 = pixel_3;
    let _e258 = avenue(((_e243 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e253 / vec2<f32>(0.467f, 0.49f)));
    ring = _e258;
    let _e268 = q_9;
    let _e270 = zone;
    let _e286 = pixel_3;
    let _e292 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e268 + (0.41f * _e270))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e286) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e292;
    let _e294 = q_9;
    let _e296 = coarse;
    let _e300 = zone;
    let _e308 = pixel_3;
    let _e313 = avenue((((_e294 + (0.73f * _e296)) + (0.65f * _e300)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e308 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e313;
    let _e318 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e318));
    let _e322 = xy;
    let _e326 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e322 * 0.00041f), 0f);
    belt_2 = _e326.x;
    let _e329 = xy;
    let _e333 = distanceKm_1;
    let _e339 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e329 * 0.046f), log2(clamp((0.03f * _e333), 1f, 16f)));
    detail = _e339.x;
    let _e344 = detail;
    let _e348 = block;
    let _e352 = ring;
    let _e356 = trunk;
    let _e360 = bypass;
    housing = (((((0.075f + (0.12f * _e344)) + (0.37f * _e348)) + (0.58f * _e352)) + (0.73f * _e356)) + (0.79f * _e360));
    let _e367 = zone;
    let _e371 = coarse;
    let _e376 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e367.x) + (0.51f * _e371.y)) + (0.13f * _e376)));
    let _e383 = coarse;
    let _e388 = belt_2;
    let _e392 = detail;
    regional = (((0.29f + (0.58f * _e383.x)) + (0.22f * _e388)) + (0.113f * _e392));
    let _e396 = regional;
    let _e399 = busy;
    let _e402 = housing;
    let _e404 = spread;
    density_3 = mix(_e396, ((0.25f + (0.83f * _e399)) * _e402), _e404);
    let _e407 = river;
    if _e407 {
        {
            let _e408 = q_9;
            let _e414 = xy;
            let _e419 = coarse;
            band_3 = abs(((_e408.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e414)) * 2.35f) * (_e419.x - 0.5f))));
            let _e427 = density_3;
            let _e432 = band_3;
            density_3 = (_e427 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e432)));
        }
    }
    let _e446 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e446.y)));
    let _e452 = radiance_1;
    let _e453 = lights;
    let _e455 = density_3;
    let _e459 = spread;
    return (((_e452 * _e453) * _e455) * (1.16f + (0.86f * _e459)));
}

fn earth(dir_5: vec3<f32>, p_34: vec3<f32>, n_3: vec3<f32>, uv_30: vec2<f32>, dist: f32, mu_4: f32) -> vec3<f32> {
    var dir_6: vec3<f32>;
    var p_35: vec3<f32>;
    var n_4: vec3<f32>;
    var uv_31: vec2<f32>;
    var dist_1: f32;
    var mu_5: f32;
    var surfaceKm: f32;
    var surfaceGradient: mat2x2<f32>;
    var cloudGradient: mat2x2<f32>;
    var L: vec3<f32>;
    var daylight: f32;
    var dusk: f32;
    var land: vec3<f32>;
    var w_4: f32;
    var detailMap_1: vec4<f32>;
    var mask: vec2<f32>;
    var water: f32;
    var coast: f32;
    var transition: f32;
    var night: vec3<f32>;
    var ambient: vec3<f32> = vec3<f32>(0.008f, 0.015f, 0.029f);
    var base: vec3<f32>;
    var deep_1: vec3<f32>;
    var f_5: f32;
    var distanceKm_2: f32;
    var near: f32;
    var blendWeather: f32;
    var age_7: vec2<f32>;
    var cloudShadow: f32 = 0f;
    var cover: f32 = 0f;
    var cloudNormal: vec3<f32>;
    var uvC: vec2<f32>;
    var uvB: vec2<f32>;
    var tropical: vec4<f32> = vec4(0f);
    var other: f32;
    var cloudT: f32;
    var spot: vec3<f32>;
    var footprintKm_2: f32;
    var pc: vec2<f32>;
    var shadow_1: vec2<f32>;
    var local_31: f32;
    var timeA: f32;
    var shA: vec2<f32>;
    var shade_1: f32;
    var local_32: f32;
    var timeB: f32;
    var highT: f32;
    var top: vec2<f32>;
    var high_3: vec2<f32>;
    var cirrus: f32;
    var thinShade: f32;
    var local_33: f32;
    var highB: vec2<f32>;
    var core_2: vec3<f32>;
    var dark_3: vec4<f32>;
    var weatherDetail: f32;
    var advected: vec3<f32>;
    var veil_1: f32;
    var shadowField: vec3<f32>;
    var sunColor: vec3<f32>;
    var h_5: vec3<f32>;
    var spec: f32;
    var chop: f32;
    var surface: vec3<f32>;
    var cloudSun: f32;
    var ld: vec2<f32>;
    var ahead: f32;
    var shading: f32;
    var clouds_1: vec3<f32>;
    var density_4: f32;
    var horizon: f32;
    var airMass: f32;
    var skyAmount: f32;
    var scatter: vec3<f32>;
    var terminator: f32;

    dir_6 = dir_5;
    p_35 = p_34;
    n_4 = n_3;
    uv_31 = uv_30;
    dist_1 = dist;
    mu_5 = mu_4;
    let _e149 = dir_6;
    let _e150 = p_35;
    let _e151 = dist_1;
    let _e153 = flatten;
    let _e158 = earthFootprint(_e149, _e150, _e151, vec3<f32>(1f, _e153, 1f), (&surfaceKm));
    surfaceGradient = _e158;
    let _e160 = surfaceGradient;
    cloudGradient = _e160;
    let _e162 = light;
    L = _e162;
    let _e167 = mu_5;
    let _e169 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e167) * _e169);
    let _e176 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e176));
    let _e180 = uv_31;
    let _e181 = surfaceGradient;
    let _e182 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e180, _e181);
    land = _e182.xyz;
    let _e186 = uv_31;
    let _e187 = surfaceGradient;
    let _e190 = tile(_e186, _e187, (&w_4));
    detailMap_1 = _e190;
    let _e192 = land;
    let _e193 = detailMap_1;
    let _e195 = w_4;
    land = mix(_e192, _e193.xyz, vec3(_e195));
    let _e198 = uv_31;
    let _e199 = surfaceGradient;
    let _e200 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e198, _e199);
    mask = _e200.xy;
    let _e205 = mask;
    water = smoothstep(0.26f, 0.8f, _e205.x);
    let _e211 = land;
    let _e213 = land;
    let _e220 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e211.z - _e213.y)) * (1f - smoothstep(0.11f, 0.29f, _e220.x)));
    let _e229 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e229.x - 0.5f))));
    let _e237 = water;
    let _e238 = coast;
    let _e239 = w_4;
    let _e242 = transition;
    water = mix(_e237, _e238, ((_e239 * 0.41f) * _e242));
    let _e245 = land;
    let _e250 = water;
    let _e254 = land;
    land = mix(_e245, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e250 * (1f - smoothstep(0.05f, 0.13f, _e254.y))) * 0.83f)));
    let _e267 = mask;
    let _e270 = earthPow(_e267.y, 0.85f);
    let _e274 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * _e270) * 2.1f) * _e274);
    let _e282 = land;
    base = (_e282 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e293 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e293 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e301 = deep_1;
    let _e306 = uv_31;
    let _e314 = surfaceGradient;
    let _e315 = fbm((_e306 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e314);
    deep_1 = (_e301 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e315 - 0.5f)));
    let _e320 = base;
    let _e321 = deep_1;
    let _e322 = water;
    base = mix(_e320, _e321, vec3(_e322));
    let _e326 = n_4;
    let _e327 = dir_6;
    let _e330 = sat((1f + dot(_e326, _e327)));
    f_5 = _e330;
    let _e333 = dist_1;
    let _e334 = radius;
    distanceKm_2 = max(0f, ((_e333 * _e334) * 0.001f));
    let _e343 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e343));
    let _e347 = near;
    let _e350 = dusk;
    let _e354 = mask;
    if (((_e347 > 0.005f) && (_e350 > 0.001f)) && (_e354.y > 0.003f)) {
        {
            let _e359 = night;
            let _e360 = uv_31;
            let _e361 = p_35;
            let _e362 = distanceKm_2;
            let _e363 = night;
            let _e364 = surfaceGradient;
            let _e365 = nightDistrict(_e360, _e361, _e362, _e363, _e364);
            let _e366 = near;
            night = mix(_e359, _e365, vec3(_e366));
        }
    }
    let _e370 = weatherTime;
    let _e377 = weatherAge((_e370 / 98496f), (&blendWeather));
    age_7 = (_e377 * 1.14f);
    let _e385 = n_4;
    cloudNormal = _e385;
    let _e387 = uv_31;
    uvC = _e387;
    let _e389 = uv_31;
    uvB = _e389;
    let _e394 = blendWeather;
    let _e396 = blendWeather;
    other = min(_e394, (1f - _e396));
    let _e400 = dir_6;
    let _e402 = layerDist(_e400, 0.00097f);
    cloudT = _e402;
    let _e404 = altitude;
    let _e407 = cloudT;
    let _e410 = cloudT;
    let _e411 = dist_1;
    if ((_e404 > 6050f) || ((_e407 > 0f) && (_e410 < _e411))) {
        {
            let _e415 = eye_3;
            let _e416 = dir_6;
            let _e418 = cloudT;
            spot = (_e415 + (_e416 * max(0f, _e418)));
            let _e423 = spot;
            let _e424 = earthNormal(_e423);
            cloudNormal = _e424;
            let _e425 = surfaceKm;
            footprintKm_2 = _e425;
            let _e427 = cloudT;
            if (_e427 > 0f) {
                let _e430 = dir_6;
                let _e431 = spot;
                let _e432 = cloudT;
                let _e437 = earthFootprint(_e430, _e431, _e432, vec3(1f), (&footprintKm_2));
                cloudGradient = _e437;
            }
            let _e438 = cloudNormal;
            let _e439 = uvmap(_e438);
            pc = _e439;
            let _e441 = p_35;
            let _e442 = L;
            let _e445 = mu_5;
            let _e451 = earthNormal((_e441 + ((_e442 * 0.00106f) / vec3(max(_e445, 0.14f)))));
            let _e452 = uvmap(_e451);
            shadow_1 = _e452;
            let _e454 = blendWeather;
            if (_e454 > 0.5f) {
                let _e457 = age_7;
                local_31 = _e457.y;
            } else {
                let _e459 = age_7;
                local_31 = _e459.x;
            }
            let _e462 = local_31;
            timeA = _e462;
            let _e464 = pc;
            let _e465 = timeA;
            let _e466 = earthDrift(_e464, _e465);
            uvC = _e466;
            let _e467 = shadow_1;
            let _e468 = timeA;
            let _e469 = earthDrift(_e467, _e468);
            shA = _e469;
            let _e471 = uvC;
            let _e472 = cloudGradient;
            let _e473 = cloud_4(_e471, _e472);
            cover = _e473;
            let _e474 = shA;
            let _e475 = cloudGradient;
            let _e476 = rawCloud(_e474, _e475);
            shade_1 = _e476;
            let _e478 = other;
            if (_e478 > 0.001f) {
                {
                    let _e481 = blendWeather;
                    if (_e481 > 0.5f) {
                        let _e484 = age_7;
                        local_32 = _e484.x;
                    } else {
                        let _e486 = age_7;
                        local_32 = _e486.y;
                    }
                    let _e489 = local_32;
                    timeB = _e489;
                    let _e491 = pc;
                    let _e492 = timeB;
                    let _e493 = earthDrift(_e491, _e492);
                    uvB = _e493;
                    let _e494 = cover;
                    let _e495 = uvB;
                    let _e496 = cloudGradient;
                    let _e497 = cloud_4(_e495, _e496);
                    let _e498 = other;
                    cover = mix(_e494, _e497, _e498);
                    let _e500 = shade_1;
                    let _e501 = shadow_1;
                    let _e502 = timeB;
                    let _e503 = earthDrift(_e501, _e502);
                    let _e504 = cloudGradient;
                    let _e505 = rawCloud(_e503, _e504);
                    let _e506 = other;
                    shade_1 = mix(_e500, _e505, _e506);
                }
            }
            let _e508 = dir_6;
            let _e510 = layerDist(_e508, 0.00187f);
            highT = _e510;
            let _e512 = eye_3;
            let _e513 = dir_6;
            let _e515 = highT;
            let _e519 = earthNormal((_e512 + (_e513 * max(0f, _e515))));
            let _e520 = uvmap(_e519);
            top = _e520;
            let _e522 = top;
            let _e523 = timeA;
            let _e524 = highDrift(_e522, _e523);
            high_3 = _e524;
            let _e526 = high_3;
            let _e527 = cloudGradient;
            let _e528 = rawCloud(_e526, _e527);
            cirrus = _e528;
            let _e530 = high_3;
            let _e532 = shadow_1;
            let _e533 = pc;
            let _e537 = cloudGradient;
            let _e538 = rawCloud((_e530 + (1.87f * (_e532 - _e533))), _e537);
            thinShade = _e538;
            let _e540 = other;
            if (_e540 > 0.001f) {
                {
                    let _e543 = top;
                    let _e544 = blendWeather;
                    if (_e544 > 0.5f) {
                        let _e547 = age_7;
                        local_33 = _e547.x;
                    } else {
                        let _e549 = age_7;
                        local_33 = _e549.y;
                    }
                    let _e552 = local_33;
                    let _e553 = highDrift(_e543, _e552);
                    highB = _e553;
                    let _e555 = cirrus;
                    let _e556 = highB;
                    let _e557 = cloudGradient;
                    let _e558 = rawCloud(_e556, _e557);
                    let _e559 = other;
                    cirrus = mix(_e555, _e558, _e559);
                    let _e561 = thinShade;
                    let _e562 = highB;
                    let _e564 = shadow_1;
                    let _e565 = pc;
                    let _e569 = cloudGradient;
                    let _e570 = rawCloud((_e562 + (1.87f * (_e564 - _e565))), _e569);
                    let _e571 = other;
                    thinShade = mix(_e561, _e570, _e571);
                }
            }
            let _e573 = cover;
            let _e577 = cirrus;
            let _e581 = cover;
            let _e585 = sat((_e573 + ((0.234f * smoothstep(0.16f, 0.76f, _e577)) * (1f - _e581))));
            cover = _e585;
            let _e586 = pc;
            let _e587 = cycloneOffset(_e586);
            core_2 = _e587;
            let _e589 = core_2;
            let _e591 = core_2;
            if (dot(_e589.xy, _e591.xy) < 1.36f) {
                {
                    let _e596 = core_2;
                    let _e597 = footprintKm_2;
                    let _e598 = cycloneCloud(_e596, _e597);
                    tropical = _e598;
                    let _e599 = cover;
                    let _e600 = tropical;
                    let _e602 = tropical;
                    cover = mix(_e599, _e600.y, _e602.x);
                    let _e605 = shadow_1;
                    let _e606 = cycloneOffset(_e605);
                    let _e607 = footprintKm_2;
                    let _e608 = cycloneCloud(_e606, _e607);
                    dark_3 = _e608;
                    let _e610 = shade_1;
                    let _e611 = dark_3;
                    let _e613 = dark_3;
                    shade_1 = mix(_e610, _e611.y, _e613.x);
                }
            }
            let _e619 = footprintKm_2;
            weatherDetail = (1f - smoothstep(27f, 152f, _e619));
            let _e623 = pc;
            let _e624 = advectedWeather(_e623);
            let _e625 = weatherDetail;
            advected = (_e624 * _e625);
            let _e628 = cover;
            let _e629 = advected;
            let _e632 = advected;
            let _e636 = advectedCloud(_e628, (_e629.x + (0.21f * _e632.y)));
            cover = _e636;
            let _e639 = advected;
            let _e644 = cirrus;
            veil_1 = (smoothstep(0.14f, 0.66f, _e639.z) * smoothstep(0.03f, 0.38f, _e644));
            let _e648 = cover;
            let _e650 = veil_1;
            let _e653 = cover;
            cover = (_e648 + ((0.14f * _e650) * (1f - _e653)));
            let _e657 = shadow_1;
            let _e658 = advectedWeather(_e657);
            let _e659 = weatherDetail;
            shadowField = (_e658 * _e659);
            let _e662 = shade_1;
            let _e663 = shadowField;
            let _e666 = shadowField;
            let _e670 = advectedCloud(_e662, (_e663.x + (0.17f * _e666.y)));
            shade_1 = _e670;
            let _e671 = thinShade;
            let _e672 = shadowField;
            let _e674 = advectedCloud(_e671, _e672.z);
            thinShade = _e674;
            let _e677 = shade_1;
            let _e679 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e677 + (0.114f * _e679)));
        }
    }
    let _e694 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e694)));
    let _e699 = L;
    let _e700 = dir_6;
    let _e702 = earthNormal((_e699 - _e700));
    h_5 = _e702;
    let _e704 = n_4;
    let _e705 = h_5;
    let _e707 = sat(dot(_e704, _e705));
    let _e709 = earthPow(_e707, 104f);
    let _e712 = n_4;
    let _e713 = h_5;
    let _e715 = sat(dot(_e712, _e713));
    let _e717 = earthPow(_e715, 920f);
    spec = ((_e709 * 0.55f) + (_e717 * 0.5f));
    let _e722 = detail_1;
    let _e723 = near;
    if (_e722 && (_e723 > 0.02f)) {
        {
            let _e727 = uv_31;
            let _e735 = surfaceGradient;
            let _e736 = fbm((_e727 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e735);
            chop = _e736;
            let _e738 = spec;
            let _e741 = chop;
            spec = (_e738 * (0.83f + (0.33f * _e741)));
            let _e745 = base;
            let _e747 = chop;
            let _e752 = near;
            base = (_e745 * (1f + (((_e747 - 0.5f) * 0.24f) * _e752)));
        }
    }
    let _e756 = base;
    let _e759 = mu_5;
    let _e760 = sat(_e759);
    let _e765 = sunColor;
    let _e771 = spec;
    let _e773 = water;
    let _e776 = f_5;
    let _e780 = daylight;
    let _e784 = cloudShadow;
    surface = ((((_e756 * (0.63f + (0.59f * sqrt(_e760)))) + ((((_e765 * vec3<f32>(1f, 0.89f, 0.71f)) * _e771) * _e773) * (0.38f + _e776))) * _e780) * (1f - (0.68f * _e784)));
    let _e789 = surface;
    let _e790 = sunColor;
    let _e792 = ambient;
    let _e794 = daylight;
    let _e798 = base;
    let _e802 = night;
    surface = ((((_e789 * _e790) + (_e792 * (1f - _e794))) + (_e798 * 0.038f)) + _e802);
    let _e804 = altitude;
    if (_e804 > 8500f) {
        {
            let _e807 = L;
            let _e808 = cloudNormal;
            cloudSun = dot(_e807, _e808);
            let _e811 = cloudNormal;
            let _e813 = L;
            let _e816 = earthNormal((_e811 + (0.0035f * _e813)));
            let _e817 = uvmap(_e816);
            let _e818 = cloudNormal;
            let _e819 = uvmap(_e818);
            ld = (_e817 - _e819);
            let _e823 = uvC;
            let _e824 = ld;
            let _e828 = cloudGradient;
            let _e829 = rawCloud((_e823 + (_e824 * 0.4f)), _e828);
            let _e832 = uvC;
            let _e833 = ld;
            let _e837 = cloudGradient;
            let _e838 = rawCloud((_e832 + (_e833 * 1.34f)), _e837);
            ahead = ((0.64f * _e829) + (0.3f * _e838));
            let _e842 = other;
            if (_e842 > 0.001f) {
                let _e845 = ahead;
                let _e847 = uvB;
                let _e848 = ld;
                let _e852 = cloudGradient;
                let _e853 = rawCloud((_e847 + (_e848 * 0.4f)), _e852);
                let _e856 = uvB;
                let _e857 = ld;
                let _e861 = cloudGradient;
                let _e862 = rawCloud((_e856 + (_e857 * 1.34f)), _e861);
                let _e865 = other;
                ahead = mix(_e845, ((0.64f * _e853) + (0.3f * _e862)), _e865);
            }
            let _e869 = cover;
            let _e872 = ahead;
            let _e874 = sat(((0.71f + (0.94f * _e869)) - _e872));
            shading = _e874;
            let _e876 = shading;
            let _e877 = tropical;
            let _e879 = tropical;
            shading = mix(_e876, _e877.z, _e879.x);
            let _e886 = sunColor;
            let _e889 = shading;
            let _e895 = cloudSun;
            let _e896 = sat(_e895);
            let _e901 = sunlit;
            let _e905 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e886 * (0.52f + (0.7f * _e889))) * (0.69f + (0.44f * sqrt(_e896)))), vec3((_e901 * smoothstep(-0.13f, 0.22f, _e905))));
            let _e911 = clouds_1;
            let _e912 = night;
            clouds_1 = (_e911 + (_e912 * 0.18f));
            let _e920 = cover;
            let _e923 = earthPow(max(0f, _e920), 1.39f);
            density_4 = (1f - exp((-3.85f * _e923)));
            let _e928 = surface;
            let _e929 = clouds_1;
            let _e930 = density_4;
            let _e933 = altitude;
            surface = mix(_e928, _e929, vec3((_e930 * smoothstep(8500f, 27000f, _e933))));
        }
    }
    let _e939 = n_4;
    let _e940 = dir_6;
    let _e943 = sat(-(dot(_e939, _e940)));
    horizon = (1f - _e943);
    let _e949 = horizon;
    airMass = (1f / max(0.045f, (1f - _e949)));
    let _e957 = airMass;
    let _e960 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e957) * min(1f, (_e960 / 20f)))));
    let _e978 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e978)));
    let _e986 = mu_5;
    let _e988 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e986) * _e988);
    let _e995 = scatter;
    let _e996 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e995, vec3(_e996));
    let _e999 = scatter;
    let _e1007 = mu_5;
    let _e1014 = horizon;
    scatter = (_e999 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e1007 + 0.052f))))) * _e1014));
    let _e1017 = surface;
    let _e1018 = scatter;
    let _e1019 = skyAmount;
    let _e1022 = altitude;
    surface = mix(_e1017, _e1018, vec3((_e1019 * smoothstep(27000f, 98000f, _e1022))));
    let _e1027 = surface;
    let _e1032 = horizon;
    let _e1034 = earthPow(_e1032, 14f);
    let _e1036 = terminator;
    let _e1040 = altitude;
    surface = (_e1027 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * _e1034) * _e1036) * smoothstep(27000f, 98000f, _e1040)));
    let _e1044 = surface;
    return _e1044;
}

fn pv_main() {
    var rd_4: vec3<f32>;
    var dir_7: vec3<f32>;
    var q_10: f32;
    var a_17: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit: bool;
    var gas: bool = true;
    var stretch_5: f32;
    var local_34: f32;
    var depth: f32;
    var local_35: f32;
    var top_1: f32;
    var inside: bool;
    var local_36: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_37: f32;
    var dist_2: f32;
    var local_38: vec3<f32>;
    var p_36: vec3<f32>;
    var n_5: vec3<f32>;
    var mu_6: f32;
    var shadowPoint: vec3<f32>;
    var uv_32: vec2<f32>;
    var col_1: vec3<f32> = vec3(0f);
    var alpha_1: f32 = 1f;
    var gasDepth: f32;
    var sun: f32;
    var grazing_1: f32;
    var blue: vec3<f32>;
    var twilight: f32;

    let _e136 = vRay_1;
    clipStars(normalize(_e136));
    let _e138 = vRay_1;
    let _e140 = modelSpace(normalize(_e138));
    rd_4 = _e140;
    let _e142 = rd_4;
    let _e144 = flatten;
    dir_7 = (_e142 * vec3<f32>(1f, _e144, 1f));
    let _e149 = eye_3;
    let _e150 = dir_7;
    q_10 = dot(_e149, _e150);
    let _e153 = dir_7;
    let _e154 = dir_7;
    a_17 = dot(_e153, _e154);
    let _e160 = q_10;
    let _e161 = q_10;
    let _e163 = a_17;
    let _e164 = c_3;
    disc_1 = ((_e160 * _e161) - (_e163 * _e164));
    let _e168 = c_3;
    if (_e168 > 1f) {
        {
            let _e171 = moment;
            let _e172 = vScreen_1;
            let _e178 = vRay_1;
            angular = ((_e171 * vec3<f32>(_e172.x, _e172.y, 1f)) / vec3(length(_e178)));
            let _e182 = a_17;
            let _e183 = angular;
            let _e184 = angular;
            disc_1 = (_e182 - dot(_e183, _e184));
        }
    }
    let _e187 = disc_1;
    let _e190 = q_10;
    let _e194 = c_3;
    hit = (((_e187 >= 0f) && (_e190 < 0f)) && (_e194 >= 0f));
    let _e216 = giantScale;
    stretch_5 = max(0.1f, _e216);
    if true {
        local_34 = 8500f;
    } else {
        let _e224 = stretch_5;
        local_34 = (26400f * _e224);
    }
    let _e227 = local_34;
    depth = _e227;
    if true {
        local_35 = 106000f;
    } else {
        let _e234 = stretch_5;
        local_35 = (365000f * _e234);
    }
    let _e237 = local_35;
    top_1 = _e237;
    let _e239 = gas;
    let _e240 = altitude;
    let _e241 = top_1;
    inside = (_e239 && (_e240 < _e241));
    let _e245 = hit;
    let _e247 = gas;
    if (!(_e245) && !(_e247)) {
        discard;
    }
    let _e251 = q_10;
    if (_e251 < 0f) {
        let _e255 = disc_1;
        let _e256 = a_17;
        local_36 = (1f - (_e255 / _e256));
    } else {
        let _e259 = c_3;
        local_36 = (_e259 + 1f);
    }
    let _e263 = local_36;
    closest_1 = sqrt(max(0f, _e263));
    let _e268 = closest_1;
    let _e271 = radius;
    limbHeight = max(0f, ((_e268 - 1f) * _e271));
    let _e275 = hit;
    let _e277 = limbHeight;
    let _e278 = top_1;
    if (!(_e275) && (_e277 > _e278)) {
        {
            discard;
        }
    }
    let _e281 = hit;
    if _e281 {
        let _e282 = c_3;
        let _e283 = q_10;
        let _e286 = disc_1;
        local_37 = (_e282 / (-(_e283) + sqrt(max(0f, _e286))));
    } else {
        let _e292 = q_10;
        let _e294 = a_17;
        local_37 = max(0f, (-(_e292) / _e294));
    }
    let _e298 = local_37;
    dist_2 = _e298;
    let _e300 = c_3;
    let _e303 = q_10;
    if ((_e300 > 1f) && (_e303 < 0f)) {
        let _e307 = dir_7;
        let _e308 = angular;
        let _e311 = disc_1;
        let _e314 = dir_7;
        let _e317 = a_17;
        local_38 = ((cross(_e307, _e308) - (sqrt(max(0f, _e311)) * _e314)) / vec3(_e317));
    } else {
        let _e320 = eye_3;
        let _e321 = dist_2;
        let _e322 = dir_7;
        local_38 = (_e320 + (_e321 * _e322));
    }
    let _e326 = local_38;
    p_36 = _e326;
    let _e328 = p_36;
    let _e330 = flatten;
    let _e334 = earthNormal((_e328 * vec3<f32>(1f, _e330, 1f)));
    n_5 = _e334;
    let _e336 = n_5;
    let _e337 = light;
    mu_6 = dot(_e336, _e337);
    let _e340 = p_36;
    shadowPoint = _e340;
    let _e343 = shadowPoint;
    let _e345 = flatten;
    shadowPoint.y = (_e343.y / _e345);
    let _e347 = shadowPoint;
    let _e348 = illumination(_e347);
    sunlit = _e348;
    let _e349 = p_36;
    let _e350 = earthNormal(_e349);
    let _e351 = uvmap(_e350);
    uv_32 = _e351;
    let _e358 = hit;
    if _e358 {
        {
            let _e359 = rd_4;
            let _e360 = p_36;
            let _e361 = n_5;
            let _e362 = uv_32;
            let _e363 = dist_2;
            let _e364 = mu_6;
            let _e365 = earth(_e359, _e360, _e361, _e362, _e363, _e364);
            col_1 = _e365;
        }
    } else {
        {
            let _e366 = limbHeight;
            let _e367 = depth;
            gasDepth = (_e366 / _e367);
            let _e373 = mu_6;
            let _e375 = sunlit;
            sun = (smoothstep(-0.23f, 0.14f, _e373) * _e375);
            let _e381 = gasDepth;
            grazing_1 = (1f - exp((-5.4f * exp((-(_e381) * 0.83f)))));
            let _e398 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e398) * 0.34f))));
            let _e406 = blue;
            let _e411 = gasDepth;
            blue = (_e406 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e411) * 0.84f))));
            let _e421 = mu_6;
            twilight = (1f - smoothstep(0.035f, 0.22f, abs((_e421 + 0.086f))));
            let _e428 = blue;
            let _e433 = twilight;
            let _e435 = gasDepth;
            blue = (_e428 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e433) * exp((-(_e435) * 0.48f))));
            let _e442 = blue;
            let _e445 = sun;
            col_1 = (_e442 * (0.072f + (0.92f * _e445)));
            let _e449 = grazing_1;
            let _e452 = sun;
            alpha_1 = (_e449 * (0.5f + (0.5f * _e452)));
            let _e456 = q_10;
            if (_e456 > 0f) {
                let _e459 = alpha_1;
                let _e462 = top_1;
                let _e463 = altitude;
                alpha_1 = (_e459 * (1f - smoothstep(0f, _e462, _e463)));
            }
        }
    }
    let _e467 = col_1;
    let _e468 = exposure;
    col_1 = (_e467 * _e468);
    let _e470 = col_1;
    let _e471 = pv_fragCoord;
    let _e473 = hash(_e471.xy);
    col_1 = (_e470 + vec3(((_e473 - 0.5f) / 256f)));
    let _e480 = col_1;
    let _e485 = clamp(_e480, vec3(0f), vec3(1f));
    let _e486 = alpha_1;
    pv_fragColor = vec4<f32>(_e485.x, _e485.y, _e485.z, _e486);
    return;
}

fn main_1() {
    let _e136 = pv_uniforms;
    uRight = _e136.pv_uRight;
    let _e138 = pv_uniforms;
    uUp = _e138.pv_uUp;
    let _e140 = pv_uniforms;
    uSize = _e140.pv_uSize;
    let _e142 = pv_uniforms;
    foregroundA = _e142.pv_foregroundA;
    let _e144 = pv_uniforms;
    foregroundB = _e144.pv_foregroundB;
    let _e146 = pv_uniforms;
    tileOrigin = _e146.pv_tileOrigin;
    let _e148 = pv_uniforms;
    tileWeight = _e148.pv_tileWeight;
    let _e150 = pv_uniforms;
    tileBody = _e150.pv_tileBody;
    let _e152 = pv_uniforms;
    eye_3 = _e152.pv_eye;
    let _e154 = pv_uniforms;
    moment = _e154.pv_moment;
    let _e156 = pv_uniforms;
    light = _e156.pv_light;
    let _e158 = pv_uniforms;
    axisX = _e158.pv_axisX;
    let _e160 = pv_uniforms;
    axisY = _e160.pv_axisY;
    let _e162 = pv_uniforms;
    axisZ = _e162.pv_axisZ;
    let _e164 = pv_uniforms;
    tint = _e164.pv_tint;
    let _e166 = pv_uniforms;
    time = _e166.pv_time;
    let _e168 = pv_uniforms;
    simTime = _e168.pv_simTime;
    let _e170 = pv_uniforms;
    radius = _e170.pv_radius;
    let _e172 = pv_uniforms;
    flatten = _e172.pv_flatten;
    let _e174 = pv_uniforms;
    c_3 = _e174.pv_c;
    let _e176 = pv_uniforms;
    altitude = _e176.pv_altitude;
    let _e178 = pv_uniforms;
    shadowCount = _e178.pv_shadowCount;
    let _e180 = pv_uniforms;
    shadowSource = _e180.pv_shadowSource;
    let _e182 = pv_uniforms;
    shadowSun = _e182.pv_shadowSun;
    let _e184 = pv_uniforms;
    shadowPartner = _e184.pv_shadowPartner;
    let _e191 = pv_uniforms.pv_casters[0];
    casters[0i] = _e191;
    let _e197 = pv_uniforms.pv_casters[1];
    casters[1i] = _e197;
    let _e203 = pv_uniforms.pv_casters[2];
    casters[2i] = _e203;
    let _e209 = pv_uniforms.pv_casters[3];
    casters[3i] = _e209;
    let _e215 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e215;
    let _e221 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e221;
    let _e227 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e227;
    let _e233 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e233;
    let _e234 = pv_uniforms;
    exposure = _e234.pv_exposure;
    let _e236 = pv_uniforms;
    pressure = _e236.pv_pressure;
    let _e238 = pv_uniforms;
    artificial = _e238.pv_artificial;
    let _e240 = pv_uniforms;
    detail_1 = (_e240.pv_detail != 0u);
    let _e244 = pv_uniforms;
    weatherTime = _e244.pv_weatherTime;
    let _e246 = pv_uniforms;
    giantScale = _e246.pv_giantScale;
    let _e248 = pv_uniforms;
    mwStorm = _e248.pv_mwStorm;
    let _e250 = pv_uniforms;
    giantType = _e250.pv_giantType;
    let _e252 = pv_uniforms;
    gpuViewportSize = _e252.pv_gpuViewportSize;
    let _e255 = gl_FragCoord_1;
    let _e257 = gpuViewportSize;
    let _e259 = gl_FragCoord_1;
    let _e262 = gl_FragCoord_1;
    let _e263 = _e262.zw;
    pv_fragCoord = vec4<f32>(_e255.x, (_e257.y - _e259.y), _e263.x, _e263.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e202 = pv_fragColor;
    return FragmentOutput(_e202);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:536,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:544,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`weather`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ocean`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`localTile`,type:`sampler2D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};