var e={label:`water-suspension`,vertex:`struct PeriluneUniforms {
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
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) pigment: vec4<f32>,
    @location(1) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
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
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pigment: vec4<f32>;
var<private> pv_pointCoord: vec2<f32>;
var<private> position_3: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e58 = p_1;
    q = fract((_e58.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e67 = q;
    let _e68 = q;
    let _e69 = q;
    q = (_e67 + vec3(dot(_e68, (_e69.yzx + vec3(33.33f)))));
    let _e77 = q;
    let _e79 = q;
    let _e82 = q;
    return fract(((_e77.x + _e79.y) * _e82.z));
}

fn waterNoise(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var i: vec2<f32>;
    var u: vec2<f32>;

    p_3 = p_2;
    let _e58 = p_3;
    i = floor(_e58);
    let _e61 = p_3;
    u = fract(_e61);
    let _e64 = u;
    let _e65 = u;
    let _e69 = u;
    u = ((_e64 * _e65) * (vec2(3f) - (2f * _e69)));
    let _e74 = i;
    let _e75 = hash(_e74);
    let _e76 = i;
    let _e81 = hash((_e76 + vec2<f32>(1f, 0f)));
    let _e82 = u;
    let _e85 = i;
    let _e90 = hash((_e85 + vec2<f32>(0f, 1f)));
    let _e91 = i;
    let _e95 = hash((_e91 + vec2(1f)));
    let _e96 = u;
    let _e99 = u;
    return mix(mix(_e75, _e81, _e82.x), mix(_e90, _e95, _e96.x), _e99.y);
}

fn turbulence(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.33f), vec2<f32>(-1.33f, 1.59f));
    var q_1: f32;

    p_5 = p_4;
    let _e68 = p_5;
    let _e69 = waterNoise(_e68);
    q_1 = (0.53f * _e69);
    let _e72 = r;
    let _e73 = p_5;
    p_5 = (_e72 * _e73);
    let _e75 = q_1;
    let _e77 = p_5;
    let _e78 = waterNoise(_e77);
    q_1 = (_e75 + (0.29f * _e78));
    let _e81 = r;
    let _e82 = p_5;
    p_5 = (_e81 * _e82);
    let _e84 = q_1;
    let _e86 = p_5;
    let _e87 = waterNoise(_e86);
    return (_e84 + (0.18f * _e87));
}

fn haze(d: f32) -> f32 {
    var d_1: f32;

    d_1 = d;
    let _e58 = d_1;
    let _e60 = d_1;
    let _e62 = extinction;
    let _e64 = extinction;
    return exp((((-(_e58) * _e60) * _e62) * _e64));
}

fn torch(position_1: vec3<f32>) -> f32 {
    var position_2: vec3<f32>;
    var ray: vec3<f32>;
    var d_2: f32;
    var cone: f32;

    position_2 = position_1;
    let _e58 = position_2;
    let _e59 = source;
    ray = (_e58 - _e59);
    let _e63 = ray;
    d_2 = max(0.001f, length(_e63));
    let _e69 = ray;
    let _e70 = d_2;
    let _e73 = beam;
    cone = smoothstep(0.72f, 0.963f, dot((_e69 / vec3(_e70)), _e73));
    let _e77 = cone;
    let _e78 = extinction;
    let _e80 = d_2;
    let _e87 = d_2;
    let _e88 = d_2;
    return (((_e77 * exp((-(_e78) * _e80))) * 68f) / (8f + (_e87 * _e88)));
}

fn pv_main() {
    var drift: vec3<f32>;
    var p_6: vec3<f32>;
    var eye: vec4<f32>;
    var d_3: f32;
    var seed: f32;
    var edge: f32;
    var alpha: f32;
    var lit: f32;

    let _e56 = timer;
    let _e59 = timer;
    let _e63 = timer;
    drift = vec3<f32>((_e56 * 0.076f), (-(_e59) * 0.026f), (_e63 * 0.037f));
    let _e68 = position_3;
    let _e69 = drift;
    let _e71 = cameraPosition;
    let _e75 = (((_e68 + _e69) - _e71) + vec3(16f));
    let _e77 = vec3(32f);
    p_6 = ((_e75 - (floor((_e75 / _e77)) * _e77)) - vec3(16f));
    let _e86 = viewMatrix;
    let _e87 = p_6;
    let _e88 = cameraPosition;
    let _e89 = (_e87 + _e88);
    eye = (_e86 * vec4<f32>(_e89.x, _e89.y, _e89.z, 1f));
    let _e98 = p_6;
    d_3 = max(0.1f, length(_e98));
    let _e102 = position_3;
    let _e104 = hash(_e102.xz);
    seed = _e104;
    let _e109 = d_3;
    edge = (1f - smoothstep(10f, 15.5f, _e109));
    let _e115 = d_3;
    let _e117 = edge;
    let _e121 = seed;
    alpha = ((smoothstep(0.31f, 1.4f, _e115) * _e117) * (0.136f + (0.46f * _e121)));
    let _e126 = daylight;
    let _e127 = p_6;
    let _e128 = cameraPosition;
    let _e130 = torch((_e127 + _e128));
    lit = (_e126 + (_e130 * 1.41f));
    let _e144 = columnKind;
    let _e146 = columnKind;
    let _e151 = mix(vec3<f32>(0.25f, 0.55f, 0.72f), vec3<f32>(0.986f, 0.94f, 0.71f), vec3((step(0.99f, _e144) * step(_e146, 1.1f))));
    let _e152 = alpha;
    let _e154 = lit;
    pigment = vec4<f32>(_e151.x, _e151.y, _e151.z, (_e152 * clamp((0.24f + _e154), 0.09f, 1f)));
    let _e166 = seed;
    let _e170 = eye;
    pv_pointSize = clamp(((5f + (12f * _e166)) / max(1f, -(_e170.z))), 1f, 4f);
    let _e179 = projectionMatrix;
    let _e180 = eye;
    gl_Position = (_e179 * _e180);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e57 = pv_uniforms;
    columnKind = _e57.pv_columnKind;
    let _e59 = pv_uniforms;
    timer = _e59.pv_timer;
    let _e61 = pv_uniforms;
    extinction = _e61.pv_extinction;
    let _e63 = pv_uniforms;
    daylight = _e63.pv_daylight;
    let _e65 = pv_uniforms;
    cloud = _e65.pv_cloud;
    let _e67 = pv_uniforms;
    medium = _e67.pv_medium;
    let _e69 = pv_uniforms;
    beam = _e69.pv_beam;
    let _e71 = pv_uniforms;
    source = _e71.pv_source;
    let _e73 = pv_uniforms;
    keyLight = _e73.pv_keyLight;
    let _e75 = pv_uniforms;
    survey = (_e75.pv_survey != 0u);
    let _e84 = pv_uniforms.pv_gates[0];
    gates[0i] = _e84.xyz;
    let _e91 = pv_uniforms.pv_gates[1];
    gates[1i] = _e91.xyz;
    let _e98 = pv_uniforms.pv_gates[2];
    gates[2i] = _e98.xyz;
    let _e100 = pv_uniforms;
    crossAxis = _e100.pv_crossAxis;
    let _e102 = pv_uniforms;
    relay = _e102.pv_relay;
    let _e104 = pv_uniforms;
    projectionMatrix = _e104.pv_projectionMatrix;
    let _e106 = pv_uniforms;
    viewMatrix = _e106.pv_viewMatrix;
    let _e108 = pv_uniforms;
    cameraPosition = _e108.pv_cameraPosition;
    let _e110 = pv_uniforms;
    gpuViewportSize = _e110.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e140 = gl_VertexIndex_1;
    let _e142 = corners[_e140];
    corner = _e142;
    let _e144 = gl_Position;
    let _e146 = gl_Position;
    let _e148 = corner;
    let _e149 = pv_pointSize;
    let _e151 = gl_Position;
    let _e154 = gpuViewportSize;
    let _e156 = (_e146.xy + (((_e148 * _e149) * _e151.w) / _e154));
    gl_Position.x = _e156.x;
    gl_Position.y = _e156.y;
    let _e161 = corner;
    let _e168 = corner;
    pv_pointCoord = vec2<f32>(((_e161.x * 0.5f) + 0.5f), (0.5f - (_e168.y * 0.5f)));
    let _e175 = gl_Position;
    let _e177 = gl_Position;
    gl_Position.z = ((_e175.z + _e177.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    position_3 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e82 = pigment;
    let _e84 = pv_pointCoord;
    let _e86 = gl_Position;
    return VertexOutput(_e82, _e84, _e86);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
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
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pigment_1: vec4<f32>;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: f32;

    let _e38 = pv_pointCoord_1;
    d = distance(_e38, vec2(0.5f));
    let _e43 = pigment_1;
    let _e44 = _e43.xyz;
    let _e45 = pigment_1;
    let _e50 = d;
    pv_fragColor = vec4<f32>(_e44.x, _e44.y, _e44.z, (_e45.w * (1f - smoothstep(0.11f, 0.5f, _e50))));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) pigment: vec4<f32>, @location(1) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    pigment_1 = pigment;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e46 = pv_fragColor;
    return FragmentOutput(_e46);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`columnKind`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`timer`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`extinction`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`daylight`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`cloud`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`medium`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`beam`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`source`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`keyLight`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`survey`,type:`bool`,count:1,array:!1,offset:92,stride:4,columns:1,rows:1,kind:`bool`},{name:`gates`,type:`vec3`,count:3,array:!0,offset:96,stride:16,columns:1,rows:3,kind:`float`},{name:`crossAxis`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`relay`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:176,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:240,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:304,stride:12,columns:1,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:320,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:336,textures:[],points:!0};export{e as default};