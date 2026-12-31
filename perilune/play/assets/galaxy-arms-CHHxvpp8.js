var e={label:`galaxy-arms`,vertex:`struct VertexOutput {
    @location(0) coord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> coord: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e3 = uv_1;
    coord = _e3;
    let _e5 = position_1;
    let _e6 = _e5.xy;
    gl_Position = vec4<f32>(_e6.x, _e6.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e5 = gl_Position;
    let _e7 = gl_Position;
    gl_Position.z = ((_e5.z + _e7.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e11 = coord;
    let _e13 = gl_Position;
    return VertexOutput(_e11, _e13);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(1)
var pv_randomField_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomField_sampler: sampler;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn fog(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a: vec2<f32>;
    var b: vec2<f32>;

    p_1 = p;
    let _e6 = p_1;
    a = floor(_e6);
    let _e9 = p_1;
    b = fract(_e9);
    let _e12 = a;
    let _e16 = b;
    let _e17 = b;
    let _e21 = b;
    let _e30 = textureSample(pv_randomField_texture, pv_randomField_sampler, (((_e12 + vec2(0.5f)) + ((_e16 * _e17) * (vec2(3f) - (2f * _e21)))) / vec2(256f)));
    return _e30.x;
}

fn turbulent(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var s: f32 = 0.51f;
    var v: f32 = 0f;
    var i: i32 = 0i;

    p_3 = p_2;
    loop {
        let _e12 = i;
        if !((_e12 < 7i)) {
            break;
        }
        {
            let _e19 = v;
            let _e20 = s;
            let _e21 = p_3;
            let _e22 = fog(_e21);
            v = (_e19 + (_e20 * _e22));
            let _e33 = p_3;
            p_3 = ((mat2x2<f32>(vec2<f32>(1.63f, 1.31f), vec2<f32>(-1.31f, 1.63f)) * _e33) + vec2<f32>(4.2f, -1.7f));
            let _e40 = s;
            s = (_e40 * 0.51f);
        }
        continuing {
            let _e16 = i;
            i = (_e16 + 1i);
        }
    }
    let _e43 = v;
    return _e43;
}

fn sq(p_4: f32) -> f32 {
    var p_5: f32;

    p_5 = p_4;
    let _e6 = p_5;
    let _e7 = p_5;
    return (_e6 * _e7);
}

fn pv_main() {
    var p_6: vec2<f32>;
    var r: f32;
    var angle: f32;
    var twist: f32;
    var arm: f32;
    var q: vec2<f32>;
    var a_1: f32;
    var b_1: f32;
    var g: f32;
    var grain: f32;
    var phase: f32;
    var h: f32;
    var strength: f32;
    var onset: f32;
    var edge: f32;
    var band: f32;
    var lane: f32;
    var spur: f32;
    var armWeight: f32;
    var wide: f32;
    var structure: f32;
    var density: f32;
    var old: vec3<f32>;
    var sheen: vec3<f32>;
    var radiance: vec3<f32>;
    var bright: f32;
    var hii: f32;
    var dust: f32;
    var medium: vec3<f32>;
    var barP: vec3<f32>;
    var bar: f32;
    var c: vec3<f32>;

    let _e4 = coord_1;
    p_6 = ((_e4 - vec2(0.5f)) * 111f);
    let _e11 = p_6;
    r = length(_e11);
    let _e14 = p_6;
    let _e16 = p_6;
    angle = atan2(_e14.y, _e16.x);
    let _e23 = r;
    let _e31 = r;
    twist = ((0.46f + (3.68f * log(max(0.45f, (_e23 / 9.2f))))) + (0.09f * sin((_e31 * 0.39f))));
    let _e38 = angle;
    let _e39 = twist;
    arm = (_e38 - _e39);
    let _e42 = arm;
    let _e44 = arm;
    let _e47 = r;
    q = (vec2<f32>(cos(_e42), sin(_e44)) * _e47);
    let _e51 = q;
    let _e57 = turbulent(((0.32f * _e51) + vec2<f32>(0.17f, 4f)));
    a_1 = _e57;
    let _e60 = p_6;
    let _e62 = a_1;
    let _e65 = a_1;
    let _e70 = turbulent(((0.73f * _e60) + vec2<f32>((_e62 * 2.7f), (_e65 * 0.73f))));
    b_1 = _e70;
    let _e72 = q;
    let _e75 = p_6;
    let _e79 = a_1;
    let _e82 = b_1;
    let _e87 = turbulent((((_e72 * 1.36f) + (_e75 * 0.42f)) + vec2<f32>((_e79 * 0.66f), (_e82 * 1.5f))));
    g = _e87;
    let _e89 = p_6;
    let _e93 = g;
    let _e96 = b_1;
    let _e100 = turbulent(((_e89 * 7.9f) + vec2<f32>((2.4f * _e93), (2.1f * _e96))));
    grain = _e100;
    let _e102 = arm;
    let _e104 = a_1;
    let _e110 = b_1;
    let _e116 = g;
    let _e122 = angle;
    let _e125 = r;
    phase = ((((_e102 + (0.157f * (_e104 - 0.5f))) + (0.26f * (_e110 - 0.5f))) + (0.077f * (_e116 - 0.5f))) + (0.058f * sin(((_e122 * 3f) + (_e125 * 0.32f)))));
    let _e133 = phase;
    h = sin((_e133 * 2f));
    let _e140 = phase;
    strength = (0.72f + (0.28f * cos((_e140 * 2f))));
    let _e149 = r;
    onset = smoothstep(5.5f, 12f, _e149);
    let _e155 = r;
    let _e157 = b_1;
    let _e163 = g;
    edge = (1f - smoothstep(42f, 52.8f, ((_e155 + (4f * (_e157 - 0.5f))) + (1.4f * (_e163 - 0.5f)))));
    let _e172 = h;
    let _e174 = sq((3.12f * _e172));
    let _e177 = onset;
    band = (exp(-(_e174)) * _e177);
    let _e181 = phase;
    let _e188 = sq((8.7f * sin(((_e181 * 2f) - 0.154f))));
    let _e191 = onset;
    lane = (exp(-(_e188)) * _e191);
    let _e194 = p_6;
    let _e199 = p_6;
    let _e204 = a_1;
    let _e211 = sq(((((_e194.x - 26f) - (0.16f * _e199.y)) + (0.87f * (_e204 - 0.5f))) / 1.3f));
    let _e213 = p_6;
    let _e217 = sq((_e213.y / 6.8f));
    spur = exp((-(_e211) - _e217));
    let _e221 = strength;
    let _e222 = band;
    let _e225 = spur;
    armWeight = ((_e221 * _e222) + (0.48f * _e225));
    let _e230 = h;
    let _e232 = sq((1.35f * _e230));
    let _e235 = onset;
    let _e237 = strength;
    let _e240 = spur;
    wide = (((exp(-(_e232)) * _e235) * _e237) + (0.15f * _e240));
    let _e246 = a_1;
    let _e249 = b_1;
    let _e253 = g;
    let _e257 = grain;
    structure = max(0f, (((((2.05f * _e246) + (1.66f * _e249)) + (0.74f * _e253)) + (0.47f * _e257)) - 1.6f));
    let _e266 = wide;
    let _e270 = armWeight;
    let _e273 = structure;
    let _e275 = r;
    density = ((((0.11f + (0.53f * _e266)) + (0.79f * _e270)) * _e273) * exp((-(_e275) * 0.027f)));
    let _e286 = r;
    let _e294 = a_1;
    old = ((vec3<f32>(0.98f, 0.65f, 0.38f) * exp((-(_e286) * 0.094f))) * (0.76f + (0.31f * _e294)));
    let _e309 = g;
    sheen = mix(vec3<f32>(0.48f, 0.41f, 1.36f), vec3<f32>(0.48f, 0.97f, 1.44f), vec3(smoothstep(0.2f, 0.8f, _e309)));
    let _e314 = sheen;
    let _e315 = density;
    let _e327 = armWeight;
    let _e329 = r;
    let _e336 = grain;
    radiance = ((_e314 * _e315) + (((vec3<f32>(0.31949997f, 0.288f, 0.3825f) * _e327) * exp((-(_e329) * 0.022f))) * (0.5f + _e336)));
    let _e343 = g;
    let _e346 = b_1;
    let _e349 = grain;
    bright = pow(max(0f, ((((1.54f * _e343) + (0.73f * _e346)) + (_e349 * 0.39f)) - 0.7f)), 3f);
    let _e359 = radiance;
    let _e364 = armWeight;
    let _e366 = r;
    let _e372 = bright;
    radiance = (_e359 + (((vec3<f32>(0.53f, 0.68f, 1f) * _e364) * exp((-(_e366) * 0.026f))) * _e372));
    let _e378 = a_1;
    let _e381 = b_1;
    let _e385 = grain;
    let _e389 = g;
    hii = (smoothstep(0.57f, 0.84f, (((0.48f * _e378) + (0.35f * _e381)) + (0.17f * _e385))) * pow((_e389 * 1.62f), 3f));
    let _e396 = radiance;
    let _e401 = armWeight;
    let _e403 = hii;
    radiance = (_e396 + (((vec3<f32>(1.38f, 0.165f, 0.49f) * _e401) * _e403) * 1.14f));
    let _e410 = lane;
    let _e414 = wide;
    let _e419 = g;
    let _e425 = b_1;
    dust = clamp(((((0.065f + (0.48f * _e410)) + (0.33f * _e414)) + (0.58f * (0.75f - _e419))) + (0.3f * (0.5f - _e425))), 0f, 1f);
    let _e447 = wide;
    medium = (vec3<f32>(0.14f, 0.2f, 0.4f) + (vec3<f32>(0.3024f, 0.2688f, 0.45119998f) * _e447));
    let _e451 = p_6;
    let _e456 = p_6;
    barP = vec3<f32>(dot(_e451, vec2<f32>(0.896f, 0.444f)), dot(_e456, vec2<f32>(-0.444f, 0.896f)), 0f);
    let _e465 = barP;
    let _e469 = sq((_e465.x * 0.112f));
    let _e471 = barP;
    let _e475 = sq((_e471.y * 0.36f));
    bar = exp((-(_e469) - _e475));
    let _e479 = old;
    let _e481 = medium;
    let _e483 = r;
    let _e490 = radiance;
    let _e492 = bar;
    c = (((_e479 + ((0.47f * _e481) * exp((-(_e483) * 0.028f)))) + _e490) + (_e492 * vec3<f32>(0.86f, 0.61f, 0.41f)));
    let _e500 = c;
    let _e503 = grain;
    c = (_e500 * (1f + (0.27f * (_e503 - 0.58f))));
    let _e509 = c;
    let _e519 = dust;
    let _e521 = dust;
    c = (_e509 * exp(((vec3<f32>(-1.7f, -2.1f, -2.9f) * _e519) * _e521)));
    let _e525 = c;
    let _e526 = edge;
    let _e532 = clamp((_e525 * _e526), vec3(0f), vec3(1f));
    let _e533 = dust;
    let _e534 = edge;
    pv_fragColor = vec4<f32>(_e532.x, _e532.y, _e532.z, (_e533 * _e534));
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>) -> FragmentOutput {
    coord_1 = coord;
    main_1();
    let _e11 = pv_fragColor;
    return FragmentOutput(_e11);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[],uniformByteLength:0,textures:[{name:`randomField`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};