var e={label:`tesseract-echo`,vertex:`struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_look: vec3<f32>,
    pv_side: vec3<f32>,
    pv_top: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_frame: vec2<f32>,
    pv_time: f32,
    pv_degrees: f32,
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
    let _e20 = uv_1;
    coord = _e20;
    let _e22 = position_1;
    let _e23 = _e22.xy;
    gl_Position = vec4<f32>(_e23.x, _e23.y, 1f, 1f);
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
    let _e28 = coord;
    let _e30 = gl_Position;
    return VertexOutput(_e28, _e30);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_look: vec3<f32>,
    pv_side: vec3<f32>,
    pv_top: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_frame: vec2<f32>,
    pv_time: f32,
    pv_degrees: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
    @builtin(frag_depth) gl_FragDepth: f32,
}

const PI: f32 = 3.1415927f;

var<private> eye: vec3<f32>;
var<private> look: vec3<f32>;
var<private> side: vec3<f32>;
var<private> top: vec3<f32>;
var<private> lens: vec2<f32>;
var<private> frame: vec2<f32>;
var<private> time: f32;
var<private> degrees_: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_blue_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_blue_sampler: sampler;
@group(0) @binding(3)
var pv_cloudMap_texture: texture_2d<f32>;
@group(0) @binding(4)
var pv_cloudMap_sampler: sampler;
@group(0) @binding(5)
var pv_sea_texture: texture_2d<f32>;
@group(0) @binding(6)
var pv_sea_sampler: sampler;
@group(0) @binding(7)
var pv_ice_texture: texture_2d<f32>;
@group(0) @binding(8)
var pv_ice_sampler: sampler;
@group(0) @binding(9)
var pv_rock_texture: texture_2d<f32>;
@group(0) @binding(10)
var pv_rock_sampler: sampler;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;
var<private> gl_FragDepth: f32;

fn surface(k: f32, uv: vec2<f32>, diffuse: f32, reflection: f32, edge: f32) -> vec3<f32> {
    var k_1: f32;
    var uv_1: vec2<f32>;
    var diffuse_1: f32;
    var reflection_1: f32;
    var edge_1: f32;
    var color: vec3<f32> = vec3(0f);
    var cloud: f32 = 0f;
    var day: vec3<f32>;
    var water: f32;
    var p: vec3<f32>;
    var p_1: vec3<f32>;
    var height: f32;
    var p_2: vec3<f32>;
    var erosion: f32;
    var sun: f32;
    var day_1: f32;

    k_1 = k;
    uv_1 = uv;
    diffuse_1 = diffuse;
    reflection_1 = reflection;
    edge_1 = edge;
    let _e53 = k_1;
    if (_e53 < 0.5f) {
        {
            let _e56 = uv_1;
            let _e57 = textureSample(pv_blue_texture, pv_blue_sampler, _e56);
            day = _e57.xyz;
            let _e60 = uv_1;
            let _e63 = time;
            let _e66 = uv_1;
            let _e69 = textureSample(pv_cloudMap_texture, pv_cloudMap_sampler, vec2<f32>((_e60.x + (0.00067f * _e63)), _e66.y));
            cloud = _e69.x;
            let _e73 = day;
            let _e75 = day;
            water = smoothstep(0.01f, 0.085f, (_e73.z - _e75.x));
            let _e80 = day;
            let _e90 = cloud;
            color = mix((_e80 * vec3<f32>(0.88f, 1f, 1.02f)), vec3<f32>(0.88f, 0.96f, 1f), vec3((_e90 * 0.87f)));
            let _e95 = color;
            let _e100 = water;
            let _e102 = reflection_1;
            color = (_e95 + (((vec3<f32>(1f, 0.88f, 0.69f) * _e100) * _e102) * 0.64f));
        }
    } else {
        let _e107 = k_1;
        if (_e107 < 1.5f) {
            {
                let _e110 = uv_1;
                let _e111 = textureSample(pv_sea_texture, pv_sea_sampler, _e110);
                p = _e111.xyz;
                let _e117 = p;
                let _e121 = p;
                cloud = smoothstep(0.24f, 0.89f, ((0.76f * _e117.x) + (0.26f * _e121.z)));
                let _e134 = cloud;
                color = mix(vec3<f32>(0.015f, 0.115f, 0.16f), vec3<f32>(0.64f, 0.79f, 0.78f), vec3(_e134));
                let _e137 = color;
                let _e142 = reflection_1;
                let _e147 = cloud;
                color = (_e137 + (((vec3<f32>(1f, 0.9f, 0.72f) * _e142) * 0.63f) * (1f - _e147)));
            }
        } else {
            let _e151 = k_1;
            if (_e151 < 2.5f) {
                {
                    let _e154 = uv_1;
                    let _e155 = textureSample(pv_ice_texture, pv_ice_sampler, _e154);
                    p_1 = _e155.xyz;
                    let _e160 = p_1;
                    let _e164 = p_1;
                    height = smoothstep(0.2f, 0.8f, ((_e160.y * 0.32f) + (_e164.x * 0.68f)));
                    let _e179 = height;
                    color = mix(vec3<f32>(0.173f, 0.337f, 0.446f), vec3<f32>(0.87f, 0.968f, 1f), vec3(_e179));
                    let _e182 = color;
                    let _e193 = reflection_1;
                    color = (_e182 + (vec3<f32>(0.27899998f, 0.2945f, 0.31f) * _e193));
                }
            } else {
                {
                    let _e196 = uv_1;
                    let _e197 = textureSample(pv_rock_texture, pv_rock_sampler, _e196);
                    p_2 = _e197.xyz;
                    let _e202 = p_2;
                    let _e206 = p_2;
                    erosion = smoothstep(0.09f, 0.85f, ((_e202.y * 0.54f) + (_e206.x * 0.46f)));
                    let _e221 = erosion;
                    color = mix(vec3<f32>(0.23f, 0.075f, 0.05f), vec3<f32>(0.97f, 0.62f, 0.35f), vec3(_e221));
                    let _e224 = color;
                    let _e229 = p_2;
                    color = mix(_e224, vec3<f32>(0.93f, 0.68f, 0.44f), vec3((_e229.z * 0.38f)));
                }
            }
        }
    }
    let _e238 = diffuse_1;
    sun = smoothstep(-0.1f, 0.24f, _e238);
    let _e243 = diffuse_1;
    let _e248 = sun;
    day_1 = ((0.96f * sqrt(max(0f, _e243))) + (0.24f * _e248));
    let _e252 = color;
    let _e254 = day_1;
    color = (_e252 * (0.08f + _e254));
    let _e257 = color;
    let _e262 = edge_1;
    let _e264 = sun;
    color = (_e257 + ((vec3<f32>(0.106f, 0.212f, 0.356f) * _e262) * _e264));
    let _e267 = color;
    return _e267;
}

fn pv_main() {
    var uv_2: vec2<f32>;
    var ray: vec3<f32>;
    var dist: f32;
    var radius: f32 = 0.556f;
    var drift: f32;
    var height_1: f32;
    var normal: vec3<f32>;
    var light: vec3<f32>;
    var diffuse_2: f32;
    var reflection_2: f32;
    var edge_2: f32;
    var uvMap: vec2<f32>;
    var axis: f32;
    var a: f32;
    var b: f32;
    var t: f32;
    var c: vec3<f32>;
    var local: vec3<f32>;
    var local_1: vec3<f32>;
    var local_2: vec3<f32>;
    var airA: vec3<f32>;
    var local_3: vec3<f32>;
    var local_4: vec3<f32>;
    var local_5: vec3<f32>;
    var airB: vec3<f32>;
    var air: vec3<f32>;
    var scatter: f32;
    var scale: f32;
    var opaque: f32;
    var rim: f32;
    var glow: f32;
    var alpha: f32;
    var z: f32;

    let _e39 = coord_1;
    let _e44 = lens;
    uv_2 = ((2f * (_e39 - vec2(0.5f))) * _e44);
    let _e47 = look;
    let _e48 = side;
    let _e49 = uv_2;
    let _e53 = top;
    let _e54 = uv_2;
    ray = normalize(((_e47 + (_e48 * _e49.x)) + (_e53 * _e54.y)));
    let _e60 = eye;
    let _e61 = ray;
    dist = -(dot(_e60, _e61));
    let _e67 = eye;
    let _e68 = ray;
    let _e71 = radius;
    drift = (length(cross(_e67, _e68)) / _e71);
    let _e74 = dist;
    let _e77 = drift;
    if ((_e74 <= 0f) || (_e77 > 1.61f)) {
        discard;
    }
    let _e83 = drift;
    let _e84 = drift;
    height_1 = sqrt(max(0f, (1f - (_e83 * _e84))));
    let _e90 = eye;
    let _e91 = dist;
    let _e92 = radius;
    let _e93 = height_1;
    let _e96 = ray;
    normal = normalize((_e90 + ((_e91 - (_e92 * _e93)) * _e96)));
    let _e103 = side;
    let _e106 = top;
    let _e110 = look;
    light = normalize((((-0.89f * _e103) + (0.58f * _e106)) + (0.14f * _e110)));
    let _e115 = normal;
    let _e116 = light;
    diffuse_2 = dot(_e115, _e116);
    let _e120 = ray;
    let _e121 = normal;
    let _e123 = light;
    reflection_2 = pow(max(0f, dot(reflect(_e120, _e121), _e123)), 37f);
    let _e130 = height_1;
    edge_2 = pow((1f - _e130), 3f);
    let _e135 = normal;
    let _e137 = normal;
    let _e146 = time;
    let _e150 = normal;
    uvMap = vec2<f32>((((atan2(_e135.z, _e137.x) / 6.2831855f) + 0.89f) + (_e146 * 0.0048f)), ((asin(clamp(_e150.y, -1f, 1f)) / PI) + 0.5f));
    let _e162 = degrees_;
    axis = (_e162 / 90f);
    let _e166 = axis;
    let _e167 = floor(_e166);
    a = (_e167 - (floor((_e167 / 4f)) * 4f));
    let _e174 = a;
    let _e176 = (_e174 + 1f);
    b = (_e176 - (floor((_e176 / 4f)) * 4f));
    let _e185 = axis;
    t = smoothstep(0.31f, 0.69f, fract(_e185));
    let _e189 = a;
    let _e190 = uvMap;
    let _e191 = diffuse_2;
    let _e192 = reflection_2;
    let _e193 = edge_2;
    let _e194 = surface(_e189, _e190, _e191, _e192, _e193);
    let _e195 = b;
    let _e196 = uvMap;
    let _e197 = diffuse_2;
    let _e198 = reflection_2;
    let _e199 = edge_2;
    let _e200 = surface(_e195, _e196, _e197, _e198, _e199);
    let _e201 = t;
    c = mix(_e194, _e200, vec3(_e201));
    let _e205 = a;
    if (_e205 < 0.5f) {
        local_2 = vec3<f32>(0.118f, 0.49f, 1f);
    } else {
        let _e212 = a;
        if (_e212 < 1.5f) {
            local_1 = vec3<f32>(0.26f, 0.65f, 0.78f);
        } else {
            let _e219 = a;
            if (_e219 < 2.5f) {
                local = vec3<f32>(0.65f, 0.85f, 1f);
            } else {
                local = vec3<f32>(1f, 0.46f, 0.21f);
            }
            let _e231 = local;
            local_1 = _e231;
        }
        let _e233 = local_1;
        local_2 = _e233;
    }
    let _e235 = local_2;
    airA = _e235;
    let _e237 = b;
    if (_e237 < 0.5f) {
        local_5 = vec3<f32>(0.118f, 0.49f, 1f);
    } else {
        let _e244 = b;
        if (_e244 < 1.5f) {
            local_4 = vec3<f32>(0.26f, 0.65f, 0.78f);
        } else {
            let _e251 = b;
            if (_e251 < 2.5f) {
                local_3 = vec3<f32>(0.65f, 0.85f, 1f);
            } else {
                local_3 = vec3<f32>(1f, 0.46f, 0.21f);
            }
            let _e263 = local_3;
            local_4 = _e263;
        }
        let _e265 = local_4;
        local_5 = _e265;
    }
    let _e267 = local_5;
    airB = _e267;
    let _e269 = airA;
    let _e270 = airB;
    let _e271 = t;
    air = mix(_e269, _e270, vec3(_e271));
    let _e280 = diffuse_2;
    scatter = (0.06f + (0.82f * smoothstep(-0.62f, 0.92f, _e280)));
    let _e286 = dist;
    let _e287 = lens;
    let _e292 = radius;
    let _e293 = frame;
    scale = max(0.00001f, (((_e286 * _e287.y) * 2f) / (_e292 * _e293.y)));
    let _e301 = scale;
    let _e304 = scale;
    let _e306 = drift;
    opaque = (1f - smoothstep((1f - _e301), (1f + _e304), _e306));
    let _e311 = drift;
    rim = exp((-(max(0f, (_e311 - 1f))) * 24f));
    let _e321 = drift;
    glow = exp((-(max(0f, (_e321 - 1f))) * 6f));
    let _e330 = opaque;
    let _e331 = rim;
    let _e334 = glow;
    let _e338 = scatter;
    alpha = max(_e330, (((_e331 * 0.56f) + (_e334 * 0.23f)) * _e338));
    let _e342 = c;
    let _e343 = air;
    let _e344 = scatter;
    let _e347 = edge_2;
    let _e351 = height_1;
    c = (_e342 + ((_e343 * _e344) * ((0.7f * _e347) + (0.41f * pow((1f - _e351), 1.2f)))));
    let _e359 = air;
    let _e362 = rim;
    let _e366 = c;
    let _e367 = opaque;
    c = mix((_e359 * (0.57f + (0.56f * _e362))), _e366, vec3(_e367));
    let _e370 = c;
    let _e371 = alpha;
    pv_fragColor = vec4<f32>(_e370.x, _e370.y, _e370.z, _e371);
    let _e377 = dist;
    let _e378 = radius;
    let _e379 = height_1;
    let _e382 = look;
    let _e383 = ray;
    z = max(0.04f, ((_e377 - (_e378 * _e379)) * dot(_e382, _e383)));
    let _e393 = z;
    gl_FragDepth = ((114f - (4.56f / _e393)) / 113.96f);
    return;
}

fn main_1() {
    let _e39 = pv_uniforms;
    eye = _e39.pv_eye;
    let _e41 = pv_uniforms;
    look = _e41.pv_look;
    let _e43 = pv_uniforms;
    side = _e43.pv_side;
    let _e45 = pv_uniforms;
    top = _e45.pv_top;
    let _e47 = pv_uniforms;
    lens = _e47.pv_lens;
    let _e49 = pv_uniforms;
    frame = _e49.pv_frame;
    let _e51 = pv_uniforms;
    time = _e51.pv_time;
    let _e53 = pv_uniforms;
    degrees_ = _e53.pv_degrees;
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>) -> FragmentOutput {
    coord_1 = coord;
    main_1();
    let _e62 = pv_fragColor;
    let _e64 = gl_FragDepth;
    return FragmentOutput(_e62, _e64);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`eye`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`look`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`side`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`top`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:64,stride:8,columns:1,rows:2,kind:`float`},{name:`frame`,type:`vec2`,count:1,array:!1,offset:72,stride:8,columns:1,rows:2,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`degrees`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:96,textures:[{name:`blue`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`cloudMap`,type:`sampler2D`,textureBinding:3,samplerBinding:4,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`sea`,type:`sampler2D`,textureBinding:5,samplerBinding:6,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`ice`,type:`sampler2D`,textureBinding:7,samplerBinding:8,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0},{name:`rock`,type:`sampler2D`,textureBinding:9,samplerBinding:10,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};