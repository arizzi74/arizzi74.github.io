var e={label:`plume-high`,vertex:`struct PeriluneUniforms {
    pv_head: f32,
    pv_slope: f32,
    pv_extent: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_power: f32,
    pv_clock: f32,
    pv_expansion: f32,
    pv_ship: f32,
    pv_eye: vec3<f32>,
}

struct VertexOutput {
    @location(0) entry: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> head: f32;
var<private> slope: f32;
var<private> extent: f32;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> entry: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var z: f32;

    let _e28 = position_1;
    let _e32 = extent;
    z = ((_e28.z + 1f) * _e32);
    let _e35 = position_1;
    let _e37 = head;
    let _e38 = z;
    let _e39 = slope;
    let _e42 = (_e35.xy * (_e37 + (_e38 * _e39)));
    let _e43 = z;
    entry = vec3<f32>(_e42.x, _e42.y, _e43);
    let _e48 = projectionMatrix;
    let _e49 = modelViewMatrix;
    let _e51 = entry;
    gl_Position = ((_e48 * _e49) * vec4<f32>(_e51.x, _e51.y, _e51.z, 1f));
    return;
}

fn main_1() {
    let _e29 = pv_uniforms;
    head = _e29.pv_head;
    let _e31 = pv_uniforms;
    slope = _e31.pv_slope;
    let _e33 = pv_uniforms;
    extent = _e33.pv_extent;
    let _e35 = pv_uniforms;
    modelViewMatrix = _e35.pv_modelViewMatrix;
    let _e37 = pv_uniforms;
    projectionMatrix = _e37.pv_projectionMatrix;
    pv_main();
    let _e40 = gl_Position;
    let _e42 = gl_Position;
    gl_Position.z = ((_e40.z + _e42.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e38 = entry;
    let _e40 = gl_Position;
    return VertexOutput(_e38, _e40);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_head: f32,
    pv_slope: f32,
    pv_extent: f32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_power: f32,
    pv_clock: f32,
    pv_expansion: f32,
    pv_ship: f32,
    pv_eye: vec3<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> head: f32;
var<private> slope: f32;
var<private> extent: f32;
var<private> power: f32;
var<private> clock: f32;
var<private> expansion: f32;
var<private> ship: f32;
var<private> eye: vec3<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_field_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_field_sampler: sampler;
var<private> entry_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec3<f32>;
    var r: f32;
    var dr: f32;
    var a: f32;
    var b: f32;
    var c: f32;
    var local: f32;
    var farCap: f32;
    var distanceIn: f32;
    var discr: f32;
    var stepLength: f32;
    var sampleAt: vec3<f32>;
    var rgb: vec3<f32> = vec3(0f);
    var transmittance: f32 = 1f;
    var tick: f32;
    var rare: f32;
    var i: i32 = 0i;
    var z: f32;
    var t: f32;
    var w: f32;
    var xy: vec2<f32>;
    var u: vec2<f32>;
    var layer: vec4<f32>;
    var thin: vec4<f32>;
    var roll: f32;
    var edge: f32;
    var radial: f32;
    var cell: f32;
    var phase: f32;
    var width: f32;
    var x: f32;
    var flare: f32;
    var shock: f32;
    var mixIn: f32;
    var attenuation: f32;
    var intensity: f32;
    var nx: f32;
    var clover: f32;
    var fan: f32;
    var filaments: f32;
    var emissivity: f32;
    var absorb: f32;
    var tint: vec3<f32>;
    var centre: f32;
    var white: vec3<f32>;
    var alpha: f32;

    let _e33 = entry_1;
    let _e34 = eye;
    d = normalize((_e33 - _e34));
    let _e38 = head;
    let _e39 = entry_1;
    let _e41 = slope;
    r = (_e38 + (_e39.z * _e41));
    let _e45 = d;
    let _e47 = slope;
    dr = (_e45.z * _e47);
    let _e50 = d;
    let _e52 = d;
    let _e55 = dr;
    let _e56 = dr;
    a = (dot(_e50.xy, _e52.xy) - (_e55 * _e56));
    let _e60 = d;
    let _e62 = entry_1;
    let _e65 = dr;
    let _e66 = r;
    b = (dot(_e60.xy, _e62.xy) - (_e65 * _e66));
    let _e71 = entry_1;
    let _e73 = entry_1;
    let _e76 = r;
    let _e77 = r;
    c = min(0f, (dot(_e71.xy, _e73.xy) - (_e76 * _e77)));
    let _e82 = d;
    if (_e82.z < 0f) {
        let _e86 = entry_1;
        local = _e86.z;
    } else {
        let _e88 = extent;
        let _e89 = entry_1;
        local = (_e88 - _e89.z);
    }
    let _e93 = local;
    let _e94 = d;
    farCap = (_e93 / max(abs(_e94.z), 0.00001f));
    let _e102 = farCap;
    distanceIn = max(0f, _e102);
    let _e105 = b;
    let _e106 = b;
    let _e108 = a;
    let _e109 = c;
    discr = ((_e105 * _e106) - (_e108 * _e109));
    let _e113 = b;
    let _e116 = discr;
    if ((_e113 > 0f) && (_e116 >= 0f)) {
        let _e120 = distanceIn;
        let _e121 = c;
        let _e123 = b;
        let _e124 = discr;
        distanceIn = min(_e120, (-(_e121) / (_e123 + sqrt(_e124))));
    } else {
        let _e129 = a;
        if (_e129 > 0.00001f) {
            let _e132 = distanceIn;
            let _e134 = discr;
            let _e137 = b;
            let _e139 = a;
            distanceIn = min(_e132, ((sqrt(max(0f, _e134)) - _e137) / _e139));
        }
    }
    let _e142 = distanceIn;
    stepLength = (_e142 / 9f);
    let _e147 = entry_1;
    let _e148 = d;
    let _e150 = stepLength;
    sampleAt = (_e147 + (_e148 * (0.5f * _e150)));
    let _e160 = clock;
    tick = (_e160 * 0.222f);
    let _e164 = expansion;
    let _e165 = ship;
    rare = max(_e164, (_e165 * 0.76f));
    loop {
        let _e172 = i;
        if !((_e172 < 9i)) {
            break;
        }
        {
            let _e179 = sampleAt;
            z = _e179.z;
            let _e182 = z;
            let _e183 = extent;
            t = clamp((_e182 / _e183), 0f, 1f);
            let _e189 = head;
            let _e190 = z;
            let _e191 = slope;
            w = (_e189 + (_e190 * _e191));
            let _e195 = sampleAt;
            let _e197 = w;
            xy = (_e195.xy / vec2(_e197));
            let _e201 = xy;
            let _e207 = z;
            let _e211 = z;
            let _e214 = tick;
            u = vec2<f32>((dot(_e201, vec2<f32>(0.382f, -0.273f)) + (_e207 * 0.004f)), ((_e211 * 0.012f) - _e214));
            let _e218 = u;
            let _e219 = textureSample(pv_field_texture, pv_field_sampler, _e218);
            layer = _e219;
            let _e221 = xy;
            let _e225 = layer;
            let _e230 = z;
            let _e233 = tick;
            let _e237 = xy;
            let _e243 = textureSample(pv_field_texture, pv_field_sampler, vec2<f32>(((_e221.y * 0.593f) + (_e225.y * 0.093f)), (((_e230 * 0.015f) - (_e233 * 1.43f)) + (_e237.x * 0.193f))));
            thin = _e243;
            let _e245 = layer;
            roll = (dot(_e245, vec4<f32>(0.41f, 0.27f, 0.21f, 0.11f)) - 0.5f);
            let _e255 = thin;
            edge = (dot(_e255, vec4<f32>(0.32f, 0.33f, 0.23f, 0.12f)) - 0.5f);
            let _e265 = xy;
            let _e266 = roll;
            let _e267 = edge;
            let _e271 = t;
            xy = (_e265 + (vec2<f32>(_e266, _e267) * (0.21f + (0.46f * _e271))));
            let _e276 = xy;
            radial = length(_e276);
            let _e279 = z;
            let _e280 = head;
            let _e282 = z;
            let _e288 = expansion;
            let _e293 = roll;
            cell = (((_e279 / (_e280 + (0.024f * _e282))) * (1.49f - (0.55f * _e288))) + (0.4f * _e293));
            let _e297 = cell;
            phase = cos((_e297 * 3.14f));
            let _e304 = t;
            let _e308 = phase;
            let _e311 = rare;
            let _e316 = roll;
            let _e319 = edge;
            let _e323 = t;
            width = (((0.63f - (0.19f * _e304)) + ((0.043f * _e308) * (1f - _e311))) + (((0.53f * _e316) + (0.42f * _e319)) * (0.59f + _e323)));
            let _e328 = radial;
            let _e330 = width;
            x = (_e328 / max(0.18f, _e330));
            let _e334 = x;
            let _e336 = x;
            flare = exp(((-(_e334) * _e336) * 1.46f));
            let _e343 = phase;
            let _e349 = rare;
            shock = (pow(max(0f, -(_e343)), 4f) * (1f - _e349));
            let _e354 = head;
            let _e356 = rare;
            let _e359 = z;
            mixIn = smoothstep(0.04f, (_e354 * (1.9f + _e356)), _e359);
            let _e364 = roll;
            let _e369 = t;
            attenuation = (1f - smoothstep((0.42f + (_e364 * 0.19f)), 1f, _e369));
            let _e375 = roll;
            let _e379 = edge;
            intensity = max(0.032f, ((1f + (_e375 * 1.97f)) + (_e379 * 1.74f)));
            let _e385 = xy;
            let _e387 = radial;
            nx = (_e385.x / max(_e387, 0.001f));
            let _e392 = nx;
            let _e394 = nx;
            let _e396 = nx;
            clover = (_e392 * (((4f * _e394) * _e396) - 3f));
            let _e403 = clover;
            let _e405 = clover;
            fan = (((2f * _e403) * _e405) - 1f);
            let _e411 = rare;
            let _e415 = t;
            let _e420 = fan;
            let _e424 = radial;
            filaments = (1f + (((_e411 * (0.16f + (0.19f * (1f - _e415)))) * _e420) * smoothstep(0.03f, 0.24f, _e424)));
            let _e429 = power;
            let _e430 = mixIn;
            let _e432 = attenuation;
            let _e434 = intensity;
            let _e436 = filaments;
            let _e438 = flare;
            let _e443 = radial;
            emissivity = ((((((_e429 * _e430) * _e432) * _e434) * _e436) * _e438) * (1f - smoothstep(0.68f, 0.977f, _e443)));
            let _e448 = emissivity;
            let _e451 = rare;
            let _e455 = shock;
            let _e460 = z;
            let _e462 = rare;
            emissivity = (_e448 * ((mix(0.426f, 0.236f, _e451) * (1f + (0.47f * _e455))) / (1f + (_e460 * (0.025f + (_e462 * 0.126f))))));
            let _e471 = emissivity;
            let _e473 = stepLength;
            absorb = (1f - exp((-(_e471) * _e473)));
            let _e486 = rare;
            tint = mix(vec3<f32>(0.73f, 0.163f, 0.527f), vec3<f32>(0.111f, 0.176f, 0.98f), vec3(_e486));
            let _e490 = tint;
            let _e497 = t;
            let _e499 = roll;
            let _e504 = rare;
            tint = mix(_e490, vec3<f32>(1.8f, 0.268f, 0.067f), vec3((smoothstep(0.08f, 0.52f, (_e497 + (0.22f * _e499))) * (1f - _e504))));
            let _e509 = flare;
            let _e512 = shock;
            let _e516 = edge;
            let _e521 = mixIn;
            centre = clamp(((_e509 * ((0.76f + (0.34f * _e512)) + (0.56f * _e516))) + (0.07f * _e521)), 0f, 1f);
            let _e536 = rare;
            white = mix(vec3<f32>(3.83f, 1.87f, 1.35f), vec3<f32>(0.71f, 0.69f, 2.14f), vec3(_e536));
            let _e540 = tint;
            let _e541 = white;
            let _e542 = centre;
            let _e545 = t;
            tint = mix(_e540, _e541, vec3((_e542 * (1f - (0.78f * _e545)))));
            let _e551 = rgb;
            let _e552 = tint;
            let _e553 = absorb;
            let _e555 = transmittance;
            rgb = (_e551 + ((_e552 * _e553) * _e555));
            let _e558 = transmittance;
            let _e560 = absorb;
            transmittance = (_e558 * (1f - _e560));
            let _e563 = sampleAt;
            let _e564 = d;
            let _e565 = stepLength;
            sampleAt = (_e563 + (_e564 * _e565));
        }
        continuing {
            let _e176 = i;
            i = (_e176 + 1i);
        }
    }
    let _e569 = transmittance;
    alpha = (1f - _e569);
    let _e572 = rgb;
    let _e574 = alpha;
    let _e577 = (_e572 / vec3(max(0.001f, _e574)));
    let _e578 = alpha;
    pv_fragColor = vec4<f32>(_e577.x, _e577.y, _e577.z, _e578);
    return;
}

fn main_1() {
    let _e33 = pv_uniforms;
    head = _e33.pv_head;
    let _e35 = pv_uniforms;
    slope = _e35.pv_slope;
    let _e37 = pv_uniforms;
    extent = _e37.pv_extent;
    let _e39 = pv_uniforms;
    power = _e39.pv_power;
    let _e41 = pv_uniforms;
    clock = _e41.pv_clock;
    let _e43 = pv_uniforms;
    expansion = _e43.pv_expansion;
    let _e45 = pv_uniforms;
    ship = _e45.pv_ship;
    let _e47 = pv_uniforms;
    eye = _e47.pv_eye;
    pv_main();
    return;
}

@fragment
fn main(@location(0) entry: vec3<f32>) -> FragmentOutput {
    entry_1 = entry;
    main_1();
    let _e48 = pv_fragColor;
    return FragmentOutput(_e48);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`head`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`slope`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`extent`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:16,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:80,stride:64,columns:4,rows:4,kind:`float`},{name:`power`,type:`float`,count:1,array:!1,offset:144,stride:4,columns:1,rows:1,kind:`float`},{name:`clock`,type:`float`,count:1,array:!1,offset:148,stride:4,columns:1,rows:1,kind:`float`},{name:`expansion`,type:`float`,count:1,array:!1,offset:152,stride:4,columns:1,rows:1,kind:`float`},{name:`ship`,type:`float`,count:1,array:!1,offset:156,stride:4,columns:1,rows:1,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:160,stride:12,columns:1,rows:3,kind:`float`}],uniformByteLength:176,textures:[{name:`field`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};