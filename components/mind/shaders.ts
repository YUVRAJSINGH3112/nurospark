// Direct sRGB output. Light, curvature and transmission are deliberately
// art-directed so the scene can render in a single transparent viewport.
export const surfaceVertex = /*glsl*/`
  attribute float _shade;
  varying vec3 N, eye, local;
  varying float cavity;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    local=position; eye=-p.xyz;
    N=normalMatrix*normal;
    cavity=_shade;
    gl_Position=projectionMatrix*p;
  }
`;
export const surfaceFragment = /*glsl*/`
  varying vec3 N, eye, local;
  varying float cavity;
  uniform float time, opacity, light, cool;
  float shine(vec3 refl,vec3 dir,float sharp){
    return pow(max(dot(refl,normalize(dir)),0.),sharp);
  }
  void main(){
    vec3 n=normalize(N), v=normalize(eye),r=reflect(-v,n);
    float ndv=clamp(dot(v,n),0.,1.), edge=pow(1.-ndv,2.);
    vec3 key=normalize(vec3(-.63+.21*sin(time*.32),.88,.59));
    float top=clamp(dot(n,key)*.5+.51,0.,1.);
    float tint=.5+.5*sin(7.*local.x+5.*local.y+3.*n.x);
    float thickness=clamp(.24+local.y*.38+local.z*.23+.44*cavity,0.,1.);
    vec3 shadow=mix(vec3(.205,.075,.56),vec3(.48,.235,.84),tint);
    vec3 diffuse=mix(shadow,vec3(.756,.66,1.),smoothstep(.07,.94,.7*thickness+.5*top-.13));
    vec3 base=mix(diffuse,vec3(.97,.91,1.),.52*pow(top,3.)+.22*edge);
    base=mix(base,vec3(.54,.84,1.),(.13+cool*.25)*smoothstep(.1,.7,n.x));
    base-=vec3(.18,.22,.1)*(1.-cavity)*(.75+.25*ndv);
    float studio=shine(r,key,14.)*.38+shine(r,vec3(1.,.45,-.42),23.)*.65+
      shine(r,vec3(-.6,-.47,-.67),36.)*.64+
      shine(r,vec3(.01,.9,-.85),65.)*.9;
    float strip=pow(1.-abs(r.y-.33)*.73,24.)*smoothstep(-.3,.5,r.x)*.34;
    float frosted=smoothstep(.02,.16,ndv)*(1.-smoothstep(.2,.45,ndv));
    base+=vec3(.68,.79,.89)*(studio+strip+.21*frosted)*light;
    base+=vec3(.16,.16,.11)*edge;
    base=mix(base,vec3(.99,.99,1.),.56*smoothstep(.7,.98,edge));
    if(local.y<-.36 && local.x>.21)base+=.046*sin(452.*local.y+24.*local.x+42.*local.z);
    gl_FragColor=vec4(base,(.83+.14*edge)*opacity);
  }
`;
export const networkVertex = /*glsl*/`
  attribute vec4 info;
  varying vec4 data;
  varying float front;
  uniform float time, breakup, px, journey;
  void main() {
    data=info;
    vec3 v=position;
    v += breakup*vec3(.15*sin(11.*info.y+time*.6), .22*cos(17.*info.y+time*.54), .08*cos(9.*info.y));
    vec4 p=modelViewMatrix*vec4(v,1.);
    front=smoothstep(-.35,.42,p.z-modelViewMatrix[3].z);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(px*info.x*(.9+.12*sin(2.*time+info.y*42.))/max(.6,-p.z),1.,160.);
  }
`;
export const nodeFragment = /*glsl*/`
  varying vec4 data;
  varying float front;
  uniform float time, power;
  void main(){
    vec2 xy=gl_PointCoord-.5;
    float d=length(xy)*2.;
    if(d>=1.)discard;
    float inner=1.-smoothstep(.04,.155,d);
    float spike=pow(max(0.,1.-min(abs(xy.x),abs(xy.y))*12.),8.)*pow(1.-d,2.);
    float aura=pow(1.-d,3.);
    vec3 tint=mix(vec3(.46,.135,1.),vec3(1.,.83,.96),data.z);
    vec3 c=mix(tint,vec3(1.),inner+spike*.5);
    gl_FragColor=vec4(c,min(1.,inner+aura*.82+spike)*power*(.45+.55*front)*(.83+.17*sin(data.y*64.+time*2.)));
  }
`;
export const wireFragment = /*glsl*/`
  varying vec4 data;
  varying float front;
  uniform float time, power, breakup;
  void main(){
    float wave=fract(data.x*.65-time*.28+data.y*12.);
    float peak=smoothstep(.81,1.,wave);
    float part=1.-smoothstep(.47-breakup*.44,.52-breakup*.44,abs(data.x-.5));
    vec3 col=mix(vec3(.92,.72,1.),vec3(.96,.99,1.),data.z);
    gl_FragColor=vec4(col,(.3+.6*front)*data.w*(.65+.8*peak)*power*part);
  }
`;
export const dustVertex = /*glsl*/`
  attribute vec4 info;
  uniform float time, px, journey;
  varying vec4 data;
  void main(){
    data=info;
    vec3 p=position;
    p.x+=.038*sin(time*.27+info.y*40.);
    p.y+=.048*cos(time*.31+info.y*60.)+.1*journey;
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=max(1.,px*info.x/max(.6,-v.z));
  }
`;
export const dustFragment = /*glsl*/`
  varying vec4 data;
  uniform float time, dust;
  void main(){
    float d=2.*length(gl_PointCoord-.5);
    if(d>=1.)discard;
    vec3 color=mix(vec3(.56,.34,.94),vec3(1.),data.z);
    float a=1.-smoothstep(.1,1.,d);
    gl_FragColor=vec4(color,a*(.72+.28*sin(time+data.y*40.))*data.w*dust);
  }
`;