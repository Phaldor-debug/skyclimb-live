import * as THREE from 'three';

export class RunnerMascot3D {
  constructor(scene) {
    this.root = new THREE.Group();
    this.tiltGroup = new THREE.Group();
    this.root.add(this.tiltGroup);

    const whiteMat = new THREE.MeshPhysicalMaterial({
      color: '#ff477e',
      roughness: 0.28,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const accentMat = new THREE.MeshPhysicalMaterial({
      color: '#fbbf24',
      roughness: 0.24,
      clearcoat: 0.9,
    });
    const cyanMat = new THREE.MeshPhysicalMaterial({
      color: '#06b6d4',
      roughness: 0.22,
      clearcoat: 0.9,
    });
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: '#fbbf24',
      roughness: 0.18,
      metalness: 0.35,
      clearcoat: 1.0,
    });
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: '#091128',
      roughness: 0.06,
      metalness: 0.15,
      clearcoat: 1.0,
    });

    this.accentMat = accentMat;

    // Plump bean body
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.56, 0.72, 12, 24), whiteMat);
    body.position.y = 1.18;
    body.castShadow = true;
    this.tiltGroup.add(body);

    // Belt + Reactor core
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.09, 10, 24), accentMat);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.96;
    this.tiltGroup.add(belt);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 10),
      new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#06b6d4', emissiveIntensity: 1.4 })
    );
    core.position.set(0, 0.96, -0.55);
    this.tiltGroup.add(core);
    this.coreMat = core.material;

    // Oversized visor facing forward (-Z)
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 16), visorMat);
    visor.position.set(0, 1.56, -0.22);
    visor.scale.set(1.05, 0.74, 0.88);
    this.tiltGroup.add(visor);

    // Expressive eyes on back/front? Runner runs toward -Z, chase camera is at +Z!
    // Wait: in a chase-cam runner, viewers see the runner from BEHIND-ABOVE or angled 3/4!
    // Putting big expressive eyes + visor on BOTH? No: if runner runs toward -Z and camera is at (+1.5, 4.4, +6.2),
    // we see EGO's back + side AND when EGO turns/taunts or gets hit, EGO looks back at the camera OR
    // we mount a cool 3/4 side-angle chase cam + EGO glances back / flips toward camera!
    // Even better: let's keep visor on front (-Z) AND a rear helmet LED screen on back (+Z) OR make the chase camera
    // look slightly from front-3/4? No, Subway Surfers / Fall Guys looks from behind, while EGO turns head/shoulders
    // toward camera when talking/panicking/hit, AND wears a glowing rear LED visor badge + expressive eyes!
    // Wait: let's add a rotatable `headPivot` (facing -Z normally, smoothly swivels toward +Z during speech/hit/celebrate!)
    // so viewers ALWAYS see EGO's adorable face reacting to hits and speech bubbles!
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.66, 0);
    this.tiltGroup.add(this.headGroup);

    // Move visor into headGroup facing -Z with sleek 3/4 readability without clipping through body
    visor.position.set(0, -0.02, -0.26);
    visor.scale.set(1.02, 0.7, 0.86);
    this.headGroup.add(visor);

    const strap = new THREE.Mesh(
      new THREE.TorusGeometry(0.49, 0.055, 8, 20),
      accentMat
    );
    strap.rotation.x = Math.PI / 2;
    strap.position.set(0, -0.01, -0.04);
    this.headGroup.add(strap);

    const eyeGeo = new THREE.SphereGeometry(0.085, 12, 10);
    this.eyeMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    this.eyeL = new THREE.Mesh(eyeGeo, this.eyeMat);
    this.eyeR = new THREE.Mesh(eyeGeo, this.eyeMat);
    this.eyeL.position.set(-0.16, -0.02, -0.58);
    this.eyeR.position.set(0.16, -0.02, -0.58);
    this.headGroup.add(this.eyeL, this.eyeR);

    // Antenna
    const antPole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.38, 8), accentMat);
    antPole.position.set(0, 0.56, 0);
    const antBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 10, 10),
      new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#fbbf24', emissiveIntensity: 1.2 })
    );
    antBulb.position.set(0, 0.78, 0);
    this.headGroup.add(antPole, antBulb);

    // Arms + cyan mittens
    this.armL = new THREE.Group();
    this.armL.position.set(-0.62, 1.32, 0);
    const armMeshL = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.36, 8, 12), whiteMat);
    armMeshL.position.y = -0.2;
    const gloveL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), cyanMat);
    gloveL.position.y = -0.45;
    this.armL.add(armMeshL, gloveL);
    this.tiltGroup.add(this.armL);

    this.armR = new THREE.Group();
    this.armR.position.set(0.62, 1.32, 0);
    const armMeshR = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.36, 8, 12), whiteMat);
    armMeshR.position.y = -0.2;
    const gloveR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), cyanMat);
    gloveR.position.y = -0.45;
    this.armR.add(armMeshR, gloveR);
    this.tiltGroup.add(this.armR);

    // Legs + chunky golden sneakers
    this.legL = new THREE.Group();
    this.legL.position.set(-0.24, 0.58, 0);
    const thighL = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.24, 8, 12), whiteMat);
    thighL.position.y = -0.18;
    const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.46), goldMat);
    bootL.position.set(0, -0.44, -0.06);
    bootL.castShadow = true;
    this.legL.add(thighL, bootL);
    this.tiltGroup.add(this.legL);

    this.legR = new THREE.Group();
    this.legR.position.set(0.24, 0.58, 0);
    const thighR = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.24, 8, 12), whiteMat);
    thighR.position.y = -0.18;
    const bootR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.46), goldMat);
    bootR.position.set(0, -0.44, -0.06);
    bootR.castShadow = true;
    this.legR.add(thighR, bootR);
    this.tiltGroup.add(this.legR);

    // Sleek tapered cape on back (+Z)
    this.cape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.42, 0.72, 4),
      new THREE.MeshPhysicalMaterial({ color: '#0ea5e9', roughness: 0.3, clearcoat: 0.5 })
    );
    this.cape.scale.set(1.2, 1, 0.14);
    this.cape.position.set(0, 0.98, 0.56);
    this.tiltGroup.add(this.cape);

    // Twin 3D Jetpack + Plasma Cones
    this.jetpack = new THREE.Group();
    this.jetpack.position.set(0, 1.15, 0.62);
    const canGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.65, 12);
    const canMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.7, roughness: 0.2 });
    const canL = new THREE.Mesh(canGeo, canMat);
    canL.position.x = -0.22;
    const canR = new THREE.Mesh(canGeo, canMat);
    canR.position.x = 0.22;
    const flameGeo = new THREE.ConeGeometry(0.18, 0.9, 10);
    flameGeo.rotateX(Math.PI);
    const flameMat = new THREE.MeshBasicMaterial({ color: '#fbbf24' });
    this.flameL = new THREE.Mesh(flameGeo, flameMat);
    this.flameL.position.set(-0.22, -0.72, 0);
    this.flameR = new THREE.Mesh(flameGeo, flameMat);
    this.flameR.position.set(0.22, -0.72, 0);
    this.jetpack.add(canL, canR, this.flameL, this.flameR);
    this.jetpack.visible = false;
    this.tiltGroup.add(this.jetpack);

    // Stunned orbiting gold stars
    this.stunRing = new THREE.Group();
    this.stunRing.position.set(0, 2.45, 0);
    const starGeo = new THREE.OctahedronGeometry(0.15, 0);
    for (let s = 0; s < 3; s++) {
      const a = (s * Math.PI * 2) / 3;
      const st = new THREE.Mesh(starGeo, goldMat);
      st.position.set(Math.cos(a) * 0.75, 0, Math.sin(a) * 0.75);
      this.stunRing.add(st);
    }
    this.stunRing.visible = false;
    this.tiltGroup.add(this.stunRing);

    // Victory Golden Crown
    this.crown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 0.34, 8), goldMat);
    this.crown.position.set(0, 2.38, 0);
    this.crown.visible = false;
    this.tiltGroup.add(this.crown);

    // 3D Iridescent Shield HP Bubble
    this.shieldMat = new THREE.MeshPhysicalMaterial({
      color: '#38bdf8',
      emissive: '#06b6d4',
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      clearcoat: 1.0,
      depthWrite: false,
    });
    this.shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(1.48, 24, 20), this.shieldMat);
    this.shieldMesh.position.y = 1.25;
    this.shieldMesh.visible = false;
    this.root.add(this.shieldMesh);

    // 3D Ice Cube when frozen
    this.iceMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 2.25, 1.75),
      new THREE.MeshPhysicalMaterial({
        color: '#bae6fd',
        transparent: true,
        opacity: 0.42,
        roughness: 0.08,
        clearcoat: 1.0,
        depthWrite: false,
      })
    );
    this.iceMesh.position.y = 1.2;
    this.iceMesh.visible = false;
    this.root.add(this.iceMesh);

    scene.add(this.root);

    this.state = 'WALK';
    this.meters = 0;
    this.laneX = 0;
    this.targetLaneX = 0;
    this.y = 0;
    this.vy = 0;
    this.isGrounded = true;
    this.jumpCooldown = 0;
    this.obstacleInvuln = 0;
    this.stateTimer = 0;
    this.freezeTimer = 0;
    this.shieldFlashTimer = 0;
    this.gaitPhase = 0;
    this.kbDuration = 0.45;
    this.kbElapsed = 0;
    this.headYaw = 0.65;
    this.squashY = 1;
    this._prevGaitSin = 0;
  }

  reset(meters = 0, worldScale = 3.4) {
    this.meters = meters;
    this.state = 'WALK';
    this.stateTimer = 0;
    this.freezeTimer = 0;
    this.shieldFlashTimer = 0;
    this.laneX = 0;
    this.targetLaneX = 0;
    this.y = 0;
    this.vy = 0;
    this.isGrounded = true;
    this.jumpCooldown = 0;
    this.obstacleInvuln = 0;
    this.squashY = 1;
    this.headYaw = 0;
    this.headGroup.rotation.y = 0;
    this.root.position.set(0, 0, -meters * worldScale);
    this.tiltGroup.rotation.set(0, 0, 0);
    this.tiltGroup.position.set(0, 0, 0);
    this.tiltGroup.scale.set(1, 1, 1);
    this.crown.visible = false;
    this.iceMesh.visible = false;
    this.shieldMesh.visible = false;
    this.stunRing.visible = false;
    this.jetpack.visible = false;
  }

  jump(velocity = 13.6) {
    if (!this.isGrounded || this.jumpCooldown > 0 || this.state !== 'WALK') return false;
    this.vy = velocity;
    this.isGrounded = false;
    this.jumpCooldown = 0.24;
    this.squashY = 1.28;
    return true;
  }

  triggerObstacleHit(duration = 0.48) {
    this.state = 'TUMBLE';
    this.kbDuration = duration;
    this.kbElapsed = 0;
    this.obstacleInvuln = 0.85;
    this.squashY = 0.72;
  }

  triggerKnockback(duration = 0.48) {
    this.state = 'TUMBLE';
    this.kbDuration = duration;
    this.kbElapsed = 0;
    this.squashY = 0.72;
  }

  triggerJetpack(duration = 4.2) {
    this.state = 'JETPACK';
    this.stateTimer = duration;
    this.y = Math.max(this.y, 2.2);
    this.vy = 0;
  }

  triggerElevator(duration = 1.1) {
    this.state = 'ELEVATOR';
    this.stateTimer = duration;
    this.y = Math.max(this.y, 1.8);
    this.vy = 0;
  }

  triggerCelebrate(duration = 5.0) {
    this.state = 'CELEBRATE';
    this.stateTimer = duration;
    this.y = 0;
    this.vy = 0;
  }

  getHeadWorldPos(target) {
    return target.set(this.root.position.x, this.root.position.y + 2.55, this.root.position.z);
  }

  update(dt, elapsed, worldScale, { shieldHp, shieldMaxHp, speedMult, hasSpeech, isDanger, ground = null, shouldJump = false, targetLaneX = null }) {
    if (this.freezeTimer > 0) this.freezeTimer = Math.max(0, this.freezeTimer - dt);
    if (this.shieldFlashTimer > 0) this.shieldFlashTimer = Math.max(0, this.shieldFlashTimer - dt);
    if (this.jumpCooldown > 0) this.jumpCooldown = Math.max(0, this.jumpCooldown - dt);
    if (this.obstacleInvuln > 0) this.obstacleInvuln = Math.max(0, this.obstacleInvuln - dt);

    const freezeFactor = this.freezeTimer > 0 ? 0.55 : 1.0;
    this.gaitPhase += dt * (14.5 * speedMult * freezeFactor);
    const curGaitSin = Math.sin(this.gaitPhase);
    const justStepped =
      this.state === 'WALK' &&
      this.isGrounded &&
      ((this._prevGaitSin < 0 && curGaitSin >= 0) || (this._prevGaitSin > 0 && curGaitSin <= 0));
    this._prevGaitSin = curGaitSin;
    this.squashY += (1.0 - this.squashY) * Math.min(1, dt * 12);

    let yOffset = this.y;
    let pitch = 0;
    let roll = 0;
    let yawTarget = hasSpeech ? Math.PI * 0.68 : 0.52;
    let jumped = false;
    let padLaunched = false;

    if (this.state === 'TUMBLE') {
      this.kbElapsed += dt;
      const p = Math.min(1, this.kbElapsed / Math.max(0.25, this.kbDuration));
      yOffset = Math.sin(p * Math.PI) * 2.4;
      this.y = 0;
      this.vy = 0;
      this.isGrounded = true;
      pitch = p * Math.PI * 2.0;
      yawTarget = Math.PI;
      if (p >= 1) {
        this.state = 'STUNNED';
        this.stateTimer = 0.22;
      }
    } else if (this.state === 'STUNNED') {
      this.stateTimer -= dt;
      yOffset = 0;
      roll = Math.sin(elapsed * 22) * 0.22;
      yawTarget = Math.PI * 0.9;
      if (this.stateTimer <= 0) this.state = 'WALK';
    } else if (this.state === 'JETPACK') {
      this.stateTimer -= dt;
      this.y = 2.4 + Math.sin(elapsed * 10) * 0.22;
      yOffset = this.y;
      pitch = -0.35;
      if (this.stateTimer <= 0) {
        this.state = 'WALK';
        this.y = 1.6;
        this.vy = 0;
        this.isGrounded = false;
      }
    } else if (this.state === 'ELEVATOR') {
      this.stateTimer -= dt;
      this.y = 1.8 + Math.sin(elapsed * 24) * 0.22;
      yOffset = this.y;
      if (this.stateTimer <= 0) {
        this.state = 'WALK';
        this.y = 1.2;
        this.vy = 0;
        this.isGrounded = false;
      }
    } else if (this.state === 'CELEBRATE') {
      this.stateTimer -= dt;
      yOffset = Math.abs(Math.sin(elapsed * 8)) * 1.1;
      yawTarget = Math.PI;
    } else {
      // Active Walk/Run with lane weaving & real vertical jump physics
      if (typeof targetLaneX === 'number') {
        this.targetLaneX = Math.max(-2.6, Math.min(2.6, targetLaneX));
      } else {
        this.targetLaneX = Math.sin(elapsed * 1.5) * 1.2;
      }
      const laneDiff = this.targetLaneX - this.laneX;
      this.laneX += laneDiff * Math.min(1, dt * 8.5);
      roll = Math.max(-0.28, Math.min(0.28, -laneDiff * 0.14)) + (this.isGrounded ? Math.sin(this.gaitPhase) * 0.11 : 0);
      pitch = this.isGrounded ? -0.18 : Math.max(-0.45, Math.min(0.35, -this.vy * 0.025));

      if (shouldJump && this.jump(13.6)) {
        jumped = true;
      }

      this.vy -= 32.0 * dt;
      this.y += this.vy * dt;
      const g = ground || { hasFloor: true, floorY: 0, isJumpPad: false };
      if (g.hasFloor && this.y <= g.floorY + 0.05 && this.vy <= 0) {
        if (!this.isGrounded && this.vy < -4) this.squashY = 0.72;
        this.y = g.floorY;
        this.vy = 0;
        this.isGrounded = true;
        if (g.isJumpPad) {
          this.vy = 16.2;
          this.isGrounded = false;
          this.squashY = 1.32;
          padLaunched = true;
        }
      } else if (!g.hasFloor || this.y > g.floorY + 0.08) {
        this.isGrounded = false;
      }
      yOffset = this.y + (this.isGrounded ? Math.abs(Math.sin(this.gaitPhase)) * 0.22 : 0);
    }

    // Smooth head turn
    let diff = yawTarget - this.headYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.headYaw += diff * Math.min(1, dt * 10);
    this.headGroup.rotation.y = this.headYaw;

    // Position & squash/stretch
    const chillX = this.freezeTimer > 0 ? Math.sin(elapsed * 55) * 0.08 : 0;
    this.root.position.set(this.laneX + chillX, yOffset, -this.meters * worldScale);
    this.tiltGroup.rotation.set(pitch, 0, roll);
    const invSq = 1 / Math.sqrt(Math.max(0.5, this.squashY));
    this.tiltGroup.scale.set(invSq, this.squashY, invSq);

    // Limb gait
    const stride = this.state === 'WALK' ? Math.sin(this.gaitPhase) * 0.85 : 0.25;
    this.legL.rotation.x = stride;
    this.legR.rotation.x = -stride;
    this.armL.rotation.x = -stride * 0.9;
    this.armR.rotation.x = stride * 0.9;
    if (this.state === 'CELEBRATE') {
      this.armL.rotation.z = -2.4 + Math.sin(elapsed * 12) * 0.3;
      this.armR.rotation.z = 2.4 - Math.sin(elapsed * 12) * 0.3;
    } else {
      this.armL.rotation.z = 0.15;
      this.armR.rotation.z = -0.15;
    }

    // Flutter cape
    this.cape.rotation.x = 0.28 + Math.sin(elapsed * 16) * 0.16;

    // Accessories
    this.jetpack.visible = this.state === 'JETPACK';
    if (this.jetpack.visible) {
      const s = 0.85 + Math.sin(elapsed * 40) * 0.25;
      this.flameL.scale.set(s, 0.9 + Math.random() * 0.4, s);
      this.flameR.scale.set(s, 0.9 + Math.random() * 0.4, s);
    }

    this.stunRing.visible = this.state === 'STUNNED' || this.state === 'TUMBLE';
    if (this.stunRing.visible) this.stunRing.rotation.y = elapsed * 8;
    this.crown.visible = this.state === 'CELEBRATE';
    this.iceMesh.visible = this.freezeTimer > 0;

    // Eyes & core color
    if (this.state === 'TUMBLE' || this.state === 'STUNNED') {
      this.eyeMat.color.set('#ff3b7f');
    } else if (isDanger) {
      this.eyeMat.color.set('#fbbf24');
    } else {
      this.eyeMat.color.set('#38bdf8');
    }
    this.coreMat.emissive.set(this.state === 'JETPACK' ? '#fbbf24' : '#06b6d4');

    // Shield HP Bubble
    if (shieldHp > 0.05) {
      this.shieldMesh.visible = true;
      const ratio = Math.max(0.2, Math.min(1.0, shieldHp / Math.max(1, shieldMaxHp)));
      const pulse = 1.0 + Math.sin(elapsed * 7) * 0.04;
      this.shieldMesh.scale.setScalar((0.88 + ratio * 0.2) * pulse);
      if (this.shieldFlashTimer > 0) {
        this.shieldMat.color.set('#ff3b7f');
        this.shieldMat.emissive.set('#ff3b7f');
        this.shieldMat.opacity = 0.62;
      } else {
        this.shieldMat.color.set('#38bdf8');
        this.shieldMat.emissive.set('#06b6d4');
        this.shieldMat.opacity = 0.22 + ratio * 0.24;
      }
    } else {
      this.shieldMesh.visible = false;
    }
    return { justStepped, jumped, padLaunched };
  }
}
