var e={label:`distant`,vertex:`struct PeriluneUniforms {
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
    pv_body: i32,
    pv_detail: u32,
    pv_weatherTime: f32,
    pv_giantScale: f32,
    pv_mwStorm: vec4<f32>,
    pv_secondLight: vec3<f32>,
    pv_suns: vec2<f32>,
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

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e136 = value_1;
    let _e137 = dpdy(_e136);
    return -(_e137);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e136 = value_3;
    let _e137 = dpdy(_e136);
    return -(_e137);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e136 = value_5;
    let _e137 = dpdy(_e136);
    return -(_e137);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e136 = value_7;
    let _e137 = dpdy(_e136);
    return -(_e137);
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
    let _e143 = r_1;
    let _e144 = r_1;
    let _e146 = along_1;
    let _e147 = along_1;
    closest = sqrt(max(0f, ((_e143 * _e144) - (_e146 * _e147))));
    let _e155 = along_1;
    q = (abs(_e155) * 20.2202f);
    let _e160 = along_1;
    if (_e160 >= 0f) {
        {
            let _e163 = unit;
            let _e165 = r_1;
            let _e170 = invH;
            let _e175 = q;
            let _e178 = q;
            let _e181 = q;
            let _e190 = along_1;
            let _e191 = along_1;
            let _e193 = r_1;
            let _e194 = r_1;
            return (((_e163 * exp((-(max(0f, (_e165 - 1f))) * _e170))) / (1f + (_e175 * (1.12838f + ((0.64f * _e178) / (1f + _e181)))))) * sqrt(max(0f, (1f - ((_e190 * _e191) / (_e193 * _e194))))));
        }
    }
    let _e201 = closest;
    if (_e201 > 1.015f) {
        return 0f;
    }
    let _e206 = q;
    let _e209 = q;
    let _e211 = q;
    incoming = tanh(min(10f, (_e206 * (1.12838f + ((0.086f * _e209) * _e211)))));
    let _e218 = unit;
    let _e220 = incoming;
    let _e224 = closest;
    let _e229 = invH;
    return ((_e218 * (1f + _e220)) * exp((-(max(0f, (_e224 - 1f))) * _e229)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e138 = lamp_1;
    let _e142 = ray_1;
    let _e143 = lamp_1;
    let _e149 = ray_1;
    let _e150 = lamp_1;
    let _e154 = lamp_1;
    return (((_e138.w > 0f) && (dot(_e142, _e143.xyz) > 0f)) && (length(cross(_e149, _e150.xyz)) < _e154.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e136 = ray_3;
    let _e137 = foregroundA;
    let _e138 = eclipsed(_e136, _e137);
    let _e139 = ray_3;
    let _e140 = foregroundB;
    let _e141 = eclipsed(_e139, _e140);
    if (_e138 || _e141) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e138 = a_1;
    return clamp(_e138, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e138 = a_3;
    let _e139 = a_3;
    return (_e138 * _e139);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e138 = x_1;
    x_1 = clamp(_e138, -1f, 1f);
    let _e143 = x_1;
    let _e145 = x_1;
    let _e148 = x_1;
    let _e149 = x_1;
    return (acos(_e143) - (_e145 * sqrt(max(0f, (1f - (_e148 * _e149))))));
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
    let _e142 = d_1;
    let _e143 = r_3;
    let _e144 = s_1;
    if (_e142 >= (_e143 + _e144)) {
        return 1f;
    }
    let _e148 = d_1;
    let _e149 = r_3;
    let _e150 = s_1;
    if (_e148 <= abs((_e149 - _e150))) {
        let _e154 = r_3;
        let _e155 = s_1;
        if (_e154 >= _e155) {
            local = 0f;
        } else {
            let _e159 = r_3;
            let _e160 = s_1;
            let _e162 = sq((_e159 / _e160));
            local = (1f - _e162);
        }
        let _e165 = local;
        return _e165;
    }
    let _e166 = d_1;
    let _e167 = d_1;
    let _e169 = r_3;
    let _e170 = s_1;
    let _e172 = r_3;
    let _e173 = s_1;
    let _e178 = d_1;
    x_2 = (((_e166 * _e167) + ((_e169 - _e170) * (_e172 + _e173))) / (2f * _e178));
    let _e183 = x_2;
    let _e184 = r_3;
    let _e186 = capArea((_e183 / _e184));
    let _e187 = r_3;
    let _e188 = s_1;
    let _e190 = sq((_e187 / _e188));
    let _e192 = d_1;
    let _e193 = x_2;
    let _e195 = s_1;
    let _e197 = capArea(((_e192 - _e193) / _e195));
    let _e201 = sat((1f - (((_e186 * _e190) + _e197) / PI)));
    return _e201;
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
    let _e138 = shadowCount;
    if (_e138 == 0i) {
        return 1f;
    }
    loop {
        let _e148 = i;
        if !((_e148 < 4i)) {
            break;
        }
        {
            let _e155 = i;
            let _e156 = shadowCount;
            if (_e155 >= _e156) {
                break;
            }
            let _e158 = i;
            let _e160 = shadowStretch[_e158];
            companion = (_e160.w > 0f);
            let _e165 = companion;
            if _e165 {
                let _e166 = shadowSource;
                local_1 = _e166.zw;
            } else {
                let _e168 = shadowSource;
                local_1 = _e168.xy;
            }
            let _e171 = local_1;
            size = _e171;
            let _e173 = companion;
            if _e173 {
                let _e174 = shadowPartner;
                local_2 = _e174;
            } else {
                let _e175 = shadowSun;
                local_2 = _e175.xyz;
            }
            let _e178 = local_2;
            let _e179 = size;
            let _e181 = point_1;
            ray_4 = (_e178 - (_e179.y * _e181));
            let _e185 = size;
            let _e187 = ray_4;
            let _e188 = ray_4;
            width = (_e185.x * inverseSqrt(dot(_e187, _e188)));
            let _e193 = i;
            let _e195 = casters[_e193];
            let _e197 = point_1;
            offset = (_e195.xyz - _e197);
            let _e200 = i;
            let _e202 = shadowStretch[_e200];
            stretch = _e202.xyz;
            let _e205 = offset;
            let _e206 = stretch;
            let _e207 = stretch;
            let _e208 = offset;
            offset = (_e205 + (_e206 * dot(_e207, _e208)));
            let _e212 = ray_4;
            let _e213 = stretch;
            let _e214 = stretch;
            let _e215 = ray_4;
            ray_4 = normalize((_e212 + (_e213 * dot(_e214, _e215))));
            let _e220 = offset;
            let _e221 = ray_4;
            z = dot(_e220, _e221);
            let _e224 = z;
            if (_e224 > 0f) {
                {
                    let _e227 = offset;
                    let _e228 = z;
                    let _e229 = ray_4;
                    let _e233 = i;
                    let _e235 = casters[_e233];
                    let _e238 = z;
                    let _e239 = width;
                    let _e242 = transmitted(length((_e227 - (_e228 * _e229))), _e235.w, max(0.0000001f, (_e238 * _e239)));
                    disk = _e242;
                    let _e244 = companion;
                    if _e244 {
                        let _e245 = secondary;
                        let _e246 = disk;
                        secondary = min(_e245, _e246);
                    } else {
                        let _e248 = visible;
                        let _e249 = disk;
                        visible = min(_e248, _e249);
                    }
                }
            }
        }
        continuing {
            let _e152 = i;
            i = (_e152 + 1i);
        }
    }
    let _e251 = visible;
    let _e252 = secondary;
    let _e253 = shadowSun;
    return mix(_e251, _e252, _e253.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e138 = p_1;
    p3_ = fract((vec3<f32>(_e138.xyx) * 0.1031f));
    let _e145 = p3_;
    let _e146 = p3_;
    let _e147 = p3_;
    p3_ = (_e145 + vec3(dot(_e146, (_e147.yzx + vec3(33.33f)))));
    let _e155 = p3_;
    let _e157 = p3_;
    let _e160 = p3_;
    return fract(((_e155.x + _e157.y) * _e160.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e138 = n_1;
    let _e140 = n_1;
    let _e148 = n_1;
    return vec2<f32>(((atan2(_e138.z, _e140.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e148.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e138 = v_1;
    let _e139 = axisX;
    let _e141 = v_1;
    let _e142 = axisY;
    let _e144 = v_1;
    let _e145 = axisZ;
    return vec3<f32>(dot(_e138, _e139), dot(_e141, _e142), dot(_e144, _e145));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e138 = uv_1;
    let _e140 = uv_1;
    return vec2<f32>(_e138.x, clamp(_e140.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e140 = uv_3;
    let _e141 = dpdx(_e140);
    a_4 = _e141;
    let _e143 = uv_3;
    let _e144 = pv_dFdy_1(_e143);
    b = _e144;
    let _e146 = a_4;
    if (abs(_e146.x) > 0.5f) {
        let _e152 = a_4;
        let _e154 = a_4;
        a_4.x = (_e152.x - sign(_e154.x));
    }
    let _e158 = b;
    if (abs(_e158.x) > 0.5f) {
        let _e164 = b;
        let _e166 = b;
        b.x = (_e164.x - sign(_e166.x));
    }
    let _e170 = uv_3;
    let _e171 = coord(_e170);
    let _e172 = a_4;
    let _e173 = b;
    let _e174 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e171, _e172, _e173);
    return _e174;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e142 = uv_5;
    let _e143 = readMap(pv_map_texture_1, pv_map_sampler_1, _e142);
    return _e143;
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
    let _e140 = p_3;
    let _e144 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e140 / vec2(256f)));
    return _e144.x;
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
    let _e151 = scale_3;
    let _e152 = gradient_5;
    let _e153 = noisePixels(_e151, _e152);
    pixels_2 = _e153;
    let _e156 = p_5;
    let _e157 = pixels_2;
    let _e158 = noise(_e156, _e157);
    n_2 = (0.5f * _e158);
    let _e161 = r_4;
    let _e162 = p_5;
    p_5 = (_e161 * _e162);
    let _e164 = pixels_2;
    pixels_2 = (_e164 * 2.09f);
    let _e167 = n_2;
    let _e169 = p_5;
    let _e170 = pixels_2;
    let _e171 = noise(_e169, _e170);
    n_2 = (_e167 + (0.25f * _e171));
    let _e174 = r_4;
    let _e175 = p_5;
    p_5 = (_e174 * _e175);
    let _e177 = pixels_2;
    pixels_2 = (_e177 * 2.09f);
    let _e180 = n_2;
    let _e182 = p_5;
    let _e183 = pixels_2;
    let _e184 = noise(_e182, _e183);
    n_2 = (_e180 + (0.14f * _e184));
    let _e187 = r_4;
    let _e188 = p_5;
    p_5 = (_e187 * _e188);
    let _e190 = pixels_2;
    pixels_2 = (_e190 * 2.09f);
    let _e193 = n_2;
    let _e195 = p_5;
    let _e196 = pixels_2;
    let _e197 = noise(_e195, _e196);
    n_2 = (_e193 + (0.075f * _e197));
    let _e200 = n_2;
    let _e202 = r_4;
    let _e203 = p_5;
    let _e205 = pixels_2;
    let _e208 = noise((_e202 * _e203), (_e205 * 2.09f));
    return (_e200 + (0.035f * _e208));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e138 = p_7;
    let _e146 = fbm(_e138, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e146;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e138 = p_9;
    f = fract(_e138);
    let _e141 = p_9;
    i_1 = floor(_e141);
    let _e144 = f;
    let _e145 = f;
    let _e149 = f;
    f = ((_e144 * _e145) * (vec3(3f) - (2f * _e149)));
    let _e154 = i_1;
    let _e156 = f;
    let _e162 = i_1;
    a_5 = ((_e154.xy + _e156.xy) + (vec2<f32>(37f, 17f) * _e162.z));
    let _e167 = a_5;
    let _e175 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e167 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e177 = a_5;
    let _e186 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e177 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e188 = f;
    return mix(_e175.x, _e186.x, _e188.z);
}

fn advectedWeather(uv_6: vec2<f32>) -> vec3<f32> {
    var uv_7: vec2<f32>;
    var field: vec4<f32>;

    uv_7 = uv_6;
    let _e140 = uv_7;
    let _e143 = uv_7;
    let _e150 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e140.x), clamp(_e143.y, 0f, 1f)), 0f);
    field = _e150;
    let _e153 = field;
    let _e159 = field;
    return (((2f * _e153.xyz) - vec3(1f)) * _e159.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e144 = density_1;
    let _e149 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e144) * (1f - smoothstep(0.76f, 1f, _e149)));
    let _e154 = density_1;
    let _e156 = tracer_1;
    let _e158 = edge;
    let _e161 = sat((_e154 + ((0.24f * _e156) * _e158)));
    return _e161;
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e140 = a_7;
    c = cos(_e140);
    let _e143 = a_7;
    s_2 = sin(_e143);
    let _e146 = c;
    let _e147 = s_2;
    let _e148 = s_2;
    let _e150 = c;
    return mat2x2<f32>(vec2<f32>(_e146, _e147), vec2<f32>(-(_e148), _e150));
}

fn stormOffset(uv_8: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_9 = uv_8;
    center_1 = center;
    axes_1 = axes;
    let _e144 = uv_9;
    let _e145 = center_1;
    p_10 = (_e144 - _e145);
    let _e149 = p_10;
    let _e151 = p_10;
    p_10.x = (_e149.x - round(_e151.x));
    let _e155 = p_10;
    let _e156 = axes_1;
    return (_e155 / _e156);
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
    let _e146 = uv_11;
    let _e147 = origin_1;
    let _e148 = axes_3;
    let _e149 = stormOffset(_e146, _e147, _e148);
    p_11 = _e149;
    let _e151 = p_11;
    r_5 = length(_e151);
    let _e154 = phase_1;
    let _e155 = turn(_e154);
    let _e156 = p_11;
    core = (_e155 * _e156);
    let _e159 = phase_1;
    let _e163 = phase_1;
    let _e166 = r_5;
    let _e174 = turn(((sin(_e159) * 0.31f) + (sin(((_e163 * 2f) + (_e166 * 7f))) * 0.076f)));
    let _e175 = p_11;
    rim = (_e174 * _e175);
    let _e178 = rim;
    let _e179 = core;
    let _e183 = r_5;
    diff = mix(_e178, _e179, vec2((1f - smoothstep(0.46f, 1.03f, _e183))));
    let _e189 = uv_11;
    let _e190 = diff;
    let _e191 = p_11;
    let _e193 = axes_3;
    let _e198 = r_5;
    let _e199 = r_5;
    return (_e189 + (((_e190 - _e191) * _e193) * (1f - smoothstep(0.24f, 1.15f, (_e198 * _e199)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e141 = t_1;
    a_8 = (fract((_e141 + 0.5f)) - 0.5f);
    let _e150 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e150));
    let _e153 = a_8;
    let _e154 = t_1;
    return vec2<f32>(_e153, (fract(_e154) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e143 = u_1;
    let _e149 = u_1;
    return vec2<f32>(cos((6.2831855f * _e143)), sin((6.2831855f * _e149)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e140 = lat_1;
    x_3 = abs(_e140);
    let _e146 = lat_1;
    west = (-9f - (5f * cos((_e146 * 13f))));
    let _e154 = x_3;
    let _e159 = sq(((_e154 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e159)));
    let _e166 = x_3;
    let _e171 = sq(((_e166 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e171)));
    let _e176 = west;
    let _e177 = east;
    let _e179 = polar;
    return ((_e176 + _e177) + _e179);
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
    let _e142 = uv_13;
    phi = (PI * (_e142.y - 0.5f));
    let _e148 = weatherTime;
    t_2 = (_e148 / dayLength);
    let _e152 = phi;
    cosLat = max(0.22f, cos(_e152));
    let _e156 = phi;
    let _e157 = earthJet(_e156);
    zonal = _e157;
    let _e159 = uv_13;
    let _e161 = parallelCircle(_e159.x);
    unit_1 = _e161;
    let _e163 = unit_1;
    let _e166 = phi;
    let _e169 = t_2;
    let _e175 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e163 * 0.024f) + vec2<f32>((_e166 * 0.093f), (_e169 * 0.002f))), 0f);
    eddy = (_e175.yz - vec2(0.5f));
    let _e181 = phi;
    let _e184 = unit_1;
    let _e189 = t_2;
    wave = sin((((_e181 * 16f) + (_e184.y * 4f)) + (_e189 * 0.81f)));
    let _e195 = zonal;
    let _e196 = eddy;
    let _e203 = cosLat;
    let _e206 = wave;
    let _e208 = eddy;
    wind = vec2<f32>((((_e195 + (_e196.x * 12f)) * 0.002156f) / _e203), (((0.57f * _e206) + _e208.y) * 0.019f));
    let _e215 = uv_13;
    let _e216 = wind;
    let _e217 = age_1;
    q_1 = (_e215 - (_e216 * _e217));
    let _e221 = q_1;
    let _e223 = t_2;
    let _e226 = phi;
    let _e233 = t_2;
    let _e236 = unit_1;
    q_1 = (_e221 + vec2<f32>((0.00067f * cos(((_e223 * 5.2f) + (_e226 * 14f)))), (0.0012f * sin(((_e233 * 4.6f) + (_e236.x * 13f))))));
    let _e245 = q_1;
    let _e252 = t_2;
    let _e256 = vortex(_e245, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e252) * 1.94f));
    q_1 = _e256;
    let _e257 = q_1;
    let _e264 = t_2;
    let _e268 = vortex(_e257, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e264) * 2.83f));
    q_1 = _e268;
    let _e269 = q_1;
    let _e276 = t_2;
    let _e279 = vortex(_e269, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e276 * 2.22f));
    q_1 = _e279;
    let _e280 = q_1;
    return _e280;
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
    let _e142 = uv_15;
    phi_1 = (PI * (_e142.y - 0.5f));
    let _e148 = uv_15;
    let _e150 = parallelCircle(_e148.x);
    unit_2 = _e150;
    let _e153 = phi_1;
    let _e156 = unit_2;
    let _e161 = unit_2;
    let _e165 = weatherTime;
    wave_1 = sin(((((21f * _e153) + (3.3f * _e156.y)) + (7.7f * _e161.x)) + (_e165 * 0.000035f)));
    let _e171 = phi_1;
    let _e172 = earthJet(_e171);
    jet = _e172;
    let _e174 = jet;
    let _e184 = jet;
    jump = ((clamp((_e174 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e184));
    let _e188 = uv_15;
    let _e189 = jet;
    let _e190 = jump;
    let _e195 = phi_1;
    let _e200 = wave_1;
    let _e203 = age_3;
    let _e207 = wave_1;
    return ((_e188 - (vec2<f32>((((_e189 + _e190) * 0.002156f) / max(0.24f, cos(_e195))), (0.009f * _e200)) * _e203)) + vec2<f32>((0.0038f * _e207), 0.0015f));
}

fn cycloneOffset(uv_16: vec2<f32>) -> vec3<f32> {
    var uv_17: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_17 = uv_16;
    let _e142 = uv_17;
    let _e146 = uv_17;
    let _e151 = uv_17;
    let _e156 = uv_17;
    if ((((_e142.x > 0.62f) && (_e146.x < 0.717f)) && (_e151.y > 0.54f)) && (_e156.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e164 = uv_17;
        let _e168 = uv_17;
        let _e173 = uv_17;
        let _e178 = uv_17;
        if ((((_e164.x > 0.31f) && (_e168.x < 0.391f)) && (_e173.y > 0.551f)) && (_e178.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e186 = uv_17;
            let _e190 = uv_17;
            let _e195 = uv_17;
            let _e200 = uv_17;
            if ((((_e186.x > 0.834f) && (_e190.x < 0.952f)) && (_e195.y > 0.532f)) && (_e200.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e208 = uv_17;
                let _e212 = uv_17;
                let _e217 = uv_17;
                let _e222 = uv_17;
                if ((((_e208.x > 0.68f) && (_e212.x < 0.78f)) && (_e217.y > 0.361f)) && (_e222.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e232 = weatherTime;
    t_3 = (_e232 / dayLength);
    let _e238 = t_3;
    let _e244 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e238))), (0.0032f * sin((1.58f * _e244))));
    let _e251 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e251.y - 0.5f)))), 20015f) / vec2(438f));
    let _e264 = uv_17;
    let _e265 = origin_2;
    let _e267 = movement;
    let _e269 = scale_4;
    let _e270 = (((_e264 - _e265) - _e267) * _e269);
    let _e271 = origin_2;
    if (_e271.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e279 = local_3;
    return vec3<f32>(_e270.x, _e270.y, _e279);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e143 = p_13;
    let _e151 = mip_1;
    let _e152 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e143 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e151);
    return (_e152.xy - vec2(0.5f));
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
    let _e143 = local_5;
    let _e145 = local_5;
    let _e147 = local_5;
    u_2 = vec2<f32>(_e143.x, (_e145.y * _e147.z));
    let _e152 = u_2;
    r_6 = length(_e152);
    let _e155 = r_6;
    if (_e155 > 1.16f) {
        return vec4(0f);
    }
    let _e160 = weatherTime;
    t_4 = (_e160 / dayLength);
    let _e163 = u_2;
    let _e165 = u_2;
    theta = atan2(_e163.y, (_e165.x + 0.0000001f));
    let _e173 = t_4;
    let _e176 = r_6;
    let _e182 = turn(((-5.4f * _e173) + (1.61f * log((_e176 + 0.056f)))));
    let _e183 = u_2;
    a_9 = (_e182 * _e183);
    let _e187 = t_4;
    let _e192 = weatherAge((_e187 / 0.016f), (&mixing));
    age_4 = (_e192 * 0.016f);
    let _e198 = r_6;
    let _e199 = r_6;
    spin = (73f / (1f + ((_e198 * _e199) * 69f)));
    let _e206 = age_4;
    let _e209 = spin;
    let _e211 = turn((-(_e206.x) * _e209));
    let _e212 = a_9;
    b_1 = (_e211 * _e212);
    let _e215 = age_4;
    let _e218 = spin;
    let _e220 = turn((-(_e215.y) * _e218));
    let _e221 = a_9;
    c_1 = (_e220 * _e221);
    let _e226 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e226) * 0.027f)));
    let _e233 = a_9;
    let _e236 = mip_2;
    let _e237 = cycloneTexture((_e233 * 6.4f), _e236);
    outer = _e237;
    let _e241 = t_4;
    let _e243 = turn((-3.9f * _e241));
    let _e244 = u_2;
    let _e248 = mip_2;
    let _e249 = cycloneTexture(((_e243 * _e244) * 9f), _e248);
    squall = _e249;
    let _e252 = b_1;
    let _e255 = outer;
    let _e258 = mip_2;
    let _e259 = cycloneTexture(((17f * _e252) + (0.91f * _e255)), _e258);
    let _e261 = c_1;
    let _e264 = outer;
    let _e267 = mip_2;
    let _e268 = cycloneTexture(((17f * _e261) + (0.91f * _e264)), _e267);
    let _e269 = mixing;
    tower = mix(_e259, _e268, vec2(_e269));
    let _e273 = b_1;
    let _e276 = tower;
    let _e280 = mip_2;
    let _e281 = cycloneTexture(((_e273 * 53f) + (_e276 * 2f)), _e280);
    let _e282 = c_1;
    let _e285 = tower;
    let _e289 = mip_2;
    let _e290 = cycloneTexture(((_e282 * 53f) + (_e285 * 2f)), _e289);
    let _e291 = mixing;
    lobe = mix(_e281, _e290, vec2(_e291));
    let _e296 = a_9;
    let _e299 = lobe;
    let _e303 = tower;
    let _e306 = mip_2;
    let _e309 = cycloneTexture((((142f * _e296) + (2.6f * _e299)) + (2.1f * _e303)), (_e306 + 0.07f));
    fine = _e309;
    let _e313 = footprintKm_1;
    if (_e313 < 6f) {
        {
            let _e317 = a_9;
            let _e320 = lobe;
            let _e324 = fine;
            let _e328 = footprintKm_1;
            let _e336 = cycloneTexture((((461f * _e317) + (1.79f * _e320)) + (1.35f * _e324)), clamp(log2((max(0.001f, _e328) * 0.89f)), 0f, 3f));
            cu = _e336;
            let _e338 = cu;
            let _e342 = cu;
            let _e350 = footprintKm_1;
            curl = (((_e338.x * 0.29f) + (_e342.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e350)));
            let _e354 = footprintKm_1;
            if (_e354 < 1.6f) {
                {
                    let _e358 = cu;
                    let _e361 = fine;
                    detailOffset = ((1.63f * _e358) + (1.17f * _e361));
                    let _e366 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e366) * 1.72f)), 0f, 2f);
                    let _e376 = b_1;
                    let _e378 = detailOffset;
                    let _e380 = tuftMip;
                    let _e381 = cycloneTexture(((1216f * _e376) + _e378), _e380);
                    let _e383 = c_1;
                    let _e385 = detailOffset;
                    let _e387 = tuftMip;
                    let _e388 = cycloneTexture(((1216f * _e383) + _e385), _e387);
                    let _e389 = mixing;
                    tuft = mix(_e381, _e388, vec2(_e389));
                    let _e393 = curl;
                    let _e394 = tuft;
                    let _e401 = footprintKm_1;
                    curl = (_e393 + ((_e394.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e401))));
                }
            }
        }
    }
    let _e407 = outer;
    let _e411 = tower;
    let _e416 = lobe;
    let _e421 = fine;
    billow = ((((0.54f * _e407.x) + (0.42f * _e411.y)) + (0.29f * _e416.x)) + (0.17f * _e421.x));
    let _e427 = tower;
    let _e431 = lobe;
    let _e436 = fine;
    cell = (((0.43f * _e427.x) + (0.43f * _e431.y)) + (0.28f * _e436.y));
    let _e441 = r_6;
    let _e444 = outer;
    let _e449 = tower;
    let _e454 = squall;
    let _e460 = lobe;
    stormRadius = ((_e441 * (((1f + (0.14f * _e444.y)) + (0.13f * _e449.x)) + (0.23f * _e454.x))) + (0.014f * _e460.x));
    let _e465 = theta;
    let _e467 = t_4;
    let _e471 = r_6;
    let _e478 = outer;
    let _e483 = tower;
    phase_2 = ((((_e465 - (5.4f * _e467)) + (1.91f * log((_e471 + 0.054f)))) + (0.69f * _e478.x)) + (0.25f * _e483.x));
    let _e489 = phase_2;
    let _e497 = phase_2;
    let _e500 = r_6;
    let _e508 = phase_2;
    bands = (((0.52f * sin(((_e489 * 3f) + 1.48f))) + (0.28f * sin(((_e497 * 5f) + (_e500 * 7f))))) + (0.18f * sin(((_e508 * 7f) + 0.4f))));
    let _e517 = bands;
    let _e520 = billow;
    let _e524 = squall;
    spiral = (((_e517 * 0.154f) + (_e520 * 0.63f)) + (_e524.y * 0.16f));
    let _e530 = stormRadius;
    let _e535 = sq(((_e530 - 0.084f) / 0.047f));
    eyewall = exp(-(_e535));
    let _e542 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e542)) * 0.53f);
    let _e549 = central;
    let _e551 = spiral;
    let _e554 = eyewall;
    let _e558 = curl;
    density_2 = ((((0.31f + _e549) + _e551) + (0.39f * _e554)) + (0.39f * _e558));
    let _e564 = density_2;
    let _e566 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e564 - (0.21f * _e566)));
    let _e573 = stormRadius;
    let _e576 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e573 + (0.21f * min(0.32f, (_e576 / cycloneKm)))));
    let _e586 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e586));
    let _e592 = cell;
    let _e596 = billow;
    let _e600 = eyewall;
    let _e604 = spiral;
    let _e607 = curl;
    let _e610 = squall;
    shade = ((((((0.37f + (0.47f * _e592)) + (0.29f * _e596)) + (0.075f * _e600)) + (0.11f * _e604)) + _e607) + (0.21f * _e610.x));
    let _e615 = weight;
    let _e616 = cloud;
    let _e617 = eye;
    let _e619 = shade;
    let _e620 = sat(_e619);
    let _e621 = eyewall;
    let _e622 = eye;
    return vec4<f32>(_e615, (_e616 * _e617), _e620, (_e621 * _e622));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32 = 5f;

    lat_3 = lat_2;
    let _e141 = lat_3;
    a_10 = abs(_e141);
    if false {
        {
            let _e148 = a_10;
            let _e151 = sq((_e148 / 0.164f));
            let _e156 = a_10;
            let _e161 = sq(((_e156 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e151))) + (48f * exp(-(_e161))));
            let _e169 = a_10;
            let _e174 = sq(((_e169 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e174)));
            let _e180 = a_10;
            let _e188 = lat_3;
            temperate = ((58f * sin(((_e180 * 35f) - 1.4f))) + (27f * sin(((_e188 * 63f) + 0.5f))));
            let _e197 = direct;
            let _e198 = west_1;
            let _e200 = temperate;
            let _e203 = a_10;
            return ((_e197 + _e198) + (_e200 * smoothstep(0.25f, 0.55f, _e203)));
        }
    }
    if false {
        let _e211 = a_10;
        let _e214 = sq((_e211 / 0.31f));
        let _e219 = lat_3;
        let _e226 = lat_3;
        return (((408f * exp(-(_e214))) + (73f * cos((_e219 * 26f)))) + (34f * sin((_e226 * 55f))));
    }
    if false {
        let _e240 = a_10;
        let _e246 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e240))) + (21f * sin((18f * _e246))));
    }
    if false {
        let _e259 = a_10;
        let _e265 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e259))) + (81f * sin((14f * _e265))));
    }
    if false {
        let _e274 = a_10;
        let _e277 = sq((_e274 / 0.61f));
        let _e283 = lat_3;
        return ((2850f * exp(-(_e277))) + (361f * cos((11f * _e283))));
    }
    if false {
        let _e292 = a_10;
        let _e295 = sq((_e292 / 0.68f));
        let _e301 = lat_3;
        return ((2070f * exp(-(_e295))) + (344f * cos((17f * _e301))));
    }
    if false {
        let _e310 = a_10;
        let _e313 = sq((_e310 / 0.31f));
        let _e318 = lat_3;
        let _e325 = lat_3;
        return (((253f * exp(-(_e313))) + (83f * sin((_e318 * 26f)))) + (51f * cos((_e325 * 43f))));
    }
    if true {
        let _e335 = lat_3;
        let _e343 = lat_3;
        let _e351 = lat_3;
        return (((92f * cos(((_e335 * 24f) + 0.57f))) + (57f * sin((_e343 * 53f)))) + (37f * cos((11f * _e351))));
    }
    let _e362 = lat_3;
    let _e364 = k;
    let _e367 = k;
    let _e374 = lat_3;
    let _e376 = k;
    let _e385 = a_10;
    let _e388 = sq((_e385 / 0.26f));
    return (((248f * cos(((_e362 * (9f + _e364)) + (_e367 * 0.35f)))) + (87f * sin((_e374 * (24f + (_e376 * 3f)))))) + (147f * exp(-(_e388))));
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
                        let _e170 = local_6;
                        local_7 = _e170;
                    }
                    let _e172 = local_7;
                    local_8 = _e172;
                }
                let _e174 = local_8;
                local_9 = _e174;
            }
            let _e176 = local_9;
            local_10 = _e176;
        }
        let _e178 = local_10;
        local_11 = _e178;
    }
    let _e180 = local_11;
    days = _e180;
    let _e182 = weatherTime;
    let _e183 = days;
    let _e188 = weatherAge((_e182 / (dayLength * _e183)), w_1);
    let _e189 = days;
    return (_e188 * _e189);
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
    let _e143 = weatherTime;
    f_1 = (_e143 / dayLength);
    let _e146 = uv_19;
    lat_4 = ((_e146.y - 0.5f) * PI);
    let _e153 = lat_4;
    c_2 = max(0.29f, cos(_e153));
    let _e160 = uv_19;
    lon = (6.2831855f * _e160.x);
    let _e164 = lat_4;
    let _e165 = giantWind(_e164);
    u_3 = _e165;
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
                        let _e199 = local_12;
                        local_13 = _e199;
                    }
                    let _e201 = local_13;
                    local_14 = _e201;
                }
                let _e203 = local_14;
                local_15 = _e203;
            }
            let _e205 = local_15;
            local_16 = _e205;
        }
        let _e207 = local_16;
        local_17 = _e207;
    }
    let _e209 = local_17;
    current = _e209;
    let _e214 = radius;
    turns = (dayLength / (6.2831855f * _e214));
    let _e218 = uv_19;
    let _e220 = parallelCircle(_e218.x);
    let _e223 = lat_4;
    let _e226 = f_1;
    let _e232 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e220 * 0.016f) + vec2<f32>((_e223 * 0.1f), (_e226 * 0.003f))), 0f);
    curl_1 = (_e232.xy - vec2(0.5f));
    let _e238 = u_3;
    let _e239 = c_2;
    let _e241 = current;
    let _e243 = curl_1;
    let _e248 = turns;
    let _e251 = curl_1;
    let _e254 = lon;
    let _e257 = lat_4;
    let _e261 = f_1;
    vel = vec2<f32>(((((_e238 / _e239) - _e241) + (_e243.x * 16f)) * _e248), (0.0024f * (_e251.y + (0.36f * sin((((_e254 * 8f) + (_e257 * 38f)) - (_e261 * 2f)))))));
    let _e271 = uv_19;
    let _e272 = vel;
    let _e273 = age_6;
    let _e276 = current;
    let _e277 = f_1;
    let _e279 = turns;
    q_2 = ((_e271 - (_e272 * _e273)) - vec2<f32>(fract(((_e276 * _e277) * _e279)), 0f));
    if false {
        {
            let _e289 = uv_19;
            let _e296 = stormOffset(_e289, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e296;
            let _e298 = q_2;
            let _e299 = uv_19;
            let _e303 = a_11;
            q_2 = mix(_e298, _e299, vec2((1f - smoothstep(0.87f, 2.14f, length(_e303)))));
            let _e309 = q_2;
            let _e316 = f_1;
            let _e320 = vortex(_e309, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e316) * 1.82f));
            q_2 = _e320;
            let _e321 = q_2;
            let _e328 = f_1;
            let _e332 = vortex(_e321, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e328) * 1.71f));
            q_2 = _e332;
        }
    }
    if true {
        {
            let _e336 = q_2;
            let _e343 = age_6;
            let _e347 = vortex(_e336, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e343) * 1.72f));
            q_2 = _e347;
            let _e348 = q_2;
            let _e355 = age_6;
            let _e358 = vortex(_e348, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e355 * 1.11f));
            q_2 = _e358;
            let _e359 = q_2;
            let _e366 = age_6;
            let _e370 = vortex(_e359, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e366) * 1.4f));
            q_2 = _e370;
        }
    }
    let _e371 = q_2;
    return _e371;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e141 = p_15;
    i_2 = floor(_e141);
    let _e144 = p_15;
    f_2 = fract(_e144);
    let _e147 = f_2;
    let _e148 = f_2;
    let _e152 = f_2;
    f_2 = ((_e147 * _e148) * (vec3(3f) - (2f * _e152)));
    let _e157 = i_2;
    let _e159 = f_2;
    let _e165 = i_2;
    a_12 = ((_e157.xy + _e159.xy) + (vec2<f32>(37f, 17f) * _e165.z));
    let _e170 = a_12;
    let _e178 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e170 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e180 = a_12;
    let _e189 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e180 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e191 = f_2;
    return (mix(_e178.xy, _e189.xy, vec2(_e191.z)) - vec2(0.5f));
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
    let _e145 = oval_1;
    r_7 = length(_e145);
    let _e148 = r_7;
    if (_e148 > 1.38f) {
        let _e151 = mapped_1;
        return _e151;
    }
    let _e152 = weatherTime;
    days_1 = (_e152 / dayLength);
    let _e155 = days_1;
    let _e159 = turn((-(_e155) * 1.0471976f));
    let _e160 = oval_1;
    p_16 = (_e159 * _e160);
    let _e163 = p_16;
    let _e165 = (_e163 * 2.7f);
    let _e166 = r_7;
    let _e172 = turbulentPair(vec3<f32>(_e165.x, _e165.y, (_e166 * 2.2f)));
    swell = _e172;
    let _e175 = r_7;
    let _e178 = swell;
    let _e182 = turn(((1.38f * _e175) + (0.27f * _e178.y)));
    let _e183 = p_16;
    streamline = (_e182 * _e183);
    let _e187 = swell;
    let _e190 = r_7;
    let _e192 = swell;
    let _e197 = swell;
    let _e203 = r_7;
    h = mix((0.15f * _e187.y), ((_e190 + (0.14f * _e192.x)) + (0.062f * _e197.y)), smoothstep(0.04f, 0.31f, _e203));
    let _e207 = streamline;
    let _e209 = (_e207 * 6.1f);
    let _e210 = h;
    let _e216 = turbulentPair(vec3<f32>(_e209.x, _e209.y, (_e210 * 16f)));
    flow = _e216;
    let _e218 = h;
    let _e220 = flow;
    radial = (_e218 + (0.059f * _e220.y));
    let _e225 = streamline;
    let _e228 = flow;
    let _e231 = ((_e225 * 18f) + (_e228 * 1.31f));
    let _e232 = radial;
    let _e238 = turbulentPair(vec3<f32>(_e231.x, _e231.y, (_e232 * 48f)));
    roll = _e238;
    let _e240 = radial;
    let _e242 = roll;
    radial = (_e240 + (0.014f * _e242.x));
    let _e248 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e248);
    let _e251 = flow;
    let _e255 = roll;
    let _e260 = swell;
    cloud_1 = (((_e251.x * 0.39f) + (_e255.y * 0.29f)) + (_e260.y * 0.61f));
    let _e267 = radial;
    let _e270 = flow;
    let _e278 = radial;
    let _e281 = roll;
    winds = ((0.34f * sin(((_e267 * 41f) + (_e270.x * 2.48f)))) + (0.21f * sin(((_e278 * 107f) + (_e281.x * 2.6f)))));
    let _e290 = winds;
    let _e294 = pixel_1;
    winds = (_e290 * (1f - smoothstep(0.0008f, 0.0037f, _e294)));
    let _e298 = p_16;
    let _e301 = roll;
    let _e304 = ((_e298 * 48f) + (_e301 * 2.58f));
    let _e305 = radial;
    let _e311 = turbulentPair(vec3<f32>(_e304.x, _e304.y, (_e305 * 211f)));
    filaments = _e311;
    let _e313 = radial;
    let _e318 = sq(((_e313 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e318));
    let _e322 = radial;
    let _e327 = sq(((_e322 - 0.48f) / 0.245f));
    middle = exp(-(_e327));
    let _e333 = filaments;
    let _e337 = roll;
    let _e342 = cloud_1;
    let _e347 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e333.y * 0.46f) + (_e337.x * 0.46f)) + (_e342 * 0.67f)) + (0.23f * _e347)));
    let _e362 = cloud_1;
    let _e366 = winds;
    let _e369 = sat(((0.42f + (0.74f * _e362)) + (0.17f * _e366)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e369));
    let _e373 = rust;
    let _e378 = middle;
    rust = (_e373 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e378));
    let _e381 = rust;
    let _e387 = outer_1;
    let _e390 = white;
    let _e394 = wake;
    let _e397 = sat((((0.85f * _e387) + (0.49f * _e390)) + (0.21f * _e394)));
    windColor = mix(_e381, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e397));
    let _e401 = windColor;
    let _e404 = winds;
    let _e408 = cloud_1;
    let _e412 = filaments;
    windColor = (_e401 * (((0.94f + (0.16f * _e404)) + (0.39f * _e408)) + (0.17f * _e412.x)));
    let _e417 = mapped_1;
    let _e418 = windColor;
    let _e423 = r_7;
    outflow = mix(_e417, _e418, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e423)))));
    let _e430 = outflow;
    let _e436 = outer_1;
    let _e440 = white;
    let _e445 = white;
    let _e448 = sat((((0.19f * _e436) * (0.5f + (0.69f * _e440))) + (0.26f * _e445)));
    let _e452 = r_7;
    return mix(_e430, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e448 * (1f - smoothstep(0.81f, 1.29f, _e452)))));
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
    let _e143 = q_4;
    lat_5 = ((_e143.y - 0.5f) * PI);
    let _e149 = q_4;
    let _e151 = parallelCircle(_e149.x);
    let _e152 = lat_5;
    let _e154 = (_e151 * cos(_e152));
    let _e155 = lat_5;
    p_17 = vec3<f32>(_e154.x, _e154.y, _e155);
    let _e163 = weatherTime;
    t_5 = (_e163 / dayLength);
    let _e166 = k_1;
    let _e169 = k_1;
    let _e173 = t_5;
    seed = vec3<f32>((_e166 * 17.16f), (_e169 * 2.49f), (0.53f * _e173));
    let _e177 = p_17;
    let _e183 = seed;
    let _e185 = turbulentPair(((_e177 * vec3<f32>(5f, 5f, 14f)) + _e183));
    a_13 = _e185;
    let _e187 = p_17;
    let _e193 = seed;
    let _e196 = a_13;
    let _e197 = a_13;
    let _e205 = turbulentPair((((_e187 * vec3<f32>(12f, 12f, 31f)) + _e193.yzx) + (vec3<f32>(_e196.x, _e196.y, _e197.x) * 1.38f)));
    b_2 = _e205;
    let _e207 = p_17;
    let _e213 = seed;
    let _e216 = a_13;
    let _e218 = b_2;
    let _e225 = b_2;
    let _e226 = a_13;
    let _e234 = turbulentPair(((((_e207 * vec3<f32>(26f, 26f, 79f)) + _e213.zxy) + (vec3<f32>(_e216.y, _e218.x, _e218.y) * 1.31f)) + (vec3<f32>(_e225.x, _e225.y, _e226.x) * 0.73f)));
    d_2 = _e234;
    let _e239 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e239));
    let _e243 = p_17;
    let _e249 = seed;
    let _e251 = d_2;
    let _e252 = b_2;
    let _e260 = b_2;
    let _e261 = a_13;
    let _e269 = turbulentPair(((((_e243 * vec3<f32>(68f, 68f, 149f)) + _e249) + (vec3<f32>(_e251.x, _e251.y, _e252.x) * 1.23f)) + (vec3<f32>(_e260.x, _e260.y, _e261.y) * 1.13f)));
    let _e270 = fade;
    e = (_e269 * _e270);
    let _e274 = d_2;
    let _e278 = e;
    fine_1 = ((0.53f * _e274.y) + (0.47f * _e278.x));
    let _e283 = detail_1;
    let _e284 = footprint_1;
    if (_e283 && (_e284 < 0.015f)) {
        {
            let _e288 = p_17;
            let _e294 = e;
            let _e295 = d_2;
            let _e303 = b_2;
            let _e304 = d_2;
            let _e312 = turbulentPair((((_e288 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e294.x, _e294.y, _e295.x) * 1.76f)) + (vec3<f32>(_e303.x, _e303.y, _e304.y) * 2.1f)));
            grain = _e312;
            let _e314 = fine_1;
            let _e315 = grain;
            let _e322 = footprint_1;
            fine_1 = (_e314 + ((_e315.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e322))));
        }
    }
    let _e327 = a_13;
    let _e331 = b_2;
    let _e336 = d_2;
    let _e341 = fine_1;
    roll_1 = ((((_e327.y * 0.53f) + (_e331.x * 0.31f)) + (_e336.x * 0.16f)) + (_e341 * 0.089f));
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
                let _e364 = local_18;
                local_19 = _e364;
            }
            let _e366 = local_19;
            local_20 = _e366;
        }
        let _e368 = local_20;
        local_21 = _e368;
    }
    let _e370 = local_21;
    amp = _e370;
    let _e372 = lat_5;
    let _e373 = roll_1;
    let _e374 = amp;
    height = (_e372 + (_e373 * _e374));
    let _e378 = a_13;
    let _e382 = b_2;
    let _e387 = d_2;
    let _e392 = fine_1;
    cloud_2 = ((((_e378.x * 0.51f) + (_e382.y * 0.39f)) + (_e387.y * 0.24f)) + (_e392 * 0.25f));
    let _e397 = a_13;
    let _e401 = b_2;
    let _e406 = d_2;
    let _e411 = e;
    ice = ((((_e397.y * 0.51f) + (_e401.x * 0.49f)) + (_e406.x * 0.35f)) + (_e411.y * 0.43f));
    let _e417 = height;
    let _e418 = cloud_2;
    let _e419 = fine_1;
    let _e420 = ice;
    return vec4<f32>(_e417, _e418, _e419, _e420);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e145 = h_2;
    let _e146 = mid_1;
    let _e148 = width_2;
    let _e150 = sq(((_e145 - _e146) / _e148));
    return exp(-(_e150));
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
    let _e143 = p_19;
    x_4 = _e143.x;
    let _e146 = p_19;
    let _e150 = x_4;
    let _e156 = rolls_1;
    y = ((_e146.y + (0.33f * sin((2.61f * _e150)))) + (0.49f * _e156));
    let _e162 = x_4;
    let _e165 = sq((_e162 + 0.33f));
    let _e168 = y;
    let _e171 = sq((_e168 + 0.04f));
    head = exp(((-3.1f * _e165) - (2.3f * _e171)));
    let _e178 = x_4;
    let _e181 = sq((_e178 - 0.88f));
    let _e184 = y;
    let _e185 = sq(_e184);
    tail = exp(((-0.48f * _e181) - (7.4f * _e185)));
    let _e190 = head;
    let _e193 = rolls_1;
    let _e197 = tail;
    let _e200 = rolls_1;
    plumeTop = ((_e190 * (0.67f + (1.06f * _e193))) + (_e197 * (0.47f + (1.43f * _e200))));
    let _e208 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e208);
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
    let _e145 = sheet_1;
    height_1 = _e145.x;
    let _e148 = height_1;
    a_14 = abs(_e148);
    let _e151 = weatherTime;
    t_6 = (_e151 / dayLength);
    let _e157 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e157));
    let _e161 = a_14;
    let _e164 = lane(_e161, 0.28f, 0.036f);
    let _e166 = a_14;
    let _e169 = lane(_e166, 0.54f, 0.092f);
    let _e173 = a_14;
    let _e176 = lane(_e173, 0.79f, 0.055f);
    let _e180 = a_14;
    let _e183 = lane(_e180, 1.08f, 0.085f);
    belt_1 = (((_e164 + (0.76f * _e169)) + (0.46f * _e176)) + (0.7f * _e183));
    let _e195 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e195));
    let _e199 = col;
    let _e204 = belt_1;
    col = (_e199 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e204));
    let _e207 = col;
    let _e212 = bands_2;
    let _e218 = sheet_1;
    let _e223 = sheet_1;
    col = (_e207 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e212) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e218.y)) + vec3((0.063f * _e223.z))));
    let _e229 = col;
    let _e235 = bands_2;
    let _e238 = sheet_1;
    let _e247 = a_14;
    col = mix(_e229, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e235) + (0.106f * _e238.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e247))));
    let _e255 = radius;
    speed = (dayLength / (6.2831855f * _e255));
    let _e259 = uv_21;
    let _e262 = t_6;
    let _e264 = speed;
    let _e272 = stormOffset(_e259, vec2<f32>((0.064f + ((92f * _e262) * _e264)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e272;
    let _e274 = p_20;
    let _e275 = sheet_1;
    let _e277 = sheet_1;
    let _e282 = plume(_e274, (_e275.w + (_e277.z * 0.39f)));
    white_1 = _e282;
    let _e284 = uv_21;
    let _e287 = t_6;
    let _e289 = speed;
    let _e297 = stormOffset(_e284, vec2<f32>((0.162f + ((177f * _e287) * _e289)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e297;
    let _e298 = white_1;
    let _e300 = p_20;
    let _e301 = sheet_1;
    let _e303 = plume(_e300, _e301.w);
    white_1 = (_e298 + (0.91f * _e303));
    let _e306 = col;
    let _e312 = white_1;
    let _e313 = sat(_e312);
    col = mix(_e306, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e313)));
    let _e317 = height_1;
    if (_e317 > 1.17f) {
        {
            let _e323 = uv_21;
            theta_1 = (6.2831855f * _e323.x);
            let _e327 = theta_1;
            let _e331 = (_e327 + 0.5235988f);
            sector = ((_e331 - (floor((_e331 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e347 = height_1;
            polar_1 = (1.5707964f - _e347);
            let _e350 = polar_1;
            let _e351 = sector;
            let _e355 = sheet_1;
            let _e360 = sheet_1;
            hex = (((_e350 * cos(_e351)) + (0.012f * _e355.y)) + (0.007f * _e360.w));
            let _e370 = sheet_1;
            let _e374 = sheet_1;
            let _e379 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e370.y) + (0.065f * _e374.z)) + (0.052f * _e379))));
            let _e385 = dark;
            let _e386 = col;
            let _e389 = hex;
            col = mix(_e385, _e386, vec3(smoothstep(0.189f, 0.251f, _e389)));
            let _e393 = col;
            let _e398 = hex;
            let _e401 = lane(_e398, 0.171f, 0.035f);
            col = (_e393 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e401));
            let _e404 = col;
            let _e409 = hex;
            let _e412 = lane(_e409, 0.239f, 0.008f);
            col = (_e404 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e412));
            let _e415 = col;
            let _e420 = hex;
            let _e423 = lane(_e420, 0.219f, 0.006f);
            col = (_e415 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e423));
            let _e426 = col;
            let _e431 = polar_1;
            let _e434 = lane(_e431, 0.049f, 0.016f);
            col = (_e426 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e434));
            let _e441 = sheet_1;
            let _e447 = col;
            let _e450 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e441.z * 0.14f))), _e447, vec3(smoothstep(0.012f, 0.036f, _e450)));
        }
    }
    let _e454 = col;
    return _e454;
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
    let _e145 = weatherTime;
    t_7 = (_e145 / dayLength);
    let _e148 = sheet_3;
    h_3 = _e148.x;
    let _e151 = h_3;
    a_15 = abs(_e151);
    let _e158 = pale;
    if _e158 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e164 = local_22;
    let _e165 = t_7;
    let _e171 = radius;
    current_1 = (((_e164 * _e165) * dayLength) / (6.2831855f * _e171));
    let _e175 = sheet_3;
    let _e177 = sheet_3;
    rows = (_e175.y + (_e177.z * 0.42f));
    let _e183 = h_3;
    let _e186 = lane(_e183, 0.584f, 0.079f);
    let _e188 = h_3;
    let _e192 = lane(_e188, -0.73f, 0.095f);
    let _e196 = h_3;
    let _e199 = lane(_e196, 0.038f, 0.045f);
    let _e203 = h_3;
    let _e207 = lane(_e203, -0.38f, 0.043f);
    streaks = (((_e186 + (0.91f * _e192)) + (0.74f * _e199)) + (0.78f * _e207));
    let _e213 = sheet_3;
    let _e216 = sheet_3;
    let _e221 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e213.w + (0.39f * _e216.z))) * _e221);
    let _e224 = pale;
    if _e224 {
        {
            let _e227 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e227);
            let _e238 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e238));
            let _e242 = paint;
            let _e248 = bands_4;
            let _e251 = rows;
            paint = (_e242 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e248) + (1.91f * _e251))));
            let _e256 = paint;
            let _e261 = h_3;
            let _e264 = lane(_e261, 0.772f, 0.023f);
            paint = (_e256 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e264));
            let _e267 = paint;
            let _e272 = h_3;
            let _e275 = lane(_e272, 0.666f, 0.037f);
            let _e276 = h_3;
            let _e280 = lane(_e276, -0.394f, 0.116f);
            paint = (_e267 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e275 + _e280)));
            let _e284 = uv_23;
            let _e286 = current_1;
            let _e293 = stormOffset(_e284, vec2<f32>((0.096f + _e286), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e294 = sheet_3;
            let _e296 = plume(_e293, _e294.w);
            squall_1 = _e296;
            let _e298 = squall_1;
            let _e300 = uv_23;
            let _e303 = current_1;
            let _e311 = stormOffset(_e300, vec2<f32>((0.028f + (1.4f * _e303)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e312 = sheet_3;
            let _e314 = plume(_e311, _e312.z);
            squall_1 = (_e298 + (0.87f * _e314));
            let _e317 = paint;
            let _e323 = squall_1;
            let _e326 = veil;
            let _e329 = sat(((0.66f * _e323) + (0.42f * _e326)));
            return mix(_e317, vec3<f32>(0.942f, 1f, 1f), vec3(_e329));
        }
    }
    let _e342 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e342 * 7.3f))))));
    let _e351 = paint_1;
    let _e357 = bands_4;
    let _e360 = rows;
    paint_1 = (_e351 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e357) + (1.67f * _e360))));
    let _e365 = paint_1;
    let _e370 = h_3;
    let _e374 = lane(_e370, -0.44f, 0.076f);
    let _e375 = h_3;
    let _e378 = lane(_e375, 0.298f, 0.137f);
    paint_1 = (_e365 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e374 + _e378)));
    let _e382 = paint_1;
    let _e389 = a_15;
    paint_1 = (_e382 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e389)));
    let _e393 = uv_23;
    let _e395 = current_1;
    let _e399 = t_7;
    let _e409 = stormOffset(_e393, vec2<f32>((0.055f + _e395), (0.379f + (0.002f * sin((_e399 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e409;
    let _e411 = uv_23;
    let _e413 = current_1;
    let _e422 = stormOffset(_e411, vec2<f32>((0.183f + (_e413 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e422;
    let _e425 = p_21;
    let _e427 = p_21;
    p_21.y = (_e425.y + (_e427.x * 0.15f));
    let _e432 = p_21;
    let _e434 = q_5;
    dark_1 = min(length(_e432), length(_e434));
    let _e438 = t_7;
    let _e441 = turn((_e438 * 1.38f));
    let _e442 = p_21;
    let _e445 = ((_e441 * _e442) * 2.7f);
    let _e447 = t_7;
    let _e452 = noise3_(vec3<f32>(_e445.x, _e445.y, (0.35f * _e447)));
    eddy_1 = (_e452 - 0.5f);
    let _e459 = dark_1;
    let _e461 = rows;
    let _e465 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e459 + (0.21f * _e461)) + (0.21f * _e465))));
    let _e471 = paint_1;
    let _e477 = eddy_1;
    let _e482 = rows;
    let _e486 = eye_1;
    paint_1 = mix(_e471, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e477))) + vec3((0.062f * _e482))), vec3((_e486 * 0.89f)));
    let _e491 = p_21;
    let _e501 = sheet_3;
    let _e504 = sheet_3;
    let _e508 = plume(((_e491 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e501.w + (0.31f * _e504.z)));
    companion_1 = _e508;
    let _e510 = companion_1;
    let _e512 = p_21;
    let _e523 = sheet_3;
    let _e527 = sheet_3;
    let _e531 = plume(((_e512 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e523.z) + (0.37f * _e527.w)));
    companion_1 = (_e510 + (0.92f * _e531));
    let _e534 = companion_1;
    let _e536 = p_21;
    let _e547 = sheet_3;
    let _e550 = sheet_3;
    let _e554 = plume(((_e536 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e547.z - (0.22f * _e550.w)));
    companion_1 = (_e534 + (0.56f * _e554));
    let _e557 = companion_1;
    let _e559 = q_5;
    let _e569 = sheet_3;
    let _e571 = plume(((_e559 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e569.y);
    companion_1 = (_e557 + (0.72f * _e571));
    let _e574 = p_21;
    let _e577 = t_7;
    lee = (_e574 - vec2<f32>((0.43f + (0.061f * sin((_e577 * 2.7f)))), -0.956f));
    let _e588 = lee;
    let _e591 = lee;
    let _e595 = t_7;
    let _e603 = sheet_3;
    band = ((_e588.y + (0.161f * sin(((_e591.x * 3.1f) + (_e595 * 0.18f))))) + (0.196f * _e603.z));
    let _e608 = lee;
    let _e614 = sq(((_e608.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e614));
    let _e618 = band;
    let _e621 = lane(_e618, 0.022f, 0.068f);
    let _e623 = band;
    let _e627 = lane(_e623, -0.129f, 0.042f);
    let _e631 = band;
    let _e634 = lane(_e631, 0.202f, 0.036f);
    cloud_3 = ((_e621 + (0.58f * _e627)) + (0.45f * _e634));
    let _e638 = cloud_3;
    let _e639 = tail_1;
    let _e643 = sheet_3;
    let _e646 = sheet_3;
    cloud_3 = (_e638 * (_e639 * smoothstep(-0.28f, 0.2f, (_e643.w + (0.43f * _e646.z)))));
    let _e653 = tail_1;
    let _e654 = band;
    let _e657 = lane(_e654, 0.121f, 0.121f);
    shadow = (_e653 * _e657);
    let _e660 = uv_23;
    let _e663 = current_1;
    let _e671 = stormOffset(_e660, vec2<f32>((0.411f + (1.57f * _e663)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e671;
    let _e673 = high;
    let _e674 = sheet_3;
    let _e677 = sheet_3;
    let _e681 = plume(_e673, (_e674.w + (0.14f * _e677.z)));
    thread = _e681;
    let _e683 = thread;
    let _e685 = high;
    let _e694 = sheet_3;
    let _e696 = plume(((_e685 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e694.z);
    thread = (_e683 + (0.42f * _e696));
    let _e699 = paint_1;
    let _e702 = shadow;
    let _e706 = veil;
    paint_1 = (_e699 * ((1f - (0.206f * _e702)) - (0.124f * _e706)));
    let _e710 = paint_1;
    let _e716 = companion_1;
    let _e719 = veil;
    let _e723 = cloud_3;
    let _e727 = thread;
    let _e730 = sat(((((0.89f * _e716) + (0.66f * _e719)) + (0.74f * _e723)) + (0.89f * _e727)));
    return mix(_e710, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e730));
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
    let _e151 = sheet_5;
    let _e157 = sheet_5;
    let _e162 = bands_6;
    let _e166 = sheet_5;
    let _e169 = k_2;
    let _e172 = k_2;
    pattern = ((((0.48f + (_e151.y * 0.63f)) + (0.15f * _e157.z)) + (0.32f * _e162)) + (0.172f * sin(((_e166.x * (12f + _e169)) + _e172))));
    let _e180 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e180);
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
    let _e226 = dark_2;
    let _e227 = high_1;
    let _e228 = bright;
    dust = mix(_e226, _e227, vec3(_e228));
    let _e232 = dust;
    let _e239 = pattern;
    let _e240 = sheet_5;
    dust = (_e232 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e239 + (_e240.w * 0.36f)))));
    if false {
        {
            let _e254 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e254);
            let _e259 = day;
            let _e263 = sheet_5;
            let _e268 = bands_6;
            heat = (((0.28f + (0.63f * _e259)) + (0.39f * _e263.y)) + (0.12f * _e268));
            let _e280 = heat;
            let _e281 = sat(_e280);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e281));
            let _e284 = dust;
            let _e291 = heat;
            let _e292 = sheet_5;
            dust = (_e284 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e291 + (_e292.w * 0.16f)))));
            let _e300 = dust;
            let _e306 = bright;
            let _e312 = day;
            dust = mix(_e300, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e306))), vec3((0.54f * (1f - _e312))));
        }
    }
    let _e317 = dust;
    return _e317;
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
    let _e149 = tint;
    dye = sqrt(_e149);
    let _e152 = sheet_7;
    lat_6 = _e152.x;
    let _e155 = mwStorm;
    seed_1 = fract((_e155.z * 411.61f));
    let _e163 = bands_8;
    let _e167 = sheet_7;
    let _e172 = sheet_7;
    let _e177 = lat_6;
    let _e179 = seed_1;
    let _e184 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e163)) + (0.65f * _e167.y)) + (0.21f * _e172.z)) + (0.134f * sin(((_e177 * (14f + (_e179 * 8f))) + (_e184 * 27f)))));
    let _e192 = ice_1;
    if _e192 {
        let _e197 = dye;
        let _e203 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e197 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e203));
    } else {
        let _e210 = dye;
        let _e216 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e210 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e216));
    }
    let _e220 = local_23;
    deep = _e220;
    let _e222 = dye;
    let _e225 = ice_1;
    if _e225 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e229 = local_24;
    high_2 = mix(_e222, vec3(1f), vec3(_e229));
    let _e233 = deep;
    let _e234 = high_2;
    let _e238 = pattern_1;
    paint_2 = mix(_e233, _e234, vec3(smoothstep(-0.19f, 1.08f, _e238)));
    let _e243 = paint_2;
    let _e250 = pattern_1;
    let _e252 = sheet_7;
    paint_2 = (_e243 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e250 + (0.35f * _e252.w)))));
    let _e259 = mwStorm;
    hemisphere = sign((_e259.y - 0.5f));
    let _e265 = mwStorm;
    let _e270 = seed_1;
    axes_4 = (_e265.z * vec2<f32>(1f, (1.16f + (0.42f * _e270))));
    let _e276 = uv_25;
    let _e277 = mwStorm;
    let _e279 = axes_4;
    let _e280 = stormOffset(_e276, _e277.xy, _e279);
    p_22 = _e280;
    let _e283 = p_22;
    let _e285 = hemisphere;
    p_22.y = (_e283.y * _e285);
    let _e287 = weatherTime;
    timeDays = (_e287 / dayLength);
    let _e290 = p_22;
    let _e295 = p_22;
    if ((abs(_e290.x) < 4.4f) && (abs(_e295.y) < 3.7f)) {
        {
            let _e301 = timeDays;
            let _e303 = seed_1;
            phase_3 = (_e301 * (1.13f + (_e303 * 0.78f)));
            let _e309 = p_22;
            q_6 = ((_e309 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e319 = p_22;
            let _e321 = (_e319 * 2.35f);
            let _e323 = timeDays;
            let _e328 = turbulentPair(vec3<f32>(_e321.x, _e321.y, (0.27f * _e323)));
            curl_2 = _e328;
            let _e330 = p_22;
            let _e332 = curl_2;
            r_8 = length((_e330 + (0.11f * _e332)));
            let _e337 = q_6;
            let _e339 = curl_2;
            s_3 = length((_e337 - (0.19f * _e339)));
            let _e344 = phase_3;
            let _e346 = r_8;
            let _e349 = turn((_e344 + (0.98f * _e346)));
            let _e350 = p_22;
            flow_1 = (_e349 * _e350);
            let _e353 = phase_3;
            let _e358 = s_3;
            let _e361 = turn(((-(_e353) * 1.57f) - (1.42f * _e358)));
            let _e362 = q_6;
            eddy_2 = (_e361 * _e362);
            let _e365 = flow_1;
            let _e367 = (_e365 * 5.2f);
            let _e369 = timeDays;
            let _e375 = curl_2;
            let _e376 = (1.3f * _e375);
            let _e377 = seed_1;
            let _e382 = turbulentPair((vec3<f32>(_e367.x, _e367.y, (0.43f * _e369)) + vec3<f32>(_e376.x, _e376.y, _e377)));
            channels = _e382;
            let _e384 = channels;
            let _e387 = flow_1;
            let _e389 = (_e387 * 16.3f);
            let _e391 = channels;
            let _e397 = turbulentPair(vec3<f32>(_e389.x, _e389.y, (1.7f * _e391.y)));
            rolls_2 = (_e384.x + (0.42f * _e397.y));
            let _e404 = sheet_7;
            let _e409 = rolls_2;
            haze = ((0.61f + (0.21f * _e404.w)) + (0.53f * _e409));
            let _e413 = ice_1;
            if _e413 {
                let _e414 = deep;
                local_25 = (_e414 * 0.61f);
            } else {
                let _e417 = deep;
                let _e426 = seed_1;
                local_25 = mix((_e417 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e426))));
            }
            let _e432 = local_25;
            core_1 = _e432;
            let _e434 = core_1;
            let _e435 = high_2;
            let _e438 = rolls_2;
            let _e443 = r_8;
            let _e445 = rolls_2;
            eye_2 = mix(_e434, _e435, vec3(((0.23f + (0.24f * _e438)) + (0.12f * sin(((18f * _e443) + (_e445 * 3.4f)))))));
            let _e455 = r_8;
            let _e458 = rolls_2;
            let _e462 = lane(_e455, (0.91f + (0.045f * _e458)), 0.164f);
            let _e464 = r_8;
            let _e467 = sheet_7;
            let _e472 = lane(_e464, (1.23f + (0.052f * _e467.w)), 0.094f);
            crown = (_e462 + (0.54f * _e472));
            let _e476 = paint_2;
            let _e477 = eye_2;
            let _e481 = r_8;
            let _e483 = rolls_2;
            paint_2 = mix(_e476, _e477, vec3((1f - smoothstep(0.69f, 1.1f, (_e481 + (0.079f * _e483))))));
            let _e490 = high_2;
            bright_1 = mix(_e490, vec3(1f), vec3(0.73f));
            let _e497 = paint_2;
            let _e498 = bright_1;
            let _e499 = crown;
            let _e500 = haze;
            let _e503 = r_8;
            let _e506 = lane(_e503, 0.43f, 0.09f);
            let _e509 = sat(((_e499 * _e500) + (0.21f * _e506)));
            paint_2 = mix(_e497, _e498, vec3(_e509));
            let _e512 = eddy_2;
            let _e514 = (_e512 * 5.4f);
            let _e516 = timeDays;
            let _e521 = turbulentPair(vec3<f32>(_e514.x, _e514.y, (0.39f * _e516)));
            spin_1 = _e521.x;
            let _e524 = paint_2;
            let _e525 = deep;
            let _e530 = s_3;
            let _e532 = spin_1;
            paint_2 = mix(_e524, _e525, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e530 + (0.16f * _e532)))))));
            let _e540 = paint_2;
            let _e541 = bright_1;
            let _e544 = spin_1;
            let _e547 = s_3;
            let _e550 = spin_1;
            let _e554 = lane(_e547, (0.91f + (0.09f * _e550)), 0.23f);
            let _e556 = sat(((0.78f + (0.72f * _e544)) * _e554));
            paint_2 = mix(_e540, _e541, vec3(_e556));
            let _e559 = p_22;
            let _e565 = sq(((_e559.x - 1.52f) * 0.64f));
            let _e568 = p_22;
            let _e573 = curl_2;
            let _e578 = p_22;
            let _e583 = lane(_e568.y, ((-0.92f + (0.19f * _e573.y)) + (0.14f * _e578.x)), 0.13f);
            tail_2 = (exp(-(_e565)) * _e583);
            let _e586 = paint_2;
            let _e587 = bright_1;
            let _e588 = tail_2;
            let _e590 = sheet_7;
            let _e593 = sat((0.63f + _e590.w));
            paint_2 = mix(_e586, _e587, vec3((_e588 * _e593)));
        }
    }
    let _e597 = paint_2;
    return _e597;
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
    let _e145 = sheet_9;
    h_4 = _e145.x;
    let _e148 = h_4;
    let _e154 = h_4;
    let _e163 = h_4;
    let _e170 = h_4;
    rows_1 = ((((sin((_e148 * 23f)) * 0.31f) + (sin(((_e154 * 43f) + 0.7f)) * 0.221f)) + (sin((_e163 * 98f)) * 0.16f)) + (sin(((_e170 * 166f) + 0.9f)) * 0.091f));
    let _e180 = rows_1;
    let _e183 = h_4;
    let _e188 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e183 * 0.26f)), 0f);
    rows_1 = (_e180 + (0.37f * (_e188.z - 0.5f)));
    let _e194 = rows_1;
    let _e197 = h_4;
    let _e202 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e197 * 0.75f)), 0f);
    rows_1 = (_e194 + (0.18f * (_e202.y - 0.5f)));
    let _e208 = mwStorm;
    if (_e208.z > 0f) {
        let _e212 = uv_27;
        let _e213 = sheet_9;
        let _e214 = rows_1;
        let _e215 = surveyDeck(_e212, _e213, _e214);
        return _e215;
    }
    if false {
        let _e219 = uv_27;
        let _e220 = sheet_9;
        let _e221 = rows_1;
        let _e222 = saturnClouds(_e219, _e220, _e221);
        return _e222;
    }
    if false {
        let _e230 = uv_27;
        let _e231 = sheet_9;
        let _e232 = rows_1;
        let _e233 = methaneClouds(_e230, _e231, _e232);
        return _e233;
    }
    if false {
        {
            let _e239 = h_4;
            let _e246 = rows_1;
            let _e250 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e239 * 7.9f)))) + (0.32f * _e246)) + (0.61f * _e250.y));
            let _e265 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e265)));
            let _e270 = h_4;
            let _e273 = lane(_e270, 0.21f, 0.066f);
            let _e274 = h_4;
            let _e278 = lane(_e274, -0.38f, 0.13f);
            let _e280 = h_4;
            let _e283 = lane(_e280, 0.68f, 0.16f);
            jet_1 = ((_e273 + _e278) + _e283);
            let _e286 = clouds;
            let _e293 = band_1;
            let _e295 = sheet_9;
            let _e302 = jet_1;
            return mix(_e286, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e293 + (0.42f * _e295.w))) * (0.28f + (0.62f * _e302)))));
        }
    }
    if false {
        {
            let _e313 = rows_1;
            let _e317 = sheet_9;
            let _e322 = sheet_9;
            let _e327 = h_4;
            band_2 = ((((0.57f + (0.47f * _e313)) + (0.49f * _e317.y)) + (0.19f * _e322.z)) + (0.093f * cos((_e327 * 16f))));
            let _e344 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e344)));
            let _e349 = gold;
            let _e356 = band_2;
            let _e358 = sheet_9;
            return mix(_e349, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e356 + (0.26f * _e358.w))) * 0.793f)));
        }
    }
    if true {
        {
            let _e371 = rows_1;
            let _e376 = sheet_9;
            let _e381 = sheet_9;
            f_3 = (((0.484f + (_e371 * 0.41f)) + (0.43f * _e376.y)) + (0.11f * _e381.z));
            let _e396 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e396)));
            let _e401 = ice_2;
            let _e408 = f_3;
            ice_2 = mix(_e401, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e408)));
            let _e414 = h_4;
            let _e418 = sheet_9;
            let _e426 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e414 * 13f) + (0.53f * _e418.w)))) * smoothstep(0.06f, 0.68f, abs(_e426)));
            let _e431 = ice_2;
            let _e438 = f_3;
            let _e443 = brass;
            return mix(_e431, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e438))), vec3((0.62f * _e443)));
        }
    }
    if false {
        {
            let _e450 = h_4;
            a_16 = abs(_e450);
            let _e453 = a_16;
            let _e456 = lane(_e453, 0.22f, 0.077f);
            let _e458 = a_16;
            let _e461 = lane(_e458, 0.49f, 0.088f);
            let _e465 = a_16;
            let _e468 = lane(_e465, 0.81f, 0.053f);
            b_3 = ((_e456 + (0.69f * _e461)) + (0.49f * _e468));
            let _e481 = b_3;
            let _e486 = rows_1;
            let _e489 = sheet_9;
            let _e494 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e481))) + vec3((((0.14f * _e486) + (0.24f * _e489.y)) + (0.11f * _e494.z))));
        }
    }
    let _e500 = sheet_9;
    let _e501 = rows_1;
    let _e502 = mu_3;
    let _e503 = youngClouds(_e500, _e501, _e502);
    return _e503;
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
    let _e153 = p_24;
    let _e154 = frequency;
    let _e156 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e153 * _e154));
    warp = _e156.yz;
    let _e159 = p_24;
    let _e160 = shape;
    let _e163 = warp;
    let _e166 = scale_6;
    let _e167 = shape;
    let _e169 = gradient_7;
    let _e170 = fbm(((_e159 * _e160) + (4f * _e163)), (_e166 * _e167), _e169);
    return _e170;
}

fn tile(uv_28: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_29: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_29 = uv_28;
    gradient_9 = gradient_8;
    let _e144 = tileWeight;
    let _e147 = tileBody;
    let _e148 = body;
    if ((_e144 <= 0.001f) || (_e147 != _e148)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e154 = uv_29;
    let _e155 = tileOrigin;
    p_25 = (_e154 - _e155);
    let _e159 = p_25;
    p_25.x = fract(_e159.x);
    let _e162 = p_25;
    p_25 = (_e162 * vec2<f32>(6f, 3f));
    let _e167 = tileWeight;
    let _e171 = p_25;
    let _e176 = p_25;
    (*strength) = (_e167 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e171.x - 0.5f)), abs((_e176.y - 0.5f))))));
    let _e185 = p_25;
    let _e186 = gradient_9;
    let _e187 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e185, _e186);
    tex = _e187;
    let _e190 = tex;
    let _e196 = sat(((_e190.w - 0.156863f) * 1.187f));
    tex.w = _e196;
    let _e197 = tex;
    return _e197;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e144 = p_27;
    let _e145 = gradient_11;
    let _e148 = tile(_e144, _e145, (&w_2));
    detailMap = _e148;
    let _e150 = p_27;
    let _e151 = gradient_11;
    let _e152 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e150, _e151);
    let _e154 = detailMap;
    let _e156 = w_2;
    return mix(_e152.x, _e154.w, _e156);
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
    let _e143 = p_29;
    let _e144 = gradient_13;
    let _e145 = rawCloud(_e143, _e144);
    alpha = _e145;
    let _e147 = detail_1;
    if !(_e147) {
        {
            let _e152 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e152));
            let _e156 = close;
            if (_e156 < 0.005f) {
                let _e159 = alpha;
                return _e159;
            }
            let _e164 = p_29;
            let _e165 = scale_7;
            q_7 = (_e164 * _e165);
            let _e168 = scale_7;
            let _e169 = gradient_13;
            let _e170 = noisePixels(_e168, _e169);
            pixels_3 = _e170;
            let _e172 = q_7;
            let _e173 = pixels_3;
            let _e174 = noise(_e172, _e173);
            cell_1 = _e174;
            let _e176 = q_7;
            let _e179 = cell_1;
            let _e184 = pixels_3;
            let _e187 = noise(((_e176 * 4.3f) + vec2((_e179 * 0.71f))), (_e184 * 4.3f));
            tuft_1 = _e187;
            let _e189 = q_7;
            let _e192 = tuft_1;
            let _e197 = pixels_3;
            let _e200 = noise(((_e189 * 13.9f) + vec2((_e192 * 1.6f))), (_e197 * 13.9f));
            ripple = _e200;
            let _e202 = alpha;
            let _e204 = cell_1;
            let _e207 = tuft_1;
            let _e211 = ripple;
            let _e216 = close;
            let _e220 = alpha;
            let _e224 = sat((_e202 + ((((((0.49f * _e204) + (0.35f * _e207)) + (0.25f * _e211)) - 0.53f) * _e216) * smoothstep(0f, 0.28f, _e220))));
            return _e224;
        }
    }
    let _e225 = p_29;
    let _e229 = gradient_13;
    let _e230 = cloudDetail((_e225 * 26400f), 26400f, _e229);
    f_4 = _e230;
    let _e232 = p_29;
    let _e235 = f_4;
    let _e241 = gradient_13;
    let _e242 = cloudDetail(((_e232 * 78200f) + vec2((_e235 * 1.6f))), 78200f, _e241);
    cumulus = _e242;
    let _e244 = p_29;
    let _e247 = f_4;
    let _e253 = gradient_13;
    let _e254 = cloudDetail(((_e244 * 8700f) + vec2((_e247 * 1.4f))), 8700f, _e253);
    cells = _e254;
    let _e256 = f_4;
    let _e261 = cumulus;
    let _e267 = cells;
    d_3 = ((((_e256 - 0.5f) * 0.81f) + ((_e261 - 0.52f) * 0.69f)) + ((_e267 - 0.44f) * 0.63f));
    let _e274 = alpha;
    let _e275 = d_3;
    let _e278 = alpha;
    let _e286 = alpha;
    let _e293 = cumulus;
    let _e298 = cells;
    let _e302 = sat(((_e274 + ((_e275 * min(1f, (0.51f + (_e278 * 2f)))) * smoothstep(0.004f, 0.19f, _e286))) + ((0.17f * smoothstep(0.64f, 0.81f, _e293)) * smoothstep(0.4f, 0.69f, _e298))));
    return _e302;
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
    let _e143 = eye_3;
    let _e144 = dir_1;
    q_8 = dot(_e143, _e144);
    let _e147 = dir_1;
    let _e148 = dir_1;
    a_17 = dot(_e147, _e148);
    let _e151 = c_3;
    let _e152 = shell_1;
    let _e154 = shell_1;
    k_3 = (_e151 - (_e152 * (2f + _e154)));
    let _e159 = q_8;
    let _e160 = q_8;
    let _e162 = a_17;
    let _e163 = k_3;
    disc = ((_e159 * _e160) - (_e162 * _e163));
    let _e167 = disc;
    if (_e167 <= 0f) {
        return -1f;
    }
    let _e172 = disc;
    r_9 = sqrt(_e172);
    let _e175 = k_3;
    if (_e175 < 0f) {
        let _e178 = q_8;
        let _e180 = r_9;
        let _e182 = a_17;
        local_26 = ((-(_e178) + _e180) / _e182);
    } else {
        let _e184 = k_3;
        let _e185 = q_8;
        let _e187 = r_9;
        local_26 = (_e184 / (-(_e185) + _e187));
    }
    let _e191 = local_26;
    return _e191;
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
    let _e145 = p_31;
    let _e146 = fwidth(_e145);
    footprint_3 = _e146;
    let _e147 = width_4;
    let _e152 = footprint_3;
    w_3 = (vec2(_e147) + min(vec2(0.48f), (0.65f * _e152)));
    let _e160 = w_3;
    let _e161 = p_31;
    let _e170 = width_4;
    let _e172 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e160, abs((fract(_e161) - vec2(0.5f))))) * _e170) / _e172);
    let _e175 = lamp_2;
    let _e177 = lamp_2;
    return max(_e175.x, _e177.y);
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
    let _e149 = uv_31;
    xy = ((_e149 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e159 = p_33;
    let _e162 = flatten;
    let _e168 = uvmap(normalize((_e159 * vec3<f32>(1f, (1f / _e162), 1f))));
    local_27 = (_e168 - vec2<f32>(0.83741665f, 0.6735f));
    let _e174 = local_27;
    local_27 = (_e174 * vec2<f32>(34280f, -20015f));
    let _e180 = local_27;
    let _e181 = local_27;
    river = (dot(_e180, _e181) < 1230f);
    let _e186 = river;
    if _e186 {
        let _e187 = local_27;
        xy = _e187;
    }
    let _e188 = xy;
    let _e192 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e188 * 0.00121f), 0f);
    coarse = _e192.yz;
    let _e195 = xy;
    let _e199 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e195 * 0.00564f), 0f);
    zone = _e199.xw;
    let _e202 = xy;
    let _e207 = xy;
    let _e212 = coarse;
    let _e219 = zone;
    q_9 = ((_e202 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e207)))) * (_e212 - vec2(0.5f)))) + (0.22f * (_e219 - vec2(0.5f))));
    let _e229 = q_9;
    let _e235 = pixel_2;
    let _e240 = avenue((_e229 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e235 / vec2<f32>(0.112f, 0.098f)));
    block = _e240;
    let _e242 = q_9;
    let _e252 = pixel_2;
    let _e257 = avenue(((_e242 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e252 / vec2<f32>(0.467f, 0.49f)));
    ring = _e257;
    let _e267 = q_9;
    let _e269 = zone;
    let _e285 = pixel_2;
    let _e291 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e267 + (0.41f * _e269))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e285) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e291;
    let _e293 = q_9;
    let _e295 = coarse;
    let _e299 = zone;
    let _e307 = pixel_2;
    let _e312 = avenue((((_e293 + (0.73f * _e295)) + (0.65f * _e299)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e307 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e312;
    let _e317 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e317));
    let _e321 = xy;
    let _e325 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e321 * 0.00041f), 0f);
    belt_2 = _e325.x;
    let _e328 = xy;
    let _e332 = distanceKm_1;
    let _e338 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e328 * 0.046f), log2(clamp((0.03f * _e332), 1f, 16f)));
    detail = _e338.x;
    let _e343 = detail;
    let _e347 = block;
    let _e351 = ring;
    let _e355 = trunk;
    let _e359 = bypass;
    housing = (((((0.075f + (0.12f * _e343)) + (0.37f * _e347)) + (0.58f * _e351)) + (0.73f * _e355)) + (0.79f * _e359));
    let _e366 = zone;
    let _e370 = coarse;
    let _e375 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e366.x) + (0.51f * _e370.y)) + (0.13f * _e375)));
    let _e382 = coarse;
    let _e387 = belt_2;
    let _e391 = detail;
    regional = (((0.29f + (0.58f * _e382.x)) + (0.22f * _e387)) + (0.113f * _e391));
    let _e395 = regional;
    let _e398 = busy;
    let _e401 = housing;
    let _e403 = spread;
    density_3 = mix(_e395, ((0.25f + (0.83f * _e398)) * _e401), _e403);
    let _e406 = river;
    if _e406 {
        {
            let _e407 = q_9;
            let _e413 = xy;
            let _e418 = coarse;
            band_3 = abs(((_e407.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e413)) * 2.35f) * (_e418.x - 0.5f))));
            let _e426 = density_3;
            let _e431 = band_3;
            density_3 = (_e426 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e431)));
        }
    }
    let _e445 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e445.y)));
    let _e451 = radiance_1;
    let _e452 = lights;
    let _e454 = density_3;
    let _e458 = spread;
    return (((_e451 * _e452) * _e454) * (1.16f + (0.86f * _e458)));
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
    let _e157 = surfaceGradient;
    cloudGradient = _e157;
    let _e159 = light;
    L = _e159;
    let _e164 = mu_5;
    let _e166 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e164) * _e166);
    let _e173 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e173));
    let _e177 = uv_33;
    let _e178 = surfaceGradient;
    let _e179 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e177, _e178);
    land = _e179.xyz;
    let _e183 = uv_33;
    let _e184 = surfaceGradient;
    let _e187 = tile(_e183, _e184, (&w_4));
    detailMap_1 = _e187;
    let _e189 = land;
    let _e190 = detailMap_1;
    let _e192 = w_4;
    land = mix(_e189, _e190.xyz, vec3(_e192));
    let _e195 = uv_33;
    let _e196 = surfaceGradient;
    let _e197 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e195, _e196);
    mask = _e197.xy;
    let _e202 = mask;
    water = smoothstep(0.26f, 0.8f, _e202.x);
    let _e208 = land;
    let _e210 = land;
    let _e217 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e208.z - _e210.y)) * (1f - smoothstep(0.11f, 0.29f, _e217.x)));
    let _e226 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e226.x - 0.5f))));
    let _e234 = water;
    let _e235 = coast;
    let _e236 = w_4;
    let _e239 = transition;
    water = mix(_e234, _e235, ((_e236 * 0.41f) * _e239));
    let _e242 = land;
    let _e247 = water;
    let _e251 = land;
    land = mix(_e242, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e247 * (1f - smoothstep(0.05f, 0.13f, _e251.y))) * 0.83f)));
    let _e264 = mask;
    let _e271 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e264.y, 0.85f)) * 2.1f) * _e271);
    let _e279 = land;
    base = (_e279 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e290 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e290 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e298 = deep_1;
    let _e303 = uv_33;
    let _e311 = surfaceGradient;
    let _e312 = fbm((_e303 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e311);
    deep_1 = (_e298 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e312 - 0.5f)));
    let _e317 = base;
    let _e318 = deep_1;
    let _e319 = water;
    base = mix(_e317, _e318, vec3(_e319));
    let _e323 = n_4;
    let _e324 = dir_3;
    let _e327 = sat((1f + dot(_e323, _e324)));
    f_5 = _e327;
    let _e330 = dist_1;
    let _e331 = radius;
    distanceKm_2 = max(0f, ((_e330 * _e331) * 0.001f));
    let _e340 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e340));
    let _e344 = near;
    let _e347 = dusk;
    let _e351 = mask;
    if (((_e344 > 0.005f) && (_e347 > 0.001f)) && (_e351.y > 0.003f)) {
        {
            let _e356 = night;
            let _e357 = uv_33;
            let _e358 = p_35;
            let _e359 = distanceKm_2;
            let _e360 = night;
            let _e361 = surfaceGradient;
            let _e362 = nightDistrict(_e357, _e358, _e359, _e360, _e361);
            let _e363 = near;
            night = mix(_e356, _e362, vec3(_e363));
        }
    }
    let _e367 = weatherTime;
    let _e374 = weatherAge((_e367 / 98496f), (&blendWeather));
    age_7 = (_e374 * 1.14f);
    let _e382 = n_4;
    cloudNormal = _e382;
    let _e384 = uv_33;
    uvC = _e384;
    let _e386 = uv_33;
    uvB = _e386;
    let _e391 = blendWeather;
    let _e393 = blendWeather;
    other = min(_e391, (1f - _e393));
    let _e397 = dir_3;
    let _e399 = layerDist(_e397, 0.00097f);
    cloudT = _e399;
    let _e401 = altitude;
    let _e404 = cloudT;
    let _e407 = cloudT;
    let _e408 = dist_1;
    if ((_e401 > 6050f) || ((_e404 > 0f) && (_e407 < _e408))) {
        {
            let _e412 = eye_3;
            let _e413 = dir_3;
            let _e415 = cloudT;
            spot = (_e412 + (_e413 * max(0f, _e415)));
            let _e420 = spot;
            cloudNormal = normalize(_e420);
            let _e422 = cloudNormal;
            let _e423 = uvmap(_e422);
            pc = _e423;
            let _e425 = p_35;
            let _e426 = L;
            let _e429 = mu_5;
            let _e436 = uvmap(normalize((_e425 + ((_e426 * 0.00106f) / vec3(max(_e429, 0.14f))))));
            shadow_1 = _e436;
            let _e438 = blendWeather;
            if (_e438 > 0.5f) {
                let _e441 = age_7;
                local_28 = _e441.y;
            } else {
                let _e443 = age_7;
                local_28 = _e443.x;
            }
            let _e446 = local_28;
            timeA = _e446;
            let _e448 = pc;
            let _e449 = timeA;
            let _e450 = earthDrift(_e448, _e449);
            uvC = _e450;
            let _e451 = shadow_1;
            let _e452 = timeA;
            let _e453 = earthDrift(_e451, _e452);
            shA = _e453;
            let _e455 = uvC;
            let _e456 = cloudGradient;
            let _e457 = cloud_4(_e455, _e456);
            cover = _e457;
            let _e458 = shA;
            let _e459 = cloudGradient;
            let _e460 = rawCloud(_e458, _e459);
            shade_1 = _e460;
            let _e462 = other;
            if (_e462 > 0.001f) {
                {
                    let _e465 = blendWeather;
                    if (_e465 > 0.5f) {
                        let _e468 = age_7;
                        local_29 = _e468.x;
                    } else {
                        let _e470 = age_7;
                        local_29 = _e470.y;
                    }
                    let _e473 = local_29;
                    timeB = _e473;
                    let _e475 = pc;
                    let _e476 = timeB;
                    let _e477 = earthDrift(_e475, _e476);
                    uvB = _e477;
                    let _e478 = cover;
                    let _e479 = uvB;
                    let _e480 = cloudGradient;
                    let _e481 = cloud_4(_e479, _e480);
                    let _e482 = other;
                    cover = mix(_e478, _e481, _e482);
                    let _e484 = shade_1;
                    let _e485 = shadow_1;
                    let _e486 = timeB;
                    let _e487 = earthDrift(_e485, _e486);
                    let _e488 = cloudGradient;
                    let _e489 = rawCloud(_e487, _e488);
                    let _e490 = other;
                    shade_1 = mix(_e484, _e489, _e490);
                }
            }
            let _e492 = dir_3;
            let _e494 = layerDist(_e492, 0.00187f);
            highT = _e494;
            let _e496 = eye_3;
            let _e497 = dir_3;
            let _e499 = highT;
            let _e504 = uvmap(normalize((_e496 + (_e497 * max(0f, _e499)))));
            top = _e504;
            let _e506 = top;
            let _e507 = timeA;
            let _e508 = highDrift(_e506, _e507);
            high_3 = _e508;
            let _e510 = high_3;
            let _e511 = cloudGradient;
            let _e512 = rawCloud(_e510, _e511);
            cirrus = _e512;
            let _e514 = high_3;
            let _e516 = shadow_1;
            let _e517 = pc;
            let _e521 = cloudGradient;
            let _e522 = rawCloud((_e514 + (1.87f * (_e516 - _e517))), _e521);
            thinShade = _e522;
            let _e524 = other;
            if (_e524 > 0.001f) {
                {
                    let _e527 = top;
                    let _e528 = blendWeather;
                    if (_e528 > 0.5f) {
                        let _e531 = age_7;
                        local_30 = _e531.x;
                    } else {
                        let _e533 = age_7;
                        local_30 = _e533.y;
                    }
                    let _e536 = local_30;
                    let _e537 = highDrift(_e527, _e536);
                    highB = _e537;
                    let _e539 = cirrus;
                    let _e540 = highB;
                    let _e541 = cloudGradient;
                    let _e542 = rawCloud(_e540, _e541);
                    let _e543 = other;
                    cirrus = mix(_e539, _e542, _e543);
                    let _e545 = thinShade;
                    let _e546 = highB;
                    let _e548 = shadow_1;
                    let _e549 = pc;
                    let _e553 = cloudGradient;
                    let _e554 = rawCloud((_e546 + (1.87f * (_e548 - _e549))), _e553);
                    let _e555 = other;
                    thinShade = mix(_e545, _e554, _e555);
                }
            }
            let _e557 = cover;
            let _e561 = cirrus;
            let _e565 = cover;
            let _e569 = sat((_e557 + ((0.234f * smoothstep(0.16f, 0.76f, _e561)) * (1f - _e565))));
            cover = _e569;
            let _e570 = radius;
            let _e573 = cloudNormal;
            let _e574 = fwidth(_e573);
            footprintKm_2 = ((_e570 * 0.001f) * length(_e574));
            let _e578 = pc;
            let _e579 = cycloneOffset(_e578);
            core_2 = _e579;
            let _e581 = core_2;
            let _e583 = core_2;
            if (dot(_e581.xy, _e583.xy) < 1.36f) {
                {
                    let _e588 = core_2;
                    let _e589 = footprintKm_2;
                    let _e590 = cycloneCloud(_e588, _e589);
                    tropical = _e590;
                    let _e591 = cover;
                    let _e592 = tropical;
                    let _e594 = tropical;
                    cover = mix(_e591, _e592.y, _e594.x);
                    let _e597 = shadow_1;
                    let _e598 = cycloneOffset(_e597);
                    let _e599 = footprintKm_2;
                    let _e600 = cycloneCloud(_e598, _e599);
                    dark_3 = _e600;
                    let _e602 = shade_1;
                    let _e603 = dark_3;
                    let _e605 = dark_3;
                    shade_1 = mix(_e602, _e603.y, _e605.x);
                }
            }
            let _e610 = shade_1;
            let _e612 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e610 + (0.114f * _e612)));
        }
    }
    let _e627 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e627)));
    let _e632 = L;
    let _e633 = dir_3;
    h_5 = normalize((_e632 - _e633));
    let _e637 = n_4;
    let _e638 = h_5;
    let _e640 = sat(dot(_e637, _e638));
    let _e645 = n_4;
    let _e646 = h_5;
    let _e648 = sat(dot(_e645, _e646));
    spec = ((pow(_e640, 104f) * 0.55f) + (pow(_e648, 920f) * 0.5f));
    let _e655 = detail_1;
    let _e656 = near;
    if (_e655 && (_e656 > 0.02f)) {
        {
            let _e660 = uv_33;
            let _e668 = surfaceGradient;
            let _e669 = fbm((_e660 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e668);
            chop = _e669;
            let _e671 = spec;
            let _e674 = chop;
            spec = (_e671 * (0.83f + (0.33f * _e674)));
            let _e678 = base;
            let _e680 = chop;
            let _e685 = near;
            base = (_e678 * (1f + (((_e680 - 0.5f) * 0.24f) * _e685)));
        }
    }
    let _e689 = base;
    let _e692 = mu_5;
    let _e693 = sat(_e692);
    let _e698 = sunColor;
    let _e704 = spec;
    let _e706 = water;
    let _e709 = f_5;
    let _e713 = daylight;
    let _e717 = cloudShadow;
    surface = ((((_e689 * (0.63f + (0.59f * sqrt(_e693)))) + ((((_e698 * vec3<f32>(1f, 0.89f, 0.71f)) * _e704) * _e706) * (0.38f + _e709))) * _e713) * (1f - (0.68f * _e717)));
    let _e722 = surface;
    let _e723 = sunColor;
    let _e725 = ambient;
    let _e727 = daylight;
    let _e731 = base;
    let _e735 = night;
    surface = ((((_e722 * _e723) + (_e725 * (1f - _e727))) + (_e731 * 0.038f)) + _e735);
    let _e737 = altitude;
    if (_e737 > 8500f) {
        {
            let _e740 = L;
            let _e741 = cloudNormal;
            cloudSun = dot(_e740, _e741);
            let _e744 = cloudNormal;
            let _e746 = L;
            let _e750 = uvmap(normalize((_e744 + (0.0035f * _e746))));
            let _e751 = cloudNormal;
            let _e752 = uvmap(_e751);
            ld = (_e750 - _e752);
            let _e756 = uvC;
            let _e757 = ld;
            let _e761 = cloudGradient;
            let _e762 = rawCloud((_e756 + (_e757 * 0.4f)), _e761);
            let _e765 = uvC;
            let _e766 = ld;
            let _e770 = cloudGradient;
            let _e771 = rawCloud((_e765 + (_e766 * 1.34f)), _e770);
            ahead = ((0.64f * _e762) + (0.3f * _e771));
            let _e775 = other;
            if (_e775 > 0.001f) {
                let _e778 = ahead;
                let _e780 = uvB;
                let _e781 = ld;
                let _e785 = cloudGradient;
                let _e786 = rawCloud((_e780 + (_e781 * 0.4f)), _e785);
                let _e789 = uvB;
                let _e790 = ld;
                let _e794 = cloudGradient;
                let _e795 = rawCloud((_e789 + (_e790 * 1.34f)), _e794);
                let _e798 = other;
                ahead = mix(_e778, ((0.64f * _e786) + (0.3f * _e795)), _e798);
            }
            let _e802 = cover;
            let _e805 = ahead;
            let _e807 = sat(((0.71f + (0.94f * _e802)) - _e805));
            shading = _e807;
            let _e809 = shading;
            let _e810 = tropical;
            let _e812 = tropical;
            shading = mix(_e809, _e810.z, _e812.x);
            let _e819 = sunColor;
            let _e822 = shading;
            let _e828 = cloudSun;
            let _e829 = sat(_e828);
            let _e834 = sunlit;
            let _e838 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e819 * (0.52f + (0.7f * _e822))) * (0.69f + (0.44f * sqrt(_e829)))), vec3((_e834 * smoothstep(-0.13f, 0.22f, _e838))));
            let _e844 = clouds_1;
            let _e845 = night;
            clouds_1 = (_e844 + (_e845 * 0.18f));
            let _e853 = cover;
            density_4 = (1f - exp((-3.85f * pow(max(0f, _e853), 1.39f))));
            let _e861 = surface;
            let _e862 = clouds_1;
            let _e863 = density_4;
            let _e866 = altitude;
            surface = mix(_e861, _e862, vec3((_e863 * smoothstep(8500f, 27000f, _e866))));
        }
    }
    let _e872 = n_4;
    let _e873 = dir_3;
    let _e876 = sat(-(dot(_e872, _e873)));
    horizon = (1f - _e876);
    let _e882 = horizon;
    airMass = (1f / max(0.045f, (1f - _e882)));
    let _e890 = airMass;
    let _e893 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e890) * min(1f, (_e893 / 20f)))));
    let _e911 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e911)));
    let _e919 = mu_5;
    let _e921 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e919) * _e921);
    let _e928 = scatter;
    let _e929 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e928, vec3(_e929));
    let _e932 = scatter;
    let _e940 = mu_5;
    let _e947 = horizon;
    scatter = (_e932 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e940 + 0.052f))))) * _e947));
    let _e950 = surface;
    let _e951 = scatter;
    let _e952 = skyAmount;
    let _e955 = altitude;
    surface = mix(_e950, _e951, vec3((_e952 * smoothstep(27000f, 98000f, _e955))));
    let _e960 = surface;
    let _e965 = horizon;
    let _e969 = terminator;
    let _e973 = altitude;
    surface = (_e960 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e965, 14f)) * _e969) * smoothstep(27000f, 98000f, _e973)));
    let _e977 = surface;
    return _e977;
}

fn gasRim() -> vec3<f32> {
    let _e139 = mwStorm;
    if (_e139.z > 0f) {
        let _e143 = tint;
        return sqrt(_e143);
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
    let _e150 = giantAges((&mixer));
    age_8 = _e150;
    let _e152 = uv_35;
    let _e153 = age_8;
    let _e155 = belt(_e152, _e153.x);
    a_18 = _e155;
    let _e157 = uv_35;
    let _e158 = age_8;
    let _e160 = belt(_e157, _e158.y);
    b_4 = _e160;
    let _e162 = p_37;
    let _e164 = fwidth(normalize(_e162));
    foot = length(_e164);
    let _e167 = a_18;
    let _e168 = foot;
    let _e169 = cloudSheet(_e167, _e168);
    sheet_10 = _e169;
    let _e171 = mixer;
    if (_e171 > 0.001f) {
        let _e174 = sheet_10;
        let _e175 = b_4;
        let _e176 = foot;
        let _e177 = cloudSheet(_e175, _e176);
        let _e178 = mixer;
        sheet_10 = mix(_e174, _e177, vec4(_e178));
    }
    let _e184 = mwStorm;
    if (false && (_e184.z <= 0f)) {
        local_31 = 0.68f;
    } else {
        local_31 = 0.84f;
    }
    let _e192 = local_31;
    let _e196 = foot;
    weatherDetail = (_e192 * (1f - smoothstep(0.007f, 0.032f, _e196)));
    let _e201 = uv_35;
    let _e202 = advectedWeather(_e201);
    let _e203 = weatherDetail;
    advected = (_e202 * _e203);
    let _e206 = sheet_10;
    let _e208 = advected;
    let _e212 = advected;
    let _e216 = advected;
    let _e220 = advected;
    sheet_10 = (_e206 + vec4<f32>((0.023f * _e208.y), (0.23f * _e212.x), (0.34f * _e216.y), (0.21f * _e220.z)));
    if false {
        {
            let _e230 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e230).x > 1i);
            let _e236 = mapped_2;
            if _e236 {
                let _e237 = a_18;
                let _e238 = readMap(pv_albedo_texture, pv_albedo_sampler, _e237);
                let _e240 = b_4;
                let _e241 = readMap(pv_albedo_texture, pv_albedo_sampler, _e240);
                let _e243 = mixer;
                local_32 = mix(_e238.xyz, _e241.xyz, vec3(_e243));
            } else {
                let _e246 = uv_35;
                let _e247 = sheet_10;
                let _e248 = mu_7;
                let _e249 = giantDeck(_e246, _e247, _e248);
                local_32 = _e249;
            }
            let _e251 = local_32;
            tex_1 = _e251;
            let _e260 = uv_35;
            let _e261 = center_2;
            let _e262 = scale_8;
            let _e263 = stormOffset(_e260, _e261, _e262);
            oval_2 = _e263;
            let _e265 = oval_2;
            r_10 = length(_e265);
            let _e270 = r_10;
            let _e275 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e270) * (1f - smoothstep(0.82f, 1.22f, _e275)));
            let _e280 = weatherTime;
            let _e285 = turn(((-(_e280) / dayLength) * 1.0471976f));
            let _e286 = oval_2;
            tracer_2 = (_e285 * _e286);
            let _e289 = center_2;
            let _e290 = tracer_2;
            let _e291 = scale_8;
            rotating = (_e289 + (_e290 * _e291));
            let _e295 = rotating;
            let _e296 = readMap(pv_albedo_texture, pv_albedo_sampler, _e295);
            spot_1 = _e296.xyz;
            let _e299 = mapped_2;
            if _e299 {
                let _e300 = tex_1;
                let _e301 = spot_1;
                let _e302 = rim_1;
                tex_1 = mix(_e300, _e301, vec3(_e302));
            }
            let _e308 = r_10;
            let _e310 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e308 + (0.09f * _e310.z))));
            let _e317 = tex_1;
            let _e324 = sheet_10;
            let _e329 = red;
            let _e330 = mapped_2;
            if _e330 {
                local_33 = 0.29f;
            } else {
                local_33 = 1f;
            }
            let _e334 = local_33;
            tex_1 = mix(_e317, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e324.y))), vec3((_e329 * _e334)));
            let _e338 = tex_1;
            let _e339 = oval_2;
            let _e340 = foot;
            let _e341 = redSpotCloud(_e338, _e339, _e340);
            tex_1 = _e341;
            let _e346 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e346 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e358 = tex_1;
            let _e361 = sheet_10;
            let _e366 = sheet_10;
            tex_1 = (_e358 * ((1f + (0.136f * _e361.y)) + (0.106f * _e366.z)));
        }
    } else {
        let _e371 = uv_35;
        let _e372 = sheet_10;
        let _e373 = mu_7;
        let _e374 = giantDeck(_e371, _e372, _e373);
        tex_1 = _e374;
    }
    let _e375 = weatherDetail;
    if (_e375 > 0.001f) {
        {
            let _e378 = p_37;
            let _e381 = light;
            let _e385 = uvmap(normalize((normalize(_e378) + (0.009f * _e381))));
            towardSun = _e385;
            let _e387 = towardSun;
            let _e388 = advectedWeather(_e387);
            let _e390 = weatherDetail;
            sunward = (_e388.x * _e390);
            let _e394 = advected;
            let _e396 = sunward;
            let _e406 = mu_7;
            relief = (clamp((0.24f * (_e394.x - _e396)), -0.095f, 0.095f) * smoothstep(-0.12f, 0.34f, _e406));
            let _e410 = tex_1;
            let _e413 = advected;
            let _e418 = advected;
            let _e423 = advected;
            let _e427 = relief;
            tex_1 = (_e410 * ((((1f + (0.26f * _e413.x)) + (0.09f * _e418.y)) + (0.14f * _e423.z)) + _e427));
        }
    }
    let _e430 = foot;
    if (_e430 < 0.0026f) {
        {
            let _e433 = uv_35;
            let _e438 = sheet_10;
            lat_7 = mix(((_e433.y - 0.5f) * PI), _e438.x, 0.109f);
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
                    let _e463 = local_34;
                    local_35 = _e463;
                }
                let _e465 = local_35;
                local_36 = _e465;
            }
            let _e467 = local_36;
            drift = _e467;
            let _e469 = uv_35;
            let _e471 = weatherTime;
            let _e472 = drift;
            let _e477 = radius;
            lon_1 = (_e469.x - fract(((_e471 * _e472) / (6.2831855f * _e477))));
            let _e483 = lon_1;
            let _e484 = parallelCircle(_e483);
            let _e485 = lat_7;
            let _e487 = (_e484 * cos(_e485));
            let _e488 = lat_7;
            parcel = vec3<f32>(_e487.x, _e487.y, _e488);
            let _e493 = parcel;
            let _e496 = sheet_10;
            let _e497 = _e496.yz;
            let _e498 = sheet_10;
            let _e506 = turbulentPair(((_e493 * 962f) + (vec3<f32>(_e497.x, _e497.y, _e498.w) * 1.72f)));
            detailCloud = _e506;
            let _e511 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e511));
            let _e515 = detailCloud;
            grain_1 = (_e515.x * 0.176f);
            let _e520 = foot;
            if (_e520 < 0.0004f) {
                {
                    let _e523 = parcel;
                    let _e527 = detailCloud;
                    let _e528 = detailCloud;
                    let _e535 = turbulentPair(((_e523 * 4380f) + (2.8f * vec3<f32>(_e527.x, _e527.y, _e528.y))));
                    spikes = _e535;
                    let _e537 = grain_1;
                    let _e538 = spikes;
                    let _e542 = detailCloud;
                    let _e550 = foot;
                    grain_1 = (_e537 + (((_e538.y * 0.221f) + (_e542.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e550))));
                    let _e555 = foot;
                    if (_e555 < 0.00008f) {
                        {
                            let _e558 = parcel;
                            let _e562 = spikes;
                            let _e563 = detailCloud;
                            let _e570 = turbulentPair(((_e558 * 17400f) + (1.9f * vec3<f32>(_e562.x, _e562.y, _e563.x))));
                            curls = _e570;
                            let _e572 = grain_1;
                            let _e574 = curls;
                            let _e578 = curls;
                            let _e585 = foot;
                            grain_1 = (_e572 + (((0.203f * _e574.x) + (0.16f * _e578.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e585))));
                            let _e590 = detail_1;
                            let _e591 = foot;
                            if (_e590 && (_e591 < 0.000016f)) {
                                {
                                    let _e595 = parcel;
                                    let _e599 = curls;
                                    let _e600 = spikes;
                                    let _e607 = turbulentPair(((_e595 * 67400f) + (2.1f * vec3<f32>(_e599.x, _e599.y, _e600.x))));
                                    knots = _e607;
                                    let _e609 = grain_1;
                                    let _e611 = knots;
                                    let _e615 = knots;
                                    let _e622 = foot;
                                    grain_1 = (_e609 + (((0.174f * _e611.y) + (0.103f * _e615.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e622))));
                                }
                            }
                        }
                    }
                }
            }
            let _e627 = tex_1;
            let _e629 = grain_1;
            let _e630 = detailMask;
            let _e637 = dist_3;
            tex_1 = (_e627 * (1f + ((_e629 * _e630) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e637)))))));
        }
    }
    let _e647 = tex_1;
    return max(vec3(0.016f), _e647);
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
    let _e151 = uv_37;
    let _e152 = p_39;
    let _e153 = mu_9;
    let _e154 = dist_5;
    let _e155 = orbitClouds(_e151, _e152, _e153, _e154);
    tex_2 = _e155;
    let _e157 = sunlit;
    let _e161 = mu_9;
    sun = (_e157 * smoothstep(-0.128f, 0.175f, _e161));
    let _e166 = n_6;
    let _e167 = dir_5;
    let _e170 = sat(-(dot(_e166, _e167)));
    edge_1 = pow((1f - _e170), 2.24f);
    let _e177 = mu_9;
    let _e178 = sat(_e177);
    exposureDay = (0.385f + (0.702f * sqrt(_e178)));
    let _e183 = tex_2;
    let _e192 = exposureDay;
    let _e194 = sun;
    col_1 = (_e183 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e192), vec3(_e194)));
    let _e199 = mwStorm;
    if (_e199.z > 0f) {
        {
            let _e203 = col_1;
            let _e210 = mwStorm;
            let _e216 = tex_2;
            col_1 = (_e203 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e210.w)) * (1.12f - (0.52f * _e216.x))));
        }
    } else {
        if false {
            {
                let _e225 = tex_2;
                let _e228 = sun;
                col_1 = (_e225 * (0.46f + (0.46f * _e228)));
                let _e232 = col_1;
                let _e237 = mu_9;
                let _e238 = sat(_e237);
                let _e240 = sun;
                col_1 = (_e232 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e238) * _e240));
            }
        } else {
            if false {
                {
                    let _e246 = col_1;
                    let _e253 = sun;
                    col_1 = (_e246 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e253))));
                }
            } else {
                if false {
                    {
                        let _e265 = col_1;
                        let _e285 = tex_2;
                        col_1 = (_e265 + (vec3<f32>(0.25575998f, 0.06672f, 0.01807f) * (1.17f - (0.67f * _e285.x))));
                    }
                }
            }
        }
    }
    let _e291 = gasRim();
    rim_2 = _e291;
    let _e293 = col_1;
    let _e294 = rim_2;
    let _e297 = sun;
    let _e301 = edge_1;
    col_1 = mix(_e293, (_e294 * (0.104f + (0.827f * _e297))), vec3((_e301 * 0.56f)));
    let _e306 = col_1;
    let _e307 = rim_2;
    let _e310 = edge_1;
    let _e314 = sun;
    col_1 = (_e306 + (((_e307 * 0.24f) * pow(_e310, 4f)) * _e314));
    let _e317 = col_1;
    return _e317;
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
    let _e149 = uv_39;
    let _e150 = readMap(pv_albedo_texture, pv_albedo_sampler, _e149);
    a_19 = _e150.xyz;
    let _e156 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e156));
    let _e160 = n_8;
    let _e164 = n_8;
    east_1 = normalize((vec3<f32>(-(_e160.z), 0f, _e164.x) + vec3(0.000001f)));
    let _e172 = n_8;
    let _e175 = n_8;
    let _e179 = n_8;
    let _e181 = n_8;
    let _e185 = n_8;
    let _e188 = n_8;
    north = normalize(vec3<f32>((-(_e172.x) * _e175.y), (1f - (_e179.y * _e181.y)), (-(_e185.z) * _e188.y)));
    let _e200 = uv_39;
    let _e208 = tile(_e200, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e208;
    let _e210 = body;
    if (_e210 == 1i) {
        {
            let _e213 = uv_39;
            let _e214 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e213);
            let _e216 = detailMap_2;
            let _e218 = localW;
            slope = mix(_e214.xy, _e216.xy, vec2(_e218));
            let _e222 = slope;
            grad = ((_e222 - vec2(0.502f)) * 2.83f);
            let _e228 = a_19;
            let _e234 = detailMap_2;
            let _e236 = localW;
            albedoValue = mix(dot(_e228, vec3<f32>(0.3f, 0.57f, 0.13f)), _e234.z, _e236);
            let _e239 = albedoValue;
            a_19 = (vec3(_e239) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e246 = uv_39;
            let _e247 = texel;
            let _e252 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e246 + vec2<f32>(_e247.x, 0f)));
            let _e254 = a_19;
            let _e257 = uv_39;
            let _e259 = texel;
            let _e263 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e257 + vec2<f32>(0f, _e259.y)));
            let _e265 = a_19;
            grad = (vec2<f32>((_e252.y - _e254.y), (_e263.y - _e265.y)) * 0.78f);
            let _e271 = a_19;
            let _e272 = detailMap_2;
            let _e274 = localW;
            a_19 = mix(_e271, _e272.xyz, vec3(_e274));
            let _e277 = body;
            let _e280 = body;
            let _e284 = body;
            if (((_e277 == 3i) || (_e280 == 5i)) || (_e284 == 6i)) {
                let _e290 = a_19;
                a_19 = max(vec3(0.015f), (((_e290 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e300 = uv_39;
    let _e305 = fbm_1((_e300 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e305;
    let _e307 = uv_39;
    let _e312 = rockNoise;
    let _e317 = fbm_1(((_e307 * vec2<f32>(7150f, 3575f)) + vec2((_e312 * 0.9f))));
    terrain = _e317;
    let _e319 = a_19;
    let _e321 = terrain;
    let _e325 = near_1;
    let _e331 = rockNoise;
    let _e336 = near_1;
    a_19 = (_e319 * ((1f + ((_e321 - 0.5f) * (0.17f + (_e325 * 0.5f)))) + (((_e331 - 0.5f) * 0.31f) * _e336)));
    let _e340 = n_8;
    let _e341 = east_1;
    let _e342 = grad;
    let _e346 = north;
    let _e347 = grad;
    materialN = normalize(((_e340 - (_e341 * _e342.x)) - (_e346 * _e347.y)));
    let _e353 = body;
    let _e356 = detail_1;
    if ((_e353 == 1i) && _e356) {
        {
            let _e358 = uv_39;
            let _e363 = fbm_1((_e358 * vec2<f32>(5450f, 2725f)));
            ejecta = _e363;
            let _e365 = a_19;
            let _e368 = ejecta;
            a_19 = (_e365 * (0.9f + (0.2f * _e368)));
        }
    }
    let _e372 = light;
    let _e373 = materialN;
    diff_1 = dot(_e372, _e373);
    let _e380 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e380 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e391 = mu_11;
    let _e393 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e391) * _e393);
    let _e398 = diff_1;
    let _e402 = diff_1;
    let _e406 = dir_7;
    let _e407 = n_8;
    let _e414 = sat(((1.68f * max(0f, _e398)) / ((max(0f, _e402) - min(-0.03f, dot(_e406, _e407))) + 0.01f)));
    lunar = _e414;
    let _e416 = diff_1;
    let _e417 = sat(_e416);
    let _e419 = lunar;
    let _e420 = body;
    if (_e420 == 1i) {
        local_37 = 0.43f;
    } else {
        local_37 = 0.18f;
    }
    let _e426 = local_37;
    term = mix(sqrt(_e417), _e419, _e426);
    let _e429 = body;
    if (_e429 == 1i) {
        let _e432 = term;
        let _e437 = grad;
        term = (_e432 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e437)))));
    }
    let _e444 = dir_7;
    let _e445 = n_8;
    let _e448 = sat(-(dot(_e444, _e445)));
    fresnel = pow((1f - _e448), 3f);
    let _e453 = body;
    if (_e453 == 3i) {
        {
            let _e458 = a_19;
            let _e465 = a_19;
            a_19 = ((max(vec3(0.015f), (_e458 - vec3(0.27f))) * 1.23f) + (min(_e465, vec3(0.27f)) * 0.96f));
            let _e472 = a_19;
            a_19 = (pow(_e472, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e481 = a_19;
            let _e489 = a_19;
            let _e491 = a_19;
            a_19 = mix(_e481, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e489.x - _e491.y)))));
        }
    }
    let _e498 = body;
    if (_e498 == 4i) {
        let _e501 = a_19;
        let _e507 = a_19;
        let _e516 = a_19;
        a_19 = mix((_e501 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e507 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e516.y)) * 0.81f)));
    }
    let _e524 = body;
    if (_e524 == 5i) {
        let _e527 = a_19;
        a_19 = (_e527 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    let _e533 = body;
    if (_e533 == 6i) {
        let _e536 = a_19;
        a_19 = (_e536 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e542 = a_19;
    let _e543 = night_1;
    let _e545 = sun_1;
    let _e547 = term;
    col_2 = (_e542 * (_e543 + (((1.14f * _e545) * _e547) * vec3<f32>(1.04f, 1f, 0.96f))));
    let _e557 = body;
    if (_e557 == 3i) {
        {
            let _e563 = a_19;
            let _e569 = terrain;
            let _e570 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e563.y)) * smoothstep(0.49f, 0.68f, (_e569 + (_e570 * 0.16f))));
            let _e577 = col_2;
            let _e582 = hot;
            col_2 = (_e577 + (vec3<f32>(1f, 0.215f, 0.026f) * _e582));
            let _e585 = col_2;
            let _e590 = fresnel;
            let _e592 = sun_1;
            col_2 = (_e585 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e590) * _e592) * 0.6f));
        }
    }
    let _e597 = col_2;
    return _e597;
}

fn strata(p_40: vec3<f32>) -> f32 {
    var p_41: vec3<f32>;
    var h_6: f32;

    p_41 = p_40;
    let _e142 = p_41;
    let _e143 = noise3_(_e142);
    h_6 = (0.51f * _e143);
    let _e146 = p_41;
    p_41 = ((_e146 * 2.174f) + vec3(1.6f));
    let _e152 = h_6;
    let _e154 = p_41;
    let _e155 = noise3_(_e154);
    h_6 = (_e152 + (0.25f * _e155));
    let _e158 = p_41;
    p_41 = ((_e158 * 2.027f) + vec3(2f));
    let _e164 = h_6;
    let _e166 = p_41;
    let _e167 = noise3_(_e166);
    h_6 = (_e164 + (0.133f * _e167));
    let _e170 = p_41;
    p_41 = ((_e170 * 2.01f) - vec3(3f));
    let _e176 = h_6;
    let _e178 = p_41;
    let _e179 = noise3_(_e178);
    h_6 = (_e176 + (0.07f * _e179));
    let _e182 = h_6;
    let _e184 = p_41;
    let _e187 = noise3_((_e184 * 2.11f));
    return (_e182 + (0.037f * _e187));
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
    let _e152 = n_10;
    let _e153 = dir_9;
    let _e156 = sat(-(dot(_e152, _e153)));
    edge_2 = pow((1f - _e156), 2.3f);
    let _e166 = body;
    if (_e166 == 7i) {
        {
            let _e169 = uv_41;
            let _e170 = p_43;
            let _e171 = mu_13;
            let _e172 = dist_9;
            let _e173 = orbitClouds(_e169, _e170, _e171, _e172);
            ice_3 = _e173;
            let _e175 = n_10;
            let _e176 = secondLight;
            spot_2 = dot(_e175, _e176);
            let _e179 = suns;
            let _e184 = mu_13;
            let _e189 = mu_13;
            let _e190 = sat(_e189);
            diffA = ((_e179.x * smoothstep(-0.1f, 0.14f, _e184)) * (0.25f + (0.8f * sqrt(_e190))));
            let _e196 = suns;
            let _e201 = spot_2;
            let _e206 = spot_2;
            let _e207 = sat(_e206);
            diffB = ((_e196.y * smoothstep(-0.1f, 0.12f, _e201)) * (0.25f + (0.8f * sqrt(_e207))));
            let _e221 = diffA;
            let _e228 = diffB;
            lighting = ((vec3<f32>(0.061f, 0.098f, 0.147f) + (vec3<f32>(1.075f, 0.949f, 0.832f) * _e221)) + (vec3<f32>(1.03f, 0.54f, 0.27f) * _e228));
            let _e232 = ice_3;
            let _e233 = lighting;
            surface_1 = (_e232 * _e233);
            let _e236 = surface_1;
            let _e243 = diffA;
            let _e248 = edge_2;
            surface_1 = mix(_e236, (vec3<f32>(0.31f, 0.67f, 0.91f) * (0.28f + (0.93f * _e243))), vec3((0.57f * _e248)));
            let _e252 = dir_9;
            let _e253 = light;
            let _e255 = sat(dot(_e252, _e253));
            sunGlint = pow(_e255, 28f);
            let _e259 = surface_1;
            let _e264 = sunGlint;
            let _e270 = dir_9;
            let _e271 = secondLight;
            let _e273 = sat(dot(_e270, _e271));
            let _e280 = edge_2;
            surface_1 = (_e259 + ((((vec3<f32>(1f, 0.51f, 0.18f) * _e264) + ((vec3<f32>(0.97f, 0.33f, 0.13f) * pow(_e273, 43f)) * 0.57f)) * _e280) * 0.57f));
            let _e285 = surface_1;
            return _e285;
        }
    }
    let _e286 = body;
    seed_2 = (f32(_e286) * 3.76f);
    let _e291 = p_43;
    unit_3 = normalize(_e291);
    let _e294 = unit_3;
    let _e297 = seed_2;
    area = ((_e294 * 5.8f) + vec3(_e297));
    let _e301 = area;
    let _e302 = strata(_e301);
    a_20 = _e302;
    let _e304 = area;
    let _e308 = a_20;
    let _e312 = strata(((_e304 * 3.4f) + vec3((3.6f * _e308))));
    b_5 = _e312;
    let _e314 = area;
    let _e317 = b_5;
    let _e322 = strata(((_e314 * 12.7f) + vec3((_e317 * 6.7f))));
    crust = _e322;
    let _e324 = area;
    let _e327 = crust;
    let _e332 = strata(((_e324 * 32f) + vec3((_e327 * 2.1f))));
    fissure = _e332;
    let _e334 = uv_41;
    let _e335 = readMap(pv_albedo_texture, pv_albedo_sampler, _e334);
    survey = _e335.xyz;
    let _e341 = dist_9;
    near_2 = (1f - smoothstep(0.2f, 1.3f, _e341));
    let _e345 = area;
    let _e348 = fissure;
    let _e353 = strata(((_e345 * 56f) + vec3((_e348 * 1.8f))));
    small = _e353;
    let _e355 = uv_41;
    let _e360 = small;
    let _e365 = fbm_1(((_e355 * vec2<f32>(12300f, 6150f)) + vec2((_e360 * 1.4f))));
    rock_1 = _e365;
    let _e367 = uv_41;
    let _e372 = rock_1;
    let _e377 = fbm_1(((_e367 * vec2<f32>(39200f, 19600f)) + vec2((_e372 * 2.7f))));
    grit = _e377;
    let _e381 = crust;
    ridge = (1f - abs(((2f * _e381) - 1f)));
    let _e388 = survey;
    let _e394 = a_20;
    let _e397 = b_5;
    let _e401 = crust;
    let _e405 = fissure;
    let _e409 = small;
    h_7 = ((_e388.z * 0.77f) + (0.23f * (((((0.23f * _e394) + (0.29f * _e397)) + (0.25f * _e401)) + (0.17f * _e405)) + (0.06f * _e409))));
    let _e417 = h_7;
    valley = smoothstep(0.19f, 0.805f, _e417);
    let _e421 = body;
    if (_e421 == 8i) {
        {
            let _e432 = valley;
            col_3 = mix(vec3<f32>(0.15f, 0.128f, 0.145f), vec3<f32>(0.81f, 0.476f, 0.32f), vec3(_e432));
            let _e435 = col_3;
            let _e442 = b_5;
            col_3 = mix(_e435, vec3<f32>(0.7f, 0.666f, 0.624f), vec3((smoothstep(0.57f, 0.72f, _e442) * 0.72f)));
        }
    } else {
        let _e448 = body;
        if (_e448 == 9i) {
            {
                let _e459 = valley;
                col_3 = mix(vec3<f32>(0.019f, 0.059f, 0.105f), vec3<f32>(0.147f, 0.556f, 0.51f), vec3(_e459));
                let _e462 = col_3;
                let _e469 = fissure;
                let _e471 = ridge;
                col_3 = mix(_e462, vec3<f32>(0.74f, 0.798f, 0.72f), vec3((smoothstep(0.53f, 0.73f, _e469) * _e471)));
            }
        } else {
            {
                let _e483 = valley;
                col_3 = mix(vec3<f32>(0.035f, 0.044f, 0.126f), vec3<f32>(0.498f, 0.422f, 0.62f), vec3(_e483));
                let _e486 = col_3;
                let _e493 = b_5;
                col_3 = mix(_e486, vec3<f32>(0.94f, 0.87f, 0.79f), vec3((smoothstep(0.5f, 0.73f, _e493) * 0.83f)));
            }
        }
    }
    let _e499 = n_10;
    let _e503 = n_10;
    east_2 = normalize(vec3<f32>(-(_e499.z), 0.000001f, _e503.x));
    let _e508 = east_2;
    let _e509 = n_10;
    north_1 = normalize(cross(_e508, _e509));
    let _e513 = survey;
    slope_1 = ((_e513.xy - vec2(0.502f)) * 1.37f);
    let _e521 = n_10;
    let _e522 = east_2;
    let _e523 = slope_1;
    let _e527 = north_1;
    let _e528 = slope_1;
    bump = normalize(((_e521 - (_e522 * _e523.x)) - (_e527 * _e528.y)));
    let _e534 = bump;
    let _e535 = light;
    let _e537 = sat(dot(_e534, _e535));
    m = _e537;
    let _e542 = mu_13;
    diffusion = smoothstep(-0.14f, 0.2f, _e542);
    let _e545 = cold;
    let _e552 = m;
    let _e557 = diffusion;
    ill = mix(_e545, (vec3<f32>(0.83f, 0.94f, 1.19f) * (0.29f + (0.94f * sqrt(_e552)))), vec3(_e557));
    let _e561 = col_3;
    let _e562 = ill;
    let _e566 = fissure;
    let _e570 = small;
    let _e574 = survey;
    let _e579 = rock_1;
    let _e585 = grit;
    let _e589 = near_2;
    result = ((_e561 * _e562) * (((((0.39f + (0.32f * _e566)) + (0.23f * _e570)) + (0.57f * _e574.z)) + (0.32f * (_e579 - 0.44f))) + ((0.31f * (_e585 - 0.5f)) * _e589)));
    let _e595 = b_5;
    let _e602 = sat((1f - (abs((_e595 - 0.467f)) * 128f)));
    let _e607 = fissure;
    seams = (pow(_e602, 2f) * smoothstep(0.51f, 0.68f, _e607));
    let _e611 = result;
    let _e612 = seams;
    let _e613 = body;
    if (_e613 == 8i) {
        local_39 = vec3<f32>(1f, 0.249f, 0.063f);
    } else {
        let _e620 = body;
        if (_e620 == 9i) {
            local_38 = vec3<f32>(0.092f, 0.87f, 0.77f);
        } else {
            local_38 = vec3<f32>(0.483f, 0.247f, 0.91f);
        }
        let _e632 = local_38;
        local_39 = _e632;
    }
    let _e634 = local_39;
    result = (_e611 + ((_e612 * _e634) * 0.71f));
    let _e639 = result;
    let _e644 = edge_2;
    let _e649 = mu_13;
    result = (_e639 + (((vec3<f32>(0.13f, 0.21f, 0.34f) * _e644) * smoothstep(-0.33f, 0.36f, _e649)) * 0.55f));
    let _e655 = result;
    return _e655;
}

fn pv_main() {
    var rd: vec3<f32>;
    var dir_10: vec3<f32>;
    var q_10: f32;
    var a_21: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit: bool;
    var gas: bool;
    var stretch_1: f32;
    var local_40: f32;
    var depth: f32;
    var local_41: f32;
    var top_1: f32;
    var inside: bool;
    var local_42: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_43: f32;
    var dist_10: f32;
    var local_44: vec3<f32>;
    var p_44: vec3<f32>;
    var n_11: vec3<f32>;
    var mu_14: f32;
    var shadowPoint: vec3<f32>;
    var uv_42: vec2<f32>;
    var col_4: vec3<f32> = vec3(0f);
    var alpha_1: f32 = 1f;
    var gasDepth: f32;
    var sun_2: f32;
    var grazing: f32;
    var blue: vec3<f32>;
    var twilight: f32;
    var local_45: vec3<f32>;

    let _e139 = vRay_1;
    clipStars(normalize(_e139));
    let _e141 = vRay_1;
    let _e143 = modelSpace(normalize(_e141));
    rd = _e143;
    let _e145 = rd;
    let _e147 = flatten;
    dir_10 = (_e145 * vec3<f32>(1f, _e147, 1f));
    let _e152 = eye_3;
    let _e153 = dir_10;
    q_10 = dot(_e152, _e153);
    let _e156 = dir_10;
    let _e157 = dir_10;
    a_21 = dot(_e156, _e157);
    let _e163 = q_10;
    let _e164 = q_10;
    let _e166 = a_21;
    let _e167 = c_3;
    disc_1 = ((_e163 * _e164) - (_e166 * _e167));
    let _e171 = c_3;
    if (_e171 > 1f) {
        {
            let _e174 = moment;
            let _e175 = vScreen_1;
            let _e181 = vRay_1;
            angular = ((_e174 * vec3<f32>(_e175.x, _e175.y, 1f)) / vec3(length(_e181)));
            let _e185 = a_21;
            let _e186 = angular;
            let _e187 = angular;
            disc_1 = (_e185 - dot(_e186, _e187));
        }
    }
    let _e190 = disc_1;
    let _e193 = q_10;
    let _e197 = c_3;
    hit = (((_e190 >= 0f) && (_e193 < 0f)) && (_e197 >= 0f));
    let _e202 = body;
    let _e205 = body;
    let _e209 = body;
    gas = ((((_e202 == 0i) || (_e205 == 2i)) || (_e209 == 7i)) || false);
    let _e219 = giantScale;
    stretch_1 = max(0.1f, _e219);
    let _e222 = body;
    if (_e222 == 0i) {
        local_40 = 8500f;
    } else {
        let _e227 = stretch_1;
        local_40 = (26400f * _e227);
    }
    let _e230 = local_40;
    depth = _e230;
    let _e232 = body;
    if (_e232 == 0i) {
        local_41 = 106000f;
    } else {
        let _e237 = stretch_1;
        local_41 = (365000f * _e237);
    }
    let _e240 = local_41;
    top_1 = _e240;
    let _e242 = gas;
    let _e243 = altitude;
    let _e244 = top_1;
    inside = (_e242 && (_e243 < _e244));
    let _e248 = hit;
    let _e250 = gas;
    if (!(_e248) && !(_e250)) {
        discard;
    }
    let _e254 = q_10;
    if (_e254 < 0f) {
        let _e258 = disc_1;
        let _e259 = a_21;
        local_42 = (1f - (_e258 / _e259));
    } else {
        let _e262 = c_3;
        local_42 = (_e262 + 1f);
    }
    let _e266 = local_42;
    closest_1 = sqrt(max(0f, _e266));
    let _e271 = closest_1;
    let _e274 = radius;
    limbHeight = max(0f, ((_e271 - 1f) * _e274));
    let _e278 = hit;
    let _e280 = limbHeight;
    let _e281 = top_1;
    if (!(_e278) && (_e280 > _e281)) {
        {
            discard;
        }
    }
    let _e284 = hit;
    if _e284 {
        let _e285 = c_3;
        let _e286 = q_10;
        let _e289 = disc_1;
        local_43 = (_e285 / (-(_e286) + sqrt(max(0f, _e289))));
    } else {
        let _e295 = q_10;
        let _e297 = a_21;
        local_43 = max(0f, (-(_e295) / _e297));
    }
    let _e301 = local_43;
    dist_10 = _e301;
    let _e303 = c_3;
    let _e306 = q_10;
    if ((_e303 > 1f) && (_e306 < 0f)) {
        let _e310 = dir_10;
        let _e311 = angular;
        let _e314 = disc_1;
        let _e317 = dir_10;
        let _e320 = a_21;
        local_44 = ((cross(_e310, _e311) - (sqrt(max(0f, _e314)) * _e317)) / vec3(_e320));
    } else {
        let _e323 = eye_3;
        let _e324 = dist_10;
        let _e325 = dir_10;
        local_44 = (_e323 + (_e324 * _e325));
    }
    let _e329 = local_44;
    p_44 = _e329;
    let _e331 = p_44;
    let _e333 = flatten;
    n_11 = normalize((_e331 * vec3<f32>(1f, _e333, 1f)));
    let _e339 = n_11;
    let _e340 = light;
    mu_14 = dot(_e339, _e340);
    let _e343 = p_44;
    shadowPoint = _e343;
    let _e346 = shadowPoint;
    let _e348 = flatten;
    shadowPoint.y = (_e346.y / _e348);
    let _e350 = shadowPoint;
    let _e351 = illumination(_e350);
    sunlit = _e351;
    let _e352 = p_44;
    let _e354 = uvmap(normalize(_e352));
    uv_42 = _e354;
    let _e361 = hit;
    if _e361 {
        {
            let _e362 = rd;
            let _e363 = p_44;
            let _e364 = n_11;
            let _e365 = uv_42;
            let _e366 = dist_10;
            let _e367 = mu_14;
            let _e368 = otherPlanet(_e362, _e363, _e364, _e365, _e366, _e367);
            col_4 = _e368;
        }
    } else {
        {
            let _e369 = limbHeight;
            let _e370 = depth;
            gasDepth = (_e369 / _e370);
            let _e376 = mu_14;
            let _e378 = sunlit;
            sun_2 = (smoothstep(-0.23f, 0.14f, _e376) * _e378);
            let _e384 = gasDepth;
            grazing = (1f - exp((-5.4f * exp((-(_e384) * 0.83f)))));
            let _e401 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e401) * 0.34f))));
            let _e409 = blue;
            let _e414 = gasDepth;
            blue = (_e409 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e414) * 0.84f))));
            let _e424 = mu_14;
            twilight = (1f - smoothstep(0.035f, 0.22f, abs((_e424 + 0.086f))));
            let _e431 = blue;
            let _e436 = twilight;
            let _e438 = gasDepth;
            blue = (_e431 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e436) * exp((-(_e438) * 0.48f))));
            let _e445 = body;
            if (_e445 == 2i) {
                let _e448 = gasRim();
                let _e451 = gasDepth;
                local_45 = (_e448 * (0.43f + (0.58f * exp((-(_e451) * 0.82f)))));
            } else {
                let _e459 = blue;
                local_45 = _e459;
            }
            let _e461 = local_45;
            let _e464 = sun_2;
            col_4 = (_e461 * (0.072f + (0.92f * _e464)));
            let _e468 = body;
            if (_e468 == 7i) {
                let _e479 = gasDepth;
                let _e488 = sun_2;
                col_4 = (mix(vec3<f32>(0.23f, 0.72f, 0.92f), vec3<f32>(0.99f, 0.74f, 0.34f), vec3(exp((-(_e479) * 0.88f)))) * (0.2f + (0.8f * _e488)));
            }
            let _e492 = grazing;
            let _e495 = sun_2;
            alpha_1 = (_e492 * (0.5f + (0.5f * _e495)));
            let _e499 = q_10;
            if (_e499 > 0f) {
                let _e502 = alpha_1;
                let _e505 = top_1;
                let _e506 = altitude;
                alpha_1 = (_e502 * (1f - smoothstep(0f, _e505, _e506)));
            }
        }
    }
    let _e510 = col_4;
    let _e511 = exposure;
    col_4 = (_e510 * _e511);
    let _e513 = col_4;
    let _e514 = pv_fragCoord;
    let _e516 = hash(_e514.xy);
    col_4 = (_e513 + vec3(((_e516 - 0.5f) / 256f)));
    let _e523 = col_4;
    let _e528 = clamp(_e523, vec3(0f), vec3(1f));
    let _e529 = alpha_1;
    pv_fragColor = vec4<f32>(_e528.x, _e528.y, _e528.z, _e529);
    return;
}

fn main_1() {
    let _e139 = pv_uniforms;
    foregroundA = _e139.pv_foregroundA;
    let _e141 = pv_uniforms;
    foregroundB = _e141.pv_foregroundB;
    let _e143 = pv_uniforms;
    tileOrigin = _e143.pv_tileOrigin;
    let _e145 = pv_uniforms;
    tileWeight = _e145.pv_tileWeight;
    let _e147 = pv_uniforms;
    tileBody = _e147.pv_tileBody;
    let _e149 = pv_uniforms;
    eye_3 = _e149.pv_eye;
    let _e151 = pv_uniforms;
    moment = _e151.pv_moment;
    let _e153 = pv_uniforms;
    light = _e153.pv_light;
    let _e155 = pv_uniforms;
    axisX = _e155.pv_axisX;
    let _e157 = pv_uniforms;
    axisY = _e157.pv_axisY;
    let _e159 = pv_uniforms;
    axisZ = _e159.pv_axisZ;
    let _e161 = pv_uniforms;
    tint = _e161.pv_tint;
    let _e163 = pv_uniforms;
    time = _e163.pv_time;
    let _e165 = pv_uniforms;
    simTime = _e165.pv_simTime;
    let _e167 = pv_uniforms;
    radius = _e167.pv_radius;
    let _e169 = pv_uniforms;
    flatten = _e169.pv_flatten;
    let _e171 = pv_uniforms;
    c_3 = _e171.pv_c;
    let _e173 = pv_uniforms;
    altitude = _e173.pv_altitude;
    let _e175 = pv_uniforms;
    shadowCount = _e175.pv_shadowCount;
    let _e177 = pv_uniforms;
    shadowSource = _e177.pv_shadowSource;
    let _e179 = pv_uniforms;
    shadowSun = _e179.pv_shadowSun;
    let _e181 = pv_uniforms;
    shadowPartner = _e181.pv_shadowPartner;
    let _e188 = pv_uniforms.pv_casters[0];
    casters[0i] = _e188;
    let _e194 = pv_uniforms.pv_casters[1];
    casters[1i] = _e194;
    let _e200 = pv_uniforms.pv_casters[2];
    casters[2i] = _e200;
    let _e206 = pv_uniforms.pv_casters[3];
    casters[3i] = _e206;
    let _e212 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e212;
    let _e218 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e218;
    let _e224 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e224;
    let _e230 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e230;
    let _e231 = pv_uniforms;
    exposure = _e231.pv_exposure;
    let _e233 = pv_uniforms;
    pressure = _e233.pv_pressure;
    let _e235 = pv_uniforms;
    artificial = _e235.pv_artificial;
    let _e237 = pv_uniforms;
    body = _e237.pv_body;
    let _e239 = pv_uniforms;
    detail_1 = (_e239.pv_detail != 0u);
    let _e243 = pv_uniforms;
    weatherTime = _e243.pv_weatherTime;
    let _e245 = pv_uniforms;
    giantScale = _e245.pv_giantScale;
    let _e247 = pv_uniforms;
    mwStorm = _e247.pv_mwStorm;
    let _e249 = pv_uniforms;
    secondLight = _e249.pv_secondLight;
    let _e251 = pv_uniforms;
    suns = _e251.pv_suns;
    let _e253 = pv_uniforms;
    gpuViewportSize = _e253.pv_gpuViewportSize;
    let _e256 = gl_FragCoord_1;
    let _e258 = gpuViewportSize;
    let _e260 = gl_FragCoord_1;
    let _e263 = gl_FragCoord_1;
    let _e264 = _e263.zw;
    pv_fragCoord = vec4<f32>(_e256.x, (_e258.y - _e260.y), _e264.x, _e264.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e204 = pv_fragColor;
    return FragmentOutput(_e204);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`body`,type:`int`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`int`},{name:`detail`,type:`bool`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:504,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`secondLight`,type:`vec3`,count:1,array:!1,offset:528,stride:12,columns:1,rows:3,kind:`float`},{name:`suns`,type:`vec2`,count:1,array:!1,offset:544,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:552,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:560,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};