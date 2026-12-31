var e={label:`terrain-apron`,vertex:`struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_yardHaze: vec3<f32>,
    pv_yardTime: f32,
    pv_yardNight: f32,
    pv_yardWet: f32,
    pv_yardFlash: f32,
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
    @location(0) localGround: vec3<f32>,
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
var<private> localGround: vec3<f32>;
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

    let _e50 = normal_1;
    objectNormal = _e50;
    let _e52 = position_1;
    transformed = _e52;
    let _e54 = position_1;
    localGround = _e54;
    let _e55 = transformed;
    localPosition = vec4<f32>(_e55.x, _e55.y, _e55.z, 1f);
    surfaceColor = vec3(1f);
    let _e64 = modelViewMatrix;
    let _e65 = localPosition;
    projectedPosition = (_e64 * _e65);
    let _e68 = normalMatrix;
    let _e69 = objectNormal;
    vNormal = normalize((_e68 * _e69));
    let _e72 = projectedPosition;
    vViewPosition = -(_e72.xyz);
    let _e75 = modelMatrix;
    let _e76 = localPosition;
    surfaceWorld = (_e75 * _e76).xyz;
    let _e80 = projectionMatrix;
    let _e81 = projectedPosition;
    gl_Position = (_e80 * _e81);
    return;
}

fn main_1() {
    let _e51 = pv_uniforms;
    modelMatrix = _e51.pv_modelMatrix;
    let _e53 = pv_uniforms;
    modelViewMatrix = _e53.pv_modelViewMatrix;
    let _e55 = pv_uniforms;
    projectionMatrix = _e55.pv_projectionMatrix;
    let _e57 = pv_uniforms;
    normalMatrix = _e57.pv_normalMatrix;
    pv_main();
    let _e60 = gl_Position;
    let _e62 = gl_Position;
    gl_Position.z = ((_e60.z + _e62.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) normal: vec3<f32>) -> VertexOutput {
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e66 = localGround;
    let _e68 = vNormal;
    let _e70 = vViewPosition;
    let _e72 = surfaceWorld;
    let _e74 = surfaceColor;
    let _e76 = gl_Position;
    return VertexOutput(_e66, _e68, _e70, _e72, _e74, _e76);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_yardHaze: vec3<f32>,
    pv_yardTime: f32,
    pv_yardNight: f32,
    pv_yardWet: f32,
    pv_yardFlash: f32,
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
var<private> yardTime: f32;
var<private> yardNight: f32;
var<private> yardWet: f32;
var<private> yardFlash: f32;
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
var<private> localGround_1: vec3<f32>;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e66 = value_1;
    let _e67 = dpdy(_e66);
    return -(_e67);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e66 = value_3;
    let _e67 = dpdy(_e66);
    return -(_e67);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e66 = value_5;
    let _e67 = dpdy(_e66);
    return -(_e67);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e66 = value_7;
    let _e67 = dpdy(_e66);
    return -(_e67);
}

fn padLine(distanceToLine: f32, width: f32, aa: f32) -> f32 {
    var distanceToLine_1: f32;
    var width_1: f32;
    var aa_1: f32;

    distanceToLine_1 = distanceToLine;
    width_1 = width;
    aa_1 = aa;
    let _e71 = width_1;
    let _e72 = aa_1;
    let _e74 = width_1;
    let _e75 = aa_1;
    let _e77 = distanceToLine_1;
    let _e83 = width_1;
    let _e85 = aa_1;
    return ((1f - smoothstep((_e71 - _e72), (_e74 + _e75), abs(_e77))) * min(1f, ((1.8f * _e83) / _e85)));
}

fn yardBlock(p: vec2<f32>, extent: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var extent_1: vec2<f32>;
    var a: vec2<f32>;

    p_1 = p;
    extent_1 = extent;
    let _e68 = p_1;
    let _e70 = extent_1;
    a = (abs(_e68) - _e70);
    let _e73 = a;
    let _e78 = a;
    let _e80 = a;
    return (length(max(_e73, vec2(0f))) + min(max(_e78.x, _e80.y), 0f));
}

fn lineSegment(p_2: vec2<f32>, a_1: vec2<f32>, b: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var a_2: vec2<f32>;
    var b_1: vec2<f32>;
    var p1_: vec2<f32>;
    var v: vec2<f32>;

    p_3 = p_2;
    a_2 = a_1;
    b_1 = b;
    let _e70 = p_3;
    let _e71 = a_2;
    p1_ = (_e70 - _e71);
    let _e74 = b_1;
    let _e75 = a_2;
    v = (_e74 - _e75);
    let _e78 = p1_;
    let _e79 = v;
    let _e80 = v;
    let _e81 = p1_;
    let _e83 = v;
    let _e84 = v;
    return length((_e78 - (_e79 * clamp((dot(_e80, _e81) / dot(_e83, _e84)), 0f, 1f))));
}

fn slabColor(p_4: vec2<f32>, saturation: ptr<function, f32>) -> vec3<f32> {
    var p_5: vec2<f32>;
    var r: f32;
    var angle: f32;
    var pixel: f32;
    var aa_2: f32;
    var film: vec2<f32>;
    var large: vec2<f32>;
    var grit: vec2<f32>;
    var rough: vec2<f32>;
    var tile: vec2<f32>;
    var variation: f32;
    var split: vec2<f32>;
    var seam: f32;
    var dark: vec2<f32>;
    var value_8: f32;
    var slab: vec3<f32>;
    var main_1: f32;
    var road: f32;
    var north: f32;
    var east: f32;
    var south: f32;
    var lane: f32;
    var strip: f32;
    var rubber: f32;
    var grooves: f32;
    var asphalt: vec3<f32>;
    var dash: f32;
    var slots: vec2<f32>;
    var tiles: f32;
    var paint: f32;
    var highlight: f32;
    var hatch: f32;
    var guide: f32;
    var stains: f32;
    var soot: f32;
    var water: f32;
    var farm: f32;
    var bay: f32;
    var mast: f32;
    var sheds: f32;
    var racks: f32;
    var plant: f32;
    var curbs: f32;
    var ao: f32;
    var elapsed: f32;
    var front: f32;
    var shade: f32;
    var local: vec3<f32>;

    p_5 = p_4;
    let _e67 = p_5;
    r = length(_e67);
    let _e70 = p_5;
    let _e72 = p_5;
    angle = atan2(_e70.y, (_e72.x + 0.00001f));
    let _e79 = p_5;
    let _e80 = dpdx(_e79);
    let _e82 = p_5;
    let _e83 = pv_dFdy_1(_e82);
    pixel = max(0.01f, max(length(_e80), length(_e83)));
    let _e90 = pixel;
    aa_2 = (0.028f + (0.62f * _e90));
    let _e94 = p_5;
    let _e96 = yardTime;
    let _e103 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, ((_e94 + vec2<f32>((0.061f * _e96), 0f)) * 0.019f));
    film = (_e103.xy - vec2(0.5f));
    let _e109 = p_5;
    let _e112 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (_e109 * 0.00039f));
    large = (_e112.xy - vec2(0.5f));
    let _e118 = p_5;
    let _e121 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (_e118 * 0.0077f));
    grit = (_e121.xy - vec2(0.5f));
    let _e127 = p_5;
    let _e130 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (_e127 * 0.079f));
    rough = (_e130.zy - vec2(0.5f));
    let _e136 = p_5;
    tile = floor(((_e136 + vec2(0.2f)) / vec2(6.7f)));
    let _e145 = tile;
    let _e152 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, ((_e145 + vec2(0.526f)) / vec2(256f)));
    variation = (_e152.x - 0.5f);
    let _e157 = p_5;
    split = (abs((fract((((_e157 + vec2(0.2f)) / vec2(6.7f)) + vec2(0.5f))) - vec2(0.5f))) * 6.7f);
    let _e175 = split;
    let _e177 = split;
    let _e181 = aa_2;
    let _e182 = padLine(min(_e175.x, _e177.y), 0.053f, _e181);
    seam = _e182;
    let _e184 = p_5;
    let _e187 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (_e184 * 0.00176f));
    dark = (_e187.xz - vec2(0.5f));
    let _e195 = grit;
    let _e200 = large;
    let _e205 = rough;
    let _e210 = variation;
    let _e214 = seam;
    let _e218 = dark;
    value_8 = ((((((0.913f + (0.26f * _e195.y)) + (0.209f * _e200.x)) + (0.152f * _e205.x)) + (0.18f * _e210)) - (0.37f * _e214)) + (0.207f * _e218.x));
    let _e227 = value_8;
    slab = (vec3<f32>(0.302f, 0.299f, 0.282f) * _e227);
    let _e230 = p_5;
    let _e233 = p_5;
    main_1 = abs((_e230.y - (31f - ((_e233.x + 148f) * 0.085f))));
    let _e243 = main_1;
    let _e244 = p_5;
    let _e249 = r;
    road = min(max(_e243, (_e244.x + 29f)), abs((_e249 - 38f)));
    let _e255 = p_5;
    let _e266 = lineSegment(_e255, vec2<f32>(-13f, -35f), vec2<f32>(-19f, -114f));
    north = _e266;
    let _e268 = north;
    let _e269 = p_5;
    let _e280 = lineSegment(_e269, vec2<f32>(-19f, -114f), vec2<f32>(-124f, -114f));
    north = min(_e268, _e280);
    let _e282 = p_5;
    let _e289 = lineSegment(_e282, vec2<f32>(32f, 19f), vec2<f32>(76f, 19f));
    east = _e289;
    let _e291 = east;
    let _e292 = p_5;
    let _e300 = lineSegment(_e292, vec2<f32>(76f, 19f), vec2<f32>(76f, -61f));
    east = min(_e291, _e300);
    let _e302 = east;
    let _e303 = p_5;
    let _e312 = lineSegment(_e303, vec2<f32>(76f, -61f), vec2<f32>(58f, -61f));
    east = min(_e302, _e312);
    let _e314 = east;
    let _e315 = p_5;
    let _e324 = lineSegment(_e315, vec2<f32>(58f, -61f), vec2<f32>(58f, -89f));
    east = min(_e314, _e324);
    let _e326 = p_5;
    let _e335 = lineSegment(_e326, vec2<f32>(-29f, 22f), vec2<f32>(-28f, 90f));
    south = _e335;
    let _e337 = south;
    let _e338 = p_5;
    let _e346 = lineSegment(_e338, vec2<f32>(-28f, 90f), vec2<f32>(21f, 90f));
    south = min(_e337, _e346);
    let _e348 = south;
    let _e349 = p_5;
    let _e356 = lineSegment(_e349, vec2<f32>(21f, 90f), vec2<f32>(21f, 31f));
    south = min(_e348, _e356);
    let _e358 = south;
    let _e359 = p_5;
    let _e366 = lineSegment(_e359, vec2<f32>(21f, 90f), vec2<f32>(92f, 90f));
    south = min(_e358, _e366);
    let _e368 = road;
    let _e369 = north;
    let _e370 = east;
    let _e371 = south;
    road = min(_e368, (min(_e369, min(_e370, _e371)) + 0.42f));
    let _e379 = aa_2;
    let _e382 = aa_2;
    let _e384 = road;
    lane = (1f - smoothstep((5.44f - _e379), (5.56f + _e382), _e384));
    let _e388 = road;
    let _e392 = aa_2;
    let _e393 = padLine((_e388 - 4.91f), 0.113f, _e392);
    strip = _e393;
    let _e398 = road;
    let _e402 = road;
    rubber = (1f - smoothstep(0.04f, 0.64f, min(abs((_e398 - 1.09f)), abs((_e402 - 3.64f)))));
    let _e413 = road;
    let _e417 = road;
    grooves = (1f - smoothstep(0.03f, 0.54f, min(abs((_e413 - 2.2f)), abs((_e417 - 0.13f)))));
    let _e431 = rough;
    let _e436 = grit;
    let _e441 = rubber;
    let _e445 = grooves;
    let _e449 = dark;
    asphalt = (vec3<f32>(0.105f, 0.103f, 0.101f) * (((((0.993f + (0.34f * _e431.x)) + (0.223f * _e436.y)) - (0.21f * _e441)) + (0.073f * _e445)) + (0.28f * _e449.x)));
    let _e455 = slab;
    let _e464 = road;
    let _e465 = grit;
    let _e468 = dark;
    slab = mix(_e455, vec3<f32>(0.154f, 0.136f, 0.112f), vec3((0.53f * (1f - smoothstep(5.2f, 7.27f, ((_e464 + _e465.x) + _e468.y))))));
    let _e476 = slab;
    let _e477 = asphalt;
    let _e478 = lane;
    slab = mix(_e476, _e477, vec3(_e478));
    let _e481 = main_1;
    let _e483 = aa_2;
    let _e484 = padLine(_e481, 0.106f, _e483);
    let _e487 = p_5;
    let _e499 = p_5;
    dash = ((_e484 * smoothstep(0.43f, 0.64f, fract((_e487.x * 0.109f)))) * (1f - smoothstep(-52f, -49f, _e499.x)));
    let _e505 = slab;
    let _e510 = dash;
    let _e511 = strip;
    let _e515 = grit;
    let _e520 = dark;
    slab = mix(_e505, vec3<f32>(0.685f, 0.659f, 0.554f), vec3((max(_e510, _e511) * ((0.754f + (0.38f * _e515.x)) - (0.33f * _e520.y)))));
    let _e527 = p_5;
    slots = (abs((fract(((_e527 / vec2<f32>(9.7f, 4.35f)) + vec2(0.5f))) - vec2(0.5f))) * vec2<f32>(9.7f, 4.35f));
    let _e549 = aa_2;
    let _e551 = p_5;
    let _e559 = yardBlock((_e551 - vec2<f32>(75f, 60.88f)), vec2<f32>(32f, 4.51f));
    let _e560 = p_5;
    let _e569 = yardBlock((_e560 - vec2<f32>(-49f, 65.82f)), vec2<f32>(10f, 4.44f));
    tiles = (1f - smoothstep(-0.02f, (0.16f + _e549), min(_e559, _e569)));
    let _e574 = slots;
    let _e576 = slots;
    let _e580 = aa_2;
    let _e581 = padLine(min(_e574.x, _e576.y), 0.119f, _e580);
    let _e582 = tiles;
    paint = (_e581 * _e582);
    let _e585 = slab;
    let _e590 = paint;
    let _e593 = dark;
    slab = mix(_e585, vec3<f32>(0.731f, 0.621f, 0.384f), vec3((_e590 * (0.71f + (0.28f * _e593.y)))));
    let _e600 = r;
    let _e604 = aa_2;
    let _e605 = padLine((_e600 - 24.18f), 0.27f, _e604);
    let _e606 = r;
    let _e610 = aa_2;
    let _e611 = padLine((_e606 - 33.12f), 0.13f, _e610);
    highlight = (_e605 + _e611);
    let _e614 = r;
    let _e618 = aa_2;
    let _e619 = padLine((_e614 - 25.27f), 0.68f, _e618);
    let _e623 = angle;
    let _e627 = r;
    let _e636 = pixel;
    hatch = ((_e619 * smoothstep(-0.36f, 0.27f, sin(((_e623 * 96f) + (3.28f * _e627))))) * (1f - smoothstep(0.73f, 1.66f, _e636)));
    let _e641 = p_5;
    let _e647 = aa_2;
    let _e648 = padLine((abs(_e641.y) - 12.86f), 0.13f, _e647);
    let _e649 = p_5;
    let _e655 = aa_2;
    let _e656 = padLine((abs(_e649.x) - 12.86f), 0.13f, _e655);
    let _e661 = r;
    guide = (max(_e648, _e656) * (1f - smoothstep(22f, 28f, _e661)));
    let _e666 = slab;
    let _e671 = highlight;
    let _e674 = hatch;
    let _e678 = guide;
    let _e687 = grit;
    slab = mix(_e666, vec3<f32>(0.783f, 0.444f, 0.083f), vec3((clamp((((_e671 * 0.94f) + (_e674 * 0.73f)) + (_e678 * 0.64f)), 0f, 1f) * (0.79f + (0.33f * _e687.x)))));
    let _e694 = large;
    let _e697 = dark;
    let _e701 = grit;
    let _e706 = rough;
    stains = (((_e694.y + (0.391f * _e697.y)) + (_e701.x * 0.29f)) + (_e706.y * 0.14f));
    let _e715 = r;
    let _e717 = stains;
    let _e721 = angle;
    let _e724 = stains;
    soot = (1f - smoothstep(14f, 42f, ((_e715 + (4f * _e717)) + (1.6f * sin(((_e721 * 14f) + _e724))))));
    let _e732 = slab;
    let _e735 = soot;
    slab = (_e732 * (1f - (0.56f * _e735)));
    let _e739 = yardWet;
    let _e743 = r;
    let _e745 = film;
    let _e750 = stains;
    water = (_e739 * (1f - smoothstep(12f, 38f, ((_e743 + (7f * _e745.x)) + (6f * _e750)))));
    let _e757 = water;
    let _e760 = stains;
    (*saturation) = clamp((_e757 + (smoothstep(0.296f, 0.513f, _e760) * 0.51f)), 0f, 1f);
    let _e768 = slab;
    let _e771 = (*saturation);
    slab = (_e768 * (1f - (0.44f * _e771)));
    let _e775 = p_5;
    let _e783 = yardBlock((_e775 + vec2<f32>(95f, 81f)), vec2<f32>(35f, 23f));
    farm = _e783;
    let _e785 = p_5;
    let _e793 = yardBlock((_e785 + vec2<f32>(126f, 70f)), vec2<f32>(33f, 21f));
    bay = _e793;
    let _e795 = p_5;
    let _e802 = yardBlock((_e795 + vec2<f32>(25f, 10f)), vec2(7.43f));
    mast = _e802;
    let _e804 = p_5;
    let _e813 = yardBlock((_e804 - vec2<f32>(87f, -80f)), vec2<f32>(20f, 9f));
    let _e814 = p_5;
    let _e823 = yardBlock((_e814 - vec2<f32>(-56f, 83f)), vec2<f32>(13.5f, 11f));
    sheds = min(_e813, _e823);
    let _e826 = sheds;
    let _e827 = p_5;
    let _e835 = yardBlock((_e827 - vec2<f32>(77f, 75.3f)), vec2<f32>(34f, 6.62f));
    sheds = min(_e826, _e835);
    let _e837 = sheds;
    let _e838 = p_5;
    let _e847 = yardBlock((_e838 - vec2<f32>(-64f, 55f)), vec2<f32>(9f, 7f));
    sheds = min(_e837, _e847);
    let _e849 = sheds;
    let _e850 = p_5;
    let _e859 = yardBlock((_e850 - vec2<f32>(101f, -52f)), vec2<f32>(8.5f, 7.5f));
    sheds = min(_e849, _e859);
    let _e861 = sheds;
    let _e862 = p_5;
    let _e871 = yardBlock((_e862 - vec2<f32>(41f, -90f)), vec2<f32>(10f, 6.5f));
    sheds = min(_e861, _e871);
    let _e873 = sheds;
    let _e874 = p_5;
    let _e883 = yardBlock((_e874 - vec2<f32>(-6f, 68.5f)), vec2<f32>(10.73f, 3.09f));
    sheds = min(_e873, _e883);
    let _e885 = sheds;
    let _e886 = p_5;
    let _e895 = yardBlock((_e886 - vec2<f32>(-4.3f, 56.5f)), vec2<f32>(11f, 1.62f));
    sheds = min(_e885, _e895);
    let _e897 = p_5;
    let _e906 = yardBlock((_e897 - vec2<f32>(-81f, 7f)), vec2<f32>(50f, 2.8f));
    let _e907 = p_5;
    let _e917 = yardBlock((_e907 - vec2<f32>(-76.5f, -27f)), vec2<f32>(42.5f, 2.8f));
    racks = min(_e906, _e917);
    let _e920 = farm;
    let _e921 = bay;
    plant = min(_e920, _e921);
    let _e924 = plant;
    let _e928 = aa_2;
    let _e929 = padLine((_e924 - 1.76f), 0.17f, _e928);
    curbs = _e929;
    let _e931 = slab;
    let _e936 = curbs;
    slab = mix(_e931, vec3<f32>(0.79f, 0.682f, 0.54f), vec3((_e936 * 0.65f)));
    let _e945 = mast;
    let _e946 = sheds;
    let _e947 = farm;
    let _e948 = bay;
    ao = (1f - smoothstep(-1f, 5f, min(_e945, min(_e946, min(_e947, _e948)))));
    let _e955 = slab;
    let _e958 = ao;
    let _e966 = racks;
    slab = (_e955 * ((1f - (0.46f * _e958)) - (0.31f * (1f - smoothstep(-1f, 3f, _e966)))));
    let _e973 = yardTime;
    elapsed = max(0f, (_e973 + 1.51f));
    let _e982 = elapsed;
    front = (144f * (1f - exp((-0.173f * _e982))));
    let _e990 = front;
    let _e992 = front;
    let _e995 = p_5;
    let _e1001 = dark;
    shade = (1f - smoothstep((0.39f * _e990), (_e992 + 12f), (length((_e995 * vec2<f32>(0.98f, 1.31f))) + (_e1001.y * 13f))));
    let _e1009 = slab;
    let _e1012 = shade;
    let _e1016 = elapsed;
    let _e1022 = elapsed;
    slab = (_e1009 * (1f - (((0.61f * _e1012) * smoothstep(0.04f, 1.6f, _e1016)) * (1f - smoothstep(4f, 15f, _e1022)))));
    let _e1028 = localGround_1;
    if (_e1028.y < -0.01f) {
        let _e1033 = slab;
        local = (_e1033 * 0.49f);
    } else {
        let _e1036 = slab;
        local = _e1036;
    }
    let _e1038 = local;
    return _e1038;
}

fn apronLight(p_6: vec2<f32>, slab_1: vec3<f32>) -> vec3<f32> {
    var p_7: vec2<f32>;
    var slab_2: vec3<f32>;
    var mount: vec2<f32>;
    var cluster: f32;
    var pool: f32;
    var glow: vec3<f32>;

    p_7 = p_6;
    slab_2 = slab_1;
    let _e68 = p_7;
    mount = (_e68 * vec2<f32>(0.82f, 1f));
    let _e74 = mount;
    let _e75 = mount;
    cluster = exp((-(dot(_e74, _e75)) * 0.00057f));
    let _e85 = p_7;
    pool = (1f - smoothstep(1f, 28f, length((_e85 + vec2<f32>(34f, -28f)))));
    let _e95 = pool;
    let _e99 = p_7;
    pool = (_e95 + (1f - smoothstep(3f, 31f, length((_e99 - vec2<f32>(51f, 22f))))));
    let _e108 = pool;
    let _e112 = p_7;
    pool = (_e108 + (1f - smoothstep(4f, 38f, length((_e112 - vec2<f32>(46f, -56f))))));
    let _e122 = pool;
    let _e126 = p_7;
    pool = (_e122 + (1f - smoothstep(4f, 56f, length((_e126 + vec2<f32>(97f, 74f))))));
    let _e139 = pool;
    let _e147 = cluster;
    glow = (((vec3<f32>(0.65f, 0.778f, 1f) * _e139) * 0.58f) + ((vec3<f32>(1f, 0.72f, 0.47f) * _e147) * 0.98f));
    let _e153 = slab_2;
    let _e154 = yardNight;
    let _e155 = glow;
    let _e157 = yardFlash;
    let _e158 = cluster;
    return (_e153 * ((_e154 * _e155) + ((_e157 * _e158) * vec3<f32>(4f, 1.48f, 0.33f))));
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e68 = vector_1;
    let _e74 = matrix_1;
    return normalize((vec4<f32>(_e68.x, _e68.y, _e68.z, 0f) * _e74).xyz);
}

fn terrainShadow(p_8: vec3<f32>, n: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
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

    p_9 = p_8;
    n_1 = n;
    let _e68 = terrainShadowParams;
    let _e72 = terrainProperties;
    if ((_e68.w < 0.5f) || (_e72.w < 0.5f)) {
        return 1f;
    }
    let _e78 = terrainShadowMatrix;
    let _e79 = p_9;
    let _e80 = n_1;
    let _e81 = terrainShadowParams;
    let _e84 = (_e79 + (_e80 * _e81.y));
    projected = (_e78 * vec4<f32>(_e84.x, _e84.y, _e84.z, 1f));
    let _e92 = projected;
    let _e94 = projected;
    q = (_e92.xyz / vec3(_e94.w));
    let _e105 = q;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e105.xy));
    let _e110 = projected;
    let _e114 = q;
    let _e119 = q;
    let _e124 = uv;
    let _e130 = uv;
    if (((((_e110.w <= 0f) || (_e114.z <= 0f)) || (_e119.z >= 1f)) || any((_e124 < vec2(0f)))) || any((_e130 > vec2(1f)))) {
        return 1f;
    }
    let _e137 = q;
    let _e139 = terrainShadowParams;
    reference = (_e137.z + _e139.x);
    let _e144 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e144);
    let _e147 = size;
    maximum = (_e147 - vec2(1i));
    let _e152 = uv;
    let _e153 = size;
    centre = (_e152 * vec2<f32>(_e153));
    let _e158 = terrainShadowParams;
    zoom = max(0.58f, _e158.z);
    loop {
        let _e167 = y;
        if !((_e167 <= 1i)) {
            break;
        }
        x = -1i;
        loop {
            let _e177 = x;
            if !((_e177 <= 1i)) {
                break;
            }
            {
                let _e184 = centre;
                let _e185 = zoom;
                let _e186 = x;
                let _e187 = y;
                let _e196 = maximum;
                tap = clamp(vec2<i32>((_e184 + (_e185 * vec2<f32>(f32(_e186), f32(_e187))))), vec2(0i), _e196);
                let _e199 = tap;
                let _e201 = terrainDepthLoad( _e199, 0i);
                stored = _e201.x;
                let _e204 = shadow;
                let _e205 = reference;
                let _e206 = stored;
                shadow = (_e204 + step(_e205, _e206));
            }
            continuing {
                let _e181 = x;
                x = (_e181 + 1i);
            }
        }
        continuing {
            let _e171 = y;
            y = (_e171 + 1i);
        }
    }
    let _e209 = shadow;
    return (_e209 / 9f);
}

fn surfaceBRDF(n_2: vec3<f32>, v_1: vec3<f32>, l: vec3<f32>, color: vec3<f32>, rough_1: f32, metal: f32) -> vec3<f32> {
    var n_3: vec3<f32>;
    var v_2: vec3<f32>;
    var l_1: vec3<f32>;
    var color_1: vec3<f32>;
    var rough_2: f32;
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
    v_2 = v_1;
    l_1 = l;
    color_1 = color;
    rough_2 = rough_1;
    metal_1 = metal;
    let _e77 = n_3;
    let _e78 = l_1;
    nl = max(0f, dot(_e77, _e78));
    let _e83 = n_3;
    let _e84 = v_2;
    nv = max(0.0001f, dot(_e83, _e84));
    let _e88 = l_1;
    let _e89 = v_2;
    h = normalize((_e88 + _e89));
    let _e94 = n_3;
    let _e95 = h;
    nh = max(0f, dot(_e94, _e95));
    let _e99 = v_2;
    let _e100 = h;
    vh = clamp(dot(_e99, _e100), 0f, 1f);
    let _e106 = rough_2;
    let _e107 = rough_2;
    alpha = (_e106 * _e107);
    let _e110 = alpha;
    let _e111 = alpha;
    a2_ = (_e110 * _e111);
    let _e114 = nh;
    let _e115 = nh;
    let _e117 = a2_;
    d = (((_e114 * _e115) * (_e117 - 1f)) + 1f);
    let _e124 = a2_;
    let _e127 = d;
    let _e129 = d;
    D = (_e124 / max(0.0000001f, ((3.1415927f * _e127) * _e129)));
    let _e136 = nl;
    let _e137 = nv;
    let _e138 = nv;
    let _e141 = a2_;
    let _e144 = a2_;
    let _e148 = nv;
    let _e149 = nl;
    let _e150 = nl;
    let _e153 = a2_;
    let _e156 = a2_;
    G = (0.5f / max(0.000001f, ((_e136 * sqrt((((_e137 * _e138) * (1f - _e141)) + _e144))) + (_e148 * sqrt((((_e149 * _e150) * (1f - _e153)) + _e156))))));
    let _e166 = color_1;
    let _e167 = metal_1;
    f0_ = mix(vec3(0.04f), _e166, vec3(_e167));
    let _e171 = f0_;
    let _e173 = f0_;
    let _e177 = vh;
    F = (_e171 + ((vec3(1f) - _e173) * pow((1f - _e177), 5f)));
    let _e184 = nl;
    let _e185 = D;
    let _e186 = G;
    let _e188 = F;
    let _e190 = color_1;
    let _e192 = metal_1;
    return (_e184 * (((_e185 * _e186) * _e188) + (_e190 * ((1f - _e192) * 0.3183099f))));
}

fn terrainLighting(world: vec3<f32>, N: vec3<f32>, V: vec3<f32>, color_2: vec3<f32>, rough_3: f32, metal_2: f32) -> vec3<f32> {
    var world_1: vec3<f32>;
    var N_1: vec3<f32>;
    var V_1: vec3<f32>;
    var color_3: vec3<f32>;
    var rough_4: f32;
    var metal_3: f32;
    var indirect: vec3<f32>;
    var i: i32 = 0i;
    var offset: i32;
    var up: f32;
    var light: vec3<f32>;
    var i_1: i32 = 0i;
    var offset_1: i32;
    var source: vec4<f32>;
    var local_1: f32;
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
    var a_3: f32;

    world_1 = world;
    N_1 = N;
    V_1 = V;
    color_3 = color_2;
    rough_4 = rough_3;
    metal_3 = metal_2;
    let _e76 = terrainAmbient;
    indirect = _e76.xyz;
    loop {
        let _e81 = i;
        let _e82 = terrainLightCounts;
        if !((_e81 < i32(_e82.y))) {
            break;
        }
        {
            let _e90 = i;
            offset = (_e90 * 3i);
            let _e96 = N_1;
            let _e97 = offset;
            let _e99 = terrainHemisphere[_e97];
            up = (0.5f + (0.5f * dot(_e96, _e99.xyz)));
            let _e105 = indirect;
            let _e106 = offset;
            let _e110 = terrainHemisphere[(_e106 + 2i)];
            let _e112 = offset;
            let _e116 = terrainHemisphere[(_e112 + 1i)];
            let _e118 = up;
            indirect = (_e105 + mix(_e110.xyz, _e116.xyz, vec3(_e118)));
        }
        continuing {
            let _e87 = i;
            i = (_e87 + 1i);
        }
    }
    let _e122 = indirect;
    let _e123 = color_3;
    let _e126 = metal_3;
    light = ((_e122 * _e123) * ((1f - _e126) * 0.3183099f));
    loop {
        let _e134 = i_1;
        let _e135 = terrainLightCounts;
        if !((_e134 < i32(_e135.x))) {
            break;
        }
        {
            let _e143 = i_1;
            offset_1 = (_e143 * 2i);
            let _e147 = offset_1;
            let _e149 = terrainDirections[_e147];
            source = _e149;
            let _e151 = source;
            if (_e151.w > 0.5f) {
                let _e155 = world_1;
                let _e156 = N_1;
                let _e157 = terrainShadow(_e155, _e156);
                local_1 = _e157;
            } else {
                local_1 = 1f;
            }
            let _e160 = local_1;
            exposure = _e160;
            let _e162 = light;
            let _e163 = N_1;
            let _e164 = V_1;
            let _e165 = source;
            let _e167 = color_3;
            let _e168 = rough_4;
            let _e169 = metal_3;
            let _e170 = surfaceBRDF(_e163, _e164, _e165.xyz, _e167, _e168, _e169);
            let _e171 = offset_1;
            let _e175 = terrainDirections[(_e171 + 1i)];
            let _e178 = exposure;
            light = (_e162 + ((_e170 * _e175.xyz) * _e178));
        }
        continuing {
            let _e140 = i_1;
            i_1 = (_e140 + 1i);
        }
    }
    loop {
        let _e183 = i_2;
        let _e184 = terrainLightCounts;
        if !((_e183 < i32(_e184.z))) {
            break;
        }
        {
            let _e192 = i_2;
            offset_2 = (_e192 * 4i);
            let _e196 = offset_2;
            let _e198 = terrainLamps[_e196];
            source_1 = _e198;
            let _e200 = offset_2;
            let _e204 = terrainLamps[(_e200 + 1i)];
            emission = _e204;
            let _e206 = offset_2;
            let _e210 = terrainLamps[(_e206 + 2i)];
            axis = _e210;
            let _e212 = source_1;
            let _e214 = world_1;
            ray = (_e212.xyz - _e214);
            let _e218 = ray;
            distance_ = max(0.00001f, length(_e218));
            let _e222 = ray;
            let _e223 = distance_;
            L = (_e222 / vec3(_e223));
            let _e229 = distance_;
            let _e230 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e229, _e230.w)));
            let _e236 = source_1;
            if (_e236.w > 0f) {
                {
                    let _e240 = distance_;
                    let _e241 = source_1;
                    q_1 = (_e240 / _e241.w);
                    let _e247 = q_1;
                    let _e248 = q_1;
                    let _e250 = q_1;
                    let _e252 = q_1;
                    decline = max(0f, (1f - (((_e247 * _e248) * _e250) * _e252)));
                    let _e257 = exposure_1;
                    let _e258 = decline;
                    let _e259 = decline;
                    exposure_1 = (_e257 * (_e258 * _e259));
                }
            }
            let _e262 = axis;
            if (_e262.w >= -1f) {
                {
                    let _e267 = L;
                    let _e268 = axis;
                    let _e271 = axis;
                    let _e275 = offset_2;
                    let _e279 = terrainLamps[(_e275 + 3i)];
                    let _e281 = axis;
                    a_3 = clamp(((dot(_e267, _e268.xyz) - _e271.w) / max(0.00001f, (_e279.x - _e281.w))), 0f, 1f);
                    let _e290 = exposure_1;
                    let _e291 = a_3;
                    let _e292 = a_3;
                    let _e296 = a_3;
                    exposure_1 = (_e290 * ((_e291 * _e292) * (3f - (2f * _e296))));
                }
            }
            let _e301 = light;
            let _e302 = N_1;
            let _e303 = V_1;
            let _e304 = L;
            let _e305 = color_3;
            let _e306 = rough_4;
            let _e307 = metal_3;
            let _e308 = surfaceBRDF(_e302, _e303, _e304, _e305, _e306, _e307);
            let _e309 = emission;
            let _e312 = exposure_1;
            light = (_e301 + ((_e308 * _e309.xyz) * _e312));
        }
        continuing {
            let _e189 = i_2;
            i_2 = (_e189 + 1i);
        }
    }
    let _e315 = light;
    return _e315;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var saturation_1: f32;
    var pavement: vec3<f32>;
    var roughnessFactor: f32;
    var normal: vec3<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;
    var air: f32;

    let _e64 = terrainColor;
    let _e66 = surfaceColor_1;
    let _e67 = (_e64.xyz * _e66);
    let _e68 = terrainColor;
    diffuseColor = vec4<f32>(_e67.x, _e67.y, _e67.z, _e68.w);
    let _e76 = localGround_1;
    let _e80 = slabColor(_e76.xz, (&saturation_1));
    pavement = _e80;
    let _e82 = diffuseColor;
    let _e84 = diffuseColor;
    let _e86 = pavement;
    let _e87 = (_e84.xyz * _e86);
    diffuseColor.x = _e87.x;
    diffuseColor.y = _e87.y;
    diffuseColor.z = _e87.z;
    let _e94 = terrainProperties;
    roughnessFactor = _e94.x;
    let _e97 = roughnessFactor;
    let _e99 = saturation_1;
    roughnessFactor = mix(_e97, 0.192f, _e99);
    let _e101 = vNormal_1;
    normal = normalize(_e101);
    let _e107 = totalEmissiveRadiance;
    let _e108 = localGround_1;
    let _e110 = pavement;
    let _e111 = apronLight(_e108.xz, _e110);
    totalEmissiveRadiance = (_e107 + _e111);
    let _e113 = normal;
    let _e114 = viewMatrix;
    let _e115 = inverseTransformDirection(_e113, _e114);
    lightingNormal = _e115;
    let _e117 = vViewPosition_1;
    let _e118 = viewMatrix;
    let _e119 = inverseTransformDirection(_e117, _e118);
    toEye = _e119;
    let _e121 = vNormal_1;
    let _e122 = dpdx(_e121);
    let _e124 = vNormal_1;
    let _e125 = pv_dFdy_2(_e124);
    dxy = max(abs(_e122), abs(_e125));
    let _e130 = roughnessFactor;
    let _e132 = dxy;
    let _e134 = dxy;
    let _e136 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e130) + max(_e132.x, max(_e134.y, _e136.z))), 0.0525f, 1f);
    let _e144 = totalEmissiveRadiance;
    let _e145 = surfaceWorld_1;
    let _e146 = lightingNormal;
    let _e147 = toEye;
    let _e148 = diffuseColor;
    let _e150 = roughnessFactor;
    let _e151 = terrainProperties;
    let _e153 = terrainLighting(_e145, _e146, _e147, _e148.xyz, _e150, _e151.y);
    outgoingLight = (_e144 + _e153);
    let _e160 = vViewPosition_1;
    air = (1f - exp((-0.00016f * max(0f, (length(_e160) - 105f)))));
    let _e169 = outgoingLight;
    let _e170 = yardHaze;
    let _e172 = air;
    outgoingLight = mix(_e169, _e170, vec3(min(0.94f, _e172)));
    let _e176 = outgoingLight;
    let _e177 = diffuseColor;
    pv_fragColor = vec4<f32>(_e176.x, _e176.y, _e176.z, _e177.w);
    return;
}

fn main_2() {
    let _e64 = pv_uniforms;
    yardHaze = _e64.pv_yardHaze;
    let _e66 = pv_uniforms;
    yardTime = _e66.pv_yardTime;
    let _e68 = pv_uniforms;
    yardNight = _e68.pv_yardNight;
    let _e70 = pv_uniforms;
    yardWet = _e70.pv_yardWet;
    let _e72 = pv_uniforms;
    yardFlash = _e72.pv_yardFlash;
    let _e74 = pv_uniforms;
    terrainColor = _e74.pv_terrainColor;
    let _e76 = pv_uniforms;
    terrainProperties = _e76.pv_terrainProperties;
    let _e78 = pv_uniforms;
    terrainShadowParams = _e78.pv_terrainShadowParams;
    let _e80 = pv_uniforms;
    terrainLightCounts = _e80.pv_terrainLightCounts;
    let _e82 = pv_uniforms;
    terrainAmbient = _e82.pv_terrainAmbient;
    let _e84 = pv_uniforms;
    terrainShadowMatrix = _e84.pv_terrainShadowMatrix;
    let _e91 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e91;
    let _e97 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e97;
    let _e103 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e103;
    let _e109 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e109;
    let _e115 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e115;
    let _e121 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e121;
    let _e127 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e127;
    let _e133 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e133;
    let _e139 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e139;
    let _e145 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e145;
    let _e151 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e151;
    let _e157 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e157;
    let _e163 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e163;
    let _e169 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e169;
    let _e175 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e175;
    let _e181 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e181;
    let _e187 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e187;
    let _e193 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e193;
    let _e199 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e199;
    let _e205 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e205;
    let _e211 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e211;
    let _e217 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e217;
    let _e223 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e223;
    let _e229 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e229;
    let _e235 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e235;
    let _e241 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e241;
    let _e247 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e247;
    let _e253 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e253;
    let _e259 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e259;
    let _e265 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e265;
    let _e271 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e271;
    let _e277 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e277;
    let _e283 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e283;
    let _e289 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e289;
    let _e295 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e295;
    let _e301 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e301;
    let _e307 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e307;
    let _e313 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e313;
    let _e314 = pv_uniforms;
    viewMatrix = _e314.pv_viewMatrix;
    pv_main();
    return;
}

@fragment
fn main(@location(0) localGround: vec3<f32>, @location(1) vNormal: vec3<f32>, @location(2) vViewPosition: vec3<f32>, @location(3) surfaceWorld: vec3<f32>, @location(4) surfaceColor: vec3<f32>) -> FragmentOutput {
    localGround_1 = localGround;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    main_2();
    let _e100 = pv_fragColor;
    return FragmentOutput(_e100);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`normal`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:192,stride:48,columns:3,rows:3,kind:`float`},{name:`yardHaze`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`},{name:`yardTime`,type:`float`,count:1,array:!1,offset:252,stride:4,columns:1,rows:1,kind:`float`},{name:`yardNight`,type:`float`,count:1,array:!1,offset:256,stride:4,columns:1,rows:1,kind:`float`},{name:`yardWet`,type:`float`,count:1,array:!1,offset:260,stride:4,columns:1,rows:1,kind:`float`},{name:`yardFlash`,type:`float`,count:1,array:!1,offset:264,stride:4,columns:1,rows:1,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:272,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:288,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:304,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:352,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:416,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:640,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1024,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:1088,textures:[{name:`yardNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:3,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};