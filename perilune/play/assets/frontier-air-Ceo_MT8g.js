var e={label:`frontier-air`,vertex:`struct PeriluneUniforms {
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
    pv_frontierType: i32,
    pv_airTop: f32,
    pv_tidePhase: f32,
    pv_tideAxis: vec3<f32>,
    pv_tideForm: vec2<f32>,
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
    pv_frontierType: i32,
    pv_airTop: f32,
    pv_tidePhase: f32,
    pv_tideAxis: vec3<f32>,
    pv_tideForm: vec2<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const body: i32 = 4i;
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
var<private> frontierType: i32;
var<private> airTop: f32;
var<private> tidePhase: f32;
var<private> tideAxis: vec3<f32>;
var<private> tideForm: vec2<f32>;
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
var<private> vRay_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> sunlit: f32;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e149 = value_1;
    let _e150 = dpdy(_e149);
    return -(_e150);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e149 = value_3;
    let _e150 = dpdy(_e149);
    return -(_e150);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e149 = value_5;
    let _e150 = dpdy(_e149);
    return -(_e150);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e149 = value_7;
    let _e150 = dpdy(_e149);
    return -(_e150);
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
    let _e156 = r_1;
    let _e157 = r_1;
    let _e159 = along_1;
    let _e160 = along_1;
    closest = sqrt(max(0f, ((_e156 * _e157) - (_e159 * _e160))));
    let _e168 = along_1;
    q = (abs(_e168) * 20.2202f);
    let _e173 = along_1;
    if (_e173 >= 0f) {
        {
            let _e176 = unit;
            let _e178 = r_1;
            let _e183 = invH;
            let _e188 = q;
            let _e191 = q;
            let _e194 = q;
            let _e203 = along_1;
            let _e204 = along_1;
            let _e206 = r_1;
            let _e207 = r_1;
            return (((_e176 * exp((-(max(0f, (_e178 - 1f))) * _e183))) / (1f + (_e188 * (1.12838f + ((0.64f * _e191) / (1f + _e194)))))) * sqrt(max(0f, (1f - ((_e203 * _e204) / (_e206 * _e207))))));
        }
    }
    let _e214 = closest;
    if (_e214 > 1.015f) {
        return 0f;
    }
    let _e219 = q;
    let _e222 = q;
    let _e224 = q;
    incoming = tanh(min(10f, (_e219 * (1.12838f + ((0.086f * _e222) * _e224)))));
    let _e231 = unit;
    let _e233 = incoming;
    let _e237 = closest;
    let _e242 = invH;
    return ((_e231 * (1f + _e233)) * exp((-(max(0f, (_e237 - 1f))) * _e242)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e151 = lamp_1;
    let _e155 = ray_1;
    let _e156 = lamp_1;
    let _e162 = ray_1;
    let _e163 = lamp_1;
    let _e167 = lamp_1;
    return (((_e151.w > 0f) && (dot(_e155, _e156.xyz) > 0f)) && (length(cross(_e162, _e163.xyz)) < _e167.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e149 = ray_3;
    let _e150 = foregroundA;
    let _e151 = eclipsed(_e149, _e150);
    let _e152 = ray_3;
    let _e153 = foregroundB;
    let _e154 = eclipsed(_e152, _e153);
    if (_e151 || _e154) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e152 = a_1;
    return clamp(_e152, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e152 = a_3;
    let _e153 = a_3;
    return (_e152 * _e153);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e152 = x_1;
    x_1 = clamp(_e152, -1f, 1f);
    let _e157 = x_1;
    let _e159 = x_1;
    let _e162 = x_1;
    let _e163 = x_1;
    return (acos(_e157) - (_e159 * sqrt(max(0f, (1f - (_e162 * _e163))))));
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
    let _e156 = d_1;
    let _e157 = r_3;
    let _e158 = s_1;
    if (_e156 >= (_e157 + _e158)) {
        return 1f;
    }
    let _e162 = d_1;
    let _e163 = r_3;
    let _e164 = s_1;
    if (_e162 <= abs((_e163 - _e164))) {
        let _e168 = r_3;
        let _e169 = s_1;
        if (_e168 >= _e169) {
            local = 0f;
        } else {
            let _e173 = r_3;
            let _e174 = s_1;
            let _e176 = sq((_e173 / _e174));
            local = (1f - _e176);
        }
        let _e179 = local;
        return _e179;
    }
    let _e180 = d_1;
    let _e181 = d_1;
    let _e183 = r_3;
    let _e184 = s_1;
    let _e186 = r_3;
    let _e187 = s_1;
    let _e192 = d_1;
    x_2 = (((_e180 * _e181) + ((_e183 - _e184) * (_e186 + _e187))) / (2f * _e192));
    let _e197 = x_2;
    let _e198 = r_3;
    let _e200 = capArea((_e197 / _e198));
    let _e201 = r_3;
    let _e202 = s_1;
    let _e204 = sq((_e201 / _e202));
    let _e206 = d_1;
    let _e207 = x_2;
    let _e209 = s_1;
    let _e211 = capArea(((_e206 - _e207) / _e209));
    let _e215 = sat((1f - (((_e200 * _e204) + _e211) / PI)));
    return _e215;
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
    let _e152 = shadowCount;
    if (_e152 == 0i) {
        return 1f;
    }
    loop {
        let _e162 = i;
        if !((_e162 < 4i)) {
            break;
        }
        {
            let _e169 = i;
            let _e170 = shadowCount;
            if (_e169 >= _e170) {
                break;
            }
            let _e172 = i;
            let _e174 = shadowStretch[_e172];
            companion = (_e174.w > 0f);
            let _e179 = companion;
            if _e179 {
                let _e180 = shadowSource;
                local_1 = _e180.zw;
            } else {
                let _e182 = shadowSource;
                local_1 = _e182.xy;
            }
            let _e185 = local_1;
            size = _e185;
            let _e187 = companion;
            if _e187 {
                let _e188 = shadowPartner;
                local_2 = _e188;
            } else {
                let _e189 = shadowSun;
                local_2 = _e189.xyz;
            }
            let _e192 = local_2;
            let _e193 = size;
            let _e195 = point_1;
            ray_4 = (_e192 - (_e193.y * _e195));
            let _e199 = size;
            let _e201 = ray_4;
            let _e202 = ray_4;
            width = (_e199.x * inverseSqrt(dot(_e201, _e202)));
            let _e207 = i;
            let _e209 = casters[_e207];
            let _e211 = point_1;
            offset = (_e209.xyz - _e211);
            let _e214 = i;
            let _e216 = shadowStretch[_e214];
            stretch = _e216.xyz;
            let _e219 = offset;
            let _e220 = stretch;
            let _e221 = stretch;
            let _e222 = offset;
            offset = (_e219 + (_e220 * dot(_e221, _e222)));
            let _e226 = ray_4;
            let _e227 = stretch;
            let _e228 = stretch;
            let _e229 = ray_4;
            ray_4 = normalize((_e226 + (_e227 * dot(_e228, _e229))));
            let _e234 = offset;
            let _e235 = ray_4;
            z = dot(_e234, _e235);
            let _e238 = z;
            if (_e238 > 0f) {
                {
                    let _e241 = offset;
                    let _e242 = z;
                    let _e243 = ray_4;
                    let _e247 = i;
                    let _e249 = casters[_e247];
                    let _e252 = z;
                    let _e253 = width;
                    let _e256 = transmitted(length((_e241 - (_e242 * _e243))), _e249.w, max(0.0000001f, (_e252 * _e253)));
                    disk = _e256;
                    let _e258 = companion;
                    if _e258 {
                        let _e259 = secondary;
                        let _e260 = disk;
                        secondary = min(_e259, _e260);
                    } else {
                        let _e262 = visible;
                        let _e263 = disk;
                        visible = min(_e262, _e263);
                    }
                }
            }
        }
        continuing {
            let _e166 = i;
            i = (_e166 + 1i);
        }
    }
    let _e265 = visible;
    let _e266 = secondary;
    let _e267 = shadowSun;
    return mix(_e265, _e266, _e267.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e152 = p_1;
    p3_ = fract((vec3<f32>(_e152.xyx) * 0.1031f));
    let _e159 = p3_;
    let _e160 = p3_;
    let _e161 = p3_;
    p3_ = (_e159 + vec3(dot(_e160, (_e161.yzx + vec3(33.33f)))));
    let _e169 = p3_;
    let _e171 = p3_;
    let _e174 = p3_;
    return fract(((_e169.x + _e171.y) * _e174.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e152 = n_1;
    let _e154 = n_1;
    let _e162 = n_1;
    return vec2<f32>(((atan2(_e152.z, _e154.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e162.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e152 = v_1;
    let _e153 = axisX;
    let _e155 = v_1;
    let _e156 = axisY;
    let _e158 = v_1;
    let _e159 = axisZ;
    return vec3<f32>(dot(_e152, _e153), dot(_e155, _e156), dot(_e158, _e159));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e152 = uv_1;
    let _e154 = uv_1;
    return vec2<f32>(_e152.x, clamp(_e154.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e154 = uv_3;
    let _e155 = dpdx(_e154);
    a_4 = _e155;
    let _e157 = uv_3;
    let _e158 = pv_dFdy_1(_e157);
    b = _e158;
    let _e160 = a_4;
    if (abs(_e160.x) > 0.5f) {
        let _e166 = a_4;
        let _e168 = a_4;
        a_4.x = (_e166.x - sign(_e168.x));
    }
    let _e172 = b;
    if (abs(_e172.x) > 0.5f) {
        let _e178 = b;
        let _e180 = b;
        b.x = (_e178.x - sign(_e180.x));
    }
    let _e184 = uv_3;
    let _e185 = coord(_e184);
    let _e186 = a_4;
    let _e187 = b;
    let _e188 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e185, _e186, _e187);
    return _e188;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e156 = uv_5;
    let _e157 = readMap(pv_map_texture_1, pv_map_sampler_1, _e156);
    return _e157;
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
    let _e154 = p_3;
    let _e158 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e154 / vec2(256f)));
    return _e158.x;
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
    let _e165 = scale_3;
    let _e166 = gradient_5;
    let _e167 = noisePixels(_e165, _e166);
    pixels_2 = _e167;
    let _e170 = p_5;
    let _e171 = pixels_2;
    let _e172 = noise(_e170, _e171);
    n_2 = (0.5f * _e172);
    let _e175 = r_4;
    let _e176 = p_5;
    p_5 = (_e175 * _e176);
    let _e178 = pixels_2;
    pixels_2 = (_e178 * 2.09f);
    let _e181 = n_2;
    let _e183 = p_5;
    let _e184 = pixels_2;
    let _e185 = noise(_e183, _e184);
    n_2 = (_e181 + (0.25f * _e185));
    let _e188 = r_4;
    let _e189 = p_5;
    p_5 = (_e188 * _e189);
    let _e191 = pixels_2;
    pixels_2 = (_e191 * 2.09f);
    let _e194 = n_2;
    let _e196 = p_5;
    let _e197 = pixels_2;
    let _e198 = noise(_e196, _e197);
    n_2 = (_e194 + (0.14f * _e198));
    let _e201 = r_4;
    let _e202 = p_5;
    p_5 = (_e201 * _e202);
    let _e204 = pixels_2;
    pixels_2 = (_e204 * 2.09f);
    let _e207 = n_2;
    let _e209 = p_5;
    let _e210 = pixels_2;
    let _e211 = noise(_e209, _e210);
    n_2 = (_e207 + (0.075f * _e211));
    let _e214 = n_2;
    let _e216 = r_4;
    let _e217 = p_5;
    let _e219 = pixels_2;
    let _e222 = noise((_e216 * _e217), (_e219 * 2.09f));
    return (_e214 + (0.035f * _e222));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e152 = p_7;
    let _e160 = fbm(_e152, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e160;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e152 = p_9;
    f = fract(_e152);
    let _e155 = p_9;
    i_1 = floor(_e155);
    let _e158 = f;
    let _e159 = f;
    let _e163 = f;
    f = ((_e158 * _e159) * (vec3(3f) - (2f * _e163)));
    let _e168 = i_1;
    let _e170 = f;
    let _e176 = i_1;
    a_5 = ((_e168.xy + _e170.xy) + (vec2<f32>(37f, 17f) * _e176.z));
    let _e181 = a_5;
    let _e189 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e181 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e191 = a_5;
    let _e200 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e191 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e202 = f;
    return mix(_e189.x, _e200.x, _e202.z);
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e153 = a_7;
    c = cos(_e153);
    let _e156 = a_7;
    s_2 = sin(_e156);
    let _e159 = c;
    let _e160 = s_2;
    let _e161 = s_2;
    let _e163 = c;
    return mat2x2<f32>(vec2<f32>(_e159, _e160), vec2<f32>(-(_e161), _e163));
}

fn stormOffset(uv_6: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_7: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_7 = uv_6;
    center_1 = center;
    axes_1 = axes;
    let _e157 = uv_7;
    let _e158 = center_1;
    p_10 = (_e157 - _e158);
    let _e162 = p_10;
    let _e164 = p_10;
    p_10.x = (_e162.x - round(_e164.x));
    let _e168 = p_10;
    let _e169 = axes_1;
    return (_e168 / _e169);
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
    let _e159 = uv_9;
    let _e160 = origin_1;
    let _e161 = axes_3;
    let _e162 = stormOffset(_e159, _e160, _e161);
    p_11 = _e162;
    let _e164 = p_11;
    r_5 = length(_e164);
    let _e167 = phase_1;
    let _e168 = turn(_e167);
    let _e169 = p_11;
    core = (_e168 * _e169);
    let _e172 = phase_1;
    let _e176 = phase_1;
    let _e179 = r_5;
    let _e187 = turn(((sin(_e172) * 0.31f) + (sin(((_e176 * 2f) + (_e179 * 7f))) * 0.076f)));
    let _e188 = p_11;
    rim = (_e187 * _e188);
    let _e191 = rim;
    let _e192 = core;
    let _e196 = r_5;
    diff = mix(_e191, _e192, vec2((1f - smoothstep(0.46f, 1.03f, _e196))));
    let _e202 = uv_9;
    let _e203 = diff;
    let _e204 = p_11;
    let _e206 = axes_3;
    let _e211 = r_5;
    let _e212 = r_5;
    return (_e202 + (((_e203 - _e204) * _e206) * (1f - smoothstep(0.24f, 1.15f, (_e211 * _e212)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e154 = t_1;
    a_8 = (fract((_e154 + 0.5f)) - 0.5f);
    let _e163 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e163));
    let _e166 = a_8;
    let _e167 = t_1;
    return vec2<f32>(_e166, (fract(_e167) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e156 = u_1;
    let _e162 = u_1;
    return vec2<f32>(cos((6.2831855f * _e156)), sin((6.2831855f * _e162)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e153 = lat_1;
    x_3 = abs(_e153);
    let _e159 = lat_1;
    west = (-9f - (5f * cos((_e159 * 13f))));
    let _e167 = x_3;
    let _e172 = sq(((_e167 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e172)));
    let _e179 = x_3;
    let _e184 = sq(((_e179 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e184)));
    let _e189 = west;
    let _e190 = east;
    let _e192 = polar;
    return ((_e189 + _e190) + _e192);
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
    let _e155 = uv_11;
    phi = (PI * (_e155.y - 0.5f));
    let _e161 = weatherTime;
    t_2 = (_e161 / dayLength);
    let _e165 = phi;
    cosLat = max(0.22f, cos(_e165));
    let _e169 = phi;
    let _e170 = earthJet(_e169);
    zonal = _e170;
    let _e172 = uv_11;
    let _e174 = parallelCircle(_e172.x);
    unit_1 = _e174;
    let _e176 = unit_1;
    let _e179 = phi;
    let _e182 = t_2;
    let _e188 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e176 * 0.024f) + vec2<f32>((_e179 * 0.093f), (_e182 * 0.002f))), 0f);
    eddy = (_e188.yz - vec2(0.5f));
    let _e194 = phi;
    let _e197 = unit_1;
    let _e202 = t_2;
    wave = sin((((_e194 * 16f) + (_e197.y * 4f)) + (_e202 * 0.81f)));
    let _e208 = zonal;
    let _e209 = eddy;
    let _e216 = cosLat;
    let _e219 = wave;
    let _e221 = eddy;
    wind = vec2<f32>((((_e208 + (_e209.x * 12f)) * 0.002156f) / _e216), (((0.57f * _e219) + _e221.y) * 0.019f));
    let _e228 = uv_11;
    let _e229 = wind;
    let _e230 = age_1;
    q_1 = (_e228 - (_e229 * _e230));
    let _e234 = q_1;
    let _e236 = t_2;
    let _e239 = phi;
    let _e246 = t_2;
    let _e249 = unit_1;
    q_1 = (_e234 + vec2<f32>((0.00067f * cos(((_e236 * 5.2f) + (_e239 * 14f)))), (0.0012f * sin(((_e246 * 4.6f) + (_e249.x * 13f))))));
    let _e258 = q_1;
    let _e265 = t_2;
    let _e269 = vortex(_e258, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e265) * 1.94f));
    q_1 = _e269;
    let _e270 = q_1;
    let _e277 = t_2;
    let _e281 = vortex(_e270, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e277) * 2.83f));
    q_1 = _e281;
    let _e282 = q_1;
    let _e289 = t_2;
    let _e292 = vortex(_e282, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e289 * 2.22f));
    q_1 = _e292;
    let _e293 = q_1;
    return _e293;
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
    let _e155 = uv_13;
    phi_1 = (PI * (_e155.y - 0.5f));
    let _e161 = uv_13;
    let _e163 = parallelCircle(_e161.x);
    unit_2 = _e163;
    let _e166 = phi_1;
    let _e169 = unit_2;
    let _e174 = unit_2;
    let _e178 = weatherTime;
    wave_1 = sin(((((21f * _e166) + (3.3f * _e169.y)) + (7.7f * _e174.x)) + (_e178 * 0.000035f)));
    let _e184 = phi_1;
    let _e185 = earthJet(_e184);
    jet = _e185;
    let _e187 = jet;
    let _e197 = jet;
    jump = ((clamp((_e187 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e197));
    let _e201 = uv_13;
    let _e202 = jet;
    let _e203 = jump;
    let _e208 = phi_1;
    let _e213 = wave_1;
    let _e216 = age_3;
    let _e220 = wave_1;
    return ((_e201 - (vec2<f32>((((_e202 + _e203) * 0.002156f) / max(0.24f, cos(_e208))), (0.009f * _e213)) * _e216)) + vec2<f32>((0.0038f * _e220), 0.0015f));
}

fn cycloneOffset(uv_14: vec2<f32>) -> vec3<f32> {
    var uv_15: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_15 = uv_14;
    let _e155 = uv_15;
    let _e159 = uv_15;
    let _e164 = uv_15;
    let _e169 = uv_15;
    if ((((_e155.x > 0.62f) && (_e159.x < 0.717f)) && (_e164.y > 0.54f)) && (_e169.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e177 = uv_15;
        let _e181 = uv_15;
        let _e186 = uv_15;
        let _e191 = uv_15;
        if ((((_e177.x > 0.31f) && (_e181.x < 0.391f)) && (_e186.y > 0.551f)) && (_e191.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e199 = uv_15;
            let _e203 = uv_15;
            let _e208 = uv_15;
            let _e213 = uv_15;
            if ((((_e199.x > 0.834f) && (_e203.x < 0.952f)) && (_e208.y > 0.532f)) && (_e213.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e221 = uv_15;
                let _e225 = uv_15;
                let _e230 = uv_15;
                let _e235 = uv_15;
                if ((((_e221.x > 0.68f) && (_e225.x < 0.78f)) && (_e230.y > 0.361f)) && (_e235.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e245 = weatherTime;
    t_3 = (_e245 / dayLength);
    let _e251 = t_3;
    let _e257 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e251))), (0.0032f * sin((1.58f * _e257))));
    let _e264 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e264.y - 0.5f)))), 20015f) / vec2(438f));
    let _e277 = uv_15;
    let _e278 = origin_2;
    let _e280 = movement;
    let _e282 = scale_4;
    let _e283 = (((_e277 - _e278) - _e280) * _e282);
    let _e284 = origin_2;
    if (_e284.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e292 = local_3;
    return vec3<f32>(_e283.x, _e283.y, _e292);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e156 = p_13;
    let _e164 = mip_1;
    let _e165 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e156 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e164);
    return (_e165.xy - vec2(0.5f));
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
    var density: f32;
    var cloud: f32;
    var eye: f32;
    var weight: f32;
    var shade: f32;

    local_5 = local_4;
    footprintKm_1 = footprintKm;
    let _e156 = local_5;
    let _e158 = local_5;
    let _e160 = local_5;
    u_2 = vec2<f32>(_e156.x, (_e158.y * _e160.z));
    let _e165 = u_2;
    r_6 = length(_e165);
    let _e168 = r_6;
    if (_e168 > 1.16f) {
        return vec4(0f);
    }
    let _e173 = weatherTime;
    t_4 = (_e173 / dayLength);
    let _e176 = u_2;
    let _e178 = u_2;
    theta = atan2(_e176.y, (_e178.x + 0.0000001f));
    let _e186 = t_4;
    let _e189 = r_6;
    let _e195 = turn(((-5.4f * _e186) + (1.61f * log((_e189 + 0.056f)))));
    let _e196 = u_2;
    a_9 = (_e195 * _e196);
    let _e200 = t_4;
    let _e205 = weatherAge((_e200 / 0.016f), (&mixing));
    age_4 = (_e205 * 0.016f);
    let _e211 = r_6;
    let _e212 = r_6;
    spin = (73f / (1f + ((_e211 * _e212) * 69f)));
    let _e219 = age_4;
    let _e222 = spin;
    let _e224 = turn((-(_e219.x) * _e222));
    let _e225 = a_9;
    b_1 = (_e224 * _e225);
    let _e228 = age_4;
    let _e231 = spin;
    let _e233 = turn((-(_e228.y) * _e231));
    let _e234 = a_9;
    c_1 = (_e233 * _e234);
    let _e239 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e239) * 0.027f)));
    let _e246 = a_9;
    let _e249 = mip_2;
    let _e250 = cycloneTexture((_e246 * 6.4f), _e249);
    outer = _e250;
    let _e254 = t_4;
    let _e256 = turn((-3.9f * _e254));
    let _e257 = u_2;
    let _e261 = mip_2;
    let _e262 = cycloneTexture(((_e256 * _e257) * 9f), _e261);
    squall = _e262;
    let _e265 = b_1;
    let _e268 = outer;
    let _e271 = mip_2;
    let _e272 = cycloneTexture(((17f * _e265) + (0.91f * _e268)), _e271);
    let _e274 = c_1;
    let _e277 = outer;
    let _e280 = mip_2;
    let _e281 = cycloneTexture(((17f * _e274) + (0.91f * _e277)), _e280);
    let _e282 = mixing;
    tower = mix(_e272, _e281, vec2(_e282));
    let _e286 = b_1;
    let _e289 = tower;
    let _e293 = mip_2;
    let _e294 = cycloneTexture(((_e286 * 53f) + (_e289 * 2f)), _e293);
    let _e295 = c_1;
    let _e298 = tower;
    let _e302 = mip_2;
    let _e303 = cycloneTexture(((_e295 * 53f) + (_e298 * 2f)), _e302);
    let _e304 = mixing;
    lobe = mix(_e294, _e303, vec2(_e304));
    let _e309 = a_9;
    let _e312 = lobe;
    let _e316 = tower;
    let _e319 = mip_2;
    let _e322 = cycloneTexture((((142f * _e309) + (2.6f * _e312)) + (2.1f * _e316)), (_e319 + 0.07f));
    fine = _e322;
    let _e326 = footprintKm_1;
    if (_e326 < 6f) {
        {
            let _e330 = a_9;
            let _e333 = lobe;
            let _e337 = fine;
            let _e341 = footprintKm_1;
            let _e349 = cycloneTexture((((461f * _e330) + (1.79f * _e333)) + (1.35f * _e337)), clamp(log2((max(0.001f, _e341) * 0.89f)), 0f, 3f));
            cu = _e349;
            let _e351 = cu;
            let _e355 = cu;
            let _e363 = footprintKm_1;
            curl = (((_e351.x * 0.29f) + (_e355.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e363)));
            let _e367 = footprintKm_1;
            if (_e367 < 1.6f) {
                {
                    let _e371 = cu;
                    let _e374 = fine;
                    detailOffset = ((1.63f * _e371) + (1.17f * _e374));
                    let _e379 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e379) * 1.72f)), 0f, 2f);
                    let _e389 = b_1;
                    let _e391 = detailOffset;
                    let _e393 = tuftMip;
                    let _e394 = cycloneTexture(((1216f * _e389) + _e391), _e393);
                    let _e396 = c_1;
                    let _e398 = detailOffset;
                    let _e400 = tuftMip;
                    let _e401 = cycloneTexture(((1216f * _e396) + _e398), _e400);
                    let _e402 = mixing;
                    tuft = mix(_e394, _e401, vec2(_e402));
                    let _e406 = curl;
                    let _e407 = tuft;
                    let _e414 = footprintKm_1;
                    curl = (_e406 + ((_e407.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e414))));
                }
            }
        }
    }
    let _e420 = outer;
    let _e424 = tower;
    let _e429 = lobe;
    let _e434 = fine;
    billow = ((((0.54f * _e420.x) + (0.42f * _e424.y)) + (0.29f * _e429.x)) + (0.17f * _e434.x));
    let _e440 = tower;
    let _e444 = lobe;
    let _e449 = fine;
    cell = (((0.43f * _e440.x) + (0.43f * _e444.y)) + (0.28f * _e449.y));
    let _e454 = r_6;
    let _e457 = outer;
    let _e462 = tower;
    let _e467 = squall;
    let _e473 = lobe;
    stormRadius = ((_e454 * (((1f + (0.14f * _e457.y)) + (0.13f * _e462.x)) + (0.23f * _e467.x))) + (0.014f * _e473.x));
    let _e478 = theta;
    let _e480 = t_4;
    let _e484 = r_6;
    let _e491 = outer;
    let _e496 = tower;
    phase_2 = ((((_e478 - (5.4f * _e480)) + (1.91f * log((_e484 + 0.054f)))) + (0.69f * _e491.x)) + (0.25f * _e496.x));
    let _e502 = phase_2;
    let _e510 = phase_2;
    let _e513 = r_6;
    let _e521 = phase_2;
    bands = (((0.52f * sin(((_e502 * 3f) + 1.48f))) + (0.28f * sin(((_e510 * 5f) + (_e513 * 7f))))) + (0.18f * sin(((_e521 * 7f) + 0.4f))));
    let _e530 = bands;
    let _e533 = billow;
    let _e537 = squall;
    spiral = (((_e530 * 0.154f) + (_e533 * 0.63f)) + (_e537.y * 0.16f));
    let _e543 = stormRadius;
    let _e548 = sq(((_e543 - 0.084f) / 0.047f));
    eyewall = exp(-(_e548));
    let _e555 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e555)) * 0.53f);
    let _e562 = central;
    let _e564 = spiral;
    let _e567 = eyewall;
    let _e571 = curl;
    density = ((((0.31f + _e562) + _e564) + (0.39f * _e567)) + (0.39f * _e571));
    let _e577 = density;
    let _e579 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e577 - (0.21f * _e579)));
    let _e586 = stormRadius;
    let _e589 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e586 + (0.21f * min(0.32f, (_e589 / cycloneKm)))));
    let _e599 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e599));
    let _e605 = cell;
    let _e609 = billow;
    let _e613 = eyewall;
    let _e617 = spiral;
    let _e620 = curl;
    let _e623 = squall;
    shade = ((((((0.37f + (0.47f * _e605)) + (0.29f * _e609)) + (0.075f * _e613)) + (0.11f * _e617)) + _e620) + (0.21f * _e623.x));
    let _e628 = weight;
    let _e629 = cloud;
    let _e630 = eye;
    let _e632 = shade;
    let _e633 = sat(_e632);
    let _e634 = eyewall;
    let _e635 = eye;
    return vec4<f32>(_e628, (_e629 * _e630), _e633, (_e634 * _e635));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e154 = lat_3;
    a_10 = abs(_e154);
    let _e157 = giantType;
    if (_e157 == 0i) {
        {
            let _e161 = a_10;
            let _e164 = sq((_e161 / 0.164f));
            let _e169 = a_10;
            let _e174 = sq(((_e169 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e164))) + (48f * exp(-(_e174))));
            let _e182 = a_10;
            let _e187 = sq(((_e182 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e187)));
            let _e193 = a_10;
            let _e201 = lat_3;
            temperate = ((58f * sin(((_e193 * 35f) - 1.4f))) + (27f * sin(((_e201 * 63f) + 0.5f))));
            let _e210 = direct;
            let _e211 = west_1;
            let _e213 = temperate;
            let _e216 = a_10;
            return ((_e210 + _e211) + (_e213 * smoothstep(0.25f, 0.55f, _e216)));
        }
    }
    let _e220 = giantType;
    if (_e220 == 1i) {
        let _e224 = a_10;
        let _e227 = sq((_e224 / 0.31f));
        let _e232 = lat_3;
        let _e239 = lat_3;
        return (((408f * exp(-(_e227))) + (73f * cos((_e232 * 26f)))) + (34f * sin((_e239 * 55f))));
    }
    let _e245 = giantType;
    if (_e245 == 2i) {
        let _e253 = a_10;
        let _e259 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e253))) + (21f * sin((18f * _e259))));
    }
    let _e264 = giantType;
    if (_e264 == 3i) {
        let _e272 = a_10;
        let _e278 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e272))) + (81f * sin((14f * _e278))));
    }
    let _e283 = giantType;
    if (_e283 == 4i) {
        let _e287 = a_10;
        let _e290 = sq((_e287 / 0.61f));
        let _e296 = lat_3;
        return ((2850f * exp(-(_e290))) + (361f * cos((11f * _e296))));
    }
    let _e301 = giantType;
    if (_e301 == 10i) {
        let _e305 = a_10;
        let _e308 = sq((_e305 / 0.68f));
        let _e314 = lat_3;
        return ((2070f * exp(-(_e308))) + (344f * cos((17f * _e314))));
    }
    let _e319 = giantType;
    if (_e319 == 11i) {
        let _e323 = a_10;
        let _e326 = sq((_e323 / 0.31f));
        let _e331 = lat_3;
        let _e338 = lat_3;
        return (((253f * exp(-(_e326))) + (83f * sin((_e331 * 26f)))) + (51f * cos((_e338 * 43f))));
    }
    let _e344 = giantType;
    if (_e344 == 9i) {
        let _e348 = lat_3;
        let _e356 = lat_3;
        let _e364 = lat_3;
        return (((92f * cos(((_e348 * 24f) + 0.57f))) + (57f * sin((_e356 * 53f)))) + (37f * cos((11f * _e364))));
    }
    let _e369 = giantType;
    k = (f32(_e369) - 4f);
    let _e375 = lat_3;
    let _e377 = k;
    let _e380 = k;
    let _e387 = lat_3;
    let _e389 = k;
    let _e398 = a_10;
    let _e401 = sq((_e398 / 0.26f));
    return (((248f * cos(((_e375 * (9f + _e377)) + (_e380 * 0.35f)))) + (87f * sin((_e387 * (24f + (_e389 * 3f)))))) + (147f * exp(-(_e401))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    let _e153 = giantType;
    if (_e153 == 0i) {
        local_11 = 2.45f;
    } else {
        let _e157 = giantType;
        if (_e157 == 1i) {
            local_10 = 0.94f;
        } else {
            let _e161 = giantType;
            if (_e161 == 2i) {
                local_9 = 0.71f;
            } else {
                let _e165 = giantType;
                if (_e165 == 3i) {
                    local_8 = 0.48f;
                } else {
                    let _e169 = giantType;
                    let _e172 = giantType;
                    if ((_e169 == 4i) || (_e172 == 10i)) {
                        local_7 = 0.37f;
                    } else {
                        let _e177 = giantType;
                        if (_e177 == 9i) {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e183 = local_6;
                        local_7 = _e183;
                    }
                    let _e185 = local_7;
                    local_8 = _e185;
                }
                let _e187 = local_8;
                local_9 = _e187;
            }
            let _e189 = local_9;
            local_10 = _e189;
        }
        let _e191 = local_10;
        local_11 = _e191;
    }
    let _e193 = local_11;
    days = _e193;
    let _e195 = weatherTime;
    let _e196 = days;
    let _e201 = weatherAge((_e195 / (dayLength * _e196)), w_1);
    let _e202 = days;
    return (_e201 * _e202);
}

fn belt(uv_16: vec2<f32>, age_5: f32) -> vec2<f32> {
    var uv_17: vec2<f32>;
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

    uv_17 = uv_16;
    age_6 = age_5;
    let _e156 = weatherTime;
    f_1 = (_e156 / dayLength);
    let _e159 = uv_17;
    lat_4 = ((_e159.y - 0.5f) * PI);
    let _e166 = lat_4;
    c_2 = max(0.29f, cos(_e166));
    let _e173 = uv_17;
    lon = (6.2831855f * _e173.x);
    let _e177 = lat_4;
    let _e178 = giantWind(_e177);
    u_3 = _e178;
    let _e180 = giantType;
    if (_e180 == 1i) {
        local_17 = 77f;
    } else {
        let _e184 = giantType;
        if (_e184 == 2i) {
            local_16 = -51f;
        } else {
            let _e189 = giantType;
            if (_e189 == 3i) {
                local_15 = -153f;
            } else {
                let _e194 = giantType;
                let _e197 = giantType;
                if ((_e194 == 4i) || (_e197 == 10i)) {
                    local_14 = 1070f;
                } else {
                    let _e202 = giantType;
                    if (_e202 == 9i) {
                        local_13 = 0f;
                    } else {
                        let _e206 = giantType;
                        if (_e206 > 4i) {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e212 = local_12;
                        local_13 = _e212;
                    }
                    let _e214 = local_13;
                    local_14 = _e214;
                }
                let _e216 = local_14;
                local_15 = _e216;
            }
            let _e218 = local_15;
            local_16 = _e218;
        }
        let _e220 = local_16;
        local_17 = _e220;
    }
    let _e222 = local_17;
    current = _e222;
    let _e227 = radius;
    turns = (dayLength / (6.2831855f * _e227));
    let _e231 = uv_17;
    let _e233 = parallelCircle(_e231.x);
    let _e236 = lat_4;
    let _e239 = f_1;
    let _e245 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e233 * 0.016f) + vec2<f32>((_e236 * 0.1f), (_e239 * 0.003f))), 0f);
    curl_1 = (_e245.xy - vec2(0.5f));
    let _e251 = u_3;
    let _e252 = c_2;
    let _e254 = current;
    let _e256 = curl_1;
    let _e261 = turns;
    let _e264 = curl_1;
    let _e267 = lon;
    let _e270 = lat_4;
    let _e274 = f_1;
    vel = vec2<f32>(((((_e251 / _e252) - _e254) + (_e256.x * 16f)) * _e261), (0.0024f * (_e264.y + (0.36f * sin((((_e267 * 8f) + (_e270 * 38f)) - (_e274 * 2f)))))));
    let _e284 = uv_17;
    let _e285 = vel;
    let _e286 = age_6;
    let _e289 = current;
    let _e290 = f_1;
    let _e292 = turns;
    q_2 = ((_e284 - (_e285 * _e286)) - vec2<f32>(fract(((_e289 * _e290) * _e292)), 0f));
    let _e299 = giantType;
    if (_e299 == 0i) {
        {
            let _e302 = uv_17;
            let _e309 = stormOffset(_e302, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e309;
            let _e311 = q_2;
            let _e312 = uv_17;
            let _e316 = a_11;
            q_2 = mix(_e311, _e312, vec2((1f - smoothstep(0.87f, 2.14f, length(_e316)))));
            let _e322 = q_2;
            let _e329 = f_1;
            let _e333 = vortex(_e322, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e329) * 1.82f));
            q_2 = _e333;
            let _e334 = q_2;
            let _e341 = f_1;
            let _e345 = vortex(_e334, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e341) * 1.71f));
            q_2 = _e345;
        }
    }
    let _e346 = giantType;
    if (_e346 == 9i) {
        {
            let _e349 = q_2;
            let _e356 = age_6;
            let _e360 = vortex(_e349, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e356) * 1.72f));
            q_2 = _e360;
            let _e361 = q_2;
            let _e368 = age_6;
            let _e371 = vortex(_e361, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e368 * 1.11f));
            q_2 = _e371;
            let _e372 = q_2;
            let _e379 = age_6;
            let _e383 = vortex(_e372, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e379) * 1.4f));
            q_2 = _e383;
        }
    }
    let _e384 = q_2;
    return _e384;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e154 = p_15;
    i_2 = floor(_e154);
    let _e157 = p_15;
    f_2 = fract(_e157);
    let _e160 = f_2;
    let _e161 = f_2;
    let _e165 = f_2;
    f_2 = ((_e160 * _e161) * (vec3(3f) - (2f * _e165)));
    let _e170 = i_2;
    let _e172 = f_2;
    let _e178 = i_2;
    a_12 = ((_e170.xy + _e172.xy) + (vec2<f32>(37f, 17f) * _e178.z));
    let _e183 = a_12;
    let _e191 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e183 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e193 = a_12;
    let _e202 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e193 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e204 = f_2;
    return (mix(_e191.xy, _e202.xy, vec2(_e204.z)) - vec2(0.5f));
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
    let _e158 = oval_1;
    r_7 = length(_e158);
    let _e161 = r_7;
    if (_e161 > 1.38f) {
        let _e164 = mapped_1;
        return _e164;
    }
    let _e165 = weatherTime;
    days_1 = (_e165 / dayLength);
    let _e168 = days_1;
    let _e172 = turn((-(_e168) * 1.0471976f));
    let _e173 = oval_1;
    p_16 = (_e172 * _e173);
    let _e176 = p_16;
    let _e178 = (_e176 * 2.7f);
    let _e179 = r_7;
    let _e185 = turbulentPair(vec3<f32>(_e178.x, _e178.y, (_e179 * 2.2f)));
    swell = _e185;
    let _e188 = r_7;
    let _e191 = swell;
    let _e195 = turn(((1.38f * _e188) + (0.27f * _e191.y)));
    let _e196 = p_16;
    streamline = (_e195 * _e196);
    let _e200 = swell;
    let _e203 = r_7;
    let _e205 = swell;
    let _e210 = swell;
    let _e216 = r_7;
    h = mix((0.15f * _e200.y), ((_e203 + (0.14f * _e205.x)) + (0.062f * _e210.y)), smoothstep(0.04f, 0.31f, _e216));
    let _e220 = streamline;
    let _e222 = (_e220 * 6.1f);
    let _e223 = h;
    let _e229 = turbulentPair(vec3<f32>(_e222.x, _e222.y, (_e223 * 16f)));
    flow = _e229;
    let _e231 = h;
    let _e233 = flow;
    radial = (_e231 + (0.059f * _e233.y));
    let _e238 = streamline;
    let _e241 = flow;
    let _e244 = ((_e238 * 18f) + (_e241 * 1.31f));
    let _e245 = radial;
    let _e251 = turbulentPair(vec3<f32>(_e244.x, _e244.y, (_e245 * 48f)));
    roll = _e251;
    let _e253 = radial;
    let _e255 = roll;
    radial = (_e253 + (0.014f * _e255.x));
    let _e261 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e261);
    let _e264 = flow;
    let _e268 = roll;
    let _e273 = swell;
    cloud_1 = (((_e264.x * 0.39f) + (_e268.y * 0.29f)) + (_e273.y * 0.61f));
    let _e280 = radial;
    let _e283 = flow;
    let _e291 = radial;
    let _e294 = roll;
    winds = ((0.34f * sin(((_e280 * 41f) + (_e283.x * 2.48f)))) + (0.21f * sin(((_e291 * 107f) + (_e294.x * 2.6f)))));
    let _e303 = winds;
    let _e307 = pixel_1;
    winds = (_e303 * (1f - smoothstep(0.0008f, 0.0037f, _e307)));
    let _e311 = p_16;
    let _e314 = roll;
    let _e317 = ((_e311 * 48f) + (_e314 * 2.58f));
    let _e318 = radial;
    let _e324 = turbulentPair(vec3<f32>(_e317.x, _e317.y, (_e318 * 211f)));
    filaments = _e324;
    let _e326 = radial;
    let _e331 = sq(((_e326 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e331));
    let _e335 = radial;
    let _e340 = sq(((_e335 - 0.48f) / 0.245f));
    middle = exp(-(_e340));
    let _e346 = filaments;
    let _e350 = roll;
    let _e355 = cloud_1;
    let _e360 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e346.y * 0.46f) + (_e350.x * 0.46f)) + (_e355 * 0.67f)) + (0.23f * _e360)));
    let _e375 = cloud_1;
    let _e379 = winds;
    let _e382 = sat(((0.42f + (0.74f * _e375)) + (0.17f * _e379)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e382));
    let _e386 = rust;
    let _e391 = middle;
    rust = (_e386 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e391));
    let _e394 = rust;
    let _e400 = outer_1;
    let _e403 = white;
    let _e407 = wake;
    let _e410 = sat((((0.85f * _e400) + (0.49f * _e403)) + (0.21f * _e407)));
    windColor = mix(_e394, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e410));
    let _e414 = windColor;
    let _e417 = winds;
    let _e421 = cloud_1;
    let _e425 = filaments;
    windColor = (_e414 * (((0.94f + (0.16f * _e417)) + (0.39f * _e421)) + (0.17f * _e425.x)));
    let _e430 = mapped_1;
    let _e431 = windColor;
    let _e436 = r_7;
    outflow = mix(_e430, _e431, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e436)))));
    let _e443 = outflow;
    let _e449 = outer_1;
    let _e453 = white;
    let _e458 = white;
    let _e461 = sat((((0.19f * _e449) * (0.5f + (0.69f * _e453))) + (0.26f * _e458)));
    let _e465 = r_7;
    return mix(_e443, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e461 * (1f - smoothstep(0.81f, 1.29f, _e465)))));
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
    let _e156 = q_4;
    lat_5 = ((_e156.y - 0.5f) * PI);
    let _e162 = q_4;
    let _e164 = parallelCircle(_e162.x);
    let _e165 = lat_5;
    let _e167 = (_e164 * cos(_e165));
    let _e168 = lat_5;
    p_17 = vec3<f32>(_e167.x, _e167.y, _e168);
    let _e173 = giantType;
    k_1 = f32(_e173);
    let _e176 = weatherTime;
    t_5 = (_e176 / dayLength);
    let _e179 = k_1;
    let _e182 = k_1;
    let _e186 = t_5;
    seed = vec3<f32>((_e179 * 17.16f), (_e182 * 2.49f), (0.53f * _e186));
    let _e190 = p_17;
    let _e196 = seed;
    let _e198 = turbulentPair(((_e190 * vec3<f32>(5f, 5f, 14f)) + _e196));
    a_13 = _e198;
    let _e200 = p_17;
    let _e206 = seed;
    let _e209 = a_13;
    let _e210 = a_13;
    let _e218 = turbulentPair((((_e200 * vec3<f32>(12f, 12f, 31f)) + _e206.yzx) + (vec3<f32>(_e209.x, _e209.y, _e210.x) * 1.38f)));
    b_2 = _e218;
    let _e220 = p_17;
    let _e226 = seed;
    let _e229 = a_13;
    let _e231 = b_2;
    let _e238 = b_2;
    let _e239 = a_13;
    let _e247 = turbulentPair(((((_e220 * vec3<f32>(26f, 26f, 79f)) + _e226.zxy) + (vec3<f32>(_e229.y, _e231.x, _e231.y) * 1.31f)) + (vec3<f32>(_e238.x, _e238.y, _e239.x) * 0.73f)));
    d_2 = _e247;
    let _e252 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e252));
    let _e256 = p_17;
    let _e262 = seed;
    let _e264 = d_2;
    let _e265 = b_2;
    let _e273 = b_2;
    let _e274 = a_13;
    let _e282 = turbulentPair(((((_e256 * vec3<f32>(68f, 68f, 149f)) + _e262) + (vec3<f32>(_e264.x, _e264.y, _e265.x) * 1.23f)) + (vec3<f32>(_e273.x, _e273.y, _e274.y) * 1.13f)));
    let _e283 = fade;
    e = (_e282 * _e283);
    let _e287 = d_2;
    let _e291 = e;
    fine_1 = ((0.53f * _e287.y) + (0.47f * _e291.x));
    let _e296 = detail_1;
    let _e297 = footprint_1;
    if (_e296 && (_e297 < 0.015f)) {
        {
            let _e301 = p_17;
            let _e307 = e;
            let _e308 = d_2;
            let _e316 = b_2;
            let _e317 = d_2;
            let _e325 = turbulentPair((((_e301 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e307.x, _e307.y, _e308.x) * 1.76f)) + (vec3<f32>(_e316.x, _e316.y, _e317.y) * 2.1f)));
            grain = _e325;
            let _e327 = fine_1;
            let _e328 = grain;
            let _e335 = footprint_1;
            fine_1 = (_e327 + ((_e328.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e335))));
        }
    }
    let _e340 = a_13;
    let _e344 = b_2;
    let _e349 = d_2;
    let _e354 = fine_1;
    roll_1 = ((((_e340.y * 0.53f) + (_e344.x * 0.31f)) + (_e349.x * 0.16f)) + (_e354 * 0.089f));
    let _e359 = giantType;
    if (_e359 == 1i) {
        local_21 = 0.025f;
    } else {
        let _e363 = giantType;
        if (_e363 == 2i) {
            local_20 = 0.018f;
        } else {
            let _e367 = giantType;
            if (_e367 == 3i) {
                local_19 = 0.047f;
            } else {
                let _e371 = giantType;
                if (_e371 == 4i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e377 = local_18;
                local_19 = _e377;
            }
            let _e379 = local_19;
            local_20 = _e379;
        }
        let _e381 = local_20;
        local_21 = _e381;
    }
    let _e383 = local_21;
    amp = _e383;
    let _e385 = lat_5;
    let _e386 = roll_1;
    let _e387 = amp;
    height = (_e385 + (_e386 * _e387));
    let _e391 = a_13;
    let _e395 = b_2;
    let _e400 = d_2;
    let _e405 = fine_1;
    cloud_2 = ((((_e391.x * 0.51f) + (_e395.y * 0.39f)) + (_e400.y * 0.24f)) + (_e405 * 0.25f));
    let _e410 = a_13;
    let _e414 = b_2;
    let _e419 = d_2;
    let _e424 = e;
    ice = ((((_e410.y * 0.51f) + (_e414.x * 0.49f)) + (_e419.x * 0.35f)) + (_e424.y * 0.43f));
    let _e430 = height;
    let _e431 = cloud_2;
    let _e432 = fine_1;
    let _e433 = ice;
    return vec4<f32>(_e430, _e431, _e432, _e433);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e158 = h_2;
    let _e159 = mid_1;
    let _e161 = width_2;
    let _e163 = sq(((_e158 - _e159) / _e161));
    return exp(-(_e163));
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
    let _e156 = p_19;
    x_4 = _e156.x;
    let _e159 = p_19;
    let _e163 = x_4;
    let _e169 = rolls_1;
    y = ((_e159.y + (0.33f * sin((2.61f * _e163)))) + (0.49f * _e169));
    let _e175 = x_4;
    let _e178 = sq((_e175 + 0.33f));
    let _e181 = y;
    let _e184 = sq((_e181 + 0.04f));
    head = exp(((-3.1f * _e178) - (2.3f * _e184)));
    let _e191 = x_4;
    let _e194 = sq((_e191 - 0.88f));
    let _e197 = y;
    let _e198 = sq(_e197);
    tail = exp(((-0.48f * _e194) - (7.4f * _e198)));
    let _e203 = head;
    let _e206 = rolls_1;
    let _e210 = tail;
    let _e213 = rolls_1;
    plumeTop = ((_e203 * (0.67f + (1.06f * _e206))) + (_e210 * (0.47f + (1.43f * _e213))));
    let _e221 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e221);
}

fn saturnClouds(uv_18: vec2<f32>, sheet: vec4<f32>, bands_1: f32) -> vec3<f32> {
    var uv_19: vec2<f32>;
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

    uv_19 = uv_18;
    sheet_1 = sheet;
    bands_2 = bands_1;
    let _e158 = sheet_1;
    height_1 = _e158.x;
    let _e161 = height_1;
    a_14 = abs(_e161);
    let _e164 = weatherTime;
    t_6 = (_e164 / dayLength);
    let _e170 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e170));
    let _e174 = a_14;
    let _e177 = lane(_e174, 0.28f, 0.036f);
    let _e179 = a_14;
    let _e182 = lane(_e179, 0.54f, 0.092f);
    let _e186 = a_14;
    let _e189 = lane(_e186, 0.79f, 0.055f);
    let _e193 = a_14;
    let _e196 = lane(_e193, 1.08f, 0.085f);
    belt_1 = (((_e177 + (0.76f * _e182)) + (0.46f * _e189)) + (0.7f * _e196));
    let _e208 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e208));
    let _e212 = col;
    let _e217 = belt_1;
    col = (_e212 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e217));
    let _e220 = col;
    let _e225 = bands_2;
    let _e231 = sheet_1;
    let _e236 = sheet_1;
    col = (_e220 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e225) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e231.y)) + vec3((0.063f * _e236.z))));
    let _e242 = col;
    let _e248 = bands_2;
    let _e251 = sheet_1;
    let _e260 = a_14;
    col = mix(_e242, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e248) + (0.106f * _e251.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e260))));
    let _e268 = radius;
    speed = (dayLength / (6.2831855f * _e268));
    let _e272 = uv_19;
    let _e275 = t_6;
    let _e277 = speed;
    let _e285 = stormOffset(_e272, vec2<f32>((0.064f + ((92f * _e275) * _e277)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e285;
    let _e287 = p_20;
    let _e288 = sheet_1;
    let _e290 = sheet_1;
    let _e295 = plume(_e287, (_e288.w + (_e290.z * 0.39f)));
    white_1 = _e295;
    let _e297 = uv_19;
    let _e300 = t_6;
    let _e302 = speed;
    let _e310 = stormOffset(_e297, vec2<f32>((0.162f + ((177f * _e300) * _e302)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e310;
    let _e311 = white_1;
    let _e313 = p_20;
    let _e314 = sheet_1;
    let _e316 = plume(_e313, _e314.w);
    white_1 = (_e311 + (0.91f * _e316));
    let _e319 = col;
    let _e325 = white_1;
    let _e326 = sat(_e325);
    col = mix(_e319, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e326)));
    let _e330 = height_1;
    if (_e330 > 1.17f) {
        {
            let _e336 = uv_19;
            theta_1 = (6.2831855f * _e336.x);
            let _e340 = theta_1;
            let _e344 = (_e340 + 0.5235988f);
            sector = ((_e344 - (floor((_e344 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e360 = height_1;
            polar_1 = (1.5707964f - _e360);
            let _e363 = polar_1;
            let _e364 = sector;
            let _e368 = sheet_1;
            let _e373 = sheet_1;
            hex = (((_e363 * cos(_e364)) + (0.012f * _e368.y)) + (0.007f * _e373.w));
            let _e383 = sheet_1;
            let _e387 = sheet_1;
            let _e392 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e383.y) + (0.065f * _e387.z)) + (0.052f * _e392))));
            let _e398 = dark;
            let _e399 = col;
            let _e402 = hex;
            col = mix(_e398, _e399, vec3(smoothstep(0.189f, 0.251f, _e402)));
            let _e406 = col;
            let _e411 = hex;
            let _e414 = lane(_e411, 0.171f, 0.035f);
            col = (_e406 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e414));
            let _e417 = col;
            let _e422 = hex;
            let _e425 = lane(_e422, 0.239f, 0.008f);
            col = (_e417 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e425));
            let _e428 = col;
            let _e433 = hex;
            let _e436 = lane(_e433, 0.219f, 0.006f);
            col = (_e428 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e436));
            let _e439 = col;
            let _e444 = polar_1;
            let _e447 = lane(_e444, 0.049f, 0.016f);
            col = (_e439 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e447));
            let _e454 = sheet_1;
            let _e460 = col;
            let _e463 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e454.z * 0.14f))), _e460, vec3(smoothstep(0.012f, 0.036f, _e463)));
        }
    }
    let _e467 = col;
    return _e467;
}

fn methaneClouds(uv_20: vec2<f32>, sheet_2: vec4<f32>, bands_3: f32) -> vec3<f32> {
    var uv_21: vec2<f32>;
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

    uv_21 = uv_20;
    sheet_3 = sheet_2;
    bands_4 = bands_3;
    let _e158 = weatherTime;
    t_7 = (_e158 / dayLength);
    let _e161 = sheet_3;
    h_3 = _e161.x;
    let _e164 = h_3;
    a_15 = abs(_e164);
    let _e167 = giantType;
    pale = (_e167 == 2i);
    let _e171 = pale;
    if _e171 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e177 = local_22;
    let _e178 = t_7;
    let _e184 = radius;
    current_1 = (((_e177 * _e178) * dayLength) / (6.2831855f * _e184));
    let _e188 = sheet_3;
    let _e190 = sheet_3;
    rows = (_e188.y + (_e190.z * 0.42f));
    let _e196 = h_3;
    let _e199 = lane(_e196, 0.584f, 0.079f);
    let _e201 = h_3;
    let _e205 = lane(_e201, -0.73f, 0.095f);
    let _e209 = h_3;
    let _e212 = lane(_e209, 0.038f, 0.045f);
    let _e216 = h_3;
    let _e220 = lane(_e216, -0.38f, 0.043f);
    streaks = (((_e199 + (0.91f * _e205)) + (0.74f * _e212)) + (0.78f * _e220));
    let _e226 = sheet_3;
    let _e229 = sheet_3;
    let _e234 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e226.w + (0.39f * _e229.z))) * _e234);
    let _e237 = pale;
    if _e237 {
        {
            let _e240 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e240);
            let _e251 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e251));
            let _e255 = paint;
            let _e261 = bands_4;
            let _e264 = rows;
            paint = (_e255 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e261) + (1.91f * _e264))));
            let _e269 = paint;
            let _e274 = h_3;
            let _e277 = lane(_e274, 0.772f, 0.023f);
            paint = (_e269 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e277));
            let _e280 = paint;
            let _e285 = h_3;
            let _e288 = lane(_e285, 0.666f, 0.037f);
            let _e289 = h_3;
            let _e293 = lane(_e289, -0.394f, 0.116f);
            paint = (_e280 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e288 + _e293)));
            let _e297 = uv_21;
            let _e299 = current_1;
            let _e306 = stormOffset(_e297, vec2<f32>((0.096f + _e299), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e307 = sheet_3;
            let _e309 = plume(_e306, _e307.w);
            squall_1 = _e309;
            let _e311 = squall_1;
            let _e313 = uv_21;
            let _e316 = current_1;
            let _e324 = stormOffset(_e313, vec2<f32>((0.028f + (1.4f * _e316)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e325 = sheet_3;
            let _e327 = plume(_e324, _e325.z);
            squall_1 = (_e311 + (0.87f * _e327));
            let _e330 = paint;
            let _e336 = squall_1;
            let _e339 = veil;
            let _e342 = sat(((0.66f * _e336) + (0.42f * _e339)));
            return mix(_e330, vec3<f32>(0.942f, 1f, 1f), vec3(_e342));
        }
    }
    let _e355 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e355 * 7.3f))))));
    let _e364 = paint_1;
    let _e370 = bands_4;
    let _e373 = rows;
    paint_1 = (_e364 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e370) + (1.67f * _e373))));
    let _e378 = paint_1;
    let _e383 = h_3;
    let _e387 = lane(_e383, -0.44f, 0.076f);
    let _e388 = h_3;
    let _e391 = lane(_e388, 0.298f, 0.137f);
    paint_1 = (_e378 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e387 + _e391)));
    let _e395 = paint_1;
    let _e402 = a_15;
    paint_1 = (_e395 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e402)));
    let _e406 = uv_21;
    let _e408 = current_1;
    let _e412 = t_7;
    let _e422 = stormOffset(_e406, vec2<f32>((0.055f + _e408), (0.379f + (0.002f * sin((_e412 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e422;
    let _e424 = uv_21;
    let _e426 = current_1;
    let _e435 = stormOffset(_e424, vec2<f32>((0.183f + (_e426 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e435;
    let _e438 = p_21;
    let _e440 = p_21;
    p_21.y = (_e438.y + (_e440.x * 0.15f));
    let _e445 = p_21;
    let _e447 = q_5;
    dark_1 = min(length(_e445), length(_e447));
    let _e451 = t_7;
    let _e454 = turn((_e451 * 1.38f));
    let _e455 = p_21;
    let _e458 = ((_e454 * _e455) * 2.7f);
    let _e460 = t_7;
    let _e465 = noise3_(vec3<f32>(_e458.x, _e458.y, (0.35f * _e460)));
    eddy_1 = (_e465 - 0.5f);
    let _e472 = dark_1;
    let _e474 = rows;
    let _e478 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e472 + (0.21f * _e474)) + (0.21f * _e478))));
    let _e484 = paint_1;
    let _e490 = eddy_1;
    let _e495 = rows;
    let _e499 = eye_1;
    paint_1 = mix(_e484, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e490))) + vec3((0.062f * _e495))), vec3((_e499 * 0.89f)));
    let _e504 = p_21;
    let _e514 = sheet_3;
    let _e517 = sheet_3;
    let _e521 = plume(((_e504 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e514.w + (0.31f * _e517.z)));
    companion_1 = _e521;
    let _e523 = companion_1;
    let _e525 = p_21;
    let _e536 = sheet_3;
    let _e540 = sheet_3;
    let _e544 = plume(((_e525 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e536.z) + (0.37f * _e540.w)));
    companion_1 = (_e523 + (0.92f * _e544));
    let _e547 = companion_1;
    let _e549 = p_21;
    let _e560 = sheet_3;
    let _e563 = sheet_3;
    let _e567 = plume(((_e549 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e560.z - (0.22f * _e563.w)));
    companion_1 = (_e547 + (0.56f * _e567));
    let _e570 = companion_1;
    let _e572 = q_5;
    let _e582 = sheet_3;
    let _e584 = plume(((_e572 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e582.y);
    companion_1 = (_e570 + (0.72f * _e584));
    let _e587 = p_21;
    let _e590 = t_7;
    lee = (_e587 - vec2<f32>((0.43f + (0.061f * sin((_e590 * 2.7f)))), -0.956f));
    let _e601 = lee;
    let _e604 = lee;
    let _e608 = t_7;
    let _e616 = sheet_3;
    band = ((_e601.y + (0.161f * sin(((_e604.x * 3.1f) + (_e608 * 0.18f))))) + (0.196f * _e616.z));
    let _e621 = lee;
    let _e627 = sq(((_e621.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e627));
    let _e631 = band;
    let _e634 = lane(_e631, 0.022f, 0.068f);
    let _e636 = band;
    let _e640 = lane(_e636, -0.129f, 0.042f);
    let _e644 = band;
    let _e647 = lane(_e644, 0.202f, 0.036f);
    cloud_3 = ((_e634 + (0.58f * _e640)) + (0.45f * _e647));
    let _e651 = cloud_3;
    let _e652 = tail_1;
    let _e656 = sheet_3;
    let _e659 = sheet_3;
    cloud_3 = (_e651 * (_e652 * smoothstep(-0.28f, 0.2f, (_e656.w + (0.43f * _e659.z)))));
    let _e666 = tail_1;
    let _e667 = band;
    let _e670 = lane(_e667, 0.121f, 0.121f);
    shadow = (_e666 * _e670);
    let _e673 = uv_21;
    let _e676 = current_1;
    let _e684 = stormOffset(_e673, vec2<f32>((0.411f + (1.57f * _e676)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e684;
    let _e686 = high;
    let _e687 = sheet_3;
    let _e690 = sheet_3;
    let _e694 = plume(_e686, (_e687.w + (0.14f * _e690.z)));
    thread = _e694;
    let _e696 = thread;
    let _e698 = high;
    let _e707 = sheet_3;
    let _e709 = plume(((_e698 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e707.z);
    thread = (_e696 + (0.42f * _e709));
    let _e712 = paint_1;
    let _e715 = shadow;
    let _e719 = veil;
    paint_1 = (_e712 * ((1f - (0.206f * _e715)) - (0.124f * _e719)));
    let _e723 = paint_1;
    let _e729 = companion_1;
    let _e732 = veil;
    let _e736 = cloud_3;
    let _e740 = thread;
    let _e743 = sat(((((0.89f * _e729) + (0.66f * _e732)) + (0.74f * _e736)) + (0.89f * _e740)));
    return mix(_e723, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e743));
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
    let _e158 = giantType;
    k_2 = (f32(_e158) - 4f);
    let _e164 = sheet_5;
    let _e170 = sheet_5;
    let _e175 = bands_6;
    let _e179 = sheet_5;
    let _e182 = k_2;
    let _e185 = k_2;
    pattern = ((((0.48f + (_e164.y * 0.63f)) + (0.15f * _e170.z)) + (0.32f * _e175)) + (0.172f * sin(((_e179.x * (12f + _e182)) + _e185))));
    let _e193 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e193);
    let _e206 = giantType;
    if (_e206 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e217 = giantType;
    if (_e217 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e228 = giantType;
    if (_e228 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e239 = dark_2;
    let _e240 = high_1;
    let _e241 = bright;
    dust = mix(_e239, _e240, vec3(_e241));
    let _e245 = dust;
    let _e252 = pattern;
    let _e253 = sheet_5;
    dust = (_e245 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e252 + (_e253.w * 0.36f)))));
    let _e261 = giantType;
    if (_e261 == 4i) {
        {
            let _e267 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e267);
            let _e272 = day;
            let _e276 = sheet_5;
            let _e281 = bands_6;
            heat = (((0.28f + (0.63f * _e272)) + (0.39f * _e276.y)) + (0.12f * _e281));
            let _e293 = heat;
            let _e294 = sat(_e293);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e294));
            let _e297 = dust;
            let _e304 = heat;
            let _e305 = sheet_5;
            dust = (_e297 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e304 + (_e305.w * 0.16f)))));
            let _e313 = dust;
            let _e319 = bright;
            let _e325 = day;
            dust = mix(_e313, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e319))), vec3((0.54f * (1f - _e325))));
        }
    }
    let _e330 = dust;
    return _e330;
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

    uv_23 = uv_22;
    sheet_7 = sheet_6;
    bands_8 = bands_7;
    let _e158 = giantType;
    ice_1 = (_e158 == 3i);
    let _e162 = tint;
    dye = sqrt(_e162);
    let _e165 = sheet_7;
    lat_6 = _e165.x;
    let _e168 = mwStorm;
    seed_1 = fract((_e168.z * 411.61f));
    let _e176 = bands_8;
    let _e180 = sheet_7;
    let _e185 = sheet_7;
    let _e190 = lat_6;
    let _e192 = seed_1;
    let _e197 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e176)) + (0.65f * _e180.y)) + (0.21f * _e185.z)) + (0.134f * sin(((_e190 * (14f + (_e192 * 8f))) + (_e197 * 27f)))));
    let _e205 = ice_1;
    if _e205 {
        let _e210 = dye;
        let _e216 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e210 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e216));
    } else {
        let _e223 = dye;
        let _e229 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e223 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e229));
    }
    let _e233 = local_23;
    deep = _e233;
    let _e235 = dye;
    let _e238 = ice_1;
    if _e238 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e242 = local_24;
    high_2 = mix(_e235, vec3(1f), vec3(_e242));
    let _e246 = deep;
    let _e247 = high_2;
    let _e251 = pattern_1;
    paint_2 = mix(_e246, _e247, vec3(smoothstep(-0.19f, 1.08f, _e251)));
    let _e256 = paint_2;
    let _e263 = pattern_1;
    let _e265 = sheet_7;
    paint_2 = (_e256 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e263 + (0.35f * _e265.w)))));
    let _e272 = mwStorm;
    hemisphere = sign((_e272.y - 0.5f));
    let _e278 = mwStorm;
    let _e283 = seed_1;
    axes_4 = (_e278.z * vec2<f32>(1f, (1.16f + (0.42f * _e283))));
    let _e289 = uv_23;
    let _e290 = mwStorm;
    let _e292 = axes_4;
    let _e293 = stormOffset(_e289, _e290.xy, _e292);
    p_22 = _e293;
    let _e296 = p_22;
    let _e298 = hemisphere;
    p_22.y = (_e296.y * _e298);
    let _e300 = weatherTime;
    timeDays = (_e300 / dayLength);
    let _e303 = p_22;
    let _e308 = p_22;
    if ((abs(_e303.x) < 4.4f) && (abs(_e308.y) < 3.7f)) {
        {
            let _e314 = timeDays;
            let _e316 = seed_1;
            phase_3 = (_e314 * (1.13f + (_e316 * 0.78f)));
            let _e322 = p_22;
            q_6 = ((_e322 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e332 = p_22;
            let _e334 = (_e332 * 2.35f);
            let _e336 = timeDays;
            let _e341 = turbulentPair(vec3<f32>(_e334.x, _e334.y, (0.27f * _e336)));
            curl_2 = _e341;
            let _e343 = p_22;
            let _e345 = curl_2;
            r_8 = length((_e343 + (0.11f * _e345)));
            let _e350 = q_6;
            let _e352 = curl_2;
            s_3 = length((_e350 - (0.19f * _e352)));
            let _e357 = phase_3;
            let _e359 = r_8;
            let _e362 = turn((_e357 + (0.98f * _e359)));
            let _e363 = p_22;
            flow_1 = (_e362 * _e363);
            let _e366 = phase_3;
            let _e371 = s_3;
            let _e374 = turn(((-(_e366) * 1.57f) - (1.42f * _e371)));
            let _e375 = q_6;
            eddy_2 = (_e374 * _e375);
            let _e378 = flow_1;
            let _e380 = (_e378 * 5.2f);
            let _e382 = timeDays;
            let _e388 = curl_2;
            let _e389 = (1.3f * _e388);
            let _e390 = seed_1;
            let _e395 = turbulentPair((vec3<f32>(_e380.x, _e380.y, (0.43f * _e382)) + vec3<f32>(_e389.x, _e389.y, _e390)));
            channels = _e395;
            let _e397 = channels;
            let _e400 = flow_1;
            let _e402 = (_e400 * 16.3f);
            let _e404 = channels;
            let _e410 = turbulentPair(vec3<f32>(_e402.x, _e402.y, (1.7f * _e404.y)));
            rolls_2 = (_e397.x + (0.42f * _e410.y));
            let _e417 = sheet_7;
            let _e422 = rolls_2;
            haze = ((0.61f + (0.21f * _e417.w)) + (0.53f * _e422));
            let _e426 = ice_1;
            if _e426 {
                let _e427 = deep;
                local_25 = (_e427 * 0.61f);
            } else {
                let _e430 = deep;
                let _e439 = seed_1;
                local_25 = mix((_e430 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e439))));
            }
            let _e445 = local_25;
            core_1 = _e445;
            let _e447 = core_1;
            let _e448 = high_2;
            let _e451 = rolls_2;
            let _e456 = r_8;
            let _e458 = rolls_2;
            eye_2 = mix(_e447, _e448, vec3(((0.23f + (0.24f * _e451)) + (0.12f * sin(((18f * _e456) + (_e458 * 3.4f)))))));
            let _e468 = r_8;
            let _e471 = rolls_2;
            let _e475 = lane(_e468, (0.91f + (0.045f * _e471)), 0.164f);
            let _e477 = r_8;
            let _e480 = sheet_7;
            let _e485 = lane(_e477, (1.23f + (0.052f * _e480.w)), 0.094f);
            crown = (_e475 + (0.54f * _e485));
            let _e489 = paint_2;
            let _e490 = eye_2;
            let _e494 = r_8;
            let _e496 = rolls_2;
            paint_2 = mix(_e489, _e490, vec3((1f - smoothstep(0.69f, 1.1f, (_e494 + (0.079f * _e496))))));
            let _e503 = high_2;
            bright_1 = mix(_e503, vec3(1f), vec3(0.73f));
            let _e510 = paint_2;
            let _e511 = bright_1;
            let _e512 = crown;
            let _e513 = haze;
            let _e516 = r_8;
            let _e519 = lane(_e516, 0.43f, 0.09f);
            let _e522 = sat(((_e512 * _e513) + (0.21f * _e519)));
            paint_2 = mix(_e510, _e511, vec3(_e522));
            let _e525 = eddy_2;
            let _e527 = (_e525 * 5.4f);
            let _e529 = timeDays;
            let _e534 = turbulentPair(vec3<f32>(_e527.x, _e527.y, (0.39f * _e529)));
            spin_1 = _e534.x;
            let _e537 = paint_2;
            let _e538 = deep;
            let _e543 = s_3;
            let _e545 = spin_1;
            paint_2 = mix(_e537, _e538, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e543 + (0.16f * _e545)))))));
            let _e553 = paint_2;
            let _e554 = bright_1;
            let _e557 = spin_1;
            let _e560 = s_3;
            let _e563 = spin_1;
            let _e567 = lane(_e560, (0.91f + (0.09f * _e563)), 0.23f);
            let _e569 = sat(((0.78f + (0.72f * _e557)) * _e567));
            paint_2 = mix(_e553, _e554, vec3(_e569));
            let _e572 = p_22;
            let _e578 = sq(((_e572.x - 1.52f) * 0.64f));
            let _e581 = p_22;
            let _e586 = curl_2;
            let _e591 = p_22;
            let _e596 = lane(_e581.y, ((-0.92f + (0.19f * _e586.y)) + (0.14f * _e591.x)), 0.13f);
            tail_2 = (exp(-(_e578)) * _e596);
            let _e599 = paint_2;
            let _e600 = bright_1;
            let _e601 = tail_2;
            let _e603 = sheet_7;
            let _e606 = sat((0.63f + _e603.w));
            paint_2 = mix(_e599, _e600, vec3((_e601 * _e606)));
        }
    }
    let _e610 = paint_2;
    return _e610;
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
    var a_16: f32;
    var b_3: f32;

    uv_25 = uv_24;
    sheet_9 = sheet_8;
    mu_3 = mu_2;
    let _e158 = sheet_9;
    h_4 = _e158.x;
    let _e161 = h_4;
    let _e167 = h_4;
    let _e176 = h_4;
    let _e183 = h_4;
    rows_1 = ((((sin((_e161 * 23f)) * 0.31f) + (sin(((_e167 * 43f) + 0.7f)) * 0.221f)) + (sin((_e176 * 98f)) * 0.16f)) + (sin(((_e183 * 166f) + 0.9f)) * 0.091f));
    let _e193 = rows_1;
    let _e196 = h_4;
    let _e201 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e196 * 0.26f)), 0f);
    rows_1 = (_e193 + (0.37f * (_e201.z - 0.5f)));
    let _e207 = rows_1;
    let _e210 = h_4;
    let _e215 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e210 * 0.75f)), 0f);
    rows_1 = (_e207 + (0.18f * (_e215.y - 0.5f)));
    let _e221 = mwStorm;
    if (_e221.z > 0f) {
        let _e225 = uv_25;
        let _e226 = sheet_9;
        let _e227 = rows_1;
        let _e228 = surveyDeck(_e225, _e226, _e227);
        return _e228;
    }
    let _e229 = giantType;
    if (_e229 == 1i) {
        let _e232 = uv_25;
        let _e233 = sheet_9;
        let _e234 = rows_1;
        let _e235 = saturnClouds(_e232, _e233, _e234);
        return _e235;
    }
    let _e236 = giantType;
    let _e239 = giantType;
    if ((_e236 == 2i) || (_e239 == 3i)) {
        let _e243 = uv_25;
        let _e244 = sheet_9;
        let _e245 = rows_1;
        let _e246 = methaneClouds(_e243, _e244, _e245);
        return _e246;
    }
    let _e247 = giantType;
    if (_e247 == 10i) {
        {
            let _e252 = h_4;
            let _e259 = rows_1;
            let _e263 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e252 * 7.9f)))) + (0.32f * _e259)) + (0.61f * _e263.y));
            let _e278 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e278)));
            let _e283 = h_4;
            let _e286 = lane(_e283, 0.21f, 0.066f);
            let _e287 = h_4;
            let _e291 = lane(_e287, -0.38f, 0.13f);
            let _e293 = h_4;
            let _e296 = lane(_e293, 0.68f, 0.16f);
            jet_1 = ((_e286 + _e291) + _e296);
            let _e299 = clouds;
            let _e306 = band_1;
            let _e308 = sheet_9;
            let _e315 = jet_1;
            return mix(_e299, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e306 + (0.42f * _e308.w))) * (0.28f + (0.62f * _e315)))));
        }
    }
    let _e321 = giantType;
    if (_e321 == 11i) {
        {
            let _e326 = rows_1;
            let _e330 = sheet_9;
            let _e335 = sheet_9;
            let _e340 = h_4;
            band_2 = ((((0.57f + (0.47f * _e326)) + (0.49f * _e330.y)) + (0.19f * _e335.z)) + (0.093f * cos((_e340 * 16f))));
            let _e357 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e357)));
            let _e362 = gold;
            let _e369 = band_2;
            let _e371 = sheet_9;
            return mix(_e362, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e369 + (0.26f * _e371.w))) * 0.793f)));
        }
    }
    let _e380 = giantType;
    if (_e380 == 9i) {
        {
            let _e384 = rows_1;
            let _e389 = sheet_9;
            let _e394 = sheet_9;
            f_3 = (((0.484f + (_e384 * 0.41f)) + (0.43f * _e389.y)) + (0.11f * _e394.z));
            let _e409 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e409)));
            let _e414 = ice_2;
            let _e421 = f_3;
            ice_2 = mix(_e414, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e421)));
            let _e427 = h_4;
            let _e431 = sheet_9;
            let _e439 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e427 * 13f) + (0.53f * _e431.w)))) * smoothstep(0.06f, 0.68f, abs(_e439)));
            let _e444 = ice_2;
            let _e451 = f_3;
            let _e456 = brass;
            return mix(_e444, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e451))), vec3((0.62f * _e456)));
        }
    }
    let _e460 = giantType;
    if (_e460 == 0i) {
        {
            let _e463 = h_4;
            a_16 = abs(_e463);
            let _e466 = a_16;
            let _e469 = lane(_e466, 0.22f, 0.077f);
            let _e471 = a_16;
            let _e474 = lane(_e471, 0.49f, 0.088f);
            let _e478 = a_16;
            let _e481 = lane(_e478, 0.81f, 0.053f);
            b_3 = ((_e469 + (0.69f * _e474)) + (0.49f * _e481));
            let _e494 = b_3;
            let _e499 = rows_1;
            let _e502 = sheet_9;
            let _e507 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e494))) + vec3((((0.14f * _e499) + (0.24f * _e502.y)) + (0.11f * _e507.z))));
        }
    }
    let _e513 = sheet_9;
    let _e514 = rows_1;
    let _e515 = mu_3;
    let _e516 = youngClouds(_e513, _e514, _e515);
    return _e516;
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
    let _e166 = p_24;
    let _e167 = frequency;
    let _e169 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e166 * _e167));
    warp = _e169.yz;
    let _e172 = p_24;
    let _e173 = shape;
    let _e176 = warp;
    let _e179 = scale_6;
    let _e180 = shape;
    let _e182 = gradient_7;
    let _e183 = fbm(((_e172 * _e173) + (4f * _e176)), (_e179 * _e180), _e182);
    return _e183;
}

fn tile(uv_26: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_27: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_27 = uv_26;
    gradient_9 = gradient_8;
    let _e157 = tileWeight;
    let _e160 = tileBody;
    if ((_e157 <= 0.001f) || (_e160 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e166 = uv_27;
    let _e167 = tileOrigin;
    p_25 = (_e166 - _e167);
    let _e171 = p_25;
    p_25.x = fract(_e171.x);
    let _e174 = p_25;
    p_25 = (_e174 * vec2<f32>(6f, 3f));
    let _e179 = tileWeight;
    let _e183 = p_25;
    let _e188 = p_25;
    (*strength) = (_e179 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e183.x - 0.5f)), abs((_e188.y - 0.5f))))));
    let _e197 = p_25;
    let _e198 = gradient_9;
    let _e199 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e197, _e198);
    tex = _e199;
    let _e202 = tex;
    let _e208 = sat(((_e202.w - 0.156863f) * 1.187f));
    tex.w = _e208;
    let _e209 = tex;
    return _e209;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e157 = p_27;
    let _e158 = gradient_11;
    let _e161 = tile(_e157, _e158, (&w_2));
    detailMap = _e161;
    let _e163 = p_27;
    let _e164 = gradient_11;
    let _e165 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e163, _e164);
    let _e167 = detailMap;
    let _e169 = w_2;
    return mix(_e165.x, _e167.w, _e169);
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
    let _e156 = p_29;
    let _e157 = gradient_13;
    let _e158 = rawCloud(_e156, _e157);
    alpha = _e158;
    let _e160 = detail_1;
    if !(_e160) {
        {
            let _e165 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e165));
            let _e169 = close;
            if (_e169 < 0.005f) {
                let _e172 = alpha;
                return _e172;
            }
            let _e177 = p_29;
            let _e178 = scale_7;
            q_7 = (_e177 * _e178);
            let _e181 = scale_7;
            let _e182 = gradient_13;
            let _e183 = noisePixels(_e181, _e182);
            pixels_3 = _e183;
            let _e185 = q_7;
            let _e186 = pixels_3;
            let _e187 = noise(_e185, _e186);
            cell_1 = _e187;
            let _e189 = q_7;
            let _e192 = cell_1;
            let _e197 = pixels_3;
            let _e200 = noise(((_e189 * 4.3f) + vec2((_e192 * 0.71f))), (_e197 * 4.3f));
            tuft_1 = _e200;
            let _e202 = q_7;
            let _e205 = tuft_1;
            let _e210 = pixels_3;
            let _e213 = noise(((_e202 * 13.9f) + vec2((_e205 * 1.6f))), (_e210 * 13.9f));
            ripple = _e213;
            let _e215 = alpha;
            let _e217 = cell_1;
            let _e220 = tuft_1;
            let _e224 = ripple;
            let _e229 = close;
            let _e233 = alpha;
            let _e237 = sat((_e215 + ((((((0.49f * _e217) + (0.35f * _e220)) + (0.25f * _e224)) - 0.53f) * _e229) * smoothstep(0f, 0.28f, _e233))));
            return _e237;
        }
    }
    let _e238 = p_29;
    let _e242 = gradient_13;
    let _e243 = cloudDetail((_e238 * 26400f), 26400f, _e242);
    f_4 = _e243;
    let _e245 = p_29;
    let _e248 = f_4;
    let _e254 = gradient_13;
    let _e255 = cloudDetail(((_e245 * 78200f) + vec2((_e248 * 1.6f))), 78200f, _e254);
    cumulus = _e255;
    let _e257 = p_29;
    let _e260 = f_4;
    let _e266 = gradient_13;
    let _e267 = cloudDetail(((_e257 * 8700f) + vec2((_e260 * 1.4f))), 8700f, _e266);
    cells = _e267;
    let _e269 = f_4;
    let _e274 = cumulus;
    let _e280 = cells;
    d_3 = ((((_e269 - 0.5f) * 0.81f) + ((_e274 - 0.52f) * 0.69f)) + ((_e280 - 0.44f) * 0.63f));
    let _e287 = alpha;
    let _e288 = d_3;
    let _e291 = alpha;
    let _e299 = alpha;
    let _e306 = cumulus;
    let _e311 = cells;
    let _e315 = sat(((_e287 + ((_e288 * min(1f, (0.51f + (_e291 * 2f)))) * smoothstep(0.004f, 0.19f, _e299))) + ((0.17f * smoothstep(0.64f, 0.81f, _e306)) * smoothstep(0.4f, 0.69f, _e311))));
    return _e315;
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
    let _e156 = eye_3;
    let _e157 = dir_1;
    q_8 = dot(_e156, _e157);
    let _e160 = dir_1;
    let _e161 = dir_1;
    a_17 = dot(_e160, _e161);
    let _e164 = c_3;
    let _e165 = shell_1;
    let _e167 = shell_1;
    k_3 = (_e164 - (_e165 * (2f + _e167)));
    let _e172 = q_8;
    let _e173 = q_8;
    let _e175 = a_17;
    let _e176 = k_3;
    disc = ((_e172 * _e173) - (_e175 * _e176));
    let _e180 = disc;
    if (_e180 <= 0f) {
        return -1f;
    }
    let _e185 = disc;
    r_9 = sqrt(_e185);
    let _e188 = k_3;
    if (_e188 < 0f) {
        let _e191 = q_8;
        let _e193 = r_9;
        let _e195 = a_17;
        local_26 = ((-(_e191) + _e193) / _e195);
    } else {
        let _e197 = k_3;
        let _e198 = q_8;
        let _e200 = r_9;
        local_26 = (_e197 / (-(_e198) + _e200));
    }
    let _e204 = local_26;
    return _e204;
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
    let _e158 = p_31;
    let _e159 = fwidth(_e158);
    footprint_3 = _e159;
    let _e160 = width_4;
    let _e165 = footprint_3;
    w_3 = (vec2(_e160) + min(vec2(0.48f), (0.65f * _e165)));
    let _e173 = w_3;
    let _e174 = p_31;
    let _e183 = width_4;
    let _e185 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e173, abs((fract(_e174) - vec2(0.5f))))) * _e183) / _e185);
    let _e188 = lamp_2;
    let _e190 = lamp_2;
    return max(_e188.x, _e190.y);
}

fn nightDistrict(uv_28: vec2<f32>, p_32: vec3<f32>, distanceKm: f32, radiance: vec3<f32>, gradient_14: mat2x2<f32>) -> vec3<f32> {
    var uv_29: vec2<f32>;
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
    var density_1: f32;
    var band_3: f32;
    var lights: vec3<f32>;

    uv_29 = uv_28;
    p_33 = p_32;
    distanceKm_1 = distanceKm;
    radiance_1 = radiance;
    gradient_15 = gradient_14;
    let _e162 = uv_29;
    xy = ((_e162 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e172 = p_33;
    let _e175 = flatten;
    let _e181 = uvmap(normalize((_e172 * vec3<f32>(1f, (1f / _e175), 1f))));
    local_27 = (_e181 - vec2<f32>(0.83741665f, 0.6735f));
    let _e187 = local_27;
    local_27 = (_e187 * vec2<f32>(34280f, -20015f));
    let _e193 = local_27;
    let _e194 = local_27;
    river = (dot(_e193, _e194) < 1230f);
    let _e199 = river;
    if _e199 {
        let _e200 = local_27;
        xy = _e200;
    }
    let _e201 = xy;
    let _e205 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e201 * 0.00121f), 0f);
    coarse = _e205.yz;
    let _e208 = xy;
    let _e212 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e208 * 0.00564f), 0f);
    zone = _e212.xw;
    let _e215 = xy;
    let _e220 = xy;
    let _e225 = coarse;
    let _e232 = zone;
    q_9 = ((_e215 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e220)))) * (_e225 - vec2(0.5f)))) + (0.22f * (_e232 - vec2(0.5f))));
    let _e242 = q_9;
    let _e248 = pixel_2;
    let _e253 = avenue((_e242 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e248 / vec2<f32>(0.112f, 0.098f)));
    block = _e253;
    let _e255 = q_9;
    let _e265 = pixel_2;
    let _e270 = avenue(((_e255 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e265 / vec2<f32>(0.467f, 0.49f)));
    ring = _e270;
    let _e280 = q_9;
    let _e282 = zone;
    let _e298 = pixel_2;
    let _e304 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e280 + (0.41f * _e282))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e298) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e304;
    let _e306 = q_9;
    let _e308 = coarse;
    let _e312 = zone;
    let _e320 = pixel_2;
    let _e325 = avenue((((_e306 + (0.73f * _e308)) + (0.65f * _e312)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e320 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e325;
    let _e330 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e330));
    let _e334 = xy;
    let _e338 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e334 * 0.00041f), 0f);
    belt_2 = _e338.x;
    let _e341 = xy;
    let _e345 = distanceKm_1;
    let _e351 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e341 * 0.046f), log2(clamp((0.03f * _e345), 1f, 16f)));
    detail = _e351.x;
    let _e356 = detail;
    let _e360 = block;
    let _e364 = ring;
    let _e368 = trunk;
    let _e372 = bypass;
    housing = (((((0.075f + (0.12f * _e356)) + (0.37f * _e360)) + (0.58f * _e364)) + (0.73f * _e368)) + (0.79f * _e372));
    let _e379 = zone;
    let _e383 = coarse;
    let _e388 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e379.x) + (0.51f * _e383.y)) + (0.13f * _e388)));
    let _e395 = coarse;
    let _e400 = belt_2;
    let _e404 = detail;
    regional = (((0.29f + (0.58f * _e395.x)) + (0.22f * _e400)) + (0.113f * _e404));
    let _e408 = regional;
    let _e411 = busy;
    let _e414 = housing;
    let _e416 = spread;
    density_1 = mix(_e408, ((0.25f + (0.83f * _e411)) * _e414), _e416);
    let _e419 = river;
    if _e419 {
        {
            let _e420 = q_9;
            let _e426 = xy;
            let _e431 = coarse;
            band_3 = abs(((_e420.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e426)) * 2.35f) * (_e431.x - 0.5f))));
            let _e439 = density_1;
            let _e444 = band_3;
            density_1 = (_e439 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e444)));
        }
    }
    let _e458 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e458.y)));
    let _e464 = radiance_1;
    let _e465 = lights;
    let _e467 = density_1;
    let _e471 = spread;
    return (((_e464 * _e465) * _e467) * (1.16f + (0.86f * _e471)));
}

fn earth(dir_2: vec3<f32>, p_34: vec3<f32>, n_3: vec3<f32>, uv_30: vec2<f32>, dist: f32, mu_4: f32) -> vec3<f32> {
    var dir_3: vec3<f32>;
    var p_35: vec3<f32>;
    var n_4: vec3<f32>;
    var uv_31: vec2<f32>;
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
    var density_2: f32;
    var horizon: f32;
    var airMass: f32;
    var skyAmount: f32;
    var scatter: vec3<f32>;
    var terminator: f32;

    dir_3 = dir_2;
    p_35 = p_34;
    n_4 = n_3;
    uv_31 = uv_30;
    dist_1 = dist;
    mu_5 = mu_4;
    let _e170 = surfaceGradient;
    cloudGradient = _e170;
    let _e172 = light;
    L = _e172;
    let _e177 = mu_5;
    let _e179 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e177) * _e179);
    let _e186 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e186));
    let _e190 = uv_31;
    let _e191 = surfaceGradient;
    let _e192 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e190, _e191);
    land = _e192.xyz;
    let _e196 = uv_31;
    let _e197 = surfaceGradient;
    let _e200 = tile(_e196, _e197, (&w_4));
    detailMap_1 = _e200;
    let _e202 = land;
    let _e203 = detailMap_1;
    let _e205 = w_4;
    land = mix(_e202, _e203.xyz, vec3(_e205));
    let _e208 = uv_31;
    let _e209 = surfaceGradient;
    let _e210 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e208, _e209);
    mask = _e210.xy;
    let _e215 = mask;
    water = smoothstep(0.26f, 0.8f, _e215.x);
    let _e221 = land;
    let _e223 = land;
    let _e230 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e221.z - _e223.y)) * (1f - smoothstep(0.11f, 0.29f, _e230.x)));
    let _e239 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e239.x - 0.5f))));
    let _e247 = water;
    let _e248 = coast;
    let _e249 = w_4;
    let _e252 = transition;
    water = mix(_e247, _e248, ((_e249 * 0.41f) * _e252));
    let _e255 = land;
    let _e260 = water;
    let _e264 = land;
    land = mix(_e255, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e260 * (1f - smoothstep(0.05f, 0.13f, _e264.y))) * 0.83f)));
    let _e277 = mask;
    let _e284 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e277.y, 0.85f)) * 2.1f) * _e284);
    let _e292 = land;
    base = (_e292 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e303 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e303 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e311 = deep_1;
    let _e316 = uv_31;
    let _e324 = surfaceGradient;
    let _e325 = fbm((_e316 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e324);
    deep_1 = (_e311 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e325 - 0.5f)));
    let _e330 = base;
    let _e331 = deep_1;
    let _e332 = water;
    base = mix(_e330, _e331, vec3(_e332));
    let _e336 = n_4;
    let _e337 = dir_3;
    let _e340 = sat((1f + dot(_e336, _e337)));
    f_5 = _e340;
    let _e343 = dist_1;
    let _e344 = radius;
    distanceKm_2 = max(0f, ((_e343 * _e344) * 0.001f));
    let _e353 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e353));
    let _e357 = near;
    let _e360 = dusk;
    let _e364 = mask;
    if (((_e357 > 0.005f) && (_e360 > 0.001f)) && (_e364.y > 0.003f)) {
        {
            let _e369 = night;
            let _e370 = uv_31;
            let _e371 = p_35;
            let _e372 = distanceKm_2;
            let _e373 = night;
            let _e374 = surfaceGradient;
            let _e375 = nightDistrict(_e370, _e371, _e372, _e373, _e374);
            let _e376 = near;
            night = mix(_e369, _e375, vec3(_e376));
        }
    }
    let _e380 = weatherTime;
    let _e387 = weatherAge((_e380 / 98496f), (&blendWeather));
    age_7 = (_e387 * 1.14f);
    let _e395 = n_4;
    cloudNormal = _e395;
    let _e397 = uv_31;
    uvC = _e397;
    let _e399 = uv_31;
    uvB = _e399;
    let _e404 = blendWeather;
    let _e406 = blendWeather;
    other = min(_e404, (1f - _e406));
    let _e410 = dir_3;
    let _e412 = layerDist(_e410, 0.00097f);
    cloudT = _e412;
    let _e414 = altitude;
    let _e417 = cloudT;
    let _e420 = cloudT;
    let _e421 = dist_1;
    if ((_e414 > 6050f) || ((_e417 > 0f) && (_e420 < _e421))) {
        {
            let _e425 = eye_3;
            let _e426 = dir_3;
            let _e428 = cloudT;
            spot = (_e425 + (_e426 * max(0f, _e428)));
            let _e433 = spot;
            cloudNormal = normalize(_e433);
            let _e435 = cloudNormal;
            let _e436 = uvmap(_e435);
            pc = _e436;
            let _e438 = p_35;
            let _e439 = L;
            let _e442 = mu_5;
            let _e449 = uvmap(normalize((_e438 + ((_e439 * 0.00106f) / vec3(max(_e442, 0.14f))))));
            shadow_1 = _e449;
            let _e451 = blendWeather;
            if (_e451 > 0.5f) {
                let _e454 = age_7;
                local_28 = _e454.y;
            } else {
                let _e456 = age_7;
                local_28 = _e456.x;
            }
            let _e459 = local_28;
            timeA = _e459;
            let _e461 = pc;
            let _e462 = timeA;
            let _e463 = earthDrift(_e461, _e462);
            uvC = _e463;
            let _e464 = shadow_1;
            let _e465 = timeA;
            let _e466 = earthDrift(_e464, _e465);
            shA = _e466;
            let _e468 = uvC;
            let _e469 = cloudGradient;
            let _e470 = cloud_4(_e468, _e469);
            cover = _e470;
            let _e471 = shA;
            let _e472 = cloudGradient;
            let _e473 = rawCloud(_e471, _e472);
            shade_1 = _e473;
            let _e475 = other;
            if (_e475 > 0.001f) {
                {
                    let _e478 = blendWeather;
                    if (_e478 > 0.5f) {
                        let _e481 = age_7;
                        local_29 = _e481.x;
                    } else {
                        let _e483 = age_7;
                        local_29 = _e483.y;
                    }
                    let _e486 = local_29;
                    timeB = _e486;
                    let _e488 = pc;
                    let _e489 = timeB;
                    let _e490 = earthDrift(_e488, _e489);
                    uvB = _e490;
                    let _e491 = cover;
                    let _e492 = uvB;
                    let _e493 = cloudGradient;
                    let _e494 = cloud_4(_e492, _e493);
                    let _e495 = other;
                    cover = mix(_e491, _e494, _e495);
                    let _e497 = shade_1;
                    let _e498 = shadow_1;
                    let _e499 = timeB;
                    let _e500 = earthDrift(_e498, _e499);
                    let _e501 = cloudGradient;
                    let _e502 = rawCloud(_e500, _e501);
                    let _e503 = other;
                    shade_1 = mix(_e497, _e502, _e503);
                }
            }
            let _e505 = dir_3;
            let _e507 = layerDist(_e505, 0.00187f);
            highT = _e507;
            let _e509 = eye_3;
            let _e510 = dir_3;
            let _e512 = highT;
            let _e517 = uvmap(normalize((_e509 + (_e510 * max(0f, _e512)))));
            top = _e517;
            let _e519 = top;
            let _e520 = timeA;
            let _e521 = highDrift(_e519, _e520);
            high_3 = _e521;
            let _e523 = high_3;
            let _e524 = cloudGradient;
            let _e525 = rawCloud(_e523, _e524);
            cirrus = _e525;
            let _e527 = high_3;
            let _e529 = shadow_1;
            let _e530 = pc;
            let _e534 = cloudGradient;
            let _e535 = rawCloud((_e527 + (1.87f * (_e529 - _e530))), _e534);
            thinShade = _e535;
            let _e537 = other;
            if (_e537 > 0.001f) {
                {
                    let _e540 = top;
                    let _e541 = blendWeather;
                    if (_e541 > 0.5f) {
                        let _e544 = age_7;
                        local_30 = _e544.x;
                    } else {
                        let _e546 = age_7;
                        local_30 = _e546.y;
                    }
                    let _e549 = local_30;
                    let _e550 = highDrift(_e540, _e549);
                    highB = _e550;
                    let _e552 = cirrus;
                    let _e553 = highB;
                    let _e554 = cloudGradient;
                    let _e555 = rawCloud(_e553, _e554);
                    let _e556 = other;
                    cirrus = mix(_e552, _e555, _e556);
                    let _e558 = thinShade;
                    let _e559 = highB;
                    let _e561 = shadow_1;
                    let _e562 = pc;
                    let _e566 = cloudGradient;
                    let _e567 = rawCloud((_e559 + (1.87f * (_e561 - _e562))), _e566);
                    let _e568 = other;
                    thinShade = mix(_e558, _e567, _e568);
                }
            }
            let _e570 = cover;
            let _e574 = cirrus;
            let _e578 = cover;
            let _e582 = sat((_e570 + ((0.234f * smoothstep(0.16f, 0.76f, _e574)) * (1f - _e578))));
            cover = _e582;
            let _e583 = radius;
            let _e586 = cloudNormal;
            let _e587 = fwidth(_e586);
            footprintKm_2 = ((_e583 * 0.001f) * length(_e587));
            let _e591 = pc;
            let _e592 = cycloneOffset(_e591);
            core_2 = _e592;
            let _e594 = core_2;
            let _e596 = core_2;
            if (dot(_e594.xy, _e596.xy) < 1.36f) {
                {
                    let _e601 = core_2;
                    let _e602 = footprintKm_2;
                    let _e603 = cycloneCloud(_e601, _e602);
                    tropical = _e603;
                    let _e604 = cover;
                    let _e605 = tropical;
                    let _e607 = tropical;
                    cover = mix(_e604, _e605.y, _e607.x);
                    let _e610 = shadow_1;
                    let _e611 = cycloneOffset(_e610);
                    let _e612 = footprintKm_2;
                    let _e613 = cycloneCloud(_e611, _e612);
                    dark_3 = _e613;
                    let _e615 = shade_1;
                    let _e616 = dark_3;
                    let _e618 = dark_3;
                    shade_1 = mix(_e615, _e616.y, _e618.x);
                }
            }
            let _e623 = shade_1;
            let _e625 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e623 + (0.114f * _e625)));
        }
    }
    let _e640 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e640)));
    let _e645 = L;
    let _e646 = dir_3;
    h_5 = normalize((_e645 - _e646));
    let _e650 = n_4;
    let _e651 = h_5;
    let _e653 = sat(dot(_e650, _e651));
    let _e658 = n_4;
    let _e659 = h_5;
    let _e661 = sat(dot(_e658, _e659));
    spec = ((pow(_e653, 104f) * 0.55f) + (pow(_e661, 920f) * 0.5f));
    let _e668 = detail_1;
    let _e669 = near;
    if (_e668 && (_e669 > 0.02f)) {
        {
            let _e673 = uv_31;
            let _e681 = surfaceGradient;
            let _e682 = fbm((_e673 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e681);
            chop = _e682;
            let _e684 = spec;
            let _e687 = chop;
            spec = (_e684 * (0.83f + (0.33f * _e687)));
            let _e691 = base;
            let _e693 = chop;
            let _e698 = near;
            base = (_e691 * (1f + (((_e693 - 0.5f) * 0.24f) * _e698)));
        }
    }
    let _e702 = base;
    let _e705 = mu_5;
    let _e706 = sat(_e705);
    let _e711 = sunColor;
    let _e717 = spec;
    let _e719 = water;
    let _e722 = f_5;
    let _e726 = daylight;
    let _e730 = cloudShadow;
    surface = ((((_e702 * (0.63f + (0.59f * sqrt(_e706)))) + ((((_e711 * vec3<f32>(1f, 0.89f, 0.71f)) * _e717) * _e719) * (0.38f + _e722))) * _e726) * (1f - (0.68f * _e730)));
    let _e735 = surface;
    let _e736 = sunColor;
    let _e738 = ambient;
    let _e740 = daylight;
    let _e744 = base;
    let _e748 = night;
    surface = ((((_e735 * _e736) + (_e738 * (1f - _e740))) + (_e744 * 0.038f)) + _e748);
    let _e750 = altitude;
    if (_e750 > 8500f) {
        {
            let _e753 = L;
            let _e754 = cloudNormal;
            cloudSun = dot(_e753, _e754);
            let _e757 = cloudNormal;
            let _e759 = L;
            let _e763 = uvmap(normalize((_e757 + (0.0035f * _e759))));
            let _e764 = cloudNormal;
            let _e765 = uvmap(_e764);
            ld = (_e763 - _e765);
            let _e769 = uvC;
            let _e770 = ld;
            let _e774 = cloudGradient;
            let _e775 = rawCloud((_e769 + (_e770 * 0.4f)), _e774);
            let _e778 = uvC;
            let _e779 = ld;
            let _e783 = cloudGradient;
            let _e784 = rawCloud((_e778 + (_e779 * 1.34f)), _e783);
            ahead = ((0.64f * _e775) + (0.3f * _e784));
            let _e788 = other;
            if (_e788 > 0.001f) {
                let _e791 = ahead;
                let _e793 = uvB;
                let _e794 = ld;
                let _e798 = cloudGradient;
                let _e799 = rawCloud((_e793 + (_e794 * 0.4f)), _e798);
                let _e802 = uvB;
                let _e803 = ld;
                let _e807 = cloudGradient;
                let _e808 = rawCloud((_e802 + (_e803 * 1.34f)), _e807);
                let _e811 = other;
                ahead = mix(_e791, ((0.64f * _e799) + (0.3f * _e808)), _e811);
            }
            let _e815 = cover;
            let _e818 = ahead;
            let _e820 = sat(((0.71f + (0.94f * _e815)) - _e818));
            shading = _e820;
            let _e822 = shading;
            let _e823 = tropical;
            let _e825 = tropical;
            shading = mix(_e822, _e823.z, _e825.x);
            let _e832 = sunColor;
            let _e835 = shading;
            let _e841 = cloudSun;
            let _e842 = sat(_e841);
            let _e847 = sunlit;
            let _e851 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e832 * (0.52f + (0.7f * _e835))) * (0.69f + (0.44f * sqrt(_e842)))), vec3((_e847 * smoothstep(-0.13f, 0.22f, _e851))));
            let _e857 = clouds_1;
            let _e858 = night;
            clouds_1 = (_e857 + (_e858 * 0.18f));
            let _e866 = cover;
            density_2 = (1f - exp((-3.85f * pow(max(0f, _e866), 1.39f))));
            let _e874 = surface;
            let _e875 = clouds_1;
            let _e876 = density_2;
            let _e879 = altitude;
            surface = mix(_e874, _e875, vec3((_e876 * smoothstep(8500f, 27000f, _e879))));
        }
    }
    let _e885 = n_4;
    let _e886 = dir_3;
    let _e889 = sat(-(dot(_e885, _e886)));
    horizon = (1f - _e889);
    let _e895 = horizon;
    airMass = (1f / max(0.045f, (1f - _e895)));
    let _e903 = airMass;
    let _e906 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e903) * min(1f, (_e906 / 20f)))));
    let _e924 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e924)));
    let _e932 = mu_5;
    let _e934 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e932) * _e934);
    let _e941 = scatter;
    let _e942 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e941, vec3(_e942));
    let _e945 = scatter;
    let _e953 = mu_5;
    let _e960 = horizon;
    scatter = (_e945 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e953 + 0.052f))))) * _e960));
    let _e963 = surface;
    let _e964 = scatter;
    let _e965 = skyAmount;
    let _e968 = altitude;
    surface = mix(_e963, _e964, vec3((_e965 * smoothstep(27000f, 98000f, _e968))));
    let _e973 = surface;
    let _e978 = horizon;
    let _e982 = terminator;
    let _e986 = altitude;
    surface = (_e973 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e978, 14f)) * _e982) * smoothstep(27000f, 98000f, _e986)));
    let _e990 = surface;
    return _e990;
}

fn gasRim() -> vec3<f32> {
    let _e152 = mwStorm;
    if (_e152.z > 0f) {
        let _e156 = tint;
        return sqrt(_e156);
    }
    let _e158 = giantType;
    if (_e158 == 1i) {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    let _e165 = giantType;
    if (_e165 == 2i) {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    let _e172 = giantType;
    if (_e172 == 3i) {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    let _e179 = giantType;
    if (_e179 == 4i) {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    let _e186 = giantType;
    if (_e186 == 9i) {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    let _e193 = giantType;
    if (_e193 == 10i) {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    let _e200 = giantType;
    if (_e200 == 11i) {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    let _e207 = giantType;
    if (_e207 > 4i) {
        return vec3<f32>(0.799f, 0.547f, 0.432f);
    }
    return vec3<f32>(0.92f, 0.72f, 0.554f);
}

fn orbitClouds(uv_32: vec2<f32>, p_36: vec3<f32>, mu_6: f32, dist_2: f32) -> vec3<f32> {
    var uv_33: vec2<f32>;
    var p_37: vec3<f32>;
    var mu_7: f32;
    var dist_3: f32;
    var mixer: f32;
    var age_8: vec2<f32>;
    var a_18: vec2<f32>;
    var b_4: vec2<f32>;
    var foot: f32;
    var sheet_10: vec4<f32>;
    var tex_1: vec3<f32>;
    var mapped_2: bool;
    var local_31: vec3<f32>;
    var center_2: vec2<f32> = vec2<f32>(0.3697f, 0.3848f);
    var scale_8: vec2<f32> = vec2<f32>(0.033f, 0.043f);
    var oval_2: vec2<f32>;
    var r_10: f32;
    var rim_1: f32;
    var tracer: vec2<f32>;
    var rotating: vec2<f32>;
    var spot_1: vec3<f32>;
    var red: f32;
    var local_32: f32;
    var lat_7: f32;
    var local_33: f32;
    var local_34: f32;
    var local_35: f32;
    var drift: f32;
    var lon_1: f32;
    var parcel: vec3<f32>;
    var detailCloud: vec2<f32>;
    var detailMask: f32;
    var grain_1: f32;
    var spikes: vec2<f32>;
    var curls: vec2<f32>;
    var knots: vec2<f32>;

    uv_33 = uv_32;
    p_37 = p_36;
    mu_7 = mu_6;
    dist_3 = dist_2;
    let _e163 = giantAges((&mixer));
    age_8 = _e163;
    let _e165 = uv_33;
    let _e166 = age_8;
    let _e168 = belt(_e165, _e166.x);
    a_18 = _e168;
    let _e170 = uv_33;
    let _e171 = age_8;
    let _e173 = belt(_e170, _e171.y);
    b_4 = _e173;
    let _e175 = p_37;
    let _e177 = fwidth(normalize(_e175));
    foot = length(_e177);
    let _e180 = a_18;
    let _e181 = foot;
    let _e182 = cloudSheet(_e180, _e181);
    sheet_10 = _e182;
    let _e184 = mixer;
    if (_e184 > 0.001f) {
        let _e187 = sheet_10;
        let _e188 = b_4;
        let _e189 = foot;
        let _e190 = cloudSheet(_e188, _e189);
        let _e191 = mixer;
        sheet_10 = mix(_e187, _e190, vec4(_e191));
    }
    let _e195 = giantType;
    if (_e195 == 0i) {
        {
            let _e199 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e199).x > 1i);
            let _e205 = mapped_2;
            if _e205 {
                let _e206 = a_18;
                let _e207 = readMap(pv_albedo_texture, pv_albedo_sampler, _e206);
                let _e209 = b_4;
                let _e210 = readMap(pv_albedo_texture, pv_albedo_sampler, _e209);
                let _e212 = mixer;
                local_31 = mix(_e207.xyz, _e210.xyz, vec3(_e212));
            } else {
                let _e215 = uv_33;
                let _e216 = sheet_10;
                let _e217 = mu_7;
                let _e218 = giantDeck(_e215, _e216, _e217);
                local_31 = _e218;
            }
            let _e220 = local_31;
            tex_1 = _e220;
            let _e229 = uv_33;
            let _e230 = center_2;
            let _e231 = scale_8;
            let _e232 = stormOffset(_e229, _e230, _e231);
            oval_2 = _e232;
            let _e234 = oval_2;
            r_10 = length(_e234);
            let _e239 = r_10;
            let _e244 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e239) * (1f - smoothstep(0.82f, 1.22f, _e244)));
            let _e249 = weatherTime;
            let _e254 = turn(((-(_e249) / dayLength) * 1.0471976f));
            let _e255 = oval_2;
            tracer = (_e254 * _e255);
            let _e258 = center_2;
            let _e259 = tracer;
            let _e260 = scale_8;
            rotating = (_e258 + (_e259 * _e260));
            let _e264 = rotating;
            let _e265 = readMap(pv_albedo_texture, pv_albedo_sampler, _e264);
            spot_1 = _e265.xyz;
            let _e268 = mapped_2;
            if _e268 {
                let _e269 = tex_1;
                let _e270 = spot_1;
                let _e271 = rim_1;
                tex_1 = mix(_e269, _e270, vec3(_e271));
            }
            let _e277 = r_10;
            let _e279 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e277 + (0.09f * _e279.z))));
            let _e286 = tex_1;
            let _e293 = sheet_10;
            let _e298 = red;
            let _e299 = mapped_2;
            if _e299 {
                local_32 = 0.29f;
            } else {
                local_32 = 1f;
            }
            let _e303 = local_32;
            tex_1 = mix(_e286, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e293.y))), vec3((_e298 * _e303)));
            let _e307 = tex_1;
            let _e308 = oval_2;
            let _e309 = foot;
            let _e310 = redSpotCloud(_e307, _e308, _e309);
            tex_1 = _e310;
            let _e315 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e315 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e327 = tex_1;
            let _e330 = sheet_10;
            let _e335 = sheet_10;
            tex_1 = (_e327 * ((1f + (0.136f * _e330.y)) + (0.106f * _e335.z)));
        }
    } else {
        let _e340 = uv_33;
        let _e341 = sheet_10;
        let _e342 = mu_7;
        let _e343 = giantDeck(_e340, _e341, _e342);
        tex_1 = _e343;
    }
    let _e344 = foot;
    if (_e344 < 0.0026f) {
        {
            let _e347 = uv_33;
            let _e352 = sheet_10;
            lat_7 = mix(((_e347.y - 0.5f) * PI), _e352.x, 0.109f);
            let _e357 = giantType;
            if (_e357 == 3i) {
                local_35 = -153f;
            } else {
                let _e362 = giantType;
                if (_e362 == 2i) {
                    local_34 = -51f;
                } else {
                    let _e367 = giantType;
                    let _e370 = giantType;
                    if ((_e367 == 4i) || (_e370 == 10i)) {
                        local_33 = 1070f;
                    } else {
                        local_33 = 77f;
                    }
                    let _e377 = local_33;
                    local_34 = _e377;
                }
                let _e379 = local_34;
                local_35 = _e379;
            }
            let _e381 = local_35;
            drift = _e381;
            let _e383 = uv_33;
            let _e385 = weatherTime;
            let _e386 = drift;
            let _e391 = radius;
            lon_1 = (_e383.x - fract(((_e385 * _e386) / (6.2831855f * _e391))));
            let _e397 = lon_1;
            let _e398 = parallelCircle(_e397);
            let _e399 = lat_7;
            let _e401 = (_e398 * cos(_e399));
            let _e402 = lat_7;
            parcel = vec3<f32>(_e401.x, _e401.y, _e402);
            let _e407 = parcel;
            let _e410 = sheet_10;
            let _e411 = _e410.yz;
            let _e412 = sheet_10;
            let _e420 = turbulentPair(((_e407 * 962f) + (vec3<f32>(_e411.x, _e411.y, _e412.w) * 1.72f)));
            detailCloud = _e420;
            let _e425 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e425));
            let _e429 = detailCloud;
            grain_1 = (_e429.x * 0.176f);
            let _e434 = foot;
            if (_e434 < 0.0004f) {
                {
                    let _e437 = parcel;
                    let _e441 = detailCloud;
                    let _e442 = detailCloud;
                    let _e449 = turbulentPair(((_e437 * 4380f) + (2.8f * vec3<f32>(_e441.x, _e441.y, _e442.y))));
                    spikes = _e449;
                    let _e451 = grain_1;
                    let _e452 = spikes;
                    let _e456 = detailCloud;
                    let _e464 = foot;
                    grain_1 = (_e451 + (((_e452.y * 0.221f) + (_e456.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e464))));
                    let _e469 = foot;
                    if (_e469 < 0.00008f) {
                        {
                            let _e472 = parcel;
                            let _e476 = spikes;
                            let _e477 = detailCloud;
                            let _e484 = turbulentPair(((_e472 * 17400f) + (1.9f * vec3<f32>(_e476.x, _e476.y, _e477.x))));
                            curls = _e484;
                            let _e486 = grain_1;
                            let _e488 = curls;
                            let _e492 = curls;
                            let _e499 = foot;
                            grain_1 = (_e486 + (((0.203f * _e488.x) + (0.16f * _e492.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e499))));
                            let _e504 = detail_1;
                            let _e505 = foot;
                            if (_e504 && (_e505 < 0.000016f)) {
                                {
                                    let _e509 = parcel;
                                    let _e513 = curls;
                                    let _e514 = spikes;
                                    let _e521 = turbulentPair(((_e509 * 67400f) + (2.1f * vec3<f32>(_e513.x, _e513.y, _e514.x))));
                                    knots = _e521;
                                    let _e523 = grain_1;
                                    let _e525 = knots;
                                    let _e529 = knots;
                                    let _e536 = foot;
                                    grain_1 = (_e523 + (((0.174f * _e525.y) + (0.103f * _e529.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e536))));
                                }
                            }
                        }
                    }
                }
            }
            let _e541 = tex_1;
            let _e543 = grain_1;
            let _e544 = detailMask;
            let _e551 = dist_3;
            tex_1 = (_e541 * (1f + ((_e543 * _e544) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e551)))))));
        }
    }
    let _e561 = tex_1;
    return max(vec3(0.016f), _e561);
}

fn jupiter(dir_4: vec3<f32>, p_38: vec3<f32>, n_5: vec3<f32>, uv_34: vec2<f32>, dist_4: f32, mu_8: f32) -> vec3<f32> {
    var dir_5: vec3<f32>;
    var p_39: vec3<f32>;
    var n_6: vec3<f32>;
    var uv_35: vec2<f32>;
    var dist_5: f32;
    var mu_9: f32;
    var tex_2: vec3<f32>;
    var sun: f32;
    var edge: f32;
    var exposureDay: f32;
    var col_1: vec3<f32>;
    var rim_2: vec3<f32>;

    dir_5 = dir_4;
    p_39 = p_38;
    n_6 = n_5;
    uv_35 = uv_34;
    dist_5 = dist_4;
    mu_9 = mu_8;
    let _e164 = uv_35;
    let _e165 = p_39;
    let _e166 = mu_9;
    let _e167 = dist_5;
    let _e168 = orbitClouds(_e164, _e165, _e166, _e167);
    tex_2 = _e168;
    let _e170 = sunlit;
    let _e174 = mu_9;
    sun = (_e170 * smoothstep(-0.128f, 0.175f, _e174));
    let _e179 = n_6;
    let _e180 = dir_5;
    let _e183 = sat(-(dot(_e179, _e180)));
    edge = pow((1f - _e183), 2.24f);
    let _e190 = mu_9;
    let _e191 = sat(_e190);
    exposureDay = (0.385f + (0.702f * sqrt(_e191)));
    let _e196 = tex_2;
    let _e205 = exposureDay;
    let _e207 = sun;
    col_1 = (_e196 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e205), vec3(_e207)));
    let _e212 = mwStorm;
    if (_e212.z > 0f) {
        {
            let _e216 = col_1;
            let _e223 = mwStorm;
            let _e229 = tex_2;
            col_1 = (_e216 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e223.w)) * (1.12f - (0.52f * _e229.x))));
        }
    } else {
        let _e235 = giantType;
        if (_e235 == 4i) {
            {
                let _e238 = tex_2;
                let _e241 = sun;
                col_1 = (_e238 * (0.46f + (0.46f * _e241)));
                let _e245 = col_1;
                let _e250 = mu_9;
                let _e251 = sat(_e250);
                let _e253 = sun;
                col_1 = (_e245 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e251) * _e253));
            }
        } else {
            let _e256 = giantType;
            if (_e256 == 10i) {
                {
                    let _e259 = col_1;
                    let _e266 = sun;
                    col_1 = (_e259 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e266))));
                }
            } else {
                let _e271 = giantType;
                let _e274 = giantType;
                if ((_e271 >= 5i) && (_e274 <= 8i)) {
                    {
                        let _e278 = col_1;
                        let _e285 = giantType;
                        let _e294 = tex_2;
                        col_1 = (_e278 + ((vec3<f32>(0.184f, 0.048f, 0.013f) * (0.47f + (0.23f * f32((_e285 - 5i))))) * (1.17f - (0.67f * _e294.x))));
                    }
                }
            }
        }
    }
    let _e300 = gasRim();
    rim_2 = _e300;
    let _e302 = col_1;
    let _e303 = rim_2;
    let _e306 = sun;
    let _e310 = edge;
    col_1 = mix(_e302, (_e303 * (0.104f + (0.827f * _e306))), vec3((_e310 * 0.56f)));
    let _e315 = col_1;
    let _e316 = rim_2;
    let _e319 = edge;
    let _e323 = sun;
    col_1 = (_e315 + (((_e316 * 0.24f) * pow(_e319, 4f)) * _e323));
    let _e326 = col_1;
    return _e326;
}

fn rock(dir_6: vec3<f32>, n_7: vec3<f32>, uv_36: vec2<f32>, dist_6: f32, mu_10: f32) -> vec3<f32> {
    var dir_7: vec3<f32>;
    var n_8: vec3<f32>;
    var uv_37: vec2<f32>;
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
    var local_36: f32;
    var term: f32;
    var fresnel: f32;
    var col_2: vec3<f32>;
    var hot: f32;

    dir_7 = dir_6;
    n_8 = n_7;
    uv_37 = uv_36;
    dist_7 = dist_6;
    mu_11 = mu_10;
    let _e162 = uv_37;
    let _e163 = readMap(pv_albedo_texture, pv_albedo_sampler, _e162);
    a_19 = _e163.xyz;
    let _e169 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e169));
    let _e173 = n_8;
    let _e177 = n_8;
    east_1 = normalize((vec3<f32>(-(_e173.z), 0f, _e177.x) + vec3(0.000001f)));
    let _e185 = n_8;
    let _e188 = n_8;
    let _e192 = n_8;
    let _e194 = n_8;
    let _e198 = n_8;
    let _e201 = n_8;
    north = normalize(vec3<f32>((-(_e185.x) * _e188.y), (1f - (_e192.y * _e194.y)), (-(_e198.z) * _e201.y)));
    let _e213 = uv_37;
    let _e221 = tile(_e213, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e221;
    if false {
        {
            let _e226 = uv_37;
            let _e227 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e226);
            let _e229 = detailMap_2;
            let _e231 = localW;
            slope = mix(_e227.xy, _e229.xy, vec2(_e231));
            let _e235 = slope;
            grad = ((_e235 - vec2(0.502f)) * 2.83f);
            let _e241 = a_19;
            let _e247 = detailMap_2;
            let _e249 = localW;
            albedoValue = mix(dot(_e241, vec3<f32>(0.3f, 0.57f, 0.13f)), _e247.z, _e249);
            let _e252 = albedoValue;
            a_19 = (vec3(_e252) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e259 = uv_37;
            let _e260 = texel;
            let _e265 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e259 + vec2<f32>(_e260.x, 0f)));
            let _e267 = a_19;
            let _e270 = uv_37;
            let _e272 = texel;
            let _e276 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e270 + vec2<f32>(0f, _e272.y)));
            let _e278 = a_19;
            grad = (vec2<f32>((_e265.y - _e267.y), (_e276.y - _e278.y)) * 0.78f);
            let _e284 = a_19;
            let _e285 = detailMap_2;
            let _e287 = localW;
            a_19 = mix(_e284, _e285.xyz, vec3(_e287));
            if false {
                let _e303 = a_19;
                a_19 = max(vec3(0.015f), (((_e303 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e313 = uv_37;
    let _e318 = fbm_1((_e313 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e318;
    let _e320 = uv_37;
    let _e325 = rockNoise;
    let _e330 = fbm_1(((_e320 * vec2<f32>(7150f, 3575f)) + vec2((_e325 * 0.9f))));
    terrain = _e330;
    let _e332 = a_19;
    let _e334 = terrain;
    let _e338 = near_1;
    let _e344 = rockNoise;
    let _e349 = near_1;
    a_19 = (_e332 * ((1f + ((_e334 - 0.5f) * (0.17f + (_e338 * 0.5f)))) + (((_e344 - 0.5f) * 0.31f) * _e349)));
    let _e353 = n_8;
    let _e354 = east_1;
    let _e355 = grad;
    let _e359 = north;
    let _e360 = grad;
    materialN = normalize(((_e353 - (_e354 * _e355.x)) - (_e359 * _e360.y)));
    let _e369 = detail_1;
    if (false && _e369) {
        {
            let _e371 = uv_37;
            let _e376 = fbm_1((_e371 * vec2<f32>(5450f, 2725f)));
            ejecta = _e376;
            let _e378 = a_19;
            let _e381 = ejecta;
            a_19 = (_e378 * (0.9f + (0.2f * _e381)));
        }
    }
    let _e385 = light;
    let _e386 = materialN;
    diff_1 = dot(_e385, _e386);
    let _e393 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e393 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e404 = mu_11;
    let _e406 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e404) * _e406);
    let _e411 = diff_1;
    let _e415 = diff_1;
    let _e419 = dir_7;
    let _e420 = n_8;
    let _e427 = sat(((1.68f * max(0f, _e411)) / ((max(0f, _e415) - min(-0.03f, dot(_e419, _e420))) + 0.01f)));
    lunar = _e427;
    let _e429 = diff_1;
    let _e430 = sat(_e429);
    let _e432 = lunar;
    if false {
        local_36 = 0.43f;
    } else {
        local_36 = 0.18f;
    }
    let _e439 = local_36;
    term = mix(sqrt(_e430), _e432, _e439);
    if false {
        let _e445 = term;
        let _e450 = grad;
        term = (_e445 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e450)))));
    }
    let _e457 = dir_7;
    let _e458 = n_8;
    let _e461 = sat(-(dot(_e457, _e458)));
    fresnel = pow((1f - _e461), 3f);
    if false {
        {
            let _e471 = a_19;
            let _e478 = a_19;
            a_19 = ((max(vec3(0.015f), (_e471 - vec3(0.27f))) * 1.23f) + (min(_e478, vec3(0.27f)) * 0.96f));
            let _e485 = a_19;
            a_19 = (pow(_e485, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e494 = a_19;
            let _e502 = a_19;
            let _e504 = a_19;
            a_19 = mix(_e494, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e502.x - _e504.y)))));
        }
    }
    if true {
        let _e514 = a_19;
        let _e520 = a_19;
        let _e529 = a_19;
        a_19 = mix((_e514 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e520 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e529.y)) * 0.81f)));
    }
    if false {
        let _e540 = a_19;
        a_19 = (_e540 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    if false {
        let _e549 = a_19;
        a_19 = (_e549 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e555 = a_19;
    let _e556 = night_1;
    let _e558 = sun_1;
    let _e560 = term;
    col_2 = (_e555 * (_e556 + (((1.14f * _e558) * _e560) * vec3<f32>(1.04f, 1f, 0.96f))));
    if false {
        {
            let _e576 = a_19;
            let _e582 = terrain;
            let _e583 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e576.y)) * smoothstep(0.49f, 0.68f, (_e582 + (_e583 * 0.16f))));
            let _e590 = col_2;
            let _e595 = hot;
            col_2 = (_e590 + (vec3<f32>(1f, 0.215f, 0.026f) * _e595));
            let _e598 = col_2;
            let _e603 = fresnel;
            let _e605 = sun_1;
            col_2 = (_e598 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e603) * _e605) * 0.6f));
        }
    }
    let _e610 = col_2;
    return _e610;
}

fn mistColor() -> vec3<f32> {
    var local_37: vec3<f32>;
    var local_38: vec3<f32>;

    let _e152 = frontierType;
    if (_e152 == 1i) {
        local_38 = vec3<f32>(0.54f, 0.77f, 0.94f);
    } else {
        let _e159 = frontierType;
        if (_e159 == 2i) {
            local_37 = vec3<f32>(0.77f, 0.861f, 0.925f);
        } else {
            local_37 = vec3<f32>(0.955f, 0.765f, 0.59f);
        }
        let _e171 = local_37;
        local_38 = _e171;
    }
    let _e173 = local_38;
    return _e173;
}

fn skyColor() -> vec3<f32> {
    var local_39: vec3<f32>;
    var local_40: vec3<f32>;

    let _e152 = frontierType;
    if (_e152 == 1i) {
        local_40 = vec3<f32>(0.094f, 0.373f, 0.647f);
    } else {
        let _e159 = frontierType;
        if (_e159 == 2i) {
            local_39 = vec3<f32>(0.212f, 0.379f, 0.549f);
        } else {
            local_39 = vec3<f32>(0.295f, 0.47f, 0.68f);
        }
        let _e171 = local_39;
        local_40 = _e171;
    }
    let _e173 = local_40;
    return _e173;
}

fn daylight_1(mu_12: f32) -> f32 {
    var mu_13: f32;
    var local_41: f32;
    var local_42: f32;
    var r_11: f32;

    mu_13 = mu_12;
    let _e154 = frontierType;
    if (_e154 == 1i) {
        local_42 = 0.35f;
    } else {
        let _e158 = frontierType;
        if (_e158 == 2i) {
            local_41 = 0.16f;
        } else {
            local_41 = 0.11f;
        }
        let _e164 = local_41;
        local_42 = _e164;
    }
    let _e166 = local_42;
    r_11 = _e166;
    let _e168 = r_11;
    let _e170 = r_11;
    let _e173 = mu_13;
    return smoothstep(-(_e168), (_e170 * 0.88f), _e173);
}

fn illuminant(mu_14: f32) -> vec3<f32> {
    var mu_15: f32;

    mu_15 = mu_14;
    let _e165 = mu_15;
    return mix(vec3<f32>(1f, 0.51f, 0.255f), vec3<f32>(1.02f, 0.98f, 0.955f), vec3(smoothstep(-0.19f, 0.25f, _e165)));
}

fn frontierLimb(rd: vec3<f32>, mu_16: f32, height_2: f32) -> vec4<f32> {
    var rd_1: vec3<f32>;
    var mu_17: f32;
    var height_3: f32;
    var local_43: f32;
    var local_44: f32;
    var depth: f32;
    var day_1: f32;
    var dusk_1: f32;
    var bloom: f32;
    var sky: vec3<f32>;
    var optical: f32;

    rd_1 = rd;
    mu_17 = mu_16;
    height_3 = height_2;
    let _e158 = height_3;
    let _e159 = frontierType;
    if (_e159 == 1i) {
        local_44 = 7950f;
    } else {
        let _e163 = frontierType;
        if (_e163 == 2i) {
            local_43 = 6780f;
        } else {
            local_43 = 8850f;
        }
        let _e169 = local_43;
        local_44 = _e169;
    }
    let _e171 = local_44;
    depth = (_e158 / _e171);
    let _e174 = mu_17;
    let _e177 = daylight_1((_e174 + 0.065f));
    day_1 = _e177;
    let _e179 = mu_17;
    dusk_1 = exp((-(abs((_e179 + 0.076f))) * 8f));
    let _e188 = rd_1;
    let _e189 = light;
    let _e191 = sat(dot(_e188, _e189));
    bloom = pow(_e191, 3f);
    let _e195 = skyColor();
    let _e196 = mistColor();
    let _e197 = depth;
    sky = mix(_e195, _e196, vec3(exp((-(_e197) * 0.58f))));
    let _e205 = sky;
    let _e208 = day_1;
    sky = (_e205 * (0.046f + (0.95f * _e208)));
    let _e212 = sky;
    let _e217 = dusk_1;
    let _e219 = depth;
    sky = (_e212 + ((vec3<f32>(0.94f, 0.32f, 0.066f) * _e217) * exp((-(_e219) * 0.39f))));
    let _e226 = sky;
    let _e231 = day_1;
    let _e233 = bloom;
    let _e235 = depth;
    sky = (_e226 + (((vec3<f32>(0.76f, 0.37f, 0.18f) * _e231) * _e233) * exp((-(_e235) * 0.62f))));
    let _e245 = depth;
    optical = (1f - exp((-5.4f * exp((-(_e245) * 0.96f)))));
    let _e254 = sky;
    let _e255 = optical;
    let _e258 = day_1;
    return vec4<f32>(_e254.x, _e254.y, _e254.z, (_e255 * (0.67f + (0.33f * _e258))));
}

fn windUV(uv_38: vec2<f32>, age_9: f32) -> vec2<f32> {
    var uv_39: vec2<f32>;
    var age_10: f32;
    var phi_2: f32;
    var lon_2: f32;
    var t_8: f32;
    var local_45: f32;
    var local_46: f32;
    var belt_3: f32;
    var local_47: f32;
    var local_48: f32;
    var speed_1: f32;
    var jet_2: vec2<f32>;
    var q_10: vec2<f32>;

    uv_39 = uv_38;
    age_10 = age_9;
    let _e156 = uv_39;
    phi_2 = (PI * (_e156.y - 0.5f));
    let _e165 = uv_39;
    lon_2 = (6.2831855f * _e165.x);
    let _e169 = weatherTime;
    t_8 = (_e169 / dayLength);
    let _e172 = frontierType;
    if (_e172 == 1i) {
        let _e175 = phi_2;
        local_46 = sin((_e175 * 9f));
    } else {
        let _e179 = frontierType;
        if (_e179 == 2i) {
            let _e183 = phi_2;
            local_45 = cos((13f * _e183));
        } else {
            let _e187 = phi_2;
            local_45 = cos((7f * _e187));
        }
        let _e191 = local_45;
        local_46 = _e191;
    }
    let _e193 = local_46;
    belt_3 = _e193;
    let _e195 = frontierType;
    if (_e195 == 1i) {
        local_48 = 0.152f;
    } else {
        let _e199 = frontierType;
        if (_e199 == 2i) {
            local_47 = 0.084f;
        } else {
            local_47 = 0.046f;
        }
        let _e205 = local_47;
        local_48 = _e205;
    }
    let _e207 = local_48;
    speed_1 = _e207;
    let _e209 = speed_1;
    let _e211 = belt_3;
    let _e214 = phi_2;
    let _e223 = lon_2;
    let _e225 = phi_2;
    let _e229 = t_8;
    jet_2 = vec2<f32>((_e209 * ((0.7f * _e211) + (0.31f * cos((_e214 * 24f))))), (0.023f * cos((((2f * _e223) + (_e225 * 2f)) + _e229))));
    let _e235 = uv_39;
    let _e236 = jet_2;
    let _e237 = age_10;
    q_10 = (_e235 - (_e236 * _e237));
    let _e242 = q_10;
    let _e246 = phi_2;
    let _e248 = lon_2;
    let _e250 = t_8;
    q_10.y = (_e242.y + (0.0016f * cos((((18f * _e246) + _e248) + (_e250 * 1.7f)))));
    let _e258 = q_10;
    let _e262 = phi_2;
    let _e265 = lon_2;
    let _e268 = t_8;
    q_10.x = (_e258.x + (0.0031f * sin((((6f * _e262) + (2f * _e265)) + (_e268 * 0.6f)))));
    let _e275 = q_10;
    let _e282 = age_10;
    let _e286 = vortex(_e275, vec2<f32>(0.159f, 0.653f), vec2<f32>(0.05f, 0.088f), (-(_e282) * 3.1f));
    q_10 = _e286;
    let _e287 = q_10;
    let _e294 = age_10;
    let _e297 = vortex(_e287, vec2<f32>(0.734f, 0.356f), vec2<f32>(0.06f, 0.099f), (_e294 * 2.7f));
    q_10 = _e297;
    let _e298 = q_10;
    return _e298;
}

fn tracer_1(q_11: vec2<f32>) -> f32 {
    var q_12: vec2<f32>;
    var a_20: f32;
    var sharp: f32;
    var field: vec2<f32>;
    var cell_2: f32;
    var small: f32;

    q_12 = q_11;
    let _e154 = q_12;
    let _e155 = readMap(pv_albedo_texture, pv_albedo_sampler, _e154);
    a_20 = _e155.z;
    let _e161 = q_12;
    let _e164 = fwidth((_e161 * 900f));
    sharp = (1f - smoothstep(0.035f, 0.48f, length(_e164)));
    let _e169 = sharp;
    if (_e169 > 0.001f) {
        {
            let _e172 = q_12;
            field = (_e172 * vec2<f32>(4600f, 2300f));
            let _e178 = field;
            let _e179 = fbm_1(_e178);
            cell_2 = _e179;
            let _e181 = field;
            let _e184 = cell_2;
            let _e187 = cell_2;
            let _e193 = fbm_1(((_e181 * 5.2f) + vec2<f32>((_e184 * 3.1f), (-(_e187) * 2.3f))));
            small = _e193;
            let _e195 = a_20;
            let _e196 = sharp;
            let _e197 = cell_2;
            let _e202 = small;
            a_20 = (_e195 + (_e196 * (((_e197 - 0.5f) * 0.49f) + ((_e202 - 0.5f) * 0.27f))));
        }
    }
    let _e210 = a_20;
    let _e211 = sat(_e210);
    return _e211;
}

fn cover_1(uv_40: vec2<f32>, age_11: vec2<f32>, blend: f32) -> f32 {
    var uv_41: vec2<f32>;
    var age_12: vec2<f32>;
    var blend_1: f32;
    var a_21: f32;
    var local_49: f32;
    var local_50: f32;
    var local_51: f32;
    var local_52: f32;

    uv_41 = uv_40;
    age_12 = age_11;
    blend_1 = blend;
    let _e158 = uv_41;
    let _e159 = age_12;
    let _e161 = windUV(_e158, _e159.x);
    let _e162 = tracer_1(_e161);
    a_21 = _e162;
    let _e164 = blend_1;
    if (_e164 > 0.001f) {
        let _e167 = a_21;
        let _e168 = uv_41;
        let _e169 = age_12;
        let _e171 = windUV(_e168, _e169.y);
        let _e172 = tracer_1(_e171);
        let _e173 = blend_1;
        a_21 = mix(_e167, _e172, _e173);
    }
    let _e175 = frontierType;
    if (_e175 == 1i) {
        local_50 = 0.22f;
    } else {
        let _e179 = frontierType;
        if (_e179 == 2i) {
            local_49 = 0.31f;
        } else {
            local_49 = 0.46f;
        }
        let _e185 = local_49;
        local_50 = _e185;
    }
    let _e187 = local_50;
    let _e188 = frontierType;
    if (_e188 == 1i) {
        local_52 = 0.938f;
    } else {
        let _e192 = frontierType;
        if (_e192 == 2i) {
            local_51 = 0.9f;
        } else {
            local_51 = 0.985f;
        }
        let _e198 = local_51;
        local_52 = _e198;
    }
    let _e200 = local_52;
    let _e201 = a_21;
    return smoothstep(_e187, _e200, _e201);
}

fn frontierSurface(dir_8: vec3<f32>, p_40: vec3<f32>, n_9: vec3<f32>, uv_42: vec2<f32>, dist_8: f32, mu_18: f32) -> vec3<f32> {
    var dir_9: vec3<f32>;
    var p_41: vec3<f32>;
    var n_10: vec3<f32>;
    var uv_43: vec2<f32>;
    var dist_9: f32;
    var mu_19: f32;
    var km: f32;
    var local_53: f32;
    var day_2: f32;
    var grazing: f32;
    var base_1: vec3<f32>;
    var east_2: vec3<f32>;
    var north_1: vec3<f32>;
    var warm: vec3<f32>;
    var stone: vec3<f32>;
    var plane: vec2<f32>;
    var medium: f32;
    var micro: f32;
    var dust_1: f32;
    var texel_1: vec2<f32>;
    var height_4: f32;
    var pigment: f32;
    var green: f32;
    var foam: f32 = 0f;
    var phase_4: f32;
    var crest: f32;
    var resolved: f32;
    var gradient_16: vec3<f32>;
    var choppy: vec3<f32>;
    var wave_2: vec3<f32>;
    var glint: f32;
    var sheen: f32;
    var dx: vec2<f32>;
    var dy: vec2<f32>;
    var sx: f32;
    var sy: f32;
    var ridge: f32;
    var local_54: f32;
    var normal: vec3<f32>;
    var direct_1: f32;
    var ice_3: f32;
    var shade_2: f32;
    var strata: f32;
    var salt: f32;
    var cavity: f32;
    var ambient_1: vec3<f32>;
    var mixing_1: f32;
    var ages: vec2<f32>;
    var local_55: f32;
    var local_56: f32;
    var shell_2: f32;
    var tCloud: f32;
    var local_57: f32;
    var cloudN: vec3<f32>;
    var uvC_1: vec2<f32>;
    var cloud_5: f32;
    var uvS: vec2<f32>;
    var shade_3: f32;
    var toward: vec2<f32>;
    var slope_1: f32;
    var cloudDay: f32;
    var high_4: f32;
    var cirrus_1: f32;
    var cloudColor: vec3<f32>;
    var density_3: f32;
    var face: f32;
    var shading_1: f32;
    var cold: vec3<f32>;
    var local_58: vec3<f32>;
    var local_59: f32;
    var lofty: f32;
    var local_60: f32;
    var local_61: f32;
    var local_62: f32;
    var optical_1: f32;
    var air: vec3<f32>;
    var local_63: f32;

    dir_9 = dir_8;
    p_41 = p_40;
    n_10 = n_9;
    uv_43 = uv_42;
    dist_9 = dist_8;
    mu_19 = mu_18;
    let _e164 = dist_9;
    let _e165 = radius;
    km = ((_e164 * _e165) * 0.001f);
    let _e173 = km;
    local_53 = (1f - smoothstep(80f, 1600f, _e173));
    let _e177 = mu_19;
    let _e178 = daylight_1(_e177);
    day_2 = _e178;
    let _e181 = n_10;
    let _e182 = dir_9;
    let _e185 = sat(-(dot(_e181, _e182)));
    grazing = (1f - _e185);
    let _e188 = uv_43;
    let _e189 = readMap(pv_albedo_texture, pv_albedo_sampler, _e188);
    base_1 = _e189.xyz;
    let _e192 = n_10;
    let _e196 = n_10;
    east_2 = normalize(vec3<f32>(-(_e192.z), 0.000001f, _e196.x));
    let _e201 = east_2;
    let _e202 = n_10;
    north_1 = normalize(cross(_e201, _e202));
    let _e206 = mu_19;
    let _e207 = illuminant(_e206);
    warm = _e207;
    let _e210 = uv_43;
    plane = (_e210 * vec2<f32>(2f, 1f));
    let _e216 = plane;
    let _e219 = base_1;
    let _e225 = fbm_1(((_e216 * 3730f) + vec2((_e219.y * 0.57f))));
    medium = _e225;
    let _e227 = plane;
    let _e233 = medium;
    let _e238 = fbm_1(((_e227 * 31600f) + ((vec2<f32>(1f, 0.54f) * _e233) * 2.6f)));
    micro = _e238;
    let _e240 = medium;
    let _e245 = micro;
    dust_1 = (((_e240 - 0.5f) * 0.22f) + ((_e245 - 0.5f) * 0.26f));
    let _e254 = textureDimensions(pv_albedo_texture, 0i);
    texel_1 = (vec2(1f) / vec2<f32>(vec2<i32>(_e254)));
    let _e260 = base_1;
    let _e263 = dust_1;
    height_4 = (_e260.y + (0.095f * _e263));
    let _e267 = base_1;
    let _e269 = dust_1;
    pigment = (_e267.x + _e269);
    let _e272 = frontierType;
    if (_e272 == 1i) {
        {
            let _e277 = pigment;
            green = smoothstep(0.22f, 0.91f, _e277);
            let _e288 = green;
            stone = mix(vec3<f32>(0.006f, 0.053f, 0.162f), vec3<f32>(0.015f, 0.315f, 0.413f), vec3((_e288 * 0.81f)));
            let _e293 = stone;
            let _e298 = height_4;
            stone = (_e293 + (vec3<f32>(0.024f, 0.068f, 0.054f) * _e298));
            let _e303 = n_10;
            let _e304 = radius;
            let _e306 = tideAxis;
            let _e308 = tidePhase;
            phase_4 = (dot((_e303 * _e304), _e306) + _e308);
            let _e313 = phase_4;
            crest = (0.5f + (0.5f * cos(_e313)));
            let _e321 = phase_4;
            let _e322 = fwidth(_e321);
            let _e328 = km;
            resolved = ((1f - smoothstep(0.24f, 1.66f, _e322)) * (1f - smoothstep(42f, 340f, _e328)));
            let _e333 = tideAxis;
            let _e334 = tideForm;
            let _e339 = tideForm;
            let _e342 = phase_4;
            let _e345 = crest;
            let _e346 = tideForm;
            gradient_16 = (((((_e333 * _e334.x) * 0.5f) * _e339.y) * sin(_e342)) * pow(_e345, (_e346.y - 1f)));
            let _e354 = micro;
            let _e358 = east_2;
            let _e361 = medium;
            let _e365 = north_1;
            choppy = (((0.019f * (_e354 - 0.5f)) * _e358) + ((0.028f * (_e361 - 0.5f)) * _e365));
            let _e369 = n_10;
            let _e370 = resolved;
            let _e371 = gradient_16;
            let _e372 = n_10;
            let _e373 = n_10;
            let _e374 = gradient_16;
            let _e378 = choppy;
            wave_2 = normalize((_e369 + (_e370 * ((_e371 - (_e372 * dot(_e373, _e374))) + _e378))));
            let _e384 = wave_2;
            let _e385 = light;
            let _e386 = dir_9;
            let _e390 = sat(dot(_e384, normalize((_e385 - _e386))));
            glint = _e390;
            let _e392 = glint;
            let _e397 = glint;
            let _e403 = glint;
            sheen = (((pow(_e392, 26f) * 0.37f) + (pow(_e397, 268f) * 0.46f)) + (pow(_e403, 1320f) * 0.8f));
            let _e410 = crest;
            let _e411 = tideForm;
            let _e416 = resolved;
            let _e420 = micro;
            foam = ((pow(_e410, (_e411.y * 4f)) * _e416) * smoothstep(0.21f, 0.76f, _e420));
            let _e423 = stone;
            let _e428 = foam;
            stone = mix(_e423, vec3<f32>(0.54f, 0.79f, 0.87f), vec3((_e428 * 0.49f)));
            let _e433 = stone;
            let _e435 = day_2;
            let _e438 = wave_2;
            let _e439 = light;
            let _e441 = sat(dot(_e438, _e439));
            stone = (_e433 * (0.11f + (_e435 * (0.59f + (0.47f * sqrt(_e441))))));
            let _e448 = stone;
            let _e453 = day_2;
            let _e455 = sheen;
            let _e459 = grazing;
            let _e465 = height_4;
            let _e469 = dust_1;
            stone = (_e448 + ((((vec3<f32>(1f, 0.835f, 0.61f) * _e453) * _e455) * (0.51f + (0.91f * _e459))) * ((0.42f + (0.64f * _e465)) + (0.35f * _e469))));
            let _e474 = stone;
            let _e475 = skyColor();
            let _e478 = grazing;
            let _e486 = day_2;
            stone = (_e474 + ((_e475 * (0.029f + (0.28f * pow(_e478, 4f)))) * (0.1f + (0.9f * _e486))));
        }
    } else {
        {
            let _e491 = texel_1;
            dx = vec2<f32>(_e491.x, 0f);
            let _e497 = texel_1;
            dy = vec2<f32>(0f, _e497.y);
            let _e501 = uv_43;
            let _e502 = dx;
            let _e504 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e501 + _e502));
            let _e506 = uv_43;
            let _e507 = dx;
            let _e509 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e506 - _e507));
            sx = (_e504.y - _e509.y);
            let _e513 = uv_43;
            let _e514 = dy;
            let _e516 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e513 + _e514));
            let _e518 = uv_43;
            let _e519 = dy;
            let _e521 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e518 - _e519));
            sy = (_e516.y - _e521.y);
            let _e525 = sx;
            let _e526 = sy;
            ridge = length(vec2<f32>(_e525, _e526));
            let _e530 = n_10;
            let _e531 = east_2;
            let _e532 = sx;
            let _e534 = north_1;
            let _e535 = sy;
            let _e538 = frontierType;
            if (_e538 == 2i) {
                local_54 = 2.45f;
            } else {
                local_54 = 2.96f;
            }
            let _e544 = local_54;
            normal = normalize((_e530 - (((_e531 * _e532) + (_e534 * _e535)) * _e544)));
            let _e549 = normal;
            let _e550 = light;
            let _e552 = sat(dot(_e549, _e550));
            direct_1 = _e552;
            let _e554 = frontierType;
            if (_e554 == 2i) {
                {
                    let _e560 = pigment;
                    let _e563 = height_4;
                    let _e567 = medium;
                    ice_3 = smoothstep(0.108f, 0.79f, (((0.58f * _e560) + (0.29f * _e563)) + (0.14f * _e567)));
                    let _e582 = pigment;
                    stone = mix(vec3<f32>(0.019f, 0.084f, 0.144f), vec3<f32>(0.275f, 0.472f, 0.561f), vec3(smoothstep(0.032f, 0.42f, _e582)));
                    let _e586 = stone;
                    let _e591 = ice_3;
                    stone = mix(_e586, vec3<f32>(0.817f, 0.891f, 0.921f), vec3(_e591));
                    let _e594 = stone;
                    let _e602 = ridge;
                    stone = mix(_e594, vec3<f32>(0.14f, 0.211f, 0.277f), vec3((0.73f * smoothstep(0.17f, 0.48f, _e602))));
                    let _e607 = stone;
                    let _e612 = micro;
                    let _e616 = local_53;
                    stone = (_e607 + ((vec3<f32>(0.12f, 0.157f, 0.18f) * (_e612 - 0.46f)) * _e616));
                    let _e619 = stone;
                    let _e624 = normal;
                    let _e625 = light;
                    let _e626 = dir_9;
                    let _e630 = sat(dot(_e624, normalize((_e625 - _e626))));
                    let _e635 = ice_3;
                    stone = (_e619 + ((vec3<f32>(0.15f, 0.19f, 0.25f) * pow(_e630, 112f)) * (1f - _e635)));
                }
            } else {
                {
                    let _e641 = pigment;
                    shade_2 = smoothstep(0.12f, 0.77f, _e641);
                    let _e652 = shade_2;
                    stone = mix(vec3<f32>(0.185f, 0.092f, 0.073f), vec3<f32>(0.65f, 0.296f, 0.143f), vec3(_e652));
                    let _e655 = stone;
                    let _e662 = pigment;
                    stone = mix(_e655, vec3<f32>(0.927f, 0.73f, 0.507f), vec3(smoothstep(0.51f, 0.89f, _e662)));
                    let _e666 = stone;
                    let _e674 = ridge;
                    stone = mix(_e666, vec3<f32>(0.339f, 0.142f, 0.082f), vec3((0.59f * smoothstep(0.18f, 0.48f, _e674))));
                    let _e679 = height_4;
                    let _e683 = medium;
                    strata = sin(((_e679 * 99f) + (7.2f * _e683)));
                    let _e688 = stone;
                    let _e691 = strata;
                    let _e695 = micro;
                    stone = (_e688 * ((0.94f + (0.08f * _e691)) + (0.19f * _e695)));
                    let _e702 = height_4;
                    let _e707 = pigment;
                    salt = (smoothstep(0.66f, 0.93f, (1f - _e702)) * smoothstep(0.53f, 0.87f, _e707));
                    let _e711 = stone;
                    let _e716 = salt;
                    stone = mix(_e711, vec3<f32>(0.94f, 0.874f, 0.736f), vec3((_e716 * 0.71f)));
                }
            }
            let _e725 = ridge;
            cavity = (1f - (0.44f * smoothstep(0.117f, 0.44f, _e725)));
            let _e730 = skyColor();
            let _e733 = day_2;
            ambient_1 = (_e730 * (0.09f + (0.23f * _e733)));
            let _e738 = stone;
            let _e739 = cavity;
            let _e740 = ambient_1;
            let _e741 = day_2;
            let _e744 = direct_1;
            let _e749 = warm;
            stone = (_e738 * (_e739 * (_e740 + ((_e741 * (0.34f + (0.87f * sqrt(_e744)))) * _e749))));
        }
    }
    let _e755 = weatherTime;
    let _e759 = weatherAge((_e755 / dayLength), (&mixing_1));
    ages = _e759;
    let _e761 = frontierType;
    if (_e761 == 2i) {
        local_56 = 8600f;
    } else {
        let _e765 = frontierType;
        if (_e765 == 1i) {
            local_55 = 5900f;
        } else {
            local_55 = 7100f;
        }
        let _e771 = local_55;
        local_56 = _e771;
    }
    let _e773 = local_56;
    let _e774 = radius;
    shell_2 = (_e773 / _e774);
    let _e777 = dir_9;
    let _e778 = shell_2;
    let _e779 = layerDist(_e777, _e778);
    tCloud = _e779;
    let _e781 = eye_3;
    let _e782 = dir_9;
    let _e783 = tCloud;
    if (_e783 > 0f) {
        let _e786 = tCloud;
        local_57 = _e786;
    } else {
        let _e787 = dist_9;
        local_57 = _e787;
    }
    let _e789 = local_57;
    cloudN = normalize((_e781 + (_e782 * _e789)));
    let _e794 = cloudN;
    let _e795 = uvmap(_e794);
    uvC_1 = _e795;
    let _e797 = uvC_1;
    let _e798 = ages;
    let _e799 = mixing_1;
    let _e800 = cover_1(_e797, _e798, _e799);
    cloud_5 = _e800;
    let _e802 = p_41;
    let _e803 = light;
    let _e804 = shell_2;
    let _e806 = mu_19;
    let _e812 = uvmap(normalize((_e802 + (_e803 * (_e804 / max(0.22f, _e806))))));
    uvS = _e812;
    let _e814 = uvS;
    let _e815 = ages;
    let _e816 = mixing_1;
    let _e817 = cover_1(_e814, _e815, _e816);
    shade_3 = _e817;
    let _e819 = cloudN;
    let _e820 = light;
    let _e825 = uvmap(normalize((_e819 + (_e820 * 0.005f))));
    toward = _e825;
    let _e827 = cloud_5;
    let _e828 = toward;
    let _e829 = ages;
    let _e830 = mixing_1;
    let _e831 = cover_1(_e828, _e829, _e830);
    slope_1 = (_e827 - _e831);
    let _e834 = light;
    let _e835 = cloudN;
    let _e839 = daylight_1((dot(_e834, _e835) + 0.044f));
    cloudDay = _e839;
    let _e841 = uvC_1;
    let _e842 = weatherTime;
    let _e848 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e841 - vec2<f32>((_e842 * 0.00000142f), 0.035f)));
    high_4 = _e848.z;
    let _e853 = high_4;
    let _e857 = medium;
    cirrus_1 = (smoothstep(0.42f, 0.91f, _e853) * smoothstep(0.43f, 0.72f, _e857));
    let _e863 = frontierType;
    if (_e863 == 2i) {
        {
            let _e868 = slope_1;
            let _e872 = cloud_5;
            let _e876 = micro;
            let _e881 = sat((((0.54f + (1.14f * _e868)) + (0.33f * _e872)) + (0.24f * (_e876 - 0.5f))));
            face = _e881;
            let _e891 = face;
            cloudColor = mix(vec3<f32>(0.28f, 0.413f, 0.567f), vec3<f32>(0.956f, 0.966f, 0.963f), vec3(_e891));
            let _e894 = cloudColor;
            let _e896 = cloudDay;
            let _e899 = mu_19;
            let _e900 = sat(_e899);
            let _e905 = warm;
            cloudColor = (_e894 * (vec3(0.056f) + ((_e896 * (0.77f + (0.31f * sqrt(_e900)))) * _e905)));
            let _e912 = cloud_5;
            density_3 = (smoothstep(0.068f, 0.83f, _e912) * 0.957f);
        }
    } else {
        {
            let _e917 = slope_1;
            let _e921 = cloud_5;
            let _e926 = medium;
            let _e931 = sat((((0.51f + (_e917 * 0.81f)) + (_e921 * 0.29f)) + (0.27f * (_e926 - 0.5f))));
            shading_1 = _e931;
            let _e941 = shading_1;
            cold = mix(vec3<f32>(0.25f, 0.36f, 0.484f), vec3<f32>(0.996f, 0.984f, 0.973f), vec3(_e941));
            let _e945 = frontierType;
            if (_e945 == 1i) {
                let _e948 = cold;
                local_58 = _e948;
            } else {
                let _e949 = cold;
                local_58 = (_e949 * vec3<f32>(1.07f, 0.914f, 0.78f));
            }
            let _e956 = local_58;
            cloudColor = _e956;
            let _e957 = cloudColor;
            let _e959 = cloudDay;
            let _e962 = mu_19;
            let _e963 = sat(_e962);
            let _e968 = warm;
            cloudColor = (_e957 * (vec3(0.056f) + ((_e959 * (0.73f + (0.47f * sqrt(_e963)))) * _e968)));
            let _e976 = cloud_5;
            let _e982 = frontierType;
            if (_e982 == 1i) {
                local_59 = 1f;
            } else {
                local_59 = 0.62f;
            }
            let _e988 = local_59;
            density_3 = ((1f - exp((-2.87f * pow(_e976, 1.46f)))) * _e988);
        }
    }
    let _e992 = altitude;
    lofty = smoothstep(5300f, 19100f, _e992);
    let _e995 = stone;
    let _e998 = shade_3;
    let _e1000 = lofty;
    stone = (_e995 * (1f - ((0.55f * _e998) * _e1000)));
    let _e1004 = stone;
    let _e1005 = cloudColor;
    let _e1006 = density_3;
    let _e1007 = lofty;
    stone = mix(_e1004, _e1005, vec3((_e1006 * _e1007)));
    let _e1011 = stone;
    let _e1018 = cloudDay;
    let _e1022 = cirrus_1;
    let _e1023 = frontierType;
    if (_e1023 == 2i) {
        local_60 = 0.32f;
    } else {
        local_60 = 0.23f;
    }
    let _e1029 = local_60;
    let _e1031 = lofty;
    stone = mix(_e1011, (vec3<f32>(0.835f, 0.89f, 0.939f) * (0.057f + (0.96f * _e1018))), vec3(((_e1022 * _e1029) * _e1031)));
    let _e1036 = frontierType;
    if (_e1036 == 2i) {
        local_62 = 0.124f;
    } else {
        let _e1040 = frontierType;
        if (_e1040 == 1i) {
            local_61 = 0.115f;
        } else {
            local_61 = 0.093f;
        }
        let _e1046 = local_61;
        local_62 = _e1046;
    }
    let _e1048 = local_62;
    let _e1051 = km;
    let _e1058 = grazing;
    optical_1 = (1f - exp(((-(_e1048) * min(1f, (_e1051 / 17f))) / max(0.052f, (1f - _e1058)))));
    let _e1065 = skyColor();
    let _e1066 = mistColor();
    let _e1069 = grazing;
    air = mix(_e1065, _e1066, vec3(smoothstep(0.64f, 1f, _e1069)));
    let _e1074 = air;
    let _e1077 = mu_19;
    let _e1080 = daylight_1((_e1077 + 0.05f));
    air = (_e1074 * (0.065f + (0.93f * _e1080)));
    let _e1084 = air;
    let _e1091 = mu_19;
    let _e1098 = grazing;
    air = (_e1084 + ((vec3<f32>(0.61f, 0.248f, 0.057f) * exp((-9f * abs((_e1091 + 0.09f))))) * _e1098));
    let _e1101 = air;
    let _e1106 = grazing;
    let _e1110 = day_2;
    let _e1112 = frontierType;
    if (_e1112 == 2i) {
        let _e1117 = altitude;
        local_63 = smoothstep(18000f, 88000f, _e1117);
    } else {
        local_63 = 1f;
    }
    let _e1121 = local_63;
    air = (_e1101 + (((vec3<f32>(0.11f, 0.18f, 0.23f) * pow(_e1106, 11f)) * _e1110) * _e1121));
    let _e1124 = stone;
    let _e1125 = air;
    let _e1126 = optical_1;
    return mix(_e1124, _e1125, vec3(_e1126));
}

fn shelfMap(foot_1: vec3<f32>) -> vec2<f32> {
    var foot_2: vec3<f32>;

    foot_2 = foot_1;
    let _e154 = foot_2;
    let _e157 = foot_2;
    let _e161 = foot_2;
    let _e164 = foot_2;
    return vec2<f32>((_e154.x + (0.44f * _e157.y)), (_e161.z + (0.23f * _e164.y)));
}

fn iceField(p_42: vec3<f32>, r_12: f32, weatherHere: f32, mist: ptr<function, f32>) -> f32 {
    var p_43: vec3<f32>;
    var r_13: f32;
    var weatherHere_1: f32;
    var z_1: f32;
    var foot_3: vec3<f32>;
    var q_13: vec2<f32>;
    var bank: vec2<f32>;
    var tier: vec4<f32>;
    var finger: vec4<f32>;
    var cloud_6: f32;
    var shear: vec2<f32>;
    var shard: vec4<f32>;
    var neck: f32;
    var pendant: f32;
    var reach: f32;
    var upper: f32;
    var lower: f32;
    var face_1: f32;
    var depth_1: f32;
    var edge_1: f32;
    var fine_2: f32;
    var stratum: f32;
    var veil_1: f32;
    var plumes: f32;
    var thread_1: f32;

    p_43 = p_42;
    r_13 = r_12;
    weatherHere_1 = weatherHere;
    let _e159 = p_43;
    let _e161 = r_13;
    z_1 = (length(_e159) - _e161);
    let _e164 = p_43;
    let _e165 = r_13;
    let _e166 = r_13;
    let _e167 = z_1;
    foot_3 = (_e164 * (_e165 / (_e166 + _e167)));
    let _e172 = foot_3;
    let _e173 = shelfMap(_e172);
    q_13 = _e173;
    let _e175 = foot_3;
    let _e179 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e175 * 0.011f), 0f);
    bank = _e179.xy;
    let _e182 = q_13;
    let _e185 = bank;
    let _e195 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e182 * 0.195f) + vec2((_e185.y * 0.57f))) / vec2(256f)), 0f);
    tier = _e195;
    let _e197 = q_13;
    let _e202 = tier;
    let _e211 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e197 * vec2<f32>(0.83f, 0.58f)) + (_e202.xy * 0.92f)) / vec2(256f)), 0f);
    finger = _e211;
    let _e214 = bank;
    let _e218 = bank;
    let _e223 = tier;
    let _e228 = tier;
    let _e233 = weatherHere_1;
    cloud_6 = (((((0.34f * _e214.x) + (0.21f * _e218.y)) + (0.32f * _e223.x)) + (0.13f * _e228.y)) + (0.12f * (_e233 - 0.5f)));
    let _e244 = z_1;
    shear = (vec2<f32>(0.51f, -0.36f) * max(0f, (_e244 - 4.6f)));
    let _e250 = q_13;
    let _e255 = finger;
    let _e260 = shear;
    let _e266 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((((_e250 * vec2<f32>(2.83f, 1.65f)) + (_e255.xz * 1.14f)) + _e260) / vec2(256f)), 0f);
    shard = _e266;
    let _e268 = bank;
    let _e272 = tier;
    let _e277 = finger;
    neck = (((_e268.y * 0.29f) + (_e272.w * 0.39f)) + (_e277.x * 0.32f));
    let _e286 = finger;
    let _e295 = shard;
    pendant = ((0.69f * (1f - abs(((2f * _e286.z) - 1f)))) + (0.31f * _e295.y));
    let _e301 = neck;
    let _e305 = sat(((1.92f * _e301) - 0.38f));
    reach = _e305;
    let _e309 = tier;
    let _e314 = bank;
    let _e319 = finger;
    let _e324 = shard;
    upper = ((((7.05f + (2.39f * _e309.z)) + (0.88f * _e314.y)) + (1.06f * _e319.y)) + (0.58f * _e324.w));
    let _e331 = reach;
    let _e335 = pendant;
    let _e339 = finger;
    let _e344 = shard;
    lower = ((((6.78f - (2.87f * _e331)) - (1.31f * _e335)) - (0.58f * _e339.y)) - (0.38f * _e344.z));
    let _e349 = cloud_6;
    let _e355 = z_1;
    let _e361 = finger;
    let _e368 = shard;
    face_1 = (((((_e349 - 0.563f) * 13f) + (0.46f * (_e355 - 5.8f))) + (0.81f * (_e361.x - 0.5f))) + (0.47f * (_e368.w - 0.5f)));
    let _e375 = z_1;
    let _e376 = lower;
    let _e378 = upper;
    let _e379 = z_1;
    let _e382 = face_1;
    depth_1 = min(min((_e375 - _e376), (_e378 - _e379)), _e382);
    let _e388 = depth_1;
    edge_1 = smoothstep(-1.43f, 0.17f, _e388);
    let _e394 = depth_1;
    let _e398 = shard;
    fine_2 = (smoothstep(-2.31f, 0f, _e394) * (0.22f + (0.78f * _e398.x)));
    let _e404 = z_1;
    let _e407 = bank;
    let _e414 = tier;
    stratum = abs((((_e404 - 6.2f) - ((_e407.y - 0.5f) * 2.87f)) - ((_e414.z - 0.5f) * 1.33f)));
    let _e426 = stratum;
    let _e431 = finger;
    veil_1 = ((1f - smoothstep(0.19f, 1.83f, _e426)) * (0.31f + (0.69f * _e431.w)));
    let _e437 = z_1;
    let _e440 = tier;
    let _e447 = bank;
    plumes = abs((((_e437 - 4.37f) - ((_e440.y - 0.5f) * 1.13f)) - ((_e447.y - 0.5f) * 0.81f)));
    let _e459 = plumes;
    let _e464 = finger;
    thread_1 = ((1f - smoothstep(0.03f, 0.93f, _e459)) * smoothstep(0.27f, 0.83f, _e464.z));
    let _e470 = edge_1;
    let _e473 = fine_2;
    let _e477 = veil_1;
    let _e481 = thread_1;
    (*mist) = ((((0.14f * _e470) + (0.23f * _e473)) + (0.145f * _e477)) + (0.203f * _e481));
    let _e484 = depth_1;
    return _e484;
}

fn iceDepth(p_44: vec3<f32>, r_14: f32, weatherHere_2: f32) -> f32 {
    var p_45: vec3<f32>;
    var r_15: f32;
    var weatherHere_3: f32;
    var mist_1: f32;

    p_45 = p_44;
    r_15 = r_14;
    weatherHere_3 = weatherHere_2;
    let _e159 = p_45;
    let _e160 = r_15;
    let _e161 = weatherHere_3;
    let _e164 = iceField(_e159, _e160, _e161, (&mist_1));
    return _e164;
}

fn iceBanks(rd_2: vec3<f32>, h_6: f32, r_16: f32, nearKm: f32, farKm: f32, weatherHere_4: f32, day_3: f32, dusk_2: f32) -> vec4<f32> {
    var rd_3: vec3<f32>;
    var h_7: f32;
    var r_17: f32;
    var nearKm_1: f32;
    var farKm_1: f32;
    var weatherHere_5: f32;
    var day_4: f32;
    var dusk_3: f32;
    var drift_1: mat2x2<f32>;
    var origin_3: vec3<f32>;
    var sun_2: vec3<f32>;
    var cs: f32;
    var glow: f32;
    var haze_1: vec3<f32>;
    var local_64: i32;
    var steps: i32;
    var optical_2: f32 = 0f;
    var distanceKm_3: f32;
    var last: f32;
    var depth_2: f32 = -2f;
    var hazeHere: f32 = 0f;
    var edge_2: f32 = 0f;
    var fogScale: f32;
    var i_3: i32 = 0i;
    var local_65: f32;
    var lo: f32;
    var t_9: f32;
    var j: i32 = 0i;
    var mid_2: f32;
    var transmission: f32;
    var crystal: vec3<f32>;
    var paint_3: vec3<f32>;
    var opacity: f32;
    var p_46: vec3<f32>;
    var z_2: f32;
    var up: vec3<f32>;
    var q_14: vec2<f32>;
    var nearShade: f32;
    var farShade: f32;
    var local_66: f32;
    var thickness: f32;
    var frostDepth: f32;
    var penumbra: f32;
    var scatter_1: f32;
    var frost: vec2<f32>;
    var veil_2: vec4<f32>;
    var grain_2: vec4<f32>;
    var fluting: f32;
    var fineScale: f32;
    var thread_2: vec4<f32>;
    var vane: f32;
    var rime: f32;
    var rim_3: f32;
    var diffuse: f32;
    var col_3: vec3<f32>;
    var weight_1: f32;

    rd_3 = rd_2;
    h_7 = h_6;
    r_17 = r_16;
    nearKm_1 = nearKm;
    farKm_1 = farKm;
    weatherHere_5 = weatherHere_4;
    day_4 = day_3;
    dusk_3 = dusk_2;
    let _e168 = weatherTime;
    let _e171 = r_17;
    let _e174 = turn((-(_e168) * (0.014f / _e171)));
    drift_1 = _e174;
    let _e176 = eye_3;
    let _e178 = r_17;
    let _e179 = h_7;
    origin_3 = (normalize(_e176) * (_e178 + _e179));
    let _e183 = light;
    sun_2 = _e183;
    let _e185 = origin_3;
    let _e187 = drift_1;
    let _e188 = origin_3;
    let _e190 = (_e187 * _e188.xz);
    origin_3.x = _e190.x;
    origin_3.z = _e190.y;
    let _e195 = rd_3;
    let _e197 = drift_1;
    let _e198 = rd_3;
    let _e200 = (_e197 * _e198.xz);
    rd_3.x = _e200.x;
    rd_3.z = _e200.y;
    let _e205 = sun_2;
    let _e207 = drift_1;
    let _e208 = sun_2;
    let _e210 = (_e207 * _e208.xz);
    sun_2.x = _e210.x;
    sun_2.z = _e210.y;
    let _e215 = rd_3;
    let _e216 = sun_2;
    let _e218 = sat(dot(_e215, _e216));
    cs = _e218;
    let _e220 = cs;
    let _e225 = cs;
    glow = ((pow(_e220, 4f) * 0.36f) + (pow(_e225, 20f) * 0.52f));
    let _e232 = mistColor();
    let _e237 = glow;
    haze_1 = (_e232 + (vec3<f32>(0.16f, 0.104f, 0.045f) * _e237));
    let _e241 = detail_1;
    if _e241 {
        local_64 = 29i;
    } else {
        local_64 = 19i;
    }
    let _e245 = local_64;
    steps = _e245;
    let _e249 = nearKm_1;
    distanceKm_3 = _e249;
    let _e251 = nearKm_1;
    last = _e251;
    let _e264 = cs;
    fogScale = (0.391f - (0.216f * smoothstep(0.78f, 0.97f, _e264)));
    loop {
        let _e271 = i_3;
        if !((_e271 < 29i)) {
            break;
        }
        {
            let _e278 = i_3;
            let _e279 = steps;
            let _e281 = distanceKm_3;
            let _e282 = farKm_1;
            if ((_e278 >= _e279) || (_e281 >= _e282)) {
                break;
            }
            let _e285 = origin_3;
            let _e286 = rd_3;
            let _e287 = distanceKm_3;
            let _e290 = r_17;
            let _e291 = weatherHere_5;
            let _e294 = iceField((_e285 + (_e286 * _e287)), _e290, _e291, (&edge_2));
            depth_2 = _e294;
            let _e295 = depth_2;
            if (_e295 > 0f) {
                break;
            }
            let _e298 = optical_2;
            let _e299 = edge_2;
            let _e300 = hazeHere;
            let _e304 = distanceKm_3;
            let _e305 = last;
            optical_2 = (_e298 + (((_e299 + _e300) * 0.5f) * (_e304 - _e305)));
            let _e309 = edge_2;
            hazeHere = _e309;
            let _e310 = distanceKm_3;
            last = _e310;
            let _e311 = distanceKm_3;
            let _e312 = detail_1;
            if _e312 {
                local_65 = 0.206f;
            } else {
                local_65 = 0.32f;
            }
            let _e316 = local_65;
            let _e317 = distanceKm_3;
            let _e321 = depth_2;
            distanceKm_3 = (_e311 + max((_e316 + (_e317 * 0.023f)), (-(_e321) * 0.51f)));
        }
        continuing {
            let _e275 = i_3;
            i_3 = (_e275 + 1i);
        }
    }
    let _e327 = depth_2;
    let _e330 = distanceKm_3;
    let _e331 = last;
    if ((_e327 > 0f) && (_e330 > _e331)) {
        {
            let _e334 = last;
            lo = _e334;
            let _e336 = distanceKm_3;
            t_9 = _e336;
            loop {
                let _e340 = j;
                if !((_e340 < 5i)) {
                    break;
                }
                {
                    let _e348 = lo;
                    let _e349 = t_9;
                    mid_2 = (0.5f * (_e348 + _e349));
                    let _e353 = origin_3;
                    let _e354 = rd_3;
                    let _e355 = mid_2;
                    let _e358 = r_17;
                    let _e359 = weatherHere_5;
                    let _e360 = iceDepth((_e353 + (_e354 * _e355)), _e358, _e359);
                    if (_e360 > 0f) {
                        let _e363 = mid_2;
                        t_9 = _e363;
                    } else {
                        let _e364 = mid_2;
                        lo = _e364;
                    }
                }
                continuing {
                    let _e344 = j;
                    j = (_e344 + 1i);
                }
            }
            let _e365 = t_9;
            distanceKm_3 = _e365;
            let _e366 = optical_2;
            let _e367 = edge_2;
            let _e368 = hazeHere;
            let _e372 = distanceKm_3;
            let _e373 = last;
            optical_2 = (_e366 + (((_e367 + _e368) * 0.5f) * (_e372 - _e373)));
        }
    }
    let _e377 = optical_2;
    let _e379 = fogScale;
    transmission = exp((-(_e377) * _e379));
    let _e391 = glow;
    crystal = (vec3<f32>(0.66f, 0.764f, 0.854f) + (vec3<f32>(0.228f, 0.177f, 0.125f) * _e391));
    let _e395 = crystal;
    let _e397 = transmission;
    paint_3 = (_e395 * (1f - _e397));
    let _e402 = transmission;
    opacity = (1f - _e402);
    let _e405 = depth_2;
    if (_e405 > 0f) {
        {
            let _e408 = origin_3;
            let _e409 = rd_3;
            let _e410 = distanceKm_3;
            p_46 = (_e408 + (_e409 * _e410));
            let _e414 = p_46;
            let _e416 = r_17;
            z_2 = (length(_e414) - _e416);
            let _e419 = p_46;
            let _e420 = r_17;
            let _e421 = z_2;
            up = (_e419 / vec3((_e420 + _e421)));
            let _e426 = up;
            let _e427 = r_17;
            let _e429 = shelfMap((_e426 * _e427));
            q_14 = _e429;
            let _e431 = p_46;
            let _e432 = sun_2;
            let _e436 = r_17;
            let _e437 = weatherHere_5;
            let _e438 = iceDepth((_e431 + (_e432 * 0.38f)), _e436, _e437);
            nearShade = _e438;
            let _e440 = p_46;
            let _e441 = sun_2;
            let _e445 = r_17;
            let _e446 = weatherHere_5;
            let _e447 = iceDepth((_e440 + (_e441 * 2.15f)), _e445, _e446);
            farShade = _e447;
            let _e450 = nearShade;
            let _e454 = sat((0.49f - (_e450 * 1.12f)));
            local_66 = _e454;
            let _e456 = p_46;
            let _e457 = rd_3;
            let _e461 = r_17;
            let _e462 = weatherHere_5;
            let _e463 = iceDepth((_e456 + (_e457 * 0.79f)), _e461, _e462);
            thickness = _e463;
            let _e468 = thickness;
            frostDepth = smoothstep(-0.39f, 0.33f, _e468);
            let _e472 = farShade;
            let _e476 = sat((0.44f - (_e472 * 0.33f)));
            penumbra = _e476;
            let _e478 = z_2;
            let _e483 = sat(((_e478 - 2.45f) * 0.106f));
            scatter_1 = _e483;
            let _e485 = p_46;
            let _e489 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e485 * 0.093f), 0f);
            frost = _e489.xy;
            let _e492 = q_14;
            let _e500 = z_2;
            let _e503 = frost;
            let _e509 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((((_e492 * vec2<f32>(2.15f, 4.7f)) + (vec2<f32>(0.57f, 0.023f) * _e500)) + _e503) / vec2(256f)), 0f);
            veil_2 = _e509;
            let _e511 = q_14;
            let _e519 = z_2;
            let _e522 = veil_2;
            let _e531 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((((_e511 * vec2<f32>(9.8f, 17f)) + (vec2<f32>(0.39f, 0.75f) * _e519)) + (_e522.xy * 1.41f)) / vec2(256f)), 0.35f);
            grain_2 = _e531;
            let _e534 = veil_2;
            fluting = (1f - abs(((_e534.w * 2f) - 1f)));
            let _e543 = distanceKm_3;
            fineScale = clamp(((_e543 * 0.07f) - 0.34f), 0f, 2f);
            let _e552 = q_14;
            let _e560 = z_2;
            let _e564 = grain_2;
            let _e571 = fineScale;
            let _e572 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((((_e552 * vec2<f32>(34.8f, 56.7f)) + (vec2<f32>(3.2f, 0.37f) * _e560)) + (1.17f * _e564.xz)) / vec2(256f)), _e571);
            thread_2 = _e572;
            let _e574 = thread_2;
            vane = abs(((_e574.z * 2f) - 1f));
            let _e582 = p_46;
            let _e585 = frost;
            let _e591 = fineScale;
            let _e592 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e582 * 0.65f) + vec3((_e585.x * 0.082f))), _e591);
            rime = _e592.y;
            let _e595 = frost;
            let _e599 = veil_2;
            let _e604 = grain_2;
            let _e609 = fluting;
            let _e614 = rime;
            rim_3 = (((((_e595.y * 0.42f) + (_e599.x * 0.23f)) + (_e604.y * 0.12f)) + (_e609 * 0.11f)) + (0.12f * _e614));
            let _e619 = local_66;
            let _e622 = penumbra;
            let _e626 = scatter_1;
            let _e630 = rim_3;
            let _e635 = sat(((((0.38f * _e619) + (0.43f * _e622)) + (0.28f * _e626)) + (0.63f * (_e630 - 0.46f))));
            diffuse = _e635;
            let _e645 = diffuse;
            col_3 = mix(vec3<f32>(0.056f, 0.118f, 0.185f), vec3<f32>(0.61f, 0.745f, 0.809f), vec3(_e645));
            let _e649 = col_3;
            let _e654 = diffuse;
            let _e655 = diffuse;
            let _e657 = glow;
            let _e660 = penumbra;
            col_3 = (_e649 + (vec3<f32>(0.353f, 0.259f, 0.196f) * ((_e654 * _e655) + ((_e657 * 0.42f) * _e660))));
            let _e665 = col_3;
            let _e670 = vane;
            let _e676 = grain_2;
            col_3 = (_e665 + ((vec3<f32>(0.092f, 0.116f, 0.127f) * (_e670 - 0.52f)) * (0.31f + (0.63f * _e676.x))));
            let _e682 = col_3;
            let _e687 = frost;
            let _e693 = veil_2;
            let _e700 = grain_2;
            col_3 = (_e682 + (vec3<f32>(0.37f, 0.4f, 0.452f) * ((((_e687.x - 0.5f) * 0.49f) + ((_e693.x - 0.5f) * 0.23f)) + ((_e700.z - 0.5f) * 0.18f))));
            let _e709 = col_3;
            let _e714 = rime;
            let _e720 = distanceKm_3;
            col_3 = (_e709 + ((vec3<f32>(0.18f, 0.185f, 0.193f) * (_e714 - 0.5f)) / vec3((1f + (0.45f * _e720)))));
            let _e726 = crystal;
            let _e727 = col_3;
            let _e730 = frostDepth;
            col_3 = mix(_e726, _e727, vec3((0.671f + (0.329f * _e730))));
            let _e735 = col_3;
            let _e736 = haze_1;
            let _e738 = distanceKm_3;
            col_3 = mix(_e735, _e736, vec3((1f - exp((-(_e738) * 0.024f)))));
            let _e746 = crystal;
            let _e747 = col_3;
            let _e750 = distanceKm_3;
            col_3 = mix(_e746, _e747, vec3(smoothstep(0.02f, 1.54f, _e750)));
            let _e754 = transmission;
            let _e757 = frostDepth;
            weight_1 = (_e754 * (0.39f + (0.607f * _e757)));
            let _e762 = paint_3;
            let _e763 = col_3;
            let _e764 = weight_1;
            paint_3 = (_e762 + (_e763 * _e764));
            let _e767 = opacity;
            let _e768 = weight_1;
            opacity = (_e767 + _e768);
        }
    }
    let _e770 = paint_3;
    let _e773 = day_4;
    paint_3 = (_e770 * (0.052f + (0.99f * _e773)));
    let _e777 = paint_3;
    let _e778 = dusk_3;
    let _e784 = opacity;
    paint_3 = (_e777 + ((_e778 * vec3<f32>(0.32f, 0.147f, 0.041f)) * _e784));
    let _e787 = paint_3;
    let _e788 = opacity;
    return vec4<f32>(_e787.x, _e787.y, _e787.z, _e788);
}

fn frontierAir(rd_4: vec3<f32>, col_4: vec3<f32>, hit: bool, dist_10: f32, alpha_1: ptr<function, f32>) -> vec3<f32> {
    var rd_5: vec3<f32>;
    var col_5: vec3<f32>;
    var hit_1: bool;
    var dist_11: f32;
    var r_18: f32;
    var h_8: f32;
    var stop: f32;
    var n_11: vec3<f32>;
    var vertical: f32;
    var sunEl: f32;
    var ca: f32;
    var day_5: f32;
    var dusk_4: f32;
    var local_67: f32;
    var local_68: f32;
    var veil_3: f32;
    var horizon_1: f32;
    var amount: f32;
    var elevation: f32;
    var horizonAir: f32;
    var high_5: vec3<f32>;
    var sky_1: vec3<f32>;
    var glare: f32;
    var optical_3: f32;
    var depth_3: f32;
    var haze_2: f32;
    var air_1: f32;
    var sky_2: vec3<f32>;
    var a_22: f32;
    var local_69: f32;
    var local_70: f32;
    var clearHole: f32;
    var local_71: f32;
    var glow_1: f32;
    var mist_2: vec3<f32>;
    var local_72: f32;
    var influence: f32;
    var local_73: f32;
    var local_74: f32;
    var base_2: f32;
    var local_75: f32;
    var local_76: f32;
    var top_1: f32;
    var lo_1: f32;
    var along_2: f32;
    var outer_2: f32;
    var start: f32;
    var local_77: f32;
    var end: f32;
    var inner: f32;
    var w_5: f32;
    var ages_1: vec2<f32>;
    var pc_1: vec2<f32>;
    var weatherHere_6: f32;
    var bank_1: vec4<f32>;
    var behind: f32;
    var east_3: vec3<f32>;
    var local_78: f32;
    var wind_1: vec3<f32>;
    var jitter: vec4<f32>;
    var fade_1: f32 = 0f;
    var lit: vec3<f32> = vec3(0f);
    var local_79: i32;
    var samples: i32;
    var stepKm: f32;
    var mip_3: f32;
    var massWeight: f32;
    var i_4: i32 = 0i;
    var t_10: f32;
    var distanceKm_4: f32;
    var level: f32;
    var p_47: vec3<f32>;
    var shape_1: vec2<f32>;
    var lift: f32;
    var mass: f32;
    var fingers: f32;
    var curve: f32;
    var strength_1: f32;
    var cloudTop: f32;
    var edge_3: f32;
    var density_4: f32;
    var shade_4: f32;
    var penumbra_1: f32;
    var diffuse_1: f32;
    var paint_4: vec3<f32>;
    var local_80: vec3<f32>;
    var local_81: f32;
    var coverage: f32;
    var through: f32;
    var a_23: f32;

    rd_5 = rd_4;
    col_5 = col_4;
    hit_1 = hit;
    dist_11 = dist_10;
    let _e161 = radius;
    r_18 = (_e161 * 0.001f);
    let _e166 = altitude;
    h_8 = max(0.001f, (_e166 * 0.001f));
    let _e171 = dist_11;
    let _e172 = r_18;
    stop = (_e171 * _e172);
    let _e175 = eye_3;
    n_11 = normalize(_e175);
    let _e178 = n_11;
    let _e179 = rd_5;
    vertical = dot(_e178, _e179);
    let _e182 = n_11;
    let _e183 = light;
    sunEl = dot(_e182, _e183);
    let _e186 = rd_5;
    let _e187 = light;
    let _e189 = sat(dot(_e186, _e187));
    ca = _e189;
    let _e191 = sunEl;
    let _e194 = daylight_1((_e191 + 0.076f));
    day_5 = _e194;
    let _e196 = sunEl;
    dusk_4 = exp((-(abs((_e196 + 0.052f))) * 6f));
    let _e205 = h_8;
    let _e207 = frontierType;
    if (_e207 == 2i) {
        local_68 = 6.75f;
    } else {
        let _e211 = frontierType;
        if (_e211 == 1i) {
            local_67 = 8f;
        } else {
            local_67 = 9.4f;
        }
        let _e217 = local_67;
        local_68 = _e217;
    }
    let _e219 = local_68;
    veil_3 = exp((-(_e205) / _e219));
    let _e223 = vertical;
    horizon_1 = exp((-(abs(_e223)) * 5.5f));
    let _e233 = h_8;
    amount = (1f - smoothstep(18f, 39f, _e233));
    let _e237 = frontierType;
    let _e240 = hit_1;
    if ((_e237 == 2i) && !(_e240)) {
        {
            let _e244 = vertical;
            let _e246 = h_8;
            let _e248 = r_18;
            elevation = max(0f, (_e244 + sqrt(((2f * _e246) / _e248))));
            let _e256 = elevation;
            horizonAir = exp((-4.3f * _e256));
            let _e268 = veil_3;
            high_5 = mix(vec3<f32>(0.069f, 0.156f, 0.262f), vec3<f32>(0.258f, 0.432f, 0.589f), vec3(sqrt(_e268)));
            let _e273 = high_5;
            let _e274 = mistColor();
            let _e275 = horizonAir;
            sky_1 = mix(_e273, _e274, vec3(_e275));
            let _e279 = sky_1;
            let _e282 = day_5;
            sky_1 = (_e279 * (0.056f + (0.936f * _e282)));
            let _e286 = sky_1;
            let _e291 = dusk_4;
            let _e293 = horizonAir;
            let _e297 = ca;
            sky_1 = (_e286 + (((vec3<f32>(0.91f, 0.303f, 0.064f) * _e291) * _e293) * (0.25f + (0.75f * _e297))));
            let _e302 = sky_1;
            let _e307 = day_5;
            let _e309 = ca;
            let _e315 = elevation;
            sky_1 = (_e302 + (((vec3<f32>(0.393f, 0.241f, 0.124f) * _e307) * pow(_e309, 9f)) * smoothstep(0f, 0.27f, _e315)));
            let _e321 = ca;
            let _e325 = elevation;
            glare = (smoothstep(0.803f, 0.977f, _e321) * smoothstep(0.14f, 0.46f, _e325));
            let _e331 = day_5;
            let _e335 = glare;
            optical_3 = mix((0.055f + (0.926f * _e331)), 0.199f, _e335);
            let _e338 = optical_3;
            let _e340 = horizonAir;
            optical_3 = mix(_e338, 1f, _e340);
            let _e342 = col_5;
            let _e343 = sky_1;
            let _e344 = amount;
            col_5 = mix(_e342, _e343, vec3(_e344));
            let _e347 = (*alpha_1);
            let _e348 = optical_3;
            let _e349 = amount;
            (*alpha_1) = mix(_e347, _e348, _e349);
        }
    } else {
        let _e351 = hit_1;
        if !(_e351) {
            {
                let _e356 = vertical;
                depth_3 = min(12f, (1f / max(0.05f, (_e356 + 0.095f))));
                let _e366 = depth_3;
                let _e368 = veil_3;
                let _e374 = day_5;
                haze_2 = ((1f - exp(((-0.51f * _e366) * _e368))) * (0.22f + (0.78f * _e374)));
                let _e382 = depth_3;
                let _e384 = veil_3;
                air_1 = (1f - exp(((-0.142f * _e382) * _e384)));
                let _e389 = skyColor();
                let _e390 = mistColor();
                let _e393 = horizon_1;
                sky_2 = mix(_e389, _e390, vec3((0.12f + (0.94f * _e393))));
                let _e399 = sky_2;
                let _e402 = day_5;
                sky_2 = (_e399 * (0.066f + (0.913f * _e402)));
                let _e406 = sky_2;
                let _e411 = dusk_4;
                let _e413 = horizon_1;
                let _e417 = ca;
                sky_2 = (_e406 + (((vec3<f32>(0.9f, 0.294f, 0.041f) * _e411) * _e413) * (0.25f + (0.75f * _e417))));
                let _e422 = sky_2;
                let _e427 = day_5;
                let _e429 = ca;
                sky_2 = (_e422 + ((vec3<f32>(0.512f, 0.26f, 0.106f) * _e427) * pow(_e429, 8f)));
                let _e434 = haze_2;
                let _e435 = (*alpha_1);
                let _e441 = vertical;
                a_22 = mix(_e434, _e435, (1f - smoothstep(-0.28f, -0.05f, _e441)));
                let _e446 = frontierType;
                if (_e446 == 1i) {
                    local_69 = 0.46f;
                } else {
                    local_69 = 0.899f;
                }
                let _e452 = local_69;
                let _e453 = frontierType;
                if (_e453 == 1i) {
                    local_70 = 0.88f;
                } else {
                    local_70 = 0.991f;
                }
                let _e459 = local_70;
                let _e460 = ca;
                clearHole = smoothstep(_e452, _e459, _e460);
                let _e463 = a_22;
                let _e465 = a_22;
                let _e467 = day_5;
                let _e469 = veil_3;
                let _e473 = clearHole;
                a_22 = (_e463 + ((((1f - _e465) * _e467) * _e469) * (0.921f - (0.865f * _e473))));
                let _e478 = clearHole;
                clearHole = (_e478 * 0.27f);
                let _e481 = air_1;
                let _e482 = a_22;
                let _e484 = clearHole;
                a_22 = max(_e481, (_e482 * (1f - _e484)));
                let _e488 = col_5;
                let _e489 = sky_2;
                let _e490 = amount;
                let _e495 = vertical;
                col_5 = mix(_e488, _e489, vec3((_e490 * smoothstep(-0.31f, -0.02f, _e495))));
                let _e500 = (*alpha_1);
                let _e501 = a_22;
                let _e502 = amount;
                (*alpha_1) = mix(_e500, _e501, _e502);
            }
        } else {
            {
                let _e505 = stop;
                let _e509 = veil_3;
                let _e511 = frontierType;
                if (_e511 == 2i) {
                    local_71 = 0.027f;
                } else {
                    local_71 = 0.045f;
                }
                let _e517 = local_71;
                glow_1 = (1f - exp(((-(min(_e505, 260f)) * _e509) * _e517)));
                let _e522 = mistColor();
                let _e525 = day_5;
                mist_2 = (_e522 * (0.06f + (0.92f * _e525)));
                let _e530 = mist_2;
                let _e535 = dusk_4;
                let _e538 = ca;
                mist_2 = (_e530 + ((vec3<f32>(0.43f, 0.176f, 0.04f) * _e535) * (0.28f + (_e538 * 0.72f))));
                let _e544 = col_5;
                let _e545 = mist_2;
                let _e546 = amount;
                let _e547 = glow_1;
                let _e551 = horizon_1;
                col_5 = mix(_e544, _e545, vec3(((_e546 * _e547) * (0.54f + (0.33f * _e551)))));
                let _e557 = frontierType;
                if (_e557 == 2i) {
                    let _e560 = col_5;
                    let _e561 = mist_2;
                    let _e563 = amount;
                    let _e567 = stop;
                    col_5 = mix(_e560, _e561, vec3(((0.69f * _e563) * smoothstep(38f, 123f, _e567))));
                }
            }
        }
    }
    let _e572 = frontierType;
    if (_e572 == 2i) {
        let _e578 = h_8;
        local_72 = (1f - smoothstep(10f, 17.8f, _e578));
    } else {
        let _e584 = h_8;
        local_72 = (1f - smoothstep(7f, 21f, _e584));
    }
    let _e588 = local_72;
    influence = _e588;
    let _e590 = influence;
    if (_e590 < 0.002f) {
        let _e593 = col_5;
        return _e593;
    }
    let _e594 = frontierType;
    if (_e594 == 2i) {
        local_74 = 2.12f;
    } else {
        let _e598 = frontierType;
        if (_e598 == 1i) {
            local_73 = 0.87f;
        } else {
            local_73 = 2.9f;
        }
        let _e604 = local_73;
        local_74 = _e604;
    }
    let _e606 = local_74;
    base_2 = _e606;
    let _e608 = frontierType;
    if (_e608 == 2i) {
        local_76 = 12.4f;
    } else {
        let _e612 = frontierType;
        if (_e612 == 1i) {
            local_75 = 8.7f;
        } else {
            local_75 = 9.1f;
        }
        let _e618 = local_75;
        local_76 = _e618;
    }
    let _e620 = local_76;
    top_1 = _e620;
    let _e622 = base_2;
    lo_1 = (_e622 - 0.31f);
    let _e626 = r_18;
    let _e627 = h_8;
    let _e629 = vertical;
    along_2 = ((_e626 + _e627) * _e629);
    let _e632 = along_2;
    let _e633 = along_2;
    let _e635 = top_1;
    let _e636 = h_8;
    let _e639 = r_18;
    let _e641 = top_1;
    let _e643 = h_8;
    outer_2 = ((_e632 * _e633) + ((_e635 - _e636) * (((2f * _e639) + _e641) + _e643)));
    let _e648 = outer_2;
    let _e651 = vertical;
    let _e654 = h_8;
    let _e655 = top_1;
    let _e659 = hit_1;
    let _e660 = h_8;
    let _e661 = lo_1;
    if (((_e648 <= 0f) || ((_e651 >= 0f) && (_e654 > _e655))) || (_e659 && (_e660 < _e661))) {
        let _e665 = col_5;
        return _e665;
    }
    let _e667 = along_2;
    let _e669 = outer_2;
    start = max(0f, (-(_e667) - sqrt(_e669)));
    let _e674 = hit_1;
    if _e674 {
        let _e675 = stop;
        local_77 = _e675;
    } else {
        local_77 = 146f;
    }
    let _e678 = local_77;
    let _e679 = along_2;
    let _e681 = outer_2;
    end = min(_e678, (-(_e679) + sqrt(_e681)));
    let _e686 = along_2;
    let _e687 = along_2;
    let _e689 = lo_1;
    let _e690 = h_8;
    let _e693 = r_18;
    let _e695 = lo_1;
    let _e697 = h_8;
    inner = ((_e686 * _e687) + ((_e689 - _e690) * (((2f * _e693) + _e695) + _e697)));
    let _e702 = inner;
    if (_e702 > 0f) {
        {
            let _e705 = h_8;
            let _e706 = lo_1;
            if (_e705 < _e706) {
                let _e708 = start;
                let _e709 = along_2;
                let _e711 = inner;
                start = max(_e708, (-(_e709) + sqrt(_e711)));
            } else {
                let _e715 = along_2;
                let _e717 = inner;
                if (-(_e715) > sqrt(_e717)) {
                    let _e720 = end;
                    let _e721 = along_2;
                    let _e723 = inner;
                    end = min(_e720, (-(_e721) - sqrt(_e723)));
                }
            }
        }
    }
    let _e727 = end;
    let _e728 = start;
    end = min(_e727, (_e728 + 116f));
    let _e732 = end;
    let _e733 = start;
    if (_e732 <= (_e733 + 0.001f)) {
        let _e737 = col_5;
        return _e737;
    }
    let _e739 = weatherTime;
    let _e743 = weatherAge((_e739 / dayLength), (&w_5));
    ages_1 = _e743;
    let _e745 = n_11;
    let _e746 = uvmap(_e745);
    pc_1 = _e746;
    let _e748 = pc_1;
    let _e749 = ages_1;
    let _e751 = windUV(_e748, _e749.x);
    let _e753 = textureSampleLevel(pv_albedo_texture, pv_albedo_sampler, _e751, 0f);
    let _e755 = pc_1;
    let _e756 = ages_1;
    let _e758 = windUV(_e755, _e756.y);
    let _e760 = textureSampleLevel(pv_albedo_texture, pv_albedo_sampler, _e758, 0f);
    let _e762 = w_5;
    weatherHere_6 = mix(_e753.z, _e760.z, _e762);
    let _e765 = frontierType;
    if (_e765 == 2i) {
        {
            let _e768 = rd_5;
            let _e769 = h_8;
            let _e770 = r_18;
            let _e771 = start;
            let _e772 = end;
            let _e773 = weatherHere_6;
            let _e774 = day_5;
            let _e775 = dusk_4;
            let _e776 = iceBanks(_e768, _e769, _e770, _e771, _e772, _e773, _e774, _e775);
            let _e777 = influence;
            bank_1 = (_e776 * _e777);
            let _e780 = (*alpha_1);
            let _e782 = bank_1;
            behind = (_e780 * (1f - _e782.w));
            let _e787 = behind;
            let _e788 = bank_1;
            (*alpha_1) = (_e787 + _e788.w);
            let _e791 = bank_1;
            let _e793 = col_5;
            let _e794 = behind;
            let _e798 = (*alpha_1);
            return ((_e791.xyz + (_e793 * _e794)) / vec3(max(0.0001f, _e798)));
        }
    }
    let _e802 = n_11;
    let _e806 = n_11;
    east_3 = normalize(vec3<f32>(-(_e802.z), 0.000001f, _e806.x));
    let _e811 = east_3;
    let _e812 = frontierType;
    if (_e812 == 1i) {
        local_78 = 0.029f;
    } else {
        local_78 = 0.009f;
    }
    let _e818 = local_78;
    let _e820 = weatherTime;
    wind_1 = ((_e811 * _e818) * _e820);
    let _e823 = pv_fragCoord;
    let _e829 = textureSampleLevel(pv_rayOffsets_texture, pv_rayOffsets_sampler, (_e823.xy / vec2(64f)), 0f);
    jitter = (_e829 - vec4(0.5f));
    let _e839 = detail_1;
    if _e839 {
        local_79 = 22i;
    } else {
        local_79 = 14i;
    }
    let _e843 = local_79;
    samples = _e843;
    let _e845 = end;
    let _e846 = start;
    let _e848 = samples;
    stepKm = ((_e845 - _e846) / f32(_e848));
    let _e853 = stepKm;
    mip_3 = clamp(log2((1f + (_e853 * 0.36f))), 0f, 1.4f);
    let _e866 = stepKm;
    massWeight = (1f - (0.52f * smoothstep(1.3f, 6f, _e866)));
    loop {
        let _e873 = i_4;
        if !((_e873 < 22i)) {
            break;
        }
        {
            let _e880 = i_4;
            let _e881 = samples;
            let _e883 = fade_1;
            if ((_e880 >= _e881) || (_e883 > 0.989f)) {
                break;
            }
            let _e887 = i_4;
            let _e892 = i_4;
            let _e896 = jitter[(_e892 & 3i)];
            let _e899 = samples;
            t_10 = (((f32(_e887) + 0.5f) + (0.34f * _e896)) / f32(_e899));
            let _e903 = start;
            let _e904 = end;
            let _e905 = t_10;
            distanceKm_4 = mix(_e903, _e904, _e905);
            let _e908 = h_8;
            let _e909 = vertical;
            let _e910 = distanceKm_4;
            let _e914 = distanceKm_4;
            let _e916 = distanceKm_4;
            let _e919 = vertical;
            let _e920 = vertical;
            let _e924 = r_18;
            level = ((_e908 + (_e909 * _e910)) + ((((0.5f * _e914) * _e916) * (1f - (_e919 * _e920))) / _e924));
            let _e928 = level;
            let _e929 = base_2;
            let _e933 = level;
            let _e934 = top_1;
            if ((_e928 < (_e929 - 0.31f)) || (_e933 > _e934)) {
                continue;
            }
            let _e937 = n_11;
            let _e938 = r_18;
            let _e939 = h_8;
            let _e942 = rd_5;
            let _e943 = distanceKm_4;
            let _e946 = wind_1;
            p_47 = ((((_e937 * (_e938 + _e939)) + (_e942 * _e943)) - _e946) * 0.144f);
            let _e951 = p_47;
            let _e954 = mip_3;
            let _e955 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, (_e951 * 0.22f), _e954);
            shape_1 = _e955.xy;
            let _e958 = p_47;
            let _e961 = shape_1;
            let _e967 = noise3_(((_e958 * 0.49f) + vec3((_e961.x * 0.32f))));
            lift = _e967;
            let _e969 = lift;
            let _e970 = p_47;
            let _e973 = lift;
            let _e978 = noise3_(((_e970 * 1.48f) + vec3((_e973 * 0.62f))));
            let _e979 = massWeight;
            mass = mix(_e969, _e978, _e979);
            let _e982 = p_47;
            let _e985 = mass;
            let _e990 = mip_3;
            let _e993 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e982 * 0.97f) + vec3((_e985 * 0.31f))), (_e990 + 0.32f));
            fingers = _e993.y;
            let _e997 = lift;
            let _e1000 = mass;
            let _e1004 = shape_1;
            let _e1009 = shape_1;
            let _e1014 = fingers;
            curve = (((((0.29f * _e997) + (0.23f * _e1000)) + (0.25f * _e1004.x)) + (0.128f * _e1009.y)) + (0.102f * _e1014));
            let _e1018 = curve;
            let _e1022 = weatherHere_6;
            let _e1027 = sat((((_e1018 - 0.556f) + (0.151f * _e1022)) * 6.8f));
            strength_1 = _e1027;
            let _e1029 = base_2;
            let _e1032 = top_1;
            let _e1033 = lift;
            let _e1035 = mass;
            let _e1040 = sat(((_e1033 + (0.37f * _e1035)) - 0.16f));
            cloudTop = mix((_e1029 + 1.12f), _e1032, _e1040);
            let _e1043 = base_2;
            let _e1046 = base_2;
            let _e1049 = level;
            let _e1052 = cloudTop;
            let _e1055 = cloudTop;
            let _e1058 = level;
            edge_3 = (smoothstep((_e1043 - 0.28f), (_e1046 + 0.49f), _e1049) * (1f - smoothstep((_e1052 - 1.11f), (_e1055 + 0.22f), _e1058)));
            let _e1063 = strength_1;
            let _e1064 = edge_3;
            density_4 = (_e1063 * _e1064);
            let _e1067 = density_4;
            if (_e1067 < 0.001f) {
                continue;
            }
            let _e1070 = p_47;
            let _e1073 = shape_1;
            let _e1079 = light;
            let _e1083 = noise3_((((_e1070 * 0.49f) + vec3((_e1073.x * 0.32f))) + (_e1079 * 0.21f)));
            shade_4 = _e1083;
            let _e1085 = p_47;
            let _e1088 = light;
            let _e1092 = mip_3;
            let _e1093 = textureSampleLevel(pv_droplets_texture, pv_droplets_sampler, ((_e1085 * 0.22f) + (_e1088 * 0.064f)), _e1092);
            penumbra_1 = _e1093.x;
            let _e1097 = lift;
            let _e1098 = shade_4;
            let _e1103 = shape_1;
            let _e1105 = penumbra_1;
            let _e1111 = fingers;
            let _e1117 = level;
            let _e1119 = cloudTop;
            let _e1126 = sat(((((0.44f + ((_e1097 - _e1098) * 1.26f)) + ((_e1103.x - _e1105) * 1.11f)) + (0.31f * (_e1111 - 0.45f))) + (0.58f * ((_e1117 / max(1f, _e1119)) - 0.5f))));
            diffuse_1 = _e1126;
            let _e1136 = diffuse_1;
            paint_4 = mix(vec3<f32>(0.183f, 0.253f, 0.34f), vec3<f32>(1f, 0.987f, 0.948f), vec3(_e1136));
            let _e1140 = paint_4;
            let _e1141 = frontierType;
            if (_e1141 == 1i) {
                local_80 = vec3<f32>(0.96f, 0.986f, 1f);
            } else {
                local_80 = vec3<f32>(1.01f, 0.886f, 0.746f);
            }
            let _e1153 = local_80;
            paint_4 = (_e1140 * _e1153);
            let _e1155 = paint_4;
            let _e1156 = mistColor();
            let _e1158 = distanceKm_4;
            paint_4 = mix(_e1155, _e1156, vec3((1f - exp((-(_e1158) * 0.015f)))));
            let _e1166 = paint_4;
            let _e1169 = day_5;
            paint_4 = (_e1166 * (0.052f + (0.99f * _e1169)));
            let _e1173 = paint_4;
            let _e1174 = dusk_4;
            let _e1180 = diffuse_1;
            paint_4 = (_e1173 + ((_e1174 * vec3<f32>(0.28f, 0.11f, 0.025f)) * _e1180));
            let _e1184 = fade_1;
            let _e1187 = density_4;
            let _e1189 = stepKm;
            let _e1191 = frontierType;
            if (_e1191 == 1i) {
                local_81 = 1.1f;
            } else {
                local_81 = 0.42f;
            }
            let _e1197 = local_81;
            coverage = ((1f - _e1184) * (1f - exp(((-(_e1187) * _e1189) * _e1197))));
            let _e1203 = fade_1;
            let _e1204 = coverage;
            fade_1 = (_e1203 + _e1204);
            let _e1206 = lit;
            let _e1207 = paint_4;
            let _e1208 = coverage;
            lit = (_e1206 + (_e1207 * _e1208));
        }
        continuing {
            let _e877 = i_4;
            i_4 = (_e877 + 1i);
        }
    }
    let _e1211 = frontierType;
    if (_e1211 == 1i) {
        let _e1214 = influence;
        let _e1219 = ca;
        let _e1222 = day_5;
        influence = (_e1214 * (1f - ((0.33f * smoothstep(0.49f, 0.98f, _e1219)) * _e1222)));
    }
    let _e1227 = fade_1;
    let _e1228 = influence;
    through = (1f - (_e1227 * _e1228));
    let _e1234 = (*alpha_1);
    let _e1236 = through;
    a_23 = (1f - ((1f - _e1234) * _e1236));
    let _e1240 = col_5;
    let _e1241 = (*alpha_1);
    let _e1243 = through;
    let _e1245 = lit;
    let _e1246 = influence;
    let _e1250 = a_23;
    col_5 = ((((_e1240 * _e1241) * _e1243) + (_e1245 * _e1246)) / vec3(max(0.0001f, _e1250)));
    let _e1254 = a_23;
    (*alpha_1) = _e1254;
    let _e1255 = col_5;
    return _e1255;
}

fn pv_main() {
    var rd_6: vec3<f32>;
    var dir_10: vec3<f32>;
    var q_15: f32;
    var a_24: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit_2: bool;
    var gas: bool = true;
    var stretch_1: f32;
    var local_82: f32;
    var depth_4: f32;
    var local_83: f32;
    var top_2: f32;
    var inside: bool;
    var local_84: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_85: f32;
    var dist_12: f32;
    var local_86: vec3<f32>;
    var p_48: vec3<f32>;
    var n_12: vec3<f32>;
    var mu_20: f32;
    var shadowPoint: vec3<f32>;
    var uv_44: vec2<f32>;
    var col_6: vec3<f32> = vec3(0f);
    var alpha_2: f32 = 1f;
    var haze_3: vec4<f32>;

    let _e152 = vRay_1;
    clipStars(normalize(_e152));
    let _e154 = vRay_1;
    let _e156 = modelSpace(normalize(_e154));
    rd_6 = _e156;
    let _e158 = rd_6;
    let _e160 = flatten;
    dir_10 = (_e158 * vec3<f32>(1f, _e160, 1f));
    let _e165 = eye_3;
    let _e166 = dir_10;
    q_15 = dot(_e165, _e166);
    let _e169 = dir_10;
    let _e170 = dir_10;
    a_24 = dot(_e169, _e170);
    let _e176 = q_15;
    let _e177 = q_15;
    let _e179 = a_24;
    let _e180 = c_3;
    disc_1 = ((_e176 * _e177) - (_e179 * _e180));
    let _e184 = c_3;
    if (_e184 > 1f) {
        {
            let _e187 = moment;
            let _e188 = vScreen_1;
            let _e194 = vRay_1;
            angular = ((_e187 * vec3<f32>(_e188.x, _e188.y, 1f)) / vec3(length(_e194)));
            let _e198 = a_24;
            let _e199 = angular;
            let _e200 = angular;
            disc_1 = (_e198 - dot(_e199, _e200));
        }
    }
    let _e203 = disc_1;
    let _e206 = q_15;
    let _e210 = c_3;
    hit_2 = (((_e203 >= 0f) && (_e206 < 0f)) && (_e210 >= 0f));
    let _e232 = giantScale;
    stretch_1 = max(0.1f, _e232);
    if false {
        local_82 = 8500f;
    } else {
        let _e240 = stretch_1;
        local_82 = (26400f * _e240);
    }
    let _e243 = local_82;
    depth_4 = _e243;
    if false {
        local_83 = 106000f;
    } else {
        let _e250 = stretch_1;
        local_83 = (365000f * _e250);
    }
    let _e253 = local_83;
    top_2 = _e253;
    let _e255 = airTop;
    top_2 = _e255;
    let _e256 = gas;
    let _e257 = altitude;
    let _e258 = top_2;
    inside = (_e256 && (_e257 < _e258));
    let _e262 = hit_2;
    let _e264 = gas;
    if (!(_e262) && !(_e264)) {
        discard;
    }
    let _e268 = q_15;
    if (_e268 < 0f) {
        let _e272 = disc_1;
        let _e273 = a_24;
        local_84 = (1f - (_e272 / _e273));
    } else {
        let _e276 = c_3;
        local_84 = (_e276 + 1f);
    }
    let _e280 = local_84;
    closest_1 = sqrt(max(0f, _e280));
    let _e285 = closest_1;
    let _e288 = radius;
    limbHeight = max(0f, ((_e285 - 1f) * _e288));
    let _e292 = hit_2;
    let _e294 = limbHeight;
    let _e295 = top_2;
    if (!(_e292) && (_e294 > _e295)) {
        {
            discard;
        }
    }
    let _e298 = hit_2;
    if _e298 {
        let _e299 = c_3;
        let _e300 = q_15;
        let _e303 = disc_1;
        local_85 = (_e299 / (-(_e300) + sqrt(max(0f, _e303))));
    } else {
        let _e309 = q_15;
        let _e311 = a_24;
        local_85 = max(0f, (-(_e309) / _e311));
    }
    let _e315 = local_85;
    dist_12 = _e315;
    let _e317 = c_3;
    let _e320 = q_15;
    if ((_e317 > 1f) && (_e320 < 0f)) {
        let _e324 = dir_10;
        let _e325 = angular;
        let _e328 = disc_1;
        let _e331 = dir_10;
        let _e334 = a_24;
        local_86 = ((cross(_e324, _e325) - (sqrt(max(0f, _e328)) * _e331)) / vec3(_e334));
    } else {
        let _e337 = eye_3;
        let _e338 = dist_12;
        let _e339 = dir_10;
        local_86 = (_e337 + (_e338 * _e339));
    }
    let _e343 = local_86;
    p_48 = _e343;
    let _e345 = p_48;
    let _e347 = flatten;
    n_12 = normalize((_e345 * vec3<f32>(1f, _e347, 1f)));
    let _e353 = n_12;
    let _e354 = light;
    mu_20 = dot(_e353, _e354);
    let _e357 = p_48;
    shadowPoint = _e357;
    let _e360 = shadowPoint;
    let _e362 = flatten;
    shadowPoint.y = (_e360.y / _e362);
    let _e364 = shadowPoint;
    let _e365 = illumination(_e364);
    sunlit = _e365;
    let _e366 = p_48;
    let _e368 = uvmap(normalize(_e366));
    uv_44 = _e368;
    let _e375 = hit_2;
    if _e375 {
        {
            let _e376 = rd_6;
            let _e377 = p_48;
            let _e378 = n_12;
            let _e379 = uv_44;
            let _e380 = dist_12;
            let _e381 = mu_20;
            let _e382 = frontierSurface(_e376, _e377, _e378, _e379, _e380, _e381);
            col_6 = _e382;
        }
    } else {
        {
            let _e383 = rd_6;
            let _e384 = mu_20;
            let _e385 = limbHeight;
            let _e386 = frontierLimb(_e383, _e384, _e385);
            haze_3 = _e386;
            let _e388 = haze_3;
            col_6 = _e388.xyz;
            let _e390 = haze_3;
            alpha_2 = _e390.w;
        }
    }
    let _e392 = inside;
    if _e392 {
        {
            let _e393 = rd_6;
            let _e394 = col_6;
            let _e395 = hit_2;
            let _e396 = dist_12;
            let _e399 = frontierAir(_e393, _e394, _e395, _e396, (&alpha_2));
            col_6 = _e399;
        }
    }
    let _e400 = col_6;
    let _e401 = exposure;
    col_6 = (_e400 * _e401);
    let _e403 = col_6;
    let _e404 = pv_fragCoord;
    let _e406 = hash(_e404.xy);
    col_6 = (_e403 + vec3(((_e406 - 0.5f) / 256f)));
    let _e413 = col_6;
    let _e418 = clamp(_e413, vec3(0f), vec3(1f));
    let _e419 = alpha_2;
    pv_fragColor = vec4<f32>(_e418.x, _e418.y, _e418.z, _e419);
    return;
}

fn main_1() {
    let _e152 = pv_uniforms;
    foregroundA = _e152.pv_foregroundA;
    let _e154 = pv_uniforms;
    foregroundB = _e154.pv_foregroundB;
    let _e156 = pv_uniforms;
    tileOrigin = _e156.pv_tileOrigin;
    let _e158 = pv_uniforms;
    tileWeight = _e158.pv_tileWeight;
    let _e160 = pv_uniforms;
    tileBody = _e160.pv_tileBody;
    let _e162 = pv_uniforms;
    eye_3 = _e162.pv_eye;
    let _e164 = pv_uniforms;
    moment = _e164.pv_moment;
    let _e166 = pv_uniforms;
    light = _e166.pv_light;
    let _e168 = pv_uniforms;
    axisX = _e168.pv_axisX;
    let _e170 = pv_uniforms;
    axisY = _e170.pv_axisY;
    let _e172 = pv_uniforms;
    axisZ = _e172.pv_axisZ;
    let _e174 = pv_uniforms;
    tint = _e174.pv_tint;
    let _e176 = pv_uniforms;
    time = _e176.pv_time;
    let _e178 = pv_uniforms;
    simTime = _e178.pv_simTime;
    let _e180 = pv_uniforms;
    radius = _e180.pv_radius;
    let _e182 = pv_uniforms;
    flatten = _e182.pv_flatten;
    let _e184 = pv_uniforms;
    c_3 = _e184.pv_c;
    let _e186 = pv_uniforms;
    altitude = _e186.pv_altitude;
    let _e188 = pv_uniforms;
    shadowCount = _e188.pv_shadowCount;
    let _e190 = pv_uniforms;
    shadowSource = _e190.pv_shadowSource;
    let _e192 = pv_uniforms;
    shadowSun = _e192.pv_shadowSun;
    let _e194 = pv_uniforms;
    shadowPartner = _e194.pv_shadowPartner;
    let _e201 = pv_uniforms.pv_casters[0];
    casters[0i] = _e201;
    let _e207 = pv_uniforms.pv_casters[1];
    casters[1i] = _e207;
    let _e213 = pv_uniforms.pv_casters[2];
    casters[2i] = _e213;
    let _e219 = pv_uniforms.pv_casters[3];
    casters[3i] = _e219;
    let _e225 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e225;
    let _e231 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e231;
    let _e237 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e237;
    let _e243 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e243;
    let _e244 = pv_uniforms;
    exposure = _e244.pv_exposure;
    let _e246 = pv_uniforms;
    pressure = _e246.pv_pressure;
    let _e248 = pv_uniforms;
    artificial = _e248.pv_artificial;
    let _e250 = pv_uniforms;
    detail_1 = (_e250.pv_detail != 0u);
    let _e254 = pv_uniforms;
    weatherTime = _e254.pv_weatherTime;
    let _e256 = pv_uniforms;
    giantScale = _e256.pv_giantScale;
    let _e258 = pv_uniforms;
    mwStorm = _e258.pv_mwStorm;
    let _e260 = pv_uniforms;
    giantType = _e260.pv_giantType;
    let _e262 = pv_uniforms;
    frontierType = _e262.pv_frontierType;
    let _e264 = pv_uniforms;
    airTop = _e264.pv_airTop;
    let _e266 = pv_uniforms;
    tidePhase = _e266.pv_tidePhase;
    let _e268 = pv_uniforms;
    tideAxis = _e268.pv_tideAxis;
    let _e270 = pv_uniforms;
    tideForm = _e270.pv_tideForm;
    let _e272 = pv_uniforms;
    gpuViewportSize = _e272.pv_gpuViewportSize;
    let _e275 = gl_FragCoord_1;
    let _e277 = gpuViewportSize;
    let _e279 = gl_FragCoord_1;
    let _e282 = gl_FragCoord_1;
    let _e283 = _e282.zw;
    pv_fragCoord = vec4<f32>(_e275.x, (_e277.y - _e279.y), _e283.x, _e283.y);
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
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`frontierType`,type:`int`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`int`},{name:`airTop`,type:`float`,count:1,array:!1,offset:536,stride:4,columns:1,rows:1,kind:`float`},{name:`tidePhase`,type:`float`,count:1,array:!1,offset:540,stride:4,columns:1,rows:1,kind:`float`},{name:`tideAxis`,type:`vec3`,count:1,array:!1,offset:544,stride:12,columns:1,rows:3,kind:`float`},{name:`tideForm`,type:`vec2`,count:1,array:!1,offset:560,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:568,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:576,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`droplets`,type:`sampler3D`,textureBinding:11,samplerBinding:12,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`rayOffsets`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};