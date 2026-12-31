var e={label:`catalogue`,vertex:`struct PeriluneUniforms {
    pv_earthLimb: vec4<f32>,
    pv_earthAxis: vec3<f32>,
    pv_scale: f32,
    pv_density: f32,
    pv_solDisk: vec4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct VertexOutput {
    @location(0) vColor: vec3<f32>,
    @location(1) vPower: f32,
    @location(2) pv_pointCoord: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> earthLimb: vec4<f32>;
var<private> earthAxis: vec3<f32>;
var<private> scale: f32;
var<private> density: f32;
var<private> solDisk: vec4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
var<private> gpuViewportSize: vec2<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vColor: vec3<f32>;
var<private> vPower: f32;
var<private> pv_pointCoord: vec2<f32>;
var<private> mag_1: f32;
var<private> temp_1: f32;
var<private> position_1: vec3<f32>;
var<private> pv_pointSize: f32;
var<private> gl_Position: vec4<f32>;
var<private> gl_VertexIndex_1: u32;

fn bendAir(r: f32, along: f32) -> f32 {
    var r_1: f32;
    var along_1: f32;
    var invH: f32 = 817.7099f;
    var closest: f32;
    var unit: f32 = 0.0098902f;
    var q: f32;
    var incoming: f32;

    r_1 = r;
    along_1 = along;
    let _e41 = r_1;
    let _e42 = r_1;
    let _e44 = along_1;
    let _e45 = along_1;
    closest = sqrt(max(0f, ((_e41 * _e42) - (_e44 * _e45))));
    let _e53 = along_1;
    q = (abs(_e53) * 20.2202f);
    let _e58 = along_1;
    if (_e58 >= 0f) {
        {
            let _e61 = unit;
            let _e63 = r_1;
            let _e68 = invH;
            let _e73 = q;
            let _e76 = q;
            let _e79 = q;
            let _e88 = along_1;
            let _e89 = along_1;
            let _e91 = r_1;
            let _e92 = r_1;
            return (((_e61 * exp((-(max(0f, (_e63 - 1f))) * _e68))) / (1f + (_e73 * (1.12838f + ((0.64f * _e76) / (1f + _e79)))))) * sqrt(max(0f, (1f - ((_e88 * _e89) / (_e91 * _e92))))));
        }
    }
    let _e99 = closest;
    if (_e99 > 1.015f) {
        return 0f;
    }
    let _e104 = q;
    let _e107 = q;
    let _e109 = q;
    incoming = tanh(min(10f, (_e104 * (1.12838f + ((0.086f * _e107) * _e109)))));
    let _e116 = unit;
    let _e118 = incoming;
    let _e122 = closest;
    let _e127 = invH;
    return ((_e116 * (1f + _e118)) * exp((-(max(0f, (_e122 - 1f))) * _e127)));
}

fn projectEarth(ray: vec3<f32>) -> vec3<f32> {
    var ray_1: vec3<f32>;

    ray_1 = ray;
    let _e34 = ray_1;
    let _e36 = earthAxis;
    let _e38 = ray_1;
    let _e39 = earthAxis;
    return normalize((_e34 + ((0.00336409f * _e36) * dot(_e38, _e39))));
}

fn limbAngle(ray_2: vec3<f32>) -> f32 {
    var ray_3: vec3<f32>;

    ray_3 = ray_2;
    let _e34 = earthLimb;
    let _e37 = ray_3;
    let _e38 = projectEarth(_e37);
    let _e39 = earthLimb;
    let _e42 = bendAir(length(_e34.xyz), dot(_e38, _e39.xyz));
    let _e43 = earthLimb;
    return (_e42 * _e43.w);
}

fn shiftRay(rd: vec3<f32>, radians_: f32) -> vec3<f32> {
    var rd_1: vec3<f32>;
    var radians_1: f32;
    var vertical: vec3<f32>;

    rd_1 = rd;
    radians_1 = radians_;
    let _e36 = earthLimb;
    let _e38 = rd_1;
    let _e39 = earthLimb;
    let _e41 = rd_1;
    vertical = (_e36.xyz - (_e38 * dot(_e39.xyz, _e41)));
    let _e46 = rd_1;
    let _e47 = vertical;
    let _e48 = radians_1;
    let _e49 = vertical;
    return normalize((_e46 + (_e47 * (_e48 / max(length(_e49), 0.001f)))));
}

fn limbExtinction(a: f32) -> vec3<f32> {
    var a_1: f32;

    a_1 = a;
    let _e43 = a_1;
    return exp((vec3<f32>(-1.72f, -3.98f, -9.4f) * (_e43 / 0.0197804f)));
}

fn pv_main() {
    var ray_4: vec3<f32>;
    var bend: f32 = 0f;
    var lo: f32 = 0f;
    var hi: f32 = 0.01981f;
    var j: i32 = 0i;
    var mid: f32;
    var clip: vec4<f32>;
    var brightness: f32;
    var blue: f32;
    var red: f32;

    let _e32 = position_1;
    ray_4 = normalize(_e32);
    let _e35 = ray_4;
    let _e36 = solDisk;
    let _e41 = ray_4;
    let _e42 = solDisk;
    let _e46 = solDisk;
    if ((dot(_e35, _e36.xyz) > 0f) && (length(cross(_e41, _e42.xyz)) < _e46.w)) {
        {
            gl_Position = vec4<f32>(2f, 2f, 1f, 1f);
            pv_pointSize = 1f;
            vPower = 0f;
            vColor = vec3(0f);
            return;
        }
    }
    let _e62 = earthLimb;
    let _e66 = ray_4;
    let _e67 = limbAngle(_e66);
    if ((_e62.w > 0.001f) && (_e67 > 0.0000004f)) {
        {
            loop {
                let _e77 = j;
                if !((_e77 < 10i)) {
                    break;
                }
                {
                    let _e85 = lo;
                    let _e86 = hi;
                    mid = (0.5f * (_e85 + _e86));
                    let _e90 = ray_4;
                    let _e91 = mid;
                    let _e92 = shiftRay(_e90, _e91);
                    let _e93 = limbAngle(_e92);
                    let _e94 = mid;
                    if (_e93 > _e94) {
                        let _e96 = mid;
                        lo = _e96;
                    } else {
                        let _e97 = mid;
                        hi = _e97;
                    }
                }
                continuing {
                    let _e81 = j;
                    j = (_e81 + 1i);
                }
            }
            let _e99 = lo;
            let _e100 = hi;
            bend = (0.5f * (_e99 + _e100));
            let _e103 = ray_4;
            let _e104 = bend;
            let _e105 = shiftRay(_e103, _e104);
            ray_4 = _e105;
        }
    }
    let _e106 = projectionMatrix;
    let _e107 = viewMatrix;
    let _e109 = ray_4;
    clip = ((_e106 * _e107) * vec4<f32>(_e109.x, _e109.y, _e109.z, 0f));
    let _e117 = clip;
    let _e118 = _e117.xy;
    let _e119 = clip;
    let _e123 = clip;
    gl_Position = vec4<f32>(_e118.x, _e118.y, (_e119.w * 0.99f), _e123.w);
    let _e130 = mag_1;
    brightness = exp((-0.51f * (_e130 - 3f)));
    let _e137 = brightness;
    let _e143 = scale;
    pv_pointSize = clamp(((2.3f + (pow(_e137, 0.48f) * 3.2f)) * _e143), 1.8f, 18f);
    let _e151 = temp_1;
    blue = smoothstep(-0.3f, 0.55f, _e151);
    let _e156 = temp_1;
    red = smoothstep(0.4f, 1.8f, _e156);
    let _e167 = blue;
    let _e174 = red;
    vColor = mix(mix(vec3<f32>(0.64f, 0.77f, 1f), vec3<f32>(0.96f, 0.97f, 1f), vec3(_e167)), vec3<f32>(1f, 0.7f, 0.45f), vec3(_e174));
    let _e177 = vColor;
    let _e178 = bend;
    let _e179 = limbExtinction(_e178);
    vColor = (_e177 * _e179);
    let _e181 = density;
    let _e183 = brightness;
    let _e189 = mag_1;
    vPower = (_e181 * clamp(((0.24f + (_e183 * 0.84f)) - (0.067f * max(0f, (_e189 - 5f)))), 0.068f, 2.1f));
    return;
}

fn main_1() {
    var corners: array<vec2<f32>, 6> = array<vec2<f32>, 6>(vec2<f32>(-1f, -1f), vec2<f32>(1f, -1f), vec2<f32>(-1f, 1f), vec2<f32>(-1f, 1f), vec2<f32>(1f, -1f), vec2<f32>(1f, 1f));
    var corner: vec2<f32>;

    let _e33 = pv_uniforms;
    earthLimb = _e33.pv_earthLimb;
    let _e35 = pv_uniforms;
    earthAxis = _e35.pv_earthAxis;
    let _e37 = pv_uniforms;
    scale = _e37.pv_scale;
    let _e39 = pv_uniforms;
    density = _e39.pv_density;
    let _e41 = pv_uniforms;
    solDisk = _e41.pv_solDisk;
    let _e43 = pv_uniforms;
    projectionMatrix = _e43.pv_projectionMatrix;
    let _e45 = pv_uniforms;
    viewMatrix = _e45.pv_viewMatrix;
    let _e47 = pv_uniforms;
    gpuViewportSize = _e47.pv_gpuViewportSize;
    pv_pointSize = 1f;
    pv_main();
    let _e77 = gl_VertexIndex_1;
    let _e79 = corners[_e77];
    corner = _e79;
    let _e81 = gl_Position;
    let _e83 = gl_Position;
    let _e85 = corner;
    let _e86 = pv_pointSize;
    let _e88 = gl_Position;
    let _e91 = gpuViewportSize;
    let _e93 = (_e83.xy + (((_e85 * _e86) * _e88.w) / _e91));
    gl_Position.x = _e93.x;
    gl_Position.y = _e93.y;
    let _e98 = corner;
    let _e105 = corner;
    pv_pointCoord = vec2<f32>(((_e98.x * 0.5f) + 0.5f), (0.5f - (_e105.y * 0.5f)));
    let _e112 = gl_Position;
    let _e114 = gl_Position;
    gl_Position.z = ((_e112.z + _e114.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) mag: f32, @location(1) temp: f32, @location(2) position: vec3<f32>, @builtin(vertex_index) gl_VertexIndex: u32) -> VertexOutput {
    mag_1 = mag;
    temp_1 = temp;
    position_1 = position;
    gl_VertexIndex_1 = gl_VertexIndex;
    main_1();
    let _e56 = vColor;
    let _e58 = vPower;
    let _e60 = pv_pointCoord;
    let _e62 = gl_Position;
    return VertexOutput(_e56, _e58, _e60, _e62);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_earthLimb: vec4<f32>,
    pv_earthAxis: vec3<f32>,
    pv_scale: f32,
    pv_density: f32,
    pv_solDisk: vec4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_gpuViewportSize: vec2<f32>,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vColor_1: vec3<f32>;
var<private> vPower_1: f32;
var<private> pv_pointCoord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var d: vec2<f32>;
    var r: f32;
    var a: f32;

    let _e21 = pv_pointCoord_1;
    d = (_e21 - vec2(0.5f));
    let _e26 = d;
    let _e27 = d;
    r = dot(_e26, _e27);
    let _e30 = r;
    let _e36 = r;
    a = (exp((-(_e30) * 36f)) + (0.11f * exp((-(_e36) * 10f))));
    let _e44 = vColor_1;
    let _e45 = vPower_1;
    let _e47 = a;
    let _e48 = ((_e44 * _e45) * _e47);
    pv_fragColor = vec4<f32>(_e48.x, _e48.y, _e48.z, 1f);
    return;
}

fn main_1() {
    pv_main();
    return;
}

@fragment
fn main(@location(0) vColor: vec3<f32>, @location(1) vPower: f32, @location(2) pv_pointCoord: vec2<f32>) -> FragmentOutput {
    vColor_1 = vColor;
    vPower_1 = vPower;
    pv_pointCoord_1 = pv_pointCoord;
    main_1();
    let _e32 = pv_fragColor;
    return FragmentOutput(_e32);
}
`,attributes:[{name:`mag`,type:`float`,size:1,location:0,columns:1},{name:`temp`,type:`float`,size:1,location:1,columns:1},{name:`position`,type:`vec3`,size:3,location:2,columns:1}],uniforms:[{name:`earthLimb`,type:`vec4`,count:1,array:!1,offset:0,stride:16,columns:1,rows:4,kind:`float`},{name:`earthAxis`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`scale`,type:`float`,count:1,array:!1,offset:28,stride:4,columns:1,rows:1,kind:`float`},{name:`density`,type:`float`,count:1,array:!1,offset:32,stride:4,columns:1,rows:1,kind:`float`},{name:`solDisk`,type:`vec4`,count:1,array:!1,offset:48,stride:16,columns:1,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:128,stride:64,columns:4,rows:4,kind:`float`},{name:`gpuViewportSize`,type:`vec2`,count:1,array:!1,offset:192,stride:8,columns:1,rows:2,kind:`float`}],uniformByteLength:208,textures:[],points:!0};export{e as default};