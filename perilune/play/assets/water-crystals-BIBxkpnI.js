var e={label:`water-crystals`,vertex:`struct PeriluneUniforms {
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
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) pigment: vec4<f32>,
    @location(1) lamp: f32,
    @location(2) pv_pointCoord: vec2<f32>,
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
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pigment: vec4<f32>;
var<private> lamp: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> drift_1: vec3<f32>;
var<private> position_3: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e57 = p_1;
    q = fract((_e57.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e66 = q;
    let _e67 = q;
    let _e68 = q;
    q = (_e66 + vec3(dot(_e67, (_e68.yzx + vec3(33.33f)))));
    let _e76 = q;
    let _e78 = q;
    let _e81 = q;
    return fract(((_e76.x + _e78.y) * _e81.z));
}

fn waterNoise(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var i: vec2<f32>;
    var u: vec2<f32>;

    p_3 = p_2;
    let _e57 = p_3;
    i = floor(_e57);
    let _e60 = p_3;
    u = fract(_e60);
    let _e63 = u;
    let _e64 = u;
    let _e68 = u;
    u = ((_e63 * _e64) * (vec2(3f) - (2f * _e68)));
    let _e73 = i;
    let _e74 = hash(_e73);
    let _e75 = i;
    let _e80 = hash((_e75 + vec2<f32>(1f, 0f)));
    let _e81 = u;
    let _e84 = i;
    let _e89 = hash((_e84 + vec2<f32>(0f, 1f)));
    let _e90 = i;
    let _e94 = hash((_e90 + vec2(1f)));
    let _e95 = u;
    let _e98 = u;
    return mix(mix(_e74, _e80, _e81.x), mix(_e89, _e94, _e95.x), _e98.y);
}

fn turbulence(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.33f), vec2<f32>(-1.33f, 1.59f));
    var q_1: f32;

    p_5 = p_4;
    let _e67 = p_5;
    let _e68 = waterNoise(_e67);
    q_1 = (0.53f * _e68);
    let _e71 = r;
    let _e72 = p_5;
    p_5 = (_e71 * _e72);
    let _e74 = q_1;
    let _e76 = p_5;
    let _e77 = waterNoise(_e76);
    q_1 = (_e74 + (0.29f * _e77));
    let _e80 = r;
    let _e81 = p_5;
    p_5 = (_e80 * _e81);
    let _e83 = q_1;
    let _e85 = p_5;
    let _e86 = waterNoise(_e85);
    return (_e83 + (0.18f * _e86));
}

fn haze(d: f32) -> f32 {
    var d_1: f32;

    d_1 = d;
    let _e57 = d_1;
    let _e59 = d_1;
    let _e61 = extinction;
    let _e63 = extinction;
    return exp((((-(_e57) * _e59) * _e61) * _e63));
}

fn torch(position_1: vec3<f32>) -> f32 {
    var position_2: vec3<f32>;
    var ray: vec3<f32>;
    var d_2: f32;
    var cone: f32;

    position_2 = position_1;
    let _e57 = position_2;
    let _e58 = source;
    ray = (_e57 - _e58);
    let _e62 = ray;
    d_2 = max(0.001f, length(_e62));
    let _e68 = ray;
    let _e69 = d_2;
    let _e72 = beam;
    cone = smoothstep(0.72f, 0.963f, dot((_e68 / vec3(_e69)), _e72));
    let _e76 = cone;
    let _e77 = extinction;
    let _e79 = d_2;
    let _e86 = d_2;
    let _e87 = d_2;
    return (((_e76 * exp((-(_e77) * _e79))) * 68f) / (8f + (_e86 * _e87)));
}

fn pv_main() {
    var p_6: vec3<f32>;
    var phase: f32;
    var eye: vec4<f32>;
    var d_3: f32;
    var twinkle: f32;
    var size: f32;
    var local: vec3<f32>;

    let _e55 = position_3;
    p_6 = _e55;
    let _e58 = drift_1;
    lamp = step(1.5f, _e58.z);
    let _e61 = timer;
    let _e63 = drift_1;
    let _e69 = drift_1;
    phase = ((_e61 * (0.26f + (_e63.x * 0.81f))) + (_e69.y * 91f));
    let _e75 = p_6;
    let _e77 = lamp;
    let _e80 = phase;
    let _e84 = phase;
    let _e88 = phase;
    p_6 = (_e75 + ((1f - _e77) * vec3<f32>((0.37f * sin(_e80)), (0.62f * cos(_e84)), (0.68f * cos((_e88 * 0.71f))))));
    let _e96 = viewMatrix;
    let _e97 = p_6;
    eye = (_e96 * vec4<f32>(_e97.x, _e97.y, _e97.z, 1f));
    let _e106 = eye;
    d_3 = max(0.1f, -(_e106.z));
    let _e115 = phase;
    twinkle = (0.3f + (0.7f * pow((0.5f + (0.5f * cos((_e115 * 1.87f)))), 2f)));
    let _e131 = p_6;
    let _e132 = torch(_e131);
    let _e134 = twinkle;
    let _e138 = drift_1;
    let _e143 = d_3;
    let _e144 = haze(_e143);
    pigment = vec4<f32>(0.48f, 0.91f, 1f, ((((0.35f + _e132) * _e134) * (0.57f + (0.43f * _e138.z))) * _e144));
    let _e149 = drift_1;
    let _e153 = d_3;
    size = clamp(((8f + (16f * _e149.y)) / _e153), 1f, 6f);
    let _e159 = lamp;
    if (_e159 > 0.5f) {
        {
            let _e162 = drift_1;
            if (_e162.x < 0f) {
                local = vec3<f32>(1f, 0.31f, 0.048f);
            } else {
                local = vec3<f32>(0.057f, 0.71f, 1f);
            }
            let _e175 = local;
            let _e177 = d_3;
            let _e178 = haze(_e177);
            pigment = vec4<f32>(_e175.x, _e175.y, _e175.z, (0.92f * _e178));
            let _e185 = d_3;
            size = clamp((1320f / _e185), 6f, 190f);
        }
    }
    let _e190 = size;
    pv_pointSize = _e190;
    let _e192 = projectionMatrix;
    let _e193 = eye;
    gl_Position = (_e192 * _e193);
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e56 = pv_uniforms;
    columnKind = _e56.pv_columnKind;
    let _e58 = pv_uniforms;
    timer = _e58.pv_timer;
    let _e60 = pv_uniforms;
    extinction = _e60.pv_extinction;
    let _e62 = pv_uniforms;
    daylight = _e62.pv_daylight;
    let _e64 = pv_uniforms;
    cloud = _e64.pv_cloud;
    let _e66 = pv_uniforms;
    medium = _e66.pv_medium;
    let _e68 = pv_uniforms;
    beam = _e68.pv_beam;
    let _e70 = pv_uniforms;
    source = _e70.pv_source;
    let _e72 = pv_uniforms;
    keyLight = _e72.pv_keyLight;
    let _e74 = pv_uniforms;
    survey = (_e74.pv_survey != 0u);
    let _e83 = pv_uniforms.pv_gates[0];
    gates[0i] = _e83.xyz;
    let _e90 = pv_uniforms.pv_gates[1];
    gates[1i] = _e90.xyz;
    let _e97 = pv_uniforms.pv_gates[2];
    gates[2i] = _e97.xyz;
    let _e99 = pv_uniforms;
    crossAxis = _e99.pv_crossAxis;
    let _e101 = pv_uniforms;
    relay = _e101.pv_relay;
    let _e103 = pv_uniforms;
    projectionMatrix = _e103.pv_projectionMatrix;
    let _e105 = pv_uniforms;
    viewMatrix = _e105.pv_viewMatrix;
    let _e107 = pv_uniforms;
    gpuViewportSize = _e107.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e137 = gl_VertexIndex_1;
    let _e139 = corners[_e137];
    corner = _e139;
    let _e141 = gl_Position;
    let _e143 = gl_Position;
    let _e145 = corner;
    let _e146 = pv_pointSize;
    let _e148 = gl_Position;
    let _e151 = gpuViewportSize;
    let _e153 = (_e143.xy + (((_e145 * _e146) * _e148.w) / _e151));
    gl_Position.x = _e153.x;
    gl_Position.y = _e153.y;
    let _e158 = corner;
    let _e165 = corner;
    pv_pointCoord = vec2<f32>(((_e158.x * 0.5f) + 0.5f), (0.5f - (_e165.y * 0.5f)));
    let _e172 = gl_Position;
    let _e174 = gl_Position;
    gl_Position.z = ((_e172.z + _e174.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) drift: vec3<f32>, @location(1) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    drift_1 = drift;
    position_3 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e84 = pigment;
    let _e86 = lamp;
    let _e88 = pv_pointCoord;
    let _e90 = gl_Position;
    return VertexOutput(_e84, _e86, _e88, _e90);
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
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> pigment_1: vec4<f32>;
var<private> lamp_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var q: vec2<f32>;
    var r: f32;
    var core: f32;
    var halo: f32;

    let _e37 = pv_pointCoord_1;
    q = (_e37 - vec2(0.5f));
    let _e42 = q;
    r = length(_e42);
    let _e48 = q;
    let _e51 = q;
    core = (1f - smoothstep(0.01f, 0.48f, (abs(_e48.x) + abs(_e51.y))));
    let _e58 = r;
    let _e66 = r;
    halo = (exp((-(_e58) * 9f)) * (1f - smoothstep(0.34f, 0.5f, _e66)));
    let _e71 = pigment_1;
    let _e72 = _e71.xyz;
    let _e73 = pigment_1;
    let _e75 = core;
    let _e76 = halo;
    let _e77 = lamp_1;
    pv_fragColor = vec4<f32>(_e72.x, _e72.y, _e72.z, (_e73.w * mix(_e75, _e76, _e77)));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) pigment: vec4<f32>, @location(1) lamp: f32, @location(2) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    pigment_1 = pigment;
    lamp_1 = lamp;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e48 = pv_fragColor;
    return FragmentOutput(_e48);
}
`,attributes:[{name:`drift`,type:`vec3`,size:3,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`columnKind`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`timer`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`extinction`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`daylight`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`cloud`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`medium`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`beam`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`source`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`keyLight`,type:`vec3`,count:1,array:!1,offset:80,stride:12,columns:1,rows:3,kind:`float`},{name:`survey`,type:`bool`,count:1,array:!1,offset:92,stride:4,columns:1,rows:1,kind:`bool`},{name:`gates`,type:`vec3`,count:3,array:!0,offset:96,stride:16,columns:1,rows:3,kind:`float`},{name:`crossAxis`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`relay`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:176,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:240,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:304,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:320,textures:[],points:!0};export{e as default};