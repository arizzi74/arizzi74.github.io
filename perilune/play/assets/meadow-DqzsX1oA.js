var e={label:`meadow`,vertex:`struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grWind: f32,
    pv_grMotion: f32,
    pv_grSun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grDay: f32,
}

struct VertexOutput {
    @location(0) shade: f32,
    @location(1) bright: f32,
    @location(2) ground: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> grTime: f32;
var<private> grWind: f32;
var<private> grMotion: f32;
var<private> grSun: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> shade: f32;
var<private> bright: f32;
var<private> ground: f32;
var<private> rooted_1: vec4<f32>;
var<private> blade_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var phase: f32;
    var p: vec3<f32>;
    var ca: f32;
    var sa: f32;
    var t: f32;
    var breeze: f32;
    var cam: vec4<f32>;

    let _e27 = rooted_1;
    phase = (_e27.w * 23.42f);
    let _e32 = position_1;
    let _e34 = blade_1;
    let _e37 = blade_1;
    let _e40 = blade_1;
    p = (_e32 * vec3<f32>((0.86f + _e34.x), _e37.y, (0.86f + _e40.x)));
    let _e46 = phase;
    ca = cos(_e46);
    let _e49 = phase;
    sa = sin(_e49);
    let _e52 = p;
    let _e54 = ca;
    let _e55 = sa;
    let _e56 = sa;
    let _e58 = ca;
    let _e62 = p;
    let _e64 = (mat2x2<f32>(vec2<f32>(_e54, _e55), vec2<f32>(-(_e56), _e58)) * _e62.xz);
    p.x = _e64.x;
    p.z = _e64.y;
    let _e69 = p;
    let _e70 = rooted_1;
    p = (_e69 + _e70.xyz);
    let _e73 = grTime;
    t = (_e73 * 1.78f);
    let _e77 = t;
    let _e79 = p;
    let _e84 = p;
    let _e90 = t;
    let _e94 = p;
    let _e98 = phase;
    breeze = (sin(((_e77 + (0.42f * _e79.x)) + (0.16f * _e84.z))) + (0.49f * sin((((_e90 * 1.79f) + (0.33f * _e94.z)) + _e98))));
    let _e105 = p;
    let _e107 = position_1;
    let _e109 = position_1;
    let _e114 = grWind;
    let _e118 = grMotion;
    let _e121 = breeze;
    p.x = (_e105.x + ((((_e107.y * _e109.y) * (0.14f + (0.67f * _e114))) * _e118) * (0.51f + _e121)));
    let _e126 = p;
    let _e128 = position_1;
    let _e130 = position_1;
    let _e135 = grWind;
    let _e139 = grMotion;
    let _e141 = t;
    let _e143 = p;
    p.z = (_e126.z + ((((_e128.y * _e130.y) * (0.17f + (0.34f * _e135))) * _e139) * sin((_e141 + (0.72f * _e143.x)))));
    let _e150 = modelViewMatrix;
    let _e151 = p;
    cam = (_e150 * vec4<f32>(_e151.x, _e151.y, _e151.z, 1f));
    let _e160 = projectionMatrix;
    let _e161 = cam;
    gl_Position = (_e160 * _e161);
    let _e165 = rooted_1;
    let _e170 = blade_1;
    shade = ((0.45f + (0.36f * _e165.w)) + (0.38f * _e170.z));
    let _e177 = grSun;
    let _e178 = ca;
    let _e180 = sa;
    bright = (0.61f + (0.37f * max(0f, dot(_e177, normalize(vec3<f32>(_e178, 0.86f, _e180))))));
    let _e187 = position_1;
    ground = clamp((_e187.y * 3.97f), 0f, 1f);
    return;
}

fn main_1() {
    let _e28 = pv_uniforms;
    grTime = _e28.pv_grTime;
    let _e30 = pv_uniforms;
    grWind = _e30.pv_grWind;
    let _e32 = pv_uniforms;
    grMotion = _e32.pv_grMotion;
    let _e34 = pv_uniforms;
    grSun = _e34.pv_grSun;
    let _e36 = pv_uniforms;
    modelViewMatrix = _e36.pv_modelViewMatrix;
    let _e38 = pv_uniforms;
    projectionMatrix = _e38.pv_projectionMatrix;
    pv_main();
    let _e41 = gl_Position;
    let _e43 = gl_Position;
    gl_Position.z = ((_e41.z + _e43.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) rooted: vec4<f32>, @location(1) blade: vec3<f32>, @location(2) position: vec3<f32>) -> VertexOutput {
    rooted_1 = rooted;
    blade_1 = blade;
    position_1 = position;
    main_1();
    let _e46 = shade;
    let _e48 = bright;
    let _e50 = ground;
    let _e52 = gl_Position;
    return VertexOutput(_e46, _e48, _e50, _e52);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grWind: f32,
    pv_grMotion: f32,
    pv_grSun: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grDay: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> grWind: f32;
var<private> grDay: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> shade_1: f32;
var<private> bright_1: f32;
var<private> ground_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var tip: vec3<f32>;
    var color: vec3<f32>;

    let _e29 = shade_1;
    tip = mix(vec3<f32>(0.124f, 0.232f, 0.057f), vec3<f32>(0.678f, 0.589f, 0.279f), vec3(clamp(((_e29 - 0.38f) * 0.94f), 0f, 1f)));
    let _e44 = tip;
    let _e45 = ground_1;
    color = mix(vec3<f32>(0.106f, 0.151f, 0.059f), _e44, vec3(_e45));
    let _e49 = color;
    let _e52 = grDay;
    let _e58 = bright_1;
    let _e64 = grWind;
    let _e67 = (((_e49 * (0.29f + (1.31f * _e52))) * (0.44f + (0.68f * _e58))) * (1f - (0.18f * _e64)));
    pv_fragColor = vec4<f32>(_e67.x, _e67.y, _e67.z, 1f);
    return;
}

fn main_1() {
    let _e21 = pv_uniforms;
    grWind = _e21.pv_grWind;
    let _e23 = pv_uniforms;
    grDay = _e23.pv_grDay;
    pv_main();
    return;
}

@fragment
fn main(@location(0) shade: f32, @location(1) bright: f32, @location(2) ground: f32) -> FragmentOutput {
    shade_1 = shade;
    bright_1 = bright;
    ground_1 = ground;
    main_1();
    let _e34 = pv_fragColor;
    return FragmentOutput(_e34);
}
`,attributes:[{name:`rooted`,type:`vec4`,size:4,location:0,columns:1},{name:`blade`,type:`vec3`,size:3,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`grTime`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`grWind`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`grSun`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:32,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:176,textures:[],points:!1};export{e as default};