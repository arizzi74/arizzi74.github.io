var e={label:`fragments`,vertex:`struct PeriluneUniforms {
    pv_span: f32,
    pv_strain: vec4<f32>,
    pv_elapsed: f32,
    pv_sunlight: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_fade: f32,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) tint: vec3<f32>,
    @location(1) normalView: vec3<f32>,
    @location(2) eye: vec3<f32>,
    @location(3) glint: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> span: f32;
var<private> strain: vec4<f32>;
var<private> elapsed: f32;
var<private> sunlight: vec3<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint: vec3<f32>;
var<private> normalView: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> glint: f32;
var<private> cell_1: vec3<f32>;
var<private> shade_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn hash(p: vec3<f32>) -> vec3<f32> {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e38 = p_1;
    p_1 = fract((_e38 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e45 = p_1;
    let _e46 = p_1;
    let _e47 = p_1;
    p_1 = (_e45 + vec3(dot(_e46, (_e47.yxz + vec3(33.33f)))));
    let _e55 = p_1;
    let _e57 = p_1;
    let _e60 = p_1;
    return fract(((_e55.xxy + _e57.yxx) * _e60.zyx));
}

fn rotateAround(p_2: vec3<f32>, axis: vec3<f32>, angle: f32) -> vec3<f32> {
    var p_3: vec3<f32>;
    var axis_1: vec3<f32>;
    var angle_1: f32;
    var s: f32;
    var c: f32;

    p_3 = p_2;
    axis_1 = axis;
    angle_1 = angle;
    let _e42 = angle_1;
    s = sin(_e42);
    let _e45 = angle_1;
    c = cos(_e45);
    let _e48 = p_3;
    let _e49 = c;
    let _e51 = axis_1;
    let _e52 = p_3;
    let _e54 = s;
    let _e57 = axis_1;
    let _e58 = axis_1;
    let _e59 = p_3;
    let _e63 = c;
    return (((_e48 * _e49) + (cross(_e51, _e52) * _e54)) + ((_e57 * dot(_e58, _e59)) * (1f - _e63)));
}

fn pv_main() {
    var seed: vec3<f32>;
    var k: vec3<f32>;
    var angle_2: f32;
    var dir: vec3<f32>;
    var center: vec3<f32>;
    var delta: vec3<f32>;
    var body: vec3<f32>;
    var view: vec4<f32>;

    let _e36 = cell_1;
    let _e37 = span;
    let _e47 = hash((((_e36 / vec3(_e37)) * 65.21f) + vec3<f32>(13.71f, 2.33f, 1.56f)));
    seed = ((_e47 * 2f) - vec3(1f));
    let _e54 = seed;
    k = normalize((_e54 + vec3(0.01f)));
    let _e61 = seed;
    let _e62 = seed;
    let _e65 = strain;
    let _e69 = elapsed;
    angle_2 = ((0.26f + dot(_e61, _e62)) * ((_e65.z * 0.83f) + (_e69 * 0.39f)));
    let _e75 = strain;
    let _e77 = strain;
    let _e79 = strain;
    dir = vec3<f32>(_e75.y, _e77.y, _e79.x);
    let _e83 = cell_1;
    let _e84 = dir;
    center = (_e83 * _e84);
    let _e87 = position_1;
    let _e88 = cell_1;
    delta = (_e87 - _e88);
    let _e91 = center;
    let _e92 = delta;
    let _e93 = k;
    let _e94 = angle_2;
    let _e95 = rotateAround(_e92, _e93, _e94);
    body = (_e91 + _e95);
    let _e98 = body;
    let _e99 = span;
    let _e100 = seed;
    let _e107 = elapsed;
    body = (_e98 + (((_e99 * _e100) * vec3<f32>(0.033f, 0.033f, 0.041f)) * _e107));
    let _e110 = body;
    let _e112 = strain;
    let _e118 = strain;
    let _e124 = strain;
    body = (_e110 * vec3<f32>((1f - (_e112.w * 0.5f)), (1f - (_e118.w * 0.5f)), (1f + _e124.w)));
    let _e129 = modelViewMatrix;
    let _e130 = body;
    view = (_e129 * vec4<f32>(_e130.x, _e130.y, _e130.z, 1f));
    let _e139 = projectionMatrix;
    let _e140 = view;
    gl_Position = (_e139 * _e140);
    let _e142 = normalMatrix;
    let _e143 = normal_1;
    let _e144 = k;
    let _e145 = angle_2;
    let _e146 = rotateAround(_e143, _e144, _e145);
    normalView = (_e142 * _e146);
    let _e148 = view;
    eye = -(_e148.xyz);
    let _e151 = shade_1;
    tint = _e151;
    let _e153 = seed;
    let _e160 = elapsed;
    let _e168 = elapsed;
    glint = ((pow(max(0f, _e153.x), 4f) * max(0f, (1f - (_e160 * 1.78f)))) * smoothstep(0f, 0.13f, _e168));
    return;
}

fn main_1() {
    let _e37 = pv_uniforms;
    span = _e37.pv_span;
    let _e39 = pv_uniforms;
    strain = _e39.pv_strain;
    let _e41 = pv_uniforms;
    elapsed = _e41.pv_elapsed;
    let _e43 = pv_uniforms;
    sunlight = _e43.pv_sunlight;
    let _e45 = pv_uniforms;
    modelViewMatrix = _e45.pv_modelViewMatrix;
    let _e47 = pv_uniforms;
    projectionMatrix = _e47.pv_projectionMatrix;
    let _e49 = pv_uniforms;
    normalMatrix = _e49.pv_normalMatrix;
    pv_main();
    let _e52 = gl_Position;
    let _e54 = gl_Position;
    gl_Position.z = ((_e52.z + _e54.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) cell: vec3<f32>, @location(1) shade: vec3<f32>, @location(2) position: vec3<f32>, @location(3) normal: vec3<f32>) -> VertexOutput {
    cell_1 = cell;
    shade_1 = shade;
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e60 = tint;
    let _e62 = normalView;
    let _e64 = eye;
    let _e66 = glint;
    let _e68 = gl_Position;
    return VertexOutput(_e60, _e62, _e64, _e66, _e68);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_span: f32,
    pv_strain: vec4<f32>,
    pv_elapsed: f32,
    pv_sunlight: vec3<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_fade: f32,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sunlight: vec3<f32>;
var<private> fade: f32;
var<private> viewMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint_1: vec3<f32>;
var<private> normalView_1: vec3<f32>;
var<private> eye_1: vec3<f32>;
var<private> glint_1: f32;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FrontFacing_1: bool;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_main() {
    var local: f32;
    var N: vec3<f32>;
    var V: vec3<f32>;
    var L: vec3<f32>;
    var key: f32;
    var rim: f32;
    var spec: f32;
    var rgb: vec3<f32>;

    let _e31 = fade;
    let _e35 = pv_fragCoord;
    let _e44 = fade;
    if ((_e31 < 0.999f) && (fract((52.982f * fract(dot(_e35.xy, vec2<f32>(0.06711056f, 0.00583715f))))) > _e44)) {
        discard;
    }
    let _e48 = normalView_1;
    let _e50 = gl_FrontFacing_1;
    if _e50 {
        local = 1f;
    } else {
        local = -1f;
    }
    let _e55 = local;
    N = (normalize(_e48) * _e55);
    let _e58 = eye_1;
    V = normalize(_e58);
    let _e61 = viewMatrix;
    let _e71 = sunlight;
    L = normalize((mat3x3<f32>(_e61[0].xyz, _e61[1].xyz, _e61[2].xyz) * _e71));
    let _e76 = N;
    let _e77 = L;
    key = max(0f, dot(_e76, _e77));
    let _e83 = N;
    let _e84 = V;
    rim = pow((1f - max(0f, dot(_e83, _e84))), 3f);
    let _e92 = N;
    let _e93 = V;
    let _e94 = L;
    spec = pow(max(0f, dot(_e92, normalize((_e93 + _e94)))), 40f);
    let _e102 = tint_1;
    let _e111 = key;
    let _e120 = spec;
    let _e123 = rim;
    rgb = ((_e102 * (vec3<f32>(0.19f, 0.235f, 0.31f) + (vec3<f32>(1.09f, 0.92f, 0.79f) * _e111))) + (vec3<f32>(0.73f, 0.83f, 0.94f) * ((0.5f * _e120) + (0.15f * _e123))));
    let _e129 = rgb;
    let _e134 = glint_1;
    let _e138 = (_e129 + ((vec3<f32>(1f, 0.51f, 0.18f) * _e134) * 3f));
    pv_fragColor = vec4<f32>(_e138.x, _e138.y, _e138.z, 1f);
    return;
}

fn main_1() {
    let _e32 = pv_uniforms;
    sunlight = _e32.pv_sunlight;
    let _e34 = pv_uniforms;
    fade = _e34.pv_fade;
    let _e36 = pv_uniforms;
    viewMatrix = _e36.pv_viewMatrix;
    let _e38 = pv_uniforms;
    gpuViewportSize = _e38.pv_gpuViewportSize;
    let _e41 = gl_FragCoord_1;
    let _e43 = gpuViewportSize;
    let _e45 = gl_FragCoord_1;
    let _e48 = gl_FragCoord_1;
    let _e49 = _e48.zw;
    pv_fragCoord = vec4<f32>(_e41.x, (_e43.y - _e45.y), _e49.x, _e49.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) tint: vec3<f32>, @location(1) normalView: vec3<f32>, @location(2) eye: vec3<f32>, @location(3) glint: f32, @builtin(front_facing) gl_FrontFacing: bool, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    tint_1 = tint;
    normalView_1 = normalView;
    eye_1 = eye;
    glint_1 = glint;
    gl_FrontFacing_1 = gl_FrontFacing;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e54 = pv_fragColor;
    return FragmentOutput(_e54);
}
`,attributes:[{name:`cell`,type:`vec3`,size:3,location:0,columns:1},{name:`shade`,type:`vec3`,size:3,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1},{name:`normal`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`span`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`strain`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`elapsed`,type:`float`,count:1,array:!1,offset:32,stride:4,columns:1,rows:1,kind:`float`},{name:`sunlight`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`fade`,type:`float`,count:1,array:!1,offset:240,stride:4,columns:1,rows:1,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:256,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:320,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:336,textures:[],points:!1};export{e as default};