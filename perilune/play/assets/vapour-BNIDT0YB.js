var e={label:`vapour`,vertex:`struct PeriluneUniforms {
    pv_tideField: vec4<f32>,
    pv_tideForm: vec3<f32>,
    pv_patchOffset: vec2<f32>,
    pv_radius: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_direction: vec3<f32>,
    pv_sunVec: vec3<f32>,
    pv_tClock: f32,
}

struct VertexOutput {
    @location(0) trail: vec2<f32>,
    @location(1) opacity: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> tideField: vec4<f32>;
var<private> tideForm: vec3<f32>;
var<private> patchOffset: vec2<f32>;
var<private> radius: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> trail: vec2<f32>;
var<private> opacity: f32;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var k: f32;
    var axis: vec2<f32>;
    var lateral: vec2<f32>;
    var phase: f32;
    var offsetPhase: f32;
    var center: f32;
    var d: f32;
    var p: vec2<f32>;
    var sag: f32;
    var h: f32;
    var loc: vec3<f32>;

    let _e28 = tideField;
    k = max(length(_e28.xz), 0.00001f);
    let _e34 = tideField;
    let _e36 = k;
    axis = (_e34.xz / vec2(_e36));
    let _e40 = axis;
    let _e43 = axis;
    lateral = vec2<f32>(-(_e40.y), _e43.x);
    let _e49 = tideField;
    let _e51 = (3.1415927f + _e49.w);
    let _e58 = position_1;
    phase = ((3.1415927f - (_e51 - (floor((_e51 / 6.2831855f)) * 6.2831855f))) + (_e58.z * 6.2831855f));
    let _e66 = phase;
    offsetPhase = clamp((0.24f / (0.77f + abs(_e66))), 0.047f, 0.236f);
    let _e74 = phase;
    let _e75 = k;
    center = (_e74 / _e75);
    let _e78 = center;
    let _e79 = center;
    let _e81 = offsetPhase;
    let _e83 = k;
    d = (_e78 - ((sign(_e79) * _e81) / _e83));
    let _e87 = axis;
    let _e88 = d;
    let _e90 = lateral;
    let _e91 = position_1;
    p = ((_e87 * _e88) + (_e90 * _e91.x));
    let _e96 = p;
    let _e97 = p;
    let _e100 = radius;
    sag = (dot(_e96, _e97) * (0.5f / _e100));
    let _e104 = p;
    let _e105 = axis;
    let _e106 = sag;
    let _e107 = tideField;
    let _e110 = k;
    p = (_e104 + (_e105 * ((_e106 * _e107.y) / _e110)));
    let _e114 = tideForm;
    let _e118 = offsetPhase;
    let _e122 = tideForm;
    let _e126 = tideForm;
    h = ((_e114.x * pow((0.5f + (0.5f * cos(_e118))), _e122.y)) - _e126.z);
    let _e130 = p;
    let _e132 = h;
    let _e133 = sag;
    let _e137 = position_1;
    let _e142 = p;
    loc = vec3<f32>(_e130.x, (((_e132 - _e133) - 13f) + (_e137.y * 85f)), _e142.y);
    let _e147 = projectionMatrix;
    let _e148 = modelViewMatrix;
    let _e150 = loc;
    gl_Position = ((_e147 * _e148) * vec4<f32>(_e150.x, _e150.y, _e150.z, 1f));
    let _e157 = position_1;
    let _e159 = lateral;
    let _e160 = patchOffset;
    let _e163 = position_1;
    trail = vec2<f32>((_e157.x + dot(_e159, _e160)), _e163.y);
    let _e168 = k;
    let _e172 = center;
    let _e179 = p;
    opacity = ((smoothstep(0.00004f, 0.00012f, _e168) * smoothstep(510f, 1010f, abs(_e172))) * (1f - smoothstep(8400f, 12750f, length(_e179))));
    return;
}

fn main_1() {
    let _e29 = pv_uniforms;
    tideField = _e29.pv_tideField;
    let _e31 = pv_uniforms;
    tideForm = _e31.pv_tideForm;
    let _e33 = pv_uniforms;
    patchOffset = _e33.pv_patchOffset;
    let _e35 = pv_uniforms;
    radius = _e35.pv_radius;
    let _e37 = pv_uniforms;
    modelViewMatrix = _e37.pv_modelViewMatrix;
    let _e39 = pv_uniforms;
    projectionMatrix = _e39.pv_projectionMatrix;
    pv_main();
    let _e42 = gl_Position;
    let _e44 = gl_Position;
    gl_Position.z = ((_e42.z + _e44.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e40 = trail;
    let _e42 = opacity;
    let _e44 = gl_Position;
    return VertexOutput(_e40, _e42, _e44);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_tideField: vec4<f32>,
    pv_tideForm: vec3<f32>,
    pv_patchOffset: vec2<f32>,
    pv_radius: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_direction: vec3<f32>,
    pv_sunVec: vec3<f32>,
    pv_tClock: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> direction: vec3<f32>;
var<private> sunVec: vec3<f32>;
var<private> tClock: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_rocks_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_rocks_sampler: sampler;
var<private> trail_1: vec2<f32>;
var<private> opacity_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;
    var wind: vec2<f32>;
    var gust: vec2<f32>;
    var foam: vec2<f32>;
    var spray: vec2<f32>;
    var shape: f32;
    var alpha: f32;
    var day: f32;
    var salt: vec3<f32>;

    let _e27 = opacity_1;
    if (_e27 < 0.003f) {
        discard;
    }
    let _e30 = trail_1;
    let _e34 = trail_1;
    let _e39 = trail_1;
    p = vec2<f32>(((_e30.x * 0.007f) + (_e34.y * 0.145f)), (_e39.y * 0.92f));
    let _e50 = tClock;
    wind = (vec2<f32>(-0.021f, -0.11f) * _e50);
    let _e53 = p;
    let _e54 = wind;
    let _e59 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e53 + _e54) / vec2(256f)));
    gust = _e59.xy;
    let _e62 = p;
    let _e65 = wind;
    let _e69 = gust;
    let _e76 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e62 * 3.1f) + (_e65 * 3.4f)) + (_e69 * 0.97f)) / vec2(256f)));
    foam = _e76.yz;
    let _e79 = p;
    let _e82 = wind;
    let _e86 = foam;
    let _e93 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e79 * 11.3f) + (_e82 * 15.1f)) + (_e86 * 2.35f)) / vec2(256f)));
    spray = _e93.xy;
    let _e97 = gust;
    let _e101 = foam;
    let _e106 = spray;
    shape = (((0.46f * _e97.x) + (0.31f * _e101.x)) + (0.23f * _e106.y));
    let _e113 = shape;
    let _e115 = trail_1;
    alpha = smoothstep(0.05f, 0.52f, ((_e113 - (0.91f * _e115.y)) + 0.16f));
    let _e128 = sunVec;
    let _e129 = direction;
    day = (0.082f + (0.918f * smoothstep(-0.28f, 0.19f, dot(_e128, _e129))));
    let _e144 = gust;
    let _e148 = foam;
    let _e153 = spray;
    salt = mix(vec3<f32>(0.267f, 0.464f, 0.55f), vec3<f32>(0.95f, 0.986f, 1f), vec3((((0.2f * _e144.y) + (0.51f * _e148.y)) + (0.29f * _e153.x))));
    let _e160 = salt;
    let _e161 = day;
    let _e162 = (_e160 * _e161);
    let _e164 = alpha;
    let _e166 = opacity_1;
    pv_fragColor = vec4<f32>(_e162.x, _e162.y, _e162.z, ((0.91f * _e164) * _e166));
    return;
}

fn main_1() {
    let _e27 = pv_uniforms;
    direction = _e27.pv_direction;
    let _e29 = pv_uniforms;
    sunVec = _e29.pv_sunVec;
    let _e31 = pv_uniforms;
    tClock = _e31.pv_tClock;
    pv_main();
    return;
}

@fragment
fn main(@location(0) trail: vec2<f32>, @location(1) opacity: f32) -> FragmentOutput {
    trail_1 = trail;
    opacity_1 = opacity;
    main_1();
    let _e40 = pv_fragColor;
    return FragmentOutput(_e40);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`tideField`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`tideForm`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`patchOffset`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`radius`,type:`float`,count:1,array:!1,offset:40,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`},{name:`direction`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`sunVec`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`tClock`,type:`float`,count:1,array:!1,offset:204,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:208,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};