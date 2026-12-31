var e={label:`giant`,vertex:`struct PeriluneUniforms {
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
    let _e130 = value_1;
    let _e131 = dpdy(_e130);
    return -(_e131);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e130 = value_3;
    let _e131 = dpdy(_e130);
    return -(_e131);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e130 = value_5;
    let _e131 = dpdy(_e130);
    return -(_e131);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e130 = value_7;
    let _e131 = dpdy(_e130);
    return -(_e131);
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
    let _e137 = r_1;
    let _e138 = r_1;
    let _e140 = along_1;
    let _e141 = along_1;
    closest = sqrt(max(0f, ((_e137 * _e138) - (_e140 * _e141))));
    let _e149 = along_1;
    q = (abs(_e149) * 20.2202f);
    let _e154 = along_1;
    if (_e154 >= 0f) {
        {
            let _e157 = unit;
            let _e159 = r_1;
            let _e164 = invH;
            let _e169 = q;
            let _e172 = q;
            let _e175 = q;
            let _e184 = along_1;
            let _e185 = along_1;
            let _e187 = r_1;
            let _e188 = r_1;
            return (((_e157 * exp((-(max(0f, (_e159 - 1f))) * _e164))) / (1f + (_e169 * (1.12838f + ((0.64f * _e172) / (1f + _e175)))))) * sqrt(max(0f, (1f - ((_e184 * _e185) / (_e187 * _e188))))));
        }
    }
    let _e195 = closest;
    if (_e195 > 1.015f) {
        return 0f;
    }
    let _e200 = q;
    let _e203 = q;
    let _e205 = q;
    incoming = tanh(min(10f, (_e200 * (1.12838f + ((0.086f * _e203) * _e205)))));
    let _e212 = unit;
    let _e214 = incoming;
    let _e218 = closest;
    let _e223 = invH;
    return ((_e212 * (1f + _e214)) * exp((-(max(0f, (_e218 - 1f))) * _e223)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e132 = lamp_1;
    let _e136 = ray_1;
    let _e137 = lamp_1;
    let _e143 = ray_1;
    let _e144 = lamp_1;
    let _e148 = lamp_1;
    return (((_e132.w > 0f) && (dot(_e136, _e137.xyz) > 0f)) && (length(cross(_e143, _e144.xyz)) < _e148.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e130 = ray_3;
    let _e131 = foregroundA;
    let _e132 = eclipsed(_e130, _e131);
    let _e133 = ray_3;
    let _e134 = foregroundB;
    let _e135 = eclipsed(_e133, _e134);
    if (_e132 || _e135) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e133 = a_1;
    return clamp(_e133, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e133 = a_3;
    let _e134 = a_3;
    return (_e133 * _e134);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e133 = x_1;
    x_1 = clamp(_e133, -1f, 1f);
    let _e138 = x_1;
    let _e140 = x_1;
    let _e143 = x_1;
    let _e144 = x_1;
    return (acos(_e138) - (_e140 * sqrt(max(0f, (1f - (_e143 * _e144))))));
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
    let _e137 = d_1;
    let _e138 = r_3;
    let _e139 = s_1;
    if (_e137 >= (_e138 + _e139)) {
        return 1f;
    }
    let _e143 = d_1;
    let _e144 = r_3;
    let _e145 = s_1;
    if (_e143 <= abs((_e144 - _e145))) {
        let _e149 = r_3;
        let _e150 = s_1;
        if (_e149 >= _e150) {
            local = 0f;
        } else {
            let _e154 = r_3;
            let _e155 = s_1;
            let _e157 = sq((_e154 / _e155));
            local = (1f - _e157);
        }
        let _e160 = local;
        return _e160;
    }
    let _e161 = d_1;
    let _e162 = d_1;
    let _e164 = r_3;
    let _e165 = s_1;
    let _e167 = r_3;
    let _e168 = s_1;
    let _e173 = d_1;
    x_2 = (((_e161 * _e162) + ((_e164 - _e165) * (_e167 + _e168))) / (2f * _e173));
    let _e178 = x_2;
    let _e179 = r_3;
    let _e181 = capArea((_e178 / _e179));
    let _e182 = r_3;
    let _e183 = s_1;
    let _e185 = sq((_e182 / _e183));
    let _e187 = d_1;
    let _e188 = x_2;
    let _e190 = s_1;
    let _e192 = capArea(((_e187 - _e188) / _e190));
    let _e196 = sat((1f - (((_e181 * _e185) + _e192) / PI)));
    return _e196;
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
    let _e133 = shadowCount;
    if (_e133 == 0i) {
        return 1f;
    }
    loop {
        let _e143 = i;
        if !((_e143 < 4i)) {
            break;
        }
        {
            let _e150 = i;
            let _e151 = shadowCount;
            if (_e150 >= _e151) {
                break;
            }
            let _e153 = i;
            let _e155 = shadowStretch[_e153];
            companion = (_e155.w > 0f);
            let _e160 = companion;
            if _e160 {
                let _e161 = shadowSource;
                local_1 = _e161.zw;
            } else {
                let _e163 = shadowSource;
                local_1 = _e163.xy;
            }
            let _e166 = local_1;
            size = _e166;
            let _e168 = companion;
            if _e168 {
                let _e169 = shadowPartner;
                local_2 = _e169;
            } else {
                let _e170 = shadowSun;
                local_2 = _e170.xyz;
            }
            let _e173 = local_2;
            let _e174 = size;
            let _e176 = point_1;
            ray_4 = (_e173 - (_e174.y * _e176));
            let _e180 = size;
            let _e182 = ray_4;
            let _e183 = ray_4;
            width = (_e180.x * inverseSqrt(dot(_e182, _e183)));
            let _e188 = i;
            let _e190 = casters[_e188];
            let _e192 = point_1;
            offset = (_e190.xyz - _e192);
            let _e195 = i;
            let _e197 = shadowStretch[_e195];
            stretch = _e197.xyz;
            let _e200 = offset;
            let _e201 = stretch;
            let _e202 = stretch;
            let _e203 = offset;
            offset = (_e200 + (_e201 * dot(_e202, _e203)));
            let _e207 = ray_4;
            let _e208 = stretch;
            let _e209 = stretch;
            let _e210 = ray_4;
            ray_4 = normalize((_e207 + (_e208 * dot(_e209, _e210))));
            let _e215 = offset;
            let _e216 = ray_4;
            z = dot(_e215, _e216);
            let _e219 = z;
            if (_e219 > 0f) {
                {
                    let _e222 = offset;
                    let _e223 = z;
                    let _e224 = ray_4;
                    let _e228 = i;
                    let _e230 = casters[_e228];
                    let _e233 = z;
                    let _e234 = width;
                    let _e237 = transmitted(length((_e222 - (_e223 * _e224))), _e230.w, max(0.0000001f, (_e233 * _e234)));
                    disk = _e237;
                    let _e239 = companion;
                    if _e239 {
                        let _e240 = secondary;
                        let _e241 = disk;
                        secondary = min(_e240, _e241);
                    } else {
                        let _e243 = visible;
                        let _e244 = disk;
                        visible = min(_e243, _e244);
                    }
                }
            }
        }
        continuing {
            let _e147 = i;
            i = (_e147 + 1i);
        }
    }
    let _e246 = visible;
    let _e247 = secondary;
    let _e248 = shadowSun;
    return mix(_e246, _e247, _e248.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e133 = p_1;
    p3_ = fract((vec3<f32>(_e133.xyx) * 0.1031f));
    let _e140 = p3_;
    let _e141 = p3_;
    let _e142 = p3_;
    p3_ = (_e140 + vec3(dot(_e141, (_e142.yzx + vec3(33.33f)))));
    let _e150 = p3_;
    let _e152 = p3_;
    let _e155 = p3_;
    return fract(((_e150.x + _e152.y) * _e155.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e133 = n_1;
    let _e135 = n_1;
    let _e143 = n_1;
    return vec2<f32>(((atan2(_e133.z, _e135.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e143.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e133 = v_1;
    let _e134 = axisX;
    let _e136 = v_1;
    let _e137 = axisY;
    let _e139 = v_1;
    let _e140 = axisZ;
    return vec3<f32>(dot(_e133, _e134), dot(_e136, _e137), dot(_e139, _e140));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e133 = uv_1;
    let _e135 = uv_1;
    return vec2<f32>(_e133.x, clamp(_e135.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e135 = uv_3;
    let _e136 = dpdx(_e135);
    a_4 = _e136;
    let _e138 = uv_3;
    let _e139 = pv_dFdy_1(_e138);
    b = _e139;
    let _e141 = a_4;
    if (abs(_e141.x) > 0.5f) {
        let _e147 = a_4;
        let _e149 = a_4;
        a_4.x = (_e147.x - sign(_e149.x));
    }
    let _e153 = b;
    if (abs(_e153.x) > 0.5f) {
        let _e159 = b;
        let _e161 = b;
        b.x = (_e159.x - sign(_e161.x));
    }
    let _e165 = uv_3;
    let _e166 = coord(_e165);
    let _e167 = a_4;
    let _e168 = b;
    let _e169 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e166, _e167, _e168);
    return _e169;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e137 = uv_5;
    let _e138 = readMap(pv_map_texture_1, pv_map_sampler_1, _e137);
    return _e138;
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
    let _e135 = p_3;
    let _e139 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e135 / vec2(256f)));
    return _e139.x;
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
    let _e146 = scale_3;
    let _e147 = gradient_5;
    let _e148 = noisePixels(_e146, _e147);
    pixels_2 = _e148;
    let _e151 = p_5;
    let _e152 = pixels_2;
    let _e153 = noise(_e151, _e152);
    n_2 = (0.5f * _e153);
    let _e156 = r_4;
    let _e157 = p_5;
    p_5 = (_e156 * _e157);
    let _e159 = pixels_2;
    pixels_2 = (_e159 * 2.09f);
    let _e162 = n_2;
    let _e164 = p_5;
    let _e165 = pixels_2;
    let _e166 = noise(_e164, _e165);
    n_2 = (_e162 + (0.25f * _e166));
    let _e169 = r_4;
    let _e170 = p_5;
    p_5 = (_e169 * _e170);
    let _e172 = pixels_2;
    pixels_2 = (_e172 * 2.09f);
    let _e175 = n_2;
    let _e177 = p_5;
    let _e178 = pixels_2;
    let _e179 = noise(_e177, _e178);
    n_2 = (_e175 + (0.14f * _e179));
    let _e182 = r_4;
    let _e183 = p_5;
    p_5 = (_e182 * _e183);
    let _e185 = pixels_2;
    pixels_2 = (_e185 * 2.09f);
    let _e188 = n_2;
    let _e190 = p_5;
    let _e191 = pixels_2;
    let _e192 = noise(_e190, _e191);
    n_2 = (_e188 + (0.075f * _e192));
    let _e195 = n_2;
    let _e197 = r_4;
    let _e198 = p_5;
    let _e200 = pixels_2;
    let _e203 = noise((_e197 * _e198), (_e200 * 2.09f));
    return (_e195 + (0.035f * _e203));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e133 = p_7;
    let _e141 = fbm(_e133, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e141;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e133 = p_9;
    f = fract(_e133);
    let _e136 = p_9;
    i_1 = floor(_e136);
    let _e139 = f;
    let _e140 = f;
    let _e144 = f;
    f = ((_e139 * _e140) * (vec3(3f) - (2f * _e144)));
    let _e149 = i_1;
    let _e151 = f;
    let _e157 = i_1;
    a_5 = ((_e149.xy + _e151.xy) + (vec2<f32>(37f, 17f) * _e157.z));
    let _e162 = a_5;
    let _e170 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e162 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e172 = a_5;
    let _e181 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e172 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e183 = f;
    return mix(_e170.x, _e181.x, _e183.z);
}

fn advectedWeather(uv_6: vec2<f32>) -> vec3<f32> {
    var uv_7: vec2<f32>;
    var field: vec4<f32>;

    uv_7 = uv_6;
    let _e134 = uv_7;
    let _e137 = uv_7;
    let _e144 = textureSampleLevel(pv_nativeWeather_texture, pv_nativeWeather_sampler, vec2<f32>(fract(_e134.x), clamp(_e137.y, 0f, 1f)), 0f);
    field = _e144;
    let _e147 = field;
    let _e153 = field;
    return (((2f * _e147.xyz) - vec3(1f)) * _e153.w);
}

fn advectedCloud(density: f32, tracer: f32) -> f32 {
    var density_1: f32;
    var tracer_1: f32;
    var edge: f32;

    density_1 = density;
    tracer_1 = tracer;
    let _e138 = density_1;
    let _e143 = density_1;
    edge = (smoothstep(0.018f, 0.19f, _e138) * (1f - smoothstep(0.76f, 1f, _e143)));
    let _e148 = density_1;
    let _e150 = tracer_1;
    let _e152 = edge;
    let _e155 = sat((_e148 + ((0.24f * _e150) * _e152)));
    return _e155;
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e134 = a_7;
    c = cos(_e134);
    let _e137 = a_7;
    s_2 = sin(_e137);
    let _e140 = c;
    let _e141 = s_2;
    let _e142 = s_2;
    let _e144 = c;
    return mat2x2<f32>(vec2<f32>(_e140, _e141), vec2<f32>(-(_e142), _e144));
}

fn stormOffset(uv_8: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_9: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_9 = uv_8;
    center_1 = center;
    axes_1 = axes;
    let _e138 = uv_9;
    let _e139 = center_1;
    p_10 = (_e138 - _e139);
    let _e143 = p_10;
    let _e145 = p_10;
    p_10.x = (_e143.x - round(_e145.x));
    let _e149 = p_10;
    let _e150 = axes_1;
    return (_e149 / _e150);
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
    let _e140 = uv_11;
    let _e141 = origin_1;
    let _e142 = axes_3;
    let _e143 = stormOffset(_e140, _e141, _e142);
    p_11 = _e143;
    let _e145 = p_11;
    r_5 = length(_e145);
    let _e148 = phase_1;
    let _e149 = turn(_e148);
    let _e150 = p_11;
    core = (_e149 * _e150);
    let _e153 = phase_1;
    let _e157 = phase_1;
    let _e160 = r_5;
    let _e168 = turn(((sin(_e153) * 0.31f) + (sin(((_e157 * 2f) + (_e160 * 7f))) * 0.076f)));
    let _e169 = p_11;
    rim = (_e168 * _e169);
    let _e172 = rim;
    let _e173 = core;
    let _e177 = r_5;
    diff = mix(_e172, _e173, vec2((1f - smoothstep(0.46f, 1.03f, _e177))));
    let _e183 = uv_11;
    let _e184 = diff;
    let _e185 = p_11;
    let _e187 = axes_3;
    let _e192 = r_5;
    let _e193 = r_5;
    return (_e183 + (((_e184 - _e185) * _e187) * (1f - smoothstep(0.24f, 1.15f, (_e192 * _e193)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e135 = t_1;
    a_8 = (fract((_e135 + 0.5f)) - 0.5f);
    let _e144 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e144));
    let _e147 = a_8;
    let _e148 = t_1;
    return vec2<f32>(_e147, (fract(_e148) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e137 = u_1;
    let _e143 = u_1;
    return vec2<f32>(cos((6.2831855f * _e137)), sin((6.2831855f * _e143)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e134 = lat_1;
    x_3 = abs(_e134);
    let _e140 = lat_1;
    west = (-9f - (5f * cos((_e140 * 13f))));
    let _e148 = x_3;
    let _e153 = sq(((_e148 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e153)));
    let _e160 = x_3;
    let _e165 = sq(((_e160 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e165)));
    let _e170 = west;
    let _e171 = east;
    let _e173 = polar;
    return ((_e170 + _e171) + _e173);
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
    let _e136 = uv_13;
    phi = (PI * (_e136.y - 0.5f));
    let _e142 = weatherTime;
    t_2 = (_e142 / dayLength);
    let _e146 = phi;
    cosLat = max(0.22f, cos(_e146));
    let _e150 = phi;
    let _e151 = earthJet(_e150);
    zonal = _e151;
    let _e153 = uv_13;
    let _e155 = parallelCircle(_e153.x);
    unit_1 = _e155;
    let _e157 = unit_1;
    let _e160 = phi;
    let _e163 = t_2;
    let _e169 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e157 * 0.024f) + vec2<f32>((_e160 * 0.093f), (_e163 * 0.002f))), 0f);
    eddy = (_e169.yz - vec2(0.5f));
    let _e175 = phi;
    let _e178 = unit_1;
    let _e183 = t_2;
    wave = sin((((_e175 * 16f) + (_e178.y * 4f)) + (_e183 * 0.81f)));
    let _e189 = zonal;
    let _e190 = eddy;
    let _e197 = cosLat;
    let _e200 = wave;
    let _e202 = eddy;
    wind = vec2<f32>((((_e189 + (_e190.x * 12f)) * 0.002156f) / _e197), (((0.57f * _e200) + _e202.y) * 0.019f));
    let _e209 = uv_13;
    let _e210 = wind;
    let _e211 = age_1;
    q_1 = (_e209 - (_e210 * _e211));
    let _e215 = q_1;
    let _e217 = t_2;
    let _e220 = phi;
    let _e227 = t_2;
    let _e230 = unit_1;
    q_1 = (_e215 + vec2<f32>((0.00067f * cos(((_e217 * 5.2f) + (_e220 * 14f)))), (0.0012f * sin(((_e227 * 4.6f) + (_e230.x * 13f))))));
    let _e239 = q_1;
    let _e246 = t_2;
    let _e250 = vortex(_e239, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e246) * 1.94f));
    q_1 = _e250;
    let _e251 = q_1;
    let _e258 = t_2;
    let _e262 = vortex(_e251, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e258) * 2.83f));
    q_1 = _e262;
    let _e263 = q_1;
    let _e270 = t_2;
    let _e273 = vortex(_e263, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e270 * 2.22f));
    q_1 = _e273;
    let _e274 = q_1;
    return _e274;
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
    let _e136 = uv_15;
    phi_1 = (PI * (_e136.y - 0.5f));
    let _e142 = uv_15;
    let _e144 = parallelCircle(_e142.x);
    unit_2 = _e144;
    let _e147 = phi_1;
    let _e150 = unit_2;
    let _e155 = unit_2;
    let _e159 = weatherTime;
    wave_1 = sin(((((21f * _e147) + (3.3f * _e150.y)) + (7.7f * _e155.x)) + (_e159 * 0.000035f)));
    let _e165 = phi_1;
    let _e166 = earthJet(_e165);
    jet = _e166;
    let _e168 = jet;
    let _e178 = jet;
    jump = ((clamp((_e168 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e178));
    let _e182 = uv_15;
    let _e183 = jet;
    let _e184 = jump;
    let _e189 = phi_1;
    let _e194 = wave_1;
    let _e197 = age_3;
    let _e201 = wave_1;
    return ((_e182 - (vec2<f32>((((_e183 + _e184) * 0.002156f) / max(0.24f, cos(_e189))), (0.009f * _e194)) * _e197)) + vec2<f32>((0.0038f * _e201), 0.0015f));
}

fn cycloneOffset(uv_16: vec2<f32>) -> vec3<f32> {
    var uv_17: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_17 = uv_16;
    let _e136 = uv_17;
    let _e140 = uv_17;
    let _e145 = uv_17;
    let _e150 = uv_17;
    if ((((_e136.x > 0.62f) && (_e140.x < 0.717f)) && (_e145.y > 0.54f)) && (_e150.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e158 = uv_17;
        let _e162 = uv_17;
        let _e167 = uv_17;
        let _e172 = uv_17;
        if ((((_e158.x > 0.31f) && (_e162.x < 0.391f)) && (_e167.y > 0.551f)) && (_e172.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e180 = uv_17;
            let _e184 = uv_17;
            let _e189 = uv_17;
            let _e194 = uv_17;
            if ((((_e180.x > 0.834f) && (_e184.x < 0.952f)) && (_e189.y > 0.532f)) && (_e194.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e202 = uv_17;
                let _e206 = uv_17;
                let _e211 = uv_17;
                let _e216 = uv_17;
                if ((((_e202.x > 0.68f) && (_e206.x < 0.78f)) && (_e211.y > 0.361f)) && (_e216.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e226 = weatherTime;
    t_3 = (_e226 / dayLength);
    let _e232 = t_3;
    let _e238 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e232))), (0.0032f * sin((1.58f * _e238))));
    let _e245 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e245.y - 0.5f)))), 20015f) / vec2(438f));
    let _e258 = uv_17;
    let _e259 = origin_2;
    let _e261 = movement;
    let _e263 = scale_4;
    let _e264 = (((_e258 - _e259) - _e261) * _e263);
    let _e265 = origin_2;
    if (_e265.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e273 = local_3;
    return vec3<f32>(_e264.x, _e264.y, _e273);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e137 = p_13;
    let _e145 = mip_1;
    let _e146 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e137 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e145);
    return (_e146.xy - vec2(0.5f));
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
    let _e137 = local_5;
    let _e139 = local_5;
    let _e141 = local_5;
    u_2 = vec2<f32>(_e137.x, (_e139.y * _e141.z));
    let _e146 = u_2;
    r_6 = length(_e146);
    let _e149 = r_6;
    if (_e149 > 1.16f) {
        return vec4(0f);
    }
    let _e154 = weatherTime;
    t_4 = (_e154 / dayLength);
    let _e157 = u_2;
    let _e159 = u_2;
    theta = atan2(_e157.y, (_e159.x + 0.0000001f));
    let _e167 = t_4;
    let _e170 = r_6;
    let _e176 = turn(((-5.4f * _e167) + (1.61f * log((_e170 + 0.056f)))));
    let _e177 = u_2;
    a_9 = (_e176 * _e177);
    let _e181 = t_4;
    let _e186 = weatherAge((_e181 / 0.016f), (&mixing));
    age_4 = (_e186 * 0.016f);
    let _e192 = r_6;
    let _e193 = r_6;
    spin = (73f / (1f + ((_e192 * _e193) * 69f)));
    let _e200 = age_4;
    let _e203 = spin;
    let _e205 = turn((-(_e200.x) * _e203));
    let _e206 = a_9;
    b_1 = (_e205 * _e206);
    let _e209 = age_4;
    let _e212 = spin;
    let _e214 = turn((-(_e209.y) * _e212));
    let _e215 = a_9;
    c_1 = (_e214 * _e215);
    let _e220 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e220) * 0.027f)));
    let _e227 = a_9;
    let _e230 = mip_2;
    let _e231 = cycloneTexture((_e227 * 6.4f), _e230);
    outer = _e231;
    let _e235 = t_4;
    let _e237 = turn((-3.9f * _e235));
    let _e238 = u_2;
    let _e242 = mip_2;
    let _e243 = cycloneTexture(((_e237 * _e238) * 9f), _e242);
    squall = _e243;
    let _e246 = b_1;
    let _e249 = outer;
    let _e252 = mip_2;
    let _e253 = cycloneTexture(((17f * _e246) + (0.91f * _e249)), _e252);
    let _e255 = c_1;
    let _e258 = outer;
    let _e261 = mip_2;
    let _e262 = cycloneTexture(((17f * _e255) + (0.91f * _e258)), _e261);
    let _e263 = mixing;
    tower = mix(_e253, _e262, vec2(_e263));
    let _e267 = b_1;
    let _e270 = tower;
    let _e274 = mip_2;
    let _e275 = cycloneTexture(((_e267 * 53f) + (_e270 * 2f)), _e274);
    let _e276 = c_1;
    let _e279 = tower;
    let _e283 = mip_2;
    let _e284 = cycloneTexture(((_e276 * 53f) + (_e279 * 2f)), _e283);
    let _e285 = mixing;
    lobe = mix(_e275, _e284, vec2(_e285));
    let _e290 = a_9;
    let _e293 = lobe;
    let _e297 = tower;
    let _e300 = mip_2;
    let _e303 = cycloneTexture((((142f * _e290) + (2.6f * _e293)) + (2.1f * _e297)), (_e300 + 0.07f));
    fine = _e303;
    let _e307 = footprintKm_1;
    if (_e307 < 6f) {
        {
            let _e311 = a_9;
            let _e314 = lobe;
            let _e318 = fine;
            let _e322 = footprintKm_1;
            let _e330 = cycloneTexture((((461f * _e311) + (1.79f * _e314)) + (1.35f * _e318)), clamp(log2((max(0.001f, _e322) * 0.89f)), 0f, 3f));
            cu = _e330;
            let _e332 = cu;
            let _e336 = cu;
            let _e344 = footprintKm_1;
            curl = (((_e332.x * 0.29f) + (_e336.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e344)));
            let _e348 = footprintKm_1;
            if (_e348 < 1.6f) {
                {
                    let _e352 = cu;
                    let _e355 = fine;
                    detailOffset = ((1.63f * _e352) + (1.17f * _e355));
                    let _e360 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e360) * 1.72f)), 0f, 2f);
                    let _e370 = b_1;
                    let _e372 = detailOffset;
                    let _e374 = tuftMip;
                    let _e375 = cycloneTexture(((1216f * _e370) + _e372), _e374);
                    let _e377 = c_1;
                    let _e379 = detailOffset;
                    let _e381 = tuftMip;
                    let _e382 = cycloneTexture(((1216f * _e377) + _e379), _e381);
                    let _e383 = mixing;
                    tuft = mix(_e375, _e382, vec2(_e383));
                    let _e387 = curl;
                    let _e388 = tuft;
                    let _e395 = footprintKm_1;
                    curl = (_e387 + ((_e388.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e395))));
                }
            }
        }
    }
    let _e401 = outer;
    let _e405 = tower;
    let _e410 = lobe;
    let _e415 = fine;
    billow = ((((0.54f * _e401.x) + (0.42f * _e405.y)) + (0.29f * _e410.x)) + (0.17f * _e415.x));
    let _e421 = tower;
    let _e425 = lobe;
    let _e430 = fine;
    cell = (((0.43f * _e421.x) + (0.43f * _e425.y)) + (0.28f * _e430.y));
    let _e435 = r_6;
    let _e438 = outer;
    let _e443 = tower;
    let _e448 = squall;
    let _e454 = lobe;
    stormRadius = ((_e435 * (((1f + (0.14f * _e438.y)) + (0.13f * _e443.x)) + (0.23f * _e448.x))) + (0.014f * _e454.x));
    let _e459 = theta;
    let _e461 = t_4;
    let _e465 = r_6;
    let _e472 = outer;
    let _e477 = tower;
    phase_2 = ((((_e459 - (5.4f * _e461)) + (1.91f * log((_e465 + 0.054f)))) + (0.69f * _e472.x)) + (0.25f * _e477.x));
    let _e483 = phase_2;
    let _e491 = phase_2;
    let _e494 = r_6;
    let _e502 = phase_2;
    bands = (((0.52f * sin(((_e483 * 3f) + 1.48f))) + (0.28f * sin(((_e491 * 5f) + (_e494 * 7f))))) + (0.18f * sin(((_e502 * 7f) + 0.4f))));
    let _e511 = bands;
    let _e514 = billow;
    let _e518 = squall;
    spiral = (((_e511 * 0.154f) + (_e514 * 0.63f)) + (_e518.y * 0.16f));
    let _e524 = stormRadius;
    let _e529 = sq(((_e524 - 0.084f) / 0.047f));
    eyewall = exp(-(_e529));
    let _e536 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e536)) * 0.53f);
    let _e543 = central;
    let _e545 = spiral;
    let _e548 = eyewall;
    let _e552 = curl;
    density_2 = ((((0.31f + _e543) + _e545) + (0.39f * _e548)) + (0.39f * _e552));
    let _e558 = density_2;
    let _e560 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e558 - (0.21f * _e560)));
    let _e567 = stormRadius;
    let _e570 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e567 + (0.21f * min(0.32f, (_e570 / cycloneKm)))));
    let _e580 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e580));
    let _e586 = cell;
    let _e590 = billow;
    let _e594 = eyewall;
    let _e598 = spiral;
    let _e601 = curl;
    let _e604 = squall;
    shade = ((((((0.37f + (0.47f * _e586)) + (0.29f * _e590)) + (0.075f * _e594)) + (0.11f * _e598)) + _e601) + (0.21f * _e604.x));
    let _e609 = weight;
    let _e610 = cloud;
    let _e611 = eye;
    let _e613 = shade;
    let _e614 = sat(_e613);
    let _e615 = eyewall;
    let _e616 = eye;
    return vec4<f32>(_e609, (_e610 * _e611), _e614, (_e615 * _e616));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e135 = lat_3;
    a_10 = abs(_e135);
    let _e138 = giantType;
    if (_e138 == 0i) {
        {
            let _e142 = a_10;
            let _e145 = sq((_e142 / 0.164f));
            let _e150 = a_10;
            let _e155 = sq(((_e150 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e145))) + (48f * exp(-(_e155))));
            let _e163 = a_10;
            let _e168 = sq(((_e163 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e168)));
            let _e174 = a_10;
            let _e182 = lat_3;
            temperate = ((58f * sin(((_e174 * 35f) - 1.4f))) + (27f * sin(((_e182 * 63f) + 0.5f))));
            let _e191 = direct;
            let _e192 = west_1;
            let _e194 = temperate;
            let _e197 = a_10;
            return ((_e191 + _e192) + (_e194 * smoothstep(0.25f, 0.55f, _e197)));
        }
    }
    let _e201 = giantType;
    if (_e201 == 1i) {
        let _e205 = a_10;
        let _e208 = sq((_e205 / 0.31f));
        let _e213 = lat_3;
        let _e220 = lat_3;
        return (((408f * exp(-(_e208))) + (73f * cos((_e213 * 26f)))) + (34f * sin((_e220 * 55f))));
    }
    let _e226 = giantType;
    if (_e226 == 2i) {
        let _e234 = a_10;
        let _e240 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e234))) + (21f * sin((18f * _e240))));
    }
    let _e245 = giantType;
    if (_e245 == 3i) {
        let _e253 = a_10;
        let _e259 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e253))) + (81f * sin((14f * _e259))));
    }
    let _e264 = giantType;
    if (_e264 == 4i) {
        let _e268 = a_10;
        let _e271 = sq((_e268 / 0.61f));
        let _e277 = lat_3;
        return ((2850f * exp(-(_e271))) + (361f * cos((11f * _e277))));
    }
    let _e282 = giantType;
    if (_e282 == 10i) {
        let _e286 = a_10;
        let _e289 = sq((_e286 / 0.68f));
        let _e295 = lat_3;
        return ((2070f * exp(-(_e289))) + (344f * cos((17f * _e295))));
    }
    let _e300 = giantType;
    if (_e300 == 11i) {
        let _e304 = a_10;
        let _e307 = sq((_e304 / 0.31f));
        let _e312 = lat_3;
        let _e319 = lat_3;
        return (((253f * exp(-(_e307))) + (83f * sin((_e312 * 26f)))) + (51f * cos((_e319 * 43f))));
    }
    let _e325 = giantType;
    if (_e325 == 9i) {
        let _e329 = lat_3;
        let _e337 = lat_3;
        let _e345 = lat_3;
        return (((92f * cos(((_e329 * 24f) + 0.57f))) + (57f * sin((_e337 * 53f)))) + (37f * cos((11f * _e345))));
    }
    let _e350 = giantType;
    k = (f32(_e350) - 4f);
    let _e356 = lat_3;
    let _e358 = k;
    let _e361 = k;
    let _e368 = lat_3;
    let _e370 = k;
    let _e379 = a_10;
    let _e382 = sq((_e379 / 0.26f));
    return (((248f * cos(((_e356 * (9f + _e358)) + (_e361 * 0.35f)))) + (87f * sin((_e368 * (24f + (_e370 * 3f)))))) + (147f * exp(-(_e382))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    let _e134 = giantType;
    if (_e134 == 0i) {
        local_11 = 2.45f;
    } else {
        let _e138 = giantType;
        if (_e138 == 1i) {
            local_10 = 0.94f;
        } else {
            let _e142 = giantType;
            if (_e142 == 2i) {
                local_9 = 0.71f;
            } else {
                let _e146 = giantType;
                if (_e146 == 3i) {
                    local_8 = 0.48f;
                } else {
                    let _e150 = giantType;
                    let _e153 = giantType;
                    if ((_e150 == 4i) || (_e153 == 10i)) {
                        local_7 = 0.37f;
                    } else {
                        let _e158 = giantType;
                        if (_e158 == 9i) {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e164 = local_6;
                        local_7 = _e164;
                    }
                    let _e166 = local_7;
                    local_8 = _e166;
                }
                let _e168 = local_8;
                local_9 = _e168;
            }
            let _e170 = local_9;
            local_10 = _e170;
        }
        let _e172 = local_10;
        local_11 = _e172;
    }
    let _e174 = local_11;
    days = _e174;
    let _e176 = weatherTime;
    let _e177 = days;
    let _e182 = weatherAge((_e176 / (dayLength * _e177)), w_1);
    let _e183 = days;
    return (_e182 * _e183);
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
    let _e137 = weatherTime;
    f_1 = (_e137 / dayLength);
    let _e140 = uv_19;
    lat_4 = ((_e140.y - 0.5f) * PI);
    let _e147 = lat_4;
    c_2 = max(0.29f, cos(_e147));
    let _e154 = uv_19;
    lon = (6.2831855f * _e154.x);
    let _e158 = lat_4;
    let _e159 = giantWind(_e158);
    u_3 = _e159;
    let _e161 = giantType;
    if (_e161 == 1i) {
        local_17 = 77f;
    } else {
        let _e165 = giantType;
        if (_e165 == 2i) {
            local_16 = -51f;
        } else {
            let _e170 = giantType;
            if (_e170 == 3i) {
                local_15 = -153f;
            } else {
                let _e175 = giantType;
                let _e178 = giantType;
                if ((_e175 == 4i) || (_e178 == 10i)) {
                    local_14 = 1070f;
                } else {
                    let _e183 = giantType;
                    if (_e183 == 9i) {
                        local_13 = 0f;
                    } else {
                        let _e187 = giantType;
                        if (_e187 > 4i) {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e193 = local_12;
                        local_13 = _e193;
                    }
                    let _e195 = local_13;
                    local_14 = _e195;
                }
                let _e197 = local_14;
                local_15 = _e197;
            }
            let _e199 = local_15;
            local_16 = _e199;
        }
        let _e201 = local_16;
        local_17 = _e201;
    }
    let _e203 = local_17;
    current = _e203;
    let _e208 = radius;
    turns = (dayLength / (6.2831855f * _e208));
    let _e212 = uv_19;
    let _e214 = parallelCircle(_e212.x);
    let _e217 = lat_4;
    let _e220 = f_1;
    let _e226 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e214 * 0.016f) + vec2<f32>((_e217 * 0.1f), (_e220 * 0.003f))), 0f);
    curl_1 = (_e226.xy - vec2(0.5f));
    let _e232 = u_3;
    let _e233 = c_2;
    let _e235 = current;
    let _e237 = curl_1;
    let _e242 = turns;
    let _e245 = curl_1;
    let _e248 = lon;
    let _e251 = lat_4;
    let _e255 = f_1;
    vel = vec2<f32>(((((_e232 / _e233) - _e235) + (_e237.x * 16f)) * _e242), (0.0024f * (_e245.y + (0.36f * sin((((_e248 * 8f) + (_e251 * 38f)) - (_e255 * 2f)))))));
    let _e265 = uv_19;
    let _e266 = vel;
    let _e267 = age_6;
    let _e270 = current;
    let _e271 = f_1;
    let _e273 = turns;
    q_2 = ((_e265 - (_e266 * _e267)) - vec2<f32>(fract(((_e270 * _e271) * _e273)), 0f));
    let _e280 = giantType;
    if (_e280 == 0i) {
        {
            let _e283 = uv_19;
            let _e290 = stormOffset(_e283, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e290;
            let _e292 = q_2;
            let _e293 = uv_19;
            let _e297 = a_11;
            q_2 = mix(_e292, _e293, vec2((1f - smoothstep(0.87f, 2.14f, length(_e297)))));
            let _e303 = q_2;
            let _e310 = f_1;
            let _e314 = vortex(_e303, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e310) * 1.82f));
            q_2 = _e314;
            let _e315 = q_2;
            let _e322 = f_1;
            let _e326 = vortex(_e315, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e322) * 1.71f));
            q_2 = _e326;
        }
    }
    let _e327 = giantType;
    if (_e327 == 9i) {
        {
            let _e330 = q_2;
            let _e337 = age_6;
            let _e341 = vortex(_e330, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e337) * 1.72f));
            q_2 = _e341;
            let _e342 = q_2;
            let _e349 = age_6;
            let _e352 = vortex(_e342, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e349 * 1.11f));
            q_2 = _e352;
            let _e353 = q_2;
            let _e360 = age_6;
            let _e364 = vortex(_e353, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e360) * 1.4f));
            q_2 = _e364;
        }
    }
    let _e365 = q_2;
    return _e365;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e135 = p_15;
    i_2 = floor(_e135);
    let _e138 = p_15;
    f_2 = fract(_e138);
    let _e141 = f_2;
    let _e142 = f_2;
    let _e146 = f_2;
    f_2 = ((_e141 * _e142) * (vec3(3f) - (2f * _e146)));
    let _e151 = i_2;
    let _e153 = f_2;
    let _e159 = i_2;
    a_12 = ((_e151.xy + _e153.xy) + (vec2<f32>(37f, 17f) * _e159.z));
    let _e164 = a_12;
    let _e172 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e164 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e174 = a_12;
    let _e183 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e174 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e185 = f_2;
    return (mix(_e172.xy, _e183.xy, vec2(_e185.z)) - vec2(0.5f));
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
    let _e139 = oval_1;
    r_7 = length(_e139);
    let _e142 = r_7;
    if (_e142 > 1.38f) {
        let _e145 = mapped_1;
        return _e145;
    }
    let _e146 = weatherTime;
    days_1 = (_e146 / dayLength);
    let _e149 = days_1;
    let _e153 = turn((-(_e149) * 1.0471976f));
    let _e154 = oval_1;
    p_16 = (_e153 * _e154);
    let _e157 = p_16;
    let _e159 = (_e157 * 2.7f);
    let _e160 = r_7;
    let _e166 = turbulentPair(vec3<f32>(_e159.x, _e159.y, (_e160 * 2.2f)));
    swell = _e166;
    let _e169 = r_7;
    let _e172 = swell;
    let _e176 = turn(((1.38f * _e169) + (0.27f * _e172.y)));
    let _e177 = p_16;
    streamline = (_e176 * _e177);
    let _e181 = swell;
    let _e184 = r_7;
    let _e186 = swell;
    let _e191 = swell;
    let _e197 = r_7;
    h = mix((0.15f * _e181.y), ((_e184 + (0.14f * _e186.x)) + (0.062f * _e191.y)), smoothstep(0.04f, 0.31f, _e197));
    let _e201 = streamline;
    let _e203 = (_e201 * 6.1f);
    let _e204 = h;
    let _e210 = turbulentPair(vec3<f32>(_e203.x, _e203.y, (_e204 * 16f)));
    flow = _e210;
    let _e212 = h;
    let _e214 = flow;
    radial = (_e212 + (0.059f * _e214.y));
    let _e219 = streamline;
    let _e222 = flow;
    let _e225 = ((_e219 * 18f) + (_e222 * 1.31f));
    let _e226 = radial;
    let _e232 = turbulentPair(vec3<f32>(_e225.x, _e225.y, (_e226 * 48f)));
    roll = _e232;
    let _e234 = radial;
    let _e236 = roll;
    radial = (_e234 + (0.014f * _e236.x));
    let _e242 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e242);
    let _e245 = flow;
    let _e249 = roll;
    let _e254 = swell;
    cloud_1 = (((_e245.x * 0.39f) + (_e249.y * 0.29f)) + (_e254.y * 0.61f));
    let _e261 = radial;
    let _e264 = flow;
    let _e272 = radial;
    let _e275 = roll;
    winds = ((0.34f * sin(((_e261 * 41f) + (_e264.x * 2.48f)))) + (0.21f * sin(((_e272 * 107f) + (_e275.x * 2.6f)))));
    let _e284 = winds;
    let _e288 = pixel_1;
    winds = (_e284 * (1f - smoothstep(0.0008f, 0.0037f, _e288)));
    let _e292 = p_16;
    let _e295 = roll;
    let _e298 = ((_e292 * 48f) + (_e295 * 2.58f));
    let _e299 = radial;
    let _e305 = turbulentPair(vec3<f32>(_e298.x, _e298.y, (_e299 * 211f)));
    filaments = _e305;
    let _e307 = radial;
    let _e312 = sq(((_e307 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e312));
    let _e316 = radial;
    let _e321 = sq(((_e316 - 0.48f) / 0.245f));
    middle = exp(-(_e321));
    let _e327 = filaments;
    let _e331 = roll;
    let _e336 = cloud_1;
    let _e341 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e327.y * 0.46f) + (_e331.x * 0.46f)) + (_e336 * 0.67f)) + (0.23f * _e341)));
    let _e356 = cloud_1;
    let _e360 = winds;
    let _e363 = sat(((0.42f + (0.74f * _e356)) + (0.17f * _e360)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e363));
    let _e367 = rust;
    let _e372 = middle;
    rust = (_e367 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e372));
    let _e375 = rust;
    let _e381 = outer_1;
    let _e384 = white;
    let _e388 = wake;
    let _e391 = sat((((0.85f * _e381) + (0.49f * _e384)) + (0.21f * _e388)));
    windColor = mix(_e375, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e391));
    let _e395 = windColor;
    let _e398 = winds;
    let _e402 = cloud_1;
    let _e406 = filaments;
    windColor = (_e395 * (((0.94f + (0.16f * _e398)) + (0.39f * _e402)) + (0.17f * _e406.x)));
    let _e411 = mapped_1;
    let _e412 = windColor;
    let _e417 = r_7;
    outflow = mix(_e411, _e412, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e417)))));
    let _e424 = outflow;
    let _e430 = outer_1;
    let _e434 = white;
    let _e439 = white;
    let _e442 = sat((((0.19f * _e430) * (0.5f + (0.69f * _e434))) + (0.26f * _e439)));
    let _e446 = r_7;
    return mix(_e424, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e442 * (1f - smoothstep(0.81f, 1.29f, _e446)))));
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
    let _e137 = q_4;
    lat_5 = ((_e137.y - 0.5f) * PI);
    let _e143 = q_4;
    let _e145 = parallelCircle(_e143.x);
    let _e146 = lat_5;
    let _e148 = (_e145 * cos(_e146));
    let _e149 = lat_5;
    p_17 = vec3<f32>(_e148.x, _e148.y, _e149);
    let _e154 = giantType;
    k_1 = f32(_e154);
    let _e157 = weatherTime;
    t_5 = (_e157 / dayLength);
    let _e160 = k_1;
    let _e163 = k_1;
    let _e167 = t_5;
    seed = vec3<f32>((_e160 * 17.16f), (_e163 * 2.49f), (0.53f * _e167));
    let _e171 = p_17;
    let _e177 = seed;
    let _e179 = turbulentPair(((_e171 * vec3<f32>(5f, 5f, 14f)) + _e177));
    a_13 = _e179;
    let _e181 = p_17;
    let _e187 = seed;
    let _e190 = a_13;
    let _e191 = a_13;
    let _e199 = turbulentPair((((_e181 * vec3<f32>(12f, 12f, 31f)) + _e187.yzx) + (vec3<f32>(_e190.x, _e190.y, _e191.x) * 1.38f)));
    b_2 = _e199;
    let _e201 = p_17;
    let _e207 = seed;
    let _e210 = a_13;
    let _e212 = b_2;
    let _e219 = b_2;
    let _e220 = a_13;
    let _e228 = turbulentPair(((((_e201 * vec3<f32>(26f, 26f, 79f)) + _e207.zxy) + (vec3<f32>(_e210.y, _e212.x, _e212.y) * 1.31f)) + (vec3<f32>(_e219.x, _e219.y, _e220.x) * 0.73f)));
    d_2 = _e228;
    let _e233 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e233));
    let _e237 = p_17;
    let _e243 = seed;
    let _e245 = d_2;
    let _e246 = b_2;
    let _e254 = b_2;
    let _e255 = a_13;
    let _e263 = turbulentPair(((((_e237 * vec3<f32>(68f, 68f, 149f)) + _e243) + (vec3<f32>(_e245.x, _e245.y, _e246.x) * 1.23f)) + (vec3<f32>(_e254.x, _e254.y, _e255.y) * 1.13f)));
    let _e264 = fade;
    e = (_e263 * _e264);
    let _e268 = d_2;
    let _e272 = e;
    fine_1 = ((0.53f * _e268.y) + (0.47f * _e272.x));
    let _e277 = detail_1;
    let _e278 = footprint_1;
    if (_e277 && (_e278 < 0.015f)) {
        {
            let _e282 = p_17;
            let _e288 = e;
            let _e289 = d_2;
            let _e297 = b_2;
            let _e298 = d_2;
            let _e306 = turbulentPair((((_e282 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e288.x, _e288.y, _e289.x) * 1.76f)) + (vec3<f32>(_e297.x, _e297.y, _e298.y) * 2.1f)));
            grain = _e306;
            let _e308 = fine_1;
            let _e309 = grain;
            let _e316 = footprint_1;
            fine_1 = (_e308 + ((_e309.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e316))));
        }
    }
    let _e321 = a_13;
    let _e325 = b_2;
    let _e330 = d_2;
    let _e335 = fine_1;
    roll_1 = ((((_e321.y * 0.53f) + (_e325.x * 0.31f)) + (_e330.x * 0.16f)) + (_e335 * 0.089f));
    let _e340 = giantType;
    if (_e340 == 1i) {
        local_21 = 0.025f;
    } else {
        let _e344 = giantType;
        if (_e344 == 2i) {
            local_20 = 0.018f;
        } else {
            let _e348 = giantType;
            if (_e348 == 3i) {
                local_19 = 0.047f;
            } else {
                let _e352 = giantType;
                if (_e352 == 4i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e358 = local_18;
                local_19 = _e358;
            }
            let _e360 = local_19;
            local_20 = _e360;
        }
        let _e362 = local_20;
        local_21 = _e362;
    }
    let _e364 = local_21;
    amp = _e364;
    let _e366 = lat_5;
    let _e367 = roll_1;
    let _e368 = amp;
    height = (_e366 + (_e367 * _e368));
    let _e372 = a_13;
    let _e376 = b_2;
    let _e381 = d_2;
    let _e386 = fine_1;
    cloud_2 = ((((_e372.x * 0.51f) + (_e376.y * 0.39f)) + (_e381.y * 0.24f)) + (_e386 * 0.25f));
    let _e391 = a_13;
    let _e395 = b_2;
    let _e400 = d_2;
    let _e405 = e;
    ice = ((((_e391.y * 0.51f) + (_e395.x * 0.49f)) + (_e400.x * 0.35f)) + (_e405.y * 0.43f));
    let _e411 = height;
    let _e412 = cloud_2;
    let _e413 = fine_1;
    let _e414 = ice;
    return vec4<f32>(_e411, _e412, _e413, _e414);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e139 = h_2;
    let _e140 = mid_1;
    let _e142 = width_2;
    let _e144 = sq(((_e139 - _e140) / _e142));
    return exp(-(_e144));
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
    let _e137 = p_19;
    x_4 = _e137.x;
    let _e140 = p_19;
    let _e144 = x_4;
    let _e150 = rolls_1;
    y = ((_e140.y + (0.33f * sin((2.61f * _e144)))) + (0.49f * _e150));
    let _e156 = x_4;
    let _e159 = sq((_e156 + 0.33f));
    let _e162 = y;
    let _e165 = sq((_e162 + 0.04f));
    head = exp(((-3.1f * _e159) - (2.3f * _e165)));
    let _e172 = x_4;
    let _e175 = sq((_e172 - 0.88f));
    let _e178 = y;
    let _e179 = sq(_e178);
    tail = exp(((-0.48f * _e175) - (7.4f * _e179)));
    let _e184 = head;
    let _e187 = rolls_1;
    let _e191 = tail;
    let _e194 = rolls_1;
    plumeTop = ((_e184 * (0.67f + (1.06f * _e187))) + (_e191 * (0.47f + (1.43f * _e194))));
    let _e202 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e202);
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
    let _e139 = sheet_1;
    height_1 = _e139.x;
    let _e142 = height_1;
    a_14 = abs(_e142);
    let _e145 = weatherTime;
    t_6 = (_e145 / dayLength);
    let _e151 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e151));
    let _e155 = a_14;
    let _e158 = lane(_e155, 0.28f, 0.036f);
    let _e160 = a_14;
    let _e163 = lane(_e160, 0.54f, 0.092f);
    let _e167 = a_14;
    let _e170 = lane(_e167, 0.79f, 0.055f);
    let _e174 = a_14;
    let _e177 = lane(_e174, 1.08f, 0.085f);
    belt_1 = (((_e158 + (0.76f * _e163)) + (0.46f * _e170)) + (0.7f * _e177));
    let _e189 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e189));
    let _e193 = col;
    let _e198 = belt_1;
    col = (_e193 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e198));
    let _e201 = col;
    let _e206 = bands_2;
    let _e212 = sheet_1;
    let _e217 = sheet_1;
    col = (_e201 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e206) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e212.y)) + vec3((0.063f * _e217.z))));
    let _e223 = col;
    let _e229 = bands_2;
    let _e232 = sheet_1;
    let _e241 = a_14;
    col = mix(_e223, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e229) + (0.106f * _e232.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e241))));
    let _e249 = radius;
    speed = (dayLength / (6.2831855f * _e249));
    let _e253 = uv_21;
    let _e256 = t_6;
    let _e258 = speed;
    let _e266 = stormOffset(_e253, vec2<f32>((0.064f + ((92f * _e256) * _e258)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e266;
    let _e268 = p_20;
    let _e269 = sheet_1;
    let _e271 = sheet_1;
    let _e276 = plume(_e268, (_e269.w + (_e271.z * 0.39f)));
    white_1 = _e276;
    let _e278 = uv_21;
    let _e281 = t_6;
    let _e283 = speed;
    let _e291 = stormOffset(_e278, vec2<f32>((0.162f + ((177f * _e281) * _e283)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e291;
    let _e292 = white_1;
    let _e294 = p_20;
    let _e295 = sheet_1;
    let _e297 = plume(_e294, _e295.w);
    white_1 = (_e292 + (0.91f * _e297));
    let _e300 = col;
    let _e306 = white_1;
    let _e307 = sat(_e306);
    col = mix(_e300, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e307)));
    let _e311 = height_1;
    if (_e311 > 1.17f) {
        {
            let _e317 = uv_21;
            theta_1 = (6.2831855f * _e317.x);
            let _e321 = theta_1;
            let _e325 = (_e321 + 0.5235988f);
            sector = ((_e325 - (floor((_e325 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e341 = height_1;
            polar_1 = (1.5707964f - _e341);
            let _e344 = polar_1;
            let _e345 = sector;
            let _e349 = sheet_1;
            let _e354 = sheet_1;
            hex = (((_e344 * cos(_e345)) + (0.012f * _e349.y)) + (0.007f * _e354.w));
            let _e364 = sheet_1;
            let _e368 = sheet_1;
            let _e373 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e364.y) + (0.065f * _e368.z)) + (0.052f * _e373))));
            let _e379 = dark;
            let _e380 = col;
            let _e383 = hex;
            col = mix(_e379, _e380, vec3(smoothstep(0.189f, 0.251f, _e383)));
            let _e387 = col;
            let _e392 = hex;
            let _e395 = lane(_e392, 0.171f, 0.035f);
            col = (_e387 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e395));
            let _e398 = col;
            let _e403 = hex;
            let _e406 = lane(_e403, 0.239f, 0.008f);
            col = (_e398 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e406));
            let _e409 = col;
            let _e414 = hex;
            let _e417 = lane(_e414, 0.219f, 0.006f);
            col = (_e409 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e417));
            let _e420 = col;
            let _e425 = polar_1;
            let _e428 = lane(_e425, 0.049f, 0.016f);
            col = (_e420 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e428));
            let _e435 = sheet_1;
            let _e441 = col;
            let _e444 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e435.z * 0.14f))), _e441, vec3(smoothstep(0.012f, 0.036f, _e444)));
        }
    }
    let _e448 = col;
    return _e448;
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
    let _e139 = weatherTime;
    t_7 = (_e139 / dayLength);
    let _e142 = sheet_3;
    h_3 = _e142.x;
    let _e145 = h_3;
    a_15 = abs(_e145);
    let _e148 = giantType;
    pale = (_e148 == 2i);
    let _e152 = pale;
    if _e152 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e158 = local_22;
    let _e159 = t_7;
    let _e165 = radius;
    current_1 = (((_e158 * _e159) * dayLength) / (6.2831855f * _e165));
    let _e169 = sheet_3;
    let _e171 = sheet_3;
    rows = (_e169.y + (_e171.z * 0.42f));
    let _e177 = h_3;
    let _e180 = lane(_e177, 0.584f, 0.079f);
    let _e182 = h_3;
    let _e186 = lane(_e182, -0.73f, 0.095f);
    let _e190 = h_3;
    let _e193 = lane(_e190, 0.038f, 0.045f);
    let _e197 = h_3;
    let _e201 = lane(_e197, -0.38f, 0.043f);
    streaks = (((_e180 + (0.91f * _e186)) + (0.74f * _e193)) + (0.78f * _e201));
    let _e207 = sheet_3;
    let _e210 = sheet_3;
    let _e215 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e207.w + (0.39f * _e210.z))) * _e215);
    let _e218 = pale;
    if _e218 {
        {
            let _e221 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e221);
            let _e232 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e232));
            let _e236 = paint;
            let _e242 = bands_4;
            let _e245 = rows;
            paint = (_e236 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e242) + (1.91f * _e245))));
            let _e250 = paint;
            let _e255 = h_3;
            let _e258 = lane(_e255, 0.772f, 0.023f);
            paint = (_e250 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e258));
            let _e261 = paint;
            let _e266 = h_3;
            let _e269 = lane(_e266, 0.666f, 0.037f);
            let _e270 = h_3;
            let _e274 = lane(_e270, -0.394f, 0.116f);
            paint = (_e261 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e269 + _e274)));
            let _e278 = uv_23;
            let _e280 = current_1;
            let _e287 = stormOffset(_e278, vec2<f32>((0.096f + _e280), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e288 = sheet_3;
            let _e290 = plume(_e287, _e288.w);
            squall_1 = _e290;
            let _e292 = squall_1;
            let _e294 = uv_23;
            let _e297 = current_1;
            let _e305 = stormOffset(_e294, vec2<f32>((0.028f + (1.4f * _e297)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e306 = sheet_3;
            let _e308 = plume(_e305, _e306.z);
            squall_1 = (_e292 + (0.87f * _e308));
            let _e311 = paint;
            let _e317 = squall_1;
            let _e320 = veil;
            let _e323 = sat(((0.66f * _e317) + (0.42f * _e320)));
            return mix(_e311, vec3<f32>(0.942f, 1f, 1f), vec3(_e323));
        }
    }
    let _e336 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e336 * 7.3f))))));
    let _e345 = paint_1;
    let _e351 = bands_4;
    let _e354 = rows;
    paint_1 = (_e345 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e351) + (1.67f * _e354))));
    let _e359 = paint_1;
    let _e364 = h_3;
    let _e368 = lane(_e364, -0.44f, 0.076f);
    let _e369 = h_3;
    let _e372 = lane(_e369, 0.298f, 0.137f);
    paint_1 = (_e359 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e368 + _e372)));
    let _e376 = paint_1;
    let _e383 = a_15;
    paint_1 = (_e376 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e383)));
    let _e387 = uv_23;
    let _e389 = current_1;
    let _e393 = t_7;
    let _e403 = stormOffset(_e387, vec2<f32>((0.055f + _e389), (0.379f + (0.002f * sin((_e393 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e403;
    let _e405 = uv_23;
    let _e407 = current_1;
    let _e416 = stormOffset(_e405, vec2<f32>((0.183f + (_e407 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e416;
    let _e419 = p_21;
    let _e421 = p_21;
    p_21.y = (_e419.y + (_e421.x * 0.15f));
    let _e426 = p_21;
    let _e428 = q_5;
    dark_1 = min(length(_e426), length(_e428));
    let _e432 = t_7;
    let _e435 = turn((_e432 * 1.38f));
    let _e436 = p_21;
    let _e439 = ((_e435 * _e436) * 2.7f);
    let _e441 = t_7;
    let _e446 = noise3_(vec3<f32>(_e439.x, _e439.y, (0.35f * _e441)));
    eddy_1 = (_e446 - 0.5f);
    let _e453 = dark_1;
    let _e455 = rows;
    let _e459 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e453 + (0.21f * _e455)) + (0.21f * _e459))));
    let _e465 = paint_1;
    let _e471 = eddy_1;
    let _e476 = rows;
    let _e480 = eye_1;
    paint_1 = mix(_e465, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e471))) + vec3((0.062f * _e476))), vec3((_e480 * 0.89f)));
    let _e485 = p_21;
    let _e495 = sheet_3;
    let _e498 = sheet_3;
    let _e502 = plume(((_e485 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e495.w + (0.31f * _e498.z)));
    companion_1 = _e502;
    let _e504 = companion_1;
    let _e506 = p_21;
    let _e517 = sheet_3;
    let _e521 = sheet_3;
    let _e525 = plume(((_e506 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e517.z) + (0.37f * _e521.w)));
    companion_1 = (_e504 + (0.92f * _e525));
    let _e528 = companion_1;
    let _e530 = p_21;
    let _e541 = sheet_3;
    let _e544 = sheet_3;
    let _e548 = plume(((_e530 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e541.z - (0.22f * _e544.w)));
    companion_1 = (_e528 + (0.56f * _e548));
    let _e551 = companion_1;
    let _e553 = q_5;
    let _e563 = sheet_3;
    let _e565 = plume(((_e553 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e563.y);
    companion_1 = (_e551 + (0.72f * _e565));
    let _e568 = p_21;
    let _e571 = t_7;
    lee = (_e568 - vec2<f32>((0.43f + (0.061f * sin((_e571 * 2.7f)))), -0.956f));
    let _e582 = lee;
    let _e585 = lee;
    let _e589 = t_7;
    let _e597 = sheet_3;
    band = ((_e582.y + (0.161f * sin(((_e585.x * 3.1f) + (_e589 * 0.18f))))) + (0.196f * _e597.z));
    let _e602 = lee;
    let _e608 = sq(((_e602.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e608));
    let _e612 = band;
    let _e615 = lane(_e612, 0.022f, 0.068f);
    let _e617 = band;
    let _e621 = lane(_e617, -0.129f, 0.042f);
    let _e625 = band;
    let _e628 = lane(_e625, 0.202f, 0.036f);
    cloud_3 = ((_e615 + (0.58f * _e621)) + (0.45f * _e628));
    let _e632 = cloud_3;
    let _e633 = tail_1;
    let _e637 = sheet_3;
    let _e640 = sheet_3;
    cloud_3 = (_e632 * (_e633 * smoothstep(-0.28f, 0.2f, (_e637.w + (0.43f * _e640.z)))));
    let _e647 = tail_1;
    let _e648 = band;
    let _e651 = lane(_e648, 0.121f, 0.121f);
    shadow = (_e647 * _e651);
    let _e654 = uv_23;
    let _e657 = current_1;
    let _e665 = stormOffset(_e654, vec2<f32>((0.411f + (1.57f * _e657)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e665;
    let _e667 = high;
    let _e668 = sheet_3;
    let _e671 = sheet_3;
    let _e675 = plume(_e667, (_e668.w + (0.14f * _e671.z)));
    thread = _e675;
    let _e677 = thread;
    let _e679 = high;
    let _e688 = sheet_3;
    let _e690 = plume(((_e679 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e688.z);
    thread = (_e677 + (0.42f * _e690));
    let _e693 = paint_1;
    let _e696 = shadow;
    let _e700 = veil;
    paint_1 = (_e693 * ((1f - (0.206f * _e696)) - (0.124f * _e700)));
    let _e704 = paint_1;
    let _e710 = companion_1;
    let _e713 = veil;
    let _e717 = cloud_3;
    let _e721 = thread;
    let _e724 = sat(((((0.89f * _e710) + (0.66f * _e713)) + (0.74f * _e717)) + (0.89f * _e721)));
    return mix(_e704, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e724));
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
    let _e139 = giantType;
    k_2 = (f32(_e139) - 4f);
    let _e145 = sheet_5;
    let _e151 = sheet_5;
    let _e156 = bands_6;
    let _e160 = sheet_5;
    let _e163 = k_2;
    let _e166 = k_2;
    pattern = ((((0.48f + (_e145.y * 0.63f)) + (0.15f * _e151.z)) + (0.32f * _e156)) + (0.172f * sin(((_e160.x * (12f + _e163)) + _e166))));
    let _e174 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e174);
    let _e187 = giantType;
    if (_e187 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e198 = giantType;
    if (_e198 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e209 = giantType;
    if (_e209 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e220 = dark_2;
    let _e221 = high_1;
    let _e222 = bright;
    dust = mix(_e220, _e221, vec3(_e222));
    let _e226 = dust;
    let _e233 = pattern;
    let _e234 = sheet_5;
    dust = (_e226 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e233 + (_e234.w * 0.36f)))));
    let _e242 = giantType;
    if (_e242 == 4i) {
        {
            let _e248 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e248);
            let _e253 = day;
            let _e257 = sheet_5;
            let _e262 = bands_6;
            heat = (((0.28f + (0.63f * _e253)) + (0.39f * _e257.y)) + (0.12f * _e262));
            let _e274 = heat;
            let _e275 = sat(_e274);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e275));
            let _e278 = dust;
            let _e285 = heat;
            let _e286 = sheet_5;
            dust = (_e278 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e285 + (_e286.w * 0.16f)))));
            let _e294 = dust;
            let _e300 = bright;
            let _e306 = day;
            dust = mix(_e294, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e300))), vec3((0.54f * (1f - _e306))));
        }
    }
    let _e311 = dust;
    return _e311;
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
    let _e139 = giantType;
    ice_1 = (_e139 == 3i);
    let _e143 = tint;
    dye = sqrt(_e143);
    let _e146 = sheet_7;
    lat_6 = _e146.x;
    let _e149 = mwStorm;
    seed_1 = fract((_e149.z * 411.61f));
    let _e157 = bands_8;
    let _e161 = sheet_7;
    let _e166 = sheet_7;
    let _e171 = lat_6;
    let _e173 = seed_1;
    let _e178 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e157)) + (0.65f * _e161.y)) + (0.21f * _e166.z)) + (0.134f * sin(((_e171 * (14f + (_e173 * 8f))) + (_e178 * 27f)))));
    let _e186 = ice_1;
    if _e186 {
        let _e191 = dye;
        let _e197 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e191 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e197));
    } else {
        let _e204 = dye;
        let _e210 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e204 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e210));
    }
    let _e214 = local_23;
    deep = _e214;
    let _e216 = dye;
    let _e219 = ice_1;
    if _e219 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e223 = local_24;
    high_2 = mix(_e216, vec3(1f), vec3(_e223));
    let _e227 = deep;
    let _e228 = high_2;
    let _e232 = pattern_1;
    paint_2 = mix(_e227, _e228, vec3(smoothstep(-0.19f, 1.08f, _e232)));
    let _e237 = paint_2;
    let _e244 = pattern_1;
    let _e246 = sheet_7;
    paint_2 = (_e237 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e244 + (0.35f * _e246.w)))));
    let _e253 = mwStorm;
    hemisphere = sign((_e253.y - 0.5f));
    let _e259 = mwStorm;
    let _e264 = seed_1;
    axes_4 = (_e259.z * vec2<f32>(1f, (1.16f + (0.42f * _e264))));
    let _e270 = uv_25;
    let _e271 = mwStorm;
    let _e273 = axes_4;
    let _e274 = stormOffset(_e270, _e271.xy, _e273);
    p_22 = _e274;
    let _e277 = p_22;
    let _e279 = hemisphere;
    p_22.y = (_e277.y * _e279);
    let _e281 = weatherTime;
    timeDays = (_e281 / dayLength);
    let _e284 = p_22;
    let _e289 = p_22;
    if ((abs(_e284.x) < 4.4f) && (abs(_e289.y) < 3.7f)) {
        {
            let _e295 = timeDays;
            let _e297 = seed_1;
            phase_3 = (_e295 * (1.13f + (_e297 * 0.78f)));
            let _e303 = p_22;
            q_6 = ((_e303 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e313 = p_22;
            let _e315 = (_e313 * 2.35f);
            let _e317 = timeDays;
            let _e322 = turbulentPair(vec3<f32>(_e315.x, _e315.y, (0.27f * _e317)));
            curl_2 = _e322;
            let _e324 = p_22;
            let _e326 = curl_2;
            r_8 = length((_e324 + (0.11f * _e326)));
            let _e331 = q_6;
            let _e333 = curl_2;
            s_3 = length((_e331 - (0.19f * _e333)));
            let _e338 = phase_3;
            let _e340 = r_8;
            let _e343 = turn((_e338 + (0.98f * _e340)));
            let _e344 = p_22;
            flow_1 = (_e343 * _e344);
            let _e347 = phase_3;
            let _e352 = s_3;
            let _e355 = turn(((-(_e347) * 1.57f) - (1.42f * _e352)));
            let _e356 = q_6;
            eddy_2 = (_e355 * _e356);
            let _e359 = flow_1;
            let _e361 = (_e359 * 5.2f);
            let _e363 = timeDays;
            let _e369 = curl_2;
            let _e370 = (1.3f * _e369);
            let _e371 = seed_1;
            let _e376 = turbulentPair((vec3<f32>(_e361.x, _e361.y, (0.43f * _e363)) + vec3<f32>(_e370.x, _e370.y, _e371)));
            channels = _e376;
            let _e378 = channels;
            let _e381 = flow_1;
            let _e383 = (_e381 * 16.3f);
            let _e385 = channels;
            let _e391 = turbulentPair(vec3<f32>(_e383.x, _e383.y, (1.7f * _e385.y)));
            rolls_2 = (_e378.x + (0.42f * _e391.y));
            let _e398 = sheet_7;
            let _e403 = rolls_2;
            haze = ((0.61f + (0.21f * _e398.w)) + (0.53f * _e403));
            let _e407 = ice_1;
            if _e407 {
                let _e408 = deep;
                local_25 = (_e408 * 0.61f);
            } else {
                let _e411 = deep;
                let _e420 = seed_1;
                local_25 = mix((_e411 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e420))));
            }
            let _e426 = local_25;
            core_1 = _e426;
            let _e428 = core_1;
            let _e429 = high_2;
            let _e432 = rolls_2;
            let _e437 = r_8;
            let _e439 = rolls_2;
            eye_2 = mix(_e428, _e429, vec3(((0.23f + (0.24f * _e432)) + (0.12f * sin(((18f * _e437) + (_e439 * 3.4f)))))));
            let _e449 = r_8;
            let _e452 = rolls_2;
            let _e456 = lane(_e449, (0.91f + (0.045f * _e452)), 0.164f);
            let _e458 = r_8;
            let _e461 = sheet_7;
            let _e466 = lane(_e458, (1.23f + (0.052f * _e461.w)), 0.094f);
            crown = (_e456 + (0.54f * _e466));
            let _e470 = paint_2;
            let _e471 = eye_2;
            let _e475 = r_8;
            let _e477 = rolls_2;
            paint_2 = mix(_e470, _e471, vec3((1f - smoothstep(0.69f, 1.1f, (_e475 + (0.079f * _e477))))));
            let _e484 = high_2;
            bright_1 = mix(_e484, vec3(1f), vec3(0.73f));
            let _e491 = paint_2;
            let _e492 = bright_1;
            let _e493 = crown;
            let _e494 = haze;
            let _e497 = r_8;
            let _e500 = lane(_e497, 0.43f, 0.09f);
            let _e503 = sat(((_e493 * _e494) + (0.21f * _e500)));
            paint_2 = mix(_e491, _e492, vec3(_e503));
            let _e506 = eddy_2;
            let _e508 = (_e506 * 5.4f);
            let _e510 = timeDays;
            let _e515 = turbulentPair(vec3<f32>(_e508.x, _e508.y, (0.39f * _e510)));
            spin_1 = _e515.x;
            let _e518 = paint_2;
            let _e519 = deep;
            let _e524 = s_3;
            let _e526 = spin_1;
            paint_2 = mix(_e518, _e519, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e524 + (0.16f * _e526)))))));
            let _e534 = paint_2;
            let _e535 = bright_1;
            let _e538 = spin_1;
            let _e541 = s_3;
            let _e544 = spin_1;
            let _e548 = lane(_e541, (0.91f + (0.09f * _e544)), 0.23f);
            let _e550 = sat(((0.78f + (0.72f * _e538)) * _e548));
            paint_2 = mix(_e534, _e535, vec3(_e550));
            let _e553 = p_22;
            let _e559 = sq(((_e553.x - 1.52f) * 0.64f));
            let _e562 = p_22;
            let _e567 = curl_2;
            let _e572 = p_22;
            let _e577 = lane(_e562.y, ((-0.92f + (0.19f * _e567.y)) + (0.14f * _e572.x)), 0.13f);
            tail_2 = (exp(-(_e559)) * _e577);
            let _e580 = paint_2;
            let _e581 = bright_1;
            let _e582 = tail_2;
            let _e584 = sheet_7;
            let _e587 = sat((0.63f + _e584.w));
            paint_2 = mix(_e580, _e581, vec3((_e582 * _e587)));
        }
    }
    let _e591 = paint_2;
    return _e591;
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
    let _e139 = sheet_9;
    h_4 = _e139.x;
    let _e142 = h_4;
    let _e148 = h_4;
    let _e157 = h_4;
    let _e164 = h_4;
    rows_1 = ((((sin((_e142 * 23f)) * 0.31f) + (sin(((_e148 * 43f) + 0.7f)) * 0.221f)) + (sin((_e157 * 98f)) * 0.16f)) + (sin(((_e164 * 166f) + 0.9f)) * 0.091f));
    let _e174 = rows_1;
    let _e177 = h_4;
    let _e182 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e177 * 0.26f)), 0f);
    rows_1 = (_e174 + (0.37f * (_e182.z - 0.5f)));
    let _e188 = rows_1;
    let _e191 = h_4;
    let _e196 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e191 * 0.75f)), 0f);
    rows_1 = (_e188 + (0.18f * (_e196.y - 0.5f)));
    let _e202 = mwStorm;
    if (_e202.z > 0f) {
        let _e206 = uv_27;
        let _e207 = sheet_9;
        let _e208 = rows_1;
        let _e209 = surveyDeck(_e206, _e207, _e208);
        return _e209;
    }
    let _e210 = giantType;
    if (_e210 == 1i) {
        let _e213 = uv_27;
        let _e214 = sheet_9;
        let _e215 = rows_1;
        let _e216 = saturnClouds(_e213, _e214, _e215);
        return _e216;
    }
    let _e217 = giantType;
    let _e220 = giantType;
    if ((_e217 == 2i) || (_e220 == 3i)) {
        let _e224 = uv_27;
        let _e225 = sheet_9;
        let _e226 = rows_1;
        let _e227 = methaneClouds(_e224, _e225, _e226);
        return _e227;
    }
    let _e228 = giantType;
    if (_e228 == 10i) {
        {
            let _e233 = h_4;
            let _e240 = rows_1;
            let _e244 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e233 * 7.9f)))) + (0.32f * _e240)) + (0.61f * _e244.y));
            let _e259 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e259)));
            let _e264 = h_4;
            let _e267 = lane(_e264, 0.21f, 0.066f);
            let _e268 = h_4;
            let _e272 = lane(_e268, -0.38f, 0.13f);
            let _e274 = h_4;
            let _e277 = lane(_e274, 0.68f, 0.16f);
            jet_1 = ((_e267 + _e272) + _e277);
            let _e280 = clouds;
            let _e287 = band_1;
            let _e289 = sheet_9;
            let _e296 = jet_1;
            return mix(_e280, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e287 + (0.42f * _e289.w))) * (0.28f + (0.62f * _e296)))));
        }
    }
    let _e302 = giantType;
    if (_e302 == 11i) {
        {
            let _e307 = rows_1;
            let _e311 = sheet_9;
            let _e316 = sheet_9;
            let _e321 = h_4;
            band_2 = ((((0.57f + (0.47f * _e307)) + (0.49f * _e311.y)) + (0.19f * _e316.z)) + (0.093f * cos((_e321 * 16f))));
            let _e338 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e338)));
            let _e343 = gold;
            let _e350 = band_2;
            let _e352 = sheet_9;
            return mix(_e343, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e350 + (0.26f * _e352.w))) * 0.793f)));
        }
    }
    let _e361 = giantType;
    if (_e361 == 9i) {
        {
            let _e365 = rows_1;
            let _e370 = sheet_9;
            let _e375 = sheet_9;
            f_3 = (((0.484f + (_e365 * 0.41f)) + (0.43f * _e370.y)) + (0.11f * _e375.z));
            let _e390 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e390)));
            let _e395 = ice_2;
            let _e402 = f_3;
            ice_2 = mix(_e395, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e402)));
            let _e408 = h_4;
            let _e412 = sheet_9;
            let _e420 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e408 * 13f) + (0.53f * _e412.w)))) * smoothstep(0.06f, 0.68f, abs(_e420)));
            let _e425 = ice_2;
            let _e432 = f_3;
            let _e437 = brass;
            return mix(_e425, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e432))), vec3((0.62f * _e437)));
        }
    }
    let _e441 = giantType;
    if (_e441 == 0i) {
        {
            let _e444 = h_4;
            a_16 = abs(_e444);
            let _e447 = a_16;
            let _e450 = lane(_e447, 0.22f, 0.077f);
            let _e452 = a_16;
            let _e455 = lane(_e452, 0.49f, 0.088f);
            let _e459 = a_16;
            let _e462 = lane(_e459, 0.81f, 0.053f);
            b_3 = ((_e450 + (0.69f * _e455)) + (0.49f * _e462));
            let _e475 = b_3;
            let _e480 = rows_1;
            let _e483 = sheet_9;
            let _e488 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e475))) + vec3((((0.14f * _e480) + (0.24f * _e483.y)) + (0.11f * _e488.z))));
        }
    }
    let _e494 = sheet_9;
    let _e495 = rows_1;
    let _e496 = mu_3;
    let _e497 = youngClouds(_e494, _e495, _e496);
    return _e497;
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
    let _e147 = p_24;
    let _e148 = frequency;
    let _e150 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e147 * _e148));
    warp = _e150.yz;
    let _e153 = p_24;
    let _e154 = shape;
    let _e157 = warp;
    let _e160 = scale_6;
    let _e161 = shape;
    let _e163 = gradient_7;
    let _e164 = fbm(((_e153 * _e154) + (4f * _e157)), (_e160 * _e161), _e163);
    return _e164;
}

fn tile(uv_28: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_29: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_29 = uv_28;
    gradient_9 = gradient_8;
    let _e138 = tileWeight;
    let _e141 = tileBody;
    if ((_e138 <= 0.001f) || (_e141 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e147 = uv_29;
    let _e148 = tileOrigin;
    p_25 = (_e147 - _e148);
    let _e152 = p_25;
    p_25.x = fract(_e152.x);
    let _e155 = p_25;
    p_25 = (_e155 * vec2<f32>(6f, 3f));
    let _e160 = tileWeight;
    let _e164 = p_25;
    let _e169 = p_25;
    (*strength) = (_e160 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e164.x - 0.5f)), abs((_e169.y - 0.5f))))));
    let _e178 = p_25;
    let _e179 = gradient_9;
    let _e180 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e178, _e179);
    tex = _e180;
    let _e183 = tex;
    let _e189 = sat(((_e183.w - 0.156863f) * 1.187f));
    tex.w = _e189;
    let _e190 = tex;
    return _e190;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e138 = p_27;
    let _e139 = gradient_11;
    let _e142 = tile(_e138, _e139, (&w_2));
    detailMap = _e142;
    let _e144 = p_27;
    let _e145 = gradient_11;
    let _e146 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e144, _e145);
    let _e148 = detailMap;
    let _e150 = w_2;
    return mix(_e146.x, _e148.w, _e150);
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
    let _e137 = p_29;
    let _e138 = gradient_13;
    let _e139 = rawCloud(_e137, _e138);
    alpha = _e139;
    let _e141 = detail_1;
    if !(_e141) {
        {
            let _e146 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e146));
            let _e150 = close;
            if (_e150 < 0.005f) {
                let _e153 = alpha;
                return _e153;
            }
            let _e158 = p_29;
            let _e159 = scale_7;
            q_7 = (_e158 * _e159);
            let _e162 = scale_7;
            let _e163 = gradient_13;
            let _e164 = noisePixels(_e162, _e163);
            pixels_3 = _e164;
            let _e166 = q_7;
            let _e167 = pixels_3;
            let _e168 = noise(_e166, _e167);
            cell_1 = _e168;
            let _e170 = q_7;
            let _e173 = cell_1;
            let _e178 = pixels_3;
            let _e181 = noise(((_e170 * 4.3f) + vec2((_e173 * 0.71f))), (_e178 * 4.3f));
            tuft_1 = _e181;
            let _e183 = q_7;
            let _e186 = tuft_1;
            let _e191 = pixels_3;
            let _e194 = noise(((_e183 * 13.9f) + vec2((_e186 * 1.6f))), (_e191 * 13.9f));
            ripple = _e194;
            let _e196 = alpha;
            let _e198 = cell_1;
            let _e201 = tuft_1;
            let _e205 = ripple;
            let _e210 = close;
            let _e214 = alpha;
            let _e218 = sat((_e196 + ((((((0.49f * _e198) + (0.35f * _e201)) + (0.25f * _e205)) - 0.53f) * _e210) * smoothstep(0f, 0.28f, _e214))));
            return _e218;
        }
    }
    let _e219 = p_29;
    let _e223 = gradient_13;
    let _e224 = cloudDetail((_e219 * 26400f), 26400f, _e223);
    f_4 = _e224;
    let _e226 = p_29;
    let _e229 = f_4;
    let _e235 = gradient_13;
    let _e236 = cloudDetail(((_e226 * 78200f) + vec2((_e229 * 1.6f))), 78200f, _e235);
    cumulus = _e236;
    let _e238 = p_29;
    let _e241 = f_4;
    let _e247 = gradient_13;
    let _e248 = cloudDetail(((_e238 * 8700f) + vec2((_e241 * 1.4f))), 8700f, _e247);
    cells = _e248;
    let _e250 = f_4;
    let _e255 = cumulus;
    let _e261 = cells;
    d_3 = ((((_e250 - 0.5f) * 0.81f) + ((_e255 - 0.52f) * 0.69f)) + ((_e261 - 0.44f) * 0.63f));
    let _e268 = alpha;
    let _e269 = d_3;
    let _e272 = alpha;
    let _e280 = alpha;
    let _e287 = cumulus;
    let _e292 = cells;
    let _e296 = sat(((_e268 + ((_e269 * min(1f, (0.51f + (_e272 * 2f)))) * smoothstep(0.004f, 0.19f, _e280))) + ((0.17f * smoothstep(0.64f, 0.81f, _e287)) * smoothstep(0.4f, 0.69f, _e292))));
    return _e296;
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
    let _e137 = eye_3;
    let _e138 = dir_1;
    q_8 = dot(_e137, _e138);
    let _e141 = dir_1;
    let _e142 = dir_1;
    a_17 = dot(_e141, _e142);
    let _e145 = c_3;
    let _e146 = shell_1;
    let _e148 = shell_1;
    k_3 = (_e145 - (_e146 * (2f + _e148)));
    let _e153 = q_8;
    let _e154 = q_8;
    let _e156 = a_17;
    let _e157 = k_3;
    disc = ((_e153 * _e154) - (_e156 * _e157));
    let _e161 = disc;
    if (_e161 <= 0f) {
        return -1f;
    }
    let _e166 = disc;
    r_9 = sqrt(_e166);
    let _e169 = k_3;
    if (_e169 < 0f) {
        let _e172 = q_8;
        let _e174 = r_9;
        let _e176 = a_17;
        local_26 = ((-(_e172) + _e174) / _e176);
    } else {
        let _e178 = k_3;
        let _e179 = q_8;
        let _e181 = r_9;
        local_26 = (_e178 / (-(_e179) + _e181));
    }
    let _e185 = local_26;
    return _e185;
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
    let _e139 = p_31;
    let _e140 = fwidth(_e139);
    footprint_3 = _e140;
    let _e141 = width_4;
    let _e146 = footprint_3;
    w_3 = (vec2(_e141) + min(vec2(0.48f), (0.65f * _e146)));
    let _e154 = w_3;
    let _e155 = p_31;
    let _e164 = width_4;
    let _e166 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e154, abs((fract(_e155) - vec2(0.5f))))) * _e164) / _e166);
    let _e169 = lamp_2;
    let _e171 = lamp_2;
    return max(_e169.x, _e171.y);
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
    let _e143 = uv_31;
    xy = ((_e143 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e153 = p_33;
    let _e156 = flatten;
    let _e162 = uvmap(normalize((_e153 * vec3<f32>(1f, (1f / _e156), 1f))));
    local_27 = (_e162 - vec2<f32>(0.83741665f, 0.6735f));
    let _e168 = local_27;
    local_27 = (_e168 * vec2<f32>(34280f, -20015f));
    let _e174 = local_27;
    let _e175 = local_27;
    river = (dot(_e174, _e175) < 1230f);
    let _e180 = river;
    if _e180 {
        let _e181 = local_27;
        xy = _e181;
    }
    let _e182 = xy;
    let _e186 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e182 * 0.00121f), 0f);
    coarse = _e186.yz;
    let _e189 = xy;
    let _e193 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e189 * 0.00564f), 0f);
    zone = _e193.xw;
    let _e196 = xy;
    let _e201 = xy;
    let _e206 = coarse;
    let _e213 = zone;
    q_9 = ((_e196 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e201)))) * (_e206 - vec2(0.5f)))) + (0.22f * (_e213 - vec2(0.5f))));
    let _e223 = q_9;
    let _e229 = pixel_2;
    let _e234 = avenue((_e223 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e229 / vec2<f32>(0.112f, 0.098f)));
    block = _e234;
    let _e236 = q_9;
    let _e246 = pixel_2;
    let _e251 = avenue(((_e236 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e246 / vec2<f32>(0.467f, 0.49f)));
    ring = _e251;
    let _e261 = q_9;
    let _e263 = zone;
    let _e279 = pixel_2;
    let _e285 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e261 + (0.41f * _e263))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e279) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e285;
    let _e287 = q_9;
    let _e289 = coarse;
    let _e293 = zone;
    let _e301 = pixel_2;
    let _e306 = avenue((((_e287 + (0.73f * _e289)) + (0.65f * _e293)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e301 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e306;
    let _e311 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e311));
    let _e315 = xy;
    let _e319 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e315 * 0.00041f), 0f);
    belt_2 = _e319.x;
    let _e322 = xy;
    let _e326 = distanceKm_1;
    let _e332 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e322 * 0.046f), log2(clamp((0.03f * _e326), 1f, 16f)));
    detail = _e332.x;
    let _e337 = detail;
    let _e341 = block;
    let _e345 = ring;
    let _e349 = trunk;
    let _e353 = bypass;
    housing = (((((0.075f + (0.12f * _e337)) + (0.37f * _e341)) + (0.58f * _e345)) + (0.73f * _e349)) + (0.79f * _e353));
    let _e360 = zone;
    let _e364 = coarse;
    let _e369 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e360.x) + (0.51f * _e364.y)) + (0.13f * _e369)));
    let _e376 = coarse;
    let _e381 = belt_2;
    let _e385 = detail;
    regional = (((0.29f + (0.58f * _e376.x)) + (0.22f * _e381)) + (0.113f * _e385));
    let _e389 = regional;
    let _e392 = busy;
    let _e395 = housing;
    let _e397 = spread;
    density_3 = mix(_e389, ((0.25f + (0.83f * _e392)) * _e395), _e397);
    let _e400 = river;
    if _e400 {
        {
            let _e401 = q_9;
            let _e407 = xy;
            let _e412 = coarse;
            band_3 = abs(((_e401.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e407)) * 2.35f) * (_e412.x - 0.5f))));
            let _e420 = density_3;
            let _e425 = band_3;
            density_3 = (_e420 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e425)));
        }
    }
    let _e439 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e439.y)));
    let _e445 = radiance_1;
    let _e446 = lights;
    let _e448 = density_3;
    let _e452 = spread;
    return (((_e445 * _e446) * _e448) * (1.16f + (0.86f * _e452)));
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
    let _e151 = surfaceGradient;
    cloudGradient = _e151;
    let _e153 = light;
    L = _e153;
    let _e158 = mu_5;
    let _e160 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e158) * _e160);
    let _e167 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e167));
    let _e171 = uv_33;
    let _e172 = surfaceGradient;
    let _e173 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e171, _e172);
    land = _e173.xyz;
    let _e177 = uv_33;
    let _e178 = surfaceGradient;
    let _e181 = tile(_e177, _e178, (&w_4));
    detailMap_1 = _e181;
    let _e183 = land;
    let _e184 = detailMap_1;
    let _e186 = w_4;
    land = mix(_e183, _e184.xyz, vec3(_e186));
    let _e189 = uv_33;
    let _e190 = surfaceGradient;
    let _e191 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e189, _e190);
    mask = _e191.xy;
    let _e196 = mask;
    water = smoothstep(0.26f, 0.8f, _e196.x);
    let _e202 = land;
    let _e204 = land;
    let _e211 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e202.z - _e204.y)) * (1f - smoothstep(0.11f, 0.29f, _e211.x)));
    let _e220 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e220.x - 0.5f))));
    let _e228 = water;
    let _e229 = coast;
    let _e230 = w_4;
    let _e233 = transition;
    water = mix(_e228, _e229, ((_e230 * 0.41f) * _e233));
    let _e236 = land;
    let _e241 = water;
    let _e245 = land;
    land = mix(_e236, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e241 * (1f - smoothstep(0.05f, 0.13f, _e245.y))) * 0.83f)));
    let _e258 = mask;
    let _e265 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e258.y, 0.85f)) * 2.1f) * _e265);
    let _e273 = land;
    base = (_e273 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e284 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e284 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e292 = deep_1;
    let _e297 = uv_33;
    let _e305 = surfaceGradient;
    let _e306 = fbm((_e297 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e305);
    deep_1 = (_e292 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e306 - 0.5f)));
    let _e311 = base;
    let _e312 = deep_1;
    let _e313 = water;
    base = mix(_e311, _e312, vec3(_e313));
    let _e317 = n_4;
    let _e318 = dir_3;
    let _e321 = sat((1f + dot(_e317, _e318)));
    f_5 = _e321;
    let _e324 = dist_1;
    let _e325 = radius;
    distanceKm_2 = max(0f, ((_e324 * _e325) * 0.001f));
    let _e334 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e334));
    let _e338 = near;
    let _e341 = dusk;
    let _e345 = mask;
    if (((_e338 > 0.005f) && (_e341 > 0.001f)) && (_e345.y > 0.003f)) {
        {
            let _e350 = night;
            let _e351 = uv_33;
            let _e352 = p_35;
            let _e353 = distanceKm_2;
            let _e354 = night;
            let _e355 = surfaceGradient;
            let _e356 = nightDistrict(_e351, _e352, _e353, _e354, _e355);
            let _e357 = near;
            night = mix(_e350, _e356, vec3(_e357));
        }
    }
    let _e361 = weatherTime;
    let _e368 = weatherAge((_e361 / 98496f), (&blendWeather));
    age_7 = (_e368 * 1.14f);
    let _e376 = n_4;
    cloudNormal = _e376;
    let _e378 = uv_33;
    uvC = _e378;
    let _e380 = uv_33;
    uvB = _e380;
    let _e385 = blendWeather;
    let _e387 = blendWeather;
    other = min(_e385, (1f - _e387));
    let _e391 = dir_3;
    let _e393 = layerDist(_e391, 0.00097f);
    cloudT = _e393;
    let _e395 = altitude;
    let _e398 = cloudT;
    let _e401 = cloudT;
    let _e402 = dist_1;
    if ((_e395 > 6050f) || ((_e398 > 0f) && (_e401 < _e402))) {
        {
            let _e406 = eye_3;
            let _e407 = dir_3;
            let _e409 = cloudT;
            spot = (_e406 + (_e407 * max(0f, _e409)));
            let _e414 = spot;
            cloudNormal = normalize(_e414);
            let _e416 = cloudNormal;
            let _e417 = uvmap(_e416);
            pc = _e417;
            let _e419 = p_35;
            let _e420 = L;
            let _e423 = mu_5;
            let _e430 = uvmap(normalize((_e419 + ((_e420 * 0.00106f) / vec3(max(_e423, 0.14f))))));
            shadow_1 = _e430;
            let _e432 = blendWeather;
            if (_e432 > 0.5f) {
                let _e435 = age_7;
                local_28 = _e435.y;
            } else {
                let _e437 = age_7;
                local_28 = _e437.x;
            }
            let _e440 = local_28;
            timeA = _e440;
            let _e442 = pc;
            let _e443 = timeA;
            let _e444 = earthDrift(_e442, _e443);
            uvC = _e444;
            let _e445 = shadow_1;
            let _e446 = timeA;
            let _e447 = earthDrift(_e445, _e446);
            shA = _e447;
            let _e449 = uvC;
            let _e450 = cloudGradient;
            let _e451 = cloud_4(_e449, _e450);
            cover = _e451;
            let _e452 = shA;
            let _e453 = cloudGradient;
            let _e454 = rawCloud(_e452, _e453);
            shade_1 = _e454;
            let _e456 = other;
            if (_e456 > 0.001f) {
                {
                    let _e459 = blendWeather;
                    if (_e459 > 0.5f) {
                        let _e462 = age_7;
                        local_29 = _e462.x;
                    } else {
                        let _e464 = age_7;
                        local_29 = _e464.y;
                    }
                    let _e467 = local_29;
                    timeB = _e467;
                    let _e469 = pc;
                    let _e470 = timeB;
                    let _e471 = earthDrift(_e469, _e470);
                    uvB = _e471;
                    let _e472 = cover;
                    let _e473 = uvB;
                    let _e474 = cloudGradient;
                    let _e475 = cloud_4(_e473, _e474);
                    let _e476 = other;
                    cover = mix(_e472, _e475, _e476);
                    let _e478 = shade_1;
                    let _e479 = shadow_1;
                    let _e480 = timeB;
                    let _e481 = earthDrift(_e479, _e480);
                    let _e482 = cloudGradient;
                    let _e483 = rawCloud(_e481, _e482);
                    let _e484 = other;
                    shade_1 = mix(_e478, _e483, _e484);
                }
            }
            let _e486 = dir_3;
            let _e488 = layerDist(_e486, 0.00187f);
            highT = _e488;
            let _e490 = eye_3;
            let _e491 = dir_3;
            let _e493 = highT;
            let _e498 = uvmap(normalize((_e490 + (_e491 * max(0f, _e493)))));
            top = _e498;
            let _e500 = top;
            let _e501 = timeA;
            let _e502 = highDrift(_e500, _e501);
            high_3 = _e502;
            let _e504 = high_3;
            let _e505 = cloudGradient;
            let _e506 = rawCloud(_e504, _e505);
            cirrus = _e506;
            let _e508 = high_3;
            let _e510 = shadow_1;
            let _e511 = pc;
            let _e515 = cloudGradient;
            let _e516 = rawCloud((_e508 + (1.87f * (_e510 - _e511))), _e515);
            thinShade = _e516;
            let _e518 = other;
            if (_e518 > 0.001f) {
                {
                    let _e521 = top;
                    let _e522 = blendWeather;
                    if (_e522 > 0.5f) {
                        let _e525 = age_7;
                        local_30 = _e525.x;
                    } else {
                        let _e527 = age_7;
                        local_30 = _e527.y;
                    }
                    let _e530 = local_30;
                    let _e531 = highDrift(_e521, _e530);
                    highB = _e531;
                    let _e533 = cirrus;
                    let _e534 = highB;
                    let _e535 = cloudGradient;
                    let _e536 = rawCloud(_e534, _e535);
                    let _e537 = other;
                    cirrus = mix(_e533, _e536, _e537);
                    let _e539 = thinShade;
                    let _e540 = highB;
                    let _e542 = shadow_1;
                    let _e543 = pc;
                    let _e547 = cloudGradient;
                    let _e548 = rawCloud((_e540 + (1.87f * (_e542 - _e543))), _e547);
                    let _e549 = other;
                    thinShade = mix(_e539, _e548, _e549);
                }
            }
            let _e551 = cover;
            let _e555 = cirrus;
            let _e559 = cover;
            let _e563 = sat((_e551 + ((0.234f * smoothstep(0.16f, 0.76f, _e555)) * (1f - _e559))));
            cover = _e563;
            let _e564 = radius;
            let _e567 = cloudNormal;
            let _e568 = fwidth(_e567);
            footprintKm_2 = ((_e564 * 0.001f) * length(_e568));
            let _e572 = pc;
            let _e573 = cycloneOffset(_e572);
            core_2 = _e573;
            let _e575 = core_2;
            let _e577 = core_2;
            if (dot(_e575.xy, _e577.xy) < 1.36f) {
                {
                    let _e582 = core_2;
                    let _e583 = footprintKm_2;
                    let _e584 = cycloneCloud(_e582, _e583);
                    tropical = _e584;
                    let _e585 = cover;
                    let _e586 = tropical;
                    let _e588 = tropical;
                    cover = mix(_e585, _e586.y, _e588.x);
                    let _e591 = shadow_1;
                    let _e592 = cycloneOffset(_e591);
                    let _e593 = footprintKm_2;
                    let _e594 = cycloneCloud(_e592, _e593);
                    dark_3 = _e594;
                    let _e596 = shade_1;
                    let _e597 = dark_3;
                    let _e599 = dark_3;
                    shade_1 = mix(_e596, _e597.y, _e599.x);
                }
            }
            let _e604 = shade_1;
            let _e606 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e604 + (0.114f * _e606)));
        }
    }
    let _e621 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e621)));
    let _e626 = L;
    let _e627 = dir_3;
    h_5 = normalize((_e626 - _e627));
    let _e631 = n_4;
    let _e632 = h_5;
    let _e634 = sat(dot(_e631, _e632));
    let _e639 = n_4;
    let _e640 = h_5;
    let _e642 = sat(dot(_e639, _e640));
    spec = ((pow(_e634, 104f) * 0.55f) + (pow(_e642, 920f) * 0.5f));
    let _e649 = detail_1;
    let _e650 = near;
    if (_e649 && (_e650 > 0.02f)) {
        {
            let _e654 = uv_33;
            let _e662 = surfaceGradient;
            let _e663 = fbm((_e654 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e662);
            chop = _e663;
            let _e665 = spec;
            let _e668 = chop;
            spec = (_e665 * (0.83f + (0.33f * _e668)));
            let _e672 = base;
            let _e674 = chop;
            let _e679 = near;
            base = (_e672 * (1f + (((_e674 - 0.5f) * 0.24f) * _e679)));
        }
    }
    let _e683 = base;
    let _e686 = mu_5;
    let _e687 = sat(_e686);
    let _e692 = sunColor;
    let _e698 = spec;
    let _e700 = water;
    let _e703 = f_5;
    let _e707 = daylight;
    let _e711 = cloudShadow;
    surface = ((((_e683 * (0.63f + (0.59f * sqrt(_e687)))) + ((((_e692 * vec3<f32>(1f, 0.89f, 0.71f)) * _e698) * _e700) * (0.38f + _e703))) * _e707) * (1f - (0.68f * _e711)));
    let _e716 = surface;
    let _e717 = sunColor;
    let _e719 = ambient;
    let _e721 = daylight;
    let _e725 = base;
    let _e729 = night;
    surface = ((((_e716 * _e717) + (_e719 * (1f - _e721))) + (_e725 * 0.038f)) + _e729);
    let _e731 = altitude;
    if (_e731 > 8500f) {
        {
            let _e734 = L;
            let _e735 = cloudNormal;
            cloudSun = dot(_e734, _e735);
            let _e738 = cloudNormal;
            let _e740 = L;
            let _e744 = uvmap(normalize((_e738 + (0.0035f * _e740))));
            let _e745 = cloudNormal;
            let _e746 = uvmap(_e745);
            ld = (_e744 - _e746);
            let _e750 = uvC;
            let _e751 = ld;
            let _e755 = cloudGradient;
            let _e756 = rawCloud((_e750 + (_e751 * 0.4f)), _e755);
            let _e759 = uvC;
            let _e760 = ld;
            let _e764 = cloudGradient;
            let _e765 = rawCloud((_e759 + (_e760 * 1.34f)), _e764);
            ahead = ((0.64f * _e756) + (0.3f * _e765));
            let _e769 = other;
            if (_e769 > 0.001f) {
                let _e772 = ahead;
                let _e774 = uvB;
                let _e775 = ld;
                let _e779 = cloudGradient;
                let _e780 = rawCloud((_e774 + (_e775 * 0.4f)), _e779);
                let _e783 = uvB;
                let _e784 = ld;
                let _e788 = cloudGradient;
                let _e789 = rawCloud((_e783 + (_e784 * 1.34f)), _e788);
                let _e792 = other;
                ahead = mix(_e772, ((0.64f * _e780) + (0.3f * _e789)), _e792);
            }
            let _e796 = cover;
            let _e799 = ahead;
            let _e801 = sat(((0.71f + (0.94f * _e796)) - _e799));
            shading = _e801;
            let _e803 = shading;
            let _e804 = tropical;
            let _e806 = tropical;
            shading = mix(_e803, _e804.z, _e806.x);
            let _e813 = sunColor;
            let _e816 = shading;
            let _e822 = cloudSun;
            let _e823 = sat(_e822);
            let _e828 = sunlit;
            let _e832 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e813 * (0.52f + (0.7f * _e816))) * (0.69f + (0.44f * sqrt(_e823)))), vec3((_e828 * smoothstep(-0.13f, 0.22f, _e832))));
            let _e838 = clouds_1;
            let _e839 = night;
            clouds_1 = (_e838 + (_e839 * 0.18f));
            let _e847 = cover;
            density_4 = (1f - exp((-3.85f * pow(max(0f, _e847), 1.39f))));
            let _e855 = surface;
            let _e856 = clouds_1;
            let _e857 = density_4;
            let _e860 = altitude;
            surface = mix(_e855, _e856, vec3((_e857 * smoothstep(8500f, 27000f, _e860))));
        }
    }
    let _e866 = n_4;
    let _e867 = dir_3;
    let _e870 = sat(-(dot(_e866, _e867)));
    horizon = (1f - _e870);
    let _e876 = horizon;
    airMass = (1f / max(0.045f, (1f - _e876)));
    let _e884 = airMass;
    let _e887 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e884) * min(1f, (_e887 / 20f)))));
    let _e905 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e905)));
    let _e913 = mu_5;
    let _e915 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e913) * _e915);
    let _e922 = scatter;
    let _e923 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e922, vec3(_e923));
    let _e926 = scatter;
    let _e934 = mu_5;
    let _e941 = horizon;
    scatter = (_e926 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e934 + 0.052f))))) * _e941));
    let _e944 = surface;
    let _e945 = scatter;
    let _e946 = skyAmount;
    let _e949 = altitude;
    surface = mix(_e944, _e945, vec3((_e946 * smoothstep(27000f, 98000f, _e949))));
    let _e954 = surface;
    let _e959 = horizon;
    let _e963 = terminator;
    let _e967 = altitude;
    surface = (_e954 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e959, 14f)) * _e963) * smoothstep(27000f, 98000f, _e967)));
    let _e971 = surface;
    return _e971;
}

fn gasRim() -> vec3<f32> {
    let _e133 = mwStorm;
    if (_e133.z > 0f) {
        let _e137 = tint;
        return sqrt(_e137);
    }
    let _e139 = giantType;
    if (_e139 == 1i) {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    let _e146 = giantType;
    if (_e146 == 2i) {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    let _e153 = giantType;
    if (_e153 == 3i) {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    let _e160 = giantType;
    if (_e160 == 4i) {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    let _e167 = giantType;
    if (_e167 == 9i) {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    let _e174 = giantType;
    if (_e174 == 10i) {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    let _e181 = giantType;
    if (_e181 == 11i) {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    let _e188 = giantType;
    if (_e188 > 4i) {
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
    let _e144 = giantAges((&mixer));
    age_8 = _e144;
    let _e146 = uv_35;
    let _e147 = age_8;
    let _e149 = belt(_e146, _e147.x);
    a_18 = _e149;
    let _e151 = uv_35;
    let _e152 = age_8;
    let _e154 = belt(_e151, _e152.y);
    b_4 = _e154;
    let _e156 = p_37;
    let _e158 = fwidth(normalize(_e156));
    foot = length(_e158);
    let _e161 = a_18;
    let _e162 = foot;
    let _e163 = cloudSheet(_e161, _e162);
    sheet_10 = _e163;
    let _e165 = mixer;
    if (_e165 > 0.001f) {
        let _e168 = sheet_10;
        let _e169 = b_4;
        let _e170 = foot;
        let _e171 = cloudSheet(_e169, _e170);
        let _e172 = mixer;
        sheet_10 = mix(_e168, _e171, vec4(_e172));
    }
    let _e175 = giantType;
    let _e178 = mwStorm;
    if ((_e175 == 0i) && (_e178.z <= 0f)) {
        local_31 = 0.68f;
    } else {
        local_31 = 0.84f;
    }
    let _e186 = local_31;
    let _e190 = foot;
    weatherDetail = (_e186 * (1f - smoothstep(0.007f, 0.032f, _e190)));
    let _e195 = uv_35;
    let _e196 = advectedWeather(_e195);
    let _e197 = weatherDetail;
    advected = (_e196 * _e197);
    let _e200 = sheet_10;
    let _e202 = advected;
    let _e206 = advected;
    let _e210 = advected;
    let _e214 = advected;
    sheet_10 = (_e200 + vec4<f32>((0.023f * _e202.y), (0.23f * _e206.x), (0.34f * _e210.y), (0.21f * _e214.z)));
    let _e220 = giantType;
    if (_e220 == 0i) {
        {
            let _e224 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e224).x > 1i);
            let _e230 = mapped_2;
            if _e230 {
                let _e231 = a_18;
                let _e232 = readMap(pv_albedo_texture, pv_albedo_sampler, _e231);
                let _e234 = b_4;
                let _e235 = readMap(pv_albedo_texture, pv_albedo_sampler, _e234);
                let _e237 = mixer;
                local_32 = mix(_e232.xyz, _e235.xyz, vec3(_e237));
            } else {
                let _e240 = uv_35;
                let _e241 = sheet_10;
                let _e242 = mu_7;
                let _e243 = giantDeck(_e240, _e241, _e242);
                local_32 = _e243;
            }
            let _e245 = local_32;
            tex_1 = _e245;
            let _e254 = uv_35;
            let _e255 = center_2;
            let _e256 = scale_8;
            let _e257 = stormOffset(_e254, _e255, _e256);
            oval_2 = _e257;
            let _e259 = oval_2;
            r_10 = length(_e259);
            let _e264 = r_10;
            let _e269 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e264) * (1f - smoothstep(0.82f, 1.22f, _e269)));
            let _e274 = weatherTime;
            let _e279 = turn(((-(_e274) / dayLength) * 1.0471976f));
            let _e280 = oval_2;
            tracer_2 = (_e279 * _e280);
            let _e283 = center_2;
            let _e284 = tracer_2;
            let _e285 = scale_8;
            rotating = (_e283 + (_e284 * _e285));
            let _e289 = rotating;
            let _e290 = readMap(pv_albedo_texture, pv_albedo_sampler, _e289);
            spot_1 = _e290.xyz;
            let _e293 = mapped_2;
            if _e293 {
                let _e294 = tex_1;
                let _e295 = spot_1;
                let _e296 = rim_1;
                tex_1 = mix(_e294, _e295, vec3(_e296));
            }
            let _e302 = r_10;
            let _e304 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e302 + (0.09f * _e304.z))));
            let _e311 = tex_1;
            let _e318 = sheet_10;
            let _e323 = red;
            let _e324 = mapped_2;
            if _e324 {
                local_33 = 0.29f;
            } else {
                local_33 = 1f;
            }
            let _e328 = local_33;
            tex_1 = mix(_e311, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e318.y))), vec3((_e323 * _e328)));
            let _e332 = tex_1;
            let _e333 = oval_2;
            let _e334 = foot;
            let _e335 = redSpotCloud(_e332, _e333, _e334);
            tex_1 = _e335;
            let _e340 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e340 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e352 = tex_1;
            let _e355 = sheet_10;
            let _e360 = sheet_10;
            tex_1 = (_e352 * ((1f + (0.136f * _e355.y)) + (0.106f * _e360.z)));
        }
    } else {
        let _e365 = uv_35;
        let _e366 = sheet_10;
        let _e367 = mu_7;
        let _e368 = giantDeck(_e365, _e366, _e367);
        tex_1 = _e368;
    }
    let _e369 = weatherDetail;
    if (_e369 > 0.001f) {
        {
            let _e372 = p_37;
            let _e375 = light;
            let _e379 = uvmap(normalize((normalize(_e372) + (0.009f * _e375))));
            towardSun = _e379;
            let _e381 = towardSun;
            let _e382 = advectedWeather(_e381);
            let _e384 = weatherDetail;
            sunward = (_e382.x * _e384);
            let _e388 = advected;
            let _e390 = sunward;
            let _e400 = mu_7;
            relief = (clamp((0.24f * (_e388.x - _e390)), -0.095f, 0.095f) * smoothstep(-0.12f, 0.34f, _e400));
            let _e404 = tex_1;
            let _e407 = advected;
            let _e412 = advected;
            let _e417 = advected;
            let _e421 = relief;
            tex_1 = (_e404 * ((((1f + (0.26f * _e407.x)) + (0.09f * _e412.y)) + (0.14f * _e417.z)) + _e421));
        }
    }
    let _e424 = foot;
    if (_e424 < 0.0026f) {
        {
            let _e427 = uv_35;
            let _e432 = sheet_10;
            lat_7 = mix(((_e427.y - 0.5f) * PI), _e432.x, 0.109f);
            let _e437 = giantType;
            if (_e437 == 3i) {
                local_36 = -153f;
            } else {
                let _e442 = giantType;
                if (_e442 == 2i) {
                    local_35 = -51f;
                } else {
                    let _e447 = giantType;
                    let _e450 = giantType;
                    if ((_e447 == 4i) || (_e450 == 10i)) {
                        local_34 = 1070f;
                    } else {
                        local_34 = 77f;
                    }
                    let _e457 = local_34;
                    local_35 = _e457;
                }
                let _e459 = local_35;
                local_36 = _e459;
            }
            let _e461 = local_36;
            drift = _e461;
            let _e463 = uv_35;
            let _e465 = weatherTime;
            let _e466 = drift;
            let _e471 = radius;
            lon_1 = (_e463.x - fract(((_e465 * _e466) / (6.2831855f * _e471))));
            let _e477 = lon_1;
            let _e478 = parallelCircle(_e477);
            let _e479 = lat_7;
            let _e481 = (_e478 * cos(_e479));
            let _e482 = lat_7;
            parcel = vec3<f32>(_e481.x, _e481.y, _e482);
            let _e487 = parcel;
            let _e490 = sheet_10;
            let _e491 = _e490.yz;
            let _e492 = sheet_10;
            let _e500 = turbulentPair(((_e487 * 962f) + (vec3<f32>(_e491.x, _e491.y, _e492.w) * 1.72f)));
            detailCloud = _e500;
            let _e505 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e505));
            let _e509 = detailCloud;
            grain_1 = (_e509.x * 0.176f);
            let _e514 = foot;
            if (_e514 < 0.0004f) {
                {
                    let _e517 = parcel;
                    let _e521 = detailCloud;
                    let _e522 = detailCloud;
                    let _e529 = turbulentPair(((_e517 * 4380f) + (2.8f * vec3<f32>(_e521.x, _e521.y, _e522.y))));
                    spikes = _e529;
                    let _e531 = grain_1;
                    let _e532 = spikes;
                    let _e536 = detailCloud;
                    let _e544 = foot;
                    grain_1 = (_e531 + (((_e532.y * 0.221f) + (_e536.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e544))));
                    let _e549 = foot;
                    if (_e549 < 0.00008f) {
                        {
                            let _e552 = parcel;
                            let _e556 = spikes;
                            let _e557 = detailCloud;
                            let _e564 = turbulentPair(((_e552 * 17400f) + (1.9f * vec3<f32>(_e556.x, _e556.y, _e557.x))));
                            curls = _e564;
                            let _e566 = grain_1;
                            let _e568 = curls;
                            let _e572 = curls;
                            let _e579 = foot;
                            grain_1 = (_e566 + (((0.203f * _e568.x) + (0.16f * _e572.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e579))));
                            let _e584 = detail_1;
                            let _e585 = foot;
                            if (_e584 && (_e585 < 0.000016f)) {
                                {
                                    let _e589 = parcel;
                                    let _e593 = curls;
                                    let _e594 = spikes;
                                    let _e601 = turbulentPair(((_e589 * 67400f) + (2.1f * vec3<f32>(_e593.x, _e593.y, _e594.x))));
                                    knots = _e601;
                                    let _e603 = grain_1;
                                    let _e605 = knots;
                                    let _e609 = knots;
                                    let _e616 = foot;
                                    grain_1 = (_e603 + (((0.174f * _e605.y) + (0.103f * _e609.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e616))));
                                }
                            }
                        }
                    }
                }
            }
            let _e621 = tex_1;
            let _e623 = grain_1;
            let _e624 = detailMask;
            let _e631 = dist_3;
            tex_1 = (_e621 * (1f + ((_e623 * _e624) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e631)))))));
        }
    }
    let _e641 = tex_1;
    return max(vec3(0.016f), _e641);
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
    let _e145 = uv_37;
    let _e146 = p_39;
    let _e147 = mu_9;
    let _e148 = dist_5;
    let _e149 = orbitClouds(_e145, _e146, _e147, _e148);
    tex_2 = _e149;
    let _e151 = sunlit;
    let _e155 = mu_9;
    sun = (_e151 * smoothstep(-0.128f, 0.175f, _e155));
    let _e160 = n_6;
    let _e161 = dir_5;
    let _e164 = sat(-(dot(_e160, _e161)));
    edge_1 = pow((1f - _e164), 2.24f);
    let _e171 = mu_9;
    let _e172 = sat(_e171);
    exposureDay = (0.385f + (0.702f * sqrt(_e172)));
    let _e177 = tex_2;
    let _e186 = exposureDay;
    let _e188 = sun;
    col_1 = (_e177 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e186), vec3(_e188)));
    let _e193 = mwStorm;
    if (_e193.z > 0f) {
        {
            let _e197 = col_1;
            let _e204 = mwStorm;
            let _e210 = tex_2;
            col_1 = (_e197 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e204.w)) * (1.12f - (0.52f * _e210.x))));
        }
    } else {
        let _e216 = giantType;
        if (_e216 == 4i) {
            {
                let _e219 = tex_2;
                let _e222 = sun;
                col_1 = (_e219 * (0.46f + (0.46f * _e222)));
                let _e226 = col_1;
                let _e231 = mu_9;
                let _e232 = sat(_e231);
                let _e234 = sun;
                col_1 = (_e226 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e232) * _e234));
            }
        } else {
            let _e237 = giantType;
            if (_e237 == 10i) {
                {
                    let _e240 = col_1;
                    let _e247 = sun;
                    col_1 = (_e240 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e247))));
                }
            } else {
                let _e252 = giantType;
                let _e255 = giantType;
                if ((_e252 >= 5i) && (_e255 <= 8i)) {
                    {
                        let _e259 = col_1;
                        let _e266 = giantType;
                        let _e275 = tex_2;
                        col_1 = (_e259 + ((vec3<f32>(0.184f, 0.048f, 0.013f) * (0.47f + (0.23f * f32((_e266 - 5i))))) * (1.17f - (0.67f * _e275.x))));
                    }
                }
            }
        }
    }
    let _e281 = gasRim();
    rim_2 = _e281;
    let _e283 = col_1;
    let _e284 = rim_2;
    let _e287 = sun;
    let _e291 = edge_1;
    col_1 = mix(_e283, (_e284 * (0.104f + (0.827f * _e287))), vec3((_e291 * 0.56f)));
    let _e296 = col_1;
    let _e297 = rim_2;
    let _e300 = edge_1;
    let _e304 = sun;
    col_1 = (_e296 + (((_e297 * 0.24f) * pow(_e300, 4f)) * _e304));
    let _e307 = col_1;
    return _e307;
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
    let _e143 = uv_39;
    let _e144 = readMap(pv_albedo_texture, pv_albedo_sampler, _e143);
    a_19 = _e144.xyz;
    let _e150 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e150));
    let _e154 = n_8;
    let _e158 = n_8;
    east_1 = normalize((vec3<f32>(-(_e154.z), 0f, _e158.x) + vec3(0.000001f)));
    let _e166 = n_8;
    let _e169 = n_8;
    let _e173 = n_8;
    let _e175 = n_8;
    let _e179 = n_8;
    let _e182 = n_8;
    north = normalize(vec3<f32>((-(_e166.x) * _e169.y), (1f - (_e173.y * _e175.y)), (-(_e179.z) * _e182.y)));
    let _e194 = uv_39;
    let _e202 = tile(_e194, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e202;
    if false {
        {
            let _e207 = uv_39;
            let _e208 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e207);
            let _e210 = detailMap_2;
            let _e212 = localW;
            slope = mix(_e208.xy, _e210.xy, vec2(_e212));
            let _e216 = slope;
            grad = ((_e216 - vec2(0.502f)) * 2.83f);
            let _e222 = a_19;
            let _e228 = detailMap_2;
            let _e230 = localW;
            albedoValue = mix(dot(_e222, vec3<f32>(0.3f, 0.57f, 0.13f)), _e228.z, _e230);
            let _e233 = albedoValue;
            a_19 = (vec3(_e233) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e240 = uv_39;
            let _e241 = texel;
            let _e246 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e240 + vec2<f32>(_e241.x, 0f)));
            let _e248 = a_19;
            let _e251 = uv_39;
            let _e253 = texel;
            let _e257 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e251 + vec2<f32>(0f, _e253.y)));
            let _e259 = a_19;
            grad = (vec2<f32>((_e246.y - _e248.y), (_e257.y - _e259.y)) * 0.78f);
            let _e265 = a_19;
            let _e266 = detailMap_2;
            let _e268 = localW;
            a_19 = mix(_e265, _e266.xyz, vec3(_e268));
            if false {
                let _e284 = a_19;
                a_19 = max(vec3(0.015f), (((_e284 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e294 = uv_39;
    let _e299 = fbm_1((_e294 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e299;
    let _e301 = uv_39;
    let _e306 = rockNoise;
    let _e311 = fbm_1(((_e301 * vec2<f32>(7150f, 3575f)) + vec2((_e306 * 0.9f))));
    terrain = _e311;
    let _e313 = a_19;
    let _e315 = terrain;
    let _e319 = near_1;
    let _e325 = rockNoise;
    let _e330 = near_1;
    a_19 = (_e313 * ((1f + ((_e315 - 0.5f) * (0.17f + (_e319 * 0.5f)))) + (((_e325 - 0.5f) * 0.31f) * _e330)));
    let _e334 = n_8;
    let _e335 = east_1;
    let _e336 = grad;
    let _e340 = north;
    let _e341 = grad;
    materialN = normalize(((_e334 - (_e335 * _e336.x)) - (_e340 * _e341.y)));
    let _e350 = detail_1;
    if (false && _e350) {
        {
            let _e352 = uv_39;
            let _e357 = fbm_1((_e352 * vec2<f32>(5450f, 2725f)));
            ejecta = _e357;
            let _e359 = a_19;
            let _e362 = ejecta;
            a_19 = (_e359 * (0.9f + (0.2f * _e362)));
        }
    }
    let _e366 = light;
    let _e367 = materialN;
    diff_1 = dot(_e366, _e367);
    let _e374 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e374 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e385 = mu_11;
    let _e387 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e385) * _e387);
    let _e392 = diff_1;
    let _e396 = diff_1;
    let _e400 = dir_7;
    let _e401 = n_8;
    let _e408 = sat(((1.68f * max(0f, _e392)) / ((max(0f, _e396) - min(-0.03f, dot(_e400, _e401))) + 0.01f)));
    lunar = _e408;
    let _e410 = diff_1;
    let _e411 = sat(_e410);
    let _e413 = lunar;
    if false {
        local_37 = 0.43f;
    } else {
        local_37 = 0.18f;
    }
    let _e420 = local_37;
    term = mix(sqrt(_e411), _e413, _e420);
    if false {
        let _e426 = term;
        let _e431 = grad;
        term = (_e426 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e431)))));
    }
    let _e438 = dir_7;
    let _e439 = n_8;
    let _e442 = sat(-(dot(_e438, _e439)));
    fresnel = pow((1f - _e442), 3f);
    if false {
        {
            let _e452 = a_19;
            let _e459 = a_19;
            a_19 = ((max(vec3(0.015f), (_e452 - vec3(0.27f))) * 1.23f) + (min(_e459, vec3(0.27f)) * 0.96f));
            let _e466 = a_19;
            a_19 = (pow(_e466, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e475 = a_19;
            let _e483 = a_19;
            let _e485 = a_19;
            a_19 = mix(_e475, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e483.x - _e485.y)))));
        }
    }
    if false {
        let _e495 = a_19;
        let _e501 = a_19;
        let _e510 = a_19;
        a_19 = mix((_e495 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e501 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e510.y)) * 0.81f)));
    }
    if false {
        let _e521 = a_19;
        a_19 = (_e521 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    if false {
        let _e530 = a_19;
        a_19 = (_e530 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e536 = a_19;
    let _e537 = night_1;
    let _e539 = sun_1;
    let _e541 = term;
    col_2 = (_e536 * (_e537 + (((1.14f * _e539) * _e541) * vec3<f32>(1.04f, 1f, 0.96f))));
    if false {
        {
            let _e557 = a_19;
            let _e563 = terrain;
            let _e564 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e557.y)) * smoothstep(0.49f, 0.68f, (_e563 + (_e564 * 0.16f))));
            let _e571 = col_2;
            let _e576 = hot;
            col_2 = (_e571 + (vec3<f32>(1f, 0.215f, 0.026f) * _e576));
            let _e579 = col_2;
            let _e584 = fresnel;
            let _e586 = sun_1;
            col_2 = (_e579 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e584) * _e586) * 0.6f));
        }
    }
    let _e591 = col_2;
    return _e591;
}

fn pv_main() {
    var rd: vec3<f32>;
    var dir_8: vec3<f32>;
    var q_10: f32;
    var a_20: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit: bool;
    var gas: bool = true;
    var stretch_1: f32;
    var local_38: f32;
    var depth: f32;
    var local_39: f32;
    var top_1: f32;
    var inside: bool;
    var local_40: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_41: f32;
    var dist_8: f32;
    var local_42: vec3<f32>;
    var p_40: vec3<f32>;
    var n_9: vec3<f32>;
    var mu_12: f32;
    var shadowPoint: vec3<f32>;
    var uv_40: vec2<f32>;
    var col_3: vec3<f32> = vec3(0f);
    var alpha_1: f32 = 1f;
    var gasDepth: f32;
    var sun_2: f32;
    var grazing: f32;
    var blue: vec3<f32>;
    var twilight: f32;
    var local_43: vec3<f32>;

    let _e133 = vRay_1;
    clipStars(normalize(_e133));
    let _e135 = vRay_1;
    let _e137 = modelSpace(normalize(_e135));
    rd = _e137;
    let _e139 = rd;
    let _e141 = flatten;
    dir_8 = (_e139 * vec3<f32>(1f, _e141, 1f));
    let _e146 = eye_3;
    let _e147 = dir_8;
    q_10 = dot(_e146, _e147);
    let _e150 = dir_8;
    let _e151 = dir_8;
    a_20 = dot(_e150, _e151);
    let _e157 = q_10;
    let _e158 = q_10;
    let _e160 = a_20;
    let _e161 = c_3;
    disc_1 = ((_e157 * _e158) - (_e160 * _e161));
    let _e165 = c_3;
    if (_e165 > 1f) {
        {
            let _e168 = moment;
            let _e169 = vScreen_1;
            let _e175 = vRay_1;
            angular = ((_e168 * vec3<f32>(_e169.x, _e169.y, 1f)) / vec3(length(_e175)));
            let _e179 = a_20;
            let _e180 = angular;
            let _e181 = angular;
            disc_1 = (_e179 - dot(_e180, _e181));
        }
    }
    let _e184 = disc_1;
    let _e187 = q_10;
    let _e191 = c_3;
    hit = (((_e184 >= 0f) && (_e187 < 0f)) && (_e191 >= 0f));
    let _e213 = giantScale;
    stretch_1 = max(0.1f, _e213);
    if false {
        local_38 = 8500f;
    } else {
        let _e221 = stretch_1;
        local_38 = (26400f * _e221);
    }
    let _e224 = local_38;
    depth = _e224;
    if false {
        local_39 = 106000f;
    } else {
        let _e231 = stretch_1;
        local_39 = (365000f * _e231);
    }
    let _e234 = local_39;
    top_1 = _e234;
    let _e236 = gas;
    let _e237 = altitude;
    let _e238 = top_1;
    inside = (_e236 && (_e237 < _e238));
    let _e242 = hit;
    let _e244 = gas;
    if (!(_e242) && !(_e244)) {
        discard;
    }
    let _e248 = q_10;
    if (_e248 < 0f) {
        let _e252 = disc_1;
        let _e253 = a_20;
        local_40 = (1f - (_e252 / _e253));
    } else {
        let _e256 = c_3;
        local_40 = (_e256 + 1f);
    }
    let _e260 = local_40;
    closest_1 = sqrt(max(0f, _e260));
    let _e265 = closest_1;
    let _e268 = radius;
    limbHeight = max(0f, ((_e265 - 1f) * _e268));
    let _e272 = hit;
    let _e274 = limbHeight;
    let _e275 = top_1;
    if (!(_e272) && (_e274 > _e275)) {
        {
            discard;
        }
    }
    let _e278 = hit;
    if _e278 {
        let _e279 = c_3;
        let _e280 = q_10;
        let _e283 = disc_1;
        local_41 = (_e279 / (-(_e280) + sqrt(max(0f, _e283))));
    } else {
        let _e289 = q_10;
        let _e291 = a_20;
        local_41 = max(0f, (-(_e289) / _e291));
    }
    let _e295 = local_41;
    dist_8 = _e295;
    let _e297 = c_3;
    let _e300 = q_10;
    if ((_e297 > 1f) && (_e300 < 0f)) {
        let _e304 = dir_8;
        let _e305 = angular;
        let _e308 = disc_1;
        let _e311 = dir_8;
        let _e314 = a_20;
        local_42 = ((cross(_e304, _e305) - (sqrt(max(0f, _e308)) * _e311)) / vec3(_e314));
    } else {
        let _e317 = eye_3;
        let _e318 = dist_8;
        let _e319 = dir_8;
        local_42 = (_e317 + (_e318 * _e319));
    }
    let _e323 = local_42;
    p_40 = _e323;
    let _e325 = p_40;
    let _e327 = flatten;
    n_9 = normalize((_e325 * vec3<f32>(1f, _e327, 1f)));
    let _e333 = n_9;
    let _e334 = light;
    mu_12 = dot(_e333, _e334);
    let _e337 = p_40;
    shadowPoint = _e337;
    let _e340 = shadowPoint;
    let _e342 = flatten;
    shadowPoint.y = (_e340.y / _e342);
    let _e344 = shadowPoint;
    let _e345 = illumination(_e344);
    sunlit = _e345;
    let _e346 = p_40;
    let _e348 = uvmap(normalize(_e346));
    uv_40 = _e348;
    let _e355 = hit;
    if _e355 {
        {
            if false {
                let _e359 = rd;
                let _e360 = p_40;
                let _e361 = n_9;
                let _e362 = uv_40;
                let _e363 = dist_8;
                let _e364 = mu_12;
                let _e365 = earth(_e359, _e360, _e361, _e362, _e363, _e364);
                col_3 = _e365;
            } else {
                if true {
                    let _e369 = rd;
                    let _e370 = p_40;
                    let _e371 = n_9;
                    let _e372 = uv_40;
                    let _e373 = dist_8;
                    let _e374 = mu_12;
                    let _e375 = jupiter(_e369, _e370, _e371, _e372, _e373, _e374);
                    col_3 = _e375;
                } else {
                    let _e376 = rd;
                    let _e377 = n_9;
                    let _e378 = uv_40;
                    let _e379 = dist_8;
                    let _e380 = mu_12;
                    let _e381 = rock(_e376, _e377, _e378, _e379, _e380);
                    col_3 = _e381;
                }
            }
        }
    } else {
        {
            let _e382 = limbHeight;
            let _e383 = depth;
            gasDepth = (_e382 / _e383);
            let _e389 = mu_12;
            let _e391 = sunlit;
            sun_2 = (smoothstep(-0.23f, 0.14f, _e389) * _e391);
            let _e397 = gasDepth;
            grazing = (1f - exp((-5.4f * exp((-(_e397) * 0.83f)))));
            let _e414 = gasDepth;
            blue = mix(vec3<f32>(0.015f, 0.088f, 0.29f), vec3<f32>(0.31f, 0.71f, 1.02f), vec3(exp((-(_e414) * 0.34f))));
            let _e422 = blue;
            let _e427 = gasDepth;
            blue = (_e422 + (vec3<f32>(0.39f, 0.28f, 0.18f) * exp((-(_e427) * 0.84f))));
            let _e437 = mu_12;
            twilight = (1f - smoothstep(0.035f, 0.22f, abs((_e437 + 0.086f))));
            let _e444 = blue;
            let _e449 = twilight;
            let _e451 = gasDepth;
            blue = (_e444 + ((vec3<f32>(0.89f, 0.19f, 0.018f) * _e449) * exp((-(_e451) * 0.48f))));
            if true {
                let _e461 = gasRim();
                let _e464 = gasDepth;
                local_43 = (_e461 * (0.43f + (0.58f * exp((-(_e464) * 0.82f)))));
            } else {
                let _e472 = blue;
                local_43 = _e472;
            }
            let _e474 = local_43;
            let _e477 = sun_2;
            col_3 = (_e474 * (0.072f + (0.92f * _e477)));
            if false {
                let _e492 = gasDepth;
                let _e501 = sun_2;
                col_3 = (mix(vec3<f32>(0.23f, 0.72f, 0.92f), vec3<f32>(0.99f, 0.74f, 0.34f), vec3(exp((-(_e492) * 0.88f)))) * (0.2f + (0.8f * _e501)));
            }
            let _e505 = grazing;
            let _e508 = sun_2;
            alpha_1 = (_e505 * (0.5f + (0.5f * _e508)));
            let _e512 = q_10;
            if (_e512 > 0f) {
                let _e515 = alpha_1;
                let _e518 = top_1;
                let _e519 = altitude;
                alpha_1 = (_e515 * (1f - smoothstep(0f, _e518, _e519)));
            }
        }
    }
    let _e523 = col_3;
    let _e524 = exposure;
    col_3 = (_e523 * _e524);
    let _e526 = col_3;
    let _e527 = pv_fragCoord;
    let _e529 = hash(_e527.xy);
    col_3 = (_e526 + vec3(((_e529 - 0.5f) / 256f)));
    let _e536 = col_3;
    let _e541 = clamp(_e536, vec3(0f), vec3(1f));
    let _e542 = alpha_1;
    pv_fragColor = vec4<f32>(_e541.x, _e541.y, _e541.z, _e542);
    return;
}

fn main_1() {
    let _e133 = pv_uniforms;
    foregroundA = _e133.pv_foregroundA;
    let _e135 = pv_uniforms;
    foregroundB = _e135.pv_foregroundB;
    let _e137 = pv_uniforms;
    tileOrigin = _e137.pv_tileOrigin;
    let _e139 = pv_uniforms;
    tileWeight = _e139.pv_tileWeight;
    let _e141 = pv_uniforms;
    tileBody = _e141.pv_tileBody;
    let _e143 = pv_uniforms;
    eye_3 = _e143.pv_eye;
    let _e145 = pv_uniforms;
    moment = _e145.pv_moment;
    let _e147 = pv_uniforms;
    light = _e147.pv_light;
    let _e149 = pv_uniforms;
    axisX = _e149.pv_axisX;
    let _e151 = pv_uniforms;
    axisY = _e151.pv_axisY;
    let _e153 = pv_uniforms;
    axisZ = _e153.pv_axisZ;
    let _e155 = pv_uniforms;
    tint = _e155.pv_tint;
    let _e157 = pv_uniforms;
    time = _e157.pv_time;
    let _e159 = pv_uniforms;
    simTime = _e159.pv_simTime;
    let _e161 = pv_uniforms;
    radius = _e161.pv_radius;
    let _e163 = pv_uniforms;
    flatten = _e163.pv_flatten;
    let _e165 = pv_uniforms;
    c_3 = _e165.pv_c;
    let _e167 = pv_uniforms;
    altitude = _e167.pv_altitude;
    let _e169 = pv_uniforms;
    shadowCount = _e169.pv_shadowCount;
    let _e171 = pv_uniforms;
    shadowSource = _e171.pv_shadowSource;
    let _e173 = pv_uniforms;
    shadowSun = _e173.pv_shadowSun;
    let _e175 = pv_uniforms;
    shadowPartner = _e175.pv_shadowPartner;
    let _e182 = pv_uniforms.pv_casters[0];
    casters[0i] = _e182;
    let _e188 = pv_uniforms.pv_casters[1];
    casters[1i] = _e188;
    let _e194 = pv_uniforms.pv_casters[2];
    casters[2i] = _e194;
    let _e200 = pv_uniforms.pv_casters[3];
    casters[3i] = _e200;
    let _e206 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e206;
    let _e212 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e212;
    let _e218 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e218;
    let _e224 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e224;
    let _e225 = pv_uniforms;
    exposure = _e225.pv_exposure;
    let _e227 = pv_uniforms;
    pressure = _e227.pv_pressure;
    let _e229 = pv_uniforms;
    artificial = _e229.pv_artificial;
    let _e231 = pv_uniforms;
    detail_1 = (_e231.pv_detail != 0u);
    let _e235 = pv_uniforms;
    weatherTime = _e235.pv_weatherTime;
    let _e237 = pv_uniforms;
    giantScale = _e237.pv_giantScale;
    let _e239 = pv_uniforms;
    mwStorm = _e239.pv_mwStorm;
    let _e241 = pv_uniforms;
    giantType = _e241.pv_giantType;
    let _e243 = pv_uniforms;
    gpuViewportSize = _e243.pv_gpuViewportSize;
    let _e246 = gl_FragCoord_1;
    let _e248 = gpuViewportSize;
    let _e250 = gl_FragCoord_1;
    let _e253 = gl_FragCoord_1;
    let _e254 = _e253.zw;
    pv_fragCoord = vec4<f32>(_e246.x, (_e248.y - _e250.y), _e254.x, _e254.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e196 = pv_fragColor;
    return FragmentOutput(_e196);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:536,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:544,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`weather`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ocean`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`heightTex`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`localTile`,type:`sampler2D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`nativeWeather`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};