var e={label:`surface-vortex-spray`,vertex:`struct PeriluneUniforms {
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
    pv_overWater: u32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) uvDust: vec3<f32>,
    @location(1) pigment: vec4<f32>,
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
var<private> overWater: bool;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> uvDust: vec3<f32>;
var<private> pigment: vec4<f32>;
var<private> spraySeed_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> color_2: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn noiseAt(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e61 = p_1;
    let _e65 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e61 / vec2(256f)));
    return _e65.x;
}

fn weatherField(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.43f, -1.47f), vec2<f32>(1.47f, 1.43f));
    var q: f32;

    p_3 = p_2;
    let _e71 = p_3;
    let _e72 = noiseAt(_e71);
    q = (0.52f * _e72);
    let _e75 = r;
    let _e76 = p_3;
    p_3 = (_e75 * _e76);
    let _e78 = q;
    let _e80 = p_3;
    let _e81 = noiseAt(_e80);
    q = (_e78 + (0.27f * _e81));
    let _e84 = r;
    let _e85 = p_3;
    p_3 = (_e84 * _e85);
    let _e87 = q;
    let _e89 = p_3;
    let _e90 = noiseAt(_e89);
    q = (_e87 + (0.14f * _e90));
    let _e93 = q;
    let _e95 = r;
    let _e96 = p_3;
    let _e98 = noiseAt((_e95 * _e96));
    return (_e93 + (0.07f * _e98));
}

fn pv_main() {
    var height: f32;
    var local: f32;
    var spin: f32;
    var a: f32;
    var e: vec2<f32>;
    var r_1: f32;
    var w: f32;
    var p_4: vec3<f32>;
    var cam: vec4<f32>;
    var sun: f32;
    var local_1: vec3<f32>;
    var local_2: vec3<f32>;
    var color_1: vec3<f32>;
    var alpha: f32;

    let _e59 = spraySeed_1;
    let _e61 = grTime;
    let _e64 = spraySeed_1;
    height = fract((_e59.x + (_e61 * (0.16f + (0.11f * _e64.z)))));
    let _e72 = grTime;
    let _e73 = grKind;
    if (_e73 == 2f) {
        local = 1.71f;
    } else {
        local = 0.91f;
    }
    let _e79 = local;
    spin = (_e72 * _e79);
    let _e83 = spraySeed_1;
    let _e86 = spin;
    let _e88 = height;
    a = (((6.283f * _e83.y) + _e86) + (_e88 * 4f));
    let _e93 = a;
    let _e95 = a;
    e = vec2<f32>(cos(_e93), sin(_e95));
    let _e99 = extent;
    let _e102 = spraySeed_1;
    let _e110 = height;
    r_1 = ((_e99.x * (0.52f + (_e102.z * 1.41f))) * (1f - (0.49f * _e110)));
    let _e115 = extent;
    let _e119 = spraySeed_1;
    let _e124 = height;
    w = (_e115.x * ((0.24f + (0.32f * _e119.w)) + (0.21f * _e124)));
    let _e129 = root;
    p_4 = _e129;
    let _e131 = p_4;
    let _e133 = p_4;
    let _e135 = r_1;
    let _e136 = e;
    let _e138 = (_e133.xz + (_e135 * _e136));
    p_4.x = _e138.x;
    p_4.z = _e138.y;
    let _e144 = p_4;
    let _e146 = extent;
    let _e149 = height;
    let _e152 = spraySeed_1;
    p_4.y = (_e144.y + (_e146.x * (0.22f + (_e149 * (2.5f + (0.86f * _e152.z))))));
    let _e160 = modelViewMatrix;
    let _e161 = p_4;
    cam = (_e160 * vec4<f32>(_e161.x, _e161.y, _e161.z, 1f));
    let _e169 = cam;
    let _e171 = cam;
    let _e173 = position_1;
    let _e175 = w;
    let _e181 = (_e171.xy + ((_e173.xy * _e175) * vec2<f32>(1.43f, 1f)));
    cam.x = _e181.x;
    cam.y = _e181.y;
    let _e188 = e;
    let _e189 = grSun;
    let _e195 = spraySeed_1;
    sun = ((0.66f + (0.24f * dot(_e188, _e189.xz))) + (0.14f * _e195.z));
    let _e200 = overWater;
    if _e200 {
        local_2 = vec3<f32>(0.69f, 0.78f, 0.853f);
    } else {
        let _e205 = grKind;
        if (_e205 == 2f) {
            local_1 = vec3<f32>(0.87f, 0.487f, 0.253f);
        } else {
            local_1 = vec3<f32>(0.36f, 0.279f, 0.214f);
        }
        let _e217 = local_1;
        local_2 = _e217;
    }
    let _e219 = local_2;
    color_1 = _e219;
    let _e222 = grWeather;
    let _e227 = height;
    let _e233 = height;
    alpha = (((0.41f * _e222.z) * smoothstep(0f, 0.11f, _e227)) * (1f - smoothstep(0.15f, 0.83f, _e233)));
    let _e238 = color_1;
    let _e239 = sun;
    let _e240 = grDay;
    let _e245 = grFlash;
    let _e248 = (_e238 * (((_e239 * _e240) + 0.15f) + (0.33f * _e245)));
    let _e249 = alpha;
    let _e250 = grFade;
    pigment = vec4<f32>(_e248.x, _e248.y, _e248.z, (_e249 * _e250));
    let _e256 = position_1;
    let _e257 = _e256.xy;
    let _e258 = spraySeed_1;
    uvDust = vec3<f32>(_e257.x, _e257.y, _e258.w);
    let _e264 = projectionMatrix;
    let _e265 = cam;
    gl_Position = (_e264 * _e265);
    return;
}

fn main_1() {
    let _e60 = pv_uniforms;
    grFog = _e60.pv_grFog;
    let _e62 = pv_uniforms;
    grWeather = _e62.pv_grWeather;
    let _e64 = pv_uniforms;
    grSun = _e64.pv_grSun;
    let _e66 = pv_uniforms;
    grHaze = _e66.pv_grHaze;
    let _e68 = pv_uniforms;
    grTime = _e68.pv_grTime;
    let _e70 = pv_uniforms;
    grDay = _e70.pv_grDay;
    let _e72 = pv_uniforms;
    grFlash = _e72.pv_grFlash;
    let _e74 = pv_uniforms;
    grKind = _e74.pv_grKind;
    let _e76 = pv_uniforms;
    grMotion = _e76.pv_grMotion;
    let _e78 = pv_uniforms;
    grFade = _e78.pv_grFade;
    let _e80 = pv_uniforms;
    grCloud = _e80.pv_grCloud;
    let _e82 = pv_uniforms;
    grTerrain = _e82.pv_grTerrain;
    let _e84 = pv_uniforms;
    root = _e84.pv_root;
    let _e86 = pv_uniforms;
    extent = _e86.pv_extent;
    let _e88 = pv_uniforms;
    overWater = (_e88.pv_overWater != 0u);
    let _e92 = pv_uniforms;
    modelViewMatrix = _e92.pv_modelViewMatrix;
    let _e94 = pv_uniforms;
    projectionMatrix = _e94.pv_projectionMatrix;
    pv_main();
    let _e97 = gl_Position;
    let _e99 = gl_Position;
    gl_Position.z = ((_e97.z + _e99.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) spraySeed: vec4<f32>, @location(1) position: vec3<f32>, @location(2) color: vec3<f32>) -> VertexOutput {
    spraySeed_1 = spraySeed;
    position_1 = position;
    color_2 = color;
    main_1();
    let _e90 = uvDust;
    let _e92 = pigment;
    let _e94 = gl_Position;
    return VertexOutput(_e90, _e92, _e94);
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
    pv_overWater: u32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvDust_1: vec3<f32>;
var<private> pigment_1: vec4<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var alpha: f32;
    var curl: f32;

    let _e39 = uvDust_1;
    let _e41 = uvDust_1;
    alpha = (1f - dot(_e39.xy, _e41.xy));
    let _e46 = alpha;
    if (_e46 < 0f) {
        discard;
    }
    let _e50 = uvDust_1;
    let _e53 = uvDust_1;
    let _e59 = uvDust_1;
    curl = sin((((9f * _e50.x) + (_e53.z * 5f)) + sin((8f * _e59.y))));
    let _e66 = pigment_1;
    let _e67 = _e66.xyz;
    let _e68 = pigment_1;
    let _e70 = alpha;
    let _e72 = alpha;
    let _e76 = curl;
    pv_fragColor = vec4<f32>(_e67.x, _e67.y, _e67.z, (((_e68.w * _e70) * _e72) * (1f + (0.21f * _e76))));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvDust: vec3<f32>, @location(1) pigment: vec4<f32>) -> FragmentOutput {
    uvDust_1 = uvDust;
    pigment_1 = pigment;
    main_1();
    let _e46 = pv_fragColor;
    return FragmentOutput(_e46);
}
`,attributes:[{name:`spraySeed`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`color`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`grFog`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`grSun`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:64,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:68,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:72,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`grCloud`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:88,stride:4,columns:1,rows:1,kind:`float`},{name:`root`,type:`vec3`,count:1,array:!1,offset:96,stride:12,columns:1,rows:3,kind:`float`},{name:`extent`,type:`vec2`,count:1,array:!1,offset:112,stride:8,columns:1,rows:2,kind:`float`},{name:`overWater`,type:`bool`,count:1,array:!1,offset:120,stride:4,columns:1,rows:1,kind:`bool`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:192,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:256,textures:[],points:!1};export{e as default};