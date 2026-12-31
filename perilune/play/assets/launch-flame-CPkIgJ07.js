var e={label:`launch-flame`,vertex:`struct PeriluneUniforms {
    pv_banks: vec3<f32>,
    pv_clock: f32,
    pv_expansion: f32,
    pv_clearance: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
}

struct VertexOutput {
    @location(0) flow: f32,
    @location(1) brightness: f32,
    @location(2) facing: f32,
    @location(3) streak: f32,
    @location(4) coord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> banks: vec3<f32>;
var<private> clock: f32;
var<private> expansion: f32;
var<private> clearance: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> flow: f32;
var<private> brightness: f32;
var<private> facing: f32;
var<private> streak: f32;
var<private> coord: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> gl_InstanceIndex_1: u32;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var local: f32;
    var local_1: f32;
    var seed: f32;
    var power: f32;
    var n: f32;
    var t: f32;
    var diameter: f32;
    var lengthLimit: f32;
    var lobes: f32;
    var fan: f32;
    var p: vec3<f32>;
    var mv: vec4<f32>;
    var nrm: vec3<f32>;
    var towards: vec3<f32>;
    var axial: f32;

    let _e36 = gl_InstanceIndex_1;
    if (_e36 < 3u) {
        let _e40 = banks;
        local_1 = _e40.x;
    } else {
        let _e42 = gl_InstanceIndex_1;
        if (_e42 < 13u) {
            let _e46 = banks;
            local = _e46.y;
        } else {
            let _e48 = banks;
            local = _e48.z;
        }
        let _e51 = local;
        local_1 = _e51;
    }
    let _e53 = local_1;
    flow = _e53;
    let _e54 = gl_InstanceIndex_1;
    seed = f32(_e54);
    let _e57 = flow;
    power = sqrt(_e57);
    let _e61 = clock;
    let _e63 = seed;
    n = sin(((38f * _e61) - (_e63 * 0.92f)));
    let _e69 = uv_1;
    t = _e69.y;
    let _e74 = instanceMatrix[0];
    diameter = length(_e74.xyz);
    let _e78 = clearance;
    let _e81 = power;
    let _e85 = n;
    let _e92 = expansion;
    let _e95 = diameter;
    lengthLimit = min(_e78, ((((0.14f + (0.86f * _e81)) * (1f + (_e85 * 0.042f))) * mix(12f, 22f, _e92)) * sqrt((_e95 * 1.6f))));
    let _e102 = t;
    let _e106 = clock;
    let _e109 = n;
    lobes = sin((((_e102 * 22f) + (0.03f * _e106)) + (_e109 * 0.107f)));
    let _e116 = t;
    let _e119 = expansion;
    let _e123 = lobes;
    let _e127 = expansion;
    fan = ((1f + (_e116 * mix(0.32f, 4.35f, _e119))) - ((_e123 * 0.101f) * (1f - _e127)));
    let _e132 = position_1;
    p = _e132;
    let _e134 = p;
    let _e136 = p;
    let _e138 = fan;
    let _e141 = power;
    let _e145 = (_e136.xy * (_e138 * (0.86f + (0.14f * _e141))));
    p.x = _e145.x;
    p.y = _e145.y;
    let _e151 = p;
    let _e153 = lengthLimit;
    p.z = (_e151.z * _e153);
    let _e155 = modelViewMatrix;
    let _e156 = instanceMatrix;
    let _e158 = p;
    mv = ((_e155 * _e156) * vec4<f32>(_e158.x, _e158.y, _e158.z, 1f));
    let _e166 = normalMatrix;
    let _e167 = normal_1;
    nrm = normalize((_e166 * _e167));
    let _e171 = mv;
    towards = normalize(_e171.xyz);
    let _e175 = towards;
    let _e176 = normalMatrix;
    axial = dot(_e175, normalize((_e176 * vec3<f32>(0f, 0f, 1f))));
    let _e185 = nrm;
    let _e186 = towards;
    let _e191 = axial;
    let _e192 = axial;
    facing = clamp((abs(dot(_e185, _e186)) / sqrt(max(0.001f, (1f - (_e191 * _e192))))), 0f, 1f);
    let _e201 = power;
    let _e204 = n;
    brightness = (_e201 * (0.945f + (0.055f * _e204)));
    let _e208 = seed;
    let _e211 = clock;
    streak = ((_e208 * 1.37f) - (_e211 * 14f));
    let _e215 = uv_1;
    let _e217 = t;
    coord = vec2<f32>(_e215.x, _e217);
    let _e220 = projectionMatrix;
    let _e221 = mv;
    gl_Position = (_e220 * _e221);
    return;
}

fn main_1() {
    let _e37 = pv_uniforms;
    banks = _e37.pv_banks;
    let _e39 = pv_uniforms;
    clock = _e39.pv_clock;
    let _e41 = pv_uniforms;
    expansion = _e41.pv_expansion;
    let _e43 = pv_uniforms;
    clearance = _e43.pv_clearance;
    let _e45 = pv_uniforms;
    modelViewMatrix = _e45.pv_modelViewMatrix;
    let _e47 = pv_uniforms;
    projectionMatrix = _e47.pv_projectionMatrix;
    let _e49 = pv_uniforms;
    normalMatrix = _e49.pv_normalMatrix;
    let _e51 = pv_instanceMatrix_0_1;
    let _e52 = pv_instanceMatrix_1_1;
    let _e53 = pv_instanceMatrix_2_1;
    let _e54 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e51.x, _e51.y, _e51.z, _e51.w), vec4<f32>(_e52.x, _e52.y, _e52.z, _e52.w), vec4<f32>(_e53.x, _e53.y, _e53.z, _e53.w), vec4<f32>(_e54.x, _e54.y, _e54.z, _e54.w));
    pv_main();
    let _e77 = gl_Position;
    let _e79 = gl_Position;
    gl_Position.z = ((_e77.z + _e79.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>, @location(3) pv_instanceMatrix_0_: vec4<f32>, @location(4) pv_instanceMatrix_1_: vec4<f32>, @location(5) pv_instanceMatrix_2_: vec4<f32>, @location(6) pv_instanceMatrix_3_: vec4<f32>, @builtin(instance_index) gl_InstanceIndex: u32) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    uv_1 = uv;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    gl_InstanceIndex_1 = gl_InstanceIndex;
    main_1();
    let _e72 = flow;
    let _e74 = brightness;
    let _e76 = facing;
    let _e78 = streak;
    let _e80 = coord;
    let _e82 = gl_Position;
    return VertexOutput(_e72, _e74, _e76, _e78, _e80, _e82);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_banks: vec3<f32>,
    pv_clock: f32,
    pv_expansion: f32,
    pv_clearance: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> expansion: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> flow_1: f32;
var<private> brightness_1: f32;
var<private> facing_1: f32;
var<private> streak_1: f32;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var t: f32;
    var cells: f32;
    var filament: f32;
    var core: f32;
    var b: f32;
    var c: vec3<f32>;
    var fall: f32;

    let _e22 = coord_1;
    t = _e22.y;
    let _e25 = t;
    let _e31 = streak_1;
    cells = cos((((_e25 * 21.7f) - 0.81f) + (0.144f * sin(_e31))));
    let _e37 = streak_1;
    let _e38 = coord_1;
    let _e44 = t;
    let _e49 = coord_1;
    let _e53 = t;
    let _e56 = streak_1;
    filament = (sin(((_e37 + (_e38.x * 31.416f)) - (9f * _e44))) * sin((((12.5664f * _e49.x) - (24f * _e53)) + _e56)));
    let _e64 = t;
    core = ((1f - smoothstep(0f, 0.052f, _e64)) * 0.52f);
    let _e72 = cells;
    let _e76 = filament;
    let _e79 = facing_1;
    let _e81 = facing_1;
    let _e83 = core;
    b = (((((0.56f + (0.26f * _e72)) + (0.223f * _e76)) * _e79) * _e81) + _e83);
    let _e94 = expansion;
    c = mix(vec3<f32>(0.78f, 0.44f, 1f), vec3<f32>(0.44f, 0.55f, 1f), vec3(_e94));
    let _e98 = c;
    let _e104 = expansion;
    let _e108 = t;
    c = mix(_e98, vec3<f32>(1f, 0.55f, 0.53f), vec3(((1f - _e104) * smoothstep(0.36f, 1f, _e108))));
    let _e113 = c;
    let _e118 = core;
    c = mix(_e113, vec3<f32>(1f, 0.94f, 0.83f), vec3(_e118));
    let _e123 = t;
    let _e127 = expansion;
    fall = pow(max(0f, (1f - _e123)), (2.88f + (_e127 * 1.25f)));
    let _e133 = c;
    let _e134 = brightness_1;
    let _e135 = core;
    let _e136 = b;
    let _e137 = fall;
    let _e141 = expansion;
    pv_fragColor = vec4<f32>(_e133.x, _e133.y, _e133.z, (_e134 * (_e135 + ((_e136 * _e137) * (0.54f - (0.25f * _e141))))));
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    expansion = _e22.pv_expansion;
    pv_main();
    return;
}

@fragment
fn main(@location(0) flow: f32, @location(1) brightness: f32, @location(2) facing: f32, @location(3) streak: f32, @location(4) coord: vec2<f32>) -> FragmentOutput {
    flow_1 = flow;
    brightness_1 = brightness;
    facing_1 = facing;
    streak_1 = streak;
    coord_1 = coord;
    main_1();
    let _e40 = pv_fragColor;
    return FragmentOutput(_e40);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:3,columns:4}],uniforms:[{name:`banks`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`clock`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`expansion`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`clearance`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:32,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:160,stride:48,columns:3,rows:3,kind:`float`}],uniformByteLength:208,textures:[],points:!1};export{e as default};