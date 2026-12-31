var e={label:`terrain-ocean`,vertex:`struct PeriluneUniforms {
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

    let _e105 = normal_1;
    objectNormal = _e105;
    vRidge = 0f;
    let _e110 = terrainDatum_1;
    let _e112 = objectNormal;
    vGround = vec2<f32>(_e110, clamp((1f - _e112.y), 0f, 1f));
    let _e119 = sea;
    let _e122 = coast;
    let _e123 = terrainDatum_1;
    if ((_e119 > 0.5f) || (_e122 && (_e123 < 0.012f))) {
        {
            let _e143 = position_1;
            let _e145 = patchOffset;
            spot = (_e143.xz + _e145);
            let _e148 = spot;
            let _e149 = a;
            let _e152 = tClock;
            let _e155 = spot;
            let _e156 = b;
            let _e159 = tClock;
            let _e162 = spot;
            let _e163 = c;
            let _e166 = tClock;
            phases = vec3<f32>((dot(_e148, _e149) + (1.815f * _e152)), (dot(_e155, _e156) - (2.39f * _e159)), (dot(_e162, _e163) + (3.34f * _e166)));
            let _e174 = position_1;
            decay = (1f - smoothstep(25f, 310f, length(_e174.xz)));
            let _e180 = phases;
            let _e187 = decay;
            elevation = (dot(sin(_e180), vec3<f32>(0.21f, 0.105f, 0.048f)) * _e187);
            let _e189 = phases;
            d = (cos(_e189) * vec3<f32>(0.21f, 0.105f, 0.048f));
            let _e197 = a;
            let _e198 = d;
            let _e201 = b;
            let _e202 = d;
            let _e206 = c;
            let _e207 = d;
            let _e211 = decay;
            slope = ((((_e197 * _e198.x) + (_e201 * _e202.y)) + (_e206 * _e207.z)) * _e211);
            let _e214 = sea;
            if (_e214 < 1.5f) {
                {
                    {
                        let _e221 = spot;
                        let _e222 = wave;
                        let _e224 = tClock;
                        x = (dot(_e221, _e222) + (_e224 * -1.1553916f));
                        let _e230 = x;
                        y = sin(_e230);
                        let _e236 = grWeather;
                        h = (0.275f * (0.82f + (1.55f * _e236.y)));
                        let _e245 = position_1;
                        reach = (1f - smoothstep(179f, 618f, length(_e245.xz)));
                        let _e252 = h;
                        stokes = (0.06806247f * _e252);
                        let _e255 = elevation;
                        let _e256 = h;
                        let _e257 = y;
                        let _e258 = stokes;
                        let _e260 = y;
                        let _e262 = y;
                        let _e269 = reach;
                        elevation = (_e255 + ((_e256 * (_e257 + (_e258 * (((2f * _e260) * _e262) - 1f)))) * _e269));
                        let _e272 = slope;
                        let _e273 = wave;
                        let _e274 = h;
                        let _e276 = x;
                        let _e281 = stokes;
                        let _e283 = y;
                        let _e287 = reach;
                        slope = (_e272 + ((((_e273 * _e274) * cos(_e276)) * (1f + ((4f * _e281) * _e283))) * _e287));
                        let _e290 = vRidge;
                        let _e294 = y;
                        let _e298 = reach;
                        vRidge = (_e290 + ((0.33f * (0.5f + (0.5f * _e294))) * _e298));
                    }
                    {
                        let _e305 = spot;
                        let _e306 = wave_1;
                        let _e308 = tClock;
                        x_1 = (dot(_e305, _e306) + (_e308 * -1.1696985f));
                        let _e314 = x_1;
                        y_1 = sin(_e314);
                        let _e320 = grWeather;
                        h_1 = (0.195f * (0.82f + (1.54f * _e320.y)));
                        let _e329 = position_1;
                        reach_1 = (1f - smoothstep(166f, 580f, length(_e329.xz)));
                        let _e336 = h_1;
                        stokes_1 = (0.06975851f * _e336);
                        let _e339 = elevation;
                        let _e340 = h_1;
                        let _e341 = y_1;
                        let _e342 = stokes_1;
                        let _e344 = y_1;
                        let _e346 = y_1;
                        let _e353 = reach_1;
                        elevation = (_e339 + ((_e340 * (_e341 + (_e342 * (((2f * _e344) * _e346) - 1f)))) * _e353));
                        let _e356 = slope;
                        let _e357 = wave_1;
                        let _e358 = h_1;
                        let _e360 = x_1;
                        let _e365 = stokes_1;
                        let _e367 = y_1;
                        let _e371 = reach_1;
                        slope = (_e356 + ((((_e357 * _e358) * cos(_e360)) * (1f + ((4f * _e365) * _e367))) * _e371));
                        let _e374 = vRidge;
                        let _e378 = y_1;
                        let _e382 = reach_1;
                        vRidge = (_e374 + ((0.21f * (0.5f + (0.5f * _e378))) * _e382));
                    }
                    {
                        let _e389 = spot;
                        let _e390 = wave_2;
                        let _e392 = tClock;
                        x_2 = (dot(_e389, _e390) + (_e392 * -1.1076152f));
                        let _e398 = x_2;
                        y_2 = sin(_e398);
                        let _e404 = grWeather;
                        h_2 = (0.176f * (0.82f + (1.44f * _e404.y)));
                        let _e413 = position_1;
                        reach_2 = (1f - smoothstep(190f, 661f, length(_e413.xz)));
                        let _e420 = h_2;
                        stokes_2 = (0.06254998f * _e420);
                        let _e423 = elevation;
                        let _e424 = h_2;
                        let _e425 = y_2;
                        let _e426 = stokes_2;
                        let _e428 = y_2;
                        let _e430 = y_2;
                        let _e437 = reach_2;
                        elevation = (_e423 + ((_e424 * (_e425 + (_e426 * (((2f * _e428) * _e430) - 1f)))) * _e437));
                        let _e440 = slope;
                        let _e441 = wave_2;
                        let _e442 = h_2;
                        let _e444 = x_2;
                        let _e449 = stokes_2;
                        let _e451 = y_2;
                        let _e455 = reach_2;
                        slope = (_e440 + ((((_e441 * _e442) * cos(_e444)) * (1f + ((4f * _e449) * _e451))) * _e455));
                        let _e458 = vRidge;
                        let _e462 = y_2;
                        let _e466 = reach_2;
                        vRidge = (_e458 + ((0.17f * (0.5f + (0.5f * _e462))) * _e466));
                    }
                    {
                        let _e473 = spot;
                        let _e474 = wave_3;
                        let _e476 = tClock;
                        x_3 = (dot(_e473, _e474) + (_e476 * -1.3355745f));
                        let _e482 = x_3;
                        y_3 = sin(_e482);
                        let _e488 = grWeather;
                        h_3 = (0.138f * (0.82f + (1.52f * _e488.y)));
                        let _e497 = position_1;
                        reach_3 = (1f - smoothstep(158f, 549f, length(_e497.xz)));
                        let _e504 = h_3;
                        stokes_3 = (0.09094641f * _e504);
                        let _e507 = elevation;
                        let _e508 = h_3;
                        let _e509 = y_3;
                        let _e510 = stokes_3;
                        let _e512 = y_3;
                        let _e514 = y_3;
                        let _e521 = reach_3;
                        elevation = (_e507 + ((_e508 * (_e509 + (_e510 * (((2f * _e512) * _e514) - 1f)))) * _e521));
                        let _e524 = slope;
                        let _e525 = wave_3;
                        let _e526 = h_3;
                        let _e528 = x_3;
                        let _e533 = stokes_3;
                        let _e535 = y_3;
                        let _e539 = reach_3;
                        slope = (_e524 + ((((_e525 * _e526) * cos(_e528)) * (1f + ((4f * _e533) * _e535))) * _e539));
                        let _e542 = vRidge;
                        let _e546 = y_3;
                        let _e550 = reach_3;
                        vRidge = (_e542 + ((0.1f * (0.5f + (0.5f * _e546))) * _e550));
                    }
                    {
                        let _e558 = spot;
                        let _e559 = wave_4;
                        let _e561 = tClock;
                        x_4 = (dot(_e558, _e559) + (_e561 * 1.42868f));
                        let _e566 = x_4;
                        y_4 = sin(_e566);
                        let _e572 = grWeather;
                        h_4 = (0.14f * (0.82f + (1.48f * _e572.y)));
                        let _e581 = position_1;
                        reach_4 = (1f - smoothstep(148f, 512f, length(_e581.xz)));
                        let _e588 = h_4;
                        stokes_4 = (0.10406849f * _e588);
                        let _e591 = elevation;
                        let _e592 = h_4;
                        let _e593 = y_4;
                        let _e594 = stokes_4;
                        let _e596 = y_4;
                        let _e598 = y_4;
                        let _e605 = reach_4;
                        elevation = (_e591 + ((_e592 * (_e593 + (_e594 * (((2f * _e596) * _e598) - 1f)))) * _e605));
                        let _e608 = slope;
                        let _e609 = wave_4;
                        let _e610 = h_4;
                        let _e612 = x_4;
                        let _e617 = stokes_4;
                        let _e619 = y_4;
                        let _e623 = reach_4;
                        slope = (_e608 + ((((_e609 * _e610) * cos(_e612)) * (1f + ((4f * _e617) * _e619))) * _e623));
                        let _e626 = vRidge;
                        let _e630 = y_4;
                        let _e634 = reach_4;
                        vRidge = (_e626 + ((0.12f * (0.5f + (0.5f * _e630))) * _e634));
                    }
                    {
                        let _e642 = spot;
                        let _e643 = wave_5;
                        let _e645 = tClock;
                        x_5 = (dot(_e642, _e643) + (_e645 * -0.7880367f));
                        let _e651 = x_5;
                        y_5 = sin(_e651);
                        let _e657 = grWeather;
                        h_5 = (0.119f * (0.82f + (1.13f * _e657.y)));
                        let _e666 = position_1;
                        reach_5 = (1f - smoothstep(282f, 1421f, length(_e666.xz)));
                        let _e673 = h_5;
                        stokes_5 = (0.03166228f * _e673);
                        let _e676 = elevation;
                        let _e677 = h_5;
                        let _e678 = y_5;
                        let _e679 = stokes_5;
                        let _e681 = y_5;
                        let _e683 = y_5;
                        let _e690 = reach_5;
                        elevation = (_e676 + ((_e677 * (_e678 + (_e679 * (((2f * _e681) * _e683) - 1f)))) * _e690));
                        let _e693 = slope;
                        let _e694 = wave_5;
                        let _e695 = h_5;
                        let _e697 = x_5;
                        let _e702 = stokes_5;
                        let _e704 = y_5;
                        let _e708 = reach_5;
                        slope = (_e693 + ((((_e694 * _e695) * cos(_e697)) * (1f + ((4f * _e702) * _e704))) * _e708));
                        let _e711 = vRidge;
                        let _e715 = y_5;
                        let _e719 = reach_5;
                        vRidge = (_e711 + ((0.07f * (0.5f + (0.5f * _e715))) * _e719));
                    }
                    let _e722 = coast;
                    if _e722 {
                        {
                            let _e726 = terrainDatum_1;
                            weight = (1f - smoothstep(0f, 0.012f, _e726));
                            let _e730 = elevation;
                            let _e731 = weight;
                            elevation = (_e730 * _e731);
                            let _e733 = slope;
                            let _e734 = weight;
                            slope = (_e733 * _e734);
                            let _e736 = vRidge;
                            let _e737 = weight;
                            vRidge = (_e736 * _e737);
                        }
                    }
                }
            }
            let _e739 = sea;
            if (_e739 > 1.5f) {
                {
                    let _e742 = tideField;
                    let _e744 = tideField;
                    let _e746 = position_1;
                    angle = (_e742.w + dot(_e744.xyz, _e746));
                    let _e752 = angle;
                    basis = (0.5f + (0.5f * cos(_e752)));
                    let _e757 = basis;
                    let _e758 = tideForm;
                    vRidge = pow(_e757, _e758.y);
                    let _e761 = elevation;
                    let _e762 = tideForm;
                    let _e764 = vRidge;
                    let _e766 = tideForm;
                    elevation = (_e761 + ((_e762.x * _e764) - _e766.z));
                    let _e770 = slope;
                    let _e773 = angle;
                    let _e776 = tideField;
                    let _e779 = tideForm;
                    let _e782 = tideForm;
                    let _e785 = basis;
                    let _e786 = tideForm;
                    slope = (_e770 + (((((-0.5f * sin(_e773)) * _e776.xz) * _e779.x) * _e782.y) * pow(_e785, (_e786.y - 1f))));
                    let _e793 = slope;
                    let _e794 = objectNormal;
                    slope = (_e793 - _e794.xz);
                }
            }
            let _e797 = slope;
            let _e801 = slope;
            objectNormal = normalize(vec3<f32>(-(_e797.x), 1f, -(_e801.y)));
        }
    }
    let _e806 = position_1;
    transformed = _e806;
    let _e809 = transformed;
    let _e811 = elevation;
    transformed.y = (_e809.y + _e811);
    let _e813 = transformed;
    vTerrain = _e813;
    let _e814 = normalMatrix;
    vEast = (_e814 * vec3<f32>(1f, 0f, 0f));
    let _e820 = normalMatrix;
    vNorth = (_e820 * vec3<f32>(0f, 0f, -1f));
    let _e827 = modelMatrix;
    let _e828 = transformed;
    vTerrainWorld = (_e827 * vec4<f32>(_e828.x, _e828.y, _e828.z, 1f)).xyz;
    let _e836 = transformed;
    localPosition = vec4<f32>(_e836.x, _e836.y, _e836.z, 1f);
    surfaceColor = vec3(1f);
    let _e845 = modelViewMatrix;
    let _e846 = localPosition;
    projectedPosition = (_e845 * _e846);
    let _e849 = normalMatrix;
    let _e850 = objectNormal;
    vNormal = normalize((_e849 * _e850));
    let _e853 = projectedPosition;
    vViewPosition = -(_e853.xyz);
    let _e856 = modelMatrix;
    let _e857 = localPosition;
    surfaceWorld = (_e856 * _e857).xyz;
    let _e861 = projectionMatrix;
    let _e862 = projectedPosition;
    gl_Position = (_e861 * _e862);
    return;
}

fn main_1() {
    let _e106 = pv_uniforms;
    sea = _e106.pv_sea;
    let _e108 = pv_uniforms;
    coast = (_e108.pv_coast != 0u);
    let _e112 = pv_uniforms;
    tClock = _e112.pv_tClock;
    let _e114 = pv_uniforms;
    grWeather = _e114.pv_grWeather;
    let _e116 = pv_uniforms;
    patchOffset = _e116.pv_patchOffset;
    let _e118 = pv_uniforms;
    tideField = _e118.pv_tideField;
    let _e120 = pv_uniforms;
    tideForm = _e120.pv_tideForm;
    let _e122 = pv_uniforms;
    modelMatrix = _e122.pv_modelMatrix;
    let _e124 = pv_uniforms;
    modelViewMatrix = _e124.pv_modelViewMatrix;
    let _e126 = pv_uniforms;
    projectionMatrix = _e126.pv_projectionMatrix;
    let _e128 = pv_uniforms;
    normalMatrix = _e128.pv_normalMatrix;
    pv_main();
    let _e131 = gl_Position;
    let _e133 = gl_Position;
    gl_Position.z = ((_e131.z + _e133.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) terrainDatum: f32, @location(1) position: vec3<f32>, @location(2) normal: vec3<f32>) -> VertexOutput {
    terrainDatum_1 = terrainDatum;
    position_1 = position;
    normal_1 = normal;
    main_1();
    let _e136 = vGround;
    let _e138 = vEast;
    let _e140 = vNorth;
    let _e142 = vTerrain;
    let _e144 = vTerrainWorld;
    let _e146 = vRidge;
    let _e148 = vNormal;
    let _e150 = vViewPosition;
    let _e152 = surfaceWorld;
    let _e154 = surfaceColor;
    let _e156 = gl_Position;
    return VertexOutput(_e136, _e138, _e140, _e142, _e144, _e146, _e148, _e150, _e152, _e154, _e156);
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

const planet: f32 = 0f;
const sea: f32 = 1f;
const coast: bool = false;

var<private> tClock: f32;
var<private> grWeather: vec4<f32>;
var<private> patchOffset: vec2<f32>;
var<private> tideField: vec4<f32>;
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
var pv_terrainShadowMap_texture: texture_depth_2d;
@group(0) @binding(4)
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
    let _e131 = value_1;
    let _e132 = dpdy(_e131);
    return -(_e132);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e131 = value_3;
    let _e132 = dpdy(_e131);
    return -(_e132);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e131 = value_5;
    let _e132 = dpdy(_e131);
    return -(_e132);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e131 = value_7;
    let _e132 = dpdy(_e131);
    return -(_e132);
}

fn grain(x: vec2<f32>) -> f32 {
    var x_1: vec2<f32>;

    x_1 = x;
    let _e134 = x_1;
    let _e138 = textureSample(pv_rocks_texture, pv_rocks_sampler, (_e134 / vec2(256f)));
    return _e138.x;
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
    let _e140 = splashWave;
    t = _e140.x;
    let _e143 = radius_1;
    let _e145 = rough_1;
    let _e151 = waves_1;
    r = ((_e143 + (0.91f * (_e145 - 0.5f))) + (1.4f * (_e151 - 0.5f)));
    let _e157 = r;
    let _e161 = t;
    front = ((_e157 - 5.67f) - (3.62f * _e161));
    let _e165 = r;
    let _e166 = splashWave;
    let _e170 = t;
    train = ((_e165 - _e166.z) - (1.6f * _e170));
    let _e176 = front;
    let _e178 = front;
    swell = exp(((-1.06f * _e176) * _e178));
    let _e184 = train;
    let _e186 = train;
    rush = exp(((-0.73f * _e184) * _e186));
    let _e191 = r;
    let _e196 = t;
    let _e200 = swell;
    wave = (sin(((1.48f * (_e191 - 5.67f)) - (3.81f * _e196))) * _e200);
    let _e204 = r;
    let _e205 = splashWave;
    let _e210 = t;
    let _e214 = rush;
    chop = (sin(((3.21f * (_e204 - _e205.z)) - (5.61f * _e210))) * _e214);
    let _e218 = rough_1;
    let _e221 = waves_1;
    let _e225 = speck_1;
    lip = (((0.41f * _e218) + (0.26f * _e221)) + (0.33f * _e225));
    let _e231 = lip;
    let _e233 = chop;
    let _e237 = wave;
    bubbles = smoothstep(0.35f, 0.68f, ((_e231 + (0.112f * _e233)) - (0.086f * _e237)));
    let _e245 = lip;
    let _e247 = wave;
    lace = (1f - smoothstep(0.06f, 0.22f, abs(((_e245 + (0.047f * _e247)) - 0.47f))));
    let _e259 = front;
    let _e263 = lip;
    fringe = (1f - smoothstep(0.1f, 0.51f, abs(((_e259 + 0.14f) + (0.94f * (_e263 - 0.49f))))));
    let _e273 = swell;
    let _e276 = rush;
    let _e279 = bubbles;
    let _e282 = lace;
    let _e284 = fringe;
    froth = ((((0.51f * _e273) + (0.39f * _e276)) * _e279) + ((0.57f * _e282) * _e284));
    let _e288 = splashWave;
    let _e291 = wave;
    let _e294 = chop;
    let _e297 = froth;
    return (_e288.y * vec2<f32>(((0.23f * _e291) + (0.13f * _e294)), _e297));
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
    let _e138 = p_1;
    let _e139 = scale_1;
    q = (_e138 * _e139);
    let _e142 = q;
    let _e150 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((floor(_e142) + vec2(0.5f)) / vec2(256f)));
    seed = _e150;
    let _e152 = q;
    let _e157 = seed;
    r_1 = ((fract(_e152) - vec2(0.5f)) - ((_e157.xy - vec2(0.5f)) * 0.51f));
    let _e166 = r_1;
    radius_2 = length(_e166);
    let _e169 = t_2;
    let _e170 = seed;
    phase = fract((_e169 + (_e170.z * 2f)));
    let _e177 = radius_2;
    let _e179 = phase;
    dist = (_e177 - (0.25f * _e179));
    let _e185 = phase;
    let _e190 = phase;
    amp = (smoothstep(0f, 0.13f, _e185) * (1f - smoothstep(0.19f, 1f, _e190)));
    let _e196 = dist;
    let _e201 = dist;
    let _e203 = dist;
    let _e207 = amp;
    ripple = ((sin((99f * _e196)) * exp(((-175f * _e201) * _e203))) * _e207);
    let _e210 = r_1;
    let _e211 = radius_2;
    let _e216 = ripple;
    let _e221 = radius_2;
    return (((_e210 / vec2(max(_e211, 0.001f))) * _e216) * (1f - smoothstep(0.19f, 0.254f, _e221)));
}

fn rainRings(p_2: vec2<f32>, dist_1: f32) -> vec2<f32> {
    var p_3: vec2<f32>;
    var dist_2: f32;
    var impact: f32;
    var local: f32;
    var t_3: f32;

    p_3 = p_2;
    dist_2 = dist_1;
    let _e136 = grWeather;
    let _e141 = dist_2;
    impact = (_e136.x * (1f - smoothstep(8f, 51f, _e141)));
    let _e146 = impact;
    if (_e146 < 0.01f) {
        return vec2(0f);
    }
    let _e151 = grTime;
    let _e152 = grKind;
    if (_e152 == 3f) {
        local = 1.15f;
    } else {
        local = 2.13f;
    }
    let _e158 = local;
    t_3 = (_e151 * _e158);
    let _e161 = p_3;
    let _e162 = t_3;
    let _e164 = ringlet(_e161, _e162, 1.14f);
    let _e165 = p_3;
    let _e169 = t_3;
    let _e173 = ringlet((_e165 + vec2(2.55f)), (_e169 * 1.24f), 2.1f);
    let _e177 = impact;
    return (((_e164 + _e173) * 0.29f) * _e177);
}

fn sand(xy: vec2<f32>) -> f32 {
    var xy_1: vec2<f32>;
    var r_2: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.71f, 1.26f), vec2<f32>(-1.26f, 1.71f));
    var h: f32;

    xy_1 = xy;
    let _e144 = xy_1;
    let _e145 = grain(_e144);
    h = (0.49f * _e145);
    let _e148 = r_2;
    let _e149 = xy_1;
    xy_1 = (_e148 * _e149);
    let _e151 = h;
    let _e153 = xy_1;
    let _e154 = grain(_e153);
    h = (_e151 + (0.25f * _e154));
    let _e157 = r_2;
    let _e158 = xy_1;
    xy_1 = (_e157 * _e158);
    let _e160 = h;
    let _e162 = xy_1;
    let _e163 = grain(_e162);
    h = (_e160 + (0.15f * _e163));
    let _e166 = r_2;
    let _e167 = xy_1;
    xy_1 = (_e166 * _e167);
    let _e169 = h;
    let _e171 = xy_1;
    let _e172 = grain(_e171);
    h = (_e169 + (0.074f * _e172));
    let _e175 = r_2;
    let _e176 = xy_1;
    xy_1 = (_e175 * _e176);
    let _e178 = h;
    let _e180 = xy_1;
    let _e181 = grain(_e180);
    return (_e178 + (0.036f * _e181));
}

fn grains(p_4: vec2<f32>) -> vec3<f32> {
    var p_5: vec2<f32>;

    p_5 = p_4;
    return vec3(0.5f);
}

fn streetLights(p_6: vec2<f32>, dist_3: f32) -> vec3<f32> {
    var p_7: vec2<f32>;
    var dist_4: f32;

    p_7 = p_6;
    dist_4 = dist_3;
    return vec3(0f);
}

fn lakeCover() -> f32 {
    return 1f;
}

fn molten(p_8: vec2<f32>) -> f32 {
    var p_9: vec2<f32>;

    p_9 = p_8;
    return 0f;
}

fn seaNormal(p_10: vec2<f32>) -> vec2<f32> {
    var p_11: vec2<f32>;
    var wind: vec2<f32>;
    var axes: mat2x2<f32>;
    var q_1: vec2<f32>;
    var flow: vec2<f32>;
    var longSea: vec2<f32>;
    var crossSea: vec2<f32>;
    var swell_1: vec2<f32>;
    var rough_2: vec2<f32>;
    var chop_1: vec2<f32>;
    var capillary: vec2<f32>;
    var slope: vec2<f32>;

    p_11 = p_10;
    let _e134 = tideField;
    wind = normalize((_e134.xz + vec2<f32>(0.00000001f, 0f)));
    let _e142 = wind;
    let _e143 = wind;
    let _e146 = wind;
    let _e148 = vec2<f32>(-(_e143.y), _e146.x);
    axes = mat2x2<f32>(vec2<f32>(_e142.x, _e142.y), vec2<f32>(_e148.x, _e148.y));
    let _e157 = p_11;
    let _e158 = axes;
    q_1 = (_e157 * _e158);
    let _e161 = tClock;
    let _e164 = tClock;
    flow = vec2<f32>(-(_e161), (0.08f * _e164));
    let _e168 = q_1;
    let _e173 = flow;
    let _e180 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e168 * vec2<f32>(0.007f, 0.008f)) + (_e173 * 0.027f)) / vec2(256f)));
    longSea = (_e180.xy - vec2(0.5f));
    let _e186 = q_1;
    let _e191 = q_1;
    let _e197 = flow;
    let _e204 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e186 + (vec2<f32>(0.4f, -0.79f) * _e191.yx)) * 0.018f) + (_e197 * 0.08f)) / vec2(256f)));
    crossSea = (_e204.zw - vec2(0.5f));
    let _e210 = q_1;
    let _e215 = flow;
    let _e219 = longSea;
    let _e223 = crossSea;
    let _e228 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((((_e210 * vec2<f32>(0.037f, 0.021f)) + (_e215 * 0.12f)) + (_e219 * 1.7f)) + _e223) / vec2(256f)));
    swell_1 = (_e228.yz - vec2(0.5f));
    let _e234 = q_1;
    let _e239 = flow;
    let _e243 = swell_1;
    let _e250 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e234 * vec2<f32>(0.21f, 0.089f)) + (_e239 * 0.46f)) + (_e243 * 1.2f)) / vec2(256f)));
    rough_2 = (_e250.xy - vec2(0.5f));
    let _e256 = q_1;
    let _e261 = flow;
    let _e265 = rough_2;
    let _e270 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e256 * vec2<f32>(1.71f, 0.89f)) + (_e261 * 1.11f)) + _e265) / vec2(256f)));
    chop_1 = (_e270.zw - vec2(0.5f));
    let _e276 = q_1;
    let _e281 = flow;
    let _e285 = chop_1;
    let _e290 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((((_e276 * vec2<f32>(8.9f, 5.1f)) + (_e281 * 3.4f)) + _e285) / vec2(256f)));
    capillary = (_e290.yz - vec2(0.5f));
    let _e297 = longSea;
    let _e300 = crossSea;
    let _e304 = swell_1;
    let _e308 = rough_2;
    let _e312 = chop_1;
    let _e316 = capillary;
    slope = ((((((0.143f * _e297) + (0.216f * _e300)) + (0.26f * _e304)) + (0.369f * _e308)) + (0.367f * _e312)) + (0.29f * _e316));
    let _e320 = axes;
    let _e321 = slope;
    return (_e320 * (_e321 * vec2<f32>(1f, 0.72f)));
}

fn whiteWater(p_12: vec2<f32>, rough_3: f32, speck_2: f32, waves_2: f32, dist_5: f32) -> f32 {
    var p_13: vec2<f32>;
    var rough_4: f32;
    var speck_3: f32;
    var waves_3: f32;
    var dist_6: f32;
    var wind_1: f32;
    var q_2: vec2<f32>;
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

    p_13 = p_12;
    rough_4 = rough_3;
    speck_3 = speck_2;
    waves_3 = waves_2;
    dist_6 = dist_5;
    let _e142 = grWeather;
    wind_1 = _e142.y;
    let _e153 = p_13;
    q_2 = (mat2x2<f32>(vec2<f32>(0.933f, -0.36f), vec2<f32>(0.36f, 0.933f)) * _e153);
    let _e156 = q_2;
    let _e161 = tClock;
    let _e165 = rough_4;
    crests = sin((((_e156.x * 0.1361f) - (1.155f * _e161)) + (0.41f * (_e165 - 0.5f))));
    let _e172 = q_2;
    let _e177 = tClock;
    let _e183 = waves_3;
    after = sin(((((_e172.x * 0.1361f) - (1.155f * _e177)) + 0.53f) + (0.74f * _e183)));
    let _e188 = q_2;
    let _e193 = tClock;
    drive = (_e188 - (vec2<f32>(1.51f, -0.47f) * _e193));
    let _e197 = drive;
    let _e205 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e197 * vec2<f32>(0.022f, 0.031f)) / vec2(256f)));
    packet = _e205.z;
    let _e208 = drive;
    let _e216 = textureSample(pv_rocks_texture, pv_rocks_sampler, ((_e208 * vec2<f32>(0.73f, 0.24f)) / vec2(256f)));
    broken = _e216.xy;
    let _e219 = drive;
    let _e224 = broken;
    let _e231 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e219 * vec2<f32>(3.21f, 0.97f)) + (_e224 * 1.72f)) / vec2(256f)));
    streak = _e231.y;
    let _e235 = vRidge_1;
    let _e240 = crests;
    lift = ((0.82f * _e235) + (0.18f * (0.5f + (0.5f * _e240))));
    let _e247 = broken;
    let _e251 = broken;
    let _e256 = rough_4;
    let _e260 = streak;
    let _e264 = speck_3;
    let _e268 = packet;
    breakage = ((((((0.35f * _e247.x) + (0.19f * _e251.y)) + (0.15f * _e256)) + (0.09f * _e260)) + (0.03f * _e264)) + (0.19f * _e268));
    let _e274 = lift;
    let _e276 = breakage;
    let _e282 = wind_1;
    lip_1 = smoothstep(0.765f, 0.921f, ((_e274 + (0.32f * (_e276 - 0.48f))) + (0.124f * _e282)));
    let _e289 = after;
    let _e293 = vRidge_1;
    retreat = (smoothstep(0.49f, 0.97f, _e289) * smoothstep(0.52f, 0.81f, _e293));
    let _e299 = breakage;
    let _e301 = wind_1;
    gaps = smoothstep(0.395f, 0.676f, (_e299 + (0.086f * _e301)));
    let _e310 = rough_4;
    let _e313 = streak;
    let _e317 = waves_3;
    fringe_1 = (1f - smoothstep(0.005f, 0.162f, abs(((((0.24f * _e310) + (0.59f * _e313)) + (0.17f * _e317)) - 0.41f))));
    let _e326 = lip_1;
    let _e329 = gaps;
    let _e333 = retreat;
    let _e334 = fringe_1;
    let _e336 = gaps;
    foam = ((_e326 * (0.14f + (0.68f * _e329))) + (((_e333 * _e334) * _e336) * 0.44f));
    let _e342 = foam;
    let _e345 = wind_1;
    let _e352 = dist_6;
    return ((_e342 * (0.53f + (0.47f * _e345))) * (1f - smoothstep(148f, 630f, _e352)));
}

fn tidalFace(p_14: vec2<f32>, day: f32, dist_7: f32) -> vec4<f32> {
    var p_15: vec2<f32>;
    var day_1: f32;
    var dist_8: f32;
    var mask: f32;
    var across: vec2<f32>;
    var q_3: vec2<f32>;
    var mip: f32;
    var eddy: vec3<f32>;
    var flow_1: vec3<f32>;
    var fall: vec3<f32>;
    var foam_1: vec3<f32>;
    var rill: f32;
    var line: f32;
    var white: f32;
    var plume: f32;
    var deep: vec3<f32> = vec3<f32>(0.0019f, 0.011f, 0.021f);
    var face: vec3<f32>;

    p_15 = p_14;
    day_1 = day;
    dist_8 = dist_7;
    let _e140 = vRidge_1;
    let _e144 = dist_8;
    mask = (smoothstep(0.031f, 0.28f, _e140) * smoothstep(80f, 315f, _e144));
    let _e148 = mask;
    if (_e148 < 0.001f) {
        return vec4(0f);
    }
    let _e153 = tideField;
    let _e156 = tideField;
    across = normalize((vec2<f32>(-(_e153.z), _e156.x) + vec2<f32>(0.00000001f, 0f)));
    let _e165 = p_15;
    let _e166 = across;
    let _e168 = vTerrain_1;
    q_3 = vec2<f32>(dot(_e165, _e166), (_e168.y * 2.53f));
    let _e175 = dist_8;
    mip = clamp(log2(max(0.01f, (_e175 * 0.00019f))), 0f, 2f);
    let _e184 = q_3;
    let _e193 = tClock;
    let _e199 = mip;
    let _e200 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, (((_e184 * vec2<f32>(0.004f, 0.006f)) + (vec2<f32>(0.008f, -0.013f) * _e193)) / vec2(256f)), _e199);
    eddy = _e200.xyz;
    let _e203 = q_3;
    let _e211 = tClock;
    let _e214 = eddy;
    let _e222 = mip;
    let _e223 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e203 * vec2<f32>(0.017f, 0.011f)) + (vec2<f32>(0.025f, 0.11f) * _e211)) + (_e214.xy * 1.72f)) / vec2(256f)), _e222);
    flow_1 = _e223.xyz;
    let _e226 = q_3;
    let _e234 = tClock;
    let _e237 = flow_1;
    let _e245 = mip;
    let _e246 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e226 * vec2<f32>(0.062f, 0.043f)) + (vec2<f32>(0.051f, 0.39f) * _e234)) + (_e237.yz * 2.7f)) / vec2(256f)), _e245);
    fall = _e246.xyz;
    let _e249 = q_3;
    let _e258 = tClock;
    let _e261 = fall;
    let _e269 = mip;
    let _e272 = textureSampleLevel(pv_rocks_texture, pv_rocks_sampler, ((((_e249 * vec2<f32>(0.185f, 0.146f)) + (vec2<f32>(-0.16f, 0.83f) * _e258)) + (_e261.xy * 2.2f)) / vec2(256f)), (_e269 + 0.25f));
    foam_1 = _e272.xyz;
    let _e275 = eddy;
    let _e277 = flow_1;
    let _e279 = fall;
    let _e281 = foam_1;
    rill = dot(vec4<f32>(_e275.z, _e277.x, _e279.z, _e281.x), vec4<f32>(0.17f, 0.33f, 0.32f, 0.18f));
    let _e291 = vRidge_1;
    let _e293 = rill;
    let _e299 = fall;
    line = ((_e291 + (0.38f * (_e293 - 0.5f))) + (0.07f * (_e299.y - 0.5f)));
    let _e308 = line;
    white = smoothstep(0.562f, 0.877f, _e308);
    let _e313 = rill;
    let _e315 = line;
    plume = smoothstep(0.42f, 0.745f, (_e313 + (0.15f * _e315)));
    let _e325 = deep;
    let _e330 = rill;
    let _e331 = rill;
    let _e333 = line;
    face = mix(_e325, vec3<f32>(0.018f, 0.117f, 0.145f), vec3(((_e330 * _e331) + (_e333 * 0.11f))));
    let _e340 = face;
    let _e345 = plume;
    let _e347 = plume;
    let _e349 = line;
    face = (_e340 + (((vec3<f32>(0.056f, 0.137f, 0.15f) * _e345) * _e347) * _e349));
    let _e352 = face;
    let _e359 = foam_1;
    let _e364 = white;
    let _e367 = plume;
    face = mix(_e352, (vec3<f32>(0.49f, 0.763f, 0.866f) * (0.58f + (0.92f * _e359.z))), vec3((_e364 * (0.66f + (0.34f * _e367)))));
    let _e373 = face;
    let _e376 = day_1;
    let _e379 = (_e373 * (0.08f + (0.92f * _e376)));
    let _e380 = mask;
    return vec4<f32>(_e379.x, _e379.y, _e379.z, _e380);
}

fn openWaterColor(p_16: vec2<f32>, silt: f32, grit: f32) -> vec3<f32> {
    var p_17: vec2<f32>;
    var silt_1: f32;
    var grit_1: f32;
    var chop_2: f32;
    var water: vec3<f32>;

    p_17 = p_16;
    silt_1 = silt;
    grit_1 = grit;
    let _e138 = p_17;
    let _e141 = tClock;
    let _e147 = silt_1;
    let _e150 = sand((((_e138 * 0.6f) + vec2<f32>((_e141 * 0.62f), 0f)) + vec2(_e147)));
    chop_2 = _e150;
    let _e160 = chop_2;
    water = mix(vec3<f32>(0.001f, 0.018f, 0.036f), vec3<f32>(0.009f, 0.082f, 0.14f), vec3(_e160));
    let _e164 = water;
    let _e171 = chop_2;
    let _e172 = grit_1;
    return (_e164 + (vec3<f32>(0.014f, 0.049f, 0.043f) * smoothstep(0.61f, 0.79f, (_e171 + (_e172 * 0.117f)))));
}

fn mixGround() -> vec3<f32> {
    var p_18: vec2<f32>;
    var local_1: vec2<f32>;
    var broad: vec2<f32>;
    var hill: f32;
    var crest: f32;
    var silt_2: f32;
    var grit_2: f32;
    var dust: f32;
    var col: vec3<f32>;
    var soil: f32;
    var local_2: f32;
    var local_3: f32;
    var local_4: f32;
    var overprint: f32;
    var soilGrain: f32;
    var local_5: f32;

    let _e132 = vTerrain_1;
    let _e134 = patchOffset;
    p_18 = (_e132.xz + _e134);
    if false {
        let _e140 = p_18;
        local_1 = _e140;
    } else {
        let _e141 = anchor;
        let _e143 = p_18;
        local_1 = (_e141.xz + _e143);
    }
    let _e146 = local_1;
    broad = _e146;
    let _e148 = broad;
    let _e151 = sand((_e148 * 0.013f));
    hill = _e151;
    let _e153 = broad;
    let _e157 = hill;
    let _e161 = sand(((_e153 * 0.0019f) + vec2((2.7f * _e157))));
    crest = _e161;
    let _e163 = p_18;
    let _e166 = hill;
    let _e171 = sand(((_e163 * 0.52f) + vec2((_e166 * 1.72f))));
    silt_2 = _e171;
    let _e173 = p_18;
    let _e176 = silt_2;
    let _e181 = sand(((_e173 * 7.8f) + vec2((_e176 * 0.67f))));
    grit_2 = _e181;
    let _e183 = p_18;
    let _e186 = grain((_e183 * 48f));
    dust = _e186;
    let _e188 = p_18;
    let _e189 = silt_2;
    let _e190 = grit_2;
    let _e191 = openWaterColor(_e188, _e189, _e190);
    col = _e191;
    let _e193 = col;
    let _e196 = silt_2;
    let _e200 = grit_2;
    let _e204 = dust;
    col = (_e193 * (((0.55f + (0.43f * _e196)) + (0.24f * _e200)) + (0.29f * _e204)));
    let _e208 = col;
    let _e213 = hill;
    let _e216 = grit_2;
    col = (_e208 * mix(0.48f, 1.05f, smoothstep(0.04f, 0.77f, ((_e213 * 0.38f) + (_e216 * 0.62f)))));
    if false {
        {
            let _e226 = p_18;
            let _e227 = grains(_e226);
            soil = clamp((_e227.z * 2.9f), 0.18f, 1.58f);
            let _e235 = grKind;
            if (_e235 > 0f) {
                local_4 = 0.56f;
            } else {
                if false {
                    local_3 = 0.49f;
                } else {
                    if false {
                        local_2 = 0.46f;
                    } else {
                        local_2 = 0.31f;
                    }
                    let _e249 = local_2;
                    local_3 = _e249;
                }
                let _e251 = local_3;
                local_4 = _e251;
            }
            let _e253 = local_4;
            overprint = _e253;
            let _e255 = soil;
            let _e256 = soil;
            let _e259 = overprint;
            let _e262 = grWeather;
            soilGrain = (mix((_e255 * _e256), 1f, _e259) * (1f - (_e262.x * 0.32f)));
            let _e269 = col;
            if coast {
                let _e270 = soilGrain;
                let _e272 = lakeCover();
                local_5 = mix(_e270, 1f, _e272);
            } else {
                let _e274 = soilGrain;
                local_5 = _e274;
            }
            let _e276 = local_5;
            col = (_e269 * _e276);
        }
    }
    let _e278 = col;
    return _e278;
}

fn inverseTransformDirection(vector: vec3<f32>, matrix: mat4x4<f32>) -> vec3<f32> {
    var vector_1: vec3<f32>;
    var matrix_1: mat4x4<f32>;

    vector_1 = vector;
    matrix_1 = matrix;
    let _e136 = vector_1;
    let _e142 = matrix_1;
    return normalize((vec4<f32>(_e136.x, _e136.y, _e136.z, 0f) * _e142).xyz);
}

fn terrainShadow(p_19: vec3<f32>, n: vec3<f32>) -> f32 {
    var p_20: vec3<f32>;
    var n_1: vec3<f32>;
    var projected: vec4<f32>;
    var q_4: vec3<f32>;
    var uv: vec2<f32>;
    var reference: f32;
    var size: vec2<i32>;
    var maximum: vec2<i32>;
    var centre: vec2<f32>;
    var zoom: f32;
    var shadow: f32 = 0f;
    var y: i32 = -1i;
    var x_2: i32;
    var tap: vec2<i32>;
    var stored: f32;

    p_20 = p_19;
    n_1 = n;
    let _e136 = terrainShadowParams;
    let _e140 = terrainProperties;
    if ((_e136.w < 0.5f) || (_e140.w < 0.5f)) {
        return 1f;
    }
    let _e146 = terrainShadowMatrix;
    let _e147 = p_20;
    let _e148 = n_1;
    let _e149 = terrainShadowParams;
    let _e152 = (_e147 + (_e148 * _e149.y));
    projected = (_e146 * vec4<f32>(_e152.x, _e152.y, _e152.z, 1f));
    let _e160 = projected;
    let _e162 = projected;
    q_4 = (_e160.xyz / vec3(_e162.w));
    let _e173 = q_4;
    uv = (vec2(0.5f) + (vec2<f32>(0.5f, -0.5f) * _e173.xy));
    let _e178 = projected;
    let _e182 = q_4;
    let _e187 = q_4;
    let _e192 = uv;
    let _e198 = uv;
    if (((((_e178.w <= 0f) || (_e182.z <= 0f)) || (_e187.z >= 1f)) || any((_e192 < vec2(0f)))) || any((_e198 > vec2(1f)))) {
        return 1f;
    }
    let _e205 = q_4;
    let _e207 = terrainShadowParams;
    reference = (_e205.z + _e207.x);
    let _e212 = textureDimensions(pv_terrainShadowMap_texture, 0i);
    size = vec2<i32>(_e212);
    let _e215 = size;
    maximum = (_e215 - vec2(1i));
    let _e220 = uv;
    let _e221 = size;
    centre = (_e220 * vec2<f32>(_e221));
    let _e226 = terrainShadowParams;
    zoom = max(0.58f, _e226.z);
    loop {
        let _e235 = y;
        if !((_e235 <= 1i)) {
            break;
        }
        x_2 = -1i;
        loop {
            let _e245 = x_2;
            if !((_e245 <= 1i)) {
                break;
            }
            {
                let _e252 = centre;
                let _e253 = zoom;
                let _e254 = x_2;
                let _e255 = y;
                let _e264 = maximum;
                tap = clamp(vec2<i32>((_e252 + (_e253 * vec2<f32>(f32(_e254), f32(_e255))))), vec2(0i), _e264);
                let _e267 = tap;
                let _e269 = terrainDepthLoad( _e267, 0i);
                stored = _e269.x;
                let _e272 = shadow;
                let _e273 = reference;
                let _e274 = stored;
                shadow = (_e272 + step(_e273, _e274));
            }
            continuing {
                let _e249 = x_2;
                x_2 = (_e249 + 1i);
            }
        }
        continuing {
            let _e239 = y;
            y = (_e239 + 1i);
        }
    }
    let _e277 = shadow;
    return (_e277 / 9f);
}

fn surfaceBRDF(n_2: vec3<f32>, v: vec3<f32>, l: vec3<f32>, color: vec3<f32>, rough_5: f32, metal: f32) -> vec3<f32> {
    var n_3: vec3<f32>;
    var v_1: vec3<f32>;
    var l_1: vec3<f32>;
    var color_1: vec3<f32>;
    var rough_6: f32;
    var metal_1: f32;
    var nl: f32;
    var nv: f32;
    var h_1: vec3<f32>;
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
    rough_6 = rough_5;
    metal_1 = metal;
    let _e145 = n_3;
    let _e146 = l_1;
    nl = max(0f, dot(_e145, _e146));
    let _e151 = n_3;
    let _e152 = v_1;
    nv = max(0.0001f, dot(_e151, _e152));
    let _e156 = l_1;
    let _e157 = v_1;
    h_1 = normalize((_e156 + _e157));
    let _e162 = n_3;
    let _e163 = h_1;
    nh = max(0f, dot(_e162, _e163));
    let _e167 = v_1;
    let _e168 = h_1;
    vh = clamp(dot(_e167, _e168), 0f, 1f);
    let _e174 = rough_6;
    let _e175 = rough_6;
    alpha = (_e174 * _e175);
    let _e178 = alpha;
    let _e179 = alpha;
    a2_ = (_e178 * _e179);
    let _e182 = nh;
    let _e183 = nh;
    let _e185 = a2_;
    d = (((_e182 * _e183) * (_e185 - 1f)) + 1f);
    let _e192 = a2_;
    let _e195 = d;
    let _e197 = d;
    D = (_e192 / max(0.0000001f, ((3.1415927f * _e195) * _e197)));
    let _e204 = nl;
    let _e205 = nv;
    let _e206 = nv;
    let _e209 = a2_;
    let _e212 = a2_;
    let _e216 = nv;
    let _e217 = nl;
    let _e218 = nl;
    let _e221 = a2_;
    let _e224 = a2_;
    G = (0.5f / max(0.000001f, ((_e204 * sqrt((((_e205 * _e206) * (1f - _e209)) + _e212))) + (_e216 * sqrt((((_e217 * _e218) * (1f - _e221)) + _e224))))));
    let _e234 = color_1;
    let _e235 = metal_1;
    f0_ = mix(vec3(0.04f), _e234, vec3(_e235));
    let _e239 = f0_;
    let _e241 = f0_;
    let _e245 = vh;
    F = (_e239 + ((vec3(1f) - _e241) * pow((1f - _e245), 5f)));
    let _e252 = nl;
    let _e253 = D;
    let _e254 = G;
    let _e256 = F;
    let _e258 = color_1;
    let _e260 = metal_1;
    return (_e252 * (((_e253 * _e254) * _e256) + (_e258 * ((1f - _e260) * 0.3183099f))));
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
    var local_6: f32;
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
    var q_5: f32;
    var decline: f32;
    var a: f32;

    world_1 = world;
    N_1 = N;
    V_1 = V;
    color_3 = color_2;
    rough_8 = rough_7;
    metal_3 = metal_2;
    let _e144 = terrainAmbient;
    indirect = _e144.xyz;
    loop {
        let _e149 = i;
        let _e150 = terrainLightCounts;
        if !((_e149 < i32(_e150.y))) {
            break;
        }
        {
            let _e158 = i;
            offset = (_e158 * 3i);
            let _e164 = N_1;
            let _e165 = offset;
            let _e167 = terrainHemisphere[_e165];
            up = (0.5f + (0.5f * dot(_e164, _e167.xyz)));
            let _e173 = indirect;
            let _e174 = offset;
            let _e178 = terrainHemisphere[(_e174 + 2i)];
            let _e180 = offset;
            let _e184 = terrainHemisphere[(_e180 + 1i)];
            let _e186 = up;
            indirect = (_e173 + mix(_e178.xyz, _e184.xyz, vec3(_e186)));
        }
        continuing {
            let _e155 = i;
            i = (_e155 + 1i);
        }
    }
    let _e190 = indirect;
    let _e191 = color_3;
    let _e194 = metal_3;
    light = ((_e190 * _e191) * ((1f - _e194) * 0.3183099f));
    loop {
        let _e202 = i_1;
        let _e203 = terrainLightCounts;
        if !((_e202 < i32(_e203.x))) {
            break;
        }
        {
            let _e211 = i_1;
            offset_1 = (_e211 * 2i);
            let _e215 = offset_1;
            let _e217 = terrainDirections[_e215];
            source = _e217;
            let _e219 = source;
            if (_e219.w > 0.5f) {
                let _e223 = world_1;
                let _e224 = N_1;
                let _e225 = terrainShadow(_e223, _e224);
                local_6 = _e225;
            } else {
                local_6 = 1f;
            }
            let _e228 = local_6;
            exposure = _e228;
            let _e230 = light;
            let _e231 = N_1;
            let _e232 = V_1;
            let _e233 = source;
            let _e235 = color_3;
            let _e236 = rough_8;
            let _e237 = metal_3;
            let _e238 = surfaceBRDF(_e231, _e232, _e233.xyz, _e235, _e236, _e237);
            let _e239 = offset_1;
            let _e243 = terrainDirections[(_e239 + 1i)];
            let _e246 = exposure;
            light = (_e230 + ((_e238 * _e243.xyz) * _e246));
        }
        continuing {
            let _e208 = i_1;
            i_1 = (_e208 + 1i);
        }
    }
    loop {
        let _e251 = i_2;
        let _e252 = terrainLightCounts;
        if !((_e251 < i32(_e252.z))) {
            break;
        }
        {
            let _e260 = i_2;
            offset_2 = (_e260 * 4i);
            let _e264 = offset_2;
            let _e266 = terrainLamps[_e264];
            source_1 = _e266;
            let _e268 = offset_2;
            let _e272 = terrainLamps[(_e268 + 1i)];
            emission = _e272;
            let _e274 = offset_2;
            let _e278 = terrainLamps[(_e274 + 2i)];
            axis = _e278;
            let _e280 = source_1;
            let _e282 = world_1;
            ray = (_e280.xyz - _e282);
            let _e286 = ray;
            distance_ = max(0.00001f, length(_e286));
            let _e290 = ray;
            let _e291 = distance_;
            L = (_e290 / vec3(_e291));
            let _e297 = distance_;
            let _e298 = emission;
            exposure_1 = (1f / max(0.01f, pow(_e297, _e298.w)));
            let _e304 = source_1;
            if (_e304.w > 0f) {
                {
                    let _e308 = distance_;
                    let _e309 = source_1;
                    q_5 = (_e308 / _e309.w);
                    let _e315 = q_5;
                    let _e316 = q_5;
                    let _e318 = q_5;
                    let _e320 = q_5;
                    decline = max(0f, (1f - (((_e315 * _e316) * _e318) * _e320)));
                    let _e325 = exposure_1;
                    let _e326 = decline;
                    let _e327 = decline;
                    exposure_1 = (_e325 * (_e326 * _e327));
                }
            }
            let _e330 = axis;
            if (_e330.w >= -1f) {
                {
                    let _e335 = L;
                    let _e336 = axis;
                    let _e339 = axis;
                    let _e343 = offset_2;
                    let _e347 = terrainLamps[(_e343 + 3i)];
                    let _e349 = axis;
                    a = clamp(((dot(_e335, _e336.xyz) - _e339.w) / max(0.00001f, (_e347.x - _e349.w))), 0f, 1f);
                    let _e358 = exposure_1;
                    let _e359 = a;
                    let _e360 = a;
                    let _e364 = a;
                    exposure_1 = (_e358 * ((_e359 * _e360) * (3f - (2f * _e364))));
                }
            }
            let _e369 = light;
            let _e370 = N_1;
            let _e371 = V_1;
            let _e372 = L;
            let _e373 = color_3;
            let _e374 = rough_8;
            let _e375 = metal_3;
            let _e376 = surfaceBRDF(_e370, _e371, _e372, _e373, _e374, _e375);
            let _e377 = emission;
            let _e380 = exposure_1;
            light = (_e369 + ((_e376 * _e377.xyz) * _e380));
        }
        continuing {
            let _e257 = i_2;
            i_2 = (_e257 + 1i);
        }
    }
    let _e383 = light;
    return _e383;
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
    var local_7: f32;
    var seaCover: f32;
    var local_8: vec2<f32>;
    var micron: vec2<f32>;
    var local_9: f32;
    var local_10: f32;
    var local_11: f32;
    var depth: f32;
    var local_12: f32;
    var liquid: f32;
    var ripple_1: vec2<f32>;
    var local_13: vec2<f32>;
    var rings: vec2<f32>;
    var local_14: f32;
    var contactFoam: f32 = 0f;
    var lateral: vec3<f32>;
    var radius_3: f32;
    var rings_1: vec2<f32>;
    var radial: vec3<f32>;
    var totalEmissiveRadiance: vec3<f32> = vec3(0f);
    var lightingNormal: vec3<f32>;
    var toEye: vec3<f32>;
    var dxy: vec3<f32>;
    var outgoingLight: vec3<f32>;
    var dist_9: f32;
    var local_15: f32;
    var scale_2: f32;
    var local_16: vec3<f32>;
    var haze: vec3<f32>;
    var sunH: f32;
    var day_2: f32;
    var towards: f32;
    var N_2: vec3<f32>;
    var V_2: vec3<f32>;
    var R: vec3<f32>;
    var f: f32;
    var sky: vec3<f32>;
    var local_17: vec3<f32>;
    var range: f32;
    var wake: f32;
    var local_18: vec3<f32>;
    var contact: f32;
    var lightHeight: f32;
    var day_3: f32;
    var dawn: f32;
    var towards_1: f32;
    var local_19: vec3<f32>;
    var tint: vec3<f32>;
    var local_20: f32;
    var beach: vec3<f32>;
    var N_3: vec3<f32>;
    var V_3: vec3<f32>;
    var R_1: vec3<f32>;
    var fresnel: f32;
    var dlight: f32;
    var zenith: f32;
    var sky_1: vec3<f32>;
    var glint: f32;
    var low: f32;
    var cloud: f32;
    var body: f32;
    var sunH_1: f32;
    var phase_1: f32;
    var disk: f32;
    var glare: f32;
    var white_1: f32;
    var s: f32;
    var bubbles_1: f32;
    var froth_1: f32;
    var spray: f32;
    var wall: vec4<f32>;
    var white_2: f32;
    var alongWater: vec3<f32>;
    var range_1: f32;
    var local_21: f32;
    var contact_1: f32;
    var local_22: f32;
    var wave_1: f32;
    var wake_1: f32;
    var local_23: f32;
    var local_24: f32;
    var depth_1: f32;
    var curtain: f32;
    var tint_1: vec3<f32>;
    var local_25: f32;
    var local_26: f32;
    var local_27: f32;
    var localFade: f32;
    var local_28: f32;
    var remote: f32;
    var mist: f32;

    let _e132 = terrainColor;
    let _e134 = surfaceColor_1;
    let _e135 = (_e132.xyz * _e134);
    let _e136 = terrainColor;
    diffuseColor = vec4<f32>(_e135.x, _e135.y, _e135.z, _e136.w);
    let _e143 = diffuseColor;
    let _e145 = mixGround();
    diffuseColor.x = _e145.x;
    diffuseColor.y = _e145.y;
    diffuseColor.z = _e145.z;
    let _e152 = terrainProperties;
    roughnessFactor = _e152.x;
    let _e155 = roughnessFactor;
    let _e158 = grWeather;
    roughnessFactor = (_e155 * (1f - (0.44f * _e158.x)));
    if false {
        let _e174 = roughnessFactor;
        let _e176 = lakeCover();
        roughnessFactor = mix(_e174, 0.15f, _e176);
    }
    let _e178 = vNormal_1;
    normal = normalize(_e178);
    let _e181 = vTerrain_1;
    let _e183 = patchOffset;
    px = (_e181.xz + _e183);
    let _e186 = vTerrainWorld_1;
    let _e187 = cameraPosition;
    dst = length((_e186 - _e187));
    let _e193 = dst;
    k = smoothstep(0.1f, 6f, _e193);
    let _e196 = px;
    let _e199 = k;
    let _e203 = px;
    let _e206 = sand((_e203 * 0.13f));
    let _e209 = sand(((_e196 * (1.9f - (0.04f * _e199))) + vec2(_e206)));
    rough_9 = _e209;
    let _e211 = px;
    let _e214 = grain((_e211 * 19f));
    speck_4 = _e214;
    let _e216 = px;
    let _e221 = tClock;
    let _e226 = rough_9;
    let _e231 = sand((((_e216 * vec2<f32>(0.26f, 0.64f)) + vec2((_e221 * 0.54f))) + vec2((_e226 * 0.25f))));
    waves_4 = _e231;
    if coast {
        let _e233 = lakeCover();
        local_7 = _e233;
    } else {
        local_7 = 1f;
    }
    let _e238 = local_7;
    seaCover = _e238;
    if true {
        let _e243 = px;
        let _e244 = seaNormal(_e243);
        local_8 = _e244;
    } else {
        let _e245 = px;
        let _e246 = grains(_e245);
        local_8 = (_e246.xy - vec2(0.5f));
    }
    let _e252 = local_8;
    micron = _e252;
    if false {
        local_11 = 0.91f;
    } else {
        if true {
            let _e263 = grWeather;
            local_10 = (0.42f + (0.28f * _e263.y));
        } else {
            if false {
                local_9 = 1.18f;
            } else {
                local_9 = 1.75f;
            }
            let _e273 = local_9;
            local_10 = _e273;
        }
        let _e275 = local_10;
        local_11 = _e275;
    }
    let _e277 = local_11;
    depth = _e277;
    if false {
        {
            if false {
                local_12 = 0.83f;
            } else {
                local_12 = 1.27f;
            }
            let _e300 = local_12;
            depth = _e300;
            if coast {
                {
                    let _e301 = seaCover;
                    if (_e301 > 0f) {
                        let _e304 = micron;
                        let _e305 = px;
                        let _e306 = seaNormal(_e305);
                        let _e307 = seaCover;
                        micron = mix(_e304, _e306, vec2(_e307));
                    }
                    let _e310 = depth;
                    let _e313 = grWeather;
                    let _e317 = seaCover;
                    depth = mix(_e310, (0.42f + (0.28f * _e313.y)), _e317);
                }
            } else {
                if false {
                    {
                        let _e330 = lakeCover();
                        liquid = _e330;
                        let _e332 = px;
                        let _e337 = tClock;
                        let _e346 = textureSample(pv_rocks_texture, pv_rocks_sampler, (((_e332 * vec2<f32>(0.48f, 1.52f)) + (_e337 * vec2<f32>(0.11f, 0.38f))) / vec2(256f)));
                        ripple_1 = (_e346.xy - vec2(0.5f));
                        let _e352 = micron;
                        if false {
                            let _e356 = ripple_1;
                            local_13 = (_e356 * 0.073f);
                        } else {
                            let _e359 = px;
                            let _e360 = seaNormal(_e359);
                            local_13 = (_e360 * 0.49f);
                        }
                        let _e364 = local_13;
                        let _e365 = liquid;
                        micron = mix(_e352, _e364, vec2(_e365));
                    }
                }
            }
        }
    }
    let _e368 = grWeather;
    if (_e368.x > 0.01f) {
        {
            let _e372 = px;
            let _e373 = dst;
            let _e374 = rainRings(_e372, _e373);
            rings = _e374;
            let _e376 = micron;
            let _e377 = rings;
            let _e378 = seaCover;
            let _e384 = lakeCover();
            if ((_e378 > 0.5f) || (false && (_e384 > 0.5f))) {
                local_14 = 1f;
            } else {
                local_14 = 0.11f;
            }
            let _e392 = local_14;
            micron = (_e376 + (_e377 * _e392));
        }
    }
    let _e395 = normal;
    let _e396 = depth;
    let _e397 = micron;
    let _e399 = vEast_1;
    let _e401 = micron;
    let _e403 = vNorth_1;
    normal = normalize((_e395 + (_e396 * ((_e397.x * _e399) + (_e401.y * _e403)))));
    let _e411 = splashWave;
    let _e415 = vTerrainWorld_1;
    let _e416 = vTerrainWorld_1;
    if ((_e411.y > 0f) && (dot(_e415, _e416) < 1024f)) {
        {
            let _e421 = vTerrainWorld_1;
            let _e422 = direction;
            let _e423 = vTerrainWorld_1;
            let _e424 = direction;
            lateral = (_e421 - (_e422 * dot(_e423, _e424)));
            let _e429 = lateral;
            radius_3 = length(_e429);
            let _e432 = radius_3;
            let _e433 = rough_9;
            let _e434 = speck_4;
            let _e435 = waves_4;
            let _e436 = splashRings(_e432, _e433, _e434, _e435);
            rings_1 = _e436;
            let _e438 = viewMatrix;
            let _e448 = lateral;
            let _e451 = radius_3;
            radial = ((mat3x3<f32>(_e438[0].xyz, _e438[1].xyz, _e438[2].xyz) * _e448) / vec3(max(0.01f, _e451)));
            let _e456 = normal;
            let _e457 = radial;
            let _e458 = rings_1;
            normal = normalize((_e456 + (_e457 * _e458.x)));
            let _e463 = rings_1;
            contactFoam = _e463.y;
        }
    }
    let _e468 = normal;
    let _e469 = viewMatrix;
    let _e470 = inverseTransformDirection(_e468, _e469);
    lightingNormal = _e470;
    let _e472 = vViewPosition_1;
    let _e473 = viewMatrix;
    let _e474 = inverseTransformDirection(_e472, _e473);
    toEye = _e474;
    let _e476 = vNormal_1;
    let _e477 = dpdx(_e476);
    let _e479 = vNormal_1;
    let _e480 = pv_dFdy_2(_e479);
    dxy = max(abs(_e477), abs(_e480));
    let _e485 = roughnessFactor;
    let _e487 = dxy;
    let _e489 = dxy;
    let _e491 = dxy;
    roughnessFactor = clamp((max(0.0525f, _e485) + max(_e487.x, max(_e489.y, _e491.z))), 0.0525f, 1f);
    let _e499 = totalEmissiveRadiance;
    let _e500 = surfaceWorld_1;
    let _e501 = lightingNormal;
    let _e502 = toEye;
    let _e503 = diffuseColor;
    let _e505 = roughnessFactor;
    let _e506 = terrainProperties;
    let _e508 = terrainLighting(_e500, _e501, _e502, _e503.xyz, _e505, _e506.y);
    outgoingLight = (_e499 + _e508);
    let _e511 = vTerrainWorld_1;
    let _e512 = cameraPosition;
    dist_9 = length((_e511 - _e512));
    if true {
        let _e520 = dist_9;
        local_15 = (1f - exp((-(_e520) * 0.000059f)));
    } else {
        let _e527 = dist_9;
        local_15 = (1f - exp((-(_e527) * 0.000003f)));
    }
    let _e534 = local_15;
    scale_2 = _e534;
    if false {
        local_16 = vec3<f32>(0.28f, 0.158f, 0.085f);
    } else {
        local_16 = vec3<f32>(0.135f, 0.137f, 0.16f);
    }
    let _e548 = local_16;
    haze = _e548;
    if true {
        {
            let _e559 = grDay;
            let _e561 = grDay;
            haze = (vec3<f32>(0.266f, 0.393f, 0.591f) * (0.011f + ((0.989f * _e559) * _e561)));
            let _e565 = outgoingLight;
            let _e569 = grDay;
            let _e574 = dist_9;
            outgoingLight = (_e565 * (1f - ((0.69f * (1f - _e569)) * smoothstep(80f, 3150f, _e574))));
        }
    }
    if false {
        {
            let _e582 = sunVec;
            let _e583 = direction;
            sunH = dot(_e582, _e583);
            let _e591 = sunH;
            day_2 = (0.055f + (0.945f * smoothstep(-0.215f, 0.26f, (_e591 + 0.085f))));
            let _e599 = vTerrainWorld_1;
            let _e600 = cameraPosition;
            let _e603 = sunVec;
            towards = max(0f, dot(normalize((_e599 - _e600)), _e603));
            let _e607 = hazeColor;
            let _e608 = day_2;
            let _e612 = towards;
            haze = ((_e607 * _e608) * (0.74f + (0.37f * pow(_e612, 4f))));
            let _e619 = dist_9;
            let _e621 = fogDensity;
            scale_2 = (1f - exp((-(_e619) * _e621)));
            if false {
                {
                    let _e632 = outgoingLight;
                    let _e633 = diffuseColor;
                    let _e635 = haze;
                    outgoingLight = (_e632 + ((_e633.xyz * _e635) * 0.21f));
                }
            }
            if false {
                {
                    let _e654 = normal;
                    let _e655 = viewMatrix;
                    let _e656 = inverseTransformDirection(_e654, _e655);
                    N_2 = _e656;
                    let _e658 = cameraPosition;
                    let _e659 = vTerrainWorld_1;
                    V_2 = normalize((_e658 - _e659));
                    let _e663 = V_2;
                    let _e665 = N_2;
                    R = reflect(-(_e663), _e665);
                    let _e671 = N_2;
                    let _e672 = V_2;
                    f = (0.038f + (0.962f * pow((1f - clamp(dot(_e671, _e672), 0f, 1f)), 5f)));
                    let _e683 = haze;
                    let _e685 = haze;
                    let _e688 = R;
                    let _e689 = direction;
                    sky = mix(_e683, (0.19f * _e685), vec3(pow(max(0f, dot(_e688, _e689)), 0.41f)));
                    let _e697 = sky;
                    if false {
                        local_17 = vec3<f32>(0.69f, 0.42f, 0.13f);
                    } else {
                        local_17 = vec3<f32>(0.728f, 0.802f, 0.92f);
                    }
                    let _e710 = local_17;
                    let _e712 = R;
                    let _e713 = sunVec;
                    let _e719 = day_2;
                    sky = (_e697 + ((_e710 * pow(max(0f, dot(_e712, _e713)), 39f)) * _e719));
                    let _e722 = vTerrainWorld_1;
                    let _e723 = direction;
                    let _e724 = vTerrainWorld_1;
                    let _e725 = direction;
                    range = length((_e722 - (_e723 * dot(_e724, _e725))));
                    let _e731 = range;
                    let _e741 = range;
                    let _e745 = tClock;
                    let _e748 = waves_4;
                    wake = (exp((-(abs((_e731 - 6.94f))) * 0.31f)) * smoothstep(0.12f, 1f, sin((((_e741 * 4.2f) - (1.6f * _e745)) + (_e748 * 0.86f)))));
                    let _e756 = sky;
                    if false {
                        local_18 = vec3<f32>(0.58f, 0.307f, 0.136f);
                    } else {
                        local_18 = vec3<f32>(0.75f, 0.843f, 0.98f);
                    }
                    let _e769 = local_18;
                    let _e770 = wake;
                    let _e772 = floating;
                    let _e774 = day_2;
                    sky = (_e756 + (((_e769 * _e770) * _e772) * _e774));
                    let _e777 = sky;
                    let _e782 = contactFoam;
                    let _e786 = day_2;
                    sky = (_e777 + ((vec3<f32>(0.82f, 0.77f, 0.59f) * _e782) * (0.4f + (0.6f * _e786))));
                    let _e791 = outgoingLight;
                    let _e792 = outgoingLight;
                    let _e795 = sky;
                    let _e796 = f;
                    let _e799 = lakeCover();
                    outgoingLight = mix(_e791, ((_e792 * 0.18f) + (_e795 * _e796)), vec3(_e799));
                }
            }
            let _e802 = vTerrainWorld_1;
            let _e803 = direction;
            let _e804 = vTerrainWorld_1;
            let _e805 = direction;
            contact = length((_e802 - (_e803 * dot(_e804, _e805))));
            let _e811 = outgoingLight;
            let _e817 = contact;
            let _e824 = vTerrainWorld_1;
            outgoingLight = (_e811 * (1f - ((0.41f * (1f - smoothstep(2f, 8f, _e817))) * (1f - smoothstep(10f, 17f, length(_e824))))));
            if false {
                let _e834 = outgoingLight;
                let _e839 = px;
                let _e840 = molten(_e839);
                outgoingLight = (_e834 + (vec3<f32>(3.21f, 0.34f, 0.031f) * _e840));
            }
        }
    } else {
        if false {
            {
                let _e846 = sunVec;
                let _e847 = direction;
                lightHeight = dot(_e846, _e847);
                let _e855 = lightHeight;
                day_3 = (0.07f + (0.93f * smoothstep(-0.16f, 0.19f, (_e855 + 0.065f))));
                let _e862 = lightHeight;
                dawn = exp((-(abs((_e862 + 0.052f))) * 6f));
                let _e872 = vTerrainWorld_1;
                let _e873 = cameraPosition;
                let _e876 = sunVec;
                towards_1 = max(0f, dot(normalize((_e872 - _e873)), _e876));
                if false {
                    local_19 = vec3<f32>(0.164f, 0.35f, 0.47f);
                } else {
                    local_19 = vec3<f32>(0.61f, 0.306f, 0.147f);
                }
                let _e892 = local_19;
                tint = _e892;
                let _e894 = tint;
                let _e895 = day_3;
                let _e901 = dawn;
                let _e904 = towards_1;
                haze = ((_e894 * _e895) + ((vec3<f32>(0.38f, 0.112f, 0.021f) * _e901) * (0.36f + (_e904 * 0.64f))));
                let _e911 = dist_9;
                if false {
                    local_20 = 0.00012f;
                } else {
                    local_20 = 0.000103f;
                }
                let _e919 = local_20;
                scale_2 = (1f - exp((-(_e911) * _e919)));
            }
        }
    }
    let _e923 = seaCover;
    if (_e923 > 0f) {
        {
            let _e926 = outgoingLight;
            beach = _e926;
            let _e928 = normal;
            let _e929 = viewMatrix;
            let _e930 = inverseTransformDirection(_e928, _e929);
            N_3 = _e930;
            let _e932 = cameraPosition;
            let _e933 = vTerrainWorld_1;
            V_3 = normalize((_e932 - _e933));
            let _e937 = V_3;
            let _e939 = N_3;
            R_1 = reflect(-(_e937), _e939);
            let _e945 = N_3;
            let _e946 = V_3;
            fresnel = (0.022f + (0.978f * pow((1f - clamp(dot(_e945, _e946), 0f, 1f)), 5f)));
            let _e960 = sunVec;
            let _e961 = direction;
            dlight = smoothstep(-0.18f, 0.18f, dot(_e960, _e961));
            let _e966 = R_1;
            let _e967 = direction;
            zenith = max(0f, dot(_e966, _e967));
            let _e979 = zenith;
            let _e986 = dlight;
            sky_1 = (mix(vec3<f32>(0.58f, 0.73f, 0.88f), vec3<f32>(0.056f, 0.191f, 0.43f), vec3(pow(_e979, 0.45f))) * (0.063f + (0.937f * _e986)));
            if true {
                {
                    let _e995 = R_1;
                    let _e996 = sunVec;
                    glint = max(0f, dot(_e995, _e996));
                    let _e1003 = zenith;
                    low = (1f - smoothstep(0f, 0.37f, _e1003));
                    let _e1009 = waves_4;
                    let _e1013 = rough_9;
                    cloud = ((0.61f + (0.26f * _e1009)) + (0.24f * _e1013));
                    let _e1017 = sky_1;
                    let _e1026 = cloud;
                    let _e1028 = grWeather;
                    sky_1 = (_e1017 * mix(vec3<f32>(0.56f, 0.78f, 0.85f), (vec3<f32>(0.46f, 0.51f, 0.56f) * _e1026), vec3(_e1028.y)));
                    let _e1033 = sky_1;
                    let _e1038 = glint;
                    let _e1042 = dlight;
                    let _e1045 = grWeather;
                    sky_1 = (_e1033 + (((vec3<f32>(0.21f, 0.21f, 0.17f) * pow(_e1038, 13f)) * _e1042) * (1f - _e1045.y)));
                    let _e1050 = fresnel;
                    let _e1053 = cloud;
                    let _e1057 = low;
                    fresnel = (_e1050 * ((0.72f + (0.25f * _e1053)) - (0.37f * _e1057)));
                    let _e1063 = waves_4;
                    let _e1067 = vRidge_1;
                    body = ((0.46f + (0.47f * _e1063)) + (0.36f * _e1067));
                    let _e1071 = outgoingLight;
                    let _e1076 = body;
                    let _e1080 = dlight;
                    outgoingLight = mix(_e1071, ((vec3<f32>(0.004f, 0.075f, 0.098f) * _e1076) * (0.06f + (0.94f * _e1080))), vec3(0.54f));
                }
            }
            if false {
                {
                    let _e1090 = sunVec;
                    let _e1091 = direction;
                    sunH_1 = dot(_e1090, _e1091);
                    let _e1097 = sunH_1;
                    dlight = smoothstep(-0.33f, 0.25f, (_e1097 + 0.07f));
                    let _e1101 = haze;
                    let _e1110 = dlight;
                    let _e1114 = zenith;
                    sky_1 = mix((_e1101 * 0.83f), (vec3<f32>(0.024f, 0.081f, 0.159f) * (0.1f + (0.9f * _e1110))), vec3(pow(_e1114, 0.67f)));
                    let _e1119 = R_1;
                    let _e1120 = sunVec;
                    phase_1 = length((_e1119 - _e1120));
                    let _e1124 = phase_1;
                    disk = exp((-(abs((_e1124 - 0.432f))) * 39f));
                    let _e1134 = R_1;
                    let _e1135 = sunVec;
                    glare = pow(max(0f, dot(_e1134, _e1135)), 9f);
                    let _e1141 = sky_1;
                    let _e1146 = disk;
                    let _e1150 = glare;
                    let _e1154 = dlight;
                    let _e1158 = waves_4;
                    sky_1 = (_e1141 + (((vec3<f32>(0.95f, 0.535f, 0.24f) * ((_e1146 * 2.55f) + (0.21f * _e1150))) * _e1154) * (0.43f + (0.75f * _e1158))));
                    let _e1163 = fresnel;
                    let _e1166 = rough_9;
                    fresnel = (_e1163 * (0.79f + (0.16f * _e1166)));
                }
            }
            let _e1170 = outgoingLight;
            let _e1173 = sky_1;
            let _e1174 = fresnel;
            outgoingLight = mix((_e1170 * 0.63f), _e1173, vec3(_e1174));
            if false {
                {
                    let _e1182 = vRidge_1;
                    let _e1183 = waves_4;
                    white_1 = smoothstep(0.84f, 0.989f, (_e1182 + (_e1183 * 0.08f)));
                    let _e1189 = px;
                    let _e1195 = tClock;
                    let _e1198 = sand(((_e1189 * 0.36f) + (vec2<f32>(0.031f, 0.47f) * _e1195)));
                    s = _e1198;
                    let _e1201 = s;
                    let _e1204 = rough_9;
                    let _e1208 = speck_4;
                    bubbles_1 = (((0.61f * _e1201) + (0.23f * _e1204)) + (0.16f * _e1208));
                    let _e1214 = bubbles_1;
                    froth_1 = smoothstep(0.46f, 0.693f, _e1214);
                    let _e1219 = vRidge_1;
                    let _e1221 = rough_9;
                    let _e1225 = speck_4;
                    spray = smoothstep(0.71f, 0.96f, ((_e1219 + (0.18f * _e1221)) + (0.14f * _e1225)));
                    let _e1230 = outgoingLight;
                    let _e1235 = white_1;
                    let _e1236 = froth_1;
                    let _e1239 = spray;
                    let _e1245 = dlight;
                    outgoingLight = (_e1230 + ((vec3<f32>(0.365f, 0.577f, 0.706f) * ((_e1235 * _e1236) + (0.057f * _e1239))) * (0.08f + (0.92f * _e1245))));
                    let _e1250 = px;
                    let _e1251 = dlight;
                    let _e1252 = dist_9;
                    let _e1253 = tidalFace(_e1250, _e1251, _e1252);
                    wall = _e1253;
                    let _e1255 = outgoingLight;
                    let _e1256 = wall;
                    let _e1258 = wall;
                    outgoingLight = mix(_e1255, _e1256.xyz, vec3(_e1258.w));
                    let _e1262 = scale_2;
                    let _e1265 = wall;
                    scale_2 = (_e1262 * (1f - (0.61f * _e1265.w)));
                }
            }
            if true {
                {
                    let _e1273 = px;
                    let _e1274 = rough_9;
                    let _e1275 = speck_4;
                    let _e1276 = waves_4;
                    let _e1277 = dist_9;
                    let _e1278 = whiteWater(_e1273, _e1274, _e1275, _e1276, _e1277);
                    white_2 = _e1278;
                    let _e1280 = outgoingLight;
                    let _e1285 = vRidge_1;
                    let _e1286 = vRidge_1;
                    let _e1288 = vRidge_1;
                    let _e1291 = dlight;
                    outgoingLight = (_e1280 + ((vec3<f32>(0.012f, 0.083f, 0.074f) * ((_e1285 * _e1286) * _e1288)) * _e1291));
                    let _e1294 = outgoingLight;
                    let _e1301 = dlight;
                    let _e1305 = white_2;
                    outgoingLight = mix(_e1294, (vec3<f32>(0.72f, 0.855f, 0.886f) * (0.073f + (0.927f * _e1301))), vec3(_e1305));
                    let _e1308 = outgoingLight;
                    let _e1313 = R_1;
                    let _e1314 = sunVec;
                    let _e1321 = dlight;
                    let _e1325 = grWeather;
                    outgoingLight = (_e1308 + (((vec3<f32>(3.63f, 3.38f, 2.69f) * pow(max(dot(_e1313, _e1314), 0f), 200f)) * _e1321) * (1f - (0.86f * _e1325.y))));
                    let _e1331 = outgoingLight;
                    let _e1334 = grWeather;
                    outgoingLight = (_e1331 * (vec3(1f) - (_e1334.y * vec3<f32>(0.48f, 0.44f, 0.37f))));
                }
            }
            let _e1343 = vTerrainWorld_1;
            let _e1344 = direction;
            let _e1345 = vTerrainWorld_1;
            let _e1346 = direction;
            alongWater = (_e1343 - (_e1344 * dot(_e1345, _e1346)));
            let _e1351 = alongWater;
            range_1 = length(_e1351);
            let _e1354 = range_1;
            if false {
                local_21 = 0f;
            } else {
                let _e1359 = rough_9;
                let _e1364 = waves_4;
                local_21 = (((_e1359 - 0.5f) * 1.76f) + ((_e1364 - 0.5f) * 2.1f));
            }
            let _e1371 = local_21;
            contact_1 = (_e1354 + _e1371);
            let _e1374 = contact_1;
            let _e1378 = tClock;
            let _e1381 = rough_9;
            if false {
                local_22 = 7.4f;
            } else {
                local_22 = 3.9f;
            }
            let _e1388 = local_22;
            wave_1 = sin((((_e1374 * 3.1f) - (3.85f * _e1378)) + (_e1381 * _e1388)));
            let _e1393 = range_1;
            let _e1403 = wave_1;
            let _e1404 = speck_4;
            wake_1 = (exp((-(abs((_e1393 - 6.94f))) * 0.53f)) * smoothstep(0.24f, 1.04f, (_e1403 + (_e1404 * 0.71f))));
            let _e1411 = wake_1;
            if false {
                local_23 = 1f;
            } else {
                let _e1418 = waves_4;
                let _e1422 = rough_9;
                local_23 = ((0.13f + (0.59f * _e1418)) + (0.24f * _e1422));
            }
            let _e1426 = local_23;
            wake_1 = (_e1411 * _e1426);
            let _e1428 = outgoingLight;
            let _e1433 = wake_1;
            let _e1435 = floating;
            let _e1439 = dlight;
            outgoingLight = (_e1428 + (((vec3<f32>(0.21f, 0.32f, 0.38f) * _e1433) * _e1435) * (0.13f + (0.87f * _e1439))));
            let _e1444 = outgoingLight;
            let _e1451 = dlight;
            let _e1455 = contactFoam;
            outgoingLight = mix(_e1444, (vec3<f32>(0.59f, 0.79f, 0.84f) * (0.27f + (0.73f * _e1451))), vec3(_e1455));
            if coast {
                let _e1458 = beach;
                let _e1459 = outgoingLight;
                let _e1460 = seaCover;
                outgoingLight = mix(_e1458, _e1459, vec3(_e1460));
            }
        }
    }
    let _e1463 = outgoingLight;
    let _e1464 = haze;
    let _e1465 = scale_2;
    if false {
        local_24 = 0.96f;
    } else {
        local_24 = 0.76f;
    }
    let _e1472 = local_24;
    outgoingLight = mix(_e1463, _e1464, vec3((_e1465 * _e1472)));
    let _e1476 = grKind;
    if (_e1476 > 0.5f) {
        {
            let _e1479 = dist_9;
            let _e1480 = grFog;
            let _e1483 = grWeather;
            depth_1 = ((_e1479 * _e1480.w) * _e1483.y);
            let _e1488 = depth_1;
            curtain = (1f - exp(-(_e1488)));
            let _e1493 = grFog;
            let _e1497 = grDay;
            let _e1501 = grFlash;
            tint_1 = (_e1493.xyz * ((0.13f + (0.87f * _e1497)) + (0.29f * _e1501)));
            let _e1506 = outgoingLight;
            let _e1507 = tint_1;
            let _e1508 = curtain;
            outgoingLight = mix(_e1506, _e1507, vec3((_e1508 * 0.96f)));
            let _e1513 = outgoingLight;
            let _e1518 = grFlash;
            outgoingLight = (_e1513 + (vec3<f32>(0.051f, 0.065f, 0.091f) * _e1518));
        }
    }
    let _e1521 = grTerrain;
    if ((_e1521 == 3f) && true) {
        {
            let _e1528 = outgoingLight;
            let _e1529 = outgoingLight;
            let _e1534 = px;
            outgoingLight = mix(_e1528, (_e1529 * 0.63f), vec3(smoothstep(80f, 390f, length(_e1534))));
            let _e1539 = outgoingLight;
            let _e1540 = px;
            let _e1541 = dist_9;
            let _e1542 = streetLights(_e1540, _e1541);
            outgoingLight = (_e1539 + _e1542);
        }
    }
    if false {
        let _e1550 = vTerrain_1;
        let _e1553 = extent;
        local_27 = (1f - smoothstep(0.62f, 0.98f, (length(_e1550.xz) / _e1553)));
    } else {
        if true {
            let _e1563 = dist_9;
            local_26 = (1f - smoothstep(4500f, 15500f, _e1563));
        } else {
            if false {
                let _e1572 = dist_9;
                local_25 = (1f - smoothstep(10500f, 18600f, _e1572));
            } else {
                local_25 = 1f;
            }
            let _e1577 = local_25;
            local_26 = _e1577;
        }
        let _e1579 = local_26;
        local_27 = _e1579;
    }
    let _e1581 = local_27;
    localFade = _e1581;
    let _e1590 = grTerrain;
    let _e1593 = grTerrain;
    if (false && ((_e1590 == 0f) || (_e1593 == 3f))) {
        {
            let _e1598 = grTerrain;
            if (_e1598 == 3f) {
                let _e1604 = dist_9;
                local_28 = (0.42f * smoothstep(2100f, 7800f, _e1604));
            } else {
                let _e1610 = dist_9;
                local_28 = (0.77f * smoothstep(610f, 3700f, _e1610));
            }
            let _e1614 = local_28;
            remote = _e1614;
            let _e1616 = localFade;
            let _e1618 = remote;
            let _e1620 = grDay;
            let _e1625 = grWeather;
            localFade = (_e1616 * (1f - ((_e1618 * (1f - _e1620)) * (1f - (0.73f * _e1625.y)))));
        }
    }
    let _e1633 = diffuseColor;
    let _e1635 = fade;
    let _e1636 = localFade;
    diffuseColor.w = (_e1633.w * (_e1635 * _e1636));
    let _e1639 = outgoingLight;
    let _e1640 = diffuseColor;
    pv_fragColor = vec4<f32>(_e1639.x, _e1639.y, _e1639.z, _e1640.w);
    let _e1646 = grKind;
    if (_e1646 > 0.5f) {
        {
            let _e1650 = dist_9;
            let _e1652 = grFog;
            mist = (1f - exp((-(_e1650) * _e1652.w)));
            let _e1658 = pv_fragColor;
            let _e1660 = pv_fragColor;
            let _e1662 = grHaze;
            let _e1663 = mist;
            let _e1664 = mist;
            let _e1667 = mix(_e1660.xyz, _e1662, vec3((_e1663 * _e1664)));
            pv_fragColor.x = _e1667.x;
            pv_fragColor.y = _e1667.y;
            pv_fragColor.z = _e1667.z;
            return;
        }
    } else {
        return;
    }
}

fn main_1() {
    let _e132 = pv_uniforms;
    tClock = _e132.pv_tClock;
    let _e134 = pv_uniforms;
    grWeather = _e134.pv_grWeather;
    let _e136 = pv_uniforms;
    patchOffset = _e136.pv_patchOffset;
    let _e138 = pv_uniforms;
    tideField = _e138.pv_tideField;
    let _e140 = pv_uniforms;
    grFog = _e140.pv_grFog;
    let _e142 = pv_uniforms;
    grDay = _e142.pv_grDay;
    let _e144 = pv_uniforms;
    grTime = _e144.pv_grTime;
    let _e146 = pv_uniforms;
    grKind = _e146.pv_grKind;
    let _e148 = pv_uniforms;
    grTerrain = _e148.pv_grTerrain;
    let _e150 = pv_uniforms;
    grFlash = _e150.pv_grFlash;
    let _e152 = pv_uniforms;
    grMotion = _e152.pv_grMotion;
    let _e154 = pv_uniforms;
    grHaze = _e154.pv_grHaze;
    let _e156 = pv_uniforms;
    fade = _e156.pv_fade;
    let _e158 = pv_uniforms;
    groundTint = _e158.pv_groundTint;
    let _e160 = pv_uniforms;
    hazeColor = _e160.pv_hazeColor;
    let _e162 = pv_uniforms;
    fogDensity = _e162.pv_fogDensity;
    let _e164 = pv_uniforms;
    extent = _e164.pv_extent;
    let _e166 = pv_uniforms;
    anchor = _e166.pv_anchor;
    let _e168 = pv_uniforms;
    direction = _e168.pv_direction;
    let _e170 = pv_uniforms;
    sunVec = _e170.pv_sunVec;
    let _e172 = pv_uniforms;
    floating = _e172.pv_floating;
    let _e174 = pv_uniforms;
    splashWave = _e174.pv_splashWave;
    let _e176 = pv_uniforms;
    terrainColor = _e176.pv_terrainColor;
    let _e178 = pv_uniforms;
    terrainProperties = _e178.pv_terrainProperties;
    let _e180 = pv_uniforms;
    terrainShadowParams = _e180.pv_terrainShadowParams;
    let _e182 = pv_uniforms;
    terrainLightCounts = _e182.pv_terrainLightCounts;
    let _e184 = pv_uniforms;
    terrainAmbient = _e184.pv_terrainAmbient;
    let _e186 = pv_uniforms;
    terrainShadowMatrix = _e186.pv_terrainShadowMatrix;
    let _e193 = pv_uniforms.pv_terrainDirections[0];
    terrainDirections[0i] = _e193;
    let _e199 = pv_uniforms.pv_terrainDirections[1];
    terrainDirections[1i] = _e199;
    let _e205 = pv_uniforms.pv_terrainDirections[2];
    terrainDirections[2i] = _e205;
    let _e211 = pv_uniforms.pv_terrainDirections[3];
    terrainDirections[3i] = _e211;
    let _e217 = pv_uniforms.pv_terrainDirections[4];
    terrainDirections[4i] = _e217;
    let _e223 = pv_uniforms.pv_terrainDirections[5];
    terrainDirections[5i] = _e223;
    let _e229 = pv_uniforms.pv_terrainDirections[6];
    terrainDirections[6i] = _e229;
    let _e235 = pv_uniforms.pv_terrainDirections[7];
    terrainDirections[7i] = _e235;
    let _e241 = pv_uniforms.pv_terrainHemisphere[0];
    terrainHemisphere[0i] = _e241;
    let _e247 = pv_uniforms.pv_terrainHemisphere[1];
    terrainHemisphere[1i] = _e247;
    let _e253 = pv_uniforms.pv_terrainHemisphere[2];
    terrainHemisphere[2i] = _e253;
    let _e259 = pv_uniforms.pv_terrainHemisphere[3];
    terrainHemisphere[3i] = _e259;
    let _e265 = pv_uniforms.pv_terrainHemisphere[4];
    terrainHemisphere[4i] = _e265;
    let _e271 = pv_uniforms.pv_terrainHemisphere[5];
    terrainHemisphere[5i] = _e271;
    let _e277 = pv_uniforms.pv_terrainLamps[0];
    terrainLamps[0i] = _e277;
    let _e283 = pv_uniforms.pv_terrainLamps[1];
    terrainLamps[1i] = _e283;
    let _e289 = pv_uniforms.pv_terrainLamps[2];
    terrainLamps[2i] = _e289;
    let _e295 = pv_uniforms.pv_terrainLamps[3];
    terrainLamps[3i] = _e295;
    let _e301 = pv_uniforms.pv_terrainLamps[4];
    terrainLamps[4i] = _e301;
    let _e307 = pv_uniforms.pv_terrainLamps[5];
    terrainLamps[5i] = _e307;
    let _e313 = pv_uniforms.pv_terrainLamps[6];
    terrainLamps[6i] = _e313;
    let _e319 = pv_uniforms.pv_terrainLamps[7];
    terrainLamps[7i] = _e319;
    let _e325 = pv_uniforms.pv_terrainLamps[8];
    terrainLamps[8i] = _e325;
    let _e331 = pv_uniforms.pv_terrainLamps[9];
    terrainLamps[9i] = _e331;
    let _e337 = pv_uniforms.pv_terrainLamps[10];
    terrainLamps[10i] = _e337;
    let _e343 = pv_uniforms.pv_terrainLamps[11];
    terrainLamps[11i] = _e343;
    let _e349 = pv_uniforms.pv_terrainLamps[12];
    terrainLamps[12i] = _e349;
    let _e355 = pv_uniforms.pv_terrainLamps[13];
    terrainLamps[13i] = _e355;
    let _e361 = pv_uniforms.pv_terrainLamps[14];
    terrainLamps[14i] = _e361;
    let _e367 = pv_uniforms.pv_terrainLamps[15];
    terrainLamps[15i] = _e367;
    let _e373 = pv_uniforms.pv_terrainLamps[16];
    terrainLamps[16i] = _e373;
    let _e379 = pv_uniforms.pv_terrainLamps[17];
    terrainLamps[17i] = _e379;
    let _e385 = pv_uniforms.pv_terrainLamps[18];
    terrainLamps[18i] = _e385;
    let _e391 = pv_uniforms.pv_terrainLamps[19];
    terrainLamps[19i] = _e391;
    let _e397 = pv_uniforms.pv_terrainLamps[20];
    terrainLamps[20i] = _e397;
    let _e403 = pv_uniforms.pv_terrainLamps[21];
    terrainLamps[21i] = _e403;
    let _e409 = pv_uniforms.pv_terrainLamps[22];
    terrainLamps[22i] = _e409;
    let _e415 = pv_uniforms.pv_terrainLamps[23];
    terrainLamps[23i] = _e415;
    let _e416 = pv_uniforms;
    viewMatrix = _e416.pv_viewMatrix;
    let _e418 = pv_uniforms;
    cameraPosition = _e418.pv_cameraPosition;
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
    let _e204 = pv_fragColor;
    return FragmentOutput(_e204);
}

fn terrainDepthLoad(coord: vec2i, level: i32) -> vec4f {
 return vec4f(textureLoad(pv_terrainShadowMap_texture, coord, level));
}
`,attributes:[{name:`terrainDatum`,type:`float`,size:1,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1},{name:`normal`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`sea`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`coast`,type:`bool`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`bool`},{name:`tClock`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`patchOffset`,type:`vec2`,count:1,array:!1,offset:32,stride:8,columns:1,rows:2,kind:`float`},{name:`tideField`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`tideForm`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`modelMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:144,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:208,stride:64,columns:4,rows:4,kind:`float`},{name:`normalMatrix`,type:`mat3`,count:1,array:!1,offset:272,stride:48,columns:3,rows:3,kind:`float`},{name:`grFog`,type:`vec4`,count:1,array:!1,offset:320,stride:16,columns:1,rows:4,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:336,stride:4,columns:1,rows:1,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:340,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:344,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:348,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:352,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:356,stride:4,columns:1,rows:1,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:368,stride:12,columns:1,rows:3,kind:`float`},{name:`fade`,type:`float`,count:1,array:!1,offset:380,stride:4,columns:1,rows:1,kind:`float`},{name:`groundTint`,type:`vec3`,count:1,array:!1,offset:384,stride:12,columns:1,rows:3,kind:`float`},{name:`hazeColor`,type:`vec3`,count:1,array:!1,offset:400,stride:12,columns:1,rows:3,kind:`float`},{name:`fogDensity`,type:`float`,count:1,array:!1,offset:412,stride:4,columns:1,rows:1,kind:`float`},{name:`extent`,type:`float`,count:1,array:!1,offset:416,stride:4,columns:1,rows:1,kind:`float`},{name:`anchor`,type:`vec3`,count:1,array:!1,offset:432,stride:12,columns:1,rows:3,kind:`float`},{name:`direction`,type:`vec3`,count:1,array:!1,offset:448,stride:12,columns:1,rows:3,kind:`float`},{name:`sunVec`,type:`vec3`,count:1,array:!1,offset:464,stride:12,columns:1,rows:3,kind:`float`},{name:`floating`,type:`float`,count:1,array:!1,offset:476,stride:4,columns:1,rows:1,kind:`float`},{name:`splashWave`,type:`vec3`,count:1,array:!1,offset:480,stride:12,columns:1,rows:3,kind:`float`},{name:`terrainColor`,type:`vec4`,count:1,array:!1,offset:496,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainProperties`,type:`vec4`,count:1,array:!1,offset:512,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowParams`,type:`vec4`,count:1,array:!1,offset:528,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLightCounts`,type:`vec4`,count:1,array:!1,offset:544,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainAmbient`,type:`vec4`,count:1,array:!1,offset:560,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainShadowMatrix`,type:`mat4`,count:1,array:!1,offset:576,stride:64,columns:4,rows:4,kind:`float`},{name:`terrainDirections`,type:`vec4`,count:8,array:!0,offset:640,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainHemisphere`,type:`vec4`,count:6,array:!0,offset:768,stride:16,columns:1,rows:4,kind:`float`},{name:`terrainLamps`,type:`vec4`,count:24,array:!0,offset:864,stride:16,columns:1,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:1248,stride:64,columns:4,rows:4,kind:`float`},{name:`cameraPosition`,type:`vec3`,count:1,array:!1,offset:1312,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:1328,textures:[{name:`rocks`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`terrainShadowMap`,type:`depth2D`,textureBinding:3,samplerBinding:null,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!1}],points:!1};export{e as default};