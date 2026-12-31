var e={label:`volcanic-ash`,vertex:`struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grWind: f32,
    pv_grFade: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grDay: f32,
}

struct VertexOutput {
    @location(0) local: vec2<f32>,
    @location(1) puff: vec2<f32>,
    @location(2) age: f32,
    @location(3) strength: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> grTime: f32;
var<private> grWind: f32;
var<private> grFade: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> local_2: vec2<f32>;
var<private> puff: vec2<f32>;
var<private> age: f32;
var<private> strength: f32;
var<private> vent_1: vec4<f32>;
var<private> seed_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var local: f32;
    var local_1: f32;
    var h: f32;
    var t: f32;
    var width: f32;
    var lift: f32;
    var p: vec3<f32>;
    var cam: vec4<f32>;

    let _e25 = vent_1;
    if (_e25.w < 2f) {
        local_1 = 12f;
    } else {
        let _e30 = vent_1;
        if (_e30.w < 12f) {
            local = 65f;
        } else {
            local = 507f;
        }
        let _e37 = local;
        local_1 = _e37;
    }
    let _e39 = local_1;
    h = _e39;
    let _e41 = grTime;
    let _e44 = seed_1;
    t = (_e41 * (0.27f + (0.11f * _e44.z)));
    let _e50 = seed_1;
    let _e52 = t;
    let _e54 = h;
    age = fract((_e50.x + (_e52 / (1f + (sqrt(_e54) * 0.73f)))));
    let _e62 = vent_1;
    let _e65 = seed_1;
    let _e71 = h;
    let _e74 = age;
    width = ((_e62.w * (0.76f + (_e65.w * 0.61f))) + ((_e71 * 0.17f) * pow(_e74, 0.79f)));
    let _e80 = h;
    let _e81 = age;
    let _e85 = seed_1;
    lift = ((_e80 * _e81) * (0.91f + (0.18f * _e85.y)));
    let _e91 = vent_1;
    p = _e91.xyz;
    let _e95 = p;
    let _e97 = width;
    let _e98 = seed_1;
    let _e105 = lift;
    let _e106 = age;
    let _e109 = grWind;
    p.x = (_e95.x + (((_e97 * (_e98.z - 0.5f)) * 1.21f) + ((_e105 * _e106) * (0.44f + (_e109 * 0.64f)))));
    let _e117 = p;
    let _e119 = width;
    let _e120 = seed_1;
    let _e127 = lift;
    let _e128 = age;
    p.z = (_e117.z + (((_e119 * (_e120.y - 0.5f)) * 1.4f) - ((_e127 * _e128) * 0.31f)));
    let _e135 = p;
    let _e137 = lift;
    p.y = (_e135.y + _e137);
    let _e139 = position_1;
    local_2 = _e139.xy;
    let _e141 = local_2;
    let _e144 = seed_1;
    let _e151 = grTime;
    puff = (((_e141 * 2.7f) + (_e144.zw * 32f)) - vec2<f32>(0f, (0.32f * _e151)));
    let _e155 = grFade;
    let _e158 = age;
    let _e164 = age;
    strength = ((_e155 * smoothstep(0.03f, 0.24f, _e158)) * (1f - smoothstep(0.42f, 0.91f, _e164)));
    let _e168 = modelViewMatrix;
    let _e169 = p;
    cam = (_e168 * vec4<f32>(_e169.x, _e169.y, _e169.z, 1f));
    let _e177 = cam;
    let _e179 = cam;
    let _e181 = local_2;
    let _e182 = width;
    let _e188 = (_e179.xy + ((_e181 * _e182) * vec2<f32>(1.35f, 1.05f)));
    cam.x = _e188.x;
    cam.y = _e188.y;
    let _e194 = projectionMatrix;
    let _e195 = cam;
    gl_Position = (_e194 * _e195);
    return;
}

fn main_1() {
    let _e26 = pv_uniforms;
    grTime = _e26.pv_grTime;
    let _e28 = pv_uniforms;
    grWind = _e28.pv_grWind;
    let _e30 = pv_uniforms;
    grFade = _e30.pv_grFade;
    let _e32 = pv_uniforms;
    modelViewMatrix = _e32.pv_modelViewMatrix;
    let _e34 = pv_uniforms;
    projectionMatrix = _e34.pv_projectionMatrix;
    pv_main();
    let _e37 = gl_Position;
    let _e39 = gl_Position;
    gl_Position.z = ((_e37.z + _e39.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) vent: vec4<f32>, @location(1) seed: vec4<f32>, @location(2) position: vec3<f32>) -> VertexOutput {
    vent_1 = vent;
    seed_1 = seed;
    position_1 = position;
    main_1();
    let _e44 = local_2;
    let _e46 = puff;
    let _e48 = age;
    let _e50 = strength;
    let _e52 = gl_Position;
    return VertexOutput(_e44, _e46, _e48, _e50, _e52);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grWind: f32,
    pv_grFade: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grDay: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> grDay: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> local_1: vec2<f32>;
var<private> puff_1: vec2<f32>;
var<private> age_1: f32;
var<private> strength_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var n: vec3<f32>;
    var f: f32;
    var ash: f32;
    var d: f32;
    var opacity: f32;
    var c: vec3<f32>;

    let _e21 = puff_1;
    let _e25 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e21 / vec2(256f)));
    n = _e25.xyz;
    let _e28 = puff_1;
    let _e31 = n;
    let _e37 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (((_e28 * 3.93f) + _e31.xy) / vec2(256f)));
    f = _e37.x;
    let _e41 = n;
    let _e45 = n;
    let _e50 = f;
    ash = (((0.49f * _e41.x) + (0.34f * _e45.y)) + (0.17f * _e50));
    let _e54 = local_1;
    let _e57 = ash;
    d = (length(_e54) - (0.62f * (_e57 - 0.5f)));
    let _e66 = d;
    let _e69 = strength_1;
    opacity = ((1f - smoothstep(0.071f, 1f, _e66)) * _e69);
    let _e72 = opacity;
    if (_e72 < 0.003f) {
        discard;
    }
    let _e83 = age_1;
    let _e85 = ash;
    c = mix(vec3<f32>(0.104f, 0.105f, 0.115f), vec3<f32>(0.436f, 0.418f, 0.407f), vec3((_e83 + (0.44f * (_e85 - 0.5f)))));
    let _e93 = c;
    let _e96 = grDay;
    c = (_e93 * (0.47f + (0.53f * _e96)));
    let _e100 = c;
    let _e108 = age_1;
    c = (_e100 + (vec3<f32>(0.46f, 0.101f, 0.017f) * (1f - smoothstep(0.03f, 0.39f, _e108))));
    let _e113 = c;
    let _e114 = opacity;
    let _e117 = ash;
    pv_fragColor = vec4<f32>(_e113.x, _e113.y, _e113.z, (_e114 * (0.13f + (0.14f * _e117))));
    return;
}

fn main_1() {
    let _e21 = pv_uniforms;
    grDay = _e21.pv_grDay;
    pv_main();
    return;
}

@fragment
fn main(@location(0) local: vec2<f32>, @location(1) puff: vec2<f32>, @location(2) age: f32, @location(3) strength: f32) -> FragmentOutput {
    local_1 = local;
    puff_1 = puff;
    age_1 = age;
    strength_1 = strength;
    main_1();
    let _e38 = pv_fragColor;
    return FragmentOutput(_e38);
}
`,attributes:[{name:`vent`,type:`vec4`,size:4,location:0,columns:1},{name:`seed`,type:`vec4`,size:4,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`grTime`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`grWind`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:160,textures:[{name:`grNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};