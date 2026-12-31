var e={label:`galaxy-disk`,vertex:`struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_rays: mat3x3<f32>,
    pv_proximity: f32,
    pv_field: f32,
}

struct VertexOutput {
    @location(0) coord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> coord: vec2<f32>;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e12 = uv_1;
    coord = _e12;
    let _e14 = position_1;
    let _e15 = _e14.xy;
    gl_Position = vec4<f32>(_e15.x, _e15.y, 0f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e14 = gl_Position;
    let _e16 = gl_Position;
    gl_Position.z = ((_e14.z + _e16.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e20 = coord;
    let _e22 = gl_Position;
    return VertexOutput(_e20, _e22);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_rays: mat3x3<f32>,
    pv_proximity: f32,
    pv_field: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> rays: mat3x3<f32>;
var<private> proximity: f32;
var<private> field: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_plate_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_plate_sampler: sampler;
@group(0) @binding(3)
var pv_randomField_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_randomField_sampler: sampler;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn sq(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e21 = x_1;
    let _e22 = x_1;
    return (_e21 * _e22);
}

fn background(ray: vec3<f32>) -> vec3<f32> {
    var ray_1: vec3<f32>;
    var a: vec3<f32>;
    var local: vec2<f32>;
    var local_1: vec2<f32>;
    var face: vec2<f32>;
    var sidereal: vec2<f32>;
    var f: vec2<f32>;
    var j: f32;
    var star: f32;

    ray_1 = ray;
    let _e21 = ray_1;
    a = abs(_e21);
    let _e24 = a;
    let _e26 = a;
    let _e29 = a;
    let _e31 = a;
    if ((_e24.x > _e26.z) && (_e29.x > _e31.y)) {
        let _e35 = ray_1;
        let _e37 = a;
        local_1 = (_e35.yz / vec2(_e37.x));
    } else {
        let _e41 = a;
        let _e43 = a;
        if (_e41.y > _e43.z) {
            let _e46 = ray_1;
            let _e48 = a;
            local = (_e46.xz / vec2(_e48.y));
        } else {
            let _e52 = ray_1;
            let _e54 = a;
            local = (_e52.xy / vec2(_e54.z));
        }
        let _e59 = local;
        local_1 = _e59;
    }
    let _e61 = local_1;
    face = _e61;
    let _e63 = face;
    sidereal = (_e63 * 225f);
    let _e67 = sidereal;
    f = (fract(_e67) - vec2(0.5f));
    let _e73 = sidereal;
    let _e81 = textureSample(pv_randomField_texture, pv_randomField_sampler, ((floor(_e73) + vec2(0.5f)) / vec2(256f)));
    j = _e81.x;
    let _e86 = j;
    let _e88 = f;
    let _e89 = f;
    star = (smoothstep(0.966f, 1f, _e86) * exp((-(dot(_e88, _e89)) * 104f)));
    let _e101 = star;
    let _e104 = j;
    return ((vec3<f32>(0.38f, 0.47f, 0.68f) * _e101) + vec3((0.004f * _e104)));
}

fn pv_main() {
    var ray_2: vec3<f32>;
    var c: vec3<f32>;
    var light: vec3<f32> = vec3(0f);
    var absorption: f32 = 0f;
    var tilt: f32;
    var i: i32 = -3i;
    var h: f32;
    var local_2: f32;
    var t: f32;
    var p: vec2<f32>;
    var inView: f32;
    var sheet: vec4<f32>;
    var nearClip: f32;
    var w: f32;
    var p_1: vec3<f32>;
    var r: f32;
    var ell: f32;
    var core: vec3<f32>;
    var fade: f32;

    let _e19 = rays;
    let _e20 = coord_1;
    let _e25 = ((_e20 * 2f) - vec2(1f));
    ray_2 = normalize((_e19 * vec3<f32>(_e25.x, _e25.y, 1f)));
    let _e37 = ray_2;
    let _e38 = background(_e37);
    c = (vec3<f32>(0.008f, 0.015f, 0.033f) + _e38);
    let _e46 = ray_2;
    tilt = abs(_e46.y);
    loop {
        let _e53 = i;
        if !((_e53 <= 3i)) {
            break;
        }
        {
            let _e60 = ray_2;
            let _e64 = i;
            h = ((-(sign(_e60.y)) * f32(_e64)) * 0.27f);
            let _e70 = h;
            let _e71 = eye;
            let _e74 = ray_2;
            if (abs(_e74.y) < 0.000001f) {
                local_2 = 0.000001f;
            } else {
                let _e80 = ray_2;
                local_2 = _e80.y;
            }
            let _e83 = local_2;
            t = ((_e70 - _e71.y) / _e83);
            let _e86 = eye;
            let _e88 = ray_2;
            let _e90 = t;
            p = (((_e86.xz + (_e88.xz * _e90)) / vec2(111f)) + vec2(0.5f));
            let _e101 = t;
            let _e103 = p;
            let _e108 = p;
            inView = (step(0f, _e101) * step(max(abs((_e103.x - 0.5f)), abs((_e108.y - 0.5f))), 0.498f));
            let _e120 = p;
            p.y = (1f - _e120.y);
            let _e123 = p;
            let _e124 = textureSample(pv_plate_texture, pv_plate_sampler, _e123);
            sheet = _e124;
            let _e128 = t;
            nearClip = smoothstep(0.4f, 4f, _e128);
            let _e131 = i;
            let _e135 = sq((f32(_e131) * 0.56f));
            let _e140 = inView;
            let _e142 = nearClip;
            w = (((exp(-(_e135)) * 0.319f) * _e140) * _e142);
            let _e145 = light;
            let _e146 = w;
            let _e147 = sheet;
            light = (_e145 + (_e146 * _e147.xyz));
            let _e151 = absorption;
            let _e152 = sheet;
            let _e154 = w;
            absorption = (_e151 + (_e152.w * _e154));
        }
        continuing {
            let _e57 = i;
            i = (_e57 + 1i);
        }
    }
    let _e157 = light;
    let _e161 = tilt;
    light = (_e157 * (1f + (0.52f * pow((1f - _e161), 2f))));
    let _e168 = eye;
    let _e169 = ray_2;
    let _e170 = eye;
    let _e171 = ray_2;
    p_1 = (_e168 + (_e169 * max(-(dot(_e170, _e171)), 0f)));
    let _e179 = p_1;
    r = length(_e179);
    let _e182 = p_1;
    ell = length((_e182 * vec3<f32>(1f, 1.9f, 1f)));
    let _e200 = ell;
    let _e216 = r;
    let _e233 = r;
    core = (((vec3<f32>(1.3f, 0.8775f, 0.51739997f) * exp((-(_e200) * 0.29f))) + (vec3<f32>(1.6f, 1.328f, 0.912f) * exp((-(_e216) * 0.61f)))) + (vec3<f32>(2.1629999f, 2.0159998f, 1.68f) * exp((-(_e233) * 1.45f))));
    let _e241 = core;
    let _e246 = ell;
    let _e249 = sq((_e246 * 0.087f));
    core = (_e241 + (vec3<f32>(0.39f, 0.19f, 0.085f) * exp(-(_e249))));
    let _e254 = core;
    let _e264 = absorption;
    let _e266 = absorption;
    core = (_e254 * exp(((vec3<f32>(-0.88f, -1.08f, -1.34f) * _e264) * _e266)));
    let _e272 = proximity;
    let _e274 = field;
    fade = (mix(1f, 0.26f, _e272) * _e274);
    let _e277 = c;
    let _e278 = fade;
    let _e279 = light;
    let _e282 = core;
    c = (_e277 + (_e278 * ((_e279 * 1.17f) + _e282)));
    let _e286 = c;
    let _e289 = coord_1;
    let _e293 = coord_1;
    c = (_e286 * (1f - (0.33f * dot((_e289 - vec2(0.5f)), (_e293 - vec2(0.5f))))));
    let _e302 = c;
    let _e306 = (vec3(1f) - exp(-(_e302)));
    pv_fragColor = vec4<f32>(_e306.x, _e306.y, _e306.z, 1f);
    return;
}

fn main_1() {
    let _e19 = pv_uniforms;
    eye = _e19.pv_eye;
    let _e21 = pv_uniforms;
    rays = _e21.pv_rays;
    let _e23 = pv_uniforms;
    proximity = _e23.pv_proximity;
    let _e25 = pv_uniforms;
    field = _e25.pv_field;
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>) -> FragmentOutput {
    coord_1 = coord;
    main_1();
    let _e32 = pv_fragColor;
    return FragmentOutput(_e32);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`eye`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`rays`,type:`mat3`,count:1,array:!1,offset:16,stride:48,columns:3,rows:3,kind:`float`},{name:`proximity`,type:`float`,count:1,array:!1,offset:64,stride:4,columns:1,rows:1,kind:`float`},{name:`field`,type:`float`,count:1,array:!1,offset:68,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:80,textures:[{name:`plate`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`randomField`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};