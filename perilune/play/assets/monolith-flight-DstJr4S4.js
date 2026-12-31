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

    let _e51 = life_1;
    birth = _e51.x;
    let _e54 = life_1;
    arrival = _e54.y;
    let _e57 = life_1;
    height = _e57.z;
    let _e60 = life_1;
    seed = _e60.w;
    let _e63 = progress;
    let _e64 = birth;
    let _e66 = arrival;
    let _e67 = birth;
    t = clamp(((_e63 - _e64) / (_e66 - _e67)), 0f, 1f);
    let _e74 = source_1;
    colony = (_e74.w < 0f);
    let _e79 = novaAge;
    let _e82 = seed;
    shock = (_e79 - (2.2f + (0.67f * _e82)));
    let _e89 = shock;
    let _e94 = shock;
    flare = (smoothstep(0f, 0.21f, _e89) * (1f - smoothstep(0.72f, 1.9f, _e94)));
    let _e99 = flare;
    eject = (_e99 > 0.001f);
    let _e103 = progress;
    let _e104 = birth;
    let _e106 = progress;
    let _e107 = arrival;
    let _e110 = eject;
    if (((_e103 < _e104) || (_e106 >= _e107)) && !(_e110)) {
        {
            gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
            return;
        }
    }
    let _e120 = flatten;
    squash = vec3<f32>(1f, _e120, 1f);
    let _e129 = birth;
    if (_e129 < 0.001f) {
        local = 1f;
    } else {
        let _e135 = t;
        local = smoothstep(0f, 0.074f, _e135);
    }
    let _e138 = local;
    growth = _e138;
    let _e143 = t;
    fade = (1f - smoothstep(0.74f, 1f, _e143));
    let _e147 = colony;
    if _e147 {
        {
            let _e160 = start;
            east = normalize(cross(_e160, vec3<f32>(0f, 1f, 0f)));
            let _e168 = east;
            let _e169 = start;
            north = cross(_e168, _e169);
            let _e172 = progress;
            clock = clamp((_e172 / 0.36f), 0f, 1f);
            let _e179 = source_1;
            let _e181 = course_1;
            parent = vec2<f32>(_e179.z, _e181.x);
            let _e185 = birth;
            if (_e185 < 0.001f) {
                local_1 = 1f;
            } else {
                let _e191 = progress;
                let _e192 = birth;
                local_1 = smoothstep(0f, 0.048f, (_e191 - _e192));
            }
            let _e196 = local_1;
            split = _e196;
            let _e198 = parent;
            let _e199 = source_1;
            let _e201 = split;
            xy = mix(_e198, _e199.xy, vec2(_e201));
            let _e205 = clock;
            let _e208 = clock;
            turn = (_e205 * (1.3f + (2.7f * _e208)));
            let _e213 = turn;
            let _e215 = turn;
            let _e217 = turn;
            let _e220 = turn;
            let _e225 = xy;
            xy = (mat2x2<f32>(vec2<f32>(cos(_e213), sin(_e215)), vec2<f32>(-(sin(_e217)), cos(_e220))) * _e225);
            let _e229 = clock;
            drop = smoothstep(0f, 1f, _e229);
            let _e234 = drop;
            let _e239 = seed;
            let _e243 = t;
            r = ((3.065f - (2.045f * _e234)) + ((0.058f + (0.08f * _e239)) * sin((3.141593f * _e243))));
            let _e251 = clock;
            spread = mix(0.56f, 0.91f, sin((3.141593f * _e251)));
            let _e259 = clock;
            let _e265 = spread;
            let _e266 = xy;
            x = ((-0.174f + (0.48f * sin((_e259 * 3.6f)))) + (_e265 * _e266.x));
            let _e273 = clock;
            let _e276 = spread;
            let _e277 = xy;
            y = ((0.079f + (0.195f * _e273)) + (_e276 * _e277.y));
            let _e282 = start;
            let _e283 = r;
            let _e285 = east;
            let _e286 = x;
            let _e289 = north;
            let _e290 = y;
            n = normalize((((_e282 * _e283) + (_e285 * _e286)) + (_e289 * _e290)));
            let _e294 = n;
            pathDir = normalize(cross(_e294, vec3<f32>(0f, 1f, 0f)));
            let _e303 = clock;
            let _e309 = seed;
            let _e312 = clock;
            yaw = ((0.94f - (0.81f * sin((_e303 * 3.9f)))) + (((_e309 - 0.5f) * _e312) * 2.7f));
            let _e319 = clock;
            let _e323 = seed;
            let _e326 = clock;
            roll = ((-0.29f + (_e319 * 0.86f)) + (((_e323 - 0.5f) * _e326) * 3.6f));
            let _e331 = height;
            let _e334 = drop;
            height = (_e331 * (1f - (0.86f * _e334)));
        }
    } else {
        {
            let _e338 = source_1;
            let _e340 = t;
            angle = (_e338.w * _e340);
            let _e343 = source_1;
            let _e345 = angle;
            let _e348 = course_1;
            let _e350 = angle;
            n = ((_e343.xyz * cos(_e345)) + (_e348.xyz * sin(_e350)));
            let _e354 = course_1;
            let _e356 = angle;
            let _e359 = source_1;
            let _e361 = angle;
            pathDir = ((_e354.xyz * cos(_e356)) - (_e359.xyz * sin(_e361)));
            let _e366 = course_1;
            let _e370 = t;
            let _e379 = t;
            r = ((1.008f + (_e366.w * pow(max(0f, (1f - _e370)), 0.78f))) + (0.084f * sin((3.141593f * _e379))));
            let _e386 = t;
            let _e388 = seed;
            yaw = (0.31f + (sin(((7f * _e386) + (_e388 * 3f))) * 0.86f));
            let _e397 = seed;
            let _e402 = t;
            roll = ((1f + (_e397 * 1.14f)) + (0.41f * cos((_e402 * 4.5f))));
        }
    }
    let _e408 = eject;
    if _e408 {
        {
            let _e409 = shock;
            let _e410 = shock;
            let _e413 = seed;
            distanceOut = ((_e409 * _e410) * (0.29f + (_e413 * 0.38f)));
            let _e420 = distanceOut;
            r = (1.008f + _e420);
            let _e424 = seed;
            let _e427 = flare;
            height = ((0.005f + (0.012f * _e424)) * _e427);
            fade = 1f;
            growth = 1f;
            let _e430 = yaw;
            let _e431 = shock;
            yaw = (_e430 + (_e431 * 2.6f));
        }
    }
    let _e435 = height;
    let _e436 = growth;
    let _e437 = fade;
    height = (_e435 * (_e436 * _e437));
    let _e440 = height;
    if (_e440 < 0.00012f) {
        {
            gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
            return;
        }
    }
    let _e448 = n;
    let _e449 = r;
    center = (_e448 * _e449);
    let _e452 = center;
    let _e453 = eye;
    offset = (_e452 - _e453);
    let _e456 = eye;
    let _e457 = offset;
    let _e458 = eye;
    let _e459 = offset;
    let _e463 = offset;
    let _e464 = offset;
    closest = (_e456 + (_e457 * clamp((-(dot(_e458, _e459)) / max(0.000001f, dot(_e463, _e464))), 0f, 1f)));
    let _e474 = shadowPass;
    let _e477 = closest;
    let _e481 = height;
    if ((_e474 < 0.5f) && (length(_e477) < (0.998f - (0.58f * _e481)))) {
        {
            gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
            return;
        }
    }
    let _e491 = n;
    let _e492 = squash;
    front = normalize((_e491 * _e492));
    let _e496 = pathDir;
    let _e497 = squash;
    east_1 = normalize((_e496 / _e497));
    let _e501 = east_1;
    let _e502 = front;
    top = normalize(cross(_e501, _e502));
    let _e506 = east_1;
    let _e507 = roll;
    let _e510 = top;
    let _e511 = roll;
    side = ((_e506 * cos(_e507)) + (_e510 * sin(_e511)));
    let _e516 = top;
    let _e517 = roll;
    let _e520 = east_1;
    let _e521 = roll;
    top = ((_e516 * cos(_e517)) - (_e520 * sin(_e521)));
    let _e525 = side;
    let _e526 = yaw;
    let _e529 = front;
    let _e530 = yaw;
    blade = ((_e525 * cos(_e526)) - (_e529 * sin(_e530)));
    let _e535 = front;
    let _e536 = yaw;
    let _e539 = side;
    let _e540 = yaw;
    front = ((_e535 * cos(_e536)) + (_e539 * sin(_e540)));
    let _e544 = colony;
    if _e544 {
        let _e547 = t;
        local_2 = (0.173f + (0.38f * sin((_e547 * 4.2f))));
    } else {
        let _e554 = t;
        let _e557 = seed;
        local_2 = (0.28f * sin(((_e554 * 4.7f) + (_e557 * 3f))));
    }
    let _e564 = local_2;
    pitch = _e564;
    let _e566 = top;
    let _e567 = pitch;
    let _e570 = front;
    let _e571 = pitch;
    tip = ((_e566 * cos(_e567)) - (_e570 * sin(_e571)));
    let _e576 = front;
    let _e577 = pitch;
    let _e580 = top;
    let _e581 = pitch;
    front = ((_e576 * cos(_e577)) + (_e580 * sin(_e581)));
    let _e585 = tip;
    top = _e585;
    let _e586 = blade;
    let _e587 = top;
    let _e588 = front;
    basis = mat3x3<f32>(vec3<f32>(_e586.x, _e586.y, _e586.z), vec3<f32>(_e587.x, _e587.y, _e587.z), vec3<f32>(_e588.x, _e588.y, _e588.z));
    let _e603 = basis;
    inverseBasis = transpose(_e603);
    let _e606 = position_1;
    let _e612 = height;
    p = ((_e606 * vec3<f32>(0.212f, 0.5f, 0.047f)) * _e612);
    let _e615 = offset;
    let _e616 = squash;
    let _e618 = basis;
    let _e619 = p;
    delta = ((_e615 / _e616) + (_e618 * _e619));
    let _e625 = shadowPass;
    if (_e625 > 0.5f) {
        {
            let _e628 = light;
            let _e629 = squash;
            sun = normalize((_e628 * _e629));
            let _e633 = center;
            let _e634 = sun;
            let _e635 = center;
            let _e636 = sun;
            base = (_e633 - (_e634 * dot(_e635, _e636)));
            let _e642 = base;
            let _e643 = base;
            d2_ = (1f - dot(_e642, _e643));
            let _e647 = d2_;
            let _e650 = center;
            let _e651 = sun;
            if ((_e647 < 0.014f) || (dot(_e650, _e651) <= 0f)) {
                {
                    gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
                    return;
                }
            }
            let _e661 = base;
            let _e662 = sun;
            let _e663 = d2_;
            hit = (_e661 + (_e662 * sqrt(_e663)));
            let _e668 = hit;
            let _e669 = eye;
            let _e670 = hit;
            visible = dot(_e668, normalize((_e669 - _e670)));
            let _e675 = visible;
            if (_e675 <= 0.02f) {
                {
                    gl_Position = vec4<f32>(0f, 0f, 2f, 1f);
                    return;
                }
            }
            let _e683 = squash;
            let _e684 = basis;
            let _e685 = p;
            corner = (_e683 * (_e684 * _e685));
            let _e689 = hit;
            let _e690 = corner;
            let _e691 = sun;
            let _e692 = corner;
            let _e693 = hit;
            let _e696 = d2_;
            point = (_e689 + (_e690 - ((_e691 * dot(_e692, _e693)) / vec3(sqrt(_e696)))));
            let _e703 = point;
            let _e704 = eye;
            let _e706 = squash;
            delta = ((_e703 - _e704) / _e706);
            let _e710 = visible;
            let _e714 = d2_;
            shadowOpacity = (smoothstep(0.02f, 0.23f, _e710) * smoothstep(0.014f, 0.22f, _e714));
        }
    }
    let _e717 = axisX;
    let _e718 = delta;
    let _e721 = axisY;
    let _e722 = delta;
    let _e726 = axisZ;
    let _e727 = delta;
    world = (((_e717 * _e718.x) + (_e721 * _e722.y)) + (_e726 * _e727.z));
    let _e732 = projectionMatrix;
    let _e733 = viewMatrix;
    let _e735 = world;
    clip = ((_e732 * _e733) * vec4<f32>(_e735.x, _e735.y, _e735.z, 0f));
    let _e745 = clip;
    let _e750 = eye;
    clip.z = ((0.6f * _e745.w) - (0.053f * max(0.025f, (length(_e750) - 1.4f))));
    let _e757 = clip;
    gl_Position = _e757;
    let _e758 = position_1;
    vLocal = _e758;
    let _e759 = delta;
    let _e760 = squash;
    vFromEye = (_e759 * _e760);
    let _e762 = inverseBasis;
    let _e763 = light;
    vSun = (_e762 * _e763);
    let _e765 = inverseBasis;
    let _e766 = delta;
    vObserver = (_e765 * -(_e766));
    let _e769 = inverseBasis;
    let _e770 = center;
    let _e772 = squash;
    vNadir = (_e769 * normalize((-(_e770) / _e772)));
    let _e776 = n;
    let _e777 = squash;
    let _e780 = light;
    sunAltitude = dot(normalize((_e776 * _e777)), _e780);
    let _e786 = r;
    let _e787 = r;
    horizon = -(sqrt(max(0f, (1f - (1f / (_e786 * _e787))))));
    let _e795 = horizon;
    let _e798 = horizon;
    let _e801 = sunAltitude;
    lit = smoothstep((_e795 - 0.025f), (_e798 + 0.027f), _e801);
    let _e804 = lit;
    let _e805 = seed;
    let _e806 = opacityScale;
    let _e807 = shadowOpacity;
    let _e810 = height;
    let _e815 = flare;
    vState = vec4<f32>(_e804, _e805, ((_e806 * _e807) * min(1f, (_e810 * 380f))), _e815);
    return;
}

fn main_1() {
    let _e52 = pv_uniforms;
    axisX = _e52.pv_axisX;
    let _e54 = pv_uniforms;
    axisY = _e54.pv_axisY;
    let _e56 = pv_uniforms;
    axisZ = _e56.pv_axisZ;
    let _e58 = pv_uniforms;
    eye = _e58.pv_eye;
    let _e60 = pv_uniforms;
    light = _e60.pv_light;
    let _e62 = pv_uniforms;
    flatten = _e62.pv_flatten;
    let _e64 = pv_uniforms;
    progress = _e64.pv_progress;
    let _e66 = pv_uniforms;
    novaAge = _e66.pv_novaAge;
    let _e68 = pv_uniforms;
    opacityScale = _e68.pv_opacityScale;
    let _e70 = pv_uniforms;
    shadowPass = _e70.pv_shadowPass;
    let _e72 = pv_uniforms;
    projectionMatrix = _e72.pv_projectionMatrix;
    let _e74 = pv_uniforms;
    viewMatrix = _e74.pv_viewMatrix;
    pv_main();
    let _e77 = gl_Position;
    let _e79 = gl_Position;
    gl_Position.z = ((_e77.z + _e79.w) * 0.5f);
    return;
}

@vertex
fn main(@location(0) source: vec4<f32>, @location(1) course: vec4<f32>, @location(2) life: vec4<f32>, @location(3) position: vec3<f32>) -> VertexOutput {
    source_1 = source;
    course_1 = course;
    life_1 = life;
    position_1 = position;
    main_1();
    let _e82 = vLocal;
    let _e84 = vFromEye;
    let _e86 = vSun;
    let _e88 = vObserver;
    let _e90 = vNadir;
    let _e92 = vState;
    let _e94 = gl_Position;
    return VertexOutput(_e82, _e84, _e86, _e88, _e90, _e92, _e94);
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
    pv_activity: f32,
    pv_exposure: f32,
}

struct FragmentOutput {
    @location(0) pv_fragColor: vec4<f32>,
}

var<private> eye: vec3<f32>;
var<private> progress: f32;
var<private> shadowPass: f32;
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

    let _e43 = vLocal_1;
    coord = abs(_e43);
    let _e46 = coord;
    let _e48 = coord;
    let _e51 = coord;
    let _e53 = coord;
    if ((_e46.x > _e48.y) && (_e51.x > _e53.z)) {
        local_1 = vec3<f32>(1f, 0f, 0f);
    } else {
        let _e61 = coord;
        let _e63 = coord;
        if (_e61.y > _e63.z) {
            local = vec3<f32>(0f, 1f, 0f);
        } else {
            local = vec3<f32>(0f, 0f, 1f);
        }
        let _e75 = local;
        local_1 = _e75;
    }
    let _e77 = local_1;
    face = _e77;
    let _e79 = vLocal_1;
    let _e81 = face;
    normal = (sign(_e79) * _e81);
    let _e84 = vLocal_1;
    let _e85 = fwidth(_e84);
    pixels = max(_e85, vec3(0.00001f));
    let _e91 = coord;
    let _e94 = face;
    let _e98 = pixels;
    d = (((vec3(1f) - _e91) + (_e94 * 64f)) / _e98);
    let _e101 = d;
    let _e103 = d;
    let _e105 = d;
    edge = clamp(min(_e101.x, min(_e103.y, _e105.z)), 0f, 6f);
    let _e113 = shadowPass;
    if (_e113 > 0.5f) {
        {
            let _e119 = vState_1;
            let _e125 = edge;
            pv_fragColor = vec4<f32>(0.02f, 0.015f, 0.025f, (_e119.z * (0.25f + (0.17f * smoothstep(0f, 2.3f, _e125)))));
            return;
        }
    }
    let _e131 = eye;
    let _e132 = vFromEye_1;
    let _e136 = vFromEye_1;
    let _e137 = vFromEye_1;
    f = clamp((-(dot(_e131, _e132)) / max(0.000001f, dot(_e136, _e137))), 0f, 1f);
    let _e145 = eye;
    let _e146 = f;
    let _e147 = vFromEye_1;
    closest = (_e145 + (_e146 * _e147));
    let _e151 = closest;
    let _e152 = closest;
    if (dot(_e151, _e152) < 1f) {
        discard;
    }
    let _e156 = vState_1;
    if (_e156.w > 0f) {
        {
            let _e160 = vState_1;
            incandescent = clamp(_e160.w, 0f, 1f);
            let _e172 = vState_1;
            let _e177 = activity;
            let _e181 = exposure;
            let _e182 = ((vec3<f32>(1f, 0.452f, 0.138f) * ((0.81f + (0.24f * _e172.y)) + (0.23f * _e177))) * _e181);
            let _e183 = vState_1;
            let _e185 = incandescent;
            pv_fragColor = vec4<f32>(_e182.x, _e182.y, _e182.z, (_e183.z * _e185));
            return;
        }
    }
    let _e191 = vObserver_1;
    viewDir = normalize(_e191);
    let _e194 = viewDir;
    let _e196 = normal;
    reflection = reflect(-(_e194), _e196);
    let _e199 = vState_1;
    seed = _e199.y;
    let _e202 = vState_1;
    lit = _e202.x;
    let _e205 = viewDir;
    let _e206 = normal;
    facing = clamp(dot(_e205, _e206), 0f, 1f);
    let _e212 = vSun_1;
    let _e213 = normal;
    let _e218 = lit;
    sun = (clamp(dot(_e212, _e213), 0f, 1f) * _e218);
    let _e222 = facing;
    fresnel = pow((1f - _e222), 3f);
    let _e229 = reflection;
    let _e230 = vNadir_1;
    ground = smoothstep(0.29f, 0.92f, dot(_e229, _e230));
    let _e234 = reflection;
    let _e235 = vSun_1;
    glint = clamp(dot(_e234, _e235), 0f, 1f);
    let _e257 = seed;
    rock = (vec3<f32>(0.009f, 0.013f, 0.022f) * (0.67f + (0.77f * _e257)));
    let _e262 = rock;
    let _e263 = ice;
    let _e266 = face;
    let _e271 = face;
    let _e278 = sun;
    rock = (_e262 + ((_e263 * ((0.014f + (0.127f * _e266.x)) + (0.067f * _e271.y))) * (0.18f + (0.82f * _e278))));
    let _e283 = rock;
    let _e284 = ice;
    let _e285 = fresnel;
    let _e289 = lit;
    rock = (_e283 + ((_e284 * _e285) * (0.033f + (0.069f * _e289))));
    let _e294 = rock;
    let _e299 = ground;
    let _e303 = lit;
    let _e309 = fresnel;
    rock = (_e294 + (((vec3<f32>(0.91f, 0.67f, 0.51f) * _e299) * (0.011f + (0.155f * _e303))) * (0.58f + (0.42f * _e309))));
    let _e314 = rock;
    let _e319 = lit;
    let _e322 = glint;
    let _e327 = glint;
    rock = (_e314 + ((vec3<f32>(1f, 0.88f, 0.74f) * _e319) * ((0.096f * pow(_e322, 19f)) + (0.52f * pow(_e327, 245f)))));
    let _e336 = reflection;
    let _e341 = reflection;
    let _e346 = vLocal_1;
    let _e351 = vLocal_1;
    sheen = clamp(((((0.42f + (0.24f * _e336.x)) + (0.25f * _e341.y)) + (0.39f * _e346.y)) + (0.086f * _e351.x)), 0f, 1f);
    let _e359 = seed;
    let _e361 = vLocal_1;
    let _e369 = pixels;
    let _e375 = textureSampleLevel(pv_randomMap_texture, pv_randomMap_sampler, (vec2(_e359) + (_e361.xy * vec2<f32>(0.125f, 0.63f))), log2(max(1f, (_e369.y * 161f))));
    grain = (_e375.x - 0.5f);
    let _e380 = rock;
    let _e381 = ice;
    let _e383 = sheen;
    let _e385 = sheen;
    let _e388 = grain;
    let _e394 = lit;
    rock = (_e380 + ((_e381 * (((0.093f * _e383) * _e385) + (0.009f * _e388))) * (0.28f + (0.72f * _e394))));
    let _e399 = rock;
    let _e400 = amber;
    let _e401 = face;
    let _e406 = sheen;
    let _e410 = sun;
    rock = (_e399 + (((_e400 * _e401.x) * (0.087f + (0.089f * _e406))) * _e410));
    let _e413 = pixels;
    let _e417 = pixels;
    let _e419 = pixels;
    footprint = max((_e413.x * 0.42f), max(_e417.y, (_e419.z * 0.094f)));
    let _e429 = footprint;
    resolved = (1f - smoothstep(0.038f, 0.41f, _e429));
    let _e435 = edge;
    let _e437 = edge;
    let _e440 = resolved;
    line = (exp(((-1.85f * _e435) * _e437)) * _e440);
    let _e443 = ice;
    let _e450 = sun;
    trim = mix((_e443 * 0.24f), vec3<f32>(1f, 0.875f, 0.69f), vec3(_e450));
    let _e454 = rock;
    let _e455 = line;
    let _e456 = trim;
    let _e459 = lit;
    let _e462 = activity;
    let _e470 = sheen;
    rock = (_e454 + (((_e455 * _e456) * (0.26f + (_e459 * (0.29f + (0.17f * _e462))))) * (0.51f + (0.91f * _e470))));
    let _e476 = vNadir_1;
    let _e477 = viewDir;
    limb = (1f - clamp(abs(dot(_e476, _e477)), 0f, 1f));
    let _e485 = rock;
    let _e486 = ice;
    let _e487 = amber;
    let _e488 = sun;
    let _e493 = limb;
    let _e497 = sun;
    let _e502 = resolved;
    let _e507 = lit;
    rock = (_e485 + (((mix(_e486, _e487, vec3(_e488)) * ((0.022f + (0.081f * _e493)) + (0.076f * _e497))) * (1f - _e502)) * (0.63f + (0.37f * _e507))));
    let _e514 = progress;
    fusion = smoothstep(0.68f, 0.94f, _e514);
    let _e517 = rock;
    let _e518 = amber;
    let _e519 = line;
    let _e522 = fusion;
    rock = (_e517 + ((_e518 * _e519) * (0.02f + (_e522 * 0.59f))));
    let _e528 = rock;
    let _e529 = exposure;
    let _e530 = (_e528 * _e529);
    let _e531 = vState_1;
    pv_fragColor = vec4<f32>(_e530.x, _e530.y, _e530.z, _e531.z);
    return;
}

fn main_1() {
    let _e43 = pv_uniforms;
    eye = _e43.pv_eye;
    let _e45 = pv_uniforms;
    progress = _e45.pv_progress;
    let _e47 = pv_uniforms;
    shadowPass = _e47.pv_shadowPass;
    let _e49 = pv_uniforms;
    activity = _e49.pv_activity;
    let _e51 = pv_uniforms;
    exposure = _e51.pv_exposure;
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
    let _e70 = pv_fragColor;
    return FragmentOutput(_e70);
}
`,attributes:[{name:`source`,type:`vec4`,size:4,location:0,columns:1},{name:`course`,type:`vec4`,size:4,location:1,columns:1},{name:`life`,type:`vec4`,size:4,location:2,columns:1},{name:`position`,type:`vec3`,size:3,location:3,columns:1}],uniforms:[{name:`axisX`,type:`vec3`,count:1,array:!1,offset:0,stride:12,columns:1,rows:3,kind:`float`},{name:`axisY`,type:`vec3`,count:1,array:!1,offset:16,stride:12,columns:1,rows:3,kind:`float`},{name:`axisZ`,type:`vec3`,count:1,array:!1,offset:32,stride:12,columns:1,rows:3,kind:`float`},{name:`eye`,type:`vec3`,count:1,array:!1,offset:48,stride:12,columns:1,rows:3,kind:`float`},{name:`light`,type:`vec3`,count:1,array:!1,offset:64,stride:12,columns:1,rows:3,kind:`float`},{name:`flatten`,type:`float`,count:1,array:!1,offset:76,stride:4,columns:1,rows:1,kind:`float`},{name:`progress`,type:`float`,count:1,array:!1,offset:80,stride:4,columns:1,rows:1,kind:`float`},{name:`novaAge`,type:`float`,count:1,array:!1,offset:84,stride:4,columns:1,rows:1,kind:`float`},{name:`opacityScale`,type:`float`,count:1,array:!1,offset:88,stride:4,columns:1,rows:1,kind:`float`},{name:`shadowPass`,type:`float`,count:1,array:!1,offset:92,stride:4,columns:1,rows:1,kind:`float`},{name:`projectionMatrix`,type:`mat4`,count:1,array:!1,offset:96,stride:64,columns:4,rows:4,kind:`float`},{name:`viewMatrix`,type:`mat4`,count:1,array:!1,offset:160,stride:64,columns:4,rows:4,kind:`float`},{name:`activity`,type:`float`,count:1,array:!1,offset:224,stride:4,columns:1,rows:1,kind:`float`},{name:`exposure`,type:`float`,count:1,array:!1,offset:228,stride:4,columns:1,rows:1,kind:`float`}],uniformByteLength:240,textures:[{name:`randomMap`,type:`sampler2D`,textureBinding:1,samplerBinding:2,vertex:!1,fragment:!0,samplerVertex:!1,samplerFragment:!0}],points:!1};export{e as default};