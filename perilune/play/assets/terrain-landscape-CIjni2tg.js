var e={label:`terrain-landscape`,vertex:`struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grWind: f32,
    pv_grMotion: f32,
    pv_grAnchor: vec3<f32>,
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_grFog: vec4<f32>,
    pv_grWeather: vec4<f32>,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grFade: f32,
    pv_grKind: f32,
    pv_grTerrain: f32,
    pv_grSun: vec3<f32>,
    pv_grHaze: vec3<f32>,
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
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) vPlace: vec3<f32>,
    @location(1) vTags: vec3<f32>,
    @location(2) vObserver: vec3<f32>,
    @location(3) vGrade: f32,
    @location(4) vNormal: vec3<f32>,
    @location(5) vViewPosition: vec3<f32>,
    @location(6) surfaceWorld: vec3<f32>,
    @location(7) surfaceColor: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> grTime: f32;
var<private> grWind: f32;
var<private> grMotion: f32;
var<private> grAnchor: vec3<f32>;
var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vPlace: vec3<f32>;
var<private> vTags: vec3<f32>;
var<private> vObserver: vec3<f32>;
var<private> vGrade: f32;
var<private> vNormal: vec3<f32>;
var<private> vViewPosition: vec3<f32>;
var<private> surfaceWorld: vec3<f32>;
var<private> surfaceColor: vec3<f32>;
var<private> marks_1: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> color_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var objectNormal: vec3<f32>;
    var transformed: vec3<f32>;
    var local: f32;
    var shortLeaf: f32;
    var phase: f32;
    var displacement: f32;
    var local_1: f32;
    var weight: f32;
    var localPosition: vec4<f32>;
    var projectedPosition: vec4<f32>;

    let _e80 = normal_1;
    objectNormal = _e80;
    let _e82 = position_1;
    transformed = _e82;
    let _e84 = marks_1;
    vTags = _e84;
    let _e85 = normal_1;
    vGrade = _e85.y;
    let _e87 = marks_1;
    let _e91 = marks_1;
    let _e96 = marks_1;
    let _e101 = marks_1;
    if ((((_e87.x == 7f) || (_e91.x == 8f)) || (_e96.x == 12f)) || (_e101.x == 13f)) {
        {
            let _e106 = marks_1;
            if (_e106.x == 8f) {
                local = 1f;
            } else {
                local = 0f;
            }
            let _e113 = local;
            shortLeaf = _e113;
            let _e115 = grTime;
            let _e117 = shortLeaf;
            let _e122 = position_1;
            phase = ((_e115 * (1.71f + (_e117 * 1.12f))) + dot(_e122.xz, vec2<f32>(0.31f, 0.43f)));
            let _e130 = phase;
            let _e133 = phase;
            let _e136 = position_1;
            displacement = (sin(_e130) + (0.42f * sin(((_e133 * 1.781f) + _e136.z))));
            let _e143 = marks_1;
            if (_e143.x == 7f) {
                local_1 = 1f;
            } else {
                let _e148 = marks_1;
                local_1 = _e148.z;
            }
            let _e151 = local_1;
            weight = _e151;
            let _e154 = transformed;
            let _e156 = weight;
            let _e157 = grMotion;
            let _e161 = grWind;
            let _e165 = displacement;
            let _e166 = grWind;
            transformed.x = (_e154.x + (((_e156 * _e157) * (0.061f + (0.1f * _e161))) * (_e165 + (_e166 * 0.83f))));
            let _e173 = transformed;
            let _e175 = weight;
            let _e176 = grMotion;
            let _e180 = phase;
            transformed.z = (_e173.z + (((_e175 * _e176) * 0.033f) * cos((_e180 * 1.485f))));
        }
    }
    let _e186 = transformed;
    let _e187 = grAnchor;
    vPlace = (_e186 - _e187);
    let _e189 = modelMatrix;
    let _e190 = transformed;
    let _e198 = cameraPosition;
    vObserver = ((_e189 * vec4<f32>(_e190.x, _e190.y, _e190.z, 1f)).xyz - _e198);
    let _e200 = transformed;
    localPosition = vec4<f32>(_e200.x, _e200.y, _e200.z, 1f);
    surfaceColor = vec3(1f);
    let _e209 = color_1;
    surfaceColor = _e209;
    let _e210 = modelViewMatrix;
    let _e211 = localPosition;
    projectedPosition = (_e210 * _e211);
    let _e214 = normalMatrix;
    let _e215 = objectNormal;
    vNormal = normalize((_e214 * _e215));
    let _e218 = projectedPosition;
    vViewPosition = -(_e218.xyz);
    let _e221 = modelMatrix;
    let _e222 = localPosition;
    surfaceWorld = (_e221 * _e222).xyz;
    let _e226 = projectionMatrix;
    let _e227 = projectedPosition;
    gl_Position = (_e226 * _e227);
    return;
}

fn main_1() {
    let _e81 = pv_uniforms;
    grTime = _e81.pv_grTime;
    let _e83 = pv_uniforms;
    grWind = _e83.pv_grWind;
    let _e85 = pv_uniforms;
    grMotion = _e85.pv_grMotion;
    let _e87 = pv_uniforms;
    grAnchor = _e87.pv_grAnchor;
    let _e89 = pv_uniforms;
    modelMatrix = _e89.pv_modelMatrix;
    let _e91 = pv_uniforms;
    modelViewMatrix = _e91.pv_modelViewMatrix;
    let _e93 = pv_uniforms;
    projectionMatrix = _e93.pv_projectionMatrix;
    let _e95 = pv_uniforms;
    normalMatrix = _e95.pv_normalMatrix;
    let _e97 = pv_uniforms;
    cameraPosition = _e97.pv_cameraPosition;
    pv_main();
    let _e100 = gl_Position;
    let _e102 = gl_Position;
    gl_Position.z = ((_e100.z + _e102.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) marks: vec3<f32>, @location(1) position: vec3<f32>, @location(2) normal: vec3<f32>, @location(3) color: vec3<f32>) -> VertexOutput {
    marks_1 = marks;
    position_1 = position;
    normal_1 = normal;
    color_1 = color;
    main_1();
    let _e110 = vPlace;
    let _e112 = vTags;
    let _e114 = vObserver;
    let _e116 = vGrade;
    let _e118 = vNormal;
    let _e120 = vViewPosition;
    let _e122 = surfaceWorld;
    let _e124 = surfaceColor;
    let _e126 = gl_Position;
    return VertexOutput(_e110, _e112, _e114, _e116, _e118, _e120, _e122, _e124, _e126);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grWind: f32,
    pv_grMotion: f32,
    pv_grAnchor: vec3<f32>,
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_cameraPosition: vec3<f32>,
    pv_grFog: vec4<f32>,
    pv_grWeather: vec4<f32>,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grFade: f32,
    pv_grKind: f32,
    pv_grTerrain: f32,
    pv_grSun: vec3<f32>,
    pv_grHaze: vec3<f32>,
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
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> grTime: f32;
var<private> grWind: f32;
var<private> grMotion: f32;
var<private> grAnchor: vec3<f32>;
var<private> grFog: vec4<f32>;
var<private> grWeather: vec4<f32>;
var<private> grDay: f32;
var<private> grFlash: f32;
var<private> grFade: f32;
var<private> grKind: f32;
var<private> grTerrain: f32;
var<private> grSun: vec3<f32>;
var<private> grHaze: vec3<f32>;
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
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
@group(0) @binding(3)
var pv_grStone_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_grStone_sampler: sampler;
@group(0) @binding(5)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(6)
var pv_terrainShadowMap_sampler: sampler;
var<private> vPlace_1: vec3<f32>;
var<private> vTags_1: vec3<f32>;
var<private> vObserver_1: vec3<f32>;
var<private> vGrade_1: f32;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FrontFacing_1: bool;
var<private> gl_FragCoord_1: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e101 = value_1;
    let _e102 = dpdy(_e101);
    return -(_e102);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e101 = value_3;
    let _e102 = dpdy(_e101);
    return -(_e102);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e101 = value_5;
    let _e102 = dpdy(_e101);
    return -(_e102);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e101 = value_7;
    let _e102 = dpdy(_e101);
    return -(_e102);
}

fn surfaceSample(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e101 = p_1;
    let _e105 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e101 / vec2(256f)));
    return _e105.x;
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e103 = vector_1;
    let _e109 = matrix_1;
    return normalize((vec4<f32>(_e103.x, _e103.y, _e103.z, 0f) * _e109).xyz);
}

fn terrainShadow(p_2: vec3<f32>, n: vec3<f32>) -> f32 {
    var p_3: vec3<f32>;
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

    p_3 = p_2;
    n_1 = n;
    let _e103 = terrainShadowParams;
    let _e107 = terrainProperties;
    if ((_e103.w < 0.5f) || (_e107.w < 0.5f)) {
        return 1f;
    }
    let _e113 = terrainShadowMatrix;
    let _e114 = p_3;
    let _e115 = n_1;
    let _e116 = terrainShadowParams;
    let _e119 = (_e114 + (_e115 * _e116.y));
    projected = (_e113 * vec4<f32>(_e119.x, _e119.y, _e119.z, 1f));
    let _e127 = projected;
    let _e129 = projected;
    q = (_e127.xyz / vec3(_e129.w));
    let _e140 = q;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e140.xy));
    let _e145 = projected;
    let _e149 = q;
    let _e154 = q;
    let _e159 = uv;
    let _e165 = uv;
    if (((((_e145.w <= 0f) || (_e149.z <= 0f)) || (_e154.z >= 1f)) || any((_e159 < vec2(0f)))) || any((_e165 > vec2(1f)))) {
        return 1f;
    }
    let _e172 = q;
    let _e174 = terrainShadowParams;
    reference = (_e172.z + _e174.x);
    let _e179 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e179);
    let _e182 = size;
    maximum = (_e182 - vec2(1i));
    let _e187 = uv;
    let _e188 = size;
    centre = (_e187 * vec2<f32>(_e188));
    let _e193 = terrainShadowParams;
    zoom = max(0.58f, _e193.z);
    loop {
        let _e202 = y;
        if !((_e202 <= 1i)) {
            break;
        }
        x = -1i;
        loop {
            let _e212 = x;
            if !((_e212 <= 1i)) {
                break;
            }
            {
                let _e219 = centre;
                let _e220 = zoom;
                let _e221 = x;
                let _e222 = y;
                let _e231 = maximum;
                tap = clamp(vec2<i32>((_e219 + (_e220 * vec2<f32>(f32(_e221), f32(_e222))))), vec2(0i), _e231);
                let _e234 = tap;
                let _e236 = terrainDepthLoad( _e234, 0i);
                stored = _e236.x;
                let _e239 = shadow;
                let _e240 = reference;
                let _e241 = stored;
                shadow = (_e239 + step(_e240, _e241));
            }
            continuing {
                let _e216 = x;
                x = (_e216 + 1i);
            }
        }
        continuing {
            let _e206 = y;
            y = (_e206 + 1i);
        }
    }
    let _e244 = shadow;
    return (_e244 / 9f);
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
    let _e112 = n_3;
    let _e113 = l_1;
    nl = max(0f, dot(_e112, _e113));
    let _e118 = n_3;
    let _e119 = v_1;
    nv = max(0.0001f, dot(_e118, _e119));
    let _e123 = l_1;
    let _e124 = v_1;
    h = normalize((_e123 + _e124));
    let _e129 = n_3;
    let _e130 = h;
    nh = max(0f, dot(_e129, _e130));
    let _e134 = v_1;
    let _e135 = h;
    vh = clamp(dot(_e134, _e135), 0f, 1f);
    let _e141 = rough_1;
    let _e142 = rough_1;
    alpha = (_e141 * _e142);
    let _e145 = alpha;
    let _e146 = alpha;
    a2_ = (_e145 * _e146);
    let _e149 = nh;
    let _e150 = nh;
    let _e152 = a2_;
    d = (((_e149 * _e150) * (_e152 - 1f)) + 1f);
    let _e159 = a2_;
    let _e162 = d;
    let _e164 = d;
    D = (_e159 / max(0.0000001f, ((3.1415927f * _e162) * _e164)));
    let _e171 = nl;
    let _e172 = nv;
    let _e173 = nv;
    let _e176 = a2_;
    let _e179 = a2_;
    let _e183 = nv;
    let _e184 = nl;
    let _e185 = nl;
    let _e188 = a2_;
    let _e191 = a2_;
    G = (0.5f / max(0.000001f, ((_e171 * sqrt((((_e172 * _e173) * (1f - _e176)) + _e179))) + (_e183 * sqrt((((_e184 * _e185) * (1f - _e188)) + _e191))))));
    let _e201 = color_1;
    let _e202 = metal_1;
    f0_ = mix(vec3(0.04f), _e201, vec3(_e202));
    let _e206 = f0_;
    let _e208 = f0_;
    let _e212 = vh;
    F = (_e206 + ((vec3(1f) - _e208) * pow((1f - _e212), 5f)));
    let _e219 = nl;
    let _e220 = D;
    let _e221 = G;
    let _e223 = F;
    let _e225 = color_1;
    let _e227 = metal_1;
    return (_e219 * (((_e220 * _e221) * _e223) + (_e225 * ((1f - _e227) * 0.3183099f))));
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
    let _e111 = terrainAmbient;
    indirect = _e111.xyz;
    loop {
        let _e116 = i;
        let _e117 = terrainLightCounts;
        if !((_e116 < i32(_e117.y))) {
            break;
        }
        {
            let _e125 = i;
            offset = (_e125 * 3i);
            let _e131 = N_1;
            let _e132 = offset;
            let _e134 = terrainHemisphere[_e132];
            up = (0.5f + (0.5f * dot(_e131, _e134.xyz)));
            let _e140 = indirect;
            let _e141 = offset;
            let _e145 = terrainHemisphere[(_e141 + 2i)];
            let _e147 = offset;
            let _e151 = terrainHemisphere[(_e147 + 1i)];
            let _e153 = up;
            indirect = (_e140 + mix(_e145.xyz, _e151.xyz, vec3(_e153)));
        }
        continuing {
            let _e122 = i;
            i = (_e122 + 1i);
        }
    }
    let _e157 = indirect;
    let _e158 = color_3;
    let _e161 = metal_3;
    light = ((_e157 * _e158) * ((1f - _e161) * 0.3183099f));
    loop {
        let _e169 = i_1;
        let _e170 = terrainLightCounts;
        if !((_e169 < i32(_e170.x))) {
            break;
        }
        {
            let _e178 = i_1;
            offset_1 = (_e178 * 2i);
            let _e182 = offset_1;
            let _e184 = terrainDirections[_e182];
            source = _e184;
            let _e186 = source;
            if (_e186.w > 0.5f) {
                let _e190 = world_1;
                let _e191 = N_1;
                let _e192 = terrainShadow(_e190, _e191);
                local = _e192;
            } else {
                local = 1f;
            }
            let _e195 = local;
            exposure = _e195;
            let _e197 = light;
            let _e198 = N_1;
            let _e199 = V_1;
            let _e200 = source;
            let _e202 = color_3;
            let _e203 = rough_3;
            let _e204 = metal_3;
            let _e205 = surfaceBRDF(_e198, _e199, _e200.xyz, _e202, _e203, _e204);
            let _e206 = offset_1;
            let _e210 = terrainDirections[(_e206 + 1i)];
            let _e213 = exposure;
            light = (_e197 + ((_e205 * _e210.xyz) * _e213));
        }
        continuing {
            let _e175 = i_1;
            i_1 = (_e175 + 1i);
        }
    }
    loop {
        let _e218 = i_2;
        let _e219 = terrainLightCounts;
        if !((_e218 < i32(_e219.z))) {
            break;
        }
        {
            let _e227 = i_2;
            offset_2 = (_e227 * 4i);
            let _e231 = offset_2;
            let _e233 = terrainLamps[_e231];
            source_1 = _e233;
            let _e235 = offset_2;
            let _e239 = terrainLamps[(_e235 + 1i)];
            emission = _e239;
            let _e241 = offset_2;
            let _e245 = terrainLamps[(_e241 + 2i)];
            axis = _e245;
            let _e247 = source_1;
            let _e249 = world_1;
            ray = (_e247.xyz - _e249);
            let _e253 = ray;
            distance_ = max(0.00001f, length(_e253));
            let _e257 = ray;
            let _e258 = distance_;
            L = (_e257 / vec3(_e258));
            let _e264 = distance_;
            let _e265 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e264, _e265.w)));
            let _e271 = source_1;
            if (_e271.w > 0f) {
                {
                    let _e275 = distance_;
                    let _e276 = source_1;
                    q_1 = (_e275 / _e276.w);
                    let _e282 = q_1;
                    let _e283 = q_1;
                    let _e285 = q_1;
                    let _e287 = q_1;
                    decline = max(0f, (1f - (((_e282 * _e283) * _e285) * _e287)));
                    let _e292 = exposure_1;
                    let _e293 = decline;
                    let _e294 = decline;
                    exposure_1 = (_e292 * (_e293 * _e294));
                }
            }
            let _e297 = axis;
            if (_e297.w >= -1f) {
                {
                    let _e302 = L;
                    let _e303 = axis;
                    let _e306 = axis;
                    let _e310 = offset_2;
                    let _e314 = terrainLamps[(_e310 + 3i)];
                    let _e316 = axis;
                    a = clamp(((dot(_e302, _e303.xyz) - _e306.w) / max(0.00001f, (_e314.x - _e316.w))), 0f, 1f);
                    let _e325 = exposure_1;
                    let _e326 = a;
                    let _e327 = a;
                    let _e331 = a;
                    exposure_1 = (_e325 * ((_e326 * _e327) * (3f - (2f * _e331))));
                }
            }
            let _e336 = light;
            let _e337 = N_1;
            let _e338 = V_1;
            let _e339 = L;
            let _e340 = color_3;
            let _e341 = rough_3;
            let _e342 = metal_3;
            let _e343 = surfaceBRDF(_e337, _e338, _e339, _e340, _e341, _e342);
            let _e344 = emission;
            let _e347 = exposure_1;
            light = (_e336 + ((_e343 * _e344.xyz) * _e347));
        }
        continuing {
            let _e224 = i_2;
            i_2 = (_e224 + 1i);
        }
    }
    let _e350 = light;
    return _e350;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var type_48: f32;
    var raw: vec2<f32>;
    var p_4: vec2<f32>;
    var range: f32;
    var highlights: vec3<f32> = vec3(0f);
    var facet: f32 = 0f;
    var shell: vec3<f32>;
    var large: f32;
    var chip: f32;
    var fracture: f32;
    var edge: f32;
    var veins: f32;
    var bedding: f32;
    var band: f32;
    var bright: f32;
    var through: vec3<f32>;
    var path: vec2<f32>;
    var adv: vec2<f32>;
    var lift: f32;
    var skin: f32;
    var vents: f32;
    var fissure: f32;
    var molten: f32;
    var channel: f32;
    var intensity: f32;
    var upright: f32;
    var slope: vec2<f32>;
    var cliff: f32;
    var face: f32;
    var stones: f32;
    var rock: f32;
    var high: f32;
    var retain: f32;
    var snow: f32;
    var blue: vec3<f32>;
    var granite: vec3<f32>;
    var level: f32;
    var band_1: f32;
    var local_1: vec3<f32>;
    var dust: vec3<f32>;
    var local_2: vec3<f32>;
    var layers: vec3<f32>;
    var units: vec2<f32>;
    var pane: vec2<f32>;
    var width: vec2<f32>;
    var blur: f32;
    var lines: vec2<f32>;
    var wall: f32;
    var glass: f32;
    var seed: vec2<f32>;
    var slot: vec2<f32>;
    var zone: vec2<f32>;
    var power: vec2<f32>;
    var room: f32;
    var gleam: f32;
    var grid: vec2<f32>;
    var seam: f32;
    var leaves: vec2<f32>;
    var leaf: f32;
    var fine: f32;
    var spray: f32;
    var opacity: f32;
    var blade: f32;
    var amount: f32;
    var local_3: f32;
    var cut: f32;
    var wave: f32;
    var ripple: f32;
    var f: f32;
    var bend: f32;
    var band_2: f32;
    var mask: f32;
    var rim: f32;
    var roughnessFactor: f32;
    var normal: vec3<f32>;
    var local_4: f32;
    var bevel: vec2<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;
    var mist: vec3<f32>;
    var optical: f32;

    let _e99 = terrainColor;
    let _e101 = surfaceColor_1;
    let _e102 = (_e99.xyz * _e101);
    let _e103 = terrainColor;
    diffuseColor = vec4<f32>(_e102.x, _e102.y, _e102.z, _e103.w);
    let _e110 = vTags_1;
    type_48 = floor((_e110.x + 0.5f));
    let _e116 = vPlace_1;
    let _e118 = vPlace_1;
    raw = (_e116.xz + (_e118.y * vec2<f32>(0.46f, 0.79f)));
    let _e126 = raw;
    let _e127 = vPlace_1;
    p_4 = (_e126 + (_e127.zy * vec2<f32>(0.097f, -0.21f)));
    let _e136 = vObserver_1;
    range = length(_e136);
    let _e139 = grFade;
    let _e143 = pv_fragCoord;
    let _e152 = grFade;
    if ((_e139 < 0.995f) && (fract((52.982f * fract(dot(_e143.xy, vec2<f32>(0.06711056f, 0.00583715f))))) > _e152)) {
        discard;
    }
    let _e160 = type_48;
    let _e163 = type_48;
    let _e167 = type_48;
    let _e171 = type_48;
    if ((((_e160 < 1.5f) || (_e163 == 10f)) || (_e167 == 6f)) || (_e171 == 11f)) {
        {
            let _e175 = p_4;
            let _e183 = textureSample(pv_grStone_texture, pv_grStone_sampler, ((_e175 / vec2(11f)) + vec2<f32>(0.17f, 0.61f)));
            shell = _e183.xyz;
            let _e186 = p_4;
            let _e189 = surfaceSample((_e186 * 0.23f));
            large = _e189;
            let _e191 = p_4;
            let _e194 = large;
            let _e199 = surfaceSample(((_e191 * 1.52f) + vec2((_e194 * 0.49f))));
            chip = _e199;
            let _e202 = chip;
            let _e205 = large;
            fracture = abs((((0.69f * _e202) + (0.31f * _e205)) - 0.52f));
            let _e215 = fracture;
            let _e216 = fwidth(_e215);
            let _e219 = fracture;
            edge = smoothstep(0.001f, (0.036f + min(0.31f, _e216)), _e219);
            let _e225 = fracture;
            let _e226 = fwidth(_e225);
            let _e230 = edge;
            veins = (1f - ((0.037f / (0.037f + _e226)) * (1f - _e230)));
            let _e235 = vPlace_1;
            let _e240 = large;
            let _e243 = chip;
            let _e247 = shell;
            bedding = ((((_e235.y * 15.3f) + (2.56f * _e240)) + (_e243 * 1.31f)) + _e247.y);
            let _e251 = bedding;
            let _e256 = bedding;
            let _e257 = fwidth(_e256);
            band = (sin(_e251) * (1f - smoothstep(0.75f, 4.76f, _e257)));
            let _e263 = shell;
            let _e268 = chip;
            bright = clamp(((0.24f + (_e263.z * 1.88f)) + (_e268 * 0.35f)), 0.43f, 1.71f);
            let _e276 = type_48;
            if (_e276 == 1f) {
                {
                    let _e285 = large;
                    through = (vec3<f32>(0.037f, 0.129f, 0.19f) * (0.64f + (0.55f * _e285)));
                    let _e290 = diffuseColor;
                    let _e292 = diffuseColor;
                    let _e300 = veins;
                    let _e304 = bright;
                    let _e309 = band;
                    let _e313 = (_e292.xyz * (mix(vec3<f32>(0.51f, 0.68f, 0.84f), vec3(1f), vec3(_e300)) * ((0.48f + (_e304 * 0.43f)) + (0.079f * _e309))));
                    diffuseColor.x = _e313.x;
                    diffuseColor.y = _e313.y;
                    diffuseColor.z = _e313.z;
                    let _e320 = through;
                    let _e322 = grDay;
                    let _e329 = edge;
                    highlights = ((_e320 * (0.29f + (_e322 * 0.42f))) * (0.55f + (0.45f * _e329)));
                    facet = 0.19f;
                }
            } else {
                let _e334 = type_48;
                let _e337 = type_48;
                if ((_e334 == 6f) || (_e337 == 11f)) {
                    {
                        let _e341 = vTags_1;
                        path = _e341.yz;
                        let _e344 = path;
                        let _e346 = path;
                        let _e348 = grTime;
                        adv = vec2<f32>(_e344.x, (_e346.y - (_e348 * 2.7f)));
                        let _e354 = adv;
                        let _e359 = surfaceSample((_e354 * vec2<f32>(4f, 0.27f)));
                        lift = _e359;
                        let _e361 = adv;
                        let _e366 = lift;
                        let _e371 = surfaceSample(((_e361 * vec2<f32>(11f, 0.94f)) + vec2((_e366 * 1.63f))));
                        skin = _e371;
                        let _e373 = adv;
                        let _e378 = skin;
                        let _e381 = surfaceSample(((_e373 * vec2<f32>(26f, 2.83f)) + vec2(_e378)));
                        vents = _e381;
                        let _e387 = skin;
                        let _e390 = vents;
                        fissure = (1f - smoothstep(0.005f, 0.116f, abs((((0.69f * _e387) + (0.31f * _e390)) - 0.5f))));
                        let _e401 = lift;
                        let _e405 = skin;
                        molten = smoothstep(0.39f, 0.73f, ((_e401 * 0.67f) + (0.33f * _e405)));
                        let _e412 = path;
                        let _e415 = path;
                        let _e419 = skin;
                        channel = smoothstep(0.01f, 0.19f, (min(_e412.x, (1f - _e415.x)) + (_e419 * 0.15f)));
                        let _e426 = fissure;
                        let _e429 = molten;
                        let _e434 = channel;
                        intensity = clamp(((((0.61f * _e426) + (0.78f * _e429)) + 0.287f) * _e434), 0f, 1f);
                        let _e440 = type_48;
                        if (_e440 == 11f) {
                            let _e445 = fissure;
                            let _e449 = large;
                            intensity = ((0.42f + (0.41f * _e445)) + (0.21f * _e449));
                        }
                        let _e452 = intensity;
                        let _e455 = grWeather;
                        intensity = (_e452 * (0.51f + (0.49f * _e455.w)));
                        let _e460 = diffuseColor;
                        let _e466 = bright;
                        let _e467 = (vec3<f32>(0.023f, 0.011f, 0.007f) * _e466);
                        diffuseColor.x = _e467.x;
                        diffuseColor.y = _e467.y;
                        diffuseColor.z = _e467.z;
                        let _e482 = intensity;
                        let _e485 = intensity;
                        highlights = (mix(vec3<f32>(0.87f, 0.026f, 0.002f), vec3<f32>(5.41f, 0.94f, 0.037f), vec3(_e482)) * _e485);
                        facet = 0.52f;
                    }
                } else {
                    {
                        let _e488 = diffuseColor;
                        let _e490 = diffuseColor;
                        let _e492 = bright;
                        let _e495 = large;
                        let _e499 = band;
                        let _e505 = veins;
                        let _e509 = (_e490.xyz * ((_e492 * ((0.85f + (0.24f * _e495)) + (0.11f * _e499))) * (0.59f + (0.41f * _e505))));
                        diffuseColor.x = _e509.x;
                        diffuseColor.y = _e509.y;
                        diffuseColor.z = _e509.z;
                        let _e516 = type_48;
                        if (_e516 == 10f) {
                            let _e524 = veins;
                            let _e530 = grWeather;
                            highlights = ((vec3<f32>(0.31f, 0.018f, 0.002f) * pow((1f - _e524), 2f)) * (0.44f + _e530.w));
                        }
                        facet = 0.45f;
                    }
                }
            }
        }
    } else {
        let _e535 = type_48;
        let _e538 = type_48;
        if ((_e535 == 14f) || (_e538 == 15f)) {
            {
                let _e542 = vGrade_1;
                upright = abs(_e542);
                let _e545 = vPlace_1;
                let _e547 = vPlace_1;
                slope = (_e545.xz + (_e547.y * vec2<f32>(0.73f, 0.52f)));
                let _e555 = slope;
                let _e558 = surfaceSample((_e555 * 0.011f));
                cliff = _e558;
                let _e560 = slope;
                let _e563 = cliff;
                let _e568 = surfaceSample(((_e560 * 0.046f) + vec2((_e563 * 0.162f))));
                face = _e568;
                let _e570 = slope;
                let _e573 = surfaceSample((_e570 * 0.29f));
                stones = _e573;
                let _e576 = cliff;
                let _e579 = face;
                let _e583 = stones;
                let _e587 = slope;
                let _e590 = surfaceSample((_e587 * 1.72f));
                rock = ((((0.25f * _e576) + (0.43f * _e579)) + (0.22f * _e583)) + (0.1f * _e590));
                let _e594 = type_48;
                if (_e594 == 14f) {
                    {
                        let _e599 = vPlace_1;
                        let _e601 = cliff;
                        high = smoothstep(51f, 913f, (_e599.y + (_e601 * 116f)));
                        let _e607 = upright;
                        let _e610 = high;
                        let _e615 = rock;
                        retain = (((_e607 * 0.62f) + (_e610 * 0.29f)) + (0.89f * (_e615 - 0.49f)));
                        let _e623 = retain;
                        snow = smoothstep(0.518f, 0.79f, _e623);
                        let _e636 = face;
                        let _e640 = stones;
                        blue = mix(vec3<f32>(0.326f, 0.509f, 0.641f), vec3<f32>(0.917f, 0.966f, 0.998f), vec3(((0.26f + (0.54f * _e636)) + (0.15f * _e640))));
                        let _e654 = rock;
                        granite = mix(vec3<f32>(0.042f, 0.046f, 0.057f), vec3<f32>(0.25f, 0.234f, 0.198f), vec3(_e654));
                        let _e658 = diffuseColor;
                        let _e660 = granite;
                        let _e661 = blue;
                        let _e662 = snow;
                        let _e664 = mix(_e660, _e661, vec3(_e662));
                        diffuseColor.x = _e664.x;
                        diffuseColor.y = _e664.y;
                        diffuseColor.z = _e664.z;
                        let _e676 = snow;
                        let _e679 = grDay;
                        highlights = ((vec3<f32>(0.092f, 0.116f, 0.166f) * (0.31f + _e676)) * _e679);
                    }
                } else {
                    {
                        let _e681 = vPlace_1;
                        let _e684 = cliff;
                        let _e688 = face;
                        let _e691 = stones;
                        level = (((_e681.y + (11f * _e684)) + (3.46f * _e688)) + _e691);
                        let _e694 = level;
                        let _e698 = level;
                        let _e705 = level;
                        band_1 = ((sin((_e694 * 0.128f)) + (sin((_e698 * 0.473f)) * 0.51f)) + (sin((_e705 * 0.019f)) * 0.32f));
                        let _e713 = band_1;
                        let _e717 = level;
                        let _e718 = fwidth(_e717);
                        band_1 = (_e713 * (1f - smoothstep(0.72f, 5.3f, _e718)));
                        let _e722 = grTerrain;
                        if (_e722 == 4f) {
                            local_1 = vec3<f32>(0.216f, 0.088f, 0.048f);
                        } else {
                            local_1 = vec3<f32>(0.522f, 0.198f, 0.087f);
                        }
                        let _e734 = local_1;
                        dust = _e734;
                        let _e736 = grTerrain;
                        if (_e736 == 4f) {
                            local_2 = vec3<f32>(0.048f, 0.028f, 0.021f);
                        } else {
                            local_2 = vec3<f32>(0.166f, 0.044f, 0.012f);
                        }
                        let _e748 = local_2;
                        layers = _e748;
                        let _e750 = diffuseColor;
                        let _e752 = layers;
                        let _e753 = dust;
                        let _e757 = rock;
                        let _e760 = upright;
                        let _e764 = band_1;
                        let _e769 = mix(_e752, _e753, vec3(smoothstep(0.22f, 0.91f, (((0.86f * _e757) + (0.34f * _e760)) + (0.12f * _e764)))));
                        diffuseColor.x = _e769.x;
                        diffuseColor.y = _e769.y;
                        diffuseColor.z = _e769.z;
                        let _e776 = diffuseColor;
                        let _e778 = diffuseColor;
                        let _e782 = rock;
                        let _e786 = band_1;
                        let _e789 = (_e778.xyz * ((0.43f + (0.75f * _e782)) + (0.096f * _e786)));
                        diffuseColor.x = _e789.x;
                        diffuseColor.y = _e789.y;
                        diffuseColor.z = _e789.z;
                    }
                }
                facet = 0.27f;
            }
        } else {
            let _e797 = type_48;
            if (_e797 == 3f) {
                {
                    let _e800 = vTags_1;
                    units = (_e800.yz / vec2<f32>(2.15f, 3.46f));
                    let _e807 = units;
                    pane = fract(_e807);
                    let _e810 = units;
                    let _e811 = fwidth(_e810);
                    width = clamp(_e811, vec2(0.014f), vec2(1f));
                    let _e820 = units;
                    let _e821 = fwidth(_e820);
                    blur = smoothstep(0.25f, 1.63f, length(_e821));
                    let _e829 = width;
                    let _e836 = width;
                    let _e840 = pane;
                    lines = smoothstep((vec2<f32>(0.064f, 0.12f) - (0.41f * _e829)), (vec2<f32>(0.068f, 0.123f) + (0.57f * _e836)), (vec2(0.5f) - abs((_e840 - vec2(0.5f)))));
                    let _e852 = vGrade_1;
                    wall = (1f - smoothstep(0.75f, 0.96f, abs(_e852)));
                    let _e857 = lines;
                    let _e859 = lines;
                    let _e863 = blur;
                    let _e865 = wall;
                    glass = (mix((_e857.x * _e859.y), 0.586f, _e863) * _e865);
                    let _e868 = vPlace_1;
                    let _e870 = vPlace_1;
                    seed = (floor((vec2<f32>(_e868.x, _e870.z) * 0.011f)) * 29f);
                    let _e879 = units;
                    let _e881 = seed;
                    slot = (floor(_e879) + _e881);
                    let _e884 = slot;
                    let _e895 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((floor((_e884 * 0.23f)) + vec2(0.5f)) / vec2(256f)), 0f);
                    zone = _e895.xy;
                    let _e898 = slot;
                    let _e906 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((_e898 + vec2(0.5f)) / vec2(256f)), 0f);
                    power = _e906.xy;
                    let _e911 = power;
                    let _e914 = zone;
                    room = smoothstep(0.689f, 0.77f, (_e911.x + (0.23f * (_e914.x - 0.59f))));
                    let _e922 = room;
                    let _e925 = zone;
                    let _e929 = blur;
                    room = mix(_e922, (0.061f + (0.23f * _e925.x)), _e929);
                    let _e931 = diffuseColor;
                    let _e933 = diffuseColor;
                    let _e939 = glass;
                    let _e943 = mix(_e933.xyz, vec3<f32>(0.022f, 0.055f, 0.086f), vec3((_e939 * 0.85f)));
                    diffuseColor.x = _e943.x;
                    diffuseColor.y = _e943.y;
                    diffuseColor.z = _e943.z;
                    let _e958 = grDay;
                    let _e961 = glass;
                    highlights = ((vec3<f32>(0.007f, 0.018f, 0.036f) + (vec3<f32>(0.049f, 0.064f, 0.086f) * _e958)) * _e961);
                    let _e963 = highlights;
                    let _e973 = zone;
                    let _e978 = room;
                    let _e980 = glass;
                    let _e983 = grDay;
                    let _e988 = power;
                    highlights = (_e963 + ((((mix(vec3<f32>(0.93f, 0.46f, 0.165f), vec3<f32>(0.49f, 0.65f, 0.85f), vec3(step(0.74f, _e973.y))) * _e978) * _e980) * (1f - _e983)) * (0.79f + (0.6f * _e988.y))));
                    let _e994 = grTerrain;
                    if (_e994 == 3f) {
                        {
                            let _e998 = vNormal_1;
                            let _e1000 = vViewPosition_1;
                            gleam = pow((1f - abs(dot(normalize(_e998), normalize(_e1000)))), 3f);
                            let _e1008 = highlights;
                            let _e1017 = gleam;
                            let _e1020 = glass;
                            highlights = (_e1008 + (mix(vec3<f32>(0.002f, 0.011f, 0.036f), vec3<f32>(0.11f, 0.065f, 0.09f), vec3(_e1017)) * _e1020));
                            let _e1023 = diffuseColor;
                            let _e1025 = diffuseColor;
                            let _e1029 = gleam;
                            let _e1032 = (_e1025.xyz * (0.24f + (0.29f * _e1029)));
                            diffuseColor.x = _e1032.x;
                            diffuseColor.y = _e1032.y;
                            diffuseColor.z = _e1032.z;
                        }
                    }
                }
            } else {
                let _e1039 = type_48;
                if (_e1039 == 4f) {
                    {
                        let _e1042 = diffuseColor;
                        let _e1046 = grTime;
                        let _e1049 = vPlace_1;
                        highlights = (_e1042.xyz * (2.5f + (0.45f * sin(((_e1046 * 3.1f) + _e1049.z)))));
                    }
                } else {
                    let _e1056 = type_48;
                    if (_e1056 == 5f) {
                        {
                            let _e1059 = vTags_1;
                            grid = abs((fract((_e1059.yz * vec2<f32>(5f, 3f))) - vec2(0.5f)));
                            let _e1073 = grid;
                            let _e1075 = grid;
                            seam = smoothstep(0.426f, 0.5f, max(_e1073.x, _e1075.y));
                            let _e1080 = diffuseColor;
                            let _e1082 = diffuseColor;
                            let _e1085 = seam;
                            let _e1089 = (_e1082.xyz * (0.78f + (_e1085 * 2.45f)));
                            diffuseColor.x = _e1089.x;
                            diffuseColor.y = _e1089.y;
                            diffuseColor.z = _e1089.z;
                        }
                    } else {
                        let _e1096 = type_48;
                        let _e1099 = type_48;
                        if ((_e1096 == 7f) || (_e1099 == 13f)) {
                            {
                                let _e1103 = p_4;
                                leaves = (_e1103 * 3.93f);
                                let _e1107 = leaves;
                                let _e1108 = vPlace_1;
                                let _e1114 = surfaceSample((_e1107 + vec2((_e1108.y * 0.47f))));
                                leaf = _e1114;
                                let _e1116 = vPlace_1;
                                let _e1120 = vPlace_1;
                                let _e1126 = leaf;
                                let _e1129 = surfaceSample((((_e1116.xy * 12.3f) + vec2((_e1120.z * 4.68f))) + vec2(_e1126)));
                                fine = _e1129;
                                let _e1131 = vPlace_1;
                                let _e1135 = vPlace_1;
                                let _e1141 = fine;
                                let _e1144 = surfaceSample((((_e1131.zy * 7.7f) + vec2((_e1135.x * 5.36f))) + vec2(_e1141)));
                                spray = _e1144;
                                let _e1147 = leaf;
                                let _e1150 = fine;
                                let _e1154 = spray;
                                opacity = (((0.36f * _e1147) + (0.35f * _e1150)) + (0.29f * _e1154));
                                let _e1158 = vTags_1;
                                blade = length(((_e1158.yz - vec2(0.5f)) * 2f));
                                let _e1167 = vNormal_1;
                                let _e1169 = vViewPosition_1;
                                amount = abs(dot(normalize(_e1167), normalize(_e1169)));
                                let _e1174 = type_48;
                                if (_e1174 == 13f) {
                                    let _e1179 = blade;
                                    local_3 = (0.286f + (0.36f * pow(_e1179, 2f)));
                                } else {
                                    let _e1187 = amount;
                                    local_3 = (0.21f + (0.32f * (1f - _e1187)));
                                }
                                let _e1192 = local_3;
                                cut = _e1192;
                                let _e1194 = opacity;
                                let _e1195 = cut;
                                if (_e1194 < _e1195) {
                                    discard;
                                }
                                let _e1197 = diffuseColor;
                                let _e1199 = diffuseColor;
                                let _e1202 = leaf;
                                let _e1207 = fine;
                                let _e1209 = fine;
                                let _e1212 = (_e1199.xyz * ((0.26f + (_e1202 * 0.68f)) + ((1.41f * _e1207) * _e1209)));
                                diffuseColor.x = _e1212.x;
                                diffuseColor.y = _e1212.y;
                                diffuseColor.z = _e1212.z;
                                let _e1219 = diffuseColor;
                                let _e1226 = grDay;
                                let _e1229 = fine;
                                highlights = (((_e1219.xyz * vec3<f32>(0.21f, 0.26f, 0.06f)) * _e1226) * (0.41f + _e1229));
                            }
                        } else {
                            let _e1232 = type_48;
                            if (_e1232 == 9f) {
                                {
                                    let _e1235 = raw;
                                    let _e1240 = grTime;
                                    let _e1245 = surfaceSample(((_e1235 * vec2<f32>(1.6f, 5.1f)) + vec2((_e1240 * 0.81f))));
                                    wave = _e1245;
                                    let _e1247 = raw;
                                    let _e1252 = grTime;
                                    let _e1257 = surfaceSample(((_e1247 * vec2<f32>(7.5f, 23.3f)) - vec2((_e1252 * 1.62f))));
                                    ripple = _e1257;
                                    let _e1262 = vObserver_1;
                                    f = (0.031f + (0.91f * pow((1f - abs(normalize(_e1262).y)), 5f)));
                                    let _e1276 = f;
                                    let _e1278 = grDay;
                                    let _e1281 = wave;
                                    highlights = (((vec3<f32>(0.53f, 0.235f, 0.085f) * _e1276) * _e1278) * (0.75f + (_e1281 * 0.52f)));
                                    let _e1286 = highlights;
                                    let _e1294 = wave;
                                    let _e1297 = ripple;
                                    let _e1302 = grWeather;
                                    highlights = (_e1286 + ((vec3<f32>(0.47f, 0.263f, 0.173f) * smoothstep(0.63f, 0.91f, ((0.63f * _e1294) + (0.37f * _e1297)))) * _e1302.x));
                                    let _e1306 = grTerrain;
                                    if (_e1306 == 3f) {
                                        {
                                            let _e1309 = vPlace_1;
                                            let _e1315 = grTime;
                                            let _e1320 = surfaceSample(((_e1309.xz * vec2<f32>(0.047f, 0.16f)) + vec2((_e1315 * 0.11f))));
                                            bend = _e1320;
                                            let _e1322 = vPlace_1;
                                            let _e1328 = bend;
                                            let _e1333 = ripple;
                                            let _e1338 = surfaceSample((((_e1322.xz * vec2<f32>(0.067f, 0.003f)) + vec2((_e1328 * 2.7f))) + vec2((_e1333 * 0.59f))));
                                            band_2 = _e1338;
                                            let _e1340 = vPlace_1;
                                            let _e1346 = bend;
                                            let _e1351 = surfaceSample((vec2<f32>((_e1340.x * 0.011f), 3f) + vec2((_e1346 * 0.18f))));
                                            mask = _e1351;
                                            let _e1356 = vPlace_1;
                                            rim = (1f - smoothstep(0f, 139f, abs((_e1356.z + 560f))));
                                            let _e1370 = bend;
                                            highlights = (vec3<f32>(0.006f, 0.019f, 0.039f) * (0.51f + (0.75f * _e1370)));
                                            let _e1374 = highlights;
                                            let _e1384 = mask;
                                            let _e1388 = band_2;
                                            let _e1394 = wave;
                                            let _e1400 = rim;
                                            let _e1406 = mask;
                                            highlights = (_e1374 + ((((mix(vec3<f32>(0.077f, 0.29f, 0.46f), vec3<f32>(0.84f, 0.24f, 0.059f), vec3(step(0.48f, _e1384))) * pow(_e1388, 4f)) * (0.46f + (0.76f * _e1394))) * (0.12f + (0.88f * _e1400))) * (0.26f + (0.74f * _e1406))));
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e1411 = terrainProperties;
    roughnessFactor = _e1411.x;
    let _e1414 = type_48;
    if (_e1414 == 1f) {
        roughnessFactor = 0.42f;
    }
    let _e1418 = type_48;
    if (_e1418 == 2f) {
        roughnessFactor = 0.64f;
    }
    let _e1422 = type_48;
    let _e1425 = type_48;
    let _e1429 = type_48;
    if (((_e1422 == 3f) || (_e1425 == 5f)) || (_e1429 == 9f)) {
        roughnessFactor = 0.161f;
    }
    let _e1434 = vNormal_1;
    normal = normalize(_e1434);
    let _e1438 = normal;
    let _e1439 = gl_FrontFacing_1;
    if _e1439 {
        local_4 = 1f;
    } else {
        local_4 = -1f;
    }
    let _e1444 = local_4;
    normal = (_e1438 * _e1444);
    let _e1446 = facet;
    if (_e1446 > 0f) {
        {
            let _e1449 = p_4;
            let _e1457 = textureSample(pv_grStone_texture, pv_grStone_sampler, ((_e1449 / vec2(11f)) + vec2<f32>(0.17f, 0.61f)));
            bevel = (_e1457.xy - vec2(0.5f));
            let _e1463 = normal;
            let _e1464 = bevel;
            let _e1469 = facet;
            normal = normalize((_e1463 + (vec3<f32>(_e1464.x, _e1464.y, 0f) * _e1469)));
        }
    }
    let _e1476 = totalEmissiveRadiance;
    let _e1477 = highlights;
    totalEmissiveRadiance = (_e1476 + _e1477);
    let _e1479 = normal;
    let _e1480 = viewMatrix;
    let _e1481 = inverseTransformDirection(_e1479, _e1480);
    lightingNormal = _e1481;
    let _e1483 = vViewPosition_1;
    let _e1484 = viewMatrix;
    let _e1485 = inverseTransformDirection(_e1483, _e1484);
    toEye = _e1485;
    let _e1487 = vNormal_1;
    let _e1488 = dpdx(_e1487);
    let _e1490 = vNormal_1;
    let _e1491 = pv_dFdy_2(_e1490);
    dxy = max(abs(_e1488), abs(_e1491));
    let _e1496 = roughnessFactor;
    let _e1498 = dxy;
    let _e1500 = dxy;
    let _e1502 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e1496) + max(_e1498.x, max(_e1500.y, _e1502.z))), 0.0525f, 1f);
    let _e1510 = totalEmissiveRadiance;
    let _e1511 = surfaceWorld_1;
    let _e1512 = lightingNormal;
    let _e1513 = toEye;
    let _e1514 = diffuseColor;
    let _e1516 = roughnessFactor;
    let _e1517 = terrainProperties;
    let _e1519 = terrainLighting(_e1511, _e1512, _e1513, _e1514.xyz, _e1516, _e1517.y);
    outgoingLight = (_e1510 + _e1519);
    let _e1522 = grFog;
    let _e1526 = grDay;
    let _e1530 = grFlash;
    mist = (_e1522.xyz * ((0.136f + (0.864f * _e1526)) + (0.24f * _e1530)));
    let _e1536 = range;
    let _e1538 = grFog;
    optical = (1f - exp((-(_e1536) * _e1538.w)));
    let _e1544 = outgoingLight;
    let _e1545 = mist;
    let _e1546 = optical;
    outgoingLight = mix(_e1544, _e1545, vec3(_e1546));
    let _e1549 = outgoingLight;
    let _e1550 = diffuseColor;
    pv_fragColor = vec4<f32>(_e1549.x, _e1549.y, _e1549.z, _e1550.w);
    let _e1556 = grKind;
    if (_e1556 > 0.5f) {
        let _e1559 = pv_fragColor;
        let _e1561 = pv_fragColor;
        let _e1563 = grHaze;
        let _e1564 = optical;
        let _e1565 = optical;
        let _e1568 = mix(_e1561.xyz, _e1563, vec3((_e1564 * _e1565)));
        pv_fragColor.x = _e1568.x;
        pv_fragColor.y = _e1568.y;
        pv_fragColor.z = _e1568.z;
        return;
    } else {
        return;
    }
}

fn main_1() {
    let _e100 = pv_uniforms;
    grTime = _e100.pv_grTime;
    let _e102 = pv_uniforms;
    grWind = _e102.pv_grWind;
    let _e104 = pv_uniforms;
    grMotion = _e104.pv_grMotion;
    let _e106 = pv_uniforms;
    grAnchor = _e106.pv_grAnchor;
    let _e108 = pv_uniforms;
    grFog = _e108.pv_grFog;
    let _e110 = pv_uniforms;
    grWeather = _e110.pv_grWeather;
    let _e112 = pv_uniforms;
    grDay = _e112.pv_grDay;
    let _e114 = pv_uniforms;
    grFlash = _e114.pv_grFlash;
    let _e116 = pv_uniforms;
    grFade = _e116.pv_grFade;
    let _e118 = pv_uniforms;
    grKind = _e118.pv_grKind;
    let _e120 = pv_uniforms;
    grTerrain = _e120.pv_grTerrain;
    let _e122 = pv_uniforms;
    grSun = _e122.pv_grSun;
    let _e124 = pv_uniforms;
    grHaze = _e124.pv_grHaze;
    let _e126 = pv_uniforms;
    terrainColor = _e126.pv_terrainColor;
    let _e128 = pv_uniforms;
    terrainProperties = _e128.pv_terrainProperties;
    let _e130 = pv_uniforms;
    terrainShadowParams = _e130.pv_terrainShadowParams;
    let _e132 = pv_uniforms;
    terrainLightCounts = _e132.pv_terrainLightCounts;
    let _e134 = pv_uniforms;
    terrainAmbient = _e134.pv_terrainAmbient;
    let _e136 = pv_uniforms;
    terrainShadowMatrix = _e136.pv_terrainShadowMatrix;
    let _e143 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e143;
    let _e149 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e149;
    let _e155 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e155;
    let _e161 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e161;
    let _e167 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e167;
    let _e173 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e173;
    let _e179 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e179;
    let _e185 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e185;
    let _e191 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e191;
    let _e197 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e197;
    let _e203 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e203;
    let _e209 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e209;
    let _e215 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e215;
    let _e221 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e221;
    let _e227 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e227;
    let _e233 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e233;
    let _e239 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e239;
    let _e245 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e245;
    let _e251 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e251;
    let _e257 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e257;
    let _e263 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e263;
    let _e269 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e269;
    let _e275 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e275;
    let _e281 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e281;
    let _e287 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e287;
    let _e293 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e293;
    let _e299 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e299;
    let _e305 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e305;
    let _e311 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e311;
    let _e317 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e317;
    let _e323 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e323;
    let _e329 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e329;
    let _e335 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e335;
    let _e341 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e341;
    let _e347 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e347;
    let _e353 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e353;
    let _e359 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e359;
    let _e365 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e365;
    let _e366 = pv_uniforms;
    viewMatrix = _e366.pv_viewMatrix;
    let _e368 = pv_uniforms;
    gpuViewportSize = _e368.pv_gpuViewportSize;
    let _e371 = gl_FragCoord_1;
    let _e373 = gpuViewportSize;
    let _e375 = gl_FragCoord_1;
    let _e378 = gl_FragCoord_1;
    let _e379 = _e378.zw;
    pv_fragCoord = vec4<f32>(_e371.x, (_e373.y - _e375.y), _e379.x, _e379.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) vPlace: vec3<f32>, @location(1) vTags: vec3<f32>, @location(2) vObserver: vec3<f32>, @location(3) vGrade: f32, @location(4) vNormal: vec3<f32>, @location(5) vViewPosition: vec3<f32>, @location(6) surfaceWorld: vec3<f32>, @location(7) surfaceColor: vec3<f32>, @builtin(front_facing) gl_FrontFacing: bool, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vPlace_1 = vPlace;
    vTags_1 = vTags;
    vObserver_1 = vObserver;
    vGrade_1 = vGrade;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    gl_FrontFacing_1 = gl_FrontFacing;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e160 = pv_fragColor;
    return FragmentOutput(_e160);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`marks`,type:`vec3`,size:3,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`normal`,type:`vec3`,size:3,location:2,columns:1},{name:`color`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`grTime`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`grWind`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`grAnchor`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:32,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:160,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:224,stride:48,columns:3,rows:3,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`grFog`,type:`vec4`,count:1,array:!1,offset:288,stride:16,columns:1,rows:4,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:324,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:328,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:332,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:336,stride:4,columns:1,rows:1,kind:`float`},{name:`grSun`,type:`vec3`,count:1,array:!1,offset:352,stride:12,columns:1,rows:3,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:368,stride:12,columns:1,rows:3,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:384,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:400,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:432,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:448,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:464,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:656,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:752,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1136,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:1200,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:1216,textures:[{name:`grNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`grStone`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:5,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};