var e={label:`coast-high`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_yardEye: vec3<f32>,
    pv_yardHaze: vec3<f32>,
    pv_yardSun: vec3<f32>,
    pv_yardNight: f32,
    pv_yardTime: f32,
}

struct VertexOutput {
    @location(0) land: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> land: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e19 = position_1;
    land = _e19;
    let _e21 = projectionMatrix;
    let _e22 = modelViewMatrix;
    let _e24 = position_1;
    gl_Position = ((_e21 * _e22) * vec4<f32>(_e24.x, _e24.y, _e24.z, 1f));
    return;
}

fn main_1() {
    let _e20 = pv_uniforms;
    modelViewMatrix = _e20.pv_modelViewMatrix;
    let _e22 = pv_uniforms;
    projectionMatrix = _e22.pv_projectionMatrix;
    pv_main();
    let _e25 = gl_Position;
    let _e27 = gl_Position;
    gl_Position.z = ((_e25.z + _e27.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e26 = land;
    let _e28 = gl_Position;
    return VertexOutput(_e26, _e28);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_yardEye: vec3<f32>,
    pv_yardHaze: vec3<f32>,
    pv_yardSun: vec3<f32>,
    pv_yardNight: f32,
    pv_yardTime: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const sweep: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.813f, 0.582f), vec2<f32>(-0.582f, 0.813f));

var<private> yardEye: vec3<f32>;
var<private> yardHaze: vec3<f32>;
var<private> yardSun: vec3<f32>;
var<private> yardNight: f32;
var<private> yardTime: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_yardNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_yardNoise_sampler: sampler;
var<private> land_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_dFdy(value: f32) -> f32 {
    var value_1: f32;

    value_1 = value;
    let _e26 = value_1;
    let _e27 = dpdy(_e26);
    return -(_e27);
}

fn pv_dFdy_1(value_2: vec2<f32>) -> vec2<f32> {
    var value_3: vec2<f32>;

    value_3 = value_2;
    let _e26 = value_3;
    let _e27 = dpdy(_e26);
    return -(_e27);
}

fn pv_dFdy_2(value_4: vec3<f32>) -> vec3<f32> {
    var value_5: vec3<f32>;

    value_5 = value_4;
    let _e26 = value_5;
    let _e27 = dpdy(_e26);
    return -(_e27);
}

fn pv_dFdy_3(value_6: vec4<f32>) -> vec4<f32> {
    var value_7: vec4<f32>;

    value_7 = value_6;
    let _e26 = value_7;
    let _e27 = dpdy(_e26);
    return -(_e27);
}

fn saturate1_(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e27 = x_1;
    return clamp(_e27, 0f, 1f);
}

fn field(q: vec2<f32>) -> vec2<f32> {
    var q_1: vec2<f32>;
    var s: vec2<f32>;

    q_1 = q;
    let _e27 = q_1;
    s = fract(_e27);
    let _e30 = s;
    let _e31 = s;
    let _e35 = s;
    s = ((_e30 * _e31) * (vec2(3f) - (2f * _e35)));
    let _e40 = q_1;
    let _e42 = s;
    let _e50 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (((floor(_e40) + _e42) + vec2(0.5f)) / vec2(256f)));
    return (_e50.xy - vec2(0.5f));
}

fn basin(p: vec2<f32>) -> vec2<f32> {
    var p_1: vec2<f32>;
    var v: vec2<f32>;

    p_1 = p;
    let _e27 = p_1;
    let _e28 = field(_e27);
    v = _e28;
    let _e30 = p_1;
    p_1 = ((sweep * _e30) * 2.091f);
    let _e34 = v;
    let _e36 = p_1;
    let _e37 = v;
    let _e41 = field((_e36 + (_e37 * 0.78f)));
    v = (_e34 + (0.531f * _e41));
    let _e44 = p_1;
    p_1 = ((sweep * _e44) * 2.13f);
    let _e48 = v;
    let _e50 = p_1;
    let _e51 = v;
    let _e55 = field((_e50 - (_e51 * 0.93f)));
    v = (_e48 + (0.282f * _e55));
    let _e58 = v;
    let _e60 = p_1;
    let _e64 = field(((sweep * _e60) * 2.41f));
    v = (_e58 + (0.14f * _e64));
    let _e67 = v;
    return _e67;
}

fn wash(p_2: vec2<f32>, beach: f32, water: f32, look: vec3<f32>, air: f32, pixel: f32, across: f32, day: f32) -> vec3<f32> {
    var p_3: vec2<f32>;
    var beach_1: f32;
    var water_1: f32;
    var look_1: vec3<f32>;
    var air_1: f32;
    var pixel_1: f32;
    var across_1: f32;
    var day_1: f32;
    var t: f32;
    var exposed: f32;
    var shallow: f32;
    var drift: vec2<f32>;
    var driftLine: vec2<f32>;
    var swell: vec2<f32>;
    var normal: vec2<f32>;
    var spacing: f32;
    var resolved: f32;
    var phase: f32;
    var trains: f32;
    var breaker: f32;
    var n: vec3<f32>;
    var h: vec3<f32>;
    var sun: f32;
    var reflectivity: f32;
    var spark: f32;
    var shallowColor: vec3<f32> = vec3<f32>(0.068f, 0.306f, 0.284f);
    var blue: vec3<f32>;
    var creek: vec3<f32>;
    var body: vec3<f32>;
    var glow: vec3<f32>;
    var shore: f32;
    var surge: f32;
    var foam: f32;

    p_3 = p_2;
    beach_1 = beach;
    water_1 = water;
    look_1 = look;
    air_1 = air;
    pixel_1 = pixel;
    across_1 = across;
    day_1 = day;
    let _e41 = yardTime;
    t = _e41;
    let _e45 = water_1;
    exposed = smoothstep(0.15f, 0.83f, _e45);
    let _e51 = beach_1;
    shallow = smoothstep(-6f, 168f, _e51);
    let _e55 = t;
    let _e59 = t;
    drift = vec2<f32>((1.46f * _e55), (-0.26f * _e59));
    let _e63 = p_3;
    let _e64 = drift;
    let _e70 = field(((_e63 + _e64) * vec2<f32>(0.026f, 0.015f)));
    driftLine = _e70;
    let _e72 = p_3;
    let _e73 = drift;
    let _e79 = field(((_e72 + _e73) * vec2<f32>(0.082f, 0.038f)));
    swell = _e79;
    let _e81 = swell;
    let _e84 = p_3;
    let _e85 = drift;
    let _e90 = field(((sweep * (_e84 + _e85)) * 0.281f));
    normal = ((_e81 * 0.119f) + (_e90 * 0.114f));
    let _e95 = beach_1;
    let _e97 = swell;
    let _e102 = normal;
    spacing = ((_e95 + (2.55f * _e97.y)) + (2.23f * _e102.y));
    let _e111 = pixel_1;
    let _e113 = across_1;
    resolved = (1f - smoothstep(1.31f, 5f, max((0.234f * _e111), _e113)));
    let _e118 = spacing;
    let _e121 = t;
    let _e126 = driftLine;
    phase = (((_e118 * 0.446f) + (_e121 * 1.09f)) + (3.64f * _e126.y));
    let _e131 = phase;
    let _e134 = phase;
    let _e138 = swell;
    trains = (sin(_e131) + (0.39f * sin(((_e134 * 1.79f) + (0.96f * _e138.x)))));
    let _e149 = spacing;
    breaker = (1f - smoothstep(15f, 102f, _e149));
    let _e154 = normal;
    let _e157 = phase;
    let _e160 = exposed;
    let _e162 = breaker;
    let _e164 = resolved;
    normal.x = (_e154.x + ((((0.09f * cos(_e157)) * _e160) * _e162) * _e164));
    let _e167 = normal;
    let _e168 = p_3;
    let _e169 = drift;
    let _e177 = field(((_e168 + (_e169 * 0.36f)) * vec2<f32>(1.05f, 2.4f)));
    normal = (_e167 + (_e177 * 0.155f));
    let _e181 = normal;
    let _e182 = p_3;
    let _e183 = drift;
    let _e190 = field(((sweep * (_e182 - (_e183 * 0.4f))) * 3.2f));
    normal = (_e181 + (_e190 * 0.107f));
    let _e194 = normal;
    let _e197 = exposed;
    normal = (_e194 * (0.32f + (0.94f * _e197)));
    let _e201 = normal;
    let _e204 = normal;
    n = normalize(vec3<f32>(_e201.x, 1f, _e204.y));
    let _e209 = look_1;
    let _e210 = yardSun;
    h = normalize(((_e209 + _e210) + vec3(0.001f)));
    let _e218 = n;
    let _e219 = h;
    sun = max(0f, dot(_e218, _e219));
    let _e224 = look_1;
    let _e225 = n;
    let _e227 = saturate1_(dot(_e224, _e225));
    reflectivity = pow((1f - _e227), 3f);
    let _e232 = sun;
    let _e236 = sun;
    spark = (pow(_e232, 230f) + (0.61f * pow(_e236, 37f)));
    let _e247 = shallowColor;
    let _e252 = shallow;
    blue = mix(_e247, vec3<f32>(0.018f, 0.138f, 0.187f), vec3(_e252));
    let _e256 = blue;
    let _e263 = beach_1;
    blue = mix(_e256, vec3<f32>(0.013f, 0.082f, 0.127f), vec3(smoothstep(102f, 3440f, _e263)));
    let _e278 = air_1;
    creek = mix(vec3<f32>(0.122f, 0.219f, 0.182f), vec3<f32>(0.048f, 0.139f, 0.149f), vec3(smoothstep(-0.046f, 0.164f, _e278)));
    let _e283 = creek;
    let _e284 = blue;
    let _e285 = exposed;
    let _e290 = swell;
    let _e295 = swell;
    let _e300 = driftLine;
    body = (mix(_e283, _e284, vec3(_e285)) * (((1f + (0.154f * _e290.y)) + (0.075f * _e295.x)) + (0.182f * _e300.x)));
    let _e316 = yardSun;
    glow = mix(vec3<f32>(1f, 0.51f, 0.19f), vec3<f32>(1f, 0.933f, 0.814f), vec3(smoothstep(0.04f, 0.44f, _e316.y)));
    let _e322 = body;
    let _e325 = day_1;
    body = (_e322 * (0.067f + (0.95f * _e325)));
    let _e329 = body;
    let _e330 = yardHaze;
    let _e333 = day_1;
    let _e339 = reflectivity;
    body = mix(_e329, (_e330 * (0.415f + (0.224f * _e333))), vec3((0.026f + (0.731f * _e339))));
    let _e344 = body;
    let _e345 = glow;
    let _e346 = spark;
    let _e351 = pixel_1;
    let _e361 = yardSun;
    body = (_e344 + (((_e345 * _e346) * (0.81f + (1.91f / (1f + (_e351 * 0.38f))))) * smoothstep(-0.025f, 0.16f, _e361.y)));
    let _e366 = exposed;
    let _e367 = breaker;
    let _e372 = pixel_1;
    shore = ((_e366 * _e367) * (1f - smoothstep(10f, 48f, _e372)));
    let _e378 = trains;
    let _e380 = swell;
    let _e384 = swell;
    let _e389 = normal;
    let _e394 = driftLine;
    surge = (((((0.612f * _e378) + _e380.x) + (0.49f * _e384.y)) + (0.71f * _e389.x)) + (0.24f * _e394.x));
    let _e399 = shore;
    let _e404 = surge;
    let _e407 = resolved;
    foam = (_e399 * mix(0.124f, (0.65f * smoothstep(0.49f, 0.893f, _e404)), _e407));
    let _e411 = foam;
    let _e416 = pixel_1;
    let _e420 = spacing;
    let _e423 = t;
    let _e425 = swell;
    let _e436 = pixel_1;
    foam = (_e411 + ((0.69f * (1f - smoothstep(0.1f, (5.75f + (_e416 * 0.24f)), abs((_e420 + (1.79f * sin(((0.63f * _e423) + _e425.x)))))))) / (1f + (_e436 * 0.074f))));
    let _e442 = body;
    let _e449 = day_1;
    let _e453 = foam;
    let _e454 = saturate1_(_e453);
    return mix(_e442, (vec3<f32>(0.881f, 0.916f, 0.85f) * (0.032f + (0.91f * _e449))), vec3(_e454));
}

fn pv_main() {
    var p_4: vec2<f32>;
    var r: f32;
    var delta: vec3<f32>;
    var d: f32;
    var look_2: vec3<f32>;
    var pixel_2: f32;
    var day_2: f32;
    var warp: vec2<f32>;
    var shoal: vec2<f32>;
    var shore_1: f32;
    var across_2: f32;
    var surf: f32;
    var color: vec3<f32> = vec3(0f);
    var wet: f32 = 0f;
    var q_2: vec2<f32>;
    var edge: f32;
    var channel: vec2<f32>;
    var fine: vec2<f32>;
    var m: f32;
    var estuary: f32;
    var creek_1: f32;
    var island: f32;
    var marsh: f32;
    var inland: f32;
    var way: f32;
    var bay: f32;
    var local: f32;
    var track: f32;
    var blur: f32;
    var mud: f32;
    var tussocks: f32;
    var grain: f32;
    var ridge: vec2<f32>;
    var meadow: f32;
    var reeds: f32;
    var sand: vec3<f32>;
    var grass: vec3<f32>;
    var trim: f32;
    var rut: f32;
    var shoulder: f32;
    var road: f32;
    var strip: f32;
    var pane: f32;
    var points: f32;
    var development: f32;
    var town: f32;
    var water_2: vec3<f32>;
    var haze: f32;
    var edge_1: f32;

    let _e25 = land_1;
    p_4 = _e25.xz;
    let _e28 = p_4;
    r = length(_e28);
    let _e31 = r;
    if (_e31 > 24100f) {
        discard;
    }
    let _e34 = yardEye;
    let _e35 = land_1;
    delta = (_e34 - _e35);
    let _e38 = delta;
    d = length(_e38);
    let _e41 = delta;
    let _e43 = d;
    look_2 = (_e41 / vec3(max(1f, _e43)));
    let _e50 = p_4;
    let _e51 = dpdx(_e50);
    let _e53 = p_4;
    let _e54 = pv_dFdy_1(_e53);
    pixel_2 = min(400f, max(0.011f, max(length(_e51), length(_e54))));
    let _e63 = yardSun;
    day_2 = smoothstep(-0.08f, 0.21f, _e63.y);
    let _e67 = p_4;
    let _e74 = basin(((_e67 * 0.00072f) + vec2<f32>(16.32f, 28.35f)));
    warp = _e74;
    let _e76 = p_4;
    let _e80 = warp;
    let _e84 = basin((((sweep * _e76) * 0.00463f) + (_e80 * 0.9f)));
    shoal = _e84;
    let _e86 = p_4;
    let _e91 = p_4;
    let _e96 = p_4;
    let _e104 = shoal;
    shore_1 = ((((_e86.x - 535f) - (0.053f * _e91.y)) - (32f * sin((_e96.y * 0.002f)))) - (14f * _e104.x));
    let _e109 = shore_1;
    let _e110 = fwidth(_e109);
    across_2 = _e110;
    let _e114 = across_2;
    let _e118 = across_2;
    let _e123 = shore_1;
    surf = smoothstep(((-0.86f * _e114) - 2f), ((_e118 * 0.86f) + 1f), _e123);
    let _e131 = surf;
    if (_e131 < 0.999f) {
        {
            let _e134 = p_4;
            q_2 = abs((_e134 + vec2<f32>(20f, 7f)));
            let _e141 = q_2;
            let _e145 = q_2;
            let _e150 = q_2;
            let _e152 = q_2;
            edge = max(max((_e141.x - 146f), (_e145.y - 122f)), (((_e150.x + _e152.y) - 239f) * 0.7071f));
            let _e161 = p_4;
            let _e166 = warp;
            let _e174 = basin((((_e161 * vec2<f32>(0.00154f, 0.00261f)) + (_e166 * 0.87f)) + vec2<f32>(29.3f, 17.4f)));
            channel = _e174;
            let _e176 = p_4;
            let _e179 = shoal;
            let _e183 = field(((_e176 * 0.092f) + (_e179 * 1.62f)));
            fine = _e183;
            let _e185 = channel;
            let _e188 = channel;
            let _e193 = shoal;
            let _e198 = shoal;
            let _e203 = fine;
            m = ((((_e185.x - (0.43f * _e188.y)) + (0.179f * _e193.y)) + (0.072f * _e198.x)) + (0.041f * _e203.x));
            let _e208 = p_4;
            let _e213 = p_4;
            let _e218 = warp;
            let _e223 = shoal;
            estuary = ((((_e208.y + 980f) + (0.113f * _e213.x)) + (1190f * _e218.y)) + (319f * _e223.x));
            let _e232 = estuary;
            creek_1 = ((0.159f * (1f - smoothstep(25f, 156f, abs(_e232)))) - 0.061f);
            let _e245 = shore_1;
            island = (1f - smoothstep(-361f, -138f, _e245));
            let _e249 = m;
            let _e251 = warp;
            let _e255 = creek_1;
            marsh = ((_e249 + (0.44f * _e251.x)) + _e255);
            let _e260 = edge;
            let _e262 = island;
            inland = (smoothstep(25f, 97f, _e260) * _e262);
            let _e265 = p_4;
            let _e268 = p_4;
            let _e278 = p_4;
            let _e283 = p_4;
            way = abs((_e265.y - ((31f - ((_e268.x + 148f) * 0.085f)) + ((19f * smoothstep(600f, 1350f, -(_e278.x))) * sin((_e283.x * 0.0018f))))));
            let _e293 = p_4;
            let _e300 = p_4;
            bay = max((abs((_e293.x + 2740f)) - 530f), (abs((_e300.y - 540f)) - 345f));
            let _e309 = p_4;
            if (_e309.x < -139f) {
                let _e314 = way;
                local = _e314;
            } else {
                local = 100000f;
            }
            let _e317 = local;
            track = _e317;
            let _e319 = inland;
            let _e322 = track;
            let _e326 = bay;
            inland = (_e319 * (smoothstep(9f, 31f, _e322) * smoothstep(23f, 184f, _e326)));
            let _e333 = pixel_2;
            blur = min(0.114f, (0.004f + (0.0021f * _e333)));
            let _e339 = blur;
            let _e342 = blur;
            let _e344 = marsh;
            let _e346 = inland;
            wet = (smoothstep((0.03f - _e339), (0.056f + _e342), _e344) * _e346);
            let _e351 = marsh;
            mud = (1f - smoothstep(0.014f, 0.153f, abs((_e351 - 0.034f))));
            let _e358 = p_4;
            let _e361 = fine;
            let _e363 = field(((_e358 * 0.405f) + _e361));
            tussocks = _e363.y;
            let _e366 = p_4;
            let _e369 = textureSample(pv_yardNoise_texture, pv_yardNoise_sampler, (_e366 * 0.0079f));
            grain = (_e369.z - 0.5f);
            let _e374 = p_4;
            let _e379 = shoal;
            let _e383 = field(((_e374 * vec2<f32>(0.054f, 0.012f)) + vec2(_e379.y)));
            ridge = _e383;
            let _e386 = shoal;
            let _e392 = fine;
            let _e397 = tussocks;
            let _e401 = grain;
            let _e405 = channel;
            let _e410 = ridge;
            meadow = ((((((0.422f + (_e386.y * 0.38f)) + (0.356f * _e392.x)) + (0.24f * _e397)) + (0.16f * _e401)) + (0.178f * _e405.x)) + (0.14f * _e410.x));
            let _e417 = meadow;
            reeds = smoothstep(0.32f, 0.68f, _e417);
            let _e430 = fine;
            let _e435 = shoal;
            let _e440 = grain;
            sand = mix(vec3<f32>(0.224f, 0.183f, 0.124f), vec3<f32>(0.53f, 0.45f, 0.32f), vec3((((0.58f + (0.42f * _e430.y)) + (0.29f * _e435.x)) + (0.173f * _e440))));
            let _e454 = reeds;
            grass = mix(vec3<f32>(0.046f, 0.073f, 0.035f), vec3<f32>(0.217f, 0.224f, 0.098f), vec3(_e454));
            let _e458 = grass;
            let _e461 = grain;
            let _e465 = tussocks;
            let _e469 = fine;
            let _e474 = shoal;
            grass = (_e458 * ((((0.95f + (0.68f * _e461)) + (0.46f * _e465)) + (0.34f * _e469.x)) + (0.217f * _e474.x)));
            let _e479 = grass;
            let _e480 = sand;
            let _e483 = meadow;
            let _e485 = channel;
            color = mix(_e479, _e480, vec3(smoothstep(0.56f, 0.83f, (_e483 + (0.237f * _e485.y)))));
            let _e492 = color;
            let _e493 = sand;
            let _e496 = mud;
            let _e499 = inland;
            color = mix(_e492, (_e493 * 0.894f), vec3(((_e496 * 0.95f) * _e499)));
            let _e503 = color;
            let _e508 = mud;
            let _e514 = marsh;
            let _e517 = inland;
            color = mix(_e503, vec3<f32>(0.195f, 0.17f, 0.12f), vec3((((_e508 * 0.68f) * smoothstep(-0.04f, 0.04f, _e514)) * _e517)));
            let _e521 = color;
            let _e522 = sand;
            let _e527 = edge;
            let _e529 = tussocks;
            let _e533 = fine;
            color = mix(_e521, _e522, vec3((0.68f * (1f - smoothstep(2f, 31f, ((_e527 + (12f * _e529)) + (9f * _e533.y)))))));
            let _e542 = color;
            let _e543 = sand;
            let _e548 = shore_1;
            let _e550 = shoal;
            let _e555 = fine;
            let _e560 = ridge;
            color = mix(_e542, _e543, vec3(smoothstep(-102f, -42f, (((_e548 + (34f * _e550.y)) + (22f * _e555.x)) + (27f * _e560.x)))));
            let _e567 = color;
            let _e568 = sand;
            let _e575 = shore_1;
            color = mix(_e567, (_e568 * 0.645f), vec3((1f - smoothstep(-4f, 23f, -(_e575)))));
            let _e584 = pixel_2;
            let _e588 = edge;
            let _e589 = bay;
            let _e592 = fine;
            let _e597 = tussocks;
            trim = (1f - smoothstep(2f, (8f + (_e584 * 0.31f)), ((min(_e588, _e589) + (3f * _e592.y)) + (2.31f * _e597))));
            let _e603 = color;
            let _e610 = grain;
            let _e614 = ridge;
            let _e619 = trim;
            color = mix(_e603, (vec3<f32>(0.157f, 0.149f, 0.124f) * ((0.83f + (0.53f * _e610)) + (0.32f * _e614.x))), vec3(_e619));
            let _e622 = edge;
            let _e626 = ridge;
            rut = abs(((_e622 - 9.1f) + (0.36f * _e626.x)));
            let _e632 = color;
            let _e638 = pixel_2;
            let _e642 = rut;
            let _e648 = pixel_2;
            color = (_e632 * (1f - ((0.24f * (1f - smoothstep(0.93f, (2.1f + (_e638 * 0.23f)), _e642))) / (1f + (0.18f * _e648)))));
            let _e654 = track;
            let _e656 = pixel_2;
            if (_e654 < (18f + _e656)) {
                {
                    let _e662 = pixel_2;
                    let _e664 = track;
                    shoulder = (1f - smoothstep(7f, (11f + _e662), _e664));
                    let _e671 = pixel_2;
                    let _e676 = pixel_2;
                    let _e679 = track;
                    road = (1f - smoothstep((5.43f - (0.45f * _e671)), (5.86f + (0.44f * _e676)), _e679));
                    let _e683 = color;
                    let _e684 = sand;
                    let _e687 = shoulder;
                    color = mix(_e683, (_e684 * 0.86f), vec3(_e687));
                    let _e690 = color;
                    let _e697 = fine;
                    let _e702 = road;
                    color = mix(_e690, (vec3<f32>(0.091f, 0.086f, 0.084f) * (0.92f + (0.26f * _e697.x))), vec3(_e702));
                    let _e705 = track;
                    let _e709 = track;
                    strip = min(abs((_e705 - 5.01f)), _e709);
                    let _e712 = color;
                    let _e720 = pixel_2;
                    let _e722 = strip;
                    let _e726 = pixel_2;
                    color = mix(_e712, vec3<f32>(0.59f, 0.53f, 0.36f), vec3(((1f - smoothstep(0.025f, (0.18f + _e720), _e722)) / (1f + (_e726 * 3.1f)))));
                }
            }
            let _e733 = color;
            let _e735 = day_2;
            let _e739 = yardSun;
            color = (_e733 * (0.02f + (_e735 * (0.37f + (0.95f * max(0f, _e739.y))))));
            let _e747 = p_4;
            let _e750 = field((_e747 * 0.169f));
            pane = _e750.x;
            let _e754 = pane;
            points = (max(0f, (_e754 - 0.329f)) * 3.4f);
            let _e765 = bay;
            development = (1f - smoothstep(-79f, 73f, _e765));
            let _e771 = p_4;
            let _e777 = shoal;
            town = (smoothstep(4190f, 7760f, -(_e771.y)) * smoothstep(0.04f, 0.36f, _e777.y));
            let _e782 = color;
            let _e783 = yardNight;
            let _e784 = points;
            let _e791 = development;
            let _e792 = town;
            color = (_e782 + (((_e783 * _e784) * vec3<f32>(0.95f, 0.497f, 0.176f)) * max(_e791, _e792)));
        }
    }
    let _e796 = wet;
    let _e797 = surf;
    if (max(_e796, _e797) > 0.001f) {
        {
            let _e801 = p_4;
            let _e802 = shore_1;
            let _e803 = surf;
            let _e804 = look_2;
            let _e806 = warp;
            let _e809 = pixel_2;
            let _e810 = across_2;
            let _e811 = day_2;
            let _e812 = wash(_e801, _e802, _e803, _e804, (0.13f + _e806.x), _e809, _e810, _e811);
            water_2 = _e812;
            let _e814 = color;
            let _e815 = water_2;
            let _e816 = wet;
            let _e817 = surf;
            color = mix(_e814, _e815, vec3(max(_e816, _e817)));
        }
    }
    let _e823 = d;
    haze = (1f - exp((-(max(0f, (_e823 - 113f))) * 0.000126f)));
    let _e833 = color;
    let _e834 = yardHaze;
    let _e836 = haze;
    color = mix(_e833, _e834, vec3(min(0.996f, _e836)));
    let _e843 = r;
    edge_1 = (1f - smoothstep(13100f, 24100f, _e843));
    let _e847 = edge_1;
    let _e851 = yardEye;
    edge_1 = (_e847 * (1f - smoothstep(2400f, 7900f, _e851.y)));
    let _e856 = color;
    let _e857 = edge_1;
    pv_fragColor = vec4<f32>(_e856.x, _e856.y, _e856.z, _e857);
    return;
}

fn main_1() {
    let _e25 = pv_uniforms;
    yardEye = _e25.pv_yardEye;
    let _e27 = pv_uniforms;
    yardHaze = _e27.pv_yardHaze;
    let _e29 = pv_uniforms;
    yardSun = _e29.pv_yardSun;
    let _e31 = pv_uniforms;
    yardNight = _e31.pv_yardNight;
    let _e33 = pv_uniforms;
    yardTime = _e33.pv_yardTime;
    pv_main();
    return;
}

@fragment
fn main(@location(0) land: vec3<f32>) -> FragmentOutput {
    land_1 = land;
    main_1();
    let _e38 = pv_fragColor;
    return FragmentOutput(_e38);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`yardEye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`yardHaze`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`yardSun`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`},{name:`yardNight`,type:`float`,count:1,array:!1,offset:172,stride:4,columns:1,rows:1,kind:`float`},{name:`yardTime`,type:`float`,count:1,array:!1,offset:176,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:192,textures:[{name:`yardNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};