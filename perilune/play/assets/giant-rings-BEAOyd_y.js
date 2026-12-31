var e={label:`giant-rings`,vertex:`struct PeriluneUniforms {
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

    let _e87 = position_1;
    let _e89 = uClip;
    let _e92 = uClip;
    p = ((_e87.xy * _e89.zw) + _e92.xy);
    let _e96 = p;
    vScreen = _e96;
    let _e97 = uLook;
    let _e98 = uRight;
    let _e99 = p;
    let _e102 = uSize;
    let _e106 = uUp;
    let _e107 = p;
    let _e110 = uSize;
    vRay = ((_e97 + ((_e98 * _e99.x) * _e102.x)) + ((_e106 * _e107.y) * _e110.y));
    let _e115 = p;
    gl_Position = vec4<f32>(_e115.x, _e115.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e88 = pv_uniforms;
    uRight = _e88.pv_uRight;
    let _e90 = pv_uniforms;
    uUp = _e90.pv_uUp;
    let _e92 = pv_uniforms;
    uLook = _e92.pv_uLook;
    let _e94 = pv_uniforms;
    uSize = _e94.pv_uSize;
    let _e96 = pv_uniforms;
    uClip = _e96.pv_uClip;
    pv_main();
    let _e99 = gl_Position;
    let _e101 = gl_Position;
    gl_Position.z = ((_e99.z + _e101.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e98 = vRay;
    let _e100 = vScreen;
    let _e102 = gl_Position;
    return VertexOutput(_e98, _e100, _e102);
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
var pv_localTile_texture: texture_2d<f32>;
@group(0) @binding(12)
var pv_localTile_sampler: sampler;
@group(0) @binding(13)
var pv_nativeWeather_texture: texture_2d<f32>;
@group(0) @binding(14)
var pv_nativeWeather_sampler: sampler;
@group(0) @binding(15)
var pv_ringProfile_texture: texture_2d<f32>;
@group(0) @binding(16)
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
    let _e135 = value_1;
    let _e136 = dpdy(_e135);
    return -(_e136);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e135 = value_3;
    let _e136 = dpdy(_e135);
    return -(_e136);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e135 = value_5;
    let _e136 = dpdy(_e135);
    return -(_e136);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e135 = value_7;
    let _e136 = dpdy(_e135);
    return -(_e136);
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
    let _e142 = r_1;
    let _e143 = r_1;
    let _e145 = along_1;
    let _e146 = along_1;
    closest = sqrt(max(0f, ((_e142 * _e143) - (_e145 * _e146))));
    let _e154 = along_1;
    q = (abs(_e154) * 20.2202f);
    let _e159 = along_1;
    if (_e159 >= 0f) {
        {
            let _e162 = unit;
            let _e164 = r_1;
            let _e169 = invH;
            let _e174 = q;
            let _e177 = q;
            let _e180 = q;
            let _e189 = along_1;
            let _e190 = along_1;
            let _e192 = r_1;
            let _e193 = r_1;
            return (((_e162 * exp((-(max(0f, (_e164 - 1f))) * _e169))) / (1f + (_e174 * (1.12838f + ((0.64f * _e177) / (1f + _e180)))))) * sqrt(max(0f, (1f - ((_e189 * _e190) / (_e192 * _e193))))));
        }
    }
    let _e200 = closest;
    if (_e200 > 1.015f) {
        return 0f;
    }
    let _e205 = q;
    let _e208 = q;
    let _e210 = q;
    incoming = tanh(min(10f, (_e205 * (1.12838f + ((0.086f * _e208) * _e210)))));
    let _e217 = unit;
    let _e219 = incoming;
    let _e223 = closest;
    let _e228 = invH;
    return ((_e217 * (1f + _e219)) * exp((-(max(0f, (_e223 - 1f))) * _e228)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e137 = lamp_1;
    let _e141 = ray_1;
    let _e142 = lamp_1;
    let _e148 = ray_1;
    let _e149 = lamp_1;
    let _e153 = lamp_1;
    return (((_e137.w > 0f) && (dot(_e141, _e142.xyz) > 0f)) && (length(cross(_e148, _e149.xyz)) < _e153.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e135 = ray_3;
    let _e136 = foregroundA;
    let _e137 = eclipsed(_e135, _e136);
    let _e138 = ray_3;
    let _e139 = foregroundB;
    let _e140 = eclipsed(_e138, _e139);
    if (_e137 || _e140) {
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
    let _e139 = uv_7;
    let _e142 = uv_7;
    let _e149 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e139.x), clamp(_e142.y, 0f, 1f)), 0f);
    field = _e149;
    let _e152 = field;
    let _e158 = field;
    return (((2f * _e152.xyz) - vec3(1f)) * _e158.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e143 = density_1;
    let _e148 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e143) * (1f - smoothstep(0.76f, 1f, _e148)));
    let _e153 = density_1;
    let _e155 = tracer_1;
    let _e157 = edge;
    let _e160 = sat((_e153 + ((0.24f * _e155) * _e157)));
    return _e160;
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e139 = a_7;
    c = cos(_e139);
    let _e142 = a_7;
    s_2 = sin(_e142);
    let _e145 = c;
    let _e146 = s_2;
    let _e147 = s_2;
    let _e149 = c;
    return mat2x2<f32>(vec2<f32>(_e145, _e146), vec2<f32>(-(_e147), _e149));
}

fn stormOffset(uv_8: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_9 = uv_8;
    center_1 = center;
    axes_1 = axes;
    let _e143 = uv_9;
    let _e144 = center_1;
    p_10 = (_e143 - _e144);
    let _e148 = p_10;
    let _e150 = p_10;
    p_10.x = (_e148.x - round(_e150.x));
    let _e154 = p_10;
    let _e155 = axes_1;
    return (_e154 / _e155);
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
    let _e145 = uv_11;
    let _e146 = origin_1;
    let _e147 = axes_3;
    let _e148 = stormOffset(_e145, _e146, _e147);
    p_11 = _e148;
    let _e150 = p_11;
    r_5 = length(_e150);
    let _e153 = phase_1;
    let _e154 = turn(_e153);
    let _e155 = p_11;
    core = (_e154 * _e155);
    let _e158 = phase_1;
    let _e162 = phase_1;
    let _e165 = r_5;
    let _e173 = turn(((sin(_e158) * 0.31f) + (sin(((_e162 * 2f) + (_e165 * 7f))) * 0.076f)));
    let _e174 = p_11;
    rim = (_e173 * _e174);
    let _e177 = rim;
    let _e178 = core;
    let _e182 = r_5;
    diff = mix(_e177, _e178, vec2((1f - smoothstep(0.46f, 1.03f, _e182))));
    let _e188 = uv_11;
    let _e189 = diff;
    let _e190 = p_11;
    let _e192 = axes_3;
    let _e197 = r_5;
    let _e198 = r_5;
    return (_e188 + (((_e189 - _e190) * _e192) * (1f - smoothstep(0.24f, 1.15f, (_e197 * _e198)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e140 = t_1;
    a_8 = (fract((_e140 + 0.5f)) - 0.5f);
    let _e149 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e149));
    let _e152 = a_8;
    let _e153 = t_1;
    return vec2<f32>(_e152, (fract(_e153) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e142 = u_1;
    let _e148 = u_1;
    return vec2<f32>(cos((6.2831855f * _e142)), sin((6.2831855f * _e148)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e139 = lat_1;
    x_3 = abs(_e139);
    let _e145 = lat_1;
    west = (-9f - (5f * cos((_e145 * 13f))));
    let _e153 = x_3;
    let _e158 = sq(((_e153 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e158)));
    let _e165 = x_3;
    let _e170 = sq(((_e165 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e170)));
    let _e175 = west;
    let _e176 = east;
    let _e178 = polar;
    return ((_e175 + _e176) + _e178);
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
    let _e141 = uv_13;
    phi = (PI * (_e141.y - 0.5f));
    let _e147 = weatherTime;
    t_2 = (_e147 / dayLength);
    let _e151 = phi;
    cosLat = max(0.22f, cos(_e151));
    let _e155 = phi;
    let _e156 = earthJet(_e155);
    zonal = _e156;
    let _e158 = uv_13;
    let _e160 = parallelCircle(_e158.x);
    unit_1 = _e160;
    let _e162 = unit_1;
    let _e165 = phi;
    let _e168 = t_2;
    let _e174 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e162 * 0.024f) + vec2<f32>((_e165 * 0.093f), (_e168 * 0.002f))), 0f);
    eddy = (_e174.yz - vec2(0.5f));
    let _e180 = phi;
    let _e183 = unit_1;
    let _e188 = t_2;
    wave = sin((((_e180 * 16f) + (_e183.y * 4f)) + (_e188 * 0.81f)));
    let _e194 = zonal;
    let _e195 = eddy;
    let _e202 = cosLat;
    let _e205 = wave;
    let _e207 = eddy;
    wind = vec2<f32>((((_e194 + (_e195.x * 12f)) * 0.002156f) / _e202), (((0.57f * _e205) + _e207.y) * 0.019f));
    let _e214 = uv_13;
    let _e215 = wind;
    let _e216 = age_1;
    q_1 = (_e214 - (_e215 * _e216));
    let _e220 = q_1;
    let _e222 = t_2;
    let _e225 = phi;
    let _e232 = t_2;
    let _e235 = unit_1;
    q_1 = (_e220 + vec2<f32>((0.00067f * cos(((_e222 * 5.2f) + (_e225 * 14f)))), (0.0012f * sin(((_e232 * 4.6f) + (_e235.x * 13f))))));
    let _e244 = q_1;
    let _e251 = t_2;
    let _e255 = vortex(_e244, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e251) * 1.94f));
    q_1 = _e255;
    let _e256 = q_1;
    let _e263 = t_2;
    let _e267 = vortex(_e256, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e263) * 2.83f));
    q_1 = _e267;
    let _e268 = q_1;
    let _e275 = t_2;
    let _e278 = vortex(_e268, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e275 * 2.22f));
    q_1 = _e278;
    let _e279 = q_1;
    return _e279;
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
    let _e141 = uv_15;
    phi_1 = (PI * (_e141.y - 0.5f));
    let _e147 = uv_15;
    let _e149 = parallelCircle(_e147.x);
    unit_2 = _e149;
    let _e152 = phi_1;
    let _e155 = unit_2;
    let _e160 = unit_2;
    let _e164 = weatherTime;
    wave_1 = sin(((((21f * _e152) + (3.3f * _e155.y)) + (7.7f * _e160.x)) + (_e164 * 0.000035f)));
    let _e170 = phi_1;
    let _e171 = earthJet(_e170);
    jet = _e171;
    let _e173 = jet;
    let _e183 = jet;
    jump = ((clamp((_e173 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e183));
    let _e187 = uv_15;
    let _e188 = jet;
    let _e189 = jump;
    let _e194 = phi_1;
    let _e199 = wave_1;
    let _e202 = age_3;
    let _e206 = wave_1;
    return ((_e187 - (vec2<f32>((((_e188 + _e189) * 0.002156f) / max(0.24f, cos(_e194))), (0.009f * _e199)) * _e202)) + vec2<f32>((0.0038f * _e206), 0.0015f));
}

fn cycloneOffset(uv_16: vec2<f32>) -> vec3<f32> {
    var uv_17: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_17 = uv_16;
    let _e141 = uv_17;
    let _e145 = uv_17;
    let _e150 = uv_17;
    let _e155 = uv_17;
    if ((((_e141.x > 0.62f) && (_e145.x < 0.717f)) && (_e150.y > 0.54f)) && (_e155.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e163 = uv_17;
        let _e167 = uv_17;
        let _e172 = uv_17;
        let _e177 = uv_17;
        if ((((_e163.x > 0.31f) && (_e167.x < 0.391f)) && (_e172.y > 0.551f)) && (_e177.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e185 = uv_17;
            let _e189 = uv_17;
            let _e194 = uv_17;
            let _e199 = uv_17;
            if ((((_e185.x > 0.834f) && (_e189.x < 0.952f)) && (_e194.y > 0.532f)) && (_e199.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e207 = uv_17;
                let _e211 = uv_17;
                let _e216 = uv_17;
                let _e221 = uv_17;
                if ((((_e207.x > 0.68f) && (_e211.x < 0.78f)) && (_e216.y > 0.361f)) && (_e221.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e231 = weatherTime;
    t_3 = (_e231 / dayLength);
    let _e237 = t_3;
    let _e243 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e237))), (0.0032f * sin((1.58f * _e243))));
    let _e250 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e250.y - 0.5f)))), 20015f) / vec2(438f));
    let _e263 = uv_17;
    let _e264 = origin_2;
    let _e266 = movement;
    let _e268 = scale_4;
    let _e269 = (((_e263 - _e264) - _e266) * _e268);
    let _e270 = origin_2;
    if (_e270.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e278 = local_3;
    return vec3<f32>(_e269.x, _e269.y, _e278);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e142 = p_13;
    let _e150 = mip_1;
    let _e151 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e142 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e150);
    return (_e151.xy - vec2(0.5f));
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
    let _e142 = local_5;
    let _e144 = local_5;
    let _e146 = local_5;
    u_2 = vec2<f32>(_e142.x, (_e144.y * _e146.z));
    let _e151 = u_2;
    r_6 = length(_e151);
    let _e154 = r_6;
    if (_e154 > 1.16f) {
        return vec4(0f);
    }
    let _e159 = weatherTime;
    t_4 = (_e159 / dayLength);
    let _e162 = u_2;
    let _e164 = u_2;
    theta = atan2(_e162.y, (_e164.x + 0.0000001f));
    let _e172 = t_4;
    let _e175 = r_6;
    let _e181 = turn(((-5.4f * _e172) + (1.61f * log((_e175 + 0.056f)))));
    let _e182 = u_2;
    a_9 = (_e181 * _e182);
    let _e186 = t_4;
    let _e191 = weatherAge((_e186 / 0.016f), (&mixing));
    age_4 = (_e191 * 0.016f);
    let _e197 = r_6;
    let _e198 = r_6;
    spin = (73f / (1f + ((_e197 * _e198) * 69f)));
    let _e205 = age_4;
    let _e208 = spin;
    let _e210 = turn((-(_e205.x) * _e208));
    let _e211 = a_9;
    b_1 = (_e210 * _e211);
    let _e214 = age_4;
    let _e217 = spin;
    let _e219 = turn((-(_e214.y) * _e217));
    let _e220 = a_9;
    c_1 = (_e219 * _e220);
    let _e225 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e225) * 0.027f)));
    let _e232 = a_9;
    let _e235 = mip_2;
    let _e236 = cycloneTexture((_e232 * 6.4f), _e235);
    outer = _e236;
    let _e240 = t_4;
    let _e242 = turn((-3.9f * _e240));
    let _e243 = u_2;
    let _e247 = mip_2;
    let _e248 = cycloneTexture(((_e242 * _e243) * 9f), _e247);
    squall = _e248;
    let _e251 = b_1;
    let _e254 = outer;
    let _e257 = mip_2;
    let _e258 = cycloneTexture(((17f * _e251) + (0.91f * _e254)), _e257);
    let _e260 = c_1;
    let _e263 = outer;
    let _e266 = mip_2;
    let _e267 = cycloneTexture(((17f * _e260) + (0.91f * _e263)), _e266);
    let _e268 = mixing;
    tower = mix(_e258, _e267, vec2(_e268));
    let _e272 = b_1;
    let _e275 = tower;
    let _e279 = mip_2;
    let _e280 = cycloneTexture(((_e272 * 53f) + (_e275 * 2f)), _e279);
    let _e281 = c_1;
    let _e284 = tower;
    let _e288 = mip_2;
    let _e289 = cycloneTexture(((_e281 * 53f) + (_e284 * 2f)), _e288);
    let _e290 = mixing;
    lobe = mix(_e280, _e289, vec2(_e290));
    let _e295 = a_9;
    let _e298 = lobe;
    let _e302 = tower;
    let _e305 = mip_2;
    let _e308 = cycloneTexture((((142f * _e295) + (2.6f * _e298)) + (2.1f * _e302)), (_e305 + 0.07f));
    fine = _e308;
    let _e312 = footprintKm_1;
    if (_e312 < 6f) {
        {
            let _e316 = a_9;
            let _e319 = lobe;
            let _e323 = fine;
            let _e327 = footprintKm_1;
            let _e335 = cycloneTexture((((461f * _e316) + (1.79f * _e319)) + (1.35f * _e323)), clamp(log2((max(0.001f, _e327) * 0.89f)), 0f, 3f));
            cu = _e335;
            let _e337 = cu;
            let _e341 = cu;
            let _e349 = footprintKm_1;
            curl = (((_e337.x * 0.29f) + (_e341.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e349)));
            let _e353 = footprintKm_1;
            if (_e353 < 1.6f) {
                {
                    let _e357 = cu;
                    let _e360 = fine;
                    detailOffset = ((1.63f * _e357) + (1.17f * _e360));
                    let _e365 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e365) * 1.72f)), 0f, 2f);
                    let _e375 = b_1;
                    let _e377 = detailOffset;
                    let _e379 = tuftMip;
                    let _e380 = cycloneTexture(((1216f * _e375) + _e377), _e379);
                    let _e382 = c_1;
                    let _e384 = detailOffset;
                    let _e386 = tuftMip;
                    let _e387 = cycloneTexture(((1216f * _e382) + _e384), _e386);
                    let _e388 = mixing;
                    tuft = mix(_e380, _e387, vec2(_e388));
                    let _e392 = curl;
                    let _e393 = tuft;
                    let _e400 = footprintKm_1;
                    curl = (_e392 + ((_e393.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e400))));
                }
            }
        }
    }
    let _e406 = outer;
    let _e410 = tower;
    let _e415 = lobe;
    let _e420 = fine;
    billow = ((((0.54f * _e406.x) + (0.42f * _e410.y)) + (0.29f * _e415.x)) + (0.17f * _e420.x));
    let _e426 = tower;
    let _e430 = lobe;
    let _e435 = fine;
    cell = (((0.43f * _e426.x) + (0.43f * _e430.y)) + (0.28f * _e435.y));
    let _e440 = r_6;
    let _e443 = outer;
    let _e448 = tower;
    let _e453 = squall;
    let _e459 = lobe;
    stormRadius = ((_e440 * (((1f + (0.14f * _e443.y)) + (0.13f * _e448.x)) + (0.23f * _e453.x))) + (0.014f * _e459.x));
    let _e464 = theta;
    let _e466 = t_4;
    let _e470 = r_6;
    let _e477 = outer;
    let _e482 = tower;
    phase_2 = ((((_e464 - (5.4f * _e466)) + (1.91f * log((_e470 + 0.054f)))) + (0.69f * _e477.x)) + (0.25f * _e482.x));
    let _e488 = phase_2;
    let _e496 = phase_2;
    let _e499 = r_6;
    let _e507 = phase_2;
    bands = (((0.52f * sin(((_e488 * 3f) + 1.48f))) + (0.28f * sin(((_e496 * 5f) + (_e499 * 7f))))) + (0.18f * sin(((_e507 * 7f) + 0.4f))));
    let _e516 = bands;
    let _e519 = billow;
    let _e523 = squall;
    spiral = (((_e516 * 0.154f) + (_e519 * 0.63f)) + (_e523.y * 0.16f));
    let _e529 = stormRadius;
    let _e534 = sq(((_e529 - 0.084f) / 0.047f));
    eyewall = exp(-(_e534));
    let _e541 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e541)) * 0.53f);
    let _e548 = central;
    let _e550 = spiral;
    let _e553 = eyewall;
    let _e557 = curl;
    density_2 = ((((0.31f + _e548) + _e550) + (0.39f * _e553)) + (0.39f * _e557));
    let _e563 = density_2;
    let _e565 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e563 - (0.21f * _e565)));
    let _e572 = stormRadius;
    let _e575 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e572 + (0.21f * min(0.32f, (_e575 / cycloneKm)))));
    let _e585 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e585));
    let _e591 = cell;
    let _e595 = billow;
    let _e599 = eyewall;
    let _e603 = spiral;
    let _e606 = curl;
    let _e609 = squall;
    shade = ((((((0.37f + (0.47f * _e591)) + (0.29f * _e595)) + (0.075f * _e599)) + (0.11f * _e603)) + _e606) + (0.21f * _e609.x));
    let _e614 = weight;
    let _e615 = cloud;
    let _e616 = eye;
    let _e618 = shade;
    let _e619 = sat(_e618);
    let _e620 = eyewall;
    let _e621 = eye;
    return vec4<f32>(_e614, (_e615 * _e616), _e619, (_e620 * _e621));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e140 = lat_3;
    a_10 = abs(_e140);
    let _e143 = giantType;
    if (_e143 == 0i) {
        {
            let _e147 = a_10;
            let _e150 = sq((_e147 / 0.164f));
            let _e155 = a_10;
            let _e160 = sq(((_e155 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e150))) + (48f * exp(-(_e160))));
            let _e168 = a_10;
            let _e173 = sq(((_e168 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e173)));
            let _e179 = a_10;
            let _e187 = lat_3;
            temperate = ((58f * sin(((_e179 * 35f) - 1.4f))) + (27f * sin(((_e187 * 63f) + 0.5f))));
            let _e196 = direct;
            let _e197 = west_1;
            let _e199 = temperate;
            let _e202 = a_10;
            return ((_e196 + _e197) + (_e199 * smoothstep(0.25f, 0.55f, _e202)));
        }
    }
    let _e206 = giantType;
    if (_e206 == 1i) {
        let _e210 = a_10;
        let _e213 = sq((_e210 / 0.31f));
        let _e218 = lat_3;
        let _e225 = lat_3;
        return (((408f * exp(-(_e213))) + (73f * cos((_e218 * 26f)))) + (34f * sin((_e225 * 55f))));
    }
    let _e231 = giantType;
    if (_e231 == 2i) {
        let _e239 = a_10;
        let _e245 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e239))) + (21f * sin((18f * _e245))));
    }
    let _e250 = giantType;
    if (_e250 == 3i) {
        let _e258 = a_10;
        let _e264 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e258))) + (81f * sin((14f * _e264))));
    }
    let _e269 = giantType;
    if (_e269 == 4i) {
        let _e273 = a_10;
        let _e276 = sq((_e273 / 0.61f));
        let _e282 = lat_3;
        return ((2850f * exp(-(_e276))) + (361f * cos((11f * _e282))));
    }
    let _e287 = giantType;
    if (_e287 == 10i) {
        let _e291 = a_10;
        let _e294 = sq((_e291 / 0.68f));
        let _e300 = lat_3;
        return ((2070f * exp(-(_e294))) + (344f * cos((17f * _e300))));
    }
    let _e305 = giantType;
    if (_e305 == 11i) {
        let _e309 = a_10;
        let _e312 = sq((_e309 / 0.31f));
        let _e317 = lat_3;
        let _e324 = lat_3;
        return (((253f * exp(-(_e312))) + (83f * sin((_e317 * 26f)))) + (51f * cos((_e324 * 43f))));
    }
    let _e330 = giantType;
    if (_e330 == 9i) {
        let _e334 = lat_3;
        let _e342 = lat_3;
        let _e350 = lat_3;
        return (((92f * cos(((_e334 * 24f) + 0.57f))) + (57f * sin((_e342 * 53f)))) + (37f * cos((11f * _e350))));
    }
    let _e355 = giantType;
    k = (f32(_e355) - 4f);
    let _e361 = lat_3;
    let _e363 = k;
    let _e366 = k;
    let _e373 = lat_3;
    let _e375 = k;
    let _e384 = a_10;
    let _e387 = sq((_e384 / 0.26f));
    return (((248f * cos(((_e361 * (9f + _e363)) + (_e366 * 0.35f)))) + (87f * sin((_e373 * (24f + (_e375 * 3f)))))) + (147f * exp(-(_e387))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    let _e139 = giantType;
    if (_e139 == 0i) {
        local_11 = 2.45f;
    } else {
        let _e143 = giantType;
        if (_e143 == 1i) {
            local_10 = 0.94f;
        } else {
            let _e147 = giantType;
            if (_e147 == 2i) {
                local_9 = 0.71f;
            } else {
                let _e151 = giantType;
                if (_e151 == 3i) {
                    local_8 = 0.48f;
                } else {
                    let _e155 = giantType;
                    let _e158 = giantType;
                    if ((_e155 == 4i) || (_e158 == 10i)) {
                        local_7 = 0.37f;
                    } else {
                        let _e163 = giantType;
                        if (_e163 == 9i) {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e169 = local_6;
                        local_7 = _e169;
                    }
                    let _e171 = local_7;
                    local_8 = _e171;
                }
                let _e173 = local_8;
                local_9 = _e173;
            }
            let _e175 = local_9;
            local_10 = _e175;
        }
        let _e177 = local_10;
        local_11 = _e177;
    }
    let _e179 = local_11;
    days = _e179;
    let _e181 = weatherTime;
    let _e182 = days;
    let _e187 = weatherAge((_e181 / (dayLength * _e182)), w_1);
    let _e188 = days;
    return (_e187 * _e188);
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
    let _e142 = weatherTime;
    f_1 = (_e142 / dayLength);
    let _e145 = uv_19;
    lat_4 = ((_e145.y - 0.5f) * PI);
    let _e152 = lat_4;
    c_2 = max(0.29f, cos(_e152));
    let _e159 = uv_19;
    lon = (6.2831855f * _e159.x);
    let _e163 = lat_4;
    let _e164 = giantWind(_e163);
    u_3 = _e164;
    let _e166 = giantType;
    if (_e166 == 1i) {
        local_17 = 77f;
    } else {
        let _e170 = giantType;
        if (_e170 == 2i) {
            local_16 = -51f;
        } else {
            let _e175 = giantType;
            if (_e175 == 3i) {
                local_15 = -153f;
            } else {
                let _e180 = giantType;
                let _e183 = giantType;
                if ((_e180 == 4i) || (_e183 == 10i)) {
                    local_14 = 1070f;
                } else {
                    let _e188 = giantType;
                    if (_e188 == 9i) {
                        local_13 = 0f;
                    } else {
                        let _e192 = giantType;
                        if (_e192 > 4i) {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e198 = local_12;
                        local_13 = _e198;
                    }
                    let _e200 = local_13;
                    local_14 = _e200;
                }
                let _e202 = local_14;
                local_15 = _e202;
            }
            let _e204 = local_15;
            local_16 = _e204;
        }
        let _e206 = local_16;
        local_17 = _e206;
    }
    let _e208 = local_17;
    current = _e208;
    let _e213 = radius;
    turns = (dayLength / (6.2831855f * _e213));
    let _e217 = uv_19;
    let _e219 = parallelCircle(_e217.x);
    let _e222 = lat_4;
    let _e225 = f_1;
    let _e231 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e219 * 0.016f) + vec2<f32>((_e222 * 0.1f), (_e225 * 0.003f))), 0f);
    curl_1 = (_e231.xy - vec2(0.5f));
    let _e237 = u_3;
    let _e238 = c_2;
    let _e240 = current;
    let _e242 = curl_1;
    let _e247 = turns;
    let _e250 = curl_1;
    let _e253 = lon;
    let _e256 = lat_4;
    let _e260 = f_1;
    vel = vec2<f32>(((((_e237 / _e238) - _e240) + (_e242.x * 16f)) * _e247), (0.0024f * (_e250.y + (0.36f * sin((((_e253 * 8f) + (_e256 * 38f)) - (_e260 * 2f)))))));
    let _e270 = uv_19;
    let _e271 = vel;
    let _e272 = age_6;
    let _e275 = current;
    let _e276 = f_1;
    let _e278 = turns;
    q_2 = ((_e270 - (_e271 * _e272)) - vec2<f32>(fract(((_e275 * _e276) * _e278)), 0f));
    let _e285 = giantType;
    if (_e285 == 0i) {
        {
            let _e288 = uv_19;
            let _e295 = stormOffset(_e288, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e295;
            let _e297 = q_2;
            let _e298 = uv_19;
            let _e302 = a_11;
            q_2 = mix(_e297, _e298, vec2((1f - smoothstep(0.87f, 2.14f, length(_e302)))));
            let _e308 = q_2;
            let _e315 = f_1;
            let _e319 = vortex(_e308, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e315) * 1.82f));
            q_2 = _e319;
            let _e320 = q_2;
            let _e327 = f_1;
            let _e331 = vortex(_e320, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e327) * 1.71f));
            q_2 = _e331;
        }
    }
    let _e332 = giantType;
    if (_e332 == 9i) {
        {
            let _e335 = q_2;
            let _e342 = age_6;
            let _e346 = vortex(_e335, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e342) * 1.72f));
            q_2 = _e346;
            let _e347 = q_2;
            let _e354 = age_6;
            let _e357 = vortex(_e347, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e354 * 1.11f));
            q_2 = _e357;
            let _e358 = q_2;
            let _e365 = age_6;
            let _e369 = vortex(_e358, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e365) * 1.4f));
            q_2 = _e369;
        }
    }
    let _e370 = q_2;
    return _e370;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e140 = p_15;
    i_2 = floor(_e140);
    let _e143 = p_15;
    f_2 = fract(_e143);
    let _e146 = f_2;
    let _e147 = f_2;
    let _e151 = f_2;
    f_2 = ((_e146 * _e147) * (vec3(3f) - (2f * _e151)));
    let _e156 = i_2;
    let _e158 = f_2;
    let _e164 = i_2;
    a_12 = ((_e156.xy + _e158.xy) + (vec2<f32>(37f, 17f) * _e164.z));
    let _e169 = a_12;
    let _e177 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e169 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e179 = a_12;
    let _e188 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e179 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e190 = f_2;
    return (mix(_e177.xy, _e188.xy, vec2(_e190.z)) - vec2(0.5f));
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
    let _e144 = oval_1;
    r_7 = length(_e144);
    let _e147 = r_7;
    if (_e147 > 1.38f) {
        let _e150 = mapped_1;
        return _e150;
    }
    let _e151 = weatherTime;
    days_1 = (_e151 / dayLength);
    let _e154 = days_1;
    let _e158 = turn((-(_e154) * 1.0471976f));
    let _e159 = oval_1;
    p_16 = (_e158 * _e159);
    let _e162 = p_16;
    let _e164 = (_e162 * 2.7f);
    let _e165 = r_7;
    let _e171 = turbulentPair(vec3<f32>(_e164.x, _e164.y, (_e165 * 2.2f)));
    swell = _e171;
    let _e174 = r_7;
    let _e177 = swell;
    let _e181 = turn(((1.38f * _e174) + (0.27f * _e177.y)));
    let _e182 = p_16;
    streamline = (_e181 * _e182);
    let _e186 = swell;
    let _e189 = r_7;
    let _e191 = swell;
    let _e196 = swell;
    let _e202 = r_7;
    h = mix((0.15f * _e186.y), ((_e189 + (0.14f * _e191.x)) + (0.062f * _e196.y)), smoothstep(0.04f, 0.31f, _e202));
    let _e206 = streamline;
    let _e208 = (_e206 * 6.1f);
    let _e209 = h;
    let _e215 = turbulentPair(vec3<f32>(_e208.x, _e208.y, (_e209 * 16f)));
    flow = _e215;
    let _e217 = h;
    let _e219 = flow;
    radial = (_e217 + (0.059f * _e219.y));
    let _e224 = streamline;
    let _e227 = flow;
    let _e230 = ((_e224 * 18f) + (_e227 * 1.31f));
    let _e231 = radial;
    let _e237 = turbulentPair(vec3<f32>(_e230.x, _e230.y, (_e231 * 48f)));
    roll = _e237;
    let _e239 = radial;
    let _e241 = roll;
    radial = (_e239 + (0.014f * _e241.x));
    let _e247 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e247);
    let _e250 = flow;
    let _e254 = roll;
    let _e259 = swell;
    cloud_1 = (((_e250.x * 0.39f) + (_e254.y * 0.29f)) + (_e259.y * 0.61f));
    let _e266 = radial;
    let _e269 = flow;
    let _e277 = radial;
    let _e280 = roll;
    winds = ((0.34f * sin(((_e266 * 41f) + (_e269.x * 2.48f)))) + (0.21f * sin(((_e277 * 107f) + (_e280.x * 2.6f)))));
    let _e289 = winds;
    let _e293 = pixel_1;
    winds = (_e289 * (1f - smoothstep(0.0008f, 0.0037f, _e293)));
    let _e297 = p_16;
    let _e300 = roll;
    let _e303 = ((_e297 * 48f) + (_e300 * 2.58f));
    let _e304 = radial;
    let _e310 = turbulentPair(vec3<f32>(_e303.x, _e303.y, (_e304 * 211f)));
    filaments = _e310;
    let _e312 = radial;
    let _e317 = sq(((_e312 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e317));
    let _e321 = radial;
    let _e326 = sq(((_e321 - 0.48f) / 0.245f));
    middle = exp(-(_e326));
    let _e332 = filaments;
    let _e336 = roll;
    let _e341 = cloud_1;
    let _e346 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e332.y * 0.46f) + (_e336.x * 0.46f)) + (_e341 * 0.67f)) + (0.23f * _e346)));
    let _e361 = cloud_1;
    let _e365 = winds;
    let _e368 = sat(((0.42f + (0.74f * _e361)) + (0.17f * _e365)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e368));
    let _e372 = rust;
    let _e377 = middle;
    rust = (_e372 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e377));
    let _e380 = rust;
    let _e386 = outer_1;
    let _e389 = white;
    let _e393 = wake;
    let _e396 = sat((((0.85f * _e386) + (0.49f * _e389)) + (0.21f * _e393)));
    windColor = mix(_e380, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e396));
    let _e400 = windColor;
    let _e403 = winds;
    let _e407 = cloud_1;
    let _e411 = filaments;
    windColor = (_e400 * (((0.94f + (0.16f * _e403)) + (0.39f * _e407)) + (0.17f * _e411.x)));
    let _e416 = mapped_1;
    let _e417 = windColor;
    let _e422 = r_7;
    outflow = mix(_e416, _e417, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e422)))));
    let _e429 = outflow;
    let _e435 = outer_1;
    let _e439 = white;
    let _e444 = white;
    let _e447 = sat((((0.19f * _e435) * (0.5f + (0.69f * _e439))) + (0.26f * _e444)));
    let _e451 = r_7;
    return mix(_e429, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e447 * (1f - smoothstep(0.81f, 1.29f, _e451)))));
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
    let _e142 = q_4;
    lat_5 = ((_e142.y - 0.5f) * PI);
    let _e148 = q_4;
    let _e150 = parallelCircle(_e148.x);
    let _e151 = lat_5;
    let _e153 = (_e150 * cos(_e151));
    let _e154 = lat_5;
    p_17 = vec3<f32>(_e153.x, _e153.y, _e154);
    let _e159 = giantType;
    k_1 = f32(_e159);
    let _e162 = weatherTime;
    t_5 = (_e162 / dayLength);
    let _e165 = k_1;
    let _e168 = k_1;
    let _e172 = t_5;
    seed = vec3<f32>((_e165 * 17.16f), (_e168 * 2.49f), (0.53f * _e172));
    let _e176 = p_17;
    let _e182 = seed;
    let _e184 = turbulentPair(((_e176 * vec3<f32>(5f, 5f, 14f)) + _e182));
    a_13 = _e184;
    let _e186 = p_17;
    let _e192 = seed;
    let _e195 = a_13;
    let _e196 = a_13;
    let _e204 = turbulentPair((((_e186 * vec3<f32>(12f, 12f, 31f)) + _e192.yzx) + (vec3<f32>(_e195.x, _e195.y, _e196.x) * 1.38f)));
    b_2 = _e204;
    let _e206 = p_17;
    let _e212 = seed;
    let _e215 = a_13;
    let _e217 = b_2;
    let _e224 = b_2;
    let _e225 = a_13;
    let _e233 = turbulentPair(((((_e206 * vec3<f32>(26f, 26f, 79f)) + _e212.zxy) + (vec3<f32>(_e215.y, _e217.x, _e217.y) * 1.31f)) + (vec3<f32>(_e224.x, _e224.y, _e225.x) * 0.73f)));
    d_2 = _e233;
    let _e238 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e238));
    let _e242 = p_17;
    let _e248 = seed;
    let _e250 = d_2;
    let _e251 = b_2;
    let _e259 = b_2;
    let _e260 = a_13;
    let _e268 = turbulentPair(((((_e242 * vec3<f32>(68f, 68f, 149f)) + _e248) + (vec3<f32>(_e250.x, _e250.y, _e251.x) * 1.23f)) + (vec3<f32>(_e259.x, _e259.y, _e260.y) * 1.13f)));
    let _e269 = fade;
    e = (_e268 * _e269);
    let _e273 = d_2;
    let _e277 = e;
    fine_1 = ((0.53f * _e273.y) + (0.47f * _e277.x));
    let _e282 = detail_1;
    let _e283 = footprint_1;
    if (_e282 && (_e283 < 0.015f)) {
        {
            let _e287 = p_17;
            let _e293 = e;
            let _e294 = d_2;
            let _e302 = b_2;
            let _e303 = d_2;
            let _e311 = turbulentPair((((_e287 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e293.x, _e293.y, _e294.x) * 1.76f)) + (vec3<f32>(_e302.x, _e302.y, _e303.y) * 2.1f)));
            grain = _e311;
            let _e313 = fine_1;
            let _e314 = grain;
            let _e321 = footprint_1;
            fine_1 = (_e313 + ((_e314.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e321))));
        }
    }
    let _e326 = a_13;
    let _e330 = b_2;
    let _e335 = d_2;
    let _e340 = fine_1;
    roll_1 = ((((_e326.y * 0.53f) + (_e330.x * 0.31f)) + (_e335.x * 0.16f)) + (_e340 * 0.089f));
    let _e345 = giantType;
    if (_e345 == 1i) {
        local_21 = 0.025f;
    } else {
        let _e349 = giantType;
        if (_e349 == 2i) {
            local_20 = 0.018f;
        } else {
            let _e353 = giantType;
            if (_e353 == 3i) {
                local_19 = 0.047f;
            } else {
                let _e357 = giantType;
                if (_e357 == 4i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e363 = local_18;
                local_19 = _e363;
            }
            let _e365 = local_19;
            local_20 = _e365;
        }
        let _e367 = local_20;
        local_21 = _e367;
    }
    let _e369 = local_21;
    amp = _e369;
    let _e371 = lat_5;
    let _e372 = roll_1;
    let _e373 = amp;
    height = (_e371 + (_e372 * _e373));
    let _e377 = a_13;
    let _e381 = b_2;
    let _e386 = d_2;
    let _e391 = fine_1;
    cloud_2 = ((((_e377.x * 0.51f) + (_e381.y * 0.39f)) + (_e386.y * 0.24f)) + (_e391 * 0.25f));
    let _e396 = a_13;
    let _e400 = b_2;
    let _e405 = d_2;
    let _e410 = e;
    ice = ((((_e396.y * 0.51f) + (_e400.x * 0.49f)) + (_e405.x * 0.35f)) + (_e410.y * 0.43f));
    let _e416 = height;
    let _e417 = cloud_2;
    let _e418 = fine_1;
    let _e419 = ice;
    return vec4<f32>(_e416, _e417, _e418, _e419);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e144 = h_2;
    let _e145 = mid_1;
    let _e147 = width_2;
    let _e149 = sq(((_e144 - _e145) / _e147));
    return exp(-(_e149));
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
    let _e142 = p_19;
    x_4 = _e142.x;
    let _e145 = p_19;
    let _e149 = x_4;
    let _e155 = rolls_1;
    y = ((_e145.y + (0.33f * sin((2.61f * _e149)))) + (0.49f * _e155));
    let _e161 = x_4;
    let _e164 = sq((_e161 + 0.33f));
    let _e167 = y;
    let _e170 = sq((_e167 + 0.04f));
    head = exp(((-3.1f * _e164) - (2.3f * _e170)));
    let _e177 = x_4;
    let _e180 = sq((_e177 - 0.88f));
    let _e183 = y;
    let _e184 = sq(_e183);
    tail = exp(((-0.48f * _e180) - (7.4f * _e184)));
    let _e189 = head;
    let _e192 = rolls_1;
    let _e196 = tail;
    let _e199 = rolls_1;
    plumeTop = ((_e189 * (0.67f + (1.06f * _e192))) + (_e196 * (0.47f + (1.43f * _e199))));
    let _e207 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e207);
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
    let _e144 = sheet_1;
    height_1 = _e144.x;
    let _e147 = height_1;
    a_14 = abs(_e147);
    let _e150 = weatherTime;
    t_6 = (_e150 / dayLength);
    let _e156 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e156));
    let _e160 = a_14;
    let _e163 = lane(_e160, 0.28f, 0.036f);
    let _e165 = a_14;
    let _e168 = lane(_e165, 0.54f, 0.092f);
    let _e172 = a_14;
    let _e175 = lane(_e172, 0.79f, 0.055f);
    let _e179 = a_14;
    let _e182 = lane(_e179, 1.08f, 0.085f);
    belt_1 = (((_e163 + (0.76f * _e168)) + (0.46f * _e175)) + (0.7f * _e182));
    let _e194 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e194));
    let _e198 = col;
    let _e203 = belt_1;
    col = (_e198 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e203));
    let _e206 = col;
    let _e211 = bands_2;
    let _e217 = sheet_1;
    let _e222 = sheet_1;
    col = (_e206 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e211) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e217.y)) + vec3((0.063f * _e222.z))));
    let _e228 = col;
    let _e234 = bands_2;
    let _e237 = sheet_1;
    let _e246 = a_14;
    col = mix(_e228, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e234) + (0.106f * _e237.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e246))));
    let _e254 = radius;
    speed = (dayLength / (6.2831855f * _e254));
    let _e258 = uv_21;
    let _e261 = t_6;
    let _e263 = speed;
    let _e271 = stormOffset(_e258, vec2<f32>((0.064f + ((92f * _e261) * _e263)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e271;
    let _e273 = p_20;
    let _e274 = sheet_1;
    let _e276 = sheet_1;
    let _e281 = plume(_e273, (_e274.w + (_e276.z * 0.39f)));
    white_1 = _e281;
    let _e283 = uv_21;
    let _e286 = t_6;
    let _e288 = speed;
    let _e296 = stormOffset(_e283, vec2<f32>((0.162f + ((177f * _e286) * _e288)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e296;
    let _e297 = white_1;
    let _e299 = p_20;
    let _e300 = sheet_1;
    let _e302 = plume(_e299, _e300.w);
    white_1 = (_e297 + (0.91f * _e302));
    let _e305 = col;
    let _e311 = white_1;
    let _e312 = sat(_e311);
    col = mix(_e305, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e312)));
    let _e316 = height_1;
    if (_e316 > 1.17f) {
        {
            let _e322 = uv_21;
            theta_1 = (6.2831855f * _e322.x);
            let _e326 = theta_1;
            let _e330 = (_e326 + 0.5235988f);
            sector = ((_e330 - (floor((_e330 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e346 = height_1;
            polar_1 = (1.5707964f - _e346);
            let _e349 = polar_1;
            let _e350 = sector;
            let _e354 = sheet_1;
            let _e359 = sheet_1;
            hex = (((_e349 * cos(_e350)) + (0.012f * _e354.y)) + (0.007f * _e359.w));
            let _e369 = sheet_1;
            let _e373 = sheet_1;
            let _e378 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e369.y) + (0.065f * _e373.z)) + (0.052f * _e378))));
            let _e384 = dark;
            let _e385 = col;
            let _e388 = hex;
            col = mix(_e384, _e385, vec3(smoothstep(0.189f, 0.251f, _e388)));
            let _e392 = col;
            let _e397 = hex;
            let _e400 = lane(_e397, 0.171f, 0.035f);
            col = (_e392 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e400));
            let _e403 = col;
            let _e408 = hex;
            let _e411 = lane(_e408, 0.239f, 0.008f);
            col = (_e403 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e411));
            let _e414 = col;
            let _e419 = hex;
            let _e422 = lane(_e419, 0.219f, 0.006f);
            col = (_e414 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e422));
            let _e425 = col;
            let _e430 = polar_1;
            let _e433 = lane(_e430, 0.049f, 0.016f);
            col = (_e425 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e433));
            let _e440 = sheet_1;
            let _e446 = col;
            let _e449 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e440.z * 0.14f))), _e446, vec3(smoothstep(0.012f, 0.036f, _e449)));
        }
    }
    let _e453 = col;
    return _e453;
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
    let _e144 = weatherTime;
    t_7 = (_e144 / dayLength);
    let _e147 = sheet_3;
    h_3 = _e147.x;
    let _e150 = h_3;
    a_15 = abs(_e150);
    let _e153 = giantType;
    pale = (_e153 == 2i);
    let _e157 = pale;
    if _e157 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e163 = local_22;
    let _e164 = t_7;
    let _e170 = radius;
    current_1 = (((_e163 * _e164) * dayLength) / (6.2831855f * _e170));
    let _e174 = sheet_3;
    let _e176 = sheet_3;
    rows = (_e174.y + (_e176.z * 0.42f));
    let _e182 = h_3;
    let _e185 = lane(_e182, 0.584f, 0.079f);
    let _e187 = h_3;
    let _e191 = lane(_e187, -0.73f, 0.095f);
    let _e195 = h_3;
    let _e198 = lane(_e195, 0.038f, 0.045f);
    let _e202 = h_3;
    let _e206 = lane(_e202, -0.38f, 0.043f);
    streaks = (((_e185 + (0.91f * _e191)) + (0.74f * _e198)) + (0.78f * _e206));
    let _e212 = sheet_3;
    let _e215 = sheet_3;
    let _e220 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e212.w + (0.39f * _e215.z))) * _e220);
    let _e223 = pale;
    if _e223 {
        {
            let _e226 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e226);
            let _e237 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e237));
            let _e241 = paint;
            let _e247 = bands_4;
            let _e250 = rows;
            paint = (_e241 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e247) + (1.91f * _e250))));
            let _e255 = paint;
            let _e260 = h_3;
            let _e263 = lane(_e260, 0.772f, 0.023f);
            paint = (_e255 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e263));
            let _e266 = paint;
            let _e271 = h_3;
            let _e274 = lane(_e271, 0.666f, 0.037f);
            let _e275 = h_3;
            let _e279 = lane(_e275, -0.394f, 0.116f);
            paint = (_e266 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e274 + _e279)));
            let _e283 = uv_23;
            let _e285 = current_1;
            let _e292 = stormOffset(_e283, vec2<f32>((0.096f + _e285), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e293 = sheet_3;
            let _e295 = plume(_e292, _e293.w);
            squall_1 = _e295;
            let _e297 = squall_1;
            let _e299 = uv_23;
            let _e302 = current_1;
            let _e310 = stormOffset(_e299, vec2<f32>((0.028f + (1.4f * _e302)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e311 = sheet_3;
            let _e313 = plume(_e310, _e311.z);
            squall_1 = (_e297 + (0.87f * _e313));
            let _e316 = paint;
            let _e322 = squall_1;
            let _e325 = veil;
            let _e328 = sat(((0.66f * _e322) + (0.42f * _e325)));
            return mix(_e316, vec3<f32>(0.942f, 1f, 1f), vec3(_e328));
        }
    }
    let _e341 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e341 * 7.3f))))));
    let _e350 = paint_1;
    let _e356 = bands_4;
    let _e359 = rows;
    paint_1 = (_e350 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e356) + (1.67f * _e359))));
    let _e364 = paint_1;
    let _e369 = h_3;
    let _e373 = lane(_e369, -0.44f, 0.076f);
    let _e374 = h_3;
    let _e377 = lane(_e374, 0.298f, 0.137f);
    paint_1 = (_e364 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e373 + _e377)));
    let _e381 = paint_1;
    let _e388 = a_15;
    paint_1 = (_e381 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e388)));
    let _e392 = uv_23;
    let _e394 = current_1;
    let _e398 = t_7;
    let _e408 = stormOffset(_e392, vec2<f32>((0.055f + _e394), (0.379f + (0.002f * sin((_e398 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e408;
    let _e410 = uv_23;
    let _e412 = current_1;
    let _e421 = stormOffset(_e410, vec2<f32>((0.183f + (_e412 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e421;
    let _e424 = p_21;
    let _e426 = p_21;
    p_21.y = (_e424.y + (_e426.x * 0.15f));
    let _e431 = p_21;
    let _e433 = q_5;
    dark_1 = min(length(_e431), length(_e433));
    let _e437 = t_7;
    let _e440 = turn((_e437 * 1.38f));
    let _e441 = p_21;
    let _e444 = ((_e440 * _e441) * 2.7f);
    let _e446 = t_7;
    let _e451 = noise3_(vec3<f32>(_e444.x, _e444.y, (0.35f * _e446)));
    eddy_1 = (_e451 - 0.5f);
    let _e458 = dark_1;
    let _e460 = rows;
    let _e464 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e458 + (0.21f * _e460)) + (0.21f * _e464))));
    let _e470 = paint_1;
    let _e476 = eddy_1;
    let _e481 = rows;
    let _e485 = eye_1;
    paint_1 = mix(_e470, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e476))) + vec3((0.062f * _e481))), vec3((_e485 * 0.89f)));
    let _e490 = p_21;
    let _e500 = sheet_3;
    let _e503 = sheet_3;
    let _e507 = plume(((_e490 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e500.w + (0.31f * _e503.z)));
    companion_1 = _e507;
    let _e509 = companion_1;
    let _e511 = p_21;
    let _e522 = sheet_3;
    let _e526 = sheet_3;
    let _e530 = plume(((_e511 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e522.z) + (0.37f * _e526.w)));
    companion_1 = (_e509 + (0.92f * _e530));
    let _e533 = companion_1;
    let _e535 = p_21;
    let _e546 = sheet_3;
    let _e549 = sheet_3;
    let _e553 = plume(((_e535 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e546.z - (0.22f * _e549.w)));
    companion_1 = (_e533 + (0.56f * _e553));
    let _e556 = companion_1;
    let _e558 = q_5;
    let _e568 = sheet_3;
    let _e570 = plume(((_e558 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e568.y);
    companion_1 = (_e556 + (0.72f * _e570));
    let _e573 = p_21;
    let _e576 = t_7;
    lee = (_e573 - vec2<f32>((0.43f + (0.061f * sin((_e576 * 2.7f)))), -0.956f));
    let _e587 = lee;
    let _e590 = lee;
    let _e594 = t_7;
    let _e602 = sheet_3;
    band = ((_e587.y + (0.161f * sin(((_e590.x * 3.1f) + (_e594 * 0.18f))))) + (0.196f * _e602.z));
    let _e607 = lee;
    let _e613 = sq(((_e607.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e613));
    let _e617 = band;
    let _e620 = lane(_e617, 0.022f, 0.068f);
    let _e622 = band;
    let _e626 = lane(_e622, -0.129f, 0.042f);
    let _e630 = band;
    let _e633 = lane(_e630, 0.202f, 0.036f);
    cloud_3 = ((_e620 + (0.58f * _e626)) + (0.45f * _e633));
    let _e637 = cloud_3;
    let _e638 = tail_1;
    let _e642 = sheet_3;
    let _e645 = sheet_3;
    cloud_3 = (_e637 * (_e638 * smoothstep(-0.28f, 0.2f, (_e642.w + (0.43f * _e645.z)))));
    let _e652 = tail_1;
    let _e653 = band;
    let _e656 = lane(_e653, 0.121f, 0.121f);
    shadow = (_e652 * _e656);
    let _e659 = uv_23;
    let _e662 = current_1;
    let _e670 = stormOffset(_e659, vec2<f32>((0.411f + (1.57f * _e662)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e670;
    let _e672 = high;
    let _e673 = sheet_3;
    let _e676 = sheet_3;
    let _e680 = plume(_e672, (_e673.w + (0.14f * _e676.z)));
    thread = _e680;
    let _e682 = thread;
    let _e684 = high;
    let _e693 = sheet_3;
    let _e695 = plume(((_e684 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e693.z);
    thread = (_e682 + (0.42f * _e695));
    let _e698 = paint_1;
    let _e701 = shadow;
    let _e705 = veil;
    paint_1 = (_e698 * ((1f - (0.206f * _e701)) - (0.124f * _e705)));
    let _e709 = paint_1;
    let _e715 = companion_1;
    let _e718 = veil;
    let _e722 = cloud_3;
    let _e726 = thread;
    let _e729 = sat(((((0.89f * _e715) + (0.66f * _e718)) + (0.74f * _e722)) + (0.89f * _e726)));
    return mix(_e709, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e729));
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
    let _e144 = giantType;
    k_2 = (f32(_e144) - 4f);
    let _e150 = sheet_5;
    let _e156 = sheet_5;
    let _e161 = bands_6;
    let _e165 = sheet_5;
    let _e168 = k_2;
    let _e171 = k_2;
    pattern = ((((0.48f + (_e150.y * 0.63f)) + (0.15f * _e156.z)) + (0.32f * _e161)) + (0.172f * sin(((_e165.x * (12f + _e168)) + _e171))));
    let _e179 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e179);
    let _e192 = giantType;
    if (_e192 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e203 = giantType;
    if (_e203 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e214 = giantType;
    if (_e214 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e225 = dark_2;
    let _e226 = high_1;
    let _e227 = bright;
    dust = mix(_e225, _e226, vec3(_e227));
    let _e231 = dust;
    let _e238 = pattern;
    let _e239 = sheet_5;
    dust = (_e231 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e238 + (_e239.w * 0.36f)))));
    let _e247 = giantType;
    if (_e247 == 4i) {
        {
            let _e253 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e253);
            let _e258 = day;
            let _e262 = sheet_5;
            let _e267 = bands_6;
            heat = (((0.28f + (0.63f * _e258)) + (0.39f * _e262.y)) + (0.12f * _e267));
            let _e279 = heat;
            let _e280 = sat(_e279);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e280));
            let _e283 = dust;
            let _e290 = heat;
            let _e291 = sheet_5;
            dust = (_e283 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e290 + (_e291.w * 0.16f)))));
            let _e299 = dust;
            let _e305 = bright;
            let _e311 = day;
            dust = mix(_e299, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e305))), vec3((0.54f * (1f - _e311))));
        }
    }
    let _e316 = dust;
    return _e316;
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
    let _e144 = giantType;
    ice_1 = (_e144 == 3i);
    let _e148 = tint_1;
    dye = sqrt(_e148);
    let _e151 = sheet_7;
    lat_6 = _e151.x;
    let _e154 = mwStorm;
    seed_1 = fract((_e154.z * 411.61f));
    let _e162 = bands_8;
    let _e166 = sheet_7;
    let _e171 = sheet_7;
    let _e176 = lat_6;
    let _e178 = seed_1;
    let _e183 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e162)) + (0.65f * _e166.y)) + (0.21f * _e171.z)) + (0.134f * sin(((_e176 * (14f + (_e178 * 8f))) + (_e183 * 27f)))));
    let _e191 = ice_1;
    if _e191 {
        let _e196 = dye;
        let _e202 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e196 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e202));
    } else {
        let _e209 = dye;
        let _e215 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e209 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e215));
    }
    let _e219 = local_23;
    deep = _e219;
    let _e221 = dye;
    let _e224 = ice_1;
    if _e224 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e228 = local_24;
    high_2 = mix(_e221, vec3(1f), vec3(_e228));
    let _e232 = deep;
    let _e233 = high_2;
    let _e237 = pattern_1;
    paint_2 = mix(_e232, _e233, vec3(smoothstep(-0.19f, 1.08f, _e237)));
    let _e242 = paint_2;
    let _e249 = pattern_1;
    let _e251 = sheet_7;
    paint_2 = (_e242 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e249 + (0.35f * _e251.w)))));
    let _e258 = mwStorm;
    hemisphere = sign((_e258.y - 0.5f));
    let _e264 = mwStorm;
    let _e269 = seed_1;
    axes_4 = (_e264.z * vec2<f32>(1f, (1.16f + (0.42f * _e269))));
    let _e275 = uv_25;
    let _e276 = mwStorm;
    let _e278 = axes_4;
    let _e279 = stormOffset(_e275, _e276.xy, _e278);
    p_22 = _e279;
    let _e282 = p_22;
    let _e284 = hemisphere;
    p_22.y = (_e282.y * _e284);
    let _e286 = weatherTime;
    timeDays = (_e286 / dayLength);
    let _e289 = p_22;
    let _e294 = p_22;
    if ((abs(_e289.x) < 4.4f) && (abs(_e294.y) < 3.7f)) {
        {
            let _e300 = timeDays;
            let _e302 = seed_1;
            phase_3 = (_e300 * (1.13f + (_e302 * 0.78f)));
            let _e308 = p_22;
            q_6 = ((_e308 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e318 = p_22;
            let _e320 = (_e318 * 2.35f);
            let _e322 = timeDays;
            let _e327 = turbulentPair(vec3<f32>(_e320.x, _e320.y, (0.27f * _e322)));
            curl_2 = _e327;
            let _e329 = p_22;
            let _e331 = curl_2;
            r_8 = length((_e329 + (0.11f * _e331)));
            let _e336 = q_6;
            let _e338 = curl_2;
            s_3 = length((_e336 - (0.19f * _e338)));
            let _e343 = phase_3;
            let _e345 = r_8;
            let _e348 = turn((_e343 + (0.98f * _e345)));
            let _e349 = p_22;
            flow_1 = (_e348 * _e349);
            let _e352 = phase_3;
            let _e357 = s_3;
            let _e360 = turn(((-(_e352) * 1.57f) - (1.42f * _e357)));
            let _e361 = q_6;
            eddy_2 = (_e360 * _e361);
            let _e364 = flow_1;
            let _e366 = (_e364 * 5.2f);
            let _e368 = timeDays;
            let _e374 = curl_2;
            let _e375 = (1.3f * _e374);
            let _e376 = seed_1;
            let _e381 = turbulentPair((vec3<f32>(_e366.x, _e366.y, (0.43f * _e368)) + vec3<f32>(_e375.x, _e375.y, _e376)));
            channels = _e381;
            let _e383 = channels;
            let _e386 = flow_1;
            let _e388 = (_e386 * 16.3f);
            let _e390 = channels;
            let _e396 = turbulentPair(vec3<f32>(_e388.x, _e388.y, (1.7f * _e390.y)));
            rolls_2 = (_e383.x + (0.42f * _e396.y));
            let _e403 = sheet_7;
            let _e408 = rolls_2;
            haze = ((0.61f + (0.21f * _e403.w)) + (0.53f * _e408));
            let _e412 = ice_1;
            if _e412 {
                let _e413 = deep;
                local_25 = (_e413 * 0.61f);
            } else {
                let _e416 = deep;
                let _e425 = seed_1;
                local_25 = mix((_e416 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e425))));
            }
            let _e431 = local_25;
            core_1 = _e431;
            let _e433 = core_1;
            let _e434 = high_2;
            let _e437 = rolls_2;
            let _e442 = r_8;
            let _e444 = rolls_2;
            eye_2 = mix(_e433, _e434, vec3(((0.23f + (0.24f * _e437)) + (0.12f * sin(((18f * _e442) + (_e444 * 3.4f)))))));
            let _e454 = r_8;
            let _e457 = rolls_2;
            let _e461 = lane(_e454, (0.91f + (0.045f * _e457)), 0.164f);
            let _e463 = r_8;
            let _e466 = sheet_7;
            let _e471 = lane(_e463, (1.23f + (0.052f * _e466.w)), 0.094f);
            crown = (_e461 + (0.54f * _e471));
            let _e475 = paint_2;
            let _e476 = eye_2;
            let _e480 = r_8;
            let _e482 = rolls_2;
            paint_2 = mix(_e475, _e476, vec3((1f - smoothstep(0.69f, 1.1f, (_e480 + (0.079f * _e482))))));
            let _e489 = high_2;
            bright_1 = mix(_e489, vec3(1f), vec3(0.73f));
            let _e496 = paint_2;
            let _e497 = bright_1;
            let _e498 = crown;
            let _e499 = haze;
            let _e502 = r_8;
            let _e505 = lane(_e502, 0.43f, 0.09f);
            let _e508 = sat(((_e498 * _e499) + (0.21f * _e505)));
            paint_2 = mix(_e496, _e497, vec3(_e508));
            let _e511 = eddy_2;
            let _e513 = (_e511 * 5.4f);
            let _e515 = timeDays;
            let _e520 = turbulentPair(vec3<f32>(_e513.x, _e513.y, (0.39f * _e515)));
            spin_1 = _e520.x;
            let _e523 = paint_2;
            let _e524 = deep;
            let _e529 = s_3;
            let _e531 = spin_1;
            paint_2 = mix(_e523, _e524, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e529 + (0.16f * _e531)))))));
            let _e539 = paint_2;
            let _e540 = bright_1;
            let _e543 = spin_1;
            let _e546 = s_3;
            let _e549 = spin_1;
            let _e553 = lane(_e546, (0.91f + (0.09f * _e549)), 0.23f);
            let _e555 = sat(((0.78f + (0.72f * _e543)) * _e553));
            paint_2 = mix(_e539, _e540, vec3(_e555));
            let _e558 = p_22;
            let _e564 = sq(((_e558.x - 1.52f) * 0.64f));
            let _e567 = p_22;
            let _e572 = curl_2;
            let _e577 = p_22;
            let _e582 = lane(_e567.y, ((-0.92f + (0.19f * _e572.y)) + (0.14f * _e577.x)), 0.13f);
            tail_2 = (exp(-(_e564)) * _e582);
            let _e585 = paint_2;
            let _e586 = bright_1;
            let _e587 = tail_2;
            let _e589 = sheet_7;
            let _e592 = sat((0.63f + _e589.w));
            paint_2 = mix(_e585, _e586, vec3((_e587 * _e592)));
        }
    }
    let _e596 = paint_2;
    return _e596;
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
    let _e144 = sheet_9;
    h_4 = _e144.x;
    let _e147 = h_4;
    let _e153 = h_4;
    let _e162 = h_4;
    let _e169 = h_4;
    rows_1 = ((((sin((_e147 * 23f)) * 0.31f) + (sin(((_e153 * 43f) + 0.7f)) * 0.221f)) + (sin((_e162 * 98f)) * 0.16f)) + (sin(((_e169 * 166f) + 0.9f)) * 0.091f));
    let _e179 = rows_1;
    let _e182 = h_4;
    let _e187 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e182 * 0.26f)), 0f);
    rows_1 = (_e179 + (0.37f * (_e187.z - 0.5f)));
    let _e193 = rows_1;
    let _e196 = h_4;
    let _e201 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e196 * 0.75f)), 0f);
    rows_1 = (_e193 + (0.18f * (_e201.y - 0.5f)));
    let _e207 = mwStorm;
    if (_e207.z > 0f) {
        let _e211 = uv_27;
        let _e212 = sheet_9;
        let _e213 = rows_1;
        let _e214 = surveyDeck(_e211, _e212, _e213);
        return _e214;
    }
    let _e215 = giantType;
    if (_e215 == 1i) {
        let _e218 = uv_27;
        let _e219 = sheet_9;
        let _e220 = rows_1;
        let _e221 = saturnClouds(_e218, _e219, _e220);
        return _e221;
    }
    let _e222 = giantType;
    let _e225 = giantType;
    if ((_e222 == 2i) || (_e225 == 3i)) {
        let _e229 = uv_27;
        let _e230 = sheet_9;
        let _e231 = rows_1;
        let _e232 = methaneClouds(_e229, _e230, _e231);
        return _e232;
    }
    let _e233 = giantType;
    if (_e233 == 10i) {
        {
            let _e238 = h_4;
            let _e245 = rows_1;
            let _e249 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e238 * 7.9f)))) + (0.32f * _e245)) + (0.61f * _e249.y));
            let _e264 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e264)));
            let _e269 = h_4;
            let _e272 = lane(_e269, 0.21f, 0.066f);
            let _e273 = h_4;
            let _e277 = lane(_e273, -0.38f, 0.13f);
            let _e279 = h_4;
            let _e282 = lane(_e279, 0.68f, 0.16f);
            jet_1 = ((_e272 + _e277) + _e282);
            let _e285 = clouds;
            let _e292 = band_1;
            let _e294 = sheet_9;
            let _e301 = jet_1;
            return mix(_e285, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e292 + (0.42f * _e294.w))) * (0.28f + (0.62f * _e301)))));
        }
    }
    let _e307 = giantType;
    if (_e307 == 11i) {
        {
            let _e312 = rows_1;
            let _e316 = sheet_9;
            let _e321 = sheet_9;
            let _e326 = h_4;
            band_2 = ((((0.57f + (0.47f * _e312)) + (0.49f * _e316.y)) + (0.19f * _e321.z)) + (0.093f * cos((_e326 * 16f))));
            let _e343 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e343)));
            let _e348 = gold;
            let _e355 = band_2;
            let _e357 = sheet_9;
            return mix(_e348, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e355 + (0.26f * _e357.w))) * 0.793f)));
        }
    }
    let _e366 = giantType;
    if (_e366 == 9i) {
        {
            let _e370 = rows_1;
            let _e375 = sheet_9;
            let _e380 = sheet_9;
            f_3 = (((0.484f + (_e370 * 0.41f)) + (0.43f * _e375.y)) + (0.11f * _e380.z));
            let _e395 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e395)));
            let _e400 = ice_2;
            let _e407 = f_3;
            ice_2 = mix(_e400, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e407)));
            let _e413 = h_4;
            let _e417 = sheet_9;
            let _e425 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e413 * 13f) + (0.53f * _e417.w)))) * smoothstep(0.06f, 0.68f, abs(_e425)));
            let _e430 = ice_2;
            let _e437 = f_3;
            let _e442 = brass;
            return mix(_e430, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e437))), vec3((0.62f * _e442)));
        }
    }
    let _e446 = giantType;
    if (_e446 == 0i) {
        {
            let _e449 = h_4;
            a_16 = abs(_e449);
            let _e452 = a_16;
            let _e455 = lane(_e452, 0.22f, 0.077f);
            let _e457 = a_16;
            let _e460 = lane(_e457, 0.49f, 0.088f);
            let _e464 = a_16;
            let _e467 = lane(_e464, 0.81f, 0.053f);
            b_3 = ((_e455 + (0.69f * _e460)) + (0.49f * _e467));
            let _e480 = b_3;
            let _e485 = rows_1;
            let _e488 = sheet_9;
            let _e493 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e480))) + vec3((((0.14f * _e485) + (0.24f * _e488.y)) + (0.11f * _e493.z))));
        }
    }
    let _e499 = sheet_9;
    let _e500 = rows_1;
    let _e501 = mu_3;
    let _e502 = youngClouds(_e499, _e500, _e501);
    return _e502;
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
    let _e152 = p_24;
    let _e153 = frequency;
    let _e155 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e152 * _e153));
    warp = _e155.yz;
    let _e158 = p_24;
    let _e159 = shape;
    let _e162 = warp;
    let _e165 = scale_6;
    let _e166 = shape;
    let _e168 = gradient_7;
    let _e169 = fbm(((_e158 * _e159) + (4f * _e162)), (_e165 * _e166), _e168);
    return _e169;
}

fn tile(uv_28: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_29: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_29 = uv_28;
    gradient_9 = gradient_8;
    let _e143 = tileWeight;
    let _e146 = tileBody;
    if ((_e143 <= 0.001f) || (_e146 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e152 = uv_29;
    let _e153 = tileOrigin;
    p_25 = (_e152 - _e153);
    let _e157 = p_25;
    p_25.x = fract(_e157.x);
    let _e160 = p_25;
    p_25 = (_e160 * vec2<f32>(6f, 3f));
    let _e165 = tileWeight;
    let _e169 = p_25;
    let _e174 = p_25;
    (*strength) = (_e165 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e169.x - 0.5f)), abs((_e174.y - 0.5f))))));
    let _e183 = p_25;
    let _e184 = gradient_9;
    let _e185 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e183, _e184);
    tex = _e185;
    let _e188 = tex;
    let _e194 = sat(((_e188.w - 0.156863f) * 1.187f));
    tex.w = _e194;
    let _e195 = tex;
    return _e195;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e143 = p_27;
    let _e144 = gradient_11;
    let _e147 = tile(_e143, _e144, (&w_2));
    detailMap = _e147;
    let _e149 = p_27;
    let _e150 = gradient_11;
    let _e151 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e149, _e150);
    let _e153 = detailMap;
    let _e155 = w_2;
    return mix(_e151.x, _e153.w, _e155);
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
    let _e142 = p_29;
    let _e143 = gradient_13;
    let _e144 = rawCloud(_e142, _e143);
    alpha = _e144;
    let _e146 = detail_1;
    if !(_e146) {
        {
            let _e151 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e151));
            let _e155 = close;
            if (_e155 < 0.005f) {
                let _e158 = alpha;
                return _e158;
            }
            let _e163 = p_29;
            let _e164 = scale_7;
            q_7 = (_e163 * _e164);
            let _e167 = scale_7;
            let _e168 = gradient_13;
            let _e169 = noisePixels(_e167, _e168);
            pixels_3 = _e169;
            let _e171 = q_7;
            let _e172 = pixels_3;
            let _e173 = noise(_e171, _e172);
            cell_1 = _e173;
            let _e175 = q_7;
            let _e178 = cell_1;
            let _e183 = pixels_3;
            let _e186 = noise(((_e175 * 4.3f) + vec2((_e178 * 0.71f))), (_e183 * 4.3f));
            tuft_1 = _e186;
            let _e188 = q_7;
            let _e191 = tuft_1;
            let _e196 = pixels_3;
            let _e199 = noise(((_e188 * 13.9f) + vec2((_e191 * 1.6f))), (_e196 * 13.9f));
            ripple = _e199;
            let _e201 = alpha;
            let _e203 = cell_1;
            let _e206 = tuft_1;
            let _e210 = ripple;
            let _e215 = close;
            let _e219 = alpha;
            let _e223 = sat((_e201 + ((((((0.49f * _e203) + (0.35f * _e206)) + (0.25f * _e210)) - 0.53f) * _e215) * smoothstep(0f, 0.28f, _e219))));
            return _e223;
        }
    }
    let _e224 = p_29;
    let _e228 = gradient_13;
    let _e229 = cloudDetail((_e224 * 26400f), 26400f, _e228);
    f_4 = _e229;
    let _e231 = p_29;
    let _e234 = f_4;
    let _e240 = gradient_13;
    let _e241 = cloudDetail(((_e231 * 78200f) + vec2((_e234 * 1.6f))), 78200f, _e240);
    cumulus = _e241;
    let _e243 = p_29;
    let _e246 = f_4;
    let _e252 = gradient_13;
    let _e253 = cloudDetail(((_e243 * 8700f) + vec2((_e246 * 1.4f))), 8700f, _e252);
    cells = _e253;
    let _e255 = f_4;
    let _e260 = cumulus;
    let _e266 = cells;
    d_3 = ((((_e255 - 0.5f) * 0.81f) + ((_e260 - 0.52f) * 0.69f)) + ((_e266 - 0.44f) * 0.63f));
    let _e273 = alpha;
    let _e274 = d_3;
    let _e277 = alpha;
    let _e285 = alpha;
    let _e292 = cumulus;
    let _e297 = cells;
    let _e301 = sat(((_e273 + ((_e274 * min(1f, (0.51f + (_e277 * 2f)))) * smoothstep(0.004f, 0.19f, _e285))) + ((0.17f * smoothstep(0.64f, 0.81f, _e292)) * smoothstep(0.4f, 0.69f, _e297))));
    return _e301;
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
    let _e142 = eye_3;
    let _e143 = dir_1;
    q_8 = dot(_e142, _e143);
    let _e146 = dir_1;
    let _e147 = dir_1;
    a_17 = dot(_e146, _e147);
    let _e150 = c_3;
    let _e151 = shell_1;
    let _e153 = shell_1;
    k_3 = (_e150 - (_e151 * (2f + _e153)));
    let _e158 = q_8;
    let _e159 = q_8;
    let _e161 = a_17;
    let _e162 = k_3;
    disc = ((_e158 * _e159) - (_e161 * _e162));
    let _e166 = disc;
    if (_e166 <= 0f) {
        return -1f;
    }
    let _e171 = disc;
    r_9 = sqrt(_e171);
    let _e174 = k_3;
    if (_e174 < 0f) {
        let _e177 = q_8;
        let _e179 = r_9;
        let _e181 = a_17;
        local_26 = ((-(_e177) + _e179) / _e181);
    } else {
        let _e183 = k_3;
        let _e184 = q_8;
        let _e186 = r_9;
        local_26 = (_e183 / (-(_e184) + _e186));
    }
    let _e190 = local_26;
    return _e190;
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
    let _e144 = p_31;
    let _e145 = fwidth(_e144);
    footprint_3 = _e145;
    let _e146 = width_4;
    let _e151 = footprint_3;
    w_3 = (vec2(_e146) + min(vec2(0.48f), (0.65f * _e151)));
    let _e159 = w_3;
    let _e160 = p_31;
    let _e169 = width_4;
    let _e171 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e159, abs((fract(_e160) - vec2(0.5f))))) * _e169) / _e171);
    let _e174 = lamp_2;
    let _e176 = lamp_2;
    return max(_e174.x, _e176.y);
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
    let _e148 = uv_31;
    xy = ((_e148 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e158 = p_33;
    let _e161 = flatten;
    let _e167 = uvmap(normalize((_e158 * vec3<f32>(1f, (1f / _e161), 1f))));
    local_27 = (_e167 - vec2<f32>(0.83741665f, 0.6735f));
    let _e173 = local_27;
    local_27 = (_e173 * vec2<f32>(34280f, -20015f));
    let _e179 = local_27;
    let _e180 = local_27;
    river = (dot(_e179, _e180) < 1230f);
    let _e185 = river;
    if _e185 {
        let _e186 = local_27;
        xy = _e186;
    }
    let _e187 = xy;
    let _e191 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e187 * 0.00121f), 0f);
    coarse = _e191.yz;
    let _e194 = xy;
    let _e198 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e194 * 0.00564f), 0f);
    zone = _e198.xw;
    let _e201 = xy;
    let _e206 = xy;
    let _e211 = coarse;
    let _e218 = zone;
    q_9 = ((_e201 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e206)))) * (_e211 - vec2(0.5f)))) + (0.22f * (_e218 - vec2(0.5f))));
    let _e228 = q_9;
    let _e234 = pixel_2;
    let _e239 = avenue((_e228 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e234 / vec2<f32>(0.112f, 0.098f)));
    block = _e239;
    let _e241 = q_9;
    let _e251 = pixel_2;
    let _e256 = avenue(((_e241 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e251 / vec2<f32>(0.467f, 0.49f)));
    ring = _e256;
    let _e266 = q_9;
    let _e268 = zone;
    let _e284 = pixel_2;
    let _e290 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e266 + (0.41f * _e268))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e284) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e290;
    let _e292 = q_9;
    let _e294 = coarse;
    let _e298 = zone;
    let _e306 = pixel_2;
    let _e311 = avenue((((_e292 + (0.73f * _e294)) + (0.65f * _e298)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e306 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e311;
    let _e316 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e316));
    let _e320 = xy;
    let _e324 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e320 * 0.00041f), 0f);
    belt_2 = _e324.x;
    let _e327 = xy;
    let _e331 = distanceKm_1;
    let _e337 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e327 * 0.046f), log2(clamp((0.03f * _e331), 1f, 16f)));
    detail = _e337.x;
    let _e342 = detail;
    let _e346 = block;
    let _e350 = ring;
    let _e354 = trunk;
    let _e358 = bypass;
    housing = (((((0.075f + (0.12f * _e342)) + (0.37f * _e346)) + (0.58f * _e350)) + (0.73f * _e354)) + (0.79f * _e358));
    let _e365 = zone;
    let _e369 = coarse;
    let _e374 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e365.x) + (0.51f * _e369.y)) + (0.13f * _e374)));
    let _e381 = coarse;
    let _e386 = belt_2;
    let _e390 = detail;
    regional = (((0.29f + (0.58f * _e381.x)) + (0.22f * _e386)) + (0.113f * _e390));
    let _e394 = regional;
    let _e397 = busy;
    let _e400 = housing;
    let _e402 = spread;
    density_3 = mix(_e394, ((0.25f + (0.83f * _e397)) * _e400), _e402);
    let _e405 = river;
    if _e405 {
        {
            let _e406 = q_9;
            let _e412 = xy;
            let _e417 = coarse;
            band_3 = abs(((_e406.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e412)) * 2.35f) * (_e417.x - 0.5f))));
            let _e425 = density_3;
            let _e430 = band_3;
            density_3 = (_e425 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e430)));
        }
    }
    let _e444 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e444.y)));
    let _e450 = radiance_1;
    let _e451 = lights;
    let _e453 = density_3;
    let _e457 = spread;
    return (((_e450 * _e451) * _e453) * (1.16f + (0.86f * _e457)));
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
    let _e156 = surfaceGradient;
    cloudGradient = _e156;
    let _e158 = light;
    L = _e158;
    let _e163 = mu_5;
    let _e165 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e163) * _e165);
    let _e172 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e172));
    let _e176 = uv_33;
    let _e177 = surfaceGradient;
    let _e178 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e176, _e177);
    land = _e178.xyz;
    let _e182 = uv_33;
    let _e183 = surfaceGradient;
    let _e186 = tile(_e182, _e183, (&w_4));
    detailMap_1 = _e186;
    let _e188 = land;
    let _e189 = detailMap_1;
    let _e191 = w_4;
    land = mix(_e188, _e189.xyz, vec3(_e191));
    let _e194 = uv_33;
    let _e195 = surfaceGradient;
    let _e196 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e194, _e195);
    mask = _e196.xy;
    let _e201 = mask;
    water = smoothstep(0.26f, 0.8f, _e201.x);
    let _e207 = land;
    let _e209 = land;
    let _e216 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e207.z - _e209.y)) * (1f - smoothstep(0.11f, 0.29f, _e216.x)));
    let _e225 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e225.x - 0.5f))));
    let _e233 = water;
    let _e234 = coast;
    let _e235 = w_4;
    let _e238 = transition;
    water = mix(_e233, _e234, ((_e235 * 0.41f) * _e238));
    let _e241 = land;
    let _e246 = water;
    let _e250 = land;
    land = mix(_e241, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e246 * (1f - smoothstep(0.05f, 0.13f, _e250.y))) * 0.83f)));
    let _e263 = mask;
    let _e270 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e263.y, 0.85f)) * 2.1f) * _e270);
    let _e278 = land;
    base = (_e278 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e289 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e289 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e297 = deep_1;
    let _e302 = uv_33;
    let _e310 = surfaceGradient;
    let _e311 = fbm((_e302 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e310);
    deep_1 = (_e297 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e311 - 0.5f)));
    let _e316 = base;
    let _e317 = deep_1;
    let _e318 = water;
    base = mix(_e316, _e317, vec3(_e318));
    let _e322 = n_4;
    let _e323 = dir_3;
    let _e326 = sat((1f + dot(_e322, _e323)));
    f_5 = _e326;
    let _e329 = dist_1;
    let _e330 = radius;
    distanceKm_2 = max(0f, ((_e329 * _e330) * 0.001f));
    let _e339 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e339));
    let _e343 = near;
    let _e346 = dusk;
    let _e350 = mask;
    if (((_e343 > 0.005f) && (_e346 > 0.001f)) && (_e350.y > 0.003f)) {
        {
            let _e355 = night;
            let _e356 = uv_33;
            let _e357 = p_35;
            let _e358 = distanceKm_2;
            let _e359 = night;
            let _e360 = surfaceGradient;
            let _e361 = nightDistrict(_e356, _e357, _e358, _e359, _e360);
            let _e362 = near;
            night = mix(_e355, _e361, vec3(_e362));
        }
    }
    let _e366 = weatherTime;
    let _e373 = weatherAge((_e366 / 98496f), (&blendWeather));
    age_7 = (_e373 * 1.14f);
    let _e381 = n_4;
    cloudNormal = _e381;
    let _e383 = uv_33;
    uvC = _e383;
    let _e385 = uv_33;
    uvB = _e385;
    let _e390 = blendWeather;
    let _e392 = blendWeather;
    other = min(_e390, (1f - _e392));
    let _e396 = dir_3;
    let _e398 = layerDist(_e396, 0.00097f);
    cloudT = _e398;
    let _e400 = altitude;
    let _e403 = cloudT;
    let _e406 = cloudT;
    let _e407 = dist_1;
    if ((_e400 > 6050f) || ((_e403 > 0f) && (_e406 < _e407))) {
        {
            let _e411 = eye_3;
            let _e412 = dir_3;
            let _e414 = cloudT;
            spot = (_e411 + (_e412 * max(0f, _e414)));
            let _e419 = spot;
            cloudNormal = normalize(_e419);
            let _e421 = cloudNormal;
            let _e422 = uvmap(_e421);
            pc = _e422;
            let _e424 = p_35;
            let _e425 = L;
            let _e428 = mu_5;
            let _e435 = uvmap(normalize((_e424 + ((_e425 * 0.00106f) / vec3(max(_e428, 0.14f))))));
            shadow_1 = _e435;
            let _e437 = blendWeather;
            if (_e437 > 0.5f) {
                let _e440 = age_7;
                local_28 = _e440.y;
            } else {
                let _e442 = age_7;
                local_28 = _e442.x;
            }
            let _e445 = local_28;
            timeA = _e445;
            let _e447 = pc;
            let _e448 = timeA;
            let _e449 = earthDrift(_e447, _e448);
            uvC = _e449;
            let _e450 = shadow_1;
            let _e451 = timeA;
            let _e452 = earthDrift(_e450, _e451);
            shA = _e452;
            let _e454 = uvC;
            let _e455 = cloudGradient;
            let _e456 = cloud_4(_e454, _e455);
            cover = _e456;
            let _e457 = shA;
            let _e458 = cloudGradient;
            let _e459 = rawCloud(_e457, _e458);
            shade_1 = _e459;
            let _e461 = other;
            if (_e461 > 0.001f) {
                {
                    let _e464 = blendWeather;
                    if (_e464 > 0.5f) {
                        let _e467 = age_7;
                        local_29 = _e467.x;
                    } else {
                        let _e469 = age_7;
                        local_29 = _e469.y;
                    }
                    let _e472 = local_29;
                    timeB = _e472;
                    let _e474 = pc;
                    let _e475 = timeB;
                    let _e476 = earthDrift(_e474, _e475);
                    uvB = _e476;
                    let _e477 = cover;
                    let _e478 = uvB;
                    let _e479 = cloudGradient;
                    let _e480 = cloud_4(_e478, _e479);
                    let _e481 = other;
                    cover = mix(_e477, _e480, _e481);
                    let _e483 = shade_1;
                    let _e484 = shadow_1;
                    let _e485 = timeB;
                    let _e486 = earthDrift(_e484, _e485);
                    let _e487 = cloudGradient;
                    let _e488 = rawCloud(_e486, _e487);
                    let _e489 = other;
                    shade_1 = mix(_e483, _e488, _e489);
                }
            }
            let _e491 = dir_3;
            let _e493 = layerDist(_e491, 0.00187f);
            highT = _e493;
            let _e495 = eye_3;
            let _e496 = dir_3;
            let _e498 = highT;
            let _e503 = uvmap(normalize((_e495 + (_e496 * max(0f, _e498)))));
            top = _e503;
            let _e505 = top;
            let _e506 = timeA;
            let _e507 = highDrift(_e505, _e506);
            high_3 = _e507;
            let _e509 = high_3;
            let _e510 = cloudGradient;
            let _e511 = rawCloud(_e509, _e510);
            cirrus = _e511;
            let _e513 = high_3;
            let _e515 = shadow_1;
            let _e516 = pc;
            let _e520 = cloudGradient;
            let _e521 = rawCloud((_e513 + (1.87f * (_e515 - _e516))), _e520);
            thinShade = _e521;
            let _e523 = other;
            if (_e523 > 0.001f) {
                {
                    let _e526 = top;
                    let _e527 = blendWeather;
                    if (_e527 > 0.5f) {
                        let _e530 = age_7;
                        local_30 = _e530.x;
                    } else {
                        let _e532 = age_7;
                        local_30 = _e532.y;
                    }
                    let _e535 = local_30;
                    let _e536 = highDrift(_e526, _e535);
                    highB = _e536;
                    let _e538 = cirrus;
                    let _e539 = highB;
                    let _e540 = cloudGradient;
                    let _e541 = rawCloud(_e539, _e540);
                    let _e542 = other;
                    cirrus = mix(_e538, _e541, _e542);
                    let _e544 = thinShade;
                    let _e545 = highB;
                    let _e547 = shadow_1;
                    let _e548 = pc;
                    let _e552 = cloudGradient;
                    let _e553 = rawCloud((_e545 + (1.87f * (_e547 - _e548))), _e552);
                    let _e554 = other;
                    thinShade = mix(_e544, _e553, _e554);
                }
            }
            let _e556 = cover;
            let _e560 = cirrus;
            let _e564 = cover;
            let _e568 = sat((_e556 + ((0.234f * smoothstep(0.16f, 0.76f, _e560)) * (1f - _e564))));
            cover = _e568;
            let _e569 = radius;
            let _e572 = cloudNormal;
            let _e573 = fwidth(_e572);
            footprintKm_2 = ((_e569 * 0.001f) * length(_e573));
            let _e577 = pc;
            let _e578 = cycloneOffset(_e577);
            core_2 = _e578;
            let _e580 = core_2;
            let _e582 = core_2;
            if (dot(_e580.xy, _e582.xy) < 1.36f) {
                {
                    let _e587 = core_2;
                    let _e588 = footprintKm_2;
                    let _e589 = cycloneCloud(_e587, _e588);
                    tropical = _e589;
                    let _e590 = cover;
                    let _e591 = tropical;
                    let _e593 = tropical;
                    cover = mix(_e590, _e591.y, _e593.x);
                    let _e596 = shadow_1;
                    let _e597 = cycloneOffset(_e596);
                    let _e598 = footprintKm_2;
                    let _e599 = cycloneCloud(_e597, _e598);
                    dark_3 = _e599;
                    let _e601 = shade_1;
                    let _e602 = dark_3;
                    let _e604 = dark_3;
                    shade_1 = mix(_e601, _e602.y, _e604.x);
                }
            }
            let _e609 = shade_1;
            let _e611 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e609 + (0.114f * _e611)));
        }
    }
    let _e626 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e626)));
    let _e631 = L;
    let _e632 = dir_3;
    h_5 = normalize((_e631 - _e632));
    let _e636 = n_4;
    let _e637 = h_5;
    let _e639 = sat(dot(_e636, _e637));
    let _e644 = n_4;
    let _e645 = h_5;
    let _e647 = sat(dot(_e644, _e645));
    spec = ((pow(_e639, 104f) * 0.55f) + (pow(_e647, 920f) * 0.5f));
    let _e654 = detail_1;
    let _e655 = near;
    if (_e654 && (_e655 > 0.02f)) {
        {
            let _e659 = uv_33;
            let _e667 = surfaceGradient;
            let _e668 = fbm((_e659 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e667);
            chop = _e668;
            let _e670 = spec;
            let _e673 = chop;
            spec = (_e670 * (0.83f + (0.33f * _e673)));
            let _e677 = base;
            let _e679 = chop;
            let _e684 = near;
            base = (_e677 * (1f + (((_e679 - 0.5f) * 0.24f) * _e684)));
        }
    }
    let _e688 = base;
    let _e691 = mu_5;
    let _e692 = sat(_e691);
    let _e697 = sunColor;
    let _e703 = spec;
    let _e705 = water;
    let _e708 = f_5;
    let _e712 = daylight;
    let _e716 = cloudShadow;
    surface = ((((_e688 * (0.63f + (0.59f * sqrt(_e692)))) + ((((_e697 * vec3<f32>(1f, 0.89f, 0.71f)) * _e703) * _e705) * (0.38f + _e708))) * _e712) * (1f - (0.68f * _e716)));
    let _e721 = surface;
    let _e722 = sunColor;
    let _e724 = ambient;
    let _e726 = daylight;
    let _e730 = base;
    let _e734 = night;
    surface = ((((_e721 * _e722) + (_e724 * (1f - _e726))) + (_e730 * 0.038f)) + _e734);
    let _e736 = altitude;
    if (_e736 > 8500f) {
        {
            let _e739 = L;
            let _e740 = cloudNormal;
            cloudSun = dot(_e739, _e740);
            let _e743 = cloudNormal;
            let _e745 = L;
            let _e749 = uvmap(normalize((_e743 + (0.0035f * _e745))));
            let _e750 = cloudNormal;
            let _e751 = uvmap(_e750);
            ld = (_e749 - _e751);
            let _e755 = uvC;
            let _e756 = ld;
            let _e760 = cloudGradient;
            let _e761 = rawCloud((_e755 + (_e756 * 0.4f)), _e760);
            let _e764 = uvC;
            let _e765 = ld;
            let _e769 = cloudGradient;
            let _e770 = rawCloud((_e764 + (_e765 * 1.34f)), _e769);
            ahead = ((0.64f * _e761) + (0.3f * _e770));
            let _e774 = other;
            if (_e774 > 0.001f) {
                let _e777 = ahead;
                let _e779 = uvB;
                let _e780 = ld;
                let _e784 = cloudGradient;
                let _e785 = rawCloud((_e779 + (_e780 * 0.4f)), _e784);
                let _e788 = uvB;
                let _e789 = ld;
                let _e793 = cloudGradient;
                let _e794 = rawCloud((_e788 + (_e789 * 1.34f)), _e793);
                let _e797 = other;
                ahead = mix(_e777, ((0.64f * _e785) + (0.3f * _e794)), _e797);
            }
            let _e801 = cover;
            let _e804 = ahead;
            let _e806 = sat(((0.71f + (0.94f * _e801)) - _e804));
            shading = _e806;
            let _e808 = shading;
            let _e809 = tropical;
            let _e811 = tropical;
            shading = mix(_e808, _e809.z, _e811.x);
            let _e818 = sunColor;
            let _e821 = shading;
            let _e827 = cloudSun;
            let _e828 = sat(_e827);
            let _e833 = sunlit;
            let _e837 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e818 * (0.52f + (0.7f * _e821))) * (0.69f + (0.44f * sqrt(_e828)))), vec3((_e833 * smoothstep(-0.13f, 0.22f, _e837))));
            let _e843 = clouds_1;
            let _e844 = night;
            clouds_1 = (_e843 + (_e844 * 0.18f));
            let _e852 = cover;
            density_4 = (1f - exp((-3.85f * pow(max(0f, _e852), 1.39f))));
            let _e860 = surface;
            let _e861 = clouds_1;
            let _e862 = density_4;
            let _e865 = altitude;
            surface = mix(_e860, _e861, vec3((_e862 * smoothstep(8500f, 27000f, _e865))));
        }
    }
    let _e871 = n_4;
    let _e872 = dir_3;
    let _e875 = sat(-(dot(_e871, _e872)));
    horizon = (1f - _e875);
    let _e881 = horizon;
    airMass = (1f / max(0.045f, (1f - _e881)));
    let _e889 = airMass;
    let _e892 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e889) * min(1f, (_e892 / 20f)))));
    let _e910 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e910)));
    let _e918 = mu_5;
    let _e920 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e918) * _e920);
    let _e927 = scatter;
    let _e928 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e927, vec3(_e928));
    let _e931 = scatter;
    let _e939 = mu_5;
    let _e946 = horizon;
    scatter = (_e931 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e939 + 0.052f))))) * _e946));
    let _e949 = surface;
    let _e950 = scatter;
    let _e951 = skyAmount;
    let _e954 = altitude;
    surface = mix(_e949, _e950, vec3((_e951 * smoothstep(27000f, 98000f, _e954))));
    let _e959 = surface;
    let _e964 = horizon;
    let _e968 = terminator;
    let _e972 = altitude;
    surface = (_e959 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e964, 14f)) * _e968) * smoothstep(27000f, 98000f, _e972)));
    let _e976 = surface;
    return _e976;
}

fn gasRim() -> vec3<f32> {
    let _e138 = mwStorm;
    if (_e138.z > 0f) {
        let _e142 = tint_1;
        return sqrt(_e142);
    }
    let _e144 = giantType;
    if (_e144 == 1i) {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    let _e151 = giantType;
    if (_e151 == 2i) {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    let _e158 = giantType;
    if (_e158 == 3i) {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    let _e165 = giantType;
    if (_e165 == 4i) {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    let _e172 = giantType;
    if (_e172 == 9i) {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    let _e179 = giantType;
    if (_e179 == 10i) {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    let _e186 = giantType;
    if (_e186 == 11i) {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    let _e193 = giantType;
    if (_e193 > 4i) {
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
    let _e149 = giantAges((&mixer));
    age_8 = _e149;
    let _e151 = uv_35;
    let _e152 = age_8;
    let _e154 = belt(_e151, _e152.x);
    a_18 = _e154;
    let _e156 = uv_35;
    let _e157 = age_8;
    let _e159 = belt(_e156, _e157.y);
    b_4 = _e159;
    let _e161 = p_37;
    let _e163 = fwidth(normalize(_e161));
    foot = length(_e163);
    let _e166 = a_18;
    let _e167 = foot;
    let _e168 = cloudSheet(_e166, _e167);
    sheet_10 = _e168;
    let _e170 = mixer;
    if (_e170 > 0.001f) {
        let _e173 = sheet_10;
        let _e174 = b_4;
        let _e175 = foot;
        let _e176 = cloudSheet(_e174, _e175);
        let _e177 = mixer;
        sheet_10 = mix(_e173, _e176, vec4(_e177));
    }
    let _e180 = giantType;
    let _e183 = mwStorm;
    if ((_e180 == 0i) && (_e183.z <= 0f)) {
        local_31 = 0.68f;
    } else {
        local_31 = 0.84f;
    }
    let _e191 = local_31;
    let _e195 = foot;
    weatherDetail = (_e191 * (1f - smoothstep(0.007f, 0.032f, _e195)));
    let _e200 = uv_35;
    let _e201 = advectedWeather(_e200);
    let _e202 = weatherDetail;
    advected = (_e201 * _e202);
    let _e205 = sheet_10;
    let _e207 = advected;
    let _e211 = advected;
    let _e215 = advected;
    let _e219 = advected;
    sheet_10 = (_e205 + vec4<f32>((0.023f * _e207.y), (0.23f * _e211.x), (0.34f * _e215.y), (0.21f * _e219.z)));
    let _e225 = giantType;
    if (_e225 == 0i) {
        {
            let _e229 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e229).x > 1i);
            let _e235 = mapped_2;
            if _e235 {
                let _e236 = a_18;
                let _e237 = readMap(pv_albedo_texture, pv_albedo_sampler, _e236);
                let _e239 = b_4;
                let _e240 = readMap(pv_albedo_texture, pv_albedo_sampler, _e239);
                let _e242 = mixer;
                local_32 = mix(_e237.xyz, _e240.xyz, vec3(_e242));
            } else {
                let _e245 = uv_35;
                let _e246 = sheet_10;
                let _e247 = mu_7;
                let _e248 = giantDeck(_e245, _e246, _e247);
                local_32 = _e248;
            }
            let _e250 = local_32;
            tex_1 = _e250;
            let _e259 = uv_35;
            let _e260 = center_2;
            let _e261 = scale_8;
            let _e262 = stormOffset(_e259, _e260, _e261);
            oval_2 = _e262;
            let _e264 = oval_2;
            r_10 = length(_e264);
            let _e269 = r_10;
            let _e274 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e269) * (1f - smoothstep(0.82f, 1.22f, _e274)));
            let _e279 = weatherTime;
            let _e284 = turn(((-(_e279) / dayLength) * 1.0471976f));
            let _e285 = oval_2;
            tracer_2 = (_e284 * _e285);
            let _e288 = center_2;
            let _e289 = tracer_2;
            let _e290 = scale_8;
            rotating = (_e288 + (_e289 * _e290));
            let _e294 = rotating;
            let _e295 = readMap(pv_albedo_texture, pv_albedo_sampler, _e294);
            spot_1 = _e295.xyz;
            let _e298 = mapped_2;
            if _e298 {
                let _e299 = tex_1;
                let _e300 = spot_1;
                let _e301 = rim_1;
                tex_1 = mix(_e299, _e300, vec3(_e301));
            }
            let _e307 = r_10;
            let _e309 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e307 + (0.09f * _e309.z))));
            let _e316 = tex_1;
            let _e323 = sheet_10;
            let _e328 = red;
            let _e329 = mapped_2;
            if _e329 {
                local_33 = 0.29f;
            } else {
                local_33 = 1f;
            }
            let _e333 = local_33;
            tex_1 = mix(_e316, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e323.y))), vec3((_e328 * _e333)));
            let _e337 = tex_1;
            let _e338 = oval_2;
            let _e339 = foot;
            let _e340 = redSpotCloud(_e337, _e338, _e339);
            tex_1 = _e340;
            let _e345 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e345 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e357 = tex_1;
            let _e360 = sheet_10;
            let _e365 = sheet_10;
            tex_1 = (_e357 * ((1f + (0.136f * _e360.y)) + (0.106f * _e365.z)));
        }
    } else {
        let _e370 = uv_35;
        let _e371 = sheet_10;
        let _e372 = mu_7;
        let _e373 = giantDeck(_e370, _e371, _e372);
        tex_1 = _e373;
    }
    let _e374 = weatherDetail;
    if (_e374 > 0.001f) {
        {
            let _e377 = p_37;
            let _e380 = light;
            let _e384 = uvmap(normalize((normalize(_e377) + (0.009f * _e380))));
            towardSun = _e384;
            let _e386 = towardSun;
            let _e387 = advectedWeather(_e386);
            let _e389 = weatherDetail;
            sunward = (_e387.x * _e389);
            let _e393 = advected;
            let _e395 = sunward;
            let _e405 = mu_7;
            relief = (clamp((0.24f * (_e393.x - _e395)), -0.095f, 0.095f) * smoothstep(-0.12f, 0.34f, _e405));
            let _e409 = tex_1;
            let _e412 = advected;
            let _e417 = advected;
            let _e422 = advected;
            let _e426 = relief;
            tex_1 = (_e409 * ((((1f + (0.26f * _e412.x)) + (0.09f * _e417.y)) + (0.14f * _e422.z)) + _e426));
        }
    }
    let _e429 = foot;
    if (_e429 < 0.0026f) {
        {
            let _e432 = uv_35;
            let _e437 = sheet_10;
            lat_7 = mix(((_e432.y - 0.5f) * PI), _e437.x, 0.109f);
            let _e442 = giantType;
            if (_e442 == 3i) {
                local_36 = -153f;
            } else {
                let _e447 = giantType;
                if (_e447 == 2i) {
                    local_35 = -51f;
                } else {
                    let _e452 = giantType;
                    let _e455 = giantType;
                    if ((_e452 == 4i) || (_e455 == 10i)) {
                        local_34 = 1070f;
                    } else {
                        local_34 = 77f;
                    }
                    let _e462 = local_34;
                    local_35 = _e462;
                }
                let _e464 = local_35;
                local_36 = _e464;
            }
            let _e466 = local_36;
            drift = _e466;
            let _e468 = uv_35;
            let _e470 = weatherTime;
            let _e471 = drift;
            let _e476 = radius;
            lon_1 = (_e468.x - fract(((_e470 * _e471) / (6.2831855f * _e476))));
            let _e482 = lon_1;
            let _e483 = parallelCircle(_e482);
            let _e484 = lat_7;
            let _e486 = (_e483 * cos(_e484));
            let _e487 = lat_7;
            parcel = vec3<f32>(_e486.x, _e486.y, _e487);
            let _e492 = parcel;
            let _e495 = sheet_10;
            let _e496 = _e495.yz;
            let _e497 = sheet_10;
            let _e505 = turbulentPair(((_e492 * 962f) + (vec3<f32>(_e496.x, _e496.y, _e497.w) * 1.72f)));
            detailCloud = _e505;
            let _e510 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e510));
            let _e514 = detailCloud;
            grain_1 = (_e514.x * 0.176f);
            let _e519 = foot;
            if (_e519 < 0.0004f) {
                {
                    let _e522 = parcel;
                    let _e526 = detailCloud;
                    let _e527 = detailCloud;
                    let _e534 = turbulentPair(((_e522 * 4380f) + (2.8f * vec3<f32>(_e526.x, _e526.y, _e527.y))));
                    spikes = _e534;
                    let _e536 = grain_1;
                    let _e537 = spikes;
                    let _e541 = detailCloud;
                    let _e549 = foot;
                    grain_1 = (_e536 + (((_e537.y * 0.221f) + (_e541.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e549))));
                    let _e554 = foot;
                    if (_e554 < 0.00008f) {
                        {
                            let _e557 = parcel;
                            let _e561 = spikes;
                            let _e562 = detailCloud;
                            let _e569 = turbulentPair(((_e557 * 17400f) + (1.9f * vec3<f32>(_e561.x, _e561.y, _e562.x))));
                            curls = _e569;
                            let _e571 = grain_1;
                            let _e573 = curls;
                            let _e577 = curls;
                            let _e584 = foot;
                            grain_1 = (_e571 + (((0.203f * _e573.x) + (0.16f * _e577.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e584))));
                            let _e589 = detail_1;
                            let _e590 = foot;
                            if (_e589 && (_e590 < 0.000016f)) {
                                {
                                    let _e594 = parcel;
                                    let _e598 = curls;
                                    let _e599 = spikes;
                                    let _e606 = turbulentPair(((_e594 * 67400f) + (2.1f * vec3<f32>(_e598.x, _e598.y, _e599.x))));
                                    knots = _e606;
                                    let _e608 = grain_1;
                                    let _e610 = knots;
                                    let _e614 = knots;
                                    let _e621 = foot;
                                    grain_1 = (_e608 + (((0.174f * _e610.y) + (0.103f * _e614.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e621))));
                                }
                            }
                        }
                    }
                }
            }
            let _e626 = tex_1;
            let _e628 = grain_1;
            let _e629 = detailMask;
            let _e636 = dist_3;
            tex_1 = (_e626 * (1f + ((_e628 * _e629) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e636)))))));
        }
    }
    let _e646 = tex_1;
    return max(vec3(0.016f), _e646);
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
    let _e150 = uv_37;
    let _e151 = p_39;
    let _e152 = mu_9;
    let _e153 = dist_5;
    let _e154 = orbitClouds(_e150, _e151, _e152, _e153);
    tex_2 = _e154;
    let _e156 = sunlit;
    let _e160 = mu_9;
    sun = (_e156 * smoothstep(-0.128f, 0.175f, _e160));
    let _e165 = n_6;
    let _e166 = dir_5;
    let _e169 = sat(-(dot(_e165, _e166)));
    edge_1 = pow((1f - _e169), 2.24f);
    let _e176 = mu_9;
    let _e177 = sat(_e176);
    exposureDay = (0.385f + (0.702f * sqrt(_e177)));
    let _e182 = tex_2;
    let _e191 = exposureDay;
    let _e193 = sun;
    col_1 = (_e182 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e191), vec3(_e193)));
    let _e198 = mwStorm;
    if (_e198.z > 0f) {
        {
            let _e202 = col_1;
            let _e209 = mwStorm;
            let _e215 = tex_2;
            col_1 = (_e202 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e209.w)) * (1.12f - (0.52f * _e215.x))));
        }
    } else {
        let _e221 = giantType;
        if (_e221 == 4i) {
            {
                let _e224 = tex_2;
                let _e227 = sun;
                col_1 = (_e224 * (0.46f + (0.46f * _e227)));
                let _e231 = col_1;
                let _e236 = mu_9;
                let _e237 = sat(_e236);
                let _e239 = sun;
                col_1 = (_e231 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e237) * _e239));
            }
        } else {
            let _e242 = giantType;
            if (_e242 == 10i) {
                {
                    let _e245 = col_1;
                    let _e252 = sun;
                    col_1 = (_e245 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e252))));
                }
            } else {
                let _e257 = giantType;
                let _e260 = giantType;
                if ((_e257 >= 5i) && (_e260 <= 8i)) {
                    {
                        let _e264 = col_1;
                        let _e271 = giantType;
                        let _e280 = tex_2;
                        col_1 = (_e264 + ((vec3<f32>(0.184f, 0.048f, 0.013f) * (0.47f + (0.23f * f32((_e271 - 5i))))) * (1.17f - (0.67f * _e280.x))));
                    }
                }
            }
        }
    }
    let _e286 = gasRim();
    rim_2 = _e286;
    let _e288 = col_1;
    let _e289 = rim_2;
    let _e292 = sun;
    let _e296 = edge_1;
    col_1 = mix(_e288, (_e289 * (0.104f + (0.827f * _e292))), vec3((_e296 * 0.56f)));
    let _e301 = col_1;
    let _e302 = rim_2;
    let _e305 = edge_1;
    let _e309 = sun;
    col_1 = (_e301 + (((_e302 * 0.24f) * pow(_e305, 4f)) * _e309));
    let _e312 = col_1;
    return _e312;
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
    let _e148 = uv_39;
    let _e149 = readMap(pv_albedo_texture, pv_albedo_sampler, _e148);
    a_19 = _e149.xyz;
    let _e155 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e155));
    let _e159 = n_8;
    let _e163 = n_8;
    east_1 = normalize((vec3<f32>(-(_e159.z), 0f, _e163.x) + vec3(0.000001f)));
    let _e171 = n_8;
    let _e174 = n_8;
    let _e178 = n_8;
    let _e180 = n_8;
    let _e184 = n_8;
    let _e187 = n_8;
    north = normalize(vec3<f32>((-(_e171.x) * _e174.y), (1f - (_e178.y * _e180.y)), (-(_e184.z) * _e187.y)));
    let _e199 = uv_39;
    let _e207 = tile(_e199, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e207;
    if false {
        {
            let _e212 = uv_39;
            let _e213 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e212);
            let _e215 = detailMap_2;
            let _e217 = localW;
            slope = mix(_e213.xy, _e215.xy, vec2(_e217));
            let _e221 = slope;
            grad = ((_e221 - vec2(0.502f)) * 2.83f);
            let _e227 = a_19;
            let _e233 = detailMap_2;
            let _e235 = localW;
            albedoValue = mix(dot(_e227, vec3<f32>(0.3f, 0.57f, 0.13f)), _e233.z, _e235);
            let _e238 = albedoValue;
            a_19 = (vec3(_e238) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e245 = uv_39;
            let _e246 = texel;
            let _e251 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e245 + vec2<f32>(_e246.x, 0f)));
            let _e253 = a_19;
            let _e256 = uv_39;
            let _e258 = texel;
            let _e262 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e256 + vec2<f32>(0f, _e258.y)));
            let _e264 = a_19;
            grad = (vec2<f32>((_e251.y - _e253.y), (_e262.y - _e264.y)) * 0.78f);
            let _e270 = a_19;
            let _e271 = detailMap_2;
            let _e273 = localW;
            a_19 = mix(_e270, _e271.xyz, vec3(_e273));
            if false {
                let _e289 = a_19;
                a_19 = max(vec3(0.015f), (((_e289 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e299 = uv_39;
    let _e304 = fbm_1((_e299 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e304;
    let _e306 = uv_39;
    let _e311 = rockNoise;
    let _e316 = fbm_1(((_e306 * vec2<f32>(7150f, 3575f)) + vec2((_e311 * 0.9f))));
    terrain = _e316;
    let _e318 = a_19;
    let _e320 = terrain;
    let _e324 = near_1;
    let _e330 = rockNoise;
    let _e335 = near_1;
    a_19 = (_e318 * ((1f + ((_e320 - 0.5f) * (0.17f + (_e324 * 0.5f)))) + (((_e330 - 0.5f) * 0.31f) * _e335)));
    let _e339 = n_8;
    let _e340 = east_1;
    let _e341 = grad;
    let _e345 = north;
    let _e346 = grad;
    materialN = normalize(((_e339 - (_e340 * _e341.x)) - (_e345 * _e346.y)));
    let _e355 = detail_1;
    if (false && _e355) {
        {
            let _e357 = uv_39;
            let _e362 = fbm_1((_e357 * vec2<f32>(5450f, 2725f)));
            ejecta = _e362;
            let _e364 = a_19;
            let _e367 = ejecta;
            a_19 = (_e364 * (0.9f + (0.2f * _e367)));
        }
    }
    let _e371 = light;
    let _e372 = materialN;
    diff_1 = dot(_e371, _e372);
    let _e379 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e379 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e390 = mu_11;
    let _e392 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e390) * _e392);
    let _e397 = diff_1;
    let _e401 = diff_1;
    let _e405 = dir_7;
    let _e406 = n_8;
    let _e413 = sat(((1.68f * max(0f, _e397)) / ((max(0f, _e401) - min(-0.03f, dot(_e405, _e406))) + 0.01f)));
    lunar = _e413;
    let _e415 = diff_1;
    let _e416 = sat(_e415);
    let _e418 = lunar;
    if false {
        local_37 = 0.43f;
    } else {
        local_37 = 0.18f;
    }
    let _e425 = local_37;
    term = mix(sqrt(_e416), _e418, _e425);
    if false {
        let _e431 = term;
        let _e436 = grad;
        term = (_e431 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e436)))));
    }
    let _e443 = dir_7;
    let _e444 = n_8;
    let _e447 = sat(-(dot(_e443, _e444)));
    fresnel = pow((1f - _e447), 3f);
    if false {
        {
            let _e457 = a_19;
            let _e464 = a_19;
            a_19 = ((max(vec3(0.015f), (_e457 - vec3(0.27f))) * 1.23f) + (min(_e464, vec3(0.27f)) * 0.96f));
            let _e471 = a_19;
            a_19 = (pow(_e471, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e480 = a_19;
            let _e488 = a_19;
            let _e490 = a_19;
            a_19 = mix(_e480, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e488.x - _e490.y)))));
        }
    }
    if false {
        let _e500 = a_19;
        let _e506 = a_19;
        let _e515 = a_19;
        a_19 = mix((_e500 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e506 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e515.y)) * 0.81f)));
    }
    if false {
        let _e526 = a_19;
        a_19 = (_e526 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    if false {
        let _e535 = a_19;
        a_19 = (_e535 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e541 = a_19;
    let _e542 = night_1;
    let _e544 = sun_1;
    let _e546 = term;
    col_2 = (_e541 * (_e542 + (((1.14f * _e544) * _e546) * vec3<f32>(1.04f, 1f, 0.96f))));
    if false {
        {
            let _e562 = a_19;
            let _e568 = terrain;
            let _e569 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e562.y)) * smoothstep(0.49f, 0.68f, (_e568 + (_e569 * 0.16f))));
            let _e576 = col_2;
            let _e581 = hot;
            col_2 = (_e576 + (vec3<f32>(1f, 0.215f, 0.026f) * _e581));
            let _e584 = col_2;
            let _e589 = fresnel;
            let _e591 = sun_1;
            col_2 = (_e584 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e589) * _e591) * 0.6f));
        }
    }
    let _e596 = col_2;
    return _e596;
}

fn ringSample(r_11: f32, footprint_4: f32) -> vec3<f32> {
    var r_12: f32;
    var footprint_5: f32;
    var width_5: f32;
    var u_4: f32;
    var texels: f32;
    var lod: f32;

    r_12 = r_11;
    footprint_5 = footprint_4;
    let _e142 = ringLimits;
    let _e144 = ringLimits;
    width_5 = (_e142.y - _e144.x);
    let _e148 = r_12;
    let _e149 = ringLimits;
    let _e152 = width_5;
    u_4 = ((_e148 - _e149.x) / _e152);
    let _e156 = textureDimensions(pv_ringProfile_texture, 0i);
    texels = f32(vec2<i32>(_e156).x);
    let _e162 = footprint_5;
    let _e163 = texels;
    let _e165 = width_5;
    lod = log2(max(1f, ((_e162 * _e163) / _e165)));
    let _e170 = u_4;
    let _e173 = lod;
    let _e174 = textureSampleLevel(pv_ringProfile_texture, pv_ringProfile_sampler, vec2<f32>(_e170, 0.5f), _e173);
    return _e174.xyz;
}

fn ringLight(point_2: vec3<f32>) -> f32 {
    var point_3: vec3<f32>;
    var elevation: f32;
    var local_38: f32;
    var t_8: f32;
    var r_13: f32;
    var blur: f32;
    var opacity: f32;
    var local_39: f32;
    var local_40: f32;
    var strength_1: f32;

    point_3 = point_2;
    let _e140 = light;
    elevation = abs(_e140.y);
    let _e144 = point_3;
    let _e147 = light;
    if (_e147.y < 0f) {
        let _e151 = elevation;
        local_38 = -(max(_e151, 0.00001f));
    } else {
        let _e155 = elevation;
        local_38 = max(_e155, 0.00001f);
    }
    let _e159 = local_38;
    t_8 = (-(_e144.y) / _e159);
    let _e162 = point_3;
    let _e164 = t_8;
    let _e165 = light;
    r_13 = length((_e162.xz + (_e164 * _e165.xz)));
    let _e171 = r_13;
    let _e172 = fwidth(_e171);
    let _e173 = t_8;
    let _e175 = shadowSource;
    let _e180 = elevation;
    blur = max(_e172, ((abs(_e173) * max(_e175.x, 0.00033f)) / max(_e180, 0.005f)));
    let _e186 = t_8;
    let _e189 = r_13;
    let _e190 = ringLimits;
    let _e194 = r_13;
    let _e195 = ringLimits;
    let _e199 = elevation;
    if ((((_e186 <= 0f) || (_e189 < _e190.x)) || (_e194 > _e195.y)) || (_e199 < 0.0002f)) {
        return 1f;
    }
    let _e204 = r_13;
    let _e205 = blur;
    let _e206 = ringSample(_e204, _e205);
    opacity = _e206.x;
    let _e209 = giantType;
    if (_e209 == 1i) {
        local_40 = 0.88f;
    } else {
        let _e213 = giantType;
        if (_e213 == 0i) {
            local_39 = 0.02f;
        } else {
            local_39 = 0.24f;
        }
        let _e219 = local_39;
        local_40 = _e219;
    }
    let _e221 = local_40;
    strength_1 = _e221;
    let _e224 = strength_1;
    let _e228 = opacity;
    let _e232 = elevation;
    return (1f - (_e224 * (1f - pow(max(0.0001f, (1f - _e228)), (1f / max(_e232, 0.025f))))));
}

fn ringView(rd: vec3<f32>, dir_8: vec3<f32>, angular: vec3<f32>, hit: bool, disc_1: f32) -> vec4<f32> {
    var rd_1: vec3<f32>;
    var dir_9: vec3<f32>;
    var angular_1: vec3<f32>;
    var hit_1: bool;
    var disc_2: f32;
    var local_41: f32;
    var den: f32;
    var p_40: vec3<f32>;
    var r_14: f32;
    var footprint_6: f32;
    var L_1: vec3<f32>;
    var z_1: f32;
    var clearance: f32;
    var pen: f32;
    var band_4: vec3<f32>;
    var local_42: f32;
    var lit: f32;
    var oblique: f32;
    var alpha_1: f32;
    var phase_4: f32;
    var forwardScatter: f32;
    var litSide: f32;
    var sunAngle: f32;
    var reflected: f32;
    var transmittedLight: f32;
    var shade_2: f32;
    var tint: vec3<f32>;
    var col_3: vec3<f32>;

    rd_1 = rd;
    dir_9 = dir_8;
    angular_1 = angular;
    hit_1 = hit;
    disc_2 = disc_1;
    let _e148 = c_3;
    if (_e148 <= 1f) {
        let _e151 = eye_3;
        let _e152 = dir_9;
        angular_1 = cross(_e151, _e152);
    }
    let _e154 = dir_9;
    if (abs(_e154.y) < 0.0000001f) {
        local_41 = 0.0000001f;
    } else {
        let _e160 = dir_9;
        local_41 = _e160.y;
    }
    let _e163 = local_41;
    den = _e163;
    let _e165 = angular_1;
    let _e168 = angular_1;
    let _e172 = den;
    p_40 = (vec3<f32>(_e165.z, 0f, -(_e168.x)) / vec3(_e172));
    let _e176 = p_40;
    r_14 = length(_e176);
    let _e179 = r_14;
    let _e180 = fwidth(_e179);
    footprint_6 = max((_e180 * 0.7f), 0.000001f);
    let _e186 = light;
    let _e188 = flatten;
    L_1 = normalize((_e186 * vec3<f32>(1f, _e188, 1f)));
    let _e194 = p_40;
    let _e195 = L_1;
    z_1 = -(dot(_e194, _e195));
    let _e199 = p_40;
    let _e200 = L_1;
    clearance = length(cross(_e199, _e200));
    let _e204 = clearance;
    let _e205 = fwidth(_e204);
    let _e207 = shadowSource;
    let _e211 = z_1;
    pen = max(_e205, (max(0.00042f, _e207.x) * max(0f, _e211)));
    let _e216 = eye_3;
    let _e218 = dir_9;
    let _e223 = r_14;
    let _e224 = ringLimits;
    let _e228 = r_14;
    let _e229 = ringLimits;
    let _e233 = c_3;
    if (((((_e216.y * _e218.y) >= 0f) || (_e223 < _e224.x)) || (_e228 > _e229.y)) || (_e233 <= 0f)) {
        return vec4(0f);
    }
    let _e239 = hit_1;
    let _e240 = p_40;
    let _e241 = dir_9;
    let _e244 = disc_2;
    if (_e239 && (dot(_e240, _e241) >= -(sqrt(max(0f, _e244))))) {
        return vec4(0f);
    }
    let _e252 = r_14;
    let _e253 = footprint_6;
    let _e254 = ringSample(_e252, _e253);
    band_4 = _e254;
    let _e256 = band_4;
    if (_e256.x < 0.0001f) {
        return vec4(0f);
    }
    let _e262 = z_1;
    if (_e262 <= 0f) {
        local_42 = 1f;
    } else {
        let _e267 = pen;
        let _e270 = pen;
        let _e272 = clearance;
        local_42 = smoothstep((1f - _e267), (1f + _e270), _e272);
    }
    let _e275 = local_42;
    lit = _e275;
    let _e277 = lit;
    let _e278 = p_40;
    let _e279 = illumination(_e278);
    lit = (_e277 * _e279);
    let _e283 = rd_1;
    oblique = (1f / max(0.045f, abs(_e283.y)));
    let _e292 = band_4;
    let _e296 = oblique;
    alpha_1 = (1f - pow(max(0.001f, (1f - _e292.x)), _e296));
    let _e300 = rd_1;
    let _e301 = light;
    phase_4 = dot(_e300, _e301);
    let _e305 = phase_4;
    forwardScatter = pow(max(0f, _e305), 12f);
    let _e311 = light;
    let _e313 = eye_3;
    litSide = step(0f, (_e311.y * _e313.y));
    let _e318 = light;
    sunAngle = sqrt(abs(_e318.y));
    let _e325 = sunAngle;
    let _e330 = phase_4;
    reflected = ((0.61f + (0.42f * _e325)) * (0.81f - (0.19f * _e330)));
    let _e338 = band_4;
    let _e345 = forwardScatter;
    transmittedLight = ((0.15f + (0.62f * (1f - _e338.x))) * (0.84f + (0.6f * _e345)));
    let _e350 = transmittedLight;
    let _e351 = reflected;
    let _e352 = litSide;
    shade_2 = mix(_e350, _e351, _e352);
    let _e363 = band_4;
    tint = mix(vec3<f32>(0.82f, 0.88f, 1f), vec3<f32>(1.05f, 0.94f, 0.79f), vec3(_e363.z));
    let _e368 = tint;
    let _e371 = band_4;
    let _e377 = lit;
    let _e378 = shade_2;
    col_3 = ((_e368 * (0.16f + (0.86f * _e371.y))) * (0.066f + (_e377 * _e378)));
    let _e383 = giantType;
    if (_e383 == 0i) {
        let _e386 = alpha_1;
        let _e389 = forwardScatter;
        alpha_1 = (_e386 * (0.26f + (0.54f * _e389)));
    }
    let _e393 = giantType;
    if (_e393 == 3i) {
        let _e396 = alpha_1;
        let _e399 = forwardScatter;
        alpha_1 = (_e396 * (0.53f + (0.33f * _e399)));
    }
    let _e403 = giantType;
    if (_e403 == 1i) {
        let _e406 = alpha_1;
        let _e409 = p_40;
        let _e410 = eye_3;
        let _e413 = radius;
        alpha_1 = (_e406 * smoothstep(77f, 640f, (length((_e409 - _e410)) * _e413)));
    }
    let _e417 = alpha_1;
    let _e420 = altitude;
    alpha_1 = (_e417 * smoothstep(24000f, 230000f, _e420));
    let _e423 = col_3;
    let _e424 = alpha_1;
    return vec4<f32>(_e423.x, _e423.y, _e423.z, _e424);
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var dir_10: vec3<f32>;
    var q_10: f32;
    var a_20: f32;
    var angular_2: vec3<f32> = vec3(0f);
    var disc_3: f32;
    var hit_2: bool;
    var rings: vec4<f32>;
    var gas: bool = true;
    var stretch_1: f32;
    var local_43: f32;
    var depth: f32;
    var local_44: f32;
    var top_1: f32;
    var inside: bool;
    var local_45: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_46: f32;
    var dist_8: f32;
    var local_47: vec3<f32>;
    var p_41: vec3<f32>;
    var n_9: vec3<f32>;
    var mu_12: f32;
    var shadowPoint: vec3<f32>;
    var uv_40: vec2<f32>;
    var col_4: vec3<f32> = vec3(0f);
    var alpha_2: f32 = 1f;
    var gasDepth: f32;
    var sun_2: f32;
    var grazing: f32;
    var blue: vec3<f32>;
    var twilight: f32;
    var local_48: vec3<f32>;

    let _e138 = vRay_1;
    clipStars(normalize(_e138));
    let _e140 = vRay_1;
    let _e142 = modelSpace(normalize(_e140));
    rd_2 = _e142;
    let _e144 = rd_2;
    let _e146 = flatten;
    dir_10 = (_e144 * vec3<f32>(1f, _e146, 1f));
    let _e151 = eye_3;
    let _e152 = dir_10;
    q_10 = dot(_e151, _e152);
    let _e155 = dir_10;
    let _e156 = dir_10;
    a_20 = dot(_e155, _e156);
    let _e162 = q_10;
    let _e163 = q_10;
    let _e165 = a_20;
    let _e166 = c_3;
    disc_3 = ((_e162 * _e163) - (_e165 * _e166));
    let _e170 = c_3;
    if (_e170 > 1f) {
        {
            let _e173 = moment;
            let _e174 = vScreen_1;
            let _e180 = vRay_1;
            angular_2 = ((_e173 * vec3<f32>(_e174.x, _e174.y, 1f)) / vec3(length(_e180)));
            let _e184 = a_20;
            let _e185 = angular_2;
            let _e186 = angular_2;
            disc_3 = (_e184 - dot(_e185, _e186));
        }
    }
    let _e189 = disc_3;
    let _e192 = q_10;
    let _e196 = c_3;
    hit_2 = (((_e189 >= 0f) && (_e192 < 0f)) && (_e196 >= 0f));
    let _e201 = rd_2;
    let _e202 = dir_10;
    let _e203 = angular_2;
    let _e204 = hit_2;
    let _e205 = disc_3;
    let _e206 = ringView(_e201, _e202, _e203, _e204, _e205);
    rings = _e206;
    let _e225 = giantScale;
    stretch_1 = max(0.1f, _e225);
    if false {
        local_43 = 8500f;
    } else {
        let _e233 = stretch_1;
        local_43 = (26400f * _e233);
    }
    let _e236 = local_43;
    depth = _e236;
    if false {
        local_44 = 106000f;
    } else {
        let _e243 = stretch_1;
        local_44 = (365000f * _e243);
    }
    let _e246 = local_44;
    top_1 = _e246;
    let _e248 = gas;
    let _e249 = altitude;
    let _e250 = top_1;
    inside = (_e248 && (_e249 < _e250));
    let _e254 = hit_2;
    let _e256 = gas;
    if (!(_e254) && !(_e256)) {
        discard;
    }
    let _e260 = q_10;
    if (_e260 < 0f) {
        let _e264 = disc_3;
        let _e265 = a_20;
        local_45 = (1f - (_e264 / _e265));
    } else {
        let _e268 = c_3;
        local_45 = (_e268 + 1f);
    }
    let _e272 = local_45;
    closest_1 = sqrt(max(0f, _e272));
    let _e277 = closest_1;
    let _e280 = radius;
    limbHeight = max(0f, ((_e277 - 1f) * _e280));
    let _e284 = hit_2;
    let _e286 = limbHeight;
    let _e287 = top_1;
    if (!(_e284) && (_e286 > _e287)) {
        {
            let _e290 = rings;
            if (_e290.w > 0f) {
                {
                    let _e294 = rings;
                    let _e296 = exposure;
                    let _e297 = (_e294.xyz * _e296);
                    let _e298 = rings;
                    pv_fragColor = vec4<f32>(_e297.x, _e297.y, _e297.z, _e298.w);
                    return;
                }
            }
            discard;
        }
    }
    let _e304 = hit_2;
    if _e304 {
        let _e305 = c_3;
        let _e306 = q_10;
        let _e309 = disc_3;
        local_46 = (_e305 / (-(_e306) + sqrt(max(0f, _e309))));
    } else {
        let _e315 = q_10;
        let _e317 = a_20;
        local_46 = max(0f, (-(_e315) / _e317));
    }
    let _e321 = local_46;
    dist_8 = _e321;
    let _e323 = c_3;
    let _e326 = q_10;
    if ((_e323 > 1f) && (_e326 < 0f)) {
        let _e330 = dir_10;
        let _e331 = angular_2;
        let _e334 = disc_3;
        let _e337 = dir_10;
        let _e340 = a_20;
        local_47 = ((cross(_e330, _e331) - (sqrt(max(0f, _e334)) * _e337)) / vec3(_e340));
    } else {
        let _e343 = eye_3;
        let _e344 = dist_8;
        let _e345 = dir_10;
        local_47 = (_e343 + (_e344 * _e345));
    }
    let _e349 = local_47;
    p_41 = _e349;
    let _e351 = p_41;
    let _e353 = flatten;
    n_9 = normalize((_e351 * vec3<f32>(1f, _e353, 1f)));
    let _e359 = n_9;
    let _e360 = light;
    mu_12 = dot(_e359, _e360);
    let _e363 = p_41;
    shadowPoint = _e363;
    let _e366 = shadowPoint;
    let _e368 = flatten;
    shadowPoint.y = (_e366.y / _e368);
    let _e370 = shadowPoint;
    let _e371 = illumination(_e370);
    sunlit = _e371;
    let _e372 = sunlit;
    let _e373 = shadowPoint;
    let _e374 = ringLight(_e373);
    sunlit = (_e372 * _e374);
    let _e376 = p_41;
    let _e378 = uvmap(normalize(_e376));
    uv_40 = _e378;
    let _e385 = hit_2;
    if _e385 {
        {
            if false {
                let _e389 = rd_2;
                let _e390 = p_41;
                let _e391 = n_9;
                let _e392 = uv_40;
                let _e393 = dist_8;
                let _e394 = mu_12;
                let _e395 = earth(_e389, _e390, _e391, _e392, _e393, _e394);
                col_4 = _e395;
            } else {
                if true {
                    let _e399 = rd_2;
                    let _e400 = p_41;
                    let _e401 = n_9;
                    let _e402 = uv_40;
                    let _e403 = dist_8;
                    let _e404 = mu_12;
                    let _e405 = jupiter(_e399, _e400, _e401, _e402, _e403, _e404);
                    col_4 = _e405;
                } else {
                    let _e406 = rd_2;
                    let _e407 = n_9;
                    let _e408 = uv_40;
                    let _e409 = dist_8;
                    let _e410 = mu_12;
                    let _e411 = rock(_e406, _e407, _e408, _e409, _e410);
                    col_4 = _e411;
                }
            }
        }
    } else {
        {
            let _e412 = limbHeight;
            let _e413 = depth;
            gasDepth = (_e412 / _e413);
            let _e419 = mu_12;
            let _e421 = sunlit;
            sun_2 = (smoothstep(-0.23f, 0.14f, _e419) * _e421);
            let _e427 = gasDepth;
            grazing = (1f - exp((-5.4f * exp((-(_e427) * 0.83f)))));
            let _e444 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e444) * 0.34f))));
            let _e452 = blue;
            let _e457 = gasDepth;
            blue = (_e452 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e457) * 0.84f))));
            let _e467 = mu_12;
            twilight = (1f - smoothstep(0.035f, 0.22f, abs((_e467 + 0.086f))));
            let _e474 = blue;
            let _e479 = twilight;
            let _e481 = gasDepth;
            blue = (_e474 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e479) * exp((-(_e481) * 0.48f))));
            if true {
                let _e491 = gasRim();
                let _e494 = gasDepth;
                local_48 = (_e491 * (0.43f + (0.58f * exp((-(_e494) * 0.82f)))));
            } else {
                let _e502 = blue;
                local_48 = _e502;
            }
            let _e504 = local_48;
            let _e507 = sun_2;
            col_4 = (_e504 * (0.072f + (0.92f * _e507)));
            if false {
                let _e522 = gasDepth;
                let _e531 = sun_2;
                col_4 = (mix(vec3<f32>(0.23f, 0.72f, 0.92f), vec3<f32>(0.99f, 0.74f, 0.34f), vec3(exp((-(_e522) * 0.88f)))) * (0.2f + (0.8f * _e531)));
            }
            let _e535 = grazing;
            let _e538 = sun_2;
            alpha_2 = (_e535 * (0.5f + (0.5f * _e538)));
            let _e542 = q_10;
            if (_e542 > 0f) {
                let _e545 = alpha_2;
                let _e548 = top_1;
                let _e549 = altitude;
                alpha_2 = (_e545 * (1f - smoothstep(0f, _e548, _e549)));
            }
        }
    }
    let _e553 = rings;
    if (_e553.w > 0f) {
        {
            let _e557 = rings;
            let _e560 = rings;
            let _e563 = alpha_2;
            alpha_2 = (_e557.w + ((1f - _e560.w) * _e563));
            let _e566 = col_4;
            let _e567 = rings;
            let _e569 = rings;
            let _e571 = alpha_2;
            col_4 = mix(_e566, _e567.xyz, vec3((_e569.w / _e571)));
        }
    }
    let _e575 = col_4;
    let _e576 = exposure;
    col_4 = (_e575 * _e576);
    let _e578 = col_4;
    let _e579 = pv_fragCoord;
    let _e581 = hash(_e579.xy);
    col_4 = (_e578 + vec3(((_e581 - 0.5f) / 256f)));
    let _e588 = col_4;
    let _e593 = clamp(_e588, vec3(0f), vec3(1f));
    let _e594 = alpha_2;
    pv_fragColor = vec4<f32>(_e593.x, _e593.y, _e593.z, _e594);
    return;
}

fn main_1() {
    let _e138 = pv_uniforms;
    foregroundA = _e138.pv_foregroundA;
    let _e140 = pv_uniforms;
    foregroundB = _e140.pv_foregroundB;
    let _e142 = pv_uniforms;
    tileOrigin = _e142.pv_tileOrigin;
    let _e144 = pv_uniforms;
    tileWeight = _e144.pv_tileWeight;
    let _e146 = pv_uniforms;
    tileBody = _e146.pv_tileBody;
    let _e148 = pv_uniforms;
    eye_3 = _e148.pv_eye;
    let _e150 = pv_uniforms;
    moment = _e150.pv_moment;
    let _e152 = pv_uniforms;
    light = _e152.pv_light;
    let _e154 = pv_uniforms;
    axisX = _e154.pv_axisX;
    let _e156 = pv_uniforms;
    axisY = _e156.pv_axisY;
    let _e158 = pv_uniforms;
    axisZ = _e158.pv_axisZ;
    let _e160 = pv_uniforms;
    tint_1 = _e160.pv_tint;
    let _e162 = pv_uniforms;
    time = _e162.pv_time;
    let _e164 = pv_uniforms;
    simTime = _e164.pv_simTime;
    let _e166 = pv_uniforms;
    radius = _e166.pv_radius;
    let _e168 = pv_uniforms;
    flatten = _e168.pv_flatten;
    let _e170 = pv_uniforms;
    c_3 = _e170.pv_c;
    let _e172 = pv_uniforms;
    altitude = _e172.pv_altitude;
    let _e174 = pv_uniforms;
    shadowCount = _e174.pv_shadowCount;
    let _e176 = pv_uniforms;
    shadowSource = _e176.pv_shadowSource;
    let _e178 = pv_uniforms;
    shadowSun = _e178.pv_shadowSun;
    let _e180 = pv_uniforms;
    shadowPartner = _e180.pv_shadowPartner;
    let _e187 = pv_uniforms.pv_casters[0];
    casters[0i] = _e187;
    let _e193 = pv_uniforms.pv_casters[1];
    casters[1i] = _e193;
    let _e199 = pv_uniforms.pv_casters[2];
    casters[2i] = _e199;
    let _e205 = pv_uniforms.pv_casters[3];
    casters[3i] = _e205;
    let _e211 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e211;
    let _e217 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e217;
    let _e223 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e223;
    let _e229 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e229;
    let _e230 = pv_uniforms;
    exposure = _e230.pv_exposure;
    let _e232 = pv_uniforms;
    pressure = _e232.pv_pressure;
    let _e234 = pv_uniforms;
    artificial = _e234.pv_artificial;
    let _e236 = pv_uniforms;
    detail_1 = (_e236.pv_detail != 0u);
    let _e240 = pv_uniforms;
    weatherTime = _e240.pv_weatherTime;
    let _e242 = pv_uniforms;
    giantScale = _e242.pv_giantScale;
    let _e244 = pv_uniforms;
    mwStorm = _e244.pv_mwStorm;
    let _e246 = pv_uniforms;
    giantType = _e246.pv_giantType;
    let _e248 = pv_uniforms;
    ringLimits = _e248.pv_ringLimits;
    let _e250 = pv_uniforms;
    gpuViewportSize = _e250.pv_gpuViewportSize;
    let _e253 = gl_FragCoord_1;
    let _e255 = gpuViewportSize;
    let _e257 = gl_FragCoord_1;
    let _e260 = gl_FragCoord_1;
    let _e261 = _e260.zw;
    pv_fragCoord = vec4<f32>(_e253.x, (_e255.y - _e257.y), _e261.x, _e261.y);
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
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`ringLimits`,type:`vec2`,count:1,array:!1,offset:536,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:544,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:560,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`weather`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ocean`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`heightTex`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`localTile`,type:`sampler2D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ringProfile`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};