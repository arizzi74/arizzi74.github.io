var e={label:`surface-vents`,vertex:`struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grDay: f32,
    pv_grFade: f32,
    pv_accel: f32,
    pv_grWeather: vec4<f32>,
    pv_icy: u32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) uvIce: vec2<f32>,
    @location(1) emission: vec4<f32>,
    @location(2) mist: f32,
    @location(3) eddy: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> grTime: f32;
var<private> grDay: f32;
var<private> grFade: f32;
var<private> accel: f32;
var<private> grWeather: vec4<f32>;
var<private> icy: bool;
var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uvIce: vec2<f32>;
var<private> emission: vec4<f32>;
var<private> mist: f32;
var<private> eddy: vec2<f32>;
var<private> outlet_1: vec4<f32>;
var<private> phase_1: vec4<f32>;
var<private> plume_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var v: f32;
    var fraction: f32;
    var surge: f32;
    var cycle: f32;
    var limit: f32;
    var a: f32;
    var heading: vec2<f32>;
    var start: vec3<f32>;
    var h0_: f32;
    var local: f32;
    var local_1: f32;
    var speed: f32;
    var local_2: f32;
    var duration: f32;
    var age: f32;
    var t: f32;
    var band: f32;
    var local_3: f32;
    var d: f32;
    var h: f32;
    var p: vec3<f32>;
    var cam: vec4<f32>;
    var local_4: f32;
    var s: f32;
    var alpha: f32;
    var c: vec3<f32>;
    var heat: f32;
    var radius: f32;
    var corner: vec2<f32>;
    var velocity: vec3<f32>;
    var extent: f32;
    var local_5: vec2<f32>;
    var axis: vec2<f32>;
    var local_6: f32;
    var lengthening: f32;
    var local_7: f32;

    let _e33 = phase_1;
    v = _e33.x;
    let _e36 = phase_1;
    eddy = _e36.yz;
    let _e38 = phase_1;
    fraction = _e38.y;
    let _e42 = grWeather;
    surge = (0.42f + (_e42.w * 0.83f));
    let _e50 = grTime;
    let _e53 = plume_1;
    cycle = (0.86f + (0.14f * sin(((_e50 * 0.86f) + _e53.w))));
    let _e60 = plume_1;
    let _e62 = surge;
    limit = (_e60.x * _e62);
    let _e66 = phase_1;
    a = (6.283185f * _e66.z);
    let _e70 = a;
    let _e72 = a;
    heading = vec2<f32>(cos(_e70), sin(_e72));
    let _e76 = outlet_1;
    start = _e76.xyz;
    let _e79 = start;
    let _e81 = start;
    let _e83 = outlet_1;
    let _e85 = heading;
    let _e89 = phase_1;
    let _e94 = (_e81.xz + ((_e83.w * _e85) * (0.2f + (0.67f * _e89.y))));
    start.x = _e94.x;
    start.z = _e94.y;
    let _e99 = limit;
    let _e102 = v;
    h0_ = (_e99 * (0.31f + (0.82f * _e102)));
    let _e107 = phase_1;
    mist = _e107.w;
    let _e109 = icy;
    if _e109 {
        let _e110 = mist;
        if (_e110 > 0.5f) {
            let _e115 = v;
            local = (63f + (193f * _e115));
        } else {
            let _e120 = v;
            local = (5f + (28f * _e120));
        }
        let _e124 = local;
        local_1 = _e124;
    } else {
        let _e126 = accel;
        let _e128 = h0_;
        local_1 = sqrt(((2f * _e126) * _e128));
    }
    let _e132 = local_1;
    speed = _e132;
    let _e134 = icy;
    if _e134 {
        let _e136 = speed;
        let _e138 = accel;
        let _e140 = limit;
        let _e142 = speed;
        local_2 = min(((1.95f * _e136) / _e138), (_e140 / max(1f, _e142)));
    } else {
        let _e147 = speed;
        let _e149 = accel;
        local_2 = ((2f * _e147) / _e149);
    }
    let _e152 = local_2;
    duration = _e152;
    let _e154 = grTime;
    let _e156 = duration;
    let _e159 = plume_1;
    age = fract(((_e154 / max(0.14f, _e156)) + _e159.z));
    let _e164 = duration;
    let _e165 = age;
    t = (_e164 * _e165);
    let _e168 = fraction;
    let _e169 = fraction;
    band = (_e168 * _e169);
    let _e172 = t;
    let _e173 = speed;
    let _e175 = plume_1;
    let _e178 = icy;
    if _e178 {
        let _e181 = band;
        local_3 = (0.15f + (0.83f * _e181));
    } else {
        let _e186 = band;
        local_3 = (0.11f + (0.43f * _e186));
    }
    let _e190 = local_3;
    d = (((_e172 * _e173) * _e175.y) * _e190);
    let _e193 = speed;
    let _e194 = t;
    let _e197 = accel;
    let _e199 = t;
    let _e201 = t;
    let _e204 = cycle;
    h = (((_e193 * _e194) - (((0.5f * _e197) * _e199) * _e201)) * _e204);
    let _e207 = start;
    p = _e207;
    let _e210 = p;
    let _e212 = h;
    p.y = (_e210.y + _e212);
    let _e214 = p;
    let _e216 = p;
    let _e218 = d;
    let _e219 = heading;
    let _e221 = (_e216.xz + (_e218 * _e219));
    p.x = _e221.x;
    p.z = _e221.y;
    let _e226 = icy;
    if _e226 {
        let _e227 = p;
        let _e229 = p;
        let _e231 = h;
        let _e232 = plume_1;
        let _e235 = plume_1;
        let _e242 = (_e229.xz + ((_e231 * vec2<f32>(sin(_e232.w), cos(_e235.w))) * 0.061f));
        p.x = _e242.x;
        p.z = _e242.y;
    }
    let _e247 = modelViewMatrix;
    let _e248 = p;
    cam = (_e247 * vec4<f32>(_e248.x, _e248.y, _e248.z, 1f));
    let _e256 = outlet_1;
    let _e258 = icy;
    if _e258 {
        local_4 = 0.038f;
    } else {
        local_4 = 0.041f;
    }
    let _e262 = local_4;
    let _e265 = h;
    s = ((_e256.w * _e262) + (0.0023f * _e265));
    let _e269 = grFade;
    let _e272 = age;
    let _e278 = age;
    alpha = ((_e269 * smoothstep(0f, 0.046f, _e272)) * (1f - smoothstep(0.59f, 1f, _e278)));
    let _e284 = icy;
    if _e284 {
        {
            let _e293 = v;
            let _e298 = grDay;
            c = (mix(vec3<f32>(0.47f, 0.67f, 0.91f), vec3<f32>(0.88f, 0.96f, 1f), vec3(_e293)) * (0.37f + (0.85f * _e298)));
            let _e302 = mist;
            if (_e302 > 0.5f) {
                {
                    let _e305 = outlet_1;
                    let _e308 = v;
                    let _e314 = h;
                    s = ((_e305.w * (0.51f + (_e308 * 0.63f))) + (0.093f * _e314));
                    let _e317 = alpha;
                    let _e321 = grWeather;
                    let _e328 = age;
                    alpha = (_e317 * ((0.123f * (0.5f + (0.73f * _e321.w))) * (1f - (0.53f * _e328))));
                }
            } else {
                {
                    let _e334 = outlet_1;
                    let _e340 = h;
                    s = ((0.019f + (_e334.w * 0.047f)) + (0.00086f * _e340));
                    let _e343 = alpha;
                    let _e346 = grWeather;
                    alpha = (_e343 * (0.36f + (0.44f * _e346.w)));
                }
            }
        }
    } else {
        {
            let _e352 = age;
            let _e357 = v;
            heat = (((1f - _e352) * 0.87f) + (0.28f * _e357));
            let _e371 = heat;
            c = mix(vec3<f32>(0.58f, 0.062f, 0.007f), vec3<f32>(1f, 0.28f, 0.021f), vec3(smoothstep(0.05f, 0.71f, _e371)));
            let _e375 = c;
            let _e382 = heat;
            c = mix(_e375, vec3<f32>(1f, 0.89f, 0.35f), vec3(smoothstep(0.73f, 1.14f, _e382)));
            let _e386 = mist;
            if (_e386 > 0.5f) {
                {
                    let _e389 = outlet_1;
                    let _e394 = h;
                    s = ((_e389.w * 0.78f) + (0.089f * _e394));
                    let _e397 = alpha;
                    let _e400 = age;
                    alpha = (_e397 * (0.068f * (1f - _e400)));
                }
            }
            let _e404 = alpha;
            let _e405 = grWeather;
            alpha = (_e404 * _e405.w);
        }
    }
    let _e408 = s;
    let _e409 = cam;
    radius = max(_e408, (-(_e409.z) * 0.00098f));
    let _e416 = alpha;
    let _e418 = s;
    let _e419 = radius;
    alpha = (_e416 * min(1f, (_e418 / _e419)));
    let _e423 = position_1;
    corner = _e423.xy;
    let _e426 = modelViewMatrix;
    let _e436 = heading;
    let _e438 = speed;
    let _e440 = plume_1;
    let _e443 = band;
    let _e445 = speed;
    let _e446 = accel;
    let _e447 = t;
    let _e450 = heading;
    let _e452 = speed;
    let _e454 = plume_1;
    let _e457 = band;
    velocity = (mat3x3<f32>(_e426[0].xyz, _e426[1].xyz, _e426[2].xyz) * vec3<f32>((((_e436.x * _e438) * _e440.y) * _e443), (_e445 - (_e446 * _e447)), (((_e450.y * _e452) * _e454.y) * _e457)));
    let _e462 = velocity;
    extent = length(_e462.xy);
    let _e466 = extent;
    if (_e466 > 0.00001f) {
        let _e469 = velocity;
        let _e471 = extent;
        local_5 = (_e469.xy / vec2(_e471));
    } else {
        local_5 = vec2<f32>(0f, 1f);
    }
    let _e478 = local_5;
    axis = _e478;
    let _e482 = icy;
    if _e482 {
        local_6 = 0.009f;
    } else {
        local_6 = 0.024f;
    }
    let _e486 = local_6;
    let _e487 = extent;
    let _e489 = radius;
    lengthening = (1f + min(2.7f, ((_e486 * _e487) / _e489)));
    let _e494 = mist;
    if (_e494 > 0.5f) {
        {
            let _e498 = icy;
            if _e498 {
                let _e501 = fraction;
                local_7 = (1.64f + (2.6f * _e501));
            } else {
                let _e505 = v;
                local_7 = (0.61f + _e505);
            }
            let _e508 = local_7;
            let _e509 = extent;
            let _e512 = velocity;
            lengthening = (1f + ((_e508 * _e509) / max(0.01f, length(_e512))));
            let _e517 = alpha;
            let _e518 = lengthening;
            alpha = (_e517 / _e518);
        }
    }
    let _e520 = cam;
    let _e522 = cam;
    let _e524 = corner;
    let _e526 = radius;
    let _e528 = lengthening;
    let _e530 = axis;
    let _e532 = corner;
    let _e534 = radius;
    let _e536 = axis;
    let _e538 = axis;
    let _e544 = (_e522.xy + ((((_e524.y * _e526) * _e528) * _e530) + ((_e532.x * _e534) * vec2<f32>(_e536.y, -(_e538.x)))));
    cam.x = _e544.x;
    cam.y = _e544.y;
    let _e549 = c;
    let _e550 = alpha;
    emission = vec4<f32>(_e549.x, _e549.y, _e549.z, _e550);
    let _e555 = corner;
    uvIce = _e555;
    let _e557 = projectionMatrix;
    let _e558 = cam;
    gl_Position = (_e557 * _e558);
    return;
}

fn main_1() {
    let _e34 = pv_uniforms;
    grTime = _e34.pv_grTime;
    let _e36 = pv_uniforms;
    grDay = _e36.pv_grDay;
    let _e38 = pv_uniforms;
    grFade = _e38.pv_grFade;
    let _e40 = pv_uniforms;
    accel = _e40.pv_accel;
    let _e42 = pv_uniforms;
    grWeather = _e42.pv_grWeather;
    let _e44 = pv_uniforms;
    icy = (_e44.pv_icy != 0u);
    let _e48 = pv_uniforms;
    modelViewMatrix = _e48.pv_modelViewMatrix;
    let _e50 = pv_uniforms;
    projectionMatrix = _e50.pv_projectionMatrix;
    pv_main();
    let _e53 = gl_Position;
    let _e55 = gl_Position;
    gl_Position.z = ((_e53.z + _e55.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) outlet: vec4<f32>, @location(1) phase: vec4<f32>, @location(2) plume: vec4<f32>, @location(3) position: vec3<f32>) -> VertexOutput {
    outlet_1 = outlet;
    phase_1 = phase;
    plume_1 = plume;
    position_1 = position;
    main_1();
    let _e58 = uvIce;
    let _e60 = emission;
    let _e62 = mist;
    let _e64 = eddy;
    let _e66 = gl_Position;
    return VertexOutput(_e58, _e60, _e62, _e64, _e66);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_grTime: f32,
    pv_grDay: f32,
    pv_grFade: f32,
    pv_accel: f32,
    pv_grWeather: vec4<f32>,
    pv_icy: u32,
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grNoise_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grNoise_sampler: sampler;
var<private> uvIce_1: vec2<f32>;
var<private> emission_1: vec4<f32>;
var<private> mist_1: f32;
var<private> eddy_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: f32;
    var density: f32;
    var cells: vec2<f32>;

    let _e24 = uvIce_1;
    let _e25 = uvIce_1;
    d = dot(_e24, _e25);
    let _e28 = d;
    if (_e28 >= 1f) {
        discard;
    }
    let _e32 = d;
    density = (1f - _e32);
    let _e35 = mist_1;
    if (_e35 > 0.5f) {
        {
            let _e38 = eddy_1;
            let _e39 = uvIce_1;
            let _e45 = textureSample(pv_grNoise_texture, pv_grNoise_sampler, (_e38 + (_e39 * vec2<f32>(0.014f, 0.029f))));
            cells = _e45.xy;
            let _e48 = density;
            let _e49 = density;
            let _e52 = cells;
            let _e57 = cells;
            density = (_e48 * (_e49 * ((0.51f + (0.65f * _e52.x)) + (0.31f * _e57.y))));
        }
    }
    let _e63 = emission_1;
    let _e64 = _e63.xyz;
    let _e65 = emission_1;
    let _e67 = density;
    pv_fragColor = vec4<f32>(_e64.x, _e64.y, _e64.z, (_e65.w * _e67));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) uvIce: vec2<f32>, @location(1) emission: vec4<f32>, @location(2) mist: f32, @location(3) eddy: vec2<f32>) -> FragmentOutput {
    uvIce_1 = uvIce;
    emission_1 = emission;
    mist_1 = mist;
    eddy_1 = eddy;
    main_1();
    let _e40 = pv_fragColor;
    return FragmentOutput(_e40);
}
`,attributes:[{name:`outlet`,type:`vec4`,size:4,location:0,columns:1},{name:`phase`,type:`vec4`,size:4,location:1,columns:1},{name:`plume`,type:`vec4`,size:4,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`grTime`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`grDay`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`grFade`,type:`float`,count:1,array:!1,offset:8,stride:4,columns:1,rows:1,kind:`float`},{name:`accel`,type:`float`,count:1,array:!1,offset:12,stride:4,columns:1,rows:1,kind:`float`},{name:`grWeather`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`icy`,type:`bool`,count:1,array:!1,offset:32,stride:4,columns:1,rows:1,kind:`bool`},{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:48,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:112,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:176,textures:[{name:`grNoise`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};