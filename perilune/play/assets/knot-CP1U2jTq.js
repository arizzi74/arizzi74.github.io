var e={label:`knot`,vertex:`struct PeriluneUniforms {
    pv_viewer: vec3<f32>,
    pv_angleScale: f32,
    pv_aspect: f32,
    pv_lensFrame: mat3x3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) tint: vec3<f32>,
    @location(1) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> viewer: vec3<f32>;
var<private> angleScale: f32;
var<private> aspect: f32;
var<private> lensFrame: mat3x3<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint: vec3<f32>;
var<private> pv_pointCoord: vec2<f32>;
var<private> lum_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn pv_main() {
    var toStar: vec3<f32>;
    var place: vec3<f32>;
    var range: f32;
    var rel: f32;

    let _e21 = position_1;
    let _e22 = viewer;
    toStar = (_e21 - _e22);
    let _e25 = toStar;
    let _e26 = lensFrame;
    place = (_e25 * _e26);
    let _e29 = toStar;
    range = length(_e29);
    let _e32 = lum_1;
    let _e35 = angleScale;
    let _e38 = range;
    rel = (_e32.w / max(0.2f, ((_e35 * 0.73f) * _e38)));
    let _e43 = lum_1;
    let _e47 = range;
    let _e52 = rel;
    tint = ((_e43.xyz * smoothstep(0.04f, 0.31f, _e47)) * min(1.34f, (0.52f + (_e52 * 0.33f))));
    let _e59 = rel;
    pv_pointSize = clamp((1.55f + (_e59 * 3f)), 1f, 45f);
    let _e67 = place;
    let _e69 = aspect;
    let _e72 = (_e67.xy / vec2<f32>(_e69, 1f));
    let _e74 = place;
    let _e77 = angleScale;
    gl_Position = vec4<f32>(_e72.x, _e72.y, 0f, (-(_e74.z) * _e77));
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e22 = pv_uniforms;
    viewer = _e22.pv_viewer;
    let _e24 = pv_uniforms;
    angleScale = _e24.pv_angleScale;
    let _e26 = pv_uniforms;
    aspect = _e26.pv_aspect;
    let _e28 = pv_uniforms;
    lensFrame = _e28.pv_lensFrame;
    let _e30 = pv_uniforms;
    gpuViewportSize = _e30.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e60 = gl_VertexIndex_1;
    let _e62 = corners[_e60];
    corner = _e62;
    let _e64 = gl_Position;
    let _e66 = gl_Position;
    let _e68 = corner;
    let _e69 = pv_pointSize;
    let _e71 = gl_Position;
    let _e74 = gpuViewportSize;
    let _e76 = (_e66.xy + (((_e68 * _e69) * _e71.w) / _e74));
    gl_Position.x = _e76.x;
    gl_Position.y = _e76.y;
    let _e81 = corner;
    let _e88 = corner;
    pv_pointCoord = vec2<f32>(((_e81.x * 0.5f) + 0.5f), (0.5f - (_e88.y * 0.5f)));
    let _e95 = gl_Position;
    let _e97 = gl_Position;
    gl_Position.z = ((_e95.z + _e97.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) lum: vec4<f32>, @location(1) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    lum_1 = lum;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e38 = tint;
    let _e40 = pv_pointCoord;
    let _e42 = gl_Position;
    return VertexOutput(_e38, _e40, _e42);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_viewer: vec3<f32>,
    pv_angleScale: f32,
    pv_aspect: f32,
    pv_lensFrame: mat3x3<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> tint_1: vec3<f32>;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var uv: vec2<f32>;
    var r: f32;
    var flux: f32;

    let _e14 = pv_pointCoord_1;
    uv = ((_e14 * 2f) - vec2(1f));
    let _e21 = uv;
    let _e22 = uv;
    r = dot(_e21, _e22);
    let _e26 = r;
    let _e33 = r;
    flux = ((0.23f * exp((-(_e26) * 4.6f))) + (0.76f * exp((-(_e33) * 40f))));
    let _e41 = tint_1;
    let _e42 = flux;
    pv_fragColor = vec4<f32>(_e41.x, _e41.y, _e41.z, _e42);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) tint: vec3<f32>, @location(1) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    tint_1 = tint;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e22 = pv_fragColor;
    return FragmentOutput(_e22);
}
`,attributes:[{name:`lum`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`viewer`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`angleScale`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`aspect`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`lensFrame`,type:`mat3`,count:1,array:!1,offset:32,stride:48,columns:3,rows:3,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:80,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:96,textures:[],points:!0};export{e as default};