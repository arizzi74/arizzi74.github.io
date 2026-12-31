var e={label:`event-planet`,vertex:`struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_sunlight: vec3<f32>,
    pv_eclipse: f32,
    pv_kind: f32,
    pv_spin: f32,
    pv_eye: vec3<f32>,
    pv_rock: u32,
}

struct VertexOutput {
    @location(0) worldN: vec3<f32>,
    @location(1) coord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> worldN: vec3<f32>;
var<private> coord: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e27 = modelMatrix;
    let _e37 = normal_1;
    worldN = normalize((mat3x3<f32>(_e27[0].xyz, _e27[1].xyz, _e27[2].xyz) * _e37));
    let _e40 = uv_1;
    coord = _e40;
    let _e42 = projectionMatrix;
    let _e43 = modelViewMatrix;
    let _e45 = position_1;
    gl_Position = ((_e42 * _e43) * vec4<f32>(_e45.x, _e45.y, _e45.z, 1f));
    return;
}

fn main_1() {
    let _e28 = pv_uniforms;
    modelMatrix = _e28.pv_modelMatrix;
    let _e30 = pv_uniforms;
    modelViewMatrix = _e30.pv_modelViewMatrix;
    let _e32 = pv_uniforms;
    projectionMatrix = _e32.pv_projectionMatrix;
    pv_main();
    let _e35 = gl_Position;
    let _e37 = gl_Position;
    gl_Position.z = ((_e35.z + _e37.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    uv_1 = uv;
    main_1();
    let _e42 = worldN;
    let _e44 = coord;
    let _e46 = gl_Position;
    return VertexOutput(_e42, _e44, _e46);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_sunlight: vec3<f32>,
    pv_eclipse: f32,
    pv_kind: f32,
    pv_spin: f32,
    pv_eye: vec3<f32>,
    pv_rock: u32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sunlight: vec3<f32>;
var<private> eclipse: f32;
var<private> kind: f32;
var<private> spin: f32;
var<private> eye: vec3<f32>;
var<private> rock: bool;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_surface_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_surface_sampler: sampler;
@group(0) @binding(3)
var pv_clouds_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_clouds_sampler: sampler;
@group(0) @binding(5)
var pv_noiseMap_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_noiseMap_sampler: sampler;
var<private> worldN_1: vec3<f32>;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn grain(q: vec2<f32>) -> f32 {
    var q_1: vec2<f32>;
    var a: vec2<f32>;
    var p: vec2<f32>;

    q_1 = q;
    let _e36 = q_1;
    a = floor(_e36);
    let _e39 = q_1;
    p = fract(_e39);
    let _e42 = a;
    let _e43 = p;
    let _e44 = p;
    let _e48 = p;
    let _e61 = textureSampleLevel(pv_noiseMap_texture, pv_noiseMap_sampler, (((_e42 + ((_e43 * _e44) * (vec2(3f) - (2f * _e48)))) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e61.x;
}

fn pv_main() {
    var n: vec3<f32>;
    var v: vec3<f32>;
    var day: f32;
    var limb: f32;
    var uv: vec2<f32>;
    var albedo: vec3<f32>;
    var atm: f32 = 0f;
    var g: f32;
    var cloudsMask: f32;
    var bands: f32;
    var direct: vec3<f32>;
    var local: vec3<f32>;
    var ambient: vec3<f32>;
    var light: vec3<f32>;
    var local_1: vec3<f32>;
    var haze: vec3<f32>;
    var air: f32;

    let _e34 = worldN_1;
    n = normalize(_e34);
    let _e37 = eye;
    v = normalize(_e37);
    let _e40 = n;
    let _e41 = sunlight;
    day = dot(_e40, _e41);
    let _e45 = n;
    let _e46 = v;
    limb = (1f - clamp(dot(_e45, _e46), 0f, 1f));
    let _e53 = coord_1;
    let _e54 = spin;
    uv = (_e53 + vec2<f32>(_e54, 0f));
    let _e59 = uv;
    let _e60 = textureSample(pv_surface_texture, pv_surface_sampler, _e59);
    albedo = _e60.xyz;
    let _e65 = rock;
    if _e65 {
        {
            let _e67 = coord_1;
            let _e70 = grain((_e67 * 29f));
            let _e73 = coord_1;
            let _e76 = grain((_e73 * 65f));
            let _e80 = coord_1;
            let _e83 = grain((_e80 * 134f));
            g = (((0.58f * _e70) + (0.28f * _e76)) + (0.14f * _e83));
            let _e92 = g;
            let _e96 = coord_1;
            let _e99 = grain((_e96 * 391f));
            albedo = ((vec3<f32>(0.69f, 0.58f, 0.48f) * (0.34f + _e92)) + vec3((0.23f * (_e99 - 0.5f))));
        }
    } else {
        let _e105 = kind;
        if (_e105 == 1f) {
            {
                let _e108 = uv;
                let _e109 = spin;
                let _e115 = textureSample(pv_clouds_texture, pv_clouds_sampler, (_e108 + vec2<f32>((_e109 * 0.22f), 0f)));
                cloudsMask = _e115.x;
                let _e118 = albedo;
                let _e129 = cloudsMask;
                albedo = mix((_e118 * vec3<f32>(1f, 1.05f, 1.12f)), vec3<f32>(0.91f, 0.947f, 0.96f), vec3((0.87f * _e129)));
                let _e133 = albedo;
                let _e139 = n;
                let _e140 = sunlight;
                let _e141 = v;
                let _e151 = albedo;
                let _e153 = albedo;
                albedo = (_e133 + ((vec3<f32>(0.66f, 0.7f, 0.8f) * pow(max(0f, dot(_e139, normalize((_e140 + _e141)))), 126f)) * smoothstep(0.02f, 0.25f, (_e151.z - _e153.x))));
                atm = 1f;
            }
        } else {
            let _e160 = kind;
            if (_e160 == 2f) {
                {
                    let _e163 = albedo;
                    albedo = (_e163 * vec3<f32>(0.98f, 0.94f, 0.87f));
                    atm = 0.52f;
                }
            } else {
                let _e170 = kind;
                if (_e170 == 3f) {
                    {
                        let _e173 = coord_1;
                        let _e179 = grain(vec2<f32>((_e173.y * 128f), 0.62f));
                        let _e181 = coord_1;
                        let _e184 = grain((_e181 * 581f));
                        bands = (_e179 + (0.25f * _e184));
                        let _e194 = bands;
                        albedo = (vec3<f32>(0.89f, 0.73f, 0.51f) * (0.78f + (0.36f * _e194)));
                        atm = 0.64f;
                    }
                }
            }
        }
    }
    let _e204 = day;
    direct = ((vec3<f32>(1f, 0.98f, 0.93f) * pow(max(0f, _e204), 0.64f)) * 1.01f);
    let _e212 = rock;
    if _e212 {
        local = vec3<f32>(0.086f, 0.112f, 0.147f);
    } else {
        local = vec3<f32>(0.123f, 0.172f, 0.252f);
    }
    let _e222 = local;
    ambient = _e222;
    let _e224 = rock;
    let _e226 = kind;
    if (!(_e224) && (_e226 == 2f)) {
        let _e230 = ambient;
        let _e239 = day;
        ambient = (_e230 + (vec3<f32>(0.12f, 0.106f, 0.08f) * (1f - smoothstep(-0.4f, 0.51f, _e239))));
    }
    let _e244 = albedo;
    let _e245 = ambient;
    let _e246 = direct;
    let _e248 = eclipse;
    light = (_e244 * (_e245 + (_e246 * (1f - _e248))));
    let _e254 = kind;
    if (_e254 == 1f) {
        local_1 = vec3<f32>(0.14f, 0.55f, 1.1f);
    } else {
        local_1 = vec3<f32>(1f, 0.75f, 0.52f);
    }
    let _e266 = local_1;
    haze = _e266;
    let _e268 = atm;
    let _e270 = limb;
    let _e275 = limb;
    air = (_e268 * ((0.26f * pow(_e270, 2.4f)) + (0.79f * pow(_e275, 9.1f))));
    let _e282 = light;
    let _e283 = haze;
    let _e284 = air;
    let _e290 = day;
    let _e295 = eclipse;
    light = (_e282 + (((_e283 * _e284) * (0.21f + smoothstep(-0.4f, 0.74f, _e290))) * (1f - _e295)));
    let _e299 = light;
    let _e304 = limb;
    let _e309 = eclipse;
    light = (_e299 + ((vec3<f32>(0.12f, 0.2f, 0.26f) * pow(_e304, 6f)) * (1f - _e309)));
    let _e313 = light;
    let _e318 = max(_e313, vec3<f32>(0.003f, 0.004f, 0.012f));
    pv_fragColor = vec4<f32>(_e318.x, _e318.y, _e318.z, 1f);
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    sunlight = _e34.pv_sunlight;
    let _e36 = pv_uniforms;
    eclipse = _e36.pv_eclipse;
    let _e38 = pv_uniforms;
    kind = _e38.pv_kind;
    let _e40 = pv_uniforms;
    spin = _e40.pv_spin;
    let _e42 = pv_uniforms;
    eye = _e42.pv_eye;
    let _e44 = pv_uniforms;
    rock = (_e44.pv_rock != 0u);
    pv_main();
    return;
}

@fragment
fn main(@location(0) worldN: vec3<f32>, @location(1) coord: vec2<f32>) -> FragmentOutput {
    worldN_1 = worldN;
    coord_1 = coord;
    main_1();
    let _e54 = pv_fragColor;
    return FragmentOutput(_e54);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`uv`,type:`vec2`,size:2,location:2,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`sunlight`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`eclipse`,type:`float`,count:1,array:!1,offset:204,stride:4,columns:1,rows:1,kind:`float`},{name:`kind`,type:`float`,count:1,array:!1,offset:208,stride:4,columns:1,rows:1,kind:`float`},{name:`spin`,type:`float`,count:1,array:!1,offset:212,stride:4,columns:1,rows:1,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`rock`,type:`bool`,count:1,array:!1,offset:236,stride:4,columns:1,rows:1,kind:`bool`}],uniformByteLength:240,textures:[{name:`surface`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`clouds`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`noiseMap`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};