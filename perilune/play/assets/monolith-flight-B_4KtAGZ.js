var e={label:`monolith-flight`,vertex:`struct PeriluneUniforms {
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_light: vec3<f32>,
    pv_flatten: f32,
    pv_progress: f32,
    pv_novaAge: f32,
    pv_opacityScale: f32,
    pv_shadowPass: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_foregroundA: vec4<f32>,
    pv_activity: f32,
    pv_exposure: f32,
}

struct VertexOutput {
    @location(0) vLocal: vec3<f32>,
    @location(1) vFromEye: vec3<f32>,
    @location(2) @interpolate(flat) vSun: vec3<f32>,
    @location(3) vObserver: vec3<f32>,
    @location(4) @interpolate(flat) vNadir: vec3<f32>,
    @location(5) @interpolate(flat) vState: vec4<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> light: vec3<f32>;
var<private> flatten: f32;
var<private> progress: f32;
var<private> novaAge: f32;
var<private> opacityScale: f32;
var<private> shadowPass: f32;
var<private> projectionMatrix: mat4x4<f32>;
var<private> viewMatrix: mat4x4<f32>;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
var<private> vLocal: vec3<f32>;
var<private> vFromEye: vec3<f32>;
var<private> vSun: vec3<f32>;
var<private> vObserver: vec3<f32>;
var<private> vNadir: vec3<f32>;
var<private> vState: vec4<f32>;
var<private> source_1: vec4<f32>;
var<private> course_1: vec4<f32>;
var<private> life_1: vec4<f32>;
var<private> position_1: vec3<f32>;
var<private> gl_Position: vec4<f32>;

fn pv_main() {
    var birth: f32;
    var arrival: f32;
    var height: f32;
    var seed: f32;
    var t: f32;
    var colony: bool;
    var shock: f32;
    var flare: f32;
    var eject: bool;
    var squash: vec3<f32>;
    var n: vec3<f32>;
    var pathDir: vec3<f32>;
    var r: f32;
    var yaw: f32;
    var roll: f32;
    var local: f32;
    var growth: f32;
    var fade: f32;
    var start: vec3<f32> = vec3<f32>(-0.94293493f, 0.31497827f, -0.10799255f);
    var east: vec3<f32>;
    var north: vec3<f32>;
    var clock: f32;
    var parent: vec2<f32>;
    var local_1: f32;
    var split: f32;
    var xy: vec2<f32>;
    var turn: f32;
    var drop: f32;
    var spread: f32;
    var x: f32;
    var y: f32;
    var angle: f32;
    var distanceOut: f32;
    var center: vec3<f32>;
    var offset: vec3<f32>;
    var closest: vec3<f32>;
    var front: vec3<f32>;
    var east_1: vec3<f32>;
    var top: vec3<f32>;
    var side: vec3<f32>;
    var blade: vec3<f32>;
    var local_2: f32;
    var pitch: f32;
    var tip: vec3<f32>;
    var basis: mat3x3<f32>;
    var inverseBasis: mat3x3<f32>;
    var p: vec3<f32>;
    var delta: vec3<f32>;
    var shadowOpacity: f32 = 1f;
    var sun: vec3<f32>;
    var base: vec3<f32>;
    var d2_: f32;
    var hit: vec3<f32>;
    var visible: f32;
    var corner: vec3<f32>;
    var point: vec3<f32>;
    var world: vec3<f32>;
    var clip: vec4<f32>;
    var sunAltitude: f32;
    var horizon: f32;
    var lit: f32;

    let _e53 = life_1;
    birth = _e53.x;
    let _e56 = life_1;
    arrival = _e56.y;
    let _e59 = life_1;
    height = _e59.z;
    let _e62 = life_1;
    seed = _e62.w;
    let _e65 = progress;
    let _e66 = birth;
    let _e68 = arrival;
    let _e69 = birth;
    t = clamp(((_e65 - _e66) / (_e68 - _e69)), 0f, 1f);
    let _e76 = source_1;
    colony = (_e76.w < 0f);
    let _e81 = novaAge;
    let _e84 = seed;
    shock = (_e81 - (2.2f + (0.67f * _e84)));
    let _e91 = shock;
    let _e96 = shock;
    flare = (smoothstep(0f, 0.21f, _e91) * (1f - smoothstep(0.72f, 1.9f, _e96)));
    let _e101 = flare;
    eject = (_e101 > 0.001f);
    let _e105 = progress;
    let _e106 = birth;
    let _e108 = progress;
    let _e109 = arrival;
    let _e112 = eject;
    if (((_e105 < _e106) || (_e108 >= _e109)) && !(_e112)) {
        {
            gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
            return;
        }
    }
    let _e122 = flatten;
    squash = vec3<f32>(1f, _e122, 1f);
    let _e131 = birth;
    if (_e131 < 0.001f) {
        local = 1f;
    } else {
        let _e137 = t;
        local = smoothstep(0f, 0.074f, _e137);
    }
    let _e140 = local;
    growth = _e140;
    let _e145 = t;
    fade = (1f - smoothstep(0.74f, 1f, _e145));
    let _e149 = colony;
    if _e149 {
        {
            let _e162 = start;
            east = normalize(cross(_e162, vec3<f32>(0f, 1f, 0f)));
            let _e170 = east;
            let _e171 = start;
            north = cross(_e170, _e171);
            let _e174 = progress;
            clock = clamp((_e174 / 0.36f), 0f, 1f);
            let _e181 = source_1;
            let _e183 = course_1;
            parent = vec2<f32>(_e181.z, _e183.x);
            let _e187 = birth;
            if (_e187 < 0.001f) {
                local_1 = 1f;
            } else {
                let _e193 = progress;
                let _e194 = birth;
                local_1 = smoothstep(0f, 0.048f, (_e193 - _e194));
            }
            let _e198 = local_1;
            split = _e198;
            let _e200 = parent;
            let _e201 = source_1;
            let _e203 = split;
            xy = mix(_e200, _e201.xy, vec2(_e203));
            let _e207 = clock;
            let _e210 = clock;
            turn = (_e207 * (1.3f + (2.7f * _e210)));
            let _e215 = turn;
            let _e217 = turn;
            let _e219 = turn;
            let _e222 = turn;
            let _e227 = xy;
            xy = (mat2x2<f32>(vec2<f32>(cos(_e215), sin(_e217)), vec2<f32>(-(sin(_e219)), cos(_e222))) * _e227);
            let _e231 = clock;
            drop = smoothstep(0f, 1f, _e231);
            let _e236 = drop;
            let _e241 = seed;
            let _e245 = t;
            r = ((3.065f - (2.045f * _e236)) + ((0.058f + (0.08f * _e241)) * sin((3.141593f * _e245))));
            let _e253 = clock;
            spread = mix(0.56f, 0.91f, sin((3.141593f * _e253)));
            let _e261 = clock;
            let _e267 = spread;
            let _e268 = xy;
            x = ((-0.174f + (0.48f * sin((_e261 * 3.6f)))) + (_e267 * _e268.x));
            let _e275 = clock;
            let _e278 = spread;
            let _e279 = xy;
            y = ((0.079f + (0.195f * _e275)) + (_e278 * _e279.y));
            let _e284 = start;
            let _e285 = r;
            let _e287 = east;
            let _e288 = x;
            let _e291 = north;
            let _e292 = y;
            n = normalize((((_e284 * _e285) + (_e287 * _e288)) + (_e291 * _e292)));
            let _e296 = n;
            pathDir = normalize(cross(_e296, vec3<f32>(0f, 1f, 0f)));
            let _e305 = clock;
            let _e311 = seed;
            let _e314 = clock;
            yaw = ((0.94f - (0.81f * sin((_e305 * 3.9f)))) + (((_e311 - 0.5f) * _e314) * 2.7f));
            let _e321 = clock;
            let _e325 = seed;
            let _e328 = clock;
            roll = ((-0.29f + (_e321 * 0.86f)) + (((_e325 - 0.5f) * _e328) * 3.6f));
            let _e333 = height;
            let _e336 = drop;
            height = (_e333 * (1f - (0.86f * _e336)));
        }
    } else {
        {
            let _e340 = source_1;
            let _e342 = t;
            angle = (_e340.w * _e342);
            let _e345 = source_1;
            let _e347 = angle;
            let _e350 = course_1;
            let _e352 = angle;
            n = ((_e345.xyz * cos(_e347)) + (_e350.xyz * sin(_e352)));
            let _e356 = course_1;
            let _e358 = angle;
            let _e361 = source_1;
            let _e363 = angle;
            pathDir = ((_e356.xyz * cos(_e358)) - (_e361.xyz * sin(_e363)));
            let _e368 = course_1;
            let _e372 = t;
            let _e381 = t;
            r = ((1.008f + (_e368.w * pow(max(0f, (1f - _e372)), 0.78f))) + (0.084f * sin((3.141593f * _e381))));
            let _e388 = t;
            let _e390 = seed;
            yaw = (0.31f + (sin(((7f * _e388) + (_e390 * 3f))) * 0.86f));
            let _e399 = seed;
            let _e404 = t;
            roll = ((1f + (_e399 * 1.14f)) + (0.41f * cos((_e404 * 4.5f))));
        }
    }
    let _e410 = eject;
    if _e410 {
        {
            let _e411 = shock;
            let _e412 = shock;
            let _e415 = seed;
            distanceOut = ((_e411 * _e412) * (0.29f + (_e415 * 0.38f)));
            let _e422 = distanceOut;
            r = (1.008f + _e422);
            let _e426 = seed;
            let _e429 = flare;
            height = ((0.005f + (0.012f * _e426)) * _e429);
            fade = 1f;
            growth = 1f;
            let _e432 = yaw;
            let _e433 = shock;
            yaw = (_e432 + (_e433 * 2.6f));
        }
    }
    let _e437 = height;
    let _e438 = growth;
    let _e439 = fade;
    height = (_e437 * (_e438 * _e439));
    let _e442 = height;
    if (_e442 < 0.00012f) {
        {
            gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
            return;
        }
    }
    let _e450 = n;
    let _e451 = r;
    center = (_e450 * _e451);
    let _e454 = center;
    let _e455 = eye;
    offset = (_e454 - _e455);
    let _e458 = eye;
    let _e459 = offset;
    let _e460 = eye;
    let _e461 = offset;
    let _e465 = offset;
    let _e466 = offset;
    closest = (_e458 + (_e459 * clamp((-(dot(_e460, _e461)) / max(0.000001f, dot(_e465, _e466))), 0f, 1f)));
    let _e476 = shadowPass;
    let _e479 = closest;
    let _e483 = height;
    if ((_e476 < 0.5f) && (length(_e479) < (0.998f - (0.58f * _e483)))) {
        {
            gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
            return;
        }
    }
    let _e493 = n;
    let _e494 = squash;
    front = normalize((_e493 * _e494));
    let _e498 = pathDir;
    let _e499 = squash;
    east_1 = normalize((_e498 / _e499));
    let _e503 = east_1;
    let _e504 = front;
    top = normalize(cross(_e503, _e504));
    let _e508 = east_1;
    let _e509 = roll;
    let _e512 = top;
    let _e513 = roll;
    side = ((_e508 * cos(_e509)) + (_e512 * sin(_e513)));
    let _e518 = top;
    let _e519 = roll;
    let _e522 = east_1;
    let _e523 = roll;
    top = ((_e518 * cos(_e519)) - (_e522 * sin(_e523)));
    let _e527 = side;
    let _e528 = yaw;
    let _e531 = front;
    let _e532 = yaw;
    blade = ((_e527 * cos(_e528)) - (_e531 * sin(_e532)));
    let _e537 = front;
    let _e538 = yaw;
    let _e541 = side;
    let _e542 = yaw;
    front = ((_e537 * cos(_e538)) + (_e541 * sin(_e542)));
    let _e546 = colony;
    if _e546 {
        let _e549 = t;
        local_2 = (0.173f + (0.38f * sin((_e549 * 4.2f))));
    } else {
        let _e556 = t;
        let _e559 = seed;
        local_2 = (0.28f * sin(((_e556 * 4.7f) + (_e559 * 3f))));
    }
    let _e566 = local_2;
    pitch = _e566;
    let _e568 = top;
    let _e569 = pitch;
    let _e572 = front;
    let _e573 = pitch;
    tip = ((_e568 * cos(_e569)) - (_e572 * sin(_e573)));
    let _e578 = front;
    let _e579 = pitch;
    let _e582 = top;
    let _e583 = pitch;
    front = ((_e578 * cos(_e579)) + (_e582 * sin(_e583)));
    let _e587 = tip;
    top = _e587;
    let _e588 = blade;
    let _e589 = top;
    let _e590 = front;
    basis = mat3x3<f32>(vec3<f32>(_e588.x, _e588.y, _e588.z), vec3<f32>(_e589.x, _e589.y, _e589.z), vec3<f32>(_e590.x, _e590.y, _e590.z));
    let _e605 = basis;
    inverseBasis = transpose(_e605);
    let _e608 = position_1;
    let _e614 = height;
    p = ((_e608 * vec3<f32>(0.212f, 0.5f, 0.047f)) * _e614);
    let _e617 = offset;
    let _e618 = squash;
    let _e620 = basis;
    let _e621 = p;
    delta = ((_e617 / _e618) + (_e620 * _e621));
    let _e627 = shadowPass;
    if (_e627 > 0.5f) {
        {
            let _e630 = light;
            let _e631 = squash;
            sun = normalize((_e630 * _e631));
            let _e635 = center;
            let _e636 = sun;
            let _e637 = center;
            let _e638 = sun;
            base = (_e635 - (_e636 * dot(_e637, _e638)));
            let _e644 = base;
            let _e645 = base;
            d2_ = (1f - dot(_e644, _e645));
            let _e649 = d2_;
            let _e652 = center;
            let _e653 = sun;
            if ((_e649 < 0.014f) || (dot(_e652, _e653) <= 0f)) {
                {
                    gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
                    return;
                }
            }
            let _e663 = base;
            let _e664 = sun;
            let _e665 = d2_;
            hit = (_e663 + (_e664 * sqrt(_e665)));
            let _e670 = hit;
            let _e671 = eye;
            let _e672 = hit;
            visible = dot(_e670, normalize((_e671 - _e672)));
            let _e677 = visible;
            if (_e677 <= 0.02f) {
                {
                    gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
                    return;
                }
            }
            let _e685 = squash;
            let _e686 = basis;
            let _e687 = p;
            corner = (_e685 * (_e686 * _e687));
            let _e691 = hit;
            let _e692 = corner;
            let _e693 = sun;
            let _e694 = corner;
            let _e695 = hit;
            let _e698 = d2_;
            point = (_e691 + (_e692 - ((_e693 * dot(_e694, _e695)) / vec3(sqrt(_e698)))));
            let _e705 = point;
            let _e706 = eye;
            let _e708 = squash;
            delta = ((_e705 - _e706) / _e708);
            let _e712 = visible;
            let _e716 = d2_;
            shadowOpacity = (smoothstep(0.02f, 0.23f, _e712) * smoothstep(0.014f, 0.22f, _e716));
        }
    }
    let _e719 = axisX;
    let _e720 = delta;
    let _e723 = axisY;
    let _e724 = delta;
    let _e728 = axisZ;
    let _e729 = delta;
    world = (((_e719 * _e720.x) + (_e723 * _e724.y)) + (_e728 * _e729.z));
    let _e734 = projectionMatrix;
    let _e735 = viewMatrix;
    let _e737 = world;
    clip = ((_e734 * _e735) * vec4<f32>(_e737.x, _e737.y, _e737.z, 0f));
    let _e747 = clip;
    let _e752 = eye;
    clip.z = ((0.6f * _e747.w) - (0.053f * max(0.025f, (length(_e752) - 1.4f))));
    let _e759 = clip;
    gl_Position = _e759;
    let _e760 = position_1;
    vLocal = _e760;
    let _e761 = delta;
    let _e762 = squash;
    vFromEye = (_e761 * _e762);
    let _e764 = inverseBasis;
    let _e765 = light;
    vSun = (_e764 * _e765);
    let _e767 = inverseBasis;
    let _e768 = delta;
    vObserver = (_e767 * -(_e768));
    let _e771 = inverseBasis;
    let _e772 = center;
    let _e774 = squash;
    vNadir = (_e771 * normalize((-(_e772) / _e774)));
    let _e778 = n;
    let _e779 = squash;
    let _e782 = light;
    sunAltitude = dot(normalize((_e778 * _e779)), _e782);
    let _e788 = r;
    let _e789 = r;
    horizon = -(sqrt(max(0f, (1f - (1f / (_e788 * _e789))))));
    let _e797 = horizon;
    let _e800 = horizon;
    let _e803 = sunAltitude;
    lit = smoothstep((_e797 - 0.025f), (_e800 + 0.027f), _e803);
    let _e806 = lit;
    let _e807 = seed;
    let _e808 = opacityScale;
    let _e809 = shadowOpacity;
    let _e812 = height;
    let _e817 = flare;
    vState = vec4<f32>(_e806, _e807, ((_e808 * _e809) * min(1f, (_e812 * 380f))), _e817);
    return;
}

fn main_1() {
    let _e54 = pv_uniforms;
    axisX = _e54.pv_axisX;
    let _e56 = pv_uniforms;
    axisY = _e56.pv_axisY;
    let _e58 = pv_uniforms;
    axisZ = _e58.pv_axisZ;
    let _e60 = pv_uniforms;
    eye = _e60.pv_eye;
    let _e62 = pv_uniforms;
    light = _e62.pv_light;
    let _e64 = pv_uniforms;
    flatten = _e64.pv_flatten;
    let _e66 = pv_uniforms;
    progress = _e66.pv_progress;
    let _e68 = pv_uniforms;
    novaAge = _e68.pv_novaAge;
    let _e70 = pv_uniforms;
    opacityScale = _e70.pv_opacityScale;
    let _e72 = pv_uniforms;
    shadowPass = _e72.pv_shadowPass;
    let _e74 = pv_uniforms;
    projectionMatrix = _e74.pv_projectionMatrix;
    let _e76 = pv_uniforms;
    viewMatrix = _e76.pv_viewMatrix;
    pv_main();
    let _e79 = gl_Position;
    let _e81 = gl_Position;
    gl_Position.z = ((_e79.z + _e81.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) source: vec4<f32>, @location(1) course: vec4<f32>, @location(2) life: vec4<f32>, @location(3) position: vec3<f32>) -> VertexOutput {
    source_1 = source;
    course_1 = course;
    life_1 = life;
    position_1 = position;
    main_1();
    let _e84 = vLocal;
    let _e86 = vFromEye;
    let _e88 = vSun;
    let _e90 = vObserver;
    let _e92 = vNadir;
    let _e94 = vState;
    let _e96 = gl_Position;
    return VertexOutput(_e84, _e86, _e88, _e90, _e92, _e94, _e96);
}
`,fragment:`diagnostic(off, derivative_uniformity);
struct PeriluneUniforms {
    pv_axisX: vec3<f32>,
    pv_axisY: vec3<f32>,
    pv_axisZ: vec3<f32>,
    pv_eye: vec3<f32>,
    pv_light: vec3<f32>,
    pv_flatten: f32,
    pv_progress: f32,
    pv_novaAge: f32,
    pv_opacityScale: f32,
    pv_shadowPass: f32,
    pv_projectionMatrix: mat4x4<f32>,
    pv_viewMatrix: mat4x4<f32>,
    pv_foregroundA: vec4<f32>,
    pv_activity: f32,
    pv_exposure: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> axisX: vec3<f32>;
var<private> axisY: vec3<f32>;
var<private> axisZ: vec3<f32>;
var<private> eye: vec3<f32>;
var<private> flatten: f32;
var<private> progress: f32;
var<private> shadowPass: f32;
var<private> foregroundA: vec4<f32>;
var<private> activity: f32;
var<private> exposure: f32;
@group(0) @binding(0)
var<uniform> pv_uniforms: PeriluneUniforms;
@group(0) @binding(1)
var pv_randomMap_texture: texture_2d<f32>;
@group(0) @binding(2)
var pv_randomMap_sampler: sampler;
var<private> vLocal_1: vec3<f32>;
var<private> vFromEye_1: vec3<f32>;
var<private> vSun_1: vec3<f32>;
var<private> vObserver_1: vec3<f32>;
var<private> vNadir_1: vec3<f32>;
var<private> vState_1: vec4<f32>;
var<private> pv_fragColor: vec4<f32>;

fn pv_main() {
    var coord: vec3<f32>;
    var local: vec3<f32>;
    var local_1: vec3<f32>;
    var face: vec3<f32>;
    var normal: vec3<f32>;
    var pixels: vec3<f32>;
    var d: vec3<f32>;
    var edge: f32;
    var ray: vec3<f32>;
    var f: f32;
    var closest: vec3<f32>;
    var incandescent: f32;
    var viewDir: vec3<f32>;
    var reflection: vec3<f32>;
    var seed: f32;
    var lit: f32;
    var facing: f32;
    var sun: f32;
    var fresnel: f32;
    var ground: f32;
    var glint: f32;
    var ice: vec3<f32> = vec3<f32>(0.57f, 0.74f, 0.96f);
    var amber: vec3<f32> = vec3<f32>(1f, 0.61f, 0.305f);
    var rock: vec3<f32>;
    var sheen: f32;
    var grain: f32;
    var footprint: f32;
    var resolved: f32;
    var line: f32;
    var trim: vec3<f32>;
    var limb: f32;
    var fusion: f32;

    let _e50 = vLocal_1;
    coord = abs(_e50);
    let _e53 = coord;
    let _e55 = coord;
    let _e58 = coord;
    let _e60 = coord;
    if ((_e53.x > _e55.y) && (_e58.x > _e60.z)) {
        local_1 = vec3<f32>(1f, 0f, 0f);
    } else {
        let _e68 = coord;
        let _e70 = coord;
        if (_e68.y > _e70.z) {
            local = vec3<f32>(0f, 1f, 0f);
        } else {
            local = vec3<f32>(0f, 0f, 1f);
        }
        let _e82 = local;
        local_1 = _e82;
    }
    let _e84 = local_1;
    face = _e84;
    let _e86 = vLocal_1;
    let _e88 = face;
    normal = (sign(_e86) * _e88);
    let _e91 = vLocal_1;
    let _e92 = fwidth(_e91);
    pixels = max(_e92, vec3(0.00001f));
    let _e98 = coord;
    let _e101 = face;
    let _e105 = pixels;
    d = (((vec3(1f) - _e98) + (_e101 * 64f)) / _e105);
    let _e108 = d;
    let _e110 = d;
    let _e112 = d;
    edge = clamp(min(_e108.x, min(_e110.y, _e112.z)), 0f, 6f);
    let _e120 = foregroundA;
    if (_e120.w > 0f) {
        {
            let _e124 = axisX;
            let _e125 = vFromEye_1;
            let _e128 = axisY;
            let _e129 = vFromEye_1;
            let _e131 = flatten;
            let _e135 = axisZ;
            let _e136 = vFromEye_1;
            ray = normalize((((_e124 * _e125.x) + (_e128 * (_e129.y / _e131))) + (_e135 * _e136.z)));
            let _e142 = ray;
            let _e143 = foregroundA;
            let _e148 = ray;
            let _e149 = foregroundA;
            let _e153 = foregroundA;
            if ((dot(_e142, _e143.xyz) > 0f) && (length(cross(_e148, _e149.xyz)) < _e153.w)) {
                discard;
            }
        }
    }
    let _e157 = shadowPass;
    if (_e157 > 0.5f) {
        {
            let _e163 = vState_1;
            let _e169 = edge;
            pv_fragColor = vec4<f32>(0.02f, 0.015f, 0.025f, (_e163.z * (0.25f + (0.17f * smoothstep(0f, 2.3f, _e169)))));
            return;
        }
    }
    let _e175 = eye;
    let _e176 = vFromEye_1;
    let _e180 = vFromEye_1;
    let _e181 = vFromEye_1;
    f = clamp((-(dot(_e175, _e176)) / max(0.000001f, dot(_e180, _e181))), 0f, 1f);
    let _e189 = eye;
    let _e190 = f;
    let _e191 = vFromEye_1;
    closest = (_e189 + (_e190 * _e191));
    let _e195 = closest;
    let _e196 = closest;
    if (dot(_e195, _e196) < 1f) {
        discard;
    }
    let _e200 = vState_1;
    if (_e200.w > 0f) {
        {
            let _e204 = vState_1;
            incandescent = clamp(_e204.w, 0f, 1f);
            let _e216 = vState_1;
            let _e221 = activity;
            let _e225 = exposure;
            let _e226 = ((vec3<f32>(1f, 0.452f, 0.138f) * ((0.81f + (0.24f * _e216.y)) + (0.23f * _e221))) * _e225);
            let _e227 = vState_1;
            let _e229 = incandescent;
            pv_fragColor = vec4<f32>(_e226.x, _e226.y, _e226.z, (_e227.z * _e229));
            return;
        }
    }
    let _e235 = vObserver_1;
    viewDir = normalize(_e235);
    let _e238 = viewDir;
    let _e240 = normal;
    reflection = reflect(-(_e238), _e240);
    let _e243 = vState_1;
    seed = _e243.y;
    let _e246 = vState_1;
    lit = _e246.x;
    let _e249 = viewDir;
    let _e250 = normal;
    facing = clamp(dot(_e249, _e250), 0f, 1f);
    let _e256 = vSun_1;
    let _e257 = normal;
    let _e262 = lit;
    sun = (clamp(dot(_e256, _e257), 0f, 1f) * _e262);
    let _e266 = facing;
    fresnel = pow((1f - _e266), 3f);
    let _e273 = reflection;
    let _e274 = vNadir_1;
    ground = smoothstep(0.29f, 0.92f, dot(_e273, _e274));
    let _e278 = reflection;
    let _e279 = vSun_1;
    glint = clamp(dot(_e278, _e279), 0f, 1f);
    let _e301 = seed;
    rock = (vec3<f32>(0.009f, 0.013f, 0.022f) * (0.67f + (0.77f * _e301)));
    let _e306 = rock;
    let _e307 = ice;
    let _e310 = face;
    let _e315 = face;
    let _e322 = sun;
    rock = (_e306 + ((_e307 * ((0.014f + (0.127f * _e310.x)) + (0.067f * _e315.y))) * (0.18f + (0.82f * _e322))));
    let _e327 = rock;
    let _e328 = ice;
    let _e329 = fresnel;
    let _e333 = lit;
    rock = (_e327 + ((_e328 * _e329) * (0.033f + (0.069f * _e333))));
    let _e338 = rock;
    let _e343 = ground;
    let _e347 = lit;
    let _e353 = fresnel;
    rock = (_e338 + (((vec3<f32>(0.91f, 0.67f, 0.51f) * _e343) * (0.011f + (0.155f * _e347))) * (0.58f + (0.42f * _e353))));
    let _e358 = rock;
    let _e363 = lit;
    let _e366 = glint;
    let _e371 = glint;
    rock = (_e358 + ((vec3<f32>(1f, 0.88f, 0.74f) * _e363) * ((0.096f * pow(_e366, 19f)) + (0.52f * pow(_e371, 245f)))));
    let _e380 = reflection;
    let _e385 = reflection;
    let _e390 = vLocal_1;
    let _e395 = vLocal_1;
    sheen = clamp(((((0.42f + (0.24f * _e380.x)) + (0.25f * _e385.y)) + (0.39f * _e390.y)) + (0.086f * _e395.x)), 0f, 1f);
    let _e403 = seed;
    let _e405 = vLocal_1;
    let _e413 = pixels;
    let _e419 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (vec2(_e403) + (_e405.xy * vec2<f32>(0.125f, 0.63f))), log2(max(1f, (_e413.y * 161f))));
    grain = (_e419.x - 0.5f);
    let _e424 = rock;
    let _e425 = ice;
    let _e427 = sheen;
    let _e429 = sheen;
    let _e432 = grain;
    let _e438 = lit;
    rock = (_e424 + ((_e425 * (((0.093f * _e427) * _e429) + (0.009f * _e432))) * (0.28f + (0.72f * _e438))));
    let _e443 = rock;
    let _e444 = amber;
    let _e445 = face;
    let _e450 = sheen;
    let _e454 = sun;
    rock = (_e443 + (((_e444 * _e445.x) * (0.087f + (0.089f * _e450))) * _e454));
    let _e457 = pixels;
    let _e461 = pixels;
    let _e463 = pixels;
    footprint = max((_e457.x * 0.42f), max(_e461.y, (_e463.z * 0.094f)));
    let _e473 = footprint;
    resolved = (1f - smoothstep(0.038f, 0.41f, _e473));
    let _e479 = edge;
    let _e481 = edge;
    let _e484 = resolved;
    line = (exp(((-1.85f * _e479) * _e481)) * _e484);
    let _e487 = ice;
    let _e494 = sun;
    trim = mix((_e487 * 0.24f), vec3<f32>(1f, 0.875f, 0.69f), vec3(_e494));
    let _e498 = rock;
    let _e499 = line;
    let _e500 = trim;
    let _e503 = lit;
    let _e506 = activity;
    let _e514 = sheen;
    rock = (_e498 + (((_e499 * _e500) * (0.26f + (_e503 * (0.29f + (0.17f * _e506))))) * (0.51f + (0.91f * _e514))));
    let _e520 = vNadir_1;
    let _e521 = viewDir;
    limb = (1f - clamp(abs(dot(_e520, _e521)), 0f, 1f));
    let _e529 = rock;
    let _e530 = ice;
    let _e531 = amber;
    let _e532 = sun;
    let _e537 = limb;
    let _e541 = sun;
    let _e546 = resolved;
    let _e551 = lit;
    rock = (_e529 + (((mix(_e530, _e531, vec3(_e532)) * ((0.022f + (0.081f * _e537)) + (0.076f * _e541))) * (1f - _e546)) * (0.63f + (0.37f * _e551))));
    let _e558 = progress;
    fusion = smoothstep(0.68f, 0.94f, _e558);
    let _e561 = rock;
    let _e562 = amber;
    let _e563 = line;
    let _e566 = fusion;
    rock = (_e561 + ((_e562 * _e563) * (0.02f + (_e566 * 0.59f))));
    let _e572 = rock;
    let _e573 = exposure;
    let _e574 = (_e572 * _e573);
    let _e575 = vState_1;
    pv_fragColor = vec4<f32>(_e574.x, _e574.y, _e574.z, _e575.z);
    return;
}

fn main_1() {
    let _e50 = pv_uniforms;
    axisX = _e50.pv_axisX;
    let _e52 = pv_uniforms;
    axisY = _e52.pv_axisY;
    let _e54 = pv_uniforms;
    axisZ = _e54.pv_axisZ;
    let _e56 = pv_uniforms;
    eye = _e56.pv_eye;
    let _e58 = pv_uniforms;
    flatten = _e58.pv_flatten;
    let _e60 = pv_uniforms;
    progress = _e60.pv_progress;
    let _e62 = pv_uniforms;
    shadowPass = _e62.pv_shadowPass;
    let _e64 = pv_uniforms;
    foregroundA = _e64.pv_foregroundA;
    let _e66 = pv_uniforms;
    activity = _e66.pv_activity;
    let _e68 = pv_uniforms;
    exposure = _e68.pv_exposure;
    pv_main();
    return;
}

@fragment
fn main(@location(0) vLocal: vec3<f32>, @location(1) vFromEye: vec3<f32>, @location(2) @interpolate(flat) vSun: vec3<f32>, @location(3) vObserver: vec3<f32>, @location(4) @interpolate(flat) vNadir: vec3<f32>, @location(5) @interpolate(flat) vState: vec4<f32>) -> FragmentOutput {
    vLocal_1 = vLocal;
    vFromEye_1 = vFromEye;
    vSun_1 = vSun;
    vObserver_1 = vObserver;
    vNadir_1 = vNadir;
    vState_1 = vState;
    main_1();
    let _e82 = pv_fragColor;
    return FragmentOutput(_e82);
}
`,attributes:[{name:`source`,type:`vec4`,size:4,location:0,columns:1},{name:`course`,type:`vec4`,size:4,location:1,columns:1},{name:`life`,type:`vec4`,size:4,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`axisX`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`progress`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`novaAge`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`},{name:`opacityScale`,type:`float`,count:1,array:!1,offset:88,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowPass`,type:`float`,count:1,array:!1,offset:92,stride:4,columns:1,rows:1,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:160,stride:64,columns:4,rows:4,kind:`float`},{name:`foregroundA`,type:`vec4`,count:1,array:!1,offset:224,stride:16,columns:1,rows:4,kind:`float`},{name:`activity`,type:`float`,count:1,array:!1,offset:240,stride:4,columns:1,rows:1,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:244,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:256,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};