var e={label:`giant-air-rings`,vertex:`struct PeriluneUniforms {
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
    pv_storm: f32,
    pv_airTemperature: f32,
    pv_windPhase: f32,
    pv_airSweep: f32,
    pv_ringLimits: vec2<f32>,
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

    let _e95 = position_1;
    let _e97 = uClip;
    let _e100 = uClip;
    p = ((_e95.xy * _e97.zw) + _e100.xy);
    let _e104 = p;
    vScreen = _e104;
    let _e105 = uLook;
    let _e106 = uRight;
    let _e107 = p;
    let _e110 = uSize;
    let _e114 = uUp;
    let _e115 = p;
    let _e118 = uSize;
    vRay = ((_e105 + ((_e106 * _e107.x) * _e110.x)) + ((_e114 * _e115.y) * _e118.y));
    let _e123 = p;
    gl_Position = vec4<f32>(_e123.x, _e123.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e96 = pv_uniforms;
    uRight = _e96.pv_uRight;
    let _e98 = pv_uniforms;
    uUp = _e98.pv_uUp;
    let _e100 = pv_uniforms;
    uLook = _e100.pv_uLook;
    let _e102 = pv_uniforms;
    uSize = _e102.pv_uSize;
    let _e104 = pv_uniforms;
    uClip = _e104.pv_uClip;
    pv_main();
    let _e107 = gl_Position;
    let _e109 = gl_Position;
    gl_Position.z = ((_e107.z + _e109.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e106 = vRay;
    let _e108 = vScreen;
    let _e110 = gl_Position;
    return VertexOutput(_e106, _e108, _e110);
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
    pv_storm: f32,
    pv_airTemperature: f32,
    pv_windPhase: f32,
    pv_airSweep: f32,
    pv_ringLimits: vec2<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const body: i32 = 2i;
const PI: f32 = 3.1415927f;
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
var<private> tint_1: vec3<f32>;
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
var<private> storm: f32;
var<private> airTemperature: f32;
var<private> windPhase: f32;
var<private> airSweep: f32;
var<private> ringLimits: vec2<f32>;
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
var pv_ringProfile_texture: texture_2d<f32>;
@group(0) @binding(22)
var pv_ringProfile_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> sunlit: f32;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e153 = value_1;
    let _e154 = dpdy(_e153);
    return -(_e154);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e153 = value_3;
    let _e154 = dpdy(_e153);
    return -(_e154);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e153 = value_5;
    let _e154 = dpdy(_e153);
    return -(_e154);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e153 = value_7;
    let _e154 = dpdy(_e153);
    return -(_e154);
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
    let _e160 = r_1;
    let _e161 = r_1;
    let _e163 = along_1;
    let _e164 = along_1;
    closest = sqrt(max(0f, ((_e160 * _e161) - (_e163 * _e164))));
    let _e172 = along_1;
    q = (abs(_e172) * 20.2202f);
    let _e177 = along_1;
    if (_e177 >= 0f) {
        {
            let _e180 = unit;
            let _e182 = r_1;
            let _e187 = invH;
            let _e192 = q;
            let _e195 = q;
            let _e198 = q;
            let _e207 = along_1;
            let _e208 = along_1;
            let _e210 = r_1;
            let _e211 = r_1;
            return (((_e180 * exp((-(max(0f, (_e182 - 1f))) * _e187))) / (1f + (_e192 * (1.12838f + ((0.64f * _e195) / (1f + _e198)))))) * sqrt(max(0f, (1f - ((_e207 * _e208) / (_e210 * _e211))))));
        }
    }
    let _e218 = closest;
    if (_e218 > 1.015f) {
        return 0f;
    }
    let _e223 = q;
    let _e226 = q;
    let _e228 = q;
    incoming = tanh(min(10f, (_e223 * (1.12838f + ((0.086f * _e226) * _e228)))));
    let _e235 = unit;
    let _e237 = incoming;
    let _e241 = closest;
    let _e246 = invH;
    return ((_e235 * (1f + _e237)) * exp((-(max(0f, (_e241 - 1f))) * _e246)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e155 = lamp_1;
    let _e159 = ray_1;
    let _e160 = lamp_1;
    let _e166 = ray_1;
    let _e167 = lamp_1;
    let _e171 = lamp_1;
    return (((_e155.w > 0f) && (dot(_e159, _e160.xyz) > 0f)) && (length(cross(_e166, _e167.xyz)) < _e171.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e153 = ray_3;
    let _e154 = foregroundA;
    let _e155 = eclipsed(_e153, _e154);
    let _e156 = ray_3;
    let _e157 = foregroundB;
    let _e158 = eclipsed(_e156, _e157);
    if (_e155 || _e158) {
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
    let _e157 = uv_7;
    let _e160 = uv_7;
    let _e167 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e157.x), clamp(_e160.y, 0f, 1f)), 0f);
    field = _e167;
    let _e170 = field;
    let _e176 = field;
    return (((2f * _e170.xyz) - vec3(1f)) * _e176.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e161 = density_1;
    let _e166 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e161) * (1f - smoothstep(0.76f, 1f, _e166)));
    let _e171 = density_1;
    let _e173 = tracer_1;
    let _e175 = edge;
    let _e178 = sat((_e171 + ((0.24f * _e173) * _e175)));
    return _e178;
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e157 = a_7;
    c = cos(_e157);
    let _e160 = a_7;
    s_2 = sin(_e160);
    let _e163 = c;
    let _e164 = s_2;
    let _e165 = s_2;
    let _e167 = c;
    return mat2x2<f32>(vec2<f32>(_e163, _e164), vec2<f32>(-(_e165), _e167));
}

fn stormOffset(uv_8: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_9 = uv_8;
    center_1 = center;
    axes_1 = axes;
    let _e161 = uv_9;
    let _e162 = center_1;
    p_10 = (_e161 - _e162);
    let _e166 = p_10;
    let _e168 = p_10;
    p_10.x = (_e166.x - round(_e168.x));
    let _e172 = p_10;
    let _e173 = axes_1;
    return (_e172 / _e173);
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
    let _e163 = uv_11;
    let _e164 = origin_1;
    let _e165 = axes_3;
    let _e166 = stormOffset(_e163, _e164, _e165);
    p_11 = _e166;
    let _e168 = p_11;
    r_5 = length(_e168);
    let _e171 = phase_1;
    let _e172 = turn(_e171);
    let _e173 = p_11;
    core = (_e172 * _e173);
    let _e176 = phase_1;
    let _e180 = phase_1;
    let _e183 = r_5;
    let _e191 = turn(((sin(_e176) * 0.31f) + (sin(((_e180 * 2f) + (_e183 * 7f))) * 0.076f)));
    let _e192 = p_11;
    rim = (_e191 * _e192);
    let _e195 = rim;
    let _e196 = core;
    let _e200 = r_5;
    diff = mix(_e195, _e196, vec2((1f - smoothstep(0.46f, 1.03f, _e200))));
    let _e206 = uv_11;
    let _e207 = diff;
    let _e208 = p_11;
    let _e210 = axes_3;
    let _e215 = r_5;
    let _e216 = r_5;
    return (_e206 + (((_e207 - _e208) * _e210) * (1f - smoothstep(0.24f, 1.15f, (_e215 * _e216)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e158 = t_1;
    a_8 = (fract((_e158 + 0.5f)) - 0.5f);
    let _e167 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e167));
    let _e170 = a_8;
    let _e171 = t_1;
    return vec2<f32>(_e170, (fract(_e171) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e160 = u_1;
    let _e166 = u_1;
    return vec2<f32>(cos((6.2831855f * _e160)), sin((6.2831855f * _e166)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e157 = lat_1;
    x_3 = abs(_e157);
    let _e163 = lat_1;
    west = (-9f - (5f * cos((_e163 * 13f))));
    let _e171 = x_3;
    let _e176 = sq(((_e171 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e176)));
    let _e183 = x_3;
    let _e188 = sq(((_e183 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e188)));
    let _e193 = west;
    let _e194 = east;
    let _e196 = polar;
    return ((_e193 + _e194) + _e196);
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
    let _e159 = uv_13;
    phi = (PI * (_e159.y - 0.5f));
    let _e165 = weatherTime;
    t_2 = (_e165 / dayLength);
    let _e169 = phi;
    cosLat = max(0.22f, cos(_e169));
    let _e173 = phi;
    let _e174 = earthJet(_e173);
    zonal = _e174;
    let _e176 = uv_13;
    let _e178 = parallelCircle(_e176.x);
    unit_1 = _e178;
    let _e180 = unit_1;
    let _e183 = phi;
    let _e186 = t_2;
    let _e192 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e180 * 0.024f) + vec2<f32>((_e183 * 0.093f), (_e186 * 0.002f))), 0f);
    eddy = (_e192.yz - vec2(0.5f));
    let _e198 = phi;
    let _e201 = unit_1;
    let _e206 = t_2;
    wave = sin((((_e198 * 16f) + (_e201.y * 4f)) + (_e206 * 0.81f)));
    let _e212 = zonal;
    let _e213 = eddy;
    let _e220 = cosLat;
    let _e223 = wave;
    let _e225 = eddy;
    wind = vec2<f32>((((_e212 + (_e213.x * 12f)) * 0.002156f) / _e220), (((0.57f * _e223) + _e225.y) * 0.019f));
    let _e232 = uv_13;
    let _e233 = wind;
    let _e234 = age_1;
    q_1 = (_e232 - (_e233 * _e234));
    let _e238 = q_1;
    let _e240 = t_2;
    let _e243 = phi;
    let _e250 = t_2;
    let _e253 = unit_1;
    q_1 = (_e238 + vec2<f32>((0.00067f * cos(((_e240 * 5.2f) + (_e243 * 14f)))), (0.0012f * sin(((_e250 * 4.6f) + (_e253.x * 13f))))));
    let _e262 = q_1;
    let _e269 = t_2;
    let _e273 = vortex(_e262, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e269) * 1.94f));
    q_1 = _e273;
    let _e274 = q_1;
    let _e281 = t_2;
    let _e285 = vortex(_e274, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e281) * 2.83f));
    q_1 = _e285;
    let _e286 = q_1;
    let _e293 = t_2;
    let _e296 = vortex(_e286, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e293 * 2.22f));
    q_1 = _e296;
    let _e297 = q_1;
    return _e297;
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
    let _e159 = uv_15;
    phi_1 = (PI * (_e159.y - 0.5f));
    let _e165 = uv_15;
    let _e167 = parallelCircle(_e165.x);
    unit_2 = _e167;
    let _e170 = phi_1;
    let _e173 = unit_2;
    let _e178 = unit_2;
    let _e182 = weatherTime;
    wave_1 = sin(((((21f * _e170) + (3.3f * _e173.y)) + (7.7f * _e178.x)) + (_e182 * 0.000035f)));
    let _e188 = phi_1;
    let _e189 = earthJet(_e188);
    jet = _e189;
    let _e191 = jet;
    let _e201 = jet;
    jump = ((clamp((_e191 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e201));
    let _e205 = uv_15;
    let _e206 = jet;
    let _e207 = jump;
    let _e212 = phi_1;
    let _e217 = wave_1;
    let _e220 = age_3;
    let _e224 = wave_1;
    return ((_e205 - (vec2<f32>((((_e206 + _e207) * 0.002156f) / max(0.24f, cos(_e212))), (0.009f * _e217)) * _e220)) + vec2<f32>((0.0038f * _e224), 0.0015f));
}

fn cycloneOffset(uv_16: vec2<f32>) -> vec3<f32> {
    var uv_17: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_17 = uv_16;
    let _e159 = uv_17;
    let _e163 = uv_17;
    let _e168 = uv_17;
    let _e173 = uv_17;
    if ((((_e159.x > 0.62f) && (_e163.x < 0.717f)) && (_e168.y > 0.54f)) && (_e173.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e181 = uv_17;
        let _e185 = uv_17;
        let _e190 = uv_17;
        let _e195 = uv_17;
        if ((((_e181.x > 0.31f) && (_e185.x < 0.391f)) && (_e190.y > 0.551f)) && (_e195.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e203 = uv_17;
            let _e207 = uv_17;
            let _e212 = uv_17;
            let _e217 = uv_17;
            if ((((_e203.x > 0.834f) && (_e207.x < 0.952f)) && (_e212.y > 0.532f)) && (_e217.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e225 = uv_17;
                let _e229 = uv_17;
                let _e234 = uv_17;
                let _e239 = uv_17;
                if ((((_e225.x > 0.68f) && (_e229.x < 0.78f)) && (_e234.y > 0.361f)) && (_e239.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e249 = weatherTime;
    t_3 = (_e249 / dayLength);
    let _e255 = t_3;
    let _e261 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e255))), (0.0032f * sin((1.58f * _e261))));
    let _e268 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e268.y - 0.5f)))), 20015f) / vec2(438f));
    let _e281 = uv_17;
    let _e282 = origin_2;
    let _e284 = movement;
    let _e286 = scale_4;
    let _e287 = (((_e281 - _e282) - _e284) * _e286);
    let _e288 = origin_2;
    if (_e288.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e296 = local_3;
    return vec3<f32>(_e287.x, _e287.y, _e296);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e160 = p_13;
    let _e168 = mip_1;
    let _e169 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e160 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e168);
    return (_e169.xy - vec2(0.5f));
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
    let _e160 = local_5;
    let _e162 = local_5;
    let _e164 = local_5;
    u_2 = vec2<f32>(_e160.x, (_e162.y * _e164.z));
    let _e169 = u_2;
    r_6 = length(_e169);
    let _e172 = r_6;
    if (_e172 > 1.16f) {
        return vec4(0f);
    }
    let _e177 = weatherTime;
    t_4 = (_e177 / dayLength);
    let _e180 = u_2;
    let _e182 = u_2;
    theta = atan2(_e180.y, (_e182.x + 0.0000001f));
    let _e190 = t_4;
    let _e193 = r_6;
    let _e199 = turn(((-5.4f * _e190) + (1.61f * log((_e193 + 0.056f)))));
    let _e200 = u_2;
    a_9 = (_e199 * _e200);
    let _e204 = t_4;
    let _e209 = weatherAge((_e204 / 0.016f), (&mixing));
    age_4 = (_e209 * 0.016f);
    let _e215 = r_6;
    let _e216 = r_6;
    spin = (73f / (1f + ((_e215 * _e216) * 69f)));
    let _e223 = age_4;
    let _e226 = spin;
    let _e228 = turn((-(_e223.x) * _e226));
    let _e229 = a_9;
    b_1 = (_e228 * _e229);
    let _e232 = age_4;
    let _e235 = spin;
    let _e237 = turn((-(_e232.y) * _e235));
    let _e238 = a_9;
    c_1 = (_e237 * _e238);
    let _e243 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e243) * 0.027f)));
    let _e250 = a_9;
    let _e253 = mip_2;
    let _e254 = cycloneTexture((_e250 * 6.4f), _e253);
    outer = _e254;
    let _e258 = t_4;
    let _e260 = turn((-3.9f * _e258));
    let _e261 = u_2;
    let _e265 = mip_2;
    let _e266 = cycloneTexture(((_e260 * _e261) * 9f), _e265);
    squall = _e266;
    let _e269 = b_1;
    let _e272 = outer;
    let _e275 = mip_2;
    let _e276 = cycloneTexture(((17f * _e269) + (0.91f * _e272)), _e275);
    let _e278 = c_1;
    let _e281 = outer;
    let _e284 = mip_2;
    let _e285 = cycloneTexture(((17f * _e278) + (0.91f * _e281)), _e284);
    let _e286 = mixing;
    tower = mix(_e276, _e285, vec2(_e286));
    let _e290 = b_1;
    let _e293 = tower;
    let _e297 = mip_2;
    let _e298 = cycloneTexture(((_e290 * 53f) + (_e293 * 2f)), _e297);
    let _e299 = c_1;
    let _e302 = tower;
    let _e306 = mip_2;
    let _e307 = cycloneTexture(((_e299 * 53f) + (_e302 * 2f)), _e306);
    let _e308 = mixing;
    lobe = mix(_e298, _e307, vec2(_e308));
    let _e313 = a_9;
    let _e316 = lobe;
    let _e320 = tower;
    let _e323 = mip_2;
    let _e326 = cycloneTexture((((142f * _e313) + (2.6f * _e316)) + (2.1f * _e320)), (_e323 + 0.07f));
    fine = _e326;
    let _e330 = footprintKm_1;
    if (_e330 < 6f) {
        {
            let _e334 = a_9;
            let _e337 = lobe;
            let _e341 = fine;
            let _e345 = footprintKm_1;
            let _e353 = cycloneTexture((((461f * _e334) + (1.79f * _e337)) + (1.35f * _e341)), clamp(log2((max(0.001f, _e345) * 0.89f)), 0f, 3f));
            cu = _e353;
            let _e355 = cu;
            let _e359 = cu;
            let _e367 = footprintKm_1;
            curl = (((_e355.x * 0.29f) + (_e359.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e367)));
            let _e371 = footprintKm_1;
            if (_e371 < 1.6f) {
                {
                    let _e375 = cu;
                    let _e378 = fine;
                    detailOffset = ((1.63f * _e375) + (1.17f * _e378));
                    let _e383 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e383) * 1.72f)), 0f, 2f);
                    let _e393 = b_1;
                    let _e395 = detailOffset;
                    let _e397 = tuftMip;
                    let _e398 = cycloneTexture(((1216f * _e393) + _e395), _e397);
                    let _e400 = c_1;
                    let _e402 = detailOffset;
                    let _e404 = tuftMip;
                    let _e405 = cycloneTexture(((1216f * _e400) + _e402), _e404);
                    let _e406 = mixing;
                    tuft = mix(_e398, _e405, vec2(_e406));
                    let _e410 = curl;
                    let _e411 = tuft;
                    let _e418 = footprintKm_1;
                    curl = (_e410 + ((_e411.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e418))));
                }
            }
        }
    }
    let _e424 = outer;
    let _e428 = tower;
    let _e433 = lobe;
    let _e438 = fine;
    billow = ((((0.54f * _e424.x) + (0.42f * _e428.y)) + (0.29f * _e433.x)) + (0.17f * _e438.x));
    let _e444 = tower;
    let _e448 = lobe;
    let _e453 = fine;
    cell = (((0.43f * _e444.x) + (0.43f * _e448.y)) + (0.28f * _e453.y));
    let _e458 = r_6;
    let _e461 = outer;
    let _e466 = tower;
    let _e471 = squall;
    let _e477 = lobe;
    stormRadius = ((_e458 * (((1f + (0.14f * _e461.y)) + (0.13f * _e466.x)) + (0.23f * _e471.x))) + (0.014f * _e477.x));
    let _e482 = theta;
    let _e484 = t_4;
    let _e488 = r_6;
    let _e495 = outer;
    let _e500 = tower;
    phase_2 = ((((_e482 - (5.4f * _e484)) + (1.91f * log((_e488 + 0.054f)))) + (0.69f * _e495.x)) + (0.25f * _e500.x));
    let _e506 = phase_2;
    let _e514 = phase_2;
    let _e517 = r_6;
    let _e525 = phase_2;
    bands = (((0.52f * sin(((_e506 * 3f) + 1.48f))) + (0.28f * sin(((_e514 * 5f) + (_e517 * 7f))))) + (0.18f * sin(((_e525 * 7f) + 0.4f))));
    let _e534 = bands;
    let _e537 = billow;
    let _e541 = squall;
    spiral = (((_e534 * 0.154f) + (_e537 * 0.63f)) + (_e541.y * 0.16f));
    let _e547 = stormRadius;
    let _e552 = sq(((_e547 - 0.084f) / 0.047f));
    eyewall = exp(-(_e552));
    let _e559 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e559)) * 0.53f);
    let _e566 = central;
    let _e568 = spiral;
    let _e571 = eyewall;
    let _e575 = curl;
    density_2 = ((((0.31f + _e566) + _e568) + (0.39f * _e571)) + (0.39f * _e575));
    let _e581 = density_2;
    let _e583 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e581 - (0.21f * _e583)));
    let _e590 = stormRadius;
    let _e593 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e590 + (0.21f * min(0.32f, (_e593 / cycloneKm)))));
    let _e603 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e603));
    let _e609 = cell;
    let _e613 = billow;
    let _e617 = eyewall;
    let _e621 = spiral;
    let _e624 = curl;
    let _e627 = squall;
    shade = ((((((0.37f + (0.47f * _e609)) + (0.29f * _e613)) + (0.075f * _e617)) + (0.11f * _e621)) + _e624) + (0.21f * _e627.x));
    let _e632 = weight;
    let _e633 = cloud;
    let _e634 = eye;
    let _e636 = shade;
    let _e637 = sat(_e636);
    let _e638 = eyewall;
    let _e639 = eye;
    return vec4<f32>(_e632, (_e633 * _e634), _e637, (_e638 * _e639));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e158 = lat_3;
    a_10 = abs(_e158);
    let _e161 = giantType;
    if (_e161 == 0i) {
        {
            let _e165 = a_10;
            let _e168 = sq((_e165 / 0.164f));
            let _e173 = a_10;
            let _e178 = sq(((_e173 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e168))) + (48f * exp(-(_e178))));
            let _e186 = a_10;
            let _e191 = sq(((_e186 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e191)));
            let _e197 = a_10;
            let _e205 = lat_3;
            temperate = ((58f * sin(((_e197 * 35f) - 1.4f))) + (27f * sin(((_e205 * 63f) + 0.5f))));
            let _e214 = direct;
            let _e215 = west_1;
            let _e217 = temperate;
            let _e220 = a_10;
            return ((_e214 + _e215) + (_e217 * smoothstep(0.25f, 0.55f, _e220)));
        }
    }
    let _e224 = giantType;
    if (_e224 == 1i) {
        let _e228 = a_10;
        let _e231 = sq((_e228 / 0.31f));
        let _e236 = lat_3;
        let _e243 = lat_3;
        return (((408f * exp(-(_e231))) + (73f * cos((_e236 * 26f)))) + (34f * sin((_e243 * 55f))));
    }
    let _e249 = giantType;
    if (_e249 == 2i) {
        let _e257 = a_10;
        let _e263 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e257))) + (21f * sin((18f * _e263))));
    }
    let _e268 = giantType;
    if (_e268 == 3i) {
        let _e276 = a_10;
        let _e282 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e276))) + (81f * sin((14f * _e282))));
    }
    let _e287 = giantType;
    if (_e287 == 4i) {
        let _e291 = a_10;
        let _e294 = sq((_e291 / 0.61f));
        let _e300 = lat_3;
        return ((2850f * exp(-(_e294))) + (361f * cos((11f * _e300))));
    }
    let _e305 = giantType;
    if (_e305 == 10i) {
        let _e309 = a_10;
        let _e312 = sq((_e309 / 0.68f));
        let _e318 = lat_3;
        return ((2070f * exp(-(_e312))) + (344f * cos((17f * _e318))));
    }
    let _e323 = giantType;
    if (_e323 == 11i) {
        let _e327 = a_10;
        let _e330 = sq((_e327 / 0.31f));
        let _e335 = lat_3;
        let _e342 = lat_3;
        return (((253f * exp(-(_e330))) + (83f * sin((_e335 * 26f)))) + (51f * cos((_e342 * 43f))));
    }
    let _e348 = giantType;
    if (_e348 == 9i) {
        let _e352 = lat_3;
        let _e360 = lat_3;
        let _e368 = lat_3;
        return (((92f * cos(((_e352 * 24f) + 0.57f))) + (57f * sin((_e360 * 53f)))) + (37f * cos((11f * _e368))));
    }
    let _e373 = giantType;
    k = (f32(_e373) - 4f);
    let _e379 = lat_3;
    let _e381 = k;
    let _e384 = k;
    let _e391 = lat_3;
    let _e393 = k;
    let _e402 = a_10;
    let _e405 = sq((_e402 / 0.26f));
    return (((248f * cos(((_e379 * (9f + _e381)) + (_e384 * 0.35f)))) + (87f * sin((_e391 * (24f + (_e393 * 3f)))))) + (147f * exp(-(_e405))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    let _e157 = giantType;
    if (_e157 == 0i) {
        local_11 = 2.45f;
    } else {
        let _e161 = giantType;
        if (_e161 == 1i) {
            local_10 = 0.94f;
        } else {
            let _e165 = giantType;
            if (_e165 == 2i) {
                local_9 = 0.71f;
            } else {
                let _e169 = giantType;
                if (_e169 == 3i) {
                    local_8 = 0.48f;
                } else {
                    let _e173 = giantType;
                    let _e176 = giantType;
                    if ((_e173 == 4i) || (_e176 == 10i)) {
                        local_7 = 0.37f;
                    } else {
                        let _e181 = giantType;
                        if (_e181 == 9i) {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e187 = local_6;
                        local_7 = _e187;
                    }
                    let _e189 = local_7;
                    local_8 = _e189;
                }
                let _e191 = local_8;
                local_9 = _e191;
            }
            let _e193 = local_9;
            local_10 = _e193;
        }
        let _e195 = local_10;
        local_11 = _e195;
    }
    let _e197 = local_11;
    days = _e197;
    let _e199 = weatherTime;
    let _e200 = days;
    let _e205 = weatherAge((_e199 / (dayLength * _e200)), w_1);
    let _e206 = days;
    return (_e205 * _e206);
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
    let _e160 = weatherTime;
    f_1 = (_e160 / dayLength);
    let _e163 = uv_19;
    lat_4 = ((_e163.y - 0.5f) * PI);
    let _e170 = lat_4;
    c_2 = max(0.29f, cos(_e170));
    let _e177 = uv_19;
    lon = (6.2831855f * _e177.x);
    let _e181 = lat_4;
    let _e182 = giantWind(_e181);
    u_3 = _e182;
    let _e184 = giantType;
    if (_e184 == 1i) {
        local_17 = 77f;
    } else {
        let _e188 = giantType;
        if (_e188 == 2i) {
            local_16 = -51f;
        } else {
            let _e193 = giantType;
            if (_e193 == 3i) {
                local_15 = -153f;
            } else {
                let _e198 = giantType;
                let _e201 = giantType;
                if ((_e198 == 4i) || (_e201 == 10i)) {
                    local_14 = 1070f;
                } else {
                    let _e206 = giantType;
                    if (_e206 == 9i) {
                        local_13 = 0f;
                    } else {
                        let _e210 = giantType;
                        if (_e210 > 4i) {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e216 = local_12;
                        local_13 = _e216;
                    }
                    let _e218 = local_13;
                    local_14 = _e218;
                }
                let _e220 = local_14;
                local_15 = _e220;
            }
            let _e222 = local_15;
            local_16 = _e222;
        }
        let _e224 = local_16;
        local_17 = _e224;
    }
    let _e226 = local_17;
    current = _e226;
    let _e231 = radius;
    turns = (dayLength / (6.2831855f * _e231));
    let _e235 = uv_19;
    let _e237 = parallelCircle(_e235.x);
    let _e240 = lat_4;
    let _e243 = f_1;
    let _e249 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e237 * 0.016f) + vec2<f32>((_e240 * 0.1f), (_e243 * 0.003f))), 0f);
    curl_1 = (_e249.xy - vec2(0.5f));
    let _e255 = u_3;
    let _e256 = c_2;
    let _e258 = current;
    let _e260 = curl_1;
    let _e265 = turns;
    let _e268 = curl_1;
    let _e271 = lon;
    let _e274 = lat_4;
    let _e278 = f_1;
    vel = vec2<f32>(((((_e255 / _e256) - _e258) + (_e260.x * 16f)) * _e265), (0.0024f * (_e268.y + (0.36f * sin((((_e271 * 8f) + (_e274 * 38f)) - (_e278 * 2f)))))));
    let _e288 = uv_19;
    let _e289 = vel;
    let _e290 = age_6;
    let _e293 = current;
    let _e294 = f_1;
    let _e296 = turns;
    q_2 = ((_e288 - (_e289 * _e290)) - vec2<f32>(fract(((_e293 * _e294) * _e296)), 0f));
    let _e303 = giantType;
    if (_e303 == 0i) {
        {
            let _e306 = uv_19;
            let _e313 = stormOffset(_e306, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e313;
            let _e315 = q_2;
            let _e316 = uv_19;
            let _e320 = a_11;
            q_2 = mix(_e315, _e316, vec2((1f - smoothstep(0.87f, 2.14f, length(_e320)))));
            let _e326 = q_2;
            let _e333 = f_1;
            let _e337 = vortex(_e326, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e333) * 1.82f));
            q_2 = _e337;
            let _e338 = q_2;
            let _e345 = f_1;
            let _e349 = vortex(_e338, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e345) * 1.71f));
            q_2 = _e349;
        }
    }
    let _e350 = giantType;
    if (_e350 == 9i) {
        {
            let _e353 = q_2;
            let _e360 = age_6;
            let _e364 = vortex(_e353, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e360) * 1.72f));
            q_2 = _e364;
            let _e365 = q_2;
            let _e372 = age_6;
            let _e375 = vortex(_e365, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e372 * 1.11f));
            q_2 = _e375;
            let _e376 = q_2;
            let _e383 = age_6;
            let _e387 = vortex(_e376, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e383) * 1.4f));
            q_2 = _e387;
        }
    }
    let _e388 = q_2;
    return _e388;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e158 = p_15;
    i_2 = floor(_e158);
    let _e161 = p_15;
    f_2 = fract(_e161);
    let _e164 = f_2;
    let _e165 = f_2;
    let _e169 = f_2;
    f_2 = ((_e164 * _e165) * (vec3(3f) - (2f * _e169)));
    let _e174 = i_2;
    let _e176 = f_2;
    let _e182 = i_2;
    a_12 = ((_e174.xy + _e176.xy) + (vec2<f32>(37f, 17f) * _e182.z));
    let _e187 = a_12;
    let _e195 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e187 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e197 = a_12;
    let _e206 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e197 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e208 = f_2;
    return (mix(_e195.xy, _e206.xy, vec2(_e208.z)) - vec2(0.5f));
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
    let _e162 = oval_1;
    r_7 = length(_e162);
    let _e165 = r_7;
    if (_e165 > 1.38f) {
        let _e168 = mapped_1;
        return _e168;
    }
    let _e169 = weatherTime;
    days_1 = (_e169 / dayLength);
    let _e172 = days_1;
    let _e176 = turn((-(_e172) * 1.0471976f));
    let _e177 = oval_1;
    p_16 = (_e176 * _e177);
    let _e180 = p_16;
    let _e182 = (_e180 * 2.7f);
    let _e183 = r_7;
    let _e189 = turbulentPair(vec3<f32>(_e182.x, _e182.y, (_e183 * 2.2f)));
    swell = _e189;
    let _e192 = r_7;
    let _e195 = swell;
    let _e199 = turn(((1.38f * _e192) + (0.27f * _e195.y)));
    let _e200 = p_16;
    streamline = (_e199 * _e200);
    let _e204 = swell;
    let _e207 = r_7;
    let _e209 = swell;
    let _e214 = swell;
    let _e220 = r_7;
    h = mix((0.15f * _e204.y), ((_e207 + (0.14f * _e209.x)) + (0.062f * _e214.y)), smoothstep(0.04f, 0.31f, _e220));
    let _e224 = streamline;
    let _e226 = (_e224 * 6.1f);
    let _e227 = h;
    let _e233 = turbulentPair(vec3<f32>(_e226.x, _e226.y, (_e227 * 16f)));
    flow = _e233;
    let _e235 = h;
    let _e237 = flow;
    radial = (_e235 + (0.059f * _e237.y));
    let _e242 = streamline;
    let _e245 = flow;
    let _e248 = ((_e242 * 18f) + (_e245 * 1.31f));
    let _e249 = radial;
    let _e255 = turbulentPair(vec3<f32>(_e248.x, _e248.y, (_e249 * 48f)));
    roll = _e255;
    let _e257 = radial;
    let _e259 = roll;
    radial = (_e257 + (0.014f * _e259.x));
    let _e265 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e265);
    let _e268 = flow;
    let _e272 = roll;
    let _e277 = swell;
    cloud_1 = (((_e268.x * 0.39f) + (_e272.y * 0.29f)) + (_e277.y * 0.61f));
    let _e284 = radial;
    let _e287 = flow;
    let _e295 = radial;
    let _e298 = roll;
    winds = ((0.34f * sin(((_e284 * 41f) + (_e287.x * 2.48f)))) + (0.21f * sin(((_e295 * 107f) + (_e298.x * 2.6f)))));
    let _e307 = winds;
    let _e311 = pixel_1;
    winds = (_e307 * (1f - smoothstep(0.0008f, 0.0037f, _e311)));
    let _e315 = p_16;
    let _e318 = roll;
    let _e321 = ((_e315 * 48f) + (_e318 * 2.58f));
    let _e322 = radial;
    let _e328 = turbulentPair(vec3<f32>(_e321.x, _e321.y, (_e322 * 211f)));
    filaments = _e328;
    let _e330 = radial;
    let _e335 = sq(((_e330 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e335));
    let _e339 = radial;
    let _e344 = sq(((_e339 - 0.48f) / 0.245f));
    middle = exp(-(_e344));
    let _e350 = filaments;
    let _e354 = roll;
    let _e359 = cloud_1;
    let _e364 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e350.y * 0.46f) + (_e354.x * 0.46f)) + (_e359 * 0.67f)) + (0.23f * _e364)));
    let _e379 = cloud_1;
    let _e383 = winds;
    let _e386 = sat(((0.42f + (0.74f * _e379)) + (0.17f * _e383)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e386));
    let _e390 = rust;
    let _e395 = middle;
    rust = (_e390 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e395));
    let _e398 = rust;
    let _e404 = outer_1;
    let _e407 = white;
    let _e411 = wake;
    let _e414 = sat((((0.85f * _e404) + (0.49f * _e407)) + (0.21f * _e411)));
    windColor = mix(_e398, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e414));
    let _e418 = windColor;
    let _e421 = winds;
    let _e425 = cloud_1;
    let _e429 = filaments;
    windColor = (_e418 * (((0.94f + (0.16f * _e421)) + (0.39f * _e425)) + (0.17f * _e429.x)));
    let _e434 = mapped_1;
    let _e435 = windColor;
    let _e440 = r_7;
    outflow = mix(_e434, _e435, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e440)))));
    let _e447 = outflow;
    let _e453 = outer_1;
    let _e457 = white;
    let _e462 = white;
    let _e465 = sat((((0.19f * _e453) * (0.5f + (0.69f * _e457))) + (0.26f * _e462)));
    let _e469 = r_7;
    return mix(_e447, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e465 * (1f - smoothstep(0.81f, 1.29f, _e469)))));
}

fn cloudSheet(q_3: vec2<f32>, footprint: f32) -> vec4<f32> {
    var q_4: vec2<f32>;
    var footprint_1: f32;
    var lat_5: f32;
    var p_17: vec3<f32>;
    var k_1: f32;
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
    let _e160 = q_4;
    lat_5 = ((_e160.y - 0.5f) * PI);
    let _e166 = q_4;
    let _e168 = parallelCircle(_e166.x);
    let _e169 = lat_5;
    let _e171 = (_e168 * cos(_e169));
    let _e172 = lat_5;
    p_17 = vec3<f32>(_e171.x, _e171.y, _e172);
    let _e177 = giantType;
    k_1 = f32(_e177);
    let _e180 = weatherTime;
    t_5 = (_e180 / dayLength);
    let _e183 = k_1;
    let _e186 = k_1;
    let _e190 = t_5;
    seed = vec3<f32>((_e183 * 17.16f), (_e186 * 2.49f), (0.53f * _e190));
    let _e194 = p_17;
    let _e200 = seed;
    let _e202 = turbulentPair(((_e194 * vec3<f32>(5f, 5f, 14f)) + _e200));
    a_13 = _e202;
    let _e204 = p_17;
    let _e210 = seed;
    let _e213 = a_13;
    let _e214 = a_13;
    let _e222 = turbulentPair((((_e204 * vec3<f32>(12f, 12f, 31f)) + _e210.yzx) + (vec3<f32>(_e213.x, _e213.y, _e214.x) * 1.38f)));
    b_2 = _e222;
    let _e224 = p_17;
    let _e230 = seed;
    let _e233 = a_13;
    let _e235 = b_2;
    let _e242 = b_2;
    let _e243 = a_13;
    let _e251 = turbulentPair(((((_e224 * vec3<f32>(26f, 26f, 79f)) + _e230.zxy) + (vec3<f32>(_e233.y, _e235.x, _e235.y) * 1.31f)) + (vec3<f32>(_e242.x, _e242.y, _e243.x) * 0.73f)));
    d_2 = _e251;
    let _e256 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e256));
    let _e260 = p_17;
    let _e266 = seed;
    let _e268 = d_2;
    let _e269 = b_2;
    let _e277 = b_2;
    let _e278 = a_13;
    let _e286 = turbulentPair(((((_e260 * vec3<f32>(68f, 68f, 149f)) + _e266) + (vec3<f32>(_e268.x, _e268.y, _e269.x) * 1.23f)) + (vec3<f32>(_e277.x, _e277.y, _e278.y) * 1.13f)));
    let _e287 = fade;
    e = (_e286 * _e287);
    let _e291 = d_2;
    let _e295 = e;
    fine_1 = ((0.53f * _e291.y) + (0.47f * _e295.x));
    let _e300 = detail_1;
    let _e301 = footprint_1;
    if (_e300 && (_e301 < 0.015f)) {
        {
            let _e305 = p_17;
            let _e311 = e;
            let _e312 = d_2;
            let _e320 = b_2;
            let _e321 = d_2;
            let _e329 = turbulentPair((((_e305 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e311.x, _e311.y, _e312.x) * 1.76f)) + (vec3<f32>(_e320.x, _e320.y, _e321.y) * 2.1f)));
            grain = _e329;
            let _e331 = fine_1;
            let _e332 = grain;
            let _e339 = footprint_1;
            fine_1 = (_e331 + ((_e332.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e339))));
        }
    }
    let _e344 = a_13;
    let _e348 = b_2;
    let _e353 = d_2;
    let _e358 = fine_1;
    roll_1 = ((((_e344.y * 0.53f) + (_e348.x * 0.31f)) + (_e353.x * 0.16f)) + (_e358 * 0.089f));
    let _e363 = giantType;
    if (_e363 == 1i) {
        local_21 = 0.025f;
    } else {
        let _e367 = giantType;
        if (_e367 == 2i) {
            local_20 = 0.018f;
        } else {
            let _e371 = giantType;
            if (_e371 == 3i) {
                local_19 = 0.047f;
            } else {
                let _e375 = giantType;
                if (_e375 == 4i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e381 = local_18;
                local_19 = _e381;
            }
            let _e383 = local_19;
            local_20 = _e383;
        }
        let _e385 = local_20;
        local_21 = _e385;
    }
    let _e387 = local_21;
    amp = _e387;
    let _e389 = lat_5;
    let _e390 = roll_1;
    let _e391 = amp;
    height = (_e389 + (_e390 * _e391));
    let _e395 = a_13;
    let _e399 = b_2;
    let _e404 = d_2;
    let _e409 = fine_1;
    cloud_2 = ((((_e395.x * 0.51f) + (_e399.y * 0.39f)) + (_e404.y * 0.24f)) + (_e409 * 0.25f));
    let _e414 = a_13;
    let _e418 = b_2;
    let _e423 = d_2;
    let _e428 = e;
    ice = ((((_e414.y * 0.51f) + (_e418.x * 0.49f)) + (_e423.x * 0.35f)) + (_e428.y * 0.43f));
    let _e434 = height;
    let _e435 = cloud_2;
    let _e436 = fine_1;
    let _e437 = ice;
    return vec4<f32>(_e434, _e435, _e436, _e437);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e162 = h_2;
    let _e163 = mid_1;
    let _e165 = width_2;
    let _e167 = sq(((_e162 - _e163) / _e165));
    return exp(-(_e167));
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
    let _e160 = p_19;
    x_4 = _e160.x;
    let _e163 = p_19;
    let _e167 = x_4;
    let _e173 = rolls_1;
    y = ((_e163.y + (0.33f * sin((2.61f * _e167)))) + (0.49f * _e173));
    let _e179 = x_4;
    let _e182 = sq((_e179 + 0.33f));
    let _e185 = y;
    let _e188 = sq((_e185 + 0.04f));
    head = exp(((-3.1f * _e182) - (2.3f * _e188)));
    let _e195 = x_4;
    let _e198 = sq((_e195 - 0.88f));
    let _e201 = y;
    let _e202 = sq(_e201);
    tail = exp(((-0.48f * _e198) - (7.4f * _e202)));
    let _e207 = head;
    let _e210 = rolls_1;
    let _e214 = tail;
    let _e217 = rolls_1;
    plumeTop = ((_e207 * (0.67f + (1.06f * _e210))) + (_e214 * (0.47f + (1.43f * _e217))));
    let _e225 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e225);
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
    let _e162 = sheet_1;
    height_1 = _e162.x;
    let _e165 = height_1;
    a_14 = abs(_e165);
    let _e168 = weatherTime;
    t_6 = (_e168 / dayLength);
    let _e174 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e174));
    let _e178 = a_14;
    let _e181 = lane(_e178, 0.28f, 0.036f);
    let _e183 = a_14;
    let _e186 = lane(_e183, 0.54f, 0.092f);
    let _e190 = a_14;
    let _e193 = lane(_e190, 0.79f, 0.055f);
    let _e197 = a_14;
    let _e200 = lane(_e197, 1.08f, 0.085f);
    belt_1 = (((_e181 + (0.76f * _e186)) + (0.46f * _e193)) + (0.7f * _e200));
    let _e212 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e212));
    let _e216 = col;
    let _e221 = belt_1;
    col = (_e216 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e221));
    let _e224 = col;
    let _e229 = bands_2;
    let _e235 = sheet_1;
    let _e240 = sheet_1;
    col = (_e224 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e229) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e235.y)) + vec3((0.063f * _e240.z))));
    let _e246 = col;
    let _e252 = bands_2;
    let _e255 = sheet_1;
    let _e264 = a_14;
    col = mix(_e246, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e252) + (0.106f * _e255.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e264))));
    let _e272 = radius;
    speed = (dayLength / (6.2831855f * _e272));
    let _e276 = uv_21;
    let _e279 = t_6;
    let _e281 = speed;
    let _e289 = stormOffset(_e276, vec2<f32>((0.064f + ((92f * _e279) * _e281)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e289;
    let _e291 = p_20;
    let _e292 = sheet_1;
    let _e294 = sheet_1;
    let _e299 = plume(_e291, (_e292.w + (_e294.z * 0.39f)));
    white_1 = _e299;
    let _e301 = uv_21;
    let _e304 = t_6;
    let _e306 = speed;
    let _e314 = stormOffset(_e301, vec2<f32>((0.162f + ((177f * _e304) * _e306)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e314;
    let _e315 = white_1;
    let _e317 = p_20;
    let _e318 = sheet_1;
    let _e320 = plume(_e317, _e318.w);
    white_1 = (_e315 + (0.91f * _e320));
    let _e323 = col;
    let _e329 = white_1;
    let _e330 = sat(_e329);
    col = mix(_e323, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e330)));
    let _e334 = height_1;
    if (_e334 > 1.17f) {
        {
            let _e340 = uv_21;
            theta_1 = (6.2831855f * _e340.x);
            let _e344 = theta_1;
            let _e348 = (_e344 + 0.5235988f);
            sector = ((_e348 - (floor((_e348 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e364 = height_1;
            polar_1 = (1.5707964f - _e364);
            let _e367 = polar_1;
            let _e368 = sector;
            let _e372 = sheet_1;
            let _e377 = sheet_1;
            hex = (((_e367 * cos(_e368)) + (0.012f * _e372.y)) + (0.007f * _e377.w));
            let _e387 = sheet_1;
            let _e391 = sheet_1;
            let _e396 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e387.y) + (0.065f * _e391.z)) + (0.052f * _e396))));
            let _e402 = dark;
            let _e403 = col;
            let _e406 = hex;
            col = mix(_e402, _e403, vec3(smoothstep(0.189f, 0.251f, _e406)));
            let _e410 = col;
            let _e415 = hex;
            let _e418 = lane(_e415, 0.171f, 0.035f);
            col = (_e410 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e418));
            let _e421 = col;
            let _e426 = hex;
            let _e429 = lane(_e426, 0.239f, 0.008f);
            col = (_e421 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e429));
            let _e432 = col;
            let _e437 = hex;
            let _e440 = lane(_e437, 0.219f, 0.006f);
            col = (_e432 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e440));
            let _e443 = col;
            let _e448 = polar_1;
            let _e451 = lane(_e448, 0.049f, 0.016f);
            col = (_e443 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e451));
            let _e458 = sheet_1;
            let _e464 = col;
            let _e467 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e458.z * 0.14f))), _e464, vec3(smoothstep(0.012f, 0.036f, _e467)));
        }
    }
    let _e471 = col;
    return _e471;
}

fn methaneClouds(uv_22: vec2<f32>, sheet_2: vec4<f32>, bands_3: f32) -> vec3<f32> {
    var uv_23: vec2<f32>;
    var sheet_3: vec4<f32>;
    var bands_4: f32;
    var t_7: f32;
    var h_3: f32;
    var a_15: f32;
    var pale: bool;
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
    let _e162 = weatherTime;
    t_7 = (_e162 / dayLength);
    let _e165 = sheet_3;
    h_3 = _e165.x;
    let _e168 = h_3;
    a_15 = abs(_e168);
    let _e171 = giantType;
    pale = (_e171 == 2i);
    let _e175 = pale;
    if _e175 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e181 = local_22;
    let _e182 = t_7;
    let _e188 = radius;
    current_1 = (((_e181 * _e182) * dayLength) / (6.2831855f * _e188));
    let _e192 = sheet_3;
    let _e194 = sheet_3;
    rows = (_e192.y + (_e194.z * 0.42f));
    let _e200 = h_3;
    let _e203 = lane(_e200, 0.584f, 0.079f);
    let _e205 = h_3;
    let _e209 = lane(_e205, -0.73f, 0.095f);
    let _e213 = h_3;
    let _e216 = lane(_e213, 0.038f, 0.045f);
    let _e220 = h_3;
    let _e224 = lane(_e220, -0.38f, 0.043f);
    streaks = (((_e203 + (0.91f * _e209)) + (0.74f * _e216)) + (0.78f * _e224));
    let _e230 = sheet_3;
    let _e233 = sheet_3;
    let _e238 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e230.w + (0.39f * _e233.z))) * _e238);
    let _e241 = pale;
    if _e241 {
        {
            let _e244 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e244);
            let _e255 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e255));
            let _e259 = paint;
            let _e265 = bands_4;
            let _e268 = rows;
            paint = (_e259 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e265) + (1.91f * _e268))));
            let _e273 = paint;
            let _e278 = h_3;
            let _e281 = lane(_e278, 0.772f, 0.023f);
            paint = (_e273 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e281));
            let _e284 = paint;
            let _e289 = h_3;
            let _e292 = lane(_e289, 0.666f, 0.037f);
            let _e293 = h_3;
            let _e297 = lane(_e293, -0.394f, 0.116f);
            paint = (_e284 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e292 + _e297)));
            let _e301 = uv_23;
            let _e303 = current_1;
            let _e310 = stormOffset(_e301, vec2<f32>((0.096f + _e303), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e311 = sheet_3;
            let _e313 = plume(_e310, _e311.w);
            squall_1 = _e313;
            let _e315 = squall_1;
            let _e317 = uv_23;
            let _e320 = current_1;
            let _e328 = stormOffset(_e317, vec2<f32>((0.028f + (1.4f * _e320)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e329 = sheet_3;
            let _e331 = plume(_e328, _e329.z);
            squall_1 = (_e315 + (0.87f * _e331));
            let _e334 = paint;
            let _e340 = squall_1;
            let _e343 = veil;
            let _e346 = sat(((0.66f * _e340) + (0.42f * _e343)));
            return mix(_e334, vec3<f32>(0.942f, 1f, 1f), vec3(_e346));
        }
    }
    let _e359 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e359 * 7.3f))))));
    let _e368 = paint_1;
    let _e374 = bands_4;
    let _e377 = rows;
    paint_1 = (_e368 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e374) + (1.67f * _e377))));
    let _e382 = paint_1;
    let _e387 = h_3;
    let _e391 = lane(_e387, -0.44f, 0.076f);
    let _e392 = h_3;
    let _e395 = lane(_e392, 0.298f, 0.137f);
    paint_1 = (_e382 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e391 + _e395)));
    let _e399 = paint_1;
    let _e406 = a_15;
    paint_1 = (_e399 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e406)));
    let _e410 = uv_23;
    let _e412 = current_1;
    let _e416 = t_7;
    let _e426 = stormOffset(_e410, vec2<f32>((0.055f + _e412), (0.379f + (0.002f * sin((_e416 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e426;
    let _e428 = uv_23;
    let _e430 = current_1;
    let _e439 = stormOffset(_e428, vec2<f32>((0.183f + (_e430 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e439;
    let _e442 = p_21;
    let _e444 = p_21;
    p_21.y = (_e442.y + (_e444.x * 0.15f));
    let _e449 = p_21;
    let _e451 = q_5;
    dark_1 = min(length(_e449), length(_e451));
    let _e455 = t_7;
    let _e458 = turn((_e455 * 1.38f));
    let _e459 = p_21;
    let _e462 = ((_e458 * _e459) * 2.7f);
    let _e464 = t_7;
    let _e469 = noise3_(vec3<f32>(_e462.x, _e462.y, (0.35f * _e464)));
    eddy_1 = (_e469 - 0.5f);
    let _e476 = dark_1;
    let _e478 = rows;
    let _e482 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e476 + (0.21f * _e478)) + (0.21f * _e482))));
    let _e488 = paint_1;
    let _e494 = eddy_1;
    let _e499 = rows;
    let _e503 = eye_1;
    paint_1 = mix(_e488, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e494))) + vec3((0.062f * _e499))), vec3((_e503 * 0.89f)));
    let _e508 = p_21;
    let _e518 = sheet_3;
    let _e521 = sheet_3;
    let _e525 = plume(((_e508 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e518.w + (0.31f * _e521.z)));
    companion_1 = _e525;
    let _e527 = companion_1;
    let _e529 = p_21;
    let _e540 = sheet_3;
    let _e544 = sheet_3;
    let _e548 = plume(((_e529 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e540.z) + (0.37f * _e544.w)));
    companion_1 = (_e527 + (0.92f * _e548));
    let _e551 = companion_1;
    let _e553 = p_21;
    let _e564 = sheet_3;
    let _e567 = sheet_3;
    let _e571 = plume(((_e553 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e564.z - (0.22f * _e567.w)));
    companion_1 = (_e551 + (0.56f * _e571));
    let _e574 = companion_1;
    let _e576 = q_5;
    let _e586 = sheet_3;
    let _e588 = plume(((_e576 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e586.y);
    companion_1 = (_e574 + (0.72f * _e588));
    let _e591 = p_21;
    let _e594 = t_7;
    lee = (_e591 - vec2<f32>((0.43f + (0.061f * sin((_e594 * 2.7f)))), -0.956f));
    let _e605 = lee;
    let _e608 = lee;
    let _e612 = t_7;
    let _e620 = sheet_3;
    band = ((_e605.y + (0.161f * sin(((_e608.x * 3.1f) + (_e612 * 0.18f))))) + (0.196f * _e620.z));
    let _e625 = lee;
    let _e631 = sq(((_e625.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e631));
    let _e635 = band;
    let _e638 = lane(_e635, 0.022f, 0.068f);
    let _e640 = band;
    let _e644 = lane(_e640, -0.129f, 0.042f);
    let _e648 = band;
    let _e651 = lane(_e648, 0.202f, 0.036f);
    cloud_3 = ((_e638 + (0.58f * _e644)) + (0.45f * _e651));
    let _e655 = cloud_3;
    let _e656 = tail_1;
    let _e660 = sheet_3;
    let _e663 = sheet_3;
    cloud_3 = (_e655 * (_e656 * smoothstep(-0.28f, 0.2f, (_e660.w + (0.43f * _e663.z)))));
    let _e670 = tail_1;
    let _e671 = band;
    let _e674 = lane(_e671, 0.121f, 0.121f);
    shadow = (_e670 * _e674);
    let _e677 = uv_23;
    let _e680 = current_1;
    let _e688 = stormOffset(_e677, vec2<f32>((0.411f + (1.57f * _e680)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e688;
    let _e690 = high;
    let _e691 = sheet_3;
    let _e694 = sheet_3;
    let _e698 = plume(_e690, (_e691.w + (0.14f * _e694.z)));
    thread = _e698;
    let _e700 = thread;
    let _e702 = high;
    let _e711 = sheet_3;
    let _e713 = plume(((_e702 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e711.z);
    thread = (_e700 + (0.42f * _e713));
    let _e716 = paint_1;
    let _e719 = shadow;
    let _e723 = veil;
    paint_1 = (_e716 * ((1f - (0.206f * _e719)) - (0.124f * _e723)));
    let _e727 = paint_1;
    let _e733 = companion_1;
    let _e736 = veil;
    let _e740 = cloud_3;
    let _e744 = thread;
    let _e747 = sat(((((0.89f * _e733) + (0.66f * _e736)) + (0.74f * _e740)) + (0.89f * _e744)));
    return mix(_e727, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e747));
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
    let _e162 = giantType;
    k_2 = (f32(_e162) - 4f);
    let _e168 = sheet_5;
    let _e174 = sheet_5;
    let _e179 = bands_6;
    let _e183 = sheet_5;
    let _e186 = k_2;
    let _e189 = k_2;
    pattern = ((((0.48f + (_e168.y * 0.63f)) + (0.15f * _e174.z)) + (0.32f * _e179)) + (0.172f * sin(((_e183.x * (12f + _e186)) + _e189))));
    let _e197 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e197);
    let _e210 = giantType;
    if (_e210 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e221 = giantType;
    if (_e221 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e232 = giantType;
    if (_e232 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e243 = dark_2;
    let _e244 = high_1;
    let _e245 = bright;
    dust = mix(_e243, _e244, vec3(_e245));
    let _e249 = dust;
    let _e256 = pattern;
    let _e257 = sheet_5;
    dust = (_e249 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e256 + (_e257.w * 0.36f)))));
    let _e265 = giantType;
    if (_e265 == 4i) {
        {
            let _e271 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e271);
            let _e276 = day;
            let _e280 = sheet_5;
            let _e285 = bands_6;
            heat = (((0.28f + (0.63f * _e276)) + (0.39f * _e280.y)) + (0.12f * _e285));
            let _e297 = heat;
            let _e298 = sat(_e297);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e298));
            let _e301 = dust;
            let _e308 = heat;
            let _e309 = sheet_5;
            dust = (_e301 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e308 + (_e309.w * 0.16f)))));
            let _e317 = dust;
            let _e323 = bright;
            let _e329 = day;
            dust = mix(_e317, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e323))), vec3((0.54f * (1f - _e329))));
        }
    }
    let _e334 = dust;
    return _e334;
}

fn surveyDeck(uv_24: vec2<f32>, sheet_6: vec4<f32>, bands_7: f32) -> vec3<f32> {
    var uv_25: vec2<f32>;
    var sheet_7: vec4<f32>;
    var bands_8: f32;
    var ice_1: bool;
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
    let _e162 = giantType;
    ice_1 = (_e162 == 3i);
    let _e166 = tint_1;
    dye = sqrt(_e166);
    let _e169 = sheet_7;
    lat_6 = _e169.x;
    let _e172 = mwStorm;
    seed_1 = fract((_e172.z * 411.61f));
    let _e180 = bands_8;
    let _e184 = sheet_7;
    let _e189 = sheet_7;
    let _e194 = lat_6;
    let _e196 = seed_1;
    let _e201 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e180)) + (0.65f * _e184.y)) + (0.21f * _e189.z)) + (0.134f * sin(((_e194 * (14f + (_e196 * 8f))) + (_e201 * 27f)))));
    let _e209 = ice_1;
    if _e209 {
        let _e214 = dye;
        let _e220 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e214 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e220));
    } else {
        let _e227 = dye;
        let _e233 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e227 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e233));
    }
    let _e237 = local_23;
    deep = _e237;
    let _e239 = dye;
    let _e242 = ice_1;
    if _e242 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e246 = local_24;
    high_2 = mix(_e239, vec3(1f), vec3(_e246));
    let _e250 = deep;
    let _e251 = high_2;
    let _e255 = pattern_1;
    paint_2 = mix(_e250, _e251, vec3(smoothstep(-0.19f, 1.08f, _e255)));
    let _e260 = paint_2;
    let _e267 = pattern_1;
    let _e269 = sheet_7;
    paint_2 = (_e260 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e267 + (0.35f * _e269.w)))));
    let _e276 = mwStorm;
    hemisphere = sign((_e276.y - 0.5f));
    let _e282 = mwStorm;
    let _e287 = seed_1;
    axes_4 = (_e282.z * vec2<f32>(1f, (1.16f + (0.42f * _e287))));
    let _e293 = uv_25;
    let _e294 = mwStorm;
    let _e296 = axes_4;
    let _e297 = stormOffset(_e293, _e294.xy, _e296);
    p_22 = _e297;
    let _e300 = p_22;
    let _e302 = hemisphere;
    p_22.y = (_e300.y * _e302);
    let _e304 = weatherTime;
    timeDays = (_e304 / dayLength);
    let _e307 = p_22;
    let _e312 = p_22;
    if ((abs(_e307.x) < 4.4f) && (abs(_e312.y) < 3.7f)) {
        {
            let _e318 = timeDays;
            let _e320 = seed_1;
            phase_3 = (_e318 * (1.13f + (_e320 * 0.78f)));
            let _e326 = p_22;
            q_6 = ((_e326 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e336 = p_22;
            let _e338 = (_e336 * 2.35f);
            let _e340 = timeDays;
            let _e345 = turbulentPair(vec3<f32>(_e338.x, _e338.y, (0.27f * _e340)));
            curl_2 = _e345;
            let _e347 = p_22;
            let _e349 = curl_2;
            r_8 = length((_e347 + (0.11f * _e349)));
            let _e354 = q_6;
            let _e356 = curl_2;
            s_3 = length((_e354 - (0.19f * _e356)));
            let _e361 = phase_3;
            let _e363 = r_8;
            let _e366 = turn((_e361 + (0.98f * _e363)));
            let _e367 = p_22;
            flow_1 = (_e366 * _e367);
            let _e370 = phase_3;
            let _e375 = s_3;
            let _e378 = turn(((-(_e370) * 1.57f) - (1.42f * _e375)));
            let _e379 = q_6;
            eddy_2 = (_e378 * _e379);
            let _e382 = flow_1;
            let _e384 = (_e382 * 5.2f);
            let _e386 = timeDays;
            let _e392 = curl_2;
            let _e393 = (1.3f * _e392);
            let _e394 = seed_1;
            let _e399 = turbulentPair((vec3<f32>(_e384.x, _e384.y, (0.43f * _e386)) + vec3<f32>(_e393.x, _e393.y, _e394)));
            channels = _e399;
            let _e401 = channels;
            let _e404 = flow_1;
            let _e406 = (_e404 * 16.3f);
            let _e408 = channels;
            let _e414 = turbulentPair(vec3<f32>(_e406.x, _e406.y, (1.7f * _e408.y)));
            rolls_2 = (_e401.x + (0.42f * _e414.y));
            let _e421 = sheet_7;
            let _e426 = rolls_2;
            haze = ((0.61f + (0.21f * _e421.w)) + (0.53f * _e426));
            let _e430 = ice_1;
            if _e430 {
                let _e431 = deep;
                local_25 = (_e431 * 0.61f);
            } else {
                let _e434 = deep;
                let _e443 = seed_1;
                local_25 = mix((_e434 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e443))));
            }
            let _e449 = local_25;
            core_1 = _e449;
            let _e451 = core_1;
            let _e452 = high_2;
            let _e455 = rolls_2;
            let _e460 = r_8;
            let _e462 = rolls_2;
            eye_2 = mix(_e451, _e452, vec3(((0.23f + (0.24f * _e455)) + (0.12f * sin(((18f * _e460) + (_e462 * 3.4f)))))));
            let _e472 = r_8;
            let _e475 = rolls_2;
            let _e479 = lane(_e472, (0.91f + (0.045f * _e475)), 0.164f);
            let _e481 = r_8;
            let _e484 = sheet_7;
            let _e489 = lane(_e481, (1.23f + (0.052f * _e484.w)), 0.094f);
            crown = (_e479 + (0.54f * _e489));
            let _e493 = paint_2;
            let _e494 = eye_2;
            let _e498 = r_8;
            let _e500 = rolls_2;
            paint_2 = mix(_e493, _e494, vec3((1f - smoothstep(0.69f, 1.1f, (_e498 + (0.079f * _e500))))));
            let _e507 = high_2;
            bright_1 = mix(_e507, vec3(1f), vec3(0.73f));
            let _e514 = paint_2;
            let _e515 = bright_1;
            let _e516 = crown;
            let _e517 = haze;
            let _e520 = r_8;
            let _e523 = lane(_e520, 0.43f, 0.09f);
            let _e526 = sat(((_e516 * _e517) + (0.21f * _e523)));
            paint_2 = mix(_e514, _e515, vec3(_e526));
            let _e529 = eddy_2;
            let _e531 = (_e529 * 5.4f);
            let _e533 = timeDays;
            let _e538 = turbulentPair(vec3<f32>(_e531.x, _e531.y, (0.39f * _e533)));
            spin_1 = _e538.x;
            let _e541 = paint_2;
            let _e542 = deep;
            let _e547 = s_3;
            let _e549 = spin_1;
            paint_2 = mix(_e541, _e542, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e547 + (0.16f * _e549)))))));
            let _e557 = paint_2;
            let _e558 = bright_1;
            let _e561 = spin_1;
            let _e564 = s_3;
            let _e567 = spin_1;
            let _e571 = lane(_e564, (0.91f + (0.09f * _e567)), 0.23f);
            let _e573 = sat(((0.78f + (0.72f * _e561)) * _e571));
            paint_2 = mix(_e557, _e558, vec3(_e573));
            let _e576 = p_22;
            let _e582 = sq(((_e576.x - 1.52f) * 0.64f));
            let _e585 = p_22;
            let _e590 = curl_2;
            let _e595 = p_22;
            let _e600 = lane(_e585.y, ((-0.92f + (0.19f * _e590.y)) + (0.14f * _e595.x)), 0.13f);
            tail_2 = (exp(-(_e582)) * _e600);
            let _e603 = paint_2;
            let _e604 = bright_1;
            let _e605 = tail_2;
            let _e607 = sheet_7;
            let _e610 = sat((0.63f + _e607.w));
            paint_2 = mix(_e603, _e604, vec3((_e605 * _e610)));
        }
    }
    let _e614 = paint_2;
    return _e614;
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
    let _e162 = sheet_9;
    h_4 = _e162.x;
    let _e165 = h_4;
    let _e171 = h_4;
    let _e180 = h_4;
    let _e187 = h_4;
    rows_1 = ((((sin((_e165 * 23f)) * 0.31f) + (sin(((_e171 * 43f) + 0.7f)) * 0.221f)) + (sin((_e180 * 98f)) * 0.16f)) + (sin(((_e187 * 166f) + 0.9f)) * 0.091f));
    let _e197 = rows_1;
    let _e200 = h_4;
    let _e205 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e200 * 0.26f)), 0f);
    rows_1 = (_e197 + (0.37f * (_e205.z - 0.5f)));
    let _e211 = rows_1;
    let _e214 = h_4;
    let _e219 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e214 * 0.75f)), 0f);
    rows_1 = (_e211 + (0.18f * (_e219.y - 0.5f)));
    let _e225 = mwStorm;
    if (_e225.z > 0f) {
        let _e229 = uv_27;
        let _e230 = sheet_9;
        let _e231 = rows_1;
        let _e232 = surveyDeck(_e229, _e230, _e231);
        return _e232;
    }
    let _e233 = giantType;
    if (_e233 == 1i) {
        let _e236 = uv_27;
        let _e237 = sheet_9;
        let _e238 = rows_1;
        let _e239 = saturnClouds(_e236, _e237, _e238);
        return _e239;
    }
    let _e240 = giantType;
    let _e243 = giantType;
    if ((_e240 == 2i) || (_e243 == 3i)) {
        let _e247 = uv_27;
        let _e248 = sheet_9;
        let _e249 = rows_1;
        let _e250 = methaneClouds(_e247, _e248, _e249);
        return _e250;
    }
    let _e251 = giantType;
    if (_e251 == 10i) {
        {
            let _e256 = h_4;
            let _e263 = rows_1;
            let _e267 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e256 * 7.9f)))) + (0.32f * _e263)) + (0.61f * _e267.y));
            let _e282 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e282)));
            let _e287 = h_4;
            let _e290 = lane(_e287, 0.21f, 0.066f);
            let _e291 = h_4;
            let _e295 = lane(_e291, -0.38f, 0.13f);
            let _e297 = h_4;
            let _e300 = lane(_e297, 0.68f, 0.16f);
            jet_1 = ((_e290 + _e295) + _e300);
            let _e303 = clouds;
            let _e310 = band_1;
            let _e312 = sheet_9;
            let _e319 = jet_1;
            return mix(_e303, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e310 + (0.42f * _e312.w))) * (0.28f + (0.62f * _e319)))));
        }
    }
    let _e325 = giantType;
    if (_e325 == 11i) {
        {
            let _e330 = rows_1;
            let _e334 = sheet_9;
            let _e339 = sheet_9;
            let _e344 = h_4;
            band_2 = ((((0.57f + (0.47f * _e330)) + (0.49f * _e334.y)) + (0.19f * _e339.z)) + (0.093f * cos((_e344 * 16f))));
            let _e361 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e361)));
            let _e366 = gold;
            let _e373 = band_2;
            let _e375 = sheet_9;
            return mix(_e366, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e373 + (0.26f * _e375.w))) * 0.793f)));
        }
    }
    let _e384 = giantType;
    if (_e384 == 9i) {
        {
            let _e388 = rows_1;
            let _e393 = sheet_9;
            let _e398 = sheet_9;
            f_3 = (((0.484f + (_e388 * 0.41f)) + (0.43f * _e393.y)) + (0.11f * _e398.z));
            let _e413 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e413)));
            let _e418 = ice_2;
            let _e425 = f_3;
            ice_2 = mix(_e418, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e425)));
            let _e431 = h_4;
            let _e435 = sheet_9;
            let _e443 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e431 * 13f) + (0.53f * _e435.w)))) * smoothstep(0.06f, 0.68f, abs(_e443)));
            let _e448 = ice_2;
            let _e455 = f_3;
            let _e460 = brass;
            return mix(_e448, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e455))), vec3((0.62f * _e460)));
        }
    }
    let _e464 = giantType;
    if (_e464 == 0i) {
        {
            let _e467 = h_4;
            a_16 = abs(_e467);
            let _e470 = a_16;
            let _e473 = lane(_e470, 0.22f, 0.077f);
            let _e475 = a_16;
            let _e478 = lane(_e475, 0.49f, 0.088f);
            let _e482 = a_16;
            let _e485 = lane(_e482, 0.81f, 0.053f);
            b_3 = ((_e473 + (0.69f * _e478)) + (0.49f * _e485));
            let _e498 = b_3;
            let _e503 = rows_1;
            let _e506 = sheet_9;
            let _e511 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e498))) + vec3((((0.14f * _e503) + (0.24f * _e506.y)) + (0.11f * _e511.z))));
        }
    }
    let _e517 = sheet_9;
    let _e518 = rows_1;
    let _e519 = mu_3;
    let _e520 = youngClouds(_e517, _e518, _e519);
    return _e520;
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
    let _e170 = p_24;
    let _e171 = frequency;
    let _e173 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e170 * _e171));
    warp = _e173.yz;
    let _e176 = p_24;
    let _e177 = shape;
    let _e180 = warp;
    let _e183 = scale_6;
    let _e184 = shape;
    let _e186 = gradient_7;
    let _e187 = fbm(((_e176 * _e177) + (4f * _e180)), (_e183 * _e184), _e186);
    return _e187;
}

fn tile(uv_28: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_29: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_29 = uv_28;
    gradient_9 = gradient_8;
    let _e161 = tileWeight;
    let _e164 = tileBody;
    if ((_e161 <= 0.001f) || (_e164 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e170 = uv_29;
    let _e171 = tileOrigin;
    p_25 = (_e170 - _e171);
    let _e175 = p_25;
    p_25.x = fract(_e175.x);
    let _e178 = p_25;
    p_25 = (_e178 * vec2<f32>(6f, 3f));
    let _e183 = tileWeight;
    let _e187 = p_25;
    let _e192 = p_25;
    (*strength) = (_e183 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e187.x - 0.5f)), abs((_e192.y - 0.5f))))));
    let _e201 = p_25;
    let _e202 = gradient_9;
    let _e203 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e201, _e202);
    tex = _e203;
    let _e206 = tex;
    let _e212 = sat(((_e206.w - 0.156863f) * 1.187f));
    tex.w = _e212;
    let _e213 = tex;
    return _e213;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e161 = p_27;
    let _e162 = gradient_11;
    let _e165 = tile(_e161, _e162, (&w_2));
    detailMap = _e165;
    let _e167 = p_27;
    let _e168 = gradient_11;
    let _e169 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e167, _e168);
    let _e171 = detailMap;
    let _e173 = w_2;
    return mix(_e169.x, _e171.w, _e173);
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
    let _e160 = p_29;
    let _e161 = gradient_13;
    let _e162 = rawCloud(_e160, _e161);
    alpha = _e162;
    let _e164 = detail_1;
    if !(_e164) {
        {
            let _e169 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e169));
            let _e173 = close;
            if (_e173 < 0.005f) {
                let _e176 = alpha;
                return _e176;
            }
            let _e181 = p_29;
            let _e182 = scale_7;
            q_7 = (_e181 * _e182);
            let _e185 = scale_7;
            let _e186 = gradient_13;
            let _e187 = noisePixels(_e185, _e186);
            pixels_3 = _e187;
            let _e189 = q_7;
            let _e190 = pixels_3;
            let _e191 = noise(_e189, _e190);
            cell_1 = _e191;
            let _e193 = q_7;
            let _e196 = cell_1;
            let _e201 = pixels_3;
            let _e204 = noise(((_e193 * 4.3f) + vec2((_e196 * 0.71f))), (_e201 * 4.3f));
            tuft_1 = _e204;
            let _e206 = q_7;
            let _e209 = tuft_1;
            let _e214 = pixels_3;
            let _e217 = noise(((_e206 * 13.9f) + vec2((_e209 * 1.6f))), (_e214 * 13.9f));
            ripple = _e217;
            let _e219 = alpha;
            let _e221 = cell_1;
            let _e224 = tuft_1;
            let _e228 = ripple;
            let _e233 = close;
            let _e237 = alpha;
            let _e241 = sat((_e219 + ((((((0.49f * _e221) + (0.35f * _e224)) + (0.25f * _e228)) - 0.53f) * _e233) * smoothstep(0f, 0.28f, _e237))));
            return _e241;
        }
    }
    let _e242 = p_29;
    let _e246 = gradient_13;
    let _e247 = cloudDetail((_e242 * 26400f), 26400f, _e246);
    f_4 = _e247;
    let _e249 = p_29;
    let _e252 = f_4;
    let _e258 = gradient_13;
    let _e259 = cloudDetail(((_e249 * 78200f) + vec2((_e252 * 1.6f))), 78200f, _e258);
    cumulus = _e259;
    let _e261 = p_29;
    let _e264 = f_4;
    let _e270 = gradient_13;
    let _e271 = cloudDetail(((_e261 * 8700f) + vec2((_e264 * 1.4f))), 8700f, _e270);
    cells = _e271;
    let _e273 = f_4;
    let _e278 = cumulus;
    let _e284 = cells;
    d_3 = ((((_e273 - 0.5f) * 0.81f) + ((_e278 - 0.52f) * 0.69f)) + ((_e284 - 0.44f) * 0.63f));
    let _e291 = alpha;
    let _e292 = d_3;
    let _e295 = alpha;
    let _e303 = alpha;
    let _e310 = cumulus;
    let _e315 = cells;
    let _e319 = sat(((_e291 + ((_e292 * min(1f, (0.51f + (_e295 * 2f)))) * smoothstep(0.004f, 0.19f, _e303))) + ((0.17f * smoothstep(0.64f, 0.81f, _e310)) * smoothstep(0.4f, 0.69f, _e315))));
    return _e319;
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
    let _e160 = eye_3;
    let _e161 = dir_1;
    q_8 = dot(_e160, _e161);
    let _e164 = dir_1;
    let _e165 = dir_1;
    a_17 = dot(_e164, _e165);
    let _e168 = c_3;
    let _e169 = shell_1;
    let _e171 = shell_1;
    k_3 = (_e168 - (_e169 * (2f + _e171)));
    let _e176 = q_8;
    let _e177 = q_8;
    let _e179 = a_17;
    let _e180 = k_3;
    disc = ((_e176 * _e177) - (_e179 * _e180));
    let _e184 = disc;
    if (_e184 <= 0f) {
        return -1f;
    }
    let _e189 = disc;
    r_9 = sqrt(_e189);
    let _e192 = k_3;
    if (_e192 < 0f) {
        let _e195 = q_8;
        let _e197 = r_9;
        let _e199 = a_17;
        local_26 = ((-(_e195) + _e197) / _e199);
    } else {
        let _e201 = k_3;
        let _e202 = q_8;
        let _e204 = r_9;
        local_26 = (_e201 / (-(_e202) + _e204));
    }
    let _e208 = local_26;
    return _e208;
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
    let _e162 = p_31;
    let _e163 = fwidth(_e162);
    footprint_3 = _e163;
    let _e164 = width_4;
    let _e169 = footprint_3;
    w_3 = (vec2(_e164) + min(vec2(0.48f), (0.65f * _e169)));
    let _e177 = w_3;
    let _e178 = p_31;
    let _e187 = width_4;
    let _e189 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e177, abs((fract(_e178) - vec2(0.5f))))) * _e187) / _e189);
    let _e192 = lamp_2;
    let _e194 = lamp_2;
    return max(_e192.x, _e194.y);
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
    let _e166 = uv_31;
    xy = ((_e166 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e176 = p_33;
    let _e179 = flatten;
    let _e185 = uvmap(normalize((_e176 * vec3<f32>(1f, (1f / _e179), 1f))));
    local_27 = (_e185 - vec2<f32>(0.83741665f, 0.6735f));
    let _e191 = local_27;
    local_27 = (_e191 * vec2<f32>(34280f, -20015f));
    let _e197 = local_27;
    let _e198 = local_27;
    river = (dot(_e197, _e198) < 1230f);
    let _e203 = river;
    if _e203 {
        let _e204 = local_27;
        xy = _e204;
    }
    let _e205 = xy;
    let _e209 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e205 * 0.00121f), 0f);
    coarse = _e209.yz;
    let _e212 = xy;
    let _e216 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e212 * 0.00564f), 0f);
    zone = _e216.xw;
    let _e219 = xy;
    let _e224 = xy;
    let _e229 = coarse;
    let _e236 = zone;
    q_9 = ((_e219 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e224)))) * (_e229 - vec2(0.5f)))) + (0.22f * (_e236 - vec2(0.5f))));
    let _e246 = q_9;
    let _e252 = pixel_2;
    let _e257 = avenue((_e246 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e252 / vec2<f32>(0.112f, 0.098f)));
    block = _e257;
    let _e259 = q_9;
    let _e269 = pixel_2;
    let _e274 = avenue(((_e259 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e269 / vec2<f32>(0.467f, 0.49f)));
    ring = _e274;
    let _e284 = q_9;
    let _e286 = zone;
    let _e302 = pixel_2;
    let _e308 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e284 + (0.41f * _e286))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e302) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e308;
    let _e310 = q_9;
    let _e312 = coarse;
    let _e316 = zone;
    let _e324 = pixel_2;
    let _e329 = avenue((((_e310 + (0.73f * _e312)) + (0.65f * _e316)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e324 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e329;
    let _e334 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e334));
    let _e338 = xy;
    let _e342 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e338 * 0.00041f), 0f);
    belt_2 = _e342.x;
    let _e345 = xy;
    let _e349 = distanceKm_1;
    let _e355 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e345 * 0.046f), log2(clamp((0.03f * _e349), 1f, 16f)));
    detail = _e355.x;
    let _e360 = detail;
    let _e364 = block;
    let _e368 = ring;
    let _e372 = trunk;
    let _e376 = bypass;
    housing = (((((0.075f + (0.12f * _e360)) + (0.37f * _e364)) + (0.58f * _e368)) + (0.73f * _e372)) + (0.79f * _e376));
    let _e383 = zone;
    let _e387 = coarse;
    let _e392 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e383.x) + (0.51f * _e387.y)) + (0.13f * _e392)));
    let _e399 = coarse;
    let _e404 = belt_2;
    let _e408 = detail;
    regional = (((0.29f + (0.58f * _e399.x)) + (0.22f * _e404)) + (0.113f * _e408));
    let _e412 = regional;
    let _e415 = busy;
    let _e418 = housing;
    let _e420 = spread;
    density_3 = mix(_e412, ((0.25f + (0.83f * _e415)) * _e418), _e420);
    let _e423 = river;
    if _e423 {
        {
            let _e424 = q_9;
            let _e430 = xy;
            let _e435 = coarse;
            band_3 = abs(((_e424.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e430)) * 2.35f) * (_e435.x - 0.5f))));
            let _e443 = density_3;
            let _e448 = band_3;
            density_3 = (_e443 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e448)));
        }
    }
    let _e462 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e462.y)));
    let _e468 = radiance_1;
    let _e469 = lights;
    let _e471 = density_3;
    let _e475 = spread;
    return (((_e468 * _e469) * _e471) * (1.16f + (0.86f * _e475)));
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
    let _e174 = surfaceGradient;
    cloudGradient = _e174;
    let _e176 = light;
    L = _e176;
    let _e181 = mu_5;
    let _e183 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e181) * _e183);
    let _e190 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e190));
    let _e194 = uv_33;
    let _e195 = surfaceGradient;
    let _e196 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e194, _e195);
    land = _e196.xyz;
    let _e200 = uv_33;
    let _e201 = surfaceGradient;
    let _e204 = tile(_e200, _e201, (&w_4));
    detailMap_1 = _e204;
    let _e206 = land;
    let _e207 = detailMap_1;
    let _e209 = w_4;
    land = mix(_e206, _e207.xyz, vec3(_e209));
    let _e212 = uv_33;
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
    let _e288 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e281.y, 0.85f)) * 2.1f) * _e288);
    let _e296 = land;
    base = (_e296 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e307 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e307 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e315 = deep_1;
    let _e320 = uv_33;
    let _e328 = surfaceGradient;
    let _e329 = fbm((_e320 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e328);
    deep_1 = (_e315 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e329 - 0.5f)));
    let _e334 = base;
    let _e335 = deep_1;
    let _e336 = water;
    base = mix(_e334, _e335, vec3(_e336));
    let _e340 = n_4;
    let _e341 = dir_3;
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
            let _e374 = uv_33;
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
    let _e401 = uv_33;
    uvC = _e401;
    let _e403 = uv_33;
    uvB = _e403;
    let _e408 = blendWeather;
    let _e410 = blendWeather;
    other = min(_e408, (1f - _e410));
    let _e414 = dir_3;
    let _e416 = layerDist(_e414, 0.00097f);
    cloudT = _e416;
    let _e418 = altitude;
    let _e421 = cloudT;
    let _e424 = cloudT;
    let _e425 = dist_1;
    if ((_e418 > 6050f) || ((_e421 > 0f) && (_e424 < _e425))) {
        {
            let _e429 = eye_3;
            let _e430 = dir_3;
            let _e432 = cloudT;
            spot = (_e429 + (_e430 * max(0f, _e432)));
            let _e437 = spot;
            cloudNormal = normalize(_e437);
            let _e439 = cloudNormal;
            let _e440 = uvmap(_e439);
            pc = _e440;
            let _e442 = p_35;
            let _e443 = L;
            let _e446 = mu_5;
            let _e453 = uvmap(normalize((_e442 + ((_e443 * 0.00106f) / vec3(max(_e446, 0.14f))))));
            shadow_1 = _e453;
            let _e455 = blendWeather;
            if (_e455 > 0.5f) {
                let _e458 = age_7;
                local_28 = _e458.y;
            } else {
                let _e460 = age_7;
                local_28 = _e460.x;
            }
            let _e463 = local_28;
            timeA = _e463;
            let _e465 = pc;
            let _e466 = timeA;
            let _e467 = earthDrift(_e465, _e466);
            uvC = _e467;
            let _e468 = shadow_1;
            let _e469 = timeA;
            let _e470 = earthDrift(_e468, _e469);
            shA = _e470;
            let _e472 = uvC;
            let _e473 = cloudGradient;
            let _e474 = cloud_4(_e472, _e473);
            cover = _e474;
            let _e475 = shA;
            let _e476 = cloudGradient;
            let _e477 = rawCloud(_e475, _e476);
            shade_1 = _e477;
            let _e479 = other;
            if (_e479 > 0.001f) {
                {
                    let _e482 = blendWeather;
                    if (_e482 > 0.5f) {
                        let _e485 = age_7;
                        local_29 = _e485.x;
                    } else {
                        let _e487 = age_7;
                        local_29 = _e487.y;
                    }
                    let _e490 = local_29;
                    timeB = _e490;
                    let _e492 = pc;
                    let _e493 = timeB;
                    let _e494 = earthDrift(_e492, _e493);
                    uvB = _e494;
                    let _e495 = cover;
                    let _e496 = uvB;
                    let _e497 = cloudGradient;
                    let _e498 = cloud_4(_e496, _e497);
                    let _e499 = other;
                    cover = mix(_e495, _e498, _e499);
                    let _e501 = shade_1;
                    let _e502 = shadow_1;
                    let _e503 = timeB;
                    let _e504 = earthDrift(_e502, _e503);
                    let _e505 = cloudGradient;
                    let _e506 = rawCloud(_e504, _e505);
                    let _e507 = other;
                    shade_1 = mix(_e501, _e506, _e507);
                }
            }
            let _e509 = dir_3;
            let _e511 = layerDist(_e509, 0.00187f);
            highT = _e511;
            let _e513 = eye_3;
            let _e514 = dir_3;
            let _e516 = highT;
            let _e521 = uvmap(normalize((_e513 + (_e514 * max(0f, _e516)))));
            top = _e521;
            let _e523 = top;
            let _e524 = timeA;
            let _e525 = highDrift(_e523, _e524);
            high_3 = _e525;
            let _e527 = high_3;
            let _e528 = cloudGradient;
            let _e529 = rawCloud(_e527, _e528);
            cirrus = _e529;
            let _e531 = high_3;
            let _e533 = shadow_1;
            let _e534 = pc;
            let _e538 = cloudGradient;
            let _e539 = rawCloud((_e531 + (1.87f * (_e533 - _e534))), _e538);
            thinShade = _e539;
            let _e541 = other;
            if (_e541 > 0.001f) {
                {
                    let _e544 = top;
                    let _e545 = blendWeather;
                    if (_e545 > 0.5f) {
                        let _e548 = age_7;
                        local_30 = _e548.x;
                    } else {
                        let _e550 = age_7;
                        local_30 = _e550.y;
                    }
                    let _e553 = local_30;
                    let _e554 = highDrift(_e544, _e553);
                    highB = _e554;
                    let _e556 = cirrus;
                    let _e557 = highB;
                    let _e558 = cloudGradient;
                    let _e559 = rawCloud(_e557, _e558);
                    let _e560 = other;
                    cirrus = mix(_e556, _e559, _e560);
                    let _e562 = thinShade;
                    let _e563 = highB;
                    let _e565 = shadow_1;
                    let _e566 = pc;
                    let _e570 = cloudGradient;
                    let _e571 = rawCloud((_e563 + (1.87f * (_e565 - _e566))), _e570);
                    let _e572 = other;
                    thinShade = mix(_e562, _e571, _e572);
                }
            }
            let _e574 = cover;
            let _e578 = cirrus;
            let _e582 = cover;
            let _e586 = sat((_e574 + ((0.234f * smoothstep(0.16f, 0.76f, _e578)) * (1f - _e582))));
            cover = _e586;
            let _e587 = radius;
            let _e590 = cloudNormal;
            let _e591 = fwidth(_e590);
            footprintKm_2 = ((_e587 * 0.001f) * length(_e591));
            let _e595 = pc;
            let _e596 = cycloneOffset(_e595);
            core_2 = _e596;
            let _e598 = core_2;
            let _e600 = core_2;
            if (dot(_e598.xy, _e600.xy) < 1.36f) {
                {
                    let _e605 = core_2;
                    let _e606 = footprintKm_2;
                    let _e607 = cycloneCloud(_e605, _e606);
                    tropical = _e607;
                    let _e608 = cover;
                    let _e609 = tropical;
                    let _e611 = tropical;
                    cover = mix(_e608, _e609.y, _e611.x);
                    let _e614 = shadow_1;
                    let _e615 = cycloneOffset(_e614);
                    let _e616 = footprintKm_2;
                    let _e617 = cycloneCloud(_e615, _e616);
                    dark_3 = _e617;
                    let _e619 = shade_1;
                    let _e620 = dark_3;
                    let _e622 = dark_3;
                    shade_1 = mix(_e619, _e620.y, _e622.x);
                }
            }
            let _e627 = shade_1;
            let _e629 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e627 + (0.114f * _e629)));
        }
    }
    let _e644 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e644)));
    let _e649 = L;
    let _e650 = dir_3;
    h_5 = normalize((_e649 - _e650));
    let _e654 = n_4;
    let _e655 = h_5;
    let _e657 = sat(dot(_e654, _e655));
    let _e662 = n_4;
    let _e663 = h_5;
    let _e665 = sat(dot(_e662, _e663));
    spec = ((pow(_e657, 104f) * 0.55f) + (pow(_e665, 920f) * 0.5f));
    let _e672 = detail_1;
    let _e673 = near;
    if (_e672 && (_e673 > 0.02f)) {
        {
            let _e677 = uv_33;
            let _e685 = surfaceGradient;
            let _e686 = fbm((_e677 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e685);
            chop = _e686;
            let _e688 = spec;
            let _e691 = chop;
            spec = (_e688 * (0.83f + (0.33f * _e691)));
            let _e695 = base;
            let _e697 = chop;
            let _e702 = near;
            base = (_e695 * (1f + (((_e697 - 0.5f) * 0.24f) * _e702)));
        }
    }
    let _e706 = base;
    let _e709 = mu_5;
    let _e710 = sat(_e709);
    let _e715 = sunColor;
    let _e721 = spec;
    let _e723 = water;
    let _e726 = f_5;
    let _e730 = daylight;
    let _e734 = cloudShadow;
    surface = ((((_e706 * (0.63f + (0.59f * sqrt(_e710)))) + ((((_e715 * vec3<f32>(1f, 0.89f, 0.71f)) * _e721) * _e723) * (0.38f + _e726))) * _e730) * (1f - (0.68f * _e734)));
    let _e739 = surface;
    let _e740 = sunColor;
    let _e742 = ambient;
    let _e744 = daylight;
    let _e748 = base;
    let _e752 = night;
    surface = ((((_e739 * _e740) + (_e742 * (1f - _e744))) + (_e748 * 0.038f)) + _e752);
    let _e754 = altitude;
    if (_e754 > 8500f) {
        {
            let _e757 = L;
            let _e758 = cloudNormal;
            cloudSun = dot(_e757, _e758);
            let _e761 = cloudNormal;
            let _e763 = L;
            let _e767 = uvmap(normalize((_e761 + (0.0035f * _e763))));
            let _e768 = cloudNormal;
            let _e769 = uvmap(_e768);
            ld = (_e767 - _e769);
            let _e773 = uvC;
            let _e774 = ld;
            let _e778 = cloudGradient;
            let _e779 = rawCloud((_e773 + (_e774 * 0.4f)), _e778);
            let _e782 = uvC;
            let _e783 = ld;
            let _e787 = cloudGradient;
            let _e788 = rawCloud((_e782 + (_e783 * 1.34f)), _e787);
            ahead = ((0.64f * _e779) + (0.3f * _e788));
            let _e792 = other;
            if (_e792 > 0.001f) {
                let _e795 = ahead;
                let _e797 = uvB;
                let _e798 = ld;
                let _e802 = cloudGradient;
                let _e803 = rawCloud((_e797 + (_e798 * 0.4f)), _e802);
                let _e806 = uvB;
                let _e807 = ld;
                let _e811 = cloudGradient;
                let _e812 = rawCloud((_e806 + (_e807 * 1.34f)), _e811);
                let _e815 = other;
                ahead = mix(_e795, ((0.64f * _e803) + (0.3f * _e812)), _e815);
            }
            let _e819 = cover;
            let _e822 = ahead;
            let _e824 = sat(((0.71f + (0.94f * _e819)) - _e822));
            shading = _e824;
            let _e826 = shading;
            let _e827 = tropical;
            let _e829 = tropical;
            shading = mix(_e826, _e827.z, _e829.x);
            let _e836 = sunColor;
            let _e839 = shading;
            let _e845 = cloudSun;
            let _e846 = sat(_e845);
            let _e851 = sunlit;
            let _e855 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e836 * (0.52f + (0.7f * _e839))) * (0.69f + (0.44f * sqrt(_e846)))), vec3((_e851 * smoothstep(-0.13f, 0.22f, _e855))));
            let _e861 = clouds_1;
            let _e862 = night;
            clouds_1 = (_e861 + (_e862 * 0.18f));
            let _e870 = cover;
            density_4 = (1f - exp((-3.85f * pow(max(0f, _e870), 1.39f))));
            let _e878 = surface;
            let _e879 = clouds_1;
            let _e880 = density_4;
            let _e883 = altitude;
            surface = mix(_e878, _e879, vec3((_e880 * smoothstep(8500f, 27000f, _e883))));
        }
    }
    let _e889 = n_4;
    let _e890 = dir_3;
    let _e893 = sat(-(dot(_e889, _e890)));
    horizon = (1f - _e893);
    let _e899 = horizon;
    airMass = (1f / max(0.045f, (1f - _e899)));
    let _e907 = airMass;
    let _e910 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e907) * min(1f, (_e910 / 20f)))));
    let _e928 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e928)));
    let _e936 = mu_5;
    let _e938 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e936) * _e938);
    let _e945 = scatter;
    let _e946 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e945, vec3(_e946));
    let _e949 = scatter;
    let _e957 = mu_5;
    let _e964 = horizon;
    scatter = (_e949 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e957 + 0.052f))))) * _e964));
    let _e967 = surface;
    let _e968 = scatter;
    let _e969 = skyAmount;
    let _e972 = altitude;
    surface = mix(_e967, _e968, vec3((_e969 * smoothstep(27000f, 98000f, _e972))));
    let _e977 = surface;
    let _e982 = horizon;
    let _e986 = terminator;
    let _e990 = altitude;
    surface = (_e977 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e982, 14f)) * _e986) * smoothstep(27000f, 98000f, _e990)));
    let _e994 = surface;
    return _e994;
}

fn gasRim() -> vec3<f32> {
    let _e156 = mwStorm;
    if (_e156.z > 0f) {
        let _e160 = tint_1;
        return sqrt(_e160);
    }
    let _e162 = giantType;
    if (_e162 == 1i) {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    let _e169 = giantType;
    if (_e169 == 2i) {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    let _e176 = giantType;
    if (_e176 == 3i) {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    let _e183 = giantType;
    if (_e183 == 4i) {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    let _e190 = giantType;
    if (_e190 == 9i) {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    let _e197 = giantType;
    if (_e197 == 10i) {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    let _e204 = giantType;
    if (_e204 == 11i) {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    let _e211 = giantType;
    if (_e211 > 4i) {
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
    let _e167 = giantAges((&mixer));
    age_8 = _e167;
    let _e169 = uv_35;
    let _e170 = age_8;
    let _e172 = belt(_e169, _e170.x);
    a_18 = _e172;
    let _e174 = uv_35;
    let _e175 = age_8;
    let _e177 = belt(_e174, _e175.y);
    b_4 = _e177;
    let _e179 = p_37;
    let _e181 = fwidth(normalize(_e179));
    foot = length(_e181);
    let _e184 = a_18;
    let _e185 = foot;
    let _e186 = cloudSheet(_e184, _e185);
    sheet_10 = _e186;
    let _e188 = mixer;
    if (_e188 > 0.001f) {
        let _e191 = sheet_10;
        let _e192 = b_4;
        let _e193 = foot;
        let _e194 = cloudSheet(_e192, _e193);
        let _e195 = mixer;
        sheet_10 = mix(_e191, _e194, vec4(_e195));
    }
    let _e198 = giantType;
    let _e201 = mwStorm;
    if ((_e198 == 0i) && (_e201.z <= 0f)) {
        local_31 = 0.68f;
    } else {
        local_31 = 0.84f;
    }
    let _e209 = local_31;
    let _e213 = foot;
    weatherDetail = (_e209 * (1f - smoothstep(0.007f, 0.032f, _e213)));
    let _e218 = uv_35;
    let _e219 = advectedWeather(_e218);
    let _e220 = weatherDetail;
    advected = (_e219 * _e220);
    let _e223 = sheet_10;
    let _e225 = advected;
    let _e229 = advected;
    let _e233 = advected;
    let _e237 = advected;
    sheet_10 = (_e223 + vec4<f32>((0.023f * _e225.y), (0.23f * _e229.x), (0.34f * _e233.y), (0.21f * _e237.z)));
    let _e243 = giantType;
    if (_e243 == 0i) {
        {
            let _e247 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e247).x > 1i);
            let _e253 = mapped_2;
            if _e253 {
                let _e254 = a_18;
                let _e255 = readMap(pv_albedo_texture, pv_albedo_sampler, _e254);
                let _e257 = b_4;
                let _e258 = readMap(pv_albedo_texture, pv_albedo_sampler, _e257);
                let _e260 = mixer;
                local_32 = mix(_e255.xyz, _e258.xyz, vec3(_e260));
            } else {
                let _e263 = uv_35;
                let _e264 = sheet_10;
                let _e265 = mu_7;
                let _e266 = giantDeck(_e263, _e264, _e265);
                local_32 = _e266;
            }
            let _e268 = local_32;
            tex_1 = _e268;
            let _e277 = uv_35;
            let _e278 = center_2;
            let _e279 = scale_8;
            let _e280 = stormOffset(_e277, _e278, _e279);
            oval_2 = _e280;
            let _e282 = oval_2;
            r_10 = length(_e282);
            let _e287 = r_10;
            let _e292 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e287) * (1f - smoothstep(0.82f, 1.22f, _e292)));
            let _e297 = weatherTime;
            let _e302 = turn(((-(_e297) / dayLength) * 1.0471976f));
            let _e303 = oval_2;
            tracer_2 = (_e302 * _e303);
            let _e306 = center_2;
            let _e307 = tracer_2;
            let _e308 = scale_8;
            rotating = (_e306 + (_e307 * _e308));
            let _e312 = rotating;
            let _e313 = readMap(pv_albedo_texture, pv_albedo_sampler, _e312);
            spot_1 = _e313.xyz;
            let _e316 = mapped_2;
            if _e316 {
                let _e317 = tex_1;
                let _e318 = spot_1;
                let _e319 = rim_1;
                tex_1 = mix(_e317, _e318, vec3(_e319));
            }
            let _e325 = r_10;
            let _e327 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e325 + (0.09f * _e327.z))));
            let _e334 = tex_1;
            let _e341 = sheet_10;
            let _e346 = red;
            let _e347 = mapped_2;
            if _e347 {
                local_33 = 0.29f;
            } else {
                local_33 = 1f;
            }
            let _e351 = local_33;
            tex_1 = mix(_e334, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e341.y))), vec3((_e346 * _e351)));
            let _e355 = tex_1;
            let _e356 = oval_2;
            let _e357 = foot;
            let _e358 = redSpotCloud(_e355, _e356, _e357);
            tex_1 = _e358;
            let _e363 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e363 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e375 = tex_1;
            let _e378 = sheet_10;
            let _e383 = sheet_10;
            tex_1 = (_e375 * ((1f + (0.136f * _e378.y)) + (0.106f * _e383.z)));
        }
    } else {
        let _e388 = uv_35;
        let _e389 = sheet_10;
        let _e390 = mu_7;
        let _e391 = giantDeck(_e388, _e389, _e390);
        tex_1 = _e391;
    }
    let _e392 = weatherDetail;
    if (_e392 > 0.001f) {
        {
            let _e395 = p_37;
            let _e398 = light;
            let _e402 = uvmap(normalize((normalize(_e395) + (0.009f * _e398))));
            towardSun = _e402;
            let _e404 = towardSun;
            let _e405 = advectedWeather(_e404);
            let _e407 = weatherDetail;
            sunward = (_e405.x * _e407);
            let _e411 = advected;
            let _e413 = sunward;
            let _e423 = mu_7;
            relief = (clamp((0.24f * (_e411.x - _e413)), -0.095f, 0.095f) * smoothstep(-0.12f, 0.34f, _e423));
            let _e427 = tex_1;
            let _e430 = advected;
            let _e435 = advected;
            let _e440 = advected;
            let _e444 = relief;
            tex_1 = (_e427 * ((((1f + (0.26f * _e430.x)) + (0.09f * _e435.y)) + (0.14f * _e440.z)) + _e444));
        }
    }
    let _e447 = foot;
    if (_e447 < 0.0026f) {
        {
            let _e450 = uv_35;
            let _e455 = sheet_10;
            lat_7 = mix(((_e450.y - 0.5f) * PI), _e455.x, 0.109f);
            let _e460 = giantType;
            if (_e460 == 3i) {
                local_36 = -153f;
            } else {
                let _e465 = giantType;
                if (_e465 == 2i) {
                    local_35 = -51f;
                } else {
                    let _e470 = giantType;
                    let _e473 = giantType;
                    if ((_e470 == 4i) || (_e473 == 10i)) {
                        local_34 = 1070f;
                    } else {
                        local_34 = 77f;
                    }
                    let _e480 = local_34;
                    local_35 = _e480;
                }
                let _e482 = local_35;
                local_36 = _e482;
            }
            let _e484 = local_36;
            drift = _e484;
            let _e486 = uv_35;
            let _e488 = weatherTime;
            let _e489 = drift;
            let _e494 = radius;
            lon_1 = (_e486.x - fract(((_e488 * _e489) / (6.2831855f * _e494))));
            let _e500 = lon_1;
            let _e501 = parallelCircle(_e500);
            let _e502 = lat_7;
            let _e504 = (_e501 * cos(_e502));
            let _e505 = lat_7;
            parcel = vec3<f32>(_e504.x, _e504.y, _e505);
            let _e510 = parcel;
            let _e513 = sheet_10;
            let _e514 = _e513.yz;
            let _e515 = sheet_10;
            let _e523 = turbulentPair(((_e510 * 962f) + (vec3<f32>(_e514.x, _e514.y, _e515.w) * 1.72f)));
            detailCloud = _e523;
            let _e528 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e528));
            let _e532 = detailCloud;
            grain_1 = (_e532.x * 0.176f);
            let _e537 = foot;
            if (_e537 < 0.0004f) {
                {
                    let _e540 = parcel;
                    let _e544 = detailCloud;
                    let _e545 = detailCloud;
                    let _e552 = turbulentPair(((_e540 * 4380f) + (2.8f * vec3<f32>(_e544.x, _e544.y, _e545.y))));
                    spikes = _e552;
                    let _e554 = grain_1;
                    let _e555 = spikes;
                    let _e559 = detailCloud;
                    let _e567 = foot;
                    grain_1 = (_e554 + (((_e555.y * 0.221f) + (_e559.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e567))));
                    let _e572 = foot;
                    if (_e572 < 0.00008f) {
                        {
                            let _e575 = parcel;
                            let _e579 = spikes;
                            let _e580 = detailCloud;
                            let _e587 = turbulentPair(((_e575 * 17400f) + (1.9f * vec3<f32>(_e579.x, _e579.y, _e580.x))));
                            curls = _e587;
                            let _e589 = grain_1;
                            let _e591 = curls;
                            let _e595 = curls;
                            let _e602 = foot;
                            grain_1 = (_e589 + (((0.203f * _e591.x) + (0.16f * _e595.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e602))));
                            let _e607 = detail_1;
                            let _e608 = foot;
                            if (_e607 && (_e608 < 0.000016f)) {
                                {
                                    let _e612 = parcel;
                                    let _e616 = curls;
                                    let _e617 = spikes;
                                    let _e624 = turbulentPair(((_e612 * 67400f) + (2.1f * vec3<f32>(_e616.x, _e616.y, _e617.x))));
                                    knots = _e624;
                                    let _e626 = grain_1;
                                    let _e628 = knots;
                                    let _e632 = knots;
                                    let _e639 = foot;
                                    grain_1 = (_e626 + (((0.174f * _e628.y) + (0.103f * _e632.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e639))));
                                }
                            }
                        }
                    }
                }
            }
            let _e644 = tex_1;
            let _e646 = grain_1;
            let _e647 = detailMask;
            let _e654 = dist_3;
            tex_1 = (_e644 * (1f + ((_e646 * _e647) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e654)))))));
        }
    }
    let _e664 = tex_1;
    return max(vec3(0.016f), _e664);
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
    let _e168 = uv_37;
    let _e169 = p_39;
    let _e170 = mu_9;
    let _e171 = dist_5;
    let _e172 = orbitClouds(_e168, _e169, _e170, _e171);
    tex_2 = _e172;
    let _e174 = sunlit;
    let _e178 = mu_9;
    sun = (_e174 * smoothstep(-0.128f, 0.175f, _e178));
    let _e183 = n_6;
    let _e184 = dir_5;
    let _e187 = sat(-(dot(_e183, _e184)));
    edge_1 = pow((1f - _e187), 2.24f);
    let _e194 = mu_9;
    let _e195 = sat(_e194);
    exposureDay = (0.385f + (0.702f * sqrt(_e195)));
    let _e200 = tex_2;
    let _e209 = exposureDay;
    let _e211 = sun;
    col_1 = (_e200 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e209), vec3(_e211)));
    let _e216 = mwStorm;
    if (_e216.z > 0f) {
        {
            let _e220 = col_1;
            let _e227 = mwStorm;
            let _e233 = tex_2;
            col_1 = (_e220 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e227.w)) * (1.12f - (0.52f * _e233.x))));
        }
    } else {
        let _e239 = giantType;
        if (_e239 == 4i) {
            {
                let _e242 = tex_2;
                let _e245 = sun;
                col_1 = (_e242 * (0.46f + (0.46f * _e245)));
                let _e249 = col_1;
                let _e254 = mu_9;
                let _e255 = sat(_e254);
                let _e257 = sun;
                col_1 = (_e249 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e255) * _e257));
            }
        } else {
            let _e260 = giantType;
            if (_e260 == 10i) {
                {
                    let _e263 = col_1;
                    let _e270 = sun;
                    col_1 = (_e263 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e270))));
                }
            } else {
                let _e275 = giantType;
                let _e278 = giantType;
                if ((_e275 >= 5i) && (_e278 <= 8i)) {
                    {
                        let _e282 = col_1;
                        let _e289 = giantType;
                        let _e298 = tex_2;
                        col_1 = (_e282 + ((vec3<f32>(0.184f, 0.048f, 0.013f) * (0.47f + (0.23f * f32((_e289 - 5i))))) * (1.17f - (0.67f * _e298.x))));
                    }
                }
            }
        }
    }
    let _e304 = gasRim();
    rim_2 = _e304;
    let _e306 = col_1;
    let _e307 = rim_2;
    let _e310 = sun;
    let _e314 = edge_1;
    col_1 = mix(_e306, (_e307 * (0.104f + (0.827f * _e310))), vec3((_e314 * 0.56f)));
    let _e319 = col_1;
    let _e320 = rim_2;
    let _e323 = edge_1;
    let _e327 = sun;
    col_1 = (_e319 + (((_e320 * 0.24f) * pow(_e323, 4f)) * _e327));
    let _e330 = col_1;
    return _e330;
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
    let _e166 = uv_39;
    let _e167 = readMap(pv_albedo_texture, pv_albedo_sampler, _e166);
    a_19 = _e167.xyz;
    let _e173 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e173));
    let _e177 = n_8;
    let _e181 = n_8;
    east_1 = normalize((vec3<f32>(-(_e177.z), 0f, _e181.x) + vec3(0.000001f)));
    let _e189 = n_8;
    let _e192 = n_8;
    let _e196 = n_8;
    let _e198 = n_8;
    let _e202 = n_8;
    let _e205 = n_8;
    north = normalize(vec3<f32>((-(_e189.x) * _e192.y), (1f - (_e196.y * _e198.y)), (-(_e202.z) * _e205.y)));
    let _e217 = uv_39;
    let _e225 = tile(_e217, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e225;
    if false {
        {
            let _e230 = uv_39;
            let _e231 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e230);
            let _e233 = detailMap_2;
            let _e235 = localW;
            slope = mix(_e231.xy, _e233.xy, vec2(_e235));
            let _e239 = slope;
            grad = ((_e239 - vec2(0.502f)) * 2.83f);
            let _e245 = a_19;
            let _e251 = detailMap_2;
            let _e253 = localW;
            albedoValue = mix(dot(_e245, vec3<f32>(0.3f, 0.57f, 0.13f)), _e251.z, _e253);
            let _e256 = albedoValue;
            a_19 = (vec3(_e256) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e263 = uv_39;
            let _e264 = texel;
            let _e269 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e263 + vec2<f32>(_e264.x, 0f)));
            let _e271 = a_19;
            let _e274 = uv_39;
            let _e276 = texel;
            let _e280 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e274 + vec2<f32>(0f, _e276.y)));
            let _e282 = a_19;
            grad = (vec2<f32>((_e269.y - _e271.y), (_e280.y - _e282.y)) * 0.78f);
            let _e288 = a_19;
            let _e289 = detailMap_2;
            let _e291 = localW;
            a_19 = mix(_e288, _e289.xyz, vec3(_e291));
            if false {
                let _e307 = a_19;
                a_19 = max(vec3(0.015f), (((_e307 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e317 = uv_39;
    let _e322 = fbm_1((_e317 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e322;
    let _e324 = uv_39;
    let _e329 = rockNoise;
    let _e334 = fbm_1(((_e324 * vec2<f32>(7150f, 3575f)) + vec2((_e329 * 0.9f))));
    terrain = _e334;
    let _e336 = a_19;
    let _e338 = terrain;
    let _e342 = near_1;
    let _e348 = rockNoise;
    let _e353 = near_1;
    a_19 = (_e336 * ((1f + ((_e338 - 0.5f) * (0.17f + (_e342 * 0.5f)))) + (((_e348 - 0.5f) * 0.31f) * _e353)));
    let _e357 = n_8;
    let _e358 = east_1;
    let _e359 = grad;
    let _e363 = north;
    let _e364 = grad;
    materialN = normalize(((_e357 - (_e358 * _e359.x)) - (_e363 * _e364.y)));
    let _e373 = detail_1;
    if (false && _e373) {
        {
            let _e375 = uv_39;
            let _e380 = fbm_1((_e375 * vec2<f32>(5450f, 2725f)));
            ejecta = _e380;
            let _e382 = a_19;
            let _e385 = ejecta;
            a_19 = (_e382 * (0.9f + (0.2f * _e385)));
        }
    }
    let _e389 = light;
    let _e390 = materialN;
    diff_1 = dot(_e389, _e390);
    let _e397 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e397 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e408 = mu_11;
    let _e410 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e408) * _e410);
    let _e415 = diff_1;
    let _e419 = diff_1;
    let _e423 = dir_7;
    let _e424 = n_8;
    let _e431 = sat(((1.68f * max(0f, _e415)) / ((max(0f, _e419) - min(-0.03f, dot(_e423, _e424))) + 0.01f)));
    lunar = _e431;
    let _e433 = diff_1;
    let _e434 = sat(_e433);
    let _e436 = lunar;
    if false {
        local_37 = 0.43f;
    } else {
        local_37 = 0.18f;
    }
    let _e443 = local_37;
    term = mix(sqrt(_e434), _e436, _e443);
    if false {
        let _e449 = term;
        let _e454 = grad;
        term = (_e449 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e454)))));
    }
    let _e461 = dir_7;
    let _e462 = n_8;
    let _e465 = sat(-(dot(_e461, _e462)));
    fresnel = pow((1f - _e465), 3f);
    if false {
        {
            let _e475 = a_19;
            let _e482 = a_19;
            a_19 = ((max(vec3(0.015f), (_e475 - vec3(0.27f))) * 1.23f) + (min(_e482, vec3(0.27f)) * 0.96f));
            let _e489 = a_19;
            a_19 = (pow(_e489, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e498 = a_19;
            let _e506 = a_19;
            let _e508 = a_19;
            a_19 = mix(_e498, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e506.x - _e508.y)))));
        }
    }
    if false {
        let _e518 = a_19;
        let _e524 = a_19;
        let _e533 = a_19;
        a_19 = mix((_e518 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e524 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e533.y)) * 0.81f)));
    }
    if false {
        let _e544 = a_19;
        a_19 = (_e544 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    if false {
        let _e553 = a_19;
        a_19 = (_e553 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e559 = a_19;
    let _e560 = night_1;
    let _e562 = sun_1;
    let _e564 = term;
    col_2 = (_e559 * (_e560 + (((1.14f * _e562) * _e564) * vec3<f32>(1.04f, 1f, 0.96f))));
    if false {
        {
            let _e580 = a_19;
            let _e586 = terrain;
            let _e587 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e580.y)) * smoothstep(0.49f, 0.68f, (_e586 + (_e587 * 0.16f))));
            let _e594 = col_2;
            let _e599 = hot;
            col_2 = (_e594 + (vec3<f32>(1f, 0.215f, 0.026f) * _e599));
            let _e602 = col_2;
            let _e607 = fresnel;
            let _e609 = sun_1;
            col_2 = (_e602 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e607) * _e609) * 0.6f));
        }
    }
    let _e614 = col_2;
    return _e614;
}

fn kink(t_8: f32, seed_2: f32) -> f32 {
    var t_9: f32;
    var seed_3: f32;
    var p_40: vec2<f32>;
    var v_2: f32;

    t_9 = t_8;
    seed_3 = seed_2;
    let _e160 = t_9;
    let _e163 = seed_3;
    p_40 = vec2<f32>((_e160 * 6f), _e163);
    let _e166 = p_40;
    let _e171 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e166 / vec2(256f)), 0f);
    v_2 = (_e171.x - 0.5f);
    let _e176 = v_2;
    let _e178 = p_40;
    let _e181 = seed_3;
    let _e188 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e178 * 3.4f) + vec2(_e181)) / vec2(256f)), 0f);
    v_2 = (_e176 + (0.45f * (_e188.y - 0.5f)));
    let _e194 = v_2;
    let _e196 = p_40;
    let _e199 = seed_3;
    let _e206 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e196 * 12f) + vec2(_e199)) / vec2(256f)), 0f);
    v_2 = (_e194 + (0.19f * (_e206.z - 0.5f)));
    let _e212 = v_2;
    return _e212;
}

fn lineDistance(p_41: vec2<f32>, a_20: vec2<f32>, b_5: vec2<f32>) -> f32 {
    var p_42: vec2<f32>;
    var a_21: vec2<f32>;
    var b_6: vec2<f32>;
    var d_4: vec2<f32>;

    p_42 = p_41;
    a_21 = a_20;
    b_6 = b_5;
    let _e162 = b_6;
    let _e163 = a_21;
    d_4 = (_e162 - _e163);
    let _e166 = p_42;
    let _e167 = a_21;
    let _e169 = d_4;
    let _e170 = p_42;
    let _e171 = a_21;
    let _e173 = d_4;
    let _e175 = d_4;
    let _e176 = d_4;
    let _e179 = sat((dot((_e170 - _e171), _e173) / dot(_e175, _e176)));
    return length(((_e166 - _e167) - (_e169 * _e179)));
}

fn trunk_1(t_10: f32, seed_4: f32) -> f32 {
    var t_11: f32;
    var seed_5: f32;

    t_11 = t_10;
    seed_5 = seed_4;
    let _e161 = t_11;
    let _e162 = seed_5;
    let _e163 = kink(_e161, _e162);
    let _e166 = t_11;
    return ((0.31f * _e163) + (0.16f * (_e166 - 0.5f)));
}

fn forkDistance(p_43: vec2<f32>, seed_6: f32) -> f32 {
    var p_44: vec2<f32>;
    var seed_7: f32;
    var t_12: f32;
    var u_4: f32;
    var closest_1: f32;
    var i_3: i32 = 0i;
    var local_38: f32;
    var side: f32;
    var root: f32;
    var span: f32;
    var q_10: f32;
    var r_11: f32;
    var key: f32;
    var origin_3: f32;
    var a_22: vec2<f32>;
    var b_7: vec2<f32>;

    p_44 = p_43;
    seed_7 = seed_6;
    let _e162 = p_44;
    p_44.y = (0.5f - _e162.y);
    let _e165 = p_44;
    t_12 = (clamp(floor((_e165.y * 96f)), 0f, 95f) / 96f);
    let _e176 = t_12;
    u_4 = (_e176 + 0.010416667f);
    let _e182 = p_44;
    let _e183 = t_12;
    let _e184 = seed_7;
    let _e185 = trunk_1(_e183, _e184);
    let _e186 = t_12;
    let _e188 = u_4;
    let _e189 = seed_7;
    let _e190 = trunk_1(_e188, _e189);
    let _e191 = u_4;
    let _e193 = lineDistance(_e182, vec2<f32>(_e185, _e186), vec2<f32>(_e190, _e191));
    closest_1 = _e193;
    loop {
        let _e197 = i_3;
        if !((_e197 < 3i)) {
            break;
        }
        {
            let _e204 = i_3;
            if (_e204 == 1i) {
                local_38 = -1f;
            } else {
                local_38 = 1f;
            }
            let _e211 = local_38;
            side = _e211;
            let _e215 = i_3;
            root = ((17f + (17f * f32(_e215))) / 96f);
            let _e224 = i_3;
            span = (0.245f + (0.055f * f32(_e224)));
            let _e229 = p_44;
            let _e231 = root;
            let _e235 = span;
            q_10 = (clamp(floor((((_e229.y - _e231) * 32f) / _e235)), 0f, 31f) / 32f);
            let _e244 = q_10;
            r_11 = (_e244 + 0.03125f);
            let _e250 = seed_7;
            let _e252 = i_3;
            key = (_e250 + (7f * f32((_e252 + 1i))));
            let _e259 = root;
            let _e260 = seed_7;
            let _e261 = trunk_1(_e259, _e260);
            origin_3 = _e261;
            let _e263 = origin_3;
            let _e264 = side;
            let _e265 = q_10;
            let _e269 = q_10;
            let _e270 = key;
            let _e271 = kink(_e269, _e270);
            let _e276 = root;
            let _e277 = q_10;
            let _e278 = span;
            a_22 = vec2<f32>((_e263 + ((_e264 * _e265) * (0.278f + (0.187f * _e271)))), (_e276 + (_e277 * _e278)));
            let _e283 = origin_3;
            let _e284 = side;
            let _e285 = r_11;
            let _e289 = r_11;
            let _e290 = key;
            let _e291 = kink(_e289, _e290);
            let _e296 = root;
            let _e297 = r_11;
            let _e298 = span;
            b_7 = vec2<f32>((_e283 + ((_e284 * _e285) * (0.278f + (0.187f * _e291)))), (_e296 + (_e297 * _e298)));
            let _e303 = closest_1;
            let _e304 = p_44;
            let _e305 = a_22;
            let _e306 = b_7;
            let _e307 = lineDistance(_e304, _e305, _e306);
            let _e309 = q_10;
            let _e314 = q_10;
            let _e315 = q_10;
            closest_1 = min(_e303, ((_e307 * (1.72f + (_e309 * 2.7f))) + ((_e314 * _e315) * 0.011f)));
        }
        continuing {
            let _e201 = i_3;
            i_3 = (_e201 + 1i);
        }
    }
    let _e321 = closest_1;
    return _e321;
}

fn discharge(ray_5: vec3<f32>, z_1: f32, bars: f32, strikeDepth: ptr<function, f32>) -> vec4<f32> {
    var ray_6: vec3<f32>;
    var z_2: f32;
    var bars_1: f32;
    var event: f32;
    var interval: f32 = 1.2566371f;
    var aligned: bool;
    var local_39: f32;
    var phase_4: f32;
    var local_40: f32;
    var az: f32;
    var sector_1: f32;
    var seed_8: vec3<f32>;
    var angle: f32;
    var weight_1: f32;
    var lateral: f32;
    var radial_1: f32;
    var depth: f32;
    var lift: f32;
    var p_45: vec2<f32>;
    var local_41: f32;
    var glow: f32;
    var spark: f32 = 0f;
    var local_42: f32;
    var d_5: f32;
    var taper: f32;

    ray_6 = ray_5;
    z_2 = z_1;
    bars_1 = bars;
    let _e163 = time;
    event = floor((_e163 / 4.5f));
    let _e174 = axisY;
    aligned = (_e174.y > 0.9999f);
    let _e179 = giantType;
    let _e182 = giantType;
    if ((_e179 == 1i) || (_e182 == 2i)) {
        local_39 = 0.59f;
    } else {
        local_39 = 0.467f;
    }
    let _e189 = local_39;
    phase_4 = _e189;
    let _e191 = aligned;
    if _e191 {
        let _e192 = giantType;
        if (_e192 == 5i) {
            local_40 = 0.146f;
        } else {
            local_40 = 0.057f;
        }
        let _e198 = local_40;
        phase_4 = _e198;
    }
    let _e199 = ray_6;
    let _e201 = ray_6;
    let _e206 = phase_4;
    let _e208 = event;
    let _e210 = (_e206 + (0.91f * _e208));
    az = (atan2(_e199.y, (_e201.x + 0.0000001f)) + (_e210 - (floor((_e210 / 6.2831855f)) * 6.2831855f)));
    let _e220 = az;
    let _e221 = interval;
    sector_1 = floor(((_e220 / _e221) + 0.5f));
    let _e227 = sector_1;
    let _e235 = event;
    let _e238 = giantType;
    let _e248 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (vec2<f32>(((_e227 - (floor((_e227 / 5f)) * 5f)) * 37.4f), ((_e235 * 13.8f) + (f32(_e238) * 37.9f))) / vec2(256f)), 0f);
    seed_8 = _e248.xyz;
    let _e251 = az;
    let _e252 = sector_1;
    let _e253 = interval;
    let _e257 = seed_8;
    angle = ((_e251 - (_e252 * _e253)) + (0.19f * (_e257.x - 0.5f)));
    let _e267 = az;
    let _e268 = interval;
    let _e270 = sector_1;
    weight_1 = (1f - smoothstep(0.325f, 0.498f, abs(((_e267 / _e268) - _e270))));
    let _e276 = angle;
    let _e278 = ray_6;
    lateral = (sin(_e276) * length(_e278.xy));
    let _e284 = angle;
    let _e286 = ray_6;
    radial_1 = max(0.01f, (cos(_e284) * length(_e286.xy)));
    let _e294 = seed_8;
    depth = mix(8f, 23f, _e294.x);
    let _e298 = z_2;
    let _e309 = seed_8;
    lift = (clamp(((-(_e298) * 0.008f) - 0.104f), -0.54f, 0.15f) + (0.37f * (_e309.y - 0.5f)));
    let _e316 = depth;
    let _e317 = radial_1;
    (*strikeDepth) = (_e316 / _e317);
    let _e319 = lateral;
    let _e320 = ray_6;
    let _e323 = radial_1;
    let _e327 = lift;
    let _e332 = seed_8;
    p_45 = (((vec2<f32>(_e319, _e320.z) / vec2(_e323)) - vec2<f32>(0f, _e327)) / vec2((0.51f + (0.27f * _e332.z))));
    let _e340 = seed_8;
    let _e345 = turn((1.03f * (_e340.z - 0.5f)));
    let _e346 = p_45;
    p_45 = (_e345 * _e346);
    let _e349 = p_45;
    let _e351 = seed_8;
    if (_e351.y > 0.5f) {
        local_41 = 1f;
    } else {
        local_41 = -1f;
    }
    let _e359 = local_41;
    p_45.x = (_e349.x * _e359);
    let _e363 = p_45;
    let _e365 = sq(_e363.x);
    let _e368 = p_45;
    let _e370 = sq(_e368.y);
    glow = exp(((-2.65f * _e365) - (1.12f * _e370)));
    let _e377 = p_45;
    let _e382 = p_45;
    let _e388 = bars_1;
    if (((abs(_e377.x) < 0.65f) && (abs(_e382.y) < 0.64f)) && (_e388 < 115f)) {
        {
            let _e392 = p_45;
            let _e393 = seed_8;
            let _e397 = aligned;
            if _e397 {
                let _e398 = giantScale;
                local_42 = (_e398 * 37f);
            } else {
                local_42 = 0f;
            }
            let _e403 = local_42;
            let _e405 = forkDistance(_e392, ((_e393.y * 253.4f) + _e403));
            d_5 = _e405;
            let _e410 = p_45;
            taper = (1f - smoothstep(0.26f, 0.53f, abs(_e410.y)));
            let _e417 = d_5;
            let _e424 = d_5;
            let _e432 = d_5;
            let _e439 = taper;
            let _e441 = storm;
            spark = (((((2.06f * exp((-(_e417) * 492f))) + (0.71f * exp((-(_e424) * 138f)))) + (0.21f * exp((-(_e432) * 29f)))) * _e439) * _e441);
            let _e443 = spark;
            let _e447 = bars_1;
            spark = (_e443 * (1f - smoothstep(27f, 115f, _e447)));
        }
    }
    let _e451 = spark;
    let _e452 = glow;
    let _e453 = depth;
    let _e454 = weight_1;
    let _e457 = seed_8;
    return vec4<f32>(_e451, _e452, _e453, (_e454 * mix(0.61f, 1f, _e457.z)));
}

fn columnResponse(color: vec3<f32>) -> vec3<f32> {
    var color_1: vec3<f32>;
    var peak: f32;

    color_1 = color;
    let _e158 = color_1;
    let _e160 = color_1;
    let _e162 = color_1;
    peak = max(_e158.x, max(_e160.y, _e162.z));
    let _e167 = color_1;
    let _e171 = peak;
    return (_e167 / vec3((1f + (0.82f * max(0f, (_e171 - 0.792f))))));
}

fn giantSky(rd: vec3<f32>, distant: vec3<f32>, hit: bool, dist_8: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var distant_1: vec3<f32>;
    var hit_1: bool;
    var dist_9: f32;
    var stretch_1: f32;
    var altitudeKm: f32;
    var entry: f32;
    var n_9: vec3<f32>;
    var east_2: vec3<f32>;
    var north_1: vec3<f32>;
    var ray_7: vec3<f32>;
    var lamp_3: vec3<f32>;
    var vy: f32;
    var sunElevation: f32;
    var day_1: f32;
    var forward: f32;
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
    var spot_2: f32;
    var stain: f32;
    var local_43: vec3<f32>;
    var local_44: vec3<f32>;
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
    var local_45: f32;
    var vapor: f32;
    var strikeDepth_1: f32 = 0f;
    var bolt: vec4<f32> = vec4(0f);
    var flash: f32;
    var cold: vec3<f32>;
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
    var local_46: i32;
    var count: i32;
    var i_4: i32 = 0i;
    var center_3: f32;
    var spread_1: f32;
    var t_13: f32;
    var stepKm: f32;
    var len: f32;
    var h_6: f32;
    var coord_1: vec3<f32>;
    var cells_1: f32;
    var ridge: vec3<f32>;
    var pockets: f32;
    var cu_1: vec3<f32>;
    var lobes: vec2<f32>;
    var local_47: f32;
    var wisps: f32;
    var local_48: f32;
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
    var ridge_1: f32;
    var drift_2: vec3<f32>;
    var line: f32;
    var veil_1: f32;
    var tower_1: f32;
    var particle: f32;
    var fog: f32;
    var tau: f32;
    var shade_2: f32;
    var ahead_1: vec2<f32>;
    var local_49: f32;
    var extinction: f32;
    var softShadow: f32;
    var lit: f32;
    var sunward_1: vec4<f32>;
    var relief_2: f32;
    var particles: vec3<f32>;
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
    var result: vec3<f32>;
    var through: f32;

    rd_1 = rd;
    distant_1 = distant;
    hit_1 = hit;
    dist_9 = dist_8;
    let _e165 = giantScale;
    stretch_1 = max(0.1f, _e165);
    let _e168 = altitude;
    let _e171 = stretch_1;
    altitudeKm = ((_e168 * 0.001f) / _e171);
    let _e177 = altitudeKm;
    entry = (1f - smoothstep(28f, 170f, _e177));
    let _e181 = entry;
    if (_e181 < 0.002f) {
        let _e184 = distant_1;
        return _e184;
    }
    let _e185 = eye_3;
    let _e188 = flatten;
    n_9 = normalize((_e185 * vec3<f32>(1f, (1f / _e188), 1f)));
    let _e195 = n_9;
    let _e199 = n_9;
    east_2 = normalize(vec3<f32>(-(_e195.z), 0.000001f, _e199.x));
    let _e204 = east_2;
    let _e205 = n_9;
    north_1 = normalize(cross(_e204, _e205));
    let _e209 = rd_1;
    let _e210 = east_2;
    let _e212 = rd_1;
    let _e213 = north_1;
    let _e215 = rd_1;
    let _e216 = n_9;
    ray_7 = vec3<f32>(dot(_e209, _e210), dot(_e212, _e213), dot(_e215, _e216));
    let _e220 = light;
    let _e221 = east_2;
    let _e223 = light;
    let _e224 = north_1;
    let _e226 = light;
    let _e227 = n_9;
    lamp_3 = vec3<f32>(dot(_e220, _e221), dot(_e223, _e224), dot(_e226, _e227));
    let _e231 = ray_7;
    vy = clamp(_e231.z, -1f, 1f);
    let _e238 = lamp_3;
    sunElevation = _e238.z;
    let _e244 = sunElevation;
    let _e246 = sunlit;
    day_1 = (smoothstep(-0.19f, 0.24f, _e244) * _e246);
    let _e249 = rd_1;
    let _e250 = light;
    let _e252 = sat(dot(_e249, _e250));
    forward = _e252;
    let _e254 = pressure;
    bars_2 = (_e254 * 0.00001f);
    let _e259 = sunElevation;
    let _e263 = sat((abs(_e259) * 2f));
    twilight = (1f - _e263);
    let _e267 = vy;
    horizon_1 = (1f - abs(_e267));
    let _e272 = bars_2;
    optical = exp((-(max(0f, (_e272 - 0.18f))) * 0.312f));
    let _e283 = bars_2;
    deep_2 = smoothstep(3f, 28f, _e283);
    let _e288 = bars_2;
    abyss = smoothstep(25f, 245f, _e288);
    let _e293 = altitudeKm;
    loft = smoothstep(3f, 92f, _e293);
    let _e321 = giantType;
    if (_e321 == 0i) {
        {
            let _e324 = eye_3;
            let _e326 = uvmap(normalize(_e324));
            let _e333 = stormOffset(_e326, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.033f, 0.043f));
            oval_3 = _e333;
            let _e338 = oval_3;
            spot_2 = (1f - smoothstep(0.41f, 0.89f, length(_e338)));
            let _e343 = spot_2;
            let _e347 = bars_2;
            stain = (_e343 * (1f - smoothstep(0.85f, 3.8f, _e347)));
            let _e352 = highIce;
            let _e357 = stain;
            highIce = mix(_e352, vec3<f32>(1f, 0.571f, 0.343f), vec3(_e357));
            let _e360 = middle_1;
            let _e365 = stain;
            middle_1 = mix(_e360, vec3<f32>(0.842f, 0.348f, 0.206f), vec3(_e365));
            let _e368 = haze_1;
            let _e373 = stain;
            haze_1 = mix(_e368, vec3<f32>(0.862f, 0.356f, 0.173f), vec3(_e373));
        }
    }
    let _e376 = giantType;
    let _e379 = giantType;
    if ((_e376 == 1i) || (_e379 == 11i)) {
        {
            haze_1 = vec3<f32>(0.85f, 0.634f, 0.365f);
            upper = vec3<f32>(0.227f, 0.335f, 0.411f);
            highIce = vec3<f32>(1f, 0.959f, 0.804f);
            middle_1 = vec3<f32>(0.891f, 0.684f, 0.438f);
            lower = vec3<f32>(0.647f, 0.572f, 0.451f);
            let _e403 = giantType;
            if (_e403 == 11i) {
                {
                    let _e406 = haze_1;
                    haze_1 = (_e406 * vec3<f32>(1f, 0.74f, 0.53f));
                    let _e412 = middle_1;
                    middle_1 = (_e412 * vec3<f32>(1f, 0.8f, 0.59f));
                }
            }
        }
    } else {
        let _e418 = giantType;
        let _e421 = giantType;
        let _e425 = giantType;
        if (((_e418 == 2i) || (_e421 == 3i)) || (_e425 == 10i)) {
            {
                let _e429 = giantType;
                if (_e429 == 2i) {
                    local_44 = vec3<f32>(0.31f, 0.761f, 0.834f);
                } else {
                    let _e436 = giantType;
                    if (_e436 == 3i) {
                        local_43 = vec3<f32>(0.147f, 0.401f, 0.818f);
                    } else {
                        local_43 = vec3<f32>(0.082f, 0.201f, 0.671f);
                    }
                    let _e448 = local_43;
                    local_44 = _e448;
                }
                let _e450 = local_44;
                haze_1 = _e450;
                let _e451 = haze_1;
                upper = (_e451 * vec3<f32>(0.21f, 0.41f, 0.69f));
                let _e457 = haze_1;
                highIce = mix(_e457, vec3(1f), vec3(0.78f));
                let _e463 = haze_1;
                middle_1 = mix(_e463, vec3<f32>(0.54f, 0.656f, 0.741f), vec3(0.29f));
                lower = vec3<f32>(0.36f, 0.421f, 0.591f);
            }
        } else {
            let _e475 = giantType;
            if (_e475 == 9i) {
                {
                    upper = vec3<f32>(0.039f, 0.149f, 0.27f);
                    haze_1 = vec3<f32>(0.188f, 0.561f, 0.646f);
                    highIce = vec3<f32>(0.772f, 0.957f, 0.939f);
                    middle_1 = vec3<f32>(0.966f, 0.661f, 0.355f);
                    lower = vec3<f32>(0.341f, 0.49f, 0.727f);
                }
            } else {
                let _e498 = giantType;
                if (_e498 >= 4i) {
                    {
                        upper = vec3<f32>(0.205f, 0.118f, 0.218f);
                        haze_1 = vec3<f32>(0.735f, 0.316f, 0.145f);
                        highIce = vec3<f32>(0.954f, 0.721f, 0.554f);
                        middle_1 = vec3<f32>(0.78f, 0.371f, 0.211f);
                        lower = vec3<f32>(0.486f, 0.226f, 0.199f);
                        let _e521 = giantType;
                        if (_e521 == 5i) {
                            {
                                highIce = vec3<f32>(0.882f, 0.81f, 0.738f);
                                middle_1 = vec3<f32>(0.56f, 0.415f, 0.346f);
                                haze_1 = vec3<f32>(0.527f, 0.349f, 0.295f);
                            }
                        } else {
                            let _e536 = giantType;
                            if (_e536 == 6i) {
                                {
                                    highIce = vec3<f32>(1f, 0.823f, 0.568f);
                                    middle_1 = vec3<f32>(0.796f, 0.449f, 0.25f);
                                    haze_1 = vec3<f32>(0.825f, 0.432f, 0.191f);
                                }
                            } else {
                                let _e551 = giantType;
                                if (_e551 == 7i) {
                                    {
                                        let _e554 = highIce;
                                        highIce = (_e554 * vec3<f32>(0.86f, 0.81f, 1.33f));
                                        let _e560 = haze_1;
                                        haze_1 = (_e560 * vec3<f32>(0.89f, 0.82f, 1.55f));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e566 = mwStorm;
    if (_e566.z > 0f) {
        {
            let _e570 = tint_1;
            dye_1 = sqrt(_e570);
            let _e573 = haze_1;
            let _e574 = dye_1;
            haze_1 = mix(_e573, _e574, vec3(0.46f));
            let _e578 = middle_1;
            let _e579 = dye_1;
            middle_1 = mix(_e578, _e579, vec3(0.51f));
            let _e583 = highIce;
            let _e584 = dye_1;
            highIce = mix(_e583, mix(_e584, vec3(1f), vec3(0.62f)), vec3(0.44f));
        }
    }
    let _e595 = hit_1;
    let _e596 = altitudeKm;
    if (_e595 && (_e596 > 3f)) {
        {
            let _e602 = altitudeKm;
            let _e606 = vy;
            let _e610 = day_1;
            let _e611 = sat(_e610);
            transfer = ((smoothstep(3f, 39f, _e602) * smoothstep(0.02f, 0.31f, -(_e606))) * _e611);
            let _e614 = distant_1;
            value_8 = dot(_e614, vec3<f32>(0.265f, 0.618f, 0.117f));
            let _e621 = distant_1;
            let _e623 = value_8;
            chroma = clamp((_e621 / vec3(max(0.036f, _e623))), vec3(0.39f), vec3(1.53f));
            let _e633 = highIce;
            let _e636 = chroma;
            let _e638 = transfer;
            highIce = (_e633 * mix(vec3(1f), _e636, vec3((0.62f * _e638))));
            let _e643 = middle_1;
            let _e646 = chroma;
            let _e648 = transfer;
            middle_1 = (_e643 * mix(vec3(1f), _e646, vec3((0.32f * _e648))));
            let _e654 = transfer;
            let _e656 = value_8;
            weatherBias = ((0.063f * _e654) * (_e656 - 0.51f));
        }
    }
    let _e660 = eye_3;
    let _e662 = uvmap(normalize(_e660));
    let _e663 = advectedWeather(_e662);
    advected_1 = _e663;
    let _e668 = bars_2;
    cloudTop = (1f - smoothstep(1.7f, 11f, _e668));
    let _e672 = weatherBias;
    let _e674 = cloudTop;
    let _e676 = advected_1;
    let _e679 = advected_1;
    weatherBias = (_e672 + ((0.059f * _e674) * (_e676.x + (0.28f * _e679.y))));
    let _e685 = highIce;
    let _e688 = cloudTop;
    let _e690 = advected_1;
    highIce = (_e685 * (1f + ((0.078f * _e688) * _e690.z)));
    let _e697 = airTemperature;
    heat_1 = smoothstep(690f, 2080f, _e697);
    let _e710 = airTemperature;
    thermal = mix(vec3<f32>(0.64f, 0.103f, 0.024f), vec3<f32>(0.84f, 0.376f, 0.159f), vec3(smoothstep(1690f, 3180f, _e710)));
    let _e715 = thermal;
    let _e722 = airTemperature;
    thermal = mix(_e715, vec3<f32>(0.839f, 0.759f, 0.649f), vec3(smoothstep(2890f, 6230f, _e722)));
    let _e726 = thermal;
    let _e733 = airTemperature;
    thermal = mix(_e726, vec3<f32>(0.546f, 0.66f, 0.874f), vec3(smoothstep(6220f, 15100f, _e733)));
    let _e737 = heat_1;
    let _e738 = thermal;
    emitted = (_e737 * _e738);
    let _e743 = day_1;
    let _e748 = optical;
    illumination_1 = ((0.106f + (0.904f * _e743)) * (0.136f + (0.864f * _e748)));
    let _e753 = haze_1;
    let _e754 = middle_1;
    let _e759 = bars_2;
    low = mix(_e753, (_e754 * 0.73f), vec3(smoothstep(0.35f, 2.4f, _e759)));
    let _e764 = upper;
    let _e765 = low;
    let _e769 = loft;
    let _e773 = low;
    let _e774 = highIce;
    let _e775 = loft;
    let _e782 = vy;
    sky = mix(mix(_e764, (_e765 * 0.58f), vec3((1f - _e769))), mix(_e773, _e774, vec3(_e775)), vec3((1f - smoothstep(-0.21f, 0.86f, _e782))));
    let _e788 = sky;
    let _e789 = horizon_1;
    let _e792 = highIce;
    let _e796 = forward;
    let _e799 = highIce;
    sky = (_e788 + (((pow(_e789, 4f) * _e792) * 0.22f) + ((pow(_e796, 17f) * _e799) * 0.38f)));
    let _e805 = sky;
    let _e806 = twilight;
    let _e807 = horizon_1;
    sky = (_e805 + ((_e806 * pow(_e807, 2f)) * vec3<f32>(0.22f, 0.063f, 0.024f)));
    let _e817 = sky;
    let _e818 = illumination_1;
    sky = (_e817 * _e818);
    let _e820 = sky;
    let _e826 = lower;
    let _e828 = day_1;
    let _e831 = deep_2;
    sky = mix(_e820, (vec3<f32>(0.016f, 0.022f, 0.038f) + ((0.029f * _e826) * _e828)), vec3(_e831));
    let _e834 = sky;
    let _e837 = abyss;
    let _e841 = emitted;
    sky = ((_e834 * (1f - (0.55f * _e837))) + _e841);
    let _e843 = hit_1;
    let _e844 = altitudeKm;
    if (_e843 && (_e844 > 7f)) {
        {
            let _e850 = altitudeKm;
            let _e855 = dist_9;
            let _e856 = radius;
            let _e860 = stretch_1;
            farLayer = (smoothstep(7f, 102f, _e850) * (1f - smoothstep(85f, 560f, (((_e855 * _e856) * 0.001f) / _e860))));
            let _e866 = farLayer;
            let _e869 = vy;
            farLayer = (_e866 * smoothstep(0.01f, 0.17f, -(_e869)));
            let _e873 = sky;
            let _e874 = distant_1;
            let _e875 = farLayer;
            sky = mix(_e873, _e874, vec3((_e875 * 0.76f)));
        }
    }
    let _e883 = bars_2;
    equivalent = (92.4f * (1f - pow(max(0.0001f, _e883), 0.285714f)));
    let _e890 = altitudeKm;
    let _e891 = equivalent;
    let _e894 = bars_2;
    z_3 = mix(_e890, _e891, smoothstep(0.04f, 0.44f, _e894));
    let _e898 = radius;
    let _e901 = stretch_1;
    span_1 = ((_e898 * 0.001f) / _e901);
    let _e906 = z_3;
    if (_e906 > 43f) {
        {
            let _e909 = span_1;
            let _e910 = vy;
            fall = (_e909 * _e910);
            let _e913 = fall;
            let _e914 = fall;
            let _e917 = span_1;
            let _e919 = z_3;
            det = ((_e913 * _e914) - ((2f * _e917) * (_e919 - 43f)));
            let _e925 = vy;
            let _e928 = det;
            if ((_e925 >= 0f) || (_e928 <= 0f)) {
                let _e932 = distant_1;
                let _e933 = sky;
                let _e934 = columnResponse(_e933);
                let _e935 = entry;
                return mix(_e932, _e934, vec3(_e935));
            }
            let _e939 = z_3;
            let _e943 = vy;
            let _e945 = det;
            let _e947 = span_1;
            start = ((2f * (_e939 - 43f)) / (-(_e943) + (sqrt(_e945) / _e947)));
            let _e951 = start;
            if (_e951 > 610f) {
                let _e954 = distant_1;
                let _e955 = sky;
                let _e956 = columnResponse(_e955);
                let _e957 = entry;
                return mix(_e954, _e956, vec3(_e957));
            }
        }
    }
    let _e960 = windPhase;
    let _e962 = turn(-(_e960));
    spin_2 = _e962;
    let _e964 = n_9;
    upwind = _e964;
    let _e966 = upwind;
    let _e968 = spin_2;
    let _e969 = upwind;
    let _e971 = (_e968 * _e969.xz);
    upwind.x = _e971.x;
    upwind.z = _e971.y;
    let _e976 = rd_1;
    let _e978 = vy;
    let _e980 = n_9;
    cloudRay = (_e976 + ((0.68f * _e978) * _e980));
    let _e984 = cloudRay;
    let _e986 = spin_2;
    let _e987 = cloudRay;
    let _e989 = (_e986 * _e987.xz);
    cloudRay.x = _e989.x;
    cloudRay.z = _e989.y;
    let _e994 = light;
    let _e996 = sunElevation;
    let _e998 = n_9;
    skyLight = (_e994 + ((0.68f * _e996) * _e998));
    let _e1002 = skyLight;
    let _e1004 = spin_2;
    let _e1005 = skyLight;
    let _e1007 = (_e1004 * _e1005.xz);
    skyLight.x = _e1007.x;
    skyLight.z = _e1007.y;
    let _e1012 = upwind;
    let _e1013 = span_1;
    let _e1015 = altitudeKm;
    world = (_e1012 * (_e1013 + (1.68f * _e1015)));
    let _e1020 = world;
    cloudOrigin = fract((_e1020 / vec3(131f)));
    let _e1026 = world;
    let _e1028 = (_e1026 * 0.017f);
    let _e1030 = vec3(256f);
    cellOrigin = (_e1028 - (floor((_e1028 / _e1030)) * _e1030));
    let _e1036 = skyLight;
    sunStep = (_e1036 * 0.04274809f);
    let _e1042 = pv_fragCoord;
    let _e1048 = textureSampleLevel(pv_rayOffsets_texture, pv_rayOffsets_sampler, (_e1042.xy / vec2(64f)), 0f);
    jitter = (_e1048 - vec4(0.5f));
    let _e1055 = loft;
    let _e1059 = abyss;
    limit = (mix(74f, 151f, _e1055) * (1f - (0.72f * _e1059)));
    let _e1065 = airSweep;
    let _e1068 = textureDimensions(pv_droplets_texture, 0i);
    cellMip = log2(((max(0.001f, _e1065) * f32(vec3<i32>(_e1068).x)) / 131f));
    let _e1077 = cellMip;
    mainMip = clamp((_e1077 - 0.39f), 0f, 2.2f);
    let _e1084 = cellMip;
    foamMip = clamp((_e1084 + 1.6f), 0f, 2.6f);
    let _e1091 = cellMip;
    fineMip = clamp((_e1091 + 4.08f), 0f, 4f);
    let _e1104 = vy;
    lampCone = (0.49f + (0.94f * (1f - smoothstep(-0.76f, 0.49f, _e1104))));
    let _e1110 = giantType;
    if (_e1110 == 4i) {
        let _e1115 = airTemperature;
        let _e1117 = day_1;
        let _e1118 = sat(_e1117);
        local_45 = (smoothstep(1990f, 2960f, _e1115) * _e1118);
    } else {
        local_45 = 0f;
    }
    let _e1122 = local_45;
    vapor = _e1122;
    let _e1129 = storm;
    if (_e1129 > 0.001f) {
        let _e1132 = ray_7;
        let _e1133 = z_3;
        let _e1134 = bars_2;
        let _e1137 = discharge(_e1132, _e1133, _e1134, (&strikeDepth_1));
        bolt = _e1137;
    }
    let _e1138 = storm;
    let _e1139 = bolt;
    flash = (_e1138 * _e1139.w);
    let _e1147 = gasRim();
    cold = mix(vec3<f32>(0.445f, 0.659f, 1f), _e1147, vec3(0.23f));
    let _e1159 = forward;
    forwardScatter = pow(_e1159, 11f);
    let _e1169 = bars_2;
    let _e1174 = bars_2;
    convection = (smoothstep(0.072f, 0.44f, _e1169) * (1f - smoothstep(3.2f, 9f, _e1174)));
    let _e1179 = convection;
    if (_e1179 > 0.001f) {
        {
            let _e1182 = rd_1;
            let _e1184 = vy;
            let _e1186 = n_9;
            viewLine = (_e1182 - ((0.28f * _e1184) * _e1186));
            let _e1190 = viewLine;
            let _e1192 = spin_2;
            let _e1193 = viewLine;
            let _e1195 = (_e1192 * _e1193.xz);
            viewLine.x = _e1195.x;
            viewLine.z = _e1195.y;
            let _e1200 = upwind;
            let _e1201 = span_1;
            let _e1203 = altitudeKm;
            let _e1210 = viewLine;
            bank = (fract((_e1200 * ((_e1201 + (0.14f * _e1203)) / 113f))) + (_e1210 * 0.54f));
            let _e1215 = bank;
            let _e1217 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1215, 0.16f);
            cap_1 = _e1217.xy;
            let _e1220 = bank;
            let _e1222 = skyLight;
            let _e1226 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1220 + (0.061f * _e1222)), 0.37f);
            rim_3 = _e1226.xy;
            let _e1229 = bank;
            let _e1234 = cap_1;
            let _e1238 = cap_1;
            let _e1245 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1229.yzx * 3f) + vec3<f32>((0.11f * _e1234.x), (0.07f * _e1238.y), 0.21f)), 0.36f);
            fold = _e1245.xy;
            let _e1248 = convection;
            let _e1249 = cap_1;
            crown_1 = (_e1248 * (_e1249.x - 0.46f));
            let _e1255 = cap_1;
            let _e1257 = rim_3;
            let _e1262 = cap_1;
            let _e1264 = rim_3;
            let _e1270 = fold;
            let _e1277 = fold;
            relief_1 = ((((0.78f * (_e1255.x - _e1257.x)) + (0.54f * (_e1262.y - _e1264.y))) + (0.54f * (_e1270.x - 0.46f))) + (0.34f * (_e1277.y - 0.45f)));
            let _e1284 = convection;
            let _e1285 = relief_1;
            let _e1289 = relief_1;
            let _e1291 = relief_1;
            wall = ((_e1284 * _e1285) * inverseSqrt((1f + ((3.4f * _e1289) * _e1291))));
        }
    }
    let _e1296 = detail_1;
    if _e1296 {
        local_46 = 32i;
    } else {
        local_46 = 17i;
    }
    let _e1300 = local_46;
    count = _e1300;
    loop {
        let _e1304 = i_4;
        if !((_e1304 < 32i)) {
            break;
        }
        {
            let _e1311 = i_4;
            let _e1312 = count;
            let _e1314 = depth_1;
            if ((_e1311 >= _e1312) || (_e1314 > 0.992f)) {
                break;
            }
            let _e1318 = i_4;
            let _e1322 = count;
            center_3 = ((f32(_e1318) + 0.5f) / f32(_e1322));
            let _e1330 = center_3;
            let _e1335 = abyss;
            spread_1 = (mix(0.061f, 0.368f, smoothstep(0.031f, 0.71f, _e1330)) * (1f - (0.32f * _e1335)));
            let _e1340 = center_3;
            let _e1341 = i_4;
            let _e1345 = jitter[(_e1341 & 3i)];
            let _e1346 = spread_1;
            let _e1348 = count;
            t_13 = (_e1340 + ((_e1345 * _e1346) / f32(_e1348)));
            let _e1355 = center_3;
            let _e1358 = limit;
            let _e1360 = count;
            stepKm = (((0.23f + (1.54f * _e1355)) * _e1358) / f32(_e1360));
            let _e1364 = start;
            let _e1365 = t_13;
            let _e1368 = t_13;
            let _e1372 = limit;
            len = (_e1364 + ((_e1365 * (0.23f + (0.77f * _e1368))) * _e1372));
            let _e1376 = z_3;
            let _e1377 = vy;
            let _e1378 = len;
            let _e1382 = len;
            let _e1384 = len;
            let _e1387 = vy;
            let _e1388 = vy;
            let _e1392 = span_1;
            h_6 = ((_e1376 + (_e1377 * _e1378)) + ((((0.5f * _e1382) * _e1384) * (1f - (_e1387 * _e1388))) / _e1392));
            let _e1396 = h_6;
            if (_e1396 > 44f) {
                continue;
            }
            let _e1399 = cellOrigin;
            let _e1400 = cloudRay;
            let _e1401 = len;
            coord_1 = (_e1399 + ((_e1400 * _e1401) * 0.017f));
            let _e1407 = coord_1;
            let _e1408 = noise3_(_e1407);
            cells_1 = _e1408;
            let _e1410 = coord_1;
            let _e1413 = cells_1;
            ridge = (((_e1410 * 2f) + vec3((_e1413 * 0.85f))) + vec3<f32>(0.07f, 0.43f, 0.69f));
            let _e1424 = ridge;
            let _e1425 = noise3_(_e1424);
            pockets = _e1425;
            let _e1427 = cloudOrigin;
            let _e1428 = cloudRay;
            let _e1429 = len;
            let _e1435 = pockets;
            let _e1436 = cells_1;
            let _e1437 = pockets;
            let _e1438 = cells_1;
            cu_1 = ((_e1427 + (_e1428 * (_e1429 / 131f))) + (0.051f * vec3<f32>(_e1435, _e1436, (_e1437 - _e1438))));
            let _e1444 = cu_1;
            let _e1445 = mainMip;
            let _e1446 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1444, _e1445);
            lobes = _e1446.xy;
            let _e1449 = detail_1;
            if _e1449 {
                let _e1450 = coord_1;
                let _e1453 = pockets;
                let _e1456 = simTime;
                let _e1462 = noise3_(((_e1450 * 6f) + vec3(((_e1453 * 0.91f) + (_e1456 * 0.0014f)))));
                local_47 = _e1462;
            } else {
                let _e1463 = lobes;
                local_47 = _e1463.y;
            }
            let _e1466 = local_47;
            wisps = _e1466;
            let _e1468 = detail_1;
            if _e1468 {
                let _e1469 = cu_1;
                let _e1474 = lobes;
                let _e1478 = simTime;
                let _e1484 = len;
                let _e1489 = foamMip;
                let _e1492 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1469.yzx * 4f) + vec3<f32>((0.024f * _e1474.x), (0.001f * _e1478), 0f)), clamp(log2((1f + (_e1484 * 0.006f))), _e1489, 3f));
                local_48 = _e1492.y;
            } else {
                let _e1494 = lobes;
                local_48 = _e1494.y;
            }
            let _e1497 = local_48;
            foam = _e1497;
            let _e1500 = cells_1;
            let _e1503 = pockets;
            let _e1507 = wisps;
            let _e1511 = lobes;
            let _e1516 = lobes;
            let _e1521 = foam;
            let _e1524 = weatherBias;
            let _e1527 = crown_1;
            mass = ((((((((0.3f * _e1500) + (0.175f * _e1503)) + (0.069f * _e1507)) + (0.257f * _e1511.x)) + (0.137f * _e1516.y)) + (0.062f * _e1521)) + _e1524) + (0.081f * _e1527));
            let _e1534 = len;
            let _e1539 = abyss;
            nativeWeight = ((1f - smoothstep(23f, 139f, _e1534)) * (1f - (0.49f * _e1539)));
            let _e1544 = cu_1;
            nativeCoord = ((_e1544 * 1.73f) + vec3<f32>(0.31f, 0.17f, 0.43f));
            let _e1553 = mainMip;
            let _e1555 = stepKm;
            nativeMip = clamp(max(_e1553, log2(max(1f, (_e1555 * 0.69f)))), 0f, 4f);
            let _e1565 = nativeCoord;
            let _e1566 = nativeMip;
            let _e1567 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, _e1565, _e1566);
            billows = _e1567;
            let _e1570 = billows;
            let _e1576 = billows;
            let _e1583 = billows;
            erosion = (((0.2f * (_e1570.x - 0.5f)) - (0.138f * (_e1576.y - 0.5f))) + (0.043f * (_e1583.z - 0.5f)));
            let _e1590 = mass;
            let _e1591 = nativeWeight;
            let _e1592 = erosion;
            let _e1598 = mass;
            mass = (_e1590 + ((_e1591 * _e1592) * (1f - (0.39f * smoothstep(0.57f, 0.76f, _e1598)))));
            scud = 0f;
            let _e1606 = len;
            if (_e1606 < 18f) {
                {
                    let _e1610 = simTime;
                    let _e1613 = lobes;
                    let _e1617 = foam;
                    drift_1 = vec3<f32>((0.001f * _e1610), (0.08f * _e1613.x), (0.063f * _e1617));
                    let _e1621 = cu_1;
                    let _e1625 = drift_1;
                    let _e1627 = fineMip;
                    let _e1629 = len;
                    let _e1632 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1621.zxy * 23f) + _e1625), max(_e1627, (0.073f * _e1629)));
                    grains = (_e1632.xy - vec2(0.5f));
                    let _e1638 = grains;
                    let _e1641 = grains;
                    let _e1648 = len;
                    scud = ((_e1638.x + (0.45f * _e1641.y)) * (1f - smoothstep(8f, 18f, _e1648)));
                    let _e1652 = mass;
                    let _e1653 = scud;
                    let _e1656 = deep_2;
                    mass = (_e1652 + (_e1653 * (0.192f + (0.097f * _e1656))));
                }
            }
            let _e1661 = h_6;
            let _e1663 = cells_1;
            let _e1669 = pockets;
            let _e1675 = lobes;
            let _e1682 = lobes;
            let _e1689 = crown_1;
            top_1 = (((((_e1661 - (26f * (_e1663 - 0.5f))) - (10f * (_e1669 - 0.5f))) - (8f * (_e1675.x - 0.5f))) - (2f * (_e1682.y - 0.5f))) - (14f * _e1689));
            let _e1693 = top_1;
            let _e1694 = nativeWeight;
            let _e1696 = billows;
            let _e1702 = billows;
            top_1 = (_e1693 - (_e1694 * ((5.2f * (_e1696.x - 0.5f)) + (1.4f * (_e1702.z - 0.5f)))));
            let _e1713 = top_1;
            high_4 = (1f - smoothstep(3f, 16f, abs((_e1713 - 13f))));
            let _e1723 = top_1;
            mid_2 = (1f - smoothstep(5f, 18f, abs((_e1723 + 20f))));
            let _e1733 = top_1;
            lowCloud = (1f - smoothstep(9f, 31f, abs((_e1733 + 61f))));
            waterDeck = 0f;
            cirrus_1 = 0f;
            let _e1749 = h_6;
            downdraft = (1f - smoothstep(-117f, -62f, _e1749));
            let _e1753 = giantType;
            if (_e1753 == 1i) {
                {
                    let _e1759 = top_1;
                    mid_2 = (1f - smoothstep(7f, 23f, abs((_e1759 + 29f))));
                    let _e1768 = top_1;
                    lowCloud = (1f - smoothstep(14f, 35f, abs((_e1768 + 89f))));
                    let _e1779 = h_6;
                    downdraft = (1f - smoothstep(-151f, -87f, _e1779));
                }
            } else {
                let _e1782 = giantType;
                let _e1785 = giantType;
                if ((_e1782 == 2i) || (_e1785 == 3i)) {
                    {
                        let _e1792 = top_1;
                        high_4 = (1f - smoothstep(5f, 16f, abs((_e1792 - 6f))));
                        let _e1798 = giantType;
                        let _e1801 = h_6;
                        let _e1805 = h_6;
                        if (((_e1798 == 3i) && (_e1801 > 4f)) && (_e1805 < 39f)) {
                            {
                                let _e1809 = cu_1;
                                let _e1810 = simTime;
                                let _e1814 = foam;
                                let _e1816 = simTime;
                                stream = (_e1809 + vec3<f32>((_e1810 * 0.0036f), (0.003f * _e1814), (_e1816 * 0.0012f)));
                                let _e1822 = stream;
                                let _e1829 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1822 * vec3<f32>(1f, 11f, 1f)), 0f);
                                frost = _e1829.xy;
                                let _e1832 = h_6;
                                let _e1836 = pockets;
                                let _e1842 = cells_1;
                                ridge_1 = (((_e1832 - 21f) - (7.3f * (_e1836 - 0.5f))) - (4f * (_e1842 - 0.5f)));
                                let _e1851 = ridge_1;
                                let _e1858 = frost;
                                let _e1862 = frost;
                                cirrus_1 = ((1f - smoothstep(1.6f, 8.7f, abs(_e1851))) * smoothstep(0.41f, 0.72f, ((0.68f * _e1858.x) + (0.32f * _e1862.y))));
                                let _e1868 = high_4;
                                let _e1869 = cirrus_1;
                                high_4 = max(_e1868, _e1869);
                                let _e1871 = mass;
                                let _e1873 = cirrus_1;
                                mass = (_e1871 + (0.137f * _e1873));
                            }
                        }
                        let _e1879 = top_1;
                        mid_2 = (1f - smoothstep(15f, 43f, abs((_e1879 + 62f))));
                        let _e1888 = top_1;
                        lowCloud = (1f - smoothstep(28f, 71f, abs((_e1888 + 176f))));
                        let _e1897 = top_1;
                        waterDeck = (1f - smoothstep(26f, 76f, abs((_e1897 + 327f))));
                        let _e1908 = h_6;
                        downdraft = (1f - smoothstep(-292f, -182f, _e1908));
                    }
                } else {
                    let _e1911 = giantType;
                    if (_e1911 == 9i) {
                        {
                            let _e1917 = top_1;
                            high_4 = (1f - smoothstep(3f, 16f, abs((_e1917 - 16f))));
                            let _e1926 = top_1;
                            mid_2 = (1f - smoothstep(6f, 21f, abs((_e1926 + 27f))));
                            let _e1935 = top_1;
                            lowCloud = (1f - smoothstep(12f, 38f, abs((_e1935 + 79f))));
                        }
                    }
                }
            }
            let _e1941 = giantType;
            let _e1944 = h_6;
            let _e1948 = h_6;
            if (((_e1941 == 10i) && (_e1944 > 2f)) && (_e1948 < 44f)) {
                {
                    let _e1952 = cu_1;
                    let _e1959 = simTime;
                    let _e1962 = foam;
                    let _e1966 = simTime;
                    drift_2 = ((_e1952 * vec3<f32>(1f, 9f, 1f)) + vec3<f32>((0.002f * _e1959), (0.037f * _e1962), (-0.00089f * _e1966)));
                    let _e1971 = drift_2;
                    let _e1973 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1971, 0f);
                    line = _e1973.x;
                    let _e1978 = line;
                    let _e1983 = top_1;
                    veil_1 = (smoothstep(0.22f, 0.75f, _e1978) * (1f - smoothstep(6f, 19f, abs((_e1983 - 23f)))));
                    let _e1991 = high_4;
                    let _e1993 = veil_1;
                    high_4 = max(_e1991, (0.83f * _e1993));
                    let _e1996 = mass;
                    let _e1998 = veil_1;
                    mass = (_e1996 + (0.071f * _e1998));
                }
            }
            let _e2001 = high_4;
            let _e2003 = mid_2;
            let _e2007 = lowCloud;
            tower_1 = ((_e2001 + (0.88f * _e2003)) + (1.09f * _e2007));
            let _e2011 = tower_1;
            let _e2014 = cells_1;
            let _e2020 = h_6;
            let _e2027 = h_6;
            tower_1 = (_e2011 + (((smoothstep(0.48f, 0.79f, _e2014) * smoothstep(-98f, -63f, _e2020)) * (1f - smoothstep(-19f, 19f, _e2027))) * 0.65f));
            let _e2034 = tower_1;
            let _e2037 = pockets;
            let _e2040 = downdraft;
            let _e2043 = waterDeck;
            tower_1 = (mix(_e2034, (0.69f + (0.57f * _e2037)), _e2040) + (0.74f * _e2043));
            let _e2046 = mass;
            let _e2051 = sat(((_e2046 - 0.484f) * 8.5f));
            let _e2052 = tower_1;
            let _e2056 = vapor;
            particle = ((_e2051 * _e2052) * (1f - (0.54f * _e2056)));
            let _e2066 = h_6;
            let _e2072 = downdraft;
            let _e2076 = abyss;
            let _e2082 = h_6;
            fog = ((((0.004f + (0.013f * smoothstep(-26f, 36f, -(_e2066)))) + (0.019f * _e2072)) + (0.111f * _e2076)) * (1f - smoothstep(21f, 43f, _e2082)));
            let _e2087 = stepKm;
            let _e2089 = particle;
            let _e2091 = fog;
            let _e2093 = mass;
            tau = (_e2087 * ((0.249f * _e2089) + (_e2091 * (0.27f + _e2093))));
            let _e2099 = tau;
            if (_e2099 < 0.001f) {
                continue;
            }
            let _e2102 = coord_1;
            let _e2103 = skyLight;
            let _e2107 = noise3_((_e2102 + (_e2103 * 0.106f)));
            shade_2 = _e2107;
            let _e2109 = cu_1;
            let _e2110 = sunStep;
            let _e2112 = mainMip;
            let _e2113 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e2109 + _e2110), _e2112);
            ahead_1 = _e2113.xy;
            let _e2116 = detail_1;
            if _e2116 {
                let _e2117 = cu_1;
                let _e2118 = sunStep;
                let _e2122 = mainMip;
                let _e2125 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e2117 + (_e2118 * 2.79f)), max(_e2122, 1f));
                local_49 = _e2125.x;
            } else {
                let _e2127 = ahead_1;
                local_49 = _e2127.x;
            }
            let _e2130 = local_49;
            extinction = _e2130;
            let _e2134 = ahead_1;
            let _e2138 = extinction;
            let _e2147 = tower_1;
            softShadow = exp(((-(max(0f, (((0.77f * _e2134.x) + (0.23f * _e2138)) - 0.27f))) * 2.46f) * _e2147));
            let _e2153 = cells_1;
            let _e2154 = shade_2;
            let _e2159 = wisps;
            let _e2165 = foam;
            let _e2171 = scud;
            let _e2175 = lobes;
            let _e2177 = ahead_1;
            let _e2183 = lobes;
            let _e2185 = ahead_1;
            let _e2191 = h_6;
            let _e2192 = top_1;
            let _e2197 = wall;
            let _e2200 = sat(((((((((0.49f + (1.25f * (_e2153 - _e2154))) + (0.38f * (_e2159 - 0.5f))) + (0.19f * (_e2165 - 0.5f))) + (0.71f * _e2171)) + (1.19f * (_e2175.x - _e2177.x))) + (0.41f * (_e2183.y - _e2185.y))) + (0.022f * (_e2191 - _e2192))) + (0.85f * _e2197)));
            lit = _e2200;
            let _e2202 = nativeWeight;
            let _e2205 = particle;
            if ((_e2202 > 0.008f) && (_e2205 > 0.008f)) {
                {
                    let _e2209 = nativeCoord;
                    let _e2211 = sunStep;
                    let _e2214 = nativeMip;
                    let _e2217 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, (_e2209 + (1.5f * _e2211)), (_e2214 + 0.25f));
                    sunward_1 = _e2217;
                    let _e2220 = billows;
                    let _e2222 = sunward_1;
                    let _e2227 = billows;
                    let _e2229 = sunward_1;
                    relief_2 = ((0.81f * (_e2220.x - _e2222.x)) - (0.42f * (_e2227.y - _e2229.y)));
                    let _e2235 = softShadow;
                    let _e2238 = nativeWeight;
                    let _e2243 = sunward_1;
                    let _e2247 = sunward_1;
                    softShadow = (_e2235 * (1f - ((0.42f * _e2238) * smoothstep(0.49f, 0.85f, ((0.68f * _e2243.x) + (0.32f * _e2247.w))))));
                    let _e2255 = lit;
                    let _e2256 = nativeWeight;
                    let _e2257 = relief_2;
                    let _e2259 = billows;
                    let _e2267 = sat((_e2255 + (_e2256 * (_e2257 + (0.24f * (_e2259.z - 0.5f))))));
                    lit = _e2267;
                }
            }
            let _e2268 = highIce;
            let _e2269 = middle_1;
            let _e2270 = mid_2;
            let _e2271 = sat(_e2270);
            particles = mix(_e2268, _e2269, vec3(_e2271));
            let _e2275 = particles;
            let _e2280 = cirrus_1;
            particles = (_e2275 + (vec3<f32>(0.141f, 0.136f, 0.096f) * _e2280));
            let _e2283 = particles;
            let _e2284 = lower;
            let _e2285 = lowCloud;
            let _e2286 = downdraft;
            let _e2288 = sat((_e2285 + _e2286));
            particles = mix(_e2283, _e2284, vec3(_e2288));
            let _e2291 = particles;
            let _e2297 = waterDeck;
            particles = mix(_e2291, vec3<f32>(0.445f, 0.647f, 0.765f), vec3((0.73f * _e2297)));
            let _e2304 = lit;
            let _e2308 = forwardScatter;
            let _e2311 = softShadow;
            let _e2315 = lit;
            let _e2321 = cells_1;
            scatter_1 = (((0.105f + (((0.29f + (0.7f * _e2304)) + (0.224f * _e2308)) * _e2311)) + (0.23f * _e2315)) + (0.082f * smoothstep(0.15f, 0.8f, _e2321)));
            let _e2326 = particles;
            let _e2327 = scatter_1;
            let _e2330 = scud;
            let _e2342 = lit;
            particles = (_e2326 * ((_e2327 * (1f + (0.47f * _e2330))) * mix(vec3<f32>(0.601f, 0.713f, 0.84f), vec3(1f), vec3(smoothstep(0.08f, 0.75f, _e2342)))));
            let _e2348 = particles;
            let _e2349 = highIce;
            let _e2352 = particle;
            let _e2358 = lit;
            particles = (_e2348 + (((_e2349 * 0.19f) * exp((-(_e2352) * 3.4f))) * _e2358));
            let _e2361 = detail_1;
            let _e2362 = particle;
            let _e2366 = depth_1;
            if ((_e2361 && (_e2362 > 0.02f)) && (_e2366 < 0.9f)) {
                {
                    let _e2370 = cu_1;
                    let _e2374 = foam;
                    let _e2377 = lobes;
                    let _e2380 = simTime;
                    filament = ((_e2370 * 8f) + vec3<f32>((0.007f * _e2374), (0.043f * _e2377.y), (_e2380 * 0.00093f)));
                    let _e2386 = filament;
                    let _e2387 = foamMip;
                    let _e2390 = len;
                    let _e2395 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e2386, max(_e2387, (smoothstep(92f, 244f, _e2390) * 1.95f)));
                    rim_4 = _e2395.xy;
                    let _e2398 = particles;
                    let _e2401 = rim_4;
                    let _e2408 = rim_4;
                    particles = (_e2398 * ((1f + (0.62f * (_e2401.x - 0.5f))) + (0.31f * (_e2408.y - 0.5f))));
                    let _e2415 = tau;
                    let _e2418 = rim_4;
                    tau = (_e2415 * (0.57f + (0.86f * _e2418.y)));
                }
            }
            let _e2425 = h_6;
            sunlightAtHeight = exp((-(max(0f, (6f - _e2425))) * 0.0196f));
            let _e2435 = day_1;
            let _e2438 = sunlightAtHeight;
            direct_1 = ((0.092f + (0.915f * _e2435)) * _e2438);
            let _e2443 = day_1;
            let _e2447 = sunlightAtHeight;
            let _e2452 = abyss;
            scatteredLight = (((0.092f + (0.147f * _e2443)) * (1f - _e2447)) * (1f - (0.72f * _e2452)));
            let _e2457 = haze_1;
            let _e2460 = particles;
            let _e2461 = particle;
            let _e2464 = sat((_e2461 * 5f));
            let _e2467 = direct_1;
            let _e2468 = scatteredLight;
            source = (mix((_e2457 * 0.67f), _e2460, vec3(_e2464)) * (_e2467 + _e2468));
            let _e2472 = source;
            let _e2475 = wall;
            source = (_e2472 * (1f + (0.52f * _e2475)));
            let _e2480 = scud;
            let _e2483 = foam;
            let _e2489 = lit;
            let _e2495 = particle;
            let _e2496 = sat(_e2495);
            cavity = ((((0.93f * _e2480) + (0.55f * (_e2483 - 0.5f))) + (0.64f * (_e2489 - 0.5f))) - (0.38f * _e2496));
            let _e2500 = source;
            let _e2501 = emitted;
            let _e2507 = cavity;
            source = (_e2500 + (_e2501 * (0.19f + (1.18f * smoothstep(-0.53f, 0.274f, _e2507)))));
            let _e2513 = deep_2;
            let _e2516 = day_1;
            let _e2521 = bars_2;
            localFill = max(_e2513, ((0.48f * (1f - _e2516)) * smoothstep(0.04f, 0.55f, _e2521)));
            let _e2526 = localFill;
            let _e2529 = heat_1;
            let _e2533 = lampCone;
            let _e2535 = len;
            let _e2539 = abyss;
            lampGlow = (((_e2526 * (1f - (0.835f * _e2529))) * _e2533) * exp((-(_e2535) * (0.101f + (0.071f * _e2539)))));
            let _e2546 = source;
            let _e2551 = lampGlow;
            let _e2555 = lit;
            let _e2559 = scud;
            let _e2565 = particle;
            let _e2566 = sat(_e2565);
            let _e2572 = waterDeck;
            source = (_e2546 + ((((vec3<f32>(0.136f, 0.194f, 0.277f) * _e2551) * ((0.445f + (0.942f * _e2555)) + (0.87f * _e2559))) * (0.68f + (0.69f * _e2566))) * (1f + (0.53f * _e2572))));
            let _e2580 = scud;
            let _e2582 = lobes;
            let _e2589 = foam;
            curl_3 = smoothstep(-0.28f, 0.25f, ((_e2580 + (0.37f * (_e2582.y - 0.5f))) + (0.23f * (_e2589 - 0.5f))));
            let _e2596 = source;
            let _e2599 = deep_2;
            let _e2603 = curl_3;
            let _e2610 = len;
            source = (_e2596 * (1f + (((0.53f + (_e2599 * 0.45f)) * (_e2603 - 0.5f)) * (1f - smoothstep(5f, 18f, _e2610)))));
            let _e2616 = source;
            let _e2617 = sky;
            let _e2619 = len;
            source = mix(_e2616, _e2617, vec3((1f - exp((-(_e2619) * 0.00268f)))));
            let _e2627 = flash;
            if (_e2627 > 0.001f) {
                {
                    let _e2630 = bolt;
                    let _e2632 = len;
                    let _e2633 = bolt;
                    let _e2637 = bolt;
                    let _e2643 = sq(((_e2632 - _e2633.z) / (9f + (_e2637.z * 0.65f))));
                    glow_1 = (_e2630.y * exp(-(_e2643)));
                    let _e2648 = source;
                    let _e2649 = cold;
                    let _e2650 = flash;
                    let _e2653 = glow_1;
                    let _e2660 = lit;
                    let _e2664 = mass;
                    let _e2668 = scud;
                    source = (_e2648 + (((_e2649 * _e2650) * (0.061f + (_e2653 * 1.08f))) * (((0.22f + (0.89f * _e2660)) + (0.31f * _e2664)) + (0.46f * _e2668))));
                }
            }
            let _e2674 = depth_1;
            let _e2677 = tau;
            weight_2 = ((1f - _e2674) * (1f - exp(-(_e2677))));
            let _e2683 = depth_1;
            let _e2684 = weight_2;
            depth_1 = (_e2683 + _e2684);
            let _e2686 = scattered;
            let _e2687 = weight_2;
            let _e2688 = source;
            scattered = (_e2686 + (_e2687 * _e2688));
            let _e2691 = len;
            let _e2692 = strikeDepth_1;
            if (_e2691 < _e2692) {
                let _e2694 = depth_1;
                obscured = _e2694;
            }
        }
        continuing {
            let _e1308 = i_4;
            i_4 = (_e1308 + 1i);
        }
    }
    let _e2695 = sky;
    let _e2697 = depth_1;
    let _e2700 = scattered;
    let _e2702 = columnResponse(((_e2695 * (1f - _e2697)) + _e2700));
    result = _e2702;
    let _e2704 = flash;
    if (_e2704 > 0.001f) {
        {
            let _e2709 = obscured;
            through = pow(max(0f, (1f - _e2709)), 0.416f);
            let _e2715 = result;
            let _e2716 = flash;
            let _e2721 = bolt;
            let _e2724 = through;
            let _e2726 = cold;
            let _e2729 = bolt;
            let _e2732 = through;
            result = (_e2715 + (_e2716 * (((vec3<f32>(0.862f, 0.926f, 1f) * _e2721.x) * _e2724) + (_e2726 * (0.029f + ((0.153f * _e2729.y) * _e2732))))));
        }
    }
    let _e2739 = distant_1;
    let _e2740 = result;
    let _e2741 = sky;
    let _e2742 = columnResponse(_e2741);
    let _e2745 = start;
    let _e2749 = entry;
    return mix(_e2739, mix(_e2740, _e2742, vec3(smoothstep(351f, 604f, _e2745))), vec3(_e2749));
}

fn ringSample(r_12: f32, footprint_4: f32) -> vec3<f32> {
    var r_13: f32;
    var footprint_5: f32;
    var width_5: f32;
    var u_5: f32;
    var texels: f32;
    var lod: f32;

    r_13 = r_12;
    footprint_5 = footprint_4;
    let _e160 = ringLimits;
    let _e162 = ringLimits;
    width_5 = (_e160.y - _e162.x);
    let _e166 = r_13;
    let _e167 = ringLimits;
    let _e170 = width_5;
    u_5 = ((_e166 - _e167.x) / _e170);
    let _e174 = textureDimensions(pv_ringProfile_texture, 0i);
    texels = f32(vec2<i32>(_e174).x);
    let _e180 = footprint_5;
    let _e181 = texels;
    let _e183 = width_5;
    lod = log2(max(1f, ((_e180 * _e181) / _e183)));
    let _e188 = u_5;
    let _e191 = lod;
    let _e192 = textureSampleLevel(pv_ringProfile_texture, pv_ringProfile_sampler, vec2<f32>(_e188, 0.5f), _e191);
    return _e192.xyz;
}

fn ringLight(point_2: vec3<f32>) -> f32 {
    var point_3: vec3<f32>;
    var elevation: f32;
    var local_50: f32;
    var t_14: f32;
    var r_14: f32;
    var blur: f32;
    var opacity: f32;
    var local_51: f32;
    var local_52: f32;
    var strength_1: f32;

    point_3 = point_2;
    let _e158 = light;
    elevation = abs(_e158.y);
    let _e162 = point_3;
    let _e165 = light;
    if (_e165.y < 0f) {
        let _e169 = elevation;
        local_50 = -(max(_e169, 0.00001f));
    } else {
        let _e173 = elevation;
        local_50 = max(_e173, 0.00001f);
    }
    let _e177 = local_50;
    t_14 = (-(_e162.y) / _e177);
    let _e180 = point_3;
    let _e182 = t_14;
    let _e183 = light;
    r_14 = length((_e180.xz + (_e182 * _e183.xz)));
    let _e189 = r_14;
    let _e190 = fwidth(_e189);
    let _e191 = t_14;
    let _e193 = shadowSource;
    let _e198 = elevation;
    blur = max(_e190, ((abs(_e191) * max(_e193.x, 0.00033f)) / max(_e198, 0.005f)));
    let _e204 = t_14;
    let _e207 = r_14;
    let _e208 = ringLimits;
    let _e212 = r_14;
    let _e213 = ringLimits;
    let _e217 = elevation;
    if ((((_e204 <= 0f) || (_e207 < _e208.x)) || (_e212 > _e213.y)) || (_e217 < 0.0002f)) {
        return 1f;
    }
    let _e222 = r_14;
    let _e223 = blur;
    let _e224 = ringSample(_e222, _e223);
    opacity = _e224.x;
    let _e227 = giantType;
    if (_e227 == 1i) {
        local_52 = 0.88f;
    } else {
        let _e231 = giantType;
        if (_e231 == 0i) {
            local_51 = 0.02f;
        } else {
            local_51 = 0.24f;
        }
        let _e237 = local_51;
        local_52 = _e237;
    }
    let _e239 = local_52;
    strength_1 = _e239;
    let _e242 = strength_1;
    let _e246 = opacity;
    let _e250 = elevation;
    return (1f - (_e242 * (1f - pow(max(0.0001f, (1f - _e246)), (1f / max(_e250, 0.025f))))));
}

fn ringView(rd_2: vec3<f32>, dir_8: vec3<f32>, angular: vec3<f32>, hit_2: bool, disc_1: f32) -> vec4<f32> {
    var rd_3: vec3<f32>;
    var dir_9: vec3<f32>;
    var angular_1: vec3<f32>;
    var hit_3: bool;
    var disc_2: f32;
    var local_53: f32;
    var den: f32;
    var p_46: vec3<f32>;
    var r_15: f32;
    var footprint_6: f32;
    var L_1: vec3<f32>;
    var z_4: f32;
    var clearance: f32;
    var pen: f32;
    var band_4: vec3<f32>;
    var local_54: f32;
    var lit_1: f32;
    var oblique: f32;
    var alpha_1: f32;
    var phase_5: f32;
    var forwardScatter_1: f32;
    var litSide: f32;
    var sunAngle: f32;
    var reflected: f32;
    var transmittedLight: f32;
    var shade_3: f32;
    var tint: vec3<f32>;
    var col_3: vec3<f32>;

    rd_3 = rd_2;
    dir_9 = dir_8;
    angular_1 = angular;
    hit_3 = hit_2;
    disc_2 = disc_1;
    let _e166 = c_3;
    if (_e166 <= 1f) {
        let _e169 = eye_3;
        let _e170 = dir_9;
        angular_1 = cross(_e169, _e170);
    }
    let _e172 = dir_9;
    if (abs(_e172.y) < 0.0000001f) {
        local_53 = 0.0000001f;
    } else {
        let _e178 = dir_9;
        local_53 = _e178.y;
    }
    let _e181 = local_53;
    den = _e181;
    let _e183 = angular_1;
    let _e186 = angular_1;
    let _e190 = den;
    p_46 = (vec3<f32>(_e183.z, 0f, -(_e186.x)) / vec3(_e190));
    let _e194 = p_46;
    r_15 = length(_e194);
    let _e197 = r_15;
    let _e198 = fwidth(_e197);
    footprint_6 = max((_e198 * 0.7f), 0.000001f);
    let _e204 = light;
    let _e206 = flatten;
    L_1 = normalize((_e204 * vec3<f32>(1f, _e206, 1f)));
    let _e212 = p_46;
    let _e213 = L_1;
    z_4 = -(dot(_e212, _e213));
    let _e217 = p_46;
    let _e218 = L_1;
    clearance = length(cross(_e217, _e218));
    let _e222 = clearance;
    let _e223 = fwidth(_e222);
    let _e225 = shadowSource;
    let _e229 = z_4;
    pen = max(_e223, (max(0.00042f, _e225.x) * max(0f, _e229)));
    let _e234 = eye_3;
    let _e236 = dir_9;
    let _e241 = r_15;
    let _e242 = ringLimits;
    let _e246 = r_15;
    let _e247 = ringLimits;
    let _e251 = c_3;
    if (((((_e234.y * _e236.y) >= 0f) || (_e241 < _e242.x)) || (_e246 > _e247.y)) || (_e251 <= 0f)) {
        return vec4(0f);
    }
    let _e257 = hit_3;
    let _e258 = p_46;
    let _e259 = dir_9;
    let _e262 = disc_2;
    if (_e257 && (dot(_e258, _e259) >= -(sqrt(max(0f, _e262))))) {
        return vec4(0f);
    }
    let _e270 = r_15;
    let _e271 = footprint_6;
    let _e272 = ringSample(_e270, _e271);
    band_4 = _e272;
    let _e274 = band_4;
    if (_e274.x < 0.0001f) {
        return vec4(0f);
    }
    let _e280 = z_4;
    if (_e280 <= 0f) {
        local_54 = 1f;
    } else {
        let _e285 = pen;
        let _e288 = pen;
        let _e290 = clearance;
        local_54 = smoothstep((1f - _e285), (1f + _e288), _e290);
    }
    let _e293 = local_54;
    lit_1 = _e293;
    let _e295 = lit_1;
    let _e296 = p_46;
    let _e297 = illumination(_e296);
    lit_1 = (_e295 * _e297);
    let _e301 = rd_3;
    oblique = (1f / max(0.045f, abs(_e301.y)));
    let _e310 = band_4;
    let _e314 = oblique;
    alpha_1 = (1f - pow(max(0.001f, (1f - _e310.x)), _e314));
    let _e318 = rd_3;
    let _e319 = light;
    phase_5 = dot(_e318, _e319);
    let _e323 = phase_5;
    forwardScatter_1 = pow(max(0f, _e323), 12f);
    let _e329 = light;
    let _e331 = eye_3;
    litSide = step(0f, (_e329.y * _e331.y));
    let _e336 = light;
    sunAngle = sqrt(abs(_e336.y));
    let _e343 = sunAngle;
    let _e348 = phase_5;
    reflected = ((0.61f + (0.42f * _e343)) * (0.81f - (0.19f * _e348)));
    let _e356 = band_4;
    let _e363 = forwardScatter_1;
    transmittedLight = ((0.15f + (0.62f * (1f - _e356.x))) * (0.84f + (0.6f * _e363)));
    let _e368 = transmittedLight;
    let _e369 = reflected;
    let _e370 = litSide;
    shade_3 = mix(_e368, _e369, _e370);
    let _e381 = band_4;
    tint = mix(vec3<f32>(0.82f, 0.88f, 1f), vec3<f32>(1.05f, 0.94f, 0.79f), vec3(_e381.z));
    let _e386 = tint;
    let _e389 = band_4;
    let _e395 = lit_1;
    let _e396 = shade_3;
    col_3 = ((_e386 * (0.16f + (0.86f * _e389.y))) * (0.066f + (_e395 * _e396)));
    let _e401 = giantType;
    if (_e401 == 0i) {
        let _e404 = alpha_1;
        let _e407 = forwardScatter_1;
        alpha_1 = (_e404 * (0.26f + (0.54f * _e407)));
    }
    let _e411 = giantType;
    if (_e411 == 3i) {
        let _e414 = alpha_1;
        let _e417 = forwardScatter_1;
        alpha_1 = (_e414 * (0.53f + (0.33f * _e417)));
    }
    let _e421 = giantType;
    if (_e421 == 1i) {
        let _e424 = alpha_1;
        let _e427 = p_46;
        let _e428 = eye_3;
        let _e431 = radius;
        alpha_1 = (_e424 * smoothstep(77f, 640f, (length((_e427 - _e428)) * _e431)));
    }
    let _e435 = alpha_1;
    let _e438 = altitude;
    alpha_1 = (_e435 * smoothstep(24000f, 230000f, _e438));
    let _e441 = col_3;
    let _e442 = alpha_1;
    return vec4<f32>(_e441.x, _e441.y, _e441.z, _e442);
}

fn pv_main() {
    var rd_4: vec3<f32>;
    var dir_10: vec3<f32>;
    var q_11: f32;
    var a_23: f32;
    var angular_2: vec3<f32> = vec3(0f);
    var disc_3: f32;
    var hit_4: bool;
    var rings: vec4<f32>;
    var gas: bool = true;
    var stretch_2: f32;
    var local_55: f32;
    var depth_2: f32;
    var local_56: f32;
    var top_2: f32;
    var inside: bool;
    var local_57: f32;
    var closest_2: f32;
    var limbHeight: f32;
    var local_58: f32;
    var dist_10: f32;
    var local_59: vec3<f32>;
    var p_47: vec3<f32>;
    var n_10: vec3<f32>;
    var mu_12: f32;
    var shadowPoint: vec3<f32>;
    var uv_40: vec2<f32>;
    var col_4: vec3<f32> = vec3(0f);
    var alpha_2: f32 = 1f;
    var gasDepth: f32;
    var sun_2: f32;
    var grazing: f32;
    var blue: vec3<f32>;
    var twilight_1: f32;
    var local_60: vec3<f32>;
    var local_61: f32;
    var t_15: f32;
    var day_2: f32;
    var extinction_1: f32;
    var veiled: f32;

    let _e156 = vRay_1;
    clipStars(normalize(_e156));
    let _e158 = vRay_1;
    let _e160 = modelSpace(normalize(_e158));
    rd_4 = _e160;
    let _e162 = rd_4;
    let _e164 = flatten;
    dir_10 = (_e162 * vec3<f32>(1f, _e164, 1f));
    let _e169 = eye_3;
    let _e170 = dir_10;
    q_11 = dot(_e169, _e170);
    let _e173 = dir_10;
    let _e174 = dir_10;
    a_23 = dot(_e173, _e174);
    let _e180 = q_11;
    let _e181 = q_11;
    let _e183 = a_23;
    let _e184 = c_3;
    disc_3 = ((_e180 * _e181) - (_e183 * _e184));
    let _e188 = c_3;
    if (_e188 > 1f) {
        {
            let _e191 = moment;
            let _e192 = vScreen_1;
            let _e198 = vRay_1;
            angular_2 = ((_e191 * vec3<f32>(_e192.x, _e192.y, 1f)) / vec3(length(_e198)));
            let _e202 = a_23;
            let _e203 = angular_2;
            let _e204 = angular_2;
            disc_3 = (_e202 - dot(_e203, _e204));
        }
    }
    let _e207 = disc_3;
    let _e210 = q_11;
    let _e214 = c_3;
    hit_4 = (((_e207 >= 0f) && (_e210 < 0f)) && (_e214 >= 0f));
    let _e219 = rd_4;
    let _e220 = dir_10;
    let _e221 = angular_2;
    let _e222 = hit_4;
    let _e223 = disc_3;
    let _e224 = ringView(_e219, _e220, _e221, _e222, _e223);
    rings = _e224;
    let _e243 = giantScale;
    stretch_2 = max(0.1f, _e243);
    if false {
        local_55 = 8500f;
    } else {
        let _e251 = stretch_2;
        local_55 = (26400f * _e251);
    }
    let _e254 = local_55;
    depth_2 = _e254;
    if false {
        local_56 = 106000f;
    } else {
        let _e261 = stretch_2;
        local_56 = (365000f * _e261);
    }
    let _e264 = local_56;
    top_2 = _e264;
    let _e266 = gas;
    let _e267 = altitude;
    let _e268 = top_2;
    inside = (_e266 && (_e267 < _e268));
    let _e272 = hit_4;
    let _e274 = gas;
    if (!(_e272) && !(_e274)) {
        discard;
    }
    let _e278 = q_11;
    if (_e278 < 0f) {
        let _e282 = disc_3;
        let _e283 = a_23;
        local_57 = (1f - (_e282 / _e283));
    } else {
        let _e286 = c_3;
        local_57 = (_e286 + 1f);
    }
    let _e290 = local_57;
    closest_2 = sqrt(max(0f, _e290));
    let _e295 = closest_2;
    let _e298 = radius;
    limbHeight = max(0f, ((_e295 - 1f) * _e298));
    let _e302 = hit_4;
    let _e304 = limbHeight;
    let _e305 = top_2;
    if (!(_e302) && (_e304 > _e305)) {
        {
            let _e308 = rings;
            if (_e308.w > 0f) {
                {
                    let _e312 = rings;
                    let _e314 = exposure;
                    let _e315 = (_e312.xyz * _e314);
                    let _e316 = rings;
                    pv_fragColor = vec4<f32>(_e315.x, _e315.y, _e315.z, _e316.w);
                    return;
                }
            }
            discard;
        }
    }
    let _e322 = hit_4;
    if _e322 {
        let _e323 = c_3;
        let _e324 = q_11;
        let _e327 = disc_3;
        local_58 = (_e323 / (-(_e324) + sqrt(max(0f, _e327))));
    } else {
        let _e333 = q_11;
        let _e335 = a_23;
        local_58 = max(0f, (-(_e333) / _e335));
    }
    let _e339 = local_58;
    dist_10 = _e339;
    let _e341 = c_3;
    let _e344 = q_11;
    if ((_e341 > 1f) && (_e344 < 0f)) {
        let _e348 = dir_10;
        let _e349 = angular_2;
        let _e352 = disc_3;
        let _e355 = dir_10;
        let _e358 = a_23;
        local_59 = ((cross(_e348, _e349) - (sqrt(max(0f, _e352)) * _e355)) / vec3(_e358));
    } else {
        let _e361 = eye_3;
        let _e362 = dist_10;
        let _e363 = dir_10;
        local_59 = (_e361 + (_e362 * _e363));
    }
    let _e367 = local_59;
    p_47 = _e367;
    let _e369 = c_3;
    if (_e369 < 0f) {
        let _e372 = eye_3;
        p_47 = _e372;
    }
    let _e373 = p_47;
    let _e375 = flatten;
    n_10 = normalize((_e373 * vec3<f32>(1f, _e375, 1f)));
    let _e381 = n_10;
    let _e382 = light;
    mu_12 = dot(_e381, _e382);
    let _e385 = p_47;
    shadowPoint = _e385;
    let _e387 = eye_3;
    let _e388 = p_47;
    let _e391 = altitude;
    let _e392 = stretch_2;
    shadowPoint = mix(_e387, _e388, vec3(smoothstep(9000f, 105000f, (_e391 / _e392))));
    let _e398 = shadowPoint;
    let _e400 = flatten;
    shadowPoint.y = (_e398.y / _e400);
    let _e402 = shadowPoint;
    let _e403 = illumination(_e402);
    sunlit = _e403;
    let _e404 = sunlit;
    let _e405 = shadowPoint;
    let _e406 = ringLight(_e405);
    sunlit = (_e404 * _e406);
    let _e408 = p_47;
    let _e410 = uvmap(normalize(_e408));
    uv_40 = _e410;
    let _e417 = hit_4;
    if _e417 {
        {
            if false {
                let _e421 = rd_4;
                let _e422 = p_47;
                let _e423 = n_10;
                let _e424 = uv_40;
                let _e425 = dist_10;
                let _e426 = mu_12;
                let _e427 = earth(_e421, _e422, _e423, _e424, _e425, _e426);
                col_4 = _e427;
            } else {
                if true {
                    let _e431 = rd_4;
                    let _e432 = p_47;
                    let _e433 = n_10;
                    let _e434 = uv_40;
                    let _e435 = dist_10;
                    let _e436 = mu_12;
                    let _e437 = jupiter(_e431, _e432, _e433, _e434, _e435, _e436);
                    col_4 = _e437;
                } else {
                    let _e438 = rd_4;
                    let _e439 = n_10;
                    let _e440 = uv_40;
                    let _e441 = dist_10;
                    let _e442 = mu_12;
                    let _e443 = rock(_e438, _e439, _e440, _e441, _e442);
                    col_4 = _e443;
                }
            }
        }
    } else {
        {
            let _e444 = limbHeight;
            let _e445 = depth_2;
            gasDepth = (_e444 / _e445);
            let _e451 = mu_12;
            let _e453 = sunlit;
            sun_2 = (smoothstep(-0.23f, 0.14f, _e451) * _e453);
            let _e459 = gasDepth;
            grazing = (1f - exp((-5.4f * exp((-(_e459) * 0.83f)))));
            let _e476 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e476) * 0.34f))));
            let _e484 = blue;
            let _e489 = gasDepth;
            blue = (_e484 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e489) * 0.84f))));
            let _e499 = mu_12;
            twilight_1 = (1f - smoothstep(0.035f, 0.22f, abs((_e499 + 0.086f))));
            let _e506 = blue;
            let _e511 = twilight_1;
            let _e513 = gasDepth;
            blue = (_e506 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e511) * exp((-(_e513) * 0.48f))));
            if true {
                let _e523 = gasRim();
                let _e526 = gasDepth;
                local_60 = (_e523 * (0.43f + (0.58f * exp((-(_e526) * 0.82f)))));
            } else {
                let _e534 = blue;
                local_60 = _e534;
            }
            let _e536 = local_60;
            let _e539 = sun_2;
            col_4 = (_e536 * (0.072f + (0.92f * _e539)));
            if false {
                let _e554 = gasDepth;
                let _e563 = sun_2;
                col_4 = (mix(vec3<f32>(0.23f, 0.72f, 0.92f), vec3<f32>(0.99f, 0.74f, 0.34f), vec3(exp((-(_e554) * 0.88f)))) * (0.2f + (0.8f * _e563)));
            }
            let _e567 = grazing;
            let _e570 = sun_2;
            alpha_2 = (_e567 * (0.5f + (0.5f * _e570)));
            let _e574 = q_11;
            if (_e574 > 0f) {
                let _e577 = alpha_2;
                let _e580 = top_2;
                let _e581 = altitude;
                alpha_2 = (_e577 * (1f - smoothstep(0f, _e580, _e581)));
            }
        }
    }
    let _e585 = inside;
    if _e585 {
        {
            if false {
                let _e592 = altitude;
                local_61 = (1f - smoothstep(20000f, 98000f, _e592));
            } else {
                let _e598 = altitude;
                let _e599 = stretch_2;
                local_61 = (1f - smoothstep(28000f, 170000f, (_e598 / _e599)));
            }
            let _e604 = local_61;
            t_15 = _e604;
            let _e606 = hit_4;
            if !(_e606) {
                let _e608 = alpha_2;
                let _e610 = t_15;
                alpha_2 = mix(_e608, 1f, _e610);
            }
            let _e612 = t_15;
            let _e615 = altitude;
            if ((_e612 > 0.001f) || (_e615 < 60000f)) {
                let _e619 = rd_4;
                let _e620 = col_4;
                let _e621 = hit_4;
                let _e622 = dist_10;
                let _e623 = giantSky(_e619, _e620, _e621, _e622);
                col_4 = _e623;
            }
            let _e624 = hit_4;
            let _e626 = altitude;
            if (!(_e624) && (_e626 > 0f)) {
                {
                    let _e630 = sunlit;
                    let _e634 = eye_3;
                    let _e636 = light;
                    day_2 = (_e630 * smoothstep(-0.21f, 0.18f, dot(normalize(_e634), _e636)));
                    let _e643 = day_2;
                    let _e649 = altitude;
                    let _e650 = stretch_2;
                    extinction_1 = ((0.66f + (0.31f * _e643)) * (1f - smoothstep(122000f, 290000f, (_e649 / _e650))));
                    let _e656 = alpha_2;
                    let _e658 = extinction_1;
                    veiled = mix(_e656, 1f, _e658);
                    let _e661 = col_4;
                    let _e662 = alpha_2;
                    let _e664 = veiled;
                    col_4 = (_e661 * (_e662 / max(0.00001f, _e664)));
                    let _e668 = veiled;
                    alpha_2 = _e668;
                }
            }
        }
    }
    let _e669 = rings;
    if (_e669.w > 0f) {
        {
            let _e673 = rings;
            let _e676 = rings;
            let _e679 = alpha_2;
            alpha_2 = (_e673.w + ((1f - _e676.w) * _e679));
            let _e682 = col_4;
            let _e683 = rings;
            let _e685 = rings;
            let _e687 = alpha_2;
            col_4 = mix(_e682, _e683.xyz, vec3((_e685.w / _e687)));
        }
    }
    let _e691 = col_4;
    let _e692 = exposure;
    col_4 = (_e691 * _e692);
    let _e694 = col_4;
    let _e695 = pv_fragCoord;
    let _e697 = hash(_e695.xy);
    col_4 = (_e694 + vec3(((_e697 - 0.5f) / 256f)));
    let _e704 = col_4;
    let _e709 = clamp(_e704, vec3(0f), vec3(1f));
    let _e710 = alpha_2;
    pv_fragColor = vec4<f32>(_e709.x, _e709.y, _e709.z, _e710);
    return;
}

fn main_1() {
    let _e156 = pv_uniforms;
    foregroundA = _e156.pv_foregroundA;
    let _e158 = pv_uniforms;
    foregroundB = _e158.pv_foregroundB;
    let _e160 = pv_uniforms;
    tileOrigin = _e160.pv_tileOrigin;
    let _e162 = pv_uniforms;
    tileWeight = _e162.pv_tileWeight;
    let _e164 = pv_uniforms;
    tileBody = _e164.pv_tileBody;
    let _e166 = pv_uniforms;
    eye_3 = _e166.pv_eye;
    let _e168 = pv_uniforms;
    moment = _e168.pv_moment;
    let _e170 = pv_uniforms;
    light = _e170.pv_light;
    let _e172 = pv_uniforms;
    axisX = _e172.pv_axisX;
    let _e174 = pv_uniforms;
    axisY = _e174.pv_axisY;
    let _e176 = pv_uniforms;
    axisZ = _e176.pv_axisZ;
    let _e178 = pv_uniforms;
    tint_1 = _e178.pv_tint;
    let _e180 = pv_uniforms;
    time = _e180.pv_time;
    let _e182 = pv_uniforms;
    simTime = _e182.pv_simTime;
    let _e184 = pv_uniforms;
    radius = _e184.pv_radius;
    let _e186 = pv_uniforms;
    flatten = _e186.pv_flatten;
    let _e188 = pv_uniforms;
    c_3 = _e188.pv_c;
    let _e190 = pv_uniforms;
    altitude = _e190.pv_altitude;
    let _e192 = pv_uniforms;
    shadowCount = _e192.pv_shadowCount;
    let _e194 = pv_uniforms;
    shadowSource = _e194.pv_shadowSource;
    let _e196 = pv_uniforms;
    shadowSun = _e196.pv_shadowSun;
    let _e198 = pv_uniforms;
    shadowPartner = _e198.pv_shadowPartner;
    let _e205 = pv_uniforms.pv_casters[0];
    casters[0i] = _e205;
    let _e211 = pv_uniforms.pv_casters[1];
    casters[1i] = _e211;
    let _e217 = pv_uniforms.pv_casters[2];
    casters[2i] = _e217;
    let _e223 = pv_uniforms.pv_casters[3];
    casters[3i] = _e223;
    let _e229 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e229;
    let _e235 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e235;
    let _e241 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e241;
    let _e247 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e247;
    let _e248 = pv_uniforms;
    exposure = _e248.pv_exposure;
    let _e250 = pv_uniforms;
    pressure = _e250.pv_pressure;
    let _e252 = pv_uniforms;
    artificial = _e252.pv_artificial;
    let _e254 = pv_uniforms;
    detail_1 = (_e254.pv_detail != 0u);
    let _e258 = pv_uniforms;
    weatherTime = _e258.pv_weatherTime;
    let _e260 = pv_uniforms;
    giantScale = _e260.pv_giantScale;
    let _e262 = pv_uniforms;
    mwStorm = _e262.pv_mwStorm;
    let _e264 = pv_uniforms;
    giantType = _e264.pv_giantType;
    let _e266 = pv_uniforms;
    storm = _e266.pv_storm;
    let _e268 = pv_uniforms;
    airTemperature = _e268.pv_airTemperature;
    let _e270 = pv_uniforms;
    windPhase = _e270.pv_windPhase;
    let _e272 = pv_uniforms;
    airSweep = _e272.pv_airSweep;
    let _e274 = pv_uniforms;
    ringLimits = _e274.pv_ringLimits;
    let _e276 = pv_uniforms;
    gpuViewportSize = _e276.pv_gpuViewportSize;
    let _e279 = gl_FragCoord_1;
    let _e281 = gpuViewportSize;
    let _e283 = gl_FragCoord_1;
    let _e286 = gl_FragCoord_1;
    let _e287 = _e286.zw;
    pv_fragCoord = vec4<f32>(_e279.x, (_e281.y - _e283.y), _e287.x, _e287.y);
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
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`storm`,type:`float`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`float`},{name:`airTemperature`,type:`float`,count:1,array:!1,offset:536,stride:4,columns:1,rows:1,kind:`float`},{name:`windPhase`,type:`float`,count:1,array:!1,offset:540,stride:4,columns:1,rows:1,kind:`float`},{name:`airSweep`,type:`float`,count:1,array:!1,offset:544,stride:4,columns:1,rows:1,kind:`float`},{name:`ringLimits`,type:`vec2`,count:1,array:!1,offset:552,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:560,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:576,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`weather`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ocean`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`heightTex`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`droplets`,type:`sampler3D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`rayOffsets`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeCloudVolume`,type:`sampler3D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`localTile`,type:`sampler2D`,textureBinding:17,samplerBinding:18,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:19,samplerBinding:20,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ringProfile`,type:`sampler2D`,textureBinding:21,samplerBinding:22,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};