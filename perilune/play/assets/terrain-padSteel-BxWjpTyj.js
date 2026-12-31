var e={label:`terrain-padSteel`,vertex:`struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_yardHaze: vec3<f32>,
    pv_yardNight: f32,
    pv_yardFlash: f32,
    pv_yardTime: f32,
    pv_terrainColor: vec4<f32>,
    pv_terrainProperties: vec4<f32>,
    pv_terrainShadowParams: vec4<f32>,
    pv_terrainLightCounts: vec4<f32>,
    pv_terrainAmbient: vec4<f32>,
    pv_terrainShadowMatrix: mat4x4<f32>,
    pv_terrainDirections: array<vec4<f32>, 8>,
    pv_terrainHemisphere: array<vec4<f32>, 6>,
    pv_terrainLamps: array<vec4<f32>, 24>,
    pv_viewMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vLamp: f32,
    @location(1) vMetal: vec3<f32>,
    @location(2) vNormal: vec3<f32>,
    @location(3) vViewPosition: vec3<f32>,
    @location(4) surfaceWorld: vec3<f32>,
    @location(5) surfaceColor: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vLamp: f32;
var<private> vMetal: vec3<f32>;
var<private> vNormal: vec3<f32>;
var<private> vViewPosition: vec3<f32>;
var<private> surfaceWorld: vec3<f32>;
var<private> surfaceColor: vec3<f32>;
var<private> luminous_1: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> color_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var objectNormal: vec3<f32>;
    var transformed: vec3<f32>;
    var localPosition: vec4<f32>;
    var projectedPosition: vec4<f32>;

    let _e51 = normal_1;
    objectNormal = _e51;
    let _e53 = position_1;
    transformed = _e53;
    let _e55 = luminous_1;
    vLamp = _e55;
    let _e56 = position_1;
    vMetal = _e56;
    let _e57 = transformed;
    localPosition = vec4<f32>(_e57.x, _e57.y, _e57.z, 1f);
    surfaceColor = vec3(1f);
    let _e66 = color_1;
    surfaceColor = _e66;
    let _e67 = modelViewMatrix;
    let _e68 = localPosition;
    projectedPosition = (_e67 * _e68);
    let _e71 = normalMatrix;
    let _e72 = objectNormal;
    vNormal = normalize((_e71 * _e72));
    let _e75 = projectedPosition;
    vViewPosition = -(_e75.xyz);
    let _e78 = modelMatrix;
    let _e79 = localPosition;
    surfaceWorld = (_e78 * _e79).xyz;
    let _e83 = projectionMatrix;
    let _e84 = projectedPosition;
    gl_Position = (_e83 * _e84);
    return;
}

fn main_1() {
    let _e52 = pv_uniforms;
    modelMatrix = _e52.pv_modelMatrix;
    let _e54 = pv_uniforms;
    modelViewMatrix = _e54.pv_modelViewMatrix;
    let _e56 = pv_uniforms;
    projectionMatrix = _e56.pv_projectionMatrix;
    let _e58 = pv_uniforms;
    normalMatrix = _e58.pv_normalMatrix;
    pv_main();
    let _e61 = gl_Position;
    let _e63 = gl_Position;
    gl_Position.z = ((_e61.z + _e63.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) luminous: f32, @location(1) position: vec3<f32>, @location(2) normal: vec3<f32>, @location(3) color: vec3<f32>) -> VertexOutput {
    luminous_1 = luminous;
    position_1 = position;
    normal_1 = normal;
    color_1 = color;
    main_1();
    let _e74 = vLamp;
    let _e76 = vMetal;
    let _e78 = vNormal;
    let _e80 = vViewPosition;
    let _e82 = surfaceWorld;
    let _e84 = surfaceColor;
    let _e86 = gl_Position;
    return VertexOutput(_e74, _e76, _e78, _e80, _e82, _e84, _e86);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_yardHaze: vec3<f32>,
    pv_yardNight: f32,
    pv_yardFlash: f32,
    pv_yardTime: f32,
    pv_terrainColor: vec4<f32>,
    pv_terrainProperties: vec4<f32>,
    pv_terrainShadowParams: vec4<f32>,
    pv_terrainLightCounts: vec4<f32>,
    pv_terrainAmbient: vec4<f32>,
    pv_terrainShadowMatrix: mat4x4<f32>,
    pv_terrainDirections: array<vec4<f32>, 8>,
    pv_terrainHemisphere: array<vec4<f32>, 6>,
    pv_terrainLamps: array<vec4<f32>, 24>,
    pv_viewMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> yardHaze: vec3<f32>;
var<private> yardNight: f32;
var<private> yardFlash: f32;
var<private> yardTime: f32;
var<private> terrainColor: vec4<f32>;
var<private> terrainProperties: vec4<f32>;
var<private> terrainShadowParams: vec4<f32>;
var<private> terrainLightCounts: vec4<f32>;
var<private> terrainAmbient: vec4<f32>;
var<private> terrainShadowMatrix: mat4x4<f32>;
var<private> terrainDirections: array<vec4<f32>, 8>;
var<private> terrainHemisphere: array<vec4<f32>, 6>;
var<private> terrainLamps: array<vec4<f32>, 24>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_yardNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_yardNoise_sampler: sampler;
@group(0) @binding(3)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(4)
var pv_terrainShadowMap_sampler: sampler;
var<private> vLamp_1: f32;
var<private> vMetal_1: vec3<f32>;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e64 = value_1;
    let _e65 = dpdy(_e64);
    return -(_e65);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e64 = value_3;
    let _e65 = dpdy(_e64);
    return -(_e65);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e64 = value_5;
    let _e65 = dpdy(_e64);
    return -(_e65);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e64 = value_7;
    let _e65 = dpdy(_e64);
    return -(_e65);
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e66 = vector_1;
    let _e72 = matrix_1;
    return normalize((vec4<f32>(_e66.x, _e66.y, _e66.z, 0f) * _e72).xyz);
}

fn terrainShadow(p: vec3<f32>, n: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;
    var n_1: vec3<f32>;
    var projected: vec4<f32>;
    var q: vec3<f32>;
    var uv: vec2<f32>;
    var reference: f32;
    var size: vec2<i32>;
    var maximum: vec2<i32>;
    var centre: vec2<f32>;
    var zoom: f32;
    var shadow: f32 = 0f;
    var y: i32 = -1i;
    var x: i32;
    var tap: vec2<i32>;
    var stored: f32;

    p_1 = p;
    n_1 = n;
    let _e66 = terrainShadowParams;
    let _e70 = terrainProperties;
    if ((_e66.w < 0.5f) || (_e70.w < 0.5f)) {
        return 1f;
    }
    let _e76 = terrainShadowMatrix;
    let _e77 = p_1;
    let _e78 = n_1;
    let _e79 = terrainShadowParams;
    let _e82 = (_e77 + (_e78 * _e79.y));
    projected = (_e76 * vec4<f32>(_e82.x, _e82.y, _e82.z, 1f));
    let _e90 = projected;
    let _e92 = projected;
    q = (_e90.xyz / vec3(_e92.w));
    let _e103 = q;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e103.xy));
    let _e108 = projected;
    let _e112 = q;
    let _e117 = q;
    let _e122 = uv;
    let _e128 = uv;
    if (((((_e108.w <= 0f) || (_e112.z <= 0f)) || (_e117.z >= 1f)) || any((_e122 < vec2(0f)))) || any((_e128 > vec2(1f)))) {
        return 1f;
    }
    let _e135 = q;
    let _e137 = terrainShadowParams;
    reference = (_e135.z + _e137.x);
    let _e142 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e142);
    let _e145 = size;
    maximum = (_e145 - vec2(1i));
    let _e150 = uv;
    let _e151 = size;
    centre = (_e150 * vec2<f32>(_e151));
    let _e156 = terrainShadowParams;
    zoom = max(0.58f, _e156.z);
    loop {
        let _e165 = y;
        if !((_e165 <= 1i)) {
            break;
        }
        x = -1i;
        loop {
            let _e175 = x;
            if !((_e175 <= 1i)) {
                break;
            }
            {
                let _e182 = centre;
                let _e183 = zoom;
                let _e184 = x;
                let _e185 = y;
                let _e194 = maximum;
                tap = clamp(vec2<i32>((_e182 + (_e183 * vec2<f32>(f32(_e184), f32(_e185))))), vec2(0i), _e194);
                let _e197 = tap;
                let _e199 = terrainDepthLoad( _e197, 0i);
                stored = _e199.x;
                let _e202 = shadow;
                let _e203 = reference;
                let _e204 = stored;
                shadow = (_e202 + step(_e203, _e204));
            }
            continuing {
                let _e179 = x;
                x = (_e179 + 1i);
            }
        }
        continuing {
            let _e169 = y;
            y = (_e169 + 1i);
        }
    }
    let _e207 = shadow;
    return (_e207 / 9f);
}

fn surfaceBRDF(n_2: vec3<f32>, v: vec3<f32>, l: vec3<f32>, color: vec3<f32>, rough: f32, metal: f32) -> vec3<f32> {
    var n_3: vec3<f32>;
    var v_1: vec3<f32>;
    var l_1: vec3<f32>;
    var color_1: vec3<f32>;
    var rough_1: f32;
    var metal_1: f32;
    var nl: f32;
    var nv: f32;
    var h: vec3<f32>;
    var nh: f32;
    var vh: f32;
    var alpha: f32;
    var a2_: f32;
    var d: f32;
    var D: f32;
    var G: f32;
    var f0_: vec3<f32>;
    var F: vec3<f32>;

    n_3 = n_2;
    v_1 = v;
    l_1 = l;
    color_1 = color;
    rough_1 = rough;
    metal_1 = metal;
    let _e75 = n_3;
    let _e76 = l_1;
    nl = max(0f, dot(_e75, _e76));
    let _e81 = n_3;
    let _e82 = v_1;
    nv = max(0.0001f, dot(_e81, _e82));
    let _e86 = l_1;
    let _e87 = v_1;
    h = normalize((_e86 + _e87));
    let _e92 = n_3;
    let _e93 = h;
    nh = max(0f, dot(_e92, _e93));
    let _e97 = v_1;
    let _e98 = h;
    vh = clamp(dot(_e97, _e98), 0f, 1f);
    let _e104 = rough_1;
    let _e105 = rough_1;
    alpha = (_e104 * _e105);
    let _e108 = alpha;
    let _e109 = alpha;
    a2_ = (_e108 * _e109);
    let _e112 = nh;
    let _e113 = nh;
    let _e115 = a2_;
    d = (((_e112 * _e113) * (_e115 - 1f)) + 1f);
    let _e122 = a2_;
    let _e125 = d;
    let _e127 = d;
    D = (_e122 / max(0.0000001f, ((3.1415927f * _e125) * _e127)));
    let _e134 = nl;
    let _e135 = nv;
    let _e136 = nv;
    let _e139 = a2_;
    let _e142 = a2_;
    let _e146 = nv;
    let _e147 = nl;
    let _e148 = nl;
    let _e151 = a2_;
    let _e154 = a2_;
    G = (0.5f / max(0.000001f, ((_e134 * sqrt((((_e135 * _e136) * (1f - _e139)) + _e142))) + (_e146 * sqrt((((_e147 * _e148) * (1f - _e151)) + _e154))))));
    let _e164 = color_1;
    let _e165 = metal_1;
    f0_ = mix(vec3(0.04f), _e164, vec3(_e165));
    let _e169 = f0_;
    let _e171 = f0_;
    let _e175 = vh;
    F = (_e169 + ((vec3(1f) - _e171) * pow((1f - _e175), 5f)));
    let _e182 = nl;
    let _e183 = D;
    let _e184 = G;
    let _e186 = F;
    let _e188 = color_1;
    let _e190 = metal_1;
    return (_e182 * (((_e183 * _e184) * _e186) + (_e188 * ((1f - _e190) * 0.3183099f))));
}

fn terrainLighting(world: vec3<f32>, N: vec3<f32>, V: vec3<f32>, color_2: vec3<f32>, rough_2: f32, metal_2: f32) -> vec3<f32> {
    var world_1: vec3<f32>;
    var N_1: vec3<f32>;
    var V_1: vec3<f32>;
    var color_3: vec3<f32>;
    var rough_3: f32;
    var metal_3: f32;
    var indirect: vec3<f32>;
    var i: i32 = 0i;
    var offset: i32;
    var up: f32;
    var light: vec3<f32>;
    var i_1: i32 = 0i;
    var offset_1: i32;
    var source: vec4<f32>;
    var local: f32;
    var exposure: f32;
    var i_2: i32 = 0i;
    var offset_2: i32;
    var source_1: vec4<f32>;
    var emission: vec4<f32>;
    var axis: vec4<f32>;
    var ray: vec3<f32>;
    var distance_: f32;
    var L: vec3<f32>;
    var exposure_1: f32;
    var q_1: f32;
    var decline: f32;
    var a: f32;

    world_1 = world;
    N_1 = N;
    V_1 = V;
    color_3 = color_2;
    rough_3 = rough_2;
    metal_3 = metal_2;
    let _e74 = terrainAmbient;
    indirect = _e74.xyz;
    loop {
        let _e79 = i;
        let _e80 = terrainLightCounts;
        if !((_e79 < i32(_e80.y))) {
            break;
        }
        {
            let _e88 = i;
            offset = (_e88 * 3i);
            let _e94 = N_1;
            let _e95 = offset;
            let _e97 = terrainHemisphere[_e95];
            up = (0.5f + (0.5f * dot(_e94, _e97.xyz)));
            let _e103 = indirect;
            let _e104 = offset;
            let _e108 = terrainHemisphere[(_e104 + 2i)];
            let _e110 = offset;
            let _e114 = terrainHemisphere[(_e110 + 1i)];
            let _e116 = up;
            indirect = (_e103 + mix(_e108.xyz, _e114.xyz, vec3(_e116)));
        }
        continuing {
            let _e85 = i;
            i = (_e85 + 1i);
        }
    }
    let _e120 = indirect;
    let _e121 = color_3;
    let _e124 = metal_3;
    light = ((_e120 * _e121) * ((1f - _e124) * 0.3183099f));
    loop {
        let _e132 = i_1;
        let _e133 = terrainLightCounts;
        if !((_e132 < i32(_e133.x))) {
            break;
        }
        {
            let _e141 = i_1;
            offset_1 = (_e141 * 2i);
            let _e145 = offset_1;
            let _e147 = terrainDirections[_e145];
            source = _e147;
            let _e149 = source;
            if (_e149.w > 0.5f) {
                let _e153 = world_1;
                let _e154 = N_1;
                let _e155 = terrainShadow(_e153, _e154);
                local = _e155;
            } else {
                local = 1f;
            }
            let _e158 = local;
            exposure = _e158;
            let _e160 = light;
            let _e161 = N_1;
            let _e162 = V_1;
            let _e163 = source;
            let _e165 = color_3;
            let _e166 = rough_3;
            let _e167 = metal_3;
            let _e168 = surfaceBRDF(_e161, _e162, _e163.xyz, _e165, _e166, _e167);
            let _e169 = offset_1;
            let _e173 = terrainDirections[(_e169 + 1i)];
            let _e176 = exposure;
            light = (_e160 + ((_e168 * _e173.xyz) * _e176));
        }
        continuing {
            let _e138 = i_1;
            i_1 = (_e138 + 1i);
        }
    }
    loop {
        let _e181 = i_2;
        let _e182 = terrainLightCounts;
        if !((_e181 < i32(_e182.z))) {
            break;
        }
        {
            let _e190 = i_2;
            offset_2 = (_e190 * 4i);
            let _e194 = offset_2;
            let _e196 = terrainLamps[_e194];
            source_1 = _e196;
            let _e198 = offset_2;
            let _e202 = terrainLamps[(_e198 + 1i)];
            emission = _e202;
            let _e204 = offset_2;
            let _e208 = terrainLamps[(_e204 + 2i)];
            axis = _e208;
            let _e210 = source_1;
            let _e212 = world_1;
            ray = (_e210.xyz - _e212);
            let _e216 = ray;
            distance_ = max(0.00001f, length(_e216));
            let _e220 = ray;
            let _e221 = distance_;
            L = (_e220 / vec3(_e221));
            let _e227 = distance_;
            let _e228 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e227, _e228.w)));
            let _e234 = source_1;
            if (_e234.w > 0f) {
                {
                    let _e238 = distance_;
                    let _e239 = source_1;
                    q_1 = (_e238 / _e239.w);
                    let _e245 = q_1;
                    let _e246 = q_1;
                    let _e248 = q_1;
                    let _e250 = q_1;
                    decline = max(0f, (1f - (((_e245 * _e246) * _e248) * _e250)));
                    let _e255 = exposure_1;
                    let _e256 = decline;
                    let _e257 = decline;
                    exposure_1 = (_e255 * (_e256 * _e257));
                }
            }
            let _e260 = axis;
            if (_e260.w >= -1f) {
                {
                    let _e265 = L;
                    let _e266 = axis;
                    let _e269 = axis;
                    let _e273 = offset_2;
                    let _e277 = terrainLamps[(_e273 + 3i)];
                    let _e279 = axis;
                    a = clamp(((dot(_e265, _e266.xyz) - _e269.w) / max(0.00001f, (_e277.x - _e279.w))), 0f, 1f);
                    let _e288 = exposure_1;
                    let _e289 = a;
                    let _e290 = a;
                    let _e294 = a;
                    exposure_1 = (_e288 * ((_e289 * _e290) * (3f - (2f * _e294))));
                }
            }
            let _e299 = light;
            let _e300 = N_1;
            let _e301 = V_1;
            let _e302 = L;
            let _e303 = color_3;
            let _e304 = rough_3;
            let _e305 = metal_3;
            let _e306 = surfaceBRDF(_e300, _e301, _e302, _e303, _e304, _e305);
            let _e307 = emission;
            let _e310 = exposure_1;
            light = (_e299 + ((_e306 * _e307.xyz) * _e310));
        }
        continuing {
            let _e187 = i_2;
            i_2 = (_e187 + 1i);
        }
    }
    let _e313 = light;
    return _e313;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var surface: vec2<f32>;
    var grime: vec2<f32>;
    var stain: f32;
    var roughnessFactor: f32;
    var normal: vec3<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var pulse: f32 = 1f;
    var wash: f32;
    var bright: f32;
    var tower: f32;
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;
    var air: f32;

    let _e62 = terrainColor;
    let _e64 = surfaceColor_1;
    let _e65 = (_e62.xyz * _e64);
    let _e66 = terrainColor;
    diffuseColor = vec4<f32>(_e65.x, _e65.y, _e65.z, _e66.w);
    let _e73 = vMetal_1;
    let _e75 = vMetal_1;
    surface = (_e73.xz + (_e75.y * vec2<f32>(0.33f, -0.74f)));
    let _e84 = surface;
    let _e87 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (_e84 * 0.018f));
    grime = (_e87.xy - vec2(0.5f));
    let _e93 = vMetal_1;
    let _e96 = vMetal_1;
    let _e103 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, ((_e93.xz + vec2((0.067f * _e96.y))) * 0.0025f));
    stain = (_e103.x - 0.5f);
    let _e108 = diffuseColor;
    let _e110 = diffuseColor;
    let _e114 = grime;
    let _e119 = grime;
    let _e124 = stain;
    let _e127 = (_e110.xyz * (((1f + (0.129f * _e114.x)) + (0.102f * _e119.y)) + (0.175f * _e124)));
    diffuseColor.x = _e127.x;
    diffuseColor.y = _e127.y;
    diffuseColor.z = _e127.z;
    let _e134 = terrainProperties;
    roughnessFactor = _e134.x;
    let _e137 = vNormal_1;
    normal = normalize(_e137);
    let _e145 = vLamp_1;
    if (_e145 > 5f) {
        let _e153 = yardTime;
        pulse = (0.21f + (0.79f * smoothstep(-0.57f, 0.82f, sin((_e153 * 3.1f)))));
    }
    let _e160 = totalEmissiveRadiance;
    let _e161 = surfaceColor_1;
    let _e163 = vLamp_1;
    let _e165 = pulse;
    let _e169 = yardNight;
    totalEmissiveRadiance = (_e160 + (((_e161.xyz * _e163) * _e165) * (0.46f + (0.76f * _e169))));
    let _e176 = yardNight;
    wash = smoothstep(0.04f, 1f, _e176);
    let _e181 = vMetal_1;
    bright = pow((0.5f + (0.5f * cos(((_e181.y - 33f) * 0.4553f)))), 4f);
    let _e196 = vMetal_1;
    tower = (1f - smoothstep(8f, 25f, length(_e196.xz)));
    let _e202 = totalEmissiveRadiance;
    let _e203 = wash;
    let _e206 = tower;
    let _e210 = bright;
    let _e212 = tower;
    let _e216 = diffuseColor;
    totalEmissiveRadiance = (_e202 + (((_e203 * ((0.024f + (0.041f * _e206)) + ((0.29f * _e210) * _e212))) * _e216.xyz) * vec3<f32>(0.97f, 0.85f, 0.68f)));
    let _e225 = normal;
    let _e226 = viewMatrix;
    let _e227 = inverseTransformDirection(_e225, _e226);
    lightingNormal = _e227;
    let _e229 = vViewPosition_1;
    let _e230 = viewMatrix;
    let _e231 = inverseTransformDirection(_e229, _e230);
    toEye = _e231;
    let _e233 = vNormal_1;
    let _e234 = dpdx(_e233);
    let _e236 = vNormal_1;
    let _e237 = pv_dFdy_2(_e236);
    dxy = max(abs(_e234), abs(_e237));
    let _e242 = roughnessFactor;
    let _e244 = dxy;
    let _e246 = dxy;
    let _e248 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e242) + max(_e244.x, max(_e246.y, _e248.z))), 0.0525f, 1f);
    let _e256 = totalEmissiveRadiance;
    let _e257 = surfaceWorld_1;
    let _e258 = lightingNormal;
    let _e259 = toEye;
    let _e260 = diffuseColor;
    let _e262 = roughnessFactor;
    let _e263 = terrainProperties;
    let _e265 = terrainLighting(_e257, _e258, _e259, _e260.xyz, _e262, _e263.y);
    outgoingLight = (_e256 + _e265);
    let _e272 = vViewPosition_1;
    air = (1f - exp((-0.00016f * max(0f, (length(_e272) - 105f)))));
    let _e281 = outgoingLight;
    let _e282 = yardHaze;
    let _e284 = air;
    outgoingLight = mix(_e281, _e282, vec3(min(0.94f, _e284)));
    let _e288 = outgoingLight;
    let _e289 = diffuseColor;
    pv_fragColor = vec4<f32>(_e288.x, _e288.y, _e288.z, _e289.w);
    return;
}

fn main_1() {
    let _e62 = pv_uniforms;
    yardHaze = _e62.pv_yardHaze;
    let _e64 = pv_uniforms;
    yardNight = _e64.pv_yardNight;
    let _e66 = pv_uniforms;
    yardFlash = _e66.pv_yardFlash;
    let _e68 = pv_uniforms;
    yardTime = _e68.pv_yardTime;
    let _e70 = pv_uniforms;
    terrainColor = _e70.pv_terrainColor;
    let _e72 = pv_uniforms;
    terrainProperties = _e72.pv_terrainProperties;
    let _e74 = pv_uniforms;
    terrainShadowParams = _e74.pv_terrainShadowParams;
    let _e76 = pv_uniforms;
    terrainLightCounts = _e76.pv_terrainLightCounts;
    let _e78 = pv_uniforms;
    terrainAmbient = _e78.pv_terrainAmbient;
    let _e80 = pv_uniforms;
    terrainShadowMatrix = _e80.pv_terrainShadowMatrix;
    let _e87 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e87;
    let _e93 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e93;
    let _e99 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e99;
    let _e105 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e105;
    let _e111 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e111;
    let _e117 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e117;
    let _e123 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e123;
    let _e129 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e129;
    let _e135 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e135;
    let _e141 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e141;
    let _e147 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e147;
    let _e153 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e153;
    let _e159 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e159;
    let _e165 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e165;
    let _e171 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e171;
    let _e177 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e177;
    let _e183 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e183;
    let _e189 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e189;
    let _e195 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e195;
    let _e201 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e201;
    let _e207 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e207;
    let _e213 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e213;
    let _e219 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e219;
    let _e225 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e225;
    let _e231 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e231;
    let _e237 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e237;
    let _e243 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e243;
    let _e249 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e249;
    let _e255 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e255;
    let _e261 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e261;
    let _e267 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e267;
    let _e273 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e273;
    let _e279 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e279;
    let _e285 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e285;
    let _e291 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e291;
    let _e297 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e297;
    let _e303 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e303;
    let _e309 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e309;
    let _e310 = pv_uniforms;
    viewMatrix = _e310.pv_viewMatrix;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vLamp: f32, @location(1) vMetal: vec3<f32>, @location(2) vNormal: vec3<f32>, @location(3) vViewPosition: vec3<f32>, @location(4) surfaceWorld: vec3<f32>, @location(5) surfaceColor: vec3<f32>) -> FragmentOutput {
    vLamp_1 = vLamp;
    vMetal_1 = vMetal;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    main_1();
    let _e100 = pv_fragColor;
    return FragmentOutput(_e100);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`luminous`,type:`float`,size:1,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`normal`,type:`vec3`,size:3,location:2,columns:1},{name:`color`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`yardHaze`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`yardNight`,type:`float`,count:1,array:!1,offset:252,stride:4,columns:1,rows:1,kind:`float`},{name:`yardFlash`,type:`float`,count:1,array:!1,offset:256,stride:4,columns:1,rows:1,kind:`float`},{name:`yardTime`,type:`float`,count:1,array:!1,offset:260,stride:4,columns:1,rows:1,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:272,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:288,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:352,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:640,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1024,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:1088,textures:[{name:`yardNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:3,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};