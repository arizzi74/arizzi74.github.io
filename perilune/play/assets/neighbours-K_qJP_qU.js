var e={label:`neighbours`,vertex:`struct PeriluneUniforms {
    pv_eyeLY: vec3<f32>,
    pv_starOne: vec4<f32>,
    pv_starTwo: vec4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) vColor: vec3<f32>,
    @location(1) vPower: f32,
    @location(2) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> eyeLY: vec3<f32>;
var<private> starOne: vec4<f32>;
var<private> starTwo: vec4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vColor: vec3<f32>;
var<private> vPower: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> tint_1: vec3<f32>;
var<private> mag_1: f32;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn blocked(ray: vec3<f32>, lamp: vec4<f32>) -> bool {
    var ray_1: vec3<f32>;
    var lamp_1: vec4<f32>;

    ray_1 = ray;
    lamp_1 = lamp;
    let _e30 = ray_1;
    let _e31 = lamp_1;
    let _e36 = ray_1;
    let _e37 = lamp_1;
    let _e41 = lamp_1;
    return ((dot(_e30, _e31.xyz) > 0f) && (length(cross(_e36, _e37.xyz)) < _e41.w));
}

fn pv_main() {
    var offset: vec3<f32>;
    var ray_2: vec3<f32>;
    var clip: vec4<f32>;
    var m: f32;
    var power: f32;

    let _e26 = position_1;
    let _e27 = eyeLY;
    offset = (_e26 - _e27);
    let _e30 = offset;
    ray_2 = normalize(_e30);
    let _e33 = ray_2;
    let _e34 = starOne;
    let _e35 = blocked(_e33, _e34);
    let _e36 = ray_2;
    let _e37 = starTwo;
    let _e38 = blocked(_e36, _e37);
    if (_e35 || _e38) {
        {
            gl_Position = vec4<f32>(2f, 2f, 1f, 1f);
            pv_pointSize = 1f;
            vPower = 0f;
            vColor = vec3(0f);
            return;
        }
    }
    let _e50 = projectionMatrix;
    let _e51 = viewMatrix;
    let _e53 = ray_2;
    clip = ((_e50 * _e51) * vec4<f32>(_e53.x, _e53.y, _e53.z, 0f));
    let _e61 = clip;
    let _e62 = _e61.xy;
    let _e63 = clip;
    let _e67 = clip;
    gl_Position = vec4<f32>(_e62.x, _e62.y, (_e63.w * 0.99f), _e67.w);
    let _e72 = mag_1;
    let _e75 = offset;
    let _e76 = offset;
    let _e78 = position_1;
    let _e79 = position_1;
    m = (_e72 + (1.0857362f * log(max(0.0000000001f, (dot(_e75, _e76) / dot(_e78, _e79))))));
    let _e89 = m;
    power = exp((-0.51f * (_e89 - 3f)));
    let _e97 = power;
    pv_pointSize = clamp((2.4f + (3.1f * pow(_e97, 0.48f))), 1.8f, 16f);
    let _e105 = tint_1;
    vColor = mix(_e105, vec3(1f), vec3(0.21f));
    let _e113 = power;
    let _e122 = m;
    vPower = (clamp((0.19f + (0.84f * _e113)), 0.068f, 1.98f) * (1f - smoothstep(6.7f, 9.3f, _e122)));
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e27 = pv_uniforms;
    eyeLY = _e27.pv_eyeLY;
    let _e29 = pv_uniforms;
    starOne = _e29.pv_starOne;
    let _e31 = pv_uniforms;
    starTwo = _e31.pv_starTwo;
    let _e33 = pv_uniforms;
    projectionMatrix = _e33.pv_projectionMatrix;
    let _e35 = pv_uniforms;
    viewMatrix = _e35.pv_viewMatrix;
    let _e37 = pv_uniforms;
    gpuViewportSize = _e37.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e67 = gl_VertexIndex_1;
    let _e69 = corners[_e67];
    corner = _e69;
    let _e71 = gl_Position;
    let _e73 = gl_Position;
    let _e75 = corner;
    let _e76 = pv_pointSize;
    let _e78 = gl_Position;
    let _e81 = gpuViewportSize;
    let _e83 = (_e73.xy + (((_e75 * _e76) * _e78.w) / _e81));
    gl_Position.x = _e83.x;
    gl_Position.y = _e83.y;
    let _e88 = corner;
    let _e95 = corner;
    pv_pointCoord = vec2<f32>(((_e88.x * 0.5f) + 0.5f), (0.5f - (_e95.y * 0.5f)));
    let _e102 = gl_Position;
    let _e104 = gl_Position;
    gl_Position.z = ((_e102.z + _e104.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) tint: vec3<f32>, @location(1) mag: f32, @location(2) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    tint_1 = tint;
    mag_1 = mag;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e48 = vColor;
    let _e50 = vPower;
    let _e52 = pv_pointCoord;
    let _e54 = gl_Position;
    return VertexOutput(_e48, _e50, _e52, _e54);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_eyeLY: vec3<f32>,
    pv_starOne: vec4<f32>,
    pv_starTwo: vec4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vColor_1: vec3<f32>;
var<private> vPower_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec2<f32>;
    var r: f32;
    var a: f32;

    let _e17 = pv_pointCoord_1;
    d = (_e17 - vec2(0.5f));
    let _e22 = d;
    let _e23 = d;
    r = dot(_e22, _e23);
    let _e26 = r;
    let _e32 = r;
    a = (exp((-(_e26) * 36f)) + (0.11f * exp((-(_e32) * 10f))));
    let _e40 = vColor_1;
    let _e41 = vPower_1;
    let _e43 = a;
    let _e44 = ((_e40 * _e41) * _e43);
    pv_fragColor = vec4<f32>(_e44.x, _e44.y, _e44.z, 1f);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) vColor: vec3<f32>, @location(1) vPower: f32, @location(2) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    vColor_1 = vColor;
    vPower_1 = vPower;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e28 = pv_fragColor;
    return FragmentOutput(_e28);
}
`,attributes:[{name:`tint`,type:`vec3`,size:3,location:0,columns:1},{name:`mag`,type:`float`,size:1,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`eyeLY`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`starOne`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`starTwo`,type:`vec4`,count:1,array:!1,offset:32,stride:16,columns:1,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:176,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:192,textures:[],points:!0};export{e as default};