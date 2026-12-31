var e={label:`blast`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_dust: vec3<f32>,
    pv_power: f32,
    pv_flow: f32,
    pv_core: f32,
    pv_air: f32,
    pv_flight: f32,
    pv_wet: f32,
    pv_cut: f32,
    pv_day: f32,
}

struct VertexOutput {
    @location(0) offset: vec2<f32>,
    @location(1) exposure: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> offset: vec2<f32>;
var<private> exposure: f32;
var<private> openSky_1: f32;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec4<f32>;

    let _e30 = uv_1;
    offset = _e30;
    let _e31 = modelViewMatrix;
    let _e32 = position_1;
    p = (_e31 * vec4<f32>(_e32.x, _e32.y, _e32.z, 1f));
    let _e40 = openSky_1;
    let _e43 = p;
    exposure = (_e40 * smoothstep(0.15f, 1.75f, -(_e43.z)));
    let _e49 = projectionMatrix;
    let _e50 = p;
    gl_Position = (_e49 * _e50);
    return;
}

fn main_1() {
    let _e31 = pv_uniforms;
    modelViewMatrix = _e31.pv_modelViewMatrix;
    let _e33 = pv_uniforms;
    projectionMatrix = _e33.pv_projectionMatrix;
    pv_main();
    let _e36 = gl_Position;
    let _e38 = gl_Position;
    gl_Position.z = ((_e36.z + _e38.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) openSky: f32, @location(1) position: vec3<f32>, @location(2) uv: vec2<f32>) -> VertexOutput {
    openSky_1 = openSky;
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e44 = offset;
    let _e46 = exposure;
    let _e48 = gl_Position;
    return VertexOutput(_e44, _e46, _e48);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_dust: vec3<f32>,
    pv_power: f32,
    pv_flow: f32,
    pv_core: f32,
    pv_air: f32,
    pv_flight: f32,
    pv_wet: f32,
    pv_cut: f32,
    pv_day: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> dust: vec3<f32>;
var<private> power: f32;
var<private> flow: f32;
var<private> core: f32;
var<private> air: f32;
var<private> flight: f32;
var<private> wet: f32;
var<private> cut: f32;
var<private> day: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> offset_1: vec2<f32>;
var<private> exposure_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e37 = p_1;
    q = fract((_e37.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e46 = q;
    let _e47 = q;
    let _e48 = q;
    q = (_e46 + vec3(dot(_e47, (_e48.yzx + vec3(33.33f)))));
    let _e56 = q;
    let _e58 = q;
    let _e61 = q;
    return fract(((_e56.x + _e58.y) * _e61.z));
}

fn field(p_2: vec2<f32>, width: f32) -> f32 {
    var p_3: vec2<f32>;
    var width_1: f32;
    var i: vec2<f32>;
    var u: vec2<f32>;
    var a: vec2<f32>;
    var b: vec2<f32>;

    p_3 = p_2;
    width_1 = width;
    let _e39 = p_3;
    i = floor(_e39);
    let _e42 = p_3;
    u = fract(_e42);
    let _e45 = u;
    let _e46 = u;
    let _e50 = u;
    u = ((_e45 * _e46) * (vec2(3f) - (2f * _e50)));
    let _e55 = i;
    let _e56 = width_1;
    let _e58 = vec2<f32>(_e56, 256f);
    a = (_e55 - (floor((_e55 / _e58)) * _e58));
    let _e64 = i;
    let _e67 = (_e64 + vec2(1f));
    let _e68 = width_1;
    let _e70 = vec2<f32>(_e68, 256f);
    b = (_e67 - (floor((_e67 / _e70)) * _e70));
    let _e76 = a;
    let _e77 = hash(_e76);
    let _e78 = b;
    let _e80 = a;
    let _e83 = hash(vec2<f32>(_e78.x, _e80.y));
    let _e84 = u;
    let _e87 = a;
    let _e89 = b;
    let _e92 = hash(vec2<f32>(_e87.x, _e89.y));
    let _e93 = b;
    let _e94 = hash(_e93);
    let _e95 = u;
    let _e98 = u;
    return mix(mix(_e77, _e83, _e84.x), mix(_e92, _e94, _e95.x), _e98.y);
}

fn pv_main() {
    var r: f32;
    var veil: f32;
    var az: f32;
    var phase: f32;
    var lobe: f32;
    var braid: f32;
    var grain: f32;
    var streak: f32;
    var gap: f32;
    var cloud: f32;
    var glow: f32;
    var color: vec3<f32>;

    let _e35 = offset_1;
    r = max(length(_e35), 0.0001f);
    let _e43 = r;
    let _e47 = core;
    let _e50 = core;
    let _e52 = r;
    veil = ((1f - smoothstep(0.26f, 1f, _e43)) * smoothstep((0.17f * _e47), (0.92f * _e50), _e52));
    let _e56 = veil;
    if (_e56 < 0.001f) {
        discard;
    }
    let _e59 = offset_1;
    let _e61 = offset_1;
    az = (atan2(_e59.y, _e61.x) / 6.2831855f);
    let _e67 = r;
    let _e70 = flow;
    phase = ((_e67 * 4.6f) - _e70);
    let _e73 = az;
    let _e76 = r;
    let _e81 = r;
    let _e84 = flow;
    let _e89 = field(vec2<f32>(((_e73 * 13f) + (_e76 * 0.37f)), ((2.18f * _e81) - (0.25f * _e84))), 13f);
    lobe = _e89;
    let _e91 = az;
    let _e94 = lobe;
    let _e98 = phase;
    let _e100 = lobe;
    let _e105 = field(vec2<f32>(((_e91 * 61f) + (_e94 * 0.76f)), (_e98 + (0.58f * _e100))), 61f);
    braid = _e105;
    let _e107 = az;
    let _e110 = braid;
    let _e114 = phase;
    let _e119 = field(vec2<f32>(((_e107 * 159f) + (_e110 * 1.6f)), (_e114 * 1.75f)), 159f);
    grain = _e119;
    let _e123 = lobe;
    let _e125 = lobe;
    let _e129 = braid;
    let _e131 = braid;
    let _e135 = grain;
    streak = (((0.19f + ((0.74f * _e123) * _e125)) + ((0.84f * _e129) * _e131)) + (0.59f * _e135));
    let _e139 = cut;
    let _e142 = cut;
    let _e145 = r;
    gap = smoothstep((_e139 - 0.08f), (_e142 + 0.062f), _e145);
    let _e148 = veil;
    let _e149 = streak;
    let _e151 = gap;
    let _e153 = exposure_1;
    let _e155 = power;
    let _e159 = air;
    cloud = (((((_e148 * _e149) * _e151) * _e153) * _e155) * (0.32f - (0.116f * _e159)));
    let _e164 = r;
    let _e167 = core;
    glow = exp((-(_e164) / max(0.072f, _e167)));
    let _e172 = dust;
    let _e175 = braid;
    let _e179 = day;
    let _e181 = glow;
    let _e187 = flight;
    color = (((_e172 * (0.9f + (0.2f * _e175))) * _e179) + ((_e181 * vec3<f32>(0.14f, 0.2f, 0.27f)) * _e187));
    let _e191 = color;
    let _e196 = day;
    let _e198 = wet;
    color = mix(_e191, (vec3<f32>(0.68f, 0.81f, 0.92f) * _e196), vec3((_e198 * 0.54f)));
    let _e203 = color;
    let _e205 = cloud;
    pv_fragColor = vec4<f32>(_e203.x, _e203.y, _e203.z, min(0.58f, _e205));
    return;
}

fn main_1() {
    let _e35 = pv_uniforms;
    dust = _e35.pv_dust;
    let _e37 = pv_uniforms;
    power = _e37.pv_power;
    let _e39 = pv_uniforms;
    flow = _e39.pv_flow;
    let _e41 = pv_uniforms;
    core = _e41.pv_core;
    let _e43 = pv_uniforms;
    air = _e43.pv_air;
    let _e45 = pv_uniforms;
    flight = _e45.pv_flight;
    let _e47 = pv_uniforms;
    wet = _e47.pv_wet;
    let _e49 = pv_uniforms;
    cut = _e49.pv_cut;
    let _e51 = pv_uniforms;
    day = _e51.pv_day;
    pv_main();
    return;
}

@fragment
fn main(@location(0) offset: vec2<f32>, @location(1) exposure: f32) -> FragmentOutput {
    offset_1 = offset;
    exposure_1 = exposure;
    main_1();
    let _e52 = pv_fragColor;
    return FragmentOutput(_e52);
}
`,attributes:[{name:`openSky`,type:`float`,size:1,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`dust`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`power`,type:`float`,count:1,array:!1,offset:140,stride:4,columns:1,rows:1,kind:`float`},{name:`flow`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`core`,type:`float`,count:1,array:!1,offset:148,stride:4,columns:1,rows:1,kind:`float`},{name:`air`,type:`float`,count:1,array:!1,offset:152,stride:4,columns:1,rows:1,kind:`float`},{name:`flight`,type:`float`,count:1,array:!1,offset:156,stride:4,columns:1,rows:1,kind:`float`},{name:`wet`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`},{name:`cut`,type:`float`,count:1,array:!1,offset:164,stride:4,columns:1,rows:1,kind:`float`},{name:`day`,type:`float`,count:1,array:!1,offset:168,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:176,textures:[],points:!1};export{e as default};