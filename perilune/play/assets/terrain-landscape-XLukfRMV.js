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
    var iceRough: f32 = 0.42f;
    var shell: vec3<f32>;
    var large: f32;
    var chip: f32;
    var fracture: f32;
    var edge: f32;
    var veins: f32;
    var bedding: f32;
    var band: f32;
    var bright: f32;
    var grain: f32;
    var frost: f32;
    var plane: f32;
    var stratum: f32;
    var cleave: vec2<f32>;
    var dust: vec2<f32>;
    var fine: f32;
    var lines: f32;
    var folds: f32;
    var slip: f32;
    var gap: f32;
    var aa: f32;
    var reveal: f32;
    var split: f32;
    var lip: f32;
    var tint: vec3<f32>;
    var grit: f32;
    var flakes: f32;
    var rim: f32;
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
    var dust_1: vec3<f32>;
    var local_2: vec3<f32>;
    var layers: vec3<f32>;
    var units: vec2<f32>;
    var pane: vec2<f32>;
    var width: vec2<f32>;
    var blur: f32;
    var lines_1: vec2<f32>;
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
    var fine_1: f32;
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
    var rim_1: f32;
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
    let _e162 = type_48;
    let _e165 = type_48;
    let _e169 = type_48;
    let _e173 = type_48;
    if ((((_e162 < 1.5f) || (_e165 == 10f)) || (_e169 == 6f)) || (_e173 == 11f)) {
        {
            let _e177 = p_4;
            let _e185 = textureSample(pv_grStone_texture, pv_grStone_sampler, ((_e177 / vec2(11f)) + vec2<f32>(0.17f, 0.61f)));
            shell = _e185.xyz;
            let _e188 = p_4;
            let _e191 = surfaceSample((_e188 * 0.23f));
            large = _e191;
            let _e193 = p_4;
            let _e196 = large;
            let _e201 = surfaceSample(((_e193 * 1.52f) + vec2((_e196 * 0.49f))));
            chip = _e201;
            let _e204 = chip;
            let _e207 = large;
            fracture = abs((((0.69f * _e204) + (0.31f * _e207)) - 0.52f));
            let _e217 = fracture;
            let _e218 = fwidth(_e217);
            let _e221 = fracture;
            edge = smoothstep(0.001f, (0.036f + min(0.31f, _e218)), _e221);
            let _e227 = fracture;
            let _e228 = fwidth(_e227);
            let _e232 = edge;
            veins = (1f - ((0.037f / (0.037f + _e228)) * (1f - _e232)));
            let _e237 = vPlace_1;
            let _e242 = large;
            let _e245 = chip;
            let _e249 = shell;
            bedding = ((((_e237.y * 15.3f) + (2.56f * _e242)) + (_e245 * 1.31f)) + _e249.y);
            let _e253 = bedding;
            let _e258 = bedding;
            let _e259 = fwidth(_e258);
            band = (sin(_e253) * (1f - smoothstep(0.75f, 4.76f, _e259)));
            let _e265 = shell;
            let _e270 = chip;
            bright = clamp(((0.24f + (_e265.z * 1.88f)) + (_e270 * 0.35f)), 0.43f, 1.71f);
            let _e278 = type_48;
            let _e281 = vTags_1;
            if ((_e278 == 1f) && (_e281.x > 1.125f)) {
                {
                    let _e286 = p_4;
                    let _e289 = chip;
                    let _e294 = surfaceSample(((_e286 * 8.9f) + vec2((_e289 * 0.26f))));
                    grain = _e294;
                    let _e299 = vGrade_1;
                    let _e303 = large;
                    let _e307 = chip;
                    let _e311 = grain;
                    frost = smoothstep(0.22f, 0.91f, (((((0.72f * abs(_e299)) + (0.53f * _e303)) + (0.42f * _e307)) + (0.26f * _e311)) - 0.32f));
                    let _e318 = vPlace_1;
                    plane = dot(_e318, vec3<f32>(-0.14f, 1f, 0.207f));
                    let _e326 = plane;
                    let _e328 = large;
                    let _e332 = chip;
                    let _e336 = grain;
                    stratum = (((_e326 + (0.52f * _e328)) + (0.19f * _e332)) + (0.026f * _e336));
                    let _e340 = vPlace_1;
                    let _e346 = grain;
                    let _e348 = stratum;
                    cleave = vec2<f32>((dot(_e340.xz, vec2<f32>(1.37f, 2.4f)) + _e346), (_e348 * 14.3f));
                    let _e353 = cleave;
                    let _e355 = chip;
                    let _e362 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, ((_e353 + vec2((0.39f * _e355))) / vec2(256f)));
                    dust = _e362.xy;
                    let _e365 = stratum;
                    let _e369 = chip;
                    fine = ((_e365 * 41.7f) + (2.3f * _e369));
                    let _e373 = fine;
                    let _e378 = fine;
                    let _e379 = fwidth(_e378);
                    lines = (sin(_e373) * (1f - smoothstep(0.74f, 4.2f, _e379)));
                    let _e384 = stratum;
                    let _e387 = large;
                    let _e392 = grain;
                    let _e399 = stratum;
                    let _e400 = fwidth(_e399);
                    folds = (sin((((_e384 * 8.29f) + (_e387 * 5.4f)) + (1.63f * _e392))) * (1f - smoothstep(0.06f, 0.22f, _e400)));
                    let _e405 = vPlace_1;
                    let _e413 = large;
                    let _e417 = chip;
                    let _e421 = grain;
                    slip = (((dot(_e405, vec3<f32>(0.69f, 0.24f, -0.56f)) + (0.42f * _e413)) + (0.15f * _e417)) + (0.031f * _e421));
                    let _e425 = slip;
                    gap = (fract(_e425) - 0.5f);
                    let _e431 = slip;
                    let _e432 = fwidth(_e431);
                    aa = min(0.33f, _e432);
                    let _e438 = chip;
                    let _e441 = large;
                    let _e447 = aa;
                    reveal = (smoothstep(0.26f, 0.64f, ((0.65f * _e438) + (0.35f * _e441))) * (0.034f / (0.034f + _e447)));
                    let _e455 = aa;
                    let _e457 = gap;
                    let _e461 = reveal;
                    split = ((1f - smoothstep(0.003f, (0.017f + _e455), abs(_e457))) * _e461);
                    let _e467 = aa;
                    let _e469 = gap;
                    let _e475 = reveal;
                    lip = ((1f - smoothstep(0.004f, (0.023f + _e467), abs((_e469 - 0.032f)))) * _e475);
                    let _e486 = frost;
                    tint = mix(vec3<f32>(0.82f, 0.92f, 1f), vec3<f32>(1.13f, 1.08f, 1.03f), vec3(_e486));
                    let _e491 = grain;
                    let _e496 = dust;
                    let _e503 = shell;
                    let _e510 = chip;
                    grit = ((((0.52f * (_e491 - 0.5f)) + (0.43f * (_e496.x - 0.5f))) + (0.29f * (_e503.z - 0.31f))) + (0.23f * (_e510 - 0.5f)));
                    let _e518 = dust;
                    let _e523 = frost;
                    flakes = (smoothstep(0.6f, 0.9f, _e518.y) * (0.29f + (0.45f * _e523)));
                    let _e528 = diffuseColor;
                    let _e530 = diffuseColor;
                    let _e532 = tint;
                    let _e535 = grit;
                    let _e537 = flakes;
                    let _e540 = folds;
                    let _e544 = lines;
                    let _e548 = lip;
                    let _e552 = split;
                    let _e557 = (_e530.xyz * (_e532 * max(0.14f, ((((((1.02f + _e535) + _e537) + (0.043f * _e540)) + (0.051f * _e544)) + (0.78f * _e548)) - (0.66f * _e552)))));
                    diffuseColor.x = _e557.x;
                    diffuseColor.y = _e557.y;
                    diffuseColor.z = _e557.z;
                    let _e565 = vNormal_1;
                    let _e567 = vViewPosition_1;
                    rim = (1f - clamp(abs(dot(normalize(_e565), normalize(_e567))), 0f, 1f));
                    let _e582 = grDay;
                    let _e588 = large;
                    let _e591 = rim;
                    let _e592 = rim;
                    let _e598 = frost;
                    highlights = (((vec3<f32>(0.019f, 0.046f, 0.069f) * (0.14f + (0.65f * _e582))) * ((0.48f + (0.48f * _e588)) + (_e591 * _e592))) * (1f - (0.73f * _e598)));
                    let _e604 = frost;
                    let _e608 = grain;
                    iceRough = ((0.265f + (0.39f * _e604)) + (0.062f * _e608));
                    let _e613 = frost;
                    facet = (0.128f + (0.141f * _e613));
                }
            } else {
                let _e616 = type_48;
                if (_e616 == 1f) {
                    {
                        let _e625 = large;
                        through = (vec3<f32>(0.037f, 0.129f, 0.19f) * (0.64f + (0.55f * _e625)));
                        let _e630 = diffuseColor;
                        let _e632 = diffuseColor;
                        let _e640 = veins;
                        let _e644 = bright;
                        let _e649 = band;
                        let _e653 = (_e632.xyz * (mix(vec3<f32>(0.51f, 0.68f, 0.84f), vec3(1f), vec3(_e640)) * ((0.48f + (_e644 * 0.43f)) + (0.079f * _e649))));
                        diffuseColor.x = _e653.x;
                        diffuseColor.y = _e653.y;
                        diffuseColor.z = _e653.z;
                        let _e660 = through;
                        let _e662 = grDay;
                        let _e669 = edge;
                        highlights = ((_e660 * (0.29f + (_e662 * 0.42f))) * (0.55f + (0.45f * _e669)));
                        facet = 0.19f;
                    }
                } else {
                    let _e674 = type_48;
                    let _e677 = type_48;
                    if ((_e674 == 6f) || (_e677 == 11f)) {
                        {
                            let _e681 = vTags_1;
                            path = _e681.yz;
                            let _e684 = path;
                            let _e686 = path;
                            let _e688 = grTime;
                            adv = vec2<f32>(_e684.x, (_e686.y - (_e688 * 2.7f)));
                            let _e694 = adv;
                            let _e699 = surfaceSample((_e694 * vec2<f32>(4f, 0.27f)));
                            lift = _e699;
                            let _e701 = adv;
                            let _e706 = lift;
                            let _e711 = surfaceSample(((_e701 * vec2<f32>(11f, 0.94f)) + vec2((_e706 * 1.63f))));
                            skin = _e711;
                            let _e713 = adv;
                            let _e718 = skin;
                            let _e721 = surfaceSample(((_e713 * vec2<f32>(26f, 2.83f)) + vec2(_e718)));
                            vents = _e721;
                            let _e727 = skin;
                            let _e730 = vents;
                            fissure = (1f - smoothstep(0.005f, 0.116f, abs((((0.69f * _e727) + (0.31f * _e730)) - 0.5f))));
                            let _e741 = lift;
                            let _e745 = skin;
                            molten = smoothstep(0.39f, 0.73f, ((_e741 * 0.67f) + (0.33f * _e745)));
                            let _e752 = path;
                            let _e755 = path;
                            let _e759 = skin;
                            channel = smoothstep(0.01f, 0.19f, (min(_e752.x, (1f - _e755.x)) + (_e759 * 0.15f)));
                            let _e766 = fissure;
                            let _e769 = molten;
                            let _e774 = channel;
                            intensity = clamp(((((0.61f * _e766) + (0.78f * _e769)) + 0.287f) * _e774), 0f, 1f);
                            let _e780 = type_48;
                            if (_e780 == 11f) {
                                let _e785 = fissure;
                                let _e789 = large;
                                intensity = ((0.42f + (0.41f * _e785)) + (0.21f * _e789));
                            }
                            let _e792 = intensity;
                            let _e795 = grWeather;
                            intensity = (_e792 * (0.51f + (0.49f * _e795.w)));
                            let _e800 = diffuseColor;
                            let _e806 = bright;
                            let _e807 = (vec3<f32>(0.023f, 0.011f, 0.007f) * _e806);
                            diffuseColor.x = _e807.x;
                            diffuseColor.y = _e807.y;
                            diffuseColor.z = _e807.z;
                            let _e822 = intensity;
                            let _e825 = intensity;
                            highlights = (mix(vec3<f32>(0.87f, 0.026f, 0.002f), vec3<f32>(5.41f, 0.94f, 0.037f), vec3(_e822)) * _e825);
                            facet = 0.52f;
                        }
                    } else {
                        {
                            let _e828 = diffuseColor;
                            let _e830 = diffuseColor;
                            let _e832 = bright;
                            let _e835 = large;
                            let _e839 = band;
                            let _e845 = veins;
                            let _e849 = (_e830.xyz * ((_e832 * ((0.85f + (0.24f * _e835)) + (0.11f * _e839))) * (0.59f + (0.41f * _e845))));
                            diffuseColor.x = _e849.x;
                            diffuseColor.y = _e849.y;
                            diffuseColor.z = _e849.z;
                            let _e856 = type_48;
                            if (_e856 == 10f) {
                                let _e864 = veins;
                                let _e870 = grWeather;
                                highlights = ((vec3<f32>(0.31f, 0.018f, 0.002f) * pow((1f - _e864), 2f)) * (0.44f + _e870.w));
                            }
                            facet = 0.45f;
                        }
                    }
                }
            }
        }
    } else {
        let _e875 = type_48;
        let _e878 = type_48;
        if ((_e875 == 14f) || (_e878 == 15f)) {
            {
                let _e882 = vGrade_1;
                upright = abs(_e882);
                let _e885 = vPlace_1;
                let _e887 = vPlace_1;
                slope = (_e885.xz + (_e887.y * vec2<f32>(0.73f, 0.52f)));
                let _e895 = slope;
                let _e898 = surfaceSample((_e895 * 0.011f));
                cliff = _e898;
                let _e900 = slope;
                let _e903 = cliff;
                let _e908 = surfaceSample(((_e900 * 0.046f) + vec2((_e903 * 0.162f))));
                face = _e908;
                let _e910 = slope;
                let _e913 = surfaceSample((_e910 * 0.29f));
                stones = _e913;
                let _e916 = cliff;
                let _e919 = face;
                let _e923 = stones;
                let _e927 = slope;
                let _e930 = surfaceSample((_e927 * 1.72f));
                rock = ((((0.25f * _e916) + (0.43f * _e919)) + (0.22f * _e923)) + (0.1f * _e930));
                let _e934 = type_48;
                if (_e934 == 14f) {
                    {
                        let _e939 = vPlace_1;
                        let _e941 = cliff;
                        high = smoothstep(51f, 913f, (_e939.y + (_e941 * 116f)));
                        let _e947 = upright;
                        let _e950 = high;
                        let _e955 = rock;
                        retain = (((_e947 * 0.62f) + (_e950 * 0.29f)) + (0.89f * (_e955 - 0.49f)));
                        let _e963 = retain;
                        snow = smoothstep(0.518f, 0.79f, _e963);
                        let _e976 = face;
                        let _e980 = stones;
                        blue = mix(vec3<f32>(0.326f, 0.509f, 0.641f), vec3<f32>(0.917f, 0.966f, 0.998f), vec3(((0.26f + (0.54f * _e976)) + (0.15f * _e980))));
                        let _e994 = rock;
                        granite = mix(vec3<f32>(0.042f, 0.046f, 0.057f), vec3<f32>(0.25f, 0.234f, 0.198f), vec3(_e994));
                        let _e998 = diffuseColor;
                        let _e1000 = granite;
                        let _e1001 = blue;
                        let _e1002 = snow;
                        let _e1004 = mix(_e1000, _e1001, vec3(_e1002));
                        diffuseColor.x = _e1004.x;
                        diffuseColor.y = _e1004.y;
                        diffuseColor.z = _e1004.z;
                        let _e1016 = snow;
                        let _e1019 = grDay;
                        highlights = ((vec3<f32>(0.092f, 0.116f, 0.166f) * (0.31f + _e1016)) * _e1019);
                    }
                } else {
                    {
                        let _e1021 = vPlace_1;
                        let _e1024 = cliff;
                        let _e1028 = face;
                        let _e1031 = stones;
                        level = (((_e1021.y + (11f * _e1024)) + (3.46f * _e1028)) + _e1031);
                        let _e1034 = level;
                        let _e1038 = level;
                        let _e1045 = level;
                        band_1 = ((sin((_e1034 * 0.128f)) + (sin((_e1038 * 0.473f)) * 0.51f)) + (sin((_e1045 * 0.019f)) * 0.32f));
                        let _e1053 = band_1;
                        let _e1057 = level;
                        let _e1058 = fwidth(_e1057);
                        band_1 = (_e1053 * (1f - smoothstep(0.72f, 5.3f, _e1058)));
                        let _e1062 = grTerrain;
                        if (_e1062 == 4f) {
                            local_1 = vec3<f32>(0.216f, 0.088f, 0.048f);
                        } else {
                            local_1 = vec3<f32>(0.522f, 0.198f, 0.087f);
                        }
                        let _e1074 = local_1;
                        dust_1 = _e1074;
                        let _e1076 = grTerrain;
                        if (_e1076 == 4f) {
                            local_2 = vec3<f32>(0.048f, 0.028f, 0.021f);
                        } else {
                            local_2 = vec3<f32>(0.166f, 0.044f, 0.012f);
                        }
                        let _e1088 = local_2;
                        layers = _e1088;
                        let _e1090 = diffuseColor;
                        let _e1092 = layers;
                        let _e1093 = dust_1;
                        let _e1097 = rock;
                        let _e1100 = upright;
                        let _e1104 = band_1;
                        let _e1109 = mix(_e1092, _e1093, vec3(smoothstep(0.22f, 0.91f, (((0.86f * _e1097) + (0.34f * _e1100)) + (0.12f * _e1104)))));
                        diffuseColor.x = _e1109.x;
                        diffuseColor.y = _e1109.y;
                        diffuseColor.z = _e1109.z;
                        let _e1116 = diffuseColor;
                        let _e1118 = diffuseColor;
                        let _e1122 = rock;
                        let _e1126 = band_1;
                        let _e1129 = (_e1118.xyz * ((0.43f + (0.75f * _e1122)) + (0.096f * _e1126)));
                        diffuseColor.x = _e1129.x;
                        diffuseColor.y = _e1129.y;
                        diffuseColor.z = _e1129.z;
                    }
                }
                facet = 0.27f;
            }
        } else {
            let _e1137 = type_48;
            if (_e1137 == 3f) {
                {
                    let _e1140 = vTags_1;
                    units = (_e1140.yz / vec2<f32>(2.15f, 3.46f));
                    let _e1147 = units;
                    pane = fract(_e1147);
                    let _e1150 = units;
                    let _e1151 = fwidth(_e1150);
                    width = clamp(_e1151, vec2(0.014f), vec2(1f));
                    let _e1160 = units;
                    let _e1161 = fwidth(_e1160);
                    blur = smoothstep(0.25f, 1.63f, length(_e1161));
                    let _e1169 = width;
                    let _e1176 = width;
                    let _e1180 = pane;
                    lines_1 = smoothstep((vec2<f32>(0.064f, 0.12f) - (0.41f * _e1169)), (vec2<f32>(0.068f, 0.123f) + (0.57f * _e1176)), (vec2(0.5f) - abs((_e1180 - vec2(0.5f)))));
                    let _e1192 = vGrade_1;
                    wall = (1f - smoothstep(0.75f, 0.96f, abs(_e1192)));
                    let _e1197 = lines_1;
                    let _e1199 = lines_1;
                    let _e1203 = blur;
                    let _e1205 = wall;
                    glass = (mix((_e1197.x * _e1199.y), 0.586f, _e1203) * _e1205);
                    let _e1208 = vPlace_1;
                    let _e1210 = vPlace_1;
                    seed = (floor((vec2<f32>(_e1208.x, _e1210.z) * 0.011f)) * 29f);
                    let _e1219 = units;
                    let _e1221 = seed;
                    slot = (floor(_e1219) + _e1221);
                    let _e1224 = slot;
                    let _e1235 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((floor((_e1224 * 0.23f)) + vec2(0.5f)) / vec2(256f)), 0f);
                    zone = _e1235.xy;
                    let _e1238 = slot;
                    let _e1246 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((_e1238 + vec2(0.5f)) / vec2(256f)), 0f);
                    power = _e1246.xy;
                    let _e1251 = power;
                    let _e1254 = zone;
                    room = smoothstep(0.689f, 0.77f, (_e1251.x + (0.23f * (_e1254.x - 0.59f))));
                    let _e1262 = room;
                    let _e1265 = zone;
                    let _e1269 = blur;
                    room = mix(_e1262, (0.061f + (0.23f * _e1265.x)), _e1269);
                    let _e1271 = diffuseColor;
                    let _e1273 = diffuseColor;
                    let _e1279 = glass;
                    let _e1283 = mix(_e1273.xyz, vec3<f32>(0.022f, 0.055f, 0.086f), vec3((_e1279 * 0.85f)));
                    diffuseColor.x = _e1283.x;
                    diffuseColor.y = _e1283.y;
                    diffuseColor.z = _e1283.z;
                    let _e1298 = grDay;
                    let _e1301 = glass;
                    highlights = ((vec3<f32>(0.007f, 0.018f, 0.036f) + (vec3<f32>(0.049f, 0.064f, 0.086f) * _e1298)) * _e1301);
                    let _e1303 = highlights;
                    let _e1313 = zone;
                    let _e1318 = room;
                    let _e1320 = glass;
                    let _e1323 = grDay;
                    let _e1328 = power;
                    highlights = (_e1303 + ((((mix(vec3<f32>(0.93f, 0.46f, 0.165f), vec3<f32>(0.49f, 0.65f, 0.85f), vec3(step(0.74f, _e1313.y))) * _e1318) * _e1320) * (1f - _e1323)) * (0.79f + (0.6f * _e1328.y))));
                    let _e1334 = grTerrain;
                    if (_e1334 == 3f) {
                        {
                            let _e1338 = vNormal_1;
                            let _e1340 = vViewPosition_1;
                            gleam = pow((1f - abs(dot(normalize(_e1338), normalize(_e1340)))), 3f);
                            let _e1348 = highlights;
                            let _e1357 = gleam;
                            let _e1360 = glass;
                            highlights = (_e1348 + (mix(vec3<f32>(0.002f, 0.011f, 0.036f), vec3<f32>(0.11f, 0.065f, 0.09f), vec3(_e1357)) * _e1360));
                            let _e1363 = diffuseColor;
                            let _e1365 = diffuseColor;
                            let _e1369 = gleam;
                            let _e1372 = (_e1365.xyz * (0.24f + (0.29f * _e1369)));
                            diffuseColor.x = _e1372.x;
                            diffuseColor.y = _e1372.y;
                            diffuseColor.z = _e1372.z;
                        }
                    }
                }
            } else {
                let _e1379 = type_48;
                if (_e1379 == 4f) {
                    {
                        let _e1382 = diffuseColor;
                        let _e1386 = grTime;
                        let _e1389 = vPlace_1;
                        highlights = (_e1382.xyz * (2.5f + (0.45f * sin(((_e1386 * 3.1f) + _e1389.z)))));
                    }
                } else {
                    let _e1396 = type_48;
                    if (_e1396 == 5f) {
                        {
                            let _e1399 = vTags_1;
                            grid = abs((fract((_e1399.yz * vec2<f32>(5f, 3f))) - vec2(0.5f)));
                            let _e1413 = grid;
                            let _e1415 = grid;
                            seam = smoothstep(0.426f, 0.5f, max(_e1413.x, _e1415.y));
                            let _e1420 = diffuseColor;
                            let _e1422 = diffuseColor;
                            let _e1425 = seam;
                            let _e1429 = (_e1422.xyz * (0.78f + (_e1425 * 2.45f)));
                            diffuseColor.x = _e1429.x;
                            diffuseColor.y = _e1429.y;
                            diffuseColor.z = _e1429.z;
                        }
                    } else {
                        let _e1436 = type_48;
                        let _e1439 = type_48;
                        if ((_e1436 == 7f) || (_e1439 == 13f)) {
                            {
                                let _e1443 = p_4;
                                leaves = (_e1443 * 3.93f);
                                let _e1447 = leaves;
                                let _e1448 = vPlace_1;
                                let _e1454 = surfaceSample((_e1447 + vec2((_e1448.y * 0.47f))));
                                leaf = _e1454;
                                let _e1456 = vPlace_1;
                                let _e1460 = vPlace_1;
                                let _e1466 = leaf;
                                let _e1469 = surfaceSample((((_e1456.xy * 12.3f) + vec2((_e1460.z * 4.68f))) + vec2(_e1466)));
                                fine_1 = _e1469;
                                let _e1471 = vPlace_1;
                                let _e1475 = vPlace_1;
                                let _e1481 = fine_1;
                                let _e1484 = surfaceSample((((_e1471.zy * 7.7f) + vec2((_e1475.x * 5.36f))) + vec2(_e1481)));
                                spray = _e1484;
                                let _e1487 = leaf;
                                let _e1490 = fine_1;
                                let _e1494 = spray;
                                opacity = (((0.36f * _e1487) + (0.35f * _e1490)) + (0.29f * _e1494));
                                let _e1498 = vTags_1;
                                blade = length(((_e1498.yz - vec2(0.5f)) * 2f));
                                let _e1507 = vNormal_1;
                                let _e1509 = vViewPosition_1;
                                amount = abs(dot(normalize(_e1507), normalize(_e1509)));
                                let _e1514 = type_48;
                                if (_e1514 == 13f) {
                                    let _e1519 = blade;
                                    local_3 = (0.286f + (0.36f * pow(_e1519, 2f)));
                                } else {
                                    let _e1527 = amount;
                                    local_3 = (0.21f + (0.32f * (1f - _e1527)));
                                }
                                let _e1532 = local_3;
                                cut = _e1532;
                                let _e1534 = opacity;
                                let _e1535 = cut;
                                if (_e1534 < _e1535) {
                                    discard;
                                }
                                let _e1537 = diffuseColor;
                                let _e1539 = diffuseColor;
                                let _e1542 = leaf;
                                let _e1547 = fine_1;
                                let _e1549 = fine_1;
                                let _e1552 = (_e1539.xyz * ((0.26f + (_e1542 * 0.68f)) + ((1.41f * _e1547) * _e1549)));
                                diffuseColor.x = _e1552.x;
                                diffuseColor.y = _e1552.y;
                                diffuseColor.z = _e1552.z;
                                let _e1559 = diffuseColor;
                                let _e1566 = grDay;
                                let _e1569 = fine_1;
                                highlights = (((_e1559.xyz * vec3<f32>(0.21f, 0.26f, 0.06f)) * _e1566) * (0.41f + _e1569));
                            }
                        } else {
                            let _e1572 = type_48;
                            if (_e1572 == 9f) {
                                {
                                    let _e1575 = raw;
                                    let _e1580 = grTime;
                                    let _e1585 = surfaceSample(((_e1575 * vec2<f32>(1.6f, 5.1f)) + vec2((_e1580 * 0.81f))));
                                    wave = _e1585;
                                    let _e1587 = raw;
                                    let _e1592 = grTime;
                                    let _e1597 = surfaceSample(((_e1587 * vec2<f32>(7.5f, 23.3f)) - vec2((_e1592 * 1.62f))));
                                    ripple = _e1597;
                                    let _e1602 = vObserver_1;
                                    f = (0.031f + (0.91f * pow((1f - abs(normalize(_e1602).y)), 5f)));
                                    let _e1616 = f;
                                    let _e1618 = grDay;
                                    let _e1621 = wave;
                                    highlights = (((vec3<f32>(0.53f, 0.235f, 0.085f) * _e1616) * _e1618) * (0.75f + (_e1621 * 0.52f)));
                                    let _e1626 = highlights;
                                    let _e1634 = wave;
                                    let _e1637 = ripple;
                                    let _e1642 = grWeather;
                                    highlights = (_e1626 + ((vec3<f32>(0.47f, 0.263f, 0.173f) * smoothstep(0.63f, 0.91f, ((0.63f * _e1634) + (0.37f * _e1637)))) * _e1642.x));
                                    let _e1646 = grTerrain;
                                    if (_e1646 == 3f) {
                                        {
                                            let _e1649 = vPlace_1;
                                            let _e1655 = grTime;
                                            let _e1660 = surfaceSample(((_e1649.xz * vec2<f32>(0.047f, 0.16f)) + vec2((_e1655 * 0.11f))));
                                            bend = _e1660;
                                            let _e1662 = vPlace_1;
                                            let _e1668 = bend;
                                            let _e1673 = ripple;
                                            let _e1678 = surfaceSample((((_e1662.xz * vec2<f32>(0.067f, 0.003f)) + vec2((_e1668 * 2.7f))) + vec2((_e1673 * 0.59f))));
                                            band_2 = _e1678;
                                            let _e1680 = vPlace_1;
                                            let _e1686 = bend;
                                            let _e1691 = surfaceSample((vec2<f32>((_e1680.x * 0.011f), 3f) + vec2((_e1686 * 0.18f))));
                                            mask = _e1691;
                                            let _e1696 = vPlace_1;
                                            rim_1 = (1f - smoothstep(0f, 139f, abs((_e1696.z + 560f))));
                                            let _e1710 = bend;
                                            highlights = (vec3<f32>(0.006f, 0.019f, 0.039f) * (0.51f + (0.75f * _e1710)));
                                            let _e1714 = highlights;
                                            let _e1724 = mask;
                                            let _e1728 = band_2;
                                            let _e1734 = wave;
                                            let _e1740 = rim_1;
                                            let _e1746 = mask;
                                            highlights = (_e1714 + ((((mix(vec3<f32>(0.077f, 0.29f, 0.46f), vec3<f32>(0.84f, 0.24f, 0.059f), vec3(step(0.48f, _e1724))) * pow(_e1728, 4f)) * (0.46f + (0.76f * _e1734))) * (0.12f + (0.88f * _e1740))) * (0.26f + (0.74f * _e1746))));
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
    let _e1751 = terrainProperties;
    roughnessFactor = _e1751.x;
    let _e1754 = type_48;
    if (_e1754 == 1f) {
        let _e1757 = iceRough;
        roughnessFactor = _e1757;
    }
    let _e1758 = type_48;
    if (_e1758 == 2f) {
        roughnessFactor = 0.64f;
    }
    let _e1762 = type_48;
    let _e1765 = type_48;
    let _e1769 = type_48;
    if (((_e1762 == 3f) || (_e1765 == 5f)) || (_e1769 == 9f)) {
        roughnessFactor = 0.161f;
    }
    let _e1774 = vNormal_1;
    normal = normalize(_e1774);
    let _e1778 = normal;
    let _e1779 = gl_FrontFacing_1;
    if _e1779 {
        local_4 = 1f;
    } else {
        local_4 = -1f;
    }
    let _e1784 = local_4;
    normal = (_e1778 * _e1784);
    let _e1786 = facet;
    if (_e1786 > 0f) {
        {
            let _e1789 = p_4;
            let _e1797 = textureSample(pv_grStone_texture, pv_grStone_sampler, ((_e1789 / vec2(11f)) + vec2<f32>(0.17f, 0.61f)));
            bevel = (_e1797.xy - vec2(0.5f));
            let _e1803 = normal;
            let _e1804 = bevel;
            let _e1809 = facet;
            normal = normalize((_e1803 + (vec3<f32>(_e1804.x, _e1804.y, 0f) * _e1809)));
        }
    }
    let _e1816 = totalEmissiveRadiance;
    let _e1817 = highlights;
    totalEmissiveRadiance = (_e1816 + _e1817);
    let _e1819 = normal;
    let _e1820 = viewMatrix;
    let _e1821 = inverseTransformDirection(_e1819, _e1820);
    lightingNormal = _e1821;
    let _e1823 = vViewPosition_1;
    let _e1824 = viewMatrix;
    let _e1825 = inverseTransformDirection(_e1823, _e1824);
    toEye = _e1825;
    let _e1827 = vNormal_1;
    let _e1828 = dpdx(_e1827);
    let _e1830 = vNormal_1;
    let _e1831 = pv_dFdy_2(_e1830);
    dxy = max(abs(_e1828), abs(_e1831));
    let _e1836 = roughnessFactor;
    let _e1838 = dxy;
    let _e1840 = dxy;
    let _e1842 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e1836) + max(_e1838.x, max(_e1840.y, _e1842.z))), 0.0525f, 1f);
    let _e1850 = totalEmissiveRadiance;
    let _e1851 = surfaceWorld_1;
    let _e1852 = lightingNormal;
    let _e1853 = toEye;
    let _e1854 = diffuseColor;
    let _e1856 = roughnessFactor;
    let _e1857 = terrainProperties;
    let _e1859 = terrainLighting(_e1851, _e1852, _e1853, _e1854.xyz, _e1856, _e1857.y);
    outgoingLight = (_e1850 + _e1859);
    let _e1862 = grFog;
    let _e1866 = grDay;
    let _e1870 = grFlash;
    mist = (_e1862.xyz * ((0.136f + (0.864f * _e1866)) + (0.24f * _e1870)));
    let _e1876 = range;
    let _e1878 = grFog;
    optical = (1f - exp((-(_e1876) * _e1878.w)));
    let _e1884 = outgoingLight;
    let _e1885 = mist;
    let _e1886 = optical;
    outgoingLight = mix(_e1884, _e1885, vec3(_e1886));
    let _e1889 = outgoingLight;
    let _e1890 = diffuseColor;
    pv_fragColor = vec4<f32>(_e1889.x, _e1889.y, _e1889.z, _e1890.w);
    let _e1896 = grKind;
    if (_e1896 > 0.5f) {
        let _e1899 = pv_fragColor;
        let _e1901 = pv_fragColor;
        let _e1903 = grHaze;
        let _e1904 = optical;
        let _e1905 = optical;
        let _e1908 = mix(_e1901.xyz, _e1903, vec3((_e1904 * _e1905)));
        pv_fragColor.x = _e1908.x;
        pv_fragColor.y = _e1908.y;
        pv_fragColor.z = _e1908.z;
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