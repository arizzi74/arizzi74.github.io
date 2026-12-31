var e={label:`spacetime-bridge`,vertex:`struct PeriluneUniforms {
    pv_look: vec4<f32>,
    pv_helm: vec4<f32>,
    pv_attitude: vec4<f32>,
    pv_phase: f32,
    pv_detail: f32,
    pv_aspect: f32,
    pv_shortSide: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) uv0_: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> uv0_: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e20 = uv_1;
    uv0_ = _e20;
    let _e22 = position_1;
    let _e23 = _e22.xy;
    gl_Position = vec4<f32>(_e23.x, _e23.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e22 = gl_Position;
    let _e24 = gl_Position;
    gl_Position.z = ((_e22.z + _e24.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e28 = uv0_;
    let _e30 = gl_Position;
    return VertexOutput(_e28, _e30);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_look: vec4<f32>,
    pv_helm: vec4<f32>,
    pv_attitude: vec4<f32>,
    pv_phase: f32,
    pv_detail: f32,
    pv_aspect: f32,
    pv_shortSide: f32,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const TAU: f32 = 6.2831855f;

var<private> look: vec4<f32>;
var<private> helm: vec4<f32>;
var<private> attitude: vec4<f32>;
var<private> phase: f32;
var<private> detail: f32;
var<private> aspect: f32;
var<private> shortSide: f32;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_grain_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_grain_sampler: sampler;
@group(0) @binding(3)
var pv_departure_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_departure_sampler: sampler;
@group(0) @binding(5)
var pv_destination_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_destination_sampler: sampler;
var<private> uv0_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> pv_fragCoord: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn sat(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e38 = x_1;
    return clamp(_e38, 0f, 1f);
}

fn sq(x_2: f32) -> f32 {
    var x_3: f32;

    x_3 = x_2;
    let _e38 = x_3;
    let _e39 = x_3;
    return (_e38 * _e39);
}

fn rot(a: f32) -> mat2x2<f32> {
    var a_1: f32;
    var c: f32;
    var s: f32;

    a_1 = a;
    let _e38 = a_1;
    c = cos(_e38);
    let _e41 = a_1;
    s = sin(_e41);
    let _e44 = c;
    let _e45 = s;
    let _e46 = s;
    let _e48 = c;
    return mat2x2<f32>(vec2<f32>(_e44, _e45), vec2<f32>(-(_e46), _e48));
}

fn hash31_(p: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e38 = p_1;
    p_1 = fract((_e38 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e45 = p_1;
    let _e46 = p_1;
    let _e47 = p_1;
    p_1 = (_e45 + vec3(dot(_e46, (_e47.yzx + vec3(33.33f)))));
    let _e55 = p_1;
    let _e57 = p_1;
    let _e60 = p_1;
    return fract(((_e55.x + _e57.y) * _e60.z));
}

fn hash21_(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;

    p_3 = p_2;
    let _e38 = p_3;
    let _e43 = hash31_(vec3<f32>(_e38.x, _e38.y, 17.1f));
    return _e43;
}

fn noise2_(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;

    p_5 = p_4;
    let _e38 = p_5;
    let _e46 = textureSampleLevel(pv_grain_texture, pv_grain_sampler, ((_e38 + vec2(0.5f)) / vec2(256f)), 0f);
    return _e46.x;
}

fn noise3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var i: vec3<f32>;
    var f: vec3<f32>;
    var q: vec2<f32>;

    p_7 = p_6;
    let _e38 = p_7;
    i = floor(_e38);
    let _e41 = p_7;
    f = fract(_e41);
    let _e44 = f;
    let _e45 = f;
    let _e49 = f;
    f = ((_e44 * _e45) * (vec3(3f) - (2f * _e49)));
    let _e54 = i;
    let _e56 = f;
    let _e59 = i;
    q = ((_e54.xy + _e56.xy) + (_e59.z * vec2<f32>(37f, 113f)));
    let _e67 = q;
    let _e68 = noise2_(_e67);
    let _e69 = q;
    let _e74 = noise2_((_e69 + vec2<f32>(37f, 113f)));
    let _e75 = f;
    return mix(_e68, _e74, _e75.z);
}

fn fbm2_(x_4: vec2<f32>) -> f32 {
    var x_5: vec2<f32>;
    var m: mat2x2<f32> = mat2x2<f32>(vec2<f32>(1.63f, 1.22f), vec2<f32>(-1.22f, 1.63f));
    var f_1: f32;

    x_5 = x_4;
    let _e48 = x_5;
    let _e49 = noise2_(_e48);
    f_1 = (0.53333f * _e49);
    let _e52 = m;
    let _e53 = x_5;
    x_5 = (_e52 * _e53);
    let _e55 = f_1;
    let _e57 = x_5;
    let _e58 = noise2_(_e57);
    f_1 = (_e55 + (0.26667f * _e58));
    let _e61 = m;
    let _e62 = x_5;
    x_5 = (_e61 * _e62);
    let _e64 = f_1;
    let _e66 = x_5;
    let _e67 = noise2_(_e66);
    f_1 = (_e64 + (0.13333f * _e67));
    let _e70 = f_1;
    let _e72 = m;
    let _e73 = x_5;
    let _e75 = noise2_((_e72 * _e73));
    return (_e70 + (0.06667f * _e75));
}

fn fbm3_(p_8: vec3<f32>) -> f32 {
    var p_9: vec3<f32>;
    var f_2: f32;

    p_9 = p_8;
    let _e39 = p_9;
    let _e40 = noise3_(_e39);
    f_2 = (0.53333f * _e40);
    let _e43 = p_9;
    p_9 = ((_e43.zxy * 2.03f) + vec3(12.6f));
    let _e50 = f_2;
    let _e52 = p_9;
    let _e53 = noise3_(_e52);
    f_2 = (_e50 + (0.26667f * _e53));
    let _e56 = p_9;
    p_9 = ((_e56.yzx * 2.04f) + vec3(4.9f));
    let _e63 = f_2;
    let _e65 = p_9;
    let _e66 = noise3_(_e65);
    f_2 = (_e63 + (0.13333f * _e66));
    let _e69 = f_2;
    let _e71 = p_9;
    let _e78 = noise3_(((_e71.zxy * 2.07f) + vec3(3.1f)));
    return (_e69 + (0.06667f * _e78));
}

fn stLayer(ray: vec3<f32>, scale: f32, density: f32, size: f32) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var scale_1: f32;
    var density_1: f32;
    var size_1: f32;
    var local: vec3<f32>;
    var tile: vec3<f32>;
    var seed: f32;
    var pos: vec3<f32>;
    var delta: vec3<f32>;
    var d2_: f32;
    var footprint: f32;
    var rad: f32;
    var blur: f32;
    var light: f32;
    var pin: f32;
    var hue: vec3<f32>;

    ray_1 = ray;
    scale_1 = scale;
    density_1 = density;
    size_1 = size;
    let _e44 = ray_1;
    let _e45 = scale_1;
    local = (_e44 * _e45);
    let _e48 = local;
    tile = floor(_e48);
    let _e51 = tile;
    let _e52 = hash31_(_e51);
    seed = _e52;
    let _e54 = seed;
    let _e55 = density_1;
    if (_e54 > _e55) {
        return vec3(0f);
    }
    let _e65 = seed;
    pos = (vec3(0.21f) + (0.58f * fract((vec3<f32>(43.83f, 71.34f, 29.52f) * (_e65 + 0.741f)))));
    let _e74 = local;
    let _e76 = pos;
    delta = (fract(_e74) - _e76);
    let _e79 = delta;
    let _e80 = delta;
    d2_ = dot(_e79, _e80);
    let _e83 = scale_1;
    let _e85 = shortSide;
    let _e86 = look;
    footprint = clamp((_e83 / max(100f, (_e85 * _e86.z))), 0.001f, 0.25f);
    let _e96 = size_1;
    let _e99 = seed;
    let _e100 = density_1;
    let _e102 = sq((_e99 / _e100));
    rad = (0.041f + ((_e96 * 0.065f) * _e102));
    let _e106 = rad;
    let _e107 = rad;
    let _e109 = footprint;
    let _e110 = footprint;
    blur = ((_e106 * _e107) + ((_e109 * _e110) * 0.57f));
    let _e116 = d2_;
    let _e118 = blur;
    let _e121 = rad;
    let _e123 = rad;
    let _e125 = blur;
    light = (((exp((-(_e116) / _e118)) * _e121) * _e123) / _e125);
    let _e128 = d2_;
    let _e130 = blur;
    pin = (exp((-(_e128) / (_e130 * 0.106f))) * 0.62f);
    let _e149 = seed;
    hue = mix(vec3<f32>(0.58f, 0.75f, 1f), vec3<f32>(1f, 0.75f, 0.48f), vec3(smoothstep(0.42f, 0.93f, fract((574.51f * _e149)))));
    let _e156 = light;
    let _e157 = pin;
    let _e159 = hue;
    let _e163 = seed;
    let _e164 = density_1;
    let _e166 = sq((_e163 / _e164));
    let _e173 = delta;
    let _e176 = delta;
    let _e179 = delta;
    return ((((_e156 + _e157) * _e159) * (0.64f + (1.35f * _e166))) * (1f - smoothstep(0.19f, 0.28f, max(abs(_e173.z), max(abs(_e176.x), abs(_e179.y))))));
}

fn dustStars(dir: vec3<f32>) -> vec3<f32> {
    var dir_1: vec3<f32>;
    var k: vec3<f32>;
    var c_1: vec3<f32>;

    dir_1 = dir;
    let _e38 = dir_1;
    k = _e38;
    let _e40 = k;
    let _e43 = rot(0.36f);
    let _e44 = k;
    let _e46 = (_e43 * _e44.xy);
    k.x = _e46.x;
    k.y = _e46.y;
    let _e51 = k;
    let _e55 = stLayer(_e51, 43f, 0.24f, 1.32f);
    c_1 = _e55;
    let _e57 = k;
    let _e60 = rot(0.71f);
    let _e61 = k;
    let _e63 = (_e60 * _e61.yz);
    k.y = _e63.x;
    k.z = _e63.y;
    let _e68 = c_1;
    let _e70 = k;
    let _e74 = stLayer(_e70, 123f, 0.43f, 1.22f);
    c_1 = (_e68 + (0.84f * _e74));
    let _e77 = detail;
    if (_e77 > 0.5f) {
        let _e80 = c_1;
        let _e82 = k;
        let _e87 = stLayer(_e82.yzx, 233f, 0.48f, 1.12f);
        c_1 = (_e80 + (0.76f * _e87));
    }
    let _e90 = c_1;
    return _e90;
}

fn cosmos(dir_2: vec3<f32>) -> vec3<f32> {
    var dir_3: vec3<f32>;
    var q_1: vec3<f32>;
    var mist: f32;
    var swath: f32;
    var filigree: f32;
    var arm: f32;
    var gaps: f32;
    var grains: f32;
    var hue_1: vec3<f32>;
    var c_2: vec3<f32>;

    dir_3 = dir_2;
    let _e38 = dir_3;
    q_1 = _e38;
    let _e40 = q_1;
    let _e43 = rot(0.41f);
    let _e44 = q_1;
    let _e46 = (_e43 * _e44.xy);
    q_1.x = _e46.x;
    q_1.y = _e46.y;
    let _e51 = q_1;
    let _e57 = fbm3_(((_e51 * 3.4f) + vec3(51f)));
    mist = _e57;
    let _e59 = q_1;
    let _e62 = mist;
    swath = exp((-(abs(((_e59.y - (0.29f * _e62)) + 0.24f))) * 4.7f));
    let _e73 = q_1;
    let _e76 = mist;
    let _e84 = fbm3_((((_e73 * 14f) + vec3((_e76 * 3.3f))) + vec3(5.25f)));
    filigree = _e84;
    let _e88 = filigree;
    let _e90 = swath;
    arm = (smoothstep(0.15f, 0.83f, _e88) * _e90);
    let _e95 = q_1;
    let _e99 = filigree;
    let _e103 = mist;
    let _e108 = fbm3_((((_e95 * 74f) + vec3((4.4f * _e99))) + vec3((_e103 * 6f))));
    gaps = smoothstep(0.22f, 0.82f, _e108);
    let _e111 = q_1;
    let _e113 = q_1;
    let _e123 = textureSampleLevel(pv_grain_texture, pv_grain_sampler, ((_e111.xz + (_e113.y * vec2<f32>(0.5f, 0.2f))) * 3.72f), 0f);
    grains = _e123.z;
    let _e136 = mist;
    hue_1 = mix(vec3<f32>(0.074f, 0.21f, 0.33f), vec3<f32>(0.33f, 0.128f, 0.26f), vec3(smoothstep(0.25f, 0.68f, _e136)));
    let _e145 = hue_1;
    let _e146 = arm;
    let _e148 = gaps;
    let _e154 = mist;
    c_2 = (vec3<f32>(0.004f, 0.008f, 0.024f) + (_e145 * ((_e146 * (0.19f + (_e148 * 0.59f))) + (0.085f * _e154))));
    let _e160 = c_2;
    let _e165 = arm;
    let _e167 = arm;
    let _e171 = grains;
    let _e175 = gaps;
    let _e176 = sq(_e175);
    c_2 = (_e160 + ((((vec3<f32>(0.32f, 0.276f, 0.31f) * _e165) * _e167) * (0.5f + (0.7f * _e171))) * _e176));
    let _e179 = c_2;
    let _e182 = arm;
    let _e185 = dir_3;
    let _e186 = dustStars(_e185);
    return (_e179 + ((0.48f + (0.6f * _e182)) * _e186));
}

fn stUV(p_10: vec2<f32>) -> vec2<f32> {
    var p_11: vec2<f32>;

    p_11 = p_10;
    let _e38 = p_11;
    let _e41 = p_11;
    return vec2<f32>(_e38.x, (1f - _e41.y));
}

fn skyWindow(dir_4: vec3<f32>) -> vec2<f32> {
    var dir_5: vec3<f32>;
    var shape: vec2<f32>;

    dir_5 = dir_4;
    let _e38 = aspect;
    let _e42 = aspect;
    shape = (vec2<f32>(_e38, 1f) / vec2(min(1f, _e42)));
    let _e47 = dir_5;
    let _e52 = dir_5;
    let _e57 = shape;
    return ((((_e47.xy * 0.54f) / vec2(max(0.0001f, _e52.z))) / _e57) + vec2(0.5f));
}

fn homeSky(dir_6: vec3<f32>) -> vec3<f32> {
    var dir_7: vec3<f32>;
    var c_3: vec3<f32>;
    var p_12: vec2<f32>;
    var a_2: f32;

    dir_7 = dir_6;
    let _e38 = dir_7;
    let _e39 = cosmos(_e38);
    c_3 = _e39;
    let _e41 = look;
    let _e45 = dir_7;
    let _e50 = phase;
    if (((_e41.w > 0.5f) || (_e45.z < 0.02f)) || (_e50 >= 0.535f)) {
        let _e54 = c_3;
        return _e54;
    }
    let _e55 = dir_7;
    let _e56 = skyWindow(_e55);
    p_12 = _e56;
    let _e61 = p_12;
    let _e66 = p_12;
    a_2 = (1f - smoothstep(0.34f, 0.5f, max(abs((_e61.x - 0.5f)), abs((_e66.y - 0.5f)))));
    let _e75 = c_3;
    let _e76 = p_12;
    let _e82 = stUV(clamp(_e76, vec2(0f), vec2(1f)));
    let _e84 = textureSampleLevel(pv_departure_texture, pv_departure_sampler, _e82, 0f);
    let _e86 = a_2;
    let _e90 = phase;
    return mix(_e75, _e84.xyz, vec3((_e86 * (1f - smoothstep(0.39f, 0.535f, _e90)))));
}

fn farSky(dir_8: vec3<f32>) -> vec3<f32> {
    var dir_9: vec3<f32>;
    var d: vec3<f32>;
    var c_4: vec3<f32>;
    var p_13: vec2<f32>;
    var a_3: f32;

    dir_9 = dir_8;
    let _e38 = dir_9;
    d = _e38.zxy;
    let _e41 = d;
    let _e44 = rot(1.04f);
    let _e45 = d;
    let _e47 = (_e44 * _e45.xy);
    d.x = _e47.x;
    d.y = _e47.y;
    let _e52 = d;
    let _e53 = cosmos(_e52);
    c_4 = (_e53.zyx * vec3<f32>(1.04f, 1.23f, 1.36f));
    let _e61 = look;
    let _e65 = dir_9;
    if ((_e61.w > 0.5f) || (_e65.z < 0.02f)) {
        let _e70 = c_4;
        return _e70;
    }
    let _e71 = dir_9;
    let _e72 = skyWindow(_e71);
    p_13 = _e72;
    let _e77 = p_13;
    let _e82 = p_13;
    a_3 = (1f - smoothstep(0.34f, 0.5f, max(abs((_e77.x - 0.5f)), abs((_e82.y - 0.5f)))));
    let _e91 = c_4;
    let _e92 = p_13;
    let _e98 = stUV(clamp(_e92, vec2(0f), vec2(1f)));
    let _e100 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e98, 0f);
    let _e102 = a_3;
    return mix(_e91, _e100.xyz, vec3(_e102));
}

fn bridgeArc(b: f32, end: f32, begin: f32, turns: bool) -> f32 {
    var b_1: f32;
    var end_1: f32;
    var begin_1: f32;
    var turns_1: bool;
    var mid: f32;
    var span: f32;
    var sum: f32 = 0f;
    var i_1: i32 = 0i;
    var x_6: f32;
    var w: f32;
    var c2_: f32;
    var local_1: f32;
    var term: f32;

    b_1 = b;
    end_1 = end;
    begin_1 = begin;
    turns_1 = turns;
    let _e45 = begin_1;
    let _e46 = end_1;
    mid = (0.5f * (_e45 + _e46));
    let _e51 = end_1;
    let _e52 = begin_1;
    span = (0.5f * (_e51 - _e52));
    loop {
        let _e60 = i_1;
        if !((_e60 < 7i)) {
            break;
        }
        {
            x_6 = 0f;
            w = 0.41795918f;
            let _e71 = i_1;
            let _e74 = i_1;
            if ((_e71 == 1i) || (_e74 == 2i)) {
                {
                    x_6 = 0.40584514f;
                    w = 0.38183004f;
                }
            }
            let _e80 = i_1;
            let _e83 = i_1;
            if ((_e80 == 3i) || (_e83 == 4i)) {
                {
                    x_6 = 0.7415312f;
                    w = 0.27970538f;
                }
            }
            let _e89 = i_1;
            let _e92 = i_1;
            if ((_e89 == 5i) || (_e92 == 6i)) {
                {
                    x_6 = 0.9491079f;
                    w = 0.12948497f;
                }
            }
            let _e98 = i_1;
            let _e101 = i_1;
            let _e105 = i_1;
            if (((_e98 == 2i) || (_e101 == 4i)) || (_e105 == 6i)) {
                let _e109 = x_6;
                x_6 = -(_e109);
            }
            let _e111 = mid;
            let _e112 = span;
            let _e113 = x_6;
            let _e117 = sq(cos((_e111 + (_e112 * _e113))));
            c2_ = _e117;
            let _e119 = turns_1;
            if _e119 {
                let _e120 = c2_;
                let _e121 = b_1;
                let _e122 = b_1;
                local_1 = ((_e120 + (_e121 * _e122)) - 1f);
            } else {
                let _e128 = b_1;
                let _e129 = b_1;
                let _e131 = c2_;
                local_1 = (1f - ((_e128 * _e129) * _e131));
            }
            let _e135 = local_1;
            term = _e135;
            let _e137 = sum;
            let _e138 = w;
            let _e140 = term;
            sum = (_e137 + (_e138 * inverseSqrt(max(0.0026f, _e140))));
        }
        continuing {
            let _e64 = i_1;
            i_1 = (_e64 + 1i);
        }
    }
    let _e145 = span;
    let _e146 = b_1;
    let _e148 = sum;
    return ((_e145 * _e146) * _e148);
}

fn bridgeFarWorld(ray_2: vec3<f32>, eye: vec2<f32>, t: f32, aa: f32) -> vec3<f32> {
    var ray_3: vec3<f32>;
    var eye_1: vec2<f32>;
    var t_1: f32;
    var aa_1: f32;
    var center: vec3<f32>;
    var ringNormal: vec3<f32> = vec3<f32>(-0.19520319f, 0.904099f, 0.38013253f);
    var sun: vec3<f32> = vec3<f32>(-0.70366037f, 0.65410686f, -0.27749988f);
    var worldRadius: f32 = 0.427f;
    var along: f32;
    var impact: f32;
    var land: f32;
    var rim: f32;
    var blue: vec3<f32> = vec3<f32>(0.096f, 0.44f, 0.75f);
    var sky: vec3<f32>;
    var veil: f32;
    var atmosphere: f32;
    var n: vec3<f32>;
    var bend: vec3<f32>;
    var vortex: vec2<f32>;
    var spin: f32;
    var weather: f32;
    var jet: f32;
    var streams: f32;
    var lace: f32;
    var clouds: f32;
    var cloudColor: f32;
    var ice: vec3<f32>;
    var surface: vec3<f32>;
    var lit: f32;
    var limb: f32;
    var ringShadowRadius: f32;
    var ringShadow: f32;
    var pigment: vec3<f32>;
    var tilt: f32;
    var d_1: f32;
    var hit: vec3<f32>;
    var radius: f32;
    var band: f32;
    var foremost: f32;
    var grit: f32;
    var braids: f32;
    var lane: f32;
    var ring: vec3<f32>;

    ray_3 = ray_2;
    eye_1 = eye;
    t_1 = t;
    aa_1 = aa;
    let _e47 = eye_1;
    let _e48 = (vec2<f32>(0.3f, 0.21f) - _e47);
    center = vec3<f32>(_e48.x, _e48.y, 1.24f);
    let _e79 = center;
    let _e80 = ray_3;
    along = dot(_e79, _e80);
    let _e83 = center;
    let _e84 = ray_3;
    impact = length(cross(_e83, _e84));
    let _e89 = worldRadius;
    let _e90 = aa_1;
    let _e92 = worldRadius;
    let _e93 = aa_1;
    let _e95 = impact;
    let _e99 = along;
    land = ((1f - smoothstep((_e89 - _e90), (_e92 + _e93), _e95)) * step(0f, _e99));
    let _e103 = impact;
    let _e104 = worldRadius;
    let _e112 = along;
    rim = (exp((-(abs((_e103 - _e104))) / 0.019f)) * step(0f, _e112));
    let _e121 = ray_3;
    let _e122 = farSky(_e121);
    sky = _e122;
    let _e124 = ray_3;
    let _e132 = noise3_(((_e124 * 3.2f) + vec3<f32>(3.2f, 1f, 0f)));
    veil = _e132;
    let _e134 = sky;
    let _e139 = veil;
    let _e140 = sq(_e139);
    let _e144 = ray_3;
    let _e147 = ray_3;
    sky = (_e134 + ((vec3<f32>(0.06f, 0.13f, 0.2f) * _e140) * exp((-2.2f * abs(((_e144.y - (0.26f * _e147.x)) + 0.21f))))));
    let _e160 = ray_3;
    let _e161 = along;
    let _e163 = center;
    let _e165 = sun;
    let _e169 = sat((dot(((_e160 * _e161) - _e163), _e165) * 3f));
    atmosphere = (0.08f + (0.5f * _e169));
    let _e173 = sky;
    let _e174 = blue;
    let _e175 = rim;
    let _e177 = atmosphere;
    sky = (_e173 + ((_e174 * _e175) * _e177));
    let _e180 = sky;
    let _e185 = rim;
    let _e186 = sq(_e185);
    let _e188 = atmosphere;
    sky = (_e180 + ((vec3<f32>(0.18f, 0.38f, 0.56f) * _e186) * _e188));
    let _e191 = land;
    if (_e191 > 0.001f) {
        {
            let _e194 = ray_3;
            let _e195 = along;
            let _e197 = worldRadius;
            let _e198 = worldRadius;
            let _e200 = impact;
            let _e201 = impact;
            let _e208 = center;
            let _e210 = worldRadius;
            n = (((_e194 * (_e195 - sqrt(max(0f, ((_e197 * _e198) - (_e200 * _e201)))))) - _e208) / vec3(_e210));
            let _e214 = n;
            bend = _e214;
            let _e216 = bend;
            let _e219 = t_1;
            let _e221 = rot((0.018f * _e219));
            let _e222 = bend;
            let _e224 = (_e221 * _e222.xz);
            bend.x = _e224.x;
            bend.z = _e224.y;
            let _e229 = bend;
            let _e235 = bend;
            vortex = vec2<f32>(((_e229.x + 0.21f) * 1.22f), ((_e235.y + 0.21f) * 2.67f));
            let _e243 = vortex;
            let _e244 = vortex;
            let _e252 = bend;
            spin = (exp((-(dot(_e243, _e244)) * 8.1f)) * smoothstep(0.08f, 0.68f, -(_e252.z)));
            let _e259 = spin;
            let _e261 = rot((2.4f * _e259));
            let _e262 = vortex;
            vortex = (_e261 * _e262);
            let _e265 = bend;
            let _e267 = vortex;
            let _e273 = spin;
            bend.y = mix(_e265.y, ((_e267.y / 2.67f) - 0.21f), _e273);
            let _e275 = bend;
            let _e286 = fbm3_(((_e275 * vec3<f32>(6f, 15f, 6f)) + vec3<f32>(1f, 3f, 0f)));
            weather = _e286;
            let _e291 = bend;
            let _e295 = weather;
            let _e300 = bend;
            jet = (0.5f + (0.5f * sin((((24f * _e291.y) + (4.7f * _e295)) + (0.48f * sin((57f * _e300.y)))))));
            let _e310 = bend;
            let _e317 = weather;
            let _e326 = fbm3_((((_e310 * vec3<f32>(17f, 73f, 17f)) + vec3((2.5f * _e317))) + vec3<f32>(3.1f, 0f, 1f)));
            streams = _e326;
            let _e328 = bend;
            let _e335 = streams;
            let _e339 = noise3_(((_e328 * vec3<f32>(57f, 168f, 59f)) + vec3((2.7f * _e335))));
            lace = _e339;
            let _e344 = weather;
            let _e347 = jet;
            let _e351 = streams;
            let _e355 = lace;
            clouds = smoothstep(0.24f, 0.81f, ((((0.23f * _e344) + (0.36f * _e347)) + (0.38f * _e351)) + (0.16f * _e355)));
            let _e365 = bend;
            let _e368 = bend;
            cloudColor = (0.34f + (0.66f * smoothstep(-0.67f, 0.38f, (_e365.y + (0.27f * sin((_e368.y * 17f)))))));
            let _e387 = cloudColor;
            ice = mix(vec3<f32>(0.62f, 0.62f, 0.6f), vec3<f32>(0.68f, 0.87f, 0.94f), vec3(_e387));
            let _e399 = streams;
            let _e402 = ice;
            let _e403 = clouds;
            surface = mix((vec3<f32>(0.083f, 0.18f, 0.25f) + (vec3<f32>(0.056f, 0.076f, 0.067f) * _e399)), _e402, vec3(_e403));
            let _e410 = n;
            let _e411 = sun;
            lit = smoothstep(-0.18f, 0.8f, dot(_e410, _e411));
            let _e416 = ray_3;
            let _e417 = n;
            let _e420 = sat(-(dot(_e416, _e417)));
            limb = pow((1f - _e420), 3.2f);
            let _e425 = worldRadius;
            let _e426 = n;
            let _e427 = sun;
            let _e428 = n;
            let _e429 = ringNormal;
            let _e432 = sun;
            let _e433 = ringNormal;
            ringShadowRadius = length((_e425 * (_e426 - ((_e427 * dot(_e428, _e429)) / vec3(dot(_e432, _e433))))));
            let _e441 = n;
            let _e442 = ringNormal;
            let _e448 = ringShadowRadius;
            let _e454 = ringShadowRadius;
            ringShadow = ((step(dot(_e441, _e442), 0f) * smoothstep(0.525f, 0.546f, _e448)) * (1f - smoothstep(0.78f, 0.85f, _e454)));
            let _e459 = ringShadow;
            let _e463 = ringShadowRadius;
            ringShadow = (_e459 * (0.74f + (0.26f * cos((95f * _e463)))));
            let _e469 = surface;
            let _e472 = lit;
            let _e476 = ringShadow;
            let _e482 = limb;
            let _e483 = blue;
            let _e487 = lit;
            pigment = ((_e469 * (0.105f + ((1.23f * _e472) * (1f - (0.51f * _e476))))) + ((_e482 * _e483) * (0.34f + (0.53f * _e487))));
            let _e493 = sky;
            let _e494 = pigment;
            let _e495 = land;
            sky = mix(_e493, _e494, vec3(_e495));
        }
    }
    let _e498 = ray_3;
    let _e499 = ringNormal;
    tilt = dot(_e498, _e499);
    let _e502 = tilt;
    if (abs(_e502) > 0.015f) {
        {
            let _e506 = center;
            let _e507 = ringNormal;
            let _e509 = tilt;
            d_1 = (dot(_e506, _e507) / _e509);
            let _e512 = ray_3;
            let _e513 = d_1;
            let _e515 = center;
            hit = ((_e512 * _e513) - _e515);
            let _e518 = hit;
            radius = length(_e518);
            let _e523 = radius;
            let _e528 = radius;
            band = (smoothstep(0.52f, 0.55f, _e523) * (1f - smoothstep(0.78f, 0.85f, _e528)));
            let _e534 = land;
            let _e535 = along;
            let _e536 = d_1;
            foremost = (1f - (_e534 * step(_e535, _e536)));
            let _e541 = hit;
            let _e546 = t_1;
            let _e551 = noise3_(((_e541 * 53f) + vec3<f32>(0f, (0.18f * _e546), 3.1f)));
            grit = _e551;
            let _e556 = radius;
            let _e559 = grit;
            let _e567 = radius;
            braids = ((0.65f + (0.13f * cos(((294f * _e556) + (0.6f * _e559))))) + (0.22f * cos(((83f * _e567) + 0.2f))));
            let _e577 = radius;
            let _e584 = grit;
            lane = (smoothstep(0.005f, 0.02f, abs((_e577 - 0.684f))) * (0.7f + (0.3f * _e584)));
            let _e589 = d_1;
            if (_e589 > 0f) {
                {
                    let _e600 = hit;
                    let _e601 = sun;
                    let _e605 = sat((dot(_e600, _e601) + 0.28f));
                    ring = mix(vec3<f32>(0.19f, 0.5f, 0.69f), vec3<f32>(1.15f, 0.95f, 0.72f), vec3(_e605));
                    let _e609 = sky;
                    let _e610 = ring;
                    let _e611 = band;
                    let _e613 = lane;
                    let _e615 = braids;
                    let _e617 = foremost;
                    let _e621 = tilt;
                    sky = (_e609 + (((((_e610 * _e611) * _e613) * _e615) * _e617) * (0.62f + (0.38f * abs(_e621)))));
                }
            }
        }
    }
    let _e627 = sky;
    return _e627;
}

fn journey(rd: vec3<f32>, p_14: vec2<f32>, t_2: f32, u: f32, px: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var p_15: vec2<f32>;
    var t_3: f32;
    var u_1: f32;
    var px_1: f32;
    var proper: f32;
    var forward: vec3<f32>;
    var metricRadius: f32;
    var lateral: vec2<f32>;
    var axial: f32;
    var local_2: f32;
    var side: f32;
    var pole: vec3<f32>;
    var crossRay: vec3<f32>;
    var sine: f32;
    var radial: vec3<f32>;
    var b_2: f32;
    var l: f32;
    var aa_2: f32;
    var reflectSide: bool;
    var sweep: f32;
    var root: f32;
    var limit: f32;
    var exitRay: vec3<f32>;
    var arrival: bool;
    var arrivalEye: vec2<f32>;
    var local_3: vec3<f32>;
    var rgb: vec3<f32>;
    var rimOffset: f32;
    var halo: f32;
    var enamel: vec3<f32>;
    var texturePoint: vec3<f32>;
    var clouds_1: f32;
    var filigree_1: f32;
    var angle: f32;
    var fine: f32;
    var rip: f32;
    var pearl: f32;
    var trace: f32;
    var trace2_: f32;
    var prism: f32;
    var crest: f32;
    var cobalt: vec3<f32> = vec3<f32>(0.085f, 0.27f, 0.73f);
    var turquoise: vec3<f32> = vec3<f32>(0.13f, 0.76f, 0.93f);
    var crystal: vec3<f32>;
    var facing: f32;
    var inner: f32;
    var corrugation: f32;
    var vein: f32;
    var wall: f32;

    rd_1 = rd;
    p_15 = p_14;
    t_3 = t_2;
    u_1 = u;
    px_1 = px;
    let _e48 = u_1;
    let _e54 = u_1;
    proper = ((4.8f * pow((1f - _e48), 1.4f)) - (5f * pow(_e54, 2.45f)));
    let _e62 = u_1;
    let _e68 = u_1;
    forward = normalize(vec3<f32>((0.13f * cos((2.4f * _e62))), (0.075f + (0.04f * sin((PI * _e68)))), 1f));
    let _e78 = proper;
    let _e79 = proper;
    metricRadius = sqrt((1f + (_e78 * _e79)));
    let _e84 = helm;
    let _e87 = helm;
    lateral = (_e84.xy * (1.35f * _e87.w));
    let _e92 = lateral;
    let _e93 = lateral;
    if (dot(_e92, _e93) > 0f) {
        {
            let _e97 = forward;
            let _e98 = lateral;
            let _e99 = metricRadius;
            let _e101 = (_e98 / vec2(_e99));
            forward = normalize((_e97 - vec3<f32>(_e101.x, _e101.y, 0f)));
        }
    }
    let _e108 = rd_1;
    let _e109 = forward;
    axial = dot(_e108, _e109);
    let _e112 = axial;
    if (_e112 < 0f) {
        local_2 = -1f;
    } else {
        local_2 = 1f;
    }
    let _e119 = local_2;
    side = _e119;
    let _e121 = side;
    let _e122 = forward;
    pole = (_e121 * _e122);
    let _e125 = rd_1;
    let _e126 = pole;
    let _e127 = axial;
    crossRay = (_e125 - (_e126 * abs(_e127)));
    let _e132 = crossRay;
    sine = length(_e132);
    let _e135 = crossRay;
    let _e136 = sine;
    radial = (_e135 / vec3(max(_e136, 0.00001f)));
    let _e142 = metricRadius;
    let _e143 = sine;
    b_2 = (_e142 * _e143);
    let _e146 = proper;
    let _e147 = side;
    l = (_e146 * _e147);
    let _e151 = px_1;
    let _e152 = metricRadius;
    aa_2 = max(0.0018f, ((_e151 * _e152) * 0.57f));
    let _e158 = l;
    let _e161 = b_2;
    reflectSide = ((_e158 > 0f) && (_e161 > 1f));
    let _e167 = reflectSide;
    if _e167 {
        {
            let _e169 = b_2;
            let _e170 = b_2;
            root = sqrt(max(0f, ((_e169 * _e170) - 1f)));
            let _e177 = root;
            let _e179 = l;
            limit = acos(clamp((_e177 / max(0.0001f, _e179)), 0f, 1f));
            let _e187 = b_2;
            let _e191 = limit;
            let _e194 = bridgeArc(_e187, 1.5707964f, -(_e191), true);
            sweep = (PI - _e194);
        }
    } else {
        {
            let _e196 = b_2;
            let _e197 = l;
            let _e204 = bridgeArc(_e196, atan(_e197), -1.5707964f, false);
            sweep = _e204;
        }
    }
    let _e205 = pole;
    let _e206 = sweep;
    let _e209 = radial;
    let _e210 = sweep;
    let _e215 = rd_1;
    exitRay = normalize((((_e205 * cos(_e206)) + (_e209 * sin(_e210))) + (0.00001f * _e215)));
    let _e220 = side;
    let _e223 = reflectSide;
    arrival = ((_e220 > 0f) != _e223);
    let _e226 = lateral;
    let _e230 = proper;
    arrivalEye = (_e226 * (0.35f * smoothstep(0f, 1.5f, -(_e230))));
    let _e236 = arrival;
    if _e236 {
        let _e237 = exitRay;
        let _e238 = arrivalEye;
        let _e239 = t_3;
        let _e240 = aa_2;
        let _e241 = bridgeFarWorld(_e237, _e238, _e239, _e240);
        local_3 = _e241;
    } else {
        let _e242 = exitRay;
        let _e243 = homeSky(_e242);
        local_3 = _e243;
    }
    let _e245 = local_3;
    rgb = _e245;
    let _e247 = b_2;
    rimOffset = (_e247 - 1f);
    let _e251 = rimOffset;
    halo = exp((-(abs(_e251)) / 0.158f));
    let _e258 = halo;
    if (_e258 > 0.012f) {
        {
            let _e261 = radial;
            enamel = _e261;
            let _e263 = enamel;
            let _e266 = rimOffset;
            let _e269 = rimOffset;
            let _e272 = t_3;
            let _e275 = radial;
            let _e282 = rot(((0.22f * _e266) + ((0.12f * _e269) * sin(((0.39f * _e272) + (5.2f * _e275.y))))));
            let _e283 = enamel;
            let _e285 = (_e282 * _e283.xy);
            enamel.x = _e285.x;
            enamel.y = _e285.y;
            let _e290 = enamel;
            let _e293 = rimOffset;
            let _e298 = proper;
            let _e301 = t_3;
            let _e305 = rimOffset;
            texturePoint = ((_e290 * (2f + (0.44f * _e293))) + vec3<f32>((0.15f * _e298), (0.09f * _e301), (3f + (0.74f * _e305))));
            let _e311 = texturePoint;
            let _e314 = fbm3_((_e311 * 3.6f));
            clouds_1 = _e314;
            let _e316 = texturePoint;
            let _e319 = clouds_1;
            let _e326 = noise3_(((_e316 * 19f) + vec3<f32>((_e319 * 4f), 0f, 0f)));
            filigree_1 = _e326;
            let _e328 = radial;
            let _e332 = radial;
            angle = atan2((_e328.y + 0.00001f), _e332.x);
            let _e336 = texturePoint;
            let _e339 = noise3_((_e336 * 32f));
            fine = _e339;
            let _e343 = angle;
            let _e346 = t_3;
            let _e353 = angle;
            let _e356 = t_3;
            rip = ((0.016f * sin(((13f * _e343) + (0.31f * _e346)))) + (0.009f * sin(((28f * _e353) - (0.17f * _e356)))));
            let _e363 = rimOffset;
            let _e364 = rip;
            let _e369 = aa_2;
            pearl = exp((-(abs((_e363 - _e364))) / max(0.012f, _e369)));
            let _e374 = rimOffset;
            let _e379 = angle;
            let _e382 = t_3;
            let _e391 = aa_2;
            trace = exp((-(abs(((_e374 + 0.057f) + (0.02f * sin(((9f * _e379) + (0.25f * _e382))))))) / max(0.01f, _e391)));
            let _e396 = rimOffset;
            let _e401 = angle;
            let _e404 = t_3;
            let _e413 = aa_2;
            trace2_ = exp((-(abs(((_e396 - 0.104f) - (0.03f * sin(((5f * _e401) - (0.22f * _e404))))))) / max(0.022f, _e413)));
            let _e418 = rimOffset;
            let _e422 = clouds_1;
            let _e430 = filigree_1;
            let _e431 = sq(_e430);
            prism = (exp((-(abs(((_e418 + 0.165f) + (0.1f * _e422)))) / 0.079f)) * _e431);
            let _e439 = clouds_1;
            let _e442 = filigree_1;
            crest = (0.36f + (0.64f * smoothstep(0.2f, 0.81f, ((0.67f * _e439) + (0.6f * _e442)))));
            let _e459 = cobalt;
            let _e460 = turquoise;
            let _e463 = clouds_1;
            let _e466 = angle;
            crystal = mix(_e459, _e460, vec3(smoothstep(0.23f, 0.79f, (_e463 + (0.19f * sin((4f * _e466)))))));
            let _e480 = proper;
            facing = (0.35f + (0.65f * smoothstep(-0.23f, 0.2f, abs(_e480))));
            let _e486 = rgb;
            let _e489 = halo;
            let _e491 = crest;
            rgb = (_e486 * (1f - ((0.32f * _e489) * _e491)));
            let _e495 = rgb;
            let _e496 = facing;
            let _e497 = crystal;
            let _e498 = halo;
            let _e499 = crest;
            let _e503 = trace2_;
            let _e507 = prism;
            let _e512 = turquoise;
            let _e513 = trace;
            let _e517 = fine;
            let _e526 = pearl;
            let _e530 = crest;
            rgb = (_e495 + (_e496 * (((_e497 * ((((_e498 * _e499) * 0.71f) + (_e503 * 0.31f)) + (_e507 * 0.43f))) + ((_e512 * _e513) * (0.2f + (0.47f * _e517)))) + ((vec3<f32>(1.03f, 1.15f, 1.36f) * _e526) * (0.42f + (0.48f * _e530))))));
        }
    }
    let _e539 = proper;
    inner = exp((-2.9f * abs(_e539)));
    let _e544 = inner;
    if (_e544 > 0.006f) {
        {
            let _e547 = rd_1;
            let _e552 = t_3;
            let _e557 = fbm3_(((_e547 * 9f) + vec3<f32>(0f, (0.13f * _e552), 4f)));
            corrugation = _e557;
            let _e561 = corrugation;
            let _e567 = sat((1f - (2.5f * abs((_e561 - 0.49f)))));
            vein = pow(_e567, 5f);
            let _e571 = sine;
            wall = pow(_e571, 2.4f);
            let _e575 = rgb;
            let _e580 = inner;
            let _e582 = wall;
            let _e586 = vein;
            rgb = (_e575 + (((vec3<f32>(0.12f, 0.47f, 0.76f) * _e580) * _e582) * (0.16f + (0.5f * _e586))));
            let _e591 = rgb;
            let _e596 = inner;
            let _e598 = wall;
            let _e600 = vein;
            let _e601 = sq(_e600);
            rgb = (_e591 + ((((vec3<f32>(0.37f, 0.82f, 0.92f) * _e596) * _e598) * _e601) * 0.16f));
        }
    }
    let _e606 = rgb;
    return _e606;
}

fn pv_main() {
    var shape_1: vec2<f32>;
    var xy: vec2<f32>;
    var p_16: vec2<f32>;
    var rd_2: vec3<f32>;
    var px_2: f32;
    var visiting: bool;
    var local_4: f32;
    var u_2: f32;
    var light_1: vec3<f32>;
    var veil_1: f32;
    var arrived: bool;
    var local_5: f32;
    var fraction: f32;
    var proximity: f32;
    var sweep_1: f32;
    var amount: f32;
    var outer: vec2<f32>;
    var lens: f32;
    var bent: vec2<f32>;
    var port: vec3<f32>;

    let _e36 = aspect;
    let _e40 = aspect;
    shape_1 = (vec2<f32>(_e36, 1f) / vec2(min(1f, _e40)));
    let _e45 = uv0_1;
    let _e51 = shape_1;
    xy = (((_e45 * 2f) - vec2(1f)) * _e51);
    let _e54 = xy;
    let _e55 = look;
    p_16 = (_e54 / vec2(_e55.z));
    let _e60 = p_16;
    rd_2 = normalize(vec3<f32>(_e60.x, _e60.y, 1.08f));
    let _e67 = helm;
    if (_e67.w > 0.5f) {
        {
            let _e71 = rd_2;
            let _e73 = attitude;
            let _e75 = attitude;
            let _e77 = rd_2;
            let _e79 = attitude;
            let _e81 = rd_2;
            rd_2 = normalize((_e71 + (2f * cross(_e73.xyz, (cross(_e75.xyz, _e77) + (_e79.w * _e81))))));
        }
    } else {
        {
            let _e88 = rd_2;
            let _e90 = look;
            let _e93 = rot(-(_e90.y));
            let _e94 = rd_2;
            let _e96 = (_e93 * _e94.yz);
            rd_2.y = _e96.x;
            rd_2.z = _e96.y;
            let _e101 = rd_2;
            let _e103 = look;
            let _e106 = rot(-(_e103.x));
            let _e107 = rd_2;
            let _e109 = (_e106 * _e107.xz);
            rd_2.x = _e109.x;
            rd_2.z = _e109.y;
        }
    }
    let _e116 = shortSide;
    let _e117 = look;
    px_2 = (2f / max(128f, (_e116 * _e117.z)));
    let _e123 = look;
    visiting = (_e123.w > 0.5f);
    let _e128 = visiting;
    if _e128 {
        let _e129 = phase;
        local_4 = _e129;
    } else {
        let _e132 = phase;
        local_4 = smoothstep(0.045f, 0.97f, _e132);
    }
    let _e135 = local_4;
    u_2 = _e135;
    let _e137 = rd_2;
    let _e138 = p_16;
    let _e139 = u_2;
    let _e142 = u_2;
    let _e143 = px_2;
    let _e144 = journey(_e137, _e138, (_e139 * 20f), _e142, _e143);
    light_1 = _e144;
    let _e150 = uv0_1;
    veil_1 = (1f - (0.19f * smoothstep(0.25f, 1.66f, length(((_e150 * 2f) - vec2(1f))))));
    let _e163 = light_1;
    let _e165 = veil_1;
    light_1 = (max(vec3(0f), _e163) * _e165);
    let _e167 = visiting;
    if !(_e167) {
        {
            let _e169 = phase;
            arrived = (_e169 >= 0.554f);
            let _e173 = arrived;
            if _e173 {
                let _e175 = phase;
                local_5 = (1f - _e175);
            } else {
                let _e177 = phase;
                local_5 = _e177;
            }
            let _e179 = local_5;
            fraction = _e179;
            let _e181 = xy;
            let _e183 = shape_1;
            proximity = (length(_e181) / length(_e183));
            let _e187 = fraction;
            let _e191 = proximity;
            sweep_1 = ((_e187 * 0.96f) - (0.084f * _e191));
            let _e197 = sweep_1;
            amount = smoothstep(0.015f, 0.228f, _e197);
            let _e200 = uv0_1;
            outer = (_e200 - vec2(0.5f));
            let _e205 = amount;
            lens = sin((PI * _e205));
            let _e212 = lens;
            let _e215 = outer;
            bent = clamp((vec2(0.5f) + ((1f - (0.13f * _e212)) * _e215)), vec2(0f), vec2(1f));
            let _e226 = arrived;
            if _e226 {
                let _e227 = bent;
                let _e228 = stUV(_e227);
                let _e230 = textureSampleLevel(pv_destination_texture, pv_destination_sampler, _e228, 0f);
                port = _e230.xyz;
            } else {
                let _e232 = bent;
                let _e233 = stUV(_e232);
                let _e235 = textureSampleLevel(pv_departure_texture, pv_departure_sampler, _e233, 0f);
                port = _e235.xyz;
            }
            let _e237 = port;
            let _e238 = light_1;
            let _e239 = amount;
            let _e242 = lens;
            light_1 = (mix(_e237, _e238, vec3(_e239)) + (_e242 * vec3<f32>(0.024f, 0.068f, 0.14f)));
        }
    }
    let _e249 = light_1;
    let _e250 = pv_fragCoord;
    let _e253 = hash21_(floor(_e250.xy));
    light_1 = (_e249 + vec3(((_e253 - 0.5f) / 369f)));
    let _e260 = light_1;
    let _e265 = clamp(_e260, vec3(0f), vec3(4.5f));
    pv_fragColor = vec4<f32>(_e265.x, _e265.y, _e265.z, 1f);
    return;
}

fn main_1() {
    let _e36 = pv_uniforms;
    look = _e36.pv_look;
    let _e38 = pv_uniforms;
    helm = _e38.pv_helm;
    let _e40 = pv_uniforms;
    attitude = _e40.pv_attitude;
    let _e42 = pv_uniforms;
    phase = _e42.pv_phase;
    let _e44 = pv_uniforms;
    detail = _e44.pv_detail;
    let _e46 = pv_uniforms;
    aspect = _e46.pv_aspect;
    let _e48 = pv_uniforms;
    shortSide = _e48.pv_shortSide;
    let _e50 = pv_uniforms;
    gpuViewportSize = _e50.pv_gpuViewportSize;
    let _e53 = gl_FragCoord_1;
    let _e55 = gpuViewportSize;
    let _e57 = gl_FragCoord_1;
    let _e60 = gl_FragCoord_1;
    let _e61 = _e60.zw;
    pv_fragCoord = vec4<f32>(_e53.x, (_e55.y - _e57.y), _e61.x, _e61.y);
    pv_main();
    return;
}

@fragment
fn main(@location(0) uv0_: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    uv0_1 = uv0_;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e60 = pv_fragColor;
    return FragmentOutput(_e60);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`look`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`helm`,type:`vec4`,count:1,array:!1,offset:16,stride:16,columns:1,rows:4,kind:`float`},{name:`attitude`,type:`vec4`,count:1,array:!1,offset:32,stride:16,columns:1,rows:4,kind:`float`},{name:`phase`,type:`float`,count:1,array:!1,offset:48,stride:4,columns:1,rows:1,kind:`float`},{name:`detail`,type:`float`,count:1,array:!1,offset:52,stride:4,columns:1,rows:1,kind:`float`},{name:`aspect`,type:`float`,count:1,array:!1,offset:56,stride:4,columns:1,rows:1,kind:`float`},{name:`shortSide`,type:`float`,count:1,array:!1,offset:60,stride:4,columns:1,rows:1,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:64,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:80,textures:[{name:`grain`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`departure`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`destination`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};