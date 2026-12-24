import { useEffect } from "react";
import { useInView } from "../hooks/useInView.js";

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

/* Raymarched ring of liquid chrome orbiting the portrait. Units: the portrait is
 * 2 tall, centered on the origin. Where the metal passes behind the portrait
 * (z < 0 inside its capsule outline) it is cut away, so the ring wraps around. */
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uT,uAspect,uSpin;uniform vec2 uTilt;
const float EXT=1.4;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
vec3 place(vec3 p){
  p.y+=.36;
  p.xy=rot(.26+uTilt.x*.12)*p.xy;
  p.yz=rot(.46+uTilt.y*.12)*p.yz;
  return p;
}
float map(vec3 q){
  float a=atan(q.z,q.x)+uSpin;
  float r=.1+.045*sin(a*2.+uT*.7)+.03*sin(a*5.-uT*1.1);
  float d=length(vec2(length(q.xz)-1.,q.y+.035*sin(a*3.+uT*.8)))-r;
  for(int i=0;i<3;i++){
    float f=float(i),b=uT*(.34+.07*f)+f*2.1;
    vec3 c=vec3(cos(b)*(1.05+.08*f),.17*sin(uT*.6+f*2.),sin(b)*(1.05+.08*f));
    d=smin(d,length(q-c)-(.115-.022*f),.17);
  }
  return d;
}
vec3 env(vec3 r){
  float h=r.y+.12*sin(r.x*3.+uT*.2);
  vec3 c=mix(vec3(.05,.055,.065),vec3(.5,.53,.57),smoothstep(-.9,-.05,h));
  c=mix(c,vec3(.03),smoothstep(.12,.0,abs(h-.04)));
  c=mix(c,vec3(.97,.98,1.),smoothstep(.1,.42,h));
  c=mix(c,vec3(.36,.39,.43),smoothstep(.62,.95,h));
  float s=h*.9-r.x*.32;
  c+=vec3(1.,.27,.04)*1.5*exp(-pow((s+.38)*11.,2.));
  c+=vec3(1.,.5,.16)*1.1*exp(-pow((s-.16)*17.,2.));
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy/uRes*2.-1.)*EXT;
  vec3 ro=place(vec3(uv,1.7)),rd=place(vec3(uv,.7))-ro;
  float t=0.,d=1.,dm=9.,tm=0.;
  for(int i=0;i<64;i++){d=map(ro+rd*t);if(d<dm){dm=d;tm=t;}if(d<.002||t>3.4)break;t+=d*.8;}
  /* near misses become partial coverage, which antialiases the silhouette */
  float hit=d<.002?1.:1.-smoothstep(.002,.002+3.*EXT/uRes.x,dm);
  t=tm;
  if(hit<=0.){gl_FragColor=vec4(0.);return;}
  vec3 q=ro+rd*t;vec2 e=vec2(.003,0.);
  vec3 n=normalize(vec3(map(q+e.xyy)-map(q-e.xyy),map(q+e.yxy)-map(q-e.yxy),map(q+e.yyx)-map(q-e.yyx)));
  /* back to view space for lighting (rotations are orthonormal) */
  n.yz=n.yz*rot(.46+uTilt.y*.12);n.xy=n.xy*rot(.26+uTilt.x*.12);
  float z=1.7-t;
  vec2 b=abs(uv)-vec2(0.,1.-uAspect);
  float cap=length(max(b,0.))-uAspect;
  if(z<0.)hit*=smoothstep(-.004,.004,cap);
  vec3 v=vec3(0.,0.,-1.),r=reflect(v,n);
  float f=pow(1.-max(n.z,0.),3.);
  vec3 col=env(r);
  col+=(.5+.5*cos(6.283*(n.z*1.3+vec3(0.,.33,.67))))*.14*(1.-f);
  col=mix(col,vec3(.9,.93,.97),f*.45);
  gl_FragColor=vec4(clamp(col,0.,1.)*hit,hit);
}`;

function setup(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(["uRes", "uT", "uAspect", "uSpin", "uTilt"].map(n => [n, gl.getUniformLocation(prog, n)]));
  return { gl, u };
}

/* Decorative: without WebGL the hero simply shows the portrait on its own.
 * Runs only while visible; reduced-motion users get a single still frame. */
export function ChromeRing({ aspect }) {
  const [ref, inView] = useInView(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!inView || !canvas) return;
    const ctx = setup(canvas);
    if (!ctx) return;
    const { gl, u } = ctx;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aim = { x: 0, y: 0 }, tilt = { x: 0, y: 0 };
    let raf = 0;

    const draw = (now) => {
      const size = Math.min(1100, Math.round(canvas.clientWidth * Math.min(Math.max(window.devicePixelRatio, 1.25), 1.5)));
      if (canvas.width !== size) { canvas.width = canvas.height = size; gl.viewport(0, 0, size, size); }
      tilt.x += (aim.x - tilt.x) * 0.05;
      tilt.y += (aim.y - tilt.y) * 0.05;
      const time = still ? 4 : now / 1000;
      gl.uniform2f(u.uRes, size, size);
      gl.uniform1f(u.uT, time);
      gl.uniform1f(u.uAspect, aspect);
      gl.uniform1f(u.uSpin, time * 0.25 + window.scrollY * 0.003);
      gl.uniform2f(u.uTilt, tilt.x, tilt.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) raf = requestAnimationFrame(draw);
    };
    const onMove = (e) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const redraw = () => { if (still) draw(0); };

    raf = requestAnimationFrame(draw);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", redraw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", redraw);
    };
  }, [ref, inView, aspect]);

  return <canvas ref={ref} className="ring" aria-hidden="true" />;
}
