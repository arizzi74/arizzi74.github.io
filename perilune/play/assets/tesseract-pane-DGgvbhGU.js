var e={label:`tesseract-pane`,vertex:`struct PeriluneUniforms {
    pv_points4_: array<vec4<f32>, 16>,
    pv_eye: vec3<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_immersion: f32,
    pv_time: f32,
    pv_ready: f32,
}

struct VertexOutput {
    @location(0) layer: vec3<f32>,
    @location(1) pane: vec4<f32>,
    @location(2) position3_: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> points4_: array<vec3<f32>, 16>;
var<private> eye: vec3<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> layer: vec3<f32>;
var<private> pane: vec4<f32>;
var<private> position3_: vec3<f32>;
var<private> indices_1: vec4<f32>;
var<private> cell_1: vec2<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var a: vec3<f32>;
    var b: vec3<f32>;
    var c: vec3<f32>;
    var d: vec3<f32>;
    var p: vec3<f32>;
    var axis: vec3<f32>;
    var paneNormal: vec3<f32>;
    var view: f32;
    var local: f32;

    let _e25 = indices_1;
    let _e29 = points4_[i32(_e25.x)];
    a = _e29;
    let _e31 = indices_1;
    let _e35 = points4_[i32(_e31.y)];
    b = _e35;
    let _e37 = indices_1;
    let _e41 = points4_[i32(_e37.z)];
    c = _e41;
    let _e43 = indices_1;
    let _e47 = points4_[i32(_e43.w)];
    d = _e47;
    let _e49 = a;
    let _e50 = b;
    let _e51 = uv_1;
    let _e55 = c;
    let _e56 = d;
    let _e57 = uv_1;
    let _e61 = uv_1;
    p = mix(mix(_e49, _e50, vec3(_e51.x)), mix(_e55, _e56, vec3(_e57.x)), vec3(_e61.y));
    let _e66 = b;
    let _e67 = a;
    axis = normalize((_e66 - _e67));
    let _e71 = axis;
    let _e72 = c;
    let _e73 = a;
    paneNormal = normalize(cross(_e71, (_e72 - _e73)));
    let _e78 = uv_1;
    let _e83 = p;
    layer = (vec3<f32>(_e78.x, _e78.y, 1f) * abs(_e83.z));
    let _e87 = paneNormal;
    let _e88 = eye;
    let _e89 = p;
    view = dot(_e87, normalize((_e88 - _e89)));
    let _e94 = cell_1;
    let _e95 = view;
    if (_e95 < 0f) {
        local = -1f;
    } else {
        local = 1f;
    }
    let _e102 = local;
    pane = vec4<f32>(_e94.x, _e94.y, _e102, 1f);
    let _e107 = p;
    position3_ = _e107;
    let _e109 = projectionMatrix;
    let _e110 = viewMatrix;
    let _e112 = p;
    gl_Position = ((_e109 * _e110) * vec4<f32>(_e112.x, _e112.y, _e112.z, 1f));
    return;
}

fn main_1() {
    let _e31 = pv_uniforms.pv_points4_[0];
    points4_[0i] = _e31.xyz;
    let _e38 = pv_uniforms.pv_points4_[1];
    points4_[1i] = _e38.xyz;
    let _e45 = pv_uniforms.pv_points4_[2];
    points4_[2i] = _e45.xyz;
    let _e52 = pv_uniforms.pv_points4_[3];
    points4_[3i] = _e52.xyz;
    let _e59 = pv_uniforms.pv_points4_[4];
    points4_[4i] = _e59.xyz;
    let _e66 = pv_uniforms.pv_points4_[5];
    points4_[5i] = _e66.xyz;
    let _e73 = pv_uniforms.pv_points4_[6];
    points4_[6i] = _e73.xyz;
    let _e80 = pv_uniforms.pv_points4_[7];
    points4_[7i] = _e80.xyz;
    let _e87 = pv_uniforms.pv_points4_[8];
    points4_[8i] = _e87.xyz;
    let _e94 = pv_uniforms.pv_points4_[9];
    points4_[9i] = _e94.xyz;
    let _e101 = pv_uniforms.pv_points4_[10];
    points4_[10i] = _e101.xyz;
    let _e108 = pv_uniforms.pv_points4_[11];
    points4_[11i] = _e108.xyz;
    let _e115 = pv_uniforms.pv_points4_[12];
    points4_[12i] = _e115.xyz;
    let _e122 = pv_uniforms.pv_points4_[13];
    points4_[13i] = _e122.xyz;
    let _e129 = pv_uniforms.pv_points4_[14];
    points4_[14i] = _e129.xyz;
    let _e136 = pv_uniforms.pv_points4_[15];
    points4_[15i] = _e136.xyz;
    let _e138 = pv_uniforms;
    eye = _e138.pv_eye;
    let _e140 = pv_uniforms;
    projectionMatrix = _e140.pv_projectionMatrix;
    let _e142 = pv_uniforms;
    viewMatrix = _e142.pv_viewMatrix;
    pv_main();
    let _e145 = gl_Position;
    let _e147 = gl_Position;
    gl_Position.z = ((_e145.z + _e147.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) indices: vec4<f32>, @location(1) cell: vec2<f32>, @location(2) uv: vec2<f32>) -> VertexOutput {
    indices_1 = indices;
    cell_1 = cell;
    uv_1 = uv;
    main_1();
    let _e42 = layer;
    let _e44 = pane;
    let _e46 = position3_;
    let _e48 = gl_Position;
    return VertexOutput(_e42, _e44, _e46, _e48);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_points4_: array<vec4<f32>, 16>,
    pv_eye: vec3<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_immersion: f32,
    pv_time: f32,
    pv_ready: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> immersion: f32;
var<private> time: f32;
var<private> ready: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_historyAtlas_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_historyAtlas_sampler: sampler;
@group(0) @binding(3)
var pv_noiseTable_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_noiseTable_sampler: sampler;
var<private> layer_1: vec3<f32>;
var<private> pane_1: vec4<f32>;
var<private> position3_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e29 = value_1;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e29 = value_3;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e29 = value_5;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e29 = value_7;
    let _e30 = dpdy(_e29);
    return -(_e30);
}

fn pv_main() {
    var q: vec2<f32>;
    var dir: vec3<f32>;
    var n: vec3<f32>;
    var angle: f32;
    var p: vec2<f32>;
    var e: f32;
    var depth: f32;
    var opacity: f32;
    var central: f32;
    var p4_: vec2<f32>;
    var windowUV: vec2<f32>;
    var drift: f32;
    var uv: vec2<f32>;
    var warp: f32;
    var windowIndex: f32;
    var cell: vec2<f32>;
    var light: vec3<f32>;
    var luma: f32;
    var local: vec3<f32>;
    var glass: vec3<f32>;
    var color: vec3<f32>;
    var lines: f32;
    var veil: f32;
    var trim: f32;
    var ripple: f32;
    var reveal: f32;
    var ray: vec3<f32>;
    var focus: f32;
    var weight: f32;

    let _e27 = layer_1;
    let _e29 = layer_1;
    let _e36 = pane_1;
    q = ((((_e27.xy / vec2(_e29.z)) - vec2(0.5f)) * _e36.zw) + vec2(0.5f));
    let _e43 = position3_1;
    let _e44 = eye;
    dir = (_e43 - _e44);
    let _e47 = position3_1;
    let _e48 = dpdx(_e47);
    let _e49 = position3_1;
    let _e50 = pv_dFdy_2(_e49);
    n = normalize(cross(_e48, _e50));
    let _e54 = dir;
    let _e56 = n;
    angle = abs(dot(normalize(_e54), _e56));
    let _e60 = q;
    p = ((_e60 * 2f) - vec2(1f));
    let _e67 = p;
    let _e70 = p;
    e = max(abs(_e67.x), abs(_e70.y));
    let _e75 = dir;
    depth = length(_e75);
    let _e80 = angle;
    let _e84 = depth;
    opacity = (smoothstep(0.15f, 0.55f, _e80) * smoothstep(0.17f, 0.57f, _e84));
    let _e91 = e;
    central = (1f - smoothstep(0.67f, 0.926f, _e91));
    let _e95 = p;
    p4_ = (_e95 * vec2<f32>(0.77f, 1f));
    let _e101 = p4_;
    windowUV = ((_e101 * 0.515f) + vec2(0.5f));
    let _e110 = p;
    let _e113 = time;
    let _e117 = pane_1;
    drift = (0.014f * sin((((3.21f * _e110.y) + (_e113 * 0.37f)) + _e117.x)));
    let _e123 = windowUV;
    let _e124 = drift;
    uv = (_e123 + (_e124 * vec2<f32>(0.081f, 0.24f)));
    let _e131 = p;
    let _e135 = p;
    let _e140 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, vec2<f32>((_e131.x * 1.6f), (_e135.y * 0.31f)));
    warp = _e140.x;
    let _e144 = uv;
    let _e147 = warp;
    uv.x = (_e144.x + (0.0023f * (_e147 - 0.5f)));
    let _e152 = pane_1;
    windowIndex = floor((_e152.x + 0.5f));
    let _e158 = windowIndex;
    let _e165 = windowIndex;
    cell = vec2<f32>((_e158 - (floor((_e158 / 2f)) * 2f)), (1f - floor((_e165 * 0.5f))));
    let _e172 = cell;
    let _e173 = uv;
    let _e182 = windowUV;
    let _e183 = dpdx(_e182);
    let _e186 = windowUV;
    let _e187 = pv_dFdy_1(_e186);
    let _e190 = textureSampleGrad(pv_historyAtlas_texture, pv_historyAtlas_sampler, ((_e172 + clamp(_e173, vec2(0.012f), vec2(0.988f))) * 0.5f), (_e183 * 0.5f), (_e187 * 0.5f));
    light = _e190.xyz;
    let _e193 = light;
    luma = dot(_e193, vec3<f32>(0.21f, 0.72f, 0.07f));
    let _e200 = pane_1;
    if (_e200.y > 0.5f) {
        local = vec3<f32>(0.95f, 0.77f, 0.58f);
    } else {
        local = vec3<f32>(0.54f, 0.79f, 1f);
    }
    let _e213 = local;
    glass = _e213;
    let _e215 = light;
    let _e216 = glass;
    let _e217 = luma;
    color = mix(_e215, (_e216 * _e217), vec3(0.36f));
    let _e225 = q;
    let _e230 = time;
    let _e233 = pane_1;
    let _e240 = q;
    let _e242 = fwidth(_e240.x);
    lines = (smoothstep(0.2f, 0.8f, sin((((_e225.x * 142f) - (0.64f * _e230)) + _e233.x))) * smoothstep(0f, 0.015f, (abs(_e242) + 0.003f)));
    let _e249 = q;
    let _e252 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, (_e249 * 0.21f));
    veil = _e252.y;
    let _e257 = e;
    let _e262 = e;
    trim = (smoothstep(0.918f, 0.953f, _e257) * (1f - smoothstep(0.953f, 0.971f, _e262)));
    let _e269 = time;
    let _e272 = pane_1;
    let _e277 = q;
    ripple = (0.5f + (0.5f * cos((((_e269 * 0.28f) + (_e272.x * 5f)) + (_e277.y * 0.5f)))));
    let _e286 = central;
    let _e289 = ripple;
    let _e293 = veil;
    reveal = (_e286 * ((0.745f + (0.19f * _e289)) + (0.025f * _e293)));
    let _e298 = glass;
    let _e301 = color;
    let _e302 = reveal;
    let _e307 = lines;
    color = (mix((_e298 * 0.2f), _e301, vec3(_e302)) * (0.84f + (0.16f * _e307)));
    let _e311 = color;
    let _e312 = trim;
    let _e315 = glass;
    color = (_e311 + ((_e312 * 0.29f) * _e315));
    let _e318 = dir;
    let _e319 = depth;
    ray = (_e318 / vec3(max(_e319, 0.0001f)));
    let _e328 = eye;
    let _e329 = ray;
    let _e336 = eye;
    let _e337 = ray;
    focus = ((1f - smoothstep(0.53f, 1.05f, length(cross(_e328, _e329)))) * smoothstep(0f, 0.48f, -(dot(_e336, _e337))));
    let _e343 = opacity;
    let _e344 = ready;
    let _e348 = immersion;
    let _e352 = focus;
    weight = (((_e343 * _e344) * smoothstep(0.15f, 0.95f, _e348)) * (1f - _e352));
    let _e356 = color;
    let _e357 = weight;
    let _e360 = reveal;
    let _e364 = trim;
    pv_fragColor = vec4<f32>(_e356.x, _e356.y, _e356.z, (_e357 * ((0.06f + (0.7f * _e360)) + (0.44f * _e364))));
    return;
}

fn main_1() {
    let _e27 = pv_uniforms;
    eye = _e27.pv_eye;
    let _e29 = pv_uniforms;
    immersion = _e29.pv_immersion;
    let _e31 = pv_uniforms;
    time = _e31.pv_time;
    let _e33 = pv_uniforms;
    ready = _e33.pv_ready;
    pv_main();
    return;
}

@fragment
fn main(@location(0) layer: vec3<f32>, @location(1) pane: vec4<f32>, @location(2) position3_: vec3<f32>) -> FragmentOutput {
    layer_1 = layer;
    pane_1 = pane;
    position3_1 = position3_;
    main_1();
    let _e46 = pv_fragColor;
    return FragmentOutput(_e46);
}
`,attributes:[{name:`indices`,type:`vec4`,size:4,location:0,columns:1},{name:`cell`,type:`vec2`,size:2,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`points4`,type:`vec3`,count:16,array:!0,offset:0,stride:16,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:272,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:336,stride:64,columns:4,rows:4,kind:`float`},{name:`immersion`,type:`float`,count:1,array:!1,offset:400,stride:4,columns:1,rows:1,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:404,stride:4,columns:1,rows:1,kind:`float`},{name:`ready`,type:`float`,count:1,array:!1,offset:408,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:416,textures:[{name:`historyAtlas`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`noiseTable`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};