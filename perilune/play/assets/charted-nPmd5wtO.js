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
    let _e144 = value_1;
    let _e145 = dpdy(_e144);
    return -(_e145);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e144 = value_3;
    let _e145 = dpdy(_e144);
    return -(_e145);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e144 = value_5;
    let _e145 = dpdy(_e144);
    return -(_e145);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e144 = value_7;
    let _e145 = dpdy(_e144);
    return -(_e145);
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e146 = lamp_1;
    let _e150 = ray_1;
    let _e151 = lamp_1;
    let _e157 = ray_1;
    let _e158 = lamp_1;
    let _e162 = lamp_1;
    return (((_e146.w > 0f) && (dot(_e150, _e151.xyz) > 0f)) && (length(cross(_e157, _e158.xyz)) < _e162.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e144 = ray_3;
    let _e145 = foregroundA;
    let _e146 = eclipsed(_e144, _e145);
    let _e147 = ray_3;
    let _e148 = foregroundB;
    let _e149 = eclipsed(_e147, _e148);
    if (_e146 || _e149) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e147 = a_1;
    return clamp(_e147, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e147 = a_3;
    let _e148 = a_3;
    return (_e147 * _e148);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e147 = x_1;
    x_1 = clamp(_e147, -1f, 1f);
    let _e152 = x_1;
    let _e154 = x_1;
    let _e157 = x_1;
    let _e158 = x_1;
    return (acos(_e152) - (_e154 * sqrt(max(0f, (1f - (_e157 * _e158))))));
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
    let _e151 = d_1;
    let _e152 = r_1;
    let _e153 = s_1;
    if (_e151 >= (_e152 + _e153)) {
        return 1f;
    }
    let _e157 = d_1;
    let _e158 = r_1;
    let _e159 = s_1;
    if (_e157 <= abs((_e158 - _e159))) {
        let _e163 = r_1;
        let _e164 = s_1;
        if (_e163 >= _e164) {
            local = 0f;
        } else {
            let _e168 = r_1;
            let _e169 = s_1;
            let _e171 = sq((_e168 / _e169));
            local = (1f - _e171);
        }
        let _e174 = local;
        return _e174;
    }
    let _e175 = d_1;
    let _e176 = d_1;
    let _e178 = r_1;
    let _e179 = s_1;
    let _e181 = r_1;
    let _e182 = s_1;
    let _e187 = d_1;
    x_2 = (((_e175 * _e176) + ((_e178 - _e179) * (_e181 + _e182))) / (2f * _e187));
    let _e192 = x_2;
    let _e193 = r_1;
    let _e195 = capArea((_e192 / _e193));
    let _e196 = r_1;
    let _e197 = s_1;
    let _e199 = sq((_e196 / _e197));
    let _e201 = d_1;
    let _e202 = x_2;
    let _e204 = s_1;
    let _e206 = capArea(((_e201 - _e202) / _e204));
    let _e210 = sat((1f - (((_e195 * _e199) + _e206) / PI)));
    return _e210;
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
    let _e147 = shadowCount;
    if (_e147 == 0i) {
        return 1f;
    }
    loop {
        let _e157 = i;
        if !((_e157 < 4i)) {
            break;
        }
        {
            let _e164 = i;
            let _e165 = shadowCount;
            if (_e164 >= _e165) {
                break;
            }
            let _e167 = i;
            let _e169 = shadowStretch[_e167];
            companion = (_e169.w > 0f);
            let _e174 = companion;
            if _e174 {
                let _e175 = shadowSource;
                local_1 = _e175.zw;
            } else {
                let _e177 = shadowSource;
                local_1 = _e177.xy;
            }
            let _e180 = local_1;
            size = _e180;
            let _e182 = companion;
            if _e182 {
                let _e183 = shadowPartner;
                local_2 = _e183;
            } else {
                let _e184 = shadowSun;
                local_2 = _e184.xyz;
            }
            let _e187 = local_2;
            let _e188 = size;
            let _e190 = point_1;
            ray_4 = (_e187 - (_e188.y * _e190));
            let _e194 = size;
            let _e196 = ray_4;
            let _e197 = ray_4;
            width = (_e194.x * inverseSqrt(dot(_e196, _e197)));
            let _e202 = i;
            let _e204 = casters[_e202];
            let _e206 = point_1;
            offset = (_e204.xyz - _e206);
            let _e209 = i;
            let _e211 = shadowStretch[_e209];
            stretch = _e211.xyz;
            let _e214 = offset;
            let _e215 = stretch;
            let _e216 = stretch;
            let _e217 = offset;
            offset = (_e214 + (_e215 * dot(_e216, _e217)));
            let _e221 = ray_4;
            let _e222 = stretch;
            let _e223 = stretch;
            let _e224 = ray_4;
            ray_4 = normalize((_e221 + (_e222 * dot(_e223, _e224))));
            let _e229 = offset;
            let _e230 = ray_4;
            z = dot(_e229, _e230);
            let _e233 = z;
            if (_e233 > 0f) {
                {
                    let _e236 = offset;
                    let _e237 = z;
                    let _e238 = ray_4;
                    let _e242 = i;
                    let _e244 = casters[_e242];
                    let _e247 = z;
                    let _e248 = width;
                    let _e251 = transmitted(length((_e236 - (_e237 * _e238))), _e244.w, max(0.0000001f, (_e247 * _e248)));
                    disk = _e251;
                    let _e253 = companion;
                    if _e253 {
                        let _e254 = secondary;
                        let _e255 = disk;
                        secondary = min(_e254, _e255);
                    } else {
                        let _e257 = visible;
                        let _e258 = disk;
                        visible = min(_e257, _e258);
                    }
                }
            }
        }
        continuing {
            let _e161 = i;
            i = (_e161 + 1i);
        }
    }
    let _e260 = visible;
    let _e261 = secondary;
    let _e262 = shadowSun;
    return mix(_e260, _e261, _e262.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e147 = p_1;
    p3_ = fract((vec3<f32>(_e147.xyx) * 0.1031f));
    let _e154 = p3_;
    let _e155 = p3_;
    let _e156 = p3_;
    p3_ = (_e154 + vec3(dot(_e155, (_e156.yzx + vec3(33.33f)))));
    let _e164 = p3_;
    let _e166 = p3_;
    let _e169 = p3_;
    return fract(((_e164.x + _e166.y) * _e169.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e147 = n_1;
    let _e149 = n_1;
    let _e157 = n_1;
    return vec2<f32>(((atan2(_e147.z, _e149.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e157.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e147 = v_1;
    let _e148 = axisX;
    let _e150 = v_1;
    let _e151 = axisY;
    let _e153 = v_1;
    let _e154 = axisZ;
    return vec3<f32>(dot(_e147, _e148), dot(_e150, _e151), dot(_e153, _e154));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e147 = uv_1;
    let _e149 = uv_1;
    return vec2<f32>(_e147.x, clamp(_e149.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e149 = uv_3;
    let _e150 = dpdx(_e149);
    a_4 = _e150;
    let _e152 = uv_3;
    let _e153 = pv_dFdy_1(_e152);
    b = _e153;
    let _e155 = a_4;
    if (abs(_e155.x) > 0.5f) {
        let _e161 = a_4;
        let _e163 = a_4;
        a_4.x = (_e161.x - sign(_e163.x));
    }
    let _e167 = b;
    if (abs(_e167.x) > 0.5f) {
        let _e173 = b;
        let _e175 = b;
        b.x = (_e173.x - sign(_e175.x));
    }
    let _e179 = uv_3;
    let _e180 = coord(_e179);
    let _e181 = a_4;
    let _e182 = b;
    let _e183 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e180, _e181, _e182);
    return _e183;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e151 = uv_5;
    let _e152 = readMap(pv_map_texture_1, pv_map_sampler_1, _e151);
    return _e152;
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
    let _e149 = p_3;
    let _e153 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e149 / vec2(256f)));
    return _e153.x;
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
    let _e160 = scale_3;
    let _e161 = gradient_5;
    let _e162 = noisePixels(_e160, _e161);
    pixels_2 = _e162;
    let _e165 = p_5;
    let _e166 = pixels_2;
    let _e167 = noise(_e165, _e166);
    n_2 = (0.5f * _e167);
    let _e170 = r_2;
    let _e171 = p_5;
    p_5 = (_e170 * _e171);
    let _e173 = pixels_2;
    pixels_2 = (_e173 * 2.09f);
    let _e176 = n_2;
    let _e178 = p_5;
    let _e179 = pixels_2;
    let _e180 = noise(_e178, _e179);
    n_2 = (_e176 + (0.25f * _e180));
    let _e183 = r_2;
    let _e184 = p_5;
    p_5 = (_e183 * _e184);
    let _e186 = pixels_2;
    pixels_2 = (_e186 * 2.09f);
    let _e189 = n_2;
    let _e191 = p_5;
    let _e192 = pixels_2;
    let _e193 = noise(_e191, _e192);
    n_2 = (_e189 + (0.14f * _e193));
    let _e196 = r_2;
    let _e197 = p_5;
    p_5 = (_e196 * _e197);
    let _e199 = pixels_2;
    pixels_2 = (_e199 * 2.09f);
    let _e202 = n_2;
    let _e204 = p_5;
    let _e205 = pixels_2;
    let _e206 = noise(_e204, _e205);
    n_2 = (_e202 + (0.075f * _e206));
    let _e209 = n_2;
    let _e211 = r_2;
    let _e212 = p_5;
    let _e214 = pixels_2;
    let _e217 = noise((_e211 * _e212), (_e214 * 2.09f));
    return (_e209 + (0.035f * _e217));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e147 = p_7;
    let _e155 = fbm(_e147, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e155;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e147 = p_9;
    f = fract(_e147);
    let _e150 = p_9;
    i_1 = floor(_e150);
    let _e153 = f;
    let _e154 = f;
    let _e158 = f;
    f = ((_e153 * _e154) * (vec3(3f) - (2f * _e158)));
    let _e163 = i_1;
    let _e165 = f;
    let _e171 = i_1;
    a_5 = ((_e163.xy + _e165.xy) + (vec2<f32>(37f, 17f) * _e171.z));
    let _e176 = a_5;
    let _e184 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e176 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e186 = a_5;
    let _e195 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e186 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e197 = f;
    return mix(_e184.x, _e195.x, _e197.z);
}

fn field(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var value_8: f32;

    p_11 = p_10;
    let _e149 = p_11;
    let _e150 = noise3_(_e149);
    value_8 = (0.52f * _e150);
    let _e153 = p_11;
    p_11 = ((turn * _e153) * 2.08f);
    let _e157 = value_8;
    let _e159 = p_11;
    let _e160 = noise3_(_e159);
    value_8 = (_e157 + (0.26f * _e160));
    let _e163 = p_11;
    p_11 = ((turn * _e163) * 2.07f);
    let _e167 = value_8;
    let _e169 = p_11;
    let _e170 = noise3_(_e169);
    value_8 = (_e167 + (0.132f * _e170));
    let _e173 = p_11;
    p_11 = ((turn * _e173) * 2.11f);
    let _e177 = value_8;
    let _e179 = p_11;
    let _e180 = noise3_(_e179);
    value_8 = (_e177 + (0.066f * _e180));
    let _e183 = detail;
    if _e183 {
        let _e184 = value_8;
        let _e186 = p_11;
        let _e190 = noise3_(((turn * _e186) * 2.02f));
        value_8 = (_e184 + (0.035f * _e190));
    }
    let _e193 = value_8;
    return _e193;
}

fn spinY(n_3: vec3<f32>, a_6: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    n_4 = n_3;
    a_7 = a_6;
    let _e150 = a_7;
    c = cos(_e150);
    let _e153 = a_7;
    s_2 = sin(_e153);
    let _e156 = c;
    let _e157 = n_4;
    let _e160 = s_2;
    let _e161 = n_4;
    let _e165 = n_4;
    let _e167 = s_2;
    let _e168 = n_4;
    let _e171 = c;
    let _e172 = n_4;
    return vec3<f32>(((_e156 * _e157.x) - (_e160 * _e161.z)), _e165.y, ((_e167 * _e168.x) + (_e171 * _e172.z)));
}

fn skyColor() -> vec3<f32> {
    let _e146 = climate;
    if (_e146 == 1i) {
        return vec3<f32>(0.91f, 0.646f, 0.494f);
    }
    let _e153 = climate;
    if (_e153 == 2i) {
        return vec3<f32>(1f, 0.733f, 0.376f);
    }
    let _e160 = climate;
    if (_e160 == 3i) {
        return vec3<f32>(0.902f, 0.576f, 0.251f);
    }
    let _e167 = climate;
    if (_e167 == 4i) {
        return vec3<f32>(0.573f, 0.671f, 0.843f);
    }
    let _e174 = climate;
    if (_e174 == 5i) {
        return vec3<f32>(0.565f, 0.71f, 0.835f);
    }
    return vec3<f32>(0.44f, 0.67f, 0.91f);
}

fn scaleH() -> f32 {
    let _e146 = climate;
    if (_e146 == 1i) {
        return 10800f;
    }
    let _e150 = climate;
    if (_e150 == 2i) {
        return 11900f;
    }
    let _e154 = climate;
    if (_e154 == 3i) {
        return 34300f;
    }
    let _e158 = climate;
    let _e161 = climate;
    if ((_e158 == 4i) || (_e161 == 5i)) {
        return 16200f;
    }
    return 8500f;
}

fn referenceHeight() -> f32 {
    var local_3: f32;
    var local_4: f32;

    let _e146 = climate;
    if (_e146 == 2i) {
        local_4 = 57500f;
    } else {
        let _e150 = climate;
        if (_e150 == 3i) {
            local_3 = 81000f;
        } else {
            local_3 = 0f;
        }
        let _e156 = local_3;
        local_4 = _e156;
    }
    let _e158 = local_4;
    return _e158;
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
    let _e150 = n_6;
    pole = _e150.y;
    let _e154 = pole;
    jet = (0.21f * cos((_e154 * 14f)));
    let _e161 = pole;
    band = (0.1f * cos((_e161 * 23f)));
    let _e167 = speed_1;
    let _e169 = jet;
    let _e171 = band;
    v_2 = (_e167 * ((0.69f + _e169) + _e171));
    let _e175 = weatherTime;
    let _e176 = v_2;
    let _e178 = radius;
    phase = ((_e175 * _e176) / max(_e178, 1f));
    let _e183 = weatherTime;
    let _e184 = speed_1;
    let _e186 = radius;
    travel = ((_e183 * _e184) / max(_e186, 1f));
    let _e191 = travel;
    if (abs(_e191) > 1f) {
        {
            let _e195 = travel;
            let _e198 = travel;
            relative = (sign(_e195) * (1f + (sin(((abs(_e198) - 1f) * 1.6f)) / 1.6f)));
            let _e211 = travel;
            let _e213 = relative;
            let _e214 = jet;
            let _e215 = band;
            phase = ((0.69f * _e211) + (_e213 * (_e214 + _e215)));
        }
    }
    let _e219 = n_6;
    let _e220 = phase;
    let _e221 = spinY(_e219, _e220);
    p_12 = _e221;
    let _e223 = p_12;
    let _e226 = geology;
    let _e231 = phase;
    let _e234 = phase;
    let _e239 = field((((_e223 * 4.2f) + vec3(_e226.x)) + (1.6f * vec3<f32>(sin(_e231), 0.3f, cos(_e234)))));
    shear = _e239;
    let _e241 = shear;
    angle = ((_e241 - 0.51f) * 0.18f);
    let _e247 = p_12;
    let _e248 = angle;
    let _e249 = spinY(_e247, _e248);
    let _e251 = angle;
    return (_e249 + vec3<f32>(0f, (_e251 * 0.32f), 0f));
}

fn cloudField(p_13: vec3<f32>) -> f32 {
    var p_14: vec3<f32>;
    var a_8: f32;
    var q: vec3<f32>;
    var b_1: f32;
    var f_1: f32;

    p_14 = p_13;
    let _e148 = p_14;
    let _e151 = geology;
    let _e155 = field(((_e148 * 5.2f) + vec3(_e151.x)));
    a_8 = _e155;
    let _e157 = p_14;
    let _e159 = geology;
    let _e166 = a_8;
    q = ((_e157 * (21f + (_e159.z * 3f))) + vec3((1.29f * _e166)));
    let _e171 = q;
    let _e172 = field(_e171);
    b_1 = _e172;
    let _e175 = a_8;
    let _e178 = b_1;
    let _e182 = p_14;
    let _e185 = b_1;
    let _e190 = field(((_e182 * 80f) + vec3((_e185 * 2f))));
    f_1 = (((0.48f * _e175) + (0.32f * _e178)) + (0.2f * _e190));
    let _e194 = detail;
    if _e194 {
        {
            let _e195 = f_1;
            let _e197 = p_14;
            let _e200 = b_1;
            let _e205 = field(((_e197 * 330f) + vec3((_e200 * 1.6f))));
            f_1 = (_e195 + (0.108f * (_e205 - 0.48f)));
            let _e210 = f_1;
            let _e212 = p_14;
            let _e215 = a_8;
            let _e218 = field(((_e212 * 1200f) + vec3(_e215)));
            f_1 = (_e210 + (0.073f * (_e218 - 0.49f)));
        }
    }
    let _e223 = f_1;
    return _e223;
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
    let _e150 = n_8;
    let _e151 = n_8;
    w = (_e150 * _e151);
    let _e154 = w;
    let _e155 = w;
    w = (_e154 * _e155);
    let _e157 = w;
    let _e159 = w;
    let _e161 = w;
    let _e164 = w;
    w = (_e157 / vec3(max(0.001f, ((_e159.x + _e161.y) + _e164.z))));
    let _e170 = p_16;
    let _e172 = textureSample(pv_basins_texture, pv_basins_sampler, _e170.yz);
    x_3 = _e172.xyz;
    let _e175 = p_16;
    let _e177 = textureSample(pv_basins_texture, pv_basins_sampler, _e175.zx);
    y = _e177.xyz;
    let _e180 = p_16;
    let _e182 = textureSample(pv_basins_texture, pv_basins_sampler, _e180.xy);
    z_1 = _e182.xyz;
    let _e186 = x_3;
    let _e190 = (_e186.xy - vec2(0.5f));
    let _e194 = w;
    let _e197 = y;
    let _e202 = y;
    let _e207 = w;
    let _e211 = z_1;
    let _e215 = (_e211.xy - vec2(0.5f));
    let _e220 = w;
    grad = (((vec3<f32>(0f, _e190.x, _e190.y) * _e194.x) + (vec3<f32>((_e197.y - 0.5f), 0f, (_e202.x - 0.5f)) * _e207.y)) + (vec3<f32>(_e215.x, _e215.y, 0f) * _e220.z));
    let _e225 = grad;
    let _e226 = n_8;
    let _e227 = n_8;
    let _e228 = grad;
    let _e231 = (_e225 - (_e226 * dot(_e227, _e228)));
    let _e232 = w;
    let _e233 = x_3;
    let _e235 = y;
    let _e237 = z_1;
    return vec4<f32>(_e231.x, _e231.y, _e231.z, dot(_e232, vec3<f32>(_e233.z, _e235.z, _e237.z)));
}

fn coastline(n_9: vec3<f32>) -> vec2<f32> {
    var n_10: vec3<f32>;
    var seed: f32;
    var a_9: f32;
    var b_2: f32;
    var h: f32;
    var warmth: f32;

    n_10 = n_9;
    let _e148 = geology;
    seed = _e148.x;
    let _e152 = n_10;
    let _e154 = seed;
    let _e159 = noise3_(((3.13f * _e152) + vec3<f32>(_e154, 0f, 0f)));
    a_9 = _e159;
    let _e162 = n_10;
    let _e166 = seed;
    let _e168 = a_9;
    let _e172 = noise3_(((7.21f * _e162.yzx) + vec3<f32>(0f, _e166, (1.86f * _e168))));
    b_2 = _e172;
    let _e175 = a_9;
    let _e178 = b_2;
    let _e183 = n_10;
    let _e187 = b_2;
    let _e190 = seed;
    let _e193 = noise3_(((18.9f * _e183.zxy) + vec3<f32>((2f * _e187), 0f, _e190)));
    let _e198 = n_10;
    let _e200 = seed;
    let _e203 = b_2;
    let _e207 = noise3_(((52f * _e198) + vec3<f32>(_e200, 0f, (4f * _e203))));
    let _e212 = n_10;
    let _e215 = seed;
    let _e220 = noise3_(((224f * _e212.xzy) + vec3<f32>(_e215, 0f, 0f)));
    h = (((((0.55f * _e175) + (0.257f * _e178)) + (0.125f * _e193)) + (0.053f * _e207)) + (0.015f * _e220));
    let _e225 = n_10;
    let _e227 = coastParams;
    let _e233 = n_10;
    warmth = ((0.74f * dot(_e225.xz, _e227.xy)) + (0.26f * (1f - abs(_e233.y))));
    let _e240 = h;
    let _e241 = coastParams;
    let _e244 = geology;
    let _e246 = warmth;
    let _e249 = b_2;
    return vec2<f32>((_e240 - _e241.z), ((_e244.z - _e246) + (0.31f * (_e249 - 0.5f))));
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
    let _e169 = tint;
    texTint = pow(_e169, vec3(0.4545f));
    let _e174 = p_18;
    base = normalize(_e174);
    let _e177 = base;
    let _e182 = geology;
    q_1 = (_e177 + (vec3<f32>(3.17f, 6.45f, 17.1f) * _e182.x));
    let _e190 = cartography;
    if _e190 {
        let _e191 = uv_7;
        let _e192 = readMap(pv_albedo_texture, pv_albedo_sampler, _e191);
        local_5 = _e192;
    } else {
        local_5 = vec4(0f);
    }
    let _e196 = local_5;
    plate = _e196;
    let _e198 = q_1;
    let _e201 = field((_e198 * 4.71f));
    terrain = _e201;
    let _e203 = q_1;
    let _e206 = terrain;
    let _e211 = field(((_e203 * 39f) + vec3((_e206 * 2.3f))));
    rock = _e211;
    let _e213 = n_12;
    let _e214 = base;
    let _e220 = geology;
    let _e224 = grooves(_e213, ((_e214 * vec3<f32>(0.71f, 0.91f, 0.68f)) + vec3(_e220.x)));
    crater = _e224;
    let _e226 = detail;
    if _e226 {
        {
            let _e227 = n_12;
            let _e228 = base;
            let _e231 = geology;
            let _e235 = grooves(_e227, ((_e228 * 6.3f) + vec3(_e231.x)));
            small = _e235;
            let _e237 = crater;
            let _e239 = crater;
            let _e242 = small;
            let _e245 = (_e239.xyz + (0.52f * _e242.xyz));
            crater.x = _e245.x;
            crater.y = _e245.y;
            crater.z = _e245.z;
            let _e253 = crater;
            let _e256 = small;
            crater.w = (_e253.w + (0.35f * (_e256.w - 0.62f)));
        }
    }
    let _e263 = terrain;
    let _e268 = rock;
    let _e274 = crater;
    high = (((0.166f * (_e263 - 0.51f)) + (0.116f * (_e268 - 0.5f))) + (0.195f * (_e274.w - 0.63f)));
    let _e281 = geology;
    bright = _e281.y;
    let _e284 = texTint;
    let _e286 = high;
    unseen = (_e284 * (0.649f + (_e286 * 2.1f)));
    let _e292 = climate;
    if (_e292 == 4i) {
        let _e299 = high;
        unseen = (vec3<f32>(0.615f, 0.513f, 0.47f) + vec3((_e299 * 0.59f)));
    }
    let _e304 = climate;
    if (_e304 == 5i) {
        let _e311 = high;
        unseen = (vec3<f32>(0.51f, 0.523f, 0.464f) + vec3((_e311 * 0.77f)));
    }
    let _e316 = plate;
    let _e318 = bright;
    measured = (_e316.xyz * _e318);
    let _e321 = climate;
    if (_e321 == 0i) {
        let _e324 = measured;
        let _e325 = texTint;
        measured = (_e324 * mix(_e325, vec3(1f), vec3(0.66f)));
    }
    let _e332 = climate;
    if (_e332 == 1i) {
        let _e335 = measured;
        let _e340 = measured;
        measured = mix(_e335, (vec3<f32>(0.85f, 0.51f, 0.28f) * dot(_e340, vec3<f32>(0.72f, 0.49f, 0.2f))), vec3(0.23f));
    }
    let _e350 = climate;
    if (_e350 == 2i) {
        let _e353 = measured;
        measured = (_e353 * vec3<f32>(0.92f, 0.74f, 0.55f));
    }
    let _e359 = climate;
    if (_e359 == 3i) {
        let _e368 = plate;
        measured = (vec3<f32>(0.87f, 0.61f, 0.29f) * (0.13f + (0.74f * _e368.x)));
    }
    let _e373 = unseen;
    let _e374 = measured;
    let _e375 = plate;
    color = mix(_e373, _e374, vec3(_e375.w));
    let _e379 = crater;
    let _e383 = plate;
    slope = (_e379.xyz * mix(1.19f, 0.095f, _e383.w));
    let _e387 = geology;
    let _e391 = plate;
    if ((_e387.y > 1.3f) && (_e391.w < 0.5f)) {
        {
            let _e396 = q_1;
            let _e399 = terrain;
            let _e402 = field(((_e396 * 8f) + vec3(_e399)));
            fault = abs((_e402 - 0.53f));
            let _e407 = color;
            let _e414 = fault;
            color = (_e407 + ((vec3<f32>(0.119f, 0.132f, 0.151f) * smoothstep(0f, 0.012f, _e414)) - vec3(0.065f)));
        }
    }
    let _e421 = detail;
    if _e421 {
        {
            let _e422 = q_1;
            let _e425 = terrain;
            let _e428 = field(((_e422 * 452f) + vec3(_e425)));
            grit = _e428;
            let _e433 = distanceToGround_1;
            nearBlend = (1f - smoothstep(0.027f, 0.37f, _e433));
            let _e437 = color;
            let _e439 = grit;
            let _e443 = nearBlend;
            let _e446 = q_1;
            let _e449 = rock;
            let _e452 = field(((_e446 * 3900f) + vec3(_e449)));
            color = (_e437 + vec3(((0.075f * (_e439 - 0.5f)) + ((_e443 * 0.093f) * (_e452 - 0.5f)))));
            let _e459 = nearBlend;
            if (_e459 > 0.04f) {
                let _e462 = slope;
                let _e464 = n_12;
                let _e465 = base;
                let _e468 = geology;
                let _e472 = grooves(_e464, ((_e465 * 96f) + vec3(_e468.x)));
                let _e475 = nearBlend;
                slope = (_e462 + ((0.56f * _e472.xyz) * _e475));
            }
        }
    }
    let _e481 = geology;
    if (_e481.w > 0f) {
        lamp_2 = vec3<f32>(1f, 0.87f, 0.792f);
    }
    let _e489 = climate;
    if (_e489 == 7i) {
        {
            let _e492 = base;
            let _e493 = coastline(_e492);
            shore = _e493;
            let _e498 = shore;
            land = smoothstep(-0.002f, 0.003f, _e498.x);
            let _e505 = shore;
            freeze = smoothstep(-0.036f, 0.016f, _e505.y);
            let _e512 = coastParams;
            dry = (1f - smoothstep(0.373f, 0.555f, _e512.z));
            let _e525 = geology;
            let _e527 = sat(_e525.z);
            ocean = mix(vec3<f32>(0.012f, 0.053f, 0.122f), vec3<f32>(0.014f, 0.126f, 0.177f), vec3(_e527));
            let _e534 = shore;
            shelf = smoothstep(-0.046f, 0.003f, _e534.x);
            let _e538 = ocean;
            let _e543 = shelf;
            ocean = mix(_e538, vec3<f32>(0.071f, 0.475f, 0.526f), vec3((_e543 * 0.67f)));
            let _e557 = shore;
            let _e563 = terrain;
            let _e568 = sat(((0.22f + (_e557.x * 2.7f)) + (0.61f * (_e563 - 0.46f))));
            plains = mix(vec3<f32>(0.112f, 0.166f, 0.136f), vec3<f32>(0.491f, 0.391f, 0.283f), vec3(_e568));
            let _e572 = plains;
            let _e578 = rock;
            let _e584 = dry;
            plains = mix(_e572, (vec3<f32>(0.67f, 0.415f, 0.213f) + vec3((0.24f * (_e578 - 0.5f)))), vec3((_e584 * 0.85f)));
            let _e589 = plains;
            let _e594 = rock;
            let _e599 = crater;
            plains = (_e589 + ((vec3<f32>(0.202f, 0.142f, 0.089f) * (_e594 - 0.54f)) + vec3((0.095f * (_e599.w - 0.58f)))));
            let _e611 = plains;
            let _e614 = shore;
            plains = mix(vec3<f32>(0.725f, 0.618f, 0.453f), _e611, vec3(smoothstep(0f, 0.012f, _e614.x)));
            let _e623 = high;
            let _e627 = rock;
            ice = ((vec3<f32>(0.773f, 0.864f, 0.921f) + vec3(_e623)) + vec3((0.235f * (_e627 - 0.47f))));
            let _e638 = ice;
            let _e642 = shore;
            ice = mix(vec3<f32>(0.301f, 0.537f, 0.622f), _e638, vec3(smoothstep(-0.022f, 0.032f, _e642.y)));
            let _e647 = ocean;
            let _e648 = plains;
            let _e649 = land;
            let _e652 = ice;
            let _e653 = freeze;
            color = mix(mix(_e647, _e648, vec3(_e649)), _e652, vec3(_e653));
            let _e656 = slope;
            let _e658 = land;
            let _e659 = freeze;
            slope = (_e656 * (0.25f * max(_e658, _e659)));
            let _e663 = light;
            let _e664 = view_1;
            h_1 = normalize((_e663 + _e664));
            let _e669 = land;
            let _e672 = freeze;
            let _e676 = n_12;
            let _e677 = h_1;
            glint = ((((1f - _e669) * (1f - _e672)) * pow(max(0f, dot(_e676, _e677)), 175f)) * vec3<f32>(0.79f, 0.65f, 0.41f));
        }
    }
    let _e688 = climate;
    if (_e688 == 6i) {
        {
            let _e692 = terrain;
            let _e695 = rock;
            let _e700 = mu_1;
            sea = (((0.68f * _e692) + (0.32f * _e695)) - (0.19f * max(0f, _e700)));
            let _e706 = q_1;
            let _e710 = terrain;
            let _e714 = field(((_e706 * 14f) + vec3((1.8f * _e710))));
            let _e717 = q_1;
            let _e720 = rock;
            let _e723 = field(((_e717 * 52f) + vec3(_e720)));
            fissure = ((0.55f * _e714) + (0.45f * _e723));
            let _e730 = fissure;
            lines = (1f - smoothstep(0.001f, 0.018f, abs((_e730 - 0.48f))));
            let _e740 = sea;
            let _e744 = lines;
            let _e747 = sat(((1f - smoothstep(0.198f, 0.482f, _e740)) + (0.29f * _e744)));
            lava = _e747;
            let _e757 = lava;
            hot = mix(vec3<f32>(0.74f, 0.055f, 0.003f), vec3<f32>(1.23f, 0.76f, 0.176f), vec3(pow(_e757, 2.4f)));
            let _e763 = hot;
            let _e764 = lava;
            let _e771 = mu_1;
            emission = ((_e763 * _e764) * (0.42f + (0.76f * smoothstep(-0.32f, 0.68f, _e771))));
            let _e780 = high;
            color = (vec3<f32>(0.165f, 0.102f, 0.069f) + vec3((_e780 * 0.65f)));
            let _e785 = slope;
            slope = (_e785 * 0.43f);
        }
    }
    let _e788 = n_12;
    let _e789 = slope;
    normal = normalize((_e788 - _e789));
    let _e794 = normal;
    let _e795 = light;
    shade = max(0f, dot(_e794, _e795));
    let _e802 = mu_1;
    absorb = smoothstep(-0.067f, 0.095f, _e802);
    let _e806 = n_12;
    let _e807 = view_1;
    visible_1 = max(0.04f, dot(_e806, _e807));
    let _e812 = shade;
    let _e816 = shade;
    let _e819 = visible_1;
    let _e820 = shade;
    moonlight = ((0.61f * sqrt(_e812)) + ((0.46f * _e816) / max(0.19f, (_e819 + _e820))));
    let _e828 = absorb;
    let _e830 = moonlight;
    let _e832 = lightFraction_1;
    contrast = (0.045f + (((0.955f * _e828) * _e830) * _e832));
    let _e838 = color;
    let _e840 = lamp_2;
    let _e841 = contrast;
    lit = (max(vec3(0f), _e838) * ((_e840 * _e841) + vec3<f32>(0.008f, 0.015f, 0.029f)));
    let _e853 = n_12;
    let _e854 = dawnLight;
    let _e857 = normal;
    let _e858 = dawnLight;
    let _e864 = sat(((dot(_e857, _e858) * 0.94f) + 0.06f));
    dawn = (smoothstep(-0.13f, 0.14f, dot(_e853, _e854)) * sqrt(_e864));
    let _e868 = lit;
    let _e871 = color;
    let _e873 = dawnColor;
    let _e875 = dawn;
    lit = (_e868 + ((max(vec3(0f), _e871) * _e873) * _e875));
    let _e878 = lit;
    let _e879 = emission;
    let _e881 = glint;
    let _e882 = lightFraction_1;
    let _e885 = artificial;
    let _e888 = color;
    return (((_e878 + _e879) + (_e881 * _e882)) + ((_e885 * 0.042f) * _e888));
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
    let _e160 = scaleH();
    h_2 = _e160;
    let _e162 = referenceHeight();
    ref_ = _e162;
    let _e164 = skyColor();
    gold = _e164;
    let _e169 = mu_3;
    let _e171 = lightFraction_3;
    day = (smoothstep(-0.19f, 0.25f, _e169) * _e171);
    let _e174 = rd_1;
    let _e175 = n_14;
    let _e178 = sat(-(dot(_e174, _e175)));
    facing = _e178;
    let _e182 = facing;
    path = (1f / max(0.038f, _e182));
    let _e186 = climate;
    let _e189 = climate;
    if ((_e186 == 4i) || (_e189 == 5i)) {
        local_8 = 0.0049f;
    } else {
        let _e194 = climate;
        if (_e194 == 1i) {
            local_7 = 0.058f;
        } else {
            let _e198 = climate;
            if (_e198 == 7i) {
                local_6 = 0.121f;
            } else {
                local_6 = 0.855f;
            }
            let _e204 = local_6;
            local_7 = _e204;
        }
        let _e206 = local_7;
        local_8 = _e206;
    }
    let _e208 = local_8;
    scale_4 = _e208;
    let _e211 = scale_4;
    let _e213 = path;
    let _e215 = distanceToGround_3;
    let _e216 = radius;
    let _e218 = h_2;
    let _e219 = path;
    let _e224 = sat(((_e215 * _e216) / ((_e218 * _e219) + 0.1f)));
    opacity = (1f - exp(((-(_e211) * _e213) * _e224)));
    let _e229 = gold;
    let _e234 = climate;
    if (_e234 == 3i) {
        local_10 = 0.36f;
    } else {
        let _e238 = climate;
        if (_e238 == 7i) {
            local_9 = 0.27f;
        } else {
            local_9 = 0.08f;
        }
        let _e244 = local_9;
        local_10 = _e244;
    }
    let _e246 = local_10;
    rim = mix(_e229, vec3<f32>(0.69f, 0.759f, 0.92f), vec3(_e246));
    let _e250 = rim;
    let _e254 = mu_3;
    let _e261 = day;
    lightColor = (_e250 * ((0.053f + (0.922f * pow(max(0f, _e254), 0.46f))) + (0.085f * _e261)));
    let _e266 = p_20;
    let _e267 = n_14;
    let _e268 = rd_1;
    let _e270 = mu_3;
    let _e271 = lightFraction_3;
    let _e272 = uv_9;
    let _e273 = distanceToGround_3;
    let _e274 = groundColor(_e266, _e267, -(_e268), _e270, _e271, _e272, _e273);
    let _e275 = lightColor;
    let _e276 = opacity;
    return mix(_e274, _e275, vec3(_e276));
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
    let _e154 = weatherTime;
    phase_1 = fract((_e154 / 36000f));
    let _e159 = point_3;
    n_15 = normalize(_e159);
    let _e162 = climate;
    if (_e162 == 2i) {
        local_13 = -102f;
    } else {
        let _e167 = climate;
        if (_e167 == 3i) {
            local_12 = 87f;
        } else {
            let _e171 = climate;
            if (_e171 == 1i) {
                local_11 = 34f;
            } else {
                local_11 = 44f;
            }
            let _e177 = local_11;
            local_12 = _e177;
        }
        let _e179 = local_12;
        local_13 = _e179;
    }
    let _e181 = local_13;
    speed_2 = _e181;
    let _e183 = n_15;
    let _e184 = speed_2;
    let _e185 = tradewinds(_e183, _e184);
    drift = _e185;
    let _e187 = drift;
    let _e188 = cloudField(_e187);
    layer = _e188;
    let _e197 = climate;
    if (_e197 == 2i) {
        {
            let _e200 = drift;
            let _e202 = uvmap(normalize(_e200));
            let _e203 = readMap(pv_venusClouds_texture, pv_venusClouds_sampler, _e202);
            plate_1 = _e203.xyz;
            let _e206 = plate_1;
            luminance = (((_e206.y - 0.68f) * 1.27f) + 0.79f);
            let _e215 = plate_1;
            let _e220 = luminance;
            let _e226 = layer;
            col = (mix(_e215, (vec3<f32>(1f, 0.876f, 0.65f) * _e220), vec3(0.63f)) + vec3((0.28f * (_e226 - 0.51f))));
            alpha = 0.995f;
        }
    } else {
        let _e233 = climate;
        if (_e233 == 3i) {
            {
                let _e236 = n_15;
                latitude = abs(_e236.y);
                let _e240 = n_15;
                let _e242 = tradewinds(_e240, 36f);
                let _e245 = cloudField((_e242 * 1.6f));
                veil = _e245;
                let _e256 = layer;
                let _e259 = latitude;
                col = mix(vec3<f32>(0.92f, 0.552f, 0.207f), vec3<f32>(0.984f, 0.773f, 0.404f), vec3(((0.58f * _e256) + (0.26f * _e259))));
                let _e264 = col;
                let _e266 = veil;
                let _e271 = n_15;
                let _e275 = layer;
                col = (_e264 + vec3(((0.158f * (_e266 - 0.48f)) + (0.018f * cos(((_e271.y * 24f) + _e275))))));
                let _e282 = col;
                let _e289 = latitude;
                col = mix(_e282, vec3<f32>(0.5f, 0.616f, 0.715f), vec3((smoothstep(0.72f, 1f, _e289) * 0.49f)));
                let _e297 = layer;
                alpha = (0.85f + (0.14f * _e297));
            }
        } else {
            let _e300 = climate;
            if (_e300 == 1i) {
                {
                    let _e303 = n_15;
                    jet_1 = pow(abs(_e303.y), 3f);
                    let _e312 = layer;
                    let _e314 = jet_1;
                    alpha = (0.4f * smoothstep(0.525f, 0.688f, (_e312 + (0.072f * _e314))));
                    let _e321 = n_15;
                    let _e326 = tradewinds((_e321 * 1.11f), -16f);
                    let _e327 = cloudField(_e326);
                    dust = smoothstep(0.58f, 0.725f, _e327);
                    let _e330 = col;
                    let _e335 = dust;
                    col = mix(_e330, vec3<f32>(0.887f, 0.578f, 0.311f), vec3(_e335));
                    let _e338 = alpha;
                    let _e339 = dust;
                    alpha = (_e338 + (_e339 * 0.19f));
                }
            } else {
                {
                    let _e343 = n_15;
                    let _e347 = tradewinds((_e343 * 1.34f), 92f);
                    let _e348 = cloudField(_e347);
                    cirrus = _e348;
                    let _e350 = coastParams;
                    let _e354 = mu_5;
                    veil_1 = (_e350.w + (0.064f * pow(max(0f, _e354), 7f)));
                    let _e364 = layer;
                    let _e365 = veil_1;
                    let _e372 = cirrus;
                    let _e373 = veil_1;
                    let _e378 = sat(((0.97f * smoothstep(0.468f, 0.648f, (_e364 + _e365))) + (0.36f * smoothstep(0.56f, 0.672f, (_e372 + _e373)))));
                    alpha = _e378;
                    let _e389 = layer;
                    col = mix(vec3<f32>(0.69f, 0.684f, 0.699f), vec3<f32>(0.994f, 0.958f, 0.943f), vec3(smoothstep(0.41f, 0.72f, _e389)));
                }
            }
        }
    }
    let _e396 = mu_5;
    day_1 = smoothstep(-0.122f, 0.125f, _e396);
    let _e399 = col;
    let _e401 = sun_1;
    let _e402 = day_1;
    let _e406 = mu_5;
    let _e407 = sat(_e406);
    radiance = (_e399 * (0.028f + ((_e401 * _e402) * (0.248f + (0.77f * sqrt(_e407))))));
    let _e415 = radiance;
    let _e423 = mu_5;
    let _e428 = sun_1;
    radiance = (_e415 + ((vec3<f32>(0.31f, 0.095f, 0.044f) * (1f - smoothstep(0.01f, 0.162f, abs(_e423)))) * _e428));
    let _e431 = radiance;
    let _e432 = alpha;
    let _e433 = thickness_1;
    return vec4<f32>(_e431.x, _e431.y, _e431.z, (_e432 * _e433));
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
    let _e154 = size_2;
    if (_e154.x <= 0f) {
        return 0f;
    }
    let _e159 = source_1;
    let _e160 = eye;
    let _e161 = size_2;
    toStar = (_e159 - (_e160 * _e161.y));
    let _e166 = rd_3;
    let _e167 = toStar;
    if (dot(_e166, _e167) <= 0f) {
        return 0f;
    }
    let _e172 = size_2;
    let _e176 = pixel_1;
    edge = max((_e172.x * 0.042f), (_e176 * 0.77f));
    let _e183 = size_2;
    let _e185 = edge;
    let _e190 = size_2;
    let _e192 = edge;
    let _e194 = rd_3;
    let _e195 = toStar;
    return (1f - smoothstep(max(0f, (_e183.x - (_e185 * 0.4f))), (_e190.x + _e192), length(cross(_e194, _e195))));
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

    let _e146 = vRay_1;
    ray_5 = normalize(_e146);
    let _e149 = ray_5;
    clipStars(_e149);
    let _e150 = ray_5;
    let _e151 = modelSpace(_e150);
    rd_4 = _e151;
    let _e153 = climate;
    if (_e153 == 7i) {
        let _e156 = rd_4;
        let _e157 = dpdx(_e156);
        let _e159 = rd_4;
        let _e160 = pv_dFdy_2(_e159);
        local_14 = max(length(_e157), length(_e160));
    } else {
        local_14 = 0f;
    }
    let _e165 = local_14;
    pixel_2 = _e165;
    let _e167 = rd_4;
    let _e169 = flatten;
    dir = (_e167 * vec3<f32>(1f, _e169, 1f));
    let _e174 = eye;
    let _e175 = dir;
    q_2 = dot(_e174, _e175);
    let _e178 = dir;
    let _e179 = dir;
    a_10 = dot(_e178, _e179);
    let _e185 = q_2;
    let _e186 = q_2;
    let _e188 = a_10;
    let _e189 = c_1;
    disc = ((_e185 * _e186) - (_e188 * _e189));
    let _e193 = c_1;
    if (_e193 > 1f) {
        {
            let _e196 = moment;
            let _e197 = vScreen_1;
            let _e203 = vRay_1;
            angular = ((_e196 * vec3<f32>(_e197.x, _e197.y, 1f)) / vec3(length(_e203)));
            let _e207 = a_10;
            let _e208 = angular;
            let _e209 = angular;
            disc = (_e207 - dot(_e208, _e209));
        }
    }
    let _e212 = airTop;
    air = (_e212 > 0f);
    let _e216 = disc;
    let _e219 = q_2;
    let _e223 = c_1;
    hit = (((_e216 >= 0f) && (_e219 < 0f)) && (_e223 >= 0f));
    let _e229 = q_2;
    if (_e229 < 0f) {
        let _e233 = disc;
        let _e234 = a_10;
        local_15 = (1f - (_e233 / _e234));
    } else {
        let _e237 = c_1;
        local_15 = (_e237 + 1f);
    }
    let _e241 = local_15;
    closest = sqrt(max(0f, _e241));
    let _e246 = closest;
    let _e249 = radius;
    limb = max(0f, ((_e246 - 1f) * _e249));
    let _e253 = referenceHeight();
    ref_1 = _e253;
    let _e255 = scaleH();
    h_3 = _e255;
    let _e257 = air;
    if _e257 {
        let _e258 = airTop;
        let _e259 = ref_1;
        let _e261 = h_3;
        local_16 = min(_e258, (_e259 + (8f * _e261)));
    } else {
        local_16 = 0f;
    }
    let _e267 = local_16;
    skyTop = _e267;
    let _e269 = hit;
    let _e271 = air;
    let _e273 = limb;
    let _e274 = skyTop;
    if (!(_e269) && (!(_e271) || (_e273 > _e274))) {
        discard;
    }
    let _e278 = hit;
    if _e278 {
        let _e279 = c_1;
        let _e280 = q_2;
        let _e283 = disc;
        local_17 = (_e279 / (-(_e280) + sqrt(max(0f, _e283))));
    } else {
        let _e289 = q_2;
        let _e291 = a_10;
        local_17 = max(0f, (-(_e289) / _e291));
    }
    let _e295 = local_17;
    d_2 = _e295;
    let _e297 = c_1;
    let _e300 = q_2;
    if ((_e297 > 1f) && (_e300 < 0f)) {
        let _e304 = dir;
        let _e305 = angular;
        let _e308 = disc;
        let _e311 = dir;
        let _e314 = a_10;
        local_18 = ((cross(_e304, _e305) - (sqrt(max(0f, _e308)) * _e311)) / vec3(_e314));
    } else {
        let _e317 = eye;
        let _e318 = d_2;
        let _e319 = dir;
        local_18 = (_e317 + (_e318 * _e319));
    }
    let _e323 = local_18;
    p_21 = _e323;
    let _e325 = p_21;
    let _e327 = flatten;
    n_16 = normalize((_e325 * vec3<f32>(1f, _e327, 1f)));
    let _e333 = n_16;
    let _e334 = light;
    mu_6 = dot(_e333, _e334);
    let _e337 = p_21;
    let _e340 = flatten;
    let _e345 = illumination((_e337 * vec3<f32>(1f, (1f / _e340), 1f)));
    solar = _e345;
    let _e347 = p_21;
    let _e349 = uvmap(normalize(_e347));
    uv_10 = _e349;
    let _e354 = hit;
    if _e354 {
        local_19 = 1f;
    } else {
        local_19 = 0f;
    }
    let _e358 = local_19;
    alpha_1 = _e358;
    let _e360 = hit;
    if _e360 {
        {
            let _e361 = air;
            if _e361 {
                let _e362 = rd_4;
                let _e363 = p_21;
                let _e364 = n_16;
                let _e365 = uv_10;
                let _e366 = d_2;
                let _e367 = mu_6;
                let _e368 = solar;
                let _e369 = windsAndHaze(_e362, _e363, _e364, _e365, _e366, _e367, _e368);
                local_20 = _e369;
            } else {
                let _e370 = p_21;
                let _e371 = n_16;
                let _e372 = rd_4;
                let _e374 = mu_6;
                let _e375 = solar;
                let _e376 = uv_10;
                let _e377 = d_2;
                let _e378 = groundColor(_e370, _e371, -(_e372), _e374, _e375, _e376, _e377);
                local_20 = _e378;
            }
            let _e380 = local_20;
            col_1 = _e380;
        }
    }
    let _e381 = air;
    if _e381 {
        {
            let _e384 = solar;
            let _e388 = mu_6;
            sun_2 = (_e384 * smoothstep(-0.23f, 0.23f, _e388));
            let _e392 = skyColor();
            haze = _e392;
            let _e394 = climate;
            if (_e394 == 3i) {
                local_23 = vec3<f32>(0.327f, 0.663f, 1f);
            } else {
                let _e401 = climate;
                if (_e401 == 2i) {
                    local_22 = vec3<f32>(1f, 0.873f, 0.665f);
                } else {
                    let _e408 = climate;
                    if (_e408 == 1i) {
                        local_21 = vec3<f32>(0.704f, 0.709f, 0.936f);
                    } else {
                        local_21 = vec3<f32>(0.196f, 0.526f, 1f);
                    }
                    let _e420 = local_21;
                    local_22 = _e420;
                }
                let _e422 = local_22;
                local_23 = _e422;
            }
            let _e424 = local_23;
            rim_1 = _e424;
            let _e426 = climate;
            let _e429 = climate;
            if ((_e426 == 4i) || (_e429 == 5i)) {
                local_26 = 0.3f;
            } else {
                let _e434 = climate;
                if (_e434 == 1i) {
                    local_25 = 1.38f;
                } else {
                    let _e438 = climate;
                    if (_e438 == 7i) {
                        local_24 = 4.5f;
                    } else {
                        local_24 = 6.4f;
                    }
                    let _e444 = local_24;
                    local_25 = _e444;
                }
                let _e446 = local_25;
                local_26 = _e446;
            }
            let _e448 = local_26;
            limbScale = _e448;
            let _e450 = hit;
            if !(_e450) {
                {
                    let _e453 = limb;
                    let _e454 = ref_1;
                    let _e457 = h_3;
                    level = (max(0f, (_e453 - _e454)) / _e457);
                    let _e461 = limbScale;
                    let _e463 = level;
                    let _e471 = sun_2;
                    let _e478 = level;
                    alpha_1 = (((1f - exp((-(_e461) * exp(-(_e463))))) * (0.3f + (0.7f * _e471))) * (1f - smoothstep(6.6f, 8f, _e478)));
                    let _e482 = haze;
                    let _e483 = rim_1;
                    let _e486 = level;
                    col_1 = mix(_e482, _e483, vec3(smoothstep(0.1f, 2.4f, _e486)));
                    let _e490 = col_1;
                    let _e493 = sun_2;
                    col_1 = (_e490 * (0.08f + (0.96f * _e493)));
                    let _e497 = col_1;
                    let _e505 = mu_6;
                    let _e512 = level;
                    col_1 = (_e497 + ((vec3<f32>(0.73f, 0.172f, 0.028f) * (1f - smoothstep(0.038f, 0.17f, abs((_e505 + 0.027f))))) * exp((-(_e512) * 0.58f))));
                    let _e519 = q_2;
                    if (_e519 > 0f) {
                        let _e522 = alpha_1;
                        let _e525 = skyTop;
                        let _e526 = altitude;
                        alpha_1 = (_e522 * (1f - smoothstep(0f, _e525, _e526)));
                    }
                }
            }
            let _e530 = climate;
            let _e533 = climate;
            if ((_e530 != 4i) && (_e533 != 5i)) {
                {
                    let _e537 = climate;
                    if (_e537 == 1i) {
                        local_29 = 23400f;
                    } else {
                        let _e541 = climate;
                        if (_e541 == 2i) {
                            local_28 = 67100f;
                        } else {
                            let _e545 = climate;
                            if (_e545 == 3i) {
                                local_27 = 84000f;
                            } else {
                                local_27 = 8800f;
                            }
                            let _e551 = local_27;
                            local_28 = _e551;
                        }
                        let _e553 = local_28;
                        local_29 = _e553;
                    }
                    let _e555 = local_29;
                    roof = _e555;
                    let _e558 = roof;
                    let _e559 = radius;
                    shell = (1f + (_e558 / _e559));
                    let _e563 = disc;
                    let _e564 = a_10;
                    let _e565 = shell;
                    let _e566 = shell;
                    gap = (_e563 + (_e564 * ((_e565 * _e566) - 1f)));
                    let _e573 = gap;
                    if (_e573 > 0f) {
                        {
                            let _e576 = altitude;
                            let _e577 = roof;
                            under = (_e576 < _e577);
                            let _e580 = under;
                            if _e580 {
                                local_30 = 1f;
                            } else {
                                local_30 = -1f;
                            }
                            let _e585 = local_30;
                            side = _e585;
                            let _e587 = q_2;
                            let _e589 = side;
                            let _e590 = gap;
                            let _e594 = a_10;
                            t = ((-(_e587) + (_e589 * sqrt(_e590))) / _e594);
                            let _e597 = t;
                            let _e600 = hit;
                            let _e602 = t;
                            let _e603 = d_2;
                            if ((_e597 > 0f) && (!(_e600) || (_e602 < _e603))) {
                                {
                                    let _e607 = c_1;
                                    if (_e607 > 1f) {
                                        let _e610 = dir;
                                        let _e611 = angular;
                                        let _e613 = side;
                                        let _e614 = gap;
                                        let _e617 = dir;
                                        let _e620 = a_10;
                                        local_31 = ((cross(_e610, _e611) + ((_e613 * sqrt(_e614)) * _e617)) / vec3(_e620));
                                    } else {
                                        let _e623 = eye;
                                        let _e624 = t;
                                        let _e625 = dir;
                                        local_31 = (_e623 + (_e624 * _e625));
                                    }
                                    let _e629 = local_31;
                                    cp = _e629;
                                    let _e631 = cp;
                                    cn = normalize(_e631);
                                    let _e635 = climate;
                                    if (_e635 == 3i) {
                                        local_33 = 26000f;
                                    } else {
                                        let _e639 = climate;
                                        if (_e639 == 2i) {
                                            local_32 = 9200f;
                                        } else {
                                            local_32 = 2200f;
                                        }
                                        let _e645 = local_32;
                                        local_33 = _e645;
                                    }
                                    let _e647 = local_33;
                                    let _e648 = altitude;
                                    let _e649 = roof;
                                    transition = smoothstep(0f, _e647, abs((_e648 - _e649)));
                                    let _e654 = cp;
                                    let _e655 = cn;
                                    let _e656 = light;
                                    let _e658 = solar;
                                    let _e659 = transition;
                                    let _e662 = gap;
                                    let _e665 = clouds(_e654, dot(_e655, _e656), _e658, (_e659 * smoothstep(0f, 0.0004f, _e662)));
                                    cover = _e665;
                                    let _e668 = cover;
                                    clearSky = (1f - _e668.w);
                                    let _e671 = alpha_1;
                                    let _e673 = alpha_1;
                                    let _e675 = cover;
                                    combined = (_e671 + ((1f - _e673) * _e675.w));
                                    let _e680 = col_1;
                                    let _e681 = cover;
                                    let _e683 = cover;
                                    let _e686 = combined;
                                    col_1 = mix(_e680, _e681.xyz, vec3((_e683.w / max(0.001f, _e686))));
                                    let _e691 = combined;
                                    alpha_1 = _e691;
                                }
                            }
                        }
                    }
                }
            }
            let _e692 = altitude;
            let _e693 = skyTop;
            if (_e692 < _e693) {
                {
                    let _e695 = eye;
                    zenith = normalize(_e695);
                    let _e698 = zenith;
                    let _e699 = rd_4;
                    lift = dot(_e698, _e699);
                    let _e702 = zenith;
                    let _e703 = light;
                    day_2 = dot(_e702, _e703);
                    let _e709 = day_2;
                    let _e711 = solar;
                    sunHeight = (smoothstep(-0.114f, 0.35f, _e709) * _e711);
                    let _e714 = climate;
                    let _e717 = climate;
                    trace = ((_e714 == 4i) || (_e717 == 5i));
                    let _e722 = trace;
                    if _e722 {
                        local_36 = 0.118f;
                    } else {
                        let _e724 = climate;
                        if (_e724 == 1i) {
                            local_35 = 0.818f;
                        } else {
                            let _e728 = climate;
                            let _e731 = climate;
                            if ((_e728 == 2i) || (_e731 == 3i)) {
                                local_34 = 1f;
                            } else {
                                local_34 = 0.997f;
                            }
                            let _e738 = local_34;
                            local_35 = _e738;
                        }
                        let _e740 = local_35;
                        local_36 = _e740;
                    }
                    let _e742 = local_36;
                    amount = _e742;
                    let _e744 = amount;
                    let _e746 = ref_1;
                    let _e748 = h_3;
                    let _e751 = ref_1;
                    let _e753 = h_3;
                    let _e756 = altitude;
                    below = (_e744 * (1f - smoothstep((_e746 - (0.15f * _e748)), (_e751 + (3.51f * _e753)), _e756)));
                    let _e761 = climate;
                    let _e764 = climate;
                    if ((_e761 == 2i) || (_e764 == 3i)) {
                        local_37 = 1f;
                    } else {
                        local_37 = 0f;
                    }
                    let _e771 = local_37;
                    overcast = _e771;
                    let _e774 = lift;
                    horizon = exp((-(max(0f, _e774)) * 3.3f));
                    let _e781 = climate;
                    if (_e781 == 1i) {
                        local_40 = vec3<f32>(0.75f, 0.45f, 0.278f);
                    } else {
                        let _e788 = climate;
                        if (_e788 == 2i) {
                            local_39 = vec3<f32>(0.809f, 0.47f, 0.128f);
                        } else {
                            let _e795 = climate;
                            if (_e795 == 3i) {
                                local_38 = vec3<f32>(0.591f, 0.303f, 0.098f);
                            } else {
                                local_38 = vec3<f32>(0.128f, 0.338f, 0.615f);
                            }
                            let _e807 = local_38;
                            local_39 = _e807;
                        }
                        let _e809 = local_39;
                        local_40 = _e809;
                    }
                    let _e811 = local_40;
                    upColor = _e811;
                    let _e813 = upColor;
                    let _e814 = haze;
                    let _e815 = horizon;
                    lightSky = mix(_e813, _e814, vec3(_e815));
                    let _e819 = rd_4;
                    let _e820 = light;
                    let _e822 = sat(dot(_e819, _e820));
                    halo = pow(_e822, 35f);
                    let _e826 = lightSky;
                    let _e827 = halo;
                    let _e828 = climate;
                    if (_e828 == 1i) {
                        local_41 = vec3<f32>(0.11f, 0.346f, 0.68f);
                    } else {
                        local_41 = vec3<f32>(0.43f, 0.299f, 0.13f);
                    }
                    let _e840 = local_41;
                    let _e844 = overcast;
                    lightSky = (_e826 + ((_e827 * _e840) * (1f - (0.84f * _e844))));
                    let _e849 = lightSky;
                    let _e852 = sunHeight;
                    lightSky = (_e849 * (0.073f + (0.96f * _e852)));
                    let _e856 = climate;
                    if (_e856 == 7i) {
                        {
                            let _e863 = day_2;
                            let _e868 = day_2;
                            dusk = (smoothstep(-0.17f, -0.033f, _e863) * (1f - smoothstep(0.049f, 0.26f, _e868)));
                            let _e873 = lightSky;
                            let _e878 = dusk;
                            let _e880 = horizon;
                            let _e884 = halo;
                            let _e888 = solar;
                            lightSky = (_e873 + ((((vec3<f32>(0.375f, 0.114f, 0.019f) * _e878) * _e880) * (0.28f + (0.72f * _e884))) * _e888));
                            let _e895 = rd_4;
                            let _e896 = shadowSun;
                            let _e899 = sat(dot(_e895, _e896.xyz));
                            glow = (1f / (1f + (15300f * (1f - _e899))));
                            let _e905 = shadowSun;
                            if (_e905.w > 0f) {
                                {
                                    let _e913 = rd_4;
                                    let _e914 = shadowPartner;
                                    let _e916 = sat(dot(_e913, _e914));
                                    other = (1f / (1f + (15300f * (1f - _e916))));
                                    let _e922 = glow;
                                    let _e923 = other;
                                    let _e924 = shadowSun;
                                    glow = mix(_e922, _e923, _e924.w);
                                }
                            }
                            let _e927 = lightSky;
                            let _e932 = glow;
                            let _e934 = dusk;
                            let _e936 = solar;
                            let _e940 = clearSky;
                            lightSky = (_e927 + ((((vec3<f32>(0.497f, 0.281f, 0.107f) * _e932) * _e934) * _e936) * (0.36f + (0.64f * _e940))));
                        }
                    }
                    let _e947 = skyTop;
                    let _e948 = altitude;
                    let _e952 = overcast;
                    local_42 = ((1f - smoothstep(0f, _e947, _e948)) * (1f - _e952));
                    let _e956 = hit;
                    if !(_e956) {
                        {
                            let _e958 = trace;
                            if _e958 {
                                local_43 = 0.15f;
                            } else {
                                local_43 = 1f;
                            }
                            let _e962 = local_43;
                            thin = _e962;
                            let _e966 = overcast;
                            let _e969 = below;
                            let _e972 = local_42;
                            let _e974 = horizon;
                            let _e977 = sat((((0.89f + (0.1f * _e966)) * _e969) + ((0.15f * _e972) * _e974)));
                            let _e978 = thin;
                            skyMix = (_e977 * _e978);
                            let _e981 = climate;
                            if (_e981 == 7i) {
                                let _e984 = skyMix;
                                let _e987 = clearSky;
                                skyMix = (_e984 * (0.48f + (0.52f * _e987)));
                            }
                            let _e991 = col_1;
                            let _e992 = lightSky;
                            let _e993 = skyMix;
                            col_1 = mix(_e991, _e992, vec3(_e993));
                            let _e996 = alpha_1;
                            let _e998 = below;
                            let _e1000 = horizon;
                            let _e1005 = sat((_e998 * (1f + (_e1000 * 0.54f))));
                            alpha_1 = mix(_e996, 1f, _e1005);
                            let _e1007 = climate;
                            let _e1010 = clearSky;
                            if ((_e1007 == 7i) && (_e1010 > 0.001f)) {
                                {
                                    let _e1014 = rd_4;
                                    let _e1015 = shadowSun;
                                    let _e1017 = shadowSource;
                                    let _e1019 = pixel_2;
                                    let _e1020 = diskWindow(_e1014, _e1015.xyz, _e1017.xy, _e1019);
                                    disk_1 = _e1020;
                                    let _e1022 = disk_1;
                                    let _e1023 = rd_4;
                                    let _e1024 = shadowPartner;
                                    let _e1025 = shadowSource;
                                    let _e1027 = pixel_2;
                                    let _e1028 = diskWindow(_e1023, _e1024, _e1025.zw, _e1027);
                                    disk_1 = max(_e1022, _e1028);
                                    let _e1030 = disk_1;
                                    if (_e1030 > 0f) {
                                        {
                                            let _e1034 = h_3;
                                            let _e1036 = radius;
                                            k = ((2f * _e1034) / (PI * _e1036));
                                            let _e1041 = altitude;
                                            let _e1044 = h_3;
                                            let _e1047 = lift;
                                            let _e1048 = lift;
                                            let _e1050 = k;
                                            depth = (exp((-(max(0f, _e1041)) / _e1044)) * inverseSqrt(((_e1047 * _e1048) + _e1050)));
                                            let _e1055 = lift;
                                            if (_e1055 < 0f) {
                                                let _e1059 = limb;
                                                let _e1061 = h_3;
                                                let _e1065 = k;
                                                let _e1068 = depth;
                                                depth = (((2f * exp((-(_e1059) / _e1061))) * inverseSqrt(_e1065)) - _e1068);
                                            }
                                            let _e1070 = disk_1;
                                            let _e1071 = clearSky;
                                            let _e1073 = local_42;
                                            let _e1078 = depth;
                                            through = (((_e1070 * _e1071) * _e1073) * exp((-0.047f * max(0f, _e1078))));
                                            let _e1084 = alpha_1;
                                            let _e1086 = through;
                                            alpha_1 = (_e1084 * (1f - _e1086));
                                            let _e1089 = col_1;
                                            let _e1092 = through;
                                            col_1 = (_e1089 / vec3((1f - (0.64f * _e1092))));
                                        }
                                    }
                                }
                            }
                        }
                    } else {
                        {
                            let _e1098 = d_2;
                            let _e1100 = radius;
                            let _e1102 = h_3;
                            let _e1105 = overcast;
                            fog = (1f - exp(((-(_e1098) * _e1100) / (_e1102 * mix(7f, 0.92f, _e1105)))));
                            let _e1112 = col_1;
                            let _e1113 = lightSky;
                            let _e1114 = fog;
                            let _e1115 = below;
                            col_1 = mix(_e1112, _e1113, vec3((_e1114 * _e1115)));
                        }
                    }
                }
            }
        }
    }
    let _e1119 = col_1;
    let _e1120 = exposure;
    col_1 = (_e1119 * _e1120);
    let _e1122 = col_1;
    let _e1123 = pv_fragCoord;
    let _e1125 = hash(_e1123.xy);
    col_1 = (_e1122 + vec3(((_e1125 - 0.5f) / 256f)));
    let _e1132 = col_1;
    let _e1137 = clamp(_e1132, vec3(0f), vec3(1f));
    let _e1138 = alpha_1;
    pv_fragColor = vec4<f32>(_e1137.x, _e1137.y, _e1137.z, _e1138);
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
    eye = _e156.pv_eye;
    let _e158 = pv_uniforms;
    moment = _e158.pv_moment;
    let _e160 = pv_uniforms;
    light = _e160.pv_light;
    let _e162 = pv_uniforms;
    dawnLight = _e162.pv_dawnLight;
    let _e164 = pv_uniforms;
    dawnColor = _e164.pv_dawnColor;
    let _e166 = pv_uniforms;
    axisX = _e166.pv_axisX;
    let _e168 = pv_uniforms;
    axisY = _e168.pv_axisY;
    let _e170 = pv_uniforms;
    axisZ = _e170.pv_axisZ;
    let _e172 = pv_uniforms;
    tint = _e172.pv_tint;
    let _e174 = pv_uniforms;
    time = _e174.pv_time;
    let _e176 = pv_uniforms;
    simTime = _e176.pv_simTime;
    let _e178 = pv_uniforms;
    radius = _e178.pv_radius;
    let _e180 = pv_uniforms;
    flatten = _e180.pv_flatten;
    let _e182 = pv_uniforms;
    c_1 = _e182.pv_c;
    let _e184 = pv_uniforms;
    altitude = _e184.pv_altitude;
    let _e186 = pv_uniforms;
    shadowCount = _e186.pv_shadowCount;
    let _e188 = pv_uniforms;
    shadowSource = _e188.pv_shadowSource;
    let _e190 = pv_uniforms;
    shadowSun = _e190.pv_shadowSun;
    let _e192 = pv_uniforms;
    shadowPartner = _e192.pv_shadowPartner;
    let _e199 = pv_uniforms.pv_casters[0];
    casters[0i] = _e199;
    let _e205 = pv_uniforms.pv_casters[1];
    casters[1i] = _e205;
    let _e211 = pv_uniforms.pv_casters[2];
    casters[2i] = _e211;
    let _e217 = pv_uniforms.pv_casters[3];
    casters[3i] = _e217;
    let _e223 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e223;
    let _e229 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e229;
    let _e235 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e235;
    let _e241 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e241;
    let _e242 = pv_uniforms;
    exposure = _e242.pv_exposure;
    let _e244 = pv_uniforms;
    pressure = _e244.pv_pressure;
    let _e246 = pv_uniforms;
    artificial = _e246.pv_artificial;
    let _e248 = pv_uniforms;
    detail = (_e248.pv_detail != 0u);
    let _e252 = pv_uniforms;
    geology = _e252.pv_geology;
    let _e254 = pv_uniforms;
    coastParams = _e254.pv_coastParams;
    let _e256 = pv_uniforms;
    climate = _e256.pv_climate;
    let _e258 = pv_uniforms;
    cartography = (_e258.pv_cartography != 0u);
    let _e262 = pv_uniforms;
    weatherTime = _e262.pv_weatherTime;
    let _e264 = pv_uniforms;
    airTop = _e264.pv_airTop;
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
    let _e214 = pv_fragColor;
    return FragmentOutput(_e214);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`dawnLight`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`dawnColor`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:312,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:316,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:324,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:368,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:384,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:448,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:512,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:516,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:520,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:524,stride:4,columns:1,rows:1,kind:`bool`},{name:`geology`,type:`vec4`,count:1,array:!1,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`coastParams`,type:`vec4`,count:1,array:!1,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`climate`,type:`int`,count:1,array:!1,offset:560,stride:4,columns:1,rows:1,kind:`int`},{name:`cartography`,type:`bool`,count:1,array:!1,offset:564,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:568,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:572,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:576,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:592,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`venusClouds`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};