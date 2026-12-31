var e={label:`terrain-glacier`,vertex:`struct PeriluneUniforms {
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
    pv_iceSun: vec3<f32>,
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
var<private> icePoint: vec3<f32>;
var<private> iceNormal: vec3<f32>;
var<private> vNormal: vec3<f32>;
var<private> vViewPosition: vec3<f32>;
var<private> surfaceWorld: vec3<f32>;
var<private> surfaceColor: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var objectNormal: vec3<f32>;
    var transformed: vec3<f32>;
    var localPosition: vec4<f32>;
    var projectedPosition: vec4<f32>;

    let _e59 = normal_1;
    objectNormal = _e59;
    let _e61 = position_1;
    transformed = _e61;
    let _e63 = normal_1;
    iceNormal = _e63;
    let _e64 = position_1;
    icePoint = _e64;
    let _e65 = transformed;
    localPosition = vec4<f32>(_e65.x, _e65.y, _e65.z, 1f);
    surfaceColor = vec3(1f);
    let _e74 = modelViewMatrix;
    let _e75 = localPosition;
    projectedPosition = (_e74 * _e75);
    let _e78 = normalMatrix;
    let _e79 = objectNormal;
    vNormal = normalize((_e78 * _e79));
    let _e82 = projectedPosition;
    vViewPosition = -(_e82.xyz);
    let _e85 = modelMatrix;
    let _e86 = localPosition;
    surfaceWorld = (_e85 * _e86).xyz;
    let _e90 = projectionMatrix;
    let _e91 = projectedPosition;
    gl_Position = (_e90 * _e91);
    return;
}

fn main_1() {
    let _e60 = pv_uniforms;
    modelMatrix = _e60.pv_modelMatrix;
    let _e62 = pv_uniforms;
    modelViewMatrix = _e62.pv_modelViewMatrix;
    let _e64 = pv_uniforms;
    projectionMatrix = _e64.pv_projectionMatrix;
    let _e66 = pv_uniforms;
    normalMatrix = _e66.pv_normalMatrix;
    pv_main();
    let _e69 = gl_Position;
    let _e71 = gl_Position;
    gl_Position.z = ((_e69.z + _e71.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e76 = icePoint;
    let _e78 = iceNormal;
    let _e80 = vNormal;
    let _e82 = vViewPosition;
    let _e84 = surfaceWorld;
    let _e86 = surfaceColor;
    let _e88 = gl_Position;
    return VertexOutput(_e76, _e78, _e80, _e82, _e84, _e86, _e88);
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
    pv_iceSun: vec3<f32>,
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
var<private> iceSun: vec3<f32>;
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
var pv_iceShade_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_iceShade_sampler: sampler;
@group(0) @binding(5)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(6)
var pv_terrainShadowMap_sampler: sampler;
var<private> icePoint_1: vec3<f32>;
var<private> iceNormal_1: vec3<f32>;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e81 = value_1;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e81 = value_3;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e81 = value_5;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e81 = value_7;
    let _e82 = dpdy(_e81);
    return -(_e82);
}

fn shadowCoord(p: vec2<f32>) -> vec2<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e82 = p_1;
    let _e84 = p_1;
    return (vec2(0.5f) + ((sign(_e82) * (sqrt((abs(_e84) + vec2(9f))) - vec2(3f))) / vec2(74f)));
}

fn iceShadow(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var slope: vec2<f32>;
    var foot: vec2<f32>;
    var nearBlock: f32;
    var farBlock: f32;
    var shadow: f32;
    var solar: f32;

    p_3 = p_2;
    let _e81 = iceCover;
    let _e84 = p_3;
    let _e85 = p_3;
    if ((_e81 < 0.001f) || (dot(_e84, _e85) > 2250000f)) {
        return 1f;
    }
    let _e91 = iceSun;
    let _e94 = iceSun;
    slope = (_e91.xz / vec2(max(0.22f, _e94.y)));
    let _e100 = p_3;
    let _e101 = shadowCoord(_e100);
    let _e103 = textureSampleLevel(pv_iceShade_texture, pv_iceShade_sampler, _e101, 0f);
    foot = _e103.xy;
    let _e106 = p_3;
    let _e108 = slope;
    let _e111 = shadowCoord((_e106 + (4.4f * _e108)));
    let _e113 = textureSampleLevel(pv_iceShade_texture, pv_iceShade_sampler, _e111, 0f);
    nearBlock = (_e113.x * 48f);
    let _e118 = p_3;
    let _e120 = slope;
    let _e123 = shadowCoord((_e118 + (13f * _e120)));
    let _e125 = textureSampleLevel(pv_iceShade_texture, pv_iceShade_sampler, _e123, 0f);
    farBlock = (_e125.x * 48f);
    let _e132 = nearBlock;
    let _e136 = farBlock;
    shadow = max(smoothstep(2f, 6f, _e132), smoothstep(8f, 18f, _e136));
    let _e140 = shadow;
    let _e144 = iceSun;
    let _e150 = p_3;
    solar = ((_e140 * smoothstep(-0.1f, 0.22f, _e144.y)) * smoothstep(60f, 136f, length(_e150)));
    let _e156 = iceCover;
    let _e158 = foot;
    let _e162 = solar;
    return (1f - (_e156 * max((0.48f * _e158.y), (0.43f * _e162))));
}

fn iceNoise(p_4: vec2<f32>) -> vec4<f32> {
    var p_5: vec2<f32>;
    var dx: vec2<f32>;
    var dy: vec2<f32>;
    var q: vec2<f32>;

    p_5 = p_4;
    let _e81 = p_5;
    let _e85 = dpdx((_e81 / vec2(256f)));
    dx = _e85;
    let _e87 = p_5;
    let _e91 = pv_dFdy_1((_e87 / vec2(256f)));
    dy = _e91;
    let _e93 = p_5;
    q = fract(_e93);
    let _e96 = p_5;
    let _e98 = q;
    let _e99 = q;
    let _e103 = q;
    p_5 = (floor(_e96) + ((_e98 * _e99) * (vec2(3f) - (2f * _e103))));
    let _e109 = p_5;
    let _e116 = dx;
    let _e117 = dy;
    let _e118 = textureSampleGrad(pv_rocks_texture, pv_rocks_sampler, ((_e109 + vec2(0.5f)) / vec2(256f)), _e116, _e117);
    return (_e118 - vec4(0.5f));
}

fn glacier(relief: ptr<function, vec2<f32>>, spindrift: ptr<function, f32>) -> vec4<f32> {
    var p_6: vec2<f32>;
    var n: vec3<f32>;
    var slope_1: f32;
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
    var ice: vec3<f32>;
    var powder: vec3<f32>;
    var col: vec3<f32>;
    var slopeNoise: vec2<f32>;
    var gust: vec2<f32>;
    var plume: f32;
    var flakes: f32;

    let _e81 = icePoint_1;
    let _e83 = patchOffset;
    p_6 = (_e81.xz + _e83);
    let _e86 = iceNormal_1;
    n = normalize(_e86);
    let _e89 = n;
    slope_1 = length(_e89.xz);
    let _e111 = wind;
    let _e112 = p_6;
    q_1 = (_e111 * _e112);
    let _e115 = q_1;
    let _e118 = iceNoise((_e115 * 0.00166f));
    shelf = _e118;
    let _e120 = turn;
    let _e121 = q_1;
    let _e127 = shelf;
    let _e132 = iceNoise((((_e120 * _e121) * vec2<f32>(0.004f, 0.009f)) + (_e127.xy * 0.96f)));
    basin = _e132;
    let _e134 = q_1;
    let _e139 = basin;
    let _e144 = shelf;
    let _e149 = iceNoise((((_e134 * vec2<f32>(0.011f, 0.028f)) + (_e139.zw * 0.93f)) + (_e144.xy * 2.7f)));
    fold = _e149;
    let _e151 = turn;
    let _e152 = q_1;
    let _e158 = fold;
    let _e163 = basin;
    let _e168 = iceNoise(((((_e151 * _e152) * vec2<f32>(0.068f, 0.102f)) + (_e158.xz * 0.78f)) + (_e163.yz * 2.17f)));
    wall = _e168;
    let _e170 = q_1;
    let _e175 = wall;
    let _e180 = fold;
    let _e185 = iceNoise((((_e170 * vec2<f32>(0.08f, 0.27f)) + (_e175.xy * 0.56f)) + (_e180.zy * 0.41f)));
    shards = _e185;
    let _e187 = turn;
    let _e188 = q_1;
    let _e194 = shards;
    let _e199 = iceNoise((((_e187 * _e188) * vec2<f32>(0.68f, 1.35f)) + (_e194.wy * 0.52f)));
    ripples = _e199;
    let _e201 = q_1;
    let _e204 = ripples;
    let _e209 = iceNoise(((_e201 * 5.26f) + (_e204.xy * 0.63f)));
    grit = _e209;
    let _e211 = q_1;
    let _e217 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e211 * 2.15f) / vec2(256f)));
    sparkle = (_e217 - vec4(0.5f));
    let _e222 = icePoint_1;
    let _e225 = shelf;
    let _e230 = basin;
    let _e235 = fold;
    let _e240 = wall;
    height = ((((_e222.y + (43f * _e225.z)) + (14f * _e230.z)) + (4.3f * _e235.y)) + (0.56f * _e240.w));
    let _e245 = q_1;
    let _e252 = height;
    section = vec2<f32>(dot(_e245, vec2<f32>(0.007f, -0.009f)), (0.037f * _e252));
    let _e256 = section;
    let _e257 = iceNoise(_e256);
    let _e260 = section;
    let _e263 = iceNoise((_e260 * 3.4f));
    let _e268 = section;
    let _e271 = iceNoise((_e268 * 11.7f));
    layers = ((_e257.x + (0.53f * _e263.y)) + (0.27f * _e271.z));
    let _e278 = layers;
    let _e282 = basin;
    let _e287 = fold;
    let _e292 = wall;
    let _e297 = shards;
    core = clamp((((((0.53f + (0.33f * _e278)) + (0.36f * _e282.x)) + (0.35f * _e287.x)) + (0.31f * _e292.w)) + (0.21f * _e297.w)), 0f, 1f);
    let _e305 = basin;
    let _e308 = fold;
    let _e313 = wall;
    let _e318 = shards;
    rift = (((_e305.y + (0.23f * _e308.z)) + (0.045f * _e313.x)) + (0.011f * _e318.z));
    let _e323 = rift;
    span = abs(_e323);
    let _e329 = span;
    let _e335 = rift;
    let _e336 = fwidth(_e335);
    fissure = ((1f - smoothstep(0.004f, 0.025f, _e329)) * (1f - smoothstep(0.012f, 0.08f, _e336)));
    let _e344 = span;
    let _e350 = rift;
    let _e351 = fwidth(_e350);
    shelfEdge = ((1f - smoothstep(0.011f, 0.073f, _e344)) * (1f - smoothstep(0.032f, 0.16f, _e351)));
    let _e356 = shards;
    let _e359 = wall;
    let _e364 = ripples;
    stress = ((_e356.x + (0.69f * _e359.z)) + (0.11f * _e364.x));
    let _e372 = stress;
    let _e379 = stress;
    let _e380 = fwidth(_e379);
    crack = ((1f - smoothstep(0.006f, 0.057f, abs(_e372))) * (1f - smoothstep(0.055f, 0.21f, _e380)));
    let _e385 = q_1;
    let _e390 = wall;
    let _e395 = fold;
    let _e400 = basin;
    flow = (((_e385 + (vec2<f32>(0.33f, -0.48f) * _e390.y)) + (4.15f * _e395.xy)) + (13.5f * _e400.xz));
    let _e405 = flow;
    let _e410 = iceNoise((_e405 * vec2<f32>(0.051f, 0.36f)));
    let _e413 = flow;
    let _e418 = iceNoise((_e413 * vec2<f32>(0.18f, 1.65f)));
    scour = (_e410.y + (0.44f * _e418.x));
    let _e424 = scour;
    let _e429 = shelf;
    let _e434 = basin;
    let _e439 = fold;
    let _e444 = wall;
    let _e449 = shards;
    let _e454 = ripples;
    deposit = (((((((0.5f + (_e424 * 0.28f)) + (0.37f * _e429.w)) + (0.59f * _e434.w)) + (0.31f * _e439.y)) + (0.29f * _e444.x)) + (0.16f * _e449.x)) + (0.087f * _e454.x));
    let _e461 = deposit;
    let _e463 = shelfEdge;
    let _e467 = slope_1;
    snow = smoothstep(0.18f, 0.67f, ((_e461 - (0.56f * _e463)) - (0.73f * _e467)));
    let _e475 = shelf;
    let _e480 = basin;
    let _e485 = fold;
    let _e490 = wall;
    let _e495 = shards;
    shade = smoothstep(0.09f, 0.74f, (((((0.62f + (_e475.x * 0.26f)) + (_e480.z * 0.36f)) + (_e485.w * 0.44f)) + (_e490.y * 0.35f)) + (_e495.x * 0.18f)));
    let _e504 = shade;
    occlusion = (0.67f + (0.33f * _e504));
    let _e516 = core;
    let _e517 = core;
    ice = mix(vec3<f32>(0.027f, 0.071f, 0.104f), vec3<f32>(0.251f, 0.472f, 0.579f), vec3((_e516 * _e517)));
    let _e522 = ice;
    let _e529 = core;
    let _e530 = layers;
    ice = (_e522 + (vec3<f32>(0.063f, 0.088f, 0.093f) * smoothstep(0.41f, 0.78f, (_e529 + (_e530 * 0.33f)))));
    let _e537 = ice;
    let _e540 = shade;
    let _e544 = grit;
    ice = (_e537 * ((0.84f + (0.19f * _e540)) + (0.22f * _e544.z)));
    let _e549 = ice;
    let _e552 = crack;
    ice = (_e549 * (1f - (0.49f * _e552)));
    let _e564 = shade;
    powder = mix(vec3<f32>(0.14f, 0.265f, 0.365f), vec3<f32>(0.704f, 0.79f, 0.892f), vec3(_e564));
    let _e568 = powder;
    let _e571 = scour;
    let _e575 = shards;
    let _e580 = ripples;
    let _e585 = grit;
    let _e590 = sparkle;
    powder = (_e568 * (((((0.923f + (0.16f * _e571)) + (0.133f * _e575.x)) + (0.146f * _e580.y)) + (0.19f * _e585.y)) + (0.17f * _e590.z)));
    let _e595 = ice;
    let _e596 = powder;
    let _e597 = snow;
    col = mix(_e595, _e596, vec3(_e597));
    let _e601 = col;
    let _e602 = occlusion;
    let _e604 = fissure;
    col = (_e601 * (_e602 * (1f - (_e604 * 0.81f))));
    let _e611 = fold;
    let _e615 = wall;
    let _e620 = shards;
    let _e625 = ripples;
    let _e630 = grit;
    slopeNoise = (((((0.063f * _e611.xy) + (0.091f * _e615.xy)) + (0.113f * _e620.xw)) + (0.121f * _e625.zw)) + (0.135f * _e630.yz));
    let _e635 = slopeNoise;
    let _e637 = sparkle;
    let _e643 = snow;
    let _e645 = scour;
    slopeNoise = (_e635 + ((0.181f * _e637.xy) + ((vec2<f32>(0.02f, 0.115f) * _e643) * _e645)));
    let _e649 = slopeNoise;
    let _e650 = wind;
    (*relief) = (_e649 * _e650);
    let _e652 = q_1;
    let _e657 = tClock;
    gust = (_e652 - (vec2<f32>(4.3f, -0.48f) * _e657));
    let _e661 = gust;
    let _e667 = wall;
    let _e671 = iceNoise(((_e661 * vec2<f32>(0.024f, 0.068f)) + (0.34f * _e667.xy)));
    plume = _e671.w;
    let _e674 = gust;
    let _e680 = plume;
    let _e684 = iceNoise(((_e674 * vec2<f32>(0.093f, 0.91f)) + vec2((0.73f * _e680))));
    flakes = _e684.z;
    let _e689 = plume;
    let _e691 = flakes;
    let _e697 = snow;
    (*spindrift) = (smoothstep(0.035f, 0.49f, (_e689 + (0.39f * _e691))) * (0.22f + (0.78f * _e697)));
    let _e701 = col;
    let _e702 = snow;
    return vec4<f32>(_e701.x, _e701.y, _e701.z, _e702);
}

fn iceRelief(n_1: vec3<f32>, slope_2: vec2<f32>) -> vec3<f32> {
    var n_2: vec3<f32>;
    var slope_3: vec2<f32>;
    var grad: vec3<f32>;

    n_2 = n_1;
    slope_3 = slope_2;
    let _e83 = viewMatrix;
    let _e93 = iceEast;
    let _e94 = slope_3;
    let _e97 = iceEast;
    let _e98 = direction;
    let _e100 = slope_3;
    grad = (mat3x3<f32>(_e83[0].xyz, _e83[1].xyz, _e83[2].xyz) * ((_e93 * _e94.x) + (cross(_e97, _e98) * _e100.y)));
    let _e106 = n_2;
    let _e107 = grad;
    let _e109 = n_2;
    let _e110 = grad;
    let _e111 = n_2;
    return normalize(((_e106 + _e107) - (_e109 * dot(_e110, _e111))));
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
    let _e91 = sunVec;
    let _e92 = direction;
    altitude = dot(_e91, _e92);
    let _e100 = altitude;
    day = (0.055f + (0.945f * smoothstep(-0.236f, 0.066f, _e100)));
    let _e105 = altitude;
    dusk = exp((-(abs((_e105 + 0.052f))) * 6f));
    let _e115 = V_1;
    let _e117 = sunVec;
    toward = max(0f, dot(-(_e115), _e117));
    let _e122 = n_4;
    let _e123 = V_1;
    fresnel = pow((1f - clamp(dot(_e122, _e123), 0f, 1f)), 4f);
    let _e133 = snow_2;
    clear = (1f - _e133);
    let _e136 = light_1;
    let _e139 = snow_2;
    light_1 = (_e136 * (0.68f + (0.17f * _e139)));
    let _e143 = light_1;
    let _e148 = day;
    let _e150 = fresnel;
    let _e154 = clear;
    light_1 = (_e143 + (((vec3<f32>(0.075f, 0.145f, 0.2f) * _e148) * _e150) * (0.19f + (0.81f * _e154))));
    let _e163 = day;
    let _e169 = dusk;
    let _e173 = toward;
    fog = ((vec3<f32>(0.253f, 0.383f, 0.548f) * _e163) + ((vec3<f32>(0.304f, 0.105f, 0.032f) * _e169) * (0.28f + (0.72f * _e173))));
    let _e179 = spindrift_2;
    let _e183 = dist_1;
    mist = (_e179 * (1f - smoothstep(230f, 600f, _e183)));
    let _e188 = light_1;
    let _e193 = day;
    let _e196 = mist;
    light_1 = mix(_e188, (vec3<f32>(0.633f, 0.79f, 0.917f) * _e193), vec3((0.112f * _e196)));
    let _e200 = dist_1;
    let _e203 = spindrift_2;
    let _e208 = spindrift_2;
    tau = ((_e200 * (0.000109f + (0.00014f * _e203))) + (0.12f * _e208));
    let _e212 = light_1;
    let _e213 = fog;
    let _e215 = tau;
    return mix(_e212, _e213, vec3((1f - exp(-(_e215)))));
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e83 = vector_1;
    let _e89 = matrix_1;
    return normalize((vec4<f32>(_e83.x, _e83.y, _e83.z, 0f) * _e89).xyz);
}

fn terrainShadow(p_7: vec3<f32>, n_5: vec3<f32>) -> f32 {
    var p_8: vec3<f32>;
    var n_6: vec3<f32>;
    var projected: vec4<f32>;
    var q_2: vec3<f32>;
    var uv: vec2<f32>;
    var reference: f32;
    var size: vec2<i32>;
    var maximum: vec2<i32>;
    var centre: vec2<f32>;
    var zoom: f32;
    var shadow_1: f32 = 0f;
    var y: i32 = -1i;
    var x: i32;
    var tap: vec2<i32>;
    var stored: f32;

    p_8 = p_7;
    n_6 = n_5;
    let _e83 = terrainShadowParams;
    let _e87 = terrainProperties;
    if ((_e83.w < 0.5f) || (_e87.w < 0.5f)) {
        return 1f;
    }
    let _e93 = terrainShadowMatrix;
    let _e94 = p_8;
    let _e95 = n_6;
    let _e96 = terrainShadowParams;
    let _e99 = (_e94 + (_e95 * _e96.y));
    projected = (_e93 * vec4<f32>(_e99.x, _e99.y, _e99.z, 1f));
    let _e107 = projected;
    let _e109 = projected;
    q_2 = (_e107.xyz / vec3(_e109.w));
    let _e120 = q_2;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e120.xy));
    let _e125 = projected;
    let _e129 = q_2;
    let _e134 = q_2;
    let _e139 = uv;
    let _e145 = uv;
    if (((((_e125.w <= 0f) || (_e129.z <= 0f)) || (_e134.z >= 1f)) || any((_e139 < vec2(0f)))) || any((_e145 > vec2(1f)))) {
        return 1f;
    }
    let _e152 = q_2;
    let _e154 = terrainShadowParams;
    reference = (_e152.z + _e154.x);
    let _e159 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e159);
    let _e162 = size;
    maximum = (_e162 - vec2(1i));
    let _e167 = uv;
    let _e168 = size;
    centre = (_e167 * vec2<f32>(_e168));
    let _e173 = terrainShadowParams;
    zoom = max(0.58f, _e173.z);
    loop {
        let _e182 = y;
        if !((_e182 <= 1i)) {
            break;
        }
        x = -1i;
        loop {
            let _e192 = x;
            if !((_e192 <= 1i)) {
                break;
            }
            {
                let _e199 = centre;
                let _e200 = zoom;
                let _e201 = x;
                let _e202 = y;
                let _e211 = maximum;
                tap = clamp(vec2<i32>((_e199 + (_e200 * vec2<f32>(f32(_e201), f32(_e202))))), vec2(0i), _e211);
                let _e214 = tap;
                let _e216 = terrainDepthLoad( _e214, 0i);
                stored = _e216.x;
                let _e219 = shadow_1;
                let _e220 = reference;
                let _e221 = stored;
                shadow_1 = (_e219 + step(_e220, _e221));
            }
            continuing {
                let _e196 = x;
                x = (_e196 + 1i);
            }
        }
        continuing {
            let _e186 = y;
            y = (_e186 + 1i);
        }
    }
    let _e224 = shadow_1;
    return (_e224 / 9f);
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
    let _e92 = n_8;
    let _e93 = l_1;
    nl = max(0f, dot(_e92, _e93));
    let _e98 = n_8;
    let _e99 = v_1;
    nv = max(0.0001f, dot(_e98, _e99));
    let _e103 = l_1;
    let _e104 = v_1;
    h = normalize((_e103 + _e104));
    let _e109 = n_8;
    let _e110 = h;
    nh = max(0f, dot(_e109, _e110));
    let _e114 = v_1;
    let _e115 = h;
    vh = clamp(dot(_e114, _e115), 0f, 1f);
    let _e121 = rough_1;
    let _e122 = rough_1;
    alpha = (_e121 * _e122);
    let _e125 = alpha;
    let _e126 = alpha;
    a2_ = (_e125 * _e126);
    let _e129 = nh;
    let _e130 = nh;
    let _e132 = a2_;
    d = (((_e129 * _e130) * (_e132 - 1f)) + 1f);
    let _e139 = a2_;
    let _e142 = d;
    let _e144 = d;
    D = (_e139 / max(0.0000001f, ((3.1415927f * _e142) * _e144)));
    let _e151 = nl;
    let _e152 = nv;
    let _e153 = nv;
    let _e156 = a2_;
    let _e159 = a2_;
    let _e163 = nv;
    let _e164 = nl;
    let _e165 = nl;
    let _e168 = a2_;
    let _e171 = a2_;
    G = (0.5f / max(0.000001f, ((_e151 * sqrt((((_e152 * _e153) * (1f - _e156)) + _e159))) + (_e163 * sqrt((((_e164 * _e165) * (1f - _e168)) + _e171))))));
    let _e181 = color_1;
    let _e182 = metal_1;
    f0_ = mix(vec3(0.04f), _e181, vec3(_e182));
    let _e186 = f0_;
    let _e188 = f0_;
    let _e192 = vh;
    F = (_e186 + ((vec3(1f) - _e188) * pow((1f - _e192), 5f)));
    let _e199 = nl;
    let _e200 = D;
    let _e201 = G;
    let _e203 = F;
    let _e205 = color_1;
    let _e207 = metal_1;
    return (_e199 * (((_e200 * _e201) * _e203) + (_e205 * ((1f - _e207) * 0.3183099f))));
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
    let _e91 = terrainAmbient;
    indirect = _e91.xyz;
    loop {
        let _e96 = i;
        let _e97 = terrainLightCounts;
        if !((_e96 < i32(_e97.y))) {
            break;
        }
        {
            let _e105 = i;
            offset = (_e105 * 3i);
            let _e111 = N_1;
            let _e112 = offset;
            let _e114 = terrainHemisphere[_e112];
            up = (0.5f + (0.5f * dot(_e111, _e114.xyz)));
            let _e120 = indirect;
            let _e121 = offset;
            let _e125 = terrainHemisphere[(_e121 + 2i)];
            let _e127 = offset;
            let _e131 = terrainHemisphere[(_e127 + 1i)];
            let _e133 = up;
            indirect = (_e120 + mix(_e125.xyz, _e131.xyz, vec3(_e133)));
        }
        continuing {
            let _e102 = i;
            i = (_e102 + 1i);
        }
    }
    let _e137 = indirect;
    let _e138 = color_3;
    let _e141 = metal_3;
    light_2 = ((_e137 * _e138) * ((1f - _e141) * 0.3183099f));
    loop {
        let _e149 = i_1;
        let _e150 = terrainLightCounts;
        if !((_e149 < i32(_e150.x))) {
            break;
        }
        {
            let _e158 = i_1;
            offset_1 = (_e158 * 2i);
            let _e162 = offset_1;
            let _e164 = terrainDirections[_e162];
            source = _e164;
            let _e166 = source;
            if (_e166.w > 0.5f) {
                let _e170 = world_1;
                let _e171 = N_1;
                let _e172 = terrainShadow(_e170, _e171);
                local = _e172;
            } else {
                local = 1f;
            }
            let _e175 = local;
            exposure = _e175;
            let _e177 = light_2;
            let _e178 = N_1;
            let _e179 = V_3;
            let _e180 = source;
            let _e182 = color_3;
            let _e183 = rough_3;
            let _e184 = metal_3;
            let _e185 = surfaceBRDF(_e178, _e179, _e180.xyz, _e182, _e183, _e184);
            let _e186 = offset_1;
            let _e190 = terrainDirections[(_e186 + 1i)];
            let _e193 = exposure;
            light_2 = (_e177 + ((_e185 * _e190.xyz) * _e193));
        }
        continuing {
            let _e155 = i_1;
            i_1 = (_e155 + 1i);
        }
    }
    loop {
        let _e198 = i_2;
        let _e199 = terrainLightCounts;
        if !((_e198 < i32(_e199.z))) {
            break;
        }
        {
            let _e207 = i_2;
            offset_2 = (_e207 * 4i);
            let _e211 = offset_2;
            let _e213 = terrainLamps[_e211];
            source_1 = _e213;
            let _e215 = offset_2;
            let _e219 = terrainLamps[(_e215 + 1i)];
            emission = _e219;
            let _e221 = offset_2;
            let _e225 = terrainLamps[(_e221 + 2i)];
            axis = _e225;
            let _e227 = source_1;
            let _e229 = world_1;
            ray = (_e227.xyz - _e229);
            let _e233 = ray;
            distance_ = max(0.00001f, length(_e233));
            let _e237 = ray;
            let _e238 = distance_;
            L = (_e237 / vec3(_e238));
            let _e244 = distance_;
            let _e245 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e244, _e245.w)));
            let _e251 = source_1;
            if (_e251.w > 0f) {
                {
                    let _e255 = distance_;
                    let _e256 = source_1;
                    q_3 = (_e255 / _e256.w);
                    let _e262 = q_3;
                    let _e263 = q_3;
                    let _e265 = q_3;
                    let _e267 = q_3;
                    decline = max(0f, (1f - (((_e262 * _e263) * _e265) * _e267)));
                    let _e272 = exposure_1;
                    let _e273 = decline;
                    let _e274 = decline;
                    exposure_1 = (_e272 * (_e273 * _e274));
                }
            }
            let _e277 = axis;
            if (_e277.w >= -1f) {
                {
                    let _e282 = L;
                    let _e283 = axis;
                    let _e286 = axis;
                    let _e290 = offset_2;
                    let _e294 = terrainLamps[(_e290 + 3i)];
                    let _e296 = axis;
                    a = clamp(((dot(_e282, _e283.xyz) - _e286.w) / max(0.00001f, (_e294.x - _e296.w))), 0f, 1f);
                    let _e305 = exposure_1;
                    let _e306 = a;
                    let _e307 = a;
                    let _e311 = a;
                    exposure_1 = (_e305 * ((_e306 * _e307) * (3f - (2f * _e311))));
                }
            }
            let _e316 = light_2;
            let _e317 = N_1;
            let _e318 = V_3;
            let _e319 = L;
            let _e320 = color_3;
            let _e321 = rough_3;
            let _e322 = metal_3;
            let _e323 = surfaceBRDF(_e317, _e318, _e319, _e320, _e321, _e322);
            let _e324 = emission;
            let _e327 = exposure_1;
            light_2 = (_e316 + ((_e323 * _e324.xyz) * _e327));
        }
        continuing {
            let _e204 = i_2;
            i_2 = (_e204 + 1i);
        }
    }
    let _e330 = light_2;
    return _e330;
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
    var high: f32;
    var clear_1: f32;
    var aerial: f32;

    let _e79 = terrainColor;
    let _e81 = surfaceColor_1;
    let _e82 = (_e79.xyz * _e81);
    let _e83 = terrainColor;
    diffuseColor = vec4<f32>(_e82.x, _e82.y, _e82.z, _e83.w);
    let _e96 = glacier((&relief_1), (&spindrift_3));
    crust = _e96;
    let _e98 = diffuseColor;
    let _e100 = diffuseColor;
    let _e102 = crust;
    let _e104 = (_e100.xyz * _e102.xyz);
    diffuseColor.x = _e104.x;
    diffuseColor.y = _e104.y;
    diffuseColor.z = _e104.z;
    let _e111 = terrainProperties;
    roughnessFactor = _e111.x;
    let _e116 = crust;
    roughnessFactor = mix(0.49f, 0.83f, _e116.w);
    let _e119 = vNormal_1;
    normal = normalize(_e119);
    let _e122 = normal;
    let _e123 = relief_1;
    let _e124 = iceRelief(_e122, _e123);
    normal = _e124;
    let _e128 = normal;
    let _e129 = viewMatrix;
    let _e130 = inverseTransformDirection(_e128, _e129);
    lightingNormal = _e130;
    let _e132 = vViewPosition_1;
    let _e133 = viewMatrix;
    let _e134 = inverseTransformDirection(_e132, _e133);
    toEye = _e134;
    let _e136 = vNormal_1;
    let _e137 = dpdx(_e136);
    let _e139 = vNormal_1;
    let _e140 = pv_dFdy_2(_e139);
    dxy = max(abs(_e137), abs(_e140));
    let _e145 = roughnessFactor;
    let _e147 = dxy;
    let _e149 = dxy;
    let _e151 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e145) + max(_e147.x, max(_e149.y, _e151.z))), 0.0525f, 1f);
    let _e159 = totalEmissiveRadiance;
    let _e160 = surfaceWorld_1;
    let _e161 = lightingNormal;
    let _e162 = toEye;
    let _e163 = diffuseColor;
    let _e165 = roughnessFactor;
    let _e166 = terrainProperties;
    let _e168 = terrainLighting(_e160, _e161, _e162, _e163.xyz, _e165, _e166.y);
    outgoingLight = (_e159 + _e168);
    let _e171 = vViewPosition_1;
    dist_2 = length(_e171);
    let _e174 = normal;
    let _e175 = viewMatrix;
    let _e176 = inverseTransformDirection(_e174, _e175);
    n_9 = _e176;
    let _e178 = vViewPosition_1;
    let _e180 = viewMatrix;
    let _e181 = inverseTransformDirection(normalize(_e178), _e180);
    V_4 = _e181;
    let _e183 = outgoingLight;
    let _e184 = icePoint_1;
    let _e186 = iceShadow(_e184.xz);
    outgoingLight = (_e183 * _e186);
    let _e190 = iceHeight;
    high = smoothstep(2300f, 5000f, _e190);
    let _e195 = direction;
    let _e196 = V_4;
    clear_1 = smoothstep(0.082f, 0.42f, dot(_e195, _e196));
    let _e203 = high;
    let _e208 = high;
    let _e211 = dist_2;
    aerial = (1f - smoothstep((8800f + (6000f * _e203)), (17100f + (6500f * _e208)), _e211));
    let _e216 = diffuseColor;
    let _e218 = fade;
    let _e219 = aerial;
    let _e222 = clear_1;
    let _e223 = high;
    diffuseColor.w = (_e216.w * ((_e218 * _e219) * mix(1f, _e222, _e223)));
    let _e227 = outgoingLight;
    let _e228 = n_9;
    let _e229 = V_4;
    let _e230 = dist_2;
    let _e231 = crust;
    let _e233 = spindrift_3;
    let _e234 = frostLight(_e227, _e228, _e229, _e230, _e231.w, _e233);
    outgoingLight = _e234;
    let _e235 = outgoingLight;
    let _e236 = diffuseColor;
    pv_fragColor = vec4<f32>(_e235.x, _e235.y, _e235.z, _e236.w);
    return;
}

fn main_1() {
    let _e79 = pv_uniforms;
    direction = _e79.pv_direction;
    let _e81 = pv_uniforms;
    iceEast = _e81.pv_iceEast;
    let _e83 = pv_uniforms;
    sunVec = _e83.pv_sunVec;
    let _e85 = pv_uniforms;
    patchOffset = _e85.pv_patchOffset;
    let _e87 = pv_uniforms;
    tClock = _e87.pv_tClock;
    let _e89 = pv_uniforms;
    fade = _e89.pv_fade;
    let _e91 = pv_uniforms;
    iceHeight = _e91.pv_iceHeight;
    let _e93 = pv_uniforms;
    iceCover = _e93.pv_iceCover;
    let _e95 = pv_uniforms;
    iceSun = _e95.pv_iceSun;
    let _e97 = pv_uniforms;
    terrainColor = _e97.pv_terrainColor;
    let _e99 = pv_uniforms;
    terrainProperties = _e99.pv_terrainProperties;
    let _e101 = pv_uniforms;
    terrainShadowParams = _e101.pv_terrainShadowParams;
    let _e103 = pv_uniforms;
    terrainLightCounts = _e103.pv_terrainLightCounts;
    let _e105 = pv_uniforms;
    terrainAmbient = _e105.pv_terrainAmbient;
    let _e107 = pv_uniforms;
    terrainShadowMatrix = _e107.pv_terrainShadowMatrix;
    let _e114 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e114;
    let _e120 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e120;
    let _e126 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e126;
    let _e132 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e132;
    let _e138 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e138;
    let _e144 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e144;
    let _e150 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e150;
    let _e156 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e156;
    let _e162 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e162;
    let _e168 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e168;
    let _e174 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e174;
    let _e180 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e180;
    let _e186 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e186;
    let _e192 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e192;
    let _e198 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e198;
    let _e204 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e204;
    let _e210 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e210;
    let _e216 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e216;
    let _e222 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e222;
    let _e228 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e228;
    let _e234 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e234;
    let _e240 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e240;
    let _e246 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e246;
    let _e252 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e252;
    let _e258 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e258;
    let _e264 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e264;
    let _e270 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e270;
    let _e276 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e276;
    let _e282 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e282;
    let _e288 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e288;
    let _e294 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e294;
    let _e300 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e300;
    let _e306 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e306;
    let _e312 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e312;
    let _e318 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e318;
    let _e324 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e324;
    let _e330 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e330;
    let _e336 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e336;
    let _e337 = pv_uniforms;
    viewMatrix = _e337.pv_viewMatrix;
    pv_main();
    return;
}

@fragment
fn main(@location(0) icePoint: vec3<f32>, @location(1) iceNormal: vec3<f32>, @location(2) vNormal: vec3<f32>, @location(3) vViewPosition: vec3<f32>, @location(4) surfaceWorld: vec3<f32>, @location(5) surfaceColor: vec3<f32>) -> FragmentOutput {
    icePoint_1 = icePoint;
    iceNormal_1 = iceNormal;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    main_1();
    let _e124 = pv_fragColor;
    return FragmentOutput(_e124);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`direction`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`iceEast`,type:`vec3`,count:1,array:!1,offset:256,stride:12,columns:1,rows:3,kind:`float`},{name:`sunVec`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`patchOffset`,type:`vec2`,count:1,array:!1,offset:288,stride:8,columns:1,rows:2,kind:`float`},{name:`tClock`,type:`float`,count:1,array:!1,offset:296,stride:4,columns:1,rows:1,kind:`float`},{name:`fade`,type:`float`,count:1,array:!1,offset:300,stride:4,columns:1,rows:1,kind:`float`},{name:`iceHeight`,type:`float`,count:1,array:!1,offset:304,stride:4,columns:1,rows:1,kind:`float`},{name:`iceCover`,type:`float`,count:1,array:!1,offset:308,stride:4,columns:1,rows:1,kind:`float`},{name:`iceSun`,type:`vec3`,count:1,array:!1,offset:320,stride:12,columns:1,rows:3,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:352,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:368,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:384,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:400,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:416,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:480,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:608,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:704,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1088,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:1152,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`iceShade`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:5,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};