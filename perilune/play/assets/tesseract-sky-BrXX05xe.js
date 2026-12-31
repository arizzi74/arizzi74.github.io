var e={label:`tesseract-sky`,vertex:`struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_side: vec3<f32>,
    pv_top: vec3<f32>,
    pv_look: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_time: f32,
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
    let _e16 = uv_1;
    coord = _e16;
    let _e18 = position_1;
    let _e19 = _e18.xy;
    gl_Position = vec4<f32>(_e19.x, _e19.y, 1f, 1f);
    return;
}

fn main_1() {
    pv_main();
    let _e18 = gl_Position;
    let _e20 = gl_Position;
    gl_Position.z = ((_e18.z + _e20.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e24 = coord;
    let _e26 = gl_Position;
    return VertexOutput(_e24, _e26);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_eye: vec3<f32>,
    pv_side: vec3<f32>,
    pv_top: vec3<f32>,
    pv_look: vec3<f32>,
    pv_lens: vec2<f32>,
    pv_time: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> side: vec3<f32>;
var<private> top: vec3<f32>;
var<private> look: vec3<f32>;
var<private> lens: vec2<f32>;
var<private> time: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_noiseTable_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_noiseTable_sampler: sampler;
var<private> coord_1: vec2<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var uv: vec2<f32>;
    var ray: vec3<f32>;
    var warm: vec3<f32> = vec3<f32>(0.7207408f, 0.47298616f, -0.5067709f);
    var cool: vec3<f32> = vec3<f32>(-0.84299797f, 0.13046397f, -0.5218559f);
    var q: vec2<f32>;
    var mist: f32;
    var through: f32;
    var gas: vec3<f32>;
    var fan: f32;
    var axis: vec3<f32>;
    var axial: f32;
    var local: vec3<f32>;
    var local_1: vec3<f32>;
    var aperture: f32;
    var halo: vec3<f32>;
    var col: vec3<f32>;

    let _e23 = coord_1;
    let _e29 = lens;
    uv = (((_e23 - vec2(0.5f)) * 2f) * _e29);
    let _e32 = look;
    let _e33 = side;
    let _e34 = uv;
    let _e38 = top;
    let _e39 = uv;
    ray = normalize(((_e32 + (_e33 * _e34.x)) + (_e38 * _e39.y)));
    let _e68 = ray;
    let _e71 = ray;
    let _e77 = eye;
    q = ((_e68.xy + vec2((0.31f * _e71.z))) + (0.00027f * _e77.xy));
    let _e82 = q;
    let _e85 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, (_e82 * 0.03f));
    let _e88 = q;
    let _e91 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, (_e88 * 0.075f));
    let _e96 = q;
    let _e99 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, (_e96 * 0.19f));
    let _e104 = q;
    let _e107 = textureSample(pv_noiseTable_texture, pv_noiseTable_sampler, (_e104 * 0.39f));
    mist = (((_e85.x + (0.59f * _e91.x)) + (0.29f * _e99.y)) + (0.12f * _e107.x));
    let _e115 = ray;
    through = (1f - smoothstep(0.05f, 0.47f, length(_e115.xy)));
    let _e129 = through;
    gas = (vec3<f32>(0.014f, 0.028f, 0.051f) + (vec3<f32>(0.11f, 0.054f, 0.032f) * _e129));
    let _e133 = gas;
    let _e139 = ray;
    let _e140 = warm;
    gas = (_e133 + (vec3<f32>(0.11f, 0.055f, 0.028f) * pow(max(0f, dot(_e139, _e140)), 6f)));
    let _e147 = gas;
    let _e153 = ray;
    let _e154 = cool;
    gas = (_e147 + (vec3<f32>(0.026f, 0.06f, 0.098f) * pow(max(0f, dot(_e153, _e154)), 7f)));
    let _e163 = ray;
    fan = pow(max(0f, (1f - abs(dot(_e163, vec3<f32>(0.16f, 0.97f, 0.07f))))), 15f);
    let _e175 = gas;
    let _e180 = fan;
    gas = (_e175 + (vec3<f32>(0.103f, 0.082f, 0.062f) * _e180));
    let _e183 = ray;
    axis = abs(_e183);
    let _e186 = axis;
    let _e188 = axis;
    let _e191 = axis;
    axial = max(max(_e186.x, _e188.y), _e191.z);
    let _e195 = ray;
    let _e196 = axis;
    let _e198 = axial;
    if (_e196.x == _e198) {
        local_1 = vec3<f32>(1f, 0f, 0f);
    } else {
        let _e207 = axis;
        let _e209 = axial;
        if (_e207.y == _e209) {
            local = vec3<f32>(0f, 1f, 0f);
        } else {
            local = vec3<f32>(0f, 0f, 1f);
        }
        let _e226 = local;
        local_1 = _e226;
    }
    let _e228 = local_1;
    aperture = length(cross(_e195, _e228));
    let _e243 = ray;
    let _e247 = ray;
    halo = mix(vec3<f32>(0.165f, 0.348f, 0.66f), vec3<f32>(0.87f, 0.41f, 0.162f), vec3(smoothstep(-0.33f, 0.66f, (-(_e243.z) + (0.43f * _e247.x)))));
    let _e255 = gas;
    let _e258 = mist;
    col = (_e255 * (0.45f + (0.53f * _e258)));
    let _e263 = col;
    let _e264 = halo;
    let _e267 = aperture;
    col = (_e263 + ((_e264 * (0.051f / (0.046f + _e267))) * 0.3f));
    let _e274 = col;
    let _e275 = halo;
    let _e276 = aperture;
    col = (_e274 + ((_e275 * exp((-(_e276) * 91f))) * 0.84f));
    let _e285 = col;
    pv_fragColor = vec4<f32>(_e285.x, _e285.y, _e285.z, 1f);
    return;
}

fn main_1() {
    let _e23 = pv_uniforms;
    eye = _e23.pv_eye;
    let _e25 = pv_uniforms;
    side = _e25.pv_side;
    let _e27 = pv_uniforms;
    top = _e27.pv_top;
    let _e29 = pv_uniforms;
    look = _e29.pv_look;
    let _e31 = pv_uniforms;
    lens = _e31.pv_lens;
    let _e33 = pv_uniforms;
    time = _e33.pv_time;
    pv_main();
    return;
}

@fragment
fn main(@location(0) coord: vec2<f32>) -> FragmentOutput {
    coord_1 = coord;
    main_1();
    let _e36 = pv_fragColor;
    return FragmentOutput(_e36);
}
`,attributes:[{name:`position`,type:`vec3`,size:3,location:0,columns:1},{name:`uv`,type:`vec2`,size:2,location:1,columns:1}],uniforms:[{name:`eye`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`side`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`top`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`look`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`lens`,type:`vec2`,count:1,array:!1,offset:64,stride:8,columns:1,rows:2,kind:`float`},{name:`time`,type:`float`,count:1,array:!1,offset:72,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:80,textures:[{name:`noiseTable`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};