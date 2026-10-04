import * as THREE from 'three';

export class Clouds {
  constructor(scene) {
    this.scene = scene;
    this.cloudGroups = [];
    this.valleyMist = [];
    this.init();
  }

  init() {
    this.createHighClouds();
    this.createValleyMistBanks();
  }

  createSingleCloud() {
    const group = new THREE.Group();
    const puffCount = 2 + Math.floor(Math.random() * 3);
    const puffMat = new THREE.MeshStandardMaterial({
      color: 0xf6fbf7,
      roughness: 0.95,
      metalness: 0.0,
      flatShading: false,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    });

    for (let i = 0; i < puffCount; i++) {
      const radius = 1.2 + Math.random() * 1.5;
      const puffGeom = new THREE.SphereGeometry(radius, 18, 12);
      const puff = new THREE.Mesh(puffGeom, puffMat);

      puff.position.set(
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.5) * 1.6,
        (Math.random() - 0.5) * 4.0
      );
      puff.scale.set(1.55, 0.55, 1.0);
      group.add(puff);
    }

    return group;
  }

  createHighClouds() {
    // Smaller high clouds keep the peaks visible while adding scale to the sky.
    const cloudPositions = [
      { x: -35, y: 38, z: -55, speed: 0.012 },
      { x: -10, y: 44, z: -72, speed: 0.016 },
      { x: 22, y: 36, z: -58, speed: 0.014 },
      { x: 45, y: 40, z: -82, speed: 0.010 },
      { x: -25, y: 46, z: -90, speed: 0.018 },
      { x: 5, y: 42, z: -48, speed: 0.013 },
      { x: 35, y: 48, z: -68, speed: 0.015 },
      { x: -50, y: 34, z: -42, speed: 0.011 }
    ];

    cloudPositions.forEach((pos) => {
      const cloud = this.createSingleCloud();
      cloud.position.set(pos.x, pos.y, pos.z);
      const s = 0.85 + Math.random() * 0.6;
      cloud.scale.set(s, s, s);

      this.scene.add(cloud);
      this.cloudGroups.push({
        group: cloud,
        speed: pos.speed,
        baseY: pos.y,
        seed: Math.random() * 100
      });
    });
  }

  createValleyMistBanks() {
    // Soft low-altitude mist layers rolling gently across the valley floor
    const mistCount = 6;
    const mistGeom = new THREE.PlaneGeometry(35, 14, 8, 4);
    mistGeom.rotateX(-Math.PI / 2.3);

    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(245, 250, 255, 0.45)');
    grad.addColorStop(0.5, 'rgba(235, 245, 255, 0.2)');
    grad.addColorStop(1, 'rgba(230, 240, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const texture = new THREE.CanvasTexture(canvas);

    const mistMat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });

    const mistPositions = [
      { x: -12, y: 4.8, z: -20 },
      { x: 14, y: 5.5, z: -28 },
      { x: 0, y: 3.2, z: -10 },
      { x: -6, y: 6.2, z: -38 },
      { x: 18, y: 4.5, z: -12 },
      { x: 8, y: 7.0, z: -46 }
    ];

    mistPositions.forEach((pos, i) => {
      const mesh = new THREE.Mesh(mistGeom, mistMat);
      mesh.position.set(pos.x, pos.y, pos.z);
      mesh.rotation.z = (Math.random() - 0.5) * 0.2;
      this.scene.add(mesh);
      this.valleyMist.push({
        mesh: mesh,
        baseX: pos.x,
        baseY: pos.y,
        baseZ: pos.z,
        speed: 0.008 + i * 0.002,
        phase: i * 1.5
      });
    });
  }

  update(time) {
    // Animate high clouds drifting across the mountain sky with wrap-around
    this.cloudGroups.forEach((c) => {
      c.group.position.x += c.speed;
      c.group.position.y = c.baseY + Math.sin(time * 0.4 + c.seed) * 0.4;

      if (c.group.position.x > 65) {
        c.group.position.x = -65;
      }
    });

    // Animate low-lying valley mist rolling
    this.valleyMist.forEach((m) => {
      m.mesh.position.x = m.baseX + Math.sin(time * 0.3 + m.phase) * 3.2;
      m.mesh.position.y = m.baseY + Math.sin(time * 0.5 + m.phase) * 0.35;
    });
  }
}
