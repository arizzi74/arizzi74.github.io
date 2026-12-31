var e={label:`giant-air`,vertex:`struct PeriluneUniforms {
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

    let _e93 = position_1;
    let _e95 = uClip;
    let _e98 = uClip;
    p = ((_e93.xy * _e95.zw) + _e98.xy);
    let _e102 = p;
    vScreen = _e102;
    let _e103 = uLook;
    let _e104 = uRight;
    let _e105 = p;
    let _e108 = uSize;
    let _e112 = uUp;
    let _e113 = p;
    let _e116 = uSize;
    vRay = ((_e103 + ((_e104 * _e105.x) * _e108.x)) + ((_e112 * _e113.y) * _e116.y));
    let _e121 = p;
    gl_Position = vec4<f32>(_e121.x, _e121.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e94 = pv_uniforms;
    uRight = _e94.pv_uRight;
    let _e96 = pv_uniforms;
    uUp = _e96.pv_uUp;
    let _e98 = pv_uniforms;
    uLook = _e98.pv_uLook;
    let _e100 = pv_uniforms;
    uSize = _e100.pv_uSize;
    let _e102 = pv_uniforms;
    uClip = _e102.pv_uClip;
    pv_main();
    let _e105 = gl_Position;
    let _e107 = gl_Position;
    gl_Position.z = ((_e105.z + _e107.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e104 = vRay;
    let _e106 = vScreen;
    let _e108 = gl_Position;
    return VertexOutput(_e104, _e106, _e108);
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
    let _e148 = value_1;
    let _e149 = dpdy(_e148);
    return -(_e149);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e148 = value_3;
    let _e149 = dpdy(_e148);
    return -(_e149);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e148 = value_5;
    let _e149 = dpdy(_e148);
    return -(_e149);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e148 = value_7;
    let _e149 = dpdy(_e148);
    return -(_e149);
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
    let _e155 = r_1;
    let _e156 = r_1;
    let _e158 = along_1;
    let _e159 = along_1;
    closest = sqrt(max(0f, ((_e155 * _e156) - (_e158 * _e159))));
    let _e167 = along_1;
    q = (abs(_e167) * 20.2202f);
    let _e172 = along_1;
    if (_e172 >= 0f) {
        {
            let _e175 = unit;
            let _e177 = r_1;
            let _e182 = invH;
            let _e187 = q;
            let _e190 = q;
            let _e193 = q;
            let _e202 = along_1;
            let _e203 = along_1;
            let _e205 = r_1;
            let _e206 = r_1;
            return (((_e175 * exp((-(max(0f, (_e177 - 1f))) * _e182))) / (1f + (_e187 * (1.12838f + ((0.64f * _e190) / (1f + _e193)))))) * sqrt(max(0f, (1f - ((_e202 * _e203) / (_e205 * _e206))))));
        }
    }
    let _e213 = closest;
    if (_e213 > 1.015f) {
        return 0f;
    }
    let _e218 = q;
    let _e221 = q;
    let _e223 = q;
    incoming = tanh(min(10f, (_e218 * (1.12838f + ((0.086f * _e221) * _e223)))));
    let _e230 = unit;
    let _e232 = incoming;
    let _e236 = closest;
    let _e241 = invH;
    return ((_e230 * (1f + _e232)) * exp((-(max(0f, (_e236 - 1f))) * _e241)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e150 = lamp_1;
    let _e154 = ray_1;
    let _e155 = lamp_1;
    let _e161 = ray_1;
    let _e162 = lamp_1;
    let _e166 = lamp_1;
    return (((_e150.w > 0f) && (dot(_e154, _e155.xyz) > 0f)) && (length(cross(_e161, _e162.xyz)) < _e166.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e148 = ray_3;
    let _e149 = foregroundA;
    let _e150 = eclipsed(_e148, _e149);
    let _e151 = ray_3;
    let _e152 = foregroundB;
    let _e153 = eclipsed(_e151, _e152);
    if (_e150 || _e153) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e151 = a_1;
    return clamp(_e151, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e151 = a_3;
    let _e152 = a_3;
    return (_e151 * _e152);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e151 = x_1;
    x_1 = clamp(_e151, -1f, 1f);
    let _e156 = x_1;
    let _e158 = x_1;
    let _e161 = x_1;
    let _e162 = x_1;
    return (acos(_e156) - (_e158 * sqrt(max(0f, (1f - (_e161 * _e162))))));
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
    let _e155 = d_1;
    let _e156 = r_3;
    let _e157 = s_1;
    if (_e155 >= (_e156 + _e157)) {
        return 1f;
    }
    let _e161 = d_1;
    let _e162 = r_3;
    let _e163 = s_1;
    if (_e161 <= abs((_e162 - _e163))) {
        let _e167 = r_3;
        let _e168 = s_1;
        if (_e167 >= _e168) {
            local = 0f;
        } else {
            let _e172 = r_3;
            let _e173 = s_1;
            let _e175 = sq((_e172 / _e173));
            local = (1f - _e175);
        }
        let _e178 = local;
        return _e178;
    }
    let _e179 = d_1;
    let _e180 = d_1;
    let _e182 = r_3;
    let _e183 = s_1;
    let _e185 = r_3;
    let _e186 = s_1;
    let _e191 = d_1;
    x_2 = (((_e179 * _e180) + ((_e182 - _e183) * (_e185 + _e186))) / (2f * _e191));
    let _e196 = x_2;
    let _e197 = r_3;
    let _e199 = capArea((_e196 / _e197));
    let _e200 = r_3;
    let _e201 = s_1;
    let _e203 = sq((_e200 / _e201));
    let _e205 = d_1;
    let _e206 = x_2;
    let _e208 = s_1;
    let _e210 = capArea(((_e205 - _e206) / _e208));
    let _e214 = sat((1f - (((_e199 * _e203) + _e210) / PI)));
    return _e214;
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
    let _e151 = shadowCount;
    if (_e151 == 0i) {
        return 1f;
    }
    loop {
        let _e161 = i;
        if !((_e161 < 4i)) {
            break;
        }
        {
            let _e168 = i;
            let _e169 = shadowCount;
            if (_e168 >= _e169) {
                break;
            }
            let _e171 = i;
            let _e173 = shadowStretch[_e171];
            companion = (_e173.w > 0f);
            let _e178 = companion;
            if _e178 {
                let _e179 = shadowSource;
                local_1 = _e179.zw;
            } else {
                let _e181 = shadowSource;
                local_1 = _e181.xy;
            }
            let _e184 = local_1;
            size = _e184;
            let _e186 = companion;
            if _e186 {
                let _e187 = shadowPartner;
                local_2 = _e187;
            } else {
                let _e188 = shadowSun;
                local_2 = _e188.xyz;
            }
            let _e191 = local_2;
            let _e192 = size;
            let _e194 = point_1;
            ray_4 = (_e191 - (_e192.y * _e194));
            let _e198 = size;
            let _e200 = ray_4;
            let _e201 = ray_4;
            width = (_e198.x * inverseSqrt(dot(_e200, _e201)));
            let _e206 = i;
            let _e208 = casters[_e206];
            let _e210 = point_1;
            offset = (_e208.xyz - _e210);
            let _e213 = i;
            let _e215 = shadowStretch[_e213];
            stretch = _e215.xyz;
            let _e218 = offset;
            let _e219 = stretch;
            let _e220 = stretch;
            let _e221 = offset;
            offset = (_e218 + (_e219 * dot(_e220, _e221)));
            let _e225 = ray_4;
            let _e226 = stretch;
            let _e227 = stretch;
            let _e228 = ray_4;
            ray_4 = normalize((_e225 + (_e226 * dot(_e227, _e228))));
            let _e233 = offset;
            let _e234 = ray_4;
            z = dot(_e233, _e234);
            let _e237 = z;
            if (_e237 > 0f) {
                {
                    let _e240 = offset;
                    let _e241 = z;
                    let _e242 = ray_4;
                    let _e246 = i;
                    let _e248 = casters[_e246];
                    let _e251 = z;
                    let _e252 = width;
                    let _e255 = transmitted(length((_e240 - (_e241 * _e242))), _e248.w, max(0.0000001f, (_e251 * _e252)));
                    disk = _e255;
                    let _e257 = companion;
                    if _e257 {
                        let _e258 = secondary;
                        let _e259 = disk;
                        secondary = min(_e258, _e259);
                    } else {
                        let _e261 = visible;
                        let _e262 = disk;
                        visible = min(_e261, _e262);
                    }
                }
            }
        }
        continuing {
            let _e165 = i;
            i = (_e165 + 1i);
        }
    }
    let _e264 = visible;
    let _e265 = secondary;
    let _e266 = shadowSun;
    return mix(_e264, _e265, _e266.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e151 = p_1;
    p3_ = fract((vec3<f32>(_e151.xyx) * 0.1031f));
    let _e158 = p3_;
    let _e159 = p3_;
    let _e160 = p3_;
    p3_ = (_e158 + vec3(dot(_e159, (_e160.yzx + vec3(33.33f)))));
    let _e168 = p3_;
    let _e170 = p3_;
    let _e173 = p3_;
    return fract(((_e168.x + _e170.y) * _e173.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e151 = n_1;
    let _e153 = n_1;
    let _e161 = n_1;
    return vec2<f32>(((atan2(_e151.z, _e153.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e161.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e151 = v_1;
    let _e152 = axisX;
    let _e154 = v_1;
    let _e155 = axisY;
    let _e157 = v_1;
    let _e158 = axisZ;
    return vec3<f32>(dot(_e151, _e152), dot(_e154, _e155), dot(_e157, _e158));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e151 = uv_1;
    let _e153 = uv_1;
    return vec2<f32>(_e151.x, clamp(_e153.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e153 = uv_3;
    let _e154 = dpdx(_e153);
    a_4 = _e154;
    let _e156 = uv_3;
    let _e157 = pv_dFdy_1(_e156);
    b = _e157;
    let _e159 = a_4;
    if (abs(_e159.x) > 0.5f) {
        let _e165 = a_4;
        let _e167 = a_4;
        a_4.x = (_e165.x - sign(_e167.x));
    }
    let _e171 = b;
    if (abs(_e171.x) > 0.5f) {
        let _e177 = b;
        let _e179 = b;
        b.x = (_e177.x - sign(_e179.x));
    }
    let _e183 = uv_3;
    let _e184 = coord(_e183);
    let _e185 = a_4;
    let _e186 = b;
    let _e187 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e184, _e185, _e186);
    return _e187;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e155 = uv_5;
    let _e156 = readMap(pv_map_texture_1, pv_map_sampler_1, _e155);
    return _e156;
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
    let _e153 = p_3;
    let _e157 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e153 / vec2(256f)));
    return _e157.x;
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
    let _e164 = scale_3;
    let _e165 = gradient_5;
    let _e166 = noisePixels(_e164, _e165);
    pixels_2 = _e166;
    let _e169 = p_5;
    let _e170 = pixels_2;
    let _e171 = noise(_e169, _e170);
    n_2 = (0.5f * _e171);
    let _e174 = r_4;
    let _e175 = p_5;
    p_5 = (_e174 * _e175);
    let _e177 = pixels_2;
    pixels_2 = (_e177 * 2.09f);
    let _e180 = n_2;
    let _e182 = p_5;
    let _e183 = pixels_2;
    let _e184 = noise(_e182, _e183);
    n_2 = (_e180 + (0.25f * _e184));
    let _e187 = r_4;
    let _e188 = p_5;
    p_5 = (_e187 * _e188);
    let _e190 = pixels_2;
    pixels_2 = (_e190 * 2.09f);
    let _e193 = n_2;
    let _e195 = p_5;
    let _e196 = pixels_2;
    let _e197 = noise(_e195, _e196);
    n_2 = (_e193 + (0.14f * _e197));
    let _e200 = r_4;
    let _e201 = p_5;
    p_5 = (_e200 * _e201);
    let _e203 = pixels_2;
    pixels_2 = (_e203 * 2.09f);
    let _e206 = n_2;
    let _e208 = p_5;
    let _e209 = pixels_2;
    let _e210 = noise(_e208, _e209);
    n_2 = (_e206 + (0.075f * _e210));
    let _e213 = n_2;
    let _e215 = r_4;
    let _e216 = p_5;
    let _e218 = pixels_2;
    let _e221 = noise((_e215 * _e216), (_e218 * 2.09f));
    return (_e213 + (0.035f * _e221));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e151 = p_7;
    let _e159 = fbm(_e151, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e159;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e151 = p_9;
    f = fract(_e151);
    let _e154 = p_9;
    i_1 = floor(_e154);
    let _e157 = f;
    let _e158 = f;
    let _e162 = f;
    f = ((_e157 * _e158) * (vec3(3f) - (2f * _e162)));
    let _e167 = i_1;
    let _e169 = f;
    let _e175 = i_1;
    a_5 = ((_e167.xy + _e169.xy) + (vec2<f32>(37f, 17f) * _e175.z));
    let _e180 = a_5;
    let _e188 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e180 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e190 = a_5;
    let _e199 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e190 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e201 = f;
    return mix(_e188.x, _e199.x, _e201.z);
}

fn advectedWeather(uv_6: vec2<f32>) -> vec3<f32> {
    var uv_7: vec2<f32>;
    var field: vec4<f32>;

    uv_7 = uv_6;
    let _e152 = uv_7;
    let _e155 = uv_7;
    let _e162 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e152.x), clamp(_e155.y, 0f, 1f)), 0f);
    field = _e162;
    let _e165 = field;
    let _e171 = field;
    return (((2f * _e165.xyz) - vec3(1f)) * _e171.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e156 = density_1;
    let _e161 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e156) * (1f - smoothstep(0.76f, 1f, _e161)));
    let _e166 = density_1;
    let _e168 = tracer_1;
    let _e170 = edge;
    let _e173 = sat((_e166 + ((0.24f * _e168) * _e170)));
    return _e173;
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e152 = a_7;
    c = cos(_e152);
    let _e155 = a_7;
    s_2 = sin(_e155);
    let _e158 = c;
    let _e159 = s_2;
    let _e160 = s_2;
    let _e162 = c;
    return mat2x2<f32>(vec2<f32>(_e158, _e159), vec2<f32>(-(_e160), _e162));
}

fn stormOffset(uv_8: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_9 = uv_8;
    center_1 = center;
    axes_1 = axes;
    let _e156 = uv_9;
    let _e157 = center_1;
    p_10 = (_e156 - _e157);
    let _e161 = p_10;
    let _e163 = p_10;
    p_10.x = (_e161.x - round(_e163.x));
    let _e167 = p_10;
    let _e168 = axes_1;
    return (_e167 / _e168);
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
    let _e158 = uv_11;
    let _e159 = origin_1;
    let _e160 = axes_3;
    let _e161 = stormOffset(_e158, _e159, _e160);
    p_11 = _e161;
    let _e163 = p_11;
    r_5 = length(_e163);
    let _e166 = phase_1;
    let _e167 = turn(_e166);
    let _e168 = p_11;
    core = (_e167 * _e168);
    let _e171 = phase_1;
    let _e175 = phase_1;
    let _e178 = r_5;
    let _e186 = turn(((sin(_e171) * 0.31f) + (sin(((_e175 * 2f) + (_e178 * 7f))) * 0.076f)));
    let _e187 = p_11;
    rim = (_e186 * _e187);
    let _e190 = rim;
    let _e191 = core;
    let _e195 = r_5;
    diff = mix(_e190, _e191, vec2((1f - smoothstep(0.46f, 1.03f, _e195))));
    let _e201 = uv_11;
    let _e202 = diff;
    let _e203 = p_11;
    let _e205 = axes_3;
    let _e210 = r_5;
    let _e211 = r_5;
    return (_e201 + (((_e202 - _e203) * _e205) * (1f - smoothstep(0.24f, 1.15f, (_e210 * _e211)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e153 = t_1;
    a_8 = (fract((_e153 + 0.5f)) - 0.5f);
    let _e162 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e162));
    let _e165 = a_8;
    let _e166 = t_1;
    return vec2<f32>(_e165, (fract(_e166) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e155 = u_1;
    let _e161 = u_1;
    return vec2<f32>(cos((6.2831855f * _e155)), sin((6.2831855f * _e161)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e152 = lat_1;
    x_3 = abs(_e152);
    let _e158 = lat_1;
    west = (-9f - (5f * cos((_e158 * 13f))));
    let _e166 = x_3;
    let _e171 = sq(((_e166 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e171)));
    let _e178 = x_3;
    let _e183 = sq(((_e178 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e183)));
    let _e188 = west;
    let _e189 = east;
    let _e191 = polar;
    return ((_e188 + _e189) + _e191);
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
    let _e154 = uv_13;
    phi = (PI * (_e154.y - 0.5f));
    let _e160 = weatherTime;
    t_2 = (_e160 / dayLength);
    let _e164 = phi;
    cosLat = max(0.22f, cos(_e164));
    let _e168 = phi;
    let _e169 = earthJet(_e168);
    zonal = _e169;
    let _e171 = uv_13;
    let _e173 = parallelCircle(_e171.x);
    unit_1 = _e173;
    let _e175 = unit_1;
    let _e178 = phi;
    let _e181 = t_2;
    let _e187 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e175 * 0.024f) + vec2<f32>((_e178 * 0.093f), (_e181 * 0.002f))), 0f);
    eddy = (_e187.yz - vec2(0.5f));
    let _e193 = phi;
    let _e196 = unit_1;
    let _e201 = t_2;
    wave = sin((((_e193 * 16f) + (_e196.y * 4f)) + (_e201 * 0.81f)));
    let _e207 = zonal;
    let _e208 = eddy;
    let _e215 = cosLat;
    let _e218 = wave;
    let _e220 = eddy;
    wind = vec2<f32>((((_e207 + (_e208.x * 12f)) * 0.002156f) / _e215), (((0.57f * _e218) + _e220.y) * 0.019f));
    let _e227 = uv_13;
    let _e228 = wind;
    let _e229 = age_1;
    q_1 = (_e227 - (_e228 * _e229));
    let _e233 = q_1;
    let _e235 = t_2;
    let _e238 = phi;
    let _e245 = t_2;
    let _e248 = unit_1;
    q_1 = (_e233 + vec2<f32>((0.00067f * cos(((_e235 * 5.2f) + (_e238 * 14f)))), (0.0012f * sin(((_e245 * 4.6f) + (_e248.x * 13f))))));
    let _e257 = q_1;
    let _e264 = t_2;
    let _e268 = vortex(_e257, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e264) * 1.94f));
    q_1 = _e268;
    let _e269 = q_1;
    let _e276 = t_2;
    let _e280 = vortex(_e269, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e276) * 2.83f));
    q_1 = _e280;
    let _e281 = q_1;
    let _e288 = t_2;
    let _e291 = vortex(_e281, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e288 * 2.22f));
    q_1 = _e291;
    let _e292 = q_1;
    return _e292;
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
    let _e154 = uv_15;
    phi_1 = (PI * (_e154.y - 0.5f));
    let _e160 = uv_15;
    let _e162 = parallelCircle(_e160.x);
    unit_2 = _e162;
    let _e165 = phi_1;
    let _e168 = unit_2;
    let _e173 = unit_2;
    let _e177 = weatherTime;
    wave_1 = sin(((((21f * _e165) + (3.3f * _e168.y)) + (7.7f * _e173.x)) + (_e177 * 0.000035f)));
    let _e183 = phi_1;
    let _e184 = earthJet(_e183);
    jet = _e184;
    let _e186 = jet;
    let _e196 = jet;
    jump = ((clamp((_e186 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e196));
    let _e200 = uv_15;
    let _e201 = jet;
    let _e202 = jump;
    let _e207 = phi_1;
    let _e212 = wave_1;
    let _e215 = age_3;
    let _e219 = wave_1;
    return ((_e200 - (vec2<f32>((((_e201 + _e202) * 0.002156f) / max(0.24f, cos(_e207))), (0.009f * _e212)) * _e215)) + vec2<f32>((0.0038f * _e219), 0.0015f));
}

fn cycloneOffset(uv_16: vec2<f32>) -> vec3<f32> {
    var uv_17: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_17 = uv_16;
    let _e154 = uv_17;
    let _e158 = uv_17;
    let _e163 = uv_17;
    let _e168 = uv_17;
    if ((((_e154.x > 0.62f) && (_e158.x < 0.717f)) && (_e163.y > 0.54f)) && (_e168.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e176 = uv_17;
        let _e180 = uv_17;
        let _e185 = uv_17;
        let _e190 = uv_17;
        if ((((_e176.x > 0.31f) && (_e180.x < 0.391f)) && (_e185.y > 0.551f)) && (_e190.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e198 = uv_17;
            let _e202 = uv_17;
            let _e207 = uv_17;
            let _e212 = uv_17;
            if ((((_e198.x > 0.834f) && (_e202.x < 0.952f)) && (_e207.y > 0.532f)) && (_e212.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e220 = uv_17;
                let _e224 = uv_17;
                let _e229 = uv_17;
                let _e234 = uv_17;
                if ((((_e220.x > 0.68f) && (_e224.x < 0.78f)) && (_e229.y > 0.361f)) && (_e234.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e244 = weatherTime;
    t_3 = (_e244 / dayLength);
    let _e250 = t_3;
    let _e256 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e250))), (0.0032f * sin((1.58f * _e256))));
    let _e263 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e263.y - 0.5f)))), 20015f) / vec2(438f));
    let _e276 = uv_17;
    let _e277 = origin_2;
    let _e279 = movement;
    let _e281 = scale_4;
    let _e282 = (((_e276 - _e277) - _e279) * _e281);
    let _e283 = origin_2;
    if (_e283.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e291 = local_3;
    return vec3<f32>(_e282.x, _e282.y, _e291);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e155 = p_13;
    let _e163 = mip_1;
    let _e164 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e155 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e163);
    return (_e164.xy - vec2(0.5f));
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
    let _e155 = local_5;
    let _e157 = local_5;
    let _e159 = local_5;
    u_2 = vec2<f32>(_e155.x, (_e157.y * _e159.z));
    let _e164 = u_2;
    r_6 = length(_e164);
    let _e167 = r_6;
    if (_e167 > 1.16f) {
        return vec4(0f);
    }
    let _e172 = weatherTime;
    t_4 = (_e172 / dayLength);
    let _e175 = u_2;
    let _e177 = u_2;
    theta = atan2(_e175.y, (_e177.x + 0.0000001f));
    let _e185 = t_4;
    let _e188 = r_6;
    let _e194 = turn(((-5.4f * _e185) + (1.61f * log((_e188 + 0.056f)))));
    let _e195 = u_2;
    a_9 = (_e194 * _e195);
    let _e199 = t_4;
    let _e204 = weatherAge((_e199 / 0.016f), (&mixing));
    age_4 = (_e204 * 0.016f);
    let _e210 = r_6;
    let _e211 = r_6;
    spin = (73f / (1f + ((_e210 * _e211) * 69f)));
    let _e218 = age_4;
    let _e221 = spin;
    let _e223 = turn((-(_e218.x) * _e221));
    let _e224 = a_9;
    b_1 = (_e223 * _e224);
    let _e227 = age_4;
    let _e230 = spin;
    let _e232 = turn((-(_e227.y) * _e230));
    let _e233 = a_9;
    c_1 = (_e232 * _e233);
    let _e238 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e238) * 0.027f)));
    let _e245 = a_9;
    let _e248 = mip_2;
    let _e249 = cycloneTexture((_e245 * 6.4f), _e248);
    outer = _e249;
    let _e253 = t_4;
    let _e255 = turn((-3.9f * _e253));
    let _e256 = u_2;
    let _e260 = mip_2;
    let _e261 = cycloneTexture(((_e255 * _e256) * 9f), _e260);
    squall = _e261;
    let _e264 = b_1;
    let _e267 = outer;
    let _e270 = mip_2;
    let _e271 = cycloneTexture(((17f * _e264) + (0.91f * _e267)), _e270);
    let _e273 = c_1;
    let _e276 = outer;
    let _e279 = mip_2;
    let _e280 = cycloneTexture(((17f * _e273) + (0.91f * _e276)), _e279);
    let _e281 = mixing;
    tower = mix(_e271, _e280, vec2(_e281));
    let _e285 = b_1;
    let _e288 = tower;
    let _e292 = mip_2;
    let _e293 = cycloneTexture(((_e285 * 53f) + (_e288 * 2f)), _e292);
    let _e294 = c_1;
    let _e297 = tower;
    let _e301 = mip_2;
    let _e302 = cycloneTexture(((_e294 * 53f) + (_e297 * 2f)), _e301);
    let _e303 = mixing;
    lobe = mix(_e293, _e302, vec2(_e303));
    let _e308 = a_9;
    let _e311 = lobe;
    let _e315 = tower;
    let _e318 = mip_2;
    let _e321 = cycloneTexture((((142f * _e308) + (2.6f * _e311)) + (2.1f * _e315)), (_e318 + 0.07f));
    fine = _e321;
    let _e325 = footprintKm_1;
    if (_e325 < 6f) {
        {
            let _e329 = a_9;
            let _e332 = lobe;
            let _e336 = fine;
            let _e340 = footprintKm_1;
            let _e348 = cycloneTexture((((461f * _e329) + (1.79f * _e332)) + (1.35f * _e336)), clamp(log2((max(0.001f, _e340) * 0.89f)), 0f, 3f));
            cu = _e348;
            let _e350 = cu;
            let _e354 = cu;
            let _e362 = footprintKm_1;
            curl = (((_e350.x * 0.29f) + (_e354.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e362)));
            let _e366 = footprintKm_1;
            if (_e366 < 1.6f) {
                {
                    let _e370 = cu;
                    let _e373 = fine;
                    detailOffset = ((1.63f * _e370) + (1.17f * _e373));
                    let _e378 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e378) * 1.72f)), 0f, 2f);
                    let _e388 = b_1;
                    let _e390 = detailOffset;
                    let _e392 = tuftMip;
                    let _e393 = cycloneTexture(((1216f * _e388) + _e390), _e392);
                    let _e395 = c_1;
                    let _e397 = detailOffset;
                    let _e399 = tuftMip;
                    let _e400 = cycloneTexture(((1216f * _e395) + _e397), _e399);
                    let _e401 = mixing;
                    tuft = mix(_e393, _e400, vec2(_e401));
                    let _e405 = curl;
                    let _e406 = tuft;
                    let _e413 = footprintKm_1;
                    curl = (_e405 + ((_e406.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e413))));
                }
            }
        }
    }
    let _e419 = outer;
    let _e423 = tower;
    let _e428 = lobe;
    let _e433 = fine;
    billow = ((((0.54f * _e419.x) + (0.42f * _e423.y)) + (0.29f * _e428.x)) + (0.17f * _e433.x));
    let _e439 = tower;
    let _e443 = lobe;
    let _e448 = fine;
    cell = (((0.43f * _e439.x) + (0.43f * _e443.y)) + (0.28f * _e448.y));
    let _e453 = r_6;
    let _e456 = outer;
    let _e461 = tower;
    let _e466 = squall;
    let _e472 = lobe;
    stormRadius = ((_e453 * (((1f + (0.14f * _e456.y)) + (0.13f * _e461.x)) + (0.23f * _e466.x))) + (0.014f * _e472.x));
    let _e477 = theta;
    let _e479 = t_4;
    let _e483 = r_6;
    let _e490 = outer;
    let _e495 = tower;
    phase_2 = ((((_e477 - (5.4f * _e479)) + (1.91f * log((_e483 + 0.054f)))) + (0.69f * _e490.x)) + (0.25f * _e495.x));
    let _e501 = phase_2;
    let _e509 = phase_2;
    let _e512 = r_6;
    let _e520 = phase_2;
    bands = (((0.52f * sin(((_e501 * 3f) + 1.48f))) + (0.28f * sin(((_e509 * 5f) + (_e512 * 7f))))) + (0.18f * sin(((_e520 * 7f) + 0.4f))));
    let _e529 = bands;
    let _e532 = billow;
    let _e536 = squall;
    spiral = (((_e529 * 0.154f) + (_e532 * 0.63f)) + (_e536.y * 0.16f));
    let _e542 = stormRadius;
    let _e547 = sq(((_e542 - 0.084f) / 0.047f));
    eyewall = exp(-(_e547));
    let _e554 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e554)) * 0.53f);
    let _e561 = central;
    let _e563 = spiral;
    let _e566 = eyewall;
    let _e570 = curl;
    density_2 = ((((0.31f + _e561) + _e563) + (0.39f * _e566)) + (0.39f * _e570));
    let _e576 = density_2;
    let _e578 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e576 - (0.21f * _e578)));
    let _e585 = stormRadius;
    let _e588 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e585 + (0.21f * min(0.32f, (_e588 / cycloneKm)))));
    let _e598 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e598));
    let _e604 = cell;
    let _e608 = billow;
    let _e612 = eyewall;
    let _e616 = spiral;
    let _e619 = curl;
    let _e622 = squall;
    shade = ((((((0.37f + (0.47f * _e604)) + (0.29f * _e608)) + (0.075f * _e612)) + (0.11f * _e616)) + _e619) + (0.21f * _e622.x));
    let _e627 = weight;
    let _e628 = cloud;
    let _e629 = eye;
    let _e631 = shade;
    let _e632 = sat(_e631);
    let _e633 = eyewall;
    let _e634 = eye;
    return vec4<f32>(_e627, (_e628 * _e629), _e632, (_e633 * _e634));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e153 = lat_3;
    a_10 = abs(_e153);
    let _e156 = giantType;
    if (_e156 == 0i) {
        {
            let _e160 = a_10;
            let _e163 = sq((_e160 / 0.164f));
            let _e168 = a_10;
            let _e173 = sq(((_e168 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e163))) + (48f * exp(-(_e173))));
            let _e181 = a_10;
            let _e186 = sq(((_e181 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e186)));
            let _e192 = a_10;
            let _e200 = lat_3;
            temperate = ((58f * sin(((_e192 * 35f) - 1.4f))) + (27f * sin(((_e200 * 63f) + 0.5f))));
            let _e209 = direct;
            let _e210 = west_1;
            let _e212 = temperate;
            let _e215 = a_10;
            return ((_e209 + _e210) + (_e212 * smoothstep(0.25f, 0.55f, _e215)));
        }
    }
    let _e219 = giantType;
    if (_e219 == 1i) {
        let _e223 = a_10;
        let _e226 = sq((_e223 / 0.31f));
        let _e231 = lat_3;
        let _e238 = lat_3;
        return (((408f * exp(-(_e226))) + (73f * cos((_e231 * 26f)))) + (34f * sin((_e238 * 55f))));
    }
    let _e244 = giantType;
    if (_e244 == 2i) {
        let _e252 = a_10;
        let _e258 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e252))) + (21f * sin((18f * _e258))));
    }
    let _e263 = giantType;
    if (_e263 == 3i) {
        let _e271 = a_10;
        let _e277 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e271))) + (81f * sin((14f * _e277))));
    }
    let _e282 = giantType;
    if (_e282 == 4i) {
        let _e286 = a_10;
        let _e289 = sq((_e286 / 0.61f));
        let _e295 = lat_3;
        return ((2850f * exp(-(_e289))) + (361f * cos((11f * _e295))));
    }
    let _e300 = giantType;
    if (_e300 == 10i) {
        let _e304 = a_10;
        let _e307 = sq((_e304 / 0.68f));
        let _e313 = lat_3;
        return ((2070f * exp(-(_e307))) + (344f * cos((17f * _e313))));
    }
    let _e318 = giantType;
    if (_e318 == 11i) {
        let _e322 = a_10;
        let _e325 = sq((_e322 / 0.31f));
        let _e330 = lat_3;
        let _e337 = lat_3;
        return (((253f * exp(-(_e325))) + (83f * sin((_e330 * 26f)))) + (51f * cos((_e337 * 43f))));
    }
    let _e343 = giantType;
    if (_e343 == 9i) {
        let _e347 = lat_3;
        let _e355 = lat_3;
        let _e363 = lat_3;
        return (((92f * cos(((_e347 * 24f) + 0.57f))) + (57f * sin((_e355 * 53f)))) + (37f * cos((11f * _e363))));
    }
    let _e368 = giantType;
    k = (f32(_e368) - 4f);
    let _e374 = lat_3;
    let _e376 = k;
    let _e379 = k;
    let _e386 = lat_3;
    let _e388 = k;
    let _e397 = a_10;
    let _e400 = sq((_e397 / 0.26f));
    return (((248f * cos(((_e374 * (9f + _e376)) + (_e379 * 0.35f)))) + (87f * sin((_e386 * (24f + (_e388 * 3f)))))) + (147f * exp(-(_e400))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    let _e152 = giantType;
    if (_e152 == 0i) {
        local_11 = 2.45f;
    } else {
        let _e156 = giantType;
        if (_e156 == 1i) {
            local_10 = 0.94f;
        } else {
            let _e160 = giantType;
            if (_e160 == 2i) {
                local_9 = 0.71f;
            } else {
                let _e164 = giantType;
                if (_e164 == 3i) {
                    local_8 = 0.48f;
                } else {
                    let _e168 = giantType;
                    let _e171 = giantType;
                    if ((_e168 == 4i) || (_e171 == 10i)) {
                        local_7 = 0.37f;
                    } else {
                        let _e176 = giantType;
                        if (_e176 == 9i) {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e182 = local_6;
                        local_7 = _e182;
                    }
                    let _e184 = local_7;
                    local_8 = _e184;
                }
                let _e186 = local_8;
                local_9 = _e186;
            }
            let _e188 = local_9;
            local_10 = _e188;
        }
        let _e190 = local_10;
        local_11 = _e190;
    }
    let _e192 = local_11;
    days = _e192;
    let _e194 = weatherTime;
    let _e195 = days;
    let _e200 = weatherAge((_e194 / (dayLength * _e195)), w_1);
    let _e201 = days;
    return (_e200 * _e201);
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
    let _e155 = weatherTime;
    f_1 = (_e155 / dayLength);
    let _e158 = uv_19;
    lat_4 = ((_e158.y - 0.5f) * PI);
    let _e165 = lat_4;
    c_2 = max(0.29f, cos(_e165));
    let _e172 = uv_19;
    lon = (6.2831855f * _e172.x);
    let _e176 = lat_4;
    let _e177 = giantWind(_e176);
    u_3 = _e177;
    let _e179 = giantType;
    if (_e179 == 1i) {
        local_17 = 77f;
    } else {
        let _e183 = giantType;
        if (_e183 == 2i) {
            local_16 = -51f;
        } else {
            let _e188 = giantType;
            if (_e188 == 3i) {
                local_15 = -153f;
            } else {
                let _e193 = giantType;
                let _e196 = giantType;
                if ((_e193 == 4i) || (_e196 == 10i)) {
                    local_14 = 1070f;
                } else {
                    let _e201 = giantType;
                    if (_e201 == 9i) {
                        local_13 = 0f;
                    } else {
                        let _e205 = giantType;
                        if (_e205 > 4i) {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e211 = local_12;
                        local_13 = _e211;
                    }
                    let _e213 = local_13;
                    local_14 = _e213;
                }
                let _e215 = local_14;
                local_15 = _e215;
            }
            let _e217 = local_15;
            local_16 = _e217;
        }
        let _e219 = local_16;
        local_17 = _e219;
    }
    let _e221 = local_17;
    current = _e221;
    let _e226 = radius;
    turns = (dayLength / (6.2831855f * _e226));
    let _e230 = uv_19;
    let _e232 = parallelCircle(_e230.x);
    let _e235 = lat_4;
    let _e238 = f_1;
    let _e244 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e232 * 0.016f) + vec2<f32>((_e235 * 0.1f), (_e238 * 0.003f))), 0f);
    curl_1 = (_e244.xy - vec2(0.5f));
    let _e250 = u_3;
    let _e251 = c_2;
    let _e253 = current;
    let _e255 = curl_1;
    let _e260 = turns;
    let _e263 = curl_1;
    let _e266 = lon;
    let _e269 = lat_4;
    let _e273 = f_1;
    vel = vec2<f32>(((((_e250 / _e251) - _e253) + (_e255.x * 16f)) * _e260), (0.0024f * (_e263.y + (0.36f * sin((((_e266 * 8f) + (_e269 * 38f)) - (_e273 * 2f)))))));
    let _e283 = uv_19;
    let _e284 = vel;
    let _e285 = age_6;
    let _e288 = current;
    let _e289 = f_1;
    let _e291 = turns;
    q_2 = ((_e283 - (_e284 * _e285)) - vec2<f32>(fract(((_e288 * _e289) * _e291)), 0f));
    let _e298 = giantType;
    if (_e298 == 0i) {
        {
            let _e301 = uv_19;
            let _e308 = stormOffset(_e301, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e308;
            let _e310 = q_2;
            let _e311 = uv_19;
            let _e315 = a_11;
            q_2 = mix(_e310, _e311, vec2((1f - smoothstep(0.87f, 2.14f, length(_e315)))));
            let _e321 = q_2;
            let _e328 = f_1;
            let _e332 = vortex(_e321, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e328) * 1.82f));
            q_2 = _e332;
            let _e333 = q_2;
            let _e340 = f_1;
            let _e344 = vortex(_e333, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e340) * 1.71f));
            q_2 = _e344;
        }
    }
    let _e345 = giantType;
    if (_e345 == 9i) {
        {
            let _e348 = q_2;
            let _e355 = age_6;
            let _e359 = vortex(_e348, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e355) * 1.72f));
            q_2 = _e359;
            let _e360 = q_2;
            let _e367 = age_6;
            let _e370 = vortex(_e360, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e367 * 1.11f));
            q_2 = _e370;
            let _e371 = q_2;
            let _e378 = age_6;
            let _e382 = vortex(_e371, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e378) * 1.4f));
            q_2 = _e382;
        }
    }
    let _e383 = q_2;
    return _e383;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e153 = p_15;
    i_2 = floor(_e153);
    let _e156 = p_15;
    f_2 = fract(_e156);
    let _e159 = f_2;
    let _e160 = f_2;
    let _e164 = f_2;
    f_2 = ((_e159 * _e160) * (vec3(3f) - (2f * _e164)));
    let _e169 = i_2;
    let _e171 = f_2;
    let _e177 = i_2;
    a_12 = ((_e169.xy + _e171.xy) + (vec2<f32>(37f, 17f) * _e177.z));
    let _e182 = a_12;
    let _e190 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e182 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e192 = a_12;
    let _e201 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e192 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e203 = f_2;
    return (mix(_e190.xy, _e201.xy, vec2(_e203.z)) - vec2(0.5f));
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
    let _e157 = oval_1;
    r_7 = length(_e157);
    let _e160 = r_7;
    if (_e160 > 1.38f) {
        let _e163 = mapped_1;
        return _e163;
    }
    let _e164 = weatherTime;
    days_1 = (_e164 / dayLength);
    let _e167 = days_1;
    let _e171 = turn((-(_e167) * 1.0471976f));
    let _e172 = oval_1;
    p_16 = (_e171 * _e172);
    let _e175 = p_16;
    let _e177 = (_e175 * 2.7f);
    let _e178 = r_7;
    let _e184 = turbulentPair(vec3<f32>(_e177.x, _e177.y, (_e178 * 2.2f)));
    swell = _e184;
    let _e187 = r_7;
    let _e190 = swell;
    let _e194 = turn(((1.38f * _e187) + (0.27f * _e190.y)));
    let _e195 = p_16;
    streamline = (_e194 * _e195);
    let _e199 = swell;
    let _e202 = r_7;
    let _e204 = swell;
    let _e209 = swell;
    let _e215 = r_7;
    h = mix((0.15f * _e199.y), ((_e202 + (0.14f * _e204.x)) + (0.062f * _e209.y)), smoothstep(0.04f, 0.31f, _e215));
    let _e219 = streamline;
    let _e221 = (_e219 * 6.1f);
    let _e222 = h;
    let _e228 = turbulentPair(vec3<f32>(_e221.x, _e221.y, (_e222 * 16f)));
    flow = _e228;
    let _e230 = h;
    let _e232 = flow;
    radial = (_e230 + (0.059f * _e232.y));
    let _e237 = streamline;
    let _e240 = flow;
    let _e243 = ((_e237 * 18f) + (_e240 * 1.31f));
    let _e244 = radial;
    let _e250 = turbulentPair(vec3<f32>(_e243.x, _e243.y, (_e244 * 48f)));
    roll = _e250;
    let _e252 = radial;
    let _e254 = roll;
    radial = (_e252 + (0.014f * _e254.x));
    let _e260 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e260);
    let _e263 = flow;
    let _e267 = roll;
    let _e272 = swell;
    cloud_1 = (((_e263.x * 0.39f) + (_e267.y * 0.29f)) + (_e272.y * 0.61f));
    let _e279 = radial;
    let _e282 = flow;
    let _e290 = radial;
    let _e293 = roll;
    winds = ((0.34f * sin(((_e279 * 41f) + (_e282.x * 2.48f)))) + (0.21f * sin(((_e290 * 107f) + (_e293.x * 2.6f)))));
    let _e302 = winds;
    let _e306 = pixel_1;
    winds = (_e302 * (1f - smoothstep(0.0008f, 0.0037f, _e306)));
    let _e310 = p_16;
    let _e313 = roll;
    let _e316 = ((_e310 * 48f) + (_e313 * 2.58f));
    let _e317 = radial;
    let _e323 = turbulentPair(vec3<f32>(_e316.x, _e316.y, (_e317 * 211f)));
    filaments = _e323;
    let _e325 = radial;
    let _e330 = sq(((_e325 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e330));
    let _e334 = radial;
    let _e339 = sq(((_e334 - 0.48f) / 0.245f));
    middle = exp(-(_e339));
    let _e345 = filaments;
    let _e349 = roll;
    let _e354 = cloud_1;
    let _e359 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e345.y * 0.46f) + (_e349.x * 0.46f)) + (_e354 * 0.67f)) + (0.23f * _e359)));
    let _e374 = cloud_1;
    let _e378 = winds;
    let _e381 = sat(((0.42f + (0.74f * _e374)) + (0.17f * _e378)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e381));
    let _e385 = rust;
    let _e390 = middle;
    rust = (_e385 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e390));
    let _e393 = rust;
    let _e399 = outer_1;
    let _e402 = white;
    let _e406 = wake;
    let _e409 = sat((((0.85f * _e399) + (0.49f * _e402)) + (0.21f * _e406)));
    windColor = mix(_e393, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e409));
    let _e413 = windColor;
    let _e416 = winds;
    let _e420 = cloud_1;
    let _e424 = filaments;
    windColor = (_e413 * (((0.94f + (0.16f * _e416)) + (0.39f * _e420)) + (0.17f * _e424.x)));
    let _e429 = mapped_1;
    let _e430 = windColor;
    let _e435 = r_7;
    outflow = mix(_e429, _e430, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e435)))));
    let _e442 = outflow;
    let _e448 = outer_1;
    let _e452 = white;
    let _e457 = white;
    let _e460 = sat((((0.19f * _e448) * (0.5f + (0.69f * _e452))) + (0.26f * _e457)));
    let _e464 = r_7;
    return mix(_e442, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e460 * (1f - smoothstep(0.81f, 1.29f, _e464)))));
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
    let _e155 = q_4;
    lat_5 = ((_e155.y - 0.5f) * PI);
    let _e161 = q_4;
    let _e163 = parallelCircle(_e161.x);
    let _e164 = lat_5;
    let _e166 = (_e163 * cos(_e164));
    let _e167 = lat_5;
    p_17 = vec3<f32>(_e166.x, _e166.y, _e167);
    let _e172 = giantType;
    k_1 = f32(_e172);
    let _e175 = weatherTime;
    t_5 = (_e175 / dayLength);
    let _e178 = k_1;
    let _e181 = k_1;
    let _e185 = t_5;
    seed = vec3<f32>((_e178 * 17.16f), (_e181 * 2.49f), (0.53f * _e185));
    let _e189 = p_17;
    let _e195 = seed;
    let _e197 = turbulentPair(((_e189 * vec3<f32>(5f, 5f, 14f)) + _e195));
    a_13 = _e197;
    let _e199 = p_17;
    let _e205 = seed;
    let _e208 = a_13;
    let _e209 = a_13;
    let _e217 = turbulentPair((((_e199 * vec3<f32>(12f, 12f, 31f)) + _e205.yzx) + (vec3<f32>(_e208.x, _e208.y, _e209.x) * 1.38f)));
    b_2 = _e217;
    let _e219 = p_17;
    let _e225 = seed;
    let _e228 = a_13;
    let _e230 = b_2;
    let _e237 = b_2;
    let _e238 = a_13;
    let _e246 = turbulentPair(((((_e219 * vec3<f32>(26f, 26f, 79f)) + _e225.zxy) + (vec3<f32>(_e228.y, _e230.x, _e230.y) * 1.31f)) + (vec3<f32>(_e237.x, _e237.y, _e238.x) * 0.73f)));
    d_2 = _e246;
    let _e251 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e251));
    let _e255 = p_17;
    let _e261 = seed;
    let _e263 = d_2;
    let _e264 = b_2;
    let _e272 = b_2;
    let _e273 = a_13;
    let _e281 = turbulentPair(((((_e255 * vec3<f32>(68f, 68f, 149f)) + _e261) + (vec3<f32>(_e263.x, _e263.y, _e264.x) * 1.23f)) + (vec3<f32>(_e272.x, _e272.y, _e273.y) * 1.13f)));
    let _e282 = fade;
    e = (_e281 * _e282);
    let _e286 = d_2;
    let _e290 = e;
    fine_1 = ((0.53f * _e286.y) + (0.47f * _e290.x));
    let _e295 = detail_1;
    let _e296 = footprint_1;
    if (_e295 && (_e296 < 0.015f)) {
        {
            let _e300 = p_17;
            let _e306 = e;
            let _e307 = d_2;
            let _e315 = b_2;
            let _e316 = d_2;
            let _e324 = turbulentPair((((_e300 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e306.x, _e306.y, _e307.x) * 1.76f)) + (vec3<f32>(_e315.x, _e315.y, _e316.y) * 2.1f)));
            grain = _e324;
            let _e326 = fine_1;
            let _e327 = grain;
            let _e334 = footprint_1;
            fine_1 = (_e326 + ((_e327.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e334))));
        }
    }
    let _e339 = a_13;
    let _e343 = b_2;
    let _e348 = d_2;
    let _e353 = fine_1;
    roll_1 = ((((_e339.y * 0.53f) + (_e343.x * 0.31f)) + (_e348.x * 0.16f)) + (_e353 * 0.089f));
    let _e358 = giantType;
    if (_e358 == 1i) {
        local_21 = 0.025f;
    } else {
        let _e362 = giantType;
        if (_e362 == 2i) {
            local_20 = 0.018f;
        } else {
            let _e366 = giantType;
            if (_e366 == 3i) {
                local_19 = 0.047f;
            } else {
                let _e370 = giantType;
                if (_e370 == 4i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e376 = local_18;
                local_19 = _e376;
            }
            let _e378 = local_19;
            local_20 = _e378;
        }
        let _e380 = local_20;
        local_21 = _e380;
    }
    let _e382 = local_21;
    amp = _e382;
    let _e384 = lat_5;
    let _e385 = roll_1;
    let _e386 = amp;
    height = (_e384 + (_e385 * _e386));
    let _e390 = a_13;
    let _e394 = b_2;
    let _e399 = d_2;
    let _e404 = fine_1;
    cloud_2 = ((((_e390.x * 0.51f) + (_e394.y * 0.39f)) + (_e399.y * 0.24f)) + (_e404 * 0.25f));
    let _e409 = a_13;
    let _e413 = b_2;
    let _e418 = d_2;
    let _e423 = e;
    ice = ((((_e409.y * 0.51f) + (_e413.x * 0.49f)) + (_e418.x * 0.35f)) + (_e423.y * 0.43f));
    let _e429 = height;
    let _e430 = cloud_2;
    let _e431 = fine_1;
    let _e432 = ice;
    return vec4<f32>(_e429, _e430, _e431, _e432);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e157 = h_2;
    let _e158 = mid_1;
    let _e160 = width_2;
    let _e162 = sq(((_e157 - _e158) / _e160));
    return exp(-(_e162));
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
    let _e155 = p_19;
    x_4 = _e155.x;
    let _e158 = p_19;
    let _e162 = x_4;
    let _e168 = rolls_1;
    y = ((_e158.y + (0.33f * sin((2.61f * _e162)))) + (0.49f * _e168));
    let _e174 = x_4;
    let _e177 = sq((_e174 + 0.33f));
    let _e180 = y;
    let _e183 = sq((_e180 + 0.04f));
    head = exp(((-3.1f * _e177) - (2.3f * _e183)));
    let _e190 = x_4;
    let _e193 = sq((_e190 - 0.88f));
    let _e196 = y;
    let _e197 = sq(_e196);
    tail = exp(((-0.48f * _e193) - (7.4f * _e197)));
    let _e202 = head;
    let _e205 = rolls_1;
    let _e209 = tail;
    let _e212 = rolls_1;
    plumeTop = ((_e202 * (0.67f + (1.06f * _e205))) + (_e209 * (0.47f + (1.43f * _e212))));
    let _e220 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e220);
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
    let _e157 = sheet_1;
    height_1 = _e157.x;
    let _e160 = height_1;
    a_14 = abs(_e160);
    let _e163 = weatherTime;
    t_6 = (_e163 / dayLength);
    let _e169 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e169));
    let _e173 = a_14;
    let _e176 = lane(_e173, 0.28f, 0.036f);
    let _e178 = a_14;
    let _e181 = lane(_e178, 0.54f, 0.092f);
    let _e185 = a_14;
    let _e188 = lane(_e185, 0.79f, 0.055f);
    let _e192 = a_14;
    let _e195 = lane(_e192, 1.08f, 0.085f);
    belt_1 = (((_e176 + (0.76f * _e181)) + (0.46f * _e188)) + (0.7f * _e195));
    let _e207 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e207));
    let _e211 = col;
    let _e216 = belt_1;
    col = (_e211 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e216));
    let _e219 = col;
    let _e224 = bands_2;
    let _e230 = sheet_1;
    let _e235 = sheet_1;
    col = (_e219 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e224) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e230.y)) + vec3((0.063f * _e235.z))));
    let _e241 = col;
    let _e247 = bands_2;
    let _e250 = sheet_1;
    let _e259 = a_14;
    col = mix(_e241, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e247) + (0.106f * _e250.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e259))));
    let _e267 = radius;
    speed = (dayLength / (6.2831855f * _e267));
    let _e271 = uv_21;
    let _e274 = t_6;
    let _e276 = speed;
    let _e284 = stormOffset(_e271, vec2<f32>((0.064f + ((92f * _e274) * _e276)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e284;
    let _e286 = p_20;
    let _e287 = sheet_1;
    let _e289 = sheet_1;
    let _e294 = plume(_e286, (_e287.w + (_e289.z * 0.39f)));
    white_1 = _e294;
    let _e296 = uv_21;
    let _e299 = t_6;
    let _e301 = speed;
    let _e309 = stormOffset(_e296, vec2<f32>((0.162f + ((177f * _e299) * _e301)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e309;
    let _e310 = white_1;
    let _e312 = p_20;
    let _e313 = sheet_1;
    let _e315 = plume(_e312, _e313.w);
    white_1 = (_e310 + (0.91f * _e315));
    let _e318 = col;
    let _e324 = white_1;
    let _e325 = sat(_e324);
    col = mix(_e318, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e325)));
    let _e329 = height_1;
    if (_e329 > 1.17f) {
        {
            let _e335 = uv_21;
            theta_1 = (6.2831855f * _e335.x);
            let _e339 = theta_1;
            let _e343 = (_e339 + 0.5235988f);
            sector = ((_e343 - (floor((_e343 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e359 = height_1;
            polar_1 = (1.5707964f - _e359);
            let _e362 = polar_1;
            let _e363 = sector;
            let _e367 = sheet_1;
            let _e372 = sheet_1;
            hex = (((_e362 * cos(_e363)) + (0.012f * _e367.y)) + (0.007f * _e372.w));
            let _e382 = sheet_1;
            let _e386 = sheet_1;
            let _e391 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e382.y) + (0.065f * _e386.z)) + (0.052f * _e391))));
            let _e397 = dark;
            let _e398 = col;
            let _e401 = hex;
            col = mix(_e397, _e398, vec3(smoothstep(0.189f, 0.251f, _e401)));
            let _e405 = col;
            let _e410 = hex;
            let _e413 = lane(_e410, 0.171f, 0.035f);
            col = (_e405 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e413));
            let _e416 = col;
            let _e421 = hex;
            let _e424 = lane(_e421, 0.239f, 0.008f);
            col = (_e416 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e424));
            let _e427 = col;
            let _e432 = hex;
            let _e435 = lane(_e432, 0.219f, 0.006f);
            col = (_e427 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e435));
            let _e438 = col;
            let _e443 = polar_1;
            let _e446 = lane(_e443, 0.049f, 0.016f);
            col = (_e438 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e446));
            let _e453 = sheet_1;
            let _e459 = col;
            let _e462 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e453.z * 0.14f))), _e459, vec3(smoothstep(0.012f, 0.036f, _e462)));
        }
    }
    let _e466 = col;
    return _e466;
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
    let _e157 = weatherTime;
    t_7 = (_e157 / dayLength);
    let _e160 = sheet_3;
    h_3 = _e160.x;
    let _e163 = h_3;
    a_15 = abs(_e163);
    let _e166 = giantType;
    pale = (_e166 == 2i);
    let _e170 = pale;
    if _e170 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e176 = local_22;
    let _e177 = t_7;
    let _e183 = radius;
    current_1 = (((_e176 * _e177) * dayLength) / (6.2831855f * _e183));
    let _e187 = sheet_3;
    let _e189 = sheet_3;
    rows = (_e187.y + (_e189.z * 0.42f));
    let _e195 = h_3;
    let _e198 = lane(_e195, 0.584f, 0.079f);
    let _e200 = h_3;
    let _e204 = lane(_e200, -0.73f, 0.095f);
    let _e208 = h_3;
    let _e211 = lane(_e208, 0.038f, 0.045f);
    let _e215 = h_3;
    let _e219 = lane(_e215, -0.38f, 0.043f);
    streaks = (((_e198 + (0.91f * _e204)) + (0.74f * _e211)) + (0.78f * _e219));
    let _e225 = sheet_3;
    let _e228 = sheet_3;
    let _e233 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e225.w + (0.39f * _e228.z))) * _e233);
    let _e236 = pale;
    if _e236 {
        {
            let _e239 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e239);
            let _e250 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e250));
            let _e254 = paint;
            let _e260 = bands_4;
            let _e263 = rows;
            paint = (_e254 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e260) + (1.91f * _e263))));
            let _e268 = paint;
            let _e273 = h_3;
            let _e276 = lane(_e273, 0.772f, 0.023f);
            paint = (_e268 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e276));
            let _e279 = paint;
            let _e284 = h_3;
            let _e287 = lane(_e284, 0.666f, 0.037f);
            let _e288 = h_3;
            let _e292 = lane(_e288, -0.394f, 0.116f);
            paint = (_e279 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e287 + _e292)));
            let _e296 = uv_23;
            let _e298 = current_1;
            let _e305 = stormOffset(_e296, vec2<f32>((0.096f + _e298), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e306 = sheet_3;
            let _e308 = plume(_e305, _e306.w);
            squall_1 = _e308;
            let _e310 = squall_1;
            let _e312 = uv_23;
            let _e315 = current_1;
            let _e323 = stormOffset(_e312, vec2<f32>((0.028f + (1.4f * _e315)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e324 = sheet_3;
            let _e326 = plume(_e323, _e324.z);
            squall_1 = (_e310 + (0.87f * _e326));
            let _e329 = paint;
            let _e335 = squall_1;
            let _e338 = veil;
            let _e341 = sat(((0.66f * _e335) + (0.42f * _e338)));
            return mix(_e329, vec3<f32>(0.942f, 1f, 1f), vec3(_e341));
        }
    }
    let _e354 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e354 * 7.3f))))));
    let _e363 = paint_1;
    let _e369 = bands_4;
    let _e372 = rows;
    paint_1 = (_e363 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e369) + (1.67f * _e372))));
    let _e377 = paint_1;
    let _e382 = h_3;
    let _e386 = lane(_e382, -0.44f, 0.076f);
    let _e387 = h_3;
    let _e390 = lane(_e387, 0.298f, 0.137f);
    paint_1 = (_e377 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e386 + _e390)));
    let _e394 = paint_1;
    let _e401 = a_15;
    paint_1 = (_e394 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e401)));
    let _e405 = uv_23;
    let _e407 = current_1;
    let _e411 = t_7;
    let _e421 = stormOffset(_e405, vec2<f32>((0.055f + _e407), (0.379f + (0.002f * sin((_e411 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e421;
    let _e423 = uv_23;
    let _e425 = current_1;
    let _e434 = stormOffset(_e423, vec2<f32>((0.183f + (_e425 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e434;
    let _e437 = p_21;
    let _e439 = p_21;
    p_21.y = (_e437.y + (_e439.x * 0.15f));
    let _e444 = p_21;
    let _e446 = q_5;
    dark_1 = min(length(_e444), length(_e446));
    let _e450 = t_7;
    let _e453 = turn((_e450 * 1.38f));
    let _e454 = p_21;
    let _e457 = ((_e453 * _e454) * 2.7f);
    let _e459 = t_7;
    let _e464 = noise3_(vec3<f32>(_e457.x, _e457.y, (0.35f * _e459)));
    eddy_1 = (_e464 - 0.5f);
    let _e471 = dark_1;
    let _e473 = rows;
    let _e477 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e471 + (0.21f * _e473)) + (0.21f * _e477))));
    let _e483 = paint_1;
    let _e489 = eddy_1;
    let _e494 = rows;
    let _e498 = eye_1;
    paint_1 = mix(_e483, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e489))) + vec3((0.062f * _e494))), vec3((_e498 * 0.89f)));
    let _e503 = p_21;
    let _e513 = sheet_3;
    let _e516 = sheet_3;
    let _e520 = plume(((_e503 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e513.w + (0.31f * _e516.z)));
    companion_1 = _e520;
    let _e522 = companion_1;
    let _e524 = p_21;
    let _e535 = sheet_3;
    let _e539 = sheet_3;
    let _e543 = plume(((_e524 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e535.z) + (0.37f * _e539.w)));
    companion_1 = (_e522 + (0.92f * _e543));
    let _e546 = companion_1;
    let _e548 = p_21;
    let _e559 = sheet_3;
    let _e562 = sheet_3;
    let _e566 = plume(((_e548 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e559.z - (0.22f * _e562.w)));
    companion_1 = (_e546 + (0.56f * _e566));
    let _e569 = companion_1;
    let _e571 = q_5;
    let _e581 = sheet_3;
    let _e583 = plume(((_e571 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e581.y);
    companion_1 = (_e569 + (0.72f * _e583));
    let _e586 = p_21;
    let _e589 = t_7;
    lee = (_e586 - vec2<f32>((0.43f + (0.061f * sin((_e589 * 2.7f)))), -0.956f));
    let _e600 = lee;
    let _e603 = lee;
    let _e607 = t_7;
    let _e615 = sheet_3;
    band = ((_e600.y + (0.161f * sin(((_e603.x * 3.1f) + (_e607 * 0.18f))))) + (0.196f * _e615.z));
    let _e620 = lee;
    let _e626 = sq(((_e620.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e626));
    let _e630 = band;
    let _e633 = lane(_e630, 0.022f, 0.068f);
    let _e635 = band;
    let _e639 = lane(_e635, -0.129f, 0.042f);
    let _e643 = band;
    let _e646 = lane(_e643, 0.202f, 0.036f);
    cloud_3 = ((_e633 + (0.58f * _e639)) + (0.45f * _e646));
    let _e650 = cloud_3;
    let _e651 = tail_1;
    let _e655 = sheet_3;
    let _e658 = sheet_3;
    cloud_3 = (_e650 * (_e651 * smoothstep(-0.28f, 0.2f, (_e655.w + (0.43f * _e658.z)))));
    let _e665 = tail_1;
    let _e666 = band;
    let _e669 = lane(_e666, 0.121f, 0.121f);
    shadow = (_e665 * _e669);
    let _e672 = uv_23;
    let _e675 = current_1;
    let _e683 = stormOffset(_e672, vec2<f32>((0.411f + (1.57f * _e675)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e683;
    let _e685 = high;
    let _e686 = sheet_3;
    let _e689 = sheet_3;
    let _e693 = plume(_e685, (_e686.w + (0.14f * _e689.z)));
    thread = _e693;
    let _e695 = thread;
    let _e697 = high;
    let _e706 = sheet_3;
    let _e708 = plume(((_e697 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e706.z);
    thread = (_e695 + (0.42f * _e708));
    let _e711 = paint_1;
    let _e714 = shadow;
    let _e718 = veil;
    paint_1 = (_e711 * ((1f - (0.206f * _e714)) - (0.124f * _e718)));
    let _e722 = paint_1;
    let _e728 = companion_1;
    let _e731 = veil;
    let _e735 = cloud_3;
    let _e739 = thread;
    let _e742 = sat(((((0.89f * _e728) + (0.66f * _e731)) + (0.74f * _e735)) + (0.89f * _e739)));
    return mix(_e722, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e742));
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
    let _e157 = giantType;
    k_2 = (f32(_e157) - 4f);
    let _e163 = sheet_5;
    let _e169 = sheet_5;
    let _e174 = bands_6;
    let _e178 = sheet_5;
    let _e181 = k_2;
    let _e184 = k_2;
    pattern = ((((0.48f + (_e163.y * 0.63f)) + (0.15f * _e169.z)) + (0.32f * _e174)) + (0.172f * sin(((_e178.x * (12f + _e181)) + _e184))));
    let _e192 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e192);
    let _e205 = giantType;
    if (_e205 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e216 = giantType;
    if (_e216 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e227 = giantType;
    if (_e227 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e238 = dark_2;
    let _e239 = high_1;
    let _e240 = bright;
    dust = mix(_e238, _e239, vec3(_e240));
    let _e244 = dust;
    let _e251 = pattern;
    let _e252 = sheet_5;
    dust = (_e244 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e251 + (_e252.w * 0.36f)))));
    let _e260 = giantType;
    if (_e260 == 4i) {
        {
            let _e266 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e266);
            let _e271 = day;
            let _e275 = sheet_5;
            let _e280 = bands_6;
            heat = (((0.28f + (0.63f * _e271)) + (0.39f * _e275.y)) + (0.12f * _e280));
            let _e292 = heat;
            let _e293 = sat(_e292);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e293));
            let _e296 = dust;
            let _e303 = heat;
            let _e304 = sheet_5;
            dust = (_e296 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e303 + (_e304.w * 0.16f)))));
            let _e312 = dust;
            let _e318 = bright;
            let _e324 = day;
            dust = mix(_e312, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e318))), vec3((0.54f * (1f - _e324))));
        }
    }
    let _e329 = dust;
    return _e329;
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
    let _e157 = giantType;
    ice_1 = (_e157 == 3i);
    let _e161 = tint;
    dye = sqrt(_e161);
    let _e164 = sheet_7;
    lat_6 = _e164.x;
    let _e167 = mwStorm;
    seed_1 = fract((_e167.z * 411.61f));
    let _e175 = bands_8;
    let _e179 = sheet_7;
    let _e184 = sheet_7;
    let _e189 = lat_6;
    let _e191 = seed_1;
    let _e196 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e175)) + (0.65f * _e179.y)) + (0.21f * _e184.z)) + (0.134f * sin(((_e189 * (14f + (_e191 * 8f))) + (_e196 * 27f)))));
    let _e204 = ice_1;
    if _e204 {
        let _e209 = dye;
        let _e215 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e209 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e215));
    } else {
        let _e222 = dye;
        let _e228 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e222 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e228));
    }
    let _e232 = local_23;
    deep = _e232;
    let _e234 = dye;
    let _e237 = ice_1;
    if _e237 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e241 = local_24;
    high_2 = mix(_e234, vec3(1f), vec3(_e241));
    let _e245 = deep;
    let _e246 = high_2;
    let _e250 = pattern_1;
    paint_2 = mix(_e245, _e246, vec3(smoothstep(-0.19f, 1.08f, _e250)));
    let _e255 = paint_2;
    let _e262 = pattern_1;
    let _e264 = sheet_7;
    paint_2 = (_e255 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e262 + (0.35f * _e264.w)))));
    let _e271 = mwStorm;
    hemisphere = sign((_e271.y - 0.5f));
    let _e277 = mwStorm;
    let _e282 = seed_1;
    axes_4 = (_e277.z * vec2<f32>(1f, (1.16f + (0.42f * _e282))));
    let _e288 = uv_25;
    let _e289 = mwStorm;
    let _e291 = axes_4;
    let _e292 = stormOffset(_e288, _e289.xy, _e291);
    p_22 = _e292;
    let _e295 = p_22;
    let _e297 = hemisphere;
    p_22.y = (_e295.y * _e297);
    let _e299 = weatherTime;
    timeDays = (_e299 / dayLength);
    let _e302 = p_22;
    let _e307 = p_22;
    if ((abs(_e302.x) < 4.4f) && (abs(_e307.y) < 3.7f)) {
        {
            let _e313 = timeDays;
            let _e315 = seed_1;
            phase_3 = (_e313 * (1.13f + (_e315 * 0.78f)));
            let _e321 = p_22;
            q_6 = ((_e321 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e331 = p_22;
            let _e333 = (_e331 * 2.35f);
            let _e335 = timeDays;
            let _e340 = turbulentPair(vec3<f32>(_e333.x, _e333.y, (0.27f * _e335)));
            curl_2 = _e340;
            let _e342 = p_22;
            let _e344 = curl_2;
            r_8 = length((_e342 + (0.11f * _e344)));
            let _e349 = q_6;
            let _e351 = curl_2;
            s_3 = length((_e349 - (0.19f * _e351)));
            let _e356 = phase_3;
            let _e358 = r_8;
            let _e361 = turn((_e356 + (0.98f * _e358)));
            let _e362 = p_22;
            flow_1 = (_e361 * _e362);
            let _e365 = phase_3;
            let _e370 = s_3;
            let _e373 = turn(((-(_e365) * 1.57f) - (1.42f * _e370)));
            let _e374 = q_6;
            eddy_2 = (_e373 * _e374);
            let _e377 = flow_1;
            let _e379 = (_e377 * 5.2f);
            let _e381 = timeDays;
            let _e387 = curl_2;
            let _e388 = (1.3f * _e387);
            let _e389 = seed_1;
            let _e394 = turbulentPair((vec3<f32>(_e379.x, _e379.y, (0.43f * _e381)) + vec3<f32>(_e388.x, _e388.y, _e389)));
            channels = _e394;
            let _e396 = channels;
            let _e399 = flow_1;
            let _e401 = (_e399 * 16.3f);
            let _e403 = channels;
            let _e409 = turbulentPair(vec3<f32>(_e401.x, _e401.y, (1.7f * _e403.y)));
            rolls_2 = (_e396.x + (0.42f * _e409.y));
            let _e416 = sheet_7;
            let _e421 = rolls_2;
            haze = ((0.61f + (0.21f * _e416.w)) + (0.53f * _e421));
            let _e425 = ice_1;
            if _e425 {
                let _e426 = deep;
                local_25 = (_e426 * 0.61f);
            } else {
                let _e429 = deep;
                let _e438 = seed_1;
                local_25 = mix((_e429 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e438))));
            }
            let _e444 = local_25;
            core_1 = _e444;
            let _e446 = core_1;
            let _e447 = high_2;
            let _e450 = rolls_2;
            let _e455 = r_8;
            let _e457 = rolls_2;
            eye_2 = mix(_e446, _e447, vec3(((0.23f + (0.24f * _e450)) + (0.12f * sin(((18f * _e455) + (_e457 * 3.4f)))))));
            let _e467 = r_8;
            let _e470 = rolls_2;
            let _e474 = lane(_e467, (0.91f + (0.045f * _e470)), 0.164f);
            let _e476 = r_8;
            let _e479 = sheet_7;
            let _e484 = lane(_e476, (1.23f + (0.052f * _e479.w)), 0.094f);
            crown = (_e474 + (0.54f * _e484));
            let _e488 = paint_2;
            let _e489 = eye_2;
            let _e493 = r_8;
            let _e495 = rolls_2;
            paint_2 = mix(_e488, _e489, vec3((1f - smoothstep(0.69f, 1.1f, (_e493 + (0.079f * _e495))))));
            let _e502 = high_2;
            bright_1 = mix(_e502, vec3(1f), vec3(0.73f));
            let _e509 = paint_2;
            let _e510 = bright_1;
            let _e511 = crown;
            let _e512 = haze;
            let _e515 = r_8;
            let _e518 = lane(_e515, 0.43f, 0.09f);
            let _e521 = sat(((_e511 * _e512) + (0.21f * _e518)));
            paint_2 = mix(_e509, _e510, vec3(_e521));
            let _e524 = eddy_2;
            let _e526 = (_e524 * 5.4f);
            let _e528 = timeDays;
            let _e533 = turbulentPair(vec3<f32>(_e526.x, _e526.y, (0.39f * _e528)));
            spin_1 = _e533.x;
            let _e536 = paint_2;
            let _e537 = deep;
            let _e542 = s_3;
            let _e544 = spin_1;
            paint_2 = mix(_e536, _e537, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e542 + (0.16f * _e544)))))));
            let _e552 = paint_2;
            let _e553 = bright_1;
            let _e556 = spin_1;
            let _e559 = s_3;
            let _e562 = spin_1;
            let _e566 = lane(_e559, (0.91f + (0.09f * _e562)), 0.23f);
            let _e568 = sat(((0.78f + (0.72f * _e556)) * _e566));
            paint_2 = mix(_e552, _e553, vec3(_e568));
            let _e571 = p_22;
            let _e577 = sq(((_e571.x - 1.52f) * 0.64f));
            let _e580 = p_22;
            let _e585 = curl_2;
            let _e590 = p_22;
            let _e595 = lane(_e580.y, ((-0.92f + (0.19f * _e585.y)) + (0.14f * _e590.x)), 0.13f);
            tail_2 = (exp(-(_e577)) * _e595);
            let _e598 = paint_2;
            let _e599 = bright_1;
            let _e600 = tail_2;
            let _e602 = sheet_7;
            let _e605 = sat((0.63f + _e602.w));
            paint_2 = mix(_e598, _e599, vec3((_e600 * _e605)));
        }
    }
    let _e609 = paint_2;
    return _e609;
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
    let _e157 = sheet_9;
    h_4 = _e157.x;
    let _e160 = h_4;
    let _e166 = h_4;
    let _e175 = h_4;
    let _e182 = h_4;
    rows_1 = ((((sin((_e160 * 23f)) * 0.31f) + (sin(((_e166 * 43f) + 0.7f)) * 0.221f)) + (sin((_e175 * 98f)) * 0.16f)) + (sin(((_e182 * 166f) + 0.9f)) * 0.091f));
    let _e192 = rows_1;
    let _e195 = h_4;
    let _e200 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e195 * 0.26f)), 0f);
    rows_1 = (_e192 + (0.37f * (_e200.z - 0.5f)));
    let _e206 = rows_1;
    let _e209 = h_4;
    let _e214 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e209 * 0.75f)), 0f);
    rows_1 = (_e206 + (0.18f * (_e214.y - 0.5f)));
    let _e220 = mwStorm;
    if (_e220.z > 0f) {
        let _e224 = uv_27;
        let _e225 = sheet_9;
        let _e226 = rows_1;
        let _e227 = surveyDeck(_e224, _e225, _e226);
        return _e227;
    }
    let _e228 = giantType;
    if (_e228 == 1i) {
        let _e231 = uv_27;
        let _e232 = sheet_9;
        let _e233 = rows_1;
        let _e234 = saturnClouds(_e231, _e232, _e233);
        return _e234;
    }
    let _e235 = giantType;
    let _e238 = giantType;
    if ((_e235 == 2i) || (_e238 == 3i)) {
        let _e242 = uv_27;
        let _e243 = sheet_9;
        let _e244 = rows_1;
        let _e245 = methaneClouds(_e242, _e243, _e244);
        return _e245;
    }
    let _e246 = giantType;
    if (_e246 == 10i) {
        {
            let _e251 = h_4;
            let _e258 = rows_1;
            let _e262 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e251 * 7.9f)))) + (0.32f * _e258)) + (0.61f * _e262.y));
            let _e277 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e277)));
            let _e282 = h_4;
            let _e285 = lane(_e282, 0.21f, 0.066f);
            let _e286 = h_4;
            let _e290 = lane(_e286, -0.38f, 0.13f);
            let _e292 = h_4;
            let _e295 = lane(_e292, 0.68f, 0.16f);
            jet_1 = ((_e285 + _e290) + _e295);
            let _e298 = clouds;
            let _e305 = band_1;
            let _e307 = sheet_9;
            let _e314 = jet_1;
            return mix(_e298, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e305 + (0.42f * _e307.w))) * (0.28f + (0.62f * _e314)))));
        }
    }
    let _e320 = giantType;
    if (_e320 == 11i) {
        {
            let _e325 = rows_1;
            let _e329 = sheet_9;
            let _e334 = sheet_9;
            let _e339 = h_4;
            band_2 = ((((0.57f + (0.47f * _e325)) + (0.49f * _e329.y)) + (0.19f * _e334.z)) + (0.093f * cos((_e339 * 16f))));
            let _e356 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e356)));
            let _e361 = gold;
            let _e368 = band_2;
            let _e370 = sheet_9;
            return mix(_e361, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e368 + (0.26f * _e370.w))) * 0.793f)));
        }
    }
    let _e379 = giantType;
    if (_e379 == 9i) {
        {
            let _e383 = rows_1;
            let _e388 = sheet_9;
            let _e393 = sheet_9;
            f_3 = (((0.484f + (_e383 * 0.41f)) + (0.43f * _e388.y)) + (0.11f * _e393.z));
            let _e408 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e408)));
            let _e413 = ice_2;
            let _e420 = f_3;
            ice_2 = mix(_e413, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e420)));
            let _e426 = h_4;
            let _e430 = sheet_9;
            let _e438 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e426 * 13f) + (0.53f * _e430.w)))) * smoothstep(0.06f, 0.68f, abs(_e438)));
            let _e443 = ice_2;
            let _e450 = f_3;
            let _e455 = brass;
            return mix(_e443, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e450))), vec3((0.62f * _e455)));
        }
    }
    let _e459 = giantType;
    if (_e459 == 0i) {
        {
            let _e462 = h_4;
            a_16 = abs(_e462);
            let _e465 = a_16;
            let _e468 = lane(_e465, 0.22f, 0.077f);
            let _e470 = a_16;
            let _e473 = lane(_e470, 0.49f, 0.088f);
            let _e477 = a_16;
            let _e480 = lane(_e477, 0.81f, 0.053f);
            b_3 = ((_e468 + (0.69f * _e473)) + (0.49f * _e480));
            let _e493 = b_3;
            let _e498 = rows_1;
            let _e501 = sheet_9;
            let _e506 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e493))) + vec3((((0.14f * _e498) + (0.24f * _e501.y)) + (0.11f * _e506.z))));
        }
    }
    let _e512 = sheet_9;
    let _e513 = rows_1;
    let _e514 = mu_3;
    let _e515 = youngClouds(_e512, _e513, _e514);
    return _e515;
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
    let _e165 = p_24;
    let _e166 = frequency;
    let _e168 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e165 * _e166));
    warp = _e168.yz;
    let _e171 = p_24;
    let _e172 = shape;
    let _e175 = warp;
    let _e178 = scale_6;
    let _e179 = shape;
    let _e181 = gradient_7;
    let _e182 = fbm(((_e171 * _e172) + (4f * _e175)), (_e178 * _e179), _e181);
    return _e182;
}

fn tile(uv_28: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_29: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_29 = uv_28;
    gradient_9 = gradient_8;
    let _e156 = tileWeight;
    let _e159 = tileBody;
    if ((_e156 <= 0.001f) || (_e159 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e165 = uv_29;
    let _e166 = tileOrigin;
    p_25 = (_e165 - _e166);
    let _e170 = p_25;
    p_25.x = fract(_e170.x);
    let _e173 = p_25;
    p_25 = (_e173 * vec2<f32>(6f, 3f));
    let _e178 = tileWeight;
    let _e182 = p_25;
    let _e187 = p_25;
    (*strength) = (_e178 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e182.x - 0.5f)), abs((_e187.y - 0.5f))))));
    let _e196 = p_25;
    let _e197 = gradient_9;
    let _e198 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e196, _e197);
    tex = _e198;
    let _e201 = tex;
    let _e207 = sat(((_e201.w - 0.156863f) * 1.187f));
    tex.w = _e207;
    let _e208 = tex;
    return _e208;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e156 = p_27;
    let _e157 = gradient_11;
    let _e160 = tile(_e156, _e157, (&w_2));
    detailMap = _e160;
    let _e162 = p_27;
    let _e163 = gradient_11;
    let _e164 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e162, _e163);
    let _e166 = detailMap;
    let _e168 = w_2;
    return mix(_e164.x, _e166.w, _e168);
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
    let _e155 = p_29;
    let _e156 = gradient_13;
    let _e157 = rawCloud(_e155, _e156);
    alpha = _e157;
    let _e159 = detail_1;
    if !(_e159) {
        {
            let _e164 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e164));
            let _e168 = close;
            if (_e168 < 0.005f) {
                let _e171 = alpha;
                return _e171;
            }
            let _e176 = p_29;
            let _e177 = scale_7;
            q_7 = (_e176 * _e177);
            let _e180 = scale_7;
            let _e181 = gradient_13;
            let _e182 = noisePixels(_e180, _e181);
            pixels_3 = _e182;
            let _e184 = q_7;
            let _e185 = pixels_3;
            let _e186 = noise(_e184, _e185);
            cell_1 = _e186;
            let _e188 = q_7;
            let _e191 = cell_1;
            let _e196 = pixels_3;
            let _e199 = noise(((_e188 * 4.3f) + vec2((_e191 * 0.71f))), (_e196 * 4.3f));
            tuft_1 = _e199;
            let _e201 = q_7;
            let _e204 = tuft_1;
            let _e209 = pixels_3;
            let _e212 = noise(((_e201 * 13.9f) + vec2((_e204 * 1.6f))), (_e209 * 13.9f));
            ripple = _e212;
            let _e214 = alpha;
            let _e216 = cell_1;
            let _e219 = tuft_1;
            let _e223 = ripple;
            let _e228 = close;
            let _e232 = alpha;
            let _e236 = sat((_e214 + ((((((0.49f * _e216) + (0.35f * _e219)) + (0.25f * _e223)) - 0.53f) * _e228) * smoothstep(0f, 0.28f, _e232))));
            return _e236;
        }
    }
    let _e237 = p_29;
    let _e241 = gradient_13;
    let _e242 = cloudDetail((_e237 * 26400f), 26400f, _e241);
    f_4 = _e242;
    let _e244 = p_29;
    let _e247 = f_4;
    let _e253 = gradient_13;
    let _e254 = cloudDetail(((_e244 * 78200f) + vec2((_e247 * 1.6f))), 78200f, _e253);
    cumulus = _e254;
    let _e256 = p_29;
    let _e259 = f_4;
    let _e265 = gradient_13;
    let _e266 = cloudDetail(((_e256 * 8700f) + vec2((_e259 * 1.4f))), 8700f, _e265);
    cells = _e266;
    let _e268 = f_4;
    let _e273 = cumulus;
    let _e279 = cells;
    d_3 = ((((_e268 - 0.5f) * 0.81f) + ((_e273 - 0.52f) * 0.69f)) + ((_e279 - 0.44f) * 0.63f));
    let _e286 = alpha;
    let _e287 = d_3;
    let _e290 = alpha;
    let _e298 = alpha;
    let _e305 = cumulus;
    let _e310 = cells;
    let _e314 = sat(((_e286 + ((_e287 * min(1f, (0.51f + (_e290 * 2f)))) * smoothstep(0.004f, 0.19f, _e298))) + ((0.17f * smoothstep(0.64f, 0.81f, _e305)) * smoothstep(0.4f, 0.69f, _e310))));
    return _e314;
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
    let _e155 = eye_3;
    let _e156 = dir_1;
    q_8 = dot(_e155, _e156);
    let _e159 = dir_1;
    let _e160 = dir_1;
    a_17 = dot(_e159, _e160);
    let _e163 = c_3;
    let _e164 = shell_1;
    let _e166 = shell_1;
    k_3 = (_e163 - (_e164 * (2f + _e166)));
    let _e171 = q_8;
    let _e172 = q_8;
    let _e174 = a_17;
    let _e175 = k_3;
    disc = ((_e171 * _e172) - (_e174 * _e175));
    let _e179 = disc;
    if (_e179 <= 0f) {
        return -1f;
    }
    let _e184 = disc;
    r_9 = sqrt(_e184);
    let _e187 = k_3;
    if (_e187 < 0f) {
        let _e190 = q_8;
        let _e192 = r_9;
        let _e194 = a_17;
        local_26 = ((-(_e190) + _e192) / _e194);
    } else {
        let _e196 = k_3;
        let _e197 = q_8;
        let _e199 = r_9;
        local_26 = (_e196 / (-(_e197) + _e199));
    }
    let _e203 = local_26;
    return _e203;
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
    let _e157 = p_31;
    let _e158 = fwidth(_e157);
    footprint_3 = _e158;
    let _e159 = width_4;
    let _e164 = footprint_3;
    w_3 = (vec2(_e159) + min(vec2(0.48f), (0.65f * _e164)));
    let _e172 = w_3;
    let _e173 = p_31;
    let _e182 = width_4;
    let _e184 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e172, abs((fract(_e173) - vec2(0.5f))))) * _e182) / _e184);
    let _e187 = lamp_2;
    let _e189 = lamp_2;
    return max(_e187.x, _e189.y);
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
    let _e161 = uv_31;
    xy = ((_e161 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e171 = p_33;
    let _e174 = flatten;
    let _e180 = uvmap(normalize((_e171 * vec3<f32>(1f, (1f / _e174), 1f))));
    local_27 = (_e180 - vec2<f32>(0.83741665f, 0.6735f));
    let _e186 = local_27;
    local_27 = (_e186 * vec2<f32>(34280f, -20015f));
    let _e192 = local_27;
    let _e193 = local_27;
    river = (dot(_e192, _e193) < 1230f);
    let _e198 = river;
    if _e198 {
        let _e199 = local_27;
        xy = _e199;
    }
    let _e200 = xy;
    let _e204 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e200 * 0.00121f), 0f);
    coarse = _e204.yz;
    let _e207 = xy;
    let _e211 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e207 * 0.00564f), 0f);
    zone = _e211.xw;
    let _e214 = xy;
    let _e219 = xy;
    let _e224 = coarse;
    let _e231 = zone;
    q_9 = ((_e214 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e219)))) * (_e224 - vec2(0.5f)))) + (0.22f * (_e231 - vec2(0.5f))));
    let _e241 = q_9;
    let _e247 = pixel_2;
    let _e252 = avenue((_e241 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e247 / vec2<f32>(0.112f, 0.098f)));
    block = _e252;
    let _e254 = q_9;
    let _e264 = pixel_2;
    let _e269 = avenue(((_e254 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e264 / vec2<f32>(0.467f, 0.49f)));
    ring = _e269;
    let _e279 = q_9;
    let _e281 = zone;
    let _e297 = pixel_2;
    let _e303 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e279 + (0.41f * _e281))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e297) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e303;
    let _e305 = q_9;
    let _e307 = coarse;
    let _e311 = zone;
    let _e319 = pixel_2;
    let _e324 = avenue((((_e305 + (0.73f * _e307)) + (0.65f * _e311)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e319 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e324;
    let _e329 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e329));
    let _e333 = xy;
    let _e337 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e333 * 0.00041f), 0f);
    belt_2 = _e337.x;
    let _e340 = xy;
    let _e344 = distanceKm_1;
    let _e350 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e340 * 0.046f), log2(clamp((0.03f * _e344), 1f, 16f)));
    detail = _e350.x;
    let _e355 = detail;
    let _e359 = block;
    let _e363 = ring;
    let _e367 = trunk;
    let _e371 = bypass;
    housing = (((((0.075f + (0.12f * _e355)) + (0.37f * _e359)) + (0.58f * _e363)) + (0.73f * _e367)) + (0.79f * _e371));
    let _e378 = zone;
    let _e382 = coarse;
    let _e387 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e378.x) + (0.51f * _e382.y)) + (0.13f * _e387)));
    let _e394 = coarse;
    let _e399 = belt_2;
    let _e403 = detail;
    regional = (((0.29f + (0.58f * _e394.x)) + (0.22f * _e399)) + (0.113f * _e403));
    let _e407 = regional;
    let _e410 = busy;
    let _e413 = housing;
    let _e415 = spread;
    density_3 = mix(_e407, ((0.25f + (0.83f * _e410)) * _e413), _e415);
    let _e418 = river;
    if _e418 {
        {
            let _e419 = q_9;
            let _e425 = xy;
            let _e430 = coarse;
            band_3 = abs(((_e419.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e425)) * 2.35f) * (_e430.x - 0.5f))));
            let _e438 = density_3;
            let _e443 = band_3;
            density_3 = (_e438 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e443)));
        }
    }
    let _e457 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e457.y)));
    let _e463 = radiance_1;
    let _e464 = lights;
    let _e466 = density_3;
    let _e470 = spread;
    return (((_e463 * _e464) * _e466) * (1.16f + (0.86f * _e470)));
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
    let _e169 = surfaceGradient;
    cloudGradient = _e169;
    let _e171 = light;
    L = _e171;
    let _e176 = mu_5;
    let _e178 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e176) * _e178);
    let _e185 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e185));
    let _e189 = uv_33;
    let _e190 = surfaceGradient;
    let _e191 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e189, _e190);
    land = _e191.xyz;
    let _e195 = uv_33;
    let _e196 = surfaceGradient;
    let _e199 = tile(_e195, _e196, (&w_4));
    detailMap_1 = _e199;
    let _e201 = land;
    let _e202 = detailMap_1;
    let _e204 = w_4;
    land = mix(_e201, _e202.xyz, vec3(_e204));
    let _e207 = uv_33;
    let _e208 = surfaceGradient;
    let _e209 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e207, _e208);
    mask = _e209.xy;
    let _e214 = mask;
    water = smoothstep(0.26f, 0.8f, _e214.x);
    let _e220 = land;
    let _e222 = land;
    let _e229 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e220.z - _e222.y)) * (1f - smoothstep(0.11f, 0.29f, _e229.x)));
    let _e238 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e238.x - 0.5f))));
    let _e246 = water;
    let _e247 = coast;
    let _e248 = w_4;
    let _e251 = transition;
    water = mix(_e246, _e247, ((_e248 * 0.41f) * _e251));
    let _e254 = land;
    let _e259 = water;
    let _e263 = land;
    land = mix(_e254, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e259 * (1f - smoothstep(0.05f, 0.13f, _e263.y))) * 0.83f)));
    let _e276 = mask;
    let _e283 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e276.y, 0.85f)) * 2.1f) * _e283);
    let _e291 = land;
    base = (_e291 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e302 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e302 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e310 = deep_1;
    let _e315 = uv_33;
    let _e323 = surfaceGradient;
    let _e324 = fbm((_e315 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e323);
    deep_1 = (_e310 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e324 - 0.5f)));
    let _e329 = base;
    let _e330 = deep_1;
    let _e331 = water;
    base = mix(_e329, _e330, vec3(_e331));
    let _e335 = n_4;
    let _e336 = dir_3;
    let _e339 = sat((1f + dot(_e335, _e336)));
    f_5 = _e339;
    let _e342 = dist_1;
    let _e343 = radius;
    distanceKm_2 = max(0f, ((_e342 * _e343) * 0.001f));
    let _e352 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e352));
    let _e356 = near;
    let _e359 = dusk;
    let _e363 = mask;
    if (((_e356 > 0.005f) && (_e359 > 0.001f)) && (_e363.y > 0.003f)) {
        {
            let _e368 = night;
            let _e369 = uv_33;
            let _e370 = p_35;
            let _e371 = distanceKm_2;
            let _e372 = night;
            let _e373 = surfaceGradient;
            let _e374 = nightDistrict(_e369, _e370, _e371, _e372, _e373);
            let _e375 = near;
            night = mix(_e368, _e374, vec3(_e375));
        }
    }
    let _e379 = weatherTime;
    let _e386 = weatherAge((_e379 / 98496f), (&blendWeather));
    age_7 = (_e386 * 1.14f);
    let _e394 = n_4;
    cloudNormal = _e394;
    let _e396 = uv_33;
    uvC = _e396;
    let _e398 = uv_33;
    uvB = _e398;
    let _e403 = blendWeather;
    let _e405 = blendWeather;
    other = min(_e403, (1f - _e405));
    let _e409 = dir_3;
    let _e411 = layerDist(_e409, 0.00097f);
    cloudT = _e411;
    let _e413 = altitude;
    let _e416 = cloudT;
    let _e419 = cloudT;
    let _e420 = dist_1;
    if ((_e413 > 6050f) || ((_e416 > 0f) && (_e419 < _e420))) {
        {
            let _e424 = eye_3;
            let _e425 = dir_3;
            let _e427 = cloudT;
            spot = (_e424 + (_e425 * max(0f, _e427)));
            let _e432 = spot;
            cloudNormal = normalize(_e432);
            let _e434 = cloudNormal;
            let _e435 = uvmap(_e434);
            pc = _e435;
            let _e437 = p_35;
            let _e438 = L;
            let _e441 = mu_5;
            let _e448 = uvmap(normalize((_e437 + ((_e438 * 0.00106f) / vec3(max(_e441, 0.14f))))));
            shadow_1 = _e448;
            let _e450 = blendWeather;
            if (_e450 > 0.5f) {
                let _e453 = age_7;
                local_28 = _e453.y;
            } else {
                let _e455 = age_7;
                local_28 = _e455.x;
            }
            let _e458 = local_28;
            timeA = _e458;
            let _e460 = pc;
            let _e461 = timeA;
            let _e462 = earthDrift(_e460, _e461);
            uvC = _e462;
            let _e463 = shadow_1;
            let _e464 = timeA;
            let _e465 = earthDrift(_e463, _e464);
            shA = _e465;
            let _e467 = uvC;
            let _e468 = cloudGradient;
            let _e469 = cloud_4(_e467, _e468);
            cover = _e469;
            let _e470 = shA;
            let _e471 = cloudGradient;
            let _e472 = rawCloud(_e470, _e471);
            shade_1 = _e472;
            let _e474 = other;
            if (_e474 > 0.001f) {
                {
                    let _e477 = blendWeather;
                    if (_e477 > 0.5f) {
                        let _e480 = age_7;
                        local_29 = _e480.x;
                    } else {
                        let _e482 = age_7;
                        local_29 = _e482.y;
                    }
                    let _e485 = local_29;
                    timeB = _e485;
                    let _e487 = pc;
                    let _e488 = timeB;
                    let _e489 = earthDrift(_e487, _e488);
                    uvB = _e489;
                    let _e490 = cover;
                    let _e491 = uvB;
                    let _e492 = cloudGradient;
                    let _e493 = cloud_4(_e491, _e492);
                    let _e494 = other;
                    cover = mix(_e490, _e493, _e494);
                    let _e496 = shade_1;
                    let _e497 = shadow_1;
                    let _e498 = timeB;
                    let _e499 = earthDrift(_e497, _e498);
                    let _e500 = cloudGradient;
                    let _e501 = rawCloud(_e499, _e500);
                    let _e502 = other;
                    shade_1 = mix(_e496, _e501, _e502);
                }
            }
            let _e504 = dir_3;
            let _e506 = layerDist(_e504, 0.00187f);
            highT = _e506;
            let _e508 = eye_3;
            let _e509 = dir_3;
            let _e511 = highT;
            let _e516 = uvmap(normalize((_e508 + (_e509 * max(0f, _e511)))));
            top = _e516;
            let _e518 = top;
            let _e519 = timeA;
            let _e520 = highDrift(_e518, _e519);
            high_3 = _e520;
            let _e522 = high_3;
            let _e523 = cloudGradient;
            let _e524 = rawCloud(_e522, _e523);
            cirrus = _e524;
            let _e526 = high_3;
            let _e528 = shadow_1;
            let _e529 = pc;
            let _e533 = cloudGradient;
            let _e534 = rawCloud((_e526 + (1.87f * (_e528 - _e529))), _e533);
            thinShade = _e534;
            let _e536 = other;
            if (_e536 > 0.001f) {
                {
                    let _e539 = top;
                    let _e540 = blendWeather;
                    if (_e540 > 0.5f) {
                        let _e543 = age_7;
                        local_30 = _e543.x;
                    } else {
                        let _e545 = age_7;
                        local_30 = _e545.y;
                    }
                    let _e548 = local_30;
                    let _e549 = highDrift(_e539, _e548);
                    highB = _e549;
                    let _e551 = cirrus;
                    let _e552 = highB;
                    let _e553 = cloudGradient;
                    let _e554 = rawCloud(_e552, _e553);
                    let _e555 = other;
                    cirrus = mix(_e551, _e554, _e555);
                    let _e557 = thinShade;
                    let _e558 = highB;
                    let _e560 = shadow_1;
                    let _e561 = pc;
                    let _e565 = cloudGradient;
                    let _e566 = rawCloud((_e558 + (1.87f * (_e560 - _e561))), _e565);
                    let _e567 = other;
                    thinShade = mix(_e557, _e566, _e567);
                }
            }
            let _e569 = cover;
            let _e573 = cirrus;
            let _e577 = cover;
            let _e581 = sat((_e569 + ((0.234f * smoothstep(0.16f, 0.76f, _e573)) * (1f - _e577))));
            cover = _e581;
            let _e582 = radius;
            let _e585 = cloudNormal;
            let _e586 = fwidth(_e585);
            footprintKm_2 = ((_e582 * 0.001f) * length(_e586));
            let _e590 = pc;
            let _e591 = cycloneOffset(_e590);
            core_2 = _e591;
            let _e593 = core_2;
            let _e595 = core_2;
            if (dot(_e593.xy, _e595.xy) < 1.36f) {
                {
                    let _e600 = core_2;
                    let _e601 = footprintKm_2;
                    let _e602 = cycloneCloud(_e600, _e601);
                    tropical = _e602;
                    let _e603 = cover;
                    let _e604 = tropical;
                    let _e606 = tropical;
                    cover = mix(_e603, _e604.y, _e606.x);
                    let _e609 = shadow_1;
                    let _e610 = cycloneOffset(_e609);
                    let _e611 = footprintKm_2;
                    let _e612 = cycloneCloud(_e610, _e611);
                    dark_3 = _e612;
                    let _e614 = shade_1;
                    let _e615 = dark_3;
                    let _e617 = dark_3;
                    shade_1 = mix(_e614, _e615.y, _e617.x);
                }
            }
            let _e622 = shade_1;
            let _e624 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e622 + (0.114f * _e624)));
        }
    }
    let _e639 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e639)));
    let _e644 = L;
    let _e645 = dir_3;
    h_5 = normalize((_e644 - _e645));
    let _e649 = n_4;
    let _e650 = h_5;
    let _e652 = sat(dot(_e649, _e650));
    let _e657 = n_4;
    let _e658 = h_5;
    let _e660 = sat(dot(_e657, _e658));
    spec = ((pow(_e652, 104f) * 0.55f) + (pow(_e660, 920f) * 0.5f));
    let _e667 = detail_1;
    let _e668 = near;
    if (_e667 && (_e668 > 0.02f)) {
        {
            let _e672 = uv_33;
            let _e680 = surfaceGradient;
            let _e681 = fbm((_e672 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e680);
            chop = _e681;
            let _e683 = spec;
            let _e686 = chop;
            spec = (_e683 * (0.83f + (0.33f * _e686)));
            let _e690 = base;
            let _e692 = chop;
            let _e697 = near;
            base = (_e690 * (1f + (((_e692 - 0.5f) * 0.24f) * _e697)));
        }
    }
    let _e701 = base;
    let _e704 = mu_5;
    let _e705 = sat(_e704);
    let _e710 = sunColor;
    let _e716 = spec;
    let _e718 = water;
    let _e721 = f_5;
    let _e725 = daylight;
    let _e729 = cloudShadow;
    surface = ((((_e701 * (0.63f + (0.59f * sqrt(_e705)))) + ((((_e710 * vec3<f32>(1f, 0.89f, 0.71f)) * _e716) * _e718) * (0.38f + _e721))) * _e725) * (1f - (0.68f * _e729)));
    let _e734 = surface;
    let _e735 = sunColor;
    let _e737 = ambient;
    let _e739 = daylight;
    let _e743 = base;
    let _e747 = night;
    surface = ((((_e734 * _e735) + (_e737 * (1f - _e739))) + (_e743 * 0.038f)) + _e747);
    let _e749 = altitude;
    if (_e749 > 8500f) {
        {
            let _e752 = L;
            let _e753 = cloudNormal;
            cloudSun = dot(_e752, _e753);
            let _e756 = cloudNormal;
            let _e758 = L;
            let _e762 = uvmap(normalize((_e756 + (0.0035f * _e758))));
            let _e763 = cloudNormal;
            let _e764 = uvmap(_e763);
            ld = (_e762 - _e764);
            let _e768 = uvC;
            let _e769 = ld;
            let _e773 = cloudGradient;
            let _e774 = rawCloud((_e768 + (_e769 * 0.4f)), _e773);
            let _e777 = uvC;
            let _e778 = ld;
            let _e782 = cloudGradient;
            let _e783 = rawCloud((_e777 + (_e778 * 1.34f)), _e782);
            ahead = ((0.64f * _e774) + (0.3f * _e783));
            let _e787 = other;
            if (_e787 > 0.001f) {
                let _e790 = ahead;
                let _e792 = uvB;
                let _e793 = ld;
                let _e797 = cloudGradient;
                let _e798 = rawCloud((_e792 + (_e793 * 0.4f)), _e797);
                let _e801 = uvB;
                let _e802 = ld;
                let _e806 = cloudGradient;
                let _e807 = rawCloud((_e801 + (_e802 * 1.34f)), _e806);
                let _e810 = other;
                ahead = mix(_e790, ((0.64f * _e798) + (0.3f * _e807)), _e810);
            }
            let _e814 = cover;
            let _e817 = ahead;
            let _e819 = sat(((0.71f + (0.94f * _e814)) - _e817));
            shading = _e819;
            let _e821 = shading;
            let _e822 = tropical;
            let _e824 = tropical;
            shading = mix(_e821, _e822.z, _e824.x);
            let _e831 = sunColor;
            let _e834 = shading;
            let _e840 = cloudSun;
            let _e841 = sat(_e840);
            let _e846 = sunlit;
            let _e850 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e831 * (0.52f + (0.7f * _e834))) * (0.69f + (0.44f * sqrt(_e841)))), vec3((_e846 * smoothstep(-0.13f, 0.22f, _e850))));
            let _e856 = clouds_1;
            let _e857 = night;
            clouds_1 = (_e856 + (_e857 * 0.18f));
            let _e865 = cover;
            density_4 = (1f - exp((-3.85f * pow(max(0f, _e865), 1.39f))));
            let _e873 = surface;
            let _e874 = clouds_1;
            let _e875 = density_4;
            let _e878 = altitude;
            surface = mix(_e873, _e874, vec3((_e875 * smoothstep(8500f, 27000f, _e878))));
        }
    }
    let _e884 = n_4;
    let _e885 = dir_3;
    let _e888 = sat(-(dot(_e884, _e885)));
    horizon = (1f - _e888);
    let _e894 = horizon;
    airMass = (1f / max(0.045f, (1f - _e894)));
    let _e902 = airMass;
    let _e905 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e902) * min(1f, (_e905 / 20f)))));
    let _e923 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e923)));
    let _e931 = mu_5;
    let _e933 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e931) * _e933);
    let _e940 = scatter;
    let _e941 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e940, vec3(_e941));
    let _e944 = scatter;
    let _e952 = mu_5;
    let _e959 = horizon;
    scatter = (_e944 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e952 + 0.052f))))) * _e959));
    let _e962 = surface;
    let _e963 = scatter;
    let _e964 = skyAmount;
    let _e967 = altitude;
    surface = mix(_e962, _e963, vec3((_e964 * smoothstep(27000f, 98000f, _e967))));
    let _e972 = surface;
    let _e977 = horizon;
    let _e981 = terminator;
    let _e985 = altitude;
    surface = (_e972 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e977, 14f)) * _e981) * smoothstep(27000f, 98000f, _e985)));
    let _e989 = surface;
    return _e989;
}

fn gasRim() -> vec3<f32> {
    let _e151 = mwStorm;
    if (_e151.z > 0f) {
        let _e155 = tint;
        return sqrt(_e155);
    }
    let _e157 = giantType;
    if (_e157 == 1i) {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    let _e164 = giantType;
    if (_e164 == 2i) {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    let _e171 = giantType;
    if (_e171 == 3i) {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    let _e178 = giantType;
    if (_e178 == 4i) {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    let _e185 = giantType;
    if (_e185 == 9i) {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    let _e192 = giantType;
    if (_e192 == 10i) {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    let _e199 = giantType;
    if (_e199 == 11i) {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    let _e206 = giantType;
    if (_e206 > 4i) {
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
    let _e162 = giantAges((&mixer));
    age_8 = _e162;
    let _e164 = uv_35;
    let _e165 = age_8;
    let _e167 = belt(_e164, _e165.x);
    a_18 = _e167;
    let _e169 = uv_35;
    let _e170 = age_8;
    let _e172 = belt(_e169, _e170.y);
    b_4 = _e172;
    let _e174 = p_37;
    let _e176 = fwidth(normalize(_e174));
    foot = length(_e176);
    let _e179 = a_18;
    let _e180 = foot;
    let _e181 = cloudSheet(_e179, _e180);
    sheet_10 = _e181;
    let _e183 = mixer;
    if (_e183 > 0.001f) {
        let _e186 = sheet_10;
        let _e187 = b_4;
        let _e188 = foot;
        let _e189 = cloudSheet(_e187, _e188);
        let _e190 = mixer;
        sheet_10 = mix(_e186, _e189, vec4(_e190));
    }
    let _e193 = giantType;
    let _e196 = mwStorm;
    if ((_e193 == 0i) && (_e196.z <= 0f)) {
        local_31 = 0.68f;
    } else {
        local_31 = 0.84f;
    }
    let _e204 = local_31;
    let _e208 = foot;
    weatherDetail = (_e204 * (1f - smoothstep(0.007f, 0.032f, _e208)));
    let _e213 = uv_35;
    let _e214 = advectedWeather(_e213);
    let _e215 = weatherDetail;
    advected = (_e214 * _e215);
    let _e218 = sheet_10;
    let _e220 = advected;
    let _e224 = advected;
    let _e228 = advected;
    let _e232 = advected;
    sheet_10 = (_e218 + vec4<f32>((0.023f * _e220.y), (0.23f * _e224.x), (0.34f * _e228.y), (0.21f * _e232.z)));
    let _e238 = giantType;
    if (_e238 == 0i) {
        {
            let _e242 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e242).x > 1i);
            let _e248 = mapped_2;
            if _e248 {
                let _e249 = a_18;
                let _e250 = readMap(pv_albedo_texture, pv_albedo_sampler, _e249);
                let _e252 = b_4;
                let _e253 = readMap(pv_albedo_texture, pv_albedo_sampler, _e252);
                let _e255 = mixer;
                local_32 = mix(_e250.xyz, _e253.xyz, vec3(_e255));
            } else {
                let _e258 = uv_35;
                let _e259 = sheet_10;
                let _e260 = mu_7;
                let _e261 = giantDeck(_e258, _e259, _e260);
                local_32 = _e261;
            }
            let _e263 = local_32;
            tex_1 = _e263;
            let _e272 = uv_35;
            let _e273 = center_2;
            let _e274 = scale_8;
            let _e275 = stormOffset(_e272, _e273, _e274);
            oval_2 = _e275;
            let _e277 = oval_2;
            r_10 = length(_e277);
            let _e282 = r_10;
            let _e287 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e282) * (1f - smoothstep(0.82f, 1.22f, _e287)));
            let _e292 = weatherTime;
            let _e297 = turn(((-(_e292) / dayLength) * 1.0471976f));
            let _e298 = oval_2;
            tracer_2 = (_e297 * _e298);
            let _e301 = center_2;
            let _e302 = tracer_2;
            let _e303 = scale_8;
            rotating = (_e301 + (_e302 * _e303));
            let _e307 = rotating;
            let _e308 = readMap(pv_albedo_texture, pv_albedo_sampler, _e307);
            spot_1 = _e308.xyz;
            let _e311 = mapped_2;
            if _e311 {
                let _e312 = tex_1;
                let _e313 = spot_1;
                let _e314 = rim_1;
                tex_1 = mix(_e312, _e313, vec3(_e314));
            }
            let _e320 = r_10;
            let _e322 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e320 + (0.09f * _e322.z))));
            let _e329 = tex_1;
            let _e336 = sheet_10;
            let _e341 = red;
            let _e342 = mapped_2;
            if _e342 {
                local_33 = 0.29f;
            } else {
                local_33 = 1f;
            }
            let _e346 = local_33;
            tex_1 = mix(_e329, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e336.y))), vec3((_e341 * _e346)));
            let _e350 = tex_1;
            let _e351 = oval_2;
            let _e352 = foot;
            let _e353 = redSpotCloud(_e350, _e351, _e352);
            tex_1 = _e353;
            let _e358 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e358 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e370 = tex_1;
            let _e373 = sheet_10;
            let _e378 = sheet_10;
            tex_1 = (_e370 * ((1f + (0.136f * _e373.y)) + (0.106f * _e378.z)));
        }
    } else {
        let _e383 = uv_35;
        let _e384 = sheet_10;
        let _e385 = mu_7;
        let _e386 = giantDeck(_e383, _e384, _e385);
        tex_1 = _e386;
    }
    let _e387 = weatherDetail;
    if (_e387 > 0.001f) {
        {
            let _e390 = p_37;
            let _e393 = light;
            let _e397 = uvmap(normalize((normalize(_e390) + (0.009f * _e393))));
            towardSun = _e397;
            let _e399 = towardSun;
            let _e400 = advectedWeather(_e399);
            let _e402 = weatherDetail;
            sunward = (_e400.x * _e402);
            let _e406 = advected;
            let _e408 = sunward;
            let _e418 = mu_7;
            relief = (clamp((0.24f * (_e406.x - _e408)), -0.095f, 0.095f) * smoothstep(-0.12f, 0.34f, _e418));
            let _e422 = tex_1;
            let _e425 = advected;
            let _e430 = advected;
            let _e435 = advected;
            let _e439 = relief;
            tex_1 = (_e422 * ((((1f + (0.26f * _e425.x)) + (0.09f * _e430.y)) + (0.14f * _e435.z)) + _e439));
        }
    }
    let _e442 = foot;
    if (_e442 < 0.0026f) {
        {
            let _e445 = uv_35;
            let _e450 = sheet_10;
            lat_7 = mix(((_e445.y - 0.5f) * PI), _e450.x, 0.109f);
            let _e455 = giantType;
            if (_e455 == 3i) {
                local_36 = -153f;
            } else {
                let _e460 = giantType;
                if (_e460 == 2i) {
                    local_35 = -51f;
                } else {
                    let _e465 = giantType;
                    let _e468 = giantType;
                    if ((_e465 == 4i) || (_e468 == 10i)) {
                        local_34 = 1070f;
                    } else {
                        local_34 = 77f;
                    }
                    let _e475 = local_34;
                    local_35 = _e475;
                }
                let _e477 = local_35;
                local_36 = _e477;
            }
            let _e479 = local_36;
            drift = _e479;
            let _e481 = uv_35;
            let _e483 = weatherTime;
            let _e484 = drift;
            let _e489 = radius;
            lon_1 = (_e481.x - fract(((_e483 * _e484) / (6.2831855f * _e489))));
            let _e495 = lon_1;
            let _e496 = parallelCircle(_e495);
            let _e497 = lat_7;
            let _e499 = (_e496 * cos(_e497));
            let _e500 = lat_7;
            parcel = vec3<f32>(_e499.x, _e499.y, _e500);
            let _e505 = parcel;
            let _e508 = sheet_10;
            let _e509 = _e508.yz;
            let _e510 = sheet_10;
            let _e518 = turbulentPair(((_e505 * 962f) + (vec3<f32>(_e509.x, _e509.y, _e510.w) * 1.72f)));
            detailCloud = _e518;
            let _e523 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e523));
            let _e527 = detailCloud;
            grain_1 = (_e527.x * 0.176f);
            let _e532 = foot;
            if (_e532 < 0.0004f) {
                {
                    let _e535 = parcel;
                    let _e539 = detailCloud;
                    let _e540 = detailCloud;
                    let _e547 = turbulentPair(((_e535 * 4380f) + (2.8f * vec3<f32>(_e539.x, _e539.y, _e540.y))));
                    spikes = _e547;
                    let _e549 = grain_1;
                    let _e550 = spikes;
                    let _e554 = detailCloud;
                    let _e562 = foot;
                    grain_1 = (_e549 + (((_e550.y * 0.221f) + (_e554.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e562))));
                    let _e567 = foot;
                    if (_e567 < 0.00008f) {
                        {
                            let _e570 = parcel;
                            let _e574 = spikes;
                            let _e575 = detailCloud;
                            let _e582 = turbulentPair(((_e570 * 17400f) + (1.9f * vec3<f32>(_e574.x, _e574.y, _e575.x))));
                            curls = _e582;
                            let _e584 = grain_1;
                            let _e586 = curls;
                            let _e590 = curls;
                            let _e597 = foot;
                            grain_1 = (_e584 + (((0.203f * _e586.x) + (0.16f * _e590.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e597))));
                            let _e602 = detail_1;
                            let _e603 = foot;
                            if (_e602 && (_e603 < 0.000016f)) {
                                {
                                    let _e607 = parcel;
                                    let _e611 = curls;
                                    let _e612 = spikes;
                                    let _e619 = turbulentPair(((_e607 * 67400f) + (2.1f * vec3<f32>(_e611.x, _e611.y, _e612.x))));
                                    knots = _e619;
                                    let _e621 = grain_1;
                                    let _e623 = knots;
                                    let _e627 = knots;
                                    let _e634 = foot;
                                    grain_1 = (_e621 + (((0.174f * _e623.y) + (0.103f * _e627.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e634))));
                                }
                            }
                        }
                    }
                }
            }
            let _e639 = tex_1;
            let _e641 = grain_1;
            let _e642 = detailMask;
            let _e649 = dist_3;
            tex_1 = (_e639 * (1f + ((_e641 * _e642) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e649)))))));
        }
    }
    let _e659 = tex_1;
    return max(vec3(0.016f), _e659);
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
    let _e163 = uv_37;
    let _e164 = p_39;
    let _e165 = mu_9;
    let _e166 = dist_5;
    let _e167 = orbitClouds(_e163, _e164, _e165, _e166);
    tex_2 = _e167;
    let _e169 = sunlit;
    let _e173 = mu_9;
    sun = (_e169 * smoothstep(-0.128f, 0.175f, _e173));
    let _e178 = n_6;
    let _e179 = dir_5;
    let _e182 = sat(-(dot(_e178, _e179)));
    edge_1 = pow((1f - _e182), 2.24f);
    let _e189 = mu_9;
    let _e190 = sat(_e189);
    exposureDay = (0.385f + (0.702f * sqrt(_e190)));
    let _e195 = tex_2;
    let _e204 = exposureDay;
    let _e206 = sun;
    col_1 = (_e195 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e204), vec3(_e206)));
    let _e211 = mwStorm;
    if (_e211.z > 0f) {
        {
            let _e215 = col_1;
            let _e222 = mwStorm;
            let _e228 = tex_2;
            col_1 = (_e215 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e222.w)) * (1.12f - (0.52f * _e228.x))));
        }
    } else {
        let _e234 = giantType;
        if (_e234 == 4i) {
            {
                let _e237 = tex_2;
                let _e240 = sun;
                col_1 = (_e237 * (0.46f + (0.46f * _e240)));
                let _e244 = col_1;
                let _e249 = mu_9;
                let _e250 = sat(_e249);
                let _e252 = sun;
                col_1 = (_e244 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e250) * _e252));
            }
        } else {
            let _e255 = giantType;
            if (_e255 == 10i) {
                {
                    let _e258 = col_1;
                    let _e265 = sun;
                    col_1 = (_e258 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e265))));
                }
            } else {
                let _e270 = giantType;
                let _e273 = giantType;
                if ((_e270 >= 5i) && (_e273 <= 8i)) {
                    {
                        let _e277 = col_1;
                        let _e284 = giantType;
                        let _e293 = tex_2;
                        col_1 = (_e277 + ((vec3<f32>(0.184f, 0.048f, 0.013f) * (0.47f + (0.23f * f32((_e284 - 5i))))) * (1.17f - (0.67f * _e293.x))));
                    }
                }
            }
        }
    }
    let _e299 = gasRim();
    rim_2 = _e299;
    let _e301 = col_1;
    let _e302 = rim_2;
    let _e305 = sun;
    let _e309 = edge_1;
    col_1 = mix(_e301, (_e302 * (0.104f + (0.827f * _e305))), vec3((_e309 * 0.56f)));
    let _e314 = col_1;
    let _e315 = rim_2;
    let _e318 = edge_1;
    let _e322 = sun;
    col_1 = (_e314 + (((_e315 * 0.24f) * pow(_e318, 4f)) * _e322));
    let _e325 = col_1;
    return _e325;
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
    let _e161 = uv_39;
    let _e162 = readMap(pv_albedo_texture, pv_albedo_sampler, _e161);
    a_19 = _e162.xyz;
    let _e168 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e168));
    let _e172 = n_8;
    let _e176 = n_8;
    east_1 = normalize((vec3<f32>(-(_e172.z), 0f, _e176.x) + vec3(0.000001f)));
    let _e184 = n_8;
    let _e187 = n_8;
    let _e191 = n_8;
    let _e193 = n_8;
    let _e197 = n_8;
    let _e200 = n_8;
    north = normalize(vec3<f32>((-(_e184.x) * _e187.y), (1f - (_e191.y * _e193.y)), (-(_e197.z) * _e200.y)));
    let _e212 = uv_39;
    let _e220 = tile(_e212, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e220;
    if false {
        {
            let _e225 = uv_39;
            let _e226 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e225);
            let _e228 = detailMap_2;
            let _e230 = localW;
            slope = mix(_e226.xy, _e228.xy, vec2(_e230));
            let _e234 = slope;
            grad = ((_e234 - vec2(0.502f)) * 2.83f);
            let _e240 = a_19;
            let _e246 = detailMap_2;
            let _e248 = localW;
            albedoValue = mix(dot(_e240, vec3<f32>(0.3f, 0.57f, 0.13f)), _e246.z, _e248);
            let _e251 = albedoValue;
            a_19 = (vec3(_e251) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e258 = uv_39;
            let _e259 = texel;
            let _e264 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e258 + vec2<f32>(_e259.x, 0f)));
            let _e266 = a_19;
            let _e269 = uv_39;
            let _e271 = texel;
            let _e275 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e269 + vec2<f32>(0f, _e271.y)));
            let _e277 = a_19;
            grad = (vec2<f32>((_e264.y - _e266.y), (_e275.y - _e277.y)) * 0.78f);
            let _e283 = a_19;
            let _e284 = detailMap_2;
            let _e286 = localW;
            a_19 = mix(_e283, _e284.xyz, vec3(_e286));
            if false {
                let _e302 = a_19;
                a_19 = max(vec3(0.015f), (((_e302 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e312 = uv_39;
    let _e317 = fbm_1((_e312 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e317;
    let _e319 = uv_39;
    let _e324 = rockNoise;
    let _e329 = fbm_1(((_e319 * vec2<f32>(7150f, 3575f)) + vec2((_e324 * 0.9f))));
    terrain = _e329;
    let _e331 = a_19;
    let _e333 = terrain;
    let _e337 = near_1;
    let _e343 = rockNoise;
    let _e348 = near_1;
    a_19 = (_e331 * ((1f + ((_e333 - 0.5f) * (0.17f + (_e337 * 0.5f)))) + (((_e343 - 0.5f) * 0.31f) * _e348)));
    let _e352 = n_8;
    let _e353 = east_1;
    let _e354 = grad;
    let _e358 = north;
    let _e359 = grad;
    materialN = normalize(((_e352 - (_e353 * _e354.x)) - (_e358 * _e359.y)));
    let _e368 = detail_1;
    if (false && _e368) {
        {
            let _e370 = uv_39;
            let _e375 = fbm_1((_e370 * vec2<f32>(5450f, 2725f)));
            ejecta = _e375;
            let _e377 = a_19;
            let _e380 = ejecta;
            a_19 = (_e377 * (0.9f + (0.2f * _e380)));
        }
    }
    let _e384 = light;
    let _e385 = materialN;
    diff_1 = dot(_e384, _e385);
    let _e392 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e392 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e403 = mu_11;
    let _e405 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e403) * _e405);
    let _e410 = diff_1;
    let _e414 = diff_1;
    let _e418 = dir_7;
    let _e419 = n_8;
    let _e426 = sat(((1.68f * max(0f, _e410)) / ((max(0f, _e414) - min(-0.03f, dot(_e418, _e419))) + 0.01f)));
    lunar = _e426;
    let _e428 = diff_1;
    let _e429 = sat(_e428);
    let _e431 = lunar;
    if false {
        local_37 = 0.43f;
    } else {
        local_37 = 0.18f;
    }
    let _e438 = local_37;
    term = mix(sqrt(_e429), _e431, _e438);
    if false {
        let _e444 = term;
        let _e449 = grad;
        term = (_e444 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e449)))));
    }
    let _e456 = dir_7;
    let _e457 = n_8;
    let _e460 = sat(-(dot(_e456, _e457)));
    fresnel = pow((1f - _e460), 3f);
    if false {
        {
            let _e470 = a_19;
            let _e477 = a_19;
            a_19 = ((max(vec3(0.015f), (_e470 - vec3(0.27f))) * 1.23f) + (min(_e477, vec3(0.27f)) * 0.96f));
            let _e484 = a_19;
            a_19 = (pow(_e484, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e493 = a_19;
            let _e501 = a_19;
            let _e503 = a_19;
            a_19 = mix(_e493, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e501.x - _e503.y)))));
        }
    }
    if false {
        let _e513 = a_19;
        let _e519 = a_19;
        let _e528 = a_19;
        a_19 = mix((_e513 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e519 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e528.y)) * 0.81f)));
    }
    if false {
        let _e539 = a_19;
        a_19 = (_e539 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    if false {
        let _e548 = a_19;
        a_19 = (_e548 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e554 = a_19;
    let _e555 = night_1;
    let _e557 = sun_1;
    let _e559 = term;
    col_2 = (_e554 * (_e555 + (((1.14f * _e557) * _e559) * vec3<f32>(1.04f, 1f, 0.96f))));
    if false {
        {
            let _e575 = a_19;
            let _e581 = terrain;
            let _e582 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e575.y)) * smoothstep(0.49f, 0.68f, (_e581 + (_e582 * 0.16f))));
            let _e589 = col_2;
            let _e594 = hot;
            col_2 = (_e589 + (vec3<f32>(1f, 0.215f, 0.026f) * _e594));
            let _e597 = col_2;
            let _e602 = fresnel;
            let _e604 = sun_1;
            col_2 = (_e597 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e602) * _e604) * 0.6f));
        }
    }
    let _e609 = col_2;
    return _e609;
}

fn kink(t_8: f32, seed_2: f32) -> f32 {
    var t_9: f32;
    var seed_3: f32;
    var p_40: vec2<f32>;
    var v_2: f32;

    t_9 = t_8;
    seed_3 = seed_2;
    let _e155 = t_9;
    let _e158 = seed_3;
    p_40 = vec2<f32>((_e155 * 6f), _e158);
    let _e161 = p_40;
    let _e166 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e161 / vec2(256f)), 0f);
    v_2 = (_e166.x - 0.5f);
    let _e171 = v_2;
    let _e173 = p_40;
    let _e176 = seed_3;
    let _e183 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e173 * 3.4f) + vec2(_e176)) / vec2(256f)), 0f);
    v_2 = (_e171 + (0.45f * (_e183.y - 0.5f)));
    let _e189 = v_2;
    let _e191 = p_40;
    let _e194 = seed_3;
    let _e201 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e191 * 12f) + vec2(_e194)) / vec2(256f)), 0f);
    v_2 = (_e189 + (0.19f * (_e201.z - 0.5f)));
    let _e207 = v_2;
    return _e207;
}

fn lineDistance(p_41: vec2<f32>, a_20: vec2<f32>, b_5: vec2<f32>) -> f32 {
    var p_42: vec2<f32>;
    var a_21: vec2<f32>;
    var b_6: vec2<f32>;
    var d_4: vec2<f32>;

    p_42 = p_41;
    a_21 = a_20;
    b_6 = b_5;
    let _e157 = b_6;
    let _e158 = a_21;
    d_4 = (_e157 - _e158);
    let _e161 = p_42;
    let _e162 = a_21;
    let _e164 = d_4;
    let _e165 = p_42;
    let _e166 = a_21;
    let _e168 = d_4;
    let _e170 = d_4;
    let _e171 = d_4;
    let _e174 = sat((dot((_e165 - _e166), _e168) / dot(_e170, _e171)));
    return length(((_e161 - _e162) - (_e164 * _e174)));
}

fn trunk_1(t_10: f32, seed_4: f32) -> f32 {
    var t_11: f32;
    var seed_5: f32;

    t_11 = t_10;
    seed_5 = seed_4;
    let _e156 = t_11;
    let _e157 = seed_5;
    let _e158 = kink(_e156, _e157);
    let _e161 = t_11;
    return ((0.31f * _e158) + (0.16f * (_e161 - 0.5f)));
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
    let _e157 = p_44;
    p_44.y = (0.5f - _e157.y);
    let _e160 = p_44;
    t_12 = (clamp(floor((_e160.y * 96f)), 0f, 95f) / 96f);
    let _e171 = t_12;
    u_4 = (_e171 + 0.010416667f);
    let _e177 = p_44;
    let _e178 = t_12;
    let _e179 = seed_7;
    let _e180 = trunk_1(_e178, _e179);
    let _e181 = t_12;
    let _e183 = u_4;
    let _e184 = seed_7;
    let _e185 = trunk_1(_e183, _e184);
    let _e186 = u_4;
    let _e188 = lineDistance(_e177, vec2<f32>(_e180, _e181), vec2<f32>(_e185, _e186));
    closest_1 = _e188;
    loop {
        let _e192 = i_3;
        if !((_e192 < 3i)) {
            break;
        }
        {
            let _e199 = i_3;
            if (_e199 == 1i) {
                local_38 = -1f;
            } else {
                local_38 = 1f;
            }
            let _e206 = local_38;
            side = _e206;
            let _e210 = i_3;
            root = ((17f + (17f * f32(_e210))) / 96f);
            let _e219 = i_3;
            span = (0.245f + (0.055f * f32(_e219)));
            let _e224 = p_44;
            let _e226 = root;
            let _e230 = span;
            q_10 = (clamp(floor((((_e224.y - _e226) * 32f) / _e230)), 0f, 31f) / 32f);
            let _e239 = q_10;
            r_11 = (_e239 + 0.03125f);
            let _e245 = seed_7;
            let _e247 = i_3;
            key = (_e245 + (7f * f32((_e247 + 1i))));
            let _e254 = root;
            let _e255 = seed_7;
            let _e256 = trunk_1(_e254, _e255);
            origin_3 = _e256;
            let _e258 = origin_3;
            let _e259 = side;
            let _e260 = q_10;
            let _e264 = q_10;
            let _e265 = key;
            let _e266 = kink(_e264, _e265);
            let _e271 = root;
            let _e272 = q_10;
            let _e273 = span;
            a_22 = vec2<f32>((_e258 + ((_e259 * _e260) * (0.278f + (0.187f * _e266)))), (_e271 + (_e272 * _e273)));
            let _e278 = origin_3;
            let _e279 = side;
            let _e280 = r_11;
            let _e284 = r_11;
            let _e285 = key;
            let _e286 = kink(_e284, _e285);
            let _e291 = root;
            let _e292 = r_11;
            let _e293 = span;
            b_7 = vec2<f32>((_e278 + ((_e279 * _e280) * (0.278f + (0.187f * _e286)))), (_e291 + (_e292 * _e293)));
            let _e298 = closest_1;
            let _e299 = p_44;
            let _e300 = a_22;
            let _e301 = b_7;
            let _e302 = lineDistance(_e299, _e300, _e301);
            let _e304 = q_10;
            let _e309 = q_10;
            let _e310 = q_10;
            closest_1 = min(_e298, ((_e302 * (1.72f + (_e304 * 2.7f))) + ((_e309 * _e310) * 0.011f)));
        }
        continuing {
            let _e196 = i_3;
            i_3 = (_e196 + 1i);
        }
    }
    let _e316 = closest_1;
    return _e316;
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
    let _e158 = time;
    event = floor((_e158 / 4.5f));
    let _e169 = axisY;
    aligned = (_e169.y > 0.9999f);
    let _e174 = giantType;
    let _e177 = giantType;
    if ((_e174 == 1i) || (_e177 == 2i)) {
        local_39 = 0.59f;
    } else {
        local_39 = 0.467f;
    }
    let _e184 = local_39;
    phase_4 = _e184;
    let _e186 = aligned;
    if _e186 {
        let _e187 = giantType;
        if (_e187 == 5i) {
            local_40 = 0.146f;
        } else {
            local_40 = 0.057f;
        }
        let _e193 = local_40;
        phase_4 = _e193;
    }
    let _e194 = ray_6;
    let _e196 = ray_6;
    let _e201 = phase_4;
    let _e203 = event;
    let _e205 = (_e201 + (0.91f * _e203));
    az = (atan2(_e194.y, (_e196.x + 0.0000001f)) + (_e205 - (floor((_e205 / 6.2831855f)) * 6.2831855f)));
    let _e215 = az;
    let _e216 = interval;
    sector_1 = floor(((_e215 / _e216) + 0.5f));
    let _e222 = sector_1;
    let _e230 = event;
    let _e233 = giantType;
    let _e243 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (vec2<f32>(((_e222 - (floor((_e222 / 5f)) * 5f)) * 37.4f), ((_e230 * 13.8f) + (f32(_e233) * 37.9f))) / vec2(256f)), 0f);
    seed_8 = _e243.xyz;
    let _e246 = az;
    let _e247 = sector_1;
    let _e248 = interval;
    let _e252 = seed_8;
    angle = ((_e246 - (_e247 * _e248)) + (0.19f * (_e252.x - 0.5f)));
    let _e262 = az;
    let _e263 = interval;
    let _e265 = sector_1;
    weight_1 = (1f - smoothstep(0.325f, 0.498f, abs(((_e262 / _e263) - _e265))));
    let _e271 = angle;
    let _e273 = ray_6;
    lateral = (sin(_e271) * length(_e273.xy));
    let _e279 = angle;
    let _e281 = ray_6;
    radial_1 = max(0.01f, (cos(_e279) * length(_e281.xy)));
    let _e289 = seed_8;
    depth = mix(8f, 23f, _e289.x);
    let _e293 = z_2;
    let _e304 = seed_8;
    lift = (clamp(((-(_e293) * 0.008f) - 0.104f), -0.54f, 0.15f) + (0.37f * (_e304.y - 0.5f)));
    let _e311 = depth;
    let _e312 = radial_1;
    (*strikeDepth) = (_e311 / _e312);
    let _e314 = lateral;
    let _e315 = ray_6;
    let _e318 = radial_1;
    let _e322 = lift;
    let _e327 = seed_8;
    p_45 = (((vec2<f32>(_e314, _e315.z) / vec2(_e318)) - vec2<f32>(0f, _e322)) / vec2((0.51f + (0.27f * _e327.z))));
    let _e335 = seed_8;
    let _e340 = turn((1.03f * (_e335.z - 0.5f)));
    let _e341 = p_45;
    p_45 = (_e340 * _e341);
    let _e344 = p_45;
    let _e346 = seed_8;
    if (_e346.y > 0.5f) {
        local_41 = 1f;
    } else {
        local_41 = -1f;
    }
    let _e354 = local_41;
    p_45.x = (_e344.x * _e354);
    let _e358 = p_45;
    let _e360 = sq(_e358.x);
    let _e363 = p_45;
    let _e365 = sq(_e363.y);
    glow = exp(((-2.65f * _e360) - (1.12f * _e365)));
    let _e372 = p_45;
    let _e377 = p_45;
    let _e383 = bars_1;
    if (((abs(_e372.x) < 0.65f) && (abs(_e377.y) < 0.64f)) && (_e383 < 115f)) {
        {
            let _e387 = p_45;
            let _e388 = seed_8;
            let _e392 = aligned;
            if _e392 {
                let _e393 = giantScale;
                local_42 = (_e393 * 37f);
            } else {
                local_42 = 0f;
            }
            let _e398 = local_42;
            let _e400 = forkDistance(_e387, ((_e388.y * 253.4f) + _e398));
            d_5 = _e400;
            let _e405 = p_45;
            taper = (1f - smoothstep(0.26f, 0.53f, abs(_e405.y)));
            let _e412 = d_5;
            let _e419 = d_5;
            let _e427 = d_5;
            let _e434 = taper;
            let _e436 = storm;
            spark = (((((2.06f * exp((-(_e412) * 492f))) + (0.71f * exp((-(_e419) * 138f)))) + (0.21f * exp((-(_e427) * 29f)))) * _e434) * _e436);
            let _e438 = spark;
            let _e442 = bars_1;
            spark = (_e438 * (1f - smoothstep(27f, 115f, _e442)));
        }
    }
    let _e446 = spark;
    let _e447 = glow;
    let _e448 = depth;
    let _e449 = weight_1;
    let _e452 = seed_8;
    return vec4<f32>(_e446, _e447, _e448, (_e449 * mix(0.61f, 1f, _e452.z)));
}

fn columnResponse(color: vec3<f32>) -> vec3<f32> {
    var color_1: vec3<f32>;
    var peak: f32;

    color_1 = color;
    let _e153 = color_1;
    let _e155 = color_1;
    let _e157 = color_1;
    peak = max(_e153.x, max(_e155.y, _e157.z));
    let _e162 = color_1;
    let _e166 = peak;
    return (_e162 / vec3((1f + (0.82f * max(0f, (_e166 - 0.792f))))));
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
    let _e160 = giantScale;
    stretch_1 = max(0.1f, _e160);
    let _e163 = altitude;
    let _e166 = stretch_1;
    altitudeKm = ((_e163 * 0.001f) / _e166);
    let _e172 = altitudeKm;
    entry = (1f - smoothstep(28f, 170f, _e172));
    let _e176 = entry;
    if (_e176 < 0.002f) {
        let _e179 = distant_1;
        return _e179;
    }
    let _e180 = eye_3;
    let _e183 = flatten;
    n_9 = normalize((_e180 * vec3<f32>(1f, (1f / _e183), 1f)));
    let _e190 = n_9;
    let _e194 = n_9;
    east_2 = normalize(vec3<f32>(-(_e190.z), 0.000001f, _e194.x));
    let _e199 = east_2;
    let _e200 = n_9;
    north_1 = normalize(cross(_e199, _e200));
    let _e204 = rd_1;
    let _e205 = east_2;
    let _e207 = rd_1;
    let _e208 = north_1;
    let _e210 = rd_1;
    let _e211 = n_9;
    ray_7 = vec3<f32>(dot(_e204, _e205), dot(_e207, _e208), dot(_e210, _e211));
    let _e215 = light;
    let _e216 = east_2;
    let _e218 = light;
    let _e219 = north_1;
    let _e221 = light;
    let _e222 = n_9;
    lamp_3 = vec3<f32>(dot(_e215, _e216), dot(_e218, _e219), dot(_e221, _e222));
    let _e226 = ray_7;
    vy = clamp(_e226.z, -1f, 1f);
    let _e233 = lamp_3;
    sunElevation = _e233.z;
    let _e239 = sunElevation;
    let _e241 = sunlit;
    day_1 = (smoothstep(-0.19f, 0.24f, _e239) * _e241);
    let _e244 = rd_1;
    let _e245 = light;
    let _e247 = sat(dot(_e244, _e245));
    forward = _e247;
    let _e249 = pressure;
    bars_2 = (_e249 * 0.00001f);
    let _e254 = sunElevation;
    let _e258 = sat((abs(_e254) * 2f));
    twilight = (1f - _e258);
    let _e262 = vy;
    horizon_1 = (1f - abs(_e262));
    let _e267 = bars_2;
    optical = exp((-(max(0f, (_e267 - 0.18f))) * 0.312f));
    let _e278 = bars_2;
    deep_2 = smoothstep(3f, 28f, _e278);
    let _e283 = bars_2;
    abyss = smoothstep(25f, 245f, _e283);
    let _e288 = altitudeKm;
    loft = smoothstep(3f, 92f, _e288);
    let _e316 = giantType;
    if (_e316 == 0i) {
        {
            let _e319 = eye_3;
            let _e321 = uvmap(normalize(_e319));
            let _e328 = stormOffset(_e321, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.033f, 0.043f));
            oval_3 = _e328;
            let _e333 = oval_3;
            spot_2 = (1f - smoothstep(0.41f, 0.89f, length(_e333)));
            let _e338 = spot_2;
            let _e342 = bars_2;
            stain = (_e338 * (1f - smoothstep(0.85f, 3.8f, _e342)));
            let _e347 = highIce;
            let _e352 = stain;
            highIce = mix(_e347, vec3<f32>(1f, 0.571f, 0.343f), vec3(_e352));
            let _e355 = middle_1;
            let _e360 = stain;
            middle_1 = mix(_e355, vec3<f32>(0.842f, 0.348f, 0.206f), vec3(_e360));
            let _e363 = haze_1;
            let _e368 = stain;
            haze_1 = mix(_e363, vec3<f32>(0.862f, 0.356f, 0.173f), vec3(_e368));
        }
    }
    let _e371 = giantType;
    let _e374 = giantType;
    if ((_e371 == 1i) || (_e374 == 11i)) {
        {
            haze_1 = vec3<f32>(0.85f, 0.634f, 0.365f);
            upper = vec3<f32>(0.227f, 0.335f, 0.411f);
            highIce = vec3<f32>(1f, 0.959f, 0.804f);
            middle_1 = vec3<f32>(0.891f, 0.684f, 0.438f);
            lower = vec3<f32>(0.647f, 0.572f, 0.451f);
            let _e398 = giantType;
            if (_e398 == 11i) {
                {
                    let _e401 = haze_1;
                    haze_1 = (_e401 * vec3<f32>(1f, 0.74f, 0.53f));
                    let _e407 = middle_1;
                    middle_1 = (_e407 * vec3<f32>(1f, 0.8f, 0.59f));
                }
            }
        }
    } else {
        let _e413 = giantType;
        let _e416 = giantType;
        let _e420 = giantType;
        if (((_e413 == 2i) || (_e416 == 3i)) || (_e420 == 10i)) {
            {
                let _e424 = giantType;
                if (_e424 == 2i) {
                    local_44 = vec3<f32>(0.31f, 0.761f, 0.834f);
                } else {
                    let _e431 = giantType;
                    if (_e431 == 3i) {
                        local_43 = vec3<f32>(0.147f, 0.401f, 0.818f);
                    } else {
                        local_43 = vec3<f32>(0.082f, 0.201f, 0.671f);
                    }
                    let _e443 = local_43;
                    local_44 = _e443;
                }
                let _e445 = local_44;
                haze_1 = _e445;
                let _e446 = haze_1;
                upper = (_e446 * vec3<f32>(0.21f, 0.41f, 0.69f));
                let _e452 = haze_1;
                highIce = mix(_e452, vec3(1f), vec3(0.78f));
                let _e458 = haze_1;
                middle_1 = mix(_e458, vec3<f32>(0.54f, 0.656f, 0.741f), vec3(0.29f));
                lower = vec3<f32>(0.36f, 0.421f, 0.591f);
            }
        } else {
            let _e470 = giantType;
            if (_e470 == 9i) {
                {
                    upper = vec3<f32>(0.039f, 0.149f, 0.27f);
                    haze_1 = vec3<f32>(0.188f, 0.561f, 0.646f);
                    highIce = vec3<f32>(0.772f, 0.957f, 0.939f);
                    middle_1 = vec3<f32>(0.966f, 0.661f, 0.355f);
                    lower = vec3<f32>(0.341f, 0.49f, 0.727f);
                }
            } else {
                let _e493 = giantType;
                if (_e493 >= 4i) {
                    {
                        upper = vec3<f32>(0.205f, 0.118f, 0.218f);
                        haze_1 = vec3<f32>(0.735f, 0.316f, 0.145f);
                        highIce = vec3<f32>(0.954f, 0.721f, 0.554f);
                        middle_1 = vec3<f32>(0.78f, 0.371f, 0.211f);
                        lower = vec3<f32>(0.486f, 0.226f, 0.199f);
                        let _e516 = giantType;
                        if (_e516 == 5i) {
                            {
                                highIce = vec3<f32>(0.882f, 0.81f, 0.738f);
                                middle_1 = vec3<f32>(0.56f, 0.415f, 0.346f);
                                haze_1 = vec3<f32>(0.527f, 0.349f, 0.295f);
                            }
                        } else {
                            let _e531 = giantType;
                            if (_e531 == 6i) {
                                {
                                    highIce = vec3<f32>(1f, 0.823f, 0.568f);
                                    middle_1 = vec3<f32>(0.796f, 0.449f, 0.25f);
                                    haze_1 = vec3<f32>(0.825f, 0.432f, 0.191f);
                                }
                            } else {
                                let _e546 = giantType;
                                if (_e546 == 7i) {
                                    {
                                        let _e549 = highIce;
                                        highIce = (_e549 * vec3<f32>(0.86f, 0.81f, 1.33f));
                                        let _e555 = haze_1;
                                        haze_1 = (_e555 * vec3<f32>(0.89f, 0.82f, 1.55f));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e561 = mwStorm;
    if (_e561.z > 0f) {
        {
            let _e565 = tint;
            dye_1 = sqrt(_e565);
            let _e568 = haze_1;
            let _e569 = dye_1;
            haze_1 = mix(_e568, _e569, vec3(0.46f));
            let _e573 = middle_1;
            let _e574 = dye_1;
            middle_1 = mix(_e573, _e574, vec3(0.51f));
            let _e578 = highIce;
            let _e579 = dye_1;
            highIce = mix(_e578, mix(_e579, vec3(1f), vec3(0.62f)), vec3(0.44f));
        }
    }
    let _e590 = hit_1;
    let _e591 = altitudeKm;
    if (_e590 && (_e591 > 3f)) {
        {
            let _e597 = altitudeKm;
            let _e601 = vy;
            let _e605 = day_1;
            let _e606 = sat(_e605);
            transfer = ((smoothstep(3f, 39f, _e597) * smoothstep(0.02f, 0.31f, -(_e601))) * _e606);
            let _e609 = distant_1;
            value_8 = dot(_e609, vec3<f32>(0.265f, 0.618f, 0.117f));
            let _e616 = distant_1;
            let _e618 = value_8;
            chroma = clamp((_e616 / vec3(max(0.036f, _e618))), vec3(0.39f), vec3(1.53f));
            let _e628 = highIce;
            let _e631 = chroma;
            let _e633 = transfer;
            highIce = (_e628 * mix(vec3(1f), _e631, vec3((0.62f * _e633))));
            let _e638 = middle_1;
            let _e641 = chroma;
            let _e643 = transfer;
            middle_1 = (_e638 * mix(vec3(1f), _e641, vec3((0.32f * _e643))));
            let _e649 = transfer;
            let _e651 = value_8;
            weatherBias = ((0.063f * _e649) * (_e651 - 0.51f));
        }
    }
    let _e655 = eye_3;
    let _e657 = uvmap(normalize(_e655));
    let _e658 = advectedWeather(_e657);
    advected_1 = _e658;
    let _e663 = bars_2;
    cloudTop = (1f - smoothstep(1.7f, 11f, _e663));
    let _e667 = weatherBias;
    let _e669 = cloudTop;
    let _e671 = advected_1;
    let _e674 = advected_1;
    weatherBias = (_e667 + ((0.059f * _e669) * (_e671.x + (0.28f * _e674.y))));
    let _e680 = highIce;
    let _e683 = cloudTop;
    let _e685 = advected_1;
    highIce = (_e680 * (1f + ((0.078f * _e683) * _e685.z)));
    let _e692 = airTemperature;
    heat_1 = smoothstep(690f, 2080f, _e692);
    let _e705 = airTemperature;
    thermal = mix(vec3<f32>(0.64f, 0.103f, 0.024f), vec3<f32>(0.84f, 0.376f, 0.159f), vec3(smoothstep(1690f, 3180f, _e705)));
    let _e710 = thermal;
    let _e717 = airTemperature;
    thermal = mix(_e710, vec3<f32>(0.839f, 0.759f, 0.649f), vec3(smoothstep(2890f, 6230f, _e717)));
    let _e721 = thermal;
    let _e728 = airTemperature;
    thermal = mix(_e721, vec3<f32>(0.546f, 0.66f, 0.874f), vec3(smoothstep(6220f, 15100f, _e728)));
    let _e732 = heat_1;
    let _e733 = thermal;
    emitted = (_e732 * _e733);
    let _e738 = day_1;
    let _e743 = optical;
    illumination_1 = ((0.106f + (0.904f * _e738)) * (0.136f + (0.864f * _e743)));
    let _e748 = haze_1;
    let _e749 = middle_1;
    let _e754 = bars_2;
    low = mix(_e748, (_e749 * 0.73f), vec3(smoothstep(0.35f, 2.4f, _e754)));
    let _e759 = upper;
    let _e760 = low;
    let _e764 = loft;
    let _e768 = low;
    let _e769 = highIce;
    let _e770 = loft;
    let _e777 = vy;
    sky = mix(mix(_e759, (_e760 * 0.58f), vec3((1f - _e764))), mix(_e768, _e769, vec3(_e770)), vec3((1f - smoothstep(-0.21f, 0.86f, _e777))));
    let _e783 = sky;
    let _e784 = horizon_1;
    let _e787 = highIce;
    let _e791 = forward;
    let _e794 = highIce;
    sky = (_e783 + (((pow(_e784, 4f) * _e787) * 0.22f) + ((pow(_e791, 17f) * _e794) * 0.38f)));
    let _e800 = sky;
    let _e801 = twilight;
    let _e802 = horizon_1;
    sky = (_e800 + ((_e801 * pow(_e802, 2f)) * vec3<f32>(0.22f, 0.063f, 0.024f)));
    let _e812 = sky;
    let _e813 = illumination_1;
    sky = (_e812 * _e813);
    let _e815 = sky;
    let _e821 = lower;
    let _e823 = day_1;
    let _e826 = deep_2;
    sky = mix(_e815, (vec3<f32>(0.016f, 0.022f, 0.038f) + ((0.029f * _e821) * _e823)), vec3(_e826));
    let _e829 = sky;
    let _e832 = abyss;
    let _e836 = emitted;
    sky = ((_e829 * (1f - (0.55f * _e832))) + _e836);
    let _e838 = hit_1;
    let _e839 = altitudeKm;
    if (_e838 && (_e839 > 7f)) {
        {
            let _e845 = altitudeKm;
            let _e850 = dist_9;
            let _e851 = radius;
            let _e855 = stretch_1;
            farLayer = (smoothstep(7f, 102f, _e845) * (1f - smoothstep(85f, 560f, (((_e850 * _e851) * 0.001f) / _e855))));
            let _e861 = farLayer;
            let _e864 = vy;
            farLayer = (_e861 * smoothstep(0.01f, 0.17f, -(_e864)));
            let _e868 = sky;
            let _e869 = distant_1;
            let _e870 = farLayer;
            sky = mix(_e868, _e869, vec3((_e870 * 0.76f)));
        }
    }
    let _e878 = bars_2;
    equivalent = (92.4f * (1f - pow(max(0.0001f, _e878), 0.285714f)));
    let _e885 = altitudeKm;
    let _e886 = equivalent;
    let _e889 = bars_2;
    z_3 = mix(_e885, _e886, smoothstep(0.04f, 0.44f, _e889));
    let _e893 = radius;
    let _e896 = stretch_1;
    span_1 = ((_e893 * 0.001f) / _e896);
    let _e901 = z_3;
    if (_e901 > 43f) {
        {
            let _e904 = span_1;
            let _e905 = vy;
            fall = (_e904 * _e905);
            let _e908 = fall;
            let _e909 = fall;
            let _e912 = span_1;
            let _e914 = z_3;
            det = ((_e908 * _e909) - ((2f * _e912) * (_e914 - 43f)));
            let _e920 = vy;
            let _e923 = det;
            if ((_e920 >= 0f) || (_e923 <= 0f)) {
                let _e927 = distant_1;
                let _e928 = sky;
                let _e929 = columnResponse(_e928);
                let _e930 = entry;
                return mix(_e927, _e929, vec3(_e930));
            }
            let _e934 = z_3;
            let _e938 = vy;
            let _e940 = det;
            let _e942 = span_1;
            start = ((2f * (_e934 - 43f)) / (-(_e938) + (sqrt(_e940) / _e942)));
            let _e946 = start;
            if (_e946 > 610f) {
                let _e949 = distant_1;
                let _e950 = sky;
                let _e951 = columnResponse(_e950);
                let _e952 = entry;
                return mix(_e949, _e951, vec3(_e952));
            }
        }
    }
    let _e955 = windPhase;
    let _e957 = turn(-(_e955));
    spin_2 = _e957;
    let _e959 = n_9;
    upwind = _e959;
    let _e961 = upwind;
    let _e963 = spin_2;
    let _e964 = upwind;
    let _e966 = (_e963 * _e964.xz);
    upwind.x = _e966.x;
    upwind.z = _e966.y;
    let _e971 = rd_1;
    let _e973 = vy;
    let _e975 = n_9;
    cloudRay = (_e971 + ((0.68f * _e973) * _e975));
    let _e979 = cloudRay;
    let _e981 = spin_2;
    let _e982 = cloudRay;
    let _e984 = (_e981 * _e982.xz);
    cloudRay.x = _e984.x;
    cloudRay.z = _e984.y;
    let _e989 = light;
    let _e991 = sunElevation;
    let _e993 = n_9;
    skyLight = (_e989 + ((0.68f * _e991) * _e993));
    let _e997 = skyLight;
    let _e999 = spin_2;
    let _e1000 = skyLight;
    let _e1002 = (_e999 * _e1000.xz);
    skyLight.x = _e1002.x;
    skyLight.z = _e1002.y;
    let _e1007 = upwind;
    let _e1008 = span_1;
    let _e1010 = altitudeKm;
    world = (_e1007 * (_e1008 + (1.68f * _e1010)));
    let _e1015 = world;
    cloudOrigin = fract((_e1015 / vec3(131f)));
    let _e1021 = world;
    let _e1023 = (_e1021 * 0.017f);
    let _e1025 = vec3(256f);
    cellOrigin = (_e1023 - (floor((_e1023 / _e1025)) * _e1025));
    let _e1031 = skyLight;
    sunStep = (_e1031 * 0.04274809f);
    let _e1037 = pv_fragCoord;
    let _e1043 = textureSampleLevel(pv_rayOffsets_texture, pv_rayOffsets_sampler, (_e1037.xy / vec2(64f)), 0f);
    jitter = (_e1043 - vec4(0.5f));
    let _e1050 = loft;
    let _e1054 = abyss;
    limit = (mix(74f, 151f, _e1050) * (1f - (0.72f * _e1054)));
    let _e1060 = airSweep;
    let _e1063 = textureDimensions(pv_droplets_texture, 0i);
    cellMip = log2(((max(0.001f, _e1060) * f32(vec3<i32>(_e1063).x)) / 131f));
    let _e1072 = cellMip;
    mainMip = clamp((_e1072 - 0.39f), 0f, 2.2f);
    let _e1079 = cellMip;
    foamMip = clamp((_e1079 + 1.6f), 0f, 2.6f);
    let _e1086 = cellMip;
    fineMip = clamp((_e1086 + 4.08f), 0f, 4f);
    let _e1099 = vy;
    lampCone = (0.49f + (0.94f * (1f - smoothstep(-0.76f, 0.49f, _e1099))));
    let _e1105 = giantType;
    if (_e1105 == 4i) {
        let _e1110 = airTemperature;
        let _e1112 = day_1;
        let _e1113 = sat(_e1112);
        local_45 = (smoothstep(1990f, 2960f, _e1110) * _e1113);
    } else {
        local_45 = 0f;
    }
    let _e1117 = local_45;
    vapor = _e1117;
    let _e1124 = storm;
    if (_e1124 > 0.001f) {
        let _e1127 = ray_7;
        let _e1128 = z_3;
        let _e1129 = bars_2;
        let _e1132 = discharge(_e1127, _e1128, _e1129, (&strikeDepth_1));
        bolt = _e1132;
    }
    let _e1133 = storm;
    let _e1134 = bolt;
    flash = (_e1133 * _e1134.w);
    let _e1142 = gasRim();
    cold = mix(vec3<f32>(0.445f, 0.659f, 1f), _e1142, vec3(0.23f));
    let _e1154 = forward;
    forwardScatter = pow(_e1154, 11f);
    let _e1164 = bars_2;
    let _e1169 = bars_2;
    convection = (smoothstep(0.072f, 0.44f, _e1164) * (1f - smoothstep(3.2f, 9f, _e1169)));
    let _e1174 = convection;
    if (_e1174 > 0.001f) {
        {
            let _e1177 = rd_1;
            let _e1179 = vy;
            let _e1181 = n_9;
            viewLine = (_e1177 - ((0.28f * _e1179) * _e1181));
            let _e1185 = viewLine;
            let _e1187 = spin_2;
            let _e1188 = viewLine;
            let _e1190 = (_e1187 * _e1188.xz);
            viewLine.x = _e1190.x;
            viewLine.z = _e1190.y;
            let _e1195 = upwind;
            let _e1196 = span_1;
            let _e1198 = altitudeKm;
            let _e1205 = viewLine;
            bank = (fract((_e1195 * ((_e1196 + (0.14f * _e1198)) / 113f))) + (_e1205 * 0.54f));
            let _e1210 = bank;
            let _e1212 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1210, 0.16f);
            cap_1 = _e1212.xy;
            let _e1215 = bank;
            let _e1217 = skyLight;
            let _e1221 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1215 + (0.061f * _e1217)), 0.37f);
            rim_3 = _e1221.xy;
            let _e1224 = bank;
            let _e1229 = cap_1;
            let _e1233 = cap_1;
            let _e1240 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1224.yzx * 3f) + vec3<f32>((0.11f * _e1229.x), (0.07f * _e1233.y), 0.21f)), 0.36f);
            fold = _e1240.xy;
            let _e1243 = convection;
            let _e1244 = cap_1;
            crown_1 = (_e1243 * (_e1244.x - 0.46f));
            let _e1250 = cap_1;
            let _e1252 = rim_3;
            let _e1257 = cap_1;
            let _e1259 = rim_3;
            let _e1265 = fold;
            let _e1272 = fold;
            relief_1 = ((((0.78f * (_e1250.x - _e1252.x)) + (0.54f * (_e1257.y - _e1259.y))) + (0.54f * (_e1265.x - 0.46f))) + (0.34f * (_e1272.y - 0.45f)));
            let _e1279 = convection;
            let _e1280 = relief_1;
            let _e1284 = relief_1;
            let _e1286 = relief_1;
            wall = ((_e1279 * _e1280) * inverseSqrt((1f + ((3.4f * _e1284) * _e1286))));
        }
    }
    let _e1291 = detail_1;
    if _e1291 {
        local_46 = 32i;
    } else {
        local_46 = 17i;
    }
    let _e1295 = local_46;
    count = _e1295;
    loop {
        let _e1299 = i_4;
        if !((_e1299 < 32i)) {
            break;
        }
        {
            let _e1306 = i_4;
            let _e1307 = count;
            let _e1309 = depth_1;
            if ((_e1306 >= _e1307) || (_e1309 > 0.992f)) {
                break;
            }
            let _e1313 = i_4;
            let _e1317 = count;
            center_3 = ((f32(_e1313) + 0.5f) / f32(_e1317));
            let _e1325 = center_3;
            let _e1330 = abyss;
            spread_1 = (mix(0.061f, 0.368f, smoothstep(0.031f, 0.71f, _e1325)) * (1f - (0.32f * _e1330)));
            let _e1335 = center_3;
            let _e1336 = i_4;
            let _e1340 = jitter[(_e1336 & 3i)];
            let _e1341 = spread_1;
            let _e1343 = count;
            t_13 = (_e1335 + ((_e1340 * _e1341) / f32(_e1343)));
            let _e1350 = center_3;
            let _e1353 = limit;
            let _e1355 = count;
            stepKm = (((0.23f + (1.54f * _e1350)) * _e1353) / f32(_e1355));
            let _e1359 = start;
            let _e1360 = t_13;
            let _e1363 = t_13;
            let _e1367 = limit;
            len = (_e1359 + ((_e1360 * (0.23f + (0.77f * _e1363))) * _e1367));
            let _e1371 = z_3;
            let _e1372 = vy;
            let _e1373 = len;
            let _e1377 = len;
            let _e1379 = len;
            let _e1382 = vy;
            let _e1383 = vy;
            let _e1387 = span_1;
            h_6 = ((_e1371 + (_e1372 * _e1373)) + ((((0.5f * _e1377) * _e1379) * (1f - (_e1382 * _e1383))) / _e1387));
            let _e1391 = h_6;
            if (_e1391 > 44f) {
                continue;
            }
            let _e1394 = cellOrigin;
            let _e1395 = cloudRay;
            let _e1396 = len;
            coord_1 = (_e1394 + ((_e1395 * _e1396) * 0.017f));
            let _e1402 = coord_1;
            let _e1403 = noise3_(_e1402);
            cells_1 = _e1403;
            let _e1405 = coord_1;
            let _e1408 = cells_1;
            ridge = (((_e1405 * 2f) + vec3((_e1408 * 0.85f))) + vec3<f32>(0.07f, 0.43f, 0.69f));
            let _e1419 = ridge;
            let _e1420 = noise3_(_e1419);
            pockets = _e1420;
            let _e1422 = cloudOrigin;
            let _e1423 = cloudRay;
            let _e1424 = len;
            let _e1430 = pockets;
            let _e1431 = cells_1;
            let _e1432 = pockets;
            let _e1433 = cells_1;
            cu_1 = ((_e1422 + (_e1423 * (_e1424 / 131f))) + (0.051f * vec3<f32>(_e1430, _e1431, (_e1432 - _e1433))));
            let _e1439 = cu_1;
            let _e1440 = mainMip;
            let _e1441 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1439, _e1440);
            lobes = _e1441.xy;
            let _e1444 = detail_1;
            if _e1444 {
                let _e1445 = coord_1;
                let _e1448 = pockets;
                let _e1451 = simTime;
                let _e1457 = noise3_(((_e1445 * 6f) + vec3(((_e1448 * 0.91f) + (_e1451 * 0.0014f)))));
                local_47 = _e1457;
            } else {
                let _e1458 = lobes;
                local_47 = _e1458.y;
            }
            let _e1461 = local_47;
            wisps = _e1461;
            let _e1463 = detail_1;
            if _e1463 {
                let _e1464 = cu_1;
                let _e1469 = lobes;
                let _e1473 = simTime;
                let _e1479 = len;
                let _e1484 = foamMip;
                let _e1487 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1464.yzx * 4f) + vec3<f32>((0.024f * _e1469.x), (0.001f * _e1473), 0f)), clamp(log2((1f + (_e1479 * 0.006f))), _e1484, 3f));
                local_48 = _e1487.y;
            } else {
                let _e1489 = lobes;
                local_48 = _e1489.y;
            }
            let _e1492 = local_48;
            foam = _e1492;
            let _e1495 = cells_1;
            let _e1498 = pockets;
            let _e1502 = wisps;
            let _e1506 = lobes;
            let _e1511 = lobes;
            let _e1516 = foam;
            let _e1519 = weatherBias;
            let _e1522 = crown_1;
            mass = ((((((((0.3f * _e1495) + (0.175f * _e1498)) + (0.069f * _e1502)) + (0.257f * _e1506.x)) + (0.137f * _e1511.y)) + (0.062f * _e1516)) + _e1519) + (0.081f * _e1522));
            let _e1529 = len;
            let _e1534 = abyss;
            nativeWeight = ((1f - smoothstep(23f, 139f, _e1529)) * (1f - (0.49f * _e1534)));
            let _e1539 = cu_1;
            nativeCoord = ((_e1539 * 1.73f) + vec3<f32>(0.31f, 0.17f, 0.43f));
            let _e1548 = mainMip;
            let _e1550 = stepKm;
            nativeMip = clamp(max(_e1548, log2(max(1f, (_e1550 * 0.69f)))), 0f, 4f);
            let _e1560 = nativeCoord;
            let _e1561 = nativeMip;
            let _e1562 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, _e1560, _e1561);
            billows = _e1562;
            let _e1565 = billows;
            let _e1571 = billows;
            let _e1578 = billows;
            erosion = (((0.2f * (_e1565.x - 0.5f)) - (0.138f * (_e1571.y - 0.5f))) + (0.043f * (_e1578.z - 0.5f)));
            let _e1585 = mass;
            let _e1586 = nativeWeight;
            let _e1587 = erosion;
            let _e1593 = mass;
            mass = (_e1585 + ((_e1586 * _e1587) * (1f - (0.39f * smoothstep(0.57f, 0.76f, _e1593)))));
            scud = 0f;
            let _e1601 = len;
            if (_e1601 < 18f) {
                {
                    let _e1605 = simTime;
                    let _e1608 = lobes;
                    let _e1612 = foam;
                    drift_1 = vec3<f32>((0.001f * _e1605), (0.08f * _e1608.x), (0.063f * _e1612));
                    let _e1616 = cu_1;
                    let _e1620 = drift_1;
                    let _e1622 = fineMip;
                    let _e1624 = len;
                    let _e1627 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1616.zxy * 23f) + _e1620), max(_e1622, (0.073f * _e1624)));
                    grains = (_e1627.xy - vec2(0.5f));
                    let _e1633 = grains;
                    let _e1636 = grains;
                    let _e1643 = len;
                    scud = ((_e1633.x + (0.45f * _e1636.y)) * (1f - smoothstep(8f, 18f, _e1643)));
                    let _e1647 = mass;
                    let _e1648 = scud;
                    let _e1651 = deep_2;
                    mass = (_e1647 + (_e1648 * (0.192f + (0.097f * _e1651))));
                }
            }
            let _e1656 = h_6;
            let _e1658 = cells_1;
            let _e1664 = pockets;
            let _e1670 = lobes;
            let _e1677 = lobes;
            let _e1684 = crown_1;
            top_1 = (((((_e1656 - (26f * (_e1658 - 0.5f))) - (10f * (_e1664 - 0.5f))) - (8f * (_e1670.x - 0.5f))) - (2f * (_e1677.y - 0.5f))) - (14f * _e1684));
            let _e1688 = top_1;
            let _e1689 = nativeWeight;
            let _e1691 = billows;
            let _e1697 = billows;
            top_1 = (_e1688 - (_e1689 * ((5.2f * (_e1691.x - 0.5f)) + (1.4f * (_e1697.z - 0.5f)))));
            let _e1708 = top_1;
            high_4 = (1f - smoothstep(3f, 16f, abs((_e1708 - 13f))));
            let _e1718 = top_1;
            mid_2 = (1f - smoothstep(5f, 18f, abs((_e1718 + 20f))));
            let _e1728 = top_1;
            lowCloud = (1f - smoothstep(9f, 31f, abs((_e1728 + 61f))));
            waterDeck = 0f;
            cirrus_1 = 0f;
            let _e1744 = h_6;
            downdraft = (1f - smoothstep(-117f, -62f, _e1744));
            let _e1748 = giantType;
            if (_e1748 == 1i) {
                {
                    let _e1754 = top_1;
                    mid_2 = (1f - smoothstep(7f, 23f, abs((_e1754 + 29f))));
                    let _e1763 = top_1;
                    lowCloud = (1f - smoothstep(14f, 35f, abs((_e1763 + 89f))));
                    let _e1774 = h_6;
                    downdraft = (1f - smoothstep(-151f, -87f, _e1774));
                }
            } else {
                let _e1777 = giantType;
                let _e1780 = giantType;
                if ((_e1777 == 2i) || (_e1780 == 3i)) {
                    {
                        let _e1787 = top_1;
                        high_4 = (1f - smoothstep(5f, 16f, abs((_e1787 - 6f))));
                        let _e1793 = giantType;
                        let _e1796 = h_6;
                        let _e1800 = h_6;
                        if (((_e1793 == 3i) && (_e1796 > 4f)) && (_e1800 < 39f)) {
                            {
                                let _e1804 = cu_1;
                                let _e1805 = simTime;
                                let _e1809 = foam;
                                let _e1811 = simTime;
                                stream = (_e1804 + vec3<f32>((_e1805 * 0.0036f), (0.003f * _e1809), (_e1811 * 0.0012f)));
                                let _e1817 = stream;
                                let _e1824 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e1817 * vec3<f32>(1f, 11f, 1f)), 0f);
                                frost = _e1824.xy;
                                let _e1827 = h_6;
                                let _e1831 = pockets;
                                let _e1837 = cells_1;
                                ridge_1 = (((_e1827 - 21f) - (7.3f * (_e1831 - 0.5f))) - (4f * (_e1837 - 0.5f)));
                                let _e1846 = ridge_1;
                                let _e1853 = frost;
                                let _e1857 = frost;
                                cirrus_1 = ((1f - smoothstep(1.6f, 8.7f, abs(_e1846))) * smoothstep(0.41f, 0.72f, ((0.68f * _e1853.x) + (0.32f * _e1857.y))));
                                let _e1863 = high_4;
                                let _e1864 = cirrus_1;
                                high_4 = max(_e1863, _e1864);
                                let _e1866 = mass;
                                let _e1868 = cirrus_1;
                                mass = (_e1866 + (0.137f * _e1868));
                            }
                        }
                        let _e1874 = top_1;
                        mid_2 = (1f - smoothstep(15f, 43f, abs((_e1874 + 62f))));
                        let _e1883 = top_1;
                        lowCloud = (1f - smoothstep(28f, 71f, abs((_e1883 + 176f))));
                        let _e1892 = top_1;
                        waterDeck = (1f - smoothstep(26f, 76f, abs((_e1892 + 327f))));
                        let _e1903 = h_6;
                        downdraft = (1f - smoothstep(-292f, -182f, _e1903));
                    }
                } else {
                    let _e1906 = giantType;
                    if (_e1906 == 9i) {
                        {
                            let _e1912 = top_1;
                            high_4 = (1f - smoothstep(3f, 16f, abs((_e1912 - 16f))));
                            let _e1921 = top_1;
                            mid_2 = (1f - smoothstep(6f, 21f, abs((_e1921 + 27f))));
                            let _e1930 = top_1;
                            lowCloud = (1f - smoothstep(12f, 38f, abs((_e1930 + 79f))));
                        }
                    }
                }
            }
            let _e1936 = giantType;
            let _e1939 = h_6;
            let _e1943 = h_6;
            if (((_e1936 == 10i) && (_e1939 > 2f)) && (_e1943 < 44f)) {
                {
                    let _e1947 = cu_1;
                    let _e1954 = simTime;
                    let _e1957 = foam;
                    let _e1961 = simTime;
                    drift_2 = ((_e1947 * vec3<f32>(1f, 9f, 1f)) + vec3<f32>((0.002f * _e1954), (0.037f * _e1957), (-0.00089f * _e1961)));
                    let _e1966 = drift_2;
                    let _e1968 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e1966, 0f);
                    line = _e1968.x;
                    let _e1973 = line;
                    let _e1978 = top_1;
                    veil_1 = (smoothstep(0.22f, 0.75f, _e1973) * (1f - smoothstep(6f, 19f, abs((_e1978 - 23f)))));
                    let _e1986 = high_4;
                    let _e1988 = veil_1;
                    high_4 = max(_e1986, (0.83f * _e1988));
                    let _e1991 = mass;
                    let _e1993 = veil_1;
                    mass = (_e1991 + (0.071f * _e1993));
                }
            }
            let _e1996 = high_4;
            let _e1998 = mid_2;
            let _e2002 = lowCloud;
            tower_1 = ((_e1996 + (0.88f * _e1998)) + (1.09f * _e2002));
            let _e2006 = tower_1;
            let _e2009 = cells_1;
            let _e2015 = h_6;
            let _e2022 = h_6;
            tower_1 = (_e2006 + (((smoothstep(0.48f, 0.79f, _e2009) * smoothstep(-98f, -63f, _e2015)) * (1f - smoothstep(-19f, 19f, _e2022))) * 0.65f));
            let _e2029 = tower_1;
            let _e2032 = pockets;
            let _e2035 = downdraft;
            let _e2038 = waterDeck;
            tower_1 = (mix(_e2029, (0.69f + (0.57f * _e2032)), _e2035) + (0.74f * _e2038));
            let _e2041 = mass;
            let _e2046 = sat(((_e2041 - 0.484f) * 8.5f));
            let _e2047 = tower_1;
            let _e2051 = vapor;
            particle = ((_e2046 * _e2047) * (1f - (0.54f * _e2051)));
            let _e2061 = h_6;
            let _e2067 = downdraft;
            let _e2071 = abyss;
            let _e2077 = h_6;
            fog = ((((0.004f + (0.013f * smoothstep(-26f, 36f, -(_e2061)))) + (0.019f * _e2067)) + (0.111f * _e2071)) * (1f - smoothstep(21f, 43f, _e2077)));
            let _e2082 = stepKm;
            let _e2084 = particle;
            let _e2086 = fog;
            let _e2088 = mass;
            tau = (_e2082 * ((0.249f * _e2084) + (_e2086 * (0.27f + _e2088))));
            let _e2094 = tau;
            if (_e2094 < 0.001f) {
                continue;
            }
            let _e2097 = coord_1;
            let _e2098 = skyLight;
            let _e2102 = noise3_((_e2097 + (_e2098 * 0.106f)));
            shade_2 = _e2102;
            let _e2104 = cu_1;
            let _e2105 = sunStep;
            let _e2107 = mainMip;
            let _e2108 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e2104 + _e2105), _e2107);
            ahead_1 = _e2108.xy;
            let _e2111 = detail_1;
            if _e2111 {
                let _e2112 = cu_1;
                let _e2113 = sunStep;
                let _e2117 = mainMip;
                let _e2120 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e2112 + (_e2113 * 2.79f)), max(_e2117, 1f));
                local_49 = _e2120.x;
            } else {
                let _e2122 = ahead_1;
                local_49 = _e2122.x;
            }
            let _e2125 = local_49;
            extinction = _e2125;
            let _e2129 = ahead_1;
            let _e2133 = extinction;
            let _e2142 = tower_1;
            softShadow = exp(((-(max(0f, (((0.77f * _e2129.x) + (0.23f * _e2133)) - 0.27f))) * 2.46f) * _e2142));
            let _e2148 = cells_1;
            let _e2149 = shade_2;
            let _e2154 = wisps;
            let _e2160 = foam;
            let _e2166 = scud;
            let _e2170 = lobes;
            let _e2172 = ahead_1;
            let _e2178 = lobes;
            let _e2180 = ahead_1;
            let _e2186 = h_6;
            let _e2187 = top_1;
            let _e2192 = wall;
            let _e2195 = sat(((((((((0.49f + (1.25f * (_e2148 - _e2149))) + (0.38f * (_e2154 - 0.5f))) + (0.19f * (_e2160 - 0.5f))) + (0.71f * _e2166)) + (1.19f * (_e2170.x - _e2172.x))) + (0.41f * (_e2178.y - _e2180.y))) + (0.022f * (_e2186 - _e2187))) + (0.85f * _e2192)));
            lit = _e2195;
            let _e2197 = nativeWeight;
            let _e2200 = particle;
            if ((_e2197 > 0.008f) && (_e2200 > 0.008f)) {
                {
                    let _e2204 = nativeCoord;
                    let _e2206 = sunStep;
                    let _e2209 = nativeMip;
                    let _e2212 = textureSampleLevel(pv_nativeCloudVolume_texture, pv_nativeCloudVolume_sampler, (_e2204 + (1.5f * _e2206)), (_e2209 + 0.25f));
                    sunward_1 = _e2212;
                    let _e2215 = billows;
                    let _e2217 = sunward_1;
                    let _e2222 = billows;
                    let _e2224 = sunward_1;
                    relief_2 = ((0.81f * (_e2215.x - _e2217.x)) - (0.42f * (_e2222.y - _e2224.y)));
                    let _e2230 = softShadow;
                    let _e2233 = nativeWeight;
                    let _e2238 = sunward_1;
                    let _e2242 = sunward_1;
                    softShadow = (_e2230 * (1f - ((0.42f * _e2233) * smoothstep(0.49f, 0.85f, ((0.68f * _e2238.x) + (0.32f * _e2242.w))))));
                    let _e2250 = lit;
                    let _e2251 = nativeWeight;
                    let _e2252 = relief_2;
                    let _e2254 = billows;
                    let _e2262 = sat((_e2250 + (_e2251 * (_e2252 + (0.24f * (_e2254.z - 0.5f))))));
                    lit = _e2262;
                }
            }
            let _e2263 = highIce;
            let _e2264 = middle_1;
            let _e2265 = mid_2;
            let _e2266 = sat(_e2265);
            particles = mix(_e2263, _e2264, vec3(_e2266));
            let _e2270 = particles;
            let _e2275 = cirrus_1;
            particles = (_e2270 + (vec3<f32>(0.141f, 0.136f, 0.096f) * _e2275));
            let _e2278 = particles;
            let _e2279 = lower;
            let _e2280 = lowCloud;
            let _e2281 = downdraft;
            let _e2283 = sat((_e2280 + _e2281));
            particles = mix(_e2278, _e2279, vec3(_e2283));
            let _e2286 = particles;
            let _e2292 = waterDeck;
            particles = mix(_e2286, vec3<f32>(0.445f, 0.647f, 0.765f), vec3((0.73f * _e2292)));
            let _e2299 = lit;
            let _e2303 = forwardScatter;
            let _e2306 = softShadow;
            let _e2310 = lit;
            let _e2316 = cells_1;
            scatter_1 = (((0.105f + (((0.29f + (0.7f * _e2299)) + (0.224f * _e2303)) * _e2306)) + (0.23f * _e2310)) + (0.082f * smoothstep(0.15f, 0.8f, _e2316)));
            let _e2321 = particles;
            let _e2322 = scatter_1;
            let _e2325 = scud;
            let _e2337 = lit;
            particles = (_e2321 * ((_e2322 * (1f + (0.47f * _e2325))) * mix(vec3<f32>(0.601f, 0.713f, 0.84f), vec3(1f), vec3(smoothstep(0.08f, 0.75f, _e2337)))));
            let _e2343 = particles;
            let _e2344 = highIce;
            let _e2347 = particle;
            let _e2353 = lit;
            particles = (_e2343 + (((_e2344 * 0.19f) * exp((-(_e2347) * 3.4f))) * _e2353));
            let _e2356 = detail_1;
            let _e2357 = particle;
            let _e2361 = depth_1;
            if ((_e2356 && (_e2357 > 0.02f)) && (_e2361 < 0.9f)) {
                {
                    let _e2365 = cu_1;
                    let _e2369 = foam;
                    let _e2372 = lobes;
                    let _e2375 = simTime;
                    filament = ((_e2365 * 8f) + vec3<f32>((0.007f * _e2369), (0.043f * _e2372.y), (_e2375 * 0.00093f)));
                    let _e2381 = filament;
                    let _e2382 = foamMip;
                    let _e2385 = len;
                    let _e2390 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, _e2381, max(_e2382, (smoothstep(92f, 244f, _e2385) * 1.95f)));
                    rim_4 = _e2390.xy;
                    let _e2393 = particles;
                    let _e2396 = rim_4;
                    let _e2403 = rim_4;
                    particles = (_e2393 * ((1f + (0.62f * (_e2396.x - 0.5f))) + (0.31f * (_e2403.y - 0.5f))));
                    let _e2410 = tau;
                    let _e2413 = rim_4;
                    tau = (_e2410 * (0.57f + (0.86f * _e2413.y)));
                }
            }
            let _e2420 = h_6;
            sunlightAtHeight = exp((-(max(0f, (6f - _e2420))) * 0.0196f));
            let _e2430 = day_1;
            let _e2433 = sunlightAtHeight;
            direct_1 = ((0.092f + (0.915f * _e2430)) * _e2433);
            let _e2438 = day_1;
            let _e2442 = sunlightAtHeight;
            let _e2447 = abyss;
            scatteredLight = (((0.092f + (0.147f * _e2438)) * (1f - _e2442)) * (1f - (0.72f * _e2447)));
            let _e2452 = haze_1;
            let _e2455 = particles;
            let _e2456 = particle;
            let _e2459 = sat((_e2456 * 5f));
            let _e2462 = direct_1;
            let _e2463 = scatteredLight;
            source = (mix((_e2452 * 0.67f), _e2455, vec3(_e2459)) * (_e2462 + _e2463));
            let _e2467 = source;
            let _e2470 = wall;
            source = (_e2467 * (1f + (0.52f * _e2470)));
            let _e2475 = scud;
            let _e2478 = foam;
            let _e2484 = lit;
            let _e2490 = particle;
            let _e2491 = sat(_e2490);
            cavity = ((((0.93f * _e2475) + (0.55f * (_e2478 - 0.5f))) + (0.64f * (_e2484 - 0.5f))) - (0.38f * _e2491));
            let _e2495 = source;
            let _e2496 = emitted;
            let _e2502 = cavity;
            source = (_e2495 + (_e2496 * (0.19f + (1.18f * smoothstep(-0.53f, 0.274f, _e2502)))));
            let _e2508 = deep_2;
            let _e2511 = day_1;
            let _e2516 = bars_2;
            localFill = max(_e2508, ((0.48f * (1f - _e2511)) * smoothstep(0.04f, 0.55f, _e2516)));
            let _e2521 = localFill;
            let _e2524 = heat_1;
            let _e2528 = lampCone;
            let _e2530 = len;
            let _e2534 = abyss;
            lampGlow = (((_e2521 * (1f - (0.835f * _e2524))) * _e2528) * exp((-(_e2530) * (0.101f + (0.071f * _e2534)))));
            let _e2541 = source;
            let _e2546 = lampGlow;
            let _e2550 = lit;
            let _e2554 = scud;
            let _e2560 = particle;
            let _e2561 = sat(_e2560);
            let _e2567 = waterDeck;
            source = (_e2541 + ((((vec3<f32>(0.136f, 0.194f, 0.277f) * _e2546) * ((0.445f + (0.942f * _e2550)) + (0.87f * _e2554))) * (0.68f + (0.69f * _e2561))) * (1f + (0.53f * _e2567))));
            let _e2575 = scud;
            let _e2577 = lobes;
            let _e2584 = foam;
            curl_3 = smoothstep(-0.28f, 0.25f, ((_e2575 + (0.37f * (_e2577.y - 0.5f))) + (0.23f * (_e2584 - 0.5f))));
            let _e2591 = source;
            let _e2594 = deep_2;
            let _e2598 = curl_3;
            let _e2605 = len;
            source = (_e2591 * (1f + (((0.53f + (_e2594 * 0.45f)) * (_e2598 - 0.5f)) * (1f - smoothstep(5f, 18f, _e2605)))));
            let _e2611 = source;
            let _e2612 = sky;
            let _e2614 = len;
            source = mix(_e2611, _e2612, vec3((1f - exp((-(_e2614) * 0.00268f)))));
            let _e2622 = flash;
            if (_e2622 > 0.001f) {
                {
                    let _e2625 = bolt;
                    let _e2627 = len;
                    let _e2628 = bolt;
                    let _e2632 = bolt;
                    let _e2638 = sq(((_e2627 - _e2628.z) / (9f + (_e2632.z * 0.65f))));
                    glow_1 = (_e2625.y * exp(-(_e2638)));
                    let _e2643 = source;
                    let _e2644 = cold;
                    let _e2645 = flash;
                    let _e2648 = glow_1;
                    let _e2655 = lit;
                    let _e2659 = mass;
                    let _e2663 = scud;
                    source = (_e2643 + (((_e2644 * _e2645) * (0.061f + (_e2648 * 1.08f))) * (((0.22f + (0.89f * _e2655)) + (0.31f * _e2659)) + (0.46f * _e2663))));
                }
            }
            let _e2669 = depth_1;
            let _e2672 = tau;
            weight_2 = ((1f - _e2669) * (1f - exp(-(_e2672))));
            let _e2678 = depth_1;
            let _e2679 = weight_2;
            depth_1 = (_e2678 + _e2679);
            let _e2681 = scattered;
            let _e2682 = weight_2;
            let _e2683 = source;
            scattered = (_e2681 + (_e2682 * _e2683));
            let _e2686 = len;
            let _e2687 = strikeDepth_1;
            if (_e2686 < _e2687) {
                let _e2689 = depth_1;
                obscured = _e2689;
            }
        }
        continuing {
            let _e1303 = i_4;
            i_4 = (_e1303 + 1i);
        }
    }
    let _e2690 = sky;
    let _e2692 = depth_1;
    let _e2695 = scattered;
    let _e2697 = columnResponse(((_e2690 * (1f - _e2692)) + _e2695));
    result = _e2697;
    let _e2699 = flash;
    if (_e2699 > 0.001f) {
        {
            let _e2704 = obscured;
            through = pow(max(0f, (1f - _e2704)), 0.416f);
            let _e2710 = result;
            let _e2711 = flash;
            let _e2716 = bolt;
            let _e2719 = through;
            let _e2721 = cold;
            let _e2724 = bolt;
            let _e2727 = through;
            result = (_e2710 + (_e2711 * (((vec3<f32>(0.862f, 0.926f, 1f) * _e2716.x) * _e2719) + (_e2721 * (0.029f + ((0.153f * _e2724.y) * _e2727))))));
        }
    }
    let _e2734 = distant_1;
    let _e2735 = result;
    let _e2736 = sky;
    let _e2737 = columnResponse(_e2736);
    let _e2740 = start;
    let _e2744 = entry;
    return mix(_e2734, mix(_e2735, _e2737, vec3(smoothstep(351f, 604f, _e2740))), vec3(_e2744));
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var dir_8: vec3<f32>;
    var q_11: f32;
    var a_23: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit_2: bool;
    var gas: bool = true;
    var stretch_2: f32;
    var local_50: f32;
    var depth_2: f32;
    var local_51: f32;
    var top_2: f32;
    var inside: bool;
    var local_52: f32;
    var closest_2: f32;
    var limbHeight: f32;
    var local_53: f32;
    var dist_10: f32;
    var local_54: vec3<f32>;
    var p_46: vec3<f32>;
    var n_10: vec3<f32>;
    var mu_12: f32;
    var shadowPoint: vec3<f32>;
    var uv_40: vec2<f32>;
    var col_3: vec3<f32> = vec3(0f);
    var alpha_1: f32 = 1f;
    var gasDepth: f32;
    var sun_2: f32;
    var grazing: f32;
    var blue: vec3<f32>;
    var twilight_1: f32;
    var local_55: vec3<f32>;
    var local_56: f32;
    var t_14: f32;
    var day_2: f32;
    var extinction_1: f32;
    var veiled: f32;

    let _e151 = vRay_1;
    clipStars(normalize(_e151));
    let _e153 = vRay_1;
    let _e155 = modelSpace(normalize(_e153));
    rd_2 = _e155;
    let _e157 = rd_2;
    let _e159 = flatten;
    dir_8 = (_e157 * vec3<f32>(1f, _e159, 1f));
    let _e164 = eye_3;
    let _e165 = dir_8;
    q_11 = dot(_e164, _e165);
    let _e168 = dir_8;
    let _e169 = dir_8;
    a_23 = dot(_e168, _e169);
    let _e175 = q_11;
    let _e176 = q_11;
    let _e178 = a_23;
    let _e179 = c_3;
    disc_1 = ((_e175 * _e176) - (_e178 * _e179));
    let _e183 = c_3;
    if (_e183 > 1f) {
        {
            let _e186 = moment;
            let _e187 = vScreen_1;
            let _e193 = vRay_1;
            angular = ((_e186 * vec3<f32>(_e187.x, _e187.y, 1f)) / vec3(length(_e193)));
            let _e197 = a_23;
            let _e198 = angular;
            let _e199 = angular;
            disc_1 = (_e197 - dot(_e198, _e199));
        }
    }
    let _e202 = disc_1;
    let _e205 = q_11;
    let _e209 = c_3;
    hit_2 = (((_e202 >= 0f) && (_e205 < 0f)) && (_e209 >= 0f));
    let _e231 = giantScale;
    stretch_2 = max(0.1f, _e231);
    if false {
        local_50 = 8500f;
    } else {
        let _e239 = stretch_2;
        local_50 = (26400f * _e239);
    }
    let _e242 = local_50;
    depth_2 = _e242;
    if false {
        local_51 = 106000f;
    } else {
        let _e249 = stretch_2;
        local_51 = (365000f * _e249);
    }
    let _e252 = local_51;
    top_2 = _e252;
    let _e254 = gas;
    let _e255 = altitude;
    let _e256 = top_2;
    inside = (_e254 && (_e255 < _e256));
    let _e260 = hit_2;
    let _e262 = gas;
    if (!(_e260) && !(_e262)) {
        discard;
    }
    let _e266 = q_11;
    if (_e266 < 0f) {
        let _e270 = disc_1;
        let _e271 = a_23;
        local_52 = (1f - (_e270 / _e271));
    } else {
        let _e274 = c_3;
        local_52 = (_e274 + 1f);
    }
    let _e278 = local_52;
    closest_2 = sqrt(max(0f, _e278));
    let _e283 = closest_2;
    let _e286 = radius;
    limbHeight = max(0f, ((_e283 - 1f) * _e286));
    let _e290 = hit_2;
    let _e292 = limbHeight;
    let _e293 = top_2;
    if (!(_e290) && (_e292 > _e293)) {
        {
            discard;
        }
    }
    let _e296 = hit_2;
    if _e296 {
        let _e297 = c_3;
        let _e298 = q_11;
        let _e301 = disc_1;
        local_53 = (_e297 / (-(_e298) + sqrt(max(0f, _e301))));
    } else {
        let _e307 = q_11;
        let _e309 = a_23;
        local_53 = max(0f, (-(_e307) / _e309));
    }
    let _e313 = local_53;
    dist_10 = _e313;
    let _e315 = c_3;
    let _e318 = q_11;
    if ((_e315 > 1f) && (_e318 < 0f)) {
        let _e322 = dir_8;
        let _e323 = angular;
        let _e326 = disc_1;
        let _e329 = dir_8;
        let _e332 = a_23;
        local_54 = ((cross(_e322, _e323) - (sqrt(max(0f, _e326)) * _e329)) / vec3(_e332));
    } else {
        let _e335 = eye_3;
        let _e336 = dist_10;
        let _e337 = dir_8;
        local_54 = (_e335 + (_e336 * _e337));
    }
    let _e341 = local_54;
    p_46 = _e341;
    let _e343 = c_3;
    if (_e343 < 0f) {
        let _e346 = eye_3;
        p_46 = _e346;
    }
    let _e347 = p_46;
    let _e349 = flatten;
    n_10 = normalize((_e347 * vec3<f32>(1f, _e349, 1f)));
    let _e355 = n_10;
    let _e356 = light;
    mu_12 = dot(_e355, _e356);
    let _e359 = p_46;
    shadowPoint = _e359;
    let _e361 = eye_3;
    let _e362 = p_46;
    let _e365 = altitude;
    let _e366 = stretch_2;
    shadowPoint = mix(_e361, _e362, vec3(smoothstep(9000f, 105000f, (_e365 / _e366))));
    let _e372 = shadowPoint;
    let _e374 = flatten;
    shadowPoint.y = (_e372.y / _e374);
    let _e376 = shadowPoint;
    let _e377 = illumination(_e376);
    sunlit = _e377;
    let _e378 = p_46;
    let _e380 = uvmap(normalize(_e378));
    uv_40 = _e380;
    let _e387 = hit_2;
    if _e387 {
        {
            if false {
                let _e391 = rd_2;
                let _e392 = p_46;
                let _e393 = n_10;
                let _e394 = uv_40;
                let _e395 = dist_10;
                let _e396 = mu_12;
                let _e397 = earth(_e391, _e392, _e393, _e394, _e395, _e396);
                col_3 = _e397;
            } else {
                if true {
                    let _e401 = rd_2;
                    let _e402 = p_46;
                    let _e403 = n_10;
                    let _e404 = uv_40;
                    let _e405 = dist_10;
                    let _e406 = mu_12;
                    let _e407 = jupiter(_e401, _e402, _e403, _e404, _e405, _e406);
                    col_3 = _e407;
                } else {
                    let _e408 = rd_2;
                    let _e409 = n_10;
                    let _e410 = uv_40;
                    let _e411 = dist_10;
                    let _e412 = mu_12;
                    let _e413 = rock(_e408, _e409, _e410, _e411, _e412);
                    col_3 = _e413;
                }
            }
        }
    } else {
        {
            let _e414 = limbHeight;
            let _e415 = depth_2;
            gasDepth = (_e414 / _e415);
            let _e421 = mu_12;
            let _e423 = sunlit;
            sun_2 = (smoothstep(-0.23f, 0.14f, _e421) * _e423);
            let _e429 = gasDepth;
            grazing = (1f - exp((-5.4f * exp((-(_e429) * 0.83f)))));
            let _e446 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e446) * 0.34f))));
            let _e454 = blue;
            let _e459 = gasDepth;
            blue = (_e454 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e459) * 0.84f))));
            let _e469 = mu_12;
            twilight_1 = (1f - smoothstep(0.035f, 0.22f, abs((_e469 + 0.086f))));
            let _e476 = blue;
            let _e481 = twilight_1;
            let _e483 = gasDepth;
            blue = (_e476 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e481) * exp((-(_e483) * 0.48f))));
            if true {
                let _e493 = gasRim();
                let _e496 = gasDepth;
                local_55 = (_e493 * (0.43f + (0.58f * exp((-(_e496) * 0.82f)))));
            } else {
                let _e504 = blue;
                local_55 = _e504;
            }
            let _e506 = local_55;
            let _e509 = sun_2;
            col_3 = (_e506 * (0.072f + (0.92f * _e509)));
            if false {
                let _e524 = gasDepth;
                let _e533 = sun_2;
                col_3 = (mix(vec3<f32>(0.23f, 0.72f, 0.92f), vec3<f32>(0.99f, 0.74f, 0.34f), vec3(exp((-(_e524) * 0.88f)))) * (0.2f + (0.8f * _e533)));
            }
            let _e537 = grazing;
            let _e540 = sun_2;
            alpha_1 = (_e537 * (0.5f + (0.5f * _e540)));
            let _e544 = q_11;
            if (_e544 > 0f) {
                let _e547 = alpha_1;
                let _e550 = top_2;
                let _e551 = altitude;
                alpha_1 = (_e547 * (1f - smoothstep(0f, _e550, _e551)));
            }
        }
    }
    let _e555 = inside;
    if _e555 {
        {
            if false {
                let _e562 = altitude;
                local_56 = (1f - smoothstep(20000f, 98000f, _e562));
            } else {
                let _e568 = altitude;
                let _e569 = stretch_2;
                local_56 = (1f - smoothstep(28000f, 170000f, (_e568 / _e569)));
            }
            let _e574 = local_56;
            t_14 = _e574;
            let _e576 = hit_2;
            if !(_e576) {
                let _e578 = alpha_1;
                let _e580 = t_14;
                alpha_1 = mix(_e578, 1f, _e580);
            }
            let _e582 = t_14;
            let _e585 = altitude;
            if ((_e582 > 0.001f) || (_e585 < 60000f)) {
                let _e589 = rd_2;
                let _e590 = col_3;
                let _e591 = hit_2;
                let _e592 = dist_10;
                let _e593 = giantSky(_e589, _e590, _e591, _e592);
                col_3 = _e593;
            }
            let _e594 = hit_2;
            let _e596 = altitude;
            if (!(_e594) && (_e596 > 0f)) {
                {
                    let _e600 = sunlit;
                    let _e604 = eye_3;
                    let _e606 = light;
                    day_2 = (_e600 * smoothstep(-0.21f, 0.18f, dot(normalize(_e604), _e606)));
                    let _e613 = day_2;
                    let _e619 = altitude;
                    let _e620 = stretch_2;
                    extinction_1 = ((0.66f + (0.31f * _e613)) * (1f - smoothstep(122000f, 290000f, (_e619 / _e620))));
                    let _e626 = alpha_1;
                    let _e628 = extinction_1;
                    veiled = mix(_e626, 1f, _e628);
                    let _e631 = col_3;
                    let _e632 = alpha_1;
                    let _e634 = veiled;
                    col_3 = (_e631 * (_e632 / max(0.00001f, _e634)));
                    let _e638 = veiled;
                    alpha_1 = _e638;
                }
            }
        }
    }
    let _e639 = col_3;
    let _e640 = exposure;
    col_3 = (_e639 * _e640);
    let _e642 = col_3;
    let _e643 = pv_fragCoord;
    let _e645 = hash(_e643.xy);
    col_3 = (_e642 + vec3(((_e645 - 0.5f) / 256f)));
    let _e652 = col_3;
    let _e657 = clamp(_e652, vec3(0f), vec3(1f));
    let _e658 = alpha_1;
    pv_fragColor = vec4<f32>(_e657.x, _e657.y, _e657.z, _e658);
    return;
}

fn main_1() {
    let _e151 = pv_uniforms;
    foregroundA = _e151.pv_foregroundA;
    let _e153 = pv_uniforms;
    foregroundB = _e153.pv_foregroundB;
    let _e155 = pv_uniforms;
    tileOrigin = _e155.pv_tileOrigin;
    let _e157 = pv_uniforms;
    tileWeight = _e157.pv_tileWeight;
    let _e159 = pv_uniforms;
    tileBody = _e159.pv_tileBody;
    let _e161 = pv_uniforms;
    eye_3 = _e161.pv_eye;
    let _e163 = pv_uniforms;
    moment = _e163.pv_moment;
    let _e165 = pv_uniforms;
    light = _e165.pv_light;
    let _e167 = pv_uniforms;
    axisX = _e167.pv_axisX;
    let _e169 = pv_uniforms;
    axisY = _e169.pv_axisY;
    let _e171 = pv_uniforms;
    axisZ = _e171.pv_axisZ;
    let _e173 = pv_uniforms;
    tint = _e173.pv_tint;
    let _e175 = pv_uniforms;
    time = _e175.pv_time;
    let _e177 = pv_uniforms;
    simTime = _e177.pv_simTime;
    let _e179 = pv_uniforms;
    radius = _e179.pv_radius;
    let _e181 = pv_uniforms;
    flatten = _e181.pv_flatten;
    let _e183 = pv_uniforms;
    c_3 = _e183.pv_c;
    let _e185 = pv_uniforms;
    altitude = _e185.pv_altitude;
    let _e187 = pv_uniforms;
    shadowCount = _e187.pv_shadowCount;
    let _e189 = pv_uniforms;
    shadowSource = _e189.pv_shadowSource;
    let _e191 = pv_uniforms;
    shadowSun = _e191.pv_shadowSun;
    let _e193 = pv_uniforms;
    shadowPartner = _e193.pv_shadowPartner;
    let _e200 = pv_uniforms.pv_casters[0];
    casters[0i] = _e200;
    let _e206 = pv_uniforms.pv_casters[1];
    casters[1i] = _e206;
    let _e212 = pv_uniforms.pv_casters[2];
    casters[2i] = _e212;
    let _e218 = pv_uniforms.pv_casters[3];
    casters[3i] = _e218;
    let _e224 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e224;
    let _e230 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e230;
    let _e236 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e236;
    let _e242 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e242;
    let _e243 = pv_uniforms;
    exposure = _e243.pv_exposure;
    let _e245 = pv_uniforms;
    pressure = _e245.pv_pressure;
    let _e247 = pv_uniforms;
    artificial = _e247.pv_artificial;
    let _e249 = pv_uniforms;
    detail_1 = (_e249.pv_detail != 0u);
    let _e253 = pv_uniforms;
    weatherTime = _e253.pv_weatherTime;
    let _e255 = pv_uniforms;
    giantScale = _e255.pv_giantScale;
    let _e257 = pv_uniforms;
    mwStorm = _e257.pv_mwStorm;
    let _e259 = pv_uniforms;
    giantType = _e259.pv_giantType;
    let _e261 = pv_uniforms;
    storm = _e261.pv_storm;
    let _e263 = pv_uniforms;
    airTemperature = _e263.pv_airTemperature;
    let _e265 = pv_uniforms;
    windPhase = _e265.pv_windPhase;
    let _e267 = pv_uniforms;
    airSweep = _e267.pv_airSweep;
    let _e269 = pv_uniforms;
    gpuViewportSize = _e269.pv_gpuViewportSize;
    let _e272 = gl_FragCoord_1;
    let _e274 = gpuViewportSize;
    let _e276 = gl_FragCoord_1;
    let _e279 = gl_FragCoord_1;
    let _e280 = _e279.zw;
    pv_fragCoord = vec4<f32>(_e272.x, (_e274.y - _e276.y), _e280.x, _e280.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e224 = pv_fragColor;
    return FragmentOutput(_e224);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`storm`,type:`float`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`float`},{name:`airTemperature`,type:`float`,count:1,array:!1,offset:536,stride:4,columns:1,rows:1,kind:`float`},{name:`windPhase`,type:`float`,count:1,array:!1,offset:540,stride:4,columns:1,rows:1,kind:`float`},{name:`airSweep`,type:`float`,count:1,array:!1,offset:544,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:552,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:560,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`weather`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ocean`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`heightTex`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`droplets`,type:`sampler3D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`rayOffsets`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeCloudVolume`,type:`sampler3D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`localTile`,type:`sampler2D`,textureBinding:17,samplerBinding:18,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:19,samplerBinding:20,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};