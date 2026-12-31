var e=new WeakMap;function t(t,n,r,i){e.set(t,{texture:n,amount:r,upperStage:i})}function n(t){return e.get(t)}var r=`varying vec3 localGround;
uniform sampler2D yardNoise;
uniform vec3 yardHaze;
uniform float yardTime,yardNight,yardWet,yardFlash;
float padLine(float distanceToLine,float width,float aa){
 return (1.-smoothstep(width-aa,width+aa,abs(distanceToLine)))*min(1.,1.8*width/aa);
}
float yardBlock(vec2 p,vec2 extent){
 vec2 a=abs(p)-extent;
 return length(max(a,vec2(0.)))+min(max(a.x,a.y),0.);
}
float lineSegment(vec2 p,vec2 a,vec2 b){
 vec2 p1=p-a,v=b-a;
 return length(p1-v*clamp(dot(v,p1)/dot(v,v),0.,1.));
}
vec3 slabColor(vec2 p,out float saturation){
 float r=length(p),angle=atan(p.y,p.x+.00001);
 float pixel=max(.01,max(length(dFdx(p)),length(dFdy(p))));
 float aa=.028+.62*pixel;
 vec2 film=texture2D(yardNoise,(p+vec2(.061*yardTime,0.))*.019).rg-.5;
 vec2 large=texture2D(yardNoise,p*.00039).rg-.5;
 vec2 grit=texture2D(yardNoise,p*.0077).rg-.5;
 vec2 rough=texture2D(yardNoise,p*.079).bg-.5;
 vec2 tile=floor((p+.2)/6.7);
 float variation=texture2D(yardNoise,(tile+.526)/256.).r-.5;
 vec2 split=abs(fract((p+.2)/6.7+.5)-.5)*6.7;
 float seam=padLine(min(split.x,split.y),.053,aa);
 vec2 dark=texture2D(yardNoise,p*.00176).rb-.5;
 float value=.913+.26*grit.y+.209*large.x+.152*rough.x+.18*variation-.37*seam+.207*dark.x;
 vec3 slab=vec3(.302,.299,.282)*value;
 // Access road, hard shoulders, service lanes and wheel tracks.
 float main=abs(p.y-(31.-(p.x+148.)*.085));
 float road=min(max(main,p.x+29.),abs(r-38.));
 float north=lineSegment(p,vec2(-13.,-35.),vec2(-19.,-114.));
 north=min(north,lineSegment(p,vec2(-19.,-114.),vec2(-124.,-114.)));
 float east=lineSegment(p,vec2(32.,19.),vec2(76.,19.));
 east=min(east,lineSegment(p,vec2(76.,19.),vec2(76.,-61.)));
 east=min(east,lineSegment(p,vec2(76.,-61.),vec2(58.,-61.)));
 east=min(east,lineSegment(p,vec2(58.,-61.),vec2(58.,-89.)));
 // A spur along the container yard and a return loop, clear of the
 // stores, hold-downs, and transfer racks to the west of the tower.
 float south=lineSegment(p,vec2(-29.,22.),vec2(-28.,90.));
 south=min(south,lineSegment(p,vec2(-28.,90.),vec2(21.,90.)));
 south=min(south,lineSegment(p,vec2(21.,90.),vec2(21.,31.)));
 south=min(south,lineSegment(p,vec2(21.,90.),vec2(92.,90.)));
 road=min(road,min(north,min(east,south))+.42);
 float lane=1.-smoothstep(5.44-aa,5.56+aa,road);
 float strip=padLine(road-4.91,.113,aa);
 float rubber=1.-smoothstep(.04,.64,min(abs(road-1.09),abs(road-3.64)));
 float grooves=1.-smoothstep(.03,.54,min(abs(road-2.2),abs(road-.13)));
 vec3 asphalt=vec3(.105,.103,.101)*(.993+.34*rough.x+.223*grit.y-.21*rubber+.073*grooves+.28*dark.x);
 slab=mix(slab,vec3(.154,.136,.112),.53*(1.-smoothstep(5.2,7.27,road+grit.x+dark.y)));
 slab=mix(slab,asphalt,lane);
 float dash=padLine(main,.106,aa)*smoothstep(.43,.64,fract(p.x*.109))*(1.-smoothstep(-52.,-49.,p.x));
 slab=mix(slab,vec3(.685,.659,.554),max(dash,strip)*(.754+.38*grit.x-.33*dark.y));
 vec2 slots=abs(fract(p/vec2(9.7,4.35)+.5)-.5)*vec2(9.7,4.35);
 float tiles=1.-smoothstep(-.02,.16+aa,min(yardBlock(p-vec2(75.,60.88),vec2(32.,4.51)),yardBlock(p-vec2(-49.,65.82),vec2(10.,4.44))));
 float paint=padLine(min(slots.x,slots.y),.119,aa)*tiles;
 slab=mix(slab,vec3(.731,.621,.384),paint*(.71+.28*dark.y));
 // Worn circular safety markings outside the blast area.
 float highlight=padLine(r-24.18,.27,aa)+padLine(r-33.12,.13,aa);
 float hatch=padLine(r-25.27,.68,aa)*smoothstep(-.36,.27,sin(angle*96.+3.28*r))*(1.-smoothstep(.73,1.66,pixel));
 float guide=max(padLine(abs(p.y)-12.86,.13,aa),padLine(abs(p.x)-12.86,.13,aa))*(1.-smoothstep(22.,28.,r));
 slab=mix(slab,vec3(.783,.444,.083),clamp(highlight*.94+hatch*.73+guide*.64,0.,1.)*(.79+.33*grit.x));
 float stains=large.y+.391*dark.y+grit.x*.29+rough.y*.14;
 float soot=1.-smoothstep(14.,42.,r+4.*stains+1.6*sin(angle*14.+stains));
 slab*=1.-.56*soot;
 float water=yardWet*(1.-smoothstep(12.,38.,r+7.*film.x+6.*stains));
 saturation=clamp(water+smoothstep(.296,.513,stains)*.51,0.,1.);
 slab*=1.-.44*saturation;
 float farm=yardBlock(p+vec2(95.,81.),vec2(35.,23.));
 float bay=yardBlock(p+vec2(126.,70.),vec2(33.,21.));
 float mast=yardBlock(p+vec2(25.,10.),vec2(7.43));
 float sheds=min(yardBlock(p-vec2(87.,-80.),vec2(20.,9.)),yardBlock(p-vec2(-56.,83.),vec2(13.5,11.)));
 sheds=min(sheds,yardBlock(p-vec2(77.,75.3),vec2(34.,6.62)));
 sheds=min(sheds,yardBlock(p-vec2(-64.,55.),vec2(9.,7.)));
 sheds=min(sheds,yardBlock(p-vec2(101.,-52.),vec2(8.5,7.5)));
 sheds=min(sheds,yardBlock(p-vec2(41.,-90.),vec2(10.,6.5)));
 sheds=min(sheds,yardBlock(p-vec2(-6.,68.5),vec2(10.73,3.09)));
 sheds=min(sheds,yardBlock(p-vec2(-4.3,56.5),vec2(11.,1.62)));
 float racks=min(yardBlock(p-vec2(-81.,7.),vec2(50.,2.8)),yardBlock(p-vec2(-76.5,-27.),vec2(42.5,2.8)));
 float plant=min(farm,bay);
 float curbs=padLine(plant-1.76,.17,aa);
 slab=mix(slab,vec3(.79,.682,.54),curbs*.65);
 float ao=1.-smoothstep(-1.,5.,min(mast,min(sheds,min(farm,bay))));
 slab*=1.-.46*ao-.31*(1.-smoothstep(-1.,3.,racks));
 // Low diffuse shadow in the spreading steam when the exhaust strikes
 // the concrete. Fade as the remaining vapor lifts clear and disperses.
 float elapsed=max(0.,yardTime+1.51);
 float front=144.*(1.-exp(-.173*elapsed));
 float shade=(1.-smoothstep(.39*front,front+12.,length(p*vec2(.98,1.31))+dark.y*13.));
 slab*=1.-.61*shade*smoothstep(.04,1.6,elapsed)*(1.-smoothstep(4.,15.,elapsed));
 return localGround.y<-.01?slab*.49:slab;
}
vec3 apronLight(vec2 p,vec3 slab){
 vec2 mount=p*vec2(.82,1.);
 float cluster=exp(-dot(mount,mount)*.00057);
 float pool=1.-smoothstep(1.,28.,length(p+vec2(34.,-28.)));
 pool+=1.-smoothstep(3.,31.,length(p-vec2(51.,22.)));
 pool+=1.-smoothstep(4.,38.,length(p-vec2(46.,-56.)));
 pool+=1.-smoothstep(4.,56.,length(p+vec2(97.,74.)));
 vec3 glow=vec3(.65,.778,1.)*pool*.58+vec3(1.,.72,.47)*cluster*.98;
 return slab*(yardNight*glow+yardFlash*cluster*vec3(4.,1.48,.33));
}
`;export{t as n,n as r,r as t};