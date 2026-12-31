var e={label:`flash`,vertex:`struct PeriluneUniforms {
    pv_yardNight: f32,
    pv_yardTime: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) offset: vec2<f32>,
    @location(1) tint: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> yardNight: f32;
var<private> yardTime: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> offset: vec2<f32>;
var<private> tint: vec3<f32>;
var<private> site_1: vec3<f32>;
var<private> extent_1: f32;
var<private> kind_1: f32;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec4<f32>;
    var r: f32;
    var local: f32;
    var pulse: f32;
    var local_1: vec3<f32>;
    var local_2: vec3<f32>;
    var rgb: vec3<f32>;

    let _e19 = modelViewMatrix;
    let _e20 = site_1;
    p = (_e19 * vec4<f32>(_e20.x, _e20.y, _e20.z, 1f));
    let _e28 = extent_1;
    let _e29 = p;
    r = (_e28 * clamp((-(_e29.z) * 0.0036f), 1f, 3f));
    let _e39 = p;
    let _e41 = p;
    let _e43 = position_1;
    let _e45 = r;
    let _e47 = (_e41.xy + (_e43.xy * _e45));
    p.x = _e47.x;
    p.y = _e47.y;
    let _e53 = p;
    let _e56 = extent_1;
    p.z = (_e53.z + min(0.64f, (_e56 * 0.26f)));
    let _e62 = projectionMatrix;
    let _e63 = p;
    gl_Position = (_e62 * _e63);
    let _e65 = position_1;
    offset = _e65.xy;
    let _e67 = kind_1;
    if (_e67 > 2.5f) {
        let _e76 = yardTime;
        local = (0.19f + (0.81f * smoothstep(-0.57f, 0.82f, sin((3.1f * _e76)))));
    } else {
        local = 1f;
    }
    let _e84 = local;
    pulse = _e84;
    let _e86 = kind_1;
    if (_e86 > 2.5f) {
        local_2 = vec3<f32>(1f, 0.04f, 0.013f);
    } else {
        let _e93 = kind_1;
        if (_e93 > 1.5f) {
            local_1 = vec3<f32>(1f, 0.49f, 0.128f);
        } else {
            local_1 = vec3<f32>(0.73f, 0.896f, 1f);
        }
        let _e105 = local_1;
        local_2 = _e105;
    }
    let _e107 = local_2;
    rgb = _e107;
    let _e109 = rgb;
    let _e112 = yardNight;
    let _e116 = pulse;
    let _e121 = p;
    tint = (((_e109 * (0.093f + (1.65f * _e112))) * _e116) * (1f - smoothstep(1270f, 4590f, -(_e121.z))));
    return;
}

fn main_1() {
    let _e20 = pv_uniforms;
    yardNight = _e20.pv_yardNight;
    let _e22 = pv_uniforms;
    yardTime = _e22.pv_yardTime;
    let _e24 = pv_uniforms;
    modelViewMatrix = _e24.pv_modelViewMatrix;
    let _e26 = pv_uniforms;
    projectionMatrix = _e26.pv_projectionMatrix;
    pv_main();
    let _e29 = gl_Position;
    let _e31 = gl_Position;
    gl_Position.z = ((_e29.z + _e31.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) site: vec3<f32>, @location(1) extent: f32, @location(2) kind: f32, @location(3) position: vec3<f32>) -> VertexOutput {
    site_1 = site;
    extent_1 = extent;
    kind_1 = kind;
    position_1 = position;
    main_1();
    let _e38 = offset;
    let _e40 = tint;
    let _e42 = gl_Position;
    return VertexOutput(_e38, _e40, _e42);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_yardNight: f32,
    pv_yardTime: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> offset_1: vec2<f32>;
var<private> tint_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var r: f32;
    var core: f32;
    var fog: f32;
    var streak: f32;

    let _e12 = offset_1;
    r = length(_e12);
    let _e18 = r;
    core = (1f - smoothstep(0.007f, 0.131f, _e18));
    let _e24 = r;
    let _e30 = r;
    fog = (exp((-5.4f * _e24)) * (1f - smoothstep(0.5f, 0.99f, _e30)));
    let _e37 = offset_1;
    let _e42 = offset_1;
    streak = exp(((-68f * abs(_e37.y)) - (5f * abs(_e42.x))));
    let _e49 = tint_1;
    let _e50 = core;
    let _e52 = fog;
    let _e56 = streak;
    pv_fragColor = vec4<f32>(_e49.x, _e49.y, _e49.z, ((_e50 + (0.35f * _e52)) + (0.27f * _e56)));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) offset: vec2<f32>, @location(1) tint: vec3<f32>) -> FragmentOutput {
    offset_1 = offset;
    tint_1 = tint;
    main_1();
    let _e20 = pv_fragColor;
    return FragmentOutput(_e20);
}
`,attributes:[{name:`site`,type:`vec3`,size:3,location:0,columns:1},{name:`extent`,type:`float`,size:1,location:1,columns:1},{name:`kind`,type:`float`,size:1,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`yardNight`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`yardTime`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};