var e={label:`distant-air`,vertex:`struct PeriluneUniforms {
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
    pv_body: i32,
    pv_detail: u32,
    pv_weatherTime: f32,
    pv_giantScale: f32,
    pv_mwStorm: vec4<f32>,
    pv_secondLight: vec3<f32>,
    pv_suns: vec2<f32>,
    pv_storm: f32,
    pv_airTemperature: f32,
    pv_windPhase: f32,
    pv_airSweep: f32,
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

    let _e97 = position_1;
    let _e99 = uClip;
    let _e102 = uClip;
    p = ((_e97.xy * _e99.zw) + _e102.xy);
    let _e106 = p;
    vScreen = _e106;
    let _e107 = uLook;
    let _e108 = uRight;
    let _e109 = p;
    let _e112 = uSize;
    let _e116 = uUp;
    let _e117 = p;
    let _e120 = uSize;
    vRay = ((_e107 + ((_e108 * _e109.x) * _e112.x)) + ((_e116 * _e117.y) * _e120.y));
    let _e125 = p;
    gl_Position = vec4<f32>(_e125.x, _e125.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e98 = pv_uniforms;
    uRight = _e98.pv_uRight;
    let _e100 = pv_uniforms;
    uUp = _e100.pv_uUp;
    let _e102 = pv_uniforms;
    uLook = _e102.pv_uLook;
    let _e104 = pv_uniforms;
    uSize = _e104.pv_uSize;
    let _e106 = pv_uniforms;
    uClip = _e106.pv_uClip;
    pv_main();
    let _e109 = gl_Position;
    let _e111 = gl_Position;
    gl_Position.z = ((_e109.z + _e111.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e108 = vRay;
    let _e110 = vScreen;
    let _e112 = gl_Position;
    return VertexOutput(_e108, _e110, _e112);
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
    pv_body: i32,
    pv_detail: u32,
    pv_weatherTime: f32,
    pv_giantScale: f32,
    pv_mwStorm: vec4<f32>,
    pv_secondLight: vec3<f32>,
    pv_suns: vec2<f32>,
    pv_storm: f32,
    pv_airTemperature: f32,
    pv_windPhase: f32,
    pv_airSweep: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const giantType: i32 = 9i;
const dayLength: f32 = 86400f;
const cycloneKm: f32 = 438f;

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
var<private> body: i32;
var<private> detail_1: bool;
var<private> weatherTime: f32;
var<private> giantScale: f32;
var<private> mwStorm: vec4<f32>;
var<private> secondLight: vec3<f32>;
var<private> suns: vec2<f32>;
var<private> storm: f32;
var<private> airTemperature: f32;
var<private> windPhase: f32;
var<private> airSweep: f32;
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
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> sunlit: f32;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e154 = value_1;
    let _e155 = dpdy(_e154);
    return -(_e155);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e154 = value_3;
    let _e155 = dpdy(_e154);
    return -(_e155);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e154 = value_5;
    let _e155 = dpdy(_e154);
    return -(_e155);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e154 = value_7;
    let _e155 = dpdy(_e154);
    return -(_e155);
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
    let _e161 = r_1;
    let _e162 = r_1;
    let _e164 = along_1;
    let _e165 = along_1;
    closest = sqrt(max(0f, ((_e161 * _e162) - (_e164 * _e165))));
    let _e173 = along_1;
    q = (abs(_e173) * 20.2202f);
    let _e178 = along_1;
    if (_e178 >= 0f) {
        {
            let _e181 = unit;
            let _e183 = r_1;
            let _e188 = invH;
            let _e193 = q;
            let _e196 = q;
            let _e199 = q;
            let _e208 = along_1;
            let _e209 = along_1;
            let _e211 = r_1;
            let _e212 = r_1;
            return (((_e181 * exp((-(max(0f, (_e183 - 1f))) * _e188))) / (1f + (_e193 * (1.12838f + ((0.64f * _e196) / (1f + _e199)))))) * sqrt(max(0f, (1f - ((_e208 * _e209) / (_e211 * _e212))))));
        }
    }
    let _e219 = closest;
    if (_e219 > 1.015f) {
        return 0f;
    }
    let _e224 = q;
    let _e227 = q;
    let _e229 = q;
    incoming = tanh(min(10f, (_e224 * (1.12838f + ((0.086f * _e227) * _e229)))));
    let _e236 = unit;
    let _e238 = incoming;
    let _e242 = closest;
    let _e247 = invH;
    return ((_e236 * (1f + _e238)) * exp((-(max(0f, (_e242 - 1f))) * _e247)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e156 = lamp_1;
    let _e160 = ray_1;
    let _e161 = lamp_1;
    let _e167 = ray_1;
    let _e168 = lamp_1;
    let _e172 = lamp_1;
    return (((_e156.w > 0f) && (dot(_e160, _e161.xyz) > 0f)) && (length(cross(_e167, _e168.xyz)) < _e172.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e154 = ray_3;
    let _e155 = foregroundA;
    let _e156 = eclipsed(_e154, _e155);
    let _e157 = ray_3;
    let _e158 = foregroundB;
    let _e159 = eclipsed(_e157, _e158);
    if (_e156 || _e159) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e156 = a_1;
    return clamp(_e156, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e156 = a_3;
    let _e157 = a_3;
    return (_e156 * _e157);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e156 = x_1;
    x_1 = clamp(_e156, -1f, 1f);
    let _e161 = x_1;
    let _e163 = x_1;
    let _e166 = x_1;
    let _e167 = x_1;
    return (acos(_e161) - (_e163 * sqrt(max(0f, (1f - (_e166 * _e167))))));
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
    let _e160 = d_1;
    let _e161 = r_3;
    let _e162 = s_1;
    if (_e160 >= (_e161 + _e162)) {
        return 1f;
    }
    let _e166 = d_1;
    let _e167 = r_3;
    let _e168 = s_1;
    if (_e166 <= abs((_e167 - _e168))) {
        let _e172 = r_3;
        let _e173 = s_1;
        if (_e172 >= _e173) {
            local = 0f;
        } else {
            let _e177 = r_3;
            let _e178 = s_1;
            let _e180 = sq((_e177 / _e178));
            local = (1f - _e180);
        }
        let _e183 = local;
        return _e183;
    }
    let _e184 = d_1;
    let _e185 = d_1;
    let _e187 = r_3;
    let _e188 = s_1;
    let _e190 = r_3;
    let _e191 = s_1;
    let _e196 = d_1;
    x_2 = (((_e184 * _e185) + ((_e187 - _e188) * (_e190 + _e191))) / (2f * _e196));
    let _e201 = x_2;
    let _e202 = r_3;
    let _e204 = capArea((_e201 / _e202));
    let _e205 = r_3;
    let _e206 = s_1;
    let _e208 = sq((_e205 / _e206));
    let _e210 = d_1;
    let _e211 = x_2;
    let _e213 = s_1;
    let _e215 = capArea(((_e210 - _e211) / _e213));
    let _e219 = sat((1f - (((_e204 * _e208) + _e215) / PI)));
    return _e219;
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
    let _e156 = shadowCount;
    if (_e156 == 0i) {
        return 1f;
    }
    loop {
        let _e166 = i;
        if !((_e166 < 4i)) {
            break;
        }
        {
            let _e173 = i;
            let _e174 = shadowCount;
            if (_e173 >= _e174) {
                break;
            }
            let _e176 = i;
            let _e178 = shadowStretch[_e176];
            companion = (_e178.w > 0f);
            let _e183 = companion;
            if _e183 {
                let _e184 = shadowSource;
                local_1 = _e184.zw;
            } else {
                let _e186 = shadowSource;
                local_1 = _e186.xy;
            }
            let _e189 = local_1;
            size = _e189;
            let _e191 = companion;
            if _e191 {
                let _e192 = shadowPartner;
                local_2 = _e192;
            } else {
                let _e193 = shadowSun;
                local_2 = _e193.xyz;
            }
            let _e196 = local_2;
            let _e197 = size;
            let _e199 = point_1;
            ray_4 = (_e196 - (_e197.y * _e199));
            let _e203 = size;
            let _e205 = ray_4;
            let _e206 = ray_4;
            width = (_e203.x * inverseSqrt(dot(_e205, _e206)));
            let _e211 = i;
            let _e213 = casters[_e211];
            let _e215 = point_1;
            offset = (_e213.xyz - _e215);
            let _e218 = i;
            let _e220 = shadowStretch[_e218];
            stretch = _e220.xyz;
            let _e223 = offset;
            let _e224 = stretch;
            let _e225 = stretch;
            let _e226 = offset;
            offset = (_e223 + (_e224 * dot(_e225, _e226)));
            let _e230 = ray_4;
            let _e231 = stretch;
            let _e232 = stretch;
            let _e233 = ray_4;
            ray_4 = normalize((_e230 + (_e231 * dot(_e232, _e233))));
            let _e238 = offset;
            let _e239 = ray_4;
            z = dot(_e238, _e239);
            let _e242 = z;
            if (_e242 > 0f) {
                {
                    let _e245 = offset;
                    let _e246 = z;
                    let _e247 = ray_4;
                    let _e251 = i;
                    let _e253 = casters[_e251];
                    let _e256 = z;
                    let _e257 = width;
                    let _e260 = transmitted(length((_e245 - (_e246 * _e247))), _e253.w, max(0.0000001f, (_e256 * _e257)));
                    disk = _e260;
                    let _e262 = companion;
                    if _e262 {
                        let _e263 = secondary;
                        let _e264 = disk;
                        secondary = min(_e263, _e264);
                    } else {
                        let _e266 = visible;
                        let _e267 = disk;
                        visible = min(_e266, _e267);
                    }
                }
            }
        }
        continuing {
            let _e170 = i;
            i = (_e170 + 1i);
        }
    }
    let _e269 = visible;
    let _e270 = secondary;
    let _e271 = shadowSun;
    return mix(_e269, _e270, _e271.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e156 = p_1;
    p3_ = fract((vec3<f32>(_e156.xyx) * 0.1031f));
    let _e163 = p3_;
    let _e164 = p3_;
    let _e165 = p3_;
    p3_ = (_e163 + vec3(dot(_e164, (_e165.yzx + vec3(33.33f)))));
    let _e173 = p3_;
    let _e175 = p3_;
    let _e178 = p3_;
    return fract(((_e173.x + _e175.y) * _e178.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e156 = n_1;
    let _e158 = n_1;
    let _e166 = n_1;
    return vec2<f32>(((atan2(_e156.z, _e158.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e166.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e156 = v_1;
    let _e157 = axisX;
    let _e159 = v_1;
    let _e160 = axisY;
    let _e162 = v_1;
    let _e163 = axisZ;
    return vec3<f32>(dot(_e156, _e157), dot(_e159, _e160), dot(_e162, _e163));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e156 = uv_1;
    let _e158 = uv_1;
    return vec2<f32>(_e156.x, clamp(_e158.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e158 = uv_3;
    let _e159 = dpdx(_e158);
    a_4 = _e159;
    let _e161 = uv_3;
    let _e162 = pv_dFdy_1(_e161);
    b = _e162;
    let _e164 = a_4;
    if (abs(_e164.x) > 0.5f) {
        let _e170 = a_4;
        let _e172 = a_4;
        a_4.x = (_e170.x - sign(_e172.x));
    }
    let _e176 = b;
    if (abs(_e176.x) > 0.5f) {
        let _e182 = b;
        let _e184 = b;
        b.x = (_e182.x - sign(_e184.x));
    }
    let _e188 = uv_3;
    let _e189 = coord(_e188);
    let _e190 = a_4;
    let _e191 = b;
    let _e192 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e189, _e190, _e191);
    return _e192;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e160 = uv_5;
    let _e161 = readMap(pv_map_texture_1, pv_map_sampler_1, _e160);
    return _e161;
}

fn noisePixels(scale: vec2<f32>, gradient_2: mat2x2<f32>) -> f32 {
    var scale_1: vec2<f32>;
    var gradient_3: mat2x2<f32>;

    scale_1 = scale;
    gradient_3 = gradient_2;
    return 0f;
}

fn noise(p_2: vec2<f32>, pixels: f32) -> f32 {
    var p_3: vec2<f32>;
    var pixels_1: f32;

    p_3 = p_2;
    pixels_1 = pixels;
    let _e158 = p_3;
    let _e162 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e158 / vec2(256f)));
    return _e162.x;
}

fn fbm(p_4: vec2<f32>, scale_2: vec2<f32>, gradient_4: mat2x2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var scale_3: vec2<f32>;
    var gradient_5: mat2x2<f32>;
    var r_4: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var pixels_2: f32;
    var n_2: f32;

    p_5 = p_4;
    scale_3 = scale_2;
    gradient_5 = gradient_4;
    let _e169 = scale_3;
    let _e170 = gradient_5;
    let _e171 = noisePixels(_e169, _e170);
    pixels_2 = _e171;
    let _e174 = p_5;
    let _e175 = pixels_2;
    let _e176 = noise(_e174, _e175);
    n_2 = (0.5f * _e176);
    let _e179 = r_4;
    let _e180 = p_5;
    p_5 = (_e179 * _e180);
    let _e182 = pixels_2;
    pixels_2 = (_e182 * 2.09f);
    let _e185 = n_2;
    let _e187 = p_5;
    let _e188 = pixels_2;
    let _e189 = noise(_e187, _e188);
    n_2 = (_e185 + (0.25f * _e189));
    let _e192 = r_4;
    let _e193 = p_5;
    p_5 = (_e192 * _e193);
    let _e195 = pixels_2;
    pixels_2 = (_e195 * 2.09f);
    let _e198 = n_2;
    let _e200 = p_5;
    let _e201 = pixels_2;
    let _e202 = noise(_e200, _e201);
    n_2 = (_e198 + (0.14f * _e202));
    let _e205 = r_4;
    let _e206 = p_5;
    p_5 = (_e205 * _e206);
    let _e208 = pixels_2;
    pixels_2 = (_e208 * 2.09f);
    let _e211 = n_2;
    let _e213 = p_5;
    let _e214 = pixels_2;
    let _e215 = noise(_e213, _e214);
    n_2 = (_e211 + (0.075f * _e215));
    let _e218 = n_2;
    let _e220 = r_4;
    let _e221 = p_5;
    let _e223 = pixels_2;
    let _e226 = noise((_e220 * _e221), (_e223 * 2.09f));
    return (_e218 + (0.035f * _e226));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e156 = p_7;
    let _e164 = fbm(_e156, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e164;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e156 = p_9;
    f = fract(_e156);
    let _e159 = p_9;
    i_1 = floor(_e159);
    let _e162 = f;
    let _e163 = f;
    let _e167 = f;
    f = ((_e162 * _e163) * (vec3(3f) - (2f * _e167)));
    let _e172 = i_1;
    let _e174 = f;
    let _e180 = i_1;
    a_5 = ((_e172.xy + _e174.xy) + (vec2<f32>(37f, 17f) * _e180.z));
    let _e185 = a_5;
    let _e193 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e185 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e195 = a_5;
    let _e204 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e195 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e206 = f;
    return mix(_e193.x, _e204.x, _e206.z);
}

fn advectedWeather(uv_6: vec2<f32>) -> vec3<f32> {
    var uv_7: vec2<f32>;
    var field: vec4<f32>;

    uv_7 = uv_6;
    let _e158 = uv_7;
    let _e161 = uv_7;
    let _e168 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e158.x), clamp(_e161.y, 0f, 1f)), 0f);
    field = _e168;
    let _e171 = field;
    let _e177 = field;
    return (((2f * _e171.xyz) - vec3(1f)) * _e177.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e162 = density_1;
    let _e167 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e162) * (1f - smoothstep(0.76f, 1f, _e167)));
    let _e172 = density_1;
    let _e174 = tracer_1;
    let _e176 = edge;
    let _e179 = sat((_e172 + ((0.24f * _e174) * _e176)));
    return _e179;
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e158 = a_7;
    c = cos(_e158);
    let _e161 = a_7;
    s_2 = sin(_e161);
    let _e164 = c;
    let _e165 = s_2;
    let _e166 = s_2;
    let _e168 = c;
    return mat2x2<f32>(vec2<f32>(_e164, _e165), vec2<f32>(-(_e166), _e168));
}

fn stormOffset(uv_8: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_9 = uv_8;
    center_1 = center;
    axes_1 = axes;
    let _e162 = uv_9;
    let _e163 = center_1;
    p_10 = (_e162 - _e163);
    let _e167 = p_10;
    let _e169 = p_10;
    p_10.x = (_e167.x - round(_e169.x));
    let _e173 = p_10;
    let _e174 = axes_1;
    return (_e173 / _e174);
}

fn vortex(uv_10: vec2<f32>, origin: vec2<f32>, axes_2: vec2<f32>, phase: f32) -> vec2<f32> {
    var uv_11: vec2<f32>;
    var origin_1: vec2<f32>;
    var axes_3: vec2<f32>;
    var phase_1: f32;
    var p_11: vec2<f32>;
    var r_5: f32;
    var core: vec2<f32>;
    var rim: vec2<f32>;
    var diff: vec2<f32>;

    uv_11 = uv_10;
    origin_1 = origin;
    axes_3 = axes_2;
    phase_1 = phase;
    let _e164 = uv_11;
    let _e165 = origin_1;
    let _e166 = axes_3;
    let _e167 = stormOffset(_e164, _e165, _e166);
    p_11 = _e167;
    let _e169 = p_11;
    r_5 = length(_e169);
    let _e172 = phase_1;
    let _e173 = turn(_e172);
    let _e174 = p_11;
    core = (_e173 * _e174);
    let _e177 = phase_1;
    let _e181 = phase_1;
    let _e184 = r_5;
    let _e192 = turn(((sin(_e177) * 0.31f) + (sin(((_e181 * 2f) + (_e184 * 7f))) * 0.076f)));
    let _e193 = p_11;
    rim = (_e192 * _e193);
    let _e196 = rim;
    let _e197 = core;
    let _e201 = r_5;
    diff = mix(_e196, _e197, vec2((1f - smoothstep(0.46f, 1.03f, _e201))));
    let _e207 = uv_11;
    let _e208 = diff;
    let _e209 = p_11;
    let _e211 = axes_3;
    let _e216 = r_5;
    let _e217 = r_5;
    return (_e207 + (((_e208 - _e209) * _e211) * (1f - smoothstep(0.24f, 1.15f, (_e216 * _e217)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e159 = t_1;
    a_8 = (fract((_e159 + 0.5f)) - 0.5f);
    let _e168 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e168));
    let _e171 = a_8;
    let _e172 = t_1;
    return vec2<f32>(_e171, (fract(_e172) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e161 = u_1;
    let _e167 = u_1;
    return vec2<f32>(cos((6.2831855f * _e161)), sin((6.2831855f * _e167)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e158 = lat_1;
    x_3 = abs(_e158);
    let _e164 = lat_1;
    west = (-9f - (5f * cos((_e164 * 13f))));
    let _e172 = x_3;
    let _e177 = sq(((_e172 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e177)));
    let _e184 = x_3;
    let _e189 = sq(((_e184 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e189)));
    let _e194 = west;
    let _e195 = east;
    let _e197 = polar;
    return ((_e194 + _e195) + _e197);
}

fn earthDrift(uv_12: vec2<f32>, age: f32) -> vec2<f32> {
    var uv_13: vec2<f32>;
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

    uv_13 = uv_12;
    age_1 = age;
    let _e160 = uv_13;
    phi = (PI * (_e160.y - 0.5f));
    let _e166 = weatherTime;
    t_2 = (_e166 / dayLength);
    let _e170 = phi;
    cosLat = max(0.22f, cos(_e170));
    let _e174 = phi;
    let _e175 = earthJet(_e174);
    zonal = _e175;
    let _e177 = uv_13;
    let _e179 = parallelCircle(_e177.x);
    unit_1 = _e179;
    let _e181 = unit_1;
    let _e184 = phi;
    let _e187 = t_2;
    let _e193 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e181 * 0.024f) + vec2<f32>((_e184 * 0.093f), (_e187 * 0.002f))), 0f);
    eddy = (_e193.yz - vec2(0.5f));
    let _e199 = phi;
    let _e202 = unit_1;
    let _e207 = t_2;
    wave = sin((((_e199 * 16f) + (_e202.y * 4f)) + (_e207 * 0.81f)));
    let _e213 = zonal;
    let _e214 = eddy;
    let _e221 = cosLat;
    let _e224 = wave;
    let _e226 = eddy;
    wind = vec2<f32>((((_e213 + (_e214.x * 12f)) * 0.002156f) / _e221), (((0.57f * _e224) + _e226.y) * 0.019f));
    let _e233 = uv_13;
    let _e234 = wind;
    let _e235 = age_1;
    q_1 = (_e233 - (_e234 * _e235));
    let _e239 = q_1;
    let _e241 = t_2;
    let _e244 = phi;
    let _e251 = t_2;
    let _e254 = unit_1;
    q_1 = (_e239 + vec2<f32>((0.00067f * cos(((_e241 * 5.2f) + (_e244 * 14f)))), (0.0012f * sin(((_e251 * 4.6f) + (_e254.x * 13f))))));
    let _e263 = q_1;
    let _e270 = t_2;
    let _e274 = vortex(_e263, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e270) * 1.94f));
    q_1 = _e274;
    let _e275 = q_1;
    let _e282 = t_2;
    let _e286 = vortex(_e275, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e282) * 2.83f));
    q_1 = _e286;
    let _e287 = q_1;
    let _e294 = t_2;
    let _e297 = vortex(_e287, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e294 * 2.22f));
    q_1 = _e297;
    let _e298 = q_1;
    return _e298;
}

fn highDrift(uv_14: vec2<f32>, age_2: f32) -> vec2<f32> {
    var uv_15: vec2<f32>;
    var age_3: f32;
    var phi_1: f32;
    var unit_2: vec2<f32>;
    var wave_1: f32;
    var jet: f32;
    var jump: f32;

    uv_15 = uv_14;
    age_3 = age_2;
    let _e160 = uv_15;
    phi_1 = (PI * (_e160.y - 0.5f));
    let _e166 = uv_15;
    let _e168 = parallelCircle(_e166.x);
    unit_2 = _e168;
    let _e171 = phi_1;
    let _e174 = unit_2;
    let _e179 = unit_2;
    let _e183 = weatherTime;
    wave_1 = sin(((((21f * _e171) + (3.3f * _e174.y)) + (7.7f * _e179.x)) + (_e183 * 0.000035f)));
    let _e189 = phi_1;
    let _e190 = earthJet(_e189);
    jet = _e190;
    let _e192 = jet;
    let _e202 = jet;
    jump = ((clamp((_e192 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e202));
    let _e206 = uv_15;
    let _e207 = jet;
    let _e208 = jump;
    let _e213 = phi_1;
    let _e218 = wave_1;
    let _e221 = age_3;
    let _e225 = wave_1;
    return ((_e206 - (vec2<f32>((((_e207 + _e208) * 0.002156f) / max(0.24f, cos(_e213))), (0.009f * _e218)) * _e221)) + vec2<f32>((0.0038f * _e225), 0.0015f));
}

fn cycloneOffset(uv_16: vec2<f32>) -> vec3<f32> {
    var uv_17: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_17 = uv_16;
    let _e160 = uv_17;
    let _e164 = uv_17;
    let _e169 = uv_17;
    let _e174 = uv_17;
    if ((((_e160.x > 0.62f) && (_e164.x < 0.717f)) && (_e169.y > 0.54f)) && (_e174.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e182 = uv_17;
        let _e186 = uv_17;
        let _e191 = uv_17;
        let _e196 = uv_17;
        if ((((_e182.x > 0.31f) && (_e186.x < 0.391f)) && (_e191.y > 0.551f)) && (_e196.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e204 = uv_17;
            let _e208 = uv_17;
            let _e213 = uv_17;
            let _e218 = uv_17;
            if ((((_e204.x > 0.834f) && (_e208.x < 0.952f)) && (_e213.y > 0.532f)) && (_e218.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e226 = uv_17;
                let _e230 = uv_17;
                let _e235 = uv_17;
                let _e240 = uv_17;
                if ((((_e226.x > 0.68f) && (_e230.x < 0.78f)) && (_e235.y > 0.361f)) && (_e240.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e250 = weatherTime;
    t_3 = (_e250 / dayLength);
    let _e256 = t_3;
    let _e262 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e256))), (0.0032f * sin((1.58f * _e262))));
    let _e269 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e269.y - 0.5f)))), 20015f) / vec2(438f));
    let _e282 = uv_17;
    let _e283 = origin_2;
    let _e285 = movement;
    let _e287 = scale_4;
    let _e288 = (((_e282 - _e283) - _e285) * _e287);
    let _e289 = origin_2;
    if (_e289.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e297 = local_3;
    return vec3<f32>(_e288.x, _e288.y, _e297);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e161 = p_13;
    let _e169 = mip_1;
    let _e170 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e161 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e169);
    return (_e170.xy - vec2(0.5f));
}

fn cycloneCloud(local_4: vec3<f32>, footprintKm: f32) -> vec4<f32> {
    var local_5: vec3<f32>;
    var footprintKm_1: f32;
    var u_2: vec2<f32>;
    var r_6: f32;
    var t_4: f32;
    var theta: f32;
    var a_9: vec2<f32>;
    var mixing: f32;
    var age_4: vec2<f32>;
    var spin: f32;
    var b_1: vec2<f32>;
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

    local_5 = local_4;
    footprintKm_1 = footprintKm;
    let _e161 = local_5;
    let _e163 = local_5;
    let _e165 = local_5;
    u_2 = vec2<f32>(_e161.x, (_e163.y * _e165.z));
    let _e170 = u_2;
    r_6 = length(_e170);
    let _e173 = r_6;
    if (_e173 > 1.16f) {
        return vec4(0f);
    }
    let _e178 = weatherTime;
    t_4 = (_e178 / dayLength);
    let _e181 = u_2;
    let _e183 = u_2;
    theta = atan2(_e181.y, (_e183.x + 0.0000001f));
    let _e191 = t_4;
    let _e194 = r_6;
    let _e200 = turn(((-5.4f * _e191) + (1.61f * log((_e194 + 0.056f)))));
    let _e201 = u_2;
    a_9 = (_e200 * _e201);
    let _e205 = t_4;
    let _e210 = weatherAge((_e205 / 0.016f), (&mixing));
    age_4 = (_e210 * 0.016f);
    let _e216 = r_6;
    let _e217 = r_6;
    spin = (73f / (1f + ((_e216 * _e217) * 69f)));
    let _e224 = age_4;
    let _e227 = spin;
    let _e229 = turn((-(_e224.x) * _e227));
    let _e230 = a_9;
    b_1 = (_e229 * _e230);
    let _e233 = age_4;
    let _e236 = spin;
    let _e238 = turn((-(_e233.y) * _e236));
    let _e239 = a_9;
    c_1 = (_e238 * _e239);
    let _e244 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e244) * 0.027f)));
    let _e251 = a_9;
    let _e254 = mip_2;
    let _e255 = cycloneTexture((_e251 * 6.4f), _e254);
    outer = _e255;
    let _e259 = t_4;
    let _e261 = turn((-3.9f * _e259));
    let _e262 = u_2;
    let _e266 = mip_2;
    let _e267 = cycloneTexture(((_e261 * _e262) * 9f), _e266);
    squall = _e267;
    let _e270 = b_1;
    let _e273 = outer;
    let _e276 = mip_2;
    let _e277 = cycloneTexture(((17f * _e270) + (0.91f * _e273)), _e276);
    let _e279 = c_1;
    let _e282 = outer;
    let _e285 = mip_2;
    let _e286 = cycloneTexture(((17f * _e279) + (0.91f * _e282)), _e285);
    let _e287 = mixing;
    tower = mix(_e277, _e286, vec2(_e287));
    let _e291 = b_1;
    let _e294 = tower;
    let _e298 = mip_2;
    let _e299 = cycloneTexture(((_e291 * 53f) + (_e294 * 2f)), _e298);
    let _e300 = c_1;
    let _e303 = tower;
    let _e307 = mip_2;
    let _e308 = cycloneTexture(((_e300 * 53f) + (_e303 * 2f)), _e307);
    let _e309 = mixing;
    lobe = mix(_e299, _e308, vec2(_e309));
    let _e314 = a_9;
    let _e317 = lobe;
    let _e321 = tower;
    let _e324 = mip_2;
    let _e327 = cycloneTexture((((142f * _e314) + (2.6f * _e317)) + (2.1f * _e321)), (_e324 + 0.07f));
    fine = _e327;
    let _e331 = footprintKm_1;
    if (_e331 < 6f) {
        {
            let _e335 = a_9;
            let _e338 = lobe;
            let _e342 = fine;
            let _e346 = footprintKm_1;
            let _e354 = cycloneTexture((((461f * _e335) + (1.79f * _e338)) + (1.35f * _e342)), clamp(log2((max(0.001f, _e346) * 0.89f)), 0f, 3f));
            cu = _e354;
            let _e356 = cu;
            let _e360 = cu;
            let _e368 = footprintKm_1;
            curl = (((_e356.x * 0.29f) + (_e360.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e368)));
            let _e372 = footprintKm_1;
            if (_e372 < 1.6f) {
                {
                    let _e376 = cu;
                    let _e379 = fine;
                    detailOffset = ((1.63f * _e376) + (1.17f * _e379));
                    let _e384 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e384) * 1.72f)), 0f, 2f);
                    let _e394 = b_1;
                    let _e396 = detailOffset;
                    let _e398 = tuftMip;
                    let _e399 = cycloneTexture(((1216f * _e394) + _e396), _e398);
                    let _e401 = c_1;
                    let _e403 = detailOffset;
                    let _e405 = tuftMip;
                    let _e406 = cycloneTexture(((1216f * _e401) + _e403), _e405);
                    let _e407 = mixing;
                    tuft = mix(_e399, _e406, vec2(_e407));
                    let _e411 = curl;
                    let _e412 = tuft;
                    let _e419 = footprintKm_1;
                    curl = (_e411 + ((_e412.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e419))));
                }
            }
        }
    }
    let _e425 = outer;
    let _e429 = tower;
    let _e434 = lobe;
    let _e439 = fine;
    billow = ((((0.54f * _e425.x) + (0.42f * _e429.y)) + (0.29f * _e434.x)) + (0.17f * _e439.x));
    let _e445 = tower;
    let _e449 = lobe;
    let _e454 = fine;
    cell = (((0.43f * _e445.x) + (0.43f * _e449.y)) + (0.28f * _e454.y));
    let _e459 = r_6;
    let _e462 = outer;
    let _e467 = tower;
    let _e472 = squall;
    let _e478 = lobe;
    stormRadius = ((_e459 * (((1f + (0.14f * _e462.y)) + (0.13f * _e467.x)) + (0.23f * _e472.x))) + (0.014f * _e478.x));
    let _e483 = theta;
    let _e485 = t_4;
    let _e489 = r_6;
    let _e496 = outer;
    let _e501 = tower;
    phase_2 = ((((_e483 - (5.4f * _e485)) + (1.91f * log((_e489 + 0.054f)))) + (0.69f * _e496.x)) + (0.25f * _e501.x));
    let _e507 = phase_2;
    let _e515 = phase_2;
    let _e518 = r_6;
    let _e526 = phase_2;
    bands = (((0.52f * sin(((_e507 * 3f) + 1.48f))) + (0.28f * sin(((_e515 * 5f) + (_e518 * 7f))))) + (0.18f * sin(((_e526 * 7f) + 0.4f))));
    let _e535 = bands;
    let _e538 = billow;
    let _e542 = squall;
    spiral = (((_e535 * 0.154f) + (_e538 * 0.63f)) + (_e542.y * 0.16f));
    let _e548 = stormRadius;
    let _e553 = sq(((_e548 - 0.084f) / 0.047f));
    eyewall = exp(-(_e553));
    let _e560 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e560)) * 0.53f);
    let _e567 = central;
    let _e569 = spiral;
    let _e572 = eyewall;
    let _e576 = curl;
    density_2 = ((((0.31f + _e567) + _e569) + (0.39f * _e572)) + (0.39f * _e576));
    let _e582 = density_2;
    let _e584 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e582 - (0.21f * _e584)));
    let _e591 = stormRadius;
    let _e594 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e591 + (0.21f * min(0.32f, (_e594 / cycloneKm)))));
    let _e604 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e604));
    let _e610 = cell;
    let _e614 = billow;
    let _e618 = eyewall;
    let _e622 = spiral;
    let _e625 = curl;
    let _e628 = squall;
    shade = ((((((0.37f + (0.47f * _e610)) + (0.29f * _e614)) + (0.075f * _e618)) + (0.11f * _e622)) + _e625) + (0.21f * _e628.x));
    let _e633 = weight;
    let _e634 = cloud;
    let _e635 = eye;
    let _e637 = shade;
    let _e638 = sat(_e637);
    let _e639 = eyewall;
    let _e640 = eye;
    return vec4<f32>(_e633, (_e634 * _e635), _e638, (_e639 * _e640));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32 = 5f;

    lat_3 = lat_2;
    let _e159 = lat_3;
    a_10 = abs(_e159);
    if false {
        {
            let _e166 = a_10;
            let _e169 = sq((_e166 / 0.164f));
            let _e174 = a_10;
            let _e179 = sq(((_e174 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e169))) + (48f * exp(-(_e179))));
            let _e187 = a_10;
            let _e192 = sq(((_e187 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e192)));
            let _e198 = a_10;
            let _e206 = lat_3;
            temperate = ((58f * sin(((_e198 * 35f) - 1.4f))) + (27f * sin(((_e206 * 63f) + 0.5f))));
            let _e215 = direct;
            let _e216 = west_1;
            let _e218 = temperate;
            let _e221 = a_10;
            return ((_e215 + _e216) + (_e218 * smoothstep(0.25f, 0.55f, _e221)));
        }
    }
    if false {
        let _e229 = a_10;
        let _e232 = sq((_e229 / 0.31f));
        let _e237 = lat_3;
        let _e244 = lat_3;
        return (((408f * exp(-(_e232))) + (73f * cos((_e237 * 26f)))) + (34f * sin((_e244 * 55f))));
    }
    if false {
        let _e258 = a_10;
        let _e264 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e258))) + (21f * sin((18f * _e264))));
    }
    if false {
        let _e277 = a_10;
        let _e283 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e277))) + (81f * sin((14f * _e283))));
    }
    if false {
        let _e292 = a_10;
        let _e295 = sq((_e292 / 0.61f));
        let _e301 = lat_3;
        return ((2850f * exp(-(_e295))) + (361f * cos((11f * _e301))));
    }
    if false {
        let _e310 = a_10;
        let _e313 = sq((_e310 / 0.68f));
        let _e319 = lat_3;
        return ((2070f * exp(-(_e313))) + (344f * cos((17f * _e319))));
    }
    if false {
        let _e328 = a_10;
        let _e331 = sq((_e328 / 0.31f));
        let _e336 = lat_3;
        let _e343 = lat_3;
        return (((253f * exp(-(_e331))) + (83f * sin((_e336 * 26f)))) + (51f * cos((_e343 * 43f))));
    }
    if true {
        let _e353 = lat_3;
        let _e361 = lat_3;
        let _e369 = lat_3;
        return (((92f * cos(((_e353 * 24f) + 0.57f))) + (57f * sin((_e361 * 53f)))) + (37f * cos((11f * _e369))));
    }
    let _e380 = lat_3;
    let _e382 = k;
    let _e385 = k;
    let _e392 = lat_3;
    let _e394 = k;
    let _e403 = a_10;
    let _e406 = sq((_e403 / 0.26f));
    return (((248f * cos(((_e380 * (9f + _e382)) + (_e385 * 0.35f)))) + (87f * sin((_e392 * (24f + (_e394 * 3f)))))) + (147f * exp(-(_e406))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    if false {
        local_11 = 2.45f;
    } else {
        if false {
            local_10 = 0.94f;
        } else {
            if false {
                local_9 = 0.71f;
            } else {
                if false {
                    local_8 = 0.48f;
                } else {
                    if false {
                        local_7 = 0.37f;
                    } else {
                        if true {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e188 = local_6;
                        local_7 = _e188;
                    }
                    let _e190 = local_7;
                    local_8 = _e190;
                }
                let _e192 = local_8;
                local_9 = _e192;
            }
            let _e194 = local_9;
            local_10 = _e194;
        }
        let _e196 = local_10;
        local_11 = _e196;
    }
    let _e198 = local_11;
    days = _e198;
    let _e200 = weatherTime;
    let _e201 = days;
    let _e206 = weatherAge((_e200 / (dayLength * _e201)), w_1);
    let _e207 = days;
    return (_e206 * _e207);
}

fn belt(uv_18: vec2<f32>, age_5: f32) -> vec2<f32> {
    var uv_19: vec2<f32>;
    var age_6: f32;
    var f_1: f32;
    var lat_4: f32;
    var c_2: f32;
    var lon: f32;
    var u_3: f32;
    var local_12: f32;
    var local_13: f32;
    var local_14: f32;
    var local_15: f32;
    var local_16: f32;
    var local_17: f32;
    var current: f32;
    var turns: f32;
    var curl_1: vec2<f32>;
    var vel: vec2<f32>;
    var q_2: vec2<f32>;
    var a_11: vec2<f32>;

    uv_19 = uv_18;
    age_6 = age_5;
    let _e161 = weatherTime;
    f_1 = (_e161 / dayLength);
    let _e164 = uv_19;
    lat_4 = ((_e164.y - 0.5f) * PI);
    let _e171 = lat_4;
    c_2 = max(0.29f, cos(_e171));
    let _e178 = uv_19;
    lon = (6.2831855f * _e178.x);
    let _e182 = lat_4;
    let _e183 = giantWind(_e182);
    u_3 = _e183;
    if false {
        local_17 = 77f;
    } else {
        if false {
            local_16 = -51f;
        } else {
            if false {
                local_15 = -153f;
            } else {
                if false {
                    local_14 = 1070f;
                } else {
                    if true {
                        local_13 = 0f;
                    } else {
                        if true {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e217 = local_12;
                        local_13 = _e217;
                    }
                    let _e219 = local_13;
                    local_14 = _e219;
                }
                let _e221 = local_14;
                local_15 = _e221;
            }
            let _e223 = local_15;
            local_16 = _e223;
        }
        let _e225 = local_16;
        local_17 = _e225;
    }
    let _e227 = local_17;
    current = _e227;
    let _e232 = radius;
    turns = (dayLength / (6.2831855f * _e232));
    let _e236 = uv_19;
    let _e238 = parallelCircle(_e236.x);
    let _e241 = lat_4;
    let _e244 = f_1;
    let _e250 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e238 * 0.016f) + vec2<f32>((_e241 * 0.1f), (_e244 * 0.003f))), 0f);
    curl_1 = (_e250.xy - vec2(0.5f));
    let _e256 = u_3;
    let _e257 = c_2;
    let _e259 = current;
    let _e261 = curl_1;
    let _e266 = turns;
    let _e269 = curl_1;
    let _e272 = lon;
    let _e275 = lat_4;
    let _e279 = f_1;
    vel = vec2<f32>(((((_e256 / _e257) - _e259) + (_e261.x * 16f)) * _e266), (0.0024f * (_e269.y + (0.36f * sin((((_e272 * 8f) + (_e275 * 38f)) - (_e279 * 2f)))))));
    let _e289 = uv_19;
    let _e290 = vel;
    let _e291 = age_6;
    let _e294 = current;
    let _e295 = f_1;
    let _e297 = turns;
    q_2 = ((_e289 - (_e290 * _e291)) - vec2<f32>(fract(((_e294 * _e295) * _e297)), 0f));
    if false {
        {
            let _e307 = uv_19;
            let _e314 = stormOffset(_e307, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e314;
            let _e316 = q_2;
            let _e317 = uv_19;
            let _e321 = a_11;
            q_2 = mix(_e316, _e317, vec2((1f - smoothstep(0.87f, 2.14f, length(_e321)))));
            let _e327 = q_2;
            let _e334 = f_1;
            let _e338 = vortex(_e327, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e334) * 1.82f));
            q_2 = _e338;
            let _e339 = q_2;
            let _e346 = f_1;
            let _e350 = vortex(_e339, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e346) * 1.71f));
            q_2 = _e350;
        }
    }
    if true {
        {
            let _e354 = q_2;
            let _e361 = age_6;
            let _e365 = vortex(_e354, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e361) * 1.72f));
            q_2 = _e365;
            let _e366 = q_2;
            let _e373 = age_6;
            let _e376 = vortex(_e366, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e373 * 1.11f));
            q_2 = _e376;
            let _e377 = q_2;
            let _e384 = age_6;
            let _e388 = vortex(_e377, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e384) * 1.4f));
            q_2 = _e388;
        }
    }
    let _e389 = q_2;
    return _e389;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e159 = p_15;
    i_2 = floor(_e159);
    let _e162 = p_15;
    f_2 = fract(_e162);
    let _e165 = f_2;
    let _e166 = f_2;
    let _e170 = f_2;
    f_2 = ((_e165 * _e166) * (vec3(3f) - (2f * _e170)));
    let _e175 = i_2;
    let _e177 = f_2;
    let _e183 = i_2;
    a_12 = ((_e175.xy + _e177.xy) + (vec2<f32>(37f, 17f) * _e183.z));
    let _e188 = a_12;
    let _e196 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e188 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e198 = a_12;
    let _e207 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e198 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e209 = f_2;
    return (mix(_e196.xy, _e207.xy, vec2(_e209.z)) - vec2(0.5f));
}

fn redSpotCloud(mapped: vec3<f32>, oval: vec2<f32>, pixel: f32) -> vec3<f32> {
    var mapped_1: vec3<f32>;
    var oval_1: vec2<f32>;
    var pixel_1: f32;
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
    pixel_1 = pixel;
    let _e163 = oval_1;
    r_7 = length(_e163);
    let _e166 = r_7;
    if (_e166 > 1.38f) {
        let _e169 = mapped_1;
        return _e169;
    }
    let _e170 = weatherTime;
    days_1 = (_e170 / dayLength);
    let _e173 = days_1;
    let _e177 = turn((-(_e173) * 1.0471976f));
    let _e178 = oval_1;
    p_16 = (_e177 * _e178);
    let _e181 = p_16;
    let _e183 = (_e181 * 2.7f);
    let _e184 = r_7;
    let _e190 = turbulentPair(vec3<f32>(_e183.x, _e183.y, (_e184 * 2.2f)));
    swell = _e190;
    let _e193 = r_7;
    let _e196 = swell;
    let _e200 = turn(((1.38f * _e193) + (0.27f * _e196.y)));
    let _e201 = p_16;
    streamline = (_e200 * _e201);
    let _e205 = swell;
    let _e208 = r_7;
    let _e210 = swell;
    let _e215 = swell;
    let _e221 = r_7;
    h = mix((0.15f * _e205.y), ((_e208 + (0.14f * _e210.x)) + (0.062f * _e215.y)), smoothstep(0.04f, 0.31f, _e221));
    let _e225 = streamline;
    let _e227 = (_e225 * 6.1f);
    let _e228 = h;
    let _e234 = turbulentPair(vec3<f32>(_e227.x, _e227.y, (_e228 * 16f)));
    flow = _e234;
    let _e236 = h;
    let _e238 = flow;
    radial = (_e236 + (0.059f * _e238.y));
    let _e243 = streamline;
    let _e246 = flow;
    let _e249 = ((_e243 * 18f) + (_e246 * 1.31f));
    let _e250 = radial;
    let _e256 = turbulentPair(vec3<f32>(_e249.x, _e249.y, (_e250 * 48f)));
    roll = _e256;
    let _e258 = radial;
    let _e260 = roll;
    radial = (_e258 + (0.014f * _e260.x));
    let _e266 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e266);
    let _e269 = flow;
    let _e273 = roll;
    let _e278 = swell;
    cloud_1 = (((_e269.x * 0.39f) + (_e273.y * 0.29f)) + (_e278.y * 0.61f));
    let _e285 = radial;
    let _e288 = flow;
    let _e296 = radial;
    let _e299 = roll;
    winds = ((0.34f * sin(((_e285 * 41f) + (_e288.x * 2.48f)))) + (0.21f * sin(((_e296 * 107f) + (_e299.x * 2.6f)))));
    let _e308 = winds;
    let _e312 = pixel_1;
    winds = (_e308 * (1f - smoothstep(0.0008f, 0.0037f, _e312)));
    let _e316 = p_16;
    let _e319 = roll;
    let _e322 = ((_e316 * 48f) + (_e319 * 2.58f));
    let _e323 = radial;
    let _e329 = turbulentPair(vec3<f32>(_e322.x, _e322.y, (_e323 * 211f)));
    filaments = _e329;
    let _e331 = radial;
    let _e336 = sq(((_e331 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e336));
    let _e340 = radial;
    let _e345 = sq(((_e340 - 0.48f) / 0.245f));
    middle = exp(-(_e345));
    let _e351 = filaments;
    let _e355 = roll;
    let _e360 = cloud_1;
    let _e365 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e351.y * 0.46f) + (_e355.x * 0.46f)) + (_e360 * 0.67f)) + (0.23f * _e365)));
    let _e380 = cloud_1;
    let _e384 = winds;
    let _e387 = sat(((0.42f + (0.74f * _e380)) + (0.17f * _e384)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e387));
    let _e391 = rust;
    let _e396 = middle;
    rust = (_e391 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e396));
    let _e399 = rust;
    let _e405 = outer_1;
    let _e408 = white;
    let _e412 = wake;
    let _e415 = sat((((0.85f * _e405) + (0.49f * _e408)) + (0.21f * _e412)));
    windColor = mix(_e399, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e415));
    let _e419 = windColor;
    let _e422 = winds;
    let _e426 = cloud_1;
    let _e430 = filaments;
    windColor = (_e419 * (((0.94f + (0.16f * _e422)) + (0.39f * _e426)) + (0.17f * _e430.x)));
    let _e435 = mapped_1;
    let _e436 = windColor;
    let _e441 = r_7;
    outflow = mix(_e435, _e436, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e441)))));
    let _e448 = outflow;
    let _e454 = outer_1;
    let _e458 = white;
    let _e463 = white;
    let _e466 = sat((((0.19f * _e454) * (0.5f + (0.69f * _e458))) + (0.26f * _e463)));
    let _e470 = r_7;
    return mix(_e448, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e466 * (1f - smoothstep(0.81f, 1.29f, _e470)))));
}

fn cloudSheet(q_3: vec2<f32>, footprint: f32) -> vec4<f32> {
    var q_4: vec2<f32>;
    var footprint_1: f32;
    var lat_5: f32;
    var p_17: vec3<f32>;
    var k_1: f32 = 9f;
    var t_5: f32;
    var seed: vec3<f32>;
    var a_13: vec2<f32>;
    var b_2: vec2<f32>;
    var d_2: vec2<f32>;
    var fade: f32;
    var e: vec2<f32>;
    var fine_1: f32;
    var grain: vec2<f32>;
    var roll_1: f32;
    var local_18: f32;
    var local_19: f32;
    var local_20: f32;
    var local_21: f32;
    var amp: f32;
    var height: f32;
    var cloud_2: f32;
    var ice: f32;

    q_4 = q_3;
    footprint_1 = footprint;
    let _e161 = q_4;
    lat_5 = ((_e161.y - 0.5f) * PI);
    let _e167 = q_4;
    let _e169 = parallelCircle(_e167.x);
    let _e170 = lat_5;
    let _e172 = (_e169 * cos(_e170));
    let _e173 = lat_5;
    p_17 = vec3<f32>(_e172.x, _e172.y, _e173);
    let _e181 = weatherTime;
    t_5 = (_e181 / dayLength);
    let _e184 = k_1;
    let _e187 = k_1;
    let _e191 = t_5;
    seed = vec3<f32>((_e184 * 17.16f), (_e187 * 2.49f), (0.53f * _e191));
    let _e195 = p_17;
    let _e201 = seed;
    let _e203 = turbulentPair(((_e195 * vec3<f32>(5f, 5f, 14f)) + _e201));
    a_13 = _e203;
    let _e205 = p_17;
    let _e211 = seed;
    let _e214 = a_13;
    let _e215 = a_13;
    let _e223 = turbulentPair((((_e205 * vec3<f32>(12f, 12f, 31f)) + _e211.yzx) + (vec3<f32>(_e214.x, _e214.y, _e215.x) * 1.38f)));
    b_2 = _e223;
    let _e225 = p_17;
    let _e231 = seed;
    let _e234 = a_13;
    let _e236 = b_2;
    let _e243 = b_2;
    let _e244 = a_13;
    let _e252 = turbulentPair(((((_e225 * vec3<f32>(26f, 26f, 79f)) + _e231.zxy) + (vec3<f32>(_e234.y, _e236.x, _e236.y) * 1.31f)) + (vec3<f32>(_e243.x, _e243.y, _e244.x) * 0.73f)));
    d_2 = _e252;
    let _e257 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e257));
    let _e261 = p_17;
    let _e267 = seed;
    let _e269 = d_2;
    let _e270 = b_2;
    let _e278 = b_2;
    let _e279 = a_13;
    let _e287 = turbulentPair(((((_e261 * vec3<f32>(68f, 68f, 149f)) + _e267) + (vec3<f32>(_e269.x, _e269.y, _e270.x) * 1.23f)) + (vec3<f32>(_e278.x, _e278.y, _e279.y) * 1.13f)));
    let _e288 = fade;
    e = (_e287 * _e288);
    let _e292 = d_2;
    let _e296 = e;
    fine_1 = ((0.53f * _e292.y) + (0.47f * _e296.x));
    let _e301 = detail_1;
    let _e302 = footprint_1;
    if (_e301 && (_e302 < 0.015f)) {
        {
            let _e306 = p_17;
            let _e312 = e;
            let _e313 = d_2;
            let _e321 = b_2;
            let _e322 = d_2;
            let _e330 = turbulentPair((((_e306 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e312.x, _e312.y, _e313.x) * 1.76f)) + (vec3<f32>(_e321.x, _e321.y, _e322.y) * 2.1f)));
            grain = _e330;
            let _e332 = fine_1;
            let _e333 = grain;
            let _e340 = footprint_1;
            fine_1 = (_e332 + ((_e333.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e340))));
        }
    }
    let _e345 = a_13;
    let _e349 = b_2;
    let _e354 = d_2;
    let _e359 = fine_1;
    roll_1 = ((((_e345.y * 0.53f) + (_e349.x * 0.31f)) + (_e354.x * 0.16f)) + (_e359 * 0.089f));
    if false {
        local_21 = 0.025f;
    } else {
        if false {
            local_20 = 0.018f;
        } else {
            if false {
                local_19 = 0.047f;
            } else {
                if false {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e382 = local_18;
                local_19 = _e382;
            }
            let _e384 = local_19;
            local_20 = _e384;
        }
        let _e386 = local_20;
        local_21 = _e386;
    }
    let _e388 = local_21;
    amp = _e388;
    let _e390 = lat_5;
    let _e391 = roll_1;
    let _e392 = amp;
    height = (_e390 + (_e391 * _e392));
    let _e396 = a_13;
    let _e400 = b_2;
    let _e405 = d_2;
    let _e410 = fine_1;
    cloud_2 = ((((_e396.x * 0.51f) + (_e400.y * 0.39f)) + (_e405.y * 0.24f)) + (_e410 * 0.25f));
    let _e415 = a_13;
    let _e419 = b_2;
    let _e424 = d_2;
    let _e429 = e;
    ice = ((((_e415.y * 0.51f) + (_e419.x * 0.49f)) + (_e424.x * 0.35f)) + (_e429.y * 0.43f));
    let _e435 = height;
    let _e436 = cloud_2;
    let _e437 = fine_1;
    let _e438 = ice;
    return vec4<f32>(_e435, _e436, _e437, _e438);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e163 = h_2;
    let _e164 = mid_1;
    let _e166 = width_2;
    let _e168 = sq(((_e163 - _e164) / _e166));
    return exp(-(_e168));
}

fn plume(p_18: vec2<f32>, rolls: f32) -> f32 {
    var p_19: vec2<f32>;
    var rolls_1: f32;
    var x_4: f32;
    var y: f32;
    var head: f32;
    var tail: f32;
    var plumeTop: f32;

    p_19 = p_18;
    rolls_1 = rolls;
    let _e161 = p_19;
    x_4 = _e161.x;
    let _e164 = p_19;
    let _e168 = x_4;
    let _e174 = rolls_1;
    y = ((_e164.y + (0.33f * sin((2.61f * _e168)))) + (0.49f * _e174));
    let _e180 = x_4;
    let _e183 = sq((_e180 + 0.33f));
    let _e186 = y;
    let _e189 = sq((_e186 + 0.04f));
    head = exp(((-3.1f * _e183) - (2.3f * _e189)));
    let _e196 = x_4;
    let _e199 = sq((_e196 - 0.88f));
    let _e202 = y;
    let _e203 = sq(_e202);
    tail = exp(((-0.48f * _e199) - (7.4f * _e203)));
    let _e208 = head;
    let _e211 = rolls_1;
    let _e215 = tail;
    let _e218 = rolls_1;
    plumeTop = ((_e208 * (0.67f + (1.06f * _e211))) + (_e215 * (0.47f + (1.43f * _e218))));
    let _e226 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e226);
}

fn saturnClouds(uv_20: vec2<f32>, sheet: vec4<f32>, bands_1: f32) -> vec3<f32> {
    var uv_21: vec2<f32>;
    var sheet_1: vec4<f32>;
    var bands_2: f32;
    var height_1: f32;
    var a_14: f32;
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

    uv_21 = uv_20;
    sheet_1 = sheet;
    bands_2 = bands_1;
    let _e163 = sheet_1;
    height_1 = _e163.x;
    let _e166 = height_1;
    a_14 = abs(_e166);
    let _e169 = weatherTime;
    t_6 = (_e169 / dayLength);
    let _e175 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e175));
    let _e179 = a_14;
    let _e182 = lane(_e179, 0.28f, 0.036f);
    let _e184 = a_14;
    let _e187 = lane(_e184, 0.54f, 0.092f);
    let _e191 = a_14;
    let _e194 = lane(_e191, 0.79f, 0.055f);
    let _e198 = a_14;
    let _e201 = lane(_e198, 1.08f, 0.085f);
    belt_1 = (((_e182 + (0.76f * _e187)) + (0.46f * _e194)) + (0.7f * _e201));
    let _e213 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e213));
    let _e217 = col;
    let _e222 = belt_1;
    col = (_e217 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e222));
    let _e225 = col;
    let _e230 = bands_2;
    let _e236 = sheet_1;
    let _e241 = sheet_1;
    col = (_e225 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e230) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e236.y)) + vec3((0.063f * _e241.z))));
    let _e247 = col;
    let _e253 = bands_2;
    let _e256 = sheet_1;
    let _e265 = a_14;
    col = mix(_e247, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e253) + (0.106f * _e256.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e265))));
    let _e273 = radius;
    speed = (dayLength / (6.2831855f * _e273));
    let _e277 = uv_21;
    let _e280 = t_6;
    let _e282 = speed;
    let _e290 = stormOffset(_e277, vec2<f32>((0.064f + ((92f * _e280) * _e282)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e290;
    let _e292 = p_20;
    let _e293 = sheet_1;
    let _e295 = sheet_1;
    let _e300 = plume(_e292, (_e293.w + (_e295.z * 0.39f)));
    white_1 = _e300;
    let _e302 = uv_21;
    let _e305 = t_6;
    let _e307 = speed;
    let _e315 = stormOffset(_e302, vec2<f32>((0.162f + ((177f * _e305) * _e307)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e315;
    let _e316 = white_1;
    let _e318 = p_20;
    let _e319 = sheet_1;
    let _e321 = plume(_e318, _e319.w);
    white_1 = (_e316 + (0.91f * _e321));
    let _e324 = col;
    let _e330 = white_1;
    let _e331 = sat(_e330);
    col = mix(_e324, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e331)));
    let _e335 = height_1;
    if (_e335 > 1.17f) {
        {
            let _e341 = uv_21;
            theta_1 = (6.2831855f * _e341.x);
            let _e345 = theta_1;
            let _e349 = (_e345 + 0.5235988f);
            sector = ((_e349 - (floor((_e349 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e365 = height_1;
            polar_1 = (1.5707964f - _e365);
            let _e368 = polar_1;
            let _e369 = sector;
            let _e373 = sheet_1;
            let _e378 = sheet_1;
            hex = (((_e368 * cos(_e369)) + (0.012f * _e373.y)) + (0.007f * _e378.w));
            let _e388 = sheet_1;
            let _e392 = sheet_1;
            let _e397 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e388.y) + (0.065f * _e392.z)) + (0.052f * _e397))));
            let _e403 = dark;
            let _e404 = col;
            let _e407 = hex;
            col = mix(_e403, _e404, vec3(smoothstep(0.189f, 0.251f, _e407)));
            let _e411 = col;
            let _e416 = hex;
            let _e419 = lane(_e416, 0.171f, 0.035f);
            col = (_e411 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e419));
            let _e422 = col;
            let _e427 = hex;
            let _e430 = lane(_e427, 0.239f, 0.008f);
            col = (_e422 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e430));
            let _e433 = col;
            let _e438 = hex;
            let _e441 = lane(_e438, 0.219f, 0.006f);
            col = (_e433 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e441));
            let _e444 = col;
            let _e449 = polar_1;
            let _e452 = lane(_e449, 0.049f, 0.016f);
            col = (_e444 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e452));
            let _e459 = sheet_1;
            let _e465 = col;
            let _e468 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e459.z * 0.14f))), _e465, vec3(smoothstep(0.012f, 0.036f, _e468)));
        }
    }
    let _e472 = col;
    return _e472;
}

fn methaneClouds(uv_22: vec2<f32>, sheet_2: vec4<f32>, bands_3: f32) -> vec3<f32> {
    var uv_23: vec2<f32>;
    var sheet_3: vec4<f32>;
    var bands_4: f32;
    var t_7: f32;
    var h_3: f32;
    var a_15: f32;
    var pale: bool = false;
    var local_22: f32;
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

    uv_23 = uv_22;
    sheet_3 = sheet_2;
    bands_4 = bands_3;
    let _e163 = weatherTime;
    t_7 = (_e163 / dayLength);
    let _e166 = sheet_3;
    h_3 = _e166.x;
    let _e169 = h_3;
    a_15 = abs(_e169);
    let _e176 = pale;
    if _e176 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e182 = local_22;
    let _e183 = t_7;
    let _e189 = radius;
    current_1 = (((_e182 * _e183) * dayLength) / (6.2831855f * _e189));
    let _e193 = sheet_3;
    let _e195 = sheet_3;
    rows = (_e193.y + (_e195.z * 0.42f));
    let _e201 = h_3;
    let _e204 = lane(_e201, 0.584f, 0.079f);
    let _e206 = h_3;
    let _e210 = lane(_e206, -0.73f, 0.095f);
    let _e214 = h_3;
    let _e217 = lane(_e214, 0.038f, 0.045f);
    let _e221 = h_3;
    let _e225 = lane(_e221, -0.38f, 0.043f);
    streaks = (((_e204 + (0.91f * _e210)) + (0.74f * _e217)) + (0.78f * _e225));
    let _e231 = sheet_3;
    let _e234 = sheet_3;
    let _e239 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e231.w + (0.39f * _e234.z))) * _e239);
    let _e242 = pale;
    if _e242 {
        {
            let _e245 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e245);
            let _e256 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e256));
            let _e260 = paint;
            let _e266 = bands_4;
            let _e269 = rows;
            paint = (_e260 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e266) + (1.91f * _e269))));
            let _e274 = paint;
            let _e279 = h_3;
            let _e282 = lane(_e279, 0.772f, 0.023f);
            paint = (_e274 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e282));
            let _e285 = paint;
            let _e290 = h_3;
            let _e293 = lane(_e290, 0.666f, 0.037f);
            let _e294 = h_3;
            let _e298 = lane(_e294, -0.394f, 0.116f);
            paint = (_e285 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e293 + _e298)));
            let _e302 = uv_23;
            let _e304 = current_1;
            let _e311 = stormOffset(_e302, vec2<f32>((0.096f + _e304), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e312 = sheet_3;
            let _e314 = plume(_e311, _e312.w);
            squall_1 = _e314;
            let _e316 = squall_1;
            let _e318 = uv_23;
            let _e321 = current_1;
            let _e329 = stormOffset(_e318, vec2<f32>((0.028f + (1.4f * _e321)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e330 = sheet_3;
            let _e332 = plume(_e329, _e330.z);
            squall_1 = (_e316 + (0.87f * _e332));
            let _e335 = paint;
            let _e341 = squall_1;
            let _e344 = veil;
            let _e347 = sat(((0.66f * _e341) + (0.42f * _e344)));
            return mix(_e335, vec3<f32>(0.942f, 1f, 1f), vec3(_e347));
        }
    }
    let _e360 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e360 * 7.3f))))));
    let _e369 = paint_1;
    let _e375 = bands_4;
    let _e378 = rows;
    paint_1 = (_e369 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e375) + (1.67f * _e378))));
    let _e383 = paint_1;
    let _e388 = h_3;
    let _e392 = lane(_e388, -0.44f, 0.076f);
    let _e393 = h_3;
    let _e396 = lane(_e393, 0.298f, 0.137f);
    paint_1 = (_e383 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e392 + _e396)));
    let _e400 = paint_1;
    let _e407 = a_15;
    paint_1 = (_e400 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e407)));
    let _e411 = uv_23;
    let _e413 = current_1;
    let _e417 = t_7;
    let _e427 = stormOffset(_e411, vec2<f32>((0.055f + _e413), (0.379f + (0.002f * sin((_e417 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e427;
    let _e429 = uv_23;
    let _e431 = current_1;
    let _e440 = stormOffset(_e429, vec2<f32>((0.183f + (_e431 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e440;
    let _e443 = p_21;
    let _e445 = p_21;
    p_21.y = (_e443.y + (_e445.x * 0.15f));
    let _e450 = p_21;
    let _e452 = q_5;
    dark_1 = min(length(_e450), length(_e452));
    let _e456 = t_7;
    let _e459 = turn((_e456 * 1.38f));
    let _e460 = p_21;
    let _e463 = ((_e459 * _e460) * 2.7f);
    let _e465 = t_7;
    let _e470 = noise3_(vec3<f32>(_e463.x, _e463.y, (0.35f * _e465)));
    eddy_1 = (_e470 - 0.5f);
    let _e477 = dark_1;
    let _e479 = rows;
    let _e483 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e477 + (0.21f * _e479)) + (0.21f * _e483))));
    let _e489 = paint_1;
    let _e495 = eddy_1;
    let _e500 = rows;
    let _e504 = eye_1;
    paint_1 = mix(_e489, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e495))) + vec3((0.062f * _e500))), vec3((_e504 * 0.89f)));
    let _e509 = p_21;
    let _e519 = sheet_3;
    let _e522 = sheet_3;
    let _e526 = plume(((_e509 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e519.w + (0.31f * _e522.z)));
    companion_1 = _e526;
    let _e528 = companion_1;
    let _e530 = p_21;
    let _e541 = sheet_3;
    let _e545 = sheet_3;
    let _e549 = plume(((_e530 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e541.z) + (0.37f * _e545.w)));
    companion_1 = (_e528 + (0.92f * _e549));
    let _e552 = companion_1;
    let _e554 = p_21;
    let _e565 = sheet_3;
    let _e568 = sheet_3;
    let _e572 = plume(((_e554 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e565.z - (0.22f * _e568.w)));
    companion_1 = (_e552 + (0.56f * _e572));
    let _e575 = companion_1;
    let _e577 = q_5;
    let _e587 = sheet_3;
    let _e589 = plume(((_e577 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e587.y);
    companion_1 = (_e575 + (0.72f * _e589));
    let _e592 = p_21;
    let _e595 = t_7;
    lee = (_e592 - vec2<f32>((0.43f + (0.061f * sin((_e595 * 2.7f)))), -0.956f));
    let _e606 = lee;
    let _e609 = lee;
    let _e613 = t_7;
    let _e621 = sheet_3;
    band = ((_e606.y + (0.161f * sin(((_e609.x * 3.1f) + (_e613 * 0.18f))))) + (0.196f * _e621.z));
    let _e626 = lee;
    let _e632 = sq(((_e626.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e632));
    let _e636 = band;
    let _e639 = lane(_e636, 0.022f, 0.068f);
    let _e641 = band;
    let _e645 = lane(_e641, -0.129f, 0.042f);
    let _e649 = band;
    let _e652 = lane(_e649, 0.202f, 0.036f);
    cloud_3 = ((_e639 + (0.58f * _e645)) + (0.45f * _e652));
    let _e656 = cloud_3;
    let _e657 = tail_1;
    let _e661 = sheet_3;
    let _e664 = sheet_3;
    cloud_3 = (_e656 * (_e657 * smoothstep(-0.28f, 0.2f, (_e661.w + (0.43f * _e664.z)))));
    let _e671 = tail_1;
    let _e672 = band;
    let _e675 = lane(_e672, 0.121f, 0.121f);
    shadow = (_e671 * _e675);
    let _e678 = uv_23;
    let _e681 = current_1;
    let _e689 = stormOffset(_e678, vec2<f32>((0.411f + (1.57f * _e681)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e689;
    let _e691 = high;
    let _e692 = sheet_3;
    let _e695 = sheet_3;
    let _e699 = plume(_e691, (_e692.w + (0.14f * _e695.z)));
    thread = _e699;
    let _e701 = thread;
    let _e703 = high;
    let _e712 = sheet_3;
    let _e714 = plume(((_e703 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e712.z);
    thread = (_e701 + (0.42f * _e714));
    let _e717 = paint_1;
    let _e720 = shadow;
    let _e724 = veil;
    paint_1 = (_e717 * ((1f - (0.206f * _e720)) - (0.124f * _e724)));
    let _e728 = paint_1;
    let _e734 = companion_1;
    let _e737 = veil;
    let _e741 = cloud_3;
    let _e745 = thread;
    let _e748 = sat(((((0.89f * _e734) + (0.66f * _e737)) + (0.74f * _e741)) + (0.89f * _e745)));
    return mix(_e728, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e748));
}

fn youngClouds(sheet_4: vec4<f32>, bands_5: f32, mu: f32) -> vec3<f32> {
    var sheet_5: vec4<f32>;
    var bands_6: f32;
    var mu_1: f32;
    var k_2: f32 = 5f;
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
    let _e169 = sheet_5;
    let _e175 = sheet_5;
    let _e180 = bands_6;
    let _e184 = sheet_5;
    let _e187 = k_2;
    let _e190 = k_2;
    pattern = ((((0.48f + (_e169.y * 0.63f)) + (0.15f * _e175.z)) + (0.32f * _e180)) + (0.172f * sin(((_e184.x * (12f + _e187)) + _e190))));
    let _e198 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e198);
    if false {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    if false {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    if false {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e244 = dark_2;
    let _e245 = high_1;
    let _e246 = bright;
    dust = mix(_e244, _e245, vec3(_e246));
    let _e250 = dust;
    let _e257 = pattern;
    let _e258 = sheet_5;
    dust = (_e250 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e257 + (_e258.w * 0.36f)))));
    if false {
        {
            let _e272 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e272);
            let _e277 = day;
            let _e281 = sheet_5;
            let _e286 = bands_6;
            heat = (((0.28f + (0.63f * _e277)) + (0.39f * _e281.y)) + (0.12f * _e286));
            let _e298 = heat;
            let _e299 = sat(_e298);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e299));
            let _e302 = dust;
            let _e309 = heat;
            let _e310 = sheet_5;
            dust = (_e302 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e309 + (_e310.w * 0.16f)))));
            let _e318 = dust;
            let _e324 = bright;
            let _e330 = day;
            dust = mix(_e318, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e324))), vec3((0.54f * (1f - _e330))));
        }
    }
    let _e335 = dust;
    return _e335;
}

fn surveyDeck(uv_24: vec2<f32>, sheet_6: vec4<f32>, bands_7: f32) -> vec3<f32> {
    var uv_25: vec2<f32>;
    var sheet_7: vec4<f32>;
    var bands_8: f32;
    var ice_1: bool = false;
    var dye: vec3<f32>;
    var lat_6: f32;
    var seed_1: f32;
    var pattern_1: f32;
    var local_23: vec3<f32>;
    var deep: vec3<f32>;
    var local_24: f32;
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
    var local_25: vec3<f32>;
    var core_1: vec3<f32>;
    var eye_2: vec3<f32>;
    var crown: f32;
    var bright_1: vec3<f32>;
    var spin_1: f32;
    var tail_2: f32;

    uv_25 = uv_24;
    sheet_7 = sheet_6;
    bands_8 = bands_7;
    let _e167 = tint;
    dye = sqrt(_e167);
    let _e170 = sheet_7;
    lat_6 = _e170.x;
    let _e173 = mwStorm;
    seed_1 = fract((_e173.z * 411.61f));
    let _e181 = bands_8;
    let _e185 = sheet_7;
    let _e190 = sheet_7;
    let _e195 = lat_6;
    let _e197 = seed_1;
    let _e202 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e181)) + (0.65f * _e185.y)) + (0.21f * _e190.z)) + (0.134f * sin(((_e195 * (14f + (_e197 * 8f))) + (_e202 * 27f)))));
    let _e210 = ice_1;
    if _e210 {
        let _e215 = dye;
        let _e221 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e215 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e221));
    } else {
        let _e228 = dye;
        let _e234 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e228 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e234));
    }
    let _e238 = local_23;
    deep = _e238;
    let _e240 = dye;
    let _e243 = ice_1;
    if _e243 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e247 = local_24;
    high_2 = mix(_e240, vec3(1f), vec3(_e247));
    let _e251 = deep;
    let _e252 = high_2;
    let _e256 = pattern_1;
    paint_2 = mix(_e251, _e252, vec3(smoothstep(-0.19f, 1.08f, _e256)));
    let _e261 = paint_2;
    let _e268 = pattern_1;
    let _e270 = sheet_7;
    paint_2 = (_e261 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e268 + (0.35f * _e270.w)))));
    let _e277 = mwStorm;
    hemisphere = sign((_e277.y - 0.5f));
    let _e283 = mwStorm;
    let _e288 = seed_1;
    axes_4 = (_e283.z * vec2<f32>(1f, (1.16f + (0.42f * _e288))));
    let _e294 = uv_25;
    let _e295 = mwStorm;
    let _e297 = axes_4;
    let _e298 = stormOffset(_e294, _e295.xy, _e297);
    p_22 = _e298;
    let _e301 = p_22;
    let _e303 = hemisphere;
    p_22.y = (_e301.y * _e303);
    let _e305 = weatherTime;
    timeDays = (_e305 / dayLength);
    let _e308 = p_22;
    let _e313 = p_22;
    if ((abs(_e308.x) < 4.4f) && (abs(_e313.y) < 3.7f)) {
        {
            let _e319 = timeDays;
            let _e321 = seed_1;
            phase_3 = (_e319 * (1.13f + (_e321 * 0.78f)));
            let _e327 = p_22;
            q_6 = ((_e327 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e337 = p_22;
            let _e339 = (_e337 * 2.35f);
            let _e341 = timeDays;
            let _e346 = turbulentPair(vec3<f32>(_e339.x, _e339.y, (0.27f * _e341)));
            curl_2 = _e346;
            let _e348 = p_22;
            let _e350 = curl_2;
            r_8 = length((_e348 + (0.11f * _e350)));
            let _e355 = q_6;
            let _e357 = curl_2;
            s_3 = length((_e355 - (0.19f * _e357)));
            let _e362 = phase_3;
            let _e364 = r_8;
            let _e367 = turn((_e362 + (0.98f * _e364)));
            let _e368 = p_22;
            flow_1 = (_e367 * _e368);
            let _e371 = phase_3;
            let _e376 = s_3;
            let _e379 = turn(((-(_e371) * 1.57f) - (1.42f * _e376)));
            let _e380 = q_6;
            eddy_2 = (_e379 * _e380);
            let _e383 = flow_1;
            let _e385 = (_e383 * 5.2f);
            let _e387 = timeDays;
            let _e393 = curl_2;
            let _e394 = (1.3f * _e393);
            let _e395 = seed_1;
            let _e400 = turbulentPair((vec3<f32>(_e385.x, _e385.y, (0.43f * _e387)) + vec3<f32>(_e394.x, _e394.y, _e395)));
            channels = _e400;
            let _e402 = channels;
            let _e405 = flow_1;
            let _e407 = (_e405 * 16.3f);
            let _e409 = channels;
            let _e415 = turbulentPair(vec3<f32>(_e407.x, _e407.y, (1.7f * _e409.y)));
            rolls_2 = (_e402.x + (0.42f * _e415.y));
            let _e422 = sheet_7;
            let _e427 = rolls_2;
            haze = ((0.61f + (0.21f * _e422.w)) + (0.53f * _e427));
            let _e431 = ice_1;
            if _e431 {
                let _e432 = deep;
                local_25 = (_e432 * 0.61f);
            } else {
                let _e435 = deep;
                let _e444 = seed_1;
                local_25 = mix((_e435 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e444))));
            }
            let _e450 = local_25;
            core_1 = _e450;
            let _e452 = core_1;
            let _e453 = high_2;
            let _e456 = rolls_2;
            let _e461 = r_8;
            let _e463 = rolls_2;
            eye_2 = mix(_e452, _e453, vec3(((0.23f + (0.24f * _e456)) + (0.12f * sin(((18f * _e461) + (_e463 * 3.4f)))))));
            let _e473 = r_8;
            let _e476 = rolls_2;
            let _e480 = lane(_e473, (0.91f + (0.045f * _e476)), 0.164f);
            let _e482 = r_8;
            let _e485 = sheet_7;
            let _e490 = lane(_e482, (1.23f + (0.052f * _e485.w)), 0.094f);
            crown = (_e480 + (0.54f * _e490));
            let _e494 = paint_2;
            let _e495 = eye_2;
            let _e499 = r_8;
            let _e501 = rolls_2;
            paint_2 = mix(_e494, _e495, vec3((1f - smoothstep(0.69f, 1.1f, (_e499 + (0.079f * _e501))))));
            let _e508 = high_2;
            bright_1 = mix(_e508, vec3(1f), vec3(0.73f));
            let _e515 = paint_2;
            let _e516 = bright_1;
            let _e517 = crown;
            let _e518 = haze;
            let _e521 = r_8;
            let _e524 = lane(_e521, 0.43f, 0.09f);
            let _e527 = sat(((_e517 * _e518) + (0.21f * _e524)));
            paint_2 = mix(_e515, _e516, vec3(_e527));
            let _e530 = eddy_2;
            let _e532 = (_e530 * 5.4f);
            let _e534 = timeDays;
            let _e539 = turbulentPair(vec3<f32>(_e532.x, _e532.y, (0.39f * _e534)));
            spin_1 = _e539.x;
            let _e542 = paint_2;
            let _e543 = deep;
            let _e548 = s_3;
            let _e550 = spin_1;
            paint_2 = mix(_e542, _e543, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e548 + (0.16f * _e550)))))));
            let _e558 = paint_2;
            let _e559 = bright_1;
            let _e562 = spin_1;
            let _e565 = s_3;
            let _e568 = spin_1;
            let _e572 = lane(_e565, (0.91f + (0.09f * _e568)), 0.23f);
            let _e574 = sat(((0.78f + (0.72f * _e562)) * _e572));
            paint_2 = mix(_e558, _e559, vec3(_e574));
            let _e577 = p_22;
            let _e583 = sq(((_e577.x - 1.52f) * 0.64f));
            let _e586 = p_22;
            let _e591 = curl_2;
            let _e596 = p_22;
            let _e601 = lane(_e586.y, ((-0.92f + (0.19f * _e591.y)) + (0.14f * _e596.x)), 0.13f);
            tail_2 = (exp(-(_e583)) * _e601);
            let _e604 = paint_2;
            let _e605 = bright_1;
            let _e606 = tail_2;
            let _e608 = sheet_7;
            let _e611 = sat((0.63f + _e608.w));
            paint_2 = mix(_e604, _e605, vec3((_e606 * _e611)));
        }
    }
    let _e615 = paint_2;
    return _e615;
}

fn giantDeck(uv_26: vec2<f32>, sheet_8: vec4<f32>, mu_2: f32) -> vec3<f32> {
    var uv_27: vec2<f32>;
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
    var a_16: f32;
    var b_3: f32;

    uv_27 = uv_26;
    sheet_9 = sheet_8;
    mu_3 = mu_2;
    let _e163 = sheet_9;
    h_4 = _e163.x;
    let _e166 = h_4;
    let _e172 = h_4;
    let _e181 = h_4;
    let _e188 = h_4;
    rows_1 = ((((sin((_e166 * 23f)) * 0.31f) + (sin(((_e172 * 43f) + 0.7f)) * 0.221f)) + (sin((_e181 * 98f)) * 0.16f)) + (sin(((_e188 * 166f) + 0.9f)) * 0.091f));
    let _e198 = rows_1;
    let _e201 = h_4;
    let _e206 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e201 * 0.26f)), 0f);
    rows_1 = (_e198 + (0.37f * (_e206.z - 0.5f)));
    let _e212 = rows_1;
    let _e215 = h_4;
    let _e220 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e215 * 0.75f)), 0f);
    rows_1 = (_e212 + (0.18f * (_e220.y - 0.5f)));
    let _e226 = mwStorm;
    if (_e226.z > 0f) {
        let _e230 = uv_27;
        let _e231 = sheet_9;
        let _e232 = rows_1;
        let _e233 = surveyDeck(_e230, _e231, _e232);
        return _e233;
    }
    if false {
        let _e237 = uv_27;
        let _e238 = sheet_9;
        let _e239 = rows_1;
        let _e240 = saturnClouds(_e237, _e238, _e239);
        return _e240;
    }
    if false {
        let _e248 = uv_27;
        let _e249 = sheet_9;
        let _e250 = rows_1;
        let _e251 = methaneClouds(_e248, _e249, _e250);
        return _e251;
    }
    if false {
        {
            let _e257 = h_4;
            let _e264 = rows_1;
            let _e268 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e257 * 7.9f)))) + (0.32f * _e264)) + (0.61f * _e268.y));
            let _e283 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e283)));
            let _e288 = h_4;
            let _e291 = lane(_e288, 0.21f, 0.066f);
            let _e292 = h_4;
            let _e296 = lane(_e292, -0.38f, 0.13f);
            let _e298 = h_4;
            let _e301 = lane(_e298, 0.68f, 0.16f);
            jet_1 = ((_e291 + _e296) + _e301);
            let _e304 = clouds;
            let _e311 = band_1;
            let _e313 = sheet_9;
            let _e320 = jet_1;
            return mix(_e304, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e311 + (0.42f * _e313.w))) * (0.28f + (0.62f * _e320)))));
        }
    }
    if false {
        {
            let _e331 = rows_1;
            let _e335 = sheet_9;
            let _e340 = sheet_9;
            let _e345 = h_4;
            band_2 = ((((0.57f + (0.47f * _e331)) + (0.49f * _e335.y)) + (0.19f * _e340.z)) + (0.093f * cos((_e345 * 16f))));
            let _e362 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e362)));
            let _e367 = gold;
            let _e374 = band_2;
            let _e376 = sheet_9;
            return mix(_e367, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e374 + (0.26f * _e376.w))) * 0.793f)));
        }
    }
    if true {
        {
            let _e389 = rows_1;
            let _e394 = sheet_9;
            let _e399 = sheet_9;
            f_3 = (((0.484f + (_e389 * 0.41f)) + (0.43f * _e394.y)) + (0.11f * _e399.z));
            let _e414 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e414)));
            let _e419 = ice_2;
            let _e426 = f_3;
            ice_2 = mix(_e419, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e426)));
            let _e432 = h_4;
            let _e436 = sheet_9;
            let _e444 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e432 * 13f) + (0.53f * _e436.w)))) * smoothstep(0.06f, 0.68f, abs(_e444)));
            let _e449 = ice_2;
            let _e456 = f_3;
            let _e461 = brass;
            return mix(_e449, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e456))), vec3((0.62f * _e461)));
        }
    }
    if false {
        {
            let _e468 = h_4;
            a_16 = abs(_e468);
            let _e471 = a_16;
            let _e474 = lane(_e471, 0.22f, 0.077f);
            let _e476 = a_16;
            let _e479 = lane(_e476, 0.49f, 0.088f);
            let _e483 = a_16;
            let _e486 = lane(_e483, 0.81f, 0.053f);
            b_3 = ((_e474 + (0.69f * _e479)) + (0.49f * _e486));
            let _e499 = b_3;
            let _e504 = rows_1;
            let _e507 = sheet_9;
            let _e512 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e499))) + vec3((((0.14f * _e504) + (0.24f * _e507.y)) + (0.11f * _e512.z))));
        }
    }
    let _e518 = sheet_9;
    let _e519 = rows_1;
    let _e520 = mu_3;
    let _e521 = youngClouds(_e518, _e519, _e520);
    return _e521;
}

fn cloudDetail(p_23: vec2<f32>, scale_5: f32, gradient_6: mat2x2<f32>) -> f32 {
    var p_24: vec2<f32>;
    var scale_6: f32;
    var gradient_7: mat2x2<f32>;
    var frequency: vec2<f32> = vec2<f32>(0.0006f, 0.0003f);
    var shape: vec2<f32> = vec2<f32>(1f, 0.52f);
    var warp: vec2<f32>;

    p_24 = p_23;
    scale_6 = scale_5;
    gradient_7 = gradient_6;
    let _e171 = p_24;
    let _e172 = frequency;
    let _e174 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e171 * _e172));
    warp = _e174.yz;
    let _e177 = p_24;
    let _e178 = shape;
    let _e181 = warp;
    let _e184 = scale_6;
    let _e185 = shape;
    let _e187 = gradient_7;
    let _e188 = fbm(((_e177 * _e178) + (4f * _e181)), (_e184 * _e185), _e187);
    return _e188;
}

fn tile(uv_28: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_29: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_29 = uv_28;
    gradient_9 = gradient_8;
    let _e162 = tileWeight;
    let _e165 = tileBody;
    let _e166 = body;
    if ((_e162 <= 0.001f) || (_e165 != _e166)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e172 = uv_29;
    let _e173 = tileOrigin;
    p_25 = (_e172 - _e173);
    let _e177 = p_25;
    p_25.x = fract(_e177.x);
    let _e180 = p_25;
    p_25 = (_e180 * vec2<f32>(6f, 3f));
    let _e185 = tileWeight;
    let _e189 = p_25;
    let _e194 = p_25;
    (*strength) = (_e185 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e189.x - 0.5f)), abs((_e194.y - 0.5f))))));
    let _e203 = p_25;
    let _e204 = gradient_9;
    let _e205 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e203, _e204);
    tex = _e205;
    let _e208 = tex;
    let _e214 = sat(((_e208.w - 0.156863f) * 1.187f));
    tex.w = _e214;
    let _e215 = tex;
    return _e215;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e162 = p_27;
    let _e163 = gradient_11;
    let _e166 = tile(_e162, _e163, (&w_2));
    detailMap = _e166;
    let _e168 = p_27;
    let _e169 = gradient_11;
    let _e170 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e168, _e169);
    let _e172 = detailMap;
    let _e174 = w_2;
    return mix(_e170.x, _e172.w, _e174);
}

fn cloud_4(p_28: vec2<f32>, gradient_12: mat2x2<f32>) -> f32 {
    var p_29: vec2<f32>;
    var gradient_13: mat2x2<f32>;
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
    gradient_13 = gradient_12;
    let _e161 = p_29;
    let _e162 = gradient_13;
    let _e163 = rawCloud(_e161, _e162);
    alpha = _e163;
    let _e165 = detail_1;
    if !(_e165) {
        {
            let _e170 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e170));
            let _e174 = close;
            if (_e174 < 0.005f) {
                let _e177 = alpha;
                return _e177;
            }
            let _e182 = p_29;
            let _e183 = scale_7;
            q_7 = (_e182 * _e183);
            let _e186 = scale_7;
            let _e187 = gradient_13;
            let _e188 = noisePixels(_e186, _e187);
            pixels_3 = _e188;
            let _e190 = q_7;
            let _e191 = pixels_3;
            let _e192 = noise(_e190, _e191);
            cell_1 = _e192;
            let _e194 = q_7;
            let _e197 = cell_1;
            let _e202 = pixels_3;
            let _e205 = noise(((_e194 * 4.3f) + vec2((_e197 * 0.71f))), (_e202 * 4.3f));
            tuft_1 = _e205;
            let _e207 = q_7;
            let _e210 = tuft_1;
            let _e215 = pixels_3;
            let _e218 = noise(((_e207 * 13.9f) + vec2((_e210 * 1.6f))), (_e215 * 13.9f));
            ripple = _e218;
            let _e220 = alpha;
            let _e222 = cell_1;
            let _e225 = tuft_1;
            let _e229 = ripple;
            let _e234 = close;
            let _e238 = alpha;
            let _e242 = sat((_e220 + ((((((0.49f * _e222) + (0.35f * _e225)) + (0.25f * _e229)) - 0.53f) * _e234) * smoothstep(0f, 0.28f, _e238))));
            return _e242;
        }
    }
    let _e243 = p_29;
    let _e247 = gradient_13;
    let _e248 = cloudDetail((_e243 * 26400f), 26400f, _e247);
    f_4 = _e248;
    let _e250 = p_29;
    let _e253 = f_4;
    let _e259 = gradient_13;
    let _e260 = cloudDetail(((_e250 * 78200f) + vec2((_e253 * 1.6f))), 78200f, _e259);
    cumulus = _e260;
    let _e262 = p_29;
    let _e265 = f_4;
    let _e271 = gradient_13;
    let _e272 = cloudDetail(((_e262 * 8700f) + vec2((_e265 * 1.4f))), 8700f, _e271);
    cells = _e272;
    let _e274 = f_4;
    let _e279 = cumulus;
    let _e285 = cells;
    d_3 = ((((_e274 - 0.5f) * 0.81f) + ((_e279 - 0.52f) * 0.69f)) + ((_e285 - 0.44f) * 0.63f));
    let _e292 = alpha;
    let _e293 = d_3;
    let _e296 = alpha;
    let _e304 = alpha;
    let _e311 = cumulus;
    let _e316 = cells;
    let _e320 = sat(((_e292 + ((_e293 * min(1f, (0.51f + (_e296 * 2f)))) * smoothstep(0.004f, 0.19f, _e304))) + ((0.17f * smoothstep(0.64f, 0.81f, _e311)) * smoothstep(0.4f, 0.69f, _e316))));
    return _e320;
}

fn layerDist(dir: vec3<f32>, shell: f32) -> f32 {
    var dir_1: vec3<f32>;
    var shell_1: f32;
    var q_8: f32;
    var a_17: f32;
    var k_3: f32;
    var disc: f32;
    var r_9: f32;
    var local_26: f32;

    dir_1 = dir;
    shell_1 = shell;
    let _e161 = eye_3;
    let _e162 = dir_1;
    q_8 = dot(_e161, _e162);
    let _e165 = dir_1;
    let _e166 = dir_1;
    a_17 = dot(_e165, _e166);
    let _e169 = c_3;
    let _e170 = shell_1;
    let _e172 = shell_1;
    k_3 = (_e169 - (_e170 * (2f + _e172)));
    let _e177 = q_8;
    let _e178 = q_8;
    let _e180 = a_17;
    let _e181 = k_3;
    disc = ((_e177 * _e178) - (_e180 * _e181));
    let _e185 = disc;
    if (_e185 <= 0f) {
        return -1f;
    }
    let _e190 = disc;
    r_9 = sqrt(_e190);
    let _e193 = k_3;
    if (_e193 < 0f) {
        let _e196 = q_8;
        let _e198 = r_9;
        let _e200 = a_17;
        local_26 = ((-(_e196) + _e198) / _e200);
    } else {
        let _e202 = k_3;
        let _e203 = q_8;
        let _e205 = r_9;
        local_26 = (_e202 / (-(_e203) + _e205));
    }
    let _e209 = local_26;
    return _e209;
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
    let _e163 = p_31;
    let _e164 = fwidth(_e163);
    footprint_3 = _e164;
    let _e165 = width_4;
    let _e170 = footprint_3;
    w_3 = (vec2(_e165) + min(vec2(0.48f), (0.65f * _e170)));
    let _e178 = w_3;
    let _e179 = p_31;
    let _e188 = width_4;
    let _e190 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e178, abs((fract(_e179) - vec2(0.5f))))) * _e188) / _e190);
    let _e193 = lamp_2;
    let _e195 = lamp_2;
    return max(_e193.x, _e195.y);
}

fn nightDistrict(uv_30: vec2<f32>, p_32: vec3<f32>, distanceKm: f32, radiance: vec3<f32>, gradient_14: mat2x2<f32>) -> vec3<f32> {
    var uv_31: vec2<f32>;
    var p_33: vec3<f32>;
    var distanceKm_1: f32;
    var radiance_1: vec3<f32>;
    var gradient_15: mat2x2<f32>;
    var xy: vec2<f32>;
    var local_27: vec2<f32>;
    var river: bool;
    var coarse: vec2<f32>;
    var zone: vec2<f32>;
    var q_9: vec2<f32>;
    var pixel_2: vec2<f32> = vec2(0f);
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

    uv_31 = uv_30;
    p_33 = p_32;
    distanceKm_1 = distanceKm;
    radiance_1 = radiance;
    gradient_15 = gradient_14;
    let _e167 = uv_31;
    xy = ((_e167 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e177 = p_33;
    let _e180 = flatten;
    let _e186 = uvmap(normalize((_e177 * vec3<f32>(1f, (1f / _e180), 1f))));
    local_27 = (_e186 - vec2<f32>(0.83741665f, 0.6735f));
    let _e192 = local_27;
    local_27 = (_e192 * vec2<f32>(34280f, -20015f));
    let _e198 = local_27;
    let _e199 = local_27;
    river = (dot(_e198, _e199) < 1230f);
    let _e204 = river;
    if _e204 {
        let _e205 = local_27;
        xy = _e205;
    }
    let _e206 = xy;
    let _e210 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e206 * 0.00121f), 0f);
    coarse = _e210.yz;
    let _e213 = xy;
    let _e217 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e213 * 0.00564f), 0f);
    zone = _e217.xw;
    let _e220 = xy;
    let _e225 = xy;
    let _e230 = coarse;
    let _e237 = zone;
    q_9 = ((_e220 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e225)))) * (_e230 - vec2(0.5f)))) + (0.22f * (_e237 - vec2(0.5f))));
    let _e247 = q_9;
    let _e253 = pixel_2;
    let _e258 = avenue((_e247 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e253 / vec2<f32>(0.112f, 0.098f)));
    block = _e258;
    let _e260 = q_9;
    let _e270 = pixel_2;
    let _e275 = avenue(((_e260 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e270 / vec2<f32>(0.467f, 0.49f)));
    ring = _e275;
    let _e285 = q_9;
    let _e287 = zone;
    let _e303 = pixel_2;
    let _e309 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e285 + (0.41f * _e287))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e303) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e309;
    let _e311 = q_9;
    let _e313 = coarse;
    let _e317 = zone;
    let _e325 = pixel_2;
    let _e330 = avenue((((_e311 + (0.73f * _e313)) + (0.65f * _e317)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e325 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e330;
    let _e335 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e335));
    let _e339 = xy;
    let _e343 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e339 * 0.00041f), 0f);
    belt_2 = _e343.x;
    let _e346 = xy;
    let _e350 = distanceKm_1;
    let _e356 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e346 * 0.046f), log2(clamp((0.03f * _e350), 1f, 16f)));
    detail = _e356.x;
    let _e361 = detail;
    let _e365 = block;
    let _e369 = ring;
    let _e373 = trunk;
    let _e377 = bypass;
    housing = (((((0.075f + (0.12f * _e361)) + (0.37f * _e365)) + (0.58f * _e369)) + (0.73f * _e373)) + (0.79f * _e377));
    let _e384 = zone;
    let _e388 = coarse;
    let _e393 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e384.x) + (0.51f * _e388.y)) + (0.13f * _e393)));
    let _e400 = coarse;
    let _e405 = belt_2;
    let _e409 = detail;
    regional = (((0.29f + (0.58f * _e400.x)) + (0.22f * _e405)) + (0.113f * _e409));
    let _e413 = regional;
    let _e416 = busy;
    let _e419 = housing;
    let _e421 = spread;
    density_3 = mix(_e413, ((0.25f + (0.83f * _e416)) * _e419), _e421);
    let _e424 = river;
    if _e424 {
        {
            let _e425 = q_9;
            let _e431 = xy;
            let _e436 = coarse;
            band_3 = abs(((_e425.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e431)) * 2.35f) * (_e436.x - 0.5f))));
            let _e444 = density_3;
            let _e449 = band_3;
            density_3 = (_e444 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e449)));
        }
    }
    let _e463 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e463.y)));
    let _e469 = radiance_1;
    let _e470 = lights;
    let _e472 = density_3;
    let _e476 = spread;
    return (((_e469 * _e470) * _e472) * (1.16f + (0.86f * _e476)));
}

fn earth(dir_2: vec3<f32>, p_34: vec3<f32>, n_3: vec3<f32>, uv_32: vec2<f32>, dist: f32, mu_4: f32) -> vec3<f32> {
    var dir_3: vec3<f32>;
    var p_35: vec3<f32>;
    var n_4: vec3<f32>;
    var uv_33: vec2<f32>;
    var dist_1: f32;
    var mu_5: f32;
    var surfaceGradient: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f));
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
    var pc: vec2<f32>;
    var shadow_1: vec2<f32>;
    var local_28: f32;
    var timeA: f32;
    var shA: vec2<f32>;
    var shade_1: f32;
    var local_29: f32;
    var timeB: f32;
    var highT: f32;
    var top: vec2<f32>;
    var high_3: vec2<f32>;
    var cirrus: f32;
    var thinShade: f32;
    var local_30: f32;
    var highB: vec2<f32>;
    var footprintKm_2: f32;
    var core_2: vec3<f32>;
    var dark_3: vec4<f32>;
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

    dir_3 = dir_2;
    p_35 = p_34;
    n_4 = n_3;
    uv_33 = uv_32;
    dist_1 = dist;
    mu_5 = mu_4;
    let _e175 = surfaceGradient;
    cloudGradient = _e175;
    let _e177 = light;
    L = _e177;
    let _e182 = mu_5;
    let _e184 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e182) * _e184);
    let _e191 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e191));
    let _e195 = uv_33;
    let _e196 = surfaceGradient;
    let _e197 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e195, _e196);
    land = _e197.xyz;
    let _e201 = uv_33;
    let _e202 = surfaceGradient;
    let _e205 = tile(_e201, _e202, (&w_4));
    detailMap_1 = _e205;
    let _e207 = land;
    let _e208 = detailMap_1;
    let _e210 = w_4;
    land = mix(_e207, _e208.xyz, vec3(_e210));
    let _e213 = uv_33;
    let _e214 = surfaceGradient;
    let _e215 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e213, _e214);
    mask = _e215.xy;
    let _e220 = mask;
    water = smoothstep(0.26f, 0.8f, _e220.x);
    let _e226 = land;
    let _e228 = land;
    let _e235 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e226.z - _e228.y)) * (1f - smoothstep(0.11f, 0.29f, _e235.x)));
    let _e244 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e244.x - 0.5f))));
    let _e252 = water;
    let _e253 = coast;
    let _e254 = w_4;
    let _e257 = transition;
    water = mix(_e252, _e253, ((_e254 * 0.41f) * _e257));
    let _e260 = land;
    let _e265 = water;
    let _e269 = land;
    land = mix(_e260, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e265 * (1f - smoothstep(0.05f, 0.13f, _e269.y))) * 0.83f)));
    let _e282 = mask;
    let _e289 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e282.y, 0.85f)) * 2.1f) * _e289);
    let _e297 = land;
    base = (_e297 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e308 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e308 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e316 = deep_1;
    let _e321 = uv_33;
    let _e329 = surfaceGradient;
    let _e330 = fbm((_e321 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e329);
    deep_1 = (_e316 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e330 - 0.5f)));
    let _e335 = base;
    let _e336 = deep_1;
    let _e337 = water;
    base = mix(_e335, _e336, vec3(_e337));
    let _e341 = n_4;
    let _e342 = dir_3;
    let _e345 = sat((1f + dot(_e341, _e342)));
    f_5 = _e345;
    let _e348 = dist_1;
    let _e349 = radius;
    distanceKm_2 = max(0f, ((_e348 * _e349) * 0.001f));
    let _e358 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e358));
    let _e362 = near;
    let _e365 = dusk;
    let _e369 = mask;
    if (((_e362 > 0.005f) && (_e365 > 0.001f)) && (_e369.y > 0.003f)) {
        {
            let _e374 = night;
            let _e375 = uv_33;
            let _e376 = p_35;
            let _e377 = distanceKm_2;
            let _e378 = night;
            let _e379 = surfaceGradient;
            let _e380 = nightDistrict(_e375, _e376, _e377, _e378, _e379);
            let _e381 = near;
            night = mix(_e374, _e380, vec3(_e381));
        }
    }
    let _e385 = weatherTime;
    let _e392 = weatherAge((_e385 / 98496f), (&blendWeather));
    age_7 = (_e392 * 1.14f);
    let _e400 = n_4;
    cloudNormal = _e400;
    let _e402 = uv_33;
    uvC = _e402;
    let _e404 = uv_33;
    uvB = _e404;
    let _e409 = blendWeather;
    let _e411 = blendWeather;
    other = min(_e409, (1f - _e411));
    let _e415 = dir_3;
    let _e417 = layerDist(_e415, 0.00097f);
    cloudT = _e417;
    let _e419 = altitude;
    let _e422 = cloudT;
    let _e425 = cloudT;
    let _e426 = dist_1;
    if ((_e419 > 6050f) || ((_e422 > 0f) && (_e425 < _e426))) {
        {
            let _e430 = eye_3;
            let _e431 = dir_3;
            let _e433 = cloudT;
            spot = (_e430 + (_e431 * max(0f, _e433)));
            let _e438 = spot;
            cloudNormal = normalize(_e438);
            let _e440 = cloudNormal;
            let _e441 = uvmap(_e440);
            pc = _e441;
            let _e443 = p_35;
            let _e444 = L;
            let _e447 = mu_5;
            let _e454 = uvmap(normalize((_e443 + ((_e444 * 0.00106f) / vec3(max(_e447, 0.14f))))));
            shadow_1 = _e454;
            let _e456 = blendWeather;
            if (_e456 > 0.5f) {
                let _e459 = age_7;
                local_28 = _e459.y;
            } else {
                let _e461 = age_7;
                local_28 = _e461.x;
            }
            let _e464 = local_28;
            timeA = _e464;
            let _e466 = pc;
            let _e467 = timeA;
            let _e468 = earthDrift(_e466, _e467);
            uvC = _e468;
            let _e469 = shadow_1;
            let _e470 = timeA;
            let _e471 = earthDrift(_e469, _e470);
            shA = _e471;
            let _e473 = uvC;
            let _e474 = cloudGradient;
            let _e475 = cloud_4(_e473, _e474);
            cover = _e475;
            let _e476 = shA;
            let _e477 = cloudGradient;
            let _e478 = rawCloud(_e476, _e477);
            shade_1 = _e478;
            let _e480 = other;
            if (_e480 > 0.001f) {
                {
                    let _e483 = blendWeather;
                    if (_e483 > 0.5f) {
                        let _e486 = age_7;
                        local_29 = _e486.x;
                    } else {
                        let _e488 = age_7;
                        local_29 = _e488.y;
                    }
                    let _e491 = local_29;
                    timeB = _e491;
                    let _e493 = pc;
                    let _e494 = timeB;
                    let _e495 = earthDrift(_e493, _e494);
                    uvB = _e495;
                    let _e496 = cover;
                    let _e497 = uvB;
                    let _e498 = cloudGradient;
                    let _e499 = cloud_4(_e497, _e498);
                    let _e500 = other;
                    cover = mix(_e496, _e499, _e500);
                    let _e502 = shade_1;
                    let _e503 = shadow_1;
                    let _e504 = timeB;
                    let _e505 = earthDrift(_e503, _e504);
                    let _e506 = cloudGradient;
                    let _e507 = rawCloud(_e505, _e506);
                    let _e508 = other;
                    shade_1 = mix(_e502, _e507, _e508);
                }
            }
            let _e510 = dir_3;
            let _e512 = layerDist(_e510, 0.00187f);
            highT = _e512;
            let _e514 = eye_3;
            let _e515 = dir_3;
            let _e517 = highT;
            let _e522 = uvmap(normalize((_e514 + (_e515 * max(0f, _e517)))));
            top = _e522;
            let _e524 = top;
            let _e525 = timeA;
            let _e526 = highDrift(_e524, _e525);
            high_3 = _e526;
            let _e528 = high_3;
            let _e529 = cloudGradient;
            let _e530 = rawCloud(_e528, _e529);
            cirrus = _e530;
            let _e532 = high_3;
            let _e534 = shadow_1;
            let _e535 = pc;
            let _e539 = cloudGradient;
            let _e540 = rawCloud((_e532 + (1.87f * (_e534 - _e535))), _e539);
            thinShade = _e540;
            let _e542 = other;
            if (_e542 > 0.001f) {
                {
                    let _e545 = top;
                    let _e546 = blendWeather;
                    if (_e546 > 0.5f) {
                        let _e549 = age_7;
                        local_30 = _e549.x;
                    } else {
                        let _e551 = age_7;
                        local_30 = _e551.y;
                    }
                    let _e554 = local_30;
                    let _e555 = highDrift(_e545, _e554);
                    highB = _e555;
                    let _e557 = cirrus;
                    let _e558 = highB;
                    let _e559 = cloudGradient;
                    let _e560 = rawCloud(_e558, _e559);
                    let _e561 = other;
                    cirrus = mix(_e557, _e560, _e561);
                    let _e563 = thinShade;
                    let _e564 = highB;
                    let _e566 = shadow_1;
                    let _e567 = pc;
                    let _e571 = cloudGradient;
                    let _e572 = rawCloud((_e564 + (1.87f * (_e566 - _e567))), _e571);
                    let _e573 = other;
                    thinShade = mix(_e563, _e572, _e573);
                }
            }
            let _e575 = cover;
            let _e579 = cirrus;
            let _e583 = cover;
            let _e587 = sat((_e575 + ((0.234f * smoothstep(0.16f, 0.76f, _e579)) * (1f - _e583))));
            cover = _e587;
            let _e588 = radius;
            let _e591 = cloudNormal;
            let _e592 = fwidth(_e591);
            footprintKm_2 = ((_e588 * 0.001f) * length(_e592));
            let _e596 = pc;
            let _e597 = cycloneOffset(_e596);
            core_2 = _e597;
            let _e599 = core_2;
            let _e601 = core_2;
            if (dot(_e599.xy, _e601.xy) < 1.36f) {
                {
                    let _e606 = core_2;
                    let _e607 = footprintKm_2;
                    let _e608 = cycloneCloud(_e606, _e607);
                    tropical = _e608;
                    let _e609 = cover;
                    let _e610 = tropical;
                    let _e612 = tropical;
                    cover = mix(_e609, _e610.y, _e612.x);
                    let _e615 = shadow_1;
                    let _e616 = cycloneOffset(_e615);
                    let _e617 = footprintKm_2;
                    let _e618 = cycloneCloud(_e616, _e617);
                    dark_3 = _e618;
                    let _e620 = shade_1;
                    let _e621 = dark_3;
                    let _e623 = dark_3;
                    shade_1 = mix(_e620, _e621.y, _e623.x);
                }
            }
            let _e628 = shade_1;
            let _e630 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e628 + (0.114f * _e630)));
        }
    }
    let _e645 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e645)));
    let _e650 = L;
    let _e651 = dir_3;
    h_5 = normalize((_e650 - _e651));
    let _e655 = n_4;
    let _e656 = h_5;
    let _e658 = sat(dot(_e655, _e656));
    let _e663 = n_4;
    let _e664 = h_5;
    let _e666 = sat(dot(_e663, _e664));
    spec = ((pow(_e658, 104f) * 0.55f) + (pow(_e666, 920f) * 0.5f));
    let _e673 = detail_1;
    let _e674 = near;
    if (_e673 && (_e674 > 0.02f)) {
        {
            let _e678 = uv_33;
            let _e686 = surfaceGradient;
            let _e687 = fbm((_e678 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e686);
            chop = _e687;
            let _e689 = spec;
            let _e692 = chop;
            spec = (_e689 * (0.83f + (0.33f * _e692)));
            let _e696 = base;
            let _e698 = chop;
            let _e703 = near;
            base = (_e696 * (1f + (((_e698 - 0.5f) * 0.24f) * _e703)));
        }
    }
    let _e707 = base;
    let _e710 = mu_5;
    let _e711 = sat(_e710);
    let _e716 = sunColor;
    let _e722 = spec;
    let _e724 = water;
    let _e727 = f_5;
    let _e731 = daylight;
    let _e735 = cloudShadow;
    surface = ((((_e707 * (0.63f + (0.59f * sqrt(_e711)))) + ((((_e716 * vec3<f32>(1f, 0.89f, 0.71f)) * _e722) * _e724) * (0.38f + _e727))) * _e731) * (1f - (0.68f * _e735)));
    let _e740 = surface;
    let _e741 = sunColor;
    let _e743 = ambient;
    let _e745 = daylight;
    let _e749 = base;
    let _e753 = night;
    surface = ((((_e740 * _e741) + (_e743 * (1f - _e745))) + (_e749 * 0.038f)) + _e753);
    let _e755 = altitude;
    if (_e755 > 8500f) {
        {
            let _e758 = L;
            let _e759 = cloudNormal;
            cloudSun = dot(_e758, _e759);
            let _e762 = cloudNormal;
            let _e764 = L;
            let _e768 = uvmap(normalize((_e762 + (0.0035f * _e764))));
            let _e769 = cloudNormal;
            let _e770 = uvmap(_e769);
            ld = (_e768 - _e770);
            let _e774 = uvC;
            let _e775 = ld;
            let _e779 = cloudGradient;
            let _e780 = rawCloud((_e774 + (_e775 * 0.4f)), _e779);
            let _e783 = uvC;
            let _e784 = ld;
            let _e788 = cloudGradient;
            let _e789 = rawCloud((_e783 + (_e784 * 1.34f)), _e788);
            ahead = ((0.64f * _e780) + (0.3f * _e789));
            let _e793 = other;
            if (_e793 > 0.001f) {
                let _e796 = ahead;
                let _e798 = uvB;
                let _e799 = ld;
                let _e803 = cloudGradient;
                let _e804 = rawCloud((_e798 + (_e799 * 0.4f)), _e803);
                let _e807 = uvB;
                let _e808 = ld;
                let _e812 = cloudGradient;
                let _e813 = rawCloud((_e807 + (_e808 * 1.34f)), _e812);
                let _e816 = other;
                ahead = mix(_e796, ((0.64f * _e804) + (0.3f * _e813)), _e816);
            }
            let _e820 = cover;
            let _e823 = ahead;
            let _e825 = sat(((0.71f + (0.94f * _e820)) - _e823));
            shading = _e825;
            let _e827 = shading;
            let _e828 = tropical;
            let _e830 = tropical;
            shading = mix(_e827, _e828.z, _e830.x);
            let _e837 = sunColor;
            let _e840 = shading;
            let _e846 = cloudSun;
            let _e847 = sat(_e846);
            let _e852 = sunlit;
            let _e856 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e837 * (0.52f + (0.7f * _e840))) * (0.69f + (0.44f * sqrt(_e847)))), vec3((_e852 * smoothstep(-0.13f, 0.22f, _e856))));
            let _e862 = clouds_1;
            let _e863 = night;
            clouds_1 = (_e862 + (_e863 * 0.18f));
            let _e871 = cover;
            density_4 = (1f - exp((-3.85f * pow(max(0f, _e871), 1.39f))));
            let _e879 = surface;
            let _e880 = clouds_1;
            let _e881 = density_4;
            let _e884 = altitude;
            surface = mix(_e879, _e880, vec3((_e881 * smoothstep(8500f, 27000f, _e884))));
        }
    }
    let _e890 = n_4;
    let _e891 = dir_3;
    let _e894 = sat(-(dot(_e890, _e891)));
    horizon = (1f - _e894);
    let _e900 = horizon;
    airMass = (1f / max(0.045f, (1f - _e900)));
    let _e908 = airMass;
    let _e911 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e908) * min(1f, (_e911 / 20f)))));
    let _e929 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e929)));
    let _e937 = mu_5;
    let _e939 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e937) * _e939);
    let _e946 = scatter;
    let _e947 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e946, vec3(_e947));
    let _e950 = scatter;
    let _e958 = mu_5;
    let _e965 = horizon;
    scatter = (_e950 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e958 + 0.052f))))) * _e965));
    let _e968 = surface;
    let _e969 = scatter;
    let _e970 = skyAmount;
    let _e973 = altitude;
    surface = mix(_e968, _e969, vec3((_e970 * smoothstep(27000f, 98000f, _e973))));
    let _e978 = surface;
    let _e983 = horizon;
    let _e987 = terminator;
    let _e991 = altitude;
    surface = (_e978 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e983, 14f)) * _e987) * smoothstep(27000f, 98000f, _e991)));
    let _e995 = surface;
    return _e995;
}

fn gasRim() -> vec3<f32> {
    let _e157 = mwStorm;
    if (_e157.z > 0f) {
        let _e161 = tint;
        return sqrt(_e161);
    }
    if false {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    if false {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    if false {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    if false {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    if true {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    if false {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    if false {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    if true {
        return vec3<f32>(0.799f, 0.547f, 0.432f);
    }
    return vec3<f32>(0.92f, 0.72f, 0.554f);
}

fn orbitClouds(uv_34: vec2<f32>, p_36: vec3<f32>, mu_6: f32, dist_2: f32) -> vec3<f32> {
    var uv_35: vec2<f32>;
    var p_37: vec3<f32>;
    var mu_7: f32;
    var dist_3: f32;
    var mixer: f32;
    var age_8: vec2<f32>;
    var a_18: vec2<f32>;
    var b_4: vec2<f32>;
    var foot: f32;
    var sheet_10: vec4<f32>;
    var local_31: f32;
    var weatherDetail: f32;
    var advected: vec3<f32>;
    var tex_1: vec3<f32>;
    var mapped_2: bool;
    var local_32: vec3<f32>;
    var center_2: vec2<f32> = vec2<f32>(0.3697f, 0.3848f);
    var scale_8: vec2<f32> = vec2<f32>(0.033f, 0.043f);
    var oval_2: vec2<f32>;
    var r_10: f32;
    var rim_1: f32;
    var tracer_2: vec2<f32>;
    var rotating: vec2<f32>;
    var spot_1: vec3<f32>;
    var red: f32;
    var local_33: f32;
    var towardSun: vec2<f32>;
    var sunward: f32;
    var relief: f32;
    var lat_7: f32;
    var local_34: f32;
    var local_35: f32;
    var local_36: f32;
    var drift: f32;
    var lon_1: f32;
    var parcel: vec3<f32>;
    var detailCloud: vec2<f32>;
    var detailMask: f32;
    var grain_1: f32;
    var spikes: vec2<f32>;
    var curls: vec2<f32>;
    var knots: vec2<f32>;

    uv_35 = uv_34;
    p_37 = p_36;
    mu_7 = mu_6;
    dist_3 = dist_2;
    let _e168 = giantAges((&mixer));
    age_8 = _e168;
    let _e170 = uv_35;
    let _e171 = age_8;
    let _e173 = belt(_e170, _e171.x);
    a_18 = _e173;
    let _e175 = uv_35;
    let _e176 = age_8;
    let _e178 = belt(_e175, _e176.y);
    b_4 = _e178;
    let _e180 = p_37;
    let _e182 = fwidth(normalize(_e180));
    foot = length(_e182);
    let _e185 = a_18;
    let _e186 = foot;
    let _e187 = cloudSheet(_e185, _e186);
    sheet_10 = _e187;
    let _e189 = mixer;
    if (_e189 > 0.001f) {
        let _e192 = sheet_10;
        let _e193 = b_4;
        let _e194 = foot;
        let _e195 = cloudSheet(_e193, _e194);
        let _e196 = mixer;
        sheet_10 = mix(_e192, _e195, vec4(_e196));
    }
    let _e202 = mwStorm;
    if (false && (_e202.z <= 0f)) {
        local_31 = 0.68f;
    } else {
        local_31 = 0.84f;
    }
    let _e210 = local_31;
    let _e214 = foot;
    weatherDetail = (_e210 * (1f - smoothstep(0.007f, 0.032f, _e214)));
    let _e219 = uv_35;
    let _e220 = advectedWeather(_e219);
    let _e221 = weatherDetail;
    advected = (_e220 * _e221);
    let _e224 = sheet_10;
    let _e226 = advected;
    let _e230 = advected;
    let _e234 = advected;
    let _e238 = advected;
    sheet_10 = (_e224 + vec4<f32>((0.023f * _e226.y), (0.23f * _e230.x), (0.34f * _e234.y), (0.21f * _e238.z)));
    if false {
        {
            let _e248 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e248).x > 1i);
            let _e254 = mapped_2;
            if _e254 {
                let _e255 = a_18;
                let _e256 = readMap(pv_albedo_texture, pv_albedo_sampler, _e255);
                let _e258 = b_4;
                let _e259 = readMap(pv_albedo_texture, pv_albedo_sampler, _e258);
                let _e261 = mixer;
                local_32 = mix(_e256.xyz, _e259.xyz, vec3(_e261));
            } else {
                let _e264 = uv_35;
                let _e265 = sheet_10;
                let _e266 = mu_7;
                let _e267 = giantDeck(_e264, _e265, _e266);
                local_32 = _e267;
            }
            let _e269 = local_32;
            tex_1 = _e269;
            let _e278 = uv_35;
            let _e279 = center_2;
            let _e280 = scale_8;
            let _e281 = stormOffset(_e278, _e279, _e280);
            oval_2 = _e281;
            let _e283 = oval_2;
            r_10 = length(_e283);
            let _e288 = r_10;
            let _e293 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e288) * (1f - smoothstep(0.82f, 1.22f, _e293)));
            let _e298 = weatherTime;
            let _e303 = turn(((-(_e298) / dayLength) * 1.0471976f));
            let _e304 = oval_2;
            tracer_2 = (_e303 * _e304);
            let _e307 = center_2;
            let _e308 = tracer_2;
            let _e309 = scale_8;
            rotating = (_e307 + (_e308 * _e309));
            let _e313 = rotating;
            let _e314 = readMap(pv_albedo_texture, pv_albedo_sampler, _e313);
            spot_1 = _e314.xyz;
            let _e317 = mapped_2;
            if _e317 {
                let _e318 = tex_1;
                let _e319 = spot_1;
                let _e320 = rim_1;
                tex_1 = mix(_e318, _e319, vec3(_e320));
            }
            let _e326 = r_10;
            let _e328 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e326 + (0.09f * _e328.z))));
            let _e335 = tex_1;
            let _e342 = sheet_10;
            let _e347 = red;
            let _e348 = mapped_2;
            if _e348 {
                local_33 = 0.29f;
            } else {
                local_33 = 1f;
            }
            let _e352 = local_33;
            tex_1 = mix(_e335, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e342.y))), vec3((_e347 * _e352)));
            let _e356 = tex_1;
            let _e357 = oval_2;
            let _e358 = foot;
            let _e359 = redSpotCloud(_e356, _e357, _e358);
            tex_1 = _e359;
            let _e364 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e364 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e376 = tex_1;
            let _e379 = sheet_10;
            let _e384 = sheet_10;
            tex_1 = (_e376 * ((1f + (0.136f * _e379.y)) + (0.106f * _e384.z)));
        }
    } else {
        let _e389 = uv_35;
        let _e390 = sheet_10;
        let _e391 = mu_7;
        let _e392 = giantDeck(_e389, _e390, _e391);
        tex_1 = _e392;
    }
    let _e393 = weatherDetail;
    if (_e393 > 0.001f) {
        {
            let _e396 = p_37;
            let _e399 = light;
            let _e403 = uvmap(normalize((normalize(_e396) + (0.009f * _e399))));
            towardSun = _e403;
            let _e405 = towardSun;
            let _e406 = advectedWeather(_e405);
            let _e408 = weatherDetail;
            sunward = (_e406.x * _e408);
            let _e412 = advected;
            let _e414 = sunward;
            let _e424 = mu_7;
            relief = (clamp((0.24f * (_e412.x - _e414)), -0.095f, 0.095f) * smoothstep(-0.12f, 0.34f, _e424));
            let _e428 = tex_1;
            let _e431 = advected;
            let _e436 = advected;
            let _e441 = advected;
            let _e445 = relief;
            tex_1 = (_e428 * ((((1f + (0.26f * _e431.x)) + (0.09f * _e436.y)) + (0.14f * _e441.z)) + _e445));
        }
    }
    let _e448 = foot;
    if (_e448 < 0.0026f) {
        {
            let _e451 = uv_35;
            let _e456 = sheet_10;
            lat_7 = mix(((_e451.y - 0.5f) * PI), _e456.x, 0.109f);
            if false {
                local_36 = -153f;
            } else {
                if false {
                    local_35 = -51f;
                } else {
                    if false {
                        local_34 = 1070f;
                    } else {
                        local_34 = 77f;
                    }
                    let _e481 = local_34;
                    local_35 = _e481;
                }
                let _e483 = local_35;
                local_36 = _e483;
            }
            let _e485 = local_36;
            drift = _e485;
            let _e487 = uv_35;
            let _e489 = weatherTime;
            let _e490 = drift;
            let _e495 = radius;
            lon_1 = (_e487.x - fract(((_e489 * _e490) / (6.2831855f * _e495))));
            let _e501 = lon_1;
            let _e502 = parallelCircle(_e501);
            let _e503 = lat_7;
            let _e505 = (_e502 * cos(_e503));
            let _e506 = lat_7;
            parcel = vec3<f32>(_e505.x, _e505.y, _e506);
            let _e511 = parcel;
            let _e514 = sheet_10;
            let _e515 = _e514.yz;
            let _e516 = sheet_10;
            let _e524 = turbulentPair(((_e511 * 962f) + (vec3<f32>(_e515.x, _e515.y, _e516.w) * 1.72f)));
            detailCloud = _e524;
            let _e529 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e529));
            let _e533 = detailCloud;
            grain_1 = (_e533.x * 0.176f);
            let _e538 = foot;
            if (_e538 < 0.0004f) {
                {
                    let _e541 = parcel;
                    let _e545 = detailCloud;
                    let _e546 = detailCloud;
                    let _e553 = turbulentPair(((_e541 * 4380f) + (2.8f * vec3<f32>(_e545.x, _e545.y, _e546.y))));
                    spikes = _e553;
                    let _e555 = grain_1;
                    let _e556 = spikes;
                    let _e560 = detailCloud;
                    let _e568 = foot;
                    grain_1 = (_e555 + (((_e556.y * 0.221f) + (_e560.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e568))));
                    let _e573 = foot;
                    if (_e573 < 0.00008f) {
                        {
                            let _e576 = parcel;
                            let _e580 = spikes;
                            let _e581 = detailCloud;
                            let _e588 = turbulentPair(((_e576 * 17400f) + (1.9f * vec3<f32>(_e580.x, _e580.y, _e581.x))));
                            curls = _e588;
                            let _e590 = grain_1;
                            let _e592 = curls;
                            let _e596 = curls;
                            let _e603 = foot;
                            grain_1 = (_e590 + (((0.203f * _e592.x) + (0.16f * _e596.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e603))));
                            let _e608 = detail_1;
                            let _e609 = foot;
                            if (_e608 && (_e609 < 0.000016f)) {
                                {
                                    let _e613 = parcel;
                                    let _e617 = curls;
                                    let _e618 = spikes;
                                    let _e625 = turbulentPair(((_e613 * 67400f) + (2.1f * vec3<f32>(_e617.x, _e617.y, _e618.x))));
                                    knots = _e625;
                                    let _e627 = grain_1;
                                    let _e629 = knots;
                                    let _e633 = knots;
                                    let _e640 = foot;
                                    grain_1 = (_e627 + (((0.174f * _e629.y) + (0.103f * _e633.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e640))));
                                }
                            }
                        }
                    }
                }
            }
            let _e645 = tex_1;
            let _e647 = grain_1;
            let _e648 = detailMask;
            let _e655 = dist_3;
            tex_1 = (_e645 * (1f + ((_e647 * _e648) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e655)))))));
        }
    }
    let _e665 = tex_1;
    return max(vec3(0.016f), _e665);
}

fn jupiter(dir_4: vec3<f32>, p_38: vec3<f32>, n_5: vec3<f32>, uv_36: vec2<f32>, dist_4: f32, mu_8: f32) -> vec3<f32> {
    var dir_5: vec3<f32>;
    var p_39: vec3<f32>;
    var n_6: vec3<f32>;
    var uv_37: vec2<f32>;
    var dist_5: f32;
    var mu_9: f32;
    var tex_2: vec3<f32>;
    var sun: f32;
    var edge_1: f32;
    var exposureDay: f32;
    var col_1: vec3<f32>;
    var rim_2: vec3<f32>;

    dir_5 = dir_4;
    p_39 = p_38;
    n_6 = n_5;
    uv_37 = uv_36;
    dist_5 = dist_4;
    mu_9 = mu_8;
    let _e169 = uv_37;
    let _e170 = p_39;
    let _e171 = mu_9;
    let _e172 = dist_5;
    let _e173 = orbitClouds(_e169, _e170, _e171, _e172);
    tex_2 = _e173;
    let _e175 = sunlit;
    let _e179 = mu_9;
    sun = (_e175 * smoothstep(-0.128f, 0.175f, _e179));
    let _e184 = n_6;
    let _e185 = dir_5;
    let _e188 = sat(-(dot(_e184, _e185)));
    edge_1 = pow((1f - _e188), 2.24f);
    let _e195 = mu_9;
    let _e196 = sat(_e195);
    exposureDay = (0.385f + (0.702f * sqrt(_e196)));
    let _e201 = tex_2;
    let _e210 = exposureDay;
    let _e212 = sun;
    col_1 = (_e201 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e210), vec3(_e212)));
    let _e217 = mwStorm;
    if (_e217.z > 0f) {
        {
            let _e221 = col_1;
            let _e228 = mwStorm;
            let _e234 = tex_2;
            col_1 = (_e221 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e228.w)) * (1.12f - (0.52f * _e234.x))));
        }
    } else {
        if false {
            {
                let _e243 = tex_2;
                let _e246 = sun;
                col_1 = (_e243 * (0.46f + (0.46f * _e246)));
                let _e250 = col_1;
                let _e255 = mu_9;
                let _e256 = sat(_e255);
                let _e258 = sun;
                col_1 = (_e250 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e256) * _e258));
            }
        } else {
            if false {
                {
                    let _e264 = col_1;
                    let _e271 = sun;
                    col_1 = (_e264 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e271))));
                }
            } else {
                if false {
                    {
                        let _e283 = col_1;
                        let _e303 = tex_2;
                        col_1 = (_e283 + (vec3<f32>(0.25575998f, 0.06672f, 0.01807f) * (1.17f - (0.67f * _e303.x))));
                    }
                }
            }
        }
    }
    let _e309 = gasRim();
    rim_2 = _e309;
    let _e311 = col_1;
    let _e312 = rim_2;
    let _e315 = sun;
    let _e319 = edge_1;
    col_1 = mix(_e311, (_e312 * (0.104f + (0.827f * _e315))), vec3((_e319 * 0.56f)));
    let _e324 = col_1;
    let _e325 = rim_2;
    let _e328 = edge_1;
    let _e332 = sun;
    col_1 = (_e324 + (((_e325 * 0.24f) * pow(_e328, 4f)) * _e332));
    let _e335 = col_1;
    return _e335;
}

fn rock(dir_6: vec3<f32>, n_7: vec3<f32>, uv_38: vec2<f32>, dist_6: f32, mu_10: f32) -> vec3<f32> {
    var dir_7: vec3<f32>;
    var n_8: vec3<f32>;
    var uv_39: vec2<f32>;
    var dist_7: f32;
    var mu_11: f32;
    var a_19: vec3<f32>;
    var near_1: f32;
    var east_1: vec3<f32>;
    var north: vec3<f32>;
    var texel: vec2<f32> = vec2<f32>(0.00024414f, 0.00048828f);
    var grad: vec2<f32>;
    var localW: f32;
    var detailMap_2: vec4<f32>;
    var slope: vec2<f32>;
    var albedoValue: f32;
    var rockNoise: f32;
    var terrain: f32;
    var materialN: vec3<f32>;
    var ejecta: f32;
    var diff_1: f32;
    var night_1: vec3<f32>;
    var sun_1: f32;
    var lunar: f32;
    var local_37: f32;
    var term: f32;
    var fresnel: f32;
    var col_2: vec3<f32>;
    var hot: f32;

    dir_7 = dir_6;
    n_8 = n_7;
    uv_39 = uv_38;
    dist_7 = dist_6;
    mu_11 = mu_10;
    let _e167 = uv_39;
    let _e168 = readMap(pv_albedo_texture, pv_albedo_sampler, _e167);
    a_19 = _e168.xyz;
    let _e174 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e174));
    let _e178 = n_8;
    let _e182 = n_8;
    east_1 = normalize((vec3<f32>(-(_e178.z), 0f, _e182.x) + vec3(0.000001f)));
    let _e190 = n_8;
    let _e193 = n_8;
    let _e197 = n_8;
    let _e199 = n_8;
    let _e203 = n_8;
    let _e206 = n_8;
    north = normalize(vec3<f32>((-(_e190.x) * _e193.y), (1f - (_e197.y * _e199.y)), (-(_e203.z) * _e206.y)));
    let _e218 = uv_39;
    let _e226 = tile(_e218, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e226;
    let _e228 = body;
    if (_e228 == 1i) {
        {
            let _e231 = uv_39;
            let _e232 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e231);
            let _e234 = detailMap_2;
            let _e236 = localW;
            slope = mix(_e232.xy, _e234.xy, vec2(_e236));
            let _e240 = slope;
            grad = ((_e240 - vec2(0.502f)) * 2.83f);
            let _e246 = a_19;
            let _e252 = detailMap_2;
            let _e254 = localW;
            albedoValue = mix(dot(_e246, vec3<f32>(0.3f, 0.57f, 0.13f)), _e252.z, _e254);
            let _e257 = albedoValue;
            a_19 = (vec3(_e257) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e264 = uv_39;
            let _e265 = texel;
            let _e270 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e264 + vec2<f32>(_e265.x, 0f)));
            let _e272 = a_19;
            let _e275 = uv_39;
            let _e277 = texel;
            let _e281 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e275 + vec2<f32>(0f, _e277.y)));
            let _e283 = a_19;
            grad = (vec2<f32>((_e270.y - _e272.y), (_e281.y - _e283.y)) * 0.78f);
            let _e289 = a_19;
            let _e290 = detailMap_2;
            let _e292 = localW;
            a_19 = mix(_e289, _e290.xyz, vec3(_e292));
            let _e295 = body;
            let _e298 = body;
            let _e302 = body;
            if (((_e295 == 3i) || (_e298 == 5i)) || (_e302 == 6i)) {
                let _e308 = a_19;
                a_19 = max(vec3(0.015f), (((_e308 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e318 = uv_39;
    let _e323 = fbm_1((_e318 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e323;
    let _e325 = uv_39;
    let _e330 = rockNoise;
    let _e335 = fbm_1(((_e325 * vec2<f32>(7150f, 3575f)) + vec2((_e330 * 0.9f))));
    terrain = _e335;
    let _e337 = a_19;
    let _e339 = terrain;
    let _e343 = near_1;
    let _e349 = rockNoise;
    let _e354 = near_1;
    a_19 = (_e337 * ((1f + ((_e339 - 0.5f) * (0.17f + (_e343 * 0.5f)))) + (((_e349 - 0.5f) * 0.31f) * _e354)));
    let _e358 = n_8;
    let _e359 = east_1;
    let _e360 = grad;
    let _e364 = north;
    let _e365 = grad;
    materialN = normalize(((_e358 - (_e359 * _e360.x)) - (_e364 * _e365.y)));
    let _e371 = body;
    let _e374 = detail_1;
    if ((_e371 == 1i) && _e374) {
        {
            let _e376 = uv_39;
            let _e381 = fbm_1((_e376 * vec2<f32>(5450f, 2725f)));
            ejecta = _e381;
            let _e383 = a_19;
            let _e386 = ejecta;
            a_19 = (_e383 * (0.9f + (0.2f * _e386)));
        }
    }
    let _e390 = light;
    let _e391 = materialN;
    diff_1 = dot(_e390, _e391);
    let _e398 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e398 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e409 = mu_11;
    let _e411 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e409) * _e411);
    let _e416 = diff_1;
    let _e420 = diff_1;
    let _e424 = dir_7;
    let _e425 = n_8;
    let _e432 = sat(((1.68f * max(0f, _e416)) / ((max(0f, _e420) - min(-0.03f, dot(_e424, _e425))) + 0.01f)));
    lunar = _e432;
    let _e434 = diff_1;
    let _e435 = sat(_e434);
    let _e437 = lunar;
    let _e438 = body;
    if (_e438 == 1i) {
        local_37 = 0.43f;
    } else {
        local_37 = 0.18f;
    }
    let _e444 = local_37;
    term = mix(sqrt(_e435), _e437, _e444);
    let _e447 = body;
    if (_e447 == 1i) {
        let _e450 = term;
        let _e455 = grad;
        term = (_e450 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e455)))));
    }
    let _e462 = dir_7;
    let _e463 = n_8;
    let _e466 = sat(-(dot(_e462, _e463)));
    fresnel = pow((1f - _e466), 3f);
    let _e471 = body;
    if (_e471 == 3i) {
        {
            let _e476 = a_19;
            let _e483 = a_19;
            a_19 = ((max(vec3(0.015f), (_e476 - vec3(0.27f))) * 1.23f) + (min(_e483, vec3(0.27f)) * 0.96f));
            let _e490 = a_19;
            a_19 = (pow(_e490, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e499 = a_19;
            let _e507 = a_19;
            let _e509 = a_19;
            a_19 = mix(_e499, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e507.x - _e509.y)))));
        }
    }
    let _e516 = body;
    if (_e516 == 4i) {
        let _e519 = a_19;
        let _e525 = a_19;
        let _e534 = a_19;
        a_19 = mix((_e519 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e525 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e534.y)) * 0.81f)));
    }
    let _e542 = body;
    if (_e542 == 5i) {
        let _e545 = a_19;
        a_19 = (_e545 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    let _e551 = body;
    if (_e551 == 6i) {
        let _e554 = a_19;
        a_19 = (_e554 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e560 = a_19;
    let _e561 = night_1;
    let _e563 = sun_1;
    let _e565 = term;
    col_2 = (_e560 * (_e561 + (((1.14f * _e563) * _e565) * vec3<f32>(1.04f, 1f, 0.96f))));
    let _e575 = body;
    if (_e575 == 3i) {
        {
            let _e581 = a_19;
            let _e587 = terrain;
            let _e588 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e581.y)) * smoothstep(0.49f, 0.68f, (_e587 + (_e588 * 0.16f))));
            let _e595 = col_2;
            let _e600 = hot;
            col_2 = (_e595 + (vec3<f32>(1f, 0.215f, 0.026f) * _e600));
            let _e603 = col_2;
            let _e608 = fresnel;
            let _e610 = sun_1;
            col_2 = (_e603 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e608) * _e610) * 0.6f));
        }
    }
    let _e615 = col_2;
    return _e615;
}

fn strata(p_40: vec3<f32>) -> f32 {
    var p_41: vec3<f32>;
    var h_6: f32;

    p_41 = p_40;
    let _e160 = p_41;
    let _e161 = noise3_(_e160);
    h_6 = (0.51f * _e161);
    let _e164 = p_41;
    p_41 = ((_e164 * 2.174f) + vec3(1.6f));
    let _e170 = h_6;
    let _e172 = p_41;
    let _e173 = noise3_(_e172);
    h_6 = (_e170 + (0.25f * _e173));
    let _e176 = p_41;
    p_41 = ((_e176 * 2.027f) + vec3(2f));
    let _e182 = h_6;
    let _e184 = p_41;
    let _e185 = noise3_(_e184);
    h_6 = (_e182 + (0.133f * _e185));
    let _e188 = p_41;
    p_41 = ((_e188 * 2.01f) - vec3(3f));
    let _e194 = h_6;
    let _e196 = p_41;
    let _e197 = noise3_(_e196);
    h_6 = (_e194 + (0.07f * _e197));
    let _e200 = h_6;
    let _e202 = p_41;
    let _e205 = noise3_((_e202 * 2.11f));
    return (_e200 + (0.037f * _e205));
}

fn otherPlanet(dir_8: vec3<f32>, p_42: vec3<f32>, n_9: vec3<f32>, uv_40: vec2<f32>, dist_8: f32, mu_12: f32) -> vec3<f32> {
    var dir_9: vec3<f32>;
    var p_43: vec3<f32>;
    var n_10: vec3<f32>;
    var uv_41: vec2<f32>;
    var dist_9: f32;
    var mu_13: f32;
    var edge_2: f32;
    var cold: vec3<f32> = vec3<f32>(0.02f, 0.042f, 0.093f);
    var ice_3: vec3<f32>;
    var spot_2: f32;
    var diffA: f32;
    var diffB: f32;
    var lighting: vec3<f32>;
    var surface_1: vec3<f32>;
    var sunGlint: f32;
    var seed_2: f32;
    var unit_3: vec3<f32>;
    var area: vec3<f32>;
    var a_20: f32;
    var b_5: f32;
    var crust: f32;
    var fissure: f32;
    var survey: vec3<f32>;
    var near_2: f32;
    var small: f32;
    var rock_1: f32;
    var grit: f32;
    var ridge: f32;
    var h_7: f32;
    var valley: f32;
    var col_3: vec3<f32>;
    var east_2: vec3<f32>;
    var north_1: vec3<f32>;
    var slope_1: vec2<f32>;
    var bump: vec3<f32>;
    var m: f32;
    var diffusion: f32;
    var ill: vec3<f32>;
    var result: vec3<f32>;
    var seams: f32;
    var local_38: vec3<f32>;
    var local_39: vec3<f32>;

    dir_9 = dir_8;
    p_43 = p_42;
    n_10 = n_9;
    uv_41 = uv_40;
    dist_9 = dist_8;
    mu_13 = mu_12;
    let _e170 = n_10;
    let _e171 = dir_9;
    let _e174 = sat(-(dot(_e170, _e171)));
    edge_2 = pow((1f - _e174), 2.3f);
    let _e184 = body;
    if (_e184 == 7i) {
        {
            let _e187 = uv_41;
            let _e188 = p_43;
            let _e189 = mu_13;
            let _e190 = dist_9;
            let _e191 = orbitClouds(_e187, _e188, _e189, _e190);
            ice_3 = _e191;
            let _e193 = n_10;
            let _e194 = secondLight;
            spot_2 = dot(_e193, _e194);
            let _e197 = suns;
            let _e202 = mu_13;
            let _e207 = mu_13;
            let _e208 = sat(_e207);
            diffA = ((_e197.x * smoothstep(-0.1f, 0.14f, _e202)) * (0.25f + (0.8f * sqrt(_e208))));
            let _e214 = suns;
            let _e219 = spot_2;
            let _e224 = spot_2;
            let _e225 = sat(_e224);
            diffB = ((_e214.y * smoothstep(-0.1f, 0.12f, _e219)) * (0.25f + (0.8f * sqrt(_e225))));
            let _e239 = diffA;
            let _e246 = diffB;
            lighting = ((vec3<f32>(0.061f, 0.098f, 0.147f) + (vec3<f32>(1.075f, 0.949f, 0.832f) * _e239)) + (vec3<f32>(1.03f, 0.54f, 0.27f) * _e246));
            let _e250 = ice_3;
            let _e251 = lighting;
            surface_1 = (_e250 * _e251);
            let _e254 = surface_1;
            let _e261 = diffA;
            let _e266 = edge_2;
            surface_1 = mix(_e254, (vec3<f32>(0.31f, 0.67f, 0.91f) * (0.28f + (0.93f * _e261))), vec3((0.57f * _e266)));
            let _e270 = dir_9;
            let _e271 = light;
            let _e273 = sat(dot(_e270, _e271));
            sunGlint = pow(_e273, 28f);
            let _e277 = surface_1;
            let _e282 = sunGlint;
            let _e288 = dir_9;
            let _e289 = secondLight;
            let _e291 = sat(dot(_e288, _e289));
            let _e298 = edge_2;
            surface_1 = (_e277 + ((((vec3<f32>(1f, 0.51f, 0.18f) * _e282) + ((vec3<f32>(0.97f, 0.33f, 0.13f) * pow(_e291, 43f)) * 0.57f)) * _e298) * 0.57f));
            let _e303 = surface_1;
            return _e303;
        }
    }
    let _e304 = body;
    seed_2 = (f32(_e304) * 3.76f);
    let _e309 = p_43;
    unit_3 = normalize(_e309);
    let _e312 = unit_3;
    let _e315 = seed_2;
    area = ((_e312 * 5.8f) + vec3(_e315));
    let _e319 = area;
    let _e320 = strata(_e319);
    a_20 = _e320;
    let _e322 = area;
    let _e326 = a_20;
    let _e330 = strata(((_e322 * 3.4f) + vec3((3.6f * _e326))));
    b_5 = _e330;
    let _e332 = area;
    let _e335 = b_5;
    let _e340 = strata(((_e332 * 12.7f) + vec3((_e335 * 6.7f))));
    crust = _e340;
    let _e342 = area;
    let _e345 = crust;
    let _e350 = strata(((_e342 * 32f) + vec3((_e345 * 2.1f))));
    fissure = _e350;
    let _e352 = uv_41;
    let _e353 = readMap(pv_albedo_texture, pv_albedo_sampler, _e352);
    survey = _e353.xyz;
    let _e359 = dist_9;
    near_2 = (1f - smoothstep(0.2f, 1.3f, _e359));
    let _e363 = area;
    let _e366 = fissure;
    let _e371 = strata(((_e363 * 56f) + vec3((_e366 * 1.8f))));
    small = _e371;
    let _e373 = uv_41;
    let _e378 = small;
    let _e383 = fbm_1(((_e373 * vec2<f32>(12300f, 6150f)) + vec2((_e378 * 1.4f))));
    rock_1 = _e383;
    let _e385 = uv_41;
    let _e390 = rock_1;
    let _e395 = fbm_1(((_e385 * vec2<f32>(39200f, 19600f)) + vec2((_e390 * 2.7f))));
    grit = _e395;
    let _e399 = crust;
    ridge = (1f - abs(((2f * _e399) - 1f)));
    let _e406 = survey;
    let _e412 = a_20;
    let _e415 = b_5;
    let _e419 = crust;
    let _e423 = fissure;
    let _e427 = small;
    h_7 = ((_e406.z * 0.77f) + (0.23f * (((((0.23f * _e412) + (0.29f * _e415)) + (0.25f * _e419)) + (0.17f * _e423)) + (0.06f * _e427))));
    let _e435 = h_7;
    valley = smoothstep(0.19f, 0.805f, _e435);
    let _e439 = body;
    if (_e439 == 8i) {
        {
            let _e450 = valley;
            col_3 = mix(vec3<f32>(0.15f, 0.128f, 0.145f), vec3<f32>(0.81f, 0.476f, 0.32f), vec3(_e450));
            let _e453 = col_3;
            let _e460 = b_5;
            col_3 = mix(_e453, vec3<f32>(0.7f, 0.666f, 0.624f), vec3((smoothstep(0.57f, 0.72f, _e460) * 0.72f)));
        }
    } else {
        let _e466 = body;
        if (_e466 == 9i) {
            {
                let _e477 = valley;
                col_3 = mix(vec3<f32>(0.019f, 0.059f, 0.105f), vec3<f32>(0.147f, 0.556f, 0.51f), vec3(_e477));
                let _e480 = col_3;
                let _e487 = fissure;
                let _e489 = ridge;
                col_3 = mix(_e480, vec3<f32>(0.74f, 0.798f, 0.72f), vec3((smoothstep(0.53f, 0.73f, _e487) * _e489)));
            }
        } else {
            {
                let _e501 = valley;
                col_3 = mix(vec3<f32>(0.035f, 0.044f, 0.126f), vec3<f32>(0.498f, 0.422f, 0.62f), vec3(_e501));
                let _e504 = col_3;
                let _e511 = b_5;
                col_3 = mix(_e504, vec3<f32>(0.94f, 0.87f, 0.79f), vec3((smoothstep(0.5f, 0.73f, _e511) * 0.83f)));
            }
        }
    }
    let _e517 = n_10;
    let _e521 = n_10;
    east_2 = normalize(vec3<f32>(-(_e517.z), 0.000001f, _e521.x));
    let _e526 = east_2;
    let _e527 = n_10;
    north_1 = normalize(cross(_e526, _e527));
    let _e531 = survey;
    slope_1 = ((_e531.xy - vec2(0.502f)) * 1.37f);
    let _e539 = n_10;
    let _e540 = east_2;
    let _e541 = slope_1;
    let _e545 = north_1;
    let _e546 = slope_1;
    bump = normalize(((_e539 - (_e540 * _e541.x)) - (_e545 * _e546.y)));
    let _e552 = bump;
    let _e553 = light;
    let _e555 = sat(dot(_e552, _e553));
    m = _e555;
    let _e560 = mu_13;
    diffusion = smoothstep(-0.14f, 0.2f, _e560);
    let _e563 = cold;
    let _e570 = m;
    let _e575 = diffusion;
    ill = mix(_e563, (vec3<f32>(0.83f, 0.94f, 1.19f) * (0.29f + (0.94f * sqrt(_e570)))), vec3(_e575));
    let _e579 = col_3;
    let _e580 = ill;
    let _e584 = fissure;
    let _e588 = small;
    let _e592 = survey;
    let _e597 = rock_1;
    let _e603 = grit;
    let _e607 = near_2;
    result = ((_e579 * _e580) * (((((0.39f + (0.32f * _e584)) + (0.23f * _e588)) + (0.57f * _e592.z)) + (0.32f * (_e597 - 0.44f))) + ((0.31f * (_e603 - 0.5f)) * _e607)));
    let _e613 = b_5;
    let _e620 = sat((1f - (abs((_e613 - 0.467f)) * 128f)));
    let _e625 = fissure;
    seams = (pow(_e620, 2f) * smoothstep(0.51f, 0.68f, _e625));
    let _e629 = result;
    let _e630 = seams;
    let _e631 = body;
    if (_e631 == 8i) {
        local_39 = vec3<f32>(1f, 0.249f, 0.063f);
    } else {
        let _e638 = body;
        if (_e638 == 9i) {
            local_38 = vec3<f32>(0.092f, 0.87f, 0.77f);
        } else {
            local_38 = vec3<f32>(0.483f, 0.247f, 0.91f);
        }
        let _e650 = local_38;
        local_39 = _e650;
    }
    let _e652 = local_39;
    result = (_e629 + ((_e630 * _e652) * 0.71f));
    let _e657 = result;
    let _e662 = edge_2;
    let _e667 = mu_13;
    result = (_e657 + (((vec3<f32>(0.13f, 0.21f, 0.34f) * _e662) * smoothstep(-0.33f, 0.36f, _e667)) * 0.55f));
    let _e673 = result;
    return _e673;
}

fn kink(t_8: f32, seed_3: f32) -> f32 {
    var t_9: f32;
    var seed_4: f32;
    var p_44: vec2<f32>;
    var v_2: f32;

    t_9 = t_8;
    seed_4 = seed_3;
    let _e161 = t_9;
    let _e164 = seed_4;
    p_44 = vec2<f32>((_e161 * 6f), _e164);
    let _e167 = p_44;
    let _e172 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e167 / vec2(256f)), 0f);
    v_2 = (_e172.x - 0.5f);
    let _e177 = v_2;
    let _e179 = p_44;
    let _e182 = seed_4;
    let _e189 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e179 * 3.4f) + vec2(_e182)) / vec2(256f)), 0f);
    v_2 = (_e177 + (0.45f * (_e189.y - 0.5f)));
    let _e195 = v_2;
    let _e197 = p_44;
    let _e200 = seed_4;
    let _e207 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e197 * 12f) + vec2(_e200)) / vec2(256f)), 0f);
    v_2 = (_e195 + (0.19f * (_e207.z - 0.5f)));
    let _e213 = v_2;
    return _e213;
}

fn lineDistance(p_45: vec2<f32>, a_21: vec2<f32>, b_6: vec2<f32>) -> f32 {
    var p_46: vec2<f32>;
    var a_22: vec2<f32>;
    var b_7: vec2<f32>;
    var d_4: vec2<f32>;

    p_46 = p_45;
    a_22 = a_21;
    b_7 = b_6;
    let _e163 = b_7;
    let _e164 = a_22;
    d_4 = (_e163 - _e164);
    let _e167 = p_46;
    let _e168 = a_22;
    let _e170 = d_4;
    let _e171 = p_46;
    let _e172 = a_22;
    let _e174 = d_4;
    let _e176 = d_4;
    let _e177 = d_4;
    let _e180 = sat((dot((_e171 - _e172), _e174) / dot(_e176, _e177)));
    return length(((_e167 - _e168) - (_e170 * _e180)));
}

fn trunk_1(t_10: f32, seed_5: f32) -> f32 {
    var t_11: f32;
    var seed_6: f32;

    t_11 = t_10;
    seed_6 = seed_5;
    let _e162 = t_11;
    let _e163 = seed_6;
    let _e164 = kink(_e162, _e163);
    let _e167 = t_11;
    return ((0.31f * _e164) + (0.16f * (_e167 - 0.5f)));
}

fn forkDistance(p_47: vec2<f32>, seed_7: f32) -> f32 {
    var p_48: vec2<f32>;
    var seed_8: f32;
    var t_12: f32;
    var u_4: f32;
    var closest_1: f32;
    var i_3: i32 = 0i;
    var local_40: f32;
    var side: f32;
    var root: f32;
    var span: f32;
    var q_10: f32;
    var r_11: f32;
    var key: f32;
    var origin_3: f32;
    var a_23: vec2<f32>;
    var b_8: vec2<f32>;

    p_48 = p_47;
    seed_8 = seed_7;
    let _e163 = p_48;
    p_48.y = (0.5f - _e163.y);
    let _e166 = p_48;
    t_12 = (clamp(floor((_e166.y * 96f)), 0f, 95f) / 96f);
    let _e177 = t_12;
    u_4 = (_e177 + 0.010416667f);
    let _e183 = p_48;
    let _e184 = t_12;
    let _e185 = seed_8;
    let _e186 = trunk_1(_e184, _e185);
    let _e187 = t_12;
    let _e189 = u_4;
    let _e190 = seed_8;
    let _e191 = trunk_1(_e189, _e190);
    let _e192 = u_4;
    let _e194 = lineDistance(_e183, vec2<f32>(_e186, _e187), vec2<f32>(_e191, _e192));
    closest_1 = _e194;
    loop {
        let _e198 = i_3;
        if !((_e198 < 3i)) {
            break;
        }
        {
            let _e205 = i_3;
            if (_e205 == 1i) {
                local_40 = -1f;
            } else {
                local_40 = 1f;
            }
            let _e212 = local_40;
            side = _e212;
            let _e216 = i_3;
            root = ((17f + (17f * f32(_e216))) / 96f);
            let _e225 = i_3;
            span = (0.245f + (0.055f * f32(_e225)));
            let _e230 = p_48;
            let _e232 = root;
            let _e236 = span;
            q_10 = (clamp(floor((((_e230.y - _e232) * 32f) / _e236)), 0f, 31f) / 32f);
            let _e245 = q_10;
            r_11 = (_e245 + 0.03125f);
            let _e251 = seed_8;
            let _e253 = i_3;
            key = (_e251 + (7f * f32((_e253 + 1i))));
            let _e260 = root;
            let _e261 = seed_8;
            let _e262 = trunk_1(_e260, _e261);
            origin_3 = _e262;
            let _e264 = origin_3;
            let _e265 = side;
            let _e266 = q_10;
            let _e270 = q_10;
            let _e271 = key;
            let _e272 = kink(_e270, _e271);
            let _e277 = root;
            let _e278 = q_10;
            let _e279 = span;
            a_23 = vec2<f32>((_e264 + ((_e265 * _e266) * (0.278f + (0.187f * _e272)))), (_e277 + (_e278 * _e279)));
            let _e284 = origin_3;
            let _e285 = side;
            let _e286 = r_11;
            let _e290 = r_11;
            let _e291 = key;
            let _e292 = kink(_e290, _e291);
            let _e297 = root;
            let _e298 = r_11;
            let _e299 = span;
            b_8 = vec2<f32>((_e284 + ((_e285 * _e286) * (0.278f + (0.187f * _e292)))), (_e297 + (_e298 * _e299)));
            let _e304 = closest_1;
            let _e305 = p_48;
            let _e306 = a_23;
            let _e307 = b_8;
            let _e308 = lineDistance(_e305, _e306, _e307);
            let _e310 = q_10;
            let _e315 = q_10;
            let _e316 = q_10;
            closest_1 = min(_e304, ((_e308 * (1.72f + (_e310 * 2.7f))) + ((_e315 * _e316) * 0.011f)));
        }
        continuing {
            let _e202 = i_3;
            i_3 = (_e202 + 1i);
        }
    }
    let _e322 = closest_1;
    return _e322;
}

fn discharge(ray_5: vec3<f32>, z_1: f32, bars: f32, strikeDepth: ptr<function, f32>) -> vec4<f32> {
    var ray_6: vec3<f32>;
    var z_2: f32;
    var bars_1: f32;
    var event: f32;
    var interval: f32 = 1.2566371f;
    var aligned: bool;
    var local_41: f32;
    var phase_4: f32;
    var local_42: f32;
    var az: f32;
    var sector_1: f32;
    var seed_9: vec3<f32>;
    var angle: f32;
    var weight_1: f32;
    var lateral: f32;
    var radial_1: f32;
    var depth: f32;
    var lift: f32;
    var p_49: vec2<f32>;
    var local_43: f32;
    var glow: f32;
    var spark: f32 = 0f;
    var local_44: f32;
    var d_5: f32;
    var taper: f32;

    ray_6 = ray_5;
    z_2 = z_1;
    bars_1 = bars;
    let _e164 = time;
    event = floor((_e164 / 4.5f));
    let _e175 = axisY;
    aligned = (_e175.y > 0.9999f);
    if false {
        local_41 = 0.59f;
    } else {
        local_41 = 0.467f;
    }
    let _e190 = local_41;
    phase_4 = _e190;
    let _e192 = aligned;
    if _e192 {
        if false {
            local_42 = 0.146f;
        } else {
            local_42 = 0.057f;
        }
        let _e199 = local_42;
        phase_4 = _e199;
    }
    let _e200 = ray_6;
    let _e202 = ray_6;
    let _e207 = phase_4;
    let _e209 = event;
    let _e211 = (_e207 + (0.91f * _e209));
    az = (atan2(_e200.y, (_e202.x + 0.0000001f)) + (_e211 - (floor((_e211 / 6.2831855f)) * 6.2831855f)));
    let _e221 = az;
    let _e222 = interval;
    sector_1 = floor(((_e221 / _e222) + 0.5f));
    let _e228 = sector_1;
    let _e236 = event;
    let _e249 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (vec2<f32>(((_e228 - (floor((_e228 / 5f)) * 5f)) * 37.4f), ((_e236 * 13.8f) + 341.1f)) / vec2(256f)), 0f);
    seed_9 = _e249.xyz;
    let _e252 = az;
    let _e253 = sector_1;
    let _e254 = interval;
    let _e258 = seed_9;
    angle = ((_e252 - (_e253 * _e254)) + (0.19f * (_e258.x - 0.5f)));
    let _e268 = az;
    let _e269 = interval;
    let _e271 = sector_1;
    weight_1 = (1f - smoothstep(0.325f, 0.498f, abs(((_e268 / _e269) - _e271))));
    let _e277 = angle;
    let _e279 = ray_6;
    lateral = (sin(_e277) * length(_e279.xy));
    let _e285 = angle;
    let _e287 = ray_6;
    radial_1 = max(0.01f, (cos(_e285) * length(_e287.xy)));
    let _e295 = seed_9;
    depth = mix(8f, 23f, _e295.x);
    let _e299 = z_2;
    let _e310 = seed_9;
    lift = (clamp(((-(_e299) * 0.008f) - 0.104f), -0.54f, 0.15f) + (0.37f * (_e310.y - 0.5f)));
    let _e317 = depth;
    let _e318 = radial_1;
    (*strikeDepth) = (_e317 / _e318);
    let _e320 = lateral;
    let _e321 = ray_6;
    let _e324 = radial_1;
    let _e328 = lift;
    let _e333 = seed_9;
    p_49 = (((vec2<f32>(_e320, _e321.z) / vec2(_e324)) - vec2<f32>(0f, _e328)) / vec2((0.51f + (0.27f * _e333.z))));
    let _e341 = seed_9;
    let _e346 = turn((1.03f * (_e341.z - 0.5f)));
    let _e347 = p_49;
    p_49 = (_e346 * _e347);
    let _e350 = p_49;
    let _e352 = seed_9;
    if (_e352.y > 0.5f) {
        local_43 = 1f;
    } else {
        local_43 = -1f;
    }
    let _e360 = local_43;
    p_49.x = (_e350.x * _e360);
    let _e364 = p_49;
    let _e366 = sq(_e364.x);
    let _e369 = p_49;
    let _e371 = sq(_e369.y);
    glow = exp(((-2.65f * _e366) - (1.12f * _e371)));
    let _e378 = p_49;
    let _e383 = p_49;
    let _e389 = bars_1;
    if (((abs(_e378.x) < 0.65f) && (abs(_e383.y) < 0.64f)) && (_e389 < 115f)) {
        {
            let _e393 = p_49;
            let _e394 = seed_9;
            let _e398 = aligned;
            if _e398 {
                let _e399 = giantScale;
                local_44 = (_e399 * 37f);
            } else {
                local_44 = 0f;
            }
            let _e404 = local_44;
            let _e406 = forkDistance(_e393, ((_e394.y * 253.4f) + _e404));
            d_5 = _e406;
            let _e411 = p_49;
            taper = (1f - smoothstep(0.26f, 0.53f, abs(_e411.y)));
            let _e418 = d_5;
            let _e425 = d_5;
            let _e433 = d_5;
            let _e440 = taper;
            let _e442 = storm;
            spark = (((((2.06f * exp((-(_e418) * 492f))) + (0.71f * exp((-(_e425) * 138f)))) + (0.21f * exp((-(_e433) * 29f)))) * _e440) * _e442);
            let _e444 = spark;
            let _e448 = bars_1;
            spark = (_e444 * (1f - smoothstep(27f, 115f, _e448)));
        }
    }
    let _e452 = spark;
    let _e453 = glow;
    let _e454 = depth;
    let _e455 = weight_1;
    let _e458 = seed_9;
    return vec4<f32>(_e452, _e453, _e454, (_e455 * mix(0.61f, 1f, _e458.z)));
}

fn columnResponse(color: vec3<f32>) -> vec3<f32> {
    var color_1: vec3<f32>;
    var peak: f32;

    color_1 = color;
    let _e159 = color_1;
    let _e161 = color_1;
    let _e163 = color_1;
    peak = max(_e159.x, max(_e161.y, _e163.z));
    let _e168 = color_1;
    let _e172 = peak;
    return (_e168 / vec3((1f + (0.82f * max(0f, (_e172 - 0.792f))))));
}

fn giantSky(rd: vec3<f32>, distant: vec3<f32>, hit: bool, dist_10: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var distant_1: vec3<f32>;
    var hit_1: bool;
    var dist_11: f32;
    var stretch_1: f32;
    var altitudeKm: f32;
    var entry: f32;
    var n_11: vec3<f32>;
    var east_3: vec3<f32>;
    var north_2: vec3<f32>;
    var ray_7: vec3<f32>;
    var lamp_3: vec3<f32>;
    var vy: f32;
    var sunElevation: f32;
    var day_1: f32;
    var forward: f32;
    var companion_2: f32;
    var secondDay: f32;
    var bars_2: f32;
    var twilight: f32;
    var horizon_1: f32;
    var optical: f32;
    var deep_2: f32;
    var abyss: f32;
    var loft: f32;
    var upper: vec3<f32> = vec3<f32>(0.132f, 0.223f, 0.384f);
    var haze_1: vec3<f32> = vec3<f32>(0.796f, 0.495f, 0.28f);
    var highIce: vec3<f32> = vec3<f32>(0.997f, 0.895f, 0.766f);
    var middle_1: vec3<f32> = vec3<f32>(0.874f, 0.496f, 0.276f);
    var lower: vec3<f32> = vec3<f32>(0.607f, 0.573f, 0.626f);
    var oval_3: vec2<f32>;
    var spot_3: f32;
    var stain: f32;
    var local_45: vec3<f32>;
    var local_46: vec3<f32>;
    var dye_1: vec3<f32>;
    var weatherBias: f32 = 0f;
    var transfer: f32;
    var value_8: f32;
    var chroma: vec3<f32>;
    var advected_1: vec3<f32>;
    var cloudTop: f32;
    var heat_1: f32;
    var thermal: vec3<f32>;
    var emitted: vec3<f32>;
    var illumination_1: f32;
    var low: vec3<f32>;
    var sky: vec3<f32>;
    var farLayer: f32;
    var equivalent: f32;
    var z_3: f32;
    var span_1: f32;
    var start: f32 = 0f;
    var fall: f32;
    var det: f32;
    var spin_2: mat2x2<f32>;
    var upwind: vec3<f32>;
    var cloudRay: vec3<f32>;
    var skyLight: vec3<f32>;
    var world: vec3<f32>;
    var cloudOrigin: vec3<f32>;
    var cellOrigin: vec3<f32>;
    var sunStep: vec3<f32>;
    var jitter: vec4<f32>;
    var limit: f32;
    var cellMip: f32;
    var mainMip: f32;
    var foamMip: f32;
    var fineMip: f32;
    var lampCone: f32;
    var local_47: f32;
    var vapor: f32;
    var strikeDepth_1: f32 = 0f;
    var bolt: vec4<f32> = vec4(0f);
    var flash: f32;
    var cold_1: vec3<f32>;
    var depth_1: f32 = 0f;
    var obscured: f32 = 0f;
    var scattered: vec3<f32> = vec3(0f);
    var forwardScatter: f32;
    var crown_1: f32 = 0f;
    var wall: f32 = 0f;
    var convection: f32;
    var viewLine: vec3<f32>;
    var bank: vec3<f32>;
    var cap_1: vec2<f32>;
    var rim_3: vec2<f32>;
    var fold: vec2<f32>;
    var relief_1: f32;
    var local_48: i32;
    var count: i32;
    var i_4: i32 = 0i;
    var center_3: f32;
    var spread_1: f32;
    var t_13: f32;
    var stepKm: f32;
    var len: f32;
    var h_8: f32;
    var coord_1: vec3<f32>;
    var cells_1: f32;
    var ridge_1: vec3<f32>;
    var pockets: f32;
    var cu_1: vec3<f32>;
    var lobes: vec2<f32>;
    var local_49: f32;
    var wisps: f32;
    var local_50: f32;
    var foam: f32;
    var mass: f32;
    var nativeWeight: f32;
    var nativeCoord: vec3<f32>;
    var nativeMip: f32;
    var billows: vec4<f32>;
    var erosion: f32;
    var scud: f32;
    var drift_1: vec3<f32>;
    var grains: vec2<f32>;
    var top_1: f32;
    var high_4: f32;
    var mid_2: f32;
    var lowCloud: f32;
    var waterDeck: f32;
    var cirrus_1: f32;
    var downdraft: f32;
    var stream: vec3<f32>;
    var frost: vec2<f32>;
    var ridge_2: f32;
    var drift_2: vec3<f32>;
    var line: f32;
    var veil_1: f32;
    var tower_1: f32;
    var particle: f32;
    var fog: f32;
    var tau: f32;
    var shade_2: f32;
    var ahead_1: vec2<f32>;
    var local_51: f32;
    var extinction: f32;
    var softShadow: f32;
    var lit: f32;
    var sunward_1: vec4<f32>;
    var relief_2: f32;
    var particles: vec3<f32>;
    var side_1: f32;
    var scatter_1: f32;
    var filament: vec3<f32>;
    var rim_4: vec2<f32>;
    var sunlightAtHeight: f32;
    var direct_1: f32;
    var scatteredLight: f32;
    var source: vec3<f32>;
    var cavity: f32;
    var localFill: f32;
    var lampGlow: f32;
    var curl_3: f32;
    var glow_1: f32;
    var weight_2: f32;
    var result_1: vec3<f32>;
    var through: f32;

    rd_1 = rd;
    distant_1 = distant;
    hit_1 = hit;
    dist_11 = dist_10;
    let _e166 = giantScale;
    stretch_1 = max(0.1f, _e166);
    let _e169 = altitude;
    let _e172 = stretch_1;
    altitudeKm = ((_e169 * 0.001f) / _e172);
    let _e178 = altitudeKm;
    entry = (1f - smoothstep(28f, 170f, _e178));
    let _e182 = entry;
    if (_e182 < 0.002f) {
        let _e185 = distant_1;
        return _e185;
    }
    let _e186 = eye_3;
    let _e189 = flatten;
    n_11 = normalize((_e186 * vec3<f32>(1f, (1f / _e189), 1f)));
    let _e196 = n_11;
    let _e200 = n_11;
    east_3 = normalize(vec3<f32>(-(_e196.z), 0.000001f, _e200.x));
    let _e205 = east_3;
    let _e206 = n_11;
    north_2 = normalize(cross(_e205, _e206));
    let _e210 = rd_1;
    let _e211 = east_3;
    let _e213 = rd_1;
    let _e214 = north_2;
    let _e216 = rd_1;
    let _e217 = n_11;
    ray_7 = vec3<f32>(dot(_e210, _e211), dot(_e213, _e214), dot(_e216, _e217));
    let _e221 = light;
    let _e222 = east_3;
    let _e224 = light;
    let _e225 = north_2;
    let _e227 = light;
    let _e228 = n_11;
    lamp_3 = vec3<f32>(dot(_e221, _e222), dot(_e224, _e225), dot(_e227, _e228));
    let _e232 = ray_7;
    vy = clamp(_e232.z, -1f, 1f);
    let _e239 = lamp_3;
    sunElevation = _e239.z;
    let _e245 = sunElevation;
    let _e247 = sunlit;
    day_1 = (smoothstep(-0.19f, 0.24f, _e245) * _e247);
    let _e250 = rd_1;
    let _e251 = light;
    let _e253 = sat(dot(_e250, _e251));
    forward = _e253;
    let _e255 = rd_1;
    let _e256 = secondLight;
    let _e258 = sat(dot(_e255, _e256));
    companion_2 = _e258;
    let _e263 = n_11;
    let _e264 = secondLight;
    let _e267 = suns;
    secondDay = (smoothstep(-0.19f, 0.24f, dot(_e263, _e264)) * _e267.y);
    let _e271 = day_1;
    let _e272 = suns;
    let _e275 = secondDay;
    day_1 = clamp(((_e271 * _e272.x) + _e275), 0f, 1.15f);
    let _e280 = pressure;
    bars_2 = (_e280 * 0.00001f);
    let _e285 = sunElevation;
    let _e289 = sat((abs(_e285) * 2f));
    twilight = (1f - _e289);
    let _e293 = vy;
    horizon_1 = (1f - abs(_e293));
    let _e298 = bars_2;
    optical = exp((-(max(0f, (_e298 - 0.18f))) * 0.312f));
    let _e309 = bars_2;
    deep_2 = smoothstep(3f, 28f, _e309);
    let _e314 = bars_2;
    abyss = smoothstep(25f, 245f, _e314);
    let _e319 = altitudeKm;
    loft = smoothstep(3f, 92f, _e319);
    if false {
        {
            let _e350 = eye_3;
            let _e352 = uvmap(normalize(_e350));
            let _e359 = stormOffset(_e352, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.033f, 0.043f));
            oval_3 = _e359;
            let _e364 = oval_3;
            spot_3 = (1f - smoothstep(0.41f, 0.89f, length(_e364)));
            let _e369 = spot_3;
            let _e373 = bars_2;
            stain = (_e369 * (1f - smoothstep(0.85f, 3.8f, _e373)));
            let _e378 = highIce;
            let _e383 = stain;
            highIce = mix(_e378, vec3<f32>(1f, 0.571f, 0.343f), vec3(_e383));
            let _e386 = middle_1;
            let _e391 = stain;
            middle_1 = mix(_e386, vec3<f32>(0.842f, 0.348f, 0.206f), vec3(_e391));
            let _e394 = haze_1;
            let _e399 = stain;
            haze_1 = mix(_e394, vec3<f32>(0.862f, 0.356f, 0.173f), vec3(_e399));
        }
    }
    if false {
        {
            haze_1 = vec3<f32>(0.85f, 0.634f, 0.365f);
            upper = vec3<f32>(0.227f, 0.335f, 0.411f);
            highIce = vec3<f32>(1f, 0.959f, 0.804f);
            middle_1 = vec3<f32>(0.891f, 0.684f, 0.438f);
            lower = vec3<f32>(0.647f, 0.572f, 0.451f);
            if false {
                {
                    let _e432 = haze_1;
                    haze_1 = (_e432 * vec3<f32>(1f, 0.74f, 0.53f));
                    let _e438 = middle_1;
                    middle_1 = (_e438 * vec3<f32>(1f, 0.8f, 0.59f));
                }
            }
        }
    } else {
        if false {
            {
                if false {
                    local_46 = vec3<f32>(0.31f, 0.761f, 0.834f);
                } else {
                    if false {
                        local_45 = vec3<f32>(0.147f, 0.401f, 0.818f);
                    } else {
                        local_45 = vec3<f32>(0.082f, 0.201f, 0.671f);
                    }
                    let _e474 = local_45;
                    local_46 = _e474;
                }
                let _e476 = local_46;
                haze_1 = _e476;
                let _e477 = haze_1;
                upper = (_e477 * vec3<f32>(0.21f, 0.41f, 0.69f));
                let _e483 = haze_1;
                highIce = mix(_e483, vec3(1f), vec3(0.78f));
                let _e489 = haze_1;
                middle_1 = mix(_e489, vec3<f32>(0.54f, 0.656f, 0.741f), vec3(0.29f));
                lower = vec3<f32>(0.36f, 0.421f, 0.591f);
            }
        } else {
            if true {
                {
                    upper = vec3<f32>(0.039f, 0.149f, 0.27f);
                    haze_1 = vec3<f32>(0.188f, 0.561f, 0.646f);
                    highIce = vec3<f32>(0.772f, 0.957f, 0.939f);
                    middle_1 = vec3<f32>(0.966f, 0.661f, 0.355f);
                    lower = vec3<f32>(0.341f, 0.49f, 0.727f);
                }
            } else {
                if true {
                    {
                        upper = vec3<f32>(0.205f, 0.118f, 0.218f);
                        haze_1 = vec3<f32>(0.735f, 0.316f, 0.145f);
                        highIce = vec3<f32>(0.954f, 0.721f, 0.554f);
                        middle_1 = vec3<f32>(0.78f, 0.371f, 0.211f);
                        lower = vec3<f32>(0.486f, 0.226f, 0.199f);
                        if false {
                            {
                                highIce = vec3<f32>(0.882f, 0.81f, 0.738f);
                                middle_1 = vec3<f32>(0.56f, 0.415f, 0.346f);
                                haze_1 = vec3<f32>(0.527f, 0.349f, 0.295f);
                            }
                        } else {
                            if false {
                                {
                                    highIce = vec3<f32>(1f, 0.823f, 0.568f);
                                    middle_1 = vec3<f32>(0.796f, 0.449f, 0.25f);
                                    haze_1 = vec3<f32>(0.825f, 0.432f, 0.191f);
                                }
                            } else {
                                if false {
                                    {
                                        let _e580 = highIce;
                                        highIce = (_e580 * vec3<f32>(0.86f, 0.81f, 1.33f));
                                        let _e586 = haze_1;
                                        haze_1 = (_e586 * vec3<f32>(0.89f, 0.82f, 1.55f));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e592 = mwStorm;
    if (_e592.z > 0f) {
        {
            let _e596 = tint;
            dye_1 = sqrt(_e596);
            let _e599 = haze_1;
            let _e600 = dye_1;
            haze_1 = mix(_e599, _e600, vec3(0.46f));
            let _e604 = middle_1;
            let _e605 = dye_1;
            middle_1 = mix(_e604, _e605, vec3(0.51f));
            let _e609 = highIce;
            let _e610 = dye_1;
            highIce = mix(_e609, mix(_e610, vec3(1f), vec3(0.62f)), vec3(0.44f));
        }
    }
    let _e621 = hit_1;
    let _e622 = altitudeKm;
    if (_e621 && (_e622 > 3f)) {
        {
            let _e628 = altitudeKm;
            let _e632 = vy;
            let _e636 = day_1;
            let _e637 = sat(_e636);
            transfer = ((smoothstep(3f, 39f, _e628) * smoothstep(0.02f, 0.31f, -(_e632))) * _e637);
            let _e640 = distant_1;
            value_8 = dot(_e640, vec3<f32>(0.265f, 0.618f, 0.117f));
            let _e647 = distant_1;
            let _e649 = value_8;
            chroma = clamp((_e647 / vec3(max(0.036f, _e649))), vec3(0.39f), vec3(1.53f));
            let _e659 = highIce;
            let _e662 = chroma;
            let _e664 = transfer;
            highIce = (_e659 * mix(vec3(1f), _e662, vec3((0.62f * _e664))));
            let _e669 = middle_1;
            let _e672 = chroma;
            let _e674 = transfer;
            middle_1 = (_e669 * mix(vec3(1f), _e672, vec3((0.32f * _e674))));
            let _e680 = transfer;
            let _e682 = value_8;
            weatherBias = ((0.063f * _e680) * (_e682 - 0.51f));
        }
    }
    let _e686 = eye_3;
    let _e688 = uvmap(normalize(_e686));
    let _e689 = advectedWeather(_e688);
    advected_1 = _e689;
    let _e694 = bars_2;
    cloudTop = (1f - smoothstep(1.7f, 11f, _e694));
    let _e698 = weatherBias;
    let _e700 = cloudTop;
    let _e702 = advected_1;
    let _e705 = advected_1;
    weatherBias = (_e698 + ((0.059f * _e700) * (_e702.x + (0.28f * _e705.y))));
    let _e711 = highIce;
    let _e714 = cloudTop;
    let _e716 = advected_1;
    highIce = (_e711 * (1f + ((0.078f * _e714) * _e716.z)));
    let _e723 = airTemperature;
    heat_1 = smoothstep(690f, 2080f, _e723);
    let _e736 = airTemperature;
    thermal = mix(vec3<f32>(0.64f, 0.103f, 0.024f), vec3<f32>(0.84f, 0.376f, 0.159f), vec3(smoothstep(1690f, 3180f, _e736)));
    let _e741 = thermal;
    let _e748 = airTemperature;
    thermal = mix(_e741, vec3<f32>(0.839f, 0.759f, 0.649f), vec3(smoothstep(2890f, 6230f, _e748)));
    let _e752 = thermal;
    let _e759 = airTemperature;
    thermal = mix(_e752, vec3<f32>(0.546f, 0.66f, 0.874f), vec3(smoothstep(6220f, 15100f, _e759)));
    let _e763 = heat_1;
    let _e764 = thermal;
    emitted = (_e763 * _e764);
    let _e769 = day_1;
    let _e774 = optical;
    illumination_1 = ((0.106f + (0.904f * _e769)) * (0.136f + (0.864f * _e774)));
    let _e779 = haze_1;
    let _e780 = middle_1;
    let _e785 = bars_2;
    low = mix(_e779, (_e780 * 0.73f), vec3(smoothstep(0.35f, 2.4f, _e785)));
    let _e790 = upper;
    let _e791 = low;
    let _e795 = loft;
    let _e799 = low;
    let _e800 = highIce;
    let _e801 = loft;
    let _e808 = vy;
    sky = mix(mix(_e790, (_e791 * 0.58f), vec3((1f - _e795))), mix(_e799, _e800, vec3(_e801)), vec3((1f - smoothstep(-0.21f, 0.86f, _e808))));
    let _e814 = sky;
    let _e815 = horizon_1;
    let _e818 = highIce;
    let _e822 = forward;
    let _e825 = highIce;
    sky = (_e814 + (((pow(_e815, 4f) * _e818) * 0.22f) + ((pow(_e822, 17f) * _e825) * 0.38f)));
    let _e831 = sky;
    let _e836 = suns;
    let _e838 = forward;
    let _e842 = suns;
    let _e844 = companion_2;
    sky = (_e831 + (vec3<f32>(0.97f, 0.68f, 0.36f) * ((_e836.x * pow(_e838, 280f)) + (_e842.y * pow(_e844, 410f)))));
    let _e851 = sky;
    let _e856 = companion_2;
    let _e860 = secondDay;
    sky = (_e851 + (((vec3<f32>(1f, 0.28f, 0.074f) * pow(_e856, 26f)) * _e860) * 2f));
    let _e865 = sky;
    let _e866 = twilight;
    let _e867 = horizon_1;
    sky = (_e865 + ((_e866 * pow(_e867, 2f)) * vec3<f32>(0.22f, 0.063f, 0.024f)));
    let _e877 = sky;
    let _e878 = illumination_1;
    sky = (_e877 * _e878);
    let _e880 = sky;
    let _e886 = lower;
    let _e888 = day_1;
    let _e891 = deep_2;
    sky = mix(_e880, (vec3<f32>(0.016f, 0.022f, 0.038f) + ((0.029f * _e886) * _e888)), vec3(_e891));
    let _e894 = sky;
    let _e897 = abyss;
    let _e901 = emitted;
    sky = ((_e894 * (1f - (0.55f * _e897))) + _e901);
    let _e903 = hit_1;
    let _e904 = altitudeKm;
    if (_e903 && (_e904 > 7f)) {
        {
            let _e910 = altitudeKm;
            let _e915 = dist_11;
            let _e916 = radius;
            let _e920 = stretch_1;
            farLayer = (smoothstep(7f, 102f, _e910) * (1f - smoothstep(85f, 560f, (((_e915 * _e916) * 0.001f) / _e920))));
            let _e926 = farLayer;
            let _e929 = vy;
            farLayer = (_e926 * smoothstep(0.01f, 0.17f, -(_e929)));
            let _e933 = sky;
            let _e934 = distant_1;
            let _e935 = farLayer;
            sky = mix(_e933, _e934, vec3((_e935 * 0.76f)));
        }
    }
    let _e943 = bars_2;
    equivalent = (92.4f * (1f - pow(max(0.0001f, _e943), 0.285714f)));
    let _e950 = altitudeKm;
    let _e951 = equivalent;
    let _e954 = bars_2;
    z_3 = mix(_e950, _e951, smoothstep(0.04f, 0.44f, _e954));
    let _e958 = radius;
    let _e961 = stretch_1;
    span_1 = ((_e958 * 0.001f) / _e961);
    let _e966 = z_3;
    if (_e966 > 43f) {
        {
            let _e969 = span_1;
            let _e970 = vy;
            fall = (_e969 * _e970);
            let _e973 = fall;
            let _e974 = fall;
            let _e977 = span_1;
            let _e979 = z_3;
            det = ((_e973 * _e974) - ((2f * _e977) * (_e979 - 43f)));
            let _e985 = vy;
            let _e988 = det;
            if ((_e985 >= 0f) || (_e988 <= 0f)) {
                let _e992 = distant_1;
                let _e993 = sky;
                let _e994 = columnResponse(_e993);
                let _e995 = entry;
                return mix(_e992, _e994, vec3(_e995));
            }
            let _e999 = z_3;
            let _e1003 = vy;
            let _e1005 = det;
            let _e1007 = span_1;
            start = ((2f * (_e999 - 43f)) / (-(_e1003) + (sqrt(_e1005) / _e1007)));
            let _e1011 = start;
            if (_e1011 > 610f) {
                let _e1014 = distant_1;
                let _e1015 = sky;
                let _e1016 = columnResponse(_e1015);
                let _e1017 = entry;
                return mix(_e1014, _e1016, vec3(_e1017));
            }
        }
    }
    let _e1020 = windPhase;
    let _e1022 = turn(-(_e1020));
    spin_2 = _e1022;
    let _e1024 = n_11;
    upwind = _e1024;
    let _e1026 = upwind;
    let _e1028 = spin_2;
    let _e1029 = upwind;
    let _e1031 = (_e1028 * _e1029.xz);
    upwind.x = _e1031.x;
    upwind.z = _e1031.y;
    let _e1036 = rd_1;
    let _e1038 = vy;
    let _e1040 = n_11;
    cloudRay = (_e1036 + ((0.68f * _e1038) * _e1040));
    let _e1044 = cloudRay;
    let _e1046 = spin_2;
    let _e1047 = cloudRay;
    let _e1049 = (_e1046 * _e1047.xz);
    cloudRay.x = _e1049.x;
    cloudRay.z = _e1049.y;
    let _e1054 = light;
    let _e1056 = sunElevation;
    let _e1058 = n_11;
    skyLight = (_e1054 + ((0.68f * _e1056) * _e1058));
    let _e1062 = skyLight;
    let _e1064 = spin_2;
    let _e1065 = skyLight;
    let _e1067 = (_e1064 * _e1065.xz);
    skyLight.x = _e1067.x;
    skyLight.z = _e1067.y;
    let _e1072 = upwind;
    let _e1073 = span_1;
    let _e1075 = altitudeKm;
    world = (_e1072 * (_e1073 + (1.68f * _e1075)));
    let _e1080 = world;
    cloudOrigin = fract((_e1080 / vec3(131f)));
    let _e1086 = world;
    let _e1088 = (_e1086 * 0.017f);
    let _e1090 = vec3(256f);
    cellOrigin = (_e1088 - (floor((_e1088 / _e1090)) * _e1090));
    let _e1096 = skyLight;
    sunStep = (_e1096 * 0.04274809f);
    let _e1102 = pv_fragCoord;
    let _e1108 = textureSampleLevel(pv_rayOffsets_texture, pv_rayOffsets_sampler, (_e1102.xy / vec2(64f)), 0f);
    jitter = (_e1108 - vec4(0.5f));
    let _e1115 = loft;
    let _e1119 = abyss;
    limit = (mix(74f, 151f, _e1115) * (1f - (0.72f * _e1119)));
    let _e1125 = airSweep;
    let _e1128 = textureDimensions(pv_droplets_texture, 0i);
    cellMip = log2(((max(0.001f, _e1125) * f32(vec3<i32>(_e1128).x)) / 131f));
    let _e1137 = cellMip;
    mainMip = clamp((_e1137 - 0.39f), 0f, 2.2f);
    let _e1144 = cellMip;
    foamMip = clamp((_e1144 + 1.6f), 0f, 2.6f);
    let _e1151 = cellMip;
    fineMip = clamp((_e1151 + 4.08f), 0f, 4f);
    let _e1164 = vy;
    lampCone = (0.49f + (0.94f * (1f - smoothstep(-0.76f, 0.49f, _e1164))));
    if false {
        let _e1175 = airTemperature;
        let _e1177 = day_1;
        let _e1178 = sat(_e1177);
        local_47 = (smoothstep(1990f, 2960f, _e1175) * _e1178);
    } else {
        local_47 = 0f;
    }
    let _e1182 = local_47;
    vapor = _e1182;
    let _e1189 = storm;
    if (_e1189 > 0.001f) {
        let _e1192 = ray_7;
        let _e1193 = z_3;
        let _e1194 = bars_2;
        let _e1197 = discharge(_e1192, _e1193, _e1194, (&strikeDepth_1));
        bolt = _e1197;
    }
    let _e1198 = storm;
    let _e1199 = bolt;
    flash = (_e1198 * _e1199.w);
    let _e1207 = gasRim();
    cold_1 = mix(vec3<f32>(0.445f, 0.659f, 1f), _e1207, vec3(0.23f));
    let _e1219 = forward;
    forwardScatter = pow(_e1219, 11f);
    let _e1229 = bars_2;
    let _e1234 = bars_2;
    convection = (smoothstep(0.072f, 0.44f, _e1229) * (1f - smoothstep(3.2f, 9f, _e1234)));
    let _e1239 = convection;
    if (_e1239 > 0.001f) {
        {
            let _e1242 = rd_1;
            let _e1244 = vy;
            let _e1246 = n_11;
            viewLine = (_e1242 - ((0.28f * _e1244) * _e1246));
            let _e1250 = viewLine;
            let _e1252 = spin_2;
            let _e1253 = viewLine;
            let _e1255 = (_e1252 * _e1253.xz);
            viewLine.x = _e1255.x;
            viewLine.z = _e1255.y;
            let _e1260 = upwind;
            let _e1261 = span_1;
            let _e1263 = altitudeKm;
            let _e1270 = viewLine;
            bank = (fract((_e1260 * ((_e1261 + (0.14f * _e1263)) / 113f))) + (_e1270 * 0.54f));
            let _e1275 = bank;
            let _e1277 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1275, 0.16f);
            cap_1 = _e1277.xy;
            let _e1280 = bank;
            let _e1282 = skyLight;
            let _e1286 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1280 + (0.061f * _e1282)), 0.37f);
            rim_3 = _e1286.xy;
            let _e1289 = bank;
            let _e1294 = cap_1;
            let _e1298 = cap_1;
            let _e1305 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1289.yzx * 3f) + vec3<f32>((0.11f * _e1294.x), (0.07f * _e1298.y), 0.21f)), 0.36f);
            fold = _e1305.xy;
            let _e1308 = convection;
            let _e1309 = cap_1;
            crown_1 = (_e1308 * (_e1309.x - 0.46f));
            let _e1315 = cap_1;
            let _e1317 = rim_3;
            let _e1322 = cap_1;
            let _e1324 = rim_3;
            let _e1330 = fold;
            let _e1337 = fold;
            relief_1 = ((((0.78f * (_e1315.x - _e1317.x)) + (0.54f * (_e1322.y - _e1324.y))) + (0.54f * (_e1330.x - 0.46f))) + (0.34f * (_e1337.y - 0.45f)));
            let _e1344 = convection;
            let _e1345 = relief_1;
            let _e1349 = relief_1;
            let _e1351 = relief_1;
            wall = ((_e1344 * _e1345) * inverseSqrt((1f + ((3.4f * _e1349) * _e1351))));
        }
    }
    let _e1356 = detail_1;
    if _e1356 {
        local_48 = 32i;
    } else {
        local_48 = 17i;
    }
    let _e1360 = local_48;
    count = _e1360;
    loop {
        let _e1364 = i_4;
        if !((_e1364 < 32i)) {
            break;
        }
        {
            let _e1371 = i_4;
            let _e1372 = count;
            let _e1374 = depth_1;
            if ((_e1371 >= _e1372) || (_e1374 > 0.992f)) {
                break;
            }
            let _e1378 = i_4;
            let _e1382 = count;
            center_3 = ((f32(_e1378) + 0.5f) / f32(_e1382));
            let _e1390 = center_3;
            let _e1395 = abyss;
            spread_1 = (mix(0.061f, 0.368f, smoothstep(0.031f, 0.71f, _e1390)) * (1f - (0.32f * _e1395)));
            let _e1400 = center_3;
            let _e1401 = i_4;
            let _e1405 = jitter[(_e1401 & 3i)];
            let _e1406 = spread_1;
            let _e1408 = count;
            t_13 = (_e1400 + ((_e1405 * _e1406) / f32(_e1408)));
            let _e1415 = center_3;
            let _e1418 = limit;
            let _e1420 = count;
            stepKm = (((0.23f + (1.54f * _e1415)) * _e1418) / f32(_e1420));
            let _e1424 = start;
            let _e1425 = t_13;
            let _e1428 = t_13;
            let _e1432 = limit;
            len = (_e1424 + ((_e1425 * (0.23f + (0.77f * _e1428))) * _e1432));
            let _e1436 = z_3;
            let _e1437 = vy;
            let _e1438 = len;
            let _e1442 = len;
            let _e1444 = len;
            let _e1447 = vy;
            let _e1448 = vy;
            let _e1452 = span_1;
            h_8 = ((_e1436 + (_e1437 * _e1438)) + ((((0.5f * _e1442) * _e1444) * (1f - (_e1447 * _e1448))) / _e1452));
            let _e1456 = h_8;
            if (_e1456 > 44f) {
                continue;
            }
            let _e1459 = cellOrigin;
            let _e1460 = cloudRay;
            let _e1461 = len;
            coord_1 = (_e1459 + ((_e1460 * _e1461) * 0.017f));
            let _e1467 = coord_1;
            let _e1468 = noise3_(_e1467);
            cells_1 = _e1468;
            let _e1470 = coord_1;
            let _e1473 = cells_1;
            ridge_1 = (((_e1470 * 2f) + vec3((_e1473 * 0.85f))) + vec3<f32>(0.07f, 0.43f, 0.69f));
            let _e1484 = ridge_1;
            let _e1485 = noise3_(_e1484);
            pockets = _e1485;
            let _e1487 = cloudOrigin;
            let _e1488 = cloudRay;
            let _e1489 = len;
            let _e1495 = pockets;
            let _e1496 = cells_1;
            let _e1497 = pockets;
            let _e1498 = cells_1;
            cu_1 = ((_e1487 + (_e1488 * (_e1489 / 131f))) + (0.051f * vec3<f32>(_e1495, _e1496, (_e1497 - _e1498))));
            let _e1504 = cu_1;
            let _e1505 = mainMip;
            let _e1506 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1504, _e1505);
            lobes = _e1506.xy;
            let _e1509 = detail_1;
            if _e1509 {
                let _e1510 = coord_1;
                let _e1513 = pockets;
                let _e1516 = simTime;
                let _e1522 = noise3_(((_e1510 * 6f) + vec3(((_e1513 * 0.91f) + (_e1516 * 0.0014f)))));
                local_49 = _e1522;
            } else {
                let _e1523 = lobes;
                local_49 = _e1523.y;
            }
            let _e1526 = local_49;
            wisps = _e1526;
            let _e1528 = detail_1;
            if _e1528 {
                let _e1529 = cu_1;
                let _e1534 = lobes;
                let _e1538 = simTime;
                let _e1544 = len;
                let _e1549 = foamMip;
                let _e1552 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1529.yzx * 4f) + vec3<f32>((0.024f * _e1534.x), (0.001f * _e1538), 0f)), clamp(log2((1f + (_e1544 * 0.006f))), _e1549, 3f));
                local_50 = _e1552.y;
            } else {
                let _e1554 = lobes;
                local_50 = _e1554.y;
            }
            let _e1557 = local_50;
            foam = _e1557;
            let _e1560 = cells_1;
            let _e1563 = pockets;
            let _e1567 = wisps;
            let _e1571 = lobes;
            let _e1576 = lobes;
            let _e1581 = foam;
            let _e1584 = weatherBias;
            let _e1587 = crown_1;
            mass = ((((((((0.3f * _e1560) + (0.175f * _e1563)) + (0.069f * _e1567)) + (0.257f * _e1571.x)) + (0.137f * _e1576.y)) + (0.062f * _e1581)) + _e1584) + (0.081f * _e1587));
            let _e1594 = len;
            let _e1599 = abyss;
            nativeWeight = ((1f - smoothstep(23f, 139f, _e1594)) * (1f - (0.49f * _e1599)));
            let _e1604 = cu_1;
            nativeCoord = ((_e1604 * 1.73f) + vec3<f32>(0.31f, 0.17f, 0.43f));
            let _e1613 = mainMip;
            let _e1615 = stepKm;
            nativeMip = clamp(max(_e1613, log2(max(1f, (_e1615 * 0.69f)))), 0f, 4f);
            let _e1625 = nativeCoord;
            let _e1626 = nativeMip;
            let _e1627 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, _e1625, _e1626);
            billows = _e1627;
            let _e1630 = billows;
            let _e1636 = billows;
            let _e1643 = billows;
            erosion = (((0.2f * (_e1630.x - 0.5f)) - (0.138f * (_e1636.y - 0.5f))) + (0.043f * (_e1643.z - 0.5f)));
            let _e1650 = mass;
            let _e1651 = nativeWeight;
            let _e1652 = erosion;
            let _e1658 = mass;
            mass = (_e1650 + ((_e1651 * _e1652) * (1f - (0.39f * smoothstep(0.57f, 0.76f, _e1658)))));
            scud = 0f;
            let _e1666 = len;
            if (_e1666 < 18f) {
                {
                    let _e1670 = simTime;
                    let _e1673 = lobes;
                    let _e1677 = foam;
                    drift_1 = vec3<f32>((0.001f * _e1670), (0.08f * _e1673.x), (0.063f * _e1677));
                    let _e1681 = cu_1;
                    let _e1685 = drift_1;
                    let _e1687 = fineMip;
                    let _e1689 = len;
                    let _e1692 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1681.zxy * 23f) + _e1685), max(_e1687, (0.073f * _e1689)));
                    grains = (_e1692.xy - vec2(0.5f));
                    let _e1698 = grains;
                    let _e1701 = grains;
                    let _e1708 = len;
                    scud = ((_e1698.x + (0.45f * _e1701.y)) * (1f - smoothstep(8f, 18f, _e1708)));
                    let _e1712 = mass;
                    let _e1713 = scud;
                    let _e1716 = deep_2;
                    mass = (_e1712 + (_e1713 * (0.192f + (0.097f * _e1716))));
                }
            }
            let _e1721 = h_8;
            let _e1723 = cells_1;
            let _e1729 = pockets;
            let _e1735 = lobes;
            let _e1742 = lobes;
            let _e1749 = crown_1;
            top_1 = (((((_e1721 - (26f * (_e1723 - 0.5f))) - (10f * (_e1729 - 0.5f))) - (8f * (_e1735.x - 0.5f))) - (2f * (_e1742.y - 0.5f))) - (14f * _e1749));
            let _e1753 = top_1;
            let _e1754 = nativeWeight;
            let _e1756 = billows;
            let _e1762 = billows;
            top_1 = (_e1753 - (_e1754 * ((5.2f * (_e1756.x - 0.5f)) + (1.4f * (_e1762.z - 0.5f)))));
            let _e1773 = top_1;
            high_4 = (1f - smoothstep(3f, 16f, abs((_e1773 - 13f))));
            let _e1783 = top_1;
            mid_2 = (1f - smoothstep(5f, 18f, abs((_e1783 + 20f))));
            let _e1793 = top_1;
            lowCloud = (1f - smoothstep(9f, 31f, abs((_e1793 + 61f))));
            waterDeck = 0f;
            cirrus_1 = 0f;
            let _e1809 = h_8;
            downdraft = (1f - smoothstep(-117f, -62f, _e1809));
            if false {
                {
                    let _e1819 = top_1;
                    mid_2 = (1f - smoothstep(7f, 23f, abs((_e1819 + 29f))));
                    let _e1828 = top_1;
                    lowCloud = (1f - smoothstep(14f, 35f, abs((_e1828 + 89f))));
                    let _e1839 = h_8;
                    downdraft = (1f - smoothstep(-151f, -87f, _e1839));
                }
            } else {
                if false {
                    {
                        let _e1852 = top_1;
                        high_4 = (1f - smoothstep(5f, 16f, abs((_e1852 - 6f))));
                        let _e1861 = h_8;
                        let _e1865 = h_8;
                        if ((false && (_e1861 > 4f)) && (_e1865 < 39f)) {
                            {
                                let _e1869 = cu_1;
                                let _e1870 = simTime;
                                let _e1874 = foam;
                                let _e1876 = simTime;
                                stream = (_e1869 + vec3<f32>((_e1870 * 0.0036f), (0.003f * _e1874), (_e1876 * 0.0012f)));
                                let _e1882 = stream;
                                let _e1889 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1882 * vec3<f32>(1f, 11f, 1f)), 0f);
                                frost = _e1889.xy;
                                let _e1892 = h_8;
                                let _e1896 = pockets;
                                let _e1902 = cells_1;
                                ridge_2 = (((_e1892 - 21f) - (7.3f * (_e1896 - 0.5f))) - (4f * (_e1902 - 0.5f)));
                                let _e1911 = ridge_2;
                                let _e1918 = frost;
                                let _e1922 = frost;
                                cirrus_1 = ((1f - smoothstep(1.6f, 8.7f, abs(_e1911))) * smoothstep(0.41f, 0.72f, ((0.68f * _e1918.x) + (0.32f * _e1922.y))));
                                let _e1928 = high_4;
                                let _e1929 = cirrus_1;
                                high_4 = max(_e1928, _e1929);
                                let _e1931 = mass;
                                let _e1933 = cirrus_1;
                                mass = (_e1931 + (0.137f * _e1933));
                            }
                        }
                        let _e1939 = top_1;
                        mid_2 = (1f - smoothstep(15f, 43f, abs((_e1939 + 62f))));
                        let _e1948 = top_1;
                        lowCloud = (1f - smoothstep(28f, 71f, abs((_e1948 + 176f))));
                        let _e1957 = top_1;
                        waterDeck = (1f - smoothstep(26f, 76f, abs((_e1957 + 327f))));
                        let _e1968 = h_8;
                        downdraft = (1f - smoothstep(-292f, -182f, _e1968));
                    }
                } else {
                    if true {
                        {
                            let _e1977 = top_1;
                            high_4 = (1f - smoothstep(3f, 16f, abs((_e1977 - 16f))));
                            let _e1986 = top_1;
                            mid_2 = (1f - smoothstep(6f, 21f, abs((_e1986 + 27f))));
                            let _e1995 = top_1;
                            lowCloud = (1f - smoothstep(12f, 38f, abs((_e1995 + 79f))));
                        }
                    }
                }
            }
            let _e2004 = h_8;
            let _e2008 = h_8;
            if ((false && (_e2004 > 2f)) && (_e2008 < 44f)) {
                {
                    let _e2012 = cu_1;
                    let _e2019 = simTime;
                    let _e2022 = foam;
                    let _e2026 = simTime;
                    drift_2 = ((_e2012 * vec3<f32>(1f, 9f, 1f)) + vec3<f32>((0.002f * _e2019), (0.037f * _e2022), (-0.00089f * _e2026)));
                    let _e2031 = drift_2;
                    let _e2033 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e2031, 0f);
                    line = _e2033.x;
                    let _e2038 = line;
                    let _e2043 = top_1;
                    veil_1 = (smoothstep(0.22f, 0.75f, _e2038) * (1f - smoothstep(6f, 19f, abs((_e2043 - 23f)))));
                    let _e2051 = high_4;
                    let _e2053 = veil_1;
                    high_4 = max(_e2051, (0.83f * _e2053));
                    let _e2056 = mass;
                    let _e2058 = veil_1;
                    mass = (_e2056 + (0.071f * _e2058));
                }
            }
            let _e2061 = high_4;
            let _e2063 = mid_2;
            let _e2067 = lowCloud;
            tower_1 = ((_e2061 + (0.88f * _e2063)) + (1.09f * _e2067));
            let _e2071 = tower_1;
            let _e2074 = cells_1;
            let _e2080 = h_8;
            let _e2087 = h_8;
            tower_1 = (_e2071 + (((smoothstep(0.48f, 0.79f, _e2074) * smoothstep(-98f, -63f, _e2080)) * (1f - smoothstep(-19f, 19f, _e2087))) * 0.65f));
            let _e2094 = tower_1;
            let _e2097 = pockets;
            let _e2100 = downdraft;
            let _e2103 = waterDeck;
            tower_1 = (mix(_e2094, (0.69f + (0.57f * _e2097)), _e2100) + (0.74f * _e2103));
            let _e2106 = mass;
            let _e2111 = sat(((_e2106 - 0.484f) * 8.5f));
            let _e2112 = tower_1;
            let _e2116 = vapor;
            particle = ((_e2111 * _e2112) * (1f - (0.54f * _e2116)));
            let _e2126 = h_8;
            let _e2132 = downdraft;
            let _e2136 = abyss;
            let _e2142 = h_8;
            fog = ((((0.004f + (0.013f * smoothstep(-26f, 36f, -(_e2126)))) + (0.019f * _e2132)) + (0.111f * _e2136)) * (1f - smoothstep(21f, 43f, _e2142)));
            let _e2147 = stepKm;
            let _e2149 = particle;
            let _e2151 = fog;
            let _e2153 = mass;
            tau = (_e2147 * ((0.249f * _e2149) + (_e2151 * (0.27f + _e2153))));
            let _e2159 = tau;
            if (_e2159 < 0.001f) {
                continue;
            }
            let _e2162 = coord_1;
            let _e2163 = skyLight;
            let _e2167 = noise3_((_e2162 + (_e2163 * 0.106f)));
            shade_2 = _e2167;
            let _e2169 = cu_1;
            let _e2170 = sunStep;
            let _e2172 = mainMip;
            let _e2173 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e2169 + _e2170), _e2172);
            ahead_1 = _e2173.xy;
            let _e2176 = detail_1;
            if _e2176 {
                let _e2177 = cu_1;
                let _e2178 = sunStep;
                let _e2182 = mainMip;
                let _e2185 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e2177 + (_e2178 * 2.79f)), max(_e2182, 1f));
                local_51 = _e2185.x;
            } else {
                let _e2187 = ahead_1;
                local_51 = _e2187.x;
            }
            let _e2190 = local_51;
            extinction = _e2190;
            let _e2194 = ahead_1;
            let _e2198 = extinction;
            let _e2207 = tower_1;
            softShadow = exp(((-(max(0f, (((0.77f * _e2194.x) + (0.23f * _e2198)) - 0.27f))) * 2.46f) * _e2207));
            let _e2213 = cells_1;
            let _e2214 = shade_2;
            let _e2219 = wisps;
            let _e2225 = foam;
            let _e2231 = scud;
            let _e2235 = lobes;
            let _e2237 = ahead_1;
            let _e2243 = lobes;
            let _e2245 = ahead_1;
            let _e2251 = h_8;
            let _e2252 = top_1;
            let _e2257 = wall;
            let _e2260 = sat(((((((((0.49f + (1.25f * (_e2213 - _e2214))) + (0.38f * (_e2219 - 0.5f))) + (0.19f * (_e2225 - 0.5f))) + (0.71f * _e2231)) + (1.19f * (_e2235.x - _e2237.x))) + (0.41f * (_e2243.y - _e2245.y))) + (0.022f * (_e2251 - _e2252))) + (0.85f * _e2257)));
            lit = _e2260;
            let _e2262 = nativeWeight;
            let _e2265 = particle;
            if ((_e2262 > 0.008f) && (_e2265 > 0.008f)) {
                {
                    let _e2269 = nativeCoord;
                    let _e2271 = sunStep;
                    let _e2274 = nativeMip;
                    let _e2277 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, (_e2269 + (1.5f * _e2271)), (_e2274 + 0.25f));
                    sunward_1 = _e2277;
                    let _e2280 = billows;
                    let _e2282 = sunward_1;
                    let _e2287 = billows;
                    let _e2289 = sunward_1;
                    relief_2 = ((0.81f * (_e2280.x - _e2282.x)) - (0.42f * (_e2287.y - _e2289.y)));
                    let _e2295 = softShadow;
                    let _e2298 = nativeWeight;
                    let _e2303 = sunward_1;
                    let _e2307 = sunward_1;
                    softShadow = (_e2295 * (1f - ((0.42f * _e2298) * smoothstep(0.49f, 0.85f, ((0.68f * _e2303.x) + (0.32f * _e2307.w))))));
                    let _e2315 = lit;
                    let _e2316 = nativeWeight;
                    let _e2317 = relief_2;
                    let _e2319 = billows;
                    let _e2327 = sat((_e2315 + (_e2316 * (_e2317 + (0.24f * (_e2319.z - 0.5f))))));
                    lit = _e2327;
                }
            }
            let _e2328 = highIce;
            let _e2329 = middle_1;
            let _e2330 = mid_2;
            let _e2331 = sat(_e2330);
            particles = mix(_e2328, _e2329, vec3(_e2331));
            let _e2335 = particles;
            let _e2340 = cirrus_1;
            particles = (_e2335 + (vec3<f32>(0.141f, 0.136f, 0.096f) * _e2340));
            let _e2343 = particles;
            let _e2344 = lower;
            let _e2345 = lowCloud;
            let _e2346 = downdraft;
            let _e2348 = sat((_e2345 + _e2346));
            particles = mix(_e2343, _e2344, vec3(_e2348));
            let _e2351 = particles;
            let _e2357 = waterDeck;
            particles = mix(_e2351, vec3<f32>(0.445f, 0.647f, 0.765f), vec3((0.73f * _e2357)));
            let _e2361 = coord_1;
            let _e2362 = secondLight;
            let _e2366 = noise3_((_e2361 + (_e2362 * 0.18f)));
            side_1 = _e2366;
            let _e2368 = particles;
            let _e2373 = secondDay;
            let _e2376 = cells_1;
            let _e2377 = side_1;
            let _e2380 = sat((2.9f * (_e2376 - _e2377)));
            particles = (_e2368 + ((vec3<f32>(1f, 0.31f, 0.1f) * _e2373) * _e2380));
            let _e2386 = lit;
            let _e2390 = forwardScatter;
            let _e2393 = softShadow;
            let _e2397 = lit;
            let _e2403 = cells_1;
            scatter_1 = (((0.105f + (((0.29f + (0.7f * _e2386)) + (0.224f * _e2390)) * _e2393)) + (0.23f * _e2397)) + (0.082f * smoothstep(0.15f, 0.8f, _e2403)));
            let _e2408 = particles;
            let _e2409 = scatter_1;
            let _e2412 = scud;
            let _e2424 = lit;
            particles = (_e2408 * ((_e2409 * (1f + (0.47f * _e2412))) * mix(vec3<f32>(0.601f, 0.713f, 0.84f), vec3(1f), vec3(smoothstep(0.08f, 0.75f, _e2424)))));
            let _e2430 = particles;
            let _e2431 = highIce;
            let _e2434 = particle;
            let _e2440 = lit;
            particles = (_e2430 + (((_e2431 * 0.19f) * exp((-(_e2434) * 3.4f))) * _e2440));
            let _e2443 = detail_1;
            let _e2444 = particle;
            let _e2448 = depth_1;
            if ((_e2443 && (_e2444 > 0.02f)) && (_e2448 < 0.9f)) {
                {
                    let _e2452 = cu_1;
                    let _e2456 = foam;
                    let _e2459 = lobes;
                    let _e2462 = simTime;
                    filament = ((_e2452 * 8f) + vec3<f32>((0.007f * _e2456), (0.043f * _e2459.y), (_e2462 * 0.00093f)));
                    let _e2468 = filament;
                    let _e2469 = foamMip;
                    let _e2472 = len;
                    let _e2477 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e2468, max(_e2469, (smoothstep(92f, 244f, _e2472) * 1.95f)));
                    rim_4 = _e2477.xy;
                    let _e2480 = particles;
                    let _e2483 = rim_4;
                    let _e2490 = rim_4;
                    particles = (_e2480 * ((1f + (0.62f * (_e2483.x - 0.5f))) + (0.31f * (_e2490.y - 0.5f))));
                    let _e2497 = tau;
                    let _e2500 = rim_4;
                    tau = (_e2497 * (0.57f + (0.86f * _e2500.y)));
                }
            }
            let _e2507 = h_8;
            sunlightAtHeight = exp((-(max(0f, (6f - _e2507))) * 0.0196f));
            let _e2517 = day_1;
            let _e2520 = sunlightAtHeight;
            direct_1 = ((0.092f + (0.915f * _e2517)) * _e2520);
            let _e2525 = day_1;
            let _e2529 = sunlightAtHeight;
            let _e2534 = abyss;
            scatteredLight = (((0.092f + (0.147f * _e2525)) * (1f - _e2529)) * (1f - (0.72f * _e2534)));
            let _e2539 = haze_1;
            let _e2542 = particles;
            let _e2543 = particle;
            let _e2546 = sat((_e2543 * 5f));
            let _e2549 = direct_1;
            let _e2550 = scatteredLight;
            source = (mix((_e2539 * 0.67f), _e2542, vec3(_e2546)) * (_e2549 + _e2550));
            let _e2554 = source;
            let _e2557 = wall;
            source = (_e2554 * (1f + (0.52f * _e2557)));
            let _e2562 = scud;
            let _e2565 = foam;
            let _e2571 = lit;
            let _e2577 = particle;
            let _e2578 = sat(_e2577);
            cavity = ((((0.93f * _e2562) + (0.55f * (_e2565 - 0.5f))) + (0.64f * (_e2571 - 0.5f))) - (0.38f * _e2578));
            let _e2582 = source;
            let _e2583 = emitted;
            let _e2589 = cavity;
            source = (_e2582 + (_e2583 * (0.19f + (1.18f * smoothstep(-0.53f, 0.274f, _e2589)))));
            let _e2595 = deep_2;
            let _e2598 = day_1;
            let _e2603 = bars_2;
            localFill = max(_e2595, ((0.48f * (1f - _e2598)) * smoothstep(0.04f, 0.55f, _e2603)));
            let _e2608 = localFill;
            let _e2611 = heat_1;
            let _e2615 = lampCone;
            let _e2617 = len;
            let _e2621 = abyss;
            lampGlow = (((_e2608 * (1f - (0.835f * _e2611))) * _e2615) * exp((-(_e2617) * (0.101f + (0.071f * _e2621)))));
            let _e2628 = source;
            let _e2633 = lampGlow;
            let _e2637 = lit;
            let _e2641 = scud;
            let _e2647 = particle;
            let _e2648 = sat(_e2647);
            let _e2654 = waterDeck;
            source = (_e2628 + ((((vec3<f32>(0.136f, 0.194f, 0.277f) * _e2633) * ((0.445f + (0.942f * _e2637)) + (0.87f * _e2641))) * (0.68f + (0.69f * _e2648))) * (1f + (0.53f * _e2654))));
            let _e2662 = scud;
            let _e2664 = lobes;
            let _e2671 = foam;
            curl_3 = smoothstep(-0.28f, 0.25f, ((_e2662 + (0.37f * (_e2664.y - 0.5f))) + (0.23f * (_e2671 - 0.5f))));
            let _e2678 = source;
            let _e2681 = deep_2;
            let _e2685 = curl_3;
            let _e2692 = len;
            source = (_e2678 * (1f + (((0.53f + (_e2681 * 0.45f)) * (_e2685 - 0.5f)) * (1f - smoothstep(5f, 18f, _e2692)))));
            let _e2698 = source;
            let _e2699 = sky;
            let _e2701 = len;
            source = mix(_e2698, _e2699, vec3((1f - exp((-(_e2701) * 0.00268f)))));
            let _e2709 = flash;
            if (_e2709 > 0.001f) {
                {
                    let _e2712 = bolt;
                    let _e2714 = len;
                    let _e2715 = bolt;
                    let _e2719 = bolt;
                    let _e2725 = sq(((_e2714 - _e2715.z) / (9f + (_e2719.z * 0.65f))));
                    glow_1 = (_e2712.y * exp(-(_e2725)));
                    let _e2730 = source;
                    let _e2731 = cold_1;
                    let _e2732 = flash;
                    let _e2735 = glow_1;
                    let _e2742 = lit;
                    let _e2746 = mass;
                    let _e2750 = scud;
                    source = (_e2730 + (((_e2731 * _e2732) * (0.061f + (_e2735 * 1.08f))) * (((0.22f + (0.89f * _e2742)) + (0.31f * _e2746)) + (0.46f * _e2750))));
                }
            }
            let _e2756 = depth_1;
            let _e2759 = tau;
            weight_2 = ((1f - _e2756) * (1f - exp(-(_e2759))));
            let _e2765 = depth_1;
            let _e2766 = weight_2;
            depth_1 = (_e2765 + _e2766);
            let _e2768 = scattered;
            let _e2769 = weight_2;
            let _e2770 = source;
            scattered = (_e2768 + (_e2769 * _e2770));
            let _e2773 = len;
            let _e2774 = strikeDepth_1;
            if (_e2773 < _e2774) {
                let _e2776 = depth_1;
                obscured = _e2776;
            }
        }
        continuing {
            let _e1368 = i_4;
            i_4 = (_e1368 + 1i);
        }
    }
    let _e2777 = sky;
    let _e2779 = depth_1;
    let _e2782 = scattered;
    let _e2784 = columnResponse(((_e2777 * (1f - _e2779)) + _e2782));
    result_1 = _e2784;
    let _e2786 = flash;
    if (_e2786 > 0.001f) {
        {
            let _e2791 = obscured;
            through = pow(max(0f, (1f - _e2791)), 0.416f);
            let _e2797 = result_1;
            let _e2798 = flash;
            let _e2803 = bolt;
            let _e2806 = through;
            let _e2808 = cold_1;
            let _e2811 = bolt;
            let _e2814 = through;
            result_1 = (_e2797 + (_e2798 * (((vec3<f32>(0.862f, 0.926f, 1f) * _e2803.x) * _e2806) + (_e2808 * (0.029f + ((0.153f * _e2811.y) * _e2814))))));
        }
    }
    let _e2821 = distant_1;
    let _e2822 = result_1;
    let _e2823 = sky;
    let _e2824 = columnResponse(_e2823);
    let _e2827 = start;
    let _e2831 = entry;
    return mix(_e2821, mix(_e2822, _e2824, vec3(smoothstep(351f, 604f, _e2827))), vec3(_e2831));
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var dir_10: vec3<f32>;
    var q_11: f32;
    var a_24: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit_2: bool;
    var gas: bool;
    var stretch_2: f32;
    var local_52: f32;
    var depth_2: f32;
    var local_53: f32;
    var top_2: f32;
    var inside: bool;
    var local_54: f32;
    var closest_2: f32;
    var limbHeight: f32;
    var local_55: f32;
    var dist_12: f32;
    var local_56: vec3<f32>;
    var p_50: vec3<f32>;
    var n_12: vec3<f32>;
    var mu_14: f32;
    var shadowPoint: vec3<f32>;
    var uv_42: vec2<f32>;
    var col_4: vec3<f32> = vec3(0f);
    var alpha_1: f32 = 1f;
    var gasDepth: f32;
    var sun_2: f32;
    var grazing: f32;
    var blue: vec3<f32>;
    var twilight_1: f32;
    var local_57: vec3<f32>;
    var local_58: f32;
    var t_14: f32;
    var day_2: f32;
    var extinction_1: f32;
    var veiled: f32;

    let _e157 = vRay_1;
    clipStars(normalize(_e157));
    let _e159 = vRay_1;
    let _e161 = modelSpace(normalize(_e159));
    rd_2 = _e161;
    let _e163 = rd_2;
    let _e165 = flatten;
    dir_10 = (_e163 * vec3<f32>(1f, _e165, 1f));
    let _e170 = eye_3;
    let _e171 = dir_10;
    q_11 = dot(_e170, _e171);
    let _e174 = dir_10;
    let _e175 = dir_10;
    a_24 = dot(_e174, _e175);
    let _e181 = q_11;
    let _e182 = q_11;
    let _e184 = a_24;
    let _e185 = c_3;
    disc_1 = ((_e181 * _e182) - (_e184 * _e185));
    let _e189 = c_3;
    if (_e189 > 1f) {
        {
            let _e192 = moment;
            let _e193 = vScreen_1;
            let _e199 = vRay_1;
            angular = ((_e192 * vec3<f32>(_e193.x, _e193.y, 1f)) / vec3(length(_e199)));
            let _e203 = a_24;
            let _e204 = angular;
            let _e205 = angular;
            disc_1 = (_e203 - dot(_e204, _e205));
        }
    }
    let _e208 = disc_1;
    let _e211 = q_11;
    let _e215 = c_3;
    hit_2 = (((_e208 >= 0f) && (_e211 < 0f)) && (_e215 >= 0f));
    let _e220 = body;
    let _e223 = body;
    let _e227 = body;
    gas = ((((_e220 == 0i) || (_e223 == 2i)) || (_e227 == 7i)) || false);
    let _e237 = giantScale;
    stretch_2 = max(0.1f, _e237);
    let _e240 = body;
    if (_e240 == 0i) {
        local_52 = 8500f;
    } else {
        let _e245 = stretch_2;
        local_52 = (26400f * _e245);
    }
    let _e248 = local_52;
    depth_2 = _e248;
    let _e250 = body;
    if (_e250 == 0i) {
        local_53 = 106000f;
    } else {
        let _e255 = stretch_2;
        local_53 = (365000f * _e255);
    }
    let _e258 = local_53;
    top_2 = _e258;
    let _e260 = gas;
    let _e261 = altitude;
    let _e262 = top_2;
    inside = (_e260 && (_e261 < _e262));
    let _e266 = hit_2;
    let _e268 = gas;
    if (!(_e266) && !(_e268)) {
        discard;
    }
    let _e272 = q_11;
    if (_e272 < 0f) {
        let _e276 = disc_1;
        let _e277 = a_24;
        local_54 = (1f - (_e276 / _e277));
    } else {
        let _e280 = c_3;
        local_54 = (_e280 + 1f);
    }
    let _e284 = local_54;
    closest_2 = sqrt(max(0f, _e284));
    let _e289 = closest_2;
    let _e292 = radius;
    limbHeight = max(0f, ((_e289 - 1f) * _e292));
    let _e296 = hit_2;
    let _e298 = limbHeight;
    let _e299 = top_2;
    if (!(_e296) && (_e298 > _e299)) {
        {
            discard;
        }
    }
    let _e302 = hit_2;
    if _e302 {
        let _e303 = c_3;
        let _e304 = q_11;
        let _e307 = disc_1;
        local_55 = (_e303 / (-(_e304) + sqrt(max(0f, _e307))));
    } else {
        let _e313 = q_11;
        let _e315 = a_24;
        local_55 = max(0f, (-(_e313) / _e315));
    }
    let _e319 = local_55;
    dist_12 = _e319;
    let _e321 = c_3;
    let _e324 = q_11;
    if ((_e321 > 1f) && (_e324 < 0f)) {
        let _e328 = dir_10;
        let _e329 = angular;
        let _e332 = disc_1;
        let _e335 = dir_10;
        let _e338 = a_24;
        local_56 = ((cross(_e328, _e329) - (sqrt(max(0f, _e332)) * _e335)) / vec3(_e338));
    } else {
        let _e341 = eye_3;
        let _e342 = dist_12;
        let _e343 = dir_10;
        local_56 = (_e341 + (_e342 * _e343));
    }
    let _e347 = local_56;
    p_50 = _e347;
    let _e349 = c_3;
    if (_e349 < 0f) {
        let _e352 = eye_3;
        p_50 = _e352;
    }
    let _e353 = p_50;
    let _e355 = flatten;
    n_12 = normalize((_e353 * vec3<f32>(1f, _e355, 1f)));
    let _e361 = n_12;
    let _e362 = light;
    mu_14 = dot(_e361, _e362);
    let _e365 = p_50;
    shadowPoint = _e365;
    let _e367 = eye_3;
    let _e368 = p_50;
    let _e371 = altitude;
    let _e372 = stretch_2;
    shadowPoint = mix(_e367, _e368, vec3(smoothstep(9000f, 105000f, (_e371 / _e372))));
    let _e378 = shadowPoint;
    let _e380 = flatten;
    shadowPoint.y = (_e378.y / _e380);
    let _e382 = shadowPoint;
    let _e383 = illumination(_e382);
    sunlit = _e383;
    let _e384 = p_50;
    let _e386 = uvmap(normalize(_e384));
    uv_42 = _e386;
    let _e393 = hit_2;
    if _e393 {
        {
            let _e394 = rd_2;
            let _e395 = p_50;
            let _e396 = n_12;
            let _e397 = uv_42;
            let _e398 = dist_12;
            let _e399 = mu_14;
            let _e400 = otherPlanet(_e394, _e395, _e396, _e397, _e398, _e399);
            col_4 = _e400;
        }
    } else {
        {
            let _e401 = limbHeight;
            let _e402 = depth_2;
            gasDepth = (_e401 / _e402);
            let _e408 = mu_14;
            let _e410 = sunlit;
            sun_2 = (smoothstep(-0.23f, 0.14f, _e408) * _e410);
            let _e416 = gasDepth;
            grazing = (1f - exp((-5.4f * exp((-(_e416) * 0.83f)))));
            let _e433 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e433) * 0.34f))));
            let _e441 = blue;
            let _e446 = gasDepth;
            blue = (_e441 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e446) * 0.84f))));
            let _e456 = mu_14;
            twilight_1 = (1f - smoothstep(0.035f, 0.22f, abs((_e456 + 0.086f))));
            let _e463 = blue;
            let _e468 = twilight_1;
            let _e470 = gasDepth;
            blue = (_e463 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e468) * exp((-(_e470) * 0.48f))));
            let _e477 = body;
            if (_e477 == 2i) {
                let _e480 = gasRim();
                let _e483 = gasDepth;
                local_57 = (_e480 * (0.43f + (0.58f * exp((-(_e483) * 0.82f)))));
            } else {
                let _e491 = blue;
                local_57 = _e491;
            }
            let _e493 = local_57;
            let _e496 = sun_2;
            col_4 = (_e493 * (0.072f + (0.92f * _e496)));
            let _e500 = body;
            if (_e500 == 7i) {
                let _e511 = gasDepth;
                let _e520 = sun_2;
                col_4 = (mix(vec3<f32>(0.23f, 0.72f, 0.92f), vec3<f32>(0.99f, 0.74f, 0.34f), vec3(exp((-(_e511) * 0.88f)))) * (0.2f + (0.8f * _e520)));
            }
            let _e524 = grazing;
            let _e527 = sun_2;
            alpha_1 = (_e524 * (0.5f + (0.5f * _e527)));
            let _e531 = q_11;
            if (_e531 > 0f) {
                let _e534 = alpha_1;
                let _e537 = top_2;
                let _e538 = altitude;
                alpha_1 = (_e534 * (1f - smoothstep(0f, _e537, _e538)));
            }
        }
    }
    let _e542 = inside;
    if _e542 {
        {
            let _e543 = body;
            if (_e543 == 0i) {
                let _e549 = altitude;
                local_58 = (1f - smoothstep(20000f, 98000f, _e549));
            } else {
                let _e555 = altitude;
                let _e556 = stretch_2;
                local_58 = (1f - smoothstep(28000f, 170000f, (_e555 / _e556)));
            }
            let _e561 = local_58;
            t_14 = _e561;
            let _e563 = hit_2;
            if !(_e563) {
                let _e565 = alpha_1;
                let _e567 = t_14;
                alpha_1 = mix(_e565, 1f, _e567);
            }
            let _e569 = t_14;
            let _e572 = altitude;
            if ((_e569 > 0.001f) || (_e572 < 60000f)) {
                let _e576 = rd_2;
                let _e577 = col_4;
                let _e578 = hit_2;
                let _e579 = dist_12;
                let _e580 = giantSky(_e576, _e577, _e578, _e579);
                col_4 = _e580;
            }
            let _e581 = hit_2;
            let _e583 = altitude;
            if (!(_e581) && (_e583 > 0f)) {
                {
                    let _e587 = sunlit;
                    let _e591 = eye_3;
                    let _e593 = light;
                    day_2 = (_e587 * smoothstep(-0.21f, 0.18f, dot(normalize(_e591), _e593)));
                    let _e600 = day_2;
                    let _e606 = altitude;
                    let _e607 = stretch_2;
                    extinction_1 = ((0.66f + (0.31f * _e600)) * (1f - smoothstep(122000f, 290000f, (_e606 / _e607))));
                    let _e613 = alpha_1;
                    let _e615 = extinction_1;
                    veiled = mix(_e613, 1f, _e615);
                    let _e618 = col_4;
                    let _e619 = alpha_1;
                    let _e621 = veiled;
                    col_4 = (_e618 * (_e619 / max(0.00001f, _e621)));
                    let _e625 = veiled;
                    alpha_1 = _e625;
                }
            }
        }
    }
    let _e626 = col_4;
    let _e627 = exposure;
    col_4 = (_e626 * _e627);
    let _e629 = col_4;
    let _e630 = pv_fragCoord;
    let _e632 = hash(_e630.xy);
    col_4 = (_e629 + vec3(((_e632 - 0.5f) / 256f)));
    let _e639 = col_4;
    let _e644 = clamp(_e639, vec3(0f), vec3(1f));
    let _e645 = alpha_1;
    pv_fragColor = vec4<f32>(_e644.x, _e644.y, _e644.z, _e645);
    return;
}

fn main_1() {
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
    c_3 = _e189.pv_c;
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
    body = _e255.pv_body;
    let _e257 = pv_uniforms;
    detail_1 = (_e257.pv_detail != 0u);
    let _e261 = pv_uniforms;
    weatherTime = _e261.pv_weatherTime;
    let _e263 = pv_uniforms;
    giantScale = _e263.pv_giantScale;
    let _e265 = pv_uniforms;
    mwStorm = _e265.pv_mwStorm;
    let _e267 = pv_uniforms;
    secondLight = _e267.pv_secondLight;
    let _e269 = pv_uniforms;
    suns = _e269.pv_suns;
    let _e271 = pv_uniforms;
    storm = _e271.pv_storm;
    let _e273 = pv_uniforms;
    airTemperature = _e273.pv_airTemperature;
    let _e275 = pv_uniforms;
    windPhase = _e275.pv_windPhase;
    let _e277 = pv_uniforms;
    airSweep = _e277.pv_airSweep;
    let _e279 = pv_uniforms;
    gpuViewportSize = _e279.pv_gpuViewportSize;
    let _e282 = gl_FragCoord_1;
    let _e284 = gpuViewportSize;
    let _e286 = gl_FragCoord_1;
    let _e289 = gl_FragCoord_1;
    let _e290 = _e289.zw;
    pv_fragCoord = vec4<f32>(_e282.x, (_e284.y - _e286.y), _e290.x, _e290.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e232 = pv_fragColor;
    return FragmentOutput(_e232);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`body`,type:`int`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`int`},{name:`detail`,type:`bool`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:504,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`secondLight`,type:`vec3`,count:1,array:!1,offset:528,stride:12,columns:1,rows:3,kind:`float`},{name:`suns`,type:`vec2`,count:1,array:!1,offset:544,stride:8,columns:1,rows:2,kind:`float`},{name:`storm`,type:`float`,count:1,array:!1,offset:552,stride:4,columns:1,rows:1,kind:`float`},{name:`airTemperature`,type:`float`,count:1,array:!1,offset:556,stride:4,columns:1,rows:1,kind:`float`},{name:`windPhase`,type:`float`,count:1,array:!1,offset:560,stride:4,columns:1,rows:1,kind:`float`},{name:`airSweep`,type:`float`,count:1,array:!1,offset:564,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:568,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:576,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`droplets`,type:`sampler3D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`rayOffsets`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeCloudVolume`,type:`sampler3D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:19,samplerBinding:20,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};