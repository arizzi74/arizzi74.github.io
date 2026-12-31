var e={label:`charted-rock`,vertex:`struct PeriluneUniforms {
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_foregroundA: vec4<f32>,
    pv_foregroundB: vec4<f32>,
    pv_tileOrigin: vec2<f32>,
    pv_tileWeight: f32,
    pv_tileBody: i32,
    pv_moment: mat3x3<f32>,
    pv_light: vec3<f32>,
    pv_dawnLight: vec3<f32>,
    pv_dawnColor: vec3<f32>,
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
}

struct VertexOutput {
    @location(0) vRay: vec3<f32>,
    @location(1) vLocal: vec3<f32>,
    @location(2) vNormal: vec3<f32>,
    @location(3) vScreen: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> uRight: vec3<f32>;
var<private> uUp: vec3<f32>;
var<private> uLook: vec3<f32>;
var<private> uSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vRay: vec3<f32>;
var<private> vLocal: vec3<f32>;
var<private> vNormal: vec3<f32>;
var<private> vScreen: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var d: vec3<f32>;
    var z: f32;
    var depth: f32;

    let _e95 = position_1;
    vLocal = _e95;
    let _e96 = normal_1;
    vNormal = _e96;
    let _e97 = position_1;
    let _e98 = eye;
    d = (_e97 - _e98);
    let _e101 = axisX;
    let _e102 = d;
    let _e105 = axisY;
    let _e106 = d;
    let _e110 = axisZ;
    let _e111 = d;
    vRay = (((_e101 * _e102.x) + (_e105 * _e106.y)) + (_e110 * _e111.z));
    let _e115 = uLook;
    let _e116 = vRay;
    z = dot(_e115, _e116);
    let _e119 = vRay;
    let _e120 = uRight;
    let _e122 = vRay;
    let _e123 = uUp;
    let _e126 = uSize;
    vScreen = (vec2<f32>(dot(_e119, _e120), dot(_e122, _e123)) / _e126);
    let _e130 = z;
    depth = clamp((0.17f + (log2(max(0.0000001f, _e130)) * 0.028f)), -0.99f, 0.99f);
    let _e142 = vScreen;
    let _e143 = depth;
    let _e144 = z;
    let _e146 = z;
    gl_Position = vec4<f32>(_e142.x, _e142.y, (_e143 * _e144), _e146);
    return;
}

fn main_1() {
    let _e96 = pv_uniforms;
    axisX = _e96.pv_axisX;
    let _e98 = pv_uniforms;
    axisY = _e98.pv_axisY;
    let _e100 = pv_uniforms;
    axisZ = _e100.pv_axisZ;
    let _e102 = pv_uniforms;
    eye = _e102.pv_eye;
    let _e104 = pv_uniforms;
    uRight = _e104.pv_uRight;
    let _e106 = pv_uniforms;
    uUp = _e106.pv_uUp;
    let _e108 = pv_uniforms;
    uLook = _e108.pv_uLook;
    let _e110 = pv_uniforms;
    uSize = _e110.pv_uSize;
    pv_main();
    let _e113 = gl_Position;
    let _e115 = gl_Position;
    gl_Position.z = ((_e113.z + _e115.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e114 = vRay;
    let _e116 = vLocal;
    let _e118 = vNormal;
    let _e120 = vScreen;
    let _e122 = gl_Position;
    return VertexOutput(_e114, _e116, _e118, _e120, _e122);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_foregroundA: vec4<f32>,
    pv_foregroundB: vec4<f32>,
    pv_tileOrigin: vec2<f32>,
    pv_tileWeight: f32,
    pv_tileBody: i32,
    pv_moment: mat3x3<f32>,
    pv_light: vec3<f32>,
    pv_dawnLight: vec3<f32>,
    pv_dawnColor: vec3<f32>,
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
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const body: i32 = 5i;
const PI: f32 = 3.1415927f;
const turn: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> foregroundA: vec4<f32>;
var<private> foregroundB: vec4<f32>;
var<private> tileOrigin: vec2<f32>;
var<private> tileWeight: f32;
var<private> tileBody: i32;
var<private> moment: mat3x3<f32>;
var<private> light: vec3<f32>;
var<private> dawnLight: vec3<f32>;
var<private> dawnColor: vec3<f32>;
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
var<private> vLocal_1: vec3<f32>;
var<private> vNormal_1: vec3<f32>;
var<private> vScreen_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> sunlit: f32;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e140 = value_1;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e140 = value_3;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e140 = value_5;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e140 = value_7;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e142 = lamp_1;
    let _e146 = ray_1;
    let _e147 = lamp_1;
    let _e153 = ray_1;
    let _e154 = lamp_1;
    let _e158 = lamp_1;
    return (((_e142.w > 0f) && (dot(_e146, _e147.xyz) > 0f)) && (length(cross(_e153, _e154.xyz)) < _e158.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e140 = ray_3;
    let _e141 = foregroundA;
    let _e142 = eclipsed(_e140, _e141);
    let _e143 = ray_3;
    let _e144 = foregroundB;
    let _e145 = eclipsed(_e143, _e144);
    if (_e142 || _e145) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e143 = a_1;
    return clamp(_e143, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e143 = a_3;
    let _e144 = a_3;
    return (_e143 * _e144);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e143 = x_1;
    x_1 = clamp(_e143, -1f, 1f);
    let _e148 = x_1;
    let _e150 = x_1;
    let _e153 = x_1;
    let _e154 = x_1;
    return (acos(_e148) - (_e150 * sqrt(max(0f, (1f - (_e153 * _e154))))));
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
    let _e147 = d_1;
    let _e148 = r_1;
    let _e149 = s_1;
    if (_e147 >= (_e148 + _e149)) {
        return 1f;
    }
    let _e153 = d_1;
    let _e154 = r_1;
    let _e155 = s_1;
    if (_e153 <= abs((_e154 - _e155))) {
        let _e159 = r_1;
        let _e160 = s_1;
        if (_e159 >= _e160) {
            local = 0f;
        } else {
            let _e164 = r_1;
            let _e165 = s_1;
            let _e167 = sq((_e164 / _e165));
            local = (1f - _e167);
        }
        let _e170 = local;
        return _e170;
    }
    let _e171 = d_1;
    let _e172 = d_1;
    let _e174 = r_1;
    let _e175 = s_1;
    let _e177 = r_1;
    let _e178 = s_1;
    let _e183 = d_1;
    x_2 = (((_e171 * _e172) + ((_e174 - _e175) * (_e177 + _e178))) / (2f * _e183));
    let _e188 = x_2;
    let _e189 = r_1;
    let _e191 = capArea((_e188 / _e189));
    let _e192 = r_1;
    let _e193 = s_1;
    let _e195 = sq((_e192 / _e193));
    let _e197 = d_1;
    let _e198 = x_2;
    let _e200 = s_1;
    let _e202 = capArea(((_e197 - _e198) / _e200));
    let _e206 = sat((1f - (((_e191 * _e195) + _e202) / PI)));
    return _e206;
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
    let _e143 = shadowCount;
    if (_e143 == 0i) {
        return 1f;
    }
    loop {
        let _e153 = i;
        if !((_e153 < 4i)) {
            break;
        }
        {
            let _e160 = i;
            let _e161 = shadowCount;
            if (_e160 >= _e161) {
                break;
            }
            let _e163 = i;
            let _e165 = shadowStretch[_e163];
            companion = (_e165.w > 0f);
            let _e170 = companion;
            if _e170 {
                let _e171 = shadowSource;
                local_1 = _e171.zw;
            } else {
                let _e173 = shadowSource;
                local_1 = _e173.xy;
            }
            let _e176 = local_1;
            size = _e176;
            let _e178 = companion;
            if _e178 {
                let _e179 = shadowPartner;
                local_2 = _e179;
            } else {
                let _e180 = shadowSun;
                local_2 = _e180.xyz;
            }
            let _e183 = local_2;
            let _e184 = size;
            let _e186 = point_1;
            ray_4 = (_e183 - (_e184.y * _e186));
            let _e190 = size;
            let _e192 = ray_4;
            let _e193 = ray_4;
            width = (_e190.x * inverseSqrt(dot(_e192, _e193)));
            let _e198 = i;
            let _e200 = casters[_e198];
            let _e202 = point_1;
            offset = (_e200.xyz - _e202);
            let _e205 = i;
            let _e207 = shadowStretch[_e205];
            stretch = _e207.xyz;
            let _e210 = offset;
            let _e211 = stretch;
            let _e212 = stretch;
            let _e213 = offset;
            offset = (_e210 + (_e211 * dot(_e212, _e213)));
            let _e217 = ray_4;
            let _e218 = stretch;
            let _e219 = stretch;
            let _e220 = ray_4;
            ray_4 = normalize((_e217 + (_e218 * dot(_e219, _e220))));
            let _e225 = offset;
            let _e226 = ray_4;
            z = dot(_e225, _e226);
            let _e229 = z;
            if (_e229 > 0f) {
                {
                    let _e232 = offset;
                    let _e233 = z;
                    let _e234 = ray_4;
                    let _e238 = i;
                    let _e240 = casters[_e238];
                    let _e243 = z;
                    let _e244 = width;
                    let _e247 = transmitted(length((_e232 - (_e233 * _e234))), _e240.w, max(0.0000001f, (_e243 * _e244)));
                    disk = _e247;
                    let _e249 = companion;
                    if _e249 {
                        let _e250 = secondary;
                        let _e251 = disk;
                        secondary = min(_e250, _e251);
                    } else {
                        let _e253 = visible;
                        let _e254 = disk;
                        visible = min(_e253, _e254);
                    }
                }
            }
        }
        continuing {
            let _e157 = i;
            i = (_e157 + 1i);
        }
    }
    let _e256 = visible;
    let _e257 = secondary;
    let _e258 = shadowSun;
    return mix(_e256, _e257, _e258.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e143 = p_1;
    p3_ = fract((vec3<f32>(_e143.xyx) * 0.1031f));
    let _e150 = p3_;
    let _e151 = p3_;
    let _e152 = p3_;
    p3_ = (_e150 + vec3(dot(_e151, (_e152.yzx + vec3(33.33f)))));
    let _e160 = p3_;
    let _e162 = p3_;
    let _e165 = p3_;
    return fract(((_e160.x + _e162.y) * _e165.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e143 = n_1;
    let _e145 = n_1;
    let _e153 = n_1;
    return vec2<f32>(((atan2(_e143.z, _e145.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e153.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e143 = v_1;
    let _e144 = axisX;
    let _e146 = v_1;
    let _e147 = axisY;
    let _e149 = v_1;
    let _e150 = axisZ;
    return vec3<f32>(dot(_e143, _e144), dot(_e146, _e147), dot(_e149, _e150));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e143 = uv_1;
    let _e145 = uv_1;
    return vec2<f32>(_e143.x, clamp(_e145.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e145 = uv_3;
    let _e146 = dpdx(_e145);
    a_4 = _e146;
    let _e148 = uv_3;
    let _e149 = pv_dFdy_1(_e148);
    b = _e149;
    let _e151 = a_4;
    if (abs(_e151.x) > 0.5f) {
        let _e157 = a_4;
        let _e159 = a_4;
        a_4.x = (_e157.x - sign(_e159.x));
    }
    let _e163 = b;
    if (abs(_e163.x) > 0.5f) {
        let _e169 = b;
        let _e171 = b;
        b.x = (_e169.x - sign(_e171.x));
    }
    let _e175 = uv_3;
    let _e176 = coord(_e175);
    let _e177 = a_4;
    let _e178 = b;
    let _e179 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e176, _e177, _e178);
    return _e179;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e147 = uv_5;
    let _e148 = readMap(pv_map_texture_1, pv_map_sampler_1, _e147);
    return _e148;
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
    let _e145 = p_3;
    let _e149 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e145 / vec2(256f)));
    return _e149.x;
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
    let _e156 = scale_3;
    let _e157 = gradient_5;
    let _e158 = noisePixels(_e156, _e157);
    pixels_2 = _e158;
    let _e161 = p_5;
    let _e162 = pixels_2;
    let _e163 = noise(_e161, _e162);
    n_2 = (0.5f * _e163);
    let _e166 = r_2;
    let _e167 = p_5;
    p_5 = (_e166 * _e167);
    let _e169 = pixels_2;
    pixels_2 = (_e169 * 2.09f);
    let _e172 = n_2;
    let _e174 = p_5;
    let _e175 = pixels_2;
    let _e176 = noise(_e174, _e175);
    n_2 = (_e172 + (0.25f * _e176));
    let _e179 = r_2;
    let _e180 = p_5;
    p_5 = (_e179 * _e180);
    let _e182 = pixels_2;
    pixels_2 = (_e182 * 2.09f);
    let _e185 = n_2;
    let _e187 = p_5;
    let _e188 = pixels_2;
    let _e189 = noise(_e187, _e188);
    n_2 = (_e185 + (0.14f * _e189));
    let _e192 = r_2;
    let _e193 = p_5;
    p_5 = (_e192 * _e193);
    let _e195 = pixels_2;
    pixels_2 = (_e195 * 2.09f);
    let _e198 = n_2;
    let _e200 = p_5;
    let _e201 = pixels_2;
    let _e202 = noise(_e200, _e201);
    n_2 = (_e198 + (0.075f * _e202));
    let _e205 = n_2;
    let _e207 = r_2;
    let _e208 = p_5;
    let _e210 = pixels_2;
    let _e213 = noise((_e207 * _e208), (_e210 * 2.09f));
    return (_e205 + (0.035f * _e213));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e143 = p_7;
    let _e151 = fbm(_e143, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e151;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e143 = p_9;
    f = fract(_e143);
    let _e146 = p_9;
    i_1 = floor(_e146);
    let _e149 = f;
    let _e150 = f;
    let _e154 = f;
    f = ((_e149 * _e150) * (vec3(3f) - (2f * _e154)));
    let _e159 = i_1;
    let _e161 = f;
    let _e167 = i_1;
    a_5 = ((_e159.xy + _e161.xy) + (vec2<f32>(37f, 17f) * _e167.z));
    let _e172 = a_5;
    let _e180 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e172 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e182 = a_5;
    let _e191 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e182 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e193 = f;
    return mix(_e180.x, _e191.x, _e193.z);
}

fn field(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var value_8: f32;

    p_11 = p_10;
    let _e145 = p_11;
    let _e146 = noise3_(_e145);
    value_8 = (0.52f * _e146);
    let _e149 = p_11;
    p_11 = ((turn * _e149) * 2.08f);
    let _e153 = value_8;
    let _e155 = p_11;
    let _e156 = noise3_(_e155);
    value_8 = (_e153 + (0.26f * _e156));
    let _e159 = p_11;
    p_11 = ((turn * _e159) * 2.07f);
    let _e163 = value_8;
    let _e165 = p_11;
    let _e166 = noise3_(_e165);
    value_8 = (_e163 + (0.132f * _e166));
    let _e169 = p_11;
    p_11 = ((turn * _e169) * 2.11f);
    let _e173 = value_8;
    let _e175 = p_11;
    let _e176 = noise3_(_e175);
    value_8 = (_e173 + (0.066f * _e176));
    let _e179 = detail;
    if _e179 {
        let _e180 = value_8;
        let _e182 = p_11;
        let _e186 = noise3_(((turn * _e182) * 2.02f));
        value_8 = (_e180 + (0.035f * _e186));
    }
    let _e189 = value_8;
    return _e189;
}

fn spinY(n_3: vec3<f32>, a_6: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    n_4 = n_3;
    a_7 = a_6;
    let _e146 = a_7;
    c = cos(_e146);
    let _e149 = a_7;
    s_2 = sin(_e149);
    let _e152 = c;
    let _e153 = n_4;
    let _e156 = s_2;
    let _e157 = n_4;
    let _e161 = n_4;
    let _e163 = s_2;
    let _e164 = n_4;
    let _e167 = c;
    let _e168 = n_4;
    return vec3<f32>(((_e152 * _e153.x) - (_e156 * _e157.z)), _e161.y, ((_e163 * _e164.x) + (_e167 * _e168.z)));
}

fn skyColor() -> vec3<f32> {
    let _e142 = climate;
    if (_e142 == 1i) {
        return vec3<f32>(0.91f, 0.646f, 0.494f);
    }
    let _e149 = climate;
    if (_e149 == 2i) {
        return vec3<f32>(1f, 0.733f, 0.376f);
    }
    let _e156 = climate;
    if (_e156 == 3i) {
        return vec3<f32>(0.902f, 0.576f, 0.251f);
    }
    let _e163 = climate;
    if (_e163 == 4i) {
        return vec3<f32>(0.573f, 0.671f, 0.843f);
    }
    let _e170 = climate;
    if (_e170 == 5i) {
        return vec3<f32>(0.565f, 0.71f, 0.835f);
    }
    return vec3<f32>(0.44f, 0.67f, 0.91f);
}

fn scaleH() -> f32 {
    let _e142 = climate;
    if (_e142 == 1i) {
        return 10800f;
    }
    let _e146 = climate;
    if (_e146 == 2i) {
        return 11900f;
    }
    let _e150 = climate;
    if (_e150 == 3i) {
        return 34300f;
    }
    let _e154 = climate;
    let _e157 = climate;
    if ((_e154 == 4i) || (_e157 == 5i)) {
        return 16200f;
    }
    return 8500f;
}

fn referenceHeight() -> f32 {
    var local_3: f32;
    var local_4: f32;

    let _e142 = climate;
    if (_e142 == 2i) {
        local_4 = 57500f;
    } else {
        let _e146 = climate;
        if (_e146 == 3i) {
            local_3 = 81000f;
        } else {
            local_3 = 0f;
        }
        let _e152 = local_3;
        local_4 = _e152;
    }
    let _e154 = local_4;
    return _e154;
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
    let _e146 = n_6;
    pole = _e146.y;
    let _e150 = pole;
    jet = (0.21f * cos((_e150 * 14f)));
    let _e157 = pole;
    band = (0.1f * cos((_e157 * 23f)));
    let _e163 = speed_1;
    let _e165 = jet;
    let _e167 = band;
    v_2 = (_e163 * ((0.69f + _e165) + _e167));
    let _e171 = weatherTime;
    let _e172 = v_2;
    let _e174 = radius;
    phase = ((_e171 * _e172) / max(_e174, 1f));
    let _e179 = weatherTime;
    let _e180 = speed_1;
    let _e182 = radius;
    travel = ((_e179 * _e180) / max(_e182, 1f));
    let _e187 = travel;
    if (abs(_e187) > 1f) {
        {
            let _e191 = travel;
            let _e194 = travel;
            relative = (sign(_e191) * (1f + (sin(((abs(_e194) - 1f) * 1.6f)) / 1.6f)));
            let _e207 = travel;
            let _e209 = relative;
            let _e210 = jet;
            let _e211 = band;
            phase = ((0.69f * _e207) + (_e209 * (_e210 + _e211)));
        }
    }
    let _e215 = n_6;
    let _e216 = phase;
    let _e217 = spinY(_e215, _e216);
    p_12 = _e217;
    let _e219 = p_12;
    let _e222 = geology;
    let _e227 = phase;
    let _e230 = phase;
    let _e235 = field((((_e219 * 4.2f) + vec3(_e222.x)) + (1.6f * vec3<f32>(sin(_e227), 0.3f, cos(_e230)))));
    shear = _e235;
    let _e237 = shear;
    angle = ((_e237 - 0.51f) * 0.18f);
    let _e243 = p_12;
    let _e244 = angle;
    let _e245 = spinY(_e243, _e244);
    let _e247 = angle;
    return (_e245 + vec3<f32>(0f, (_e247 * 0.32f), 0f));
}

fn cloudField(p_13: vec3<f32>) -> f32 {
    var p_14: vec3<f32>;
    var a_8: f32;
    var q: vec3<f32>;
    var b_1: f32;
    var f_1: f32;

    p_14 = p_13;
    let _e144 = p_14;
    let _e147 = geology;
    let _e151 = field(((_e144 * 5.2f) + vec3(_e147.x)));
    a_8 = _e151;
    let _e153 = p_14;
    let _e155 = geology;
    let _e162 = a_8;
    q = ((_e153 * (21f + (_e155.z * 3f))) + vec3((1.29f * _e162)));
    let _e167 = q;
    let _e168 = field(_e167);
    b_1 = _e168;
    let _e171 = a_8;
    let _e174 = b_1;
    let _e178 = p_14;
    let _e181 = b_1;
    let _e186 = field(((_e178 * 80f) + vec3((_e181 * 2f))));
    f_1 = (((0.48f * _e171) + (0.32f * _e174)) + (0.2f * _e186));
    let _e190 = detail;
    if _e190 {
        {
            let _e191 = f_1;
            let _e193 = p_14;
            let _e196 = b_1;
            let _e201 = field(((_e193 * 330f) + vec3((_e196 * 1.6f))));
            f_1 = (_e191 + (0.108f * (_e201 - 0.48f)));
            let _e206 = f_1;
            let _e208 = p_14;
            let _e211 = a_8;
            let _e214 = field(((_e208 * 1200f) + vec3(_e211)));
            f_1 = (_e206 + (0.073f * (_e214 - 0.49f)));
        }
    }
    let _e219 = f_1;
    return _e219;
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
    let _e146 = n_8;
    let _e147 = n_8;
    w = (_e146 * _e147);
    let _e150 = w;
    let _e151 = w;
    w = (_e150 * _e151);
    let _e153 = w;
    let _e155 = w;
    let _e157 = w;
    let _e160 = w;
    w = (_e153 / vec3(max(0.001f, ((_e155.x + _e157.y) + _e160.z))));
    let _e166 = p_16;
    let _e168 = textureSample(pv_basins_texture, pv_basins_sampler, _e166.yz);
    x_3 = _e168.xyz;
    let _e171 = p_16;
    let _e173 = textureSample(pv_basins_texture, pv_basins_sampler, _e171.zx);
    y = _e173.xyz;
    let _e176 = p_16;
    let _e178 = textureSample(pv_basins_texture, pv_basins_sampler, _e176.xy);
    z_1 = _e178.xyz;
    let _e182 = x_3;
    let _e186 = (_e182.xy - vec2(0.5f));
    let _e190 = w;
    let _e193 = y;
    let _e198 = y;
    let _e203 = w;
    let _e207 = z_1;
    let _e211 = (_e207.xy - vec2(0.5f));
    let _e216 = w;
    grad = (((vec3<f32>(0f, _e186.x, _e186.y) * _e190.x) + (vec3<f32>((_e193.y - 0.5f), 0f, (_e198.x - 0.5f)) * _e203.y)) + (vec3<f32>(_e211.x, _e211.y, 0f) * _e216.z));
    let _e221 = grad;
    let _e222 = n_8;
    let _e223 = n_8;
    let _e224 = grad;
    let _e227 = (_e221 - (_e222 * dot(_e223, _e224)));
    let _e228 = w;
    let _e229 = x_3;
    let _e231 = y;
    let _e233 = z_1;
    return vec4<f32>(_e227.x, _e227.y, _e227.z, dot(_e228, vec3<f32>(_e229.z, _e231.z, _e233.z)));
}

fn coastline(n_9: vec3<f32>) -> vec2<f32> {
    var n_10: vec3<f32>;
    var seed: f32;
    var a_9: f32;
    var b_2: f32;
    var h: f32;
    var warmth: f32;

    n_10 = n_9;
    let _e144 = geology;
    seed = _e144.x;
    let _e148 = n_10;
    let _e150 = seed;
    let _e155 = noise3_(((3.13f * _e148) + vec3<f32>(_e150, 0f, 0f)));
    a_9 = _e155;
    let _e158 = n_10;
    let _e162 = seed;
    let _e164 = a_9;
    let _e168 = noise3_(((7.21f * _e158.yzx) + vec3<f32>(0f, _e162, (1.86f * _e164))));
    b_2 = _e168;
    let _e171 = a_9;
    let _e174 = b_2;
    let _e179 = n_10;
    let _e183 = b_2;
    let _e186 = seed;
    let _e189 = noise3_(((18.9f * _e179.zxy) + vec3<f32>((2f * _e183), 0f, _e186)));
    let _e194 = n_10;
    let _e196 = seed;
    let _e199 = b_2;
    let _e203 = noise3_(((52f * _e194) + vec3<f32>(_e196, 0f, (4f * _e199))));
    let _e208 = n_10;
    let _e211 = seed;
    let _e216 = noise3_(((224f * _e208.xzy) + vec3<f32>(_e211, 0f, 0f)));
    h = (((((0.55f * _e171) + (0.257f * _e174)) + (0.125f * _e189)) + (0.053f * _e203)) + (0.015f * _e216));
    let _e221 = n_10;
    let _e223 = coastParams;
    let _e229 = n_10;
    warmth = ((0.74f * dot(_e221.xz, _e223.xy)) + (0.26f * (1f - abs(_e229.y))));
    let _e236 = h;
    let _e237 = coastParams;
    let _e240 = geology;
    let _e242 = warmth;
    let _e245 = b_2;
    return vec2<f32>((_e236 - _e237.z), ((_e240.z - _e242) + (0.31f * (_e245 - 0.5f))));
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
    let _e165 = tint;
    texTint = pow(_e165, vec3(0.4545f));
    let _e170 = p_18;
    base = normalize(_e170);
    let _e173 = base;
    let _e178 = geology;
    q_1 = (_e173 + (vec3<f32>(3.17f, 6.45f, 17.1f) * _e178.x));
    let _e186 = cartography;
    if _e186 {
        let _e187 = uv_7;
        let _e188 = readMap(pv_albedo_texture, pv_albedo_sampler, _e187);
        local_5 = _e188;
    } else {
        local_5 = vec4(0f);
    }
    let _e192 = local_5;
    plate = _e192;
    let _e194 = q_1;
    let _e197 = field((_e194 * 4.71f));
    terrain = _e197;
    let _e199 = q_1;
    let _e202 = terrain;
    let _e207 = field(((_e199 * 39f) + vec3((_e202 * 2.3f))));
    rock = _e207;
    let _e209 = n_12;
    let _e210 = base;
    let _e216 = geology;
    let _e220 = grooves(_e209, ((_e210 * vec3<f32>(0.71f, 0.91f, 0.68f)) + vec3(_e216.x)));
    crater = _e220;
    let _e222 = detail;
    if _e222 {
        {
            let _e223 = n_12;
            let _e224 = base;
            let _e227 = geology;
            let _e231 = grooves(_e223, ((_e224 * 6.3f) + vec3(_e227.x)));
            small = _e231;
            let _e233 = crater;
            let _e235 = crater;
            let _e238 = small;
            let _e241 = (_e235.xyz + (0.52f * _e238.xyz));
            crater.x = _e241.x;
            crater.y = _e241.y;
            crater.z = _e241.z;
            let _e249 = crater;
            let _e252 = small;
            crater.w = (_e249.w + (0.35f * (_e252.w - 0.62f)));
        }
    }
    let _e259 = terrain;
    let _e264 = rock;
    let _e270 = crater;
    high = (((0.166f * (_e259 - 0.51f)) + (0.116f * (_e264 - 0.5f))) + (0.195f * (_e270.w - 0.63f)));
    let _e277 = geology;
    bright = _e277.y;
    let _e280 = texTint;
    let _e282 = high;
    unseen = (_e280 * (0.649f + (_e282 * 2.1f)));
    let _e288 = climate;
    if (_e288 == 4i) {
        let _e295 = high;
        unseen = (vec3<f32>(0.615f, 0.513f, 0.47f) + vec3((_e295 * 0.59f)));
    }
    let _e300 = climate;
    if (_e300 == 5i) {
        let _e307 = high;
        unseen = (vec3<f32>(0.51f, 0.523f, 0.464f) + vec3((_e307 * 0.77f)));
    }
    let _e312 = plate;
    let _e314 = bright;
    measured = (_e312.xyz * _e314);
    let _e317 = climate;
    if (_e317 == 0i) {
        let _e320 = measured;
        let _e321 = texTint;
        measured = (_e320 * mix(_e321, vec3(1f), vec3(0.66f)));
    }
    let _e328 = climate;
    if (_e328 == 1i) {
        let _e331 = measured;
        let _e336 = measured;
        measured = mix(_e331, (vec3<f32>(0.85f, 0.51f, 0.28f) * dot(_e336, vec3<f32>(0.72f, 0.49f, 0.2f))), vec3(0.23f));
    }
    let _e346 = climate;
    if (_e346 == 2i) {
        let _e349 = measured;
        measured = (_e349 * vec3<f32>(0.92f, 0.74f, 0.55f));
    }
    let _e355 = climate;
    if (_e355 == 3i) {
        let _e364 = plate;
        measured = (vec3<f32>(0.87f, 0.61f, 0.29f) * (0.13f + (0.74f * _e364.x)));
    }
    let _e369 = unseen;
    let _e370 = measured;
    let _e371 = plate;
    color = mix(_e369, _e370, vec3(_e371.w));
    let _e375 = crater;
    let _e379 = plate;
    slope = (_e375.xyz * mix(1.19f, 0.095f, _e379.w));
    let _e383 = geology;
    let _e387 = plate;
    if ((_e383.y > 1.3f) && (_e387.w < 0.5f)) {
        {
            let _e392 = q_1;
            let _e395 = terrain;
            let _e398 = field(((_e392 * 8f) + vec3(_e395)));
            fault = abs((_e398 - 0.53f));
            let _e403 = color;
            let _e410 = fault;
            color = (_e403 + ((vec3<f32>(0.119f, 0.132f, 0.151f) * smoothstep(0f, 0.012f, _e410)) - vec3(0.065f)));
        }
    }
    let _e417 = detail;
    if _e417 {
        {
            let _e418 = q_1;
            let _e421 = terrain;
            let _e424 = field(((_e418 * 452f) + vec3(_e421)));
            grit = _e424;
            let _e429 = distanceToGround_1;
            nearBlend = (1f - smoothstep(0.027f, 0.37f, _e429));
            let _e433 = color;
            let _e435 = grit;
            let _e439 = nearBlend;
            let _e442 = q_1;
            let _e445 = rock;
            let _e448 = field(((_e442 * 3900f) + vec3(_e445)));
            color = (_e433 + vec3(((0.075f * (_e435 - 0.5f)) + ((_e439 * 0.093f) * (_e448 - 0.5f)))));
            let _e455 = nearBlend;
            if (_e455 > 0.04f) {
                let _e458 = slope;
                let _e460 = n_12;
                let _e461 = base;
                let _e464 = geology;
                let _e468 = grooves(_e460, ((_e461 * 96f) + vec3(_e464.x)));
                let _e471 = nearBlend;
                slope = (_e458 + ((0.56f * _e468.xyz) * _e471));
            }
        }
    }
    let _e477 = geology;
    if (_e477.w > 0f) {
        lamp_2 = vec3<f32>(1f, 0.87f, 0.792f);
    }
    let _e485 = climate;
    if (_e485 == 7i) {
        {
            let _e488 = base;
            let _e489 = coastline(_e488);
            shore = _e489;
            let _e494 = shore;
            land = smoothstep(-0.002f, 0.003f, _e494.x);
            let _e501 = shore;
            freeze = smoothstep(-0.036f, 0.016f, _e501.y);
            let _e508 = coastParams;
            dry = (1f - smoothstep(0.373f, 0.555f, _e508.z));
            let _e521 = geology;
            let _e523 = sat(_e521.z);
            ocean = mix(vec3<f32>(0.012f, 0.053f, 0.122f), vec3<f32>(0.014f, 0.126f, 0.177f), vec3(_e523));
            let _e530 = shore;
            shelf = smoothstep(-0.046f, 0.003f, _e530.x);
            let _e534 = ocean;
            let _e539 = shelf;
            ocean = mix(_e534, vec3<f32>(0.071f, 0.475f, 0.526f), vec3((_e539 * 0.67f)));
            let _e553 = shore;
            let _e559 = terrain;
            let _e564 = sat(((0.22f + (_e553.x * 2.7f)) + (0.61f * (_e559 - 0.46f))));
            plains = mix(vec3<f32>(0.112f, 0.166f, 0.136f), vec3<f32>(0.491f, 0.391f, 0.283f), vec3(_e564));
            let _e568 = plains;
            let _e574 = rock;
            let _e580 = dry;
            plains = mix(_e568, (vec3<f32>(0.67f, 0.415f, 0.213f) + vec3((0.24f * (_e574 - 0.5f)))), vec3((_e580 * 0.85f)));
            let _e585 = plains;
            let _e590 = rock;
            let _e595 = crater;
            plains = (_e585 + ((vec3<f32>(0.202f, 0.142f, 0.089f) * (_e590 - 0.54f)) + vec3((0.095f * (_e595.w - 0.58f)))));
            let _e607 = plains;
            let _e610 = shore;
            plains = mix(vec3<f32>(0.725f, 0.618f, 0.453f), _e607, vec3(smoothstep(0f, 0.012f, _e610.x)));
            let _e619 = high;
            let _e623 = rock;
            ice = ((vec3<f32>(0.773f, 0.864f, 0.921f) + vec3(_e619)) + vec3((0.235f * (_e623 - 0.47f))));
            let _e634 = ice;
            let _e638 = shore;
            ice = mix(vec3<f32>(0.301f, 0.537f, 0.622f), _e634, vec3(smoothstep(-0.022f, 0.032f, _e638.y)));
            let _e643 = ocean;
            let _e644 = plains;
            let _e645 = land;
            let _e648 = ice;
            let _e649 = freeze;
            color = mix(mix(_e643, _e644, vec3(_e645)), _e648, vec3(_e649));
            let _e652 = slope;
            let _e654 = land;
            let _e655 = freeze;
            slope = (_e652 * (0.25f * max(_e654, _e655)));
            let _e659 = light;
            let _e660 = view_1;
            h_1 = normalize((_e659 + _e660));
            let _e665 = land;
            let _e668 = freeze;
            let _e672 = n_12;
            let _e673 = h_1;
            glint = ((((1f - _e665) * (1f - _e668)) * pow(max(0f, dot(_e672, _e673)), 175f)) * vec3<f32>(0.79f, 0.65f, 0.41f));
        }
    }
    let _e684 = climate;
    if (_e684 == 6i) {
        {
            let _e688 = terrain;
            let _e691 = rock;
            let _e696 = mu_1;
            sea = (((0.68f * _e688) + (0.32f * _e691)) - (0.19f * max(0f, _e696)));
            let _e702 = q_1;
            let _e706 = terrain;
            let _e710 = field(((_e702 * 14f) + vec3((1.8f * _e706))));
            let _e713 = q_1;
            let _e716 = rock;
            let _e719 = field(((_e713 * 52f) + vec3(_e716)));
            fissure = ((0.55f * _e710) + (0.45f * _e719));
            let _e726 = fissure;
            lines = (1f - smoothstep(0.001f, 0.018f, abs((_e726 - 0.48f))));
            let _e736 = sea;
            let _e740 = lines;
            let _e743 = sat(((1f - smoothstep(0.198f, 0.482f, _e736)) + (0.29f * _e740)));
            lava = _e743;
            let _e753 = lava;
            hot = mix(vec3<f32>(0.74f, 0.055f, 0.003f), vec3<f32>(1.23f, 0.76f, 0.176f), vec3(pow(_e753, 2.4f)));
            let _e759 = hot;
            let _e760 = lava;
            let _e767 = mu_1;
            emission = ((_e759 * _e760) * (0.42f + (0.76f * smoothstep(-0.32f, 0.68f, _e767))));
            let _e776 = high;
            color = (vec3<f32>(0.165f, 0.102f, 0.069f) + vec3((_e776 * 0.65f)));
            let _e781 = slope;
            slope = (_e781 * 0.43f);
        }
    }
    let _e784 = n_12;
    let _e785 = slope;
    normal = normalize((_e784 - _e785));
    let _e790 = normal;
    let _e791 = light;
    shade = max(0f, dot(_e790, _e791));
    let _e798 = mu_1;
    absorb = smoothstep(-0.067f, 0.095f, _e798);
    let _e802 = n_12;
    let _e803 = view_1;
    visible_1 = max(0.04f, dot(_e802, _e803));
    let _e808 = shade;
    let _e812 = shade;
    let _e815 = visible_1;
    let _e816 = shade;
    moonlight = ((0.61f * sqrt(_e808)) + ((0.46f * _e812) / max(0.19f, (_e815 + _e816))));
    let _e824 = absorb;
    let _e826 = moonlight;
    let _e828 = lightFraction_1;
    contrast = (0.045f + (((0.955f * _e824) * _e826) * _e828));
    let _e834 = color;
    let _e836 = lamp_2;
    let _e837 = contrast;
    lit = (max(vec3(0f), _e834) * ((_e836 * _e837) + vec3<f32>(0.008f, 0.015f, 0.029f)));
    let _e849 = n_12;
    let _e850 = dawnLight;
    let _e853 = normal;
    let _e854 = dawnLight;
    let _e860 = sat(((dot(_e853, _e854) * 0.94f) + 0.06f));
    dawn = (smoothstep(-0.13f, 0.14f, dot(_e849, _e850)) * sqrt(_e860));
    let _e864 = lit;
    let _e867 = color;
    let _e869 = dawnColor;
    let _e871 = dawn;
    lit = (_e864 + ((max(vec3(0f), _e867) * _e869) * _e871));
    let _e874 = lit;
    let _e875 = emission;
    let _e877 = glint;
    let _e878 = lightFraction_1;
    let _e881 = artificial;
    let _e884 = color;
    return (((_e874 + _e875) + (_e877 * _e878)) + ((_e881 * 0.042f) * _e884));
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
    let _e156 = scaleH();
    h_2 = _e156;
    let _e158 = referenceHeight();
    ref_ = _e158;
    let _e160 = skyColor();
    gold = _e160;
    let _e165 = mu_3;
    let _e167 = lightFraction_3;
    day = (smoothstep(-0.19f, 0.25f, _e165) * _e167);
    let _e170 = rd_1;
    let _e171 = n_14;
    let _e174 = sat(-(dot(_e170, _e171)));
    facing = _e174;
    let _e178 = facing;
    path = (1f / max(0.038f, _e178));
    let _e182 = climate;
    let _e185 = climate;
    if ((_e182 == 4i) || (_e185 == 5i)) {
        local_8 = 0.0049f;
    } else {
        let _e190 = climate;
        if (_e190 == 1i) {
            local_7 = 0.058f;
        } else {
            let _e194 = climate;
            if (_e194 == 7i) {
                local_6 = 0.121f;
            } else {
                local_6 = 0.855f;
            }
            let _e200 = local_6;
            local_7 = _e200;
        }
        let _e202 = local_7;
        local_8 = _e202;
    }
    let _e204 = local_8;
    scale_4 = _e204;
    let _e207 = scale_4;
    let _e209 = path;
    let _e211 = distanceToGround_3;
    let _e212 = radius;
    let _e214 = h_2;
    let _e215 = path;
    let _e220 = sat(((_e211 * _e212) / ((_e214 * _e215) + 0.1f)));
    opacity = (1f - exp(((-(_e207) * _e209) * _e220)));
    let _e225 = gold;
    let _e230 = climate;
    if (_e230 == 3i) {
        local_10 = 0.36f;
    } else {
        let _e234 = climate;
        if (_e234 == 7i) {
            local_9 = 0.27f;
        } else {
            local_9 = 0.08f;
        }
        let _e240 = local_9;
        local_10 = _e240;
    }
    let _e242 = local_10;
    rim = mix(_e225, vec3<f32>(0.69f, 0.759f, 0.92f), vec3(_e242));
    let _e246 = rim;
    let _e250 = mu_3;
    let _e257 = day;
    lightColor = (_e246 * ((0.053f + (0.922f * pow(max(0f, _e250), 0.46f))) + (0.085f * _e257)));
    let _e262 = p_20;
    let _e263 = n_14;
    let _e264 = rd_1;
    let _e266 = mu_3;
    let _e267 = lightFraction_3;
    let _e268 = uv_9;
    let _e269 = distanceToGround_3;
    let _e270 = groundColor(_e262, _e263, -(_e264), _e266, _e267, _e268, _e269);
    let _e271 = lightColor;
    let _e272 = opacity;
    return mix(_e270, _e271, vec3(_e272));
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
    let _e150 = weatherTime;
    phase_1 = fract((_e150 / 36000f));
    let _e155 = point_3;
    n_15 = normalize(_e155);
    let _e158 = climate;
    if (_e158 == 2i) {
        local_13 = -102f;
    } else {
        let _e163 = climate;
        if (_e163 == 3i) {
            local_12 = 87f;
        } else {
            let _e167 = climate;
            if (_e167 == 1i) {
                local_11 = 34f;
            } else {
                local_11 = 44f;
            }
            let _e173 = local_11;
            local_12 = _e173;
        }
        let _e175 = local_12;
        local_13 = _e175;
    }
    let _e177 = local_13;
    speed_2 = _e177;
    let _e179 = n_15;
    let _e180 = speed_2;
    let _e181 = tradewinds(_e179, _e180);
    drift = _e181;
    let _e183 = drift;
    let _e184 = cloudField(_e183);
    layer = _e184;
    let _e193 = climate;
    if (_e193 == 2i) {
        {
            let _e196 = drift;
            let _e198 = uvmap(normalize(_e196));
            let _e199 = readMap(pv_venusClouds_texture, pv_venusClouds_sampler, _e198);
            plate_1 = _e199.xyz;
            let _e202 = plate_1;
            luminance = (((_e202.y - 0.68f) * 1.27f) + 0.79f);
            let _e211 = plate_1;
            let _e216 = luminance;
            let _e222 = layer;
            col = (mix(_e211, (vec3<f32>(1f, 0.876f, 0.65f) * _e216), vec3(0.63f)) + vec3((0.28f * (_e222 - 0.51f))));
            alpha = 0.995f;
        }
    } else {
        let _e229 = climate;
        if (_e229 == 3i) {
            {
                let _e232 = n_15;
                latitude = abs(_e232.y);
                let _e236 = n_15;
                let _e238 = tradewinds(_e236, 36f);
                let _e241 = cloudField((_e238 * 1.6f));
                veil = _e241;
                let _e252 = layer;
                let _e255 = latitude;
                col = mix(vec3<f32>(0.92f, 0.552f, 0.207f), vec3<f32>(0.984f, 0.773f, 0.404f), vec3(((0.58f * _e252) + (0.26f * _e255))));
                let _e260 = col;
                let _e262 = veil;
                let _e267 = n_15;
                let _e271 = layer;
                col = (_e260 + vec3(((0.158f * (_e262 - 0.48f)) + (0.018f * cos(((_e267.y * 24f) + _e271))))));
                let _e278 = col;
                let _e285 = latitude;
                col = mix(_e278, vec3<f32>(0.5f, 0.616f, 0.715f), vec3((smoothstep(0.72f, 1f, _e285) * 0.49f)));
                let _e293 = layer;
                alpha = (0.85f + (0.14f * _e293));
            }
        } else {
            let _e296 = climate;
            if (_e296 == 1i) {
                {
                    let _e299 = n_15;
                    jet_1 = pow(abs(_e299.y), 3f);
                    let _e308 = layer;
                    let _e310 = jet_1;
                    alpha = (0.4f * smoothstep(0.525f, 0.688f, (_e308 + (0.072f * _e310))));
                    let _e317 = n_15;
                    let _e322 = tradewinds((_e317 * 1.11f), -16f);
                    let _e323 = cloudField(_e322);
                    dust = smoothstep(0.58f, 0.725f, _e323);
                    let _e326 = col;
                    let _e331 = dust;
                    col = mix(_e326, vec3<f32>(0.887f, 0.578f, 0.311f), vec3(_e331));
                    let _e334 = alpha;
                    let _e335 = dust;
                    alpha = (_e334 + (_e335 * 0.19f));
                }
            } else {
                {
                    let _e339 = n_15;
                    let _e343 = tradewinds((_e339 * 1.34f), 92f);
                    let _e344 = cloudField(_e343);
                    cirrus = _e344;
                    let _e346 = coastParams;
                    let _e350 = mu_5;
                    veil_1 = (_e346.w + (0.064f * pow(max(0f, _e350), 7f)));
                    let _e360 = layer;
                    let _e361 = veil_1;
                    let _e368 = cirrus;
                    let _e369 = veil_1;
                    let _e374 = sat(((0.97f * smoothstep(0.468f, 0.648f, (_e360 + _e361))) + (0.36f * smoothstep(0.56f, 0.672f, (_e368 + _e369)))));
                    alpha = _e374;
                    let _e385 = layer;
                    col = mix(vec3<f32>(0.69f, 0.684f, 0.699f), vec3<f32>(0.994f, 0.958f, 0.943f), vec3(smoothstep(0.41f, 0.72f, _e385)));
                }
            }
        }
    }
    let _e392 = mu_5;
    day_1 = smoothstep(-0.122f, 0.125f, _e392);
    let _e395 = col;
    let _e397 = sun_1;
    let _e398 = day_1;
    let _e402 = mu_5;
    let _e403 = sat(_e402);
    radiance = (_e395 * (0.028f + ((_e397 * _e398) * (0.248f + (0.77f * sqrt(_e403))))));
    let _e411 = radiance;
    let _e419 = mu_5;
    let _e424 = sun_1;
    radiance = (_e411 + ((vec3<f32>(0.31f, 0.095f, 0.044f) * (1f - smoothstep(0.01f, 0.162f, abs(_e419)))) * _e424));
    let _e427 = radiance;
    let _e428 = alpha;
    let _e429 = thickness_1;
    return vec4<f32>(_e427.x, _e427.y, _e427.z, (_e428 * _e429));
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
    let _e150 = size_2;
    if (_e150.x <= 0f) {
        return 0f;
    }
    let _e155 = source_1;
    let _e156 = eye;
    let _e157 = size_2;
    toStar = (_e155 - (_e156 * _e157.y));
    let _e162 = rd_3;
    let _e163 = toStar;
    if (dot(_e162, _e163) <= 0f) {
        return 0f;
    }
    let _e168 = size_2;
    let _e172 = pixel_1;
    edge = max((_e168.x * 0.042f), (_e172 * 0.77f));
    let _e179 = size_2;
    let _e181 = edge;
    let _e186 = size_2;
    let _e188 = edge;
    let _e190 = rd_3;
    let _e191 = toStar;
    return (1f - smoothstep(max(0f, (_e179.x - (_e181 * 0.4f))), (_e186.x + _e188), length(cross(_e190, _e191))));
}

fn pv_main() {
    var ray_5: vec3<f32>;
    var rd_4: vec3<f32>;
    var n_16: vec3<f32>;
    var eclipse: f32;
    var col_1: vec3<f32>;

    let _e142 = vRay_1;
    ray_5 = normalize(_e142);
    let _e145 = ray_5;
    clipStars(_e145);
    let _e146 = ray_5;
    let _e147 = modelSpace(_e146);
    rd_4 = _e147;
    let _e149 = vNormal_1;
    n_16 = normalize(_e149);
    let _e152 = vLocal_1;
    let _e153 = illumination(_e152);
    eclipse = _e153;
    let _e155 = vLocal_1;
    let _e156 = n_16;
    let _e157 = rd_4;
    let _e159 = n_16;
    let _e160 = light;
    let _e162 = eclipse;
    let _e163 = vLocal_1;
    let _e165 = uvmap(normalize(_e163));
    let _e166 = vLocal_1;
    let _e167 = eye;
    let _e170 = groundColor(_e155, _e156, -(_e157), dot(_e159, _e160), _e162, _e165, length((_e166 - _e167)));
    col_1 = _e170;
    let _e172 = col_1;
    let _e173 = exposure;
    let _e179 = clamp((_e172 * _e173), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e179.x, _e179.y, _e179.z, 1f);
    return;
}

fn main_1() {
    let _e142 = pv_uniforms;
    axisX = _e142.pv_axisX;
    let _e144 = pv_uniforms;
    axisY = _e144.pv_axisY;
    let _e146 = pv_uniforms;
    axisZ = _e146.pv_axisZ;
    let _e148 = pv_uniforms;
    eye = _e148.pv_eye;
    let _e150 = pv_uniforms;
    foregroundA = _e150.pv_foregroundA;
    let _e152 = pv_uniforms;
    foregroundB = _e152.pv_foregroundB;
    let _e154 = pv_uniforms;
    tileOrigin = _e154.pv_tileOrigin;
    let _e156 = pv_uniforms;
    tileWeight = _e156.pv_tileWeight;
    let _e158 = pv_uniforms;
    tileBody = _e158.pv_tileBody;
    let _e160 = pv_uniforms;
    moment = _e160.pv_moment;
    let _e162 = pv_uniforms;
    light = _e162.pv_light;
    let _e164 = pv_uniforms;
    dawnLight = _e164.pv_dawnLight;
    let _e166 = pv_uniforms;
    dawnColor = _e166.pv_dawnColor;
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
    c_1 = _e178.pv_c;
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
    detail = (_e244.pv_detail != 0u);
    let _e248 = pv_uniforms;
    geology = _e248.pv_geology;
    let _e250 = pv_uniforms;
    coastParams = _e250.pv_coastParams;
    let _e252 = pv_uniforms;
    climate = _e252.pv_climate;
    let _e254 = pv_uniforms;
    cartography = (_e254.pv_cartography != 0u);
    let _e258 = pv_uniforms;
    weatherTime = _e258.pv_weatherTime;
    let _e260 = pv_uniforms;
    airTop = _e260.pv_airTop;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vLocal: vec3<f32>, @location(2) vNormal: vec3<f32>, @location(3) vScreen: vec2<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vLocal_1 = vLocal;
    vNormal_1 = vNormal;
    vScreen_1 = vScreen;
    main_1();
    let _e212 = pv_fragColor;
    return FragmentOutput(_e212);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`axisX`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`uRight`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:128,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:160,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:172,stride:4,columns:1,rows:1,kind:`int`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:176,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`dawnLight`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`dawnColor`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:296,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:352,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:368,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:432,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:496,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:500,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:504,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:508,stride:4,columns:1,rows:1,kind:`bool`},{name:`geology`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`coastParams`,type:`vec4`,count:1,array:!1,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`climate`,type:`int`,count:1,array:!1,offset:544,stride:4,columns:1,rows:1,kind:`int`},{name:`cartography`,type:`bool`,count:1,array:!1,offset:548,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:552,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:556,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:560,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};