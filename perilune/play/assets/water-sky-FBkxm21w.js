var e={label:`water-sky`,vertex:`struct PeriluneUniforms {
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_columnKind: f32,
    pv_timer: f32,
    pv_extinction: f32,
    pv_daylight: f32,
    pv_cloud: f32,
    pv_medium: vec3<f32>,
    pv_beam: vec3<f32>,
    pv_source: vec3<f32>,
    pv_keyLight: vec3<f32>,
    pv_survey: u32,
    pv_gates: array<vec4<f32>, 3>,
    pv_crossAxis: vec3<f32>,
    pv_relay: vec3<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct VertexOutput {
    @location(0) vRay: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vRay: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e37 = position_1;
    vRay = _e37;
    let _e39 = projectionMatrix;
    let _e40 = viewMatrix;
    let _e50 = position_1;
    let _e51 = (mat3x3<f32>(_e40[0].xyz, _e40[1].xyz, _e40[2].xyz) * _e50);
    gl_Position = (_e39 * vec4<f32>(_e51.x, _e51.y, _e51.z, 1f));
    let _e59 = gl_Position;
    gl_Position.z = (_e59.w * 0.99999f);
    return;
}

fn main_1() {
    let _e38 = pv_uniforms;
    projectionMatrix = _e38.pv_projectionMatrix;
    let _e40 = pv_uniforms;
    viewMatrix = _e40.pv_viewMatrix;
    pv_main();
    let _e43 = gl_Position;
    let _e45 = gl_Position;
    gl_Position.z = ((_e43.z + _e45.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e44 = vRay;
    let _e46 = gl_Position;
    return VertexOutput(_e44, _e46);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_columnKind: f32,
    pv_timer: f32,
    pv_extinction: f32,
    pv_daylight: f32,
    pv_cloud: f32,
    pv_medium: vec3<f32>,
    pv_beam: vec3<f32>,
    pv_source: vec3<f32>,
    pv_keyLight: vec3<f32>,
    pv_survey: u32,
    pv_gates: array<vec4<f32>, 3>,
    pv_crossAxis: vec3<f32>,
    pv_relay: vec3<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> columnKind: f32;
var<private> timer: f32;
var<private> extinction: f32;
var<private> daylight: f32;
var<private> cloud: f32;
var<private> medium: vec3<f32>;
var<private> beam: vec3<f32>;
var<private> source: vec3<f32>;
var<private> keyLight: vec3<f32>;
var<private> survey: bool;
var<private> gates: array<vec3<f32>, 3>;
var<private> crossAxis: vec3<f32>;
var<private> relay: vec3<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e51 = p_1;
    q = fract((_e51.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e60 = q;
    let _e61 = q;
    let _e62 = q;
    q = (_e60 + vec3(dot(_e61, (_e62.yzx + vec3(33.33f)))));
    let _e70 = q;
    let _e72 = q;
    let _e75 = q;
    return fract(((_e70.x + _e72.y) * _e75.z));
}

fn waterNoise(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var i: vec2<f32>;
    var u: vec2<f32>;

    p_3 = p_2;
    let _e51 = p_3;
    i = floor(_e51);
    let _e54 = p_3;
    u = fract(_e54);
    let _e57 = u;
    let _e58 = u;
    let _e62 = u;
    u = ((_e57 * _e58) * (vec2(3f) - (2f * _e62)));
    let _e67 = i;
    let _e68 = hash(_e67);
    let _e69 = i;
    let _e74 = hash((_e69 + vec2<f32>(1f, 0f)));
    let _e75 = u;
    let _e78 = i;
    let _e83 = hash((_e78 + vec2<f32>(0f, 1f)));
    let _e84 = i;
    let _e88 = hash((_e84 + vec2(1f)));
    let _e89 = u;
    let _e92 = u;
    return mix(mix(_e68, _e74, _e75.x), mix(_e83, _e88, _e89.x), _e92.y);
}

fn turbulence(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.59f, 1.33f), vec2<f32>(-1.33f, 1.59f));
    var q_1: f32;

    p_5 = p_4;
    let _e61 = p_5;
    let _e62 = waterNoise(_e61);
    q_1 = (0.53f * _e62);
    let _e65 = r;
    let _e66 = p_5;
    p_5 = (_e65 * _e66);
    let _e68 = q_1;
    let _e70 = p_5;
    let _e71 = waterNoise(_e70);
    q_1 = (_e68 + (0.29f * _e71));
    let _e74 = r;
    let _e75 = p_5;
    p_5 = (_e74 * _e75);
    let _e77 = q_1;
    let _e79 = p_5;
    let _e80 = waterNoise(_e79);
    return (_e77 + (0.18f * _e80));
}

fn haze(d: f32) -> f32 {
    var d_1: f32;

    d_1 = d;
    let _e51 = d_1;
    let _e53 = d_1;
    let _e55 = extinction;
    let _e57 = extinction;
    return exp((((-(_e51) * _e53) * _e55) * _e57));
}

fn torch(position: vec3<f32>) -> f32 {
    var position_1: vec3<f32>;
    var ray: vec3<f32>;
    var d_2: f32;
    var cone: f32;

    position_1 = position;
    let _e51 = position_1;
    let _e52 = source;
    ray = (_e51 - _e52);
    let _e56 = ray;
    d_2 = max(0.001f, length(_e56));
    let _e62 = ray;
    let _e63 = d_2;
    let _e66 = beam;
    cone = smoothstep(0.72f, 0.963f, dot((_e62 / vec3(_e63)), _e66));
    let _e70 = cone;
    let _e71 = extinction;
    let _e73 = d_2;
    let _e80 = d_2;
    let _e81 = d_2;
    return (((_e70 * exp((-(_e71) * _e73))) * 68f) / (8f + (_e80 * _e81)));
}

fn pv_main() {
    var ray_1: vec3<f32>;
    var methane: bool;
    var sea: vec3<f32>;
    var local: vec3<f32>;
    var sunTint: vec3<f32>;
    var local_1: vec3<f32>;
    var sky: vec3<f32>;
    var h: f32;
    var sdot: f32;
    var glare: f32;
    var plane: vec2<f32>;
    var drift: vec2<f32>;
    var surface: f32;
    var micro: vec2<f32>;
    var chop: f32;
    var rip: f32;
    var norm: f32;
    var glitter: f32;
    var local_2: f32;
    var aperture: f32;
    var shadow: f32;
    var axis: vec3<f32>;
    var crossPlane: vec2<f32>;
    var w: f32;
    var shafts: f32;
    var fine: f32;
    var glow: f32;
    var onward: vec3<f32>;
    var scatter: f32;

    let _e49 = vRay_1;
    ray_1 = normalize(_e49);
    let _e52 = columnKind;
    methane = (_e52 == 1f);
    let _e56 = medium;
    let _e62 = ray_1;
    sea = (_e56 * (0.24f + (1.53f * smoothstep(-0.78f, 0.41f, _e62.y))));
    let _e69 = columnKind;
    if (_e69 < 1.5f) {
        {
            let _e72 = methane;
            if _e72 {
                local = vec3<f32>(1f, 0.51f, 0.19f);
            } else {
                local = vec3<f32>(0.32f, 0.844f, 0.92f);
            }
            let _e82 = local;
            sunTint = _e82;
            let _e84 = methane;
            if _e84 {
                local_1 = vec3<f32>(0.56f, 0.29f, 0.12f);
            } else {
                local_1 = vec3<f32>(0.32f, 0.68f, 0.86f);
            }
            let _e94 = local_1;
            sky = _e94;
            let _e97 = ray_1;
            h = max(0.003f, _e97.y);
            let _e102 = ray_1;
            let _e103 = keyLight;
            sdot = max(0f, dot(_e102, _e103));
            let _e107 = sdot;
            let _e112 = sdot;
            glare = ((pow(_e107, 7f) * 0.28f) + (pow(_e112, 120f) * 0.56f));
            let _e119 = cameraPosition;
            let _e121 = ray_1;
            let _e123 = cameraPosition;
            let _e126 = h;
            plane = (_e119.xz - ((_e121.xz * _e123.y) / vec2(_e126)));
            let _e135 = timer;
            drift = (vec2<f32>(0.45f, -0.17f) * _e135);
            let _e140 = ray_1;
            let _e143 = daylight;
            surface = (smoothstep(0.09f, 0.65f, _e140.y) * _e143);
            let _e146 = surface;
            if (_e146 > 0.001f) {
                {
                    let _e149 = plane;
                    micro = (_e149 * vec2<f32>(0.57f, 1.09f));
                    let _e155 = micro;
                    let _e156 = drift;
                    let _e158 = micro;
                    let _e161 = drift;
                    let _e163 = waterNoise(((_e158 * 0.44f) - _e161));
                    let _e166 = turbulence(((_e155 + _e156) + vec2(_e163)));
                    chop = _e166;
                    let _e168 = micro;
                    let _e173 = drift;
                    let _e177 = waterNoise(((_e168 * vec2<f32>(1.74f, 4.1f)) - (_e173 * 0.88f)));
                    rip = _e177;
                    let _e179 = chop;
                    let _e182 = rip;
                    norm = (((_e179 * 0.78f) + (_e182 * 0.22f)) - 0.5f);
                    let _e191 = norm;
                    let _e194 = glare;
                    glitter = (smoothstep(0.03f, 0.34f, _e191) * (0.31f + (_e194 * 3f)));
                    let _e202 = h;
                    let _e203 = norm;
                    let _e204 = methane;
                    if _e204 {
                        local_2 = 0.055f;
                    } else {
                        local_2 = 0.24f;
                    }
                    let _e208 = local_2;
                    aperture = smoothstep(0.61f, 0.71f, (_e202 + (_e203 * _e208)));
                    let _e215 = aperture;
                    shadow = (0.45f + (0.55f * _e215));
                    let _e219 = sea;
                    let _e220 = surface;
                    let _e221 = sky;
                    let _e225 = aperture;
                    let _e228 = glitter;
                    let _e231 = shadow;
                    let _e234 = cloud;
                    sea = (_e219 + ((((_e220 * _e221) * ((0.17f + (0.24f * _e225)) + _e228)) * _e231) * (1f - (_e234 * 0.36f))));
                    let _e240 = sea;
                    let _e241 = surface;
                    let _e242 = sunTint;
                    let _e244 = glare;
                    let _e247 = norm;
                    sea = (_e240 + (((_e241 * _e242) * _e244) * (0.89f + _e247)));
                }
            }
            let _e251 = ray_1;
            let _e252 = keyLight;
            axis = (_e251 - _e252);
            let _e255 = axis;
            crossPlane = normalize((_e255.xz + vec2(0.0001f)));
            let _e262 = timer;
            w = (_e262 * 0.061f);
            let _e266 = crossPlane;
            let _e269 = w;
            let _e272 = waterNoise(((_e266 * 22f) + vec2(_e269)));
            shafts = _e272;
            let _e274 = crossPlane;
            let _e277 = w;
            let _e282 = waterNoise(((_e274 * 57f) - vec2((_e277 * 0.6f))));
            fine = _e282;
            let _e287 = ray_1;
            let _e288 = keyLight;
            glow = pow(max(0f, (0.61f + (0.39f * dot(_e287, _e288)))), 3f);
            let _e296 = sea;
            let _e297 = sunTint;
            let _e298 = daylight;
            let _e300 = glow;
            let _e303 = shafts;
            let _e306 = fine;
            let _e315 = cloud;
            sea = (_e296 + (((((_e297 * _e298) * _e300) * pow(((0.62f * _e303) + (0.38f * _e306)), 3f)) * 0.126f) * (1f - (_e315 * 0.47f))));
        }
    }
    let _e321 = source;
    let _e322 = beam;
    let _e326 = cameraPosition;
    onward = ((_e321 + (_e322 * 9f)) - _e326);
    let _e330 = ray_1;
    let _e331 = onward;
    scatter = pow(max(0f, dot(_e330, normalize(_e331))), 21f);
    let _e338 = sea;
    let _e343 = scatter;
    let _e347 = daylight;
    sea = (_e338 + ((vec3<f32>(0.072f, 0.139f, 0.161f) * _e343) * (0.53f - (0.36f * _e347))));
    let _e352 = sea;
    let _e355 = max(_e352, vec3(0f));
    pv_fragColor = vec4<f32>(_e355.x, _e355.y, _e355.z, 1f);
    return;
}

fn main_1() {
    let _e49 = pv_uniforms;
    columnKind = _e49.pv_columnKind;
    let _e51 = pv_uniforms;
    timer = _e51.pv_timer;
    let _e53 = pv_uniforms;
    extinction = _e53.pv_extinction;
    let _e55 = pv_uniforms;
    daylight = _e55.pv_daylight;
    let _e57 = pv_uniforms;
    cloud = _e57.pv_cloud;
    let _e59 = pv_uniforms;
    medium = _e59.pv_medium;
    let _e61 = pv_uniforms;
    beam = _e61.pv_beam;
    let _e63 = pv_uniforms;
    source = _e63.pv_source;
    let _e65 = pv_uniforms;
    keyLight = _e65.pv_keyLight;
    let _e67 = pv_uniforms;
    survey = (_e67.pv_survey != 0u);
    let _e76 = pv_uniforms.pv_gates[0];
    gates[0i] = _e76.xyz;
    let _e83 = pv_uniforms.pv_gates[1];
    gates[1i] = _e83.xyz;
    let _e90 = pv_uniforms.pv_gates[2];
    gates[2i] = _e90.xyz;
    let _e92 = pv_uniforms;
    crossAxis = _e92.pv_crossAxis;
    let _e94 = pv_uniforms;
    relay = _e94.pv_relay;
    let _e96 = pv_uniforms;
    cameraPosition = _e96.pv_cameraPosition;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vRay: vec3<f32>) -> FragmentOutput {
    vRay_1 = vRay;
    main_1();
    let _e68 = pv_fragColor;
    return FragmentOutput(_e68);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`columnKind`,type:`float`,count:1,array:!1,offset:128,stride:4,columns:1,rows:1,kind:`float`},{name:`timer`,type:`float`,count:1,array:!1,offset:132,stride:4,columns:1,rows:1,kind:`float`},{name:`extinction`,type:`float`,count:1,array:!1,offset:136,stride:4,columns:1,rows:1,kind:`float`},{name:`daylight`,type:`float`,count:1,array:!1,offset:140,stride:4,columns:1,rows:1,kind:`float`},{name:`cloud`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`medium`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`beam`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`source`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`keyLight`,type:`vec3`,count:1,array:!1,offset:208,stride:12,columns:1,rows:3,kind:`float`},{name:`survey`,type:`bool`,count:1,array:!1,offset:220,stride:4,columns:1,rows:1,kind:`bool`},{name:`gates`,type:`vec3`,count:3,array:!0,offset:224,stride:16,columns:1,rows:3,kind:`float`},{name:`crossAxis`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`relay`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:304,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:320,textures:[],points:!1};export{e as default};