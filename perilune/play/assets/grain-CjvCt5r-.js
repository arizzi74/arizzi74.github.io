var e={label:`grain`,vertex:`struct PeriluneUniforms {
    pv_dust: vec3<f32>,
    pv_day: f32,
    pv_flight: f32,
    pv_air: f32,
    pv_spill: vec4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) uvGrain: vec2<f32>,
    @location(1) light: vec3<f32>,
    @location(2) shape: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> dust: vec3<f32>;
var<private> day: f32;
var<private> flight: f32;
var<private> air: f32;
var<private> spill: vec4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvGrain: vec2<f32>;
var<private> light: vec3<f32>;
var<private> shape: vec3<f32>;
var<private> origin_1: vec4<f32>;
var<private> sweep_1: vec4<f32>;
var<private> style_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var p: vec3<f32>;
    var trail: vec3<f32>;
    var delta: vec2<f32>;
    var projected: f32;
    var local: vec2<f32>;
    var axis: vec2<f32>;
    var depth: f32;
    var span: f32;
    var w: f32;
    var radius: f32;
    var visible: f32;
    var corner: vec2<f32>;
    var near: f32;

    let _e29 = modelViewMatrix;
    let _e30 = origin_1;
    let _e31 = _e30.xyz;
    p = (_e29 * vec4<f32>(_e31.x, _e31.y, _e31.z, 1f)).xyz;
    let _e40 = modelViewMatrix;
    let _e50 = sweep_1;
    trail = (mat3x3<f32>(_e40[0].xyz, _e40[1].xyz, _e40[2].xyz) * _e50.xyz);
    let _e54 = trail;
    let _e56 = trail;
    let _e58 = p;
    let _e63 = p;
    delta = (_e54.xy - ((_e56.z * _e58.xy) / vec2(min(-0.1f, _e63.z))));
    let _e70 = delta;
    projected = length(_e70);
    let _e73 = projected;
    if (_e73 < 0.00001f) {
        local = vec2<f32>(1f, 0f);
    } else {
        let _e79 = delta;
        let _e80 = projected;
        local = (_e79 / vec2(_e80));
    }
    let _e84 = local;
    axis = _e84;
    let _e87 = p;
    depth = max(0.001f, -(_e87.z));
    let _e92 = projected;
    let _e94 = depth;
    span = min(_e92, (0.18f * _e94));
    let _e98 = sweep_1;
    let _e100 = p;
    w = max(_e98.w, (-(_e100.z) * 0.00093f));
    let _e107 = w;
    let _e108 = span;
    radius = (_e107 + _e108);
    let _e113 = w;
    let _e118 = w;
    let _e121 = depth;
    let _e123 = radius;
    let _e125 = w;
    let _e126 = projected;
    visible = ((smoothstep(max(0.09f, (1.25f * _e113)), max(0.96f, (5.8f * _e118)), _e121) * _e123) / (_e125 + _e126));
    let _e130 = position_1;
    corner = _e130.xy;
    let _e133 = p;
    let _e135 = p;
    let _e137 = axis;
    let _e138 = radius;
    let _e140 = corner;
    let _e143 = axis;
    let _e146 = axis;
    let _e149 = w;
    let _e151 = corner;
    let _e155 = (_e135.xy + (((_e137 * _e138) * _e140.x) + ((vec2<f32>(-(_e143.y), _e146.x) * _e149) * _e151.y)));
    p.x = _e155.x;
    p.y = _e155.y;
    let _e160 = corner;
    uvGrain = _e160;
    let _e161 = style_1;
    let _e162 = _e161.xy;
    let _e163 = origin_1;
    let _e166 = sweep_1;
    let _e168 = w;
    let _e172 = visible;
    shape = vec3<f32>(_e162.x, _e162.y, ((_e163.w * min(1f, (_e166.w / _e168))) * _e172));
    let _e177 = origin_1;
    let _e179 = spill;
    let _e184 = spill;
    near = exp((-(length((_e177.xyz - _e179.xyz))) * _e184.w));
    let _e189 = dust;
    let _e190 = day;
    let _e192 = style_1;
    let _e195 = near;
    let _e201 = flight;
    let _e204 = air;
    light = (((_e189 * _e190) * _e192.z) + (((_e195 * vec3<f32>(0.69f, 0.78f, 0.96f)) * _e201) * (0.29f + (_e204 * 0.33f))));
    let _e211 = projectionMatrix;
    let _e212 = p;
    gl_Position = (_e211 * vec4<f32>(_e212.x, _e212.y, _e212.z, 1f));
    return;
}

fn main_1() {
    let _e30 = pv_uniforms;
    dust = _e30.pv_dust;
    let _e32 = pv_uniforms;
    day = _e32.pv_day;
    let _e34 = pv_uniforms;
    flight = _e34.pv_flight;
    let _e36 = pv_uniforms;
    air = _e36.pv_air;
    let _e38 = pv_uniforms;
    spill = _e38.pv_spill;
    let _e40 = pv_uniforms;
    modelViewMatrix = _e40.pv_modelViewMatrix;
    let _e42 = pv_uniforms;
    projectionMatrix = _e42.pv_projectionMatrix;
    pv_main();
    let _e45 = gl_Position;
    let _e47 = gl_Position;
    gl_Position.z = ((_e45.z + _e47.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) origin: vec4<f32>, @location(1) sweep: vec4<f32>, @location(2) style: vec3<f32>, @location(3) position: vec3<f32>) -> VertexOutput {
    origin_1 = origin;
    sweep_1 = sweep;
    style_1 = style;
    position_1 = position;
    main_1();
    let _e52 = uvGrain;
    let _e54 = light;
    let _e56 = shape;
    let _e58 = gl_Position;
    return VertexOutput(_e52, _e54, _e56, _e58);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_dust: vec3<f32>,
    pv_day: f32,
    pv_flight: f32,
    pv_air: f32,
    pv_spill: vec4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvGrain_1: vec2<f32>;
var<private> light_1: vec3<f32>;
var<private> shape_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var p: vec2<f32>;
    var v: f32;
    var profile: f32;
    var ridge: f32;

    let _e19 = uvGrain_1;
    p = _e19;
    let _e21 = p;
    let _e22 = p;
    v = dot(_e21, _e22);
    let _e25 = v;
    if (_e25 >= 1f) {
        discard;
    }
    let _e29 = v;
    profile = (1f - _e29);
    let _e32 = shape_1;
    if (_e32.x > 0.5f) {
        {
            let _e37 = p;
            let _e40 = shape_1;
            let _e45 = p;
            let _e53 = p;
            let _e57 = shape_1;
            ridge = (sin((((7.5f * _e37.x) + _e40.y) + (0.8f * sin((9f * _e45.y))))) * sin(((8f * _e53.y) - (1.6f * _e57.y))));
            let _e64 = profile;
            let _e66 = ridge;
            profile = (_e64 * (1f + (_e66 * 0.27f)));
        }
    }
    let _e71 = light_1;
    let _e72 = shape_1;
    let _e74 = profile;
    let _e76 = profile;
    pv_fragColor = vec4<f32>(_e71.x, _e71.y, _e71.z, ((_e72.z * _e74) * _e76));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvGrain: vec2<f32>, @location(1) light: vec3<f32>, @location(2) shape: vec3<f32>) -> FragmentOutput {
    uvGrain_1 = uvGrain;
    light_1 = light;
    shape_1 = shape;
    main_1();
    let _e30 = pv_fragColor;
    return FragmentOutput(_e30);
}
`,attributes:[{name:`origin`,type:`vec4`,size:4,location:0,columns:1},{name:`sweep`,type:`vec4`,size:4,location:1,columns:1},{name:`style`,type:`vec3`,size:3,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`dust`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`day`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`flight`,type:`float`,count:1,array:!1,offset:16,stride:4,columns:1,rows:1,kind:`float`},{name:`air`,type:`float`,count:1,array:!1,offset:20,stride:4,columns:1,rows:1,kind:`float`},{name:`spill`,type:`vec4`,count:1,array:!1,offset:32,stride:16,columns:1,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:176,textures:[],points:!1};export{e as default};