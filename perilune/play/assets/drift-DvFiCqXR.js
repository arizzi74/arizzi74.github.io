var e={label:`drift`,vertex:`struct PeriluneUniforms {
    pv_travel: f32,
    pv_modelMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_lightColor: vec3<f32>,
    pv_opacity: f32,
    pv_fine: f32,
}

struct VertexOutput {
    @location(0) sampleAt: vec3<f32>,
    @location(1) alpha: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> travel: f32;
var<private> modelMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> sampleAt: vec3<f32>;
var<private> alpha: f32;
var<private> profile_1: vec4<f32>;
var<private> flow_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var gust: f32;
    var local: vec3<f32>;
    var world: vec4<f32>;
    var towards: vec3<f32>;
    var eye: vec3<f32>;
    var slice: vec2<f32>;
    var chord: f32;
    var range: f32;

    let _e27 = profile_1;
    let _e29 = travel;
    let _e30 = flow_1;
    let _e34 = profile_1;
    let _e36 = profile_1;
    sampleAt = vec3<f32>((_e27.x - (_e29 * _e30.z)), _e34.y, _e36.z);
    let _e39 = sampleAt;
    let _e41 = sampleAt;
    let _e43 = profile_1;
    let _e45 = profile_1;
    let _e50 = (_e41.xy + vec2<f32>(_e43.w, (_e45.w * 0.76f)));
    sampleAt.x = _e50.x;
    sampleAt.y = _e50.y;
    let _e58 = sampleAt;
    gust = (0.5f + (0.5f * sin((1.5707964f * _e58.x))));
    let _e65 = position_1;
    local = _e65;
    let _e68 = local;
    let _e71 = gust;
    let _e73 = profile_1;
    let _e78 = flow_1;
    local.y = (_e68.y + (((0.028f * _e71) * (_e73.z + 0.86f)) / _e78.z));
    let _e82 = modelMatrix;
    let _e83 = local;
    world = (_e82 * vec4<f32>(_e83.x, _e83.y, _e83.z, 1f));
    let _e91 = cameraPosition;
    let _e92 = world;
    towards = (_e91 - _e92.xyz);
    let _e96 = towards;
    let _e98 = modelMatrix;
    eye = (normalize(_e96) * mat3x3<f32>(_e98[0].xyz, _e98[1].xyz, _e98[2].xyz));
    let _e110 = eye;
    let _e112 = flow_1;
    let _e115 = eye;
    slice = vec2<f32>(dot(_e110.xz, _e112.xy), (_e115.y * 3.4f));
    let _e122 = slice;
    let _e123 = profile_1;
    let _e127 = slice;
    chord = max(0f, (dot(_e122, _e123.yz) / max(0.29f, length(_e127))));
    let _e133 = towards;
    range = length(_e133);
    let _e138 = gust;
    let _e141 = flow_1;
    let _e144 = chord;
    let _e146 = chord;
    let _e150 = range;
    let _e156 = range;
    alpha = ((((((0.53f + (0.47f * _e138)) * _e141.w) * _e144) * _e146) * smoothstep(4f, 14f, _e150)) * (1f - smoothstep(740f, 1250f, _e156)));
    let _e161 = projectionMatrix;
    let _e162 = viewMatrix;
    let _e164 = world;
    gl_Position = ((_e161 * _e162) * _e164);
    return;
}

fn main_1() {
    let _e28 = pv_uniforms;
    travel = _e28.pv_travel;
    let _e30 = pv_uniforms;
    modelMatrix = _e30.pv_modelMatrix;
    let _e32 = pv_uniforms;
    projectionMatrix = _e32.pv_projectionMatrix;
    let _e34 = pv_uniforms;
    viewMatrix = _e34.pv_viewMatrix;
    let _e36 = pv_uniforms;
    cameraPosition = _e36.pv_cameraPosition;
    pv_main();
    let _e39 = gl_Position;
    let _e41 = gl_Position;
    gl_Position.z = ((_e39.z + _e41.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) profile: vec4<f32>, @location(1) flow: vec4<f32>, @location(2) position: vec3<f32>) -> VertexOutput {
    profile_1 = profile;
    flow_1 = flow;
    position_1 = position;
    main_1();
    let _e44 = sampleAt;
    let _e46 = alpha;
    let _e48 = gl_Position;
    return VertexOutput(_e44, _e46, _e48);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_travel: f32,
    pv_modelMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_lightColor: vec3<f32>,
    pv_opacity: f32,
    pv_fine: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> lightColor: vec3<f32>;
var<private> opacity: f32;
var<private> fine: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_powder_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_powder_sampler: sampler;
var<private> sampleAt_1: vec3<f32>;
var<private> alpha_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;
    var billow: vec2<f32>;
    var wisp: vec2<f32>;
    var strand: f32;
    var cloud: f32;
    var density: f32;

    let _e25 = sampleAt_1;
    let _e30 = sampleAt_1;
    p = (_e25.xy + (vec2<f32>(0.13f, 0.55f) * _e30.z));
    let _e35 = p;
    let _e43 = textureSample(pv_powder_texture, pv_powder_sampler, ((_e35 * vec2<f32>(0.5f, 0.71f)) / vec2(256f)));
    billow = (_e43.xy - vec2(0.5f));
    let _e49 = p;
    let _e54 = billow;
    let _e61 = textureSample(pv_powder_texture, pv_powder_sampler, (((_e49 * vec2<f32>(1f, 3.1f)) + (_e54 * 0.78f)) / vec2(256f)));
    wisp = (_e61.zw - vec2(0.5f));
    let _e67 = p;
    let _e73 = billow;
    let _e77 = wisp;
    let _e83 = textureSample(pv_powder_texture, pv_powder_sampler, ((((_e67 * vec2<f32>(3f, 10f)) + (1.24f * _e73)) + (0.89f * _e77)) / vec2(256f)));
    strand = (_e83.y - 0.5f);
    let _e90 = billow;
    let _e95 = wisp;
    let _e100 = strand;
    let _e102 = fine;
    let _e106 = sampleAt_1;
    cloud = ((((0.458f + (0.73f * _e90.x)) + (0.49f * _e95.x)) + ((0.31f * _e100) * _e102)) - (0.27f * _e106.z));
    let _e113 = cloud;
    density = smoothstep(0.19f, 0.71f, _e113);
    let _e116 = lightColor;
    let _e119 = wisp;
    let _e124 = billow;
    let _e128 = (_e116 * ((0.98f + (0.23f * _e119.y)) + (0.24f * _e124.x)));
    let _e129 = opacity;
    let _e130 = density;
    let _e132 = alpha_1;
    pv_fragColor = vec4<f32>(_e128.x, _e128.y, _e128.z, ((_e129 * _e130) * _e132));
    return;
}

fn main_1() {
    let _e25 = pv_uniforms;
    lightColor = _e25.pv_lightColor;
    let _e27 = pv_uniforms;
    opacity = _e27.pv_opacity;
    let _e29 = pv_uniforms;
    fine = _e29.pv_fine;
    pv_main();
    return;
}

@fragment
fn main(@location(0) sampleAt: vec3<f32>, @location(1) alpha: f32) -> FragmentOutput {
    sampleAt_1 = sampleAt;
    alpha_1 = alpha;
    main_1();
    let _e38 = pv_fragColor;
    return FragmentOutput(_e38);
}
`,attributes:[{name:`profile`,type:`vec4`,size:4,location:0,columns:1},{name:`flow`,type:`vec4`,size:4,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`travel`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:144,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`lightColor`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`opacity`,type:`float`,count:1,array:!1,offset:236,stride:4,columns:1,rows:1,kind:`float`},{name:`fine`,type:`float`,count:1,array:!1,offset:240,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:256,textures:[{name:`powder`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};