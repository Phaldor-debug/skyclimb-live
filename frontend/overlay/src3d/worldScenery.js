import * as THREE from 'three';
import { CURVE_APPLY_GLSL, CURVE_UNIFORM_DECL, bindCurveUniforms, curvifyMaterial } from './curvedWorld.js';
import { WORLD_SCALE, TRACK_WIDTH } from './track.js';
import { prepMeshGeo, safeMergeParts } from './obstacleKit.js';

export class WorldScenery {
  constructor(scene, obsKit) {
    this.scene = scene;
    this.obsKit = obsKit;
    this.uTime = { value: 0 };

    this.underGroup = new THREE.Group();
    this.zoneGroups = [new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group()];
    this.scene.add(this.underGroup);
    for (let i = 0; i < 4; i++) {
      this.scene.add(this.zoneGroups[i]);
    }

    this._initMaterials();
    this._initGlobalHorizonAndClouds();
    this._initFloatingProps();
  }

  _initMaterials() {
    this.girderMat = this.obsKit.trussMat;
    this.pillarMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#475569',
        normalMap: this.obsKit.stonePbr.normal,
        roughnessMap: this.obsKit.stonePbr.orm,
        roughness: 0.78,
        metalness: 0.25,
      }),
      'v7_pier_mat'
    );
    this.stoneWorldMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#b45309',
        normalMap: this.obsKit.stonePbr.normal,
        roughnessMap: this.obsKit.stonePbr.orm,
        roughness: 0.9,
        metalness: 0.05,
      }),
      'v7_canyon_mat'
    );
    this.standMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.7,
        metalness: 0.35,
      }),
      'v7_grandstand'
    );
    this.goldTrimMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.45,
        metalness: 0.75,
        roughness: 0.22,
      }),
      'v7_gold_trim'
    );
    this.floodBeamMat = curvifyMaterial(
      new THREE.MeshBasicMaterial({
        color: '#e0f2fe',
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      'v7_flood_beam'
    );
  }

  _initGlobalHorizonAndClouds() {
    // 1. Distant stylized mountain/skyline silhouette band (no empty fog void at horizon!)
    const horizGeo = new THREE.CylinderGeometry(360, 360, 75, 48, 1, true);
    const horizMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTopCol: { value: new THREE.Color('#1e293b') },
        uBotCol: { value: new THREE.Color('#7dd3fc') },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 uTopCol; uniform vec3 uBotCol; varying vec2 vUv;
        void main(){
          float ridge = 0.25 + 0.16 * sin(vUv.x * 37.7) + 0.11 * sin(vUv.x * 87.9 + 1.2) + 0.07 * sin(vUv.x * 163.0);
          float bldg = step(0.68, fract(sin(floor(vUv.x * 96.0) * 12.9898) * 43758.5453)) * 0.18;
          float hLine = clamp(ridge + bldg, 0.05, 0.72);
          if (vUv.y > hLine) discard;
          float alpha = smoothstep(hLine, hLine - 0.06, vUv.y) * 0.55;
          vec3 col = mix(uBotCol, uTopCol, smoothstep(0.0, hLine, vUv.y));
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.horizonMesh = new THREE.Mesh(horizGeo, horizMat);
    this.horizonMesh.position.y = -12;
    this.horizonMesh.frustumCulled = false;
    this.scene.add(this.horizonMesh);

    // 2. Drifting Cloud Sea Floor at y = -34
    const cloudGeo = new THREE.PlaneGeometry(520, 520, 1, 1);
    cloudGeo.rotateX(-Math.PI / 2);
    const cloudMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: this.uTime,
        uColA: { value: new THREE.Color('#f8fafc') },
        uColB: { value: new THREE.Color('#93c5fd') },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uColA; uniform vec3 uColB; varying vec2 vUv;
        float n2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float snoise(vec2 p){
          vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(n2(i), n2(i+vec2(1.,0.)), f.x), mix(n2(i+vec2(0.,1.)), n2(i+vec2(1.,1.)), f.x), f.y);
        }
        void main(){
          vec2 p = vUv * 8.5 + vec2(0.0, -uTime * 0.05);
          float v = 0.55*snoise(p) + 0.3*snoise(p*2.1) + 0.15*snoise(p*4.3);
          float d = smoothstep(0.55, 0.1, length(vUv - 0.5));
          vec3 col = mix(uColB, uColA, smoothstep(0.32, 0.72, v));
          gl_FragColor = vec4(col, d * 0.65);
        }
      `,
    });
    this.cloudFloorMesh = new THREE.Mesh(cloudGeo, cloudMat);
    this.cloudFloorMesh.position.y = -34;
    this.cloudFloorMesh.frustumCulled = false;
    this.scene.add(this.cloudFloorMesh);
  }

  _initFloatingProps() {
    // Decorative elevated Metro Monorail Train + Crown Gold Beams updated live
    this.monorailMesh = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 26), this.obsKit.paintedRedMat);
    this.monorailMesh.frustumCulled = false;
    this.monorailMesh.visible = false;
    this.scene.add(this.monorailMesh);
  }

  _clearGroup(grp) {
    const disposed = new Set();
    grp.traverse((obj) => {
      if ((obj.isMesh || obj.isInstancedMesh) && obj.geometry && !disposed.has(obj.geometry)) {
        disposed.add(obj.geometry);
        obj.geometry.dispose();
      }
    });
    while (grp.children.length > 0) grp.remove(grp.children[0]);
  }

  buildWorld(deckChunks, segments, totalMeters) {
    this._clearGroup(this.underGroup);
    for (let i = 0; i < 4; i++) this._clearGroup(this.zoneGroups[i]);

    this._buildBridgeUnderStructure(deckChunks, totalMeters);
    this._buildStadiumZone(0, totalMeters * 0.27);
    this._buildTempleZone(totalMeters * 0.24, totalMeters * 0.52);
    this._buildMetroZone(totalMeters * 0.49, totalMeters * 0.77);
    this._buildCrownZone(totalMeters * 0.74, totalMeters + 14);
  }

  _buildBridgeUnderStructure(deckChunks, totalMeters) {
    // 1. Continuous under-girders that break strictly at SKY_GAP and GLASS_BRIDGE
    const girderParts = [];
    const xBraceUnit = prepMeshGeo(new THREE.BoxGeometry(TRACK_WIDTH - 2.6, 0.25, 0.25), {
      rot: [0, 0.55, 0],
    });
    const xBraceUnit2 = prepMeshGeo(new THREE.BoxGeometry(TRACK_WIDTH - 2.6, 0.25, 0.25), {
      rot: [0, -0.55, 0],
    });
    const xBraceGeo = safeMergeParts([xBraceUnit, xBraceUnit2]);
    const bracePositions = [];
    const pierPositions = [];

    for (let i = 0; i < deckChunks.length; i++) {
      const ch = deckChunks[i];
      const lenU = (ch.endM - ch.startM) * WORLD_SCALE;
      const midZ = -((ch.startM + ch.endM) * 0.5) * WORLD_SCALE;
      const zSegs = Math.max(2, Math.round(lenU / 4));
      const beamGeo = new THREE.BoxGeometry(0.95, 1.3, lenU, 1, 1, zSegs);
      girderParts.push(prepMeshGeo(beamGeo, { pos: [-6.4, -1.7, midZ] }));
      girderParts.push(prepMeshGeo(beamGeo, { pos: [6.4, -1.7, midZ] }));

      for (let m = ch.startM + 1.5; m < ch.endM - 1.0; m += 3.2) {
        bracePositions.push(-m * WORLD_SCALE);
      }
      for (let m = Math.ceil(ch.startM / 25) * 25; m < ch.endM; m += 25) {
        pierPositions.push(-m * WORLD_SCALE);
      }
    }

    if (girderParts.length > 0) {
      const gMesh = new THREE.Mesh(safeMergeParts(girderParts), this.girderMat);
      gMesh.frustumCulled = false;
      this.underGroup.add(gMesh);
    }

    if (bracePositions.length > 0) {
      const bInst = new THREE.InstancedMesh(xBraceGeo, this.girderMat, bracePositions.length);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < bracePositions.length; i++) {
        dummy.position.set(0, -1.65, bracePositions[i]);
        dummy.updateMatrix();
        bInst.setMatrixAt(i, dummy.matrix);
      }
      bInst.instanceMatrix.needsUpdate = true;
      bInst.frustumCulled = false;
      this.underGroup.add(bInst);
    }

    if (pierPositions.length > 0) {
      const pierParts = [];
      pierParts.push(prepMeshGeo(new THREE.CylinderGeometry(1.1, 1.8, 56, 8), { pos: [0, -30, 0] }));
      pierParts.push(prepMeshGeo(new THREE.BoxGeometry(TRACK_WIDTH + 1.2, 1.6, 3.2), { pos: [0, -2.5, 0] }));
      const pierGeo = safeMergeParts(pierParts);
      const pInst = new THREE.InstancedMesh(pierGeo, this.pillarMat, pierPositions.length);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < pierPositions.length; i++) {
        dummy.position.set(0, 0, pierPositions[i]);
        dummy.updateMatrix();
        pInst.setMatrixAt(i, dummy.matrix);
      }
      pInst.instanceMatrix.needsUpdate = true;
      pInst.frustumCulled = false;
      this.underGroup.add(pInst);
    }

    // Towering 36u suspension pylons every 90m
    const suspPositions = [];
    for (let m = 35; m < totalMeters - 20; m += 90) suspPositions.push(-m * WORLD_SCALE);
    if (suspPositions.length > 0) {
      const spParts = [];
      spParts.push(prepMeshGeo(new THREE.BoxGeometry(1.8, 42, 2.2), { pos: [-10.8, 12, 0] }));
      spParts.push(prepMeshGeo(new THREE.BoxGeometry(1.8, 42, 2.2), { pos: [10.8, 12, 0] }));
      spParts.push(prepMeshGeo(new THREE.BoxGeometry(23.4, 2.2, 2.2), { pos: [0, 29, 0] }));
      spParts.push(prepMeshGeo(new THREE.BoxGeometry(23.4, 1.6, 1.8), { pos: [0, 17, 0] }));
      const spGeo = safeMergeParts(spParts);
      const sInst = new THREE.InstancedMesh(spGeo, this.obsKit.paintedRedMat, suspPositions.length);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < suspPositions.length; i++) {
        dummy.position.set(0, 0, suspPositions[i]);
        dummy.updateMatrix();
        sInst.setMatrixAt(i, dummy.matrix);
      }
      sInst.instanceMatrix.needsUpdate = true;
      sInst.frustumCulled = false;
      this.underGroup.add(sInst);
    }
  }

  _buildStadiumZone(mStart, mEnd) {
    const grp = this.zoneGroups[0];
    const dummy = new THREE.Object3D();

    // 1. Tiered Grandstands on both sides
    const tierParts = [];
    for (let t = 0; t < 6; t++) {
      tierParts.push(prepMeshGeo(new THREE.BoxGeometry(2.6, 1.6, 26), { pos: [t * 2.4, t * 1.6, 0] }));
    }
    const standGeo = safeMergeParts(tierParts);
    const standCount = 12;
    const standInst = new THREE.InstancedMesh(standGeo, this.standMat, standCount);
    const spanM = mEnd - mStart;
    for (let i = 0; i < standCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const m = mStart + 8 + Math.floor(i / 2) * (spanM / 6);
      dummy.position.set(side * 14.5, -1.5, -m * WORLD_SCALE);
      dummy.rotation.set(0, side > 0 ? 0 : Math.PI, 0);
      dummy.updateMatrix();
      standInst.setMatrixAt(i, dummy.matrix);
    }
    standInst.instanceMatrix.needsUpdate = true;
    standInst.frustumCulled = false;
    grp.add(standInst);

    // 2. 1,200 animated cheering spectators!
    const specGeo = new THREE.BoxGeometry(0.42, 0.9, 0.42);
    const specMat = curvifyMaterial(
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.65 }),
      'v7_spectators',
      (shader) => {
        shader.uniforms.uSpecTime = this.uTime;
        shader.vertexShader =
          `uniform float uSpecTime;\n` +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `vec3 transformed = vec3(position);
             transformed.y += abs(sin(uSpecTime * 6.5 + float(gl_InstanceID) * 1.37)) * 0.42;`
          );
      }
    );
    const specCount = 960;
    const specInst = new THREE.InstancedMesh(specGeo, specMat, specCount);
    const cols = ['#fbbf24', '#38bdf8', '#f43f5e', '#10b981', '#a855f7', '#ffffff'];
    const cTmp = new THREE.Color();
    for (let i = 0; i < specCount; i++) {
      const standIdx = i % standCount;
      const side = standIdx % 2 === 0 ? 1 : -1;
      const tier = Math.floor(i / standCount) % 6;
      const m = mStart + 8 + Math.floor(standIdx / 2) * (spanM / 6) + (((i * 7) % 15) - 7) * 0.5;
      dummy.position.set(side * (14.5 + tier * 2.4), -0.3 + tier * 1.6, -m * WORLD_SCALE);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      specInst.setMatrixAt(i, dummy.matrix);
      cTmp.set(cols[i % cols.length]);
      specInst.setColorAt(i, cTmp);
    }
    specInst.instanceMatrix.needsUpdate = true;
    if (specInst.instanceColor) specInst.instanceColor.needsUpdate = true;
    specInst.frustumCulled = false;
    grp.add(specInst);

    // 3. Floodlight Towers + Volumetric Light Cones
    const beamGeo = new THREE.ConeGeometry(7.5, 28, 12, 1, true);
    const beamInst = new THREE.InstancedMesh(beamGeo, this.floodBeamMat, 8);
    const poleGeo = safeMergeParts([
      prepMeshGeo(new THREE.BoxGeometry(0.9, 22, 0.9), { pos: [0, 11, 0] }),
      prepMeshGeo(new THREE.BoxGeometry(5.2, 1.8, 0.8), { pos: [0, 22, 0] }),
    ]);
    const poleInst = new THREE.InstancedMesh(poleGeo, this.obsKit.trussMat, 8);
    for (let i = 0; i < 8; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const m = mStart + 12 + Math.floor(i / 2) * (spanM / 4);
      dummy.position.set(side * 12.2, 0, -m * WORLD_SCALE);
      dummy.rotation.set(0, side * 0.25, side * 0.2);
      dummy.updateMatrix();
      poleInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(side * 5.8, 10, -m * WORLD_SCALE);
      dummy.rotation.set(0, 0, -side * 0.45);
      dummy.updateMatrix();
      beamInst.setMatrixAt(i, dummy.matrix);
    }
    poleInst.instanceMatrix.needsUpdate = true;
    beamInst.instanceMatrix.needsUpdate = true;
    poleInst.frustumCulled = false;
    beamInst.frustumCulled = false;
    grp.add(poleInst, beamInst);
  }

  _buildTempleZone(mStart, mEnd) {
    const grp = this.zoneGroups[1];
    const dummy = new THREE.Object3D();
    const spanM = mEnd - mStart;

    // 1. Displaced canyon cliff walls on left & right
    const cliffGeo = new THREE.ConeGeometry(16, 48, 7, 4);
    const pos = cliffGeo.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const n = Math.sin(pos.getX(i) * 0.6 + y * 0.3) * 1.8;
      pos.setX(i, pos.getX(i) + n);
    }
    cliffGeo.computeVertexNormals();
    const cliffInst = new THREE.InstancedMesh(cliffGeo, this.stoneWorldMat, 14);
    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const m = mStart + 6 + Math.floor(i / 2) * (spanM / 7);
      dummy.position.set(side * (26 + (i % 3) * 4), 4, -m * WORLD_SCALE);
      dummy.rotation.set(0, i * 1.1, 0);
      dummy.scale.set(1, 0.8 + (i % 3) * 0.25, 1.3);
      dummy.updateMatrix();
      cliffInst.setMatrixAt(i, dummy.matrix);
    }
    cliffInst.instanceMatrix.needsUpdate = true;
    cliffInst.frustumCulled = false;
    grp.add(cliffInst);

    // 2. Glowing Runic Monoliths beside track
    const monoParts = [
      prepMeshGeo(new THREE.BoxGeometry(2.6, 14, 2.6), { pos: [0, 7, 0] }),
      prepMeshGeo(new THREE.BoxGeometry(3.1, 1.6, 3.1), { pos: [0, 14.5, 0] }),
    ];
    const monoGeo = safeMergeParts(monoParts);
    const monoInst = new THREE.InstancedMesh(monoGeo, this.goldTrimMat, 12);
    for (let i = 0; i < 12; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const m = mStart + 10 + Math.floor(i / 2) * (spanM / 6);
      dummy.position.set(side * 12.5, 0, -m * WORLD_SCALE);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      monoInst.setMatrixAt(i, dummy.matrix);
    }
    monoInst.instanceMatrix.needsUpdate = true;
    monoInst.frustumCulled = false;
    grp.add(monoInst);
  }

  _buildMetroZone(mStart, mEnd) {
    const grp = this.zoneGroups[2];
    const dummy = new THREE.Object3D();
    const spanM = mEnd - mStart;

    // 1. 90 Instanced Skyscrapers with zero-texture procedural lit-window shader!
    const bldgGeo = new THREE.BoxGeometry(1, 1, 1);
    bldgGeo.translate(0, 0.5, 0);
    const bldgMat = new THREE.ShaderMaterial({
      uniforms: {
        uFogCol: { value: new THREE.Color('#1e293b') },
        uCurveOrigin: { value: new THREE.Vector3() },
        uCurveAmount: { value: 0.00055 },
        uCurveBend: { value: 0.00012 },
        uFarCurveScale: { value: 0.3 },
      },
      vertexShader: /* glsl */ `
          ${CURVE_UNIFORM_DECL}
          varying vec2 vUv;
          varying float vDist;
          varying float vId;
          void main() {
            vUv = uv;
            vId = float(gl_InstanceID);
            vec3 transformed = position;
            ${CURVE_APPLY_GLSL}
            vDist = -curveWorld.z;
          }
        `,
      fragmentShader: /* glsl */ `
          varying vec2 vUv;
          varying float vId;
          float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          void main() {
            vec2 grid = floor(vUv * vec2(7.0, 26.0));
            float lit = step(0.54, h2(grid + vId * 3.1));
            float cyan = step(0.5, fract(vId * 0.37));
            vec3 winCol = mix(vec3(0.14, 0.85, 0.98), vec3(0.96, 0.3, 0.65), cyan);
            vec3 baseCol = vec3(0.06, 0.09, 0.17);
            vec2 f = fract(vUv * vec2(7.0, 26.0));
            float frame = step(0.22, f.x) * step(f.x, 0.78) * step(0.25, f.y) * step(f.y, 0.78);
            vec3 col = mix(baseCol, winCol * (0.85 + 0.5 * vUv.y), lit * frame);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
    });
    bindCurveUniforms({ uniforms: bldgMat.uniforms });

    const count = 90;
    const bInst = new THREE.InstancedMesh(bldgGeo, bldgMat, count);
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const laneRow = Math.floor(i / 2);
      const m = mStart + (laneRow / 45) * spanM;
      const distOut = 18 + (i % 5) * 9.5;
      const h = 38 + ((i * 29) % 78);
      const w = 7 + (i % 4) * 2.5;
      dummy.position.set(side * distOut, -22, -m * WORLD_SCALE);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(w, h, w);
      dummy.updateMatrix();
      bInst.setMatrixAt(i, dummy.matrix);
    }
    bInst.instanceMatrix.needsUpdate = true;
    bInst.frustumCulled = false;
    grp.add(bInst);
  }

  _buildCrownZone(mStart, mEnd) {
    const grp = this.zoneGroups[3];
    const dummy = new THREE.Object3D();
    const spanM = mEnd - mStart;

    const beamGeo = new THREE.CylinderGeometry(1.1, 1.8, 52, 10, 1, true);
    const beamInst = new THREE.InstancedMesh(beamGeo, this.goldTrimMat, 12);
    for (let i = 0; i < 12; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const m = mStart + 8 + Math.floor(i / 2) * (spanM / 6);
      dummy.position.set(side * (15 + (i % 3) * 4), 16, -m * WORLD_SCALE);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      beamInst.setMatrixAt(i, dummy.matrix);
    }
    beamInst.instanceMatrix.needsUpdate = true;
    beamInst.frustumCulled = false;
    grp.add(beamInst);
  }

  update(camFocusM, elapsed, zoneState, totalMeters) {
    this.uTime.value = elapsed;
    const camZ = -camFocusM * WORLD_SCALE;

    this.horizonMesh.position.z = camZ;
    this.cloudFloorMesh.position.z = camZ - 40;
    const { zone, nextZone, blend } = zoneState;
    this.horizonMesh.material.uniforms.uBotCol.value.copy(zone.fog).lerp(nextZone.fog, blend);
    this.horizonMesh.material.uniforms.uTopCol.value.copy(zone.skyTop).lerp(nextZone.skyTop, blend);

    // At most 2 zone scenery groups visible at once
    const norm = Math.max(0, Math.min(1, camFocusM / Math.max(100, totalMeters)));
    this.zoneGroups[0].visible = norm < 0.30;
    this.zoneGroups[1].visible = norm >= 0.21 && norm < 0.54;
    this.zoneGroups[2].visible = norm >= 0.46 && norm < 0.79;
    this.zoneGroups[3].visible = norm >= 0.71;

    // Animated decorative Metro monorail train gliding past track in zone 2
    if (this.zoneGroups[2].visible) {
      this.monorailMesh.visible = true;
      const loopM = totalMeters * 0.49 + ((elapsed * 18) % (totalMeters * 0.28));
      this.monorailMesh.position.set(-14.5, 9.5, -loopM * WORLD_SCALE);
    } else {
      this.monorailMesh.visible = false;
    }
  }
}
