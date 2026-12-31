var e={label:`surface-vortex`,vertex:`struct PeriluneUniforms {
    pv_grFog: vec4<f32>,
    pv_grWeather: vec4<f32>,
    pv_grSun: vec3<f32>,
    pv_grHaze: vec3<f32>,
    pv_grTime: f32,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grKind: f32,
    pv_grMotion: f32,
    pv_grFade: f32,
    pv_grCloud: f32,
    pv_grTerrain: f32,
    pv_root: vec3<f32>,
    pv_extent: vec2<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) turn: vec3<f32>,
    @location(1) direction: vec3<f32>,
    @location(2) grazing: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> grFog: vec4<f32>;
var<private> grWeather: vec4<f32>;
var<private> grSun: vec3<f32>;
var<private> grHaze: vec3<f32>;
var<private> grTime: f32;
var<private> grDay: f32;
var<private> grFlash: f32;
var<private> grKind: f32;
var<private> grMotion: f32;
var<private> grFade: f32;
var<private> grCloud: f32;
var<private> grTerrain: f32;
var<private> root: vec3<f32>;
var<private> extent: vec2<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> turn: vec3<f32>;
var<private> direction: vec3<f32>;
var<private> grazing: f32;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn noiseAt(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e57 = p_1;
    let _e61 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e57 / vec2(256f)));
    return _e61.x;
}

fn weatherField(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.43f, -1.47f), vec2<f32>(1.47f, 1.43f));
    var q: f32;

    p_3 = p_2;
    let _e67 = p_3;
    let _e68 = noiseAt(_e67);
    q = (0.52f * _e68);
    let _e71 = r;
    let _e72 = p_3;
    p_3 = (_e71 * _e72);
    let _e74 = q;
    let _e76 = p_3;
    let _e77 = noiseAt(_e76);
    q = (_e74 + (0.27f * _e77));
    let _e80 = r;
    let _e81 = p_3;
    p_3 = (_e80 * _e81);
    let _e83 = q;
    let _e85 = p_3;
    let _e86 = noiseAt(_e85);
    q = (_e83 + (0.14f * _e86));
    let _e89 = q;
    let _e91 = r;
    let _e92 = p_3;
    let _e94 = noiseAt((_e91 * _e92));
    return (_e89 + (0.07f * _e94));
}

fn pv_main() {
    var h: f32;
    var local: f32;
    var rot: f32;
    var a: f32;
    var e: vec2<f32>;
    var ring: f32;
    var skin: f32;
    var bend: vec2<f32>;
    var local_1: f32;
    var radius: f32;
    var p_4: vec3<f32>;
    var spin: f32;
    var view: vec4<f32>;

    let _e55 = uv_1;
    h = _e55.y;
    let _e58 = grTime;
    let _e59 = grKind;
    if (_e59 == 2f) {
        local = 1.22f;
    } else {
        local = 0.58f;
    }
    let _e65 = local;
    rot = (_e58 * _e65);
    let _e69 = uv_1;
    a = (6.283185f * _e69.x);
    let _e73 = a;
    let _e75 = a;
    e = vec2<f32>(cos(_e73), sin(_e75));
    let _e80 = h;
    let _e83 = h;
    let _e87 = rot;
    let _e95 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((vec2<f32>((2.4f * _e80), (7.23f * _e83)) - vec2((0.21f * _e87))) / vec2(256f)), 0f);
    ring = _e95.x;
    let _e98 = e;
    let _e101 = h;
    let _e106 = rot;
    let _e114 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, (((_e98 * 1.52f) + vec2<f32>((_e101 * 3.1f), (-0.31f * _e106))) / vec2(256f)), 0f);
    skin = _e114.y;
    let _e118 = h;
    let _e121 = rot;
    let _e131 = h;
    let _e133 = rot;
    bend = vec2<f32>(((0.1f * sin(((_e118 * 9.1f) - (_e121 * 0.32f)))) + 0.49f), (0.14f * cos(((8.6f * _e131) + (_e133 * 0.21f)))));
    let _e141 = grKind;
    if (_e141 == 2f) {
        let _e146 = h;
        local_1 = (0.46f + (1.23f * _e146));
    } else {
        let _e151 = h;
        let _e155 = h;
        local_1 = ((0.54f + (0.92f * _e151)) + (7.82f * pow(_e155, 5f)));
    }
    let _e161 = local_1;
    radius = _e161;
    let _e163 = radius;
    let _e165 = h;
    radius = (_e163 + (1.71f * exp((-(_e165) * 43f))));
    let _e172 = radius;
    let _e175 = ring;
    let _e181 = skin;
    radius = (_e172 * ((1f + (0.49f * (_e175 - 0.5f))) + (0.46f * (_e181 - 0.5f))));
    let _e187 = root;
    p_4 = _e187;
    let _e190 = p_4;
    let _e192 = extent;
    let _e194 = h;
    p_4.y = (_e190.y + (_e192.y * _e194));
    let _e197 = p_4;
    let _e199 = p_4;
    let _e201 = extent;
    let _e203 = e;
    let _e205 = radius;
    let _e207 = bend;
    let _e208 = h;
    let _e210 = extent;
    let _e216 = (_e199.xz + (((_e201.x * _e203) * _e205) + (((_e207 * _e208) * _e210.y) * 0.37f)));
    p_4.x = _e216.x;
    p_4.z = _e216.y;
    let _e221 = a;
    let _e222 = rot;
    let _e227 = h;
    let _e230 = h;
    let _e233 = rot;
    spin = (((_e221 + (_e222 * 1.9f)) - (0.81f * _e227)) + (sin(((_e230 * 8.6f) - (_e233 * 0.61f))) * 0.71f));
    let _e242 = spin;
    let _e244 = h;
    let _e245 = spin;
    turn = vec3<f32>(cos(_e242), _e244, sin(_e245));
    let _e248 = e;
    let _e251 = e;
    direction = vec3<f32>(_e248.x, 0.13f, _e251.y);
    let _e254 = modelViewMatrix;
    let _e255 = p_4;
    view = (_e254 * vec4<f32>(_e255.x, _e255.y, _e255.z, 1f));
    let _e263 = view;
    let _e266 = modelViewMatrix;
    let _e276 = e;
    let _e279 = e;
    grazing = dot(normalize(_e263.xyz), (mat3x3<f32>(_e266[0].xyz, _e266[1].xyz, _e266[2].xyz) * vec3<f32>(_e276.x, 0f, _e279.y)));
    let _e285 = projectionMatrix;
    let _e286 = view;
    gl_Position = (_e285 * _e286);
    return;
}

fn main_1() {
    let _e56 = pv_uniforms;
    grFog = _e56.pv_grFog;
    let _e58 = pv_uniforms;
    grWeather = _e58.pv_grWeather;
    let _e60 = pv_uniforms;
    grSun = _e60.pv_grSun;
    let _e62 = pv_uniforms;
    grHaze = _e62.pv_grHaze;
    let _e64 = pv_uniforms;
    grTime = _e64.pv_grTime;
    let _e66 = pv_uniforms;
    grDay = _e66.pv_grDay;
    let _e68 = pv_uniforms;
    grFlash = _e68.pv_grFlash;
    let _e70 = pv_uniforms;
    grKind = _e70.pv_grKind;
    let _e72 = pv_uniforms;
    grMotion = _e72.pv_grMotion;
    let _e74 = pv_uniforms;
    grFade = _e74.pv_grFade;
    let _e76 = pv_uniforms;
    grCloud = _e76.pv_grCloud;
    let _e78 = pv_uniforms;
    grTerrain = _e78.pv_grTerrain;
    let _e80 = pv_uniforms;
    root = _e80.pv_root;
    let _e82 = pv_uniforms;
    extent = _e82.pv_extent;
    let _e84 = pv_uniforms;
    modelViewMatrix = _e84.pv_modelViewMatrix;
    let _e86 = pv_uniforms;
    projectionMatrix = _e86.pv_projectionMatrix;
    pv_main();
    let _e89 = gl_Position;
    let _e91 = gl_Position;
    gl_Position.z = ((_e89.z + _e91.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) uv: vec2<f32>) -> VertexOutput {
    uv_1 = uv;
    main_1();
    let _e80 = turn;
    let _e82 = direction;
    let _e84 = grazing;
    let _e86 = gl_Position;
    return VertexOutput(_e80, _e82, _e84, _e86);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_grFog: vec4<f32>,
    pv_grWeather: vec4<f32>,
    pv_grSun: vec3<f32>,
    pv_grHaze: vec3<f32>,
    pv_grTime: f32,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grKind: f32,
    pv_grMotion: f32,
    pv_grFade: f32,
    pv_grCloud: f32,
    pv_grTerrain: f32,
    pv_root: vec3<f32>,
    pv_extent: vec2<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> grFog: vec4<f32>;
var<private> grWeather: vec4<f32>;
var<private> grSun: vec3<f32>;
var<private> grHaze: vec3<f32>;
var<private> grTime: f32;
var<private> grDay: f32;
var<private> grFlash: f32;
var<private> grKind: f32;
var<private> grMotion: f32;
var<private> grFade: f32;
var<private> grCloud: f32;
var<private> grTerrain: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> turn_1: vec3<f32>;
var<private> direction_1: vec3<f32>;
var<private> grazing_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn noiseAt(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e53 = p_1;
    let _e57 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e53 / vec2(256f)));
    return _e57.x;
}

fn weatherField(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.43f, -1.47f), vec2<f32>(1.47f, 1.43f));
    var q: f32;

    p_3 = p_2;
    let _e63 = p_3;
    let _e64 = noiseAt(_e63);
    q = (0.52f * _e64);
    let _e67 = r;
    let _e68 = p_3;
    p_3 = (_e67 * _e68);
    let _e70 = q;
    let _e72 = p_3;
    let _e73 = noiseAt(_e72);
    q = (_e70 + (0.27f * _e73));
    let _e76 = r;
    let _e77 = p_3;
    p_3 = (_e76 * _e77);
    let _e79 = q;
    let _e81 = p_3;
    let _e82 = noiseAt(_e81);
    q = (_e79 + (0.14f * _e82));
    let _e85 = q;
    let _e87 = r;
    let _e88 = p_3;
    let _e90 = noiseAt((_e87 * _e88));
    return (_e85 + (0.07f * _e90));
}

fn pv_main() {
    var h: f32;
    var phase: f32;
    var braid: vec2<f32>;
    var ridge: f32;
    var eddy: f32;
    var dust: f32;
    var mass: f32;
    var shade: f32;
    var optical: f32;
    var mars: bool;
    var local: vec3<f32>;
    var c: vec3<f32>;
    var local_1: vec3<f32>;
    var local_2: f32;
    var alpha: f32;
    var local_3: f32;

    let _e51 = turn_1;
    h = _e51.y;
    let _e54 = grTime;
    phase = (_e54 * 0.51f);
    let _e58 = turn_1;
    let _e62 = h;
    let _e65 = h;
    let _e68 = phase;
    braid = ((_e58.xz * 2.35f) + vec2<f32>((_e62 * 3f), ((_e65 * 10f) - _e68)));
    let _e73 = braid;
    let _e74 = weatherField(_e73);
    ridge = _e74;
    let _e76 = braid;
    let _e79 = ridge;
    let _e84 = phase;
    let _e89 = weatherField((((_e76 * 1.83f) + vec2((_e79 * 1.1f))) + vec2((_e84 * 0.21f))));
    eddy = _e89;
    let _e91 = braid;
    let _e94 = eddy;
    let _e95 = phase;
    let _e98 = weatherField(((_e91 * 3.21f) + vec2<f32>(_e94, _e95)));
    dust = _e98;
    let _e101 = ridge;
    let _e104 = eddy;
    let _e108 = dust;
    mass = (((0.49f * _e101) + (0.36f * _e104)) + (0.15f * _e108));
    let _e115 = direction_1;
    let _e117 = grSun;
    let _e123 = eddy;
    shade = ((0.42f + (0.41f * max(0f, dot(normalize(_e115), _e117)))) + (0.23f * _e123));
    let _e127 = mass;
    optical = clamp(((_e127 - 0.19f) * 1.91f), 0f, 1f);
    let _e136 = grKind;
    mars = (_e136 == 2f);
    let _e140 = mars;
    if _e140 {
        let _e149 = shade;
        local = mix(vec3<f32>(0.573f, 0.224f, 0.117f), vec3<f32>(1f, 0.719f, 0.442f), vec3(_e149));
    } else {
        let _e160 = shade;
        local = mix(vec3<f32>(0.039f, 0.06f, 0.082f), vec3<f32>(0.427f, 0.512f, 0.578f), vec3((_e160 * 0.72f)));
    }
    let _e166 = local;
    c = _e166;
    let _e168 = h;
    if (_e168 < 0.13f) {
        let _e171 = c;
        let _e172 = mars;
        if _e172 {
            local_1 = vec3<f32>(0.68f, 0.35f, 0.163f);
        } else {
            local_1 = vec3<f32>(0.284f, 0.248f, 0.197f);
        }
        let _e182 = local_1;
        let _e183 = h;
        c = mix(_e171, _e182, vec3(exp((-(_e183) * 26f))));
    }
    let _e190 = mars;
    if _e190 {
        local_2 = 0.69f;
    } else {
        local_2 = 0.85f;
    }
    let _e194 = local_2;
    let _e195 = optical;
    alpha = (_e194 * _e195);
    let _e198 = alpha;
    let _e201 = grazing_1;
    let _e204 = eddy;
    alpha = (_e198 * smoothstep(0.11f, 0.83f, (abs(_e201) + (0.61f * (_e204 - 0.5f)))));
    let _e211 = alpha;
    let _e213 = mars;
    if _e213 {
        local_3 = 0.36f;
    } else {
        local_3 = 0.52f;
    }
    let _e217 = local_3;
    let _e219 = h;
    let _e220 = mass;
    let _e226 = grWeather;
    alpha = (_e211 * ((1f - smoothstep(_e217, 1f, (_e219 + (_e220 * 0.16f)))) * _e226.z));
    let _e230 = c;
    let _e233 = grDay;
    let _e237 = grFlash;
    let _e240 = (_e230 * ((0.17f + (0.83f * _e233)) + (0.59f * _e237)));
    let _e241 = alpha;
    let _e242 = grFade;
    pv_fragColor = vec4<f32>(_e240.x, _e240.y, _e240.z, (_e241 * _e242));
    return;
}

fn main_1() {
    let _e51 = pv_uniforms;
    grFog = _e51.pv_grFog;
    let _e53 = pv_uniforms;
    grWeather = _e53.pv_grWeather;
    let _e55 = pv_uniforms;
    grSun = _e55.pv_grSun;
    let _e57 = pv_uniforms;
    grHaze = _e57.pv_grHaze;
    let _e59 = pv_uniforms;
    grTime = _e59.pv_grTime;
    let _e61 = pv_uniforms;
    grDay = _e61.pv_grDay;
    let _e63 = pv_uniforms;
    grFlash = _e63.pv_grFlash;
    let _e65 = pv_uniforms;
    grKind = _e65.pv_grKind;
    let _e67 = pv_uniforms;
    grMotion = _e67.pv_grMotion;
    let _e69 = pv_uniforms;
    grFade = _e69.pv_grFade;
    let _e71 = pv_uniforms;
    grCloud = _e71.pv_grCloud;
    let _e73 = pv_uniforms;
    grTerrain = _e73.pv_grTerrain;
    pv_main();
    return;
}

@fragment
fn main(@location(0) turn: vec3<f32>, @location(1) direction: vec3<f32>, @location(2) grazing: f32) -> FragmentOutput {
    turn_1 = turn;
    direction_1 = direction;
    grazing_1 = grazing;
    main_1();
    let _e76 = pv_fragColor;
    return FragmentOutput(_e76);
}
`,attributes:[{name:`uv`,type:`vec2`,size:2,location:0,columns:1}],uniforms:[{name:`grFog`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`grSun`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:64,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:68,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:72,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`grCloud`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:88,stride:4,columns:1,rows:1,kind:`float`},{name:`root`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`extent`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:192,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:256,textures:[{name:`grNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!0,fragment:!0,samplerVertex:!0,samplerFragment:!0}],points:!1};export{e as default};