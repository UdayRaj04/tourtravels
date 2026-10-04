import * as THREE from 'three';

export class Foliage {
  constructor(scene) {
    this.scene = scene;
    this.swayingMeshes = [];
    this.grassTufts = null;
    this.pineTrees = [];
    this.init();
  }

  init() {
    this.createForegroundWildflowers();
    this.createMeadowGrassTufts();
    this.createPineTrees();
    this.createDriftingPollenParticles();
  }

  createForegroundWildflowers() {
    // 4 vibrant flower species matching high alpine meadows:
    const flowerConfigs = [
      { color: 0xff5a18, count: 380, scale: 0.68, stemHeight: 0.85 }, // Orange Alpine Poppies
      { color: 0xffa41c, count: 280, scale: 0.58, stemHeight: 0.72 }, // Golden Arnica
      { color: 0xffffff, count: 420, scale: 0.52, stemHeight: 0.68 }, // White Edelweiss/Daisies
      { color: 0x935ee5, count: 320, scale: 0.55, stemHeight: 0.78 }  // Purple Mountain Asters
    ];

    const blossomGeom = this.createFlowerGeometry();
    const stemGeom = new THREE.CylinderGeometry(0.025, 0.035, 1.0, 5);
    stemGeom.translate(0, 0.5, 0);

    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x3d6e27,
      roughness: 0.8
    });

    flowerConfigs.forEach((cfg) => {
      const blossomMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.55,
        metalness: 0.05,
        side: THREE.DoubleSide
      });

      const instancedBlossoms = new THREE.InstancedMesh(blossomGeom, blossomMat, cfg.count);
      const instancedStems = new THREE.InstancedMesh(stemGeom, stemMat, cfg.count);

      const dummy = new THREE.Object3D();
      const flowerData = [];

      for (let i = 0; i < cfg.count; i++) {
        const x = (Math.random() - 0.5) * 46;
        const z = 3 + Math.random() * 28;

        // Skip river bed
        const riverX = Math.sin(z * 0.08) * 3.5 + Math.cos(z * 0.04) * 2.0 - 0.5;
        if (Math.abs(x - riverX) < 2.0) continue;

        const distFromCenter = Math.abs(x);
        const sideHills = Math.pow(distFromCenter / 15, 1.8) * 2.2;
        const wave = Math.sin(x * 0.08) * Math.cos(z * 0.06) * 3.6;
        const groundY = (sideHills + wave) * (Math.abs(x) < 8 ? 0.68 : 1.0) - 0.15;

        const scale = cfg.scale * (0.8 + Math.random() * 0.5);
        const stemHeight = cfg.stemHeight * (0.85 + Math.random() * 0.4);

        // Position stem
        dummy.position.set(x, groundY, z);
        dummy.scale.set(scale, stemHeight, scale);
        dummy.rotation.set(
          (Math.random() - 0.5) * 0.2,
          Math.random() * Math.PI * 2,
          (Math.random() - 0.5) * 0.2
        );
        dummy.updateMatrix();
        instancedStems.setMatrixAt(i, dummy.matrix);

        // Blossom at stem tip
        const blossomY = groundY + stemHeight;
        dummy.position.set(x, blossomY, z);
        dummy.scale.set(scale * 1.15, scale * 0.75, scale * 1.15);
        dummy.updateMatrix();
        instancedBlossoms.setMatrixAt(i, dummy.matrix);

        flowerData.push({
          baseX: x,
          baseY: blossomY,
          baseZ: z,
          stemHeight: stemHeight,
          groundY: groundY,
          phase: Math.random() * Math.PI * 2,
          speed: 1.6 + Math.random() * 0.9,
          amplitude: 0.14 + Math.random() * 0.08,
          scale: scale
        });
      }

      instancedBlossoms.instanceMatrix.needsUpdate = true;
      instancedStems.instanceMatrix.needsUpdate = true;
      instancedBlossoms.receiveShadow = true;

      this.scene.add(instancedStems);
      this.scene.add(instancedBlossoms);

      this.swayingMeshes.push({
        blossoms: instancedBlossoms,
        stems: instancedStems,
        data: flowerData,
        count: flowerData.length,
        dummy: new THREE.Object3D()
      });
    });
  }

  createFlowerGeometry() {
    const positions = [];
    const indices = [];
    const petalCount = 5;

    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const nextAngle = angle + Math.PI / petalCount;
      const innerRadius = 0.08;
      const outerRadius = 0.34;
      const baseIndex = positions.length / 3;

      positions.push(
        0, 0.04, 0,
        Math.cos(angle) * innerRadius, 0.07, Math.sin(angle) * innerRadius,
        Math.cos(nextAngle) * outerRadius, 0.01, Math.sin(nextAngle) * outerRadius,
        Math.cos(angle + Math.PI / petalCount * 2) * outerRadius, 0.01, Math.sin(angle + Math.PI / petalCount * 2) * outerRadius
      );
      indices.push(baseIndex, baseIndex + 1, baseIndex + 2, baseIndex, baseIndex + 2, baseIndex + 3);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  createMeadowGrassTufts() {
    // Dense clusters of meadow grass create a softer, fuller foreground.
    const grassCount = 900;
    const bladeGeom = new THREE.BufferGeometry();
    bladeGeom.setAttribute('position', new THREE.Float32BufferAttribute([
      -0.1, 0, 0, 0.1, 0, 0, 0.07, 0.55, 0.025,
      -0.07, 0.5, 0.01, 0.0, 0.96, 0.04
    ], 3));
    bladeGeom.setIndex([0, 1, 2, 0, 2, 3, 3, 2, 4, 3, 4, 0]);
    bladeGeom.computeVertexNormals();

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x477828,
      map: this.createGrassTexture(),
      roughness: 0.75,
      flatShading: true,
      side: THREE.DoubleSide
    });

    this.grassMesh = new THREE.InstancedMesh(bladeGeom, bladeMat, grassCount);
    this.grassData = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < grassCount; i++) {
      const clusterIndex = Math.floor(i / 6);
      const clusterX = (Math.sin(clusterIndex * 12.73) * 0.5 + 0.5) * 44 - 22;
      const clusterZ = 4 + (Math.cos(clusterIndex * 7.31) * 0.5 + 0.5) * 26;
      const x = clusterX + (Math.random() - 0.5) * 2.4;
      const z = clusterZ + (Math.random() - 0.5) * 2.4;

      const dist = Math.abs(x);
      const hills = Math.pow(dist / 15, 1.8) * 2.2;
      const wave = Math.sin(x * 0.08) * Math.cos(z * 0.06) * 3.6;
      const y = (hills + wave) * (dist < 8 ? 0.68 : 1.0) - 0.2;

      const s = 0.62 + Math.random() * 0.7;
      dummy.position.set(x, y, z);
      dummy.scale.set(s, s * 1.2, s);
      dummy.rotation.set((Math.random() - 0.5) * 0.3, Math.random() * Math.PI, (Math.random() - 0.5) * 0.3);
      dummy.updateMatrix();

      this.grassMesh.setMatrixAt(i, dummy.matrix);
      this.grassData.push({
        x: x,
        y: y,
        z: z,
        scale: s,
        phase: Math.random() * Math.PI * 2,
        speed: 2.0 + Math.random() * 1.2
      });
    }

    this.grassMesh.instanceMatrix.needsUpdate = true;
    this.grassDummy = new THREE.Object3D();
    this.scene.add(this.grassMesh);
  }

  createGrassTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#8baa55';
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 180; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      context.strokeStyle = i % 4 === 0 ? 'rgba(211, 232, 126, 0.45)' : 'rgba(36, 86, 35, 0.36)';
      context.lineWidth = 1 + Math.random() * 1.4;
      context.beginPath();
      context.moveTo(x, y + 10);
      context.lineTo(x + (Math.random() - 0.5) * 7, y - 10 - Math.random() * 14);
      context.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.4, 1.8);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createPineTrees() {
    const trunkGeom = new THREE.CylinderGeometry(0.2, 0.4, 1.8, 6);
    const foliageGeom1 = new THREE.ConeGeometry(1.8, 2.45, 12, 3);
    const foliageGeom2 = new THREE.ConeGeometry(1.48, 2.2, 12, 3);
    const foliageGeom3 = new THREE.ConeGeometry(1.12, 1.95, 12, 3);
    const foliageGeom4 = new THREE.ConeGeometry(0.72, 1.55, 12, 3);

    const barkTexture = this.createBarkTexture();
    const needleTexture = this.createNeedleTexture();
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x5a4030,
      map: barkTexture,
      roughness: 0.94
    });
    const needleMat = new THREE.MeshStandardMaterial({
      color: 0x24543a,
      map: needleTexture,
      roughness: 0.85,
      flatShading: false
    });
    const needleLightMat = new THREE.MeshStandardMaterial({
      color: 0x39704b,
      map: needleTexture,
      roughness: 0.88,
      flatShading: false
    });
    const needleShadowMat = new THREE.MeshStandardMaterial({
      color: 0x183c2d,
      map: needleTexture,
      roughness: 0.9,
      flatShading: false
    });
    const needleTipMat = new THREE.MeshStandardMaterial({
      color: 0x4a8553,
      map: needleTexture,
      roughness: 0.86,
      flatShading: false
    });
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0x6b422c,
      roughness: 0.92,
      flatShading: true
    });
    const coneGeom = new THREE.ConeGeometry(0.13, 0.34, 7, 2);
    const branchGeom = new THREE.CylinderGeometry(0.045, 0.1, 1.65, 6);
    const branchMat = new THREE.MeshStandardMaterial({
      color: 0x4b3426,
      map: barkTexture,
      roughness: 0.96
    });
    const leafGeom = this.createLeafGeometry();
    const sprayGeom = new THREE.ConeGeometry(0.16, 0.7, 6, 1);

    const treeMasterGroup = new THREE.Group();

    const treePositions = [
      // Left knoll near cabin
      [-22, -12], [-24, -16], [-19, -20], [-13, -22], [-26, -8], [-21, -6],
      // Right ridge
      [18, -10], [22, -14], [25, -18], [28, -22], [16, -18], [20, -26],
      // Upper valley
      [-10, -32], [8, -35], [-14, -40], [12, -42], [-6, -45], [4, -48],
      // Mid slopes
      [-18, 2], [-22, 6], [19, 4], [23, 8], [26, 12], [-24, 14],
      // River banks
      [-7, -8], [6, -6], [-5, 8], [5, 12]
    ];

    treePositions.forEach(([x, z]) => {
      const tree = new THREE.Group();

      const trunk = new THREE.Mesh(trunkGeom, trunkMat);
      trunk.position.y = 0.9;
      trunk.castShadow = true;
      tree.add(trunk);

      const layer1 = new THREE.Mesh(foliageGeom1, needleMat);
      layer1.position.y = 2.0;
      layer1.castShadow = true;
      tree.add(layer1);

      const layer2 = new THREE.Mesh(foliageGeom2, needleMat);
      layer2.position.y = 3.25;
      layer2.castShadow = true;
      tree.add(layer2);

      const layer3 = new THREE.Mesh(foliageGeom3, needleMat);
      layer3.position.y = 4.4;
      layer3.castShadow = true;
      tree.add(layer3);

      const layer4 = new THREE.Mesh(foliageGeom4, needleTipMat);
      layer4.position.y = 5.45;
      layer4.castShadow = true;
      tree.add(layer4);

      layer1.material = needleLightMat;
      layer3.material = needleShadowMat;
      layer1.scale.set(1, 0.86 + Math.random() * 0.18, 1);
      layer2.scale.set(0.92 + Math.random() * 0.12, 0.9 + Math.random() * 0.16, 0.92 + Math.random() * 0.12);
      layer3.scale.set(0.88 + Math.random() * 0.14, 0.86 + Math.random() * 0.16, 0.88 + Math.random() * 0.14);
      layer4.scale.set(0.9 + Math.random() * 0.16, 0.9 + Math.random() * 0.2, 0.9 + Math.random() * 0.16);

      const branchGroup = new THREE.Group();
      const branchData = [];
      const branchObjects = [];
      [
        { y: 1.55, length: 1.45, spread: 1.0 },
        { y: 2.35, length: 1.7, spread: 1.05 },
        { y: 3.15, length: 1.35, spread: 0.92 },
        { y: 3.95, length: 1.05, spread: 0.82 }
      ].forEach((branchLevel, levelIndex) => {
        const branchCount = levelIndex % 2 === 0 ? 5 : 4;
        for (let branchIndex = 0; branchIndex < branchCount; branchIndex++) {
          const angle = (branchIndex / branchCount) * Math.PI * 2 + Math.random() * 0.3;
          const branch = new THREE.Mesh(branchGeom, branchMat);
          branch.position.set(0, branchLevel.y, 0);
          branch.rotation.z = Math.PI / 2;
          branch.rotation.y = angle;
          branch.scale.setScalar(branchLevel.length / 1.65);
          branch.castShadow = true;
          branchGroup.add(branch);

          const twig = new THREE.Mesh(leafGeom, needleLightMat);
          twig.position.set(
            Math.cos(angle) * branchLevel.length * 0.78,
            branchLevel.y + 0.1,
            Math.sin(angle) * branchLevel.length * 0.78
          );
          twig.rotation.z = -0.2;
          twig.rotation.y = angle;
          twig.scale.set(0.7 + Math.random() * 0.25, 0.75 + Math.random() * 0.35, 0.7);
          twig.castShadow = true;
          branchGroup.add(twig);
          branchObjects.push({ branch, twig, phase: Math.random() * Math.PI * 2 });

          const spray = new THREE.Mesh(sprayGeom, needleTipMat);
          spray.position.set(
            Math.cos(angle) * branchLevel.length * 0.58,
            branchLevel.y + 0.16,
            Math.sin(angle) * branchLevel.length * 0.58
          );
          spray.rotation.z = Math.PI / 2;
          spray.rotation.y = angle;
          spray.scale.set(0.75, 0.7 + Math.random() * 0.3, 0.75);
          spray.castShadow = true;
          branchGroup.add(spray);
        }
        branchData.push({ level: levelIndex, phase: Math.random() * Math.PI * 2 });
      });
      tree.add(branchGroup);

      if (Math.random() > 0.25) {
        const coneCount = 1 + Math.floor(Math.random() * 3);
        for (let coneIndex = 0; coneIndex < coneCount; coneIndex++) {
          const pineCone = new THREE.Mesh(coneGeom, coneMat);
          pineCone.position.set(
            (Math.random() - 0.5) * 1.35,
            2.15 + Math.random() * 1.9,
            0.7 + Math.random() * 0.35
          );
          pineCone.rotation.x = Math.PI * 0.72;
          pineCone.rotation.z = (Math.random() - 0.5) * 0.35;
          pineCone.scale.setScalar(0.7 + Math.random() * 0.45);
          pineCone.castShadow = true;
          tree.add(pineCone);
        }
      }

      const dist = Math.abs(x);
      const hills = Math.pow(dist / 15, 1.8) * 2.2;
      const wave = Math.sin(x * 0.08) * Math.cos(z * 0.06) * 3.6;
      let y = hills + wave;
      if (Math.hypot(x - (-16.5), z - (-14)) < 7.5) {
        y = 5.2;
      }

      const s = 0.52 + Math.random() * 0.42;
      tree.position.set(x, y - 0.2, z);
      tree.scale.set(s, s * (0.9 + Math.random() * 0.3), s);
      tree.rotation.y = Math.random() * Math.PI * 2;
      tree.rotation.z = (Math.random() - 0.5) * 0.06;
      tree.rotation.x = (Math.random() - 0.5) * 0.025;

      treeMasterGroup.add(tree);
      this.pineTrees.push({
        group: tree,
        branches: branchGroup,
        branchData,
        branchObjects,
        baseRotZ: tree.rotation.z,
        baseRotX: tree.rotation.x,
        phase: Math.random() * Math.PI
      });
    });

    this.scene.add(treeMasterGroup);
    this.createDriftingNeedles();
  }

  createLeafGeometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 0.42, 0,
      -0.16, 0.06, 0,
      0, -0.42, 0.03,
      0.16, 0.06, 0
    ], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.computeVertexNormals();
    return geometry;
  }

  createDriftingNeedles() {
    const count = 90;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    this.needleDriftData = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 46;
      positions[i * 3 + 1] = 1.5 + Math.random() * 9;
      positions[i * 3 + 2] = -22 + Math.random() * 42;
      this.needleDriftData.push({
        speed: 0.01 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        fall: 0.004 + Math.random() * 0.006
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.driftingNeedles = new THREE.Points(geometry, new THREE.PointsMaterial({
      color: 0xb4cf83,
      size: 0.09,
      transparent: true,
      opacity: 0.6,
      depthWrite: false
    }));
    this.scene.add(this.driftingNeedles);
  }

  createBarkTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    context.fillStyle = '#5a4030';
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let x = 0; x < canvas.width; x += 7) {
      context.strokeStyle = x % 3 === 0 ? 'rgba(34, 22, 17, 0.58)' : 'rgba(151, 102, 66, 0.42)';
      context.lineWidth = 1 + (x % 4) * 0.45;
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x + Math.sin(x) * 3, canvas.height);
      context.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.2, 1.4);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createNeedleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 180; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      context.strokeStyle = i % 3 === 0 ? 'rgba(202, 232, 164, 0.58)' : 'rgba(8, 46, 30, 0.38)';
      context.lineWidth = 1.2 + Math.random() * 1.4;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + (Math.random() - 0.5) * 12, y - 5 - Math.random() * 12);
      context.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.5, 1.5);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createDriftingPollenParticles() {
    const particleCount = 300;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 48;
      positions[i * 3 + 1] = 0.5 + Math.random() * 14;
      positions[i * 3 + 2] = -15 + Math.random() * 45;

      speeds.push({
        vx: 0.015 + Math.random() * 0.02,
        vy: (Math.random() - 0.5) * 0.009,
        vz: 0.008 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        wobbleSpeed: 1.3 + Math.random() * 1.5
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 235, 175, 1.0)');
    grad.addColorStop(0.35, 'rgba(255, 210, 120, 0.7)');
    grad.addColorStop(0.8, 'rgba(255, 180, 80, 0.2)');
    grad.addColorStop(1, 'rgba(255, 180, 80, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.38,
      map: texture,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.pollen = new THREE.Points(geometry, material);
    this.pollenSpeeds = speeds;
    this.scene.add(this.pollen);
  }

  update(time) {
    // Traveling wind gust simulation across the meadow (wave traveling along X and Z)
    this.swayingMeshes.forEach((meshGroup) => {
      const blossoms = meshGroup.blossoms;
      const dummy = meshGroup.dummy;
      const data = meshGroup.data;

      for (let i = 0; i < meshGroup.count; i++) {
        const d = data[i];
        // Spatial traveling wave: wind front sweeps across meadow
        const breeze = Math.sin(time * 0.8 - d.baseX * 0.08 - d.baseZ * 0.04) * 0.12;
        const travelWave = Math.sin(time * 1.7 - (d.baseX * 0.2 + d.baseZ * 0.15)) * 0.12;
        const individualSway = Math.sin(time * d.speed + d.phase) * d.amplitude * 0.75;
        const totalSway = breeze + travelWave + individualSway;

        dummy.position.set(
          d.baseX + totalSway * 1.4,
          d.baseY,
          d.baseZ + totalSway * 0.85
        );
        dummy.scale.set(d.scale * 1.15, d.scale * 0.75, d.scale * 1.15);
        dummy.rotation.set(totalSway * 0.85, d.phase, -totalSway * 0.65);
        dummy.updateMatrix();

        blossoms.setMatrixAt(i, dummy.matrix);
      }
      blossoms.instanceMatrix.needsUpdate = true;
    });

    // Animate grass tufts swaying
    if (this.grassMesh && this.grassData) {
      for (let i = 0; i < this.grassData.length; i++) {
        const g = this.grassData[i];
        const gust = Math.sin(time * 0.8 - g.x * 0.08 - g.z * 0.04) * 0.16
          + Math.sin(time * 2.1 - (g.x * 0.2 + g.z * 0.15)) * 0.12;
        this.grassDummy.position.set(g.x, g.y, g.z);
        this.grassDummy.scale.set(g.scale, g.scale * 1.2, g.scale);
        this.grassDummy.rotation.set(gust * 0.9, g.phase, -gust * 0.7);
        this.grassDummy.updateMatrix();
        this.grassMesh.setMatrixAt(i, this.grassDummy.matrix);
      }
      this.grassMesh.instanceMatrix.needsUpdate = true;
    }

    // Animate pine trees swaying
    this.pineTrees.forEach((tree) => {
      const breeze = Math.sin(time * 0.8 + tree.phase) * 0.035;
      tree.group.rotation.z = tree.baseRotZ + breeze + Math.sin(time * 1.7 + tree.phase) * 0.012;
      tree.group.rotation.x = tree.baseRotX + Math.cos(time * 0.68 + tree.phase) * 0.018;
      tree.branches.rotation.z = breeze * 1.7;
      tree.branches.rotation.x = Math.sin(time * 0.92 + tree.phase) * 0.025;
      tree.branchObjects.forEach((branch, index) => {
        const sway = Math.sin(time * (0.9 + index * 0.015) + branch.phase) * 0.08;
        branch.branch.rotation.x = sway;
        branch.twig.rotation.x = -0.25 + sway * 1.4;
      });
    });

    if (this.driftingNeedles) {
      const pos = this.driftingNeedles.geometry.attributes.position;
      for (let i = 0; i < this.needleDriftData.length; i++) {
        const drift = this.needleDriftData[i];
        let x = pos.getX(i) + drift.speed + Math.sin(time * 0.8 + drift.phase) * 0.002;
        let y = pos.getY(i) - drift.fall + Math.sin(time * 1.2 + drift.phase) * 0.006;
        let z = pos.getZ(i) + Math.cos(time * 0.7 + drift.phase) * 0.004;
        if (x > 25 || y < 0.8) {
          x = -25 + Math.random() * 4;
          y = 5 + Math.random() * 7;
          z = -20 + Math.random() * 38;
        }
        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true;
    }

    // Animate drifting pollen particles
    if (this.pollen) {
      const pos = this.pollen.geometry.attributes.position;
      for (let i = 0; i < this.pollenSpeeds.length; i++) {
        const s = this.pollenSpeeds[i];
        let x = pos.getX(i) + s.vx;
        let y = pos.getY(i) + Math.sin(time * s.wobbleSpeed + s.phase) * 0.01 + s.vy;
        let z = pos.getZ(i) + s.vz;

        if (x > 26) x = -26;
        if (y < 0.5) y = 12;
        if (y > 15) y = 1.0;
        if (z > 32) z = -15;

        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true;
    }
  }
}
