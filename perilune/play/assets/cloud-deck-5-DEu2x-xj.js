var e={label:`cloud-deck-5`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grFog: vec4<f32>,
    pv_grWeather: vec4<f32>,
    pv_grSun: vec3<f32>,
    pv_grHaze: vec3<f32>,
    pv_grTime: f32,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grKind: f32,
    pv_grMotion: f32,
    pv_grFade: f32,
    pv_grCloud: f32,
    pv_grTerrain: f32,
    pv_grEye: vec3<f32>,
    pv_grAnchor: vec3<f32>,
}

struct VertexOutput {
    @location(0) skyRay: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> skyRay: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e37 = position_1;
    skyRay = _e37;
    let _e39 = projectionMatrix;
    let _e40 = modelViewMatrix;
    let _e50 = position_1;
    let _e51 = (mat3x3<f32>(_e40[0].xyz, _e40[1].xyz, _e40[2].xyz) * _e50);
    gl_Position = (_e39 * vec4<f32>(_e51.x, _e51.y, _e51.z, 1f));
    let _e59 = gl_Position;
    gl_Position.z = (_e59.w * 0.9999999f);
    return;
}

fn main_1() {
    let _e38 = pv_uniforms;
    modelViewMatrix = _e38.pv_modelViewMatrix;
    let _e40 = pv_uniforms;
    projectionMatrix = _e40.pv_projectionMatrix;
    pv_main();
    let _e43 = gl_Position;
    let _e45 = gl_Position;
    gl_Position.z = ((_e43.z + _e45.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e44 = skyRay;
    let _e46 = gl_Position;
    return VertexOutput(_e44, _e46);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_grFog: vec4<f32>,
    pv_grWeather: vec4<f32>,
    pv_grSun: vec3<f32>,
    pv_grHaze: vec3<f32>,
    pv_grTime: f32,
    pv_grDay: f32,
    pv_grFlash: f32,
    pv_grKind: f32,
    pv_grMotion: f32,
    pv_grFade: f32,
    pv_grCloud: f32,
    pv_grTerrain: f32,
    pv_grEye: vec3<f32>,
    pv_grAnchor: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> grFog: vec4<f32>;
var<private> grWeather: vec4<f32>;
var<private> grSun: vec3<f32>;
var<private> grHaze: vec3<f32>;
var<private> grTime: f32;
var<private> grDay: f32;
var<private> grFlash: f32;
var<private> grKind: f32;
var<private> grMotion: f32;
var<private> grFade: f32;
var<private> grCloud: f32;
var<private> grTerrain: f32;
var<private> grEye: vec3<f32>;
var<private> grAnchor: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> skyRay_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn noiseAt(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e53 = p_1;
    let _e57 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e53 / vec2(256f)));
    return _e57.x;
}

fn weatherField(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var r: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.43f, -1.47f), vec2<f32>(1.47f, 1.43f));
    var q: f32;

    p_3 = p_2;
    let _e63 = p_3;
    let _e64 = noiseAt(_e63);
    q = (0.52f * _e64);
    let _e67 = r;
    let _e68 = p_3;
    p_3 = (_e67 * _e68);
    let _e70 = q;
    let _e72 = p_3;
    let _e73 = noiseAt(_e72);
    q = (_e70 + (0.27f * _e73));
    let _e76 = r;
    let _e77 = p_3;
    p_3 = (_e76 * _e77);
    let _e79 = q;
    let _e81 = p_3;
    let _e82 = noiseAt(_e81);
    q = (_e79 + (0.14f * _e82));
    let _e85 = q;
    let _e87 = r;
    let _e88 = p_3;
    let _e90 = noiseAt((_e87 * _e88));
    return (_e85 + (0.07f * _e90));
}

fn vapour(p_4: vec3<f32>) -> vec2<f32> {
    var p_5: vec3<f32>;
    var cell: vec3<f32>;
    var f: vec3<f32>;
    var a: vec2<f32>;

    p_5 = p_4;
    let _e53 = p_5;
    cell = floor(_e53);
    let _e56 = p_5;
    f = fract(_e56);
    let _e59 = f;
    let _e60 = f;
    let _e64 = f;
    f = ((_e59 * _e60) * (vec3(3f) - (2f * _e64)));
    let _e69 = cell;
    let _e71 = f;
    let _e77 = cell;
    a = ((_e69.xy + _e71.xy) + (vec2<f32>(37f, 17f) * _e77.z));
    let _e82 = a;
    let _e90 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((_e82 + vec2(0.5f)) / vec2(256f)), 0f);
    let _e92 = a;
    let _e101 = textureSampleLevel(pv_grNoise_texture, pv_grNoise_sampler, ((_e92 + vec2<f32>(37.5f, 17.5f)) / vec2(256f)), 0f);
    let _e103 = f;
    return mix(_e90.xy, _e101.xy, vec2(_e103.z));
}

fn bank(ray: vec3<f32>, air: f32, dust: bool, methane: bool) -> vec4<f32> {
    var ray_1: vec3<f32>;
    var air_1: f32;
    var dust_1: bool;
    var methane_1: bool;
    var eye: vec3<f32>;
    var height: f32;
    var local: f32;
    var local_1: f32;
    var base: f32;
    var local_2: f32;
    var local_3: f32;
    var top: f32;
    var local_4: f32;
    var y: f32;
    var low: f32;
    var high: f32;
    var start: f32;
    var end: f32;
    var stride: f32;
    var local_5: vec3<f32>;
    var wind: vec3<f32>;
    var shadow: vec3<f32>;
    var color: vec3<f32> = vec3(0f);
    var weight: f32 = 0f;
    var i: i32 = 0i;
    var t: f32;
    var p_6: vec3<f32>;
    var h: f32;
    var q_1: vec3<f32>;
    var billow: vec2<f32>;
    var tufts: vec2<f32>;
    var chip: vec2<f32>;
    var mass: f32;
    var shape: f32;
    var rho: f32;
    var toward: vec2<f32>;
    var bright: f32;
    var shade: vec3<f32>;
    var white: f32;
    var local_6: f32;
    var alpha: f32;

    ray_1 = ray;
    air_1 = air;
    dust_1 = dust;
    methane_1 = methane;
    let _e59 = grEye;
    let _e60 = grAnchor;
    eye = ((_e59 - _e60) * 0.001f);
    let _e65 = eye;
    height = _e65.y;
    let _e68 = dust_1;
    if _e68 {
        local_1 = -0.43f;
    } else {
        let _e71 = methane_1;
        if _e71 {
            local = 0.71f;
        } else {
            let _e75 = air_1;
            local = (1.04f - (0.62f * _e75));
        }
        let _e79 = local;
        local_1 = _e79;
    }
    let _e81 = local_1;
    base = _e81;
    let _e83 = dust_1;
    if _e83 {
        local_3 = 1.32f;
    } else {
        let _e85 = methane_1;
        if _e85 {
            local_2 = 2.67f;
        } else {
            let _e89 = air_1;
            local_2 = (2.1f + (1.05f * _e89));
        }
        let _e93 = local_2;
        local_3 = _e93;
    }
    let _e95 = local_3;
    top = _e95;
    let _e97 = ray_1;
    if (abs(_e97.y) < 0.001f) {
        local_4 = 0.001f;
    } else {
        let _e103 = ray_1;
        local_4 = _e103.y;
    }
    let _e106 = local_4;
    y = _e106;
    let _e108 = base;
    let _e109 = height;
    let _e111 = y;
    low = ((_e108 - _e109) / _e111);
    let _e114 = top;
    let _e115 = height;
    let _e117 = y;
    high = ((_e114 - _e115) / _e117);
    let _e121 = low;
    let _e122 = high;
    start = max(0f, min(_e121, _e122));
    let _e127 = low;
    let _e128 = high;
    end = min(13f, max(_e127, _e128));
    let _e132 = end;
    let _e133 = start;
    let _e135 = end;
    let _e139 = start;
    if (((_e132 < _e133) || (_e135 < 0.04f)) || (_e139 > 12f)) {
        return vec4(0f);
    }
    let _e145 = end;
    let _e146 = start;
    stride = (min((_e145 - _e146), 7.6f) / 5f);
    let _e154 = dust_1;
    if _e154 {
        local_5 = vec3<f32>(0.034f, 0f, -0.018f);
    } else {
        local_5 = vec3<f32>(0.016f, 0.0008f, -0.007f);
    }
    let _e166 = local_5;
    let _e167 = grTime;
    wind = (_e166 * _e167);
    let _e170 = grSun;
    shadow = (_e170 * 0.27f);
    loop {
        let _e181 = i;
        if !((_e181 < 5i)) {
            break;
        }
        {
            let _e188 = start;
            let _e189 = stride;
            let _e190 = i;
            t = (_e188 + (_e189 * (f32(_e190) + 0.51f)));
            let _e197 = eye;
            let _e198 = ray_1;
            let _e199 = t;
            p_6 = (_e197 + (_e198 * _e199));
            let _e203 = p_6;
            let _e205 = base;
            let _e207 = top;
            let _e208 = base;
            h = ((_e203.y - _e205) / (_e207 - _e208));
            let _e212 = p_6;
            let _e213 = wind;
            q_1 = ((_e212 - _e213) * vec3<f32>(0.83f, 0.58f, 0.71f));
            let _e221 = q_1;
            let _e227 = vapour((_e221 + vec3<f32>(20f, 6.1f, 13.43f)));
            billow = _e227;
            let _e229 = q_1;
            let _e232 = billow;
            let _e233 = billow;
            let _e241 = vapour(((_e229 * 3.1f) + (vec3<f32>(_e232.x, _e232.y, _e233.y) * 0.86f)));
            tufts = _e241;
            let _e243 = q_1;
            let _e247 = tufts;
            let _e248 = billow;
            let _e255 = grTime;
            let _e260 = vapour((((_e243 * 11.7f) + (1.4f * vec3<f32>(_e247.x, _e247.y, _e248.y))) + vec3((_e255 * 0.008f))));
            chip = _e260;
            let _e263 = billow;
            let _e267 = billow;
            let _e272 = tufts;
            let _e277 = chip;
            let _e282 = chip;
            mass = (((((0.49f * _e263.x) + (0.13f * _e267.y)) + (0.24f * _e272.y)) + (0.11f * _e277.x)) + (0.03f * _e282.y));
            let _e289 = h;
            let _e291 = tufts;
            let _e301 = h;
            let _e303 = chip;
            shape = (smoothstep(0.03f, 0.24f, (_e289 + (0.21f * (_e291.x - 0.5f)))) * (1f - smoothstep(0.59f, 0.97f, (_e301 + (0.22f * (_e303.y - 0.5f))))));
            let _e315 = air_1;
            let _e320 = air_1;
            let _e323 = mass;
            let _e325 = shape;
            rho = (smoothstep((0.38f - (0.16f * _e315)), (0.69f - (0.13f * _e320)), _e323) * _e325);
            let _e328 = rho;
            if (_e328 < 0.001f) {
                continue;
            }
            let _e331 = q_1;
            let _e337 = shadow;
            let _e339 = vapour(((_e331 + vec3<f32>(20f, 6.1f, 13.43f)) + _e337));
            toward = _e339;
            let _e343 = h;
            let _e347 = billow;
            let _e349 = toward;
            let _e355 = tufts;
            let _e362 = chip;
            bright = clamp(((((0.17f + (0.71f * _e343)) + (1.53f * (_e347.x - _e349.x))) + (0.33f * (_e355.x - 0.5f))) + (0.28f * (_e362.y - 0.5f))), 0f, 1f);
            let _e380 = bright;
            shade = mix(vec3<f32>(0.052f, 0.073f, 0.102f), vec3<f32>(0.57f, 0.628f, 0.69f), vec3(_e380));
            let _e384 = methane_1;
            if _e384 {
                let _e393 = bright;
                shade = mix(vec3<f32>(0.157f, 0.071f, 0.029f), vec3<f32>(0.795f, 0.427f, 0.167f), vec3(_e393));
            }
            let _e396 = dust_1;
            if _e396 {
                let _e405 = bright;
                shade = mix(vec3<f32>(0.194f, 0.068f, 0.028f), vec3<f32>(0.81f, 0.321f, 0.093f), vec3(_e405));
            }
            let _e410 = bright;
            let _e413 = ray_1;
            let _e414 = grSun;
            white = (smoothstep(0.12f, 0.79f, _e410) * pow(max(0f, dot(_e413, _e414)), 9f));
            let _e421 = shade;
            let _e426 = white;
            shade = (_e421 + (vec3<f32>(0.29f, 0.215f, 0.142f) * _e426));
            let _e429 = shade;
            let _e432 = grDay;
            shade = (_e429 * (0.058f + (0.942f * _e432)));
            let _e436 = shade;
            let _e441 = grFlash;
            let _e443 = bright;
            shade = (_e436 + ((vec3<f32>(0.039f, 0.051f, 0.081f) * _e441) * _e443));
            let _e447 = weight;
            let _e450 = stride;
            let _e452 = rho;
            let _e454 = dust_1;
            if _e454 {
                local_6 = 1.7f;
            } else {
                local_6 = 2.64f;
            }
            let _e458 = local_6;
            alpha = ((1f - _e447) * (1f - exp(((-(_e450) * _e452) * _e458))));
            let _e464 = color;
            let _e465 = alpha;
            let _e466 = shade;
            color = (_e464 + (_e465 * _e466));
            let _e469 = weight;
            let _e470 = alpha;
            weight = (_e469 + _e470);
            let _e472 = weight;
            if (_e472 > 0.987f) {
                break;
            }
        }
        continuing {
            let _e185 = i;
            i = (_e185 + 1i);
        }
    }
    let _e475 = color;
    let _e477 = weight;
    let _e480 = (_e475 / vec3(max(0.0001f, _e477)));
    let _e481 = weight;
    let _e485 = start;
    return vec4<f32>(_e480.x, _e480.y, _e480.z, (_e481 * (1f - smoothstep(6f, 13f, _e485))));
}

fn pv_main() {
    var ray_2: vec3<f32>;
    var alt: f32;
    var sun: f32;
    var air_2: f32;
    var high_1: f32;
    var fairHaze: f32;
    var t_1: f32;
    var hearth: f32;
    var spot: vec2<f32>;
    var coord: vec2<f32>;
    var deep: f32;
    var rolled: vec2<f32>;
    var lump: f32;
    var wisps: f32;
    var cloud: f32;
    var shaft: f32;
    var color_1: vec3<f32> = vec3(0f);
    var cover: f32 = 0f;
    var base_1: f32;
    var lift: f32;
    var obscure: f32;
    var soft: vec3<f32>;
    var squall: vec3<f32>;
    var storm: vec4<f32>;
    var h_1: vec2<f32>;
    var az: f32;
    var fall: f32;
    var wiggle: f32;
    var mainLine: f32;
    var offshoot: f32;
    var branch: f32;
    var core: f32;
    var front: f32;
    var roll: f32;
    var wind_1: f32;
    var ochre: vec3<f32>;
    var billows: vec4<f32>;
    var methane_2: bool;
    var local_7: vec3<f32>;
    var pale: vec3<f32>;
    var local_8: vec3<f32>;
    var dark: vec3<f32>;
    var stratified: f32;
    var coverCloud: f32;
    var methaneCloud: vec4<f32>;
    var local_9: f32;
    var local_10: f32;
    var fog: f32;
    var veil: f32;
    var glow: f32;
    var start_1: f32;

    let _e51 = skyRay_1;
    ray_2 = normalize(_e51);
    let _e54 = ray_2;
    alt = _e54.y;
    let _e57 = alt;
    if (_e57 < -0.15f) {
        discard;
    }
    let _e61 = ray_2;
    let _e62 = grSun;
    sun = clamp(dot(_e61, _e62), 0f, 1f);
    let _e68 = grWeather;
    air_2 = _e68.y;
    let _e73 = grEye;
    let _e75 = grAnchor;
    high_1 = smoothstep(80f, 1600f, (_e73.y - _e75.y));
    let _e83 = alt;
    let _e88 = high_1;
    fairHaze = ((1f - smoothstep(0f, 0.083f, abs(_e83))) * (1f - _e88));
    let _e92 = grTerrain;
    if (_e92 == 3f) {
        let _e95 = fairHaze;
        fairHaze = (_e95 * 0.51f);
    }
    let _e98 = grKind;
    let _e101 = air_2;
    if ((_e98 == 1f) && (_e101 < 0.002f)) {
        {
            let _e105 = grHaze;
            let _e106 = fairHaze;
            let _e109 = grCloud;
            pv_fragColor = vec4<f32>(_e105.x, _e105.y, _e105.z, ((_e106 * 0.85f) * _e109));
            return;
        }
    }
    let _e115 = grTime;
    t_1 = (_e115 * 0.0135f);
    let _e123 = alt;
    hearth = (1f - smoothstep(-0.07f, 0.59f, _e123));
    let _e127 = ray_2;
    let _e130 = alt;
    spot = (_e127.xz / vec2((max(0f, _e130) + 0.085f)));
    let _e137 = spot;
    let _e142 = t_1;
    coord = (_e137 + (vec2<f32>(-0.76f, 0.41f) * _e142));
    let _e146 = coord;
    let _e149 = weatherField((_e146 * 1.31f));
    deep = _e149;
    let _e151 = coord;
    let _e158 = deep;
    rolled = ((_e151 * 3f) + (vec2<f32>(0.37f, -0.76f) * _e158));
    let _e162 = rolled;
    let _e163 = weatherField(_e162);
    lump = _e163;
    let _e165 = rolled;
    let _e168 = t_1;
    let _e172 = lump;
    let _e176 = noiseAt(((_e165 * 5.61f) + vec2<f32>((_e168 * 0.4f), (2.4f * _e172))));
    wisps = _e176;
    let _e179 = deep;
    let _e182 = lump;
    let _e186 = wisps;
    cloud = (((0.61f * _e179) + (0.31f * _e182)) + (0.08f * _e186));
    let _e192 = ray_2;
    let _e201 = alt;
    let _e204 = t_1;
    let _e209 = weatherField((((_e192.xz * vec2<f32>(19f, 23f)) + (vec2<f32>(0.73f, 2f) * _e201)) + vec2((_e204 * 0.61f))));
    shaft = smoothstep(0.35f, 0.68f, _e209);
    let _e217 = grKind;
    if (_e217 == 1f) {
        {
            let _e222 = cloud;
            let _e224 = air_2;
            base_1 = smoothstep(0.18f, 0.79f, (_e222 + (0.09f * _e224)));
            let _e229 = rolled;
            let _e230 = grSun;
            let _e239 = weatherField((_e229 + (normalize((_e230.xz + vec2(0.0001f))) * 0.13f)));
            let _e240 = lump;
            lift = (_e239 - _e240);
            let _e245 = air_2;
            let _e247 = hearth;
            obscure = smoothstep(0.03f, 0.93f, (_e245 + (0.16f * _e247)));
            let _e260 = base_1;
            soft = mix(vec3<f32>(0.46f, 0.51f, 0.56f), vec3<f32>(0.11f, 0.155f, 0.207f), vec3(_e260));
            let _e272 = base_1;
            squall = mix(vec3<f32>(0.235f, 0.287f, 0.317f), vec3<f32>(0.046f, 0.063f, 0.071f), vec3(_e272));
            let _e276 = soft;
            let _e277 = squall;
            let _e278 = obscure;
            let _e282 = lift;
            color_1 = (mix(_e276, _e277, vec3(_e278)) + vec3((0.086f * _e282)));
            let _e286 = color_1;
            let _e291 = sun;
            let _e296 = base_1;
            color_1 = (_e286 + ((vec3<f32>(0.19f, 0.178f, 0.124f) * pow(_e291, 7f)) * (1f - _e296)));
            let _e300 = color_1;
            let _e301 = hearth;
            let _e304 = shaft;
            color_1 = (_e300 + vec3((_e301 * (0.039f + (0.091f * _e304)))));
            let _e310 = color_1;
            let _e313 = grDay;
            color_1 = (_e310 * (0.064f + (0.936f * _e313)));
            let _e317 = ray_2;
            let _e318 = air_2;
            let _e321 = bank(_e317, _e318, false, false);
            storm = _e321;
            let _e323 = color_1;
            let _e324 = storm;
            let _e326 = storm;
            color_1 = mix(_e323, _e324.xyz, vec3((_e326.w * 0.91f)));
            let _e332 = grFlash;
            if (_e332 > 0.001f) {
                {
                    let _e335 = ray_2;
                    h_1 = normalize((_e335.xz + vec2(0.0001f)));
                    let _e342 = h_1;
                    az = dot(_e342, vec2<f32>(0.93675f, 0.35f));
                    let _e348 = ray_2;
                    if (_e348.z < 0f) {
                        {
                            let _e352 = alt;
                            fall = _e352;
                            let _e354 = fall;
                            let _e359 = noiseAt(vec2<f32>((_e354 * 91f), 3f));
                            let _e364 = fall;
                            let _e369 = noiseAt(vec2<f32>((_e364 * 29f), 4f));
                            let _e377 = fall;
                            wiggle = ((((_e359 - 0.5f) * 0.021f) + ((_e369 - 0.5f) * 0.056f)) + (0.054f * sin((12f * _e377))));
                            let _e383 = az;
                            let _e384 = wiggle;
                            mainLine = abs((_e383 - _e384));
                            let _e388 = az;
                            let _e389 = wiggle;
                            let _e395 = fall;
                            let _e400 = fall;
                            let _e405 = noiseAt(vec2<f32>((_e400 * 54f), 2f));
                            offshoot = abs((((_e388 - (_e389 * 0.71f)) - (0.38f * (0.33f - _e395))) - (0.064f * _e405)));
                            let _e410 = offshoot;
                            let _e417 = fall;
                            let _e423 = fall;
                            branch = ((exp((-(_e410) * 298f)) * smoothstep(0.09f, 0.19f, _e417)) * (1f - smoothstep(0.27f, 0.34f, _e423)));
                            let _e428 = mainLine;
                            let _e434 = branch;
                            let _e440 = fall;
                            core = ((exp((-(_e428) * 248f)) + (0.21f * _e434)) * (1f - smoothstep(0.32f, 0.54f, _e440)));
                            let _e445 = color_1;
                            let _e450 = grFlash;
                            let _e452 = core;
                            let _e456 = az;
                            let _e467 = fall;
                            color_1 = (_e445 + (((vec3<f32>(0.65f, 0.756f, 1f) * _e450) * ((_e452 * 0.83f) + (0.29f * exp((-(abs(_e456)) * 5.3f))))) * smoothstep(0.005f, 0.15f, _e467)));
                        }
                    }
                }
            }
            let _e471 = air_2;
            let _e475 = base_1;
            let _e479 = storm;
            let _e490 = air_2;
            cover = (clamp(((((_e471 * 0.95f) + (0.13f * _e475)) + (0.31f * _e479.w)) * 1.31f), 0f, 1f) * smoothstep(0f, 0.19f, _e490));
        }
    } else {
        let _e493 = grKind;
        if (_e493 == 2f) {
            {
                let _e501 = air_2;
                let _e504 = alt;
                let _e506 = cloud;
                front = smoothstep(-0.061f, 0.12f, ((((0.166f + (0.32f * _e501)) - _e504) + (_e506 * 0.34f)) - 0.17f));
                let _e515 = ray_2;
                let _e519 = ray_2;
                let _e523 = grTime;
                let _e528 = alt;
                let _e530 = deep;
                let _e535 = weatherField(vec2<f32>((((12f * _e515.x) + (7f * _e519.z)) - (_e523 * 0.094f)), ((11f * _e528) + (_e530 * 2.7f))));
                roll = _e535;
                let _e538 = cloud;
                let _e541 = roll;
                wind_1 = ((0.69f * _e538) + (0.31f * _e541));
                let _e553 = wind_1;
                ochre = mix(vec3<f32>(0.235f, 0.08f, 0.037f), vec3<f32>(0.84f, 0.376f, 0.129f), vec3(_e553));
                let _e561 = ochre;
                let _e562 = front;
                color_1 = mix(vec3<f32>(0.594f, 0.274f, 0.121f), _e561, vec3(_e562));
                let _e565 = color_1;
                let _e570 = sun;
                let _e576 = air_2;
                color_1 = (_e565 + ((vec3<f32>(0.18f, 0.107f, 0.074f) * pow(_e570, 15f)) * (1f - (0.78f * _e576))));
                let _e581 = color_1;
                let _e583 = grDay;
                color_1 = (_e581 * (0.087f + (_e583 * 0.913f)));
                let _e588 = air_2;
                if (_e588 > 0.19f) {
                    {
                        let _e591 = ray_2;
                        let _e592 = air_2;
                        let _e595 = bank(_e591, _e592, true, false);
                        billows = _e595;
                        let _e597 = color_1;
                        let _e598 = billows;
                        let _e600 = billows;
                        let _e606 = air_2;
                        color_1 = mix(_e597, _e598.xyz, vec3(((_e600.w * 0.84f) * smoothstep(0.19f, 0.62f, _e606))));
                    }
                }
                let _e611 = air_2;
                let _e614 = front;
                let _e619 = hearth;
                cover = ((_e611 * (0.56f + (0.42f * _e614))) + (0.15f * _e619));
            }
        } else {
            {
                let _e622 = grKind;
                methane_2 = (_e622 == 3f);
                let _e626 = methane_2;
                if _e626 {
                    local_7 = vec3<f32>(0.637f, 0.317f, 0.113f);
                } else {
                    local_7 = vec3<f32>(0.84f, 0.532f, 0.136f);
                }
                let _e636 = local_7;
                pale = _e636;
                let _e638 = methane_2;
                if _e638 {
                    local_8 = vec3<f32>(0.132f, 0.073f, 0.043f);
                } else {
                    local_8 = vec3<f32>(0.399f, 0.188f, 0.031f);
                }
                let _e648 = local_8;
                dark = _e648;
                let _e650 = ray_2;
                let _e654 = ray_2;
                let _e659 = t_1;
                let _e661 = alt;
                let _e664 = deep;
                let _e669 = weatherField(vec2<f32>((((_e650.x * 1.7f) + (_e654.z * 0.6f)) - _e659), ((_e661 * 10f) + (_e664 * 0.71f))));
                stratified = _e669;
                let _e674 = stratified;
                let _e677 = cloud;
                coverCloud = smoothstep(0.26f, 0.76f, ((0.53f * _e674) + (0.47f * _e677)));
                let _e682 = pale;
                let _e683 = dark;
                let _e684 = coverCloud;
                let _e687 = air_2;
                color_1 = mix(_e682, _e683, vec3((_e684 * (0.32f + (0.51f * _e687)))));
                let _e693 = color_1;
                let _e694 = pale;
                let _e695 = hearth;
                let _e699 = shaft;
                color_1 = (_e693 + ((_e694 * _e695) * (0.157f + (0.23f * _e699))));
                let _e704 = color_1;
                let _e709 = sun;
                color_1 = (_e704 + (vec3<f32>(0.237f, 0.185f, 0.127f) * pow(_e709, 13f)));
                let _e714 = color_1;
                let _e717 = grDay;
                color_1 = (_e714 * (0.079f + (0.921f * _e717)));
                let _e721 = methane_2;
                let _e722 = air_2;
                if (_e721 && (_e722 > 0.27f)) {
                    {
                        let _e726 = ray_2;
                        let _e727 = air_2;
                        let _e730 = bank(_e726, _e727, false, true);
                        methaneCloud = _e730;
                        let _e732 = color_1;
                        let _e733 = methaneCloud;
                        let _e735 = methaneCloud;
                        let _e741 = air_2;
                        color_1 = mix(_e732, _e733.xyz, vec3(((_e735.w * 0.89f) * smoothstep(0.27f, 0.76f, _e741))));
                    }
                }
                let _e746 = methane_2;
                if _e746 {
                    let _e749 = air_2;
                    local_9 = (0.42f + (0.53f * _e749));
                } else {
                    let _e754 = air_2;
                    local_9 = (0.31f + (0.39f * _e754));
                }
                let _e758 = local_9;
                cover = _e758;
            }
        }
    }
    let _e759 = color_1;
    color_1 = pow(clamp(_e759, vec3(0f), vec3(1f)), vec3(0.69f));
    let _e771 = grKind;
    if (_e771 == 1f) {
        local_10 = 0.113f;
    } else {
        local_10 = 0.183f;
    }
    let _e777 = local_10;
    let _e778 = alt;
    fog = (1f - smoothstep(-0.01f, _e777, _e778));
    let _e782 = color_1;
    let _e783 = grHaze;
    let _e784 = fog;
    color_1 = mix(_e782, _e783, vec3(_e784));
    let _e787 = cover;
    let _e789 = fog;
    veil = mix(_e787, 0.998f, _e789);
    let _e792 = grTerrain;
    let _e795 = grKind;
    if ((_e792 == 3f) && (_e795 == 1f)) {
        {
            let _e799 = alt;
            let _e807 = grDay;
            let _e812 = air_2;
            glow = ((exp((-(max(_e799, 0f)) * 4.2f)) * (1f - _e807)) * (1f - (0.84f * _e812)));
            let _e817 = color_1;
            let _e823 = shaft;
            let _e827 = glow;
            color_1 = mix(_e817, (vec3<f32>(0.962f, 0.481f, 0.242f) + vec3((0.11f * _e823))), vec3(_e827));
            let _e830 = veil;
            let _e832 = glow;
            veil = max(_e830, (0.87f * _e832));
        }
    }
    let _e835 = grKind;
    if (_e835 == 1f) {
        {
            let _e840 = air_2;
            start_1 = smoothstep(0.002f, 0.17f, _e840);
            let _e843 = grHaze;
            let _e844 = color_1;
            let _e845 = start_1;
            color_1 = mix(_e843, _e844, vec3(_e845));
            let _e848 = fairHaze;
            let _e851 = veil;
            let _e852 = start_1;
            veil = mix((_e848 * 0.85f), _e851, _e852);
        }
    }
    let _e854 = color_1;
    let _e855 = veil;
    let _e856 = grCloud;
    let _e865 = alt;
    pv_fragColor = vec4<f32>(_e854.x, _e854.y, _e854.z, (clamp((_e855 * _e856), 0f, 0.998f) * smoothstep(-0.15f, -0.032f, _e865)));
    return;
}

fn main_1() {
    let _e51 = pv_uniforms;
    grFog = _e51.pv_grFog;
    let _e53 = pv_uniforms;
    grWeather = _e53.pv_grWeather;
    let _e55 = pv_uniforms;
    grSun = _e55.pv_grSun;
    let _e57 = pv_uniforms;
    grHaze = _e57.pv_grHaze;
    let _e59 = pv_uniforms;
    grTime = _e59.pv_grTime;
    let _e61 = pv_uniforms;
    grDay = _e61.pv_grDay;
    let _e63 = pv_uniforms;
    grFlash = _e63.pv_grFlash;
    let _e65 = pv_uniforms;
    grKind = _e65.pv_grKind;
    let _e67 = pv_uniforms;
    grMotion = _e67.pv_grMotion;
    let _e69 = pv_uniforms;
    grFade = _e69.pv_grFade;
    let _e71 = pv_uniforms;
    grCloud = _e71.pv_grCloud;
    let _e73 = pv_uniforms;
    grTerrain = _e73.pv_grTerrain;
    let _e75 = pv_uniforms;
    grEye = _e75.pv_grEye;
    let _e77 = pv_uniforms;
    grAnchor = _e77.pv_grAnchor;
    pv_main();
    return;
}

@fragment
fn main(@location(0) skyRay: vec3<f32>) -> FragmentOutput {
    skyRay_1 = skyRay;
    main_1();
    let _e72 = pv_fragColor;
    return FragmentOutput(_e72);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`grFog`,type:`vec4`,count:1,array:!1,offset:128,stride:16,columns:1,rows:4,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:144,stride:16,columns:1,rows:4,kind:`float`},{name:`grSun`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`grHaze`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`grTime`,type:`float`,count:1,array:!1,offset:188,stride:4,columns:1,rows:1,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:192,stride:4,columns:1,rows:1,kind:`float`},{name:`grFlash`,type:`float`,count:1,array:!1,offset:196,stride:4,columns:1,rows:1,kind:`float`},{name:`grKind`,type:`float`,count:1,array:!1,offset:200,stride:4,columns:1,rows:1,kind:`float`},{name:`grMotion`,type:`float`,count:1,array:!1,offset:204,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:208,stride:4,columns:1,rows:1,kind:`float`},{name:`grCloud`,type:`float`,count:1,array:!1,offset:212,stride:4,columns:1,rows:1,kind:`float`},{name:`grTerrain`,type:`float`,count:1,array:!1,offset:216,stride:4,columns:1,rows:1,kind:`float`},{name:`grEye`,type:`vec3`,count:1,array:!1,offset:224,stride:12,columns:1,rows:3,kind:`float`},{name:`grAnchor`,type:`vec3`,count:1,array:!1,offset:240,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:256,textures:[{name:`grNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};