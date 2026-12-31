var e={label:`regolith`,vertex:`struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_sun: vec3<f32>,
    pv_icy: f32,
    pv_opacity: f32,
    pv_lit: f32,
    pv_shadowPass: f32,
    pv_shadowClip: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct VertexOutput {
    @location(0) localPos: vec3<f32>,
    @location(1) outward: vec3<f32>,
    @location(2) worldPos: vec3<f32>,
    @location(3) ao: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> localPos: vec3<f32>;
var<private> outward: vec3<f32>;
var<private> worldPos: vec3<f32>;
var<private> ao: f32;
var<private> occlusion_1: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e34 = occlusion_1;
    ao = _e34;
    let _e35 = position_1;
    localPos = _e35;
    let _e36 = modelMatrix;
    let _e37 = position_1;
    worldPos = (_e36 * vec4<f32>(_e37.x, _e37.y, _e37.z, 1f)).xyz;
    let _e45 = normalMatrix;
    let _e46 = normal_1;
    let _e47 = (_e45 * _e46);
    let _e53 = viewMatrix;
    outward = normalize((vec4<f32>(_e47.x, _e47.y, _e47.z, 0f) * _e53).xyz);
    let _e58 = projectionMatrix;
    let _e59 = viewMatrix;
    let _e61 = worldPos;
    gl_Position = ((_e58 * _e59) * vec4<f32>(_e61.x, _e61.y, _e61.z, 1f));
    return;
}

fn main_1() {
    let _e35 = pv_uniforms;
    modelMatrix = _e35.pv_modelMatrix;
    let _e37 = pv_uniforms;
    projectionMatrix = _e37.pv_projectionMatrix;
    let _e39 = pv_uniforms;
    viewMatrix = _e39.pv_viewMatrix;
    let _e41 = pv_uniforms;
    normalMatrix = _e41.pv_normalMatrix;
    pv_main();
    let _e44 = gl_Position;
    let _e46 = gl_Position;
    gl_Position.z = ((_e44.z + _e46.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) occlusion: f32, @location(1) position: vec3<f32>, @location(2) normal: vec3<f32>) -> VertexOutput {
    occlusion_1 = occlusion;
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e52 = localPos;
    let _e54 = outward;
    let _e56 = worldPos;
    let _e58 = ao;
    let _e60 = gl_Position;
    return VertexOutput(_e52, _e54, _e56, _e58, _e60);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_sun: vec3<f32>,
    pv_icy: f32,
    pv_opacity: f32,
    pv_lit: f32,
    pv_shadowPass: f32,
    pv_shadowClip: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sun: vec3<f32>;
var<private> icy: f32;
var<private> opacity: f32;
var<private> lit: f32;
var<private> shadowPass: f32;
var<private> shadowClip: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_rocks_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_rocks_sampler: sampler;
@group(0) @binding(3)
var pv_shadowMapTex_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_shadowMapTex_sampler: sampler;
var<private> localPos_1: vec3<f32>;
var<private> outward_1: vec3<f32>;
var<private> worldPos_1: vec3<f32>;
var<private> ao_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e41 = value_1;
    let _e42 = dpdy(_e41);
    return -(_e42);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e41 = value_3;
    let _e42 = dpdy(_e41);
    return -(_e42);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e41 = value_5;
    let _e42 = dpdy(_e41);
    return -(_e42);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e41 = value_7;
    let _e42 = dpdy(_e41);
    return -(_e42);
}

fn visibility(point: vec3<f32>, angle: f32) -> f32 {
    var point_1: vec3<f32>;
    var angle_1: f32;
    var shadow: vec3<f32>;
    var value_8: f32 = 0f;
    var offset: f32;
    var j: i32 = -1i;
    var i: i32;
    var depth: f32;

    point_1 = point;
    angle_1 = angle;
    let _e43 = shadowPass;
    if (_e43 < 0.5f) {
        return 1f;
    }
    let _e47 = shadowClip;
    let _e48 = point_1;
    shadow = (((_e47 * vec4<f32>(_e48.x, _e48.y, _e48.z, 1f)).xyz * 0.5f) + vec3(0.5f));
    let _e64 = shadow;
    shadow.y = (1f - _e64.y);
    let _e72 = angle_1;
    offset = (0.00059f + (0.00106f * (1f - _e72)));
    loop {
        let _e80 = j;
        if !((_e80 < 2i)) {
            break;
        }
        i = -1i;
        loop {
            let _e90 = i;
            if !((_e90 < 2i)) {
                break;
            }
            {
                let _e97 = shadow;
                let _e99 = i;
                let _e101 = j;
                let _e108 = textureSample(pv_shadowMapTex_texture, pv_shadowMapTex_sampler, (_e97.xy + (vec2<f32>(f32(_e99), f32(_e101)) / vec2(1024f))));
                depth = _e108.x;
                let _e111 = value_8;
                let _e112 = shadow;
                let _e114 = offset;
                let _e116 = depth;
                value_8 = (_e111 + step((_e112.z - _e114), _e116));
            }
            continuing {
                let _e94 = i;
                i = (_e94 + 1i);
            }
        }
        continuing {
            let _e84 = j;
            j = (_e84 + 1i);
        }
    }
    let _e119 = value_8;
    return (_e119 / 9f);
}

fn grit(p: vec3<f32>) -> vec4<f32> {
    var p_1: vec3<f32>;
    var i_1: vec3<f32>;
    var d: vec3<f32>;
    var uv: vec2<f32>;

    p_1 = p;
    let _e41 = p_1;
    i_1 = floor(_e41);
    let _e44 = p_1;
    d = fract(_e44);
    let _e47 = d;
    let _e48 = d;
    let _e52 = d;
    d = ((_e47 * _e48) * (vec3(3f) - (2f * _e52)));
    let _e57 = i_1;
    let _e62 = i_1;
    let _e66 = d;
    uv = ((((_e57.xy + (vec2<f32>(73f, 29f) * _e62.z)) + _e66.xy) + vec2(0.5f)) / vec2(256f));
    let _e76 = uv;
    let _e78 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, _e76, 0f);
    let _e79 = uv;
    let _e92 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, (_e79 + vec2<f32>(0.28515625f, 0.11328125f)), 0f);
    let _e93 = d;
    return mix(_e78, _e92, vec4(_e93.z));
}

fn pv_main() {
    var n: vec3<f32>;
    var a: vec3<f32>;
    var p_2: vec3<f32>;
    var low: vec4<f32>;
    var medium: vec4<f32>;
    var grass: vec4<f32>;
    var grain: vec4<f32>;
    var dust: vec4<f32>;
    var layer: f32;
    var cliff: f32;
    var cracks: f32;
    var bed: f32;
    var height: f32;
    var dpdx_: vec3<f32>;
    var dpdy_: vec3<f32>;
    var dx: vec3<f32>;
    var dy: vec3<f32>;
    var left: vec3<f32>;
    var right: vec3<f32>;
    var slope: vec3<f32>;
    var bump: vec3<f32>;
    var fade: f32;
    var facing: f32;
    var direct: f32;
    var eye: vec3<f32>;
    var rust: vec3<f32>;
    var carbon: vec3<f32>;
    var c: vec3<f32>;
    var sheen: f32;
    var exposed: f32;
    var gap: f32;
    var light: vec3<f32>;

    let _e39 = outward_1;
    n = normalize(_e39);
    let _e42 = worldPos_1;
    let _e43 = dpdx(_e42);
    let _e44 = worldPos_1;
    let _e45 = pv_dFdy_2(_e44);
    a = normalize(cross(_e43, _e45));
    let _e49 = localPos_1;
    p_2 = _e49;
    let _e51 = p_2;
    let _e54 = grit((_e51 * 14.25f));
    low = _e54;
    let _e56 = p_2;
    let _e59 = low;
    let _e64 = grit(((_e56 * 53.76f) + (_e59.xyz * 2.7f)));
    medium = _e64;
    let _e66 = p_2;
    let _e69 = medium;
    let _e74 = grit(((_e66 * 141.67f) + (_e69.yzx * 1.3f)));
    grass = _e74;
    let _e76 = p_2;
    let _e79 = grit((_e76 * 353.82f));
    grain = _e79;
    let _e81 = p_2;
    let _e84 = grit((_e81 * 713.36f));
    dust = _e84;
    let _e86 = p_2;
    let _e89 = p_2;
    let _e94 = p_2;
    let _e98 = low;
    layer = sin(((((_e86.y + (0.12f * _e89.x)) + (0.056f * _e94.z)) + (_e98.z * 0.041f)) * 106f));
    let _e109 = low;
    let _e112 = medium;
    cliff = smoothstep(0.15f, 0.83f, ((_e109.x + (0.41f * _e112.w)) - 0.186f));
    let _e122 = low;
    let _e125 = medium;
    cracks = exp((-72f * abs(((_e122.w + (0.1f * _e125.w)) - 0.493f))));
    let _e135 = low;
    let _e139 = medium;
    let _e144 = grass;
    let _e149 = grain;
    let _e154 = dust;
    bed = (((((_e135.y * 0.39f) + (_e139.y * 0.23f)) + (_e144.x * 0.183f)) + (_e149.x * 0.125f)) + (_e154.x * 0.072f));
    let _e161 = medium;
    let _e165 = grass;
    let _e170 = grain;
    let _e175 = dust;
    let _e180 = low;
    let _e185 = layer;
    height = ((((((0.008f * _e161.x) + (0.0036f * _e165.z)) + (0.00175f * _e170.z)) + (0.00096f * _e175.z)) + (0.0013f * _e180.x)) + (0.0004f * _e185));
    let _e189 = localPos_1;
    let _e190 = dpdx(_e189);
    dpdx_ = _e190;
    let _e192 = localPos_1;
    let _e193 = pv_dFdy_2(_e192);
    dpdy_ = _e193;
    let _e195 = worldPos_1;
    let _e196 = dpdx(_e195);
    dx = _e196;
    let _e198 = worldPos_1;
    let _e199 = pv_dFdy_2(_e198);
    dy = _e199;
    let _e201 = dy;
    let _e202 = n;
    left = cross(_e201, _e202);
    let _e205 = n;
    let _e206 = dx;
    right = cross(_e205, _e206);
    let _e209 = left;
    let _e210 = height;
    let _e211 = dpdx(_e210);
    let _e213 = right;
    let _e214 = height;
    let _e215 = pv_dFdy(_e214);
    slope = ((_e209 * _e211) + (_e213 * _e215));
    let _e219 = slope;
    let _e220 = dx;
    let _e224 = dx;
    let _e225 = left;
    let _e228 = dpdx_;
    bump = ((_e219 * length(_e220)) / vec3(max(0.0000001f, (abs(dot(_e224, _e225)) * length(_e228)))));
    let _e238 = dpdx_;
    let _e240 = dpdy_;
    fade = (1f - smoothstep(0.005f, 0.04f, max(length(_e238), length(_e240))));
    let _e246 = n;
    let _e247 = a;
    let _e251 = bump;
    let _e254 = cliff;
    let _e258 = fade;
    n = normalize((mix(_e246, _e247, vec3(0.23f)) - ((_e251 * (0.048f + (0.205f * _e254))) * _e258)));
    let _e262 = n;
    let _e263 = sun;
    facing = dot(_e262, _e263);
    let _e269 = outward_1;
    let _e271 = sun;
    let _e274 = worldPos_1;
    let _e276 = facing;
    let _e278 = visibility(_e274, max(0f, _e276));
    direct = (smoothstep(-0.19f, 0.25f, dot(normalize(_e269), _e271)) * _e278);
    let _e281 = cameraPosition;
    let _e282 = worldPos_1;
    eye = normalize((_e281 - _e282));
    let _e294 = cliff;
    rust = mix(vec3<f32>(0.497f, 0.422f, 0.367f), vec3<f32>(0.788f, 0.743f, 0.691f), vec3(_e294));
    let _e306 = cliff;
    carbon = mix(vec3<f32>(0.408f, 0.419f, 0.43f), vec3<f32>(0.828f, 0.791f, 0.753f), vec3(_e306));
    let _e310 = rust;
    let _e311 = carbon;
    let _e312 = icy;
    c = mix(_e310, _e311, vec3(_e312));
    let _e316 = c;
    let _e318 = bed;
    let _e323 = layer;
    let _e327 = cracks;
    c = (_e316 * (((0.52f + (_e318 * 0.82f)) + (0.027f * _e323)) - (0.2f * _e327)));
    let _e331 = c;
    let _e337 = bed;
    let _e342 = layer;
    let _e346 = cracks;
    let _e350 = icy;
    c = mix(_e331, (vec3<f32>(0.567f, 0.565f, 0.553f) * (((0.671f + (_e337 * 0.48f)) + (0.061f * _e342)) - (0.17f * _e346))), vec3((_e350 * 0.92f)));
    let _e356 = n;
    let _e357 = sun;
    let _e358 = eye;
    sheen = pow(max(0f, dot(_e356, normalize((_e357 + _e358)))), 10f);
    let _e368 = medium;
    let _e370 = low;
    exposed = smoothstep(0.03f, 0.422f, ((_e368.x + (_e370.y * 0.65f)) - 0.412f));
    let _e382 = dust;
    let _e384 = grain;
    gap = (1f - smoothstep(0.22f, 0.42f, (_e382.x + (_e384.w * 0.3f))));
    let _e392 = c;
    let _e394 = icy;
    let _e397 = gap;
    let _e399 = exposed;
    c = (_e392 * (1f - (((_e394 * 0.34f) * _e397) * _e399)));
    let _e412 = facing;
    let _e417 = direct;
    let _e419 = lit;
    light = (vec3<f32>(0.044f, 0.067f, 0.096f) + ((((vec3<f32>(1f, 0.959f, 0.86f) * pow(max(0f, _e412), 0.81f)) * _e417) * _e419) * 1.16f));
    let _e425 = c;
    let _e426 = light;
    let _e428 = ao_1;
    let _e431 = sheen;
    let _e433 = direct;
    let _e435 = lit;
    c = (((_e425 * _e426) * _e428) + vec3((((0.052f * _e431) * _e433) * _e435)));
    let _e439 = c;
    let _e451 = n;
    let _e452 = eye;
    let _e462 = direct;
    c = (_e439 + ((vec3<f32>(0.035550002f, 0.03861f, 0.0432f) * pow((1f - clamp(dot(_e451, _e452), 0f, 1f)), 5f)) * (0.25f + _e462)));
    let _e466 = c;
    let _e467 = opacity;
    pv_fragColor = vec4<f32>(_e466.x, _e466.y, _e466.z, _e467);
    return;
}

fn main_1() {
    let _e39 = pv_uniforms;
    sun = _e39.pv_sun;
    let _e41 = pv_uniforms;
    icy = _e41.pv_icy;
    let _e43 = pv_uniforms;
    opacity = _e43.pv_opacity;
    let _e45 = pv_uniforms;
    lit = _e45.pv_lit;
    let _e47 = pv_uniforms;
    shadowPass = _e47.pv_shadowPass;
    let _e49 = pv_uniforms;
    shadowClip = _e49.pv_shadowClip;
    let _e51 = pv_uniforms;
    cameraPosition = _e51.pv_cameraPosition;
    pv_main();
    return;
}

@fragment
fn main(@location(0) localPos: vec3<f32>, @location(1) outward: vec3<f32>, @location(2) worldPos: vec3<f32>, @location(3) ao: f32) -> FragmentOutput {
    localPos_1 = localPos;
    outward_1 = outward;
    worldPos_1 = worldPos;
    ao_1 = ao;
    main_1();
    let _e64 = pv_fragColor;
    return FragmentOutput(_e64);
}
`,attributes:[{name:`occlusion`,type:`float`,size:1,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`normal`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`sun`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`icy`,type:`float`,count:1,array:!1,offset:252,stride:4,columns:1,rows:1,kind:`float`},{name:`opacity`,type:`float`,count:1,array:!1,offset:256,stride:4,columns:1,rows:1,kind:`float`},{name:`lit`,type:`float`,count:1,array:!1,offset:260,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowPass`,type:`float`,count:1,array:!1,offset:264,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowClip`,type:`mat4`,count:1,array:!1,offset:272,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:336,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:352,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`shadowMapTex`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};