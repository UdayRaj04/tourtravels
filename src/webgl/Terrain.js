import * as THREE from 'three';

export class Terrain {
  constructor(scene) {
    this.scene = scene;
    this.smokeParticles = null;
    this.cabinLights = [];
    this.lodgeLights = [];
    this.init();
  }

  init() {
    this.createValleyTerrain();
    this.createMountainPeaks();
    this.createMountainRocks();
    this.createMeadowRocks();
    this.createAlpineCabin();
    this.createRightMountainLodge();
    this.createStoneTrail();
    this.createCabinSmoke();
    this.createPrayerFlags();
  }

  createValleyTerrain() {
    const width = 130;
    const depth = 150;
    const segments = 180;

    const geometry = new THREE.PlaneGeometry(width, depth, segments, segments);
    geometry.rotateX(-Math.PI / 2);

    const pos = geometry.attributes.position;
    const colors = [];
    const color = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Height generation: central valley, rising lateral ridges
      const distFromCenter = Math.abs(x);
      const sideHills = Math.pow(distFromCenter / 15, 1.8) * 2.2;

      // Natural mountain undulating curves
      const wave1 = Math.sin(x * 0.08) * Math.cos(z * 0.06) * 3.6;
      const wave2 = Math.sin(x * 0.16 + 1.2) * Math.cos(z * 0.12) * 1.6;
      const wave3 = Math.sin(x * 0.32) * Math.cos(z * 0.24) * 0.7;

      let y = sideHills + wave1 + wave2 + wave3;

      // Cabin plateau on the left knoll (x ~ -16.5, z ~ -14)
      const distToCabin = Math.hypot(x - (-16.5), z - (-14));
      if (distToCabin < 7.5) {
        const blend = Math.cos((distToCabin / 7.5) * (Math.PI / 2));
        y = y * (1 - blend) + 5.2 * blend;
      }

      // Ram Mandir Sacred Temple Plateau (x ~ -22, z ~ -15)
      const distToRamTemple = Math.hypot(x - (-22), z - (-15));
      if (distToRamTemple < 10.0) {
        const blend = Math.cos((distToRamTemple / 10.0) * (Math.PI / 2));
        y = y * (1 - blend) + 2.5 * blend;
      }

      // Glacial river bed carve along central winding path
      const riverX = Math.sin(z * 0.08) * 3.5 + Math.cos(z * 0.04) * 2.0 - 0.5;
      const distToRiver = Math.abs(x - riverX);
      if (distToRiver < 3.2) {
        const riverDip = (1 - distToRiver / 3.2) * 1.4;
        y -= riverDip;
      }

      // Moderate central valley slope
      if (Math.abs(x) < 8) {
        y *= 0.68;
      }

      pos.setY(i, y);

      // Warm Himalayan rock, wet earth, river stones, and monsoon meadow greens.
      if (distToRamTemple < 5.2) {
        // Sandstone plaza paving under Ram Mandir
        color.setRGB(0.58, 0.46, 0.36);
      } else if (distToRamTemple < 9.5) {
        // Sacred temple courtyard garden border
        color.setRGB(0.28, 0.42, 0.22);
      } else if (y > 18) {
        color.setRGB(0.42 + Math.random() * 0.05, 0.30 + Math.random() * 0.04, 0.24);
      } else if (y > 11) {
        color.setRGB(0.31, 0.39, 0.22);
      } else if (distToRiver < 2.5) {
        color.setRGB(0.42, 0.45, 0.36);
      } else if (Math.abs(x) < 4.5 && z > -22 && z < 22) {
        color.setRGB(0.52, 0.39, 0.24);
      } else {
        const noise = (Math.sin(x * 0.5) + Math.cos(z * 0.5)) * 0.06;
        color.setRGB(0.18 + noise, 0.42 + noise, 0.16);
      }

      colors.push(color.r, color.g, color.b);
    }

    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.05,
      flatShading: false
    });

    this.terrainMesh = new THREE.Mesh(geometry, material);
    this.terrainMesh.receiveShadow = true;
    this.scene.add(this.terrainMesh);
  }

  createMountainPeaks() {
    // 1. Layered alpine peaks create the distant silhouette and depth.
    const leftPeakGeom = new THREE.ConeGeometry(20, 48, 24, 14);
    const posL = leftPeakGeom.attributes.position;
    const colorsL = [];
    const color = new THREE.Color();

    for (let i = 0; i < posL.count; i++) {
      const y = posL.getY(i);
      const x = posL.getX(i);
      const z = posL.getZ(i);

      if (y > -22) {
        const noise = Math.sin(y * 0.4) * 2.8 + Math.cos(x * 0.5) * 1.6;
        posL.setX(i, x + noise * (1 - (y + 26) / 52));
        posL.setZ(i, z + Math.sin(y * 0.3) * 2.2);
      }

      // Bake the snow line into the mountain mesh instead of floating caps.
      if (y > 11) {
        const snowBlend = Math.min((y - 11) / 12, 1);
        color.setRGB(0.52 + snowBlend * 0.38, 0.48 + snowBlend * 0.4, 0.41 + snowBlend * 0.42);
      } else if (y > 4) {
        const blend = (y - 4) / 7;
        color.setRGB(0.29 + blend * 0.16, 0.27 + blend * 0.15, 0.24 + blend * 0.14);
      } else {
        color.setRGB(0.28, 0.25, 0.22);
      }
      colorsL.push(color.r, color.g, color.b);
    }

    leftPeakGeom.setAttribute('color', new THREE.Float32BufferAttribute(colorsL, 3));
    leftPeakGeom.computeVertexNormals();

    const peakMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.08,
      flatShading: false
    });

    this.leftMountain = new THREE.Mesh(leftPeakGeom, peakMat);
    this.leftMountain.position.set(-39, 17, -82);
    this.leftMountain.rotation.y = 0.4;
    this.leftMountain.castShadow = true;
    this.leftMountain.receiveShadow = true;
    this.scene.add(this.leftMountain);

    // 2. Right Mountain Range with Snow Crest
    const rightPeakGeom = new THREE.ConeGeometry(23, 46, 24, 14);
    const posR = rightPeakGeom.attributes.position;
    const colorsR = [];

    for (let i = 0; i < posR.count; i++) {
      const y = posR.getY(i);
      if (y > 9) {
        const snowBlend = Math.min((y - 9) / 14, 1);
        color.setRGB(0.48 + snowBlend * 0.42, 0.45 + snowBlend * 0.42, 0.4 + snowBlend * 0.45);
      } else {
        color.setRGB(0.29, 0.25, 0.22);
      }
      colorsR.push(color.r, color.g, color.b);
    }

    rightPeakGeom.setAttribute('color', new THREE.Float32BufferAttribute(colorsR, 3));
    rightPeakGeom.computeVertexNormals();

    this.rightMountain = new THREE.Mesh(rightPeakGeom, peakMat);
    this.rightMountain.position.set(40, 17, -88);
    this.rightMountain.rotation.y = -0.5;
    this.rightMountain.scale.set(1.2, 1, 0.85);
    this.rightMountain.castShadow = true;
    this.rightMountain.receiveShadow = true;
    this.scene.add(this.rightMountain);

    // 3. Distant Jagged Peak in Center
    const distantGeom = new THREE.ConeGeometry(17, 34, 20, 12);
    const distantMat = new THREE.MeshStandardMaterial({
      color: 0x6c7775,
      roughness: 0.95,
      flatShading: false
    });
    this.distantPeak = new THREE.Mesh(distantGeom, distantMat);
    this.distantPeak.position.set(3, 13, -112);
    this.distantPeak.scale.set(1.6, 0.9, 1);
    this.scene.add(this.distantPeak);

    this.createDistantRidges();
  }

  createSnowCaps() {
    const snowMaterial = new THREE.MeshStandardMaterial({
      color: 0xeaf3ed,
      roughness: 0.92,
      metalness: 0,
      flatShading: true
    });

    const capConfigs = [
      { position: [-42, 50, -82], radius: 14, height: 15, scale: [1, 1, 0.72], rotation: 0.35 },
      { position: [43, 45, -88], radius: 16, height: 14, scale: [1.05, 1, 0.7], rotation: -0.5 },
      { position: [3, 33, -112], radius: 12, height: 10, scale: [1.55, 0.85, 0.8], rotation: 0 }
    ];

    capConfigs.forEach((config) => {
      const geometry = new THREE.ConeGeometry(config.radius, config.height, 7, 3);
      const cap = new THREE.Mesh(geometry, snowMaterial);
      cap.position.set(...config.position);
      cap.scale.set(...config.scale);
      cap.rotation.y = config.rotation;
      cap.castShadow = true;
      cap.receiveShadow = true;
      this.scene.add(cap);
    });
  }

  createDistantRidges() {
    const ridgeMaterial = new THREE.MeshStandardMaterial({
      color: 0x879b91,
      roughness: 1,
      flatShading: true,
      transparent: true,
      opacity: 0.72
    });

    [
      { x: -12, y: 18, z: -124, scale: [1.4, 0.8, 0.8], rotation: 0.2 },
      { x: 18, y: 22, z: -136, scale: [1.8, 0.95, 0.85], rotation: -0.35 },
      { x: 55, y: 16, z: -128, scale: [1.5, 0.75, 0.8], rotation: 0.45 }
    ].forEach((config) => {
      const ridge = new THREE.Mesh(new THREE.ConeGeometry(24, 34, 8, 5), ridgeMaterial);
      ridge.position.set(config.x, config.y, config.z);
      ridge.scale.set(...config.scale);
      ridge.rotation.y = config.rotation;
      ridge.receiveShadow = true;
      this.scene.add(ridge);
    });
  }

  createMountainRocks() {
    const rockMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x5d625c, roughness: 1, flatShading: true }),
      new THREE.MeshStandardMaterial({ color: 0x77766d, roughness: 1, flatShading: true }),
      new THREE.MeshStandardMaterial({ color: 0x484e4b, roughness: 1, flatShading: true })
    ];
    const clusters = [
      { x: -31, y: 10, z: -40, scale: 1.2 },
      { x: -26, y: 5.8, z: -34, scale: 0.8 },
      { x: 29, y: 9, z: -39, scale: 1.25 },
      { x: 34, y: 5.4, z: -31, scale: 0.85 },
      { x: -47, y: 13, z: -88, scale: 2.0 },
      { x: 48, y: 14, z: -93, scale: 2.1 },
      { x: -54, y: 17, z: -101, scale: 2.55 },
      { x: 55, y: 18, z: -106, scale: 2.65 }
    ];

    clusters.forEach((cluster, clusterIndex) => {
      const group = new THREE.Group();
      const rockCount = 4 + clusterIndex % 2;
      for (let i = 0; i < rockCount; i++) {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 1), rockMaterials[i % rockMaterials.length]);
        rock.position.set(
          (Math.random() - 0.5) * 3.8 * cluster.scale,
          Math.random() * 1.2,
          (Math.random() - 0.5) * 2.2 * cluster.scale
        );
        rock.scale.set(
          (0.7 + Math.random() * 0.8) * cluster.scale,
          (0.45 + Math.random() * 0.55) * cluster.scale,
          (0.65 + Math.random() * 0.7) * cluster.scale
        );
        rock.rotation.set(Math.random() * 0.4, Math.random() * Math.PI, Math.random() * 0.3);
        rock.castShadow = true;
        rock.receiveShadow = true;
        group.add(rock);
      }
      group.position.set(cluster.x, cluster.y, cluster.z);
      this.scene.add(group);
    });
  }

  createMeadowRocks() {
    const rockMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x77766a, roughness: 1, flatShading: true }),
      new THREE.MeshStandardMaterial({ color: 0x989486, roughness: 1, flatShading: true }),
      new THREE.MeshStandardMaterial({ color: 0x5e665f, roughness: 1, flatShading: true })
    ];
    const meadowRocks = [
      [-18, 0.15, 8, 0.9], [-12, 0.05, 14, 0.65], [-7, 0.1, 21, 0.8],
      [8, 0.08, 18, 0.72], [15, 0.12, 11, 0.95], [21, 0.08, 22, 0.7],
      [-25, 0.2, 26, 0.78], [27, 0.12, 29, 0.9], [4, 0.08, 30, 0.62]
    ];

    meadowRocks.forEach(([x, y, z, size], index) => {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(size, 1),
        rockMaterials[index % rockMaterials.length]
      );
      rock.position.set(x, y, z);
      rock.scale.set(1.25, 0.55, 0.9);
      rock.rotation.set(0.12, index * 0.8, -0.08);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.scene.add(rock);
    });
  }

  createRockLedges() {
    const rockMaterial = new THREE.MeshStandardMaterial({
      color: 0x5f625d,
      roughness: 0.98,
      flatShading: true
    });
    const shadowMaterial = new THREE.MeshStandardMaterial({
      color: 0x3f4644,
      roughness: 1,
      flatShading: true
    });

    [
      { x: -55, y: 34, z: -78, scale: [1.3, 0.42, 0.65], rotation: -0.28 },
      { x: -34, y: 25, z: -88, scale: [1.05, 0.32, 0.55], rotation: 0.38 },
      { x: 54, y: 34, z: -84, scale: [1.35, 0.38, 0.7], rotation: 0.3 },
      { x: 28, y: 25, z: -98, scale: [1.2, 0.3, 0.62], rotation: -0.4 }
    ].forEach((ledge, index) => {
      const geometry = new THREE.DodecahedronGeometry(7, 1);
      const mesh = new THREE.Mesh(geometry, index % 2 ? shadowMaterial : rockMaterial);
      mesh.position.set(ledge.x, ledge.y, ledge.z);
      mesh.scale.set(...ledge.scale);
      mesh.rotation.set(0.2, ledge.rotation, -0.12);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    });
  }

  createStoneTrail() {
    const trailGroup = new THREE.Group();
    const stoneMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x9a8871, roughness: 1, flatShading: true }),
      new THREE.MeshStandardMaterial({ color: 0xb5a58b, roughness: 1, flatShading: true }),
      new THREE.MeshStandardMaterial({ color: 0x756c60, roughness: 1, flatShading: true })
    ];

    for (let i = 0; i < 34; i++) {
      const z = 18 - i * 1.45;
      const riverX = Math.sin(z * 0.08) * 3.5 + Math.cos(z * 0.04) * 2.0 - 0.5;
      const x = riverX + Math.sin(i * 1.9) * 1.25;
      const stone = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.72 + Math.random() * 0.25, 0),
        stoneMaterials[i % stoneMaterials.length]
      );
      stone.position.set(x, -0.05 + Math.sin(i * 0.7) * 0.04, z);
      stone.scale.set(1.4, 0.28 + Math.random() * 0.12, 0.8);
      stone.rotation.y = Math.random() * Math.PI;
      stone.rotation.z = (Math.random() - 0.5) * 0.12;
      stone.castShadow = true;
      stone.receiveShadow = true;
      trailGroup.add(stone);
    }

    this.scene.add(trailGroup);
  }

  createAlpineCabin() {
    this.cabinGroup = new THREE.Group();

    // Timber Chalet Body
    const bodyGeom = new THREE.BoxGeometry(4.2, 2.8, 5.0);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x784531, roughness: 0.85 });
    const body = new THREE.Mesh(bodyGeom, woodMat);
    body.position.y = 1.4;
    body.castShadow = true;
    body.receiveShadow = true;
    this.cabinGroup.add(body);

    // Stone foundation
    const foundationGeom = new THREE.BoxGeometry(4.5, 0.7, 5.3);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x635f58, roughness: 0.9 });
    const foundation = new THREE.Mesh(foundationGeom, stoneMat);
    foundation.position.y = 0.2;
    foundation.castShadow = true;
    this.cabinGroup.add(foundation);

    // Pitched Gable Roof
    const roofGeom = new THREE.ConeGeometry(4.6, 2.2, 4);
    roofGeom.rotateY(Math.PI / 4);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x9c3d2d, roughness: 0.8 });
    const roof = new THREE.Mesh(roofGeom, roofMat);
    roof.position.y = 3.6;
    roof.scale.set(1.0, 1.0, 1.4);
    roof.castShadow = true;
    this.cabinGroup.add(roof);

    // Chimney
    const chimneyGeom = new THREE.BoxGeometry(0.7, 1.8, 0.7);
    const chimney = new THREE.Mesh(chimneyGeom, stoneMat);
    chimney.position.set(1.2, 4.0, -0.8);
    chimney.castShadow = true;
    this.cabinGroup.add(chimney);

    // Illuminated Windows
    const windowGeom = new THREE.PlaneGeometry(0.9, 0.9);
    const windowMat = new THREE.MeshStandardMaterial({
      color: 0xffe29a,
      emissive: 0xffab3d,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });

    const frontWindow = new THREE.Mesh(windowGeom, windowMat);
    frontWindow.position.set(0.9, 1.6, 2.52);
    this.cabinGroup.add(frontWindow);

    const sideWindow = new THREE.Mesh(windowGeom, windowMat);
    sideWindow.position.set(2.12, 1.6, 0);
    sideWindow.rotation.y = Math.PI / 2;
    this.cabinGroup.add(sideWindow);

    // Door
    const doorGeom = new THREE.PlaneGeometry(0.9, 1.7);
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x3d2b1f, roughness: 0.9 });
    const door = new THREE.Mesh(doorGeom, doorMat);
    door.position.set(-0.8, 1.05, 2.52);
    this.cabinGroup.add(door);

    // Cabin Glow Light
    const cabinLight = new THREE.PointLight(0xffa834, 1.8, 14);
    cabinLight.position.set(0.9, 1.6, 3.2);
    this.cabinGroup.add(cabinLight);
    this.cabinLights.push(cabinLight);

    // Position on left meadow slope
    this.cabinGroup.position.set(-17.5, 5.2, -24);
    this.cabinGroup.rotation.y = 0.35;
    this.scene.add(this.cabinGroup);
  }

  createRightMountainLodge() {
    const lodge = new THREE.Group();
    const woodTexture = this.createLodgeWoodTexture();
    const woodMaterial = new THREE.MeshStandardMaterial({
      color: 0x8c5135,
      map: woodTexture,
      roughness: 0.88
    });
    const darkWoodMaterial = new THREE.MeshStandardMaterial({
      color: 0x4c3024,
      map: woodTexture,
      roughness: 0.92
    });
    const stoneMaterial = new THREE.MeshStandardMaterial({ color: 0x686960, roughness: 1, flatShading: true });
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x4c5960, roughness: 0.94, flatShading: true });
    const snowTrimMaterial = new THREE.MeshStandardMaterial({ color: 0xe6eee8, roughness: 0.96, flatShading: true });

    const foundation = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.25, 6.4), stoneMaterial);
    foundation.position.y = 0.62;
    foundation.castShadow = true;
    foundation.receiveShadow = true;
    lodge.add(foundation);

    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(7.8, 3.1, 6.0), woodMaterial);
    lowerBody.position.y = 2.65;
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    lodge.add(lowerBody);

    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(6.9, 2.35, 5.5), woodMaterial);
    upperBody.position.set(0, 5.3, 0.05);
    upperBody.castShadow = true;
    lodge.add(upperBody);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.5, 3.0, 4), roofMaterial);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.15, 1, 0.82);
    roof.position.y = 8.0;
    roof.castShadow = true;
    lodge.add(roof);

    const snowTrim = new THREE.Mesh(new THREE.BoxGeometry(7.85, 0.18, 0.3), snowTrimMaterial);
    snowTrim.position.set(0, 6.45, 2.75);
    lodge.add(snowTrim);

    const balconyDeck = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.22, 1.55), darkWoodMaterial);
    balconyDeck.position.set(0, 4.25, 3.25);
    balconyDeck.castShadow = true;
    lodge.add(balconyDeck);

    const balconyRail = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.16, 0.14), snowTrimMaterial);
    balconyRail.position.set(0, 5.05, 3.88);
    lodge.add(balconyRail);
    [-2.7, -1.35, 0, 1.35, 2.7].forEach((x) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.92, 6), darkWoodMaterial);
      post.position.set(x, 4.68, 3.86);
      lodge.add(post);
    });

    const windowGlow = new THREE.MeshStandardMaterial({
      color: 0xffe6a3,
      emissive: 0xffa43d,
      emissiveIntensity: 1.35,
      roughness: 0.22
    });
    [[-2.2, 2.7], [0, 2.7], [2.2, 2.7], [-1.7, 5.35], [1.7, 5.35]].forEach(([x, y]) => {
      const window = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.0), windowGlow);
      window.position.set(x, y, 3.02);
      lodge.add(window);
      const frameV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.08, 0.04), darkWoodMaterial);
      frameV.position.set(x, y, 3.07);
      lodge.add(frameV);
      const frameH = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.04), darkWoodMaterial);
      frameH.position.set(x, y, 3.07);
      lodge.add(frameH);
      const light = new THREE.PointLight(0xffa43d, 0.7, 8);
      light.position.set(x, y, 2.6);
      lodge.add(light);
      this.lodgeLights.push(light);
    });

    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.2, 0.65), stoneMaterial);
    chimney.position.set(1.7, 8.4, -0.7);
    chimney.castShadow = true;
    lodge.add(chimney);

    lodge.position.set(18.5, 3.5, -22);
    lodge.rotation.y = -0.16;
    lodge.scale.setScalar(0.78);
    this.rightLodge = lodge;
    this.scene.add(lodge);
    this.createLodgeSmoke();
  }

  createLodgeWoodTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#8c5135';
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y += 9) {
      context.strokeStyle = y % 18 === 0 ? 'rgba(54, 27, 20, 0.32)' : 'rgba(230, 151, 92, 0.2)';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(0, y + Math.sin(y) * 2);
      context.lineTo(canvas.width, y + Math.cos(y) * 2);
      context.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createLodgeSmoke() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(24 * 3);
    this.lodgeSmokeData = [];
    for (let i = 0; i < 24; i++) {
      const progress = i / 24;
      positions[i * 3] = 18.5 + 1.3 + progress * 1.4;
      positions[i * 3 + 1] = 3.5 + 9.15 + progress * 4.5;
      positions[i * 3 + 2] = -22 - 0.55 + progress * 0.7;
      this.lodgeSmokeData.push({ progress, speed: 0.004 + Math.random() * 0.003, phase: Math.random() * Math.PI * 2 });
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.lodgeSmoke = new THREE.Points(geometry, new THREE.PointsMaterial({
      color: 0xe5e4d8,
      size: 1.25,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    }));
    this.scene.add(this.lodgeSmoke);
  }

  createPrayerFlags() {
    const lineStart = new THREE.Vector3(-10, 8.5, -6);
    const lineEnd = new THREE.Vector3(-23, 13.5, -19);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x6b4730, roughness: 0.9 });
    const ropeMat = new THREE.LineBasicMaterial({ color: 0x8a6547, transparent: true, opacity: 0.8 });
    const ropeGeom = new THREE.BufferGeometry().setFromPoints([lineStart, lineEnd]);
    this.scene.add(new THREE.Line(ropeGeom, ropeMat));

    [lineStart, lineEnd].forEach((point) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 5.5, 6), poleMat);
      pole.position.copy(point);
      pole.position.y -= 2.75;
      pole.castShadow = true;
      this.scene.add(pole);
    });

    const colors = [0xd84b3e, 0xf0b34b, 0x3f8f65, 0x3f75a8, 0xe8e1c5];
    colors.forEach((color, index) => {
      const t = (index + 1) / (colors.length + 1);
      const point = lineStart.clone().lerp(lineEnd, t);
      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.58),
        new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.8 })
      );
      flag.position.copy(point);
      flag.rotation.y = Math.atan2(lineEnd.z - lineStart.z, lineEnd.x - lineStart.x);
      flag.rotation.z = -0.12;
      flag.castShadow = true;
      this.scene.add(flag);
    });
  }

  createCabinSmoke() {
    const count = 40;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    const chimneyX = -17.5 + 1.2;
    const chimneyY = 5.2 + 4.9;
    const chimneyZ = -24 - 0.8;

    this.smokeData = [];

    for (let i = 0; i < count; i++) {
      const progress = i / count;
      const x = chimneyX + Math.sin(progress * 4) * 0.4;
      const y = chimneyY + progress * 5.5;
      const z = chimneyZ + progress * 1.6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      this.smokeData.push({
        baseY: chimneyY,
        offset: progress,
        speed: 0.0035 + Math.random() * 0.002
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(235, 235, 235, 0.8)');
    grad.addColorStop(0.5, 'rgba(220, 220, 220, 0.3)');
    grad.addColorStop(1, 'rgba(200, 200, 200, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 1.8,
      map: texture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });

    this.smokeParticles = new THREE.Points(geometry, material);
    this.scene.add(this.smokeParticles);
  }

  update(time) {
    if (this.lodgeLights) {
      this.lodgeLights.forEach((light, index) => {
        light.intensity = 0.62 + Math.sin(time * 1.1 + index) * 0.08;
      });
    }

    if (this.lodgeSmoke) {
      const pos = this.lodgeSmoke.geometry.attributes.position;
      this.lodgeSmokeData.forEach((smoke, index) => {
        smoke.progress += smoke.speed;
        if (smoke.progress > 1) smoke.progress = 0;
        const p = smoke.progress;
        pos.setXYZ(
          index,
          19.8 + p * 1.9 + Math.sin(time * 0.9 + smoke.phase) * 0.22,
          12.65 + p * 4.5,
          -22.55 + p * 0.9 + Math.cos(time * 0.8 + smoke.phase) * 0.2
        );
      });
      pos.needsUpdate = true;
    }

    if (this.prayerFlags) {
      this.prayerFlags.forEach((flag) => {
        flag.rotation.z = Math.sin(time * 2.2 + flag.userData.phase) * 0.08;
      });
    }

    if (this.smokeParticles) {
      const pos = this.smokeParticles.geometry.attributes.position;
      const chimneyX = -17.5 + 1.2;
      const chimneyY = 5.2 + 4.9;
      const chimneyZ = -24 - 0.8;

      for (let i = 0; i < this.smokeData.length; i++) {
        const d = this.smokeData[i];
        d.offset += d.speed;
        if (d.offset > 1.0) d.offset = 0.0;

        const p = d.offset;
        const currentY = chimneyY + p * 6.5;
        const currentX = chimneyX + p * 2.2 + Math.sin(time * 1.5 + i) * 0.35;
        const currentZ = chimneyZ + p * 1.4 + Math.cos(time * 1.2 + i) * 0.25;

        pos.setXYZ(i, currentX, currentY, currentZ);
      }
      pos.needsUpdate = true;
    }
  }
}
