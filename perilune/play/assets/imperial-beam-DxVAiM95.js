var e={label:`imperial-beam`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_eye: vec3<f32>,
    pv_emission: vec3<f32>,
    pv_cone: vec4<f32>,
    pv_mountPoint: vec3<f32>,
    pv_beamAxis: vec3<f32>,
    pv_weather: vec2<f32>,
}

struct VertexOutput {
    @location(0) chamber: vec3<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> chamber: vec3<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e21 = position_1;
    chamber = _e21;
    let _e23 = projectionMatrix;
    let _e24 = modelViewMatrix;
    let _e26 = position_1;
    gl_Position = ((_e23 * _e24) * vec4<f32>(_e26.x, _e26.y, _e26.z, 1f));
    return;
}

fn main_1() {
    let _e22 = pv_uniforms;
    modelViewMatrix = _e22.pv_modelViewMatrix;
    let _e24 = pv_uniforms;
    projectionMatrix = _e24.pv_projectionMatrix;
    pv_main();
    let _e27 = gl_Position;
    let _e29 = gl_Position;
    gl_Position.z = ((_e27.z + _e29.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e28 = chamber;
    let _e30 = gl_Position;
    return VertexOutput(_e28, _e30);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_eye: vec3<f32>,
    pv_emission: vec3<f32>,
    pv_cone: vec4<f32>,
    pv_mountPoint: vec3<f32>,
    pv_beamAxis: vec3<f32>,
    pv_weather: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> emission: vec3<f32>;
var<private> cone: vec4<f32>;
var<private> mountPoint: vec3<f32>;
var<private> beamAxis: vec3<f32>;
var<private> weather: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> chamber_1: vec3<f32>;
var<private> pv_fragColor: vec4<f32>;

fn grain(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var a: vec2<f32>;
    var b: vec2<f32>;

    p_1 = p;
    let _e29 = p_1;
    a = floor(_e29);
    let _e32 = p_1;
    b = fract(_e32);
    let _e35 = b;
    let _e36 = b;
    let _e40 = b;
    b = ((_e35 * _e36) * (vec2(3f) - (2f * _e40)));
    let _e45 = a;
    let _e46 = b;
    let _e55 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (((_e45 + _e46) + vec2(0.5f)) / vec2(256f)), 0f);
    return _e55.x;
}

fn pv_main() {
    var line: vec3<f32>;
    var range: f32;
    var ray: vec3<f32>;
    var cosa: f32;
    var start: vec3<f32>;
    var hz: f32;
    var ortho: f32;
    var closest: f32;
    var axial: f32;
    var width: f32;
    var halfSpan: f32;
    var first: f32;
    var last: f32;
    var weight: f32 = 0f;
    var i: i32 = 0i;
    var t: f32;
    var p_2: vec3<f32>;
    var along: f32;
    var portion: f32;
    var local: f32;
    var radial: vec3<f32>;
    var r2_: f32;
    var density: f32;
    var falloff: f32;
    var q: vec2<f32>;
    var activity: f32;
    var phase: f32;
    var amount: f32;
    var a_1: f32;

    let _e27 = chamber_1;
    let _e28 = eye;
    line = (_e27 - _e28);
    let _e31 = line;
    range = max(length(_e31), 0.001f);
    let _e36 = line;
    let _e37 = range;
    ray = (_e36 / vec3(_e37));
    let _e41 = ray;
    let _e42 = beamAxis;
    cosa = dot(_e41, _e42);
    let _e45 = eye;
    let _e46 = mountPoint;
    start = (_e45 - _e46);
    let _e49 = start;
    let _e50 = beamAxis;
    hz = dot(_e49, _e50);
    let _e55 = cosa;
    let _e56 = cosa;
    ortho = max(0.007f, (1f - (_e55 * _e56)));
    let _e61 = cosa;
    let _e62 = hz;
    let _e64 = ray;
    let _e65 = start;
    let _e68 = ortho;
    closest = (((_e61 * _e62) - dot(_e64, _e65)) / _e68);
    let _e71 = hz;
    let _e72 = cosa;
    let _e73 = closest;
    let _e76 = cone;
    axial = clamp(((_e71 + (_e72 * _e73)) / _e76.x), 0f, 1f);
    let _e83 = cone;
    let _e85 = cone;
    let _e87 = axial;
    width = mix(_e83.y, _e85.z, _e87);
    let _e90 = width;
    let _e91 = ortho;
    halfSpan = (_e90 * inverseSqrt(_e91));
    let _e95 = range;
    let _e96 = closest;
    let _e98 = halfSpan;
    first = max(_e95, (_e96 - (1.22f * _e98)));
    let _e103 = first;
    let _e104 = closest;
    let _e106 = halfSpan;
    last = max(_e103, (_e104 + (1.22f * _e106)));
    loop {
        let _e115 = i;
        if !((_e115 < 7i)) {
            break;
        }
        {
            let _e122 = first;
            let _e123 = last;
            let _e124 = i;
            t = mix(_e122, _e123, ((f32(_e124) + 0.5f) / 7f));
            let _e132 = start;
            let _e133 = ray;
            let _e134 = t;
            p_2 = (_e132 + (_e133 * _e134));
            let _e138 = p_2;
            let _e139 = beamAxis;
            along = dot(_e138, _e139);
            let _e142 = along;
            let _e143 = cone;
            portion = clamp((_e142 / _e143.x), 0f, 1f);
            let _e150 = cone;
            let _e152 = cone;
            let _e154 = portion;
            local = mix(_e150.y, _e152.z, _e154);
            let _e157 = p_2;
            let _e158 = along;
            let _e159 = beamAxis;
            radial = (_e157 - (_e158 * _e159));
            let _e163 = radial;
            let _e164 = radial;
            let _e167 = local;
            let _e168 = local;
            r2_ = (dot(_e163, _e164) / max(1f, (_e167 * _e168)));
            let _e175 = r2_;
            let _e181 = r2_;
            density = (exp((-3.7f * _e175)) * (1f - smoothstep(0.72f, 1f, _e181)));
            let _e188 = portion;
            let _e193 = portion;
            falloff = (smoothstep(0f, 0.018f, _e188) * (1f - smoothstep(0.48f, 1f, _e193)));
            let _e198 = p_2;
            let _e200 = p_2;
            let _e205 = p_2;
            let _e207 = p_2;
            q = vec2<f32>((_e198.x + (_e200.z * 0.35f)), (_e205.y + (_e207.z * 0.16f)));
            let _e214 = q;
            let _e217 = weather;
            let _e225 = grain(((_e214 * 0.018f) + (_e217.x * vec2<f32>(0.044f, -0.068f))));
            activity = _e225;
            let _e227 = weight;
            let _e228 = density;
            let _e229 = falloff;
            let _e233 = activity;
            let _e239 = portion;
            weight = (_e227 + (((_e228 * _e229) * (0.68f + (0.62f * _e233))) / (1f + (2.6f * _e239))));
        }
        continuing {
            let _e119 = i;
            i = (_e119 + 1i);
        }
    }
    let _e246 = cosa;
    let _e248 = cosa;
    let _e252 = cosa;
    phase = ((0.78f + ((0.33f * _e246) * _e248)) + (0.91f * pow(clamp(-(_e252), 0f, 1f), 8f)));
    let _e262 = weight;
    let _e263 = last;
    let _e264 = first;
    let _e267 = phase;
    let _e271 = cone;
    amount = (((_e262 * (_e263 - _e264)) * _e267) / (7f * max(1f, _e271.z)));
    let _e277 = cone;
    let _e279 = amount;
    a_1 = clamp((_e277.w * _e279), 0f, 0.9f);
    let _e285 = emission;
    let _e286 = a_1;
    pv_fragColor = vec4<f32>(_e285.x, _e285.y, _e285.z, _e286);
    return;
}

fn main_1() {
    let _e27 = pv_uniforms;
    eye = _e27.pv_eye;
    let _e29 = pv_uniforms;
    emission = _e29.pv_emission;
    let _e31 = pv_uniforms;
    cone = _e31.pv_cone;
    let _e33 = pv_uniforms;
    mountPoint = _e33.pv_mountPoint;
    let _e35 = pv_uniforms;
    beamAxis = _e35.pv_beamAxis;
    let _e37 = pv_uniforms;
    weather = _e37.pv_weather;
    pv_main();
    return;
}

@fragment
fn main(@location(0) chamber: vec3<f32>) -> FragmentOutput {
    chamber_1 = chamber;
    main_1();
    let _e40 = pv_fragColor;
    return FragmentOutput(_e40);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:128,stride:12,columns:1,rows:3,kind:`float`},{name:`emission`,type:`vec3`,count:1,array:!1,offset:144,stride:12,columns:1,rows:3,kind:`float`},{name:`cone`,type:`vec4`,count:1,array:!1,offset:160,stride:16,columns:1,rows:4,kind:`float`},{name:`mountPoint`,type:`vec3`,count:1,array:!1,offset:176,stride:12,columns:1,rows:3,kind:`float`},{name:`beamAxis`,type:`vec3`,count:1,array:!1,offset:192,stride:12,columns:1,rows:3,kind:`float`},{name:`weather`,type:`vec2`,count:1,array:!1,offset:208,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:224,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};