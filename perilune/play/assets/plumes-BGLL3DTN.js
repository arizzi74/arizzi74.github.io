var e={label:`plumes`,vertex:`struct PeriluneUniforms {
    pv_up: vec3<f32>,
    pv_east: vec3<f32>,
    pv_north: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_time: f32,
    pv_radius: f32,
    pv_height: f32,
    pv_gravity: f32,
    pv_focal: f32,
    pv_sun: f32,
    pv_scale: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) alpha: f32,
    @location(1) heat: f32,
    @location(2) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> up: vec3<f32>;
var<private> east: vec3<f32>;
var<private> north: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> time: f32;
var<private> radius: f32;
var<private> height: f32;
var<private> gravity: f32;
var<private> focal: f32;
var<private> sun: f32;
var<private> scale: f32;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> alpha: f32;
var<private> heat: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> eject_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var a: f32;
    var speed: f32;
    var theta: f32;
    var vx: f32;
    var vy: f32;
    var phase: f32;
    var t: f32;
    var side: vec3<f32>;
    var h: f32;
    var p: vec3<f32>;
    var delta: vec3<f32>;
    var range: f32;
    var mid: vec3<f32>;
    var clip: vec4<f32>;
    var size: f32;
    var strength: f32;

    let _e49 = eject_1;
    a = _e49.x;
    let _e53 = gravity;
    let _e55 = height;
    let _e58 = eject_1;
    speed = (sqrt(((2f * _e53) * _e55)) * _e58.z);
    let _e62 = eject_1;
    theta = _e62.y;
    let _e65 = speed;
    let _e66 = theta;
    vx = (_e65 * sin(_e66));
    let _e70 = speed;
    let _e71 = theta;
    vy = (_e70 * cos(_e71));
    let _e75 = position_1;
    let _e77 = time;
    let _e78 = gravity;
    let _e81 = vy;
    phase = fract((_e75.x + ((_e77 * _e78) / (2f * _e81))));
    let _e87 = phase;
    let _e90 = vy;
    let _e92 = gravity;
    t = (((_e87 * 2f) * _e90) / _e92);
    let _e95 = east;
    let _e96 = a;
    let _e99 = north;
    let _e100 = a;
    side = ((_e95 * cos(_e96)) + (_e99 * sin(_e100)));
    let _e106 = vy;
    let _e107 = t;
    let _e109 = gravity;
    let _e110 = t;
    let _e112 = t;
    h = max(0f, ((_e106 * _e107) - (((_e109 * _e110) * _e112) * 0.5f)));
    let _e119 = up;
    let _e120 = radius;
    let _e123 = h;
    let _e126 = side;
    let _e127 = t;
    let _e128 = vx;
    let _e131 = position_1;
    p = ((_e119 * ((_e120 + 0.6f) + _e123)) + (_e126 * ((_e127 * _e128) + (0.4f * _e131.y))));
    let _e138 = p;
    let _e139 = eye;
    delta = (_e138 - _e139);
    let _e143 = delta;
    range = max(1f, length(_e143));
    let _e147 = eye;
    let _e148 = delta;
    let _e149 = eye;
    let _e150 = delta;
    let _e153 = delta;
    let _e154 = delta;
    mid = (_e147 + (_e148 * clamp((-(dot(_e149, _e150)) / dot(_e153, _e154)), 0f, 1f)));
    let _e163 = projectionMatrix;
    let _e164 = viewMatrix;
    let _e166 = delta;
    clip = ((_e163 * _e164) * vec4<f32>(_e166.x, _e166.y, _e166.z, 0f));
    let _e175 = clip;
    let _e176 = _e175.xy;
    let _e177 = clip;
    let _e181 = clip;
    gl_Position = vec4<f32>(_e176.x, _e176.y, (_e177.w * 0.94f), _e181.w);
    let _e186 = focal;
    let _e187 = height;
    let _e191 = position_1;
    let _e196 = range;
    size = (((_e186 * _e187) * (0.048f + (0.053f * _e191.z))) / _e196);
    let _e199 = size;
    let _e203 = scale;
    pv_pointSize = clamp(_e199, 1f, min(38f, (32f * _e203)));
    let _e207 = mid;
    let _e209 = radius;
    let _e211 = clip;
    if ((length(_e207) < _e209) || (_e211.w <= 0f)) {
        {
            gl_Position = vec4<f32>(2f, 2f, 2f, 1f);
            pv_pointSize = 1f;
        }
    }
    let _e222 = size;
    let _e224 = pv_pointSize;
    strength = clamp((_e222 / max(0.1f, _e224)), 0f, 1.7f);
    let _e231 = strength;
    let _e232 = strength;
    let _e236 = sun;
    let _e241 = position_1;
    alpha = (((_e231 * _e232) * (0.33f + (0.67f * _e236))) * (0.014f + (_e241.y * 0.032f)));
    let _e247 = alpha;
    let _e250 = phase;
    let _e255 = phase;
    alpha = (_e247 * (smoothstep(0f, 0.076f, _e250) * (1f - smoothstep(0.53f, 1f, _e255))));
    let _e260 = h;
    let _e265 = phase;
    heat = (exp((-(_e260) / 3f)) * exp((-(_e265) * 9f)));
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e50 = pv_uniforms;
    up = _e50.pv_up;
    let _e52 = pv_uniforms;
    east = _e52.pv_east;
    let _e54 = pv_uniforms;
    north = _e54.pv_north;
    let _e56 = pv_uniforms;
    eye = _e56.pv_eye;
    let _e58 = pv_uniforms;
    time = _e58.pv_time;
    let _e60 = pv_uniforms;
    radius = _e60.pv_radius;
    let _e62 = pv_uniforms;
    height = _e62.pv_height;
    let _e64 = pv_uniforms;
    gravity = _e64.pv_gravity;
    let _e66 = pv_uniforms;
    focal = _e66.pv_focal;
    let _e68 = pv_uniforms;
    sun = _e68.pv_sun;
    let _e70 = pv_uniforms;
    scale = _e70.pv_scale;
    let _e72 = pv_uniforms;
    projectionMatrix = _e72.pv_projectionMatrix;
    let _e74 = pv_uniforms;
    viewMatrix = _e74.pv_viewMatrix;
    let _e76 = pv_uniforms;
    gpuViewportSize = _e76.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e106 = gl_VertexIndex_1;
    let _e108 = corners[_e106];
    corner = _e108;
    let _e110 = gl_Position;
    let _e112 = gl_Position;
    let _e114 = corner;
    let _e115 = pv_pointSize;
    let _e117 = gl_Position;
    let _e120 = gpuViewportSize;
    let _e122 = (_e112.xy + (((_e114 * _e115) * _e117.w) / _e120));
    gl_Position.x = _e122.x;
    gl_Position.y = _e122.y;
    let _e127 = corner;
    let _e134 = corner;
    pv_pointCoord = vec2<f32>(((_e127.x * 0.5f) + 0.5f), (0.5f - (_e134.y * 0.5f)));
    let _e141 = gl_Position;
    let _e143 = gl_Position;
    gl_Position.z = ((_e141.z + _e143.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) eject: vec3<f32>, @location(1) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    eject_1 = eject;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e76 = alpha;
    let _e78 = heat;
    let _e80 = pv_pointCoord;
    let _e82 = gl_Position;
    return VertexOutput(_e76, _e78, _e80, _e82);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_up: vec3<f32>,
    pv_east: vec3<f32>,
    pv_north: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_time: f32,
    pv_radius: f32,
    pv_height: f32,
    pv_gravity: f32,
    pv_focal: f32,
    pv_sun: f32,
    pv_scale: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> alpha_1: f32;
var<private> heat_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec2<f32>;
    var value: f32;
    var color: vec3<f32>;

    let _e33 = pv_pointCoord_1;
    d = (_e33 - vec2(0.5f));
    let _e38 = d;
    let _e39 = d;
    value = exp((-(dot(_e38, _e39)) * 15f));
    let _e54 = heat_1;
    color = mix(vec3<f32>(0.43f, 0.64f, 0.91f), vec3<f32>(1f, 0.52f, 0.083f), vec3(_e54));
    let _e58 = color;
    let _e59 = alpha_1;
    let _e60 = value;
    pv_fragColor = vec4<f32>(_e58.x, _e58.y, _e58.z, (_e59 * _e60));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) alpha: f32, @location(1) heat: f32, @location(2) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    alpha_1 = alpha;
    heat_1 = heat;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e44 = pv_fragColor;
    return FragmentOutput(_e44);
}
`,attributes:[{name:`eject`,type:`vec3`,size:3,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`up`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`east`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`north`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:64,stride:4,columns:1,rows:1,kind:`float`},{name:`height`,type:`float`,count:1,array:!1,offset:68,stride:4,columns:1,rows:1,kind:`float`},{name:`gravity`,type:`float`,count:1,array:!1,offset:72,stride:4,columns:1,rows:1,kind:`float`},{name:`focal`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`sun`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:160,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:224,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:240,textures:[],points:!0};export{e as default};