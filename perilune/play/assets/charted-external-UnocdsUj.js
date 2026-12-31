var e={label:`charted-external`,vertex:`struct PeriluneUniforms {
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
    pv_dawnLight: vec3<f32>,
    pv_dawnColor: vec3<f32>,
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
    pv_geology: vec4<f32>,
    pv_coastParams: vec4<f32>,
    pv_climate: i32,
    pv_cartography: u32,
    pv_weatherTime: f32,
    pv_airTop: f32,
    pv_externalWeather: vec3<f32>,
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
    pv_dawnLight: vec3<f32>,
    pv_dawnColor: vec3<f32>,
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
    pv_geology: vec4<f32>,
    pv_coastParams: vec4<f32>,
    pv_climate: i32,
    pv_cartography: u32,
    pv_weatherTime: f32,
    pv_airTop: f32,
    pv_externalWeather: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const body: i32 = 5i;
const PI: f32 = 3.1415927f;
const turn: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));

var<private> foregroundA: vec4<f32>;
var<private> foregroundB: vec4<f32>;
var<private> tileOrigin: vec2<f32>;
var<private> tileWeight: f32;
var<private> tileBody: i32;
var<private> eye: vec3<f32>;
var<private> moment: mat3x3<f32>;
var<private> light: vec3<f32>;
var<private> dawnLight: vec3<f32>;
var<private> dawnColor: vec3<f32>;
var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> tint: vec3<f32>;
var<private> time: f32;
var<private> simTime: f32;
var<private> radius: f32;
var<private> flatten: f32;
var<private> c_1: f32;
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
var<private> detail: bool;
var<private> geology: vec4<f32>;
var<private> coastParams: vec4<f32>;
var<private> climate: i32;
var<private> cartography: bool;
var<private> weatherTime: f32;
var<private> airTop: f32;
var<private> externalWeather: vec3<f32>;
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
var pv_venusClouds_texture: texture_2d<f32>;
@group(0) @binding(14)
var pv_venusClouds_sampler: sampler;
@group(0) @binding(15)
var pv_basins_texture: texture_2d<f32>;
@group(0) @binding(16)
var pv_basins_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> sunlit: f32;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e147 = value_1;
    let _e148 = dpdy(_e147);
    return -(_e148);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e147 = value_3;
    let _e148 = dpdy(_e147);
    return -(_e148);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e147 = value_5;
    let _e148 = dpdy(_e147);
    return -(_e148);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e147 = value_7;
    let _e148 = dpdy(_e147);
    return -(_e148);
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

fn transmitted(d: f32, r: f32, s: f32) -> f32 {
    var d_1: f32;
    var r_1: f32;
    var s_1: f32;
    var local: f32;
    var x_2: f32;

    d_1 = d;
    r_1 = r;
    s_1 = s;
    let _e154 = d_1;
    let _e155 = r_1;
    let _e156 = s_1;
    if (_e154 >= (_e155 + _e156)) {
        return 1f;
    }
    let _e160 = d_1;
    let _e161 = r_1;
    let _e162 = s_1;
    if (_e160 <= abs((_e161 - _e162))) {
        let _e166 = r_1;
        let _e167 = s_1;
        if (_e166 >= _e167) {
            local = 0f;
        } else {
            let _e171 = r_1;
            let _e172 = s_1;
            let _e174 = sq((_e171 / _e172));
            local = (1f - _e174);
        }
        let _e177 = local;
        return _e177;
    }
    let _e178 = d_1;
    let _e179 = d_1;
    let _e181 = r_1;
    let _e182 = s_1;
    let _e184 = r_1;
    let _e185 = s_1;
    let _e190 = d_1;
    x_2 = (((_e178 * _e179) + ((_e181 - _e182) * (_e184 + _e185))) / (2f * _e190));
    let _e195 = x_2;
    let _e196 = r_1;
    let _e198 = capArea((_e195 / _e196));
    let _e199 = r_1;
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

    n_1 = n;
    let _e150 = n_1;
    let _e152 = n_1;
    let _e160 = n_1;
    return vec2<f32>(((atan2(_e150.z, _e152.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e160.y, -1f, 1f)) * 0.31830987f)));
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

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e152 = uv_3;
    let _e153 = dpdx(_e152);
    a_4 = _e153;
    let _e155 = uv_3;
    let _e156 = pv_dFdy_1(_e155);
    b = _e156;
    let _e158 = a_4;
    if (abs(_e158.x) > 0.5f) {
        let _e164 = a_4;
        let _e166 = a_4;
        a_4.x = (_e164.x - sign(_e166.x));
    }
    let _e170 = b;
    if (abs(_e170.x) > 0.5f) {
        let _e176 = b;
        let _e178 = b;
        b.x = (_e176.x - sign(_e178.x));
    }
    let _e182 = uv_3;
    let _e183 = coord(_e182);
    let _e184 = a_4;
    let _e185 = b;
    let _e186 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e183, _e184, _e185);
    return _e186;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e154 = uv_5;
    let _e155 = readMap(pv_map_texture_1, pv_map_sampler_1, _e154);
    return _e155;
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
    let _e152 = p_3;
    let _e156 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e152 / vec2(256f)));
    return _e156.x;
}

fn fbm(p_4: vec2<f32>, scale_2: vec2<f32>, gradient_4: mat2x2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var scale_3: vec2<f32>;
    var gradient_5: mat2x2<f32>;
    var r_2: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, -1.31f), vec2<f32>(1.31f, 1.63f));
    var pixels_2: f32;
    var n_2: f32;

    p_5 = p_4;
    scale_3 = scale_2;
    gradient_5 = gradient_4;
    let _e163 = scale_3;
    let _e164 = gradient_5;
    let _e165 = noisePixels(_e163, _e164);
    pixels_2 = _e165;
    let _e168 = p_5;
    let _e169 = pixels_2;
    let _e170 = noise(_e168, _e169);
    n_2 = (0.5f * _e170);
    let _e173 = r_2;
    let _e174 = p_5;
    p_5 = (_e173 * _e174);
    let _e176 = pixels_2;
    pixels_2 = (_e176 * 2.09f);
    let _e179 = n_2;
    let _e181 = p_5;
    let _e182 = pixels_2;
    let _e183 = noise(_e181, _e182);
    n_2 = (_e179 + (0.25f * _e183));
    let _e186 = r_2;
    let _e187 = p_5;
    p_5 = (_e186 * _e187);
    let _e189 = pixels_2;
    pixels_2 = (_e189 * 2.09f);
    let _e192 = n_2;
    let _e194 = p_5;
    let _e195 = pixels_2;
    let _e196 = noise(_e194, _e195);
    n_2 = (_e192 + (0.14f * _e196));
    let _e199 = r_2;
    let _e200 = p_5;
    p_5 = (_e199 * _e200);
    let _e202 = pixels_2;
    pixels_2 = (_e202 * 2.09f);
    let _e205 = n_2;
    let _e207 = p_5;
    let _e208 = pixels_2;
    let _e209 = noise(_e207, _e208);
    n_2 = (_e205 + (0.075f * _e209));
    let _e212 = n_2;
    let _e214 = r_2;
    let _e215 = p_5;
    let _e217 = pixels_2;
    let _e220 = noise((_e214 * _e215), (_e217 * 2.09f));
    return (_e212 + (0.035f * _e220));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e150 = p_7;
    let _e158 = fbm(_e150, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e158;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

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
    a_5 = ((_e166.xy + _e168.xy) + (vec2<f32>(37f, 17f) * _e174.z));
    let _e179 = a_5;
    let _e187 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e179 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e189 = a_5;
    let _e198 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e189 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e200 = f;
    return mix(_e187.x, _e198.x, _e200.z);
}

fn field(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var value_8: f32;

    p_11 = p_10;
    let _e152 = p_11;
    let _e153 = noise3_(_e152);
    value_8 = (0.52f * _e153);
    let _e156 = p_11;
    p_11 = ((turn * _e156) * 2.08f);
    let _e160 = value_8;
    let _e162 = p_11;
    let _e163 = noise3_(_e162);
    value_8 = (_e160 + (0.26f * _e163));
    let _e166 = p_11;
    p_11 = ((turn * _e166) * 2.07f);
    let _e170 = value_8;
    let _e172 = p_11;
    let _e173 = noise3_(_e172);
    value_8 = (_e170 + (0.132f * _e173));
    let _e176 = p_11;
    p_11 = ((turn * _e176) * 2.11f);
    let _e180 = value_8;
    let _e182 = p_11;
    let _e183 = noise3_(_e182);
    value_8 = (_e180 + (0.066f * _e183));
    let _e186 = detail;
    if _e186 {
        let _e187 = value_8;
        let _e189 = p_11;
        let _e193 = noise3_(((turn * _e189) * 2.02f));
        value_8 = (_e187 + (0.035f * _e193));
    }
    let _e196 = value_8;
    return _e196;
}

fn spinY(n_3: vec3<f32>, a_6: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    n_4 = n_3;
    a_7 = a_6;
    let _e153 = a_7;
    c = cos(_e153);
    let _e156 = a_7;
    s_2 = sin(_e156);
    let _e159 = c;
    let _e160 = n_4;
    let _e163 = s_2;
    let _e164 = n_4;
    let _e168 = n_4;
    let _e170 = s_2;
    let _e171 = n_4;
    let _e174 = c;
    let _e175 = n_4;
    return vec3<f32>(((_e159 * _e160.x) - (_e163 * _e164.z)), _e168.y, ((_e170 * _e171.x) + (_e174 * _e175.z)));
}

fn skyColor() -> vec3<f32> {
    let _e149 = climate;
    if (_e149 == 1i) {
        return vec3<f32>(0.91f, 0.646f, 0.494f);
    }
    let _e156 = climate;
    if (_e156 == 2i) {
        return vec3<f32>(1f, 0.733f, 0.376f);
    }
    let _e163 = climate;
    if (_e163 == 3i) {
        return vec3<f32>(0.902f, 0.576f, 0.251f);
    }
    let _e170 = climate;
    if (_e170 == 4i) {
        return vec3<f32>(0.573f, 0.671f, 0.843f);
    }
    let _e177 = climate;
    if (_e177 == 5i) {
        return vec3<f32>(0.565f, 0.71f, 0.835f);
    }
    return vec3<f32>(0.44f, 0.67f, 0.91f);
}

fn scaleH() -> f32 {
    let _e149 = climate;
    if (_e149 == 1i) {
        return 10800f;
    }
    let _e153 = climate;
    if (_e153 == 2i) {
        return 11900f;
    }
    let _e157 = climate;
    if (_e157 == 3i) {
        return 34300f;
    }
    let _e161 = climate;
    let _e164 = climate;
    if ((_e161 == 4i) || (_e164 == 5i)) {
        return 16200f;
    }
    return 8500f;
}

fn referenceHeight() -> f32 {
    var local_3: f32;
    var local_4: f32;

    let _e149 = climate;
    if (_e149 == 2i) {
        local_4 = 57500f;
    } else {
        let _e153 = climate;
        if (_e153 == 3i) {
            local_3 = 81000f;
        } else {
            local_3 = 0f;
        }
        let _e159 = local_3;
        local_4 = _e159;
    }
    let _e161 = local_4;
    return _e161;
}

fn tradewinds(n_5: vec3<f32>, speed: f32) -> vec3<f32> {
    var n_6: vec3<f32>;
    var speed_1: f32;
    var pole: f32;
    var jet: f32;
    var band: f32;
    var v_2: f32;
    var phase: f32;
    var travel: f32;
    var relative: f32;
    var p_12: vec3<f32>;
    var shear: f32;
    var angle: f32;

    n_6 = n_5;
    speed_1 = speed;
    let _e153 = n_6;
    pole = _e153.y;
    let _e157 = pole;
    jet = (0.21f * cos((_e157 * 14f)));
    let _e164 = pole;
    band = (0.1f * cos((_e164 * 23f)));
    let _e170 = speed_1;
    let _e172 = jet;
    let _e174 = band;
    v_2 = (_e170 * ((0.69f + _e172) + _e174));
    let _e178 = weatherTime;
    let _e179 = v_2;
    let _e181 = radius;
    phase = ((_e178 * _e179) / max(_e181, 1f));
    let _e186 = weatherTime;
    let _e187 = speed_1;
    let _e189 = radius;
    travel = ((_e186 * _e187) / max(_e189, 1f));
    let _e194 = travel;
    if (abs(_e194) > 1f) {
        {
            let _e198 = travel;
            let _e201 = travel;
            relative = (sign(_e198) * (1f + (sin(((abs(_e201) - 1f) * 1.6f)) / 1.6f)));
            let _e214 = travel;
            let _e216 = relative;
            let _e217 = jet;
            let _e218 = band;
            phase = ((0.69f * _e214) + (_e216 * (_e217 + _e218)));
        }
    }
    let _e222 = n_6;
    let _e223 = phase;
    let _e224 = spinY(_e222, _e223);
    p_12 = _e224;
    let _e226 = p_12;
    let _e229 = geology;
    let _e234 = phase;
    let _e237 = phase;
    let _e242 = field((((_e226 * 4.2f) + vec3(_e229.x)) + (1.6f * vec3<f32>(sin(_e234), 0.3f, cos(_e237)))));
    shear = _e242;
    let _e244 = shear;
    angle = ((_e244 - 0.51f) * 0.18f);
    let _e250 = p_12;
    let _e251 = angle;
    let _e252 = spinY(_e250, _e251);
    let _e254 = angle;
    return (_e252 + vec3<f32>(0f, (_e254 * 0.32f), 0f));
}

fn cloudField(p_13: vec3<f32>) -> f32 {
    var p_14: vec3<f32>;
    var a_8: f32;
    var q: vec3<f32>;
    var b_1: f32;
    var f_1: f32;

    p_14 = p_13;
    let _e151 = p_14;
    let _e154 = geology;
    let _e158 = field(((_e151 * 5.2f) + vec3(_e154.x)));
    a_8 = _e158;
    let _e160 = p_14;
    let _e162 = geology;
    let _e169 = a_8;
    q = ((_e160 * (21f + (_e162.z * 3f))) + vec3((1.29f * _e169)));
    let _e174 = q;
    let _e175 = field(_e174);
    b_1 = _e175;
    let _e178 = a_8;
    let _e181 = b_1;
    let _e185 = p_14;
    let _e188 = b_1;
    let _e193 = field(((_e185 * 80f) + vec3((_e188 * 2f))));
    f_1 = (((0.48f * _e178) + (0.32f * _e181)) + (0.2f * _e193));
    let _e197 = detail;
    if _e197 {
        {
            let _e198 = f_1;
            let _e200 = p_14;
            let _e203 = b_1;
            let _e208 = field(((_e200 * 330f) + vec3((_e203 * 1.6f))));
            f_1 = (_e198 + (0.108f * (_e208 - 0.48f)));
            let _e213 = f_1;
            let _e215 = p_14;
            let _e218 = a_8;
            let _e221 = field(((_e215 * 1200f) + vec3(_e218)));
            f_1 = (_e213 + (0.073f * (_e221 - 0.49f)));
        }
    }
    let _e226 = f_1;
    return _e226;
}

fn grooves(n_7: vec3<f32>, p_15: vec3<f32>) -> vec4<f32> {
    var n_8: vec3<f32>;
    var p_16: vec3<f32>;
    var w: vec3<f32>;
    var x_3: vec3<f32>;
    var y: vec3<f32>;
    var z_1: vec3<f32>;
    var grad: vec3<f32>;

    n_8 = n_7;
    p_16 = p_15;
    let _e153 = n_8;
    let _e154 = n_8;
    w = (_e153 * _e154);
    let _e157 = w;
    let _e158 = w;
    w = (_e157 * _e158);
    let _e160 = w;
    let _e162 = w;
    let _e164 = w;
    let _e167 = w;
    w = (_e160 / vec3(max(0.001f, ((_e162.x + _e164.y) + _e167.z))));
    let _e173 = p_16;
    let _e175 = textureSample(pv_basins_texture, pv_basins_sampler, _e173.yz);
    x_3 = _e175.xyz;
    let _e178 = p_16;
    let _e180 = textureSample(pv_basins_texture, pv_basins_sampler, _e178.zx);
    y = _e180.xyz;
    let _e183 = p_16;
    let _e185 = textureSample(pv_basins_texture, pv_basins_sampler, _e183.xy);
    z_1 = _e185.xyz;
    let _e189 = x_3;
    let _e193 = (_e189.xy - vec2(0.5f));
    let _e197 = w;
    let _e200 = y;
    let _e205 = y;
    let _e210 = w;
    let _e214 = z_1;
    let _e218 = (_e214.xy - vec2(0.5f));
    let _e223 = w;
    grad = (((vec3<f32>(0f, _e193.x, _e193.y) * _e197.x) + (vec3<f32>((_e200.y - 0.5f), 0f, (_e205.x - 0.5f)) * _e210.y)) + (vec3<f32>(_e218.x, _e218.y, 0f) * _e223.z));
    let _e228 = grad;
    let _e229 = n_8;
    let _e230 = n_8;
    let _e231 = grad;
    let _e234 = (_e228 - (_e229 * dot(_e230, _e231)));
    let _e235 = w;
    let _e236 = x_3;
    let _e238 = y;
    let _e240 = z_1;
    return vec4<f32>(_e234.x, _e234.y, _e234.z, dot(_e235, vec3<f32>(_e236.z, _e238.z, _e240.z)));
}

fn coastline(n_9: vec3<f32>) -> vec2<f32> {
    var n_10: vec3<f32>;
    var seed: f32;
    var a_9: f32;
    var b_2: f32;
    var h: f32;
    var warmth: f32;

    n_10 = n_9;
    let _e151 = geology;
    seed = _e151.x;
    let _e155 = n_10;
    let _e157 = seed;
    let _e162 = noise3_(((3.13f * _e155) + vec3<f32>(_e157, 0f, 0f)));
    a_9 = _e162;
    let _e165 = n_10;
    let _e169 = seed;
    let _e171 = a_9;
    let _e175 = noise3_(((7.21f * _e165.yzx) + vec3<f32>(0f, _e169, (1.86f * _e171))));
    b_2 = _e175;
    let _e178 = a_9;
    let _e181 = b_2;
    let _e186 = n_10;
    let _e190 = b_2;
    let _e193 = seed;
    let _e196 = noise3_(((18.9f * _e186.zxy) + vec3<f32>((2f * _e190), 0f, _e193)));
    let _e201 = n_10;
    let _e203 = seed;
    let _e206 = b_2;
    let _e210 = noise3_(((52f * _e201) + vec3<f32>(_e203, 0f, (4f * _e206))));
    let _e215 = n_10;
    let _e218 = seed;
    let _e223 = noise3_(((224f * _e215.xzy) + vec3<f32>(_e218, 0f, 0f)));
    h = (((((0.55f * _e178) + (0.257f * _e181)) + (0.125f * _e196)) + (0.053f * _e210)) + (0.015f * _e223));
    let _e228 = n_10;
    let _e230 = coastParams;
    let _e236 = n_10;
    warmth = ((0.74f * dot(_e228.xz, _e230.xy)) + (0.26f * (1f - abs(_e236.y))));
    let _e243 = h;
    let _e244 = coastParams;
    let _e247 = geology;
    let _e249 = warmth;
    let _e252 = b_2;
    return vec2<f32>((_e243 - _e244.z), ((_e247.z - _e249) + (0.31f * (_e252 - 0.5f))));
}

fn groundColor(p_17: vec3<f32>, n_11: vec3<f32>, view: vec3<f32>, mu: f32, lightFraction: f32, uv_6: vec2<f32>, distanceToGround: f32) -> vec3<f32> {
    var p_18: vec3<f32>;
    var n_12: vec3<f32>;
    var view_1: vec3<f32>;
    var mu_1: f32;
    var lightFraction_1: f32;
    var uv_7: vec2<f32>;
    var distanceToGround_1: f32;
    var color: vec3<f32> = vec3(0f);
    var emission: vec3<f32> = vec3(0f);
    var glint: vec3<f32> = vec3(0f);
    var texTint: vec3<f32>;
    var base: vec3<f32>;
    var q_1: vec3<f32>;
    var slope: vec3<f32> = vec3(0f);
    var local_5: vec4<f32>;
    var plate: vec4<f32>;
    var terrain: f32;
    var rock: f32;
    var crater: vec4<f32>;
    var small: vec4<f32>;
    var high: f32;
    var bright: f32;
    var unseen: vec3<f32>;
    var measured: vec3<f32>;
    var fault: f32;
    var grit: f32;
    var nearBlend: f32;
    var lamp_2: vec3<f32> = vec3(1f);
    var shore: vec2<f32>;
    var land: f32;
    var freeze: f32;
    var dry: f32;
    var ocean: vec3<f32>;
    var shelf: f32;
    var plains: vec3<f32>;
    var ice: vec3<f32>;
    var h_1: vec3<f32>;
    var sea: f32;
    var fissure: f32;
    var lines: f32;
    var lava: f32;
    var hot: vec3<f32>;
    var normal: vec3<f32>;
    var shade: f32;
    var absorb: f32;
    var visible_1: f32;
    var moonlight: f32;
    var contrast: f32;
    var lit: vec3<f32>;
    var dawn: f32;

    p_18 = p_17;
    n_12 = n_11;
    view_1 = view;
    mu_1 = mu;
    lightFraction_1 = lightFraction;
    uv_7 = uv_6;
    distanceToGround_1 = distanceToGround;
    let _e172 = tint;
    texTint = pow(_e172, vec3(0.4545f));
    let _e177 = p_18;
    base = normalize(_e177);
    let _e180 = base;
    let _e185 = geology;
    q_1 = (_e180 + (vec3<f32>(3.17f, 6.45f, 17.1f) * _e185.x));
    let _e193 = cartography;
    if _e193 {
        let _e194 = uv_7;
        let _e195 = readMap(pv_albedo_texture, pv_albedo_sampler, _e194);
        local_5 = _e195;
    } else {
        local_5 = vec4(0f);
    }
    let _e199 = local_5;
    plate = _e199;
    let _e201 = q_1;
    let _e204 = field((_e201 * 4.71f));
    terrain = _e204;
    let _e206 = q_1;
    let _e209 = terrain;
    let _e214 = field(((_e206 * 39f) + vec3((_e209 * 2.3f))));
    rock = _e214;
    let _e216 = n_12;
    let _e217 = base;
    let _e223 = geology;
    let _e227 = grooves(_e216, ((_e217 * vec3<f32>(0.71f, 0.91f, 0.68f)) + vec3(_e223.x)));
    crater = _e227;
    let _e229 = detail;
    if _e229 {
        {
            let _e230 = n_12;
            let _e231 = base;
            let _e234 = geology;
            let _e238 = grooves(_e230, ((_e231 * 6.3f) + vec3(_e234.x)));
            small = _e238;
            let _e240 = crater;
            let _e242 = crater;
            let _e245 = small;
            let _e248 = (_e242.xyz + (0.52f * _e245.xyz));
            crater.x = _e248.x;
            crater.y = _e248.y;
            crater.z = _e248.z;
            let _e256 = crater;
            let _e259 = small;
            crater.w = (_e256.w + (0.35f * (_e259.w - 0.62f)));
        }
    }
    let _e266 = terrain;
    let _e271 = rock;
    let _e277 = crater;
    high = (((0.166f * (_e266 - 0.51f)) + (0.116f * (_e271 - 0.5f))) + (0.195f * (_e277.w - 0.63f)));
    let _e284 = geology;
    bright = _e284.y;
    let _e287 = texTint;
    let _e289 = high;
    unseen = (_e287 * (0.649f + (_e289 * 2.1f)));
    let _e295 = climate;
    if (_e295 == 4i) {
        let _e302 = high;
        unseen = (vec3<f32>(0.615f, 0.513f, 0.47f) + vec3((_e302 * 0.59f)));
    }
    let _e307 = climate;
    if (_e307 == 5i) {
        let _e314 = high;
        unseen = (vec3<f32>(0.51f, 0.523f, 0.464f) + vec3((_e314 * 0.77f)));
    }
    let _e319 = plate;
    let _e321 = bright;
    measured = (_e319.xyz * _e321);
    let _e324 = climate;
    if (_e324 == 0i) {
        let _e327 = measured;
        let _e328 = texTint;
        measured = (_e327 * mix(_e328, vec3(1f), vec3(0.66f)));
    }
    let _e335 = climate;
    if (_e335 == 1i) {
        let _e338 = measured;
        let _e343 = measured;
        measured = mix(_e338, (vec3<f32>(0.85f, 0.51f, 0.28f) * dot(_e343, vec3<f32>(0.72f, 0.49f, 0.2f))), vec3(0.23f));
    }
    let _e353 = climate;
    if (_e353 == 2i) {
        let _e356 = measured;
        measured = (_e356 * vec3<f32>(0.92f, 0.74f, 0.55f));
    }
    let _e362 = climate;
    if (_e362 == 3i) {
        let _e371 = plate;
        measured = (vec3<f32>(0.87f, 0.61f, 0.29f) * (0.13f + (0.74f * _e371.x)));
    }
    let _e376 = unseen;
    let _e377 = measured;
    let _e378 = plate;
    color = mix(_e376, _e377, vec3(_e378.w));
    let _e382 = crater;
    let _e386 = plate;
    slope = (_e382.xyz * mix(1.19f, 0.095f, _e386.w));
    let _e390 = geology;
    let _e394 = plate;
    if ((_e390.y > 1.3f) && (_e394.w < 0.5f)) {
        {
            let _e399 = q_1;
            let _e402 = terrain;
            let _e405 = field(((_e399 * 8f) + vec3(_e402)));
            fault = abs((_e405 - 0.53f));
            let _e410 = color;
            let _e417 = fault;
            color = (_e410 + ((vec3<f32>(0.119f, 0.132f, 0.151f) * smoothstep(0f, 0.012f, _e417)) - vec3(0.065f)));
        }
    }
    let _e424 = detail;
    if _e424 {
        {
            let _e425 = q_1;
            let _e428 = terrain;
            let _e431 = field(((_e425 * 452f) + vec3(_e428)));
            grit = _e431;
            let _e436 = distanceToGround_1;
            nearBlend = (1f - smoothstep(0.027f, 0.37f, _e436));
            let _e440 = color;
            let _e442 = grit;
            let _e446 = nearBlend;
            let _e449 = q_1;
            let _e452 = rock;
            let _e455 = field(((_e449 * 3900f) + vec3(_e452)));
            color = (_e440 + vec3(((0.075f * (_e442 - 0.5f)) + ((_e446 * 0.093f) * (_e455 - 0.5f)))));
            let _e462 = nearBlend;
            if (_e462 > 0.04f) {
                let _e465 = slope;
                let _e467 = n_12;
                let _e468 = base;
                let _e471 = geology;
                let _e475 = grooves(_e467, ((_e468 * 96f) + vec3(_e471.x)));
                let _e478 = nearBlend;
                slope = (_e465 + ((0.56f * _e475.xyz) * _e478));
            }
        }
    }
    let _e484 = geology;
    if (_e484.w > 0f) {
        lamp_2 = vec3<f32>(1f, 0.87f, 0.792f);
    }
    let _e492 = climate;
    if (_e492 == 7i) {
        {
            let _e495 = base;
            let _e496 = coastline(_e495);
            shore = _e496;
            let _e501 = shore;
            land = smoothstep(-0.002f, 0.003f, _e501.x);
            let _e508 = shore;
            freeze = smoothstep(-0.036f, 0.016f, _e508.y);
            let _e515 = coastParams;
            dry = (1f - smoothstep(0.373f, 0.555f, _e515.z));
            let _e528 = geology;
            let _e530 = sat(_e528.z);
            ocean = mix(vec3<f32>(0.012f, 0.053f, 0.122f), vec3<f32>(0.014f, 0.126f, 0.177f), vec3(_e530));
            let _e537 = shore;
            shelf = smoothstep(-0.046f, 0.003f, _e537.x);
            let _e541 = ocean;
            let _e546 = shelf;
            ocean = mix(_e541, vec3<f32>(0.071f, 0.475f, 0.526f), vec3((_e546 * 0.67f)));
            let _e560 = shore;
            let _e566 = terrain;
            let _e571 = sat(((0.22f + (_e560.x * 2.7f)) + (0.61f * (_e566 - 0.46f))));
            plains = mix(vec3<f32>(0.112f, 0.166f, 0.136f), vec3<f32>(0.491f, 0.391f, 0.283f), vec3(_e571));
            let _e575 = plains;
            let _e581 = rock;
            let _e587 = dry;
            plains = mix(_e575, (vec3<f32>(0.67f, 0.415f, 0.213f) + vec3((0.24f * (_e581 - 0.5f)))), vec3((_e587 * 0.85f)));
            let _e592 = plains;
            let _e597 = rock;
            let _e602 = crater;
            plains = (_e592 + ((vec3<f32>(0.202f, 0.142f, 0.089f) * (_e597 - 0.54f)) + vec3((0.095f * (_e602.w - 0.58f)))));
            let _e614 = plains;
            let _e617 = shore;
            plains = mix(vec3<f32>(0.725f, 0.618f, 0.453f), _e614, vec3(smoothstep(0f, 0.012f, _e617.x)));
            let _e626 = high;
            let _e630 = rock;
            ice = ((vec3<f32>(0.773f, 0.864f, 0.921f) + vec3(_e626)) + vec3((0.235f * (_e630 - 0.47f))));
            let _e641 = ice;
            let _e645 = shore;
            ice = mix(vec3<f32>(0.301f, 0.537f, 0.622f), _e641, vec3(smoothstep(-0.022f, 0.032f, _e645.y)));
            let _e650 = ocean;
            let _e651 = plains;
            let _e652 = land;
            let _e655 = ice;
            let _e656 = freeze;
            color = mix(mix(_e650, _e651, vec3(_e652)), _e655, vec3(_e656));
            let _e659 = slope;
            let _e661 = land;
            let _e662 = freeze;
            slope = (_e659 * (0.25f * max(_e661, _e662)));
            let _e666 = light;
            let _e667 = view_1;
            h_1 = normalize((_e666 + _e667));
            let _e672 = land;
            let _e675 = freeze;
            let _e679 = n_12;
            let _e680 = h_1;
            glint = ((((1f - _e672) * (1f - _e675)) * pow(max(0f, dot(_e679, _e680)), 175f)) * vec3<f32>(0.79f, 0.65f, 0.41f));
        }
    }
    let _e691 = climate;
    if (_e691 == 6i) {
        {
            let _e695 = terrain;
            let _e698 = rock;
            let _e703 = mu_1;
            sea = (((0.68f * _e695) + (0.32f * _e698)) - (0.19f * max(0f, _e703)));
            let _e709 = q_1;
            let _e713 = terrain;
            let _e717 = field(((_e709 * 14f) + vec3((1.8f * _e713))));
            let _e720 = q_1;
            let _e723 = rock;
            let _e726 = field(((_e720 * 52f) + vec3(_e723)));
            fissure = ((0.55f * _e717) + (0.45f * _e726));
            let _e733 = fissure;
            lines = (1f - smoothstep(0.001f, 0.018f, abs((_e733 - 0.48f))));
            let _e743 = sea;
            let _e747 = lines;
            let _e750 = sat(((1f - smoothstep(0.198f, 0.482f, _e743)) + (0.29f * _e747)));
            lava = _e750;
            let _e760 = lava;
            hot = mix(vec3<f32>(0.74f, 0.055f, 0.003f), vec3<f32>(1.23f, 0.76f, 0.176f), vec3(pow(_e760, 2.4f)));
            let _e766 = hot;
            let _e767 = lava;
            let _e774 = mu_1;
            emission = ((_e766 * _e767) * (0.42f + (0.76f * smoothstep(-0.32f, 0.68f, _e774))));
            let _e783 = high;
            color = (vec3<f32>(0.165f, 0.102f, 0.069f) + vec3((_e783 * 0.65f)));
            let _e788 = slope;
            slope = (_e788 * 0.43f);
        }
    }
    let _e791 = n_12;
    let _e792 = slope;
    normal = normalize((_e791 - _e792));
    let _e797 = normal;
    let _e798 = light;
    shade = max(0f, dot(_e797, _e798));
    let _e805 = mu_1;
    absorb = smoothstep(-0.067f, 0.095f, _e805);
    let _e809 = n_12;
    let _e810 = view_1;
    visible_1 = max(0.04f, dot(_e809, _e810));
    let _e815 = shade;
    let _e819 = shade;
    let _e822 = visible_1;
    let _e823 = shade;
    moonlight = ((0.61f * sqrt(_e815)) + ((0.46f * _e819) / max(0.19f, (_e822 + _e823))));
    let _e831 = absorb;
    let _e833 = moonlight;
    let _e835 = lightFraction_1;
    contrast = (0.045f + (((0.955f * _e831) * _e833) * _e835));
    let _e841 = color;
    let _e843 = lamp_2;
    let _e844 = contrast;
    lit = (max(vec3(0f), _e841) * ((_e843 * _e844) + vec3<f32>(0.008f, 0.015f, 0.029f)));
    let _e856 = n_12;
    let _e857 = dawnLight;
    let _e860 = normal;
    let _e861 = dawnLight;
    let _e867 = sat(((dot(_e860, _e861) * 0.94f) + 0.06f));
    dawn = (smoothstep(-0.13f, 0.14f, dot(_e856, _e857)) * sqrt(_e867));
    let _e871 = lit;
    let _e874 = color;
    let _e876 = dawnColor;
    let _e878 = dawn;
    lit = (_e871 + ((max(vec3(0f), _e874) * _e876) * _e878));
    let _e881 = lit;
    let _e882 = emission;
    let _e884 = glint;
    let _e885 = lightFraction_1;
    let _e888 = artificial;
    let _e891 = color;
    return (((_e881 + _e882) + (_e884 * _e885)) + ((_e888 * 0.042f) * _e891));
}

fn windsAndHaze(rd: vec3<f32>, p_19: vec3<f32>, n_13: vec3<f32>, uv_8: vec2<f32>, distanceToGround_2: f32, mu_2: f32, lightFraction_2: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_20: vec3<f32>;
    var n_14: vec3<f32>;
    var uv_9: vec2<f32>;
    var distanceToGround_3: f32;
    var mu_3: f32;
    var lightFraction_3: f32;
    var h_2: f32;
    var ref_: f32;
    var gold: vec3<f32>;
    var day: f32;
    var facing: f32;
    var path: f32;
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var scale_4: f32;
    var opacity: f32;
    var local_9: f32;
    var local_10: f32;
    var rim: vec3<f32>;
    var lightColor: vec3<f32>;

    rd_1 = rd;
    p_20 = p_19;
    n_14 = n_13;
    uv_9 = uv_8;
    distanceToGround_3 = distanceToGround_2;
    mu_3 = mu_2;
    lightFraction_3 = lightFraction_2;
    let _e163 = scaleH();
    h_2 = _e163;
    let _e165 = referenceHeight();
    ref_ = _e165;
    let _e167 = skyColor();
    gold = _e167;
    let _e172 = mu_3;
    let _e174 = lightFraction_3;
    day = (smoothstep(-0.19f, 0.25f, _e172) * _e174);
    let _e177 = rd_1;
    let _e178 = n_14;
    let _e181 = sat(-(dot(_e177, _e178)));
    facing = _e181;
    let _e185 = facing;
    path = (1f / max(0.038f, _e185));
    let _e189 = climate;
    let _e192 = climate;
    if ((_e189 == 4i) || (_e192 == 5i)) {
        local_8 = 0.0049f;
    } else {
        let _e197 = climate;
        if (_e197 == 1i) {
            local_7 = 0.058f;
        } else {
            let _e201 = climate;
            if (_e201 == 7i) {
                local_6 = 0.121f;
            } else {
                local_6 = 0.855f;
            }
            let _e207 = local_6;
            local_7 = _e207;
        }
        let _e209 = local_7;
        local_8 = _e209;
    }
    let _e211 = local_8;
    scale_4 = _e211;
    let _e214 = scale_4;
    let _e216 = path;
    let _e218 = distanceToGround_3;
    let _e219 = radius;
    let _e221 = h_2;
    let _e222 = path;
    let _e227 = sat(((_e218 * _e219) / ((_e221 * _e222) + 0.1f)));
    opacity = (1f - exp(((-(_e214) * _e216) * _e227)));
    let _e232 = gold;
    let _e237 = climate;
    if (_e237 == 3i) {
        local_10 = 0.36f;
    } else {
        let _e241 = climate;
        if (_e241 == 7i) {
            local_9 = 0.27f;
        } else {
            local_9 = 0.08f;
        }
        let _e247 = local_9;
        local_10 = _e247;
    }
    let _e249 = local_10;
    rim = mix(_e232, vec3<f32>(0.69f, 0.759f, 0.92f), vec3(_e249));
    let _e253 = rim;
    let _e257 = mu_3;
    let _e264 = day;
    lightColor = (_e253 * ((0.053f + (0.922f * pow(max(0f, _e257), 0.46f))) + (0.085f * _e264)));
    let _e269 = p_20;
    let _e270 = n_14;
    let _e271 = rd_1;
    let _e273 = mu_3;
    let _e274 = lightFraction_3;
    let _e275 = uv_9;
    let _e276 = distanceToGround_3;
    let _e277 = groundColor(_e269, _e270, -(_e271), _e273, _e274, _e275, _e276);
    let _e278 = lightColor;
    let _e279 = opacity;
    return mix(_e277, _e278, vec3(_e279));
}

fn clouds(point_2: vec3<f32>, mu_4: f32, sun: f32, thickness: f32) -> vec4<f32> {
    var point_3: vec3<f32>;
    var mu_5: f32;
    var sun_1: f32;
    var thickness_1: f32;
    var phase_1: f32;
    var n_15: vec3<f32>;
    var local_11: f32;
    var local_12: f32;
    var local_13: f32;
    var speed_2: f32;
    var drift: vec3<f32>;
    var layer: f32;
    var col: vec3<f32> = vec3<f32>(0.9f, 0.91f, 0.94f);
    var alpha: f32 = 0f;
    var plate_1: vec3<f32>;
    var luminance: f32;
    var latitude: f32;
    var veil: f32;
    var jet_1: f32;
    var dust: f32;
    var cirrus: f32;
    var veil_1: f32;
    var day_1: f32;
    var radiance: vec3<f32>;

    point_3 = point_2;
    mu_5 = mu_4;
    sun_1 = sun;
    thickness_1 = thickness;
    let _e157 = weatherTime;
    phase_1 = fract((_e157 / 36000f));
    let _e162 = point_3;
    n_15 = normalize(_e162);
    let _e165 = climate;
    if (_e165 == 2i) {
        local_13 = -102f;
    } else {
        let _e170 = climate;
        if (_e170 == 3i) {
            local_12 = 87f;
        } else {
            let _e174 = climate;
            if (_e174 == 1i) {
                local_11 = 34f;
            } else {
                local_11 = 44f;
            }
            let _e180 = local_11;
            local_12 = _e180;
        }
        let _e182 = local_12;
        local_13 = _e182;
    }
    let _e184 = local_13;
    speed_2 = _e184;
    let _e186 = n_15;
    let _e187 = speed_2;
    let _e188 = tradewinds(_e186, _e187);
    drift = _e188;
    let _e190 = drift;
    let _e191 = cloudField(_e190);
    layer = _e191;
    let _e200 = climate;
    if (_e200 == 2i) {
        {
            let _e203 = drift;
            let _e205 = uvmap(normalize(_e203));
            let _e206 = readMap(pv_venusClouds_texture, pv_venusClouds_sampler, _e205);
            plate_1 = _e206.xyz;
            let _e209 = plate_1;
            luminance = (((_e209.y - 0.68f) * 1.27f) + 0.79f);
            let _e218 = plate_1;
            let _e223 = luminance;
            let _e229 = layer;
            col = (mix(_e218, (vec3<f32>(1f, 0.876f, 0.65f) * _e223), vec3(0.63f)) + vec3((0.28f * (_e229 - 0.51f))));
            alpha = 0.995f;
        }
    } else {
        let _e236 = climate;
        if (_e236 == 3i) {
            {
                let _e239 = n_15;
                latitude = abs(_e239.y);
                let _e243 = n_15;
                let _e245 = tradewinds(_e243, 36f);
                let _e248 = cloudField((_e245 * 1.6f));
                veil = _e248;
                let _e259 = layer;
                let _e262 = latitude;
                col = mix(vec3<f32>(0.92f, 0.552f, 0.207f), vec3<f32>(0.984f, 0.773f, 0.404f), vec3(((0.58f * _e259) + (0.26f * _e262))));
                let _e267 = col;
                let _e269 = veil;
                let _e274 = n_15;
                let _e278 = layer;
                col = (_e267 + vec3(((0.158f * (_e269 - 0.48f)) + (0.018f * cos(((_e274.y * 24f) + _e278))))));
                let _e285 = col;
                let _e292 = latitude;
                col = mix(_e285, vec3<f32>(0.5f, 0.616f, 0.715f), vec3((smoothstep(0.72f, 1f, _e292) * 0.49f)));
                let _e300 = layer;
                alpha = (0.85f + (0.14f * _e300));
            }
        } else {
            let _e303 = climate;
            if (_e303 == 1i) {
                {
                    let _e306 = n_15;
                    jet_1 = pow(abs(_e306.y), 3f);
                    let _e315 = layer;
                    let _e317 = jet_1;
                    alpha = (0.4f * smoothstep(0.525f, 0.688f, (_e315 + (0.072f * _e317))));
                    let _e324 = n_15;
                    let _e329 = tradewinds((_e324 * 1.11f), -16f);
                    let _e330 = cloudField(_e329);
                    dust = smoothstep(0.58f, 0.725f, _e330);
                    let _e333 = col;
                    let _e338 = dust;
                    col = mix(_e333, vec3<f32>(0.887f, 0.578f, 0.311f), vec3(_e338));
                    let _e341 = alpha;
                    let _e342 = dust;
                    alpha = (_e341 + (_e342 * 0.19f));
                }
            } else {
                {
                    let _e346 = n_15;
                    let _e350 = tradewinds((_e346 * 1.34f), 92f);
                    let _e351 = cloudField(_e350);
                    cirrus = _e351;
                    let _e353 = coastParams;
                    let _e357 = mu_5;
                    veil_1 = (_e353.w + (0.064f * pow(max(0f, _e357), 7f)));
                    let _e367 = layer;
                    let _e368 = veil_1;
                    let _e375 = cirrus;
                    let _e376 = veil_1;
                    let _e381 = sat(((0.97f * smoothstep(0.468f, 0.648f, (_e367 + _e368))) + (0.36f * smoothstep(0.56f, 0.672f, (_e375 + _e376)))));
                    alpha = _e381;
                    let _e392 = layer;
                    col = mix(vec3<f32>(0.69f, 0.684f, 0.699f), vec3<f32>(0.994f, 0.958f, 0.943f), vec3(smoothstep(0.41f, 0.72f, _e392)));
                }
            }
        }
    }
    let _e399 = mu_5;
    day_1 = smoothstep(-0.122f, 0.125f, _e399);
    let _e402 = col;
    let _e404 = sun_1;
    let _e405 = day_1;
    let _e409 = mu_5;
    let _e410 = sat(_e409);
    radiance = (_e402 * (0.028f + ((_e404 * _e405) * (0.248f + (0.77f * sqrt(_e410))))));
    let _e418 = radiance;
    let _e426 = mu_5;
    let _e431 = sun_1;
    radiance = (_e418 + ((vec3<f32>(0.31f, 0.095f, 0.044f) * (1f - smoothstep(0.01f, 0.162f, abs(_e426)))) * _e431));
    let _e434 = radiance;
    let _e435 = alpha;
    let _e436 = thickness_1;
    return vec4<f32>(_e434.x, _e434.y, _e434.z, (_e435 * _e436));
}

fn diskWindow(rd_2: vec3<f32>, source: vec3<f32>, size_1: vec2<f32>, pixel: f32) -> f32 {
    var rd_3: vec3<f32>;
    var source_1: vec3<f32>;
    var size_2: vec2<f32>;
    var pixel_1: f32;
    var toStar: vec3<f32>;
    var edge: f32;

    rd_3 = rd_2;
    source_1 = source;
    size_2 = size_1;
    pixel_1 = pixel;
    let _e157 = size_2;
    if (_e157.x <= 0f) {
        return 0f;
    }
    let _e162 = source_1;
    let _e163 = eye;
    let _e164 = size_2;
    toStar = (_e162 - (_e163 * _e164.y));
    let _e169 = rd_3;
    let _e170 = toStar;
    if (dot(_e169, _e170) <= 0f) {
        return 0f;
    }
    let _e175 = size_2;
    let _e179 = pixel_1;
    edge = max((_e175.x * 0.042f), (_e179 * 0.77f));
    let _e186 = size_2;
    let _e188 = edge;
    let _e193 = size_2;
    let _e195 = edge;
    let _e197 = rd_3;
    let _e198 = toStar;
    return (1f - smoothstep(max(0f, (_e186.x - (_e188 * 0.4f))), (_e193.x + _e195), length(cross(_e197, _e198))));
}

fn orbitalWeatherMix() -> f32 {
    let _e151 = altitude;
    return smoothstep(98000f, 226000f, _e151);
}

fn orbitalNoise(p_21: vec3<f32>, footprint: f32) -> f32 {
    var p_22: vec3<f32>;
    var footprint_1: f32;
    var cell: vec3<f32>;
    var f_2: vec3<f32>;
    var uv_10: vec2<f32>;
    var mip: f32;
    var a_10: f32;
    var b_3: f32;

    p_22 = p_21;
    footprint_1 = footprint;
    let _e153 = p_22;
    cell = floor(_e153);
    let _e156 = p_22;
    f_2 = fract(_e156);
    let _e159 = f_2;
    let _e160 = f_2;
    let _e164 = f_2;
    f_2 = ((_e159 * _e160) * (vec3(3f) - (2f * _e164)));
    let _e169 = cell;
    let _e171 = f_2;
    let _e177 = cell;
    uv_10 = ((_e169.xy + _e171.xy) + (vec2<f32>(37f, 17f) * _e177.z));
    let _e183 = footprint_1;
    mip = clamp(log2(max(1f, _e183)), 0f, 7f);
    let _e190 = uv_10;
    let _e197 = mip;
    let _e198 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e190 + vec2(0.5f)) / vec2(256f)), _e197);
    a_10 = _e198.x;
    let _e201 = uv_10;
    let _e209 = mip;
    let _e210 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e201 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), _e209);
    b_3 = _e210.x;
    let _e213 = a_10;
    let _e214 = b_3;
    let _e215 = f_2;
    return mix(_e213, _e214, _e215.z);
}

fn orbitalFootprint(n_16: vec3<f32>, ray_5: vec3<f32>, distance_: f32, pixel_2: f32) -> f32 {
    var n_17: vec3<f32>;
    var ray_6: vec3<f32>;
    var distance_1: f32;
    var pixel_3: f32;

    n_17 = n_16;
    ray_6 = ray_5;
    distance_1 = distance_;
    pixel_3 = pixel_2;
    let _e157 = pixel_3;
    let _e159 = distance_1;
    let _e163 = n_17;
    let _e164 = ray_6;
    return clamp(((_e157 * max(0.038f, _e159)) / max(0.055f, abs(dot(_e163, _e164)))), 0.000007f, 0.105f);
}

fn orbitalCloudStructure(p_23: vec3<f32>, footprint_2: f32) -> vec2<f32> {
    var p_24: vec3<f32>;
    var footprint_3: f32;
    var seed_1: vec3<f32>;
    var water: f32;
    var desert: f32;
    var basin: f32;
    var humidity: f32;
    var support: f32;
    var wind: vec3<f32>;
    var tuft: f32;
    var strands: f32;
    var breakage: f32;
    var filament: f32;
    var density: f32;

    p_24 = p_23;
    footprint_3 = footprint_2;
    let _e157 = geology;
    seed_1 = (vec3<f32>(3.21f, 6.17f, 10.48f) * _e157.x);
    let _e161 = externalWeather;
    water = _e161.y;
    let _e164 = externalWeather;
    desert = _e164.z;
    let _e167 = p_24;
    let _e168 = cloudField(_e167);
    basin = _e168;
    let _e171 = water;
    let _e174 = desert;
    let _e177 = coastParams;
    humidity = (((0.021f * _e171) - (0.026f * _e174)) + (_e177.w * 0.62f));
    let _e186 = basin;
    let _e187 = humidity;
    support = (1f - smoothstep(0.037f, 0.156f, abs(((_e186 + _e187) - 0.514f))));
    let _e195 = p_24;
    let _e197 = basin;
    let _e201 = spinY(_e195, (0.044f * (_e197 - 0.5f)));
    wind = _e201;
    let _e203 = wind;
    let _e207 = seed_1;
    let _e209 = footprint_3;
    let _e212 = orbitalNoise((((turn * _e203) * 176f) + _e207), (_e209 * 176f));
    tuft = _e212;
    let _e214 = wind;
    let _e220 = tuft;
    let _e225 = seed_1;
    let _e229 = footprint_3;
    let _e232 = orbitalNoise((((_e214 * vec3<f32>(273f, 467f, 295f)) + vec3((_e220 * 1.8f))) + (_e225 * 0.57f)), (_e229 * 467f));
    strands = _e232;
    let _e235 = tuft;
    let _e240 = strands;
    breakage = ((0.116f * (_e235 - 0.5f)) + (0.096f * (_e240 - 0.5f)));
    let _e246 = detail;
    let _e247 = footprint_3;
    if (_e246 && (_e247 < 0.0027f)) {
        {
            let _e251 = p_24;
            let _e255 = strands;
            let _e259 = seed_1;
            let _e263 = footprint_3;
            let _e266 = orbitalNoise((((_e251 * 961f) + vec3((2.4f * _e255))) + (_e259 * 0.39f)), (_e263 * 961f));
            filament = _e266;
            let _e268 = breakage;
            let _e270 = filament;
            let _e277 = footprint_3;
            breakage = (_e268 + ((0.077f * (_e270 - 0.5f)) * (1f - smoothstep(0.00133f, 0.0027f, _e277))));
        }
    }
    let _e282 = basin;
    let _e283 = humidity;
    let _e285 = breakage;
    let _e288 = support;
    density = ((_e282 + _e283) + (_e285 * (0.48f + (0.7f * _e288))));
    let _e296 = density;
    let _e298 = density;
    return vec2<f32>(smoothstep(0.474f, 0.631f, _e296), _e298);
}

fn orbitalCloudShadow(n_18: vec3<f32>, footprint_4: f32) -> f32 {
    var n_19: vec3<f32>;
    var footprint_5: f32;
    var mu_6: f32;
    var base_1: f32;
    var deck: vec3<f32>;
    var p_25: vec3<f32>;
    var humidity_1: f32;
    var amount: f32;

    n_19 = n_18;
    footprint_5 = footprint_4;
    let _e153 = n_19;
    let _e154 = light;
    mu_6 = dot(_e153, _e154);
    let _e157 = mu_6;
    if (_e157 < 0.08f) {
        return 0f;
    }
    let _e163 = radius;
    base_1 = (6300f / max(1f, _e163));
    let _e167 = n_19;
    let _e168 = light;
    let _e169 = base_1;
    let _e171 = mu_6;
    deck = normalize((_e167 + (_e168 * (_e169 / max(0.15f, _e171)))));
    let _e178 = deck;
    let _e179 = externalWeather;
    let _e181 = tradewinds(_e178, _e179.x);
    p_25 = _e181;
    let _e184 = externalWeather;
    let _e188 = externalWeather;
    let _e192 = coastParams;
    humidity_1 = (((0.021f * _e184.y) - (0.026f * _e188.z)) + (_e192.w * 0.62f));
    let _e198 = p_25;
    let _e199 = cloudField(_e198);
    let _e200 = humidity_1;
    amount = (_e199 + _e200);
    let _e205 = amount;
    let _e209 = mu_6;
    let _e216 = footprint_5;
    return ((smoothstep(0.482f, 0.63f, _e205) * smoothstep(0.08f, 0.3f, _e209)) * (1f - (0.52f * smoothstep(0.004f, 0.016f, _e216))));
}

fn orbitalClouds(point_4: vec3<f32>, mu_7: f32, sun_2: f32, thickness_2: f32, footprint_6: f32) -> vec4<f32> {
    var point_5: vec3<f32>;
    var mu_8: f32;
    var sun_3: f32;
    var thickness_3: f32;
    var footprint_7: f32;
    var blend: f32;
    var n_20: vec3<f32>;
    var wind_1: f32;
    var flow: vec3<f32>;
    var pile: vec2<f32>;
    var seed_2: vec3<f32>;
    var upper: vec3<f32>;
    var vapor: f32;
    var wisp: vec3<f32>;
    var wisps: f32;
    var filaments: f32;
    var iceCloud: f32;
    var day_2: f32;
    var tangentLight: vec3<f32>;
    var offset_1: f32;
    var relief: f32;
    var shadow: f32;
    var glow: f32;
    var low: vec3<f32>;
    var high_1: vec3<f32>;
    var opacity_1: f32;
    var albedo: vec3<f32>;
    var radiance_1: vec3<f32>;
    var orbital: vec4<f32>;

    point_5 = point_4;
    mu_8 = mu_7;
    sun_3 = sun_2;
    thickness_3 = thickness_2;
    footprint_7 = footprint_6;
    let _e159 = orbitalWeatherMix();
    blend = _e159;
    let _e161 = blend;
    if (_e161 < 0.001f) {
        let _e164 = point_5;
        let _e165 = mu_8;
        let _e166 = sun_3;
        let _e167 = thickness_3;
        let _e168 = clouds(_e164, _e165, _e166, _e167);
        return _e168;
    }
    let _e169 = point_5;
    n_20 = normalize(_e169);
    let _e172 = externalWeather;
    wind_1 = _e172.x;
    let _e175 = n_20;
    let _e176 = wind_1;
    let _e177 = tradewinds(_e175, _e176);
    flow = _e177;
    let _e179 = flow;
    let _e180 = footprint_7;
    let _e181 = orbitalCloudStructure(_e179, _e180);
    pile = _e181;
    let _e187 = geology;
    seed_2 = (vec3<f32>(7.14f, 3.98f, 1.27f) * _e187.x);
    let _e191 = n_20;
    let _e192 = wind_1;
    let _e197 = tradewinds(_e191, ((_e192 * 1.77f) + 8f));
    upper = _e197;
    let _e199 = upper;
    let _e203 = seed_2;
    let _e205 = footprint_7;
    let _e208 = orbitalNoise((((turn * _e199) * 19f) + _e203), (_e205 * 19f));
    vapor = _e208;
    let _e210 = upper;
    let _e212 = vapor;
    let _e216 = spinY(_e210, (0.086f * (_e212 - 0.5f)));
    wisp = _e216;
    let _e218 = wisp;
    let _e224 = vapor;
    let _e229 = seed_2;
    let _e231 = footprint_7;
    let _e234 = orbitalNoise((((_e218 * vec3<f32>(44f, 169f, 56f)) + vec3((_e224 * 2.7f))) + _e229), (_e231 * 169f));
    wisps = _e234;
    let _e236 = wisp;
    let _e243 = wisps;
    let _e248 = seed_2;
    let _e250 = footprint_7;
    let _e253 = orbitalNoise(((((turn * _e236) * vec3<f32>(133f, 369f, 142f)) + vec3((_e243 * 1.3f))) + _e248), (_e250 * 369f));
    filaments = _e253;
    let _e258 = vapor;
    let _e261 = wisps;
    let _e265 = filaments;
    iceCloud = smoothstep(0.526f, 0.702f, (((0.35f * _e258) + (0.48f * _e261)) + (0.17f * _e265)));
    let _e270 = iceCloud;
    let _e273 = externalWeather;
    iceCloud = (_e270 * (0.29f + (0.23f * _e273.z)));
    let _e281 = mu_8;
    day_2 = smoothstep(-0.123f, 0.128f, _e281);
    let _e284 = light;
    let _e285 = n_20;
    let _e286 = mu_8;
    tangentLight = (_e284 - (_e285 * _e286));
    let _e291 = footprint_7;
    offset_1 = max(0.0014f, (_e291 * 0.57f));
    let _e296 = flow;
    let _e297 = tangentLight;
    let _e298 = offset_1;
    let _e303 = seed_2;
    let _e307 = footprint_7;
    let _e310 = orbitalNoise((((_e296 + (_e297 * _e298)) * 143f) + (_e303 * 0.43f)), (_e307 * 143f));
    relief = _e310;
    let _e314 = pile;
    let _e319 = mu_8;
    shadow = (smoothstep(0.44f, 0.77f, _e314.y) * (0.74f + (0.26f * _e319)));
    let _e326 = shadow;
    let _e331 = relief;
    let _e335 = mu_8;
    let _e336 = sq(_e335);
    glow = ((0.43f + (0.53f * _e326)) + ((0.36f * (0.5f - _e331)) * (1f - _e336)));
    let _e349 = glow;
    low = mix(vec3<f32>(0.6f, 0.662f, 0.745f), vec3<f32>(0.997f, 0.975f, 0.936f), vec3(clamp(_e349, 0.22f, 1f)));
    let _e366 = filaments;
    high_1 = mix(vec3<f32>(0.74f, 0.816f, 0.93f), vec3<f32>(0.986f, 0.975f, 1f), vec3((0.29f + (0.48f * _e366))));
    let _e375 = pile;
    let _e380 = iceCloud;
    let _e388 = footprint_7;
    opacity_1 = ((1f - ((1f - (0.91f * _e375.x)) * (1f - _e380))) * (1f - (0.16f * smoothstep(0.011f, 0.045f, _e388))));
    let _e394 = low;
    let _e395 = high_1;
    let _e396 = iceCloud;
    let _e398 = opacity_1;
    albedo = mix(_e394, _e395, vec3((_e396 / max(0.001f, _e398))));
    let _e404 = albedo;
    let _e406 = sun_3;
    let _e407 = day_2;
    let _e411 = mu_8;
    let _e412 = sat(_e411);
    radiance_1 = (_e404 * (0.035f + ((_e406 * _e407) * (0.235f + (0.78f * sqrt(_e412))))));
    let _e420 = radiance_1;
    let _e425 = sun_3;
    let _e430 = mu_8;
    let _e437 = pile;
    radiance_1 = (_e420 + (((vec3<f32>(0.297f, 0.121f, 0.064f) * _e425) * (1f - smoothstep(0.019f, 0.184f, abs(_e430)))) * (0.33f + (0.67f * _e437.x))));
    let _e443 = radiance_1;
    let _e444 = opacity_1;
    let _e445 = thickness_3;
    orbital = vec4<f32>(_e443.x, _e443.y, _e443.z, (_e444 * _e445));
    let _e452 = blend;
    if (_e452 > 0.999f) {
        let _e455 = orbital;
        return _e455;
    }
    let _e456 = point_5;
    let _e457 = mu_8;
    let _e458 = sun_3;
    let _e459 = thickness_3;
    let _e460 = clouds(_e456, _e457, _e458, _e459);
    let _e461 = orbital;
    let _e462 = blend;
    return mix(_e460, _e461, vec4(_e462));
}

fn orbitalSurface(ray_7: vec3<f32>, p_26: vec3<f32>, n_21: vec3<f32>, uv_11: vec2<f32>, distance_2: f32, mu_9: f32, sunlight: f32, pixel_4: f32) -> vec3<f32> {
    var ray_8: vec3<f32>;
    var p_27: vec3<f32>;
    var n_22: vec3<f32>;
    var uv_12: vec2<f32>;
    var distance_3: f32;
    var mu_10: f32;
    var sunlight_1: f32;
    var pixel_5: f32;
    var surface: vec3<f32>;
    var blend_1: f32;
    var footprint_8: f32;
    var ground: vec3<f32>;
    var shadow_1: f32;
    var shore_1: vec2<f32>;
    var liquid: f32;
    var facing_1: f32;
    var transmission: f32;
    var bisector: vec3<f32>;
    var normalFacing: f32;
    var slope_1: f32;
    var seaState: f32;
    var variance: f32;
    var fresnel: f32;
    var reflection: f32;
    var oldGlint: f32;
    var specular: vec3<f32>;
    var former: vec3<f32>;
    var shoal: f32;
    var water_1: vec3<f32>;
    var shade_1: f32;

    ray_8 = ray_7;
    p_27 = p_26;
    n_22 = n_21;
    uv_12 = uv_11;
    distance_3 = distance_2;
    mu_10 = mu_9;
    sunlight_1 = sunlight;
    pixel_5 = pixel_4;
    let _e165 = ray_8;
    let _e166 = p_27;
    let _e167 = n_22;
    let _e168 = uv_12;
    let _e169 = distance_3;
    let _e170 = mu_10;
    let _e171 = sunlight_1;
    let _e172 = windsAndHaze(_e165, _e166, _e167, _e168, _e169, _e170, _e171);
    surface = _e172;
    let _e174 = orbitalWeatherMix();
    blend_1 = _e174;
    let _e176 = blend_1;
    let _e179 = mu_10;
    if ((_e176 < 0.001f) || (_e179 <= 0f)) {
        let _e183 = surface;
        return _e183;
    }
    let _e184 = n_22;
    let _e185 = ray_8;
    let _e186 = distance_3;
    let _e187 = pixel_5;
    let _e188 = orbitalFootprint(_e184, _e185, _e186, _e187);
    footprint_8 = _e188;
    let _e190 = p_27;
    ground = normalize(_e190);
    let _e193 = ground;
    let _e194 = footprint_8;
    let _e195 = orbitalCloudShadow(_e193, _e194);
    shadow_1 = _e195;
    let _e197 = ground;
    let _e198 = coastline(_e197);
    shore_1 = _e198;
    let _e204 = shore_1;
    let _e212 = shore_1;
    liquid = ((1f - smoothstep(-0.002f, 0.003f, _e204.x)) * (1f - smoothstep(-0.036f, 0.016f, _e212.y)));
    let _e218 = liquid;
    if (_e218 > 0.001f) {
        {
            let _e222 = n_22;
            let _e223 = ray_8;
            facing_1 = max(0.035f, -(dot(_e222, _e223)));
            let _e230 = facing_1;
            let _e232 = distance_3;
            let _e233 = radius;
            let _e235 = scaleH();
            let _e236 = facing_1;
            let _e241 = sat(((_e232 * _e233) / ((_e235 / _e236) + 0.1f)));
            transmission = exp(((-0.121f / _e230) * _e241));
            let _e245 = light;
            let _e246 = ray_8;
            bisector = normalize((_e245 - _e246));
            let _e251 = n_22;
            let _e252 = bisector;
            normalFacing = max(0.008f, dot(_e251, _e252));
            let _e258 = normalFacing;
            let _e259 = sq(_e258);
            slope_1 = max(0f, ((1f / _e259) - 1f));
            let _e265 = ground;
            let _e268 = geology;
            let _e272 = footprint_8;
            let _e275 = orbitalNoise(((_e265 * 59.7f) + vec3(_e268.x)), (_e272 * 59.7f));
            seaState = _e275;
            let _e279 = externalWeather;
            let _e284 = seaState;
            variance = ((0.009f + (0.0007f * _e279.x)) + (0.007f * _e284));
            let _e291 = ray_8;
            let _e293 = bisector;
            let _e295 = sat(dot(-(_e291), _e293));
            fresnel = (0.02f + (0.98f * pow((1f - _e295), 5f)));
            let _e305 = fresnel;
            let _e307 = slope_1;
            let _e309 = variance;
            let _e313 = variance;
            reflection = (1f - exp((((-0.38f * _e305) * exp((-(_e307) / _e309))) / _e313)));
            let _e318 = normalFacing;
            oldGlint = pow(_e318, 175f);
            let _e326 = reflection;
            specular = (vec3<f32>(1f, 0.873f, 0.665f) * _e326);
            let _e333 = oldGlint;
            former = (vec3<f32>(0.79f, 0.65f, 0.41f) * _e333);
            let _e340 = shore_1;
            shoal = smoothstep(-0.042f, -0.004f, _e340.x);
            let _e348 = shoal;
            let _e352 = seaState;
            let _e356 = mu_10;
            let _e359 = specular;
            let _e360 = former;
            let _e364 = mu_10;
            water_1 = ((((vec3<f32>(0.011f, 0.026f, 0.034f) * _e348) * (0.61f + (0.39f * _e352))) * sqrt(_e356)) + ((_e359 - _e360) * smoothstep(0f, 0.079f, _e364)));
            let _e369 = surface;
            let _e370 = blend_1;
            let _e371 = liquid;
            let _e373 = sunlight_1;
            let _e375 = transmission;
            let _e377 = water_1;
            surface = (_e369 + ((((_e370 * _e371) * _e373) * _e375) * _e377));
        }
    }
    let _e380 = shadow_1;
    let _e381 = blend_1;
    let _e383 = sunlight_1;
    let _e387 = liquid;
    shade_1 = (((_e380 * _e381) * _e383) * (0.173f + (0.108f * _e387)));
    let _e394 = surface;
    let _e396 = shade_1;
    let _e403 = shade_1;
    return max(vec3(0f), ((_e394 * (1f - _e396)) + (vec3<f32>(0.003f, 0.006f, 0.01f) * _e403)));
}

fn pv_main() {
    var ray_9: vec3<f32>;
    var rd_4: vec3<f32>;
    var local_14: f32;
    var pixel_6: f32;
    var dir: vec3<f32>;
    var q_2: f32;
    var a_11: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc: f32;
    var air: bool;
    var hit: bool;
    var local_15: f32;
    var closest: f32;
    var limb: f32;
    var ref_1: f32;
    var h_3: f32;
    var local_16: f32;
    var skyTop: f32;
    var local_17: f32;
    var d_2: f32;
    var local_18: vec3<f32>;
    var p_28: vec3<f32>;
    var n_23: vec3<f32>;
    var mu_11: f32;
    var solar: f32;
    var uv_13: vec2<f32>;
    var col_1: vec3<f32> = vec3(0f);
    var local_19: f32;
    var alpha_1: f32;
    var local_20: vec3<f32>;
    var clearSky: f32 = 1f;
    var sun_4: f32;
    var haze: vec3<f32>;
    var local_21: vec3<f32>;
    var local_22: vec3<f32>;
    var local_23: vec3<f32>;
    var rim_1: vec3<f32>;
    var local_24: f32;
    var local_25: f32;
    var local_26: f32;
    var limbScale: f32;
    var level: f32;
    var local_27: f32;
    var local_28: f32;
    var local_29: f32;
    var roof: f32;
    var shell: f32;
    var gap: f32;
    var under: bool;
    var local_30: f32;
    var side: f32;
    var t: f32;
    var local_31: vec3<f32>;
    var cp: vec3<f32>;
    var cn: vec3<f32>;
    var local_32: f32;
    var local_33: f32;
    var transition: f32;
    var cover: vec4<f32>;
    var combined: f32;
    var zenith: vec3<f32>;
    var lift: f32;
    var day_3: f32;
    var sunHeight: f32;
    var trace: bool;
    var local_34: f32;
    var local_35: f32;
    var local_36: f32;
    var amount_1: f32;
    var below: f32;
    var local_37: f32;
    var overcast: f32;
    var horizon: f32;
    var local_38: vec3<f32>;
    var local_39: vec3<f32>;
    var local_40: vec3<f32>;
    var upColor: vec3<f32>;
    var lightSky: vec3<f32>;
    var halo: f32;
    var local_41: vec3<f32>;
    var dusk: f32;
    var glow_1: f32;
    var other: f32;
    var local_42: f32;
    var local_43: f32;
    var thin: f32;
    var skyMix: f32;
    var disk_1: f32;
    var k: f32;
    var depth: f32;
    var through: f32;
    var fog: f32;

    let _e149 = vRay_1;
    ray_9 = normalize(_e149);
    let _e152 = ray_9;
    clipStars(_e152);
    let _e153 = ray_9;
    let _e154 = modelSpace(_e153);
    rd_4 = _e154;
    let _e156 = climate;
    if (_e156 == 7i) {
        let _e159 = rd_4;
        let _e160 = dpdx(_e159);
        let _e162 = rd_4;
        let _e163 = pv_dFdy_2(_e162);
        local_14 = max(length(_e160), length(_e163));
    } else {
        local_14 = 0f;
    }
    let _e168 = local_14;
    pixel_6 = _e168;
    let _e170 = rd_4;
    let _e172 = flatten;
    dir = (_e170 * vec3<f32>(1f, _e172, 1f));
    let _e177 = eye;
    let _e178 = dir;
    q_2 = dot(_e177, _e178);
    let _e181 = dir;
    let _e182 = dir;
    a_11 = dot(_e181, _e182);
    let _e188 = q_2;
    let _e189 = q_2;
    let _e191 = a_11;
    let _e192 = c_1;
    disc = ((_e188 * _e189) - (_e191 * _e192));
    let _e196 = c_1;
    if (_e196 > 1f) {
        {
            let _e199 = moment;
            let _e200 = vScreen_1;
            let _e206 = vRay_1;
            angular = ((_e199 * vec3<f32>(_e200.x, _e200.y, 1f)) / vec3(length(_e206)));
            let _e210 = a_11;
            let _e211 = angular;
            let _e212 = angular;
            disc = (_e210 - dot(_e211, _e212));
        }
    }
    let _e215 = airTop;
    air = (_e215 > 0f);
    let _e219 = disc;
    let _e222 = q_2;
    let _e226 = c_1;
    hit = (((_e219 >= 0f) && (_e222 < 0f)) && (_e226 >= 0f));
    let _e232 = q_2;
    if (_e232 < 0f) {
        let _e236 = disc;
        let _e237 = a_11;
        local_15 = (1f - (_e236 / _e237));
    } else {
        let _e240 = c_1;
        local_15 = (_e240 + 1f);
    }
    let _e244 = local_15;
    closest = sqrt(max(0f, _e244));
    let _e249 = closest;
    let _e252 = radius;
    limb = max(0f, ((_e249 - 1f) * _e252));
    let _e256 = referenceHeight();
    ref_1 = _e256;
    let _e258 = scaleH();
    h_3 = _e258;
    let _e260 = air;
    if _e260 {
        let _e261 = airTop;
        let _e262 = ref_1;
        let _e264 = h_3;
        local_16 = min(_e261, (_e262 + (8f * _e264)));
    } else {
        local_16 = 0f;
    }
    let _e270 = local_16;
    skyTop = _e270;
    let _e272 = hit;
    let _e274 = air;
    let _e276 = limb;
    let _e277 = skyTop;
    if (!(_e272) && (!(_e274) || (_e276 > _e277))) {
        discard;
    }
    let _e281 = hit;
    if _e281 {
        let _e282 = c_1;
        let _e283 = q_2;
        let _e286 = disc;
        local_17 = (_e282 / (-(_e283) + sqrt(max(0f, _e286))));
    } else {
        let _e292 = q_2;
        let _e294 = a_11;
        local_17 = max(0f, (-(_e292) / _e294));
    }
    let _e298 = local_17;
    d_2 = _e298;
    let _e300 = c_1;
    let _e303 = q_2;
    if ((_e300 > 1f) && (_e303 < 0f)) {
        let _e307 = dir;
        let _e308 = angular;
        let _e311 = disc;
        let _e314 = dir;
        let _e317 = a_11;
        local_18 = ((cross(_e307, _e308) - (sqrt(max(0f, _e311)) * _e314)) / vec3(_e317));
    } else {
        let _e320 = eye;
        let _e321 = d_2;
        let _e322 = dir;
        local_18 = (_e320 + (_e321 * _e322));
    }
    let _e326 = local_18;
    p_28 = _e326;
    let _e328 = p_28;
    let _e330 = flatten;
    n_23 = normalize((_e328 * vec3<f32>(1f, _e330, 1f)));
    let _e336 = n_23;
    let _e337 = light;
    mu_11 = dot(_e336, _e337);
    let _e340 = p_28;
    let _e343 = flatten;
    let _e348 = illumination((_e340 * vec3<f32>(1f, (1f / _e343), 1f)));
    solar = _e348;
    let _e350 = p_28;
    let _e352 = uvmap(normalize(_e350));
    uv_13 = _e352;
    let _e357 = hit;
    if _e357 {
        local_19 = 1f;
    } else {
        local_19 = 0f;
    }
    let _e361 = local_19;
    alpha_1 = _e361;
    let _e363 = hit;
    if _e363 {
        {
            let _e364 = air;
            if _e364 {
                let _e365 = rd_4;
                let _e366 = p_28;
                let _e367 = n_23;
                let _e368 = uv_13;
                let _e369 = d_2;
                let _e370 = mu_11;
                let _e371 = solar;
                let _e372 = pixel_6;
                let _e373 = orbitalSurface(_e365, _e366, _e367, _e368, _e369, _e370, _e371, _e372);
                local_20 = _e373;
            } else {
                let _e374 = p_28;
                let _e375 = n_23;
                let _e376 = rd_4;
                let _e378 = mu_11;
                let _e379 = solar;
                let _e380 = uv_13;
                let _e381 = d_2;
                let _e382 = groundColor(_e374, _e375, -(_e376), _e378, _e379, _e380, _e381);
                local_20 = _e382;
            }
            let _e384 = local_20;
            col_1 = _e384;
        }
    }
    let _e385 = air;
    if _e385 {
        {
            let _e388 = solar;
            let _e392 = mu_11;
            sun_4 = (_e388 * smoothstep(-0.23f, 0.23f, _e392));
            let _e396 = skyColor();
            haze = _e396;
            let _e398 = climate;
            if (_e398 == 3i) {
                local_23 = vec3<f32>(0.327f, 0.663f, 1f);
            } else {
                let _e405 = climate;
                if (_e405 == 2i) {
                    local_22 = vec3<f32>(1f, 0.873f, 0.665f);
                } else {
                    let _e412 = climate;
                    if (_e412 == 1i) {
                        local_21 = vec3<f32>(0.704f, 0.709f, 0.936f);
                    } else {
                        local_21 = vec3<f32>(0.196f, 0.526f, 1f);
                    }
                    let _e424 = local_21;
                    local_22 = _e424;
                }
                let _e426 = local_22;
                local_23 = _e426;
            }
            let _e428 = local_23;
            rim_1 = _e428;
            let _e430 = climate;
            let _e433 = climate;
            if ((_e430 == 4i) || (_e433 == 5i)) {
                local_26 = 0.3f;
            } else {
                let _e438 = climate;
                if (_e438 == 1i) {
                    local_25 = 1.38f;
                } else {
                    let _e442 = climate;
                    if (_e442 == 7i) {
                        local_24 = 4.5f;
                    } else {
                        local_24 = 6.4f;
                    }
                    let _e448 = local_24;
                    local_25 = _e448;
                }
                let _e450 = local_25;
                local_26 = _e450;
            }
            let _e452 = local_26;
            limbScale = _e452;
            let _e454 = hit;
            if !(_e454) {
                {
                    let _e457 = limb;
                    let _e458 = ref_1;
                    let _e461 = h_3;
                    level = (max(0f, (_e457 - _e458)) / _e461);
                    let _e465 = limbScale;
                    let _e467 = level;
                    let _e475 = sun_4;
                    let _e482 = level;
                    alpha_1 = (((1f - exp((-(_e465) * exp(-(_e467))))) * (0.3f + (0.7f * _e475))) * (1f - smoothstep(6.6f, 8f, _e482)));
                    let _e486 = haze;
                    let _e487 = rim_1;
                    let _e490 = level;
                    col_1 = mix(_e486, _e487, vec3(smoothstep(0.1f, 2.4f, _e490)));
                    let _e494 = col_1;
                    let _e497 = sun_4;
                    col_1 = (_e494 * (0.08f + (0.96f * _e497)));
                    let _e501 = col_1;
                    let _e509 = mu_11;
                    let _e516 = level;
                    col_1 = (_e501 + ((vec3<f32>(0.73f, 0.172f, 0.028f) * (1f - smoothstep(0.038f, 0.17f, abs((_e509 + 0.027f))))) * exp((-(_e516) * 0.58f))));
                    let _e523 = q_2;
                    if (_e523 > 0f) {
                        let _e526 = alpha_1;
                        let _e529 = skyTop;
                        let _e530 = altitude;
                        alpha_1 = (_e526 * (1f - smoothstep(0f, _e529, _e530)));
                    }
                }
            }
            let _e534 = climate;
            let _e537 = climate;
            if ((_e534 != 4i) && (_e537 != 5i)) {
                {
                    let _e541 = climate;
                    if (_e541 == 1i) {
                        local_29 = 23400f;
                    } else {
                        let _e545 = climate;
                        if (_e545 == 2i) {
                            local_28 = 67100f;
                        } else {
                            let _e549 = climate;
                            if (_e549 == 3i) {
                                local_27 = 84000f;
                            } else {
                                local_27 = 8800f;
                            }
                            let _e555 = local_27;
                            local_28 = _e555;
                        }
                        let _e557 = local_28;
                        local_29 = _e557;
                    }
                    let _e559 = local_29;
                    roof = _e559;
                    let _e562 = roof;
                    let _e563 = radius;
                    shell = (1f + (_e562 / _e563));
                    let _e567 = disc;
                    let _e568 = a_11;
                    let _e569 = shell;
                    let _e570 = shell;
                    gap = (_e567 + (_e568 * ((_e569 * _e570) - 1f)));
                    let _e577 = gap;
                    if (_e577 > 0f) {
                        {
                            let _e580 = altitude;
                            let _e581 = roof;
                            under = (_e580 < _e581);
                            let _e584 = under;
                            if _e584 {
                                local_30 = 1f;
                            } else {
                                local_30 = -1f;
                            }
                            let _e589 = local_30;
                            side = _e589;
                            let _e591 = q_2;
                            let _e593 = side;
                            let _e594 = gap;
                            let _e598 = a_11;
                            t = ((-(_e591) + (_e593 * sqrt(_e594))) / _e598);
                            let _e601 = t;
                            let _e604 = hit;
                            let _e606 = t;
                            let _e607 = d_2;
                            if ((_e601 > 0f) && (!(_e604) || (_e606 < _e607))) {
                                {
                                    let _e611 = c_1;
                                    if (_e611 > 1f) {
                                        let _e614 = dir;
                                        let _e615 = angular;
                                        let _e617 = side;
                                        let _e618 = gap;
                                        let _e621 = dir;
                                        let _e624 = a_11;
                                        local_31 = ((cross(_e614, _e615) + ((_e617 * sqrt(_e618)) * _e621)) / vec3(_e624));
                                    } else {
                                        let _e627 = eye;
                                        let _e628 = t;
                                        let _e629 = dir;
                                        local_31 = (_e627 + (_e628 * _e629));
                                    }
                                    let _e633 = local_31;
                                    cp = _e633;
                                    let _e635 = cp;
                                    cn = normalize(_e635);
                                    let _e639 = climate;
                                    if (_e639 == 3i) {
                                        local_33 = 26000f;
                                    } else {
                                        let _e643 = climate;
                                        if (_e643 == 2i) {
                                            local_32 = 9200f;
                                        } else {
                                            local_32 = 2200f;
                                        }
                                        let _e649 = local_32;
                                        local_33 = _e649;
                                    }
                                    let _e651 = local_33;
                                    let _e652 = altitude;
                                    let _e653 = roof;
                                    transition = smoothstep(0f, _e651, abs((_e652 - _e653)));
                                    let _e658 = cp;
                                    let _e659 = cn;
                                    let _e660 = light;
                                    let _e662 = solar;
                                    let _e663 = transition;
                                    let _e666 = gap;
                                    let _e669 = cn;
                                    let _e670 = rd_4;
                                    let _e671 = t;
                                    let _e672 = pixel_6;
                                    let _e673 = orbitalFootprint(_e669, _e670, _e671, _e672);
                                    let _e674 = orbitalClouds(_e658, dot(_e659, _e660), _e662, (_e663 * smoothstep(0f, 0.0004f, _e666)), _e673);
                                    cover = _e674;
                                    let _e677 = cover;
                                    clearSky = (1f - _e677.w);
                                    let _e680 = alpha_1;
                                    let _e682 = alpha_1;
                                    let _e684 = cover;
                                    combined = (_e680 + ((1f - _e682) * _e684.w));
                                    let _e689 = col_1;
                                    let _e690 = cover;
                                    let _e692 = cover;
                                    let _e695 = combined;
                                    col_1 = mix(_e689, _e690.xyz, vec3((_e692.w / max(0.001f, _e695))));
                                    let _e700 = combined;
                                    alpha_1 = _e700;
                                }
                            }
                        }
                    }
                }
            }
            let _e701 = altitude;
            let _e702 = skyTop;
            if (_e701 < _e702) {
                {
                    let _e704 = eye;
                    zenith = normalize(_e704);
                    let _e707 = zenith;
                    let _e708 = rd_4;
                    lift = dot(_e707, _e708);
                    let _e711 = zenith;
                    let _e712 = light;
                    day_3 = dot(_e711, _e712);
                    let _e718 = day_3;
                    let _e720 = solar;
                    sunHeight = (smoothstep(-0.114f, 0.35f, _e718) * _e720);
                    let _e723 = climate;
                    let _e726 = climate;
                    trace = ((_e723 == 4i) || (_e726 == 5i));
                    let _e731 = trace;
                    if _e731 {
                        local_36 = 0.118f;
                    } else {
                        let _e733 = climate;
                        if (_e733 == 1i) {
                            local_35 = 0.818f;
                        } else {
                            let _e737 = climate;
                            let _e740 = climate;
                            if ((_e737 == 2i) || (_e740 == 3i)) {
                                local_34 = 1f;
                            } else {
                                local_34 = 0.997f;
                            }
                            let _e747 = local_34;
                            local_35 = _e747;
                        }
                        let _e749 = local_35;
                        local_36 = _e749;
                    }
                    let _e751 = local_36;
                    amount_1 = _e751;
                    let _e753 = amount_1;
                    let _e755 = ref_1;
                    let _e757 = h_3;
                    let _e760 = ref_1;
                    let _e762 = h_3;
                    let _e765 = altitude;
                    below = (_e753 * (1f - smoothstep((_e755 - (0.15f * _e757)), (_e760 + (3.51f * _e762)), _e765)));
                    let _e770 = climate;
                    let _e773 = climate;
                    if ((_e770 == 2i) || (_e773 == 3i)) {
                        local_37 = 1f;
                    } else {
                        local_37 = 0f;
                    }
                    let _e780 = local_37;
                    overcast = _e780;
                    let _e783 = lift;
                    horizon = exp((-(max(0f, _e783)) * 3.3f));
                    let _e790 = climate;
                    if (_e790 == 1i) {
                        local_40 = vec3<f32>(0.75f, 0.45f, 0.278f);
                    } else {
                        let _e797 = climate;
                        if (_e797 == 2i) {
                            local_39 = vec3<f32>(0.809f, 0.47f, 0.128f);
                        } else {
                            let _e804 = climate;
                            if (_e804 == 3i) {
                                local_38 = vec3<f32>(0.591f, 0.303f, 0.098f);
                            } else {
                                local_38 = vec3<f32>(0.128f, 0.338f, 0.615f);
                            }
                            let _e816 = local_38;
                            local_39 = _e816;
                        }
                        let _e818 = local_39;
                        local_40 = _e818;
                    }
                    let _e820 = local_40;
                    upColor = _e820;
                    let _e822 = upColor;
                    let _e823 = haze;
                    let _e824 = horizon;
                    lightSky = mix(_e822, _e823, vec3(_e824));
                    let _e828 = rd_4;
                    let _e829 = light;
                    let _e831 = sat(dot(_e828, _e829));
                    halo = pow(_e831, 35f);
                    let _e835 = lightSky;
                    let _e836 = halo;
                    let _e837 = climate;
                    if (_e837 == 1i) {
                        local_41 = vec3<f32>(0.11f, 0.346f, 0.68f);
                    } else {
                        local_41 = vec3<f32>(0.43f, 0.299f, 0.13f);
                    }
                    let _e849 = local_41;
                    let _e853 = overcast;
                    lightSky = (_e835 + ((_e836 * _e849) * (1f - (0.84f * _e853))));
                    let _e858 = lightSky;
                    let _e861 = sunHeight;
                    lightSky = (_e858 * (0.073f + (0.96f * _e861)));
                    let _e865 = climate;
                    if (_e865 == 7i) {
                        {
                            let _e872 = day_3;
                            let _e877 = day_3;
                            dusk = (smoothstep(-0.17f, -0.033f, _e872) * (1f - smoothstep(0.049f, 0.26f, _e877)));
                            let _e882 = lightSky;
                            let _e887 = dusk;
                            let _e889 = horizon;
                            let _e893 = halo;
                            let _e897 = solar;
                            lightSky = (_e882 + ((((vec3<f32>(0.375f, 0.114f, 0.019f) * _e887) * _e889) * (0.28f + (0.72f * _e893))) * _e897));
                            let _e904 = rd_4;
                            let _e905 = shadowSun;
                            let _e908 = sat(dot(_e904, _e905.xyz));
                            glow_1 = (1f / (1f + (15300f * (1f - _e908))));
                            let _e914 = shadowSun;
                            if (_e914.w > 0f) {
                                {
                                    let _e922 = rd_4;
                                    let _e923 = shadowPartner;
                                    let _e925 = sat(dot(_e922, _e923));
                                    other = (1f / (1f + (15300f * (1f - _e925))));
                                    let _e931 = glow_1;
                                    let _e932 = other;
                                    let _e933 = shadowSun;
                                    glow_1 = mix(_e931, _e932, _e933.w);
                                }
                            }
                            let _e936 = lightSky;
                            let _e941 = glow_1;
                            let _e943 = dusk;
                            let _e945 = solar;
                            let _e949 = clearSky;
                            lightSky = (_e936 + ((((vec3<f32>(0.497f, 0.281f, 0.107f) * _e941) * _e943) * _e945) * (0.36f + (0.64f * _e949))));
                        }
                    }
                    let _e956 = skyTop;
                    let _e957 = altitude;
                    let _e961 = overcast;
                    local_42 = ((1f - smoothstep(0f, _e956, _e957)) * (1f - _e961));
                    let _e965 = hit;
                    if !(_e965) {
                        {
                            let _e967 = trace;
                            if _e967 {
                                local_43 = 0.15f;
                            } else {
                                local_43 = 1f;
                            }
                            let _e971 = local_43;
                            thin = _e971;
                            let _e975 = overcast;
                            let _e978 = below;
                            let _e981 = local_42;
                            let _e983 = horizon;
                            let _e986 = sat((((0.89f + (0.1f * _e975)) * _e978) + ((0.15f * _e981) * _e983)));
                            let _e987 = thin;
                            skyMix = (_e986 * _e987);
                            let _e990 = climate;
                            if (_e990 == 7i) {
                                let _e993 = skyMix;
                                let _e996 = clearSky;
                                skyMix = (_e993 * (0.48f + (0.52f * _e996)));
                            }
                            let _e1000 = col_1;
                            let _e1001 = lightSky;
                            let _e1002 = skyMix;
                            col_1 = mix(_e1000, _e1001, vec3(_e1002));
                            let _e1005 = alpha_1;
                            let _e1007 = below;
                            let _e1009 = horizon;
                            let _e1014 = sat((_e1007 * (1f + (_e1009 * 0.54f))));
                            alpha_1 = mix(_e1005, 1f, _e1014);
                            let _e1016 = climate;
                            let _e1019 = clearSky;
                            if ((_e1016 == 7i) && (_e1019 > 0.001f)) {
                                {
                                    let _e1023 = rd_4;
                                    let _e1024 = shadowSun;
                                    let _e1026 = shadowSource;
                                    let _e1028 = pixel_6;
                                    let _e1029 = diskWindow(_e1023, _e1024.xyz, _e1026.xy, _e1028);
                                    disk_1 = _e1029;
                                    let _e1031 = disk_1;
                                    let _e1032 = rd_4;
                                    let _e1033 = shadowPartner;
                                    let _e1034 = shadowSource;
                                    let _e1036 = pixel_6;
                                    let _e1037 = diskWindow(_e1032, _e1033, _e1034.zw, _e1036);
                                    disk_1 = max(_e1031, _e1037);
                                    let _e1039 = disk_1;
                                    if (_e1039 > 0f) {
                                        {
                                            let _e1043 = h_3;
                                            let _e1045 = radius;
                                            k = ((2f * _e1043) / (PI * _e1045));
                                            let _e1050 = altitude;
                                            let _e1053 = h_3;
                                            let _e1056 = lift;
                                            let _e1057 = lift;
                                            let _e1059 = k;
                                            depth = (exp((-(max(0f, _e1050)) / _e1053)) * inverseSqrt(((_e1056 * _e1057) + _e1059)));
                                            let _e1064 = lift;
                                            if (_e1064 < 0f) {
                                                let _e1068 = limb;
                                                let _e1070 = h_3;
                                                let _e1074 = k;
                                                let _e1077 = depth;
                                                depth = (((2f * exp((-(_e1068) / _e1070))) * inverseSqrt(_e1074)) - _e1077);
                                            }
                                            let _e1079 = disk_1;
                                            let _e1080 = clearSky;
                                            let _e1082 = local_42;
                                            let _e1087 = depth;
                                            through = (((_e1079 * _e1080) * _e1082) * exp((-0.047f * max(0f, _e1087))));
                                            let _e1093 = alpha_1;
                                            let _e1095 = through;
                                            alpha_1 = (_e1093 * (1f - _e1095));
                                            let _e1098 = col_1;
                                            let _e1101 = through;
                                            col_1 = (_e1098 / vec3((1f - (0.64f * _e1101))));
                                        }
                                    }
                                }
                            }
                        }
                    } else {
                        {
                            let _e1107 = d_2;
                            let _e1109 = radius;
                            let _e1111 = h_3;
                            let _e1114 = overcast;
                            fog = (1f - exp(((-(_e1107) * _e1109) / (_e1111 * mix(7f, 0.92f, _e1114)))));
                            let _e1121 = col_1;
                            let _e1122 = lightSky;
                            let _e1123 = fog;
                            let _e1124 = below;
                            col_1 = mix(_e1121, _e1122, vec3((_e1123 * _e1124)));
                        }
                    }
                }
            }
        }
    }
    let _e1128 = col_1;
    let _e1129 = exposure;
    col_1 = (_e1128 * _e1129);
    let _e1131 = col_1;
    let _e1132 = pv_fragCoord;
    let _e1134 = hash(_e1132.xy);
    col_1 = (_e1131 + vec3(((_e1134 - 0.5f) / 256f)));
    let _e1141 = col_1;
    let _e1146 = clamp(_e1141, vec3(0f), vec3(1f));
    let _e1147 = alpha_1;
    pv_fragColor = vec4<f32>(_e1146.x, _e1146.y, _e1146.z, _e1147);
    return;
}

fn main_1() {
    let _e149 = pv_uniforms;
    foregroundA = _e149.pv_foregroundA;
    let _e151 = pv_uniforms;
    foregroundB = _e151.pv_foregroundB;
    let _e153 = pv_uniforms;
    tileOrigin = _e153.pv_tileOrigin;
    let _e155 = pv_uniforms;
    tileWeight = _e155.pv_tileWeight;
    let _e157 = pv_uniforms;
    tileBody = _e157.pv_tileBody;
    let _e159 = pv_uniforms;
    eye = _e159.pv_eye;
    let _e161 = pv_uniforms;
    moment = _e161.pv_moment;
    let _e163 = pv_uniforms;
    light = _e163.pv_light;
    let _e165 = pv_uniforms;
    dawnLight = _e165.pv_dawnLight;
    let _e167 = pv_uniforms;
    dawnColor = _e167.pv_dawnColor;
    let _e169 = pv_uniforms;
    axisX = _e169.pv_axisX;
    let _e171 = pv_uniforms;
    axisY = _e171.pv_axisY;
    let _e173 = pv_uniforms;
    axisZ = _e173.pv_axisZ;
    let _e175 = pv_uniforms;
    tint = _e175.pv_tint;
    let _e177 = pv_uniforms;
    time = _e177.pv_time;
    let _e179 = pv_uniforms;
    simTime = _e179.pv_simTime;
    let _e181 = pv_uniforms;
    radius = _e181.pv_radius;
    let _e183 = pv_uniforms;
    flatten = _e183.pv_flatten;
    let _e185 = pv_uniforms;
    c_1 = _e185.pv_c;
    let _e187 = pv_uniforms;
    altitude = _e187.pv_altitude;
    let _e189 = pv_uniforms;
    shadowCount = _e189.pv_shadowCount;
    let _e191 = pv_uniforms;
    shadowSource = _e191.pv_shadowSource;
    let _e193 = pv_uniforms;
    shadowSun = _e193.pv_shadowSun;
    let _e195 = pv_uniforms;
    shadowPartner = _e195.pv_shadowPartner;
    let _e202 = pv_uniforms.pv_casters[0];
    casters[0i] = _e202;
    let _e208 = pv_uniforms.pv_casters[1];
    casters[1i] = _e208;
    let _e214 = pv_uniforms.pv_casters[2];
    casters[2i] = _e214;
    let _e220 = pv_uniforms.pv_casters[3];
    casters[3i] = _e220;
    let _e226 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e226;
    let _e232 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e232;
    let _e238 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e238;
    let _e244 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e244;
    let _e245 = pv_uniforms;
    exposure = _e245.pv_exposure;
    let _e247 = pv_uniforms;
    pressure = _e247.pv_pressure;
    let _e249 = pv_uniforms;
    artificial = _e249.pv_artificial;
    let _e251 = pv_uniforms;
    detail = (_e251.pv_detail != 0u);
    let _e255 = pv_uniforms;
    geology = _e255.pv_geology;
    let _e257 = pv_uniforms;
    coastParams = _e257.pv_coastParams;
    let _e259 = pv_uniforms;
    climate = _e259.pv_climate;
    let _e261 = pv_uniforms;
    cartography = (_e261.pv_cartography != 0u);
    let _e265 = pv_uniforms;
    weatherTime = _e265.pv_weatherTime;
    let _e267 = pv_uniforms;
    airTop = _e267.pv_airTop;
    let _e269 = pv_uniforms;
    externalWeather = _e269.pv_externalWeather;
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
    let _e218 = pv_fragColor;
    return FragmentOutput(_e218);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`dawnLight`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`dawnColor`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:312,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:316,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:324,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:368,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:384,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:448,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:512,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:516,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:520,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:524,stride:4,columns:1,rows:1,kind:`bool`},{name:`geology`,type:`vec4`,count:1,array:!1,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`coastParams`,type:`vec4`,count:1,array:!1,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`climate`,type:`int`,count:1,array:!1,offset:560,stride:4,columns:1,rows:1,kind:`int`},{name:`cartography`,type:`bool`,count:1,array:!1,offset:564,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:568,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:572,stride:4,columns:1,rows:1,kind:`float`},{name:`externalWeather`,type:`vec3`,count:1,array:!1,offset:576,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:592,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:608,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`venusClouds`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};