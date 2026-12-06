// ALTIN TOP stage (copy of YANKI's yanki/stage.ts): adds a DAY palette (sun = the shadow caster, blue sky, horizon
// fog, the bridge short's day values), an interior NIGHT palette for the gala, cards that tilt back toward high
// cameras (so "top-down" shots still read) and a pivot roll for swinging inserts.
// YANKI shared stage (from ep06 on): night sky + moon (the only shadow caster), painted lamps, the card pool, and the
// per-frame cast helpers (person / insert / camera-space insert / contact blobs). An episode's World extends Stage,
// builds its set in the constructor (Batch -> this.root) and poses its cast in update() via begin() ... realise().
import * as THREE from "three";
import { V } from "../kapi/build";
import { ctex } from "../kapi/paint";
import { Pen, fxContact } from "../kapi/toon";
import { TONE, NL, untone } from "../kapi/shade";
import { CARD_U } from "../kapi/cardshade";
import { NOINK } from "../kapi/ink";
import { Pool, Actor, Fx, tier, Place, FxPlace } from "../kapi/cast";
import type { V3, Cam } from "../yanki/core";

export const haloTex = () => ctex("lampHalo", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(0.15, "rgba(255,255,255,0.35)"); gr.addColorStop(0.5, "rgba(255,255,255,0.08)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
const moonTex = () => ctex("moon", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.42, "rgba(255,255,255,1)"); gr.addColorStop(0.47, "rgba(255,255,255,0.25)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(160,170,200,0.35)";
  for (const [x, y, r] of [[105, 110, 18], [150, 140, 12], [120, 160, 9], [140, 100, 7]] as const) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
});

export type StageLamp = { pos: V3; col: V3; r: number; inside: boolean };
type InsPlace = Place & { ins?: { w: number; h: number; yaw?: number; faceCam?: boolean; pivotRoll?: number } };

export class Stage {
  root = new THREE.Group();
  protected pool = new Pool();
  private actors: Actor[] = [];
  private inserts: Actor[] = [];
  private fxs: Fx[] = [];
  protected moon: THREE.DirectionalLight;
  protected sky: THREE.Mesh; protected moonDisc: THREE.Sprite;
  protected fog = new THREE.Fog("#161d30", 6, 70);
  private frustum = new THREE.Frustum();
  private m4 = new THREE.Matrix4(); protected v = new THREE.Vector3(); private sph = new THREE.Sphere();
  // per-frame
  protected cam!: THREE.PerspectiveCamera;
  protected places: InsPlace[] = [];
  protected fx: FxPlace[] = [];
  protected f = 0;
  protected tiltK = 0.85;
  private yAxis = new THREE.Vector3(0, 1, 0);

  constructor() {
    const skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: untone("#28345a") }, c1: { value: untone("#1a2444") }, c2: { value: untone("#101831") }, c3: { value: untone("#070b18") } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, 0.08, el)); c = mix(c, c2, smoothstep(0.08, 0.3, el)); c = mix(c, c3, smoothstep(0.3, 0.9, el));
          gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 20), skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK);
    this.root.add(this.sky);
    this.moonDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex(), color: new THREE.Color(1.5, 1.55, 1.7), fog: false, depthWrite: false, transparent: true }));
    this.moonDisc.frustumCulled = false; this.moonDisc.layers.set(NOINK); this.moonDisc.renderOrder = -0.5;
    this.root.add(this.moonDisc);
    this.moon = new THREE.DirectionalLight("#b8c8ff", 1);
    this.moon.castShadow = true; this.moon.shadow.mapSize.set(4096, 4096);
    this.root.add(this.moon, this.moon.target);
  }

  /** camera, moon (direction md, world-fixed), sky, fog, palette; then clears the per-frame cast lists */
  protected begin(c: Cam, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene, md: V3, opt: { fogFar?: number; fogCol?: string; amb?: V3 } = {}) {
    this.f = f; this.cam = cam;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.05; cam.far = 1200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    const focus = V(...c.look), d = V(...md).normalize();
    this.moon.color.set("#b8c8ff"); this.moon.intensity = 1;
    this.moon.position.copy(focus).addScaledVector(d, 200); this.moon.target.position.copy(focus);
    const Rr = THREE.MathUtils.clamp(cam.position.distanceTo(focus) * 1.2 + 10, 12, 50), sc = this.moon.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 420; sc.updateProjectionMatrix();
    this.moon.shadow.bias = -0.0004; this.moon.shadow.normalBias = 0.02 * (Rr / 12);
    this.moonDisc.position.copy(cam.position).addScaledVector(d.clone().setY(d.y * 0.6).normalize(), 800);
    this.moonDisc.scale.setScalar(2 * 800 * Math.tan(THREE.MathUtils.degToRad(1.6)));
    TONE.uLitCol.value.set(0.2, 0.25, 0.42); TONE.uShadeCol.value.set(0.045, 0.055, 0.1); TONE.uShadeLift.value.set(0.01, 0.012, 0.025);
    TONE.uSat.value = 0.95;
    const amb = opt.amb ?? [0.08, 0.095, 0.17];
    CARD_U.uAmb.value.set(...amb);
    this.sky.position.copy(cam.position);
    untone(opt.fogCol ?? "#161d30", this.fog.color); this.fog.near = 6; this.fog.far = opt.fogFar ?? 70;
    scene.fog = this.fog; scene.background = null;
    this.places = []; this.fx = [];
    return focus;
  }
  /** lamp uniforms (view space); levels are multipliers */
  protected lamps(ls: StageLamp[], level: (i: number) => number) {
    const vm = this.cam.matrixWorldInverse;
    ls.forEach((l, i) => {
      if (i >= NL) return;
      const k = Math.max(0, level(i));
      TONE.uLampPos.value[i].set(...l.pos).applyMatrix4(vm);
      TONE.uLampCol.value[i].set(l.col[0] * k, l.col[1] * k, l.col[2] * k);
      TONE.uLampR.value[i] = l.r; TONE.uLampIn.value[i] = l.inside ? 1 : 0;
    });
    for (let i = ls.length; i < NL; i++) TONE.uLampCol.value[i].set(0, 0, 0);
  }
  /** daylight over a begin(): sun = the shadow caster (direction md), the bridge short's day palette, blue sky */
  protected day(fogFar = 300) {
    TONE.uLitCol.value.set(1.58, 1.5, 1.33); TONE.uShadeCol.value.set(0.30, 0.29, 0.36); TONE.uShadeLift.value.set(0.05, 0.06, 0.11);
    TONE.uSat.value = 1.08;
    CARD_U.uAmb.value.set(0.98, 0.96, 0.92);
    const sky = this.sky.material as THREE.ShaderMaterial;
    sky.uniforms.c0.value = untone("#c4d8ef"); sky.uniforms.c1.value = untone("#9cc0ea"); sky.uniforms.c2.value = untone("#5e93d9"); sky.uniforms.c3.value = untone("#3e7fd2");
    untone("#c4d8ef", this.fog.color); this.fog.near = 40; this.fog.far = fogFar;
    this.moonDisc.visible = false;
    this.moon.shadow.bias = -0.0003;
  }
  /** the gala hall: warm chandelier key from above, deep plum shade, lamps do the rest */
  protected nightHall() {
    TONE.uLitCol.value.set(0.62, 0.5, 0.36); TONE.uShadeCol.value.set(0.075, 0.06, 0.11); TONE.uShadeLift.value.set(0.02, 0.015, 0.035);
    TONE.uSat.value = 1.0;
    CARD_U.uAmb.value.set(0.34, 0.3, 0.32);
    untone("#120d18", this.fog.color); this.fog.near = 25; this.fog.far = 90;
    this.moonDisc.visible = false;
  }
  protected dist(p: V3, h = 1.2) { return this.cam.position.distanceTo(this.v.set(p[0], p[1] + h, p[2])); }
  protected blink(seed: number) { const n = Math.floor(this.f + seed * 37) % 97; return n < 4 ? [0.5, 1, 1, 0.5][n] : 0; }
  /** a standing character card (yaw billboard) with a contact blob */
  protected person(key: string, at: V3, draw: (p: Pen) => void, o: { mirror?: boolean; blob?: boolean; minDist?: number } = {}) {
    const d = this.dist(at);
    if (o.minDist && d < o.minDist) return;
    const [w, h, k] = tier(d);
    this.places.push({ key, x: at[0], y: at[1], z: at[2], draw, size: [w, h, k], mirror: o.mirror });
    if (o.blob !== false) this.fx.push({ key: "blob|contact|#2a2840", cw: 128, ch: 128, draw: (p) => fxContact(p, "#2a2840"), x: at[0], y: at[1] + 0.02, z: at[2], w: 0.55, h: 0.42, flat: true });
  }
  /** a flat card standing at `at` (base), w x h metres; yaw fixed or facing the camera */
  protected ins(key: string, at: V3, w: number, h: number, draw: (p: Pen) => void, cw = 1400, yaw?: number, faceCam = false, pivotRoll = 0) {
    this.places.push({ key, x: at[0], y: at[1], z: at[2], draw, size: [cw, Math.round((cw * h) / w), cw / 1000], ins: { w, h, yaw, faceCam, pivotRoll } });
  }
  /** camera-space insert: d m ahead, offset right/up (m), w x w card square to the lens */
  protected camIns(key: string, d: number, w: number, rt: number, up: number, draw: (p: Pen) => void, cw = 1600) {
    const cam = this.cam, fw = V(0, 0, 0); cam.getWorldDirection(fw);
    const upv = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 1), rtv = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const at = cam.position.clone().addScaledVector(fw, d).addScaledVector(rtv, rt).addScaledVector(upv, up);
    this.ins(key, [at.x, at.y - w / 2, at.z], w, w, draw, cw, undefined, true);
  }
  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private insert(i: number) { while (this.inserts.length <= i) this.inserts.push(new Actor(this.root, new THREE.PlaneGeometry(1, 1))); return this.inserts[i]; }
  private fxi(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  /** realise the cast lists into meshes (frustum-culled), draw the needed canvases, bind textures */
  protected realise() {
    const cam = this.cam;
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    let ai = 0, ii = 0;
    const used: Actor[] = [];
    for (const p of this.places) {
      if (!p.ins && !this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y + 1, p.z), 1.6))) continue;
      const a = p.ins ? this.insert(ii++) : this.actor(ai++);
      const [w, h, k] = p.size ?? [480, 800, 0.8];
      a.r = this.pool.req(p.key, w, h, k, p.draw);
      a.mesh.visible = true;
      if (p.ins) {
        a.mesh.position.set(p.x, p.y + p.ins.h / 2, p.z);
        if (p.ins.faceCam) a.mesh.quaternion.copy(cam.quaternion);
        else a.mesh.rotation.set(0, p.ins.yaw ?? Math.atan2(cam.position.x - p.x, cam.position.z - p.z), p.ins.pivotRoll ?? 0);
        if (p.ins.pivotRoll) {   // swing about the card's top centre
          const r = p.ins.pivotRoll, hh = p.ins.h / 2, yaw = a.mesh.rotation.y;
          const off = this.v.set(Math.sin(r) * hh, -Math.cos(r) * hh + hh, 0).applyAxisAngle(this.yAxis, yaw);
          a.mesh.position.x += off.x; a.mesh.position.y += off.y - hh + hh; a.mesh.position.z += off.z;
        }
        a.mesh.scale.set(p.ins.w, p.ins.h, 1);
      } else {
        a.mesh.position.set(p.x, p.y, p.z);
        const dx = cam.position.x - p.x, dz = cam.position.z - p.z, dy = cam.position.y - (p.y + 0.8);
        const pitch = Math.atan2(dy, Math.hypot(dx, dz));                 // camera elevation seen from the card
        a.mesh.rotation.set(-this.tiltK * Math.max(0, pitch - 0.35), Math.atan2(dx, dz), p.roll ?? 0);
        a.mesh.scale.set(p.mirror ? -1 : 1, 1, 1);
      }
      a.mesh.castShadow = false;
      used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    for (let i = ii; i < this.inserts.length; i++) this.inserts[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p of this.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      const e = this.fxi(fi++);
      e.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw);
      e.use(!!p.soft);
      e.soft.color.set(p.tint ?? "#ffffff"); e.soft.opacity = p.opacity ?? 1;
      e.mesh.visible = true;
      e.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) e.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0);
      else { e.mesh.quaternion.copy(cam.quaternion); e.mesh.rotateZ(p.rot ?? 0); }
      e.mesh.scale.set(p.w, p.h, 1);
      fused.push(e);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of used) a.bind();
    for (const e of fused) e.bind();
  }
}
