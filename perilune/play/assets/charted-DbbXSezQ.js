var e={label:`charted`,vertex:`struct PeriluneUniforms {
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
    pv_geology: vec4<f32>,
    pv_coastParams: vec4<f32>,
    pv_climate: i32,
    pv_cartography: u32,
    pv_weatherTime: f32,
    pv_airTop: f32,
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
    pv_detail: u32,
    pv_geology: vec4<f32>,
    pv_coastParams: vec4<f32>,
    pv_climate: i32,
    pv_cartography: u32,
    pv_weatherTime: f32,
    pv_airTop: f32,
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
    let _e138 = value_1;
    let _e139 = dpdy(_e138);
    return -(_e139);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e138 = value_3;
    let _e139 = dpdy(_e138);
    return -(_e139);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e138 = value_5;
    let _e139 = dpdy(_e138);
    return -(_e139);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e138 = value_7;
    let _e139 = dpdy(_e138);
    return -(_e139);
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e140 = lamp_1;
    let _e144 = ray_1;
    let _e145 = lamp_1;
    let _e151 = ray_1;
    let _e152 = lamp_1;
    let _e156 = lamp_1;
    return (((_e140.w > 0f) && (dot(_e144, _e145.xyz) > 0f)) && (length(cross(_e151, _e152.xyz)) < _e156.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e138 = ray_3;
    let _e139 = foregroundA;
    let _e140 = eclipsed(_e138, _e139);
    let _e141 = ray_3;
    let _e142 = foregroundB;
    let _e143 = eclipsed(_e141, _e142);
    if (_e140 || _e143) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e141 = a_1;
    return clamp(_e141, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e141 = a_3;
    let _e142 = a_3;
    return (_e141 * _e142);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e141 = x_1;
    x_1 = clamp(_e141, -1f, 1f);
    let _e146 = x_1;
    let _e148 = x_1;
    let _e151 = x_1;
    let _e152 = x_1;
    return (acos(_e146) - (_e148 * sqrt(max(0f, (1f - (_e151 * _e152))))));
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
    let _e145 = d_1;
    let _e146 = r_1;
    let _e147 = s_1;
    if (_e145 >= (_e146 + _e147)) {
        return 1f;
    }
    let _e151 = d_1;
    let _e152 = r_1;
    let _e153 = s_1;
    if (_e151 <= abs((_e152 - _e153))) {
        let _e157 = r_1;
        let _e158 = s_1;
        if (_e157 >= _e158) {
            local = 0f;
        } else {
            let _e162 = r_1;
            let _e163 = s_1;
            let _e165 = sq((_e162 / _e163));
            local = (1f - _e165);
        }
        let _e168 = local;
        return _e168;
    }
    let _e169 = d_1;
    let _e170 = d_1;
    let _e172 = r_1;
    let _e173 = s_1;
    let _e175 = r_1;
    let _e176 = s_1;
    let _e181 = d_1;
    x_2 = (((_e169 * _e170) + ((_e172 - _e173) * (_e175 + _e176))) / (2f * _e181));
    let _e186 = x_2;
    let _e187 = r_1;
    let _e189 = capArea((_e186 / _e187));
    let _e190 = r_1;
    let _e191 = s_1;
    let _e193 = sq((_e190 / _e191));
    let _e195 = d_1;
    let _e196 = x_2;
    let _e198 = s_1;
    let _e200 = capArea(((_e195 - _e196) / _e198));
    let _e204 = sat((1f - (((_e189 * _e193) + _e200) / PI)));
    return _e204;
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
    let _e141 = shadowCount;
    if (_e141 == 0i) {
        return 1f;
    }
    loop {
        let _e151 = i;
        if !((_e151 < 4i)) {
            break;
        }
        {
            let _e158 = i;
            let _e159 = shadowCount;
            if (_e158 >= _e159) {
                break;
            }
            let _e161 = i;
            let _e163 = shadowStretch[_e161];
            companion = (_e163.w > 0f);
            let _e168 = companion;
            if _e168 {
                let _e169 = shadowSource;
                local_1 = _e169.zw;
            } else {
                let _e171 = shadowSource;
                local_1 = _e171.xy;
            }
            let _e174 = local_1;
            size = _e174;
            let _e176 = companion;
            if _e176 {
                let _e177 = shadowPartner;
                local_2 = _e177;
            } else {
                let _e178 = shadowSun;
                local_2 = _e178.xyz;
            }
            let _e181 = local_2;
            let _e182 = size;
            let _e184 = point_1;
            ray_4 = (_e181 - (_e182.y * _e184));
            let _e188 = size;
            let _e190 = ray_4;
            let _e191 = ray_4;
            width = (_e188.x * inverseSqrt(dot(_e190, _e191)));
            let _e196 = i;
            let _e198 = casters[_e196];
            let _e200 = point_1;
            offset = (_e198.xyz - _e200);
            let _e203 = i;
            let _e205 = shadowStretch[_e203];
            stretch = _e205.xyz;
            let _e208 = offset;
            let _e209 = stretch;
            let _e210 = stretch;
            let _e211 = offset;
            offset = (_e208 + (_e209 * dot(_e210, _e211)));
            let _e215 = ray_4;
            let _e216 = stretch;
            let _e217 = stretch;
            let _e218 = ray_4;
            ray_4 = normalize((_e215 + (_e216 * dot(_e217, _e218))));
            let _e223 = offset;
            let _e224 = ray_4;
            z = dot(_e223, _e224);
            let _e227 = z;
            if (_e227 > 0f) {
                {
                    let _e230 = offset;
                    let _e231 = z;
                    let _e232 = ray_4;
                    let _e236 = i;
                    let _e238 = casters[_e236];
                    let _e241 = z;
                    let _e242 = width;
                    let _e245 = transmitted(length((_e230 - (_e231 * _e232))), _e238.w, max(0.0000001f, (_e241 * _e242)));
                    disk = _e245;
                    let _e247 = companion;
                    if _e247 {
                        let _e248 = secondary;
                        let _e249 = disk;
                        secondary = min(_e248, _e249);
                    } else {
                        let _e251 = visible;
                        let _e252 = disk;
                        visible = min(_e251, _e252);
                    }
                }
            }
        }
        continuing {
            let _e155 = i;
            i = (_e155 + 1i);
        }
    }
    let _e254 = visible;
    let _e255 = secondary;
    let _e256 = shadowSun;
    return mix(_e254, _e255, _e256.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e141 = p_1;
    p3_ = fract((vec3<f32>(_e141.xyx) * 0.1031f));
    let _e148 = p3_;
    let _e149 = p3_;
    let _e150 = p3_;
    p3_ = (_e148 + vec3(dot(_e149, (_e150.yzx + vec3(33.33f)))));
    let _e158 = p3_;
    let _e160 = p3_;
    let _e163 = p3_;
    return fract(((_e158.x + _e160.y) * _e163.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e141 = n_1;
    let _e143 = n_1;
    let _e151 = n_1;
    return vec2<f32>(((atan2(_e141.z, _e143.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e151.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e141 = v_1;
    let _e142 = axisX;
    let _e144 = v_1;
    let _e145 = axisY;
    let _e147 = v_1;
    let _e148 = axisZ;
    return vec3<f32>(dot(_e141, _e142), dot(_e144, _e145), dot(_e147, _e148));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e141 = uv_1;
    let _e143 = uv_1;
    return vec2<f32>(_e141.x, clamp(_e143.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e143 = uv_3;
    let _e144 = dpdx(_e143);
    a_4 = _e144;
    let _e146 = uv_3;
    let _e147 = pv_dFdy_1(_e146);
    b = _e147;
    let _e149 = a_4;
    if (abs(_e149.x) > 0.5f) {
        let _e155 = a_4;
        let _e157 = a_4;
        a_4.x = (_e155.x - sign(_e157.x));
    }
    let _e161 = b;
    if (abs(_e161.x) > 0.5f) {
        let _e167 = b;
        let _e169 = b;
        b.x = (_e167.x - sign(_e169.x));
    }
    let _e173 = uv_3;
    let _e174 = coord(_e173);
    let _e175 = a_4;
    let _e176 = b;
    let _e177 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e174, _e175, _e176);
    return _e177;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e145 = uv_5;
    let _e146 = readMap(pv_map_texture_1, pv_map_sampler_1, _e145);
    return _e146;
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
    let _e143 = p_3;
    let _e147 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e143 / vec2(256f)));
    return _e147.x;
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
    let _e154 = scale_3;
    let _e155 = gradient_5;
    let _e156 = noisePixels(_e154, _e155);
    pixels_2 = _e156;
    let _e159 = p_5;
    let _e160 = pixels_2;
    let _e161 = noise(_e159, _e160);
    n_2 = (0.5f * _e161);
    let _e164 = r_2;
    let _e165 = p_5;
    p_5 = (_e164 * _e165);
    let _e167 = pixels_2;
    pixels_2 = (_e167 * 2.09f);
    let _e170 = n_2;
    let _e172 = p_5;
    let _e173 = pixels_2;
    let _e174 = noise(_e172, _e173);
    n_2 = (_e170 + (0.25f * _e174));
    let _e177 = r_2;
    let _e178 = p_5;
    p_5 = (_e177 * _e178);
    let _e180 = pixels_2;
    pixels_2 = (_e180 * 2.09f);
    let _e183 = n_2;
    let _e185 = p_5;
    let _e186 = pixels_2;
    let _e187 = noise(_e185, _e186);
    n_2 = (_e183 + (0.14f * _e187));
    let _e190 = r_2;
    let _e191 = p_5;
    p_5 = (_e190 * _e191);
    let _e193 = pixels_2;
    pixels_2 = (_e193 * 2.09f);
    let _e196 = n_2;
    let _e198 = p_5;
    let _e199 = pixels_2;
    let _e200 = noise(_e198, _e199);
    n_2 = (_e196 + (0.075f * _e200));
    let _e203 = n_2;
    let _e205 = r_2;
    let _e206 = p_5;
    let _e208 = pixels_2;
    let _e211 = noise((_e205 * _e206), (_e208 * 2.09f));
    return (_e203 + (0.035f * _e211));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e141 = p_7;
    let _e149 = fbm(_e141, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e149;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e141 = p_9;
    f = fract(_e141);
    let _e144 = p_9;
    i_1 = floor(_e144);
    let _e147 = f;
    let _e148 = f;
    let _e152 = f;
    f = ((_e147 * _e148) * (vec3(3f) - (2f * _e152)));
    let _e157 = i_1;
    let _e159 = f;
    let _e165 = i_1;
    a_5 = ((_e157.xy + _e159.xy) + (vec2<f32>(37f, 17f) * _e165.z));
    let _e170 = a_5;
    let _e178 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e170 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e180 = a_5;
    let _e189 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e180 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e191 = f;
    return mix(_e178.x, _e189.x, _e191.z);
}

fn field(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var value_8: f32;

    p_11 = p_10;
    let _e143 = p_11;
    let _e144 = noise3_(_e143);
    value_8 = (0.52f * _e144);
    let _e147 = p_11;
    p_11 = ((turn * _e147) * 2.08f);
    let _e151 = value_8;
    let _e153 = p_11;
    let _e154 = noise3_(_e153);
    value_8 = (_e151 + (0.26f * _e154));
    let _e157 = p_11;
    p_11 = ((turn * _e157) * 2.07f);
    let _e161 = value_8;
    let _e163 = p_11;
    let _e164 = noise3_(_e163);
    value_8 = (_e161 + (0.132f * _e164));
    let _e167 = p_11;
    p_11 = ((turn * _e167) * 2.11f);
    let _e171 = value_8;
    let _e173 = p_11;
    let _e174 = noise3_(_e173);
    value_8 = (_e171 + (0.066f * _e174));
    let _e177 = detail;
    if _e177 {
        let _e178 = value_8;
        let _e180 = p_11;
        let _e184 = noise3_(((turn * _e180) * 2.02f));
        value_8 = (_e178 + (0.035f * _e184));
    }
    let _e187 = value_8;
    return _e187;
}

fn spinY(n_3: vec3<f32>, a_6: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    n_4 = n_3;
    a_7 = a_6;
    let _e144 = a_7;
    c = cos(_e144);
    let _e147 = a_7;
    s_2 = sin(_e147);
    let _e150 = c;
    let _e151 = n_4;
    let _e154 = s_2;
    let _e155 = n_4;
    let _e159 = n_4;
    let _e161 = s_2;
    let _e162 = n_4;
    let _e165 = c;
    let _e166 = n_4;
    return vec3<f32>(((_e150 * _e151.x) - (_e154 * _e155.z)), _e159.y, ((_e161 * _e162.x) + (_e165 * _e166.z)));
}

fn skyColor() -> vec3<f32> {
    let _e140 = climate;
    if (_e140 == 1i) {
        return vec3<f32>(0.91f, 0.646f, 0.494f);
    }
    let _e147 = climate;
    if (_e147 == 2i) {
        return vec3<f32>(1f, 0.733f, 0.376f);
    }
    let _e154 = climate;
    if (_e154 == 3i) {
        return vec3<f32>(0.902f, 0.576f, 0.251f);
    }
    let _e161 = climate;
    if (_e161 == 4i) {
        return vec3<f32>(0.573f, 0.671f, 0.843f);
    }
    let _e168 = climate;
    if (_e168 == 5i) {
        return vec3<f32>(0.565f, 0.71f, 0.835f);
    }
    return vec3<f32>(0.44f, 0.67f, 0.91f);
}

fn scaleH() -> f32 {
    let _e140 = climate;
    if (_e140 == 1i) {
        return 10800f;
    }
    let _e144 = climate;
    if (_e144 == 2i) {
        return 11900f;
    }
    let _e148 = climate;
    if (_e148 == 3i) {
        return 34300f;
    }
    let _e152 = climate;
    let _e155 = climate;
    if ((_e152 == 4i) || (_e155 == 5i)) {
        return 16200f;
    }
    return 8500f;
}

fn referenceHeight() -> f32 {
    var local_3: f32;
    var local_4: f32;

    let _e140 = climate;
    if (_e140 == 2i) {
        local_4 = 57500f;
    } else {
        let _e144 = climate;
        if (_e144 == 3i) {
            local_3 = 81000f;
        } else {
            local_3 = 0f;
        }
        let _e150 = local_3;
        local_4 = _e150;
    }
    let _e152 = local_4;
    return _e152;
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
    let _e144 = n_6;
    pole = _e144.y;
    let _e148 = pole;
    jet = (0.21f * cos((_e148 * 14f)));
    let _e155 = pole;
    band = (0.1f * cos((_e155 * 23f)));
    let _e161 = speed_1;
    let _e163 = jet;
    let _e165 = band;
    v_2 = (_e161 * ((0.69f + _e163) + _e165));
    let _e169 = weatherTime;
    let _e170 = v_2;
    let _e172 = radius;
    phase = ((_e169 * _e170) / max(_e172, 1f));
    let _e177 = weatherTime;
    let _e178 = speed_1;
    let _e180 = radius;
    travel = ((_e177 * _e178) / max(_e180, 1f));
    let _e185 = travel;
    if (abs(_e185) > 1f) {
        {
            let _e189 = travel;
            let _e192 = travel;
            relative = (sign(_e189) * (1f + (sin(((abs(_e192) - 1f) * 1.6f)) / 1.6f)));
            let _e205 = travel;
            let _e207 = relative;
            let _e208 = jet;
            let _e209 = band;
            phase = ((0.69f * _e205) + (_e207 * (_e208 + _e209)));
        }
    }
    let _e213 = n_6;
    let _e214 = phase;
    let _e215 = spinY(_e213, _e214);
    p_12 = _e215;
    let _e217 = p_12;
    let _e220 = geology;
    let _e225 = phase;
    let _e228 = phase;
    let _e233 = field((((_e217 * 4.2f) + vec3(_e220.x)) + (1.6f * vec3<f32>(sin(_e225), 0.3f, cos(_e228)))));
    shear = _e233;
    let _e235 = shear;
    angle = ((_e235 - 0.51f) * 0.18f);
    let _e241 = p_12;
    let _e242 = angle;
    let _e243 = spinY(_e241, _e242);
    let _e245 = angle;
    return (_e243 + vec3<f32>(0f, (_e245 * 0.32f), 0f));
}

fn cloudField(p_13: vec3<f32>) -> f32 {
    var p_14: vec3<f32>;
    var a_8: f32;
    var q: vec3<f32>;
    var b_1: f32;
    var f_1: f32;

    p_14 = p_13;
    let _e142 = p_14;
    let _e145 = geology;
    let _e149 = field(((_e142 * 5.2f) + vec3(_e145.x)));
    a_8 = _e149;
    let _e151 = p_14;
    let _e153 = geology;
    let _e160 = a_8;
    q = ((_e151 * (21f + (_e153.z * 3f))) + vec3((1.29f * _e160)));
    let _e165 = q;
    let _e166 = field(_e165);
    b_1 = _e166;
    let _e169 = a_8;
    let _e172 = b_1;
    let _e176 = p_14;
    let _e179 = b_1;
    let _e184 = field(((_e176 * 80f) + vec3((_e179 * 2f))));
    f_1 = (((0.48f * _e169) + (0.32f * _e172)) + (0.2f * _e184));
    let _e188 = detail;
    if _e188 {
        {
            let _e189 = f_1;
            let _e191 = p_14;
            let _e194 = b_1;
            let _e199 = field(((_e191 * 330f) + vec3((_e194 * 1.6f))));
            f_1 = (_e189 + (0.108f * (_e199 - 0.48f)));
            let _e204 = f_1;
            let _e206 = p_14;
            let _e209 = a_8;
            let _e212 = field(((_e206 * 1200f) + vec3(_e209)));
            f_1 = (_e204 + (0.073f * (_e212 - 0.49f)));
        }
    }
    let _e217 = f_1;
    return _e217;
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
    let _e144 = n_8;
    let _e145 = n_8;
    w = (_e144 * _e145);
    let _e148 = w;
    let _e149 = w;
    w = (_e148 * _e149);
    let _e151 = w;
    let _e153 = w;
    let _e155 = w;
    let _e158 = w;
    w = (_e151 / vec3(max(0.001f, ((_e153.x + _e155.y) + _e158.z))));
    let _e164 = p_16;
    let _e166 = textureSample(pv_basins_texture, pv_basins_sampler, _e164.yz);
    x_3 = _e166.xyz;
    let _e169 = p_16;
    let _e171 = textureSample(pv_basins_texture, pv_basins_sampler, _e169.zx);
    y = _e171.xyz;
    let _e174 = p_16;
    let _e176 = textureSample(pv_basins_texture, pv_basins_sampler, _e174.xy);
    z_1 = _e176.xyz;
    let _e180 = x_3;
    let _e184 = (_e180.xy - vec2(0.5f));
    let _e188 = w;
    let _e191 = y;
    let _e196 = y;
    let _e201 = w;
    let _e205 = z_1;
    let _e209 = (_e205.xy - vec2(0.5f));
    let _e214 = w;
    grad = (((vec3<f32>(0f, _e184.x, _e184.y) * _e188.x) + (vec3<f32>((_e191.y - 0.5f), 0f, (_e196.x - 0.5f)) * _e201.y)) + (vec3<f32>(_e209.x, _e209.y, 0f) * _e214.z));
    let _e219 = grad;
    let _e220 = n_8;
    let _e221 = n_8;
    let _e222 = grad;
    let _e225 = (_e219 - (_e220 * dot(_e221, _e222)));
    let _e226 = w;
    let _e227 = x_3;
    let _e229 = y;
    let _e231 = z_1;
    return vec4<f32>(_e225.x, _e225.y, _e225.z, dot(_e226, vec3<f32>(_e227.z, _e229.z, _e231.z)));
}

fn coastline(n_9: vec3<f32>) -> vec2<f32> {
    var n_10: vec3<f32>;
    var seed: f32;
    var a_9: f32;
    var b_2: f32;
    var h: f32;
    var warmth: f32;

    n_10 = n_9;
    let _e142 = geology;
    seed = _e142.x;
    let _e146 = n_10;
    let _e148 = seed;
    let _e153 = noise3_(((3.13f * _e146) + vec3<f32>(_e148, 0f, 0f)));
    a_9 = _e153;
    let _e156 = n_10;
    let _e160 = seed;
    let _e162 = a_9;
    let _e166 = noise3_(((7.21f * _e156.yzx) + vec3<f32>(0f, _e160, (1.86f * _e162))));
    b_2 = _e166;
    let _e169 = a_9;
    let _e172 = b_2;
    let _e177 = n_10;
    let _e181 = b_2;
    let _e184 = seed;
    let _e187 = noise3_(((18.9f * _e177.zxy) + vec3<f32>((2f * _e181), 0f, _e184)));
    let _e192 = n_10;
    let _e194 = seed;
    let _e197 = b_2;
    let _e201 = noise3_(((52f * _e192) + vec3<f32>(_e194, 0f, (4f * _e197))));
    let _e206 = n_10;
    let _e209 = seed;
    let _e214 = noise3_(((224f * _e206.xzy) + vec3<f32>(_e209, 0f, 0f)));
    h = (((((0.55f * _e169) + (0.257f * _e172)) + (0.125f * _e187)) + (0.053f * _e201)) + (0.015f * _e214));
    let _e219 = n_10;
    let _e221 = coastParams;
    let _e227 = n_10;
    warmth = ((0.74f * dot(_e219.xz, _e221.xy)) + (0.26f * (1f - abs(_e227.y))));
    let _e234 = h;
    let _e235 = coastParams;
    let _e238 = geology;
    let _e240 = warmth;
    let _e243 = b_2;
    return vec2<f32>((_e234 - _e235.z), ((_e238.z - _e240) + (0.31f * (_e243 - 0.5f))));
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
    let _e163 = tint;
    texTint = pow(_e163, vec3(0.4545f));
    let _e168 = p_18;
    base = normalize(_e168);
    let _e171 = base;
    let _e176 = geology;
    q_1 = (_e171 + (vec3<f32>(3.17f, 6.45f, 17.1f) * _e176.x));
    let _e184 = cartography;
    if _e184 {
        let _e185 = uv_7;
        let _e186 = readMap(pv_albedo_texture, pv_albedo_sampler, _e185);
        local_5 = _e186;
    } else {
        local_5 = vec4(0f);
    }
    let _e190 = local_5;
    plate = _e190;
    let _e192 = q_1;
    let _e195 = field((_e192 * 4.71f));
    terrain = _e195;
    let _e197 = q_1;
    let _e200 = terrain;
    let _e205 = field(((_e197 * 39f) + vec3((_e200 * 2.3f))));
    rock = _e205;
    let _e207 = n_12;
    let _e208 = base;
    let _e214 = geology;
    let _e218 = grooves(_e207, ((_e208 * vec3<f32>(0.71f, 0.91f, 0.68f)) + vec3(_e214.x)));
    crater = _e218;
    let _e220 = detail;
    if _e220 {
        {
            let _e221 = n_12;
            let _e222 = base;
            let _e225 = geology;
            let _e229 = grooves(_e221, ((_e222 * 6.3f) + vec3(_e225.x)));
            small = _e229;
            let _e231 = crater;
            let _e233 = crater;
            let _e236 = small;
            let _e239 = (_e233.xyz + (0.52f * _e236.xyz));
            crater.x = _e239.x;
            crater.y = _e239.y;
            crater.z = _e239.z;
            let _e247 = crater;
            let _e250 = small;
            crater.w = (_e247.w + (0.35f * (_e250.w - 0.62f)));
        }
    }
    let _e257 = terrain;
    let _e262 = rock;
    let _e268 = crater;
    high = (((0.166f * (_e257 - 0.51f)) + (0.116f * (_e262 - 0.5f))) + (0.195f * (_e268.w - 0.63f)));
    let _e275 = geology;
    bright = _e275.y;
    let _e278 = texTint;
    let _e280 = high;
    unseen = (_e278 * (0.649f + (_e280 * 2.1f)));
    let _e286 = climate;
    if (_e286 == 4i) {
        let _e293 = high;
        unseen = (vec3<f32>(0.615f, 0.513f, 0.47f) + vec3((_e293 * 0.59f)));
    }
    let _e298 = climate;
    if (_e298 == 5i) {
        let _e305 = high;
        unseen = (vec3<f32>(0.51f, 0.523f, 0.464f) + vec3((_e305 * 0.77f)));
    }
    let _e310 = plate;
    let _e312 = bright;
    measured = (_e310.xyz * _e312);
    let _e315 = climate;
    if (_e315 == 0i) {
        let _e318 = measured;
        let _e319 = texTint;
        measured = (_e318 * mix(_e319, vec3(1f), vec3(0.66f)));
    }
    let _e326 = climate;
    if (_e326 == 1i) {
        let _e329 = measured;
        let _e334 = measured;
        measured = mix(_e329, (vec3<f32>(0.85f, 0.51f, 0.28f) * dot(_e334, vec3<f32>(0.72f, 0.49f, 0.2f))), vec3(0.23f));
    }
    let _e344 = climate;
    if (_e344 == 2i) {
        let _e347 = measured;
        measured = (_e347 * vec3<f32>(0.92f, 0.74f, 0.55f));
    }
    let _e353 = climate;
    if (_e353 == 3i) {
        let _e362 = plate;
        measured = (vec3<f32>(0.87f, 0.61f, 0.29f) * (0.13f + (0.74f * _e362.x)));
    }
    let _e367 = unseen;
    let _e368 = measured;
    let _e369 = plate;
    color = mix(_e367, _e368, vec3(_e369.w));
    let _e373 = crater;
    let _e377 = plate;
    slope = (_e373.xyz * mix(1.19f, 0.095f, _e377.w));
    let _e381 = geology;
    let _e385 = plate;
    if ((_e381.y > 1.3f) && (_e385.w < 0.5f)) {
        {
            let _e390 = q_1;
            let _e393 = terrain;
            let _e396 = field(((_e390 * 8f) + vec3(_e393)));
            fault = abs((_e396 - 0.53f));
            let _e401 = color;
            let _e408 = fault;
            color = (_e401 + ((vec3<f32>(0.119f, 0.132f, 0.151f) * smoothstep(0f, 0.012f, _e408)) - vec3(0.065f)));
        }
    }
    let _e415 = detail;
    if _e415 {
        {
            let _e416 = q_1;
            let _e419 = terrain;
            let _e422 = field(((_e416 * 452f) + vec3(_e419)));
            grit = _e422;
            let _e427 = distanceToGround_1;
            nearBlend = (1f - smoothstep(0.027f, 0.37f, _e427));
            let _e431 = color;
            let _e433 = grit;
            let _e437 = nearBlend;
            let _e440 = q_1;
            let _e443 = rock;
            let _e446 = field(((_e440 * 3900f) + vec3(_e443)));
            color = (_e431 + vec3(((0.075f * (_e433 - 0.5f)) + ((_e437 * 0.093f) * (_e446 - 0.5f)))));
            let _e453 = nearBlend;
            if (_e453 > 0.04f) {
                let _e456 = slope;
                let _e458 = n_12;
                let _e459 = base;
                let _e462 = geology;
                let _e466 = grooves(_e458, ((_e459 * 96f) + vec3(_e462.x)));
                let _e469 = nearBlend;
                slope = (_e456 + ((0.56f * _e466.xyz) * _e469));
            }
        }
    }
    let _e475 = geology;
    if (_e475.w > 0f) {
        lamp_2 = vec3<f32>(1f, 0.87f, 0.792f);
    }
    let _e483 = climate;
    if (_e483 == 7i) {
        {
            let _e486 = base;
            let _e487 = coastline(_e486);
            shore = _e487;
            let _e492 = shore;
            land = smoothstep(-0.002f, 0.003f, _e492.x);
            let _e499 = shore;
            freeze = smoothstep(-0.036f, 0.016f, _e499.y);
            let _e506 = coastParams;
            dry = (1f - smoothstep(0.373f, 0.555f, _e506.z));
            let _e519 = geology;
            let _e521 = sat(_e519.z);
            ocean = mix(vec3<f32>(0.012f, 0.053f, 0.122f), vec3<f32>(0.014f, 0.126f, 0.177f), vec3(_e521));
            let _e528 = shore;
            shelf = smoothstep(-0.046f, 0.003f, _e528.x);
            let _e532 = ocean;
            let _e537 = shelf;
            ocean = mix(_e532, vec3<f32>(0.071f, 0.475f, 0.526f), vec3((_e537 * 0.67f)));
            let _e551 = shore;
            let _e557 = terrain;
            let _e562 = sat(((0.22f + (_e551.x * 2.7f)) + (0.61f * (_e557 - 0.46f))));
            plains = mix(vec3<f32>(0.112f, 0.166f, 0.136f), vec3<f32>(0.491f, 0.391f, 0.283f), vec3(_e562));
            let _e566 = plains;
            let _e572 = rock;
            let _e578 = dry;
            plains = mix(_e566, (vec3<f32>(0.67f, 0.415f, 0.213f) + vec3((0.24f * (_e572 - 0.5f)))), vec3((_e578 * 0.85f)));
            let _e583 = plains;
            let _e588 = rock;
            let _e593 = crater;
            plains = (_e583 + ((vec3<f32>(0.202f, 0.142f, 0.089f) * (_e588 - 0.54f)) + vec3((0.095f * (_e593.w - 0.58f)))));
            let _e605 = plains;
            let _e608 = shore;
            plains = mix(vec3<f32>(0.725f, 0.618f, 0.453f), _e605, vec3(smoothstep(0f, 0.012f, _e608.x)));
            let _e617 = high;
            let _e621 = rock;
            ice = ((vec3<f32>(0.773f, 0.864f, 0.921f) + vec3(_e617)) + vec3((0.235f * (_e621 - 0.47f))));
            let _e632 = ice;
            let _e636 = shore;
            ice = mix(vec3<f32>(0.301f, 0.537f, 0.622f), _e632, vec3(smoothstep(-0.022f, 0.032f, _e636.y)));
            let _e641 = ocean;
            let _e642 = plains;
            let _e643 = land;
            let _e646 = ice;
            let _e647 = freeze;
            color = mix(mix(_e641, _e642, vec3(_e643)), _e646, vec3(_e647));
            let _e650 = slope;
            let _e652 = land;
            let _e653 = freeze;
            slope = (_e650 * (0.25f * max(_e652, _e653)));
            let _e657 = light;
            let _e658 = view_1;
            h_1 = normalize((_e657 + _e658));
            let _e663 = land;
            let _e666 = freeze;
            let _e670 = n_12;
            let _e671 = h_1;
            glint = ((((1f - _e663) * (1f - _e666)) * pow(max(0f, dot(_e670, _e671)), 175f)) * vec3<f32>(0.79f, 0.65f, 0.41f));
        }
    }
    let _e682 = climate;
    if (_e682 == 6i) {
        {
            let _e686 = terrain;
            let _e689 = rock;
            let _e694 = mu_1;
            sea = (((0.68f * _e686) + (0.32f * _e689)) - (0.19f * max(0f, _e694)));
            let _e700 = q_1;
            let _e704 = terrain;
            let _e708 = field(((_e700 * 14f) + vec3((1.8f * _e704))));
            let _e711 = q_1;
            let _e714 = rock;
            let _e717 = field(((_e711 * 52f) + vec3(_e714)));
            fissure = ((0.55f * _e708) + (0.45f * _e717));
            let _e724 = fissure;
            lines = (1f - smoothstep(0.001f, 0.018f, abs((_e724 - 0.48f))));
            let _e734 = sea;
            let _e738 = lines;
            let _e741 = sat(((1f - smoothstep(0.198f, 0.482f, _e734)) + (0.29f * _e738)));
            lava = _e741;
            let _e751 = lava;
            hot = mix(vec3<f32>(0.74f, 0.055f, 0.003f), vec3<f32>(1.23f, 0.76f, 0.176f), vec3(pow(_e751, 2.4f)));
            let _e757 = hot;
            let _e758 = lava;
            let _e765 = mu_1;
            emission = ((_e757 * _e758) * (0.42f + (0.76f * smoothstep(-0.32f, 0.68f, _e765))));
            let _e774 = high;
            color = (vec3<f32>(0.165f, 0.102f, 0.069f) + vec3((_e774 * 0.65f)));
            let _e779 = slope;
            slope = (_e779 * 0.43f);
        }
    }
    let _e782 = n_12;
    let _e783 = slope;
    normal = normalize((_e782 - _e783));
    let _e788 = normal;
    let _e789 = light;
    shade = max(0f, dot(_e788, _e789));
    let _e796 = mu_1;
    absorb = smoothstep(-0.067f, 0.095f, _e796);
    let _e800 = n_12;
    let _e801 = view_1;
    visible_1 = max(0.04f, dot(_e800, _e801));
    let _e806 = shade;
    let _e810 = shade;
    let _e813 = visible_1;
    let _e814 = shade;
    moonlight = ((0.61f * sqrt(_e806)) + ((0.46f * _e810) / max(0.19f, (_e813 + _e814))));
    let _e822 = absorb;
    let _e824 = moonlight;
    let _e826 = lightFraction_1;
    contrast = (0.045f + (((0.955f * _e822) * _e824) * _e826));
    let _e832 = color;
    let _e834 = lamp_2;
    let _e835 = contrast;
    lit = (max(vec3(0f), _e832) * ((_e834 * _e835) + vec3<f32>(0.008f, 0.015f, 0.029f)));
    let _e844 = lit;
    let _e845 = emission;
    let _e847 = glint;
    let _e848 = lightFraction_1;
    let _e851 = artificial;
    let _e854 = color;
    return (((_e844 + _e845) + (_e847 * _e848)) + ((_e851 * 0.042f) * _e854));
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
    let _e154 = scaleH();
    h_2 = _e154;
    let _e156 = referenceHeight();
    ref_ = _e156;
    let _e158 = skyColor();
    gold = _e158;
    let _e163 = mu_3;
    let _e165 = lightFraction_3;
    day = (smoothstep(-0.19f, 0.25f, _e163) * _e165);
    let _e168 = rd_1;
    let _e169 = n_14;
    let _e172 = sat(-(dot(_e168, _e169)));
    facing = _e172;
    let _e176 = facing;
    path = (1f / max(0.038f, _e176));
    let _e180 = climate;
    let _e183 = climate;
    if ((_e180 == 4i) || (_e183 == 5i)) {
        local_8 = 0.0049f;
    } else {
        let _e188 = climate;
        if (_e188 == 1i) {
            local_7 = 0.058f;
        } else {
            let _e192 = climate;
            if (_e192 == 7i) {
                local_6 = 0.121f;
            } else {
                local_6 = 0.855f;
            }
            let _e198 = local_6;
            local_7 = _e198;
        }
        let _e200 = local_7;
        local_8 = _e200;
    }
    let _e202 = local_8;
    scale_4 = _e202;
    let _e205 = scale_4;
    let _e207 = path;
    let _e209 = distanceToGround_3;
    let _e210 = radius;
    let _e212 = h_2;
    let _e213 = path;
    let _e218 = sat(((_e209 * _e210) / ((_e212 * _e213) + 0.1f)));
    opacity = (1f - exp(((-(_e205) * _e207) * _e218)));
    let _e223 = gold;
    let _e228 = climate;
    if (_e228 == 3i) {
        local_10 = 0.36f;
    } else {
        let _e232 = climate;
        if (_e232 == 7i) {
            local_9 = 0.27f;
        } else {
            local_9 = 0.08f;
        }
        let _e238 = local_9;
        local_10 = _e238;
    }
    let _e240 = local_10;
    rim = mix(_e223, vec3<f32>(0.69f, 0.759f, 0.92f), vec3(_e240));
    let _e244 = rim;
    let _e248 = mu_3;
    let _e255 = day;
    lightColor = (_e244 * ((0.053f + (0.922f * pow(max(0f, _e248), 0.46f))) + (0.085f * _e255)));
    let _e260 = p_20;
    let _e261 = n_14;
    let _e262 = rd_1;
    let _e264 = mu_3;
    let _e265 = lightFraction_3;
    let _e266 = uv_9;
    let _e267 = distanceToGround_3;
    let _e268 = groundColor(_e260, _e261, -(_e262), _e264, _e265, _e266, _e267);
    let _e269 = lightColor;
    let _e270 = opacity;
    return mix(_e268, _e269, vec3(_e270));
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
    let _e148 = weatherTime;
    phase_1 = fract((_e148 / 36000f));
    let _e153 = point_3;
    n_15 = normalize(_e153);
    let _e156 = climate;
    if (_e156 == 2i) {
        local_13 = -102f;
    } else {
        let _e161 = climate;
        if (_e161 == 3i) {
            local_12 = 87f;
        } else {
            let _e165 = climate;
            if (_e165 == 1i) {
                local_11 = 34f;
            } else {
                local_11 = 44f;
            }
            let _e171 = local_11;
            local_12 = _e171;
        }
        let _e173 = local_12;
        local_13 = _e173;
    }
    let _e175 = local_13;
    speed_2 = _e175;
    let _e177 = n_15;
    let _e178 = speed_2;
    let _e179 = tradewinds(_e177, _e178);
    drift = _e179;
    let _e181 = drift;
    let _e182 = cloudField(_e181);
    layer = _e182;
    let _e191 = climate;
    if (_e191 == 2i) {
        {
            let _e194 = drift;
            let _e196 = uvmap(normalize(_e194));
            let _e197 = readMap(pv_venusClouds_texture, pv_venusClouds_sampler, _e196);
            plate_1 = _e197.xyz;
            let _e200 = plate_1;
            luminance = (((_e200.y - 0.68f) * 1.27f) + 0.79f);
            let _e209 = plate_1;
            let _e214 = luminance;
            let _e220 = layer;
            col = (mix(_e209, (vec3<f32>(1f, 0.876f, 0.65f) * _e214), vec3(0.63f)) + vec3((0.28f * (_e220 - 0.51f))));
            alpha = 0.995f;
        }
    } else {
        let _e227 = climate;
        if (_e227 == 3i) {
            {
                let _e230 = n_15;
                latitude = abs(_e230.y);
                let _e234 = n_15;
                let _e236 = tradewinds(_e234, 36f);
                let _e239 = cloudField((_e236 * 1.6f));
                veil = _e239;
                let _e250 = layer;
                let _e253 = latitude;
                col = mix(vec3<f32>(0.92f, 0.552f, 0.207f), vec3<f32>(0.984f, 0.773f, 0.404f), vec3(((0.58f * _e250) + (0.26f * _e253))));
                let _e258 = col;
                let _e260 = veil;
                let _e265 = n_15;
                let _e269 = layer;
                col = (_e258 + vec3(((0.158f * (_e260 - 0.48f)) + (0.018f * cos(((_e265.y * 24f) + _e269))))));
                let _e276 = col;
                let _e283 = latitude;
                col = mix(_e276, vec3<f32>(0.5f, 0.616f, 0.715f), vec3((smoothstep(0.72f, 1f, _e283) * 0.49f)));
                let _e291 = layer;
                alpha = (0.85f + (0.14f * _e291));
            }
        } else {
            let _e294 = climate;
            if (_e294 == 1i) {
                {
                    let _e297 = n_15;
                    jet_1 = pow(abs(_e297.y), 3f);
                    let _e306 = layer;
                    let _e308 = jet_1;
                    alpha = (0.4f * smoothstep(0.525f, 0.688f, (_e306 + (0.072f * _e308))));
                    let _e315 = n_15;
                    let _e320 = tradewinds((_e315 * 1.11f), -16f);
                    let _e321 = cloudField(_e320);
                    dust = smoothstep(0.58f, 0.725f, _e321);
                    let _e324 = col;
                    let _e329 = dust;
                    col = mix(_e324, vec3<f32>(0.887f, 0.578f, 0.311f), vec3(_e329));
                    let _e332 = alpha;
                    let _e333 = dust;
                    alpha = (_e332 + (_e333 * 0.19f));
                }
            } else {
                {
                    let _e337 = n_15;
                    let _e341 = tradewinds((_e337 * 1.34f), 92f);
                    let _e342 = cloudField(_e341);
                    cirrus = _e342;
                    let _e344 = coastParams;
                    let _e348 = mu_5;
                    veil_1 = (_e344.w + (0.064f * pow(max(0f, _e348), 7f)));
                    let _e358 = layer;
                    let _e359 = veil_1;
                    let _e366 = cirrus;
                    let _e367 = veil_1;
                    let _e372 = sat(((0.97f * smoothstep(0.468f, 0.648f, (_e358 + _e359))) + (0.36f * smoothstep(0.56f, 0.672f, (_e366 + _e367)))));
                    alpha = _e372;
                    let _e383 = layer;
                    col = mix(vec3<f32>(0.69f, 0.684f, 0.699f), vec3<f32>(0.994f, 0.958f, 0.943f), vec3(smoothstep(0.41f, 0.72f, _e383)));
                }
            }
        }
    }
    let _e390 = mu_5;
    day_1 = smoothstep(-0.122f, 0.125f, _e390);
    let _e393 = col;
    let _e395 = sun_1;
    let _e396 = day_1;
    let _e400 = mu_5;
    let _e401 = sat(_e400);
    radiance = (_e393 * (0.028f + ((_e395 * _e396) * (0.248f + (0.77f * sqrt(_e401))))));
    let _e409 = radiance;
    let _e417 = mu_5;
    let _e422 = sun_1;
    radiance = (_e409 + ((vec3<f32>(0.31f, 0.095f, 0.044f) * (1f - smoothstep(0.01f, 0.162f, abs(_e417)))) * _e422));
    let _e425 = radiance;
    let _e426 = alpha;
    let _e427 = thickness_1;
    return vec4<f32>(_e425.x, _e425.y, _e425.z, (_e426 * _e427));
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
    let _e148 = size_2;
    if (_e148.x <= 0f) {
        return 0f;
    }
    let _e153 = source_1;
    let _e154 = eye;
    let _e155 = size_2;
    toStar = (_e153 - (_e154 * _e155.y));
    let _e160 = rd_3;
    let _e161 = toStar;
    if (dot(_e160, _e161) <= 0f) {
        return 0f;
    }
    let _e166 = size_2;
    let _e170 = pixel_1;
    edge = max((_e166.x * 0.042f), (_e170 * 0.77f));
    let _e177 = size_2;
    let _e179 = edge;
    let _e184 = size_2;
    let _e186 = edge;
    let _e188 = rd_3;
    let _e189 = toStar;
    return (1f - smoothstep(max(0f, (_e177.x - (_e179 * 0.4f))), (_e184.x + _e186), length(cross(_e188, _e189))));
}

fn pv_main() {
    var ray_5: vec3<f32>;
    var rd_4: vec3<f32>;
    var local_14: f32;
    var pixel_2: f32;
    var dir: vec3<f32>;
    var q_2: f32;
    var a_10: f32;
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
    var p_21: vec3<f32>;
    var n_16: vec3<f32>;
    var mu_6: f32;
    var solar: f32;
    var uv_10: vec2<f32>;
    var col_1: vec3<f32> = vec3(0f);
    var local_19: f32;
    var alpha_1: f32;
    var local_20: vec3<f32>;
    var clearSky: f32 = 1f;
    var sun_2: f32;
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
    var day_2: f32;
    var sunHeight: f32;
    var trace: bool;
    var local_34: f32;
    var local_35: f32;
    var local_36: f32;
    var amount: f32;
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
    var glow: f32;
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

    let _e140 = vRay_1;
    ray_5 = normalize(_e140);
    let _e143 = ray_5;
    clipStars(_e143);
    let _e144 = ray_5;
    let _e145 = modelSpace(_e144);
    rd_4 = _e145;
    let _e147 = climate;
    if (_e147 == 7i) {
        let _e150 = rd_4;
        let _e151 = dpdx(_e150);
        let _e153 = rd_4;
        let _e154 = pv_dFdy_2(_e153);
        local_14 = max(length(_e151), length(_e154));
    } else {
        local_14 = 0f;
    }
    let _e159 = local_14;
    pixel_2 = _e159;
    let _e161 = rd_4;
    let _e163 = flatten;
    dir = (_e161 * vec3<f32>(1f, _e163, 1f));
    let _e168 = eye;
    let _e169 = dir;
    q_2 = dot(_e168, _e169);
    let _e172 = dir;
    let _e173 = dir;
    a_10 = dot(_e172, _e173);
    let _e179 = q_2;
    let _e180 = q_2;
    let _e182 = a_10;
    let _e183 = c_1;
    disc = ((_e179 * _e180) - (_e182 * _e183));
    let _e187 = c_1;
    if (_e187 > 1f) {
        {
            let _e190 = moment;
            let _e191 = vScreen_1;
            let _e197 = vRay_1;
            angular = ((_e190 * vec3<f32>(_e191.x, _e191.y, 1f)) / vec3(length(_e197)));
            let _e201 = a_10;
            let _e202 = angular;
            let _e203 = angular;
            disc = (_e201 - dot(_e202, _e203));
        }
    }
    let _e206 = airTop;
    air = (_e206 > 0f);
    let _e210 = disc;
    let _e213 = q_2;
    let _e217 = c_1;
    hit = (((_e210 >= 0f) && (_e213 < 0f)) && (_e217 >= 0f));
    let _e223 = q_2;
    if (_e223 < 0f) {
        let _e227 = disc;
        let _e228 = a_10;
        local_15 = (1f - (_e227 / _e228));
    } else {
        let _e231 = c_1;
        local_15 = (_e231 + 1f);
    }
    let _e235 = local_15;
    closest = sqrt(max(0f, _e235));
    let _e240 = closest;
    let _e243 = radius;
    limb = max(0f, ((_e240 - 1f) * _e243));
    let _e247 = referenceHeight();
    ref_1 = _e247;
    let _e249 = scaleH();
    h_3 = _e249;
    let _e251 = air;
    if _e251 {
        let _e252 = airTop;
        let _e253 = ref_1;
        let _e255 = h_3;
        local_16 = min(_e252, (_e253 + (8f * _e255)));
    } else {
        local_16 = 0f;
    }
    let _e261 = local_16;
    skyTop = _e261;
    let _e263 = hit;
    let _e265 = air;
    let _e267 = limb;
    let _e268 = skyTop;
    if (!(_e263) && (!(_e265) || (_e267 > _e268))) {
        discard;
    }
    let _e272 = hit;
    if _e272 {
        let _e273 = c_1;
        let _e274 = q_2;
        let _e277 = disc;
        local_17 = (_e273 / (-(_e274) + sqrt(max(0f, _e277))));
    } else {
        let _e283 = q_2;
        let _e285 = a_10;
        local_17 = max(0f, (-(_e283) / _e285));
    }
    let _e289 = local_17;
    d_2 = _e289;
    let _e291 = c_1;
    let _e294 = q_2;
    if ((_e291 > 1f) && (_e294 < 0f)) {
        let _e298 = dir;
        let _e299 = angular;
        let _e302 = disc;
        let _e305 = dir;
        let _e308 = a_10;
        local_18 = ((cross(_e298, _e299) - (sqrt(max(0f, _e302)) * _e305)) / vec3(_e308));
    } else {
        let _e311 = eye;
        let _e312 = d_2;
        let _e313 = dir;
        local_18 = (_e311 + (_e312 * _e313));
    }
    let _e317 = local_18;
    p_21 = _e317;
    let _e319 = p_21;
    let _e321 = flatten;
    n_16 = normalize((_e319 * vec3<f32>(1f, _e321, 1f)));
    let _e327 = n_16;
    let _e328 = light;
    mu_6 = dot(_e327, _e328);
    let _e331 = p_21;
    let _e334 = flatten;
    let _e339 = illumination((_e331 * vec3<f32>(1f, (1f / _e334), 1f)));
    solar = _e339;
    let _e341 = p_21;
    let _e343 = uvmap(normalize(_e341));
    uv_10 = _e343;
    let _e348 = hit;
    if _e348 {
        local_19 = 1f;
    } else {
        local_19 = 0f;
    }
    let _e352 = local_19;
    alpha_1 = _e352;
    let _e354 = hit;
    if _e354 {
        {
            let _e355 = air;
            if _e355 {
                let _e356 = rd_4;
                let _e357 = p_21;
                let _e358 = n_16;
                let _e359 = uv_10;
                let _e360 = d_2;
                let _e361 = mu_6;
                let _e362 = solar;
                let _e363 = windsAndHaze(_e356, _e357, _e358, _e359, _e360, _e361, _e362);
                local_20 = _e363;
            } else {
                let _e364 = p_21;
                let _e365 = n_16;
                let _e366 = rd_4;
                let _e368 = mu_6;
                let _e369 = solar;
                let _e370 = uv_10;
                let _e371 = d_2;
                let _e372 = groundColor(_e364, _e365, -(_e366), _e368, _e369, _e370, _e371);
                local_20 = _e372;
            }
            let _e374 = local_20;
            col_1 = _e374;
        }
    }
    let _e375 = air;
    if _e375 {
        {
            let _e378 = solar;
            let _e382 = mu_6;
            sun_2 = (_e378 * smoothstep(-0.23f, 0.23f, _e382));
            let _e386 = skyColor();
            haze = _e386;
            let _e388 = climate;
            if (_e388 == 3i) {
                local_23 = vec3<f32>(0.327f, 0.663f, 1f);
            } else {
                let _e395 = climate;
                if (_e395 == 2i) {
                    local_22 = vec3<f32>(1f, 0.873f, 0.665f);
                } else {
                    let _e402 = climate;
                    if (_e402 == 1i) {
                        local_21 = vec3<f32>(0.704f, 0.709f, 0.936f);
                    } else {
                        local_21 = vec3<f32>(0.196f, 0.526f, 1f);
                    }
                    let _e414 = local_21;
                    local_22 = _e414;
                }
                let _e416 = local_22;
                local_23 = _e416;
            }
            let _e418 = local_23;
            rim_1 = _e418;
            let _e420 = climate;
            let _e423 = climate;
            if ((_e420 == 4i) || (_e423 == 5i)) {
                local_26 = 0.3f;
            } else {
                let _e428 = climate;
                if (_e428 == 1i) {
                    local_25 = 1.38f;
                } else {
                    let _e432 = climate;
                    if (_e432 == 7i) {
                        local_24 = 4.5f;
                    } else {
                        local_24 = 6.4f;
                    }
                    let _e438 = local_24;
                    local_25 = _e438;
                }
                let _e440 = local_25;
                local_26 = _e440;
            }
            let _e442 = local_26;
            limbScale = _e442;
            let _e444 = hit;
            if !(_e444) {
                {
                    let _e447 = limb;
                    let _e448 = ref_1;
                    let _e451 = h_3;
                    level = (max(0f, (_e447 - _e448)) / _e451);
                    let _e455 = limbScale;
                    let _e457 = level;
                    let _e465 = sun_2;
                    let _e472 = level;
                    alpha_1 = (((1f - exp((-(_e455) * exp(-(_e457))))) * (0.3f + (0.7f * _e465))) * (1f - smoothstep(6.6f, 8f, _e472)));
                    let _e476 = haze;
                    let _e477 = rim_1;
                    let _e480 = level;
                    col_1 = mix(_e476, _e477, vec3(smoothstep(0.1f, 2.4f, _e480)));
                    let _e484 = col_1;
                    let _e487 = sun_2;
                    col_1 = (_e484 * (0.08f + (0.96f * _e487)));
                    let _e491 = col_1;
                    let _e499 = mu_6;
                    let _e506 = level;
                    col_1 = (_e491 + ((vec3<f32>(0.73f, 0.172f, 0.028f) * (1f - smoothstep(0.038f, 0.17f, abs((_e499 + 0.027f))))) * exp((-(_e506) * 0.58f))));
                    let _e513 = q_2;
                    if (_e513 > 0f) {
                        let _e516 = alpha_1;
                        let _e519 = skyTop;
                        let _e520 = altitude;
                        alpha_1 = (_e516 * (1f - smoothstep(0f, _e519, _e520)));
                    }
                }
            }
            let _e524 = climate;
            let _e527 = climate;
            if ((_e524 != 4i) && (_e527 != 5i)) {
                {
                    let _e531 = climate;
                    if (_e531 == 1i) {
                        local_29 = 23400f;
                    } else {
                        let _e535 = climate;
                        if (_e535 == 2i) {
                            local_28 = 67100f;
                        } else {
                            let _e539 = climate;
                            if (_e539 == 3i) {
                                local_27 = 84000f;
                            } else {
                                local_27 = 8800f;
                            }
                            let _e545 = local_27;
                            local_28 = _e545;
                        }
                        let _e547 = local_28;
                        local_29 = _e547;
                    }
                    let _e549 = local_29;
                    roof = _e549;
                    let _e552 = roof;
                    let _e553 = radius;
                    shell = (1f + (_e552 / _e553));
                    let _e557 = disc;
                    let _e558 = a_10;
                    let _e559 = shell;
                    let _e560 = shell;
                    gap = (_e557 + (_e558 * ((_e559 * _e560) - 1f)));
                    let _e567 = gap;
                    if (_e567 > 0f) {
                        {
                            let _e570 = altitude;
                            let _e571 = roof;
                            under = (_e570 < _e571);
                            let _e574 = under;
                            if _e574 {
                                local_30 = 1f;
                            } else {
                                local_30 = -1f;
                            }
                            let _e579 = local_30;
                            side = _e579;
                            let _e581 = q_2;
                            let _e583 = side;
                            let _e584 = gap;
                            let _e588 = a_10;
                            t = ((-(_e581) + (_e583 * sqrt(_e584))) / _e588);
                            let _e591 = t;
                            let _e594 = hit;
                            let _e596 = t;
                            let _e597 = d_2;
                            if ((_e591 > 0f) && (!(_e594) || (_e596 < _e597))) {
                                {
                                    let _e601 = c_1;
                                    if (_e601 > 1f) {
                                        let _e604 = dir;
                                        let _e605 = angular;
                                        let _e607 = side;
                                        let _e608 = gap;
                                        let _e611 = dir;
                                        let _e614 = a_10;
                                        local_31 = ((cross(_e604, _e605) + ((_e607 * sqrt(_e608)) * _e611)) / vec3(_e614));
                                    } else {
                                        let _e617 = eye;
                                        let _e618 = t;
                                        let _e619 = dir;
                                        local_31 = (_e617 + (_e618 * _e619));
                                    }
                                    let _e623 = local_31;
                                    cp = _e623;
                                    let _e625 = cp;
                                    cn = normalize(_e625);
                                    let _e629 = climate;
                                    if (_e629 == 3i) {
                                        local_33 = 26000f;
                                    } else {
                                        let _e633 = climate;
                                        if (_e633 == 2i) {
                                            local_32 = 9200f;
                                        } else {
                                            local_32 = 2200f;
                                        }
                                        let _e639 = local_32;
                                        local_33 = _e639;
                                    }
                                    let _e641 = local_33;
                                    let _e642 = altitude;
                                    let _e643 = roof;
                                    transition = smoothstep(0f, _e641, abs((_e642 - _e643)));
                                    let _e648 = cp;
                                    let _e649 = cn;
                                    let _e650 = light;
                                    let _e652 = solar;
                                    let _e653 = transition;
                                    let _e656 = gap;
                                    let _e659 = clouds(_e648, dot(_e649, _e650), _e652, (_e653 * smoothstep(0f, 0.0004f, _e656)));
                                    cover = _e659;
                                    let _e662 = cover;
                                    clearSky = (1f - _e662.w);
                                    let _e665 = alpha_1;
                                    let _e667 = alpha_1;
                                    let _e669 = cover;
                                    combined = (_e665 + ((1f - _e667) * _e669.w));
                                    let _e674 = col_1;
                                    let _e675 = cover;
                                    let _e677 = cover;
                                    let _e680 = combined;
                                    col_1 = mix(_e674, _e675.xyz, vec3((_e677.w / max(0.001f, _e680))));
                                    let _e685 = combined;
                                    alpha_1 = _e685;
                                }
                            }
                        }
                    }
                }
            }
            let _e686 = altitude;
            let _e687 = skyTop;
            if (_e686 < _e687) {
                {
                    let _e689 = eye;
                    zenith = normalize(_e689);
                    let _e692 = zenith;
                    let _e693 = rd_4;
                    lift = dot(_e692, _e693);
                    let _e696 = zenith;
                    let _e697 = light;
                    day_2 = dot(_e696, _e697);
                    let _e703 = day_2;
                    let _e705 = solar;
                    sunHeight = (smoothstep(-0.114f, 0.35f, _e703) * _e705);
                    let _e708 = climate;
                    let _e711 = climate;
                    trace = ((_e708 == 4i) || (_e711 == 5i));
                    let _e716 = trace;
                    if _e716 {
                        local_36 = 0.118f;
                    } else {
                        let _e718 = climate;
                        if (_e718 == 1i) {
                            local_35 = 0.818f;
                        } else {
                            let _e722 = climate;
                            let _e725 = climate;
                            if ((_e722 == 2i) || (_e725 == 3i)) {
                                local_34 = 1f;
                            } else {
                                local_34 = 0.997f;
                            }
                            let _e732 = local_34;
                            local_35 = _e732;
                        }
                        let _e734 = local_35;
                        local_36 = _e734;
                    }
                    let _e736 = local_36;
                    amount = _e736;
                    let _e738 = amount;
                    let _e740 = ref_1;
                    let _e742 = h_3;
                    let _e745 = ref_1;
                    let _e747 = h_3;
                    let _e750 = altitude;
                    below = (_e738 * (1f - smoothstep((_e740 - (0.15f * _e742)), (_e745 + (3.51f * _e747)), _e750)));
                    let _e755 = climate;
                    let _e758 = climate;
                    if ((_e755 == 2i) || (_e758 == 3i)) {
                        local_37 = 1f;
                    } else {
                        local_37 = 0f;
                    }
                    let _e765 = local_37;
                    overcast = _e765;
                    let _e768 = lift;
                    horizon = exp((-(max(0f, _e768)) * 3.3f));
                    let _e775 = climate;
                    if (_e775 == 1i) {
                        local_40 = vec3<f32>(0.75f, 0.45f, 0.278f);
                    } else {
                        let _e782 = climate;
                        if (_e782 == 2i) {
                            local_39 = vec3<f32>(0.809f, 0.47f, 0.128f);
                        } else {
                            let _e789 = climate;
                            if (_e789 == 3i) {
                                local_38 = vec3<f32>(0.591f, 0.303f, 0.098f);
                            } else {
                                local_38 = vec3<f32>(0.128f, 0.338f, 0.615f);
                            }
                            let _e801 = local_38;
                            local_39 = _e801;
                        }
                        let _e803 = local_39;
                        local_40 = _e803;
                    }
                    let _e805 = local_40;
                    upColor = _e805;
                    let _e807 = upColor;
                    let _e808 = haze;
                    let _e809 = horizon;
                    lightSky = mix(_e807, _e808, vec3(_e809));
                    let _e813 = rd_4;
                    let _e814 = light;
                    let _e816 = sat(dot(_e813, _e814));
                    halo = pow(_e816, 35f);
                    let _e820 = lightSky;
                    let _e821 = halo;
                    let _e822 = climate;
                    if (_e822 == 1i) {
                        local_41 = vec3<f32>(0.11f, 0.346f, 0.68f);
                    } else {
                        local_41 = vec3<f32>(0.43f, 0.299f, 0.13f);
                    }
                    let _e834 = local_41;
                    let _e838 = overcast;
                    lightSky = (_e820 + ((_e821 * _e834) * (1f - (0.84f * _e838))));
                    let _e843 = lightSky;
                    let _e846 = sunHeight;
                    lightSky = (_e843 * (0.073f + (0.96f * _e846)));
                    let _e850 = climate;
                    if (_e850 == 7i) {
                        {
                            let _e857 = day_2;
                            let _e862 = day_2;
                            dusk = (smoothstep(-0.17f, -0.033f, _e857) * (1f - smoothstep(0.049f, 0.26f, _e862)));
                            let _e867 = lightSky;
                            let _e872 = dusk;
                            let _e874 = horizon;
                            let _e878 = halo;
                            let _e882 = solar;
                            lightSky = (_e867 + ((((vec3<f32>(0.375f, 0.114f, 0.019f) * _e872) * _e874) * (0.28f + (0.72f * _e878))) * _e882));
                            let _e889 = rd_4;
                            let _e890 = shadowSun;
                            let _e893 = sat(dot(_e889, _e890.xyz));
                            glow = (1f / (1f + (15300f * (1f - _e893))));
                            let _e899 = shadowSun;
                            if (_e899.w > 0f) {
                                {
                                    let _e907 = rd_4;
                                    let _e908 = shadowPartner;
                                    let _e910 = sat(dot(_e907, _e908));
                                    other = (1f / (1f + (15300f * (1f - _e910))));
                                    let _e916 = glow;
                                    let _e917 = other;
                                    let _e918 = shadowSun;
                                    glow = mix(_e916, _e917, _e918.w);
                                }
                            }
                            let _e921 = lightSky;
                            let _e926 = glow;
                            let _e928 = dusk;
                            let _e930 = solar;
                            let _e934 = clearSky;
                            lightSky = (_e921 + ((((vec3<f32>(0.497f, 0.281f, 0.107f) * _e926) * _e928) * _e930) * (0.36f + (0.64f * _e934))));
                        }
                    }
                    let _e941 = skyTop;
                    let _e942 = altitude;
                    let _e946 = overcast;
                    local_42 = ((1f - smoothstep(0f, _e941, _e942)) * (1f - _e946));
                    let _e950 = hit;
                    if !(_e950) {
                        {
                            let _e952 = trace;
                            if _e952 {
                                local_43 = 0.15f;
                            } else {
                                local_43 = 1f;
                            }
                            let _e956 = local_43;
                            thin = _e956;
                            let _e960 = overcast;
                            let _e963 = below;
                            let _e966 = local_42;
                            let _e968 = horizon;
                            let _e971 = sat((((0.89f + (0.1f * _e960)) * _e963) + ((0.15f * _e966) * _e968)));
                            let _e972 = thin;
                            skyMix = (_e971 * _e972);
                            let _e975 = climate;
                            if (_e975 == 7i) {
                                let _e978 = skyMix;
                                let _e981 = clearSky;
                                skyMix = (_e978 * (0.48f + (0.52f * _e981)));
                            }
                            let _e985 = col_1;
                            let _e986 = lightSky;
                            let _e987 = skyMix;
                            col_1 = mix(_e985, _e986, vec3(_e987));
                            let _e990 = alpha_1;
                            let _e992 = below;
                            let _e994 = horizon;
                            let _e999 = sat((_e992 * (1f + (_e994 * 0.54f))));
                            alpha_1 = mix(_e990, 1f, _e999);
                            let _e1001 = climate;
                            let _e1004 = clearSky;
                            if ((_e1001 == 7i) && (_e1004 > 0.001f)) {
                                {
                                    let _e1008 = rd_4;
                                    let _e1009 = shadowSun;
                                    let _e1011 = shadowSource;
                                    let _e1013 = pixel_2;
                                    let _e1014 = diskWindow(_e1008, _e1009.xyz, _e1011.xy, _e1013);
                                    disk_1 = _e1014;
                                    let _e1016 = disk_1;
                                    let _e1017 = rd_4;
                                    let _e1018 = shadowPartner;
                                    let _e1019 = shadowSource;
                                    let _e1021 = pixel_2;
                                    let _e1022 = diskWindow(_e1017, _e1018, _e1019.zw, _e1021);
                                    disk_1 = max(_e1016, _e1022);
                                    let _e1024 = disk_1;
                                    if (_e1024 > 0f) {
                                        {
                                            let _e1028 = h_3;
                                            let _e1030 = radius;
                                            k = ((2f * _e1028) / (PI * _e1030));
                                            let _e1035 = altitude;
                                            let _e1038 = h_3;
                                            let _e1041 = lift;
                                            let _e1042 = lift;
                                            let _e1044 = k;
                                            depth = (exp((-(max(0f, _e1035)) / _e1038)) * inverseSqrt(((_e1041 * _e1042) + _e1044)));
                                            let _e1049 = lift;
                                            if (_e1049 < 0f) {
                                                let _e1053 = limb;
                                                let _e1055 = h_3;
                                                let _e1059 = k;
                                                let _e1062 = depth;
                                                depth = (((2f * exp((-(_e1053) / _e1055))) * inverseSqrt(_e1059)) - _e1062);
                                            }
                                            let _e1064 = disk_1;
                                            let _e1065 = clearSky;
                                            let _e1067 = local_42;
                                            let _e1072 = depth;
                                            through = (((_e1064 * _e1065) * _e1067) * exp((-0.047f * max(0f, _e1072))));
                                            let _e1078 = alpha_1;
                                            let _e1080 = through;
                                            alpha_1 = (_e1078 * (1f - _e1080));
                                            let _e1083 = col_1;
                                            let _e1086 = through;
                                            col_1 = (_e1083 / vec3((1f - (0.64f * _e1086))));
                                        }
                                    }
                                }
                            }
                        }
                    } else {
                        {
                            let _e1092 = d_2;
                            let _e1094 = radius;
                            let _e1096 = h_3;
                            let _e1099 = overcast;
                            fog = (1f - exp(((-(_e1092) * _e1094) / (_e1096 * mix(7f, 0.92f, _e1099)))));
                            let _e1106 = col_1;
                            let _e1107 = lightSky;
                            let _e1108 = fog;
                            let _e1109 = below;
                            col_1 = mix(_e1106, _e1107, vec3((_e1108 * _e1109)));
                        }
                    }
                }
            }
        }
    }
    let _e1113 = col_1;
    let _e1114 = exposure;
    col_1 = (_e1113 * _e1114);
    let _e1116 = col_1;
    let _e1117 = pv_fragCoord;
    let _e1119 = hash(_e1117.xy);
    col_1 = (_e1116 + vec3(((_e1119 - 0.5f) / 256f)));
    let _e1126 = col_1;
    let _e1131 = clamp(_e1126, vec3(0f), vec3(1f));
    let _e1132 = alpha_1;
    pv_fragColor = vec4<f32>(_e1131.x, _e1131.y, _e1131.z, _e1132);
    return;
}

fn main_1() {
    let _e140 = pv_uniforms;
    foregroundA = _e140.pv_foregroundA;
    let _e142 = pv_uniforms;
    foregroundB = _e142.pv_foregroundB;
    let _e144 = pv_uniforms;
    tileOrigin = _e144.pv_tileOrigin;
    let _e146 = pv_uniforms;
    tileWeight = _e146.pv_tileWeight;
    let _e148 = pv_uniforms;
    tileBody = _e148.pv_tileBody;
    let _e150 = pv_uniforms;
    eye = _e150.pv_eye;
    let _e152 = pv_uniforms;
    moment = _e152.pv_moment;
    let _e154 = pv_uniforms;
    light = _e154.pv_light;
    let _e156 = pv_uniforms;
    axisX = _e156.pv_axisX;
    let _e158 = pv_uniforms;
    axisY = _e158.pv_axisY;
    let _e160 = pv_uniforms;
    axisZ = _e160.pv_axisZ;
    let _e162 = pv_uniforms;
    tint = _e162.pv_tint;
    let _e164 = pv_uniforms;
    time = _e164.pv_time;
    let _e166 = pv_uniforms;
    simTime = _e166.pv_simTime;
    let _e168 = pv_uniforms;
    radius = _e168.pv_radius;
    let _e170 = pv_uniforms;
    flatten = _e170.pv_flatten;
    let _e172 = pv_uniforms;
    c_1 = _e172.pv_c;
    let _e174 = pv_uniforms;
    altitude = _e174.pv_altitude;
    let _e176 = pv_uniforms;
    shadowCount = _e176.pv_shadowCount;
    let _e178 = pv_uniforms;
    shadowSource = _e178.pv_shadowSource;
    let _e180 = pv_uniforms;
    shadowSun = _e180.pv_shadowSun;
    let _e182 = pv_uniforms;
    shadowPartner = _e182.pv_shadowPartner;
    let _e189 = pv_uniforms.pv_casters[0];
    casters[0i] = _e189;
    let _e195 = pv_uniforms.pv_casters[1];
    casters[1i] = _e195;
    let _e201 = pv_uniforms.pv_casters[2];
    casters[2i] = _e201;
    let _e207 = pv_uniforms.pv_casters[3];
    casters[3i] = _e207;
    let _e213 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e213;
    let _e219 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e219;
    let _e225 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e225;
    let _e231 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e231;
    let _e232 = pv_uniforms;
    exposure = _e232.pv_exposure;
    let _e234 = pv_uniforms;
    pressure = _e234.pv_pressure;
    let _e236 = pv_uniforms;
    artificial = _e236.pv_artificial;
    let _e238 = pv_uniforms;
    detail = (_e238.pv_detail != 0u);
    let _e242 = pv_uniforms;
    geology = _e242.pv_geology;
    let _e244 = pv_uniforms;
    coastParams = _e244.pv_coastParams;
    let _e246 = pv_uniforms;
    climate = _e246.pv_climate;
    let _e248 = pv_uniforms;
    cartography = (_e248.pv_cartography != 0u);
    let _e252 = pv_uniforms;
    weatherTime = _e252.pv_weatherTime;
    let _e254 = pv_uniforms;
    airTop = _e254.pv_airTop;
    let _e256 = pv_uniforms;
    gpuViewportSize = _e256.pv_gpuViewportSize;
    let _e259 = gl_FragCoord_1;
    let _e261 = gpuViewportSize;
    let _e263 = gl_FragCoord_1;
    let _e266 = gl_FragCoord_1;
    let _e267 = _e266.zw;
    pv_fragCoord = vec4<f32>(_e259.x, (_e261.y - _e263.y), _e267.x, _e267.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e206 = pv_fragColor;
    return FragmentOutput(_e206);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`geology`,type:`vec4`,count:1,array:!1,offset:496,stride:16,columns:1,rows:4,kind:`float`},{name:`coastParams`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`climate`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`cartography`,type:`bool`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:536,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:540,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:544,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:560,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`venusClouds`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};