var e={label:`water-boundary`,vertex:`struct PeriluneUniforms {
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_columnKind: f32,
    pv_timer: f32,
    pv_extinction: f32,
    pv_daylight: f32,
    pv_cloud: f32,
    pv_medium: vec3<f32>,
    pv_beam: vec3<f32>,
    pv_source: vec3<f32>,
    pv_keyLight: vec3<f32>,
    pv_survey: u32,
    pv_gates: array<vec4<f32>, 3>,
    pv_crossAxis: vec3<f32>,
    pv_relay: vec3<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct VertexOutput {
    @location(0) world: vec3<f32>,
    @location(1) norm: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> world: vec3<f32>;
var<private> norm: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e39 = position_1;
    world = _e39;
    let _e40 = normal_1;
    norm = _e40;
    let _e42 = projectionMatrix;
    let _e43 = viewMatrix;
    let _e45 = position_1;
    gl_Position = ((_e42 * _e43) * vec4<f32>(_e45.x, _e45.y, _e45.z, 1f));
    return;
}

fn main_1() {
    let _e40 = pv_uniforms;
    projectionMatrix = _e40.pv_projectionMatrix;
    let _e42 = pv_uniforms;
    viewMatrix = _e42.pv_viewMatrix;
    pv_main();
    let _e45 = gl_Position;
    let _e47 = gl_Position;
    gl_Position.z = ((_e45.z + _e47.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e50 = world;
    let _e52 = norm;
    let _e54 = gl_Position;
    return VertexOutput(_e50, _e52, _e54);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_columnKind: f32,
    pv_timer: f32,
    pv_extinction: f32,
    pv_daylight: f32,
    pv_cloud: f32,
    pv_medium: vec3<f32>,
    pv_beam: vec3<f32>,
    pv_source: vec3<f32>,
    pv_keyLight: vec3<f32>,
    pv_survey: u32,
    pv_gates: array<vec4<f32>, 3>,
    pv_crossAxis: vec3<f32>,
    pv_relay: vec3<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> columnKind: f32;
var<private> timer: f32;
var<private> extinction: f32;
var<private> daylight: f32;
var<private> cloud: f32;
var<private> medium: vec3<f32>;
var<private> beam: vec3<f32>;
var<private> source: vec3<f32>;
var<private> keyLight: vec3<f32>;
var<private> survey: bool;
var<private> gates: array<vec3<f32>, 3>;
var<private> crossAxis: vec3<f32>;
var<private> relay: vec3<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> world_1: vec3<f32>;
var<private> norm_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e52 = p_1;
    q = fract((_e52.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e61 = q;
    let _e62 = q;
    let _e63 = q;
    q = (_e61 + vec3(dot(_e62, (_e63.yzx + vec3(33.33f)))));
    let _e71 = q;
    let _e73 = q;
    let _e76 = q;
    return fract(((_e71.x + _e73.y) * _e76.z));
}

fn waterNoise(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var i: vec2<f32>;
    var u: vec2<f32>;

    p_3 = p_2;
    let _e52 = p_3;
    i = floor(_e52);
    let _e55 = p_3;
    u = fract(_e55);
    let _e58 = u;
    let _e59 = u;
    let _e63 = u;
    u = ((_e58 * _e59) * (vec2(3f) - (2f * _e63)));
    let _e68 = i;
    let _e69 = hash(_e68);
    let _e70 = i;
    let _e75 = hash((_e70 + vec2<f32>(1f, 0f)));
    let _e76 = u;
    let _e79 = i;
    let _e84 = hash((_e79 + vec2<f32>(0f, 1f)));
    let _e85 = i;
    let _e89 = hash((_e85 + vec2(1f)));
    let _e90 = u;
    let _e93 = u;
    return mix(mix(_e69, _e75, _e76.x), mix(_e84, _e89, _e90.x), _e93.y);
}

fn turbulence(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.33f), vec2<f32>(-1.33f, 1.59f));
    var q_1: f32;

    p_5 = p_4;
    let _e62 = p_5;
    let _e63 = waterNoise(_e62);
    q_1 = (0.53f * _e63);
    let _e66 = r;
    let _e67 = p_5;
    p_5 = (_e66 * _e67);
    let _e69 = q_1;
    let _e71 = p_5;
    let _e72 = waterNoise(_e71);
    q_1 = (_e69 + (0.29f * _e72));
    let _e75 = r;
    let _e76 = p_5;
    p_5 = (_e75 * _e76);
    let _e78 = q_1;
    let _e80 = p_5;
    let _e81 = waterNoise(_e80);
    return (_e78 + (0.18f * _e81));
}

fn haze(d: f32) -> f32 {
    var d_1: f32;

    d_1 = d;
    let _e52 = d_1;
    let _e54 = d_1;
    let _e56 = extinction;
    let _e58 = extinction;
    return exp((((-(_e52) * _e54) * _e56) * _e58));
}

fn torch(position: vec3<f32>) -> f32 {
    var position_1: vec3<f32>;
    var ray: vec3<f32>;
    var d_2: f32;
    var cone: f32;

    position_1 = position;
    let _e52 = position_1;
    let _e53 = source;
    ray = (_e52 - _e53);
    let _e57 = ray;
    d_2 = max(0.001f, length(_e57));
    let _e63 = ray;
    let _e64 = d_2;
    let _e67 = beam;
    cone = smoothstep(0.72f, 0.963f, dot((_e63 / vec3(_e64)), _e67));
    let _e71 = cone;
    let _e72 = extinction;
    let _e74 = d_2;
    let _e81 = d_2;
    let _e82 = d_2;
    return (((_e71 * exp((-(_e72) * _e74))) * 68f) / (8f + (_e81 * _e82)));
}

fn pv_main() {
    var toEye: vec3<f32>;
    var distance_: f32;
    var vis: f32;
    var col: vec3<f32>;
    var ice: bool;
    var local: f32;
    var n: vec3<f32>;
    var p_6: vec2<f32>;
    var flats: f32;
    var chips: f32;
    var grains: f32;
    var lamp: f32;
    var toLight: vec3<f32>;
    var contact: f32;
    var veil: f32;
    var line: f32;
    var fault: f32;
    var translucent: f32;
    var blue: vec3<f32>;
    var shade: f32;
    var fill: vec3<f32>;
    var toRelay: vec3<f32>;
    var light: vec3<f32>;
    var i_1: i32 = 0i;
    var d_3: vec3<f32>;
    var a: vec3<f32>;
    var b: vec3<f32>;
    var wall: vec2<f32>;
    var flake: f32;
    var lens: f32;
    var groove: f32;
    var stripes: f32;
    var cracks: f32;
    var edge: f32;
    var steep: f32;
    var glint: f32;
    var rimLight: vec3<f32>;
    var ripple: f32;
    var rough: f32;
    var sediment: vec3<f32>;
    var shade_1: f32;

    let _e50 = cameraPosition;
    let _e51 = world_1;
    toEye = (_e50 - _e51);
    let _e54 = toEye;
    distance_ = length(_e54);
    let _e57 = distance_;
    let _e58 = haze(_e57);
    vis = _e58;
    let _e60 = medium;
    col = _e60;
    let _e62 = vis;
    if (_e62 > 0.001f) {
        {
            let _e65 = columnKind;
            ice = (_e65 > 1.5f);
            let _e69 = norm_1;
            let _e71 = ice;
            if _e71 {
                local = -1f;
            } else {
                local = 1f;
            }
            let _e76 = local;
            n = (normalize(_e69) * _e76);
            let _e79 = world_1;
            let _e81 = world_1;
            p_6 = (_e79.xz + (_e81.y * vec2<f32>(0.11f, 0.24f)));
            let _e89 = p_6;
            let _e92 = turbulence((_e89 * 0.21f));
            flats = _e92;
            let _e94 = p_6;
            let _e97 = flats;
            let _e100 = turbulence(((_e94 * 1.3f) + vec2(_e97)));
            chips = _e100;
            let _e102 = p_6;
            let _e105 = waterNoise((_e102 * 10.4f));
            grains = _e105;
            let _e107 = world_1;
            let _e108 = torch(_e107);
            lamp = _e108;
            let _e110 = source;
            let _e111 = world_1;
            toLight = normalize((_e110 - _e111));
            let _e115 = n;
            let _e116 = toLight;
            contact = clamp(dot(_e115, _e116), 0f, 1f);
            let _e122 = ice;
            if _e122 {
                {
                    let _e123 = world_1;
                    let _e127 = flats;
                    let _e131 = chips;
                    veil = sin((((_e123.y * 3.1f) + (_e127 * 8.6f)) + (_e131 * 1.33f)));
                    let _e137 = p_6;
                    let _e142 = flats;
                    let _e147 = turbulence(((_e137 * vec2<f32>(0.18f, 0.041f)) + vec2((_e142 * 0.7f))));
                    line = abs((_e147 - 0.48f));
                    let _e154 = line;
                    fault = smoothstep(0.011f, 0.14f, _e154);
                    let _e158 = n;
                    let _e159 = toEye;
                    let _e160 = distance_;
                    translucent = pow((1f - clamp(dot(_e158, (_e159 / vec3(max(_e160, 0.01f)))), 0f, 1f)), 3f);
                    let _e182 = flats;
                    let _e185 = chips;
                    let _e189 = grains;
                    blue = mix(vec3<f32>(0.026f, 0.134f, 0.243f), vec3<f32>(0.62f, 0.837f, 0.94f), vec3((((0.48f * _e182) + (0.36f * _e185)) + (0.16f * _e189))));
                    let _e197 = n;
                    shade = (0.74f + (0.25f * dot(_e197, vec3<f32>(0.6070628f, -0.2985555f, -0.73643684f))));
                    let _e213 = blue;
                    let _e216 = veil;
                    let _e220 = grains;
                    blue = (_e213 * ((0.85f + (0.096f * _e216)) + (0.1f * _e220)));
                    let _e224 = blue;
                    let _e227 = fault;
                    blue = (_e224 * (0.27f + (0.73f * _e227)));
                    let _e235 = shade;
                    let _e239 = flats;
                    fill = ((vec3<f32>(0.096f, 0.313f, 0.475f) * _e235) * (0.53f + (0.47f * _e239)));
                    let _e244 = blue;
                    let _e245 = fill;
                    let _e246 = lamp;
                    let _e248 = contact;
                    let _e259 = translucent;
                    col = (_e244 * ((_e245 + vec3((_e246 * (0.91f + (_e248 * 1.26f))))) + (vec3<f32>(0.037f, 0.193f, 0.245f) * _e259)));
                    let _e263 = col;
                    let _e270 = chips;
                    let _e273 = lamp;
                    col = (_e263 + ((vec3<f32>(0.013f, 0.066f, 0.079f) * smoothstep(0.42f, 0.88f, _e270)) * _e273));
                    let _e276 = survey;
                    if _e276 {
                        {
                            let _e277 = world_1;
                            let _e278 = relay;
                            toRelay = (_e277 - _e278);
                            let _e292 = toRelay;
                            let _e293 = toRelay;
                            light = (vec3<f32>(4.29f, 29.64f, 39f) / vec3((5f + dot(_e292, _e293))));
                            loop {
                                let _e301 = i_1;
                                if !((_e301 < 3i)) {
                                    break;
                                }
                                {
                                    let _e308 = world_1;
                                    let _e309 = i_1;
                                    let _e311 = gates[_e309];
                                    d_3 = ((_e308 - _e311) - vec3<f32>(0f, 2.8f, 0f));
                                    let _e319 = d_3;
                                    let _e321 = crossAxis;
                                    a = (_e319 + (4.52f * _e321));
                                    let _e325 = d_3;
                                    let _e327 = crossAxis;
                                    b = (_e325 - (4.52f * _e327));
                                    let _e331 = light;
                                    let _e343 = a;
                                    let _e344 = a;
                                    light = (_e331 + (vec3<f32>(5.5f, 2.8049998f, 1.045f) / vec3((4f + dot(_e343, _e344)))));
                                    let _e350 = light;
                                    let _e362 = b;
                                    let _e363 = b;
                                    light = (_e350 + (vec3<f32>(1.125f, 6.225f, 7.5f) / vec3((4f + dot(_e362, _e363)))));
                                }
                                continuing {
                                    let _e305 = i_1;
                                    i_1 = (_e305 + 1i);
                                }
                            }
                            let _e369 = world_1;
                            let _e371 = crossAxis;
                            let _e374 = crossAxis;
                            let _e378 = world_1;
                            wall = vec2<f32>(dot(_e369.xz, vec2<f32>(-(_e371.z), _e374.x)), _e378.y);
                            let _e382 = wall;
                            let _e388 = flats;
                            let _e392 = turbulence(((_e382 * vec2<f32>(0.49f, 0.85f)) - vec2((0.6f * _e388))));
                            flake = _e392;
                            let _e394 = wall;
                            let _e400 = flake;
                            let _e404 = turbulence(((_e394 * vec2<f32>(0.19f, 0.62f)) + vec2((0.62f * _e400))));
                            lens = _e404;
                            let _e406 = wall;
                            let _e412 = flake;
                            let _e417 = lens;
                            let _e421 = turbulence((((_e406 * vec2<f32>(0.27f, 0.076f)) + vec2((0.18f * _e412))) + vec2((0.43f * _e417))));
                            groove = _e421;
                            let _e423 = world_1;
                            let _e427 = flake;
                            let _e431 = lens;
                            stripes = sin((((_e423.y * 9f) + (_e427 * 8f)) + (_e431 * 5f)));
                            let _e440 = groove;
                            cracks = (1f - smoothstep(0.008f, 0.052f, abs((_e440 - 0.49f))));
                            let _e450 = lens;
                            edge = (1f - smoothstep(0.016f, 0.09f, abs((_e450 - 0.51f))));
                            let _e460 = n;
                            steep = (1f - smoothstep(0.17f, 0.79f, abs(_e460.y)));
                            let _e466 = col;
                            let _e475 = flake;
                            let _e479 = lens;
                            let _e483 = edge;
                            let _e487 = steep;
                            col = (_e466 * mix(vec3(1f), (vec3<f32>(0.62f, 0.85f, 0.96f) * (((0.42f + (0.51f * _e475)) + (0.45f * _e479)) + (0.21f * _e483))), vec3(_e487)));
                            let _e491 = col;
                            let _e493 = steep;
                            let _e496 = cracks;
                            col = (_e491 * (1f - ((_e493 * 0.42f) * _e496)));
                            let _e505 = timer;
                            let _e511 = source;
                            let _e512 = world_1;
                            glint = (1f - smoothstep(0f, 0.48f, abs(((8f + (6f * sin((_e505 * 0.58f)))) - length((_e511 - _e512))))));
                            let _e526 = translucent;
                            rimLight = (vec3<f32>(0.18f, 0.83f, 0.97f) * (0.23f + (0.52f * _e526)));
                            let _e531 = col;
                            let _e534 = blue;
                            let _e538 = light;
                            let _e542 = stripes;
                            col = (_e531 + (((vec3(0.5f) + (0.5f * _e534)) * _e538) * (1f + (0.081f * _e542))));
                            let _e547 = col;
                            let _e548 = rimLight;
                            let _e550 = lamp;
                            let _e553 = edge;
                            let _e557 = glint;
                            let _e563 = stripes;
                            col = (_e547 + ((_e548 * (((0.49f * _e550) + (0.047f * _e553)) + (0.031f * _e557))) * (0.8f + (0.24f * _e563))));
                        }
                    }
                }
            } else {
                {
                    let _e569 = p_6;
                    let _e573 = p_6;
                    let _e578 = flats;
                    let _e582 = chips;
                    ripple = sin(((((0.4f * _e569.x) + (6.6f * _e573.y)) + (5f * _e578)) + (3f * _e582)));
                    let _e588 = grains;
                    let _e593 = ripple;
                    rough = ((step(0.51f, _e588) * 0.09f) + (0.12f * _e593));
                    let _e606 = flats;
                    let _e609 = chips;
                    sediment = mix(vec3<f32>(0.064f, 0.034f, 0.018f), vec3<f32>(0.73f, 0.451f, 0.16f), vec3(((0.69f * _e606) + (0.31f * _e609))));
                    let _e617 = n;
                    let _e618 = keyLight;
                    shade_1 = (0.54f + (0.46f * max(dot(_e617, _e618), 0f)));
                    let _e625 = sediment;
                    let _e627 = rough;
                    let _e631 = daylight;
                    let _e634 = shade_1;
                    let _e637 = lamp;
                    let _e639 = contact;
                    col = ((_e625 * (0.92f + _e627)) * ((0.06f + ((_e631 * 0.32f) * _e634)) + (_e637 * (0.34f + _e639))));
                }
            }
            let _e644 = medium;
            let _e645 = col;
            let _e646 = vis;
            col = mix(_e644, _e645, vec3(_e646));
        }
    }
    let _e649 = col;
    let _e652 = vis;
    pv_fragColor = vec4<f32>(_e649.x, _e649.y, _e649.z, smoothstep(0.008f, 0.22f, _e652));
    return;
}

fn main_1() {
    let _e50 = pv_uniforms;
    columnKind = _e50.pv_columnKind;
    let _e52 = pv_uniforms;
    timer = _e52.pv_timer;
    let _e54 = pv_uniforms;
    extinction = _e54.pv_extinction;
    let _e56 = pv_uniforms;
    daylight = _e56.pv_daylight;
    let _e58 = pv_uniforms;
    cloud = _e58.pv_cloud;
    let _e60 = pv_uniforms;
    medium = _e60.pv_medium;
    let _e62 = pv_uniforms;
    beam = _e62.pv_beam;
    let _e64 = pv_uniforms;
    source = _e64.pv_source;
    let _e66 = pv_uniforms;
    keyLight = _e66.pv_keyLight;
    let _e68 = pv_uniforms;
    survey = (_e68.pv_survey != 0u);
    let _e77 = pv_uniforms.pv_gates[0];
    gates[0i] = _e77.xyz;
    let _e84 = pv_uniforms.pv_gates[1];
    gates[1i] = _e84.xyz;
    let _e91 = pv_uniforms.pv_gates[2];
    gates[2i] = _e91.xyz;
    let _e93 = pv_uniforms;
    crossAxis = _e93.pv_crossAxis;
    let _e95 = pv_uniforms;
    relay = _e95.pv_relay;
    let _e97 = pv_uniforms;
    cameraPosition = _e97.pv_cameraPosition;
    pv_main();
    return;
}

@fragment
fn main(@location(0) world: vec3<f32>, @location(1) norm: vec3<f32>) -> FragmentOutput {
    world_1 = world;
    norm_1 = norm;
    main_1();
    let _e72 = pv_fragColor;
    return FragmentOutput(_e72);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`columnKind`,type:`float`,count:1,array:!1,offset:128,stride:4,columns:1,rows:1,kind:`float`},{name:`timer`,type:`float`,count:1,array:!1,offset:132,stride:4,columns:1,rows:1,kind:`float`},{name:`extinction`,type:`float`,count:1,array:!1,offset:136,stride:4,columns:1,rows:1,kind:`float`},{name:`daylight`,type:`float`,count:1,array:!1,offset:140,stride:4,columns:1,rows:1,kind:`float`},{name:`cloud`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`medium`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`beam`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`source`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`keyLight`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`survey`,type:`bool`,count:1,array:!1,offset:220,stride:4,columns:1,rows:1,kind:`bool`},{name:`gates`,type:`vec3`,count:3,array:!0,offset:224,stride:16,columns:1,rows:3,kind:`float`},{name:`crossAxis`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`relay`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:304,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:320,textures:[],points:!1};export{e as default};