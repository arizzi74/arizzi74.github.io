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
var pv_basins_texture: texture_2d<f32>;
@group(0) @binding(8)
var pv_basins_sampler: sampler;
@group(0) @binding(9)
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(10)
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
    let _e142 = value_1;
    let _e143 = dpdy(_e142);
    return -(_e143);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e142 = value_3;
    let _e143 = dpdy(_e142);
    return -(_e143);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e142 = value_5;
    let _e143 = dpdy(_e142);
    return -(_e143);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e142 = value_7;
    let _e143 = dpdy(_e142);
    return -(_e143);
}

fn grain(x: vec2<f32>) -> f32 {
    var x_1: vec2<f32>;

    x_1 = x;
    let _e142 = x_1;
    let _e146 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e142 / vec2(256f)));
    return _e146.x;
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
    let _e148 = splashWave;
    t = _e148.x;
    let _e151 = radius_1;
    let _e153 = rough_1;
    let _e159 = waves_1;
    r = ((_e151 + (0.91f * (_e153 - 0.5f))) + (1.4f * (_e159 - 0.5f)));
    let _e165 = r;
    let _e169 = t;
    front = ((_e165 - 5.67f) - (3.62f * _e169));
    let _e173 = r;
    let _e174 = splashWave;
    let _e178 = t;
    train = ((_e173 - _e174.z) - (1.6f * _e178));
    let _e184 = front;
    let _e186 = front;
    swell = exp(((-1.06f * _e184) * _e186));
    let _e192 = train;
    let _e194 = train;
    rush = exp(((-0.73f * _e192) * _e194));
    let _e199 = r;
    let _e204 = t;
    let _e208 = swell;
    wave = (sin(((1.48f * (_e199 - 5.67f)) - (3.81f * _e204))) * _e208);
    let _e212 = r;
    let _e213 = splashWave;
    let _e218 = t;
    let _e222 = rush;
    chop = (sin(((3.21f * (_e212 - _e213.z)) - (5.61f * _e218))) * _e222);
    let _e226 = rough_1;
    let _e229 = waves_1;
    let _e233 = speck_1;
    lip = (((0.41f * _e226) + (0.26f * _e229)) + (0.33f * _e233));
    let _e239 = lip;
    let _e241 = chop;
    let _e245 = wave;
    bubbles = smoothstep(0.35f, 0.68f, ((_e239 + (0.112f * _e241)) - (0.086f * _e245)));
    let _e253 = lip;
    let _e255 = wave;
    lace = (1f - smoothstep(0.06f, 0.22f, abs(((_e253 + (0.047f * _e255)) - 0.47f))));
    let _e267 = front;
    let _e271 = lip;
    fringe = (1f - smoothstep(0.1f, 0.51f, abs(((_e267 + 0.14f) + (0.94f * (_e271 - 0.49f))))));
    let _e281 = swell;
    let _e284 = rush;
    let _e287 = bubbles;
    let _e290 = lace;
    let _e292 = fringe;
    froth = ((((0.51f * _e281) + (0.39f * _e284)) * _e287) + ((0.57f * _e290) * _e292));
    let _e296 = splashWave;
    let _e299 = wave;
    let _e302 = chop;
    let _e305 = froth;
    return (_e296.y * vec2<f32>(((0.23f * _e299) + (0.13f * _e302)), _e305));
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
    let _e146 = p_1;
    let _e147 = scale_1;
    q = (_e146 * _e147);
    let _e150 = q;
    let _e158 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((floor(_e150) + vec2(0.5f)) / vec2(256f)));
    seed = _e158;
    let _e160 = q;
    let _e165 = seed;
    r_1 = ((fract(_e160) - vec2(0.5f)) - ((_e165.xy - vec2(0.5f)) * 0.51f));
    let _e174 = r_1;
    radius_2 = length(_e174);
    let _e177 = t_2;
    let _e178 = seed;
    phase = fract((_e177 + (_e178.z * 2f)));
    let _e185 = radius_2;
    let _e187 = phase;
    dist = (_e185 - (0.25f * _e187));
    let _e193 = phase;
    let _e198 = phase;
    amp = (smoothstep(0f, 0.13f, _e193) * (1f - smoothstep(0.19f, 1f, _e198)));
    let _e204 = dist;
    let _e209 = dist;
    let _e211 = dist;
    let _e215 = amp;
    ripple = ((sin((99f * _e204)) * exp(((-175f * _e209) * _e211))) * _e215);
    let _e218 = r_1;
    let _e219 = radius_2;
    let _e224 = ripple;
    let _e229 = radius_2;
    return (((_e218 / vec2(max(_e219, 0.001f))) * _e224) * (1f - smoothstep(0.19f, 0.254f, _e229)));
}

fn rainRings(p_2: vec2<f32>, dist_1: f32) -> vec2<f32> {
    var p_3: vec2<f32>;
    var dist_2: f32;
    var impact: f32;
    var local: f32;
    var t_3: f32;

    p_3 = p_2;
    dist_2 = dist_1;
    let _e144 = grWeather;
    let _e149 = dist_2;
    impact = (_e144.x * (1f - smoothstep(8f, 51f, _e149)));
    let _e154 = impact;
    if (_e154 < 0.01f) {
        return vec2(0f);
    }
    let _e159 = grTime;
    let _e160 = grKind;
    if (_e160 == 3f) {
        local = 1.15f;
    } else {
        local = 2.13f;
    }
    let _e166 = local;
    t_3 = (_e159 * _e166);
    let _e169 = p_3;
    let _e170 = t_3;
    let _e172 = ringlet(_e169, _e170, 1.14f);
    let _e173 = p_3;
    let _e177 = t_3;
    let _e181 = ringlet((_e173 + vec2(2.55f)), (_e177 * 1.24f), 2.1f);
    let _e185 = impact;
    return (((_e172 + _e181) * 0.29f) * _e185);
}

fn sand(xy: vec2<f32>) -> f32 {
    var xy_1: vec2<f32>;
    var r_2: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.71f, 1.26f), vec2<f32>(-1.26f, 1.71f));
    var h: f32;

    xy_1 = xy;
    let _e152 = xy_1;
    let _e153 = grain(_e152);
    h = (0.49f * _e153);
    let _e156 = r_2;
    let _e157 = xy_1;
    xy_1 = (_e156 * _e157);
    let _e159 = h;
    let _e161 = xy_1;
    let _e162 = grain(_e161);
    h = (_e159 + (0.25f * _e162));
    let _e165 = r_2;
    let _e166 = xy_1;
    xy_1 = (_e165 * _e166);
    let _e168 = h;
    let _e170 = xy_1;
    let _e171 = grain(_e170);
    h = (_e168 + (0.15f * _e171));
    let _e174 = r_2;
    let _e175 = xy_1;
    xy_1 = (_e174 * _e175);
    let _e177 = h;
    let _e179 = xy_1;
    let _e180 = grain(_e179);
    h = (_e177 + (0.074f * _e180));
    let _e183 = r_2;
    let _e184 = xy_1;
    xy_1 = (_e183 * _e184);
    let _e186 = h;
    let _e188 = xy_1;
    let _e189 = grain(_e188);
    return (_e186 + (0.036f * _e189));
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
    var atSite: vec2<f32>;
    var radius_3: f32;
    var outer: f32;
    var warped: vec2<f32>;
    var big: vec3<f32>;
    var twist: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));
    var small: vec3<f32>;
    var normal: vec2<f32>;
    var albedo: f32;

    p_5 = p_4;
    let _e142 = p_5;
    let _e146 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e142 / vec2(1493f)));
    s = (_e146.xy - vec2(0.5f));
    let _e158 = planet;
    if (_e158 == 1f) {
        {
            let _e161 = p_5;
            let _e172 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, (((_e161 * 0.0161f) + vec2<f32>(0.7f, 12.4f)) / vec2(256f)), 0f);
            ridges = _e172;
            let _e181 = p_5;
            let _e185 = ridges;
            let _e194 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((mat2x2<f32>(vec2<f32>(0.81f, 0.59f), vec2<f32>(-0.59f, 0.81f)) * _e181) * 0.037f) + (_e185.yz * 1.35f)) / vec2(256f)), 0f);
            slope = _e194;
            let _e195 = p_5;
            let _e197 = ridges;
            let _e204 = slope;
            p_5 = (_e195 + ((6.3f * (_e197.xy - vec2(0.5f))) + (3.6f * (_e204.zw - vec2(0.5f)))));
        }
    }
    let _e212 = p_5;
    let _e213 = s;
    let _e220 = textureSample(pv_stone_texture, pv_stone_sampler, ((_e212 + (_e213 * 1.26f)) / vec2(15f)));
    a = _e220.xyz;
    let _e231 = p_5;
    let _e240 = textureSample(pv_lunar_texture, pv_lunar_sampler, (((mat2x2<f32>(vec2<f32>(0.746f, -0.666f), vec2<f32>(0.666f, 0.746f)) * _e231) / vec2(31.33f)) + vec2<f32>(0.36f, 0.6f)));
    b = _e240.xyz;
    let _e251 = p_5;
    let _e260 = textureSample(pv_stone_texture, pv_stone_sampler, (((mat2x2<f32>(vec2<f32>(0.46f, 0.888f), vec2<f32>(-0.888f, 0.46f)) * _e251) / vec2(19.73f)) + vec2<f32>(0.11f, 0.3f)));
    c = _e260.xyz;
    let _e263 = a;
    let _e264 = c;
    let _e267 = s;
    let _e273 = b;
    let _e274 = planet;
    if (_e274 == 1f) {
        local_1 = 0.43f;
    } else {
        local_1 = 0.19f;
    }
    let _e280 = local_1;
    fine = mix(mix(_e263, _e264, vec3((0.51f + (0.42f * _e267.x)))), _e273, vec3(_e280));
    let _e284 = planet;
    if (_e284 == 1f) {
        {
            let _e289 = vTerrainWorld_1;
            let _e290 = cameraPosition;
            remote = smoothstep(95f, 485f, length((_e289 - _e290)));
            let _e297 = ridges;
            let _e306 = slope;
            facet = ((vec2(0.5f) + (0.103f * (_e297.yz - vec2(0.5f)))) + (0.058f * (_e306.zw - vec2(0.5f))));
            let _e316 = ridges;
            let _e323 = slope;
            regolith = ((0.338f + (0.108f * (_e316.w - 0.5f))) + (0.036f * (_e323.x - 0.5f)));
            let _e330 = fine;
            let _e331 = facet;
            let _e332 = regolith;
            let _e336 = remote;
            fine = mix(_e330, vec3<f32>(_e331.x, _e331.y, _e332), vec3(_e336));
            let _e339 = vGround_1;
            if (_e339.x > 0.5f) {
                {
                    let _e343 = vTerrain_1;
                    atSite = (_e343.xz - vec2<f32>(200f, 15f));
                    let _e350 = atSite;
                    radius_3 = length(_e350);
                    let _e355 = radius_3;
                    outer = smoothstep(455f, 570f, _e355);
                    let _e358 = atSite;
                    let _e360 = ridges;
                    let _e368 = slope;
                    warped = ((_e358 + (15f * (_e360.yz - vec2(0.5f)))) + (3.6f * (_e368.xy - vec2(0.5f))));
                    let _e376 = warped;
                    let _e383 = textureSample(pv_basins_texture, pv_basins_sampler, ((_e376 / vec2(5237f)) + vec2(0.32f)));
                    big = _e383.xyz;
                    let _e395 = twist;
                    let _e396 = atSite;
                    let _e398 = slope;
                    let _e412 = textureSample(pv_basins_texture, pv_basins_sampler, (((_e395 * (_e396 + (3f * (_e398.zw - vec2(0.5f))))) / vec2(1171f)) + vec2(0.147f)));
                    small = _e412.xyz;
                    let _e415 = big;
                    let _e422 = twist;
                    let _e423 = small;
                    normal = (((_e415.xy - vec2(0.5f)) * 0.96f) + ((_e422 * (_e423.xy - vec2(0.5f))) * 0.62f));
                    let _e434 = big;
                    let _e438 = small;
                    albedo = (((0.63f * _e434.z) + (0.37f * _e438.z)) * 1.64f);
                    let _e445 = fine;
                    let _e447 = fine;
                    let _e449 = normal;
                    let _e450 = outer;
                    let _e452 = (_e447.xy + (_e449 * _e450));
                    fine.x = _e452.x;
                    fine.y = _e452.y;
                    let _e458 = fine;
                    let _e461 = albedo;
                    let _e462 = outer;
                    fine.z = (_e458.z * mix(1f, _e461, _e462));
                }
            }
        }
    }
    let _e465 = fine;
    return _e465;
}

fn roadLine(a_1: vec2<f32>, w: f32) -> f32 {
    var a_2: vec2<f32>;
    var w_1: f32;
    var pixel: vec2<f32>;
    var h_1: vec2<f32>;
    var strength: vec2<f32>;

    a_2 = a_1;
    w_1 = w;
    let _e144 = a_2;
    let _e145 = fwidth(_e144);
    pixel = max(_e145, vec2(0.0001f));
    let _e152 = pixel;
    let _e155 = w_1;
    h_1 = min(vec2(0.49f), ((_e152 * 0.63f) + vec2(_e155)));
    let _e163 = h_1;
    let _e164 = a_2;
    let _e173 = w_1;
    let _e175 = h_1;
    strength = (((vec2(1f) - smoothstep(vec2(0f), _e163, abs((fract(_e164) - vec2(0.5f))))) * _e173) / _e175);
    let _e178 = strength;
    let _e180 = strength;
    return max(_e178.x, _e180.y);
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
    let _e144 = p_7;
    r_3 = length(_e144);
    let _e147 = p_7;
    let _e151 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e147 / vec2(46500f)));
    n = _e151.yz;
    let _e154 = p_7;
    let _e155 = n;
    let _e163 = r_3;
    q_1 = (_e154 + (((_e155 - vec2(0.5f)) * 223f) * smoothstep(1020f, 2340f, _e163)));
    let _e168 = q_1;
    city = (_e168 / vec2<f32>(102f, 96f));
    let _e174 = city;
    let _e176 = roadLine(_e174, 0.022f);
    grid = _e176;
    let _e178 = city;
    let _e187 = roadLine(((_e178 / vec2(4.7f)) + vec2<f32>(0.041f, 0.35f)), 0.019f);
    trunk = _e187;
    let _e197 = p_7;
    curve = (mat2x2<f32>(vec2<f32>(0.94f, 0.342f), vec2<f32>(-0.342f, 0.94f)) * _e197);
    let _e200 = curve;
    let _e202 = n;
    let _e214 = roadLine((((_e200 + (138f * _e202)) / vec2<f32>(1268f, 957f)) + vec2<f32>(0.043f, 0.39f)), 0.0063f);
    arterial = _e214;
    let _e216 = p_7;
    let _e220 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e216 / vec2(1174f)));
    frontage = _e220.x;
    let _e225 = frontage;
    lamp = smoothstep(0.31f, 0.79f, _e225);
    let _e230 = r_3;
    deck = smoothstep(62f, 122f, _e230);
    let _e233 = grid;
    let _e236 = lamp;
    let _e240 = trunk;
    let _e244 = arterial;
    spark = (((_e233 * (0.17f + (0.74f * _e236))) + (_e240 * 0.54f)) + (_e244 * 0.77f));
    let _e249 = p_7;
    let _e255 = r_3;
    let _e259 = n;
    edge = abs(((_e249.y + 421f) + ((smoothstep(970f, 2220f, _e255) * 537f) * (_e259.x - 0.5f))));
    let _e269 = edge;
    banks = smoothstep(115f, 147f, _e269);
    let _e272 = banks;
    let _e275 = n;
    let _e278 = n;
    land = (_e272 * smoothstep(0.17f, 0.55f, (_e275.y + (0.16f * _e278.x))));
    let _e295 = n;
    tint = mix(vec3<f32>(1f, 0.418f, 0.121f), vec3<f32>(0.69f, 0.85f, 0.98f), vec3(smoothstep(0.55f, 0.74f, _e295.x)));
    let _e301 = tint;
    let _e302 = spark;
    let _e304 = lamp;
    let _e308 = land;
    let _e310 = deck;
    lights = (((_e301 * (_e302 + (0.084f * _e304))) * _e308) * _e310);
    let _e313 = lights;
    let _e318 = edge;
    let _e329 = frontage;
    lights = (_e313 + ((vec3<f32>(0.93f, 0.51f, 0.21f) * exp((-(abs((_e318 - 136f))) * 0.119f))) * (0.52f + (0.28f * _e329))));
    let _e334 = p_7;
    let _e344 = p_7;
    boulevard = max(exp((-(abs((abs(_e334.x) - 14.77f))) * 0.51f)), exp((-(abs((abs(_e344.y) - 12.8f))) * 0.49f)));
    let _e356 = lights;
    let _e361 = boulevard;
    let _e365 = r_3;
    let _e370 = lamp;
    let _e374 = banks;
    lights = (_e356 + ((((vec3<f32>(1f, 0.51f, 0.19f) * _e361) * smoothstep(15f, 25f, _e365)) * (0.14f + (0.53f * _e370))) * _e374));
    let _e377 = lights;
    let _e381 = grDay;
    let _e388 = grWeather;
    let _e396 = dist_4;
    return (((_e377 * (0.047f + (0.73f * (1f - _e381)))) * (1f - (0.49f * _e388.y))) * (1f - smoothstep(5400f, 15400f, _e396)));
}

fn lakeCover() -> f32 {
    let _e143 = vGround_1;
    return (1f - smoothstep(0.015f, 0.38f, _e143.x));
}

fn molten(p_8: vec2<f32>) -> f32 {
    var p_9: vec2<f32>;
    var rift: f32;
    var glow: f32;

    p_9 = p_8;
    let _e142 = p_9;
    let _e146 = p_9;
    let _e149 = sand((_e146 * 0.012f));
    let _e153 = sand(((_e142 * 0.021f) + vec2((1.96f * _e149))));
    rift = _e153;
    let _e158 = rift;
    glow = (1f - smoothstep(0.002f, 0.021f, abs((_e158 - 0.55f))));
    let _e165 = glow;
    let _e168 = p_9;
    let _e171 = sand((_e168 * 0.004f));
    return (_e165 * smoothstep(0.34f, 0.61f, _e171));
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
    var small_1: f32;

    p_11 = p_10;
    hill_1 = hill;
    silt_1 = silt;
    grit_1 = grit;
    let _e156 = p_11;
    q_2 = (mat2x2<f32>(vec2<f32>(0.921f, -0.389f), vec2<f32>(0.389f, 0.921f)) * _e156);
    let _e159 = q_2;
    let _e171 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e159 * vec2<f32>(0.17f, 0.24f)) + vec2<f32>(16.2f, 38.1f)) / vec2(256f)));
    lee = (_e171.yz - vec2(0.5f));
    let _e177 = q_2;
    let _e183 = lee;
    let _e193 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e177 * vec2<f32>(0.56f, 0.29f)) + (1.4f * _e183)) + vec2<f32>(73f, 29f)) / vec2(256f)));
    eddy = (_e193.zw - vec2(0.5f));
    let _e202 = hill_1;
    let _e205 = silt_1;
    let _e209 = lee;
    cover = smoothstep(0.22f, 0.68f, (((0.26f * _e202) + (0.35f * _e205)) + (0.39f * (_e209.y + 0.5f))));
    let _e217 = q_2;
    let _e222 = hill_1;
    let _e226 = lee;
    let _e231 = eddy;
    let _e236 = silt_1;
    drift = (((((_e217.x * 2.094f) + (13f * _e222)) + (5.7f * _e226.x)) + (1.6f * _e231.x)) + (1.32f * _e236));
    let _e240 = drift;
    let _e242 = drift;
    let _e252 = drift;
    let _e253 = fwidth(_e252);
    broad = (sin((_e240 + (0.37f * sin((_e242 + 0.66f))))) * (1f - smoothstep(0.42f, 1.94f, _e253)));
    let _e258 = q_2;
    let _e264 = lee;
    let _e269 = eddy;
    let _e274 = silt_1;
    let _e278 = grit_1;
    ripple_1 = ((((dot(_e258, vec2<f32>(43.6f, 9.3f)) + (8.7f * _e264.y)) + (6.84f * _e269.x)) + (4.1f * _e274)) + (0.59f * _e278));
    let _e282 = ripple_1;
    let _e287 = ripple_1;
    let _e288 = fwidth(_e287);
    small_1 = (sin(_e282) * (1f - smoothstep(0.45f, 1.84f, _e288)));
    let _e295 = cover;
    let _e299 = broad;
    let _e303 = broad;
    let _e307 = eddy;
    let _e311 = small_1;
    return ((0.17f + (0.78f * _e295)) * ((0.64f * _e299) + (((0.59f + (0.34f * _e303)) + (0.28f * _e307.y)) * _e311)));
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
    let _e154 = vGround_1;
    slope_1 = smoothstep(0.006f, 0.16f, _e154.y);
    let _e158 = vGround_1;
    let _e161 = hill_3;
    let _e167 = silt_3;
    level = ((_e158.x + (4.4f * (_e161 - 0.5f))) + (0.87f * _e167));
    let _e171 = planet;
    let _e174 = coast;
    let _e175 = planet;
    let _e178 = planet;
    if ((_e171 == 23f) || (_e174 && ((_e175 == 28f) || (_e178 == 31f)))) {
        {
            let _e184 = p_13;
            let _e189 = crest_1;
            let _e197 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e184 * vec2<f32>(0.0016f, 0.0023f)) + vec2((_e189 * 0.32f))) / vec2(256f)));
            fold = (_e197.yz - vec2(0.5f));
            let _e203 = level;
            let _e204 = fold;
            let _e208 = fold;
            let _e213 = hill_3;
            let _e219 = p_13;
            level = (_e203 + ((((_e204.x * 64f) + (_e208.y * 23f)) + ((_e213 - 0.5f) * 8f)) + dot(_e219, vec2<f32>(0.038f, -0.023f))));
        }
    }
    let _e227 = level;
    let _e230 = level;
    let _e237 = crest_1;
    let _e242 = level;
    let _e245 = grit_3;
    band = ((sin((((_e227 * 0.71f) + (sin((_e230 * 0.173f)) * 1.13f)) + _e237)) * 0.44f) + (sin(((_e242 * 1.72f) + _e245)) * 0.16f));
    let _e252 = band;
    let _e256 = level;
    let _e257 = fwidth(_e256);
    band = (_e252 * (1f - smoothstep(0.42f, 3.8f, _e257)));
    let _e261 = band;
    let _e263 = level;
    let _e267 = crest_1;
    let _e270 = hill_3;
    let _e277 = level;
    let _e278 = fwidth(_e277);
    band = (_e261 + ((0.27f * sin((((_e263 * 0.083f) + (2.7f * _e267)) + _e270))) * (1f - smoothstep(7f, 42f, _e278))));
    let _e286 = band;
    let _e288 = hill_3;
    strata = smoothstep(-0.53f, 0.61f, (_e286 + (0.6f * (_e288 - 0.5f))));
    let _e295 = planet;
    let _e298 = coast;
    if ((_e295 == 23f) || _e298) {
        let _e300 = strata;
        let _e302 = hill_3;
        let _e305 = silt_3;
        let _e309 = crest_1;
        let _e314 = slope_1;
        strata = mix(_e300, (((0.43f * _e302) + (0.35f * _e305)) + (0.22f * _e309)), (0.31f + (0.24f * _e314)));
    }
    let _e320 = planet;
    let _e323 = planet;
    let _e327 = planet;
    if (((_e320 == 23f) || (_e323 == 25f)) || (_e327 == 28f)) {
        let _e331 = p_13;
        let _e332 = hill_3;
        let _e333 = silt_3;
        let _e334 = grit_3;
        let _e335 = duneRelief(_e331, _e332, _e333, _e334);
        let _e337 = slope_1;
        wind = (_e335 * (1f - _e337));
    }
    let _e341 = planet;
    if (_e341 == 23f) {
        {
            let _e353 = crest_1;
            let _e356 = hill_3;
            sandflat = mix(vec3<f32>(0.286f, 0.067f, 0.028f), vec3<f32>(0.69f, 0.31f, 0.117f), vec3(((0.72f * _e353) + (0.28f * _e356))));
            let _e370 = strata;
            outcrop = mix(vec3<f32>(0.081f, 0.032f, 0.024f), vec3<f32>(0.432f, 0.137f, 0.051f), vec3(_e370));
            let _e374 = slope_1;
            let _e378 = hill_3;
            let _e380 = grit_3;
            bed = clamp((_e374 + (0.76f * smoothstep(0.49f, 0.74f, (_e378 + (0.16f * _e380))))), 0f, 1f);
            let _e390 = sandflat;
            let _e393 = wind;
            let _e397 = outcrop;
            let _e398 = bed;
            col = mix((_e390 * (1f + (0.139f * _e393))), _e397, vec3(_e398));
            let _e401 = col;
            let _e409 = silt_3;
            let _e412 = grit_3;
            col = mix(_e401, vec3<f32>(0.622f, 0.321f, 0.184f), vec3((0.39f * smoothstep(0.61f, 0.74f, ((_e409 * 0.6f) + (_e412 * 0.4f))))));
        }
    } else {
        let _e420 = planet;
        if (_e420 == 24f) {
            {
                let _e423 = p_13;
                let _e426 = hill_3;
                let _e431 = sand(((_e423 * 0.22f) + vec2((_e426 * 0.91f))));
                face = (_e431 - 0.48f);
                let _e436 = face;
                let _e437 = fwidth(_e436);
                width = min(0.17f, _e437);
                let _e442 = width;
                let _e449 = width;
                let _e451 = face;
                cracks = (1f - ((0.032f / (_e442 + 0.032f)) * (1f - smoothstep(0.002f, (0.032f + _e449), abs(_e451)))));
                let _e466 = strata;
                let _e470 = crest_1;
                basalt = mix(vec3<f32>(0.138f, 0.083f, 0.05f), vec3<f32>(0.56f, 0.35f, 0.157f), vec3(((_e466 * 0.6f) + (0.4f * _e470))));
                let _e480 = basalt;
                let _e481 = cracks;
                col = mix(vec3<f32>(0.078f, 0.039f, 0.019f), _e480, vec3(_e481));
                let _e484 = col;
                let _e487 = hill_3;
                col = (_e484 * (0.9f + (0.43f * _e487)));
            }
        } else {
            let _e491 = planet;
            if (_e491 == 25f) {
                {
                    let _e494 = p_13;
                    let _e500 = crest_1;
                    let _e503 = hill_3;
                    let _e507 = sand(((_e494 * vec2<f32>(0.0021f, 0.021f)) + vec2<f32>((1.6f * _e500), (0.15f * _e503))));
                    dune = _e507;
                    let _e519 = dune;
                    organics = mix(vec3<f32>(0.077f, 0.044f, 0.022f), vec3<f32>(0.417f, 0.205f, 0.065f), vec3(smoothstep(0.3f, 0.72f, _e519)));
                    let _e532 = silt_3;
                    bank = mix(vec3<f32>(0.33f, 0.209f, 0.118f), vec3<f32>(0.6f, 0.395f, 0.207f), vec3(_e532));
                    let _e536 = organics;
                    let _e538 = wind;
                    let _e543 = bank;
                    let _e544 = slope_1;
                    let _e548 = grit_3;
                    col = mix((_e536 * (1f + (_e538 * 0.1f))), _e543, vec3(((_e544 * 0.77f) + (0.13f * _e548))));
                    let _e553 = col;
                    let _e558 = lakeCover();
                    col = mix(_e553, vec3<f32>(0.0068f, 0.0047f, 0.0024f), vec3(_e558));
                }
            } else {
                let _e561 = planet;
                let _e564 = planet;
                let _e568 = planet;
                let _e572 = planet;
                if ((((_e561 == 21f) || (_e564 == 26f)) || (_e568 == 27f)) || (_e572 == 29f)) {
                    {
                        let _e576 = p_13;
                        let _e581 = hill_3;
                        let _e584 = crest_1;
                        let _e587 = silt_3;
                        flow = ((_e576 * vec2<f32>(0.006f, 0.042f)) + vec2<f32>((_e581 * 1.55f), ((_e584 * 0.71f) + (_e587 * 0.072f))));
                        let _e594 = flow;
                        let _e595 = sand(_e594);
                        seam = abs((_e595 - 0.49f));
                        let _e602 = seam;
                        glaze = smoothstep(0.003f, 0.043f, _e602);
                        let _e613 = valley_1;
                        snow = mix(vec3<f32>(0.392f, 0.562f, 0.765f), vec3<f32>(0.85f, 0.935f, 0.988f), vec3(_e613));
                        let _e617 = planet;
                        if (_e617 == 26f) {
                            local_3 = vec3<f32>(0.547f, 0.24f, 0.13f);
                        } else {
                            let _e624 = planet;
                            if (_e624 == 27f) {
                                local_2 = vec3<f32>(0.284f, 0.365f, 0.556f);
                            } else {
                                let _e631 = groundTint;
                                local_2 = (_e631 * 0.46f);
                            }
                            let _e635 = local_2;
                            local_3 = _e635;
                        }
                        let _e637 = local_3;
                        mineral = _e637;
                        let _e641 = crest_1;
                        let _e645 = hill_3;
                        let _e649 = silt_3;
                        let _e653 = slope_1;
                        crust = smoothstep(0.38f, 0.682f, ((((_e641 * 0.49f) + (0.39f * _e645)) + (0.12f * _e649)) - (0.18f * _e653)));
                        let _e658 = planet;
                        if (_e658 == 29f) {
                            {
                                let _e661 = flow;
                                let _e665 = hill_3;
                                let _e669 = sand(((_e661 * 0.31f) + vec2((1.2f * _e665))));
                                line = _e669;
                                let _e671 = groundTint;
                                let _e677 = groundTint;
                                let _e682 = line;
                                mineral = mix((_e671 * vec3<f32>(0.11f, 0.29f, 0.46f)), (_e677 * 0.64f), vec3(smoothstep(0.29f, 0.64f, _e682)));
                                let _e686 = crust;
                                let _e691 = line;
                                crust = (_e686 * (0.3f + (0.7f * smoothstep(0.013f, 0.18f, abs((_e691 - 0.472f))))));
                            }
                        }
                        let _e699 = mineral;
                        let _e700 = snow;
                        let _e701 = crust;
                        col = mix(_e699, _e700, vec3(_e701));
                        let _e704 = col;
                        let _e712 = col;
                        let _e715 = glaze;
                        col = mix(((_e704 * 0.47f) + vec3<f32>(0.025f, 0.069f, 0.101f)), _e712, vec3((0.37f + (0.63f * _e715))));
                        let _e720 = col;
                        let _e723 = silt_3;
                        let _e727 = grit_3;
                        col = (_e720 * ((0.91f + (0.11f * _e723)) + (0.07f * _e727)));
                    }
                } else {
                    let _e731 = planet;
                    if (_e731 == 22f) {
                        {
                            let _e737 = grit_3;
                            let _e740 = hill_3;
                            glint = smoothstep(0.66f, 0.83f, ((0.49f * _e737) + (0.51f * _e740)));
                            let _e753 = valley_1;
                            col = mix(vec3<f32>(0.022f, 0.026f, 0.031f), vec3<f32>(0.19f, 0.198f, 0.225f), vec3(_e753));
                            let _e756 = col;
                            let _e761 = strata;
                            let _e763 = slope_1;
                            let _e766 = glint;
                            col = (_e756 + (((vec3<f32>(0.184f, 0.096f, 0.043f) * _e761) * _e763) + vec3((0.21f * _e766))));
                        }
                    } else {
                        let _e771 = planet;
                        if (_e771 == 31f) {
                            {
                                let _e776 = crest_1;
                                let _e780 = hill_3;
                                let _e784 = silt_3;
                                shelf = smoothstep(0.31f, 0.67f, (((_e776 * 0.37f) + (0.48f * _e780)) + (0.15f * _e784)));
                                let _e793 = groundTint;
                                let _e799 = valley_1;
                                gravel = mix(vec3<f32>(0.043f, 0.047f, 0.05f), (_e793 * vec3<f32>(0.32f, 0.23f, 0.17f)), vec3(_e799));
                                let _e811 = strata;
                                shale = mix(vec3<f32>(0.172f, 0.114f, 0.092f), vec3<f32>(0.54f, 0.437f, 0.325f), vec3(_e811));
                                let _e815 = gravel;
                                let _e816 = shale;
                                let _e817 = shelf;
                                let _e820 = slope_1;
                                col = mix(_e815, _e816, vec3(clamp(((_e817 * 0.79f) + (_e820 * 0.4f)), 0f, 1f)));
                                let _e829 = col;
                                let _e832 = grit_3;
                                col = (_e829 * (0.92f + (0.19f * _e832)));
                            }
                        } else {
                            let _e836 = planet;
                            if (_e836 == 32f) {
                                {
                                    let _e839 = p_13;
                                    let _e845 = hill_3;
                                    let _e848 = crest_1;
                                    let _e852 = sand(((_e839 * vec2<f32>(0.02f, 0.06f)) + vec2<f32>((0.64f * _e845), (1.3f * _e848))));
                                    vein = _e852;
                                    let _e856 = vein;
                                    let _e860 = silt_3;
                                    rust = smoothstep(0.53f, 0.73f, ((_e856 * 0.71f) + (0.29f * _e860)));
                                    let _e873 = valley_1;
                                    slate = mix(vec3<f32>(0.036f, 0.039f, 0.051f), vec3<f32>(0.204f, 0.176f, 0.173f), vec3(_e873));
                                    let _e877 = slate;
                                    let _e878 = groundTint;
                                    let _e881 = strata;
                                    let _e888 = rust;
                                    col = mix((_e877 + ((_e878 * 0.072f) * _e881)), vec3<f32>(0.421f, 0.153f, 0.064f), vec3((_e888 * 0.84f)));
                                }
                            } else {
                                let _e893 = planet;
                                if (_e893 == 28f) {
                                    {
                                        let _e896 = groundTint;
                                        plateau = (_e896 * vec3<f32>(0.63f, 0.53f, 0.42f));
                                        let _e911 = strata;
                                        beds = mix(vec3<f32>(0.145f, 0.076f, 0.057f), vec3<f32>(0.48f, 0.266f, 0.143f), vec3(_e911));
                                        let _e915 = plateau;
                                        let _e916 = beds;
                                        let _e918 = slope_1;
                                        let _e921 = hill_3;
                                        let _e930 = wind;
                                        col = (mix(_e915, _e916, vec3(clamp(((0.24f + _e918) + (0.57f * _e921)), 0f, 1f))) * (1f + (_e930 * 0.094f)));
                                    }
                                } else {
                                    {
                                        let _e935 = planet;
                                        if (_e935 == 30f) {
                                            local_4 = vec3<f32>(0.041f, 0.032f, 0.037f);
                                        } else {
                                            let _e942 = groundTint;
                                            local_4 = _e942;
                                        }
                                        let _e944 = local_4;
                                        rock = _e944;
                                        let _e948 = silt_3;
                                        let _e955 = grit_3;
                                        shatter = smoothstep(0.12f, 0.52f, ((abs((_e948 - 0.5f)) * 1.7f) + (0.3f * _e955)));
                                        let _e960 = rock;
                                        let _e963 = crest_1;
                                        let _e967 = valley_1;
                                        let _e971 = shatter;
                                        col = (_e960 * (((0.147f + (0.38f * _e963)) + (0.246f * _e967)) + (0.16f * _e971)));
                                        let _e975 = col;
                                        let _e976 = col;
                                        let _e984 = slope_1;
                                        col = mix(_e975, ((_e976 * 0.44f) + vec3<f32>(0.013f, 0.012f, 0.014f)), vec3((_e984 * 0.49f)));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    let _e989 = col;
    return _e989;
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
    let _e142 = tideField;
    wind_1 = normalize((_e142.xz + vec2<f32>(0.00000001f, 0f)));
    let _e150 = wind_1;
    let _e151 = wind_1;
    let _e154 = wind_1;
    let _e156 = vec2<f32>(-(_e151.y), _e154.x);
    axes = mat2x2<f32>(vec2<f32>(_e150.x, _e150.y), vec2<f32>(_e156.x, _e156.y));
    let _e165 = p_15;
    let _e166 = axes;
    q_3 = (_e165 * _e166);
    let _e169 = tClock;
    let _e172 = tClock;
    flow_1 = vec2<f32>(-(_e169), (0.08f * _e172));
    let _e176 = q_3;
    let _e181 = flow_1;
    let _e188 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e176 * vec2<f32>(0.007f, 0.008f)) + (_e181 * 0.027f)) / vec2(256f)));
    longSea = (_e188.xy - vec2(0.5f));
    let _e194 = q_3;
    let _e199 = q_3;
    let _e205 = flow_1;
    let _e212 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e194 + (vec2<f32>(0.4f, -0.79f) * _e199.yx)) * 0.018f) + (_e205 * 0.08f)) / vec2(256f)));
    crossSea = (_e212.zw - vec2(0.5f));
    let _e218 = q_3;
    let _e223 = flow_1;
    let _e227 = longSea;
    let _e231 = crossSea;
    let _e236 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((((_e218 * vec2<f32>(0.037f, 0.021f)) + (_e223 * 0.12f)) + (_e227 * 1.7f)) + _e231) / vec2(256f)));
    swell_1 = (_e236.yz - vec2(0.5f));
    let _e242 = q_3;
    let _e247 = flow_1;
    let _e251 = swell_1;
    let _e258 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e242 * vec2<f32>(0.21f, 0.089f)) + (_e247 * 0.46f)) + (_e251 * 1.2f)) / vec2(256f)));
    rough_2 = (_e258.xy - vec2(0.5f));
    let _e264 = q_3;
    let _e269 = flow_1;
    let _e273 = rough_2;
    let _e278 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e264 * vec2<f32>(1.71f, 0.89f)) + (_e269 * 1.11f)) + _e273) / vec2(256f)));
    chop_1 = (_e278.zw - vec2(0.5f));
    let _e284 = q_3;
    let _e289 = flow_1;
    let _e293 = chop_1;
    let _e298 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e284 * vec2<f32>(8.9f, 5.1f)) + (_e289 * 3.4f)) + _e293) / vec2(256f)));
    capillary = (_e298.yz - vec2(0.5f));
    let _e305 = longSea;
    let _e308 = crossSea;
    let _e312 = swell_1;
    let _e316 = rough_2;
    let _e320 = chop_1;
    let _e324 = capillary;
    slope_2 = ((((((0.143f * _e305) + (0.216f * _e308)) + (0.26f * _e312)) + (0.369f * _e316)) + (0.367f * _e320)) + (0.29f * _e324));
    let _e328 = axes;
    let _e329 = slope_2;
    return (_e328 * (_e329 * vec2<f32>(1f, 0.72f)));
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
    let _e150 = grWeather;
    wind_2 = _e150.y;
    let _e161 = p_17;
    q_4 = (mat2x2<f32>(vec2<f32>(0.933f, -0.36f), vec2<f32>(0.36f, 0.933f)) * _e161);
    let _e164 = q_4;
    let _e169 = tClock;
    let _e173 = rough_4;
    crests = sin((((_e164.x * 0.1361f) - (1.155f * _e169)) + (0.41f * (_e173 - 0.5f))));
    let _e180 = q_4;
    let _e185 = tClock;
    let _e191 = waves_3;
    after = sin(((((_e180.x * 0.1361f) - (1.155f * _e185)) + 0.53f) + (0.74f * _e191)));
    let _e196 = q_4;
    let _e201 = tClock;
    drive = (_e196 - (vec2<f32>(1.51f, -0.47f) * _e201));
    let _e205 = drive;
    let _e213 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e205 * vec2<f32>(0.022f, 0.031f)) / vec2(256f)));
    packet = _e213.z;
    let _e216 = drive;
    let _e224 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e216 * vec2<f32>(0.73f, 0.24f)) / vec2(256f)));
    broken = _e224.xy;
    let _e227 = drive;
    let _e232 = broken;
    let _e239 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e227 * vec2<f32>(3.21f, 0.97f)) + (_e232 * 1.72f)) / vec2(256f)));
    streak = _e239.y;
    let _e243 = vRidge_1;
    let _e248 = crests;
    lift = ((0.82f * _e243) + (0.18f * (0.5f + (0.5f * _e248))));
    let _e255 = broken;
    let _e259 = broken;
    let _e264 = rough_4;
    let _e268 = streak;
    let _e272 = speck_3;
    let _e276 = packet;
    breakage = ((((((0.35f * _e255.x) + (0.19f * _e259.y)) + (0.15f * _e264)) + (0.09f * _e268)) + (0.03f * _e272)) + (0.19f * _e276));
    let _e282 = lift;
    let _e284 = breakage;
    let _e290 = wind_2;
    lip_1 = smoothstep(0.765f, 0.921f, ((_e282 + (0.32f * (_e284 - 0.48f))) + (0.124f * _e290)));
    let _e297 = after;
    let _e301 = vRidge_1;
    retreat = (smoothstep(0.49f, 0.97f, _e297) * smoothstep(0.52f, 0.81f, _e301));
    let _e307 = breakage;
    let _e309 = wind_2;
    gaps = smoothstep(0.395f, 0.676f, (_e307 + (0.086f * _e309)));
    let _e318 = rough_4;
    let _e321 = streak;
    let _e325 = waves_3;
    fringe_1 = (1f - smoothstep(0.005f, 0.162f, abs(((((0.24f * _e318) + (0.59f * _e321)) + (0.17f * _e325)) - 0.41f))));
    let _e334 = lip_1;
    let _e337 = gaps;
    let _e341 = retreat;
    let _e342 = fringe_1;
    let _e344 = gaps;
    foam = ((_e334 * (0.14f + (0.68f * _e337))) + (((_e341 * _e342) * _e344) * 0.44f));
    let _e350 = foam;
    let _e353 = wind_2;
    let _e360 = dist_6;
    return ((_e350 * (0.53f + (0.47f * _e353))) * (1f - smoothstep(148f, 630f, _e360)));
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
    let _e148 = vRidge_1;
    let _e152 = dist_8;
    mask = (smoothstep(0.031f, 0.28f, _e148) * smoothstep(80f, 315f, _e152));
    let _e156 = mask;
    if (_e156 < 0.001f) {
        return vec4(0f);
    }
    let _e161 = tideField;
    let _e164 = tideField;
    across = normalize((vec2<f32>(-(_e161.z), _e164.x) + vec2<f32>(0.00000001f, 0f)));
    let _e173 = p_19;
    let _e174 = across;
    let _e176 = vTerrain_1;
    q_5 = vec2<f32>(dot(_e173, _e174), (_e176.y * 2.53f));
    let _e183 = dist_8;
    mip = clamp(log2(max(0.01f, (_e183 * 0.00019f))), 0f, 2f);
    let _e192 = q_5;
    let _e201 = tClock;
    let _e207 = mip;
    let _e208 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, (((_e192 * vec2<f32>(0.004f, 0.006f)) + (vec2<f32>(0.008f, -0.013f) * _e201)) / vec2(256f)), _e207);
    eddy_1 = _e208.xyz;
    let _e211 = q_5;
    let _e219 = tClock;
    let _e222 = eddy_1;
    let _e230 = mip;
    let _e231 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e211 * vec2<f32>(0.017f, 0.011f)) + (vec2<f32>(0.025f, 0.11f) * _e219)) + (_e222.xy * 1.72f)) / vec2(256f)), _e230);
    flow_2 = _e231.xyz;
    let _e234 = q_5;
    let _e242 = tClock;
    let _e245 = flow_2;
    let _e253 = mip;
    let _e254 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e234 * vec2<f32>(0.062f, 0.043f)) + (vec2<f32>(0.051f, 0.39f) * _e242)) + (_e245.yz * 2.7f)) / vec2(256f)), _e253);
    fall = _e254.xyz;
    let _e257 = q_5;
    let _e266 = tClock;
    let _e269 = fall;
    let _e277 = mip;
    let _e280 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e257 * vec2<f32>(0.185f, 0.146f)) + (vec2<f32>(-0.16f, 0.83f) * _e266)) + (_e269.xy * 2.2f)) / vec2(256f)), (_e277 + 0.25f));
    foam_1 = _e280.xyz;
    let _e283 = eddy_1;
    let _e285 = flow_2;
    let _e287 = fall;
    let _e289 = foam_1;
    rill = dot(vec4<f32>(_e283.z, _e285.x, _e287.z, _e289.x), vec4<f32>(0.17f, 0.33f, 0.32f, 0.18f));
    let _e299 = vRidge_1;
    let _e301 = rill;
    let _e307 = fall;
    line_1 = ((_e299 + (0.38f * (_e301 - 0.5f))) + (0.07f * (_e307.y - 0.5f)));
    let _e316 = line_1;
    white = smoothstep(0.562f, 0.877f, _e316);
    let _e321 = rill;
    let _e323 = line_1;
    plume = smoothstep(0.42f, 0.745f, (_e321 + (0.15f * _e323)));
    let _e333 = deep;
    let _e338 = rill;
    let _e339 = rill;
    let _e341 = line_1;
    face_1 = mix(_e333, vec3<f32>(0.018f, 0.117f, 0.145f), vec3(((_e338 * _e339) + (_e341 * 0.11f))));
    let _e348 = face_1;
    let _e353 = plume;
    let _e355 = plume;
    let _e357 = line_1;
    face_1 = (_e348 + (((vec3<f32>(0.056f, 0.137f, 0.15f) * _e353) * _e355) * _e357));
    let _e360 = face_1;
    let _e367 = foam_1;
    let _e372 = white;
    let _e375 = plume;
    face_1 = mix(_e360, (vec3<f32>(0.49f, 0.763f, 0.866f) * (0.58f + (0.92f * _e367.z))), vec3((_e372 * (0.66f + (0.34f * _e375)))));
    let _e381 = face_1;
    let _e384 = day_1;
    let _e387 = (_e381 * (0.08f + (0.92f * _e384)));
    let _e388 = mask;
    return vec4<f32>(_e387.x, _e387.y, _e387.z, _e388);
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
    let _e146 = p_21;
    let _e149 = tClock;
    let _e155 = silt_5;
    let _e158 = sand((((_e146 * 0.6f) + vec2<f32>((_e149 * 0.62f), 0f)) + vec2(_e155)));
    chop_2 = _e158;
    let _e168 = chop_2;
    water = mix(vec3<f32>(0.001f, 0.018f, 0.036f), vec3<f32>(0.009f, 0.082f, 0.14f), vec3(_e168));
    let _e172 = water;
    let _e179 = chop_2;
    let _e180 = grit_5;
    return (_e172 + (vec3<f32>(0.014f, 0.049f, 0.043f) * smoothstep(0.61f, 0.79f, (_e179 + (_e180 * 0.117f)))));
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
    var radius_4: f32;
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
    var ring: vec2<f32>;
    var edge_1: f32;
    var inner: f32;
    var debris: f32;
    var soil: f32;
    var local_8: f32;
    var local_9: f32;
    var local_10: f32;
    var overprint: f32;
    var soilGrain: f32;
    var local_11: f32;

    let _e140 = vTerrain_1;
    let _e142 = patchOffset;
    p_22 = (_e140.xz + _e142);
    let _e145 = planet;
    if (_e145 >= 11f) {
        let _e148 = p_22;
        local_5 = _e148;
    } else {
        let _e149 = anchor;
        let _e151 = p_22;
        local_5 = (_e149.xz + _e151);
    }
    let _e154 = local_5;
    broad_1 = _e154;
    let _e156 = broad_1;
    let _e159 = sand((_e156 * 0.013f));
    hill_4 = _e159;
    let _e161 = broad_1;
    let _e165 = hill_4;
    let _e169 = sand(((_e161 * 0.0019f) + vec2((2.7f * _e165))));
    crest_2 = _e169;
    let _e171 = p_22;
    let _e174 = hill_4;
    let _e179 = sand(((_e171 * 0.52f) + vec2((_e174 * 1.72f))));
    silt_6 = _e179;
    let _e181 = p_22;
    let _e184 = silt_6;
    let _e189 = sand(((_e181 * 7.8f) + vec2((_e184 * 0.67f))));
    grit_6 = _e189;
    let _e191 = p_22;
    let _e194 = grain((_e191 * 48f));
    dust = _e194;
    let _e198 = crest_2;
    let _e201 = hill_4;
    valley_2 = smoothstep(0.22f, 0.6f, ((_e198 * 0.7f) + (_e201 * 0.35f)));
    let _e208 = silt_6;
    crag = abs(((2f * _e208) - 1f));
    let _e215 = planet;
    if (_e215 >= 20f) {
        {
            let _e218 = p_22;
            let _e219 = hill_4;
            let _e220 = crest_2;
            let _e221 = silt_6;
            let _e222 = grit_6;
            let _e223 = valley_2;
            let _e224 = proceduralSoil(_e218, _e219, _e220, _e221, _e222, _e223);
            col_1 = _e224;
            let _e225 = planet;
            let _e228 = planet;
            if ((_e225 >= 28f) && (_e228 != 30f)) {
                {
                    let _e232 = p_22;
                    let _e235 = tClock;
                    let _e241 = silt_6;
                    let _e244 = sand((((_e232 * 0.43f) + vec2<f32>((_e235 * 0.62f), 0f)) + vec2(_e241)));
                    chop_3 = _e244;
                    let _e254 = chop_3;
                    surf = mix(vec3<f32>(0.001f, 0.017f, 0.041f), vec3<f32>(0.011f, 0.096f, 0.135f), vec3(_e254));
                    let _e258 = coast;
                    if _e258 {
                        let _e259 = surf;
                        let _e266 = chop_3;
                        let _e267 = grit_6;
                        surf = (_e259 + (vec3<f32>(0.014f, 0.049f, 0.043f) * smoothstep(0.61f, 0.79f, (_e266 + (_e267 * 0.117f)))));
                    } else {
                        let _e274 = surf;
                        let _e281 = chop_3;
                        let _e282 = grit_6;
                        surf = (_e274 + (vec3<f32>(0.35f, 0.47f, 0.51f) * smoothstep(0.72f, 0.89f, (_e281 + (_e282 * 0.12f)))));
                    }
                    let _e289 = col_1;
                    let _e290 = surf;
                    let _e291 = lakeCover();
                    col_1 = mix(_e289, _e290, vec3(_e291));
                }
            }
        }
    } else {
        let _e294 = planet;
        if (_e294 == 3f) {
            {
                let _e299 = silt_6;
                let _e302 = grit_6;
                lava = smoothstep(0.29f, 0.83f, ((_e299 * 0.72f) + (_e302 * 0.28f)));
                let _e316 = valley_2;
                sulfur = mix(vec3<f32>(0.185f, 0.044f, 0.017f), vec3<f32>(0.64f, 0.354f, 0.083f), vec3(_e316));
                let _e322 = crag;
                let _e323 = hill_4;
                let _e328 = grit_6;
                rock_1 = smoothstep(0.165f, 0.52f, ((_e322 + (_e323 * 0.33f)) + (max(0f, (_e328 - 0.46f)) * 1.25f)));
                let _e345 = crest_2;
                basalt_1 = mix(vec3<f32>(0.038f, 0.024f, 0.021f), vec3<f32>(0.214f, 0.113f, 0.053f), vec3(_e345));
                let _e349 = sulfur;
                let _e350 = basalt_1;
                let _e351 = rock_1;
                col_1 = mix(_e349, _e350, vec3((_e351 * 0.85f)));
                let _e356 = col_1;
                let _e364 = crest_2;
                let _e365 = crag;
                col_1 = mix(_e356, vec3<f32>(0.59f, 0.427f, 0.18f), vec3((0.6f * smoothstep(0.47f, 0.8f, (_e364 + (_e365 * 0.3f))))));
                let _e375 = hill_4;
                let _e387 = silt_6;
                let _e392 = p_22;
                let _e399 = p_22;
                molten_1 = (((pow(max(0f, (1f - (abs((_e375 - 0.486f)) * 43f))), 3f) * smoothstep(0.41f, 0.69f, _e387)) * smoothstep(98f, 231f, length(_e392))) * (1f - smoothstep(440f, 900f, length(_e399))));
                let _e405 = col_1;
                let _e410 = molten_1;
                col_1 = (_e405 + (vec3<f32>(0.62f, 0.095f, 0.01f) * _e410));
            }
        } else {
            let _e413 = planet;
            if (_e413 == 4f) {
                {
                    let _e416 = p_22;
                    let _e421 = silt_6;
                    let _e426 = sand(((_e416 * vec2<f32>(0.007f, 0.03f)) + vec2((_e421 * 0.31f))));
                    line_2 = abs((_e426 - 0.52f));
                    let _e431 = p_22;
                    let _e437 = hill_4;
                    let _e441 = sand(((_e431 * vec2<f32>(0.076f, 0.29f)) + vec2((1.2f * _e437))));
                    stress = abs((_e441 - 0.513f));
                    let _e454 = valley_2;
                    col_1 = mix(vec3<f32>(0.43f, 0.58f, 0.73f), vec3<f32>(0.84f, 0.923f, 0.986f), vec3(_e454));
                    let _e461 = col_1;
                    let _e464 = line_2;
                    col_1 = mix(vec3<f32>(0.38f, 0.172f, 0.074f), _e461, vec3(smoothstep(0.002f, 0.047f, _e464)));
                    let _e468 = col_1;
                    let _e477 = stress;
                    col_1 = (_e468 * mix(vec3<f32>(0.38f, 0.62f, 0.77f), vec3(1f), vec3(smoothstep(0f, 0.027f, _e477))));
                }
            } else {
                let _e482 = planet;
                if (_e482 == 11f) {
                    {
                        let _e485 = p_22;
                        let _e494 = tClock;
                        let _e497 = silt_6;
                        let _e502 = sand((((_e485 * vec2<f32>(0.43f, 0.88f)) + (vec2<f32>(0.34f, -0.19f) * _e494)) + vec2((_e497 * 0.35f))));
                        chop_4 = _e502;
                        let _e506 = chop_4;
                        let _e507 = grit_6;
                        let _e512 = vRidge_1;
                        foam_2 = smoothstep(0.768f, 0.944f, ((_e506 + (_e507 * 0.11f)) + (0.068f * _e512)));
                        let _e525 = chop_4;
                        col_1 = mix(vec3<f32>(0.001f, 0.014f, 0.026f), vec3<f32>(0.008f, 0.066f, 0.094f), vec3(_e525));
                        let _e528 = col_1;
                        let _e533 = foam_2;
                        col_1 = (_e528 + (vec3<f32>(0.114f, 0.23f, 0.277f) * _e533));
                        let _e536 = col_1;
                        let _e542 = vRidge_1;
                        col_1 = mix(_e536, vec3<f32>(0.012f, 0.141f, 0.174f), vec3((0.85f * _e542)));
                    }
                } else {
                    let _e546 = planet;
                    if (_e546 == 13f) {
                        {
                            let _e549 = vTerrain_1;
                            let _e552 = hill_4;
                            let _e556 = silt_6;
                            let _e560 = crest_2;
                            depth = (((_e549.y + (0.87f * _e552)) + (0.86f * _e556)) + (5.9f * _e560));
                            let _e565 = depth;
                            let _e568 = depth;
                            let _e579 = depth;
                            let _e586 = depth;
                            let _e588 = grit_6;
                            terrace = (((sin(((0.71f * _e565) + (sin((0.088f * _e568)) * 2.1f))) * 0.39f) + (0.22f * sin((0.106f * _e579)))) + (0.22f * sin(((1.7f * _e586) + _e588))));
                            let _e597 = terrace;
                            let _e600 = hill_4;
                            grainBed = smoothstep(-0.4f, 0.51f, (((_e597 * 0.66f) + _e600) - 0.52f));
                            let _e609 = vTerrain_1;
                            sandflat_1 = (1f - smoothstep(220f, 920f, _e609.y));
                            let _e614 = p_22;
                            let _e615 = hill_4;
                            let _e616 = silt_6;
                            let _e617 = grit_6;
                            let _e618 = duneRelief(_e614, _e615, _e616, _e617);
                            let _e619 = sandflat_1;
                            ripple_2 = (_e618 * _e619);
                            let _e630 = grainBed;
                            col_1 = mix(vec3<f32>(0.137f, 0.032f, 0.014f), vec3<f32>(0.572f, 0.222f, 0.063f), vec3(_e630));
                            let _e633 = col_1;
                            let _e638 = sandflat_1;
                            let _e641 = crest_2;
                            col_1 = mix(_e633, vec3<f32>(0.625f, 0.35f, 0.157f), vec3((_e638 * (0.36f + (0.45f * _e641)))));
                            let _e647 = col_1;
                            let _e650 = ripple_2;
                            let _e654 = grit_6;
                            col_1 = (_e647 * ((0.88f + (0.14f * _e650)) + (0.22f * _e654)));
                        }
                    } else {
                        let _e658 = planet;
                        if (_e658 < 0f) {
                            {
                                let _e669 = valley_2;
                                col_1 = mix(vec3<f32>(0.073f, 0.051f, 0.056f), vec3<f32>(0.38f, 0.185f, 0.094f), vec3(_e669));
                                let _e672 = col_1;
                                let _e679 = crest_2;
                                col_1 = mix(_e672, vec3<f32>(0.41f, 0.364f, 0.327f), vec3(smoothstep(0.54f, 0.71f, _e679)));
                            }
                        } else {
                            let _e683 = planet;
                            if (_e683 == 0f) {
                                {
                                    let _e694 = hill_4;
                                    col_1 = mix(vec3<f32>(0.076f, 0.124f, 0.045f), vec3<f32>(0.252f, 0.218f, 0.088f), vec3(_e694));
                                    let _e697 = col_1;
                                    let _e704 = crest_2;
                                    let _e705 = crag;
                                    col_1 = mix(_e697, vec3<f32>(0.035f, 0.076f, 0.027f), vec3(smoothstep(0.35f, 0.52f, (_e704 + (_e705 * 0.22f)))));
                                    let _e712 = grTerrain;
                                    if (_e712 == 1f) {
                                        {
                                            let _e717 = hill_4;
                                            let _e720 = crest_2;
                                            let _e725 = grit_6;
                                            let _e729 = crag;
                                            snow_1 = smoothstep(0.21f, 0.56f, ((((_e717 * 0.59f) + (_e720 * 0.33f)) + (0.26f * _e725)) - (0.38f * _e729)));
                                            let _e742 = snow_1;
                                            col_1 = mix(vec3<f32>(0.164f, 0.159f, 0.147f), vec3<f32>(0.724f, 0.836f, 0.944f), vec3(_e742));
                                        }
                                    } else {
                                        let _e745 = grTerrain;
                                        if (_e745 == 2f) {
                                            {
                                                let _e757 = crest_2;
                                                let _e760 = hill_4;
                                                let _e764 = grit_6;
                                                col_1 = mix(vec3<f32>(0.019f, 0.016f, 0.018f), vec3<f32>(0.194f, 0.116f, 0.073f), vec3((((0.37f * _e757) + (0.41f * _e760)) + (0.22f * _e764))));
                                                let _e769 = col_1;
                                                let _e772 = silt_6;
                                                let _e776 = crag;
                                                col_1 = (_e769 * ((0.76f + (0.41f * _e772)) + (0.27f * _e776)));
                                            }
                                        } else {
                                            let _e780 = grTerrain;
                                            if (_e780 == 3f) {
                                                {
                                                    let _e783 = p_22;
                                                    road = abs(_e783);
                                                    let _e786 = p_22;
                                                    radius_4 = length(_e786);
                                                    let _e789 = road;
                                                    let _e791 = road;
                                                    lane = min(_e789.x, _e791.y);
                                                    let _e795 = p_22;
                                                    bond = abs((fract((_e795 * 0.59f)) - vec2(0.5f)));
                                                    let _e806 = bond;
                                                    let _e808 = bond;
                                                    seam_1 = smoothstep(0.481f, 0.499f, max(_e806.x, _e808.y));
                                                    let _e818 = seam_1;
                                                    slab = (vec3<f32>(0.21f, 0.225f, 0.231f) * (1f - (_e818 * 0.52f)));
                                                    let _e824 = road;
                                                    let _e831 = road;
                                                    walkway = min((abs((_e824.x - 17.8f)) - 4.5f), (abs((_e831.y - 12.4f)) - 3f));
                                                    let _e840 = walkway;
                                                    let _e841 = radius_4;
                                                    promenade = min(_e840, (abs((_e841 - 22f)) - 4f));
                                                    let _e849 = col_1;
                                                    let _e850 = slab;
                                                    let _e855 = promenade;
                                                    col_1 = mix(_e849, _e850, vec3((1f - smoothstep(-0.1f, 0.09f, _e855))));
                                                    let _e860 = road;
                                                    if (_e860.x > 83f) {
                                                        {
                                                            let _e864 = p_22;
                                                            let _e867 = vec2<f32>(51f, 48f);
                                                            blocks = abs(((_e864 - (floor((_e864 / _e867)) * _e867)) - vec2<f32>(25.5f, 24f)));
                                                            let _e878 = blocks;
                                                            let _e880 = blocks;
                                                            alley = min(_e878.x, _e880.y);
                                                            let _e888 = slab;
                                                            let _e893 = alley;
                                                            surface = mix(vec3<f32>(0.029f, 0.031f, 0.038f), (_e888 * 0.74f), vec3(smoothstep(4.5f, 4.7f, _e893)));
                                                            let _e898 = surface;
                                                            let _e906 = alley;
                                                            surface = (_e898 + (vec3<f32>(0.512f, 0.439f, 0.238f) * (1f - smoothstep(0.082f, 0.124f, _e906))));
                                                            let _e913 = radius_4;
                                                            distant = smoothstep(160f, 480f, _e913);
                                                            let _e922 = hill_4;
                                                            let _e926 = grit_6;
                                                            parcel = (vec3<f32>(0.058f, 0.071f, 0.089f) * ((0.35f + (1.09f * _e922)) + (0.42f * _e926)));
                                                            let _e931 = col_1;
                                                            let _e932 = surface;
                                                            let _e936 = alley;
                                                            col_1 = mix(_e931, _e932, vec3((1f - smoothstep(8f, 10f, _e936))));
                                                            let _e941 = col_1;
                                                            let _e942 = parcel;
                                                            let _e943 = distant;
                                                            col_1 = mix(_e941, _e942, vec3(_e943));
                                                        }
                                                    }
                                                    let _e946 = lane;
                                                    let _e949 = radius_4;
                                                    if ((_e946 < 11.3f) || (_e949 < 18.3f)) {
                                                        {
                                                            let _e956 = lane;
                                                            let _e960 = lane;
                                                            marking = (1f - smoothstep(0.076f, 0.124f, min(abs((_e956 - 10.67f)), abs((_e960 - 5.22f)))));
                                                            let _e971 = lane;
                                                            centre = (1f - smoothstep(0.051f, 0.138f, abs((_e971 - 0.14f))));
                                                            let _e980 = radius_4;
                                                            gap = smoothstep(18f, 19f, _e980);
                                                            let _e989 = grit_6;
                                                            asphalt = (vec3<f32>(0.038f, 0.041f, 0.046f) * (0.84f + (0.37f * _e989)));
                                                            let _e998 = marking;
                                                            let _e1004 = centre;
                                                            paint = ((vec3<f32>(0.84f, 0.89f, 0.93f) * _e998) + (vec3<f32>(0.768f, 0.443f, 0.082f) * _e1004));
                                                            let _e1008 = asphalt;
                                                            let _e1009 = paint;
                                                            let _e1010 = gap;
                                                            col_1 = (_e1008 + (_e1009 * _e1010));
                                                        }
                                                    }
                                                    let _e1016 = radius_4;
                                                    pad = (1f - smoothstep(0.117f, 0.16f, abs((_e1016 - 15.56f))));
                                                    let _e1023 = col_1;
                                                    let _e1028 = pad;
                                                    col_1 = (_e1023 + (vec3<f32>(0.92f, 0.56f, 0.154f) * _e1028));
                                                    let _e1031 = road;
                                                    let _e1035 = p_22;
                                                    let _e1038 = (_e1035.y + 14.5f);
                                                    lamp_1 = vec2<f32>((_e1031.x - 14.77f), ((_e1038 - (floor((_e1038 / 21f)) * 21f)) - 10.5f));
                                                    let _e1048 = col_1;
                                                    let _e1053 = lamp_1;
                                                    let _e1054 = lamp_1;
                                                    let _e1065 = p_22;
                                                    let _e1074 = p_22;
                                                    col_1 = (_e1048 + (((vec3<f32>(0.972f, 0.635f, 0.252f) * exp((-(dot(_e1053, _e1054)) * 0.064f))) * smoothstep(-224f, -216f, _e1065.y)) * (1f - smoothstep(-24f, -16f, _e1074.y))));
                                                }
                                            }
                                        }
                                    }
                                    let _e1080 = sea;
                                    if (_e1080 > 0.5f) {
                                        let _e1083 = p_22;
                                        let _e1084 = silt_6;
                                        let _e1085 = grit_6;
                                        let _e1086 = openWaterColor(_e1083, _e1084, _e1085);
                                        col_1 = _e1086;
                                    }
                                }
                            } else {
                                {
                                    let _e1087 = planet;
                                    if (_e1087 == 1f) {
                                        local_7 = vec3<f32>(0.175f, 0.166f, 0.163f);
                                    } else {
                                        let _e1094 = planet;
                                        if (_e1094 == 5f) {
                                            local_6 = vec3<f32>(0.4f, 0.36f, 0.33f);
                                        } else {
                                            local_6 = vec3<f32>(0.19f, 0.178f, 0.166f);
                                        }
                                        let _e1106 = local_6;
                                        local_7 = _e1106;
                                    }
                                    let _e1108 = local_7;
                                    tones = _e1108;
                                    let _e1110 = tones;
                                    let _e1113 = crest_2;
                                    let _e1117 = valley_2;
                                    col_1 = (_e1110 * ((0.32f + (0.79f * _e1113)) + (0.33f * _e1117)));
                                    let _e1121 = planet;
                                    let _e1124 = vGround_1;
                                    if ((_e1121 == 1f) && (_e1124.x > 0.5f)) {
                                        {
                                            let _e1129 = vTerrain_1;
                                            ring = (_e1129.xz - vec2<f32>(200f, 15f));
                                            let _e1136 = ring;
                                            let _e1139 = crest_2;
                                            edge_1 = (length(_e1136) + (17f * (_e1139 - 0.5f)));
                                            let _e1147 = edge_1;
                                            let _e1152 = edge_1;
                                            inner = (smoothstep(425f, 530f, _e1147) * (1f - smoothstep(545f, 621f, _e1152)));
                                            let _e1157 = ring;
                                            let _e1160 = hill_4;
                                            let _e1163 = sand(((_e1157 * 0.023f) + vec2(_e1160)));
                                            debris = _e1163;
                                            let _e1165 = col_1;
                                            let _e1172 = inner;
                                            let _e1176 = debris;
                                            col_1 = (_e1165 * (vec3<f32>(1.48f, 1.52f, 1.48f) * ((1.02f - (0.4f * _e1172)) + (0.53f * (_e1176 - 0.5f)))));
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
    let _e1183 = col_1;
    let _e1186 = silt_6;
    let _e1190 = grit_6;
    let _e1194 = dust;
    col_1 = (_e1183 * (((0.55f + (0.43f * _e1186)) + (0.24f * _e1190)) + (0.29f * _e1194)));
    let _e1198 = col_1;
    let _e1203 = hill_4;
    let _e1206 = grit_6;
    col_1 = (_e1198 * mix(0.48f, 1.05f, smoothstep(0.04f, 0.77f, ((_e1203 * 0.38f) + (_e1206 * 0.62f)))));
    let _e1213 = sea;
    if (_e1213 < 0.5f) {
        {
            let _e1216 = p_22;
            let _e1217 = grains(_e1216);
            soil = clamp((_e1217.z * 2.9f), 0.18f, 1.58f);
            let _e1225 = grKind;
            if (_e1225 > 0f) {
                local_10 = 0.56f;
            } else {
                let _e1229 = planet;
                if (_e1229 >= 20f) {
                    local_9 = 0.49f;
                } else {
                    let _e1233 = planet;
                    if (_e1233 == 13f) {
                        local_8 = 0.46f;
                    } else {
                        local_8 = 0.31f;
                    }
                    let _e1239 = local_8;
                    local_9 = _e1239;
                }
                let _e1241 = local_9;
                local_10 = _e1241;
            }
            let _e1243 = local_10;
            overprint = _e1243;
            let _e1245 = soil;
            let _e1246 = soil;
            let _e1249 = overprint;
            let _e1252 = grWeather;
            soilGrain = (mix((_e1245 * _e1246), 1f, _e1249) * (1f - (_e1252.x * 0.32f)));
            let _e1259 = col_1;
            let _e1260 = coast;
            if _e1260 {
                let _e1261 = soilGrain;
                let _e1263 = lakeCover();
                local_11 = mix(_e1261, 1f, _e1263);
            } else {
                let _e1265 = soilGrain;
                local_11 = _e1265;
            }
            let _e1267 = local_11;
            col_1 = (_e1259 * _e1267);
        }
    }
    let _e1269 = col_1;
    return _e1269;
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e144 = vector_1;
    let _e150 = matrix_1;
    return normalize((vec4<f32>(_e144.x, _e144.y, _e144.z, 0f) * _e150).xyz);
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
    let _e144 = terrainShadowParams;
    let _e148 = terrainProperties;
    if ((_e144.w < 0.5f) || (_e148.w < 0.5f)) {
        return 1f;
    }
    let _e154 = terrainShadowMatrix;
    let _e155 = p_24;
    let _e156 = n_2;
    let _e157 = terrainShadowParams;
    let _e160 = (_e155 + (_e156 * _e157.y));
    projected = (_e154 * vec4<f32>(_e160.x, _e160.y, _e160.z, 1f));
    let _e168 = projected;
    let _e170 = projected;
    q_6 = (_e168.xyz / vec3(_e170.w));
    let _e181 = q_6;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e181.xy));
    let _e186 = projected;
    let _e190 = q_6;
    let _e195 = q_6;
    let _e200 = uv;
    let _e206 = uv;
    if (((((_e186.w <= 0f) || (_e190.z <= 0f)) || (_e195.z >= 1f)) || any((_e200 < vec2(0f)))) || any((_e206 > vec2(1f)))) {
        return 1f;
    }
    let _e213 = q_6;
    let _e215 = terrainShadowParams;
    reference = (_e213.z + _e215.x);
    let _e220 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e220);
    let _e223 = size;
    maximum = (_e223 - vec2(1i));
    let _e228 = uv;
    let _e229 = size;
    centre_1 = (_e228 * vec2<f32>(_e229));
    let _e234 = terrainShadowParams;
    zoom = max(0.58f, _e234.z);
    loop {
        let _e243 = y;
        if !((_e243 <= 1i)) {
            break;
        }
        x_2 = -1i;
        loop {
            let _e253 = x_2;
            if !((_e253 <= 1i)) {
                break;
            }
            {
                let _e260 = centre_1;
                let _e261 = zoom;
                let _e262 = x_2;
                let _e263 = y;
                let _e272 = maximum;
                tap = clamp(vec2<i32>((_e260 + (_e261 * vec2<f32>(f32(_e262), f32(_e263))))), vec2(0i), _e272);
                let _e275 = tap;
                let _e277 = terrainDepthLoad( _e275, 0i);
                stored = _e277.x;
                let _e280 = shadow;
                let _e281 = reference;
                let _e282 = stored;
                shadow = (_e280 + step(_e281, _e282));
            }
            continuing {
                let _e257 = x_2;
                x_2 = (_e257 + 1i);
            }
        }
        continuing {
            let _e247 = y;
            y = (_e247 + 1i);
        }
    }
    let _e285 = shadow;
    return (_e285 / 9f);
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
    let _e153 = n_4;
    let _e154 = l_1;
    nl = max(0f, dot(_e153, _e154));
    let _e159 = n_4;
    let _e160 = v_1;
    nv = max(0.0001f, dot(_e159, _e160));
    let _e164 = l_1;
    let _e165 = v_1;
    h_2 = normalize((_e164 + _e165));
    let _e170 = n_4;
    let _e171 = h_2;
    nh = max(0f, dot(_e170, _e171));
    let _e175 = v_1;
    let _e176 = h_2;
    vh = clamp(dot(_e175, _e176), 0f, 1f);
    let _e182 = rough_6;
    let _e183 = rough_6;
    alpha = (_e182 * _e183);
    let _e186 = alpha;
    let _e187 = alpha;
    a2_ = (_e186 * _e187);
    let _e190 = nh;
    let _e191 = nh;
    let _e193 = a2_;
    d = (((_e190 * _e191) * (_e193 - 1f)) + 1f);
    let _e200 = a2_;
    let _e203 = d;
    let _e205 = d;
    D = (_e200 / max(0.0000001f, ((3.1415927f * _e203) * _e205)));
    let _e212 = nl;
    let _e213 = nv;
    let _e214 = nv;
    let _e217 = a2_;
    let _e220 = a2_;
    let _e224 = nv;
    let _e225 = nl;
    let _e226 = nl;
    let _e229 = a2_;
    let _e232 = a2_;
    G = (0.5f / max(0.000001f, ((_e212 * sqrt((((_e213 * _e214) * (1f - _e217)) + _e220))) + (_e224 * sqrt((((_e225 * _e226) * (1f - _e229)) + _e232))))));
    let _e242 = color_1;
    let _e243 = metal_1;
    f0_ = mix(vec3(0.04f), _e242, vec3(_e243));
    let _e247 = f0_;
    let _e249 = f0_;
    let _e253 = vh;
    F = (_e247 + ((vec3(1f) - _e249) * pow((1f - _e253), 5f)));
    let _e260 = nl;
    let _e261 = D;
    let _e262 = G;
    let _e264 = F;
    let _e266 = color_1;
    let _e268 = metal_1;
    return (_e260 * (((_e261 * _e262) * _e264) + (_e266 * ((1f - _e268) * 0.3183099f))));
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
    let _e152 = terrainAmbient;
    indirect = _e152.xyz;
    loop {
        let _e157 = i;
        let _e158 = terrainLightCounts;
        if !((_e157 < i32(_e158.y))) {
            break;
        }
        {
            let _e166 = i;
            offset = (_e166 * 3i);
            let _e172 = N_1;
            let _e173 = offset;
            let _e175 = terrainHemisphere[_e173];
            up = (0.5f + (0.5f * dot(_e172, _e175.xyz)));
            let _e181 = indirect;
            let _e182 = offset;
            let _e186 = terrainHemisphere[(_e182 + 2i)];
            let _e188 = offset;
            let _e192 = terrainHemisphere[(_e188 + 1i)];
            let _e194 = up;
            indirect = (_e181 + mix(_e186.xyz, _e192.xyz, vec3(_e194)));
        }
        continuing {
            let _e163 = i;
            i = (_e163 + 1i);
        }
    }
    let _e198 = indirect;
    let _e199 = color_3;
    let _e202 = metal_3;
    light = ((_e198 * _e199) * ((1f - _e202) * 0.3183099f));
    loop {
        let _e210 = i_1;
        let _e211 = terrainLightCounts;
        if !((_e210 < i32(_e211.x))) {
            break;
        }
        {
            let _e219 = i_1;
            offset_1 = (_e219 * 2i);
            let _e223 = offset_1;
            let _e225 = terrainDirections[_e223];
            source = _e225;
            let _e227 = source;
            if (_e227.w > 0.5f) {
                let _e231 = world_1;
                let _e232 = N_1;
                let _e233 = terrainShadow(_e231, _e232);
                local_12 = _e233;
            } else {
                local_12 = 1f;
            }
            let _e236 = local_12;
            exposure = _e236;
            let _e238 = light;
            let _e239 = N_1;
            let _e240 = V_1;
            let _e241 = source;
            let _e243 = color_3;
            let _e244 = rough_8;
            let _e245 = metal_3;
            let _e246 = surfaceBRDF(_e239, _e240, _e241.xyz, _e243, _e244, _e245);
            let _e247 = offset_1;
            let _e251 = terrainDirections[(_e247 + 1i)];
            let _e254 = exposure;
            light = (_e238 + ((_e246 * _e251.xyz) * _e254));
        }
        continuing {
            let _e216 = i_1;
            i_1 = (_e216 + 1i);
        }
    }
    loop {
        let _e259 = i_2;
        let _e260 = terrainLightCounts;
        if !((_e259 < i32(_e260.z))) {
            break;
        }
        {
            let _e268 = i_2;
            offset_2 = (_e268 * 4i);
            let _e272 = offset_2;
            let _e274 = terrainLamps[_e272];
            source_1 = _e274;
            let _e276 = offset_2;
            let _e280 = terrainLamps[(_e276 + 1i)];
            emission = _e280;
            let _e282 = offset_2;
            let _e286 = terrainLamps[(_e282 + 2i)];
            axis = _e286;
            let _e288 = source_1;
            let _e290 = world_1;
            ray = (_e288.xyz - _e290);
            let _e294 = ray;
            distance_ = max(0.00001f, length(_e294));
            let _e298 = ray;
            let _e299 = distance_;
            L = (_e298 / vec3(_e299));
            let _e305 = distance_;
            let _e306 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e305, _e306.w)));
            let _e312 = source_1;
            if (_e312.w > 0f) {
                {
                    let _e316 = distance_;
                    let _e317 = source_1;
                    q_7 = (_e316 / _e317.w);
                    let _e323 = q_7;
                    let _e324 = q_7;
                    let _e326 = q_7;
                    let _e328 = q_7;
                    decline = max(0f, (1f - (((_e323 * _e324) * _e326) * _e328)));
                    let _e333 = exposure_1;
                    let _e334 = decline;
                    let _e335 = decline;
                    exposure_1 = (_e333 * (_e334 * _e335));
                }
            }
            let _e338 = axis;
            if (_e338.w >= -1f) {
                {
                    let _e343 = L;
                    let _e344 = axis;
                    let _e347 = axis;
                    let _e351 = offset_2;
                    let _e355 = terrainLamps[(_e351 + 3i)];
                    let _e357 = axis;
                    a_3 = clamp(((dot(_e343, _e344.xyz) - _e347.w) / max(0.00001f, (_e355.x - _e357.w))), 0f, 1f);
                    let _e366 = exposure_1;
                    let _e367 = a_3;
                    let _e368 = a_3;
                    let _e372 = a_3;
                    exposure_1 = (_e366 * ((_e367 * _e368) * (3f - (2f * _e372))));
                }
            }
            let _e377 = light;
            let _e378 = N_1;
            let _e379 = V_1;
            let _e380 = L;
            let _e381 = color_3;
            let _e382 = rough_8;
            let _e383 = metal_3;
            let _e384 = surfaceBRDF(_e378, _e379, _e380, _e381, _e382, _e383);
            let _e385 = emission;
            let _e388 = exposure_1;
            light = (_e377 + ((_e384 * _e385.xyz) * _e388));
        }
        continuing {
            let _e265 = i_2;
            i_2 = (_e265 + 1i);
        }
    }
    let _e391 = light;
    return _e391;
}

fn pv_main() {
    var diffuseColor: vec4<f32>;
    var roughnessFactor: f32;
    var normal_1: vec3<f32>;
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
    var radius_5: f32;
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

    let _e140 = terrainColor;
    let _e142 = surfaceColor_1;
    let _e143 = (_e140.xyz * _e142);
    let _e144 = terrainColor;
    diffuseColor = vec4<f32>(_e143.x, _e143.y, _e143.z, _e144.w);
    let _e151 = diffuseColor;
    let _e153 = mixGround();
    diffuseColor.x = _e153.x;
    diffuseColor.y = _e153.y;
    diffuseColor.z = _e153.z;
    let _e160 = terrainProperties;
    roughnessFactor = _e160.x;
    let _e163 = roughnessFactor;
    let _e166 = grWeather;
    roughnessFactor = (_e163 * (1f - (0.44f * _e166.x)));
    let _e171 = planet;
    let _e174 = planet;
    let _e177 = planet;
    if ((_e171 == 25f) || ((_e174 >= 28f) && (_e177 != 30f))) {
        let _e182 = roughnessFactor;
        let _e184 = lakeCover();
        roughnessFactor = mix(_e182, 0.15f, _e184);
    }
    let _e186 = vNormal_1;
    normal_1 = normalize(_e186);
    let _e189 = vTerrain_1;
    let _e191 = patchOffset;
    px = (_e189.xz + _e191);
    let _e194 = vTerrainWorld_1;
    let _e195 = cameraPosition;
    dst = length((_e194 - _e195));
    let _e201 = dst;
    k = smoothstep(0.1f, 6f, _e201);
    let _e204 = px;
    let _e207 = k;
    let _e211 = px;
    let _e214 = sand((_e211 * 0.13f));
    let _e217 = sand(((_e204 * (1.9f - (0.04f * _e207))) + vec2(_e214)));
    rough_9 = _e217;
    let _e219 = px;
    let _e222 = grain((_e219 * 19f));
    speck_4 = _e222;
    let _e224 = px;
    let _e229 = tClock;
    let _e234 = rough_9;
    let _e239 = sand((((_e224 * vec2<f32>(0.26f, 0.64f)) + vec2((_e229 * 0.54f))) + vec2((_e234 * 0.25f))));
    waves_4 = _e239;
    let _e241 = coast;
    if _e241 {
        let _e242 = lakeCover();
        local_13 = _e242;
    } else {
        let _e244 = sea;
        local_13 = step(0.5f, _e244);
    }
    let _e247 = local_13;
    seaCover = _e247;
    let _e249 = sea;
    if (_e249 > 0.5f) {
        let _e252 = px;
        let _e253 = seaNormal(_e252);
        local_14 = _e253;
    } else {
        let _e254 = px;
        let _e255 = grains(_e254);
        local_14 = (_e255.xy - vec2(0.5f));
    }
    let _e261 = local_14;
    micron = _e261;
    let _e263 = sea;
    if (_e263 > 1.5f) {
        local_17 = 0.91f;
    } else {
        let _e267 = sea;
        if (_e267 > 0.5f) {
            let _e272 = grWeather;
            local_16 = (0.42f + (0.28f * _e272.y));
        } else {
            let _e276 = planet;
            if (_e276 == 13f) {
                local_15 = 1.18f;
            } else {
                local_15 = 1.75f;
            }
            let _e282 = local_15;
            local_16 = _e282;
        }
        let _e284 = local_16;
        local_17 = _e284;
    }
    let _e286 = local_17;
    depth_1 = _e286;
    let _e288 = planet;
    if (_e288 >= 20f) {
        {
            let _e291 = planet;
            let _e294 = planet;
            let _e298 = planet;
            let _e302 = planet;
            if ((((_e291 == 21f) || (_e294 == 26f)) || (_e298 == 27f)) || (_e302 == 29f)) {
                local_18 = 0.83f;
            } else {
                local_18 = 1.27f;
            }
            let _e309 = local_18;
            depth_1 = _e309;
            let _e310 = coast;
            if _e310 {
                {
                    let _e311 = seaCover;
                    if (_e311 > 0f) {
                        let _e314 = micron;
                        let _e315 = px;
                        let _e316 = seaNormal(_e315);
                        let _e317 = seaCover;
                        micron = mix(_e314, _e316, vec2(_e317));
                    }
                    let _e320 = depth_1;
                    let _e323 = grWeather;
                    let _e327 = seaCover;
                    depth_1 = mix(_e320, (0.42f + (0.28f * _e323.y)), _e327);
                }
            } else {
                let _e329 = planet;
                let _e332 = planet;
                let _e335 = planet;
                if ((_e329 == 25f) || ((_e332 >= 28f) && (_e335 != 30f))) {
                    {
                        let _e340 = lakeCover();
                        liquid = _e340;
                        let _e342 = px;
                        let _e347 = tClock;
                        let _e356 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e342 * vec2<f32>(0.48f, 1.52f)) + (_e347 * vec2<f32>(0.11f, 0.38f))) / vec2(256f)));
                        ripple_3 = (_e356.xy - vec2(0.5f));
                        let _e362 = micron;
                        let _e363 = planet;
                        if (_e363 == 25f) {
                            let _e366 = ripple_3;
                            local_19 = (_e366 * 0.073f);
                        } else {
                            let _e369 = px;
                            let _e370 = seaNormal(_e369);
                            local_19 = (_e370 * 0.49f);
                        }
                        let _e374 = local_19;
                        let _e375 = liquid;
                        micron = mix(_e362, _e374, vec2(_e375));
                    }
                }
            }
        }
    }
    let _e378 = grWeather;
    if (_e378.x > 0.01f) {
        {
            let _e382 = px;
            let _e383 = dst;
            let _e384 = rainRings(_e382, _e383);
            rings = _e384;
            let _e386 = micron;
            let _e387 = rings;
            let _e388 = seaCover;
            let _e391 = planet;
            let _e394 = lakeCover();
            if ((_e388 > 0.5f) || ((_e391 == 25f) && (_e394 > 0.5f))) {
                local_20 = 1f;
            } else {
                local_20 = 0.11f;
            }
            let _e402 = local_20;
            micron = (_e386 + (_e387 * _e402));
        }
    }
    let _e405 = normal_1;
    let _e406 = depth_1;
    let _e407 = micron;
    let _e409 = vEast_1;
    let _e411 = micron;
    let _e413 = vNorth_1;
    normal_1 = normalize((_e405 + (_e406 * ((_e407.x * _e409) + (_e411.y * _e413)))));
    let _e421 = splashWave;
    let _e425 = vTerrainWorld_1;
    let _e426 = vTerrainWorld_1;
    if ((_e421.y > 0f) && (dot(_e425, _e426) < 1024f)) {
        {
            let _e431 = vTerrainWorld_1;
            let _e432 = direction;
            let _e433 = vTerrainWorld_1;
            let _e434 = direction;
            lateral = (_e431 - (_e432 * dot(_e433, _e434)));
            let _e439 = lateral;
            radius_5 = length(_e439);
            let _e442 = radius_5;
            let _e443 = rough_9;
            let _e444 = speck_4;
            let _e445 = waves_4;
            let _e446 = splashRings(_e442, _e443, _e444, _e445);
            rings_1 = _e446;
            let _e448 = viewMatrix;
            let _e458 = lateral;
            let _e461 = radius_5;
            radial = ((mat3x3<f32>(_e448[0].xyz, _e448[1].xyz, _e448[2].xyz) * _e458) / vec3(max(0.01f, _e461)));
            let _e466 = normal_1;
            let _e467 = radial;
            let _e468 = rings_1;
            normal_1 = normalize((_e466 + (_e467 * _e468.x)));
            let _e473 = rings_1;
            contactFoam = _e473.y;
        }
    }
    let _e478 = normal_1;
    let _e479 = viewMatrix;
    let _e480 = inverseTransformDirection(_e478, _e479);
    lightingNormal = _e480;
    let _e482 = vViewPosition_1;
    let _e483 = viewMatrix;
    let _e484 = inverseTransformDirection(_e482, _e483);
    toEye = _e484;
    let _e486 = vNormal_1;
    let _e487 = dpdx(_e486);
    let _e489 = vNormal_1;
    let _e490 = pv_dFdy_2(_e489);
    dxy = max(abs(_e487), abs(_e490));
    let _e495 = roughnessFactor;
    let _e497 = dxy;
    let _e499 = dxy;
    let _e501 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e495) + max(_e497.x, max(_e499.y, _e501.z))), 0.0525f, 1f);
    let _e509 = totalEmissiveRadiance;
    let _e510 = surfaceWorld_1;
    let _e511 = lightingNormal;
    let _e512 = toEye;
    let _e513 = diffuseColor;
    let _e515 = roughnessFactor;
    let _e516 = terrainProperties;
    let _e518 = terrainLighting(_e510, _e511, _e512, _e513.xyz, _e515, _e516.y);
    outgoingLight = (_e509 + _e518);
    let _e521 = vTerrainWorld_1;
    let _e522 = cameraPosition;
    dist_9 = length((_e521 - _e522));
    let _e526 = planet;
    if (_e526 == 0f) {
        let _e530 = dist_9;
        local_21 = (1f - exp((-(_e530) * 0.000059f)));
    } else {
        let _e537 = dist_9;
        local_21 = (1f - exp((-(_e537) * 0.000003f)));
    }
    let _e544 = local_21;
    scale_2 = _e544;
    let _e546 = planet;
    if (_e546 == 3f) {
        local_22 = vec3<f32>(0.28f, 0.158f, 0.085f);
    } else {
        local_22 = vec3<f32>(0.135f, 0.137f, 0.16f);
    }
    let _e558 = local_22;
    haze = _e558;
    let _e560 = planet;
    if (_e560 == 0f) {
        {
            let _e569 = grDay;
            let _e571 = grDay;
            haze = (vec3<f32>(0.266f, 0.393f, 0.591f) * (0.011f + ((0.989f * _e569) * _e571)));
            let _e575 = outgoingLight;
            let _e579 = grDay;
            let _e584 = dist_9;
            outgoingLight = (_e575 * (1f - ((0.69f * (1f - _e579)) * smoothstep(80f, 3150f, _e584))));
        }
    }
    let _e589 = planet;
    if (_e589 >= 20f) {
        {
            let _e592 = sunVec;
            let _e593 = direction;
            sunH = dot(_e592, _e593);
            let _e601 = sunH;
            day_2 = (0.055f + (0.945f * smoothstep(-0.215f, 0.26f, (_e601 + 0.085f))));
            let _e609 = vTerrainWorld_1;
            let _e610 = cameraPosition;
            let _e613 = sunVec;
            towards = max(0f, dot(normalize((_e609 - _e610)), _e613));
            let _e617 = hazeColor;
            let _e618 = day_2;
            let _e622 = towards;
            haze = ((_e617 * _e618) * (0.74f + (0.37f * pow(_e622, 4f))));
            let _e629 = dist_9;
            let _e631 = fogDensity;
            scale_2 = (1f - exp((-(_e629) * _e631)));
            let _e635 = planet;
            let _e638 = planet;
            if ((_e635 == 24f) || (_e638 == 25f)) {
                {
                    let _e642 = outgoingLight;
                    let _e643 = diffuseColor;
                    let _e645 = haze;
                    outgoingLight = (_e642 + ((_e643.xyz * _e645) * 0.21f));
                }
            }
            let _e650 = planet;
            let _e653 = coast;
            let _e655 = planet;
            let _e659 = planet;
            if ((_e650 == 25f) || ((!(_e653) && (_e655 >= 28f)) && (_e659 != 30f))) {
                {
                    let _e664 = normal_1;
                    let _e665 = viewMatrix;
                    let _e666 = inverseTransformDirection(_e664, _e665);
                    N_2 = _e666;
                    let _e668 = cameraPosition;
                    let _e669 = vTerrainWorld_1;
                    V_2 = normalize((_e668 - _e669));
                    let _e673 = V_2;
                    let _e675 = N_2;
                    R = reflect(-(_e673), _e675);
                    let _e681 = N_2;
                    let _e682 = V_2;
                    f = (0.038f + (0.962f * pow((1f - clamp(dot(_e681, _e682), 0f, 1f)), 5f)));
                    let _e693 = haze;
                    let _e695 = haze;
                    let _e698 = R;
                    let _e699 = direction;
                    sky = mix(_e693, (0.19f * _e695), vec3(pow(max(0f, dot(_e698, _e699)), 0.41f)));
                    let _e707 = sky;
                    let _e708 = planet;
                    if (_e708 == 25f) {
                        local_23 = vec3<f32>(0.69f, 0.42f, 0.13f);
                    } else {
                        local_23 = vec3<f32>(0.728f, 0.802f, 0.92f);
                    }
                    let _e720 = local_23;
                    let _e722 = R;
                    let _e723 = sunVec;
                    let _e729 = day_2;
                    sky = (_e707 + ((_e720 * pow(max(0f, dot(_e722, _e723)), 39f)) * _e729));
                    let _e732 = vTerrainWorld_1;
                    let _e733 = direction;
                    let _e734 = vTerrainWorld_1;
                    let _e735 = direction;
                    range = length((_e732 - (_e733 * dot(_e734, _e735))));
                    let _e741 = range;
                    let _e751 = range;
                    let _e755 = tClock;
                    let _e758 = waves_4;
                    wake = (exp((-(abs((_e741 - 6.94f))) * 0.31f)) * smoothstep(0.12f, 1f, sin((((_e751 * 4.2f) - (1.6f * _e755)) + (_e758 * 0.86f)))));
                    let _e766 = sky;
                    let _e767 = planet;
                    if (_e767 == 25f) {
                        local_24 = vec3<f32>(0.58f, 0.307f, 0.136f);
                    } else {
                        local_24 = vec3<f32>(0.75f, 0.843f, 0.98f);
                    }
                    let _e779 = local_24;
                    let _e780 = wake;
                    let _e782 = floating;
                    let _e784 = day_2;
                    sky = (_e766 + (((_e779 * _e780) * _e782) * _e784));
                    let _e787 = sky;
                    let _e792 = contactFoam;
                    let _e796 = day_2;
                    sky = (_e787 + ((vec3<f32>(0.82f, 0.77f, 0.59f) * _e792) * (0.4f + (0.6f * _e796))));
                    let _e801 = outgoingLight;
                    let _e802 = outgoingLight;
                    let _e805 = sky;
                    let _e806 = f;
                    let _e809 = lakeCover();
                    outgoingLight = mix(_e801, ((_e802 * 0.18f) + (_e805 * _e806)), vec3(_e809));
                }
            }
            let _e812 = vTerrainWorld_1;
            let _e813 = direction;
            let _e814 = vTerrainWorld_1;
            let _e815 = direction;
            contact = length((_e812 - (_e813 * dot(_e814, _e815))));
            let _e821 = outgoingLight;
            let _e827 = contact;
            let _e834 = vTerrainWorld_1;
            outgoingLight = (_e821 * (1f - ((0.41f * (1f - smoothstep(2f, 8f, _e827))) * (1f - smoothstep(10f, 17f, length(_e834))))));
            let _e841 = planet;
            if (_e841 == 30f) {
                let _e844 = outgoingLight;
                let _e849 = px;
                let _e850 = molten(_e849);
                outgoingLight = (_e844 + (vec3<f32>(3.21f, 0.34f, 0.031f) * _e850));
            }
        }
    } else {
        let _e853 = planet;
        if (_e853 >= 11f) {
            {
                let _e856 = sunVec;
                let _e857 = direction;
                lightHeight = dot(_e856, _e857);
                let _e865 = lightHeight;
                day_3 = (0.07f + (0.93f * smoothstep(-0.16f, 0.19f, (_e865 + 0.065f))));
                let _e872 = lightHeight;
                dawn = exp((-(abs((_e872 + 0.052f))) * 6f));
                let _e882 = vTerrainWorld_1;
                let _e883 = cameraPosition;
                let _e886 = sunVec;
                towards_1 = max(0f, dot(normalize((_e882 - _e883)), _e886));
                let _e890 = planet;
                if (_e890 == 11f) {
                    local_25 = vec3<f32>(0.164f, 0.35f, 0.47f);
                } else {
                    local_25 = vec3<f32>(0.61f, 0.306f, 0.147f);
                }
                let _e902 = local_25;
                tint_1 = _e902;
                let _e904 = tint_1;
                let _e905 = day_3;
                let _e911 = dawn;
                let _e914 = towards_1;
                haze = ((_e904 * _e905) + ((vec3<f32>(0.38f, 0.112f, 0.021f) * _e911) * (0.36f + (_e914 * 0.64f))));
                let _e921 = dist_9;
                let _e923 = planet;
                if (_e923 == 11f) {
                    local_26 = 0.00012f;
                } else {
                    local_26 = 0.000103f;
                }
                let _e929 = local_26;
                scale_2 = (1f - exp((-(_e921) * _e929)));
            }
        }
    }
    let _e933 = seaCover;
    if (_e933 > 0f) {
        {
            let _e936 = outgoingLight;
            beach = _e936;
            let _e938 = normal_1;
            let _e939 = viewMatrix;
            let _e940 = inverseTransformDirection(_e938, _e939);
            N_3 = _e940;
            let _e942 = cameraPosition;
            let _e943 = vTerrainWorld_1;
            V_3 = normalize((_e942 - _e943));
            let _e947 = V_3;
            let _e949 = N_3;
            R_1 = reflect(-(_e947), _e949);
            let _e955 = N_3;
            let _e956 = V_3;
            fresnel = (0.022f + (0.978f * pow((1f - clamp(dot(_e955, _e956), 0f, 1f)), 5f)));
            let _e970 = sunVec;
            let _e971 = direction;
            dlight = smoothstep(-0.18f, 0.18f, dot(_e970, _e971));
            let _e976 = R_1;
            let _e977 = direction;
            zenith = max(0f, dot(_e976, _e977));
            let _e989 = zenith;
            let _e996 = dlight;
            sky_1 = (mix(vec3<f32>(0.58f, 0.73f, 0.88f), vec3<f32>(0.056f, 0.191f, 0.43f), vec3(pow(_e989, 0.45f))) * (0.063f + (0.937f * _e996)));
            let _e1001 = sea;
            if (_e1001 < 1.5f) {
                {
                    let _e1005 = R_1;
                    let _e1006 = sunVec;
                    glint_1 = max(0f, dot(_e1005, _e1006));
                    let _e1013 = zenith;
                    low = (1f - smoothstep(0f, 0.37f, _e1013));
                    let _e1019 = waves_4;
                    let _e1023 = rough_9;
                    cloud = ((0.61f + (0.26f * _e1019)) + (0.24f * _e1023));
                    let _e1027 = sky_1;
                    let _e1036 = cloud;
                    let _e1038 = grWeather;
                    sky_1 = (_e1027 * mix(vec3<f32>(0.56f, 0.78f, 0.85f), (vec3<f32>(0.46f, 0.51f, 0.56f) * _e1036), vec3(_e1038.y)));
                    let _e1043 = sky_1;
                    let _e1048 = glint_1;
                    let _e1052 = dlight;
                    let _e1055 = grWeather;
                    sky_1 = (_e1043 + (((vec3<f32>(0.21f, 0.21f, 0.17f) * pow(_e1048, 13f)) * _e1052) * (1f - _e1055.y)));
                    let _e1060 = fresnel;
                    let _e1063 = cloud;
                    let _e1067 = low;
                    fresnel = (_e1060 * ((0.72f + (0.25f * _e1063)) - (0.37f * _e1067)));
                    let _e1073 = waves_4;
                    let _e1077 = vRidge_1;
                    body = ((0.46f + (0.47f * _e1073)) + (0.36f * _e1077));
                    let _e1081 = outgoingLight;
                    let _e1086 = body;
                    let _e1090 = dlight;
                    outgoingLight = mix(_e1081, ((vec3<f32>(0.004f, 0.075f, 0.098f) * _e1086) * (0.06f + (0.94f * _e1090))), vec3(0.54f));
                }
            }
            let _e1097 = sea;
            if (_e1097 > 1.5f) {
                {
                    let _e1100 = sunVec;
                    let _e1101 = direction;
                    sunH_1 = dot(_e1100, _e1101);
                    let _e1107 = sunH_1;
                    dlight = smoothstep(-0.33f, 0.25f, (_e1107 + 0.07f));
                    let _e1111 = haze;
                    let _e1120 = dlight;
                    let _e1124 = zenith;
                    sky_1 = mix((_e1111 * 0.83f), (vec3<f32>(0.024f, 0.081f, 0.159f) * (0.1f + (0.9f * _e1120))), vec3(pow(_e1124, 0.67f)));
                    let _e1129 = R_1;
                    let _e1130 = sunVec;
                    phase_1 = length((_e1129 - _e1130));
                    let _e1134 = phase_1;
                    disk = exp((-(abs((_e1134 - 0.432f))) * 39f));
                    let _e1144 = R_1;
                    let _e1145 = sunVec;
                    glare = pow(max(0f, dot(_e1144, _e1145)), 9f);
                    let _e1151 = sky_1;
                    let _e1156 = disk;
                    let _e1160 = glare;
                    let _e1164 = dlight;
                    let _e1168 = waves_4;
                    sky_1 = (_e1151 + (((vec3<f32>(0.95f, 0.535f, 0.24f) * ((_e1156 * 2.55f) + (0.21f * _e1160))) * _e1164) * (0.43f + (0.75f * _e1168))));
                    let _e1173 = fresnel;
                    let _e1176 = rough_9;
                    fresnel = (_e1173 * (0.79f + (0.16f * _e1176)));
                }
            }
            let _e1180 = outgoingLight;
            let _e1183 = sky_1;
            let _e1184 = fresnel;
            outgoingLight = mix((_e1180 * 0.63f), _e1183, vec3(_e1184));
            let _e1187 = sea;
            if (_e1187 > 1.5f) {
                {
                    let _e1192 = vRidge_1;
                    let _e1193 = waves_4;
                    white_1 = smoothstep(0.84f, 0.989f, (_e1192 + (_e1193 * 0.08f)));
                    let _e1199 = px;
                    let _e1205 = tClock;
                    let _e1208 = sand(((_e1199 * 0.36f) + (vec2<f32>(0.031f, 0.47f) * _e1205)));
                    s_1 = _e1208;
                    let _e1211 = s_1;
                    let _e1214 = rough_9;
                    let _e1218 = speck_4;
                    bubbles_1 = (((0.61f * _e1211) + (0.23f * _e1214)) + (0.16f * _e1218));
                    let _e1224 = bubbles_1;
                    froth_1 = smoothstep(0.46f, 0.693f, _e1224);
                    let _e1229 = vRidge_1;
                    let _e1231 = rough_9;
                    let _e1235 = speck_4;
                    spray = smoothstep(0.71f, 0.96f, ((_e1229 + (0.18f * _e1231)) + (0.14f * _e1235)));
                    let _e1240 = outgoingLight;
                    let _e1245 = white_1;
                    let _e1246 = froth_1;
                    let _e1249 = spray;
                    let _e1255 = dlight;
                    outgoingLight = (_e1240 + ((vec3<f32>(0.365f, 0.577f, 0.706f) * ((_e1245 * _e1246) + (0.057f * _e1249))) * (0.08f + (0.92f * _e1255))));
                    let _e1260 = px;
                    let _e1261 = dlight;
                    let _e1262 = dist_9;
                    let _e1263 = tidalFace(_e1260, _e1261, _e1262);
                    wall = _e1263;
                    let _e1265 = outgoingLight;
                    let _e1266 = wall;
                    let _e1268 = wall;
                    outgoingLight = mix(_e1265, _e1266.xyz, vec3(_e1268.w));
                    let _e1272 = scale_2;
                    let _e1275 = wall;
                    scale_2 = (_e1272 * (1f - (0.61f * _e1275.w)));
                }
            }
            let _e1280 = sea;
            if (_e1280 < 1.5f) {
                {
                    let _e1283 = px;
                    let _e1284 = rough_9;
                    let _e1285 = speck_4;
                    let _e1286 = waves_4;
                    let _e1287 = dist_9;
                    let _e1288 = whiteWater(_e1283, _e1284, _e1285, _e1286, _e1287);
                    white_2 = _e1288;
                    let _e1290 = outgoingLight;
                    let _e1295 = vRidge_1;
                    let _e1296 = vRidge_1;
                    let _e1298 = vRidge_1;
                    let _e1301 = dlight;
                    outgoingLight = (_e1290 + ((vec3<f32>(0.012f, 0.083f, 0.074f) * ((_e1295 * _e1296) * _e1298)) * _e1301));
                    let _e1304 = outgoingLight;
                    let _e1311 = dlight;
                    let _e1315 = white_2;
                    outgoingLight = mix(_e1304, (vec3<f32>(0.72f, 0.855f, 0.886f) * (0.073f + (0.927f * _e1311))), vec3(_e1315));
                    let _e1318 = outgoingLight;
                    let _e1323 = R_1;
                    let _e1324 = sunVec;
                    let _e1331 = dlight;
                    let _e1335 = grWeather;
                    outgoingLight = (_e1318 + (((vec3<f32>(3.63f, 3.38f, 2.69f) * pow(max(dot(_e1323, _e1324), 0f), 200f)) * _e1331) * (1f - (0.86f * _e1335.y))));
                    let _e1341 = outgoingLight;
                    let _e1344 = grWeather;
                    outgoingLight = (_e1341 * (vec3(1f) - (_e1344.y * vec3<f32>(0.48f, 0.44f, 0.37f))));
                }
            }
            let _e1353 = vTerrainWorld_1;
            let _e1354 = direction;
            let _e1355 = vTerrainWorld_1;
            let _e1356 = direction;
            alongWater = (_e1353 - (_e1354 * dot(_e1355, _e1356)));
            let _e1361 = alongWater;
            range_1 = length(_e1361);
            let _e1364 = range_1;
            let _e1365 = sea;
            if (_e1365 > 1.5f) {
                local_27 = 0f;
            } else {
                let _e1369 = rough_9;
                let _e1374 = waves_4;
                local_27 = (((_e1369 - 0.5f) * 1.76f) + ((_e1374 - 0.5f) * 2.1f));
            }
            let _e1381 = local_27;
            contact_1 = (_e1364 + _e1381);
            let _e1384 = contact_1;
            let _e1388 = tClock;
            let _e1391 = rough_9;
            let _e1392 = sea;
            if (_e1392 > 1.5f) {
                local_28 = 7.4f;
            } else {
                local_28 = 3.9f;
            }
            let _e1398 = local_28;
            wave_1 = sin((((_e1384 * 3.1f) - (3.85f * _e1388)) + (_e1391 * _e1398)));
            let _e1403 = range_1;
            let _e1413 = wave_1;
            let _e1414 = speck_4;
            wake_1 = (exp((-(abs((_e1403 - 6.94f))) * 0.53f)) * smoothstep(0.24f, 1.04f, (_e1413 + (_e1414 * 0.71f))));
            let _e1421 = wake_1;
            let _e1422 = sea;
            if (_e1422 > 1.5f) {
                local_29 = 1f;
            } else {
                let _e1428 = waves_4;
                let _e1432 = rough_9;
                local_29 = ((0.13f + (0.59f * _e1428)) + (0.24f * _e1432));
            }
            let _e1436 = local_29;
            wake_1 = (_e1421 * _e1436);
            let _e1438 = outgoingLight;
            let _e1443 = wake_1;
            let _e1445 = floating;
            let _e1449 = dlight;
            outgoingLight = (_e1438 + (((vec3<f32>(0.21f, 0.32f, 0.38f) * _e1443) * _e1445) * (0.13f + (0.87f * _e1449))));
            let _e1454 = outgoingLight;
            let _e1461 = dlight;
            let _e1465 = contactFoam;
            outgoingLight = mix(_e1454, (vec3<f32>(0.59f, 0.79f, 0.84f) * (0.27f + (0.73f * _e1461))), vec3(_e1465));
            let _e1468 = coast;
            if _e1468 {
                let _e1469 = beach;
                let _e1470 = outgoingLight;
                let _e1471 = seaCover;
                outgoingLight = mix(_e1469, _e1470, vec3(_e1471));
            }
        }
    }
    let _e1474 = outgoingLight;
    let _e1475 = haze;
    let _e1476 = scale_2;
    let _e1477 = planet;
    if (_e1477 >= 20f) {
        local_30 = 0.96f;
    } else {
        local_30 = 0.76f;
    }
    let _e1483 = local_30;
    outgoingLight = mix(_e1474, _e1475, vec3((_e1476 * _e1483)));
    let _e1487 = grKind;
    if (_e1487 > 0.5f) {
        {
            let _e1490 = dist_9;
            let _e1491 = grFog;
            let _e1494 = grWeather;
            depth_2 = ((_e1490 * _e1491.w) * _e1494.y);
            let _e1499 = depth_2;
            curtain = (1f - exp(-(_e1499)));
            let _e1504 = grFog;
            let _e1508 = grDay;
            let _e1512 = grFlash;
            tint_2 = (_e1504.xyz * ((0.13f + (0.87f * _e1508)) + (0.29f * _e1512)));
            let _e1517 = outgoingLight;
            let _e1518 = tint_2;
            let _e1519 = curtain;
            outgoingLight = mix(_e1517, _e1518, vec3((_e1519 * 0.96f)));
            let _e1524 = outgoingLight;
            let _e1529 = grFlash;
            outgoingLight = (_e1524 + (vec3<f32>(0.051f, 0.065f, 0.091f) * _e1529));
        }
    }
    let _e1532 = grTerrain;
    let _e1535 = planet;
    if ((_e1532 == 3f) && (_e1535 == 0f)) {
        {
            let _e1539 = outgoingLight;
            let _e1540 = outgoingLight;
            let _e1545 = px;
            outgoingLight = mix(_e1539, (_e1540 * 0.63f), vec3(smoothstep(80f, 390f, length(_e1545))));
            let _e1550 = outgoingLight;
            let _e1551 = px;
            let _e1552 = dist_9;
            let _e1553 = streetLights(_e1551, _e1552);
            outgoingLight = (_e1550 + _e1553);
        }
    }
    let _e1555 = planet;
    if (_e1555 >= 20f) {
        let _e1561 = vTerrain_1;
        let _e1564 = extent;
        local_33 = (1f - smoothstep(0.62f, 0.98f, (length(_e1561.xz) / _e1564)));
    } else {
        let _e1568 = planet;
        if (_e1568 == 0f) {
            let _e1574 = dist_9;
            local_32 = (1f - smoothstep(4500f, 15500f, _e1574));
        } else {
            let _e1577 = planet;
            if (_e1577 >= 11f) {
                let _e1583 = dist_9;
                local_31 = (1f - smoothstep(10500f, 18600f, _e1583));
            } else {
                local_31 = 1f;
            }
            let _e1588 = local_31;
            local_32 = _e1588;
        }
        let _e1590 = local_32;
        local_33 = _e1590;
    }
    let _e1592 = local_33;
    localFade = _e1592;
    let _e1594 = planet;
    let _e1597 = sea;
    let _e1601 = grTerrain;
    let _e1604 = grTerrain;
    if (((_e1594 == 0f) && (_e1597 < 0.5f)) && ((_e1601 == 0f) || (_e1604 == 3f))) {
        {
            let _e1609 = grTerrain;
            if (_e1609 == 3f) {
                let _e1615 = dist_9;
                local_34 = (0.42f * smoothstep(2100f, 7800f, _e1615));
            } else {
                let _e1621 = dist_9;
                local_34 = (0.77f * smoothstep(610f, 3700f, _e1621));
            }
            let _e1625 = local_34;
            remote_1 = _e1625;
            let _e1627 = localFade;
            let _e1629 = remote_1;
            let _e1631 = grDay;
            let _e1636 = grWeather;
            localFade = (_e1627 * (1f - ((_e1629 * (1f - _e1631)) * (1f - (0.73f * _e1636.y)))));
        }
    }
    let _e1644 = diffuseColor;
    let _e1646 = fade;
    let _e1647 = localFade;
    diffuseColor.w = (_e1644.w * (_e1646 * _e1647));
    let _e1650 = outgoingLight;
    let _e1651 = diffuseColor;
    pv_fragColor = vec4<f32>(_e1650.x, _e1650.y, _e1650.z, _e1651.w);
    let _e1657 = grKind;
    if (_e1657 > 0.5f) {
        {
            let _e1661 = dist_9;
            let _e1663 = grFog;
            mist = (1f - exp((-(_e1661) * _e1663.w)));
            let _e1669 = pv_fragColor;
            let _e1671 = pv_fragColor;
            let _e1673 = grHaze;
            let _e1674 = mist;
            let _e1675 = mist;
            let _e1678 = mix(_e1671.xyz, _e1673, vec3((_e1674 * _e1675)));
            pv_fragColor.x = _e1678.x;
            pv_fragColor.y = _e1678.y;
            pv_fragColor.z = _e1678.z;
            return;
        }
    } else {
        return;
    }
}

fn main_1() {
    let _e140 = pv_uniforms;
    sea = _e140.pv_sea;
    let _e142 = pv_uniforms;
    coast = (_e142.pv_coast != 0u);
    let _e146 = pv_uniforms;
    tClock = _e146.pv_tClock;
    let _e148 = pv_uniforms;
    grWeather = _e148.pv_grWeather;
    let _e150 = pv_uniforms;
    patchOffset = _e150.pv_patchOffset;
    let _e152 = pv_uniforms;
    tideField = _e152.pv_tideField;
    let _e154 = pv_uniforms;
    planet = _e154.pv_planet;
    let _e156 = pv_uniforms;
    grFog = _e156.pv_grFog;
    let _e158 = pv_uniforms;
    grDay = _e158.pv_grDay;
    let _e160 = pv_uniforms;
    grTime = _e160.pv_grTime;
    let _e162 = pv_uniforms;
    grKind = _e162.pv_grKind;
    let _e164 = pv_uniforms;
    grTerrain = _e164.pv_grTerrain;
    let _e166 = pv_uniforms;
    grFlash = _e166.pv_grFlash;
    let _e168 = pv_uniforms;
    grMotion = _e168.pv_grMotion;
    let _e170 = pv_uniforms;
    grHaze = _e170.pv_grHaze;
    let _e172 = pv_uniforms;
    fade = _e172.pv_fade;
    let _e174 = pv_uniforms;
    groundTint = _e174.pv_groundTint;
    let _e176 = pv_uniforms;
    hazeColor = _e176.pv_hazeColor;
    let _e178 = pv_uniforms;
    fogDensity = _e178.pv_fogDensity;
    let _e180 = pv_uniforms;
    extent = _e180.pv_extent;
    let _e182 = pv_uniforms;
    anchor = _e182.pv_anchor;
    let _e184 = pv_uniforms;
    direction = _e184.pv_direction;
    let _e186 = pv_uniforms;
    sunVec = _e186.pv_sunVec;
    let _e188 = pv_uniforms;
    floating = _e188.pv_floating;
    let _e190 = pv_uniforms;
    splashWave = _e190.pv_splashWave;
    let _e192 = pv_uniforms;
    terrainColor = _e192.pv_terrainColor;
    let _e194 = pv_uniforms;
    terrainProperties = _e194.pv_terrainProperties;
    let _e196 = pv_uniforms;
    terrainShadowParams = _e196.pv_terrainShadowParams;
    let _e198 = pv_uniforms;
    terrainLightCounts = _e198.pv_terrainLightCounts;
    let _e200 = pv_uniforms;
    terrainAmbient = _e200.pv_terrainAmbient;
    let _e202 = pv_uniforms;
    terrainShadowMatrix = _e202.pv_terrainShadowMatrix;
    let _e209 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e209;
    let _e215 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e215;
    let _e221 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e221;
    let _e227 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e227;
    let _e233 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e233;
    let _e239 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e239;
    let _e245 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e245;
    let _e251 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e251;
    let _e257 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e257;
    let _e263 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e263;
    let _e269 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e269;
    let _e275 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e275;
    let _e281 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e281;
    let _e287 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e287;
    let _e293 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e293;
    let _e299 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e299;
    let _e305 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e305;
    let _e311 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e311;
    let _e317 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e317;
    let _e323 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e323;
    let _e329 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e329;
    let _e335 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e335;
    let _e341 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e341;
    let _e347 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e347;
    let _e353 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e353;
    let _e359 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e359;
    let _e365 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e365;
    let _e371 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e371;
    let _e377 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e377;
    let _e383 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e383;
    let _e389 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e389;
    let _e395 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e395;
    let _e401 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e401;
    let _e407 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e407;
    let _e413 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e413;
    let _e419 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e419;
    let _e425 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e425;
    let _e431 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e431;
    let _e432 = pv_uniforms;
    viewMatrix = _e432.pv_viewMatrix;
    let _e434 = pv_uniforms;
    cameraPosition = _e434.pv_cameraPosition;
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
    let _e218 = pv_fragColor;
    return FragmentOutput(_e218);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`terrainDatum`,type:`float`,size:1,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`normal`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`sea`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`coast`,type:`bool`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`bool`},{name:`tClock`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`patchOffset`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`tideField`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`tideForm`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:144,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:208,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:272,stride:48,columns:3,rows:3,kind:`float`},{name:`planet`,type:`float`,count:1,array:!1,offset:320,stride:4,columns:1,rows:1,kind:`float`},{name:`grFog`,type:`vec4`,count:1,array:!1,offset:336,stride:16,columns:1,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:352,stride:4,columns:1,rows:1,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:356,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:360,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:364,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:368,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:372,stride:4,columns:1,rows:1,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:384,stride:12,columns:1,rows:3,kind:`float`},{name:`fade`,type:`float`,count:1,array:!1,offset:396,stride:4,columns:1,rows:1,kind:`float`},{name:`groundTint`,type:`vec3`,count:1,array:!1,offset:400,stride:12,columns:1,rows:3,kind:`float`},{name:`hazeColor`,type:`vec3`,count:1,array:!1,offset:416,stride:12,columns:1,rows:3,kind:`float`},{name:`fogDensity`,type:`float`,count:1,array:!1,offset:428,stride:4,columns:1,rows:1,kind:`float`},{name:`extent`,type:`float`,count:1,array:!1,offset:432,stride:4,columns:1,rows:1,kind:`float`},{name:`anchor`,type:`vec3`,count:1,array:!1,offset:448,stride:12,columns:1,rows:3,kind:`float`},{name:`direction`,type:`vec3`,count:1,array:!1,offset:464,stride:12,columns:1,rows:3,kind:`float`},{name:`sunVec`,type:`vec3`,count:1,array:!1,offset:480,stride:12,columns:1,rows:3,kind:`float`},{name:`floating`,type:`float`,count:1,array:!1,offset:492,stride:4,columns:1,rows:1,kind:`float`},{name:`splashWave`,type:`vec3`,count:1,array:!1,offset:496,stride:12,columns:1,rows:3,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:560,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:576,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:592,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:656,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:784,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:880,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1264,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:1328,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:1344,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`stone`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`lunar`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`basins`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:9,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};