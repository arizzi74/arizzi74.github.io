var e={label:`tesseract-spark`,vertex:`struct PeriluneUniforms {
    pv_time: f32,
    pv_gentle: f32,
    pv_points4_: array<vec4<f32>, 16>,
    pv_eye: vec3<f32>,
    pv_frame: vec2<f32>,
    pv_lens: vec2<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) streak: vec2<f32>,
    @location(1) tint: vec3<f32>,
    @location(2) node: f32,
    @location(3) density: f32,
    @location(4) halo: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> time: f32;
var<private> gentle: f32;
var<private> points4_: array<vec3<f32>, 16>;
var<private> eye: vec3<f32>;
var<private> frame: vec2<f32>;
var<private> lens: vec2<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> streak: vec2<f32>;
var<private> tint: vec3<f32>;
var<private> node: f32;
var<private> density: f32;
var<private> halo: f32;
var<private> datum_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var id: f32;
    var p: vec3<f32>;
    var local: vec3<f32>;
    var view: vec4<f32>;
    var depth: f32;
    var perpx: f32;
    var shard: f32;
    var size: f32;
    var coc: f32;
    var offset: vec2<f32>;
    var v: vec2<f32>;
    var travel: f32;

    let _e33 = datum_1;
    node = step(0.5f, _e33.w);
    let _e36 = datum_1;
    id = abs(_e36.w);
    let _e40 = position_1;
    streak = _e40.xy;
    let _e43 = node;
    if (_e43 > 0.5f) {
        {
            let _e46 = id;
            let _e51 = points4_[i32((_e46 - 1f))];
            p = _e51;
            let _e52 = p;
            let _e54 = eye;
            let _e55 = p;
            p = (_e52 + (0.087f * normalize((_e54 - _e55))));
            let _e60 = id;
            if (_e60 > 8f) {
                local = vec3<f32>(1f, 0.57f, 0.21f);
            } else {
                local = vec3<f32>(0.35f, 0.76f, 1f);
            }
            let _e72 = local;
            tint = _e72;
        }
    } else {
        {
            let _e73 = datum_1;
            p = _e73.xyz;
            let _e75 = p;
            let _e76 = time;
            let _e79 = id;
            let _e84 = time;
            let _e87 = id;
            let _e92 = time;
            let _e95 = id;
            p = (_e75 + (vec3<f32>(cos(((_e76 * 0.24f) + (_e79 * 233f))), sin(((_e84 * 0.17f) + (_e87 * 235f))), cos(((_e92 * 0.28f) + (_e95 * 76f)))) * 0.17f));
            let _e114 = id;
            tint = mix(vec3<f32>(1f, 0.71f, 0.42f), vec3<f32>(0.41f, 0.72f, 1f), vec3(smoothstep(0.72f, 0.79f, fract((_e114 * 86.91f)))));
        }
    }
    let _e121 = viewMatrix;
    let _e122 = p;
    view = (_e121 * vec4<f32>(_e122.x, _e122.y, _e122.z, 1f));
    let _e131 = view;
    depth = max(0.02f, -(_e131.z));
    let _e137 = lens;
    let _e140 = depth;
    let _e142 = frame;
    perpx = (((2f * _e137.y) * _e140) / _e142.y);
    let _e148 = id;
    shard = (0.002f + (0.012f * pow(_e148, 6f)));
    let _e155 = node;
    if (_e155 > 0.5f) {
        {
            let _e160 = id;
            let _e163 = time;
            size = (0.74f + (0.135f * sin(((_e160 * 74f) + (_e163 * 0.96f)))));
            halo = 1f;
            density = 1f;
        }
    } else {
        {
            let _e175 = depth;
            let _e176 = eye;
            coc = smoothstep(0.72f, 2f, abs(log(max(0.01f, (_e175 / length(_e176))))));
            let _e184 = coc;
            halo = _e184;
            let _e186 = perpx;
            let _e188 = shard;
            let _e190 = coc;
            size = max((1.9f * _e186), (_e188 * (1f + (_e190 * 9f))));
            let _e199 = id;
            let _e202 = time;
            let _e214 = coc;
            density = ((0.28f + (0.46f * pow(max(0f, cos(((_e199 * 158f) - (_e202 * 0.6f)))), 4f))) * (1f - (0.75f * _e214)));
            let _e218 = density;
            let _e221 = depth;
            let _e226 = depth;
            density = (_e218 * (smoothstep(0.2f, 1.3f, _e221) * (1f - smoothstep(15f, 41f, _e226))));
            let _e231 = density;
            let _e233 = shard;
            let _e237 = perpx;
            density = (_e231 * min(1f, ((_e233 * 2.7f) / max(0.0001f, _e237))));
        }
    }
    let _e242 = position_1;
    let _e244 = size;
    offset = (_e242.xy * _e244);
    let _e247 = node;
    if (_e247 < 0.5f) {
        {
            let _e250 = view;
            let _e253 = view;
            v = (_e250.xy / vec2(max(0.001f, length(_e253.xy))));
            let _e261 = gentle;
            let _e267 = time;
            travel = ((1f - _e261) * (1f - smoothstep(-0.2f, 4.1f, _e267)));
            let _e272 = offset;
            let _e273 = v;
            let _e274 = position_1;
            let _e276 = v;
            let _e279 = travel;
            let _e281 = view;
            offset = (_e272 + (((_e273 * dot(_e274.xy, _e276)) * _e279) * min((length(_e281.xy) * 0.13f), 0.124f)));
        }
    }
    let _e290 = view;
    let _e292 = view;
    let _e294 = offset;
    let _e295 = (_e292.xy + _e294);
    view.x = _e295.x;
    view.y = _e295.y;
    let _e301 = projectionMatrix;
    let _e302 = view;
    gl_Position = (_e301 * _e302);
    return;
}

fn main_1() {
    let _e33 = pv_uniforms;
    time = _e33.pv_time;
    let _e35 = pv_uniforms;
    gentle = _e35.pv_gentle;
    let _e42 = pv_uniforms.pv_points4_[0];
    points4_[0i] = _e42.xyz;
    let _e49 = pv_uniforms.pv_points4_[1];
    points4_[1i] = _e49.xyz;
    let _e56 = pv_uniforms.pv_points4_[2];
    points4_[2i] = _e56.xyz;
    let _e63 = pv_uniforms.pv_points4_[3];
    points4_[3i] = _e63.xyz;
    let _e70 = pv_uniforms.pv_points4_[4];
    points4_[4i] = _e70.xyz;
    let _e77 = pv_uniforms.pv_points4_[5];
    points4_[5i] = _e77.xyz;
    let _e84 = pv_uniforms.pv_points4_[6];
    points4_[6i] = _e84.xyz;
    let _e91 = pv_uniforms.pv_points4_[7];
    points4_[7i] = _e91.xyz;
    let _e98 = pv_uniforms.pv_points4_[8];
    points4_[8i] = _e98.xyz;
    let _e105 = pv_uniforms.pv_points4_[9];
    points4_[9i] = _e105.xyz;
    let _e112 = pv_uniforms.pv_points4_[10];
    points4_[10i] = _e112.xyz;
    let _e119 = pv_uniforms.pv_points4_[11];
    points4_[11i] = _e119.xyz;
    let _e126 = pv_uniforms.pv_points4_[12];
    points4_[12i] = _e126.xyz;
    let _e133 = pv_uniforms.pv_points4_[13];
    points4_[13i] = _e133.xyz;
    let _e140 = pv_uniforms.pv_points4_[14];
    points4_[14i] = _e140.xyz;
    let _e147 = pv_uniforms.pv_points4_[15];
    points4_[15i] = _e147.xyz;
    let _e149 = pv_uniforms;
    eye = _e149.pv_eye;
    let _e151 = pv_uniforms;
    frame = _e151.pv_frame;
    let _e153 = pv_uniforms;
    lens = _e153.pv_lens;
    let _e155 = pv_uniforms;
    projectionMatrix = _e155.pv_projectionMatrix;
    let _e157 = pv_uniforms;
    viewMatrix = _e157.pv_viewMatrix;
    pv_main();
    let _e160 = gl_Position;
    let _e162 = gl_Position;
    gl_Position.z = ((_e160.z + _e162.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) datum: vec4<f32>, @location(1) position: vec3<f32>) -> VertexOutput {
    datum_1 = datum;
    position_1 = position;
    main_1();
    let _e52 = streak;
    let _e54 = tint;
    let _e56 = node;
    let _e58 = density;
    let _e60 = halo;
    let _e62 = gl_Position;
    return VertexOutput(_e52, _e54, _e56, _e58, _e60, _e62);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_time: f32,
    pv_gentle: f32,
    pv_points4_: array<vec4<f32>, 16>,
    pv_eye: vec3<f32>,
    pv_frame: vec2<f32>,
    pv_lens: vec2<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> streak_1: vec2<f32>;
var<private> tint_1: vec3<f32>;
var<private> node_1: f32;
var<private> density_1: f32;
var<private> halo_1: f32;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var r: f32;
    var light: f32;
    var x: f32;
    var y: f32;
    var glare: f32;
    var flare: f32;
    var depth: f32;

    let _e23 = streak_1;
    r = length(_e23);
    let _e26 = r;
    if (_e26 > 1f) {
        discard;
    }
    let _e30 = node_1;
    if (_e30 > 0.5f) {
        {
            let _e33 = streak_1;
            x = abs(_e33.x);
            let _e37 = streak_1;
            y = abs(_e37.y);
            let _e43 = r;
            let _e51 = r;
            glare = ((exp((-19f * _e43)) * 1.23f) + (0.082f * exp((-3.9f * _e51))));
            let _e58 = y;
            let _e62 = x;
            let _e69 = x;
            let _e73 = y;
            flare = ((0.51f * exp(((-(_e58) * 196f) - (_e62 * 5.7f)))) + (0.21f * exp(((-(_e69) * 173f) - (_e73 * 10.4f)))));
            let _e81 = glare;
            let _e82 = flare;
            let _e85 = r;
            light = ((_e81 + _e82) * (1f - _e85));
        }
    } else {
        {
            let _e90 = halo_1;
            depth = mix(13f, 2.8f, _e90);
            let _e95 = r;
            let _e97 = r;
            let _e99 = depth;
            let _e107 = r;
            light = ((0.15f + (1.66f * exp(((-(_e95) * _e97) * _e99)))) * (1f - smoothstep(0.68f, 0.97f, _e107)));
        }
    }
    let _e111 = tint_1;
    let _e113 = light;
    let _e117 = light;
    let _e119 = density_1;
    let _e120 = (((_e111 + vec3((0.18f * _e113))) * _e117) * _e119);
    pv_fragColor = vec4<f32>(_e120.x, _e120.y, _e120.z, 1f);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) streak: vec2<f32>, @location(1) tint: vec3<f32>, @location(2) node: f32, @location(3) density: f32, @location(4) halo: f32) -> FragmentOutput {
    streak_1 = streak;
    tint_1 = tint;
    node_1 = node;
    density_1 = density;
    halo_1 = halo;
    main_1();
    let _e40 = pv_fragColor;
    return FragmentOutput(_e40);
}
`,attributes:[{name:`datum`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`time`,type:`float`,count:1,array:!1,offset:0,stride:4,columns:1,rows:1,kind:`float`},{name:`gentle`,type:`float`,count:1,array:!1,offset:4,stride:4,columns:1,rows:1,kind:`float`},{name:`points4`,type:`vec3`,count:16,array:!0,offset:16,stride:16,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:272,stride:12,columns:1,rows:3,kind:`float`},{name:`frame`,type:`vec2`,count:1,array:!1,offset:288,stride:8,columns:1,rows:2,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:296,stride:8,columns:1,rows:2,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:304,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:368,stride:64,columns:4,rows:4,kind:`float`}],uniformByteLength:432,textures:[],points:!1};export{e as default};