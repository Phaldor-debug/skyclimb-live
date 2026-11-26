import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bindCurveUniforms, CURVE_APPLY_GLSL, CURVE_UNIFORM_DECL, curvifyMaterial, makeCurvedDepthMaterial } from './curvedWorld.js';
import { makePbrSet } from './textures.js';

export function prepMeshGeo(rawGeo, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], dropUv = false } = {}) {
  const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
  if (scale[0] !== 1 || scale[1] !== 1 || scale[2] !== 1) g.scale(scale[0], scale[1], scale[2]);
  if (rot[0]) g.rotateX(rot[0]);
  if (rot[1]) g.rotateY(rot[1]);
  if (rot[2]) g.rotateZ(rot[2]);
  if (pos[0] || pos[1] || pos[2]) g.translate(pos[0], pos[1], pos[2]);
  if (dropUv && g.getAttribute('uv')) g.deleteAttribute('uv');
  if (g.getAttribute('uv1')) g.deleteAttribute('uv1');
  if (g.getAttribute('uv2')) g.deleteAttribute('uv2');
  g.computeVertexNormals();
  return g;
}

export function safeMergeParts(parts) {
  const clean = [];
  let hasAnyUv = false;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    const g = p.index ? p.toNonIndexed() : p;
    if (g.getAttribute('uv')) hasAnyUv = true;
    clean.push(g);
  }
  if (hasAnyUv) {
    for (let i = 0; i < clean.length; i++) {
      const g = clean[i];
      if (!g.getAttribute('uv')) {
        const count = g.getAttribute('position').count;
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
    }
  }
  const merged = mergeGeometries(clean, false);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i]) parts[i].dispose();
  }
  return merged;
}

export class ObstacleKit {
  constructor(scene, sharedTex = {}) {
    this.scene = scene;
    this.sharedDepthMat = makeCurvedDepthMaterial();

    // Pre-built DOM-free procedural PBR DataTexture maps
    this.steelPbr = makePbrSet({ size: 128, seed: 211, kind: 'steel', strength: 2.2 });
    this.paintedPbr = makePbrSet({ size: 128, seed: 317, kind: 'painted', strength: 1.8 });
    this.rubberPbr = makePbrSet({ size: 128, seed: 419, kind: 'rubber', strength: 2.4 });
    this.stonePbr = makePbrSet({ size: 128, seed: 523, kind: 'sandstone', strength: 2.6 });

    this.chromeMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        normalMap: this.steelPbr.normal,
        roughnessMap: this.steelPbr.orm,
        metalnessMap: this.steelPbr.orm,
        aoMap: this.steelPbr.orm,
        roughness: 0.25,
        metalness: 0.92,
      }),
      'v7_chrome'
    );
    this.trussMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#64748b',
        normalMap: this.steelPbr.normal,
        roughnessMap: this.steelPbr.orm,
        metalnessMap: this.steelPbr.orm,
        roughness: 0.42,
        metalness: 0.85,
      }),
      'v7_truss'
    );
    this.paintedRedMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: sharedTex.stripeTex || null,
        color: '#ffffff',
        normalMap: this.paintedPbr.normal,
        roughnessMap: this.paintedPbr.orm,
        metalnessMap: this.paintedPbr.orm,
        roughness: 0.35,
        metalness: 0.35,
      }),
      'v7_painted_red'
    );
    this.hazardMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        map: sharedTex.hazardTex || null,
        color: '#ffffff',
        normalMap: this.paintedPbr.normal,
        roughnessMap: this.paintedPbr.orm,
        roughness: 0.38,
        metalness: 0.3,
      }),
      'v7_hazard'
    );
    this.rubberDarkMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        normalMap: this.rubberPbr.normal,
        roughnessMap: this.rubberPbr.orm,
        roughness: 0.85,
        metalness: 0.05,
      }),
      'v7_rubber_dark'
    );
    this.darkGlassMat = curvifyMaterial(
      new THREE.MeshPhysicalMaterial({
        color: '#091124',
        roughness: 0.08,
        metalness: 0.85,
        clearcoat: 1.0,
      }),
      'v7_dark_glass'
    );
    this.headlightMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#fbbf24',
        emissiveIntensity: 2.0,
        roughness: 0.15,
      }),
      'v7_headlight'
    );
    this.beaconMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 1.8,
        roughness: 0.15,
      }),
      'v7_beacon'
    );
    this.axeBladeMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#ef4444',
        emissive: '#dc2626',
        emissiveIntensity: 0.4,
        normalMap: this.steelPbr.normal,
        roughness: 0.22,
        metalness: 0.78,
      }),
      'v7_axe_blade'
    );
    this.bumperFoamMat = curvifyMaterial(
      new THREE.MeshPhysicalMaterial({
        color: '#ec4899',
        emissive: '#db2777',
        emissiveIntensity: 0.35,
        normalMap: this.rubberPbr.normal,
        roughness: 0.25,
        clearcoat: 0.85,
      }),
      'v7_bumper_foam'
    );
    this.thrusterFlameMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({
        color: '#fb923c',
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      'v7_pad_flame'
    );

    // Pooled 120 falling 3D triangular glass prism shards
    this.shardPool = [];
    this._shardDummy = new THREE.Object3D();
    this._initGlassShards();
  }

  _initGlassShards() {
    const shardGeo = new THREE.ConeGeometry(0.28, 0.55, 3);
    const shardMat = curvifyMaterial(
      new THREE.MeshPhysicalMaterial({
        color: '#7dd3fc',
        emissive: '#38bdf8',
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.78,
        roughness: 0.08,
        clearcoat: 1.0,
      }),
      'v7_glass_shard'
    );
    this.shardInst = new THREE.InstancedMesh(shardGeo, shardMat, 120);
    this.shardInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.shardInst.frustumCulled = false;
    this.shardInst.count = 0;
    this.scene.add(this.shardInst);

    for (let i = 0; i < 120; i++) {
      this.shardPool.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        life: 0,
      });
    }
  }

  spawnGlassShards(wx, wz, count = 16) {
    let spawned = 0;
    for (let i = 0; i < this.shardPool.length && spawned < count; i++) {
      const s = this.shardPool[i];
      if (s.active) continue;
      s.active = true;
      s.x = wx + (Math.random() - 0.5) * 2.8;
      s.y = 0.05 + Math.random() * 0.3;
      s.z = wz + (Math.random() - 0.5) * 14.0;
      s.vx = (Math.random() - 0.5) * 6.5;
      s.vy = 2.0 + Math.random() * 5.0;
      s.vz = (Math.random() - 0.5) * 6.5;
      s.rx = Math.random() * 6;
      s.ry = Math.random() * 6;
      s.life = 1.4;
      spawned += 1;
    }
  }

  updateShards(dt) {
    if (dt <= 0) return;
    let visN = 0;
    const dummy = this._shardDummy;
    for (let i = 0; i < this.shardPool.length; i++) {
      const s = this.shardPool[i];
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.active = false;
        continue;
      }
      s.vy -= 26.0 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      s.rx += 7.0 * dt;
      s.ry += 5.5 * dt;
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(s.rx, s.ry, 0);
      dummy.scale.setScalar(Math.min(1, s.life * 1.4));
      dummy.updateMatrix();
      this.shardInst.setMatrixAt(visN++, dummy.matrix);
    }
    this.shardInst.count = visN;
    if (visN > 0) this.shardInst.instanceMatrix.needsUpdate = true;
  }

  /**
   * Armored 4.4u-deep Subway Tram Barrier matching collision half-depth (2.30u)!
   */
  buildTramBarrierGroup(width = 2.75, height = 3.3, depth = 4.4) {
    const grp = new THREE.Group();
    const parts = [];

    // Beveled rounded-roof metro car extruded sideways along X
    const sh = new THREE.Shape();
    const hd = depth * 0.5;
    sh.moveTo(-hd, 0.25);
    sh.lineTo(hd, 0.25);
    sh.lineTo(hd - 0.35, height - 0.45);
    sh.quadraticCurveTo(hd - 0.45, height, hd - 1.0, height);
    sh.lineTo(-hd + 1.0, height);
    sh.quadraticCurveTo(-hd + 0.45, height, -hd + 0.35, height - 0.45);
    sh.closePath();
    const body = new THREE.ExtrudeGeometry(sh, {
      depth: width - 0.16,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    // Rotate so length spans Z and width spans X
    parts.push(
      prepMeshGeo(body, {
        pos: [-(width - 0.16) * 0.5, 0, 0],
        rot: [0, Math.PI * 0.5, 0],
      })
    );
    // Roof AC pod
    parts.push(prepMeshGeo(new THREE.BoxGeometry(1.5, 0.35, 1.8), { pos: [0, height + 0.17, 0] }));
    const mainMesh = new THREE.Mesh(safeMergeParts(parts), this.paintedRedMat);
    mainMesh.castShadow = true;
    mainMesh.customDepthMaterial = this.sharedDepthMat;
    grp.add(mainMesh);

    // Front + rear dark metallic windshields
    const winGeo = new THREE.BoxGeometry(width - 0.45, 1.05, 0.14);
    const winF = new THREE.Mesh(winGeo, this.darkGlassMat);
    winF.position.set(0, height * 0.62, hd - 0.16);
    const winB = new THREE.Mesh(winGeo, this.darkGlassMat);
    winB.position.set(0, height * 0.62, -(hd - 0.16));
    grp.add(winF, winB);

    // Hazard-chevron lower front/rear bumpers & headlights facing incoming runners (+Z)
    const bumpGeo = new THREE.BoxGeometry(width + 0.06, 0.55, 0.35);
    const bumpF = new THREE.Mesh(bumpGeo, this.hazardMat);
    bumpF.position.set(0, 0.28, hd + 0.02);
    grp.add(bumpF);

    const hlGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 10);
    hlGeo.rotateX(Math.PI * 0.5);
    [-0.85, 0.85].forEach((hx) => {
      const hl = new THREE.Mesh(hlGeo, this.headlightMat);
      hl.position.set(hx, 0.85, hd + 0.06);
      grp.add(hl);
    });

    return grp;
  }

  /**
   * 4.4u-deep Twin-Bar Cushioned Low Hurdle matching collision volume (y=1.05, d=4.4u).
   */
  buildTwinHurdleGroup(width = 2.75, height = 1.05, depth = 4.4) {
    const grp = new THREE.Group();
    const hd = depth * 0.5;
    const postParts = [];
    const postGeo = new THREE.CylinderGeometry(0.14, 0.16, height, 8);
    [-width * 0.45, width * 0.45].forEach((px) => {
      [-hd + 0.3, hd - 0.3].forEach((pz) => {
        postParts.push(prepMeshGeo(postGeo, { pos: [px, height * 0.5, pz] }));
      });
    });
    const postMesh = new THREE.Mesh(safeMergeParts(postParts), this.trussMat);
    grp.add(postMesh);

    const barParts = [];
    const barGeo = new THREE.BoxGeometry(width, 0.44, 0.46);
    barParts.push(prepMeshGeo(barGeo, { pos: [0, height - 0.22, hd - 0.3] }));
    barParts.push(prepMeshGeo(barGeo, { pos: [0, height - 0.22, -(hd - 0.3)] }));
    const barMesh = new THREE.Mesh(safeMergeParts(barParts), this.hazardMat);
    barMesh.castShadow = true;
    barMesh.customDepthMaterial = this.sharedDepthMat;
    grp.add(barMesh);

    // Side caution rails connecting front & back bars cleanly at depth 4.4u
    const sideGeo = new THREE.BoxGeometry(0.18, 0.22, depth);
    const sL = new THREE.Mesh(sideGeo, this.beaconMat);
    sL.position.set(-width * 0.46, height - 0.22, 0);
    const sR = new THREE.Mesh(sideGeo, this.beaconMat);
    sR.position.set(width * 0.46, height - 0.22, 0);
    grp.add(sL, sR);
    return grp;
  }

  /**
   * Lathe Turntable + Sweeping Cushion Arm (max r=0.30 -> top 0.96 < 0.98 collision clearance)
   */
  buildSweeperAssembly(grp, hx, midZ) {
    const basePts = [
      new THREE.Vector2(0.05, 0.0),
      new THREE.Vector2(0.95, 0.0),
      new THREE.Vector2(0.86, 0.45),
      new THREE.Vector2(0.76, 1.05),
      new THREE.Vector2(0.45, 1.15),
      new THREE.Vector2(0.05, 1.15),
    ];
    const base = new THREE.Mesh(new THREE.LatheGeometry(basePts, 16), this.trussMat);
    base.position.set(hx, 0, midZ);
    grp.add(base);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.08, 8, 20), this.beaconMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(hx, 0.16, midZ);
    grp.add(ring);

    const sweepFloor = new THREE.Mesh(
      new THREE.RingGeometry(3.35, 3.65, 28),
      curvifyMaterial(
        new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }),
        'v7_sweep_ring'
      )
    );
    sweepFloor.rotation.x = -Math.PI / 2;
    sweepFloor.position.set(hx, 0.025, midZ);
    grp.add(sweepFloor);

    // Ribbed 7-bulge padded foam beam centered at y=0.66
    const pivot = new THREE.Group();
    pivot.position.set(hx, 0.66, midZ);
    const beamPts = [];
    const halfLen = 3.55;
    for (let s = 0; s <= 28; s++) {
      const yPos = -halfLen + (s / 28) * (halfLen * 2);
      const wave = 0.22 + 0.075 * Math.abs(Math.sin((s / 28) * Math.PI * 7));
      beamPts.push(new THREE.Vector2(s === 0 || s === 28 ? 0.04 : wave, yPos));
    }
    const beamGeo = new THREE.LatheGeometry(beamPts, 12);
    beamGeo.rotateZ(Math.PI / 2);
    const beam = new THREE.Mesh(beamGeo, this.paintedRedMat);
    beam.castShadow = true;
    beam.customDepthMaterial = this.sharedDepthMat;

    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.34, 10), this.beaconMat);
    beacon.position.y = 0.68;
    pivot.add(beam, beacon);
    grp.add(pivot);
    return pivot;
  }

  /**
   * Steel Truss Hammer Gantry + Chained Grooved Roller-Axe (4.6u deep matching collision)
   */
  buildHammerGantry(grp, trackWidth, midZ) {
    const parts = [];
    const colGeo = new THREE.BoxGeometry(0.7, 8.6, 0.9);
    parts.push(prepMeshGeo(colGeo, { pos: [-trackWidth * 0.5 - 0.35, 4.3, midZ] }));
    parts.push(prepMeshGeo(colGeo, { pos: [trackWidth * 0.5 + 0.35, 4.3, midZ] }));
    parts.push(prepMeshGeo(new THREE.BoxGeometry(trackWidth + 1.8, 0.85, 1.1), { pos: [0, 8.4, midZ] }));
    parts.push(prepMeshGeo(new THREE.CylinderGeometry(0.75, 0.75, 1.4, 12), { pos: [-3.5, 8.2, midZ], rot: [Math.PI * 0.5, 0, 0] }));
    parts.push(prepMeshGeo(new THREE.CylinderGeometry(0.75, 0.75, 1.4, 12), { pos: [3.5, 8.2, midZ], rot: [Math.PI * 0.5, 0, 0] }));

    const gantry = new THREE.Mesh(safeMergeParts(parts), this.trussMat);
    grp.add(gantry);
  }

  buildHammerPendulum(grp, cx, midZ) {
    const pivot = new THREE.Group();
    pivot.position.set(cx, 8.1, midZ);

    const chainParts = [];
    chainParts.push(prepMeshGeo(new THREE.CylinderGeometry(0.13, 0.13, 6.4, 8), { pos: [0, -3.2, 0] }));
    const linkGeo = new THREE.TorusGeometry(0.18, 0.055, 5, 10);
    for (let li = 0; li < 12; li++) {
      chainParts.push(
        prepMeshGeo(linkGeo, {
          pos: [0, -0.5 - li * 0.48, 0],
          rot: [0, li % 2 === 0 ? 0 : Math.PI * 0.5, 0],
        })
      );
    }
    const shaftMesh = new THREE.Mesh(safeMergeParts(chainParts), this.chromeMat);

    // 4.6u grooved roller cylinder + twin crescent blades facing +/- X
    const headParts = [];
    headParts.push(
      prepMeshGeo(new THREE.CylinderGeometry(0.62, 0.62, 4.6, 12), {
        pos: [0, -6.55, 0],
        rot: [Math.PI * 0.5, 0, 0],
      })
    );
    const bladeSh = new THREE.Shape();
    bladeSh.moveTo(0.4, 0.65);
    bladeSh.quadraticCurveTo(1.22, 0.0, 0.4, -0.65);
    bladeSh.lineTo(0.25, -0.35);
    bladeSh.lineTo(0.25, 0.35);
    bladeSh.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(bladeSh, { depth: 4.1, bevelEnabled: false });
    headParts.push(prepMeshGeo(bladeGeo, { pos: [0, -6.55, -2.05] }));
    headParts.push(prepMeshGeo(bladeGeo, { pos: [0, -6.55, 2.05], rot: [0, Math.PI, 0] }));
    const headMesh = new THREE.Mesh(safeMergeParts(headParts), this.axeBladeMat);
    headMesh.castShadow = true;
    headMesh.customDepthMaterial = this.sharedDepthMat;

    pivot.add(shaftMesh, headMesh);
    grp.add(pivot);

    const shadow = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 1.28, 20),
      curvifyMaterial(
        new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }),
        'v7_hammer_shadow'
      )
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(cx, 0.025, midZ);
    grp.add(shadow);

    return { pivot, shadow };
  }

  /**
   * Hydraulic Steel Piston Ram with 4.4u-deep beveled head & extending chrome shaft
   */
  buildPistonAssembly(grp, side, zPos, trackWidth) {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.6, 4.6), this.trussMat);
    housing.position.set(side * (trackWidth * 0.5 + 1.4), 1.3, zPos);
    grp.add(housing);

    const ramMesh = new THREE.Group();
    ramMesh.position.set(side * (trackWidth * 0.5 + 2.2), 1.15, zPos);

    const headParts = [];
    headParts.push(prepMeshGeo(new THREE.BoxGeometry(1.6, 2.2, 4.4), { pos: [0, 0, 0] }));
    headParts.push(prepMeshGeo(new THREE.CylinderGeometry(0.32, 0.32, 4.8, 10), { pos: [side * 2.4, 0, 0], rot: [0, 0, Math.PI * 0.5] }));
    const head = new THREE.Mesh(safeMergeParts(headParts), this.hazardMat);
    head.castShadow = true;
    head.customDepthMaterial = this.sharedDepthMat;

    const facePad = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.05, 4.25), this.rubberDarkMat);
    facePad.position.set(-side * 0.85, 0, 0);
    ramMesh.add(head, facePad);
    grp.add(ramMesh);
    return ramMesh;
  }

  /**
   * Lathe Stadium Pop Bumper (returns group + scales smoothly on hit)
   */
  buildPopBumper(x, zPos) {
    const grp = new THREE.Group();
    grp.position.set(x, 0, zPos);

    const pts = [
      new THREE.Vector2(0.05, 0.0),
      new THREE.Vector2(1.12, 0.0),
      new THREE.Vector2(0.95, 0.45),
      new THREE.Vector2(1.16, 0.72),
      new THREE.Vector2(1.16, 1.32),
      new THREE.Vector2(0.88, 1.56),
      new THREE.Vector2(0.05, 1.65),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), this.bumperFoamMat);
    body.castShadow = true;
    body.customDepthMaterial = this.sharedDepthMat;

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.92, 0.16, 14), this.beaconMat);
    cap.position.y = 1.68;

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.11, 8, 18), this.chromeMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.0;

    grp.add(body, cap, ring);
    return grp;
  }

  /**
   * Displaced rocky/lava Temple Run boulder mesh builder
   */
  buildDisplacedBoulderGeo(radius = 1.15, seed = 77) {
    const geo = new THREE.IcosahedronGeometry(radius, 2);
    const pos = geo.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const n =
        Math.sin(vx * 3.1 + seed) * Math.cos(vy * 3.7 - seed * 0.5) * Math.sin(vz * 2.9 + seed * 0.3);
      const s = 1.0 + n * 0.16;
      pos.setXYZ(i, vx * s, vy * s, vz * s);
    }
    geo.computeVertexNormals();
    return geo;
  }
}
