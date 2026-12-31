var e={label:`navigation-table`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_mapped: u32,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_sun: vec3<f32>,
    pv_color: vec3<f32>,
    pv_clock: f32,
}

struct VertexOutput {
    @location(0) local: vec3<f32>,
    @location(1) edge: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> local: vec3<f32>;
var<private> edge: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var mv: vec4<f32>;

    let _e28 = normal_1;
    local = _e28;
    let _e29 = modelViewMatrix;
    let _e30 = position_1;
    mv = (_e29 * vec4<f32>(_e30.x, _e30.y, _e30.z, 1f));
    let _e39 = normalMatrix;
    let _e40 = normal_1;
    let _e43 = mv;
    edge = (1f - abs(dot(normalize((_e39 * _e40)), normalize(-(_e43.xyz)))));
    let _e51 = projectionMatrix;
    let _e52 = mv;
    gl_Position = (_e51 * _e52);
    return;
}

fn main_1() {
    let _e29 = pv_uniforms;
    modelViewMatrix = _e29.pv_modelViewMatrix;
    let _e31 = pv_uniforms;
    projectionMatrix = _e31.pv_projectionMatrix;
    let _e33 = pv_uniforms;
    normalMatrix = _e33.pv_normalMatrix;
    pv_main();
    let _e36 = gl_Position;
    let _e38 = gl_Position;
    gl_Position.z = ((_e36.z + _e38.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e40 = local;
    let _e42 = edge;
    let _e44 = gl_Position;
    return VertexOutput(_e40, _e42, _e44);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_mapped: u32,
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_sun: vec3<f32>,
    pv_color: vec3<f32>,
    pv_clock: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> mapped: bool;
var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> sun: vec3<f32>;
var<private> color: vec3<f32>;
var<private> clock: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_surface_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_surface_sampler: sampler;
var<private> local_2: vec3<f32>;
var<private> edge_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var n: vec3<f32>;
    var sphere: vec3<f32>;
    var uv: vec2<f32>;
    var local_1: vec3<f32>;
    var base: vec3<f32>;
    var field: vec2<f32>;
    var line: vec2<f32>;
    var grid: f32;
    var light: f32;
    var scan: f32;
    var c: vec3<f32>;

    let _e33 = local_2;
    n = normalize(_e33);
    let _e36 = n;
    let _e37 = axisX;
    let _e39 = n;
    let _e40 = axisY;
    let _e42 = n;
    let _e43 = axisZ;
    sphere = vec3<f32>(dot(_e36, _e37), dot(_e39, _e40), dot(_e42, _e43));
    let _e47 = sphere;
    let _e49 = sphere;
    let _e57 = sphere;
    uv = vec2<f32>(((atan2(_e47.z, _e49.x) * 0.15915494f) + 0.5f), (0.5f + (asin(clamp(_e57.y, -1f, 1f)) * 0.31830987f)));
    let _e69 = mapped;
    if _e69 {
        let _e70 = uv;
        let _e71 = textureSample(pv_surface_texture, pv_surface_sampler, _e70);
        local_1 = _e71.xyz;
    } else {
        let _e73 = color;
        local_1 = _e73;
    }
    let _e75 = local_1;
    base = _e75;
    let _e77 = uv;
    field = (_e77 * vec2<f32>(24f, 12f));
    let _e83 = field;
    let _e92 = field;
    let _e93 = fwidth(_e92);
    line = (abs((fract((_e83 - vec2(0.5f))) - vec2(0.5f))) / max(_e93, vec2(0.0001f)));
    let _e102 = line;
    let _e104 = line;
    grid = (1f - smoothstep(0.15f, 0.83f, min(_e102.x, _e104.y)));
    let _e113 = n;
    let _e114 = sun;
    light = (0.18f + (0.82f * max(0f, dot(_e113, _e114))));
    let _e122 = clock;
    let _e125 = n;
    scan = (0.5f + (0.5f * cos(((_e122 * 2.7f) + (_e125.y * 88f)))));
    let _e134 = base;
    let _e135 = base;
    let _e137 = light;
    let _e147 = grid;
    let _e151 = scan;
    c = ((((_e134 * _e135) * _e137) * 0.97f) + (vec3<f32>(0.014f, 0.19f, 0.28f) * ((0.36f + (0.77f * _e147)) + (0.17f * _e151))));
    let _e157 = c;
    let _e162 = edge_1;
    c = (_e157 + (vec3<f32>(0.08f, 0.83f, 0.98f) * pow(_e162, 3f)));
    let _e167 = c;
    pv_fragColor = vec4<f32>(_e167.x, _e167.y, _e167.z, 1f);
    return;
}

fn main_1() {
    let _e33 = pv_uniforms;
    mapped = (_e33.pv_mapped != 0u);
    let _e37 = pv_uniforms;
    axisX = _e37.pv_axisX;
    let _e39 = pv_uniforms;
    axisY = _e39.pv_axisY;
    let _e41 = pv_uniforms;
    axisZ = _e41.pv_axisZ;
    let _e43 = pv_uniforms;
    sun = _e43.pv_sun;
    let _e45 = pv_uniforms;
    color = _e45.pv_color;
    let _e47 = pv_uniforms;
    clock = _e47.pv_clock;
    pv_main();
    return;
}

@fragment
fn main(@location(0) local: vec3<f32>, @location(1) edge: f32) -> FragmentOutput {
    local_2 = local;
    edge_1 = edge;
    main_1();
    let _e50 = pv_fragColor;
    return FragmentOutput(_e50);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:128,stride:48,columns:3,rows:3,kind:`float`},{name:`mapped`,type:`bool`,count:1,array:!1,offset:176,stride:4,columns:1,rows:1,kind:`bool`},{name:`axisX`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`sun`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`color`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`clock`,type:`float`,count:1,array:!1,offset:268,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:272,textures:[{name:`surface`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};