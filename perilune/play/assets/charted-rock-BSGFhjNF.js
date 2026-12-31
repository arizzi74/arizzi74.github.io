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

    let _e91 = position_1;
    vLocal = _e91;
    let _e92 = normal_1;
    vNormal = _e92;
    let _e93 = position_1;
    let _e94 = eye;
    d = (_e93 - _e94);
    let _e97 = axisX;
    let _e98 = d;
    let _e101 = axisY;
    let _e102 = d;
    let _e106 = axisZ;
    let _e107 = d;
    vRay = (((_e97 * _e98.x) + (_e101 * _e102.y)) + (_e106 * _e107.z));
    let _e111 = uLook;
    let _e112 = vRay;
    z = dot(_e111, _e112);
    let _e115 = vRay;
    let _e116 = uRight;
    let _e118 = vRay;
    let _e119 = uUp;
    let _e122 = uSize;
    vScreen = (vec2<f32>(dot(_e115, _e116), dot(_e118, _e119)) / _e122);
    let _e126 = z;
    depth = clamp((0.17f + (log2(max(0.0000001f, _e126)) * 0.028f)), -0.99f, 0.99f);
    let _e138 = vScreen;
    let _e139 = depth;
    let _e140 = z;
    let _e142 = z;
    gl_Position = vec4<f32>(_e138.x, _e138.y, (_e139 * _e140), _e142);
    return;
}

fn main_1() {
    let _e92 = pv_uniforms;
    axisX = _e92.pv_axisX;
    let _e94 = pv_uniforms;
    axisY = _e94.pv_axisY;
    let _e96 = pv_uniforms;
    axisZ = _e96.pv_axisZ;
    let _e98 = pv_uniforms;
    eye = _e98.pv_eye;
    let _e100 = pv_uniforms;
    uRight = _e100.pv_uRight;
    let _e102 = pv_uniforms;
    uUp = _e102.pv_uUp;
    let _e104 = pv_uniforms;
    uLook = _e104.pv_uLook;
    let _e106 = pv_uniforms;
    uSize = _e106.pv_uSize;
    pv_main();
    let _e109 = gl_Position;
    let _e111 = gl_Position;
    gl_Position.z = ((_e109.z + _e111.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e110 = vRay;
    let _e112 = vLocal;
    let _e114 = vNormal;
    let _e116 = vScreen;
    let _e118 = gl_Position;
    return VertexOutput(_e110, _e112, _e114, _e116, _e118);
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
    let _e134 = value_1;
    let _e135 = dpdy(_e134);
    return -(_e135);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e134 = value_3;
    let _e135 = dpdy(_e134);
    return -(_e135);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e134 = value_5;
    let _e135 = dpdy(_e134);
    return -(_e135);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e134 = value_7;
    let _e135 = dpdy(_e134);
    return -(_e135);
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e136 = lamp_1;
    let _e140 = ray_1;
    let _e141 = lamp_1;
    let _e147 = ray_1;
    let _e148 = lamp_1;
    let _e152 = lamp_1;
    return (((_e136.w > 0f) && (dot(_e140, _e141.xyz) > 0f)) && (length(cross(_e147, _e148.xyz)) < _e152.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e134 = ray_3;
    let _e135 = foregroundA;
    let _e136 = eclipsed(_e134, _e135);
    let _e137 = ray_3;
    let _e138 = foregroundB;
    let _e139 = eclipsed(_e137, _e138);
    if (_e136 || _e139) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e137 = a_1;
    return clamp(_e137, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e137 = a_3;
    let _e138 = a_3;
    return (_e137 * _e138);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e137 = x_1;
    x_1 = clamp(_e137, -1f, 1f);
    let _e142 = x_1;
    let _e144 = x_1;
    let _e147 = x_1;
    let _e148 = x_1;
    return (acos(_e142) - (_e144 * sqrt(max(0f, (1f - (_e147 * _e148))))));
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
    let _e141 = d_1;
    let _e142 = r_1;
    let _e143 = s_1;
    if (_e141 >= (_e142 + _e143)) {
        return 1f;
    }
    let _e147 = d_1;
    let _e148 = r_1;
    let _e149 = s_1;
    if (_e147 <= abs((_e148 - _e149))) {
        let _e153 = r_1;
        let _e154 = s_1;
        if (_e153 >= _e154) {
            local = 0f;
        } else {
            let _e158 = r_1;
            let _e159 = s_1;
            let _e161 = sq((_e158 / _e159));
            local = (1f - _e161);
        }
        let _e164 = local;
        return _e164;
    }
    let _e165 = d_1;
    let _e166 = d_1;
    let _e168 = r_1;
    let _e169 = s_1;
    let _e171 = r_1;
    let _e172 = s_1;
    let _e177 = d_1;
    x_2 = (((_e165 * _e166) + ((_e168 - _e169) * (_e171 + _e172))) / (2f * _e177));
    let _e182 = x_2;
    let _e183 = r_1;
    let _e185 = capArea((_e182 / _e183));
    let _e186 = r_1;
    let _e187 = s_1;
    let _e189 = sq((_e186 / _e187));
    let _e191 = d_1;
    let _e192 = x_2;
    let _e194 = s_1;
    let _e196 = capArea(((_e191 - _e192) / _e194));
    let _e200 = sat((1f - (((_e185 * _e189) + _e196) / PI)));
    return _e200;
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
    let _e137 = shadowCount;
    if (_e137 == 0i) {
        return 1f;
    }
    loop {
        let _e147 = i;
        if !((_e147 < 4i)) {
            break;
        }
        {
            let _e154 = i;
            let _e155 = shadowCount;
            if (_e154 >= _e155) {
                break;
            }
            let _e157 = i;
            let _e159 = shadowStretch[_e157];
            companion = (_e159.w > 0f);
            let _e164 = companion;
            if _e164 {
                let _e165 = shadowSource;
                local_1 = _e165.zw;
            } else {
                let _e167 = shadowSource;
                local_1 = _e167.xy;
            }
            let _e170 = local_1;
            size = _e170;
            let _e172 = companion;
            if _e172 {
                let _e173 = shadowPartner;
                local_2 = _e173;
            } else {
                let _e174 = shadowSun;
                local_2 = _e174.xyz;
            }
            let _e177 = local_2;
            let _e178 = size;
            let _e180 = point_1;
            ray_4 = (_e177 - (_e178.y * _e180));
            let _e184 = size;
            let _e186 = ray_4;
            let _e187 = ray_4;
            width = (_e184.x * inverseSqrt(dot(_e186, _e187)));
            let _e192 = i;
            let _e194 = casters[_e192];
            let _e196 = point_1;
            offset = (_e194.xyz - _e196);
            let _e199 = i;
            let _e201 = shadowStretch[_e199];
            stretch = _e201.xyz;
            let _e204 = offset;
            let _e205 = stretch;
            let _e206 = stretch;
            let _e207 = offset;
            offset = (_e204 + (_e205 * dot(_e206, _e207)));
            let _e211 = ray_4;
            let _e212 = stretch;
            let _e213 = stretch;
            let _e214 = ray_4;
            ray_4 = normalize((_e211 + (_e212 * dot(_e213, _e214))));
            let _e219 = offset;
            let _e220 = ray_4;
            z = dot(_e219, _e220);
            let _e223 = z;
            if (_e223 > 0f) {
                {
                    let _e226 = offset;
                    let _e227 = z;
                    let _e228 = ray_4;
                    let _e232 = i;
                    let _e234 = casters[_e232];
                    let _e237 = z;
                    let _e238 = width;
                    let _e241 = transmitted(length((_e226 - (_e227 * _e228))), _e234.w, max(0.0000001f, (_e237 * _e238)));
                    disk = _e241;
                    let _e243 = companion;
                    if _e243 {
                        let _e244 = secondary;
                        let _e245 = disk;
                        secondary = min(_e244, _e245);
                    } else {
                        let _e247 = visible;
                        let _e248 = disk;
                        visible = min(_e247, _e248);
                    }
                }
            }
        }
        continuing {
            let _e151 = i;
            i = (_e151 + 1i);
        }
    }
    let _e250 = visible;
    let _e251 = secondary;
    let _e252 = shadowSun;
    return mix(_e250, _e251, _e252.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e137 = p_1;
    p3_ = fract((vec3<f32>(_e137.xyx) * 0.1031f));
    let _e144 = p3_;
    let _e145 = p3_;
    let _e146 = p3_;
    p3_ = (_e144 + vec3(dot(_e145, (_e146.yzx + vec3(33.33f)))));
    let _e154 = p3_;
    let _e156 = p3_;
    let _e159 = p3_;
    return fract(((_e154.x + _e156.y) * _e159.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e137 = n_1;
    let _e139 = n_1;
    let _e147 = n_1;
    return vec2<f32>(((atan2(_e137.z, _e139.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e147.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e137 = v_1;
    let _e138 = axisX;
    let _e140 = v_1;
    let _e141 = axisY;
    let _e143 = v_1;
    let _e144 = axisZ;
    return vec3<f32>(dot(_e137, _e138), dot(_e140, _e141), dot(_e143, _e144));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e137 = uv_1;
    let _e139 = uv_1;
    return vec2<f32>(_e137.x, clamp(_e139.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e139 = uv_3;
    let _e140 = dpdx(_e139);
    a_4 = _e140;
    let _e142 = uv_3;
    let _e143 = pv_dFdy_1(_e142);
    b = _e143;
    let _e145 = a_4;
    if (abs(_e145.x) > 0.5f) {
        let _e151 = a_4;
        let _e153 = a_4;
        a_4.x = (_e151.x - sign(_e153.x));
    }
    let _e157 = b;
    if (abs(_e157.x) > 0.5f) {
        let _e163 = b;
        let _e165 = b;
        b.x = (_e163.x - sign(_e165.x));
    }
    let _e169 = uv_3;
    let _e170 = coord(_e169);
    let _e171 = a_4;
    let _e172 = b;
    let _e173 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e170, _e171, _e172);
    return _e173;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e141 = uv_5;
    let _e142 = readMap(pv_map_texture_1, pv_map_sampler_1, _e141);
    return _e142;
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
    let _e139 = p_3;
    let _e143 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e139 / vec2(256f)));
    return _e143.x;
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
    let _e150 = scale_3;
    let _e151 = gradient_5;
    let _e152 = noisePixels(_e150, _e151);
    pixels_2 = _e152;
    let _e155 = p_5;
    let _e156 = pixels_2;
    let _e157 = noise(_e155, _e156);
    n_2 = (0.5f * _e157);
    let _e160 = r_2;
    let _e161 = p_5;
    p_5 = (_e160 * _e161);
    let _e163 = pixels_2;
    pixels_2 = (_e163 * 2.09f);
    let _e166 = n_2;
    let _e168 = p_5;
    let _e169 = pixels_2;
    let _e170 = noise(_e168, _e169);
    n_2 = (_e166 + (0.25f * _e170));
    let _e173 = r_2;
    let _e174 = p_5;
    p_5 = (_e173 * _e174);
    let _e176 = pixels_2;
    pixels_2 = (_e176 * 2.09f);
    let _e179 = n_2;
    let _e181 = p_5;
    let _e182 = pixels_2;
    let _e183 = noise(_e181, _e182);
    n_2 = (_e179 + (0.14f * _e183));
    let _e186 = r_2;
    let _e187 = p_5;
    p_5 = (_e186 * _e187);
    let _e189 = pixels_2;
    pixels_2 = (_e189 * 2.09f);
    let _e192 = n_2;
    let _e194 = p_5;
    let _e195 = pixels_2;
    let _e196 = noise(_e194, _e195);
    n_2 = (_e192 + (0.075f * _e196));
    let _e199 = n_2;
    let _e201 = r_2;
    let _e202 = p_5;
    let _e204 = pixels_2;
    let _e207 = noise((_e201 * _e202), (_e204 * 2.09f));
    return (_e199 + (0.035f * _e207));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e137 = p_7;
    let _e145 = fbm(_e137, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e145;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e137 = p_9;
    f = fract(_e137);
    let _e140 = p_9;
    i_1 = floor(_e140);
    let _e143 = f;
    let _e144 = f;
    let _e148 = f;
    f = ((_e143 * _e144) * (vec3(3f) - (2f * _e148)));
    let _e153 = i_1;
    let _e155 = f;
    let _e161 = i_1;
    a_5 = ((_e153.xy + _e155.xy) + (vec2<f32>(37f, 17f) * _e161.z));
    let _e166 = a_5;
    let _e174 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e166 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e176 = a_5;
    let _e185 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e176 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e187 = f;
    return mix(_e174.x, _e185.x, _e187.z);
}

fn field(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var value_8: f32;

    p_11 = p_10;
    let _e139 = p_11;
    let _e140 = noise3_(_e139);
    value_8 = (0.52f * _e140);
    let _e143 = p_11;
    p_11 = ((turn * _e143) * 2.08f);
    let _e147 = value_8;
    let _e149 = p_11;
    let _e150 = noise3_(_e149);
    value_8 = (_e147 + (0.26f * _e150));
    let _e153 = p_11;
    p_11 = ((turn * _e153) * 2.07f);
    let _e157 = value_8;
    let _e159 = p_11;
    let _e160 = noise3_(_e159);
    value_8 = (_e157 + (0.132f * _e160));
    let _e163 = p_11;
    p_11 = ((turn * _e163) * 2.11f);
    let _e167 = value_8;
    let _e169 = p_11;
    let _e170 = noise3_(_e169);
    value_8 = (_e167 + (0.066f * _e170));
    let _e173 = detail;
    if _e173 {
        let _e174 = value_8;
        let _e176 = p_11;
        let _e180 = noise3_(((turn * _e176) * 2.02f));
        value_8 = (_e174 + (0.035f * _e180));
    }
    let _e183 = value_8;
    return _e183;
}

fn spinY(n_3: vec3<f32>, a_6: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    n_4 = n_3;
    a_7 = a_6;
    let _e140 = a_7;
    c = cos(_e140);
    let _e143 = a_7;
    s_2 = sin(_e143);
    let _e146 = c;
    let _e147 = n_4;
    let _e150 = s_2;
    let _e151 = n_4;
    let _e155 = n_4;
    let _e157 = s_2;
    let _e158 = n_4;
    let _e161 = c;
    let _e162 = n_4;
    return vec3<f32>(((_e146 * _e147.x) - (_e150 * _e151.z)), _e155.y, ((_e157 * _e158.x) + (_e161 * _e162.z)));
}

fn skyColor() -> vec3<f32> {
    let _e136 = climate;
    if (_e136 == 1i) {
        return vec3<f32>(0.91f, 0.646f, 0.494f);
    }
    let _e143 = climate;
    if (_e143 == 2i) {
        return vec3<f32>(1f, 0.733f, 0.376f);
    }
    let _e150 = climate;
    if (_e150 == 3i) {
        return vec3<f32>(0.902f, 0.576f, 0.251f);
    }
    let _e157 = climate;
    if (_e157 == 4i) {
        return vec3<f32>(0.573f, 0.671f, 0.843f);
    }
    let _e164 = climate;
    if (_e164 == 5i) {
        return vec3<f32>(0.565f, 0.71f, 0.835f);
    }
    return vec3<f32>(0.44f, 0.67f, 0.91f);
}

fn scaleH() -> f32 {
    let _e136 = climate;
    if (_e136 == 1i) {
        return 10800f;
    }
    let _e140 = climate;
    if (_e140 == 2i) {
        return 11900f;
    }
    let _e144 = climate;
    if (_e144 == 3i) {
        return 34300f;
    }
    let _e148 = climate;
    let _e151 = climate;
    if ((_e148 == 4i) || (_e151 == 5i)) {
        return 16200f;
    }
    return 8500f;
}

fn referenceHeight() -> f32 {
    var local_3: f32;
    var local_4: f32;

    let _e136 = climate;
    if (_e136 == 2i) {
        local_4 = 57500f;
    } else {
        let _e140 = climate;
        if (_e140 == 3i) {
            local_3 = 81000f;
        } else {
            local_3 = 0f;
        }
        let _e146 = local_3;
        local_4 = _e146;
    }
    let _e148 = local_4;
    return _e148;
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
    let _e140 = n_6;
    pole = _e140.y;
    let _e144 = pole;
    jet = (0.21f * cos((_e144 * 14f)));
    let _e151 = pole;
    band = (0.1f * cos((_e151 * 23f)));
    let _e157 = speed_1;
    let _e159 = jet;
    let _e161 = band;
    v_2 = (_e157 * ((0.69f + _e159) + _e161));
    let _e165 = weatherTime;
    let _e166 = v_2;
    let _e168 = radius;
    phase = ((_e165 * _e166) / max(_e168, 1f));
    let _e173 = weatherTime;
    let _e174 = speed_1;
    let _e176 = radius;
    travel = ((_e173 * _e174) / max(_e176, 1f));
    let _e181 = travel;
    if (abs(_e181) > 1f) {
        {
            let _e185 = travel;
            let _e188 = travel;
            relative = (sign(_e185) * (1f + (sin(((abs(_e188) - 1f) * 1.6f)) / 1.6f)));
            let _e201 = travel;
            let _e203 = relative;
            let _e204 = jet;
            let _e205 = band;
            phase = ((0.69f * _e201) + (_e203 * (_e204 + _e205)));
        }
    }
    let _e209 = n_6;
    let _e210 = phase;
    let _e211 = spinY(_e209, _e210);
    p_12 = _e211;
    let _e213 = p_12;
    let _e216 = geology;
    let _e221 = phase;
    let _e224 = phase;
    let _e229 = field((((_e213 * 4.2f) + vec3(_e216.x)) + (1.6f * vec3<f32>(sin(_e221), 0.3f, cos(_e224)))));
    shear = _e229;
    let _e231 = shear;
    angle = ((_e231 - 0.51f) * 0.18f);
    let _e237 = p_12;
    let _e238 = angle;
    let _e239 = spinY(_e237, _e238);
    let _e241 = angle;
    return (_e239 + vec3<f32>(0f, (_e241 * 0.32f), 0f));
}

fn cloudField(p_13: vec3<f32>) -> f32 {
    var p_14: vec3<f32>;
    var a_8: f32;
    var q: vec3<f32>;
    var b_1: f32;
    var f_1: f32;

    p_14 = p_13;
    let _e138 = p_14;
    let _e141 = geology;
    let _e145 = field(((_e138 * 5.2f) + vec3(_e141.x)));
    a_8 = _e145;
    let _e147 = p_14;
    let _e149 = geology;
    let _e156 = a_8;
    q = ((_e147 * (21f + (_e149.z * 3f))) + vec3((1.29f * _e156)));
    let _e161 = q;
    let _e162 = field(_e161);
    b_1 = _e162;
    let _e165 = a_8;
    let _e168 = b_1;
    let _e172 = p_14;
    let _e175 = b_1;
    let _e180 = field(((_e172 * 80f) + vec3((_e175 * 2f))));
    f_1 = (((0.48f * _e165) + (0.32f * _e168)) + (0.2f * _e180));
    let _e184 = detail;
    if _e184 {
        {
            let _e185 = f_1;
            let _e187 = p_14;
            let _e190 = b_1;
            let _e195 = field(((_e187 * 330f) + vec3((_e190 * 1.6f))));
            f_1 = (_e185 + (0.108f * (_e195 - 0.48f)));
            let _e200 = f_1;
            let _e202 = p_14;
            let _e205 = a_8;
            let _e208 = field(((_e202 * 1200f) + vec3(_e205)));
            f_1 = (_e200 + (0.073f * (_e208 - 0.49f)));
        }
    }
    let _e213 = f_1;
    return _e213;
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
    let _e140 = n_8;
    let _e141 = n_8;
    w = (_e140 * _e141);
    let _e144 = w;
    let _e145 = w;
    w = (_e144 * _e145);
    let _e147 = w;
    let _e149 = w;
    let _e151 = w;
    let _e154 = w;
    w = (_e147 / vec3(max(0.001f, ((_e149.x + _e151.y) + _e154.z))));
    let _e160 = p_16;
    let _e162 = textureSample(pv_basins_texture, pv_basins_sampler, _e160.yz);
    x_3 = _e162.xyz;
    let _e165 = p_16;
    let _e167 = textureSample(pv_basins_texture, pv_basins_sampler, _e165.zx);
    y = _e167.xyz;
    let _e170 = p_16;
    let _e172 = textureSample(pv_basins_texture, pv_basins_sampler, _e170.xy);
    z_1 = _e172.xyz;
    let _e176 = x_3;
    let _e180 = (_e176.xy - vec2(0.5f));
    let _e184 = w;
    let _e187 = y;
    let _e192 = y;
    let _e197 = w;
    let _e201 = z_1;
    let _e205 = (_e201.xy - vec2(0.5f));
    let _e210 = w;
    grad = (((vec3<f32>(0f, _e180.x, _e180.y) * _e184.x) + (vec3<f32>((_e187.y - 0.5f), 0f, (_e192.x - 0.5f)) * _e197.y)) + (vec3<f32>(_e205.x, _e205.y, 0f) * _e210.z));
    let _e215 = grad;
    let _e216 = n_8;
    let _e217 = n_8;
    let _e218 = grad;
    let _e221 = (_e215 - (_e216 * dot(_e217, _e218)));
    let _e222 = w;
    let _e223 = x_3;
    let _e225 = y;
    let _e227 = z_1;
    return vec4<f32>(_e221.x, _e221.y, _e221.z, dot(_e222, vec3<f32>(_e223.z, _e225.z, _e227.z)));
}

fn coastline(n_9: vec3<f32>) -> vec2<f32> {
    var n_10: vec3<f32>;
    var seed: f32;
    var a_9: f32;
    var b_2: f32;
    var h: f32;
    var warmth: f32;

    n_10 = n_9;
    let _e138 = geology;
    seed = _e138.x;
    let _e142 = n_10;
    let _e144 = seed;
    let _e149 = noise3_(((3.13f * _e142) + vec3<f32>(_e144, 0f, 0f)));
    a_9 = _e149;
    let _e152 = n_10;
    let _e156 = seed;
    let _e158 = a_9;
    let _e162 = noise3_(((7.21f * _e152.yzx) + vec3<f32>(0f, _e156, (1.86f * _e158))));
    b_2 = _e162;
    let _e165 = a_9;
    let _e168 = b_2;
    let _e173 = n_10;
    let _e177 = b_2;
    let _e180 = seed;
    let _e183 = noise3_(((18.9f * _e173.zxy) + vec3<f32>((2f * _e177), 0f, _e180)));
    let _e188 = n_10;
    let _e190 = seed;
    let _e193 = b_2;
    let _e197 = noise3_(((52f * _e188) + vec3<f32>(_e190, 0f, (4f * _e193))));
    let _e202 = n_10;
    let _e205 = seed;
    let _e210 = noise3_(((224f * _e202.xzy) + vec3<f32>(_e205, 0f, 0f)));
    h = (((((0.55f * _e165) + (0.257f * _e168)) + (0.125f * _e183)) + (0.053f * _e197)) + (0.015f * _e210));
    let _e215 = n_10;
    let _e217 = coastParams;
    let _e223 = n_10;
    warmth = ((0.74f * dot(_e215.xz, _e217.xy)) + (0.26f * (1f - abs(_e223.y))));
    let _e230 = h;
    let _e231 = coastParams;
    let _e234 = geology;
    let _e236 = warmth;
    let _e239 = b_2;
    return vec2<f32>((_e230 - _e231.z), ((_e234.z - _e236) + (0.31f * (_e239 - 0.5f))));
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

    p_18 = p_17;
    n_12 = n_11;
    view_1 = view;
    mu_1 = mu;
    lightFraction_1 = lightFraction;
    uv_7 = uv_6;
    distanceToGround_1 = distanceToGround;
    let _e159 = tint;
    texTint = pow(_e159, vec3(0.4545f));
    let _e164 = p_18;
    base = normalize(_e164);
    let _e167 = base;
    let _e172 = geology;
    q_1 = (_e167 + (vec3<f32>(3.17f, 6.45f, 17.1f) * _e172.x));
    let _e180 = cartography;
    if _e180 {
        let _e181 = uv_7;
        let _e182 = readMap(pv_albedo_texture, pv_albedo_sampler, _e181);
        local_5 = _e182;
    } else {
        local_5 = vec4(0f);
    }
    let _e186 = local_5;
    plate = _e186;
    let _e188 = q_1;
    let _e191 = field((_e188 * 4.71f));
    terrain = _e191;
    let _e193 = q_1;
    let _e196 = terrain;
    let _e201 = field(((_e193 * 39f) + vec3((_e196 * 2.3f))));
    rock = _e201;
    let _e203 = n_12;
    let _e204 = base;
    let _e210 = geology;
    let _e214 = grooves(_e203, ((_e204 * vec3<f32>(0.71f, 0.91f, 0.68f)) + vec3(_e210.x)));
    crater = _e214;
    let _e216 = detail;
    if _e216 {
        {
            let _e217 = n_12;
            let _e218 = base;
            let _e221 = geology;
            let _e225 = grooves(_e217, ((_e218 * 6.3f) + vec3(_e221.x)));
            small = _e225;
            let _e227 = crater;
            let _e229 = crater;
            let _e232 = small;
            let _e235 = (_e229.xyz + (0.52f * _e232.xyz));
            crater.x = _e235.x;
            crater.y = _e235.y;
            crater.z = _e235.z;
            let _e243 = crater;
            let _e246 = small;
            crater.w = (_e243.w + (0.35f * (_e246.w - 0.62f)));
        }
    }
    let _e253 = terrain;
    let _e258 = rock;
    let _e264 = crater;
    high = (((0.166f * (_e253 - 0.51f)) + (0.116f * (_e258 - 0.5f))) + (0.195f * (_e264.w - 0.63f)));
    let _e271 = geology;
    bright = _e271.y;
    let _e274 = texTint;
    let _e276 = high;
    unseen = (_e274 * (0.649f + (_e276 * 2.1f)));
    let _e282 = climate;
    if (_e282 == 4i) {
        let _e289 = high;
        unseen = (vec3<f32>(0.615f, 0.513f, 0.47f) + vec3((_e289 * 0.59f)));
    }
    let _e294 = climate;
    if (_e294 == 5i) {
        let _e301 = high;
        unseen = (vec3<f32>(0.51f, 0.523f, 0.464f) + vec3((_e301 * 0.77f)));
    }
    let _e306 = plate;
    let _e308 = bright;
    measured = (_e306.xyz * _e308);
    let _e311 = climate;
    if (_e311 == 0i) {
        let _e314 = measured;
        let _e315 = texTint;
        measured = (_e314 * mix(_e315, vec3(1f), vec3(0.66f)));
    }
    let _e322 = climate;
    if (_e322 == 1i) {
        let _e325 = measured;
        let _e330 = measured;
        measured = mix(_e325, (vec3<f32>(0.85f, 0.51f, 0.28f) * dot(_e330, vec3<f32>(0.72f, 0.49f, 0.2f))), vec3(0.23f));
    }
    let _e340 = climate;
    if (_e340 == 2i) {
        let _e343 = measured;
        measured = (_e343 * vec3<f32>(0.92f, 0.74f, 0.55f));
    }
    let _e349 = climate;
    if (_e349 == 3i) {
        let _e358 = plate;
        measured = (vec3<f32>(0.87f, 0.61f, 0.29f) * (0.13f + (0.74f * _e358.x)));
    }
    let _e363 = unseen;
    let _e364 = measured;
    let _e365 = plate;
    color = mix(_e363, _e364, vec3(_e365.w));
    let _e369 = crater;
    let _e373 = plate;
    slope = (_e369.xyz * mix(1.19f, 0.095f, _e373.w));
    let _e377 = geology;
    let _e381 = plate;
    if ((_e377.y > 1.3f) && (_e381.w < 0.5f)) {
        {
            let _e386 = q_1;
            let _e389 = terrain;
            let _e392 = field(((_e386 * 8f) + vec3(_e389)));
            fault = abs((_e392 - 0.53f));
            let _e397 = color;
            let _e404 = fault;
            color = (_e397 + ((vec3<f32>(0.119f, 0.132f, 0.151f) * smoothstep(0f, 0.012f, _e404)) - vec3(0.065f)));
        }
    }
    let _e411 = detail;
    if _e411 {
        {
            let _e412 = q_1;
            let _e415 = terrain;
            let _e418 = field(((_e412 * 452f) + vec3(_e415)));
            grit = _e418;
            let _e423 = distanceToGround_1;
            nearBlend = (1f - smoothstep(0.027f, 0.37f, _e423));
            let _e427 = color;
            let _e429 = grit;
            let _e433 = nearBlend;
            let _e436 = q_1;
            let _e439 = rock;
            let _e442 = field(((_e436 * 3900f) + vec3(_e439)));
            color = (_e427 + vec3(((0.075f * (_e429 - 0.5f)) + ((_e433 * 0.093f) * (_e442 - 0.5f)))));
            let _e449 = nearBlend;
            if (_e449 > 0.04f) {
                let _e452 = slope;
                let _e454 = n_12;
                let _e455 = base;
                let _e458 = geology;
                let _e462 = grooves(_e454, ((_e455 * 96f) + vec3(_e458.x)));
                let _e465 = nearBlend;
                slope = (_e452 + ((0.56f * _e462.xyz) * _e465));
            }
        }
    }
    let _e471 = geology;
    if (_e471.w > 0f) {
        lamp_2 = vec3<f32>(1f, 0.87f, 0.792f);
    }
    let _e479 = climate;
    if (_e479 == 7i) {
        {
            let _e482 = base;
            let _e483 = coastline(_e482);
            shore = _e483;
            let _e488 = shore;
            land = smoothstep(-0.002f, 0.003f, _e488.x);
            let _e495 = shore;
            freeze = smoothstep(-0.036f, 0.016f, _e495.y);
            let _e502 = coastParams;
            dry = (1f - smoothstep(0.373f, 0.555f, _e502.z));
            let _e515 = geology;
            let _e517 = sat(_e515.z);
            ocean = mix(vec3<f32>(0.012f, 0.053f, 0.122f), vec3<f32>(0.014f, 0.126f, 0.177f), vec3(_e517));
            let _e524 = shore;
            shelf = smoothstep(-0.046f, 0.003f, _e524.x);
            let _e528 = ocean;
            let _e533 = shelf;
            ocean = mix(_e528, vec3<f32>(0.071f, 0.475f, 0.526f), vec3((_e533 * 0.67f)));
            let _e547 = shore;
            let _e553 = terrain;
            let _e558 = sat(((0.22f + (_e547.x * 2.7f)) + (0.61f * (_e553 - 0.46f))));
            plains = mix(vec3<f32>(0.112f, 0.166f, 0.136f), vec3<f32>(0.491f, 0.391f, 0.283f), vec3(_e558));
            let _e562 = plains;
            let _e568 = rock;
            let _e574 = dry;
            plains = mix(_e562, (vec3<f32>(0.67f, 0.415f, 0.213f) + vec3((0.24f * (_e568 - 0.5f)))), vec3((_e574 * 0.85f)));
            let _e579 = plains;
            let _e584 = rock;
            let _e589 = crater;
            plains = (_e579 + ((vec3<f32>(0.202f, 0.142f, 0.089f) * (_e584 - 0.54f)) + vec3((0.095f * (_e589.w - 0.58f)))));
            let _e601 = plains;
            let _e604 = shore;
            plains = mix(vec3<f32>(0.725f, 0.618f, 0.453f), _e601, vec3(smoothstep(0f, 0.012f, _e604.x)));
            let _e613 = high;
            let _e617 = rock;
            ice = ((vec3<f32>(0.773f, 0.864f, 0.921f) + vec3(_e613)) + vec3((0.235f * (_e617 - 0.47f))));
            let _e628 = ice;
            let _e632 = shore;
            ice = mix(vec3<f32>(0.301f, 0.537f, 0.622f), _e628, vec3(smoothstep(-0.022f, 0.032f, _e632.y)));
            let _e637 = ocean;
            let _e638 = plains;
            let _e639 = land;
            let _e642 = ice;
            let _e643 = freeze;
            color = mix(mix(_e637, _e638, vec3(_e639)), _e642, vec3(_e643));
            let _e646 = slope;
            let _e648 = land;
            let _e649 = freeze;
            slope = (_e646 * (0.25f * max(_e648, _e649)));
            let _e653 = light;
            let _e654 = view_1;
            h_1 = normalize((_e653 + _e654));
            let _e659 = land;
            let _e662 = freeze;
            let _e666 = n_12;
            let _e667 = h_1;
            glint = ((((1f - _e659) * (1f - _e662)) * pow(max(0f, dot(_e666, _e667)), 175f)) * vec3<f32>(0.79f, 0.65f, 0.41f));
        }
    }
    let _e678 = climate;
    if (_e678 == 6i) {
        {
            let _e682 = terrain;
            let _e685 = rock;
            let _e690 = mu_1;
            sea = (((0.68f * _e682) + (0.32f * _e685)) - (0.19f * max(0f, _e690)));
            let _e696 = q_1;
            let _e700 = terrain;
            let _e704 = field(((_e696 * 14f) + vec3((1.8f * _e700))));
            let _e707 = q_1;
            let _e710 = rock;
            let _e713 = field(((_e707 * 52f) + vec3(_e710)));
            fissure = ((0.55f * _e704) + (0.45f * _e713));
            let _e720 = fissure;
            lines = (1f - smoothstep(0.001f, 0.018f, abs((_e720 - 0.48f))));
            let _e730 = sea;
            let _e734 = lines;
            let _e737 = sat(((1f - smoothstep(0.198f, 0.482f, _e730)) + (0.29f * _e734)));
            lava = _e737;
            let _e747 = lava;
            hot = mix(vec3<f32>(0.74f, 0.055f, 0.003f), vec3<f32>(1.23f, 0.76f, 0.176f), vec3(pow(_e747, 2.4f)));
            let _e753 = hot;
            let _e754 = lava;
            let _e761 = mu_1;
            emission = ((_e753 * _e754) * (0.42f + (0.76f * smoothstep(-0.32f, 0.68f, _e761))));
            let _e770 = high;
            color = (vec3<f32>(0.165f, 0.102f, 0.069f) + vec3((_e770 * 0.65f)));
            let _e775 = slope;
            slope = (_e775 * 0.43f);
        }
    }
    let _e778 = n_12;
    let _e779 = slope;
    normal = normalize((_e778 - _e779));
    let _e784 = normal;
    let _e785 = light;
    shade = max(0f, dot(_e784, _e785));
    let _e792 = mu_1;
    absorb = smoothstep(-0.067f, 0.095f, _e792);
    let _e796 = n_12;
    let _e797 = view_1;
    visible_1 = max(0.04f, dot(_e796, _e797));
    let _e802 = shade;
    let _e806 = shade;
    let _e809 = visible_1;
    let _e810 = shade;
    moonlight = ((0.61f * sqrt(_e802)) + ((0.46f * _e806) / max(0.19f, (_e809 + _e810))));
    let _e818 = absorb;
    let _e820 = moonlight;
    let _e822 = lightFraction_1;
    contrast = (0.045f + (((0.955f * _e818) * _e820) * _e822));
    let _e828 = color;
    let _e830 = lamp_2;
    let _e831 = contrast;
    lit = (max(vec3(0f), _e828) * ((_e830 * _e831) + vec3<f32>(0.008f, 0.015f, 0.029f)));
    let _e840 = lit;
    let _e841 = emission;
    let _e843 = glint;
    let _e844 = lightFraction_1;
    let _e847 = artificial;
    let _e850 = color;
    return (((_e840 + _e841) + (_e843 * _e844)) + ((_e847 * 0.042f) * _e850));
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
    let _e150 = scaleH();
    h_2 = _e150;
    let _e152 = referenceHeight();
    ref_ = _e152;
    let _e154 = skyColor();
    gold = _e154;
    let _e159 = mu_3;
    let _e161 = lightFraction_3;
    day = (smoothstep(-0.19f, 0.25f, _e159) * _e161);
    let _e164 = rd_1;
    let _e165 = n_14;
    let _e168 = sat(-(dot(_e164, _e165)));
    facing = _e168;
    let _e172 = facing;
    path = (1f / max(0.038f, _e172));
    let _e176 = climate;
    let _e179 = climate;
    if ((_e176 == 4i) || (_e179 == 5i)) {
        local_8 = 0.0049f;
    } else {
        let _e184 = climate;
        if (_e184 == 1i) {
            local_7 = 0.058f;
        } else {
            let _e188 = climate;
            if (_e188 == 7i) {
                local_6 = 0.121f;
            } else {
                local_6 = 0.855f;
            }
            let _e194 = local_6;
            local_7 = _e194;
        }
        let _e196 = local_7;
        local_8 = _e196;
    }
    let _e198 = local_8;
    scale_4 = _e198;
    let _e201 = scale_4;
    let _e203 = path;
    let _e205 = distanceToGround_3;
    let _e206 = radius;
    let _e208 = h_2;
    let _e209 = path;
    let _e214 = sat(((_e205 * _e206) / ((_e208 * _e209) + 0.1f)));
    opacity = (1f - exp(((-(_e201) * _e203) * _e214)));
    let _e219 = gold;
    let _e224 = climate;
    if (_e224 == 3i) {
        local_10 = 0.36f;
    } else {
        let _e228 = climate;
        if (_e228 == 7i) {
            local_9 = 0.27f;
        } else {
            local_9 = 0.08f;
        }
        let _e234 = local_9;
        local_10 = _e234;
    }
    let _e236 = local_10;
    rim = mix(_e219, vec3<f32>(0.69f, 0.759f, 0.92f), vec3(_e236));
    let _e240 = rim;
    let _e244 = mu_3;
    let _e251 = day;
    lightColor = (_e240 * ((0.053f + (0.922f * pow(max(0f, _e244), 0.46f))) + (0.085f * _e251)));
    let _e256 = p_20;
    let _e257 = n_14;
    let _e258 = rd_1;
    let _e260 = mu_3;
    let _e261 = lightFraction_3;
    let _e262 = uv_9;
    let _e263 = distanceToGround_3;
    let _e264 = groundColor(_e256, _e257, -(_e258), _e260, _e261, _e262, _e263);
    let _e265 = lightColor;
    let _e266 = opacity;
    return mix(_e264, _e265, vec3(_e266));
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
    let _e144 = weatherTime;
    phase_1 = fract((_e144 / 36000f));
    let _e149 = point_3;
    n_15 = normalize(_e149);
    let _e152 = climate;
    if (_e152 == 2i) {
        local_13 = -102f;
    } else {
        let _e157 = climate;
        if (_e157 == 3i) {
            local_12 = 87f;
        } else {
            let _e161 = climate;
            if (_e161 == 1i) {
                local_11 = 34f;
            } else {
                local_11 = 44f;
            }
            let _e167 = local_11;
            local_12 = _e167;
        }
        let _e169 = local_12;
        local_13 = _e169;
    }
    let _e171 = local_13;
    speed_2 = _e171;
    let _e173 = n_15;
    let _e174 = speed_2;
    let _e175 = tradewinds(_e173, _e174);
    drift = _e175;
    let _e177 = drift;
    let _e178 = cloudField(_e177);
    layer = _e178;
    let _e187 = climate;
    if (_e187 == 2i) {
        {
            let _e190 = drift;
            let _e192 = uvmap(normalize(_e190));
            let _e193 = readMap(pv_venusClouds_texture, pv_venusClouds_sampler, _e192);
            plate_1 = _e193.xyz;
            let _e196 = plate_1;
            luminance = (((_e196.y - 0.68f) * 1.27f) + 0.79f);
            let _e205 = plate_1;
            let _e210 = luminance;
            let _e216 = layer;
            col = (mix(_e205, (vec3<f32>(1f, 0.876f, 0.65f) * _e210), vec3(0.63f)) + vec3((0.28f * (_e216 - 0.51f))));
            alpha = 0.995f;
        }
    } else {
        let _e223 = climate;
        if (_e223 == 3i) {
            {
                let _e226 = n_15;
                latitude = abs(_e226.y);
                let _e230 = n_15;
                let _e232 = tradewinds(_e230, 36f);
                let _e235 = cloudField((_e232 * 1.6f));
                veil = _e235;
                let _e246 = layer;
                let _e249 = latitude;
                col = mix(vec3<f32>(0.92f, 0.552f, 0.207f), vec3<f32>(0.984f, 0.773f, 0.404f), vec3(((0.58f * _e246) + (0.26f * _e249))));
                let _e254 = col;
                let _e256 = veil;
                let _e261 = n_15;
                let _e265 = layer;
                col = (_e254 + vec3(((0.158f * (_e256 - 0.48f)) + (0.018f * cos(((_e261.y * 24f) + _e265))))));
                let _e272 = col;
                let _e279 = latitude;
                col = mix(_e272, vec3<f32>(0.5f, 0.616f, 0.715f), vec3((smoothstep(0.72f, 1f, _e279) * 0.49f)));
                let _e287 = layer;
                alpha = (0.85f + (0.14f * _e287));
            }
        } else {
            let _e290 = climate;
            if (_e290 == 1i) {
                {
                    let _e293 = n_15;
                    jet_1 = pow(abs(_e293.y), 3f);
                    let _e302 = layer;
                    let _e304 = jet_1;
                    alpha = (0.4f * smoothstep(0.525f, 0.688f, (_e302 + (0.072f * _e304))));
                    let _e311 = n_15;
                    let _e316 = tradewinds((_e311 * 1.11f), -16f);
                    let _e317 = cloudField(_e316);
                    dust = smoothstep(0.58f, 0.725f, _e317);
                    let _e320 = col;
                    let _e325 = dust;
                    col = mix(_e320, vec3<f32>(0.887f, 0.578f, 0.311f), vec3(_e325));
                    let _e328 = alpha;
                    let _e329 = dust;
                    alpha = (_e328 + (_e329 * 0.19f));
                }
            } else {
                {
                    let _e333 = n_15;
                    let _e337 = tradewinds((_e333 * 1.34f), 92f);
                    let _e338 = cloudField(_e337);
                    cirrus = _e338;
                    let _e340 = coastParams;
                    let _e344 = mu_5;
                    veil_1 = (_e340.w + (0.064f * pow(max(0f, _e344), 7f)));
                    let _e354 = layer;
                    let _e355 = veil_1;
                    let _e362 = cirrus;
                    let _e363 = veil_1;
                    let _e368 = sat(((0.97f * smoothstep(0.468f, 0.648f, (_e354 + _e355))) + (0.36f * smoothstep(0.56f, 0.672f, (_e362 + _e363)))));
                    alpha = _e368;
                    let _e379 = layer;
                    col = mix(vec3<f32>(0.69f, 0.684f, 0.699f), vec3<f32>(0.994f, 0.958f, 0.943f), vec3(smoothstep(0.41f, 0.72f, _e379)));
                }
            }
        }
    }
    let _e386 = mu_5;
    day_1 = smoothstep(-0.122f, 0.125f, _e386);
    let _e389 = col;
    let _e391 = sun_1;
    let _e392 = day_1;
    let _e396 = mu_5;
    let _e397 = sat(_e396);
    radiance = (_e389 * (0.028f + ((_e391 * _e392) * (0.248f + (0.77f * sqrt(_e397))))));
    let _e405 = radiance;
    let _e413 = mu_5;
    let _e418 = sun_1;
    radiance = (_e405 + ((vec3<f32>(0.31f, 0.095f, 0.044f) * (1f - smoothstep(0.01f, 0.162f, abs(_e413)))) * _e418));
    let _e421 = radiance;
    let _e422 = alpha;
    let _e423 = thickness_1;
    return vec4<f32>(_e421.x, _e421.y, _e421.z, (_e422 * _e423));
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
    let _e144 = size_2;
    if (_e144.x <= 0f) {
        return 0f;
    }
    let _e149 = source_1;
    let _e150 = eye;
    let _e151 = size_2;
    toStar = (_e149 - (_e150 * _e151.y));
    let _e156 = rd_3;
    let _e157 = toStar;
    if (dot(_e156, _e157) <= 0f) {
        return 0f;
    }
    let _e162 = size_2;
    let _e166 = pixel_1;
    edge = max((_e162.x * 0.042f), (_e166 * 0.77f));
    let _e173 = size_2;
    let _e175 = edge;
    let _e180 = size_2;
    let _e182 = edge;
    let _e184 = rd_3;
    let _e185 = toStar;
    return (1f - smoothstep(max(0f, (_e173.x - (_e175 * 0.4f))), (_e180.x + _e182), length(cross(_e184, _e185))));
}

fn pv_main() {
    var ray_5: vec3<f32>;
    var rd_4: vec3<f32>;
    var n_16: vec3<f32>;
    var eclipse: f32;
    var col_1: vec3<f32>;

    let _e136 = vRay_1;
    ray_5 = normalize(_e136);
    let _e139 = ray_5;
    clipStars(_e139);
    let _e140 = ray_5;
    let _e141 = modelSpace(_e140);
    rd_4 = _e141;
    let _e143 = vNormal_1;
    n_16 = normalize(_e143);
    let _e146 = vLocal_1;
    let _e147 = illumination(_e146);
    eclipse = _e147;
    let _e149 = vLocal_1;
    let _e150 = n_16;
    let _e151 = rd_4;
    let _e153 = n_16;
    let _e154 = light;
    let _e156 = eclipse;
    let _e157 = vLocal_1;
    let _e159 = uvmap(normalize(_e157));
    let _e160 = vLocal_1;
    let _e161 = eye;
    let _e164 = groundColor(_e149, _e150, -(_e151), dot(_e153, _e154), _e156, _e159, length((_e160 - _e161)));
    col_1 = _e164;
    let _e166 = col_1;
    let _e167 = exposure;
    let _e173 = clamp((_e166 * _e167), vec3(0f), vec3(1f));
    pv_fragColor = vec4<f32>(_e173.x, _e173.y, _e173.z, 1f);
    return;
}

fn main_1() {
    let _e136 = pv_uniforms;
    axisX = _e136.pv_axisX;
    let _e138 = pv_uniforms;
    axisY = _e138.pv_axisY;
    let _e140 = pv_uniforms;
    axisZ = _e140.pv_axisZ;
    let _e142 = pv_uniforms;
    eye = _e142.pv_eye;
    let _e144 = pv_uniforms;
    foregroundA = _e144.pv_foregroundA;
    let _e146 = pv_uniforms;
    foregroundB = _e146.pv_foregroundB;
    let _e148 = pv_uniforms;
    tileOrigin = _e148.pv_tileOrigin;
    let _e150 = pv_uniforms;
    tileWeight = _e150.pv_tileWeight;
    let _e152 = pv_uniforms;
    tileBody = _e152.pv_tileBody;
    let _e154 = pv_uniforms;
    moment = _e154.pv_moment;
    let _e156 = pv_uniforms;
    light = _e156.pv_light;
    let _e158 = pv_uniforms;
    tint = _e158.pv_tint;
    let _e160 = pv_uniforms;
    time = _e160.pv_time;
    let _e162 = pv_uniforms;
    simTime = _e162.pv_simTime;
    let _e164 = pv_uniforms;
    radius = _e164.pv_radius;
    let _e166 = pv_uniforms;
    flatten = _e166.pv_flatten;
    let _e168 = pv_uniforms;
    c_1 = _e168.pv_c;
    let _e170 = pv_uniforms;
    altitude = _e170.pv_altitude;
    let _e172 = pv_uniforms;
    shadowCount = _e172.pv_shadowCount;
    let _e174 = pv_uniforms;
    shadowSource = _e174.pv_shadowSource;
    let _e176 = pv_uniforms;
    shadowSun = _e176.pv_shadowSun;
    let _e178 = pv_uniforms;
    shadowPartner = _e178.pv_shadowPartner;
    let _e185 = pv_uniforms.pv_casters[0];
    casters[0i] = _e185;
    let _e191 = pv_uniforms.pv_casters[1];
    casters[1i] = _e191;
    let _e197 = pv_uniforms.pv_casters[2];
    casters[2i] = _e197;
    let _e203 = pv_uniforms.pv_casters[3];
    casters[3i] = _e203;
    let _e209 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e209;
    let _e215 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e215;
    let _e221 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e221;
    let _e227 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e227;
    let _e228 = pv_uniforms;
    exposure = _e228.pv_exposure;
    let _e230 = pv_uniforms;
    pressure = _e230.pv_pressure;
    let _e232 = pv_uniforms;
    artificial = _e232.pv_artificial;
    let _e234 = pv_uniforms;
    detail = (_e234.pv_detail != 0u);
    let _e238 = pv_uniforms;
    geology = _e238.pv_geology;
    let _e240 = pv_uniforms;
    coastParams = _e240.pv_coastParams;
    let _e242 = pv_uniforms;
    climate = _e242.pv_climate;
    let _e244 = pv_uniforms;
    cartography = (_e244.pv_cartography != 0u);
    let _e248 = pv_uniforms;
    weatherTime = _e248.pv_weatherTime;
    let _e250 = pv_uniforms;
    airTop = _e250.pv_airTop;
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
    let _e204 = pv_fragColor;
    return FragmentOutput(_e204);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`axisX`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`uRight`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:128,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:160,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:172,stride:4,columns:1,rows:1,kind:`int`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:176,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:252,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:256,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:260,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:264,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:288,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:320,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:400,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:464,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:468,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:472,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:476,stride:4,columns:1,rows:1,kind:`bool`},{name:`geology`,type:`vec4`,count:1,array:!1,offset:480,stride:16,columns:1,rows:4,kind:`float`},{name:`coastParams`,type:`vec4`,count:1,array:!1,offset:496,stride:16,columns:1,rows:4,kind:`float`},{name:`climate`,type:`int`,count:1,array:!1,offset:512,stride:4,columns:1,rows:1,kind:`int`},{name:`cartography`,type:`bool`,count:1,array:!1,offset:516,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:520,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:524,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:528,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};