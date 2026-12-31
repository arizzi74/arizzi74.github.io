var e={label:`earth-air`,vertex:`struct PeriluneUniforms {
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
    pv_launchWeather: f32,
    pv_launchSite: vec3<f32>,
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

    let _e89 = position_1;
    let _e91 = uClip;
    let _e94 = uClip;
    p = ((_e89.xy * _e91.zw) + _e94.xy);
    let _e98 = p;
    vScreen = _e98;
    let _e99 = uLook;
    let _e100 = uRight;
    let _e101 = p;
    let _e104 = uSize;
    let _e108 = uUp;
    let _e109 = p;
    let _e112 = uSize;
    vRay = ((_e99 + ((_e100 * _e101.x) * _e104.x)) + ((_e108 * _e109.y) * _e112.y));
    let _e117 = p;
    gl_Position = vec4<f32>(_e117.x, _e117.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e90 = pv_uniforms;
    uRight = _e90.pv_uRight;
    let _e92 = pv_uniforms;
    uUp = _e92.pv_uUp;
    let _e94 = pv_uniforms;
    uLook = _e94.pv_uLook;
    let _e96 = pv_uniforms;
    uSize = _e96.pv_uSize;
    let _e98 = pv_uniforms;
    uClip = _e98.pv_uClip;
    pv_main();
    let _e101 = gl_Position;
    let _e103 = gl_Position;
    gl_Position.z = ((_e101.z + _e103.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e100 = vRay;
    let _e102 = vScreen;
    let _e104 = gl_Position;
    return VertexOutput(_e100, _e102, _e104);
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
    pv_launchWeather: f32,
    pv_launchSite: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const body_1: i32 = 0i;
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
var<private> c_4: f32;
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
var<private> launchWeather: f32;
var<private> launchSite: vec3<f32>;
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
var pv_droplets_texture: texture_3d<f32>;
@group(0) @binding(12)
var pv_droplets_sampler: sampler;
@group(0) @binding(13)
var pv_rayOffsets_texture: texture_2d<f32>;
@group(0) @binding(14)
var pv_rayOffsets_sampler: sampler;
@group(0) @binding(15)
var pv_nativeCloudVolume_texture: texture_3d<f32>;
@group(0) @binding(16)
var pv_nativeCloudVolume_sampler: sampler;
@group(0) @binding(17)
var pv_localTile_texture: texture_2d<f32>;
@group(0) @binding(18)
var pv_localTile_sampler: sampler;
@group(0) @binding(19)
var pv_nativeWeather_texture: texture_2d<f32>;
@group(0) @binding(20)
var pv_nativeWeather_sampler: sampler;
@group(0) @binding(21)
var pv_solarDepth_texture: texture_2d<f32>;
@group(0) @binding(22)
var pv_solarDepth_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> sunlit: f32;
var<private> skyTransmission: f32 = 0f;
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
    let _e154 = r_1;
    let _e155 = r_1;
    let _e157 = along_1;
    let _e158 = along_1;
    closest = sqrt(max(0f, ((_e154 * _e155) - (_e157 * _e158))));
    let _e166 = along_1;
    q = (abs(_e166) * 20.2202f);
    let _e171 = along_1;
    if (_e171 >= 0f) {
        {
            let _e174 = unit;
            let _e176 = r_1;
            let _e181 = invH;
            let _e186 = q;
            let _e189 = q;
            let _e192 = q;
            let _e201 = along_1;
            let _e202 = along_1;
            let _e204 = r_1;
            let _e205 = r_1;
            return (((_e174 * exp((-(max(0f, (_e176 - 1f))) * _e181))) / (1f + (_e186 * (1.12838f + ((0.64f * _e189) / (1f + _e192)))))) * sqrt(max(0f, (1f - ((_e201 * _e202) / (_e204 * _e205))))));
        }
    }
    let _e212 = closest;
    if (_e212 > 1.015f) {
        return 0f;
    }
    let _e217 = q;
    let _e220 = q;
    let _e222 = q;
    incoming = tanh(min(10f, (_e217 * (1.12838f + ((0.086f * _e220) * _e222)))));
    let _e229 = unit;
    let _e231 = incoming;
    let _e235 = closest;
    let _e240 = invH;
    return ((_e229 * (1f + _e231)) * exp((-(max(0f, (_e235 - 1f))) * _e240)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e149 = lamp_1;
    let _e153 = ray_1;
    let _e154 = lamp_1;
    let _e160 = ray_1;
    let _e161 = lamp_1;
    let _e165 = lamp_1;
    return (((_e149.w > 0f) && (dot(_e153, _e154.xyz) > 0f)) && (length(cross(_e160, _e161.xyz)) < _e165.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e147 = ray_3;
    let _e148 = foregroundA;
    let _e149 = eclipsed(_e147, _e148);
    let _e150 = ray_3;
    let _e151 = foregroundB;
    let _e152 = eclipsed(_e150, _e151);
    if (_e149 || _e152) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e150 = a_1;
    return clamp(_e150, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e150 = a_3;
    let _e151 = a_3;
    return (_e150 * _e151);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e150 = x_1;
    x_1 = clamp(_e150, -1f, 1f);
    let _e155 = x_1;
    let _e157 = x_1;
    let _e160 = x_1;
    let _e161 = x_1;
    return (acos(_e155) - (_e157 * sqrt(max(0f, (1f - (_e160 * _e161))))));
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
    let _e154 = d_1;
    let _e155 = r_3;
    let _e156 = s_1;
    if (_e154 >= (_e155 + _e156)) {
        return 1f;
    }
    let _e160 = d_1;
    let _e161 = r_3;
    let _e162 = s_1;
    if (_e160 <= abs((_e161 - _e162))) {
        let _e166 = r_3;
        let _e167 = s_1;
        if (_e166 >= _e167) {
            local = 0f;
        } else {
            let _e171 = r_3;
            let _e172 = s_1;
            let _e174 = sq((_e171 / _e172));
            local = (1f - _e174);
        }
        let _e177 = local;
        return _e177;
    }
    let _e178 = d_1;
    let _e179 = d_1;
    let _e181 = r_3;
    let _e182 = s_1;
    let _e184 = r_3;
    let _e185 = s_1;
    let _e190 = d_1;
    x_2 = (((_e178 * _e179) + ((_e181 - _e182) * (_e184 + _e185))) / (2f * _e190));
    let _e195 = x_2;
    let _e196 = r_3;
    let _e198 = capArea((_e195 / _e196));
    let _e199 = r_3;
    let _e200 = s_1;
    let _e202 = sq((_e199 / _e200));
    let _e204 = d_1;
    let _e205 = x_2;
    let _e207 = s_1;
    let _e209 = capArea(((_e204 - _e205) / _e207));
    let _e213 = sat((1f - (((_e198 * _e202) + _e209) / PI)));
    return _e213;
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
    let _e150 = shadowCount;
    if (_e150 == 0i) {
        return 1f;
    }
    loop {
        let _e160 = i;
        if !((_e160 < 4i)) {
            break;
        }
        {
            let _e167 = i;
            let _e168 = shadowCount;
            if (_e167 >= _e168) {
                break;
            }
            let _e170 = i;
            let _e172 = shadowStretch[_e170];
            companion = (_e172.w > 0f);
            let _e177 = companion;
            if _e177 {
                let _e178 = shadowSource;
                local_1 = _e178.zw;
            } else {
                let _e180 = shadowSource;
                local_1 = _e180.xy;
            }
            let _e183 = local_1;
            size = _e183;
            let _e185 = companion;
            if _e185 {
                let _e186 = shadowPartner;
                local_2 = _e186;
            } else {
                let _e187 = shadowSun;
                local_2 = _e187.xyz;
            }
            let _e190 = local_2;
            let _e191 = size;
            let _e193 = point_1;
            ray_4 = (_e190 - (_e191.y * _e193));
            let _e197 = size;
            let _e199 = ray_4;
            let _e200 = ray_4;
            width = (_e197.x * inverseSqrt(dot(_e199, _e200)));
            let _e205 = i;
            let _e207 = casters[_e205];
            let _e209 = point_1;
            offset = (_e207.xyz - _e209);
            let _e212 = i;
            let _e214 = shadowStretch[_e212];
            stretch = _e214.xyz;
            let _e217 = offset;
            let _e218 = stretch;
            let _e219 = stretch;
            let _e220 = offset;
            offset = (_e217 + (_e218 * dot(_e219, _e220)));
            let _e224 = ray_4;
            let _e225 = stretch;
            let _e226 = stretch;
            let _e227 = ray_4;
            ray_4 = normalize((_e224 + (_e225 * dot(_e226, _e227))));
            let _e232 = offset;
            let _e233 = ray_4;
            z = dot(_e232, _e233);
            let _e236 = z;
            if (_e236 > 0f) {
                {
                    let _e239 = offset;
                    let _e240 = z;
                    let _e241 = ray_4;
                    let _e245 = i;
                    let _e247 = casters[_e245];
                    let _e250 = z;
                    let _e251 = width;
                    let _e254 = transmitted(length((_e239 - (_e240 * _e241))), _e247.w, max(0.0000001f, (_e250 * _e251)));
                    disk = _e254;
                    let _e256 = companion;
                    if _e256 {
                        let _e257 = secondary;
                        let _e258 = disk;
                        secondary = min(_e257, _e258);
                    } else {
                        let _e260 = visible;
                        let _e261 = disk;
                        visible = min(_e260, _e261);
                    }
                }
            }
        }
        continuing {
            let _e164 = i;
            i = (_e164 + 1i);
        }
    }
    let _e263 = visible;
    let _e264 = secondary;
    let _e265 = shadowSun;
    return mix(_e263, _e264, _e265.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e150 = p_1;
    p3_ = fract((vec3<f32>(_e150.xyx) * 0.1031f));
    let _e157 = p3_;
    let _e158 = p3_;
    let _e159 = p3_;
    p3_ = (_e157 + vec3(dot(_e158, (_e159.yzx + vec3(33.33f)))));
    let _e167 = p3_;
    let _e169 = p3_;
    let _e172 = p3_;
    return fract(((_e167.x + _e169.y) * _e172.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;
    var local_3: f32;
    var longitude: f32;

    n_1 = n;
    let _e150 = n_1;
    if (abs(_e150.x) < 0.0000001f) {
        let _e155 = n_1;
        local_3 = (sign(_e155.z) * 1.5707964f);
    } else {
        let _e162 = n_1;
        let _e164 = n_1;
        local_3 = atan2(_e162.z, _e164.x);
    }
    let _e168 = local_3;
    longitude = _e168;
    let _e170 = longitude;
    let _e176 = n_1;
    return vec2<f32>(((_e170 * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e176.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e150 = v_1;
    let _e151 = axisX;
    let _e153 = v_1;
    let _e154 = axisY;
    let _e156 = v_1;
    let _e157 = axisZ;
    return vec3<f32>(dot(_e150, _e151), dot(_e153, _e154), dot(_e156, _e157));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e150 = uv_1;
    let _e152 = uv_1;
    return vec2<f32>(_e150.x, clamp(_e152.y, 0.001f, 0.999f));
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
    let _e158 = step_1;
    let _e159 = rd_1;
    let _e160 = rd_1;
    let _e161 = step_1;
    let _e165 = stretch_2;
    rayStep = ((_e158 - (_e159 * dot(_e160, _e161))) * _e165);
    let _e168 = normal_1;
    let _e169 = dir_1;
    facing = dot(_e168, _e169);
    let _e172 = facing;
    if (_e172 < 0f) {
        local_4 = -1f;
    } else {
        local_4 = 1f;
    }
    let _e179 = local_4;
    let _e181 = facing;
    grazing = (_e179 * max(0.015f, abs(_e181)));
    let _e186 = rayStep;
    let _e187 = dir_1;
    let _e188 = normal_1;
    let _e189 = rayStep;
    let _e192 = grazing;
    stepOnSphere = (_e186 - ((_e187 * dot(_e188, _e189)) / vec3(_e192)));
    let _e197 = stepOnSphere;
    let _e198 = normal_1;
    let _e199 = normal_1;
    let _e200 = stepOnSphere;
    return (_e197 - (_e198 * dot(_e199, _e200)));
}

fn uvStep(normal_2: vec3<f32>, step_2: vec3<f32>) -> vec2<f32> {
    var normal_3: vec3<f32>;
    var step_3: vec3<f32>;
    var parallel: f32;
    var span: vec2<f32>;
    var exponent: vec2<u32>;

    normal_3 = normal_2;
    step_3 = step_2;
    let _e153 = normal_3;
    let _e155 = normal_3;
    parallel = max(0.000001f, dot(_e153.xz, _e155.xz));
    let _e160 = normal_3;
    let _e162 = step_3;
    let _e165 = normal_3;
    let _e167 = step_3;
    let _e173 = parallel;
    let _e175 = step_3;
    let _e179 = parallel;
    span = vec2<f32>(((((_e160.x * _e162.z) - (_e165.z * _e167.x)) * 0.15915494f) / _e173), ((_e175.y * 0.31830987f) / sqrt(_e179)));
    let _e184 = span;
    exponent = (bitcast<vec2<u32>>(_e184) & vec2(2139095040u));
    let _e190 = exponent;
    if any((_e190 == vec2(2139095040u))) {
        return vec2(0f);
    }
    let _e197 = span;
    return clamp(_e197, vec2(-1f), vec2(1f));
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
    let _e158 = point_3;
    size_1 = max(0.001f, length(_e158));
    let _e162 = point_3;
    let _e163 = size_1;
    normal_4 = (_e162 / vec3(_e163));
    let _e167 = rd_3;
    let _e168 = stretch_4;
    dir_2 = (_e167 * _e168);
    let _e172 = uSize;
    let _e176 = gpuViewportSize;
    let _e180 = vRay_1;
    pixel = (((2f * _e172) / max(vec2(1f), _e176)) / vec2(max(0.000001f, length(_e180))));
    let _e186 = uRight;
    let _e187 = modelSpace(_e186);
    let _e188 = pixel;
    let _e191 = rd_3;
    let _e192 = dir_2;
    let _e193 = normal_4;
    let _e194 = stretch_4;
    let _e195 = projectedStep((_e187 * _e188.x), _e191, _e192, _e193, _e194);
    let _e196 = distance_1;
    let _e197 = size_1;
    x_3 = (_e195 * (_e196 / _e197));
    let _e201 = uUp;
    let _e202 = modelSpace(_e201);
    let _e203 = pixel;
    let _e206 = rd_3;
    let _e207 = dir_2;
    let _e208 = normal_4;
    let _e209 = stretch_4;
    let _e210 = projectedStep((_e202 * _e203.y), _e206, _e207, _e208, _e209);
    let _e211 = distance_1;
    let _e212 = size_1;
    y = (_e210 * (_e211 / _e212));
    let _e216 = radius;
    let _e219 = x_3;
    let _e221 = y;
    (*km) = ((_e216 * 0.001f) * length((abs(_e219) + abs(_e221))));
    let _e226 = normal_4;
    let _e227 = x_3;
    let _e228 = uvStep(_e226, _e227);
    let _e229 = normal_4;
    let _e230 = y;
    let _e231 = uvStep(_e229, _e230);
    return mat2x2<f32>(vec2<f32>(_e228.x, _e228.y), vec2<f32>(_e231.x, _e231.y));
}

fn uvFootprint(gradient: mat2x2<f32>) -> vec2<f32> {
    var gradient_1: mat2x2<f32>;

    gradient_1 = gradient;
    let _e152 = gradient_1[0];
    let _e156 = gradient_1[1];
    return (abs(_e152) + abs(_e156));
}

fn earthNormal(p_2: vec3<f32>) -> vec3<f32> {
    var p_3: vec3<f32>;

    p_3 = p_2;
    let _e150 = p_3;
    let _e152 = p_3;
    let _e153 = p_3;
    return (_e150 * inverseSqrt(max(0.0000000001f, dot(_e152, _e153))));
}

fn earthPow(x_4: f32, y_1: f32) -> f32 {
    var x_5: f32;
    var y_2: f32;
    var exponent_1: f32;
    var local_5: f32;

    x_5 = x_4;
    y_2 = y_1;
    let _e152 = y_2;
    let _e153 = x_5;
    exponent_1 = (_e152 * log2(clamp(_e153, 0.0000000001f, 1f)));
    let _e160 = x_5;
    let _e163 = exponent_1;
    if ((_e160 > 0f) && (_e163 >= -60f)) {
        let _e170 = exponent_1;
        local_5 = exp2(max(-60f, _e170));
    } else {
        local_5 = 0f;
    }
    let _e175 = local_5;
    return _e175;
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
    let _e155 = textureDimensions(pv_map_texture, 0i);
    dimensions = vec2<f32>(vec2<i32>(_e155));
    let _e161 = gradient_3[0];
    let _e162 = dimensions;
    dx = (_e161 * _e162);
    let _e167 = gradient_3[1];
    let _e168 = dimensions;
    dy = (_e167 * _e168);
    let _e171 = dx;
    let _e172 = dx;
    let _e174 = dy;
    let _e175 = dy;
    major = max(dot(_e171, _e172), dot(_e174, _e175));
    let _e181 = major;
    let _e185 = textureNumLevels(pv_map_texture);
    level = min((0.5f * log2(max(1f, _e181))), f32((i32(_e185) - 1i)));
    let _e192 = uv_3;
    let _e193 = coord(_e192);
    let _e194 = level;
    let _e195 = textureSampleLevel(pv_map_texture, pv_map_sampler, _e193, _e194);
    return _e195;
}

fn noisePixels(scale: vec2<f32>, gradient_4: mat2x2<f32>) -> f32 {
    var scale_1: vec2<f32>;
    var gradient_5: mat2x2<f32>;
    var texels: vec2<f32>;

    scale_1 = scale;
    gradient_5 = gradient_4;
    let _e152 = gradient_5;
    let _e153 = uvFootprint(_e152);
    let _e154 = scale_1;
    texels = (_e153 * _e154);
    let _e157 = texels;
    let _e159 = texels;
    return max(_e157.x, _e159.y);
}

fn noise(p_4: vec2<f32>, pixels: f32) -> f32 {
    var p_5: vec2<f32>;
    var pixels_1: f32;

    p_5 = p_4;
    pixels_1 = pixels;
    let _e152 = p_5;
    let _e157 = pixels_1;
    let _e160 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e152 / vec2(256f)), log2(max(1f, _e157)));
    return _e160.x;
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
    let _e163 = scale_3;
    let _e164 = gradient_7;
    let _e165 = noisePixels(_e163, _e164);
    pixels_2 = _e165;
    let _e168 = p_7;
    let _e169 = pixels_2;
    let _e170 = noise(_e168, _e169);
    n_2 = (0.5f * _e170);
    let _e173 = r_4;
    let _e174 = p_7;
    p_7 = (_e173 * _e174);
    let _e176 = pixels_2;
    pixels_2 = (_e176 * 2.09f);
    let _e179 = n_2;
    let _e181 = p_7;
    let _e182 = pixels_2;
    let _e183 = noise(_e181, _e182);
    n_2 = (_e179 + (0.25f * _e183));
    let _e186 = r_4;
    let _e187 = p_7;
    p_7 = (_e186 * _e187);
    let _e189 = pixels_2;
    pixels_2 = (_e189 * 2.09f);
    let _e192 = n_2;
    let _e194 = p_7;
    let _e195 = pixels_2;
    let _e196 = noise(_e194, _e195);
    n_2 = (_e192 + (0.14f * _e196));
    let _e199 = r_4;
    let _e200 = p_7;
    p_7 = (_e199 * _e200);
    let _e202 = pixels_2;
    pixels_2 = (_e202 * 2.09f);
    let _e205 = n_2;
    let _e207 = p_7;
    let _e208 = pixels_2;
    let _e209 = noise(_e207, _e208);
    n_2 = (_e205 + (0.075f * _e209));
    let _e212 = n_2;
    let _e214 = r_4;
    let _e215 = p_7;
    let _e217 = pixels_2;
    let _e220 = noise((_e214 * _e215), (_e217 * 2.09f));
    return (_e212 + (0.035f * _e220));
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_4: vec2<f32>;

    p_9 = p_8;
    let _e150 = p_9;
    f = fract(_e150);
    let _e153 = p_9;
    i_1 = floor(_e153);
    let _e156 = f;
    let _e157 = f;
    let _e161 = f;
    f = ((_e156 * _e157) * (vec3(3f) - (2f * _e161)));
    let _e166 = i_1;
    let _e168 = f;
    let _e174 = i_1;
    a_4 = ((_e166.xy + _e168.xy) + (vec2<f32>(37f, 17f) * _e174.z));
    let _e179 = a_4;
    let _e187 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e179 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e189 = a_4;
    let _e198 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e189 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e200 = f;
    return mix(_e187.x, _e198.x, _e200.z);
}

fn advectedWeather(uv_4: vec2<f32>) -> vec3<f32> {
    var uv_5: vec2<f32>;
    var field: vec4<f32>;

    uv_5 = uv_4;
    let _e151 = uv_5;
    let _e154 = uv_5;
    let _e161 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e151.x), clamp(_e154.y, 0f, 1f)), 0f);
    field = _e161;
    let _e164 = field;
    let _e170 = field;
    return (((2f * _e164.xyz) - vec3(1f)) * _e170.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e155 = density_1;
    let _e160 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e155) * (1f - smoothstep(0.76f, 1f, _e160)));
    let _e165 = density_1;
    let _e167 = tracer_1;
    let _e169 = edge;
    let _e172 = sat((_e165 + ((0.24f * _e167) * _e169)));
    return _e172;
}

fn turn(a_5: f32) -> mat2x2<f32> {
    var a_6: f32;
    var c: f32;
    var s_2: f32;

    a_6 = a_5;
    let _e151 = a_6;
    c = cos(_e151);
    let _e154 = a_6;
    s_2 = sin(_e154);
    let _e157 = c;
    let _e158 = s_2;
    let _e159 = s_2;
    let _e161 = c;
    return mat2x2<f32>(vec2<f32>(_e157, _e158), vec2<f32>(-(_e159), _e161));
}

fn stormOffset(uv_6: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_7: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_7 = uv_6;
    center_1 = center;
    axes_1 = axes;
    let _e155 = uv_7;
    let _e156 = center_1;
    p_10 = (_e155 - _e156);
    let _e160 = p_10;
    let _e162 = p_10;
    p_10.x = (_e160.x - round(_e162.x));
    let _e166 = p_10;
    let _e167 = axes_1;
    return (_e166 / _e167);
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
    let _e157 = uv_9;
    let _e158 = origin_1;
    let _e159 = axes_3;
    let _e160 = stormOffset(_e157, _e158, _e159);
    p_11 = _e160;
    let _e162 = p_11;
    r_5 = length(_e162);
    let _e165 = phase_1;
    let _e166 = turn(_e165);
    let _e167 = p_11;
    core = (_e166 * _e167);
    let _e170 = phase_1;
    let _e174 = phase_1;
    let _e177 = r_5;
    let _e185 = turn(((sin(_e170) * 0.31f) + (sin(((_e174 * 2f) + (_e177 * 7f))) * 0.076f)));
    let _e186 = p_11;
    rim = (_e185 * _e186);
    let _e189 = rim;
    let _e190 = core;
    let _e194 = r_5;
    diff = mix(_e189, _e190, vec2((1f - smoothstep(0.46f, 1.03f, _e194))));
    let _e200 = uv_9;
    let _e201 = diff;
    let _e202 = p_11;
    let _e204 = axes_3;
    let _e209 = r_5;
    let _e210 = r_5;
    return (_e200 + (((_e201 - _e202) * _e204) * (1f - smoothstep(0.24f, 1.15f, (_e209 * _e210)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_7: f32;

    t_1 = t;
    let _e152 = t_1;
    a_7 = (fract((_e152 + 0.5f)) - 0.5f);
    let _e161 = a_7;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e161));
    let _e164 = a_7;
    let _e165 = t_1;
    return vec2<f32>(_e164, (fract(_e165) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e154 = u_1;
    let _e160 = u_1;
    return vec2<f32>(cos((6.2831855f * _e154)), sin((6.2831855f * _e160)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_6: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e151 = lat_1;
    x_6 = abs(_e151);
    let _e157 = lat_1;
    west = (-9f - (5f * cos((_e157 * 13f))));
    let _e165 = x_6;
    let _e170 = sq(((_e165 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e170)));
    let _e177 = x_6;
    let _e182 = sq(((_e177 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e182)));
    let _e187 = west;
    let _e188 = east;
    let _e190 = polar;
    return ((_e187 + _e188) + _e190);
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
    let _e153 = uv_11;
    phi = (PI * (_e153.y - 0.5f));
    let _e159 = weatherTime;
    t_2 = (_e159 / dayLength);
    let _e163 = phi;
    cosLat = max(0.22f, cos(_e163));
    let _e167 = phi;
    let _e168 = earthJet(_e167);
    zonal = _e168;
    let _e170 = uv_11;
    let _e172 = parallelCircle(_e170.x);
    unit_1 = _e172;
    let _e174 = unit_1;
    let _e177 = phi;
    let _e180 = t_2;
    let _e186 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e174 * 0.024f) + vec2<f32>((_e177 * 0.093f), (_e180 * 0.002f))), 0f);
    eddy = (_e186.yz - vec2(0.5f));
    let _e192 = phi;
    let _e195 = unit_1;
    let _e200 = t_2;
    wave = sin((((_e192 * 16f) + (_e195.y * 4f)) + (_e200 * 0.81f)));
    let _e206 = zonal;
    let _e207 = eddy;
    let _e214 = cosLat;
    let _e217 = wave;
    let _e219 = eddy;
    wind = vec2<f32>((((_e206 + (_e207.x * 12f)) * 0.002156f) / _e214), (((0.57f * _e217) + _e219.y) * 0.019f));
    let _e226 = uv_11;
    let _e227 = wind;
    let _e228 = age_1;
    q_1 = (_e226 - (_e227 * _e228));
    let _e232 = q_1;
    let _e234 = t_2;
    let _e237 = phi;
    let _e244 = t_2;
    let _e247 = unit_1;
    q_1 = (_e232 + vec2<f32>((0.00067f * cos(((_e234 * 5.2f) + (_e237 * 14f)))), (0.0012f * sin(((_e244 * 4.6f) + (_e247.x * 13f))))));
    let _e256 = q_1;
    let _e263 = t_2;
    let _e267 = vortex(_e256, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e263) * 1.94f));
    q_1 = _e267;
    let _e268 = q_1;
    let _e275 = t_2;
    let _e279 = vortex(_e268, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e275) * 2.83f));
    q_1 = _e279;
    let _e280 = q_1;
    let _e287 = t_2;
    let _e290 = vortex(_e280, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e287 * 2.22f));
    q_1 = _e290;
    let _e291 = q_1;
    return _e291;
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
    let _e153 = uv_13;
    phi_1 = (PI * (_e153.y - 0.5f));
    let _e159 = uv_13;
    let _e161 = parallelCircle(_e159.x);
    unit_2 = _e161;
    let _e164 = phi_1;
    let _e167 = unit_2;
    let _e172 = unit_2;
    let _e176 = weatherTime;
    wave_1 = sin(((((21f * _e164) + (3.3f * _e167.y)) + (7.7f * _e172.x)) + (_e176 * 0.000035f)));
    let _e182 = phi_1;
    let _e183 = earthJet(_e182);
    jet = _e183;
    let _e185 = jet;
    let _e195 = jet;
    jump = ((clamp((_e185 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e195));
    let _e199 = uv_13;
    let _e200 = jet;
    let _e201 = jump;
    let _e206 = phi_1;
    let _e211 = wave_1;
    let _e214 = age_3;
    let _e218 = wave_1;
    return ((_e199 - (vec2<f32>((((_e200 + _e201) * 0.002156f) / max(0.24f, cos(_e206))), (0.009f * _e211)) * _e214)) + vec2<f32>((0.0038f * _e218), 0.0015f));
}

fn cycloneOffset(uv_14: vec2<f32>) -> vec3<f32> {
    var uv_15: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_6: f32;

    uv_15 = uv_14;
    let _e153 = uv_15;
    let _e157 = uv_15;
    let _e162 = uv_15;
    let _e167 = uv_15;
    if ((((_e153.x > 0.62f) && (_e157.x < 0.717f)) && (_e162.y > 0.54f)) && (_e167.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e175 = uv_15;
        let _e179 = uv_15;
        let _e184 = uv_15;
        let _e189 = uv_15;
        if ((((_e175.x > 0.31f) && (_e179.x < 0.391f)) && (_e184.y > 0.551f)) && (_e189.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e197 = uv_15;
            let _e201 = uv_15;
            let _e206 = uv_15;
            let _e211 = uv_15;
            if ((((_e197.x > 0.834f) && (_e201.x < 0.952f)) && (_e206.y > 0.532f)) && (_e211.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e219 = uv_15;
                let _e223 = uv_15;
                let _e228 = uv_15;
                let _e233 = uv_15;
                if ((((_e219.x > 0.68f) && (_e223.x < 0.78f)) && (_e228.y > 0.361f)) && (_e233.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e243 = weatherTime;
    t_3 = (_e243 / dayLength);
    let _e249 = t_3;
    let _e255 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e249))), (0.0032f * sin((1.58f * _e255))));
    let _e262 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e262.y - 0.5f)))), 20015f) / vec2(438f));
    let _e275 = uv_15;
    let _e276 = origin_2;
    let _e278 = movement;
    let _e280 = scale_4;
    let _e281 = (((_e275 - _e276) - _e278) * _e280);
    let _e282 = origin_2;
    if (_e282.y > 0.5f) {
        local_6 = 1f;
    } else {
        local_6 = -1f;
    }
    let _e290 = local_6;
    return vec3<f32>(_e281.x, _e281.y, _e290);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e154 = p_13;
    let _e162 = mip_1;
    let _e163 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e154 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e162);
    return (_e163.xy - vec2(0.5f));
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
    let _e154 = local_8;
    let _e156 = local_8;
    let _e158 = local_8;
    u_2 = vec2<f32>(_e154.x, (_e156.y * _e158.z));
    let _e163 = u_2;
    r_6 = length(_e163);
    let _e166 = r_6;
    if (_e166 > 1.16f) {
        return vec4(0f);
    }
    let _e171 = weatherTime;
    t_4 = (_e171 / dayLength);
    let _e174 = u_2;
    let _e176 = u_2;
    theta = atan2(_e174.y, (_e176.x + 0.0000001f));
    let _e184 = t_4;
    let _e187 = r_6;
    let _e193 = turn(((-5.4f * _e184) + (1.61f * log((_e187 + 0.056f)))));
    let _e194 = u_2;
    a_8 = (_e193 * _e194);
    let _e198 = t_4;
    let _e203 = weatherAge((_e198 / 0.016f), (&mixing));
    age_4 = (_e203 * 0.016f);
    let _e209 = r_6;
    let _e210 = r_6;
    spin = (73f / (1f + ((_e209 * _e210) * 69f)));
    let _e217 = age_4;
    let _e220 = spin;
    let _e222 = turn((-(_e217.x) * _e220));
    let _e223 = a_8;
    b = (_e222 * _e223);
    let _e226 = age_4;
    let _e229 = spin;
    let _e231 = turn((-(_e226.y) * _e229));
    let _e232 = a_8;
    c_1 = (_e231 * _e232);
    let _e237 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e237) * 0.027f)));
    let _e244 = a_8;
    let _e247 = mip_2;
    let _e248 = cycloneTexture((_e244 * 6.4f), _e247);
    outer = _e248;
    let _e252 = t_4;
    let _e254 = turn((-3.9f * _e252));
    let _e255 = u_2;
    let _e259 = mip_2;
    let _e260 = cycloneTexture(((_e254 * _e255) * 9f), _e259);
    squall = _e260;
    let _e263 = b;
    let _e266 = outer;
    let _e269 = mip_2;
    let _e270 = cycloneTexture(((17f * _e263) + (0.91f * _e266)), _e269);
    let _e272 = c_1;
    let _e275 = outer;
    let _e278 = mip_2;
    let _e279 = cycloneTexture(((17f * _e272) + (0.91f * _e275)), _e278);
    let _e280 = mixing;
    tower = mix(_e270, _e279, vec2(_e280));
    let _e284 = b;
    let _e287 = tower;
    let _e291 = mip_2;
    let _e292 = cycloneTexture(((_e284 * 53f) + (_e287 * 2f)), _e291);
    let _e293 = c_1;
    let _e296 = tower;
    let _e300 = mip_2;
    let _e301 = cycloneTexture(((_e293 * 53f) + (_e296 * 2f)), _e300);
    let _e302 = mixing;
    lobe = mix(_e292, _e301, vec2(_e302));
    let _e307 = a_8;
    let _e310 = lobe;
    let _e314 = tower;
    let _e317 = mip_2;
    let _e320 = cycloneTexture((((142f * _e307) + (2.6f * _e310)) + (2.1f * _e314)), (_e317 + 0.07f));
    fine = _e320;
    let _e324 = footprintKm_1;
    if (_e324 < 6f) {
        {
            let _e328 = a_8;
            let _e331 = lobe;
            let _e335 = fine;
            let _e339 = footprintKm_1;
            let _e347 = cycloneTexture((((461f * _e328) + (1.79f * _e331)) + (1.35f * _e335)), clamp(log2((max(0.001f, _e339) * 0.89f)), 0f, 3f));
            cu = _e347;
            let _e349 = cu;
            let _e353 = cu;
            let _e361 = footprintKm_1;
            curl = (((_e349.x * 0.29f) + (_e353.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e361)));
            let _e365 = footprintKm_1;
            if (_e365 < 1.6f) {
                {
                    let _e369 = cu;
                    let _e372 = fine;
                    detailOffset = ((1.63f * _e369) + (1.17f * _e372));
                    let _e377 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e377) * 1.72f)), 0f, 2f);
                    let _e387 = b;
                    let _e389 = detailOffset;
                    let _e391 = tuftMip;
                    let _e392 = cycloneTexture(((1216f * _e387) + _e389), _e391);
                    let _e394 = c_1;
                    let _e396 = detailOffset;
                    let _e398 = tuftMip;
                    let _e399 = cycloneTexture(((1216f * _e394) + _e396), _e398);
                    let _e400 = mixing;
                    tuft = mix(_e392, _e399, vec2(_e400));
                    let _e404 = curl;
                    let _e405 = tuft;
                    let _e412 = footprintKm_1;
                    curl = (_e404 + ((_e405.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e412))));
                }
            }
        }
    }
    let _e418 = outer;
    let _e422 = tower;
    let _e427 = lobe;
    let _e432 = fine;
    billow = ((((0.54f * _e418.x) + (0.42f * _e422.y)) + (0.29f * _e427.x)) + (0.17f * _e432.x));
    let _e438 = tower;
    let _e442 = lobe;
    let _e447 = fine;
    cell = (((0.43f * _e438.x) + (0.43f * _e442.y)) + (0.28f * _e447.y));
    let _e452 = r_6;
    let _e455 = outer;
    let _e460 = tower;
    let _e465 = squall;
    let _e471 = lobe;
    stormRadius = ((_e452 * (((1f + (0.14f * _e455.y)) + (0.13f * _e460.x)) + (0.23f * _e465.x))) + (0.014f * _e471.x));
    let _e476 = theta;
    let _e478 = t_4;
    let _e482 = r_6;
    let _e489 = outer;
    let _e494 = tower;
    phase_2 = ((((_e476 - (5.4f * _e478)) + (1.91f * log((_e482 + 0.054f)))) + (0.69f * _e489.x)) + (0.25f * _e494.x));
    let _e500 = phase_2;
    let _e508 = phase_2;
    let _e511 = r_6;
    let _e519 = phase_2;
    bands = (((0.52f * sin(((_e500 * 3f) + 1.48f))) + (0.28f * sin(((_e508 * 5f) + (_e511 * 7f))))) + (0.18f * sin(((_e519 * 7f) + 0.4f))));
    let _e528 = bands;
    let _e531 = billow;
    let _e535 = squall;
    spiral = (((_e528 * 0.154f) + (_e531 * 0.63f)) + (_e535.y * 0.16f));
    let _e541 = stormRadius;
    let _e546 = sq(((_e541 - 0.084f) / 0.047f));
    eyewall = exp(-(_e546));
    let _e553 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e553)) * 0.53f);
    let _e560 = central;
    let _e562 = spiral;
    let _e565 = eyewall;
    let _e569 = curl;
    density_2 = ((((0.31f + _e560) + _e562) + (0.39f * _e565)) + (0.39f * _e569));
    let _e575 = density_2;
    let _e577 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e575 - (0.21f * _e577)));
    let _e584 = stormRadius;
    let _e587 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e584 + (0.21f * min(0.32f, (_e587 / cycloneKm)))));
    let _e597 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e597));
    let _e603 = cell;
    let _e607 = billow;
    let _e611 = eyewall;
    let _e615 = spiral;
    let _e618 = curl;
    let _e621 = squall;
    shade = ((((((0.37f + (0.47f * _e603)) + (0.29f * _e607)) + (0.075f * _e611)) + (0.11f * _e615)) + _e618) + (0.21f * _e621.x));
    let _e626 = weight;
    let _e627 = cloud;
    let _e628 = eye;
    let _e630 = shade;
    let _e631 = sat(_e630);
    let _e632 = eyewall;
    let _e633 = eye;
    return vec4<f32>(_e626, (_e627 * _e628), _e631, (_e632 * _e633));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_9: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e152 = lat_3;
    a_9 = abs(_e152);
    let _e155 = giantType;
    if (_e155 == 0i) {
        {
            let _e159 = a_9;
            let _e162 = sq((_e159 / 0.164f));
            let _e167 = a_9;
            let _e172 = sq(((_e167 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e162))) + (48f * exp(-(_e172))));
            let _e180 = a_9;
            let _e185 = sq(((_e180 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e185)));
            let _e191 = a_9;
            let _e199 = lat_3;
            temperate = ((58f * sin(((_e191 * 35f) - 1.4f))) + (27f * sin(((_e199 * 63f) + 0.5f))));
            let _e208 = direct;
            let _e209 = west_1;
            let _e211 = temperate;
            let _e214 = a_9;
            return ((_e208 + _e209) + (_e211 * smoothstep(0.25f, 0.55f, _e214)));
        }
    }
    let _e218 = giantType;
    if (_e218 == 1i) {
        let _e222 = a_9;
        let _e225 = sq((_e222 / 0.31f));
        let _e230 = lat_3;
        let _e237 = lat_3;
        return (((408f * exp(-(_e225))) + (73f * cos((_e230 * 26f)))) + (34f * sin((_e237 * 55f))));
    }
    let _e243 = giantType;
    if (_e243 == 2i) {
        let _e251 = a_9;
        let _e257 = a_9;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e251))) + (21f * sin((18f * _e257))));
    }
    let _e262 = giantType;
    if (_e262 == 3i) {
        let _e270 = a_9;
        let _e276 = a_9;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e270))) + (81f * sin((14f * _e276))));
    }
    let _e281 = giantType;
    if (_e281 == 4i) {
        let _e285 = a_9;
        let _e288 = sq((_e285 / 0.61f));
        let _e294 = lat_3;
        return ((2850f * exp(-(_e288))) + (361f * cos((11f * _e294))));
    }
    let _e299 = giantType;
    if (_e299 == 10i) {
        let _e303 = a_9;
        let _e306 = sq((_e303 / 0.68f));
        let _e312 = lat_3;
        return ((2070f * exp(-(_e306))) + (344f * cos((17f * _e312))));
    }
    let _e317 = giantType;
    if (_e317 == 11i) {
        let _e321 = a_9;
        let _e324 = sq((_e321 / 0.31f));
        let _e329 = lat_3;
        let _e336 = lat_3;
        return (((253f * exp(-(_e324))) + (83f * sin((_e329 * 26f)))) + (51f * cos((_e336 * 43f))));
    }
    let _e342 = giantType;
    if (_e342 == 9i) {
        let _e346 = lat_3;
        let _e354 = lat_3;
        let _e362 = lat_3;
        return (((92f * cos(((_e346 * 24f) + 0.57f))) + (57f * sin((_e354 * 53f)))) + (37f * cos((11f * _e362))));
    }
    let _e367 = giantType;
    k = (f32(_e367) - 4f);
    let _e373 = lat_3;
    let _e375 = k;
    let _e378 = k;
    let _e385 = lat_3;
    let _e387 = k;
    let _e396 = a_9;
    let _e399 = sq((_e396 / 0.26f));
    return (((248f * cos(((_e373 * (9f + _e375)) + (_e378 * 0.35f)))) + (87f * sin((_e385 * (24f + (_e387 * 3f)))))) + (147f * exp(-(_e399))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var local_12: f32;
    var local_13: f32;
    var local_14: f32;
    var days: f32;

    let _e151 = giantType;
    if (_e151 == 0i) {
        local_14 = 2.45f;
    } else {
        let _e155 = giantType;
        if (_e155 == 1i) {
            local_13 = 0.94f;
        } else {
            let _e159 = giantType;
            if (_e159 == 2i) {
                local_12 = 0.71f;
            } else {
                let _e163 = giantType;
                if (_e163 == 3i) {
                    local_11 = 0.48f;
                } else {
                    let _e167 = giantType;
                    let _e170 = giantType;
                    if ((_e167 == 4i) || (_e170 == 10i)) {
                        local_10 = 0.37f;
                    } else {
                        let _e175 = giantType;
                        if (_e175 == 9i) {
                            local_9 = 1.84f;
                        } else {
                            local_9 = 1.04f;
                        }
                        let _e181 = local_9;
                        local_10 = _e181;
                    }
                    let _e183 = local_10;
                    local_11 = _e183;
                }
                let _e185 = local_11;
                local_12 = _e185;
            }
            let _e187 = local_12;
            local_13 = _e187;
        }
        let _e189 = local_13;
        local_14 = _e189;
    }
    let _e191 = local_14;
    days = _e191;
    let _e193 = weatherTime;
    let _e194 = days;
    let _e199 = weatherAge((_e193 / (dayLength * _e194)), w_1);
    let _e200 = days;
    return (_e199 * _e200);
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
    let _e154 = weatherTime;
    f_1 = (_e154 / dayLength);
    let _e157 = uv_17;
    lat_4 = ((_e157.y - 0.5f) * PI);
    let _e164 = lat_4;
    c_2 = max(0.29f, cos(_e164));
    let _e171 = uv_17;
    lon = (6.2831855f * _e171.x);
    let _e175 = lat_4;
    let _e176 = giantWind(_e175);
    u_3 = _e176;
    let _e178 = giantType;
    if (_e178 == 1i) {
        local_20 = 77f;
    } else {
        let _e182 = giantType;
        if (_e182 == 2i) {
            local_19 = -51f;
        } else {
            let _e187 = giantType;
            if (_e187 == 3i) {
                local_18 = -153f;
            } else {
                let _e192 = giantType;
                let _e195 = giantType;
                if ((_e192 == 4i) || (_e195 == 10i)) {
                    local_17 = 1070f;
                } else {
                    let _e200 = giantType;
                    if (_e200 == 9i) {
                        local_16 = 0f;
                    } else {
                        let _e204 = giantType;
                        if (_e204 > 4i) {
                            local_15 = 72f;
                        } else {
                            local_15 = 0f;
                        }
                        let _e210 = local_15;
                        local_16 = _e210;
                    }
                    let _e212 = local_16;
                    local_17 = _e212;
                }
                let _e214 = local_17;
                local_18 = _e214;
            }
            let _e216 = local_18;
            local_19 = _e216;
        }
        let _e218 = local_19;
        local_20 = _e218;
    }
    let _e220 = local_20;
    current = _e220;
    let _e225 = radius;
    turns = (dayLength / (6.2831855f * _e225));
    let _e229 = uv_17;
    let _e231 = parallelCircle(_e229.x);
    let _e234 = lat_4;
    let _e237 = f_1;
    let _e243 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e231 * 0.016f) + vec2<f32>((_e234 * 0.1f), (_e237 * 0.003f))), 0f);
    curl_1 = (_e243.xy - vec2(0.5f));
    let _e249 = u_3;
    let _e250 = c_2;
    let _e252 = current;
    let _e254 = curl_1;
    let _e259 = turns;
    let _e262 = curl_1;
    let _e265 = lon;
    let _e268 = lat_4;
    let _e272 = f_1;
    vel = vec2<f32>(((((_e249 / _e250) - _e252) + (_e254.x * 16f)) * _e259), (0.0024f * (_e262.y + (0.36f * sin((((_e265 * 8f) + (_e268 * 38f)) - (_e272 * 2f)))))));
    let _e282 = uv_17;
    let _e283 = vel;
    let _e284 = age_6;
    let _e287 = current;
    let _e288 = f_1;
    let _e290 = turns;
    q_2 = ((_e282 - (_e283 * _e284)) - vec2<f32>(fract(((_e287 * _e288) * _e290)), 0f));
    let _e297 = giantType;
    if (_e297 == 0i) {
        {
            let _e300 = uv_17;
            let _e307 = stormOffset(_e300, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_10 = _e307;
            let _e309 = q_2;
            let _e310 = uv_17;
            let _e314 = a_10;
            q_2 = mix(_e309, _e310, vec2((1f - smoothstep(0.87f, 2.14f, length(_e314)))));
            let _e320 = q_2;
            let _e327 = f_1;
            let _e331 = vortex(_e320, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e327) * 1.82f));
            q_2 = _e331;
            let _e332 = q_2;
            let _e339 = f_1;
            let _e343 = vortex(_e332, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e339) * 1.71f));
            q_2 = _e343;
        }
    }
    let _e344 = giantType;
    if (_e344 == 9i) {
        {
            let _e347 = q_2;
            let _e354 = age_6;
            let _e358 = vortex(_e347, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e354) * 1.72f));
            q_2 = _e358;
            let _e359 = q_2;
            let _e366 = age_6;
            let _e369 = vortex(_e359, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e366 * 1.11f));
            q_2 = _e369;
            let _e370 = q_2;
            let _e377 = age_6;
            let _e381 = vortex(_e370, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e377) * 1.4f));
            q_2 = _e381;
        }
    }
    let _e382 = q_2;
    return _e382;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_11: vec2<f32>;

    p_15 = p_14;
    let _e152 = p_15;
    i_2 = floor(_e152);
    let _e155 = p_15;
    f_2 = fract(_e155);
    let _e158 = f_2;
    let _e159 = f_2;
    let _e163 = f_2;
    f_2 = ((_e158 * _e159) * (vec3(3f) - (2f * _e163)));
    let _e168 = i_2;
    let _e170 = f_2;
    let _e176 = i_2;
    a_11 = ((_e168.xy + _e170.xy) + (vec2<f32>(37f, 17f) * _e176.z));
    let _e181 = a_11;
    let _e189 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e181 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e191 = a_11;
    let _e200 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e191 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e202 = f_2;
    return (mix(_e189.xy, _e200.xy, vec2(_e202.z)) - vec2(0.5f));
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
    let _e156 = oval_1;
    r_7 = length(_e156);
    let _e159 = r_7;
    if (_e159 > 1.38f) {
        let _e162 = mapped_1;
        return _e162;
    }
    let _e163 = weatherTime;
    days_1 = (_e163 / dayLength);
    let _e166 = days_1;
    let _e170 = turn((-(_e166) * 1.0471976f));
    let _e171 = oval_1;
    p_16 = (_e170 * _e171);
    let _e174 = p_16;
    let _e176 = (_e174 * 2.7f);
    let _e177 = r_7;
    let _e183 = turbulentPair(vec3<f32>(_e176.x, _e176.y, (_e177 * 2.2f)));
    swell = _e183;
    let _e186 = r_7;
    let _e189 = swell;
    let _e193 = turn(((1.38f * _e186) + (0.27f * _e189.y)));
    let _e194 = p_16;
    streamline = (_e193 * _e194);
    let _e198 = swell;
    let _e201 = r_7;
    let _e203 = swell;
    let _e208 = swell;
    let _e214 = r_7;
    h = mix((0.15f * _e198.y), ((_e201 + (0.14f * _e203.x)) + (0.062f * _e208.y)), smoothstep(0.04f, 0.31f, _e214));
    let _e218 = streamline;
    let _e220 = (_e218 * 6.1f);
    let _e221 = h;
    let _e227 = turbulentPair(vec3<f32>(_e220.x, _e220.y, (_e221 * 16f)));
    flow = _e227;
    let _e229 = h;
    let _e231 = flow;
    radial = (_e229 + (0.059f * _e231.y));
    let _e236 = streamline;
    let _e239 = flow;
    let _e242 = ((_e236 * 18f) + (_e239 * 1.31f));
    let _e243 = radial;
    let _e249 = turbulentPair(vec3<f32>(_e242.x, _e242.y, (_e243 * 48f)));
    roll = _e249;
    let _e251 = radial;
    let _e253 = roll;
    radial = (_e251 + (0.014f * _e253.x));
    let _e259 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e259);
    let _e262 = flow;
    let _e266 = roll;
    let _e271 = swell;
    cloud_1 = (((_e262.x * 0.39f) + (_e266.y * 0.29f)) + (_e271.y * 0.61f));
    let _e278 = radial;
    let _e281 = flow;
    let _e289 = radial;
    let _e292 = roll;
    winds = ((0.34f * sin(((_e278 * 41f) + (_e281.x * 2.48f)))) + (0.21f * sin(((_e289 * 107f) + (_e292.x * 2.6f)))));
    let _e301 = winds;
    let _e305 = pixel_2;
    winds = (_e301 * (1f - smoothstep(0.0008f, 0.0037f, _e305)));
    let _e309 = p_16;
    let _e312 = roll;
    let _e315 = ((_e309 * 48f) + (_e312 * 2.58f));
    let _e316 = radial;
    let _e322 = turbulentPair(vec3<f32>(_e315.x, _e315.y, (_e316 * 211f)));
    filaments = _e322;
    let _e324 = radial;
    let _e329 = sq(((_e324 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e329));
    let _e333 = radial;
    let _e338 = sq(((_e333 - 0.48f) / 0.245f));
    middle = exp(-(_e338));
    let _e344 = filaments;
    let _e348 = roll;
    let _e353 = cloud_1;
    let _e358 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e344.y * 0.46f) + (_e348.x * 0.46f)) + (_e353 * 0.67f)) + (0.23f * _e358)));
    let _e373 = cloud_1;
    let _e377 = winds;
    let _e380 = sat(((0.42f + (0.74f * _e373)) + (0.17f * _e377)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e380));
    let _e384 = rust;
    let _e389 = middle;
    rust = (_e384 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e389));
    let _e392 = rust;
    let _e398 = outer_1;
    let _e401 = white;
    let _e405 = wake;
    let _e408 = sat((((0.85f * _e398) + (0.49f * _e401)) + (0.21f * _e405)));
    windColor = mix(_e392, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e408));
    let _e412 = windColor;
    let _e415 = winds;
    let _e419 = cloud_1;
    let _e423 = filaments;
    windColor = (_e412 * (((0.94f + (0.16f * _e415)) + (0.39f * _e419)) + (0.17f * _e423.x)));
    let _e428 = mapped_1;
    let _e429 = windColor;
    let _e434 = r_7;
    outflow = mix(_e428, _e429, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e434)))));
    let _e441 = outflow;
    let _e447 = outer_1;
    let _e451 = white;
    let _e456 = white;
    let _e459 = sat((((0.19f * _e447) * (0.5f + (0.69f * _e451))) + (0.26f * _e456)));
    let _e463 = r_7;
    return mix(_e441, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e459 * (1f - smoothstep(0.81f, 1.29f, _e463)))));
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
    let _e154 = q_4;
    lat_5 = ((_e154.y - 0.5f) * PI);
    let _e160 = q_4;
    let _e162 = parallelCircle(_e160.x);
    let _e163 = lat_5;
    let _e165 = (_e162 * cos(_e163));
    let _e166 = lat_5;
    p_17 = vec3<f32>(_e165.x, _e165.y, _e166);
    let _e171 = giantType;
    k_1 = f32(_e171);
    let _e174 = weatherTime;
    t_5 = (_e174 / dayLength);
    let _e177 = k_1;
    let _e180 = k_1;
    let _e184 = t_5;
    seed = vec3<f32>((_e177 * 17.16f), (_e180 * 2.49f), (0.53f * _e184));
    let _e188 = p_17;
    let _e194 = seed;
    let _e196 = turbulentPair(((_e188 * vec3<f32>(5f, 5f, 14f)) + _e194));
    a_12 = _e196;
    let _e198 = p_17;
    let _e204 = seed;
    let _e207 = a_12;
    let _e208 = a_12;
    let _e216 = turbulentPair((((_e198 * vec3<f32>(12f, 12f, 31f)) + _e204.yzx) + (vec3<f32>(_e207.x, _e207.y, _e208.x) * 1.38f)));
    b_1 = _e216;
    let _e218 = p_17;
    let _e224 = seed;
    let _e227 = a_12;
    let _e229 = b_1;
    let _e236 = b_1;
    let _e237 = a_12;
    let _e245 = turbulentPair(((((_e218 * vec3<f32>(26f, 26f, 79f)) + _e224.zxy) + (vec3<f32>(_e227.y, _e229.x, _e229.y) * 1.31f)) + (vec3<f32>(_e236.x, _e236.y, _e237.x) * 0.73f)));
    d_2 = _e245;
    let _e250 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e250));
    let _e254 = p_17;
    let _e260 = seed;
    let _e262 = d_2;
    let _e263 = b_1;
    let _e271 = b_1;
    let _e272 = a_12;
    let _e280 = turbulentPair(((((_e254 * vec3<f32>(68f, 68f, 149f)) + _e260) + (vec3<f32>(_e262.x, _e262.y, _e263.x) * 1.23f)) + (vec3<f32>(_e271.x, _e271.y, _e272.y) * 1.13f)));
    let _e281 = fade;
    e = (_e280 * _e281);
    let _e285 = d_2;
    let _e289 = e;
    fine_1 = ((0.53f * _e285.y) + (0.47f * _e289.x));
    let _e294 = detail_1;
    let _e295 = footprint_1;
    if (_e294 && (_e295 < 0.015f)) {
        {
            let _e299 = p_17;
            let _e305 = e;
            let _e306 = d_2;
            let _e314 = b_1;
            let _e315 = d_2;
            let _e323 = turbulentPair((((_e299 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e305.x, _e305.y, _e306.x) * 1.76f)) + (vec3<f32>(_e314.x, _e314.y, _e315.y) * 2.1f)));
            grain = _e323;
            let _e325 = fine_1;
            let _e326 = grain;
            let _e333 = footprint_1;
            fine_1 = (_e325 + ((_e326.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e333))));
        }
    }
    let _e338 = a_12;
    let _e342 = b_1;
    let _e347 = d_2;
    let _e352 = fine_1;
    roll_1 = ((((_e338.y * 0.53f) + (_e342.x * 0.31f)) + (_e347.x * 0.16f)) + (_e352 * 0.089f));
    let _e357 = giantType;
    if (_e357 == 1i) {
        local_24 = 0.025f;
    } else {
        let _e361 = giantType;
        if (_e361 == 2i) {
            local_23 = 0.018f;
        } else {
            let _e365 = giantType;
            if (_e365 == 3i) {
                local_22 = 0.047f;
            } else {
                let _e369 = giantType;
                if (_e369 == 4i) {
                    local_21 = 0.115f;
                } else {
                    local_21 = 0.054f;
                }
                let _e375 = local_21;
                local_22 = _e375;
            }
            let _e377 = local_22;
            local_23 = _e377;
        }
        let _e379 = local_23;
        local_24 = _e379;
    }
    let _e381 = local_24;
    amp = _e381;
    let _e383 = lat_5;
    let _e384 = roll_1;
    let _e385 = amp;
    height = (_e383 + (_e384 * _e385));
    let _e389 = a_12;
    let _e393 = b_1;
    let _e398 = d_2;
    let _e403 = fine_1;
    cloud_2 = ((((_e389.x * 0.51f) + (_e393.y * 0.39f)) + (_e398.y * 0.24f)) + (_e403 * 0.25f));
    let _e408 = a_12;
    let _e412 = b_1;
    let _e417 = d_2;
    let _e422 = e;
    ice = ((((_e408.y * 0.51f) + (_e412.x * 0.49f)) + (_e417.x * 0.35f)) + (_e422.y * 0.43f));
    let _e428 = height;
    let _e429 = cloud_2;
    let _e430 = fine_1;
    let _e431 = ice;
    return vec4<f32>(_e428, _e429, _e430, _e431);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e156 = h_2;
    let _e157 = mid_1;
    let _e159 = width_2;
    let _e161 = sq(((_e156 - _e157) / _e159));
    return exp(-(_e161));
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
    let _e154 = p_19;
    x_7 = _e154.x;
    let _e157 = p_19;
    let _e161 = x_7;
    let _e167 = rolls_1;
    y_3 = ((_e157.y + (0.33f * sin((2.61f * _e161)))) + (0.49f * _e167));
    let _e173 = x_7;
    let _e176 = sq((_e173 + 0.33f));
    let _e179 = y_3;
    let _e182 = sq((_e179 + 0.04f));
    head = exp(((-3.1f * _e176) - (2.3f * _e182)));
    let _e189 = x_7;
    let _e192 = sq((_e189 - 0.88f));
    let _e195 = y_3;
    let _e196 = sq(_e195);
    tail = exp(((-0.48f * _e192) - (7.4f * _e196)));
    let _e201 = head;
    let _e204 = rolls_1;
    let _e208 = tail;
    let _e211 = rolls_1;
    plumeTop = ((_e201 * (0.67f + (1.06f * _e204))) + (_e208 * (0.47f + (1.43f * _e211))));
    let _e219 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e219);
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
    let _e156 = sheet_1;
    height_1 = _e156.x;
    let _e159 = height_1;
    a_13 = abs(_e159);
    let _e162 = weatherTime;
    t_6 = (_e162 / dayLength);
    let _e168 = a_13;
    equator = (1f - smoothstep(0.19f, 0.42f, _e168));
    let _e172 = a_13;
    let _e175 = lane(_e172, 0.28f, 0.036f);
    let _e177 = a_13;
    let _e180 = lane(_e177, 0.54f, 0.092f);
    let _e184 = a_13;
    let _e187 = lane(_e184, 0.79f, 0.055f);
    let _e191 = a_13;
    let _e194 = lane(_e191, 1.08f, 0.085f);
    belt_1 = (((_e175 + (0.76f * _e180)) + (0.46f * _e187)) + (0.7f * _e194));
    let _e206 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e206));
    let _e210 = col;
    let _e215 = belt_1;
    col = (_e210 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e215));
    let _e218 = col;
    let _e223 = bands_2;
    let _e229 = sheet_1;
    let _e234 = sheet_1;
    col = (_e218 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e223) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e229.y)) + vec3((0.063f * _e234.z))));
    let _e240 = col;
    let _e246 = bands_2;
    let _e249 = sheet_1;
    let _e258 = a_13;
    col = mix(_e240, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e246) + (0.106f * _e249.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e258))));
    let _e266 = radius;
    speed = (dayLength / (6.2831855f * _e266));
    let _e270 = uv_19;
    let _e273 = t_6;
    let _e275 = speed;
    let _e283 = stormOffset(_e270, vec2<f32>((0.064f + ((92f * _e273) * _e275)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e283;
    let _e285 = p_20;
    let _e286 = sheet_1;
    let _e288 = sheet_1;
    let _e293 = plume(_e285, (_e286.w + (_e288.z * 0.39f)));
    white_1 = _e293;
    let _e295 = uv_19;
    let _e298 = t_6;
    let _e300 = speed;
    let _e308 = stormOffset(_e295, vec2<f32>((0.162f + ((177f * _e298) * _e300)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e308;
    let _e309 = white_1;
    let _e311 = p_20;
    let _e312 = sheet_1;
    let _e314 = plume(_e311, _e312.w);
    white_1 = (_e309 + (0.91f * _e314));
    let _e317 = col;
    let _e323 = white_1;
    let _e324 = sat(_e323);
    col = mix(_e317, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e324)));
    let _e328 = height_1;
    if (_e328 > 1.17f) {
        {
            let _e334 = uv_19;
            theta_1 = (6.2831855f * _e334.x);
            let _e338 = theta_1;
            let _e342 = (_e338 + 0.5235988f);
            sector = ((_e342 - (floor((_e342 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e358 = height_1;
            polar_1 = (1.5707964f - _e358);
            let _e361 = polar_1;
            let _e362 = sector;
            let _e366 = sheet_1;
            let _e371 = sheet_1;
            hex = (((_e361 * cos(_e362)) + (0.012f * _e366.y)) + (0.007f * _e371.w));
            let _e381 = sheet_1;
            let _e385 = sheet_1;
            let _e390 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e381.y) + (0.065f * _e385.z)) + (0.052f * _e390))));
            let _e396 = dark;
            let _e397 = col;
            let _e400 = hex;
            col = mix(_e396, _e397, vec3(smoothstep(0.189f, 0.251f, _e400)));
            let _e404 = col;
            let _e409 = hex;
            let _e412 = lane(_e409, 0.171f, 0.035f);
            col = (_e404 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e412));
            let _e415 = col;
            let _e420 = hex;
            let _e423 = lane(_e420, 0.239f, 0.008f);
            col = (_e415 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e423));
            let _e426 = col;
            let _e431 = hex;
            let _e434 = lane(_e431, 0.219f, 0.006f);
            col = (_e426 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e434));
            let _e437 = col;
            let _e442 = polar_1;
            let _e445 = lane(_e442, 0.049f, 0.016f);
            col = (_e437 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e445));
            let _e452 = sheet_1;
            let _e458 = col;
            let _e461 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e452.z * 0.14f))), _e458, vec3(smoothstep(0.012f, 0.036f, _e461)));
        }
    }
    let _e465 = col;
    return _e465;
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
    let _e156 = weatherTime;
    t_7 = (_e156 / dayLength);
    let _e159 = sheet_3;
    h_3 = _e159.x;
    let _e162 = h_3;
    a_14 = abs(_e162);
    let _e165 = giantType;
    pale = (_e165 == 2i);
    let _e169 = pale;
    if _e169 {
        local_25 = -58f;
    } else {
        local_25 = -153f;
    }
    let _e175 = local_25;
    let _e176 = t_7;
    let _e182 = radius;
    current_1 = (((_e175 * _e176) * dayLength) / (6.2831855f * _e182));
    let _e186 = sheet_3;
    let _e188 = sheet_3;
    rows = (_e186.y + (_e188.z * 0.42f));
    let _e194 = h_3;
    let _e197 = lane(_e194, 0.584f, 0.079f);
    let _e199 = h_3;
    let _e203 = lane(_e199, -0.73f, 0.095f);
    let _e207 = h_3;
    let _e210 = lane(_e207, 0.038f, 0.045f);
    let _e214 = h_3;
    let _e218 = lane(_e214, -0.38f, 0.043f);
    streaks = (((_e197 + (0.91f * _e203)) + (0.74f * _e210)) + (0.78f * _e218));
    let _e224 = sheet_3;
    let _e227 = sheet_3;
    let _e232 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e224.w + (0.39f * _e227.z))) * _e232);
    let _e235 = pale;
    if _e235 {
        {
            let _e238 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e238);
            let _e249 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e249));
            let _e253 = paint;
            let _e259 = bands_4;
            let _e262 = rows;
            paint = (_e253 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e259) + (1.91f * _e262))));
            let _e267 = paint;
            let _e272 = h_3;
            let _e275 = lane(_e272, 0.772f, 0.023f);
            paint = (_e267 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e275));
            let _e278 = paint;
            let _e283 = h_3;
            let _e286 = lane(_e283, 0.666f, 0.037f);
            let _e287 = h_3;
            let _e291 = lane(_e287, -0.394f, 0.116f);
            paint = (_e278 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e286 + _e291)));
            let _e295 = uv_21;
            let _e297 = current_1;
            let _e304 = stormOffset(_e295, vec2<f32>((0.096f + _e297), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e305 = sheet_3;
            let _e307 = plume(_e304, _e305.w);
            squall_1 = _e307;
            let _e309 = squall_1;
            let _e311 = uv_21;
            let _e314 = current_1;
            let _e322 = stormOffset(_e311, vec2<f32>((0.028f + (1.4f * _e314)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e323 = sheet_3;
            let _e325 = plume(_e322, _e323.z);
            squall_1 = (_e309 + (0.87f * _e325));
            let _e328 = paint;
            let _e334 = squall_1;
            let _e337 = veil;
            let _e340 = sat(((0.66f * _e334) + (0.42f * _e337)));
            return mix(_e328, vec3<f32>(0.942f, 1f, 1f), vec3(_e340));
        }
    }
    let _e353 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e353 * 7.3f))))));
    let _e362 = paint_1;
    let _e368 = bands_4;
    let _e371 = rows;
    paint_1 = (_e362 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e368) + (1.67f * _e371))));
    let _e376 = paint_1;
    let _e381 = h_3;
    let _e385 = lane(_e381, -0.44f, 0.076f);
    let _e386 = h_3;
    let _e389 = lane(_e386, 0.298f, 0.137f);
    paint_1 = (_e376 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e385 + _e389)));
    let _e393 = paint_1;
    let _e400 = a_14;
    paint_1 = (_e393 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e400)));
    let _e404 = uv_21;
    let _e406 = current_1;
    let _e410 = t_7;
    let _e420 = stormOffset(_e404, vec2<f32>((0.055f + _e406), (0.379f + (0.002f * sin((_e410 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e420;
    let _e422 = uv_21;
    let _e424 = current_1;
    let _e433 = stormOffset(_e422, vec2<f32>((0.183f + (_e424 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e433;
    let _e436 = p_21;
    let _e438 = p_21;
    p_21.y = (_e436.y + (_e438.x * 0.15f));
    let _e443 = p_21;
    let _e445 = q_5;
    dark_1 = min(length(_e443), length(_e445));
    let _e449 = t_7;
    let _e452 = turn((_e449 * 1.38f));
    let _e453 = p_21;
    let _e456 = ((_e452 * _e453) * 2.7f);
    let _e458 = t_7;
    let _e463 = noise3_(vec3<f32>(_e456.x, _e456.y, (0.35f * _e458)));
    eddy_1 = (_e463 - 0.5f);
    let _e470 = dark_1;
    let _e472 = rows;
    let _e476 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e470 + (0.21f * _e472)) + (0.21f * _e476))));
    let _e482 = paint_1;
    let _e488 = eddy_1;
    let _e493 = rows;
    let _e497 = eye_1;
    paint_1 = mix(_e482, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e488))) + vec3((0.062f * _e493))), vec3((_e497 * 0.89f)));
    let _e502 = p_21;
    let _e512 = sheet_3;
    let _e515 = sheet_3;
    let _e519 = plume(((_e502 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e512.w + (0.31f * _e515.z)));
    companion_1 = _e519;
    let _e521 = companion_1;
    let _e523 = p_21;
    let _e534 = sheet_3;
    let _e538 = sheet_3;
    let _e542 = plume(((_e523 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e534.z) + (0.37f * _e538.w)));
    companion_1 = (_e521 + (0.92f * _e542));
    let _e545 = companion_1;
    let _e547 = p_21;
    let _e558 = sheet_3;
    let _e561 = sheet_3;
    let _e565 = plume(((_e547 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e558.z - (0.22f * _e561.w)));
    companion_1 = (_e545 + (0.56f * _e565));
    let _e568 = companion_1;
    let _e570 = q_5;
    let _e580 = sheet_3;
    let _e582 = plume(((_e570 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e580.y);
    companion_1 = (_e568 + (0.72f * _e582));
    let _e585 = p_21;
    let _e588 = t_7;
    lee = (_e585 - vec2<f32>((0.43f + (0.061f * sin((_e588 * 2.7f)))), -0.956f));
    let _e599 = lee;
    let _e602 = lee;
    let _e606 = t_7;
    let _e614 = sheet_3;
    band = ((_e599.y + (0.161f * sin(((_e602.x * 3.1f) + (_e606 * 0.18f))))) + (0.196f * _e614.z));
    let _e619 = lee;
    let _e625 = sq(((_e619.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e625));
    let _e629 = band;
    let _e632 = lane(_e629, 0.022f, 0.068f);
    let _e634 = band;
    let _e638 = lane(_e634, -0.129f, 0.042f);
    let _e642 = band;
    let _e645 = lane(_e642, 0.202f, 0.036f);
    cloud_3 = ((_e632 + (0.58f * _e638)) + (0.45f * _e645));
    let _e649 = cloud_3;
    let _e650 = tail_1;
    let _e654 = sheet_3;
    let _e657 = sheet_3;
    cloud_3 = (_e649 * (_e650 * smoothstep(-0.28f, 0.2f, (_e654.w + (0.43f * _e657.z)))));
    let _e664 = tail_1;
    let _e665 = band;
    let _e668 = lane(_e665, 0.121f, 0.121f);
    shadow = (_e664 * _e668);
    let _e671 = uv_21;
    let _e674 = current_1;
    let _e682 = stormOffset(_e671, vec2<f32>((0.411f + (1.57f * _e674)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e682;
    let _e684 = high;
    let _e685 = sheet_3;
    let _e688 = sheet_3;
    let _e692 = plume(_e684, (_e685.w + (0.14f * _e688.z)));
    thread = _e692;
    let _e694 = thread;
    let _e696 = high;
    let _e705 = sheet_3;
    let _e707 = plume(((_e696 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e705.z);
    thread = (_e694 + (0.42f * _e707));
    let _e710 = paint_1;
    let _e713 = shadow;
    let _e717 = veil;
    paint_1 = (_e710 * ((1f - (0.206f * _e713)) - (0.124f * _e717)));
    let _e721 = paint_1;
    let _e727 = companion_1;
    let _e730 = veil;
    let _e734 = cloud_3;
    let _e738 = thread;
    let _e741 = sat(((((0.89f * _e727) + (0.66f * _e730)) + (0.74f * _e734)) + (0.89f * _e738)));
    return mix(_e721, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e741));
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
    let _e156 = giantType;
    k_2 = (f32(_e156) - 4f);
    let _e162 = sheet_5;
    let _e168 = sheet_5;
    let _e173 = bands_6;
    let _e177 = sheet_5;
    let _e180 = k_2;
    let _e183 = k_2;
    pattern = ((((0.48f + (_e162.y * 0.63f)) + (0.15f * _e168.z)) + (0.32f * _e173)) + (0.172f * sin(((_e177.x * (12f + _e180)) + _e183))));
    let _e191 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e191);
    let _e204 = giantType;
    if (_e204 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e215 = giantType;
    if (_e215 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e226 = giantType;
    if (_e226 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e237 = dark_2;
    let _e238 = high_1;
    let _e239 = bright;
    dust = mix(_e237, _e238, vec3(_e239));
    let _e243 = dust;
    let _e250 = pattern;
    let _e251 = sheet_5;
    dust = (_e243 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e250 + (_e251.w * 0.36f)))));
    let _e259 = giantType;
    if (_e259 == 4i) {
        {
            let _e265 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e265);
            let _e270 = day;
            let _e274 = sheet_5;
            let _e279 = bands_6;
            heat = (((0.28f + (0.63f * _e270)) + (0.39f * _e274.y)) + (0.12f * _e279));
            let _e291 = heat;
            let _e292 = sat(_e291);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e292));
            let _e295 = dust;
            let _e302 = heat;
            let _e303 = sheet_5;
            dust = (_e295 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e302 + (_e303.w * 0.16f)))));
            let _e311 = dust;
            let _e317 = bright;
            let _e323 = day;
            dust = mix(_e311, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e317))), vec3((0.54f * (1f - _e323))));
        }
    }
    let _e328 = dust;
    return _e328;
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
    let _e156 = giantType;
    ice_1 = (_e156 == 3i);
    let _e160 = tint;
    dye = sqrt(_e160);
    let _e163 = sheet_7;
    lat_6 = _e163.x;
    let _e166 = mwStorm;
    seed_1 = fract((_e166.z * 411.61f));
    let _e174 = bands_8;
    let _e178 = sheet_7;
    let _e183 = sheet_7;
    let _e188 = lat_6;
    let _e190 = seed_1;
    let _e195 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e174)) + (0.65f * _e178.y)) + (0.21f * _e183.z)) + (0.134f * sin(((_e188 * (14f + (_e190 * 8f))) + (_e195 * 27f)))));
    let _e203 = ice_1;
    if _e203 {
        let _e208 = dye;
        let _e214 = seed_1;
        local_26 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e208 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e214));
    } else {
        let _e221 = dye;
        let _e227 = seed_1;
        local_26 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e221 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e227));
    }
    let _e231 = local_26;
    deep = _e231;
    let _e233 = dye;
    let _e236 = ice_1;
    if _e236 {
        local_27 = 0.21f;
    } else {
        local_27 = 0.35f;
    }
    let _e240 = local_27;
    high_2 = mix(_e233, vec3(1f), vec3(_e240));
    let _e244 = deep;
    let _e245 = high_2;
    let _e249 = pattern_1;
    paint_2 = mix(_e244, _e245, vec3(smoothstep(-0.19f, 1.08f, _e249)));
    let _e254 = paint_2;
    let _e261 = pattern_1;
    let _e263 = sheet_7;
    paint_2 = (_e254 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e261 + (0.35f * _e263.w)))));
    let _e270 = mwStorm;
    hemisphere = sign((_e270.y - 0.5f));
    let _e276 = mwStorm;
    let _e281 = seed_1;
    axes_4 = (_e276.z * vec2<f32>(1f, (1.16f + (0.42f * _e281))));
    let _e287 = uv_23;
    let _e288 = mwStorm;
    let _e290 = axes_4;
    let _e291 = stormOffset(_e287, _e288.xy, _e290);
    p_22 = _e291;
    let _e294 = p_22;
    let _e296 = hemisphere;
    p_22.y = (_e294.y * _e296);
    let _e298 = weatherTime;
    timeDays = (_e298 / dayLength);
    let _e301 = p_22;
    let _e306 = p_22;
    if ((abs(_e301.x) < 4.4f) && (abs(_e306.y) < 3.7f)) {
        {
            let _e312 = timeDays;
            let _e314 = seed_1;
            phase_3 = (_e312 * (1.13f + (_e314 * 0.78f)));
            let _e320 = p_22;
            q_6 = ((_e320 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e330 = p_22;
            let _e332 = (_e330 * 2.35f);
            let _e334 = timeDays;
            let _e339 = turbulentPair(vec3<f32>(_e332.x, _e332.y, (0.27f * _e334)));
            curl_2 = _e339;
            let _e341 = p_22;
            let _e343 = curl_2;
            r_8 = length((_e341 + (0.11f * _e343)));
            let _e348 = q_6;
            let _e350 = curl_2;
            s_3 = length((_e348 - (0.19f * _e350)));
            let _e355 = phase_3;
            let _e357 = r_8;
            let _e360 = turn((_e355 + (0.98f * _e357)));
            let _e361 = p_22;
            flow_1 = (_e360 * _e361);
            let _e364 = phase_3;
            let _e369 = s_3;
            let _e372 = turn(((-(_e364) * 1.57f) - (1.42f * _e369)));
            let _e373 = q_6;
            eddy_2 = (_e372 * _e373);
            let _e376 = flow_1;
            let _e378 = (_e376 * 5.2f);
            let _e380 = timeDays;
            let _e386 = curl_2;
            let _e387 = (1.3f * _e386);
            let _e388 = seed_1;
            let _e393 = turbulentPair((vec3<f32>(_e378.x, _e378.y, (0.43f * _e380)) + vec3<f32>(_e387.x, _e387.y, _e388)));
            channels = _e393;
            let _e395 = channels;
            let _e398 = flow_1;
            let _e400 = (_e398 * 16.3f);
            let _e402 = channels;
            let _e408 = turbulentPair(vec3<f32>(_e400.x, _e400.y, (1.7f * _e402.y)));
            rolls_2 = (_e395.x + (0.42f * _e408.y));
            let _e415 = sheet_7;
            let _e420 = rolls_2;
            haze = ((0.61f + (0.21f * _e415.w)) + (0.53f * _e420));
            let _e424 = ice_1;
            if _e424 {
                let _e425 = deep;
                local_28 = (_e425 * 0.61f);
            } else {
                let _e428 = deep;
                let _e437 = seed_1;
                local_28 = mix((_e428 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e437))));
            }
            let _e443 = local_28;
            core_1 = _e443;
            let _e445 = core_1;
            let _e446 = high_2;
            let _e449 = rolls_2;
            let _e454 = r_8;
            let _e456 = rolls_2;
            eye_2 = mix(_e445, _e446, vec3(((0.23f + (0.24f * _e449)) + (0.12f * sin(((18f * _e454) + (_e456 * 3.4f)))))));
            let _e466 = r_8;
            let _e469 = rolls_2;
            let _e473 = lane(_e466, (0.91f + (0.045f * _e469)), 0.164f);
            let _e475 = r_8;
            let _e478 = sheet_7;
            let _e483 = lane(_e475, (1.23f + (0.052f * _e478.w)), 0.094f);
            crown = (_e473 + (0.54f * _e483));
            let _e487 = paint_2;
            let _e488 = eye_2;
            let _e492 = r_8;
            let _e494 = rolls_2;
            paint_2 = mix(_e487, _e488, vec3((1f - smoothstep(0.69f, 1.1f, (_e492 + (0.079f * _e494))))));
            let _e501 = high_2;
            bright_1 = mix(_e501, vec3(1f), vec3(0.73f));
            let _e508 = paint_2;
            let _e509 = bright_1;
            let _e510 = crown;
            let _e511 = haze;
            let _e514 = r_8;
            let _e517 = lane(_e514, 0.43f, 0.09f);
            let _e520 = sat(((_e510 * _e511) + (0.21f * _e517)));
            paint_2 = mix(_e508, _e509, vec3(_e520));
            let _e523 = eddy_2;
            let _e525 = (_e523 * 5.4f);
            let _e527 = timeDays;
            let _e532 = turbulentPair(vec3<f32>(_e525.x, _e525.y, (0.39f * _e527)));
            spin_1 = _e532.x;
            let _e535 = paint_2;
            let _e536 = deep;
            let _e541 = s_3;
            let _e543 = spin_1;
            paint_2 = mix(_e535, _e536, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e541 + (0.16f * _e543)))))));
            let _e551 = paint_2;
            let _e552 = bright_1;
            let _e555 = spin_1;
            let _e558 = s_3;
            let _e561 = spin_1;
            let _e565 = lane(_e558, (0.91f + (0.09f * _e561)), 0.23f);
            let _e567 = sat(((0.78f + (0.72f * _e555)) * _e565));
            paint_2 = mix(_e551, _e552, vec3(_e567));
            let _e570 = p_22;
            let _e576 = sq(((_e570.x - 1.52f) * 0.64f));
            let _e579 = p_22;
            let _e584 = curl_2;
            let _e589 = p_22;
            let _e594 = lane(_e579.y, ((-0.92f + (0.19f * _e584.y)) + (0.14f * _e589.x)), 0.13f);
            tail_2 = (exp(-(_e576)) * _e594);
            let _e597 = paint_2;
            let _e598 = bright_1;
            let _e599 = tail_2;
            let _e601 = sheet_7;
            let _e604 = sat((0.63f + _e601.w));
            paint_2 = mix(_e597, _e598, vec3((_e599 * _e604)));
        }
    }
    let _e608 = paint_2;
    return _e608;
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
    let _e156 = sheet_9;
    h_4 = _e156.x;
    let _e159 = h_4;
    let _e165 = h_4;
    let _e174 = h_4;
    let _e181 = h_4;
    rows_1 = ((((sin((_e159 * 23f)) * 0.31f) + (sin(((_e165 * 43f) + 0.7f)) * 0.221f)) + (sin((_e174 * 98f)) * 0.16f)) + (sin(((_e181 * 166f) + 0.9f)) * 0.091f));
    let _e191 = rows_1;
    let _e194 = h_4;
    let _e199 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e194 * 0.26f)), 0f);
    rows_1 = (_e191 + (0.37f * (_e199.z - 0.5f)));
    let _e205 = rows_1;
    let _e208 = h_4;
    let _e213 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e208 * 0.75f)), 0f);
    rows_1 = (_e205 + (0.18f * (_e213.y - 0.5f)));
    let _e219 = mwStorm;
    if (_e219.z > 0f) {
        let _e223 = uv_25;
        let _e224 = sheet_9;
        let _e225 = rows_1;
        let _e226 = surveyDeck(_e223, _e224, _e225);
        return _e226;
    }
    let _e227 = giantType;
    if (_e227 == 1i) {
        let _e230 = uv_25;
        let _e231 = sheet_9;
        let _e232 = rows_1;
        let _e233 = saturnClouds(_e230, _e231, _e232);
        return _e233;
    }
    let _e234 = giantType;
    let _e237 = giantType;
    if ((_e234 == 2i) || (_e237 == 3i)) {
        let _e241 = uv_25;
        let _e242 = sheet_9;
        let _e243 = rows_1;
        let _e244 = methaneClouds(_e241, _e242, _e243);
        return _e244;
    }
    let _e245 = giantType;
    if (_e245 == 10i) {
        {
            let _e250 = h_4;
            let _e257 = rows_1;
            let _e261 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e250 * 7.9f)))) + (0.32f * _e257)) + (0.61f * _e261.y));
            let _e276 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e276)));
            let _e281 = h_4;
            let _e284 = lane(_e281, 0.21f, 0.066f);
            let _e285 = h_4;
            let _e289 = lane(_e285, -0.38f, 0.13f);
            let _e291 = h_4;
            let _e294 = lane(_e291, 0.68f, 0.16f);
            jet_1 = ((_e284 + _e289) + _e294);
            let _e297 = clouds;
            let _e304 = band_1;
            let _e306 = sheet_9;
            let _e313 = jet_1;
            return mix(_e297, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e304 + (0.42f * _e306.w))) * (0.28f + (0.62f * _e313)))));
        }
    }
    let _e319 = giantType;
    if (_e319 == 11i) {
        {
            let _e324 = rows_1;
            let _e328 = sheet_9;
            let _e333 = sheet_9;
            let _e338 = h_4;
            band_2 = ((((0.57f + (0.47f * _e324)) + (0.49f * _e328.y)) + (0.19f * _e333.z)) + (0.093f * cos((_e338 * 16f))));
            let _e355 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e355)));
            let _e360 = gold;
            let _e367 = band_2;
            let _e369 = sheet_9;
            return mix(_e360, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e367 + (0.26f * _e369.w))) * 0.793f)));
        }
    }
    let _e378 = giantType;
    if (_e378 == 9i) {
        {
            let _e382 = rows_1;
            let _e387 = sheet_9;
            let _e392 = sheet_9;
            f_3 = (((0.484f + (_e382 * 0.41f)) + (0.43f * _e387.y)) + (0.11f * _e392.z));
            let _e407 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e407)));
            let _e412 = ice_2;
            let _e419 = f_3;
            ice_2 = mix(_e412, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e419)));
            let _e425 = h_4;
            let _e429 = sheet_9;
            let _e437 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e425 * 13f) + (0.53f * _e429.w)))) * smoothstep(0.06f, 0.68f, abs(_e437)));
            let _e442 = ice_2;
            let _e449 = f_3;
            let _e454 = brass;
            return mix(_e442, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e449))), vec3((0.62f * _e454)));
        }
    }
    let _e458 = giantType;
    if (_e458 == 0i) {
        {
            let _e461 = h_4;
            a_15 = abs(_e461);
            let _e464 = a_15;
            let _e467 = lane(_e464, 0.22f, 0.077f);
            let _e469 = a_15;
            let _e472 = lane(_e469, 0.49f, 0.088f);
            let _e476 = a_15;
            let _e479 = lane(_e476, 0.81f, 0.053f);
            b_2 = ((_e467 + (0.69f * _e472)) + (0.49f * _e479));
            let _e492 = b_2;
            let _e497 = rows_1;
            let _e500 = sheet_9;
            let _e505 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e492))) + vec3((((0.14f * _e497) + (0.24f * _e500.y)) + (0.11f * _e505.z))));
        }
    }
    let _e511 = sheet_9;
    let _e512 = rows_1;
    let _e513 = mu_3;
    let _e514 = youngClouds(_e511, _e512, _e513);
    return _e514;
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
    let _e165 = scale_6;
    let _e166 = frequency;
    let _e170 = gradient_9;
    let _e171 = noisePixels(((_e165 * _e166) * 256f), _e170);
    lod = log2(max(1f, _e171));
    let _e175 = p_24;
    let _e176 = frequency;
    let _e178 = lod;
    let _e179 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e175 * _e176), _e178);
    warp = _e179.yz;
    let _e182 = p_24;
    let _e183 = shape;
    let _e186 = warp;
    let _e189 = scale_6;
    let _e190 = shape;
    let _e192 = gradient_9;
    let _e193 = fbm(((_e182 * _e183) + (4f * _e186)), (_e189 * _e190), _e192);
    return _e193;
}

fn tile(uv_26: vec2<f32>, gradient_10: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_27 = uv_26;
    gradient_11 = gradient_10;
    let _e155 = tileWeight;
    let _e158 = tileBody;
    if ((_e155 <= 0.001f) || (_e158 != body_1)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e164 = uv_27;
    let _e165 = tileOrigin;
    p_25 = (_e164 - _e165);
    let _e169 = p_25;
    p_25.x = fract(_e169.x);
    let _e172 = p_25;
    p_25 = (_e172 * vec2<f32>(6f, 3f));
    let _e177 = tileWeight;
    let _e181 = p_25;
    let _e186 = p_25;
    (*strength) = (_e177 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e181.x - 0.5f)), abs((_e186.y - 0.5f))))));
    let _e197 = gradient_11[0];
    let _e201 = (_e197 * vec2<f32>(6f, 3f));
    let _e204 = gradient_11[1];
    let _e208 = (_e204 * vec2<f32>(6f, 3f));
    gradient_11 = mat2x2<f32>(vec2<f32>(_e201.x, _e201.y), vec2<f32>(_e208.x, _e208.y));
    let _e216 = p_25;
    let _e217 = gradient_11;
    let _e218 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e216, _e217);
    tex = _e218;
    let _e221 = tex;
    let _e227 = sat(((_e221.w - 0.156863f) * 1.187f));
    tex.w = _e227;
    let _e228 = tex;
    return _e228;
}

fn rawCloud(p_26: vec2<f32>, gradient_12: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_13: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_13 = gradient_12;
    let _e155 = p_27;
    let _e156 = gradient_13;
    let _e159 = tile(_e155, _e156, (&w_2));
    detailMap = _e159;
    let _e161 = p_27;
    let _e162 = gradient_13;
    let _e163 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e161, _e162);
    let _e165 = detailMap;
    let _e167 = w_2;
    return mix(_e163.x, _e165.w, _e167);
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
    let _e154 = p_29;
    let _e155 = gradient_15;
    let _e156 = rawCloud(_e154, _e155);
    alpha = _e156;
    let _e158 = detail_1;
    if !(_e158) {
        {
            let _e163 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e163));
            let _e167 = close;
            if (_e167 < 0.005f) {
                let _e170 = alpha;
                return _e170;
            }
            let _e175 = p_29;
            let _e176 = scale_7;
            q_7 = (_e175 * _e176);
            let _e179 = scale_7;
            let _e180 = gradient_15;
            let _e181 = noisePixels(_e179, _e180);
            pixels_3 = _e181;
            let _e183 = q_7;
            let _e184 = pixels_3;
            let _e185 = noise(_e183, _e184);
            cell_1 = _e185;
            let _e187 = q_7;
            let _e190 = cell_1;
            let _e195 = pixels_3;
            let _e198 = noise(((_e187 * 4.3f) + vec2((_e190 * 0.71f))), (_e195 * 4.3f));
            tuft_1 = _e198;
            let _e200 = q_7;
            let _e203 = tuft_1;
            let _e208 = pixels_3;
            let _e211 = noise(((_e200 * 13.9f) + vec2((_e203 * 1.6f))), (_e208 * 13.9f));
            ripple = _e211;
            let _e213 = alpha;
            let _e215 = cell_1;
            let _e218 = tuft_1;
            let _e222 = ripple;
            let _e227 = close;
            let _e231 = alpha;
            let _e235 = sat((_e213 + ((((((0.49f * _e215) + (0.35f * _e218)) + (0.25f * _e222)) - 0.53f) * _e227) * smoothstep(0f, 0.28f, _e231))));
            return _e235;
        }
    }
    let _e236 = p_29;
    let _e240 = gradient_15;
    let _e241 = cloudDetail((_e236 * 26400f), 26400f, _e240);
    f_4 = _e241;
    let _e243 = p_29;
    let _e246 = f_4;
    let _e252 = gradient_15;
    let _e253 = cloudDetail(((_e243 * 78200f) + vec2((_e246 * 1.6f))), 78200f, _e252);
    cumulus = _e253;
    let _e255 = p_29;
    let _e258 = f_4;
    let _e264 = gradient_15;
    let _e265 = cloudDetail(((_e255 * 8700f) + vec2((_e258 * 1.4f))), 8700f, _e264);
    cells = _e265;
    let _e267 = f_4;
    let _e272 = cumulus;
    let _e278 = cells;
    d_3 = ((((_e267 - 0.5f) * 0.81f) + ((_e272 - 0.52f) * 0.69f)) + ((_e278 - 0.44f) * 0.63f));
    let _e285 = alpha;
    let _e286 = d_3;
    let _e289 = alpha;
    let _e297 = alpha;
    let _e304 = cumulus;
    let _e309 = cells;
    let _e313 = sat(((_e285 + ((_e286 * min(1f, (0.51f + (_e289 * 2f)))) * smoothstep(0.004f, 0.19f, _e297))) + ((0.17f * smoothstep(0.64f, 0.81f, _e304)) * smoothstep(0.4f, 0.69f, _e309))));
    return _e313;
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
    let _e154 = eye_3;
    let _e155 = dir_4;
    q_8 = dot(_e154, _e155);
    let _e158 = dir_4;
    let _e159 = dir_4;
    a_16 = dot(_e158, _e159);
    let _e162 = c_4;
    let _e163 = shell_1;
    let _e165 = shell_1;
    k_3 = (_e162 - (_e163 * (2f + _e165)));
    let _e170 = k_3;
    let _e173 = q_8;
    if ((_e170 >= 0f) && (_e173 >= 0f)) {
        return -1f;
    }
    let _e179 = q_8;
    let _e180 = q_8;
    let _e182 = a_16;
    let _e183 = k_3;
    disc = ((_e179 * _e180) - (_e182 * _e183));
    let _e187 = disc;
    if (_e187 <= 0f) {
        return -1f;
    }
    let _e192 = disc;
    r_9 = sqrt(_e192);
    let _e195 = k_3;
    if (_e195 < 0f) {
        let _e198 = q_8;
        let _e200 = r_9;
        let _e202 = a_16;
        local_29 = ((-(_e198) + _e200) / _e202);
    } else {
        let _e204 = k_3;
        let _e205 = q_8;
        let _e207 = r_9;
        local_29 = (_e204 / (-(_e205) + _e207));
    }
    let _e211 = local_29;
    return _e211;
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
    let _e156 = width_4;
    let _e161 = footprint_3;
    w_3 = (vec2(_e156) + min(vec2(0.48f), (0.65f * _e161)));
    let _e169 = w_3;
    let _e170 = p_31;
    let _e179 = width_4;
    let _e181 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e169, abs((fract(_e170) - vec2(0.5f))))) * _e179) / _e181);
    let _e184 = lamp_2;
    let _e186 = lamp_2;
    return max(_e184.x, _e186.y);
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
    let _e160 = uv_29;
    xy = ((_e160 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e170 = p_33;
    let _e173 = flatten;
    let _e178 = earthNormal((_e170 * vec3<f32>(1f, (1f / _e173), 1f)));
    let _e179 = uvmap(_e178);
    local_30 = (_e179 - vec2<f32>(0.83741665f, 0.6735f));
    let _e185 = local_30;
    local_30 = (_e185 * vec2<f32>(34280f, -20015f));
    let _e191 = local_30;
    let _e192 = local_30;
    river = (dot(_e191, _e192) < 1230f);
    let _e197 = river;
    if _e197 {
        let _e198 = local_30;
        xy = _e198;
    }
    let _e199 = xy;
    let _e203 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e199 * 0.00121f), 0f);
    coarse = _e203.yz;
    let _e206 = xy;
    let _e210 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e206 * 0.00564f), 0f);
    zone = _e210.xw;
    let _e213 = xy;
    let _e218 = xy;
    let _e223 = coarse;
    let _e230 = zone;
    q_9 = ((_e213 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e218)))) * (_e223 - vec2(0.5f)))) + (0.22f * (_e230 - vec2(0.5f))));
    let _e237 = gradient_17;
    let _e238 = uvFootprint(_e237);
    pixel_3 = (_e238 * vec2<f32>(34280f, 20015f));
    let _e244 = q_9;
    let _e250 = pixel_3;
    let _e255 = avenue((_e244 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e250 / vec2<f32>(0.112f, 0.098f)));
    block = _e255;
    let _e257 = q_9;
    let _e267 = pixel_3;
    let _e272 = avenue(((_e257 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e267 / vec2<f32>(0.467f, 0.49f)));
    ring = _e272;
    let _e282 = q_9;
    let _e284 = zone;
    let _e300 = pixel_3;
    let _e306 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e282 + (0.41f * _e284))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e300) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e306;
    let _e308 = q_9;
    let _e310 = coarse;
    let _e314 = zone;
    let _e322 = pixel_3;
    let _e327 = avenue((((_e308 + (0.73f * _e310)) + (0.65f * _e314)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e322 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e327;
    let _e332 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e332));
    let _e336 = xy;
    let _e340 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e336 * 0.00041f), 0f);
    belt_2 = _e340.x;
    let _e343 = xy;
    let _e347 = distanceKm_1;
    let _e353 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e343 * 0.046f), log2(clamp((0.03f * _e347), 1f, 16f)));
    detail = _e353.x;
    let _e358 = detail;
    let _e362 = block;
    let _e366 = ring;
    let _e370 = trunk;
    let _e374 = bypass;
    housing = (((((0.075f + (0.12f * _e358)) + (0.37f * _e362)) + (0.58f * _e366)) + (0.73f * _e370)) + (0.79f * _e374));
    let _e381 = zone;
    let _e385 = coarse;
    let _e390 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e381.x) + (0.51f * _e385.y)) + (0.13f * _e390)));
    let _e397 = coarse;
    let _e402 = belt_2;
    let _e406 = detail;
    regional = (((0.29f + (0.58f * _e397.x)) + (0.22f * _e402)) + (0.113f * _e406));
    let _e410 = regional;
    let _e413 = busy;
    let _e416 = housing;
    let _e418 = spread;
    density_3 = mix(_e410, ((0.25f + (0.83f * _e413)) * _e416), _e418);
    let _e421 = river;
    if _e421 {
        {
            let _e422 = q_9;
            let _e428 = xy;
            let _e433 = coarse;
            band_3 = abs(((_e422.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e428)) * 2.35f) * (_e433.x - 0.5f))));
            let _e441 = density_3;
            let _e446 = band_3;
            density_3 = (_e441 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e446)));
        }
    }
    let _e460 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e460.y)));
    let _e466 = radiance_1;
    let _e467 = lights;
    let _e469 = density_3;
    let _e473 = spread;
    return (((_e466 * _e467) * _e469) * (1.16f + (0.86f * _e473)));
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
    let _e163 = dir_6;
    let _e164 = p_35;
    let _e165 = dist_1;
    let _e167 = flatten;
    let _e172 = earthFootprint(_e163, _e164, _e165, vec3<f32>(1f, _e167, 1f), (&surfaceKm));
    surfaceGradient = _e172;
    let _e174 = surfaceGradient;
    cloudGradient = _e174;
    let _e176 = light;
    L = _e176;
    let _e181 = mu_5;
    let _e183 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e181) * _e183);
    let _e190 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e190));
    let _e194 = uv_31;
    let _e195 = surfaceGradient;
    let _e196 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e194, _e195);
    land = _e196.xyz;
    let _e200 = uv_31;
    let _e201 = surfaceGradient;
    let _e204 = tile(_e200, _e201, (&w_4));
    detailMap_1 = _e204;
    let _e206 = land;
    let _e207 = detailMap_1;
    let _e209 = w_4;
    land = mix(_e206, _e207.xyz, vec3(_e209));
    let _e212 = uv_31;
    let _e213 = surfaceGradient;
    let _e214 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e212, _e213);
    mask = _e214.xy;
    let _e219 = mask;
    water = smoothstep(0.26f, 0.8f, _e219.x);
    let _e225 = land;
    let _e227 = land;
    let _e234 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e225.z - _e227.y)) * (1f - smoothstep(0.11f, 0.29f, _e234.x)));
    let _e243 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e243.x - 0.5f))));
    let _e251 = water;
    let _e252 = coast;
    let _e253 = w_4;
    let _e256 = transition;
    water = mix(_e251, _e252, ((_e253 * 0.41f) * _e256));
    let _e259 = land;
    let _e264 = water;
    let _e268 = land;
    land = mix(_e259, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e264 * (1f - smoothstep(0.05f, 0.13f, _e268.y))) * 0.83f)));
    let _e281 = mask;
    let _e284 = earthPow(_e281.y, 0.85f);
    let _e288 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * _e284) * 2.1f) * _e288);
    let _e296 = land;
    base = (_e296 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e307 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e307 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e315 = deep_1;
    let _e320 = uv_31;
    let _e328 = surfaceGradient;
    let _e329 = fbm((_e320 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e328);
    deep_1 = (_e315 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e329 - 0.5f)));
    let _e334 = base;
    let _e335 = deep_1;
    let _e336 = water;
    base = mix(_e334, _e335, vec3(_e336));
    let _e340 = n_4;
    let _e341 = dir_6;
    let _e344 = sat((1f + dot(_e340, _e341)));
    f_5 = _e344;
    let _e347 = dist_1;
    let _e348 = radius;
    distanceKm_2 = max(0f, ((_e347 * _e348) * 0.001f));
    let _e357 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e357));
    let _e361 = near;
    let _e364 = dusk;
    let _e368 = mask;
    if (((_e361 > 0.005f) && (_e364 > 0.001f)) && (_e368.y > 0.003f)) {
        {
            let _e373 = night;
            let _e374 = uv_31;
            let _e375 = p_35;
            let _e376 = distanceKm_2;
            let _e377 = night;
            let _e378 = surfaceGradient;
            let _e379 = nightDistrict(_e374, _e375, _e376, _e377, _e378);
            let _e380 = near;
            night = mix(_e373, _e379, vec3(_e380));
        }
    }
    let _e384 = weatherTime;
    let _e391 = weatherAge((_e384 / 98496f), (&blendWeather));
    age_7 = (_e391 * 1.14f);
    let _e399 = n_4;
    cloudNormal = _e399;
    let _e401 = uv_31;
    uvC = _e401;
    let _e403 = uv_31;
    uvB = _e403;
    let _e408 = blendWeather;
    let _e410 = blendWeather;
    other = min(_e408, (1f - _e410));
    let _e414 = dir_6;
    let _e416 = layerDist(_e414, 0.00097f);
    cloudT = _e416;
    let _e418 = altitude;
    let _e421 = cloudT;
    let _e424 = cloudT;
    let _e425 = dist_1;
    if ((_e418 > 6050f) || ((_e421 > 0f) && (_e424 < _e425))) {
        {
            let _e429 = eye_3;
            let _e430 = dir_6;
            let _e432 = cloudT;
            spot = (_e429 + (_e430 * max(0f, _e432)));
            let _e437 = spot;
            let _e438 = earthNormal(_e437);
            cloudNormal = _e438;
            let _e439 = surfaceKm;
            footprintKm_2 = _e439;
            let _e441 = cloudT;
            if (_e441 > 0f) {
                let _e444 = dir_6;
                let _e445 = spot;
                let _e446 = cloudT;
                let _e451 = earthFootprint(_e444, _e445, _e446, vec3(1f), (&footprintKm_2));
                cloudGradient = _e451;
            }
            let _e452 = cloudNormal;
            let _e453 = uvmap(_e452);
            pc = _e453;
            let _e455 = p_35;
            let _e456 = L;
            let _e459 = mu_5;
            let _e465 = earthNormal((_e455 + ((_e456 * 0.00106f) / vec3(max(_e459, 0.14f)))));
            let _e466 = uvmap(_e465);
            shadow_1 = _e466;
            let _e468 = blendWeather;
            if (_e468 > 0.5f) {
                let _e471 = age_7;
                local_31 = _e471.y;
            } else {
                let _e473 = age_7;
                local_31 = _e473.x;
            }
            let _e476 = local_31;
            timeA = _e476;
            let _e478 = pc;
            let _e479 = timeA;
            let _e480 = earthDrift(_e478, _e479);
            uvC = _e480;
            let _e481 = shadow_1;
            let _e482 = timeA;
            let _e483 = earthDrift(_e481, _e482);
            shA = _e483;
            let _e485 = uvC;
            let _e486 = cloudGradient;
            let _e487 = cloud_4(_e485, _e486);
            cover = _e487;
            let _e488 = shA;
            let _e489 = cloudGradient;
            let _e490 = rawCloud(_e488, _e489);
            shade_1 = _e490;
            let _e492 = other;
            if (_e492 > 0.001f) {
                {
                    let _e495 = blendWeather;
                    if (_e495 > 0.5f) {
                        let _e498 = age_7;
                        local_32 = _e498.x;
                    } else {
                        let _e500 = age_7;
                        local_32 = _e500.y;
                    }
                    let _e503 = local_32;
                    timeB = _e503;
                    let _e505 = pc;
                    let _e506 = timeB;
                    let _e507 = earthDrift(_e505, _e506);
                    uvB = _e507;
                    let _e508 = cover;
                    let _e509 = uvB;
                    let _e510 = cloudGradient;
                    let _e511 = cloud_4(_e509, _e510);
                    let _e512 = other;
                    cover = mix(_e508, _e511, _e512);
                    let _e514 = shade_1;
                    let _e515 = shadow_1;
                    let _e516 = timeB;
                    let _e517 = earthDrift(_e515, _e516);
                    let _e518 = cloudGradient;
                    let _e519 = rawCloud(_e517, _e518);
                    let _e520 = other;
                    shade_1 = mix(_e514, _e519, _e520);
                }
            }
            let _e522 = dir_6;
            let _e524 = layerDist(_e522, 0.00187f);
            highT = _e524;
            let _e526 = eye_3;
            let _e527 = dir_6;
            let _e529 = highT;
            let _e533 = earthNormal((_e526 + (_e527 * max(0f, _e529))));
            let _e534 = uvmap(_e533);
            top = _e534;
            let _e536 = top;
            let _e537 = timeA;
            let _e538 = highDrift(_e536, _e537);
            high_3 = _e538;
            let _e540 = high_3;
            let _e541 = cloudGradient;
            let _e542 = rawCloud(_e540, _e541);
            cirrus = _e542;
            let _e544 = high_3;
            let _e546 = shadow_1;
            let _e547 = pc;
            let _e551 = cloudGradient;
            let _e552 = rawCloud((_e544 + (1.87f * (_e546 - _e547))), _e551);
            thinShade = _e552;
            let _e554 = other;
            if (_e554 > 0.001f) {
                {
                    let _e557 = top;
                    let _e558 = blendWeather;
                    if (_e558 > 0.5f) {
                        let _e561 = age_7;
                        local_33 = _e561.x;
                    } else {
                        let _e563 = age_7;
                        local_33 = _e563.y;
                    }
                    let _e566 = local_33;
                    let _e567 = highDrift(_e557, _e566);
                    highB = _e567;
                    let _e569 = cirrus;
                    let _e570 = highB;
                    let _e571 = cloudGradient;
                    let _e572 = rawCloud(_e570, _e571);
                    let _e573 = other;
                    cirrus = mix(_e569, _e572, _e573);
                    let _e575 = thinShade;
                    let _e576 = highB;
                    let _e578 = shadow_1;
                    let _e579 = pc;
                    let _e583 = cloudGradient;
                    let _e584 = rawCloud((_e576 + (1.87f * (_e578 - _e579))), _e583);
                    let _e585 = other;
                    thinShade = mix(_e575, _e584, _e585);
                }
            }
            let _e587 = cover;
            let _e591 = cirrus;
            let _e595 = cover;
            let _e599 = sat((_e587 + ((0.234f * smoothstep(0.16f, 0.76f, _e591)) * (1f - _e595))));
            cover = _e599;
            let _e600 = pc;
            let _e601 = cycloneOffset(_e600);
            core_2 = _e601;
            let _e603 = core_2;
            let _e605 = core_2;
            if (dot(_e603.xy, _e605.xy) < 1.36f) {
                {
                    let _e610 = core_2;
                    let _e611 = footprintKm_2;
                    let _e612 = cycloneCloud(_e610, _e611);
                    tropical = _e612;
                    let _e613 = cover;
                    let _e614 = tropical;
                    let _e616 = tropical;
                    cover = mix(_e613, _e614.y, _e616.x);
                    let _e619 = shadow_1;
                    let _e620 = cycloneOffset(_e619);
                    let _e621 = footprintKm_2;
                    let _e622 = cycloneCloud(_e620, _e621);
                    dark_3 = _e622;
                    let _e624 = shade_1;
                    let _e625 = dark_3;
                    let _e627 = dark_3;
                    shade_1 = mix(_e624, _e625.y, _e627.x);
                }
            }
            let _e633 = footprintKm_2;
            weatherDetail = (1f - smoothstep(27f, 152f, _e633));
            let _e637 = pc;
            let _e638 = advectedWeather(_e637);
            let _e639 = weatherDetail;
            advected = (_e638 * _e639);
            let _e642 = cover;
            let _e643 = advected;
            let _e646 = advected;
            let _e650 = advectedCloud(_e642, (_e643.x + (0.21f * _e646.y)));
            cover = _e650;
            let _e653 = advected;
            let _e658 = cirrus;
            veil_1 = (smoothstep(0.14f, 0.66f, _e653.z) * smoothstep(0.03f, 0.38f, _e658));
            let _e662 = cover;
            let _e664 = veil_1;
            let _e667 = cover;
            cover = (_e662 + ((0.14f * _e664) * (1f - _e667)));
            let _e671 = shadow_1;
            let _e672 = advectedWeather(_e671);
            let _e673 = weatherDetail;
            shadowField = (_e672 * _e673);
            let _e676 = shade_1;
            let _e677 = shadowField;
            let _e680 = shadowField;
            let _e684 = advectedCloud(_e676, (_e677.x + (0.17f * _e680.y)));
            shade_1 = _e684;
            let _e685 = thinShade;
            let _e686 = shadowField;
            let _e688 = advectedCloud(_e685, _e686.z);
            thinShade = _e688;
            let _e691 = shade_1;
            let _e693 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e691 + (0.114f * _e693)));
        }
    }
    let _e708 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e708)));
    let _e713 = L;
    let _e714 = dir_6;
    let _e716 = earthNormal((_e713 - _e714));
    h_5 = _e716;
    let _e718 = n_4;
    let _e719 = h_5;
    let _e721 = sat(dot(_e718, _e719));
    let _e723 = earthPow(_e721, 104f);
    let _e726 = n_4;
    let _e727 = h_5;
    let _e729 = sat(dot(_e726, _e727));
    let _e731 = earthPow(_e729, 920f);
    spec = ((_e723 * 0.55f) + (_e731 * 0.5f));
    let _e736 = detail_1;
    let _e737 = near;
    if (_e736 && (_e737 > 0.02f)) {
        {
            let _e741 = uv_31;
            let _e749 = surfaceGradient;
            let _e750 = fbm((_e741 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e749);
            chop = _e750;
            let _e752 = spec;
            let _e755 = chop;
            spec = (_e752 * (0.83f + (0.33f * _e755)));
            let _e759 = base;
            let _e761 = chop;
            let _e766 = near;
            base = (_e759 * (1f + (((_e761 - 0.5f) * 0.24f) * _e766)));
        }
    }
    let _e770 = base;
    let _e773 = mu_5;
    let _e774 = sat(_e773);
    let _e779 = sunColor;
    let _e785 = spec;
    let _e787 = water;
    let _e790 = f_5;
    let _e794 = daylight;
    let _e798 = cloudShadow;
    surface = ((((_e770 * (0.63f + (0.59f * sqrt(_e774)))) + ((((_e779 * vec3<f32>(1f, 0.89f, 0.71f)) * _e785) * _e787) * (0.38f + _e790))) * _e794) * (1f - (0.68f * _e798)));
    let _e803 = surface;
    let _e804 = sunColor;
    let _e806 = ambient;
    let _e808 = daylight;
    let _e812 = base;
    let _e816 = night;
    surface = ((((_e803 * _e804) + (_e806 * (1f - _e808))) + (_e812 * 0.038f)) + _e816);
    let _e818 = altitude;
    if (_e818 > 8500f) {
        {
            let _e821 = L;
            let _e822 = cloudNormal;
            cloudSun = dot(_e821, _e822);
            let _e825 = cloudNormal;
            let _e827 = L;
            let _e830 = earthNormal((_e825 + (0.0035f * _e827)));
            let _e831 = uvmap(_e830);
            let _e832 = cloudNormal;
            let _e833 = uvmap(_e832);
            ld = (_e831 - _e833);
            let _e837 = uvC;
            let _e838 = ld;
            let _e842 = cloudGradient;
            let _e843 = rawCloud((_e837 + (_e838 * 0.4f)), _e842);
            let _e846 = uvC;
            let _e847 = ld;
            let _e851 = cloudGradient;
            let _e852 = rawCloud((_e846 + (_e847 * 1.34f)), _e851);
            ahead = ((0.64f * _e843) + (0.3f * _e852));
            let _e856 = other;
            if (_e856 > 0.001f) {
                let _e859 = ahead;
                let _e861 = uvB;
                let _e862 = ld;
                let _e866 = cloudGradient;
                let _e867 = rawCloud((_e861 + (_e862 * 0.4f)), _e866);
                let _e870 = uvB;
                let _e871 = ld;
                let _e875 = cloudGradient;
                let _e876 = rawCloud((_e870 + (_e871 * 1.34f)), _e875);
                let _e879 = other;
                ahead = mix(_e859, ((0.64f * _e867) + (0.3f * _e876)), _e879);
            }
            let _e883 = cover;
            let _e886 = ahead;
            let _e888 = sat(((0.71f + (0.94f * _e883)) - _e886));
            shading = _e888;
            let _e890 = shading;
            let _e891 = tropical;
            let _e893 = tropical;
            shading = mix(_e890, _e891.z, _e893.x);
            let _e900 = sunColor;
            let _e903 = shading;
            let _e909 = cloudSun;
            let _e910 = sat(_e909);
            let _e915 = sunlit;
            let _e919 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e900 * (0.52f + (0.7f * _e903))) * (0.69f + (0.44f * sqrt(_e910)))), vec3((_e915 * smoothstep(-0.13f, 0.22f, _e919))));
            let _e925 = clouds_1;
            let _e926 = night;
            clouds_1 = (_e925 + (_e926 * 0.18f));
            let _e934 = cover;
            let _e937 = earthPow(max(0f, _e934), 1.39f);
            density_4 = (1f - exp((-3.85f * _e937)));
            let _e942 = surface;
            let _e943 = clouds_1;
            let _e944 = density_4;
            let _e947 = altitude;
            surface = mix(_e942, _e943, vec3((_e944 * smoothstep(8500f, 27000f, _e947))));
        }
    }
    let _e953 = n_4;
    let _e954 = dir_6;
    let _e957 = sat(-(dot(_e953, _e954)));
    horizon = (1f - _e957);
    let _e963 = horizon;
    airMass = (1f / max(0.045f, (1f - _e963)));
    let _e971 = airMass;
    let _e974 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e971) * min(1f, (_e974 / 20f)))));
    let _e992 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e992)));
    let _e1000 = mu_5;
    let _e1002 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e1000) * _e1002);
    let _e1009 = scatter;
    let _e1010 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e1009, vec3(_e1010));
    let _e1013 = scatter;
    let _e1021 = mu_5;
    let _e1028 = horizon;
    scatter = (_e1013 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e1021 + 0.052f))))) * _e1028));
    let _e1031 = surface;
    let _e1032 = scatter;
    let _e1033 = skyAmount;
    let _e1036 = altitude;
    surface = mix(_e1031, _e1032, vec3((_e1033 * smoothstep(27000f, 98000f, _e1036))));
    let _e1041 = surface;
    let _e1046 = horizon;
    let _e1048 = earthPow(_e1046, 14f);
    let _e1050 = terminator;
    let _e1054 = altitude;
    surface = (_e1041 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * _e1048) * _e1050) * smoothstep(27000f, 98000f, _e1054)));
    let _e1058 = surface;
    return _e1058;
}

fn transparency(h_6: f32, mu_6: f32) -> vec3<f32> {
    var h_7: f32;
    var mu_7: f32;
    var uv_32: vec2<f32>;
    var s_4: vec3<f32>;

    h_7 = h_6;
    mu_7 = mu_6;
    let _e157 = mu_7;
    let _e160 = mu_7;
    let _e165 = h_7;
    uv_32 = vec2<f32>((0.5f + ((0.5f * sign(_e157)) * sqrt(abs(_e160)))), sqrt(clamp((_e165 / 106f), 0f, 1f)));
    let _e174 = uv_32;
    let _e187 = textureSampleLevel(pv_solarDepth_texture, pv_solarDepth_sampler, (((_e174 * vec2<f32>(383f, 95f)) + vec2(0.5f)) / vec2<f32>(384f, 96f)), 0f);
    s_4 = _e187.xyz;
    let _e190 = s_4;
    let _e191 = s_4;
    return (_e190 * _e191);
}

fn skyRadiance(rd_4: vec3<f32>, n_5: vec3<f32>, underside: vec3<f32>, h_8: f32, elev: f32, path: f32, hit: bool) -> vec3<f32> {
    var rd_5: vec3<f32>;
    var n_6: vec3<f32>;
    var underside_1: vec3<f32>;
    var h_9: f32;
    var elev_1: f32;
    var path_1: f32;
    var hit_1: bool;
    var R: vec3<f32> = vec3<f32>(0.005802f, 0.013558f, 0.0331f);
    var O: vec3<f32> = vec3<f32>(0.00065f, 0.001881f, 0.000085f);
    var M: f32 = 0.003996f;
    var ca: f32;
    var sunH: f32;
    var day_1: f32;
    var phaseR: f32;
    var phaseM: f32;
    var rv: f32;
    var halfB: f32;
    var stop: f32;
    var bias: f32;
    var local_34: i32;
    var steps: i32;
    var through: vec3<f32> = vec3(1f);
    var sky: vec3<f32> = vec3(0f);
    var last: f32 = 0f;
    var i_3: i32 = 1i;
    var u_4: f32;
    var limit: f32;
    var t_8: f32;
    var ds: f32;
    var r_10: f32;
    var alt: f32;
    var solar: f32;
    var air: f32;
    var dust_1: f32;
    var ozone: f32;
    var ray_5: vec3<f32>;
    var ext: vec3<f32>;
    var attenuation: vec3<f32>;
    var incoming_1: vec3<f32>;
    var diffuse: vec3<f32>;
    var lightScat: vec3<f32>;
    var bend: f32;
    var incomingRay: vec3<f32>;
    var disk_1: f32;
    var result: vec3<f32>;
    var airglow: f32;

    rd_5 = rd_4;
    n_6 = n_5;
    underside_1 = underside;
    h_9 = h_8;
    elev_1 = elev;
    path_1 = path;
    hit_1 = hit;
    let _e177 = rd_5;
    let _e178 = light;
    ca = clamp(dot(_e177, _e178), -1f, 1f);
    let _e185 = n_6;
    let _e186 = light;
    sunH = dot(_e185, _e186);
    let _e192 = sunH;
    let _e194 = sunlit;
    day_1 = (smoothstep(-0.125f, 0.13f, _e192) * _e194);
    let _e199 = ca;
    let _e200 = ca;
    phaseR = (0.0596831f * (1f + (_e199 * _e200)));
    let _e209 = ca;
    phaseM = (0.0286479f / pow(max(0.04f, (1.64f - (1.6f * _e209))), 1.5f));
    let _e218 = h_9;
    rv = (6371f + _e218);
    let _e221 = rv;
    let _e222 = elev_1;
    halfB = (_e221 * _e222);
    let _e226 = halfB;
    let _e227 = halfB;
    let _e230 = h_9;
    let _e233 = h_9;
    let _e239 = halfB;
    stop = (sqrt(max(0f, ((_e226 * _e227) + ((106f - _e230) * (12848f + _e233))))) - _e239);
    let _e242 = hit_1;
    if _e242 {
        let _e243 = stop;
        let _e244 = path_1;
        stop = min(_e243, _e244);
    }
    let _e246 = elev_1;
    bias = (clamp((_e246 * 8f), -1f, 1f) * 0.92f);
    let _e256 = detail_1;
    if _e256 {
        local_34 = 13i;
    } else {
        local_34 = 8i;
    }
    let _e260 = local_34;
    steps = _e260;
    loop {
        let _e272 = i_3;
        if !((_e272 <= 13i)) {
            break;
        }
        {
            let _e279 = i_3;
            let _e280 = steps;
            if (_e279 > _e280) {
                break;
            }
            let _e282 = i_3;
            let _e284 = steps;
            u_4 = (f32(_e282) / f32(_e284));
            let _e288 = stop;
            let _e289 = u_4;
            let _e292 = bias;
            let _e294 = u_4;
            limit = ((_e288 * _e289) * (1f - (_e292 * (1f - _e294))));
            let _e301 = last;
            let _e302 = limit;
            t_8 = (0.5f * (_e301 + _e302));
            let _e306 = limit;
            let _e307 = last;
            ds = (_e306 - _e307);
            let _e310 = limit;
            last = _e310;
            let _e312 = rv;
            let _e313 = rv;
            let _e315 = t_8;
            let _e317 = halfB;
            let _e319 = t_8;
            r_10 = sqrt(max(1f, ((_e312 * _e313) + (_e315 * ((2f * _e317) + _e319)))));
            let _e327 = r_10;
            alt = max(0f, (_e327 - 6371f));
            let _e332 = rv;
            let _e333 = sunH;
            let _e335 = t_8;
            let _e336 = ca;
            let _e339 = r_10;
            solar = clamp((((_e332 * _e333) + (_e335 * _e336)) / _e339), -1f, 1f);
            let _e346 = alt;
            air = exp((-(_e346) * 0.125f));
            let _e352 = alt;
            dust_1 = exp((-(_e352) / 1.2f));
            let _e360 = alt;
            ozone = max(0f, (1f - (abs((_e360 - 25f)) / 15f)));
            let _e369 = R;
            let _e370 = air;
            ray_5 = (_e369 * _e370);
            let _e373 = ray_5;
            let _e375 = dust_1;
            let _e379 = ozone;
            let _e380 = O;
            ext = ((_e373 + vec3((0.008396f * _e375))) + (_e379 * _e380));
            let _e386 = ds;
            let _e388 = ext;
            attenuation = exp(((-0.5f * _e386) * _e388));
            let _e392 = alt;
            let _e393 = solar;
            let _e394 = transparency(_e392, _e393);
            let _e395 = sunlit;
            incoming_1 = (_e394 * _e395);
            let _e402 = day_1;
            diffuse = (vec3<f32>(0.009f, 0.013f, 0.024f) * _e402);
            let _e405 = incoming_1;
            let _e406 = phaseR;
            let _e407 = ray_5;
            let _e409 = M;
            let _e410 = phaseM;
            let _e412 = dust_1;
            let _e417 = diffuse;
            let _e418 = ray_5;
            let _e419 = M;
            let _e420 = dust_1;
            lightScat = ((_e405 * ((_e406 * _e407) + vec3(((_e409 * _e410) * _e412)))) + (_e417 * (_e418 + vec3((_e419 * _e420)))));
            let _e427 = through;
            let _e428 = attenuation;
            through = (_e427 * _e428);
            let _e430 = sky;
            let _e431 = ds;
            let _e432 = through;
            let _e434 = lightScat;
            sky = (_e430 + ((_e431 * _e432) * _e434));
            let _e437 = through;
            let _e438 = attenuation;
            through = (_e437 * _e438);
        }
        continuing {
            let _e276 = i_3;
            i_3 = (_e276 + 1i);
        }
    }
    let _e440 = sky;
    sky = (_e440 * vec3<f32>(12.6f, 13.8f, 15.2f));
    let _e446 = hit_1;
    if !(_e446) {
        {
            let _e449 = through;
            let _e457 = sunH;
            skyTransmission = ((0.82f * _e449.y) * (1f - smoothstep(-0.19f, -0.045f, _e457)));
            let _e461 = rv;
            let _e464 = halfB;
            let _e467 = bendAir((_e461 / 6371f), (_e464 / 6371f));
            bend = _e467;
            let _e469 = rd_5;
            let _e470 = n_6;
            let _e471 = elev_1;
            let _e472 = rd_5;
            let _e475 = bend;
            let _e479 = elev_1;
            let _e480 = elev_1;
            incomingRay = normalize((_e469 - ((_e470 - (_e471 * _e472)) * (_e475 / max(0.01f, sqrt(max(0f, (1f - (_e479 * _e480)))))))));
            let _e494 = incomingRay;
            let _e495 = light;
            disk_1 = (1f - smoothstep(0.0041f, 0.0051f, length((_e494 - _e495))));
            let _e501 = sky;
            let _e506 = sunlit;
            let _e508 = through;
            let _e510 = disk_1;
            let _e515 = ca;
            let _e518 = earthPow(max(0f, _e515), 280f);
            sky = (_e501 + (((vec3<f32>(1f, 0.925f, 0.8f) * _e506) * _e508) * ((_e510 * 7.5f) + (0.25f * _e518))));
        }
    }
    let _e524 = sky;
    result = (vec3(1f) - exp(-(_e524)));
    let _e530 = hit_1;
    if _e530 {
        let _e531 = result;
        let _e532 = underside_1;
        let _e533 = underside_1;
        let _e535 = through;
        result = (_e531 + ((_e532 * _e533) * _e535));
    }
    let _e538 = elev_1;
    let _e545 = day_1;
    airglow = (exp((-(abs(_e538)) * 6f)) * (1f - _e545));
    let _e549 = result;
    let _e555 = through;
    let _e563 = airglow;
    result = (_e549 + ((vec3<f32>(0.00021f, 0.00058f, 0.0013f) * (vec3(1f) - _e555)) + (vec3<f32>(0.00046f, 0.00174f, 0.0023f) * _e563)));
    let _e569 = result;
    return sqrt(max(vec3(0f), _e569));
}

fn coastalAir(rd_6: vec3<f32>, up: vec3<f32>, sky_1: vec3<f32>, h_10: f32, v_2: f32, path_2: f32, hit_2: bool) -> vec3<f32> {
    var rd_7: vec3<f32>;
    var up_1: vec3<f32>;
    var sky_2: vec3<f32>;
    var h_11: f32;
    var v_3: f32;
    var path_3: f32;
    var hit_3: bool;
    var east_1: vec3<f32>;
    var south: vec3<f32>;
    var ray_6: vec3<f32>;
    var sun: vec3<f32>;
    var day_2: f32;
    var dusk_1: f32;
    var forward: f32;
    var low: vec3<f32>;
    var marine: f32;
    var local_35: f32;
    var a_17: f32;
    var local_36: f32;
    var b_3: f32;
    var local_37: f32;
    var now: f32;
    var wind_1: vec2<f32>;
    var side: f32;
    var trans: f32 = 1f;
    var lit: vec3<f32> = vec3(0f);
    var lengthKm: f32;
    var local_38: i32;
    var steps_1: i32;
    var stride: f32;
    var jitter: vec4<f32>;
    var m: f32;
    var j: i32 = 0i;
    var fj: f32;
    var q_10: f32;
    var d_4: f32;
    var z_1: f32;
    var ground: vec2<f32>;
    var xy_1: vec2<f32>;
    var p_36: vec3<f32>;
    var area: f32;
    var mass: f32;
    var uv_33: vec3<f32>;
    var loft: vec2<f32>;
    var cushion: f32;
    var base_1: f32;
    var lid: f32;
    var rise: f32;
    var cap_1: f32;
    var runway: f32;
    var weight_1: f32;
    var wisps: vec2<f32>;
    var body: f32;
    var density_5: f32;
    var high_4: f32;
    var cover_1: vec2<f32>;
    var nearShade: f32;
    var deep_2: f32;
    var shadow_2: f32;
    var paint_3: vec3<f32>;
    var haze_1: f32;
    var width_5: f32;
    var alpha_1: f32;
    var fade_1: f32;

    rd_7 = rd_6;
    up_1 = up;
    sky_2 = sky_1;
    h_11 = h_10;
    v_3 = v_2;
    path_3 = path_2;
    hit_3 = hit_2;
    let _e165 = h_11;
    if (_e165 >= 23f) {
        let _e168 = sky_2;
        return _e168;
    }
    let _e169 = up_1;
    let _e173 = up_1;
    east_1 = normalize(vec3<f32>(-(_e169.z), 0.0000001f, _e173.x));
    let _e178 = east_1;
    let _e179 = up_1;
    south = cross(_e178, _e179);
    let _e182 = rd_7;
    let _e183 = east_1;
    let _e185 = rd_7;
    let _e186 = south;
    let _e188 = v_3;
    ray_6 = vec3<f32>(dot(_e182, _e183), dot(_e185, _e186), _e188);
    let _e191 = light;
    let _e192 = east_1;
    let _e194 = light;
    let _e195 = south;
    let _e197 = light;
    let _e198 = up_1;
    sun = vec3<f32>(dot(_e191, _e192), dot(_e194, _e195), dot(_e197, _e198));
    let _e205 = sun;
    let _e208 = sunlit;
    day_2 = (smoothstep(-0.088f, 0.14f, _e205.z) * _e208);
    let _e214 = sun;
    dusk_1 = (1f - smoothstep(0.045f, 0.41f, _e214.z));
    let _e220 = rd_7;
    let _e221 = light;
    forward = pow(max(0f, dot(_e220, _e221)), 8f);
    let _e231 = day_2;
    low = ((vec3<f32>(0.83f, 0.88f, 0.938f) * _e231) + vec3<f32>(0.018f, 0.026f, 0.049f));
    let _e239 = low;
    let _e246 = dusk_1;
    low = (_e239 * mix(vec3(1f), vec3<f32>(1.35f, 0.86f, 0.625f), vec3(_e246)));
    let _e252 = v_3;
    let _e258 = h_11;
    marine = (exp((-19f * abs(_e252))) * exp((-0.235f * _e258)));
    let _e263 = sky_2;
    let _e264 = low;
    let _e266 = marine;
    sky_2 = mix(_e263, _e264, vec3((0.54f * _e266)));
    let _e270 = h_11;
    let _e273 = v_3;
    let _e277 = h_11;
    let _e280 = v_3;
    if (((_e270 > 4.8f) && (_e273 >= 0f)) || ((_e277 < 1.01f) && (_e280 <= 0f))) {
        let _e285 = sky_2;
        return _e285;
    }
    let _e287 = v_3;
    if (_e287 >= 0f) {
        let _e291 = h_11;
        let _e294 = v_3;
        local_35 = ((1f - _e291) / max(0.002f, (_e294 + 0.004f)));
    } else {
        let _e299 = h_11;
        let _e303 = v_3;
        local_35 = ((_e299 - 4.8f) / max(0.01f, -(_e303)));
    }
    let _e308 = local_35;
    a_17 = max(0f, _e308);
    let _e311 = v_3;
    if (_e311 >= 0f) {
        let _e315 = h_11;
        let _e318 = v_3;
        local_36 = ((4.8f - _e315) / max(0.002f, _e318));
    } else {
        let _e321 = h_11;
        let _e325 = v_3;
        local_36 = ((_e321 - 0.96f) / max(0.001f, -(_e325)));
    }
    let _e330 = local_36;
    b_3 = _e330;
    let _e332 = b_3;
    let _e333 = hit_3;
    if _e333 {
        let _e334 = path_3;
        local_37 = _e334;
    } else {
        local_37 = 90f;
    }
    let _e337 = local_37;
    b_3 = min(_e332, _e337);
    let _e339 = b_3;
    let _e340 = a_17;
    if (_e339 <= _e340) {
        let _e342 = sky_2;
        return _e342;
    }
    let _e343 = launchSite;
    now = _e343.z;
    let _e350 = now;
    wind_1 = ((vec2<f32>(4.87f, -1.23f) * _e350) * 0.001f);
    let _e358 = sun;
    let _e359 = ray_6;
    side = smoothstep(-0.2f, 0.7f, dot(_e358, _e359));
    let _e368 = b_3;
    let _e369 = a_17;
    lengthKm = (_e368 - _e369);
    let _e372 = detail_1;
    if _e372 {
        local_38 = 28i;
    } else {
        local_38 = 18i;
    }
    let _e376 = local_38;
    steps_1 = _e376;
    let _e378 = lengthKm;
    if (_e378 > 16f) {
        let _e381 = steps_1;
        steps_1 = (_e381 + 6i);
    }
    let _e384 = lengthKm;
    let _e385 = steps_1;
    stride = (_e384 / f32(_e385));
    let _e389 = pv_fragCoord;
    let _e395 = textureSampleLevel(pv_rayOffsets_texture, pv_rayOffsets_sampler, (_e389.xy / vec2(64f)), 0f);
    jitter = (_e395 - vec4(0.5f));
    let _e403 = lengthKm;
    m = (0.54f * smoothstep(7f, 32f, _e403));
    loop {
        let _e409 = j;
        if !((_e409 < 34i)) {
            break;
        }
        {
            let _e416 = j;
            let _e417 = steps_1;
            let _e419 = trans;
            if ((_e416 >= _e417) || (_e419 < 0.012f)) {
                break;
            }
            let _e423 = j;
            fj = f32(_e423);
            let _e426 = fj;
            let _e430 = j;
            let _e434 = jitter[(_e430 & 3i)];
            let _e437 = steps_1;
            q_10 = (((_e426 + 0.5f) + (0.49f * _e434)) / f32(_e437));
            let _e441 = a_17;
            let _e442 = lengthKm;
            let _e443 = q_10;
            let _e446 = m;
            let _e447 = q_10;
            d_4 = (_e441 + ((_e442 * _e443) * (1f + (_e446 * (_e447 - 1f)))));
            let _e455 = h_11;
            let _e456 = d_4;
            let _e457 = v_3;
            let _e460 = d_4;
            let _e461 = d_4;
            let _e464 = v_3;
            let _e465 = v_3;
            z_1 = ((_e455 + (_e456 * _e457)) + (((_e460 * _e461) * (1f - (_e464 * _e465))) * 0.00007848f));
            let _e473 = z_1;
            let _e476 = z_1;
            if ((_e473 < 1.01f) || (_e476 > 4.8f)) {
                continue;
            }
            let _e480 = launchSite;
            let _e482 = ray_6;
            let _e484 = d_4;
            ground = (_e480.xy + (_e482.xy * _e484));
            let _e488 = ground;
            let _e489 = wind_1;
            let _e492 = z_1;
            let _e495 = z_1;
            xy_1 = ((_e488 - _e489) - vec2<f32>((0.24f * _e492), (0.084f * sin((_e495 * 1.6f)))));
            let _e503 = xy_1;
            let _e504 = z_1;
            p_36 = (vec3<f32>(_e503.x, _e503.y, _e504) + vec3<f32>(3.21f, 6.51f, -1.47f));
            let _e515 = p_36;
            let _e518 = (_e515.xy * 0.108f);
            let _e523 = noise3_(vec3<f32>(_e518.x, _e518.y, 0.17f));
            area = _e523;
            let _e525 = p_36;
            let _e529 = area;
            let _e532 = area;
            let _e534 = now;
            let _e540 = noise3_(((_e525 * 0.383f) + vec3<f32>((0.23f * _e529), (0.46f * _e532), (-(_e534) * 0.001f))));
            mass = _e540;
            let _e542 = p_36;
            let _e545 = mass;
            uv_33 = ((_e542 * 0.116f) + vec3((_e545 * 0.039f)));
            let _e551 = uv_33;
            let _e552 = stride;
            let _e560 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e551, clamp(((_e552 * 0.39f) - 0.27f), 0f, 1.5f));
            loft = _e560.xy;
            let _e564 = area;
            let _e567 = mass;
            let _e571 = loft;
            cushion = (((0.44f * _e564) + (0.32f * _e567)) + (0.24f * _e571.x));
            let _e578 = mass;
            let _e584 = loft;
            base_1 = ((1.36f + (0.32f * (_e578 - 0.5f))) + (0.19f * (_e584.y - 0.5f)));
            let _e591 = base_1;
            let _e597 = cushion;
            lid = ((_e591 + 0.23f) + (3.01f * smoothstep(0.42f, 0.78f, _e597)));
            let _e602 = base_1;
            let _e605 = base_1;
            let _e608 = z_1;
            rise = smoothstep((_e602 - 0.23f), (_e605 + 0.24f), _e608);
            let _e612 = lid;
            let _e615 = lid;
            let _e618 = z_1;
            cap_1 = (1f - smoothstep((_e612 - 0.46f), (_e615 + 0.19f), _e618));
            let _e624 = ground;
            runway = smoothstep(1.75f, 4.7f, length(_e624));
            let _e628 = rise;
            let _e629 = cap_1;
            let _e631 = runway;
            weight_1 = ((_e628 * _e629) * _e631);
            let _e634 = weight_1;
            let _e637 = cushion;
            if ((_e634 < 0.003f) || (_e637 < 0.354f)) {
                continue;
            }
            let _e641 = p_36;
            let _e645 = loft;
            let _e651 = now;
            let _e656 = d_4;
            let _e664 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (((_e641.yzx * 0.46f) + vec3((_e645.x * 0.056f))) + vec3((_e651 * 0.00023f))), clamp(((_e656 * 0.042f) - 0.48f), 0f, 2.8f));
            wisps = _e664.xy;
            let _e667 = cushion;
            let _e669 = loft;
            let _e678 = wisps;
            body = ((_e667 + (0.129f * (_e669.y - 0.5f))) + dot(vec2<f32>(0.119f, 0.078f), (_e678 - vec2(0.5f))));
            let _e685 = weight_1;
            let _e688 = body;
            density_5 = (_e685 * smoothstep(0.496f, 0.649f, _e688));
            let _e692 = density_5;
            if (_e692 < 0.001f) {
                continue;
            }
            let _e695 = base_1;
            let _e696 = lid;
            let _e699 = z_1;
            high_4 = smoothstep(_e695, (_e696 + 0.01f), _e699);
            let _e702 = uv_33;
            let _e703 = sun;
            let _e708 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e702 + (_e703 * 0.048f)), 0.5f);
            cover_1 = _e708.xy;
            let _e711 = body;
            let _e714 = cover_1;
            let _e715 = loft;
            let _e724 = sat((((_e711 * 1.4f) + dot((_e714 - _e715), vec2<f32>(0.88f, 0.16f))) - 0.34f));
            nearShade = _e724;
            let _e726 = p_36;
            let _e729 = sun;
            let _e734 = area;
            let _e737 = area;
            let _e739 = now;
            let _e745 = noise3_((((_e726 * 0.383f) + (_e729 * 0.51f)) + vec3<f32>((0.23f * _e734), (0.46f * _e737), (-(_e739) * 0.001f))));
            deep_2 = _e745;
            let _e748 = nearShade;
            let _e752 = deep_2;
            let _e753 = mass;
            let _e759 = high_4;
            let _e763 = rise;
            let _e766 = sat(((((0.46f + (_e748 * 0.81f)) + ((_e752 - _e753) * 1.31f)) - (0.53f * _e759)) - (0.18f * _e763)));
            shadow_2 = _e766;
            let _e776 = shadow_2;
            paint_3 = mix(vec3<f32>(1.055f, 1.036f, 0.993f), vec3<f32>(0.394f, 0.488f, 0.614f), vec3(_e776));
            let _e780 = paint_3;
            let _e783 = high_4;
            let _e787 = wisps;
            paint_3 = (_e780 * ((0.86f + (0.25f * _e783)) + (0.085f * _e787.y)));
            let _e792 = paint_3;
            let _e797 = forward;
            let _e800 = shadow_2;
            let _e806 = side;
            paint_3 = (_e792 + (((vec3<f32>(0.32f, 0.259f, 0.166f) * _e797) * pow((1f - _e800), 2f)) + vec3((0.047f * _e806))));
            let _e811 = paint_3;
            let _e818 = dusk_1;
            paint_3 = (_e811 * mix(vec3(1f), vec3<f32>(1.28f, 0.764f, 0.567f), vec3(_e818)));
            let _e822 = paint_3;
            let _e823 = day_2;
            let _e830 = day_2;
            paint_3 = ((_e822 * _e823) + (vec3<f32>(0.018f, 0.025f, 0.048f) * (1f - _e830)));
            let _e837 = d_4;
            haze_1 = (1f - exp((-0.021f * _e837)));
            let _e842 = paint_3;
            let _e843 = low;
            let _e844 = sky_2;
            let _e848 = haze_1;
            paint_3 = mix(_e842, mix(_e843, _e844, vec3(0.42f)), vec3(_e848));
            let _e851 = stride;
            let _e853 = m;
            let _e855 = q_10;
            width_5 = (_e851 * (1f + (_e853 * ((2f * _e855) - 1f))));
            let _e863 = trans;
            let _e865 = density_5;
            let _e867 = width_5;
            alpha_1 = (_e863 * (1f - exp(((-(_e865) * _e867) * 2.15f))));
            let _e875 = lit;
            let _e876 = paint_3;
            let _e877 = alpha_1;
            lit = (_e875 + (_e876 * _e877));
            let _e880 = trans;
            let _e881 = alpha_1;
            trans = (_e880 - _e881);
        }
        continuing {
            let _e413 = j;
            j = (_e413 + 1i);
        }
    }
    let _e886 = h_11;
    fade_1 = (1f - smoothstep(8f, 23f, _e886));
    let _e890 = skyTransmission;
    let _e892 = trans;
    let _e893 = fade_1;
    skyTransmission = (_e890 * mix(1f, _e892, _e893));
    let _e896 = sky_2;
    let _e897 = lit;
    let _e898 = trans;
    let _e899 = sky_2;
    let _e902 = fade_1;
    return mix(_e896, (_e897 + (_e898 * _e899)), vec3(_e902));
}

fn lowerAir(rd_8: vec3<f32>, color: vec3<f32>, hit_4: bool, dist_2: f32) -> vec3<f32> {
    var rd_9: vec3<f32>;
    var color_1: vec3<f32>;
    var hit_5: bool;
    var dist_3: f32;
    var n_7: vec3<f32>;
    var v_4: f32;
    var day_3: f32;
    var altitudeKm: f32;
    var path_4: f32;
    var blend: f32;
    var sky_3: vec3<f32>;
    var nearCloud: f32;
    var base_2: vec3<f32>;
    var cloudMix: f32;
    var cloudAges: vec2<f32>;
    var cloudPos: vec2<f32>;
    var vortexHere: vec3<f32>;
    var tropical_1: bool;
    var local_39: f32;
    var ceiling: f32;
    var weatherHere: f32;
    var local_40: f32;
    var start: f32;
    var local_41: f32;
    var stop_1: f32;
    var east_2: vec3<f32>;
    var north: vec3<f32>;
    var across: vec2<f32>;
    var a_18: f32;
    var b_4: f32;
    var c_3: f32;
    var enter: f32;
    var jitter_1: vec4<f32>;
    var alpha_2: f32 = 0f;
    var cloudcol: vec3<f32> = vec3(0f);
    var local_42: i32;
    var samples: i32;
    var local_43: i32;
    var stepKm: f32;
    var tropicalField: vec4<f32> = vec4(0f);
    var advected_1: vec3<f32>;
    var wind_2: vec3<f32>;
    var skyTime: f32;
    var drift: vec3<f32>;
    var i_4: i32 = 0i;
    var shift: f32;
    var phase_4: f32;
    var weight_2: f32;
    var t_9: f32;
    var width_6: f32;
    var h_12: f32;
    var wall: f32;
    var eyeClear: f32;
    var r_11: f32;
    var pp: vec3<f32>;
    var cell_2: f32;
    var mass_1: f32;
    var bubble: f32;
    var cu_1: vec3<f32>;
    var plumes: vec2<f32>;
    var local_44: f32;
    var fibers: f32;
    var chaos: f32;
    var top_1: f32;
    var nativeWeight: f32;
    var nativeCoord: vec3<f32>;
    var nativeMip: f32;
    var billows: vec4<f32>;
    var baseCloud: f32;
    var layer: f32;
    var density_6: f32;
    var occluder: f32;
    var occludingMass: f32;
    var shadow_3: vec2<f32>;
    var relativeHeight: f32;
    var shade_2: f32;
    var sunward: vec4<f32>;
    var relief: f32;
    var bounced: f32;
    var paint_4: vec3<f32>;
    var local_45: f32;
    var curling: f32;
    var backlight: f32;
    var opacity: f32;

    rd_9 = rd_8;
    color_1 = color;
    hit_5 = hit_4;
    dist_3 = dist_2;
    let _e159 = eye_3;
    let _e162 = flatten;
    n_7 = normalize((_e159 * vec3<f32>(1f, (1f / _e162), 1f)));
    let _e169 = rd_9;
    let _e170 = n_7;
    v_4 = clamp(dot(_e169, _e170), -1f, 1f);
    let _e180 = n_7;
    let _e181 = light;
    let _e184 = sunlit;
    day_3 = (smoothstep(-0.12f, 0.2f, dot(_e180, _e181)) * _e184);
    let _e188 = altitude;
    altitudeKm = max(0f, (_e188 * 0.001f));
    let _e193 = dist_3;
    let _e194 = radius;
    path_4 = ((_e193 * _e194) * 0.001f);
    let _e202 = altitudeKm;
    blend = (1f - smoothstep(27f, 98f, _e202));
    let _e206 = blend;
    if (_e206 < 0.002f) {
        let _e209 = color_1;
        return _e209;
    }
    let _e210 = rd_9;
    let _e211 = n_7;
    let _e212 = color_1;
    let _e213 = altitudeKm;
    let _e214 = v_4;
    let _e215 = path_4;
    let _e216 = hit_5;
    let _e217 = skyRadiance(_e210, _e211, _e212, _e213, _e214, _e215, _e216);
    sky_3 = _e217;
    let _e219 = launchWeather;
    if (_e219 > 0.5f) {
        let _e222 = color_1;
        let _e223 = rd_9;
        let _e224 = n_7;
        let _e225 = sky_3;
        let _e226 = altitudeKm;
        let _e227 = v_4;
        let _e228 = path_4;
        let _e229 = hit_5;
        let _e230 = coastalAir(_e223, _e224, _e225, _e226, _e227, _e228, _e229);
        let _e231 = blend;
        return mix(_e222, _e230, vec3(_e231));
    }
    let _e237 = altitudeKm;
    nearCloud = (1f - smoothstep(9f, 29f, _e237));
    let _e241 = nearCloud;
    let _e244 = v_4;
    let _e247 = altitudeKm;
    if ((_e241 < 0.002f) || ((_e244 >= 0f) && (_e247 > 14f))) {
        let _e252 = color_1;
        let _e253 = sky_3;
        let _e254 = blend;
        return mix(_e252, _e253, vec3(_e254));
    }
    let _e257 = n_7;
    let _e258 = radius;
    let _e261 = altitudeKm;
    base_2 = (_e257 * ((_e258 * 0.001f) + _e261));
    let _e266 = weatherTime;
    let _e273 = weatherAge((_e266 / 98496f), (&cloudMix));
    cloudAges = (_e273 * 1.14f);
    let _e277 = n_7;
    let _e278 = uvmap(_e277);
    cloudPos = _e278;
    let _e280 = cloudPos;
    let _e281 = cycloneOffset(_e280);
    vortexHere = _e281;
    let _e283 = vortexHere;
    let _e285 = vortexHere;
    tropical_1 = (dot(_e283.xy, _e285.xy) < 1.86f);
    let _e291 = tropical_1;
    if _e291 {
        local_39 = 14f;
    } else {
        local_39 = 10f;
    }
    let _e295 = local_39;
    ceiling = _e295;
    let _e297 = v_4;
    let _e300 = altitudeKm;
    let _e301 = ceiling;
    if ((_e297 >= 0f) && (_e300 > _e301)) {
        let _e304 = color_1;
        let _e305 = sky_3;
        let _e306 = blend;
        return mix(_e304, _e305, vec3(_e306));
    }
    let _e309 = cloudPos;
    let _e310 = cloudAges;
    let _e312 = earthDrift(_e309, _e310.x);
    let _e314 = textureSampleLevel(pv_weather_texture, pv_weather_sampler, _e312, 0f);
    let _e316 = cloudPos;
    let _e317 = cloudAges;
    let _e319 = earthDrift(_e316, _e317.y);
    let _e321 = textureSampleLevel(pv_weather_texture, pv_weather_sampler, _e319, 0f);
    let _e323 = cloudMix;
    weatherHere = mix(_e314.x, _e321.x, _e323);
    let _e327 = v_4;
    if (_e327 > 0.011f) {
        let _e331 = altitudeKm;
        let _e333 = v_4;
        local_40 = ((0.49f - _e331) / _e333);
    } else {
        let _e335 = altitudeKm;
        let _e336 = ceiling;
        let _e338 = v_4;
        local_40 = ((_e335 - _e336) / max(-(_e338), 0.02f));
    }
    let _e344 = local_40;
    start = max(0f, _e344);
    let _e347 = hit_5;
    if _e347 {
        let _e348 = path_4;
        local_41 = _e348;
    } else {
        local_41 = 145f;
    }
    let _e351 = local_41;
    let _e352 = start;
    let _e354 = ceiling;
    let _e355 = v_4;
    stop_1 = min(_e351, (_e352 + min(130f, (_e354 / max(abs(_e355), 0.075f)))));
    let _e364 = v_4;
    if (_e364 < -0.035f) {
        let _e368 = stop_1;
        let _e369 = altitudeKm;
        let _e372 = v_4;
        stop_1 = min(_e368, (((_e369 - 0.4f) / -(_e372)) + 1f));
    }
    let _e378 = v_4;
    if (_e378 > 0.01f) {
        let _e381 = stop_1;
        let _e382 = ceiling;
        let _e383 = altitudeKm;
        let _e385 = v_4;
        stop_1 = min(_e381, ((_e382 - _e383) / _e385));
    }
    let _e388 = n_7;
    let _e392 = n_7;
    east_2 = normalize(vec3<f32>(-(_e388.z), 0.000001f, _e392.x));
    let _e397 = east_2;
    let _e398 = n_7;
    north = normalize(cross(_e397, _e398));
    let _e402 = east_2;
    let _e403 = rd_9;
    let _e405 = north;
    let _e406 = rd_9;
    across = (vec2<f32>(dot(_e402, _e403), dot(_e405, _e406)) / vec2(438f));
    let _e413 = tropical_1;
    let _e414 = vortexHere;
    let _e416 = vortexHere;
    if (_e413 && (dot(_e414.xy, _e416.xy) < 0.0016f)) {
        {
            let _e422 = across;
            let _e423 = across;
            a_18 = dot(_e422, _e423);
            let _e426 = across;
            let _e427 = vortexHere;
            b_4 = dot(_e426, _e427.xy);
            let _e431 = vortexHere;
            let _e433 = vortexHere;
            c_3 = (dot(_e431.xy, _e433.xy) - 0.0009f);
            let _e439 = b_4;
            let _e442 = b_4;
            let _e443 = b_4;
            let _e445 = a_18;
            let _e446 = c_3;
            let _e453 = a_18;
            enter = ((-(_e439) + sqrt(max(0f, ((_e442 * _e443) - (_e445 * _e446))))) / max(0.0000001f, _e453));
            let _e457 = c_3;
            if (_e457 < 0f) {
                let _e460 = start;
                let _e461 = enter;
                start = max(_e460, _e461);
            }
            let _e463 = stop_1;
            let _e464 = start;
            stop_1 = min(_e463, (_e464 + 33f));
        }
    }
    let _e468 = stop_1;
    let _e469 = start;
    if (_e468 < (_e469 + 0.001f)) {
        let _e473 = color_1;
        let _e474 = sky_3;
        let _e475 = blend;
        return mix(_e473, _e474, vec3(_e475));
    }
    let _e478 = pv_fragCoord;
    let _e484 = textureSampleLevel(pv_rayOffsets_texture, pv_rayOffsets_sampler, (_e478.xy / vec2(64f)), 0f);
    jitter_1 = (_e484 - vec4(0.5f));
    let _e494 = detail_1;
    if _e494 {
        local_42 = 25i;
    } else {
        local_42 = 15i;
    }
    let _e498 = local_42;
    samples = _e498;
    let _e500 = stop_1;
    let _e501 = start;
    if ((_e500 - _e501) > 47f) {
        let _e505 = samples;
        let _e506 = detail_1;
        if _e506 {
            local_43 = 5i;
        } else {
            local_43 = 3i;
        }
        let _e510 = local_43;
        samples = (_e505 + _e510);
    }
    let _e512 = stop_1;
    let _e513 = start;
    let _e515 = samples;
    stepKm = ((_e512 - _e513) / f32(_e515));
    let _e522 = tropical_1;
    if _e522 {
        {
            let _e523 = vortexHere;
            let _e525 = cycloneCloud(_e523, 1f);
            tropicalField = _e525;
            let _e526 = weatherHere;
            let _e527 = tropicalField;
            let _e529 = tropicalField;
            weatherHere = mix(_e526, _e527.y, _e529.x);
        }
    }
    let _e532 = cloudPos;
    let _e533 = advectedWeather(_e532);
    advected_1 = _e533;
    let _e535 = weatherHere;
    let _e536 = advected_1;
    let _e539 = advected_1;
    let _e543 = advectedCloud(_e535, (_e536.x + (0.24f * _e539.y)));
    weatherHere = _e543;
    let _e544 = east_2;
    let _e545 = n_7;
    let _e552 = earthJet(asin(clamp(_e545.y, -1f, 1f)));
    wind_2 = ((_e544 * _e552) * 0.001f);
    let _e557 = simTime;
    skyTime = (_e557 * 0.001f);
    let _e561 = wind_2;
    let _e562 = simTime;
    drift = (_e561 * _e562);
    loop {
        let _e567 = i_4;
        if !((_e567 < 30i)) {
            break;
        }
        {
            let _e574 = i_4;
            let _e575 = samples;
            let _e577 = alpha_2;
            if ((_e574 >= _e575) || (_e577 > 0.987f)) {
                break;
            }
            let _e581 = i_4;
            let _e585 = jitter_1[(_e581 & 3i)];
            let _e586 = i_4;
            shift = (fract((_e585 + (f32(_e586) * 0.618034f))) - 0.5f);
            let _e595 = i_4;
            let _e603 = stepKm;
            let _e606 = shift;
            let _e609 = samples;
            phase_4 = (((f32(_e595) + 0.5f) + (mix(0.28f, 0.52f, smoothstep(0.64f, 3.8f, _e603)) * _e606)) / f32(_e609));
            let _e616 = stop_1;
            let _e617 = start;
            let _e624 = altitudeKm;
            weight_2 = ((0.72f * smoothstep(14f, 106f, (_e616 - _e617))) * (1f - smoothstep(2f, 11f, _e624)));
            let _e629 = start;
            let _e630 = stop_1;
            let _e631 = start;
            let _e633 = phase_4;
            let _e636 = weight_2;
            let _e637 = phase_4;
            t_9 = (_e629 + (((_e630 - _e631) * _e633) * (1f + (_e636 * (_e637 - 1f)))));
            let _e645 = stepKm;
            let _e647 = weight_2;
            let _e649 = phase_4;
            width_6 = (_e645 * (1f + (_e647 * ((2f * _e649) - 1f))));
            let _e657 = altitudeKm;
            let _e658 = v_4;
            let _e659 = t_9;
            let _e665 = t_9;
            let _e667 = t_9;
            let _e670 = v_4;
            let _e671 = v_4;
            h_12 = ((_e657 + (_e658 * _e659)) + (((0.00007848062f * _e665) * _e667) * (1f - (_e670 * _e671))));
            let _e677 = h_12;
            let _e680 = h_12;
            let _e681 = ceiling;
            if ((_e677 < 0.49f) || (_e680 > _e681)) {
                continue;
            }
            wall = 0f;
            eyeClear = 1f;
            let _e688 = tropical_1;
            if _e688 {
                {
                    let _e689 = vortexHere;
                    let _e691 = t_9;
                    let _e692 = across;
                    r_11 = length((_e689.xy + (_e691 * _e692)));
                    let _e697 = r_11;
                    let _e700 = h_12;
                    let _e706 = sq((((_e697 - 0.071f) - (_e700 * 0.0017f)) / 0.046f));
                    wall = exp(-(_e706));
                    let _e711 = r_11;
                    eyeClear = smoothstep(0.03f, 0.065f, _e711);
                }
            }
            let _e713 = base_2;
            let _e714 = rd_9;
            let _e715 = t_9;
            let _e718 = drift;
            pp = (((_e713 + (_e714 * _e715)) - _e718) * 0.16f);
            let _e724 = pp;
            let _e727 = skyTime;
            let _e730 = pp;
            pp.y = (_e724.y + (0.19f * sin(((_e727 * 1.4f) + (_e730.x * 0.42f)))));
            let _e738 = pp;
            let _e741 = noise3_((_e738 * 0.44f));
            cell_2 = _e741;
            let _e743 = pp;
            let _e746 = cell_2;
            let _e751 = noise3_(((_e743 * 1.12f) + vec3((_e746 * 0.61f))));
            mass_1 = _e751;
            let _e753 = pp;
            let _e756 = mass_1;
            let _e761 = skyTime;
            let _e764 = skyTime;
            let _e770 = noise3_((((_e753 * 3.48f) + vec3((_e756 * 1.9f))) + vec3<f32>((_e761 * 0.5f), (_e764 * 1.5f), 0f)));
            bubble = _e770;
            let _e772 = pp;
            let _e776 = mass_1;
            let _e779 = bubble;
            let _e782 = cell_2;
            cu_1 = ((_e772 * 0.251f) + vec3<f32>((0.047f * _e776), (0.024f * _e779), (0.02f * _e782)));
            let _e787 = cu_1;
            let _e788 = width_6;
            let _e796 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e787, clamp(((_e788 - 0.92f) * 0.27f), 0f, 1.75f));
            plumes = _e796.xy;
            let _e799 = detail_1;
            if _e799 {
                let _e800 = cu_1;
                let _e805 = bubble;
                let _e809 = t_9;
                let _e815 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e800.zxy * 4f) + vec3((0.061f * _e805))), clamp((_e809 * 0.022f), 0f, 3f));
                local_44 = _e815.y;
            } else {
                let _e817 = plumes;
                local_44 = _e817.y;
            }
            let _e820 = local_44;
            fibers = _e820;
            let _e823 = cell_2;
            let _e826 = mass_1;
            let _e830 = bubble;
            let _e834 = plumes;
            let _e839 = plumes;
            let _e844 = fibers;
            chaos = ((((((0.398f * _e823) + (0.21f * _e826)) + (0.098f * _e830)) + (0.169f * _e834.x)) + (0.085f * _e839.y)) + (0.04f * _e844));
            let _e852 = cell_2;
            let _e857 = mass_1;
            top_1 = ((2.1f + (6f * smoothstep(0.29f, 0.82f, _e852))) + (2.4f * (_e857 - 0.48f)));
            let _e863 = top_1;
            let _e865 = plumes;
            let _e871 = plumes;
            top_1 = (_e863 + ((1.17f * (_e865.x - 0.5f)) + (0.83f * (_e871.y - 0.5f))));
            let _e881 = t_9;
            nativeWeight = (1f - smoothstep(27f, 116f, _e881));
            let _e886 = cu_1;
            nativeCoord = ((1.48f * _e886) + vec3<f32>(0.37f, 0.13f, 0.61f));
            let _e895 = width_6;
            nativeMip = clamp(log2(max(1f, (_e895 * 2.7f))), 0f, 4f);
            let _e904 = nativeCoord;
            let _e905 = nativeMip;
            let _e906 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, _e904, _e905);
            billows = _e906;
            let _e908 = chaos;
            let _e909 = nativeWeight;
            let _e911 = billows;
            let _e917 = billows;
            let _e924 = billows;
            chaos = (_e908 + (_e909 * (((0.148f * (_e911.x - 0.5f)) - (0.123f * (_e917.y - 0.5f))) + (0.067f * (_e924.z - 0.5f)))));
            let _e932 = top_1;
            let _e933 = nativeWeight;
            let _e935 = billows;
            let _e941 = billows;
            top_1 = (_e932 + (_e933 * ((1.12f * (_e935.x - 0.5f)) + (0.39f * (_e941.z - 0.5f)))));
            let _e950 = bubble;
            baseCloud = (0.96f + ((_e950 - 0.45f) * 0.38f));
            let _e957 = tropical_1;
            if _e957 {
                {
                    let _e958 = top_1;
                    let _e961 = bubble;
                    let _e967 = cell_2;
                    let _e972 = wall;
                    top_1 = mix(_e958, ((11.7f + (3.4f * (_e961 - 0.45f))) + (4f * (_e967 - 0.5f))), _e972);
                    let _e974 = baseCloud;
                    let _e976 = wall;
                    baseCloud = (_e974 - (0.42f * _e976));
                }
            }
            let _e979 = baseCloud;
            let _e980 = baseCloud;
            let _e983 = h_12;
            let _e986 = top_1;
            let _e989 = top_1;
            let _e992 = h_12;
            layer = (smoothstep(_e979, (_e980 + 0.72f), _e983) * (1f - smoothstep((_e986 - 1.31f), (_e989 + 0.58f), _e992)));
            let _e997 = layer;
            let _e998 = eyeClear;
            let _e1000 = chaos;
            let _e1004 = weatherHere;
            let _e1008 = wall;
            let _e1013 = sat(((((_e1000 - 0.558f) + (0.15f * _e1004)) + (0.18f * _e1008)) * 7.1f));
            density_6 = ((_e997 * _e998) * _e1013);
            let _e1016 = density_6;
            if (_e1016 < 0.001f) {
                continue;
            }
            let _e1019 = pp;
            let _e1022 = light;
            let _e1026 = noise3_(((_e1019 * 0.44f) + (_e1022 * 0.174f)));
            occluder = _e1026;
            let _e1028 = pp;
            let _e1031 = cell_2;
            let _e1036 = light;
            let _e1040 = noise3_((((_e1028 * 1.12f) + vec3((_e1031 * 0.61f))) + (_e1036 * 0.37f)));
            occludingMass = _e1040;
            let _e1042 = cu_1;
            let _e1043 = light;
            let _e1048 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1042 + (_e1043 * 0.063f)), 0f);
            shadow_3 = _e1048.xy;
            let _e1051 = h_12;
            let _e1053 = top_1;
            relativeHeight = (_e1051 / max(0.49f, _e1053));
            let _e1059 = cell_2;
            let _e1060 = occluder;
            let _e1065 = mass_1;
            let _e1066 = occludingMass;
            let _e1071 = bubble;
            let _e1077 = relativeHeight;
            let _e1083 = plumes;
            let _e1085 = shadow_3;
            let _e1091 = plumes;
            let _e1093 = shadow_3;
            let _e1099 = fibers;
            let _e1104 = sat((((((((0.5f + (1.24f * (_e1059 - _e1060))) + (1.05f * (_e1065 - _e1066))) + (0.22f * (_e1071 - 0.5f))) + (0.49f * (_e1077 - 0.61f))) + (0.79f * (_e1083.x - _e1085.x))) + (0.23f * (_e1091.y - _e1093.y))) + (0.14f * (_e1099 - 0.5f))));
            shade_2 = _e1104;
            let _e1106 = nativeWeight;
            if (_e1106 > 0.008f) {
                {
                    let _e1109 = nativeCoord;
                    let _e1111 = light;
                    let _e1114 = nativeMip;
                    let _e1117 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, (_e1109 + (0.088f * _e1111)), (_e1114 + 0.21f));
                    sunward = _e1117;
                    let _e1120 = billows;
                    let _e1122 = sunward;
                    let _e1127 = billows;
                    let _e1129 = sunward;
                    relief = ((0.81f * (_e1120.x - _e1122.x)) - (0.39f * (_e1127.y - _e1129.y)));
                    let _e1137 = sunward;
                    let _e1141 = billows;
                    bounced = ((0.19f * (0.5f - _e1137.w)) * _e1141.y);
                    let _e1145 = shade_2;
                    let _e1146 = nativeWeight;
                    let _e1147 = relief;
                    let _e1148 = bounced;
                    let _e1151 = sunward;
                    let _e1158 = billows;
                    let _e1166 = sat((_e1145 + (_e1146 * (((_e1147 + _e1148) - (0.17f * (_e1151.w - 0.5f))) + (0.09f * (_e1158.z - 0.5f))))));
                    shade_2 = _e1166;
                }
            }
            let _e1175 = shade_2;
            paint_4 = mix(vec3<f32>(0.257f, 0.326f, 0.403f), vec3<f32>(1f, 0.983f, 0.95f), vec3(_e1175));
            let _e1179 = detail_1;
            if _e1179 {
                let _e1180 = fibers;
                local_45 = _e1180;
            } else {
                let _e1181 = plumes;
                local_45 = _e1181.y;
            }
            let _e1184 = local_45;
            curling = _e1184;
            let _e1186 = light;
            let _e1187 = rd_9;
            let _e1189 = sat(dot(_e1186, _e1187));
            let _e1191 = earthPow(_e1189, 9f);
            backlight = _e1191;
            let _e1193 = paint_4;
            let _e1198 = backlight;
            let _e1202 = shade_2;
            paint_4 = (_e1193 + ((vec3<f32>(0.166f, 0.144f, 0.123f) * _e1198) * smoothstep(0.56f, 0.96f, _e1202)));
            let _e1206 = paint_4;
            let _e1209 = curling;
            paint_4 = (_e1206 * (0.86f + (0.262f * _e1209)));
            let _e1213 = paint_4;
            let _e1219 = t_9;
            paint_4 = mix(_e1213, vec3<f32>(0.761f, 0.839f, 0.94f), vec3((1f - exp((-(_e1219) * 0.016f)))));
            let _e1227 = paint_4;
            let _e1230 = day_3;
            paint_4 = (_e1227 * (0.052f + (0.99f * _e1230)));
            let _e1234 = paint_4;
            let _e1239 = light;
            let _e1240 = n_7;
            let _e1248 = shade_2;
            paint_4 = (_e1234 + ((vec3<f32>(0.09f, 0.052f, 0.022f) * exp((-(abs(dot(_e1239, _e1240))) * 6f))) * _e1248));
            let _e1252 = alpha_2;
            let _e1255 = density_6;
            let _e1257 = width_6;
            opacity = ((1f - _e1252) * (1f - exp(((-(_e1255) * _e1257) * 1.47f))));
            let _e1265 = cloudcol;
            let _e1266 = opacity;
            let _e1267 = paint_4;
            cloudcol = (_e1265 + (_e1266 * _e1267));
            let _e1270 = alpha_2;
            let _e1271 = opacity;
            alpha_2 = (_e1270 + _e1271);
        }
        continuing {
            let _e571 = i_4;
            i_4 = (_e571 + 1i);
        }
    }
    let _e1273 = skyTransmission;
    let _e1275 = alpha_2;
    let _e1276 = nearCloud;
    skyTransmission = (_e1273 * (1f - (_e1275 * _e1276)));
    let _e1280 = sky_3;
    let _e1282 = alpha_2;
    let _e1283 = nearCloud;
    let _e1287 = cloudcol;
    let _e1288 = nearCloud;
    sky_3 = ((_e1280 * (1f - (_e1282 * _e1283))) + (_e1287 * _e1288));
    let _e1291 = color_1;
    let _e1292 = sky_3;
    let _e1293 = blend;
    return mix(_e1291, _e1292, vec3(_e1293));
}

fn pv_main() {
    var rd_10: vec3<f32>;
    var dir_7: vec3<f32>;
    var q_11: f32;
    var a_19: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit_6: bool;
    var gas: bool = true;
    var stretch_5: f32;
    var local_46: f32;
    var depth: f32;
    var local_47: f32;
    var top_2: f32;
    var inside: bool;
    var local_48: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_49: f32;
    var dist_4: f32;
    var local_50: vec3<f32>;
    var p_37: vec3<f32>;
    var n_8: vec3<f32>;
    var mu_8: f32;
    var shadowPoint: vec3<f32>;
    var uv_34: vec2<f32>;
    var col_1: vec3<f32> = vec3(0f);
    var alpha_3: f32 = 1f;
    var gasDepth: f32;
    var sun_1: f32;
    var grazing_1: f32;
    var blue: vec3<f32>;
    var twilight: f32;
    var local_51: f32;
    var t_10: f32;
    var bits: vec3<u32>;
    var missing: bool;
    var trans_1: f32;

    let _e151 = vRay_1;
    clipStars(normalize(_e151));
    let _e153 = vRay_1;
    let _e155 = modelSpace(normalize(_e153));
    rd_10 = _e155;
    let _e157 = rd_10;
    let _e159 = flatten;
    dir_7 = (_e157 * vec3<f32>(1f, _e159, 1f));
    let _e164 = eye_3;
    let _e165 = dir_7;
    q_11 = dot(_e164, _e165);
    let _e168 = dir_7;
    let _e169 = dir_7;
    a_19 = dot(_e168, _e169);
    let _e175 = q_11;
    let _e176 = q_11;
    let _e178 = a_19;
    let _e179 = c_4;
    disc_1 = ((_e175 * _e176) - (_e178 * _e179));
    let _e183 = c_4;
    if (_e183 > 1f) {
        {
            let _e186 = moment;
            let _e187 = vScreen_1;
            let _e193 = vRay_1;
            angular = ((_e186 * vec3<f32>(_e187.x, _e187.y, 1f)) / vec3(length(_e193)));
            let _e197 = a_19;
            let _e198 = angular;
            let _e199 = angular;
            disc_1 = (_e197 - dot(_e198, _e199));
        }
    }
    let _e202 = disc_1;
    let _e205 = q_11;
    let _e209 = c_4;
    hit_6 = (((_e202 >= 0f) && (_e205 < 0f)) && (_e209 >= 0f));
    let _e231 = giantScale;
    stretch_5 = max(0.1f, _e231);
    if true {
        local_46 = 8500f;
    } else {
        let _e239 = stretch_5;
        local_46 = (26400f * _e239);
    }
    let _e242 = local_46;
    depth = _e242;
    if true {
        local_47 = 106000f;
    } else {
        let _e249 = stretch_5;
        local_47 = (365000f * _e249);
    }
    let _e252 = local_47;
    top_2 = _e252;
    let _e254 = gas;
    let _e255 = altitude;
    let _e256 = top_2;
    inside = (_e254 && (_e255 < _e256));
    let _e260 = hit_6;
    let _e262 = gas;
    if (!(_e260) && !(_e262)) {
        discard;
    }
    let _e266 = q_11;
    if (_e266 < 0f) {
        let _e270 = disc_1;
        let _e271 = a_19;
        local_48 = (1f - (_e270 / _e271));
    } else {
        let _e274 = c_4;
        local_48 = (_e274 + 1f);
    }
    let _e278 = local_48;
    closest_1 = sqrt(max(0f, _e278));
    let _e283 = closest_1;
    let _e286 = radius;
    limbHeight = max(0f, ((_e283 - 1f) * _e286));
    let _e290 = hit_6;
    let _e292 = limbHeight;
    let _e293 = top_2;
    if (!(_e290) && (_e292 > _e293)) {
        {
            discard;
        }
    }
    let _e296 = hit_6;
    if _e296 {
        let _e297 = c_4;
        let _e298 = q_11;
        let _e301 = disc_1;
        local_49 = (_e297 / (-(_e298) + sqrt(max(0f, _e301))));
    } else {
        let _e307 = q_11;
        let _e309 = a_19;
        local_49 = max(0f, (-(_e307) / _e309));
    }
    let _e313 = local_49;
    dist_4 = _e313;
    let _e315 = c_4;
    let _e318 = q_11;
    if ((_e315 > 1f) && (_e318 < 0f)) {
        let _e322 = dir_7;
        let _e323 = angular;
        let _e326 = disc_1;
        let _e329 = dir_7;
        let _e332 = a_19;
        local_50 = ((cross(_e322, _e323) - (sqrt(max(0f, _e326)) * _e329)) / vec3(_e332));
    } else {
        let _e335 = eye_3;
        let _e336 = dist_4;
        let _e337 = dir_7;
        local_50 = (_e335 + (_e336 * _e337));
    }
    let _e341 = local_50;
    p_37 = _e341;
    let _e343 = p_37;
    let _e345 = flatten;
    let _e349 = earthNormal((_e343 * vec3<f32>(1f, _e345, 1f)));
    n_8 = _e349;
    let _e351 = n_8;
    let _e352 = light;
    mu_8 = dot(_e351, _e352);
    let _e355 = p_37;
    shadowPoint = _e355;
    let _e358 = shadowPoint;
    let _e360 = flatten;
    shadowPoint.y = (_e358.y / _e360);
    let _e362 = shadowPoint;
    let _e363 = illumination(_e362);
    sunlit = _e363;
    let _e364 = p_37;
    let _e365 = earthNormal(_e364);
    let _e366 = uvmap(_e365);
    uv_34 = _e366;
    let _e373 = hit_6;
    if _e373 {
        {
            let _e374 = rd_10;
            let _e375 = p_37;
            let _e376 = n_8;
            let _e377 = uv_34;
            let _e378 = dist_4;
            let _e379 = mu_8;
            let _e380 = earth(_e374, _e375, _e376, _e377, _e378, _e379);
            col_1 = _e380;
        }
    } else {
        {
            let _e381 = limbHeight;
            let _e382 = depth;
            gasDepth = (_e381 / _e382);
            let _e388 = mu_8;
            let _e390 = sunlit;
            sun_1 = (smoothstep(-0.23f, 0.14f, _e388) * _e390);
            let _e396 = gasDepth;
            grazing_1 = (1f - exp((-5.4f * exp((-(_e396) * 0.83f)))));
            let _e413 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e413) * 0.34f))));
            let _e421 = blue;
            let _e426 = gasDepth;
            blue = (_e421 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e426) * 0.84f))));
            let _e436 = mu_8;
            twilight = (1f - smoothstep(0.035f, 0.22f, abs((_e436 + 0.086f))));
            let _e443 = blue;
            let _e448 = twilight;
            let _e450 = gasDepth;
            blue = (_e443 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e448) * exp((-(_e450) * 0.48f))));
            let _e457 = blue;
            let _e460 = sun_1;
            col_1 = (_e457 * (0.072f + (0.92f * _e460)));
            let _e464 = grazing_1;
            let _e467 = sun_1;
            alpha_3 = (_e464 * (0.5f + (0.5f * _e467)));
            let _e471 = q_11;
            if (_e471 > 0f) {
                let _e474 = alpha_3;
                let _e477 = top_2;
                let _e478 = altitude;
                alpha_3 = (_e474 * (1f - smoothstep(0f, _e477, _e478)));
            }
        }
    }
    let _e482 = inside;
    if _e482 {
        {
            if true {
                let _e489 = altitude;
                local_51 = (1f - smoothstep(20000f, 98000f, _e489));
            } else {
                let _e495 = altitude;
                let _e496 = stretch_5;
                local_51 = (1f - smoothstep(28000f, 170000f, (_e495 / _e496)));
            }
            let _e501 = local_51;
            t_10 = _e501;
            let _e503 = hit_6;
            if !(_e503) {
                let _e505 = alpha_3;
                let _e507 = t_10;
                alpha_3 = mix(_e505, 1f, _e507);
            }
            let _e509 = col_1;
            bits = (bitcast<vec3<u32>>(_e509) & vec3(2139095040u));
            let _e515 = bits;
            let _e520 = col_1;
            missing = (any((_e515 == vec3(2139095040u))) || all((_e520 <= vec3(0.007843138f))));
            let _e529 = hit_6;
            let _e530 = c_4;
            let _e534 = missing;
            if ((_e529 && (_e530 > 0f)) && _e534) {
                col_1 = vec3(0f);
            } else {
                let _e538 = t_10;
                let _e541 = altitude;
                if ((_e538 > 0.001f) || (_e541 < 60000f)) {
                    let _e545 = rd_10;
                    let _e546 = col_1;
                    let _e547 = hit_6;
                    let _e548 = dist_4;
                    let _e549 = lowerAir(_e545, _e546, _e547, _e548);
                    col_1 = _e549;
                }
            }
            let _e550 = skyTransmission;
            if (_e550 > 0f) {
                {
                    let _e553 = skyTransmission;
                    let _e554 = t_10;
                    trans_1 = (_e553 * _e554);
                    let _e557 = col_1;
                    let _e559 = trans_1;
                    col_1 = (_e557 / vec3((1f - _e559)));
                    let _e563 = alpha_3;
                    let _e565 = trans_1;
                    alpha_3 = (_e563 * (1f - _e565));
                }
            }
        }
    }
    let _e568 = col_1;
    let _e569 = exposure;
    col_1 = (_e568 * _e569);
    let _e571 = col_1;
    let _e572 = pv_fragCoord;
    let _e574 = hash(_e572.xy);
    col_1 = (_e571 + vec3(((_e574 - 0.5f) / 256f)));
    let _e581 = col_1;
    let _e586 = clamp(_e581, vec3(0f), vec3(1f));
    let _e587 = alpha_3;
    pv_fragColor = vec4<f32>(_e586.x, _e586.y, _e586.z, _e587);
    return;
}

fn main_1() {
    let _e151 = pv_uniforms;
    uRight = _e151.pv_uRight;
    let _e153 = pv_uniforms;
    uUp = _e153.pv_uUp;
    let _e155 = pv_uniforms;
    uSize = _e155.pv_uSize;
    let _e157 = pv_uniforms;
    foregroundA = _e157.pv_foregroundA;
    let _e159 = pv_uniforms;
    foregroundB = _e159.pv_foregroundB;
    let _e161 = pv_uniforms;
    tileOrigin = _e161.pv_tileOrigin;
    let _e163 = pv_uniforms;
    tileWeight = _e163.pv_tileWeight;
    let _e165 = pv_uniforms;
    tileBody = _e165.pv_tileBody;
    let _e167 = pv_uniforms;
    eye_3 = _e167.pv_eye;
    let _e169 = pv_uniforms;
    moment = _e169.pv_moment;
    let _e171 = pv_uniforms;
    light = _e171.pv_light;
    let _e173 = pv_uniforms;
    axisX = _e173.pv_axisX;
    let _e175 = pv_uniforms;
    axisY = _e175.pv_axisY;
    let _e177 = pv_uniforms;
    axisZ = _e177.pv_axisZ;
    let _e179 = pv_uniforms;
    tint = _e179.pv_tint;
    let _e181 = pv_uniforms;
    time = _e181.pv_time;
    let _e183 = pv_uniforms;
    simTime = _e183.pv_simTime;
    let _e185 = pv_uniforms;
    radius = _e185.pv_radius;
    let _e187 = pv_uniforms;
    flatten = _e187.pv_flatten;
    let _e189 = pv_uniforms;
    c_4 = _e189.pv_c;
    let _e191 = pv_uniforms;
    altitude = _e191.pv_altitude;
    let _e193 = pv_uniforms;
    shadowCount = _e193.pv_shadowCount;
    let _e195 = pv_uniforms;
    shadowSource = _e195.pv_shadowSource;
    let _e197 = pv_uniforms;
    shadowSun = _e197.pv_shadowSun;
    let _e199 = pv_uniforms;
    shadowPartner = _e199.pv_shadowPartner;
    let _e206 = pv_uniforms.pv_casters[0];
    casters[0i] = _e206;
    let _e212 = pv_uniforms.pv_casters[1];
    casters[1i] = _e212;
    let _e218 = pv_uniforms.pv_casters[2];
    casters[2i] = _e218;
    let _e224 = pv_uniforms.pv_casters[3];
    casters[3i] = _e224;
    let _e230 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e230;
    let _e236 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e236;
    let _e242 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e242;
    let _e248 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e248;
    let _e249 = pv_uniforms;
    exposure = _e249.pv_exposure;
    let _e251 = pv_uniforms;
    pressure = _e251.pv_pressure;
    let _e253 = pv_uniforms;
    artificial = _e253.pv_artificial;
    let _e255 = pv_uniforms;
    detail_1 = (_e255.pv_detail != 0u);
    let _e259 = pv_uniforms;
    weatherTime = _e259.pv_weatherTime;
    let _e261 = pv_uniforms;
    giantScale = _e261.pv_giantScale;
    let _e263 = pv_uniforms;
    mwStorm = _e263.pv_mwStorm;
    let _e265 = pv_uniforms;
    giantType = _e265.pv_giantType;
    let _e267 = pv_uniforms;
    launchWeather = _e267.pv_launchWeather;
    let _e269 = pv_uniforms;
    launchSite = _e269.pv_launchSite;
    let _e271 = pv_uniforms;
    gpuViewportSize = _e271.pv_gpuViewportSize;
    let _e274 = gl_FragCoord_1;
    let _e276 = gpuViewportSize;
    let _e278 = gl_FragCoord_1;
    let _e281 = gl_FragCoord_1;
    let _e282 = _e281.zw;
    pv_fragCoord = vec4<f32>(_e274.x, (_e276.y - _e278.y), _e282.x, _e282.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e229 = pv_fragColor;
    return FragmentOutput(_e229);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`launchWeather`,type:`float`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`float`},{name:`launchSite`,type:`vec3`,count:1,array:!1,offset:544,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:560,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:576,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`weather`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ocean`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`droplets`,type:`sampler3D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`rayOffsets`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeCloudVolume`,type:`sampler3D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`localTile`,type:`sampler2D`,textureBinding:17,samplerBinding:18,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:19,samplerBinding:20,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`solarDepth`,type:`sampler2D`,textureBinding:21,samplerBinding:22,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};