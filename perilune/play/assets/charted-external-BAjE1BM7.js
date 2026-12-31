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

    let _e91 = position_1;
    let _e93 = uClip;
    let _e96 = uClip;
    p = ((_e91.xy * _e93.zw) + _e96.xy);
    let _e100 = p;
    vScreen = _e100;
    let _e101 = uLook;
    let _e102 = uRight;
    let _e103 = p;
    let _e106 = uSize;
    let _e110 = uUp;
    let _e111 = p;
    let _e114 = uSize;
    vRay = ((_e101 + ((_e102 * _e103.x) * _e106.x)) + ((_e110 * _e111.y) * _e114.y));
    let _e119 = p;
    gl_Position = vec4<f32>(_e119.x, _e119.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e92 = pv_uniforms;
    uRight = _e92.pv_uRight;
    let _e94 = pv_uniforms;
    uUp = _e94.pv_uUp;
    let _e96 = pv_uniforms;
    uLook = _e96.pv_uLook;
    let _e98 = pv_uniforms;
    uSize = _e98.pv_uSize;
    let _e100 = pv_uniforms;
    uClip = _e100.pv_uClip;
    pv_main();
    let _e103 = gl_Position;
    let _e105 = gl_Position;
    gl_Position.z = ((_e103.z + _e105.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e102 = vRay;
    let _e104 = vScreen;
    let _e106 = gl_Position;
    return VertexOutput(_e102, _e104, _e106);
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
    let _e141 = value_1;
    let _e142 = dpdy(_e141);
    return -(_e142);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e141 = value_3;
    let _e142 = dpdy(_e141);
    return -(_e142);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e141 = value_5;
    let _e142 = dpdy(_e141);
    return -(_e142);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e141 = value_7;
    let _e142 = dpdy(_e141);
    return -(_e142);
}

fn eclipsed(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e143 = lamp_1;
    let _e147 = ray_1;
    let _e148 = lamp_1;
    let _e154 = ray_1;
    let _e155 = lamp_1;
    let _e159 = lamp_1;
    return (((_e143.w > 0f) && (dot(_e147, _e148.xyz) > 0f)) && (length(cross(_e154, _e155.xyz)) < _e159.w));
}

fn clipStars(ray_2: vec3<f32>) {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e141 = ray_3;
    let _e142 = foregroundA;
    let _e143 = eclipsed(_e141, _e142);
    let _e144 = ray_3;
    let _e145 = foregroundB;
    let _e146 = eclipsed(_e144, _e145);
    if (_e143 || _e146) {
        discard;
    } else {
        return;
    }
}

fn sat(a: f32) -> f32 {
    var a_1: f32;

    a_1 = a;
    let _e144 = a_1;
    return clamp(_e144, 0f, 1f);
}

fn sq(a_2: f32) -> f32 {
    var a_3: f32;

    a_3 = a_2;
    let _e144 = a_3;
    let _e145 = a_3;
    return (_e144 * _e145);
}

fn capArea(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e144 = x_1;
    x_1 = clamp(_e144, -1f, 1f);
    let _e149 = x_1;
    let _e151 = x_1;
    let _e154 = x_1;
    let _e155 = x_1;
    return (acos(_e149) - (_e151 * sqrt(max(0f, (1f - (_e154 * _e155))))));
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
    let _e148 = d_1;
    let _e149 = r_1;
    let _e150 = s_1;
    if (_e148 >= (_e149 + _e150)) {
        return 1f;
    }
    let _e154 = d_1;
    let _e155 = r_1;
    let _e156 = s_1;
    if (_e154 <= abs((_e155 - _e156))) {
        let _e160 = r_1;
        let _e161 = s_1;
        if (_e160 >= _e161) {
            local = 0f;
        } else {
            let _e165 = r_1;
            let _e166 = s_1;
            let _e168 = sq((_e165 / _e166));
            local = (1f - _e168);
        }
        let _e171 = local;
        return _e171;
    }
    let _e172 = d_1;
    let _e173 = d_1;
    let _e175 = r_1;
    let _e176 = s_1;
    let _e178 = r_1;
    let _e179 = s_1;
    let _e184 = d_1;
    x_2 = (((_e172 * _e173) + ((_e175 - _e176) * (_e178 + _e179))) / (2f * _e184));
    let _e189 = x_2;
    let _e190 = r_1;
    let _e192 = capArea((_e189 / _e190));
    let _e193 = r_1;
    let _e194 = s_1;
    let _e196 = sq((_e193 / _e194));
    let _e198 = d_1;
    let _e199 = x_2;
    let _e201 = s_1;
    let _e203 = capArea(((_e198 - _e199) / _e201));
    let _e207 = sat((1f - (((_e192 * _e196) + _e203) / PI)));
    return _e207;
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
    let _e144 = shadowCount;
    if (_e144 == 0i) {
        return 1f;
    }
    loop {
        let _e154 = i;
        if !((_e154 < 4i)) {
            break;
        }
        {
            let _e161 = i;
            let _e162 = shadowCount;
            if (_e161 >= _e162) {
                break;
            }
            let _e164 = i;
            let _e166 = shadowStretch[_e164];
            companion = (_e166.w > 0f);
            let _e171 = companion;
            if _e171 {
                let _e172 = shadowSource;
                local_1 = _e172.zw;
            } else {
                let _e174 = shadowSource;
                local_1 = _e174.xy;
            }
            let _e177 = local_1;
            size = _e177;
            let _e179 = companion;
            if _e179 {
                let _e180 = shadowPartner;
                local_2 = _e180;
            } else {
                let _e181 = shadowSun;
                local_2 = _e181.xyz;
            }
            let _e184 = local_2;
            let _e185 = size;
            let _e187 = point_1;
            ray_4 = (_e184 - (_e185.y * _e187));
            let _e191 = size;
            let _e193 = ray_4;
            let _e194 = ray_4;
            width = (_e191.x * inverseSqrt(dot(_e193, _e194)));
            let _e199 = i;
            let _e201 = casters[_e199];
            let _e203 = point_1;
            offset = (_e201.xyz - _e203);
            let _e206 = i;
            let _e208 = shadowStretch[_e206];
            stretch = _e208.xyz;
            let _e211 = offset;
            let _e212 = stretch;
            let _e213 = stretch;
            let _e214 = offset;
            offset = (_e211 + (_e212 * dot(_e213, _e214)));
            let _e218 = ray_4;
            let _e219 = stretch;
            let _e220 = stretch;
            let _e221 = ray_4;
            ray_4 = normalize((_e218 + (_e219 * dot(_e220, _e221))));
            let _e226 = offset;
            let _e227 = ray_4;
            z = dot(_e226, _e227);
            let _e230 = z;
            if (_e230 > 0f) {
                {
                    let _e233 = offset;
                    let _e234 = z;
                    let _e235 = ray_4;
                    let _e239 = i;
                    let _e241 = casters[_e239];
                    let _e244 = z;
                    let _e245 = width;
                    let _e248 = transmitted(length((_e233 - (_e234 * _e235))), _e241.w, max(0.0000001f, (_e244 * _e245)));
                    disk = _e248;
                    let _e250 = companion;
                    if _e250 {
                        let _e251 = secondary;
                        let _e252 = disk;
                        secondary = min(_e251, _e252);
                    } else {
                        let _e254 = visible;
                        let _e255 = disk;
                        visible = min(_e254, _e255);
                    }
                }
            }
        }
        continuing {
            let _e158 = i;
            i = (_e158 + 1i);
        }
    }
    let _e257 = visible;
    let _e258 = secondary;
    let _e259 = shadowSun;
    return mix(_e257, _e258, _e259.w);
}

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var p3_: vec3<f32>;

    p_1 = p;
    let _e144 = p_1;
    p3_ = fract((vec3<f32>(_e144.xyx) * 0.1031f));
    let _e151 = p3_;
    let _e152 = p3_;
    let _e153 = p3_;
    p3_ = (_e151 + vec3(dot(_e152, (_e153.yzx + vec3(33.33f)))));
    let _e161 = p3_;
    let _e163 = p3_;
    let _e166 = p3_;
    return fract(((_e161.x + _e163.y) * _e166.z));
}

fn uvmap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e144 = n_1;
    let _e146 = n_1;
    let _e154 = n_1;
    return vec2<f32>(((atan2(_e144.z, _e146.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e154.y, -1f, 1f)) * 0.31830987f)));
}

fn modelSpace(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e144 = v_1;
    let _e145 = axisX;
    let _e147 = v_1;
    let _e148 = axisY;
    let _e150 = v_1;
    let _e151 = axisZ;
    return vec3<f32>(dot(_e144, _e145), dot(_e147, _e148), dot(_e150, _e151));
}

fn coord(uv: vec2<f32>) -> vec2<f32> {
    var uv_1: vec2<f32>;

    uv_1 = uv;
    let _e144 = uv_1;
    let _e146 = uv_1;
    return vec2<f32>(_e144.x, clamp(_e146.y, 0.001f, 0.999f));
}

fn readMap(pv_map_texture: texture_2d<f32>, pv_map_sampler: sampler, uv_2: vec2<f32>) -> vec4<f32> {
    var uv_3: vec2<f32>;
    var a_4: vec2<f32>;
    var b: vec2<f32>;

    uv_3 = uv_2;
    let _e146 = uv_3;
    let _e147 = dpdx(_e146);
    a_4 = _e147;
    let _e149 = uv_3;
    let _e150 = pv_dFdy_1(_e149);
    b = _e150;
    let _e152 = a_4;
    if (abs(_e152.x) > 0.5f) {
        let _e158 = a_4;
        let _e160 = a_4;
        a_4.x = (_e158.x - sign(_e160.x));
    }
    let _e164 = b;
    if (abs(_e164.x) > 0.5f) {
        let _e170 = b;
        let _e172 = b;
        b.x = (_e170.x - sign(_e172.x));
    }
    let _e176 = uv_3;
    let _e177 = coord(_e176);
    let _e178 = a_4;
    let _e179 = b;
    let _e180 = textureSampleGrad(pv_map_texture, pv_map_sampler, _e177, _e178, _e179);
    return _e180;
}

fn readEarthMap(pv_map_texture_1: texture_2d<f32>, pv_map_sampler_1: sampler, uv_4: vec2<f32>, gradient: mat2x2<f32>) -> vec4<f32> {
    var uv_5: vec2<f32>;
    var gradient_1: mat2x2<f32>;

    uv_5 = uv_4;
    gradient_1 = gradient;
    let _e148 = uv_5;
    let _e149 = readMap(pv_map_texture_1, pv_map_sampler_1, _e148);
    return _e149;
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
    let _e146 = p_3;
    let _e150 = textureSample(pv_randomMap_texture, pv_randomMap_sampler, (_e146 / vec2(256f)));
    return _e150.x;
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
    let _e157 = scale_3;
    let _e158 = gradient_5;
    let _e159 = noisePixels(_e157, _e158);
    pixels_2 = _e159;
    let _e162 = p_5;
    let _e163 = pixels_2;
    let _e164 = noise(_e162, _e163);
    n_2 = (0.5f * _e164);
    let _e167 = r_2;
    let _e168 = p_5;
    p_5 = (_e167 * _e168);
    let _e170 = pixels_2;
    pixels_2 = (_e170 * 2.09f);
    let _e173 = n_2;
    let _e175 = p_5;
    let _e176 = pixels_2;
    let _e177 = noise(_e175, _e176);
    n_2 = (_e173 + (0.25f * _e177));
    let _e180 = r_2;
    let _e181 = p_5;
    p_5 = (_e180 * _e181);
    let _e183 = pixels_2;
    pixels_2 = (_e183 * 2.09f);
    let _e186 = n_2;
    let _e188 = p_5;
    let _e189 = pixels_2;
    let _e190 = noise(_e188, _e189);
    n_2 = (_e186 + (0.14f * _e190));
    let _e193 = r_2;
    let _e194 = p_5;
    p_5 = (_e193 * _e194);
    let _e196 = pixels_2;
    pixels_2 = (_e196 * 2.09f);
    let _e199 = n_2;
    let _e201 = p_5;
    let _e202 = pixels_2;
    let _e203 = noise(_e201, _e202);
    n_2 = (_e199 + (0.075f * _e203));
    let _e206 = n_2;
    let _e208 = r_2;
    let _e209 = p_5;
    let _e211 = pixels_2;
    let _e214 = noise((_e208 * _e209), (_e211 * 2.09f));
    return (_e206 + (0.035f * _e214));
}

fn fbm_1(p_6: vec2<f32>) -> f32 {
    var p_7: vec2<f32>;

    p_7 = p_6;
    let _e144 = p_7;
    let _e152 = fbm(_e144, vec2(0f), mat2x2<f32>(vec2<f32>(0f, 0f), vec2<f32>(0f, 0f)));
    return _e152;
}

fn noise3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f: vec3<f32>;
    var i_1: vec3<f32>;
    var a_5: vec2<f32>;

    p_9 = p_8;
    let _e144 = p_9;
    f = fract(_e144);
    let _e147 = p_9;
    i_1 = floor(_e147);
    let _e150 = f;
    let _e151 = f;
    let _e155 = f;
    f = ((_e150 * _e151) * (vec3(3f) - (2f * _e155)));
    let _e160 = i_1;
    let _e162 = f;
    let _e168 = i_1;
    a_5 = ((_e160.xy + _e162.xy) + (vec2<f32>(37f, 17f) * _e168.z));
    let _e173 = a_5;
    let _e181 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e173 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e183 = a_5;
    let _e192 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e183 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e194 = f;
    return mix(_e181.x, _e192.x, _e194.z);
}

fn field(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var value_8: f32;

    p_11 = p_10;
    let _e146 = p_11;
    let _e147 = noise3_(_e146);
    value_8 = (0.52f * _e147);
    let _e150 = p_11;
    p_11 = ((turn * _e150) * 2.08f);
    let _e154 = value_8;
    let _e156 = p_11;
    let _e157 = noise3_(_e156);
    value_8 = (_e154 + (0.26f * _e157));
    let _e160 = p_11;
    p_11 = ((turn * _e160) * 2.07f);
    let _e164 = value_8;
    let _e166 = p_11;
    let _e167 = noise3_(_e166);
    value_8 = (_e164 + (0.132f * _e167));
    let _e170 = p_11;
    p_11 = ((turn * _e170) * 2.11f);
    let _e174 = value_8;
    let _e176 = p_11;
    let _e177 = noise3_(_e176);
    value_8 = (_e174 + (0.066f * _e177));
    let _e180 = detail;
    if _e180 {
        let _e181 = value_8;
        let _e183 = p_11;
        let _e187 = noise3_(((turn * _e183) * 2.02f));
        value_8 = (_e181 + (0.035f * _e187));
    }
    let _e190 = value_8;
    return _e190;
}

fn spinY(n_3: vec3<f32>, a_6: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var a_7: f32;
    var c: f32;
    var s_2: f32;

    n_4 = n_3;
    a_7 = a_6;
    let _e147 = a_7;
    c = cos(_e147);
    let _e150 = a_7;
    s_2 = sin(_e150);
    let _e153 = c;
    let _e154 = n_4;
    let _e157 = s_2;
    let _e158 = n_4;
    let _e162 = n_4;
    let _e164 = s_2;
    let _e165 = n_4;
    let _e168 = c;
    let _e169 = n_4;
    return vec3<f32>(((_e153 * _e154.x) - (_e157 * _e158.z)), _e162.y, ((_e164 * _e165.x) + (_e168 * _e169.z)));
}

fn skyColor() -> vec3<f32> {
    let _e143 = climate;
    if (_e143 == 1i) {
        return vec3<f32>(0.91f, 0.646f, 0.494f);
    }
    let _e150 = climate;
    if (_e150 == 2i) {
        return vec3<f32>(1f, 0.733f, 0.376f);
    }
    let _e157 = climate;
    if (_e157 == 3i) {
        return vec3<f32>(0.902f, 0.576f, 0.251f);
    }
    let _e164 = climate;
    if (_e164 == 4i) {
        return vec3<f32>(0.573f, 0.671f, 0.843f);
    }
    let _e171 = climate;
    if (_e171 == 5i) {
        return vec3<f32>(0.565f, 0.71f, 0.835f);
    }
    return vec3<f32>(0.44f, 0.67f, 0.91f);
}

fn scaleH() -> f32 {
    let _e143 = climate;
    if (_e143 == 1i) {
        return 10800f;
    }
    let _e147 = climate;
    if (_e147 == 2i) {
        return 11900f;
    }
    let _e151 = climate;
    if (_e151 == 3i) {
        return 34300f;
    }
    let _e155 = climate;
    let _e158 = climate;
    if ((_e155 == 4i) || (_e158 == 5i)) {
        return 16200f;
    }
    return 8500f;
}

fn referenceHeight() -> f32 {
    var local_3: f32;
    var local_4: f32;

    let _e143 = climate;
    if (_e143 == 2i) {
        local_4 = 57500f;
    } else {
        let _e147 = climate;
        if (_e147 == 3i) {
            local_3 = 81000f;
        } else {
            local_3 = 0f;
        }
        let _e153 = local_3;
        local_4 = _e153;
    }
    let _e155 = local_4;
    return _e155;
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
    let _e147 = n_6;
    pole = _e147.y;
    let _e151 = pole;
    jet = (0.21f * cos((_e151 * 14f)));
    let _e158 = pole;
    band = (0.1f * cos((_e158 * 23f)));
    let _e164 = speed_1;
    let _e166 = jet;
    let _e168 = band;
    v_2 = (_e164 * ((0.69f + _e166) + _e168));
    let _e172 = weatherTime;
    let _e173 = v_2;
    let _e175 = radius;
    phase = ((_e172 * _e173) / max(_e175, 1f));
    let _e180 = weatherTime;
    let _e181 = speed_1;
    let _e183 = radius;
    travel = ((_e180 * _e181) / max(_e183, 1f));
    let _e188 = travel;
    if (abs(_e188) > 1f) {
        {
            let _e192 = travel;
            let _e195 = travel;
            relative = (sign(_e192) * (1f + (sin(((abs(_e195) - 1f) * 1.6f)) / 1.6f)));
            let _e208 = travel;
            let _e210 = relative;
            let _e211 = jet;
            let _e212 = band;
            phase = ((0.69f * _e208) + (_e210 * (_e211 + _e212)));
        }
    }
    let _e216 = n_6;
    let _e217 = phase;
    let _e218 = spinY(_e216, _e217);
    p_12 = _e218;
    let _e220 = p_12;
    let _e223 = geology;
    let _e228 = phase;
    let _e231 = phase;
    let _e236 = field((((_e220 * 4.2f) + vec3(_e223.x)) + (1.6f * vec3<f32>(sin(_e228), 0.3f, cos(_e231)))));
    shear = _e236;
    let _e238 = shear;
    angle = ((_e238 - 0.51f) * 0.18f);
    let _e244 = p_12;
    let _e245 = angle;
    let _e246 = spinY(_e244, _e245);
    let _e248 = angle;
    return (_e246 + vec3<f32>(0f, (_e248 * 0.32f), 0f));
}

fn cloudField(p_13: vec3<f32>) -> f32 {
    var p_14: vec3<f32>;
    var a_8: f32;
    var q: vec3<f32>;
    var b_1: f32;
    var f_1: f32;

    p_14 = p_13;
    let _e145 = p_14;
    let _e148 = geology;
    let _e152 = field(((_e145 * 5.2f) + vec3(_e148.x)));
    a_8 = _e152;
    let _e154 = p_14;
    let _e156 = geology;
    let _e163 = a_8;
    q = ((_e154 * (21f + (_e156.z * 3f))) + vec3((1.29f * _e163)));
    let _e168 = q;
    let _e169 = field(_e168);
    b_1 = _e169;
    let _e172 = a_8;
    let _e175 = b_1;
    let _e179 = p_14;
    let _e182 = b_1;
    let _e187 = field(((_e179 * 80f) + vec3((_e182 * 2f))));
    f_1 = (((0.48f * _e172) + (0.32f * _e175)) + (0.2f * _e187));
    let _e191 = detail;
    if _e191 {
        {
            let _e192 = f_1;
            let _e194 = p_14;
            let _e197 = b_1;
            let _e202 = field(((_e194 * 330f) + vec3((_e197 * 1.6f))));
            f_1 = (_e192 + (0.108f * (_e202 - 0.48f)));
            let _e207 = f_1;
            let _e209 = p_14;
            let _e212 = a_8;
            let _e215 = field(((_e209 * 1200f) + vec3(_e212)));
            f_1 = (_e207 + (0.073f * (_e215 - 0.49f)));
        }
    }
    let _e220 = f_1;
    return _e220;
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
    let _e147 = n_8;
    let _e148 = n_8;
    w = (_e147 * _e148);
    let _e151 = w;
    let _e152 = w;
    w = (_e151 * _e152);
    let _e154 = w;
    let _e156 = w;
    let _e158 = w;
    let _e161 = w;
    w = (_e154 / vec3(max(0.001f, ((_e156.x + _e158.y) + _e161.z))));
    let _e167 = p_16;
    let _e169 = textureSample(pv_basins_texture, pv_basins_sampler, _e167.yz);
    x_3 = _e169.xyz;
    let _e172 = p_16;
    let _e174 = textureSample(pv_basins_texture, pv_basins_sampler, _e172.zx);
    y = _e174.xyz;
    let _e177 = p_16;
    let _e179 = textureSample(pv_basins_texture, pv_basins_sampler, _e177.xy);
    z_1 = _e179.xyz;
    let _e183 = x_3;
    let _e187 = (_e183.xy - vec2(0.5f));
    let _e191 = w;
    let _e194 = y;
    let _e199 = y;
    let _e204 = w;
    let _e208 = z_1;
    let _e212 = (_e208.xy - vec2(0.5f));
    let _e217 = w;
    grad = (((vec3<f32>(0f, _e187.x, _e187.y) * _e191.x) + (vec3<f32>((_e194.y - 0.5f), 0f, (_e199.x - 0.5f)) * _e204.y)) + (vec3<f32>(_e212.x, _e212.y, 0f) * _e217.z));
    let _e222 = grad;
    let _e223 = n_8;
    let _e224 = n_8;
    let _e225 = grad;
    let _e228 = (_e222 - (_e223 * dot(_e224, _e225)));
    let _e229 = w;
    let _e230 = x_3;
    let _e232 = y;
    let _e234 = z_1;
    return vec4<f32>(_e228.x, _e228.y, _e228.z, dot(_e229, vec3<f32>(_e230.z, _e232.z, _e234.z)));
}

fn coastline(n_9: vec3<f32>) -> vec2<f32> {
    var n_10: vec3<f32>;
    var seed: f32;
    var a_9: f32;
    var b_2: f32;
    var h: f32;
    var warmth: f32;

    n_10 = n_9;
    let _e145 = geology;
    seed = _e145.x;
    let _e149 = n_10;
    let _e151 = seed;
    let _e156 = noise3_(((3.13f * _e149) + vec3<f32>(_e151, 0f, 0f)));
    a_9 = _e156;
    let _e159 = n_10;
    let _e163 = seed;
    let _e165 = a_9;
    let _e169 = noise3_(((7.21f * _e159.yzx) + vec3<f32>(0f, _e163, (1.86f * _e165))));
    b_2 = _e169;
    let _e172 = a_9;
    let _e175 = b_2;
    let _e180 = n_10;
    let _e184 = b_2;
    let _e187 = seed;
    let _e190 = noise3_(((18.9f * _e180.zxy) + vec3<f32>((2f * _e184), 0f, _e187)));
    let _e195 = n_10;
    let _e197 = seed;
    let _e200 = b_2;
    let _e204 = noise3_(((52f * _e195) + vec3<f32>(_e197, 0f, (4f * _e200))));
    let _e209 = n_10;
    let _e212 = seed;
    let _e217 = noise3_(((224f * _e209.xzy) + vec3<f32>(_e212, 0f, 0f)));
    h = (((((0.55f * _e172) + (0.257f * _e175)) + (0.125f * _e190)) + (0.053f * _e204)) + (0.015f * _e217));
    let _e222 = n_10;
    let _e224 = coastParams;
    let _e230 = n_10;
    warmth = ((0.74f * dot(_e222.xz, _e224.xy)) + (0.26f * (1f - abs(_e230.y))));
    let _e237 = h;
    let _e238 = coastParams;
    let _e241 = geology;
    let _e243 = warmth;
    let _e246 = b_2;
    return vec2<f32>((_e237 - _e238.z), ((_e241.z - _e243) + (0.31f * (_e246 - 0.5f))));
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
    let _e166 = tint;
    texTint = pow(_e166, vec3(0.4545f));
    let _e171 = p_18;
    base = normalize(_e171);
    let _e174 = base;
    let _e179 = geology;
    q_1 = (_e174 + (vec3<f32>(3.17f, 6.45f, 17.1f) * _e179.x));
    let _e187 = cartography;
    if _e187 {
        let _e188 = uv_7;
        let _e189 = readMap(pv_albedo_texture, pv_albedo_sampler, _e188);
        local_5 = _e189;
    } else {
        local_5 = vec4(0f);
    }
    let _e193 = local_5;
    plate = _e193;
    let _e195 = q_1;
    let _e198 = field((_e195 * 4.71f));
    terrain = _e198;
    let _e200 = q_1;
    let _e203 = terrain;
    let _e208 = field(((_e200 * 39f) + vec3((_e203 * 2.3f))));
    rock = _e208;
    let _e210 = n_12;
    let _e211 = base;
    let _e217 = geology;
    let _e221 = grooves(_e210, ((_e211 * vec3<f32>(0.71f, 0.91f, 0.68f)) + vec3(_e217.x)));
    crater = _e221;
    let _e223 = detail;
    if _e223 {
        {
            let _e224 = n_12;
            let _e225 = base;
            let _e228 = geology;
            let _e232 = grooves(_e224, ((_e225 * 6.3f) + vec3(_e228.x)));
            small = _e232;
            let _e234 = crater;
            let _e236 = crater;
            let _e239 = small;
            let _e242 = (_e236.xyz + (0.52f * _e239.xyz));
            crater.x = _e242.x;
            crater.y = _e242.y;
            crater.z = _e242.z;
            let _e250 = crater;
            let _e253 = small;
            crater.w = (_e250.w + (0.35f * (_e253.w - 0.62f)));
        }
    }
    let _e260 = terrain;
    let _e265 = rock;
    let _e271 = crater;
    high = (((0.166f * (_e260 - 0.51f)) + (0.116f * (_e265 - 0.5f))) + (0.195f * (_e271.w - 0.63f)));
    let _e278 = geology;
    bright = _e278.y;
    let _e281 = texTint;
    let _e283 = high;
    unseen = (_e281 * (0.649f + (_e283 * 2.1f)));
    let _e289 = climate;
    if (_e289 == 4i) {
        let _e296 = high;
        unseen = (vec3<f32>(0.615f, 0.513f, 0.47f) + vec3((_e296 * 0.59f)));
    }
    let _e301 = climate;
    if (_e301 == 5i) {
        let _e308 = high;
        unseen = (vec3<f32>(0.51f, 0.523f, 0.464f) + vec3((_e308 * 0.77f)));
    }
    let _e313 = plate;
    let _e315 = bright;
    measured = (_e313.xyz * _e315);
    let _e318 = climate;
    if (_e318 == 0i) {
        let _e321 = measured;
        let _e322 = texTint;
        measured = (_e321 * mix(_e322, vec3(1f), vec3(0.66f)));
    }
    let _e329 = climate;
    if (_e329 == 1i) {
        let _e332 = measured;
        let _e337 = measured;
        measured = mix(_e332, (vec3<f32>(0.85f, 0.51f, 0.28f) * dot(_e337, vec3<f32>(0.72f, 0.49f, 0.2f))), vec3(0.23f));
    }
    let _e347 = climate;
    if (_e347 == 2i) {
        let _e350 = measured;
        measured = (_e350 * vec3<f32>(0.92f, 0.74f, 0.55f));
    }
    let _e356 = climate;
    if (_e356 == 3i) {
        let _e365 = plate;
        measured = (vec3<f32>(0.87f, 0.61f, 0.29f) * (0.13f + (0.74f * _e365.x)));
    }
    let _e370 = unseen;
    let _e371 = measured;
    let _e372 = plate;
    color = mix(_e370, _e371, vec3(_e372.w));
    let _e376 = crater;
    let _e380 = plate;
    slope = (_e376.xyz * mix(1.19f, 0.095f, _e380.w));
    let _e384 = geology;
    let _e388 = plate;
    if ((_e384.y > 1.3f) && (_e388.w < 0.5f)) {
        {
            let _e393 = q_1;
            let _e396 = terrain;
            let _e399 = field(((_e393 * 8f) + vec3(_e396)));
            fault = abs((_e399 - 0.53f));
            let _e404 = color;
            let _e411 = fault;
            color = (_e404 + ((vec3<f32>(0.119f, 0.132f, 0.151f) * smoothstep(0f, 0.012f, _e411)) - vec3(0.065f)));
        }
    }
    let _e418 = detail;
    if _e418 {
        {
            let _e419 = q_1;
            let _e422 = terrain;
            let _e425 = field(((_e419 * 452f) + vec3(_e422)));
            grit = _e425;
            let _e430 = distanceToGround_1;
            nearBlend = (1f - smoothstep(0.027f, 0.37f, _e430));
            let _e434 = color;
            let _e436 = grit;
            let _e440 = nearBlend;
            let _e443 = q_1;
            let _e446 = rock;
            let _e449 = field(((_e443 * 3900f) + vec3(_e446)));
            color = (_e434 + vec3(((0.075f * (_e436 - 0.5f)) + ((_e440 * 0.093f) * (_e449 - 0.5f)))));
            let _e456 = nearBlend;
            if (_e456 > 0.04f) {
                let _e459 = slope;
                let _e461 = n_12;
                let _e462 = base;
                let _e465 = geology;
                let _e469 = grooves(_e461, ((_e462 * 96f) + vec3(_e465.x)));
                let _e472 = nearBlend;
                slope = (_e459 + ((0.56f * _e469.xyz) * _e472));
            }
        }
    }
    let _e478 = geology;
    if (_e478.w > 0f) {
        lamp_2 = vec3<f32>(1f, 0.87f, 0.792f);
    }
    let _e486 = climate;
    if (_e486 == 7i) {
        {
            let _e489 = base;
            let _e490 = coastline(_e489);
            shore = _e490;
            let _e495 = shore;
            land = smoothstep(-0.002f, 0.003f, _e495.x);
            let _e502 = shore;
            freeze = smoothstep(-0.036f, 0.016f, _e502.y);
            let _e509 = coastParams;
            dry = (1f - smoothstep(0.373f, 0.555f, _e509.z));
            let _e522 = geology;
            let _e524 = sat(_e522.z);
            ocean = mix(vec3<f32>(0.012f, 0.053f, 0.122f), vec3<f32>(0.014f, 0.126f, 0.177f), vec3(_e524));
            let _e531 = shore;
            shelf = smoothstep(-0.046f, 0.003f, _e531.x);
            let _e535 = ocean;
            let _e540 = shelf;
            ocean = mix(_e535, vec3<f32>(0.071f, 0.475f, 0.526f), vec3((_e540 * 0.67f)));
            let _e554 = shore;
            let _e560 = terrain;
            let _e565 = sat(((0.22f + (_e554.x * 2.7f)) + (0.61f * (_e560 - 0.46f))));
            plains = mix(vec3<f32>(0.112f, 0.166f, 0.136f), vec3<f32>(0.491f, 0.391f, 0.283f), vec3(_e565));
            let _e569 = plains;
            let _e575 = rock;
            let _e581 = dry;
            plains = mix(_e569, (vec3<f32>(0.67f, 0.415f, 0.213f) + vec3((0.24f * (_e575 - 0.5f)))), vec3((_e581 * 0.85f)));
            let _e586 = plains;
            let _e591 = rock;
            let _e596 = crater;
            plains = (_e586 + ((vec3<f32>(0.202f, 0.142f, 0.089f) * (_e591 - 0.54f)) + vec3((0.095f * (_e596.w - 0.58f)))));
            let _e608 = plains;
            let _e611 = shore;
            plains = mix(vec3<f32>(0.725f, 0.618f, 0.453f), _e608, vec3(smoothstep(0f, 0.012f, _e611.x)));
            let _e620 = high;
            let _e624 = rock;
            ice = ((vec3<f32>(0.773f, 0.864f, 0.921f) + vec3(_e620)) + vec3((0.235f * (_e624 - 0.47f))));
            let _e635 = ice;
            let _e639 = shore;
            ice = mix(vec3<f32>(0.301f, 0.537f, 0.622f), _e635, vec3(smoothstep(-0.022f, 0.032f, _e639.y)));
            let _e644 = ocean;
            let _e645 = plains;
            let _e646 = land;
            let _e649 = ice;
            let _e650 = freeze;
            color = mix(mix(_e644, _e645, vec3(_e646)), _e649, vec3(_e650));
            let _e653 = slope;
            let _e655 = land;
            let _e656 = freeze;
            slope = (_e653 * (0.25f * max(_e655, _e656)));
            let _e660 = light;
            let _e661 = view_1;
            h_1 = normalize((_e660 + _e661));
            let _e666 = land;
            let _e669 = freeze;
            let _e673 = n_12;
            let _e674 = h_1;
            glint = ((((1f - _e666) * (1f - _e669)) * pow(max(0f, dot(_e673, _e674)), 175f)) * vec3<f32>(0.79f, 0.65f, 0.41f));
        }
    }
    let _e685 = climate;
    if (_e685 == 6i) {
        {
            let _e689 = terrain;
            let _e692 = rock;
            let _e697 = mu_1;
            sea = (((0.68f * _e689) + (0.32f * _e692)) - (0.19f * max(0f, _e697)));
            let _e703 = q_1;
            let _e707 = terrain;
            let _e711 = field(((_e703 * 14f) + vec3((1.8f * _e707))));
            let _e714 = q_1;
            let _e717 = rock;
            let _e720 = field(((_e714 * 52f) + vec3(_e717)));
            fissure = ((0.55f * _e711) + (0.45f * _e720));
            let _e727 = fissure;
            lines = (1f - smoothstep(0.001f, 0.018f, abs((_e727 - 0.48f))));
            let _e737 = sea;
            let _e741 = lines;
            let _e744 = sat(((1f - smoothstep(0.198f, 0.482f, _e737)) + (0.29f * _e741)));
            lava = _e744;
            let _e754 = lava;
            hot = mix(vec3<f32>(0.74f, 0.055f, 0.003f), vec3<f32>(1.23f, 0.76f, 0.176f), vec3(pow(_e754, 2.4f)));
            let _e760 = hot;
            let _e761 = lava;
            let _e768 = mu_1;
            emission = ((_e760 * _e761) * (0.42f + (0.76f * smoothstep(-0.32f, 0.68f, _e768))));
            let _e777 = high;
            color = (vec3<f32>(0.165f, 0.102f, 0.069f) + vec3((_e777 * 0.65f)));
            let _e782 = slope;
            slope = (_e782 * 0.43f);
        }
    }
    let _e785 = n_12;
    let _e786 = slope;
    normal = normalize((_e785 - _e786));
    let _e791 = normal;
    let _e792 = light;
    shade = max(0f, dot(_e791, _e792));
    let _e799 = mu_1;
    absorb = smoothstep(-0.067f, 0.095f, _e799);
    let _e803 = n_12;
    let _e804 = view_1;
    visible_1 = max(0.04f, dot(_e803, _e804));
    let _e809 = shade;
    let _e813 = shade;
    let _e816 = visible_1;
    let _e817 = shade;
    moonlight = ((0.61f * sqrt(_e809)) + ((0.46f * _e813) / max(0.19f, (_e816 + _e817))));
    let _e825 = absorb;
    let _e827 = moonlight;
    let _e829 = lightFraction_1;
    contrast = (0.045f + (((0.955f * _e825) * _e827) * _e829));
    let _e835 = color;
    let _e837 = lamp_2;
    let _e838 = contrast;
    lit = (max(vec3(0f), _e835) * ((_e837 * _e838) + vec3<f32>(0.008f, 0.015f, 0.029f)));
    let _e847 = lit;
    let _e848 = emission;
    let _e850 = glint;
    let _e851 = lightFraction_1;
    let _e854 = artificial;
    let _e857 = color;
    return (((_e847 + _e848) + (_e850 * _e851)) + ((_e854 * 0.042f) * _e857));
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
    let _e157 = scaleH();
    h_2 = _e157;
    let _e159 = referenceHeight();
    ref_ = _e159;
    let _e161 = skyColor();
    gold = _e161;
    let _e166 = mu_3;
    let _e168 = lightFraction_3;
    day = (smoothstep(-0.19f, 0.25f, _e166) * _e168);
    let _e171 = rd_1;
    let _e172 = n_14;
    let _e175 = sat(-(dot(_e171, _e172)));
    facing = _e175;
    let _e179 = facing;
    path = (1f / max(0.038f, _e179));
    let _e183 = climate;
    let _e186 = climate;
    if ((_e183 == 4i) || (_e186 == 5i)) {
        local_8 = 0.0049f;
    } else {
        let _e191 = climate;
        if (_e191 == 1i) {
            local_7 = 0.058f;
        } else {
            let _e195 = climate;
            if (_e195 == 7i) {
                local_6 = 0.121f;
            } else {
                local_6 = 0.855f;
            }
            let _e201 = local_6;
            local_7 = _e201;
        }
        let _e203 = local_7;
        local_8 = _e203;
    }
    let _e205 = local_8;
    scale_4 = _e205;
    let _e208 = scale_4;
    let _e210 = path;
    let _e212 = distanceToGround_3;
    let _e213 = radius;
    let _e215 = h_2;
    let _e216 = path;
    let _e221 = sat(((_e212 * _e213) / ((_e215 * _e216) + 0.1f)));
    opacity = (1f - exp(((-(_e208) * _e210) * _e221)));
    let _e226 = gold;
    let _e231 = climate;
    if (_e231 == 3i) {
        local_10 = 0.36f;
    } else {
        let _e235 = climate;
        if (_e235 == 7i) {
            local_9 = 0.27f;
        } else {
            local_9 = 0.08f;
        }
        let _e241 = local_9;
        local_10 = _e241;
    }
    let _e243 = local_10;
    rim = mix(_e226, vec3<f32>(0.69f, 0.759f, 0.92f), vec3(_e243));
    let _e247 = rim;
    let _e251 = mu_3;
    let _e258 = day;
    lightColor = (_e247 * ((0.053f + (0.922f * pow(max(0f, _e251), 0.46f))) + (0.085f * _e258)));
    let _e263 = p_20;
    let _e264 = n_14;
    let _e265 = rd_1;
    let _e267 = mu_3;
    let _e268 = lightFraction_3;
    let _e269 = uv_9;
    let _e270 = distanceToGround_3;
    let _e271 = groundColor(_e263, _e264, -(_e265), _e267, _e268, _e269, _e270);
    let _e272 = lightColor;
    let _e273 = opacity;
    return mix(_e271, _e272, vec3(_e273));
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
    let _e151 = weatherTime;
    phase_1 = fract((_e151 / 36000f));
    let _e156 = point_3;
    n_15 = normalize(_e156);
    let _e159 = climate;
    if (_e159 == 2i) {
        local_13 = -102f;
    } else {
        let _e164 = climate;
        if (_e164 == 3i) {
            local_12 = 87f;
        } else {
            let _e168 = climate;
            if (_e168 == 1i) {
                local_11 = 34f;
            } else {
                local_11 = 44f;
            }
            let _e174 = local_11;
            local_12 = _e174;
        }
        let _e176 = local_12;
        local_13 = _e176;
    }
    let _e178 = local_13;
    speed_2 = _e178;
    let _e180 = n_15;
    let _e181 = speed_2;
    let _e182 = tradewinds(_e180, _e181);
    drift = _e182;
    let _e184 = drift;
    let _e185 = cloudField(_e184);
    layer = _e185;
    let _e194 = climate;
    if (_e194 == 2i) {
        {
            let _e197 = drift;
            let _e199 = uvmap(normalize(_e197));
            let _e200 = readMap(pv_venusClouds_texture, pv_venusClouds_sampler, _e199);
            plate_1 = _e200.xyz;
            let _e203 = plate_1;
            luminance = (((_e203.y - 0.68f) * 1.27f) + 0.79f);
            let _e212 = plate_1;
            let _e217 = luminance;
            let _e223 = layer;
            col = (mix(_e212, (vec3<f32>(1f, 0.876f, 0.65f) * _e217), vec3(0.63f)) + vec3((0.28f * (_e223 - 0.51f))));
            alpha = 0.995f;
        }
    } else {
        let _e230 = climate;
        if (_e230 == 3i) {
            {
                let _e233 = n_15;
                latitude = abs(_e233.y);
                let _e237 = n_15;
                let _e239 = tradewinds(_e237, 36f);
                let _e242 = cloudField((_e239 * 1.6f));
                veil = _e242;
                let _e253 = layer;
                let _e256 = latitude;
                col = mix(vec3<f32>(0.92f, 0.552f, 0.207f), vec3<f32>(0.984f, 0.773f, 0.404f), vec3(((0.58f * _e253) + (0.26f * _e256))));
                let _e261 = col;
                let _e263 = veil;
                let _e268 = n_15;
                let _e272 = layer;
                col = (_e261 + vec3(((0.158f * (_e263 - 0.48f)) + (0.018f * cos(((_e268.y * 24f) + _e272))))));
                let _e279 = col;
                let _e286 = latitude;
                col = mix(_e279, vec3<f32>(0.5f, 0.616f, 0.715f), vec3((smoothstep(0.72f, 1f, _e286) * 0.49f)));
                let _e294 = layer;
                alpha = (0.85f + (0.14f * _e294));
            }
        } else {
            let _e297 = climate;
            if (_e297 == 1i) {
                {
                    let _e300 = n_15;
                    jet_1 = pow(abs(_e300.y), 3f);
                    let _e309 = layer;
                    let _e311 = jet_1;
                    alpha = (0.4f * smoothstep(0.525f, 0.688f, (_e309 + (0.072f * _e311))));
                    let _e318 = n_15;
                    let _e323 = tradewinds((_e318 * 1.11f), -16f);
                    let _e324 = cloudField(_e323);
                    dust = smoothstep(0.58f, 0.725f, _e324);
                    let _e327 = col;
                    let _e332 = dust;
                    col = mix(_e327, vec3<f32>(0.887f, 0.578f, 0.311f), vec3(_e332));
                    let _e335 = alpha;
                    let _e336 = dust;
                    alpha = (_e335 + (_e336 * 0.19f));
                }
            } else {
                {
                    let _e340 = n_15;
                    let _e344 = tradewinds((_e340 * 1.34f), 92f);
                    let _e345 = cloudField(_e344);
                    cirrus = _e345;
                    let _e347 = coastParams;
                    let _e351 = mu_5;
                    veil_1 = (_e347.w + (0.064f * pow(max(0f, _e351), 7f)));
                    let _e361 = layer;
                    let _e362 = veil_1;
                    let _e369 = cirrus;
                    let _e370 = veil_1;
                    let _e375 = sat(((0.97f * smoothstep(0.468f, 0.648f, (_e361 + _e362))) + (0.36f * smoothstep(0.56f, 0.672f, (_e369 + _e370)))));
                    alpha = _e375;
                    let _e386 = layer;
                    col = mix(vec3<f32>(0.69f, 0.684f, 0.699f), vec3<f32>(0.994f, 0.958f, 0.943f), vec3(smoothstep(0.41f, 0.72f, _e386)));
                }
            }
        }
    }
    let _e393 = mu_5;
    day_1 = smoothstep(-0.122f, 0.125f, _e393);
    let _e396 = col;
    let _e398 = sun_1;
    let _e399 = day_1;
    let _e403 = mu_5;
    let _e404 = sat(_e403);
    radiance = (_e396 * (0.028f + ((_e398 * _e399) * (0.248f + (0.77f * sqrt(_e404))))));
    let _e412 = radiance;
    let _e420 = mu_5;
    let _e425 = sun_1;
    radiance = (_e412 + ((vec3<f32>(0.31f, 0.095f, 0.044f) * (1f - smoothstep(0.01f, 0.162f, abs(_e420)))) * _e425));
    let _e428 = radiance;
    let _e429 = alpha;
    let _e430 = thickness_1;
    return vec4<f32>(_e428.x, _e428.y, _e428.z, (_e429 * _e430));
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
    let _e151 = size_2;
    if (_e151.x <= 0f) {
        return 0f;
    }
    let _e156 = source_1;
    let _e157 = eye;
    let _e158 = size_2;
    toStar = (_e156 - (_e157 * _e158.y));
    let _e163 = rd_3;
    let _e164 = toStar;
    if (dot(_e163, _e164) <= 0f) {
        return 0f;
    }
    let _e169 = size_2;
    let _e173 = pixel_1;
    edge = max((_e169.x * 0.042f), (_e173 * 0.77f));
    let _e180 = size_2;
    let _e182 = edge;
    let _e187 = size_2;
    let _e189 = edge;
    let _e191 = rd_3;
    let _e192 = toStar;
    return (1f - smoothstep(max(0f, (_e180.x - (_e182 * 0.4f))), (_e187.x + _e189), length(cross(_e191, _e192))));
}

fn orbitalWeatherMix() -> f32 {
    let _e145 = altitude;
    return smoothstep(98000f, 226000f, _e145);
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
    let _e147 = p_22;
    cell = floor(_e147);
    let _e150 = p_22;
    f_2 = fract(_e150);
    let _e153 = f_2;
    let _e154 = f_2;
    let _e158 = f_2;
    f_2 = ((_e153 * _e154) * (vec3(3f) - (2f * _e158)));
    let _e163 = cell;
    let _e165 = f_2;
    let _e171 = cell;
    uv_10 = ((_e163.xy + _e165.xy) + (vec2<f32>(37f, 17f) * _e171.z));
    let _e177 = footprint_1;
    mip = clamp(log2(max(1f, _e177)), 0f, 7f);
    let _e184 = uv_10;
    let _e191 = mip;
    let _e192 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e184 + vec2(0.5f)) / vec2(256f)), _e191);
    a_10 = _e192.x;
    let _e195 = uv_10;
    let _e203 = mip;
    let _e204 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, ((_e195 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), _e203);
    b_3 = _e204.x;
    let _e207 = a_10;
    let _e208 = b_3;
    let _e209 = f_2;
    return mix(_e207, _e208, _e209.z);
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
    let _e151 = pixel_3;
    let _e153 = distance_1;
    let _e157 = n_17;
    let _e158 = ray_6;
    return clamp(((_e151 * max(0.038f, _e153)) / max(0.055f, abs(dot(_e157, _e158)))), 0.000007f, 0.105f);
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
    let _e151 = geology;
    seed_1 = (vec3<f32>(3.21f, 6.17f, 10.48f) * _e151.x);
    let _e155 = externalWeather;
    water = _e155.y;
    let _e158 = externalWeather;
    desert = _e158.z;
    let _e161 = p_24;
    let _e162 = cloudField(_e161);
    basin = _e162;
    let _e165 = water;
    let _e168 = desert;
    let _e171 = coastParams;
    humidity = (((0.021f * _e165) - (0.026f * _e168)) + (_e171.w * 0.62f));
    let _e180 = basin;
    let _e181 = humidity;
    support = (1f - smoothstep(0.037f, 0.156f, abs(((_e180 + _e181) - 0.514f))));
    let _e189 = p_24;
    let _e191 = basin;
    let _e195 = spinY(_e189, (0.044f * (_e191 - 0.5f)));
    wind = _e195;
    let _e197 = wind;
    let _e201 = seed_1;
    let _e203 = footprint_3;
    let _e206 = orbitalNoise((((turn * _e197) * 176f) + _e201), (_e203 * 176f));
    tuft = _e206;
    let _e208 = wind;
    let _e214 = tuft;
    let _e219 = seed_1;
    let _e223 = footprint_3;
    let _e226 = orbitalNoise((((_e208 * vec3<f32>(273f, 467f, 295f)) + vec3((_e214 * 1.8f))) + (_e219 * 0.57f)), (_e223 * 467f));
    strands = _e226;
    let _e229 = tuft;
    let _e234 = strands;
    breakage = ((0.116f * (_e229 - 0.5f)) + (0.096f * (_e234 - 0.5f)));
    let _e240 = detail;
    let _e241 = footprint_3;
    if (_e240 && (_e241 < 0.0027f)) {
        {
            let _e245 = p_24;
            let _e249 = strands;
            let _e253 = seed_1;
            let _e257 = footprint_3;
            let _e260 = orbitalNoise((((_e245 * 961f) + vec3((2.4f * _e249))) + (_e253 * 0.39f)), (_e257 * 961f));
            filament = _e260;
            let _e262 = breakage;
            let _e264 = filament;
            let _e271 = footprint_3;
            breakage = (_e262 + ((0.077f * (_e264 - 0.5f)) * (1f - smoothstep(0.00133f, 0.0027f, _e271))));
        }
    }
    let _e276 = basin;
    let _e277 = humidity;
    let _e279 = breakage;
    let _e282 = support;
    density = ((_e276 + _e277) + (_e279 * (0.48f + (0.7f * _e282))));
    let _e290 = density;
    let _e292 = density;
    return vec2<f32>(smoothstep(0.474f, 0.631f, _e290), _e292);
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
    let _e147 = n_19;
    let _e148 = light;
    mu_6 = dot(_e147, _e148);
    let _e151 = mu_6;
    if (_e151 < 0.08f) {
        return 0f;
    }
    let _e157 = radius;
    base_1 = (6300f / max(1f, _e157));
    let _e161 = n_19;
    let _e162 = light;
    let _e163 = base_1;
    let _e165 = mu_6;
    deck = normalize((_e161 + (_e162 * (_e163 / max(0.15f, _e165)))));
    let _e172 = deck;
    let _e173 = externalWeather;
    let _e175 = tradewinds(_e172, _e173.x);
    p_25 = _e175;
    let _e178 = externalWeather;
    let _e182 = externalWeather;
    let _e186 = coastParams;
    humidity_1 = (((0.021f * _e178.y) - (0.026f * _e182.z)) + (_e186.w * 0.62f));
    let _e192 = p_25;
    let _e193 = cloudField(_e192);
    let _e194 = humidity_1;
    amount = (_e193 + _e194);
    let _e199 = amount;
    let _e203 = mu_6;
    let _e210 = footprint_5;
    return ((smoothstep(0.482f, 0.63f, _e199) * smoothstep(0.08f, 0.3f, _e203)) * (1f - (0.52f * smoothstep(0.004f, 0.016f, _e210))));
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
    let _e153 = orbitalWeatherMix();
    blend = _e153;
    let _e155 = blend;
    if (_e155 < 0.001f) {
        let _e158 = point_5;
        let _e159 = mu_8;
        let _e160 = sun_3;
        let _e161 = thickness_3;
        let _e162 = clouds(_e158, _e159, _e160, _e161);
        return _e162;
    }
    let _e163 = point_5;
    n_20 = normalize(_e163);
    let _e166 = externalWeather;
    wind_1 = _e166.x;
    let _e169 = n_20;
    let _e170 = wind_1;
    let _e171 = tradewinds(_e169, _e170);
    flow = _e171;
    let _e173 = flow;
    let _e174 = footprint_7;
    let _e175 = orbitalCloudStructure(_e173, _e174);
    pile = _e175;
    let _e181 = geology;
    seed_2 = (vec3<f32>(7.14f, 3.98f, 1.27f) * _e181.x);
    let _e185 = n_20;
    let _e186 = wind_1;
    let _e191 = tradewinds(_e185, ((_e186 * 1.77f) + 8f));
    upper = _e191;
    let _e193 = upper;
    let _e197 = seed_2;
    let _e199 = footprint_7;
    let _e202 = orbitalNoise((((turn * _e193) * 19f) + _e197), (_e199 * 19f));
    vapor = _e202;
    let _e204 = upper;
    let _e206 = vapor;
    let _e210 = spinY(_e204, (0.086f * (_e206 - 0.5f)));
    wisp = _e210;
    let _e212 = wisp;
    let _e218 = vapor;
    let _e223 = seed_2;
    let _e225 = footprint_7;
    let _e228 = orbitalNoise((((_e212 * vec3<f32>(44f, 169f, 56f)) + vec3((_e218 * 2.7f))) + _e223), (_e225 * 169f));
    wisps = _e228;
    let _e230 = wisp;
    let _e237 = wisps;
    let _e242 = seed_2;
    let _e244 = footprint_7;
    let _e247 = orbitalNoise(((((turn * _e230) * vec3<f32>(133f, 369f, 142f)) + vec3((_e237 * 1.3f))) + _e242), (_e244 * 369f));
    filaments = _e247;
    let _e252 = vapor;
    let _e255 = wisps;
    let _e259 = filaments;
    iceCloud = smoothstep(0.526f, 0.702f, (((0.35f * _e252) + (0.48f * _e255)) + (0.17f * _e259)));
    let _e264 = iceCloud;
    let _e267 = externalWeather;
    iceCloud = (_e264 * (0.29f + (0.23f * _e267.z)));
    let _e275 = mu_8;
    day_2 = smoothstep(-0.123f, 0.128f, _e275);
    let _e278 = light;
    let _e279 = n_20;
    let _e280 = mu_8;
    tangentLight = (_e278 - (_e279 * _e280));
    let _e285 = footprint_7;
    offset_1 = max(0.0014f, (_e285 * 0.57f));
    let _e290 = flow;
    let _e291 = tangentLight;
    let _e292 = offset_1;
    let _e297 = seed_2;
    let _e301 = footprint_7;
    let _e304 = orbitalNoise((((_e290 + (_e291 * _e292)) * 143f) + (_e297 * 0.43f)), (_e301 * 143f));
    relief = _e304;
    let _e308 = pile;
    let _e313 = mu_8;
    shadow = (smoothstep(0.44f, 0.77f, _e308.y) * (0.74f + (0.26f * _e313)));
    let _e320 = shadow;
    let _e325 = relief;
    let _e329 = mu_8;
    let _e330 = sq(_e329);
    glow = ((0.43f + (0.53f * _e320)) + ((0.36f * (0.5f - _e325)) * (1f - _e330)));
    let _e343 = glow;
    low = mix(vec3<f32>(0.6f, 0.662f, 0.745f), vec3<f32>(0.997f, 0.975f, 0.936f), vec3(clamp(_e343, 0.22f, 1f)));
    let _e360 = filaments;
    high_1 = mix(vec3<f32>(0.74f, 0.816f, 0.93f), vec3<f32>(0.986f, 0.975f, 1f), vec3((0.29f + (0.48f * _e360))));
    let _e369 = pile;
    let _e374 = iceCloud;
    let _e382 = footprint_7;
    opacity_1 = ((1f - ((1f - (0.91f * _e369.x)) * (1f - _e374))) * (1f - (0.16f * smoothstep(0.011f, 0.045f, _e382))));
    let _e388 = low;
    let _e389 = high_1;
    let _e390 = iceCloud;
    let _e392 = opacity_1;
    albedo = mix(_e388, _e389, vec3((_e390 / max(0.001f, _e392))));
    let _e398 = albedo;
    let _e400 = sun_3;
    let _e401 = day_2;
    let _e405 = mu_8;
    let _e406 = sat(_e405);
    radiance_1 = (_e398 * (0.035f + ((_e400 * _e401) * (0.235f + (0.78f * sqrt(_e406))))));
    let _e414 = radiance_1;
    let _e419 = sun_3;
    let _e424 = mu_8;
    let _e431 = pile;
    radiance_1 = (_e414 + (((vec3<f32>(0.297f, 0.121f, 0.064f) * _e419) * (1f - smoothstep(0.019f, 0.184f, abs(_e424)))) * (0.33f + (0.67f * _e431.x))));
    let _e437 = radiance_1;
    let _e438 = opacity_1;
    let _e439 = thickness_3;
    orbital = vec4<f32>(_e437.x, _e437.y, _e437.z, (_e438 * _e439));
    let _e446 = blend;
    if (_e446 > 0.999f) {
        let _e449 = orbital;
        return _e449;
    }
    let _e450 = point_5;
    let _e451 = mu_8;
    let _e452 = sun_3;
    let _e453 = thickness_3;
    let _e454 = clouds(_e450, _e451, _e452, _e453);
    let _e455 = orbital;
    let _e456 = blend;
    return mix(_e454, _e455, vec4(_e456));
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
    let _e159 = ray_8;
    let _e160 = p_27;
    let _e161 = n_22;
    let _e162 = uv_12;
    let _e163 = distance_3;
    let _e164 = mu_10;
    let _e165 = sunlight_1;
    let _e166 = windsAndHaze(_e159, _e160, _e161, _e162, _e163, _e164, _e165);
    surface = _e166;
    let _e168 = orbitalWeatherMix();
    blend_1 = _e168;
    let _e170 = blend_1;
    let _e173 = mu_10;
    if ((_e170 < 0.001f) || (_e173 <= 0f)) {
        let _e177 = surface;
        return _e177;
    }
    let _e178 = n_22;
    let _e179 = ray_8;
    let _e180 = distance_3;
    let _e181 = pixel_5;
    let _e182 = orbitalFootprint(_e178, _e179, _e180, _e181);
    footprint_8 = _e182;
    let _e184 = p_27;
    ground = normalize(_e184);
    let _e187 = ground;
    let _e188 = footprint_8;
    let _e189 = orbitalCloudShadow(_e187, _e188);
    shadow_1 = _e189;
    let _e191 = ground;
    let _e192 = coastline(_e191);
    shore_1 = _e192;
    let _e198 = shore_1;
    let _e206 = shore_1;
    liquid = ((1f - smoothstep(-0.002f, 0.003f, _e198.x)) * (1f - smoothstep(-0.036f, 0.016f, _e206.y)));
    let _e212 = liquid;
    if (_e212 > 0.001f) {
        {
            let _e216 = n_22;
            let _e217 = ray_8;
            facing_1 = max(0.035f, -(dot(_e216, _e217)));
            let _e224 = facing_1;
            let _e226 = distance_3;
            let _e227 = radius;
            let _e229 = scaleH();
            let _e230 = facing_1;
            let _e235 = sat(((_e226 * _e227) / ((_e229 / _e230) + 0.1f)));
            transmission = exp(((-0.121f / _e224) * _e235));
            let _e239 = light;
            let _e240 = ray_8;
            bisector = normalize((_e239 - _e240));
            let _e245 = n_22;
            let _e246 = bisector;
            normalFacing = max(0.008f, dot(_e245, _e246));
            let _e252 = normalFacing;
            let _e253 = sq(_e252);
            slope_1 = max(0f, ((1f / _e253) - 1f));
            let _e259 = ground;
            let _e262 = geology;
            let _e266 = footprint_8;
            let _e269 = orbitalNoise(((_e259 * 59.7f) + vec3(_e262.x)), (_e266 * 59.7f));
            seaState = _e269;
            let _e273 = externalWeather;
            let _e278 = seaState;
            variance = ((0.009f + (0.0007f * _e273.x)) + (0.007f * _e278));
            let _e285 = ray_8;
            let _e287 = bisector;
            let _e289 = sat(dot(-(_e285), _e287));
            fresnel = (0.02f + (0.98f * pow((1f - _e289), 5f)));
            let _e299 = fresnel;
            let _e301 = slope_1;
            let _e303 = variance;
            let _e307 = variance;
            reflection = (1f - exp((((-0.38f * _e299) * exp((-(_e301) / _e303))) / _e307)));
            let _e312 = normalFacing;
            oldGlint = pow(_e312, 175f);
            let _e320 = reflection;
            specular = (vec3<f32>(1f, 0.873f, 0.665f) * _e320);
            let _e327 = oldGlint;
            former = (vec3<f32>(0.79f, 0.65f, 0.41f) * _e327);
            let _e334 = shore_1;
            shoal = smoothstep(-0.042f, -0.004f, _e334.x);
            let _e342 = shoal;
            let _e346 = seaState;
            let _e350 = mu_10;
            let _e353 = specular;
            let _e354 = former;
            let _e358 = mu_10;
            water_1 = ((((vec3<f32>(0.011f, 0.026f, 0.034f) * _e342) * (0.61f + (0.39f * _e346))) * sqrt(_e350)) + ((_e353 - _e354) * smoothstep(0f, 0.079f, _e358)));
            let _e363 = surface;
            let _e364 = blend_1;
            let _e365 = liquid;
            let _e367 = sunlight_1;
            let _e369 = transmission;
            let _e371 = water_1;
            surface = (_e363 + ((((_e364 * _e365) * _e367) * _e369) * _e371));
        }
    }
    let _e374 = shadow_1;
    let _e375 = blend_1;
    let _e377 = sunlight_1;
    let _e381 = liquid;
    shade_1 = (((_e374 * _e375) * _e377) * (0.173f + (0.108f * _e381)));
    let _e388 = surface;
    let _e390 = shade_1;
    let _e397 = shade_1;
    return max(vec3(0f), ((_e388 * (1f - _e390)) + (vec3<f32>(0.003f, 0.006f, 0.01f) * _e397)));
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

    let _e143 = vRay_1;
    ray_9 = normalize(_e143);
    let _e146 = ray_9;
    clipStars(_e146);
    let _e147 = ray_9;
    let _e148 = modelSpace(_e147);
    rd_4 = _e148;
    let _e150 = climate;
    if (_e150 == 7i) {
        let _e153 = rd_4;
        let _e154 = dpdx(_e153);
        let _e156 = rd_4;
        let _e157 = pv_dFdy_2(_e156);
        local_14 = max(length(_e154), length(_e157));
    } else {
        local_14 = 0f;
    }
    let _e162 = local_14;
    pixel_6 = _e162;
    let _e164 = rd_4;
    let _e166 = flatten;
    dir = (_e164 * vec3<f32>(1f, _e166, 1f));
    let _e171 = eye;
    let _e172 = dir;
    q_2 = dot(_e171, _e172);
    let _e175 = dir;
    let _e176 = dir;
    a_11 = dot(_e175, _e176);
    let _e182 = q_2;
    let _e183 = q_2;
    let _e185 = a_11;
    let _e186 = c_1;
    disc = ((_e182 * _e183) - (_e185 * _e186));
    let _e190 = c_1;
    if (_e190 > 1f) {
        {
            let _e193 = moment;
            let _e194 = vScreen_1;
            let _e200 = vRay_1;
            angular = ((_e193 * vec3<f32>(_e194.x, _e194.y, 1f)) / vec3(length(_e200)));
            let _e204 = a_11;
            let _e205 = angular;
            let _e206 = angular;
            disc = (_e204 - dot(_e205, _e206));
        }
    }
    let _e209 = airTop;
    air = (_e209 > 0f);
    let _e213 = disc;
    let _e216 = q_2;
    let _e220 = c_1;
    hit = (((_e213 >= 0f) && (_e216 < 0f)) && (_e220 >= 0f));
    let _e226 = q_2;
    if (_e226 < 0f) {
        let _e230 = disc;
        let _e231 = a_11;
        local_15 = (1f - (_e230 / _e231));
    } else {
        let _e234 = c_1;
        local_15 = (_e234 + 1f);
    }
    let _e238 = local_15;
    closest = sqrt(max(0f, _e238));
    let _e243 = closest;
    let _e246 = radius;
    limb = max(0f, ((_e243 - 1f) * _e246));
    let _e250 = referenceHeight();
    ref_1 = _e250;
    let _e252 = scaleH();
    h_3 = _e252;
    let _e254 = air;
    if _e254 {
        let _e255 = airTop;
        let _e256 = ref_1;
        let _e258 = h_3;
        local_16 = min(_e255, (_e256 + (8f * _e258)));
    } else {
        local_16 = 0f;
    }
    let _e264 = local_16;
    skyTop = _e264;
    let _e266 = hit;
    let _e268 = air;
    let _e270 = limb;
    let _e271 = skyTop;
    if (!(_e266) && (!(_e268) || (_e270 > _e271))) {
        discard;
    }
    let _e275 = hit;
    if _e275 {
        let _e276 = c_1;
        let _e277 = q_2;
        let _e280 = disc;
        local_17 = (_e276 / (-(_e277) + sqrt(max(0f, _e280))));
    } else {
        let _e286 = q_2;
        let _e288 = a_11;
        local_17 = max(0f, (-(_e286) / _e288));
    }
    let _e292 = local_17;
    d_2 = _e292;
    let _e294 = c_1;
    let _e297 = q_2;
    if ((_e294 > 1f) && (_e297 < 0f)) {
        let _e301 = dir;
        let _e302 = angular;
        let _e305 = disc;
        let _e308 = dir;
        let _e311 = a_11;
        local_18 = ((cross(_e301, _e302) - (sqrt(max(0f, _e305)) * _e308)) / vec3(_e311));
    } else {
        let _e314 = eye;
        let _e315 = d_2;
        let _e316 = dir;
        local_18 = (_e314 + (_e315 * _e316));
    }
    let _e320 = local_18;
    p_28 = _e320;
    let _e322 = p_28;
    let _e324 = flatten;
    n_23 = normalize((_e322 * vec3<f32>(1f, _e324, 1f)));
    let _e330 = n_23;
    let _e331 = light;
    mu_11 = dot(_e330, _e331);
    let _e334 = p_28;
    let _e337 = flatten;
    let _e342 = illumination((_e334 * vec3<f32>(1f, (1f / _e337), 1f)));
    solar = _e342;
    let _e344 = p_28;
    let _e346 = uvmap(normalize(_e344));
    uv_13 = _e346;
    let _e351 = hit;
    if _e351 {
        local_19 = 1f;
    } else {
        local_19 = 0f;
    }
    let _e355 = local_19;
    alpha_1 = _e355;
    let _e357 = hit;
    if _e357 {
        {
            let _e358 = air;
            if _e358 {
                let _e359 = rd_4;
                let _e360 = p_28;
                let _e361 = n_23;
                let _e362 = uv_13;
                let _e363 = d_2;
                let _e364 = mu_11;
                let _e365 = solar;
                let _e366 = pixel_6;
                let _e367 = orbitalSurface(_e359, _e360, _e361, _e362, _e363, _e364, _e365, _e366);
                local_20 = _e367;
            } else {
                let _e368 = p_28;
                let _e369 = n_23;
                let _e370 = rd_4;
                let _e372 = mu_11;
                let _e373 = solar;
                let _e374 = uv_13;
                let _e375 = d_2;
                let _e376 = groundColor(_e368, _e369, -(_e370), _e372, _e373, _e374, _e375);
                local_20 = _e376;
            }
            let _e378 = local_20;
            col_1 = _e378;
        }
    }
    let _e379 = air;
    if _e379 {
        {
            let _e382 = solar;
            let _e386 = mu_11;
            sun_4 = (_e382 * smoothstep(-0.23f, 0.23f, _e386));
            let _e390 = skyColor();
            haze = _e390;
            let _e392 = climate;
            if (_e392 == 3i) {
                local_23 = vec3<f32>(0.327f, 0.663f, 1f);
            } else {
                let _e399 = climate;
                if (_e399 == 2i) {
                    local_22 = vec3<f32>(1f, 0.873f, 0.665f);
                } else {
                    let _e406 = climate;
                    if (_e406 == 1i) {
                        local_21 = vec3<f32>(0.704f, 0.709f, 0.936f);
                    } else {
                        local_21 = vec3<f32>(0.196f, 0.526f, 1f);
                    }
                    let _e418 = local_21;
                    local_22 = _e418;
                }
                let _e420 = local_22;
                local_23 = _e420;
            }
            let _e422 = local_23;
            rim_1 = _e422;
            let _e424 = climate;
            let _e427 = climate;
            if ((_e424 == 4i) || (_e427 == 5i)) {
                local_26 = 0.3f;
            } else {
                let _e432 = climate;
                if (_e432 == 1i) {
                    local_25 = 1.38f;
                } else {
                    let _e436 = climate;
                    if (_e436 == 7i) {
                        local_24 = 4.5f;
                    } else {
                        local_24 = 6.4f;
                    }
                    let _e442 = local_24;
                    local_25 = _e442;
                }
                let _e444 = local_25;
                local_26 = _e444;
            }
            let _e446 = local_26;
            limbScale = _e446;
            let _e448 = hit;
            if !(_e448) {
                {
                    let _e451 = limb;
                    let _e452 = ref_1;
                    let _e455 = h_3;
                    level = (max(0f, (_e451 - _e452)) / _e455);
                    let _e459 = limbScale;
                    let _e461 = level;
                    let _e469 = sun_4;
                    let _e476 = level;
                    alpha_1 = (((1f - exp((-(_e459) * exp(-(_e461))))) * (0.3f + (0.7f * _e469))) * (1f - smoothstep(6.6f, 8f, _e476)));
                    let _e480 = haze;
                    let _e481 = rim_1;
                    let _e484 = level;
                    col_1 = mix(_e480, _e481, vec3(smoothstep(0.1f, 2.4f, _e484)));
                    let _e488 = col_1;
                    let _e491 = sun_4;
                    col_1 = (_e488 * (0.08f + (0.96f * _e491)));
                    let _e495 = col_1;
                    let _e503 = mu_11;
                    let _e510 = level;
                    col_1 = (_e495 + ((vec3<f32>(0.73f, 0.172f, 0.028f) * (1f - smoothstep(0.038f, 0.17f, abs((_e503 + 0.027f))))) * exp((-(_e510) * 0.58f))));
                    let _e517 = q_2;
                    if (_e517 > 0f) {
                        let _e520 = alpha_1;
                        let _e523 = skyTop;
                        let _e524 = altitude;
                        alpha_1 = (_e520 * (1f - smoothstep(0f, _e523, _e524)));
                    }
                }
            }
            let _e528 = climate;
            let _e531 = climate;
            if ((_e528 != 4i) && (_e531 != 5i)) {
                {
                    let _e535 = climate;
                    if (_e535 == 1i) {
                        local_29 = 23400f;
                    } else {
                        let _e539 = climate;
                        if (_e539 == 2i) {
                            local_28 = 67100f;
                        } else {
                            let _e543 = climate;
                            if (_e543 == 3i) {
                                local_27 = 84000f;
                            } else {
                                local_27 = 8800f;
                            }
                            let _e549 = local_27;
                            local_28 = _e549;
                        }
                        let _e551 = local_28;
                        local_29 = _e551;
                    }
                    let _e553 = local_29;
                    roof = _e553;
                    let _e556 = roof;
                    let _e557 = radius;
                    shell = (1f + (_e556 / _e557));
                    let _e561 = disc;
                    let _e562 = a_11;
                    let _e563 = shell;
                    let _e564 = shell;
                    gap = (_e561 + (_e562 * ((_e563 * _e564) - 1f)));
                    let _e571 = gap;
                    if (_e571 > 0f) {
                        {
                            let _e574 = altitude;
                            let _e575 = roof;
                            under = (_e574 < _e575);
                            let _e578 = under;
                            if _e578 {
                                local_30 = 1f;
                            } else {
                                local_30 = -1f;
                            }
                            let _e583 = local_30;
                            side = _e583;
                            let _e585 = q_2;
                            let _e587 = side;
                            let _e588 = gap;
                            let _e592 = a_11;
                            t = ((-(_e585) + (_e587 * sqrt(_e588))) / _e592);
                            let _e595 = t;
                            let _e598 = hit;
                            let _e600 = t;
                            let _e601 = d_2;
                            if ((_e595 > 0f) && (!(_e598) || (_e600 < _e601))) {
                                {
                                    let _e605 = c_1;
                                    if (_e605 > 1f) {
                                        let _e608 = dir;
                                        let _e609 = angular;
                                        let _e611 = side;
                                        let _e612 = gap;
                                        let _e615 = dir;
                                        let _e618 = a_11;
                                        local_31 = ((cross(_e608, _e609) + ((_e611 * sqrt(_e612)) * _e615)) / vec3(_e618));
                                    } else {
                                        let _e621 = eye;
                                        let _e622 = t;
                                        let _e623 = dir;
                                        local_31 = (_e621 + (_e622 * _e623));
                                    }
                                    let _e627 = local_31;
                                    cp = _e627;
                                    let _e629 = cp;
                                    cn = normalize(_e629);
                                    let _e633 = climate;
                                    if (_e633 == 3i) {
                                        local_33 = 26000f;
                                    } else {
                                        let _e637 = climate;
                                        if (_e637 == 2i) {
                                            local_32 = 9200f;
                                        } else {
                                            local_32 = 2200f;
                                        }
                                        let _e643 = local_32;
                                        local_33 = _e643;
                                    }
                                    let _e645 = local_33;
                                    let _e646 = altitude;
                                    let _e647 = roof;
                                    transition = smoothstep(0f, _e645, abs((_e646 - _e647)));
                                    let _e652 = cp;
                                    let _e653 = cn;
                                    let _e654 = light;
                                    let _e656 = solar;
                                    let _e657 = transition;
                                    let _e660 = gap;
                                    let _e663 = cn;
                                    let _e664 = rd_4;
                                    let _e665 = t;
                                    let _e666 = pixel_6;
                                    let _e667 = orbitalFootprint(_e663, _e664, _e665, _e666);
                                    let _e668 = orbitalClouds(_e652, dot(_e653, _e654), _e656, (_e657 * smoothstep(0f, 0.0004f, _e660)), _e667);
                                    cover = _e668;
                                    let _e671 = cover;
                                    clearSky = (1f - _e671.w);
                                    let _e674 = alpha_1;
                                    let _e676 = alpha_1;
                                    let _e678 = cover;
                                    combined = (_e674 + ((1f - _e676) * _e678.w));
                                    let _e683 = col_1;
                                    let _e684 = cover;
                                    let _e686 = cover;
                                    let _e689 = combined;
                                    col_1 = mix(_e683, _e684.xyz, vec3((_e686.w / max(0.001f, _e689))));
                                    let _e694 = combined;
                                    alpha_1 = _e694;
                                }
                            }
                        }
                    }
                }
            }
            let _e695 = altitude;
            let _e696 = skyTop;
            if (_e695 < _e696) {
                {
                    let _e698 = eye;
                    zenith = normalize(_e698);
                    let _e701 = zenith;
                    let _e702 = rd_4;
                    lift = dot(_e701, _e702);
                    let _e705 = zenith;
                    let _e706 = light;
                    day_3 = dot(_e705, _e706);
                    let _e712 = day_3;
                    let _e714 = solar;
                    sunHeight = (smoothstep(-0.114f, 0.35f, _e712) * _e714);
                    let _e717 = climate;
                    let _e720 = climate;
                    trace = ((_e717 == 4i) || (_e720 == 5i));
                    let _e725 = trace;
                    if _e725 {
                        local_36 = 0.118f;
                    } else {
                        let _e727 = climate;
                        if (_e727 == 1i) {
                            local_35 = 0.818f;
                        } else {
                            let _e731 = climate;
                            let _e734 = climate;
                            if ((_e731 == 2i) || (_e734 == 3i)) {
                                local_34 = 1f;
                            } else {
                                local_34 = 0.997f;
                            }
                            let _e741 = local_34;
                            local_35 = _e741;
                        }
                        let _e743 = local_35;
                        local_36 = _e743;
                    }
                    let _e745 = local_36;
                    amount_1 = _e745;
                    let _e747 = amount_1;
                    let _e749 = ref_1;
                    let _e751 = h_3;
                    let _e754 = ref_1;
                    let _e756 = h_3;
                    let _e759 = altitude;
                    below = (_e747 * (1f - smoothstep((_e749 - (0.15f * _e751)), (_e754 + (3.51f * _e756)), _e759)));
                    let _e764 = climate;
                    let _e767 = climate;
                    if ((_e764 == 2i) || (_e767 == 3i)) {
                        local_37 = 1f;
                    } else {
                        local_37 = 0f;
                    }
                    let _e774 = local_37;
                    overcast = _e774;
                    let _e777 = lift;
                    horizon = exp((-(max(0f, _e777)) * 3.3f));
                    let _e784 = climate;
                    if (_e784 == 1i) {
                        local_40 = vec3<f32>(0.75f, 0.45f, 0.278f);
                    } else {
                        let _e791 = climate;
                        if (_e791 == 2i) {
                            local_39 = vec3<f32>(0.809f, 0.47f, 0.128f);
                        } else {
                            let _e798 = climate;
                            if (_e798 == 3i) {
                                local_38 = vec3<f32>(0.591f, 0.303f, 0.098f);
                            } else {
                                local_38 = vec3<f32>(0.128f, 0.338f, 0.615f);
                            }
                            let _e810 = local_38;
                            local_39 = _e810;
                        }
                        let _e812 = local_39;
                        local_40 = _e812;
                    }
                    let _e814 = local_40;
                    upColor = _e814;
                    let _e816 = upColor;
                    let _e817 = haze;
                    let _e818 = horizon;
                    lightSky = mix(_e816, _e817, vec3(_e818));
                    let _e822 = rd_4;
                    let _e823 = light;
                    let _e825 = sat(dot(_e822, _e823));
                    halo = pow(_e825, 35f);
                    let _e829 = lightSky;
                    let _e830 = halo;
                    let _e831 = climate;
                    if (_e831 == 1i) {
                        local_41 = vec3<f32>(0.11f, 0.346f, 0.68f);
                    } else {
                        local_41 = vec3<f32>(0.43f, 0.299f, 0.13f);
                    }
                    let _e843 = local_41;
                    let _e847 = overcast;
                    lightSky = (_e829 + ((_e830 * _e843) * (1f - (0.84f * _e847))));
                    let _e852 = lightSky;
                    let _e855 = sunHeight;
                    lightSky = (_e852 * (0.073f + (0.96f * _e855)));
                    let _e859 = climate;
                    if (_e859 == 7i) {
                        {
                            let _e866 = day_3;
                            let _e871 = day_3;
                            dusk = (smoothstep(-0.17f, -0.033f, _e866) * (1f - smoothstep(0.049f, 0.26f, _e871)));
                            let _e876 = lightSky;
                            let _e881 = dusk;
                            let _e883 = horizon;
                            let _e887 = halo;
                            let _e891 = solar;
                            lightSky = (_e876 + ((((vec3<f32>(0.375f, 0.114f, 0.019f) * _e881) * _e883) * (0.28f + (0.72f * _e887))) * _e891));
                            let _e898 = rd_4;
                            let _e899 = shadowSun;
                            let _e902 = sat(dot(_e898, _e899.xyz));
                            glow_1 = (1f / (1f + (15300f * (1f - _e902))));
                            let _e908 = shadowSun;
                            if (_e908.w > 0f) {
                                {
                                    let _e916 = rd_4;
                                    let _e917 = shadowPartner;
                                    let _e919 = sat(dot(_e916, _e917));
                                    other = (1f / (1f + (15300f * (1f - _e919))));
                                    let _e925 = glow_1;
                                    let _e926 = other;
                                    let _e927 = shadowSun;
                                    glow_1 = mix(_e925, _e926, _e927.w);
                                }
                            }
                            let _e930 = lightSky;
                            let _e935 = glow_1;
                            let _e937 = dusk;
                            let _e939 = solar;
                            let _e943 = clearSky;
                            lightSky = (_e930 + ((((vec3<f32>(0.497f, 0.281f, 0.107f) * _e935) * _e937) * _e939) * (0.36f + (0.64f * _e943))));
                        }
                    }
                    let _e950 = skyTop;
                    let _e951 = altitude;
                    let _e955 = overcast;
                    local_42 = ((1f - smoothstep(0f, _e950, _e951)) * (1f - _e955));
                    let _e959 = hit;
                    if !(_e959) {
                        {
                            let _e961 = trace;
                            if _e961 {
                                local_43 = 0.15f;
                            } else {
                                local_43 = 1f;
                            }
                            let _e965 = local_43;
                            thin = _e965;
                            let _e969 = overcast;
                            let _e972 = below;
                            let _e975 = local_42;
                            let _e977 = horizon;
                            let _e980 = sat((((0.89f + (0.1f * _e969)) * _e972) + ((0.15f * _e975) * _e977)));
                            let _e981 = thin;
                            skyMix = (_e980 * _e981);
                            let _e984 = climate;
                            if (_e984 == 7i) {
                                let _e987 = skyMix;
                                let _e990 = clearSky;
                                skyMix = (_e987 * (0.48f + (0.52f * _e990)));
                            }
                            let _e994 = col_1;
                            let _e995 = lightSky;
                            let _e996 = skyMix;
                            col_1 = mix(_e994, _e995, vec3(_e996));
                            let _e999 = alpha_1;
                            let _e1001 = below;
                            let _e1003 = horizon;
                            let _e1008 = sat((_e1001 * (1f + (_e1003 * 0.54f))));
                            alpha_1 = mix(_e999, 1f, _e1008);
                            let _e1010 = climate;
                            let _e1013 = clearSky;
                            if ((_e1010 == 7i) && (_e1013 > 0.001f)) {
                                {
                                    let _e1017 = rd_4;
                                    let _e1018 = shadowSun;
                                    let _e1020 = shadowSource;
                                    let _e1022 = pixel_6;
                                    let _e1023 = diskWindow(_e1017, _e1018.xyz, _e1020.xy, _e1022);
                                    disk_1 = _e1023;
                                    let _e1025 = disk_1;
                                    let _e1026 = rd_4;
                                    let _e1027 = shadowPartner;
                                    let _e1028 = shadowSource;
                                    let _e1030 = pixel_6;
                                    let _e1031 = diskWindow(_e1026, _e1027, _e1028.zw, _e1030);
                                    disk_1 = max(_e1025, _e1031);
                                    let _e1033 = disk_1;
                                    if (_e1033 > 0f) {
                                        {
                                            let _e1037 = h_3;
                                            let _e1039 = radius;
                                            k = ((2f * _e1037) / (PI * _e1039));
                                            let _e1044 = altitude;
                                            let _e1047 = h_3;
                                            let _e1050 = lift;
                                            let _e1051 = lift;
                                            let _e1053 = k;
                                            depth = (exp((-(max(0f, _e1044)) / _e1047)) * inverseSqrt(((_e1050 * _e1051) + _e1053)));
                                            let _e1058 = lift;
                                            if (_e1058 < 0f) {
                                                let _e1062 = limb;
                                                let _e1064 = h_3;
                                                let _e1068 = k;
                                                let _e1071 = depth;
                                                depth = (((2f * exp((-(_e1062) / _e1064))) * inverseSqrt(_e1068)) - _e1071);
                                            }
                                            let _e1073 = disk_1;
                                            let _e1074 = clearSky;
                                            let _e1076 = local_42;
                                            let _e1081 = depth;
                                            through = (((_e1073 * _e1074) * _e1076) * exp((-0.047f * max(0f, _e1081))));
                                            let _e1087 = alpha_1;
                                            let _e1089 = through;
                                            alpha_1 = (_e1087 * (1f - _e1089));
                                            let _e1092 = col_1;
                                            let _e1095 = through;
                                            col_1 = (_e1092 / vec3((1f - (0.64f * _e1095))));
                                        }
                                    }
                                }
                            }
                        }
                    } else {
                        {
                            let _e1101 = d_2;
                            let _e1103 = radius;
                            let _e1105 = h_3;
                            let _e1108 = overcast;
                            fog = (1f - exp(((-(_e1101) * _e1103) / (_e1105 * mix(7f, 0.92f, _e1108)))));
                            let _e1115 = col_1;
                            let _e1116 = lightSky;
                            let _e1117 = fog;
                            let _e1118 = below;
                            col_1 = mix(_e1115, _e1116, vec3((_e1117 * _e1118)));
                        }
                    }
                }
            }
        }
    }
    let _e1122 = col_1;
    let _e1123 = exposure;
    col_1 = (_e1122 * _e1123);
    let _e1125 = col_1;
    let _e1126 = pv_fragCoord;
    let _e1128 = hash(_e1126.xy);
    col_1 = (_e1125 + vec3(((_e1128 - 0.5f) / 256f)));
    let _e1135 = col_1;
    let _e1140 = clamp(_e1135, vec3(0f), vec3(1f));
    let _e1141 = alpha_1;
    pv_fragColor = vec4<f32>(_e1140.x, _e1140.y, _e1140.z, _e1141);
    return;
}

fn main_1() {
    let _e143 = pv_uniforms;
    foregroundA = _e143.pv_foregroundA;
    let _e145 = pv_uniforms;
    foregroundB = _e145.pv_foregroundB;
    let _e147 = pv_uniforms;
    tileOrigin = _e147.pv_tileOrigin;
    let _e149 = pv_uniforms;
    tileWeight = _e149.pv_tileWeight;
    let _e151 = pv_uniforms;
    tileBody = _e151.pv_tileBody;
    let _e153 = pv_uniforms;
    eye = _e153.pv_eye;
    let _e155 = pv_uniforms;
    moment = _e155.pv_moment;
    let _e157 = pv_uniforms;
    light = _e157.pv_light;
    let _e159 = pv_uniforms;
    axisX = _e159.pv_axisX;
    let _e161 = pv_uniforms;
    axisY = _e161.pv_axisY;
    let _e163 = pv_uniforms;
    axisZ = _e163.pv_axisZ;
    let _e165 = pv_uniforms;
    tint = _e165.pv_tint;
    let _e167 = pv_uniforms;
    time = _e167.pv_time;
    let _e169 = pv_uniforms;
    simTime = _e169.pv_simTime;
    let _e171 = pv_uniforms;
    radius = _e171.pv_radius;
    let _e173 = pv_uniforms;
    flatten = _e173.pv_flatten;
    let _e175 = pv_uniforms;
    c_1 = _e175.pv_c;
    let _e177 = pv_uniforms;
    altitude = _e177.pv_altitude;
    let _e179 = pv_uniforms;
    shadowCount = _e179.pv_shadowCount;
    let _e181 = pv_uniforms;
    shadowSource = _e181.pv_shadowSource;
    let _e183 = pv_uniforms;
    shadowSun = _e183.pv_shadowSun;
    let _e185 = pv_uniforms;
    shadowPartner = _e185.pv_shadowPartner;
    let _e192 = pv_uniforms.pv_casters[0];
    casters[0i] = _e192;
    let _e198 = pv_uniforms.pv_casters[1];
    casters[1i] = _e198;
    let _e204 = pv_uniforms.pv_casters[2];
    casters[2i] = _e204;
    let _e210 = pv_uniforms.pv_casters[3];
    casters[3i] = _e210;
    let _e216 = pv_uniforms.pv_shadowStretch[0];
    shadowStretch[0i] = _e216;
    let _e222 = pv_uniforms.pv_shadowStretch[1];
    shadowStretch[1i] = _e222;
    let _e228 = pv_uniforms.pv_shadowStretch[2];
    shadowStretch[2i] = _e228;
    let _e234 = pv_uniforms.pv_shadowStretch[3];
    shadowStretch[3i] = _e234;
    let _e235 = pv_uniforms;
    exposure = _e235.pv_exposure;
    let _e237 = pv_uniforms;
    pressure = _e237.pv_pressure;
    let _e239 = pv_uniforms;
    artificial = _e239.pv_artificial;
    let _e241 = pv_uniforms;
    detail = (_e241.pv_detail != 0u);
    let _e245 = pv_uniforms;
    geology = _e245.pv_geology;
    let _e247 = pv_uniforms;
    coastParams = _e247.pv_coastParams;
    let _e249 = pv_uniforms;
    climate = _e249.pv_climate;
    let _e251 = pv_uniforms;
    cartography = (_e251.pv_cartography != 0u);
    let _e255 = pv_uniforms;
    weatherTime = _e255.pv_weatherTime;
    let _e257 = pv_uniforms;
    airTop = _e257.pv_airTop;
    let _e259 = pv_uniforms;
    externalWeather = _e259.pv_externalWeather;
    let _e261 = pv_uniforms;
    gpuViewportSize = _e261.pv_gpuViewportSize;
    let _e264 = gl_FragCoord_1;
    let _e266 = gpuViewportSize;
    let _e268 = gl_FragCoord_1;
    let _e271 = gl_FragCoord_1;
    let _e272 = _e271.zw;
    pv_fragCoord = vec4<f32>(_e264.x, (_e266.y - _e268.y), _e272.x, _e272.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>, @location(1) vScreen: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    vScreen_1 = vScreen;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e210 = pv_fragColor;
    return FragmentOutput(_e210);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:80,stride:16,columns:1,rows:4,kind:`float`},{name:`foregroundB`,type:`vec4`,count:1,array:!1,offset:96,stride:16,columns:1,rows:4,kind:`float`},{name:`tileOrigin`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`tileWeight`,type:`float`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`float`},{name:`tileBody`,type:`int`,count:1,array:!1,offset:124,stride:4,columns:1,rows:1,kind:`int`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`moment`,type:`mat3`,count:1,array:!1,offset:144,stride:48,columns:3,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`tint`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`},{name:`simTime`,type:`float`,count:1,array:!1,offset:272,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:276,stride:4,columns:1,rows:1,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:280,stride:4,columns:1,rows:1,kind:`float`},{name:`c`,type:`float`,count:1,array:!1,offset:284,stride:4,columns:1,rows:1,kind:`float`},{name:`altitude`,type:`float`,count:1,array:!1,offset:288,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowCount`,type:`int`,count:1,array:!1,offset:292,stride:4,columns:1,rows:1,kind:`int`},{name:`shadowSource`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowSun`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowPartner`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`},{name:`casters`,type:`vec4`,count:4,array:!0,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`shadowStretch`,type:`vec4`,count:4,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:480,stride:4,columns:1,rows:1,kind:`float`},{name:`pressure`,type:`float`,count:1,array:!1,offset:484,stride:4,columns:1,rows:1,kind:`float`},{name:`artificial`,type:`float`,count:1,array:!1,offset:488,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`bool`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`bool`},{name:`geology`,type:`vec4`,count:1,array:!1,offset:496,stride:16,columns:1,rows:4,kind:`float`},{name:`coastParams`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`climate`,type:`int`,count:1,array:!1,offset:528,stride:4,columns:1,rows:1,kind:`int`},{name:`cartography`,type:`bool`,count:1,array:!1,offset:532,stride:4,columns:1,rows:1,kind:`bool`},{name:`weatherTime`,type:`float`,count:1,array:!1,offset:536,stride:4,columns:1,rows:1,kind:`float`},{name:`airTop`,type:`float`,count:1,array:!1,offset:540,stride:4,columns:1,rows:1,kind:`float`},{name:`externalWeather`,type:`vec3`,count:1,array:!1,offset:544,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:560,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:576,textures:[{name:`albedo`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomMap`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`venusClouds`,type:`sampler2D`,textureBinding:13,samplerBinding:14,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:15,samplerBinding:16,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};