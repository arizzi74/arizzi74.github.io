var e={label:`terrain-slab`,vertex:`struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_direction: vec3<f32>,
    pv_iceEast: vec3<f32>,
    pv_sunVec: vec3<f32>,
    pv_patchOffset: vec2<f32>,
    pv_tClock: f32,
    pv_fade: f32,
    pv_iceHeight: f32,
    pv_iceCover: f32,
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
    @location(0) icePoint: vec3<f32>,
    @location(1) iceNormal: vec3<f32>,
    @location(2) iceCut: vec3<f32>,
    @location(3) vNormal: vec3<f32>,
    @location(4) vViewPosition: vec3<f32>,
    @location(5) surfaceWorld: vec3<f32>,
    @location(6) surfaceColor: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> icePoint: vec3<f32>;
var<private> iceNormal: vec3<f32>;
var<private> iceCut: vec3<f32>;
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
    var m: mat3x3<f32>;
    var localPosition: vec4<f32>;
    var localBasis: mat3x3<f32>;
    var scale2_: vec3<f32>;
    var projectedPosition: vec4<f32>;

    let _e64 = normal_1;
    objectNormal = _e64;
    let _e66 = position_1;
    transformed = _e66;
    let _e68 = normal_1;
    iceNormal = _e68;
    let _e69 = instanceMatrix;
    let _e70 = position_1;
    icePoint = (_e69 * vec4<f32>(_e70.x, _e70.y, _e70.z, 1f)).xyz;
    let _e78 = instanceMatrix;
    m = mat3x3<f32>(_e78[0].xyz, _e78[1].xyz, _e78[2].xyz);
    let _e89 = m;
    let _e90 = normal_1;
    let _e93 = m[0];
    let _e96 = m[0];
    let _e100 = m[1];
    let _e103 = m[1];
    let _e107 = m[2];
    let _e110 = m[2];
    iceNormal = (_e89 * (_e90 / vec3<f32>(dot(_e93, _e96), dot(_e100, _e103), dot(_e107, _e110))));
    let _e115 = position_1;
    iceCut = _e115;
    let _e116 = transformed;
    localPosition = vec4<f32>(_e116.x, _e116.y, _e116.z, 1f);
    surfaceColor = vec3(1f);
    let _e125 = instanceMatrix;
    let _e126 = localPosition;
    localPosition = (_e125 * _e126);
    let _e128 = instanceMatrix;
    localBasis = mat3x3<f32>(_e128[0].xyz, _e128[1].xyz, _e128[2].xyz);
    let _e141 = localBasis[0];
    let _e144 = localBasis[0];
    let _e148 = localBasis[1];
    let _e151 = localBasis[1];
    let _e155 = localBasis[2];
    let _e158 = localBasis[2];
    scale2_ = vec3<f32>(dot(_e141, _e144), dot(_e148, _e151), dot(_e155, _e158));
    let _e162 = localBasis;
    let _e163 = objectNormal;
    let _e164 = scale2_;
    objectNormal = (_e162 * (_e163 / max(_e164, vec3(0.0000001f))));
    let _e170 = surfaceColor;
    let _e171 = instanceColor_1;
    surfaceColor = (_e170 * _e171);
    let _e173 = modelViewMatrix;
    let _e174 = localPosition;
    projectedPosition = (_e173 * _e174);
    let _e177 = normalMatrix;
    let _e178 = objectNormal;
    vNormal = normalize((_e177 * _e178));
    let _e181 = projectedPosition;
    vViewPosition = -(_e181.xyz);
    let _e184 = modelMatrix;
    let _e185 = localPosition;
    surfaceWorld = (_e184 * _e185).xyz;
    let _e189 = projectionMatrix;
    let _e190 = projectedPosition;
    gl_Position = (_e189 * _e190);
    return;
}

fn main_1() {
    let _e65 = pv_uniforms;
    modelMatrix = _e65.pv_modelMatrix;
    let _e67 = pv_uniforms;
    modelViewMatrix = _e67.pv_modelViewMatrix;
    let _e69 = pv_uniforms;
    projectionMatrix = _e69.pv_projectionMatrix;
    let _e71 = pv_uniforms;
    normalMatrix = _e71.pv_normalMatrix;
    let _e73 = pv_instanceMatrix_0_1;
    let _e74 = pv_instanceMatrix_1_1;
    let _e75 = pv_instanceMatrix_2_1;
    let _e76 = pv_instanceMatrix_3_1;
    instanceMatrix = mat4x4<f32>(vec4<f32>(_e73.x, _e73.y, _e73.z, _e73.w), vec4<f32>(_e74.x, _e74.y, _e74.z, _e74.w), vec4<f32>(_e75.x, _e75.y, _e75.z, _e75.w), vec4<f32>(_e76.x, _e76.y, _e76.z, _e76.w));
    pv_main();
    let _e99 = gl_Position;
    let _e101 = gl_Position;
    gl_Position.z = ((_e99.z + _e101.w) * 0.5f);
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
    let _e98 = icePoint;
    let _e100 = iceNormal;
    let _e102 = iceCut;
    let _e104 = vNormal;
    let _e106 = vViewPosition;
    let _e108 = surfaceWorld;
    let _e110 = surfaceColor;
    let _e112 = gl_Position;
    return VertexOutput(_e98, _e100, _e102, _e104, _e106, _e108, _e110, _e112);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_direction: vec3<f32>,
    pv_iceEast: vec3<f32>,
    pv_sunVec: vec3<f32>,
    pv_patchOffset: vec2<f32>,
    pv_tClock: f32,
    pv_fade: f32,
    pv_iceHeight: f32,
    pv_iceCover: f32,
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

var<private> direction: vec3<f32>;
var<private> iceEast: vec3<f32>;
var<private> sunVec: vec3<f32>;
var<private> patchOffset: vec2<f32>;
var<private> tClock: f32;
var<private> fade: f32;
var<private> iceHeight: f32;
var<private> iceCover: f32;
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
var pv_rocks_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_rocks_sampler: sampler;
@group(0) @binding(3)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(4)
var pv_terrainShadowMap_sampler: sampler;
var<private> icePoint_1: vec3<f32>;
var<private> iceNormal_1: vec3<f32>;
var<private> iceCut_1: vec3<f32>;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e77 = value_1;
    let _e78 = dpdy(_e77);
    return -(_e78);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e77 = value_3;
    let _e78 = dpdy(_e77);
    return -(_e78);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e77 = value_5;
    let _e78 = dpdy(_e77);
    return -(_e78);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e77 = value_7;
    let _e78 = dpdy(_e77);
    return -(_e78);
}

fn iceNoise(p: vec2<f32>) -> vec4<f32> {
    var p_1: vec2<f32>;
    var dx: vec2<f32>;
    var dy: vec2<f32>;
    var q: vec2<f32>;

    p_1 = p;
    let _e77 = p_1;
    let _e81 = dpdx((_e77 / vec2(256f)));
    dx = _e81;
    let _e83 = p_1;
    let _e87 = pv_dFdy_1((_e83 / vec2(256f)));
    dy = _e87;
    let _e89 = p_1;
    q = fract(_e89);
    let _e92 = p_1;
    let _e94 = q;
    let _e95 = q;
    let _e99 = q;
    p_1 = (floor(_e92) + ((_e94 * _e95) * (vec2(3f) - (2f * _e99))));
    let _e105 = p_1;
    let _e112 = dx;
    let _e113 = dy;
    let _e114 = textureSampleGrad(pv_rocks_texture, pv_rocks_sampler, ((_e105 + vec2(0.5f)) / vec2(256f)), _e112, _e113);
    return (_e114 - vec4(0.5f));
}

fn glacier(relief: ptr<function, vec2<f32>>, spindrift: ptr<function, f32>) -> vec4<f32> {
    var p_2: vec2<f32>;
    var n: vec3<f32>;
    var slope: f32;
    var wind: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.91f, -0.415f), vec2<f32>(0.415f, 0.91f));
    var turn: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.61f, 0.792f), vec2<f32>(-0.792f, 0.61f));
    var q_1: vec2<f32>;
    var shelf: vec4<f32>;
    var basin: vec4<f32>;
    var fold: vec4<f32>;
    var wall: vec4<f32>;
    var shards: vec4<f32>;
    var ripples: vec4<f32>;
    var grit: vec4<f32>;
    var sparkle: vec4<f32>;
    var height: f32;
    var section: vec2<f32>;
    var layers: f32;
    var core: f32;
    var rift: f32;
    var span: f32;
    var fissure: f32;
    var shelfEdge: f32;
    var stress: f32;
    var crack: f32;
    var flow: vec2<f32>;
    var scour: f32;
    var deposit: f32;
    var snow: f32;
    var shade: f32;
    var occlusion: f32;
    var cap: f32;
    var ice: vec3<f32>;
    var powder: vec3<f32>;
    var col: vec3<f32>;
    var slopeNoise: vec2<f32>;
    var gust: vec2<f32>;
    var plume: f32;
    var flakes: f32;

    let _e77 = icePoint_1;
    let _e79 = patchOffset;
    p_2 = (_e77.xz + _e79);
    let _e82 = iceNormal_1;
    n = normalize(_e82);
    let _e85 = n;
    slope = length(_e85.xz);
    let _e107 = wind;
    let _e108 = p_2;
    q_1 = (_e107 * _e108);
    let _e111 = q_1;
    let _e114 = iceNoise((_e111 * 0.00166f));
    shelf = _e114;
    let _e116 = turn;
    let _e117 = q_1;
    let _e123 = shelf;
    let _e128 = iceNoise((((_e116 * _e117) * vec2<f32>(0.004f, 0.009f)) + (_e123.xy * 0.96f)));
    basin = _e128;
    let _e130 = q_1;
    let _e135 = basin;
    let _e140 = shelf;
    let _e145 = iceNoise((((_e130 * vec2<f32>(0.011f, 0.028f)) + (_e135.zw * 0.93f)) + (_e140.xy * 2.7f)));
    fold = _e145;
    let _e147 = turn;
    let _e148 = q_1;
    let _e154 = fold;
    let _e159 = basin;
    let _e164 = iceNoise(((((_e147 * _e148) * vec2<f32>(0.068f, 0.102f)) + (_e154.xz * 0.78f)) + (_e159.yz * 2.17f)));
    wall = _e164;
    let _e166 = q_1;
    let _e171 = wall;
    let _e176 = fold;
    let _e181 = iceNoise((((_e166 * vec2<f32>(0.08f, 0.27f)) + (_e171.xy * 0.56f)) + (_e176.zy * 0.41f)));
    shards = _e181;
    let _e183 = turn;
    let _e184 = q_1;
    let _e190 = shards;
    let _e195 = iceNoise((((_e183 * _e184) * vec2<f32>(0.68f, 1.35f)) + (_e190.wy * 0.52f)));
    ripples = _e195;
    let _e197 = q_1;
    let _e200 = ripples;
    let _e205 = iceNoise(((_e197 * 5.26f) + (_e200.xy * 0.63f)));
    grit = _e205;
    let _e207 = q_1;
    let _e213 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e207 * 2.15f) / vec2(256f)));
    sparkle = (_e213 - vec4(0.5f));
    let _e218 = icePoint_1;
    let _e221 = shelf;
    let _e226 = basin;
    let _e231 = fold;
    let _e236 = wall;
    height = ((((_e218.y + (43f * _e221.z)) + (14f * _e226.z)) + (4.3f * _e231.y)) + (0.56f * _e236.w));
    let _e241 = q_1;
    let _e248 = height;
    section = vec2<f32>(dot(_e241, vec2<f32>(0.007f, -0.009f)), (0.037f * _e248));
    let _e252 = section;
    let _e253 = iceNoise(_e252);
    let _e256 = section;
    let _e259 = iceNoise((_e256 * 3.4f));
    let _e264 = section;
    let _e267 = iceNoise((_e264 * 11.7f));
    layers = ((_e253.x + (0.53f * _e259.y)) + (0.27f * _e267.z));
    let _e274 = layers;
    let _e278 = basin;
    let _e283 = fold;
    let _e288 = wall;
    let _e293 = shards;
    core = clamp((((((0.53f + (0.33f * _e274)) + (0.36f * _e278.x)) + (0.35f * _e283.x)) + (0.31f * _e288.w)) + (0.21f * _e293.w)), 0f, 1f);
    let _e301 = basin;
    let _e304 = fold;
    let _e309 = wall;
    let _e314 = shards;
    rift = (((_e301.y + (0.23f * _e304.z)) + (0.045f * _e309.x)) + (0.011f * _e314.z));
    let _e319 = rift;
    span = abs(_e319);
    let _e325 = span;
    let _e331 = rift;
    let _e332 = fwidth(_e331);
    fissure = ((1f - smoothstep(0.004f, 0.025f, _e325)) * (1f - smoothstep(0.012f, 0.08f, _e332)));
    let _e340 = span;
    let _e346 = rift;
    let _e347 = fwidth(_e346);
    shelfEdge = ((1f - smoothstep(0.011f, 0.073f, _e340)) * (1f - smoothstep(0.032f, 0.16f, _e347)));
    let _e352 = shards;
    let _e355 = wall;
    let _e360 = ripples;
    stress = ((_e352.x + (0.69f * _e355.z)) + (0.11f * _e360.x));
    let _e368 = stress;
    let _e375 = stress;
    let _e376 = fwidth(_e375);
    crack = ((1f - smoothstep(0.006f, 0.057f, abs(_e368))) * (1f - smoothstep(0.055f, 0.21f, _e376)));
    let _e381 = q_1;
    let _e386 = wall;
    let _e391 = fold;
    let _e396 = basin;
    flow = (((_e381 + (vec2<f32>(0.33f, -0.48f) * _e386.y)) + (4.15f * _e391.xy)) + (13.5f * _e396.xz));
    let _e401 = flow;
    let _e406 = iceNoise((_e401 * vec2<f32>(0.051f, 0.36f)));
    let _e409 = flow;
    let _e414 = iceNoise((_e409 * vec2<f32>(0.18f, 1.65f)));
    scour = (_e406.y + (0.44f * _e414.x));
    let _e420 = scour;
    let _e425 = shelf;
    let _e430 = basin;
    let _e435 = fold;
    let _e440 = wall;
    let _e445 = shards;
    let _e450 = ripples;
    deposit = (((((((0.5f + (_e420 * 0.28f)) + (0.37f * _e425.w)) + (0.59f * _e430.w)) + (0.31f * _e435.y)) + (0.29f * _e440.x)) + (0.16f * _e445.x)) + (0.087f * _e450.x));
    let _e457 = deposit;
    let _e459 = shelfEdge;
    let _e463 = slope;
    snow = smoothstep(0.18f, 0.67f, ((_e457 - (0.56f * _e459)) - (0.73f * _e463)));
    let _e471 = shelf;
    let _e476 = basin;
    let _e481 = fold;
    let _e486 = wall;
    let _e491 = shards;
    shade = smoothstep(0.09f, 0.74f, (((((0.62f + (_e471.x * 0.26f)) + (_e476.z * 0.36f)) + (_e481.w * 0.44f)) + (_e486.y * 0.35f)) + (_e491.x * 0.18f)));
    let _e500 = shade;
    occlusion = (0.67f + (0.33f * _e500));
    let _e506 = n;
    let _e511 = iceCut_1;
    cap = (smoothstep(0.52f, 0.98f, _e506.y) * smoothstep(0.16f, 0.62f, _e511.y));
    let _e517 = snow;
    let _e520 = cap;
    snow = mix((0.16f * _e517), 1f, _e520);
    let _e522 = core;
    let _e526 = iceCut_1;
    core = clamp((((_e522 * 0.82f) + (0.27f * _e526.y)) + 0.05f), 0f, 1f);
    let _e535 = occlusion;
    let _e541 = iceCut_1;
    occlusion = (_e535 * (0.34f + (0.66f * smoothstep(-0.17f, 0.73f, _e541.y))));
    let _e555 = core;
    let _e556 = core;
    ice = mix(vec3<f32>(0.027f, 0.071f, 0.104f), vec3<f32>(0.251f, 0.472f, 0.579f), vec3((_e555 * _e556)));
    let _e561 = ice;
    let _e568 = core;
    let _e569 = layers;
    ice = (_e561 + (vec3<f32>(0.063f, 0.088f, 0.093f) * smoothstep(0.41f, 0.78f, (_e568 + (_e569 * 0.33f)))));
    let _e576 = ice;
    let _e579 = shade;
    let _e583 = grit;
    ice = (_e576 * ((0.84f + (0.19f * _e579)) + (0.22f * _e583.z)));
    let _e588 = ice;
    let _e591 = crack;
    ice = (_e588 * (1f - (0.49f * _e591)));
    let _e603 = shade;
    powder = mix(vec3<f32>(0.14f, 0.265f, 0.365f), vec3<f32>(0.704f, 0.79f, 0.892f), vec3(_e603));
    let _e607 = powder;
    let _e610 = scour;
    let _e614 = shards;
    let _e619 = ripples;
    let _e624 = grit;
    let _e629 = sparkle;
    powder = (_e607 * (((((0.923f + (0.16f * _e610)) + (0.133f * _e614.x)) + (0.146f * _e619.y)) + (0.19f * _e624.y)) + (0.17f * _e629.z)));
    let _e634 = ice;
    let _e635 = powder;
    let _e636 = snow;
    col = mix(_e634, _e635, vec3(_e636));
    let _e640 = col;
    let _e641 = occlusion;
    let _e643 = fissure;
    col = (_e640 * (_e641 * (1f - (_e643 * 0.81f))));
    let _e650 = fold;
    let _e654 = wall;
    let _e659 = shards;
    let _e664 = ripples;
    let _e669 = grit;
    slopeNoise = (((((0.063f * _e650.xy) + (0.091f * _e654.xy)) + (0.113f * _e659.xw)) + (0.121f * _e664.zw)) + (0.135f * _e669.yz));
    let _e674 = slopeNoise;
    let _e676 = sparkle;
    let _e682 = snow;
    let _e684 = scour;
    slopeNoise = (_e674 + ((0.181f * _e676.xy) + ((vec2<f32>(0.02f, 0.115f) * _e682) * _e684)));
    let _e688 = slopeNoise;
    let _e689 = wind;
    (*relief) = (_e688 * _e689);
    let _e691 = q_1;
    let _e696 = tClock;
    gust = (_e691 - (vec2<f32>(4.3f, -0.48f) * _e696));
    let _e700 = gust;
    let _e706 = wall;
    let _e710 = iceNoise(((_e700 * vec2<f32>(0.024f, 0.068f)) + (0.34f * _e706.xy)));
    plume = _e710.w;
    let _e713 = gust;
    let _e719 = plume;
    let _e723 = iceNoise(((_e713 * vec2<f32>(0.093f, 0.91f)) + vec2((0.73f * _e719))));
    flakes = _e723.z;
    let _e728 = plume;
    let _e730 = flakes;
    let _e736 = snow;
    (*spindrift) = (smoothstep(0.035f, 0.49f, (_e728 + (0.39f * _e730))) * (0.22f + (0.78f * _e736)));
    let _e740 = col;
    let _e741 = snow;
    return vec4<f32>(_e740.x, _e740.y, _e740.z, _e741);
}

fn iceRelief(n_1: vec3<f32>, slope_1: vec2<f32>) -> vec3<f32> {
    var n_2: vec3<f32>;
    var slope_2: vec2<f32>;
    var grad: vec3<f32>;

    n_2 = n_1;
    slope_2 = slope_1;
    let _e79 = viewMatrix;
    let _e89 = iceEast;
    let _e90 = slope_2;
    let _e93 = iceEast;
    let _e94 = direction;
    let _e96 = slope_2;
    grad = (mat3x3<f32>(_e79[0].xyz, _e79[1].xyz, _e79[2].xyz) * ((_e89 * _e90.x) + (cross(_e93, _e94) * _e96.y)));
    let _e102 = n_2;
    let _e103 = grad;
    let _e105 = n_2;
    let _e106 = grad;
    let _e107 = n_2;
    return normalize(((_e102 + _e103) - (_e105 * dot(_e106, _e107))));
}

fn frostLight(light: vec3<f32>, n_3: vec3<f32>, V: vec3<f32>, dist: f32, snow_1: f32, spindrift_1: f32) -> vec3<f32> {
    var light_1: vec3<f32>;
    var n_4: vec3<f32>;
    var V_1: vec3<f32>;
    var dist_1: f32;
    var snow_2: f32;
    var spindrift_2: f32;
    var altitude: f32;
    var day: f32;
    var dusk: f32;
    var toward: f32;
    var fresnel: f32;
    var clear: f32;
    var fog: vec3<f32>;
    var mist: f32;
    var tau: f32;

    light_1 = light;
    n_4 = n_3;
    V_1 = V;
    dist_1 = dist;
    snow_2 = snow_1;
    spindrift_2 = spindrift_1;
    let _e87 = sunVec;
    let _e88 = direction;
    altitude = dot(_e87, _e88);
    let _e96 = altitude;
    day = (0.055f + (0.945f * smoothstep(-0.236f, 0.066f, _e96)));
    let _e101 = altitude;
    dusk = exp((-(abs((_e101 + 0.052f))) * 6f));
    let _e111 = V_1;
    let _e113 = sunVec;
    toward = max(0f, dot(-(_e111), _e113));
    let _e118 = n_4;
    let _e119 = V_1;
    fresnel = pow((1f - clamp(dot(_e118, _e119), 0f, 1f)), 4f);
    let _e129 = snow_2;
    clear = (1f - _e129);
    let _e132 = light_1;
    let _e135 = snow_2;
    light_1 = (_e132 * (0.68f + (0.17f * _e135)));
    let _e139 = light_1;
    let _e144 = day;
    let _e146 = fresnel;
    let _e150 = clear;
    light_1 = (_e139 + (((vec3<f32>(0.075f, 0.145f, 0.2f) * _e144) * _e146) * (0.19f + (0.81f * _e150))));
    let _e159 = day;
    let _e165 = dusk;
    let _e169 = toward;
    fog = ((vec3<f32>(0.253f, 0.383f, 0.548f) * _e159) + ((vec3<f32>(0.304f, 0.105f, 0.032f) * _e165) * (0.28f + (0.72f * _e169))));
    let _e175 = spindrift_2;
    let _e179 = dist_1;
    mist = (_e175 * (1f - smoothstep(230f, 600f, _e179)));
    let _e184 = light_1;
    let _e189 = day;
    let _e192 = mist;
    light_1 = mix(_e184, (vec3<f32>(0.633f, 0.79f, 0.917f) * _e189), vec3((0.112f * _e192)));
    let _e196 = dist_1;
    let _e199 = spindrift_2;
    let _e204 = spindrift_2;
    tau = ((_e196 * (0.000109f + (0.00014f * _e199))) + (0.12f * _e204));
    let _e208 = light_1;
    let _e209 = fog;
    let _e211 = tau;
    return mix(_e208, _e209, vec3((1f - exp(-(_e211)))));
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e79 = vector_1;
    let _e85 = matrix_1;
    return normalize((vec4<f32>(_e79.x, _e79.y, _e79.z, 0f) * _e85).xyz);
}

fn terrainShadow(p_3: vec3<f32>, n_5: vec3<f32>) -> f32 {
    var p_4: vec3<f32>;
    var n_6: vec3<f32>;
    var projected: vec4<f32>;
    var q_2: vec3<f32>;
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

    p_4 = p_3;
    n_6 = n_5;
    let _e79 = terrainShadowParams;
    let _e83 = terrainProperties;
    if ((_e79.w < 0.5f) || (_e83.w < 0.5f)) {
        return 1f;
    }
    let _e89 = terrainShadowMatrix;
    let _e90 = p_4;
    let _e91 = n_6;
    let _e92 = terrainShadowParams;
    let _e95 = (_e90 + (_e91 * _e92.y));
    projected = (_e89 * vec4<f32>(_e95.x, _e95.y, _e95.z, 1f));
    let _e103 = projected;
    let _e105 = projected;
    q_2 = (_e103.xyz / vec3(_e105.w));
    let _e116 = q_2;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e116.xy));
    let _e121 = projected;
    let _e125 = q_2;
    let _e130 = q_2;
    let _e135 = uv;
    let _e141 = uv;
    if (((((_e121.w <= 0f) || (_e125.z <= 0f)) || (_e130.z >= 1f)) || any((_e135 < vec2(0f)))) || any((_e141 > vec2(1f)))) {
        return 1f;
    }
    let _e148 = q_2;
    let _e150 = terrainShadowParams;
    reference = (_e148.z + _e150.x);
    let _e155 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e155);
    let _e158 = size;
    maximum = (_e158 - vec2(1i));
    let _e163 = uv;
    let _e164 = size;
    centre = (_e163 * vec2<f32>(_e164));
    let _e169 = terrainShadowParams;
    zoom = max(0.58f, _e169.z);
    loop {
        let _e178 = y;
        if !((_e178 <= 1i)) {
            break;
        }
        x = -1i;
        loop {
            let _e188 = x;
            if !((_e188 <= 1i)) {
                break;
            }
            {
                let _e195 = centre;
                let _e196 = zoom;
                let _e197 = x;
                let _e198 = y;
                let _e207 = maximum;
                tap = clamp(vec2<i32>((_e195 + (_e196 * vec2<f32>(f32(_e197), f32(_e198))))), vec2(0i), _e207);
                let _e210 = tap;
                let _e212 = terrainDepthLoad( _e210, 0i);
                stored = _e212.x;
                let _e215 = shadow;
                let _e216 = reference;
                let _e217 = stored;
                shadow = (_e215 + step(_e216, _e217));
            }
            continuing {
                let _e192 = x;
                x = (_e192 + 1i);
            }
        }
        continuing {
            let _e182 = y;
            y = (_e182 + 1i);
        }
    }
    let _e220 = shadow;
    return (_e220 / 9f);
}

fn surfaceBRDF(n_7: vec3<f32>, v: vec3<f32>, l: vec3<f32>, color: vec3<f32>, rough: f32, metal: f32) -> vec3<f32> {
    var n_8: vec3<f32>;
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

    n_8 = n_7;
    v_1 = v;
    l_1 = l;
    color_1 = color;
    rough_1 = rough;
    metal_1 = metal;
    let _e88 = n_8;
    let _e89 = l_1;
    nl = max(0f, dot(_e88, _e89));
    let _e94 = n_8;
    let _e95 = v_1;
    nv = max(0.0001f, dot(_e94, _e95));
    let _e99 = l_1;
    let _e100 = v_1;
    h = normalize((_e99 + _e100));
    let _e105 = n_8;
    let _e106 = h;
    nh = max(0f, dot(_e105, _e106));
    let _e110 = v_1;
    let _e111 = h;
    vh = clamp(dot(_e110, _e111), 0f, 1f);
    let _e117 = rough_1;
    let _e118 = rough_1;
    alpha = (_e117 * _e118);
    let _e121 = alpha;
    let _e122 = alpha;
    a2_ = (_e121 * _e122);
    let _e125 = nh;
    let _e126 = nh;
    let _e128 = a2_;
    d = (((_e125 * _e126) * (_e128 - 1f)) + 1f);
    let _e135 = a2_;
    let _e138 = d;
    let _e140 = d;
    D = (_e135 / max(0.0000001f, ((3.1415927f * _e138) * _e140)));
    let _e147 = nl;
    let _e148 = nv;
    let _e149 = nv;
    let _e152 = a2_;
    let _e155 = a2_;
    let _e159 = nv;
    let _e160 = nl;
    let _e161 = nl;
    let _e164 = a2_;
    let _e167 = a2_;
    G = (0.5f / max(0.000001f, ((_e147 * sqrt((((_e148 * _e149) * (1f - _e152)) + _e155))) + (_e159 * sqrt((((_e160 * _e161) * (1f - _e164)) + _e167))))));
    let _e177 = color_1;
    let _e178 = metal_1;
    f0_ = mix(vec3(0.04f), _e177, vec3(_e178));
    let _e182 = f0_;
    let _e184 = f0_;
    let _e188 = vh;
    F = (_e182 + ((vec3(1f) - _e184) * pow((1f - _e188), 5f)));
    let _e195 = nl;
    let _e196 = D;
    let _e197 = G;
    let _e199 = F;
    let _e201 = color_1;
    let _e203 = metal_1;
    return (_e195 * (((_e196 * _e197) * _e199) + (_e201 * ((1f - _e203) * 0.3183099f))));
}

fn terrainLighting(world: vec3<f32>, N: vec3<f32>, V_2: vec3<f32>, color_2: vec3<f32>, rough_2: f32, metal_2: f32) -> vec3<f32> {
    var world_1: vec3<f32>;
    var N_1: vec3<f32>;
    var V_3: vec3<f32>;
    var color_3: vec3<f32>;
    var rough_3: f32;
    var metal_3: f32;
    var indirect: vec3<f32>;
    var i: i32 = 0i;
    var offset: i32;
    var up: f32;
    var light_2: vec3<f32>;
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
    var q_3: f32;
    var decline: f32;
    var a: f32;

    world_1 = world;
    N_1 = N;
    V_3 = V_2;
    color_3 = color_2;
    rough_3 = rough_2;
    metal_3 = metal_2;
    let _e87 = terrainAmbient;
    indirect = _e87.xyz;
    loop {
        let _e92 = i;
        let _e93 = terrainLightCounts;
        if !((_e92 < i32(_e93.y))) {
            break;
        }
        {
            let _e101 = i;
            offset = (_e101 * 3i);
            let _e107 = N_1;
            let _e108 = offset;
            let _e110 = terrainHemisphere[_e108];
            up = (0.5f + (0.5f * dot(_e107, _e110.xyz)));
            let _e116 = indirect;
            let _e117 = offset;
            let _e121 = terrainHemisphere[(_e117 + 2i)];
            let _e123 = offset;
            let _e127 = terrainHemisphere[(_e123 + 1i)];
            let _e129 = up;
            indirect = (_e116 + mix(_e121.xyz, _e127.xyz, vec3(_e129)));
        }
        continuing {
            let _e98 = i;
            i = (_e98 + 1i);
        }
    }
    let _e133 = indirect;
    let _e134 = color_3;
    let _e137 = metal_3;
    light_2 = ((_e133 * _e134) * ((1f - _e137) * 0.3183099f));
    loop {
        let _e145 = i_1;
        let _e146 = terrainLightCounts;
        if !((_e145 < i32(_e146.x))) {
            break;
        }
        {
            let _e154 = i_1;
            offset_1 = (_e154 * 2i);
            let _e158 = offset_1;
            let _e160 = terrainDirections[_e158];
            source = _e160;
            let _e162 = source;
            if (_e162.w > 0.5f) {
                let _e166 = world_1;
                let _e167 = N_1;
                let _e168 = terrainShadow(_e166, _e167);
                local = _e168;
            } else {
                local = 1f;
            }
            let _e171 = local;
            exposure = _e171;
            let _e173 = light_2;
            let _e174 = N_1;
            let _e175 = V_3;
            let _e176 = source;
            let _e178 = color_3;
            let _e179 = rough_3;
            let _e180 = metal_3;
            let _e181 = surfaceBRDF(_e174, _e175, _e176.xyz, _e178, _e179, _e180);
            let _e182 = offset_1;
            let _e186 = terrainDirections[(_e182 + 1i)];
            let _e189 = exposure;
            light_2 = (_e173 + ((_e181 * _e186.xyz) * _e189));
        }
        continuing {
            let _e151 = i_1;
            i_1 = (_e151 + 1i);
        }
    }
    loop {
        let _e194 = i_2;
        let _e195 = terrainLightCounts;
        if !((_e194 < i32(_e195.z))) {
            break;
        }
        {
            let _e203 = i_2;
            offset_2 = (_e203 * 4i);
            let _e207 = offset_2;
            let _e209 = terrainLamps[_e207];
            source_1 = _e209;
            let _e211 = offset_2;
            let _e215 = terrainLamps[(_e211 + 1i)];
            emission = _e215;
            let _e217 = offset_2;
            let _e221 = terrainLamps[(_e217 + 2i)];
            axis = _e221;
            let _e223 = source_1;
            let _e225 = world_1;
            ray = (_e223.xyz - _e225);
            let _e229 = ray;
            distance_ = max(0.00001f, length(_e229));
            let _e233 = ray;
            let _e234 = distance_;
            L = (_e233 / vec3(_e234));
            let _e240 = distance_;
            let _e241 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e240, _e241.w)));
            let _e247 = source_1;
            if (_e247.w > 0f) {
                {
                    let _e251 = distance_;
                    let _e252 = source_1;
                    q_3 = (_e251 / _e252.w);
                    let _e258 = q_3;
                    let _e259 = q_3;
                    let _e261 = q_3;
                    let _e263 = q_3;
                    decline = max(0f, (1f - (((_e258 * _e259) * _e261) * _e263)));
                    let _e268 = exposure_1;
                    let _e269 = decline;
                    let _e270 = decline;
                    exposure_1 = (_e268 * (_e269 * _e270));
                }
            }
            let _e273 = axis;
            if (_e273.w >= -1f) {
                {
                    let _e278 = L;
                    let _e279 = axis;
                    let _e282 = axis;
                    let _e286 = offset_2;
                    let _e290 = terrainLamps[(_e286 + 3i)];
                    let _e292 = axis;
                    a = clamp(((dot(_e278, _e279.xyz) - _e282.w) / max(0.00001f, (_e290.x - _e292.w))), 0f, 1f);
                    let _e301 = exposure_1;
                    let _e302 = a;
                    let _e303 = a;
                    let _e307 = a;
                    exposure_1 = (_e301 * ((_e302 * _e303) * (3f - (2f * _e307))));
                }
            }
            let _e312 = light_2;
            let _e313 = N_1;
            let _e314 = V_3;
            let _e315 = L;
            let _e316 = color_3;
            let _e317 = rough_3;
            let _e318 = metal_3;
            let _e319 = surfaceBRDF(_e313, _e314, _e315, _e316, _e317, _e318);
            let _e320 = emission;
            let _e323 = exposure_1;
            light_2 = (_e312 + ((_e319 * _e320.xyz) * _e323));
        }
        continuing {
            let _e200 = i_2;
            i_2 = (_e200 + 1i);
        }
    }
    let _e326 = light_2;
    return _e326;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var relief_1: vec2<f32>;
    var spindrift_3: f32;
    var crust: vec4<f32>;
    var roughnessFactor: f32;
    var normal: vec3<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;
    var dist_2: f32;
    var n_9: vec3<f32>;
    var V_4: vec3<f32>;

    let _e75 = terrainColor;
    let _e77 = surfaceColor_1;
    let _e78 = (_e75.xyz * _e77);
    let _e79 = terrainColor;
    diffuseColor = vec4<f32>(_e78.x, _e78.y, _e78.z, _e79.w);
    let _e92 = glacier((&relief_1), (&spindrift_3));
    crust = _e92;
    let _e94 = diffuseColor;
    let _e96 = diffuseColor;
    let _e98 = crust;
    let _e100 = (_e96.xyz * _e98.xyz);
    diffuseColor.x = _e100.x;
    diffuseColor.y = _e100.y;
    diffuseColor.z = _e100.z;
    let _e107 = terrainProperties;
    roughnessFactor = _e107.x;
    let _e112 = crust;
    roughnessFactor = mix(0.49f, 0.83f, _e112.w);
    let _e115 = vNormal_1;
    normal = normalize(_e115);
    let _e118 = normal;
    let _e119 = relief_1;
    let _e120 = iceRelief(_e118, _e119);
    normal = _e120;
    let _e124 = normal;
    let _e125 = viewMatrix;
    let _e126 = inverseTransformDirection(_e124, _e125);
    lightingNormal = _e126;
    let _e128 = vViewPosition_1;
    let _e129 = viewMatrix;
    let _e130 = inverseTransformDirection(_e128, _e129);
    toEye = _e130;
    let _e132 = vNormal_1;
    let _e133 = dpdx(_e132);
    let _e135 = vNormal_1;
    let _e136 = pv_dFdy_2(_e135);
    dxy = max(abs(_e133), abs(_e136));
    let _e141 = roughnessFactor;
    let _e143 = dxy;
    let _e145 = dxy;
    let _e147 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e141) + max(_e143.x, max(_e145.y, _e147.z))), 0.0525f, 1f);
    let _e155 = totalEmissiveRadiance;
    let _e156 = surfaceWorld_1;
    let _e157 = lightingNormal;
    let _e158 = toEye;
    let _e159 = diffuseColor;
    let _e161 = roughnessFactor;
    let _e162 = terrainProperties;
    let _e164 = terrainLighting(_e156, _e157, _e158, _e159.xyz, _e161, _e162.y);
    outgoingLight = (_e155 + _e164);
    let _e167 = vViewPosition_1;
    dist_2 = length(_e167);
    let _e170 = normal;
    let _e171 = viewMatrix;
    let _e172 = inverseTransformDirection(_e170, _e171);
    n_9 = _e172;
    let _e174 = vViewPosition_1;
    let _e176 = viewMatrix;
    let _e177 = inverseTransformDirection(normalize(_e174), _e176);
    V_4 = _e177;
    let _e180 = diffuseColor;
    let _e182 = iceCover;
    diffuseColor.w = (_e180.w * _e182);
    let _e184 = outgoingLight;
    let _e185 = n_9;
    let _e186 = V_4;
    let _e187 = dist_2;
    let _e188 = crust;
    let _e190 = spindrift_3;
    let _e191 = frostLight(_e184, _e185, _e186, _e187, _e188.w, _e190);
    outgoingLight = _e191;
    let _e192 = outgoingLight;
    let _e193 = diffuseColor;
    pv_fragColor = vec4<f32>(_e192.x, _e192.y, _e192.z, _e193.w);
    return;
}

fn main_1() {
    let _e75 = pv_uniforms;
    direction = _e75.pv_direction;
    let _e77 = pv_uniforms;
    iceEast = _e77.pv_iceEast;
    let _e79 = pv_uniforms;
    sunVec = _e79.pv_sunVec;
    let _e81 = pv_uniforms;
    patchOffset = _e81.pv_patchOffset;
    let _e83 = pv_uniforms;
    tClock = _e83.pv_tClock;
    let _e85 = pv_uniforms;
    fade = _e85.pv_fade;
    let _e87 = pv_uniforms;
    iceHeight = _e87.pv_iceHeight;
    let _e89 = pv_uniforms;
    iceCover = _e89.pv_iceCover;
    let _e91 = pv_uniforms;
    terrainColor = _e91.pv_terrainColor;
    let _e93 = pv_uniforms;
    terrainProperties = _e93.pv_terrainProperties;
    let _e95 = pv_uniforms;
    terrainShadowParams = _e95.pv_terrainShadowParams;
    let _e97 = pv_uniforms;
    terrainLightCounts = _e97.pv_terrainLightCounts;
    let _e99 = pv_uniforms;
    terrainAmbient = _e99.pv_terrainAmbient;
    let _e101 = pv_uniforms;
    terrainShadowMatrix = _e101.pv_terrainShadowMatrix;
    let _e108 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e108;
    let _e114 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e114;
    let _e120 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e120;
    let _e126 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e126;
    let _e132 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e132;
    let _e138 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e138;
    let _e144 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e144;
    let _e150 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e150;
    let _e156 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e156;
    let _e162 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e162;
    let _e168 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e168;
    let _e174 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e174;
    let _e180 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e180;
    let _e186 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e186;
    let _e192 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e192;
    let _e198 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e198;
    let _e204 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e204;
    let _e210 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e210;
    let _e216 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e216;
    let _e222 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e222;
    let _e228 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e228;
    let _e234 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e234;
    let _e240 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e240;
    let _e246 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e246;
    let _e252 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e252;
    let _e258 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e258;
    let _e264 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e264;
    let _e270 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e270;
    let _e276 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e276;
    let _e282 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e282;
    let _e288 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e288;
    let _e294 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e294;
    let _e300 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e300;
    let _e306 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e306;
    let _e312 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e312;
    let _e318 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e318;
    let _e324 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e324;
    let _e330 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e330;
    let _e331 = pv_uniforms;
    viewMatrix = _e331.pv_viewMatrix;
    pv_main();
    return;
}

@fragment
fn main(@location(0) icePoint: vec3<f32>, @location(1) iceNormal: vec3<f32>, @location(2) iceCut: vec3<f32>, @location(3) vNormal: vec3<f32>, @location(4) vViewPosition: vec3<f32>, @location(5) surfaceWorld: vec3<f32>, @location(6) surfaceColor: vec3<f32>) -> FragmentOutput {
    icePoint_1 = icePoint;
    iceNormal_1 = iceNormal;
    iceCut_1 = iceCut;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    main_1();
    let _e120 = pv_fragColor;
    return FragmentOutput(_e120);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1},{name:`instanceMatrix`,type:`mat4`,size:16,location:2,columns:4},{name:`instanceColor`,type:`vec3`,size:3,location:6,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`direction`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`iceEast`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`sunVec`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`patchOffset`,type:`vec2`,count:1,array:!1,offset:288,stride:8,columns:1,rows:2,kind:`float`},{name:`tClock`,type:`float`,count:1,array:!1,offset:296,stride:4,columns:1,rows:1,kind:`float`},{name:`fade`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`iceHeight`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`iceCover`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:368,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:384,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:400,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:464,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:592,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:688,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1072,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:1136,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:3,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};