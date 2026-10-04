import * as THREE from 'three';

export class Birds {
  constructor(scene) {
    this.scene = scene;
    this.birds = [];
    this.init();
  }

  init() {
    const birdCount = 8;
    const featherTexture = this.createFeatherTexture();
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x2b231d,
      map: featherTexture,
      roughness: 0.8
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x3d322a,
      map: featherTexture,
      roughness: 0.7,
      side: THREE.DoubleSide
    });
    const wingTipMat = new THREE.MeshStandardMaterial({
      color: 0x211b18,
      map: featherTexture,
      roughness: 0.82,
      side: THREE.DoubleSide
    });
    const wingGeom = this.createWingGeometry();
    const featherGeom = this.createFeatherGeometry();

    for (let i = 0; i < birdCount; i++) {
      const birdGroup = new THREE.Group();

      // Body
      const bodyGeom = new THREE.ConeGeometry(0.22, 1.2, 5);
      bodyGeom.rotateX(Math.PI / 2);
      const body = new THREE.Mesh(bodyGeom, bodyMat);
      birdGroup.add(body);

      // Wings (Left & Right with pivot joints for flapping)
      const leftWing = new THREE.Mesh(wingGeom, wingMat);
      leftWing.position.set(0.12, 0.05, 0.1);
      birdGroup.add(leftWing);

      const rightWing = new THREE.Mesh(wingGeom, wingMat);
      rightWing.position.set(-0.12, 0.05, 0.1);
      rightWing.rotation.y = Math.PI; // Mirror wing
      birdGroup.add(rightWing);

      const leftFeathers = [];
      const rightFeathers = [];
      for (let featherIndex = 0; featherIndex < 4; featherIndex++) {
        const offset = featherIndex * 0.22;
        const leftFeather = new THREE.Mesh(featherGeom, wingTipMat);
        leftFeather.position.set(0.72 + offset, -0.03 - featherIndex * 0.025, 0.1);
        leftFeather.rotation.z = -0.16 - featherIndex * 0.07;
        leftFeather.scale.set(0.72 - featherIndex * 0.06, 0.72, 0.72);
        leftWing.add(leftFeather);
        leftFeathers.push(leftFeather);

        const rightFeather = new THREE.Mesh(featherGeom, wingTipMat);
        rightFeather.position.set(-0.72 - offset, -0.03 - featherIndex * 0.025, 0.1);
        rightFeather.rotation.z = Math.PI + 0.16 + featherIndex * 0.07;
        rightFeather.scale.set(0.72 - featherIndex * 0.06, 0.72, 0.72);
        rightWing.add(rightFeather);
        rightFeathers.push(rightFeather);
      }

      // Tail
      const tailGeom = new THREE.ConeGeometry(0.3, 0.6, 3);
      tailGeom.rotateX(Math.PI / 2);
      const tail = new THREE.Mesh(tailGeom, bodyMat);
      tail.position.set(0, 0, 0.7);
      tail.scale.set(1, 0.15, 1);
      birdGroup.add(tail);

      // Flight trajectory parameters
      const flightData = {
        group: birdGroup,
        leftWing: leftWing,
        rightWing: rightWing,
        leftFeathers,
        rightFeathers,
        centerX: (Math.random() - 0.5) * 20 - 10,
        centerY: 18 + Math.random() * 14,
        centerZ: -25 + (Math.random() - 0.5) * 25,
        radiusX: 14 + Math.random() * 12,
        radiusZ: 10 + Math.random() * 8,
        speed: 0.35 + Math.random() * 0.25,
        flapSpeed: 4.5 + Math.random() * 2.0,
        flapAmp: 0.38 + Math.random() * 0.18,
        angle: (i / birdCount) * Math.PI * 2,
        wobblePhase: Math.random() * 10
      };

      const s = 0.9 + Math.random() * 0.4;
      birdGroup.scale.set(s, s, s);
      birdGroup.castShadow = true;

      this.scene.add(birdGroup);
      this.birds.push(flightData);
    }
  }

  createWingGeometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 0, 0,
      0.48, 0.26, 0,
      1.5, 0.05, 0,
      1.18, -0.28, 0,
      0.42, -0.2, 0
    ], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4]);
    geometry.computeVertexNormals();
    return geometry;
  }

  createFeatherGeometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 0.18, 0.02,
      0.42, 0.02, 0,
      0, -0.28, 0.02,
      -0.12, 0.02, 0
    ], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.computeVertexNormals();
    return geometry;
  }

  createFeatherTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      context.strokeStyle = i % 2 ? 'rgba(20, 16, 14, 0.18)' : 'rgba(210, 190, 161, 0.2)';
      context.lineWidth = 1 + Math.random();
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 12 + Math.random() * 12, y - 4 - Math.random() * 8);
      context.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.4, 1.4);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  update(time) {
    this.birds.forEach((b) => {
      // Circular / elliptical soaring trajectory
      b.angle += b.speed * 0.012;

      const x = b.centerX + Math.cos(b.angle) * b.radiusX;
      const z = b.centerZ + Math.sin(b.angle) * b.radiusZ;
      const y = b.centerY + Math.sin(time * 1.2 + b.wobblePhase) * 1.8;

      // Look in direction of motion (tangent vector)
      const dx = -Math.sin(b.angle) * b.radiusX;
      const dz = Math.cos(b.angle) * b.radiusZ;
      const targetLook = new THREE.Vector3(x + dx, y, z + dz);

      b.group.position.set(x, y, z);
      b.group.lookAt(targetLook);

      // Banking into the turn
      b.group.rotation.z = -Math.sin(b.angle) * 0.35;

      // Wing flapping animation
      const flap = Math.sin(time * b.flapSpeed + b.wobblePhase) * b.flapAmp;
      b.leftWing.rotation.z = flap;
      b.rightWing.rotation.z = -flap;
      b.leftFeathers.forEach((feather, index) => {
        feather.rotation.x = flap * (0.22 + index * 0.035);
        feather.rotation.y = Math.sin(time * 1.6 + index) * 0.035;
      });
      b.rightFeathers.forEach((feather, index) => {
        feather.rotation.x = -flap * (0.22 + index * 0.035);
        feather.rotation.y = -Math.sin(time * 1.6 + index) * 0.035;
      });
    });
  }
}
