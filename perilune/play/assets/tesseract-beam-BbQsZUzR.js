var e={label:`tesseract-beam`,vertex:`struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_frame: vec2<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_time: f32,
}

struct VertexOutput {
    @location(0) world: vec3<f32>,
    @location(1) norm: vec3<f32>,
    @location(2) tile: vec2<f32>,
    @location(3) data: vec4<f32>,
    @location(4) atten: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> lens: vec2<f32>;
var<private> frame: vec2<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> world: vec3<f32>;
var<private> norm: vec3<f32>;
var<private> tile: vec2<f32>;
var<private> data: vec4<f32>;
var<private> atten: f32;
var<private> aStart_1: vec3<f32>;
var<private> aEnd_1: vec3<f32>;
var<private> aType_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var a: vec3<f32>;
    var b: vec3<f32>;
    var axis: vec3<f32>;
    var axisB: vec3<f32>;
    var axisC: vec3<f32>;
    var q: f32;
    var p: vec3<f32>;
    var size: f32;
    var pixel: f32;
    var w: f32;
    var local: f32;

    let _e28 = aStart_1;
    a = _e28;
    let _e30 = aEnd_1;
    b = _e30;
    let _e32 = b;
    let _e33 = a;
    axis = normalize(((_e32 - _e33) + vec3(0.0000001f)));
    let _e40 = axis;
    let _e42 = axis;
    let _e44 = axis;
    axisB = vec3<f32>(_e40.z, _e42.x, _e44.y);
    let _e48 = axis;
    let _e49 = axisB;
    axisC = cross(_e48, _e49);
    let _e52 = position_1;
    q = (_e52.x + 0.5f);
    let _e57 = a;
    let _e58 = b;
    let _e59 = q;
    p = mix(_e57, _e58, vec3(_e59));
    let _e63 = aType_1;
    size = _e63.x;
    let _e66 = eye;
    let _e67 = p;
    let _e70 = lens;
    let _e75 = frame;
    pixel = (((length((_e66 - _e67)) * _e70.y) * 2f) / _e75.y);
    let _e80 = pixel;
    pixel = min(0.027f, (_e80 * 0.57f));
    let _e84 = size;
    let _e85 = pixel;
    w = max(_e84, (_e85 * 0.81f));
    let _e91 = size;
    let _e93 = pixel;
    atten = ((min(1f, (_e91 / max(0.0001f, _e93))) * 0.96f) + 0.04f);
    let _e101 = p;
    let _e102 = axisB;
    let _e103 = position_1;
    let _e106 = axisC;
    let _e107 = position_1;
    let _e111 = w;
    world = (_e101 + (((_e102 * _e103.y) + (_e106 * _e107.z)) * _e111));
    let _e114 = axis;
    let _e115 = normal_1;
    let _e118 = axisB;
    let _e119 = normal_1;
    let _e123 = axisC;
    let _e124 = normal_1;
    norm = (((_e114 * _e115.x) + (_e118 * _e119.y)) + (_e123 * _e124.z));
    let _e128 = q;
    let _e129 = a;
    let _e130 = b;
    let _e134 = normal_1;
    if (abs(_e134.y) > 0.5f) {
        let _e139 = position_1;
        local = _e139.z;
    } else {
        let _e141 = position_1;
        local = _e141.y;
    }
    let _e144 = local;
    tile = vec2<f32>((_e128 * length((_e129 - _e130))), _e144);
    let _e146 = aType_1;
    data = _e146;
    let _e148 = projectionMatrix;
    let _e149 = viewMatrix;
    let _e151 = world;
    gl_Position = ((_e148 * _e149) * vec4<f32>(_e151.x, _e151.y, _e151.z, 1f));
    return;
}

fn main_1() {
    let _e29 = pv_uniforms;
    eye = _e29.pv_eye;
    let _e31 = pv_uniforms;
    lens = _e31.pv_lens;
    let _e33 = pv_uniforms;
    frame = _e33.pv_frame;
    let _e35 = pv_uniforms;
    projectionMatrix = _e35.pv_projectionMatrix;
    let _e37 = pv_uniforms;
    viewMatrix = _e37.pv_viewMatrix;
    pv_main();
    let _e40 = gl_Position;
    let _e42 = gl_Position;
    gl_Position.z = ((_e40.z + _e42.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) aStart: vec3<f32>, @location(1) aEnd: vec3<f32>, @location(2) aType: vec4<f32>, @location(3) position: vec3<f32>, @location(4) normal: vec3<f32>) -> VertexOutput {
    aStart_1 = aStart;
    aEnd_1 = aEnd;
    aType_1 = aType;
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e54 = world;
    let _e56 = norm;
    let _e58 = tile;
    let _e60 = data;
    let _e62 = atten;
    let _e64 = gl_Position;
    return VertexOutput(_e54, _e56, _e58, _e60, _e62, _e64);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_frame: vec2<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_time: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> time: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> world_1: vec3<f32>;
var<private> norm_1: vec3<f32>;
var<private> tile_1: vec2<f32>;
var<private> data_1: vec4<f32>;
var<private> atten_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn hash(n: f32) -> f32 {
    var n_1: f32;

    n_1 = n;
    let _e23 = n_1;
    return fract((sin((_e23 * 1.8732f)) * 328.613f));
}

fn fine(x: f32) -> f32 {
    var x_1: f32;
    var f: f32;
    var px: f32;

    x_1 = x;
    let _e23 = x_1;
    f = abs((fract(_e23) - 0.5f));
    let _e29 = x_1;
    let _e30 = fwidth(_e29);
    px = _e30;
    let _e36 = px;
    let _e39 = f;
    let _e45 = px;
    return ((1f - smoothstep(0.06f, min(0.49f, (0.13f + _e36)), _e39)) * (1f - smoothstep(0.1f, 0.55f, _e45)));
}

fn pv_main() {
    var d: f32;
    var dir: vec3<f32>;
    var n_2: vec3<f32>;
    var across: f32;
    var a: f32;
    var w: f32;
    var id: f32;
    var line: f32;
    var sweep: f32;
    var phase: f32;
    var ray: f32;
    var glow: f32;
    var brass: vec3<f32> = vec3<f32>(1f, 0.51f, 0.19f);
    var silver: vec3<f32> = vec3<f32>(0.29f, 0.64f, 0.98f);
    var light: vec3<f32>;
    var ridge: f32;
    var wire: f32;
    var lip: f32;
    var segment: f32;
    var band: f32;
    var tooth: f32;
    var ref_: vec3<f32>;
    var edge: f32;
    var falloff: f32;
    var facing: f32;
    var glint: f32;
    var body: vec3<f32>;
    var stripe: f32;
    var lamp: f32;
    var energy: f32;
    var fog: f32;
    var direct: f32;
    var crest: f32;
    var wireBody: f32;
    var col: vec3<f32>;
    var hot: f32;
    var fiber: vec3<f32>;
    var off: f32;
    var behind: f32;
    var power: f32;
    var mist: vec3<f32>;

    let _e21 = eye;
    let _e22 = world_1;
    d = distance(_e21, _e22);
    let _e25 = world_1;
    let _e26 = eye;
    let _e28 = d;
    dir = ((_e25 - _e26) / vec3(max(_e28, 0.0001f)));
    let _e34 = norm_1;
    n_2 = normalize(_e34);
    let _e37 = tile_1;
    across = _e37.y;
    let _e40 = across;
    a = abs(_e40);
    let _e43 = data_1;
    w = _e43.x;
    let _e46 = data_1;
    id = _e46.w;
    let _e49 = tile_1;
    let _e51 = w;
    line = (_e49.x / max(_e51, 0.058f));
    let _e56 = world_1;
    sweep = dot(_e56, vec3<f32>(0.291f, 0.163f, 0.372f));
    let _e64 = id;
    let _e66 = world_1;
    phase = ((3.12f * _e64) + dot(_e66, vec3<f32>(0.209f, 0.066f, 0.132f)));
    let _e75 = phase;
    let _e76 = time;
    ray = pow(max(0f, cos((_e75 - (_e76 * 0.33f)))), 18f);
    let _e87 = sweep;
    let _e90 = time;
    let _e94 = id;
    glow = (0.5f + (0.5f * cos((((_e87 * 2f) + (_e90 * 0.35f)) + (_e94 * 8f)))));
    let _e112 = brass;
    let _e113 = silver;
    let _e114 = data_1;
    light = mix(_e112, _e113, vec3(_e114.y));
    let _e121 = a;
    ridge = smoothstep(0.35f, 0.47f, _e121);
    let _e124 = across;
    let _e129 = fine(((_e124 * 17f) + 3.9f));
    wire = _e129;
    let _e131 = across;
    let _e136 = fine(((_e131 * 6.7f) + 0.05f));
    lip = _e136;
    let _e138 = line;
    let _e141 = id;
    segment = ((_e138 * 0.185f) + _e141);
    let _e144 = segment;
    let _e145 = fine(_e144);
    band = _e145;
    let _e149 = segment;
    let _e151 = id;
    let _e153 = hash((floor(_e149) + _e151));
    tooth = (0.67f + (0.33f * _e153));
    let _e157 = dir;
    let _e158 = n_2;
    ref_ = reflect(_e157, _e158);
    let _e162 = dir;
    let _e163 = n_2;
    edge = pow((1f - clamp(abs(dot(_e162, _e163)), 0f, 1f)), 3f);
    let _e175 = d;
    falloff = smoothstep(0.08f, 1.3f, _e175);
    let _e180 = n_2;
    facing = (0.17f + (0.83f * abs(dot(_e180, vec3<f32>(0.58492756f, 0.7896522f, -0.18522707f)))));
    let _e197 = ref_;
    glint = pow(max(0f, dot(_e197, vec3<f32>(0.68128335f, 0.42823526f, -0.5936898f))), 10f);
    let _e218 = light;
    let _e221 = facing;
    let _e223 = tooth;
    body = (((vec3<f32>(0.05f, 0.056f, 0.072f) + (0.17f * _e218)) * _e221) * _e223);
    let _e226 = body;
    let _e227 = light;
    let _e228 = edge;
    let _e231 = glint;
    let _e236 = wire;
    let _e239 = lip;
    let _e242 = glow;
    body = (_e226 + (_e227 * (((_e228 * 0.12f) + (_e231 * 0.65f)) + (((0.12f * _e236) + (0.16f * _e239)) * _e242))));
    let _e249 = a;
    let _e251 = ridge;
    stripe = (smoothstep(0.13f, 0.41f, _e249) * _e251);
    let _e254 = stripe;
    let _e256 = wire;
    let _e263 = across;
    let _e264 = fwidth(_e263);
    let _e267 = a;
    lamp = max((_e254 + (0.3f * _e256)), (1f - smoothstep(0.015f, (0.07f + min(0.1f, _e264)), _e267)));
    let _e272 = data_1;
    let _e274 = atten_1;
    energy = (_e272.z * _e274);
    let _e277 = d;
    fog = exp((-(_e277) * 0.027f));
    let _e283 = world_1;
    direct = exp((-(distance(_e283, vec3<f32>(0f, 0.5f, 0f))) * 0.067f));
    let _e296 = glow;
    crest = (smoothstep(0.57f, 0.98f, _e296) * 0.38f);
    let _e304 = w;
    wireBody = (1f - smoothstep(0.021f, 0.116f, _e304));
    let _e308 = body;
    let _e312 = glow;
    let _e316 = ray;
    let _e323 = band;
    col = ((_e308 * (0.18f + (0.82f * ((0.18f + (_e312 * 0.52f)) + _e316)))) * (1f - (0.44f * _e323)));
    let _e328 = col;
    let _e329 = light;
    let _e331 = glow;
    let _e335 = ray;
    let _e340 = energy;
    let _e342 = lamp;
    let _e346 = lip;
    let _e350 = wireBody;
    col = (_e328 + (((_e329 * ((0.21f + (_e331 * 0.28f)) + (_e335 * 0.8f))) * _e340) * mix(((_e342 * 0.68f) + (0.21f * _e346)), 1f, _e350)));
    let _e354 = col;
    let _e359 = energy;
    let _e362 = ray;
    let _e363 = crest;
    let _e367 = ridge;
    let _e369 = wireBody;
    col = (_e354 + (((vec3<f32>(0.92f, 0.74f, 0.57f) * _e359) * (0.04f + (_e362 * _e363))) * mix(_e367, 0.9f, _e369)));
    let _e375 = sweep;
    let _e378 = id;
    let _e382 = time;
    hot = pow((0.5f + (0.5f * cos((((_e375 * 0.56f) + (_e378 * 8f)) + (_e382 * 0.22f))))), 4f);
    let _e392 = light;
    let _e399 = ray;
    fiber = mix(_e392, vec3<f32>(1f, 0.96f, 0.89f), vec3((0.17f + (0.34f * _e399))));
    let _e405 = col;
    let _e406 = fiber;
    let _e407 = energy;
    let _e411 = ray;
    let _e414 = hot;
    let _e419 = wireBody;
    let _e420 = lamp;
    let _e427 = crest;
    col = (_e405 + ((((_e406 * _e407) * ((0.32f + (0.41f * _e411)) + (_e414 * 0.85f))) * (_e419 + (_e420 * 0.77f))) * (0.51f + (0.84f * _e427))));
    let _e432 = col;
    let _e434 = direct;
    col = (_e432 * (0.94f + (_e434 * 0.55f)));
    let _e439 = eye;
    let _e440 = dir;
    off = length(cross(_e439, _e440));
    let _e446 = d;
    let _e447 = eye;
    behind = smoothstep(1f, 6f, (_e446 - length(_e447)));
    let _e452 = col;
    let _e455 = behind;
    let _e460 = off;
    col = (_e452 * (1f - ((0.71f * _e455) * (1f - smoothstep(1.7f, 4.7f, _e460)))));
    let _e466 = dir;
    let _e469 = dir;
    let _e473 = dir;
    power = pow(max(max(abs(_e466.x), abs(_e469.y)), abs(_e473.z)), 15f);
    let _e484 = power;
    let _e496 = dir;
    mist = ((vec3<f32>(0.016f, 0.029f, 0.046f) + (_e484 * vec3<f32>(0.143f, 0.086f, 0.05f))) + (vec3<f32>(0.155f, 0.077f, 0.05f) * pow(max(0f, dot(_e496, vec3<f32>(0.7887273f, 0.32477006f, -0.52195185f))), 9f)));
    let _e514 = mist;
    let _e515 = col;
    let _e518 = fog;
    let _e525 = falloff;
    col = (mix(_e514, _e515, vec3((0.13f + (0.87f * _e518)))) * (0.13f + (0.87f * _e525)));
    let _e529 = col;
    pv_fragColor = vec4<f32>(_e529.x, _e529.y, _e529.z, 1f);
    return;
}

fn main_1() {
    let _e21 = pv_uniforms;
    eye = _e21.pv_eye;
    let _e23 = pv_uniforms;
    time = _e23.pv_time;
    pv_main();
    return;
}

@fragment
fn main(@location(0) world: vec3<f32>, @location(1) norm: vec3<f32>, @location(2) tile: vec2<f32>, @location(3) data: vec4<f32>, @location(4) atten: f32) -> FragmentOutput {
    world_1 = world;
    norm_1 = norm;
    tile_1 = tile;
    data_1 = data;
    atten_1 = atten;
    main_1();
    let _e40 = pv_fragColor;
    return FragmentOutput(_e40);
}
`,attributes:[{name:`aStart`,type:`vec3`,size:3,location:0,columns:1},{name:`aEnd`,type:`vec3`,size:3,location:1,columns:1},{name:`aType`,type:`vec4`,size:4,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1},{name:`normal`,type:`vec3`,size:3,location:4,columns:1}],uniforms:[{name:`eye`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:16,stride:8,columns:1,rows:2,kind:`float`},{name:`frame`,type:`vec2`,count:1,array:!1,offset:24,stride:8,columns:1,rows:2,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:32,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:160,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:176,textures:[],points:!1};export{e as default};