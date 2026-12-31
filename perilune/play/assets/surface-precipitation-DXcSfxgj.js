var e={label:`surface-precipitation`,vertex:`struct PeriluneUniforms {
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
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct VertexOutput {
    @location(0) uvDrop: vec2<f32>,
    @location(1) tintDrop: vec4<f32>,
    @location(2) dust: f32,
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
var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> uvDrop: vec2<f32>;
var<private> tintDrop: vec4<f32>;
var<private> dust: f32;
var<private> spraySeed_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> color_2: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn noiseAt(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e59 = p_1;
    let _e63 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e59 / vec2(256f)));
    return _e63.x;
}

fn weatherField(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.43f, -1.47f), vec2<f32>(1.47f, 1.43f));
    var q: f32;

    p_3 = p_2;
    let _e69 = p_3;
    let _e70 = noiseAt(_e69);
    q = (0.52f * _e70);
    let _e73 = r;
    let _e74 = p_3;
    p_3 = (_e73 * _e74);
    let _e76 = q;
    let _e78 = p_3;
    let _e79 = noiseAt(_e78);
    q = (_e76 + (0.27f * _e79));
    let _e82 = r;
    let _e83 = p_3;
    p_3 = (_e82 * _e83);
    let _e85 = q;
    let _e87 = p_3;
    let _e88 = noiseAt(_e87);
    q = (_e85 + (0.14f * _e88));
    let _e91 = q;
    let _e93 = r;
    let _e94 = p_3;
    let _e96 = noiseAt((_e93 * _e94));
    return (_e91 + (0.07f * _e96));
}

fn pv_main() {
    var eye: vec3<f32>;
    var rain: bool;
    var wind: f32;
    var velocity: vec3<f32>;
    var radius: f32;
    var alpha: f32;
    var color_1: vec3<f32>;
    var box: f32;
    var spread: f32 = 0f;
    var methane: bool;
    var local: f32;
    var gravity: f32;
    var fall: f32;
    var local_1: f32;
    var drift: f32;
    var local_2: f32;
    var local_3: vec3<f32>;
    var local_4: f32;
    var red: bool;
    var local_5: f32;
    var local_6: f32;
    var local_7: f32;
    var local_8: vec3<f32>;
    var local_9: f32;
    var size: vec3<f32>;
    var offset: vec3<f32>;
    var cam: vec4<f32>;
    var shift: vec3<f32>;
    var trail: vec2<f32>;
    var span: f32;
    var local_10: vec2<f32>;
    var axis: vec2<f32>;
    var w: f32;
    var corner: vec2<f32>;
    var local_11: f32;

    let _e57 = grKind;
    let _e60 = grKind;
    dust = select(0f, 1f, ((_e57 == 2f) || (_e60 == 4f)));
    let _e67 = cameraPosition;
    let _e70 = modelMatrix[3];
    let _e73 = modelMatrix;
    eye = ((_e67 - _e70.xyz) * mat3x3<f32>(_e73[0].xyz, _e73[1].xyz, _e73[2].xyz));
    let _e85 = dust;
    rain = (_e85 < 0.5f);
    let _e89 = grWeather;
    wind = _e89.y;
    let _e99 = rain;
    if _e99 {
        {
            let _e100 = grKind;
            methane = (_e100 == 3f);
            let _e104 = methane;
            if _e104 {
                local = 1.7f;
            } else {
                local = 8.4f;
            }
            let _e108 = local;
            gravity = _e108;
            let _e110 = gravity;
            let _e113 = spraySeed_1;
            fall = (_e110 * (0.69f + (0.48f * _e113.w)));
            let _e119 = methane;
            if _e119 {
                local_1 = 0.71f;
            } else {
                local_1 = 2.83f;
            }
            let _e123 = local_1;
            let _e124 = wind;
            drift = ((_e123 * _e124) + 0.28f);
            let _e129 = drift;
            let _e130 = fall;
            let _e132 = drift;
            velocity = vec3<f32>(_e129, -(_e130), (-(_e132) * 0.41f));
            box = 36f;
            let _e138 = methane;
            if _e138 {
                local_2 = 0.009f;
            } else {
                local_2 = 0.005f;
            }
            let _e142 = local_2;
            let _e144 = spraySeed_1;
            radius = (_e142 + (0.003f * _e144.w));
            let _e148 = grWeather;
            let _e152 = spraySeed_1;
            alpha = (_e148.x * (0.47f + (0.47f * _e152.w)));
            let _e157 = methane;
            if _e157 {
                local_3 = vec3<f32>(1f, 0.817f, 0.516f);
            } else {
                local_3 = vec3<f32>(0.791f, 0.889f, 1f);
            }
            let _e167 = local_3;
            color_1 = _e167;
            let _e168 = methane;
            if _e168 {
                local_4 = 0.063f;
            } else {
                local_4 = 0.028f;
            }
            let _e172 = local_4;
            spread = _e172;
        }
    } else {
        {
            let _e173 = grKind;
            red = (_e173 == 2f);
            let _e177 = red;
            if _e177 {
                local_5 = 11f;
            } else {
                local_5 = 1.65f;
            }
            let _e181 = local_5;
            let _e183 = spraySeed_1;
            velocity = vec3<f32>((_e181 * (0.51f + _e183.w)), 0.21f, -0.37f);
            let _e191 = red;
            if _e191 {
                local_6 = 88f;
            } else {
                local_6 = 61f;
            }
            let _e195 = local_6;
            box = _e195;
            let _e197 = spraySeed_1;
            radius = (1.3f + (_e197.w * 5.7f));
            let _e202 = red;
            if _e202 {
                local_7 = 0.147f;
            } else {
                local_7 = 0.11f;
            }
            let _e206 = local_7;
            let _e207 = wind;
            alpha = (_e206 * _e207);
            let _e209 = red;
            if _e209 {
                local_8 = vec3<f32>(0.956f, 0.527f, 0.273f);
            } else {
                local_8 = vec3<f32>(0.956f, 0.68f, 0.277f);
            }
            let _e219 = local_8;
            color_1 = _e219;
            spread = 0.46f;
        }
    }
    let _e221 = box;
    let _e222 = rain;
    if _e222 {
        let _e223 = box;
        local_9 = (_e223 * 0.71f);
    } else {
        let _e226 = box;
        local_9 = (_e226 * 0.23f);
    }
    let _e230 = local_9;
    let _e231 = box;
    size = vec3<f32>(_e221, _e230, _e231);
    let _e234 = spraySeed_1;
    let _e236 = velocity;
    let _e237 = grTime;
    let _e239 = eye;
    let _e241 = size;
    let _e248 = size;
    offset = ((fract((_e234.xyz + (((_e236 * _e237) - _e239) / _e241))) - vec3(0.5f)) * _e248);
    let _e251 = rain;
    if !(_e251) {
        let _e254 = offset;
        let _e257 = box;
        offset.y = (_e254.y - (0.036f * _e257));
    }
    let _e260 = alpha;
    let _e264 = offset;
    let _e265 = size;
    let _e272 = grDay;
    alpha = (_e260 * ((1f - smoothstep(0.28f, 0.5f, length((_e264 / _e265)))) * (0.23f + (0.77f * _e272))));
    let _e277 = modelViewMatrix;
    let _e278 = eye;
    let _e279 = offset;
    let _e280 = (_e278 + _e279);
    cam = (_e277 * vec4<f32>(_e280.x, _e280.y, _e280.z, 1f));
    let _e288 = modelViewMatrix;
    let _e298 = velocity;
    shift = (mat3x3<f32>(_e288[0].xyz, _e288[1].xyz, _e288[2].xyz) * _e298);
    let _e301 = shift;
    let _e303 = shift;
    let _e305 = cam;
    let _e310 = cam;
    trail = (_e301.xy - ((_e303.z * _e305.xy) / vec2(min(-0.1f, _e310.z))));
    let _e317 = trail;
    span = length(_e317);
    let _e320 = span;
    if (_e320 < 0.00001f) {
        local_10 = vec2<f32>(0f, 1f);
    } else {
        let _e326 = trail;
        let _e327 = span;
        local_10 = (_e326 / vec2(_e327));
    }
    let _e331 = local_10;
    axis = _e331;
    let _e333 = radius;
    let _e334 = cam;
    w = max(_e333, (-(_e334.z) * 0.00113f));
    let _e341 = position_1;
    corner = _e341.xy;
    let _e344 = cam;
    let _e346 = cam;
    let _e348 = axis;
    let _e349 = w;
    let _e350 = span;
    let _e351 = spread;
    let _e355 = corner;
    let _e358 = w;
    let _e359 = axis;
    let _e361 = axis;
    let _e366 = corner;
    let _e370 = (_e346.xy + (((_e348 * (_e349 + (_e350 * _e351))) * _e355.y) + ((_e358 * vec2<f32>(_e359.y, -(_e361.x))) * _e366.x)));
    cam.x = _e370.x;
    cam.y = _e370.y;
    let _e375 = corner;
    uvDrop = _e375;
    let _e376 = alpha;
    let _e378 = radius;
    let _e379 = w;
    let _e383 = rain;
    if _e383 {
        local_11 = 1.72f;
    } else {
        local_11 = 5f;
    }
    let _e387 = local_11;
    let _e388 = cam;
    alpha = (_e376 * (min(1f, (_e378 / _e379)) * smoothstep(0.52f, _e387, -(_e388.z))));
    let _e394 = color_1;
    let _e397 = grDay;
    let _e401 = grFlash;
    let _e404 = (_e394 * ((0.35f + (0.65f * _e397)) + (0.52f * _e401)));
    let _e405 = alpha;
    let _e406 = grFade;
    let _e408 = grMotion;
    tintDrop = vec4<f32>(_e404.x, _e404.y, _e404.z, ((_e405 * _e406) * _e408));
    let _e415 = projectionMatrix;
    let _e416 = cam;
    gl_Position = (_e415 * _e416);
    return;
}

fn main_1() {
    let _e58 = pv_uniforms;
    grFog = _e58.pv_grFog;
    let _e60 = pv_uniforms;
    grWeather = _e60.pv_grWeather;
    let _e62 = pv_uniforms;
    grSun = _e62.pv_grSun;
    let _e64 = pv_uniforms;
    grHaze = _e64.pv_grHaze;
    let _e66 = pv_uniforms;
    grTime = _e66.pv_grTime;
    let _e68 = pv_uniforms;
    grDay = _e68.pv_grDay;
    let _e70 = pv_uniforms;
    grFlash = _e70.pv_grFlash;
    let _e72 = pv_uniforms;
    grKind = _e72.pv_grKind;
    let _e74 = pv_uniforms;
    grMotion = _e74.pv_grMotion;
    let _e76 = pv_uniforms;
    grFade = _e76.pv_grFade;
    let _e78 = pv_uniforms;
    grCloud = _e78.pv_grCloud;
    let _e80 = pv_uniforms;
    grTerrain = _e80.pv_grTerrain;
    let _e82 = pv_uniforms;
    modelMatrix = _e82.pv_modelMatrix;
    let _e84 = pv_uniforms;
    modelViewMatrix = _e84.pv_modelViewMatrix;
    let _e86 = pv_uniforms;
    projectionMatrix = _e86.pv_projectionMatrix;
    let _e88 = pv_uniforms;
    cameraPosition = _e88.pv_cameraPosition;
    pv_main();
    let _e91 = gl_Position;
    let _e93 = gl_Position;
    gl_Position.z = ((_e91.z + _e93.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) spraySeed: vec4<f32>, @location(1) position: vec3<f32>, @location(2) color: vec3<f32>) -> VertexOutput {
    spraySeed_1 = spraySeed;
    position_1 = position;
    color_2 = color;
    main_1();
    let _e88 = uvDrop;
    let _e90 = tintDrop;
    let _e92 = dust;
    let _e94 = gl_Position;
    return VertexOutput(_e88, _e90, _e92, _e94);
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
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_cameraPosition: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvDrop_1: vec2<f32>;
var<private> tintDrop_1: vec4<f32>;
var<private> dust_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var r: f32;
    var alpha: f32;

    let _e37 = uvDrop_1;
    let _e38 = uvDrop_1;
    r = dot(_e37, _e38);
    let _e41 = r;
    if (_e41 >= 1f) {
        discard;
    }
    let _e45 = r;
    alpha = (1f - _e45);
    let _e48 = dust_1;
    if (_e48 > 0.5f) {
        let _e51 = alpha;
        let _e52 = alpha;
        let _e55 = uvDrop_1;
        let _e60 = uvDrop_1;
        alpha = (_e51 * (_e52 * (1f + (0.21f * sin(((_e55.x * 10f) + (0.76f * sin((_e60.y * 10f)))))))));
    }
    let _e72 = tintDrop_1;
    let _e73 = _e72.xyz;
    let _e74 = tintDrop_1;
    let _e76 = alpha;
    pv_fragColor = vec4<f32>(_e73.x, _e73.y, _e73.z, (_e74.w * _e76));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvDrop: vec2<f32>, @location(1) tintDrop: vec4<f32>, @location(2) dust: f32) -> FragmentOutput {
    uvDrop_1 = uvDrop;
    tintDrop_1 = tintDrop;
    dust_1 = dust;
    main_1();
    let _e48 = pv_fragColor;
    return FragmentOutput(_e48);
}
`,attributes:[{name:`spraySeed`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`color`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`grFog`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`grSun`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:64,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:68,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:72,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`grCloud`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:88,stride:4,columns:1,rows:1,kind:`float`},{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:160,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:224,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:288,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:304,textures:[],points:!1};export{e as default};