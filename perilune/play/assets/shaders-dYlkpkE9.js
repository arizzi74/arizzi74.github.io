var e=`// Fixed galactic density plate. A radial shear stretches the cloud noise
// along the same winding law that spaces the individual stellar systems.
varying vec2 coord;
uniform sampler2D randomField;
float fog(vec2 p){
 vec2 a=floor(p),b=fract(p);
 return texture2D(randomField,(a+.5+b*b*(3.-2.*b))/256.).r;
}
float turbulent(vec2 p){
 float s=.51,v=0.;
 for(int i=0;i<7;i++){
  v+=s*fog(p);
  p=mat2(1.63,1.31,-1.31,1.63)*p+vec2(4.2,-1.7);
  s*=.51;
 }
 return v;
}
float sq(float p){return p*p;}
void main(){
 vec2 p=(coord-.5)*111.;
 float r=length(p);
 float angle=atan(p.y,p.x);
 float twist=.46+3.68*log(max(.45,r/9.2))+.09*sin(r*.39);
 float arm=angle-twist;
 vec2 q=vec2(cos(arm),sin(arm))*r;
 float a=turbulent(.32*q+vec2(.17,4.0));
 float b=turbulent(.73*p+vec2(a*2.7,a*.73));
 float g=turbulent(q*1.36+p*.42+vec2(a*.66,b*1.5));
 float grain=turbulent(p*7.9+vec2(2.4*g,2.1*b));
 float phase=arm+.157*(a-.5)+.26*(b-.5)+.077*(g-.5)+.058*sin(angle*3.+r*.32);
 float h=sin(phase*2.);
 float strength=.72+.28*cos(phase*2.);
 float onset=smoothstep(5.5,12.,r);
 float edge=1.-smoothstep(42.,52.8,r+4.*(b-.5)+1.4*(g-.5));
 float band=exp(-sq(3.12*h))*onset;
 float lane=exp(-sq(8.7*sin(phase*2.-.154)))*onset;
 float spur=exp(-sq((p.x-26.-.16*p.y+.87*(a-.5))/1.3)-sq(p.y/6.8));
 float armWeight=strength*band+.48*spur;
 float wide=exp(-sq(1.35*h))*onset*strength+.15*spur;
 float structure=max(0.,2.05*a+1.66*b+.74*g+.47*grain-1.6);
 float density=(.11+.53*wide+.79*armWeight)*structure*exp(-r*.027);
 vec3 old=vec3(.98,.65,.38)*exp(-r*.094)*(.76+.31*a);
 vec3 sheen=mix(vec3(.48,.41,1.36),vec3(.48,.97,1.44),smoothstep(.2,.8,g));
 vec3 radiance=sheen*density+.45*vec3(.71,.64,.85)*armWeight*exp(-r*.022)*(.5+grain);
 float bright=pow(max(0.,1.54*g+.73*b+grain*.39-.7),3.);
 radiance+=vec3(.53,.68,1.)*armWeight*exp(-r*.026)*bright;
 float hii=smoothstep(.57,.84,.48*a+.35*b+.17*grain)*pow(g*1.62,3.);
 radiance+=vec3(1.38,.165,.49)*armWeight*hii*1.14;
 float dust=clamp(.065+.48*lane+.33*wide+.58*(.75-g)+.3*(.5-b),0.,1.);
 vec3 medium=vec3(.14,.20,.4)+.48*vec3(.63,.56,.94)*wide;
 vec3 barP=vec3(dot(p,vec2(.896,.444)),dot(p,vec2(-.444,.896)),0.);
 float bar=exp(-sq(barP.x*.112)-sq(barP.y*.36));
 #ifdef SKY_VOLUME
 // Intrinsic surface light for a sight line inside the disk. In this
 // pass the 3D integrator adds the bulge and applies dust extinction.
 vec3 source=old+.32*medium*exp(-r*.028)+radiance;
 source*=1.+.27*(grain-.58);
 gl_FragColor=vec4(sqrt(clamp(source*.68*edge,0.,1.)),dust*edge);
 #else
 vec3 c=old+.47*medium*exp(-r*.028)+radiance+bar*vec3(.86,.61,.41);
 c*=1.+.27*(grain-.58);
 c*=exp(-vec3(1.7,2.1,2.9)*dust*dust);
 gl_FragColor=vec4(clamp(c*edge,0.,1.),dust*edge);
 #endif
}
`,t=`varying vec2 coord;
uniform sampler2D plate;
uniform sampler2D randomField;
uniform vec3 eye;
uniform mat3 rays;
uniform float proximity;
uniform float field;
float sq(float x){return x*x;}
vec3 background(vec3 ray){
 vec3 a=abs(ray);
 vec2 face=a.x>a.z&&a.x>a.y?ray.yz/a.x:a.y>a.z?ray.xz/a.y:ray.xy/a.z;
 vec2 sidereal=face*225.;
 vec2 f=fract(sidereal)-.5;
 float j=texture2D(randomField,(floor(sidereal)+.5)/256.).r;
 float star=smoothstep(.966,1.,j)*exp(-dot(f,f)*104.);
 return vec3(.38,.47,.68)*star+.004*j;
}
void main(){
 vec3 ray=normalize(rays*vec3(coord*2.-1.,1.));
 vec3 c=vec3(.008,.015,.033)+background(ray);
 vec3 light=vec3(0.);
 float absorption=0.;
 float tilt=abs(ray.y);
 // Multiple depth slices preserve parallax at an oblique angle. Foreground
 // dust absorbs proportionally more blue light from the central bulge.
 for(int i=-3;i<=3;i++){
  float h=-sign(ray.y)*float(i)*.27;
  float t=(h-eye.y)/(abs(ray.y)<1.e-6?1.e-6:ray.y);
  vec2 p=(eye.xz+ray.xz*t)/111.+.5;
  float inView=step(.0,t)*step(max(abs(p.x-.5),abs(p.y-.5)),.498);
#ifdef PERILUNE_NATIVE
  p.y=1.-p.y;
#endif
  vec4 sheet=texture2D(plate,p);
  float nearClip=smoothstep(.4,4.,t);
  float w=exp(-sq(float(i)*.56))*.319*inView*nearClip;
  light+=w*sheet.rgb;
  absorption+=sheet.a*w;
 }
 light*=1.+.52*pow(1.-tilt,2.);
 // Distance to the ray through the triaxial bulge, measured in kly.
 vec3 p=eye+ray*max(-dot(eye,ray),0.);
 float r=length(p);
 float ell=length(p*vec3(1.,1.9,1.));
 vec3 core=vec3(1.,.675,.398)*1.3*exp(-ell*.29)+vec3(1.,.83,.57)*1.6*exp(-r*.61)+vec3(1.03,.96,.8)*2.1*exp(-r*1.45);
 core+=vec3(.39,.19,.085)*exp(-sq(ell*.087));
 core*=exp(-vec3(.88,1.08,1.34)*absorption*absorption);
 float fade=mix(1.,.26,proximity)*field;
 c+=fade*(light*1.17+core);
 c*=1.-.33*dot(coord-.5,coord-.5);
 gl_FragColor=vec4(1.-exp(-c),1.);
}
`,n=`varying vec3 worldN;
varying vec2 coord;
uniform vec3 sunlight;
uniform float eclipse;
uniform float kind;
uniform sampler2D surface;
uniform sampler2D clouds;
uniform sampler2D noiseMap;
uniform float spin;
uniform vec3 eye;
uniform bool rock;

float grain(vec2 q){
 vec2 a=floor(q),p=fract(q);
 return textureLod(noiseMap,(a+p*p*(3.-2.*p)+.5)/256.,0.).r;
}
void main(){
 vec3 n=normalize(worldN),v=normalize(eye);
 float day=dot(n,sunlight),limb=1.-clamp(dot(n,v),0.,1.);
 vec2 uv=coord+vec2(spin,0.);
 vec3 albedo=texture2D(surface,uv).rgb;
 float atm=0.;
 if(rock){
  float g=.58*grain(coord*29.)+.28*grain(coord*65.)+.14*grain(coord*134.);
  albedo=vec3(.69,.58,.48)*(.34+g)+.23*(grain(coord*391.)-.5);
 }else if(kind==1.){
  float cloudsMask=texture2D(clouds,uv+vec2(spin*.22,0.)).r;
  albedo=mix(albedo*vec3(1.,1.05,1.12),vec3(.91,.947,.96),.87*cloudsMask);
  albedo+=vec3(.66,.7,.8)*pow(max(0.,dot(n,normalize(sunlight+v))),126.)*
    smoothstep(.02,.25,albedo.b-albedo.r);
  atm=1.;
 }else if(kind==2.){
  albedo*=vec3(.98,.94,.87);
  atm=.52;
 }else if(kind==3.){
  float bands=grain(vec2(coord.y*128.,.62))+.25*grain(coord*581.);
  albedo=vec3(.89,.73,.51)*(.78+.36*bands);
  atm=.64;
 }
 vec3 direct=vec3(1.,.98,.93)*pow(max(0.,day),.64)*1.01;
 vec3 ambient=rock?vec3(.086,.112,.147):vec3(.123,.172,.252);
 if(!rock&&kind==2.)ambient+=vec3(.12,.106,.08)*(1.-smoothstep(-.4,.51,day));
 vec3 light=albedo*(ambient+direct*(1.-eclipse));
 vec3 haze=kind==1.?vec3(.14,.55,1.1):vec3(1.,.75,.52);
 float air=atm*(.26*pow(limb,2.4)+.79*pow(limb,9.1));
 light+=haze*air*(.21+smoothstep(-.4,.74,day))*(1.-eclipse);
 light+=vec3(.12,.2,.26)*pow(limb,6.)*(1.-eclipse);
 gl_FragColor=vec4(max(light,vec3(.003,.004,.012)),1.);
}
`,r=`varying vec3 localPos;
varying vec3 outward;
varying vec3 worldPos;
varying float ao;
uniform sampler2D rocks;
uniform vec3 sun;
uniform float icy;
uniform float opacity;
uniform float lit;
uniform float shadowPass;
uniform mat4 shadowClip;
uniform sampler2D shadowMapTex;
float visibility(vec3 point,float angle){
 if(shadowPass<.5)return 1.;
 vec3 shadow=(shadowClip*vec4(point,1.)).xyz*.5+.5;
#ifdef PERILUNE_NATIVE
 shadow.y=1.-shadow.y;
#endif
 float value=0.;
 float offset=.00059+.00106*(1.-angle);
 for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
  float depth=texture2D(shadowMapTex,shadow.xy+vec2(float(i),float(j))/1024.).r;
  value+=step(shadow.z-offset,depth);
 }
 return value/9.;
}

vec4 grit(vec3 p){
 vec3 i=floor(p),d=fract(p);
 d=d*d*(3.-2.*d);
 vec2 uv=(i.xy+vec2(73.,29.)*i.z+d.xy+.5)/256.;
 return mix(textureLod(rocks,uv,0.),textureLod(rocks,uv+vec2(73.,29.)/256.,0.),d.z);
}
void main(){
 vec3 n=normalize(outward);
 vec3 a=normalize(cross(dFdx(worldPos),dFdy(worldPos)));
 vec3 p=localPos;
 vec4 low=grit(p*14.25);
 vec4 medium=grit(p*53.76+low.xyz*2.7);
 vec4 grass=grit(p*141.67+medium.yzx*1.3);
 vec4 grain=grit(p*353.82);
 vec4 dust=grit(p*713.36);
 float layer=sin((p.y+.12*p.x+.056*p.z+low.z*.041)*106.);
 float cliff=smoothstep(.15,.83,low.x+.41*medium.w-.186);
 float cracks=exp(-72.*abs(low.w+.1*medium.w-.493));
 float bed=low.y*.39+medium.y*.23+grass.x*.183+grain.x*.125+dust.x*.072;
 float height=.008*medium.x+.0036*grass.z+.00175*grain.z+.00096*dust.z+.0013*low.x+.0004*layer;
 vec3 dpdx=dFdx(localPos),dpdy=dFdy(localPos);
 vec3 dx=dFdx(worldPos),dy=dFdy(worldPos);
 vec3 left=cross(dy,n),right=cross(n,dx);
 vec3 slope=left*dFdx(height)+right*dFdy(height);
 vec3 bump=slope*length(dx)/max(.0000001,abs(dot(dx,left))*length(dpdx));
 float fade=1.-smoothstep(.005,.04,max(length(dpdx),length(dpdy)));
 n=normalize(mix(n,a,.23)-bump*(.048+.205*cliff)*fade);
 float facing=dot(n,sun);
 float direct=smoothstep(-.19,.25,dot(normalize(outward),sun))*visibility(worldPos,max(0.,facing));
 vec3 eye=normalize(cameraPosition-worldPos);
 vec3 rust=mix(vec3(.497,.422,.367),vec3(.788,.743,.691),cliff);
 vec3 carbon=mix(vec3(.408,.419,.43),vec3(.828,.791,.753),cliff);
 vec3 c=mix(rust,carbon,icy);
 c*=.52+bed*.82+.027*layer-.2*cracks;
 c=mix(c,vec3(.567,.565,.553)*(.671+bed*.48+.061*layer-.17*cracks),icy*.92);
 float sheen=pow(max(0.,dot(n,normalize(sun+eye))),10.);
 float exposed=smoothstep(.03,.422,medium.x+low.y*.65-.412);
 float gap=1.-smoothstep(.22,.42,dust.x+grain.w*.3);
 c*=1.-icy*.34*gap*exposed;
 vec3 light=vec3(.044,.067,.096)+vec3(1.,.959,.86)*pow(max(0.,facing),.81)*direct*lit*1.16;
 c=c*light*ao+.052*sheen*direct*lit;
 c+=.045*vec3(.79,.858,.96)*pow(1.-clamp(dot(n,eye),0.,1.),5.)*(.25+direct);
 gl_FragColor=vec4(c,opacity);
}
`,i=`// Fixed sky in the same inertial reference frame as the main flight camera.
uniform sampler2D milkyway;
uniform mat3 toICRF;
uniform mat3 lensFrame;
uniform vec3 viewer;
uniform float angleScale;
uniform vec2 viewShift;
vec3 cameraRay(vec2 uv){return normalize(lensFrame*vec3((uv+viewShift)*angleScale,-1.));}
vec3 skyLight(vec3 ray){
 vec3 rd=toICRF*ray;
 vec3 d=vec3(rd.x,-rd.z,rd.y);
 vec3 gal=vec3(dot(d,vec3(-.05487556,-.87343709,-.48383502)),
  dot(d,vec3(.49410943,-.44482963,.74698224)),
  dot(d,vec3(-.86766615,-.19807637,.45598378)));
 vec2 uv=vec2(.5-atan(gal.y,gal.x)*.15915494,.5+asin(clamp(gal.z,-1.,1.))*.318309886);
 vec2 du=dFdx(uv),dv=dFdy(uv);du.x-=round(du.x);dv.x-=round(dv.x);
 vec3 sky=textureGrad(milkyway,uv,du,dv).rgb;
 // Faint synthetic stars on a fixed sphere. Blend two stereographic
 // coordinate patches away from the pole to avoid seam and pole artifacts.
 vec3 c=vec3(.003,.007,.02)+max(vec3(0.),sky-.033)*vec3(.37,.45,.57);
 for(int i=0;i<2;++i){
  float lat=gal.z*(i==0?1.:-1.);
  vec2 p=gal.xy/max(.43,1.+lat)+float(i)*12.341;
  float blend=smoothstep(-.44,.44,lat);
  vec3 s=sparkle(p*118.+14.38,.65,.82)*.84;
  s+=sparkle(p*52.7+45.29,.83,1.31)*1.47;
  s+=sparkle(p*17.16+1.93,.89,2.)*2.7;
  c+=s*blend;
 }
 return c;
}
`,a=`// Front-to-back radiative transfer through a bounded gas volume. Each
// camera samples the same static 3D field, including the interior.
uniform highp sampler3D vapor;
vec4 rnd3(vec3 p){
 return textureLod(vapor,(p+.5)/64.,0.);
}
const mat3 twist=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
vec4 billow(vec3 p){
 vec4 n=rnd3(p);p=twist*p*2.037+11.7;
 n+=rnd3(p)*.565;p=twist*p*2.051+13.8;
 n+=rnd3(p)*.327;p=twist*p*2.016+37.8;
 n+=rnd3(p)*.189;p=twist*p*2.039+8.23;
 n+=rnd3(p)*.109;
 return n*.45662;
}
float sq(float x){return x*x;}
vec3 hotStar(vec3 ray,vec3 pt,float size,vec3 tint){
 vec3 d=pt-viewer;
 float r=length(d);
 d/=max(.001,r);
 vec2 p=vec2(dot(ray-d,lensFrame[0]),dot(ray-d,lensFrame[1]))/size;
 float m=length(p);
 float beam=exp(-m*15.)+3.*exp(-m*128.)+8.*exp(-m*345.);
 beam+=.31*exp(-abs(p.x)*4.-abs(p.y)*881.)+.35*exp(-abs(p.y)*4.-abs(p.x)*856.);
 return tint*beam/(.38+.21*r*r)*smoothstep(.76,1.,dot(ray,d));
}
#if CLOUD == 0
// Ionized hydrogen, reflection nebulosity and a partly evacuated blister.
vec4 sampleMatter(vec3 p){
 vec3 q=p;
 q.xy=turn(-.47)*p.xy;
 q.y+=q.x*.12;
 vec4 low=billow(q*2.+7.23);
 vec4 s=billow(q*10.8+(low.xyz-.5)*2.87+9.);
 vec3 loc=q+(low.xyz-.5)*.49+(s.yzx-.5)*.082;
 float r=length(loc*vec3(.83,1.,1.15));
 float u=length(loc.xy);
 float n=low.w+.51*s.y-.754;
 float shape=1.-smoothstep(.64,1.52,r);
 float wave=abs(r-.61+.25*loc.y+.219*n+.23*loc.z);
 float wall=exp(-wave*23.);
 float beam=exp(-8.*u)*exp(-.65*r);
 float hot=exp(-r*3.1);
 float m=smoothstep(-.19,.25,n);
 float h=shape*mix(.19,1.6,m);
 float front=exp(-22.*abs(loc.y+.31+loc.x*.13+n*.5))*exp(-5.*abs(loc.z-.19));
 float dust=smoothstep(.27,.53,low.x+.59*s.x-.523)*smoothstep(-.39,.42,loc.z);
 float band=smoothstep(.0,.37,n+.09)*exp(-6.*abs(loc.y+.11-loc.x*.56))*smoothstep(-.14,.28,loc.z);
 float dark=(8.9*dust+16.*band)*smoothstep(.0,.54,u);
 vec3 hydrogen=mix(vec3(.41,.058,.103),vec3(1.69,.325,.364),m);
 vec3 dustGlow=vec3(.49,.206,.37)+vec3(.724,.357,.35)*m;
 vec3 reflection=vec3(.39,.964,1.56);
 vec3 gas=mix(hydrogen,dustGlow,sat(.5+low.z-.79*low.x));
 gas=mix(gas,reflection,smoothstep(.12,.80,hot+.21*beam)*(.82+.7*(s.x-.48)));
 vec3 emit=h*(gas*(.27+.79*wall+1.52*hot)+vec3(.8,.21,.115)*(front*3.+wall*1.1));
 emit+=shape*(vec3(.66,.49,.82)*hot*.48+vec3(.4,.72,1.01)*beam*1.72);
 emit+=vec3(.51,.83,1.17)*exp(-13.*length(loc-vec3(-.72,.38,-.16)))*8.;
 float ridge=exp(-71.*abs(low.y+.42*s.x-.691));
 float plume=exp(-6.*abs(loc.z+.173+.123*n));
 emit+=vec3(.79,.176,.088)*shape*plume*(.21+wall*3.2)*(.51+ridge*3.2);
 float taper=1.-smoothstep(1.19,1.482,length(p));
 return vec4(emit*taper,(shape*(dark+.35)+h*.24)*taper);
}
#elif CLOUD == 1
// Molecular pillars, their dust cores and the photoevaporating rims.
float finger(vec3 p,vec2 offset,float height,float width,float lean){
 vec3 d=p;
 d.xz-=offset;
 d.y-=height;
 d.x+=d.y*lean;
 d.z-=d.y*.07;
 float w=width*(.72+.29*smoothstep(-.36,-.023,d.y)+.65*smoothstep(.84,1.55,-d.y));
 return length(vec3(d.x,max(d.y,0.),d.z))-w;
}
vec4 sampleMatter(vec3 p){
 vec4 low=billow(p*2.63+28.6);
 vec4 hi=billow(p*12.01+low.xyz*2.43);
 vec3 q=p+(low.xyz-.5)*.354+(hi.xyz-.5)*.148;
 float a=finger(q,vec2(-.52,-.13),.71,.221,.28);
 float b=finger(q,vec2(.052,.15),.19,.168,.294);
 float c=finger(q,vec2(.51,-.14),-.13,.136,.224);
 float inner=min(a,min(b,c));
 inner=min(inner,finger(q,vec2(-.545,-.12),.916,.049,.46));
 inner=min(inner,finger(q,vec2(-.735,-.069),.803,.054,.31));
 inner=min(inner,finger(q,vec2(-.051,.109),.38,.042,.38));
 inner=min(inner,finger(q,vec2(.457,-.19),-.024,.053,.26));
 inner=min(inner,.95+q.y+.22*q.x+.15*(hi.x-.5));
 float taper=1.-smoothstep(1.13,1.49,length(p));
 float core=1.-smoothstep(-.035,.037,inner);
 float noise=.44*low.w+.56*hi.a;
 float cloud=smoothstep(.27,.79,noise);
 float strand=exp(-44.*abs(inner-.019));
 float shine=smoothstep(.25,.68,low.x+.29*hi.y-.089*q.y);
 float torch=exp(-3.3*length(q-vec3(-.77,.84,.42)));
 float mist=.37+.68*cloud;
 float halo=exp(-6.3*max(0.,inner))*(.31+1.46*cloud);
 vec3 teal=mix(vec3(.061,.32,.54),vec3(.36,1.13,1.12),cloud);
 vec3 orange=mix(vec3(.6,.103,.015),vec3(2.17,1.09,.24),shine);
 vec3 amber=vec3(.68,.28,.036);
 vec3 excited=vec3(.99,.78,.28);
 vec3 plume=(.23+.72*noise)*teal*(.26+.56*mist)*(.43+.61*smoothstep(-.47,.13,-p.z));
 plume+=mix(amber,excited,shine)*(.68*halo+7.86*strand)*(.28+.95*shine+.62*torch);
 vec3 emit=mix(plume,orange*(.28+1.2*cloud+.13*strand),core);
 emit+=vec3(1.32,1.44,.87)*torch*.41;
 float absorb=.39+mist*.28+core*(13.+19.*cloud);
 return vec4(emit*taper,absorb*taper);
}
#else
// Shock filaments surrounding the pulsar's synchrotron-emitting bubble.
vec4 sampleMatter(vec3 p){
 vec3 q=p;
 q.xy=turn(-.57)*q.xy;
 vec4 low=billow(q*2.8+9.);
 vec4 hi=billow(q*11.1+low.xyz*2.37);
 float n=low.x+.381*hi.z-.689;
 float r=length(q*vec3(.943,1.22,1.17));
 float shock=exp(-sq((r-.895+.38*n)*7.08));
 float web=abs(low.z+.44*hi.x-.701);
 float fiber=exp(-web*54.)+.67*exp(-83.*abs(hi.y+.51*low.x-.717));
 float knots=max(0.,hi.w+low.y-.82);
 float veil=exp(-sq(3.83*(r-.844)))*sat(.36+2.6*n);
 float hot=exp(-3.7*r*r);
 float wind=exp(-7.3*r);
 float axis=length(q.xz),polar=abs(q.y);
 float jet=exp(-axis*47.)*exp(-polar*4.2);
 float ring=exp(-abs(polar+.03*n)*47.)*(exp(-abs(axis-.18)*58.)+.62*exp(-abs(axis-.31)*51.));
 float shell=shock*(.012+.31*knots+fiber*(.27+2.42*knots));
 vec3 rusty=mix(vec3(2.9,.55,.16),vec3(2.42,1.35,.52),sat(knots*2.4));
 vec3 oxygen=vec3(.161,.801,1.26);
 vec3 cyan=mix(vec3(.17,.33,.79),vec3(.48,1.,1.34),hi.x);
 vec3 emit=(shell*rusty*(1.09+.36*hi.a)+oxygen*veil*(.29+fiber*.78));
 emit+=cyan*(hot*(.23+.46*hi.z+1.21*fiber*knots)+wind*1.42+jet*4.7+ring*3.8);
 return vec4(emit,.193*hot+shock*(.31+knots*1.31));
}
#endif
vec3 journey(vec2 uv){
 vec3 ray=cameraRay(uv);
 vec3 sky=skyLight(ray);
 vec3 light=vec3(0.);
 float range;
#if CLOUD == 0
 const vec3 blue=vec3(.74,.87,1.27),gold=vec3(1.1,.9,.647);
 light+=hotStar(ray,vec3(.0,.014,-.019),.8,blue);
 light+=hotStar(ray,vec3(.051,-.017,.041),.75,gold);
 light+=hotStar(ray,vec3(-.046,-.017,.032),.42,blue);
 light+=hotStar(ray,vec3(-.008,-.064,-.037),.43,gold);
 light+=hotStar(ray,vec3(-.68,.37,-.13),.81,blue);
 range=length(viewer);
#elif CLOUD == 1
 light+=hotStar(ray,vec3(-.873,.928,.46),1.01,vec3(.78,1.09,1.23));
 light+=hotStar(ray,vec3(.218,.59,.22),.71,vec3(1.16,.94,.653));
 light+=hotStar(ray,vec3(.398,.27,.12),.58,vec3(.81,1.,1.32));
 range=length(viewer-vec3(-.3,.51,.36));
#else
 light+=hotStar(ray,vec3(0.),.74,vec3(.69,1.01,1.4));
 range=length(viewer);
#endif
 float b=dot(viewer,ray);
 float det=b*b+2.25-dot(viewer,viewer);
 float transmission=1.,spark=1.;
 vec3 lit=vec3(0.);
 if(det>0.){
  float edge=sqrt(det);
  float nearT=max(0.,-b-edge),farT=-b+edge;
  if(farT>nearT){
   int count=quality>.5?56:36;
   float stepT=(farT-nearT)/float(count);
   float depth=nearT+(.424+.152*rng(gl_FragCoord.xy).b)*stepT;
   for(int i=0;i<56;++i){
    if(i>=count||transmission<.014)break;
    vec3 loc=viewer+depth*ray;
    vec4 gas=sampleMatter(loc);
    float ext=exp(-gas.a*stepT);
    lit+=transmission*gas.rgb*stepT*sqrt(ext);
    transmission*=ext;
    if(depth<range)spark=transmission;
    depth+=stepT;
   }
  }
 }
 vec3 color=lit+transmission*sky+light*spark;
#if CLOUD == 0
 color+=.31*sky*(1.-transmission);
#endif
 return 1.-exp(-color*1.36);
}
`,o=`varying vec2 uvScreen;
uniform float aspect;
uniform float scale;
uniform float t;
uniform float phase;
uniform float quality;
uniform float other;
uniform float quiet;
uniform vec2 orbit;
uniform vec4 beacon;
uniform sampler2D solNoise;
uniform vec3 solActivity;
uniform float solPhase;

float sat(float v){return clamp(v,0.,1.);}
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec4 rng(vec2 p){return textureLod(solNoise,(floor(p)+.5)/256.,0.);}
float grain(vec2 p){
 vec2 a=floor(p),f=fract(p);
 return textureLod(solNoise,(a+f*f*(3.-2.*f)+.5)/256.,0.).g;
}
float field(vec2 p){
 mat2 q=mat2(1.59,1.26,-1.26,1.59);
 float a=grain(p);
 p=q*p+14.3;a+=.51*grain(p);
 p=q*p+61.3;a+=.26*grain(p);
 p=q*p+37.8;a+=.13*grain(p);
 return (a+.07*grain(q*p+4.7))*.507;
}
float value3(vec3 p){
 vec3 a=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec2 uv=(a.xy+a.z*vec2(37.,17.)+f.xy+.5)/256.;
 return mix(textureLod(solNoise,uv,0.).b,textureLod(solNoise,uv+vec2(37.,17.)/256.,0.).b,f.z);
}
float fog(vec3 p){
 const mat3 m=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
 float a=value3(p);p=m*p*2.013+27.1;
 a+=.51*value3(p);p=m*p*2.018+43.1;
 a+=.26*value3(p);p=m*p*2.023+38.5;
 return (a+.13*value3(p))*.527;
}
vec3 sparkle(vec2 p,float cut,float scale){
 vec4 k=rng(p);
 float hit=smoothstep(cut,1.,k.x);
 vec2 o=(fract(p)-.14-k.yz*.72)*scale;
 float d=dot(o,o);
 float bloom=exp(-d*177.)+.08*exp(-d*25.);
 vec3 tint=mix(vec3(.48,.66,1.),vec3(1.,.74,.47),k.w);
 return tint*bloom*hit;
}
vec3 stars(vec2 p){
 p+=orbit*.075;
 vec3 col=vec3(.004,.009,.023);
 vec2 sk=turn(.39)*p;
 float dust=field(sk*vec2(2.4,6.1)+12.);
 float arm=exp(-abs(sk.y+.3+.38*(dust-.5))*3.);
 col+=arm*pow(dust,3.)*vec3(.118,.17,.285);
 col+=sparkle(p*61.+16.3,.73,.92)*.55;
 col+=sparkle(p*31.4+84.7,.89,1.22)*1.22;
 col+=sparkle(p*9.8+3.,.94,1.82)*1.73;
 return col;
}
vec3 glare(vec2 d,float power,vec3 color){
 float r=length(d);
 return color*power*(.4*exp(-r*6.4)+.59*exp(-r*31.)+1.6*exp(-r*83.)+
  .152*exp(-abs(d.x)*2.8-abs(d.y)*266.)+.12*exp(-r*9.-min(abs(d.x),abs(d.y))*76.));
}
// MODULE
void main(){
 vec2 uv=uvScreen*vec2(aspect,1.);
 vec2 p=uv/max(.15,scale);
 vec3 c=stars(uv);
 if(beacon.w>.0001){
  float d=length(uv-beacon.xy);
  c+=glare(uv-beacon.xy,beacon.w,vec3(1.,.91,.73));
  c+=vec3(1.7,1.56,1.36)*(1.-smoothstep(.85,1.07,d/max(.0001,beacon.z)))*beacon.w;
 }
 // SCENE
 c+=(rng(gl_FragCoord.xy).w-.5)/295.;
 gl_FragColor=vec4(max(c,vec3(0.)),1.);
}
`,s=`// The observing ray and the event source are both represented in the
// Sun's co-rotating frame. Distances below are measured in solar radii.
uniform sampler2D solNoise;
uniform vec3 solActivity;
uniform float solPhase;
const vec3 activePole=vec3(.935111,.304834,.180363);
vec4 granulation(vec3 p){
 vec3 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec2 a=(i.xy+i.z*vec2(37.,17.)+f.xy+.5)/256.;
 return mix(textureLod(solNoise,a,0.),textureLod(solNoise,a+vec2(37.,17.)/256.,0.),f.z);
}
vec3 solarDisk(vec3 n,float mu,float pixel,vec3 flow){
 // A changing surface veil above the co-rotating magnetic structure.
 vec4 network=granulation(7.37*n+flow*.141);
 vec3 whorl=network.xyz-.5;
 vec4 region=granulation(19.*n+whorl*2.7+flow*.18);
 vec4 plume=granulation(47.55*n+whorl*4.8+region.yzx*1.72+flow*.22);
 vec4 cell=granulation(137.*n+whorl*7.+plume.xyz*1.39+flow*.79);
 float fine=1.-smoothstep(.001,.007,pixel);
 float detail=1.-smoothstep(.003,.038,pixel);
 float grain=cell.x-.5;
 if(fine>0.)grain+=fine*.83*(granulation(435.*n+cell.xyz*1.3+flow*1.21).y-.5);
 float belt=1.-smoothstep(.28,.65,abs(n.y));
 float activity=network.a*.36+region.x*.44+plume.w*.2;
 float spot=smoothstep(.727,.794,activity)*belt;
 float penumbra=smoothstep(.656,.757,activity)*belt;
 float field=abs(plume.z+.24*cell.y-.574);
 float arc=exp(-19.*field)*smoothstep(.481,.797,region.y);
 float heat=.47+.117*(network.x-.5)+.172*(region.x-.5)
  +detail*(.238*(plume.y-.5)+.133*grain+.117*arc-.427*spot-.116*penumbra);
 vec3 c=mix(vec3(.238,.021,.007),vec3(.981,.307,.041),smoothstep(.041,.47,heat));
 c=mix(c,vec3(1.19,.843,.394),smoothstep(.389,.786,heat));
 c*=(.673+.423*mu);
 c+=vec3(.853,.289,.073)*arc*detail*.52;
 float d=distance(n,activePole);
 c+=vec3(1.15,.539,.115)*(.3+solActivity.x)*exp(-9.2*d)*(1.+2.9*plume.x);
 return c;
}
vec3 solarLoops(vec3 ray,vec3 closest,float start,float end,float pixel,vec3 flow){
 if(pixel>.094)return vec3(0.);
 vec3 arcs=vec3(0.);
 for(int i=0;i<6;i++){
  float id=float(i);
  float phase=id*2.414;
  vec3 radial=i==0?activePole:normalize(vec3(cos(phase),.38*cos(phase*1.61),sin(phase)));
  if(i==5)radial=normalize(activePole+vec3(-.018,.043,.039));
  vec3 east=normalize(cross(radial,vec3(0.,1.,0.)));
  vec3 axis=normalize(cross(east,radial)+east*.43*cos(phase*5.73));
  vec3 side=cross(axis,radial);
  float facing=dot(ray,side);
  if(abs(facing)<.047)continue;
  float t=-dot(closest,side)/facing;
  if(t<start||t>end)continue;
  vec3 p=closest+t*ray;
  float h=dot(p,radial)-.977;
  float width=i==0?.167:i==5?.119:.079+.019*cos(phase);
  float power=i==0?.482+1.12*solActivity.x:i==5?.331+.94*solActivity.x:.244+.21*flow.x;
  vec2 q=vec2(dot(p,axis)/width,h/(width*(.845+.57*power)));
  float r=length(q);
  if(h<0.||r>1.55)continue;
  vec4 a=granulation(p*43.+flow*.47);
  vec4 b=granulation(p*107.+flow*.71+a.w*1.4);
  float radius=r+.057*(b.y-.5)+.092*(a.x-.5);
  float w=max(.025,1.14*pixel/width);
  vec3 edges=abs(radius-vec3(.974,.918,.809)-.069*(a.zxy-.5));
  vec3 shells=exp(-edges*edges/(w*w));
  float strands=dot(shells,vec3(.84,.5,.385))*min(1.,.049/w);
  float sheath=exp(-6.48*abs(radius-.951));
  vec3 color=mix(vec3(1.,.216,.025),vec3(1.16,.632,.19),a.y);
  arcs+=color*power*smoothstep(.047,.285,abs(facing))*(.48+b.w)*
   (strands+.572*sheath+.72*exp(-h*31.));
 }
 return arcs;
}
vec3 ejectaShell(vec3 ray,vec3 closest,float start,float end,vec3 flow){
 if(solActivity.y<=.0001)return vec3(0.);
 float size=.24+5.25*solActivity.z;
 vec3 center=activePole*(.925+.59*size);
 // A hollow, roughly ellipsoidal front. Reject any part of the shell
 // that lies behind the near photosphere or behind the camera.
 vec3 p=closest-center;
 vec3 d=ray+.38*ray.z*vec3(0.,0.,1.);
 vec3 origin=p+.38*p.z*vec3(0.,0.,1.);
 float rate=dot(d,d);
 float t=-dot(origin,d)/rate;
 vec3 impact=origin+t*d;
 float r=length(impact)/size;
 if(r>1.31||t-size>end||t+size<start)return vec3(0.);
 vec4 low=granulation(impact*4.82/size+flow*.092);
 vec4 fine=granulation(impact*18.6/size+low.xyz*2.5+flow*.31);
 vec4 fiber=granulation(impact*43./size+fine.xyz*1.14);
 float reach=.91+.119*(low.r-.5)+.063*(fine.r-.5)+.024*(fiber.r-.5);
 float arc=sqrt(max(0.,reach*reach-r*r)/rate)*size;
 if(t-arc>end||t+arc<start)return vec3(0.);
 float edge=abs(r-reach);
 float fold=abs(r-reach+.132+.065*(low.a-.5));
 float dust=.41*exp(-5.*edge)+.69*exp(-29.*edge)+.59*exp(-150.*edge);
 dust+=.32*exp(-16.*fold)+.27*exp(-110.*fold);
 vec3 surface=closest+max(start,t-arc)*ray;
 float outward=dot(surface,activePole);
 float front=smoothstep(.71,.96,outward)*(1.-smoothstep(1.032,1.31,r));
 float ridges=low.z*.39+.38*fine.y+.23*fiber.x;
 vec3 color=mix(vec3(.913,.103,.015),vec3(1.17,.816,.517),ridges);
 return color*solActivity.y*dust*front*(.154+2.94*ridges*ridges);
}
vec3 solarEmitter(vec3 ray,vec3 closest,float start,float footprint,float disk){
 float r=length(closest);
 float mu=sqrt(max(0.,1.-r*r));
 float end=r<1.?-mu:99.;
 float phase=solPhase*.02617993878;
 vec3 flow=vec3(sin(phase*15.),cos(phase*18.),sin(phase*32.));
 vec3 result=vec3(0.);
 if(disk>.001)result+=disk*solarDisk(normalize(closest-ray*mu),mu,footprint,flow);
 if(r>.98){
  float tail=max(0.,r-1.);
  vec3 rim=closest/r;
  vec4 sheet=granulation(rim*32.+flow*.179);
  vec4 swirls=granulation(rim*106.+sheet.yzw*2.3-tail*.73+flow*.471);
  vec4 strand=granulation(rim*339.+swirls.yzx*1.67-tail*1.41+flow);
  float thread=.45*sheet.r+.32*swirls.a+.23*strand.g;
  float stream=pow(.38+thread*1.14,4.)*(.23+.72*strand.z);
  float haze=.61*exp(-11.*tail)+.24*exp(-2.51*tail)+.073*exp(-1.07*tail);
  float edge=.65*exp(-abs(r-1.)*127.+1.47*strand.b);
  result+=vec3(1.,.389,.126)*(haze*stream+edge)*smoothstep(.98,1.,r);
  result+=vec3(.212,.157,.111)*exp(-1.8*tail)*(.42+.74*sheet.b)*smoothstep(1.,1.4,r);
 }
 if(r<1.6)result+=solarLoops(ray,closest,start,end,footprint,flow);
 if(solActivity.x>0.){
  // The compact flare sits in the low corona. Let it rise above the
  // limb, then occult it once the active longitude turns out of view.
  vec3 burst=activePole*1.049;
  float t=dot(burst-closest,ray);
  if(t>start&&t<end){
   float d=distance(closest+ray*t,burst);
   result+=vec3(1.23,.86,.54)*solActivity.x*(.47*exp(-d*7.)+1.62*exp(-d*29.)+3.1*exp(-d*78.));
  }
 }
 result+=ejectaShell(ray,closest,start,end,flow);
 return result;
}
`,c=`vec3 slag(vec3 n,float hot,float age){
 vec3 q=n;
 q.xz=turn(.39*age)*q.xz;
 float low=fog(q*4.2-15.);
 vec3 shear=vec3(low,fog(q*4.2+.67),fog(q*3.1-5.67))-.5;
 float m=fog(q*11.3+shear*2.7+.23*age);
 float f=fog(q*38.1-m*3.23);
 float grains=value3(q*151.);
 float seam=abs(m-.45-(low-.5)*.24);
 float crust=exp(-19.*seam);
 float vein=exp(-79.*abs(f+.22*m-.581));
 float light=dot(n,normalize(vec3(-.2,.72,.68)));
 vec3 mineral=mix(vec3(.21,.132,.102),vec3(.69,.505,.366),f*.52+low*.38);
 mineral*=.86+grains*.26;
 mineral*=.17+.85*pow(max(light,0.),.85);
 float lava=sat((.36+1.12*hot)*crust*(.24+f*1.15)+hot*sat(low*1.6-.13)+.18*vein*hot);
 vec3 melt=mix(vec3(.63,.064,.008),vec3(1.43,.57,.119),lava);
 vec3 c=mineral+lava*melt;
 c+=vec3(.89,.405,.071)*pow(sat(.12+lava),6.)*(.46+.47*grains);
 c+=vec3(.34,.14,.027)*pow(sat(1.-n.z),4.);
 return c;
}
vec3 worldHit(vec2 p,vec3 bg){
 p=turn(-.23+orbit.x*.32)*(p/mix(1.,1.72,other)+vec2(.13*other,.07*other));
 p.y+=orbit.y*.38;
 vec2 center=vec2(-.37,-.103);
 float R=.622;
 float dt=phase;
 float approach=max(-dt,0.);
 float speed=smoothstep(-.15,.0,dt);
 float after=sat(dt/.71);
 vec2 dir=vec2(.865,.5018);
 vec2 site=center+R*dir;
 vec2 front=site+(.26+.0)*dir+approach*vec2(4.66,1.8);
 float body=.26*(1.-smoothstep(.0,.159,dt));
 front+=min(dt,.159)*step(.0,dt)*vec2(-3.96,-1.7);
 vec2 p1=(p-center)/R;
 vec2 d=p-site;
 float r=length(d),a=atan(d.y,d.x+.00001);
 float age=smoothstep(.0,.34,dt);
 float flash=step(0.,dt)*exp(-9.7*max(0.,dt))*(1.-.78*quiet);
 float blast=smoothstep(0.,.09,dt)*(1.-.58*age);
 float z=length(p1);
 vec3 c=bg+vec3(.47,.072,.013)*exp(-.91*length(p-center))*max(.08,blast);
 if(z<1.){
  vec3 n=vec3(p1,sqrt(max(0.,1.-z*z)));
  vec3 impact=vec3(dir,0.);
  float distance=length(impact-n);
  float q=fog(n*19.4+dt*.3);
  float frontRadius=pow(max(0.,dt),.67)*2.73;
  float shock=exp(-20.*abs(distance-frontRadius+.085*q));
  float crust=smoothstep(-.04,.21,frontRadius-distance+.18*(q-.5));
  c=slag(n,.064+.32*age+crust*.41,dt);
  c+=vec3(1.33,.49,.038)*shock*step(.0,dt)*(1.-.92*after);
  c+=vec3(.85,.251,.022)*exp(-4.3*distance)*blast;
 }
 c+=vec3(1.01,.31,.043)*exp(-58.*abs(z-1.))*(.21+.53*age);
 if(body>.001&&(z>=1.||dt<=0.)){
  vec2 q=(p-front)/body;
  float x=length(q);
  if(x<1.){
   vec3 n=vec3(q,sqrt(max(0.,1.-x*x)));
   c=slag(n,.17+.39*speed,t+.63);
   c+=vec3(.91,.42,.13)*pow(sat(dot(-dir,q)),4.)*speed;
  }
  c+=vec3(.96,.28,.05)*exp(-51.*abs(x-1.))*.38;
 }
 if(dt>0.){
  // A downrange curtain swept up from the impact site. The expanding
  // leading shell is followed by ballistic plumes at lower velocity.
  float size=.072+1.67*sqrt(dt);
  vec2 q=d/size;
  vec2 stream=turn(-.77)*q;
  stream.y*=1.24;
  float plume=field(q*3.4+dt*1.2);
  float ag=atan(stream.y,stream.x+.0001);
  float mist=field(vec2(ag*5.1,length(q)*19.)+plume*3.74);
  vec2 curl=stream-vec2(.51,-.26);
  float edge=length(curl)+.18*(plume-.52)+.069*(mist-.45);
  float wall=exp(-18.*abs(.58-edge))+.56*exp(-5.*abs(.52-edge));
  float streak=field(vec2(ag*32.+plume*.41,length(q)*5.3))+grain(vec2(ag*157.,length(q)*8.))*.29;
  float sparks=pow(sat(streak-.04),5.);
  float jet=exp(-length(q)*1.6)*smoothstep(-.36,.63,cos(ag));
  float heat=(wall*pow(mist+.28,2.1)+sparks*jet*3.6+jet*.64);
  c+=mix(vec3(1.73,.253,.03),vec3(1.2,.82,.39),mist)*heat*blast*1.53;
  c+=vec3(1.,.51,.19)*exp(-5.*r)*(.67+flash);
  c+=glare(d,flash*3.6,vec3(1.2,.97,.81));
 }
 return c;
}
`,l=`vec3 meteorShower(vec2 p,vec3 bg){
 p=turn(orbit.x*.35)*p+vec2(-orbit.x,orbit.y)*.41;
 float zoom=1.-other*.12;
 float horizon=-.39-.16*p.x*p.x-1.07*other;
 float high=p.y-horizon;
 vec2 earth=vec2(p.x,p.y+3.46+other*1.07);
 float r=length(earth);
 float az=atan(earth.y,earth.x+.0001);
 vec3 c=bg;
 float haze=exp(-max(0.,high)*4.7);
 c+=vec3(.029,.095,.23)*haze;
 c+=vec3(.24,.17,.091)*exp(-abs(high)*10.);
 c+=vec3(.32,.68,.97)*exp(-abs(high-.017)*71.);
 if(high<0.){
  vec2 q=vec2(az*12.,sqrt(-high)*3.2);
  float terrain=field(q+13.);
  float cloud=field(q*3.5+terrain*3.);
  vec3 ground=vec3(.013,.029,.063)+pow(sat(terrain-.25),2.)*vec3(.12,.22,.33);
  float lights=pow(sat(2.42*(terrain-.43)),2.)*pow(grain(q*91.),7.);
  ground+=vec3(.85,.47,.165)*lights;
  ground+=vec3(.11,.137,.16)*pow(cloud,3.);
  c=mix(c,ground,smoothstep(0.,.09,-high));
 }
 // Parallel streams share an apparent radiant. Model the luminous phase
 // only, with a thin ionized trail persisting behind each hot head.
 vec2 radiant=vec2(.29,.64)-vec2(.31,.55)*other;
 float intensity=.4+.6*exp(-7.*phase*phase);
 float front=smoothstep(.0,.18,high);
 float u=t*19.;
 for(int i=0;i<21;i++){
  float id=float(i);
  float n=u*.74+id*.718;
  vec4 a=rng(vec2(id*4.14,floor(n)*9.1+37.));
  float f=fract(n);
  float theta=a.x*6.283185;
  if(other<.5)theta=3.14+a.x*3.14;
  vec2 dir=vec2(cos(theta),sin(theta));
  vec2 d=p-radiant;
  float along=dot(d,dir),across=dot(d,vec2(-dir.y,dir.x));
  float head=.081+a.y*1.17+f*(.36+.92*a.z);
  float span=.086+.47*a.z;
  float dist=length(vec2(across,along-head));
  float line=max(.0,head-along);
  float drop=smoothstep(.0,.16,f)*(1.-smoothstep(.52,.98,f));
  float power=max(.05,a.w*a.w)*drop*intensity;
  float width=.001+.0015*a.z;
  float streak=exp(-abs(across)/width)*exp(-line*4./span);
  streak*=1.-smoothstep(.0,.009,along-head);
  vec3 color=mix(vec3(.37,.87,1.),vec3(1.,.79,.52),a.z);
  float tail=.26*exp(-abs(across)*121.-line*8./span)*(1.-smoothstep(0.,.016,along-head));
  c+=color*power*front*(3.52*streak+tail+exp(-dist*48.)*1.43);
  c+=vec3(1.2,1.52,1.73)*exp(-dist*215.)*power*front*1.6;
 }
 return c;
}
`,u=`float diskTexture(vec2 d,float age){
 float phi=atan(d.y,d.x+.000001);
 float r=length(d);
 float sweep=age*3.8*inversesqrt(max(.18,r*r*r));
 vec2 q=turn(sweep)*d;
 float swell=field(q*3.7);
 float curl=field(vec2(phi*3.-sweep*3.,r*48.+swell*6.));
 float cirrus=field(vec2(phi*4.-sweep*5.2,r*104.+swell*9.+curl));
 return (.24+.86*pow(sat(1.16*curl+.74*cirrus-.42),2.))*(.5+.81*swell);
}
vec3 disruption(vec2 uv,vec3 bg){
 vec2 p=turn(-.23+orbit.x*.42)*((uv+vec2(.17,0.))/mix(1.,1.21,other));
 float angle=clamp(.325+.68*other+orbit.y,.13,1.35);
 float tilt=sin(angle);
 float r=max(length(p),.0001),phi=atan(p.y,p.x+.0001);
 float horizon=.201;
 vec2 plane=p*vec2(1.,1./tilt);
 float farSide=smoothstep(-.05,.14,p.y);
 // Bend the image of the far disk up around the compact object. This is
 // a qualitative illustration, separate from the flight geodesic solver.
 vec2 bend=p*(1.-(.065+.083*farSide)/(r*r));
 vec2 scene=vec2(plane.x,mix(plane.y,bend.y/tilt,smoothstep(.03,.24,p.y)));
 float rho=length(scene),theta=atan(scene.y,scene.x+.00001);
 float age=phase;
 float build=smoothstep(-.036,.32,age);
 vec3 c=stars(uv-p*(.038/(r*r)));
 float swirl=diskTexture(scene,age);
 float rim=smoothstep(.17,.315,rho)*(1.-smoothstep(.41,.95+.14*swirl,rho));
 float doppler=sat(.49-.48*p.x/max(.28,rho));
 vec3 amber=mix(vec3(1.23,.246,.086),vec3(1.61,.91,.53),doppler);
 float cool=exp(-2.51*max(0.,rho-.36));
 c+=amber*rim*swirl*(.031+build)*cool*(.61+1.24*doppler);
 float glow=exp(-3.9*r)*(.27+.93*build);
 c+=vec3(.77,.22,.094)*glow;
 float ring=.68*exp(-405.*abs(r-horizon))+.46*exp(-71.*abs(r-horizon));
 c+=vec3(1.,.51,.23)*ring*(.28+build*.91)*(.46+doppler);
 if(r<horizon)c*=smoothstep(.965,1.,r/horizon);
 float stream=0.;
 float head=-.44+(.65+age*7.9)*.81;
 float len=.24+smoothstep(-.18,.24,age)*4.7;
 float dr=smoothstep(-.12,.34,age);
 vec2 track=p*vec2(1.,1./max(.47,tilt));
 float radial=length(track),a=atan(track.y,track.x+.000001);
 // Return material at progressively smaller orbital radius, with the
 // surviving star leading the stream through periapsis.
 for(int i=-1;i<=1;i++){
  float turnAngle=a+float(i)*6.283185;
  float lag=head-turnAngle;
  float d=.43+.075*pow(max(0.,-turnAngle*2.7),2.)+.105*max(0.,lag);
  d+=.058*sin(turnAngle*2.31)*dr;
  float ratio=sat(lag/len);
  float thick=.031+.048*(1.-ratio)+.039*dr;
  float dist=abs(radial-d);
  float u=exp(-dist*dist/(thick*thick));
  float on=smoothstep(-.13,.14,lag)*(1.-smoothstep(len*.69,len,lag));
  float heat=field(vec2(lag*2.,(radial-d)*47.+.29*sin(13.*lag))+age*4.);
  stream+=(u+.24*exp(-6.*dist))*on*(.24+2.67*heat*heat);
 }
 c+=smoothstep(.196,.209,r)*stream*mix(vec3(1.07,.42,.18),vec3(1.51,.98,.69),swirl)*smoothstep(-.19,-.03,age)*(1.-smoothstep(.51,.81,age));
 // Star stretched toward the tidal axis. Debris emission persists after
 // its bound core has disappeared.
 float dist=.43+.075*pow(max(0.,-head*2.7),2.)+.058*sin(head*2.31)*dr;
 vec2 pos=dist*vec2(cos(head),sin(head)*max(.47,tilt));
 vec2 q=turn(-head)*(p-pos);
 float deform=smoothstep(-.19,.052,age);
 q*=vec2(1.1-.39*deform,.92+.43*deform);
 float starSize=.175*(1.-smoothstep(-.025,.227,age));
 float radius=length(q);
 float alive=1.-smoothstep(-.018,.17,age);
 if(radius<max(starSize,.0001)){
  vec3 n=vec3(q,sqrt(max(0.,starSize*starSize-radius*radius)))/max(.0001,starSize);
  float cells=fog(n*11.+t*9.);
  c=mix(c,mix(vec3(1.08,.45,.24),vec3(1.32,1.08,.84),cells),alive);
 }
 c+=glare(q,alive*1.23,vec3(1.,.59,.34));
 c+=vec3(1.2,.43,.12)*exp(-17.*abs(radius-starSize))*alive*.61;
 return c;
}
`,d=`vec3 spinShell(vec3 n,float pitch,float yaw){
 n.yz=turn(pitch)*n.yz;
 n.xz=turn(yaw)*n.xz;
 return n;
}
vec3 shell(vec2 p,float age,float pitch,float yaw,bool merger){
 float rad=length(p);
 if(rad>1.47)return vec3(0.);
 vec3 col=vec3(0.);
 float r=rad+.001;
 vec3 origin=spinShell(vec3(p,0.),pitch,yaw);
 vec3 ray=spinShell(vec3(0.,0.,1.),pitch,yaw);
 // Corrugated, translucent 3D shells. Each sheet retains its gas knots
 // during expansion. Optical depth increases toward a grazing ray.
 for(int i=0;i<8;i++){
  float f=float(i)/7.;
  float size=.195+.99*pow(f,.72);
  if(r>size)continue;
  float z=sqrt(max(0.,size*size-r*r));
  vec3 n=(origin+ray*z*(mod(float(i),2.)*2.-1.))/size;
  vec3 q=n*vec3(1.,.94,1.)+f*.032;
  q.xz=turn(age*.18+.26*n.y)*q.xz;
  float folds=fog(q*3.1+f*1.35);
  float pile=fog(q*8.6+folds*3.6+37.8);
  vec3 streaks=q*(13.+9.*folds)+vec3(pile*4.9,folds*1.8,pile*3.7);
  float grit=fog(streaks+f);
  float den=.2*folds+.41*pile+.39*grit;
  float edge=smoothstep(.35,.68,den);
  float shock=exp(-19.*abs(den-.58-.053*sin(q.y*13.+folds*5.)));
  float thread=exp(-81.*abs(grit-.84+.53*pile));
  float ridge=exp(-20.*abs(pile-.41+.11*(folds-.5)));
  float alpha=max(.045,.65*edge*edge+.41*shock+.54*thread+.24*ridge);
  float region=.72*folds+.28*pile;
  vec3 hot=mix(vec3(.073,.151,.37),vec3(.146,.72,.95),smoothstep(.21,.57,region));
  vec3 warm=mix(vec3(.42,.083,.045),vec3(1.37,.68,.28),smoothstep(.27,.75,pile));
  vec3 tint=mix(hot,warm,smoothstep(.37,.69,region+.29*(f-.4)));
  if(merger){
   float polar=abs(n.y);
   float red=smoothstep(.14,.66,.82-polar);
   tint=mix(vec3(.21,.55,1.52),vec3(1.42,.34,.125),red);
   alpha*=.63+.67*abs(n.y);
  }
  float glow=(.52+.48*sat(f))*smoothstep(0.,.39,1.-r/size);
  float expel=1.-smoothstep(.72,1.17,size-.46*(pile-.5)-.38*(folds-.5));
  float visibility=.46+.64*smoothstep(.36,.88,den);
  col+=tint*alpha*visibility*(.2+.67*glow)*expel;
 }
 return col;
}
vec3 collapse(vec2 p,vec3 bg){
 p/=mix(1.,1.61,other);
 float age=sat(phase/.814);
 float r=length(p);
 float fade=1.-smoothstep(-.012,.077,phase);
 float pulse=exp(-abs(phase)*17.)*(1.-quiet*.84);
 float ang=atan(p.y,p.x+.00001);
 vec3 c=bg+vec3(.124,.021,.017)*exp(-r*1.49);
 if(fade>.0){
  float R=.41*(1.-.72*smoothstep(-.011,.086,phase));
  if(r<R){
   vec3 normal=vec3(p/R,sqrt(max(0.,1.-r*r/(R*R))));
   normal=spinShell(normal,.17+orbit.y,orbit.x+t*.64);
   float f=fog(normal*5.3+t);
   float white=fog(normal*21.6+f*4.2+t*1.6)+.25*value3(normal*151.);
   vec3 star=mix(vec3(.49,.04,.012),vec3(1.39,.65,.227),sat(.96*white+.49*f-.3));
   c=mix(c,star*(.68+.46*sqrt(max(0.,1.-r/R))),fade);
  }
  float volume=field(vec2(ang*13.,r*8.-t*2.));
  c+=vec3(1.32,.37,.09)*exp(-12.*abs(r-R))*fade*(.2+1.6*volume*volume);
 }
 if(phase>.0){
  float R=.29+.88*pow(age,.57);
  vec2 q=p/R;
  vec3 neb=shell(q,age,orbit.y+.23,orbit.x+.32,false);
  float band=field(vec2(ang*7.+.4,length(q)*23.-phase));
  float shock=exp(-28.*abs(length(q)-.92-.1*band));
  c+=neb*(.69+.3*sat(age*4.))*smoothstep(0.,.18,age);
  c+=vec3(.25,.55,1.31)*shock*(.05+.19*band*band)*smoothstep(0.,.42,age);
  c+=glare(p,.72,vec3(.64,.83,1.));
  c+=vec3(.185,.24,.47)*exp(-r*3.);
 }
 c+=glare(p,pulse*3.5,vec3(.85,.96,1.12));
 c+=vec3(.84,.9,1.)*pulse*exp(-r*(2.5+17.*max(0.,phase)));
 return c;
}
vec3 merger(vec2 p,vec3 bg){
 float tilt=clamp(.17+orbit.y+1.19*other,-1.47,1.47);
 vec2 sky=turn(.28+orbit.x*.42)*p;
 float age=phase;
 float fade=1.-smoothstep(.0,.017,age);
 float angle=6.28318*(4.22-4.22*pow(sat(-age/.42),.625));
 float d=.45*pow(sat(-age/.42),.25);
 float rad=length(sky),phi=atan(sky.y,sky.x+.00001);
 vec3 c=bg;
 if(age<.017){
  float curl=angle*2.-rad*15.-phi*2.;
  float ripples=pow(sat(.47+.53*cos(curl)),16.)*exp(-rad*1.9);
  c+=vec3(.19,.28,.61)*ripples*fade*.34;
  for(int j=0;j<2;j++){
   float w=angle+float(j)*3.141593+orbit.x;
   vec2 xy=d*vec2(cos(w),sin(w)*sin(tilt));
   float r=length(sky-xy);
   vec3 hue=j==0?vec3(.35,.59,1.05):vec3(.83,.57,1.04);
   vec2 q=(sky-xy)/.083;
   float ring=abs(r-.087);
   float f=field(q*2.+t*7.7);
   c+=fade*(hue*exp(-28.*ring)*(.22+f)+glare(sky-xy,1.1,hue));
   c+=vec3(1.04,1.03,1.24)*(1.-smoothstep(.067,.084,r))*fade;
   float arc=atan(q.y,q.x+.000001);
   c+=hue*.12*exp(-4.4*r)*pow(sat(.5+.5*cos(r*69.+sin(arc*4.)-t*33.)),6.);
  }
 }
 if(age>0.){
  float k=age/.58;
  float R=.17+pow(k,.64)*1.01;
  vec2 q=sky/R;
  vec3 eject=shell(q,k,tilt,orbit.x,true);
  c+=eject*smoothstep(0.,.085,k)*(.97-.19*k);
  float x=abs(sky.x),y=abs(sky.y);
  float h=cos(tilt);
  float noise=field(vec2(sky.x*17.,sky.y*5.-sign(sky.y)*k*11.));
  float width=.021+(.072+.073*k)*y/(.26+h);
  float beam=exp(-1.61*x*x/(width*width))*(.2+noise*1.33)*exp(-1.97*y/(.16+h));
  float jet=beam*(.9+.3*noise)*(1.-smoothstep(.15,1.,k));
  c+=vec3(.37,.68,1.53)*jet*2.1;
  c+=glare(sky,.64,vec3(.77,.85,1.43));
  c+=vec3(.34,.45,1.03)*exp(-rad*3.6)*(.9+.21*noise);
 }
 float pulse=exp(-abs(age)*24.)*(1.-quiet*.87);
 return c+glare(p,pulse*2.9,vec3(.92,.84,1.12))+vec3(.66,.79,.99)*pulse*exp(-rad*1.8);
}
`,f=`vec3 solarScene(vec2 p,vec3 bg){
 bool cme=phase>1.5;
 float zoom=cme?(other>.5?.331:.41):(other>.5?.741:1.04);
 vec2 offset=cme?(other>.5?vec2(-.08,-.09):vec2(-.54,-.22)):(other>.5?vec2(0.):vec2(-.72,-.26));
 // The observatory tracks the rotating active region at effectively
 // infinite distance. Flight uses the same geometry in perspective.
 vec2 loc=(p-offset)/zoom;
 vec3 ray=vec3(0.,0.,-1.),closest=vec3(loc,0.);
 ray.yz=turn(orbit.y)*ray.yz;closest.yz=turn(orbit.y)*closest.yz;
 ray.xz=turn(orbit.x)*ray.xz;closest.xz=turn(orbit.x)*closest.xz;
 float r=length(loc);
 float pixel=max(.00001,.72*length(dFdy(closest)));
 float disk=1.-smoothstep(1.-pixel,1.+pixel,r);
 bool occulted=cme&&other>.5&&r<1.074;
 vec3 flare=occulted?vec3(.022,.032,.046):solarEmitter(ray,closest,-99.,pixel,disk);
 vec3 col=(r>1.01?bg:vec3(0.))+flare;
 if(cme&&other>.5){
  col=col*vec3(.82,.98,1.24)+.085*vec3(.14,.34,.57);
  col+=vec3(.47,.67,.87)*exp(-270.*abs(r-1.));
 }
 return col;
}
`,p=`// Sky projection used by the local contact forecast. Distances are in
// projected radii, preserving grazing contacts against a very large disk.
uniform vec4 limb;
uniform vec4 disks;
uniform vec3 ink;
uniform vec3 frontInk;
uniform vec3 frontLight;
uniform vec3 moonLight;
uniform mat3 toBody;
uniform sampler2D face;
uniform float mapped;
uniform vec2 track[21];
uniform float smallSource;

vec3 photosphere(vec2 p,vec3 tone,float z){
 float surface=field(17.*p+15.*z)+grain(148.*p)*.34+grain(342.*p)*.14;
 float spot=smoothstep(.86,1.04,field(8.*p+16.)+.2*surface);
 vec3 light=mix(tone*tone,tone,smoothstep(.03,.91,z));
 return light*(.65+.49*pow(z,.66))*(.73+.43*surface-.4*spot);
}
vec3 rays(vec2 p,float r,vec3 tone){
 float d=max(0.,r-1.);
 vec2 n=p/max(r,.0001);
 float a=field(9.*n+2.)*.7+grain(n*233.)*.3;
 return tone*tone*(.25+.75*a)*(.51*exp(-d*1.9)+1.08*exp(-d*12.)+1.54*exp(-d*119.));
}
vec3 foreground(vec2 p,float z){
 if(disks.y>.5)return photosphere(p,frontInk,z);
 vec3 n=vec3(p,z);
 vec3 axis=toBody*n;
 float day=dot(frontLight,n);
 float edge=pow(1.-z,2.4);
 vec2 coord=vec2(.5+atan(axis.z,axis.x)*.15915494,.5+asin(clamp(axis.y,-1.,1.))*.31830989);
 vec3 albedo;
 if(mapped>.5){
  vec2 du=dFdx(coord),dv=dFdy(coord);
  du.x-=round(du.x);dv.x-=round(dv.x);
  albedo=textureGrad(face,coord,du,dv).rgb;
  if(mapped>1.5){
   float cloud=smoothstep(.46,.79,fog(axis*11.)+.18*fog(axis*31.));
   albedo=mix(albedo,vec3(.85,.92,1.),cloud*.87);
  }
 }else{
  float a=fog(axis*5.7);
  float b=fog(axis*17.+a*1.4);
  albedo=frontInk*(.28+1.02*a+.4*b);
 }
 vec3 haze=mix(frontInk,vec3(.19,.59,1.),.66);
 vec3 direct=vec3(1.,.98,.9)*pow(max(0.,day),.66);
 vec3 fill=vec3(.082,.117,.18)*(.52+.48*z);
 vec3 surface=albedo*(fill+direct)+vec3(.004,.008,.017);
 float scatter=.22+.78*smoothstep(-.21,.66,day);
 surface+=disks.z*haze*(edge*.51+.28*pow(1.-z,8.))*scatter;
 return surface;
}
vec3 observerScene(vec2 uv,vec3 sky){
 vec2 q=(uv+viewShift)/(.62*scale);
 vec2 dir=limb.xy;
 float edge=limb.z,A=max(limb.w,.0000001);
 float f=1./(1.+A),s=1.-f;
 vec2 offset=dir*(1.+A*edge)*f;
 vec2 bulb=-offset*f,body=offset*s;
 vec2 source=(q-bulb)/max(s,.0000001);
 vec2 screen=(q-body)/f;
 float dl=length(screen)-1.;
 if(other>.5){
  source=q;
  vec2 h=edge*dir-q;
  screen=-dir-A*h;
  // Rationalized distance through the foreground limb. The ordinary
  // subtraction loses precision when Earth's radius dwarfs the Moon.
  dl=(2.*dot(dir,h)+A*dot(h,h))/(length(screen)+1.);
 }
 float r=length(source),d=length(screen);
 float aa=max(.00001,.58*fwidth(r));
 float ab=max(.00001,.58*fwidth(dl));
 float visible=1.-smoothstep(1.-aa,1.+aa,r);
 float cover=1.-smoothstep(-ab,ab,dl);
 vec3 c=sky;
 if(disks.x>.5&&r<7.)c+=rays(source,r,ink)*(1.-disks.w);
 if(visible>0.){
  float z=sqrt(max(0.,1.-r*r));
  vec3 color=disks.x>.5?photosphere(source,ink,z):
   ink*(.19+pow(max(0.,dot(vec3(source,z),moonLight)),.66))*(.42+.9*field(source*9.));
  c=mix(c,color,visible);
 }
 if(disks.y>.5&&d<7.)c+=rays(screen,d,frontInk);
 if(cover>0.){
  float exposure=other>.5&&disks.y<.5?.24+.76*smoothstep(.02,.24,A):1.;
  c=mix(c,foreground(screen,sqrt(max(0.,1.-d*d)))*exposure,cover);
 }
 if(disks.z>.5){
  float alt=max(0.,d-1.);
  float strength=.28+.72*smoothstep(-.24,.32,dot(frontLight.xy,screen));
  float scatter=other>.5?.14+.86*smoothstep(.04,.31,A):1.;
  c+=(1.-cover)*(1.-visible)*strength*scatter*vec3(.17,.55,1.)*(.25*exp(-alt*24.)+.84*exp(-alt*176.));
 }
 if(other<.5){
  float px=max(length(dFdx(q)),length(dFdy(q)));
  float ds=1.e6;
  for(int i=1;i<21;++i){
   vec2 a=track[i-1],axis=track[i]-a;
   vec2 dd=q-a-axis*sat(dot(q-a,axis)/max(1.e-16,dot(axis,axis)));
   ds=min(ds,dot(dd,dd));
  }
  vec2 marker=q-mix(body,bulb,smallSource);
  float delta=length(marker);
  float dotRadius=max(3.2*px,mix(f,s,smallSource));
  float radius=dotRadius+7.*px;
  float focus=1.-smoothstep(.2*px,1.35*px,abs(delta-radius));
  focus*=smoothstep(.19,.48,abs(sin(4.*atan(marker.y,marker.x))));
  float path=(1.-smoothstep(.18*px,1.05*px,sqrt(ds)))*smoothstep(radius,1.25*radius,delta);
  vec3 color=vec3(.51,.91,1.);
  c=mix(c,color,.53*path);
  c=mix(c,color,.94*focus);
  if(disks.w<.99999&&smallSource>.5&&s<3.*px){
   c+=glare(marker/max(scale,.6),.82*(1.-disks.w),ink);
  }
 }
 return c;
}
`,m=`varying vec2 uv0;
void main(){
 uv0=uv;
 gl_Position=vec4(position.xy,0.,1.);
}
`,h=`varying vec2 coord;
uniform sampler2D albedo;
uniform sampler2D clouds;
uniform sampler2D sphere;
uniform vec3 up;
uniform vec3 axisX,axisY,axisZ;
uniform vec3 sun,partner,pole;
uniform vec3 tint,air,emission;
uniform vec2 jovian; // enclosing mantle / ignition, apparent radius seen from a moon
uniform float angle,angular,visibility,haze,second,occlusion;
uniform float earth,gas,mapped,disc,star;
const float pi=3.14159265359;
vec2 lonlat(vec3 n){
 return vec2(atan(n.z,n.x)*.159154943+.5,.5+asin(clamp(n.y,-1.,1.))*.318309886);
}
float sq(float x){return x*x;}
vec3 modelSpace(vec3 p){return vec3(dot(axisX,p),dot(axisY,p),dot(axisZ,p));}
void main(){
 vec2 spherePoint=(coord-.5)*vec2(2.,1.)*pi;
 vec3 n=vec3(cos(spherePoint.x)*cos(spherePoint.y),sin(spherePoint.y),sin(spherePoint.x)*cos(spherePoint.y));
 float sep=length(n-sun);
 float h=dot(n,up);
 float rs=clamp(angle,.012,.97);
 float rim=sqrt(max(0.,1.-angular*angular));
 float cover=angular>.008?(1.-smoothstep(-.012,.012,h+rim)):0.;
 // Light from the Milky Way and low shipboard work lights, far below midday.
 vec3 dust=texture2D(sphere,lonlat(n)).rgb;
 vec3 sky=vec3(.007,.012,.022)+dust*dust*.055;
 float horizon=exp(-abs(h+rim)*8.);
 float day=smoothstep(-.2,.25,dot(up,sun));
 float density=visibility*(.08+.92*day);
 sky+=air*haze*(.08+.87*density)*(.56+.9*horizon);
 // Broaden unresolved stars only in this low resolution environment. Direct
 // sharp highlights already come from the separate directional light.
 float starProfile=1.-smoothstep(.76*rs,rs+.028,sep);
 sky+=emission*visibility*(starProfile*6.+.08*exp(-sep*6.))*(1.-occlusion);
 if(second>0.&&jovian.x==0.){
  float offset=max(0.,length(n-partner)-jovian.y);
  sky+=vec3(.94,.63,.36)*second*3.*exp(-sq(offset*27.));
 }
 if(disc>.0){
  float t=dot(n,pole);
  float core=length(n+up);
  float ring=exp(-sq((core-angular*2.9)/max(.02,angular*.88)));
  sky+=emission*(.075+.84*exp(-abs(t)*9.))*smoothstep(0.,.42,-h)*(ring+exp(-abs(t)*15.)*2.4);
 }
 if(cover>0.){
  // Intersection of a unit ray with the planet, in units of orbital radius.
  vec3 normal=normalize(up+n*(-h-sqrt(max(0.,h*h+angular*angular-1.))));
  vec2 uv=lonlat(modelSpace(normal));
  vec3 surface=tint;
  if(mapped>.5){
   vec3 tex=texture2D(albedo,uv).rgb;
   surface=tex*tex;
  }
  if(earth>.5){
   float cl=texture2D(clouds,uv).r;
   surface=mix(surface,vec3(.68,.76,.89),cl*cl*.88)+vec3(.016,.043,.095);
  }
  float key=max(0.,dot(normal,sun)),fill=max(0.,dot(normal,partner))*second;
  float edge=smoothstep(.35,1.,1.+dot(n,normal));
  vec3 fillTint=jovian.y>0.?vec3(1.,.616,.287):vec3(1.);
  vec3 reflected=surface*(.036+1.6*key+.52*fill*fillTint);
  reflected=mix(reflected,air*vec3(.77,.85,1.)*(.04+1.15*key),earth*.8*edge);
  reflected=mix(reflected,tint*(.16+.42*visibility),gas*haze);
  if(star>.5)reflected=emission*(3.+max(0.,-dot(n,normal))*2.);
  if(jovian.x>0.){
   // Match the native probe's transition without reflecting the old gas
   // bands or a separate pinpoint source inside the new photosphere.
   float heat=max(0.,jovian.x-1.);
   vec3 tinting=mix(vec3(1.,.128,.036),vec3(1.,.616,.287),heat);
   reflected=mix(reflected,vec3(.014,.009,.009),min(1.,jovian.x));
   reflected=mix(reflected,tinting*(3.+max(0.,-dot(n,normal))*2.),heat*heat);
  }
  sky=mix(sky,reflected,cover);
 }
 gl_FragColor=vec4(sky,1.);
}
`,g=`varying vec2 coord;
uniform sampler2D deep;
uniform sampler2D hull;
uniform vec2 pixel;
vec4 tap(vec2 p){
 vec4 shell=texture2D(hull,p);
 vec3 farField=clamp(texture2D(deep,p).rgb,0.,18.);
 vec3 sky=farField*(.035+farField*(.67+.295*min(farField,1.)));
 vec3 radiance=min(sky*(1.-clamp(shell.a,0.,1.))+max(vec3(0.),shell.rgb),30.);
 float y=dot(radiance,vec3(.2126,.7152,.0722));
 // Soft highlight threshold. Log-average the metering channel separately
 // from the RGB point-spread pyramid, so the sun cannot black out the view.
 float peak=max(radiance.r,max(radiance.g,radiance.b));
 vec3 scatter=radiance*smoothstep(.70,1.72,peak);
 return vec4(scatter,log(1.+6.*y));
}
void main(){
 vec2 d=pixel*.87;
 gl_FragColor=.25*(tap(coord+d)+tap(coord-d)+tap(coord+vec2(-d.x,d.y))+tap(coord+vec2(d.x,-d.y)));
}
`,_=`uniform sampler2D meter;
uniform sampler2D last;
uniform float interval;
uniform float lod;
uniform float activeExposure;
void main(){
 // Centre-weighted metering with an independent 1×1 memory per eye.
 float mid=textureLod(meter,vec2(.5),lod-2.).a;
 float wide=textureLod(meter,vec2(.5),lod).a;
 float y=(exp(mix(wide,mid,.35))-1.)/6.;
 float target=pow(clamp(.164/(.045+y),.249,3.8),.32);
 float prior=texture2D(last,vec2(.5)).r;
 float t=1.-exp(-interval*(target>prior?.69:2.08));
 float value=interval<0.?target:mix(prior,target,t);
 gl_FragColor=vec4(mix(1.,value,activeExposure),y,mid,1.);
}
`,v=`varying vec2 coord;
uniform sampler2D deep;
uniform sampler2D hull;
uniform sampler2D meter;
uniform sampler2D pupil;
uniform vec2 pixel;
uniform float compensation;
uniform float spread;
uniform bool msaa;
uniform float grade;
uniform float thermalTime;

// Match the reference ACES fit used by the direct renderer. The PBR layer
// arrives premultiplied and linear. The astronomical shaders are calibrated
// in display RGB and retain values above one in the floating-point target.
vec3 film(vec3 x){
 const mat3 ip=mat3(
  vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));
 const mat3 op=mat3(
  vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));
 x=ip*(x*1.73333333);
 vec3 a=x*(x+.0245786)-.000090537;
 vec3 b=x*(.983729*x+.432951)+.238081;
 return clamp(op*(a/b),0.,1.);
}
vec3 exposedSky(vec3 c,float ev){
 vec3 l=sRGBTransferEOTF(vec4(clamp(c,0.,1.),1.)).rgb;
 // Chromaticity-preserving shoulder for the already graded sky layer.
 float m=max(l.r,max(l.g,l.b));
 return l*ev/(1.+(ev-1.)*m);
}
float luma(vec4 x){
 return .6*x.a+min(1.5,dot(x.rgb,vec3(.23,.66,.11)));
}
vec4 foreground(vec2 uv){
 vec4 c=texture2D(hull,uv);
 if(msaa)return c;
 // Integrate high contrast silhouette edges along their local tangent.
 // Leave the star catalogue entirely out of this filter.
 vec2 a=pixel*vec2(.71,.71),b=pixel*vec2(.71,-.71);
 vec4 nw=texture2D(hull,uv-a),se=texture2D(hull,uv+a);
 vec4 sw=texture2D(hull,uv-b),ne=texture2D(hull,uv+b);
 vec4 l=vec4(luma(nw),luma(ne),luma(sw),luma(se));
 float high=max(max(l.x,l.y),max(l.z,l.w));
 float low=min(min(l.x,l.y),min(l.z,l.w));
 if(high-low<max(.09,high*.16))return c;
 vec2 dir=vec2(l.x+l.y-l.z-l.w,l.y+l.w-l.x-l.z);
 dir*=pixel*.88/(max(abs(dir.x),abs(dir.y))+.058);
 vec4 edge=.5*(texture2D(hull,uv+dir)+texture2D(hull,uv-dir));
 return mix(c,edge,.49);
}
vec3 bloom(float lod){return textureLod(meter,coord,lod).rgb;}
void main(){
 float ev=texture2D(pupil,vec2(.5)).r*compensation;
 vec2 uv=coord;
 if(grade==1.&&thermalTime>=0.){
  vec2 p=vec2(uv.x,1.-uv.y);
  float t=thermalTime;
  float plume=sin(p.x*86.+sin(49.*p.y+t)+t*1.52)*.49+sin(p.x*211.+79.*p.y+t*2.7)*.278;
  float zone=smoothstep(.15,.256,p.y)*(1.-smoothstep(.54,.91,p.y))*smoothstep(.16,.42,length((p-.5)*vec2(1.7,1.4)));
  uv+=pixel*vec2(plume,-.48*sin(p.x*99.+plume+p.y*91.+t*1.36))*zone;
 }
 vec4 object=foreground(uv);
 vec3 farField=texture2D(deep,uv).rgb;
 float alpha=clamp(object.a,0.,1.);
 vec3 pbr=film(clamp(object.rgb,0.,80.)*ev/max(.18,alpha));
 vec3 color=exposedSky(farField,ev)*(1.-alpha)+pbr*max(.18,alpha);
 // A compact halo and weak wide-angle scattering from high radiances.
 vec3 air=.035*bloom(.1)+.039*bloom(1.15)+.045*bloom(2.40)+.038*bloom(3.75)+.023*bloom(5.);
 color+=air*(ev*spread)/(1.+air*ev);
 if(grade>.5){
  float y=dot(color,vec3(.225,.689,.086));
  vec2 corner=(uv-.5)*vec2(1.25,1.02);
  if(grade==2.)color=vec3(clamp((dot(color,vec3(.34,.59,.07))-.046)*1.147+.026,.001,1.));
  else if(grade==1.)color=mix(vec3(y),color,vec3(.87,.86,.873))*vec3(1.065,1.002,.948)+vec3(.003,.004,.006);
  else if(grade==3.)color=mix(vec3(y),color,.876)*vec3(.91,.993,1.092);
  color=pow(max(color*(1.-.204*dot(corner,corner)),vec3(0.)),vec3(1.046))+vec3(.0024,.0028,.0032);
 }
 vec3 screen=sRGBTransferOETF(vec4(max(color,vec3(0.)),1.)).rgb;
 float dither=fract(52.982*.999*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 gl_FragColor=vec4(clamp(screen+dither/320.,0.,1.),1.);
}
`,y=`attribute vec3 cell;
attribute vec3 shade;
uniform float span;
uniform vec4 strain;
uniform float elapsed;
uniform vec3 sunlight;
varying vec3 tint;
varying vec3 normalView;
varying vec3 eye;
varying float glint;
vec3 hash(vec3 p){
 p=fract(p*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);
 return fract((p.xxy+p.yxx)*p.zyx);
}
vec3 rotateAround(vec3 p,vec3 axis,float angle){
 float s=sin(angle),c=cos(angle);
 return p*c+cross(axis,p)*s+axis*dot(axis,p)*(1.-c);
}
void main(){
 vec3 seed=hash(cell/span*65.21+vec3(13.71,2.33,1.56))*2.-1.;
 vec3 k=normalize(seed+vec3(.01));
 float angle=(.26+dot(seed,seed))*(strain.z*.83+elapsed*.39);
 vec3 dir=vec3(strain.y,strain.y,strain.x);
 // Each triangle belongs to a rigid piece. Neighboring pieces pull apart
 // along the radius, drift and tumble independently after the hull fails.
 vec3 center=cell*dir;
 vec3 delta=position-cell;
 vec3 body=center+rotateAround(delta,k,angle);
 body+=span*seed*vec3(.033,.033,.041)*elapsed;
 body*=vec3(1.-strain.w*.5,1.-strain.w*.5,1.+strain.w);
 vec4 view=modelViewMatrix*vec4(body,1.);
 gl_Position=projectionMatrix*view;
 normalView=normalMatrix*rotateAround(normal,k,angle);
 eye=-view.xyz;
 tint=shade;
 glint=pow(max(0.,seed.x),4.)*max(0.,1.-elapsed*1.78)*smoothstep(.0,.13,elapsed);
}
`,b=`uniform vec3 sunlight;
uniform float fade;
varying vec3 tint;
varying vec3 normalView;
varying vec3 eye;
varying float glint;
void main(){
 // A dithered coverage fade keeps distant fragments depth-correct.
 if(fade<.999 && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>fade)discard;
 vec3 N=normalize(normalView)*(gl_FrontFacing?1.:-1.);
 vec3 V=normalize(eye),L=normalize(mat3(viewMatrix)*sunlight);
 float key=max(0.,dot(N,L)),rim=pow(1.-max(0.,dot(N,V)),3.);
 float spec=pow(max(0.,dot(N,normalize(V+L))),40.);
 vec3 rgb=tint*(vec3(.19,.235,.31)+vec3(1.09,.92,.79)*key)+vec3(.73,.83,.94)*(.5*spec+.15*rim);
 gl_FragColor=vec4(rgb+vec3(1.,.51,.18)*glint*3.,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,x=`varying vec3 vRay;
varying vec2 vScreen;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uLook;
uniform vec2 uSize;
uniform vec4 uClip;
void main(){
  vec2 p=position.xy*uClip.zw+uClip.xy;
  vScreen=p;
  vRay=uLook+uRight*p.x*uSize.x+uUp*p.y*uSize.y;
  gl_Position=vec4(p,1.,1.);
}
`,S=`varying vec3 vRay;
varying vec2 vScreen;
uniform vec3 axisX;
uniform vec3 axisY;
uniform vec3 axisZ;
uniform vec3 eye;
uniform vec3 light;
uniform vec4 foregroundA;
uniform mat3 moment;
uniform float flatten;
uniform float c;
uniform float progress;
uniform float novaAge;
uniform float activity;
uniform float opacityScale;
uniform float exposure;
uniform sampler2D randomMap;

const float PI=3.14159265359;
const float SHELL=1.006;
float noiseField(vec3 point){
 vec3 cell=floor(point),f=fract(point);
 f=f*f*(3.-2.*f);
 vec2 p=cell.xy+f.xy+vec2(37.,17.)*cell.z;
 return mix(textureLod(randomMap,(p+.5)/256.,0.).x,
            textureLod(randomMap,(p+vec2(37.5,17.5))/256.,0.).x,f.z);
}
float randomCell(vec2 id){
 return textureLod(randomMap,(mod(id,256.)+.5)/256.,0.).x;
}

// Six landing sites. A corrugated wavefront advances along the cloud
// bands, leaving small islands of uncovered cloud between the colonies.
float arrivalAt(vec3 p,float detail){
 float shear=.118*sin(p.y*8.-.48)+.037*cos(p.y*19.6);
 p.xz=mat2(cos(shear),sin(shear),-sin(shear),cos(shear))*p.xz;
 float age=.173+.546*length(p-vec3(-.821,.519,.24));
 age=min(age,.331+.469*length(p-vec3(-.739,-.253,-.625)));
 age=min(age,.361+.457*length(p-vec3(.11,.189,.976)));
 age=min(age,.427+.454*length(p-vec3(.306,.934,-.187)));
 age=min(age,.297+.511*length(p-vec3(.866,-.151,-.477)));
 age=min(age,.476+.493*length(p-vec3(-.164,-.98,.114)));
 vec3 wind=p*vec3(3.4,6.1,3.4);
 float channel=noiseField(wind+vec3(8.7,1.3,9.1));
 float ridges=noiseField(3.7*wind+2.35*channel);
 float breakup=noiseField(13.9*wind+4.2*ridges);
 age+=(.187*(channel-.5)+.118*(ridges-.5)+.071*(breakup-.5)*detail)
       *smoothstep(.15,.43,age);
 return clamp(age,.151,.861);
}

void main(){
 vec3 ray=normalize(vRay);
 vec3 dir=vec3(dot(ray,axisX),dot(ray,axisY)*flatten,dot(ray,axisZ));
 float a=dot(dir,dir);
 // The ray moment is carried from the planet renderer in double precision
 // on distant views, avoiding cancellation when the disk is only pixels wide.
 vec3 angular=c>1.?(moment*vec3(vScreen,1.))/length(vRay):cross(eye,dir);
 float disc=SHELL*SHELL*a-dot(angular,angular);
 float aa=max(.000001,fwidth(disc)*.6);
 vec3 hit=(cross(dir,angular)-sqrt(max(0.,disc))*dir)/a;
 vec3 n=hit/SHELL;
 float footprint=max(length(dFdx(n)),length(dFdy(n)));
 if(disc < -aa||dot(eye,dir)>=0.)discard;
 if(foregroundA.w>0.&&dot(ray,foregroundA.xyz)>0.&&length(cross(ray,foregroundA.xyz))<foregroundA.w)discard;

 vec3 normal=normalize(n*vec3(1.,flatten,1.));
 float mu=sqrt(max(0.,disc)/a)/SHELL;
 float rim=pow(clamp(1.-mu,0.,1.),3.);
 float detail=1.-smoothstep(.009,.058,footprint);
 float birth=arrivalAt(n,detail);
 float age=progress-birth;
 if(age<-.106)discard;

 // Approximately equal-width meridian cells with wrapped IDs at the seam.
 // A second lattice divides each parent into 16 individual monoliths.
 float rows=146.;
 float latitude=asin(clamp(n.y,-1.,1.))/PI+.5;
 float longitude=atan(n.z,n.x)/(2.*PI)+.5;
 float row=min(rows-.001,latitude*rows);
 float band=floor(row);
 float columns=max(4.,floor(4.62*rows*sin((band+.5)*PI/rows)+.5));
 float u=longitude*columns+randomCell(vec2(band,41.));
 vec2 cell=vec2(u,row);
 vec2 index=vec2(mod(floor(u),columns),band);
 float seed=randomCell(index);
 float size=clamp(footprint*rows/PI,.0001,2.);
 float resolved=1.-smoothstep(.16,.88,size);
 vec2 uv=fract(cell)-.5;
 vec2 border=.5-abs(uv);
 float dist=min(border.x*.433,border.y);
 float grow=age+.104*(seed-.5)*(.36+.64*resolved);
 float edge=.004+.064*(1.-resolved);
 float plate=smoothstep(-edge,edge,grow+min(.034,dist*.19)*resolved);
 // The sub-pixel population converges to the mean of the same coverage
 // function. This keeps distant orbital jumps free from moiré.
 plate=mix(smoothstep(-.046,.044,age),plate,resolved);
 plate=mix(plate,1.,smoothstep(.888,.94,progress));
 float shade=smoothstep(-.098,.023,age)*.66;
 float mask=plate+(1.-plate)*shade;
 float limb=smoothstep(-aa,aa,disc);

 float sunlight=dot(normal,light);
 float day=smoothstep(-.13,.91,sunlight);
 vec3 halfVector=light-vec3(dot(ray,axisX),dot(ray,axisY),dot(ray,axisZ));
 float frost=pow(clamp(dot(normal,halfVector)/max(.0001,length(halfVector)),0.,1.),41.);
 float metal=(.29+day*.71)*(.68+(seed-.5)*.8*resolved);
 vec3 ice=vec3(.54,.691,.935);
 vec3 bronze=vec3(1.,.802,.631);
 vec3 ground=vec3(.005,.007,.012)+ice*metal*(.042+.113*rim);
 ground+=bronze*(.066*frost+.014*day)*(.68+seed*resolved);
 float bevel=1.-smoothstep(.0,.009+size*.81,dist);
 ground+=mix(ice,bronze,day)*bevel*resolved*(.026+.047*day+.066*rim);
 float fresh=smoothstep(-.012,.025,grow)*(1.-smoothstep(.024,.131,grow));
 ground+=bronze*day*resolved*fresh*(.083*bevel+.179*pow(seed,7.));
 vec2 fineBorder=.5-abs(fract(cell*4.)-.5);
 float fineDist=min(fineBorder.x*.433,fineBorder.y);
 float hairline=(1.-smoothstep(.0,.017+size*2.,fineDist))*(1.-smoothstep(.034,.12,size));
 ground+=ice*hairline*(.019+.026*day);
 ground+=ice*pow(rim,2.)*(.101+.25*day);

 // Residual copper light threads between settled plates, then glows out
 // from the seams before the first photospheric fractures break through.
 float heat=smoothstep(.683,.966,progress);
 float compression=smoothstep(0.,2.85,novaAge);
 float stress=noiseField(n*6.28+3.1*noiseField(n*2.96));
 float fissure=1.-smoothstep(.016,.194+.075*compression,abs(stress-.528));
 float phase=progress*29.+novaAge*.57;
 float pulse=1.+activity*.16*sin(phase+stress*24.);
 float hot=heat*pulse*(.29+fissure*.71)*(.19+.81*seed);
 float vein=mix(.046,bevel,resolved)+.093*hairline;
 vec3 copper=vec3(1.,.465,.171);
 ground+=copper*hot*(.42+.86*compression)*(vein+.068*fissure+.065*compression);
 ground+=vec3(1.,.481,.215)*heat*pow(rim,1.45)*(.075+.31*compression);
 vec3 color=ground*plate/max(.0001,mask);
 gl_FragColor=vec4(color*exposure,limb*mask*opacityScale);
}
`,C=`attribute vec4 source;
attribute vec4 course;
attribute vec4 life;
uniform vec3 axisX;
uniform vec3 axisY;
uniform vec3 axisZ;
uniform vec3 eye;
uniform vec3 light;
uniform float flatten;
uniform float progress;
uniform float novaAge;
uniform float opacityScale;
uniform float shadowPass;

centroid varying vec3 vLocal;
centroid varying vec3 vFromEye;
flat varying vec3 vSun;
centroid varying vec3 vObserver;
flat varying vec3 vNadir;
flat varying vec4 vState;

void main(){
 float birth=life.x,arrival=life.y,height=life.z,seed=life.w;
 float t=clamp((progress-birth)/(arrival-birth),0.,1.);
 bool colony=source.w<0.;
 // At ignition the settled slabs lift away from the mantle in a shock wave.
 float shock=novaAge-(2.2+.67*seed);
 float flare=smoothstep(0.,.21,shock)*(1.-smoothstep(.72,1.9,shock));
 bool eject=flare>.001;
 if((progress<birth||progress>=arrival)&&!eject){
  gl_Position=vec4(0.,0.,2.,1.);return;
 }
 vec3 squash=vec3(1.,flatten,1.);
 vec3 n,pathDir;
 float r,yaw,roll;
 float growth=birth<.001?1.:smoothstep(0.,.074,t);
 float fade=1.-smoothstep(.74,1.,t);
 if(colony){
  // Doubling colony descending in a widening spiral. All coordinates here
  // are in Jupiter's rotating frame, independent of cockpit and camera.
  vec3 start=normalize(vec3(-.943,.315,-.108));
  vec3 east=normalize(cross(start,vec3(0.,1.,0.)));
  vec3 north=cross(east,start);
  float clock=clamp(progress/.36,0.,1.);
  vec2 parent=vec2(source.z,course.x);
  float split=birth<.001?1.:smoothstep(0.,.048,progress-birth);
  vec2 xy=mix(parent,source.xy,split);
  float turn=clock*(1.3+2.7*clock);
  xy=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*xy;
  float drop=smoothstep(0.,1.,clock);
  r=3.065-2.045*drop+(.058+.08*seed)*sin(3.141593*t);
  float spread=mix(.56,.91,sin(3.141593*clock));
  float x=-.174+.48*sin(clock*3.6)+spread*xy.x;
  float y=.079+.195*clock+spread*xy.y;
  n=normalize(start*r+east*x+north*y);
  pathDir=normalize(cross(n,vec3(0.,1.,0.)));
  yaw=.94-.81*sin(clock*3.9)+(seed-.5)*clock*2.7;
  roll=-.29+clock*.86+(seed-.5)*clock*3.6;
  height*=1.-.86*drop;
 }else{
  // Small phase offsets across one inclined stream give it a leading edge,
  // a trailing braid and radial depth when seen edge-on.
  float angle=source.w*t;
  n=source.xyz*cos(angle)+course.xyz*sin(angle);
  pathDir=course.xyz*cos(angle)-source.xyz*sin(angle);
  r=1.008+course.w*pow(max(0.,1.-t),.78)+.084*sin(3.141593*t);
  yaw=.31+sin(7.*t+seed*3.)*.86;
  roll=1.+seed*1.14+.41*cos(t*4.5);
 }
 if(eject){
  float distanceOut=shock*shock*(.29+seed*.38);
  r=1.008+distanceOut;
  height=(.005+.012*seed)*flare;
  growth=fade=1.;
  yaw+=shock*2.6;
 }
 height*=growth*fade;
 if(height<.00012){gl_Position=vec4(0.,0.,2.,1.);return;}
 vec3 center=n*r;
 vec3 offset=center-eye;
 vec3 closest=eye+offset*clamp(-dot(eye,offset)/max(.000001,dot(offset,offset)),0.,1.);
 if(shadowPass<.5&&length(closest)<.998-.58*height){gl_Position=vec4(0.,0.,2.,1.);return;}
 // axisZ is north cross axisX in the ephemeris. Build the matching handed
 // frame here so all six outward faces retain their front winding.
 vec3 front=normalize(n*squash);
 vec3 east=normalize(pathDir/squash);
 vec3 top=normalize(cross(east,front));
 vec3 side=east*cos(roll)+top*sin(roll);
 top=top*cos(roll)-east*sin(roll);
 vec3 blade=side*cos(yaw)-front*sin(yaw);
 front=front*cos(yaw)+side*sin(yaw);
 float pitch=colony?.173+.38*sin(t*4.2):.28*sin(t*4.7+seed*3.);
 vec3 tip=top*cos(pitch)-front*sin(pitch);
 front=front*cos(pitch)+top*sin(pitch);
 top=tip;
 mat3 basis=mat3(blade,top,front);
 mat3 inverseBasis=transpose(basis);
 vec3 p=position*vec3(.212,.5,.047)*height;
 vec3 delta=offset/squash+basis*p;
 float shadowOpacity=1.;
 if(shadowPass>.5){
  // Intersect sunlight through each centre with the cloud spheroid. The
  // small prism is then projected onto that point's local tangent plane.
  vec3 sun=normalize(light*squash);
  vec3 base=center-sun*dot(center,sun);
  float d2=1.-dot(base,base);
  if(d2<.014||dot(center,sun)<=0.){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 hit=base+sun*sqrt(d2);
  float visible=dot(hit,normalize(eye-hit));
  if(visible<=.02){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 corner=squash*(basis*p);
  vec3 point=hit+(corner-sun*dot(corner,hit)/sqrt(d2));
  delta=(point-eye)/squash;
  shadowOpacity=smoothstep(.02,.23,visible)*smoothstep(.014,.22,d2);
 }
 vec3 world=axisX*delta.x+axisY*delta.y+axisZ*delta.z;
 vec4 clip=projectionMatrix*viewMatrix*vec4(world,0.);
 // The distant planetary pass has its own depth interval. This keeps
 // overlapping slabs well separated even at the limb.
 clip.z=.6*clip.w-.053*max(.025,length(eye)-1.4);
 gl_Position=clip;
 vLocal=position;
 vFromEye=delta*squash;
 vSun=inverseBasis*light;
 vObserver=inverseBasis*(-delta);
 vNadir=inverseBasis*normalize(-center/squash);
 float sunAltitude=dot(normalize(n*squash),light);
 float horizon=-sqrt(max(0.,1.-1./(r*r)));
 float lit=smoothstep(horizon-.025,horizon+.027,sunAltitude);
 vState=vec4(lit,seed,opacityScale*shadowOpacity*min(1.,height*380.),flare);
}
`,w=`uniform vec3 eye;
uniform vec3 axisX;
uniform vec3 axisY;
uniform vec3 axisZ;
uniform float flatten;
uniform vec4 foregroundA;
uniform float activity;
uniform float exposure;
uniform float progress;
uniform float shadowPass;
uniform sampler2D randomMap;

centroid varying vec3 vLocal;
centroid varying vec3 vFromEye;
flat varying vec3 vSun;
centroid varying vec3 vObserver;
flat varying vec3 vNadir;
flat varying vec4 vState;

void main(){
 vec3 coord=abs(vLocal);
 vec3 face=coord.x>coord.y&&coord.x>coord.z?vec3(1.,0.,0.):
           coord.y>coord.z?vec3(0.,1.,0.):vec3(0.,0.,1.);
 vec3 normal=sign(vLocal)*face;
 vec3 pixels=max(fwidth(vLocal),vec3(.00001));
 vec3 d=(1.-coord+face*64.)/pixels;
 float edge=clamp(min(d.x,min(d.y,d.z)),0.,6.);
 if(foregroundA.w>0.){
  // Undo the oblate limb transform to test the same sky ray as the mantle.
  vec3 ray=normalize(axisX*vFromEye.x+axisY*(vFromEye.y/flatten)+axisZ*vFromEye.z);
  if(dot(ray,foregroundA.xyz)>0.&&length(cross(ray,foregroundA.xyz))<foregroundA.w)discard;
 }
 if(shadowPass>.5){
  gl_FragColor=vec4(.02,.015,.025,vState.z*(.25+.17*smoothstep(0.,2.3,edge)));
  return;
 }
 // Clip the actual silhouette at the planet's limb, not the instance centre.
 float f=clamp(-dot(eye,vFromEye)/max(.000001,dot(vFromEye,vFromEye)),0.,1.);
 vec3 closest=eye+f*vFromEye;
 if(dot(closest,closest)<1.)discard;
 if(vState.w>.0){
  // Incandescent fragments are smaller than a pixel as the shock arrives.
  // Their brightness is emissive, independent of sub-pixel face normals.
  float incandescent=clamp(vState.w,0.,1.);
  gl_FragColor=vec4(vec3(1.,.452,.138)*(.81+.24*vState.y+.23*activity)*exposure,
                   vState.z*incandescent);
  return;
 }

 vec3 viewDir=normalize(vObserver);
 vec3 reflection=reflect(-viewDir,normal);
 float seed=vState.y,lit=vState.x;
 float facing=clamp(dot(viewDir,normal),0.,1.);
 float sun=clamp(dot(vSun,normal),0.,1.)*lit;
 float fresnel=pow(1.-facing,3.);
 float ground=smoothstep(.29,.92,dot(reflection,vNadir));
 float glint=clamp(dot(reflection,vSun),0.,1.);
 vec3 ice=vec3(.57,.74,.96),amber=vec3(1.,.61,.305);
 vec3 rock=vec3(.009,.013,.022)*(.67+.77*seed);
 rock+=ice*(.014+.127*face.x+.067*face.y)*(.18+.82*sun);
 rock+=ice*fresnel*(.033+.069*lit);
 rock+=vec3(.91,.67,.51)*ground*(.011+.155*lit)*(.58+.42*fresnel);
 rock+=vec3(1.,.88,.74)*lit*(.096*pow(glint,19.)+.52*pow(glint,245.));
 // A soft reflected band moves across the polished exterior as each slab
 // turns. The fine grain is locked to the prism and mip filtered.
 float sheen=clamp(.42+.24*reflection.x+.25*reflection.y+.39*vLocal.y+.086*vLocal.x,0.,1.);
 float grain=textureLod(randomMap,vec2(seed)+vLocal.xy*vec2(.125,.63),log2(max(1.,pixels.y*161.))).x-.5;
 rock+=ice*(.093*sheen*sheen+.009*grain)*(.28+.72*lit);
 rock+=amber*face.x*(.087+.089*sheen)*sun;
 // The bevel is narrower than one pixel in distant streams. Integrate its
 // highlight with the pixel footprint instead of flashing white at glances.
 float footprint=max(pixels.x*.42,max(pixels.y,pixels.z*.094));
 float resolved=1.-smoothstep(.038,.41,footprint);
 float line=exp(-1.85*edge*edge)*resolved;
 vec3 trim=mix(ice*.24,vec3(1.,.875,.69),sun);
 rock+=line*trim*(.26+lit*(.29+.17*activity))*(.51+.91*sheen);
 float limb=1.-clamp(abs(dot(vNadir,viewDir)),0.,1.);
 rock+=mix(ice,amber,sun)*(.022+.081*limb+.076*sun)*(1.-resolved)*(.63+.37*lit);
 float fusion=smoothstep(.68,.94,progress);
 rock+=amber*line*(.02+fusion*.59);
 gl_FragColor=vec4(rock*exposure,vState.z);
}
`,T=`precision highp float;
varying vec3 vRay;
uniform sampler2D uFlux;
uniform mat3 uLocal;
uniform vec4 foregroundA;
uniform vec4 uObserver; // camera in Rj, equator / pole
uniform vec4 uNova;     // seconds since blackout, front radius, low detail, reduce flashes
uniform vec4 uMotion;   // two continuous circular flows

const vec3 copper=vec3(1.,.242,.046);
const vec3 gold=vec3(1.,.575,.21);
const vec3 ice=vec3(.195,.634,1.);
const vec3 pole=vec3(.234,.929,.287);

vec3 unit3(vec3 p){return p*inversesqrt(max(1.e-12,dot(p,p)));}

// Four independent advecting scalar fields from the simulation's noise atlas.
vec4 flux(vec3 p){
 vec3 cell=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec2 uv=(cell.xy+cell.z*vec2(37.,17.)+f.xy+.5)/256.;
 return mix(textureLod(uFlux,uv,0.),textureLod(uFlux,uv+vec2(37.,17.)/256.,0.),f.z);
}

// On the encased spheroid the first ruptures follow a connected pressure
// field. The same field delays ignition inside darker, cooler cells.
vec4 photosphere(vec3 n,float mu,float px,float flare){
 float age=uNova.x;
 vec3 flow=uMotion.xyz;
 vec4 eddy=flux(n*3.79+.31*flow);
 vec4 band=flux(n*10.4+2.25*eddy.zyx+.47*flow);
 vec3 curl=(eddy.xyz-.5)*3.02+(band.zyx-.5);
 vec4 sheet=flux(n*32.1+curl*2.35+.68*flow);
 vec4 braid=flux(n*97.6+sheet.yzw*1.76+curl*4.+uMotion.zwx);
 float branch=eddy.x+.33*band.w+.104*sheet.y+.042*braid.z;
 float wake=dot(eddy.zw,vec2(.64,.36))+.182*band.y+.074*sheet.z;
 float lead=dot(n,vec3(.19,.35,.23))+.77*(branch-.72);
 float on=smoothstep(2.07,3.54,age+lead);
 float opening=smoothstep(0.,2.8,age+.33*lead);
 vec4 result=vec4(0.);
 if(age<4.8){
  float d=min(abs(branch-.736),abs(wake-.621)*1.37);
  float fracture=exp(-d/(.0036+.017*opening+px*.76));
  float heat=exp(-d*11.7)*(.3+sheet.a);
  float line=smoothstep(.03,1.9,age)*(.48+.64*band.z);
  vec3 seam=(copper*heat*.72+gold*fracture*(1.+opening))*line;
  seam+=vec3(.91,.077,.014)*pow(opening,3.)*band.z*1.15;
  result=vec4(seam,.38*line*(fracture+.28*heat));
 }
 if(on>0.){
  // A surface texel stretches along the limb. Filter the finest plumes
  // there so that an orbiting camera doesn't turn them into flashing grit.
  float texel=px*inversesqrt(max(mu,.054));
  float resolution=1.-smoothstep(.007,.039,texel);
  float filament=exp(-14.*abs(sheet.x+.225*braid.z-.65));
  float cells=braid.x-.5;
  float fine=1.-smoothstep(.0012,.008,texel);
  if(fine>0.){
   vec4 grain=flux(n*311.2+braid.yzw*1.76+flow*1.3);
   cells+=fine*(grain.a-.5)*.84;
   if(texel<.0026&&uNova.z<.5)cells+=.52*(1.-smoothstep(.0008,.0026,texel))*
    (flux(n*877.4+grain.xyz*1.7+uMotion.zwx*2.1).b-.5);
  }
  float spot=smoothstep(.736,.835,.47*eddy.y+.33*band.x+.15*sheet.z+.05*braid.x);
  float edge=sqrt(mu);
  float field=.31*(wake-.62)+.213*(band.g-.5);
  float convection=.28*(sheet.w-.5)+.195*cells+.086*filament-.61*spot;
  float heat=.595+.18*edge+field+resolution*convection;
  vec3 sun=mix(vec3(.33,.031,.009),vec3(1.09,.425,.078),smoothstep(.12,.607,heat));
  sun=mix(sun,vec3(1.31,1.024,.687),smoothstep(.51,.974,heat));
  sun*=.66+.36*edge;
  sun+=vec3(1.,.35,.096)*filament*.176*resolution;
  sun+=flare*(.18+.45*band.w)*vec3(.79,.71,.581);
  sun+=gold*.25*exp(-abs(age+lead-3.17)*5.);
  result=mix(result,vec4(sun,1.),on);
 }
 return result;
}

// Magnetic arches intersect inclined planes anchored at pairs of active
// latitudes. Both footpoints vanish as they rotate behind the star.
vec3 arches(vec3 rd,vec3 q,float start,float stop,float px,float flare){
 vec3 total=vec3(0.);
 for(int i=0;i<18;i++){
  if(i>=10&&uNova.z>.5)break;
  float id=float(i),phi=id*2.399963;
  float y=(i<10?-.85+.187*id:-.87+.246*(id-10.));
  float limb=sqrt(max(0.,1.-y*y));
  vec3 radial=i==0?normalize(vec3(.099,.608,.816)):vec3(limb*cos(phi),y,limb*sin(phi));
  vec3 east=unit3(cross(radial,vec3(0.,1.,0.)));
  vec3 axis=unit3(cross(east,radial)+east*.61*sin(3.13*phi));
  vec3 side=cross(radial,axis);
  float facing=dot(rd,side);
  if(abs(facing)<.056)continue;
  float t=-dot(q,side)/facing;
  if(t<start||t>stop)continue;
  vec3 p=q+t*rd;
  float height=dot(p,radial)-.977;
  float life=.5+.5*dot(uMotion.xy,vec2(cos(phi),sin(phi)));
  float width=i==0?.197:.071+.041*life;
  float apex=width*(.873+.631*life+.53*flare);
  vec2 uv=vec2(dot(p,axis)/width,height/apex);
  if(height<.0||dot(uv,uv)>2.18)continue;
  vec4 a=flux(p*24.1+uMotion.xyz*.362);
  vec4 b=flux(p*91.2+a.xyz*1.21+uMotion.zwx*.78);
  float arc=length(uv+.073*(a.xy-.5))+.049*(b.z-.5);
  vec3 ds=abs(arc-vec3(1.,.895,.746)-.083*(a.zyx-.5));
  float w=max(.018,px/width);
  vec3 strands=exp(-ds*ds/(w*w));
  float thread=dot(strands,vec3(.93,.65,.41))*min(1.,.032/w);
  float haze=.392*exp(-abs(arc-.955)*6.13)+.58*exp(-height*32.);
  float power=(i==0?.94:.43)+.58*life+.61*flare;
  float gain=smoothstep(.056,.25,abs(facing))*(1.-smoothstep(1.24,1.47,arc));
  total+=mix(copper,gold,a.z)*power*gain*(.37+b.y)*(haze+thread);
 }
 return total;
}

// Radially stretched streamers are fixed to the magnetic axis, so banking
// or moving behind the star never rotates a camera-facing texture in space.
vec3 corona(vec3 direction,float r,float px,float flare){
 float tail=max(0.,r-1.);
 float lat=dot(direction,pole);
 vec3 advect=uMotion.xyz*.41-direction*tail*.79;
 vec4 field=flux(direction*9.73+advect*.29);
 vec4 plume=flux(direction*30.4+field.yzw*1.74+advect);
 vec4 braid=flux(direction*111.3+plume.wyz*1.64+advect*1.52);
 float current=.51*field.z+.33*plume.x+.16*braid.y;
 float strand=mix(pow(.43+1.17*current,3.71),1.,smoothstep(.008,.127,px));
 float jet=pow(abs(lat),6.)*.67;
 float reach=(.22+jet+.44*field.b+flare*.73);
 float live=smoothstep(.0,3.8,uNova.x);
 float edge=exp(-abs(r-1.)*83.);
 float sheath=exp(-tail*10.5);
 float haze=exp(-tail*1.68/reach);
 float spill=.24*live+.25*flare;
 vec3 light=copper*(.45*sheath+.125*haze)*strand*live;
 light+=gold*strand*edge*(.47+braid.w)*live;
 light+=vec3(1.,.703,.457)*spill*haze*(.57+plume.b);
 light+=vec3(.574,.45,.69)*(strand+.13)*(.077+jet*.192)*exp(-tail*.94)*live;
 return light*smoothstep(.965,1.001,r)*(1.-smoothstep(5.5,9.,r));
}

// Length of the visible part of a hollow shell on one side of closest
// approach. A camera inside the shock sees the opposite wall ahead of it.
float chord(float h2,float radius,float width,float start,float stop,float side){
 float outer=sqrt(max(0.,radius*radius-h2));
 float inner=sqrt(max(0.,(radius-width)*(radius-width)-h2));
 vec2 pair=side>0.?vec2(inner,outer):vec2(-outer,-inner);
 return max(0.,min(pair.y,stop)-max(pair.x,start));
}

vec3 wave(vec3 rd,vec3 q,float start,float stop,float radius,float px){
 vec3 v=q/radius;
 float h2=dot(v,v),a=start/radius,b=stop/radius;
 if(h2>1.23||a>1.11||b< -1.11)return vec3(0.);
 vec3 light=vec3(0.);
 for(int i=0;i<2;i++){
  float side=i==0?-1.:1.;
  if((i==0&&a>=0.)||(i==1&&b<=0.))continue;
  float slope=1.-h2;
  float t=side*sqrt(.5*(slope+sqrt(slope*slope+.00076)));
  vec3 p=v+rd*clamp(t,a,b);
  vec4 drift=flux(p*4.82+uMotion.xyz*.11);
  vec4 twist=flux(p*17.35+drift.xyw*2.12+uMotion.zwx*.27);
  vec4 fold=flux(p*59.6+twist.wzy*1.423);
  float shape=.041*(drift.y-.5)+.019*(twist.x-.5)+.009*(fold.a-.5);
  float outer=1.+shape;
  float thick=max(.008,px/radius);
  float front=chord(h2,outer,thick,a,b,side)*(.008/thick);
  float bloom=chord(h2,outer+.009,.05,a,b,side);
  float wind=chord(h2,outer-.023,.085,a,b,side);
  float after=chord(h2,.912+2.23*shape,.019,a,b,side);
  float haze=chord(h2,1.062+1.31*shape,.069,a,b,side);
  float knot=.31*drift.r+.44*twist.g+.25*fold.b;
  float glow=.135+3.53*knot*knot*knot;
  vec3 leading=mix(ice,vec3(.77,.902,1.),twist.a);
  vec3 trailing=mix(vec3(.61,.094,.038),gold,fold.b);
  vec3 veil=mix(vec3(.345,.101,.489),ice,drift.b);
  light+=(leading*(front*5.61+bloom*.81)+trailing*(wind*.53+after*1.67)+veil*haze*.54)*glow;
 }
 return light;
}

// A slower, turbulent pair of lobes and an equatorial torus. Integrate the
// emitting gas between the eye and the first opaque surface, in a frame
// expanding with the nebula. Sampling is stable between frames.
vec4 outflow(vec3 rd,vec3 q,float start,float stop,float age){
 float t=max(0.,age-3.);
 float radius=1.+.282*t/(1.+.026*t);
 vec3 v=q/radius;
 float h2=dot(v,v);
 if(h2>1.239)return vec4(0.);
 float l=sqrt(max(0.,1.239-h2));
 float a=max(start/radius,-l),b=min(stop/radius,l);
 if(b<=a)return vec4(0.);
 float count=uNova.z>.5?8.:16.;
 float stepSize=(b-a)/count;
 vec3 light=vec3(0.);
 float depth=0.;
 for(int i=0;i<16;i++){
  if(float(i)>=count)break;
  vec3 p=v+(a+(float(i)+.5)*stepSize)*rd;
  float r=length(p);
  if(r<.25)continue;
  vec3 n=p/r;
  float lat=dot(n,pole);
  vec4 mass=flux(3.23*n+1.62*p+uMotion.xyz*.19);
  vec4 knots=flux(10.47*n+3.41*p+mass.yzw*2.112+uMotion.zwx*.341);
  float z=lat+.156*(mass.x-.5)+.05*(knots.w-.5);
  float dust=mass.z*.56+knots.r*.44;
  float shell=.584+.373*z*z+.249*(mass.y-.5)+.134*(knots.z-.5);
  float bell=(r-shell)*6.9;
  float ring=(r-.77+.16*(mass.a-.5))*9.1;
  float skirt=exp(-ring*ring-38.*z*z);
  float hot=exp(-bell*bell);
  float rift=smoothstep(.03,.294,abs(abs(z)-.39+.114*(mass.a-.5)));
  float gas=hot*(.42+.59*abs(z))*(.2+.93*rift)+.79*skirt;
  if(gas<.008)continue;
  // Keep the fine ionised filaments in dense knots on mobile. Skip that
  // texture pair in the diffuse gas and fade across the density threshold.
  float field=1.;
  float detail=uNova.z>.5?smoothstep(.094,.273,gas):1.;
  if(detail>0.){
   vec4 fiber=flux(38.1*n+4.19*p+knots.xyz*1.93+uMotion.zwx*.482);
   float line=.32+1.54*fiber.b+1.47*exp(-abs(fiber.x+.44*knots.b-.731)*16.);
   field=mix(1.,line,detail);
  }
  float density=gas*field*stepSize*pow(max(.0,dust*1.72),3.7);
  vec3 hue=mix(vec3(.11,.072,.237),vec3(.209,.64,.928),.26+abs(z)*.74);
  vec3 c=mix(hue,mix(vec3(.662,.126,.041),vec3(1.,.681,.262),knots.y),
   smoothstep(.373,.712,dust+.23*skirt-.172*abs(lat)));
  light+=c*density*(1.-depth);
  depth+=(1.-depth)*(1.-exp(-density*.74));
 }
 return vec4(light,depth);
}

void main(){
 vec3 ro=uObserver.xyz,rd=normalize(uLocal*vRay);
 float d=length(ro);
 float px=max(1.e-5,max(length(dFdx(rd)),length(dFdy(rd)))*d);
 float age=uNova.x,shock=uNova.y;
 float boost=1.-uNova.w*.71;
 float flare=smoothstep(2.14,3.84,age)*(1.-smoothstep(4.,8.42,age))*boost;
 float flash=smoothstep(2.8,3.74,age)*(1.-smoothstep(15.,27.,age));
 float cloud=smoothstep(3.45,7.8,age)*(1.-smoothstep(22.,44.,age));
 float start=dot(ro,rd);
 vec3 q=cross(rd,cross(ro,rd));
 float h=length(q);
 float reach=max(max(9.,flash>0.?shock*1.113:0.),px*7.);
 if(age<=.0||h>reach||start>reach)discard;
 if(foregroundA.w>0.){
  vec3 ray=normalize(vRay);
  if(dot(ray,foregroundA.xyz)>0.&&length(cross(ray,foregroundA.xyz))<foregroundA.w)discard;
 }

 // Convolve the distant source with a small lens response before its disc
 // shrinks below a pixel. Preserve its direction, including off-axis views.
 float distant=smoothstep(.28,1.16,px);
 vec4 pointSource=vec4(0.);
 if(distant>0.){
  if(start>=0.)discard;
  float footprint=max(1.,px);
  float s=h/footprint;
  float core=exp(-s*s);
  float halo=exp(-.72*s)*(1.-smoothstep(4.,7.,s));
  float response=(.34+.66*min(1.,4./px))*smoothstep(.3,3.8,age);
  pointSource=vec4((vec3(1.,.89,.621)*core+.286*gold*halo)*response,core*response);
  if(distant>=1.){gl_FragColor=pointSource;return;}
 }

 vec3 scale=vec3(1.,uObserver.w,1.);
 vec3 s=ro*scale,u=normalize(rd*scale);
 vec3 closest=cross(u,cross(s,u));
 float r=length(closest);
 float axis=dot(s,u);
 float aa=clamp(px*.65,.00005,.4);
 float disc=(1.-smoothstep(1.-aa,1.+aa,r))*step(axis,0.);
 float mu=sqrt(max(0.,1.-r*r));
 float stop=1.e6;
 vec4 result=vec4(0.);
 if(disc>0.||dot(s,s)<1.){
  bool inside=dot(s,s)<1.;
  vec3 n=unit3(closest+u*(inside?mu:-mu));
  if(inside)disc=1.;
  result=photosphere(n,mu,px,flare)*disc;
  if(disc>.5)stop=inside?start:start+max(0.,(-axis-mu)/length(rd*scale));
 }
 vec3 glow=vec3(0.);
 // At low altitude the eye sits in the corona. Once the tangent point
 // passes behind us the near half of the column is still visible. Fade
 // its optical depth and sample the tail instead of cutting the sky in two.
 float column=1.-smoothstep(-.28,.32,axis);
 if(column>0.&&r<9.){
  float back=max(0.,axis);
  float tailRadius=axis<=0.?r:sqrt(r*r+1.85*back*back);
  if(tailRadius>.965)glow+=corona(closest/max(.001,r),tailRadius,px,flare);
  if(age>2.&&h>.86&&h<1.53&&px<.086)glow+=arches(rd,q,start,stop,px,flare)*
   smoothstep(2.,4.,age)*(1.-smoothstep(.044,.086,px));
  float glare=.148*exp(-.51*tailRadius)+.18*flare*exp(-.45*tailRadius);
  glow+=vec3(1.,.593,.309)*glare*smoothstep(.7,3.8,age)*(1.-smoothstep(5.5,9.,tailRadius));
  glow*=column;
 }
 if(cloud>0.){
  vec4 dust=outflow(rd,q,start,stop,age)*cloud;
  result.rgb*=1.-dust.a*.31;
  glow=glow*(1.-dust.a*.68)+dust.rgb*1.28;
  result.a+=dust.a*(1.-result.a);
 }
 if(flash>0.)glow+=wave(rd,q,start,stop,shock,px)*flash*(.5+.5*boost);
 vec3 rgb=result.rgb+glow;
 // Soft shoulder in sky display space. Keep the flash gold even when the
 // gas, the limb and the hot face coincide in a single pixel.
 vec3 over=max(rgb-.773,vec3(0.));
 rgb=min(rgb,vec3(.773))+.227*(1.-exp(-over/.227));
 gl_FragColor=mix(vec4(rgb,clamp(result.a,0.,1.)),pointSource,distant);
}
`,E=`varying vec3 vRay;
uniform vec3 axisX,axisY,axisZ;
uniform vec3 eye,light,magnetic;
uniform float flatten,phase,altitude;
uniform sampler2D flow;
uniform int samples;
const float R=6378.137;
const float low=1.+83./R;
const float high=1.+337./R;
float sq(float t){return t*t;}
float bell(float t){return exp(-t*t);}
vec4 turbulence(vec2 p){
 vec2 t=floor(p),u=fract(p);
 return textureLod(flow,(t+u*u*(3.-2.*u)+.5)/256.,0.);
}
// The magnetic footpoint varies with altitude along a dipole field line.
// Integrate the emission over the visible arc, clipping it at solid Earth.
vec3 curtains(vec3 p,float h,vec3 e1,vec3 e2){
 float r=length(p);
 vec3 unit=p/r;
 float latitude=dot(unit,magnetic);
 float night=1.-smoothstep(-.31,-.015,dot(unit,light));
 if(abs(latitude)<.844||night<.003)return vec3(0.);
 vec2 polar=vec2(dot(unit,e1),dot(unit,e2))/sqrt(r);
 float rad=length(polar);
 vec2 angle=polar/max(rad,.0001);
 vec2 wave=vec2(sin(phase*6.),cos(phase*6.));
 float side=sign(latitude);
 float base=.361+.017*dot(angle,vec2(.76,.64))+.012*side+.0035*cos(phase*12.);
 float across=rad-base;
 if(abs(across)>.124)return vec3(0.);
 vec2 ring=angle*11.+side*33.;
 vec4 broad=turbulence(ring*.326+wave*.79);
 vec2 vortex=(broad.yz-.5)*2.;
 vec4 arc=turbulence(ring*.897+wave*1.1+vortex);
 vec2 warp=ring*2.88+vortex*1.95+(arc.xy-.5)*1.3+wave*1.6;
 vec4 fold=turbulence(warp);
 vec4 fold2=turbulence(4.35*warp+fold.zw*2.+vortex+wave);
 float ribbon=across+.064*(broad.x-.5)+.028*(arc.z-.5)+.012*(fold.x-.5)+.0023*(fold2.x-.5);
 float broadGlow=bell(ribbon*29.);
 float fine=bell(ribbon*193.);
 float narrow=bell((ribbon+.011+.014*(arc.y-.5))*322.);
 float farArc=ribbon-.046+.037*(arc.y-.5)+.024*(fold.z-.5);
 float bands=1.45*fine*.74+.70*narrow+bell(farArc*156.)*(.09+.63*broad.w)+
             .27*bell((ribbon-.019-.024*(arc.w-.5))*122.);
 float raylets=.62+.82*fold2.g+.42*turbulence(19.*warp+wave*4.4).z;
 float intensity=(.064*broadGlow+bands*(.22+.68*arc.x+fold.w*.39)*raylets)*
    (.47+.84*broad.y)*(.74+.26*sin(phase*4.+broad.x*8.));
 // The lower edge is sharp. Higher oxygen emission is taller and diffuse.
 float floorKm=94.+12.*fold2.b+7.*arc.y;
 float z=h-floorKm;
 float green=smoothstep(-6.,11.,z)*exp(-max(0.,z-8.)*(.017+.017*arc.y));
 float red=bell((h-227.-46.*arc.x)/68.);
 float nitrogen=bell((z+.9)/8.6);
 vec3 emissive=vec3(.102,1.08,.51)*green+vec3(.412,.072,.185)*red*.46+
   vec3(.56,.099,.46)*nitrogen*.68+vec3(.128,.134,.57)*bell((z-41.)/41.)*.176;
 return night*intensity*emissive*(1.-smoothstep(291.,337.,h));
}
void main(){
 vec3 rd=normalize(vec3(dot(vRay,axisX),dot(vRay,axisY)*flatten,dot(vRay,axisZ)));
 float b=dot(eye,rd);
 float c=dot(eye,eye);
 float m=c-b*b;
 float top=high*high-m;
 if(top<=0.)discard;
 float root=sqrt(top);
 float first=max(0.,-b-root),last=-b+root;
 if(m<1.&&b<0.)last=min(last,-b-sqrt(1.-m));
 if(last<=first)discard;
 float inner=sqrt(max(0.,low*low-m));
 float exitA=clamp(-b-inner,first,last),enterB=clamp(-b+inner,first,last);
 float lengthA=exitA-first;
 float span=lengthA+last-enterB;
 if(span<=.00001)discard;
 vec3 p=eye+rd*(first+span*.45);
 if(dot(p,light)>.42&&dot(eye+rd*last,light)>.31)discard;
 vec3 sum=vec3(0.);
 // A separate thin airglow shell keeps the limb continuous at lower latitudes.
 if(m>1.&&b<0.&&b+first<0.){
  float tangentKm=(sqrt(m)-1.)*R;
  float dark=1.-smoothstep(-.27,.0,dot(eye-rd*b,light));
  sum+=dark*(vec3(.018,.069,.056)*bell((tangentKm-91.)/11.)+
             vec3(.063,.022,.012)*bell((tangentKm-96.)/6.)+
             vec3(.022,.007,.012)*bell((tangentKm-201.)/53.));
 }
 float atFirst=dot(eye+rd*first,magnetic);
 float atLast=dot(eye+rd*last,magnetic);
 if(max(abs(atFirst),abs(atLast))>.84){
  vec3 east=normalize(cross(magnetic,vec3(1.,0.,0.)));
  vec3 south=cross(east,magnetic);
  vec3 color=vec3(0.);
  // Keep the near branch independent of the far branch as the ray rises
  // over the limb. Only the far branch crosses dense intervening air.
  for(int branch=0;branch<2;branch++){
   bool outbound=branch==1;
   float innerEnd=outbound?enterB:exitA;
   float path=outbound?last-enterB:lengthA;
   if(path<=.000001)continue;
   float attenuation=outbound&&b<0.?smoothstep(1.,1.014,m):1.;
   if(attenuation<=.0001)continue;
   float z=clamp(1.-path*1.76,.08,.56);
   int count=outbound&&b<0.?max(6,samples/2):samples;
   float k=1./float(count);
   vec3 part=vec3(0.);
   float start=0.;
   for(int j=0;j<28;j++){
    if(j>=count)break;
    float u=float(j+1)*k;
    float stop=u*(1.-z+z*u);
    float t=.5*(start+stop)*path;
    vec3 loc=eye+rd*(innerEnd+(outbound?t:-t));
    part+=curtains(loc,(length(loc)-1.)*R,east,south)*min(93.,(stop-start)*path*R);
    start=stop;
   }
   color+=attenuation*part;
  }
  float filterByHeight=mix(.82,1.,smoothstep(0.,9500.,altitude));
  sum+=filterByHeight*(1.-exp(-color*.0066));
 }
 gl_FragColor=vec4(sum,1.);
}
`,D=`// False-color UV (Jupiter, Saturn, Uranus) and infrared (Neptune) emission.
// The emission curves are fixed in the body's magnetic frame.
varying vec3 vRay;
uniform vec3 axisX,axisY,axisZ;
uniform vec3 eye;
uniform float flatten,phase,shimmer,pixel;
uniform vec3 dipole,meridian,east;
uniform vec3 northFoot[4],southFoot[4];
uniform vec4 shell; // equatorial radius, peak height, thickness (km), colatitude (rad)
uniform int planet,steps;
uniform sampler2D flow,ringProfile;
uniform vec2 ringLimits;

float bell(float x){return exp(-x*x);}
float gauss2(vec2 x){return exp(-dot(x,x));}
mat2 turn(float t){
 float c=cos(t),s=sin(t);
 return mat2(c,s,-s,c);
}
vec3 jitter(vec2 uv){
 vec2 i=floor(uv),t=fract(uv);
 return textureLod(flow,(i+.5+t*t*(3.-2.*t))/256.,0.).rgb-.5;
}
vec2 magnet(vec3 p){
 return vec2(dot(p,meridian),dot(p,east));
}
// Each satellite gets two emission spots with a wake along the magnetic
// parallel. Io drives the brightest and longest train. Callisto is faint
// and normally hard to separate from the main oval.
vec3 spots(vec2 xy,float side,float blur){
 vec3 color=vec3(0.);
 for(int i=0;i<4;i++){
  vec3 spot=side>0.?northFoot[i]:southFoot[i];
  vec2 foot=magnet(spot);
  float r=length(foot);
  float arc=(xy.y*foot.x-xy.x*foot.y)/max(r,.01);
  float lat=length(xy)-r;
  if(dot(xy,foot)<0.||abs(lat)>.075)continue;
  float intensity=i==0?1.:i==1?.44:i==2?.61:.18;
  float width=(i==0?.009:i==1?.0055:.0064)+blur;
  float point=gauss2(vec2(arc*.65,lat)/width);
  float halo=gauss2(vec2(arc*.58,lat)/(width*3.1));
  float trail=exp(-abs(arc)*(i==0?7.:27.))*smoothstep(-.012,.013,arc);
  float path=lat-.004*sin(arc*52.+phase)*smoothstep(.0,.04,arc);
  float rib=bell(path/(.55*width))*(.8+.20*cos(arc*177.-phase));
  color+=intensity*(vec3(1.,.98,.88)*point*1.6+vec3(.17,.48,1.)*halo*.75+
        vec3(.33,.66,1.)*trail*(rib+bell(path/(width*1.6))*.3));
 }
 return color;
}
vec3 radiance(vec3 p,float dh,float blur){
 float m=dot(p,dipole);
 if(abs(m)<.778)return vec3(0.);
 float side=sign(m);
 vec2 uv=magnet(p);
 // Flux tubes spread gently as altitude increases. Work in a circular
 // coordinate patch to avoid any branch discontinuity at the meridian.
 vec2 xy=uv*inversesqrt(max(.9,1.+dh*shell.z/shell.x));
 float rho=length(xy);
 vec2 radial=xy/max(.001,rho);
 float angle=asin(clamp(rho,.0,1.));
 vec2 u=turn(.235*phase*side)*xy;
 vec3 n=jitter(11.*u+vec2(.65,side*3.5));
 vec3 eddies=jitter(46.*u+1.07*n.rg+vec2(-.33,.16)*phase);
 vec3 fine=jitter(154.*u+1.41*eddies.rg+vec2(.21,.56)*phase);
 float wrinkle=.009*eddies.x+.003*fine.y;
 float shade=.42+.41*n.z+.38*eddies.z+.29*fine.z;
 float flowRate=phase*side;
 float fold=dot(turn(.21*flowRate)*radial,vec2(.7,.64));
 float d=angle-shell.w-.033*n.y-wrinkle-.014*fold;
 // A broad and a narrow sector break the symmetry of the Jovian oval.
 // The irregular outline is illustrative. A high-order Juno field model
 // would also change the mapping of individual moon footprints.
 vec2 arcDir=turn(.78*side)*radial;
 float widening=bell((arcDir.y-.36)/.39)*smoothstep(.0,.56,arcDir.x);
 float kink=bell((arcDir.x+.35)/.31)*smoothstep(.25,.91,-arcDir.y);
 if(planet==0)d+=.039*widening-.028*kink+.019*arcDir.x*arcDir.y;
 float w=.0044+blur;
 float arc=bell(d/w)*(.0044/w);
 float layer=bell((d-.004)/.019);
 float diffuse=bell(d/.058);
 float second=d-.046-.03*n.r-.013*eddies.z;
 float outer=bell(second/(.0036+blur))*.004/(.004+blur);
 float rift=bell((d+.021+.019*n.g)/(.0024+blur))*.003/(.003+blur);
 // Above each hotRegion region are filaments with slightly differing phase.
 vec2 along=turn(.03*shimmer)*radial;
 float stripe=jitter(along*40.+eddies.xy*.5).g;
 float rays=.94+.30*stripe+.12*fine.x;
 float flutter=(.93+.07*sin(2.*shimmer+15.*n.g))*rays;
 float bright=pow(max(.04,shade),1.25)*flutter;
 float cap=1.-smoothstep(.08,shell.w,angle);
 vec3 color=vec3(0.);
 if(planet==0){
  float knots=pow(max(.0,.64+n.z),2.)*(.55+eddies.x);
  float intensity=.9+.45*arcDir.x+.88*kink;
  float whole=(.29+1.75*bright)*arc+.14*rift+outer*knots*.71;
  color=vec3(.35,.91,1.)*whole*intensity+vec3(.023,.44,1.)*layer*(bright+.24)*intensity+
    vec3(.065,.13,.92)*diffuse*(bright+.18);
  float loop=length(xy+vec2(.088,.037))-.143+.033*n.z+.012*eddies.r;
  float polarArc=bell(loop/.019)*(.21+.48*shade);
  color+=vec3(.07,.38,.99)*cap*(.17+polarArc+knots*.62)*(.53+fine.r*.42);
  color+=spots(xy,side,blur);
 }else if(planet==1){
  float dawn=dot(turn(-flowRate*.41)*radial,vec2(.84,-.54));
  float strength=.24+max(.0,.92+dawn)*(.69+bright*1.35);
  float twirl=bell((d+.045-.04*eddies.z)/(.005+blur))*(.35+.68*n.g);
  color=vec3(.99,.52,.84)*(arc+.36*rift+.33*twirl)*strength+
    vec3(.99,.087,.41)*layer*(bright+.17)*strength+
    vec3(.35,.063,.72)*diffuse*(.4+bright)*strength+
    vec3(.18,.087,.54)*cap*(.06+.13*shade);
 }else{
  // More localized enhancements on Uranus and lower-latitude H3+ emission
  // on Neptune. Avoid giving either ice giant a scaled Jovian oval.
  vec2 q=turn(.29*flowRate)*radial;
  vec2 center=planet==2?vec2(.74,-.673):vec2(.97,.243);
  float a=length(q-center),b=length(q+turn(.95)*center);
  float hotRegion=bell(a/(planet==2?.29:.57))+(planet==2?.81:.38)*bell(b/.43);
  float spotPower=hotRegion*(.19+bright*1.8);
  float band=bell(d/(planet==2?.025:.051));
  float thin=bell((d+.013)/(.008+blur));
  float glow=bell(d/.103)*(.22+.53*bright);
  if(planet==2){
   color=vec3(.35,.9,1.)*spotPower*(thin*.73+band*.96)+
    vec3(.26,.26,1.)*(glow*(spotPower+.065)+.57*layer*spotPower)+
    vec3(.43,.58,.97)*arc*.026;
  }else{
   color=vec3(.12,.95,.94)*spotPower*(band*.8+thin*.28)+
    vec3(.0,.48,.92)*(glow*(spotPower+.06)+.25*diffuse*spotPower)+
    vec3(.44,.77,.94)*band*.026;
  }
 }
 return color*mix(vec3(1.,.8,.93),vec3(.82,.94,1.),smoothstep(-1.,1.,dh));
}
void main(){
 vec3 rd=normalize(vec3(dot(vRay,axisX),dot(vRay,axisY)*flatten,dot(vRay,axisZ)));
 float b=-dot(eye,rd);
 float m=dot(cross(eye,rd),cross(eye,rd));
 float top=1.+(shell.y+2.7*shell.z)*flatten/shell.x;
 if(b<0.||m>=top*top)discard;
 float first=b-sqrt(max(.0,top*top-m));
 float last=m<1.?b-sqrt(1.-m):b+sqrt(max(.0,top*top-m));
 // The upper atmosphere is optically thin. Intersect nested ellipsoids
 // once per Gaussian quadrature layer and carry the path length factor.
 vec3 pole=dipole*vec3(1.,1./flatten,1.);
 float bound=max(abs(dot(eye+first*rd,pole)),abs(dot(eye+last*rd,pole)));
 if(bound*flatten<.764)discard;
 float ringT=1.,ringZ=1e6;
 if(eye.y*rd.y<0.){
  ringZ=-eye.y/rd.y;
  float r=length(eye.xz+ringZ*rd.xz);
  if(r>ringLimits.x&&r<ringLimits.y){
   float t=(r-ringLimits.x)/(ringLimits.y-ringLimits.x);
   float level=log2(max(1.,pixel*float(textureSize(ringProfile,0).x)));
   float opacity=textureLod(ringProfile,vec2(t,.5),level).r;
   ringT=pow(max(.001,1.-opacity),1./max(.045,abs(rd.y)));
  }
 }
 vec3 result=vec3(0.);
 float norm=0.;
 for(int i=0;i<5;i++){
  if(i>=steps)break;
  float dh=4.*((float(i)+.5)/float(steps)-.5);
  float wt=bell(dh);
  norm+=wt;
  float height=shell.y+dh*shell.z;
  // Convert the vertical distance above the local flattened surface.
  float y=(eye+first*rd).y;
  float s=1.+height/shell.x*inversesqrt(1.-(1.-1./(flatten*flatten))*min(y*y,1.));
  if(m>=s*s)continue;
  float root=sqrt(s*s-m);
  float gain=min(3.,.965*s/max(.08,root))*smoothstep(.0,.021,root);
  for(int j=0;j<2;j++){
   if(j==1&&m<1.)break;
   float t=b+(j==0?-root:root);
   vec3 p=normalize((eye+t*rd)*vec3(1.,1./flatten,1.));
   result+=radiance(p,dh,pixel*t*.42)*(gain*wt*(t>ringZ?ringT:1.));
  }
 }
 vec3 col=1.-exp(-result/max(.0001,norm));
 if(dot(col,col)<.000001)discard;
 gl_FragColor=vec4(col,1.);
}
`,O=`// The shared spherical projection, light cones, coordinate transforms and
// noise live in the header of planet.frag. Surface colors below are sRGB.
uniform vec4 geology;
uniform vec4 coastParams;
uniform int climate;
uniform bool cartography;
uniform sampler2D venusClouds;
uniform sampler2D basins;
uniform float weatherTime;
uniform float airTop;
#if ROCK_MESH == 1
varying vec3 vLocal,vNormal;
#endif
// An orthogonal change of axes between octaves breaks up lattice patterns.
const mat3 turn=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);
float field(vec3 p){
 float value=.52*noise3(p);
 p=turn*p*2.08; value+=.26*noise3(p);
 p=turn*p*2.07; value+=.132*noise3(p);
 p=turn*p*2.11; value+=.066*noise3(p);
 if(detail)value+=.035*noise3(turn*p*2.02);
 return value;
}
vec3 spinY(vec3 n,float a){
 float c=cos(a),s=sin(a);
 return vec3(c*n.x-s*n.z,n.y,s*n.x+c*n.z);
}
vec3 skyColor(){
 if(climate==1)return vec3(.91,.646,.494);
 if(climate==2)return vec3(1.,.733,.376);
 if(climate==3)return vec3(.902,.576,.251);
 if(climate==4)return vec3(.573,.671,.843);
 if(climate==5)return vec3(.565,.71,.835);
 return vec3(.44,.67,.91);
}
float scaleH(){
 if(climate==1)return 10800.;
 if(climate==2)return 11900.;
 if(climate==3)return 34300.;
 if(climate==4||climate==5)return 16200.;
 return 8500.;
}
float referenceHeight(){
 return climate==2?57500.:climate==3?81000.:0.;
}
vec3 tradewinds(vec3 n,float speed){
 float pole=n.y;
 // Keep the bulk wind moving throughout a transfer. Differential flow
 // stretches a cloud field for a finite lifetime. It then relaxes and
 // renews, never winding one texture around the planet for years.
 float jet=.21*cos(pole*14.),band=.1*cos(pole*23.);
 float v=speed*(.69+jet+band);
 float phase=weatherTime*v/max(radius,1.);
 float travel=weatherTime*speed/max(radius,1.);
 if(abs(travel)>1.){
  // Value and derivative match the initial advection at one radian.
  // The resulting zonal speed stays between .38 and 1 times speed.
  float relative=sign(travel)*(1.+sin((abs(travel)-1.)*1.6)/1.6);
  phase=.69*travel+relative*(jet+band);
 }
 vec3 p=spinY(n,phase);
 float shear=field(p*4.2+geology.x+1.6*vec3(sin(phase),.3,cos(phase)));
 float angle=(shear-.51)*.18;
 return spinY(p,angle)+vec3(0.,angle*.32,0.);
}
float cloudField(vec3 p){
 float a=field(p*5.2+geology.x);
 vec3 q=p*(21.+geology.z*3.)+1.29*a;
 float b=field(q);
 float f=.48*a+.32*b+.20*field(p*80.+b*2.);
 if(detail){
  f+=.108*(field(p*330.+b*1.6)-.48);
  f+=.073*(field(p*1200.+a)-.49);
 }
 return f;
}
// Triplanar crater relief on uncharted bodies. Store tangent gradients
// in red and green, so the terminator follows the actual light direction.
vec4 grooves(vec3 n,vec3 p){
 vec3 w=n*n;w*=w;w=w/max(.001,w.x+w.y+w.z);
 vec3 x=texture2D(basins,p.yz).rgb;
 vec3 y=texture2D(basins,p.zx).rgb;
 vec3 z=texture2D(basins,p.xy).rgb;
 vec3 grad=vec3(0.,x.rg-.5)*w.x+vec3(y.g-.5,0.,y.r-.5)*w.y+vec3(z.rg-.5,0.)*w.z;
 return vec4(grad-n*dot(n,grad),dot(w,vec3(x.b,y.b,z.b)));
}
// Terrain and landing contact use the same field in sim/climates.ts.
vec2 coastline(vec3 n){
 float seed=geology.x;
 float a=noise3(3.13*n+vec3(seed,0.,0.));
 float b=noise3(7.21*n.yzx+vec3(0.,seed,1.86*a));
 float h=.55*a+.257*b+.125*noise3(18.9*n.zxy+vec3(2.*b,0.,seed))
  +.053*noise3(52.*n+vec3(seed,0.,4.*b))+.015*noise3(224.*n.xzy+vec3(seed,0.,0.));
 float warmth=.74*dot(n.xz,coastParams.xy)+.26*(1.-abs(n.y));
 return vec2(h-coastParams.z,geology.z-warmth+.31*(b-.5));
}
vec3 groundColor(vec3 p,vec3 n,vec3 view,float mu,float lightFraction,vec2 uv,float distanceToGround){
 vec3 color=vec3(0.),emission=vec3(0.),glint=vec3(0.);
 vec3 texTint=pow(tint,vec3(.4545));
 vec3 base=normalize(p),q=base+vec3(3.17,6.45,17.1)*geology.x;
 vec3 slope=vec3(0.);
 vec4 plate=cartography?readMap(albedo,uv):vec4(0.);
 float terrain=field(q*4.71);
 float rock=field(q*39.+terrain*2.3);
 vec4 crater=grooves(n,base*vec3(.71,.91,.68)+geology.x);
 if(detail){
  vec4 small=grooves(n,base*6.3+geology.x);
  crater.xyz+=.52*small.xyz;crater.w+=.35*(small.w-.62);
 }
 float high=.166*(terrain-.51)+.116*(rock-.5)+.195*(crater.w-.63);
 float bright=geology.y;
 vec3 unseen=texTint*(.649+high*2.1);
 // A quiet fallback at the unmapped caps of flyby mosaics.
 if(climate==4)unseen=vec3(.615,.513,.47)+high*.59;
 if(climate==5)unseen=vec3(.51,.523,.464)+high*.77;
 vec3 measured=plate.rgb*bright;
 if(climate==0)measured*=mix(texTint,vec3(1.),.66);
 if(climate==1)measured=mix(measured,vec3(.85,.51,.28)*dot(measured,vec3(.72,.49,.20)),.23);
 if(climate==2)measured=measured*vec3(.92,.74,.55);
 if(climate==3)measured=vec3(.87,.61,.29)*(.13+.74*plate.r);
 color=mix(unseen,measured,plate.a);
 slope=crater.xyz*mix(1.19,.095,plate.a);
 if(geology.y>1.3&&plate.a<.5){
  float fault=abs(field(q*8.+terrain)-.53);
  color+=vec3(.119,.132,.151)*smoothstep(.0,.012,fault)-vec3(.065);
 }
 if(detail){
  float grit=field(q*452.+terrain);
  float nearBlend=1.-smoothstep(.027,.37,distanceToGround);
  color+=vec3(.075*(grit-.5)+nearBlend*.093*(field(q*3900.+rock)-.5));
  if(nearBlend>.04)slope+=.56*grooves(n,base*96.+geology.x).xyz*nearBlend;
 }
 vec3 lamp=vec3(1.);
 if(geology.w>0.)lamp=vec3(1.,.87,.792);
 if(climate==7){
  vec2 shore=coastline(base);
  float land=smoothstep(-.002,.003,shore.x);
  float freeze=smoothstep(-.036,.016,shore.y);
  float dry=1.-smoothstep(.373,.555,coastParams.z);
  vec3 ocean=mix(vec3(.012,.053,.122),vec3(.014,.126,.177),sat(geology.z));
  float shelf=smoothstep(-.046,.003,shore.x);
  ocean=mix(ocean,vec3(.071,.475,.526),shelf*.67);
  vec3 plains=mix(vec3(.112,.166,.136),vec3(.491,.391,.283),sat(.22+shore.x*2.7+.61*(terrain-.46)));
  plains=mix(plains,vec3(.67,.415,.213)+.24*(rock-.5),dry*.85);
  plains+=vec3(.202,.142,.089)*(rock-.54)+.095*(crater.w-.58);
  plains=mix(vec3(.725,.618,.453),plains,smoothstep(.0,.012,shore.x));
  vec3 ice=vec3(.773,.864,.921)+vec3(high)+.235*(rock-.47);
  ice=mix(vec3(.301,.537,.622),ice,smoothstep(-.022,.032,shore.y));
  color=mix(mix(ocean,plains,land),ice,freeze);
  slope*=.25*max(land,freeze);
  vec3 h=normalize(light+view);
  glint=(1.-land)*(1.-freeze)*pow(max(0.,dot(n,h)),175.)*vec3(.79,.65,.41);
 }
 if(climate==6){
  // Illustrative 55 Cancri e lava seas and cooling crust.
  float sea=.68*terrain+.32*rock-.19*max(0.,mu);
  float fissure=.55*field(q*14.+1.8*terrain)+.45*field(q*52.+rock);
  float lines=1.-smoothstep(.001,.018,abs(fissure-.48));
  float lava=sat(1.-smoothstep(.198,.482,sea)+.29*lines);
  vec3 hot=mix(vec3(.74,.055,.003),vec3(1.23,.76,.176),pow(lava,2.4));
  emission=hot*lava*(.42+.76*smoothstep(-.32,.68,mu));
  color=vec3(.165,.102,.069)+high*.65;
  slope*=.43;
 }
 vec3 normal=normalize(n-slope);
 float shade=max(0.,dot(normal,light));
 float absorb=smoothstep(-.067,.095,mu);
 float visible=max(.04,dot(n,view));
 float moonlight=.61*sqrt(shade)+.46*shade/max(.19,visible+shade);
 float contrast=(.045+.955*absorb*moonlight*lightFraction);
 vec3 lit=max(vec3(0.),color)*(lamp*contrast+vec3(.008,.015,.029));
 float dawn=smoothstep(-.13,.14,dot(n,dawnLight))*sqrt(sat(dot(normal,dawnLight)*.94+.06));
 lit+=max(vec3(0.),color)*dawnColor*dawn;
 return lit+emission+glint*lightFraction+artificial*.042*color;
}
vec3 windsAndHaze(vec3 rd,vec3 p,vec3 n,vec2 uv,float distanceToGround,float mu,float lightFraction){
 float h=scaleH(),ref=referenceHeight();
 vec3 gold=skyColor();
 float day=smoothstep(-.19,.25,mu)*lightFraction;
 float facing=sat(-dot(rd,n));
 float path=1./max(.038,facing);
 float scale=climate==4||climate==5?.0049:climate==1?.058:climate==7?.121:.855;
 float opacity=1.-exp(-scale*path*sat(distanceToGround*radius/(h*path+.1)));
 vec3 rim=mix(gold,vec3(.69,.759,.92),climate==3?.36:climate==7?.27:.08);
 vec3 lightColor=rim*(.053+.922*pow(max(0.,mu),.46)+.085*day);
 return mix(groundColor(p,n,-rd,mu,lightFraction,uv,distanceToGround),lightColor,opacity);
}
vec4 clouds(vec3 point,float mu,float sun,float thickness){
 float phase=fract(weatherTime/36000.);
 vec3 n=normalize(point);
 float speed=climate==2?-102.:climate==3?87.:climate==1?34.:44.;
 vec3 drift=tradewinds(n,speed);
 float layer=cloudField(drift);
 vec3 col=vec3(.90,.91,.94);
 float alpha=0.;
 if(climate==2){
  vec3 plate=readMap(venusClouds,uvmap(normalize(drift))).rgb;
  float luminance=(plate.g-.68)*1.27+.79;
  col=mix(plate,vec3(1.,.876,.65)*luminance,.63)+.28*(layer-.51);
  alpha=.995;
 }else if(climate==3){
  float latitude=abs(n.y);
  float veil=cloudField(tradewinds(n,36.)*1.6);
  col=mix(vec3(.92,.552,.207),vec3(.984,.773,.404),.58*layer+.26*latitude);
  col+=.158*(veil-.48)+.018*cos(n.y*24.+layer);
  col=mix(col,vec3(.50,.616,.715),smoothstep(.72,1.,latitude)*.49);
  alpha=.85+.14*layer;
 }else if(climate==1){
  float jet=pow(abs(n.y),3.);
  alpha=.4*smoothstep(.525,.688,layer+.072*jet);
  float dust=smoothstep(.58,.725,cloudField(tradewinds(n*1.11,-16.)));
  col=mix(col,vec3(.887,.578,.311),dust);
  alpha+=dust*.19;
 }else{
  float cirrus=cloudField(tradewinds(n*1.34,92.));
  float veil=coastParams.w+.064*pow(max(0.,mu),7.);
  alpha=sat(.97*smoothstep(.468,.648,layer+veil)+.36*smoothstep(.56,.672,cirrus+veil));
  col=mix(vec3(.69,.684,.699),vec3(.994,.958,.943),smoothstep(.41,.72,layer));
 }
 float day=smoothstep(-.122,.125,mu);
 vec3 radiance=col*(.028+sun*day*(.248+.77*sqrt(sat(mu))));
 radiance+=vec3(.31,.095,.044)*(1.-smoothstep(.01,.162,abs(mu)))*sun;
 return vec4(radiance,alpha*thickness);
}
// A narrow transmission window over the real photosphere below this
// layer. Work with chords, retaining precision for small distant stars
// and the shift of the apparent stellar position across a planet.
float diskWindow(vec3 rd,vec3 source,vec2 size,float pixel){
 if(size.x<=0.)return 0.;
 vec3 toStar=source-eye*size.y;
 if(dot(rd,toStar)<=0.)return 0.;
 float edge=max(size.x*.042,pixel*.77);
 return 1.-smoothstep(max(0.,size.x-edge*.4),size.x+edge,length(cross(rd,toStar)));
}
void main(){
 vec3 ray=normalize(vRay);
 clipStars(ray);
 vec3 rd=modelSpace(ray);
 #if ROCK_MESH == 1
 vec3 n=normalize(vNormal);
 float eclipse=illumination(vLocal);
 vec3 col=groundColor(vLocal,n,-rd,dot(n,light),eclipse,uvmap(normalize(vLocal)),length(vLocal-eye));
 gl_FragColor=vec4(clamp(col*exposure,0.,1.),1.);
 #else
 float pixel=climate==7?max(length(dFdx(rd)),length(dFdy(rd))):0.;
 vec3 dir=rd*vec3(1.,flatten,1.);
 float q=dot(eye,dir),a=dot(dir,dir);
 vec3 angular=vec3(0.);
 float disc=q*q-a*c;
 if(c>1.){
  angular=(moment*vec3(vScreen,1.))/length(vRay);
  disc=a-dot(angular,angular);
 }
 bool air=airTop>0.;
 bool hit=disc>=0.&&q<0.&&c>=0.;
 float closest=sqrt(max(0.,q<0.?1.-disc/a:c+1.));
 float limb=max(0.,(closest-1.)*radius);
 float ref=referenceHeight(),h=scaleH();
 float skyTop=air?min(airTop,ref+8.*h):0.;
 if(!hit&&(!air||limb>skyTop))discard;
 float d=hit?c/(-q+sqrt(max(0.,disc))):max(0.,-q/a);
 vec3 p=(c>1.&&q<0.)?(cross(dir,angular)-sqrt(max(0.,disc))*dir)/a:eye+d*dir;
 vec3 n=normalize(p*vec3(1.,flatten,1.));
 float mu=dot(n,light);
 float solar=illumination(p*vec3(1.,1./flatten,1.));
 vec2 uv=uvmap(normalize(p));
 vec3 col=vec3(0.);
 float alpha=hit?1.:0.;
 if(hit){
  col=air?windsAndHaze(rd,p,n,uv,d,mu,solar):groundColor(p,n,-rd,mu,solar,uv,d);
 }
 if(air){
  float clearSky=1.;
  float sun=solar*smoothstep(-.23,.23,mu);
  vec3 haze=skyColor();
  vec3 rim=climate==3?vec3(.327,.663,1.):climate==2?vec3(1.,.873,.665):climate==1?vec3(.704,.709,.936):vec3(.196,.526,1.);
  float limbScale=climate==4||climate==5?.30:climate==1?1.38:climate==7?4.5:6.4;
  if(!hit){
   float level=max(0.,limb-ref)/h;
   alpha=(1.-exp(-limbScale*exp(-level)))*(.3+.70*sun)*(1.-smoothstep(6.6,8.,level));
   col=mix(haze,rim,smoothstep(.1,2.4,level));
   col*=.08+.96*sun;
   col+=vec3(.73,.172,.028)*(1.-smoothstep(.038,.17,abs(mu+.027)))*exp(-level*.58);
   if(q>0.)alpha*=1.-smoothstep(0.,skyTop,altitude);
  }
  if(climate!=4&&climate!=5){
   float roof=climate==1?23400.:climate==2?67100.:climate==3?84000.:8800.;
   float shell=1.+roof/radius;
   float gap=disc+a*(shell*shell-1.);
   if(gap>0.){
    bool under=altitude<roof;
    float side=under?1.:-1.;
    float t=(-q+side*sqrt(gap))/a;
    if(t>0.&&(!hit||t<d)){
     vec3 cp=c>1.?(cross(dir,angular)+side*sqrt(gap)*dir)/a:eye+t*dir;
     vec3 cn=normalize(cp);
     float transition=smoothstep(0.,climate==3?26000.:climate==2?9200.:2200.,abs(altitude-roof));
     vec4 cover=clouds(cp,dot(cn,light),solar,transition*smoothstep(0.,.0004,gap));
     clearSky=1.-cover.a;
     float combined=alpha+(1.-alpha)*cover.a;
     col=mix(col,cover.rgb,cover.a/max(.001,combined));
     alpha=combined;
    }
   }
  }
  if(altitude<skyTop){
   // Fade into a diffuse lower sky and extinct distant terrain along the
   // horizon. Retain the stars above genuinely thin nitrogen exospheres.
   vec3 zenith=normalize(eye);
   float lift=dot(zenith,rd),day=dot(zenith,light);
   float sunHeight=smoothstep(-.114,.35,day)*solar;
   bool trace=climate==4||climate==5;
   float amount=trace?.118:climate==1?.818:climate==2||climate==3?1.:.997;
   float below=amount*(1.-smoothstep(ref-.15*h,ref+3.51*h,altitude));
   float overcast=climate==2||climate==3?1.:0.;
   float horizon=exp(-max(0.,lift)*3.3);
   vec3 upColor=climate==1?vec3(.75,.45,.278):climate==2?vec3(.809,.47,.128):climate==3?vec3(.591,.303,.098):vec3(.128,.338,.615);
   vec3 lightSky=mix(upColor,haze,horizon);
   float halo=pow(sat(dot(rd,light)),35.);
   lightSky+=halo*(climate==1?vec3(.11,.346,.68):vec3(.43,.299,.13))*(1.-.84*overcast);
   lightSky*=.073+.96*sunHeight;
   if(climate==7){
    float dusk=smoothstep(-.17,-.033,day)*(1.-smoothstep(.049,.26,day));
    lightSky+=vec3(.375,.114,.019)*dusk*horizon*(.28+.72*halo)*solar;
    // At low elevations, forward scattering is concentrated around
    // each star rather than the flux-weighted midpoint of a binary.
    float glow=1./(1.+15300.*(1.-sat(dot(rd,shadowSun.xyz))));
    if(shadowSun.w>0.){
     float other=1./(1.+15300.*(1.-sat(dot(rd,shadowPartner))));
     glow=mix(glow,other,shadowSun.w);
    }
    lightSky+=vec3(.497,.281,.107)*glow*dusk*solar*(.36+.64*clearSky);
   }
   float local=(1.-smoothstep(0.,skyTop,altitude))*(1.-overcast);
   if(!hit){
    float thin=trace?.15:1.;
    float skyMix=sat((.89+.10*overcast)*below+.15*local*horizon)*thin;
    if(climate==7)skyMix*=.48+.52*clearSky;
    col=mix(col,lightSky,skyMix);
    alpha=mix(alpha,1.,sat(below*(1.+horizon*.54)));
    if(climate==7&&clearSky>.001){
     float disk=diskWindow(rd,shadowSun.xyz,shadowSource.xy,pixel);
     disk=max(disk,diskWindow(rd,shadowPartner,shadowSource.zw,pixel));
     if(disk>0.){
      // Approximate the slant column of an exponential atmosphere.
      // A horizontal ray starts with half a tangent column. Looking
      // down from altitude adds the far side of the same column.
      float k=2.*h/(PI*radius);
      float depth=exp(-max(0.,altitude)/h)*inversesqrt(lift*lift+k);
      if(lift<0.)depth=2.*exp(-limb/h)*inversesqrt(k)-depth;
      float through=disk*clearSky*local*exp(-.047*max(0.,depth));
      // Both layers use display colors. Preserve part of the warm
      // foreground radiance as the stellar layer shows through.
      alpha*=1.-through;
      col/=1.-.64*through;
     }
    }
   }else{
    float fog=1.-exp(-d*radius/(h*mix(7.,.92,overcast)));
    col=mix(col,lightSky,fog*below);
   }
  }
 }
 col*=exposure;
 col+=(hash(gl_FragCoord.xy)-.5)/256.;
 gl_FragColor=vec4(clamp(col,0.,1.),alpha);
 #endif
}
`,k=`uniform vec3 axisX,axisY,axisZ;
uniform vec3 eye,uRight,uUp,uLook;
uniform vec2 uSize;
varying vec3 vRay,vLocal,vNormal;
varying vec2 vScreen;
void main(){
 vLocal=position;vNormal=normal;
 vec3 d=position-eye;
 vRay=axisX*d.x+axisY*d.y+axisZ*d.z;
 float z=dot(uLook,vRay);
 vScreen=vec2(dot(vRay,uRight),dot(vRay,uUp))/uSize;
 // Only these objects participate in the sky depth test. Express the
 // near plane in metres and the depth as logarithmic angular distance.
 float depth=clamp(.17+log2(max(.0000001,z))*.028,-.99,.99);
 gl_Position=vec4(vScreen,depth*z,z);
}
`,A=`varying vec3 vRay;
varying vec2 vScreen;
uniform vec3 eye;
uniform mat3 moment;
uniform vec3 light;
uniform vec3 axisX;
uniform vec3 axisY;
uniform vec3 axisZ;
uniform vec3 hazeRGB;
uniform vec3 skyRGB;
uniform vec3 bedRGB;
uniform vec3 rockRGB;
uniform vec4 planetInfo;
uniform float c;
uniform float altitude;
uniform float airTop;
uniform float radius;
uniform float simTime;
uniform float exposure;
uniform float dustFlash;
uniform bool detail;
uniform sampler2D randomMap;
uniform int shadowCount;
uniform vec4 shadowSource;
uniform vec4 casters[4];
uniform vec4 foregroundA;
uniform vec4 foregroundB;
uniform vec4 satelliteA;
uniform vec4 satelliteB;
const mat3 twist=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);
const mat2 spin=mat2(.8,.6,-.6,.8);
float sat(float x){return clamp(x,0.,1.);}
float noise(vec3 p){
 vec3 f=fract(p);vec3 i=floor(p);
 f=f*f*(3.-2.*f);
 vec2 a=i.xy+f.xy+vec2(37.,17.)*i.z;
 return mix(textureLod(randomMap,(a+.5)/256.,0.).x,textureLod(randomMap,(a+vec2(37.5,17.5))/256.,0.).x,f.z);
}
float terrain(vec3 p){
 float value=.502*noise(p);
 p=twist*p*2.08; value+=.26*noise(p);
 p=twist*p*2.13; value+=.13*noise(p);
 p=twist*p*2.09; value+=.066*noise(p);
 if(detail){
  p=twist*p*2.15;value+=.032*noise(p);
  value+=.016*noise(twist*p*2.1);
 }else value+=.024;
 return value;
}
float fine(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return textureLod(randomMap,(i+f+.5)/256.,0.).r;
}
float vapor(vec2 p){
 float a=.5*fine(p);
 p=spin*p*2.08; a+=.26*fine(p);
 p=spin*p*2.04; a+=.134*fine(p);
 p=spin*p*2.13; a+=.067*fine(p);
 p=spin*p*2.13; a+=.036*fine(p);
 return a;
}
vec3 skyColor(vec3 ray,vec3 up,float mu,float level){
 float y=clamp(dot(up,ray),-.25,1.);
 float sun=max(0.,dot(ray,light));
 float day=smoothstep(-.18,.16,mu);
 float sunWidth=length(ray-light);
 float wide=pow(sun,6.);
 vec3 sky=mix(hazeRGB,skyRGB,1.-exp(-3.14*max(0.,y)));
 if(planetInfo.w==4.)sky=mix(sky,vec3(.056,.146,.19),smoothstep(.011,.425,y));
 vec3 warm=mix(vec3(1.,.51,.19),vec3(1.,.93,.84),smoothstep(.0,.5,mu));
 float cover=planetInfo.z;
 if(cover>.02&&y>-.02){
  // Project a cloud sheet along the view ray and advect three scales
  // with independent winds. Coordinates remain planet fixed in a turn.
  vec3 east=cross(up,vec3(.01,1.,.02));
  vec3 north=normalize(cross(east,up));
  vec2 slope=vec2(dot(ray,east),dot(ray,north))/(.11+max(0.,y));
  vec2 wind=vec2(simTime*.0036,simTime*.00081);
  vec2 plane=slope*(cover>.66?1.86:1.04)+up.yz*radius/5500.+planetInfo.y*156.;
  float cirrus=vapor(plane*vec2(.72,2.1)+wind*1.67);
  float mask=vapor(plane*.84+wind+cirrus*.72);
  float deep=smoothstep(.69-cover*.54,.843-cover*.37,mask+.106*cirrus);
  if(detail){
   float curl=vapor(plane*4.3+wind*3.84+mask*4.95);
   deep=mix(deep,smoothstep(.53-cover*.44,.943-cover*.388,mask+curl*.13),.44);
   cirrus=mix(cirrus,curl,.32);
  }
  float opacity=mix(smoothstep(.31,.67,cirrus)*.28,.97,deep)*smoothstep(-.016,.226,y);
  vec3 silver=mix(hazeRGB*1.047,vec3(.96,.96,.93),.36);
  vec3 floorRGB=mix(skyRGB*.92,vec3(.156,.208,.248),smoothstep(.66,1.,cover));
  vec3 cloud=mix(silver,floorRGB,deep*(.24+.87*cirrus));
  cloud+=.081*(cirrus-.42)+(.53*wide+.63*dustFlash)*deep;
  if(planetInfo.w==2.){
   vec3 mauve=mix(vec3(.325,.125,.238),vec3(.961,.542,.432),sat(.77*mask+.58*cirrus));
   float seam=smoothstep(.16,.71,deep+wide*.49);
   cloud=mix(mauve*1.14,mauve*vec3(.48,.37,.67),seam*cirrus);
   cloud+=vec3(1.,.56,.31)*wide*(.36+.73*mask)+vec3(.45,.44,.67)*dustFlash*deep;
  }
  if(planetInfo.w==4.)opacity*=.108;
  sky=mix(sky,cloud,opacity*(1.-smoothstep(2900.,12500.,altitude)));
 }
 float crepuscular=smoothstep(-.13,.052,mu)*(1.-smoothstep(.06,.32,mu));
 sky=mix(sky,sky*warm*(1.+.22*wide),crepuscular);
 // Tinted forward scattering dominates when the star looks through
 // several scale heights. A dry horizon and an ocean deck grade differently.
 float arid=planetInfo.x==0.?1.:.52;
 float afterglow=crepuscular*arid;
 float horizon=exp(-abs(y)*5.);
 vec3 dust=mix(vec3(.655,.283,.084),vec3(1.,.51,.151),wide);
 sky=mix(sky,dust*(.62+.43*horizon+.21*wide),afterglow*.84);
 sky*=mix(vec3(.029,.05,.083),vec3(1.),day);
 vec3 beam=mix(warm,vec3(1.,.581,.201),afterglow);
 sky+=beam*day*(.184*wide+.29*pow(sun,51.)+.352*pow(sun,510.));
 // Long-wave multiple scattering about the bright source in low dust.
 sky+=afterglow*vec3(.29,.128,.057)*pow(max(0.,sun),5.)*horizon;
 float starWidth=clamp(shadowSource.x,.0021,.04);
 float core=1.-smoothstep(starWidth*.86,starWidth*1.24,sunWidth);
 if(planetInfo.w==1.){
  float ir=dot(sky,vec3(.24,.62,.14));
  sky=vec3(mix(ir,1.,.25*day));
  sky=mix(sky,vec3(.018),1.-smoothstep(.016,.0178,sunWidth));
 }else sky+=core*day*vec3(1.7,1.53,1.43);
 return sky*(1.-.75*level)+dustFlash*vec3(.101,.143,.20);
}
float satelliteCone(vec3 ray,vec4 s){
 if(s.w<=0.||dot(ray,s.xyz)<0.)return 0.;
 return 1.-smoothstep(s.w*.96,s.w*1.04,length(cross(ray,s.xyz)));
}
float eclipse(vec3 p){
 float e=1.;
 for(int i=0;i<4;i++){
  if(i>=shadowCount)break;
  vec3 ray=normalize(light-p*shadowSource.y);
  vec3 v=casters[i].xyz-p;
  float t=dot(ray,v);
  if(t>0.){
   float pen=max(.00001,t*shadowSource.x);
   e*=mix(1.,smoothstep(casters[i].w-pen,casters[i].w+pen,length(v-ray*t)),sat(casters[i].w/pen));
  }
 }
 return e;
}
// Crater rims follow the illumination of the actual star. Three-dimensional
// cells avoid a wrap seam or a pinched cap near either lunar pole.
float craterField(vec3 point,vec3 sunward){
 vec3 cell=floor(point);
 vec3 stagger=vec3(noise(cell),noise(cell+21.4),noise(cell-11.8))-.5;
 vec3 local=fract(point)-.5-stagger*.27;
 float dist=length(local)/(.26+.13*stagger.x+.045*stagger.z);
 float lip=1.-smoothstep(.0,.19,abs(dist-.932));
 float inside=1.-smoothstep(.68,.969,dist);
 float tilt=dot(local,sunward)*4.;
 float apron=1.-smoothstep(1.,1.62,dist);
 return apron*(.24*lip+(.4*tilt-.26)*inside-.32*tilt*lip);
}
float lunarMark(vec3 n,float crags){
 // A fan of canyon mouths and a pair of curving, dark maria form
 // the markings visible from the desert at the opening epoch.
 bool smaller=planetInfo.w==12.;
 vec3 origin=normalize(smaller?vec3(.261,-.878,-.401):vec3(.210,-.277,-.938));
 if(dot(n,origin)<.29)return 0.;
 vec3 side=normalize(cross(origin,vec3(0.,1.,0.)));
 vec2 p=vec2(dot(n,side),dot(n,cross(side,origin)));
 p+=.088*vec2(crags-.51,.48-noise(n*11.13));
 float mark=.0;
 if(smaller){
  mark=1.-smoothstep(.184,.344,length((p+vec2(.17,.066))*vec2(.856,1.3)));
  float tail=abs(p.y+.19-.134*cos(7.*p.x-.32));
  mark+=.63*(1.-smoothstep(.019,.079,tail))*smoothstep(-.06,.22,p.x)*(1.-smoothstep(.51,.705,p.x));
  mark+=1.-smoothstep(.081,.191,length(p+vec2(.437,-.12)));
  mark+=.66*(1.-smoothstep(.045,.133,length(p+vec2(.319,-.288))));
 }else{
  mark=1.-smoothstep(.19,.331,length(p+vec2(.0,.194)));
  for(int j=0;j<5;j++){
   float i=float(j)-2.;
   vec2 spoke=vec2(sin(i*.394),cos(i*.394));
   vec2 q=p+vec2(.0,.18);
   float valley=length(q-spoke*clamp(dot(q,spoke),.125,.78-.055*i*i));
   mark+=.95*(1.-smoothstep(.031,.099,valley));
  }
 }
 return sat(mark)*smoothstep(.36,.6,dot(n,origin));
}
vec3 surface(vec3 n,vec3 rd,float dist,float mu){
 float b=planetInfo.x,seed=planetInfo.y*459.87,cover=planetInfo.z;
 bool ocean=b==2.||b==3.||b==4.||b==8.||b==9.;
 float daylight=smoothstep(-.114,.176,mu)*eclipse(n);
 float lambert=pow(max(0.,mu),.49);
 vec3 cp=n*3.42+vec3(seed,-.43*seed,.2*seed);
 float broad=terrain(cp);
 float a=terrain(twist*cp*2.4+6.84*broad);
 float shelf=terrain(cp*2.83+2.3*a);
 float ridge=1.-abs(2.*shelf-1.);
 float gullies=terrain(n*58.+vec3(seed,a*7.,ridge*4.51));
 float sand=terrain(n*213.+vec3(0.,ridge,gullies)*6.17);
 float shape=broad*.524+a*.313+shelf*.117+gullies*.046;
 float swell=b==2.?.583:b==9.?.433:b==8.?.517:.493;
 float sea=ocean?1.-smoothstep(swell-.004,swell+.004,shape):0.;
 float shore=ocean?smoothstep(swell-.028,swell-.001,shape)*sea:0.;
 float temper=abs(n.y)+.11*(gullies-.5)+.086*(shelf-.5);
 float ice=b==4.?smoothstep(.04,.44,temper+shelf*.27):smoothstep(.872,.968,temper);
 if(planetInfo.w==4.)ice=smoothstep(.41,.70,broad*.46+.41*gullies+.26*sand+.054*temper);
 float slopes=smoothstep(.46,.79,shelf*.48+gullies*.22+.26*a+.091*sand);
 vec3 soil=mix(bedRGB,rockRGB,slopes);
 if(b==0.){
  float erosion=smoothstep(.45,.705,broad*.45+.17*ridge+.28*gullies+.08*sand+.044*shelf);
  float erg=.5+.5*sin(n.y*340.+45.*a+57.*gullies+21.*broad+5.*sand);
  float flats=1.-smoothstep(.261,.56,shape);
  soil=mix(bedRGB*1.052,rockRGB*.868,erosion*(.3+.68*ridge));
  soil*=.91+.131*sand+.064*erg+.17*flats;
  ice=0.;
 }else if(planetInfo.w==5.){
  sea=1.-smoothstep(.59,.613,shape);
  soil*=.49+.32*ridge+.13*gullies;
 }else if(b==7.){
  float cities=smoothstep(.34,.81,sand+gullies*.08);
  soil*=.72+.21*ridge+.317*cities;
 }else if(b==5.||b==4.){
  soil*=.66+.48*ridge+.13*gullies;
 }
 vec3 water=mix(vec3(.046,.124,.196),vec3(.08,.255,.348),shape*.78+.23*gullies);
 water=mix(water,vec3(.128,.427,.448),shore*.64);
 if(planetInfo.w==6.){
  ice=smoothstep(.22,.62,temper+.49*ridge+.181*gullies-.13*sea);
  water=mix(vec3(.073,.172,.231),vec3(.39,.694,.727),shore);
 }else if(planetInfo.w==7.||planetInfo.w==8.){
  float lagoon=smoothstep(.463,.61,shape+.043*gullies);
  if(planetInfo.w==7.)water=mix(vec3(.029,.157,.239),vec3(.171,.668,.611),lagoon);
  else water=mix(vec3(.058,.093,.173),vec3(.138,.315,.348),lagoon);
  sea=1.-smoothstep(.59,.607,shape);
 }else if(planetInfo.w==9.){
  float dunes=smoothstep(-.26,.092,n.z+.31*(gullies-.54)+.33*(broad-.5));
  soil=mix(soil,vec3(.81,.623,.382)*(.76+.4*sand),dunes);
  sea*=1.-dunes;
 }else if(planetInfo.w==11.)soil=mix(soil,vec3(.522,.356,.598),.57*ridge+.32);
 if(planetInfo.w==12.||planetInfo.w==13.){
  float bowls=craterField(n*6.4+seed,light)+.79*craterField(n*18.7+27.,light);
  if(detail)bowls+=.64*craterField(n*61.1-shelf*.33,light)+.45*craterField(n*174.7,light);
  float mask=lunarMark(n,gullies);
  soil*=max(.136,.72+.26*sand+.23*gullies-.43*mask+bowls);
  ice=0.;
 }
 vec3 col=mix(soil,water,sea);
 col=mix(col,vec3(.858,.892,.932),ice*(.82+.15*gullies));
 col*=.83+.28*gullies+.136*sand;
 if(detail&&dist<.36){
  float detailRock=terrain(n*1200.+sand*4.1);
  float detailErode=terrain(n*6104.+detailRock*9.1);
  col*=1.+(.16*(detailRock-.5)+.18*(detailErode-.5))*(1.-sea)*(1.-smoothstep(.03,.36,dist));
 }
 // Wind varies by latitude. Rotate the high weather field without
 // rotating the land, so the two moons keep real parallax over Arrakis.
 float clouds=0.,shadow=0.;
 if(cover>0.){
  float drift=simTime*.000016*(1.-.48*cos(n.y*12.));
  float ca=cos(drift),sa=sin(drift);
  vec3 flow=vec3(ca*n.x+sa*n.z,n.y,ca*n.z-sa*n.x);
  float swirl=terrain(flow*6.7+seed*.713);
  vec3 front=flow*vec3(7.5,12.,7.5)+vec3(3.41,2.,-3.8)*swirl;
  float storms=terrain(front+seed);
  vec3 high=front*3.+vec3(-4.,2.,4.)*storms;
  float detailCloud=terrain(high+vec3(simTime*.00028,0.,seed));
  float cloudField=.41*storms+.34*detailCloud+.25*swirl;
  clouds=smoothstep(.64-.262*cover,.82-.23*cover,cloudField)*mix(.44,.94,cover);
  shadow=clouds*(1.-clouds);
  if(planetInfo.w==2.){
   float streams=terrain(n*vec3(7.,54.,7.)+swirl*6.2+drift);
   float band=sin(74.*n.y+9.1*swirl+3.3*streams);
   float curls=terrain(n*vec3(47.,468.,47.)+swirl*13.7+drift*4.1);
   col=mix(rockRGB,bedRGB,sat(.18+.64*streams+.48*(swirl-.5)+.19*band+.31*curls));
   clouds=.077+.41*clouds+.218*smoothstep(.52,.96,curls+.176*band);sea=0.;
  }
 }
 float glint=pow(max(0.,dot(reflect(rd,n),light)),92.)*sea;
 vec3 cloud=mix(vec3(.62,.65,.68),vec3(1.,.99,.968),sat(.42+.64*gullies));
 if(b==0.)cloud=mix(soil,hazeRGB,clamp(.24+sand,.0,1.));
 if(planetInfo.w==2.)cloud*=vec3(1.18,.79,.69);
 col=mix(col*(1.-shadow*.37)+vec3(.59,.55,.49)*glint,cloud,clouds);
 vec3 lit=mix(col*.061,col*(.24+.83*lambert),daylight);
 float twilight=exp(-19.*abs(mu));
 if(airTop>0.)lit+=hazeRGB*twilight*vec3(.194,.089,.056);
 float towns=smoothstep(.74,.866,gullies*.36+sand*.45+shelf*.19);
 if(b==7.||b==9.||b==3.||b==2.)lit+=vec3(.958,.559,.239)*(1.-daylight)*towns*(1.-sea)*(1.-clouds);
 if(b==6.&&planetInfo.w!=4.)lit+=vec3(1.3,.324,.08)*pow(max(0.,1.-abs(.54-gullies)*29.),2.)*smoothstep(.56,.71,a);
 if(planetInfo.w==10.)lit*=vec3(1.17,.728,.56);
 if(planetInfo.w==1.)lit=vec3(dot(lit,vec3(.256,.63,.114)));
 return lit;
}
void main(){
 vec3 ray=normalize(vRay);
 if((foregroundA.w>.0&&dot(ray,foregroundA.xyz)>.0&&length(cross(ray,foregroundA.xyz))<foregroundA.w)||
    (foregroundB.w>.0&&dot(ray,foregroundB.xyz)>.0&&length(cross(ray,foregroundB.xyz))<foregroundB.w))discard;
 vec3 rd=vec3(dot(ray,axisX),dot(ray,axisY),dot(ray,axisZ));
 float q=dot(eye,rd);
 float disc=q*q-c;
 vec3 angular=vec3(0.);
 if(c>1.){
  angular=moment*vec3(vScreen,1.)/length(vRay);
  disc=1.-dot(angular,angular);
 }
 bool air=airTop>0.;
 bool hit=disc>=0.&&q<0.;
 float closest=sqrt(max(0.,q<0.?1.-disc:c+1.));
 float limb=max(0.,(closest-1.)*radius);
 float h=planetInfo.x==0.?9300.:8100.;
 if(!hit&&(!air||limb>h*9.5))discard;
 float d=hit?max(0.,c)/max(.000001,-q+sqrt(max(0.,disc))):max(0.,-q);
 vec3 p=c>1.&&q<0.?cross(rd,angular)-sqrt(max(0.,disc))*rd:eye+d*rd;
 vec3 n=normalize(p);
 float mu=dot(n,light);
 vec3 col=vec3(0.);
 float opacity=hit?1.:0.;
 float level=smoothstep(1200.,50000.,altitude);
 float nearSurface=air?1.-smoothstep(4800.,51000.,altitude):0.;
 float pathLength=d*radius;
 float farSurface=hit?1.-exp(-pathLength*(.00019+planetInfo.z*.00022)):1.;
 // Allow surface features to remain visible through the lower atmosphere.
 // Limb sightlines look through far more dust than the nadir.
 float nadir=hit?smoothstep(.09,.79,-dot(n,rd)):0.;
 float aerial=1.-.77*nadir*smoothstep(3800.,18400.,altitude);
 float nearHaze=nearSurface*farSurface*aerial;
 if(hit&&nearHaze<.998)col=surface(n,rd,d,mu);
 if(air){
  float rim=exp(-limb/h);
  float sun=smoothstep(-.205,.34,mu);
  vec3 atmosphere=mix(skyRGB,hazeRGB,.466+.398*pow(max(0.,dot(light,rd)),7.));
  if(hit){
   float t=pow(1.-sat(-dot(n,rd)),3.);
   float density=(1.-exp(-pathLength/135000.));
   col=mix(col,atmosphere*(.09+.96*sun),density*(.105+.88*t));
  }else{
   col=mix(skyRGB,atmosphere,sqrt(rim))*(.056+1.13*sun);
   opacity=(1.-exp(-2.87*rim))*(.23+.77*sun);
  }
  if(nearHaze>.001){
   vec3 up=normalize(eye);
   vec3 sky=skyColor(rd,up,dot(up,light),level);
   float day=smoothstep(-.17,.16,dot(up,light));
   col=mix(col,sky,nearHaze);
   float scatter=mix(.16+.51*planetInfo.z,.993,day);
   float moons=max(satelliteCone(ray,satelliteA),satelliteCone(ray,satelliteB));
   if(!hit){
    float open=max(0.,dot(rd,up));
    float path=smoothstep(.014,.29,open);
    float airlight=scatter*(1.-moons*path*(.64-.36*planetInfo.z));
    // A clear indigo zenith above the low Wallach haze. Keep the
    // real star field behind the atmosphere in its inertial frame.
    if(planetInfo.w==4.)airlight*=1.-.37*day*smoothstep(.094,.485,open);
    opacity=mix(opacity,airlight,nearHaze);
   }
  }
 }
 gl_FragColor=vec4(clamp(col*exposure,0.,1.),opacity);
}
`,j=`varying vec3 vColor;
varying float vPower;
void main(){
 vec2 d=gl_PointCoord-.5;
 float r=dot(d,d);
 float a=exp(-r*36.)+.11*exp(-r*10.);
 gl_FragColor=vec4(vColor*vPower*a,1.);
}
`,M=`// Fixed all-sky integral from one MW address. Positions and distances
// use kilolight-years, with Y pointing to the north Galactic pole.
varying vec2 coord;
uniform sampler2D diskPlate;
uniform sampler2D randomField;
uniform vec3 origin;
uniform float plateScale;
const float PI=3.14159265359;
float sq(float a){return a*a;}
vec2 cloud(vec3 p){
 vec3 i=floor(p),u=fract(p);
 u=u*u*(3.-2.*u);
 vec2 a=i.xy+u.xy+vec2(37.,17.)*i.z;
 return mix(textureLod(randomField,(a+.5)/256.,0.).rg,textureLod(randomField,(a+vec2(37.5,17.5))/256.,0.).rg,u.z);
}
void main(){
 float lon=(.5-coord.x)*(2.*PI);
 float y=2.*coord.y-1.;
 // More angular samples near the disk. Inverse mapping in stellar.frag.
 float lat=y*(.25+.75*abs(y))*(.5*PI);
 vec3 ray=vec3(-cos(lon)*cos(lat),sin(lat),sin(lon)*cos(lat));
 float a=max(1.e-7,dot(ray.xz,ray.xz)),b=dot(origin.xz,ray.xz);
 float outside=dot(origin.xz,origin.xz)-sq(53.);
 float stop=(sqrt(max(0.,b*b-a*outside))-b)/a;
 // Discard the empty part of the sight line when well above the bar.
 float start=0.;
 if(abs(ray.y)>.00001){
  float top=(sign(ray.y)*6.-origin.y)/ray.y;
  float bottom=(-sign(ray.y)*6.-origin.y)/ray.y;
  start=max(start,bottom);
  stop=min(stop,top);
 }
 if(stop<=start){gl_FragColor=vec4(0.);return;}
 // Angular substructure stands in for clouds smaller than the radial
 // integration bins. Project a corrugated, porous foreground screen
 // with the same physical axes at every address. Away from the disk
 // it contributes no extinction. Directional noise has no atlas seam.
 vec3 wind=origin*vec3(3.21,6.1,3.21)+vec3(71.1,2.4,28.7);
 vec3 sky=wind+ray*vec3(9.2,15.7,9.2);
 vec2 drift=cloud(sky);
 vec2 wisp=cloud(sky*2.35+drift.xyx*2.15);
 vec2 knot=cloud(sky*5.87+vec3(wisp,drift.y)*2.65);
 vec2 filaments=cloud(sky*13.8+vec3(knot,drift.y)*2.5);
 vec2 complexity=.40*drift+.31*wisp+.19*knot+.10*filaments;
 float porosity=mix(.14,2.93,smoothstep(.316,.694,complexity.x));
 float ripple=dot(complexity-.5,vec2(.17,.8));
 vec3 sum=vec3(0.),through=vec3(1.);
 float rich=0.,distance=start;
 const vec3 reddening=vec3(.695,1.,1.43);
 for(int i=1;i<=BINS;i++){
  // Resolve nearby dust lanes first. Filter the projected width of a
  // distant slab to avoid a band of false streaks behind the observer.
  float u=float(i)/float(BINS);
  float farther=mix(start,stop,u*(.08+.92*u));
  float span=farther-distance;
  vec3 p=origin+ray*(.5*(distance+farther));
  distance=farther;
  float r=length(p.xz);
  // Same logistic vertical scale, disk flaring and bar axes as the
  // positions drawn on the galaxy map. Broaden distant bins slightly
  // to integrate the thin sheet when viewing the disk from high above.
  float h=.159+.62*exp(-sq(r/6.4))+.07*sq(r/51.2);
  float width=sqrt(h*h+sq(.17*ray.y*span));
  float e=exp(-abs(p.y)/width);
  float thin=.159/width*4.*e/sq(1.+e);
  float thick=exp(-abs(p.y)/.89);
  float lod=log2(max(1.,.126*length(ray.xz)*span*plateScale));
  vec4 sheet=textureLod(diskPlate,p.xz/111.+.5,lod);
  vec2 wisps=cloud(p*vec3(1.43,4.7,1.43)+vec3(11.37,8.39,41.2));
  float grain=wisps.x+.42*wisps.y-.71;
  float clump=clamp(.94+1.52*grain,.16,2.4);
  float lane=p.y-.14*(wisps.y-.5)-ripple*min(1.,distance*.66);
  float lift=exp(-abs(lane)/(.67*width+.048));
  float tau=lift*span*clump*porosity*(.045+.15*sheet.a+.78*sheet.a*sheet.a);
  vec3 attenuate=exp(-.5*tau*reddening);
  through*=attenuate;
  vec3 young=sheet.rgb*sheet.rgb*(thin*(1.31+1.19*wisps.y));
  vec3 old=vec3(1.,.745,.553)*thick*(.084*exp(-r*.056));
  vec2 bar=vec2(dot(p.xz,vec2(.896,.444)),dot(p.xz,vec2(-.444,.896)));
  float center=length(p*vec3(1.,1.52,1.));
  float body=exp(-sq(bar.x/7.9)-sq(bar.y/2.35)-sq(p.y/1.46));
  float bulge=exp(-sq(center/2.65));
  old+=vec3(1.,.70,.47)*(.56*body+.98*bulge);
  old+=vec3(1.,.85,.64)*2.7*exp(-center*.92);
  vec3 light=(old+young)*through*span;
  sum+=light;
  rich+=dot(light,vec3(.265,.616,.119));
  through*=attenuate;
 }
 // Store display-referred radiance with square-root precision in the
 // dark sky and a separate angular density for the unresolved stars.
 float clusters=.59+.84*smoothstep(.26,.73,complexity.y);
 vec3 c=.62*(1.-exp(-sum*(.116*clusters)));
 float stars=1.-exp(-rich*clusters*.29);
 gl_FragColor=vec4(sqrt(max(c,vec3(0.))),stars);
}
`,N=`// Backward null geodesics in Boyer–Lindquist coordinates (G=M=c=1).
// The ZAMO tetrad supplies constants of motion. The angular Hamiltonian
// splits into exact motion on a unit sphere and a polar kick. A third
// term integrates the frame-dragging azimuth separately. No pole wrap.
uniform float kSpin;
uniform float kEdge;
uniform float kCycle;
uniform float kStep;
vec3 aroundY(vec3 p,float a){
 float c=cos(a),s=sin(a);
 return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);
}
vec4 emitKerr(float radius,float azimuth,float shift){
 float r=radius/kEdge;
 float edge=smoothstep(.998,1.08,r)*(1.-smoothstep(8.,30.,r));
 if(edge<.0005)return vec4(0.);
 float l=log(max(.84,r));
 float drive=24./(pow(radius,1.5)+kSpin);
 float ft=kCycle*.079;
 vec2 seed=vec2(cos(azimuth),sin(azimuth));
 float perturb=fbm(seed*2.7+l*4.6+.34*sin(kCycle*.15));
 float ring=l*9.85+.22*perturb+.063*cos(azimuth*2.+3.81*l);
 float phase=azimuth+2.6*l;
 float p0=phase+fract(ft)*drive,p1=phase+fract(ft+.5)*drive;
 vec2 t0=vec2(cos(p0),sin(p0)),t1=vec2(cos(p1),sin(p1));
 float blend=smoothstep(.0,1.,abs(2.*fract(ft)-1.));
 float lane=mix(fbm(t0*vec2(4.,1.4)+vec2(1.,ring*1.14)),fbm(t1*vec2(4.,1.4)+vec2(1.,ring*1.14)),blend);
 float spiral=mix(fbm(t0*14.+vec2(2.,ring*9.+lane*6.)),fbm(t1*14.+vec2(2.,ring*9.+lane*6.)),blend);
 float wisps=fbm(seed*43.+vec2(spiral*1.6+l*83.,59.*ring+lane*12.));
 float thread=.5+.5*cos(ring*16.+lane*3.+4.*spiral+.8*wisps);
 float bands=fbm(vec2(.63*ring,9.*ring+.5*sin(azimuth)));
 float body=sat(.09+lane*.64+spiral*.61+.38*(wisps-.5)+.19*(thread-.5)+.43*(bands-.48));
 float peak=pow(max(0.,1.55/r),3.)*max(0.,1.-inversesqrt(r))*5.2;
 float intensity=clamp(shift,.03,3.);
 float brightness=pow(max(0.,peak*intensity*intensity*intensity),.41)*(.27+.91*body*body+.48*spiral);
 float color=pow(max(0.,peak),.25)*intensity*(.67+.55*body);
 #if REGION==4
 vec3 cold=vec3(.24,.062,.17),mid=vec3(.86,.43,.42),hot=vec3(.83,1.44,2.1);
 #elif REGION==5
 vec3 cold=vec3(.37,.105,.032),mid=vec3(1.48,.752,.24),hot=vec3(1.85,1.54,1.);
 #else
 vec3 cold=vec3(.54,.075,.025),mid=vec3(1.47,.56,.14),hot=vec3(1.68,1.48,1.16);
 #endif
 vec3 rgb=mix(cold,mid,smoothstep(.08,.57,color));
 rgb=mix(rgb,hot,smoothstep(.48,1.27,color));
 rgb=mix(rgb,vec3(1.64,1.85,2.24),smoothstep(1.38,2.22,color));
 float alpha=edge*clamp(.24+1.02*body,.18,.99)*(1.-.7*smoothstep(5.,25.,r));
 return vec4(rgb*brightness,alpha);
}
float radialAcceleration(float u,vec3 coeff){
 return u*(coeff.x+u*(coeff.y+u*coeff.z));
}
float omegaK(float u,float a,float l){
 return -a*u*(2.-a*l*u)/max(1.-2.*u+a*a*u*u,.00001);
}
vec3 blackHole(vec3 ray){
 const vec3 axis=vec3(0.,1.,0.);
 vec3 n=-starOne.xyz;
 float a=kSpin,aa=a*a;
 float r=2./max(1.e-9,starOne.w),u=1./r;
 float s=max(1.e-7,length(n.xz));
 vec3 phi=cross(axis,n)/s;
 if(s<.00001)phi=vec3(0.,0.,-1.);
 vec3 north=cross(n,phi);
 float sigma=r*r+aa*n.y*n.y;
 float delta=r*r-2.*r+aa;
 float big=sq(r*r+aa)-aa*delta*s*s;
 float el=dot(ray,phi)*sqrt(big/sigma);
 float E=sqrt(sigma*delta/big)-2.*a*r*s*el/big;
 float pn=dot(ray,north)*sqrt(sigma)/E,pe=el/E;
 vec3 w=pn*north+pe*phi;
 float lambda=-s*pe;
 float q=pn*pn+n.y*n.y*(pe*pe-aa);
 float b2=lambda*lambda+q-aa;
 float limit=1./(1.+sqrt(1.-aa));
 vec3 coeff=vec3(-b2,3.*(sq(lambda-a)+q),-2.*aa*q);
 float du=-sqrt(sigma*delta)*dot(ray,n)/(r*r*E);
 float h=kStep/max(1.7,sqrt(max(0.,b2)+2.*aa));
 float drag=0.;
 bool escape=false;
 float swept=0.;
 vec3 lit=vec3(0.);
 float transparency=1.;
 int hits=0;
 for(int i=0;i<152;i++){
  // Fourth-order update for radial motion, including a turning point.
  float a1=radialAcceleration(u,coeff);
  float um=u+.5*h*du+.125*h*h*a1;
  float a2=radialAcceleration(um,coeff);
  float endU=u+h*du+.5*h*h*a2;
  float a3=radialAcceleration(endU,coeff);
  float nxt=u+h*du+h*h*(a1+2.*a2)/6.;
  du+=h*(a1+4.*a2+a3)/6.;
  float frac=nxt>=limit?(limit-u)/(nxt-u):nxt<=0.?u/(u-nxt):1.;
  float dt=h*frac;
  float stop=clamp(nxt,0.,limit*.99999);
  float prev=drag;
  drag+=dt*(omegaK(u,a,lambda)+4.*omegaK(.5*(u+stop),a,lambda)+omegaK(stop,a,lambda))/6.;
  vec3 start=n;
  w+=.5*dt*aa*n.y*(axis-n*n.y);
  float speed=length(w),arc=speed*dt;
  float cosx=cos(arc),sinx=sin(arc);
  n=normalize(n*cosx+w*(sinx/max(speed,1.e-15)));
  w=w*cosx-start*(speed*sinx);
  w+=.5*dt*aa*n.y*(axis-n*n.y);
  swept+=arc;
  if(start.y*n.y<0.&&hits<4){
   float t=start.y/(start.y-n.y);
   float distance=1./max(.000001,mix(u,stop,t));
   if(distance>kEdge&&distance<30.*kEdge){
    vec3 outpos=mix(start,n,t);
    float az=atan(outpos.z,outpos.x)-mix(prev,drag,t);
    float wphi=inversesqrt(distance*distance*distance);
    float g=sqrt(max(0.,1.-3./distance+2.*a*wphi))/(E*max(.00001,1.+(a-lambda)*wphi));
    vec4 disk=emitKerr(distance,az,g);
    lit+=transparency*disk.rgb*disk.a;
    transparency*=1.-disk.a;
    hits++;
   }
  }
  u=nxt;
  if(u>=limit||transparency<.009)break;
  if(u<=0.){escape=true;break;}
 }
 vec3 bg=vec3(.0005,.001,.002);
 vec3 d=aroundY(n,drag);
 if(escape){
  bg=sky(d);
  #if REGION == 2
   if(starTwo.w>0.)bg+=star(d,starTwo,vec3(.416,.735,1.37),.88);
  #elif REGION == 4
   bg+=vec3(.057,.092,.183)*sq(fbm(d.xy*6.+1.9*fbm(d.zy*3.5)));
  #endif
  bg*=clamp(1./(E*E),.45,3.);
 }
 float loops=smoothstep(5.2,12.,swept);
 lit+=vec3(.81,.55,.31)*(.14+.24*transparency)*loops;
 return lit+transparency*bg;
}
`,P=`varying vec3 vRay;
varying vec2 vScreen;
uniform sampler2D milkyway;
uniform sampler2D gas;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uLook;
uniform vec2 uSize;
uniform vec4 starOne;
uniform vec4 starTwo;
uniform vec2 glareMask;
#if REGION == 6 || REGION == 1
uniform mat3 toChart;
#if CHARTED == 1
uniform sampler2D chartSky;
uniform vec4 chartOrigin; // chart position in kly and local stellar density
#endif
uniform vec4 spectrumA; // RGB tint and stellar class (main sequence, giant, white dwarf)
uniform vec4 spectrumB;
uniform vec4 profileA; // temperature, orientation, activity, surface seed
uniform vec4 profileB;
uniform int dustKind;
uniform vec3 dustEye;
#endif
uniform vec3 starsTint;
uniform vec3 localBeta;
uniform float time;
uniform float quiet;
uniform float scale;
uniform float lum;
uniform vec3 spin;
#ifdef EXTERNAL
uniform vec3 externalAxis;
uniform float externalSeed;
#endif
const float PI=3.14159265359;
const float TAU=6.28318530718;
const float invTau=.15915494309;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 ortho(vec3 a){return normalize(cross(a,abs(a.y)>.96?vec3(1.,0.,0.):vec3(0.,1.,0.)));}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float nz(vec2 p){return textureLod(gas,(p+.5)/256.,0.).r;}
vec3 n3(vec2 p){return textureLod(gas,(p+.5)/256.,0.).rgb;}
float fbm(vec2 p){
 mat2 r=mat2(1.63,-1.31,1.31,1.63);
 float f=.5*nz(p);p=r*p;f+=.25*nz(p);
 p=r*p;f+=.14*nz(p);
 p=r*p;f+=.075*nz(p);
 return f+.035*nz(r*p);
}
float noise3(vec3 p){
 vec3 f=fract(p);vec3 i=floor(p);f=f*f*(3.-2.*f);
 vec2 a=i.xy+f.xy+vec2(37.,17.)*i.z;
 return mix(nz(a),nz(a+vec2(37.,17.)),f.z);
}
// A catalogue seen from Earth would give the wrong sky at another star.
// Fixed angular cells. Zoom changes the pixel footprint and limiting
// magnitude of each layer, never the positions of the background stars.
vec3 pinLight(vec2 uv,float fp,float cells,float cutoff,float energy,mat2 footprint){
 vec2 p=uv*vec2(cells*2.,cells);
 vec3 data=n3(floor(p));
 vec2 d=footprint*(fract(p)-.16-data.xy*.68);
 float pixel=fp*cells;
 float radius=clamp(pixel*.86,REGION==5?.002:.000001,.091);
 float q=dot(d,d)/(radius*radius);
 float brightness=smoothstep(cutoff,1.,data.z)*(1.-smoothstep(.085,.29,pixel));
 return mix(vec3(.54,.72,1.),vec3(1.,.74,.44),data.x)*energy*brightness*
        (exp(-q)+.067*exp(-q*.16));
}
#if REGION != 5
// Overlap two stereographic charts. The conformal projection avoids
// stretching unresolved stars into streaks near either celestial pole.
vec3 fieldPins(vec3 q,vec3 horizontal,vec3 vertical,float pixel,float pole,float rich){
 float scale=.49/(1.+q.y*pole);
 vec2 uv=q.xz*vec2(.5,1.)*scale+pole*.83;
 float size=scale*pixel;
 mat2 shape=mat2(1.);
 #if CHARTED == 1
 // Invert the local projection from the rectangular camera to the
 // stereographic chart. This keeps points round in the corners of a
 // wide screen without moving their centers as the field changes.
 vec2 tilt=q.xz*(pole/(1.+q.y*pole));
 mat2 projected=mat2(horizontal.xz-tilt*horizontal.y,vertical.xz-tilt*vertical.y)/max(1.e-10,pixel);
 if(abs(determinant(projected))>.08)shape=inverse(projected);
 #endif
 vec3 pins=pinLight(uv,size,63.,.78-.13*rich,1.36,shape)+pinLight(uv,size,197.,.74-.25*rich,.81,shape)
  +pinLight(uv,size,512.,.76-.35*rich,.46,shape);
 // The telephoto view at Lich can span a fraction of a degree. New
 // populations become visible at finer resolution without rescaling
 // the wide-angle population. Each fades to zero before its cutoff.
 if(size*1493.<.29)pins+=pinLight(uv,size,1493.,.74-.23*rich,.65,shape);
 if(size*4471.<.29)pins+=pinLight(uv,size,4471.,.76-.19*rich,.62,shape);
 if(size*13417.<.29)pins+=pinLight(uv,size,13417.,.77-.17*rich,.57,shape);
 if(size*40253.<.29)pins+=pinLight(uv,size,40253.,.77-.17*rich,.50,shape);
 if(size*120757.<.29)pins+=pinLight(uv,size,120757.,.79-.17*rich,.49,shape);
 return pins;
}
#endif
vec3 sky(vec3 d){
 #ifdef EXTERNAL
 vec3 q=d;
 q.yz=rot(.449+externalSeed)*q.yz;
 q.xy=rot(.71+externalSeed*.618)*q.xy;
 vec3 dx=dFdx(q),dy=dFdy(q);
 float pixel=max(length(dx),length(dy));
 float rich=.15+.82*exp(-abs(dot(d,externalAxis))*4.79);
 float blend=smoothstep(-.17,.17,q.y);
 vec3 points=vec3(0.);
 if(blend>.001)points+=blend*fieldPins(q,dx,dy,pixel,1.,rich);
 if(blend<.999)points+=(1.-blend)*fieldPins(q,dx,dy,pixel,-1.,rich);
 return points*(.25+.35*rich);
 #else
 vec3 q=d;
 #if REGION == 6
 q.yz=rot(dustKind==0?.23*(profileA.w+(starTwo.w>0.?profileB.w:0.)):.84)*q.yz;
 #endif
 q.xz=rot(.448+float(REGION)*.59)*q.xz;
 q.xy=rot(.92)*q.xy;
 #if REGION == 6 || REGION == 1
 // X points outward from the Galactic center, Y north and Z toward
 // Galactic longitude 90 degrees. Keep this frame inertially fixed.
 vec3 gal=toChart*d;
 float latitude=asin(clamp(gal.y,-1.,1.))/PI;
 #if CHARTED == 1
 latitude=sign(latitude)*(sqrt(.0625+6.*abs(latitude))-.25)/3.;
 #endif
 vec2 uv=vec2(.5-atan(gal.z,-gal.x)*invTau,.5+latitude);
 #else
 vec2 uv=vec2(.5+atan(q.z,q.x)*invTau,.5+asin(clamp(q.y,-1.,1.))/PI);
 #endif
 vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);
 #if CHARTED == 1
 // All longitudes converge at a pole. Its footprint in longitude
 // must not select a mip containing the rest of the galaxy.
 float converge=length(gal.xz);
 dx.x*=converge;dy.x*=converge;
 vec4 light=textureGrad(chartSky,uv,dx,dy);
 vec3 radiance=light.rgb*light.rgb;
 float rich=light.a;
 // Smaller unresolved clouds and stellar associations. Anchor them in
 // direction, and fade finer scales where the pixel footprint is wide.
 float width=max(length(dFdx(gal)),length(dFdy(gal)));
 if(rich>.019){
  vec3 fine=gal*vec3(56.,84.,56.)+chartOrigin.xyz*11.37;
  float medium=noise3(fine)-.5;
  float small=noise3(fine*2.68+medium*3.1)-.5;
  float tiny=noise3(fine*6.49+small*3.8)-.5;
  float grain=medium*.90+small*.62*(1.-smoothstep(.0025,.008,width))+tiny*.44*(1.-smoothstep(.001,.0035,width));
  grain*=smoothstep(.019,.186,rich);
  radiance*=1.+grain*vec3(.69,.85,.96);
  rich=clamp(rich*(1.+grain*.97),0.,1.2);
 }
 // A sparse halo cannot supply as many foreground stars as a spiral
 // arm, especially when looking away from the luminous disk.
 rich-=.48*(1.-chartOrigin.w)*(1.-smoothstep(.0,.32,rich));
 vec3 bg=vec3(.004,.008,.019)+radiance;
 #else
 float rich=0.;
 vec3 dust=textureGrad(milkyway,uv,dx,dy).rgb;
 vec3 bg=vec3(.003,.007,.018)+max(vec3(0.),dust-.043)*starsTint;
 #endif
 #if REGION != 5
 vec3 horizontal=dFdx(q),vertical=dFdy(q);
 float pixel=max(length(horizontal),length(vertical));
 float polar=smoothstep(-.17,.17,q.y);
 if(polar>.001)bg+=polar*fieldPins(q,horizontal,vertical,pixel,1.,rich);
 if(polar<.999)bg+=(1.-polar)*fieldPins(q,horizontal,vertical,pixel,-1.,rich);
 return bg;
 #else
 float fp=sqrt(dot(dx,dx)+dot(dy,dy))*.97;
 vec3 pin=pinLight(uv,fp,64.,.78,1.48,mat2(1.))+pinLight(uv,fp,256.,.76,.81,mat2(1.))
          +pinLight(uv,fp,768.,.71,.46,mat2(1.));
 return bg+pin;
 #endif
 #endif
}
// Photosphere with limb darkening, granular convection, spots and a soft
// chromosphere. Colors are simulated optical exposures.
vec3 star(vec3 rd,vec4 lamp,vec3 tone,float energy){
 float radius=lamp.w;
 if(radius<=0.)return vec3(0.);
 vec3 light=lamp.xyz;
 float facing=dot(rd,light);
 vec3 impact=rd-facing*light;
 float off=length(impact);
 float dist=length(rd-light);
 float core=max(radius,.0012);
 float r=core>.22?acos(clamp(facing,-1.,1.))/asin(min(.999999,core)):off/core;
 float width=max(.00001,.5*fwidth(r));
 vec2 p=vec2(dot(impact,uRight),dot(impact,uUp))/core;
 float g=atan(p.y,p.x);
 vec3 result=tone*energy*(.19*exp(-dist*6.)+.45*exp(-dist*17.)+1.66*exp(-dist*66.));
 result+=tone*energy*.106/(.115+dist*7.9);
 if(facing<=0.)return result;
 if(r<1.6&&facing>0.){
  float mu=sqrt(max(0.,1.-sq(off/core)));
  vec3 n=impact/core-mu*light;
  vec3 q=n*16.;
  float t=time*.039;
  float cells=noise3(q+1.1*noise3(q*.36+t));
  float swells=noise3(q*.63+cells+t*.17);
  float patches=noise3(q*3.4+cells*2.7+t*.38);
  float bubbles=noise3(q*14.+patches*2.6+t);
  float spots=smoothstep(.72,.89,swells* .69+cells*.31);
  float limb=(.55+.45*mu)*(.55+.26*swells+.34*patches+.24*bubbles-.50*spots);
  float cap=1.-smoothstep(1.-width,1.+width,r);
  float far=1.-smoothstep(.025,.16,radius);
  vec3 color=mix(tone*.8,vec3(1.,.97,.91),.22+.24*mu)*limb;
  color+=tone*(.55*swells*swells+.09*patches);
  result=mix(result,color+tone*far*1.5,cap);
  float flare=fbm(vec2(g*40.,r*9.-t*1.3));
  float streamer=exp(-abs(r-1.)*mix(20.,100.,1.-flare))* (.2+1.28*flare*flare);
  result+=tone*streamer*energy;
 }
 if(r>1.){
  float ray=nz(vec2(g*41.,time*.01+sqrt(r)*.33));
  result+=tone*(.136+.38*ray*ray)*exp(-4.8*(r-1.));
 }
 vec2 b=vec2(dot(impact,uRight),dot(impact,uUp));
 float far=1.-smoothstep(.028,.12,radius);
 float bloom=exp(-abs(b.y)*435.-abs(b.x)*7.)+.32*exp(-abs(b.y)*95.-abs(b.x)*6.);
 result+=tone*energy*far*(.47*bloom+.18*exp(-abs(b.x)*490.-abs(b.y)*30.));
 return result;
}
#if REGION == 6 || REGION == 1
// Co-rotating magnetic loops. Intersect the actual sight line with a set
// of planes through active regions. Parts behind the photosphere vanish.
vec3 prominences(vec3 rd,vec3 closest,float mu,float disk,vec4 profile,vec3 tone,float pixel){
 float activity=profile.z;
 if(activity<.19||pixel>.104)return vec3(0.);
 vec3 arcs=vec3(0.);
 float slow=time*(1.-quiet);
 for(int i=0;i<6;i++){
  float phase=profile.w+float(i)*2.399963;
  bool major=i==0&&activity>.75;
  float longitude=phase-profile.y;
  float latitude=.47*sin(phase*3.13);
  if(major){longitude=-1.122+.085*sin(phase)-profile.y;latitude=.551+.16*cos(phase);}
  vec3 radial=vec3(cos(longitude)*cos(latitude),sin(latitude),sin(longitude)*cos(latitude));
  vec3 meridian=vec3(-sin(longitude),0.,cos(longitude));
  vec3 north=cross(meridian,radial);
  vec3 axis=normalize(north+meridian*.59*sin(phase*3.76));
  vec3 side=cross(axis,radial);
  float proj=dot(rd,side);
  if(abs(proj)<.069)continue;
  float t=-dot(closest,side)/proj;
  if((disk>.5&&t> -mu)||abs(t)>1.5)continue;
  vec3 p=closest+rd*t;
  float y=dot(p,radial)-.977;
  if(y<0.||y>.381)continue;
  float burst=pow(.5+.5*sin(slow*.186+(major?1.27:phase*1.41)),5.);
  float width=(.049+.081*activity)*(.84+.19*sin(phase*6.));
  float height=width*(.63+.78*burst+.64*activity);
  vec2 q=vec2(dot(p,axis)/width,y/height);
  float span=length(q);
  if(span>1.82)continue;
  float fold=noise3(p*37.+slow*.157);
  float drift=noise3(p*16.+slow*.093)-.5;
  float edge=span+.094*(fold-.5)+.16*drift+.014*sin(21.*q.x+slow*.53);
  float line=max(.034,pixel/width*.96);
  float loop=exp(-sq((edge-.94)/line))+.35*exp(-sq((edge-.81-.22*drift)/line))
    +.53*exp(-sq((edge-1.086+.19*drift+.06*q.x)/line));
  float hot=.216*exp(-sq((edge-.95)*2.68))+1.06*loop*min(1.,.049/line);
  vec3 color=mix(tone,vec3(1.,.792,.527),.45*burst);
  arcs+=color*hot*activity*(.54+burst)*(.35+1.12*fold)*smoothstep(.069,.31,abs(proj));
 }
 return arcs;
}
// Absolute spin uses flight time. Convection and flare evolution use a
// separate illustrative cadence to avoid strobing at high time warp.
vec3 photosphere(vec3 n,float mu,float pixel,vec4 profile,vec4 spectrum){
 vec3 tint=spectrum.rgb;
 float activity=profile.z;
 float blue=smoothstep(6100.,11000.,profile.x);
 float cold=1.-smoothstep(2580.,5630.,profile.x);
 bool giant=spectrum.w==1.;
 bool dwarf=spectrum.w==2.;
 float seed=profile.w;
 float t=time*(1.-quiet)*(giant?.024:.071);
 n.xz=rot(profile.y)*n.xz;
 float scale=giant?2.54:dwarf?34.:mix(15.,10.,cold);
 vec3 q=n*scale+vec3(seed,seed*.39,seed*1.72);
 float cells=noise3(q+vec3(.17*t,.28*t,.42*t))-.5;
 float patches=noise3(q*2.35+cells*1.43+vec3(.87,t*.57,.32))-.5;
 float detail=noise3(q*6.24+1.79*patches+cells+t*.78)-.5;
 float contrast=1.-smoothstep(.18,1.42,pixel*scale);
 float resolution=1.-smoothstep(.19,1.46,pixel*scale*6.24);
 float grains=0.;
 if(pixel*scale<.107){
  float fine=noise3(q*19.7+detail*2.7+t)-.5;
  float network=1.-smoothstep(.006,.079,abs(fine+.33*detail));
  grains=(.27*fine-(giant?.032:.114)*network+.017)*(1.-smoothstep(.019,.107,pixel*scale));
  if(giant)grains+=(noise3(q*64.+3.*fine+t*3.)-.5)*.164*(1.-smoothstep(.005,.031,pixel*scale));
 }
 float mesh=detail*resolution;
 float band=1.-smoothstep(.25,.68,abs(n.y));
 float spots=smoothstep(.196,.354,cells*.67+patches*.46+.17*mesh)*band*contrast;
 float gentle=contrast*(.238*cells+.299*patches)+.33*mesh+grains;
 float turbulence=gentle*(1.-.24*blue);
 if(giant){
  // Giant convection cells and darker intergranular boundaries.
  // Distort the broad rolls on the rotating surface, avoiding UV seams.
  float rolls=noise3(q*1.14+vec3(cells,patches,detail)*1.44+.07*t)-.5;
  float lanes=exp(-19.*abs(rolls+.42*cells+.14*patches))*contrast;
  turbulence=1.09*cells+.57*patches+.52*mesh+grains+.53*rolls-.187*lanes;
 }
 float intensity=(1.+turbulence*(dwarf?.193:1.))-spots*(dwarf?0.:(.28+.57*activity)*(1.-.72*blue));
 float limb=1.-(1.-mu)*(giant?.63:dwarf?.19:mix(.49,.29,blue));
 vec3 tone=tint*mix(vec3(1.),vec3(1.,.857,.707),cold);
 if(giant)tone*=vec3(1.,.671,.534);
 else if(!dwarf)tone=mix(tone,tone*vec3(.895,.956,1.),blue);
 if(dwarf)tone=mix(tone,vec3(1.),.29);
 vec3 surface=tone*(.971+.13*mu+.17*blue)*limb*max(.15,intensity);
 float convection=smoothstep(.12,.49,turbulence);
 surface+=mix(tone,vec3(1.),.55)*convection*(giant?.346:.134)*(1.-spots)*limb;
 // Dark lanes and faculae concentrate around active regions.
 float plage=smoothstep(.21,.424,patches+cells*.38+mesh*.28)*band*contrast;
 float pulse=pow(.5+.5*sin(t*2.34+seed),6.);
 surface+=vec3(1.,.74,.47)*plage*(.149+.368*pulse)*activity;
 if(giant)surface*=mix(vec3(.71,.34,.21),vec3(1.,1.,1.),smoothstep(-.73,.11,turbulence));
 return surface;
}
// A narrow field aimed at a bright photosphere loses the faint sky.
// Panning the lens away or occulting that star restores the stars.
float inLens(vec4 starData,float visibility){
 float z=dot(starData.xyz,uLook);
 if(z<=0.||starData.w<=0.)return 0.;
 vec2 p=abs(vec2(dot(starData.xyz,uRight),dot(starData.xyz,uUp)));
 vec2 frame=(p-starData.w)/max(z*uSize,vec2(.000001));
 float cover=1.-smoothstep(.72,1.46,max(frame.x,frame.y));
 return visibility*cover*smoothstep(.0005,.018,starData.w/min(uSize.x,uSize.y));
}
vec3 surveyStar(vec3 bg,vec3 rd,vec4 starData,vec4 profile,vec4 spectrum,float pixel,float visibility){
 vec3 tone=spectrum.rgb;
 float radius=starData.w;
 vec3 light=starData.xyz;
 float facing=dot(rd,light);
 if(radius<=0.||facing<=0.)return bg;
 vec3 chord=cross(rd,cross(rd,light));
 float off=length(chord);
 float z=off/max(radius,1.e-10);
 // sqrt(received bolometric flux) relative to the Sun from Earth.
 // Compress this range for the simulated camera, never the disk radius.
 float power=(radius/.00465047)*sq(profile.x/5772.);
 float energy=clamp(pow(power,.345),.062,2.38);
 float resolved=smoothstep(1.41,6.,radius/pixel);
 // A telescope resolves the disk while reducing the camera's angular
 // point-spread width. Prevent glare from filling a narrow field.
 float optics=clamp(2.*uSize.y,.00001,1.);
 float wide=1.-smoothstep(.018,.151,radius/optics);
 float bloomWidth=max(1.23*pixel,(.00054+.00192*energy)*optics);
 float d=max(0.,off-radius);
 vec3 corona=tone;
 if(spectrum.w==1.)corona*=vec3(1.,.68,.56);
 float halo=energy*(.177*exp(-d*7.7/optics)+.106*exp(-d*24./optics));
 halo*=wide+.27*(1.-wide);
 halo+=energy*(.381+wide*.64)*exp(-d/(bloomWidth*2.32+.027*radius));
 vec3 lens=corona*halo;
 if(wide>0.){
  // The unresolved source is integrated over a small camera footprint.
  // Bright diffraction rays track the optics, the plasma tracks the star.
  float point=exp(-sq(off/bloomWidth));
  vec2 s=vec2(dot(chord,uRight),dot(chord,uUp));
  vec2 b=abs(s)/vec2(.082*energy*optics,bloomWidth*.47);
  vec2 v=abs(s.yx)/vec2(.025*energy*optics,bloomWidth*.42);
  float rays=.46*exp(-b.x-b.y)+.17*exp(-v.x-v.y);
  lens+=corona*energy*wide*(rays+.266*exp(-d*42./optics));
  lens+=mix(corona,vec3(1.),.79)*point*(1.-resolved)*(1.27+1.97*sqrt(energy));
 }
 // A covered disk still emits beyond the occulter's edge. Only the
 // camera glare scales with its integrated visible fraction.
 lens*=visibility;
 if(z>2.26||radius<pixel*.41)return bg+lens;
 vec3 closest=chord/radius;
 float mu=sqrt(max(0.,1.-z*z));
 float aa=max(.00001,.67*pixel/radius);
 float cap=(1.-smoothstep(1.-aa,1.+aa,z))*smoothstep(.41,1.66,radius/pixel);
 float footprint=pixel/radius;
 vec3 result=bg;
 if(cap>0.){
  vec3 n=normalize(closest-rd*mu);
  vec3 disk=photosphere(n,mu,footprint,profile,spectrum);
  disk+=wide*tone*(.61+energy*.49);
  result=mix(result,disk,cap);
 }
 float stellarTime=time*(1.-quiet)*.061;
 float chroma=spectrum.w==2.?.17:spectrum.w==1.?.59:1.;
 if(z>.682){
  vec3 rim=closest/z;
  rim.xz=rot(profile.y)*rim.xz;
  float flare=noise3(rim*13.+profile.w+stellarTime*.42);
  float filament=noise3(rim*78.+vec3(flare,stellarTime,z)*2.67);
  float wind=noise3(rim*31.+vec3(0.,0.,z*1.13-stellarTime));
  float flame=flare*.56+wind*.44;
  float extent=.018+.141*sq(flame)+.034*profile.z;
  float tail=max(0.,z-1.);
  float jets=exp(-tail/extent)*(.063+1.06*sq(flame)*(.37+.96*filament));
  float coronaLine=exp(-abs(z-1.)/(.005+.012*filament));
  if(spectrum.w==0.&&profile.x>8300.&&tail>0.){
   // A sparse, optically enhanced radiatively driven wind.
   float streams=noise3(rim*201.+wind*2.7+vec3(0.,0.,tail*2.-stellarTime));
   float heat=smoothstep(8300.,16900.,profile.x);
   float radiance=pow(.42*flare+.39*wind+.53*streams,4.);
   jets+=heat*exp(-tail*5.7)*radiance*.31;
  }
  result+=corona*chroma*(.438*coronaLine+jets*(1.-cap))*resolved;
 }
 if(z<1.46)result+=prominences(rd,closest,mu,cap,profile,corona,footprint)*resolved;
 return result+lens*(1.-.94*cap);
}
// Dust is integrated in the local stellar frame. The main orbital plane
// is XZ. Each ray intersects representative spherical shells in AU, so a
// camera inside a belt sees parallax and can look along its edge.
vec3 beltGrains(vec3 radial,float seed,bool beta){
 float y=radial.y;
 float h=beta?dot(radial,vec3(.078,.99619,-.038)):y;
 float haze=exp(-sq(y/.084));
 float fine=exp(-sq(y/.018));
 float primary=exp(-sq(y/.037));
 float secondary=exp(-sq(h/.015));
 float wisps=noise3(radial*vec3(16.,57.,16.)+seed);
 float knots=noise3(radial*vec3(108.,287.,108.)+wisps*1.95+seed);
 float scatter=.339+.764*wisps+.421*knots;
 vec3 mainColor=beta?vec3(.57,.687,.93):vec3(.747,.719,.608);
 vec3 dust=mainColor*(.227*haze+.527*primary+.83*fine*scatter);
 if(beta)dust+=vec3(.91,.522,.266)*secondary*(.41+.60*wisps);
 return dust*scatter;
}
vec3 debris(vec3 rd){
 bool beta=dustKind==2;
 // Beta Pic's second disk is inclined about five degrees to the primary.
 // The HR 8799 cold belt lies beyond its planets, with warm dust inside.
 float first=beta?46.:145.;
 if(abs(rd.y)>.269+2.*length(dustEye)/first&&!beta&&dot(rd,dustEye)>0.)return vec3(0.);
 float b=dot(dustEye,rd);
 vec3 perpendicular=cross(dustEye,rd);
 float impact2=dot(perpendicular,perpendicular);
 vec3 dust=vec3(0.);
 for(int i=0;i<5;i++){
  float u=(float(i)+.5)/5.;
  float r=mix(first,beta?227.:429.,u*u);
  float det=r*r-impact2;
  if(det<=0.)continue;
  // Outside a shell the sight line can intersect it behind the observer.
  // Reject those roots and fade the representative layer at its tangent.
  float t=sqrt(det)-b;
  if(t<=0.)continue;
  vec3 radial=(dustEye+rd*t)/r;
  if(abs(radial.y)>.286)continue;
  float edge=smoothstep(0.,.065*r*r,det)*smoothstep(0.,.07*r,t);
  dust+=edge*(.72-.37*u)*beltGrains(radial,float(i)*3.11,beta);
 }
 if(!beta){
  // The warm belt subtends a small arc from the outer planets.
  float r=11.;
  float x=r*r-impact2;
  if(x>0.){
   float t=-b+sqrt(x);
   vec3 radial=(dustEye+rd*t)/r;
   float hot=exp(-sq(radial.y/.042))*smoothstep(0.,2.8,t)*smoothstep(0.,.49*r*r,x);
   dust+=vec3(1.,.51,.207)*hot*1.64;
  }
 }
 return dust*(beta?.087:.067);
}
// Betelgeuse's gas and dust are clumpy and asymmetric. Model a small
// number of expanding shells in stellar radii, allowing foreground dust
// to absorb the photosphere when the observer is outside a shell.
vec3 ejecta(vec3 color,vec3 rd){
 float b=dot(dustEye,rd);
 float t=time*(1.-quiet)*.007;
 float rEye=length(dustEye);
 float impact=length(cross(dustEye,rd));
 for(int i=0;i<3;i++){
  float k=float(i);
  float r=12.4-4.46*k+.186*sin(t+.7*k);
  float det=r*r-impact*impact;
  if(det<=0.)continue;
  float depth=(rEye>r?-1.:1.)*sqrt(det)-b;
  if(depth<=0.||rEye<r&&impact<1.&&b<0.)continue;
  vec3 p=(dustEye+depth*rd)/r;
  float plume=noise3(p*3.47+vec3(t,k*6.37,0.));
  float cloud=noise3(p*9.3+vec3(k,plume*1.84,t));
  float flakes=noise3(p*44.+vec3(plume,cloud,t)*2.);
  float veil=smoothstep(.35,.82,.59*plume+.31*cloud+.10*flakes);
  float limb=smoothstep(0.,.19,det/(r*r));
  float tau=veil*limb*(.24+.085*k)*smoothstep(0.,.84,depth);
  vec3 dust=mix(vec3(.228,.064,.035),vec3(.724,.293,.123),cloud*flakes);
  color=mix(color,dust,tau);
 }
 return color;
}
#endif
// BLACK_HOLE
// PULSAR
#ifdef EXTERNAL
float photosphereCoverage(vec3 ray,vec4 lamp,float pixel){
 if(lamp.w<=0.||dot(ray,lamp.xyz)<=0.)return 0.;
 float z=length(cross(ray,lamp.xyz))/lamp.w;
 float width=max(.00001,.67*pixel/lamp.w);
 return (1.-smoothstep(1.-width,1.+width,z))*smoothstep(.41,1.66,lamp.w/pixel);
}
#endif
void main(){
 vec3 rd=normalize(vRay);
 float shift=1.;
 vec3 deflection=vec3(0.);
 float b2=dot(localBeta,localBeta);
 if(b2>=1.e-20){
  float g=inversesqrt(max(1.e-6,1.-b2)),cosine=dot(rd,localBeta);
  deflection=g*(g*cosine/(g+1.)-1.)*localBeta;
  rd=normalize(rd+deflection);
  shift=1./(g*(1.-cosine));
 }
 vec3 bg;
 #ifdef EXTERNAL
 float alpha;
 #endif
 #if REGION == 2 || REGION == 4 || REGION == 5
   bg=blackHole(rd);
 #elif REGION == 3
   bg=pulsar(rd,sky(rd),length(vRay)*deflection);
 #else
   float pixel=max(length(dFdx(rd)),length(dFdy(rd)));
   bg=sky(rd);
   if(dustKind==2||dustKind==3)bg+=debris(rd);
   float glare=max(inLens(starOne,glareMask.x),inLens(starTwo,glareMask.y));
   bg*=1.-glare*.857*(1.-smoothstep(.015,.23,uSize.y));
   bg=surveyStar(bg,rd,starOne,profileA,spectrumA,pixel,glareMask.x);
   if(starTwo.w>0.)bg=surveyStar(bg,rd,starTwo,profileB,spectrumB,pixel,glareMask.y);
   if(dustKind==1)bg=ejecta(bg,rd);
   #ifdef EXTERNAL
   float surface=max(photosphereCoverage(rd,starOne,pixel),photosphereCoverage(rd,starTwo,pixel));
   alpha=max(surface,glare*.857*(1.-smoothstep(.015,.23,uSize.y)));
   #endif
 #endif
 bg*=lum;
 if(b2>1.e-12){
  // Aberration is Lorentz-transformed. RGB has no wavelength samples,
  // so show frequency shift as a compressed warm-to-cool gradient.
  float k=clamp(log2(shift),-1.,1.);
  vec3 tone=k>0.?vec3(1.-.55*k,1.-.09*k,1.+.33*k):vec3(1.-.31*k,1.+.4*k,1.+.84*k);
  bg*=tone*clamp(pow(shift,1.35),.12,3.);
 }
 // Display rolloff compresses the brightest corona without clipping
 // the fine gradients in atmospheric and disk shadows.
 bg=mix(bg,vec3(.69)+.31*(1.-exp(-max(vec3(0.),bg-.69)*3.2258)),step(vec3(.69),bg));
 #ifdef EXTERNAL
 gl_FragColor=vec4(clamp(bg,0.,1.),alpha);
 #else
 gl_FragColor=vec4(clamp(bg+(hash(gl_FragCoord.xy)-.5)/256.,0.,1.),1.);
 #endif
}

`,F=`// Nonrotating reference metric. sky ray lookup is parameterized by
// impact in Schwarzschild radii and swept angle in the geodesic plane.
uniform sampler2D paths;
uniform sampler2D fallCurves;
uniform float shadowAngle;
uniform float angleRows;
uniform float diskCycle;
uniform float diskRate;
uniform float jetTime;
const float critical=2.59807621135;
#ifdef PERILUNE_NATIVE
// The native table stores full-precision values on either side of the
// unstable photon orbit. Interpolate explicitly so R32Float works on
// hardware without the optional float32-filterable feature.
uniform sampler2D nativePaths;
vec3 radialBins(float tc){
 float center=critical/(critical+4.);
 float count=float(textureSize(nativePaths,0).x);
 float side=tc<center?-1.:1.;
 float x=abs(tc-center)/(side<0.?center:1.-center);
 float f=(1.+side*sqrt(x))*(.5*count)-.5;
 float lo=side<0.?0.:.5*count;
 float hi=lo+.5*count-1.;
 float g=clamp(f,lo,hi);
 return vec3(floor(g),min(hi,floor(g)+1.),fract(g));
}
float radialValue(vec3 bins,int row){
 float a=texelFetch(nativePaths,ivec2(int(bins.x),row),0).r;
 float b=texelFetch(nativePaths,ivec2(int(bins.y),row),0).r;
 return mix(a,b,bins.z);
}
float rayEscape(float tc){
 return radialValue(radialBins(tc),textureSize(nativePaths,0).y-1);
}
float inverseRadius(float tc,float phi){
 int steps=textureSize(nativePaths,0).y-2;
 float u=clamp(phi/(3.*PI),0.,1.)*float(steps);
 vec3 bins=radialBins(tc);
 return mix(radialValue(bins,int(u)),radialValue(bins,min(steps,int(u)+1)),fract(u));
}
#else
float rayEscape(float tc){
 return textureLod(paths,vec2(tc,(angleRows+.5)/(angleRows+1.)),0.).x+
        textureLod(paths,vec2(tc,(angleRows-.5)/(angleRows+1.)),0.).x;
}
float inverseRadius(float tc,float phi){
 return textureLod(paths,vec2(tc,(.5+phi*(angleRows-1.)/(4.*PI))/(angleRows+1.)),0.).x;
}
#endif
// Differential winding of concentric, noisy rings. The innermost stable
// circular orbit is at 3 R_s in this model. Disk color is a false-color
// exposure of the hot gas. Cooling, beaming and gravitational redshift
// change the spectrum across the image.
vec4 annulus(float inv,vec3 n,float L,float E,float exposure){
 if(inv<=.00001||inv>.336)return vec4(0.);
 float r=1./inv;
 #if REGION == 4
 const float edge=41.;
 #else
 const float edge=80.;
 #endif
 if(r>edge)return vec4(0.);
 float fall=(1.-smoothstep(edge*.43,edge,r))*smoothstep(2.995,3.37,r);
 float angle=atan(n.z,n.x);
 float cycle=diskCycle;
 // Split local phases into neighboring layers to limit shear at late times.
 float omega=pow(inv*3.,1.5);
 float track=cycle*.091;
 float age=fract(track),other=fract(track+.5);
 float radial=log(r);
 float k=radial*6.37+sin(angle*3.+radial*8.)*.082;
 vec2 a=vec2(angle+age*10.99*omega+radial*.79,k);
 vec2 z=vec2(angle+other*10.99*omega+radial*.79,k);
 vec2 seed=vec2(cos(angle),sin(angle));
 float vortex=fbm(seed*2.7+radial*3.4+sin(cycle*.21));
 a.y+=.31*vortex;z.y+=.31*vortex;
 vec2 ta=vec2(sin(a.x),cos(a.x)),tz=vec2(sin(z.x),cos(z.x));
 float weight=smoothstep(0.,1.,abs(2.*age-1.));
 float shape=mix(fbm(ta*4.+vec2(1.,a.y*2.8)),fbm(tz*4.+vec2(1.,z.y*2.8)),weight);
 float ripple=fbm(44.*seed+vec2(radial*33.,68.*k+shape*2.6+1.6*vortex));
 float threads=fbm(mix(ta,tz,weight)*18.+vec2(1.,k*18.+6.*shape+1.8*vortex));
 float thin=sin(k*16.+3.6*threads+vortex*5.)*.5+.5;
 float gasVolume=sat(.18+.90*shape+.37*(threads-.48)+.22*(ripple-.51)+.06*thin);
 #if REGION == 2
 // At the start of the plunge the innermost gas can turn over many
 // times between displayed frames. Resolve the persistent rings there.
 float blur=max(quiet,smoothstep(3.,12.,omega*diskRate));
 float bands=fbm(vec2(k*10.,2.*cos(angle)+radial*.27));
 gasVolume=mix(gasVolume,.39+.49*bands,blur);
 ripple=mix(ripple,bands,blur);
 #elif REGION == 4
 // At orbital time-lapse speeds, fine threads travel through several
 // resolution elements per frame. Average those first, preserving the
 // slower differential motion in the broad rings. Rates here are rad/s
 // at the displayed radius, not elapsed time or the frame count.
 float rate=omega*diskRate;
 float fine=max(quiet,smoothstep(.22,1.56,rate));
 if(fine>0.){
  float bands=fbm(vec2(k*10.,2.*cos(angle)+radial*.27));
  float broad=max(quiet,smoothstep(1.05,4.85,rate));
  gasVolume=mix(gasVolume,mix(.16+.93*shape,.39+.49*bands,broad),fine);
  ripple=mix(ripple,bands,fine);
  threads=mix(threads,bands,fine);
 }
 #endif
 float m=smoothstep(.04,1.,gasVolume);
 // Frequency at the observer divided by that measured by a circular
 // emitter. E and L use the photon frequency at the eye as their unit.
 float g=sqrt(max(.0,1.-1.5*inv))/max(.000001,E+L*sqrt(.5*inv*inv*inv));
 float source=pow(inv*4.,3.)*max(0.,1.-sqrt(inv*3.))/.134;
 float bolometric=source*pow(g,3.)*fall;
 float intensity=pow(max(0.,bolometric),.49)*(.27+1.16*m*m+.18*ripple);
 float temp=pow(max(0.,source),.25)*g/(1.+.62*exposure);
 #if REGION == 4
 // Track overdense arcs on distinct circular paths so the projected
 // orbital motion is legible even as the lens follows the hole.
 float arm=angle+.628*cycle+1.2*log(r/4.09);
 float filament=angle+.289*cycle-1.6+2.55*log(r/6.86);
 // At very high rates retain the azimuthal mean of each arc.
 float spot=exp(-sq((r-4.09)/.51))*mix(exp(-7.2*(1.-cos(arm))),.1515,max(quiet,smoothstep(6.,19.,.628*diskRate)));
 spot+=1.36*exp(-sq((r-6.86)/.84))*mix(exp(-11.*(1.-cos(filament))),.1217,max(quiet,smoothstep(6.,19.,.289*diskRate)));
 intensity*=.93+spot*(.99+.65*threads);
 temp*=1.+.139*spot;
 vec3 cold=vec3(.24,.091,.282),warm=vec3(.91,.53,.49),hot=vec3(.98,1.49,1.87);
 float emit=1.29;
 #else
 vec3 cold=vec3(.56,.078,.018),warm=vec3(1.49,.62,.18),hot=vec3(1.98,1.78,1.24);
 float emit=1.16;
 #endif
 vec3 col=mix(cold,warm,smoothstep(.09,.64,temp));
 col=mix(col,hot,smoothstep(.57,1.29,temp));
 col=mix(col,hot+vec3(.06,.32,.72),smoothstep(1.15,1.8,temp));
 col*=intensity*emit;
 float opacity=fall*sat(.28+1.3*m)*(1.-smoothstep(edge*.16,edge*.67,r)*.61);
 return vec4(col,opacity);
}
vec3 jet(vec3 relative,vec3 O,vec3 side,float rEye){
 // Closest approach of this viewing ray to the two polar outflows.
 float c=dot(relative,spin),s=max(.002,1.-c*c);
 float t=rEye*(dot(O,spin)*c-dot(O,relative))/s;
 if(t<=0.)return vec3(0.);
 vec3 loc=O*rEye+t*relative;
 float h=dot(spin,loc),z=abs(h);
 vec3 perp=loc-spin*h;
 float x=dot(perp,side);
 float R=length(perp);
 float phase=z*.69-jetTime*.61;
 float w=.49+pow(z,.76)*.106;
 float r=R/w;
 float rise=smoothstep(2.9,5.1,z);
 float wave=sin(phase)*.12+cos(.32*phase+x*.48)*.14;
 #if REGION == 4
 // jetTime uses c/Rs while diskRate uses c/(sqrt(54) Rs).
 float rate=diskRate*7.348469*.61;
 float broad=max(quiet,smoothstep(8.,34.,rate));
 wave*=1.-broad;
 #endif
 float spine=exp(-6.*r*r);
 float rim=exp(-sq((r-.7-wave)*5.));
 float thread=fbm(vec2(x/w*4.4,phase*.41+wave*1.6));
 #if REGION == 4
 thread=mix(thread,.50,max(quiet,smoothstep(1.6,10.,rate)));
 #endif
 float knots=smoothstep(.09,.99,.43*thread+.51*(.5+.5*sin(phase*.85+x*1.5+thread*4.)));
 #if REGION == 4
 knots=mix(knots,.41,broad);
 #endif
 float sheet=exp(-r*r*1.34);
 float power=rise*(.42+.58*thread)*(h<0.?.28:1.)*pow(1.+z*.034,-1.15);
 vec3 col=vec3(.45,.94,1.74)*spine*2.66+vec3(.10,.31,.89)*rim*.91;
 col+=vec3(.28,.65,1.38)*sheet*(.61+knots*2.);
 col+=vec3(.14,.28,.61)*exp(-r*r*.143)*(.27+thread);
 return col*power;
}
// Free-fall lookup is indexed by the observer's true polar angle and
// has extra samples at the shadow edge (inverse of fallAngle in TS).
vec2 fallCone(float a){
 float x=a/shadowAngle;
 float tc=x<1.?.25*(1.-sqrt(max(0.,1.-x))):
  .25+.75*sqrt(max(0.,log(max(1.,x))/log(PI/shadowAngle)));
 vec4 packedAngles=textureLod(fallCurves,vec2(tc,.5),0.);
 return packedAngles.xz+packedAngles.yw;
}
float fallInverse(vec2 cone,float phi,float impact){
 float sweep=min(cone.x+phi,cone.y-phi);
 if(sweep<0.||sweep>2.5)return -1.;
 float scaled=sweep*sqrt(1.+impact*impact)/max(1.e-10,impact);
 if(scaled>2.5)return -1.;
 vec2 s=vec2(textureSize(paths,0));
 vec2 coord=vec2(impact/(impact+3.),scaled/2.5);
 return textureLod(paths,(.5+(s-1.)*coord)/s,0.).x;
}
#if REGION == 5
// GARGANTUA
#else
vec3 blackHole(vec3 ray){
 vec3 o=-starOne.xyz;
 float uo=starOne.w;
 float aim=dot(ray,-o);
 vec3 tangent=ray+o*aim;
 float theta=length(tangent);
 vec3 perpendicular=tangent/max(.000000001,theta);
 bool falling=shadowAngle>0.;
 float angle=atan(theta,aim);
 float energy=falling?1.-sqrt(uo)*aim:sqrt(max(.001,1.-uo));
 float angularMomentum=theta/uo;
 float impact=angularMomentum/max(1.e-7,energy);
 float b=falling?angle*critical/shadowAngle:impact;
 bool front=aim>0.;
 float tc=b/(4.+b);
 vec2 cone=falling?fallCone(angle):vec2(0.);
 float escaped=falling?cone.y:rayEscape(tc);
 bool capture=falling?angle<shadowAngle:front&&b<critical;
 float exitAngle=escaped<0.?0.:escaped;
 vec3 backgroundRay=o*cos(exitAngle)+perpendicular*sin(exitAngle);
 if(!falling){
  if(!front||b>650.)backgroundRay=ray;
  else if(b>250.)backgroundRay=normalize(mix(backgroundRay,ray,smoothstep(250.,650.,b)));
 }
 vec3 outLight=sky(backgroundRay);
 #if REGION == 2
 if(starTwo.w>0.){
   if(dot(backgroundRay,starTwo.xyz)>0.&&length(cross(backgroundRay,starTwo.xyz))<starTwo.w)outLight=vec3(0.);
   outLight+=star(backgroundRay,starTwo,vec3(.416,.735,1.37),.88);
 }
 #else
 vec2 galaxy=vec2(dot(backgroundRay,ortho(spin)),dot(backgroundRay,spin));
 float stream=fbm(galaxy*6.+1.9*fbm(galaxy*3.5));
 outLight+=vec3(.057,.092,.183)*stream*stream;
 #endif
 if(falling){
  // Rain-frame aberration and a false-color exposure of frequency
  // shifts. Behind the observer, the exterior sky remains visible.
  float g=1./max(.0001,energy);
  vec3 red=vec3(1.34,.62,.34),blue=vec3(.56,.92,1.38);
  vec3 tint=mix(red,vec3(1.),smoothstep(.17,1.,g));
  outLight*=mix(tint,blue,smoothstep(1.,2.8,g))*clamp(pow(g,1.22),.125,8.);
 }
 if(capture)outLight=vec3(.0005,.001,.002);
 if(!falling&&(!front||b>200.))return outLight;
 float y=dot(o,spin);
 float z=dot(perpendicular,spin);
 float start=mod(atan(-y,z+1.e-10)+PI,PI);
 float angularSign=dot(spin,cross(o,perpendicular));
 float line=b*angularSign;
 // Each subsequent intersection is half a turn around the hole. Composite
 // from back to front so a near arm correctly obscures the returning image.
 float depth=0.;
 float width=max(.00001,fwidth(b));
 float gain=falling?1./(1.+3.35*sqrt(uo)+2.4*uo*sqrt(uo)):1.;
 for(int i=2;i>=0;i--){
  float phi=start+float(i)*PI;
  float u=falling?fallInverse(cone,phi,impact):inverseRadius(tc,phi);
  if(u>.0001&&u<.336){
   vec3 surface=o*cos(phi)+perpendicular*sin(phi);
   vec4 layer=annulus(u,surface,angularMomentum*angularSign,energy,falling?uo:0.);
   if(falling){
    layer.rgb*=gain;
    float peak=max(layer.r,max(layer.g,layer.b));
    layer.rgb/=1.+.51*max(0.,peak-.89);
    // Let the unresolved photon ring absorb the higher-order images
    // if they have become narrower than a pixel.
    if(i>0||uo>.334)layer.a*=smoothstep(.0,1.32*width,b-critical);
   }
   outLight=mix(outLight,layer.rgb,layer.a);
   depth=max(layer.a,depth);
  }
 }
 float horizonSize=max(falling?.002:.014,width);
 float limb=abs(b-critical);
 float ring=exp(-limb/max(falling?.011:.024,horizonSize*.82));
 float caustic=exp(-limb*6.);
 float beam=sat(.52-line*.133);
 vec3 side=normalize(cross(spin,o)+vec3(.0000001));
 float rScreen=dot(ray,spin)*(aim/uo)+dot(o,spin)/uo;
 float gap=abs(rScreen);
 float halo=exp(-gap*1.35-b*.077)*smoothstep(1.77,3.9,b);
 if(falling)halo*=1.-smoothstep(.13,.41,uo);
 #if REGION == 4
 vec3 color=vec3(.96,.75,.49);
 vec3 polar=jet(ray,o,side,1./uo);
 float visibleJet=falling?1.-smoothstep(.15,.43,uo):1.;
 outLight+=polar*(1.-.77*depth)*smoothstep(2.2,3.55,b)*visibleJet;
 outLight+=vec3(.39,.55,1.)*exp(-abs(dot(perpendicular,side))*4.-b*.054)*smoothstep(2.8,5.8,b)*.21*visibleJet;
 #else
 vec3 color=vec3(1.,.51,.19);
 #endif
 float glow=(.37+beam*.85);
 if(falling){
  // Near the center an increasing fraction of the incoming flux lies
  // in one thin, highly blueshifted ring. Approximate the optical PSF
  // of these unresolved images without flashing at the horizon.
  float inner=smoothstep(.15,2.1,uo);
  vec3 fringe=mix(vec3(.39,.75,1.53),vec3(.69,1.23,1.94),beam);
  color=mix(color,fringe,inner);
  float skirt=exp(-limb*15.)+.22*exp(-limb*4.85);
  float flare=inner*(.34+.5*smoothstep(1.9,22.,uo));
  outLight+=fringe*glow*flare*(ring+.42*skirt);
 }
 outLight+=color*glow*(.54*ring+.088*caustic+.36*halo);
 outLight+=color*.15*exp(-b*.127)*glow*smoothstep(1.76,3.15,b)*(falling?1.-smoothstep(.25,1.1,uo):1.);
 return outLight;
}
#endif
`,I=`// The outer critical curve follows the distant-observer Kerr shadow.
// Remap impact near that curve to reuse the spherical light-path tables.
// The mapping approximates light deflection near that curve.
uniform sampler2D kerrTable;
uniform float shadowShift;
uniform sampler2D outerRays;
float lensImpact(float impact,float cosAzimuth,float sine){
 vec2 uv=vec2(.5+.5*clamp(cosAzimuth,-1.,1.),sine);
 vec2 s=vec2(textureSize(kerrTable,0));
 float boundary=textureLod(kerrTable,(.5+(s-1.)*uv)/s,0.).x;
 float influence=smoothstep(0.,boundary,impact)*(1.-smoothstep(boundary,boundary+8.,impact));
 return impact+(critical-boundary)*influence;
}

// From Miller or Mann, the disk reaches behind the camera. Trace outward
// rays too. Integrate b du / sqrt(1-b²u²(1-u)) on [0, uo]. In t=1−u/uo,
// the radicand starts at c²+k t. Using w=sqrt(c²+k t) keeps the integrand
// smooth at the tangent ray c=0. Five-point Gauss–Legendre on [0,1].
float outwardAngle(float aim,float uo){
 float c=max(.0,-aim);
 float p2=(1.-c*c)/(1.-uo);
 float k=p2*(2.-3.*uo);
 float top=sqrt(c*c+k),sum=0.;
 const float x[5]=float[5](.04691008,.230765345,.5,.769234655,.95308992);
 const float weight[5]=float[5](.11846344,.239314335,.284444445,.239314335,.11846344);
 for(int i=0;i<5;i++){
  float w=mix(c,top,x[i]);
  float t=x[i]*(w+c)/(top+c);
  sum+=weight[i]*w*inversesqrt(w*w+p2*t*t*(3.*uo-1.-uo*t));
 }
 // Continue at the tangent's slope for the few pixels where the
 // finite-distance inbound lookup undersamples the radial turn.
 return 2.*sqrt(p2)*sum/(top+c)+max(0.,aim)*2.*sqrt(1.-uo)/(2.-3.*uo);
}
float outwardRadius(float sweep,float impact){
 if(sweep<0.||sweep>2.5)return -1.;
 float scaled=sweep*sqrt(1.+impact*impact)/max(1.e-10,impact);
 if(scaled>2.5)return -1.;
 vec2 s=vec2(textureSize(outerRays,0));
 vec2 coord=vec2(impact/(impact+3.),scaled/2.5);
 return textureLod(outerRays,(.5+(s-1.)*coord)/s,0.).x;
}

// Restrained filmic exposure. Cooler and receding material is ember red,
// the hot inner flow ranges from honey to a blue-tinted ivory.
vec3 amber(float heat){
 vec3 c=mix(vec3(.54,.129,.036),vec3(1.,.55,.18),smoothstep(.10,.74,heat));
 c=mix(c,vec3(1.09,.935,.683),smoothstep(.64,1.18,heat));
 return mix(c,vec3(.99,1.,1.05),smoothstep(1.18,1.9,heat));
}
// Integrate fine strands over their pixel footprint. Rays close to a
// caustic cover much more plasma than a pixel in the foreground arm.
float strand(vec2 p,float footprint){
 return textureLod(gas,(p+.5)/256.,clamp(log2(max(.01,footprint)),0.,6.)).r;
}
float billow(vec2 p,float footprint){
 mat2 rotator=mat2(1.63,-1.31,1.31,1.63);
 float n=.54*strand(p,footprint);p=rotator*p;
 n+=.27*strand(p,footprint*2.08);p=rotator*p;
 n+=.13*strand(p,footprint*4.34);
 return n+.06*strand(rotator*p,footprint*9.);
}
vec4 gilt(float u,vec3 n,float L,float E,float plunge,float scale,float phi){
 float r=1./u;
 float edge=smoothstep(3.,3.18,r)*(1.-smoothstep(13.,26.,r));
 float lr=log(r/3.);
 float az=atan(n.z,n.x);
 // Prograde circular pattern speed dφ/dt = c³/GM / ((r/M)^1.5+a*).
 // The radiating annulus ends at the spherical table's 3 Rₛ cutoff.
 float speed=14.69693846/(pow(2.*r,1.5)+1.);
 float blur=max(quiet,smoothstep(2.,11.,diskRate*speed));
 // Smoothly exchange patches with a half-period overlap to prevent
 // unbounded shear after a time-lapse or a long coast.
 // Approximate retardation across the disk with its line-of-sight
 // depth. Higher images also travel around the photon sphere.
 float lag=(r*cos(phi)-critical*max(0.,phi-PI))/sqrt(54.);
 float cycle=diskCycle+lag;
 float h=cycle*.098,life=fract(h),alt=fract(h+.5);
 float w=smoothstep(0.,1.,abs(life*2.-1.));
 vec2 a=vec2(cos(az+life*10.20408*speed),sin(az+life*10.20408*speed));
 vec2 b=vec2(cos(az+alt*10.20408*speed),sin(az+alt*10.20408*speed));
 vec2 p=mix(a,b,w);
 float whirl=sin(az*2.+lr*6.2+cycle*.35)*.24;
 float broad=billow(n.xz*5.6+vec2(lr*4.,lr*7.+whirl),scale*5.);
 float k=lr*10.9+whirl+.39*broad;
 float low=mix(billow(a*6.2+vec2(k*1.35,k*.72),scale*11.),
               billow(b*6.2+vec2(k*1.35,k*.72),scale*11.),w);
 float mid=billow(p*11.6+vec2(k*1.73,k*4.31+low*1.69),scale*37.);
 float fine=billow(p*26.+vec2(k*5.7,k*15.+mid*2.7),scale*120.);
 float ring=strand(vec2(lr*103.,n.z*1.61+mid*1.4),scale*87.);
 // Clumps on two nearby streamlines break up the very small range of
 // azimuth sampled by the Einstein arcs at a grazing inclination.
 float orbit=az+cycle*.331;
 vec2 drift=vec2(cos(orbit),sin(orbit));
 float cloud=billow(drift*72.+vec2(k*1.11,k*2.54+mid*1.4),scale*21.);
 float veil=billow(n.xz*113.+vec2(k*1.63+cycle*.49,k*6.32+cloud*3.),scale*51.);
 float clumps=mix((.71*cloud+.29*veil)-.5,.0,blur);
 float grain=.45*low+.29*mid+.16*fine+.10*ring;
 float structure=.55+.89*grain+.19*ring;
 float arms=pow(.5+.5*cos(k*4.9+3.9*mid+1.49*low),4.);
 float striae=pow(.5+.5*cos(k*13.8+4.4*fine+2.3*mid),3.);
 arms=mix(arms,.2734,smoothstep(.019,.065,scale));
 striae=mix(striae,.3125,smoothstep(.005,.024,scale));
 float density=sat((grain-.31)*2.17+.28*arms+.19*striae+.41*clumps);
 float sector=az+cycle*.414+1.52*lr;
 float knot=smoothstep(.83,1.,cos(sector))*exp(-sq((r-5.3)*.84));
 float filament=smoothstep(.64,1.,sin(az+cycle*.253-2.6*lr))*exp(-sq((r-7.5)*.49));
 density*=1.+.95*knot+.56*filament;
 density=mix(density,.46+.37*ring,blur);
 // Frequency shift and cooling are evaluated on the reference geodesic.
 float g=sqrt(max(.0,1.-1.5*u))/max(.000001,E+L*sqrt(.5*u*u*u));
 float source=pow(3.*u,3.)*max(0.,1.-sqrt(3.*u))/.05665;
 float heat=pow(source,.25)*g/(1.+.62*plunge);
 float flux=pow(source,.44)*pow(g,1.19)*(.35+1.42*density*density+.31*broad);
 float color=.61+.376*density+.35*broad+.49*clumps;
 vec3 light=amber(heat*color)*min(4.8,flux*structure*exp2(clumps*1.61));
 vec3 vapor=vec3(.195,.109,.068)*(.35+.85*broad)*sqrt(max(0.,source*g));
 light+=vapor;
 float alpha=edge*sat(.52+.92*density)*(1.-.53*smoothstep(8.,23.,r));
 return vec4(light,alpha);
}
// CAUSTICS
vec3 blackHole(vec3 ray){
 vec3 o=-starOne.xyz;
 float uo=starOne.w;
 float aim=dot(ray,-o);
 vec3 tangent=ray+o*aim;
 float theta=length(tangent);
 vec3 perp=tangent/max(1.e-9,theta);
 bool falling=shadowAngle>0.;
 float angle=atan(theta,aim);
 float energy=falling?1.-sqrt(uo)*aim:sqrt(max(.001,1.-uo));
 float angularMomentum=theta/uo;
 float impact=angularMomentum/max(1.e-7,energy);
 float y=dot(o,spin);
 vec3 side=cross(spin,o);
 float sine=length(side);
 float signL=dot(side,perp);
 float b=angle*critical/max(.000001,shadowAngle);
 if(!falling){
  // Translate only the central optical field. Far from the shadow the
  // original geodesic direction remains unchanged.
  vec3 local=perp*impact-side*(shadowShift*(1.-smoothstep(4.,15.,impact))*smoothstep(.26,.75,aim));
  float radius=length(local);
  perp=local/max(1.e-9,radius);
  b=lensImpact(radius,dot(side,perp)/max(.000001,sine),sine);
 }
 float z=dot(perp,spin);
 float width=max(.00001,fwidth(b));
 float tc=b/(4.+b);
 vec2 cone=falling?fallCone(angle):vec2(0.);
 float escaped=falling?cone.y:rayEscape(tc);
 bool capture=falling?angle<shadowAngle:aim>0.&&b<critical;
 float exitAngle=max(0.,escaped);
 float inlet=falling?1.:smoothstep(.065,.19,aim);
 if(inlet<1.)exitAngle=mix(outwardAngle(aim,uo),exitAngle,inlet);
 vec3 back=o*cos(exitAngle)+perp*sin(exitAngle);
 vec3 light=sky(back);
 if(falling){
  float g=1./max(.0001,energy);
  vec3 tone=mix(vec3(1.2,.41,.13),vec3(1.),smoothstep(.1,1.,g));
  light*=mix(tone,vec3(.62,.85,1.6),smoothstep(1.,2.8,g))*clamp(pow(g,1.22),.125,8.);
 }
 if(capture)light=vec3(.0005,.0006,.001);
 float observer=falling?uo:0.;
 float gain=1./(1.+3.35*sqrt(observer)+2.4*observer*sqrt(observer));
 float start=mod(atan(-y,z+1.e-10)+PI,PI);
 float facing=sat(.53-.38*signL*smoothstep(.04,1.81,impact));
 float limb=abs(b-critical);
 float ring=.73*exp(-max(0.,limb-.27*width)/max(.014,width*.53))
           +.27*exp(-limb/max(.047,width*.85));
 float flash=exp(-limb*6.);
 // Higher-order paths form an unresolved narrow critical ring. The
 // nearest arm of the disk can occult both this ring and the far arm.
 vec3 gold=amber(.33+1.22*facing);
 float visible=falling?1.:smoothstep(.17,.61,aim);
 light+=gold*(1.16*ring+.19*flash)*(.68+.74*facing)*visible;
 float innerOrbit=falling?0.:smoothstep(.052,.185,uo);
 float exposure=falling?1.:(1.-.49*innerOrbit)*(1.-.22*smoothstep(.35,.91,abs(y)));
 for(int i=2;i>=0;i--){
  float phi=start+float(i)*PI;
  float u=falling?fallInverse(cone,phi,impact):inverseRadius(tc,phi);
  if(inlet<1.)u=mix(outwardRadius(exitAngle-phi,impact),u,inlet);
  vec3 surface=o*cos(phi)+perp*sin(phi);
  float footprint=fwidth(u)/max(.038,u)+length(fwidth(surface))*.21;
  if(u>1./26.&&u<1./3.){
   vec4 layer=gilt(u,surface,angularMomentum*signL,energy,observer,footprint,phi);
   if(i>0)layer.a*=smoothstep(.27*width,1.66*width,limb);
   if(falling){
    layer.rgb*=gain;
    float peak=max(layer.r,max(layer.g,layer.b));
    layer.rgb/=1.+.51*max(0.,peak-.89);
    if(i>0||uo>.334)layer.a*=smoothstep(.0,1.32*width,b-critical);
   }
   if(i==0)layer.a*=smoothstep(.0,.022,phi);
   layer.rgb*=exposure;
   // Preserve the texture of the hot approaching arm on Miller's sky.
   float high=max(layer.r,max(layer.g,layer.b));
   layer.rgb/=1.+.47*innerOrbit*max(0.,high-.58);
   light=mix(light,layer.rgb,layer.a);
  }
 }
 float edgeFade=(falling?1.-smoothstep(.12,.42,uo):1.)*smoothstep(.24,.91,sine)*visible;
 float ordinate=(dot(ray,spin)*aim+y)/uo;
 float gap=abs(ordinate);
 // Finite optical thickness keeps the near arm visible to observers
 // looking along the equatorial plane.
 float grazing=(1.-smoothstep(.0,.032,abs(y)))*edgeFade;
 float atmosphere=exp(-gap*1.56-b*.072)*edgeFade;
 float strandGas=billow(vec2(dot(ray,side)/uo,ordinate*23.),width);
 float belt=exp(-gap*(9.+5.*strandGas)-b*.073)*grazing*(.5+1.12*strandGas);
 float lobe=(.48+facing*.94);
 light+=gold*((.42*ring+.066*flash)*visible+.22*atmosphere+1.27*belt)*lobe;
 float haze=exp(-gap*.854-b*.077)*(.51+.84*strandGas);
 light+=vec3(.139,.086,.049)*haze*lobe*edgeFade;
 light+=vec3(.95,.62,.27)*.11*exp(-b*.127)*smoothstep(2.,3.1,b)*lobe*edgeFade;
 if(falling){
  float inner=smoothstep(.15,2.1,uo);
  vec3 fringe=mix(vec3(.44,.62,1.64),vec3(.85,1.23,1.86),facing);
  float skirt=exp(-limb*15.)+.22*exp(-limb*4.85);
  light+=fringe*inner*(.34+.5*smoothstep(1.9,22.,uo))*lobe*(ring+.42*skirt);
  light=fallLight(light,ray,o,side/max(.00001,sine),angle);
 }
 return light;
}
`,L=`// An artistic layer for Gargantua's last moments. The disk, lensing and
// photon capture were evaluated separately on the reference geodesic.
// Neither these luminous grains nor the caustic threads are actual stars.
uniform float plungeAge;
uniform float plungeRate;

// Repeating in azimuth, continuous across the branch cut. Only take
// derivatives in the continuous ray basis, before wrapping the angle.
float turns(vec2 p){
 return .5+atan(p.y,p.x+1.e-9)*invTau;
}

// Foreshortened ribbons peeling off the lensed limb. The thinnest part
// of the sheet brightens near tangency, then breaks into adjacent echoes.
vec3 lightSheet(vec2 plane,float delta,float pixel,float t,float depth){
 float s=turns(plane)+t*.0076;
 float motion=t*.214;
 vec2 p=plane*6.7+motion;
 float billows=billow(p,pixel*7.);
 float fire=billow(plane*41.+delta*4.+billows*2.-motion,pixel*36.);
 float vein=mix(.14,1.3,smoothstep(.35,.8,.67*billows+.33*fire));
 float flare=vein*(.088+.38*depth);
 float separation=(.041+.089*depth)*(.4+1.36*billows);
 float band=delta-separation;
 float heat=exp(-abs(delta)*15.)+.22*exp(-abs(delta)*3.);
 float sheets=exp(-abs(band)*34.);
 float wisps=0.;
 for(int i=0;i<3;i++){
  float f=float(i);
  float curve=delta-(.63+.57*f)*separation+(.013+.02*depth)*(fire-.5);
  float width=.0024+.0014*f;
  float aa=width+pixel*1.14;
  wisps+=exp(-abs(curve)/aa)*(width/aa+.15);
 }
 vec2 uv=vec2(256.*s,delta*8.+motion);
 float ray=strand(uv,pixel*51.);
 float needles=pow(max(0.,strand(uv*4.,pixel*192.)),3.);
 heat*=.41+ray+.62*needles;
 vec3 hot=mix(vec3(.32,.54,1.1),vec3(1.,.51,.19),smoothstep(.21,.72,billows));
 vec3 pulse=mix(vec3(.36,.75,1.),vec3(1.,.76,.41),fire);
 return flare*(hot*heat+pulse*(.44*wisps+.39*sheets));
}

// One grain per cylindrical cell. Integrate the unresolved head over
// an effective shutter interval to limit shimmer at 2x and 4x playback.
vec3 sparks(float a,float z,float pixel,float time,float stretch,float seed,float shutter){
 float count=128.*seed;
 float col=fract(a)*count;
 vec3 dice=n3(vec2(floor(col),17.*seed));
 float x=fract(col)-mix(.25,.75,dice.x);
 float rate=.53+.21*dice.z;
 float pulse=z*.82+time*rate/sqrt(seed)+dice.y;
 float grain=floor(pulse);
 vec3 noise=n3(vec2(floor(col),grain*3.+71.*seed));
 float y=fract(pulse)-.40;
 float lengthY=.018+(.044+.225*stretch)*(.37+.62*noise.x);
 float behind=y/lengthY;
 float trail=exp(-abs(behind)*mix(5.,1.58,smoothstep(-.21,.1,behind)));
 float size=.014+.018*stretch;
 float sigma=sqrt(size*size+sq(shutter*rate/sqrt(seed)));
 float head=exp(-sq(y/sigma))*size/sigma;
 float px=pixel*count;
 float dx=.024+.036*noise.y;
 float aa=sqrt(dx*dx+.62*px*px);
 float range=exp(-sq(x/aa))+.1*exp(-sq(x/(2.4*aa)));
 float energy=(1.61*head+trail)*range*sqrt(dx/aa);
 energy*=smoothstep(.31,.98,noise.z)*(1.-smoothstep(.16,.42,px));
 energy*=(1.-smoothstep(.38,.5,abs(fract(col)-.5)))*(1.-smoothstep(.41,.6,y));
 vec3 color=mix(vec3(.5,.75,1.),vec3(1.,.74,.44),smoothstep(.27,.59,dice.z));
 return energy*mix(color,vec3(1.,.94,.76),head*.68);
}

// Warped emitting surfaces at different radii form curtains of light.
// Each carries a system of thin bright folds inside a softer volume.
vec3 filaments(float turn,float z,float px,float clock,float parity,float shift,float twist){
 float along=z+shift+clock*(.36+.099*parity);
 vec2 p=vec2(turn*TAU,along);
 vec2 axis=vec2(cos(p.x),sin(p.x));
 float warp=billow(axis*2.7+p.y*.47,px*16.);
 float grain=billow(axis*7.+along*1.12+warp*1.2,px*45.);
 float swirl=(warp-.5)*.011+(grain-.5)*.0016;
 float bend=z*(.033+.046*twist)+twist*.032*sin(p.x*2.+1.8*z+shift);
 float arc=turn+parity*(bend+.016*sin(p.x*3.+z*1.34+clock*.118)+swirl);
 float dx=dFdx(arc),dy=dFdy(arc);
 dx-=round(dx);dy-=round(dy);
 float footprint=max(px,length(vec2(dx,dy)));
 vec2 f=vec2(arc*256.,along*.92);
 float cloud=billow(axis*6.+p.y+warp*1.25,px*37.);
 float strength=smoothstep(.41,.72,.56*cloud+.44*grain);
 float mid=strand(f,footprint*256.);
 float fine=strand(f*vec2(4.,2.),footprint*1024.);
 float glow=.34*warp+.43*mid+.23*fine;
 // Widen each ridge by its local screen footprint, including the
 // angular distortion. Remove whole turns before estimating the width.
 float ripple=warp*3.+grain;
 vec2 gradient=vec2(dx,dy)*(26.*TAU)+vec2(dFdx(ripple),dFdy(ripple));
 float stripe=sin(arc*(26.*TAU)+ripple);
 float width=.098+max(.66*(abs(gradient.x)+abs(gradient.y)),footprint*118.);
 width+=.033*(plungeRate-1.)+.04*quiet;
 float vein=.11*exp(-sq(stripe/width))/width;
 vein=mix(vein,.063,smoothstep(.42,.85,width));
 float web=.29*glow+.91*pow(mid,4.)+1.5*pow(fine,6.)+vein*(.57+1.16*mid);
 float opacity=(.108+strength*strength*1.86)*web;
 float polarity=.46+.22*parity+.29*sin(p.x*3.+.16*z+shift);
 vec3 c=mix(vec3(.18,.48,.74),vec3(1.,.57,.23),smoothstep(.17,.61,polarity));
 return (c+vec3(.44,.49,.58)*vein)*opacity;
}

vec3 fallLight(vec3 light,vec3 ray,vec3 outward,vec3 right,float angle){
 float t=plungeAge;
 if(t<10.)return light;
 float depth=smoothstep(21.,45.,t);
 float turn=smoothstep(.69,1.565,shadowAngle);
 float tear=smoothstep(37.,50.,t);
 float end=smoothstep(46.,51.2,t);
 float motion=1.-.75*quiet;
 float time=(t*.64+.027*sq(max(0.,t-30.)))*motion;
 vec3 up=cross(outward,right);
 vec3 d=vec3(dot(ray,right),dot(ray,up),-dot(ray,outward));
 float pixel=max(.00001,max(length(dFdx(ray)),length(dFdy(ray))));
 float separation=angle-shadowAngle;
 vec2 plane=d.xy/max(.0001,length(d.xy));
 float fov=pixel/max(.05,length(d.xy));
 vec3 sheet=lightSheet(plane,separation,fov,time,depth);
 light+=sheet*smoothstep(10.,28.,t);
 if(t<14.)return light;
 // The maximum of the emission follows the growing apparent shadow,
 // independently of the player's gaze, into the final observer view.
 d.xz=rot(-1.22*turn)*d.xz;
 d.yz=rot(-.19*turn)*d.yz;
 // A ray through coaxial cylinders intersects each at z=cos(a)/sin(a)
 // in units of its radius. Beyond the near layer, asinh(z) compresses
 // the depth. Translation carries streaks from the distant pole past
 // the observer and out behind. The camera is free to look around.
 float r=max(.0001,length(d.xy));
 float arc=turns(d.xy);
 float z=log((1.+abs(d.z))/r)*sign(d.z);
 float px=pixel*invTau/r;
 float stretch=.021+.32*depth+.62*tear;
 float shutter=plungeRate*motion*(.64+.054*max(0.,t-30.))/52.;
 float glow=smoothstep(14.,33.,t)*(.16+.27*depth+.27*tear);
 glow*=mix(smoothstep(-.05,.03,separation),1.,smoothstep(27.,35.,t));
 float fade=smoothstep(.004,.21,r);
 vec3 streaks=sparks(arc+.0011*z,d.z/r,px,time,stretch,1.,shutter);
 streaks+=sparks(arc+.17-.001*z,z+.13,px,time,stretch*.64,2.,shutter);
 streaks+=sparks(arc+.32+.004*z,z+.33,px,time,stretch*.44,4.,shutter);
 light*=1.-.93*end;
 light+=streaks*glow*(1.-quiet*.72)*fade;
 if(t<35.)return light;
 float twist=tear*(1.-.37*quiet);
 vec3 ribbons=filaments(arc,z,px,time,1.,.15,twist)+filaments(arc,z,px,time,-1.,3.1,twist);
 float back=smoothstep(.4,.99,-d.z);
 ribbons*=mix(vec3(1.),vec3(.39,.61,.8),back);
 light+=ribbons*(.87*tear+.41*end)*(.29+.71*fade);
 float halo=exp(-r*8.5)+.26*exp(-r*4.4);
 float pearl=exp(-r*55.);
 vec3 center=mix(vec3(.74,.49,.27),vec3(.15,.26,.61),back);
 light+=(center*halo+vec3(1.38,1.49,1.55)*pearl)*end;
 return light;
}

`,R=`// PSR B1257+12. The radio axis is slowed for readability. Its light cylinder
// lies at about 24.7 stellar radii for the 12 km reference star.
uniform vec3 pulseOffset;
vec3 pulsar(vec3 rd,vec3 bg,vec3 deflection){
 float inv=max(starOne.w,1.e-12);
 float aim=dot(rd,starOne.xyz);
 if(aim<=0.)return bg;
 float t=time*(1.-quiet);
 // pulseOffset = uLook - starOne.xyz, computed before float rounding.
 // Restore the Lorentz deflection at the unnormalized ray's scale.
 // Projecting along rd then removes any remaining longitudinal term.
 vec2 slope=vScreen*uSize;
 vec3 offset=(pulseOffset+deflection)+(uRight*slope.x+uUp*slope.y);
 vec3 impact=offset-rd*dot(rd,offset);
 // Lich can remain resolved even millions of km away when tracked by
 // the telescope. Use its apparent size in the shorter side of the
 // image, retaining the ordinary glow calibration in a wide view.
 float lens=clamp(2.*min(uSize.x,uSize.y),1.e-6,1.);
 // Cross-fade over a fixed fraction of the frame. The stellar core
 // becomes subpixel before its extended magnetosphere disappears.
 // A changing framebuffer resolution must not resize the glow.
 float scope=1.-smoothstep(.05,.5,lens);
 float small=1.-smoothstep(mix(.000001,.00010,scope),mix(.00009,.00125,scope),inv/lens);
 vec3 blue=vec3(.31,.75,1.35);
 // The surface occludes background stars, never its own lens flare.
 float flare=0.;
 if(small>.001){
   // Unresolved bloom is an optical effect. Keep its radius and
   // diffraction streaks bounded in image space as the lens narrows.
   vec3 halo=impact/lens;
   float th=length(halo)*sqrt(2./(1.+aim));
   float glow=exp(-th*9.)*.33+exp(-th*69.)*2.7+exp(-th*255.)*3.;
   vec2 p=vec2(dot(halo,uRight),dot(halo,uUp));
   glow+=exp(-abs(p.y)*520.-abs(p.x)*6.)*.56;
   glow+=exp(-abs(p.y+p.x*.19)*230.-abs(p.x)*12.)*.3;
   vec2 dir=normalize(vec2(dot(spin,uRight),dot(spin,uUp))+.00001);
   glow+=.88*exp(-abs(dir.y*p.x-dir.x*p.y)*156.-th*12.);
   flare=glow*small;
   if(small>=.999)return bg+blue*flare;
 }
 vec3 screen=impact/inv;
 float r=length(screen);
 if(r>148.)return bg+blue*flare;
 vec3 side=ortho(spin);
 vec3 other=cross(side,spin);
 float phase=t*.64+.89;
 vec3 magnetic=normalize(spin+.54*(side*cos(phase)+other*sin(phase)));
 float alpha=dot(magnetic,rd),edge=1.-alpha*alpha;
 float reach=dot(magnetic,screen)/max(.001,edge);
 float base=dot(rd,magnetic)*reach;
 vec3 closest=screen+rd*base;
 float h=abs(reach);
 vec3 sideVec=cross(magnetic,rd);
 float d=dot(screen,sideVec)/max(.001,length(sideVec));
 float hollow=abs(d);
 float range=length(screen-rd*dot(rd,screen));
 vec3 power=blue*2.4*exp(-r*1.04)+blue*.45/(1.+r*.55);
 // A curved flow inside the magnetosphere, fading into the rotating wind.
 float b=dot(screen,spin);
 float l=dot(screen,normalize(cross(spin,rd)+vec3(.0001)));
 float ribbon=b+.6*sin(l*.31+t*.49);
 float eq=exp(-abs(ribbon)*1.61/(1.+r*.024)-r*.08);
 float w=exp(-r*.049);
 vec2 p=vec2(l,b);float angle=atan(b,l);
 float curved=cos(angle*2.12+r*.72-t*.53);
 float wind=fbm(vec2(angle*8.,r*.34+curved-t*.30));
 power+=vec3(.16,.36,.95)*eq*(.23+1.9*wind*wind);
 power+=vec3(.32,.23,.70)*pow(wind,3.)*w;
 float ring=length(vec2(l,b/(abs(dot(rd,spin))+.095)));
 float sweep=.5+.5*sin(ring*1.3+angle*2.-t);
 power+=vec3(.15,.43,.72)*exp(-abs(ring-24.7)*.64)*(.09+.37*sweep)*wind;
 // Projected dipole loops. Integrate their emission through the physical
 // depth of the magnetosphere rather than drawing a flat pole marker.
 if(r<27.){
  float R=sqrt(max(0.,27.*27.-r*r));
  float jitter=hash(floor(gl_FragCoord.xy));
  float value=0.,hot=0.;
  for(int j=0;j<20;j++){
   float z=(float(j)+.14+jitter*.72)/20.-.5;
   vec3 q=screen+rd*(2.*R*z*(.26+1.48*abs(z)));
   float len=length(q);
   if(len<1.2)continue;
   vec3 n=q/len;
   float lat=dot(n,magnetic);
   float path=len/max(.018,1.-lat*lat);
   float a=atan(dot(n,side),dot(n,other));
   float ripple=sin(14.*log(path)+sin(a*5.+len*.44+t*.36)*.32);
   float plasma=nz(vec2(a*6.6,path*.93+t*.11));
   float emission=pow(sat(.47+.53*ripple),4.)*(.25+.75*plasma);
   float strength=exp(-path*.088)*(1.-smoothstep(20.,27.,len));
   value+=emission*strength;
   hot+=emission*strength*lat*lat;
  }
  power+=vec3(.208,.112,.44)*value*.45+blue*hot*.72;
 }
 // The pulse train is time-averaged. Do not strobe at the physical 161 Hz.
 float radius=.17+.096*h;
 float conic=hollow/radius;
 float flow=h*.93-t*2.+.18*d;
 float filament=fbm(vec2(d*4./radius,flow*.44));
 float strand=exp(-sq(conic*3.1))+.72*exp(-sq((conic-.68)*5.));
 float core=exp(-sq(conic*1.18));
 float fan=exp(-sq(conic*.57));
 float brightness=(.74+.26*sq(sin(flow*.7)))*exp(-h*.033)*smoothstep(.8,2.1,h);
 vec3 jets=(vec3(.32,.97,1.72)*core*(1.12+strand)+vec3(.074,.36,1.08)*fan)*(.31+filament);
 jets+=vec3(.46,.79,1.)*strand*1.74+.09*blue*exp(-conic*.42);
 power+=jets*brightness;
 if(r<1.25){
   float mu=sqrt(max(0.,1.-sq(r/1.236)));
   vec3 n=screen/1.236-rd*mu;
   float soft=noise3(n*8.6+noise3(n*3.+t*.035));
   vec3 star=vec3(.77,.94,1.26)*(.63+.52*mu+soft*.33);
   float spot=pow(abs(dot(n,magnetic)),19.);
   power=star+blue*(.88*spot+.2*mu)+jets*.35*brightness;
   bg*=smoothstep(1.1,1.25,r);
 }
 power+=.86*blue*exp(-abs(r-1.238)*11.);
 power+=blue*exp(-abs(p.y)*13.-abs(p.x)*.15)*.64;
 return bg+blue*flare+power*(1.-small*small);
}
`,z=`varying vec3 vRay;
uniform sampler2D galaxyNoise;
uniform float deepGain;

float fieldHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
 q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
float fieldNoise(vec2 p){
 return textureLod(galaxyNoise,(p+.5)/256.,0.).r;
}

// Each faint patch is an unresolved galaxy, with a distribution of angular
// sizes, axis ratios and colors. The seeing disk conserves flux under zoom.
vec3 deepPopulation(vec2 uv,float pixel,float grid,float limit,float strength){
 vec2 p=uv*grid;
 vec2 cell=floor(p);
 vec4 random=textureLod(galaxyNoise,fract((cell+.5)/256.),0.);
 if(random.x<limit)return vec3(0.);
 vec2 q=fract(p)-(vec2(.5)+(random.yz-.5)*.51);
 float angle=6.2831853*random.w;
 float c=cos(angle),s=sin(angle);
 vec2 disk=vec2(q.x*c-q.y*s,q.x*s+q.y*c);
 float light=pow((random.x-limit)/(1.-limit),2.3);
 float size=mix(.013,.109,light)*(.72+.38*random.z);
 float axis=min(size,size*(.21+.70*random.y));
 float blur=clamp(pixel*grid*.63,.0004,.26);
 vec2 breadth=sqrt(vec2(size*size,axis*axis)+blur*blur);
 vec2 x=disk/breadth;
 float r=dot(x,x);
 float core=exp(-r*1.1),halo=.17*exp(-r*.36);
 float soft=core+halo;
 float visible=(size*axis)/(breadth.x*breadth.y);
 float activity=fieldHash(cell+19.16);
 vec3 old=vec3(1.,.765,.585),young=vec3(.57,.74,1.);
 vec3 color=mix(old,young,activity)*(.80+.20*random.z);
 return color*soft*visible*strength*(.23+.77*light);
}

vec3 hemisphere(vec3 d,float pixel,float signY){
 // Stereographic charts keep distant objects fixed to the sky at the
 // poles. The overlapping bands carry independent populations.
 float depth=1.+signY*d.y;
 vec2 uv=signY*d.xz/depth+vec2(.17*signY,-.313);
 float footprint=pixel/depth;
 float cloud=fieldNoise(uv*16.8);
 float group=fieldNoise(uv*4.1+vec2(12.,17.));
 float haze=pow(cloud,3.)*pow(group,2.);
 vec3 sky=vec3(.0051,.0074,.0141)+vec3(.013,.017,.031)*haze;
 sky+=deepPopulation(uv,footprint,19.,.988,.39);
 sky+=deepPopulation(uv,footprint,61.,.967,.53);
 sky+=deepPopulation(uv,footprint,153.,.937,.34);
 if(footprint*459.<.64)sky+=deepPopulation(uv,footprint,459.,.924,.24)*(1.-smoothstep(.20,.64,footprint*459.));
 return sky;
}
void main(){
 vec3 rd=normalize(vRay);
 vec3 dx=dFdx(rd),dy=dFdy(rd);
 float pixel=max(length(dx),length(dy));
 float blend=smoothstep(-.125,.125,rd.y);
 vec3 sky=vec3(0.);
 if(blend>0.)sky+=blend*hemisphere(rd,pixel,1.);
 if(blend<1.)sky+=(1.-blend)*hemisphere(rd,pixel,-1.);
 float gain=pow(clamp(deepGain,.04,24.),.53);
 sky*=gain;
 sky+=(fieldHash(gl_FragCoord.xy)-.5)/315.;
 gl_FragColor=vec4(clamp(sky,0.,.95),1.);
}
`,B=`varying vec3 vRay;
uniform sampler2D galaxyNoise;
uniform mat3 galaxyBasis;
uniform vec3 galaxyEye;
uniform vec3 galaxyDirection;
uniform vec3 galaxyTint;
uniform vec4 galaxyShape;
uniform vec4 galaxyOptics;
uniform float galaxySeed;
uniform float galaxyAngular;
uniform float galaxyInterior;

const vec3 OLD=vec3(1.,.738,.472);
const vec3 YOUNG=vec3(.374,.578,1.);
const vec3 ION=vec3(1.,.127,.329);
const vec3 EXTINCTION=vec3(.73,1.02,1.46);
const vec2 COMPANION=vec2(-.815,.538);
const vec2 TIDE=vec2(-.835,.551);
float squared(float x){return x*x;}
float gaussian(float x){return exp(-x*x);}
float softCap(float x){return .5*x*inversesqrt(1.+x*x);}

vec4 grain(vec2 p,float scale,float width){
 float mip=max(0.,log2(max(.001,width*scale)));
 return textureLod(galaxyNoise,(p*scale+.5)/256.,mip);
}
float nursery(vec2 p,float width,float clouds,float veils){
 float r=length(p);
 float shell=gaussian((r-width*(.78+.34*clouds))/(width*.24));
 float core=gaussian(r/(width*.32));
 return (.20+.98*veils)*(.31*shell+.17*core)*gaussian(r/(width*1.73));
}
float association(vec2 p,float width){
 vec2 local=p*162.;
 vec2 cell=floor(local);
 vec4 data=textureLod(galaxyNoise,(cell+.5)/256.,0.);
 if(data.a<.933)return 0.;
 vec2 q=fract(local)-(.5+.47*(data.gb-.5));
 float spread=.073+.057*data.r;
 float extent=length(vec2(spread,width*100.));
 return exp(-dot(q,q)/(extent*extent))*squared(spread/extent)*smoothstep(.933,.999,data.a);
}

// The vertical disk profile has a closed form column integral. Crossing
// a dust sheet thinner than one marching step still yields the right depth.
float column(float y,float dy,float height){
 float a=y/height,b=dy/height;
 if(abs(b)<.04)return .5*pow(1.+a*a,-1.5)/height;
 return (softCap(a+.5*b)-softCap(a-.5*b))/dy;
}
float diskWarp(vec2 p,float r){
 return .036*max(0.,r-.39)*sin(2.4*p.x+4.3*p.y+galaxyShape.w);
}

// The barred spiral, M31's eccentric ring, M33's broken arms and the
// interacting M51 pair all have different stellar distribution fields.
vec4 spiral(vec2 p,float r,float width,int profile){
 vec2 seed=vec2(galaxySeed*79.17,galaxySeed*53.89);
 vec4 large=grain(p+seed,9.23,width);
 vec4 mid=grain(p+seed*.61+(large.gb-.5)*.064,28.5,width);
 vec2 q=vec2(.765*p.x+.644*p.y,-.644*p.x+.765*p.y);
 vec4 small=grain(q+seed*.31+(mid.gb-.5)*.074,91.,width);
 vec4 fine=grain(q-seed*.43+(small.ba-.5)*.011,301.,width);
 float angle=atan(p.y,p.x);
 float phase=galaxyShape.y*(angle+galaxyShape.z*log(r+.124))+galaxyShape.w;
 phase+=1.29*(large.r-.5)+.57*sin(3.*angle+.7)+.46*sin(angle-4.*r);
 if(profile==2)phase+=.91*sin(2.*angle-4.9*r)+.69*sin(7.*r+2.*angle);
 float wave=.5+.5*cos(phase);
 float armDrift=phase-galaxyShape.y*angle;
 float companionWave=.5+.5*cos(phase*2.-.74)*cos(2.*angle+armDrift*.5+.71);
 float arms=pow(wave,3.8)*(.36+.83*large.g)+.24*pow(companionWave,4.7);
 if(profile==2){
  float spur=.5+.5*cos(2.*angle+armDrift*.674-2.8*r+.98*large.b);
  arms=arms*(.17+.95*smoothstep(.17,.79,large.g))+.37*pow(spur,5.1)*(.29+.92*large.b);
 }
 float lane=pow(.5+.5*cos(phase+.62+.28*mid.r),6.2);
 float outer=1.-smoothstep(.76+.15*large.a,1.10+.11*large.g,r);
 float inner=smoothstep(.096,.255,r);
 float broad=exp(-r*3.35);
 float old=broad*(.29+(.46+.40*mid.g)*arms*inner);
 float young=outer*inner*exp(-r*1.52)*(.045+.68*arms)*(.24+.87*mid.r);
 float dust=(.12+.92*lane)*inner*exp(-r*2.35);
 float starFormation=young*(.49+.87*small.g);

 if(profile==0){
  float barAngle=galaxyShape.w-.82;
  float c=cos(barAngle),s=sin(barAngle);
  vec2 bar=vec2(p.x*c-p.y*s,p.x*s+p.y*c);
  float barRadius=length(bar/vec2(.258,.055));
  float spindle=exp(-pow(barRadius,1.6));
  old+=spindle*(.29+.54*large.r);
  float feeder=gaussian((abs(bar.y)-.07*abs(bar.x))/.018)*smoothstep(.045,.19,abs(bar.x))*exp(-squared(bar.x/.29));
  dust+=.23*feeder;
 }else if(profile==1){
  float offsetRing=length(p-vec2(-.041,.033));
  float arc=.74+.24*sin(angle+4.38*r)+.19*cos(2.*angle-.61);
  float bulgedRing=.435+.016*cos(angle)+.013*cos(2.*angle+.42)+.045*(large.a-.5);
  float ring=gaussian((offsetRing-bulgedRing)/(.054+.029*large.b));
  float thread=offsetRing-bulgedRing-.050-.019*(mid.r-.5)-.013*sin(angle*8.);
  thread+=galaxyOptics.w*(.013*(small.g-.5)+.004*(fine.r-.5));
  float laneA=gaussian(thread/(.014+.021*mid.a));
  float laneB=gaussian((offsetRing-bulgedRing+.087-.028*(small.g-.5))/.018);
  float fringe=gaussian((thread-.035-.012*(small.b-.5))/.011)*(.43+.61*large.a);
  old*=1.09+.38*arc;
  old+=.075*ring*arc;
  young=young*.63+.240*ring*(.29+1.05*mid.b)*(.51+.42*wave)*arc;
  dust+=(.68*laneA+.53*laneB+.29*fringe)*(1.+galaxyOptics.w*.85*(small.r-.5));
  starFormation+=.16*ring*(.32+.82*arms)*arc;
 }else if(profile==2){
  old*=.60;
  young*=1.32;
  starFormation*=1.8;
  float giant=gaussian(length(p-vec2(.194,.326))/.046);
  float knot=gaussian(length(p-vec2(-.286,-.31))/.061);
  starFormation+=(.57*giant+.19*knot)*(.47+1.6*small.r);
 }else if(profile==5){
  old*=.86;
  young*=1.32;
  vec2 across=vec2(-TIDE.y,TIDE.x);
  float along=dot(p,TIDE),crossing=dot(p,across);
  float arc=.78*(along-.48)*(.98-along)+.037*(large.g-.5);
  float bridge=smoothstep(.43,.64,along)*(1.-smoothstep(.89,1.09,along));
  float ribbon=gaussian((crossing-arc)/(.050+.022*large.b));
  float filament=gaussian((crossing-arc+.040+.023*(mid.g-.5))/.023);
  old+=.22*bridge*ribbon*(.56+.73*small.b);
  young+=.22*bridge*ribbon*(.27+small.r);
  dust+=.40*bridge*filament;
  starFormation+=.22*bridge*ribbon;
 }
 // Dust is more intermittent than starlight. Split the clouds in the
 // shearing direction to expose dense lanes and thin branching filaments.
 float knot=mid.a*.41+small.r*.38+fine.g*.21;
 float web=1.-smoothstep(.053,.21,abs(small.a-.53+.39*(fine.r-.5)));
 float grainy=.31+.76*small.b+.39*fine.a;
 dust*=outer*grainy*(.36+1.19*smoothstep(.32,.68,knot)+.52*web);
 old*=outer*(.83+.24*mid.g+.13*small.b);
 young*=outer*(.54+.71*small.b+.53*smoothstep(.61,.86,.54*fine.g+.58*small.g));
 float filaments=squared(web)*squared(.43+.83*fine.b);
 float ion=starFormation*outer*smoothstep(.57,.84,.24*mid.b+.50*small.g+.33*fine.r);
 ion*=(.21+filaments*1.30)*(profile==1?.58:1.);
 // The optical footprint controls the grain scale. A close telescope
 // resolves finer extinction strands and bright associations within a cloud.
 float resolved=(1.-smoothstep(.00054,.00173,width))*galaxyOptics.w;
 if(resolved>0.){
  vec4 filament=grain(q+seed*.29+(fine.ga-.5)*.0031,747.,width);
  vec4 aggregate=grain(q-seed*.53+(filament.rg-.5)*.00128,2069.,width);
  float cells=1.-smoothstep(.027,.133,abs(.64*filament.b+.36*aggregate.r-.49));
  float powder=.58*filament.g+.42*aggregate.a;
  dust*=1.+resolved*(.63*(cells-.35)+1.08*(powder-.50));
  young*=1.+resolved*.86*(filament.r-.50);
  ion*=1.+resolved*(.47*cells+.71*(aggregate.g-.5));
 }
 float clusters=association(q-seed*.21,width)*young;
 young+=2.4*clusters;
 ion+=.32*clusters*small.r;
 if(profile==1){
  float blueCloud=gaussian(length((p-vec2(-.367,.284))/vec2(.036,.054)));
  float outerCloud=gaussian(length((p-vec2(.23,-.308))/vec2(.040,.027)));
  young+=(.27*blueCloud+.15*outerCloud)*(.18+1.08*small.b+.86*clusters);
  ion+=nursery(p-vec2(-.383,.293),.022,small.r,fine.r)*.65;
  ion+=nursery(p-vec2(.218,-.297),.016,small.g,fine.g)*.42;
  ion+=nursery(p-vec2(-.451,-.244),.018,small.g,fine.g)*.36;
 }else if(profile==2){
  ion+=nursery(p-vec2(.194,.326),.027,small.r,fine.r)*.94;
  ion+=nursery(p-vec2(-.286,-.31),.019,small.g,fine.g)*.62;
 }
 return vec4(old,young,ion,dust);
}

// Compact associations stay at fixed sites in the disk. Broaden their
// projected profiles with the pixel footprint while conserving each flux.
float stellarKernel(float impact,float radius,float pixel){
 float spread=length(vec2(radius,pixel*.62));
 return squared(radius/spread)*gaussian(impact/spread);
}
vec3 spiralSites(vec2 p,vec3 ray,float pixel,vec4 cloud,int profile){
 vec2 across=vec2(.649,-.761);
 vec2 q=vec2(dot(p,across),dot(p,vec2(.761,.649)));
 vec3 light=vec3(0.);
 float activity=smoothstep(.066,.36,cloud.y);
 if(activity<=0.)return light;
 for(int i=0;i<2;i++){
  float band=float(i);
  float scale=79.+58.*band;
  vec2 chart=(i==0?q:vec2(q.y,-q.x))*scale+vec2(71.3,91.7)*galaxySeed+band*59.7;
  vec2 cell=floor(chart);
  vec4 data=textureLod(galaxyNoise,(cell+.5)/256.,0.);
  float clusterFlux=smoothstep(.91-.13*activity,.99,data.a)*activity;
  if(clusterFlux<=0.)continue;
  vec2 local=fract(chart)-.5;
  vec2 d=local-.68*(data.rg-.5);
  float inside=1.-smoothstep(.395,.495,max(abs(local.x),abs(local.y)));
  vec2 disk=i==0?vec2(.649*d.x+.761*d.y,-.761*d.x+.649*d.y):
   vec2(.761*d.x-.649*d.y,.649*d.x+.761*d.y);
  float impact=length(cross(ray,vec3(disk.x,0.,disk.y)))/scale;
  float radius=mix(.00155,.00094,band)*(.78+.46*data.b);
  float core=stellarKernel(impact,radius,pixel);
  float group=stellarKernel(impact,radius*2.15,pixel);
  vec3 young=mix(vec3(.30,.58,1.),vec3(.59,.77,1.),data.g);
  light+=inside*clusterFlux*young*(.053+activity*.134)*(core*.72+group*.23);
  if(i==0){
   float shellRadius=radius*(1.9+.8*data.g);
   float shell=stellarKernel(abs(impact-shellRadius),radius*.49,pixel);
   float broken=smoothstep(.25,.78,.70*data.r+.60*d.x-.21*d.y);
   light+=inside*clusterFlux*shell*broken*vec3(1.,.29,.40)*(.028+.086*activity+.061*cloud.z);
  }
 }
 return light*(profile==1?.86:1.04);
}

// NGC 5195 has a compressed inner lens and a tidal fan, with backlit
// foreground dust following the end of the Whirlpool's north arm.
vec3 companion(vec3 ray,float width,vec3 transmission){
 vec3 center=vec3(COMPANION.x,.011,COMPANION.y);
 vec3 relative=galaxyEye-center;
 float distance=-dot(relative,ray);
 if(distance<=0.)return vec3(0.);
 vec3 closest=relative+distance*ray;
 if(dot(closest,closest)>.090)return vec3(0.);
 vec2 side=vec2(-TIDE.y,TIDE.x);
 vec2 axis=TIDE*.947+side*.321;
 vec2 equator=vec2(axis.y,-axis.x);
 vec2 p=vec2(dot(closest.xz,axis),dot(closest.xz,equator));
 vec2 q=vec2(p.x,p.y-.14*p.x);
 float vertical=closest.y;
 vec4 clouds=grain(p+galaxySeed*.37,55.,width);
 vec4 wisps=grain(q-galaxySeed*.66+(clouds.gb-.5)*.021,142.,width);
 float uneven=.014*(clouds.g-.5);
 float envelope=length(vec3((q.x+.004)/.183,(q.y+uneven)/.102,vertical/.074));
 float body=exp(-2.51*envelope)*(1.-smoothstep(1.05,1.55,envelope));
 float lens=gaussian(length(vec3((p.x-.006)/.071,(p.y+.006)/.037,vertical/.039)));
 float core=gaussian(length(vec3(p.x/.023,p.y/.017,vertical/.021)));
 float curved=q.y-.10*p.x-.72*p.x*p.x+.019*(clouds.a-.5);
 float fan=gaussian(length(vec3((p.x-.108)/.149,(curved-.039)/.056,vertical/.083)));
 fan*=smoothstep(-.02,.08,p.x)*(1.-smoothstep(.137,.219,p.x));
 float lane=gaussian((q.y+.024+.038*sin(12.*p.x)+.013*(clouds.r-.5))/.013)
  *gaussian(length(vec2((p.x+.031)/.115,vertical/.068)));
 float tail=gaussian(length(vec3((p.x+.092)/.111,(curved+.056)/.034,vertical/.058)));
 vec3 dust=exp(-EXTINCTION*lane*(.52+.71*wisps.b));
 vec3 amber=vec3(1.,.79,.58),warm=vec3(1.,.88,.70);
 vec3 glow=(amber*(.69*body+.088*fan*(.35+.83*clouds.b))+
  warm*(.46*lens+.39*core)+vec3(.55,.65,.90)*.048*tail)*dust;
 return glow*mix(vec3(1.),transmission,.37)*(1.-smoothstep(.247,.30,length(closest)));
}

vec4 irregular(vec2 p,float r,float width,bool smallCloud){
 vec2 seed=vec2(galaxySeed*79.17,galaxySeed*53.89);
 vec4 broad=grain(p+seed,8.2,width);
 vec4 mid=grain(p+seed*.4+(broad.ga-.5)*.105,38.2,width);
 vec4 fine=grain(p-seed*.21+(mid.gb-.5)*.041,131.7,width);
 vec4 wisps=grain(p+seed*.8+(fine.ra-.5)*.006,377.,width);
 vec2 q=p+vec2(.065,-.076)+(broad.ga-.5)*.23;
 vec2 band=vec2(.906*q.x+.424*q.y,-.424*q.x+.906*q.y);
 float asymmetric=gaussian(length(band/vec2(.66,.38)));
 float bulge=gaussian(length((band-vec2(-.21,.08))/vec2(.45,.14)));
 float tail=gaussian(length((band-vec2(.36,-.22))/vec2(.53,.19)));
 float bar=gaussian(length(band/vec2(.54,.107+.033*mid.a)));
 float outskirts=1.-smoothstep(.67,1.14,r);
 float clouds=outskirts*(asymmetric+tail*.54)*(.15+.65*broad.b+.44*mid.b)*(.41+.69*fine.r);
 float filaments=1.-smoothstep(.026,.189,abs(fine.g+.40*(wisps.a-.5)-.55));
 float pools=clouds*(.22+.78*smoothstep(.32,.70,fine.a));
 float tarantula=smallCloud?0.:gaussian(length(p-vec2(.325,-.193))/.095)*(.32+2.1*mid.r);
 float pink=clouds*smoothstep(.59,.84,.52*fine.b+.53*wisps.r)*(.24+.75*filaments);
 pink+=.27*tarantula*(.27+.66*squared(filaments)+.13*wisps.b);
 if(!smallCloud)pink+=1.30*nursery(p-vec2(.325,-.193),.056,fine.g,wisps.a);
 float old=(.19*asymmetric+.17*bulge+(smallCloud?.079:.18)*bar)*outskirts*(.55+.72*mid.r);
 float young=(.25*clouds+.079*pools+.21*tarantula)*(.40+.77*fine.g+.48*wisps.a);
 young+=.43*association(p-seed*.22,width)*clouds;
 float dust=(.09*clouds+.17*bar+.20*tarantula)*(.35+1.21*filaments)*(.43+.78*mid.r);
 return vec4(old,young,pink,dust);
}

vec4 dustGalaxy(vec2 p,float r,float width,bool sombrero){
 vec4 large=grain(p+galaxySeed*7.7,14.,width);
 vec4 mid=grain(p-galaxySeed*5.4+(large.ga-.5)*.046,72.3,width);
 vec4 fine=grain(p+galaxySeed*2.6+(mid.gb-.5)*.018,227.,width);
 float warp=large.r-.5;
 float ring=gaussian((r-.738+.013*warp)/.157);
 float outer=1.-smoothstep(.98,1.17,r);
 float split=1.-smoothstep(.035,.18,abs(.58*mid.g+.38*fine.r-.487));
 if(sombrero){
  float strip=gaussian((r-.718+.03*warp)/.077);
  float braid=gaussian((r-.847+.032*warp)/.034);
  return vec4(.087*ring+.15*exp(-4.4*r),.022*ring*(.4+fine.g),0.,
   outer*(.55*ring+.43*strip+.28*braid)*(.47+.57*mid.g+.34*split));
 }
 float ribbon=(.41+.79*large.g)*smoothstep(.039,.20,r)*exp(-r*2.2);
 float clouds=pow(.55*large.b+.32*mid.r+.26*fine.g,2.);
 return vec4(.039*ribbon,.018*ribbon*clouds,.026*ribbon*split*clouds,
  outer*(2.08*ribbon*(.48+.85*split+.42*mid.a)+.21*ring)*(.72+.68*fine.a));
}

// A projected stellar spheroid is analytic. It remains smooth at very
// large scales and is obscured by the resolved dust in the foreground disk.
float impact(vec3 ray,float flatten){
 vec3 stretch=vec3(1.,1./flatten,1.);
 return length(cross(galaxyEye*stretch,normalize(ray*stretch)));
}
vec3 spheroid(vec3 ray,int profile){
 float b=impact(ray,profile==8?.83:profile==6?.72:profile==7?.54:.49);
 float core=.067,head=.69,halo=.079;
 if(profile==1){core=.072;head=1.38;halo=.15;}
 else if(profile==2){core=.053;head=.35;halo=.036;}
 else if(profile==3||profile==4){core=.069;head=.065;halo=.015;}
 else if(profile==5){core=.079;head=.95;halo=.092;}
 else if(profile==6){core=.103;head=1.57;halo=.51;}
 else if(profile==7){core=.129;head=1.88;halo=.44;}
 else if(profile==8){core=.087;head=1.81;halo=.37;}
 float nucleus=head*pow(1.+squared(b/core),-1.42);
 float extended=halo*exp(-b*(profile==6?4.25:profile==7||profile==8?4.7:5.7));
 float envelope=1.-smoothstep(.86,1.25,b);
 vec3 color=mix(OLD,vec3(1.,.88,.71),.35+.32*exp(-b*12.));
 return color*(nucleus+extended)*envelope;
}

vec3 jet(vec3 ray,float width,bool m87){
 vec3 axis=normalize(m87?vec3(.30,.944,-.152):vec3(.12,.98,.15));
 vec3 normal=cross(axis,ray);
 float side2=max(.00004,dot(normal,normal));
 float altitude=dot(cross(galaxyEye,ray),normal)/side2;
 float r=length(cross(galaxyEye-axis*altitude,ray));
 float jetLength=m87?.117:.115;
 float width0=(m87?.0042:.0025)+max(0.,altitude)*.038;
 float spread=length(vec2(width0,width*.57));
 float cord=gaussian(r/spread)*width0/spread;
 float knots=.20
  +.75*gaussian((altitude-.032)/.0071)
  +.56*gaussian((altitude-.049)/.004)
  +.97*gaussian((altitude-.076)/.0079)
  +.28*gaussian((altitude-.098)/.0059);
 float end=1.-smoothstep(jetLength*.62,jetLength,altitude);
 float glow=gaussian(r/(spread*3.8))*.067;
 return (smoothstep(.009,.022,altitude)*end)*(cord*knots*(m87?1.34:.61)+glow)*vec3(.454,.668,1.);
}
vec3 globulars(vec3 ray,vec3 anchor,float closest,float width){
 vec3 glow=vec3(0.);
 if(abs(ray.y)<.085)return glow;
 for(int i=0;i<5;i++){
  float height=.178*(float(i)-2.);
  float t=(height-anchor.y)/ray.y;
  if(t+closest<=0.)continue;
  vec3 p=anchor+t*ray;
  vec2 q=p.xz*66.;
  vec2 cell=floor(q);
  vec2 chart=(cell+vec2(float(i)*31.4,float(i)*13.17)+.5)/256.;
  vec4 data=textureLod(galaxyNoise,chart,0.);
  float density=exp(-dot(p,p)*5.1);
  if(data.a<1.-density*.086)continue;
  vec2 center=cell+.5+(data.gb-.5)*.49;
  vec3 offset=vec3(center.x/66.-p.x,0.,center.y/66.-p.z);
  float impact=length(cross(ray,offset));
  float resolution=length(vec2(width*.61,.00112));
  float visible=.00112/resolution;
  float energy=.25*gaussian(impact/resolution)+.051*gaussian(impact/(resolution*2.9));
  glow+=mix(vec3(1.,.53,.29),vec3(.60,.78,1.),data.r)*energy*visible*visible;
 }
 return glow*smoothstep(.085,.18,abs(ray.y));
}

// Low-angular-size objects retain their integrated light as they fall below
// a pixel. Their angular extent and position still come from the catalogue.
vec3 unresolved(vec3 ray,float pixel,int profile){
 vec3 chord=cross(ray,galaxyDirection);
 float width=length(vec2(pixel*.7,galaxyAngular*.34));
 float offset=length(chord);
 float ratio=galaxyAngular/max(pixel,.0000001);
 float visible=min(1.,ratio*ratio*1.8);
 float light=gaussian(offset/width);
 float halo=gaussian(offset/(width*2.1));
 vec3 color=mix(vec3(.51,.67,.95),vec3(.95,.76,.58),profile>=6?.84:.25);
 return color*visible*(.315*light+.08*halo);
}

void main(){
 vec3 world=normalize(vRay);
 float pixel=max(length(dFdx(world)),length(dFdy(world)));
 float angle=dot(world,galaxyDirection);
 int profile=int(galaxyShape.x);
 float gain=pow(clamp(galaxyOptics.z,.04,24.),.74)*galaxyOptics.y;
 if(angle<-.03&&galaxyAngular<.78){gl_FragColor=vec4(0.);return;}
 float ratio=galaxyAngular/max(pixel,.0000001);
 if(ratio<3.){
  gl_FragColor=vec4(unresolved(world,pixel,profile)*gain,0.);
  return;
 }
 vec3 ray=galaxyBasis*world;
 vec3 extent=vec3(1.,1./galaxyOptics.x,1.);
 vec3 eye=galaxyEye*extent;
 vec3 direction=ray*extent;
 float speed=length(direction);
 vec3 line=direction/speed;
 vec3 chord=cross(eye,line);
 float determinant=1.28*1.28-dot(chord,chord);
 if(determinant<=0.){gl_FragColor=vec4(0.);return;}
 float halfPath=sqrt(determinant)/speed;
 float closest=-dot(eye,line)/speed;
 if(closest+halfPath<=0.){gl_FragColor=vec4(0.);return;}
 vec3 anchor=cross(line,chord)/extent;
 float footprint=max(.000024,pixel*max(.35,closest));
 float observerDistance=length(galaxyEye);
 vec3 bulge=spheroid(ray,profile);
 if(observerDistance<.79)bulge*=smoothstep(-.046,.043,-dot(galaxyEye,ray));
 vec3 total=vec3(0.),transmission=vec3(1.),sites=vec3(0.);
 if(profile!=8){
  // Clip the march to the optical disk. A thick halo is handled above, so
  // high resolution is spent on the lanes and individual associations.
  float start=max(-closest,-halfPath),end=halfPath;
  float slab=profile==3||profile==4?.185:profile==6?.115:.119;
  if(abs(ray.y)>.001){
   float t=(-slab-anchor.y)/ray.y,exit=(slab-anchor.y)/ray.y;
   start=max(start,min(t,exit));end=min(end,max(t,exit));
  }
  float span=end-start;
  bool narrow=abs(ray.y)<.055&&abs(anchor.y)>slab+.08;
  if(span>0.&&!narrow){
   float detail=galaxyOptics.w;
   // Keep the count fixed across a projected disk. A per-pixel sample
   // count changes discontinuously as the view pans over grazing rays.
   float inclination=abs(galaxyEye.y)/max(.001,observerDistance);
   float centerSpan=2.*slab*(1.+.27*galaxyAngular)/max(.051,inclination);
   float samples=galaxyInterior>.5?mix(12.,20.,detail):
    ceil(clamp(centerSpan*mix(13.,24.,detail),mix(6.,9.,detail),mix(20.,34.,detail)));
   float width=max(footprint,galaxyInterior*.011);
   bool spiralDetail=(profile==1||profile==5)&&detail>.5;
   if(spiralDetail&&width<.007&&abs(ray.y)>.16){
    float diskTime=-anchor.y/ray.y;
    vec2 p=(anchor+diskTime*ray).xz;
    diskTime+=diskWarp(p,length(p))/ray.y;
    p=(anchor+diskTime*ray).xz;
    float r=length(p);
    if(r<1.12&&diskTime>=start&&diskTime<=end)
     sites=spiralSites(p,ray,width,spiral(p,r,width,profile),profile)*
      smoothstep(.16,.44,abs(ray.y))*(1.-smoothstep(.0029,.007,width))*(1.-smoothstep(.96,1.12,r));
   }
   float dt=span/samples,dy=ray.y*dt;
   for(int i=0;i<34;i++){
    if(float(i)>=samples)break;
    vec3 loc=anchor+(start+(float(i)+.5)*dt)*ray;
    // Break the regular in-plane step spacing without changing the
    // vertical columns or rotating a dither pattern with the camera.
    float offset=spiralDetail?.28*(fract((float(i)+.5)*.61803399)-.5):0.;
    vec2 p=loc.xz+ray.xz*(offset*dt);
    float r=length(p);
    if(r>1.17)continue;
    vec4 density;
    if(profile==3||profile==4)density=irregular(p,r,width,profile==4);
    else if(profile==6||profile==7)density=dustGalaxy(p,r,width,profile==7);
    else density=spiral(p,r,width,profile);
    float warp=diskWarp(p,r);
    if(profile==6)warp=.029*sin(5.5*p.x-2.4*p.y)+.014*sin(7.*p.y);
    float height=loc.y-warp;
    float dH=profile==7?.008:profile==6?.013:profile==3||profile==4?.032:.0093;
    float disk=column(height,dy,.021+.025*r);
    float gas=column(height,dy,.011+.012*r);
    float lane=column(height,dy,length(vec2(dH,footprint*.43)));
    float optical=density.a*lane*dt;
    vec3 extinction=exp(-EXTINCTION*optical);
    vec3 diskTint=mix(OLD,vec3(1.,.891,.759),.40+.21*cos(r*4.4));
    vec3 youngTint=YOUNG*mix(vec3(1.),galaxyTint*vec3(2.02,1.35,1.),.29);
    vec3 light=diskTint*density.x*disk+vec3(.245,.46,.91)*density.y*disk*.18+youngTint*density.y*gas;
    light+=ION*density.z*gas*1.4;
    total+=transmission*sqrt(extinction)*light*dt;
    transmission*=extinction;
   }
  }
 }
 vec3 glow=bulge*(.42+.58*transmission)+sites*sqrt(transmission);
 if(profile==5){
  glow+=companion(ray,footprint,transmission);
 }
 if(profile==8||profile==6)glow+=jet(ray,footprint,profile==8);
 if(profile==8&&ratio>65.&&galaxyOptics.w>.5)glow+=globulars(ray,anchor,closest,footprint)*smoothstep(65.,108.,ratio);
 vec3 energy=max(vec3(0.),total+glow);
 // Optical response balances the color of young stars with the broad red
 // half of old stellar populations. Preserve headroom in the nucleus.
 vec3 rgb=pow(1.-exp(-energy*gain*1.35),vec3(.70));
 rgb=mix(rgb,unresolved(world,pixel,profile)*gain,1.-smoothstep(3.,7.,ratio));
 float alpha=(1.-dot(transmission,vec3(.25,.55,.20)))*smoothstep(3.,7.,ratio);
 gl_FragColor=vec4(min(rgb,vec3(.996)),alpha);
}
`,V=`varying vec3 vRay;
uniform sampler2D galaxyNoise;
uniform mat3 galaxyBasis;
uniform vec3 galaxyEye;
uniform vec4 galaxyShape;
uniform vec4 galaxyOptics;
uniform float galaxySeed;

const vec3 AMBER=vec3(1.,.747,.447);
const vec3 BLUE=vec3(.385,.605,1.);
const vec3 ION=vec3(1.,.197,.377);
const vec3 ABSORPTION=vec3(.61,.92,1.42);

float sq(float x){return x*x;}
float bell(float x){return exp(-x*x);}
float noiseAt(vec3 p,float pixel){
 vec3 tile=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec2 uv=tile.xy+f.xy+tile.z*vec2(37.,17.);
 float mip=max(0.,log2(max(.001,pixel)));
 float a=textureLod(galaxyNoise,(uv+.5)/256.,mip).r;
 float b=textureLod(galaxyNoise,(uv+vec2(37.5,17.5))/256.,mip).r;
 return mix(a,b,f.z);
}
vec4 atlas(vec2 p,float width,float scale){
 return textureLod(galaxyNoise,(p*scale+.5)/256.,max(0.,log2(max(.001,width*scale))));
}

// Old stellar light has a thick, smooth halo. Use the forward intersection
// so the galactic bulge has one bearing even when the observer is inside it.
vec3 bulge(vec3 ray,int profile){
 bool spheroid=profile>=6;
 vec3 squash=vec3(1.,profile==8?1.09:profile==6?1.46:profile==7?1.95:2.1,1.);
 vec3 eye=galaxyEye*squash,dir=normalize(ray*squash);
 float b=length(cross(eye,dir)),forward=dot(dir,-normalize(eye));
 float front=smoothstep(-.40,.89,forward);
 float core=pow(1.+sq(b/(profile==7?.14:.109)),-1.62)*front;
 float halo=exp(-5.3*b)*(.32+.68*front);
 float gain=profile==8?.95:profile==6?.86:profile==7?.91:profile==1?.68:profile==5?.47:.17;
 return mix(AMBER,vec3(1.,.91,.73),spheroid?.32:.17)*gain*(.61*core+.13*halo);
}

// Embedded regions are volumes at named positions in the galaxy frame.
// The sight line through an emitting region changes as the camera turns
// while the location of that region and the galaxy's disk stay fixed.
vec3 region(vec3 ray,vec3 center,float size,float luminosity,float width,vec3 color){
 vec3 offset=center-galaxyEye;
 float t=dot(offset,ray);
 if(t<=0.)return vec3(0.);
 vec3 q=(ray*t-offset)/size;
 float r=dot(q,q);
 if(r>10.)return vec3(0.);
 vec3 p=q*4.73+center*73.9;
 float cloud=noiseAt(p,width*t*5./size);
 float vein=noiseAt(p*3.13+cloud*2.7,width*t*15./size);
 float knots=smoothstep(.52,.81,.56*cloud+.51*vein);
 float shell=bell((sqrt(r)-.74+.30*(cloud-.5))/.29);
 float haze=exp(-r*.64)*(.14+.69*cloud);
 float glow=exp(-r*1.63)*(.32+1.57*knots)+shell*(.14+.62*vein);
 vec3 gas=color*(haze*.40+glow*.56);
 return (gas+BLUE*sq(cloud)*exp(-r*2.1)*.43)*luminosity;
}

vec3 landmark(vec3 ray,int profile,float width){
 if(profile==2){
  return region(ray,vec3(.194,.010,.326),.012,.22,width,ION)
   +region(ray,vec3(-.286,-.006,-.310),.041,.088,width,ION);
 }
 if(profile==3){
  return region(ray,vec3(.325,.004,-.193),.019,.31,width,ION)
   +region(ray,vec3(.202,.012,-.266),.036,.123,width,vec3(.55,.38,1.));
 }
 if(profile==4){
  return region(ray,vec3(-.32,.014,.028),.039,.115,width,BLUE)
   +region(ray,vec3(.34,-.023,-.18),.072,.083,width,ION);
 }
 if(profile==5){
  vec3 companion=vec3(-.815,.076,.538)-galaxyEye;
  float c=dot(ray,companion),r=length(cross(companion,ray));
  float glow=.165*exp(-r*14.)+.19*bell(r/.027);
  return vec3(1.,.81,.59)*glow*smoothstep(.0,.10,c)*(1.-smoothstep(.17,.28,r));
 }
 if(profile==6||profile==8){
  vec3 axis=normalize(profile==8?vec3(.30,.944,-.152):vec3(.12,.98,.15));
  vec3 line=cross(axis,ray);
  float altitude=dot(cross(galaxyEye,ray),line)/max(.0001,dot(line,line));
  float distance=length(cross(galaxyEye-altitude*axis,ray));
  float bright=bell((altitude-.025)/.006)+.65*bell((altitude-.047)/.005)+.89*bell((altitude-.074)/.008);
  float w=.0036+max(0.,altitude)*.040+width*.2;
  float taper=(1.-smoothstep(.072,.114,altitude))*smoothstep(.006,.019,altitude);
  float inView=smoothstep(0.,.04,dot(altitude*axis-galaxyEye,ray));
  return BLUE*inView*taper*(bell(distance/w)*(.20+.49*bright)+.12*bell(distance/(2.4*w)))*.44;
 }
 return vec3(0.);
}

vec4 medium(vec2 p,float radius,int profile,vec4 cloud){
 // Young stars follow the arms and gas. Smooth old starlight remains
 // between the arms, with much less chromatic variation.
 float pitch=galaxyShape.z;
 float azimuth=atan(p.y,p.x);
 float armPhase=galaxyShape.y*(azimuth+pitch*log(radius+.15))+galaxyShape.w;
 armPhase+=1.17*(cloud.r-.5)+.28*sin(3.*azimuth+.5);
 float arm=pow(.5+.5*cos(armPhase),2.68);
 float rail=pow(.5+.5*cos(armPhase+.72),5.4);
 float envelope=(1.-smoothstep(.87,1.13,radius))*exp(-radius*2.19);
 float field=.31+.92*cloud.r;
 vec4 density=vec4((.31+.47*arm)*(.69+.72*cloud.b),
  (.11+.78*arm)*field,(.031+.24*arm)*sq(cloud.g),(.16+.96*rail)*field);
 if(profile==1){
  float r=length(p-vec2(-.041,.033));
  float longArc=.430+.028*cos(azimuth)+.010*cos(2.*azimuth+.49);
  float ring=bell((r-longArc)/.079);
  float lane=bell((r-longArc-.016-.035*(cloud.b-.5))/.035);
  density+=ring*vec4(.19,.62*field,.09*cloud.g,0.)+vec4(0.,0.,0.,lane*.94);
 }
 if(profile==2)density*=vec4(.59,1.52,1.95,.69);
 if(profile==3||profile==4){
  vec2 q=vec2(dot(p,vec2(.90,.435)),dot(p,vec2(-.435,.90)));
  float bar=exp(-dot(q/vec2(.53,.174),q/vec2(.53,.174)));
  float wing=bell(length((q-vec2(.36,-.21))/vec2(.54,.24)));
  float old=(.41+.56*bar+.42*wing)*field;
  float young=(.34+.91*bar+.68*wing)*(.37+.85*cloud.g);
  density=vec4(old,young,young*sq(cloud.b)*.32,(.32+bar*.47)*field);
 }
 if(profile==5)density*=vec4(.81,1.46,1.22,1.05);
 if(profile==6)density=vec4(.43,.11,.027,2.13*(.47+.86*cloud.r));
 if(profile==7){
  float ring=bell((radius-.732+.033*(cloud.r-.5))/.106);
  density=vec4(.18+.40*ring,.083*ring,.0,1.64*ring+rail*.14);
 }
 return density*envelope;
}

void main(){
 vec3 ray=normalize(galaxyBasis*vRay);
 float pixel=max(length(dFdx(ray)),length(dFdy(ray)));
 int profile=int(galaxyShape.x);
 vec3 age=bulge(ray,profile);
 vec3 light=vec3(0.),transmission=vec3(1.);
 float horizontal=length(ray.xz);
 if(profile!=8&&horizontal>.2&&abs(ray.y)<.64){
  vec2 dir=ray.xz/horizontal;
  float projection=dot(galaxyEye.xz,dir);
  float beyond=max(.12,sqrt(max(0.,1.16*1.16-dot(galaxyEye.xz,galaxyEye.xz)+sq(projection)))-projection);
  float width=max(.004,pixel*beyond);
  vec2 seed=vec2(galaxySeed*28.6,-galaxySeed*57.4);
  float angularWarp=.021*sin(3.*ray.x+4.*ray.z+galaxyShape.w)+.010*sin(7.*ray.x-5.3*ray.z);
  float thick=profile==3||profile==4?.067:profile==7?.026:.041;
  float thin=profile==6?.012:profile==7?.0069:profile==3||profile==4?.025:.014;
  // The finest clouds are filtered on the viewing sphere. Lighting
  // the band with these fields avoids repeating the same detail per step.
  vec3 angular=ray*vec3(63.,82.,63.)+vec3(seed.x,8.74,seed.y);
  float n=noiseAt(angular,pixel*82.);
  float wisps=noiseAt(angular*2.68+3.1*n,pixel*220.);
  float grit=noiseAt(angular*6.79+2.6*wisps,pixel*562.);
  float filament=smoothstep(.12,.68,.60*n+.28*wisps+.17*grit);
  float web=(1.-smoothstep(.028,.155,abs(.64*wisps+.36*n-.503)))*smoothstep(.18,.60,grit);
  float dustOdds=(.55+.86*filament+.78*web);
  float bandEdge=1.-smoothstep(.48,.64,abs(ray.y));
  float stepLength=beyond/6.;
  for(int i=0;i<6;i++){
   float t=(float(i)+.5)*stepLength;
   vec2 p=galaxyEye.xz+dir*t;
   float r=length(p);
   vec4 clouds=atlas(p+seed,width,12.76);
   vec4 swirls=atlas(p-seed*.52+(clouds.gb-.5)*.064,width,33.2);
   clouds=mix(clouds,swirls,.45);
   vec4 density=medium(p,r,profile,clouds);
   float warped=angularWarp*t+.045*max(0.,r-.36)*sin(5.*p.x-3.1*p.y);
   if(profile==6)warped+=.023*sin(5.4*p.x-4.1*p.y)+.015*sin(8.7*p.y);
   if(profile==7)warped=.0058*sin(10.*p.x+7.*p.y);
   float h=galaxyEye.y+ray.y*t/horizontal-warped;
   float fade=smoothstep(.045,.17,t)*bandEdge;
   float disk=bell(h/thick)*fade;
   float youth=bell(h/(thick*.57+.013))*fade;
   float lane=bell(h/thin)*bandEdge;
   if(profile==1||profile==6)lane+=.41*bell((h-.021-.012*(clouds.g-.5))/(thin*.57));
   vec3 extinction=exp(-ABSORPTION*(density.a*lane*dustOdds*stepLength*(profile==7?11.:8.2)));
   vec3 emitted=AMBER*(density.r*disk*(.68+.54*n))
     + BLUE*(density.g*youth*(.52+.71*wisps))
     + ION*(density.b*youth*smoothstep(.39,.73,.60*n+.59*grit));
   light+=emitted*sqrt(extinction)*transmission*stepLength;
   transmission*=extinction;
  }
 }
 vec3 radiance=light+age*(.38+.62*transmission)+landmark(ray,profile,pixel)*(.56+.44*transmission);
 vec3 color=pow(1.-exp(-max(vec3(0.),radiance)*.88),vec3(.80));
 float alpha=1.-dot(transmission,vec3(.25,.55,.20));
 gl_FragColor=vec4(min(color,vec3(.92)),alpha);
}
`,H=`// Body-fixed tracer transport. Overlapping parcel lifetimes keep a cloud
// photograph or a noise field from stretching without bound at jet edges.
uniform float weatherTime;
uniform float giantScale; // scale height at one bar, in units of 26.4 km
uniform vec4 mwStorm; // projected center, angular width and 1-bar temperature
#if WORLD == 3
const int giantType=9; // Kepler-16 b
#else
uniform int giantType; // See sim/giants.ts for the palette and jet indices
#endif
const float dayLength=86400.;
#if defined(PERILUNE_NATIVE) && (WORLD == 0 || WORLD == 2 || WORLD == 3)
uniform sampler2D nativeWeather;
vec3 advectedWeather(vec2 uv){
 vec4 field=textureLod(nativeWeather,vec2(fract(uv.x),clamp(uv.y,0.,1.)),0.);
 return (2.*field.xyz-1.)*field.a;
}
float advectedCloud(float density,float tracer){
 float edge=smoothstep(.018,.19,density)*(1.-smoothstep(.76,1.,density));
 return sat(density+.24*tracer*edge);
}
#endif
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec2 stormOffset(vec2 uv,vec2 center,vec2 axes){
 vec2 p=uv-center;p.x-=round(p.x);
 return p/axes;
}
vec2 vortex(vec2 uv,vec2 origin,vec2 axes,float phase){
 vec2 p=stormOffset(uv,origin,axes);
 float r=length(p);
 vec2 core=turn(phase)*p;
 vec2 rim=turn(sin(phase)*.31+sin(phase*2.+r*7.)*.076)*p;
 vec2 diff=mix(rim,core,1.-smoothstep(.46,1.03,r));
 return uv+(diff-p)*axes*(1.-smoothstep(.24,1.15,r*r));
}
vec2 weatherAge(float t,out float w){
 float a=fract(t+.5)-.5;
 w=smoothstep(.15,.35,abs(a));
 return vec2(a,fract(t)-.5);
}
// Work on a cylindrical embedding for every longitude-dependent texture.
// The same parcel is sampled on both sides of the date line.
vec2 parallelCircle(float u){return vec2(cos(2.*PI*u),sin(2.*PI*u));}
float earthJet(float lat){
 float x=abs(lat);
 float west=-9.-5.*cos(lat*13.);
 float east=43.*exp(-sq((x-.72)*4.3));
 float polar=-12.*exp(-sq((x-1.34)*6.));
 return west+east+polar;
}
vec2 earthDrift(vec2 uv,float age){
 float phi=PI*(uv.y-.5);
 float t=weatherTime/dayLength;
 float cosLat=max(.22,cos(phi));
 float zonal=earthJet(phi);
 vec2 unit=parallelCircle(uv.x);
 vec2 eddy=textureLod(randomMap,unit*.024+vec2(phi*.093,t*.002),0.).gb-.5;
 float wave=sin(phi*16.+unit.y*4.+t*.81);
 vec2 wind=vec2((zonal+eddy.x*12.)*.002156/cosLat,(.57*wave+eddy.y)*.019);
 vec2 q=uv-wind*age;
 q+=vec2(.00067*cos(t*5.2+phi*14.),.0012*sin(t*4.6+unit.x*13.));
 q=vortex(q,vec2(.713,.676),vec2(.046,.068),-t*1.94);
 q=vortex(q,vec2(.294,.634),vec2(.031,.061),-t*2.83);
 q=vortex(q,vec2(.842,.331),vec2(.041,.065),t*2.22);
 return q;
}
// Trailing high cloud moves with a second, faster jet. Disturb only the
// cirrus field, leaving the photographic base and its shadow registered.
vec2 highDrift(vec2 uv,float age){
 float phi=PI*(uv.y-.5);
 vec2 unit=parallelCircle(uv.x);
 float wave=sin(21.*phi+3.3*unit.y+7.7*unit.x+weatherTime*.000035);
 float jet=earthJet(phi);
 float jump=clamp(jet*.16,-1.,1.)*7.+.55*jet;
 return uv-vec2((jet+jump)*.002156/max(.24,cos(phi)),.009*wave)*age+vec2(.0038*wave,.0015);
}
// Simulated tropical systems with a clear eye, raised eyewall, spiral
// rainbands and high outflow. Centres stay in their ocean basins.
// https://noaa.gov/jetstream/tropical/tropical-cyclone-introduction/tropical-cyclone-structure
const float cycloneKm=438.;
vec3 cycloneOffset(vec2 uv){
 vec2 origin;
 if(uv.x>.62&&uv.x<.717&&uv.y>.54&&uv.y<.63)origin=vec2(.6727778,.581667);
 else if(uv.x>.31&&uv.x<.391&&uv.y>.551&&uv.y<.66)origin=vec2(.348333,.6125);
 else if(uv.x>.834&&uv.x<.952&&uv.y>.532&&uv.y<.64)origin=vec2(.89111,.584);
 else if(uv.x>.68&&uv.x<.78&&uv.y>.361&&uv.y<.48)origin=vec2(.735833,.4125);
 else return vec3(9.);
 float t=weatherTime/dayLength;
 vec2 movement=vec2(-.0052*sin(.78*t),.0032*sin(1.58*t));
 vec2 scale=vec2(40075.*cos(PI*(origin.y-.5)),20015.)/cycloneKm;
 return vec3((uv-origin-movement)*scale,origin.y>.5?1.:-1.);
}
vec2 cycloneTexture(vec2 p,float mip){
 return textureLod(randomMap,(p+vec2(11.53,43.228))/256.,mip).rg-.5;
}
vec4 cycloneCloud(vec3 local,float footprintKm){
 vec2 u=vec2(local.x,local.y*local.z);
 float r=length(u);
 if(r>1.16)return vec4(0.);
 float t=weatherTime/dayLength;
 float theta=atan(u.y,u.x+.0000001);
 vec2 a=turn(-5.4*t+1.61*log(r+.056))*u;
 float mixing;
 vec2 age=weatherAge(t/.016,mixing)*.016;
 // Near the eye the rotation is faster. Blend short parcel lifetimes
 // so differential advection never winds the texels into a solid ring.
 float spin=73./(1.+r*r*69.);
 vec2 b=turn(-age.x*spin)*a,c=turn(-age.y*spin)*a;
 float mip=max(0.,log2(max(.001,footprintKm)*.027));
 vec2 outer=cycloneTexture(a*6.4,mip);
 vec2 squall=cycloneTexture(turn(-3.9*t)*u*9.,mip);
 vec2 tower=mix(cycloneTexture(17.*b+.91*outer,mip),cycloneTexture(17.*c+.91*outer,mip),mixing);
 vec2 lobe=mix(cycloneTexture(b*53.+tower*2.,mip),cycloneTexture(c*53.+tower*2.,mip),mixing);
 vec2 fine=cycloneTexture(142.*a+2.6*lobe+2.1*tower,mip+.07);
 float curl=0.;
 if(footprintKm<6.){
  vec2 cu=cycloneTexture(461.*a+1.79*lobe+1.35*fine,clamp(log2(max(.001,footprintKm)*.89),0.,3.));
  curl=(cu.x*.29+cu.y*.09)*(1.-smoothstep(.85,6.,footprintKm));
  if(footprintKm<1.6){
   vec2 detailOffset=1.63*cu+1.17*fine;
   float tuftMip=clamp(log2(max(.001,footprintKm)*1.72),0.,2.);
   vec2 tuft=mix(cycloneTexture(1216.*b+detailOffset,tuftMip),
    cycloneTexture(1216.*c+detailOffset,tuftMip),mixing);
   curl+=tuft.x*.16*(1.-smoothstep(.22,1.6,footprintKm));
  }
 }
 float billow=.54*outer.x+.42*tower.y+.29*lobe.x+.17*fine.x;
 float cell=.43*tower.x+.43*lobe.y+.28*fine.y;
 float stormRadius=r*(1.+.14*outer.y+.13*tower.x+.23*squall.x)+.014*lobe.x;
 float phase=theta-5.4*t+1.91*log(r+.054)+.69*outer.x+.25*tower.x;
 float bands=.52*sin(phase*3.+1.48)+.28*sin(phase*5.+r*7.)+.18*sin(phase*7.+.4);
 float spiral=bands*.154+billow*.63+squall.y*.16;
 float eyewall=exp(-sq((stormRadius-.084)/.047));
 float central=(1.-smoothstep(.15,.55,stormRadius))*.53;
 float density=.31+central+spiral+.39*eyewall+.39*curl;
 float cloud=smoothstep(.096,.73,density-.21*stormRadius);
 float eye=smoothstep(.036,.07,stormRadius+.21*min(.32,footprintKm/cycloneKm));
 float weight=1.-smoothstep(.34,1.16,stormRadius);
 float shade=.37+.47*cell+.29*billow+.075*eyewall+.11*spiral+curl+.21*squall.x;
 return vec4(weight,cloud*eye,sat(shade),eyewall*eye);
}
// Approximate cloud-top zonal velocities in m/s, relative to the body.
// The ice giants have westward equatorial jets. Exoplanet profiles are
// illustrative. Wind on those planets is not spatially resolved.
float giantWind(float lat){
 float a=abs(lat);
 if(giantType==0){
  float direct=98.*exp(-sq(a/.164))+48.*exp(-sq((a-.13)/.048));
  float west=-66.*exp(-sq((a-.31)/.048));
  float temperate=58.*sin(a*35.-1.4)+27.*sin(lat*63.+.5);
  return direct+west+temperate*smoothstep(.25,.55,a);
 }
 if(giantType==1)return 408.*exp(-sq(a/.31))+73.*cos(lat*26.)+34.*sin(lat*55.);
 if(giantType==2)return -79.+305.*smoothstep(.27,.97,a)+21.*sin(18.*a);
 if(giantType==3)return -386.+691.*smoothstep(.14,1.11,a)+81.*sin(14.*a);
 if(giantType==4)return 2850.*exp(-sq(a/.61))+361.*cos(11.*lat);
 if(giantType==10)return 2070.*exp(-sq(a/.68))+344.*cos(17.*lat);
 if(giantType==11)return 253.*exp(-sq(a/.31))+83.*sin(lat*26.)+51.*cos(lat*43.);
 if(giantType==9)return 92.*cos(lat*24.+.57)+57.*sin(lat*53.)+37.*cos(11.*lat);
 float k=float(giantType)-4.;
 return 248.*cos(lat*(9.+k)+k*.35)+87.*sin(lat*(24.+k*3.))+147.*exp(-sq(a/.26));
}
vec2 giantAges(out float w){
 // Limit shear to a small fraction of a turn over either life.
 float days=giantType==0?2.45:giantType==1?.94:giantType==2?.71:
   giantType==3?.48:giantType==4||giantType==10?.37:giantType==9?1.84:1.04;
 return weatherAge(weatherTime/(dayLength*days),w)*days;
}
vec2 belt(vec2 uv,float age){
 float f=weatherTime/dayLength;
 float lat=(uv.y-.5)*PI;
 float c=max(.29,cos(lat));
 float lon=2.*PI*uv.x;
 float u=giantWind(lat);
 // Retain a uniform current during parcel renewal. A latitude-dependent
 // residual produces the shear. Keep the Red Spot in the map's own frame.
 float current=giantType==1?77.:giantType==2?-51.:giantType==3?-153.:
   giantType==4||giantType==10?1070.:giantType==9?0.:giantType>4?72.:0.;
 float turns=dayLength/(2.*PI*radius);
 vec2 curl=textureLod(randomMap,parallelCircle(uv.x)*.016+vec2(lat*.10,f*.003),0.).rg-.5;
 vec2 vel=vec2((u/c-current+curl.x*16.)*turns,.0024*(curl.y+.36*sin(lon*8.+lat*38.-f*2.)));
 vec2 q=uv-vel*age-vec2(fract(current*f*turns),0.);
 if(giantType==0){
  vec2 a=stormOffset(uv,vec2(.3697,.3848),vec2(.034,.044));
  q=mix(q,uv,1.-smoothstep(.87,2.14,length(a)));
  q=vortex(q,vec2(.4545,.388),vec2(.018,.021),-f*1.82);
  q=vortex(q,vec2(.686,.307),vec2(.013,.020),-f*1.71);
 }
 if(giantType==9){
  q=vortex(q,vec2(.092,.592),vec2(.032,.036),-age*1.72);
  q=vortex(q,vec2(.191,.371),vec2(.056,.068),age*1.11);
  q=vortex(q,vec2(.974,.438),vec2(.012,.017),-age*1.4);
 }
 return q;
}
// Two independent smooth fields from the two channels of one noise lookup.
vec2 turbulentPair(vec3 p){
 vec3 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec2 a=i.xy+f.xy+vec2(37.,17.)*i.z;
 return mix(textureLod(randomMap,(a+.5)/256.,0.).rg,textureLod(randomMap,(a+vec2(37.5,17.5))/256.,0.).rg,f.z)-.5;
}
// A material ring around the Red Spot makes one circuit in about six
// Earth days. Wind shear stretches the finer clouds along its elliptical
// streamlines, with smaller billows breaking over the outer rim.
vec3 redSpotCloud(vec3 mapped,vec2 oval,float pixel){
 float r=length(oval);
 if(r>1.38)return mapped;
 float days=weatherTime/dayLength;
 vec2 p=turn(-days*1.04719755)*oval;
 vec2 swell=turbulentPair(vec3(p*2.7,r*2.2));
 vec2 streamline=turn(1.38*r+.27*swell.y)*p;
 float h=mix(.15*swell.y,r+.14*swell.x+.062*swell.y,smoothstep(.04,.31,r));
 vec2 flow=turbulentPair(vec3(streamline*6.1,h*16.));
 float radial=h+.059*flow.y;
 vec2 roll=turbulentPair(vec3(streamline*18.+flow*1.31,radial*48.));
 radial+=.014*roll.x;
 float wake=smoothstep(.57,1.05,r);
 float cloud=flow.x*.39+roll.y*.29+swell.y*.61;
 float winds=.34*sin(radial*41.+flow.x*2.48)+.21*sin(radial*107.+roll.x*2.6);
 winds*=1.-smoothstep(.0008,.0037,pixel);
 vec2 filaments=turbulentPair(vec3(p*48.+roll*2.58,radial*211.));
 float outer=exp(-sq((radial-.83)/.11));
 float middle=exp(-sq((radial-.48)/.245));
 float white=smoothstep(.041,.61,filaments.y*.46+roll.x*.46+cloud*.67+.23*winds);
 vec3 rust=mix(vec3(.601,.182,.056),vec3(.989,.529,.204),sat(.42+.74*cloud+.17*winds));
 rust+=vec3(.031,.062,.043)*middle;
 vec3 windColor=mix(rust,vec3(.99,.859,.664),sat(.85*outer+.49*white+.21*wake));
 windColor*=.94+.16*winds+.39*cloud+.17*filaments.x;
 vec3 outflow=mix(mapped,windColor,.62*(1.-smoothstep(.59,1.23,r)));
 return mix(outflow,vec3(1.,.945,.851),sat(.19*outer*(.5+.69*white)+.26*white)*(1.-smoothstep(.81,1.29,r)));
}
// Return the displaced latitude, a billow field, fine filaments and a
// separate tracer for thin outrunning plumes. Filter below pixel scale.
vec4 cloudSheet(vec2 q,float footprint){
 float lat=(q.y-.5)*PI;
 vec3 p=vec3(parallelCircle(q.x)*cos(lat),lat);
 float k=float(giantType),t=weatherTime/dayLength;
 vec3 seed=vec3(k*17.16,k*2.49,.53*t);
 vec2 a=turbulentPair(p*vec3(5.,5.,14.)+seed);
 vec2 b=turbulentPair(p*vec3(12.,12.,31.)+seed.yzx+vec3(a,a.x)*1.38);
 vec2 d=turbulentPair(p*vec3(26.,26.,79.)+seed.zxy+vec3(a.y,b)*1.31+vec3(b,a.x)*.73);
 float fade=1.-smoothstep(.004,.019,footprint);
 vec2 e=turbulentPair(p*vec3(68.,68.,149.)+seed+vec3(d,b.x)*1.23+vec3(b,a.y)*1.13)*fade;
 float fine=.53*d.y+.47*e.x;
 if(detail&&footprint<.015){
  vec2 grain=turbulentPair(p*vec3(243.,243.,450.)+vec3(e,d.x)*1.76+vec3(b,d.y)*2.1);
  fine+=grain.y*.62*(1.-smoothstep(.0012,.006,footprint));
 }
 float roll=(a.y*.53+b.x*.31+d.x*.16+fine*.089);
 float amp=giantType==1?.025:giantType==2?.018:giantType==3?.047:giantType==4?.115:.054;
 float height=lat+roll*amp;
 float cloud=a.x*.51+b.y*.39+d.y*.24+fine*.25;
 float ice=a.y*.51+b.x*.49+d.x*.35+e.y*.43;
 return vec4(height,cloud,fine,ice);
}
float lane(float h,float mid,float width){return exp(-sq((h-mid)/width));}
// Small white clouds generated by rising air over a longer lived vortex.
// The high cloud and streaks in its wake move relative to the darker core.
float plume(vec2 p,float rolls){
 float x=p.x,y=p.y+.33*sin(2.61*x)+.49*rolls;
 float head=exp(-3.1*sq(x+.33)-2.3*sq(y+.04));
 float tail=exp(-.48*sq(x-.88)-7.4*sq(y));
 float plumeTop=head*(.67+1.06*rolls)+tail*(.47+1.43*rolls);
 return smoothstep(.069,1.15,plumeTop);
}
vec3 saturnClouds(vec2 uv,vec4 sheet,float bands){
 float height=sheet.x,a=abs(height);
 float t=weatherTime/dayLength;
 float equator=1.-smoothstep(.19,.42,a);
 float belt=lane(a,.28,.036)+.76*lane(a,.54,.092)+.46*lane(a,.79,.055)+.70*lane(a,1.08,.085);
 vec3 col=mix(vec3(.81,.683,.53),vec3(.959,.862,.688),equator);
 col-=vec3(.139,.15,.13)*belt;
 col+=vec3(.067,.065,.060)*bands+vec3(.12,.115,.119)*sheet.y+.063*sheet.z;
 col=mix(col,vec3(.47,.557,.572)+vec3(.08*bands+.106*sheet.y),.65*smoothstep(.88,1.52,a));
 float speed=dayLength/(2.*PI*radius);
 vec2 p=stormOffset(uv,vec2(.064+92.*t*speed,.686),vec2(.035,.015));
 float white=plume(p,sheet.w+sheet.z*.39);
 p=stormOffset(uv,vec2(.162+177.*t*speed,.344),vec2(.023,.009));
 white+=.91*plume(p,sheet.w);
 col=mix(col,vec3(1.,.959,.862),.71*sat(white));
 if(height>1.17){
  // A jet confined to the north, about 30,000 km across, surrounds
  // a much smaller polar cyclone. Use six planes, with soft undulations.
  float theta=2.*PI*uv.x;
  float sector=mod(theta+PI/6.,PI/3.)-PI/6.;
  float polar=.5*PI-height;
  float hex=polar*cos(sector)+.012*sheet.y+.007*sheet.w;
  vec3 dark=vec3(.341,.437,.462)+vec3(.166*sheet.y+.065*sheet.z+.052*bands);
  col=mix(dark,col,smoothstep(.189,.251,hex));
  col+=vec3(.102,.123,.114)*lane(hex,.171,.035);
  col+=vec3(.116,.113,.083)*lane(hex,.239,.008);
  col-=vec3(.09,.075,.061)*lane(hex,.219,.006);
  col+=vec3(.15,.128,.088)*lane(polar,.049,.016);
  col=mix(vec3(.136,.172,.181)+sheet.z*.14,col,smoothstep(.012,.036,polar));
 }
 return col;
}
vec3 methaneClouds(vec2 uv,vec4 sheet,float bands){
 float t=weatherTime/dayLength;
 float h=sheet.x,a=abs(h);
 bool pale=giantType==2;
 float current=(pale?-58.:-153.)*t*dayLength/(2.*PI*radius);
 float rows=sheet.y+sheet.z*.42;
 // Long, intermittent streaks of methane ice near jet boundaries.
 float streaks=lane(h,.584,.079)+.91*lane(h,-.73,.095)+.74*lane(h,.038,.045)+.78*lane(h,-.38,.043);
 float veil=smoothstep(.124,.53,sheet.w+.39*sheet.z)*streaks;
 if(pale){
  float cap=smoothstep(.61,.92,h);
  vec3 paint=mix(vec3(.482,.817,.848),vec3(.762,.894,.86),cap);
  paint+=vec3(.057,.053,.041)*(.51*bands+1.91*rows);
  paint+=vec3(.083,.070,.055)*lane(h,.772,.023);
  paint-=vec3(.043,.047,.03)*(lane(h,.666,.037)+lane(h,-.394,.116));
  float squall=plume(stormOffset(uv,vec2(.096+current,.681),vec2(.019,.007)),sheet.w);
  squall+=.87*plume(stormOffset(uv,vec2(.028+1.4*current,.431),vec2(.022,.006)),sheet.z);
  return mix(paint,vec3(.942,1.,1.),sat(.66*squall+.42*veil));
 }
 vec3 paint=mix(vec3(.115,.372,.675),vec3(.269,.606,.82),.46+.38*cos(h*7.3));
 paint+=vec3(.076,.086,.093)*(.70*bands+1.67*rows);
 paint-=vec3(.037,.045,.055)*(lane(h,-.44,.076)+lane(h,.298,.137));
 paint+=vec3(.11,.076,.064)*smoothstep(.87,1.45,a);
 // Great Dark Spot-like systems drift independently in longitude. Their
 // brighter companion clouds trail the vortex on its poleward side.
 vec2 p=stormOffset(uv,vec2(.055+current,.379+.002*sin(t*1.72)),vec2(.043,.041));
 vec2 q=stormOffset(uv,vec2(.183+current*.73,.648),vec2(.022,.029));
 p.y+=p.x*.15;
 float dark=min(length(p),length(q));
 float eddy=noise3(vec3(turn(t*1.38)*p*2.7,.35*t))-.5;
 float eye=1.-smoothstep(.54,1.19,dark+.21*rows+.21*eddy);
 paint=mix(paint,vec3(.052,.182,.399)+.044*eddy+.062*rows,eye*.89);
 float companion=plume((p-vec2(.24,-.934))*vec2(1.46,3.8),sheet.w+.31*sheet.z);
 companion+=.92*plume((p-vec2(-.576,.84))*vec2(2.17,5.),.83*sheet.z+.37*sheet.w);
 companion+=.56*plume((p-vec2(-.29,-1.18))*vec2(2.43,7.4),sheet.z-.22*sheet.w);
 companion+=.72*plume((q-vec2(0.,-.81))*vec2(1.54,4.),sheet.y);
 // Bright high-altitude methane trains split as air rises over the
 // vortex. Their filaments move with the faster upper wind and cast
 // displaced blue shadows on the lower, optically thicker deck.
 vec2 lee=p-vec2(.43+.061*sin(t*2.7),-.956);
 float band=lee.y+.161*sin(lee.x*3.1+t*.18)+.196*sheet.z;
 float tail=exp(-sq((lee.x-.93)/1.55));
 float cloud=lane(band,.022,.068)+.58*lane(band,-.129,.042)+.45*lane(band,.202,.036);
 cloud*=tail*smoothstep(-.28,.20,sheet.w+.43*sheet.z);
 float shadow=tail*lane(band,.121,.121);
 vec2 high=stormOffset(uv,vec2(.411+1.57*current,.294),vec2(.05,.01));
 float thread=plume(high,sheet.w+.14*sheet.z);
 thread+=.42*plume((high-vec2(1.95,.28))*vec2(.61,1.64),sheet.z);
 paint*=1.-.206*shadow-.124*veil;
 return mix(paint,vec3(.914,.983,1.),sat(.89*companion+.66*veil+.74*cloud+.89*thread));
}
vec3 youngClouds(vec4 sheet,float bands,float mu){
 float k=float(giantType)-4.;
 float pattern=.48+sheet.y*.63+.15*sheet.z+.32*bands+.172*sin(sheet.x*(12.+k)+k);
 float bright=smoothstep(.033,.939,pattern);
 // Interpretive visible palettes for the HR 8799 companions. Cooler,
 // patchier clouds on b give way to a thicker silicate haze farther in.
 vec3 dark=vec3(.133,.118,.165),high=vec3(.652,.571,.499);
 if(giantType==6){dark=vec3(.27,.12,.128);high=vec3(.891,.67,.469);}
 if(giantType==7){dark=vec3(.183,.138,.25);high=vec3(.785,.531,.512);}
 if(giantType==8){dark=vec3(.307,.106,.086);high=vec3(.979,.703,.422);}
 vec3 dust=mix(dark,high,bright);
 dust+=vec3(.24,.191,.179)*smoothstep(.60,1.12,pattern+sheet.w*.36);
 if(giantType==4){
  // WASP-12 b has a dark, absorbing day side. The red continuum is
  // emission from hot gas, with brighter jets exposed through the haze.
  float day=smoothstep(-.23,.93,mu);
  float heat=.28+.63*day+.39*sheet.y+.12*bands;
  dust=mix(vec3(.073,.043,.059),vec3(.67,.206,.068),sat(heat));
  dust+=vec3(.19,.254,.146)*smoothstep(.72,1.24,heat+sheet.w*.16);
  dust=mix(dust,vec3(.15,.124,.166)+.18*bright,.54*(1.-day));
 }
 return dust;
}
// Generated worlds have their own paired vortices. The anticyclone
// and its smaller neighbor turn in opposite directions and travel
// together on the simulated jet. Keep both continuous across longitude.
vec3 surveyDeck(vec2 uv,vec4 sheet,float bands){
 bool ice=giantType==3;
 vec3 dye=sqrt(tint);
 float lat=sheet.x;
 float seed=fract(mwStorm.z*411.61);
 float pattern=.47+.39*bands+.65*sheet.y+.21*sheet.z+.134*sin(lat*(14.+seed*8.)+seed*27.);
 vec3 deep=ice?mix(vec3(.036,.124,.382),dye*vec3(.11,.40,.73),seed):
   mix(vec3(.152,.078,.119),dye*vec3(.47,.37,.31),seed);
 vec3 high=mix(dye,vec3(1.),ice?.21:.35);
 vec3 paint=mix(deep,high,smoothstep(-.19,1.08,pattern));
 paint+=vec3(.12,.133,.168)*smoothstep(.72,1.16,pattern+.35*sheet.w);
 float hemisphere=sign(mwStorm.y-.5);
 vec2 axes=mwStorm.z*vec2(1.,1.16+.42*seed);
 vec2 p=stormOffset(uv,mwStorm.xy,axes);
 p.y*=hemisphere;
 float timeDays=weatherTime/dayLength;
 if(abs(p.x)<4.4&&abs(p.y)<3.7){
  float phase=timeDays*(1.13+seed*.78);
  vec2 q=(p-vec2(1.37,.79))*vec2(1.75,1.89);
  vec2 curl=turbulentPair(vec3(p*2.35,.27*timeDays));
  float r=length(p+.11*curl);
  float s=length(q-.19*curl);
  vec2 flow=turn(phase+.98*r)*p;
  vec2 eddy=turn(-phase*1.57-1.42*s)*q;
  vec2 channels=turbulentPair(vec3(flow*5.2,.43*timeDays)+vec3(1.3*curl,seed));
  float rolls=channels.x+.42*turbulentPair(vec3(flow*16.3,1.7*channels.y)).y;
  float haze=.61+.21*sheet.w+.53*rolls;
  vec3 core=ice?deep*.61:mix(deep*.73,vec3(.758,.241,.093),.48+.38*seed);
  vec3 eye=mix(core,high,.23+.24*rolls+.12*sin(18.*r+rolls*3.4));
  float crown=lane(r,.91+.045*rolls,.164)+.54*lane(r,1.23+.052*sheet.w,.094);
  paint=mix(paint,eye,1.-smoothstep(.69,1.1,r+.079*rolls));
  vec3 bright=mix(high,vec3(1.),.73);
  paint=mix(paint,bright,sat(crown*haze+.21*lane(r,.43,.09)));
  float spin=turbulentPair(vec3(eddy*5.4,.39*timeDays)).x;
  paint=mix(paint,deep,.81*(1.-smoothstep(.54,1.06,s+.16*spin)));
  paint=mix(paint,bright,sat((.78+.72*spin)*lane(s,.91+.09*spin,.23)));
  float tail=exp(-sq((p.x-1.52)*.64))*lane(p.y,-.92+.19*curl.y+.14*p.x,.13);
  paint=mix(paint,bright,tail*sat(.63+sheet.w));
 }
 return paint;
}
vec3 giantDeck(vec2 uv,vec4 sheet,float mu){
 float h=sheet.x;
 float rows=sin(h*23.)*.31+sin(h*43.+.7)*.221+sin(h*98.)*.16+sin(h*166.+.9)*.091;
 rows+=.37*(textureLod(randomMap,vec2(.18,h*.26),0.).b-.5);
 rows+=.18*(textureLod(randomMap,vec2(.72,h*.75),0.).g-.5);
 if(mwStorm.z>0.)return surveyDeck(uv,sheet,rows);
 if(giantType==1)return saturnClouds(uv,sheet,rows);
 if(giantType==2||giantType==3)return methaneClouds(uv,sheet,rows);
 if(giantType==10){
  // HD 189733 b. Cobalt light scattered by a very hot haze. The detailed
  // distributions of silicate grains and zonal winds are illustrative.
  float band=.43+.19*cos(h*7.9)+.32*rows+.61*sheet.y;
  vec3 clouds=mix(vec3(.021,.071,.227),vec3(.124,.393,.818),smoothstep(.06,.68,band));
  float jet=lane(h,.21,.066)+lane(h,-.38,.13)+lane(h,.68,.16);
  return mix(clouds,vec3(.615,.793,.942),smoothstep(.52,1.08,band+.42*sheet.w)*(.28+.62*jet));
 }
 if(giantType==11){
  float band=.57+.47*rows+.49*sheet.y+.19*sheet.z+.093*cos(h*16.);
  vec3 gold=mix(vec3(.423,.211,.165),vec3(.924,.686,.412),smoothstep(.052,.798,band));
  return mix(gold,vec3(1.,.952,.778),smoothstep(.58,.98,band+.26*sheet.w)*.793);
 }
 if(giantType==9){
  float f=.484+rows*.41+.43*sheet.y+.11*sheet.z;
  vec3 ice=mix(vec3(.036,.16,.216),vec3(.213,.51,.575),smoothstep(.04,.53,f));
  ice=mix(ice,vec3(.935,.927,.818),smoothstep(.36,.86,f));
  float brass=smoothstep(.39,.85,sin(h*13.+.53*sheet.w))*smoothstep(.06,.68,abs(h));
  return mix(ice,vec3(.978,.577,.301)*(.43+.61*f),.62*brass);
 }
 if(giantType==0){
  // Map loading fallback. Keep the two ochre equatorial belts separate.
  float a=abs(h);
  float b=lane(a,.22,.077)+.69*lane(a,.49,.088)+.49*lane(a,.81,.053);
  return mix(vec3(.906,.849,.761),vec3(.668,.354,.192),.73*b)
    +vec3(.14*rows+.24*sheet.y+.11*sheet.z);
 }
 return youngClouds(sheet,rows,mu);
}
`,U=`uniform vec3 secondLight;
uniform vec2 suns;
float strata(vec3 p){
 float h=.51*noise3(p);p=p*2.174+1.6;
 h+=.25*noise3(p);p=p*2.027+2.;
 h+=.133*noise3(p);p=p*2.01-3.;
 h+=.07*noise3(p);
 return h+.037*noise3(p*2.11);
}
vec3 otherPlanet(vec3 dir,vec3 p,vec3 n,vec2 uv,float dist,float mu){
 float edge=pow(1.-sat(-dot(n,dir)),2.3);
 vec3 cold=vec3(.02,.042,.093);
 if(body==7){
  vec3 ice=orbitClouds(uv,p,mu,dist);
  float spot=dot(n,secondLight);
  float diffA=suns.x*smoothstep(-.10,.14,mu)*(.25+.80*sqrt(sat(mu)));
  float diffB=suns.y*smoothstep(-.10,.12,spot)*(.25+.80*sqrt(sat(spot)));
  vec3 lighting=vec3(.061,.098,.147)+vec3(1.075,.949,.832)*diffA+vec3(1.03,.54,.27)*diffB;
  vec3 surface=ice*lighting;
  surface=mix(surface,vec3(.31,.67,.91)*(.28+.93*diffA),.57*edge);
  float sunGlint=pow(sat(dot(dir,light)),28.);
  surface+=(vec3(1.,.51,.18)*sunGlint+vec3(.97,.33,.13)*pow(sat(dot(dir,secondLight)),43.)*.57)*edge*.57;
  return surface;
 }
 // Rocky pulsar planets. Use 3D noise for seamless continents and crack
 // networks, with sub-grid detail changing continuously with the eye.
 float seed=float(body)*3.76;
 vec3 unit=normalize(p);
 vec3 area=unit*5.8+seed;
 float a=strata(area);
 float b=strata(area*3.4+3.6*a);
 float crust=strata(area*12.7+b*6.7);
 float fissure=strata(area*32.+crust*2.1);
 vec3 survey=readMap(albedo,uv).rgb;
 float near=1.-smoothstep(.2,1.3,dist);
 float small=strata(area*56.+fissure*1.8);
 float rock=fbm(uv*vec2(12300.,6150.)+small*1.4);
 float grit=fbm(uv*vec2(39200.,19600.)+rock*2.7);
 float ridge=1.-abs(2.*crust-1.);
 float h=survey.b*.77+.23*(.23*a+.29*b+.25*crust+.17*fissure+.06*small);
 float valley=smoothstep(.19,.805,h);
 vec3 col;
 if(body==8){
  col=mix(vec3(.15,.128,.145),vec3(.81,.476,.32),valley);
  col=mix(col,vec3(.70,.666,.624),smoothstep(.57,.72,b)*.72);
 }else if(body==9){
  col=mix(vec3(.019,.059,.105),vec3(.147,.556,.51),valley);
  col=mix(col,vec3(.74,.798,.72),smoothstep(.53,.73,fissure)*ridge);
 }else{
  col=mix(vec3(.035,.044,.126),vec3(.498,.422,.62),valley);
  col=mix(col,vec3(.94,.87,.79),smoothstep(.50,.73,b)*.83);
 }
 vec3 east=normalize(vec3(-n.z,.000001,n.x)),north=normalize(cross(east,n));
 vec2 slope=(survey.rg-.502)*1.37;
 vec3 bump=normalize(n-east*slope.x-north*slope.y);
 float m=sat(dot(bump,light));
 float diffusion=smoothstep(-.14,.20,mu);
 vec3 ill=mix(cold,vec3(.83,.94,1.19)*(.29+.94*sqrt(m)),diffusion);
 vec3 result=col*ill*(.39+.32*fissure+.23*small+.57*survey.b+.32*(rock-.44)+.31*(grit-.5)*near);
 float seams=pow(sat(1.-abs(b-.467)*128.),2.)*smoothstep(.51,.68,fissure);
 result+=seams*(body==8?vec3(1.,.249,.063):body==9?vec3(.092,.87,.77):vec3(.483,.247,.91))*.71;
 result+=vec3(.13,.21,.34)*edge*smoothstep(-.33,.36,mu)*.55;
 return result;
}
`,W=`varying vec3 vRay;
varying vec2 vScreen;
uniform sampler2D milkyway;
uniform float skyExposure;
uniform vec3 sun;
uniform float angle;
uniform float sunVisible;
uniform mat3 toSun;
uniform float time;
uniform vec2 uSize;
uniform vec3 uLook;
float hash(vec2 p) {vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
// SOLAR_PLASMA
void main(){
 vec3 rd=normalize(vRay);
 float angleShift=0.;
 if(earthLimb.w>.001){
  angleShift=limbAngle(rd);
  if(angleShift>.0000001)rd=shiftRay(rd,-angleShift);
 }
 vec3 d=vec3(rd.x,-rd.z,rd.y);
 vec3 gal=vec3(dot(d,vec3(-.05487556,-.87343709,-.48383502)),
  dot(d,vec3(.49410943,-.44482963,.74698224)),
  dot(d,vec3(-.86766615,-.19807637,.45598378)));
 vec2 uv=vec2(.5-atan(gal.y,gal.x)*.15915494,.5+asin(clamp(gal.z,-1.,1.))*.318309886);
 vec2 du=dFdx(uv),dv=dFdy(uv);du.x-=round(du.x);dv.x-=round(dv.x);
 vec3 stars=textureGrad(milkyway,uv,du,dv).rgb;
 float dust=stars.r*.28+stars.g*.54+stars.b*.18;
 vec3 bg=vec3(.004,.009,.021)+max(vec3(0.),stars-.041)*vec3(.28,.39,.62);
 bg+=smoothstep(.07,.34,dust)*vec3(.008,.010,.018);
 bg*=skyExposure;
 // Optical magnification resolves the disk independently of distance.
 // Keep its angular radius physical and scale the glare to the field.
 float optics=clamp(2.*uSize.y,.00001,1.);
 float a=length(rd-sun)/optics;
 float apparent=angle/optics;
 float power=clamp(angle/.0046,0.,2.);
 float off=length(cross(rd,sun));
 float aa=max(.0000001,.61*max(length(dFdx(rd)),length(dFdy(rd))));
 bool facing=dot(rd,sun)>0.;
 float disk=facing?(1.-smoothstep(angle-aa,angle+aa,off))*smoothstep(0.,.00005,apparent):0.;
 vec3 point=vec3(1.,.94,.83)*disk*3.;
 vec3 glare=vec3(1.,.94,.83)*pow(1.+a*50.,-2.)*1.3*power;
 glare+=vec3(.75,.74,.72)*exp(-a*22.)*power+vec3(.66,.65,.59)*exp(-a*5.)*power*.13;
 vec3 light=point+glare*sunVisible;
 if(facing&&off<angle*11.&&apparent>.00002){
  float r=off/angle;
  float k=smoothstep(.003,.03,apparent)*(1.-smoothstep(7.,10.,r));
  vec3 ray=toSun*rd,center=toSun*sun;
  vec3 closest=cross(ray,cross(ray,center))/angle;
  vec3 resolved=solarEmitter(ray,closest,-dot(ray,center)/angle,aa/angle,disk);
  float bloom=solActivity.x*exp(-a*27.);
  light=mix(light,resolved+.16*glare*sunVisible*step(1.,r),k)
   +(1.-k)*(.3*resolved+.18*bloom);
 }
 // The planet pass masks the actual occulted rays. Apply integrated
 // eclipse dimming to the unresolved glare alone, not twice to the disk.
 bg=(bg*(1.-disk)+light)*limbExtinction(angleShift);
 bg+=(hash(gl_FragCoord.xy)-.5)/320.;
 gl_FragColor=vec4(bg,1.);
}
`,G=`// Physical angular radii of any stars between the camera and this object.
// Use a cross product so even a tiny disk stays resolved with a long lens.
uniform vec4 foregroundA;
uniform vec4 foregroundB;
bool eclipsed(vec3 ray,vec4 lamp){
 return lamp.w>0.&&dot(ray,lamp.xyz)>0.&&length(cross(ray,lamp.xyz))<lamp.w;
}
void clipStars(vec3 ray){
 if(eclipsed(ray,foregroundA)||eclipsed(ray,foregroundB))discard;
}
`,K=`varying vec3 vRay;
varying vec2 vScreen;
#if defined(PERILUNE_NATIVE) && WORLD == 0
#define NATIVE_EARTH 1
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec2 uSize;
#endif
uniform sampler2D albedo;
uniform sampler2D weather;
uniform sampler2D ocean;
uniform sampler2D heightTex;
uniform sampler2D randomMap;
#if VOLUME == 1
uniform highp sampler3D droplets;
uniform sampler2D rayOffsets;
#ifdef PERILUNE_NATIVE
uniform highp sampler3D nativeCloudVolume;
#endif
#endif
uniform sampler2D localTile;
uniform vec2 tileOrigin;
uniform float tileWeight;
uniform int tileBody;
uniform vec3 eye;
uniform mat3 moment;
uniform vec3 light;
#if WORLD == 1 || WORLD == 5
uniform vec3 dawnLight,dawnColor;
#endif
uniform vec3 axisX;
uniform vec3 axisY;
uniform vec3 axisZ;
uniform vec3 tint;
uniform float time;
uniform float simTime;
uniform float radius;
uniform float flatten;
uniform float c;
uniform float altitude;
uniform int shadowCount;
uniform vec4 shadowSource;
uniform vec4 shadowSun;
uniform vec3 shadowPartner;
uniform vec4 casters[4];
uniform vec4 shadowStretch[4];
float sunlit;
uniform float exposure;

uniform float pressure;
uniform float artificial;
#if WORLD == 1 || WORLD == 3
uniform int body;
#else
const int body=WORLD;
#endif
uniform bool detail;

const float PI=3.14159265359;
float sat(float a){return clamp(a,0.,1.);}
float sq(float a){return a*a;}
// Integrate the visible part of a finite solar disk. Most fragments and all
// views outside eclipses skip the inverse trigonometry.
float capArea(float x){
 x=clamp(x,-1.,1.);
 return acos(x)-x*sqrt(max(0.,1.-x*x));
}
float transmitted(float d,float r,float s){
 if(d>=r+s)return 1.;
 if(d<=abs(r-s))return r>=s?0.:1.-sq(r/s);
 float x=(d*d+(r-s)*(r+s))/(2.*d);
 return sat(1.-(capArea(x/r)*sq(r/s)+capArea((d-x)/s))/PI);
}
float illumination(vec3 point){
 if(shadowCount==0)return 1.;
 float visible=1.,secondary=1.;
 for(int i=0;i<4;i++){
  if(i>=shadowCount)break;
  bool companion=shadowStretch[i].w>0.;
  vec2 size=companion?shadowSource.zw:shadowSource.xy;
  vec3 ray=(companion?shadowPartner:shadowSun.xyz)-size.y*point;
  float width=size.x*inversesqrt(dot(ray,ray));
  vec3 offset=casters[i].xyz-point;
  vec3 stretch=shadowStretch[i].xyz;
  offset+=stretch*dot(stretch,offset);
  ray=normalize(ray+stretch*dot(stretch,ray));
  float z=dot(offset,ray);
  if(z>0.){
   float disk=transmitted(length(offset-z*ray),casters[i].w,max(1.e-7,z*width));
   if(companion)secondary=min(secondary,disk);
   else visible=min(visible,disk);
  }
 }
 return mix(visible,secondary,shadowSun.w);
}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 uvmap(vec3 n){
 #ifdef NATIVE_EARTH
 float longitude=abs(n.x)<1.e-7?sign(n.z)*(.5*PI):atan(n.z,n.x);
 return vec2(longitude*.159154943+.5,.5+asin(clamp(n.y,-1.,1.))*.318309886);
 #else
 return vec2(atan(n.z,n.x)*.159154943+.5,.5+asin(clamp(n.y,-1.,1.))*.318309886);
 #endif
}
vec3 modelSpace(vec3 v){return vec3(dot(v,axisX),dot(v,axisY),dot(v,axisZ));}
vec2 coord(vec2 uv){return vec2(uv.x,clamp(uv.y,.001,.999));}
#ifdef NATIVE_EARTH
// Compute the texture footprint from the camera's pixel rays. Fragment quad
// derivatives are indeterminate when a neighbouring ray misses the planet.
vec3 projectedStep(vec3 step,vec3 rd,vec3 dir,vec3 normal,vec3 stretch){
 vec3 rayStep=(step-rd*dot(rd,step))*stretch;
 float facing=dot(normal,dir);
 float grazing=(facing<0.?-1.:1.)*max(.015,abs(facing));
 vec3 stepOnSphere=rayStep-dir*dot(normal,rayStep)/grazing;
 return stepOnSphere-normal*dot(normal,stepOnSphere);
}
vec2 uvStep(vec3 normal,vec3 step){
 float parallel=max(1.e-6,dot(normal.xz,normal.xz));
 vec2 span=vec2((normal.x*step.z-normal.z*step.x)*.159154943/parallel,
  step.y*.318309886/sqrt(parallel));
 uvec2 exponent=floatBitsToUint(span)&uvec2(0x7f800000u);
 if(any(equal(exponent,uvec2(0x7f800000u))))return vec2(0.);
 return clamp(span,vec2(-1.),vec2(1.));
}
mat2 earthFootprint(vec3 rd,vec3 point,float distance,vec3 stretch,out float km){
 float size=max(.001,length(point));
 vec3 normal=point/size,dir=rd*stretch;
 vec2 pixel=2.*uSize/max(vec2(1.),gpuViewportSize)/max(1.e-6,length(vRay));
 vec3 x=projectedStep(modelSpace(uRight)*pixel.x,rd,dir,normal,stretch)*(distance/size);
 vec3 y=projectedStep(modelSpace(uUp)*pixel.y,rd,dir,normal,stretch)*(distance/size);
 km=radius*.001*length(abs(x)+abs(y));
 return mat2(uvStep(normal,x),uvStep(normal,y));
}
vec2 uvFootprint(mat2 gradient){return abs(gradient[0])+abs(gradient[1]);}
vec3 earthNormal(vec3 p){return p*inversesqrt(max(1.e-10,dot(p,p)));}
float earthPow(float x,float y){
 // Specular powers can push the exponent below the normal float range.
 // Values this small make no contribution to Earth radiance.
 float exponent=y*log2(clamp(x,1.e-10,1.));
 return x>0.&&exponent>=-60.?exp2(max(-60.,exponent)):0.;
}
vec4 readEarthMap(sampler2D map,vec2 uv,mat2 gradient){
 // Project both screen axes into the map's texels and use the longer
 // step for trilinear filtering. Stay inside the resident mip chain even
 // when the ray grazes the limb or a plate is still loading.
 vec2 dimensions=vec2(textureSize(map,0));
 vec2 dx=gradient[0]*dimensions,dy=gradient[1]*dimensions;
 float major=max(dot(dx,dx),dot(dy,dy));
 float level=min(.5*log2(max(1.,major)),float(textureQueryLevels(map)-1));
 return textureLod(map,coord(uv),level);
}
#else
#define earthNormal normalize
#define earthPow pow
vec4 readMap(sampler2D map,vec2 uv){
 vec2 a=dFdx(uv),b=dFdy(uv);
 if(abs(a.x)>.5)a.x-=sign(a.x);
 if(abs(b.x)>.5)b.x-=sign(b.x);
 return textureGrad(map,coord(uv),a,b);
}
vec4 readEarthMap(sampler2D map,vec2 uv,mat2 gradient){return readMap(map,uv);}
#endif
float noisePixels(vec2 scale,mat2 gradient){
 #ifdef NATIVE_EARTH
 vec2 texels=uvFootprint(gradient)*scale;
 return max(texels.x,texels.y);
 #else
 return 0.;
 #endif
}
float noise(vec2 p,float pixels){
 #ifdef NATIVE_EARTH
 return textureLod(randomMap,p/256.,log2(max(1.,pixels))).x;
 #else
 return texture2D(randomMap,p/256.).x;
 #endif
}
float fbm(vec2 p,vec2 scale,mat2 gradient){
 mat2 r=mat2(1.63,-1.31,1.31,1.63);
 float pixels=noisePixels(scale,gradient);
 float n=.5*noise(p,pixels);
 p=r*p;pixels*=2.09;n+=.25*noise(p,pixels);
 p=r*p;pixels*=2.09;n+=.14*noise(p,pixels);
 p=r*p;pixels*=2.09;n+=.075*noise(p,pixels);
 return n+.035*noise(r*p,pixels*2.09);
}
#ifndef NATIVE_EARTH
float fbm(vec2 p){return fbm(p,vec2(0.),mat2(0.));}
#endif
float noise3(vec3 p){
 vec3 f=fract(p);vec3 i=floor(p);
 f=f*f*(3.-2.*f);
 vec2 a=i.xy+f.xy+vec2(37.,17.)*i.z;
 return mix(textureLod(randomMap,(a+.5)/256.,0.).x,textureLod(randomMap,(a+vec2(37.5,17.5))/256.,0.).x,f.z);
}
// WEATHER_FIELD
float cloudDetail(vec2 p,float scale,mat2 gradient){
 vec2 frequency=vec2(.0006,.0003),shape=vec2(1.,.52);
 #ifdef NATIVE_EARTH
 float lod=log2(max(1.,noisePixels(scale*frequency*256.,gradient)));
 vec2 warp=textureLod(randomMap,p*frequency,lod).gb;
 #else
 vec2 warp=texture2D(randomMap,p*frequency).gb;
 #endif
 return fbm(p*shape+4.*warp,scale*shape,gradient);
}
vec4 tile(vec2 uv,mat2 gradient,out float strength){
 if(tileWeight<=.001||tileBody!=body){strength=0.;return vec4(0.);}
 vec2 p=uv-tileOrigin;
 p.x=fract(p.x);
 p*=vec2(6.,3.);
 strength=tileWeight*(1.-smoothstep(.41,.498,max(abs(p.x-.5),abs(p.y-.5))));
 #ifdef NATIVE_EARTH
 gradient=mat2(gradient[0]*vec2(6.,3.),gradient[1]*vec2(6.,3.));
 #endif
 vec4 tex=readEarthMap(localTile,p,gradient);
 tex.a=sat((tex.a-.156863)*1.187);
 return tex;
}
float rawCloud(vec2 p,mat2 gradient){
 float w;
 vec4 detailMap=tile(p,gradient,w);
 return mix(readEarthMap(weather,p,gradient).r,detailMap.a,w);
}
float cloud(vec2 p,mat2 gradient){
 float alpha=rawCloud(p,gradient);
 if(!detail){
  float close=1.-smoothstep(270000.,1750000.,altitude);
  if(close<.005)return alpha;
  vec2 scale=vec2(7823.,3947.),q=p*scale;
  float pixels=noisePixels(scale,gradient);
  float cell=noise(q,pixels);
  float tuft=noise(q*4.3+cell*.71,pixels*4.3);
  float ripple=noise(q*13.9+tuft*1.6,pixels*13.9);
  return sat(alpha+(.49*cell+.35*tuft+.25*ripple-.53)*close*smoothstep(.0,.28,alpha));
 }
 float f=cloudDetail(p*26400.,26400.,gradient);
 float cumulus=cloudDetail(p*78200.+f*1.6,78200.,gradient);
 float cells=cloudDetail(p*8700.+f*1.4,8700.,gradient);
 float d=(f-.5)*.81+(cumulus-.52)*.69+(cells-.44)*.63;
 return sat(alpha+d*min(1.,.51+alpha*2.)*smoothstep(.004,.19,alpha)+.17*smoothstep(.64,.81,cumulus)*smoothstep(.4,.69,cells));
}
float layerDist(vec3 dir,float shell){
 float q=dot(eye,dir),a=dot(dir,dir);
 float k=c-shell*(2.+shell);
 #ifdef NATIVE_EARTH
 if(k>=0.&&q>=0.)return -1.;
 #endif
 float disc=q*q-a*k;
 if(disc<=0.)return -1.;
 float r=sqrt(disc);
 return k<0.?(-q+r)/a:k/(-q+r);
}
// Downscale the large-scale night-light intensity into streets and
// neighborhoods. Only the coarse mask is mapped data. The pattern at
// street scale is procedural and attenuates before it begins to alias.
float avenue(vec2 p,float width,vec2 footprint){
 #ifndef NATIVE_EARTH
 footprint=fwidth(p);
 #endif
 vec2 w=vec2(width)+min(vec2(.48),.65*footprint);
 vec2 lamp=(1.-smoothstep(vec2(0.),w,abs(fract(p)-.5)))*width/w;
 return max(lamp.x,lamp.y);
}
vec3 nightDistrict(vec2 uv,vec3 p,float distanceKm,vec3 radiance,mat2 gradient){
 vec2 xy=(uv-.5)*vec2(34280.,-20015.);
 vec2 local=uvmap(earthNormal(p*vec3(1.,1./flatten,1.)))-vec2(.83741667,.6735);
 local*=vec2(34280.,-20015.);
 bool river=dot(local,local)<1230.;
 if(river)xy=local;
 vec2 coarse=textureLod(randomMap,xy*.00121,0.).gb;
 vec2 zone=textureLod(randomMap,xy*.00564,0.).ra;
 vec2 q=xy+(.084+1.285*smoothstep(.6,7.,length(xy)))*(coarse-.5)+.22*(zone-.5);
 #ifdef NATIVE_EARTH
 vec2 pixel=uvFootprint(gradient)*vec2(34280.,20015.);
 #else
 vec2 pixel=vec2(0.);
 #endif
 float block=avenue(q/vec2(.112,.098),.039,pixel/vec2(.112,.098));
 float ring=avenue(q/vec2(.467,.49)+vec2(.143,.366),.026,pixel/vec2(.467,.49));
 float trunk=avenue(mat2(.94,.342,-.342,.94)*(q+.41*zone)/vec2(1.43,1.061),.017,
  (mat2(.94,.342,.342,.94)*pixel)/vec2(1.43,1.061));
 float bypass=avenue((q+.73*coarse+.65*zone)/vec2(3.35,2.4),.011,pixel/vec2(3.35,2.4));
 float spread=1.-smoothstep(97.,384.,distanceKm);
 float belt=textureLod(randomMap,xy*.00041,0.).x;
 float detail=textureLod(randomMap,xy*.046,log2(clamp(.03*distanceKm,1.,16.))).r;
 float housing=.075+.12*detail+.37*block+.58*ring+.73*trunk+.79*bypass;
 float busy=smoothstep(.22,.74,.36*zone.x+.51*coarse.y+.13*detail);
 float regional=.29+.58*coarse.x+.22*belt+.113*detail;
 float density=mix(regional,(.25+.83*busy)*housing,spread);
 if(river){
  float band=abs(q.y+.421+smoothstep(.89,2.22,length(xy))*2.35*(coarse.x-.5));
  density*=mix(.12,1.,smoothstep(.079,.176,band));
 }
 vec3 lights=mix(vec3(1.,.79,.66),vec3(.69,1.08,1.71),smoothstep(.66,.83,zone.y));
 return radiance*lights*density*(1.16+.86*spread);
}
vec3 earth(vec3 dir,vec3 p,vec3 n,vec2 uv,float dist,float mu){
 #ifdef NATIVE_EARTH
 float surfaceKm;
 mat2 surfaceGradient=earthFootprint(dir,p,dist,vec3(1.,flatten,1.),surfaceKm);
 #else
 mat2 surfaceGradient=mat2(0.);
 #endif
 mat2 cloudGradient=surfaceGradient;
 vec3 L=light;
 float daylight=smoothstep(-.105,.27,mu)*sunlit;
 float dusk=1.-smoothstep(-.17,.08,mu);
 vec3 land=readEarthMap(albedo,uv,surfaceGradient).rgb;
 float w;
 vec4 detailMap=tile(uv,surfaceGradient,w);
 land=mix(land,detailMap.rgb,w);
 vec2 mask=readEarthMap(ocean,uv,surfaceGradient).rg;
 float water=smoothstep(.26,.8,mask.r);
 float coast=smoothstep(.002,.059,land.b-land.g)*(1.-smoothstep(.11,.29,land.r));
 float transition=1.-smoothstep(.22,.5,abs(mask.r-.5));
 water=mix(water,coast,w*.41*transition);
 land=mix(land,vec3(.014,.028,.095),water*(1.-smoothstep(.05,.13,land.g))*.83);
 vec3 night=vec3(1.,.56,.205)*earthPow(mask.g,.85)*2.1*dusk;
 vec3 ambient=vec3(.008,.015,.029);
 vec3 base=land*vec3(1.04,1.1,1.14);
 vec3 deep=vec3(.011,.064,.148)+land*vec3(.47,.67,.73);
 deep+=vec3(.005,.023,.034)*(fbm(uv*vec2(460.,230.),vec2(460.,230.),surfaceGradient)-.5);
 base=mix(base,deep,water);
 float f=sat(1.+dot(n,dir));
 float distanceKm=max(0.,dist*radius*.001);
 float near=1.-smoothstep(80.,1600.,distanceKm);
 if(near>.005&&dusk>.001&&mask.g>.003){
  night=mix(night,nightDistrict(uv,p,distanceKm,night,surfaceGradient),near);
 }
 float blendWeather;
 vec2 age=weatherAge(weatherTime/(dayLength*1.14),blendWeather)*1.14;
 float cloudShadow=0.,cover=0.;
 vec3 cloudNormal=n;
 vec2 uvC=uv,uvB=uv;
 vec4 tropical=vec4(0.);
 float other=min(blendWeather,1.-blendWeather);
 float cloudT=layerDist(dir,.00097);
 if(altitude>6050.||cloudT>0.&&cloudT<dist){
  vec3 spot=eye+dir*max(0.,cloudT);
  cloudNormal=earthNormal(spot);
  #ifdef NATIVE_EARTH
  float footprintKm=surfaceKm;
  if(cloudT>0.)cloudGradient=earthFootprint(dir,spot,cloudT,vec3(1.),footprintKm);
  #endif
  vec2 pc=uvmap(cloudNormal);
  vec2 shadow=uvmap(earthNormal(p+L*.00106/max(mu,.14)));
  float timeA=blendWeather>.5?age.y:age.x;
  uvC=earthDrift(pc,timeA);
  vec2 shA=earthDrift(shadow,timeA);
  cover=cloud(uvC,cloudGradient);
  float shade=rawCloud(shA,cloudGradient);
  if(other>.001){
   float timeB=blendWeather>.5?age.x:age.y;
   uvB=earthDrift(pc,timeB);
   cover=mix(cover,cloud(uvB,cloudGradient),other);
   shade=mix(shade,rawCloud(earthDrift(shadow,timeB),cloudGradient),other);
  }
  // Parallax and a fast jet separate filamentary high cloud from the
  // denser deck. Carry its shadow across the ground with it.
  float highT=layerDist(dir,.00187);
  vec2 top=uvmap(earthNormal(eye+dir*max(0.,highT)));
  vec2 high=highDrift(top,timeA);
  float cirrus=rawCloud(high,cloudGradient);
  float thinShade=rawCloud(high+1.87*(shadow-pc),cloudGradient);
  if(other>.001){
   vec2 highB=highDrift(top,blendWeather>.5?age.x:age.y);
   cirrus=mix(cirrus,rawCloud(highB,cloudGradient),other);
   thinShade=mix(thinShade,rawCloud(highB+1.87*(shadow-pc),cloudGradient),other);
  }
  cover=sat(cover+.234*smoothstep(.16,.76,cirrus)*(1.-cover));
  #ifndef NATIVE_EARTH
  float footprintKm=radius*.001*length(fwidth(cloudNormal));
  #endif
  vec3 core=cycloneOffset(pc);
  if(dot(core.xy,core.xy)<1.36){
   tropical=cycloneCloud(core,footprintKm);
   cover=mix(cover,tropical.y,tropical.x);
   vec4 dark=cycloneCloud(cycloneOffset(shadow),footprintKm);
   shade=mix(shade,dark.y,dark.x);
  }
  #if defined(PERILUNE_NATIVE) && WORLD == 0
  // Preserve the photographed deck and move its fine cloud relief in both
  // the visible layer and the projected shadow. The faster tracer is cirrus.
  float weatherDetail=1.-smoothstep(27.,152.,footprintKm);
  vec3 advected=advectedWeather(pc)*weatherDetail;
  cover=advectedCloud(cover,advected.x+.21*advected.y);
  float veil=smoothstep(.14,.66,advected.z)*smoothstep(.03,.38,cirrus);
  cover+=.14*veil*(1.-cover);
  vec3 shadowField=advectedWeather(shadow)*weatherDetail;
  shade=advectedCloud(shade,shadowField.x+.17*shadowField.y);
  thinShade=advectedCloud(thinShade,shadowField.z);
  #endif
  cloudShadow=smoothstep(.03,.67,shade+.114*thinShade);
 }
 vec3 sunColor=mix(vec3(1.,.48,.21),vec3(1.,.99,1.),smoothstep(-.10,.26,mu));
 vec3 h=earthNormal(L-dir);
 float spec=earthPow(sat(dot(n,h)),104.)*.55+earthPow(sat(dot(n,h)),920.)*.50;
 if(detail&&near>.02){
   float chop=fbm(uv*vec2(92000.,46000.),vec2(92000.,46000.),surfaceGradient);
   spec*=.83+.33*chop;
   base*=1.+(chop-.50)*.24*near;
 }
 vec3 surface=(base*(.63+.59*sqrt(sat(mu)))+sunColor*vec3(1.,.89,.71)*spec*water*(.38+f))*daylight*(1.-.68*cloudShadow);
 surface=surface*sunColor+ambient*(1.-daylight)+base*.038+night;
 // Below the orbital deck only the projected shadow is visible. Avoid
 // sampling the high cloud atlas again for light that won't contribute.
 if(altitude>8500.){
  float cloudSun=dot(L,cloudNormal);
  vec2 ld=uvmap(earthNormal(cloudNormal+.0035*L))-uvmap(cloudNormal);
  float ahead=.64*rawCloud(uvC+ld*.4,cloudGradient)+.3*rawCloud(uvC+ld*1.34,cloudGradient);
  if(other>.001)ahead=mix(ahead,.64*rawCloud(uvB+ld*.4,cloudGradient)+.3*rawCloud(uvB+ld*1.34,cloudGradient),other);
  float shading=sat(.71+.94*cover-ahead);
  shading=mix(shading,tropical.z,tropical.x);
  vec3 clouds=mix(vec3(.029,.039,.066),sunColor*(.52+.70*shading)*(.69+.44*sqrt(sat(cloudSun))),sunlit*smoothstep(-.13,.22,cloudSun));
  clouds+=night*.18;
  float density=1.-exp(-3.85*earthPow(max(0.,cover),1.39));
  surface=mix(surface,clouds,density*smoothstep(8500.,27000.,altitude));
 }
 // Saturated blue molecular scattering along increasingly oblique lines of sight.
 float horizon=1.-sat(-dot(n,dir));
 float airMass=1./max(.045,1.-horizon);
 float skyAmount=1.-exp(-.108*airMass*min(1.,distanceKm/20.));
 vec3 scatter=mix(vec3(.156,.409,.81),vec3(.39,.73,1.04),smoothstep(.59,.98,horizon));
 float terminator=smoothstep(-.21,.19,mu)*sunlit;
 scatter=mix(vec3(.011,.026,.057),scatter,terminator);
 scatter+=vec3(.30,.051,.003)*(1.-smoothstep(0.,.16,abs(mu+.052)))*horizon;
 surface=mix(surface,scatter,skyAmount*smoothstep(27000.,98000.,altitude));
 surface+=vec3(.15,.26,.34)*earthPow(horizon,14.)*terminator*smoothstep(27000.,98000.,altitude);
 return surface;
}
#ifndef NATIVE_EARTH
vec3 gasRim(){
 if(mwStorm.z>0.)return sqrt(tint);
 if(giantType==1)return vec3(.919,.799,.632);
 if(giantType==2)return vec3(.603,.934,.957);
 if(giantType==3)return vec3(.372,.718,.992);
 if(giantType==4)return vec3(.551,.49,.63);
 if(giantType==9)return vec3(.354,.741,.876);
 if(giantType==10)return vec3(.315,.506,.985);
 if(giantType==11)return vec3(.984,.728,.451);
 if(giantType>4)return vec3(.799,.547,.432);
 return vec3(.92,.72,.554);
}
vec3 orbitClouds(vec2 uv,vec3 p,float mu,float dist){
 float mixer;
 vec2 age=giantAges(mixer);
 vec2 a=belt(uv,age.x),b=belt(uv,age.y);
 float foot=length(fwidth(normalize(p)));
 vec4 sheet=cloudSheet(a,foot);
 if(mixer>.001)sheet=mix(sheet,cloudSheet(b,foot),mixer);
 #if defined(PERILUNE_NATIVE) && (WORLD == 2 || WORLD == 3)
 float weatherDetail=(giantType==0&&mwStorm.z<=0. ? .68 : .84)*(1.-smoothstep(.007,.032,foot));
 vec3 advected=advectedWeather(uv)*weatherDetail;
 sheet+=vec4(.023*advected.y,.23*advected.x,.34*advected.y,.21*advected.z);
 #endif
 vec3 tex;
 if(giantType==0){
  // The mapped Red Spot is anchored in System III. Rotate the tracer
  // color, rather than interpolating coordinates through the quiet eye.
  bool mapped=textureSize(albedo,0).x>1;
  tex=mapped?mix(readMap(albedo,a).rgb,readMap(albedo,b).rgb,mixer):giantDeck(uv,sheet,mu);
  const vec2 center=vec2(.3697,.3848),scale=vec2(.033,.043);
  vec2 oval=stormOffset(uv,center,scale);
  float r=length(oval);
  float rim=smoothstep(.04,.66,r)*(1.-smoothstep(.82,1.22,r));
  vec2 tracer=turn(-weatherTime/dayLength*1.04719755)*oval;
  vec2 rotating=center+tracer*scale;
  vec3 spot=readMap(albedo,rotating).rgb;
  if(mapped)tex=mix(tex,spot,rim);
  float red=1.-smoothstep(.59,1.06,r+.09*sheet.z);
  tex=mix(tex,vec3(.864,.316,.134)*(1.+.18*sheet.y),red*(mapped?.29:1.));
  tex=redSpotCloud(tex,oval,foot);
  tex=vec3(1.025,.965,.907)*(tex-.5)*1.12+vec3(.517,.489,.452);
  tex*=1.+.136*sheet.y+.106*sheet.z;
 }else tex=giantDeck(uv,sheet,mu);
 #if defined(PERILUNE_NATIVE) && (WORLD == 2 || WORLD == 3)
 if(weatherDetail>.001){
  // A shallow relief term responds to the actual hemisphere light and
  // follows the same advected billows as the cloud-top reflectance.
  vec2 towardSun=uvmap(normalize(normalize(p)+.009*light));
  float sunward=advectedWeather(towardSun).x*weatherDetail;
  float relief=clamp(.24*(advected.x-sunward),-.095,.095)*smoothstep(-.12,.34,mu);
  tex*=1.+.26*advected.x+.09*advected.y+.14*advected.z+relief;
 }
 #endif
 // Smaller turbulent structures emerge on approach. Attenuate each
 // octave as soon as its projected width approaches the sample spacing.
 if(foot<.0026){
  float lat=mix((uv.y-.5)*PI,sheet.x,.109);
  float drift=giantType==3?-153.:giantType==2?-51.:giantType==4||giantType==10?1070.:77.;
  float lon=uv.x-fract(weatherTime*drift/(2.*PI*radius));
  vec3 parcel=vec3(parallelCircle(lon)*cos(lat),lat);
  vec2 detailCloud=turbulentPair(parcel*962.+vec3(sheet.yz,sheet.w)*1.72);
  float detailMask=1.-smoothstep(.00029,.0026,foot);
  float grain=detailCloud.x*.176;
  if(foot<.0004){
   vec2 spikes=turbulentPair(parcel*4380.+2.8*vec3(detailCloud,detailCloud.y));
   grain+=(spikes.y*.221+detailCloud.y*.121)*(1.-smoothstep(.00007,.0004,foot));
   if(foot<.00008){
    vec2 curls=turbulentPair(parcel*17400.+1.9*vec3(spikes,detailCloud.x));
    grain+=(.203*curls.r+.16*curls.g)*(1.-smoothstep(.00001,.00008,foot));
    if(detail&&foot<.000016){
     vec2 knots=turbulentPair(parcel*67400.+2.1*vec3(curls,spikes.x));
     grain+=(.174*knots.g+.103*knots.x)*(1.-smoothstep(.000004,.000016,foot));
    }
   }
  }
  tex*=1.+grain*detailMask*(1.+.55*(1.-smoothstep(.08,.47,dist)));
 }
 return max(vec3(.016),tex);
}
vec3 jupiter(vec3 dir,vec3 p,vec3 n,vec2 uv,float dist,float mu){
 vec3 tex=orbitClouds(uv,p,mu,dist);
 float sun=sunlit*smoothstep(-.128,.175,mu);
 float edge=pow(1.-sat(-dot(n,dir)),2.24);
 float exposureDay=.385+.702*sqrt(sat(mu));
 vec3 col=tex*mix(vec3(.058,.073,.117),vec3(1.026,1.012,1.)*exposureDay,sun);
 // Thermal continuum on hot giants remains visible beyond the terminator.
 if(mwStorm.z>0.){
  // Cold simulated giants can share a jet profile with a young hot
  // giant without sharing its visible thermal emission.
  col+=vec3(.19,.049,.021)*smoothstep(680.,1680.,mwStorm.w)*(1.12-.52*tex.r);
 }else if(giantType==4){
  col=tex*(.46+.46*sun);
  col+=vec3(.198,.057,.024)*sat(mu)*sun;
 }else if(giantType==10){
  col+=vec3(.109,.041,.083)*(1.-.73*sun);
 }else if(giantType>=5&&giantType<=8){
  col+=vec3(.184,.048,.013)*(.47+.23*float(giantType-5))*(1.17-.67*tex.r);
 }
 vec3 rim=gasRim();
 col=mix(col,rim*(.104+.827*sun),edge*.56);
 col+=rim*.24*pow(edge,4.)*sun;
 return col;
}
vec3 rock(vec3 dir,vec3 n,vec2 uv,float dist,float mu){
 vec3 a=readMap(albedo,uv).rgb;
 float near=1.-smoothstep(.2,1.6,dist);
 vec3 east=normalize(vec3(-n.z,0.,n.x)+.000001);
 vec3 north=normalize(vec3(-n.x*n.y,1.-n.y*n.y,-n.z*n.y));
 vec2 texel=vec2(.00024414,.00048828);
 vec2 grad;
 float localW;
 vec4 detailMap=tile(uv,mat2(0.),localW);
 if(body==1){
  vec2 slope=mix(readMap(heightTex,uv).rg,detailMap.rg,localW);
  grad=(slope-vec2(.502))*2.83;
  float albedoValue=mix(dot(a,vec3(.30,.57,.13)),detailMap.b,localW);
  a=vec3(albedoValue)*vec3(.96,.948,.93);
 }else{
  grad=vec2(readMap(albedo,uv+vec2(texel.x,0.)).g-a.g,readMap(albedo,uv+vec2(0.,texel.y)).g-a.g)*.78;
  a=mix(a,detailMap.rgb,localW);
  if(body==3||body==5||body==6)a=max(vec3(.015),(a-.32)*1.23+.32);
 }
 float rockNoise=fbm(uv*vec2(40200.,20100.));
 float terrain=fbm(uv*vec2(7150.,3575.)+rockNoise*.9);
 a*=1.+(terrain-.5)*(.17+near*.5)+(rockNoise-.5)*.31*near;
 vec3 materialN=normalize(n-east*grad.x-north*grad.y);
 if(body==1&&detail){
  float ejecta=fbm(uv*vec2(5450.,2725.));
  a*=.9+.20*ejecta;
 }
 float diff=dot(light,materialN);
 vec3 night=vec3(.072,.086,.124)+artificial*vec3(.10,.12,.17);
 float sun=smoothstep(-.06,.07,mu)*sunlit;
 float lunar=sat(1.68*max(0.,diff)/(max(0.,diff)-min(-.03,dot(dir,n))+.01));
 float term=mix(sqrt(sat(diff)),lunar,body==1?.43:.18);
 if(body==1)term*=1.-.52*smoothstep(.15,.55,length(grad));
 float fresnel=pow(1.-sat(-dot(dir,n)),3.);
 if(body==3){
  a=max(vec3(.015),a-.27)*1.23+min(a,vec3(.27))*.96;
  a=pow(a,vec3(.96))*vec3(1.21,1.19,1.04);
  a=mix(a,vec3(.77,.29,.12),.12*smoothstep(.025,.16,a.r-a.g));
 }
 if(body==4)a=mix(a*vec3(.90,1.05,1.18),a*vec3(1.13,.64,.41),(1.-smoothstep(.23,.56,a.g))*.81);
 if(body==5)a*=vec3(1.06,1.02,.98);
 if(body==6)a*=vec3(1.10,1.015,.945);
 vec3 col=a*(night+(1.14*sun*term)*vec3(1.04,1.,.96));
 #if WORLD == 1
 // Light from the transformed Jupiter enters independently of solar
 // eclipses. The extended disc softens the terminator on the inner moons.
 float facing=dot(n,dawnLight);
 float day=smoothstep(-.13,.14,facing)*sqrt(sat(dot(materialN,dawnLight)*.94+.06));
 col+=dawnColor*a*day;
 #endif
 if(body==3){
   float hot=(1.-smoothstep(.034,.18,a.g))*smoothstep(.49,.68,terrain+rockNoise*.16);
   col+=vec3(1.,.215,.026)*hot;
   col+=vec3(.29,.16,.05)*fresnel*sun*.6;
 }
 return col;
}
#endif
#if WORLD == 3
// EXOPLANET
#elif WORLD == 4
// FRONTIER
#endif
#if VOLUME == 1 && (WORLD == 2 || WORLD == 3)
// JOVIAN_VOLUME
#elif VOLUME == 1 && WORLD == 0
// TERRESTRIAL_VOLUME
#endif
#if RINGED == 1
// RING_FIELD
#endif
void main(){
 clipStars(normalize(vRay));
 vec3 rd=modelSpace(normalize(vRay));
 vec3 dir=rd*vec3(1.,flatten,1.);
 float q=dot(eye,dir),a=dot(dir,dir);
 vec3 angular=vec3(0.);
 float disc=q*q-a*c;
 if(c>1.){
   angular=(moment*vec3(vScreen,1.))/length(vRay);
   disc=a-dot(angular,angular);
 }
 bool hit=disc>=0.&&q<0.&&c>=0.;
 #if RINGED == 1
 vec4 rings=ringView(rd,dir,angular,hit,disc);
 #endif
 bool gas=body==0||body==2||body==7||WORLD==4;
 float stretch=max(.1,giantScale);
 float depth=body==0?8500.:26400.*stretch;
 float top=body==0?106000.:365000.*stretch;
 #if WORLD == 4
 top=airTop;
 #endif
 bool inside=gas&&altitude<top;
 if(!hit&&!gas)discard;
 float closest=sqrt(max(0.,q<0.?1.-disc/a:c+1.));
 float limbHeight=max(0.,(closest-1.)*radius);
 if(!hit&&limbHeight>top){
   #if RINGED == 1
   if(rings.a>0.){gl_FragColor=vec4(rings.rgb*exposure,rings.a);return;}
   #endif
   discard;
 }
 float dist=hit?c/(-q+sqrt(max(0.,disc))):max(0.,-q/a);
 vec3 p=(c>1.&&q<0.)?(cross(dir,angular)-sqrt(max(0.,disc))*dir)/a:eye+dist*dir;
 #if VOLUME == 1 && (WORLD == 2 || WORLD == 3)
 // Below one bar a downward ray no longer intersects the reference
 // ellipsoid in front of the observer. Its closest point to the planet
 // centre can be thousands of km away, even inside a storm cloud.
 if(c<0.)p=eye;
 #endif
 vec3 n=earthNormal(p*vec3(1.,flatten,1.));
 float mu=dot(n,light);
 vec3 shadowPoint=p;
 #if VOLUME == 1 && (WORLD == 2 || WORLD == 3)
 // Sample ring and moon shadows at the local column during immersion.
 shadowPoint=mix(eye,p,smoothstep(9000.,105000.,altitude/stretch));
 #endif
 shadowPoint.y/=flatten;
 sunlit=illumination(shadowPoint);
 #if RINGED == 1
 sunlit*=ringLight(shadowPoint);
 #endif
 vec2 uv=uvmap(earthNormal(p));
 vec3 col=vec3(0.);float alpha=1.;
 if(hit){
   #if WORLD == 3
   col=otherPlanet(rd,p,n,uv,dist,mu);
   #elif WORLD == 4
   col=frontierSurface(rd,p,n,uv,dist,mu);
   #elif defined(NATIVE_EARTH)
   col=earth(rd,p,n,uv,dist,mu);
   #else
   if(body==0)col=earth(rd,p,n,uv,dist,mu);
   else if(body==2)col=jupiter(rd,p,n,uv,dist,mu);
   else col=rock(rd,n,uv,dist,mu);
   #endif
 }else{
   #if WORLD == 4
   vec4 haze=frontierLimb(rd,mu,limbHeight);
   col=haze.rgb;alpha=haze.a;
   #else
   float gasDepth=limbHeight/depth;
   float sun=smoothstep(-.23,.14,mu)*sunlit;
   float grazing=1.-exp(-5.4*exp(-gasDepth*.83));
   vec3 blue=mix(vec3(.015,.088,.29),vec3(.31,.71,1.02),exp(-gasDepth*.34));
   blue+=vec3(.39,.28,.18)*exp(-gasDepth*.84);
   float twilight=1.-smoothstep(.035,.22,abs(mu+.086));
   blue+=vec3(.89,.19,.018)*twilight*exp(-gasDepth*.48);
   #ifdef NATIVE_EARTH
   col=blue*(.072+.92*sun);
   #else
   col=(body==2?gasRim()*(.43+.58*exp(-gasDepth*.82)):blue)*(.072+.92*sun);
   if(body==7)col=mix(vec3(.23,.72,.92),vec3(.99,.74,.34),exp(-gasDepth*.88))*(.2+.8*sun);
   #endif
   alpha=grazing*(.5+.5*sun);
   if(q>0.)alpha*=(1.-smoothstep(0.,top,altitude));
   #endif
 }
 #if VOLUME == 1
 if(inside){
   #if WORLD == 4
   col=frontierAir(rd,col,hit,dist,alpha);
   #else
   float t=body==0?1.-smoothstep(20000.,98000.,altitude):1.-smoothstep(28000.,170000.,altitude/stretch);
   if(!hit)alpha=mix(alpha,1.,t);
   #if WORLD == 2 || WORLD == 3
   if(t>.001||altitude<60000.)col=giantSky(rd,col,hit,dist);
   if(!hit&&altitude>0.){
    // Let stars fade in front of the brightening limb before the
    // volume switches resolution. Preserve the gas's own radiance.
    float day=sunlit*smoothstep(-.21,.18,dot(normalize(eye),light));
    float extinction=(.66+.31*day)*(1.-smoothstep(122000.,290000.,altitude/stretch));
    float veiled=mix(alpha,1.,extinction);
    col*=alpha/max(.00001,veiled);
    alpha=veiled;
   }
   #elif WORLD == 0
   #ifdef NATIVE_EARTH
   // A missing surface under a valid blue sky would look like a patch
   // of featureless haze. Keep the fault visible to the pre-meter scan.
   uvec3 bits=floatBitsToUint(col)&uvec3(0x7f800000u);
   bool missing=any(equal(bits,uvec3(0x7f800000u)))||all(lessThanEqual(col,vec3(2./255.)));
   if(hit&&c>0.&&missing)col=vec3(0.);
   else
   #endif
   if(t>.001||altitude<60000.)col=lowerAir(rd,col,hit,dist);
   if(skyTransmission>0.){
    float trans=skyTransmission*t;
    col/=1.-trans;
    alpha*=1.-trans;
   }
   #endif
   #endif
 }
 #endif
 #if RINGED == 1
 if(rings.a>0.){
   alpha=rings.a+(1.-rings.a)*alpha;
   col=mix(col,rings.rgb,rings.a/alpha);
 }
 #endif
 col*=exposure;
 col+=(hash(gl_FragCoord.xy)-.5)/256.;
 gl_FragColor=vec4(clamp(col,0.,1.),alpha);
}
`,q=`// All lengths are in equatorial radii. The disk, planet, eclipse and
// projected ring shadow share a body-fixed frame and a single depth order.
uniform vec2 ringLimits;
uniform sampler2D ringProfile;

vec3 ringSample(float r,float footprint){
 float width=ringLimits.y-ringLimits.x;
 float u=(r-ringLimits.x)/width;
 float texels=float(textureSize(ringProfile,0).x);
 float lod=log2(max(1.,footprint*texels/width));
 return textureLod(ringProfile,vec2(u,.5),lod).rgb;
}

float ringLight(vec3 point){
 float elevation=abs(light.y);
 float t=-point.y/(light.y<0.?-max(elevation,.00001):max(elevation,.00001));
 float r=length(point.xz+t*light.xz);
 // Penumbra from the finite apparent diameter of the Sun.
 float blur=max(fwidth(r),abs(t)*max(shadowSource.x,.00033)/max(elevation,.005));
 if(t<=0.||r<ringLimits.x||r>ringLimits.y||elevation<.0002)return 1.;
 float opacity=ringSample(r,blur).r;
 float strength=giantType==1?.88:giantType==0?.02:.24;
 return 1.-strength*(1.-pow(max(.0001,1.-opacity),1./max(elevation,.025)));
}

vec4 ringView(vec3 rd,vec3 dir,vec3 angular,bool hit,float disc){
 // Intersect y=0 using the ray moment instead of adding huge opposing
 // coordinates, so a distant telescope view resolves the Cassini Division.
 if(c<=1.)angular=cross(eye,dir);
 float den=abs(dir.y)<1.e-7?1.e-7:dir.y;
 vec3 p=vec3(angular.z,0.,-angular.x)/den;
 float r=length(p);
 float footprint=max(fwidth(r)*.70,1.e-6);
 vec3 L=normalize(light*vec3(1.,flatten,1.));
 float z=-dot(p,L),clearance=length(cross(p,L));
 float pen=max(fwidth(clearance),max(.00042,shadowSource.x)*max(0.,z));
 if(eye.y*dir.y>=0.||r<ringLimits.x||r>ringLimits.y||c<=0.)return vec4(0.);
 // The first visible ellipsoid root has dot(point,dir) = -sqrt(disc).
 if(hit&&dot(p,dir)>=-sqrt(max(0.,disc)))return vec4(0.);
 vec3 band=ringSample(r,footprint);
 if(band.r<.0001)return vec4(0.);
 float lit=z<=0.?1.:smoothstep(1.-pen,1.+pen,clearance);
 lit*=illumination(p);
 float oblique=1./max(.045,abs(rd.y));
 float alpha=1.-pow(max(.001,1.-band.r),oblique);
 float phase=dot(rd,light);
 float forwardScatter=pow(max(0.,phase),12.);
 float litSide=step(0.,light.y*eye.y);
 float sunAngle=sqrt(abs(light.y));
 // Ice reflects strongly on the sunward face. Backlighting reveals
 // tenuous bands through the dense, much darker inner B ring.
 float reflected=(.61+.42*sunAngle)*(.81-.19*phase);
 float transmittedLight=(.15+.62*(1.-band.r))*(.84+.60*forwardScatter);
 float shade=mix(transmittedLight,reflected,litSide);
 vec3 tint=mix(vec3(.82,.88,1.),vec3(1.05,.94,.79),band.b);
 vec3 col=tint*(.16+.86*band.g)*(.066+lit*shade);
 if(giantType==0)alpha*=.26+.54*forwardScatter;
 if(giantType==3)alpha*=.53+.33*forwardScatter;
 // Fade the unresolved sheet as local ice chunks take over.
 if(giantType==1)alpha*=smoothstep(77.,640.,length(p-eye)*radius);
 alpha*=smoothstep(24000.,230000.,altitude);
 return vec4(col,alpha);
}
`,J=`// The integrator supplies the local pressure and temperature. Distances
// below are km divided by the ratio of this planet's scale height to that
// of Jupiter. Solar and thermal terms are display-referred approximations.
uniform float storm;
uniform float airTemperature;
uniform float windPhase;
uniform float airSweep;

// Polygonal channels, with each successive scale deflecting the leader by
// less. Their position only changes between events, never between frames.
float kink(float t,float seed){
 vec2 p=vec2(t*6.,seed);
 float v=textureLod(randomMap,p/256.,0.).r-.5;
 v+=.45*(textureLod(randomMap,(p*3.4+seed)/256.,0.).g-.5);
 v+=.19*(textureLod(randomMap,(p*12.+seed)/256.,0.).b-.5);
 return v;
}
float lineDistance(vec2 p,vec2 a,vec2 b){
 vec2 d=b-a;
 return length(p-a-d*sat(dot(p-a,d)/dot(d,d)));
}
float trunk(float t,float seed){return .31*kink(t,seed)+.16*(t-.5);}
float forkDistance(vec2 p,float seed){
 p.y=.5-p.y;
 // Project onto a segment instead of testing horizontal distance at a
 // single height. Even the steepest bends remain connected on mobile.
 float t=clamp(floor(p.y*96.),0.,95.)/96.;
 float u=t+1./96.;
 float closest=lineDistance(p,vec2(trunk(t,seed),t),vec2(trunk(u,seed),u));
 // Subordinate branches share the exact trunk position at their roots.
 for(int i=0;i<3;i++){
  float side=i==1?-1.:1.;
  float root=(17.+17.*float(i))/96.;
  float span=.245+.055*float(i);
  float q=clamp(floor((p.y-root)*32./span),0.,31.)/32.;
  float r=q+1./32.,key=seed+7.*float(i+1);
  float origin=trunk(root,seed);
  vec2 a=vec2(origin+side*q*(.278+.187*kink(q,key)),root+q*span);
  vec2 b=vec2(origin+side*r*(.278+.187*kink(r,key)),root+r*span);
  closest=min(closest,lineDistance(p,a,b)*(1.72+q*2.7)+q*q*.011);
 }
 return closest;
}
// One storm complex in each sector. Resolve the channel in an upright
// plane inside the cloud volume. The marcher separately integrates light
// from this discharge and attenuates the core through foreground cloud.
vec4 discharge(vec3 ray,float z,float bars,out float strikeDepth){
 float event=floor(time/4.5);
 float interval=2.*PI/5.;
 // Stagger the storm belts so the first active cell is within the narrow
 // portrait descent view. The aligned poles in the survey systems give
 // those descents a shared initial bearing, even across weather types.
 // Turning away still leaves the bolt fixed in the sky.
 bool aligned=axisY.y>.9999;
 float phase=giantType==1||giantType==2?.59:.467;
 if(aligned)phase=giantType==5?.146:.057;
 float az=atan(ray.y,ray.x+1.e-7)+mod(phase+.91*event,2.*PI);
 float sector=floor(az/interval+.5);
 vec3 seed=textureLod(randomMap,vec2(mod(sector,5.)*37.4,event*13.8+float(giantType)*37.9)/256.,0.).rgb;
 float angle=az-sector*interval+.19*(seed.x-.5);
 float weight=1.-smoothstep(.325,.498,abs(az/interval-sector));
 float lateral=sin(angle)*length(ray.xy);
 float radial=max(.01,cos(angle)*length(ray.xy));
 float depth=mix(8.,23.,seed.x);
 float lift=clamp(-z*.008-.104,-.54,.15)+.37*(seed.y-.5);
 strikeDepth=depth/radial;
 vec2 p=(vec2(lateral,ray.z)/radial-vec2(0.,lift))/(.51+.27*seed.z);
 p=turn(1.03*(seed.z-.5))*p;
 p.x*=seed.y>.5?1.:-1.;
 float glow=exp(-2.65*sq(p.x)-1.12*sq(p.y));
 float spark=0.;
 if(abs(p.x)<.65&&abs(p.y)<.64&&bars<115.){
  // Several survey worlds share a cloud profile. Use the local scale
  // height to give the flash independent branches on each one.
  float d=forkDistance(p,seed.y*253.4+(aligned?giantScale*37.:0.));
  float taper=1.-smoothstep(.26,.53,abs(p.y));
  // A core, an ionized sheath and a diffuse bloom. The sharp component
  // decays more quickly than the surrounding luminous vapor.
  spark=(2.06*exp(-d*492.)+.71*exp(-d*138.)+.21*exp(-d*29.))*taper*storm;
  spark*=1.-smoothstep(27.,115.,bars);
 }
 return vec4(spark,glow,depth,weight*mix(.61,1.,seed.z));
}
// Use the same highlight response for clear, tangent and cloudy paths.
// Switching tone curves at the top shell draws an artificial horizon.
vec3 columnResponse(vec3 color){
 float peak=max(color.r,max(color.g,color.b));
 return color/(1.+.82*max(0.,peak-.792));
}
vec3 giantSky(vec3 rd,vec3 distant,bool hit,float dist){
 float stretch=max(.1,giantScale);
 float altitudeKm=altitude*.001/stretch;
 float entry=1.-smoothstep(28.,170.,altitudeKm);
 if(entry<.002)return distant;
 vec3 n=normalize(eye*vec3(1.,1./flatten,1.));
 vec3 east=normalize(vec3(-n.z,.000001,n.x)),north=normalize(cross(east,n));
 vec3 ray=vec3(dot(rd,east),dot(rd,north),dot(rd,n));
 vec3 lamp=vec3(dot(light,east),dot(light,north),dot(light,n));
 float vy=clamp(ray.z,-1.,1.);
 float sunElevation=lamp.z;
 float day=smoothstep(-.19,.24,sunElevation)*sunlit;
 float forward=sat(dot(rd,light));
 #if WORLD == 3
  float companion=sat(dot(rd,secondLight));
  float secondDay=smoothstep(-.19,.24,dot(n,secondLight))*suns.y;
  day=clamp(day*suns.x+secondDay,0.,1.15);
 #endif
 float bars=pressure*.00001;
 float twilight=1.-sat(abs(sunElevation)*2.);
 float horizon=1.-abs(vy);
 float optical=exp(-max(0.,bars-.18)*.312);
 float deep=smoothstep(3.,28.,bars);
 float abyss=smoothstep(25.,245.,bars);
 float loft=smoothstep(3.,92.,altitudeKm);
 // The methane-rich planets absorb red light in their high haze. On hot
 // giants emission from deeper, hotter gas is visible through cloud gaps.
 vec3 upper=vec3(.132,.223,.384),haze=vec3(.796,.495,.28);
 vec3 highIce=vec3(.997,.895,.766),middle=vec3(.874,.496,.276),lower=vec3(.607,.573,.626);
 if(giantType==0){
  vec2 oval=stormOffset(uvmap(normalize(eye)),vec2(.3697,.3848),vec2(.033,.043));
  float spot=1.-smoothstep(.41,.89,length(oval));
  float stain=spot*(1.-smoothstep(.85,3.8,bars));
  highIce=mix(highIce,vec3(1.,.571,.343),stain);
  middle=mix(middle,vec3(.842,.348,.206),stain);
  haze=mix(haze,vec3(.862,.356,.173),stain);
 }
 if(giantType==1||giantType==11){
  haze=vec3(.85,.634,.365);
  upper=vec3(.227,.335,.411);
  highIce=vec3(1.,.959,.804);middle=vec3(.891,.684,.438);lower=vec3(.647,.572,.451);
  if(giantType==11){haze*=vec3(1.,.74,.53);middle*=vec3(1.,.8,.59);}
 }else if(giantType==2||giantType==3||giantType==10){
  haze=giantType==2?vec3(.31,.761,.834):giantType==3?vec3(.147,.401,.818):vec3(.082,.201,.671);
  upper=haze*vec3(.21,.41,.69);
  highIce=mix(haze,vec3(1.),.78);middle=mix(haze,vec3(.54,.656,.741),.29);lower=vec3(.36,.421,.591);
 }else if(giantType==9){
  upper=vec3(.039,.149,.27);haze=vec3(.188,.561,.646);
  highIce=vec3(.772,.957,.939);middle=vec3(.966,.661,.355);lower=vec3(.341,.49,.727);
 }else if(giantType>=4){
  upper=vec3(.205,.118,.218);haze=vec3(.735,.316,.145);
  highIce=vec3(.954,.721,.554);middle=vec3(.78,.371,.211);lower=vec3(.486,.226,.199);
  if(giantType==5){
   highIce=vec3(.882,.81,.738);middle=vec3(.56,.415,.346);haze=vec3(.527,.349,.295);
  }else if(giantType==6){
   highIce=vec3(1.,.823,.568);middle=vec3(.796,.449,.25);haze=vec3(.825,.432,.191);
  }else if(giantType==7){
   highIce*=vec3(.86,.81,1.33);haze*=vec3(.89,.82,1.55);
  }
 }
 if(mwStorm.z>0.){
  vec3 dye=sqrt(tint);
  haze=mix(haze,dye,.46);
  middle=mix(middle,dye,.51);
  highIce=mix(highIce,mix(dye,vec3(1.),.62),.44);
 }
 // Carry the orbital weather's chromaticity into the upper cloud.
 // Fade before the one-bar intersection collapses at the observer.
 float weatherBias=0.;
 if(hit&&altitudeKm>3.){
  float transfer=smoothstep(3.,39.,altitudeKm)*smoothstep(.02,.31,-vy)*sat(day);
  float value=dot(distant,vec3(.265,.618,.117));
  vec3 chroma=clamp(distant/max(.036,value),vec3(.39),vec3(1.53));
  highIce*=mix(vec3(1.),chroma,.62*transfer);
  middle*=mix(vec3(1.),chroma,.32*transfer);
  weatherBias=.063*transfer*(value-.51);
 }
 #ifdef PERILUNE_NATIVE
 vec3 advected=advectedWeather(uvmap(normalize(eye)));
 float cloudTop=1.-smoothstep(1.7,11.,bars);
 weatherBias+=.059*cloudTop*(advected.x+.28*advected.y);
 highIce*=1.+.078*cloudTop*advected.z;
 #endif
 // Approximate thermal color after camera adaptation. The hot giants'
 // extrapolated deep temperatures are particularly uncertain.
 float heat=smoothstep(690.,2080.,airTemperature);
 vec3 thermal=mix(vec3(.64,.103,.024),vec3(.84,.376,.159),smoothstep(1690.,3180.,airTemperature));
 thermal=mix(thermal,vec3(.839,.759,.649),smoothstep(2890.,6230.,airTemperature));
 thermal=mix(thermal,vec3(.546,.66,.874),smoothstep(6220.,15100.,airTemperature));
 vec3 emitted=heat*thermal;
 float illumination=(.106+.904*day)*(.136+.864*optical);
 vec3 low=mix(haze,middle*.73,smoothstep(.35,2.4,bars));
 vec3 sky=mix(mix(upper,low*.58,1.-loft),mix(low,highIce,loft),1.-smoothstep(-.21,.86,vy));
 sky+=pow(horizon,4.)*highIce*.22+pow(forward,17.)*highIce*.38;
 #if WORLD == 3
  sky+=vec3(.97,.68,.36)*(suns.x*pow(forward,280.)+suns.y*pow(companion,410.));
  sky+=vec3(1.,.28,.074)*pow(companion,26.)*secondDay*2.;
 #endif
 sky+=twilight*pow(horizon,2.)*vec3(.22,.063,.024);
 sky=sky*illumination;
 sky=mix(sky,vec3(.016,.022,.038)+.029*lower*day,deep);
 sky=sky*(1.-.55*abyss)+emitted;
 if(hit&&altitudeKm>7.){
  float farLayer=smoothstep(7.,102.,altitudeKm)*(1.-smoothstep(85.,560.,dist*radius*.001/stretch));
  farLayer*=smoothstep(.01,.17,-vy);
  sky=mix(sky,distant,farLayer*.76);
 }
 // Map the measured pressure onto a reference hydrogen adiabat. This
 // places the opacity maxima at roughly 0.6, 2 and 6 bar on Jupiter. The
 // exact condensation depths on distant giants are unconstrained.
 float equivalent=92.4*(1.-pow(max(.0001,bars),.285714));
 float z=mix(altitudeKm,equivalent,smoothstep(.04,.44,bars));
 float span=radius*.001/stretch;
 float start=0.;
 if(z>43.){
  // Intersect the top of the cloud shell, including planetary curvature.
  float fall=span*vy;
  float det=fall*fall-2.*span*(z-43.);
  if(vy>=0.||det<=0.)return mix(distant,columnResponse(sky),entry);
  start=2.*(z-43.)/(-vy+sqrt(det)/span);
  if(start>610.)return mix(distant,columnResponse(sky),entry);
 }
 // Carry the 3D pattern around the spin axis in physical flight time.
 // Rotation avoids a discontinuity at the longitude seam. Working in a
 // nearby copy of the periodic field keeps fractional texels precise.
 mat2 spin=turn(-windPhase);
 vec3 upwind=n;upwind.xz=spin*upwind.xz;
 vec3 cloudRay=rd+(.68*vy)*n;cloudRay.xz=spin*cloudRay.xz;
 vec3 skyLight=light+.68*sunElevation*n;skyLight.xz=spin*skyLight.xz;
 vec3 world=upwind*(span+1.68*altitudeKm);
 vec3 cloudOrigin=fract(world/131.);
 vec3 cellOrigin=mod(world*.017,256.);
 vec3 sunStep=skyLight*(5.6/131.);
 vec4 jitter=textureLod(rayOffsets,gl_FragCoord.xy/64.,0.)-.5;
 float limit=mix(74.,151.,loft)*(1.-.72*abyss);
 // Match the texture footprint to the air crossed in one displayed
 // frame. The volume spans 131 normalized km. A lower-resolution field
 // covers the initial frames while the 96-cell texture is in transit.
 float cellMip=log2(max(.001,airSweep)*float(textureSize(droplets,0).x)/131.);
 float mainMip=clamp(cellMip-.39,0.,2.2);
 float foamMip=clamp(cellMip+1.6,0.,2.6);
 float fineMip=clamp(cellMip+4.08,0.,4.);
 float lampCone=.49+.94*(1.-smoothstep(-.76,.49,vy));
 float vapor=giantType==4?smoothstep(1990.,2960.,airTemperature)*sat(day):0.;
 float strikeDepth=0.;
 vec4 bolt=vec4(0.);
 if(storm>.001)bolt=discharge(ray,z,bars,strikeDepth);
 float flash=storm*bolt.w;
 vec3 cold=mix(vec3(.445,.659,1.),gasRim(),.23);
 float depth=0.,obscured=0.;
 vec3 scattered=vec3(0.);
 float forwardScatter=pow(forward,11.);
 // Upper convection cells rise through several cloud decks. Their broad
 // sunlit shoulders stay coherent through the fine, fast-moving filaments
 // as the camera drops. Anchor them in the rotating atmosphere and let
 // them fade into the optically thick lower column.
 float crown=0.,wall=0.;
 float convection=smoothstep(.072,.44,bars)*(1.-smoothstep(3.2,9.,bars));
 if(convection>.001){
  vec3 viewLine=rd-.28*vy*n;viewLine.xz=spin*viewLine.xz;
  vec3 bank=fract(upwind*((span+.14*altitudeKm)/113.))+viewLine*.54;
  vec2 cap=textureLod(droplets,bank,.16).rg;
  vec2 rim=textureLod(droplets,bank+.061*skyLight,.37).rg;
  vec2 fold=textureLod(droplets,bank.yzx*3.+vec3(.11*cap.r,.07*cap.g,.21),.36).rg;
  crown=convection*(cap.r-.46);
  float relief=.78*(cap.r-rim.r)+.54*(cap.g-rim.g)+.54*(fold.r-.46)+.34*(fold.g-.45);
  wall=convection*relief*inversesqrt(1.+3.4*relief*relief);
 }
 int count=detail?32:17;
 for(int i=0;i<32;i++){
  if(i>=count||depth>.992)break;
  // Integrate optical depth front-to-back, with smaller, jittered steps
  // near the observer and early termination when visibility is exhausted.
  // Nearest filaments cover several pixels and need little jitter.
  // Jitter the sample location, keeping its integrated length fixed.
  float center=(float(i)+.5)/float(count);
  float spread=mix(.061,.368,smoothstep(.031,.71,center))*(1.-.32*abyss);
  float t=center+jitter[i&3]*spread/float(count);
  float stepKm=(.23+1.54*center)*limit/float(count);
  float len=start+t*(.23+.77*t)*limit;
  float h=z+vy*len+.5*len*len*(1.-vy*vy)/span;
  if(h>44.)continue;
  vec3 coord=cellOrigin+cloudRay*len*.017;
  float cells=noise3(coord);
  vec3 ridge=coord*2.+cells*.85+vec3(.07,.43,.69);
  float pockets=noise3(ridge);
  vec3 cu=cloudOrigin+cloudRay*(len/131.)+.051*vec3(pockets,cells,pockets-cells);
  vec2 lobes=textureLod(droplets,cu,mainMip).rg;
  float wisps=detail?noise3(coord*6.+vec3(pockets*.91+simTime*.0014)):lobes.g;
  float foam=detail?textureLod(droplets,cu.yzx*4.+vec3(.024*lobes.r,.001*simTime,0.),clamp(log2(1.+len*.006),foamMip,3.)).g:lobes.g;
  float mass=.30*cells+.175*pockets+.069*wisps+.257*lobes.r+.137*lobes.g+.062*foam+weatherBias+.081*crown;
  #ifdef PERILUNE_NATIVE
  // Body-fixed billows break up the cloud banks without moving their
  // pressure levels. Filter with the same motion footprint as the vapour.
  float nativeWeight=(1.-smoothstep(23.,139.,len))*(1.-.49*abyss);
  vec3 nativeCoord=cu*1.73+vec3(.31,.17,.43);
  float nativeMip=clamp(max(mainMip,log2(max(1.,stepKm*.69))),0.,4.);
  vec4 billows=textureLod(nativeCloudVolume,nativeCoord,nativeMip);
  float erosion=.20*(billows.r-.5)-.138*(billows.g-.5)+.043*(billows.b-.5);
  mass+=nativeWeight*erosion*(1.-.39*smoothstep(.57,.76,mass));
  #endif
  // Fine, turbulent cavities still cross the field of view while the
  // observer is completely immersed in an otherwise opaque plume.
  float scud=0.;
  if(len<18.){
   vec3 drift=vec3(.001*simTime,.08*lobes.r,.063*foam);
   vec2 grains=textureLod(droplets,cu.zxy*23.+drift,max(fineMip,.073*len)).rg-.5;
   scud=(grains.x+.45*grains.y)*(1.-smoothstep(8.,18.,len));
   mass+=scud*(.192+.097*deep);
  }
  float top=h-26.*(cells-.5)-10.*(pockets-.5)-8.*(lobes.r-.5)-2.*(lobes.g-.5)-14.*crown;
  #ifdef PERILUNE_NATIVE
  top-=nativeWeight*(5.2*(billows.r-.5)+1.4*(billows.b-.5));
  #endif
  float high=1.-smoothstep(3.,16.,abs(top-13.));
  float mid=1.-smoothstep(5.,18.,abs(top+20.));
  float lowCloud=1.-smoothstep(9.,31.,abs(top+61.));
  float waterDeck=0.;
  float cirrus=0.;
  float downdraft=1.-smoothstep(-117.,-62.,h);
  if(giantType==1){
   mid=1.-smoothstep(7.,23.,abs(top+29.));
   lowCloud=1.-smoothstep(14.,35.,abs(top+89.));
   downdraft=1.-smoothstep(-151.,-87.,h);
  }else if(giantType==2||giantType==3){
   // A high methane deck above more widely separated condensate layers.
   high=1.-smoothstep(5.,16.,abs(top-6.));
   if(giantType==3&&h>4.&&h<39.){
    // Thin methane ice streaks aloft, elongated around the rotation
    // axis. The upper flow slides laterally over the lower cloud banks.
    vec3 stream=cu+vec3(simTime*.0036,.003*foam,simTime*.0012);
    vec2 frost=textureLod(droplets,stream*vec3(1.,11.,1.),0.).rg;
    float ridge=h-21.-7.3*(pockets-.5)-4.*(cells-.5);
    cirrus=(1.-smoothstep(1.6,8.7,abs(ridge)))*smoothstep(.41,.72,.68*frost.x+.32*frost.y);
    high=max(high,cirrus);
    mass+=.137*cirrus;
   }
   mid=1.-smoothstep(15.,43.,abs(top+62.));
   lowCloud=1.-smoothstep(28.,71.,abs(top+176.));
   // A broad modeled water cloud between about 110 and 350 bar.
   // Only the nearby folds are visible in the hull's scattered light.
   waterDeck=1.-smoothstep(26.,76.,abs(top+327.));
   downdraft=1.-smoothstep(-292.,-182.,h);
  }else if(giantType==9){
   high=1.-smoothstep(3.,16.,abs(top-16.));
   mid=1.-smoothstep(6.,21.,abs(top+27.));
   lowCloud=1.-smoothstep(12.,38.,abs(top+79.));
  }
  if(giantType==10&&h>2.&&h<44.){
   // Wind-stretched mineral haze on the cobalt hot giant.
   vec3 drift=cu*vec3(1.,9.,1.)+vec3(.002*simTime,.037*foam,-.00089*simTime);
   float line=textureLod(droplets,drift,0.).r;
   float veil=smoothstep(.22,.75,line)*(1.-smoothstep(6.,19.,abs(top-23.)));
   high=max(high,.83*veil);
   mass+=.071*veil;
  }
  float tower=high+.88*mid+1.09*lowCloud;
  tower+=smoothstep(.48,.79,cells)*smoothstep(-98.,-63.,h)*(1.-smoothstep(-19.,19.,h))*.65;
  // Below the last discrete cloud base the optically thick column is
  // represented by irregular convective plumes, without a solid surface.
  tower=mix(tower,.69+.57*pockets,downdraft)+.74*waterDeck;
  float particle=sat((mass-.484)*8.5)*tower*(1.-.54*vapor);
  float fog=(.004+.013*smoothstep(-26.,36.,-h)+.019*downdraft+.111*abyss)*(1.-smoothstep(21.,43.,h));
  float tau=stepKm*(.249*particle+fog*(.27+mass));
  if(tau<.001)continue;
  float shade=noise3(coord+skyLight*.106);
  vec2 ahead=textureLod(droplets,cu+sunStep,mainMip).rg;
  float extinction=detail?textureLod(droplets,cu+sunStep*2.79,max(mainMip,1.)).r:ahead.r;
  float softShadow=exp(-max(0.,.77*ahead.r+.23*extinction-.27)*2.46*tower);
  float lit=sat(.49+1.25*(cells-shade)+.38*(wisps-.5)+.19*(foam-.5)+.71*scud
    +1.19*(lobes.r-ahead.r)+.41*(lobes.g-ahead.g)+.022*(h-top)+.85*wall);
  #ifdef PERILUNE_NATIVE
  if(nativeWeight>.008&&particle>.008){
   vec4 sunward=textureLod(nativeCloudVolume,nativeCoord+1.5*sunStep,nativeMip+.25);
   float relief=.81*(billows.r-sunward.r)-.42*(billows.g-sunward.g);
   softShadow*=1.-.42*nativeWeight*smoothstep(.49,.85,.68*sunward.r+.32*sunward.a);
   lit=sat(lit+nativeWeight*(relief+.24*(billows.b-.5)));
  }
  #endif
  vec3 particles=mix(highIce,middle,sat(mid));
  particles+=vec3(.141,.136,.096)*cirrus;
  particles=mix(particles,lower,sat(lowCloud+downdraft));
  particles=mix(particles,vec3(.445,.647,.765),.73*waterDeck);
  #if WORLD == 3
   float side=noise3(coord+secondLight*.18);
   particles+=vec3(1.,.31,.1)*secondDay*sat(2.9*(cells-side));
  #endif
  float scatter=.105+(.29+.70*lit+.224*forwardScatter)*softShadow+.23*lit+.082*smoothstep(.15,.80,cells);
  particles*=scatter*(1.+.47*scud)*mix(vec3(.601,.713,.84),vec3(1.),smoothstep(.08,.75,lit));
  particles+=highIce*.19*exp(-particle*3.4)*lit;
  if(detail&&particle>.02&&depth<.90){
   vec3 filament=cu*8.+vec3(.007*foam,.043*lobes.g,simTime*.00093);
   vec2 rim=textureLod(droplets,filament,max(foamMip,smoothstep(92.,244.,len)*1.95)).rg;
   particles*=1.+.62*(rim.r-.5)+.31*(rim.g-.5);
   tau*=.57+.86*rim.g;
  }
  float sunlightAtHeight=exp(-max(0.,6.-h)*.0196);
  float direct=(.092+.915*day)*sunlightAtHeight;
  // Eye adaptation preserves faint forms after direct light has gone.
  float scatteredLight=(.092+.147*day)*(1.-sunlightAtHeight)*(1.-.72*abyss);
  vec3 source=mix(haze*.67,particles,sat(particle*5.))*(direct+scatteredLight);
  source*=1.+.52*wall;
  float cavity=.93*scud+.55*(foam-.5)+.64*(lit-.5)-.38*sat(particle);
  source+=emitted*(.19+1.18*smoothstep(-.53,.274,cavity));
  // At night and below the sunlit decks the ship's lamps reveal a
  // little nearby structure. The rest of the sky stays dark.
  float localFill=max(deep,.48*(1.-day)*smoothstep(.04,.55,bars));
  float lampGlow=localFill*(1.-.835*heat)*lampCone*exp(-len*(.101+.071*abyss));
  source+=vec3(.136,.194,.277)*lampGlow
    *(.445+.942*lit+.87*scud)*(.68+.69*sat(particle))*(1.+.53*waterDeck);
  // Screen-space grain would be pinned to the camera. Use the same
  // advected, metre-scaled droplets for light leaking around a fold.
  float curl=smoothstep(-.28,.25,scud+.37*(lobes.g-.5)+.23*(foam-.5));
  source*=1.+(.53+deep*.45)*(curl-.5)*(1.-smoothstep(5.,18.,len));
  source=mix(source,sky,1.-exp(-len*.00268));
  if(flash>.001){
   float glow=bolt.y*exp(-sq((len-bolt.z)/(9.+bolt.z*.65)));
   source+=cold*flash*(.061+glow*1.08)*(.22+.89*lit+.31*mass+.46*scud);
  }
  float weight=(1.-depth)*(1.-exp(-tau));
  depth+=weight;scattered+=weight*source;
  if(len<strikeDepth)obscured=depth;
 }
 vec3 result=columnResponse(sky*(1.-depth)+scattered);
 if(flash>.001){
  float through=pow(max(0.,1.-obscured),.416);
  result+=flash*(vec3(.862,.926,1.)*bolt.x*through+cold*(.029+.153*bolt.y*through));
 }
 return mix(distant,mix(result,columnResponse(sky),smoothstep(351.,604.,start)),entry);
}
`,Y=`// Single scattering on a curved Earth in km. The sunward integral (including
// the Earth's shadow) is tabulated offline, the viewing path is integrated
// here. Ground texture and the rest of the sky are display-referred.
uniform sampler2D solarDepth;
uniform float launchWeather;
float skyTransmission=0.;
vec3 transparency(float h,float mu){
 vec2 uv=vec2(.5+.5*sign(mu)*sqrt(abs(mu)),sqrt(clamp(h/106.,0.,1.)));
 vec3 s=textureLod(solarDepth,(uv*vec2(383.,95.)+.5)/vec2(384.,96.),0.).rgb;
 return s*s;
}
vec3 skyRadiance(vec3 rd,vec3 n,vec3 underside,float h,float elev,float path,bool hit){
 const vec3 R=vec3(.005802,.013558,.0331);
 const vec3 O=vec3(.000650,.001881,.000085);
 const float M=.003996;
 float ca=clamp(dot(rd,light),-1.,1.);
 float sunH=dot(n,light);
 float day=smoothstep(-.125,.13,sunH)*sunlit;
 float phaseR=.0596831*(1.+ca*ca);
 float phaseM=.0286479/pow(max(.04,1.64-1.6*ca),1.5);
 float rv=6371.+h;
 float halfB=rv*elev;
 float stop=sqrt(max(0.,halfB*halfB+(106.-h)*(12848.+h)))-halfB;
 if(hit)stop=min(stop,path);
 // More samples near the dense end of the path. Midpoint integration and
 // per-band transmittance keep the near-horizon color stable at altitude.
 float bias=clamp(elev*8.,-1.,1.)*.92;
 int steps=detail?13:8;
 vec3 through=vec3(1.);
 vec3 sky=vec3(0.);
 float last=0.;
 for(int i=1;i<=13;i++){
  if(i>steps)break;
  float u=float(i)/float(steps);
  float limit=stop*u*(1.-bias*(1.-u));
  float t=.5*(last+limit);
  float ds=limit-last;
  last=limit;
  float r=sqrt(max(1.,rv*rv+t*(2.*halfB+t)));
  float alt=max(0.,r-6371.);
  float solar=clamp((rv*sunH+t*ca)/r,-1.,1.);
  float air=exp(-alt*.125),dust=exp(-alt/1.2);
  float ozone=max(0.,1.-abs(alt-25.)/15.);
  vec3 ray=R*air;
  vec3 ext=ray+.008396*dust+ozone*O;
  vec3 attenuation=exp(-.5*ds*ext);
  vec3 incoming=transparency(alt,solar)*sunlit;
  vec3 diffuse=vec3(.009,.013,.024)*day;
  vec3 lightScat=incoming*(phaseR*ray+M*phaseM*dust)+diffuse*(ray+M*dust);
  through*=attenuation;
  sky+=ds*through*lightScat;
  through*=attenuation;
 }
 sky*=vec3(12.6,13.8,15.2);
 if(!hit){
  // Transmit the catalogue and distant Moon along clear nocturnal rays.
  // Sky radiance remains in the foreground. Weather below can occlude it.
  skyTransmission=.82*through.g*(1.-smoothstep(-.19,-.045,sunH));
  float bend=bendAir(rv/6371.,halfB/6371.);
  vec3 incomingRay=normalize(rd-(n-elev*rd)*(bend/max(.01,sqrt(max(0.,1.-elev*elev)))));
  float disk=1.-smoothstep(.0041,.0051,length(incomingRay-light));
  sky+=vec3(1.,.925,.8)*sunlit*through*(disk*7.5+.25*earthPow(max(0.,ca),280.));
 }
 vec3 result=(1.-exp(-sky));
 if(hit)result+=underside*underside*through;
 float airglow=exp(-abs(elev)*6.)*(1.-day);
 result+=vec3(.00021,.00058,.0013)*(1.-through)+vec3(.00046,.00174,.0023)*airglow;
 return sqrt(max(vec3(0.),result));
}

// LAUNCH_SITE
vec3 lowerAir(vec3 rd,vec3 color,bool hit,float dist){
 vec3 n=normalize(eye*vec3(1.,1./flatten,1.));
 float v=clamp(dot(rd,n),-1.,1.);
 float day=smoothstep(-.12,.20,dot(n,light))*sunlit;
 float altitudeKm=max(0.,altitude*.001);
 float path=dist*radius*.001;
 float blend=1.-smoothstep(27.,98.,altitudeKm);
 if(blend<.002)return color;
 vec3 sky=skyRadiance(rd,n,color,altitudeKm,v,path,hit);
 if(launchWeather>.5)return mix(color,coastalAir(rd,n,sky,altitudeKm,v,path,hit),blend);
 float nearCloud=1.-smoothstep(9.,29.,altitudeKm);
 if(nearCloud<.002||v>=0.&&altitudeKm>14.)return mix(color,sky,blend);
 // Integrate a weather-dependent layer with small cumulus features and
 // self-shading. Coordinates are body-fixed to avoid sliding over the ground.
 vec3 base=n*(radius*.001+altitudeKm);
 float cloudMix;
 vec2 cloudAges=weatherAge(weatherTime/(dayLength*1.14),cloudMix)*1.14;
 vec2 cloudPos=uvmap(n);
 vec3 vortexHere=cycloneOffset(cloudPos);
 bool tropical=dot(vortexHere.xy,vortexHere.xy)<1.86;
 float ceiling=tropical?14.:10.;
 if(v>=0.&&altitudeKm>ceiling)return mix(color,sky,blend);
 float weatherHere=mix(textureLod(weather,earthDrift(cloudPos,cloudAges.x),0.).x,textureLod(weather,earthDrift(cloudPos,cloudAges.y),0.).x,cloudMix);
 float start=max(0.,v>.011?(.49-altitudeKm)/v:(altitudeKm-ceiling)/max(-v,.02));
 float stop=min(hit?path:145.,start+min(130.,ceiling/max(abs(v),.075)));
 if(v<-.035)stop=min(stop,(altitudeKm-.4)/-v+1.);
 if(v>.01)stop=min(stop,(ceiling-altitudeKm)/v);
 vec3 east=normalize(vec3(-n.z,.000001,n.x));
 vec3 north=normalize(cross(east,n));
 vec2 across=vec2(dot(east,rd),dot(north,rd))/cycloneKm;
 if(tropical&&dot(vortexHere.xy,vortexHere.xy)<.0016){
  // Step across the eyewall rather than spending most of the samples
  // in the clear column overhead or the opaque rainbands behind it.
  float a=dot(across,across),b=dot(across,vortexHere.xy);
  float c=dot(vortexHere.xy,vortexHere.xy)-.0009;
  float enter=(-b+sqrt(max(.0,b*b-a*c)))/max(.0000001,a);
  if(c<0.)start=max(start,enter);
  stop=min(stop,start+33.);
 }
 if(stop<start+.001)return mix(color,sky,blend);
 vec4 jitter=textureLod(rayOffsets,gl_FragCoord.xy/64.,0.)-.5;
 float alpha=0.;vec3 cloudcol=vec3(0.);
 int samples=detail?25:15;
 // Long slant paths reveal discrete layers if the same set of planes
 // intersects each cloud. Spend the extra taps on that narrow band.
 if(stop-start>47.)samples+=detail?5:3;
 float stepKm=(stop-start)/float(samples);
 vec4 tropicalField=vec4(0.);
 if(tropical){
  tropicalField=cycloneCloud(vortexHere,1.);
  weatherHere=mix(weatherHere,tropicalField.y,tropicalField.x);
 }
 #ifdef PERILUNE_NATIVE
 vec3 advected=advectedWeather(cloudPos);
 weatherHere=advectedCloud(weatherHere,advected.x+.24*advected.y);
 #endif
 vec3 wind=east*earthJet(asin(clamp(n.y,-1.,1.)))*.001;
 // The global cover above follows the orbital time-lapse. Carry nearby
 // droplets with the physical wind so they move continuously past the ship.
 float skyTime=simTime*.001;
 vec3 drift=wind*simTime;
 for(int i=0;i<30;i++){
   if(i>=samples||alpha>.987)break;
   // Concentrate the steps near the camera on a long horizon ray.
   float shift=fract(jitter[i&3]+float(i)*.618034)-.5;
   float phase=(float(i)+.5+mix(.28,.52,smoothstep(.64,3.8,stepKm))*shift)/float(samples);
   float weight=.72*smoothstep(14.,106.,stop-start)*(1.-smoothstep(2.,11.,altitudeKm));
   float t=start+(stop-start)*phase*(1.+weight*(phase-1.));
   float width=stepKm*(1.+weight*(2.*phase-1.));
   float h=altitudeKm+v*t+(.5/6371.)*t*t*(1.-v*v);
   if(h<.49||h>ceiling)continue;
   float wall=0.,eyeClear=1.;
   if(tropical){
    float r=length(vortexHere.xy+t*across);
    wall=exp(-sq((r-.071-h*.0017)/.046));
    eyeClear=smoothstep(.03,.065,r);
   }
   vec3 pp=(base+rd*t-drift)*.16;
   pp.y+=.19*sin(skyTime*1.4+pp.x*.42);
   float cell=noise3(pp*.44);
   float mass=noise3(pp*1.12+cell*.61);
   float bubble=noise3(pp*3.48+mass*1.9+vec3(skyTime*.5,skyTime*1.5,0.));
   vec3 cu=pp*.251+vec3(.047*mass,.024*bubble,.02*cell);
   vec2 plumes=textureLod(droplets,cu,clamp((width-.92)*.27,0.,1.75)).rg;
   float fibers=detail?textureLod(droplets,cu.zxy*4.+.061*bubble,clamp(t*.022,0.,3.)).g:plumes.g;
   float chaos=.398*cell+.21*mass+.098*bubble+.169*plumes.r+.085*plumes.g+.04*fibers;
   float top=2.1+6.*smoothstep(.29,.82,cell)+2.4*(mass-.48);
   top+=1.17*(plumes.r-.5)+.83*(plumes.g-.5);
   #ifdef PERILUNE_NATIVE
   float nativeWeight=1.-smoothstep(27.,116.,t);
   vec3 nativeCoord=1.48*cu+vec3(.37,.13,.61);
   float nativeMip=clamp(log2(max(1.,width*2.7)),0.,4.);
   vec4 billows=textureLod(nativeCloudVolume,nativeCoord,nativeMip);
   chaos+=nativeWeight*(.148*(billows.r-.5)-.123*(billows.g-.5)+.067*(billows.b-.5));
   top+=nativeWeight*(1.12*(billows.r-.5)+.39*(billows.b-.5));
   #endif
   float baseCloud=.96+(bubble-.45)*.38;
   if(tropical){
    top=mix(top,11.7+3.4*(bubble-.45)+4.*(cell-.5),wall);
    baseCloud-=.42*wall;
   }
   float layer=smoothstep(baseCloud,baseCloud+.72,h)*(1.-smoothstep(top-1.31,top+.58,h));
   float density=layer*eyeClear*sat((chaos-.558+.15*weatherHere+.18*wall)*7.1);
   if(density<.001)continue;
   float occluder=noise3(pp*.44+light*.174);
   float occludingMass=noise3(pp*1.12+cell*.61+light*.37);
   vec2 shadow=textureLod(droplets,cu+light*.063,0.).rg;
   #ifdef NATIVE_EARTH
   float relativeHeight=h/max(.49,top);
   #else
   float relativeHeight=h/top;
   #endif
   float shade=sat(.50+1.24*(cell-occluder)+1.05*(mass-occludingMass)+.22*(bubble-.5)+.49*(relativeHeight-.61)
    +.79*(plumes.r-shadow.r)+.23*(plumes.g-shadow.g)+.14*(fibers-.5));
   #ifdef PERILUNE_NATIVE
   if(nativeWeight>.008){
    vec4 sunward=textureLod(nativeCloudVolume,nativeCoord+.088*light,nativeMip+.21);
    float relief=.81*(billows.r-sunward.r)-.39*(billows.g-sunward.g);
    float bounced=.19*(.5-sunward.a)*billows.g;
    shade=sat(shade+nativeWeight*(relief+bounced-.17*(sunward.a-.5)+.09*(billows.b-.5)));
   }
   #endif
   vec3 paint=mix(vec3(.257,.326,.403),vec3(1.,.983,.95),shade);
   float curling=detail?fibers:plumes.g;
   float backlight=earthPow(sat(dot(light,rd)),9.);
   paint+=vec3(.166,.144,.123)*backlight*smoothstep(.56,.96,shade);
   paint*=.86+.262*curling;
   paint=mix(paint,vec3(.761,.839,.94),1.-exp(-t*.016));
   paint*=.052+.99*day;
   paint+=vec3(.09,.052,.022)*exp(-abs(dot(light,n))*6.)*shade;
   float opacity=(1.-alpha)*(1.-exp(-density*width*1.47));
   cloudcol+=opacity*paint;alpha+=opacity;
 }
 skyTransmission*=1.-alpha*nearCloud;
 sky=sky*(1.-alpha*nearCloud)+cloudcol*nearCloud;
 return mix(color,sky,blend);
}
`,X=`// In the ascent scenario the pilot has selected a fair-weather window.
// Follow individual shallow cumuli over the rotating coastal plain. All
// camera and sample positions use local east, south, height in kilometres.
uniform vec3 launchSite; // east, south and seconds since release
vec3 coastalAir(vec3 rd,vec3 up,vec3 sky,float h,float v,float path,bool hit){
 if(h>=23.)return sky;
 vec3 east=normalize(vec3(-up.z,1.e-7,up.x));
 vec3 south=cross(east,up);
 vec3 ray=vec3(dot(rd,east),dot(rd,south),v);
 vec3 sun=vec3(dot(light,east),dot(light,south),dot(light,up));
 float day=smoothstep(-.088,.14,sun.z)*sunlit;
 float dusk=1.-smoothstep(.045,.41,sun.z);
 float forward=pow(max(0.,dot(rd,light)),8.);
 vec3 low=vec3(.83,.88,.938)*day+vec3(.018,.026,.049);
 low*=mix(vec3(1.),vec3(1.35,.86,.625),dusk);
 float marine=exp(-19.*abs(v))*exp(-.235*h);
 // Coastal aerosols veil a band just above the waterline.
 sky=mix(sky,low,.54*marine);
 if(h>4.8&&v>=0.||h<1.01&&v<=0.)return sky;
 float a=max(0.,v>=0.?(1.-h)/max(.002,v+.004):(h-4.8)/max(.01,-v));
 float b=v>=0.?(4.8-h)/max(.002,v):(h-.96)/max(.001,-v);
 b=min(b,hit?path:90.);
 if(b<=a)return sky;
 float now=launchSite.z;
 vec2 wind=vec2(4.87,-1.23)*now*.001;
 float side=smoothstep(-.2,.7,dot(sun,ray));
 float trans=1.;
 vec3 lit=vec3(0.);
 float lengthKm=b-a;
 int steps=detail?28:18;
 if(lengthKm>16.)steps+=6;
 float stride=lengthKm/float(steps);
 vec4 jitter=textureLod(rayOffsets,gl_FragCoord.xy/64.,0.)-.5;
 float m=.54*smoothstep(7.,32.,lengthKm);
 for(int j=0;j<34;j++){
  if(j>=steps||trans<.012)break;
  // Integration planes are fine near the observer, with sub-pixel jitter
  // to soften the shallow diagonal rays that graze a cloud base.
  float fj=float(j);
  float q=(fj+.5+.49*jitter[j&3])/float(steps);
  float d=a+lengthKm*q*(1.+m*(q-1.));
  float z=h+d*v+d*d*(1.-v*v)*.00007848;
  if(z<1.01||z>4.8)continue;
  vec2 ground=launchSite.xy+ray.xy*d;
  vec2 xy=ground-wind-vec2(.24*z,.084*sin(z*1.6));
  vec3 p=vec3(xy,z)+vec3(3.21,6.51,-1.47);
  float area=noise3(vec3(p.xy*.108,.17));
  float mass=noise3(p*.383+vec3(.23*area,.46*area,-now*.001));
  vec3 uv=p*.116+mass*.039;
  vec2 loft=textureLod(droplets,uv,clamp(stride*.39-.27,0.,1.5)).rg;
  float cushion=.44*area+.32*mass+.24*loft.x;
  float base=1.36+.32*(mass-.5)+.19*(loft.g-.5);
  float lid=base+.23+3.01*smoothstep(.42,.78,cushion);
  float rise=smoothstep(base-.23,base+.24,z);
  float cap=1.-smoothstep(lid-.46,lid+.19,z);
  float runway=smoothstep(1.75,4.7,length(ground));
  float weight=rise*cap*runway;
  if(weight<.003||cushion<.354)continue;
  vec2 wisps=textureLod(droplets,p.yzx*.46+loft.x*.056+now*.00023,clamp(d*.042-.48,0.,2.8)).rg;
  float body=cushion+.129*(loft.y-.5)+dot(vec2(.119,.078),wisps-.5);
  float density=weight*smoothstep(.496,.649,body);
  if(density<.001)continue;
  float high=smoothstep(base,lid+.01,z);
  // Probe the sun-facing side at two scales. Broken edges are bright and
  // the lower central mass reflects the diffuse blue of the nearby sky.
  vec2 cover=textureLod(droplets,uv+sun*.048,.5).rg;
  float nearShade=sat(body*1.4+dot(cover-loft,vec2(.88,.16))-.34);
  float deep=noise3(p*.383+sun*.51+vec3(.23*area,.46*area,-now*.001));
  float shadow=sat(.46+nearShade*.81+(deep-mass)*1.31-.53*high-.18*rise);
  vec3 paint=mix(vec3(1.055,1.036,.993),vec3(.394,.488,.614),shadow);
  paint*=.86+.25*high+.085*wisps.y;
  paint+=vec3(.32,.259,.166)*forward*pow(1.-shadow,2.)+.047*side;
  paint*=mix(vec3(1.),vec3(1.28,.764,.567),dusk);
  paint=paint*day+vec3(.018,.025,.048)*(1.-day);
  float haze=1.-exp(-.021*d);
  paint=mix(paint,mix(low,sky,.42),haze);
  float width=stride*(1.+m*(2.*q-1.));
  float alpha=trans*(1.-exp(-density*width*2.15));
  lit+=paint*alpha;
  trans-=alpha;
 }
 float fade=1.-smoothstep(8.,23.,h);
 skyTransmission*=mix(1.,trans,fade);
 return mix(sky,lit+trans*sky,fade);
}
`,Z=`// The three companions of Gargantua. Each has its own material, relief and
// storm-tracer map. A wide, warm source represents the luminous disk.
uniform int frontierType;
uniform float airTop;
uniform float tidePhase;
uniform vec3 tideAxis;
uniform vec2 tideForm;
#define TIDAL (frontierType == 1)
#define GLACIAL (frontierType == 2)

vec3 mistColor(){
 return TIDAL?vec3(.54,.77,.94):GLACIAL?vec3(.77,.861,.925):vec3(.955,.765,.59);
}
vec3 skyColor(){
 return TIDAL?vec3(.094,.373,.647):GLACIAL?vec3(.212,.379,.549):vec3(.295,.47,.68);
}
float daylight(float mu){
 // A disk of appreciable angular size gives the inner planet long twilights.
 float r=TIDAL?.35:GLACIAL?.16:.11;
 return smoothstep(-r,r*.88,mu);
}
vec3 illuminant(float mu){
 return mix(vec3(1.,.51,.255),vec3(1.02,.98,.955),smoothstep(-.19,.25,mu));
}
vec4 frontierLimb(vec3 rd,float mu,float height){
 float depth=height/(TIDAL?7950.:GLACIAL?6780.:8850.);
 float day=daylight(mu+.065);
 float dusk=exp(-abs(mu+.076)*8.);
 float bloom=pow(sat(dot(rd,light)),3.);
 vec3 sky=mix(skyColor(),mistColor(),exp(-depth*.58));
 sky*=.046+.95*day;
 sky+=vec3(.94,.32,.066)*dusk*exp(-depth*.39);
 sky+=vec3(.76,.37,.18)*day*bloom*exp(-depth*.62);
 float optical=1.-exp(-5.4*exp(-depth*.96));
 return vec4(sky,optical*(.67+.33*day));
}

// Advect the storm field in longitude and latitude. Fade between overlapping
// parcel lifetimes so features never accumulate an arbitrary amount of shear.
vec2 windUV(vec2 uv,float age){
 float phi=PI*(uv.y-.5),lon=2.*PI*uv.x,t=weatherTime/dayLength;
 float belt=TIDAL?sin(phi*9.):GLACIAL?cos(13.*phi):cos(7.*phi);
 float speed=TIDAL?.152:GLACIAL?.084:.046;
 vec2 jet=vec2(speed*(.7*belt+.31*cos(phi*24.)),.023*cos(2.*lon+phi*2.+t));
 vec2 q=uv-jet*age;
 q.y+=.0016*cos(18.*phi+lon+t*1.7);
 q.x+=.0031*sin(6.*phi+2.*lon+t*.6);
 q=vortex(q,vec2(.159,.653),vec2(.05,.088),-age*3.1);
 q=vortex(q,vec2(.734,.356),vec2(.06,.099),age*2.7);
 return q;
}
float tracer(vec2 q){
 float a=readMap(albedo,q).b;
 float sharp=1.-smoothstep(.035,.48,length(fwidth(q*900.)));
 if(sharp>.001){
  vec2 field=q*vec2(4600.,2300.);
  float cell=fbm(field);
  float small=fbm(field*5.2+vec2(cell*3.1,-cell*2.3));
  a+=sharp*((cell-.5)*.49+(small-.5)*.27);
 }
 return sat(a);
}
float cover(vec2 uv,vec2 age,float blend){
 float a=tracer(windUV(uv,age.x));
 if(blend>.001)a=mix(a,tracer(windUV(uv,age.y)),blend);
 return smoothstep(TIDAL?.22:GLACIAL?.31:.46,TIDAL?.938:GLACIAL?.9:.985,a);
}
vec3 frontierSurface(vec3 dir,vec3 p,vec3 n,vec2 uv,float dist,float mu){
 float km=dist*radius*.001;
 float local=1.-smoothstep(80.,1600.,km);
 float day=daylight(mu);
 float grazing=1.-sat(-dot(n,dir));
 vec3 base=readMap(albedo,uv).rgb;
 vec3 east=normalize(vec3(-n.z,.000001,n.x)),north=normalize(cross(east,n));
 vec3 warm=illuminant(mu);
 vec3 stone;
 vec2 plane=uv*vec2(2.,1.);
 float medium=fbm(plane*3730.+base.g*.57);
 float micro=fbm(plane*31600.+vec2(1.,.54)*medium*2.6);
 float dust=(medium-.5)*.22+(micro-.5)*.26;
 vec2 texel=1./vec2(textureSize(albedo,0));
 float height=base.g+.095*dust;
 float pigment=base.r+dust;
 if(TIDAL){
  float green=smoothstep(.22,.91,pigment);
  stone=mix(vec3(.006,.053,.162),vec3(.015,.315,.413),green*.81);
  stone+=vec3(.024,.068,.054)*height;
  float foam=0.;
  // The travelling ridges use the same phase as the local water mesh.
  float phase=dot(n*radius,tideAxis)+tidePhase;
  float crest=.5+.5*cos(phase);
  float resolved=(1.-smoothstep(.24,1.66,fwidth(phase)))*(1.-smoothstep(42.,340.,km));
  vec3 gradient=tideAxis*tideForm.x*.5*tideForm.y*sin(phase)*pow(crest,tideForm.y-1.);
  vec3 choppy=(.019*(micro-.5)*east+.028*(medium-.5)*north);
  vec3 wave=normalize(n+resolved*(gradient-n*dot(n,gradient)+choppy));
  float glint=sat(dot(wave,normalize(light-dir)));
  float sheen=pow(glint,26.)*.37+pow(glint,268.)*.46+pow(glint,1320.)*.8;
  foam=pow(crest,tideForm.y*4.)*resolved*smoothstep(.21,.76,micro);
  stone=mix(stone,vec3(.54,.79,.87),foam*.49);
  stone*=.11+day*(.59+.47*sqrt(sat(dot(wave,light))));
  stone+=vec3(1.,.835,.61)*day*sheen*(.51+.91*grazing)*(.42+.64*height+.35*dust);
  stone+=skyColor()*(.029+.28*pow(grazing,4.))*(.1+.9*day);
 }else{
  // Resolve changing mountain shadows with a finite-difference normal on
  // the crustal map. Terrain detail near the surface uses the radar mesh.
  vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
  float sx=readMap(albedo,uv+dx).g-readMap(albedo,uv-dx).g;
  float sy=readMap(albedo,uv+dy).g-readMap(albedo,uv-dy).g;
  float ridge=length(vec2(sx,sy));
  vec3 normal=normalize(n-(east*sx+north*sy)*(GLACIAL?2.45:2.96));
  float direct=sat(dot(normal,light));
  if(GLACIAL){
   float ice=smoothstep(.108,.79,.58*pigment+.29*height+.14*medium);
   stone=mix(vec3(.019,.084,.144),vec3(.275,.472,.561),smoothstep(.032,.42,pigment));
   stone=mix(stone,vec3(.817,.891,.921),ice);
   stone=mix(stone,vec3(.14,.211,.277),.73*smoothstep(.17,.48,ridge));
   stone+=vec3(.12,.157,.18)*(micro-.46)*local;
   stone+=vec3(.15,.19,.25)*pow(sat(dot(normal,normalize(light-dir))),112.)*(1.-ice);
  }else{
   float shade=smoothstep(.12,.77,pigment);
   stone=mix(vec3(.185,.092,.073),vec3(.65,.296,.143),shade);
   stone=mix(stone,vec3(.927,.73,.507),smoothstep(.51,.89,pigment));
   stone=mix(stone,vec3(.339,.142,.082),.59*smoothstep(.18,.48,ridge));
   float strata=sin(height*99.+7.2*medium);
   stone*=.94+.08*strata+.19*micro;
   float salt=smoothstep(.66,.93,1.-height)*smoothstep(.53,.87,pigment);
   stone=mix(stone,vec3(.94,.874,.736),salt*.71);
  }
  float cavity=1.-.44*smoothstep(.117,.44,ridge);
  vec3 ambient=skyColor()*(.09+.23*day);
  stone*=cavity*(ambient+day*(.34+.87*sqrt(direct))*warm);
 }
 // Trace the cloud layer slightly above the surface for limb separation.
 // A second ray offset towards the disk casts soft shadows on the ground.
 float mixing;
 vec2 ages=weatherAge(weatherTime/dayLength,mixing);
 float shell=(GLACIAL?8600.:TIDAL?5900.:7100.)/radius;
 float tCloud=layerDist(dir,shell);
 vec3 cloudN=normalize(eye+dir*(tCloud>0.?tCloud:dist));
 vec2 uvC=uvmap(cloudN);
 float cloud=cover(uvC,ages,mixing);
 vec2 uvS=uvmap(normalize(p+light*(shell/max(.22,mu))));
 float shade=cover(uvS,ages,mixing);
 vec2 toward=uvmap(normalize(cloudN+light*.005));
 float slope=cloud-cover(toward,ages,mixing);
 float cloudDay=daylight(dot(light,cloudN)+.044);
 float high=readMap(albedo,uvC-vec2(weatherTime*1.42e-6,.035)).b;
 float cirrus=smoothstep(.42,.91,high)*smoothstep(.43,.72,medium);
 vec3 cloudColor;
 float density;
 if(GLACIAL){
  // Separate the moving bright fronts from the darker glacial basins.
  // The inclined disk illuminates the banks from above and one side.
  float face=sat(.54+1.14*slope+.33*cloud+.24*(micro-.5));
  cloudColor=mix(vec3(.28,.413,.567),vec3(.956,.966,.963),face);
  cloudColor*=.056+cloudDay*(.77+.31*sqrt(sat(mu)))*warm;
  density=smoothstep(.068,.83,cloud)*.957;
 }else{
  float shading=sat(.51+slope*.81+cloud*.29+.27*(medium-.5));
  vec3 cold=mix(vec3(.25,.36,.484),vec3(.996,.984,.973),shading);
  cloudColor=(TIDAL?cold:cold*vec3(1.07,.914,.78));
  cloudColor*=.056+cloudDay*(.73+.47*sqrt(sat(mu)))*warm;
  density=(1.-exp(-2.87*pow(cloud,1.46)))*(TIDAL?1.:.62);
 }
 float lofty=smoothstep(5300.,19100.,altitude);
 stone*=1.-.55*shade*lofty;
 stone=mix(stone,cloudColor,density*lofty);
 stone=mix(stone,vec3(.835,.89,.939)*(.057+.96*cloudDay),cirrus*(GLACIAL?.32:.23)*lofty);
 // Diffuse atmospheric radiance comes from the same warm extended disk.
 float optical=1.-exp(-(GLACIAL?.124:TIDAL?.115:.093)*min(1.,km/17.)/max(.052,1.-grazing));
 vec3 air=mix(skyColor(),mistColor(),smoothstep(.64,1.,grazing));
 air*=.065+.93*daylight(mu+.05);
 air+=vec3(.61,.248,.057)*exp(-9.*abs(mu+.09))*grazing;
 air+=vec3(.11,.18,.23)*pow(grazing,11.)*day*(GLACIAL?smoothstep(18000.,88000.,altitude):1.);
 return mix(stone,air,optical);
}
#if VOLUME == 1
// Mann's elevated ice banks. The cloud fields follow the rotating planet,
// with a slow zonal drift. All distances in this integral are in km.
vec2 shelfMap(vec3 foot){
 return vec2(foot.x+.44*foot.y,foot.z+.23*foot.y);
}
// Signed depth of the core. The underside follows the local vertical.
// Streaks hang beneath the main deck, extending below the inversion.
float iceField(vec3 p,float r,float weatherHere,out float mist){
 float z=length(p)-r;
 vec3 foot=p*(r/(r+z));
 vec2 q=shelfMap(foot);
 vec2 bank=textureLod(droplets,foot*.011,0.).rg;
 vec4 tier=textureLod(randomMap,(q*.195+bank.g*.57)/256.,0.);
 vec4 finger=textureLod(randomMap,(q*vec2(.83,.58)+tier.rg*.92)/256.,0.);
 float cloud=.34*bank.r+.21*bank.g+.32*tier.r+.13*tier.g+.12*(weatherHere-.5);
 vec2 shear=vec2(.51,-.36)*max(0.,z-4.6);
 vec4 shard=textureLod(randomMap,(q*vec2(2.83,1.65)+finger.rb*1.14+shear)/256.,0.);
 float neck=bank.g*.29+tier.a*.39+finger.r*.32;
 float pendant=.69*(1.-abs(2.*finger.b-1.))+.31*shard.g;
 float reach=sat(1.92*neck-.38);
 float upper=7.05+2.39*tier.b+.88*bank.g+1.06*finger.g+.58*shard.a;
 float lower=6.78-2.87*reach-1.31*pendant-.58*finger.g-.38*shard.b;
 float face=(cloud-.563)*13.+.46*(z-5.8)+.81*(finger.r-.5)+.47*(shard.a-.5);
 float depth=min(min(z-lower,upper-z),face);
 // Diffuse crystals surround the denser threshold. Narrow virga fall
 // through the inversion and thin strata pass between isolated banks.
 float edge=smoothstep(-1.43,.17,depth);
 float fine=smoothstep(-2.31,.0,depth)*(.22+.78*shard.r);
 float stratum=abs(z-6.2-(bank.g-.5)*2.87-(tier.b-.5)*1.33);
 float veil=(1.-smoothstep(.19,1.83,stratum))*(.31+.69*finger.a);
 float plumes=abs(z-4.37-(tier.g-.5)*1.13-(bank.g-.5)*.81);
 float thread=(1.-smoothstep(.03,.93,plumes))*smoothstep(.27,.83,finger.b);
 mist=.14*edge+.23*fine+.145*veil+.203*thread;
 return depth;
}
float iceDepth(vec3 p,float r,float weatherHere){
 float mist;
 return iceField(p,r,weatherHere,mist);
}
vec4 iceBanks(vec3 rd,float h,float r,float nearKm,float farKm,
              float weatherHere,float day,float dusk){
 mat2 drift=turn(-weatherTime*(.014/r));
 vec3 origin=normalize(eye)*(r+h),sun=light;
 origin.xz=drift*origin.xz;
 rd.xz=drift*rd.xz;
 sun.xz=drift*sun.xz;
 float cs=sat(dot(rd,sun));
 float glow=pow(cs,4.)*.36+pow(cs,20.)*.52;
 vec3 haze=mistColor()+vec3(.16,.104,.045)*glow;
 // Integrate thin mist with actual segment lengths, taking smaller steps
 // at the steep walls. Stop when the ray reaches the first dense bank.
 int steps=detail?29:19;
 float optical=0.,distanceKm=nearKm,last=nearKm,depth=-2.,hazeHere=0.,edge=0.;
 float fogScale=.391-.216*smoothstep(.78,.97,cs);
 for(int i=0;i<29;i++){
  if(i>=steps||distanceKm>=farKm)break;
  depth=iceField(origin+rd*distanceKm,r,weatherHere,edge);
  if(depth>0.)break;
  optical+=(edge+hazeHere)*.5*(distanceKm-last);
  hazeHere=edge;
  last=distanceKm;
  distanceKm+=max((detail?.206:.32)+distanceKm*.023,-depth*.51);
 }
 if(depth>0.&&distanceKm>last){
  // Refine the last interval for a stable, sub-step edge as the pilot
  // passes from one side of the layer to the other. Retain the full
  // length from the last mist sample for the final optical integral.
  float lo=last,t=distanceKm;
  for(int j=0;j<5;j++){
   float mid=.5*(lo+t);
   if(iceDepth(origin+rd*mid,r,weatherHere)>0.)t=mid;
   else lo=mid;
  }
  distanceKm=t;
  optical+=(edge+hazeHere)*.5*(distanceKm-last);
 }
 float transmission=exp(-optical*fogScale);
 vec3 crystal=vec3(.66,.764,.854)+vec3(.228,.177,.125)*glow;
 vec3 paint=crystal*(1.-transmission);
 float opacity=1.-transmission;
 if(depth>0.){
  // Sample towards the disk at two scales for light leaking around
  // ridges, then probe ahead to retain some transmission at thin edges.
  vec3 p=origin+rd*distanceKm;
  float z=length(p)-r;
  vec3 up=p/(r+z);
  vec2 q=shelfMap(up*r);
  float nearShade=iceDepth(p+sun*.38,r,weatherHere);
  float farShade=iceDepth(p+sun*2.15,r,weatherHere);
  float local=sat(.49-nearShade*1.12);
  float thickness=iceDepth(p+rd*.79,r,weatherHere);
  float frostDepth=smoothstep(-.39,.33,thickness);
  float penumbra=sat(.44-farShade*.33);
  float scatter=sat((z-2.45)*.106);
  vec2 frost=textureLod(droplets,p*.093,0.).rg;
  vec4 veil=textureLod(randomMap,(q*vec2(2.15,4.7)+vec2(.57,.023)*z+frost)/256.,0.);
  vec4 grain=textureLod(randomMap,(q*vec2(9.8,17.)+vec2(.39,.75)*z+veil.rg*1.41)/256.,.35);
  float fluting=1.-abs(veil.a*2.-1.);
  float fineScale=clamp(distanceKm*.07-.34,0.,2.);
  vec4 thread=textureLod(randomMap,(q*vec2(34.8,56.7)+vec2(3.2,.37)*z+1.17*grain.rb)/256.,fineScale);
  float vane=abs(thread.b*2.-1.);
  float rime=textureLod(droplets,p*.65+frost.r*.082,fineScale).g;
  float rim=frost.g*.42+veil.r*.23+grain.g*.12+fluting*.11+.12*rime;
  float diffuse=sat(.38*local+.43*penumbra+.28*scatter+.63*(rim-.46));
  vec3 col=mix(vec3(.056,.118,.185),vec3(.61,.745,.809),diffuse);
  col+=vec3(.353,.259,.196)*(diffuse*diffuse+glow*.42*penumbra);
  col+=vec3(.092,.116,.127)*(vane-.52)*(.31+.63*grain.r);
  col+=vec3(.37,.4,.452)*((frost.r-.5)*.49+(veil.r-.5)*.23+(grain.b-.5)*.18);
  col+=vec3(.18,.185,.193)*(rime-.5)/(1.+.45*distanceKm);
  col=mix(crystal,col,.671+.329*frostDepth);
  col=mix(col,haze,1.-exp(-distanceKm*.024));
  col=mix(crystal,col,smoothstep(.02,1.54,distanceKm));
  float weight=transmission*(.39+.607*frostDepth);
  paint+=col*weight;
  opacity+=weight;
 }
 paint*=.052+.99*day;
 paint+=dusk*vec3(.32,.147,.041)*opacity;
 return vec4(paint,opacity);
}
// Curved near-surface rays retain a view of the distant sky through a
// translucent atmosphere. Trace a separate body-fixed moving cloud deck.
vec3 frontierAir(vec3 rd,vec3 col,bool hit,float dist,inout float alpha){
 float r=radius*.001,h=max(.001,altitude*.001),stop=dist*r;
 vec3 n=normalize(eye);
 float vertical=dot(n,rd),sunEl=dot(n,light),ca=sat(dot(rd,light));
 float day=daylight(sunEl+.076),dusk=exp(-abs(sunEl+.052)*6.);
 float veil=exp(-h/(GLACIAL?6.75:TIDAL?8.:9.4));
 float horizon=exp(-abs(vertical)*5.5);
 float amount=1.-smoothstep(18.,39.,h);
 if(GLACIAL&&!hit){
  // The horizon is depressed below the local horizontal in flight.
  // Opaque air at the limb hides background stars. Shorter paths retain
  // a direct view of the disk through gaps in the ice.
  float elevation=max(0.,vertical+sqrt(2.*h/r));
  float horizonAir=exp(-4.3*elevation);
  vec3 high=mix(vec3(.069,.156,.262),vec3(.258,.432,.589),sqrt(veil));
  vec3 sky=mix(high,mistColor(),horizonAir);
  sky*=.056+.936*day;
  sky+=vec3(.91,.303,.064)*dusk*horizonAir*(.25+.75*ca);
  sky+=vec3(.393,.241,.124)*day*pow(ca,9.)*smoothstep(.0,.27,elevation);
  float glare=smoothstep(.803,.977,ca)*smoothstep(.14,.46,elevation);
  float optical=mix(.055+.926*day,.199,glare);
  optical=mix(optical,1.,horizonAir);
  col=mix(col,sky,amount);
  alpha=mix(alpha,optical,amount);
 }else if(!hit){
  float depth=min(12.,1./max(.05,vertical+.095));
  float haze=(1.-exp(-.51*depth*veil))*(.22+.78*day);
  float air=1.-exp(-.142*depth*veil);
  vec3 sky=mix(skyColor(),mistColor(),.12+.94*horizon);
  sky*=.066+.913*day;
  sky+=vec3(.9,.294,.041)*dusk*horizon*(.25+.75*ca);
  sky+=vec3(.512,.26,.106)*day*pow(ca,8.);
  float a=mix(haze,alpha,(1.-smoothstep(-.28,-.05,vertical)));
  float clearHole=smoothstep(TIDAL?.46:.899,TIDAL?.88:.991,ca);
  a+=(1.-a)*day*veil*(.921-.865*clearHole);
  clearHole*=.27;
  a=max(air,a*(1.-clearHole));
  col=mix(col,sky,amount*smoothstep(-.31,-.02,vertical));
  alpha=mix(alpha,a,amount);
 }else{
  float glow=1.-exp(-min(stop,260.)*veil*(GLACIAL?.027:.045));
  vec3 mist=mistColor()*(.06+.92*day);
  mist+=vec3(.43,.176,.04)*dusk*(.28+ca*.72);
  col=mix(col,mist,amount*glow*(.54+.33*horizon));
  if(GLACIAL)col=mix(col,mist,.69*amount*smoothstep(38.,123.,stop));
 }
 float influence=GLACIAL?1.-smoothstep(10.,17.8,h):1.-smoothstep(7.,21.,h);
 if(influence<.002)return col;
 float base=GLACIAL?2.12:TIDAL?.87:2.9;
 float top=GLACIAL?12.4:TIDAL?8.7:9.1;
 // Bound the integration by the two concentric cloud shells. At low sun
 // angles most of a tangent ray lies below the deck, in clear air.
 float lo=base-.31,along=(r+h)*vertical;
 float outer=along*along+(top-h)*(2.*r+top+h);
 if(outer<=0.||vertical>=0.&&h>top||hit&&h<lo)return col;
 float start=max(0.,-along-sqrt(outer));
 float end=min(hit?stop:146.,-along+sqrt(outer));
 float inner=along*along+(lo-h)*(2.*r+lo+h);
 if(inner>0.){
  if(h<lo)start=max(start,-along+sqrt(inner));
  else if(-along>sqrt(inner))end=min(end,-along-sqrt(inner));
 }
 end=min(end,start+116.);
 if(end<=start+.001)return col;
 float w;
 vec2 ages=weatherAge(weatherTime/dayLength,w);
 vec2 pc=uvmap(n);
 float weatherHere=mix(textureLod(albedo,windUV(pc,ages.x),0.).b,textureLod(albedo,windUV(pc,ages.y),0.).b,w);
 if(GLACIAL){
  vec4 bank=iceBanks(rd,h,r,start,end,weatherHere,day,dusk)*influence;
  float behind=alpha*(1.-bank.a);
  alpha=behind+bank.a;
  return (bank.rgb+col*behind)/max(.0001,alpha);
 }
 vec3 east=normalize(vec3(-n.z,.000001,n.x));
 vec3 wind=east*(TIDAL?.029:.009)*weatherTime;
 vec4 jitter=textureLod(rayOffsets,gl_FragCoord.xy/64.,0.)-.5;
 float fade=0.;
 vec3 lit=vec3(0.);
 int samples=detail?22:14;
 float stepKm=(end-start)/float(samples);
 float mip=clamp(log2(1.+stepKm*.36),0.,1.4);
 float massWeight=1.-.52*smoothstep(1.3,6.,stepKm);
 for(int i=0;i<22;i++){
  if(i>=samples||fade>.989)break;
  float t=(float(i)+.5+.34*jitter[i&3])/float(samples);
  float distanceKm=mix(start,end,t);
  float level=h+vertical*distanceKm+.5*distanceKm*distanceKm*(1.-vertical*vertical)/r;
  if(level<base-.31||level>top)continue;
  vec3 p=(n*(r+h)+rd*distanceKm-wind)*.144;
  vec2 shape=textureLod(droplets,p*.22,mip).rg;
  float lift=noise3(p*.49+shape.r*.32);
  float mass=mix(lift,noise3(p*1.48+lift*.62),massWeight);
  float fingers=textureLod(droplets,p*.97+mass*.31,mip+.32).g;
  float curve=.29*lift+.23*mass+.25*shape.r+.128*shape.g+.102*fingers;
  float strength=sat((curve-.556+.151*weatherHere)*6.8);
  float cloudTop=mix(base+1.12,top,sat(lift+.37*mass-.16));
  float edge=smoothstep(base-.28,base+.49,level)*(1.-smoothstep(cloudTop-1.11,cloudTop+.22,level));
  float density=strength*edge;
  if(density<.001)continue;
  float shade=noise3(p*.49+shape.r*.32+light*.21);
  float penumbra=textureLod(droplets,p*.22+light*.064,mip).r;
  float diffuse=sat(.44+(lift-shade)*1.26+(shape.r-penumbra)*1.11+.31*(fingers-.45)+.58*(level/max(1.,cloudTop)-.5));
  vec3 paint=mix(vec3(.183,.253,.34),vec3(1.,.987,.948),diffuse);
  paint*=TIDAL?vec3(.96,.986,1.):vec3(1.01,.886,.746);
  paint=mix(paint,mistColor(),1.-exp(-distanceKm*.015));
  paint*=.052+.99*day;
  paint+=dusk*vec3(.28,.11,.025)*diffuse;
  float coverage=(1.-fade)*(1.-exp(-density*stepKm*(TIDAL?1.1:.42)));
  fade+=coverage;
  lit+=paint*coverage;
 }
 // Composite premultiplied air and clouds, then hand Three a straight alpha.
 // Near the immense hot disk, some direct radiance still transmits
 // through the ocean world's thinner, forward-scattering overcast.
 if(TIDAL)influence*=1.-.33*smoothstep(.49,.98,ca)*day;
 float through=1.-fade*influence;
 float a=1.-(1.-alpha)*through;
 col=(col*alpha*through+lit*influence)/max(.0001,a);
 alpha=a;
 return col;
}
#endif

`,Q=`attribute float mag;
attribute float temp;
varying vec3 vColor;
varying float vPower;
uniform float scale;
uniform float density;
uniform vec4 solDisk;
void main(){
 // Catalogue directions remain fixed. A foreground photosphere blocks
 // its own solid angle rather than letting background stars shine through.
 vec3 ray=normalize(position);
 if(dot(ray,solDisk.xyz)>0.&&length(cross(ray,solDisk.xyz))<solDisk.w){
  gl_Position=vec4(2.,2.,1.,1.);gl_PointSize=1.;vPower=0.;vColor=vec3(0.);return;
 }
 // Solve for the apparent direction, the inverse of the ray used for
 // the extended solar disk and Milky Way. Only occultation rays iterate.
 float bend=0.;
 if(earthLimb.w>.001&&limbAngle(ray)>.0000004){
  float lo=0.,hi=.01981;
  for(int j=0;j<10;j++){
   float mid=.5*(lo+hi);
   if(limbAngle(shiftRay(ray,mid))>mid)lo=mid;
   else hi=mid;
  }
  bend=.5*(lo+hi);
  ray=shiftRay(ray,bend);
 }
 vec4 clip=projectionMatrix*viewMatrix*vec4(ray,0.);
 gl_Position=vec4(clip.xy,clip.w*.99,clip.w);
 float brightness=exp(-.51*(mag-3.));
 gl_PointSize=clamp((2.3+pow(brightness,.48)*3.2)*scale,1.8,18.);
 float blue=smoothstep(-.3,.55,temp);
 float red=smoothstep(.4,1.8,temp);
 vColor=mix(mix(vec3(.64,.77,1.),vec3(.96,.97,1.),blue),vec3(1.,.7,.45),red);
 vColor*=limbExtinction(bend);
 vPower=density*clamp(.24+brightness*.84-.067*max(0.,mag-5.),.068,2.1);
}
`,$=`attribute vec3 aStart,aEnd;
attribute vec4 aType;
uniform vec3 eye;
uniform vec2 lens,frame;
#ifdef HYPERCUBE
attribute vec4 corners;
uniform vec3 points4[16];
#endif
varying vec3 world,norm;
varying vec2 tile;
varying vec4 data;
varying float atten;
void main(){
 vec3 a=aStart,b=aEnd;
 #ifdef HYPERCUBE
 vec3 n0=points4[int(corners.x)],n1=points4[int(corners.y)];
 vec3 along=normalize(n1-n0+vec3(1e-7));
 vec3 adjacent=points4[int(corners.z)];
 vec3 opposite=points4[int(corners.w)];
 vec3 perp=normalize(cross(along,adjacent-n0)+vec3(1.e-7));
 a=mix(mix(n0,adjacent,aStart.x),mix(n1,opposite,aStart.x),aStart.y)+aStart.z*perp;
 b=mix(mix(n0,adjacent,aEnd.x),mix(n1,opposite,aEnd.x),aEnd.y)+aEnd.z*perp;
 #endif
 vec3 axis=normalize(b-a+vec3(1.e-7));
 #ifdef HYPERCUBE
 vec3 axisB=perp;
 #else
 vec3 axisB=vec3(axis.z,axis.x,axis.y);
 #endif
 vec3 axisC=cross(axis,axisB);
 float q=position.x+.5;
 vec3 p=mix(a,b,q);
 float size=aType.x;
 float pixel=length(eye-p)*lens.y*2./frame.y;
 #ifndef HYPERCUBE
 pixel=min(.027,pixel*.57);
 #endif
 float w=max(size,pixel*.81);
 atten=min(1.,size/max(.0001,pixel))*.96+.04;
 world=p+(axisB*position.y+axisC*position.z)*w;
 norm=axis*normal.x+axisB*normal.y+axisC*normal.z;
 tile=vec2(q*length(a-b),abs(normal.y)>.5?position.z:position.y);
 data=aType;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,ee=`varying vec3 world,norm;
varying vec2 tile;
varying vec4 data;
varying float atten;
uniform float time;
uniform vec3 eye;
float hash(float n){return fract(sin(n*1.8732)*328.613);}
float fine(float x){
 float f=abs(fract(x)-.5);
 float px=fwidth(x);
 return (1.-smoothstep(.06,min(.49,.13+px),f))*(1.-smoothstep(.1,.55,px));
}
void main(){
 float d=distance(eye,world);
 vec3 dir=(world-eye)/max(d,.0001);
 vec3 n=normalize(norm);
 float across=tile.y;
 float a=abs(across);
 float w=data.x,id=data.w;
 float line=tile.x/max(w,.058);
 float sweep=dot(world,vec3(.291,.163,.372));
 float phase=3.12*id+dot(world,vec3(.209,.066,.132));
 float ray=pow(max(0.,cos(phase-time*.33)),18.);
 float glow=.5+.5*cos(sweep*2.+time*.35+id*8.);
 vec3 brass=vec3(1.,.51,.19),silver=vec3(.29,.64,.98);
 vec3 light=mix(brass,silver,data.y);
 float ridge=smoothstep(.35,.47,a);
 float wire=fine(across*17.+3.9);
 float lip=fine(across*6.7+.05);
 float segment=line*.185+id;
 float band=fine(segment);
 float tooth=.67+.33*hash(floor(segment)+id);
 vec3 ref=reflect(dir,n);
 float edge=pow(1.-clamp(abs(dot(dir,n)),0.,1.),3.);
 float falloff=smoothstep(.08,1.3,d);
 float facing=.17+.83*abs(dot(n,normalize(vec3(.6,.81,-.19))));
 float glint=pow(max(0.,dot(ref,normalize(vec3(.7,.44,-.61)))),10.);
 vec3 body=(vec3(.05,.056,.072)+.17*light)*facing*tooth;
 body+=light*(edge*.12+glint*.65+(.12*wire+.16*lip)*glow);
 float stripe=smoothstep(.13,.41,a)*ridge;
 float lamp=max(stripe+.3*wire,1.-smoothstep(.015,.07+min(.1,fwidth(across)),a));
 float energy=data.z*atten;
 #ifdef HYPERCUBE
 float hot=.56+.27*glow+.44*ray;
 float sheen=1.-smoothstep(.009,.058,w);
 // Frosted cores, polished struts and a waterfall of finer fibers. Keep
 // the silhouette legible through edge-on spacetime rotations.
 vec3 glowTint=mix(light,vec3(1.,.98,.89),.16+.31*ray);
 float spark=pow(max(0.,cos(16.*id+tile.x*1.7-time*1.52)),16.);
 float baseGlow=mix(.37*lamp+.12*ridge+.06,.84,sheen);
 vec3 col=body*(1.-sheen)*(.92-band*.37);
 col+=energy*(baseGlow*(.81+hot)+.17*band)*glowTint;
 col+=energy*(.17+.65*lamp)*(.8*ray+.67*spark)*vec3(1.,.86,.68);
 col+=light*data.z*.08;
 col*=smoothstep(0.,1.,d);
 #else
 float fog=exp(-d*.027);
 float direct=exp(-distance(world,vec3(0.,.5,0.))*.067);
 float crest=smoothstep(.57,.98,glow)*.38;
 float wireBody=1.-smoothstep(.021,.116,w);
 vec3 col=body*(.18+.82*(.18+glow*.52+ray))*(1.-.44*band);
 col+=light*(.21+glow*.28+ray*.8)*energy*mix(lamp*.68+.21*lip,1.,wireBody);
 col+=vec3(.92,.74,.57)*energy*(.04+ray*crest)*mix(ridge,.9,wireBody);
 float hot=pow(.5+.5*cos(sweep*.56+id*8.+time*.22),4.);
 vec3 fiber=mix(light,vec3(1.,.96,.89),.17+.34*ray);
 // Long, separately moving incandescent sections carry the eye into
 // adjacent cells. Larger cores remain in shadow.
 col+=fiber*energy*(.32+.41*ray+hot*.85)*(wireBody+lamp*.77)*(.51+.84*crest);
 col*=.94+direct*.55;
 // Soft shadow from the central opening. Light passes between the
 // framing members, lighting the farther galleries with distance haze.
 float off=length(cross(eye,dir));
 float behind=smoothstep(1.,6.,d-length(eye));
 col*=1.-.71*behind*(1.-smoothstep(1.7,4.7,off));
 float power=pow(max(max(abs(dir.x),abs(dir.y)),abs(dir.z)),15.);
 vec3 mist=vec3(.016,.029,.046)+power*vec3(.143,.086,.05)+vec3(.155,.077,.05)*pow(max(0.,dot(dir,normalize(vec3(.68,.28,-.45)))),9.);
 col=mix(mist,col,.13+.87*fog)*(.13+.87*falloff);
 #endif
 gl_FragColor=vec4(col,1.);
}
`,te=`varying vec2 coord;
uniform vec3 eye,look,side,top;
uniform vec2 lens,frame;
uniform float time,degrees;
uniform sampler2D blue,cloudMap,sea,ice,rock;
// Each echo is a sphere with its own local normal, map and moving light.
// Write its optical depth so the tesseract edges can pass in front or behind.
const float PI=3.14159265359;
vec3 surface(float k,vec2 uv,float diffuse,float reflection,float edge){
 vec3 color=vec3(0.);
 float cloud=0.;
 if(k<.5){
  vec3 day=texture2D(blue,uv).rgb;
  cloud=texture2D(cloudMap,vec2(uv.x+.00067*time,uv.y)).r;
  float water=smoothstep(.01,.085,day.b-day.r);
  color=mix(day*vec3(.88,1.,1.02),vec3(.88,.96,1.),cloud*.87);
  color+=vec3(1.,.88,.69)*water*reflection*.64;
 }else if(k<1.5){
  vec3 p=texture2D(sea,uv).rgb;
  cloud=smoothstep(.24,.89,.76*p.r+.26*p.b);
  color=mix(vec3(.015,.115,.16),vec3(.64,.79,.78),cloud);
  color+=vec3(1.,.9,.72)*reflection*.63*(1.-cloud);
 }else if(k<2.5){
  vec3 p=texture2D(ice,uv).rgb;
  float height=smoothstep(.2,.8,p.g*.32+p.r*.68);
  color=mix(vec3(.173,.337,.446),vec3(.87,.968,1.),height);
  color+=.31*vec3(.9,.95,1.)*reflection;
 }else{
  vec3 p=texture2D(rock,uv).rgb;
  float erosion=smoothstep(.09,.85,p.g*.54+p.r*.46);
  color=mix(vec3(.23,.075,.05),vec3(.97,.62,.35),erosion);
  color=mix(color,vec3(.93,.68,.44),p.b*.38);
 }
 float sun=smoothstep(-.1,.24,diffuse);
 float day=.96*sqrt(max(.0,diffuse))+.24*sun;
 color*=.08+day;
 color+=vec3(.106,.212,.356)*edge*sun;
 return color;
}
void main(){
 vec2 uv=2.*(coord-.5)*lens;
 vec3 ray=normalize(look+side*uv.x+top*uv.y);
 float dist=-dot(eye,ray);
 float radius=.556;
 float drift=length(cross(eye,ray))/radius;
 if(dist<=0.||drift>1.61)discard;
 float height=sqrt(max(.0,1.-drift*drift));
 vec3 normal=normalize(eye+(dist-radius*height)*ray);
 vec3 light=normalize(-.89*side+.58*top+.14*look);
 float diffuse=dot(normal,light);
 float reflection=pow(max(0.,dot(reflect(ray,normal),light)),37.);
 float edge=pow(1.-height,3.);
 vec2 uvMap=vec2(atan(normal.z,normal.x)/(2.*PI)+.89+time*.0048,asin(clamp(normal.y,-1.,1.))/PI+.5);
 float axis=degrees/90.;
 float a=mod(floor(axis),4.);
 float b=mod(a+1.,4.);
 float t=smoothstep(.31,.69,fract(axis));
 vec3 c=mix(surface(a,uvMap,diffuse,reflection,edge),surface(b,uvMap,diffuse,reflection,edge),t);
 vec3 airA=a<.5?vec3(.118,.49,1.):a<1.5?vec3(.26,.65,.78):a<2.5?vec3(.65,.85,1.):vec3(1.,.46,.21);
 vec3 airB=b<.5?vec3(.118,.49,1.):b<1.5?vec3(.26,.65,.78):b<2.5?vec3(.65,.85,1.):vec3(1.,.46,.21);
 vec3 air=mix(airA,airB,t);
 float scatter=.06+.82*smoothstep(-.62,.92,diffuse);
 float scale=max(.00001,dist*lens.y*2./(radius*frame.y));
 float opaque=1.-smoothstep(1.-scale,1.+scale,drift);
 float rim=exp(-max(0.,drift-1.)*24.);
 float glow=exp(-max(0.,drift-1.)*6.);
 float alpha=max(opaque,(rim*.56+glow*.23)*scatter);
 c+=air*scatter*(.7*edge+.41*pow(1.-height,1.2));
 c=mix(air*(.57+.56*rim),c,opaque);
 gl_FragColor=vec4(c,alpha);
 float z=max(.04,(dist-radius*height)*dot(look,ray));
 gl_FragDepth=(114.-114.*.04/z)/(114.-.04);
}
`,ne=`varying vec2 coord;
uniform vec3 eye,side,top,look;
uniform vec2 lens;
uniform sampler2D noiseTable;
uniform float time;
void main(){
 vec2 uv=(coord-.5)*2.*lens;
 vec3 ray=normalize(look+side*uv.x+top*uv.y);
 vec3 warm=normalize(vec3(.64,.42,-.45));
 vec3 cool=normalize(vec3(-.84,.13,-.52));
 vec2 q=ray.xy+.31*ray.z+.00027*eye.xy;
 float mist=texture2D(noiseTable,q*.03).r+
 .59*texture2D(noiseTable,q*.075).r+
 .29*texture2D(noiseTable,q*.19).g+
 .12*texture2D(noiseTable,q*.39).r;
 float through=1.-smoothstep(.05,.47,length(ray.xy));
 vec3 gas=vec3(.014,.028,.051)+vec3(.11,.054,.032)*through;
 gas+=vec3(.11,.055,.028)*pow(max(0.,dot(ray,warm)),6.);
 gas+=vec3(.026,.06,.098)*pow(max(0.,dot(ray,cool)),7.);
 float fan=pow(max(0.,1.-abs(dot(ray,vec3(.16,.97,.07)))),15.);
 gas+=vec3(.103,.082,.062)*fan;
 vec3 axis=abs(ray);
 float axial=max(max(axis.x,axis.y),axis.z);
 float aperture=length(cross(ray,axis.x==axial?vec3(1,0,0):axis.y==axial?vec3(0,1,0):vec3(0,0,1)));
 vec3 halo=mix(vec3(.165,.348,.66),vec3(.87,.41,.162),smoothstep(-.33,.66,-ray.z+.43*ray.x));
 vec3 col=gas*(.45+.53*mist);
 col+=halo*(.051/(.046+aperture))*.3;
 col+=halo*exp(-aperture*91.)*.84;
 gl_FragColor=vec4(col,1.);
}
`,re=`varying vec2 coord;
uniform sampler2D picture,noiseTable;
uniform vec2 frame,lens;
uniform float time,progress,gentle;
vec2 plate(vec2 p){
#ifdef PERILUNE_NATIVE
 return vec2(p.x,1.-p.y);
#else
 return p;
#endif
}
vec3 glow(vec2 p,float level){
 vec2 h=exp2(level-.65)/frame;
 p=plate(p);
 vec3 color=textureLod(picture,p+h*vec2(.73,.73),level).rgb;
 color+=textureLod(picture,p+h*vec2(-.73,.73),level).rgb;
 color+=textureLod(picture,p+h*vec2(.73,-.73),level).rgb;
 color+=textureLod(picture,p+h*vec2(-.73,-.73),level).rgb;
 return color*.25;
}
void main(){
 vec2 p=coord*2.-1.;
 float r2=dot(p,p);
 float r=length(p*lens);
 vec2 shift=(.26+.73*r2+.72*(1.-progress))*p/frame;
 vec3 c=texture2D(picture,plate(coord)).rgb;
 c.r=mix(c.r,texture2D(picture,plate(coord+shift)).r,.67);
 c.b=mix(c.b,texture2D(picture,plate(coord-shift)).b,.67);
 float mip=clamp(log2(frame.y/680.),-1.,1.);
 vec3 close=glow(coord,2.1+mip);
 vec3 middle=glow(coord,4.3+mip);
 vec3 far=glow(coord,6.25+mip);
 vec3 bloom=max(vec3(0.),close-.115)*.39+max(vec3(0.),middle-.075)*.36+far*.22;
 // The infall is absorbed by the center rather than a full-screen flash.
 float entry=1.-smoothstep(-.7,3.8,time);
 vec3 beacon=vec3(1.,.72,.41)*(.021/(.016+r*r*8.))+
 vec3(.51,.68,.94)*.21*exp(-abs(p.y)*165.-abs(p.x)*2.8);
 c+=bloom*1.15+beacon*(entry*(1.-gentle*.65));
 c=max(vec3(0.),(c-.017)*vec3(1.1,1.08,1.07));
 c*=1.-.32*smoothstep(.17,1.94,r2);
 c+=vec3(.004,.006,.009);
 c+=.013*(texture2D(noiseTable,gl_FragCoord.xy/256.).r-.5);
 c=1.-exp(-1.22*c*(1.+c*.46));
 float alpha=smoothstep(.0,.76,progress-.21*clamp(r*1.3,0.,1.));
 gl_FragColor=vec4(c,alpha);
}
`,ie=`attribute vec4 indices;
attribute vec2 cell;
uniform vec3 points4[16],eye;
varying vec3 layer;
varying vec4 pane;
varying vec3 position3;
void main(){
 vec3 a=points4[int(indices.x)],b=points4[int(indices.y)];
 vec3 c=points4[int(indices.z)],d=points4[int(indices.w)];
 vec3 p=mix(mix(a,b,uv.x),mix(c,d,uv.x),uv.y);
 vec3 axis=normalize(b-a);
 vec3 paneNormal=normalize(cross(axis,c-a));
 // Every pre-projection Z coordinate is +/-1. Its transformed absolute
 // value supplies the inverse fourth-distance of the original 4D point.
 layer=vec3(uv,1.)*abs(p.z);
 float view=dot(paneNormal,normalize(eye-p));
 pane=vec4(cell,view<0.?-1.:1.,1.);
 position3=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,ae=`uniform sampler2D historyAtlas,noiseTable;
uniform vec3 eye;
uniform float immersion,time,ready;
varying vec3 layer;
varying vec4 pane;
varying vec3 position3;
void main(){
 vec2 q=(layer.xy/layer.z-.5)*pane.zw+.5;
 vec3 dir=position3-eye;
 vec3 n=normalize(cross(dFdx(position3),dFdy(position3)));
 float angle=abs(dot(normalize(dir),n));
 // Irregular ribs channel the light near the pane edges. Fragments are
 // clipped in object space, so turning a corner reveals another moment.
 vec2 p=q*2.-1.;
 float e=max(abs(p.x),abs(p.y));
 float depth=length(dir);
 float opacity=smoothstep(.15,.55,angle)*smoothstep(.17,.57,depth);
 float central=1.-smoothstep(.67,.926,e);
 vec2 p4=p*vec2(.77,1.);
 vec2 windowUV=p4*.515+.5;
 float drift=.014*sin(3.21*p.y+time*.37+pane.x);
 vec2 uv=windowUV+drift*vec2(.081,.24);
 float warp=texture2D(noiseTable,vec2(p.x*1.6,p.y*.31)).r;
 uv.x+=.0023*(warp-.5);
 // Interpolation can land an ulp below an integer. Snap before choosing
 // an atlas row so a face never leaks individual texels from its neighbour.
 float windowIndex=floor(pane.x+.5);
 vec2 cell=vec2(mod(windowIndex,2.),1.-floor(windowIndex*.5));
 // Select mip levels from the physical glass, independent of surface
 // grain. Otherwise neighbouring rays can jump between atlas levels.
 vec3 light=textureGrad(historyAtlas,(cell+clamp(uv,.012,.988))*.5,dFdx(windowUV)*.5,dFdy(windowUV)*.5).rgb;
 float luma=dot(light,vec3(.21,.72,.07));
 vec3 glass=pane.y>.5?vec3(.95,.77,.58):vec3(.54,.79,1.);
 vec3 color=mix(light,glass*luma,.36);
 float lines=smoothstep(.2,.8,sin(q.x*142.-.64*time+pane.x))*smoothstep(.0,.015,abs(fwidth(q.x))+.003);
 float veil=texture2D(noiseTable,q*.21).g;
 float trim=smoothstep(.918,.953,e)*(1.-smoothstep(.953,.971,e));
 float ripple=.5+.5*cos(time*.28+pane.x*5.+q.y*.5);
 float reveal=central*(.745+.19*ripple+.025*veil);
 color=mix(glass*.2,color,reveal)*(.84+.16*lines);
 color+=trim*.29*glass;
 // Leave the foreground globe and its limb clear. A camera turned
 // toward the outer galleries still sees unbroken images behind it.
 vec3 ray=dir/max(depth,.0001);
 float focus=(1.-smoothstep(.53,1.05,length(cross(eye,ray))))*smoothstep(.0,.48,-dot(eye,ray));
 float weight=opacity*ready*smoothstep(.15,.95,immersion)*(1.-focus);
 gl_FragColor=vec4(color,weight*(.06+.7*reveal+.44*trim));
}
`,oe=`// Light leaves each node along an independent curved bundle. The distal
// ends are attached to a gallery in world space, even when W is rotated.
attribute vec4 strand;
uniform vec3 points4[16],eye;
uniform float time,gentle;
uniform vec2 frame,lens;
varying vec3 tint;
varying vec4 fiber;
void main(){
 float a=strand.x,j=strand.y,s=strand.z;
 float seed=a*13.612+s;
 float t=position.x*.5+.5, u=1.-t;
 vec3 p=points4[int(a)];
 vec3 octant=vec3(mod(a,2.)<.5?-1.:1.,sign(p.y),sign(p.z));
 float clock=time*(1.-gentle*.86);
 vec3 tip=vec3(3.9*p.x+2.35*octant.x,9.15*octant.y,9.15*octant.z);
 tip.x+=j*1.41;
 float k=mod(a,4.);
 vec3 outward=normalize(p);
 vec3 slide=normalize(vec3(p.y,-p.x,.001));
 vec3 lift=cross(outward,slide);
 vec3 A=p+.012*j*slide;
 vec3 D=tip;
 float arc=a>7.5?-1.:1.;
 vec3 B=p+outward*(1.9+.44*s)+arc*slide*.34;
 vec3 C=tip*.7+vec3(1.81*sin(a*16.1),1.77*arc*octant.y,-1.7*arc*octant.z);
 float phase=t*6.283-a*4.15-clock*.32;
 float phi=phase+.67*j+.093*seed;
 vec3 bend=slide*(cos(phi)+j*.66)+lift*(sin(phi)+j*.28);
 float tube=(.22+.12*s)*sin(t*3.141592);
 vec3 center=A*u*u*u+3.*B*u*u*t+3.*C*t*t*u+D*t*t*t+tube*bend;
 vec3 fiberAxis=(B-A)*u*u+(C-B)*2.*t*u+(D-C)*t*t;
 vec3 right=normalize(cross(eye-center,fiberAxis)+vec3(.000001));
 float z=length(eye-center);
 float px=2.*lens.y*z/frame.y;
 float r=strand.w*(.53+sin(t*3.14));
 float full=max(1.4*px,r);
 float alpha=min(1.,r/max(px,.0001));
 vec3 pos=center+right*full*position.y;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 tint=mix(vec3(.31,.67,1.),vec3(1.,.62,.24),step(7.5,a));
 tint=mix(tint,vec3(1.,.93,.74),s*.36);
 float phase2=fract(t-arc*clock*(.08+.023*s)+seed*.133);
 float pulse=pow(max(0.,cos(phase2*6.283)),14.);
 float fade=smoothstep(.04,1.3,z)*(1.-smoothstep(.72,1.,t));
 float power=(.13+.61*pulse)*(.36+.64*strand.z)*alpha*fade;
 fiber=vec4(position.y,mix(power,power*.17,step(.02,strand.w)),t,s);
}
`,se=`varying vec3 tint;
varying vec4 fiber;
void main(){
 float x=abs(fiber.x);
 float profile=exp(-6.5*x*x);
 gl_FragColor=vec4(tint,profile*fiber.y);
}
`,ce=`attribute vec4 datum;
uniform float time,gentle;
uniform vec3 points4[16],eye;
uniform vec2 frame,lens;
varying vec2 streak;
varying vec3 tint;
varying float node,density,halo;
void main(){
 node=step(.5,datum.w);
 float id=abs(datum.w);
 streak=position.xy;
 vec3 p;
 if(node>.5){
  p=points4[int(id-1.)];
  p+=.087*normalize(eye-p);
  tint=id>8.?vec3(1.,.57,.21):vec3(.35,.76,1.);
 }else{
  p=datum.xyz;
  p+=vec3(cos(time*.24+id*233.),sin(time*.17+id*235.),cos(time*.28+id*76.))*.17;
  tint=mix(vec3(1.,.71,.42),vec3(.41,.72,1.),smoothstep(.72,.79,fract(id*86.91)));
 }
 vec4 view=viewMatrix*vec4(p,1.);
 float depth=max(.02,-view.z);
 float perpx=2.*lens.y*depth/frame.y;
 float shard=.002+.012*pow(id,6.);
 float size;
 if(node>.5){
  size=.74+.135*sin(id*74.+time*.96);
  halo=1.;
  density=1.;
 }else{
  float coc=smoothstep(.72,2.,abs(log(max(.01,depth/length(eye)))));
  halo=coc;
  size=max(1.9*perpx,shard*(1.+coc*9.));
  density=(.28+.46*pow(max(0.,cos(id*158.-time*.6)),4.))*(1.-.75*coc);
  density*=smoothstep(.2,1.3,depth)*(1.-smoothstep(15.,41.,depth));
  density*=min(1.,shard*2.7/max(.0001,perpx));
 }
 vec2 offset=position.xy*size;
 if(node<.5){
  vec2 v=view.xy/max(.001,length(view.xy));
  float travel=(1.-gentle)*(1.-smoothstep(-.2,4.1,time));
  offset+=v*dot(position.xy,v)*travel*min(length(view.xy)*.13,.124);
 }
 view.xy+=offset;
 gl_Position=projectionMatrix*view;
}
`,le=`varying vec2 streak;
varying vec3 tint;
varying float node,density,halo;
void main(){
 float r=length(streak);
 if(r>1.)discard;
 float light;
 if(node>.5){
  float x=abs(streak.x),y=abs(streak.y);
  float glare=exp(-19.*r)*1.23+.082*exp(-3.9*r);
  float flare=.51*exp(-y*196.-x*5.7)+.21*exp(-x*173.-y*10.4);
  light=(glare+flare)*(1.-r);
 }else{
  float depth=mix(13.,2.8,halo);
  light=(.15+1.66*exp(-r*r*depth))*(1.-smoothstep(.68,.97,r));
 }
 gl_FragColor=vec4((tint+.18*light)*light*density,1.);
}
`,ue=`uniform sampler2D rocks;
#ifndef OPEN_OCEAN
uniform sampler2D stone;
uniform sampler2D lunar;
uniform sampler2D basins;
#endif
varying vec3 vEast;
varying vec3 vNorth;
#ifdef OPEN_OCEAN
const float planet=0.;
const float sea=1.;
const bool coast=false;
#else
uniform float planet;
uniform float sea;
uniform bool coast;
#endif
uniform float tClock;
uniform vec4 grWeather;
uniform vec4 grFog;
uniform float grDay;
uniform float grTime;
uniform float grKind;
uniform float grTerrain;
uniform float grFlash;
uniform float grMotion;
uniform vec3 grHaze;
uniform float fade;
uniform vec3 groundTint;
uniform vec3 hazeColor;
uniform float fogDensity;
uniform float extent;
varying vec2 vGround;
uniform vec3 anchor;
uniform vec3 direction;
uniform vec3 sunVec;
uniform float floating;
// x is elapsed display time scaled like the swell, y the wetted impulse
// and z the current collar radius. Dormant on land and in steady seas.
uniform vec3 splashWave;
uniform vec2 patchOffset;
uniform vec4 tideField;
varying vec3 vTerrain;
varying vec3 vTerrainWorld;
varying float vRidge;
float grain(vec2 x){return texture2D(rocks,x/256.).x;}
// Wave packets radiating from the engine bells and expanding buoyancy
// collar. Return radial slope and foam coverage. Reuse the ocean's local
// turbulence samples so the foam breaks up along ambient wave crests.
vec2 splashRings(float radius,float rough,float speck,float waves){
 float t=splashWave.x;
 float r=radius+.91*(rough-.5)+1.4*(waves-.5);
 float front=r-5.67-3.62*t;
 float train=r-splashWave.z-1.6*t;
 float swell=exp(-1.06*front*front);
 float rush=exp(-.73*train*train);
 float wave=sin(1.48*(r-5.67)-3.81*t)*swell;
 float chop=sin(3.21*(r-splashWave.z)-5.61*t)*rush;
 float lip=.41*rough+.26*waves+.33*speck;
 float bubbles=smoothstep(.35,.68,lip+.112*chop-.086*wave);
 float lace=1.-smoothstep(.06,.22,abs(lip+.047*wave-.47));
 float fringe=1.-smoothstep(.10,.51,abs(front+.14+.94*(lip-.49)));
 float froth=(.51*swell+.39*rush)*bubbles+.57*lace*fringe;
 return splashWave.y*vec2(.23*wave+.13*chop,froth);
}
// Rainfall disturbances in metres. A second offset lattice prevents a
// visible repetition as a ripple crosses the edge of its own cell.
vec2 ringlet(vec2 p,float t,float scale){
 vec2 q=p*scale;
 vec4 seed=texture2D(rocks,(floor(q)+.5)/256.);
 vec2 r=fract(q)-.5-(seed.xy-.5)*.51;
 float radius=length(r);
 float phase=fract(t+seed.z*2.);
 float dist=radius-.25*phase;
 float amp=smoothstep(.0,.13,phase)*(1.-smoothstep(.19,1.,phase));
 float ripple=sin(99.*dist)*exp(-175.*dist*dist)*amp;
 return r/max(radius,.001)*ripple*(1.-smoothstep(.19,.254,radius));
}
vec2 rainRings(vec2 p,float dist){
 float impact=grWeather.x*(1.-smoothstep(8.,51.,dist));
 if(impact<.01)return vec2(.0);
 float t=grTime*(grKind==3.?1.15:2.13);
 return (ringlet(p,t,1.14)+ringlet(p+2.55,t*1.24,2.1))*.29*impact;
}
float sand(vec2 xy){
 mat2 r=mat2(1.71,1.26,-1.26,1.71);
 float h=.49*grain(xy);xy=r*xy;
 h+=.25*grain(xy);xy=r*xy;
 h+=.15*grain(xy);xy=r*xy;
 h+=.074*grain(xy);xy=r*xy;
 return h+.036*grain(xy);
}
#ifdef OPEN_OCEAN
// Dead branches in the shared lighting pass still reference these functions.
vec3 grains(vec2 p){return vec3(.5);}
vec3 streetLights(vec2 p,float dist){return vec3(0.);}
float lakeCover(){return 1.;}
float molten(vec2 p){return 0.;}
#else
vec3 grains(vec2 p){
 // Rotated non-commensurate patches break up the repeating rock mosaic.
 vec2 s=texture2D(rocks,p/1493.).rg-.5;
 // On the Moon the grazing Sun can pick out even a faint repetition
 // of the fine normal map. Vary the sampling coordinates over a much
 // larger area and hand off to broad, irregular relief at long range.
 vec4 ridges=vec4(.5);
 vec4 slope=vec4(.5);
 if(planet==1.){
  ridges=textureLod(rocks,(p*.0161+vec2(.7,12.4))/256.,0.);
  slope=textureLod(rocks,(mat2(.81,.59,-.59,.81)*p*.037+ridges.gb*1.35)/256.,0.);
  p+=6.3*(ridges.xy-.5)+3.6*(slope.ba-.5);
 }
 vec3 a=texture2D(stone,(p+s*1.26)/15.).rgb;
 vec3 b=texture2D(lunar,mat2(.746,-.666,.666,.746)*p/31.33+vec2(.36,.6)).rgb;
 vec3 c=texture2D(stone,mat2(.46,.888,-.888,.46)*p/19.73+vec2(.11,.3)).rgb;
 vec3 fine=mix(mix(a,c,.51+.42*s.x),b,planet==1.?.43:.19);
 if(planet==1.){
  float remote=smoothstep(95.,485.,length(vTerrainWorld-cameraPosition));
  vec2 facet=.5+.103*(ridges.yz-.5)+.058*(slope.zw-.5);
  float regolith=.338+.108*(ridges.a-.5)+.036*(slope.r-.5);
  fine=mix(fine,vec3(facet,regolith),remote);
  if(vGround.x>.5){
   vec2 atSite=vTerrain.xz-vec2(200.,15.);
   float radius=length(atSite);
   float outer=smoothstep(455.,570.,radius);
   vec2 warped=atSite+15.*(ridges.gb-.5)+3.6*(slope.rg-.5);
   vec3 big=texture2D(basins,warped/5237.+.32).rgb;
   mat2 twist=mat2(.8,.6,-.6,.8);
   vec3 small=texture2D(basins,twist*(atSite+3.*(slope.zw-.5))/1171.+.147).rgb;
   vec2 normal=(big.xy-.5)*.96+twist*(small.xy-.5)*.62;
   float albedo=(.63*big.z+.37*small.z)*1.64;
   fine.rg+=normal*outer;
   fine.b*=mix(1.,albedo,outer);
  }
 }
 return fine;
}
// Antialias parcel, boulevard and highway lights as their spacing falls
// below a pixel. Brightness is integrated across the pixel footprint.
float roadLine(vec2 a,float w){
 vec2 pixel=max(fwidth(a),vec2(.0001));
 vec2 h=min(vec2(.49),pixel*.63+vec2(w));
 vec2 strength=(1.-smoothstep(vec2(0.),h,abs(fract(a)-.5)))*w/h;
 return max(strength.x,strength.y);
}
vec3 streetLights(vec2 p,float dist){
 float r=length(p);
 vec2 n=texture2D(rocks,p/46500.).gb;
 vec2 q=p+(n-.5)*223.*smoothstep(1020.,2340.,r);
 vec2 city=q/vec2(102.,96.);
 float grid=roadLine(city,.022);
 float trunk=roadLine(city/4.7+vec2(.041,.35),.019);
 vec2 curve=mat2(.94,.342,-.342,.94)*p;
 float arterial=roadLine((curve+138.*n)/vec2(1268.,957.)+vec2(.043,.39),.0063);
 float frontage=texture2D(rocks,p/1174.).r;
 float lamp=smoothstep(.31,.79,frontage);
 float deck=smoothstep(62.,122.,r);
 float spark=grid*(.17+.74*lamp)+trunk*.54+arterial*.77;
 float edge=abs(p.y+421.+smoothstep(970.,2220.,r)*537.*(n.x-.5));
 float banks=smoothstep(115.,147.,edge);
 float land=banks*smoothstep(.17,.55,n.y+.16*n.x);
 vec3 tint=mix(vec3(1.,.418,.121),vec3(.69,.85,.98),smoothstep(.55,.74,n.x));
 vec3 lights=tint*(spark+.084*lamp)*land*deck;
 lights+=vec3(.93,.51,.21)*exp(-abs(edge-136.)*.119)*(.52+.28*frontage);
 // The central boulevard has regularly spaced lanterns and a median.
 float boulevard=max(exp(-abs(abs(p.x)-14.77)*.51),exp(-abs(abs(p.y)-12.8)*.49));
 lights+=vec3(1.,.51,.19)*boulevard*smoothstep(15.,25.,r)*(.14+.53*lamp)*banks;
 return lights*(.047+.73*(1.-grDay))*(1.-.49*grWeather.y)*(1.-smoothstep(5400.,15400.,dist));
}
float lakeCover(){return 1.-smoothstep(.015,.38,vGround.x);}
float molten(vec2 p){
 float rift=sand(p*.021+1.96*sand(p*.012));
 float glow=1.-smoothstep(.002,.021,abs(rift-.55));
 return glow*smoothstep(.34,.61,sand(p*.004));
}
// The near mesh carries the same terrain datum that drives flight radar.
// Wind streaks and sediment layers follow the slope of that mesh.
// The Bagnold dunes have broad, curving crests and a much finer second
// set of ripples. Shift and break both sets with the local sand cover.
// Attenuate each separately as the camera rises past its resolution.
float duneRelief(vec2 p,float hill,float silt,float grit){
 vec2 q=mat2(.921,-.389,.389,.921)*p;
 vec2 lee=texture2D(rocks,(q*vec2(.17,.24)+vec2(16.2,38.1))/256.).gb-.5;
 vec2 eddy=texture2D(rocks,(q*vec2(.56,.29)+1.4*lee+vec2(73.,29.))/256.).ba-.5;
 float cover=smoothstep(.22,.68,.26*hill+.35*silt+.39*(lee.y+.5));
 float drift=q.x*2.094+13.*hill+5.7*lee.x+1.6*eddy.x+1.32*silt;
 float broad=sin(drift+.37*sin(drift+.66))*(1.-smoothstep(.42,1.94,fwidth(drift)));
 float ripple=dot(q,vec2(43.6,9.3))+8.7*lee.y+6.84*eddy.x+4.1*silt+.59*grit;
 float small=sin(ripple)*(1.-smoothstep(.45,1.84,fwidth(ripple)));
 return (.17+.78*cover)*(.64*broad+(.59+.34*broad+.28*eddy.y)*small);
}
vec3 proceduralSoil(vec2 p,float hill,float crest,float silt,float grit,float valley){
 float slope=smoothstep(.006,.16,vGround.y);
 float level=vGround.x+4.4*(hill-.5)+.87*silt;
 // Let the beds of Mars and sedimentary worlds dip and fold across a
 // hillside. Purely periodic elevation bands read as a contour overlay.
 if(planet==23.||coast&&(planet==28.||planet==31.)){
  vec2 fold=texture2D(rocks,(p*vec2(.0016,.0023)+crest*.32)/256.).gb-.5;
  level+=fold.x*64.+fold.y*23.+(hill-.5)*8.+dot(p,vec2(.038,-.023));
 }
 float band=sin(level*.71+sin(level*.173)*1.13+crest)*.44+sin(level*1.72+grit)*.16;
 band*=1.-smoothstep(.42,3.8,fwidth(level));
 band+=.27*sin(level*.083+2.7*crest+hill)*(1.-smoothstep(7.,42.,fwidth(level)));
 float strata=smoothstep(-.53,.61,band+.6*(hill-.5));
 if(planet==23.||coast)strata=mix(strata,.43*hill+.35*silt+.22*crest,.31+.24*slope);
 float wind=0.;
 if(planet==23.||planet==25.||planet==28.)wind=duneRelief(p,hill,silt,grit)*(1.-slope);
 vec3 col;
 if(planet==23.){
  // Oxide-rich dust collects under the ragged edges of the canyon beds.
  vec3 sandflat=mix(vec3(.286,.067,.028),vec3(.69,.31,.117),.72*crest+.28*hill);
  vec3 outcrop=mix(vec3(.081,.032,.024),vec3(.432,.137,.051),strata);
  float bed=clamp(slope+.76*smoothstep(.49,.74,hill+.16*grit),0.,1.);
  col=mix(sandflat*(1.+.139*wind),outcrop,bed);
  col=mix(col,vec3(.622,.321,.184),.39*smoothstep(.61,.74,silt*.6+grit*.4));
 }else if(planet==24.){
  // Flat basalt slabs broken by dark, weathered seams.
  float face=sand(p*.22+hill*.91)-.48;
  float width=min(.17,fwidth(face));
  float cracks=1.-(.032/(width+.032))*(1.-smoothstep(.002,.032+width,abs(face)));
  vec3 basalt=mix(vec3(.138,.083,.05),vec3(.56,.35,.157),strata*.6+.4*crest);
  col=mix(vec3(.078,.039,.019),basalt,cracks);
  col*=.9+.43*hill;
 }else if(planet==25.){
  float dune=sand(p*vec2(.0021,.021)+vec2(1.6*crest,.15*hill));
  vec3 organics=mix(vec3(.077,.044,.022),vec3(.417,.205,.065),smoothstep(.3,.72,dune));
  vec3 bank=mix(vec3(.33,.209,.118),vec3(.6,.395,.207),silt);
  col=mix(organics*(1.+wind*.1),bank,slope*.77+.13*grit);
  col=mix(col,vec3(.0068,.0047,.0024),lakeCover());
 }else if(planet==21.||planet==26.||planet==27.||planet==29.){
  vec2 flow=p*vec2(.006,.042)+vec2(hill*1.55,crest*.71+silt*.072);
  float seam=abs(sand(flow)-.49);
  float glaze=smoothstep(.003,.043,seam);
  vec3 snow=mix(vec3(.392,.562,.765),vec3(.85,.935,.988),valley);
  vec3 mineral=planet==26.?vec3(.547,.24,.13):planet==27.?vec3(.284,.365,.556):groundTint*.46;
  float crust=smoothstep(.38,.682,crest*.49+.39*hill+.12*silt-.18*slope);
  if(planet==29.){
   // Exposed blue ice in the shear zones below the snow line.
   float line=sand(flow*.31+1.2*hill);
   mineral=mix(groundTint*vec3(.11,.29,.46),groundTint*.64,smoothstep(.29,.64,line));
   crust*=.3+.7*smoothstep(.013,.18,abs(line-.472));
  }
  col=mix(mineral,snow,crust);
  col=mix(col*.47+vec3(.025,.069,.101),col,.37+.63*glaze);
  col*=.91+.11*silt+.07*grit;
 }else if(planet==22.){
  float glint=smoothstep(.66,.83,.49*grit+.51*hill);
  col=mix(vec3(.022,.026,.031),vec3(.19,.198,.225),valley);
  col+=vec3(.184,.096,.043)*strata*slope+.21*glint;
 }else if(planet==31.){
  // Pale feldspar ledges above dark, sediment-filled volcanic valleys.
  float shelf=smoothstep(.31,.67,crest*.37+.48*hill+.15*silt);
  vec3 gravel=mix(vec3(.043,.047,.05),groundTint*vec3(.32,.23,.17),valley);
  vec3 shale=mix(vec3(.172,.114,.092),vec3(.54,.437,.325),strata);
  col=mix(gravel,shale,clamp(shelf*.79+slope*.4,0.,1.));
  col*=.92+.19*grit;
 }else if(planet==32.){
  // A darker mafic crust with thin, rust-coloured mineral bands.
  float vein=sand(p*vec2(.02,.06)+vec2(.64*hill,1.3*crest));
  float rust=smoothstep(.53,.73,vein*.71+.29*silt);
  vec3 slate=mix(vec3(.036,.039,.051),vec3(.204,.176,.173),valley);
  col=mix(slate+groundTint*.072*strata,vec3(.421,.153,.064),rust*.84);
 }else if(planet==28.){
  vec3 plateau=groundTint*vec3(.63,.53,.42);
  vec3 beds=mix(vec3(.145,.076,.057),vec3(.48,.266,.143),strata);
  col=mix(plateau,beds,clamp(.24+slope+.57*hill,0.,1.))*(1.+wind*.094);
 }else{
  vec3 rock=planet==30.?vec3(.041,.032,.037):groundTint;
  float shatter=smoothstep(.12,.52,abs(silt-.5)*1.7+.3*grit);
  col=rock*(.147+.38*crest+.246*valley+.16*shatter);
  col=mix(col,col*.44+vec3(.013,.012,.014),slope*.49);
 }
 return col;
}
#endif
// Wavelets become unresolvable at grazing angles. Keep progressively
// longer wind streaks in the reflection as the footprint on the sea grows.
vec2 seaNormal(vec2 p){
 vec2 wind=normalize(tideField.xz+vec2(1e-8,0.));
 mat2 axes=mat2(wind,vec2(-wind.y,wind.x));
 vec2 q=p*axes;
 vec2 flow=vec2(-tClock,.08*tClock);
 vec2 longSea=texture2D(rocks,(q*vec2(.007,.008)+flow*.027)/256.).rg-.5;
 vec2 crossSea=texture2D(rocks,((q+vec2(.4,-.79)*q.yx)*.018+flow*.08)/256.).ba-.5;
 vec2 swell=texture2D(rocks,(q*vec2(.037,.021)+flow*.12+longSea*1.7+crossSea)/256.).gb-.5;
 vec2 rough=texture2D(rocks,(q*vec2(.21,.089)+flow*.46+swell*1.2)/256.).rg-.5;
 vec2 chop=texture2D(rocks,(q*vec2(1.71,.89)+flow*1.11+rough)/256.).ba-.5;
 vec2 capillary=texture2D(rocks,(q*vec2(8.9,5.1)+flow*3.4+chop)/256.).gb-.5;
 vec2 slope=.143*longSea+.216*crossSea+.26*swell+.369*rough+.367*chop+.29*capillary;
 return axes*(slope*vec2(1.,.72));
}
// White water collects on the steep face of a crest, then persists
// briefly in the lee. Mip filtering removes the bubble texture first.
float whiteWater(vec2 p,float rough,float speck,float waves,float dist){
 float wind=grWeather.y;
 vec2 q=mat2(.933,-.36,.36,.933)*p;
 float crests=sin(q.x*.1361-1.155*tClock+.41*(rough-.5));
 float after=sin(q.x*.1361-1.155*tClock+.53+.74*waves);
 vec2 drive=q-vec2(1.51,-.47)*tClock;
 float packet=texture2D(rocks,drive*vec2(.022,.031)/256.).b;
 vec2 broken=texture2D(rocks,drive*vec2(.73,.24)/256.).xy;
 float streak=texture2D(rocks,(drive*vec2(3.21,.97)+broken*1.72)/256.).g;
 float lift=.82*vRidge+.18*(.5+.5*crests);
 float breakage=.35*broken.x+.19*broken.y+.15*rough+.09*streak+.03*speck+.19*packet;
 float lip=smoothstep(.765,.921,lift+.32*(breakage-.48)+.124*wind);
 float retreat=smoothstep(.49,.97,after)*smoothstep(.52,.81,vRidge);
 float gaps=smoothstep(.395,.676,breakage+.086*wind);
 float fringe=1.-smoothstep(.005,.162,abs(.24*rough+.59*streak+.17*waves-.41));
 float foam=lip*(.14+.68*gaps)+retreat*fringe*gaps*.44;
 return foam*(.53+.47*wind)*(1.-smoothstep(148.,630.,dist));
}
// Look through the unlit, deep face of a distant tidal bore. Project the
// falling foam down its side in metres so it stays legible at grazing angles.
vec4 tidalFace(vec2 p,float day,float dist){
 float mask=smoothstep(.031,.28,vRidge)*smoothstep(80.,315.,dist);
 if(mask<.001)return vec4(0.);
 vec2 across=normalize(vec2(-tideField.z,tideField.x)+vec2(1e-8,0.));
 vec2 q=vec2(dot(p,across),vTerrain.y*2.53);
 float mip=clamp(log2(max(.01,dist*.00019)),0.,2.);
 vec3 eddy=textureLod(rocks,(q*vec2(.004,.006)+vec2(.008,-.013)*tClock)/256.,mip).rgb;
 vec3 flow=textureLod(rocks,(q*vec2(.017,.011)+vec2(.025,.11)*tClock+eddy.rg*1.72)/256.,mip).rgb;
 vec3 fall=textureLod(rocks,(q*vec2(.062,.043)+vec2(.051,.39)*tClock+flow.gb*2.7)/256.,mip).rgb;
 vec3 foam=textureLod(rocks,(q*vec2(.185,.146)+vec2(-.16,.83)*tClock+fall.rg*2.2)/256.,mip+.25).rgb;
 float rill=dot(vec4(eddy.b,flow.r,fall.b,foam.r),vec4(.17,.33,.32,.18));
 float line=vRidge+.38*(rill-.5)+.07*(fall.g-.5);
 float white=smoothstep(.562,.877,line);
 float plume=smoothstep(.42,.745,rill+.15*line);
 vec3 deep=vec3(.0019,.011,.021);
 vec3 face=mix(deep,vec3(.018,.117,.145),rill*rill+line*.11);
 face+=vec3(.056,.137,.15)*plume*plume*line;
 face=mix(face,vec3(.49,.763,.866)*(.58+.92*foam.b),white*(.66+.34*plume));
 return vec4(face*(.08+.92*day),mask);
}
vec3 openWaterColor(vec2 p,float silt,float grit){
 float chop=sand(p*.6+vec2(tClock*.62,.0)+silt);
 vec3 water=mix(vec3(.001,.018,.036),vec3(.009,.082,.14),chop);
 return water+vec3(.014,.049,.043)*smoothstep(.61,.79,chop+grit*.117);
}
vec3 mixGround(){
 vec2 p=vTerrain.xz+patchOffset;
 vec2 broad=planet>=11.?p:(anchor.xz+p);
 float hill=sand(broad*.013);
 float crest=sand(broad*.0019+2.7*hill);
 float silt=sand(p*.52+hill*1.72);
 float grit=sand(p*7.8+silt*.67);
 float dust=grain(p*48.);
#ifdef OPEN_OCEAN
 vec3 col=openWaterColor(p,silt,grit);
#else
 float valley=smoothstep(.22,.6,crest*.7+hill*.35);
 float crag=abs(2.*silt-1.);
 vec3 col;
 if(planet>=20.){
  col=proceduralSoil(p,hill,crest,silt,grit,valley);
  if(planet>=28.&&planet!=30.){
   float chop=sand(p*.43+vec2(tClock*.62,.0)+silt);
   vec3 surf=mix(vec3(.001,.017,.041),vec3(.011,.096,.135),chop);
   if(coast)surf+=vec3(.014,.049,.043)*smoothstep(.61,.79,chop+grit*.117);
   else surf+=vec3(.35,.47,.51)*smoothstep(.72,.89,chop+grit*.12);
   col=mix(col,surf,lakeCover());
  }
 }else if(planet==3.){
  float lava=smoothstep(.29,.83,silt*.72+grit*.28);
  vec3 sulfur=mix(vec3(.185,.044,.017),vec3(.64,.354,.083),valley);
  float rock=smoothstep(.165,.52,crag+hill*.33+max(.0,grit-.46)*1.25);
  vec3 basalt=mix(vec3(.038,.024,.021),vec3(.214,.113,.053),crest);
  col=mix(sulfur,basalt,rock*.85);
  col=mix(col,vec3(.59,.427,.18),.6*smoothstep(.47,.80,crest+crag*.3));
  float molten=pow(max(0.,1.-abs(hill-.486)*43.),3.)*smoothstep(.41,.69,silt)*smoothstep(98.,231.,length(p))*(1.-smoothstep(440.,900.,length(p)));
  col+=vec3(.62,.095,.01)*molten;
 }else if(planet==4.){
  float line=abs(sand(p*vec2(.007,.03)+silt*.31)-.52);
  float stress=abs(sand(p*vec2(.076,.29)+1.2*hill)-.513);
  col=mix(vec3(.43,.58,.73),vec3(.84,.923,.986),valley);
  col=mix(vec3(.38,.172,.074),col,smoothstep(.002,.047,line));
  col*=mix(vec3(.38,.62,.77),vec3(1.),smoothstep(.0,.027,stress));
 }else if(planet==11.){
  float chop=sand(p*vec2(.43,.88)+vec2(.34,-.19)*tClock+silt*.35);
  float foam=smoothstep(.768,.944,chop+grit*.11+.068*vRidge);
  col=mix(vec3(.001,.014,.026),vec3(.008,.066,.094),chop);
  col+=vec3(.114,.23,.277)*foam;
  col=mix(col,vec3(.012,.141,.174),.85*vRidge);
 }else if(planet==13.){
  // Cut sandstone beds remain level across slopes. Wind ripples are
  // strongest on the flatter sand fans at the foot of the scarps.
  float depth=vTerrain.y+.87*hill+.86*silt+5.9*crest;
  float terrace=sin(.71*depth+sin(.088*depth)*2.1)*.39+.22*sin(.106*depth)+.22*sin(1.7*depth+grit);
  float grainBed=smoothstep(-.4,.51,terrace*.66+hill-.52);
  float sandflat=1.-smoothstep(220.,920.,vTerrain.y);
  float ripple=duneRelief(p,hill,silt,grit)*sandflat;
  col=mix(vec3(.137,.032,.014),vec3(.572,.222,.063),grainBed);
  col=mix(col,vec3(.625,.35,.157),sandflat*(.36+.45*crest));
  col*=.88+.14*ripple+.22*grit;
 }else if(planet<0.){
  col=mix(vec3(.073,.051,.056),vec3(.38,.185,.094),valley);
  col=mix(col,vec3(.41,.364,.327),smoothstep(.54,.71,crest));
 }else if(planet==0.){
  col=mix(vec3(.076,.124,.045),vec3(.252,.218,.088),hill);
  col=mix(col,vec3(.035,.076,.027),smoothstep(.35,.52,crest+crag*.22));
  if(grTerrain==1.){
   float snow=smoothstep(.21,.56,hill*.59+crest*.33+.26*grit-.38*crag);
   col=mix(vec3(.164,.159,.147),vec3(.724,.836,.944),snow);
  }else if(grTerrain==2.){
   col=mix(vec3(.019,.016,.018),vec3(.194,.116,.073),.37*crest+.41*hill+.22*grit);
   col*=.76+.41*silt+.27*crag;
  }else if(grTerrain==3.){
   vec2 road=abs(p);
   float radius=length(p);
   float lane=min(road.x,road.y);
   vec2 bond=abs(fract(p*.59)-.5);
   float seam=smoothstep(.481,.499,max(bond.x,bond.y));
   vec3 slab=vec3(.21,.225,.231)*(1.-seam*.52);
   float walkway=min(abs(road.x-17.8)-4.5,abs(road.y-12.4)-3.);
   float promenade=min(walkway,abs(radius-22.)-4.);
   col=mix(col,slab,1.-smoothstep(-.1,.09,promenade));
   if(road.x>83.){
    vec2 blocks=abs(mod(p,vec2(51.,48.))-vec2(25.5,24.));
    float alley=min(blocks.x,blocks.y);
    vec3 surface=mix(vec3(.029,.031,.038),slab*.74,smoothstep(4.5,4.7,alley));
    surface+=vec3(.512,.439,.238)*(1.-smoothstep(.082,.124,alley));
    float distant=smoothstep(160.,480.,radius);
    vec3 parcel=vec3(.058,.071,.089)*(.35+1.09*hill+.42*grit);
    col=mix(col,surface,1.-smoothstep(8.,10.,alley));
    col=mix(col,parcel,distant);
   }
   if(lane<11.3||radius<18.3){
    float marking=1.-smoothstep(.076,.124,min(abs(lane-10.67),abs(lane-5.22)));
    float centre=1.-smoothstep(.051,.138,abs(lane-.14));
    float gap=smoothstep(18.,19.,radius);
    vec3 asphalt=vec3(.038,.041,.046)*(.84+.37*grit);
    vec3 paint=vec3(.84,.89,.93)*marking+vec3(.768,.443,.082)*centre;
    col=asphalt+paint*gap;
   }
   float pad=1.-smoothstep(.117,.16,abs(radius-15.56));
   col+=vec3(.92,.56,.154)*pad;
   vec2 lamp=vec2(road.x-14.77,mod(p.y+14.5,21.)-10.5);
   col+=vec3(.972,.635,.252)*exp(-dot(lamp,lamp)*.064)*smoothstep(-224.,-216.,p.y)*(1.-smoothstep(-24.,-16.,p.y));
  }
  if(sea>.5)col=openWaterColor(p,silt,grit);
 }else{
  vec3 tones=planet==1.?vec3(.175,.166,.163):planet==5.?vec3(.4,.36,.33):vec3(.19,.178,.166);
  col=tones*(.32+.79*crest+.33*valley);
  if(planet==1.&&vGround.x>.5){
   vec2 ring=vTerrain.xz-vec2(200.,15.);
   float edge=length(ring)+17.*(crest-.5);
   float inner=smoothstep(425.,530.,edge)*(1.-smoothstep(545.,621.,edge));
   float debris=sand(ring*.023+hill);
   col*=vec3(1.48,1.52,1.48)*(1.02-.4*inner+.53*(debris-.5));
  }
 }
#endif
 col*=.55+.43*silt+.24*grit+.29*dust;
 col*=mix(.48,1.05,smoothstep(.04,.77,hill*.38+grit*.62));
 if(sea<.5){
  float soil=clamp(grains(p).b*2.9,.18,1.58);
  float overprint=grKind>0.?.56:planet>=20.?.49:planet==13.?.46:.31;
  float soilGrain=mix(soil*soil,1.,overprint)*(1.-grWeather.x*.32);
  col*=coast?mix(soilGrain,1.,lakeCover()):soilGrain;
 }
 return col;
}
`,de=`// Mann's near-field ice. Distances are in metres in the local tangent frame.
// The albedo, specular roughness and fine relief share one fracture field.
varying vec3 icePoint;
varying vec3 iceNormal;
uniform sampler2D rocks;
uniform vec3 direction;
uniform vec3 iceEast;
uniform vec3 sunVec;
uniform vec2 patchOffset;
uniform float tClock;
uniform float fade;
uniform float iceHeight;
uniform float iceCover;
#ifdef ICE_SLAB
 varying vec3 iceCut;
#else
 uniform vec3 iceSun;
 uniform sampler2D iceShade;
 vec2 shadowCoord(vec2 p){
  return .5+sign(p)*(sqrt(abs(p)+9.)-3.)/74.;
 }
 float iceShadow(vec2 p){
  if(iceCover<.001||dot(p,p)>2250000.)return 1.;
  vec2 slope=iceSun.xz/max(.22,iceSun.y);
  vec2 foot=textureLod(iceShade,shadowCoord(p),0.).rg;
  float nearBlock=textureLod(iceShade,shadowCoord(p+4.4*slope),0.).r*48.;
  float farBlock=textureLod(iceShade,shadowCoord(p+13.*slope),0.).r*48.;
  float shadow=max(smoothstep(2.,6.,nearBlock),smoothstep(8.,18.,farBlock));
  float solar=shadow*smoothstep(-.1,.22,iceSun.y)*smoothstep(60.,136.,length(p));
  return 1.-iceCover*max(.48*foot.g,.43*solar);
 }
#endif

vec4 iceNoise(vec2 p){
 // Hermite interpolation hides the noise tile's square cells on the ice.
 vec2 dx=dFdx(p/256.),dy=dFdy(p/256.);
 vec2 q=fract(p);
 p=floor(p)+q*q*(3.-2.*q);
 return textureGrad(rocks,(p+.5)/256.,dx,dy)-.5;
}
vec4 glacier(out vec2 relief,out float spindrift){
 vec2 p=icePoint.xz+patchOffset;
 vec3 n=normalize(iceNormal);
 float slope=length(n.xz);
 const mat2 wind=mat2(.91,-.415,.415,.91);
 const mat2 turn=mat2(.61,.792,-.792,.61);
 vec2 q=wind*p;
 vec4 shelf=iceNoise(q*.00166);
 vec4 basin=iceNoise(turn*q*vec2(.004,.009)+shelf.xy*.96);
 vec4 fold=iceNoise(q*vec2(.011,.028)+basin.zw*.93+shelf.xy*2.7);
 vec4 wall=iceNoise(turn*q*vec2(.068,.102)+fold.xz*.78+basin.yz*2.17);
 vec4 shards=iceNoise(q*vec2(.08,.27)+wall.rg*.56+fold.zy*.41);
 vec4 ripples=iceNoise(turn*q*vec2(.68,1.35)+shards.ag*.52);
 vec4 grit=iceNoise(q*5.26+ripples.xy*.63);
 vec4 sparkle=texture2D(rocks,q*2.15/256.)-.5;

 // Bands of compressed, optically dense ice show through on exposed flanks.
 float height=icePoint.y+43.*shelf.z+14.*basin.b+4.3*fold.y+.56*wall.a;
 vec2 section=vec2(dot(q,vec2(.007,-.009)),.037*height);
 float layers=iceNoise(section).r+.53*iceNoise(section*3.4).g+.27*iceNoise(section*11.7).b;
 float core=clamp(.53+.33*layers+.36*basin.r+.35*fold.r+.31*wall.a+.21*shards.a,0.,1.);

 // A primary shear fracture is displaced at progressively smaller scales.
 // Fade seams narrower than a pixel, including at the grazing horizon.
 float rift=basin.g+.23*fold.z+.045*wall.x+.011*shards.z;
 float span=abs(rift);
 float fissure=(1.-smoothstep(.004,.025,span))*(1.-smoothstep(.012,.08,fwidth(rift)));
 float shelfEdge=(1.-smoothstep(.011,.073,span))*(1.-smoothstep(.032,.16,fwidth(rift)));
 float stress=shards.x+.69*wall.z+.11*ripples.x;
 float crack=(1.-smoothstep(.006,.057,abs(stress)))*(1.-smoothstep(.055,.21,fwidth(stress)));

 // Wind-scoured hollows expose blue ice. Loose snow settles preferentially
 // on horizontal surfaces and drifts into the lee of each pressure ridge.
 vec2 flow=q+vec2(.33,-.48)*wall.g+4.15*fold.rg+13.5*basin.xz;
 float scour=iceNoise(flow*vec2(.051,.36)).g+.44*iceNoise(flow*vec2(.18,1.65)).r;
 float deposit=.50+scour*.28+.37*shelf.w+.59*basin.a+.31*fold.y+.29*wall.r+.16*shards.r+.087*ripples.r;
 float snow=smoothstep(.18,.67,deposit-.56*shelfEdge-.73*slope);
 float shade=smoothstep(.09,.74,.62+shelf.x*.26+basin.z*.36+fold.w*.44+wall.g*.35+shards.x*.18);
 float occlusion=.67+.33*shade;
 #ifdef ICE_SLAB
  // Caps collect fresh snow, while the sheared faces expose an older core.
  float cap=smoothstep(.52,.98,n.y)*smoothstep(.16,.62,iceCut.y);
  snow=mix(.16*snow,1.,cap);
  core=clamp(core*.82+.27*iceCut.y+.05,0.,1.);
  occlusion*=.34+.66*smoothstep(-.17,.73,iceCut.y);
 #endif
 vec3 ice=mix(vec3(.027,.071,.104),vec3(.251,.472,.579),core*core);
 ice+=vec3(.063,.088,.093)*smoothstep(.41,.78,core+layers*.33);
 ice*=.84+.19*shade+.22*grit.b;
 ice*=1.-.49*crack;
 vec3 powder=mix(vec3(.14,.265,.365),vec3(.704,.79,.892),shade);
 powder*=.923+.16*scour+.133*shards.x+.146*ripples.g+.19*grit.g+.17*sparkle.b;
 vec3 col=mix(ice,powder,snow);
 col*=occlusion*(1.-fissure*.81);
 // Filter the slopes themselves. Differentiating a sharp ice fissure
 // in screen space shimmers and aliases badly at grazing incidence.
 vec2 slopeNoise=.063*fold.xy+.091*wall.rg+.113*shards.xw+.121*ripples.ba+.135*grit.yz;
 slopeNoise+=.181*sparkle.rg+vec2(.02,.115)*snow*scour;
 relief=slopeNoise*wind;
 // Drifting fine ice skims the snow; the ice and relief stay fixed.
 vec2 gust=q-vec2(4.3,-.48)*tClock;
 float plume=iceNoise(gust*vec2(.024,.068)+.34*wall.xy).a;
 float flakes=iceNoise(gust*vec2(.093,.91)+.73*plume).b;
 spindrift=smoothstep(.035,.49,plume+.39*flakes)*(.22+.78*snow);
 return vec4(col,snow);
}

vec3 iceRelief(vec3 n,vec2 slope){
 vec3 grad=mat3(viewMatrix)*(iceEast*slope.x+cross(iceEast,direction)*slope.y);
 return normalize(n+grad-n*dot(grad,n));
}
vec3 frostLight(vec3 light,vec3 n,vec3 V,float dist,float snow,float spindrift){
 float altitude=dot(sunVec,direction);
 float day=.055+.945*smoothstep(-.236,.066,altitude);
 float dusk=exp(-abs(altitude+.052)*6.);
 float toward=max(0.,dot(-V,sunVec));
 float fresnel=pow(1.-clamp(dot(n,V),0.,1.),4.);
 float clear=1.-snow;
 light*=.68+.17*snow;
 light+=vec3(.075,.145,.20)*day*fresnel*(.19+.81*clear);
 vec3 fog=vec3(.253,.383,.548)*day+vec3(.304,.105,.032)*dusk*(.28+.72*toward);
 // A shallow layer of spindrift breaks up the bases of distant cliffs.
 float mist=spindrift*(1.-smoothstep(230.,600.,dist));
 light=mix(light,vec3(.633,.79,.917)*day,.112*mist);
 float tau=dist*(.000109+.00014*spindrift)+.12*spindrift;
 return mix(light,fog,1.-exp(-tau));
}
`,et=`varying vec2 uv0;
uniform sampler2D departure;
uniform sampler2D destination;
uniform sampler2D grain;
uniform float phase;
uniform float cruising;
uniform vec4 sphere;
uniform vec4 fieldAxis;
uniform vec4 engines;
uniform float prism;
uniform float aspect;
uniform float soften;
uniform float cockpit;
uniform float shortSide;
const float PI=3.14159265359;
float sq(float a){return a*a;}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float value(vec2 p){return textureLod(grain,p/256.,0.).x;}
float smoke(vec2 p){
 mat2 r=mat2(1.46,-1.47,1.47,1.46);
 float n=.5*value(p);
 p=r*p;n+=.25*value(p);p=r*p;n+=.14*value(p);
 p=r*p;n+=.075*value(p);return n+.035*value(r*p);
}
vec2 guarded(vec2 p){return vec2(1.)-abs(mod(p,vec2(2.))-1.);}
vec2 imageUV(vec2 p){
 #ifdef PERILUNE_NATIVE
 return vec2(p.x,1.-p.y);
 #else
 return p;
 #endif
}
vec3 chromatic(sampler2D image,vec2 center,vec2 uv,float split){
 vec2 x=uv-center;
 return vec3(texture2D(image,imageUV(guarded(uv+split*x))).r,texture2D(image,imageUV(guarded(uv))).g,texture2D(image,imageUV(guarded(uv-split*x))).b);
}
// Three families of rays meet at a caustic. Treat their separation as
// wavelength dependent. Use the same angle at either side of the wrap.
vec3 membrane(float rad,float diff,float a,vec2 normal,float t,float px,float energy,float amber){
 float bell=exp(-abs(diff)*6.55);
 vec2 p=normal*(4.35+diff*4.9);
 float cells=smoke(p+vec2(-.45*t,.83*t));
 float torus=sin(3.*a-.71*t+1.3*cells)*.051+sin(7.*a+.9*t)*.015;
 float lift=smoothstep(.03,.13,rad);
 float optic=sin(a*2.+t*.4)*.5+.5;
 vec3 azure=mix(vec3(.32,.23,.94),vec3(.07,.88,1.14),optic);
 vec3 bronze=mix(vec3(1.02,.35,.12),vec3(1.05,.81,.39),optic);
 vec3 hue=mix(azure,bronze,amber);
 vec3 reply=mix(vec3(1.,.51,.25),vec3(.11,.88,1.),amber);
 float path=diff-torus*lift;
 float hot=exp(-abs(path)*105.);
 float fine=exp(-abs(path)/max(px*.8,.0011));
 float arc=sin(6.*a+cells*4.+t);
 vec3 color=hue*(hot*.26+fine*.27)*(.36+.35*arc+.73*cells);
 float u=diff*(29.+13.*cells)+cells*2.7;
 float loop=sin(u*2.3+2.*a-t)+.37*sin(5.*a+u*.88+t*1.52);
 float sparks=exp(-abs(loop)*5.5)*hot;
 color+=vec3(.86,.94,1.)*sparks*.75;
 // A tilted set of arcs peels away from the contact surface, then
 // converges again. The fluted lines describe a shell, not a velocity field.
 float rim=diff-(.162+.076*sin(2.*a+t)+.021*cos(5.*a-t))*lift;
 float fil=exp(-abs(rim)*23.);
 float ridge=exp(-abs(rim)/max(px*.72,.0008));
 float winding=cos(a*3.+t*.68-.42);
 float distance2=diff+(.057+.035*winding)*lift;
 float highlights=exp(-sq(distance2*87.))*.17+exp(-abs(distance2)/max(px,.001))*.40;
 float glow=.5+.5*cos(a*3.+t*.43);
 color+=mix(hue,reply,.73)*(.13*fil+.78*ridge)*(.04+glow*glow*glow)*smoothstep(.07,.28,rad);
 color+=hue*highlights*(.24+.36*(1.+winding));
 float wave=sin(a*9.-t*1.3+diff*62.+cells*1.8);
 color+=mix(hue,reply,.16+.15*wave)*(.046+.043*cos(12.*u+4.*wave))*bell*glow;
 float spark=pow(max(0.,cos(3.*a-t*.61+cells*.43)),128.);
 color+=(vec3(.51,.89,1.)+reply*.6)*spark*(.15*bell+.89*hot+.53*fine)*lift;
 return color*energy;
}
// The craft is rendered after this pass. Distort the radiance behind the
// hull using the projected field poles, so banking the camera also moves
// the regions of compression and expansion. This is an optical illustration.
float profile(float x){
 // x is nonnegative. At the junction the field radius shrinks to .05
 // and even the near corners can drive a sinh/cosh implementation of
 // tanh past float range. The result already rounds to one at ten.
 return (tanh(min(10.,7.5*(x+1.)))-tanh(min(10.,7.5*(x-1.))))*.5;
}
vec3 achromat(float x){
 vec3 ice=vec3(.21,.89,1.3);
 vec3 gold=vec3(1.38,.49,.14);
 return mix(gold,ice,smoothstep(-.49,.46,x));
}
// Twin layers of ionized gas near the nacelle apertures. Polarized light
// splits into thin blue and warm caustics along the field's winding.
vec3 collector(vec2 p,vec2 axis,float t,float amp,float pixel){
 vec2 right=vec2(-axis.y,axis.x);
 float h=dot(p,axis),l=dot(p,right);
 float fade=exp(-abs(h)*4.5)*(1.-smoothstep(.0,.13,h));
 float trail=(.018+.016*sin(h*12.+t*1.6))*h;
 float width=max(pixel,.001);
 float path=abs(l-trail);
 float core=exp(-path/(width+.014*abs(h)));
 float halo=exp(-path*38.)*(.46+.28*cos(h*21.+t*2.7));
 vec3 hue=mix(vec3(.26,.26,1.),vec3(.05,.87,1.2),.5+.45*cos(h*13.+1.8*t));
 return amp*fade*(hue*(core*.57+halo*.32)+vec3(.6,.81,1.1)*exp(-length(p)*38.));
}
// A moving caustic has a short bright head and a long, dissipating tail.
// Both ends of the phase wrap are dark, so a lane never flashes on reset.
float glider(float phase,float span){
 float s=(fract(phase)-.63)/span;
 return smoothstep(-1.,-.12,s)*(1.-smoothstep(-.04,.105,s))*(.12+.88*exp(-abs(s)*4.8));
}
// Light shed by the wall, measured from its projected forward pole.
// Sky objects keep their own positions. These rays exist only in the
// energized envelope. Analytic widths keep thin rays stable on a phone.
vec3 currents(vec2 ray,float count,float t,float back,float px,float warp){
 float radius=max(.0001,length(ray));
 float lane=(atan(ray.y,ray.x+.000001)/(2.*PI)+.5)*count;
 float seed=hash(vec2(floor(lane),count));
 float tag=fract(seed*17.27+.38);
 float width=2.*PI*radius/count;
 float gap=abs(fract(lane)-.5+.36*(tag-.5))*width;
 float core=.00044+.00065*tag*tag;
 float footprint=max(px*.66,core);
 float strand=exp(-gap/footprint)*core/footprint;
 float haze=exp(-gap/(.0036+px))*.102;
 float depth=.58*log(radius)+seed*4.7;
 float time=t*(.73+.54*tag);
 float span=.22+.24*seed;
 float wave=mix(glider(depth-time,span),glider(-depth-time,span),back);
 float weight=smoothstep(.04,.31,radius)*smoothstep(3.*px,8.*px,width);
 vec3 cool=mix(vec3(.06,.68,1.26),vec3(.25,.31,1.42),warp);
 vec3 tint=mix(cool,vec3(.73,.96,1.29),tag);
 tint=mix(tint,vec3(1.3,.46,.18),smoothstep(.88,.97,seed)*(.85-.37*warp));
 return tint*(strand+haze)*wave*weight*(.5+1.9*seed);
}
vec3 fieldSky(vec2 shape,bool crossed){
 bool live=cruising>.5;
 float surge=max(0.,cruising-1.);
 bool warp=prism>3.5;
 float warpAmount=warp?1.:0.;
 float t=fieldAxis.w;
 float px=1./shortSide;
 float energy=sphere.w;
 float load=live?energy:smoothstep(.018,.28,phase)*(1.-smoothstep(.655,.99,phase));
 float release=live?0.:smoothstep(.35,.551,phase);
 float echo=live?0.:smoothstep(.554,.96,phase);
 vec2 pole=fieldAxis.xy;
 vec2 axis=length(pole)>.01?normalize(pole):vec2(.975,.2222);
 vec2 normal=vec2(-axis.y,axis.x);
 vec2 center=sphere.xy;
 float extent=length(shape)*.58;
 float size=sphere.z;
 // At the junction the two skies meet on an expanding wavefront. It has
 // reached beyond every image corner before the simulation changes frame.
 if(!live){
  center=mix(center,vec2(.5),release);
  size=mix(size*(.82+.18*load),extent+.165,release*release);
  if(crossed)size=mix(.05,extent+.34,1.-sq(1.-echo));
 }
 vec2 p=(uv0-center)*shape;
 float axial=dot(p,axis);
 float lateral=dot(p,normal);
 float stretch=length(pole)*((warp?.28:.12)+.19*surge);
 vec2 path=axis*(axial/(1.+stretch))+normal*lateral;
 float r=length(path);
 vec2 dir=path/max(r,.000001);
 float a=atan(dir.y,dir.x+.0000001);
 float mu=dot(dir,pole);
 float v=dot(dir,normal);
 float x=r/size;
 float wall=profile(x);
 float shell=4.*wall*(1.-wall);
 float trace=abs(r-size);
 float ripple=smoke(dir*4.2+vec2(.19*t,-.35*t));
 float thin=smoke(dir*17.5+vec2(-.81*t,.46*t)+2.4*ripple);
 float atPole=mu*mu;
 float front=mu+.3*fieldAxis.z*cos(2.*a);
 float shear=(.5-ripple)*.011+sin(a*5.+t*.84)*.0012;
 float focused=smoothstep(.0,.22,x);
 float lens=load*focused;
 // Red/blue shifts on the trailing/leading edge of the moving wall.
 // Fade lensing near the frame boundary instead of stretching edge texels.
 vec2 inset=min(uv0,1.-uv0)*shape;
 float guard=smoothstep(.0,.074,min(inset.x,inset.y));
 vec2 bend=dir*((.046+.036*mu)*shell+.007*wall*x+shear*shell);
 bend+=pole*(.023*wall-.018*shell);
 bend+=normal*(.014*v*mu*shell);
 if(warp)bend=dir*(.045*wall*x+.033*shell)+pole*.035*wall;
 bend+=surge*shell*(.019*dir-.012*pole);
 vec2 shift=guard*lens*bend/shape;
 float split=(.003*wall+.029*shell)*lens*guard;
 // Bound chromatic separation in screen pixels during a sustained run.
 // A distant point stays a star even on a large Retina display.
 if(live)split=min(split,(.29*wall+1.24*shell)*px/max(.12,length(p)));
 vec3 bg;
 if(live||crossed){
  bg=chromatic(destination,center,uv0-shift,split);
 }else{
  vec3 start=chromatic(departure,center,uv0+shift,-split);
  vec2 farUV=vec2(.5)+(uv0-center)*(1.+(.52+.3*warpAmount)*load*(1.-release))-shift;
  vec3 end=chromatic(destination,vec2(.5),farUV,split);
  float opening=smoothstep(.212,.476,phase);
  float aperture=1.-smoothstep(-.04,.04,r-size*opening+.32*shear);
  bg=mix(start,end,aperture*smoothstep(.209,.321,phase));
 }
 vec3 glow=vec3(.0);
 if(!warp){
  float g=(r-size)+shear;
  float ray=sin(3.*a-.86*t+ripple*4.7);
  float line=exp(-abs(g)/max(.00115,.98*px));
  float flare=exp(-abs(g)/.014);
  float facet=.22+.53*sq(ray)+.82*atPole;
  float pool=exp(-sq((g+.012)*19.));
  float silk=cos(179.*g+thin*4.1+ripple*6.4+.84*t);
  float ring=exp(-abs(g-.024-.013*ray-.031*v)/max(.0012,1.28*px));
  float inner=exp(-abs(g+.056+.033*v+.027*sin(a*2.-t*.62))/max(1.22*px,.0011));
  float spot=pow(abs(clamp(dot(dir,axis),-1.,1.)),28.);
  vec3 tint=achromat(front);
  glow+=tint*(line*.84+flare*.27+pool*(.051+.047*silk))*facet;
  glow+=mix(tint,vec3(.98,.92,1.),.61)*(.31*line+.13*flare)*(.17+2.6*spot);
  glow+=mix(tint,vec3(.48,.35,1.),.38)*(ring*.47+inner*.23)*sq(ray);
  glow+=tint*exp(-trace*10.)*(.014+.072*atPole)*(.45+.82*thin);
  // A pair of shear lobes travels along the projected bow and stern.
  float knots=pow(max(0.,cos(5.*a+.66*t+2.2*ripple)),50.);
  glow+=vec3(.56,.94,1.1)*knots*(line+.24*pool)*.84;
  bg*=1.+load*shell*(.23*front-.14);
 }else{
  // Layered translucent contours with a swept, paired wake on the aft
  // side. The filaments belong to the field, never to the star catalogue.
  float psi=dot(dir,axis);
  float bow=1.-smoothstep(-.98,.46,psi);
  float depth=(r-size)/max(.21,size);
  float arcs=sin(3.*a+1.55*ripple+.62*t)+.64*cos(6.*a-.71*t);
  float b=depth+.048*arcs+.016*thin+.097*bow;
  float seam=exp(-abs(b)*size/max(.0014,1.1*px));
  float pulse=exp(-abs(b)*12.);
  float blue=exp(-abs(b-.059-.047*sin(4.*a-.7*t))*87.);
  float red=exp(-abs(b-.091-.061*sin(4.*a-.7*t))*150.);
  float fan=cos(63.*b+arcs*6.+4.7*thin+2.55*t);
  float wing=pow(1.-min(1.,abs(lateral)/max(.001,size)),3.);
  vec3 hue=mix(vec3(.25,.22,.98),vec3(.09,.8,1.42),.55+.45*cos(2.*a+.72*t));
  float radiant=.22+wing*1.18+bow*.34+sq(arcs)*.18;
  glow+=hue*(.76*seam+.22*pulse+.094*blue)*radiant;
  glow+=vec3(1.06,.22,.1)*red*pow(abs(arcs)*.6,3.);
  glow+=hue*shell*(.048+.036*fan)*(.32+bow+thin);
  glow+=vec3(.69,.85,1.23)*pulse*(.25+.75*wing)*(.55+.35*fan);
  if(cockpit<.5){
   glow+=collector((uv0-engines.xy)*shape,axis,t,.85,px);
   glow+=collector((uv0-engines.zw)*shape,axis,t+.77,.85,px);
  }
  bg*=1.-.18*load*wall;
 }
 if(surge>.001){
  float back=1.-smoothstep(-.82,-.15,fieldAxis.z);
  vec2 source=p-pole*size*.85;
  float outside=smoothstep(.53,1.24,x);
  vec3 streams=currents(source,86.,t*.74,back,px,warpAmount);
  streams+=currents(source,163.,t+.68,back,px,warpAmount)*surge*.83;
  // The travelling low-frequency contours run at fixed phase rates.
  // Changing the throttle mixes their energy without jumping in time.
  float phaseR=log(max(.25,x))*1.56;
  float curl=.031*sin(4.*a+1.2*t)+.019*sin(7.*a-.89*t);
  float bow=glider(phaseR-t*.85+curl,.44);
  float wake=glider(phaseR-1.42*t-.5*curl,.27);
  float lobes=.27+.73*sq(cos(2.*a+.38*t));
  vec3 contour=mix(achromat(front),vec3(.19,.53,1.26),warpAmount*.86);
  float attenuation=exp(-1.55*abs(x-1.05));
  glow+=surge*contour*lobes*attenuation*(.18*bow+.13*surge*wake+.043*shell);
  glow+=surge*streams*outside*(1.15+.36*guard);
 }
 vec3 radiance=bg+glow*load*focused*(.58+.42*guard);
 if(!live){
  // Spectral glint that masks the coordinate swap without a full-frame flash.
  float flash=exp(-sq((phase-.554)*18.5));
  vec3 star=warp?vec3(.46,.69,1.35):vec3(.46,1.09,1.28);
  float rays=exp(-abs(p.y)*118.)*exp(-abs(p.x)*2.1)+exp(-length(p)*17.)*1.8;
  radiance+=star*flash*(.12+1.34*rays+.33*exp(-length(p)*2.7));
 }
 return radiance+(hash(gl_FragCoord.xy)-.5)/320.;
}
void main(){
 vec2 shape=vec2(aspect,1.)/min(aspect,1.);
 bool crossed=phase>=.554;
 float grand=min(1.,prism);
 float amber=clamp(prism-1.,0.,1.);
 if(soften>.5){
   float k=smoothstep(.22,.554,phase);
   vec3 base=texture2D(destination,imageUV(uv0)).rgb;
   if(!crossed)base=mix(texture2D(departure,imageUV(uv0)).rgb,base,k);
   gl_FragColor=vec4(base+vec3(.044,.075,.097)*exp(-sq((phase-.554)*7.)),1.);
   return;
 }
 if(prism>2.5){
   vec3 sky=fieldSky(shape,crossed);
   #ifdef PERILUNE_NATIVE
   gl_FragColor=vec4(clamp(sky,0.,4.2),1.);
   #else
   gl_FragColor=vec4(clamp(sky,0.,1.),1.);
   #endif
   return;
 }
 // A hole in the sky grows in angular size. Rays near the throat sample
 // different world cameras on opposite sides. No radial star trails.
 vec2 center=vec2(.5)+vec2(.124*(1.-cockpit),.124-.055*cockpit)/shape*(1.-smoothstep(.31,.548,phase));
 vec2 p=(uv0-center)*shape;
 float r=length(p);
 vec2 dir=p/max(.0001,r);
 float angle=atan(p.y,p.x+.0000001);
 vec2 side=vec2(-dir.y,dir.x);
 float extent=length(shape)*.53;
 float grow=smoothstep(.025,.305,phase);
 float surge=smoothstep(.345,.552,phase);surge*=surge;
 float radius=mix(.018+.242*grow+.093*smoothstep(.228,.43,phase),extent+.26,surge);
 if(crossed)radius=extent+.26;
 float sec=phase*3.45;
 float energy=smoothstep(.0,.154,phase)*(1.-smoothstep(.504,.575,phase));
 float pressure=smoke(dir*5.7+vec2(sec*1.3,-sec*2.9));
 float lens=smoke(dir*16.8+vec2(sec*1.8,-sec*5.3)+4.3*pressure);
 float fold=(pressure-.53)*.027+(lens-.5)*.010;
 float difference=r-radius+fold*energy;
 float d=abs(difference);
 float width=max(1.28/shortSide,.00117);
 float micro=smoothstep(360.,1070.,shortSide);
 float caustic=exp(-d*28.);
 float refraction=exp(-d*10.)*energy;
 float k=1.-smoothstep(-2.*width,width,difference);
 vec2 offset=dir*(.054+.029*lens)*pow(max(.0,refraction),.78)*(1.-surge*.72);
 offset+=side*(.018*refraction*(pressure-.33));
 vec3 base;
 if(!crossed){
  float magnification=1.+(.105+grand*.48)*grow*(1.-smoothstep(.33,.55,phase));
  vec2 portalUV=.5+(uv0-center)*magnification+offset/shape;
  vec3 through=chromatic(destination,vec2(.5),portalUV,.032*refraction);
  vec3 from=chromatic(departure,center,uv0-offset/shape,.035*refraction);
  base=mix(from,through,k*grow);
  // Fine plasma strands follow a rippling boundary layer. The turbulent
  // field is sampled on a circle to avoid an angular seam.
  vec2 coord=dir*(9.+difference*26.)+vec2(sec*2.,-sec*1.6);
  float foam=smoke(coord+vec2(pressure*4.,difference*57.));
  float broad=smoke(coord*2.9+vec2(lens*6.,difference*91.));
  float thread=mix(broad,smoke(coord*(5.+micro*5.)+vec2(foam*7.,difference*(198.+micro*218.))),.5+.5*micro);
  float ridges=pow(abs(sin((difference+.015*(foam-.5))*mix(121.,210.,micro)+lens*3.6)),4.);
  float veil=smoothstep(.29,.83,foam*.58+broad*.34+thread*.2);
  float fringe=exp(-d*21.)*(.25+1.93*veil*veil)*(.41+.62*ridges);
  float fire=exp(-abs(difference-.016*(foam-.4))*88.)*(.16+1.47*broad*broad);
  float shapeA=pressure+.19*sin(3.*angle+sec*.9)+.21*side.y;
  vec3 tone=mix(vec3(.26,.22,.93),vec3(.099,.765,1.18),smoothstep(.13,.75,shapeA));
  vec3 heat=mix(tone,vec3(1.,.44,.20),smoothstep(.79,.99,shapeA));
  heat=mix(heat,mix(vec3(1.,.4,.15),vec3(1.,.85,.40),smoothstep(.14,.83,shapeA)),amber);
  float cut=exp(-d/(width*1.05));
  float outer=exp(-abs(difference-.017*pressure)*271.);
  float inner=exp(-abs(difference+.023*foam)*302.);
  float speck=pow(value(dir*104.+vec2(difference*226.,sec*9.)),10.);
  float arc=pow(value(dir*61.+vec2(sec*.51,0.)),4.)*exp(-d*13.);
  vec3 electric=heat*(.16*refraction+.46*fringe+fire+outer*.64+inner*.48+speck*caustic*3.2+arc*.16);
  electric+=vec3(.84,.99,1.)*(cut*1.72+.12*refraction+.53*fire);
  base*=1.-.32*refraction;
  base+=energy*electric;
  if(prism>.5&&d<.48){
   base+=membrane(radius,difference,angle,dir,sec,width,energy,amber)*(1.-smoothstep(.40,.48,d));
   float spark=exp(-abs(p.y)*155.)*exp(-abs(p.x)*2.65)*energy*grow;
   base+=mix(vec3(.07,.30,.56),vec3(.69,.31,.06),amber)*spark*.62;
  }
 }else{
  float echo=(phase-.554)/.446;
  float comoving=-.12+extent*1.35*(1.-pow(1.-echo,2.1));
  float wake=exp(-sq((r-comoving)*8.));
  vec2 curve=dir*(.034*wake+.048)*(1.-smoothstep(0.,.77,echo));
  base=chromatic(destination,vec2(.5),uv0+curve/shape,(.062*wake+.018)*(1.-echo));
  base+=mix(vec3(.031,.153,.235),vec3(.22,.105,.032),amber)*wake*(1.-echo);
  if(prism>.5){
   float crinkle=.039*sin(3.*angle+sec*.74)+.014*sin(7.*angle-sec*1.72);
   float path=r-comoving+crinkle;
   float halo=exp(-abs(path)*27.)*.175+exp(-abs(path)*228.)*.091;
   float trace=exp(-abs(path+.067+.043*cos(3.*angle-sec))*49.)*.138;
   float glow=.38+.61*sq(cos(angle*2.+sec*.29));
   base+=mix(vec3(.23,.72,1.),vec3(1.,.48,.21),amber)*(halo+trace)*glow*(1.-echo);
  }
 }
 // Short, diffuse overlap at the join covers the coordinate handoff.
 float sheet=exp(-sq((phase-.551)*15.7));
 vec3 tint=vec3(.285,.53,.66)*(1.-smoothstep(.535,.72,phase));
 base=mix(base,mix(vec3(.78,.93,1.),vec3(1.,.84,.65),amber),sheet*.62);
 base+=tint*sheet*(.58-r*.32);
 base+=(hash(gl_FragCoord.xy)-.5)/256.;
 // Preserve highlight radiance for the native scatter pyramid.
 #ifdef PERILUNE_NATIVE
 gl_FragColor=vec4(clamp(base,0.,1.+grand*1.65),1.);
 #else
 gl_FragColor=vec4(clamp(base,0.,1.),1.);
 #endif
}

`,tt=`varying vec3 vRay;
varying vec2 vScreen;
uniform sampler2D randomMap;
uniform vec3 eye;
uniform vec3 toSun;
uniform vec4 conditions;
uniform vec4 front;
uniform vec4 cameraClip;
uniform vec2 transport;
const mat3 flow=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);

float noise3(vec3 p){
 vec3 f=fract(p),cell=floor(p);
 f=f*f*(3.-2.*f);
 vec2 a=cell.xy+f.xy+vec2(37.,17.)*cell.z;
 return mix(textureLod(randomMap,(a+.5)/256.,0.).x,textureLod(randomMap,(a+vec2(37.5,17.5))/256.,0.).x,f.z);
}
// Randomly displaced, nested fracture paths. A fork shares a parent
// segment and then tapers into the surrounding fine dust.
float channel(float y,float seed){
 vec3 p=vec3(y*.002,seed,.89);
 return (noise3(p)-.5)*336.+(noise3(p*2.7)-.5)*154.+(noise3(p*7.9)-.5)*64.+(noise3(p*22.)-.5)*23.;
}
float arc(vec3 p){
 float y=p.y;
 float x=p.x-transport.y-conditions.x;
 float trunk=x-channel(y,11.8);
 float h=clamp(y/2310.,0.,1.);
 float fork=trunk+(1.-smoothstep(1004.,1860.,y))*(.36*(1860.-y)+.59*channel(y,14.2));
 float split=trunk-(1.-smoothstep(516.,980.,y))*(.49*(980.-y)+.37*channel(y,71.8));
 float filament=exp(-abs(trunk)*.071)+.39*exp(-abs(fork)*.131)+.24*exp(-abs(split)*.09);
 return (.91*exp(-abs(trunk)*.00146)+.94*filament)*(.43+.62*h);
}
float plume(vec3 p){
 float t=transport.x;
 // Rise over the nose and turn back into the shadow of the shelf.
 float h=max(0.,p.y*.00032);
 vec3 q=p*.00128+vec3(t*.013,-t*.073,t*.027);
 float billow=noise3(q+3.1*vec3(0.,h*(h-.52),h*h));
 q=flow*(q*2.08+billow*.51);
 float folds=noise3(q-vec3(.18,.92,.16)*t*.091);
 q=flow*(q*2.23+folds*.64);
 float fracture=noise3(q+vec3(.36,.1,-.28)*t*.21);
 float grit=.5;
 if(cameraClip.w>.5)grit=.73*noise3(2.84*flow*q)+.27*noise3(6.91*q+2.7*fracture);
 return billow*.448+.267*folds+.177*fracture+.108*grit;
}
float dust(vec3 p,float detail){
 float h=max(0.,p.y/front.w);
 float roll=1.-abs(h-.45)*1.8;
 float head=180.+310.*roll-1170.*h*h+(detail-.54)*1950.;
 float tail=-front.z+910.*h+495.*(detail-.5);
 float roof=smoothstep(.04,.31,.397+detail*1.13-h);
 float top=1.-smoothstep(.75,1.10,h);
 float base=1.-smoothstep(-230.,105.,p.z-head);
 float back=smoothstep(tail-475.,tail+80.,p.z);
 float knots=smoothstep(.285,.73,detail);
 float body=base*back*roof*top*smoothstep(-175.,90.,p.y);
 float skirt=(1.-smoothstep(41.,516.,p.y))*smoothstep(-front.z,50.,p.z)*(1.-smoothstep(250.,990.,p.z));
 return body*(.23+knots*1.4)+skirt*knots*.43;
}
vec2 interval(float at,float rate,float a,float b){
 float inv=1./(rate<0.?min(-.0001,rate):max(.0001,rate));
 vec2 t=(vec2(a,b)-at)*inv;
 return vec2(min(t.x,t.y),max(t.x,t.y));
}
void main(){
 vec3 rd=normalize(vRay);
 vec3 start=vec3(eye.x,eye.y,eye.z-front.x-eye.x*front.y);
 vec3 march=vec3(rd.x,rd.y,rd.z-rd.x*front.y);
 vec2 z=interval(start.z,march.z,-front.z-545.,1120.);
 vec2 y=interval(start.y,march.y,-120.,front.w*1.12);
 float enter=max(max(z.x,y.x),8.);
 float leave=min(min(z.y,y.y),20500.);
 if(leave<=enter)discard;
 float steps=mix(13.,31.,cameraClip.w);
 // Keep stratified samples fixed to the screen. A paused photo does
 // not crawl, and the same camera pose resolves to the same image.
 float grain=fract(52.982*.999*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float spacing=min((leave-enter)/steps,328.);
 float t=enter+(.35+grain*.30)*spacing;
 float transmission=1.;
 // Use a continuous depth for opaque geometry. Basing it on the first
 // marching sample gives the ridges stripes when a dust bank passes over.
 float first=clamp(z.x+min(980.,.31*(z.y-z.x)),enter,leave);
 vec3 radiance=vec3(0.);
 float forward=pow(max(0.,dot(rd,toSun)),8.);
 vec3 day=vec3(1.,.693,.327)*(.66+forward*.47);
 vec3 raySun=vec3(toSun.x,toSun.y,toSun.z-front.y*toSun.x);
 for(int i=0;i<31;i++){
  if(float(i)>=steps||t>leave||transmission<.014)break;
  vec3 p=start+march*t;
  float turbulence=plume(p);
  float thick=dust(p,turbulence);
  if(thick>.004){
   float h=clamp(p.y/front.w,0.,1.);
   vec3 q=p+raySun*271.;
   float shade=dust(q,noise3(q*.0013+vec3(transport.x*.013,-transport.x*.073,transport.x*.027)));
   float sun=exp(-shade*2.16);
   float scallop=smoothstep(.18,.92,turbulence);
   float shelf=smoothstep(-1270.,250.,p.z);
   vec3 smoked=mix(vec3(.056,.013,.004),vec3(.39,.115,.024),clamp(.079+shelf*.29+scallop*.52+h*.29,.0,1.));
   vec3 light=smoked*(.41+.84*sun+.32*scallop)+day*(.027+.48*sun)*(.27+.89*h+.21*scallop);
   if(conditions.y>.009)light+=conditions.y*arc(p)*vec3(1.5,.87,.58);
   float extinction=1.-exp(-.0056*thick*spacing);
   radiance+=transmission*light*extinction;
   transmission*=1.-extinction;
  }
  t+=spacing;
 }
 float alpha=1.-transmission;
 if(alpha<.009)discard;
 float weight=conditions.w*(1.-smoothstep(13200.,20200.,first));
 vec3 col=radiance/max(.007,alpha);
 float aerial=(1.-exp(-first*.000057))*.66;
 col=mix(col,vec3(.93,.73,.47),aerial);
 // Visibility at the observer also drives scene fog. As the eye enters
 // the front, the two converge on the same diffuse amber radiance.
 if(conditions.z>.001){
  // A low, fast layer sheds streamers ahead of the denser core.
  vec3 advect=vec3(-12.,2.,67.)*transport.x;
  vec3 whorl=(eye+rd*77.-advect)*vec3(.016,.038,.007);
  float nearCloud=plume(whorl*638.);
  float shear=noise3(whorl*vec3(1.72,5.6,1.91)+nearCloud*1.82);
  vec3 dustLight=mix(vec3(.194,.055,.012),vec3(.673,.265,.073),smoothstep(.20,.84,nearCloud*.62+shear*.38));
  col=mix(col,dustLight*(1.+conditions.y*.86),conditions.z*.74);
 }
 float along=max(cameraClip.x,first/max(.01,length(vRay)));
 float distance=max(along,conditions.z*cameraClip.z);
 gl_FragDepth=(cameraClip.y-cameraClip.y*cameraClip.x/distance)/(cameraClip.y-cameraClip.x);
 gl_FragColor=vec4(col,alpha*weight);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,nt=`varying vec3 chamber;
void main(){
 chamber=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,rt=`varying vec3 chamber;
uniform vec3 eye;
uniform vec3 toSun;
uniform vec3 haze;
uniform vec2 weather;
uniform sampler2D randomMap;
const mat2 turn=mat2(.8,.6,-.6,.8);
float grain(vec2 p){
 vec2 a=floor(p),b=fract(p);
 b=b*b*(3.-2.*b);
 return textureLod(randomMap,(a+b+.5)/256.,0.).x;
}
float turbulence(vec2 p){
 float v=grain(p)*.531;
 p=turn*p*2.08;v+=grain(p)*.255;
 p=turn*p*2.12;v+=grain(p)*.125;
 p=turn*p*2.04;v+=grain(p)*.062;
 return v+grain(turn*p*2.09)*.031;
}
float sat(float v){return clamp(v,0.,1.);}
float fissure(float a,float wide,float fade){
 float d=abs(fract(a+.5)-.5);
 return 1.-smoothstep(wide,wide+fade,d);
}
vec3 skyGlass(vec3 p,vec3 ray,float range){
 // A continuous weather picture projected on concentric plates of glass.
 // Its lighting follows the local day while the works remain illuminated.
 vec2 q=p.xz*.00106;
 float r=length(q);
 float time=weather.x,day=weather.y;
 float theta=atan(q.y,q.x);
 vec2 wind=vec2(.00198,.00054)*time;
 float broad=turbulence(q*1.73+wind);
 float billow=turbulence(q*5.31+wind*3.47+vec2(broad*.74,-broad*.57));
 float cotton=turbulence(q*12.7-wind*1.72+billow);
 float storm=smoothstep(.18,.84,broad*.61+billow*.35+cotton*.21);
 vec3 light=normalize(mix(normalize(vec3(.4,.8,.2)),toSun,.32*day));
 vec3 direction=normalize(vec3(q.x,1.3,q.y));
 float incident=sat(dot(direction,light));
 float halo=pow(incident,28.)+.57*pow(incident,7.)+1.6*pow(incident,360.);
 float contour=pow(sat(1.-abs(storm-.51)),5.);
 vec3 sky=mix(vec3(.047,.115,.20),vec3(.143,.255,.37),sat(.58*billow+.4*incident));
 vec3 cloud=mix(vec3(.42,.49,.54),vec3(.134,.164,.186),sat(storm+cotton*.26));
 vec3 col=mix(sky,cloud,storm)+vec3(1.,.817,.62)*halo*(.32-.235*storm+.39*contour);
 col*=.16+day*.99;
 // Dark panel joints widen and attenuate with distance to the observer.
 float pixel=min(.031,.002+.0000068*range);
 float segment=theta*19.098593;
 float radial=r*6.;
 float detail=1.-smoothstep(1220.,3550.,range);
 float line=max(fissure(segment,.008,pixel*1.8)*detail,fissure(radial,.004,pixel));
 float rib=max(fissure(segment*.1666667,.003,pixel*.26),fissure(radial*.25,.005,pixel*.37));
 float facet=grain(vec2(floor(radial),floor(segment)));
 col*=.927+facet*.136;
 col*=1.-.53*line;
 col=mix(col,vec3(.017,.023,.025),rib*.82);
 float lightSeam=fissure(radial*.25+.014,.002,pixel*.16)*fissure(segment*.5,.135,.021);
 col+=vec3(.71,.378,.132)*lightSeam*detail;
 return col*(1.-.84*smoothstep(1.63,3.54,r));
}
vec3 rockWall(vec3 p,float distanceEye){
 // Crevices cut through old excavations. Levels of occupied tunnels are
 // visible beyond the hanging buildings, even when the ceiling goes dark.
 vec2 q=vec2(atan(p.z,p.x)*522.,p.y*.152);
 float cave=turbulence(q*vec2(.031,.017));
 float stone=turbulence(q*vec2(.134,.077)+cave*2.3);
 float cut=fract(q.y*.054);
 float ridge=smoothstep(.33,.86,.54*cave+.59*stone);
 float exposed=1.-smoothstep(.76,.985,cave+stone*.51+cut*.17);
 vec3 col=mix(vec3(.054,.066,.071),vec3(.041,.032,.029),ridge)*(.42+.64*cave)*(.39+.61*exposed);
 float layer=grain(vec2(floor(q.x*.072),floor(q.y*.054)));
 float occupation=smoothstep(.39,.54,layer)*exposed;
 float strip=fissure(q.y*.054,.008,.024)+.67*fissure(q.y*.054-.19,.005,.017);
 float lit=grain(floor(q*vec2(.78,.51)));
 col+=mix(vec3(.38,.62,.97),vec3(1.,.46,.171),smoothstep(.31,.41,layer))*strip*min(1.,.13+lit*1.36)*occupation;
 float flare=pow(sat(layer),8.)*fissure(q.x*.072,.022,.03)*strip;
 return col+vec3(1.42,.621,.33)*flare;
}
vec3 basin(vec3 p,vec3 ray){
 float t=weather.x;
 vec2 wind=vec2(.096,-.13)*t;
 vec2 q=p.xz;
 float waves=turbulence(q*.021+wind);
 float fine=turbulence(q*vec2(.082,.235)-wind*.83+waves*.61);
 float noise=turbulence(q*.0032);
 float coastline=noise*.53+.29*waves+.086*fine+.26*smoothstep(210.,2450.,length(q));
 float bare=smoothstep(.705,.72,coastline);
 vec2 reflected=q+vec2((fine-.48)*115.,(waves-.5)*53.);
 vec3 water=vec3(.017,.067,.083)*(.46+waves);
 vec3 n=normalize(vec3(.47*(fine-.5),1.,.46*(waves-.5)));
 float grazing=pow(1.-sat(dot(n,-ray)),3.);
 water+=vec3(.073,.124,.16)*(.31+grazing)*(.42+fine);
 float bronze=exp(-abs(reflected.x-17.)*.013)*(1.-smoothstep(-205.,0.,reflected.y));
 float lamp=(.31+.8*waves)*smoothstep(.43,.64,fine)*bronze;
 float gleam=pow(sat(dot(reflect(ray,n),normalize(vec3(.45,.83,.31)))),37.);
 water+=vec3(1.,.47,.19)*lamp+vec3(.63,.73,.77)*gleam;
 float slip=pow(sat(1.-abs(coastline-.706)*47.),2.);
 return mix(water,vec3(.037,.038,.034)*(.86+waves),bare)+vec3(.24,.51,.51)*slip*.24;
}
void main(){
 vec3 direction=chamber-eye;
 float range=max(length(direction),.01);
 vec3 ray=direction/range;
 bool roof=chamber.y>699.95;
 bool water=chamber.y< -467.95;
 vec3 col;
 if(roof)col=skyGlass(chamber,ray,range);
 else if(water)col=basin(chamber,ray);
 else col=rockWall(chamber,range);
 float opacity=1.-exp(-range*range*(roof?.00000013:water?.00000023:.000000078));
 vec3 mist=haze*mix(.5,1.43,smoothstep(-454.,650.,chamber.y));
 col=mix(col,mist,opacity);
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,it=`varying vec3 chamber;
uniform vec3 eye;
uniform vec3 emission;
uniform vec4 cone;
uniform vec3 mountPoint;
uniform vec3 beamAxis;
uniform vec2 weather;
uniform sampler2D randomMap;
float grain(vec2 p){
 vec2 a=floor(p),b=fract(p);
 b=b*b*(3.-2.*b);
 return textureLod(randomMap,(a+b+.5)/256.,0.).x;
}
// Integrate a finite shaft of light inside its actual conical bounds.
// Moving dust is evaluated in the chamber frame and the geometry depth
// test cuts the shaft off against nearby steelwork.
void main(){
 vec3 line=chamber-eye;
 float range=max(length(line),.001);
 vec3 ray=line/range;
 float cosa=dot(ray,beamAxis);
 vec3 start=eye-mountPoint;
 float hz=dot(start,beamAxis);
 float ortho=max(.007,1.-cosa*cosa);
 float closest=(cosa*hz-dot(ray,start))/ortho;
 float axial=clamp((hz+cosa*closest)/cone.x,0.,1.);
 float width=mix(cone.y,cone.z,axial);
 float halfSpan=width*inversesqrt(ortho);
 float first=max(range,closest-1.22*halfSpan),last=max(first,closest+1.22*halfSpan);
 float weight=0.;
 for(int i=0;i<7;i++){
  float t=mix(first,last,(float(i)+.5)/7.);
  vec3 p=start+ray*t;
  float along=dot(p,beamAxis);
  float portion=clamp(along/cone.x,0.,1.);
  float local=mix(cone.y,cone.z,portion);
  vec3 radial=p-along*beamAxis;
  float r2=dot(radial,radial)/max(1.,local*local);
  float density=exp(-3.7*r2)*(1.-smoothstep(.72,1.0,r2));
  float falloff=smoothstep(.0,.018,portion)*(1.-smoothstep(.48,1.,portion));
  vec2 q=vec2(p.x+p.z*.35,p.y+p.z*.16);
  float activity=grain(q*.018+weather.x*vec2(.044,-.068));
  weight+=density*falloff*(.68+.62*activity)/(1.+2.6*portion);
 }
 float phase=.78+.33*cosa*cosa+.91*pow(clamp(-cosa,0.,1.),8.);
 float amount=weight*(last-first)*phase/(7.*max(1.,cone.z));
 float a=clamp(cone.w*amount,0.,.9);
 gl_FragColor=vec4(emission,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,at=`varying vec3 groundPos;
varying vec3 groundNormal;
void main(){
 groundPos=position;
 groundNormal=normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,ot=`varying vec3 groundPos;
varying vec3 groundNormal;
uniform vec3 toSun;
uniform vec3 localEye;
uniform vec3 haze;
uniform vec3 ceiling;
uniform vec3 lowland;
uniform vec3 cliff;
uniform vec3 sunColor;
uniform vec3 fillColor;
uniform vec4 terrain;
uniform vec4 mood;
uniform vec4 craft;
uniform float stormLevel;
uniform float time;
uniform float radius;
uniform sampler2D randomMap;
uniform sampler2D siteDepth;
uniform sampler2D craftDepth;
uniform vec2 sunSlope;
const mat2 rotate=mat2(.8,.6,-.6,.8);
float grain(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return textureLod(randomMap,(i+f+.5)/256.,0.).r;
}
float fbm(vec2 p){
 float a=.51*grain(p);
 p=rotate*p*2.08;a+=.26*grain(p);
 p=rotate*p*2.06;a+=.132*grain(p);
 p=rotate*p*2.14;a+=.066*grain(p);
 return a+.033*grain(rotate*p*2.04);
}
float unitRange(float x){return clamp(x,0.,1.);}
vec2 atlasUV(vec2 uv,float page){
 if(mood.w!=4.)return uv;
 return vec2((uv.x+page)/3.,uv.y);
}
float coverage(vec2 uv,float h){
 float top=textureLod(siteDepth,uv,0.).x*1020.;
 return smoothstep(h+1.6,h+7.,top);
}
float visibility(vec3 p){
 float page=0.;
 if(mood.w==4.&&abs(p.x)>3265.){
  float origin=sign(p.x)*6530.;
  p.y+=(p.x-.5*origin)*origin/radius;
  p.x-=origin;
  page=origin<0.?1.:2.;
 }
 vec2 uv=(p.xz+sunSlope*p.y)/4096.+vec2(.45,.72)+.5/1024.;
 if(max(abs(uv.x-.5),abs(uv.y-.5))>.498)return 1.;
 // Four offset taps integrate silhouettes across a texel. Keep the
 // contact core sharp near foundations while softening tall structures.
 float h=max(-1.3,p.y);
 uv=atlasUV(uv,page);
 float level=textureLod(siteDepth,uv,0.).x*1020.;
 vec2 a=vec2(.871,.413)*(.83+smoothstep(42.,450.,level-h)*.648)/1024.;
 vec2 b=vec2(-a.y,a.x);
 if(mood.w==4.){a.x/=3.;b.x/=3.;}
 float shade=.4*coverage(uv,h)+.15*(coverage(uv+a,h)+coverage(uv-a,h)+coverage(uv+b,h)+coverage(uv-b,h));
 return 1.-shade*smoothstep(0.,.09,toSun.y);
}
// The cloud station floats over a wind-sheared layer of pink vapour. The
// geometry is only a depth limit. Probe the actual camera ray through the
// layer, with short sunward samples for shadows in each convective cell.
float venNoise(vec3 x){
 vec3 i=floor(x),f=fract(x);
 f=f*f*(3.-2.*f);
 vec2 p=i.xy+f.xy+i.z*vec2(37.,17.);
 return mix(textureLod(randomMap,(p+.5)/256.,0.).x,textureLod(randomMap,(p+vec2(37.5,17.5))/256.,0.).x,f.z);
}
vec3 cloudSea(vec3 p,vec3 v,float height,float day,float lightMask){
 // All coordinates are relative to the reference pressure level.
 float rayScale=1./max(.067,v.y);
 vec3 wind=time*vec3(19.,0.,5.8);
 float through=1.;
 vec3 scattered=vec3(0.);
 float halo=pow(max(0.,dot(-v,toSun)),8.);
 vec3 ref=vec3(p.x,height,p.z);
 vec3 shadowInk=vec3(.128,.033,.171);
 vec3 sunward=vec3(1.,.526,.462);
 vec3 phase=vec3(1.,.48,.29)*halo;
 vec3 offset=toSun*vec3(.0029,.0038,.0029)*77.;
 for(int i=0;i<18;i++){
  float u=(float(i)+.5)/18.;
  float y=-29.-u*384.;
  vec3 q=ref+v*((y-height)*rayScale);
  q.y=y;
  vec3 uv=(q+wind)*vec3(.0029,.0038,.0029);
  float large=venNoise(uv+vec3(0.,.61,u*.32));
  float billows=venNoise(uv*2.35+large+vec3(13.9,1.3,1.9)+wind*.00036);
  float lenses=venNoise(uv*6.28+billows*.9+vec3(1.7,-9.,12.2));
  float texture3=venNoise(uv*15.3+lenses+.00091*wind);
  float lumps=.5*large+.27*billows+.16*lenses+.07*texture3;
  float thick=smoothstep(.71,.90,lumps+.72*u)*smoothstep(.0,.11,u);
  if(thick>.001){
   float shadow=venNoise(uv+offset+vec3(0.,.61,u*.32));
   float exposed=clamp(.65+(large-shadow)*3.1+(billows-.5)*.49+(lenses-.5)*.47-u*.45,.0,1.2);
   vec3 tint=mix(shadowInk,vec3(.654,.168,.261),exposed*.58+.32*lumps);
   vec3 light=tint*(.21+.53*lightMask)+sunward*(.31+.47*halo)*exposed+phase*.21;
   float scatter=1.-exp(-thick*.382*min(3.,rayScale));
   scattered+=through*scatter*(light*day+shadowInk*.143+vec3(1.46,1.6,2.4)*mood.y*(.38+billows));
   through*=1.-scatter;
   if(through<.014)break;
  }
 }
 return scattered+shadowInk*through*(.29+day);
}
void main(){
 vec3 ray=localEye-groundPos;
 float dist=length(ray);vec3 view=ray/max(dist,.02);
 vec3 n=normalize(groundNormal);
 vec2 p=groundPos.xz;
 // The Ix freight cradle is a separate working elevator.
 if(mood.w==15.&&dot(p,p)<12769.)discard;
 float height=groundPos.y+dot(p,p)*(.5/radius);
 float climate=terrain.x;
 float seed=terrain.y;
 float wet=terrain.z;
 float density=terrain.w;
 vec2 drift=vec2(1.,-.28)*time;
 float sunlit=visibility(groundPos)*smoothstep(-.075,.037,toSun.y);
 vec2 uv=p+groundPos.y*vec2(.51,-.358);
 float broad=fbm(uv*.00183+seed*179.);
 float lightMask=1.-mood.x*.78*smoothstep(.35,.76,fbm(uv*.00049+drift*.0085+seed*384.));
 vec2 q=uv*.0127;
 float ridge=fbm(q+broad*3.1);
 float rock=fbm(uv*.077+ridge*2.3);
 vec2 dv=max(abs(dFdx(uv)),abs(dFdy(uv)));
 float footprint=max(dv.x,dv.y);
 float close=1.-smoothstep(.75,8.,footprint);
 float fines=mix(.5,fbm(uv*.64+rock),close);
 float grit=mix(.5,grain(uv*8.46),1.-smoothstep(.058,.49,footprint));
 vec2 perturb=textureLod(randomMap,(uv*.12+vec2(rock*.92,.0))/256.,0.).xy-.5;
 float slope=1.-n.y;
 float hard=smoothstep(.048,.48,slope+.25*ridge-.103);
 float diff=dot(n,toSun);
 vec3 albedo=mix(lowland,cliff,hard);
 vec2 basin=p+vec2(6530.,1050.);
 float royal=mood.w==4.?1.-smoothstep(.97,1.,max(abs(basin.x)/1310.,abs(basin.y)/856.)):0.;
 float water=wet*(1.-smoothstep(-1.25,1.9,height));
 // A twisted pair of ripples. Distance filtering is in world-space
 // metres per pixel, so the crests survive oblique orbital cameras.
 if(mood.w==2.){
  float seams=grain(vec2(q.x*.74,q.y*3.1)+fines*.21);
  float foamEdge=.057*sin(time*.78+rock*4.+p.x*.018);
  water=1.-smoothstep(-.79,-.08,height+foamEdge);
  albedo=mix(cliff,lowland,.33+.58*broad)*(.52+.28*ridge+.46*seams+.27*rock);
  n=normalize(n+vec3(perturb.x,0.,perturb.y)*(.053+.034*close));
 }else if(mood.w==3.){
  // Thin, wind-aligned hoarfrost exposes patches of the blue bedrock.
  float wind=fbm(uv*vec2(.0038,.046)+ridge*1.76);
  float frost=smoothstep(.367,.62,broad*.39+ridge*.25+.16*wind+fines*.116+rock*.22-.37*hard);
  float glaze=smoothstep(.50,.73,ridge*.49+.45*wind+.139*fines);
  albedo=mix(cliff*(.59+.69*rock),lowland*(.86+.44*wind),frost);
  albedo+=vec3(.047,.108,.174)*glaze*frost;
  n=normalize(n+vec3(perturb.x,.0,perturb.y)*(.26-.16*frost)*close);
 }else if(climate==0.){
  vec2 sheared=rotate*(p+vec2(151.*broad,105.*ridge));
  float flows=dot(sheared,vec2(.053,.102))+ridge*17.73+broad*13.92+2.8*rock;
  float fineWaves=cos(dot(p,vec2(4.21,9.12))+8.*rock+3.*fines);
  float nearRipple=fineWaves*(1.-smoothstep(.086,.74,footprint));
  float crest=(sin(flows)*(.023+.05*ridge)+.031*nearRipple)*(1.-smoothstep(8.,22.,footprint));
  float stratum=.5+.5*cos(height*.155+18.6*ridge+4.91*rock+6.78*broad);
  float dust=grain(vec2(q.x*.072+q.y*.38,q.y*1.38)+drift*.046+rock);
  float rise=smoothstep(120.,306.,height);
  float streaks=pow(max(0.,dust),2.)*smoothstep(.35,.65,broad);
  albedo=mix(lowland*(.756+.245*rock+.26*broad+.076*ridge+crest),cliff*(.665+stratum*.29+ridge*.61),unitRange(hard+rise*.66));
  albedo=mix(albedo,haze,.12*streaks);
  n=normalize(n+vec3(perturb.x*.052,.0,perturb.y*.051+nearRipple*.036+cos(flows)*.012));
 }else if(climate==4.){
  albedo=mix(lowland*1.15,cliff,smoothstep(.32,.68,.86*slope+.39*rock+.12*ridge));
 }else if(climate==7.&&mood.w==1.){
  float grid=grain(floor(p*.039));
  albedo=mix(albedo,lowland*(.62+.54*grid),.42);
 }else{
  float band=cos(.157*height+ridge*23.+6.2*rock);
  float woods=smoothstep(.41,.70,broad*.42+ridge*.31+.146*rock+.164*fines);
  float treeline=smoothstep(680.,1700.,height+215.*(ridge-.5))*mood.z;
  albedo=mix(albedo,albedo*vec3(.39,.451,.316),woods*.82*(1.-hard));
  albedo=mix(albedo,vec3(.43,.48,.54),treeline*(1.-hard)*(.47+.5*rock));
  if(wet>.5)albedo=mix(cliff*(.31+.46*rock),albedo,smoothstep(3.,74.,height));
  albedo*=.76+.28*ridge+.19*rock+.086*band*hard;
  n=normalize(n+vec3(perturb.x,0.,perturb.y)*(.24+.09*hard)*close);
 }
 if(mood.w==6.){
  // Snow blows clear on the compressed edges of the blue floes.
  float wind=fbm(uv*vec2(.033,.006)+ridge*1.1);
  float exposed=smoothstep(.35,.68,slope+.29*ridge+.25*wind+.11*rock);
  float edge=abs(fbm(uv*.0043+.061*ridge)-.493);
  float split=1.-smoothstep(.0,.034+.002*min(8.,footprint),edge);
  float joint=unitRange(split*(.53+.66*rock));
  vec3 ice=mix(vec3(.047,.285,.348),vec3(.436,.707,.831),ridge*.62+wind*.53);
  float melt=smoothstep(.38,.67,.53*wind+.6*broad-.29*joint);
  vec3 floe=mix(ice,lowland,melt)*(.83+.29*rock);
  floe*=1.-joint*.55*(1.-smoothstep(8.,55.,footprint));
  albedo=mix(floe,cliff*(.4+ridge+.2*rock),exposed);
  n=normalize(n+vec3(perturb.x,0.,perturb.y)*(.013+.092*joint+.051*exposed));
 }else if(mood.w==8.){
  float iris=fbm(uv*vec2(.004,.023)+broad*.29);
  float lawn=.67+.63*iris+.14*(fines-.5);
  albedo=mix(albedo,lowland*vec3(.91,1.,.86)*lawn,1.-smoothstep(97.,232.,height));
 }else if(mood.w==9.){
  float bloom=smoothstep(.39,.66,.63*ridge+.33*rock+.17*fines);
  albedo=mix(albedo,vec3(.194,.11,.217)*(.52+.92*ridge),bloom);
 }else if(mood.w==10.){
  float drift=smoothstep(736.,1830.,p.x+628.*broad+211.*ridge);
  float ripple=sin(p.x*.081+p.y*.145+8.*ridge);
  vec3 sand=vec3(.813,.594,.345)*(.76+.32*rock+.21*ridge+.051*ripple);
  albedo=mix(albedo,sand,drift);
 }else if(mood.w==11.){
  float centre=-450.+51.*sin(.0029*p.x)+18.*sin(.0053*p.x+.94);
  float channel=abs(p.y-centre);
  water=1.-smoothstep(90.,95.,channel+.76*rock);
  albedo=mix(lowland*vec3(.45,.46,.38),albedo,smoothstep(89.,111.,channel));
 }
 if(mood.w==13.||mood.w==14.){
  float basin=smoothstep(.22,.645,.47*ridge+.236*broad+.31*fines);
  float gravel=grain(uv*.329+ridge*.49);
  float salt=grain(uv*1.791+gravel);
  float grains=(.67*gravel+.4*salt-.31)*close;
  float seams=abs(grain(uv*.036+rock*.27)-.51);
  float split=1.-smoothstep(.0,.058+.003*min(8.,footprint),seams);
  float breccia=unitRange(.48*basin+.166*grains+.1*split+.42*hard);
  vec3 rhyolite=mix(lowland*1.1,cliff,breccia);
  albedo=rhyolite*(.84+.3*rock+.15*grit-.195*split*hard);
  n=normalize(n+vec3(perturb.x,0.,perturb.y)*(.079+.164*close+.096*breccia));
 }
 if(mood.z>.5&&height>84.){
  // Fissures run downhill across the high ranges. The lee of a ridge
  // holds snow longer than the sun-facing slab on its other side.
  float alpine=smoothstep(84.,393.,height)*(1.-smoothstep(27.,166.,footprint));
  vec2 folded=rotate*(p*.008+vec2(.00091,.00123)*height+vec2(.62*broad,.117*ridge));
  float ravine=abs(fbm(folded)*2.-1.);
  float divide=grain(folded*1.83+ridge*.39);
  float groove=smoothstep(.04,.44,ravine+.15*divide+.11*(rock-.5));
  float crag=unitRange(.6*rock+.46*ridge+.26*groove-.14);
  float snow=smoothstep(.86,1.37,.54*n.y-.19*diff+height*.00039+.39*crag);
  vec3 slate=mix(cliff*.75,albedo*1.39,.06+crag*.83);
  vec3 peaks=mix(slate,vec3(.69,.75,.81),snow*(.6+.31*ridge));
  albedo=mix(albedo,peaks*(.56+.31*groove+.42*crag),alpine);
  n=normalize(n+alpine*vec3(divide-.5,.14*(rock-.5),ridge-.5)*(.34+.68*hard));
 }
 albedo*=.799+.266*fines+.132*grit;
 float lambert=max(0.,dot(n,toSun));
 float day=smoothstep(-.2,.17,toSun.y);
 vec3 direct=sunColor*(.148+1.57*lambert)*lightMask*sunlit*(1.-.86*stormLevel);
 vec3 diffuse=fillColor*(.26+.54*max(n.y,0.))*(.108+.892*day);
 vec3 col=albedo*(diffuse+direct)*(.85+.21*ridge);
 if(mood.w==2.||mood.w==3.){
  float fres=pow(max(0.,1.-unitRange(dot(view,n))),3.);
  float fresnel=(.31+.64*ridge+.43*rock)*fres;
  col+=ceiling*(.073+.45*fresnel)*day;
  col+=sunColor*sunlit*pow(max(0.,dot(reflect(-view,n),toSun)),54.)*.24;
 }
 if(climate==8.){
  vec3 refl=reflect(-view,n);
  float shine=pow(max(0.,dot(refl,toSun)),38.)*.17;
  col+=ceiling*(.059+.17*rock)*pow(1.-unitRange(dot(view,n)),3.)+sunColor*shine;
 }
 water=max(water,royal);
 if(water>.0){
  vec2 ocean=p*vec2(.164,.276);
  vec2 wind=vec2(time*.213,time*.36);
  if(mood.w==11.)wind=vec2(-time*.397,time*.067);
  float waves=fbm(ocean*.28+wind*.53);
  float ripples=fbm(rotate*ocean+wind);
  float foam=fbm(ocean*.059+wind*.081+waves*1.7);
  float inshore=1.-smoothstep(102.,161.,length(p));
  float depth=1.-smoothstep(36.,240.,footprint);
  vec3 waveNormal=normalize(vec3((waves-.49)*.63+(fines-.5)*.045,1.,(ripples-.503)*.71));
  vec3 refl=reflect(-view,waveNormal);
  float fresnel=.069+.931*pow(1.-unitRange(dot(view,waveNormal)),4.);
  vec3 wash=mix(haze,ceiling,smoothstep(0.,.78,refl.y));
  vec3 abyss=mix(vec3(.009,.042,.062),vec3(.021,.097,.106),unitRange(.51+.47*foam+.32*waves));
  if(mood.w==5.){
   float reef=smoothstep(.27,.75,broad*.74+foam*.47);
   abyss=mix(vec3(.005,.051,.096),vec3(.023,.384,.343),reef*.81);
  }
  if(mood.w==7.){
   float oil=.5+.5*cos(ridge*16.+waves*6.+refl.y*5.2);
   abyss=mix(vec3(.014,.059,.078),vec3(.052,.073,.151),oil)*(.63+.39*waves);
  }
  if(mood.w==11.){
   abyss=mix(vec3(.032,.086,.084),vec3(.075,.163,.149),waves);
   fresnel*=.8;
  }
  float shine=pow(max(0.,dot(refl,toSun)),mix(87.,26.,smoothstep(.35,5.,footprint)));
  float cap=smoothstep(.678,.795,waves*.55+ripples*.26+foam*.19+inshore*.11)*depth;
  vec3 sea=mix(abyss,wash*(.53+.14*royal),fresnel)*(.54+.46*lightMask)*(.7+.4*ripples);
  sea+=vec3(.49,.57,.60)*cap+sunColor*shine*mix(1.62,.135,smoothstep(.3,4.,footprint))*sunlit;
  if(royal>0.){
   // Reflect the underside and rim of the overhanging court. Dark
   // stone and warm arcades break up in the wind-driven capillary waves.
   vec3 norm=normalize(mix(n,waveNormal,.27));
   vec3 skyRay=reflect(-view,norm);
   vec2 rim=basin+skyRay.xz*(370./max(.035,skyRay.y));
   float shadowWall=1.-smoothstep(.94,1.05,max(abs(rim.x)/774.,abs(rim.y)/553.));
   float facing=.085+.81*pow(1.-unitRange(dot(view,norm)),4.);
   vec3 arcade=mix(vec3(.036,.024,.016),vec3(.29,.178,.081),.32+.31*waves-.28*sin(.37*rim.x));
   vec3 mirror=mix(wash*.69,arcade,shadowWall);
   sea=mix(sea,mix(vec3(.012,.065,.067)*(.42+.64*ripples),mirror,facing),royal);
  }
  sea*=day*.97+.03;
  col=mix(col,sea,water);
 }
 if(climate==6.&&mood.w!=3.){
  float fissure=1.-smoothstep(.0,.021,abs(ridge-.52));
  float melt=smoothstep(.527,.724,broad)*smoothstep(169.,434.,length(p));
  col+=vec3(2.2,.285,.019)*fissure*melt*(.92+.08*sin(rock*25.+time));
 }
 if(mood.w==12.)col=cloudSea(groundPos,view,height,day,lightMask*(.41+.59*sunlit));
 // Soft projected hull shadow, including a growing penumbra as the
 // suspensor carries the aircraft off the ground.
 if(craft.w>.0){
  vec2 delta=p-craft.xy-toSun.xz*(height/max(.065,toSun.y));
  vec2 coord=.5+vec2(delta.x,-delta.y)*craft.z;
  if(max(abs(coord.x-.5),abs(coord.y-.5))<.5){
   float shadow=textureLod(craftDepth,coord,0.).a;
   col*=1.-craft.w*shadow*(.18+.82*sunlit);
  }
 }
 col+=mood.y*vec3(.17,.21,.32)*(.56+.44*n.y);
 // Most aerosols stay in the boundary layer. Looking down from high
 // altitude is clearer than looking across it toward a distant ridge.
 float thin=1.-smoothstep(1800.,12600.,localEye.y)*.57;
 float slant=dist*mix(1.,thin,smoothstep(.04,.69,view.y));
 float fog=1.-exp(-slant*slant*density*density);
 float veil=1.-exp(-slant*density*.416);
 fog=mix(fog,veil,.34);
 vec3 fogCol=haze*(.052+.948*day)+vec3(.14,.21,.33)*mood.y;
 float dusty=climate==0.?fbm(p*.00088+vec2(1.,.1)*time*.011):.54;
 fog=unitRange(fog*(1.+.179*(dusty-.45)*(1.-fog)));
 col=mix(col,fogCol,fog);
 if(mood.w==1.)col=vec3(dot(col,vec3(.23,.66,.11)));
 // Blend toward the oblique aerial radiance before the chart ends,
 // keeping far ridges out of the fading overlap with the orbit pass.
 float intoHaze=smoothstep(6800.,25400.,dist);
 vec3 distant=fogCol*mix(.68,.92,smoothstep(.04,.44,view.y));
 col=mix(col,distant,intoHaze*(1.-smoothstep(11800.,19500.,localEye.y))*(density>.0?.69:.0));
 float horizon=1.-smoothstep(18700.,34400.,dist);
 horizon*=1.-smoothstep(8650.,18600.,localEye.y);
 horizon*=1.-smoothstep(18300.,23700.,length(localEye.xz));
 gl_FragColor=vec4(max(col,vec3(0.)),horizon);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,st=`varying vec2 uv0;
uniform sampler2D departure;
uniform sampler2D destination;
uniform vec3 bearing;
uniform vec3 across;
uniform vec3 above;
uniform vec4 observer;
// The two cameras share an off-axis projection. The only surface
// separating them is the disk at the liner's equator. Its edge lies
// *inside* the solid rim and the physical vault occludes both views.
void main(){
 vec2 plane=uv0*2.-1.;
 vec3 ray=bearing+across*plane.x+above*plane.y;
 vec3 eye=observer.xyz;
 float d=ray.z;
 vec2 projected=eye.xy*d-eye.z*ray.xy;
 bool portal=d*eye.z<=0.&&dot(projected,projected)<d*d;
 // The pilot crosses before the chase camera. Swap the labels when the
 // eye is still on the opposite side to keep every outgoing ray fixed.
 if(observer.w<0.)portal=!portal;
 vec2 q=uv0;
 #ifdef PERILUNE_NATIVE
 q.y=1.-q.y;
 #endif
 vec3 nearSky=textureLod(departure,q,0.).rgb;
 vec3 farSky=textureLod(destination,q,0.).rgb;
 gl_FragColor=vec4(portal?farSky:nearSky,1.);
}
`,ct=`varying vec2 localUV;
varying float axial;
void main(){
 localUV=uv;
 axial=position.z;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,lt=`varying vec2 localUV;
varying float axial;
uniform vec3 signalPhase;
void main(){
 // Travelling guide pulses. Each composited light sits just clear of
 // the wall, so it remains occluded by the structural ribs at grazing angles.
 float lane=signalPhase.z;
 float crest=.5+.5*cos(.0017*axial+signalPhase.x*lane);
 float pulse=crest*crest*crest*crest;
 float level=.46+.64*pulse;
 vec2 p=localUV*2.-1.;
 float r2=dot(p,p);
 float diffusion=exp(-r2*5.)*(1.-smoothstep(.72,1.,r2));
 float inset=length(vec2(p.x*1.78,p.y));
 float dx=clamp(fwidth(inset),.012,.72);
 float core=(1.-smoothstep(.11-dx,.11+dx,inset))*min(1.,.165/dx);
 vec3 light=mix(vec3(1.,.43,.085),vec3(.39,.75,1.),signalPhase.y);
 vec3 col=light*(.32*diffusion+1.6*core)+vec3(1.,.85,.56)*core;
 // The lamp adds radiance to its own HDR layer without hiding the
 // destination sky wherever the mouth tapers away behind its quad.
 gl_FragColor=vec4(level*col,0.);
}
`,ut=`attribute vec4 centerSize;
attribute float grain;
uniform float time;
uniform float pixels;
uniform vec3 pole;
uniform vec3 sun;
varying vec3 surface;
varying vec3 smoothN;
varying vec3 eye;
varying float seed;
varying float sunlight;
varying float power;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 float r=centerSize.w;
 vec3 p=centerSize.xyz;
 seed=grain;
 sunlight=clamp(.19+.64*fract(136.1*seed)+.27*sign(dot(sun,pole))*dot(p,pole)*.23,.12,1.);
 eye=normalize(cameraPosition-p);
 #ifdef ICE_MESH
  vec3 q=position;
  vec3 stretch=vec3(1.+.27*fract(seed*7.31),.62+.42*fract(seed*571.),.7+.39*fract(seed*52.01));
  float jag=.94+.094*sin(dot(q,vec3(11.9,18.42,-7.42))+seed*83.13)
                 +.069*sin(dot(q,vec3(4.,2.,-7.))+seed*61.18);
  surface=q;
  smoothN=normalize(q/stretch);
  q*=stretch*jag;
  mat2 pitch=turn(218.1*seed+.24*time*(fract(421.*seed)-.5));
  mat2 roll=turn(828.7*seed+.14*time*(fract(871.*seed)-.5));
  q.yz=pitch*q.yz;q.xy=roll*q.xy;
  smoothN.yz=pitch*smoothN.yz;smoothN.xy=roll*smoothN.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p+r*q,1.);
  power=1.;
 #else
  vec4 view=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*view;
  float size=2.*pixels*r/max(.1,-view.z);
  power=smoothstep(.04,1.,size);
  gl_PointSize=clamp(size,1.,32.);
 #endif
}
`,dt=`uniform vec3 sun;
uniform float lit;
uniform sampler2D randomMap;
varying vec3 surface;
varying vec3 smoothN;
varying vec3 eye;
varying float seed;
varying float sunlight;
varying float power;
float crystal(vec2 p){
 vec2 a=floor(p),d=fract(p);
 return textureLod(randomMap,(a+d*d*(3.-2.*d)+.5)/256.,0.).r;
}
void main(){
 vec3 n;
 float albedo=.95;
 #ifdef ICE_MESH
  vec3 actual=normalize(cross(dFdx(surface),dFdy(surface)));
  vec2 uv=surface.xy+surface.z*vec2(.71,.34)+vec2(seed*48.,seed*13.);
  vec2 uv2=surface.zy+surface.x*vec2(-.37,.68)+vec2(seed*17.,seed*45.);
  float a=crystal(uv*8.7)+.54*crystal(uv2*17.9)+.34*crystal(uv*37.)+.17*crystal(uv2*127.);
  albedo=.57+a*.39;
  n=normalize(smoothN);
  vec3 chunks=normalize(cross(dFdx(n),dFdy(n)));
  n=normalize(n*.61+chunks*.39+actual*(a-.97)*.26);
 #else
  vec2 p=gl_PointCoord*2.-1.;
  float d=dot(p,p);
  if(d>.84+.13*sin(seed*511.+p.y*4.+p.x*3.4))discard;
  vec3 local=vec3(p.x,-p.y,sqrt(max(0.,1.-d)));
  n=normalize(local*mat3(viewMatrix));
 #endif
 float lambert=max(0.,dot(n,sun));
 float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
 float glint=pow(max(0.,dot(reflect(-sun,n),eye)),31.);
 vec3 tint=mix(vec3(.69,.80,.97),vec3(1.09,.979,.81),fract(seed*681.));
 float irradiance=.24+.76*sunlight;
 vec3 light=vec3(.11,.144,.186)*(.43+.57*lit)+lit*irradiance*(.139+1.15*lambert)*vec3(1.,.98,.93);
 vec3 c=tint*albedo*(.75+.28*fract(seed*59.))*light;
 c+=lit*(.07*rim+.58*glint)*vec3(.77,.91,1.);
 c+=vec3(.013,.014,.017);
 gl_FragColor=vec4(c*power,1.);
}
`,en=`varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 surfaceWorld;
varying vec3 surfaceColor;

void main(){
 #include <beginnormal_vertex>
 #include <begin_vertex>
 vec4 localPosition=vec4(transformed,1.);
 surfaceColor=vec3(1.);
 #ifdef USE_COLOR
  surfaceColor=color;
 #endif
 #ifdef USE_INSTANCING
  localPosition=instanceMatrix*localPosition;
  mat3 localBasis=mat3(instanceMatrix);
  vec3 scale2=vec3(dot(localBasis[0],localBasis[0]),dot(localBasis[1],localBasis[1]),dot(localBasis[2],localBasis[2]));
  objectNormal=localBasis*(objectNormal/max(scale2,vec3(.0000001)));
 #endif
 #ifdef USE_INSTANCING_COLOR
  surfaceColor*=instanceColor;
 #endif
 vec4 projectedPosition=modelViewMatrix*localPosition;
 vNormal=normalize(normalMatrix*objectNormal);
 vViewPosition=-projectedPosition.xyz;
 surfaceWorld=(modelMatrix*localPosition).xyz;
 gl_Position=projectionMatrix*projectedPosition;
}
`,tn=`varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec3 surfaceWorld;
varying vec3 surfaceColor;
uniform vec4 terrainColor,terrainProperties;
uniform vec4 terrainShadowParams,terrainLightCounts,terrainAmbient;
uniform mat4 terrainShadowMatrix;
uniform sampler2D terrainShadowMap;
uniform vec4 terrainDirections[8];
uniform vec4 terrainHemisphere[6];
uniform vec4 terrainLamps[24];

vec3 inverseTransformDirection(vec3 vector,mat4 matrix){
 return normalize((vec4(vector,0.)*matrix).xyz);
}
float terrainShadow(vec3 p,vec3 n){
 if(terrainShadowParams.w<.5||terrainProperties.w<.5)return 1.;
 vec4 projected=terrainShadowMatrix*vec4(p+n*terrainShadowParams.y,1.);
 vec3 q=projected.xyz/projected.w;
 vec2 uv=vec2(.5)+vec2(.5,-.5)*q.xy;
 if(projected.w<=0.||q.z<=0.||q.z>=1.||any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return 1.;
 float reference=q.z+terrainShadowParams.x;
 ivec2 size=textureSize(terrainShadowMap,0);
 ivec2 maximum=size-1;
 vec2 centre=uv*vec2(size);
 float zoom=max(.58,terrainShadowParams.z);
 float shadow=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  ivec2 tap=clamp(ivec2(centre+zoom*vec2(x,y)),ivec2(0),maximum);
  float stored=texelFetch(terrainShadowMap,tap,0).r;
  shadow+=step(reference,stored);
 }
 return shadow/9.;
}
vec3 surfaceBRDF(vec3 n,vec3 v,vec3 l,vec3 color,float rough,float metal){
 float nl=max(0.,dot(n,l));
 float nv=max(.0001,dot(n,v));
 vec3 h=normalize(l+v);
 float nh=max(0.,dot(n,h));
 float vh=clamp(dot(v,h),0.,1.);
 float alpha=rough*rough;
 float a2=alpha*alpha;
 float d=nh*nh*(a2-1.)+1.;
 float D=a2/max(.0000001,3.14159265*d*d);
 float G=.5/max(.000001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 vec3 f0=mix(vec3(.04),color,metal);
 vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
 return nl*(D*G*F+color*((1.-metal)*.31830989));
}
vec3 terrainLighting(vec3 world,vec3 N,vec3 V,vec3 color,float rough,float metal){
 vec3 indirect=terrainAmbient.rgb;
 for(int i=0;i<int(terrainLightCounts.y);i++){
  int offset=i*3;
  float up=.5+.5*dot(N,terrainHemisphere[offset].xyz);
  indirect+=mix(terrainHemisphere[offset+2].rgb,terrainHemisphere[offset+1].rgb,up);
 }
 vec3 light=indirect*color*((1.-metal)*.31830989);
 for(int i=0;i<int(terrainLightCounts.x);i++){
  int offset=i*2;
  vec4 source=terrainDirections[offset];
  float exposure=source.w>.5?terrainShadow(world,N):1.;
  light+=surfaceBRDF(N,V,source.xyz,color,rough,metal)*terrainDirections[offset+1].rgb*exposure;
 }
 for(int i=0;i<int(terrainLightCounts.z);i++){
  int offset=i*4;
  vec4 source=terrainLamps[offset],emission=terrainLamps[offset+1],axis=terrainLamps[offset+2];
  vec3 ray=source.xyz-world;
  float distance=max(.00001,length(ray));
  vec3 L=ray/distance;
  float exposure=1./max(.01,pow(distance,emission.w));
  if(source.w>0.){
   float q=distance/source.w;
   float decline=max(0.,1.-q*q*q*q);
   exposure*=decline*decline;
  }
  if(axis.w>=-1.){
   float a=clamp((dot(L,axis.xyz)-axis.w)/max(.00001,terrainLamps[offset+3].x-axis.w),0.,1.);
   exposure*=a*a*(3.-2.*a);
  }
  light+=surfaceBRDF(N,V,L,color,rough,metal)*emission.rgb*exposure;
 }
 return light;
}

void main(){
 vec4 diffuseColor=vec4(terrainColor.rgb*surfaceColor,terrainColor.a);
 #include <color_fragment>
 float roughnessFactor=terrainProperties.x;
 #include <roughnessmap_fragment>
 vec3 normal=normalize(vNormal);
 #ifdef DOUBLE_SIDED
  normal*=gl_FrontFacing?1.:-1.;
 #endif
 #include <normal_fragment_maps>
 vec3 totalEmissiveRadiance=vec3(0.);
 #include <emissivemap_fragment>
 vec3 lightingNormal=inverseTransformDirection(normal,viewMatrix);
 vec3 toEye=inverseTransformDirection(vViewPosition,viewMatrix);
 vec3 dxy=max(abs(dFdx(vNormal)),abs(dFdy(vNormal)));
 roughnessFactor=clamp(max(.0525,roughnessFactor)+max(dxy.x,max(dxy.y,dxy.z)),.0525,1.);
 vec3 outgoingLight=totalEmissiveRadiance+terrainLighting(surfaceWorld,lightingNormal,toEye,diffuseColor.rgb,roughnessFactor,terrainProperties.y);
 #include <opaque_fragment>
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;export{D as $,X as A,B,re as C,r as Ct,$ as D,ee as E,e as Et,G as F,F as G,R as H,W as I,M as J,P as K,U as L,J as M,q as N,Q as O,K as P,O as Q,H as R,ie as S,i as St,te as T,t as Tt,L as U,z as V,I as W,A as X,j as Y,k as Z,le as _,l as _t,lt as a,x as at,oe as b,o as bt,ot as c,v as ct,rt as d,h as dt,E as et,nt as f,m as ft,ue as g,u as gt,de as h,d as ht,ut as i,S as it,Y as j,Z as k,at as l,_ as lt,et as m,f as mt,en as n,w as nt,ct as o,b as ot,tt as p,p as pt,N as q,dt as r,C as rt,st as s,y as st,tn as t,T as tt,it as u,g as ut,ce as v,c as vt,ne as w,n as wt,ae as x,a as xt,se as y,s as yt,V as z};