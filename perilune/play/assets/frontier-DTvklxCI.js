var e={label:`frontier`,vertex:`struct PeriluneUniforms {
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
var pv_localTile_texture: texture_2d<f32>;
@group(0) @binding(12)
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
    let _e143 = value_1;
    let _e144 = dpdy(_e143);
    return -(_e144);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e143 = value_3;
    let _e144 = dpdy(_e143);
    return -(_e144);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e143 = value_5;
    let _e144 = dpdy(_e143);
    return -(_e144);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e143 = value_7;
    let _e144 = dpdy(_e143);
    return -(_e144);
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
    let _e150 = r_1;
    let _e151 = r_1;
    let _e153 = along_1;
    let _e154 = along_1;
    closest = sqrt(max(0f, ((_e150 * _e151) - (_e153 * _e154))));
    let _e162 = along_1;
    q = (abs(_e162) * 20.2202f);
    let _e167 = along_1;
    if (_e167 >= 0f) {
        {
            let _e170 = unit;
            let _e172 = r_1;
            let _e177 = invH;
            let _e182 = q;
            let _e185 = q;
            let _e188 = q;
            let _e197 = along_1;
            let _e198 = along_1;
            let _e200 = r_1;
            let _e201 = r_1;
            return (((_e170 * exp((-(max(0f, (_e172 - 1f))) * _e177))) / (1f + (_e182 * (1.12838f + ((0.64f * _e185) / (1f + _e188)))))) * sqrt(max(0f, (1f - ((_e197 * _e198) / (_e200 * _e201))))));
        }
    }
    let _e208 = closest;
    if (_e208 > 1.015f) {
        return 0f;
    }
    let _e213 = q;
    let _e216 = q;
    let _e218 = q;
    incoming = tanh(min(10f, (_e213 * (1.12838f + ((0.086f * _e216) * _e218)))));
    let _e225 = unit;
    let _e227 = incoming;
    let _e231 = closest;
    let _e236 = invH;
    return ((_e225 * (1f + _e227)) * exp((-(max(0f, (_e231 - 1f))) * _e236)));
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e145 = lamp_1;
    let _e149 = ray_1;
    let _e150 = lamp_1;
    let _e156 = ray_1;
    let _e157 = lamp_1;
    let _e161 = lamp_1;
    return (((_e145.w > 0f) && (dot(_e149, _e150.xyz) > 0f)) && (length(cross(_e156, _e157.xyz)) < _e161.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e143 = ray_3;
    let _e144 = foregroundA;
    let _e145 = eclipsed(_e143, _e144);
    let _e146 = ray_3;
    let _e147 = foregroundB;
    let _e148 = eclipsed(_e146, _e147);
    if (_e145 || _e148) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e146 = a_1;
    return clamp(_e146, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e146 = a_3;
    let _e147 = a_3;
    return (_e146 * _e147);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e146 = x_1;
    x_1 = clamp(_e146, -1f, 1f);
    let _e151 = x_1;
    let _e153 = x_1;
    let _e156 = x_1;
    let _e157 = x_1;
    return (acos(_e151) - (_e153 * sqrt(max(0f, (1f - (_e156 * _e157))))));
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
    let _e150 = d_1;
    let _e151 = r_3;
    let _e152 = s_1;
    if (_e150 >= (_e151 + _e152)) {
        return 1f;
    }
    let _e156 = d_1;
    let _e157 = r_3;
    let _e158 = s_1;
    if (_e156 <= abs((_e157 - _e158))) {
        let _e162 = r_3;
        let _e163 = s_1;
        if (_e162 >= _e163) {
            local = 0f;
        } else {
            let _e167 = r_3;
            let _e168 = s_1;
            let _e170 = sq((_e167 / _e168));
            local = (1f - _e170);
        }
        let _e173 = local;
        return _e173;
    }
    let _e174 = d_1;
    let _e175 = d_1;
    let _e177 = r_3;
    let _e178 = s_1;
    let _e180 = r_3;
    let _e181 = s_1;
    let _e186 = d_1;
    x_2 = (((_e174 * _e175) + ((_e177 - _e178) * (_e180 + _e181))) / (2f * _e186));
    let _e191 = x_2;
    let _e192 = r_3;
    let _e194 = capArea((_e191 / _e192));
    let _e195 = r_3;
    let _e196 = s_1;
    let _e198 = sq((_e195 / _e196));
    let _e200 = d_1;
    let _e201 = x_2;
    let _e203 = s_1;
    let _e205 = capArea(((_e200 - _e201) / _e203));
    let _e209 = sat((1f - (((_e194 * _e198) + _e205) / PI)));
    return _e209;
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
    let _e146 = shadowCount;
    if (_e146 == 0i) {
        return 1f;
    }
    loop {
        let _e156 = i;
        if !((_e156 < 4i)) {
            break;
        }
        {
            let _e163 = i;
            let _e164 = shadowCount;
            if (_e163 >= _e164) {
                break;
            }
            let _e166 = i;
            let _e168 = shadowStretch[_e166];
            companion = (_e168.w > 0f);
            let _e173 = companion;
            if _e173 {
                let _e174 = shadowSource;
                local_1 = _e174.zw;
            } else {
                let _e176 = shadowSource;
                local_1 = _e176.xy;
            }
            let _e179 = local_1;
            size = _e179;
            let _e181 = companion;
            if _e181 {
                let _e182 = shadowPartner;
                local_2 = _e182;
            } else {
                let _e183 = shadowSun;
                local_2 = _e183.xyz;
            }
            let _e186 = local_2;
            let _e187 = size;
            let _e189 = point_1;
            ray_4 = (_e186 - (_e187.y * _e189));
            let _e193 = size;
            let _e195 = ray_4;
            let _e196 = ray_4;
            width = (_e193.x * inverseSqrt(dot(_e195, _e196)));
            let _e201 = i;
            let _e203 = casters[_e201];
            let _e205 = point_1;
            offset = (_e203.xyz - _e205);
            let _e208 = i;
            let _e210 = shadowStretch[_e208];
            stretch = _e210.xyz;
            let _e213 = offset;
            let _e214 = stretch;
            let _e215 = stretch;
            let _e216 = offset;
            offset = (_e213 + (_e214 * dot(_e215, _e216)));
            let _e220 = ray_4;
            let _e221 = stretch;
            let _e222 = stretch;
            let _e223 = ray_4;
            ray_4 = normalize((_e220 + (_e221 * dot(_e222, _e223))));
            let _e228 = offset;
            let _e229 = ray_4;
            z = dot(_e228, _e229);
            let _e232 = z;
            if (_e232 > 0f) {
                {
                    let _e235 = offset;
                    let _e236 = z;
                    let _e237 = ray_4;
                    let _e241 = i;
                    let _e243 = casters[_e241];
                    let _e246 = z;
                    let _e247 = width;
                    let _e250 = transmitted(length((_e235 - (_e236 * _e237))), _e243.w, max(0.0000001f, (_e246 * _e247)));
                    disk = _e250;
                    let _e252 = companion;
                    if _e252 {
                        let _e253 = secondary;
                        let _e254 = disk;
                        secondary = min(_e253, _e254);
                    } else {
                        let _e256 = visible;
                        let _e257 = disk;
                        visible = min(_e256, _e257);
                    }
                }
            }
        }
        continuing {
            let _e160 = i;
            i = (_e160 + 1i);
        }
    }
    let _e259 = visible;
    let _e260 = secondary;
    let _e261 = shadowSun;
    return mix(_e259, _e260, _e261.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e146 = p_1;
    p3_ = fract((vec3<f32>(_e146.xyx) * 0.1031f));
    let _e153 = p3_;
    let _e154 = p3_;
    let _e155 = p3_;
    p3_ = (_e153 + vec3(dot(_e154, (_e155.yzx + vec3(33.33f)))));
    let _e163 = p3_;
    let _e165 = p3_;
    let _e168 = p3_;
    return fract(((_e163.x + _e165.y) * _e168.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e146 = n_1;
    let _e148 = n_1;
    let _e156 = n_1;
    return vec2<f32>(((atan2(_e146.z, _e148.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e156.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e146 = v_1;
    let _e147 = axisX;
    let _e149 = v_1;
    let _e150 = axisY;
    let _e152 = v_1;
    let _e153 = axisZ;
    return vec3<f32>(dot(_e146, _e147), dot(_e149, _e150), dot(_e152, _e153));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e146 = uv_1;
    let _e148 = uv_1;
    return vec2<f32>(_e146.x, clamp(_e148.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e148 = uv_3;
    let _e149 = dpdx(_e148);
    a_4 = _e149;
    let _e151 = uv_3;
    let _e152 = pv_dFdy_1(_e151);
    b = _e152;
    let _e154 = a_4;
    if (abs(_e154.x) > 0.5f) {
        let _e160 = a_4;
        let _e162 = a_4;
        a_4.x = (_e160.x - sign(_e162.x));
    }
    let _e166 = b;
    if (abs(_e166.x) > 0.5f) {
        let _e172 = b;
        let _e174 = b;
        b.x = (_e172.x - sign(_e174.x));
    }
    let _e178 = uv_3;
    let _e179 = coord(_e178);
    let _e180 = a_4;
    let _e181 = b;
    let _e182 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e179, _e180, _e181);
    return _e182;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e150 = uv_5;
    let _e151 = readMap(pv_map_texture_1, pv_map_sampler_1, _e150);
    return _e151;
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
    let _e148 = p_3;
    let _e152 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e148 / vec2(256f)));
    return _e152.x;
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
    let _e159 = scale_3;
    let _e160 = gradient_5;
    let _e161 = noisePixels(_e159, _e160);
    pixels_2 = _e161;
    let _e164 = p_5;
    let _e165 = pixels_2;
    let _e166 = noise(_e164, _e165);
    n_2 = (0.5f * _e166);
    let _e169 = r_4;
    let _e170 = p_5;
    p_5 = (_e169 * _e170);
    let _e172 = pixels_2;
    pixels_2 = (_e172 * 2.09f);
    let _e175 = n_2;
    let _e177 = p_5;
    let _e178 = pixels_2;
    let _e179 = noise(_e177, _e178);
    n_2 = (_e175 + (0.25f * _e179));
    let _e182 = r_4;
    let _e183 = p_5;
    p_5 = (_e182 * _e183);
    let _e185 = pixels_2;
    pixels_2 = (_e185 * 2.09f);
    let _e188 = n_2;
    let _e190 = p_5;
    let _e191 = pixels_2;
    let _e192 = noise(_e190, _e191);
    n_2 = (_e188 + (0.14f * _e192));
    let _e195 = r_4;
    let _e196 = p_5;
    p_5 = (_e195 * _e196);
    let _e198 = pixels_2;
    pixels_2 = (_e198 * 2.09f);
    let _e201 = n_2;
    let _e203 = p_5;
    let _e204 = pixels_2;
    let _e205 = noise(_e203, _e204);
    n_2 = (_e201 + (0.075f * _e205));
    let _e208 = n_2;
    let _e210 = r_4;
    let _e211 = p_5;
    let _e213 = pixels_2;
    let _e216 = noise((_e210 * _e211), (_e213 * 2.09f));
    return (_e208 + (0.035f * _e216));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e146 = p_7;
    let _e154 = fbm(_e146, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e154;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e146 = p_9;
    f = fract(_e146);
    let _e149 = p_9;
    i_1 = floor(_e149);
    let _e152 = f;
    let _e153 = f;
    let _e157 = f;
    f = ((_e152 * _e153) * (vec3(3f) - (2f * _e157)));
    let _e162 = i_1;
    let _e164 = f;
    let _e170 = i_1;
    a_5 = ((_e162.xy + _e164.xy) + (vec2<f32>(37f, 17f) * _e170.z));
    let _e175 = a_5;
    let _e183 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e175 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e185 = a_5;
    let _e194 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e185 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e196 = f;
    return mix(_e183.x, _e194.x, _e196.z);
}

fn turn(a_6: f32) -> mat2x2<f32> {
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    a_7 = a_6;
    let _e147 = a_7;
    c = cos(_e147);
    let _e150 = a_7;
    s_2 = sin(_e150);
    let _e153 = c;
    let _e154 = s_2;
    let _e155 = s_2;
    let _e157 = c;
    return mat2x2<f32>(vec2<f32>(_e153, _e154), vec2<f32>(-(_e155), _e157));
}

fn stormOffset(uv_6: vec2<f32>, center: vec2<f32>, axes: vec2<f32>) -> vec2<f32> {
    var uv_7: vec2<f32>;
    var center_1: vec2<f32>;
    var axes_1: vec2<f32>;
    var p_10: vec2<f32>;

    uv_7 = uv_6;
    center_1 = center;
    axes_1 = axes;
    let _e151 = uv_7;
    let _e152 = center_1;
    p_10 = (_e151 - _e152);
    let _e156 = p_10;
    let _e158 = p_10;
    p_10.x = (_e156.x - round(_e158.x));
    let _e162 = p_10;
    let _e163 = axes_1;
    return (_e162 / _e163);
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
    let _e153 = uv_9;
    let _e154 = origin_1;
    let _e155 = axes_3;
    let _e156 = stormOffset(_e153, _e154, _e155);
    p_11 = _e156;
    let _e158 = p_11;
    r_5 = length(_e158);
    let _e161 = phase_1;
    let _e162 = turn(_e161);
    let _e163 = p_11;
    core = (_e162 * _e163);
    let _e166 = phase_1;
    let _e170 = phase_1;
    let _e173 = r_5;
    let _e181 = turn(((sin(_e166) * 0.31f) + (sin(((_e170 * 2f) + (_e173 * 7f))) * 0.076f)));
    let _e182 = p_11;
    rim = (_e181 * _e182);
    let _e185 = rim;
    let _e186 = core;
    let _e190 = r_5;
    diff = mix(_e185, _e186, vec2((1f - smoothstep(0.46f, 1.03f, _e190))));
    let _e196 = uv_9;
    let _e197 = diff;
    let _e198 = p_11;
    let _e200 = axes_3;
    let _e205 = r_5;
    let _e206 = r_5;
    return (_e196 + (((_e197 - _e198) * _e200) * (1f - smoothstep(0.24f, 1.15f, (_e205 * _e206)))));
}

fn weatherAge(t: f32, w: ptr<function, f32>) -> vec2<f32> {
    var t_1: f32;
    var a_8: f32;

    t_1 = t;
    let _e148 = t_1;
    a_8 = (fract((_e148 + 0.5f)) - 0.5f);
    let _e157 = a_8;
    (*w) = smoothstep(0.15f, 0.35f, abs(_e157));
    let _e160 = a_8;
    let _e161 = t_1;
    return vec2<f32>(_e160, (fract(_e161) - 0.5f));
}

fn parallelCircle(u: f32) -> vec2<f32> {
    var u_1: f32;

    u_1 = u;
    let _e150 = u_1;
    let _e156 = u_1;
    return vec2<f32>(cos((6.2831855f * _e150)), sin((6.2831855f * _e156)));
}

fn earthJet(lat: f32) -> f32 {
    var lat_1: f32;
    var x_3: f32;
    var west: f32;
    var east: f32;
    var polar: f32;

    lat_1 = lat;
    let _e147 = lat_1;
    x_3 = abs(_e147);
    let _e153 = lat_1;
    west = (-9f - (5f * cos((_e153 * 13f))));
    let _e161 = x_3;
    let _e166 = sq(((_e161 - 0.72f) * 4.3f));
    east = (43f * exp(-(_e166)));
    let _e173 = x_3;
    let _e178 = sq(((_e173 - 1.34f) * 6f));
    polar = (-12f * exp(-(_e178)));
    let _e183 = west;
    let _e184 = east;
    let _e186 = polar;
    return ((_e183 + _e184) + _e186);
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
    let _e149 = uv_11;
    phi = (PI * (_e149.y - 0.5f));
    let _e155 = weatherTime;
    t_2 = (_e155 / dayLength);
    let _e159 = phi;
    cosLat = max(0.22f, cos(_e159));
    let _e163 = phi;
    let _e164 = earthJet(_e163);
    zonal = _e164;
    let _e166 = uv_11;
    let _e168 = parallelCircle(_e166.x);
    unit_1 = _e168;
    let _e170 = unit_1;
    let _e173 = phi;
    let _e176 = t_2;
    let _e182 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e170 * 0.024f) + vec2<f32>((_e173 * 0.093f), (_e176 * 0.002f))), 0f);
    eddy = (_e182.yz - vec2(0.5f));
    let _e188 = phi;
    let _e191 = unit_1;
    let _e196 = t_2;
    wave = sin((((_e188 * 16f) + (_e191.y * 4f)) + (_e196 * 0.81f)));
    let _e202 = zonal;
    let _e203 = eddy;
    let _e210 = cosLat;
    let _e213 = wave;
    let _e215 = eddy;
    wind = vec2<f32>((((_e202 + (_e203.x * 12f)) * 0.002156f) / _e210), (((0.57f * _e213) + _e215.y) * 0.019f));
    let _e222 = uv_11;
    let _e223 = wind;
    let _e224 = age_1;
    q_1 = (_e222 - (_e223 * _e224));
    let _e228 = q_1;
    let _e230 = t_2;
    let _e233 = phi;
    let _e240 = t_2;
    let _e243 = unit_1;
    q_1 = (_e228 + vec2<f32>((0.00067f * cos(((_e230 * 5.2f) + (_e233 * 14f)))), (0.0012f * sin(((_e240 * 4.6f) + (_e243.x * 13f))))));
    let _e252 = q_1;
    let _e259 = t_2;
    let _e263 = vortex(_e252, vec2<f32>(0.713f, 0.676f), vec2<f32>(0.046f, 0.068f), (-(_e259) * 1.94f));
    q_1 = _e263;
    let _e264 = q_1;
    let _e271 = t_2;
    let _e275 = vortex(_e264, vec2<f32>(0.294f, 0.634f), vec2<f32>(0.031f, 0.061f), (-(_e271) * 2.83f));
    q_1 = _e275;
    let _e276 = q_1;
    let _e283 = t_2;
    let _e286 = vortex(_e276, vec2<f32>(0.842f, 0.331f), vec2<f32>(0.041f, 0.065f), (_e283 * 2.22f));
    q_1 = _e286;
    let _e287 = q_1;
    return _e287;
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
    let _e149 = uv_13;
    phi_1 = (PI * (_e149.y - 0.5f));
    let _e155 = uv_13;
    let _e157 = parallelCircle(_e155.x);
    unit_2 = _e157;
    let _e160 = phi_1;
    let _e163 = unit_2;
    let _e168 = unit_2;
    let _e172 = weatherTime;
    wave_1 = sin(((((21f * _e160) + (3.3f * _e163.y)) + (7.7f * _e168.x)) + (_e172 * 0.000035f)));
    let _e178 = phi_1;
    let _e179 = earthJet(_e178);
    jet = _e179;
    let _e181 = jet;
    let _e191 = jet;
    jump = ((clamp((_e181 * 0.16f), -1f, 1f) * 7f) + (0.55f * _e191));
    let _e195 = uv_13;
    let _e196 = jet;
    let _e197 = jump;
    let _e202 = phi_1;
    let _e207 = wave_1;
    let _e210 = age_3;
    let _e214 = wave_1;
    return ((_e195 - (vec2<f32>((((_e196 + _e197) * 0.002156f) / max(0.24f, cos(_e202))), (0.009f * _e207)) * _e210)) + vec2<f32>((0.0038f * _e214), 0.0015f));
}

fn cycloneOffset(uv_14: vec2<f32>) -> vec3<f32> {
    var uv_15: vec2<f32>;
    var origin_2: vec2<f32>;
    var t_3: f32;
    var movement: vec2<f32>;
    var scale_4: vec2<f32>;
    var local_3: f32;

    uv_15 = uv_14;
    let _e149 = uv_15;
    let _e153 = uv_15;
    let _e158 = uv_15;
    let _e163 = uv_15;
    if ((((_e149.x > 0.62f) && (_e153.x < 0.717f)) && (_e158.y > 0.54f)) && (_e163.y < 0.63f)) {
        origin_2 = vec2<f32>(0.6727778f, 0.581667f);
    } else {
        let _e171 = uv_15;
        let _e175 = uv_15;
        let _e180 = uv_15;
        let _e185 = uv_15;
        if ((((_e171.x > 0.31f) && (_e175.x < 0.391f)) && (_e180.y > 0.551f)) && (_e185.y < 0.66f)) {
            origin_2 = vec2<f32>(0.348333f, 0.6125f);
        } else {
            let _e193 = uv_15;
            let _e197 = uv_15;
            let _e202 = uv_15;
            let _e207 = uv_15;
            if ((((_e193.x > 0.834f) && (_e197.x < 0.952f)) && (_e202.y > 0.532f)) && (_e207.y < 0.64f)) {
                origin_2 = vec2<f32>(0.89111f, 0.584f);
            } else {
                let _e215 = uv_15;
                let _e219 = uv_15;
                let _e224 = uv_15;
                let _e229 = uv_15;
                if ((((_e215.x > 0.68f) && (_e219.x < 0.78f)) && (_e224.y > 0.361f)) && (_e229.y < 0.48f)) {
                    origin_2 = vec2<f32>(0.735833f, 0.4125f);
                } else {
                    return vec3(9f);
                }
            }
        }
    }
    let _e239 = weatherTime;
    t_3 = (_e239 / dayLength);
    let _e245 = t_3;
    let _e251 = t_3;
    movement = vec2<f32>((-0.0052f * sin((0.78f * _e245))), (0.0032f * sin((1.58f * _e251))));
    let _e258 = origin_2;
    scale_4 = (vec2<f32>((40075f * cos((PI * (_e258.y - 0.5f)))), 20015f) / vec2(438f));
    let _e271 = uv_15;
    let _e272 = origin_2;
    let _e274 = movement;
    let _e276 = scale_4;
    let _e277 = (((_e271 - _e272) - _e274) * _e276);
    let _e278 = origin_2;
    if (_e278.y > 0.5f) {
        local_3 = 1f;
    } else {
        local_3 = -1f;
    }
    let _e286 = local_3;
    return vec3<f32>(_e277.x, _e277.y, _e286);
}

fn cycloneTexture(p_12: vec2<f32>, mip: f32) -> vec2<f32> {
    var p_13: vec2<f32>;
    var mip_1: f32;

    p_13 = p_12;
    mip_1 = mip;
    let _e150 = p_13;
    let _e158 = mip_1;
    let _e159 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e150 + vec2<f32>(11.53f, 43.228f)) / vec2(256f)), _e158);
    return (_e159.xy - vec2(0.5f));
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
    let _e150 = local_5;
    let _e152 = local_5;
    let _e154 = local_5;
    u_2 = vec2<f32>(_e150.x, (_e152.y * _e154.z));
    let _e159 = u_2;
    r_6 = length(_e159);
    let _e162 = r_6;
    if (_e162 > 1.16f) {
        return vec4(0f);
    }
    let _e167 = weatherTime;
    t_4 = (_e167 / dayLength);
    let _e170 = u_2;
    let _e172 = u_2;
    theta = atan2(_e170.y, (_e172.x + 0.0000001f));
    let _e180 = t_4;
    let _e183 = r_6;
    let _e189 = turn(((-5.4f * _e180) + (1.61f * log((_e183 + 0.056f)))));
    let _e190 = u_2;
    a_9 = (_e189 * _e190);
    let _e194 = t_4;
    let _e199 = weatherAge((_e194 / 0.016f), (&mixing));
    age_4 = (_e199 * 0.016f);
    let _e205 = r_6;
    let _e206 = r_6;
    spin = (73f / (1f + ((_e205 * _e206) * 69f)));
    let _e213 = age_4;
    let _e216 = spin;
    let _e218 = turn((-(_e213.x) * _e216));
    let _e219 = a_9;
    b_1 = (_e218 * _e219);
    let _e222 = age_4;
    let _e225 = spin;
    let _e227 = turn((-(_e222.y) * _e225));
    let _e228 = a_9;
    c_1 = (_e227 * _e228);
    let _e233 = footprintKm_1;
    mip_2 = max(0f, log2((max(0.001f, _e233) * 0.027f)));
    let _e240 = a_9;
    let _e243 = mip_2;
    let _e244 = cycloneTexture((_e240 * 6.4f), _e243);
    outer = _e244;
    let _e248 = t_4;
    let _e250 = turn((-3.9f * _e248));
    let _e251 = u_2;
    let _e255 = mip_2;
    let _e256 = cycloneTexture(((_e250 * _e251) * 9f), _e255);
    squall = _e256;
    let _e259 = b_1;
    let _e262 = outer;
    let _e265 = mip_2;
    let _e266 = cycloneTexture(((17f * _e259) + (0.91f * _e262)), _e265);
    let _e268 = c_1;
    let _e271 = outer;
    let _e274 = mip_2;
    let _e275 = cycloneTexture(((17f * _e268) + (0.91f * _e271)), _e274);
    let _e276 = mixing;
    tower = mix(_e266, _e275, vec2(_e276));
    let _e280 = b_1;
    let _e283 = tower;
    let _e287 = mip_2;
    let _e288 = cycloneTexture(((_e280 * 53f) + (_e283 * 2f)), _e287);
    let _e289 = c_1;
    let _e292 = tower;
    let _e296 = mip_2;
    let _e297 = cycloneTexture(((_e289 * 53f) + (_e292 * 2f)), _e296);
    let _e298 = mixing;
    lobe = mix(_e288, _e297, vec2(_e298));
    let _e303 = a_9;
    let _e306 = lobe;
    let _e310 = tower;
    let _e313 = mip_2;
    let _e316 = cycloneTexture((((142f * _e303) + (2.6f * _e306)) + (2.1f * _e310)), (_e313 + 0.07f));
    fine = _e316;
    let _e320 = footprintKm_1;
    if (_e320 < 6f) {
        {
            let _e324 = a_9;
            let _e327 = lobe;
            let _e331 = fine;
            let _e335 = footprintKm_1;
            let _e343 = cycloneTexture((((461f * _e324) + (1.79f * _e327)) + (1.35f * _e331)), clamp(log2((max(0.001f, _e335) * 0.89f)), 0f, 3f));
            cu = _e343;
            let _e345 = cu;
            let _e349 = cu;
            let _e357 = footprintKm_1;
            curl = (((_e345.x * 0.29f) + (_e349.y * 0.09f)) * (1f - smoothstep(0.85f, 6f, _e357)));
            let _e361 = footprintKm_1;
            if (_e361 < 1.6f) {
                {
                    let _e365 = cu;
                    let _e368 = fine;
                    detailOffset = ((1.63f * _e365) + (1.17f * _e368));
                    let _e373 = footprintKm_1;
                    tuftMip = clamp(log2((max(0.001f, _e373) * 1.72f)), 0f, 2f);
                    let _e383 = b_1;
                    let _e385 = detailOffset;
                    let _e387 = tuftMip;
                    let _e388 = cycloneTexture(((1216f * _e383) + _e385), _e387);
                    let _e390 = c_1;
                    let _e392 = detailOffset;
                    let _e394 = tuftMip;
                    let _e395 = cycloneTexture(((1216f * _e390) + _e392), _e394);
                    let _e396 = mixing;
                    tuft = mix(_e388, _e395, vec2(_e396));
                    let _e400 = curl;
                    let _e401 = tuft;
                    let _e408 = footprintKm_1;
                    curl = (_e400 + ((_e401.x * 0.16f) * (1f - smoothstep(0.22f, 1.6f, _e408))));
                }
            }
        }
    }
    let _e414 = outer;
    let _e418 = tower;
    let _e423 = lobe;
    let _e428 = fine;
    billow = ((((0.54f * _e414.x) + (0.42f * _e418.y)) + (0.29f * _e423.x)) + (0.17f * _e428.x));
    let _e434 = tower;
    let _e438 = lobe;
    let _e443 = fine;
    cell = (((0.43f * _e434.x) + (0.43f * _e438.y)) + (0.28f * _e443.y));
    let _e448 = r_6;
    let _e451 = outer;
    let _e456 = tower;
    let _e461 = squall;
    let _e467 = lobe;
    stormRadius = ((_e448 * (((1f + (0.14f * _e451.y)) + (0.13f * _e456.x)) + (0.23f * _e461.x))) + (0.014f * _e467.x));
    let _e472 = theta;
    let _e474 = t_4;
    let _e478 = r_6;
    let _e485 = outer;
    let _e490 = tower;
    phase_2 = ((((_e472 - (5.4f * _e474)) + (1.91f * log((_e478 + 0.054f)))) + (0.69f * _e485.x)) + (0.25f * _e490.x));
    let _e496 = phase_2;
    let _e504 = phase_2;
    let _e507 = r_6;
    let _e515 = phase_2;
    bands = (((0.52f * sin(((_e496 * 3f) + 1.48f))) + (0.28f * sin(((_e504 * 5f) + (_e507 * 7f))))) + (0.18f * sin(((_e515 * 7f) + 0.4f))));
    let _e524 = bands;
    let _e527 = billow;
    let _e531 = squall;
    spiral = (((_e524 * 0.154f) + (_e527 * 0.63f)) + (_e531.y * 0.16f));
    let _e537 = stormRadius;
    let _e542 = sq(((_e537 - 0.084f) / 0.047f));
    eyewall = exp(-(_e542));
    let _e549 = stormRadius;
    central = ((1f - smoothstep(0.15f, 0.55f, _e549)) * 0.53f);
    let _e556 = central;
    let _e558 = spiral;
    let _e561 = eyewall;
    let _e565 = curl;
    density = ((((0.31f + _e556) + _e558) + (0.39f * _e561)) + (0.39f * _e565));
    let _e571 = density;
    let _e573 = stormRadius;
    cloud = smoothstep(0.096f, 0.73f, (_e571 - (0.21f * _e573)));
    let _e580 = stormRadius;
    let _e583 = footprintKm_1;
    eye = smoothstep(0.036f, 0.07f, (_e580 + (0.21f * min(0.32f, (_e583 / cycloneKm)))));
    let _e593 = stormRadius;
    weight = (1f - smoothstep(0.34f, 1.16f, _e593));
    let _e599 = cell;
    let _e603 = billow;
    let _e607 = eyewall;
    let _e611 = spiral;
    let _e614 = curl;
    let _e617 = squall;
    shade = ((((((0.37f + (0.47f * _e599)) + (0.29f * _e603)) + (0.075f * _e607)) + (0.11f * _e611)) + _e614) + (0.21f * _e617.x));
    let _e622 = weight;
    let _e623 = cloud;
    let _e624 = eye;
    let _e626 = shade;
    let _e627 = sat(_e626);
    let _e628 = eyewall;
    let _e629 = eye;
    return vec4<f32>(_e622, (_e623 * _e624), _e627, (_e628 * _e629));
}

fn giantWind(lat_2: f32) -> f32 {
    var lat_3: f32;
    var a_10: f32;
    var direct: f32;
    var west_1: f32;
    var temperate: f32;
    var k: f32;

    lat_3 = lat_2;
    let _e148 = lat_3;
    a_10 = abs(_e148);
    let _e151 = giantType;
    if (_e151 == 0i) {
        {
            let _e155 = a_10;
            let _e158 = sq((_e155 / 0.164f));
            let _e163 = a_10;
            let _e168 = sq(((_e163 - 0.13f) / 0.048f));
            direct = ((98f * exp(-(_e158))) + (48f * exp(-(_e168))));
            let _e176 = a_10;
            let _e181 = sq(((_e176 - 0.31f) / 0.048f));
            west_1 = (-66f * exp(-(_e181)));
            let _e187 = a_10;
            let _e195 = lat_3;
            temperate = ((58f * sin(((_e187 * 35f) - 1.4f))) + (27f * sin(((_e195 * 63f) + 0.5f))));
            let _e204 = direct;
            let _e205 = west_1;
            let _e207 = temperate;
            let _e210 = a_10;
            return ((_e204 + _e205) + (_e207 * smoothstep(0.25f, 0.55f, _e210)));
        }
    }
    let _e214 = giantType;
    if (_e214 == 1i) {
        let _e218 = a_10;
        let _e221 = sq((_e218 / 0.31f));
        let _e226 = lat_3;
        let _e233 = lat_3;
        return (((408f * exp(-(_e221))) + (73f * cos((_e226 * 26f)))) + (34f * sin((_e233 * 55f))));
    }
    let _e239 = giantType;
    if (_e239 == 2i) {
        let _e247 = a_10;
        let _e253 = a_10;
        return ((-79f + (305f * smoothstep(0.27f, 0.97f, _e247))) + (21f * sin((18f * _e253))));
    }
    let _e258 = giantType;
    if (_e258 == 3i) {
        let _e266 = a_10;
        let _e272 = a_10;
        return ((-386f + (691f * smoothstep(0.14f, 1.11f, _e266))) + (81f * sin((14f * _e272))));
    }
    let _e277 = giantType;
    if (_e277 == 4i) {
        let _e281 = a_10;
        let _e284 = sq((_e281 / 0.61f));
        let _e290 = lat_3;
        return ((2850f * exp(-(_e284))) + (361f * cos((11f * _e290))));
    }
    let _e295 = giantType;
    if (_e295 == 10i) {
        let _e299 = a_10;
        let _e302 = sq((_e299 / 0.68f));
        let _e308 = lat_3;
        return ((2070f * exp(-(_e302))) + (344f * cos((17f * _e308))));
    }
    let _e313 = giantType;
    if (_e313 == 11i) {
        let _e317 = a_10;
        let _e320 = sq((_e317 / 0.31f));
        let _e325 = lat_3;
        let _e332 = lat_3;
        return (((253f * exp(-(_e320))) + (83f * sin((_e325 * 26f)))) + (51f * cos((_e332 * 43f))));
    }
    let _e338 = giantType;
    if (_e338 == 9i) {
        let _e342 = lat_3;
        let _e350 = lat_3;
        let _e358 = lat_3;
        return (((92f * cos(((_e342 * 24f) + 0.57f))) + (57f * sin((_e350 * 53f)))) + (37f * cos((11f * _e358))));
    }
    let _e363 = giantType;
    k = (f32(_e363) - 4f);
    let _e369 = lat_3;
    let _e371 = k;
    let _e374 = k;
    let _e381 = lat_3;
    let _e383 = k;
    let _e392 = a_10;
    let _e395 = sq((_e392 / 0.26f));
    return (((248f * cos(((_e369 * (9f + _e371)) + (_e374 * 0.35f)))) + (87f * sin((_e381 * (24f + (_e383 * 3f)))))) + (147f * exp(-(_e395))));
}

fn giantAges(w_1: ptr<function, f32>) -> vec2<f32> {
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var days: f32;

    let _e147 = giantType;
    if (_e147 == 0i) {
        local_11 = 2.45f;
    } else {
        let _e151 = giantType;
        if (_e151 == 1i) {
            local_10 = 0.94f;
        } else {
            let _e155 = giantType;
            if (_e155 == 2i) {
                local_9 = 0.71f;
            } else {
                let _e159 = giantType;
                if (_e159 == 3i) {
                    local_8 = 0.48f;
                } else {
                    let _e163 = giantType;
                    let _e166 = giantType;
                    if ((_e163 == 4i) || (_e166 == 10i)) {
                        local_7 = 0.37f;
                    } else {
                        let _e171 = giantType;
                        if (_e171 == 9i) {
                            local_6 = 1.84f;
                        } else {
                            local_6 = 1.04f;
                        }
                        let _e177 = local_6;
                        local_7 = _e177;
                    }
                    let _e179 = local_7;
                    local_8 = _e179;
                }
                let _e181 = local_8;
                local_9 = _e181;
            }
            let _e183 = local_9;
            local_10 = _e183;
        }
        let _e185 = local_10;
        local_11 = _e185;
    }
    let _e187 = local_11;
    days = _e187;
    let _e189 = weatherTime;
    let _e190 = days;
    let _e195 = weatherAge((_e189 / (dayLength * _e190)), w_1);
    let _e196 = days;
    return (_e195 * _e196);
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
    let _e150 = weatherTime;
    f_1 = (_e150 / dayLength);
    let _e153 = uv_17;
    lat_4 = ((_e153.y - 0.5f) * PI);
    let _e160 = lat_4;
    c_2 = max(0.29f, cos(_e160));
    let _e167 = uv_17;
    lon = (6.2831855f * _e167.x);
    let _e171 = lat_4;
    let _e172 = giantWind(_e171);
    u_3 = _e172;
    let _e174 = giantType;
    if (_e174 == 1i) {
        local_17 = 77f;
    } else {
        let _e178 = giantType;
        if (_e178 == 2i) {
            local_16 = -51f;
        } else {
            let _e183 = giantType;
            if (_e183 == 3i) {
                local_15 = -153f;
            } else {
                let _e188 = giantType;
                let _e191 = giantType;
                if ((_e188 == 4i) || (_e191 == 10i)) {
                    local_14 = 1070f;
                } else {
                    let _e196 = giantType;
                    if (_e196 == 9i) {
                        local_13 = 0f;
                    } else {
                        let _e200 = giantType;
                        if (_e200 > 4i) {
                            local_12 = 72f;
                        } else {
                            local_12 = 0f;
                        }
                        let _e206 = local_12;
                        local_13 = _e206;
                    }
                    let _e208 = local_13;
                    local_14 = _e208;
                }
                let _e210 = local_14;
                local_15 = _e210;
            }
            let _e212 = local_15;
            local_16 = _e212;
        }
        let _e214 = local_16;
        local_17 = _e214;
    }
    let _e216 = local_17;
    current = _e216;
    let _e221 = radius;
    turns = (dayLength / (6.2831855f * _e221));
    let _e225 = uv_17;
    let _e227 = parallelCircle(_e225.x);
    let _e230 = lat_4;
    let _e233 = f_1;
    let _e239 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e227 * 0.016f) + vec2<f32>((_e230 * 0.1f), (_e233 * 0.003f))), 0f);
    curl_1 = (_e239.xy - vec2(0.5f));
    let _e245 = u_3;
    let _e246 = c_2;
    let _e248 = current;
    let _e250 = curl_1;
    let _e255 = turns;
    let _e258 = curl_1;
    let _e261 = lon;
    let _e264 = lat_4;
    let _e268 = f_1;
    vel = vec2<f32>(((((_e245 / _e246) - _e248) + (_e250.x * 16f)) * _e255), (0.0024f * (_e258.y + (0.36f * sin((((_e261 * 8f) + (_e264 * 38f)) - (_e268 * 2f)))))));
    let _e278 = uv_17;
    let _e279 = vel;
    let _e280 = age_6;
    let _e283 = current;
    let _e284 = f_1;
    let _e286 = turns;
    q_2 = ((_e278 - (_e279 * _e280)) - vec2<f32>(fract(((_e283 * _e284) * _e286)), 0f));
    let _e293 = giantType;
    if (_e293 == 0i) {
        {
            let _e296 = uv_17;
            let _e303 = stormOffset(_e296, vec2<f32>(0.3697f, 0.3848f), vec2<f32>(0.034f, 0.044f));
            a_11 = _e303;
            let _e305 = q_2;
            let _e306 = uv_17;
            let _e310 = a_11;
            q_2 = mix(_e305, _e306, vec2((1f - smoothstep(0.87f, 2.14f, length(_e310)))));
            let _e316 = q_2;
            let _e323 = f_1;
            let _e327 = vortex(_e316, vec2<f32>(0.4545f, 0.388f), vec2<f32>(0.018f, 0.021f), (-(_e323) * 1.82f));
            q_2 = _e327;
            let _e328 = q_2;
            let _e335 = f_1;
            let _e339 = vortex(_e328, vec2<f32>(0.686f, 0.307f), vec2<f32>(0.013f, 0.02f), (-(_e335) * 1.71f));
            q_2 = _e339;
        }
    }
    let _e340 = giantType;
    if (_e340 == 9i) {
        {
            let _e343 = q_2;
            let _e350 = age_6;
            let _e354 = vortex(_e343, vec2<f32>(0.092f, 0.592f), vec2<f32>(0.032f, 0.036f), (-(_e350) * 1.72f));
            q_2 = _e354;
            let _e355 = q_2;
            let _e362 = age_6;
            let _e365 = vortex(_e355, vec2<f32>(0.191f, 0.371f), vec2<f32>(0.056f, 0.068f), (_e362 * 1.11f));
            q_2 = _e365;
            let _e366 = q_2;
            let _e373 = age_6;
            let _e377 = vortex(_e366, vec2<f32>(0.974f, 0.438f), vec2<f32>(0.012f, 0.017f), (-(_e373) * 1.4f));
            q_2 = _e377;
        }
    }
    let _e378 = q_2;
    return _e378;
}

fn turbulentPair(p_14: vec3<f32>) -> vec2<f32> {
    var p_15: vec3<f32>;
    var i_2: vec3<f32>;
    var f_2: vec3<f32>;
    var a_12: vec2<f32>;

    p_15 = p_14;
    let _e148 = p_15;
    i_2 = floor(_e148);
    let _e151 = p_15;
    f_2 = fract(_e151);
    let _e154 = f_2;
    let _e155 = f_2;
    let _e159 = f_2;
    f_2 = ((_e154 * _e155) * (vec3(3f) - (2f * _e159)));
    let _e164 = i_2;
    let _e166 = f_2;
    let _e172 = i_2;
    a_12 = ((_e164.xy + _e166.xy) + (vec2<f32>(37f, 17f) * _e172.z));
    let _e177 = a_12;
    let _e185 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e177 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e187 = a_12;
    let _e196 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e187 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e198 = f_2;
    return (mix(_e185.xy, _e196.xy, vec2(_e198.z)) - vec2(0.5f));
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
    let _e152 = oval_1;
    r_7 = length(_e152);
    let _e155 = r_7;
    if (_e155 > 1.38f) {
        let _e158 = mapped_1;
        return _e158;
    }
    let _e159 = weatherTime;
    days_1 = (_e159 / dayLength);
    let _e162 = days_1;
    let _e166 = turn((-(_e162) * 1.0471976f));
    let _e167 = oval_1;
    p_16 = (_e166 * _e167);
    let _e170 = p_16;
    let _e172 = (_e170 * 2.7f);
    let _e173 = r_7;
    let _e179 = turbulentPair(vec3<f32>(_e172.x, _e172.y, (_e173 * 2.2f)));
    swell = _e179;
    let _e182 = r_7;
    let _e185 = swell;
    let _e189 = turn(((1.38f * _e182) + (0.27f * _e185.y)));
    let _e190 = p_16;
    streamline = (_e189 * _e190);
    let _e194 = swell;
    let _e197 = r_7;
    let _e199 = swell;
    let _e204 = swell;
    let _e210 = r_7;
    h = mix((0.15f * _e194.y), ((_e197 + (0.14f * _e199.x)) + (0.062f * _e204.y)), smoothstep(0.04f, 0.31f, _e210));
    let _e214 = streamline;
    let _e216 = (_e214 * 6.1f);
    let _e217 = h;
    let _e223 = turbulentPair(vec3<f32>(_e216.x, _e216.y, (_e217 * 16f)));
    flow = _e223;
    let _e225 = h;
    let _e227 = flow;
    radial = (_e225 + (0.059f * _e227.y));
    let _e232 = streamline;
    let _e235 = flow;
    let _e238 = ((_e232 * 18f) + (_e235 * 1.31f));
    let _e239 = radial;
    let _e245 = turbulentPair(vec3<f32>(_e238.x, _e238.y, (_e239 * 48f)));
    roll = _e245;
    let _e247 = radial;
    let _e249 = roll;
    radial = (_e247 + (0.014f * _e249.x));
    let _e255 = r_7;
    wake = smoothstep(0.57f, 1.05f, _e255);
    let _e258 = flow;
    let _e262 = roll;
    let _e267 = swell;
    cloud_1 = (((_e258.x * 0.39f) + (_e262.y * 0.29f)) + (_e267.y * 0.61f));
    let _e274 = radial;
    let _e277 = flow;
    let _e285 = radial;
    let _e288 = roll;
    winds = ((0.34f * sin(((_e274 * 41f) + (_e277.x * 2.48f)))) + (0.21f * sin(((_e285 * 107f) + (_e288.x * 2.6f)))));
    let _e297 = winds;
    let _e301 = pixel_1;
    winds = (_e297 * (1f - smoothstep(0.0008f, 0.0037f, _e301)));
    let _e305 = p_16;
    let _e308 = roll;
    let _e311 = ((_e305 * 48f) + (_e308 * 2.58f));
    let _e312 = radial;
    let _e318 = turbulentPair(vec3<f32>(_e311.x, _e311.y, (_e312 * 211f)));
    filaments = _e318;
    let _e320 = radial;
    let _e325 = sq(((_e320 - 0.83f) / 0.11f));
    outer_1 = exp(-(_e325));
    let _e329 = radial;
    let _e334 = sq(((_e329 - 0.48f) / 0.245f));
    middle = exp(-(_e334));
    let _e340 = filaments;
    let _e344 = roll;
    let _e349 = cloud_1;
    let _e354 = winds;
    white = smoothstep(0.041f, 0.61f, ((((_e340.y * 0.46f) + (_e344.x * 0.46f)) + (_e349 * 0.67f)) + (0.23f * _e354)));
    let _e369 = cloud_1;
    let _e373 = winds;
    let _e376 = sat(((0.42f + (0.74f * _e369)) + (0.17f * _e373)));
    rust = mix(vec3<f32>(0.601f, 0.182f, 0.056f), vec3<f32>(0.989f, 0.529f, 0.204f), vec3(_e376));
    let _e380 = rust;
    let _e385 = middle;
    rust = (_e380 + (vec3<f32>(0.031f, 0.062f, 0.043f) * _e385));
    let _e388 = rust;
    let _e394 = outer_1;
    let _e397 = white;
    let _e401 = wake;
    let _e404 = sat((((0.85f * _e394) + (0.49f * _e397)) + (0.21f * _e401)));
    windColor = mix(_e388, vec3<f32>(0.99f, 0.859f, 0.664f), vec3(_e404));
    let _e408 = windColor;
    let _e411 = winds;
    let _e415 = cloud_1;
    let _e419 = filaments;
    windColor = (_e408 * (((0.94f + (0.16f * _e411)) + (0.39f * _e415)) + (0.17f * _e419.x)));
    let _e424 = mapped_1;
    let _e425 = windColor;
    let _e430 = r_7;
    outflow = mix(_e424, _e425, vec3((0.62f * (1f - smoothstep(0.59f, 1.23f, _e430)))));
    let _e437 = outflow;
    let _e443 = outer_1;
    let _e447 = white;
    let _e452 = white;
    let _e455 = sat((((0.19f * _e443) * (0.5f + (0.69f * _e447))) + (0.26f * _e452)));
    let _e459 = r_7;
    return mix(_e437, vec3<f32>(1f, 0.945f, 0.851f), vec3((_e455 * (1f - smoothstep(0.81f, 1.29f, _e459)))));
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
    let _e150 = q_4;
    lat_5 = ((_e150.y - 0.5f) * PI);
    let _e156 = q_4;
    let _e158 = parallelCircle(_e156.x);
    let _e159 = lat_5;
    let _e161 = (_e158 * cos(_e159));
    let _e162 = lat_5;
    p_17 = vec3<f32>(_e161.x, _e161.y, _e162);
    let _e167 = giantType;
    k_1 = f32(_e167);
    let _e170 = weatherTime;
    t_5 = (_e170 / dayLength);
    let _e173 = k_1;
    let _e176 = k_1;
    let _e180 = t_5;
    seed = vec3<f32>((_e173 * 17.16f), (_e176 * 2.49f), (0.53f * _e180));
    let _e184 = p_17;
    let _e190 = seed;
    let _e192 = turbulentPair(((_e184 * vec3<f32>(5f, 5f, 14f)) + _e190));
    a_13 = _e192;
    let _e194 = p_17;
    let _e200 = seed;
    let _e203 = a_13;
    let _e204 = a_13;
    let _e212 = turbulentPair((((_e194 * vec3<f32>(12f, 12f, 31f)) + _e200.yzx) + (vec3<f32>(_e203.x, _e203.y, _e204.x) * 1.38f)));
    b_2 = _e212;
    let _e214 = p_17;
    let _e220 = seed;
    let _e223 = a_13;
    let _e225 = b_2;
    let _e232 = b_2;
    let _e233 = a_13;
    let _e241 = turbulentPair(((((_e214 * vec3<f32>(26f, 26f, 79f)) + _e220.zxy) + (vec3<f32>(_e223.y, _e225.x, _e225.y) * 1.31f)) + (vec3<f32>(_e232.x, _e232.y, _e233.x) * 0.73f)));
    d_2 = _e241;
    let _e246 = footprint_1;
    fade = (1f - smoothstep(0.004f, 0.019f, _e246));
    let _e250 = p_17;
    let _e256 = seed;
    let _e258 = d_2;
    let _e259 = b_2;
    let _e267 = b_2;
    let _e268 = a_13;
    let _e276 = turbulentPair(((((_e250 * vec3<f32>(68f, 68f, 149f)) + _e256) + (vec3<f32>(_e258.x, _e258.y, _e259.x) * 1.23f)) + (vec3<f32>(_e267.x, _e267.y, _e268.y) * 1.13f)));
    let _e277 = fade;
    e = (_e276 * _e277);
    let _e281 = d_2;
    let _e285 = e;
    fine_1 = ((0.53f * _e281.y) + (0.47f * _e285.x));
    let _e290 = detail_1;
    let _e291 = footprint_1;
    if (_e290 && (_e291 < 0.015f)) {
        {
            let _e295 = p_17;
            let _e301 = e;
            let _e302 = d_2;
            let _e310 = b_2;
            let _e311 = d_2;
            let _e319 = turbulentPair((((_e295 * vec3<f32>(243f, 243f, 450f)) + (vec3<f32>(_e301.x, _e301.y, _e302.x) * 1.76f)) + (vec3<f32>(_e310.x, _e310.y, _e311.y) * 2.1f)));
            grain = _e319;
            let _e321 = fine_1;
            let _e322 = grain;
            let _e329 = footprint_1;
            fine_1 = (_e321 + ((_e322.y * 0.62f) * (1f - smoothstep(0.0012f, 0.006f, _e329))));
        }
    }
    let _e334 = a_13;
    let _e338 = b_2;
    let _e343 = d_2;
    let _e348 = fine_1;
    roll_1 = ((((_e334.y * 0.53f) + (_e338.x * 0.31f)) + (_e343.x * 0.16f)) + (_e348 * 0.089f));
    let _e353 = giantType;
    if (_e353 == 1i) {
        local_21 = 0.025f;
    } else {
        let _e357 = giantType;
        if (_e357 == 2i) {
            local_20 = 0.018f;
        } else {
            let _e361 = giantType;
            if (_e361 == 3i) {
                local_19 = 0.047f;
            } else {
                let _e365 = giantType;
                if (_e365 == 4i) {
                    local_18 = 0.115f;
                } else {
                    local_18 = 0.054f;
                }
                let _e371 = local_18;
                local_19 = _e371;
            }
            let _e373 = local_19;
            local_20 = _e373;
        }
        let _e375 = local_20;
        local_21 = _e375;
    }
    let _e377 = local_21;
    amp = _e377;
    let _e379 = lat_5;
    let _e380 = roll_1;
    let _e381 = amp;
    height = (_e379 + (_e380 * _e381));
    let _e385 = a_13;
    let _e389 = b_2;
    let _e394 = d_2;
    let _e399 = fine_1;
    cloud_2 = ((((_e385.x * 0.51f) + (_e389.y * 0.39f)) + (_e394.y * 0.24f)) + (_e399 * 0.25f));
    let _e404 = a_13;
    let _e408 = b_2;
    let _e413 = d_2;
    let _e418 = e;
    ice = ((((_e404.y * 0.51f) + (_e408.x * 0.49f)) + (_e413.x * 0.35f)) + (_e418.y * 0.43f));
    let _e424 = height;
    let _e425 = cloud_2;
    let _e426 = fine_1;
    let _e427 = ice;
    return vec4<f32>(_e424, _e425, _e426, _e427);
}

fn lane(h_1: f32, mid: f32, width_1: f32) -> f32 {
    var h_2: f32;
    var mid_1: f32;
    var width_2: f32;

    h_2 = h_1;
    mid_1 = mid;
    width_2 = width_1;
    let _e152 = h_2;
    let _e153 = mid_1;
    let _e155 = width_2;
    let _e157 = sq(((_e152 - _e153) / _e155));
    return exp(-(_e157));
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
    let _e150 = p_19;
    x_4 = _e150.x;
    let _e153 = p_19;
    let _e157 = x_4;
    let _e163 = rolls_1;
    y = ((_e153.y + (0.33f * sin((2.61f * _e157)))) + (0.49f * _e163));
    let _e169 = x_4;
    let _e172 = sq((_e169 + 0.33f));
    let _e175 = y;
    let _e178 = sq((_e175 + 0.04f));
    head = exp(((-3.1f * _e172) - (2.3f * _e178)));
    let _e185 = x_4;
    let _e188 = sq((_e185 - 0.88f));
    let _e191 = y;
    let _e192 = sq(_e191);
    tail = exp(((-0.48f * _e188) - (7.4f * _e192)));
    let _e197 = head;
    let _e200 = rolls_1;
    let _e204 = tail;
    let _e207 = rolls_1;
    plumeTop = ((_e197 * (0.67f + (1.06f * _e200))) + (_e204 * (0.47f + (1.43f * _e207))));
    let _e215 = plumeTop;
    return smoothstep(0.069f, 1.15f, _e215);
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
    let _e152 = sheet_1;
    height_1 = _e152.x;
    let _e155 = height_1;
    a_14 = abs(_e155);
    let _e158 = weatherTime;
    t_6 = (_e158 / dayLength);
    let _e164 = a_14;
    equator = (1f - smoothstep(0.19f, 0.42f, _e164));
    let _e168 = a_14;
    let _e171 = lane(_e168, 0.28f, 0.036f);
    let _e173 = a_14;
    let _e176 = lane(_e173, 0.54f, 0.092f);
    let _e180 = a_14;
    let _e183 = lane(_e180, 0.79f, 0.055f);
    let _e187 = a_14;
    let _e190 = lane(_e187, 1.08f, 0.085f);
    belt_1 = (((_e171 + (0.76f * _e176)) + (0.46f * _e183)) + (0.7f * _e190));
    let _e202 = equator;
    col = mix(vec3<f32>(0.81f, 0.683f, 0.53f), vec3<f32>(0.959f, 0.862f, 0.688f), vec3(_e202));
    let _e206 = col;
    let _e211 = belt_1;
    col = (_e206 - (vec3<f32>(0.139f, 0.15f, 0.13f) * _e211));
    let _e214 = col;
    let _e219 = bands_2;
    let _e225 = sheet_1;
    let _e230 = sheet_1;
    col = (_e214 + (((vec3<f32>(0.067f, 0.065f, 0.06f) * _e219) + (vec3<f32>(0.12f, 0.115f, 0.119f) * _e225.y)) + vec3((0.063f * _e230.z))));
    let _e236 = col;
    let _e242 = bands_2;
    let _e245 = sheet_1;
    let _e254 = a_14;
    col = mix(_e236, (vec3<f32>(0.47f, 0.557f, 0.572f) + vec3(((0.08f * _e242) + (0.106f * _e245.y)))), vec3((0.65f * smoothstep(0.88f, 1.52f, _e254))));
    let _e262 = radius;
    speed = (dayLength / (6.2831855f * _e262));
    let _e266 = uv_19;
    let _e269 = t_6;
    let _e271 = speed;
    let _e279 = stormOffset(_e266, vec2<f32>((0.064f + ((92f * _e269) * _e271)), 0.686f), vec2<f32>(0.035f, 0.015f));
    p_20 = _e279;
    let _e281 = p_20;
    let _e282 = sheet_1;
    let _e284 = sheet_1;
    let _e289 = plume(_e281, (_e282.w + (_e284.z * 0.39f)));
    white_1 = _e289;
    let _e291 = uv_19;
    let _e294 = t_6;
    let _e296 = speed;
    let _e304 = stormOffset(_e291, vec2<f32>((0.162f + ((177f * _e294) * _e296)), 0.344f), vec2<f32>(0.023f, 0.009f));
    p_20 = _e304;
    let _e305 = white_1;
    let _e307 = p_20;
    let _e308 = sheet_1;
    let _e310 = plume(_e307, _e308.w);
    white_1 = (_e305 + (0.91f * _e310));
    let _e313 = col;
    let _e319 = white_1;
    let _e320 = sat(_e319);
    col = mix(_e313, vec3<f32>(1f, 0.959f, 0.862f), vec3((0.71f * _e320)));
    let _e324 = height_1;
    if (_e324 > 1.17f) {
        {
            let _e330 = uv_19;
            theta_1 = (6.2831855f * _e330.x);
            let _e334 = theta_1;
            let _e338 = (_e334 + 0.5235988f);
            sector = ((_e338 - (floor((_e338 / 1.0471976f)) * 1.0471976f)) - 0.5235988f);
            let _e354 = height_1;
            polar_1 = (1.5707964f - _e354);
            let _e357 = polar_1;
            let _e358 = sector;
            let _e362 = sheet_1;
            let _e367 = sheet_1;
            hex = (((_e357 * cos(_e358)) + (0.012f * _e362.y)) + (0.007f * _e367.w));
            let _e377 = sheet_1;
            let _e381 = sheet_1;
            let _e386 = bands_2;
            dark = (vec3<f32>(0.341f, 0.437f, 0.462f) + vec3((((0.166f * _e377.y) + (0.065f * _e381.z)) + (0.052f * _e386))));
            let _e392 = dark;
            let _e393 = col;
            let _e396 = hex;
            col = mix(_e392, _e393, vec3(smoothstep(0.189f, 0.251f, _e396)));
            let _e400 = col;
            let _e405 = hex;
            let _e408 = lane(_e405, 0.171f, 0.035f);
            col = (_e400 + (vec3<f32>(0.102f, 0.123f, 0.114f) * _e408));
            let _e411 = col;
            let _e416 = hex;
            let _e419 = lane(_e416, 0.239f, 0.008f);
            col = (_e411 + (vec3<f32>(0.116f, 0.113f, 0.083f) * _e419));
            let _e422 = col;
            let _e427 = hex;
            let _e430 = lane(_e427, 0.219f, 0.006f);
            col = (_e422 - (vec3<f32>(0.09f, 0.075f, 0.061f) * _e430));
            let _e433 = col;
            let _e438 = polar_1;
            let _e441 = lane(_e438, 0.049f, 0.016f);
            col = (_e433 + (vec3<f32>(0.15f, 0.128f, 0.088f) * _e441));
            let _e448 = sheet_1;
            let _e454 = col;
            let _e457 = polar_1;
            col = mix((vec3<f32>(0.136f, 0.172f, 0.181f) + vec3((_e448.z * 0.14f))), _e454, vec3(smoothstep(0.012f, 0.036f, _e457)));
        }
    }
    let _e461 = col;
    return _e461;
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
    let _e152 = weatherTime;
    t_7 = (_e152 / dayLength);
    let _e155 = sheet_3;
    h_3 = _e155.x;
    let _e158 = h_3;
    a_15 = abs(_e158);
    let _e161 = giantType;
    pale = (_e161 == 2i);
    let _e165 = pale;
    if _e165 {
        local_22 = -58f;
    } else {
        local_22 = -153f;
    }
    let _e171 = local_22;
    let _e172 = t_7;
    let _e178 = radius;
    current_1 = (((_e171 * _e172) * dayLength) / (6.2831855f * _e178));
    let _e182 = sheet_3;
    let _e184 = sheet_3;
    rows = (_e182.y + (_e184.z * 0.42f));
    let _e190 = h_3;
    let _e193 = lane(_e190, 0.584f, 0.079f);
    let _e195 = h_3;
    let _e199 = lane(_e195, -0.73f, 0.095f);
    let _e203 = h_3;
    let _e206 = lane(_e203, 0.038f, 0.045f);
    let _e210 = h_3;
    let _e214 = lane(_e210, -0.38f, 0.043f);
    streaks = (((_e193 + (0.91f * _e199)) + (0.74f * _e206)) + (0.78f * _e214));
    let _e220 = sheet_3;
    let _e223 = sheet_3;
    let _e228 = streaks;
    veil = (smoothstep(0.124f, 0.53f, (_e220.w + (0.39f * _e223.z))) * _e228);
    let _e231 = pale;
    if _e231 {
        {
            let _e234 = h_3;
            cap = smoothstep(0.61f, 0.92f, _e234);
            let _e245 = cap;
            paint = mix(vec3<f32>(0.482f, 0.817f, 0.848f), vec3<f32>(0.762f, 0.894f, 0.86f), vec3(_e245));
            let _e249 = paint;
            let _e255 = bands_4;
            let _e258 = rows;
            paint = (_e249 + (vec3<f32>(0.057f, 0.053f, 0.041f) * ((0.51f * _e255) + (1.91f * _e258))));
            let _e263 = paint;
            let _e268 = h_3;
            let _e271 = lane(_e268, 0.772f, 0.023f);
            paint = (_e263 + (vec3<f32>(0.083f, 0.07f, 0.055f) * _e271));
            let _e274 = paint;
            let _e279 = h_3;
            let _e282 = lane(_e279, 0.666f, 0.037f);
            let _e283 = h_3;
            let _e287 = lane(_e283, -0.394f, 0.116f);
            paint = (_e274 - (vec3<f32>(0.043f, 0.047f, 0.03f) * (_e282 + _e287)));
            let _e291 = uv_21;
            let _e293 = current_1;
            let _e300 = stormOffset(_e291, vec2<f32>((0.096f + _e293), 0.681f), vec2<f32>(0.019f, 0.007f));
            let _e301 = sheet_3;
            let _e303 = plume(_e300, _e301.w);
            squall_1 = _e303;
            let _e305 = squall_1;
            let _e307 = uv_21;
            let _e310 = current_1;
            let _e318 = stormOffset(_e307, vec2<f32>((0.028f + (1.4f * _e310)), 0.431f), vec2<f32>(0.022f, 0.006f));
            let _e319 = sheet_3;
            let _e321 = plume(_e318, _e319.z);
            squall_1 = (_e305 + (0.87f * _e321));
            let _e324 = paint;
            let _e330 = squall_1;
            let _e333 = veil;
            let _e336 = sat(((0.66f * _e330) + (0.42f * _e333)));
            return mix(_e324, vec3<f32>(0.942f, 1f, 1f), vec3(_e336));
        }
    }
    let _e349 = h_3;
    paint_1 = mix(vec3<f32>(0.115f, 0.372f, 0.675f), vec3<f32>(0.269f, 0.606f, 0.82f), vec3((0.46f + (0.38f * cos((_e349 * 7.3f))))));
    let _e358 = paint_1;
    let _e364 = bands_4;
    let _e367 = rows;
    paint_1 = (_e358 + (vec3<f32>(0.076f, 0.086f, 0.093f) * ((0.7f * _e364) + (1.67f * _e367))));
    let _e372 = paint_1;
    let _e377 = h_3;
    let _e381 = lane(_e377, -0.44f, 0.076f);
    let _e382 = h_3;
    let _e385 = lane(_e382, 0.298f, 0.137f);
    paint_1 = (_e372 - (vec3<f32>(0.037f, 0.045f, 0.055f) * (_e381 + _e385)));
    let _e389 = paint_1;
    let _e396 = a_15;
    paint_1 = (_e389 + (vec3<f32>(0.11f, 0.076f, 0.064f) * smoothstep(0.87f, 1.45f, _e396)));
    let _e400 = uv_21;
    let _e402 = current_1;
    let _e406 = t_7;
    let _e416 = stormOffset(_e400, vec2<f32>((0.055f + _e402), (0.379f + (0.002f * sin((_e406 * 1.72f))))), vec2<f32>(0.043f, 0.041f));
    p_21 = _e416;
    let _e418 = uv_21;
    let _e420 = current_1;
    let _e429 = stormOffset(_e418, vec2<f32>((0.183f + (_e420 * 0.73f)), 0.648f), vec2<f32>(0.022f, 0.029f));
    q_5 = _e429;
    let _e432 = p_21;
    let _e434 = p_21;
    p_21.y = (_e432.y + (_e434.x * 0.15f));
    let _e439 = p_21;
    let _e441 = q_5;
    dark_1 = min(length(_e439), length(_e441));
    let _e445 = t_7;
    let _e448 = turn((_e445 * 1.38f));
    let _e449 = p_21;
    let _e452 = ((_e448 * _e449) * 2.7f);
    let _e454 = t_7;
    let _e459 = noise3_(vec3<f32>(_e452.x, _e452.y, (0.35f * _e454)));
    eddy_1 = (_e459 - 0.5f);
    let _e466 = dark_1;
    let _e468 = rows;
    let _e472 = eddy_1;
    eye_1 = (1f - smoothstep(0.54f, 1.19f, ((_e466 + (0.21f * _e468)) + (0.21f * _e472))));
    let _e478 = paint_1;
    let _e484 = eddy_1;
    let _e489 = rows;
    let _e493 = eye_1;
    paint_1 = mix(_e478, ((vec3<f32>(0.052f, 0.182f, 0.399f) + vec3((0.044f * _e484))) + vec3((0.062f * _e489))), vec3((_e493 * 0.89f)));
    let _e498 = p_21;
    let _e508 = sheet_3;
    let _e511 = sheet_3;
    let _e515 = plume(((_e498 - vec2<f32>(0.24f, -0.934f)) * vec2<f32>(1.46f, 3.8f)), (_e508.w + (0.31f * _e511.z)));
    companion_1 = _e515;
    let _e517 = companion_1;
    let _e519 = p_21;
    let _e530 = sheet_3;
    let _e534 = sheet_3;
    let _e538 = plume(((_e519 - vec2<f32>(-0.576f, 0.84f)) * vec2<f32>(2.17f, 5f)), ((0.83f * _e530.z) + (0.37f * _e534.w)));
    companion_1 = (_e517 + (0.92f * _e538));
    let _e541 = companion_1;
    let _e543 = p_21;
    let _e554 = sheet_3;
    let _e557 = sheet_3;
    let _e561 = plume(((_e543 - vec2<f32>(-0.29f, -1.18f)) * vec2<f32>(2.43f, 7.4f)), (_e554.z - (0.22f * _e557.w)));
    companion_1 = (_e541 + (0.56f * _e561));
    let _e564 = companion_1;
    let _e566 = q_5;
    let _e576 = sheet_3;
    let _e578 = plume(((_e566 - vec2<f32>(0f, -0.81f)) * vec2<f32>(1.54f, 4f)), _e576.y);
    companion_1 = (_e564 + (0.72f * _e578));
    let _e581 = p_21;
    let _e584 = t_7;
    lee = (_e581 - vec2<f32>((0.43f + (0.061f * sin((_e584 * 2.7f)))), -0.956f));
    let _e595 = lee;
    let _e598 = lee;
    let _e602 = t_7;
    let _e610 = sheet_3;
    band = ((_e595.y + (0.161f * sin(((_e598.x * 3.1f) + (_e602 * 0.18f))))) + (0.196f * _e610.z));
    let _e615 = lee;
    let _e621 = sq(((_e615.x - 0.93f) / 1.55f));
    tail_1 = exp(-(_e621));
    let _e625 = band;
    let _e628 = lane(_e625, 0.022f, 0.068f);
    let _e630 = band;
    let _e634 = lane(_e630, -0.129f, 0.042f);
    let _e638 = band;
    let _e641 = lane(_e638, 0.202f, 0.036f);
    cloud_3 = ((_e628 + (0.58f * _e634)) + (0.45f * _e641));
    let _e645 = cloud_3;
    let _e646 = tail_1;
    let _e650 = sheet_3;
    let _e653 = sheet_3;
    cloud_3 = (_e645 * (_e646 * smoothstep(-0.28f, 0.2f, (_e650.w + (0.43f * _e653.z)))));
    let _e660 = tail_1;
    let _e661 = band;
    let _e664 = lane(_e661, 0.121f, 0.121f);
    shadow = (_e660 * _e664);
    let _e667 = uv_21;
    let _e670 = current_1;
    let _e678 = stormOffset(_e667, vec2<f32>((0.411f + (1.57f * _e670)), 0.294f), vec2<f32>(0.05f, 0.01f));
    high = _e678;
    let _e680 = high;
    let _e681 = sheet_3;
    let _e684 = sheet_3;
    let _e688 = plume(_e680, (_e681.w + (0.14f * _e684.z)));
    thread = _e688;
    let _e690 = thread;
    let _e692 = high;
    let _e701 = sheet_3;
    let _e703 = plume(((_e692 - vec2<f32>(1.95f, 0.28f)) * vec2<f32>(0.61f, 1.64f)), _e701.z);
    thread = (_e690 + (0.42f * _e703));
    let _e706 = paint_1;
    let _e709 = shadow;
    let _e713 = veil;
    paint_1 = (_e706 * ((1f - (0.206f * _e709)) - (0.124f * _e713)));
    let _e717 = paint_1;
    let _e723 = companion_1;
    let _e726 = veil;
    let _e730 = cloud_3;
    let _e734 = thread;
    let _e737 = sat(((((0.89f * _e723) + (0.66f * _e726)) + (0.74f * _e730)) + (0.89f * _e734)));
    return mix(_e717, vec3<f32>(0.914f, 0.983f, 1f), vec3(_e737));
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
    let _e152 = giantType;
    k_2 = (f32(_e152) - 4f);
    let _e158 = sheet_5;
    let _e164 = sheet_5;
    let _e169 = bands_6;
    let _e173 = sheet_5;
    let _e176 = k_2;
    let _e179 = k_2;
    pattern = ((((0.48f + (_e158.y * 0.63f)) + (0.15f * _e164.z)) + (0.32f * _e169)) + (0.172f * sin(((_e173.x * (12f + _e176)) + _e179))));
    let _e187 = pattern;
    bright = smoothstep(0.033f, 0.939f, _e187);
    let _e200 = giantType;
    if (_e200 == 6i) {
        {
            dark_2 = vec3<f32>(0.27f, 0.12f, 0.128f);
            high_1 = vec3<f32>(0.891f, 0.67f, 0.469f);
        }
    }
    let _e211 = giantType;
    if (_e211 == 7i) {
        {
            dark_2 = vec3<f32>(0.183f, 0.138f, 0.25f);
            high_1 = vec3<f32>(0.785f, 0.531f, 0.512f);
        }
    }
    let _e222 = giantType;
    if (_e222 == 8i) {
        {
            dark_2 = vec3<f32>(0.307f, 0.106f, 0.086f);
            high_1 = vec3<f32>(0.979f, 0.703f, 0.422f);
        }
    }
    let _e233 = dark_2;
    let _e234 = high_1;
    let _e235 = bright;
    dust = mix(_e233, _e234, vec3(_e235));
    let _e239 = dust;
    let _e246 = pattern;
    let _e247 = sheet_5;
    dust = (_e239 + (vec3<f32>(0.24f, 0.191f, 0.179f) * smoothstep(0.6f, 1.12f, (_e246 + (_e247.w * 0.36f)))));
    let _e255 = giantType;
    if (_e255 == 4i) {
        {
            let _e261 = mu_1;
            day = smoothstep(-0.23f, 0.93f, _e261);
            let _e266 = day;
            let _e270 = sheet_5;
            let _e275 = bands_6;
            heat = (((0.28f + (0.63f * _e266)) + (0.39f * _e270.y)) + (0.12f * _e275));
            let _e287 = heat;
            let _e288 = sat(_e287);
            dust = mix(vec3<f32>(0.073f, 0.043f, 0.059f), vec3<f32>(0.67f, 0.206f, 0.068f), vec3(_e288));
            let _e291 = dust;
            let _e298 = heat;
            let _e299 = sheet_5;
            dust = (_e291 + (vec3<f32>(0.19f, 0.254f, 0.146f) * smoothstep(0.72f, 1.24f, (_e298 + (_e299.w * 0.16f)))));
            let _e307 = dust;
            let _e313 = bright;
            let _e319 = day;
            dust = mix(_e307, (vec3<f32>(0.15f, 0.124f, 0.166f) + vec3((0.18f * _e313))), vec3((0.54f * (1f - _e319))));
        }
    }
    let _e324 = dust;
    return _e324;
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
    let _e152 = giantType;
    ice_1 = (_e152 == 3i);
    let _e156 = tint;
    dye = sqrt(_e156);
    let _e159 = sheet_7;
    lat_6 = _e159.x;
    let _e162 = mwStorm;
    seed_1 = fract((_e162.z * 411.61f));
    let _e170 = bands_8;
    let _e174 = sheet_7;
    let _e179 = sheet_7;
    let _e184 = lat_6;
    let _e186 = seed_1;
    let _e191 = seed_1;
    pattern_1 = ((((0.47f + (0.39f * _e170)) + (0.65f * _e174.y)) + (0.21f * _e179.z)) + (0.134f * sin(((_e184 * (14f + (_e186 * 8f))) + (_e191 * 27f)))));
    let _e199 = ice_1;
    if _e199 {
        let _e204 = dye;
        let _e210 = seed_1;
        local_23 = mix(vec3<f32>(0.036f, 0.124f, 0.382f), (_e204 * vec3<f32>(0.11f, 0.4f, 0.73f)), vec3(_e210));
    } else {
        let _e217 = dye;
        let _e223 = seed_1;
        local_23 = mix(vec3<f32>(0.152f, 0.078f, 0.119f), (_e217 * vec3<f32>(0.47f, 0.37f, 0.31f)), vec3(_e223));
    }
    let _e227 = local_23;
    deep = _e227;
    let _e229 = dye;
    let _e232 = ice_1;
    if _e232 {
        local_24 = 0.21f;
    } else {
        local_24 = 0.35f;
    }
    let _e236 = local_24;
    high_2 = mix(_e229, vec3(1f), vec3(_e236));
    let _e240 = deep;
    let _e241 = high_2;
    let _e245 = pattern_1;
    paint_2 = mix(_e240, _e241, vec3(smoothstep(-0.19f, 1.08f, _e245)));
    let _e250 = paint_2;
    let _e257 = pattern_1;
    let _e259 = sheet_7;
    paint_2 = (_e250 + (vec3<f32>(0.12f, 0.133f, 0.168f) * smoothstep(0.72f, 1.16f, (_e257 + (0.35f * _e259.w)))));
    let _e266 = mwStorm;
    hemisphere = sign((_e266.y - 0.5f));
    let _e272 = mwStorm;
    let _e277 = seed_1;
    axes_4 = (_e272.z * vec2<f32>(1f, (1.16f + (0.42f * _e277))));
    let _e283 = uv_23;
    let _e284 = mwStorm;
    let _e286 = axes_4;
    let _e287 = stormOffset(_e283, _e284.xy, _e286);
    p_22 = _e287;
    let _e290 = p_22;
    let _e292 = hemisphere;
    p_22.y = (_e290.y * _e292);
    let _e294 = weatherTime;
    timeDays = (_e294 / dayLength);
    let _e297 = p_22;
    let _e302 = p_22;
    if ((abs(_e297.x) < 4.4f) && (abs(_e302.y) < 3.7f)) {
        {
            let _e308 = timeDays;
            let _e310 = seed_1;
            phase_3 = (_e308 * (1.13f + (_e310 * 0.78f)));
            let _e316 = p_22;
            q_6 = ((_e316 - vec2<f32>(1.37f, 0.79f)) * vec2<f32>(1.75f, 1.89f));
            let _e326 = p_22;
            let _e328 = (_e326 * 2.35f);
            let _e330 = timeDays;
            let _e335 = turbulentPair(vec3<f32>(_e328.x, _e328.y, (0.27f * _e330)));
            curl_2 = _e335;
            let _e337 = p_22;
            let _e339 = curl_2;
            r_8 = length((_e337 + (0.11f * _e339)));
            let _e344 = q_6;
            let _e346 = curl_2;
            s_3 = length((_e344 - (0.19f * _e346)));
            let _e351 = phase_3;
            let _e353 = r_8;
            let _e356 = turn((_e351 + (0.98f * _e353)));
            let _e357 = p_22;
            flow_1 = (_e356 * _e357);
            let _e360 = phase_3;
            let _e365 = s_3;
            let _e368 = turn(((-(_e360) * 1.57f) - (1.42f * _e365)));
            let _e369 = q_6;
            eddy_2 = (_e368 * _e369);
            let _e372 = flow_1;
            let _e374 = (_e372 * 5.2f);
            let _e376 = timeDays;
            let _e382 = curl_2;
            let _e383 = (1.3f * _e382);
            let _e384 = seed_1;
            let _e389 = turbulentPair((vec3<f32>(_e374.x, _e374.y, (0.43f * _e376)) + vec3<f32>(_e383.x, _e383.y, _e384)));
            channels = _e389;
            let _e391 = channels;
            let _e394 = flow_1;
            let _e396 = (_e394 * 16.3f);
            let _e398 = channels;
            let _e404 = turbulentPair(vec3<f32>(_e396.x, _e396.y, (1.7f * _e398.y)));
            rolls_2 = (_e391.x + (0.42f * _e404.y));
            let _e411 = sheet_7;
            let _e416 = rolls_2;
            haze = ((0.61f + (0.21f * _e411.w)) + (0.53f * _e416));
            let _e420 = ice_1;
            if _e420 {
                let _e421 = deep;
                local_25 = (_e421 * 0.61f);
            } else {
                let _e424 = deep;
                let _e433 = seed_1;
                local_25 = mix((_e424 * 0.73f), vec3<f32>(0.758f, 0.241f, 0.093f), vec3((0.48f + (0.38f * _e433))));
            }
            let _e439 = local_25;
            core_1 = _e439;
            let _e441 = core_1;
            let _e442 = high_2;
            let _e445 = rolls_2;
            let _e450 = r_8;
            let _e452 = rolls_2;
            eye_2 = mix(_e441, _e442, vec3(((0.23f + (0.24f * _e445)) + (0.12f * sin(((18f * _e450) + (_e452 * 3.4f)))))));
            let _e462 = r_8;
            let _e465 = rolls_2;
            let _e469 = lane(_e462, (0.91f + (0.045f * _e465)), 0.164f);
            let _e471 = r_8;
            let _e474 = sheet_7;
            let _e479 = lane(_e471, (1.23f + (0.052f * _e474.w)), 0.094f);
            crown = (_e469 + (0.54f * _e479));
            let _e483 = paint_2;
            let _e484 = eye_2;
            let _e488 = r_8;
            let _e490 = rolls_2;
            paint_2 = mix(_e483, _e484, vec3((1f - smoothstep(0.69f, 1.1f, (_e488 + (0.079f * _e490))))));
            let _e497 = high_2;
            bright_1 = mix(_e497, vec3(1f), vec3(0.73f));
            let _e504 = paint_2;
            let _e505 = bright_1;
            let _e506 = crown;
            let _e507 = haze;
            let _e510 = r_8;
            let _e513 = lane(_e510, 0.43f, 0.09f);
            let _e516 = sat(((_e506 * _e507) + (0.21f * _e513)));
            paint_2 = mix(_e504, _e505, vec3(_e516));
            let _e519 = eddy_2;
            let _e521 = (_e519 * 5.4f);
            let _e523 = timeDays;
            let _e528 = turbulentPair(vec3<f32>(_e521.x, _e521.y, (0.39f * _e523)));
            spin_1 = _e528.x;
            let _e531 = paint_2;
            let _e532 = deep;
            let _e537 = s_3;
            let _e539 = spin_1;
            paint_2 = mix(_e531, _e532, vec3((0.81f * (1f - smoothstep(0.54f, 1.06f, (_e537 + (0.16f * _e539)))))));
            let _e547 = paint_2;
            let _e548 = bright_1;
            let _e551 = spin_1;
            let _e554 = s_3;
            let _e557 = spin_1;
            let _e561 = lane(_e554, (0.91f + (0.09f * _e557)), 0.23f);
            let _e563 = sat(((0.78f + (0.72f * _e551)) * _e561));
            paint_2 = mix(_e547, _e548, vec3(_e563));
            let _e566 = p_22;
            let _e572 = sq(((_e566.x - 1.52f) * 0.64f));
            let _e575 = p_22;
            let _e580 = curl_2;
            let _e585 = p_22;
            let _e590 = lane(_e575.y, ((-0.92f + (0.19f * _e580.y)) + (0.14f * _e585.x)), 0.13f);
            tail_2 = (exp(-(_e572)) * _e590);
            let _e593 = paint_2;
            let _e594 = bright_1;
            let _e595 = tail_2;
            let _e597 = sheet_7;
            let _e600 = sat((0.63f + _e597.w));
            paint_2 = mix(_e593, _e594, vec3((_e595 * _e600)));
        }
    }
    let _e604 = paint_2;
    return _e604;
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
    let _e152 = sheet_9;
    h_4 = _e152.x;
    let _e155 = h_4;
    let _e161 = h_4;
    let _e170 = h_4;
    let _e177 = h_4;
    rows_1 = ((((sin((_e155 * 23f)) * 0.31f) + (sin(((_e161 * 43f) + 0.7f)) * 0.221f)) + (sin((_e170 * 98f)) * 0.16f)) + (sin(((_e177 * 166f) + 0.9f)) * 0.091f));
    let _e187 = rows_1;
    let _e190 = h_4;
    let _e195 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.18f, (_e190 * 0.26f)), 0f);
    rows_1 = (_e187 + (0.37f * (_e195.z - 0.5f)));
    let _e201 = rows_1;
    let _e204 = h_4;
    let _e209 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, vec2<f32>(0.72f, (_e204 * 0.75f)), 0f);
    rows_1 = (_e201 + (0.18f * (_e209.y - 0.5f)));
    let _e215 = mwStorm;
    if (_e215.z > 0f) {
        let _e219 = uv_25;
        let _e220 = sheet_9;
        let _e221 = rows_1;
        let _e222 = surveyDeck(_e219, _e220, _e221);
        return _e222;
    }
    let _e223 = giantType;
    if (_e223 == 1i) {
        let _e226 = uv_25;
        let _e227 = sheet_9;
        let _e228 = rows_1;
        let _e229 = saturnClouds(_e226, _e227, _e228);
        return _e229;
    }
    let _e230 = giantType;
    let _e233 = giantType;
    if ((_e230 == 2i) || (_e233 == 3i)) {
        let _e237 = uv_25;
        let _e238 = sheet_9;
        let _e239 = rows_1;
        let _e240 = methaneClouds(_e237, _e238, _e239);
        return _e240;
    }
    let _e241 = giantType;
    if (_e241 == 10i) {
        {
            let _e246 = h_4;
            let _e253 = rows_1;
            let _e257 = sheet_9;
            band_1 = (((0.43f + (0.19f * cos((_e246 * 7.9f)))) + (0.32f * _e253)) + (0.61f * _e257.y));
            let _e272 = band_1;
            clouds = mix(vec3<f32>(0.021f, 0.071f, 0.227f), vec3<f32>(0.124f, 0.393f, 0.818f), vec3(smoothstep(0.06f, 0.68f, _e272)));
            let _e277 = h_4;
            let _e280 = lane(_e277, 0.21f, 0.066f);
            let _e281 = h_4;
            let _e285 = lane(_e281, -0.38f, 0.13f);
            let _e287 = h_4;
            let _e290 = lane(_e287, 0.68f, 0.16f);
            jet_1 = ((_e280 + _e285) + _e290);
            let _e293 = clouds;
            let _e300 = band_1;
            let _e302 = sheet_9;
            let _e309 = jet_1;
            return mix(_e293, vec3<f32>(0.615f, 0.793f, 0.942f), vec3((smoothstep(0.52f, 1.08f, (_e300 + (0.42f * _e302.w))) * (0.28f + (0.62f * _e309)))));
        }
    }
    let _e315 = giantType;
    if (_e315 == 11i) {
        {
            let _e320 = rows_1;
            let _e324 = sheet_9;
            let _e329 = sheet_9;
            let _e334 = h_4;
            band_2 = ((((0.57f + (0.47f * _e320)) + (0.49f * _e324.y)) + (0.19f * _e329.z)) + (0.093f * cos((_e334 * 16f))));
            let _e351 = band_2;
            gold = mix(vec3<f32>(0.423f, 0.211f, 0.165f), vec3<f32>(0.924f, 0.686f, 0.412f), vec3(smoothstep(0.052f, 0.798f, _e351)));
            let _e356 = gold;
            let _e363 = band_2;
            let _e365 = sheet_9;
            return mix(_e356, vec3<f32>(1f, 0.952f, 0.778f), vec3((smoothstep(0.58f, 0.98f, (_e363 + (0.26f * _e365.w))) * 0.793f)));
        }
    }
    let _e374 = giantType;
    if (_e374 == 9i) {
        {
            let _e378 = rows_1;
            let _e383 = sheet_9;
            let _e388 = sheet_9;
            f_3 = (((0.484f + (_e378 * 0.41f)) + (0.43f * _e383.y)) + (0.11f * _e388.z));
            let _e403 = f_3;
            ice_2 = mix(vec3<f32>(0.036f, 0.16f, 0.216f), vec3<f32>(0.213f, 0.51f, 0.575f), vec3(smoothstep(0.04f, 0.53f, _e403)));
            let _e408 = ice_2;
            let _e415 = f_3;
            ice_2 = mix(_e408, vec3<f32>(0.935f, 0.927f, 0.818f), vec3(smoothstep(0.36f, 0.86f, _e415)));
            let _e421 = h_4;
            let _e425 = sheet_9;
            let _e433 = h_4;
            brass = (smoothstep(0.39f, 0.85f, sin(((_e421 * 13f) + (0.53f * _e425.w)))) * smoothstep(0.06f, 0.68f, abs(_e433)));
            let _e438 = ice_2;
            let _e445 = f_3;
            let _e450 = brass;
            return mix(_e438, (vec3<f32>(0.978f, 0.577f, 0.301f) * (0.43f + (0.61f * _e445))), vec3((0.62f * _e450)));
        }
    }
    let _e454 = giantType;
    if (_e454 == 0i) {
        {
            let _e457 = h_4;
            a_16 = abs(_e457);
            let _e460 = a_16;
            let _e463 = lane(_e460, 0.22f, 0.077f);
            let _e465 = a_16;
            let _e468 = lane(_e465, 0.49f, 0.088f);
            let _e472 = a_16;
            let _e475 = lane(_e472, 0.81f, 0.053f);
            b_3 = ((_e463 + (0.69f * _e468)) + (0.49f * _e475));
            let _e488 = b_3;
            let _e493 = rows_1;
            let _e496 = sheet_9;
            let _e501 = sheet_9;
            return (mix(vec3<f32>(0.906f, 0.849f, 0.761f), vec3<f32>(0.668f, 0.354f, 0.192f), vec3((0.73f * _e488))) + vec3((((0.14f * _e493) + (0.24f * _e496.y)) + (0.11f * _e501.z))));
        }
    }
    let _e507 = sheet_9;
    let _e508 = rows_1;
    let _e509 = mu_3;
    let _e510 = youngClouds(_e507, _e508, _e509);
    return _e510;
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
    let _e160 = p_24;
    let _e161 = frequency;
    let _e163 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e160 * _e161));
    warp = _e163.yz;
    let _e166 = p_24;
    let _e167 = shape;
    let _e170 = warp;
    let _e173 = scale_6;
    let _e174 = shape;
    let _e176 = gradient_7;
    let _e177 = fbm(((_e166 * _e167) + (4f * _e170)), (_e173 * _e174), _e176);
    return _e177;
}

fn tile(uv_26: vec2<f32>, gradient_8: mat2x2<f32>, strength: ptr<function, f32>) -> vec4<f32> {
    var uv_27: vec2<f32>;
    var gradient_9: mat2x2<f32>;
    var p_25: vec2<f32>;
    var tex: vec4<f32>;

    uv_27 = uv_26;
    gradient_9 = gradient_8;
    let _e151 = tileWeight;
    let _e154 = tileBody;
    if ((_e151 <= 0.001f) || (_e154 != body)) {
        {
            (*strength) = 0f;
            return vec4(0f);
        }
    }
    let _e160 = uv_27;
    let _e161 = tileOrigin;
    p_25 = (_e160 - _e161);
    let _e165 = p_25;
    p_25.x = fract(_e165.x);
    let _e168 = p_25;
    p_25 = (_e168 * vec2<f32>(6f, 3f));
    let _e173 = tileWeight;
    let _e177 = p_25;
    let _e182 = p_25;
    (*strength) = (_e173 * (1f - smoothstep(0.41f, 0.498f, max(abs((_e177.x - 0.5f)), abs((_e182.y - 0.5f))))));
    let _e191 = p_25;
    let _e192 = gradient_9;
    let _e193 = readEarthMap(pv_localTile_texture, pv_localTile_sampler, _e191, _e192);
    tex = _e193;
    let _e196 = tex;
    let _e202 = sat(((_e196.w - 0.156863f) * 1.187f));
    tex.w = _e202;
    let _e203 = tex;
    return _e203;
}

fn rawCloud(p_26: vec2<f32>, gradient_10: mat2x2<f32>) -> f32 {
    var p_27: vec2<f32>;
    var gradient_11: mat2x2<f32>;
    var w_2: f32;
    var detailMap: vec4<f32>;

    p_27 = p_26;
    gradient_11 = gradient_10;
    let _e151 = p_27;
    let _e152 = gradient_11;
    let _e155 = tile(_e151, _e152, (&w_2));
    detailMap = _e155;
    let _e157 = p_27;
    let _e158 = gradient_11;
    let _e159 = readEarthMap(pv_weather_texture, pv_weather_sampler, _e157, _e158);
    let _e161 = detailMap;
    let _e163 = w_2;
    return mix(_e159.x, _e161.w, _e163);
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
    let _e150 = p_29;
    let _e151 = gradient_13;
    let _e152 = rawCloud(_e150, _e151);
    alpha = _e152;
    let _e154 = detail_1;
    if !(_e154) {
        {
            let _e159 = altitude;
            close = (1f - smoothstep(270000f, 1750000f, _e159));
            let _e163 = close;
            if (_e163 < 0.005f) {
                let _e166 = alpha;
                return _e166;
            }
            let _e171 = p_29;
            let _e172 = scale_7;
            q_7 = (_e171 * _e172);
            let _e175 = scale_7;
            let _e176 = gradient_13;
            let _e177 = noisePixels(_e175, _e176);
            pixels_3 = _e177;
            let _e179 = q_7;
            let _e180 = pixels_3;
            let _e181 = noise(_e179, _e180);
            cell_1 = _e181;
            let _e183 = q_7;
            let _e186 = cell_1;
            let _e191 = pixels_3;
            let _e194 = noise(((_e183 * 4.3f) + vec2((_e186 * 0.71f))), (_e191 * 4.3f));
            tuft_1 = _e194;
            let _e196 = q_7;
            let _e199 = tuft_1;
            let _e204 = pixels_3;
            let _e207 = noise(((_e196 * 13.9f) + vec2((_e199 * 1.6f))), (_e204 * 13.9f));
            ripple = _e207;
            let _e209 = alpha;
            let _e211 = cell_1;
            let _e214 = tuft_1;
            let _e218 = ripple;
            let _e223 = close;
            let _e227 = alpha;
            let _e231 = sat((_e209 + ((((((0.49f * _e211) + (0.35f * _e214)) + (0.25f * _e218)) - 0.53f) * _e223) * smoothstep(0f, 0.28f, _e227))));
            return _e231;
        }
    }
    let _e232 = p_29;
    let _e236 = gradient_13;
    let _e237 = cloudDetail((_e232 * 26400f), 26400f, _e236);
    f_4 = _e237;
    let _e239 = p_29;
    let _e242 = f_4;
    let _e248 = gradient_13;
    let _e249 = cloudDetail(((_e239 * 78200f) + vec2((_e242 * 1.6f))), 78200f, _e248);
    cumulus = _e249;
    let _e251 = p_29;
    let _e254 = f_4;
    let _e260 = gradient_13;
    let _e261 = cloudDetail(((_e251 * 8700f) + vec2((_e254 * 1.4f))), 8700f, _e260);
    cells = _e261;
    let _e263 = f_4;
    let _e268 = cumulus;
    let _e274 = cells;
    d_3 = ((((_e263 - 0.5f) * 0.81f) + ((_e268 - 0.52f) * 0.69f)) + ((_e274 - 0.44f) * 0.63f));
    let _e281 = alpha;
    let _e282 = d_3;
    let _e285 = alpha;
    let _e293 = alpha;
    let _e300 = cumulus;
    let _e305 = cells;
    let _e309 = sat(((_e281 + ((_e282 * min(1f, (0.51f + (_e285 * 2f)))) * smoothstep(0.004f, 0.19f, _e293))) + ((0.17f * smoothstep(0.64f, 0.81f, _e300)) * smoothstep(0.4f, 0.69f, _e305))));
    return _e309;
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
    let _e150 = eye_3;
    let _e151 = dir_1;
    q_8 = dot(_e150, _e151);
    let _e154 = dir_1;
    let _e155 = dir_1;
    a_17 = dot(_e154, _e155);
    let _e158 = c_3;
    let _e159 = shell_1;
    let _e161 = shell_1;
    k_3 = (_e158 - (_e159 * (2f + _e161)));
    let _e166 = q_8;
    let _e167 = q_8;
    let _e169 = a_17;
    let _e170 = k_3;
    disc = ((_e166 * _e167) - (_e169 * _e170));
    let _e174 = disc;
    if (_e174 <= 0f) {
        return -1f;
    }
    let _e179 = disc;
    r_9 = sqrt(_e179);
    let _e182 = k_3;
    if (_e182 < 0f) {
        let _e185 = q_8;
        let _e187 = r_9;
        let _e189 = a_17;
        local_26 = ((-(_e185) + _e187) / _e189);
    } else {
        let _e191 = k_3;
        let _e192 = q_8;
        let _e194 = r_9;
        local_26 = (_e191 / (-(_e192) + _e194));
    }
    let _e198 = local_26;
    return _e198;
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
    let _e152 = p_31;
    let _e153 = fwidth(_e152);
    footprint_3 = _e153;
    let _e154 = width_4;
    let _e159 = footprint_3;
    w_3 = (vec2(_e154) + min(vec2(0.48f), (0.65f * _e159)));
    let _e167 = w_3;
    let _e168 = p_31;
    let _e177 = width_4;
    let _e179 = w_3;
    lamp_2 = (((vec2(1f) - smoothstep(vec2(0f), _e167, abs((fract(_e168) - vec2(0.5f))))) * _e177) / _e179);
    let _e182 = lamp_2;
    let _e184 = lamp_2;
    return max(_e182.x, _e184.y);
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
    let _e156 = uv_29;
    xy = ((_e156 - vec2(0.5f)) * vec2<f32>(34280f, -20015f));
    let _e166 = p_33;
    let _e169 = flatten;
    let _e175 = uvmap(normalize((_e166 * vec3<f32>(1f, (1f / _e169), 1f))));
    local_27 = (_e175 - vec2<f32>(0.83741665f, 0.6735f));
    let _e181 = local_27;
    local_27 = (_e181 * vec2<f32>(34280f, -20015f));
    let _e187 = local_27;
    let _e188 = local_27;
    river = (dot(_e187, _e188) < 1230f);
    let _e193 = river;
    if _e193 {
        let _e194 = local_27;
        xy = _e194;
    }
    let _e195 = xy;
    let _e199 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e195 * 0.00121f), 0f);
    coarse = _e199.yz;
    let _e202 = xy;
    let _e206 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e202 * 0.00564f), 0f);
    zone = _e206.xw;
    let _e209 = xy;
    let _e214 = xy;
    let _e219 = coarse;
    let _e226 = zone;
    q_9 = ((_e209 + ((0.084f + (1.285f * smoothstep(0.6f, 7f, length(_e214)))) * (_e219 - vec2(0.5f)))) + (0.22f * (_e226 - vec2(0.5f))));
    let _e236 = q_9;
    let _e242 = pixel_2;
    let _e247 = avenue((_e236 / vec2<f32>(0.112f, 0.098f)), 0.039f, (_e242 / vec2<f32>(0.112f, 0.098f)));
    block = _e247;
    let _e249 = q_9;
    let _e259 = pixel_2;
    let _e264 = avenue(((_e249 / vec2<f32>(0.467f, 0.49f)) + vec2<f32>(0.143f, 0.366f)), 0.026f, (_e259 / vec2<f32>(0.467f, 0.49f)));
    ring = _e264;
    let _e274 = q_9;
    let _e276 = zone;
    let _e292 = pixel_2;
    let _e298 = avenue(((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * (_e274 + (0.41f * _e276))) / vec2<f32>(1.43f, 1.061f)), 0.017f, ((mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(0.342f, 0.94f)) * _e292) / vec2<f32>(1.43f, 1.061f)));
    trunk = _e298;
    let _e300 = q_9;
    let _e302 = coarse;
    let _e306 = zone;
    let _e314 = pixel_2;
    let _e319 = avenue((((_e300 + (0.73f * _e302)) + (0.65f * _e306)) / vec2<f32>(3.35f, 2.4f)), 0.011f, (_e314 / vec2<f32>(3.35f, 2.4f)));
    bypass = _e319;
    let _e324 = distanceKm_1;
    spread = (1f - smoothstep(97f, 384f, _e324));
    let _e328 = xy;
    let _e332 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e328 * 0.00041f), 0f);
    belt_2 = _e332.x;
    let _e335 = xy;
    let _e339 = distanceKm_1;
    let _e345 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (_e335 * 0.046f), log2(clamp((0.03f * _e339), 1f, 16f)));
    detail = _e345.x;
    let _e350 = detail;
    let _e354 = block;
    let _e358 = ring;
    let _e362 = trunk;
    let _e366 = bypass;
    housing = (((((0.075f + (0.12f * _e350)) + (0.37f * _e354)) + (0.58f * _e358)) + (0.73f * _e362)) + (0.79f * _e366));
    let _e373 = zone;
    let _e377 = coarse;
    let _e382 = detail;
    busy = smoothstep(0.22f, 0.74f, (((0.36f * _e373.x) + (0.51f * _e377.y)) + (0.13f * _e382)));
    let _e389 = coarse;
    let _e394 = belt_2;
    let _e398 = detail;
    regional = (((0.29f + (0.58f * _e389.x)) + (0.22f * _e394)) + (0.113f * _e398));
    let _e402 = regional;
    let _e405 = busy;
    let _e408 = housing;
    let _e410 = spread;
    density_1 = mix(_e402, ((0.25f + (0.83f * _e405)) * _e408), _e410);
    let _e413 = river;
    if _e413 {
        {
            let _e414 = q_9;
            let _e420 = xy;
            let _e425 = coarse;
            band_3 = abs(((_e414.y + 0.421f) + ((smoothstep(0.89f, 2.22f, length(_e420)) * 2.35f) * (_e425.x - 0.5f))));
            let _e433 = density_1;
            let _e438 = band_3;
            density_1 = (_e433 * mix(0.12f, 1f, smoothstep(0.079f, 0.176f, _e438)));
        }
    }
    let _e452 = zone;
    lights = mix(vec3<f32>(1f, 0.79f, 0.66f), vec3<f32>(0.69f, 1.08f, 1.71f), vec3(smoothstep(0.66f, 0.83f, _e452.y)));
    let _e458 = radiance_1;
    let _e459 = lights;
    let _e461 = density_1;
    let _e465 = spread;
    return (((_e458 * _e459) * _e461) * (1.16f + (0.86f * _e465)));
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
    let _e164 = surfaceGradient;
    cloudGradient = _e164;
    let _e166 = light;
    L = _e166;
    let _e171 = mu_5;
    let _e173 = sunlit;
    daylight = (smoothstep(-0.105f, 0.27f, _e171) * _e173);
    let _e180 = mu_5;
    dusk = (1f - smoothstep(-0.17f, 0.08f, _e180));
    let _e184 = uv_31;
    let _e185 = surfaceGradient;
    let _e186 = readEarthMap(pv_albedo_texture, pv_albedo_sampler, _e184, _e185);
    land = _e186.xyz;
    let _e190 = uv_31;
    let _e191 = surfaceGradient;
    let _e194 = tile(_e190, _e191, (&w_4));
    detailMap_1 = _e194;
    let _e196 = land;
    let _e197 = detailMap_1;
    let _e199 = w_4;
    land = mix(_e196, _e197.xyz, vec3(_e199));
    let _e202 = uv_31;
    let _e203 = surfaceGradient;
    let _e204 = readEarthMap(pv_ocean_texture, pv_ocean_sampler, _e202, _e203);
    mask = _e204.xy;
    let _e209 = mask;
    water = smoothstep(0.26f, 0.8f, _e209.x);
    let _e215 = land;
    let _e217 = land;
    let _e224 = land;
    coast = (smoothstep(0.002f, 0.059f, (_e215.z - _e217.y)) * (1f - smoothstep(0.11f, 0.29f, _e224.x)));
    let _e233 = mask;
    transition = (1f - smoothstep(0.22f, 0.5f, abs((_e233.x - 0.5f))));
    let _e241 = water;
    let _e242 = coast;
    let _e243 = w_4;
    let _e246 = transition;
    water = mix(_e241, _e242, ((_e243 * 0.41f) * _e246));
    let _e249 = land;
    let _e254 = water;
    let _e258 = land;
    land = mix(_e249, vec3<f32>(0.014f, 0.028f, 0.095f), vec3(((_e254 * (1f - smoothstep(0.05f, 0.13f, _e258.y))) * 0.83f)));
    let _e271 = mask;
    let _e278 = dusk;
    night = (((vec3<f32>(1f, 0.56f, 0.205f) * pow(_e271.y, 0.85f)) * 2.1f) * _e278);
    let _e286 = land;
    base = (_e286 * vec3<f32>(1.04f, 1.1f, 1.14f));
    let _e297 = land;
    deep_1 = (vec3<f32>(0.011f, 0.064f, 0.148f) + (_e297 * vec3<f32>(0.47f, 0.67f, 0.73f)));
    let _e305 = deep_1;
    let _e310 = uv_31;
    let _e318 = surfaceGradient;
    let _e319 = fbm((_e310 * vec2<f32>(460f, 230f)), vec2<f32>(460f, 230f), _e318);
    deep_1 = (_e305 + (vec3<f32>(0.005f, 0.023f, 0.034f) * (_e319 - 0.5f)));
    let _e324 = base;
    let _e325 = deep_1;
    let _e326 = water;
    base = mix(_e324, _e325, vec3(_e326));
    let _e330 = n_4;
    let _e331 = dir_3;
    let _e334 = sat((1f + dot(_e330, _e331)));
    f_5 = _e334;
    let _e337 = dist_1;
    let _e338 = radius;
    distanceKm_2 = max(0f, ((_e337 * _e338) * 0.001f));
    let _e347 = distanceKm_2;
    near = (1f - smoothstep(80f, 1600f, _e347));
    let _e351 = near;
    let _e354 = dusk;
    let _e358 = mask;
    if (((_e351 > 0.005f) && (_e354 > 0.001f)) && (_e358.y > 0.003f)) {
        {
            let _e363 = night;
            let _e364 = uv_31;
            let _e365 = p_35;
            let _e366 = distanceKm_2;
            let _e367 = night;
            let _e368 = surfaceGradient;
            let _e369 = nightDistrict(_e364, _e365, _e366, _e367, _e368);
            let _e370 = near;
            night = mix(_e363, _e369, vec3(_e370));
        }
    }
    let _e374 = weatherTime;
    let _e381 = weatherAge((_e374 / 98496f), (&blendWeather));
    age_7 = (_e381 * 1.14f);
    let _e389 = n_4;
    cloudNormal = _e389;
    let _e391 = uv_31;
    uvC = _e391;
    let _e393 = uv_31;
    uvB = _e393;
    let _e398 = blendWeather;
    let _e400 = blendWeather;
    other = min(_e398, (1f - _e400));
    let _e404 = dir_3;
    let _e406 = layerDist(_e404, 0.00097f);
    cloudT = _e406;
    let _e408 = altitude;
    let _e411 = cloudT;
    let _e414 = cloudT;
    let _e415 = dist_1;
    if ((_e408 > 6050f) || ((_e411 > 0f) && (_e414 < _e415))) {
        {
            let _e419 = eye_3;
            let _e420 = dir_3;
            let _e422 = cloudT;
            spot = (_e419 + (_e420 * max(0f, _e422)));
            let _e427 = spot;
            cloudNormal = normalize(_e427);
            let _e429 = cloudNormal;
            let _e430 = uvmap(_e429);
            pc = _e430;
            let _e432 = p_35;
            let _e433 = L;
            let _e436 = mu_5;
            let _e443 = uvmap(normalize((_e432 + ((_e433 * 0.00106f) / vec3(max(_e436, 0.14f))))));
            shadow_1 = _e443;
            let _e445 = blendWeather;
            if (_e445 > 0.5f) {
                let _e448 = age_7;
                local_28 = _e448.y;
            } else {
                let _e450 = age_7;
                local_28 = _e450.x;
            }
            let _e453 = local_28;
            timeA = _e453;
            let _e455 = pc;
            let _e456 = timeA;
            let _e457 = earthDrift(_e455, _e456);
            uvC = _e457;
            let _e458 = shadow_1;
            let _e459 = timeA;
            let _e460 = earthDrift(_e458, _e459);
            shA = _e460;
            let _e462 = uvC;
            let _e463 = cloudGradient;
            let _e464 = cloud_4(_e462, _e463);
            cover = _e464;
            let _e465 = shA;
            let _e466 = cloudGradient;
            let _e467 = rawCloud(_e465, _e466);
            shade_1 = _e467;
            let _e469 = other;
            if (_e469 > 0.001f) {
                {
                    let _e472 = blendWeather;
                    if (_e472 > 0.5f) {
                        let _e475 = age_7;
                        local_29 = _e475.x;
                    } else {
                        let _e477 = age_7;
                        local_29 = _e477.y;
                    }
                    let _e480 = local_29;
                    timeB = _e480;
                    let _e482 = pc;
                    let _e483 = timeB;
                    let _e484 = earthDrift(_e482, _e483);
                    uvB = _e484;
                    let _e485 = cover;
                    let _e486 = uvB;
                    let _e487 = cloudGradient;
                    let _e488 = cloud_4(_e486, _e487);
                    let _e489 = other;
                    cover = mix(_e485, _e488, _e489);
                    let _e491 = shade_1;
                    let _e492 = shadow_1;
                    let _e493 = timeB;
                    let _e494 = earthDrift(_e492, _e493);
                    let _e495 = cloudGradient;
                    let _e496 = rawCloud(_e494, _e495);
                    let _e497 = other;
                    shade_1 = mix(_e491, _e496, _e497);
                }
            }
            let _e499 = dir_3;
            let _e501 = layerDist(_e499, 0.00187f);
            highT = _e501;
            let _e503 = eye_3;
            let _e504 = dir_3;
            let _e506 = highT;
            let _e511 = uvmap(normalize((_e503 + (_e504 * max(0f, _e506)))));
            top = _e511;
            let _e513 = top;
            let _e514 = timeA;
            let _e515 = highDrift(_e513, _e514);
            high_3 = _e515;
            let _e517 = high_3;
            let _e518 = cloudGradient;
            let _e519 = rawCloud(_e517, _e518);
            cirrus = _e519;
            let _e521 = high_3;
            let _e523 = shadow_1;
            let _e524 = pc;
            let _e528 = cloudGradient;
            let _e529 = rawCloud((_e521 + (1.87f * (_e523 - _e524))), _e528);
            thinShade = _e529;
            let _e531 = other;
            if (_e531 > 0.001f) {
                {
                    let _e534 = top;
                    let _e535 = blendWeather;
                    if (_e535 > 0.5f) {
                        let _e538 = age_7;
                        local_30 = _e538.x;
                    } else {
                        let _e540 = age_7;
                        local_30 = _e540.y;
                    }
                    let _e543 = local_30;
                    let _e544 = highDrift(_e534, _e543);
                    highB = _e544;
                    let _e546 = cirrus;
                    let _e547 = highB;
                    let _e548 = cloudGradient;
                    let _e549 = rawCloud(_e547, _e548);
                    let _e550 = other;
                    cirrus = mix(_e546, _e549, _e550);
                    let _e552 = thinShade;
                    let _e553 = highB;
                    let _e555 = shadow_1;
                    let _e556 = pc;
                    let _e560 = cloudGradient;
                    let _e561 = rawCloud((_e553 + (1.87f * (_e555 - _e556))), _e560);
                    let _e562 = other;
                    thinShade = mix(_e552, _e561, _e562);
                }
            }
            let _e564 = cover;
            let _e568 = cirrus;
            let _e572 = cover;
            let _e576 = sat((_e564 + ((0.234f * smoothstep(0.16f, 0.76f, _e568)) * (1f - _e572))));
            cover = _e576;
            let _e577 = radius;
            let _e580 = cloudNormal;
            let _e581 = fwidth(_e580);
            footprintKm_2 = ((_e577 * 0.001f) * length(_e581));
            let _e585 = pc;
            let _e586 = cycloneOffset(_e585);
            core_2 = _e586;
            let _e588 = core_2;
            let _e590 = core_2;
            if (dot(_e588.xy, _e590.xy) < 1.36f) {
                {
                    let _e595 = core_2;
                    let _e596 = footprintKm_2;
                    let _e597 = cycloneCloud(_e595, _e596);
                    tropical = _e597;
                    let _e598 = cover;
                    let _e599 = tropical;
                    let _e601 = tropical;
                    cover = mix(_e598, _e599.y, _e601.x);
                    let _e604 = shadow_1;
                    let _e605 = cycloneOffset(_e604);
                    let _e606 = footprintKm_2;
                    let _e607 = cycloneCloud(_e605, _e606);
                    dark_3 = _e607;
                    let _e609 = shade_1;
                    let _e610 = dark_3;
                    let _e612 = dark_3;
                    shade_1 = mix(_e609, _e610.y, _e612.x);
                }
            }
            let _e617 = shade_1;
            let _e619 = thinShade;
            cloudShadow = smoothstep(0.03f, 0.67f, (_e617 + (0.114f * _e619)));
        }
    }
    let _e634 = mu_5;
    sunColor = mix(vec3<f32>(1f, 0.48f, 0.21f), vec3<f32>(1f, 0.99f, 1f), vec3(smoothstep(-0.1f, 0.26f, _e634)));
    let _e639 = L;
    let _e640 = dir_3;
    h_5 = normalize((_e639 - _e640));
    let _e644 = n_4;
    let _e645 = h_5;
    let _e647 = sat(dot(_e644, _e645));
    let _e652 = n_4;
    let _e653 = h_5;
    let _e655 = sat(dot(_e652, _e653));
    spec = ((pow(_e647, 104f) * 0.55f) + (pow(_e655, 920f) * 0.5f));
    let _e662 = detail_1;
    let _e663 = near;
    if (_e662 && (_e663 > 0.02f)) {
        {
            let _e667 = uv_31;
            let _e675 = surfaceGradient;
            let _e676 = fbm((_e667 * vec2<f32>(92000f, 46000f)), vec2<f32>(92000f, 46000f), _e675);
            chop = _e676;
            let _e678 = spec;
            let _e681 = chop;
            spec = (_e678 * (0.83f + (0.33f * _e681)));
            let _e685 = base;
            let _e687 = chop;
            let _e692 = near;
            base = (_e685 * (1f + (((_e687 - 0.5f) * 0.24f) * _e692)));
        }
    }
    let _e696 = base;
    let _e699 = mu_5;
    let _e700 = sat(_e699);
    let _e705 = sunColor;
    let _e711 = spec;
    let _e713 = water;
    let _e716 = f_5;
    let _e720 = daylight;
    let _e724 = cloudShadow;
    surface = ((((_e696 * (0.63f + (0.59f * sqrt(_e700)))) + ((((_e705 * vec3<f32>(1f, 0.89f, 0.71f)) * _e711) * _e713) * (0.38f + _e716))) * _e720) * (1f - (0.68f * _e724)));
    let _e729 = surface;
    let _e730 = sunColor;
    let _e732 = ambient;
    let _e734 = daylight;
    let _e738 = base;
    let _e742 = night;
    surface = ((((_e729 * _e730) + (_e732 * (1f - _e734))) + (_e738 * 0.038f)) + _e742);
    let _e744 = altitude;
    if (_e744 > 8500f) {
        {
            let _e747 = L;
            let _e748 = cloudNormal;
            cloudSun = dot(_e747, _e748);
            let _e751 = cloudNormal;
            let _e753 = L;
            let _e757 = uvmap(normalize((_e751 + (0.0035f * _e753))));
            let _e758 = cloudNormal;
            let _e759 = uvmap(_e758);
            ld = (_e757 - _e759);
            let _e763 = uvC;
            let _e764 = ld;
            let _e768 = cloudGradient;
            let _e769 = rawCloud((_e763 + (_e764 * 0.4f)), _e768);
            let _e772 = uvC;
            let _e773 = ld;
            let _e777 = cloudGradient;
            let _e778 = rawCloud((_e772 + (_e773 * 1.34f)), _e777);
            ahead = ((0.64f * _e769) + (0.3f * _e778));
            let _e782 = other;
            if (_e782 > 0.001f) {
                let _e785 = ahead;
                let _e787 = uvB;
                let _e788 = ld;
                let _e792 = cloudGradient;
                let _e793 = rawCloud((_e787 + (_e788 * 0.4f)), _e792);
                let _e796 = uvB;
                let _e797 = ld;
                let _e801 = cloudGradient;
                let _e802 = rawCloud((_e796 + (_e797 * 1.34f)), _e801);
                let _e805 = other;
                ahead = mix(_e785, ((0.64f * _e793) + (0.3f * _e802)), _e805);
            }
            let _e809 = cover;
            let _e812 = ahead;
            let _e814 = sat(((0.71f + (0.94f * _e809)) - _e812));
            shading = _e814;
            let _e816 = shading;
            let _e817 = tropical;
            let _e819 = tropical;
            shading = mix(_e816, _e817.z, _e819.x);
            let _e826 = sunColor;
            let _e829 = shading;
            let _e835 = cloudSun;
            let _e836 = sat(_e835);
            let _e841 = sunlit;
            let _e845 = cloudSun;
            clouds_1 = mix(vec3<f32>(0.029f, 0.039f, 0.066f), ((_e826 * (0.52f + (0.7f * _e829))) * (0.69f + (0.44f * sqrt(_e836)))), vec3((_e841 * smoothstep(-0.13f, 0.22f, _e845))));
            let _e851 = clouds_1;
            let _e852 = night;
            clouds_1 = (_e851 + (_e852 * 0.18f));
            let _e860 = cover;
            density_2 = (1f - exp((-3.85f * pow(max(0f, _e860), 1.39f))));
            let _e868 = surface;
            let _e869 = clouds_1;
            let _e870 = density_2;
            let _e873 = altitude;
            surface = mix(_e868, _e869, vec3((_e870 * smoothstep(8500f, 27000f, _e873))));
        }
    }
    let _e879 = n_4;
    let _e880 = dir_3;
    let _e883 = sat(-(dot(_e879, _e880)));
    horizon = (1f - _e883);
    let _e889 = horizon;
    airMass = (1f / max(0.045f, (1f - _e889)));
    let _e897 = airMass;
    let _e900 = distanceKm_2;
    skyAmount = (1f - exp(((-0.108f * _e897) * min(1f, (_e900 / 20f)))));
    let _e918 = horizon;
    scatter = mix(vec3<f32>(0.156f, 0.409f, 0.81f), vec3<f32>(0.39f, 0.73f, 1.04f), vec3(smoothstep(0.59f, 0.98f, _e918)));
    let _e926 = mu_5;
    let _e928 = sunlit;
    terminator = (smoothstep(-0.21f, 0.19f, _e926) * _e928);
    let _e935 = scatter;
    let _e936 = terminator;
    scatter = mix(vec3<f32>(0.011f, 0.026f, 0.057f), _e935, vec3(_e936));
    let _e939 = scatter;
    let _e947 = mu_5;
    let _e954 = horizon;
    scatter = (_e939 + ((vec3<f32>(0.3f, 0.051f, 0.003f) * (1f - smoothstep(0f, 0.16f, abs((_e947 + 0.052f))))) * _e954));
    let _e957 = surface;
    let _e958 = scatter;
    let _e959 = skyAmount;
    let _e962 = altitude;
    surface = mix(_e957, _e958, vec3((_e959 * smoothstep(27000f, 98000f, _e962))));
    let _e967 = surface;
    let _e972 = horizon;
    let _e976 = terminator;
    let _e980 = altitude;
    surface = (_e967 + (((vec3<f32>(0.15f, 0.26f, 0.34f) * pow(_e972, 14f)) * _e976) * smoothstep(27000f, 98000f, _e980)));
    let _e984 = surface;
    return _e984;
}

fn gasRim() -> vec3<f32> {
    let _e146 = mwStorm;
    if (_e146.z > 0f) {
        let _e150 = tint;
        return sqrt(_e150);
    }
    let _e152 = giantType;
    if (_e152 == 1i) {
        return vec3<f32>(0.919f, 0.799f, 0.632f);
    }
    let _e159 = giantType;
    if (_e159 == 2i) {
        return vec3<f32>(0.603f, 0.934f, 0.957f);
    }
    let _e166 = giantType;
    if (_e166 == 3i) {
        return vec3<f32>(0.372f, 0.718f, 0.992f);
    }
    let _e173 = giantType;
    if (_e173 == 4i) {
        return vec3<f32>(0.551f, 0.49f, 0.63f);
    }
    let _e180 = giantType;
    if (_e180 == 9i) {
        return vec3<f32>(0.354f, 0.741f, 0.876f);
    }
    let _e187 = giantType;
    if (_e187 == 10i) {
        return vec3<f32>(0.315f, 0.506f, 0.985f);
    }
    let _e194 = giantType;
    if (_e194 == 11i) {
        return vec3<f32>(0.984f, 0.728f, 0.451f);
    }
    let _e201 = giantType;
    if (_e201 > 4i) {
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
    let _e157 = giantAges((&mixer));
    age_8 = _e157;
    let _e159 = uv_33;
    let _e160 = age_8;
    let _e162 = belt(_e159, _e160.x);
    a_18 = _e162;
    let _e164 = uv_33;
    let _e165 = age_8;
    let _e167 = belt(_e164, _e165.y);
    b_4 = _e167;
    let _e169 = p_37;
    let _e171 = fwidth(normalize(_e169));
    foot = length(_e171);
    let _e174 = a_18;
    let _e175 = foot;
    let _e176 = cloudSheet(_e174, _e175);
    sheet_10 = _e176;
    let _e178 = mixer;
    if (_e178 > 0.001f) {
        let _e181 = sheet_10;
        let _e182 = b_4;
        let _e183 = foot;
        let _e184 = cloudSheet(_e182, _e183);
        let _e185 = mixer;
        sheet_10 = mix(_e181, _e184, vec4(_e185));
    }
    let _e189 = giantType;
    if (_e189 == 0i) {
        {
            let _e193 = textureDimensions(pv_albedo_texture, 0i);
            mapped_2 = (vec2<i32>(_e193).x > 1i);
            let _e199 = mapped_2;
            if _e199 {
                let _e200 = a_18;
                let _e201 = readMap(pv_albedo_texture, pv_albedo_sampler, _e200);
                let _e203 = b_4;
                let _e204 = readMap(pv_albedo_texture, pv_albedo_sampler, _e203);
                let _e206 = mixer;
                local_31 = mix(_e201.xyz, _e204.xyz, vec3(_e206));
            } else {
                let _e209 = uv_33;
                let _e210 = sheet_10;
                let _e211 = mu_7;
                let _e212 = giantDeck(_e209, _e210, _e211);
                local_31 = _e212;
            }
            let _e214 = local_31;
            tex_1 = _e214;
            let _e223 = uv_33;
            let _e224 = center_2;
            let _e225 = scale_8;
            let _e226 = stormOffset(_e223, _e224, _e225);
            oval_2 = _e226;
            let _e228 = oval_2;
            r_10 = length(_e228);
            let _e233 = r_10;
            let _e238 = r_10;
            rim_1 = (smoothstep(0.04f, 0.66f, _e233) * (1f - smoothstep(0.82f, 1.22f, _e238)));
            let _e243 = weatherTime;
            let _e248 = turn(((-(_e243) / dayLength) * 1.0471976f));
            let _e249 = oval_2;
            tracer = (_e248 * _e249);
            let _e252 = center_2;
            let _e253 = tracer;
            let _e254 = scale_8;
            rotating = (_e252 + (_e253 * _e254));
            let _e258 = rotating;
            let _e259 = readMap(pv_albedo_texture, pv_albedo_sampler, _e258);
            spot_1 = _e259.xyz;
            let _e262 = mapped_2;
            if _e262 {
                let _e263 = tex_1;
                let _e264 = spot_1;
                let _e265 = rim_1;
                tex_1 = mix(_e263, _e264, vec3(_e265));
            }
            let _e271 = r_10;
            let _e273 = sheet_10;
            red = (1f - smoothstep(0.59f, 1.06f, (_e271 + (0.09f * _e273.z))));
            let _e280 = tex_1;
            let _e287 = sheet_10;
            let _e292 = red;
            let _e293 = mapped_2;
            if _e293 {
                local_32 = 0.29f;
            } else {
                local_32 = 1f;
            }
            let _e297 = local_32;
            tex_1 = mix(_e280, (vec3<f32>(0.864f, 0.316f, 0.134f) * (1f + (0.18f * _e287.y))), vec3((_e292 * _e297)));
            let _e301 = tex_1;
            let _e302 = oval_2;
            let _e303 = foot;
            let _e304 = redSpotCloud(_e301, _e302, _e303);
            tex_1 = _e304;
            let _e309 = tex_1;
            tex_1 = (((vec3<f32>(1.025f, 0.965f, 0.907f) * (_e309 - vec3(0.5f))) * 1.12f) + vec3<f32>(0.517f, 0.489f, 0.452f));
            let _e321 = tex_1;
            let _e324 = sheet_10;
            let _e329 = sheet_10;
            tex_1 = (_e321 * ((1f + (0.136f * _e324.y)) + (0.106f * _e329.z)));
        }
    } else {
        let _e334 = uv_33;
        let _e335 = sheet_10;
        let _e336 = mu_7;
        let _e337 = giantDeck(_e334, _e335, _e336);
        tex_1 = _e337;
    }
    let _e338 = foot;
    if (_e338 < 0.0026f) {
        {
            let _e341 = uv_33;
            let _e346 = sheet_10;
            lat_7 = mix(((_e341.y - 0.5f) * PI), _e346.x, 0.109f);
            let _e351 = giantType;
            if (_e351 == 3i) {
                local_35 = -153f;
            } else {
                let _e356 = giantType;
                if (_e356 == 2i) {
                    local_34 = -51f;
                } else {
                    let _e361 = giantType;
                    let _e364 = giantType;
                    if ((_e361 == 4i) || (_e364 == 10i)) {
                        local_33 = 1070f;
                    } else {
                        local_33 = 77f;
                    }
                    let _e371 = local_33;
                    local_34 = _e371;
                }
                let _e373 = local_34;
                local_35 = _e373;
            }
            let _e375 = local_35;
            drift = _e375;
            let _e377 = uv_33;
            let _e379 = weatherTime;
            let _e380 = drift;
            let _e385 = radius;
            lon_1 = (_e377.x - fract(((_e379 * _e380) / (6.2831855f * _e385))));
            let _e391 = lon_1;
            let _e392 = parallelCircle(_e391);
            let _e393 = lat_7;
            let _e395 = (_e392 * cos(_e393));
            let _e396 = lat_7;
            parcel = vec3<f32>(_e395.x, _e395.y, _e396);
            let _e401 = parcel;
            let _e404 = sheet_10;
            let _e405 = _e404.yz;
            let _e406 = sheet_10;
            let _e414 = turbulentPair(((_e401 * 962f) + (vec3<f32>(_e405.x, _e405.y, _e406.w) * 1.72f)));
            detailCloud = _e414;
            let _e419 = foot;
            detailMask = (1f - smoothstep(0.00029f, 0.0026f, _e419));
            let _e423 = detailCloud;
            grain_1 = (_e423.x * 0.176f);
            let _e428 = foot;
            if (_e428 < 0.0004f) {
                {
                    let _e431 = parcel;
                    let _e435 = detailCloud;
                    let _e436 = detailCloud;
                    let _e443 = turbulentPair(((_e431 * 4380f) + (2.8f * vec3<f32>(_e435.x, _e435.y, _e436.y))));
                    spikes = _e443;
                    let _e445 = grain_1;
                    let _e446 = spikes;
                    let _e450 = detailCloud;
                    let _e458 = foot;
                    grain_1 = (_e445 + (((_e446.y * 0.221f) + (_e450.y * 0.121f)) * (1f - smoothstep(0.00007f, 0.0004f, _e458))));
                    let _e463 = foot;
                    if (_e463 < 0.00008f) {
                        {
                            let _e466 = parcel;
                            let _e470 = spikes;
                            let _e471 = detailCloud;
                            let _e478 = turbulentPair(((_e466 * 17400f) + (1.9f * vec3<f32>(_e470.x, _e470.y, _e471.x))));
                            curls = _e478;
                            let _e480 = grain_1;
                            let _e482 = curls;
                            let _e486 = curls;
                            let _e493 = foot;
                            grain_1 = (_e480 + (((0.203f * _e482.x) + (0.16f * _e486.y)) * (1f - smoothstep(0.00001f, 0.00008f, _e493))));
                            let _e498 = detail_1;
                            let _e499 = foot;
                            if (_e498 && (_e499 < 0.000016f)) {
                                {
                                    let _e503 = parcel;
                                    let _e507 = curls;
                                    let _e508 = spikes;
                                    let _e515 = turbulentPair(((_e503 * 67400f) + (2.1f * vec3<f32>(_e507.x, _e507.y, _e508.x))));
                                    knots = _e515;
                                    let _e517 = grain_1;
                                    let _e519 = knots;
                                    let _e523 = knots;
                                    let _e530 = foot;
                                    grain_1 = (_e517 + (((0.174f * _e519.y) + (0.103f * _e523.x)) * (1f - smoothstep(0.000004f, 0.000016f, _e530))));
                                }
                            }
                        }
                    }
                }
            }
            let _e535 = tex_1;
            let _e537 = grain_1;
            let _e538 = detailMask;
            let _e545 = dist_3;
            tex_1 = (_e535 * (1f + ((_e537 * _e538) * (1f + (0.55f * (1f - smoothstep(0.08f, 0.47f, _e545)))))));
        }
    }
    let _e555 = tex_1;
    return max(vec3(0.016f), _e555);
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
    let _e158 = uv_35;
    let _e159 = p_39;
    let _e160 = mu_9;
    let _e161 = dist_5;
    let _e162 = orbitClouds(_e158, _e159, _e160, _e161);
    tex_2 = _e162;
    let _e164 = sunlit;
    let _e168 = mu_9;
    sun = (_e164 * smoothstep(-0.128f, 0.175f, _e168));
    let _e173 = n_6;
    let _e174 = dir_5;
    let _e177 = sat(-(dot(_e173, _e174)));
    edge = pow((1f - _e177), 2.24f);
    let _e184 = mu_9;
    let _e185 = sat(_e184);
    exposureDay = (0.385f + (0.702f * sqrt(_e185)));
    let _e190 = tex_2;
    let _e199 = exposureDay;
    let _e201 = sun;
    col_1 = (_e190 * mix(vec3<f32>(0.058f, 0.073f, 0.117f), (vec3<f32>(1.026f, 1.012f, 1f) * _e199), vec3(_e201)));
    let _e206 = mwStorm;
    if (_e206.z > 0f) {
        {
            let _e210 = col_1;
            let _e217 = mwStorm;
            let _e223 = tex_2;
            col_1 = (_e210 + ((vec3<f32>(0.19f, 0.049f, 0.021f) * smoothstep(680f, 1680f, _e217.w)) * (1.12f - (0.52f * _e223.x))));
        }
    } else {
        let _e229 = giantType;
        if (_e229 == 4i) {
            {
                let _e232 = tex_2;
                let _e235 = sun;
                col_1 = (_e232 * (0.46f + (0.46f * _e235)));
                let _e239 = col_1;
                let _e244 = mu_9;
                let _e245 = sat(_e244);
                let _e247 = sun;
                col_1 = (_e239 + ((vec3<f32>(0.198f, 0.057f, 0.024f) * _e245) * _e247));
            }
        } else {
            let _e250 = giantType;
            if (_e250 == 10i) {
                {
                    let _e253 = col_1;
                    let _e260 = sun;
                    col_1 = (_e253 + (vec3<f32>(0.109f, 0.041f, 0.083f) * (1f - (0.73f * _e260))));
                }
            } else {
                let _e265 = giantType;
                let _e268 = giantType;
                if ((_e265 >= 5i) && (_e268 <= 8i)) {
                    {
                        let _e272 = col_1;
                        let _e279 = giantType;
                        let _e288 = tex_2;
                        col_1 = (_e272 + ((vec3<f32>(0.184f, 0.048f, 0.013f) * (0.47f + (0.23f * f32((_e279 - 5i))))) * (1.17f - (0.67f * _e288.x))));
                    }
                }
            }
        }
    }
    let _e294 = gasRim();
    rim_2 = _e294;
    let _e296 = col_1;
    let _e297 = rim_2;
    let _e300 = sun;
    let _e304 = edge;
    col_1 = mix(_e296, (_e297 * (0.104f + (0.827f * _e300))), vec3((_e304 * 0.56f)));
    let _e309 = col_1;
    let _e310 = rim_2;
    let _e313 = edge;
    let _e317 = sun;
    col_1 = (_e309 + (((_e310 * 0.24f) * pow(_e313, 4f)) * _e317));
    let _e320 = col_1;
    return _e320;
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
    let _e156 = uv_37;
    let _e157 = readMap(pv_albedo_texture, pv_albedo_sampler, _e156);
    a_19 = _e157.xyz;
    let _e163 = dist_7;
    near_1 = (1f - smoothstep(0.2f, 1.6f, _e163));
    let _e167 = n_8;
    let _e171 = n_8;
    east_1 = normalize((vec3<f32>(-(_e167.z), 0f, _e171.x) + vec3(0.000001f)));
    let _e179 = n_8;
    let _e182 = n_8;
    let _e186 = n_8;
    let _e188 = n_8;
    let _e192 = n_8;
    let _e195 = n_8;
    north = normalize(vec3<f32>((-(_e179.x) * _e182.y), (1f - (_e186.y * _e188.y)), (-(_e192.z) * _e195.y)));
    let _e207 = uv_37;
    let _e215 = tile(_e207, mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)), (&localW));
    detailMap_2 = _e215;
    if false {
        {
            let _e220 = uv_37;
            let _e221 = readMap(pv_heightTex_texture, pv_heightTex_sampler, _e220);
            let _e223 = detailMap_2;
            let _e225 = localW;
            slope = mix(_e221.xy, _e223.xy, vec2(_e225));
            let _e229 = slope;
            grad = ((_e229 - vec2(0.502f)) * 2.83f);
            let _e235 = a_19;
            let _e241 = detailMap_2;
            let _e243 = localW;
            albedoValue = mix(dot(_e235, vec3<f32>(0.3f, 0.57f, 0.13f)), _e241.z, _e243);
            let _e246 = albedoValue;
            a_19 = (vec3(_e246) * vec3<f32>(0.96f, 0.948f, 0.93f));
        }
    } else {
        {
            let _e253 = uv_37;
            let _e254 = texel;
            let _e259 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e253 + vec2<f32>(_e254.x, 0f)));
            let _e261 = a_19;
            let _e264 = uv_37;
            let _e266 = texel;
            let _e270 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e264 + vec2<f32>(0f, _e266.y)));
            let _e272 = a_19;
            grad = (vec2<f32>((_e259.y - _e261.y), (_e270.y - _e272.y)) * 0.78f);
            let _e278 = a_19;
            let _e279 = detailMap_2;
            let _e281 = localW;
            a_19 = mix(_e278, _e279.xyz, vec3(_e281));
            if false {
                let _e297 = a_19;
                a_19 = max(vec3(0.015f), (((_e297 - vec3(0.32f)) * 1.23f) + vec3(0.32f)));
            }
        }
    }
    let _e307 = uv_37;
    let _e312 = fbm_1((_e307 * vec2<f32>(40200f, 20100f)));
    rockNoise = _e312;
    let _e314 = uv_37;
    let _e319 = rockNoise;
    let _e324 = fbm_1(((_e314 * vec2<f32>(7150f, 3575f)) + vec2((_e319 * 0.9f))));
    terrain = _e324;
    let _e326 = a_19;
    let _e328 = terrain;
    let _e332 = near_1;
    let _e338 = rockNoise;
    let _e343 = near_1;
    a_19 = (_e326 * ((1f + ((_e328 - 0.5f) * (0.17f + (_e332 * 0.5f)))) + (((_e338 - 0.5f) * 0.31f) * _e343)));
    let _e347 = n_8;
    let _e348 = east_1;
    let _e349 = grad;
    let _e353 = north;
    let _e354 = grad;
    materialN = normalize(((_e347 - (_e348 * _e349.x)) - (_e353 * _e354.y)));
    let _e363 = detail_1;
    if (false && _e363) {
        {
            let _e365 = uv_37;
            let _e370 = fbm_1((_e365 * vec2<f32>(5450f, 2725f)));
            ejecta = _e370;
            let _e372 = a_19;
            let _e375 = ejecta;
            a_19 = (_e372 * (0.9f + (0.2f * _e375)));
        }
    }
    let _e379 = light;
    let _e380 = materialN;
    diff_1 = dot(_e379, _e380);
    let _e387 = artificial;
    night_1 = (vec3<f32>(0.072f, 0.086f, 0.124f) + (_e387 * vec3<f32>(0.1f, 0.12f, 0.17f)));
    let _e398 = mu_11;
    let _e400 = sunlit;
    sun_1 = (smoothstep(-0.06f, 0.07f, _e398) * _e400);
    let _e405 = diff_1;
    let _e409 = diff_1;
    let _e413 = dir_7;
    let _e414 = n_8;
    let _e421 = sat(((1.68f * max(0f, _e405)) / ((max(0f, _e409) - min(-0.03f, dot(_e413, _e414))) + 0.01f)));
    lunar = _e421;
    let _e423 = diff_1;
    let _e424 = sat(_e423);
    let _e426 = lunar;
    if false {
        local_36 = 0.43f;
    } else {
        local_36 = 0.18f;
    }
    let _e433 = local_36;
    term = mix(sqrt(_e424), _e426, _e433);
    if false {
        let _e439 = term;
        let _e444 = grad;
        term = (_e439 * (1f - (0.52f * smoothstep(0.15f, 0.55f, length(_e444)))));
    }
    let _e451 = dir_7;
    let _e452 = n_8;
    let _e455 = sat(-(dot(_e451, _e452)));
    fresnel = pow((1f - _e455), 3f);
    if false {
        {
            let _e465 = a_19;
            let _e472 = a_19;
            a_19 = ((max(vec3(0.015f), (_e465 - vec3(0.27f))) * 1.23f) + (min(_e472, vec3(0.27f)) * 0.96f));
            let _e479 = a_19;
            a_19 = (pow(_e479, vec3(0.96f)) * vec3<f32>(1.21f, 1.19f, 1.04f));
            let _e488 = a_19;
            let _e496 = a_19;
            let _e498 = a_19;
            a_19 = mix(_e488, vec3<f32>(0.77f, 0.29f, 0.12f), vec3((0.12f * smoothstep(0.025f, 0.16f, (_e496.x - _e498.y)))));
        }
    }
    if true {
        let _e508 = a_19;
        let _e514 = a_19;
        let _e523 = a_19;
        a_19 = mix((_e508 * vec3<f32>(0.9f, 1.05f, 1.18f)), (_e514 * vec3<f32>(1.13f, 0.64f, 0.41f)), vec3(((1f - smoothstep(0.23f, 0.56f, _e523.y)) * 0.81f)));
    }
    if false {
        let _e534 = a_19;
        a_19 = (_e534 * vec3<f32>(1.06f, 1.02f, 0.98f));
    }
    if false {
        let _e543 = a_19;
        a_19 = (_e543 * vec3<f32>(1.1f, 1.015f, 0.945f));
    }
    let _e549 = a_19;
    let _e550 = night_1;
    let _e552 = sun_1;
    let _e554 = term;
    col_2 = (_e549 * (_e550 + (((1.14f * _e552) * _e554) * vec3<f32>(1.04f, 1f, 0.96f))));
    if false {
        {
            let _e570 = a_19;
            let _e576 = terrain;
            let _e577 = rockNoise;
            hot = ((1f - smoothstep(0.034f, 0.18f, _e570.y)) * smoothstep(0.49f, 0.68f, (_e576 + (_e577 * 0.16f))));
            let _e584 = col_2;
            let _e589 = hot;
            col_2 = (_e584 + (vec3<f32>(1f, 0.215f, 0.026f) * _e589));
            let _e592 = col_2;
            let _e597 = fresnel;
            let _e599 = sun_1;
            col_2 = (_e592 + (((vec3<f32>(0.29f, 0.16f, 0.05f) * _e597) * _e599) * 0.6f));
        }
    }
    let _e604 = col_2;
    return _e604;
}

fn mistColor() -> vec3<f32> {
    var local_37: vec3<f32>;
    var local_38: vec3<f32>;

    let _e146 = frontierType;
    if (_e146 == 1i) {
        local_38 = vec3<f32>(0.54f, 0.77f, 0.94f);
    } else {
        let _e153 = frontierType;
        if (_e153 == 2i) {
            local_37 = vec3<f32>(0.77f, 0.861f, 0.925f);
        } else {
            local_37 = vec3<f32>(0.955f, 0.765f, 0.59f);
        }
        let _e165 = local_37;
        local_38 = _e165;
    }
    let _e167 = local_38;
    return _e167;
}

fn skyColor() -> vec3<f32> {
    var local_39: vec3<f32>;
    var local_40: vec3<f32>;

    let _e146 = frontierType;
    if (_e146 == 1i) {
        local_40 = vec3<f32>(0.094f, 0.373f, 0.647f);
    } else {
        let _e153 = frontierType;
        if (_e153 == 2i) {
            local_39 = vec3<f32>(0.212f, 0.379f, 0.549f);
        } else {
            local_39 = vec3<f32>(0.295f, 0.47f, 0.68f);
        }
        let _e165 = local_39;
        local_40 = _e165;
    }
    let _e167 = local_40;
    return _e167;
}

fn daylight_1(mu_12: f32) -> f32 {
    var mu_13: f32;
    var local_41: f32;
    var local_42: f32;
    var r_11: f32;

    mu_13 = mu_12;
    let _e148 = frontierType;
    if (_e148 == 1i) {
        local_42 = 0.35f;
    } else {
        let _e152 = frontierType;
        if (_e152 == 2i) {
            local_41 = 0.16f;
        } else {
            local_41 = 0.11f;
        }
        let _e158 = local_41;
        local_42 = _e158;
    }
    let _e160 = local_42;
    r_11 = _e160;
    let _e162 = r_11;
    let _e164 = r_11;
    let _e167 = mu_13;
    return smoothstep(-(_e162), (_e164 * 0.88f), _e167);
}

fn illuminant(mu_14: f32) -> vec3<f32> {
    var mu_15: f32;

    mu_15 = mu_14;
    let _e159 = mu_15;
    return mix(vec3<f32>(1f, 0.51f, 0.255f), vec3<f32>(1.02f, 0.98f, 0.955f), vec3(smoothstep(-0.19f, 0.25f, _e159)));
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
    let _e152 = height_3;
    let _e153 = frontierType;
    if (_e153 == 1i) {
        local_44 = 7950f;
    } else {
        let _e157 = frontierType;
        if (_e157 == 2i) {
            local_43 = 6780f;
        } else {
            local_43 = 8850f;
        }
        let _e163 = local_43;
        local_44 = _e163;
    }
    let _e165 = local_44;
    depth = (_e152 / _e165);
    let _e168 = mu_17;
    let _e171 = daylight_1((_e168 + 0.065f));
    day_1 = _e171;
    let _e173 = mu_17;
    dusk_1 = exp((-(abs((_e173 + 0.076f))) * 8f));
    let _e182 = rd_1;
    let _e183 = light;
    let _e185 = sat(dot(_e182, _e183));
    bloom = pow(_e185, 3f);
    let _e189 = skyColor();
    let _e190 = mistColor();
    let _e191 = depth;
    sky = mix(_e189, _e190, vec3(exp((-(_e191) * 0.58f))));
    let _e199 = sky;
    let _e202 = day_1;
    sky = (_e199 * (0.046f + (0.95f * _e202)));
    let _e206 = sky;
    let _e211 = dusk_1;
    let _e213 = depth;
    sky = (_e206 + ((vec3<f32>(0.94f, 0.32f, 0.066f) * _e211) * exp((-(_e213) * 0.39f))));
    let _e220 = sky;
    let _e225 = day_1;
    let _e227 = bloom;
    let _e229 = depth;
    sky = (_e220 + (((vec3<f32>(0.76f, 0.37f, 0.18f) * _e225) * _e227) * exp((-(_e229) * 0.62f))));
    let _e239 = depth;
    optical = (1f - exp((-5.4f * exp((-(_e239) * 0.96f)))));
    let _e248 = sky;
    let _e249 = optical;
    let _e252 = day_1;
    return vec4<f32>(_e248.x, _e248.y, _e248.z, (_e249 * (0.67f + (0.33f * _e252))));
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
    let _e150 = uv_39;
    phi_2 = (PI * (_e150.y - 0.5f));
    let _e159 = uv_39;
    lon_2 = (6.2831855f * _e159.x);
    let _e163 = weatherTime;
    t_8 = (_e163 / dayLength);
    let _e166 = frontierType;
    if (_e166 == 1i) {
        let _e169 = phi_2;
        local_46 = sin((_e169 * 9f));
    } else {
        let _e173 = frontierType;
        if (_e173 == 2i) {
            let _e177 = phi_2;
            local_45 = cos((13f * _e177));
        } else {
            let _e181 = phi_2;
            local_45 = cos((7f * _e181));
        }
        let _e185 = local_45;
        local_46 = _e185;
    }
    let _e187 = local_46;
    belt_3 = _e187;
    let _e189 = frontierType;
    if (_e189 == 1i) {
        local_48 = 0.152f;
    } else {
        let _e193 = frontierType;
        if (_e193 == 2i) {
            local_47 = 0.084f;
        } else {
            local_47 = 0.046f;
        }
        let _e199 = local_47;
        local_48 = _e199;
    }
    let _e201 = local_48;
    speed_1 = _e201;
    let _e203 = speed_1;
    let _e205 = belt_3;
    let _e208 = phi_2;
    let _e217 = lon_2;
    let _e219 = phi_2;
    let _e223 = t_8;
    jet_2 = vec2<f32>((_e203 * ((0.7f * _e205) + (0.31f * cos((_e208 * 24f))))), (0.023f * cos((((2f * _e217) + (_e219 * 2f)) + _e223))));
    let _e229 = uv_39;
    let _e230 = jet_2;
    let _e231 = age_10;
    q_10 = (_e229 - (_e230 * _e231));
    let _e236 = q_10;
    let _e240 = phi_2;
    let _e242 = lon_2;
    let _e244 = t_8;
    q_10.y = (_e236.y + (0.0016f * cos((((18f * _e240) + _e242) + (_e244 * 1.7f)))));
    let _e252 = q_10;
    let _e256 = phi_2;
    let _e259 = lon_2;
    let _e262 = t_8;
    q_10.x = (_e252.x + (0.0031f * sin((((6f * _e256) + (2f * _e259)) + (_e262 * 0.6f)))));
    let _e269 = q_10;
    let _e276 = age_10;
    let _e280 = vortex(_e269, vec2<f32>(0.159f, 0.653f), vec2<f32>(0.05f, 0.088f), (-(_e276) * 3.1f));
    q_10 = _e280;
    let _e281 = q_10;
    let _e288 = age_10;
    let _e291 = vortex(_e281, vec2<f32>(0.734f, 0.356f), vec2<f32>(0.06f, 0.099f), (_e288 * 2.7f));
    q_10 = _e291;
    let _e292 = q_10;
    return _e292;
}

fn tracer_1(q_11: vec2<f32>) -> f32 {
    var q_12: vec2<f32>;
    var a_20: f32;
    var sharp: f32;
    var field: vec2<f32>;
    var cell_2: f32;
    var small: f32;

    q_12 = q_11;
    let _e148 = q_12;
    let _e149 = readMap(pv_albedo_texture, pv_albedo_sampler, _e148);
    a_20 = _e149.z;
    let _e155 = q_12;
    let _e158 = fwidth((_e155 * 900f));
    sharp = (1f - smoothstep(0.035f, 0.48f, length(_e158)));
    let _e163 = sharp;
    if (_e163 > 0.001f) {
        {
            let _e166 = q_12;
            field = (_e166 * vec2<f32>(4600f, 2300f));
            let _e172 = field;
            let _e173 = fbm_1(_e172);
            cell_2 = _e173;
            let _e175 = field;
            let _e178 = cell_2;
            let _e181 = cell_2;
            let _e187 = fbm_1(((_e175 * 5.2f) + vec2<f32>((_e178 * 3.1f), (-(_e181) * 2.3f))));
            small = _e187;
            let _e189 = a_20;
            let _e190 = sharp;
            let _e191 = cell_2;
            let _e196 = small;
            a_20 = (_e189 + (_e190 * (((_e191 - 0.5f) * 0.49f) + ((_e196 - 0.5f) * 0.27f))));
        }
    }
    let _e204 = a_20;
    let _e205 = sat(_e204);
    return _e205;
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
    let _e152 = uv_41;
    let _e153 = age_12;
    let _e155 = windUV(_e152, _e153.x);
    let _e156 = tracer_1(_e155);
    a_21 = _e156;
    let _e158 = blend_1;
    if (_e158 > 0.001f) {
        let _e161 = a_21;
        let _e162 = uv_41;
        let _e163 = age_12;
        let _e165 = windUV(_e162, _e163.y);
        let _e166 = tracer_1(_e165);
        let _e167 = blend_1;
        a_21 = mix(_e161, _e166, _e167);
    }
    let _e169 = frontierType;
    if (_e169 == 1i) {
        local_50 = 0.22f;
    } else {
        let _e173 = frontierType;
        if (_e173 == 2i) {
            local_49 = 0.31f;
        } else {
            local_49 = 0.46f;
        }
        let _e179 = local_49;
        local_50 = _e179;
    }
    let _e181 = local_50;
    let _e182 = frontierType;
    if (_e182 == 1i) {
        local_52 = 0.938f;
    } else {
        let _e186 = frontierType;
        if (_e186 == 2i) {
            local_51 = 0.9f;
        } else {
            local_51 = 0.985f;
        }
        let _e192 = local_51;
        local_52 = _e192;
    }
    let _e194 = local_52;
    let _e195 = a_21;
    return smoothstep(_e181, _e194, _e195);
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
    let _e158 = dist_9;
    let _e159 = radius;
    km = ((_e158 * _e159) * 0.001f);
    let _e167 = km;
    local_53 = (1f - smoothstep(80f, 1600f, _e167));
    let _e171 = mu_19;
    let _e172 = daylight_1(_e171);
    day_2 = _e172;
    let _e175 = n_10;
    let _e176 = dir_9;
    let _e179 = sat(-(dot(_e175, _e176)));
    grazing = (1f - _e179);
    let _e182 = uv_43;
    let _e183 = readMap(pv_albedo_texture, pv_albedo_sampler, _e182);
    base_1 = _e183.xyz;
    let _e186 = n_10;
    let _e190 = n_10;
    east_2 = normalize(vec3<f32>(-(_e186.z), 0.000001f, _e190.x));
    let _e195 = east_2;
    let _e196 = n_10;
    north_1 = normalize(cross(_e195, _e196));
    let _e200 = mu_19;
    let _e201 = illuminant(_e200);
    warm = _e201;
    let _e204 = uv_43;
    plane = (_e204 * vec2<f32>(2f, 1f));
    let _e210 = plane;
    let _e213 = base_1;
    let _e219 = fbm_1(((_e210 * 3730f) + vec2((_e213.y * 0.57f))));
    medium = _e219;
    let _e221 = plane;
    let _e227 = medium;
    let _e232 = fbm_1(((_e221 * 31600f) + ((vec2<f32>(1f, 0.54f) * _e227) * 2.6f)));
    micro = _e232;
    let _e234 = medium;
    let _e239 = micro;
    dust_1 = (((_e234 - 0.5f) * 0.22f) + ((_e239 - 0.5f) * 0.26f));
    let _e248 = textureDimensions(pv_albedo_texture, 0i);
    texel_1 = (vec2(1f) / vec2<f32>(vec2<i32>(_e248)));
    let _e254 = base_1;
    let _e257 = dust_1;
    height_4 = (_e254.y + (0.095f * _e257));
    let _e261 = base_1;
    let _e263 = dust_1;
    pigment = (_e261.x + _e263);
    let _e266 = frontierType;
    if (_e266 == 1i) {
        {
            let _e271 = pigment;
            green = smoothstep(0.22f, 0.91f, _e271);
            let _e282 = green;
            stone = mix(vec3<f32>(0.006f, 0.053f, 0.162f), vec3<f32>(0.015f, 0.315f, 0.413f), vec3((_e282 * 0.81f)));
            let _e287 = stone;
            let _e292 = height_4;
            stone = (_e287 + (vec3<f32>(0.024f, 0.068f, 0.054f) * _e292));
            let _e297 = n_10;
            let _e298 = radius;
            let _e300 = tideAxis;
            let _e302 = tidePhase;
            phase_4 = (dot((_e297 * _e298), _e300) + _e302);
            let _e307 = phase_4;
            crest = (0.5f + (0.5f * cos(_e307)));
            let _e315 = phase_4;
            let _e316 = fwidth(_e315);
            let _e322 = km;
            resolved = ((1f - smoothstep(0.24f, 1.66f, _e316)) * (1f - smoothstep(42f, 340f, _e322)));
            let _e327 = tideAxis;
            let _e328 = tideForm;
            let _e333 = tideForm;
            let _e336 = phase_4;
            let _e339 = crest;
            let _e340 = tideForm;
            gradient_16 = (((((_e327 * _e328.x) * 0.5f) * _e333.y) * sin(_e336)) * pow(_e339, (_e340.y - 1f)));
            let _e348 = micro;
            let _e352 = east_2;
            let _e355 = medium;
            let _e359 = north_1;
            choppy = (((0.019f * (_e348 - 0.5f)) * _e352) + ((0.028f * (_e355 - 0.5f)) * _e359));
            let _e363 = n_10;
            let _e364 = resolved;
            let _e365 = gradient_16;
            let _e366 = n_10;
            let _e367 = n_10;
            let _e368 = gradient_16;
            let _e372 = choppy;
            wave_2 = normalize((_e363 + (_e364 * ((_e365 - (_e366 * dot(_e367, _e368))) + _e372))));
            let _e378 = wave_2;
            let _e379 = light;
            let _e380 = dir_9;
            let _e384 = sat(dot(_e378, normalize((_e379 - _e380))));
            glint = _e384;
            let _e386 = glint;
            let _e391 = glint;
            let _e397 = glint;
            sheen = (((pow(_e386, 26f) * 0.37f) + (pow(_e391, 268f) * 0.46f)) + (pow(_e397, 1320f) * 0.8f));
            let _e404 = crest;
            let _e405 = tideForm;
            let _e410 = resolved;
            let _e414 = micro;
            foam = ((pow(_e404, (_e405.y * 4f)) * _e410) * smoothstep(0.21f, 0.76f, _e414));
            let _e417 = stone;
            let _e422 = foam;
            stone = mix(_e417, vec3<f32>(0.54f, 0.79f, 0.87f), vec3((_e422 * 0.49f)));
            let _e427 = stone;
            let _e429 = day_2;
            let _e432 = wave_2;
            let _e433 = light;
            let _e435 = sat(dot(_e432, _e433));
            stone = (_e427 * (0.11f + (_e429 * (0.59f + (0.47f * sqrt(_e435))))));
            let _e442 = stone;
            let _e447 = day_2;
            let _e449 = sheen;
            let _e453 = grazing;
            let _e459 = height_4;
            let _e463 = dust_1;
            stone = (_e442 + ((((vec3<f32>(1f, 0.835f, 0.61f) * _e447) * _e449) * (0.51f + (0.91f * _e453))) * ((0.42f + (0.64f * _e459)) + (0.35f * _e463))));
            let _e468 = stone;
            let _e469 = skyColor();
            let _e472 = grazing;
            let _e480 = day_2;
            stone = (_e468 + ((_e469 * (0.029f + (0.28f * pow(_e472, 4f)))) * (0.1f + (0.9f * _e480))));
        }
    } else {
        {
            let _e485 = texel_1;
            dx = vec2<f32>(_e485.x, 0f);
            let _e491 = texel_1;
            dy = vec2<f32>(0f, _e491.y);
            let _e495 = uv_43;
            let _e496 = dx;
            let _e498 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e495 + _e496));
            let _e500 = uv_43;
            let _e501 = dx;
            let _e503 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e500 - _e501));
            sx = (_e498.y - _e503.y);
            let _e507 = uv_43;
            let _e508 = dy;
            let _e510 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e507 + _e508));
            let _e512 = uv_43;
            let _e513 = dy;
            let _e515 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e512 - _e513));
            sy = (_e510.y - _e515.y);
            let _e519 = sx;
            let _e520 = sy;
            ridge = length(vec2<f32>(_e519, _e520));
            let _e524 = n_10;
            let _e525 = east_2;
            let _e526 = sx;
            let _e528 = north_1;
            let _e529 = sy;
            let _e532 = frontierType;
            if (_e532 == 2i) {
                local_54 = 2.45f;
            } else {
                local_54 = 2.96f;
            }
            let _e538 = local_54;
            normal = normalize((_e524 - (((_e525 * _e526) + (_e528 * _e529)) * _e538)));
            let _e543 = normal;
            let _e544 = light;
            let _e546 = sat(dot(_e543, _e544));
            direct_1 = _e546;
            let _e548 = frontierType;
            if (_e548 == 2i) {
                {
                    let _e554 = pigment;
                    let _e557 = height_4;
                    let _e561 = medium;
                    ice_3 = smoothstep(0.108f, 0.79f, (((0.58f * _e554) + (0.29f * _e557)) + (0.14f * _e561)));
                    let _e576 = pigment;
                    stone = mix(vec3<f32>(0.019f, 0.084f, 0.144f), vec3<f32>(0.275f, 0.472f, 0.561f), vec3(smoothstep(0.032f, 0.42f, _e576)));
                    let _e580 = stone;
                    let _e585 = ice_3;
                    stone = mix(_e580, vec3<f32>(0.817f, 0.891f, 0.921f), vec3(_e585));
                    let _e588 = stone;
                    let _e596 = ridge;
                    stone = mix(_e588, vec3<f32>(0.14f, 0.211f, 0.277f), vec3((0.73f * smoothstep(0.17f, 0.48f, _e596))));
                    let _e601 = stone;
                    let _e606 = micro;
                    let _e610 = local_53;
                    stone = (_e601 + ((vec3<f32>(0.12f, 0.157f, 0.18f) * (_e606 - 0.46f)) * _e610));
                    let _e613 = stone;
                    let _e618 = normal;
                    let _e619 = light;
                    let _e620 = dir_9;
                    let _e624 = sat(dot(_e618, normalize((_e619 - _e620))));
                    let _e629 = ice_3;
                    stone = (_e613 + ((vec3<f32>(0.15f, 0.19f, 0.25f) * pow(_e624, 112f)) * (1f - _e629)));
                }
            } else {
                {
                    let _e635 = pigment;
                    shade_2 = smoothstep(0.12f, 0.77f, _e635);
                    let _e646 = shade_2;
                    stone = mix(vec3<f32>(0.185f, 0.092f, 0.073f), vec3<f32>(0.65f, 0.296f, 0.143f), vec3(_e646));
                    let _e649 = stone;
                    let _e656 = pigment;
                    stone = mix(_e649, vec3<f32>(0.927f, 0.73f, 0.507f), vec3(smoothstep(0.51f, 0.89f, _e656)));
                    let _e660 = stone;
                    let _e668 = ridge;
                    stone = mix(_e660, vec3<f32>(0.339f, 0.142f, 0.082f), vec3((0.59f * smoothstep(0.18f, 0.48f, _e668))));
                    let _e673 = height_4;
                    let _e677 = medium;
                    strata = sin(((_e673 * 99f) + (7.2f * _e677)));
                    let _e682 = stone;
                    let _e685 = strata;
                    let _e689 = micro;
                    stone = (_e682 * ((0.94f + (0.08f * _e685)) + (0.19f * _e689)));
                    let _e696 = height_4;
                    let _e701 = pigment;
                    salt = (smoothstep(0.66f, 0.93f, (1f - _e696)) * smoothstep(0.53f, 0.87f, _e701));
                    let _e705 = stone;
                    let _e710 = salt;
                    stone = mix(_e705, vec3<f32>(0.94f, 0.874f, 0.736f), vec3((_e710 * 0.71f)));
                }
            }
            let _e719 = ridge;
            cavity = (1f - (0.44f * smoothstep(0.117f, 0.44f, _e719)));
            let _e724 = skyColor();
            let _e727 = day_2;
            ambient_1 = (_e724 * (0.09f + (0.23f * _e727)));
            let _e732 = stone;
            let _e733 = cavity;
            let _e734 = ambient_1;
            let _e735 = day_2;
            let _e738 = direct_1;
            let _e743 = warm;
            stone = (_e732 * (_e733 * (_e734 + ((_e735 * (0.34f + (0.87f * sqrt(_e738)))) * _e743))));
        }
    }
    let _e749 = weatherTime;
    let _e753 = weatherAge((_e749 / dayLength), (&mixing_1));
    ages = _e753;
    let _e755 = frontierType;
    if (_e755 == 2i) {
        local_56 = 8600f;
    } else {
        let _e759 = frontierType;
        if (_e759 == 1i) {
            local_55 = 5900f;
        } else {
            local_55 = 7100f;
        }
        let _e765 = local_55;
        local_56 = _e765;
    }
    let _e767 = local_56;
    let _e768 = radius;
    shell_2 = (_e767 / _e768);
    let _e771 = dir_9;
    let _e772 = shell_2;
    let _e773 = layerDist(_e771, _e772);
    tCloud = _e773;
    let _e775 = eye_3;
    let _e776 = dir_9;
    let _e777 = tCloud;
    if (_e777 > 0f) {
        let _e780 = tCloud;
        local_57 = _e780;
    } else {
        let _e781 = dist_9;
        local_57 = _e781;
    }
    let _e783 = local_57;
    cloudN = normalize((_e775 + (_e776 * _e783)));
    let _e788 = cloudN;
    let _e789 = uvmap(_e788);
    uvC_1 = _e789;
    let _e791 = uvC_1;
    let _e792 = ages;
    let _e793 = mixing_1;
    let _e794 = cover_1(_e791, _e792, _e793);
    cloud_5 = _e794;
    let _e796 = p_41;
    let _e797 = light;
    let _e798 = shell_2;
    let _e800 = mu_19;
    let _e806 = uvmap(normalize((_e796 + (_e797 * (_e798 / max(0.22f, _e800))))));
    uvS = _e806;
    let _e808 = uvS;
    let _e809 = ages;
    let _e810 = mixing_1;
    let _e811 = cover_1(_e808, _e809, _e810);
    shade_3 = _e811;
    let _e813 = cloudN;
    let _e814 = light;
    let _e819 = uvmap(normalize((_e813 + (_e814 * 0.005f))));
    toward = _e819;
    let _e821 = cloud_5;
    let _e822 = toward;
    let _e823 = ages;
    let _e824 = mixing_1;
    let _e825 = cover_1(_e822, _e823, _e824);
    slope_1 = (_e821 - _e825);
    let _e828 = light;
    let _e829 = cloudN;
    let _e833 = daylight_1((dot(_e828, _e829) + 0.044f));
    cloudDay = _e833;
    let _e835 = uvC_1;
    let _e836 = weatherTime;
    let _e842 = readMap(pv_albedo_texture, pv_albedo_sampler, (_e835 - vec2<f32>((_e836 * 0.00000142f), 0.035f)));
    high_4 = _e842.z;
    let _e847 = high_4;
    let _e851 = medium;
    cirrus_1 = (smoothstep(0.42f, 0.91f, _e847) * smoothstep(0.43f, 0.72f, _e851));
    let _e857 = frontierType;
    if (_e857 == 2i) {
        {
            let _e862 = slope_1;
            let _e866 = cloud_5;
            let _e870 = micro;
            let _e875 = sat((((0.54f + (1.14f * _e862)) + (0.33f * _e866)) + (0.24f * (_e870 - 0.5f))));
            face = _e875;
            let _e885 = face;
            cloudColor = mix(vec3<f32>(0.28f, 0.413f, 0.567f), vec3<f32>(0.956f, 0.966f, 0.963f), vec3(_e885));
            let _e888 = cloudColor;
            let _e890 = cloudDay;
            let _e893 = mu_19;
            let _e894 = sat(_e893);
            let _e899 = warm;
            cloudColor = (_e888 * (vec3(0.056f) + ((_e890 * (0.77f + (0.31f * sqrt(_e894)))) * _e899)));
            let _e906 = cloud_5;
            density_3 = (smoothstep(0.068f, 0.83f, _e906) * 0.957f);
        }
    } else {
        {
            let _e911 = slope_1;
            let _e915 = cloud_5;
            let _e920 = medium;
            let _e925 = sat((((0.51f + (_e911 * 0.81f)) + (_e915 * 0.29f)) + (0.27f * (_e920 - 0.5f))));
            shading_1 = _e925;
            let _e935 = shading_1;
            cold = mix(vec3<f32>(0.25f, 0.36f, 0.484f), vec3<f32>(0.996f, 0.984f, 0.973f), vec3(_e935));
            let _e939 = frontierType;
            if (_e939 == 1i) {
                let _e942 = cold;
                local_58 = _e942;
            } else {
                let _e943 = cold;
                local_58 = (_e943 * vec3<f32>(1.07f, 0.914f, 0.78f));
            }
            let _e950 = local_58;
            cloudColor = _e950;
            let _e951 = cloudColor;
            let _e953 = cloudDay;
            let _e956 = mu_19;
            let _e957 = sat(_e956);
            let _e962 = warm;
            cloudColor = (_e951 * (vec3(0.056f) + ((_e953 * (0.73f + (0.47f * sqrt(_e957)))) * _e962)));
            let _e970 = cloud_5;
            let _e976 = frontierType;
            if (_e976 == 1i) {
                local_59 = 1f;
            } else {
                local_59 = 0.62f;
            }
            let _e982 = local_59;
            density_3 = ((1f - exp((-2.87f * pow(_e970, 1.46f)))) * _e982);
        }
    }
    let _e986 = altitude;
    lofty = smoothstep(5300f, 19100f, _e986);
    let _e989 = stone;
    let _e992 = shade_3;
    let _e994 = lofty;
    stone = (_e989 * (1f - ((0.55f * _e992) * _e994)));
    let _e998 = stone;
    let _e999 = cloudColor;
    let _e1000 = density_3;
    let _e1001 = lofty;
    stone = mix(_e998, _e999, vec3((_e1000 * _e1001)));
    let _e1005 = stone;
    let _e1012 = cloudDay;
    let _e1016 = cirrus_1;
    let _e1017 = frontierType;
    if (_e1017 == 2i) {
        local_60 = 0.32f;
    } else {
        local_60 = 0.23f;
    }
    let _e1023 = local_60;
    let _e1025 = lofty;
    stone = mix(_e1005, (vec3<f32>(0.835f, 0.89f, 0.939f) * (0.057f + (0.96f * _e1012))), vec3(((_e1016 * _e1023) * _e1025)));
    let _e1030 = frontierType;
    if (_e1030 == 2i) {
        local_62 = 0.124f;
    } else {
        let _e1034 = frontierType;
        if (_e1034 == 1i) {
            local_61 = 0.115f;
        } else {
            local_61 = 0.093f;
        }
        let _e1040 = local_61;
        local_62 = _e1040;
    }
    let _e1042 = local_62;
    let _e1045 = km;
    let _e1052 = grazing;
    optical_1 = (1f - exp(((-(_e1042) * min(1f, (_e1045 / 17f))) / max(0.052f, (1f - _e1052)))));
    let _e1059 = skyColor();
    let _e1060 = mistColor();
    let _e1063 = grazing;
    air = mix(_e1059, _e1060, vec3(smoothstep(0.64f, 1f, _e1063)));
    let _e1068 = air;
    let _e1071 = mu_19;
    let _e1074 = daylight_1((_e1071 + 0.05f));
    air = (_e1068 * (0.065f + (0.93f * _e1074)));
    let _e1078 = air;
    let _e1085 = mu_19;
    let _e1092 = grazing;
    air = (_e1078 + ((vec3<f32>(0.61f, 0.248f, 0.057f) * exp((-9f * abs((_e1085 + 0.09f))))) * _e1092));
    let _e1095 = air;
    let _e1100 = grazing;
    let _e1104 = day_2;
    let _e1106 = frontierType;
    if (_e1106 == 2i) {
        let _e1111 = altitude;
        local_63 = smoothstep(18000f, 88000f, _e1111);
    } else {
        local_63 = 1f;
    }
    let _e1115 = local_63;
    air = (_e1095 + (((vec3<f32>(0.11f, 0.18f, 0.23f) * pow(_e1100, 11f)) * _e1104) * _e1115));
    let _e1118 = stone;
    let _e1119 = air;
    let _e1120 = optical_1;
    return mix(_e1118, _e1119, vec3(_e1120));
}

fn pv_main() {
    var rd_2: vec3<f32>;
    var dir_10: vec3<f32>;
    var q_13: f32;
    var a_22: f32;
    var angular: vec3<f32> = vec3(0f);
    var disc_1: f32;
    var hit: bool;
    var gas: bool = true;
    var stretch_1: f32;
    var local_64: f32;
    var depth_1: f32;
    var local_65: f32;
    var top_1: f32;
    var inside: bool;
    var local_66: f32;
    var closest_1: f32;
    var limbHeight: f32;
    var local_67: f32;
    var dist_10: f32;
    var local_68: vec3<f32>;
    var p_42: vec3<f32>;
    var n_11: vec3<f32>;
    var mu_20: f32;
    var shadowPoint: vec3<f32>;
    var uv_44: vec2<f32>;
    var col_3: vec3<f32> = vec3(0f);
    var alpha_1: f32 = 1f;
    var haze_1: vec4<f32>;

    let _e146 = vRay_1;
    clipStars(normalize(_e146));
    let _e148 = vRay_1;
    let _e150 = modelSpace(normalize(_e148));
    rd_2 = _e150;
    let _e152 = rd_2;
    let _e154 = flatten;
    dir_10 = (_e152 * vec3<f32>(1f, _e154, 1f));
    let _e159 = eye_3;
    let _e160 = dir_10;
    q_13 = dot(_e159, _e160);
    let _e163 = dir_10;
    let _e164 = dir_10;
    a_22 = dot(_e163, _e164);
    let _e170 = q_13;
    let _e171 = q_13;
    let _e173 = a_22;
    let _e174 = c_3;
    disc_1 = ((_e170 * _e171) - (_e173 * _e174));
    let _e178 = c_3;
    if (_e178 > 1f) {
        {
            let _e181 = moment;
            let _e182 = vScreen_1;
            let _e188 = vRay_1;
            angular = ((_e181 * vec3<f32>(_e182.x, _e182.y, 1f)) / vec3(length(_e188)));
            let _e192 = a_22;
            let _e193 = angular;
            let _e194 = angular;
            disc_1 = (_e192 - dot(_e193, _e194));
        }
    }
    let _e197 = disc_1;
    let _e200 = q_13;
    let _e204 = c_3;
    hit = (((_e197 >= 0f) && (_e200 < 0f)) && (_e204 >= 0f));
    let _e226 = giantScale;
    stretch_1 = max(0.1f, _e226);
    if false {
        local_64 = 8500f;
    } else {
        let _e234 = stretch_1;
        local_64 = (26400f * _e234);
    }
    let _e237 = local_64;
    depth_1 = _e237;
    if false {
        local_65 = 106000f;
    } else {
        let _e244 = stretch_1;
        local_65 = (365000f * _e244);
    }
    let _e247 = local_65;
    top_1 = _e247;
    let _e249 = airTop;
    top_1 = _e249;
    let _e250 = gas;
    let _e251 = altitude;
    let _e252 = top_1;
    inside = (_e250 && (_e251 < _e252));
    let _e256 = hit;
    let _e258 = gas;
    if (!(_e256) && !(_e258)) {
        discard;
    }
    let _e262 = q_13;
    if (_e262 < 0f) {
        let _e266 = disc_1;
        let _e267 = a_22;
        local_66 = (1f - (_e266 / _e267));
    } else {
        let _e270 = c_3;
        local_66 = (_e270 + 1f);
    }
    let _e274 = local_66;
    closest_1 = sqrt(max(0f, _e274));
    let _e279 = closest_1;
    let _e282 = radius;
    limbHeight = max(0f, ((_e279 - 1f) * _e282));
    let _e286 = hit;
    let _e288 = limbHeight;
    let _e289 = top_1;
    if (!(_e286) && (_e288 > _e289)) {
        {
            discard;
        }
    }
    let _e292 = hit;
    if _e292 {
        let _e293 = c_3;
        let _e294 = q_13;
        let _e297 = disc_1;
        local_67 = (_e293 / (-(_e294) + sqrt(max(0f, _e297))));
    } else {
        let _e303 = q_13;
        let _e305 = a_22;
        local_67 = max(0f, (-(_e303) / _e305));
    }
    let _e309 = local_67;
    dist_10 = _e309;
    let _e311 = c_3;
    let _e314 = q_13;
    if ((_e311 > 1f) && (_e314 < 0f)) {
        let _e318 = dir_10;
        let _e319 = angular;
        let _e322 = disc_1;
        let _e325 = dir_10;
        let _e328 = a_22;
        local_68 = ((cross(_e318, _e319) - (sqrt(max(0f, _e322)) * _e325)) / vec3(_e328));
    } else {
        let _e331 = eye_3;
        let _e332 = dist_10;
        let _e333 = dir_10;
        local_68 = (_e331 + (_e332 * _e333));
    }
    let _e337 = local_68;
    p_42 = _e337;
    let _e339 = p_42;
    let _e341 = flatten;
    n_11 = normalize((_e339 * vec3<f32>(1f, _e341, 1f)));
    let _e347 = n_11;
    let _e348 = light;
    mu_20 = dot(_e347, _e348);
    let _e351 = p_42;
    shadowPoint = _e351;
    let _e354 = shadowPoint;
    let _e356 = flatten;
    shadowPoint.y = (_e354.y / _e356);
    let _e358 = shadowPoint;
    let _e359 = illumination(_e358);
    sunlit = _e359;
    let _e360 = p_42;
    let _e362 = uvmap(normalize(_e360));
    uv_44 = _e362;
    let _e369 = hit;
    if _e369 {
        {
            let _e370 = rd_2;
            let _e371 = p_42;
            let _e372 = n_11;
            let _e373 = uv_44;
            let _e374 = dist_10;
            let _e375 = mu_20;
            let _e376 = frontierSurface(_e370, _e371, _e372, _e373, _e374, _e375);
            col_3 = _e376;
        }
    } else {
        {
            let _e377 = rd_2;
            let _e378 = mu_20;
            let _e379 = limbHeight;
            let _e380 = frontierLimb(_e377, _e378, _e379);
            haze_1 = _e380;
            let _e382 = haze_1;
            col_3 = _e382.xyz;
            let _e384 = haze_1;
            alpha_1 = _e384.w;
        }
    }
    let _e386 = col_3;
    let _e387 = exposure;
    col_3 = (_e386 * _e387);
    let _e389 = col_3;
    let _e390 = pv_fragCoord;
    let _e392 = hash(_e390.xy);
    col_3 = (_e389 + vec3(((_e392 - 0.5f) / 256f)));
    let _e399 = col_3;
    let _e404 = clamp(_e399, vec3(0f), vec3(1f));
    let _e405 = alpha_1;
    pv_fragColor = vec4<f32>(_e404.x, _e404.y, _e404.z, _e405);
    return;
}

fn main_1() {
    let _e146 = pv_uniforms;
    foregroundA = _e146.pv_foregroundA;
    let _e148 = pv_uniforms;
    foregroundB = _e148.pv_foregroundB;
    let _e150 = pv_uniforms;
    tileOrigin = _e150.pv_tileOrigin;
    let _e152 = pv_uniforms;
    tileWeight = _e152.pv_tileWeight;
    let _e154 = pv_uniforms;
    tileBody = _e154.pv_tileBody;
    let _e156 = pv_uniforms;
    eye_3 = _e156.pv_eye;
    let _e158 = pv_uniforms;
    moment = _e158.pv_moment;
    let _e160 = pv_uniforms;
    light = _e160.pv_light;
    let _e162 = pv_uniforms;
    axisX = _e162.pv_axisX;
    let _e164 = pv_uniforms;
    axisY = _e164.pv_axisY;
    let _e166 = pv_uniforms;
    axisZ = _e166.pv_axisZ;
    let _e168 = pv_uniforms;
    tint = _e168.pv_tint;
    let _e170 = pv_uniforms;
    time = _e170.pv_time;
    let _e172 = pv_uniforms;
    simTime = _e172.pv_simTime;
    let _e174 = pv_uniforms;
    radius = _e174.pv_radius;
    let _e176 = pv_uniforms;
    flatten = _e176.pv_flatten;
    let _e178 = pv_uniforms;
    c_3 = _e178.pv_c;
    let _e180 = pv_uniforms;
    altitude = _e180.pv_altitude;
    let _e182 = pv_uniforms;
    shadowCount = _e182.pv_shadowCount;
    let _e184 = pv_uniforms;
    shadowSource = _e184.pv_shadowSource;
    let _e186 = pv_uniforms;
    shadowSun = _e186.pv_shadowSun;
    let _e188 = pv_uniforms;
    shadowPartner = _e188.pv_shadowPartner;
    let _e195 = pv_uniforms.pv_casters[0];
    casters[0i] = _e195;
    let _e201 = pv_uniforms.pv_casters[1];
    casters[1i] = _e201;
    let _e207 = pv_uniforms.pv_casters[2];
    casters[2i] = _e207;
    let _e213 = pv_uniforms.pv_casters[3];
    casters[3i] = _e213;
    let _e219 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e219;
    let _e225 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e225;
    let _e231 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e231;
    let _e237 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e237;
    let _e238 = pv_uniforms;
    exposure = _e238.pv_exposure;
    let _e240 = pv_uniforms;
    pressure = _e240.pv_pressure;
    let _e242 = pv_uniforms;
    artificial = _e242.pv_artificial;
    let _e244 = pv_uniforms;
    detail_1 = (_e244.pv_detail != 0u);
    let _e248 = pv_uniforms;
    weatherTime = _e248.pv_weatherTime;
    let _e250 = pv_uniforms;
    giantScale = _e250.pv_giantScale;
    let _e252 = pv_uniforms;
    mwStorm = _e252.pv_mwStorm;
    let _e254 = pv_uniforms;
    giantType = _e254.pv_giantType;
    let _e256 = pv_uniforms;
    frontierType = _e256.pv_frontierType;
    let _e258 = pv_uniforms;
    airTop = _e258.pv_airTop;
    let _e260 = pv_uniforms;
    tidePhase = _e260.pv_tidePhase;
    let _e262 = pv_uniforms;
    tideAxis = _e262.pv_tideAxis;
    let _e264 = pv_uniforms;
    tideForm = _e264.pv_tideForm;
    let _e266 = pv_uniforms;
    gpuViewportSize = _e266.pv_gpuViewportSize;
    let _e269 = gl_FragCoord_1;
    let _e271 = gpuViewportSize;
    let _e273 = gl_FragCoord_1;
    let _e276 = gl_FragCoord_1;
    let _e277 = _e276.zw;
    pv_fragCoord = vec4<f32>(_e269.x, (_e271.y - _e273.y), _e277.x, _e277.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e212 = pv_fragColor;
    return FragmentOutput(_e212);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`giantScale`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`mwStorm`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`giantType`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`frontierType`,type:`int`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`int`},{name:`airTop`,type:`float`,count:1,array:!1,offset:536,stride:4,columns:1,rows:1,kind:`float`},{name:`tidePhase`,type:`float`,count:1,array:!1,offset:540,stride:4,columns:1,rows:1,kind:`float`},{name:`tideAxis`,type:`vec3`,count:1,array:!1,offset:544,stride:12,columns:1,rows:3,kind:`float`},{name:`tideForm`,type:`vec2`,count:1,array:!1,offset:560,stride:8,columns:1,rows:2,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:568,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:576,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};