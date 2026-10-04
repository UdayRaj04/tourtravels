import * as THREE from 'three';

export class Water {
  constructor(scene) {
    this.scene = scene;
    this.waterMesh = null;
    this.waterfallMesh = null;
    this.waterfallMist = null;
    this.time = 0;
    this.init();
  }

  init() {
    this.createGlacierRiver();
    this.createWaterfall();
  }

  createGlacierRiver() {
    // A winding alpine glacial stream cutting through the center of the valley
    // Generates a curved ribbon path
    const points = [];
    const riverLength = 110;
    const segments = 90;

    for (let i = 0; i <= segments; i++) {
      const z = -65 + (i / segments) * riverLength;
      // S-curve meander through valley
      const x = Math.sin(z * 0.08) * 3.5 + Math.cos(z * 0.04) * 2.0 - 0.5;
      // Gentle slope down from mountains
      const y = -0.15 + (z * -0.015);
      points.push(new THREE.Vector3(x, y, z));
    }

    const curve = new THREE.CatmullRomCurve3(points);
    this.riverCurve = curve;
    const riverGeom = new THREE.TubeGeometry(curve, 90, 2.2, 10, false);
    riverGeom.scale(1, 0.18, 1); // Flatten into a wide flowing stream ribbon

    // Water Material with shimmering specular highlights and turquoise glacial tone
    this.waterMat = new THREE.MeshStandardMaterial({
      color: 0x4cabb0,
      emissive: 0x0c4f58,
      emissiveIntensity: 0.2,
      roughness: 0.2,
      metalness: 0.42,
      transparent: true,
      opacity: 0.88,
      flatShading: true
    });

    this.waterMesh = new THREE.Mesh(riverGeom, this.waterMat);
    this.waterMesh.receiveShadow = true;
    this.scene.add(this.waterMesh);
    this.waterBaseY = new Float32Array(riverGeom.attributes.position.count);
    for (let i = 0; i < this.waterBaseY.length; i++) {
      this.waterBaseY[i] = riverGeom.attributes.position.getY(i);
    }

    // River banks foam / ripple edges
    const foamGeom = new THREE.TubeGeometry(curve, 90, 2.35, 6, false);
    foamGeom.scale(1, 0.14, 1);
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xd8f3ed,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    });
    this.foamMesh = new THREE.Mesh(foamGeom, foamMat);
    this.scene.add(this.foamMesh);
    this.createSurfaceRipples();

    // Small timber footbridge crossing the stream at z = 5
    this.createFootbridge(new THREE.Vector3(Math.sin(5 * 0.08) * 3.5 - 0.5, 0.4, 5));
    this.createRiverBoat();
  }

  createRiverBoat() {
    this.boat = new THREE.Group();
    const woodTexture = this.createBoatWoodTexture();
    const hullMaterial = new THREE.MeshStandardMaterial({
      color: 0x78472f,
      map: woodTexture,
      roughness: 0.86
    });
    const trimMaterial = new THREE.MeshStandardMaterial({ color: 0xc0834d, roughness: 0.8 });
    const seatMaterial = new THREE.MeshStandardMaterial({ color: 0x4c3022, roughness: 0.9 });

    const hull = new THREE.Mesh(new THREE.SphereGeometry(1.65, 16, 8), hullMaterial);
    hull.scale.set(1.65, 0.32, 0.58);
    hull.position.y = 0.18;
    hull.castShadow = true;
    this.boat.add(hull);

    const keel = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.12, 0.16), trimMaterial);
    keel.position.set(0, 0.08, 0);
    keel.rotation.y = Math.PI / 2;
    keel.castShadow = true;
    this.boat.add(keel);

    [-0.86, -0.43, 0, 0.43, 0.86].forEach((x) => {
      const plankLine = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.32, 0.82), trimMaterial);
      plankLine.position.set(x, 0.2, 0);
      plankLine.rotation.z = (x / 0.86) * 0.08;
      this.boat.add(plankLine);
    });

    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.07, 6, 24), trimMaterial);
    rim.rotation.x = Math.PI / 2;
    rim.scale.set(1.45, 0.5, 1);
    rim.position.y = 0.35;
    this.boat.add(rim);

    [-0.45, 0.45].forEach((z) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.22), seatMaterial);
      seat.position.set(0, 0.48, z);
      seat.castShadow = true;
      this.boat.add(seat);
    });

    const oarMaterial = new THREE.MeshStandardMaterial({ color: 0xb27a4c, roughness: 0.8 });
    [-1, 1].forEach((side) => {
      const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.5, 6), oarMaterial);
      oar.rotation.z = side * 0.88;
      oar.rotation.x = 0.18;
      oar.position.set(side * 1.0, 0.42, 0);
      this.boat.add(oar);
    });

    const boatX = Math.sin(11 * 0.08) * 3.5 + Math.cos(11 * 0.04) * 2.0 - 0.5;
    this.boatBasePosition = new THREE.Vector3(boatX + 0.2, 0.38, 8);
    this.boat.position.copy(this.boatBasePosition);
    this.boat.rotation.y = -0.22;
    this.boat.scale.setScalar(0.92);
    this.scene.add(this.boat);
  }

  createBoatWoodTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#78472f';
    context.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 20; i++) {
      context.strokeStyle = i % 2 ? 'rgba(39, 20, 13, 0.3)' : 'rgba(211, 132, 77, 0.22)';
      context.lineWidth = 1 + Math.random();
      context.beginPath();
      context.moveTo(0, i * 7 + 4);
      context.quadraticCurveTo(64, i * 7, 128, i * 7 + 3);
      context.stroke();
    }
    for (let i = 0; i < 14; i++) {
      const x = 8 + Math.random() * 112;
      const y = 8 + Math.random() * 112;
      context.fillStyle = i % 2 ? 'rgba(38, 20, 13, 0.38)' : 'rgba(232, 166, 99, 0.3)';
      context.beginPath();
      context.ellipse(x, y, 2 + Math.random() * 3, 1 + Math.random() * 2, 0, 0, Math.PI * 2);
      context.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.4, 1.2);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createSurfaceRipples() {
    this.rippleMeshes = [];
    for (let i = 0; i < 18; i++) {
      const progress = 0.1 + (i / 18) * 0.82;
      const point = this.riverCurve.getPointAt(progress);
      const ripple = new THREE.Mesh(
        new THREE.RingGeometry(0.12, 0.25, 10),
        new THREE.MeshBasicMaterial({
          color: 0xd7ffff,
          transparent: true,
          opacity: 0.24,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.set(point.x, point.y + 0.12, point.z);
      ripple.scale.set(1.8, 0.55, 1.8);
      this.scene.add(ripple);
      this.rippleMeshes.push({ mesh: ripple, progress, phase: i * 0.8 });
    }
  }

  createFootbridge(pos) {
    const bridge = new THREE.Group();

    const woodTexture = this.createBridgeWoodTexture();
    const plankMat = new THREE.MeshStandardMaterial({
      color: 0x765039,
      map: woodTexture,
      roughness: 0.92
    });
    const woodMatLight = new THREE.MeshStandardMaterial({
      color: 0x98704d,
      map: woodTexture,
      roughness: 0.88
    });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x68665c, roughness: 1, flatShading: true });

    const plankGeom = new THREE.BoxGeometry(0.58, 0.16, 1.55);
    for (let i = 0; i < 9; i++) {
      const plank = new THREE.Mesh(plankGeom, plankMat);
      plank.position.set(-2.35 + i * 0.59, 0.12 + Math.sin(i * 0.8) * 0.035, 0);
      plank.rotation.z = (Math.random() - 0.5) * 0.035;
      plank.castShadow = true;
      plank.receiveShadow = true;
      bridge.add(plank);
    }

    const beamGeom = new THREE.BoxGeometry(5.6, 0.22, 0.18);
    [-0.52, 0.52].forEach((z) => {
      const beam = new THREE.Mesh(beamGeom, woodMatLight);
      beam.position.set(0, -0.03, z);
      beam.castShadow = true;
      bridge.add(beam);
    });

    const stoneGeom = new THREE.DodecahedronGeometry(0.72, 0);
    [-2.85, 2.85].forEach((x) => {
      for (let i = 0; i < 3; i++) {
        const stone = new THREE.Mesh(stoneGeom, stoneMat);
        stone.position.set(x, -0.18 + i * 0.25, (i % 2 ? 0.32 : -0.3) * (x < 0 ? 1 : -1));
        stone.scale.set(1.15, 0.5, 0.75);
        stone.rotation.y = i * 0.8;
        stone.castShadow = true;
        stone.receiveShadow = true;
        bridge.add(stone);
      }
    });

    // Railings
    const railGeom = new THREE.CylinderGeometry(0.075, 0.075, 5.4, 8);
    railGeom.rotateZ(Math.PI / 2);
    const railL = new THREE.Mesh(railGeom, woodMatLight);
    railL.position.set(0, 0.7, 0.6);
    railL.castShadow = true;
    bridge.add(railL);

    const railR = new THREE.Mesh(railGeom, woodMatLight);
    railR.position.set(0, 0.7, -0.6);
    railR.castShadow = true;
    bridge.add(railR);

    // Railing posts
    const postGeom = new THREE.CylinderGeometry(0.09, 0.1, 1.0, 8);
    [-2.2, -0.7, 0.7, 2.2].forEach((x) => {
      const p1 = new THREE.Mesh(postGeom, woodMatLight);
      p1.position.set(x, 0.48, 0.6);
      p1.castShadow = true;
      bridge.add(p1);

      const p2 = new THREE.Mesh(postGeom, woodMatLight);
      p2.position.set(x, 0.48, -0.6);
      p2.castShadow = true;
      bridge.add(p2);
    });

    bridge.position.copy(pos);
    bridge.rotation.y = 0.35;
    this.scene.add(bridge);
  }

  createBridgeWoodTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#765039';
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 22; i++) {
      const y = i * 6 + Math.random() * 4;
      context.strokeStyle = i % 3 === 0 ? 'rgba(38, 23, 16, 0.38)' : 'rgba(207, 151, 91, 0.24)';
      context.lineWidth = 1 + Math.random() * 1.4;
      context.beginPath();
      context.moveTo(0, y);
      context.bezierCurveTo(35, y - 4, 82, y + 4, 128, y - 1);
      context.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.5, 1.1);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createWaterfall() {
    // Cascading mountain waterfall plunging down from left rock cliffs
    // Left cliff waterfall framing the cabin, like the reference valley.
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-37, 30, -70),
      new THREE.Vector3(-35, 22, -69),
      new THREE.Vector3(-33, 12, -68),
      new THREE.Vector3(-30, 4.5, -66)
    ]);

    const waterfallGeom = new THREE.TubeGeometry(curve, 40, 1.3, 8, false);
    waterfallGeom.scale(1.4, 1, 0.6);

    this.waterfallMat = new THREE.MeshStandardMaterial({
      color: 0xddf5fc,
      emissive: 0x8be4f7,
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.3,
      transparent: true,
      opacity: 0.92,
      flatShading: true
    });

    this.waterfallMesh = new THREE.Mesh(waterfallGeom, this.waterfallMat);
    this.waterfallMesh.castShadow = false;
    this.scene.add(this.waterfallMesh);

    // Rising waterfall splash mist particles at base
    const mistCount = 60;
    const mistGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(mistCount * 3);
    this.mistData = [];

    for (let i = 0; i < mistCount; i++) {
      const x = -30 + (Math.random() - 0.5) * 3.5;
      const y = 2.5 + Math.random() * 3.5;
      const z = -66 + (Math.random() - 0.5) * 3.5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      this.mistData.push({
        baseX: -30,
        baseY: 4.2,
        baseZ: -66,
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.012,
        radius: 1.2 + Math.random() * 2.0
      });
    }

    mistGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Circular soft mist texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
    grad.addColorStop(0.5, 'rgba(225, 245, 255, 0.35)');
    grad.addColorStop(1, 'rgba(200, 235, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);

    const mistMat = new THREE.PointsMaterial({
      size: 2.2,
      map: texture,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.NormalBlending
    });

    this.waterfallMist = new THREE.Points(mistGeom, mistMat);
    this.scene.add(this.waterfallMist);
  }

  update(time) {
    this.time = time;

    if (this.boat) {
      this.boat.position.x = this.boatBasePosition.x + Math.sin(time * 0.18) * 0.55;
      this.boat.position.y = this.boatBasePosition.y + Math.sin(time * 1.25) * 0.07;
      this.boat.rotation.z = Math.sin(time * 0.9) * 0.035;
      this.boat.rotation.y = -0.22 + Math.sin(time * 0.22) * 0.06;
    }

    // Animate river water ripples and specular waves
    if (this.waterMesh) {
      const pos = this.waterMesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const wave = Math.sin(time * 2.4 + z * 0.8 + x * 1.2) * 0.035;
        const breezeLift = Math.sin(time * 0.75 + z * 0.12) * 0.018;
        pos.setY(i, this.waterBaseY[i] + wave + breezeLift);
      }
      pos.needsUpdate = true;
    }

    if (this.rippleMeshes) {
      this.rippleMeshes.forEach((ripple) => {
        const pulse = (Math.sin(time * 1.8 + ripple.phase) + 1) * 0.5;
        ripple.mesh.scale.set(1.1 + pulse * 1.6, 0.45, 0.72 + pulse * 0.95);
        ripple.mesh.material.opacity = 0.22 * (1 - pulse * 0.65);
      });
    }

    // Animate waterfall plunging surface
    if (this.waterfallMesh) {
      const pos = this.waterfallMesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const pulse = Math.sin(time * 8.0 + y * 1.5) * 0.08;
        pos.setZ(i, pos.getZ(i) + pulse * 0.02);
      }
      pos.needsUpdate = true;
    }

    // Animate rising mist at base of waterfall
    if (this.waterfallMist) {
      const pos = this.waterfallMist.geometry.attributes.position;
      for (let i = 0; i < this.mistData.length; i++) {
        const m = this.mistData[i];
        m.progress += m.speed;
        if (m.progress > 1.0) m.progress = 0.0;

        const p = m.progress;
        const currentY = m.baseY + p * 4.5;
        const angle = p * Math.PI * 3 + i;
        const currentX = m.baseX + Math.cos(angle) * (m.radius * p);
        const currentZ = m.baseZ + Math.sin(angle) * (m.radius * p);

        pos.setXYZ(i, currentX, currentY, currentZ);
      }
      pos.needsUpdate = true;
    }
  }
}
