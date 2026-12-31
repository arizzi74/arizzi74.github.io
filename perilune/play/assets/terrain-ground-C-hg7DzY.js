var e={label:`terrain-ground`,vertex:`struct PeriluneUniforms {
    pv_sea: f32,
    pv_coast: u32,
    pv_tClock: f32,
    pv_grWeather: vec4<f32>,
    pv_patchOffset: vec2<f32>,
    pv_tideField: vec4<f32>,
    pv_tideForm: vec3<f32>,
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_planet: f32,
    pv_grFog: vec4<f32>,
    pv_grDay: f32,
    pv_grTime: f32,
    pv_grKind: f32,
    pv_grTerrain: f32,
    pv_grFlash: f32,
    pv_grMotion: f32,
    pv_grHaze: vec3<f32>,
    pv_fade: f32,
    pv_groundTint: vec3<f32>,
    pv_hazeColor: vec3<f32>,
    pv_fogDensity: f32,
    pv_extent: f32,
    pv_anchor: vec3<f32>,
    pv_direction: vec3<f32>,
    pv_sunVec: vec3<f32>,
    pv_floating: f32,
    pv_splashWave: vec3<f32>,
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
    pv_cameraPosition: vec3<f32>,
}

struct VertexOutput {
    @location(0) vGround: vec2<f32>,
    @location(1) vEast: vec3<f32>,
    @location(2) vNorth: vec3<f32>,
    @location(3) vTerrain: vec3<f32>,
    @location(4) vTerrainWorld: vec3<f32>,
    @location(5) vRidge: f32,
    @location(6) vNormal: vec3<f32>,
    @location(7) vViewPosition: vec3<f32>,
    @location(8) surfaceWorld: vec3<f32>,
    @location(9) surfaceColor: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> sea: f32;
var<private> coast: bool;
var<private> tClock: f32;
var<private> grWeather: vec4<f32>;
var<private> patchOffset: vec2<f32>;
var<private> tideField: vec4<f32>;
var<private> tideForm: vec3<f32>;
var<private> modelMatrix: mat4x4<f32>;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> normalMatrix: mat3x3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vGround: vec2<f32>;
var<private> vEast: vec3<f32>;
var<private> vNorth: vec3<f32>;
var<private> vTerrain: vec3<f32>;
var<private> vTerrainWorld: vec3<f32>;
var<private> vRidge: f32;
var<private> vNormal: vec3<f32>;
var<private> vViewPosition: vec3<f32>;
var<private> surfaceWorld: vec3<f32>;
var<private> surfaceColor: vec3<f32>;
var<private> terrainDatum_1: f32;
var<private> position_1: vec3<f32>;
var<private> normal_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var objectNormal: vec3<f32>;
    var elevation: f32 = 0f;
    var a: vec2<f32> = vec2<f32>(0.325f, 0.084f);
    var b: vec2<f32> = vec2<f32>(0.12f, -0.57f);
    var c: vec2<f32> = vec2<f32>(-0.67f, -0.92f);
    var spot: vec2<f32>;
    var phases: vec3<f32>;
    var decay: f32;
    var d: vec3<f32>;
    var slope: vec2<f32>;
    var wave: vec2<f32> = vec2<f32>(0.127f, 0.049f);
    var x: f32;
    var y: f32;
    var h: f32;
    var reach: f32;
    var stokes: f32;
    var wave_1: vec2<f32> = vec2<f32>(0.139f, 0.012f);
    var x_1: f32;
    var y_1: f32;
    var h_1: f32;
    var reach_1: f32;
    var stokes_1: f32;
    var wave_2: vec2<f32> = vec2<f32>(0.079f, 0.097f);
    var x_2: f32;
    var y_2: f32;
    var h_2: f32;
    var reach_2: f32;
    var stokes_2: f32;
    var wave_3: vec2<f32> = vec2<f32>(0.171f, 0.062f);
    var x_3: f32;
    var y_3: f32;
    var h_3: f32;
    var reach_3: f32;
    var stokes_3: f32;
    var wave_4: vec2<f32> = vec2<f32>(0.036f, -0.205f);
    var x_4: f32;
    var y_4: f32;
    var h_4: f32;
    var reach_4: f32;
    var stokes_4: f32;
    var wave_5: vec2<f32> = vec2<f32>(0.059f, -0.023f);
    var x_5: f32;
    var y_5: f32;
    var h_5: f32;
    var reach_5: f32;
    var stokes_5: f32;
    var weight: f32;
    var angle: f32;
    var basis: f32;
    var transformed: vec3<f32>;
    var localPosition: vec4<f32>;
    var projectedPosition: vec4<f32>;

    let _e107 = normal_1;
    objectNormal = _e107;
    vRidge = 0f;
    let _e112 = terrainDatum_1;
    let _e114 = objectNormal;
    vGround = vec2<f32>(_e112, clamp((1f - _e114.y), 0f, 1f));
    let _e121 = sea;
    let _e124 = coast;
    let _e125 = terrainDatum_1;
    if ((_e121 > 0.5f) || (_e124 && (_e125 < 0.012f))) {
        {
            let _e145 = position_1;
            let _e147 = patchOffset;
            spot = (_e145.xz + _e147);
            let _e150 = spot;
            let _e151 = a;
            let _e154 = tClock;
            let _e157 = spot;
            let _e158 = b;
            let _e161 = tClock;
            let _e164 = spot;
            let _e165 = c;
            let _e168 = tClock;
            phases = vec3<f32>((dot(_e150, _e151) + (1.815f * _e154)), (dot(_e157, _e158) - (2.39f * _e161)), (dot(_e164, _e165) + (3.34f * _e168)));
            let _e176 = position_1;
            decay = (1f - smoothstep(25f, 310f, length(_e176.xz)));
            let _e182 = phases;
            let _e189 = decay;
            elevation = (dot(sin(_e182), vec3<f32>(0.21f, 0.105f, 0.048f)) * _e189);
            let _e191 = phases;
            d = (cos(_e191) * vec3<f32>(0.21f, 0.105f, 0.048f));
            let _e199 = a;
            let _e200 = d;
            let _e203 = b;
            let _e204 = d;
            let _e208 = c;
            let _e209 = d;
            let _e213 = decay;
            slope = ((((_e199 * _e200.x) + (_e203 * _e204.y)) + (_e208 * _e209.z)) * _e213);
            let _e216 = sea;
            if (_e216 < 1.5f) {
                {
                    {
                        let _e223 = spot;
                        let _e224 = wave;
                        let _e226 = tClock;
                        x = (dot(_e223, _e224) + (_e226 * -1.1553916f));
                        let _e232 = x;
                        y = sin(_e232);
                        let _e238 = grWeather;
                        h = (0.275f * (0.82f + (1.55f * _e238.y)));
                        let _e247 = position_1;
                        reach = (1f - smoothstep(179f, 618f, length(_e247.xz)));
                        let _e254 = h;
                        stokes = (0.06806247f * _e254);
                        let _e257 = elevation;
                        let _e258 = h;
                        let _e259 = y;
                        let _e260 = stokes;
                        let _e262 = y;
                        let _e264 = y;
                        let _e271 = reach;
                        elevation = (_e257 + ((_e258 * (_e259 + (_e260 * (((2f * _e262) * _e264) - 1f)))) * _e271));
                        let _e274 = slope;
                        let _e275 = wave;
                        let _e276 = h;
                        let _e278 = x;
                        let _e283 = stokes;
                        let _e285 = y;
                        let _e289 = reach;
                        slope = (_e274 + ((((_e275 * _e276) * cos(_e278)) * (1f + ((4f * _e283) * _e285))) * _e289));
                        let _e292 = vRidge;
                        let _e296 = y;
                        let _e300 = reach;
                        vRidge = (_e292 + ((0.33f * (0.5f + (0.5f * _e296))) * _e300));
                    }
                    {
                        let _e307 = spot;
                        let _e308 = wave_1;
                        let _e310 = tClock;
                        x_1 = (dot(_e307, _e308) + (_e310 * -1.1696985f));
                        let _e316 = x_1;
                        y_1 = sin(_e316);
                        let _e322 = grWeather;
                        h_1 = (0.195f * (0.82f + (1.54f * _e322.y)));
                        let _e331 = position_1;
                        reach_1 = (1f - smoothstep(166f, 580f, length(_e331.xz)));
                        let _e338 = h_1;
                        stokes_1 = (0.06975851f * _e338);
                        let _e341 = elevation;
                        let _e342 = h_1;
                        let _e343 = y_1;
                        let _e344 = stokes_1;
                        let _e346 = y_1;
                        let _e348 = y_1;
                        let _e355 = reach_1;
                        elevation = (_e341 + ((_e342 * (_e343 + (_e344 * (((2f * _e346) * _e348) - 1f)))) * _e355));
                        let _e358 = slope;
                        let _e359 = wave_1;
                        let _e360 = h_1;
                        let _e362 = x_1;
                        let _e367 = stokes_1;
                        let _e369 = y_1;
                        let _e373 = reach_1;
                        slope = (_e358 + ((((_e359 * _e360) * cos(_e362)) * (1f + ((4f * _e367) * _e369))) * _e373));
                        let _e376 = vRidge;
                        let _e380 = y_1;
                        let _e384 = reach_1;
                        vRidge = (_e376 + ((0.21f * (0.5f + (0.5f * _e380))) * _e384));
                    }
                    {
                        let _e391 = spot;
                        let _e392 = wave_2;
                        let _e394 = tClock;
                        x_2 = (dot(_e391, _e392) + (_e394 * -1.1076152f));
                        let _e400 = x_2;
                        y_2 = sin(_e400);
                        let _e406 = grWeather;
                        h_2 = (0.176f * (0.82f + (1.44f * _e406.y)));
                        let _e415 = position_1;
                        reach_2 = (1f - smoothstep(190f, 661f, length(_e415.xz)));
                        let _e422 = h_2;
                        stokes_2 = (0.06254998f * _e422);
                        let _e425 = elevation;
                        let _e426 = h_2;
                        let _e427 = y_2;
                        let _e428 = stokes_2;
                        let _e430 = y_2;
                        let _e432 = y_2;
                        let _e439 = reach_2;
                        elevation = (_e425 + ((_e426 * (_e427 + (_e428 * (((2f * _e430) * _e432) - 1f)))) * _e439));
                        let _e442 = slope;
                        let _e443 = wave_2;
                        let _e444 = h_2;
                        let _e446 = x_2;
                        let _e451 = stokes_2;
                        let _e453 = y_2;
                        let _e457 = reach_2;
                        slope = (_e442 + ((((_e443 * _e444) * cos(_e446)) * (1f + ((4f * _e451) * _e453))) * _e457));
                        let _e460 = vRidge;
                        let _e464 = y_2;
                        let _e468 = reach_2;
                        vRidge = (_e460 + ((0.17f * (0.5f + (0.5f * _e464))) * _e468));
                    }
                    {
                        let _e475 = spot;
                        let _e476 = wave_3;
                        let _e478 = tClock;
                        x_3 = (dot(_e475, _e476) + (_e478 * -1.3355745f));
                        let _e484 = x_3;
                        y_3 = sin(_e484);
                        let _e490 = grWeather;
                        h_3 = (0.138f * (0.82f + (1.52f * _e490.y)));
                        let _e499 = position_1;
                        reach_3 = (1f - smoothstep(158f, 549f, length(_e499.xz)));
                        let _e506 = h_3;
                        stokes_3 = (0.09094641f * _e506);
                        let _e509 = elevation;
                        let _e510 = h_3;
                        let _e511 = y_3;
                        let _e512 = stokes_3;
                        let _e514 = y_3;
                        let _e516 = y_3;
                        let _e523 = reach_3;
                        elevation = (_e509 + ((_e510 * (_e511 + (_e512 * (((2f * _e514) * _e516) - 1f)))) * _e523));
                        let _e526 = slope;
                        let _e527 = wave_3;
                        let _e528 = h_3;
                        let _e530 = x_3;
                        let _e535 = stokes_3;
                        let _e537 = y_3;
                        let _e541 = reach_3;
                        slope = (_e526 + ((((_e527 * _e528) * cos(_e530)) * (1f + ((4f * _e535) * _e537))) * _e541));
                        let _e544 = vRidge;
                        let _e548 = y_3;
                        let _e552 = reach_3;
                        vRidge = (_e544 + ((0.1f * (0.5f + (0.5f * _e548))) * _e552));
                    }
                    {
                        let _e560 = spot;
                        let _e561 = wave_4;
                        let _e563 = tClock;
                        x_4 = (dot(_e560, _e561) + (_e563 * 1.42868f));
                        let _e568 = x_4;
                        y_4 = sin(_e568);
                        let _e574 = grWeather;
                        h_4 = (0.14f * (0.82f + (1.48f * _e574.y)));
                        let _e583 = position_1;
                        reach_4 = (1f - smoothstep(148f, 512f, length(_e583.xz)));
                        let _e590 = h_4;
                        stokes_4 = (0.10406849f * _e590);
                        let _e593 = elevation;
                        let _e594 = h_4;
                        let _e595 = y_4;
                        let _e596 = stokes_4;
                        let _e598 = y_4;
                        let _e600 = y_4;
                        let _e607 = reach_4;
                        elevation = (_e593 + ((_e594 * (_e595 + (_e596 * (((2f * _e598) * _e600) - 1f)))) * _e607));
                        let _e610 = slope;
                        let _e611 = wave_4;
                        let _e612 = h_4;
                        let _e614 = x_4;
                        let _e619 = stokes_4;
                        let _e621 = y_4;
                        let _e625 = reach_4;
                        slope = (_e610 + ((((_e611 * _e612) * cos(_e614)) * (1f + ((4f * _e619) * _e621))) * _e625));
                        let _e628 = vRidge;
                        let _e632 = y_4;
                        let _e636 = reach_4;
                        vRidge = (_e628 + ((0.12f * (0.5f + (0.5f * _e632))) * _e636));
                    }
                    {
                        let _e644 = spot;
                        let _e645 = wave_5;
                        let _e647 = tClock;
                        x_5 = (dot(_e644, _e645) + (_e647 * -0.7880367f));
                        let _e653 = x_5;
                        y_5 = sin(_e653);
                        let _e659 = grWeather;
                        h_5 = (0.119f * (0.82f + (1.13f * _e659.y)));
                        let _e668 = position_1;
                        reach_5 = (1f - smoothstep(282f, 1421f, length(_e668.xz)));
                        let _e675 = h_5;
                        stokes_5 = (0.03166228f * _e675);
                        let _e678 = elevation;
                        let _e679 = h_5;
                        let _e680 = y_5;
                        let _e681 = stokes_5;
                        let _e683 = y_5;
                        let _e685 = y_5;
                        let _e692 = reach_5;
                        elevation = (_e678 + ((_e679 * (_e680 + (_e681 * (((2f * _e683) * _e685) - 1f)))) * _e692));
                        let _e695 = slope;
                        let _e696 = wave_5;
                        let _e697 = h_5;
                        let _e699 = x_5;
                        let _e704 = stokes_5;
                        let _e706 = y_5;
                        let _e710 = reach_5;
                        slope = (_e695 + ((((_e696 * _e697) * cos(_e699)) * (1f + ((4f * _e704) * _e706))) * _e710));
                        let _e713 = vRidge;
                        let _e717 = y_5;
                        let _e721 = reach_5;
                        vRidge = (_e713 + ((0.07f * (0.5f + (0.5f * _e717))) * _e721));
                    }
                    let _e724 = coast;
                    if _e724 {
                        {
                            let _e728 = terrainDatum_1;
                            weight = (1f - smoothstep(0f, 0.012f, _e728));
                            let _e732 = elevation;
                            let _e733 = weight;
                            elevation = (_e732 * _e733);
                            let _e735 = slope;
                            let _e736 = weight;
                            slope = (_e735 * _e736);
                            let _e738 = vRidge;
                            let _e739 = weight;
                            vRidge = (_e738 * _e739);
                        }
                    }
                }
            }
            let _e741 = sea;
            if (_e741 > 1.5f) {
                {
                    let _e744 = tideField;
                    let _e746 = tideField;
                    let _e748 = position_1;
                    angle = (_e744.w + dot(_e746.xyz, _e748));
                    let _e754 = angle;
                    basis = (0.5f + (0.5f * cos(_e754)));
                    let _e759 = basis;
                    let _e760 = tideForm;
                    vRidge = pow(_e759, _e760.y);
                    let _e763 = elevation;
                    let _e764 = tideForm;
                    let _e766 = vRidge;
                    let _e768 = tideForm;
                    elevation = (_e763 + ((_e764.x * _e766) - _e768.z));
                    let _e772 = slope;
                    let _e775 = angle;
                    let _e778 = tideField;
                    let _e781 = tideForm;
                    let _e784 = tideForm;
                    let _e787 = basis;
                    let _e788 = tideForm;
                    slope = (_e772 + (((((-0.5f * sin(_e775)) * _e778.xz) * _e781.x) * _e784.y) * pow(_e787, (_e788.y - 1f))));
                    let _e795 = slope;
                    let _e796 = objectNormal;
                    slope = (_e795 - _e796.xz);
                }
            }
            let _e799 = slope;
            let _e803 = slope;
            objectNormal = normalize(vec3<f32>(-(_e799.x), 1f, -(_e803.y)));
        }
    }
    let _e808 = position_1;
    transformed = _e808;
    let _e811 = transformed;
    let _e813 = elevation;
    transformed.y = (_e811.y + _e813);
    let _e815 = transformed;
    vTerrain = _e815;
    let _e816 = normalMatrix;
    vEast = (_e816 * vec3<f32>(1f, 0f, 0f));
    let _e822 = normalMatrix;
    vNorth = (_e822 * vec3<f32>(0f, 0f, -1f));
    let _e829 = modelMatrix;
    let _e830 = transformed;
    vTerrainWorld = (_e829 * vec4<f32>(_e830.x, _e830.y, _e830.z, 1f)).xyz;
    let _e838 = transformed;
    localPosition = vec4<f32>(_e838.x, _e838.y, _e838.z, 1f);
    surfaceColor = vec3(1f);
    let _e847 = modelViewMatrix;
    let _e848 = localPosition;
    projectedPosition = (_e847 * _e848);
    let _e851 = normalMatrix;
    let _e852 = objectNormal;
    vNormal = normalize((_e851 * _e852));
    let _e855 = projectedPosition;
    vViewPosition = -(_e855.xyz);
    let _e858 = modelMatrix;
    let _e859 = localPosition;
    surfaceWorld = (_e858 * _e859).xyz;
    let _e863 = projectionMatrix;
    let _e864 = projectedPosition;
    gl_Position = (_e863 * _e864);
    return;
}

fn main_1() {
    let _e108 = pv_uniforms;
    sea = _e108.pv_sea;
    let _e110 = pv_uniforms;
    coast = (_e110.pv_coast != 0u);
    let _e114 = pv_uniforms;
    tClock = _e114.pv_tClock;
    let _e116 = pv_uniforms;
    grWeather = _e116.pv_grWeather;
    let _e118 = pv_uniforms;
    patchOffset = _e118.pv_patchOffset;
    let _e120 = pv_uniforms;
    tideField = _e120.pv_tideField;
    let _e122 = pv_uniforms;
    tideForm = _e122.pv_tideForm;
    let _e124 = pv_uniforms;
    modelMatrix = _e124.pv_modelMatrix;
    let _e126 = pv_uniforms;
    modelViewMatrix = _e126.pv_modelViewMatrix;
    let _e128 = pv_uniforms;
    projectionMatrix = _e128.pv_projectionMatrix;
    let _e130 = pv_uniforms;
    normalMatrix = _e130.pv_normalMatrix;
    pv_main();
    let _e133 = gl_Position;
    let _e135 = gl_Position;
    gl_Position.z = ((_e133.z + _e135.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) terrainDatum: f32, @location(1) position: vec3<f32>, @location(2) normal: vec3<f32>) -> VertexOutput {
    terrainDatum_1 = terrainDatum;
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e138 = vGround;
    let _e140 = vEast;
    let _e142 = vNorth;
    let _e144 = vTerrain;
    let _e146 = vTerrainWorld;
    let _e148 = vRidge;
    let _e150 = vNormal;
    let _e152 = vViewPosition;
    let _e154 = surfaceWorld;
    let _e156 = surfaceColor;
    let _e158 = gl_Position;
    return VertexOutput(_e138, _e140, _e142, _e144, _e146, _e148, _e150, _e152, _e154, _e156, _e158);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_sea: f32,
    pv_coast: u32,
    pv_tClock: f32,
    pv_grWeather: vec4<f32>,
    pv_patchOffset: vec2<f32>,
    pv_tideField: vec4<f32>,
    pv_tideForm: vec3<f32>,
    pv_modelMatrix: mat4x4<f32>,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_normalMatrix: mat3x3<f32>,
    pv_planet: f32,
    pv_grFog: vec4<f32>,
    pv_grDay: f32,
    pv_grTime: f32,
    pv_grKind: f32,
    pv_grTerrain: f32,
    pv_grFlash: f32,
    pv_grMotion: f32,
    pv_grHaze: vec3<f32>,
    pv_fade: f32,
    pv_groundTint: vec3<f32>,
    pv_hazeColor: vec3<f32>,
    pv_fogDensity: f32,
    pv_extent: f32,
    pv_anchor: vec3<f32>,
    pv_direction: vec3<f32>,
    pv_sunVec: vec3<f32>,
    pv_floating: f32,
    pv_splashWave: vec3<f32>,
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
    pv_cameraPosition: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sea: f32;
var<private> coast: bool;
var<private> tClock: f32;
var<private> grWeather: vec4<f32>;
var<private> patchOffset: vec2<f32>;
var<private> tideField: vec4<f32>;
var<private> planet: f32;
var<private> grFog: vec4<f32>;
var<private> grDay: f32;
var<private> grTime: f32;
var<private> grKind: f32;
var<private> grTerrain: f32;
var<private> grFlash: f32;
var<private> grMotion: f32;
var<private> grHaze: vec3<f32>;
var<private> fade: f32;
var<private> groundTint: vec3<f32>;
var<private> hazeColor: vec3<f32>;
var<private> fogDensity: f32;
var<private> extent: f32;
var<private> anchor: vec3<f32>;
var<private> direction: vec3<f32>;
var<private> sunVec: vec3<f32>;
var<private> floating: f32;
var<private> splashWave: vec3<f32>;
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
var<private> cameraPosition: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_rocks_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_rocks_sampler: sampler;
@group(0) @binding(3)
var pv_stone_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_stone_sampler: sampler;
@group(0) @binding(5)
var pv_lunar_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_lunar_sampler: sampler;
@group(0) @binding(7)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(8)
var pv_terrainShadowMap_sampler: sampler;
var<private> vGround_1: vec2<f32>;
var<private> vEast_1: vec3<f32>;
var<private> vNorth_1: vec3<f32>;
var<private> vTerrain_1: vec3<f32>;
var<private> vTerrainWorld_1: vec3<f32>;
var<private> vRidge_1: f32;
var<private> vNormal_1: vec3<f32>;
var<private> vViewPosition_1: vec3<f32>;
var<private> surfaceWorld_1: vec3<f32>;
var<private> surfaceColor_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e140 = value_1;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e140 = value_3;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e140 = value_5;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e140 = value_7;
    let _e141 = dpdy(_e140);
    return -(_e141);
}

fn grain(x: vec2<f32>) -> f32 {
    var x_1: vec2<f32>;

    x_1 = x;
    let _e140 = x_1;
    let _e144 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e140 / vec2(256f)));
    return _e144.x;
}

fn splashRings(radius: f32, rough: f32, speck: f32, waves: f32) -> vec2<f32> {
    var radius_1: f32;
    var rough_1: f32;
    var speck_1: f32;
    var waves_1: f32;
    var t: f32;
    var r: f32;
    var front: f32;
    var train: f32;
    var swell: f32;
    var rush: f32;
    var wave: f32;
    var chop: f32;
    var lip: f32;
    var bubbles: f32;
    var lace: f32;
    var fringe: f32;
    var froth: f32;

    radius_1 = radius;
    rough_1 = rough;
    speck_1 = speck;
    waves_1 = waves;
    let _e146 = splashWave;
    t = _e146.x;
    let _e149 = radius_1;
    let _e151 = rough_1;
    let _e157 = waves_1;
    r = ((_e149 + (0.91f * (_e151 - 0.5f))) + (1.4f * (_e157 - 0.5f)));
    let _e163 = r;
    let _e167 = t;
    front = ((_e163 - 5.67f) - (3.62f * _e167));
    let _e171 = r;
    let _e172 = splashWave;
    let _e176 = t;
    train = ((_e171 - _e172.z) - (1.6f * _e176));
    let _e182 = front;
    let _e184 = front;
    swell = exp(((-1.06f * _e182) * _e184));
    let _e190 = train;
    let _e192 = train;
    rush = exp(((-0.73f * _e190) * _e192));
    let _e197 = r;
    let _e202 = t;
    let _e206 = swell;
    wave = (sin(((1.48f * (_e197 - 5.67f)) - (3.81f * _e202))) * _e206);
    let _e210 = r;
    let _e211 = splashWave;
    let _e216 = t;
    let _e220 = rush;
    chop = (sin(((3.21f * (_e210 - _e211.z)) - (5.61f * _e216))) * _e220);
    let _e224 = rough_1;
    let _e227 = waves_1;
    let _e231 = speck_1;
    lip = (((0.41f * _e224) + (0.26f * _e227)) + (0.33f * _e231));
    let _e237 = lip;
    let _e239 = chop;
    let _e243 = wave;
    bubbles = smoothstep(0.35f, 0.68f, ((_e237 + (0.112f * _e239)) - (0.086f * _e243)));
    let _e251 = lip;
    let _e253 = wave;
    lace = (1f - smoothstep(0.06f, 0.22f, abs(((_e251 + (0.047f * _e253)) - 0.47f))));
    let _e265 = front;
    let _e269 = lip;
    fringe = (1f - smoothstep(0.1f, 0.51f, abs(((_e265 + 0.14f) + (0.94f * (_e269 - 0.49f))))));
    let _e279 = swell;
    let _e282 = rush;
    let _e285 = bubbles;
    let _e288 = lace;
    let _e290 = fringe;
    froth = ((((0.51f * _e279) + (0.39f * _e282)) * _e285) + ((0.57f * _e288) * _e290));
    let _e294 = splashWave;
    let _e297 = wave;
    let _e300 = chop;
    let _e303 = froth;
    return (_e294.y * vec2<f32>(((0.23f * _e297) + (0.13f * _e300)), _e303));
}

fn ringlet(p: vec2<f32>, t_1: f32, scale: f32) -> vec2<f32> {
    var p_1: vec2<f32>;
    var t_2: f32;
    var scale_1: f32;
    var q: vec2<f32>;
    var seed: vec4<f32>;
    var r_1: vec2<f32>;
    var radius_2: f32;
    var phase: f32;
    var dist: f32;
    var amp: f32;
    var ripple: f32;

    p_1 = p;
    t_2 = t_1;
    scale_1 = scale;
    let _e144 = p_1;
    let _e145 = scale_1;
    q = (_e144 * _e145);
    let _e148 = q;
    let _e156 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((floor(_e148) + vec2(0.5f)) / vec2(256f)));
    seed = _e156;
    let _e158 = q;
    let _e163 = seed;
    r_1 = ((fract(_e158) - vec2(0.5f)) - ((_e163.xy - vec2(0.5f)) * 0.51f));
    let _e172 = r_1;
    radius_2 = length(_e172);
    let _e175 = t_2;
    let _e176 = seed;
    phase = fract((_e175 + (_e176.z * 2f)));
    let _e183 = radius_2;
    let _e185 = phase;
    dist = (_e183 - (0.25f * _e185));
    let _e191 = phase;
    let _e196 = phase;
    amp = (smoothstep(0f, 0.13f, _e191) * (1f - smoothstep(0.19f, 1f, _e196)));
    let _e202 = dist;
    let _e207 = dist;
    let _e209 = dist;
    let _e213 = amp;
    ripple = ((sin((99f * _e202)) * exp(((-175f * _e207) * _e209))) * _e213);
    let _e216 = r_1;
    let _e217 = radius_2;
    let _e222 = ripple;
    let _e227 = radius_2;
    return (((_e216 / vec2(max(_e217, 0.001f))) * _e222) * (1f - smoothstep(0.19f, 0.254f, _e227)));
}

fn rainRings(p_2: vec2<f32>, dist_1: f32) -> vec2<f32> {
    var p_3: vec2<f32>;
    var dist_2: f32;
    var impact: f32;
    var local: f32;
    var t_3: f32;

    p_3 = p_2;
    dist_2 = dist_1;
    let _e142 = grWeather;
    let _e147 = dist_2;
    impact = (_e142.x * (1f - smoothstep(8f, 51f, _e147)));
    let _e152 = impact;
    if (_e152 < 0.01f) {
        return vec2(0f);
    }
    let _e157 = grTime;
    let _e158 = grKind;
    if (_e158 == 3f) {
        local = 1.15f;
    } else {
        local = 2.13f;
    }
    let _e164 = local;
    t_3 = (_e157 * _e164);
    let _e167 = p_3;
    let _e168 = t_3;
    let _e170 = ringlet(_e167, _e168, 1.14f);
    let _e171 = p_3;
    let _e175 = t_3;
    let _e179 = ringlet((_e171 + vec2(2.55f)), (_e175 * 1.24f), 2.1f);
    let _e183 = impact;
    return (((_e170 + _e179) * 0.29f) * _e183);
}

fn sand(xy: vec2<f32>) -> f32 {
    var xy_1: vec2<f32>;
    var r_2: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.71f, 1.26f), vec2<f32>(-1.26f, 1.71f));
    var h: f32;

    xy_1 = xy;
    let _e150 = xy_1;
    let _e151 = grain(_e150);
    h = (0.49f * _e151);
    let _e154 = r_2;
    let _e155 = xy_1;
    xy_1 = (_e154 * _e155);
    let _e157 = h;
    let _e159 = xy_1;
    let _e160 = grain(_e159);
    h = (_e157 + (0.25f * _e160));
    let _e163 = r_2;
    let _e164 = xy_1;
    xy_1 = (_e163 * _e164);
    let _e166 = h;
    let _e168 = xy_1;
    let _e169 = grain(_e168);
    h = (_e166 + (0.15f * _e169));
    let _e172 = r_2;
    let _e173 = xy_1;
    xy_1 = (_e172 * _e173);
    let _e175 = h;
    let _e177 = xy_1;
    let _e178 = grain(_e177);
    h = (_e175 + (0.074f * _e178));
    let _e181 = r_2;
    let _e182 = xy_1;
    xy_1 = (_e181 * _e182);
    let _e184 = h;
    let _e186 = xy_1;
    let _e187 = grain(_e186);
    return (_e184 + (0.036f * _e187));
}

fn grains(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;
    var s: vec2<f32>;
    var ridges: vec4<f32> = vec4(0.5f);
    var slope: vec4<f32> = vec4(0.5f);
    var a: vec3<f32>;
    var b: vec3<f32>;
    var c: vec3<f32>;
    var local_1: f32;
    var fine: vec3<f32>;
    var remote: f32;
    var facet: vec2<f32>;
    var regolith: f32;

    p_5 = p_4;
    let _e140 = p_5;
    let _e144 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e140 / vec2(1493f)));
    s = (_e144.xy - vec2(0.5f));
    let _e156 = planet;
    if (_e156 == 1f) {
        {
            let _e159 = p_5;
            let _e170 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, (((_e159 * 0.0161f) + vec2<f32>(0.7f, 12.4f)) / vec2(256f)), 0f);
            ridges = _e170;
            let _e179 = p_5;
            let _e183 = ridges;
            let _e192 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((mat2x2<f32>(vec2<f32>(0.81f, 0.59f), vec2<f32>(-0.59f, 0.81f)) * _e179) * 0.037f) + (_e183.yz * 1.35f)) / vec2(256f)), 0f);
            slope = _e192;
            let _e193 = p_5;
            let _e195 = ridges;
            let _e202 = slope;
            p_5 = (_e193 + ((6.3f * (_e195.xy - vec2(0.5f))) + (3.6f * (_e202.zw - vec2(0.5f)))));
        }
    }
    let _e210 = p_5;
    let _e211 = s;
    let _e218 = textureSample(pv_stone_texture, pv_stone_sampler, ((_e210 + (_e211 * 1.26f)) / vec2(15f)));
    a = _e218.xyz;
    let _e229 = p_5;
    let _e238 = textureSample(pv_lunar_texture, pv_lunar_sampler, (((mat2x2<f32>(vec2<f32>(0.746f, -0.666f), vec2<f32>(0.666f, 0.746f)) * _e229) / vec2(31.33f)) + vec2<f32>(0.36f, 0.6f)));
    b = _e238.xyz;
    let _e249 = p_5;
    let _e258 = textureSample(pv_stone_texture, pv_stone_sampler, (((mat2x2<f32>(vec2<f32>(0.46f, 0.888f), vec2<f32>(-0.888f, 0.46f)) * _e249) / vec2(19.73f)) + vec2<f32>(0.11f, 0.3f)));
    c = _e258.xyz;
    let _e261 = a;
    let _e262 = c;
    let _e265 = s;
    let _e271 = b;
    let _e272 = planet;
    if (_e272 == 1f) {
        local_1 = 0.43f;
    } else {
        local_1 = 0.19f;
    }
    let _e278 = local_1;
    fine = mix(mix(_e261, _e262, vec3((0.51f + (0.42f * _e265.x)))), _e271, vec3(_e278));
    let _e282 = planet;
    if (_e282 == 1f) {
        {
            let _e287 = vTerrainWorld_1;
            let _e288 = cameraPosition;
            remote = smoothstep(95f, 485f, length((_e287 - _e288)));
            let _e295 = ridges;
            let _e304 = slope;
            facet = ((vec2(0.5f) + (0.103f * (_e295.yz - vec2(0.5f)))) + (0.058f * (_e304.zw - vec2(0.5f))));
            let _e314 = ridges;
            let _e321 = slope;
            regolith = ((0.338f + (0.108f * (_e314.w - 0.5f))) + (0.036f * (_e321.x - 0.5f)));
            let _e328 = fine;
            let _e329 = facet;
            let _e330 = regolith;
            let _e334 = remote;
            fine = mix(_e328, vec3<f32>(_e329.x, _e329.y, _e330), vec3(_e334));
        }
    }
    let _e337 = fine;
    return _e337;
}

fn roadLine(a_1: vec2<f32>, w: f32) -> f32 {
    var a_2: vec2<f32>;
    var w_1: f32;
    var pixel: vec2<f32>;
    var h_1: vec2<f32>;
    var strength: vec2<f32>;

    a_2 = a_1;
    w_1 = w;
    let _e142 = a_2;
    let _e143 = fwidth(_e142);
    pixel = max(_e143, vec2(0.0001f));
    let _e150 = pixel;
    let _e153 = w_1;
    h_1 = min(vec2(0.49f), ((_e150 * 0.63f) + vec2(_e153)));
    let _e161 = h_1;
    let _e162 = a_2;
    let _e171 = w_1;
    let _e173 = h_1;
    strength = (((vec2(1f) - smoothstep(vec2(0f), _e161, abs((fract(_e162) - vec2(0.5f))))) * _e171) / _e173);
    let _e176 = strength;
    let _e178 = strength;
    return max(_e176.x, _e178.y);
}

fn streetLights(p_6: vec2<f32>, dist_3: f32) -> vec3<f32> {
    var p_7: vec2<f32>;
    var dist_4: f32;
    var r_3: f32;
    var n: vec2<f32>;
    var q_1: vec2<f32>;
    var city: vec2<f32>;
    var grid: f32;
    var trunk: f32;
    var curve: vec2<f32>;
    var arterial: f32;
    var frontage: f32;
    var lamp: f32;
    var deck: f32;
    var spark: f32;
    var edge: f32;
    var banks: f32;
    var land: f32;
    var tint: vec3<f32>;
    var lights: vec3<f32>;
    var boulevard: f32;

    p_7 = p_6;
    dist_4 = dist_3;
    let _e142 = p_7;
    r_3 = length(_e142);
    let _e145 = p_7;
    let _e149 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e145 / vec2(46500f)));
    n = _e149.yz;
    let _e152 = p_7;
    let _e153 = n;
    let _e161 = r_3;
    q_1 = (_e152 + (((_e153 - vec2(0.5f)) * 223f) * smoothstep(1020f, 2340f, _e161)));
    let _e166 = q_1;
    city = (_e166 / vec2<f32>(102f, 96f));
    let _e172 = city;
    let _e174 = roadLine(_e172, 0.022f);
    grid = _e174;
    let _e176 = city;
    let _e185 = roadLine(((_e176 / vec2(4.7f)) + vec2<f32>(0.041f, 0.35f)), 0.019f);
    trunk = _e185;
    let _e195 = p_7;
    curve = (mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * _e195);
    let _e198 = curve;
    let _e200 = n;
    let _e212 = roadLine((((_e198 + (138f * _e200)) / vec2<f32>(1268f, 957f)) + vec2<f32>(0.043f, 0.39f)), 0.0063f);
    arterial = _e212;
    let _e214 = p_7;
    let _e218 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e214 / vec2(1174f)));
    frontage = _e218.x;
    let _e223 = frontage;
    lamp = smoothstep(0.31f, 0.79f, _e223);
    let _e228 = r_3;
    deck = smoothstep(62f, 122f, _e228);
    let _e231 = grid;
    let _e234 = lamp;
    let _e238 = trunk;
    let _e242 = arterial;
    spark = (((_e231 * (0.17f + (0.74f * _e234))) + (_e238 * 0.54f)) + (_e242 * 0.77f));
    let _e247 = p_7;
    let _e253 = r_3;
    let _e257 = n;
    edge = abs(((_e247.y + 421f) + ((smoothstep(970f, 2220f, _e253) * 537f) * (_e257.x - 0.5f))));
    let _e267 = edge;
    banks = smoothstep(115f, 147f, _e267);
    let _e270 = banks;
    let _e273 = n;
    let _e276 = n;
    land = (_e270 * smoothstep(0.17f, 0.55f, (_e273.y + (0.16f * _e276.x))));
    let _e293 = n;
    tint = mix(vec3<f32>(1f, 0.418f, 0.121f), vec3<f32>(0.69f, 0.85f, 0.98f), vec3(smoothstep(0.55f, 0.74f, _e293.x)));
    let _e299 = tint;
    let _e300 = spark;
    let _e302 = lamp;
    let _e306 = land;
    let _e308 = deck;
    lights = (((_e299 * (_e300 + (0.084f * _e302))) * _e306) * _e308);
    let _e311 = lights;
    let _e316 = edge;
    let _e327 = frontage;
    lights = (_e311 + ((vec3<f32>(0.93f, 0.51f, 0.21f) * exp((-(abs((_e316 - 136f))) * 0.119f))) * (0.52f + (0.28f * _e327))));
    let _e332 = p_7;
    let _e342 = p_7;
    boulevard = max(exp((-(abs((abs(_e332.x) - 14.77f))) * 0.51f)), exp((-(abs((abs(_e342.y) - 12.8f))) * 0.49f)));
    let _e354 = lights;
    let _e359 = boulevard;
    let _e363 = r_3;
    let _e368 = lamp;
    let _e372 = banks;
    lights = (_e354 + ((((vec3<f32>(1f, 0.51f, 0.19f) * _e359) * smoothstep(15f, 25f, _e363)) * (0.14f + (0.53f * _e368))) * _e372));
    let _e375 = lights;
    let _e379 = grDay;
    let _e386 = grWeather;
    let _e394 = dist_4;
    return (((_e375 * (0.047f + (0.73f * (1f - _e379)))) * (1f - (0.49f * _e386.y))) * (1f - smoothstep(5400f, 15400f, _e394)));
}

fn lakeCover() -> f32 {
    let _e141 = vGround_1;
    return (1f - smoothstep(0.015f, 0.38f, _e141.x));
}

fn molten(p_8: vec2<f32>) -> f32 {
    var p_9: vec2<f32>;
    var rift: f32;
    var glow: f32;

    p_9 = p_8;
    let _e140 = p_9;
    let _e144 = p_9;
    let _e147 = sand((_e144 * 0.012f));
    let _e151 = sand(((_e140 * 0.021f) + vec2((1.96f * _e147))));
    rift = _e151;
    let _e156 = rift;
    glow = (1f - smoothstep(0.002f, 0.021f, abs((_e156 - 0.55f))));
    let _e163 = glow;
    let _e166 = p_9;
    let _e169 = sand((_e166 * 0.004f));
    return (_e163 * smoothstep(0.34f, 0.61f, _e169));
}

fn duneRelief(p_10: vec2<f32>, hill: f32, silt: f32, grit: f32) -> f32 {
    var p_11: vec2<f32>;
    var hill_1: f32;
    var silt_1: f32;
    var grit_1: f32;
    var q_2: vec2<f32>;
    var lee: vec2<f32>;
    var eddy: vec2<f32>;
    var cover: f32;
    var drift: f32;
    var broad: f32;
    var ripple_1: f32;
    var small: f32;

    p_11 = p_10;
    hill_1 = hill;
    silt_1 = silt;
    grit_1 = grit;
    let _e154 = p_11;
    q_2 = (mat2x2<f32>(vec2<f32>(0.921f, -0.389f), vec2<f32>(0.389f, 0.921f)) * _e154);
    let _e157 = q_2;
    let _e169 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e157 * vec2<f32>(0.17f, 0.24f)) + vec2<f32>(16.2f, 38.1f)) / vec2(256f)));
    lee = (_e169.yz - vec2(0.5f));
    let _e175 = q_2;
    let _e181 = lee;
    let _e191 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e175 * vec2<f32>(0.56f, 0.29f)) + (1.4f * _e181)) + vec2<f32>(73f, 29f)) / vec2(256f)));
    eddy = (_e191.zw - vec2(0.5f));
    let _e200 = hill_1;
    let _e203 = silt_1;
    let _e207 = lee;
    cover = smoothstep(0.22f, 0.68f, (((0.26f * _e200) + (0.35f * _e203)) + (0.39f * (_e207.y + 0.5f))));
    let _e215 = q_2;
    let _e220 = hill_1;
    let _e224 = lee;
    let _e229 = eddy;
    let _e234 = silt_1;
    drift = (((((_e215.x * 2.094f) + (13f * _e220)) + (5.7f * _e224.x)) + (1.6f * _e229.x)) + (1.32f * _e234));
    let _e238 = drift;
    let _e240 = drift;
    let _e250 = drift;
    let _e251 = fwidth(_e250);
    broad = (sin((_e238 + (0.37f * sin((_e240 + 0.66f))))) * (1f - smoothstep(0.42f, 1.94f, _e251)));
    let _e256 = q_2;
    let _e262 = lee;
    let _e267 = eddy;
    let _e272 = silt_1;
    let _e276 = grit_1;
    ripple_1 = ((((dot(_e256, vec2<f32>(43.6f, 9.3f)) + (8.7f * _e262.y)) + (6.84f * _e267.x)) + (4.1f * _e272)) + (0.59f * _e276));
    let _e280 = ripple_1;
    let _e285 = ripple_1;
    let _e286 = fwidth(_e285);
    small = (sin(_e280) * (1f - smoothstep(0.45f, 1.84f, _e286)));
    let _e293 = cover;
    let _e297 = broad;
    let _e301 = broad;
    let _e305 = eddy;
    let _e309 = small;
    return ((0.17f + (0.78f * _e293)) * ((0.64f * _e297) + (((0.59f + (0.34f * _e301)) + (0.28f * _e305.y)) * _e309)));
}

fn proceduralSoil(p_12: vec2<f32>, hill_2: f32, crest: f32, silt_2: f32, grit_2: f32, valley: f32) -> vec3<f32> {
    var p_13: vec2<f32>;
    var hill_3: f32;
    var crest_1: f32;
    var silt_3: f32;
    var grit_3: f32;
    var valley_1: f32;
    var slope_1: f32;
    var level: f32;
    var fold: vec2<f32>;
    var band: f32;
    var strata: f32;
    var wind: f32 = 0f;
    var col: vec3<f32>;
    var sandflat: vec3<f32>;
    var outcrop: vec3<f32>;
    var bed: f32;
    var face: f32;
    var width: f32;
    var cracks: f32;
    var basalt: vec3<f32>;
    var dune: f32;
    var organics: vec3<f32>;
    var bank: vec3<f32>;
    var flow: vec2<f32>;
    var seam: f32;
    var glaze: f32;
    var snow: vec3<f32>;
    var local_2: vec3<f32>;
    var local_3: vec3<f32>;
    var mineral: vec3<f32>;
    var crust: f32;
    var line: f32;
    var glint: f32;
    var shelf: f32;
    var gravel: vec3<f32>;
    var shale: vec3<f32>;
    var vein: f32;
    var rust: f32;
    var slate: vec3<f32>;
    var plateau: vec3<f32>;
    var beds: vec3<f32>;
    var local_4: vec3<f32>;
    var rock: vec3<f32>;
    var shatter: f32;

    p_13 = p_12;
    hill_3 = hill_2;
    crest_1 = crest;
    silt_3 = silt_2;
    grit_3 = grit_2;
    valley_1 = valley;
    let _e152 = vGround_1;
    slope_1 = smoothstep(0.006f, 0.16f, _e152.y);
    let _e156 = vGround_1;
    let _e159 = hill_3;
    let _e165 = silt_3;
    level = ((_e156.x + (4.4f * (_e159 - 0.5f))) + (0.87f * _e165));
    let _e169 = planet;
    let _e172 = coast;
    let _e173 = planet;
    let _e176 = planet;
    if ((_e169 == 23f) || (_e172 && ((_e173 == 28f) || (_e176 == 31f)))) {
        {
            let _e182 = p_13;
            let _e187 = crest_1;
            let _e195 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e182 * vec2<f32>(0.0016f, 0.0023f)) + vec2((_e187 * 0.32f))) / vec2(256f)));
            fold = (_e195.yz - vec2(0.5f));
            let _e201 = level;
            let _e202 = fold;
            let _e206 = fold;
            let _e211 = hill_3;
            let _e217 = p_13;
            level = (_e201 + ((((_e202.x * 64f) + (_e206.y * 23f)) + ((_e211 - 0.5f) * 8f)) + dot(_e217, vec2<f32>(0.038f, -0.023f))));
        }
    }
    let _e225 = level;
    let _e228 = level;
    let _e235 = crest_1;
    let _e240 = level;
    let _e243 = grit_3;
    band = ((sin((((_e225 * 0.71f) + (sin((_e228 * 0.173f)) * 1.13f)) + _e235)) * 0.44f) + (sin(((_e240 * 1.72f) + _e243)) * 0.16f));
    let _e250 = band;
    let _e254 = level;
    let _e255 = fwidth(_e254);
    band = (_e250 * (1f - smoothstep(0.42f, 3.8f, _e255)));
    let _e259 = band;
    let _e261 = level;
    let _e265 = crest_1;
    let _e268 = hill_3;
    let _e275 = level;
    let _e276 = fwidth(_e275);
    band = (_e259 + ((0.27f * sin((((_e261 * 0.083f) + (2.7f * _e265)) + _e268))) * (1f - smoothstep(7f, 42f, _e276))));
    let _e284 = band;
    let _e286 = hill_3;
    strata = smoothstep(-0.53f, 0.61f, (_e284 + (0.6f * (_e286 - 0.5f))));
    let _e293 = planet;
    let _e296 = coast;
    if ((_e293 == 23f) || _e296) {
        let _e298 = strata;
        let _e300 = hill_3;
        let _e303 = silt_3;
        let _e307 = crest_1;
        let _e312 = slope_1;
        strata = mix(_e298, (((0.43f * _e300) + (0.35f * _e303)) + (0.22f * _e307)), (0.31f + (0.24f * _e312)));
    }
    let _e318 = planet;
    let _e321 = planet;
    let _e325 = planet;
    if (((_e318 == 23f) || (_e321 == 25f)) || (_e325 == 28f)) {
        let _e329 = p_13;
        let _e330 = hill_3;
        let _e331 = silt_3;
        let _e332 = grit_3;
        let _e333 = duneRelief(_e329, _e330, _e331, _e332);
        let _e335 = slope_1;
        wind = (_e333 * (1f - _e335));
    }
    let _e339 = planet;
    if (_e339 == 23f) {
        {
            let _e351 = crest_1;
            let _e354 = hill_3;
            sandflat = mix(vec3<f32>(0.286f, 0.067f, 0.028f), vec3<f32>(0.69f, 0.31f, 0.117f), vec3(((0.72f * _e351) + (0.28f * _e354))));
            let _e368 = strata;
            outcrop = mix(vec3<f32>(0.081f, 0.032f, 0.024f), vec3<f32>(0.432f, 0.137f, 0.051f), vec3(_e368));
            let _e372 = slope_1;
            let _e376 = hill_3;
            let _e378 = grit_3;
            bed = clamp((_e372 + (0.76f * smoothstep(0.49f, 0.74f, (_e376 + (0.16f * _e378))))), 0f, 1f);
            let _e388 = sandflat;
            let _e391 = wind;
            let _e395 = outcrop;
            let _e396 = bed;
            col = mix((_e388 * (1f + (0.139f * _e391))), _e395, vec3(_e396));
            let _e399 = col;
            let _e407 = silt_3;
            let _e410 = grit_3;
            col = mix(_e399, vec3<f32>(0.622f, 0.321f, 0.184f), vec3((0.39f * smoothstep(0.61f, 0.74f, ((_e407 * 0.6f) + (_e410 * 0.4f))))));
        }
    } else {
        let _e418 = planet;
        if (_e418 == 24f) {
            {
                let _e421 = p_13;
                let _e424 = hill_3;
                let _e429 = sand(((_e421 * 0.22f) + vec2((_e424 * 0.91f))));
                face = (_e429 - 0.48f);
                let _e434 = face;
                let _e435 = fwidth(_e434);
                width = min(0.17f, _e435);
                let _e440 = width;
                let _e447 = width;
                let _e449 = face;
                cracks = (1f - ((0.032f / (_e440 + 0.032f)) * (1f - smoothstep(0.002f, (0.032f + _e447), abs(_e449)))));
                let _e464 = strata;
                let _e468 = crest_1;
                basalt = mix(vec3<f32>(0.138f, 0.083f, 0.05f), vec3<f32>(0.56f, 0.35f, 0.157f), vec3(((_e464 * 0.6f) + (0.4f * _e468))));
                let _e478 = basalt;
                let _e479 = cracks;
                col = mix(vec3<f32>(0.078f, 0.039f, 0.019f), _e478, vec3(_e479));
                let _e482 = col;
                let _e485 = hill_3;
                col = (_e482 * (0.9f + (0.43f * _e485)));
            }
        } else {
            let _e489 = planet;
            if (_e489 == 25f) {
                {
                    let _e492 = p_13;
                    let _e498 = crest_1;
                    let _e501 = hill_3;
                    let _e505 = sand(((_e492 * vec2<f32>(0.0021f, 0.021f)) + vec2<f32>((1.6f * _e498), (0.15f * _e501))));
                    dune = _e505;
                    let _e517 = dune;
                    organics = mix(vec3<f32>(0.077f, 0.044f, 0.022f), vec3<f32>(0.417f, 0.205f, 0.065f), vec3(smoothstep(0.3f, 0.72f, _e517)));
                    let _e530 = silt_3;
                    bank = mix(vec3<f32>(0.33f, 0.209f, 0.118f), vec3<f32>(0.6f, 0.395f, 0.207f), vec3(_e530));
                    let _e534 = organics;
                    let _e536 = wind;
                    let _e541 = bank;
                    let _e542 = slope_1;
                    let _e546 = grit_3;
                    col = mix((_e534 * (1f + (_e536 * 0.1f))), _e541, vec3(((_e542 * 0.77f) + (0.13f * _e546))));
                    let _e551 = col;
                    let _e556 = lakeCover();
                    col = mix(_e551, vec3<f32>(0.0068f, 0.0047f, 0.0024f), vec3(_e556));
                }
            } else {
                let _e559 = planet;
                let _e562 = planet;
                let _e566 = planet;
                let _e570 = planet;
                if ((((_e559 == 21f) || (_e562 == 26f)) || (_e566 == 27f)) || (_e570 == 29f)) {
                    {
                        let _e574 = p_13;
                        let _e579 = hill_3;
                        let _e582 = crest_1;
                        let _e585 = silt_3;
                        flow = ((_e574 * vec2<f32>(0.006f, 0.042f)) + vec2<f32>((_e579 * 1.55f), ((_e582 * 0.71f) + (_e585 * 0.072f))));
                        let _e592 = flow;
                        let _e593 = sand(_e592);
                        seam = abs((_e593 - 0.49f));
                        let _e600 = seam;
                        glaze = smoothstep(0.003f, 0.043f, _e600);
                        let _e611 = valley_1;
                        snow = mix(vec3<f32>(0.392f, 0.562f, 0.765f), vec3<f32>(0.85f, 0.935f, 0.988f), vec3(_e611));
                        let _e615 = planet;
                        if (_e615 == 26f) {
                            local_3 = vec3<f32>(0.547f, 0.24f, 0.13f);
                        } else {
                            let _e622 = planet;
                            if (_e622 == 27f) {
                                local_2 = vec3<f32>(0.284f, 0.365f, 0.556f);
                            } else {
                                let _e629 = groundTint;
                                local_2 = (_e629 * 0.46f);
                            }
                            let _e633 = local_2;
                            local_3 = _e633;
                        }
                        let _e635 = local_3;
                        mineral = _e635;
                        let _e639 = crest_1;
                        let _e643 = hill_3;
                        let _e647 = silt_3;
                        let _e651 = slope_1;
                        crust = smoothstep(0.38f, 0.682f, ((((_e639 * 0.49f) + (0.39f * _e643)) + (0.12f * _e647)) - (0.18f * _e651)));
                        let _e656 = planet;
                        if (_e656 == 29f) {
                            {
                                let _e659 = flow;
                                let _e663 = hill_3;
                                let _e667 = sand(((_e659 * 0.31f) + vec2((1.2f * _e663))));
                                line = _e667;
                                let _e669 = groundTint;
                                let _e675 = groundTint;
                                let _e680 = line;
                                mineral = mix((_e669 * vec3<f32>(0.11f, 0.29f, 0.46f)), (_e675 * 0.64f), vec3(smoothstep(0.29f, 0.64f, _e680)));
                                let _e684 = crust;
                                let _e689 = line;
                                crust = (_e684 * (0.3f + (0.7f * smoothstep(0.013f, 0.18f, abs((_e689 - 0.472f))))));
                            }
                        }
                        let _e697 = mineral;
                        let _e698 = snow;
                        let _e699 = crust;
                        col = mix(_e697, _e698, vec3(_e699));
                        let _e702 = col;
                        let _e710 = col;
                        let _e713 = glaze;
                        col = mix(((_e702 * 0.47f) + vec3<f32>(0.025f, 0.069f, 0.101f)), _e710, vec3((0.37f + (0.63f * _e713))));
                        let _e718 = col;
                        let _e721 = silt_3;
                        let _e725 = grit_3;
                        col = (_e718 * ((0.91f + (0.11f * _e721)) + (0.07f * _e725)));
                    }
                } else {
                    let _e729 = planet;
                    if (_e729 == 22f) {
                        {
                            let _e735 = grit_3;
                            let _e738 = hill_3;
                            glint = smoothstep(0.66f, 0.83f, ((0.49f * _e735) + (0.51f * _e738)));
                            let _e751 = valley_1;
                            col = mix(vec3<f32>(0.022f, 0.026f, 0.031f), vec3<f32>(0.19f, 0.198f, 0.225f), vec3(_e751));
                            let _e754 = col;
                            let _e759 = strata;
                            let _e761 = slope_1;
                            let _e764 = glint;
                            col = (_e754 + (((vec3<f32>(0.184f, 0.096f, 0.043f) * _e759) * _e761) + vec3((0.21f * _e764))));
                        }
                    } else {
                        let _e769 = planet;
                        if (_e769 == 31f) {
                            {
                                let _e774 = crest_1;
                                let _e778 = hill_3;
                                let _e782 = silt_3;
                                shelf = smoothstep(0.31f, 0.67f, (((_e774 * 0.37f) + (0.48f * _e778)) + (0.15f * _e782)));
                                let _e791 = groundTint;
                                let _e797 = valley_1;
                                gravel = mix(vec3<f32>(0.043f, 0.047f, 0.05f), (_e791 * vec3<f32>(0.32f, 0.23f, 0.17f)), vec3(_e797));
                                let _e809 = strata;
                                shale = mix(vec3<f32>(0.172f, 0.114f, 0.092f), vec3<f32>(0.54f, 0.437f, 0.325f), vec3(_e809));
                                let _e813 = gravel;
                                let _e814 = shale;
                                let _e815 = shelf;
                                let _e818 = slope_1;
                                col = mix(_e813, _e814, vec3(clamp(((_e815 * 0.79f) + (_e818 * 0.4f)), 0f, 1f)));
                                let _e827 = col;
                                let _e830 = grit_3;
                                col = (_e827 * (0.92f + (0.19f * _e830)));
                            }
                        } else {
                            let _e834 = planet;
                            if (_e834 == 32f) {
                                {
                                    let _e837 = p_13;
                                    let _e843 = hill_3;
                                    let _e846 = crest_1;
                                    let _e850 = sand(((_e837 * vec2<f32>(0.02f, 0.06f)) + vec2<f32>((0.64f * _e843), (1.3f * _e846))));
                                    vein = _e850;
                                    let _e854 = vein;
                                    let _e858 = silt_3;
                                    rust = smoothstep(0.53f, 0.73f, ((_e854 * 0.71f) + (0.29f * _e858)));
                                    let _e871 = valley_1;
                                    slate = mix(vec3<f32>(0.036f, 0.039f, 0.051f), vec3<f32>(0.204f, 0.176f, 0.173f), vec3(_e871));
                                    let _e875 = slate;
                                    let _e876 = groundTint;
                                    let _e879 = strata;
                                    let _e886 = rust;
                                    col = mix((_e875 + ((_e876 * 0.072f) * _e879)), vec3<f32>(0.421f, 0.153f, 0.064f), vec3((_e886 * 0.84f)));
                                }
                            } else {
                                let _e891 = planet;
                                if (_e891 == 28f) {
                                    {
                                        let _e894 = groundTint;
                                        plateau = (_e894 * vec3<f32>(0.63f, 0.53f, 0.42f));
                                        let _e909 = strata;
                                        beds = mix(vec3<f32>(0.145f, 0.076f, 0.057f), vec3<f32>(0.48f, 0.266f, 0.143f), vec3(_e909));
                                        let _e913 = plateau;
                                        let _e914 = beds;
                                        let _e916 = slope_1;
                                        let _e919 = hill_3;
                                        let _e928 = wind;
                                        col = (mix(_e913, _e914, vec3(clamp(((0.24f + _e916) + (0.57f * _e919)), 0f, 1f))) * (1f + (_e928 * 0.094f)));
                                    }
                                } else {
                                    {
                                        let _e933 = planet;
                                        if (_e933 == 30f) {
                                            local_4 = vec3<f32>(0.041f, 0.032f, 0.037f);
                                        } else {
                                            let _e940 = groundTint;
                                            local_4 = _e940;
                                        }
                                        let _e942 = local_4;
                                        rock = _e942;
                                        let _e946 = silt_3;
                                        let _e953 = grit_3;
                                        shatter = smoothstep(0.12f, 0.52f, ((abs((_e946 - 0.5f)) * 1.7f) + (0.3f * _e953)));
                                        let _e958 = rock;
                                        let _e961 = crest_1;
                                        let _e965 = valley_1;
                                        let _e969 = shatter;
                                        col = (_e958 * (((0.147f + (0.38f * _e961)) + (0.246f * _e965)) + (0.16f * _e969)));
                                        let _e973 = col;
                                        let _e974 = col;
                                        let _e982 = slope_1;
                                        col = mix(_e973, ((_e974 * 0.44f) + vec3<f32>(0.013f, 0.012f, 0.014f)), vec3((_e982 * 0.49f)));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e987 = col;
    return _e987;
}

fn seaNormal(p_14: vec2<f32>) -> vec2<f32> {
    var p_15: vec2<f32>;
    var wind_1: vec2<f32>;
    var axes: mat2x2<f32>;
    var q_3: vec2<f32>;
    var flow_1: vec2<f32>;
    var longSea: vec2<f32>;
    var crossSea: vec2<f32>;
    var swell_1: vec2<f32>;
    var rough_2: vec2<f32>;
    var chop_1: vec2<f32>;
    var capillary: vec2<f32>;
    var slope_2: vec2<f32>;

    p_15 = p_14;
    let _e140 = tideField;
    wind_1 = normalize((_e140.xz + vec2<f32>(0.00000001f, 0f)));
    let _e148 = wind_1;
    let _e149 = wind_1;
    let _e152 = wind_1;
    let _e154 = vec2<f32>(-(_e149.y), _e152.x);
    axes = mat2x2<f32>(vec2<f32>(_e148.x, _e148.y), vec2<f32>(_e154.x, _e154.y));
    let _e163 = p_15;
    let _e164 = axes;
    q_3 = (_e163 * _e164);
    let _e167 = tClock;
    let _e170 = tClock;
    flow_1 = vec2<f32>(-(_e167), (0.08f * _e170));
    let _e174 = q_3;
    let _e179 = flow_1;
    let _e186 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e174 * vec2<f32>(0.007f, 0.008f)) + (_e179 * 0.027f)) / vec2(256f)));
    longSea = (_e186.xy - vec2(0.5f));
    let _e192 = q_3;
    let _e197 = q_3;
    let _e203 = flow_1;
    let _e210 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e192 + (vec2<f32>(0.4f, -0.79f) * _e197.yx)) * 0.018f) + (_e203 * 0.08f)) / vec2(256f)));
    crossSea = (_e210.zw - vec2(0.5f));
    let _e216 = q_3;
    let _e221 = flow_1;
    let _e225 = longSea;
    let _e229 = crossSea;
    let _e234 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((((_e216 * vec2<f32>(0.037f, 0.021f)) + (_e221 * 0.12f)) + (_e225 * 1.7f)) + _e229) / vec2(256f)));
    swell_1 = (_e234.yz - vec2(0.5f));
    let _e240 = q_3;
    let _e245 = flow_1;
    let _e249 = swell_1;
    let _e256 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e240 * vec2<f32>(0.21f, 0.089f)) + (_e245 * 0.46f)) + (_e249 * 1.2f)) / vec2(256f)));
    rough_2 = (_e256.xy - vec2(0.5f));
    let _e262 = q_3;
    let _e267 = flow_1;
    let _e271 = rough_2;
    let _e276 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e262 * vec2<f32>(1.71f, 0.89f)) + (_e267 * 1.11f)) + _e271) / vec2(256f)));
    chop_1 = (_e276.zw - vec2(0.5f));
    let _e282 = q_3;
    let _e287 = flow_1;
    let _e291 = chop_1;
    let _e296 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e282 * vec2<f32>(8.9f, 5.1f)) + (_e287 * 3.4f)) + _e291) / vec2(256f)));
    capillary = (_e296.yz - vec2(0.5f));
    let _e303 = longSea;
    let _e306 = crossSea;
    let _e310 = swell_1;
    let _e314 = rough_2;
    let _e318 = chop_1;
    let _e322 = capillary;
    slope_2 = ((((((0.143f * _e303) + (0.216f * _e306)) + (0.26f * _e310)) + (0.369f * _e314)) + (0.367f * _e318)) + (0.29f * _e322));
    let _e326 = axes;
    let _e327 = slope_2;
    return (_e326 * (_e327 * vec2<f32>(1f, 0.72f)));
}

fn whiteWater(p_16: vec2<f32>, rough_3: f32, speck_2: f32, waves_2: f32, dist_5: f32) -> f32 {
    var p_17: vec2<f32>;
    var rough_4: f32;
    var speck_3: f32;
    var waves_3: f32;
    var dist_6: f32;
    var wind_2: f32;
    var q_4: vec2<f32>;
    var crests: f32;
    var after: f32;
    var drive: vec2<f32>;
    var packet: f32;
    var broken: vec2<f32>;
    var streak: f32;
    var lift: f32;
    var breakage: f32;
    var lip_1: f32;
    var retreat: f32;
    var gaps: f32;
    var fringe_1: f32;
    var foam: f32;

    p_17 = p_16;
    rough_4 = rough_3;
    speck_3 = speck_2;
    waves_3 = waves_2;
    dist_6 = dist_5;
    let _e148 = grWeather;
    wind_2 = _e148.y;
    let _e159 = p_17;
    q_4 = (mat2x2<f32>(vec2<f32>(0.933f, -0.36f), vec2<f32>(0.36f, 0.933f)) * _e159);
    let _e162 = q_4;
    let _e167 = tClock;
    let _e171 = rough_4;
    crests = sin((((_e162.x * 0.1361f) - (1.155f * _e167)) + (0.41f * (_e171 - 0.5f))));
    let _e178 = q_4;
    let _e183 = tClock;
    let _e189 = waves_3;
    after = sin(((((_e178.x * 0.1361f) - (1.155f * _e183)) + 0.53f) + (0.74f * _e189)));
    let _e194 = q_4;
    let _e199 = tClock;
    drive = (_e194 - (vec2<f32>(1.51f, -0.47f) * _e199));
    let _e203 = drive;
    let _e211 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e203 * vec2<f32>(0.022f, 0.031f)) / vec2(256f)));
    packet = _e211.z;
    let _e214 = drive;
    let _e222 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e214 * vec2<f32>(0.73f, 0.24f)) / vec2(256f)));
    broken = _e222.xy;
    let _e225 = drive;
    let _e230 = broken;
    let _e237 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e225 * vec2<f32>(3.21f, 0.97f)) + (_e230 * 1.72f)) / vec2(256f)));
    streak = _e237.y;
    let _e241 = vRidge_1;
    let _e246 = crests;
    lift = ((0.82f * _e241) + (0.18f * (0.5f + (0.5f * _e246))));
    let _e253 = broken;
    let _e257 = broken;
    let _e262 = rough_4;
    let _e266 = streak;
    let _e270 = speck_3;
    let _e274 = packet;
    breakage = ((((((0.35f * _e253.x) + (0.19f * _e257.y)) + (0.15f * _e262)) + (0.09f * _e266)) + (0.03f * _e270)) + (0.19f * _e274));
    let _e280 = lift;
    let _e282 = breakage;
    let _e288 = wind_2;
    lip_1 = smoothstep(0.765f, 0.921f, ((_e280 + (0.32f * (_e282 - 0.48f))) + (0.124f * _e288)));
    let _e295 = after;
    let _e299 = vRidge_1;
    retreat = (smoothstep(0.49f, 0.97f, _e295) * smoothstep(0.52f, 0.81f, _e299));
    let _e305 = breakage;
    let _e307 = wind_2;
    gaps = smoothstep(0.395f, 0.676f, (_e305 + (0.086f * _e307)));
    let _e316 = rough_4;
    let _e319 = streak;
    let _e323 = waves_3;
    fringe_1 = (1f - smoothstep(0.005f, 0.162f, abs(((((0.24f * _e316) + (0.59f * _e319)) + (0.17f * _e323)) - 0.41f))));
    let _e332 = lip_1;
    let _e335 = gaps;
    let _e339 = retreat;
    let _e340 = fringe_1;
    let _e342 = gaps;
    foam = ((_e332 * (0.14f + (0.68f * _e335))) + (((_e339 * _e340) * _e342) * 0.44f));
    let _e348 = foam;
    let _e351 = wind_2;
    let _e358 = dist_6;
    return ((_e348 * (0.53f + (0.47f * _e351))) * (1f - smoothstep(148f, 630f, _e358)));
}

fn tidalFace(p_18: vec2<f32>, day: f32, dist_7: f32) -> vec4<f32> {
    var p_19: vec2<f32>;
    var day_1: f32;
    var dist_8: f32;
    var mask: f32;
    var across: vec2<f32>;
    var q_5: vec2<f32>;
    var mip: f32;
    var eddy_1: vec3<f32>;
    var flow_2: vec3<f32>;
    var fall: vec3<f32>;
    var foam_1: vec3<f32>;
    var rill: f32;
    var line_1: f32;
    var white: f32;
    var plume: f32;
    var deep: vec3<f32> = vec3<f32>(0.0019f, 0.011f, 0.021f);
    var face_1: vec3<f32>;

    p_19 = p_18;
    day_1 = day;
    dist_8 = dist_7;
    let _e146 = vRidge_1;
    let _e150 = dist_8;
    mask = (smoothstep(0.031f, 0.28f, _e146) * smoothstep(80f, 315f, _e150));
    let _e154 = mask;
    if (_e154 < 0.001f) {
        return vec4(0f);
    }
    let _e159 = tideField;
    let _e162 = tideField;
    across = normalize((vec2<f32>(-(_e159.z), _e162.x) + vec2<f32>(0.00000001f, 0f)));
    let _e171 = p_19;
    let _e172 = across;
    let _e174 = vTerrain_1;
    q_5 = vec2<f32>(dot(_e171, _e172), (_e174.y * 2.53f));
    let _e181 = dist_8;
    mip = clamp(log2(max(0.01f, (_e181 * 0.00019f))), 0f, 2f);
    let _e190 = q_5;
    let _e199 = tClock;
    let _e205 = mip;
    let _e206 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, (((_e190 * vec2<f32>(0.004f, 0.006f)) + (vec2<f32>(0.008f, -0.013f) * _e199)) / vec2(256f)), _e205);
    eddy_1 = _e206.xyz;
    let _e209 = q_5;
    let _e217 = tClock;
    let _e220 = eddy_1;
    let _e228 = mip;
    let _e229 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e209 * vec2<f32>(0.017f, 0.011f)) + (vec2<f32>(0.025f, 0.11f) * _e217)) + (_e220.xy * 1.72f)) / vec2(256f)), _e228);
    flow_2 = _e229.xyz;
    let _e232 = q_5;
    let _e240 = tClock;
    let _e243 = flow_2;
    let _e251 = mip;
    let _e252 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e232 * vec2<f32>(0.062f, 0.043f)) + (vec2<f32>(0.051f, 0.39f) * _e240)) + (_e243.yz * 2.7f)) / vec2(256f)), _e251);
    fall = _e252.xyz;
    let _e255 = q_5;
    let _e264 = tClock;
    let _e267 = fall;
    let _e275 = mip;
    let _e278 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e255 * vec2<f32>(0.185f, 0.146f)) + (vec2<f32>(-0.16f, 0.83f) * _e264)) + (_e267.xy * 2.2f)) / vec2(256f)), (_e275 + 0.25f));
    foam_1 = _e278.xyz;
    let _e281 = eddy_1;
    let _e283 = flow_2;
    let _e285 = fall;
    let _e287 = foam_1;
    rill = dot(vec4<f32>(_e281.z, _e283.x, _e285.z, _e287.x), vec4<f32>(0.17f, 0.33f, 0.32f, 0.18f));
    let _e297 = vRidge_1;
    let _e299 = rill;
    let _e305 = fall;
    line_1 = ((_e297 + (0.38f * (_e299 - 0.5f))) + (0.07f * (_e305.y - 0.5f)));
    let _e314 = line_1;
    white = smoothstep(0.562f, 0.877f, _e314);
    let _e319 = rill;
    let _e321 = line_1;
    plume = smoothstep(0.42f, 0.745f, (_e319 + (0.15f * _e321)));
    let _e331 = deep;
    let _e336 = rill;
    let _e337 = rill;
    let _e339 = line_1;
    face_1 = mix(_e331, vec3<f32>(0.018f, 0.117f, 0.145f), vec3(((_e336 * _e337) + (_e339 * 0.11f))));
    let _e346 = face_1;
    let _e351 = plume;
    let _e353 = plume;
    let _e355 = line_1;
    face_1 = (_e346 + (((vec3<f32>(0.056f, 0.137f, 0.15f) * _e351) * _e353) * _e355));
    let _e358 = face_1;
    let _e365 = foam_1;
    let _e370 = white;
    let _e373 = plume;
    face_1 = mix(_e358, (vec3<f32>(0.49f, 0.763f, 0.866f) * (0.58f + (0.92f * _e365.z))), vec3((_e370 * (0.66f + (0.34f * _e373)))));
    let _e379 = face_1;
    let _e382 = day_1;
    let _e385 = (_e379 * (0.08f + (0.92f * _e382)));
    let _e386 = mask;
    return vec4<f32>(_e385.x, _e385.y, _e385.z, _e386);
}

fn openWaterColor(p_20: vec2<f32>, silt_4: f32, grit_4: f32) -> vec3<f32> {
    var p_21: vec2<f32>;
    var silt_5: f32;
    var grit_5: f32;
    var chop_2: f32;
    var water: vec3<f32>;

    p_21 = p_20;
    silt_5 = silt_4;
    grit_5 = grit_4;
    let _e144 = p_21;
    let _e147 = tClock;
    let _e153 = silt_5;
    let _e156 = sand((((_e144 * 0.6f) + vec2<f32>((_e147 * 0.62f), 0f)) + vec2(_e153)));
    chop_2 = _e156;
    let _e166 = chop_2;
    water = mix(vec3<f32>(0.001f, 0.018f, 0.036f), vec3<f32>(0.009f, 0.082f, 0.14f), vec3(_e166));
    let _e170 = water;
    let _e177 = chop_2;
    let _e178 = grit_5;
    return (_e170 + (vec3<f32>(0.014f, 0.049f, 0.043f) * smoothstep(0.61f, 0.79f, (_e177 + (_e178 * 0.117f)))));
}

fn mixGround() -> vec3<f32> {
    var p_22: vec2<f32>;
    var local_5: vec2<f32>;
    var broad_1: vec2<f32>;
    var hill_4: f32;
    var crest_2: f32;
    var silt_6: f32;
    var grit_6: f32;
    var dust: f32;
    var valley_2: f32;
    var crag: f32;
    var col_1: vec3<f32>;
    var chop_3: f32;
    var surf: vec3<f32>;
    var lava: f32;
    var sulfur: vec3<f32>;
    var rock_1: f32;
    var basalt_1: vec3<f32>;
    var molten_1: f32;
    var line_2: f32;
    var stress: f32;
    var chop_4: f32;
    var foam_2: f32;
    var depth: f32;
    var terrace: f32;
    var grainBed: f32;
    var sandflat_1: f32;
    var ripple_2: f32;
    var snow_1: f32;
    var road: vec2<f32>;
    var radius_3: f32;
    var lane: f32;
    var bond: vec2<f32>;
    var seam_1: f32;
    var slab: vec3<f32>;
    var walkway: f32;
    var promenade: f32;
    var blocks: vec2<f32>;
    var alley: f32;
    var surface: vec3<f32>;
    var distant: f32;
    var parcel: vec3<f32>;
    var marking: f32;
    var centre: f32;
    var gap: f32;
    var asphalt: vec3<f32>;
    var paint: vec3<f32>;
    var pad: f32;
    var lamp_1: vec2<f32>;
    var local_6: vec3<f32>;
    var local_7: vec3<f32>;
    var tones: vec3<f32>;
    var soil: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var overprint: f32;
    var soilGrain: f32;
    var local_11: f32;

    let _e138 = vTerrain_1;
    let _e140 = patchOffset;
    p_22 = (_e138.xz + _e140);
    let _e143 = planet;
    if (_e143 >= 11f) {
        let _e146 = p_22;
        local_5 = _e146;
    } else {
        let _e147 = anchor;
        let _e149 = p_22;
        local_5 = (_e147.xz + _e149);
    }
    let _e152 = local_5;
    broad_1 = _e152;
    let _e154 = broad_1;
    let _e157 = sand((_e154 * 0.013f));
    hill_4 = _e157;
    let _e159 = broad_1;
    let _e163 = hill_4;
    let _e167 = sand(((_e159 * 0.0019f) + vec2((2.7f * _e163))));
    crest_2 = _e167;
    let _e169 = p_22;
    let _e172 = hill_4;
    let _e177 = sand(((_e169 * 0.52f) + vec2((_e172 * 1.72f))));
    silt_6 = _e177;
    let _e179 = p_22;
    let _e182 = silt_6;
    let _e187 = sand(((_e179 * 7.8f) + vec2((_e182 * 0.67f))));
    grit_6 = _e187;
    let _e189 = p_22;
    let _e192 = grain((_e189 * 48f));
    dust = _e192;
    let _e196 = crest_2;
    let _e199 = hill_4;
    valley_2 = smoothstep(0.22f, 0.6f, ((_e196 * 0.7f) + (_e199 * 0.35f)));
    let _e206 = silt_6;
    crag = abs(((2f * _e206) - 1f));
    let _e213 = planet;
    if (_e213 >= 20f) {
        {
            let _e216 = p_22;
            let _e217 = hill_4;
            let _e218 = crest_2;
            let _e219 = silt_6;
            let _e220 = grit_6;
            let _e221 = valley_2;
            let _e222 = proceduralSoil(_e216, _e217, _e218, _e219, _e220, _e221);
            col_1 = _e222;
            let _e223 = planet;
            let _e226 = planet;
            if ((_e223 >= 28f) && (_e226 != 30f)) {
                {
                    let _e230 = p_22;
                    let _e233 = tClock;
                    let _e239 = silt_6;
                    let _e242 = sand((((_e230 * 0.43f) + vec2<f32>((_e233 * 0.62f), 0f)) + vec2(_e239)));
                    chop_3 = _e242;
                    let _e252 = chop_3;
                    surf = mix(vec3<f32>(0.001f, 0.017f, 0.041f), vec3<f32>(0.011f, 0.096f, 0.135f), vec3(_e252));
                    let _e256 = coast;
                    if _e256 {
                        let _e257 = surf;
                        let _e264 = chop_3;
                        let _e265 = grit_6;
                        surf = (_e257 + (vec3<f32>(0.014f, 0.049f, 0.043f) * smoothstep(0.61f, 0.79f, (_e264 + (_e265 * 0.117f)))));
                    } else {
                        let _e272 = surf;
                        let _e279 = chop_3;
                        let _e280 = grit_6;
                        surf = (_e272 + (vec3<f32>(0.35f, 0.47f, 0.51f) * smoothstep(0.72f, 0.89f, (_e279 + (_e280 * 0.12f)))));
                    }
                    let _e287 = col_1;
                    let _e288 = surf;
                    let _e289 = lakeCover();
                    col_1 = mix(_e287, _e288, vec3(_e289));
                }
            }
        }
    } else {
        let _e292 = planet;
        if (_e292 == 3f) {
            {
                let _e297 = silt_6;
                let _e300 = grit_6;
                lava = smoothstep(0.29f, 0.83f, ((_e297 * 0.72f) + (_e300 * 0.28f)));
                let _e314 = valley_2;
                sulfur = mix(vec3<f32>(0.185f, 0.044f, 0.017f), vec3<f32>(0.64f, 0.354f, 0.083f), vec3(_e314));
                let _e320 = crag;
                let _e321 = hill_4;
                let _e326 = grit_6;
                rock_1 = smoothstep(0.165f, 0.52f, ((_e320 + (_e321 * 0.33f)) + (max(0f, (_e326 - 0.46f)) * 1.25f)));
                let _e343 = crest_2;
                basalt_1 = mix(vec3<f32>(0.038f, 0.024f, 0.021f), vec3<f32>(0.214f, 0.113f, 0.053f), vec3(_e343));
                let _e347 = sulfur;
                let _e348 = basalt_1;
                let _e349 = rock_1;
                col_1 = mix(_e347, _e348, vec3((_e349 * 0.85f)));
                let _e354 = col_1;
                let _e362 = crest_2;
                let _e363 = crag;
                col_1 = mix(_e354, vec3<f32>(0.59f, 0.427f, 0.18f), vec3((0.6f * smoothstep(0.47f, 0.8f, (_e362 + (_e363 * 0.3f))))));
                let _e373 = hill_4;
                let _e385 = silt_6;
                let _e390 = p_22;
                let _e397 = p_22;
                molten_1 = (((pow(max(0f, (1f - (abs((_e373 - 0.486f)) * 43f))), 3f) * smoothstep(0.41f, 0.69f, _e385)) * smoothstep(98f, 231f, length(_e390))) * (1f - smoothstep(440f, 900f, length(_e397))));
                let _e403 = col_1;
                let _e408 = molten_1;
                col_1 = (_e403 + (vec3<f32>(0.62f, 0.095f, 0.01f) * _e408));
            }
        } else {
            let _e411 = planet;
            if (_e411 == 4f) {
                {
                    let _e414 = p_22;
                    let _e419 = silt_6;
                    let _e424 = sand(((_e414 * vec2<f32>(0.007f, 0.03f)) + vec2((_e419 * 0.31f))));
                    line_2 = abs((_e424 - 0.52f));
                    let _e429 = p_22;
                    let _e435 = hill_4;
                    let _e439 = sand(((_e429 * vec2<f32>(0.076f, 0.29f)) + vec2((1.2f * _e435))));
                    stress = abs((_e439 - 0.513f));
                    let _e452 = valley_2;
                    col_1 = mix(vec3<f32>(0.43f, 0.58f, 0.73f), vec3<f32>(0.84f, 0.923f, 0.986f), vec3(_e452));
                    let _e459 = col_1;
                    let _e462 = line_2;
                    col_1 = mix(vec3<f32>(0.38f, 0.172f, 0.074f), _e459, vec3(smoothstep(0.002f, 0.047f, _e462)));
                    let _e466 = col_1;
                    let _e475 = stress;
                    col_1 = (_e466 * mix(vec3<f32>(0.38f, 0.62f, 0.77f), vec3(1f), vec3(smoothstep(0f, 0.027f, _e475))));
                }
            } else {
                let _e480 = planet;
                if (_e480 == 11f) {
                    {
                        let _e483 = p_22;
                        let _e492 = tClock;
                        let _e495 = silt_6;
                        let _e500 = sand((((_e483 * vec2<f32>(0.43f, 0.88f)) + (vec2<f32>(0.34f, -0.19f) * _e492)) + vec2((_e495 * 0.35f))));
                        chop_4 = _e500;
                        let _e504 = chop_4;
                        let _e505 = grit_6;
                        let _e510 = vRidge_1;
                        foam_2 = smoothstep(0.768f, 0.944f, ((_e504 + (_e505 * 0.11f)) + (0.068f * _e510)));
                        let _e523 = chop_4;
                        col_1 = mix(vec3<f32>(0.001f, 0.014f, 0.026f), vec3<f32>(0.008f, 0.066f, 0.094f), vec3(_e523));
                        let _e526 = col_1;
                        let _e531 = foam_2;
                        col_1 = (_e526 + (vec3<f32>(0.114f, 0.23f, 0.277f) * _e531));
                        let _e534 = col_1;
                        let _e540 = vRidge_1;
                        col_1 = mix(_e534, vec3<f32>(0.012f, 0.141f, 0.174f), vec3((0.85f * _e540)));
                    }
                } else {
                    let _e544 = planet;
                    if (_e544 == 13f) {
                        {
                            let _e547 = vTerrain_1;
                            let _e550 = hill_4;
                            let _e554 = silt_6;
                            let _e558 = crest_2;
                            depth = (((_e547.y + (0.87f * _e550)) + (0.86f * _e554)) + (5.9f * _e558));
                            let _e563 = depth;
                            let _e566 = depth;
                            let _e577 = depth;
                            let _e584 = depth;
                            let _e586 = grit_6;
                            terrace = (((sin(((0.71f * _e563) + (sin((0.088f * _e566)) * 2.1f))) * 0.39f) + (0.22f * sin((0.106f * _e577)))) + (0.22f * sin(((1.7f * _e584) + _e586))));
                            let _e595 = terrace;
                            let _e598 = hill_4;
                            grainBed = smoothstep(-0.4f, 0.51f, (((_e595 * 0.66f) + _e598) - 0.52f));
                            let _e607 = vTerrain_1;
                            sandflat_1 = (1f - smoothstep(220f, 920f, _e607.y));
                            let _e612 = p_22;
                            let _e613 = hill_4;
                            let _e614 = silt_6;
                            let _e615 = grit_6;
                            let _e616 = duneRelief(_e612, _e613, _e614, _e615);
                            let _e617 = sandflat_1;
                            ripple_2 = (_e616 * _e617);
                            let _e628 = grainBed;
                            col_1 = mix(vec3<f32>(0.137f, 0.032f, 0.014f), vec3<f32>(0.572f, 0.222f, 0.063f), vec3(_e628));
                            let _e631 = col_1;
                            let _e636 = sandflat_1;
                            let _e639 = crest_2;
                            col_1 = mix(_e631, vec3<f32>(0.625f, 0.35f, 0.157f), vec3((_e636 * (0.36f + (0.45f * _e639)))));
                            let _e645 = col_1;
                            let _e648 = ripple_2;
                            let _e652 = grit_6;
                            col_1 = (_e645 * ((0.88f + (0.14f * _e648)) + (0.22f * _e652)));
                        }
                    } else {
                        let _e656 = planet;
                        if (_e656 < 0f) {
                            {
                                let _e667 = valley_2;
                                col_1 = mix(vec3<f32>(0.073f, 0.051f, 0.056f), vec3<f32>(0.38f, 0.185f, 0.094f), vec3(_e667));
                                let _e670 = col_1;
                                let _e677 = crest_2;
                                col_1 = mix(_e670, vec3<f32>(0.41f, 0.364f, 0.327f), vec3(smoothstep(0.54f, 0.71f, _e677)));
                            }
                        } else {
                            let _e681 = planet;
                            if (_e681 == 0f) {
                                {
                                    let _e692 = hill_4;
                                    col_1 = mix(vec3<f32>(0.076f, 0.124f, 0.045f), vec3<f32>(0.252f, 0.218f, 0.088f), vec3(_e692));
                                    let _e695 = col_1;
                                    let _e702 = crest_2;
                                    let _e703 = crag;
                                    col_1 = mix(_e695, vec3<f32>(0.035f, 0.076f, 0.027f), vec3(smoothstep(0.35f, 0.52f, (_e702 + (_e703 * 0.22f)))));
                                    let _e710 = grTerrain;
                                    if (_e710 == 1f) {
                                        {
                                            let _e715 = hill_4;
                                            let _e718 = crest_2;
                                            let _e723 = grit_6;
                                            let _e727 = crag;
                                            snow_1 = smoothstep(0.21f, 0.56f, ((((_e715 * 0.59f) + (_e718 * 0.33f)) + (0.26f * _e723)) - (0.38f * _e727)));
                                            let _e740 = snow_1;
                                            col_1 = mix(vec3<f32>(0.164f, 0.159f, 0.147f), vec3<f32>(0.724f, 0.836f, 0.944f), vec3(_e740));
                                        }
                                    } else {
                                        let _e743 = grTerrain;
                                        if (_e743 == 2f) {
                                            {
                                                let _e755 = crest_2;
                                                let _e758 = hill_4;
                                                let _e762 = grit_6;
                                                col_1 = mix(vec3<f32>(0.019f, 0.016f, 0.018f), vec3<f32>(0.194f, 0.116f, 0.073f), vec3((((0.37f * _e755) + (0.41f * _e758)) + (0.22f * _e762))));
                                                let _e767 = col_1;
                                                let _e770 = silt_6;
                                                let _e774 = crag;
                                                col_1 = (_e767 * ((0.76f + (0.41f * _e770)) + (0.27f * _e774)));
                                            }
                                        } else {
                                            let _e778 = grTerrain;
                                            if (_e778 == 3f) {
                                                {
                                                    let _e781 = p_22;
                                                    road = abs(_e781);
                                                    let _e784 = p_22;
                                                    radius_3 = length(_e784);
                                                    let _e787 = road;
                                                    let _e789 = road;
                                                    lane = min(_e787.x, _e789.y);
                                                    let _e793 = p_22;
                                                    bond = abs((fract((_e793 * 0.59f)) - vec2(0.5f)));
                                                    let _e804 = bond;
                                                    let _e806 = bond;
                                                    seam_1 = smoothstep(0.481f, 0.499f, max(_e804.x, _e806.y));
                                                    let _e816 = seam_1;
                                                    slab = (vec3<f32>(0.21f, 0.225f, 0.231f) * (1f - (_e816 * 0.52f)));
                                                    let _e822 = road;
                                                    let _e829 = road;
                                                    walkway = min((abs((_e822.x - 17.8f)) - 4.5f), (abs((_e829.y - 12.4f)) - 3f));
                                                    let _e838 = walkway;
                                                    let _e839 = radius_3;
                                                    promenade = min(_e838, (abs((_e839 - 22f)) - 4f));
                                                    let _e847 = col_1;
                                                    let _e848 = slab;
                                                    let _e853 = promenade;
                                                    col_1 = mix(_e847, _e848, vec3((1f - smoothstep(-0.1f, 0.09f, _e853))));
                                                    let _e858 = road;
                                                    if (_e858.x > 83f) {
                                                        {
                                                            let _e862 = p_22;
                                                            let _e865 = vec2<f32>(51f, 48f);
                                                            blocks = abs(((_e862 - (floor((_e862 / _e865)) * _e865)) - vec2<f32>(25.5f, 24f)));
                                                            let _e876 = blocks;
                                                            let _e878 = blocks;
                                                            alley = min(_e876.x, _e878.y);
                                                            let _e886 = slab;
                                                            let _e891 = alley;
                                                            surface = mix(vec3<f32>(0.029f, 0.031f, 0.038f), (_e886 * 0.74f), vec3(smoothstep(4.5f, 4.7f, _e891)));
                                                            let _e896 = surface;
                                                            let _e904 = alley;
                                                            surface = (_e896 + (vec3<f32>(0.512f, 0.439f, 0.238f) * (1f - smoothstep(0.082f, 0.124f, _e904))));
                                                            let _e911 = radius_3;
                                                            distant = smoothstep(160f, 480f, _e911);
                                                            let _e920 = hill_4;
                                                            let _e924 = grit_6;
                                                            parcel = (vec3<f32>(0.058f, 0.071f, 0.089f) * ((0.35f + (1.09f * _e920)) + (0.42f * _e924)));
                                                            let _e929 = col_1;
                                                            let _e930 = surface;
                                                            let _e934 = alley;
                                                            col_1 = mix(_e929, _e930, vec3((1f - smoothstep(8f, 10f, _e934))));
                                                            let _e939 = col_1;
                                                            let _e940 = parcel;
                                                            let _e941 = distant;
                                                            col_1 = mix(_e939, _e940, vec3(_e941));
                                                        }
                                                    }
                                                    let _e944 = lane;
                                                    let _e947 = radius_3;
                                                    if ((_e944 < 11.3f) || (_e947 < 18.3f)) {
                                                        {
                                                            let _e954 = lane;
                                                            let _e958 = lane;
                                                            marking = (1f - smoothstep(0.076f, 0.124f, min(abs((_e954 - 10.67f)), abs((_e958 - 5.22f)))));
                                                            let _e969 = lane;
                                                            centre = (1f - smoothstep(0.051f, 0.138f, abs((_e969 - 0.14f))));
                                                            let _e978 = radius_3;
                                                            gap = smoothstep(18f, 19f, _e978);
                                                            let _e987 = grit_6;
                                                            asphalt = (vec3<f32>(0.038f, 0.041f, 0.046f) * (0.84f + (0.37f * _e987)));
                                                            let _e996 = marking;
                                                            let _e1002 = centre;
                                                            paint = ((vec3<f32>(0.84f, 0.89f, 0.93f) * _e996) + (vec3<f32>(0.768f, 0.443f, 0.082f) * _e1002));
                                                            let _e1006 = asphalt;
                                                            let _e1007 = paint;
                                                            let _e1008 = gap;
                                                            col_1 = (_e1006 + (_e1007 * _e1008));
                                                        }
                                                    }
                                                    let _e1014 = radius_3;
                                                    pad = (1f - smoothstep(0.117f, 0.16f, abs((_e1014 - 15.56f))));
                                                    let _e1021 = col_1;
                                                    let _e1026 = pad;
                                                    col_1 = (_e1021 + (vec3<f32>(0.92f, 0.56f, 0.154f) * _e1026));
                                                    let _e1029 = road;
                                                    let _e1033 = p_22;
                                                    let _e1036 = (_e1033.y + 14.5f);
                                                    lamp_1 = vec2<f32>((_e1029.x - 14.77f), ((_e1036 - (floor((_e1036 / 21f)) * 21f)) - 10.5f));
                                                    let _e1046 = col_1;
                                                    let _e1051 = lamp_1;
                                                    let _e1052 = lamp_1;
                                                    let _e1063 = p_22;
                                                    let _e1072 = p_22;
                                                    col_1 = (_e1046 + (((vec3<f32>(0.972f, 0.635f, 0.252f) * exp((-(dot(_e1051, _e1052)) * 0.064f))) * smoothstep(-224f, -216f, _e1063.y)) * (1f - smoothstep(-24f, -16f, _e1072.y))));
                                                }
                                            }
                                        }
                                    }
                                    let _e1078 = sea;
                                    if (_e1078 > 0.5f) {
                                        let _e1081 = p_22;
                                        let _e1082 = silt_6;
                                        let _e1083 = grit_6;
                                        let _e1084 = openWaterColor(_e1081, _e1082, _e1083);
                                        col_1 = _e1084;
                                    }
                                }
                            } else {
                                {
                                    let _e1085 = planet;
                                    if (_e1085 == 1f) {
                                        local_7 = vec3<f32>(0.175f, 0.166f, 0.163f);
                                    } else {
                                        let _e1092 = planet;
                                        if (_e1092 == 5f) {
                                            local_6 = vec3<f32>(0.4f, 0.36f, 0.33f);
                                        } else {
                                            local_6 = vec3<f32>(0.19f, 0.178f, 0.166f);
                                        }
                                        let _e1104 = local_6;
                                        local_7 = _e1104;
                                    }
                                    let _e1106 = local_7;
                                    tones = _e1106;
                                    let _e1108 = tones;
                                    let _e1111 = crest_2;
                                    let _e1115 = valley_2;
                                    col_1 = (_e1108 * ((0.32f + (0.79f * _e1111)) + (0.33f * _e1115)));
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e1119 = col_1;
    let _e1122 = silt_6;
    let _e1126 = grit_6;
    let _e1130 = dust;
    col_1 = (_e1119 * (((0.55f + (0.43f * _e1122)) + (0.24f * _e1126)) + (0.29f * _e1130)));
    let _e1134 = col_1;
    let _e1139 = hill_4;
    let _e1142 = grit_6;
    col_1 = (_e1134 * mix(0.48f, 1.05f, smoothstep(0.04f, 0.77f, ((_e1139 * 0.38f) + (_e1142 * 0.62f)))));
    let _e1149 = sea;
    if (_e1149 < 0.5f) {
        {
            let _e1152 = p_22;
            let _e1153 = grains(_e1152);
            soil = clamp((_e1153.z * 2.9f), 0.18f, 1.58f);
            let _e1161 = grKind;
            if (_e1161 > 0f) {
                local_10 = 0.56f;
            } else {
                let _e1165 = planet;
                if (_e1165 >= 20f) {
                    local_9 = 0.49f;
                } else {
                    let _e1169 = planet;
                    if (_e1169 == 13f) {
                        local_8 = 0.46f;
                    } else {
                        local_8 = 0.31f;
                    }
                    let _e1175 = local_8;
                    local_9 = _e1175;
                }
                let _e1177 = local_9;
                local_10 = _e1177;
            }
            let _e1179 = local_10;
            overprint = _e1179;
            let _e1181 = soil;
            let _e1182 = soil;
            let _e1185 = overprint;
            let _e1188 = grWeather;
            soilGrain = (mix((_e1181 * _e1182), 1f, _e1185) * (1f - (_e1188.x * 0.32f)));
            let _e1195 = col_1;
            let _e1196 = coast;
            if _e1196 {
                let _e1197 = soilGrain;
                let _e1199 = lakeCover();
                local_11 = mix(_e1197, 1f, _e1199);
            } else {
                let _e1201 = soilGrain;
                local_11 = _e1201;
            }
            let _e1203 = local_11;
            col_1 = (_e1195 * _e1203);
        }
    }
    let _e1205 = col_1;
    return _e1205;
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e142 = vector_1;
    let _e148 = matrix_1;
    return normalize((vec4<f32>(_e142.x, _e142.y, _e142.z, 0f) * _e148).xyz);
}

fn terrainShadow(p_23: vec3<f32>, n_1: vec3<f32>) -> f32 {
    var p_24: vec3<f32>;
    var n_2: vec3<f32>;
    var projected: vec4<f32>;
    var q_6: vec3<f32>;
    var uv: vec2<f32>;
    var reference: f32;
    var size: vec2<i32>;
    var maximum: vec2<i32>;
    var centre_1: vec2<f32>;
    var zoom: f32;
    var shadow: f32 = 0f;
    var y: i32 = -1i;
    var x_2: i32;
    var tap: vec2<i32>;
    var stored: f32;

    p_24 = p_23;
    n_2 = n_1;
    let _e142 = terrainShadowParams;
    let _e146 = terrainProperties;
    if ((_e142.w < 0.5f) || (_e146.w < 0.5f)) {
        return 1f;
    }
    let _e152 = terrainShadowMatrix;
    let _e153 = p_24;
    let _e154 = n_2;
    let _e155 = terrainShadowParams;
    let _e158 = (_e153 + (_e154 * _e155.y));
    projected = (_e152 * vec4<f32>(_e158.x, _e158.y, _e158.z, 1f));
    let _e166 = projected;
    let _e168 = projected;
    q_6 = (_e166.xyz / vec3(_e168.w));
    let _e179 = q_6;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e179.xy));
    let _e184 = projected;
    let _e188 = q_6;
    let _e193 = q_6;
    let _e198 = uv;
    let _e204 = uv;
    if (((((_e184.w <= 0f) || (_e188.z <= 0f)) || (_e193.z >= 1f)) || any((_e198 < vec2(0f)))) || any((_e204 > vec2(1f)))) {
        return 1f;
    }
    let _e211 = q_6;
    let _e213 = terrainShadowParams;
    reference = (_e211.z + _e213.x);
    let _e218 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e218);
    let _e221 = size;
    maximum = (_e221 - vec2(1i));
    let _e226 = uv;
    let _e227 = size;
    centre_1 = (_e226 * vec2<f32>(_e227));
    let _e232 = terrainShadowParams;
    zoom = max(0.58f, _e232.z);
    loop {
        let _e241 = y;
        if !((_e241 <= 1i)) {
            break;
        }
        x_2 = -1i;
        loop {
            let _e251 = x_2;
            if !((_e251 <= 1i)) {
                break;
            }
            {
                let _e258 = centre_1;
                let _e259 = zoom;
                let _e260 = x_2;
                let _e261 = y;
                let _e270 = maximum;
                tap = clamp(vec2<i32>((_e258 + (_e259 * vec2<f32>(f32(_e260), f32(_e261))))), vec2(0i), _e270);
                let _e273 = tap;
                let _e275 = terrainDepthLoad( _e273, 0i);
                stored = _e275.x;
                let _e278 = shadow;
                let _e279 = reference;
                let _e280 = stored;
                shadow = (_e278 + step(_e279, _e280));
            }
            continuing {
                let _e255 = x_2;
                x_2 = (_e255 + 1i);
            }
        }
        continuing {
            let _e245 = y;
            y = (_e245 + 1i);
        }
    }
    let _e283 = shadow;
    return (_e283 / 9f);
}

fn surfaceBRDF(n_3: vec3<f32>, v: vec3<f32>, l: vec3<f32>, color: vec3<f32>, rough_5: f32, metal: f32) -> vec3<f32> {
    var n_4: vec3<f32>;
    var v_1: vec3<f32>;
    var l_1: vec3<f32>;
    var color_1: vec3<f32>;
    var rough_6: f32;
    var metal_1: f32;
    var nl: f32;
    var nv: f32;
    var h_2: vec3<f32>;
    var nh: f32;
    var vh: f32;
    var alpha: f32;
    var a2_: f32;
    var d: f32;
    var D: f32;
    var G: f32;
    var f0_: vec3<f32>;
    var F: vec3<f32>;

    n_4 = n_3;
    v_1 = v;
    l_1 = l;
    color_1 = color;
    rough_6 = rough_5;
    metal_1 = metal;
    let _e151 = n_4;
    let _e152 = l_1;
    nl = max(0f, dot(_e151, _e152));
    let _e157 = n_4;
    let _e158 = v_1;
    nv = max(0.0001f, dot(_e157, _e158));
    let _e162 = l_1;
    let _e163 = v_1;
    h_2 = normalize((_e162 + _e163));
    let _e168 = n_4;
    let _e169 = h_2;
    nh = max(0f, dot(_e168, _e169));
    let _e173 = v_1;
    let _e174 = h_2;
    vh = clamp(dot(_e173, _e174), 0f, 1f);
    let _e180 = rough_6;
    let _e181 = rough_6;
    alpha = (_e180 * _e181);
    let _e184 = alpha;
    let _e185 = alpha;
    a2_ = (_e184 * _e185);
    let _e188 = nh;
    let _e189 = nh;
    let _e191 = a2_;
    d = (((_e188 * _e189) * (_e191 - 1f)) + 1f);
    let _e198 = a2_;
    let _e201 = d;
    let _e203 = d;
    D = (_e198 / max(0.0000001f, ((3.1415927f * _e201) * _e203)));
    let _e210 = nl;
    let _e211 = nv;
    let _e212 = nv;
    let _e215 = a2_;
    let _e218 = a2_;
    let _e222 = nv;
    let _e223 = nl;
    let _e224 = nl;
    let _e227 = a2_;
    let _e230 = a2_;
    G = (0.5f / max(0.000001f, ((_e210 * sqrt((((_e211 * _e212) * (1f - _e215)) + _e218))) + (_e222 * sqrt((((_e223 * _e224) * (1f - _e227)) + _e230))))));
    let _e240 = color_1;
    let _e241 = metal_1;
    f0_ = mix(vec3(0.04f), _e240, vec3(_e241));
    let _e245 = f0_;
    let _e247 = f0_;
    let _e251 = vh;
    F = (_e245 + ((vec3(1f) - _e247) * pow((1f - _e251), 5f)));
    let _e258 = nl;
    let _e259 = D;
    let _e260 = G;
    let _e262 = F;
    let _e264 = color_1;
    let _e266 = metal_1;
    return (_e258 * (((_e259 * _e260) * _e262) + (_e264 * ((1f - _e266) * 0.3183099f))));
}

fn terrainLighting(world: vec3<f32>, N: vec3<f32>, V: vec3<f32>, color_2: vec3<f32>, rough_7: f32, metal_2: f32) -> vec3<f32> {
    var world_1: vec3<f32>;
    var N_1: vec3<f32>;
    var V_1: vec3<f32>;
    var color_3: vec3<f32>;
    var rough_8: f32;
    var metal_3: f32;
    var indirect: vec3<f32>;
    var i: i32 = 0i;
    var offset: i32;
    var up: f32;
    var light: vec3<f32>;
    var i_1: i32 = 0i;
    var offset_1: i32;
    var source: vec4<f32>;
    var local_12: f32;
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
    var q_7: f32;
    var decline: f32;
    var a_3: f32;

    world_1 = world;
    N_1 = N;
    V_1 = V;
    color_3 = color_2;
    rough_8 = rough_7;
    metal_3 = metal_2;
    let _e150 = terrainAmbient;
    indirect = _e150.xyz;
    loop {
        let _e155 = i;
        let _e156 = terrainLightCounts;
        if !((_e155 < i32(_e156.y))) {
            break;
        }
        {
            let _e164 = i;
            offset = (_e164 * 3i);
            let _e170 = N_1;
            let _e171 = offset;
            let _e173 = terrainHemisphere[_e171];
            up = (0.5f + (0.5f * dot(_e170, _e173.xyz)));
            let _e179 = indirect;
            let _e180 = offset;
            let _e184 = terrainHemisphere[(_e180 + 2i)];
            let _e186 = offset;
            let _e190 = terrainHemisphere[(_e186 + 1i)];
            let _e192 = up;
            indirect = (_e179 + mix(_e184.xyz, _e190.xyz, vec3(_e192)));
        }
        continuing {
            let _e161 = i;
            i = (_e161 + 1i);
        }
    }
    let _e196 = indirect;
    let _e197 = color_3;
    let _e200 = metal_3;
    light = ((_e196 * _e197) * ((1f - _e200) * 0.3183099f));
    loop {
        let _e208 = i_1;
        let _e209 = terrainLightCounts;
        if !((_e208 < i32(_e209.x))) {
            break;
        }
        {
            let _e217 = i_1;
            offset_1 = (_e217 * 2i);
            let _e221 = offset_1;
            let _e223 = terrainDirections[_e221];
            source = _e223;
            let _e225 = source;
            if (_e225.w > 0.5f) {
                let _e229 = world_1;
                let _e230 = N_1;
                let _e231 = terrainShadow(_e229, _e230);
                local_12 = _e231;
            } else {
                local_12 = 1f;
            }
            let _e234 = local_12;
            exposure = _e234;
            let _e236 = light;
            let _e237 = N_1;
            let _e238 = V_1;
            let _e239 = source;
            let _e241 = color_3;
            let _e242 = rough_8;
            let _e243 = metal_3;
            let _e244 = surfaceBRDF(_e237, _e238, _e239.xyz, _e241, _e242, _e243);
            let _e245 = offset_1;
            let _e249 = terrainDirections[(_e245 + 1i)];
            let _e252 = exposure;
            light = (_e236 + ((_e244 * _e249.xyz) * _e252));
        }
        continuing {
            let _e214 = i_1;
            i_1 = (_e214 + 1i);
        }
    }
    loop {
        let _e257 = i_2;
        let _e258 = terrainLightCounts;
        if !((_e257 < i32(_e258.z))) {
            break;
        }
        {
            let _e266 = i_2;
            offset_2 = (_e266 * 4i);
            let _e270 = offset_2;
            let _e272 = terrainLamps[_e270];
            source_1 = _e272;
            let _e274 = offset_2;
            let _e278 = terrainLamps[(_e274 + 1i)];
            emission = _e278;
            let _e280 = offset_2;
            let _e284 = terrainLamps[(_e280 + 2i)];
            axis = _e284;
            let _e286 = source_1;
            let _e288 = world_1;
            ray = (_e286.xyz - _e288);
            let _e292 = ray;
            distance_ = max(0.00001f, length(_e292));
            let _e296 = ray;
            let _e297 = distance_;
            L = (_e296 / vec3(_e297));
            let _e303 = distance_;
            let _e304 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e303, _e304.w)));
            let _e310 = source_1;
            if (_e310.w > 0f) {
                {
                    let _e314 = distance_;
                    let _e315 = source_1;
                    q_7 = (_e314 / _e315.w);
                    let _e321 = q_7;
                    let _e322 = q_7;
                    let _e324 = q_7;
                    let _e326 = q_7;
                    decline = max(0f, (1f - (((_e321 * _e322) * _e324) * _e326)));
                    let _e331 = exposure_1;
                    let _e332 = decline;
                    let _e333 = decline;
                    exposure_1 = (_e331 * (_e332 * _e333));
                }
            }
            let _e336 = axis;
            if (_e336.w >= -1f) {
                {
                    let _e341 = L;
                    let _e342 = axis;
                    let _e345 = axis;
                    let _e349 = offset_2;
                    let _e353 = terrainLamps[(_e349 + 3i)];
                    let _e355 = axis;
                    a_3 = clamp(((dot(_e341, _e342.xyz) - _e345.w) / max(0.00001f, (_e353.x - _e355.w))), 0f, 1f);
                    let _e364 = exposure_1;
                    let _e365 = a_3;
                    let _e366 = a_3;
                    let _e370 = a_3;
                    exposure_1 = (_e364 * ((_e365 * _e366) * (3f - (2f * _e370))));
                }
            }
            let _e375 = light;
            let _e376 = N_1;
            let _e377 = V_1;
            let _e378 = L;
            let _e379 = color_3;
            let _e380 = rough_8;
            let _e381 = metal_3;
            let _e382 = surfaceBRDF(_e376, _e377, _e378, _e379, _e380, _e381);
            let _e383 = emission;
            let _e386 = exposure_1;
            light = (_e375 + ((_e382 * _e383.xyz) * _e386));
        }
        continuing {
            let _e263 = i_2;
            i_2 = (_e263 + 1i);
        }
    }
    let _e389 = light;
    return _e389;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var roughnessFactor: f32;
    var normal: vec3<f32>;
    var px: vec2<f32>;
    var dst: f32;
    var k: f32;
    var rough_9: f32;
    var speck_4: f32;
    var waves_4: f32;
    var local_13: f32;
    var seaCover: f32;
    var local_14: vec2<f32>;
    var micron: vec2<f32>;
    var local_15: f32;
    var local_16: f32;
    var local_17: f32;
    var depth_1: f32;
    var local_18: f32;
    var liquid: f32;
    var ripple_3: vec2<f32>;
    var local_19: vec2<f32>;
    var rings: vec2<f32>;
    var local_20: f32;
    var contactFoam: f32 = 0f;
    var lateral: vec3<f32>;
    var radius_4: f32;
    var rings_1: vec2<f32>;
    var radial: vec3<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;
    var dist_9: f32;
    var local_21: f32;
    var scale_2: f32;
    var local_22: vec3<f32>;
    var haze: vec3<f32>;
    var sunH: f32;
    var day_2: f32;
    var towards: f32;
    var N_2: vec3<f32>;
    var V_2: vec3<f32>;
    var R: vec3<f32>;
    var f: f32;
    var sky: vec3<f32>;
    var local_23: vec3<f32>;
    var range: f32;
    var wake: f32;
    var local_24: vec3<f32>;
    var contact: f32;
    var lightHeight: f32;
    var day_3: f32;
    var dawn: f32;
    var towards_1: f32;
    var local_25: vec3<f32>;
    var tint_1: vec3<f32>;
    var local_26: f32;
    var beach: vec3<f32>;
    var N_3: vec3<f32>;
    var V_3: vec3<f32>;
    var R_1: vec3<f32>;
    var fresnel: f32;
    var dlight: f32;
    var zenith: f32;
    var sky_1: vec3<f32>;
    var glint_1: f32;
    var low: f32;
    var cloud: f32;
    var body: f32;
    var sunH_1: f32;
    var phase_1: f32;
    var disk: f32;
    var glare: f32;
    var white_1: f32;
    var s_1: f32;
    var bubbles_1: f32;
    var froth_1: f32;
    var spray: f32;
    var wall: vec4<f32>;
    var white_2: f32;
    var alongWater: vec3<f32>;
    var range_1: f32;
    var local_27: f32;
    var contact_1: f32;
    var local_28: f32;
    var wave_1: f32;
    var wake_1: f32;
    var local_29: f32;
    var local_30: f32;
    var depth_2: f32;
    var curtain: f32;
    var tint_2: vec3<f32>;
    var local_31: f32;
    var local_32: f32;
    var local_33: f32;
    var localFade: f32;
    var local_34: f32;
    var remote_1: f32;
    var mist: f32;

    let _e138 = terrainColor;
    let _e140 = surfaceColor_1;
    let _e141 = (_e138.xyz * _e140);
    let _e142 = terrainColor;
    diffuseColor = vec4<f32>(_e141.x, _e141.y, _e141.z, _e142.w);
    let _e149 = diffuseColor;
    let _e151 = mixGround();
    diffuseColor.x = _e151.x;
    diffuseColor.y = _e151.y;
    diffuseColor.z = _e151.z;
    let _e158 = terrainProperties;
    roughnessFactor = _e158.x;
    let _e161 = roughnessFactor;
    let _e164 = grWeather;
    roughnessFactor = (_e161 * (1f - (0.44f * _e164.x)));
    let _e169 = planet;
    let _e172 = planet;
    let _e175 = planet;
    if ((_e169 == 25f) || ((_e172 >= 28f) && (_e175 != 30f))) {
        let _e180 = roughnessFactor;
        let _e182 = lakeCover();
        roughnessFactor = mix(_e180, 0.15f, _e182);
    }
    let _e184 = vNormal_1;
    normal = normalize(_e184);
    let _e187 = vTerrain_1;
    let _e189 = patchOffset;
    px = (_e187.xz + _e189);
    let _e192 = vTerrainWorld_1;
    let _e193 = cameraPosition;
    dst = length((_e192 - _e193));
    let _e199 = dst;
    k = smoothstep(0.1f, 6f, _e199);
    let _e202 = px;
    let _e205 = k;
    let _e209 = px;
    let _e212 = sand((_e209 * 0.13f));
    let _e215 = sand(((_e202 * (1.9f - (0.04f * _e205))) + vec2(_e212)));
    rough_9 = _e215;
    let _e217 = px;
    let _e220 = grain((_e217 * 19f));
    speck_4 = _e220;
    let _e222 = px;
    let _e227 = tClock;
    let _e232 = rough_9;
    let _e237 = sand((((_e222 * vec2<f32>(0.26f, 0.64f)) + vec2((_e227 * 0.54f))) + vec2((_e232 * 0.25f))));
    waves_4 = _e237;
    let _e239 = coast;
    if _e239 {
        let _e240 = lakeCover();
        local_13 = _e240;
    } else {
        let _e242 = sea;
        local_13 = step(0.5f, _e242);
    }
    let _e245 = local_13;
    seaCover = _e245;
    let _e247 = sea;
    if (_e247 > 0.5f) {
        let _e250 = px;
        let _e251 = seaNormal(_e250);
        local_14 = _e251;
    } else {
        let _e252 = px;
        let _e253 = grains(_e252);
        local_14 = (_e253.xy - vec2(0.5f));
    }
    let _e259 = local_14;
    micron = _e259;
    let _e261 = sea;
    if (_e261 > 1.5f) {
        local_17 = 0.91f;
    } else {
        let _e265 = sea;
        if (_e265 > 0.5f) {
            let _e270 = grWeather;
            local_16 = (0.42f + (0.28f * _e270.y));
        } else {
            let _e274 = planet;
            if (_e274 == 13f) {
                local_15 = 1.18f;
            } else {
                local_15 = 1.75f;
            }
            let _e280 = local_15;
            local_16 = _e280;
        }
        let _e282 = local_16;
        local_17 = _e282;
    }
    let _e284 = local_17;
    depth_1 = _e284;
    let _e286 = planet;
    if (_e286 >= 20f) {
        {
            let _e289 = planet;
            let _e292 = planet;
            let _e296 = planet;
            let _e300 = planet;
            if ((((_e289 == 21f) || (_e292 == 26f)) || (_e296 == 27f)) || (_e300 == 29f)) {
                local_18 = 0.83f;
            } else {
                local_18 = 1.27f;
            }
            let _e307 = local_18;
            depth_1 = _e307;
            let _e308 = coast;
            if _e308 {
                {
                    let _e309 = seaCover;
                    if (_e309 > 0f) {
                        let _e312 = micron;
                        let _e313 = px;
                        let _e314 = seaNormal(_e313);
                        let _e315 = seaCover;
                        micron = mix(_e312, _e314, vec2(_e315));
                    }
                    let _e318 = depth_1;
                    let _e321 = grWeather;
                    let _e325 = seaCover;
                    depth_1 = mix(_e318, (0.42f + (0.28f * _e321.y)), _e325);
                }
            } else {
                let _e327 = planet;
                let _e330 = planet;
                let _e333 = planet;
                if ((_e327 == 25f) || ((_e330 >= 28f) && (_e333 != 30f))) {
                    {
                        let _e338 = lakeCover();
                        liquid = _e338;
                        let _e340 = px;
                        let _e345 = tClock;
                        let _e354 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e340 * vec2<f32>(0.48f, 1.52f)) + (_e345 * vec2<f32>(0.11f, 0.38f))) / vec2(256f)));
                        ripple_3 = (_e354.xy - vec2(0.5f));
                        let _e360 = micron;
                        let _e361 = planet;
                        if (_e361 == 25f) {
                            let _e364 = ripple_3;
                            local_19 = (_e364 * 0.073f);
                        } else {
                            let _e367 = px;
                            let _e368 = seaNormal(_e367);
                            local_19 = (_e368 * 0.49f);
                        }
                        let _e372 = local_19;
                        let _e373 = liquid;
                        micron = mix(_e360, _e372, vec2(_e373));
                    }
                }
            }
        }
    }
    let _e376 = grWeather;
    if (_e376.x > 0.01f) {
        {
            let _e380 = px;
            let _e381 = dst;
            let _e382 = rainRings(_e380, _e381);
            rings = _e382;
            let _e384 = micron;
            let _e385 = rings;
            let _e386 = seaCover;
            let _e389 = planet;
            let _e392 = lakeCover();
            if ((_e386 > 0.5f) || ((_e389 == 25f) && (_e392 > 0.5f))) {
                local_20 = 1f;
            } else {
                local_20 = 0.11f;
            }
            let _e400 = local_20;
            micron = (_e384 + (_e385 * _e400));
        }
    }
    let _e403 = normal;
    let _e404 = depth_1;
    let _e405 = micron;
    let _e407 = vEast_1;
    let _e409 = micron;
    let _e411 = vNorth_1;
    normal = normalize((_e403 + (_e404 * ((_e405.x * _e407) + (_e409.y * _e411)))));
    let _e419 = splashWave;
    let _e423 = vTerrainWorld_1;
    let _e424 = vTerrainWorld_1;
    if ((_e419.y > 0f) && (dot(_e423, _e424) < 1024f)) {
        {
            let _e429 = vTerrainWorld_1;
            let _e430 = direction;
            let _e431 = vTerrainWorld_1;
            let _e432 = direction;
            lateral = (_e429 - (_e430 * dot(_e431, _e432)));
            let _e437 = lateral;
            radius_4 = length(_e437);
            let _e440 = radius_4;
            let _e441 = rough_9;
            let _e442 = speck_4;
            let _e443 = waves_4;
            let _e444 = splashRings(_e440, _e441, _e442, _e443);
            rings_1 = _e444;
            let _e446 = viewMatrix;
            let _e456 = lateral;
            let _e459 = radius_4;
            radial = ((mat3x3<f32>(_e446[0].xyz, _e446[1].xyz, _e446[2].xyz) * _e456) / vec3(max(0.01f, _e459)));
            let _e464 = normal;
            let _e465 = radial;
            let _e466 = rings_1;
            normal = normalize((_e464 + (_e465 * _e466.x)));
            let _e471 = rings_1;
            contactFoam = _e471.y;
        }
    }
    let _e476 = normal;
    let _e477 = viewMatrix;
    let _e478 = inverseTransformDirection(_e476, _e477);
    lightingNormal = _e478;
    let _e480 = vViewPosition_1;
    let _e481 = viewMatrix;
    let _e482 = inverseTransformDirection(_e480, _e481);
    toEye = _e482;
    let _e484 = vNormal_1;
    let _e485 = dpdx(_e484);
    let _e487 = vNormal_1;
    let _e488 = pv_dFdy_2(_e487);
    dxy = max(abs(_e485), abs(_e488));
    let _e493 = roughnessFactor;
    let _e495 = dxy;
    let _e497 = dxy;
    let _e499 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e493) + max(_e495.x, max(_e497.y, _e499.z))), 0.0525f, 1f);
    let _e507 = totalEmissiveRadiance;
    let _e508 = surfaceWorld_1;
    let _e509 = lightingNormal;
    let _e510 = toEye;
    let _e511 = diffuseColor;
    let _e513 = roughnessFactor;
    let _e514 = terrainProperties;
    let _e516 = terrainLighting(_e508, _e509, _e510, _e511.xyz, _e513, _e514.y);
    outgoingLight = (_e507 + _e516);
    let _e519 = vTerrainWorld_1;
    let _e520 = cameraPosition;
    dist_9 = length((_e519 - _e520));
    let _e524 = planet;
    if (_e524 == 0f) {
        let _e528 = dist_9;
        local_21 = (1f - exp((-(_e528) * 0.000059f)));
    } else {
        let _e535 = dist_9;
        local_21 = (1f - exp((-(_e535) * 0.000003f)));
    }
    let _e542 = local_21;
    scale_2 = _e542;
    let _e544 = planet;
    if (_e544 == 3f) {
        local_22 = vec3<f32>(0.28f, 0.158f, 0.085f);
    } else {
        local_22 = vec3<f32>(0.135f, 0.137f, 0.16f);
    }
    let _e556 = local_22;
    haze = _e556;
    let _e558 = planet;
    if (_e558 == 0f) {
        {
            let _e567 = grDay;
            let _e569 = grDay;
            haze = (vec3<f32>(0.266f, 0.393f, 0.591f) * (0.011f + ((0.989f * _e567) * _e569)));
            let _e573 = outgoingLight;
            let _e577 = grDay;
            let _e582 = dist_9;
            outgoingLight = (_e573 * (1f - ((0.69f * (1f - _e577)) * smoothstep(80f, 3150f, _e582))));
        }
    }
    let _e587 = planet;
    if (_e587 >= 20f) {
        {
            let _e590 = sunVec;
            let _e591 = direction;
            sunH = dot(_e590, _e591);
            let _e599 = sunH;
            day_2 = (0.055f + (0.945f * smoothstep(-0.215f, 0.26f, (_e599 + 0.085f))));
            let _e607 = vTerrainWorld_1;
            let _e608 = cameraPosition;
            let _e611 = sunVec;
            towards = max(0f, dot(normalize((_e607 - _e608)), _e611));
            let _e615 = hazeColor;
            let _e616 = day_2;
            let _e620 = towards;
            haze = ((_e615 * _e616) * (0.74f + (0.37f * pow(_e620, 4f))));
            let _e627 = dist_9;
            let _e629 = fogDensity;
            scale_2 = (1f - exp((-(_e627) * _e629)));
            let _e633 = planet;
            let _e636 = planet;
            if ((_e633 == 24f) || (_e636 == 25f)) {
                {
                    let _e640 = outgoingLight;
                    let _e641 = diffuseColor;
                    let _e643 = haze;
                    outgoingLight = (_e640 + ((_e641.xyz * _e643) * 0.21f));
                }
            }
            let _e648 = planet;
            let _e651 = coast;
            let _e653 = planet;
            let _e657 = planet;
            if ((_e648 == 25f) || ((!(_e651) && (_e653 >= 28f)) && (_e657 != 30f))) {
                {
                    let _e662 = normal;
                    let _e663 = viewMatrix;
                    let _e664 = inverseTransformDirection(_e662, _e663);
                    N_2 = _e664;
                    let _e666 = cameraPosition;
                    let _e667 = vTerrainWorld_1;
                    V_2 = normalize((_e666 - _e667));
                    let _e671 = V_2;
                    let _e673 = N_2;
                    R = reflect(-(_e671), _e673);
                    let _e679 = N_2;
                    let _e680 = V_2;
                    f = (0.038f + (0.962f * pow((1f - clamp(dot(_e679, _e680), 0f, 1f)), 5f)));
                    let _e691 = haze;
                    let _e693 = haze;
                    let _e696 = R;
                    let _e697 = direction;
                    sky = mix(_e691, (0.19f * _e693), vec3(pow(max(0f, dot(_e696, _e697)), 0.41f)));
                    let _e705 = sky;
                    let _e706 = planet;
                    if (_e706 == 25f) {
                        local_23 = vec3<f32>(0.69f, 0.42f, 0.13f);
                    } else {
                        local_23 = vec3<f32>(0.728f, 0.802f, 0.92f);
                    }
                    let _e718 = local_23;
                    let _e720 = R;
                    let _e721 = sunVec;
                    let _e727 = day_2;
                    sky = (_e705 + ((_e718 * pow(max(0f, dot(_e720, _e721)), 39f)) * _e727));
                    let _e730 = vTerrainWorld_1;
                    let _e731 = direction;
                    let _e732 = vTerrainWorld_1;
                    let _e733 = direction;
                    range = length((_e730 - (_e731 * dot(_e732, _e733))));
                    let _e739 = range;
                    let _e749 = range;
                    let _e753 = tClock;
                    let _e756 = waves_4;
                    wake = (exp((-(abs((_e739 - 6.94f))) * 0.31f)) * smoothstep(0.12f, 1f, sin((((_e749 * 4.2f) - (1.6f * _e753)) + (_e756 * 0.86f)))));
                    let _e764 = sky;
                    let _e765 = planet;
                    if (_e765 == 25f) {
                        local_24 = vec3<f32>(0.58f, 0.307f, 0.136f);
                    } else {
                        local_24 = vec3<f32>(0.75f, 0.843f, 0.98f);
                    }
                    let _e777 = local_24;
                    let _e778 = wake;
                    let _e780 = floating;
                    let _e782 = day_2;
                    sky = (_e764 + (((_e777 * _e778) * _e780) * _e782));
                    let _e785 = sky;
                    let _e790 = contactFoam;
                    let _e794 = day_2;
                    sky = (_e785 + ((vec3<f32>(0.82f, 0.77f, 0.59f) * _e790) * (0.4f + (0.6f * _e794))));
                    let _e799 = outgoingLight;
                    let _e800 = outgoingLight;
                    let _e803 = sky;
                    let _e804 = f;
                    let _e807 = lakeCover();
                    outgoingLight = mix(_e799, ((_e800 * 0.18f) + (_e803 * _e804)), vec3(_e807));
                }
            }
            let _e810 = vTerrainWorld_1;
            let _e811 = direction;
            let _e812 = vTerrainWorld_1;
            let _e813 = direction;
            contact = length((_e810 - (_e811 * dot(_e812, _e813))));
            let _e819 = outgoingLight;
            let _e825 = contact;
            let _e832 = vTerrainWorld_1;
            outgoingLight = (_e819 * (1f - ((0.41f * (1f - smoothstep(2f, 8f, _e825))) * (1f - smoothstep(10f, 17f, length(_e832))))));
            let _e839 = planet;
            if (_e839 == 30f) {
                let _e842 = outgoingLight;
                let _e847 = px;
                let _e848 = molten(_e847);
                outgoingLight = (_e842 + (vec3<f32>(3.21f, 0.34f, 0.031f) * _e848));
            }
        }
    } else {
        let _e851 = planet;
        if (_e851 >= 11f) {
            {
                let _e854 = sunVec;
                let _e855 = direction;
                lightHeight = dot(_e854, _e855);
                let _e863 = lightHeight;
                day_3 = (0.07f + (0.93f * smoothstep(-0.16f, 0.19f, (_e863 + 0.065f))));
                let _e870 = lightHeight;
                dawn = exp((-(abs((_e870 + 0.052f))) * 6f));
                let _e880 = vTerrainWorld_1;
                let _e881 = cameraPosition;
                let _e884 = sunVec;
                towards_1 = max(0f, dot(normalize((_e880 - _e881)), _e884));
                let _e888 = planet;
                if (_e888 == 11f) {
                    local_25 = vec3<f32>(0.164f, 0.35f, 0.47f);
                } else {
                    local_25 = vec3<f32>(0.61f, 0.306f, 0.147f);
                }
                let _e900 = local_25;
                tint_1 = _e900;
                let _e902 = tint_1;
                let _e903 = day_3;
                let _e909 = dawn;
                let _e912 = towards_1;
                haze = ((_e902 * _e903) + ((vec3<f32>(0.38f, 0.112f, 0.021f) * _e909) * (0.36f + (_e912 * 0.64f))));
                let _e919 = dist_9;
                let _e921 = planet;
                if (_e921 == 11f) {
                    local_26 = 0.00012f;
                } else {
                    local_26 = 0.000103f;
                }
                let _e927 = local_26;
                scale_2 = (1f - exp((-(_e919) * _e927)));
            }
        }
    }
    let _e931 = seaCover;
    if (_e931 > 0f) {
        {
            let _e934 = outgoingLight;
            beach = _e934;
            let _e936 = normal;
            let _e937 = viewMatrix;
            let _e938 = inverseTransformDirection(_e936, _e937);
            N_3 = _e938;
            let _e940 = cameraPosition;
            let _e941 = vTerrainWorld_1;
            V_3 = normalize((_e940 - _e941));
            let _e945 = V_3;
            let _e947 = N_3;
            R_1 = reflect(-(_e945), _e947);
            let _e953 = N_3;
            let _e954 = V_3;
            fresnel = (0.022f + (0.978f * pow((1f - clamp(dot(_e953, _e954), 0f, 1f)), 5f)));
            let _e968 = sunVec;
            let _e969 = direction;
            dlight = smoothstep(-0.18f, 0.18f, dot(_e968, _e969));
            let _e974 = R_1;
            let _e975 = direction;
            zenith = max(0f, dot(_e974, _e975));
            let _e987 = zenith;
            let _e994 = dlight;
            sky_1 = (mix(vec3<f32>(0.58f, 0.73f, 0.88f), vec3<f32>(0.056f, 0.191f, 0.43f), vec3(pow(_e987, 0.45f))) * (0.063f + (0.937f * _e994)));
            let _e999 = sea;
            if (_e999 < 1.5f) {
                {
                    let _e1003 = R_1;
                    let _e1004 = sunVec;
                    glint_1 = max(0f, dot(_e1003, _e1004));
                    let _e1011 = zenith;
                    low = (1f - smoothstep(0f, 0.37f, _e1011));
                    let _e1017 = waves_4;
                    let _e1021 = rough_9;
                    cloud = ((0.61f + (0.26f * _e1017)) + (0.24f * _e1021));
                    let _e1025 = sky_1;
                    let _e1034 = cloud;
                    let _e1036 = grWeather;
                    sky_1 = (_e1025 * mix(vec3<f32>(0.56f, 0.78f, 0.85f), (vec3<f32>(0.46f, 0.51f, 0.56f) * _e1034), vec3(_e1036.y)));
                    let _e1041 = sky_1;
                    let _e1046 = glint_1;
                    let _e1050 = dlight;
                    let _e1053 = grWeather;
                    sky_1 = (_e1041 + (((vec3<f32>(0.21f, 0.21f, 0.17f) * pow(_e1046, 13f)) * _e1050) * (1f - _e1053.y)));
                    let _e1058 = fresnel;
                    let _e1061 = cloud;
                    let _e1065 = low;
                    fresnel = (_e1058 * ((0.72f + (0.25f * _e1061)) - (0.37f * _e1065)));
                    let _e1071 = waves_4;
                    let _e1075 = vRidge_1;
                    body = ((0.46f + (0.47f * _e1071)) + (0.36f * _e1075));
                    let _e1079 = outgoingLight;
                    let _e1084 = body;
                    let _e1088 = dlight;
                    outgoingLight = mix(_e1079, ((vec3<f32>(0.004f, 0.075f, 0.098f) * _e1084) * (0.06f + (0.94f * _e1088))), vec3(0.54f));
                }
            }
            let _e1095 = sea;
            if (_e1095 > 1.5f) {
                {
                    let _e1098 = sunVec;
                    let _e1099 = direction;
                    sunH_1 = dot(_e1098, _e1099);
                    let _e1105 = sunH_1;
                    dlight = smoothstep(-0.33f, 0.25f, (_e1105 + 0.07f));
                    let _e1109 = haze;
                    let _e1118 = dlight;
                    let _e1122 = zenith;
                    sky_1 = mix((_e1109 * 0.83f), (vec3<f32>(0.024f, 0.081f, 0.159f) * (0.1f + (0.9f * _e1118))), vec3(pow(_e1122, 0.67f)));
                    let _e1127 = R_1;
                    let _e1128 = sunVec;
                    phase_1 = length((_e1127 - _e1128));
                    let _e1132 = phase_1;
                    disk = exp((-(abs((_e1132 - 0.432f))) * 39f));
                    let _e1142 = R_1;
                    let _e1143 = sunVec;
                    glare = pow(max(0f, dot(_e1142, _e1143)), 9f);
                    let _e1149 = sky_1;
                    let _e1154 = disk;
                    let _e1158 = glare;
                    let _e1162 = dlight;
                    let _e1166 = waves_4;
                    sky_1 = (_e1149 + (((vec3<f32>(0.95f, 0.535f, 0.24f) * ((_e1154 * 2.55f) + (0.21f * _e1158))) * _e1162) * (0.43f + (0.75f * _e1166))));
                    let _e1171 = fresnel;
                    let _e1174 = rough_9;
                    fresnel = (_e1171 * (0.79f + (0.16f * _e1174)));
                }
            }
            let _e1178 = outgoingLight;
            let _e1181 = sky_1;
            let _e1182 = fresnel;
            outgoingLight = mix((_e1178 * 0.63f), _e1181, vec3(_e1182));
            let _e1185 = sea;
            if (_e1185 > 1.5f) {
                {
                    let _e1190 = vRidge_1;
                    let _e1191 = waves_4;
                    white_1 = smoothstep(0.84f, 0.989f, (_e1190 + (_e1191 * 0.08f)));
                    let _e1197 = px;
                    let _e1203 = tClock;
                    let _e1206 = sand(((_e1197 * 0.36f) + (vec2<f32>(0.031f, 0.47f) * _e1203)));
                    s_1 = _e1206;
                    let _e1209 = s_1;
                    let _e1212 = rough_9;
                    let _e1216 = speck_4;
                    bubbles_1 = (((0.61f * _e1209) + (0.23f * _e1212)) + (0.16f * _e1216));
                    let _e1222 = bubbles_1;
                    froth_1 = smoothstep(0.46f, 0.693f, _e1222);
                    let _e1227 = vRidge_1;
                    let _e1229 = rough_9;
                    let _e1233 = speck_4;
                    spray = smoothstep(0.71f, 0.96f, ((_e1227 + (0.18f * _e1229)) + (0.14f * _e1233)));
                    let _e1238 = outgoingLight;
                    let _e1243 = white_1;
                    let _e1244 = froth_1;
                    let _e1247 = spray;
                    let _e1253 = dlight;
                    outgoingLight = (_e1238 + ((vec3<f32>(0.365f, 0.577f, 0.706f) * ((_e1243 * _e1244) + (0.057f * _e1247))) * (0.08f + (0.92f * _e1253))));
                    let _e1258 = px;
                    let _e1259 = dlight;
                    let _e1260 = dist_9;
                    let _e1261 = tidalFace(_e1258, _e1259, _e1260);
                    wall = _e1261;
                    let _e1263 = outgoingLight;
                    let _e1264 = wall;
                    let _e1266 = wall;
                    outgoingLight = mix(_e1263, _e1264.xyz, vec3(_e1266.w));
                    let _e1270 = scale_2;
                    let _e1273 = wall;
                    scale_2 = (_e1270 * (1f - (0.61f * _e1273.w)));
                }
            }
            let _e1278 = sea;
            if (_e1278 < 1.5f) {
                {
                    let _e1281 = px;
                    let _e1282 = rough_9;
                    let _e1283 = speck_4;
                    let _e1284 = waves_4;
                    let _e1285 = dist_9;
                    let _e1286 = whiteWater(_e1281, _e1282, _e1283, _e1284, _e1285);
                    white_2 = _e1286;
                    let _e1288 = outgoingLight;
                    let _e1293 = vRidge_1;
                    let _e1294 = vRidge_1;
                    let _e1296 = vRidge_1;
                    let _e1299 = dlight;
                    outgoingLight = (_e1288 + ((vec3<f32>(0.012f, 0.083f, 0.074f) * ((_e1293 * _e1294) * _e1296)) * _e1299));
                    let _e1302 = outgoingLight;
                    let _e1309 = dlight;
                    let _e1313 = white_2;
                    outgoingLight = mix(_e1302, (vec3<f32>(0.72f, 0.855f, 0.886f) * (0.073f + (0.927f * _e1309))), vec3(_e1313));
                    let _e1316 = outgoingLight;
                    let _e1321 = R_1;
                    let _e1322 = sunVec;
                    let _e1329 = dlight;
                    let _e1333 = grWeather;
                    outgoingLight = (_e1316 + (((vec3<f32>(3.63f, 3.38f, 2.69f) * pow(max(dot(_e1321, _e1322), 0f), 200f)) * _e1329) * (1f - (0.86f * _e1333.y))));
                    let _e1339 = outgoingLight;
                    let _e1342 = grWeather;
                    outgoingLight = (_e1339 * (vec3(1f) - (_e1342.y * vec3<f32>(0.48f, 0.44f, 0.37f))));
                }
            }
            let _e1351 = vTerrainWorld_1;
            let _e1352 = direction;
            let _e1353 = vTerrainWorld_1;
            let _e1354 = direction;
            alongWater = (_e1351 - (_e1352 * dot(_e1353, _e1354)));
            let _e1359 = alongWater;
            range_1 = length(_e1359);
            let _e1362 = range_1;
            let _e1363 = sea;
            if (_e1363 > 1.5f) {
                local_27 = 0f;
            } else {
                let _e1367 = rough_9;
                let _e1372 = waves_4;
                local_27 = (((_e1367 - 0.5f) * 1.76f) + ((_e1372 - 0.5f) * 2.1f));
            }
            let _e1379 = local_27;
            contact_1 = (_e1362 + _e1379);
            let _e1382 = contact_1;
            let _e1386 = tClock;
            let _e1389 = rough_9;
            let _e1390 = sea;
            if (_e1390 > 1.5f) {
                local_28 = 7.4f;
            } else {
                local_28 = 3.9f;
            }
            let _e1396 = local_28;
            wave_1 = sin((((_e1382 * 3.1f) - (3.85f * _e1386)) + (_e1389 * _e1396)));
            let _e1401 = range_1;
            let _e1411 = wave_1;
            let _e1412 = speck_4;
            wake_1 = (exp((-(abs((_e1401 - 6.94f))) * 0.53f)) * smoothstep(0.24f, 1.04f, (_e1411 + (_e1412 * 0.71f))));
            let _e1419 = wake_1;
            let _e1420 = sea;
            if (_e1420 > 1.5f) {
                local_29 = 1f;
            } else {
                let _e1426 = waves_4;
                let _e1430 = rough_9;
                local_29 = ((0.13f + (0.59f * _e1426)) + (0.24f * _e1430));
            }
            let _e1434 = local_29;
            wake_1 = (_e1419 * _e1434);
            let _e1436 = outgoingLight;
            let _e1441 = wake_1;
            let _e1443 = floating;
            let _e1447 = dlight;
            outgoingLight = (_e1436 + (((vec3<f32>(0.21f, 0.32f, 0.38f) * _e1441) * _e1443) * (0.13f + (0.87f * _e1447))));
            let _e1452 = outgoingLight;
            let _e1459 = dlight;
            let _e1463 = contactFoam;
            outgoingLight = mix(_e1452, (vec3<f32>(0.59f, 0.79f, 0.84f) * (0.27f + (0.73f * _e1459))), vec3(_e1463));
            let _e1466 = coast;
            if _e1466 {
                let _e1467 = beach;
                let _e1468 = outgoingLight;
                let _e1469 = seaCover;
                outgoingLight = mix(_e1467, _e1468, vec3(_e1469));
            }
        }
    }
    let _e1472 = outgoingLight;
    let _e1473 = haze;
    let _e1474 = scale_2;
    let _e1475 = planet;
    if (_e1475 >= 20f) {
        local_30 = 0.96f;
    } else {
        local_30 = 0.76f;
    }
    let _e1481 = local_30;
    outgoingLight = mix(_e1472, _e1473, vec3((_e1474 * _e1481)));
    let _e1485 = grKind;
    if (_e1485 > 0.5f) {
        {
            let _e1488 = dist_9;
            let _e1489 = grFog;
            let _e1492 = grWeather;
            depth_2 = ((_e1488 * _e1489.w) * _e1492.y);
            let _e1497 = depth_2;
            curtain = (1f - exp(-(_e1497)));
            let _e1502 = grFog;
            let _e1506 = grDay;
            let _e1510 = grFlash;
            tint_2 = (_e1502.xyz * ((0.13f + (0.87f * _e1506)) + (0.29f * _e1510)));
            let _e1515 = outgoingLight;
            let _e1516 = tint_2;
            let _e1517 = curtain;
            outgoingLight = mix(_e1515, _e1516, vec3((_e1517 * 0.96f)));
            let _e1522 = outgoingLight;
            let _e1527 = grFlash;
            outgoingLight = (_e1522 + (vec3<f32>(0.051f, 0.065f, 0.091f) * _e1527));
        }
    }
    let _e1530 = grTerrain;
    let _e1533 = planet;
    if ((_e1530 == 3f) && (_e1533 == 0f)) {
        {
            let _e1537 = outgoingLight;
            let _e1538 = outgoingLight;
            let _e1543 = px;
            outgoingLight = mix(_e1537, (_e1538 * 0.63f), vec3(smoothstep(80f, 390f, length(_e1543))));
            let _e1548 = outgoingLight;
            let _e1549 = px;
            let _e1550 = dist_9;
            let _e1551 = streetLights(_e1549, _e1550);
            outgoingLight = (_e1548 + _e1551);
        }
    }
    let _e1553 = planet;
    if (_e1553 >= 20f) {
        let _e1559 = vTerrain_1;
        let _e1562 = extent;
        local_33 = (1f - smoothstep(0.62f, 0.98f, (length(_e1559.xz) / _e1562)));
    } else {
        let _e1566 = planet;
        if (_e1566 == 0f) {
            let _e1572 = dist_9;
            local_32 = (1f - smoothstep(4500f, 15500f, _e1572));
        } else {
            let _e1575 = planet;
            if (_e1575 >= 11f) {
                let _e1581 = dist_9;
                local_31 = (1f - smoothstep(10500f, 18600f, _e1581));
            } else {
                local_31 = 1f;
            }
            let _e1586 = local_31;
            local_32 = _e1586;
        }
        let _e1588 = local_32;
        local_33 = _e1588;
    }
    let _e1590 = local_33;
    localFade = _e1590;
    let _e1592 = planet;
    let _e1595 = sea;
    let _e1599 = grTerrain;
    let _e1602 = grTerrain;
    if (((_e1592 == 0f) && (_e1595 < 0.5f)) && ((_e1599 == 0f) || (_e1602 == 3f))) {
        {
            let _e1607 = grTerrain;
            if (_e1607 == 3f) {
                let _e1613 = dist_9;
                local_34 = (0.42f * smoothstep(2100f, 7800f, _e1613));
            } else {
                let _e1619 = dist_9;
                local_34 = (0.77f * smoothstep(610f, 3700f, _e1619));
            }
            let _e1623 = local_34;
            remote_1 = _e1623;
            let _e1625 = localFade;
            let _e1627 = remote_1;
            let _e1629 = grDay;
            let _e1634 = grWeather;
            localFade = (_e1625 * (1f - ((_e1627 * (1f - _e1629)) * (1f - (0.73f * _e1634.y)))));
        }
    }
    let _e1642 = diffuseColor;
    let _e1644 = fade;
    let _e1645 = localFade;
    diffuseColor.w = (_e1642.w * (_e1644 * _e1645));
    let _e1648 = outgoingLight;
    let _e1649 = diffuseColor;
    pv_fragColor = vec4<f32>(_e1648.x, _e1648.y, _e1648.z, _e1649.w);
    let _e1655 = grKind;
    if (_e1655 > 0.5f) {
        {
            let _e1659 = dist_9;
            let _e1661 = grFog;
            mist = (1f - exp((-(_e1659) * _e1661.w)));
            let _e1667 = pv_fragColor;
            let _e1669 = pv_fragColor;
            let _e1671 = grHaze;
            let _e1672 = mist;
            let _e1673 = mist;
            let _e1676 = mix(_e1669.xyz, _e1671, vec3((_e1672 * _e1673)));
            pv_fragColor.x = _e1676.x;
            pv_fragColor.y = _e1676.y;
            pv_fragColor.z = _e1676.z;
            return;
        }
    } else {
        return;
    }
}

fn main_1() {
    let _e138 = pv_uniforms;
    sea = _e138.pv_sea;
    let _e140 = pv_uniforms;
    coast = (_e140.pv_coast != 0u);
    let _e144 = pv_uniforms;
    tClock = _e144.pv_tClock;
    let _e146 = pv_uniforms;
    grWeather = _e146.pv_grWeather;
    let _e148 = pv_uniforms;
    patchOffset = _e148.pv_patchOffset;
    let _e150 = pv_uniforms;
    tideField = _e150.pv_tideField;
    let _e152 = pv_uniforms;
    planet = _e152.pv_planet;
    let _e154 = pv_uniforms;
    grFog = _e154.pv_grFog;
    let _e156 = pv_uniforms;
    grDay = _e156.pv_grDay;
    let _e158 = pv_uniforms;
    grTime = _e158.pv_grTime;
    let _e160 = pv_uniforms;
    grKind = _e160.pv_grKind;
    let _e162 = pv_uniforms;
    grTerrain = _e162.pv_grTerrain;
    let _e164 = pv_uniforms;
    grFlash = _e164.pv_grFlash;
    let _e166 = pv_uniforms;
    grMotion = _e166.pv_grMotion;
    let _e168 = pv_uniforms;
    grHaze = _e168.pv_grHaze;
    let _e170 = pv_uniforms;
    fade = _e170.pv_fade;
    let _e172 = pv_uniforms;
    groundTint = _e172.pv_groundTint;
    let _e174 = pv_uniforms;
    hazeColor = _e174.pv_hazeColor;
    let _e176 = pv_uniforms;
    fogDensity = _e176.pv_fogDensity;
    let _e178 = pv_uniforms;
    extent = _e178.pv_extent;
    let _e180 = pv_uniforms;
    anchor = _e180.pv_anchor;
    let _e182 = pv_uniforms;
    direction = _e182.pv_direction;
    let _e184 = pv_uniforms;
    sunVec = _e184.pv_sunVec;
    let _e186 = pv_uniforms;
    floating = _e186.pv_floating;
    let _e188 = pv_uniforms;
    splashWave = _e188.pv_splashWave;
    let _e190 = pv_uniforms;
    terrainColor = _e190.pv_terrainColor;
    let _e192 = pv_uniforms;
    terrainProperties = _e192.pv_terrainProperties;
    let _e194 = pv_uniforms;
    terrainShadowParams = _e194.pv_terrainShadowParams;
    let _e196 = pv_uniforms;
    terrainLightCounts = _e196.pv_terrainLightCounts;
    let _e198 = pv_uniforms;
    terrainAmbient = _e198.pv_terrainAmbient;
    let _e200 = pv_uniforms;
    terrainShadowMatrix = _e200.pv_terrainShadowMatrix;
    let _e207 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e207;
    let _e213 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e213;
    let _e219 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e219;
    let _e225 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e225;
    let _e231 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e231;
    let _e237 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e237;
    let _e243 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e243;
    let _e249 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e249;
    let _e255 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e255;
    let _e261 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e261;
    let _e267 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e267;
    let _e273 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e273;
    let _e279 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e279;
    let _e285 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e285;
    let _e291 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e291;
    let _e297 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e297;
    let _e303 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e303;
    let _e309 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e309;
    let _e315 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e315;
    let _e321 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e321;
    let _e327 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e327;
    let _e333 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e333;
    let _e339 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e339;
    let _e345 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e345;
    let _e351 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e351;
    let _e357 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e357;
    let _e363 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e363;
    let _e369 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e369;
    let _e375 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e375;
    let _e381 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e381;
    let _e387 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e387;
    let _e393 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e393;
    let _e399 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e399;
    let _e405 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e405;
    let _e411 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e411;
    let _e417 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e417;
    let _e423 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e423;
    let _e429 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e429;
    let _e430 = pv_uniforms;
    viewMatrix = _e430.pv_viewMatrix;
    let _e432 = pv_uniforms;
    cameraPosition = _e432.pv_cameraPosition;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vGround: vec2<f32>, @location(1) vEast: vec3<f32>, @location(2) vNorth: vec3<f32>, @location(3) vTerrain: vec3<f32>, @location(4) vTerrainWorld: vec3<f32>, @location(5) vRidge: f32, @location(6) vNormal: vec3<f32>, @location(7) vViewPosition: vec3<f32>, @location(8) surfaceWorld: vec3<f32>, @location(9) surfaceColor: vec3<f32>) -> FragmentOutput {
    vGround_1 = vGround;
    vEast_1 = vEast;
    vNorth_1 = vNorth;
    vTerrain_1 = vTerrain;
    vTerrainWorld_1 = vTerrainWorld;
    vRidge_1 = vRidge;
    vNormal_1 = vNormal;
    vViewPosition_1 = vViewPosition;
    surfaceWorld_1 = surfaceWorld;
    surfaceColor_1 = surfaceColor;
    main_1();
    let _e214 = pv_fragColor;
    return FragmentOutput(_e214);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`terrainDatum`,type:`float`,size:1,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`normal`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`sea`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`coast`,type:`bool`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`bool`},{name:`tClock`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`patchOffset`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`tideField`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`tideForm`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:144,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:208,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:272,stride:48,columns:3,rows:3,kind:`float`},{name:`planet`,type:`float`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`float`},{name:`grFog`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:352,stride:4,columns:1,rows:1,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:356,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:360,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:364,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:368,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:372,stride:4,columns:1,rows:1,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:384,stride:12,columns:1,rows:3,kind:`float`},{name:`fade`,type:`float`,count:1,array:!1,offset:396,stride:4,columns:1,rows:1,kind:`float`},{name:`groundTint`,type:`vec3`,count:1,array:!1,offset:400,stride:12,columns:1,rows:3,kind:`float`},{name:`hazeColor`,type:`vec3`,count:1,array:!1,offset:416,stride:12,columns:1,rows:3,kind:`float`},{name:`fogDensity`,type:`float`,count:1,array:!1,offset:428,stride:4,columns:1,rows:1,kind:`float`},{name:`extent`,type:`float`,count:1,array:!1,offset:432,stride:4,columns:1,rows:1,kind:`float`},{name:`anchor`,type:`vec3`,count:1,array:!1,offset:448,stride:12,columns:1,rows:3,kind:`float`},{name:`direction`,type:`vec3`,count:1,array:!1,offset:464,stride:12,columns:1,rows:3,kind:`float`},{name:`sunVec`,type:`vec3`,count:1,array:!1,offset:480,stride:12,columns:1,rows:3,kind:`float`},{name:`floating`,type:`float`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`float`},{name:`splashWave`,type:`vec3`,count:1,array:!1,offset:496,stride:12,columns:1,rows:3,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:560,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:576,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:592,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:656,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:784,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:880,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1264,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:1328,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:1344,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`stone`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`lunar`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:7,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};