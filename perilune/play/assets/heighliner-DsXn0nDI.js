var e={label:`heighliner`,vertex:`struct PeriluneUniforms {
    pv_bearing: vec3<f32>,
    pv_across: vec3<f32>,
    pv_above: vec3<f32>,
    pv_observer: vec4<f32>,
}

struct VertexOutput {
    @location(0) uv0_: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uv0_: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e12 = uv_1;
    uv0_ = _e12;
    let _e14 = position_1;
    let _e15 = _e14.xy;
    gl_Position = vec4<f32>(_e15.x, _e15.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e14 = gl_Position;
    let _e16 = gl_Position;
    gl_Position.z = ((_e14.z + _e16.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e20 = uv0_;
    let _e22 = gl_Position;
    return VertexOutput(_e20, _e22);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_bearing: vec3<f32>,
    pv_across: vec3<f32>,
    pv_above: vec3<f32>,
    pv_observer: vec4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> bearing: vec3<f32>;
var<private> across: vec3<f32>;
var<private> above: vec3<f32>;
var<private> observer: vec4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_departure_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_departure_sampler: sampler;
@group(0) @binding(3)
var pv_destination_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_destination_sampler: sampler;
var<private> uv0_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var plane: vec2<f32>;
    var ray: vec3<f32>;
    var eye: vec3<f32>;
    var d: f32;
    var projected: vec2<f32>;
    var portal: bool;
    var q: vec2<f32>;
    var nearSky: vec3<f32>;
    var farSky: vec3<f32>;
    var local: vec3<f32>;

    let _e19 = uv0_1;
    plane = ((_e19 * 2f) - vec2(1f));
    let _e26 = bearing;
    let _e27 = across;
    let _e28 = plane;
    let _e32 = above;
    let _e33 = plane;
    ray = ((_e26 + (_e27 * _e28.x)) + (_e32 * _e33.y));
    let _e38 = observer;
    eye = _e38.xyz;
    let _e41 = ray;
    d = _e41.z;
    let _e44 = eye;
    let _e46 = d;
    let _e48 = eye;
    let _e50 = ray;
    projected = ((_e44.xy * _e46) - (_e48.z * _e50.xy));
    let _e55 = d;
    let _e56 = eye;
    let _e61 = projected;
    let _e62 = projected;
    let _e64 = d;
    let _e65 = d;
    portal = (((_e55 * _e56.z) <= 0f) && (dot(_e61, _e62) < (_e64 * _e65)));
    let _e70 = observer;
    if (_e70.w < 0f) {
        let _e74 = portal;
        portal = !(_e74);
    }
    let _e76 = uv0_1;
    q = _e76;
    let _e80 = q;
    q.y = (1f - _e80.y);
    let _e83 = q;
    let _e85 = textureSampleLevel(pv_departure_texture, pv_departure_sampler, _e83, 0f);
    nearSky = _e85.xyz;
    let _e88 = q;
    let _e90 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e88, 0f);
    farSky = _e90.xyz;
    let _e93 = portal;
    if _e93 {
        let _e94 = farSky;
        local = _e94;
    } else {
        let _e95 = nearSky;
        local = _e95;
    }
    let _e97 = local;
    pv_fragColor = vec4<f32>(_e97.x, _e97.y, _e97.z, 1f);
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    bearing = _e19.pv_bearing;
    let _e21 = pv_uniforms;
    across = _e21.pv_across;
    let _e23 = pv_uniforms;
    above = _e23.pv_above;
    let _e25 = pv_uniforms;
    observer = _e25.pv_observer;
    pv_main();
    return;
}

@fragment
fn main(@location(0) uv0_: vec2<f32>) -> FragmentOutput {
    uv0_1 = uv0_;
    main_1();
    let _e32 = pv_fragColor;
    return FragmentOutput(_e32);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`bearing`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`across`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`above`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`observer`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`}],uniformByteLength:64,textures:[{name:`departure`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`destination`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};