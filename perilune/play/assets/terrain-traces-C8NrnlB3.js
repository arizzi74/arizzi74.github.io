var e={label:`terrain-traces`,vertex:`struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_sea: u32,
    pv_methane: u32,
    pv_clock: f32,
}

struct VertexOutput {
    @location(0) imprint: vec4<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> modelViewMatrix: mat4x4<f32>;
var<private> projectionMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> imprint: vec4<f32>;
var<private> marks_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    let _e16 = marks_1;
    imprint = _e16;
    let _e18 = projectionMatrix;
    let _e19 = modelViewMatrix;
    let _e21 = position_1;
    gl_Position = ((_e18 * _e19) * vec4<f32>(_e21.x, _e21.y, _e21.z, 1f));
    return;
}

fn main_1() {
    let _e17 = pv_uniforms;
    modelViewMatrix = _e17.pv_modelViewMatrix;
    let _e19 = pv_uniforms;
    projectionMatrix = _e19.pv_projectionMatrix;
    pv_main();
    let _e22 = gl_Position;
    let _e24 = gl_Position;
    gl_Position.z = ((_e22.z + _e24.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) marks: vec4<f32>, @location(1) position: vec3<f32>) -> VertexOutput {
    marks_1 = marks;
    position_1 = position;
    main_1();
    let _e26 = imprint;
    let _e28 = gl_Position;
    return VertexOutput(_e26, _e28);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_modelViewMatrix: mat4x4<f32>,
    pv_projectionMatrix: mat4x4<f32>,
    pv_sea: u32,
    pv_methane: u32,
    pv_clock: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> sea: bool;
var<private> methane: bool;
var<private> clock: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> imprint_1: vec4<f32>;
var<private> pv_fragColor: vec4<f32>;

fn hash(p: vec2<f32>) -> f32 {
    var p_1: vec2<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e18 = p_1;
    q = fract((_e18.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e27 = q;
    let _e28 = q;
    let _e29 = q;
    q = (_e27 + vec3(dot(_e28, (_e29.yzx + vec3(33.33f)))));
    let _e37 = q;
    let _e39 = q;
    let _e42 = q;
    return fract(((_e37.x + _e39.y) * _e42.z));
}

fn noise(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var i: vec2<f32>;
    var u: vec2<f32>;

    p_3 = p_2;
    let _e18 = p_3;
    i = floor(_e18);
    let _e21 = p_3;
    u = fract(_e21);
    let _e24 = u;
    let _e25 = u;
    let _e29 = u;
    u = ((_e24 * _e25) * (vec2(3f) - (2f * _e29)));
    let _e34 = i;
    let _e35 = hash(_e34);
    let _e36 = i;
    let _e41 = hash((_e36 + vec2<f32>(1f, 0f)));
    let _e42 = u;
    let _e45 = i;
    let _e50 = hash((_e45 + vec2<f32>(0f, 1f)));
    let _e51 = i;
    let _e55 = hash((_e51 + vec2(1f)));
    let _e56 = u;
    let _e59 = u;
    return mix(mix(_e35, _e41, _e42.x), mix(_e50, _e55, _e56.x), _e59.y);
}

fn pv_main() {
    var x: f32;
    var z: f32;
    var edge: f32;
    var alpha: f32;
    var p_4: vec2<f32>;
    var curls: f32;
    var foam: f32;
    var peak: f32;
    var foamEdge: f32;
    var local: vec3<f32>;
    var grit: f32;
    var arch: f32;
    var sole: vec2<f32>;
    var shape: f32;
    var bar: f32;
    var dust: f32;
    var rim: f32;
    var tread: f32;
    var wear: f32;
    var groove: f32;
    var grit_1: f32;

    let _e16 = imprint_1;
    x = _e16.x;
    let _e19 = imprint_1;
    z = _e19.y;
    let _e25 = x;
    edge = (1f - smoothstep(0.72f, 1f, abs(_e25)));
    let _e30 = imprint_1;
    alpha = _e30.z;
    let _e33 = sea;
    if _e33 {
        {
            let _e35 = x;
            let _e38 = z;
            let _e40 = clock;
            p_4 = vec2<f32>((2.4f * _e35), ((1.9f * _e38) - (_e40 * 0.84f)));
            let _e46 = p_4;
            let _e48 = p_4;
            let _e51 = noise((_e48 * 0.49f));
            let _e54 = noise((_e46 + vec2<f32>(0f, _e51)));
            curls = _e54;
            let _e57 = curls;
            let _e60 = p_4;
            let _e63 = noise((_e60 * 5.7f));
            let _e67 = p_4;
            let _e70 = noise((_e67 * 18f));
            foam = (((0.49f * _e57) + (0.29f * _e63)) + (0.22f * _e70));
            let _e76 = foam;
            peak = smoothstep(0.22f, 0.72f, _e76);
            let _e82 = x;
            let _e85 = clock;
            let _e89 = curls;
            foamEdge = (0.45f + (0.55f * sin((((6.7f * _e82) - (1.6f * _e85)) + (13f * _e89)))));
            let _e96 = alpha;
            let _e97 = edge;
            let _e98 = peak;
            let _e102 = foamEdge;
            alpha = (_e96 * ((_e97 * _e98) * (0.36f + (0.84f * _e102))));
            let _e107 = methane;
            if _e107 {
                local = vec3<f32>(0.94f, 0.71f, 0.42f);
            } else {
                local = vec3<f32>(0.895f, 0.97f, 1f);
            }
            let _e117 = local;
            let _e118 = alpha;
            pv_fragColor = vec4<f32>(_e117.x, _e117.y, _e117.z, _e118);
            return;
        }
    } else {
        let _e123 = imprint_1;
        if (_e123.w > 0.5f) {
            {
                let _e128 = x;
                let _e131 = z;
                let _e134 = noise(vec2<f32>((12f * _e128), (28f * _e131)));
                grit = (_e134 - 0.5f);
                let _e141 = z;
                arch = (1f - smoothstep(0f, 0.32f, abs((_e141 + 0.18f))));
                let _e148 = x;
                let _e150 = z;
                let _e156 = z;
                let _e160 = arch;
                sole = (abs(vec2<f32>(_e148, (2f * _e150))) - vec2<f32>(((0.445f + (0.05f * _e156)) - (0.105f * _e160)), 1.37f));
                let _e167 = sole;
                let _e172 = sole;
                let _e174 = sole;
                let _e185 = z;
                let _e190 = grit;
                shape = ((((length(max(_e167, vec2(0f))) + min(max(_e172.x, _e174.y), 0f)) - 0.31f) - (0.064f * smoothstep(0.5f, 0.8f, _e185))) + (0.071f * _e190));
                let _e196 = z;
                let _e200 = grit;
                bar = smoothstep(0.096f, 0.23f, abs((fract(((_e196 * 4.54f) + (0.022f * _e200))) - 0.5f)));
                let _e209 = bar;
                let _e213 = z;
                let _e214 = fwidth(_e213);
                bar = mix(_e209, 0.59f, smoothstep(0.51f, 1.32f, (_e214 * 4.54f)));
                let _e223 = shape;
                dust = (1f - smoothstep(-0.05f, 0.08f, _e223));
                let _e230 = shape;
                rim = (1f - smoothstep(0f, 0.17f, abs(_e230)));
                let _e236 = clock;
                let _e237 = imprint_1;
                let _e245 = bar;
                let _e249 = rim;
                let _e253 = grit;
                let _e257 = dust;
                let _e258 = rim;
                alpha = ((exp(-(max(0f, (_e236 - _e237.z)))) * (((0.27f + (0.33f * _e245)) + (0.165f * _e249)) + (0.17f * _e253))) * max(_e257, (_e258 * 0.67f)));
                let _e271 = rim;
                let _e275 = mix(vec3<f32>(0.041f, 0.032f, 0.025f), vec3<f32>(0.74f, 0.67f, 0.59f), vec3((_e271 * 0.71f)));
                let _e276 = alpha;
                pv_fragColor = vec4<f32>(_e275.x, _e275.y, _e275.z, _e276);
                return;
            }
        } else {
            {
                let _e281 = z;
                let _e284 = x;
                tread = ((_e281 / 0.117f) + (abs(_e284) * 0.39f));
                let _e292 = tread;
                let _e301 = tread;
                let _e302 = fwidth(_e301);
                wear = ((0.5f + (0.5f * cos((_e292 * 6.283f)))) * (1f - smoothstep(0.36f, 1f, _e302)));
                let _e310 = x;
                groove = (1f - smoothstep(0.65f, 0.94f, abs(_e310)));
                let _e316 = x;
                let _e319 = z;
                let _e322 = noise(vec2<f32>((7f * _e316), (23f * _e319)));
                grit_1 = _e322;
                let _e326 = clock;
                let _e327 = imprint_1;
                let _e334 = edge;
                let _e338 = wear;
                let _e342 = grit_1;
                let _e346 = groove;
                alpha = (((0.67f * exp(-(max(0f, (_e326 - _e327.z))))) * _e334) * (((0.16f + (0.42f * _e338)) + (0.21f * _e342)) + (0.18f * _e346)));
                let _e353 = alpha;
                pv_fragColor = vec4<f32>(0.039f, 0.032f, 0.029f, _e353);
                return;
            }
        }
    }
}

fn main_1() {
    let _e16 = pv_uniforms;
    sea = (_e16.pv_sea != 0u);
    let _e20 = pv_uniforms;
    methane = (_e20.pv_methane != 0u);
    let _e24 = pv_uniforms;
    clock = _e24.pv_clock;
    pv_main();
    return;
}

@fragment
fn main(@location(0) imprint: vec4<f32>) -> FragmentOutput {
    imprint_1 = imprint;
    main_1();
    let _e24 = pv_fragColor;
    return FragmentOutput(_e24);
}
`,attributes:[{name:`marks`,type:`vec4`,size:4,location:0,columns:1},{name:`position`,type:`vec3`,size:3,location:1,columns:1}],uniforms:[{name:`modelViewMatrix`,type:`mat4`,count:1,array:!1,offset:0,stride:64,columns:4,rows:4,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:64,stride:64,columns:4,rows:4,kind:`float`},{name:`sea`,type:`bool`,count:1,array:!1,offset:128,stride:4,columns:1,rows:1,kind:`bool`},{name:`methane`,type:`bool`,count:1,array:!1,offset:132,stride:4,columns:1,rows:1,kind:`bool`},{name:`clock`,type:`float`,count:1,array:!1,offset:136,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:144,textures:[],points:!1};export{e as default};