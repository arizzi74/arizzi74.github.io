var e={label:`galaxy-interior`,vertex:`struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_galaxyBasis: mat3x3<f32>,
    pv_galaxyEye: vec3<f32>,
    pv_galaxyShape: vec4<f32>,
    pv_galaxyOptics: vec4<f32>,
    pv_galaxySeed: f32,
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

    let _e29 = position_1;
    let _e31 = uClip;
    let _e34 = uClip;
    p = ((_e29.xy * _e31.zw) + _e34.xy);
    let _e38 = p;
    vScreen = _e38;
    let _e39 = uLook;
    let _e40 = uRight;
    let _e41 = p;
    let _e44 = uSize;
    let _e48 = uUp;
    let _e49 = p;
    let _e52 = uSize;
    vRay = ((_e39 + ((_e40 * _e41.x) * _e44.x)) + ((_e48 * _e49.y) * _e52.y));
    let _e57 = p;
    gl_Position = vec4<f32>(_e57.x, _e57.y, 1f, 1f);
    return;
}

fn main_1() {
    let _e30 = pv_uniforms;
    uRight = _e30.pv_uRight;
    let _e32 = pv_uniforms;
    uUp = _e32.pv_uUp;
    let _e34 = pv_uniforms;
    uLook = _e34.pv_uLook;
    let _e36 = pv_uniforms;
    uSize = _e36.pv_uSize;
    let _e38 = pv_uniforms;
    uClip = _e38.pv_uClip;
    pv_main();
    let _e41 = gl_Position;
    let _e43 = gl_Position;
    gl_Position.z = ((_e41.z + _e43.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e40 = vRay;
    let _e42 = vScreen;
    let _e44 = gl_Position;
    return VertexOutput(_e40, _e42, _e44);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_uRight: vec3<f32>,
    pv_uUp: vec3<f32>,
    pv_uLook: vec3<f32>,
    pv_uSize: vec2<f32>,
    pv_uClip: vec4<f32>,
    pv_galaxyBasis: mat3x3<f32>,
    pv_galaxyEye: vec3<f32>,
    pv_galaxyShape: vec4<f32>,
    pv_galaxyOptics: vec4<f32>,
    pv_galaxySeed: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const AMBER: vec3<f32> = vec3<f32>(1f, 0.747f, 0.447f);
const BLUE: vec3<f32> = vec3<f32>(0.385f, 0.605f, 1f);
const ION: vec3<f32> = vec3<f32>(1f, 0.197f, 0.377f);
const ABSORPTION: vec3<f32> = vec3<f32>(0.61f, 0.92f, 1.42f);

var<private> galaxyBasis: mat3x3<f32>;
var<private> galaxyEye: vec3<f32>;
var<private> galaxyShape: vec4<f32>;
var<private> galaxyOptics: vec4<f32>;
var<private> galaxySeed: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_galaxyNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_galaxyNoise_sampler: sampler;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e32 = value_1;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e32 = value_3;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e32 = value_5;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e32 = value_7;
    let _e33 = dpdy(_e32);
    return -(_e33);
}

fn sq(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e36 = x_1;
    let _e37 = x_1;
    return (_e36 * _e37);
}

fn bell(x_2: f32) -> f32 {
    var x_3: f32;

    x_3 = x_2;
    let _e36 = x_3;
    let _e38 = x_3;
    return exp((-(_e36) * _e38));
}

fn noiseAt(p: vec3<f32>, pixel: f32) -> f32 {
    var p_1: vec3<f32>;
    var pixel_1: f32;
    var tile: vec3<f32>;
    var f: vec3<f32>;
    var uv: vec2<f32>;
    var mip: f32;
    var a: f32;
    var b: f32;

    p_1 = p;
    pixel_1 = pixel;
    let _e38 = p_1;
    tile = floor(_e38);
    let _e41 = p_1;
    f = fract(_e41);
    let _e44 = f;
    let _e45 = f;
    let _e49 = f;
    f = ((_e44 * _e45) * (vec3(3f) - (2f * _e49)));
    let _e54 = tile;
    let _e56 = f;
    let _e59 = tile;
    uv = ((_e54.xy + _e56.xy) + (_e59.z * vec2<f32>(37f, 17f)));
    let _e69 = pixel_1;
    mip = max(0f, log2(max(0.001f, _e69)));
    let _e74 = uv;
    let _e81 = mip;
    let _e82 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, ((_e74 + vec2(0.5f)) / vec2(256f)), _e81);
    a = _e82.x;
    let _e85 = uv;
    let _e93 = mip;
    let _e94 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, ((_e85 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), _e93);
    b = _e94.x;
    let _e97 = a;
    let _e98 = b;
    let _e99 = f;
    return mix(_e97, _e98, _e99.z);
}

fn atlas(p_2: vec2<f32>, width: f32, scale: f32) -> vec4<f32> {
    var p_3: vec2<f32>;
    var width_1: f32;
    var scale_1: f32;

    p_3 = p_2;
    width_1 = width;
    scale_1 = scale;
    let _e40 = p_3;
    let _e41 = scale_1;
    let _e51 = width_1;
    let _e52 = scale_1;
    let _e57 = textureSampleLevel(pv_galaxyNoise_texture, pv_galaxyNoise_sampler, (((_e40 * _e41) + vec2(0.5f)) / vec2(256f)), max(0f, log2(max(0.001f, (_e51 * _e52)))));
    return _e57;
}

fn bulge(ray: vec3<f32>, profile: i32) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var profile_1: i32;
    var spheroid: bool;
    var local: f32;
    var local_1: f32;
    var local_2: f32;
    var squash: vec3<f32>;
    var eye: vec3<f32>;
    var dir: vec3<f32>;
    var b_1: f32;
    var forward: f32;
    var front: f32;
    var local_3: f32;
    var core: f32;
    var halo: f32;
    var local_4: f32;
    var local_5: f32;
    var local_6: f32;
    var local_7: f32;
    var local_8: f32;
    var gain: f32;
    var local_9: f32;

    ray_1 = ray;
    profile_1 = profile;
    let _e38 = profile_1;
    spheroid = (_e38 >= 6i);
    let _e43 = profile_1;
    if (_e43 == 8i) {
        local_2 = 1.09f;
    } else {
        let _e47 = profile_1;
        if (_e47 == 6i) {
            local_1 = 1.46f;
        } else {
            let _e51 = profile_1;
            if (_e51 == 7i) {
                local = 1.95f;
            } else {
                local = 2.1f;
            }
            let _e57 = local;
            local_1 = _e57;
        }
        let _e59 = local_1;
        local_2 = _e59;
    }
    let _e61 = local_2;
    squash = vec3<f32>(1f, _e61, 1f);
    let _e65 = galaxyEye;
    let _e66 = squash;
    eye = (_e65 * _e66);
    let _e69 = ray_1;
    let _e70 = squash;
    dir = normalize((_e69 * _e70));
    let _e74 = eye;
    let _e75 = dir;
    b_1 = length(cross(_e74, _e75));
    let _e79 = dir;
    let _e80 = eye;
    forward = dot(_e79, -(normalize(_e80)));
    let _e88 = forward;
    front = smoothstep(-0.4f, 0.89f, _e88);
    let _e92 = b_1;
    let _e93 = profile_1;
    if (_e93 == 7i) {
        local_3 = 0.14f;
    } else {
        local_3 = 0.109f;
    }
    let _e99 = local_3;
    let _e101 = sq((_e92 / _e99));
    let _e106 = front;
    core = (pow((1f + _e101), -1.62f) * _e106);
    let _e111 = b_1;
    let _e116 = front;
    halo = (exp((-5.3f * _e111)) * (0.32f + (0.68f * _e116)));
    let _e121 = profile_1;
    if (_e121 == 8i) {
        local_8 = 0.95f;
    } else {
        let _e125 = profile_1;
        if (_e125 == 6i) {
            local_7 = 0.86f;
        } else {
            let _e129 = profile_1;
            if (_e129 == 7i) {
                local_6 = 0.91f;
            } else {
                let _e133 = profile_1;
                if (_e133 == 1i) {
                    local_5 = 0.68f;
                } else {
                    let _e137 = profile_1;
                    if (_e137 == 5i) {
                        local_4 = 0.47f;
                    } else {
                        local_4 = 0.17f;
                    }
                    let _e143 = local_4;
                    local_5 = _e143;
                }
                let _e145 = local_5;
                local_6 = _e145;
            }
            let _e147 = local_6;
            local_7 = _e147;
        }
        let _e149 = local_7;
        local_8 = _e149;
    }
    let _e151 = local_8;
    gain = _e151;
    let _e157 = spheroid;
    if _e157 {
        local_9 = 0.32f;
    } else {
        local_9 = 0.17f;
    }
    let _e161 = local_9;
    let _e164 = gain;
    let _e167 = core;
    let _e170 = halo;
    return ((mix(AMBER, vec3<f32>(1f, 0.91f, 0.73f), vec3(_e161)) * _e164) * ((0.61f * _e167) + (0.13f * _e170)));
}

fn region(ray_2: vec3<f32>, center: vec3<f32>, size: f32, luminosity: f32, width_2: f32, color: vec3<f32>) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var center_1: vec3<f32>;
    var size_1: f32;
    var luminosity_1: f32;
    var width_3: f32;
    var color_1: vec3<f32>;
    var offset: vec3<f32>;
    var t: f32;
    var q: vec3<f32>;
    var r: f32;
    var p_4: vec3<f32>;
    var cloud: f32;
    var vein: f32;
    var knots: f32;
    var shell: f32;
    var haze: f32;
    var glow: f32;
    var gas: vec3<f32>;

    ray_3 = ray_2;
    center_1 = center;
    size_1 = size;
    luminosity_1 = luminosity;
    width_3 = width_2;
    color_1 = color;
    let _e46 = center_1;
    let _e47 = galaxyEye;
    offset = (_e46 - _e47);
    let _e50 = offset;
    let _e51 = ray_3;
    t = dot(_e50, _e51);
    let _e54 = t;
    if (_e54 <= 0f) {
        return vec3(0f);
    }
    let _e59 = ray_3;
    let _e60 = t;
    let _e62 = offset;
    let _e64 = size_1;
    q = (((_e59 * _e60) - _e62) / vec3(_e64));
    let _e68 = q;
    let _e69 = q;
    r = dot(_e68, _e69);
    let _e72 = r;
    if (_e72 > 10f) {
        return vec3(0f);
    }
    let _e77 = q;
    let _e80 = center_1;
    p_4 = ((_e77 * 4.73f) + (_e80 * 73.9f));
    let _e85 = p_4;
    let _e86 = width_3;
    let _e87 = t;
    let _e91 = size_1;
    let _e93 = noiseAt(_e85, (((_e86 * _e87) * 5f) / _e91));
    cloud = _e93;
    let _e95 = p_4;
    let _e98 = cloud;
    let _e103 = width_3;
    let _e104 = t;
    let _e108 = size_1;
    let _e110 = noiseAt(((_e95 * 3.13f) + vec3((_e98 * 2.7f))), (((_e103 * _e104) * 15f) / _e108));
    vein = _e110;
    let _e115 = cloud;
    let _e118 = vein;
    knots = smoothstep(0.52f, 0.81f, ((0.56f * _e115) + (0.51f * _e118)));
    let _e123 = r;
    let _e128 = cloud;
    let _e135 = bell((((sqrt(_e123) - 0.74f) + (0.3f * (_e128 - 0.5f))) / 0.29f));
    shell = _e135;
    let _e137 = r;
    let _e144 = cloud;
    haze = (exp((-(_e137) * 0.64f)) * (0.14f + (0.69f * _e144)));
    let _e149 = r;
    let _e156 = knots;
    let _e160 = shell;
    let _e163 = vein;
    glow = ((exp((-(_e149) * 1.63f)) * (0.32f + (1.57f * _e156))) + (_e160 * (0.14f + (0.62f * _e163))));
    let _e169 = color_1;
    let _e170 = haze;
    let _e173 = glow;
    gas = (_e169 * ((_e170 * 0.4f) + (_e173 * 0.56f)));
    let _e179 = gas;
    let _e180 = cloud;
    let _e181 = sq(_e180);
    let _e183 = r;
    let _e192 = luminosity_1;
    return ((_e179 + (((BLUE * _e181) * exp((-(_e183) * 2.1f))) * 0.43f)) * _e192);
}

fn landmark(ray_4: vec3<f32>, profile_2: i32, width_4: f32) -> vec3<f32> {
    var ray_5: vec3<f32>;
    var profile_3: i32;
    var width_5: f32;
    var companion: vec3<f32>;
    var c: f32;
    var r_1: f32;
    var glow_1: f32;
    var local_10: vec3<f32>;
    var axis: vec3<f32>;
    var line: vec3<f32>;
    var altitude: f32;
    var distance_: f32;
    var bright: f32;
    var w: f32;
    var taper: f32;
    var inView: f32;

    ray_5 = ray_4;
    profile_3 = profile_2;
    width_5 = width_4;
    let _e40 = profile_3;
    if (_e40 == 2i) {
        {
            let _e43 = ray_5;
            let _e50 = width_5;
            let _e51 = region(_e43, vec3<f32>(0.194f, 0.01f, 0.326f), 0.012f, 0.22f, _e50, ION);
            let _e52 = ray_5;
            let _e62 = width_5;
            let _e63 = region(_e52, vec3<f32>(-0.286f, -0.006f, -0.31f), 0.041f, 0.088f, _e62, ION);
            return (_e51 + _e63);
        }
    }
    let _e65 = profile_3;
    if (_e65 == 3i) {
        {
            let _e68 = ray_5;
            let _e76 = width_5;
            let _e77 = region(_e68, vec3<f32>(0.325f, 0.004f, -0.193f), 0.019f, 0.31f, _e76, ION);
            let _e78 = ray_5;
            let _e86 = width_5;
            let _e91 = region(_e78, vec3<f32>(0.202f, 0.012f, -0.266f), 0.036f, 0.123f, _e86, vec3<f32>(0.55f, 0.38f, 1f));
            return (_e77 + _e91);
        }
    }
    let _e93 = profile_3;
    if (_e93 == 4i) {
        {
            let _e96 = ray_5;
            let _e104 = width_5;
            let _e105 = region(_e96, vec3<f32>(-0.32f, 0.014f, 0.028f), 0.039f, 0.115f, _e104, BLUE);
            let _e106 = ray_5;
            let _e115 = width_5;
            let _e116 = region(_e106, vec3<f32>(0.34f, -0.023f, -0.18f), 0.072f, 0.083f, _e115, ION);
            return (_e105 + _e116);
        }
    }
    let _e118 = profile_3;
    if (_e118 == 5i) {
        {
            let _e126 = galaxyEye;
            companion = (vec3<f32>(-0.815f, 0.076f, 0.538f) - _e126);
            let _e129 = ray_5;
            let _e130 = companion;
            c = dot(_e129, _e130);
            let _e133 = companion;
            let _e134 = ray_5;
            r_1 = length(cross(_e133, _e134));
            let _e139 = r_1;
            let _e146 = r_1;
            let _e149 = bell((_e146 / 0.027f));
            glow_1 = ((0.165f * exp((-(_e139) * 14f))) + (0.19f * _e149));
            let _e157 = glow_1;
            let _e161 = c;
            let _e167 = r_1;
            return (((vec3<f32>(1f, 0.81f, 0.59f) * _e157) * smoothstep(0f, 0.1f, _e161)) * (1f - smoothstep(0.17f, 0.28f, _e167)));
        }
    }
    let _e171 = profile_3;
    let _e174 = profile_3;
    if ((_e171 == 6i) || (_e174 == 8i)) {
        {
            let _e178 = profile_3;
            if (_e178 == 8i) {
                local_10 = vec3<f32>(0.3f, 0.944f, -0.152f);
            } else {
                local_10 = vec3<f32>(0.12f, 0.98f, 0.15f);
            }
            let _e191 = local_10;
            axis = normalize(_e191);
            let _e194 = axis;
            let _e195 = ray_5;
            line = cross(_e194, _e195);
            let _e198 = galaxyEye;
            let _e199 = ray_5;
            let _e201 = line;
            let _e204 = line;
            let _e205 = line;
            altitude = (dot(cross(_e198, _e199), _e201) / max(0.0001f, dot(_e204, _e205)));
            let _e210 = galaxyEye;
            let _e211 = altitude;
            let _e212 = axis;
            let _e215 = ray_5;
            distance_ = length(cross((_e210 - (_e211 * _e212)), _e215));
            let _e219 = altitude;
            let _e224 = bell(((_e219 - 0.025f) / 0.006f));
            let _e226 = altitude;
            let _e231 = bell(((_e226 - 0.047f) / 0.005f));
            let _e235 = altitude;
            let _e240 = bell(((_e235 - 0.074f) / 0.008f));
            bright = ((_e224 + (0.65f * _e231)) + (0.89f * _e240));
            let _e246 = altitude;
            let _e251 = width_5;
            w = ((0.0036f + (max(0f, _e246) * 0.04f)) + (_e251 * 0.2f));
            let _e259 = altitude;
            let _e264 = altitude;
            taper = ((1f - smoothstep(0.072f, 0.114f, _e259)) * smoothstep(0.006f, 0.019f, _e264));
            let _e270 = altitude;
            let _e271 = axis;
            let _e273 = galaxyEye;
            let _e275 = ray_5;
            inView = smoothstep(0f, 0.04f, dot(((_e270 * _e271) - _e273), _e275));
            let _e279 = inView;
            let _e281 = taper;
            let _e283 = distance_;
            let _e284 = w;
            let _e286 = bell((_e283 / _e284));
            let _e289 = bright;
            let _e294 = distance_;
            let _e296 = w;
            let _e299 = bell((_e294 / (2.4f * _e296)));
            return ((((BLUE * _e279) * _e281) * ((_e286 * (0.2f + (0.49f * _e289))) + (0.12f * _e299))) * 0.44f);
        }
    }
    return vec3(0f);
}

fn medium(p_5: vec2<f32>, radius: f32, profile_4: i32, cloud_1: vec4<f32>) -> vec4<f32> {
    var p_6: vec2<f32>;
    var radius_1: f32;
    var profile_5: i32;
    var cloud_2: vec4<f32>;
    var pitch: f32;
    var azimuth: f32;
    var armPhase: f32;
    var arm: f32;
    var rail: f32;
    var envelope: f32;
    var field: f32;
    var density: vec4<f32>;
    var r_2: f32;
    var longArc: f32;
    var ring: f32;
    var lane: f32;
    var q_1: vec2<f32>;
    var bar: f32;
    var wing: f32;
    var old: f32;
    var young: f32;
    var ring_1: f32;

    p_6 = p_5;
    radius_1 = radius;
    profile_5 = profile_4;
    cloud_2 = cloud_1;
    let _e42 = galaxyShape;
    pitch = _e42.z;
    let _e45 = p_6;
    let _e47 = p_6;
    azimuth = atan2(_e45.y, _e47.x);
    let _e51 = galaxyShape;
    let _e53 = azimuth;
    let _e54 = pitch;
    let _e55 = radius_1;
    let _e62 = galaxyShape;
    armPhase = ((_e51.y * (_e53 + (_e54 * log((_e55 + 0.15f))))) + _e62.w);
    let _e66 = armPhase;
    let _e68 = cloud_2;
    let _e75 = azimuth;
    armPhase = (_e66 + ((1.17f * (_e68.x - 0.5f)) + (0.28f * sin(((3f * _e75) + 0.5f)))));
    let _e85 = armPhase;
    arm = pow((0.5f + (0.5f * cos(_e85))), 2.68f);
    let _e94 = armPhase;
    rail = pow((0.5f + (0.5f * cos((_e94 + 0.72f)))), 5.4f);
    let _e106 = radius_1;
    let _e109 = radius_1;
    envelope = ((1f - smoothstep(0.87f, 1.13f, _e106)) * exp((-(_e109) * 2.19f)));
    let _e118 = cloud_2;
    field = (0.31f + (0.92f * _e118.x));
    let _e125 = arm;
    let _e130 = cloud_2;
    let _e137 = arm;
    let _e140 = field;
    let _e144 = arm;
    let _e147 = cloud_2;
    let _e149 = sq(_e147.y);
    let _e153 = rail;
    let _e156 = field;
    density = vec4<f32>(((0.31f + (0.47f * _e125)) * (0.69f + (0.72f * _e130.z))), ((0.11f + (0.78f * _e137)) * _e140), ((0.031f + (0.24f * _e144)) * _e149), ((0.16f + (0.96f * _e153)) * _e156));
    let _e160 = profile_5;
    if (_e160 == 1i) {
        {
            let _e163 = p_6;
            r_2 = length((_e163 - vec2<f32>(-0.041f, 0.033f)));
            let _e173 = azimuth;
            let _e179 = azimuth;
            longArc = ((0.43f + (0.028f * cos(_e173))) + (0.01f * cos(((2f * _e179) + 0.49f))));
            let _e187 = r_2;
            let _e188 = longArc;
            let _e192 = bell(((_e187 - _e188) / 0.079f));
            ring = _e192;
            let _e194 = r_2;
            let _e195 = longArc;
            let _e200 = cloud_2;
            let _e208 = bell(((((_e194 - _e195) - 0.016f) - (0.035f * (_e200.z - 0.5f))) / 0.035f));
            lane = _e208;
            let _e210 = density;
            let _e211 = ring;
            let _e214 = field;
            let _e217 = cloud_2;
            let _e226 = lane;
            density = (_e210 + ((_e211 * vec4<f32>(0.19f, (0.62f * _e214), (0.09f * _e217.y), 0f)) + vec4<f32>(0f, 0f, 0f, (_e226 * 0.94f))));
        }
    }
    let _e232 = profile_5;
    if (_e232 == 2i) {
        let _e235 = density;
        density = (_e235 * vec4<f32>(0.59f, 1.52f, 1.95f, 0.69f));
    }
    let _e242 = profile_5;
    let _e245 = profile_5;
    if ((_e242 == 3i) || (_e245 == 4i)) {
        {
            let _e249 = p_6;
            let _e254 = p_6;
            q_1 = vec2<f32>(dot(_e249, vec2<f32>(0.9f, 0.435f)), dot(_e254, vec2<f32>(-0.435f, 0.9f)));
            let _e262 = q_1;
            let _e267 = q_1;
            bar = exp(-(dot((_e262 / vec2<f32>(0.53f, 0.174f)), (_e267 / vec2<f32>(0.53f, 0.174f)))));
            let _e276 = q_1;
            let _e287 = bell(length(((_e276 - vec2<f32>(0.36f, -0.21f)) / vec2<f32>(0.54f, 0.24f))));
            wing = _e287;
            let _e291 = bar;
            let _e295 = wing;
            let _e298 = field;
            old = (((0.41f + (0.56f * _e291)) + (0.42f * _e295)) * _e298);
            let _e303 = bar;
            let _e307 = wing;
            let _e312 = cloud_2;
            young = (((0.34f + (0.91f * _e303)) + (0.68f * _e307)) * (0.37f + (0.85f * _e312.y)));
            let _e318 = old;
            let _e319 = young;
            let _e320 = young;
            let _e321 = cloud_2;
            let _e323 = sq(_e321.z);
            let _e328 = bar;
            let _e332 = field;
            density = vec4<f32>(_e318, _e319, ((_e320 * _e323) * 0.32f), ((0.32f + (_e328 * 0.47f)) * _e332));
        }
    }
    let _e335 = profile_5;
    if (_e335 == 5i) {
        let _e338 = density;
        density = (_e338 * vec4<f32>(0.81f, 1.46f, 1.22f, 1.05f));
    }
    let _e345 = profile_5;
    if (_e345 == 6i) {
        let _e354 = cloud_2;
        density = vec4<f32>(0.43f, 0.11f, 0.027f, (2.13f * (0.47f + (0.86f * _e354.x))));
    }
    let _e360 = profile_5;
    if (_e360 == 7i) {
        {
            let _e363 = radius_1;
            let _e367 = cloud_2;
            let _e375 = bell((((_e363 - 0.732f) + (0.033f * (_e367.x - 0.5f))) / 0.106f));
            ring_1 = _e375;
            let _e379 = ring_1;
            let _e383 = ring_1;
            let _e387 = ring_1;
            let _e389 = rail;
            density = vec4<f32>((0.18f + (0.4f * _e379)), (0.083f * _e383), 0f, ((1.64f * _e387) + (_e389 * 0.14f)));
        }
    }
    let _e394 = density;
    let _e395 = envelope;
    return (_e394 * _e395);
}

fn pv_main() {
    var ray_6: vec3<f32>;
    var pixel_2: f32;
    var profile_6: i32;
    var age: vec3<f32>;
    var light: vec3<f32> = vec3(0f);
    var transmission: vec3<f32> = vec3(1f);
    var horizontal: f32;
    var dir_1: vec2<f32>;
    var projection: f32;
    var beyond: f32;
    var width_6: f32;
    var seed: vec2<f32>;
    var angularWarp: f32;
    var local_11: f32;
    var local_12: f32;
    var thick: f32;
    var local_13: f32;
    var local_14: f32;
    var local_15: f32;
    var thin: f32;
    var angular: vec3<f32>;
    var n: f32;
    var wisps: f32;
    var grit: f32;
    var filament: f32;
    var web: f32;
    var dustOdds: f32;
    var bandEdge: f32;
    var stepLength: f32;
    var i: i32 = 0i;
    var t_1: f32;
    var p_7: vec2<f32>;
    var r_3: f32;
    var clouds: vec4<f32>;
    var swirls: vec4<f32>;
    var density_1: vec4<f32>;
    var warped: f32;
    var h: f32;
    var fade: f32;
    var disk: f32;
    var youth: f32;
    var lane_1: f32;
    var local_16: f32;
    var extinction: vec3<f32>;
    var emitted: vec3<f32>;
    var radiance: vec3<f32>;
    var color_2: vec3<f32>;
    var alpha: f32;

    let _e34 = galaxyBasis;
    let _e35 = vRay_1;
    ray_6 = normalize((_e34 * _e35));
    let _e39 = ray_6;
    let _e40 = dpdx(_e39);
    let _e42 = ray_6;
    let _e43 = pv_dFdy_2(_e42);
    pixel_2 = max(length(_e40), length(_e43));
    let _e47 = galaxyShape;
    profile_6 = i32(_e47.x);
    let _e51 = ray_6;
    let _e52 = profile_6;
    let _e53 = bulge(_e51, _e52);
    age = _e53;
    let _e61 = ray_6;
    horizontal = length(_e61.xz);
    let _e65 = profile_6;
    let _e68 = horizontal;
    let _e72 = ray_6;
    if (((_e65 != 8i) && (_e68 > 0.2f)) && (abs(_e72.y) < 0.64f)) {
        {
            let _e78 = ray_6;
            let _e80 = horizontal;
            dir_1 = (_e78.xz / vec2(_e80));
            let _e84 = galaxyEye;
            let _e86 = dir_1;
            projection = dot(_e84.xz, _e86);
            let _e94 = galaxyEye;
            let _e96 = galaxyEye;
            let _e100 = projection;
            let _e101 = sq(_e100);
            let _e105 = projection;
            beyond = max(0.12f, (sqrt(max(0f, ((1.3455999f - dot(_e94.xz, _e96.xz)) + _e101))) - _e105));
            let _e110 = pixel_2;
            let _e111 = beyond;
            width_6 = max(0.004f, (_e110 * _e111));
            let _e115 = galaxySeed;
            let _e118 = galaxySeed;
            seed = vec2<f32>((_e115 * 28.6f), (-(_e118) * 57.4f));
            let _e126 = ray_6;
            let _e130 = ray_6;
            let _e134 = galaxyShape;
            let _e141 = ray_6;
            let _e145 = ray_6;
            angularWarp = ((0.021f * sin((((3f * _e126.x) + (4f * _e130.z)) + _e134.w))) + (0.01f * sin(((7f * _e141.x) - (5.3f * _e145.z)))));
            let _e153 = profile_6;
            let _e156 = profile_6;
            if ((_e153 == 3i) || (_e156 == 4i)) {
                local_12 = 0.067f;
            } else {
                let _e161 = profile_6;
                if (_e161 == 7i) {
                    local_11 = 0.026f;
                } else {
                    local_11 = 0.041f;
                }
                let _e167 = local_11;
                local_12 = _e167;
            }
            let _e169 = local_12;
            thick = _e169;
            let _e171 = profile_6;
            if (_e171 == 6i) {
                local_15 = 0.012f;
            } else {
                let _e175 = profile_6;
                if (_e175 == 7i) {
                    local_14 = 0.0069f;
                } else {
                    let _e179 = profile_6;
                    let _e182 = profile_6;
                    if ((_e179 == 3i) || (_e182 == 4i)) {
                        local_13 = 0.025f;
                    } else {
                        local_13 = 0.014f;
                    }
                    let _e189 = local_13;
                    local_14 = _e189;
                }
                let _e191 = local_14;
                local_15 = _e191;
            }
            let _e193 = local_15;
            thin = _e193;
            let _e195 = ray_6;
            let _e201 = seed;
            let _e204 = seed;
            angular = ((_e195 * vec3<f32>(63f, 82f, 63f)) + vec3<f32>(_e201.x, 8.74f, _e204.y));
            let _e209 = angular;
            let _e210 = pixel_2;
            let _e213 = noiseAt(_e209, (_e210 * 82f));
            n = _e213;
            let _e215 = angular;
            let _e219 = n;
            let _e223 = pixel_2;
            let _e226 = noiseAt(((_e215 * 2.68f) + vec3((3.1f * _e219))), (_e223 * 220f));
            wisps = _e226;
            let _e228 = angular;
            let _e232 = wisps;
            let _e236 = pixel_2;
            let _e239 = noiseAt(((_e228 * 6.79f) + vec3((2.6f * _e232))), (_e236 * 562f));
            grit = _e239;
            let _e244 = n;
            let _e247 = wisps;
            let _e251 = grit;
            filament = smoothstep(0.12f, 0.68f, (((0.6f * _e244) + (0.28f * _e247)) + (0.17f * _e251)));
            let _e260 = wisps;
            let _e263 = n;
            let _e273 = grit;
            web = ((1f - smoothstep(0.028f, 0.155f, abs((((0.64f * _e260) + (0.36f * _e263)) - 0.503f)))) * smoothstep(0.18f, 0.6f, _e273));
            let _e279 = filament;
            let _e283 = web;
            dustOdds = ((0.55f + (0.86f * _e279)) + (0.78f * _e283));
            let _e290 = ray_6;
            bandEdge = (1f - smoothstep(0.48f, 0.64f, abs(_e290.y)));
            let _e296 = beyond;
            stepLength = (_e296 / 6f);
            loop {
                let _e302 = i;
                if !((_e302 < 6i)) {
                    break;
                }
                {
                    let _e309 = i;
                    let _e313 = stepLength;
                    t_1 = ((f32(_e309) + 0.5f) * _e313);
                    let _e316 = galaxyEye;
                    let _e318 = dir_1;
                    let _e319 = t_1;
                    p_7 = (_e316.xz + (_e318 * _e319));
                    let _e323 = p_7;
                    r_3 = length(_e323);
                    let _e326 = p_7;
                    let _e327 = seed;
                    let _e329 = width_6;
                    let _e331 = atlas((_e326 + _e327), _e329, 12.76f);
                    clouds = _e331;
                    let _e333 = p_7;
                    let _e334 = seed;
                    let _e338 = clouds;
                    let _e346 = width_6;
                    let _e348 = atlas(((_e333 - (_e334 * 0.52f)) + ((_e338.yz - vec2(0.5f)) * 0.064f)), _e346, 33.2f);
                    swirls = _e348;
                    let _e350 = clouds;
                    let _e351 = swirls;
                    clouds = mix(_e350, _e351, vec4(0.45f));
                    let _e355 = p_7;
                    let _e356 = r_3;
                    let _e357 = profile_6;
                    let _e358 = clouds;
                    let _e359 = medium(_e355, _e356, _e357, _e358);
                    density_1 = _e359;
                    let _e361 = angularWarp;
                    let _e362 = t_1;
                    let _e366 = r_3;
                    let _e372 = p_7;
                    let _e376 = p_7;
                    warped = ((_e361 * _e362) + ((0.045f * max(0f, (_e366 - 0.36f))) * sin(((5f * _e372.x) - (3.1f * _e376.y)))));
                    let _e384 = profile_6;
                    if (_e384 == 6i) {
                        let _e387 = warped;
                        let _e390 = p_7;
                        let _e394 = p_7;
                        let _e402 = p_7;
                        warped = (_e387 + ((0.023f * sin(((5.4f * _e390.x) - (4.1f * _e394.y)))) + (0.015f * sin((8.7f * _e402.y)))));
                    }
                    let _e409 = profile_6;
                    if (_e409 == 7i) {
                        let _e414 = p_7;
                        let _e418 = p_7;
                        warped = (0.0058f * sin(((10f * _e414.x) + (7f * _e418.y))));
                    }
                    let _e424 = galaxyEye;
                    let _e426 = ray_6;
                    let _e428 = t_1;
                    let _e430 = horizontal;
                    let _e433 = warped;
                    h = ((_e424.y + ((_e426.y * _e428) / _e430)) - _e433);
                    let _e438 = t_1;
                    let _e440 = bandEdge;
                    fade = (smoothstep(0.045f, 0.17f, _e438) * _e440);
                    let _e443 = h;
                    let _e444 = thick;
                    let _e446 = bell((_e443 / _e444));
                    let _e447 = fade;
                    disk = (_e446 * _e447);
                    let _e450 = h;
                    let _e451 = thick;
                    let _e457 = bell((_e450 / ((_e451 * 0.57f) + 0.013f)));
                    let _e458 = fade;
                    youth = (_e457 * _e458);
                    let _e461 = h;
                    let _e462 = thin;
                    let _e464 = bell((_e461 / _e462));
                    let _e465 = bandEdge;
                    lane_1 = (_e464 * _e465);
                    let _e468 = profile_6;
                    let _e471 = profile_6;
                    if ((_e468 == 1i) || (_e471 == 6i)) {
                        let _e475 = lane_1;
                        let _e477 = h;
                        let _e481 = clouds;
                        let _e487 = thin;
                        let _e491 = bell((((_e477 - 0.021f) - (0.012f * (_e481.y - 0.5f))) / (_e487 * 0.57f)));
                        lane_1 = (_e475 + (0.41f * _e491));
                    }
                    let _e503 = density_1;
                    let _e505 = lane_1;
                    let _e507 = dustOdds;
                    let _e509 = stepLength;
                    let _e511 = profile_6;
                    if (_e511 == 7i) {
                        local_16 = 11f;
                    } else {
                        local_16 = 8.2f;
                    }
                    let _e517 = local_16;
                    extinction = exp((vec3<f32>(-0.61f, -0.92f, -1.42f) * ((((_e503.w * _e505) * _e507) * _e509) * _e517)));
                    let _e522 = density_1;
                    let _e524 = disk;
                    let _e528 = n;
                    let _e533 = density_1;
                    let _e535 = youth;
                    let _e539 = wisps;
                    let _e545 = density_1;
                    let _e547 = youth;
                    let _e552 = n;
                    let _e555 = grit;
                    emitted = (((AMBER * ((_e522.x * _e524) * (0.68f + (0.54f * _e528)))) + (BLUE * ((_e533.y * _e535) * (0.52f + (0.71f * _e539))))) + (ION * ((_e545.z * _e547) * smoothstep(0.39f, 0.73f, ((0.6f * _e552) + (0.59f * _e555))))));
                    let _e563 = light;
                    let _e564 = emitted;
                    let _e565 = extinction;
                    let _e568 = transmission;
                    let _e570 = stepLength;
                    light = (_e563 + (((_e564 * sqrt(_e565)) * _e568) * _e570));
                    let _e573 = transmission;
                    let _e574 = extinction;
                    transmission = (_e573 * _e574);
                }
                continuing {
                    let _e306 = i;
                    i = (_e306 + 1i);
                }
            }
        }
    }
    let _e576 = light;
    let _e577 = age;
    let _e580 = transmission;
    let _e586 = ray_6;
    let _e587 = profile_6;
    let _e588 = pixel_2;
    let _e589 = landmark(_e586, _e587, _e588);
    let _e592 = transmission;
    radiance = ((_e576 + (_e577 * (vec3(0.38f) + (0.62f * _e580)))) + (_e589 * (vec3(0.56f) + (0.44f * _e592))));
    let _e602 = radiance;
    color_2 = pow((vec3(1f) - exp((-(max(vec3(0f), _e602)) * 0.88f))), vec3(0.8f));
    let _e615 = transmission;
    alpha = (1f - dot(_e615, vec3<f32>(0.25f, 0.55f, 0.2f)));
    let _e623 = color_2;
    let _e626 = min(_e623, vec3(0.92f));
    let _e627 = alpha;
    pv_fragColor = vec4<f32>(_e626.x, _e626.y, _e626.z, _e627);
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    galaxyBasis = _e34.pv_galaxyBasis;
    let _e36 = pv_uniforms;
    galaxyEye = _e36.pv_galaxyEye;
    let _e38 = pv_uniforms;
    galaxyShape = _e38.pv_galaxyShape;
    let _e40 = pv_uniforms;
    galaxyOptics = _e40.pv_galaxyOptics;
    let _e42 = pv_uniforms;
    galaxySeed = _e42.pv_galaxySeed;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e50 = pv_fragColor;
    return FragmentOutput(_e50);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`uRight`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`uUp`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`uLook`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`uSize`,type:`vec2`,count:1,array:!1,offset:48,stride:8,columns:1,rows:2,kind:`float`},{name:`uClip`,type:`vec4`,count:1,array:!1,offset:64,stride:16,columns:1,rows:4,kind:`float`},{name:`galaxyBasis`,type:`mat3`,count:1,array:!1,offset:80,stride:48,columns:3,rows:3,kind:`float`},{name:`galaxyEye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`galaxyShape`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`galaxyOptics`,type:`vec4`,count:1,array:!1,offset:160,stride:16,columns:1,rows:4,kind:`float`},{name:`galaxySeed`,type:`float`,count:1,array:!1,offset:176,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:192,textures:[{name:`galaxyNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};