var e={label:`tesseract-film`,vertex:`struct PeriluneUniforms {
    pv_frame: vec2<f32>,
    pv_lens: vec2<f32>,
    pv_time: f32,
    pv_progress: f32,
    pv_gentle: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) coord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> coord: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e16 = uv_1;
    coord = _e16;
    let _e18 = position_1;
    let _e19 = _e18.xy;
    gl_Position = vec4<f32>(_e19.x, _e19.y, 1f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e18 = gl_Position;
    let _e20 = gl_Position;
    gl_Position.z = ((_e18.z + _e20.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e24 = coord;
    let _e26 = gl_Position;
    return VertexOutput(_e24, _e26);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_frame: vec2<f32>,
    pv_lens: vec2<f32>,
    pv_time: f32,
    pv_progress: f32,
    pv_gentle: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> frame: vec2<f32>;
var<private> lens: vec2<f32>;
var<private> time: f32;
var<private> progress: f32;
var<private> gentle: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_picture_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_picture_sampler: sampler;
@group(0) @binding(3)
var pv_noiseTable_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_noiseTable_sampler: sampler;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn plate(p: vec2<f32>) -> vec2<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e28 = p_1;
    let _e31 = p_1;
    return vec2<f32>(_e28.x, (1f - _e31.y));
}

fn glow(p_2: vec2<f32>, level: f32) -> vec3<f32> {
    var p_3: vec2<f32>;
    var level_1: f32;
    var h: vec2<f32>;
    var color: vec3<f32>;

    p_3 = p_2;
    level_1 = level;
    let _e30 = level_1;
    let _e34 = frame;
    h = (vec2(exp2((_e30 - 0.65f))) / _e34);
    let _e38 = p_3;
    let _e39 = plate(_e38);
    p_3 = _e39;
    let _e40 = p_3;
    let _e41 = h;
    let _e47 = level_1;
    let _e48 = textureSampleLevel(pv_picture_texture, pv_picture_sampler, (_e40 + (_e41 * vec2<f32>(0.73f, 0.73f))), _e47);
    color = _e48.xyz;
    let _e51 = color;
    let _e52 = p_3;
    let _e53 = h;
    let _e60 = level_1;
    let _e61 = textureSampleLevel(pv_picture_texture, pv_picture_sampler, (_e52 + (_e53 * vec2<f32>(-0.73f, 0.73f))), _e60);
    color = (_e51 + _e61.xyz);
    let _e64 = color;
    let _e65 = p_3;
    let _e66 = h;
    let _e73 = level_1;
    let _e74 = textureSampleLevel(pv_picture_texture, pv_picture_sampler, (_e65 + (_e66 * vec2<f32>(0.73f, -0.73f))), _e73);
    color = (_e64 + _e74.xyz);
    let _e77 = color;
    let _e78 = p_3;
    let _e79 = h;
    let _e87 = level_1;
    let _e88 = textureSampleLevel(pv_picture_texture, pv_picture_sampler, (_e78 + (_e79 * vec2<f32>(-0.73f, -0.73f))), _e87);
    color = (_e77 + _e88.xyz);
    let _e91 = color;
    return (_e91 * 0.25f);
}

fn pv_main() {
    var p_4: vec2<f32>;
    var r2_: f32;
    var r: f32;
    var shift: vec2<f32>;
    var c: vec3<f32>;
    var mip: f32;
    var close: vec3<f32>;
    var middle: vec3<f32>;
    var far: vec3<f32>;
    var bloom: vec3<f32>;
    var entry: f32;
    var beacon: vec3<f32>;
    var alpha: f32;

    let _e26 = coord_1;
    p_4 = ((_e26 * 2f) - vec2(1f));
    let _e33 = p_4;
    let _e34 = p_4;
    r2_ = dot(_e33, _e34);
    let _e37 = p_4;
    let _e38 = lens;
    r = length((_e37 * _e38));
    let _e44 = r2_;
    let _e49 = progress;
    let _e53 = p_4;
    let _e55 = frame;
    shift = ((((0.26f + (0.73f * _e44)) + (0.72f * (1f - _e49))) * _e53) / _e55);
    let _e58 = coord_1;
    let _e59 = plate(_e58);
    let _e60 = textureSample(pv_picture_texture, pv_picture_sampler, _e59);
    c = _e60.xyz;
    let _e64 = c;
    let _e66 = coord_1;
    let _e67 = shift;
    let _e69 = plate((_e66 + _e67));
    let _e70 = textureSample(pv_picture_texture, pv_picture_sampler, _e69);
    c.x = mix(_e64.x, _e70.x, 0.67f);
    let _e75 = c;
    let _e77 = coord_1;
    let _e78 = shift;
    let _e80 = plate((_e77 - _e78));
    let _e81 = textureSample(pv_picture_texture, pv_picture_sampler, _e80);
    c.z = mix(_e75.z, _e81.z, 0.67f);
    let _e85 = frame;
    mip = clamp(log2((_e85.y / 680f)), -1f, 1f);
    let _e95 = coord_1;
    let _e97 = mip;
    let _e99 = glow(_e95, (2.1f + _e97));
    close = _e99;
    let _e101 = coord_1;
    let _e103 = mip;
    let _e105 = glow(_e101, (4.3f + _e103));
    middle = _e105;
    let _e107 = coord_1;
    let _e109 = mip;
    let _e111 = glow(_e107, (6.25f + _e109));
    far = _e111;
    let _e115 = close;
    let _e124 = middle;
    let _e132 = far;
    bloom = (((max(vec3(0f), (_e115 - vec3(0.115f))) * 0.39f) + (max(vec3(0f), (_e124 - vec3(0.075f))) * 0.36f)) + (_e132 * 0.22f));
    let _e141 = time;
    entry = (1f - smoothstep(-0.7f, 3.8f, _e141));
    let _e151 = r;
    let _e152 = r;
    let _e169 = p_4;
    let _e175 = p_4;
    beacon = ((vec3<f32>(1f, 0.72f, 0.41f) * (0.021f / (0.016f + ((_e151 * _e152) * 8f)))) + (vec3<f32>(0.107099995f, 0.1428f, 0.19739999f) * exp(((-(abs(_e169.y)) * 165f) - (abs(_e175.x) * 2.8f)))));
    let _e185 = c;
    let _e186 = bloom;
    let _e189 = beacon;
    let _e190 = entry;
    let _e192 = gentle;
    c = (_e185 + ((_e186 * 1.15f) + (_e189 * (_e190 * (1f - (_e192 * 0.65f))))));
    let _e202 = c;
    c = max(vec3(0f), ((_e202 - vec3(0.017f)) * vec3<f32>(1.1f, 1.08f, 1.07f)));
    let _e212 = c;
    let _e217 = r2_;
    c = (_e212 * (1f - (0.32f * smoothstep(0.17f, 1.94f, _e217))));
    let _e222 = c;
    c = (_e222 + vec3<f32>(0.004f, 0.006f, 0.009f));
    let _e228 = c;
    let _e230 = pv_fragCoord;
    let _e235 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, (_e230.xy / vec2(256f)));
    c = (_e228 + vec3((0.013f * (_e235.x - 0.5f))));
    let _e245 = c;
    let _e248 = c;
    c = (vec3(1f) - exp(((-1.22f * _e245) * (vec3(1f) + (_e248 * 0.46f)))));
    let _e259 = progress;
    let _e261 = r;
    alpha = smoothstep(0f, 0.76f, (_e259 - (0.21f * clamp((_e261 * 1.3f), 0f, 1f))));
    let _e271 = c;
    let _e272 = alpha;
    pv_fragColor = vec4<f32>(_e271.x, _e271.y, _e271.z, _e272);
    return;
}

fn main_1() {
    let _e26 = pv_uniforms;
    frame = _e26.pv_frame;
    let _e28 = pv_uniforms;
    lens = _e28.pv_lens;
    let _e30 = pv_uniforms;
    time = _e30.pv_time;
    let _e32 = pv_uniforms;
    progress = _e32.pv_progress;
    let _e34 = pv_uniforms;
    gentle = _e34.pv_gentle;
    let _e36 = pv_uniforms;
    gpuViewportSize = _e36.pv_gpuViewportSize;
    let _e39 = gl_FragCoord_1;
    let _e41 = gpuViewportSize;
    let _e43 = gl_FragCoord_1;
    let _e46 = gl_FragCoord_1;
    let _e47 = _e46.zw;
    pv_fragCoord = vec4<f32>(_e39.x, (_e41.y - _e43.y), _e47.x, _e47.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    coord_1 = coord;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e44 = pv_fragColor;
    return FragmentOutput(_e44);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`frame`,type:`vec2`,count:1,array:!1,offset:0,stride:8,columns:1,rows:2,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:8,stride:8,columns:1,rows:2,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`progress`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`gentle`,type:`float`,count:1,array:!1,offset:24,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:48,textures:[{name:`picture`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`noiseTable`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};