var e={label:`terrain-rock`,vertex:`struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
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
    @location(0) vStone: vec3<f32>,
    @location(1) vNormal: vec3<f32>,
    @location(2) vViewPosition: vec3<f32>,
    @location(3) surfaceWorld: vec3<f32>,
    @location(4) surfaceColor: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vStone: vec3<f32>;
var<private> vNormal: vec3<f32>;
var<private> vViewPosition: vec3<f32>;
var<private> surfaceWorld: vec3<f32>;
var<private> surfaceColor: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> pv_instanceMatrix_0_1: vec4<f32>;
var<private> pv_instanceMatrix_1_1: vec4<f32>;
var<private> pv_instanceMatrix_2_1: vec4<f32>;
var<private> pv_instanceMatrix_3_1: vec4<f32>;
var<private> instanceMatrix: mat4x4<f32>;
var<private> instanceColor_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var objectNormal: vec3<f32>;
    var transformed: vec3<f32>;
    var localPosition: vec4<f32>;
    var localBasis: mat3x3<f32>;
    var scale2_: vec3<f32>;
    var projectedPosition: vec4<f32>;

    let _e46 = normal_1;
    objectNormal = _e46;
    let _e48 = position_1;
    transformed = _e48;
    let _e50 = position_1;
    vStone = _e50;
    let _e51 = transformed;
    localPosition = vec4<f32>(_e51.x, _e51.y, _e51.z, 1f);
    surfaceColor = vec3(1f);
    let _e60 = instanceMatrix;
    let _e61 = localPosition;
    localPosition = (_e60 * _e61);
    let _e63 = instanceMatrix;
    localBasis = mat3x3<f32>(_e63[0].xyz, _e63[1].xyz, _e63[2].xyz);
    let _e76 = localBasis[0];
    let _e79 = localBasis[0];
    let _e83 = localBasis[1];
    let _e86 = localBasis[1];
    let _e90 = localBasis[2];
    let _e93 = localBasis[2];
    scale2_ = vec3<f32>(dot(_e76, _e79), dot(_e83, _e86), dot(_e90, _e93));
    let _e97 = localBasis;
    let _e98 = objectNormal;
    let _e99 = scale2_;
    objectNormal = (_e97 * (_e98 / max(_e99, vec3(0.0000001f))));
    let _e105 = surfaceColor;
    let _e106 = instanceColor_1;
    surfaceColor = (_e105 * _e106);
    let _e108 = modelViewMatrix;
    let _e109 = localPosition;
    projectedPosition = (_e108 * _e109);
    let _e112 = normalMatrix;
    let _e113 = objectNormal;
    vNormal = normalize((_e112 * _e113));
    let _e116 = projectedPosition;
    vViewPosition = -(_e116.xyz);
    let _e119 = modelMatrix;
    let _e120 = localPosition;
    surfaceWorld = (_e119 * _e120).xyz;
    let _e124 = projectionMatrix;
    let _e125 = projectedPosition;
    gl_Position = (_e124 * _e125);
    return;
}

fn main_1() {
    let _e47 = pv_uniforms;
    modelMatrix = _e47.pv_modelMatrix;
    let _e49 = pv_uniforms;
    modelViewMatrix = _e49.pv_modelViewMatrix;
    let _e51 = pv_uniforms;
    projectionMatrix = _e51.pv_projectionMatrix;
    let _e53 = pv_uniforms;
    normalMatrix = _e53.pv_normalMatrix;
    let _e55 = pv_instanceMatrix_0_1;
    let _e56 = pv_instanceMatrix_1_1;
    let _e57 = pv_instanceMatrix_2_1;
    let _e58 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e55.x, _e55.y, _e55.z, _e55.w), vec4<f32>(_e56.x, _e56.y, _e56.z, _e56.w), vec4<f32>(_e57.x, _e57.y, _e57.z, _e57.w), vec4<f32>(_e58.x, _e58.y, _e58.z, _e58.w));
    pv_main();
    let _e81 = gl_Position;
    let _e83 = gl_Position;
    gl_Position.z = ((_e81.z + _e83.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>, @location(2) pv_instanceMatrix_0_: vec4<f32>, @location(3) pv_instanceMatrix_1_: vec4<f32>, @location(4) pv_instanceMatrix_2_: vec4<f32>, @location(5) pv_instanceMatrix_3_: vec4<f32>, @location(6) instanceColor: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    pv_instanceMatrix_0_1 = pv_instanceMatrix_0_;
    pv_instanceMatrix_1_1 = pv_instanceMatrix_1_;
    pv_instanceMatrix_2_1 = pv_instanceMatrix_2_;
    pv_instanceMatrix_3_1 = pv_instanceMatrix_3_;
    instanceColor_1 = instanceColor;
    main_1();
    let _e78 = vStone;
    let _e80 = vNormal;
    let _e82 = vViewPosition;
    let _e84 = surfaceWorld;
    let _e86 = surfaceColor;
    let _e88 = gl_Position;
    return VertexOutput(_e78, _e80, _e82, _e84, _e86, _e88);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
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
var pv_stone_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_stone_sampler: sampler;
@group(0) @binding(3)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(4)
var pv_terrainShadowMap_sampler: sampler;
var<private> vStone_1: vec3<f32>;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e51 = value_1;
    let _e52 = dpdy(_e51);
    return -(_e52);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e51 = value_3;
    let _e52 = dpdy(_e51);
    return -(_e52);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e51 = value_5;
    let _e52 = dpdy(_e51);
    return -(_e52);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e51 = value_7;
    let _e52 = dpdy(_e51);
    return -(_e52);
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e53 = vector_1;
    let _e59 = matrix_1;
    return normalize((vec4<f32>(_e53.x, _e53.y, _e53.z, 0f) * _e59).xyz);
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
    let _e53 = terrainShadowParams;
    let _e57 = terrainProperties;
    if ((_e53.w < 0.5f) || (_e57.w < 0.5f)) {
        return 1f;
    }
    let _e63 = terrainShadowMatrix;
    let _e64 = p_1;
    let _e65 = n_1;
    let _e66 = terrainShadowParams;
    let _e69 = (_e64 + (_e65 * _e66.y));
    projected = (_e63 * vec4<f32>(_e69.x, _e69.y, _e69.z, 1f));
    let _e77 = projected;
    let _e79 = projected;
    q = (_e77.xyz / vec3(_e79.w));
    let _e90 = q;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e90.xy));
    let _e95 = projected;
    let _e99 = q;
    let _e104 = q;
    let _e109 = uv;
    let _e115 = uv;
    if (((((_e95.w <= 0f) || (_e99.z <= 0f)) || (_e104.z >= 1f)) || any((_e109 < vec2(0f)))) || any((_e115 > vec2(1f)))) {
        return 1f;
    }
    let _e122 = q;
    let _e124 = terrainShadowParams;
    reference = (_e122.z + _e124.x);
    let _e129 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e129);
    let _e132 = size;
    maximum = (_e132 - vec2(1i));
    let _e137 = uv;
    let _e138 = size;
    centre = (_e137 * vec2<f32>(_e138));
    let _e143 = terrainShadowParams;
    zoom = max(0.58f, _e143.z);
    loop {
        let _e152 = y;
        if !((_e152 <= 1i)) {
            break;
        }
        x = -1i;
        loop {
            let _e162 = x;
            if !((_e162 <= 1i)) {
                break;
            }
            {
                let _e169 = centre;
                let _e170 = zoom;
                let _e171 = x;
                let _e172 = y;
                let _e181 = maximum;
                tap = clamp(vec2<i32>((_e169 + (_e170 * vec2<f32>(f32(_e171), f32(_e172))))), vec2(0i), _e181);
                let _e184 = tap;
                let _e186 = terrainDepthLoad( _e184, 0i);
                stored = _e186.x;
                let _e189 = shadow;
                let _e190 = reference;
                let _e191 = stored;
                shadow = (_e189 + step(_e190, _e191));
            }
            continuing {
                let _e166 = x;
                x = (_e166 + 1i);
            }
        }
        continuing {
            let _e156 = y;
            y = (_e156 + 1i);
        }
    }
    let _e194 = shadow;
    return (_e194 / 9f);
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
    let _e62 = n_3;
    let _e63 = l_1;
    nl = max(0f, dot(_e62, _e63));
    let _e68 = n_3;
    let _e69 = v_1;
    nv = max(0.0001f, dot(_e68, _e69));
    let _e73 = l_1;
    let _e74 = v_1;
    h = normalize((_e73 + _e74));
    let _e79 = n_3;
    let _e80 = h;
    nh = max(0f, dot(_e79, _e80));
    let _e84 = v_1;
    let _e85 = h;
    vh = clamp(dot(_e84, _e85), 0f, 1f);
    let _e91 = rough_1;
    let _e92 = rough_1;
    alpha = (_e91 * _e92);
    let _e95 = alpha;
    let _e96 = alpha;
    a2_ = (_e95 * _e96);
    let _e99 = nh;
    let _e100 = nh;
    let _e102 = a2_;
    d = (((_e99 * _e100) * (_e102 - 1f)) + 1f);
    let _e109 = a2_;
    let _e112 = d;
    let _e114 = d;
    D = (_e109 / max(0.0000001f, ((3.1415927f * _e112) * _e114)));
    let _e121 = nl;
    let _e122 = nv;
    let _e123 = nv;
    let _e126 = a2_;
    let _e129 = a2_;
    let _e133 = nv;
    let _e134 = nl;
    let _e135 = nl;
    let _e138 = a2_;
    let _e141 = a2_;
    G = (0.5f / max(0.000001f, ((_e121 * sqrt((((_e122 * _e123) * (1f - _e126)) + _e129))) + (_e133 * sqrt((((_e134 * _e135) * (1f - _e138)) + _e141))))));
    let _e151 = color_1;
    let _e152 = metal_1;
    f0_ = mix(vec3(0.04f), _e151, vec3(_e152));
    let _e156 = f0_;
    let _e158 = f0_;
    let _e162 = vh;
    F = (_e156 + ((vec3(1f) - _e158) * pow((1f - _e162), 5f)));
    let _e169 = nl;
    let _e170 = D;
    let _e171 = G;
    let _e173 = F;
    let _e175 = color_1;
    let _e177 = metal_1;
    return (_e169 * (((_e170 * _e171) * _e173) + (_e175 * ((1f - _e177) * 0.3183099f))));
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
    let _e61 = terrainAmbient;
    indirect = _e61.xyz;
    loop {
        let _e66 = i;
        let _e67 = terrainLightCounts;
        if !((_e66 < i32(_e67.y))) {
            break;
        }
        {
            let _e75 = i;
            offset = (_e75 * 3i);
            let _e81 = N_1;
            let _e82 = offset;
            let _e84 = terrainHemisphere[_e82];
            up = (0.5f + (0.5f * dot(_e81, _e84.xyz)));
            let _e90 = indirect;
            let _e91 = offset;
            let _e95 = terrainHemisphere[(_e91 + 2i)];
            let _e97 = offset;
            let _e101 = terrainHemisphere[(_e97 + 1i)];
            let _e103 = up;
            indirect = (_e90 + mix(_e95.xyz, _e101.xyz, vec3(_e103)));
        }
        continuing {
            let _e72 = i;
            i = (_e72 + 1i);
        }
    }
    let _e107 = indirect;
    let _e108 = color_3;
    let _e111 = metal_3;
    light = ((_e107 * _e108) * ((1f - _e111) * 0.3183099f));
    loop {
        let _e119 = i_1;
        let _e120 = terrainLightCounts;
        if !((_e119 < i32(_e120.x))) {
            break;
        }
        {
            let _e128 = i_1;
            offset_1 = (_e128 * 2i);
            let _e132 = offset_1;
            let _e134 = terrainDirections[_e132];
            source = _e134;
            let _e136 = source;
            if (_e136.w > 0.5f) {
                let _e140 = world_1;
                let _e141 = N_1;
                let _e142 = terrainShadow(_e140, _e141);
                local = _e142;
            } else {
                local = 1f;
            }
            let _e145 = local;
            exposure = _e145;
            let _e147 = light;
            let _e148 = N_1;
            let _e149 = V_1;
            let _e150 = source;
            let _e152 = color_3;
            let _e153 = rough_3;
            let _e154 = metal_3;
            let _e155 = surfaceBRDF(_e148, _e149, _e150.xyz, _e152, _e153, _e154);
            let _e156 = offset_1;
            let _e160 = terrainDirections[(_e156 + 1i)];
            let _e163 = exposure;
            light = (_e147 + ((_e155 * _e160.xyz) * _e163));
        }
        continuing {
            let _e125 = i_1;
            i_1 = (_e125 + 1i);
        }
    }
    loop {
        let _e168 = i_2;
        let _e169 = terrainLightCounts;
        if !((_e168 < i32(_e169.z))) {
            break;
        }
        {
            let _e177 = i_2;
            offset_2 = (_e177 * 4i);
            let _e181 = offset_2;
            let _e183 = terrainLamps[_e181];
            source_1 = _e183;
            let _e185 = offset_2;
            let _e189 = terrainLamps[(_e185 + 1i)];
            emission = _e189;
            let _e191 = offset_2;
            let _e195 = terrainLamps[(_e191 + 2i)];
            axis = _e195;
            let _e197 = source_1;
            let _e199 = world_1;
            ray = (_e197.xyz - _e199);
            let _e203 = ray;
            distance_ = max(0.00001f, length(_e203));
            let _e207 = ray;
            let _e208 = distance_;
            L = (_e207 / vec3(_e208));
            let _e214 = distance_;
            let _e215 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e214, _e215.w)));
            let _e221 = source_1;
            if (_e221.w > 0f) {
                {
                    let _e225 = distance_;
                    let _e226 = source_1;
                    q_1 = (_e225 / _e226.w);
                    let _e232 = q_1;
                    let _e233 = q_1;
                    let _e235 = q_1;
                    let _e237 = q_1;
                    decline = max(0f, (1f - (((_e232 * _e233) * _e235) * _e237)));
                    let _e242 = exposure_1;
                    let _e243 = decline;
                    let _e244 = decline;
                    exposure_1 = (_e242 * (_e243 * _e244));
                }
            }
            let _e247 = axis;
            if (_e247.w >= -1f) {
                {
                    let _e252 = L;
                    let _e253 = axis;
                    let _e256 = axis;
                    let _e260 = offset_2;
                    let _e264 = terrainLamps[(_e260 + 3i)];
                    let _e266 = axis;
                    a = clamp(((dot(_e252, _e253.xyz) - _e256.w) / max(0.00001f, (_e264.x - _e266.w))), 0f, 1f);
                    let _e275 = exposure_1;
                    let _e276 = a;
                    let _e277 = a;
                    let _e281 = a;
                    exposure_1 = (_e275 * ((_e276 * _e277) * (3f - (2f * _e281))));
                }
            }
            let _e286 = light;
            let _e287 = N_1;
            let _e288 = V_1;
            let _e289 = L;
            let _e290 = color_3;
            let _e291 = rough_3;
            let _e292 = metal_3;
            let _e293 = surfaceBRDF(_e287, _e288, _e289, _e290, _e291, _e292);
            let _e294 = emission;
            let _e297 = exposure_1;
            light = (_e286 + ((_e293 * _e294.xyz) * _e297));
        }
        continuing {
            let _e174 = i_2;
            i_2 = (_e174 + 1i);
        }
    }
    let _e300 = light;
    return _e300;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var shell: vec3<f32>;
    var roughnessFactor: f32;
    var normal: vec3<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;

    let _e49 = terrainColor;
    let _e51 = surfaceColor_1;
    let _e52 = (_e49.xyz * _e51);
    let _e53 = terrainColor;
    diffuseColor = vec4<f32>(_e52.x, _e52.y, _e52.z, _e53.w);
    let _e60 = vStone_1;
    let _e62 = vStone_1;
    let _e70 = textureSample(pv_stone_texture, pv_stone_sampler, ((_e60.xz + vec2((_e62.y * 0.31f))) * 0.27f));
    shell = _e70.xyz;
    let _e73 = diffuseColor;
    let _e75 = diffuseColor;
    let _e77 = shell;
    let _e88 = vStone_1;
    let _e94 = (_e75.xyz * ((pow(max((_e77.z * 2.7f), 0.1f), 1.25f) * smoothstep(-0.51f, 0.7f, _e88.y)) * 1.48f));
    diffuseColor.x = _e94.x;
    diffuseColor.y = _e94.y;
    diffuseColor.z = _e94.z;
    let _e101 = terrainProperties;
    roughnessFactor = _e101.x;
    let _e104 = vNormal_1;
    normal = normalize(_e104);
    let _e107 = normal;
    let _e108 = shell;
    let _e112 = (_e108.xy - vec2(0.5f));
    normal = normalize((_e107 + vec3<f32>(_e112.x, _e112.y, 0f)));
    let _e122 = normal;
    let _e123 = viewMatrix;
    let _e124 = inverseTransformDirection(_e122, _e123);
    lightingNormal = _e124;
    let _e126 = vViewPosition_1;
    let _e127 = viewMatrix;
    let _e128 = inverseTransformDirection(_e126, _e127);
    toEye = _e128;
    let _e130 = vNormal_1;
    let _e131 = dpdx(_e130);
    let _e133 = vNormal_1;
    let _e134 = pv_dFdy_2(_e133);
    dxy = max(abs(_e131), abs(_e134));
    let _e139 = roughnessFactor;
    let _e141 = dxy;
    let _e143 = dxy;
    let _e145 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e139) + max(_e141.x, max(_e143.y, _e145.z))), 0.0525f, 1f);
    let _e153 = totalEmissiveRadiance;
    let _e154 = surfaceWorld_1;
    let _e155 = lightingNormal;
    let _e156 = toEye;
    let _e157 = diffuseColor;
    let _e159 = roughnessFactor;
    let _e160 = terrainProperties;
    let _e162 = terrainLighting(_e154, _e155, _e156, _e157.xyz, _e159, _e160.y);
    outgoingLight = (_e153 + _e162);
    let _e165 = outgoingLight;
    let _e166 = diffuseColor;
    pv_fragColor = vec4<f32>(_e165.x, _e165.y, _e165.z, _e166.w);
    return;
}

fn main_1() {
    let _e49 = pv_uniforms;
    terrainColor = _e49.pv_terrainColor;
    let _e51 = pv_uniforms;
    terrainProperties = _e51.pv_terrainProperties;
    let _e53 = pv_uniforms;
    terrainShadowParams = _e53.pv_terrainShadowParams;
    let _e55 = pv_uniforms;
    terrainLightCounts = _e55.pv_terrainLightCounts;
    let _e57 = pv_uniforms;
    terrainAmbient = _e57.pv_terrainAmbient;
    let _e59 = pv_uniforms;
    terrainShadowMatrix = _e59.pv_terrainShadowMatrix;
    let _e66 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e66;
    let _e72 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e72;
    let _e78 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e78;
    let _e84 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e84;
    let _e90 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e90;
    let _e96 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e96;
    let _e102 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e102;
    let _e108 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e108;
    let _e114 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e114;
    let _e120 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e120;
    let _e126 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e126;
    let _e132 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e132;
    let _e138 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e138;
    let _e144 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e144;
    let _e150 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e150;
    let _e156 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e156;
    let _e162 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e162;
    let _e168 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e168;
    let _e174 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e174;
    let _e180 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e180;
    let _e186 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e186;
    let _e192 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e192;
    let _e198 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e198;
    let _e204 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e204;
    let _e210 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e210;
    let _e216 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e216;
    let _e222 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e222;
    let _e228 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e228;
    let _e234 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e234;
    let _e240 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e240;
    let _e246 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e246;
    let _e252 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e252;
    let _e258 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e258;
    let _e264 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e264;
    let _e270 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e270;
    let _e276 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e276;
    let _e282 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e282;
    let _e288 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e288;
    let _e289 = pv_uniforms;
    viewMatrix = _e289.pv_viewMatrix;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vStone: vec3<f32>, @location(1) vNormal: vec3<f32>, @location(2) vViewPosition: vec3<f32>, @location(3) surfaceWorld: vec3<f32>, @location(4) surfaceColor: vec3<f32>) -> FragmentOutput {
    vStone_1 = vStone;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    main_1();
    let _e80 = pv_fragColor;
    return FragmentOutput(_e80);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:2,columns:4},{name:`instanceColor`,type:`vec3`,size:3,location:6,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:240,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:256,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:272,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:288,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:320,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:384,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:608,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:992,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:1056,textures:[{name:`stone`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:3,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};