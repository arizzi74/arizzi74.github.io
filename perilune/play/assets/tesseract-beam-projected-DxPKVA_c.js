var e={label:`tesseract-beam-projected`,vertex:`struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_frame: vec2<f32>,
    pv_points4_: array<vec4<f32>, 16>,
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
var<private> points4_: array<vec3<f32>, 16>;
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
var<private> corners_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var a: vec3<f32>;
    var b: vec3<f32>;
    var n0_: vec3<f32>;
    var n1_: vec3<f32>;
    var along: vec3<f32>;
    var adjacent: vec3<f32>;
    var opposite: vec3<f32>;
    var perp: vec3<f32>;
    var axis: vec3<f32>;
    var axisB: vec3<f32>;
    var axisC: vec3<f32>;
    var q: f32;
    var p: vec3<f32>;
    var size: f32;
    var pixel: f32;
    var w: f32;
    var local: f32;

    let _e32 = aStart_1;
    a = _e32;
    let _e34 = aEnd_1;
    b = _e34;
    let _e36 = corners_1;
    let _e40 = points4_[i32(_e36.x)];
    n0_ = _e40;
    let _e42 = corners_1;
    let _e46 = points4_[i32(_e42.y)];
    n1_ = _e46;
    let _e48 = n1_;
    let _e49 = n0_;
    along = normalize(((_e48 - _e49) + vec3(0.0000001f)));
    let _e56 = corners_1;
    let _e60 = points4_[i32(_e56.z)];
    adjacent = _e60;
    let _e62 = corners_1;
    let _e66 = points4_[i32(_e62.w)];
    opposite = _e66;
    let _e68 = along;
    let _e69 = adjacent;
    let _e70 = n0_;
    perp = normalize((cross(_e68, (_e69 - _e70)) + vec3(0.0000001f)));
    let _e78 = n0_;
    let _e79 = adjacent;
    let _e80 = aStart_1;
    let _e84 = n1_;
    let _e85 = opposite;
    let _e86 = aStart_1;
    let _e90 = aStart_1;
    let _e94 = aStart_1;
    let _e96 = perp;
    a = (mix(mix(_e78, _e79, vec3(_e80.x)), mix(_e84, _e85, vec3(_e86.x)), vec3(_e90.y)) + (_e94.z * _e96));
    let _e99 = n0_;
    let _e100 = adjacent;
    let _e101 = aEnd_1;
    let _e105 = n1_;
    let _e106 = opposite;
    let _e107 = aEnd_1;
    let _e111 = aEnd_1;
    let _e115 = aEnd_1;
    let _e117 = perp;
    b = (mix(mix(_e99, _e100, vec3(_e101.x)), mix(_e105, _e106, vec3(_e107.x)), vec3(_e111.y)) + (_e115.z * _e117));
    let _e120 = b;
    let _e121 = a;
    axis = normalize(((_e120 - _e121) + vec3(0.0000001f)));
    let _e128 = perp;
    axisB = _e128;
    let _e130 = axis;
    let _e131 = axisB;
    axisC = cross(_e130, _e131);
    let _e134 = position_1;
    q = (_e134.x + 0.5f);
    let _e139 = a;
    let _e140 = b;
    let _e141 = q;
    p = mix(_e139, _e140, vec3(_e141));
    let _e145 = aType_1;
    size = _e145.x;
    let _e148 = eye;
    let _e149 = p;
    let _e152 = lens;
    let _e157 = frame;
    pixel = (((length((_e148 - _e149)) * _e152.y) * 2f) / _e157.y);
    let _e161 = size;
    let _e162 = pixel;
    w = max(_e161, (_e162 * 0.81f));
    let _e168 = size;
    let _e170 = pixel;
    atten = ((min(1f, (_e168 / max(0.0001f, _e170))) * 0.96f) + 0.04f);
    let _e178 = p;
    let _e179 = axisB;
    let _e180 = position_1;
    let _e183 = axisC;
    let _e184 = position_1;
    let _e188 = w;
    world = (_e178 + (((_e179 * _e180.y) + (_e183 * _e184.z)) * _e188));
    let _e191 = axis;
    let _e192 = normal_1;
    let _e195 = axisB;
    let _e196 = normal_1;
    let _e200 = axisC;
    let _e201 = normal_1;
    norm = (((_e191 * _e192.x) + (_e195 * _e196.y)) + (_e200 * _e201.z));
    let _e205 = q;
    let _e206 = a;
    let _e207 = b;
    let _e211 = normal_1;
    if (abs(_e211.y) > 0.5f) {
        let _e216 = position_1;
        local = _e216.z;
    } else {
        let _e218 = position_1;
        local = _e218.y;
    }
    let _e221 = local;
    tile = vec2<f32>((_e205 * length((_e206 - _e207))), _e221);
    let _e223 = aType_1;
    data = _e223;
    let _e225 = projectionMatrix;
    let _e226 = viewMatrix;
    let _e228 = world;
    gl_Position = ((_e225 * _e226) * vec4<f32>(_e228.x, _e228.y, _e228.z, 1f));
    return;
}

fn main_1() {
    let _e33 = pv_uniforms;
    eye = _e33.pv_eye;
    let _e35 = pv_uniforms;
    lens = _e35.pv_lens;
    let _e37 = pv_uniforms;
    frame = _e37.pv_frame;
    let _e44 = pv_uniforms.pv_points4_[0];
    points4_[0i] = _e44.xyz;
    let _e51 = pv_uniforms.pv_points4_[1];
    points4_[1i] = _e51.xyz;
    let _e58 = pv_uniforms.pv_points4_[2];
    points4_[2i] = _e58.xyz;
    let _e65 = pv_uniforms.pv_points4_[3];
    points4_[3i] = _e65.xyz;
    let _e72 = pv_uniforms.pv_points4_[4];
    points4_[4i] = _e72.xyz;
    let _e79 = pv_uniforms.pv_points4_[5];
    points4_[5i] = _e79.xyz;
    let _e86 = pv_uniforms.pv_points4_[6];
    points4_[6i] = _e86.xyz;
    let _e93 = pv_uniforms.pv_points4_[7];
    points4_[7i] = _e93.xyz;
    let _e100 = pv_uniforms.pv_points4_[8];
    points4_[8i] = _e100.xyz;
    let _e107 = pv_uniforms.pv_points4_[9];
    points4_[9i] = _e107.xyz;
    let _e114 = pv_uniforms.pv_points4_[10];
    points4_[10i] = _e114.xyz;
    let _e121 = pv_uniforms.pv_points4_[11];
    points4_[11i] = _e121.xyz;
    let _e128 = pv_uniforms.pv_points4_[12];
    points4_[12i] = _e128.xyz;
    let _e135 = pv_uniforms.pv_points4_[13];
    points4_[13i] = _e135.xyz;
    let _e142 = pv_uniforms.pv_points4_[14];
    points4_[14i] = _e142.xyz;
    let _e149 = pv_uniforms.pv_points4_[15];
    points4_[15i] = _e149.xyz;
    let _e151 = pv_uniforms;
    projectionMatrix = _e151.pv_projectionMatrix;
    let _e153 = pv_uniforms;
    viewMatrix = _e153.pv_viewMatrix;
    pv_main();
    let _e156 = gl_Position;
    let _e158 = gl_Position;
    gl_Position.z = ((_e156.z + _e158.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) aStart: vec3<f32>, @location(1) aEnd: vec3<f32>, @location(2) aType: vec4<f32>, @location(3) corners: vec4<f32>, @location(4) position: vec3<f32>, @location(5) normal: vec3<f32>) -> VertexOutput {
    aStart_1 = aStart;
    aEnd_1 = aEnd;
    aType_1 = aType;
    corners_1 = corners;
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e62 = world;
    let _e64 = norm;
    let _e66 = tile;
    let _e68 = data;
    let _e70 = atten;
    let _e72 = gl_Position;
    return VertexOutput(_e62, _e64, _e66, _e68, _e70, _e72);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_frame: vec2<f32>,
    pv_points4_: array<vec4<f32>, 16>,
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
    let _e25 = n_1;
    return fract((sin((_e25 * 1.8732f)) * 328.613f));
}

fn fine(x: f32) -> f32 {
    var x_1: f32;
    var f: f32;
    var px: f32;

    x_1 = x;
    let _e25 = x_1;
    f = abs((fract(_e25) - 0.5f));
    let _e31 = x_1;
    let _e32 = fwidth(_e31);
    px = _e32;
    let _e38 = px;
    let _e41 = f;
    let _e47 = px;
    return ((1f - smoothstep(0.06f, min(0.49f, (0.13f + _e38)), _e41)) * (1f - smoothstep(0.1f, 0.55f, _e47)));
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
    var hot: f32;
    var sheen: f32;
    var glowTint: vec3<f32>;
    var spark: f32;
    var baseGlow: f32;
    var col: vec3<f32>;

    let _e23 = eye;
    let _e24 = world_1;
    d = distance(_e23, _e24);
    let _e27 = world_1;
    let _e28 = eye;
    let _e30 = d;
    dir = ((_e27 - _e28) / vec3(max(_e30, 0.0001f)));
    let _e36 = norm_1;
    n_2 = normalize(_e36);
    let _e39 = tile_1;
    across = _e39.y;
    let _e42 = across;
    a = abs(_e42);
    let _e45 = data_1;
    w = _e45.x;
    let _e48 = data_1;
    id = _e48.w;
    let _e51 = tile_1;
    let _e53 = w;
    line = (_e51.x / max(_e53, 0.058f));
    let _e58 = world_1;
    sweep = dot(_e58, vec3<f32>(0.291f, 0.163f, 0.372f));
    let _e66 = id;
    let _e68 = world_1;
    phase = ((3.12f * _e66) + dot(_e68, vec3<f32>(0.209f, 0.066f, 0.132f)));
    let _e77 = phase;
    let _e78 = time;
    ray = pow(max(0f, cos((_e77 - (_e78 * 0.33f)))), 18f);
    let _e89 = sweep;
    let _e92 = time;
    let _e96 = id;
    glow = (0.5f + (0.5f * cos((((_e89 * 2f) + (_e92 * 0.35f)) + (_e96 * 8f)))));
    let _e114 = brass;
    let _e115 = silver;
    let _e116 = data_1;
    light = mix(_e114, _e115, vec3(_e116.y));
    let _e123 = a;
    ridge = smoothstep(0.35f, 0.47f, _e123);
    let _e126 = across;
    let _e131 = fine(((_e126 * 17f) + 3.9f));
    wire = _e131;
    let _e133 = across;
    let _e138 = fine(((_e133 * 6.7f) + 0.05f));
    lip = _e138;
    let _e140 = line;
    let _e143 = id;
    segment = ((_e140 * 0.185f) + _e143);
    let _e146 = segment;
    let _e147 = fine(_e146);
    band = _e147;
    let _e151 = segment;
    let _e153 = id;
    let _e155 = hash((floor(_e151) + _e153));
    tooth = (0.67f + (0.33f * _e155));
    let _e159 = dir;
    let _e160 = n_2;
    ref_ = reflect(_e159, _e160);
    let _e164 = dir;
    let _e165 = n_2;
    edge = pow((1f - clamp(abs(dot(_e164, _e165)), 0f, 1f)), 3f);
    let _e177 = d;
    falloff = smoothstep(0.08f, 1.3f, _e177);
    let _e182 = n_2;
    facing = (0.17f + (0.83f * abs(dot(_e182, vec3<f32>(0.58492756f, 0.7896522f, -0.18522707f)))));
    let _e199 = ref_;
    glint = pow(max(0f, dot(_e199, vec3<f32>(0.68128335f, 0.42823526f, -0.5936898f))), 10f);
    let _e220 = light;
    let _e223 = facing;
    let _e225 = tooth;
    body = (((vec3<f32>(0.05f, 0.056f, 0.072f) + (0.17f * _e220)) * _e223) * _e225);
    let _e228 = body;
    let _e229 = light;
    let _e230 = edge;
    let _e233 = glint;
    let _e238 = wire;
    let _e241 = lip;
    let _e244 = glow;
    body = (_e228 + (_e229 * (((_e230 * 0.12f) + (_e233 * 0.65f)) + (((0.12f * _e238) + (0.16f * _e241)) * _e244))));
    let _e251 = a;
    let _e253 = ridge;
    stripe = (smoothstep(0.13f, 0.41f, _e251) * _e253);
    let _e256 = stripe;
    let _e258 = wire;
    let _e265 = across;
    let _e266 = fwidth(_e265);
    let _e269 = a;
    lamp = max((_e256 + (0.3f * _e258)), (1f - smoothstep(0.015f, (0.07f + min(0.1f, _e266)), _e269)));
    let _e274 = data_1;
    let _e276 = atten_1;
    energy = (_e274.z * _e276);
    let _e281 = glow;
    let _e285 = ray;
    hot = ((0.56f + (0.27f * _e281)) + (0.44f * _e285));
    let _e292 = w;
    sheen = (1f - smoothstep(0.009f, 0.058f, _e292));
    let _e296 = light;
    let _e303 = ray;
    glowTint = mix(_e296, vec3<f32>(1f, 0.98f, 0.89f), vec3((0.16f + (0.31f * _e303))));
    let _e311 = id;
    let _e313 = tile_1;
    let _e318 = time;
    spark = pow(max(0f, cos((((16f * _e311) + (_e313.x * 1.7f)) - (_e318 * 1.52f)))), 16f);
    let _e328 = lamp;
    let _e331 = ridge;
    let _e337 = sheen;
    baseGlow = mix((((0.37f * _e328) + (0.12f * _e331)) + 0.06f), 0.84f, _e337);
    let _e340 = body;
    let _e342 = sheen;
    let _e346 = band;
    col = ((_e340 * (1f - _e342)) * (0.92f - (_e346 * 0.37f)));
    let _e352 = col;
    let _e353 = energy;
    let _e354 = baseGlow;
    let _e356 = hot;
    let _e360 = band;
    let _e364 = glowTint;
    col = (_e352 + ((_e353 * ((_e354 * (0.81f + _e356)) + (0.17f * _e360))) * _e364));
    let _e367 = col;
    let _e368 = energy;
    let _e371 = lamp;
    let _e376 = ray;
    let _e379 = spark;
    col = (_e367 + (((_e368 * (0.17f + (0.65f * _e371))) * ((0.8f * _e376) + (0.67f * _e379))) * vec3<f32>(1f, 0.86f, 0.68f)));
    let _e389 = col;
    let _e390 = light;
    let _e391 = data_1;
    col = (_e389 + ((_e390 * _e391.z) * 0.08f));
    let _e397 = col;
    let _e400 = d;
    col = (_e397 * smoothstep(0f, 1f, _e400));
    let _e403 = col;
    pv_fragColor = vec4<f32>(_e403.x, _e403.y, _e403.z, 1f);
    return;
}

fn main_1() {
    let _e23 = pv_uniforms;
    eye = _e23.pv_eye;
    let _e25 = pv_uniforms;
    time = _e25.pv_time;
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
    let _e42 = pv_fragColor;
    return FragmentOutput(_e42);
}
`,attributes:[{name:`aStart`,type:`vec3`,size:3,location:0,columns:1},{name:`aEnd`,type:`vec3`,size:3,location:1,columns:1},{name:`aType`,type:`vec4`,size:4,location:2,columns:1},{name:`corners`,type:`vec4`,size:4,location:3,columns:1},{name:`position`,type:`vec3`,size:3,location:4,columns:1},{name:`normal`,type:`vec3`,size:3,location:5,columns:1}],uniforms:[{name:`eye`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:16,stride:8,columns:1,rows:2,kind:`float`},{name:`frame`,type:`vec2`,count:1,array:!1,offset:24,stride:8,columns:1,rows:2,kind:`float`},{name:`points4`,type:`vec3`,count:16,array:!0,offset:32,stride:16,columns:1,rows:3,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:288,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:352,stride:64,columns:4,rows:4,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:416,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:432,textures:[],points:!1};export{e as default};