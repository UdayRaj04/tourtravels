import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────────
   5 REALISTIC SONIA TRAVELS LOGO POLE POSITIONS
───────────────────────────────────────────────────────────── */
const LOGO_POLE_POSITIONS = [
  { x: -15, y: 0.6, z: 10,  rot: 0.32,  scale: 0.78 },
  { x: 15,  y: 3, z: 6,   rot: -0.32, scale: 0.78 },
  { x: -10, y: 4.1, z: -19, rot: 0.22,  scale: 0.72 },
  { x: 13,  y: 3.2, z: -18, rot: -0.22, scale: 0.72 },
  { x: -3.5,   y: 2.0, z: 18, rot: .2,   scale: 0.40 },
];

export class TravelElements {
  constructor(scene) {
    this.scene = scene;
    this.cableCarProgress = 0.3;
    this.cableCarDirection = 1;
    this.init();
  }

  init() {
    this.createCableCarSystem();
    this.createHotAirBalloon();
    this.createMountainJeep();
    this.createTourPosterStands();
  }

  createCableCarSystem() {
    this.cableStart = new THREE.Vector3(-17, 7.5, -8);
    this.cableEnd   = new THREE.Vector3(-31, 27.5, -42);

    // ── Catenary cable with sag (main + return) ──
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.92, roughness: 0.25 });
    const CABLE_SEGS = 60;
    const CABLE_SAG  = 1.6;

    const buildCatenaryCurve = (offsetX = 0) => {
      const pts = [];
      for (let i = 0; i <= CABLE_SEGS; i++) {
        const t = i / CABLE_SEGS;
        const pos = new THREE.Vector3().lerpVectors(this.cableStart, this.cableEnd, t);
        const sag = Math.sin(t * Math.PI) * CABLE_SAG;
        pos.y -= sag;
        pos.x += offsetX;
        pts.push(pos);
      }
      return new THREE.CatmullRomCurve3(pts);
    };

    const mainCable   = buildCatenaryCurve(0);
    const returnCable = buildCatenaryCurve(0.35);

    [mainCable, returnCable].forEach(curve => {
      const geom = new THREE.TubeGeometry(curve, CABLE_SEGS, 0.035, 6, false);
      this.scene.add(new THREE.Mesh(geom, cableMat));
    });

    // ── Pylons with crossbeams ──
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0x4a5568, metalness: 0.75, roughness: 0.38 });
    const buildPylon = (pos) => {
      const g = new THREE.Group();

      // main shaft
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.28, 10, 10), pylonMat
      );
      shaft.castShadow = true;
      g.add(shaft);

      // two crossbeams
      [-1.5, 1.5].forEach(yOff => {
        const beam = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 0.14, 0.14), pylonMat
        );
        beam.position.set(0, yOff, 0);
        g.add(beam);

        // diagonal braces
        [-1, 1].forEach(side => {
          const brace = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 1.9, 0.08), pylonMat
          );
          brace.position.set(side * 0.9, 0, 0);
          brace.rotation.z = side * 0.42;
          g.add(brace);
        });
      });

      // cap
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.14, 0.45, 8), pylonMat
      );
      cap.position.y = 5.22;
      g.add(cap);

      g.position.set(pos.x, pos.y - 5, pos.z);
      this.scene.add(g);
    };

    buildPylon(this.cableStart);
    buildPylon(this.cableEnd);

    // ── Gondola ──
    this.gondola = new THREE.Group();

    // Wheel / pulley on top
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.9, roughness: 0.2 });
    const wheelBody = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.07, 10, 22), wheelMat
    );
    wheelBody.rotation.x = Math.PI / 2;
    wheelBody.position.y = 0.28;
    this.gondola.add(wheelBody);

    const wheelHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.16, 8), wheelMat
    );
    wheelHub.rotation.x = Math.PI / 2;
    wheelHub.position.y = 0.28;
    this.gondola.add(wheelHub);

    // Spoke arms from hub to torus
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const spoke = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.25, 6), wheelMat
      );
      spoke.rotation.z = angle;
      spoke.position.set(Math.cos(angle) * 0.14, 0.28, 0);
      this.gondola.add(spoke);
    }

    // Suspension bracket
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.85 });
    const bracket = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.12, 0.42), bracketMat
    );
    bracket.position.y = -0.01;
    this.gondola.add(bracket);

    // Suspension rod
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 1.1, 8), bracketMat
    );
    rod.position.y = -0.62;
    this.gondola.add(rod);

    // Cabin body — gradient-like by layering
    const cabinFrameMat = new THREE.MeshStandardMaterial({ color: 0x1a2540, metalness: 0.5, roughness: 0.4 });
    const cabinRedMat   = new THREE.MeshStandardMaterial({ color: 0xd03828, roughness: 0.3, metalness: 0.4 });
    const cabinYellowMat= new THREE.MeshStandardMaterial({ color: 0xf0a500, roughness: 0.35, metalness: 0.3 });

    // Lower frame
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.18, 1.5), cabinFrameMat);
    frame.position.y = -1.17;
    this.gondola.add(frame);

    // Main body panels (red top, yellow bottom stripe)
    const bodyTop = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.6, 1.42), cabinRedMat);
    bodyTop.position.y = -1.56;
    bodyTop.castShadow = true;
    this.gondola.add(bodyTop);

    const bodyBottom = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.32, 1.42), cabinYellowMat);
    bodyBottom.position.y = -1.94;
    bodyBottom.castShadow = true;
    this.gondola.add(bodyBottom);

    // Bottom skirt
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.16, 1.48), cabinFrameMat);
    skirt.position.y = -2.14;
    this.gondola.add(skirt);

    // Glass windows (front + back)
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xc4e5f7, roughness: 0.05, metalness: 0.85,
      transparent: true, opacity: 0.65,
    });
    [-0.72, 0.72].forEach(zOff => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.48, 0.06), glassMat);
      win.position.set(0, -1.56, zOff);
      this.gondola.add(win);
    });
    // Side windows
    [-0.87, 0.87].forEach(xOff => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 1.05), glassMat);
      win.position.set(xOff, -1.56, 0);
      this.gondola.add(win);
    });

    // Curved roof
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xf8f0e0, roughness: 0.45 });
    const roofGeom = new THREE.CylinderGeometry(1.1, 1.1, 1.85, 10);
    roofGeom.rotateZ(Math.PI / 2);
    roofGeom.scale(1, 0.28, 0.82);
    const roof = new THREE.Mesh(roofGeom, roofMat);
    roof.position.y = -1.14;
    this.gondola.add(roof);

    // Roof ridge stripe (orange)
    const ridge = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.06, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xf47c20, metalness: 0.3 })
    );
    ridge.position.y = -0.99;
    this.gondola.add(ridge);

    // Corner struts
    [[0.82, 0.65], [-0.82, 0.65], [0.82, -0.65], [-0.82, -0.65]].forEach(([x, z]) => {
      const strut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 1.1, 6), cabinFrameMat
      );
      strut.position.set(x, -1.55, z);
      this.gondola.add(strut);
    });

    this.scene.add(this.gondola);
  }

  createHotAirBalloon() {
    this.balloonGroup = new THREE.Group();

    const envelopeGeom = new THREE.SphereGeometry(3.5, 36, 24);
    envelopeGeom.scale(1, 1.45, 1);

    const pos = envelopeGeom.attributes.position;
    const colors = [];
    const color = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const angle = Math.atan2(z, x);
      const stripe = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * 14) % 2;

      if (stripe === 0) {
        color.setRGB(0.95, 0.58, 0.18);
      } else {
        color.setRGB(0.85, 0.22, 0.22);
      }
      colors.push(color.r, color.g, color.b);
    }
    envelopeGeom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const envelopeMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.7,
      metalness: 0.05,
    });
    const envelope = new THREE.Mesh(envelopeGeom, envelopeMat);
    envelope.position.y = 5.2;
    envelope.castShadow = true;
    this.balloonGroup.add(envelope);

    const basketGeom = new THREE.BoxGeometry(1.2, 0.9, 1.2, 3, 2, 3);
    const basketMat = new THREE.MeshStandardMaterial({ color: 0x7a5b3a, roughness: 0.9 });
    const basket = new THREE.Mesh(basketGeom, basketMat);
    basket.position.y = 0;
    basket.castShadow = true;
    this.balloonGroup.add(basket);

    const ropeMat = new THREE.MeshBasicMaterial({ color: 0x333333 });
    const ropeGeom = new THREE.CylinderGeometry(0.02, 0.02, 2.5, 4);
    [-0.5, 0.5].forEach((rx) => {
      [-0.5, 0.5].forEach((rz) => {
        const rope = new THREE.Mesh(ropeGeom, ropeMat);
        rope.position.set(rx, 1.25, rz);
        this.balloonGroup.add(rope);
      });
    });

    const burnerLight = new THREE.PointLight(0xff7711, 1.5, 8);
    burnerLight.position.set(0, 1.8, 0);
    this.balloonGroup.add(burnerLight);

    this.balloonBasePos = new THREE.Vector3(26, 25, -42);
    this.balloonGroup.position.copy(this.balloonBasePos);
    this.balloonGroup.scale.set(0.9, 0.9, 0.9);

    this.scene.add(this.balloonGroup);
  }

  createMountainJeep() {
    this.jeep = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x526548, roughness: 0.72, metalness: 0.15 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x24251f, roughness: 0.8 });
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0xffe0a0,
      emissive: 0xff9d38,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.62, 1.2), bodyMat);
    chassis.position.y = 0.8;
    chassis.castShadow = true;
    this.jeep.add(chassis);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.85, 1.1), bodyMat);
    cabin.position.set(-0.22, 1.45, 0);
    cabin.castShadow = true;
    this.jeep.add(cabin);

    const windshield = new THREE.Mesh(
      new THREE.PlaneGeometry(0.72, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x8eb8b9, roughness: 0.12, metalness: 0.6, transparent: true, opacity: 0.72 })
    );
    windshield.position.set(0.48, 1.5, 0);
    windshield.rotation.y = Math.PI / 2;
    this.jeep.add(windshield);

    const wheelGeom = new THREE.CylinderGeometry(0.34, 0.34, 0.18, 16);
    wheelGeom.rotateZ(Math.PI / 2);
    [[-0.78, 0.52], [0.78, 0.52], [-0.78, -0.52], [0.78, -0.52]].forEach(([x, z]) => {
      const wheel = new THREE.Mesh(wheelGeom, darkMat);
      wheel.position.set(x, 0.45, z);
      this.jeep.add(wheel);
    });

    [-0.42, 0.42].forEach((z) => {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), lampMat);
      lamp.position.set(1.27, 0.88, z);
      this.jeep.add(lamp);
    });

    this.jeep.position.set(7, 1.1, 16);
    this.jeep.rotation.y = Math.PI;
    this.scene.add(this.jeep);
    this.jeepDust = [];

    const dustMat = new THREE.MeshBasicMaterial({ color: 0xd4a66d, transparent: true, opacity: 0.22, depthWrite: false });
    for (let i = 0; i < 12; i++) {
      const dust = new THREE.Mesh(new THREE.SphereGeometry(0.16 + Math.random() * 0.2, 8, 6), dustMat);
      dust.userData.phase = Math.random() * Math.PI * 2;
      this.jeep.add(dust);
      this.jeepDust.push(dust);
    }
  }

  /* ─────────────────────────────────────────────────────────────
     5 SONIA TRAVELS LOGO POLES (ALL CARDS IN FRONT OF POLE z = 0.18)
  ───────────────────────────────────────────────────────────── */
  createTourPosterStands() {
    this.posterStands = [];

    // Create 5 SONIA TRAVELS LOGO POLES placed at realistic ground positions
    LOGO_POLE_POSITIONS.forEach((pos) => {
      this.createPosterStand(pos.x, pos.y, pos.z, pos.rot, pos.scale);
    });
  }

  createPosterStand(x, y, z, rotation, scale) {
    const stand = new THREE.Group();

    // Metallic gold & navy materials for 3D pole
    const poleMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Gold metallic pole
      metalness: 0.85,
      roughness: 0.25,
    });

    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0x081847, // Navy dark frame
      roughness: 0.3,
      metalness: 0.6,
    });

    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a2536,
      roughness: 0.8,
      metalness: 0.5,
    });

    // 1. Base Pedestal sitting flat on ground
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.1, 0.4, 16), baseMaterial);
    base.position.y = 0.2;
    base.castShadow = true;
    stand.add(base);

    // 2. Vertical Pole
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 8.5, 16), poleMaterial);
    pole.position.set(0, 4.25, 0); // pole centered at z = 0
    pole.castShadow = true;
    stand.add(pole);

    // 3. Top Glowing Gold Crown Lantern
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xffad13,
      emissive: 0xffad13,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    });
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), crownMat);
    crown.position.set(0, 8.6, 0);
    stand.add(crown);

    // 4. FRONT LOGO CARD POSTER MESH — PLACED IN FRONT OF POLE (z = 0.18)
    const posterGeom = new THREE.PlaneGeometry(4.2, 5.6);
    const posterTexture = this.createLogoCardTexture();
    const posterMat = new THREE.MeshBasicMaterial({
      map: posterTexture,
      side: THREE.FrontSide, // Front side facing forward in front of pole
      toneMapped: false,
    });

    const posterMesh = new THREE.Mesh(posterGeom, posterMat);
    posterMesh.position.set(0, 5.8, 0.18); // IN FRONT OF POLE (z = 0.18)
    stand.add(posterMesh);

    // 5. Backing board behind pole for clean 360 degree view
    const backGeom = new THREE.PlaneGeometry(4.2, 5.6);
    const backMat = new THREE.MeshStandardMaterial({ color: 0x081847, roughness: 0.6 });
    const backMesh = new THREE.Mesh(backGeom, backMat);
    backMesh.position.set(0, 5.8, -0.18);
    backMesh.rotation.y = Math.PI;
    stand.add(backMesh);

    // 6. Surrounding Gold & Navy Frame IN FRONT OF POLE (z = 0.18)
    const topFrame = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.2, 0.22), frameMaterial);
    topFrame.position.set(0, 8.6, 0.18);
    stand.add(topFrame);

    const bottomFrame = topFrame.clone();
    bottomFrame.position.y = 3.0;
    stand.add(bottomFrame);

    [-2.18, 2.18].forEach((frameX) => {
      const sideFrame = new THREE.Mesh(new THREE.BoxGeometry(0.2, 5.8, 0.22), frameMaterial);
      sideFrame.position.set(frameX, 5.8, 0.18);
      stand.add(sideFrame);
    });

    // Position & Rotation on Ground
    stand.position.set(x, y, z);
    stand.rotation.y = rotation;
    stand.scale.setScalar(scale);
    stand.castShadow = true;
    this.scene.add(stand);

    this.posterStands.push({
      group: stand,
      baseRotation: rotation,
      phase: Math.random() * Math.PI * 2,
    });
  }

  /* ─────────────────────────────────────────────────────────────
     CANVAS TEXTURE GENERATOR FOR SONIA TRAVELS LOGO POLE
  ───────────────────────────────────────────────────────────── */
  createLogoCardTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');

    // 1. Base Dark Navy Background
    ctx.fillStyle = '#081847';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Gold Outer Frame
    ctx.strokeStyle = '#ffad13';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    ctx.strokeStyle = 'rgba(255, 173, 19, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

    // 3. Header Ribbon
    ctx.fillStyle = '#ffad13';
    ctx.font = '900 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#ffad13';
    ctx.shadowBlur = 10;
    ctx.fillText('SONIA TRAVELS', canvas.width / 2, 52);
    ctx.shadowBlur = 0;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = 'bold 11px Arial, sans-serif';
    ctx.fillText('SOLUTIONS & HOSPITALITY', canvas.width / 2, 72);

    ctx.fillStyle = 'rgba(255, 173, 19, 0.4)';
    ctx.fillRect(40, 82, canvas.width - 80, 2);

    // 4. White Emblem Circle for Official Logo Image
    const circleX = canvas.width / 2;
    const circleY = 220;
    const circleR = 110;

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffad13';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Load and render official /logo.png onto canvas
    const logoImg = new Image();
    logoImg.src = '/logo.png';
    logoImg.onload = () => {
      ctx.drawImage(logoImg, circleX - 95, circleY - 95, 190, 190);
      texture.needsUpdate = true;
    };

    // 5. Trust Badge Pill
    const badgeY = 360;
    ctx.fillStyle = 'rgba(244, 124, 32, 0.9)';
    ctx.beginPath();
    ctx.roundRect(canvas.width / 2 - 130, badgeY, 260, 36, 18);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.fillText('⭐ 4.9 Rated • 20+ Years Trust', canvas.width / 2, badgeY + 23);

    // 6. Subtitle & Description
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('Sacred Journeys & Group Tours', canvas.width / 2, 435);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '500 14px Arial, sans-serif';
    ctx.fillText('Char Dham • Nepal • Gujarat • Kashmir • Kashi', canvas.width / 2, 465);

    // 7. Divider Line
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.fillRect(35, 500, canvas.width - 70, 1.5);

    // 8. Contact Footer Section
    ctx.fillStyle = 'rgba(6, 15, 42, 0.95)';
    ctx.fillRect(20, 520, canvas.width - 40, 135);

    ctx.fillStyle = '#ffad13';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('NEW DELHI HEAD OFFICE', canvas.width / 2, 550);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 13px Arial, sans-serif';
    ctx.fillText('📍 Karol Bagh, New Delhi, India', canvas.width / 2, 578);

    ctx.fillStyle = '#f47c20';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText('📞 Phone / WA: +91 88820 27219', canvas.width / 2, 610);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = '11px Arial, sans-serif';
    ctx.fillText('✉️ soniatravels1003@gmail.com', canvas.width / 2, 634);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  update(time) {
    // 1. Move cable car smoothly along cable
    this.cableCarProgress += 0.0008 * this.cableCarDirection;
    if (this.cableCarProgress > 0.92) {
      this.cableCarDirection = -1;
    } else if (this.cableCarProgress < 0.08) {
      this.cableCarDirection = 1;
    }

    const t = this.cableCarProgress;
    const currentCablePos = new THREE.Vector3().lerpVectors(
      this.cableStart,
      this.cableEnd,
      t
    );
    // Apply catenary sag to match the curved cable geometry
    currentCablePos.y -= Math.sin(t * Math.PI) * 1.6;
    this.gondola.position.copy(currentCablePos);

    // Sway & tilt toward travel direction
    const sway = Math.sin(time * 2.2) * 0.04;
    this.gondola.rotation.z = sway + this.cableCarDirection * 0.04;
    this.gondola.rotation.x = Math.cos(time * 1.8) * 0.022;

    // Spin wheel pulley proportional to speed
    if (this.gondola.children[0]) {
      this.gondola.children[0].rotation.y += 0.045 * this.cableCarDirection;
    }

    // 2. Animate hot air balloon floating & bobbing
    if (this.balloonGroup) {
      this.balloonGroup.position.y = this.balloonBasePos.y + Math.sin(time * 0.6) * 1.8;
      this.balloonGroup.position.x = this.balloonBasePos.x + Math.sin(time * 0.3) * 2.2;
      this.balloonGroup.position.z = this.balloonBasePos.z + Math.cos(time * 0.25) * 1.5;

      this.balloonGroup.rotation.y = time * 0.04;
      this.balloonGroup.rotation.z = Math.sin(time * 0.8) * 0.03;
    }

    // 3. Animate mountain jeep
    if (this.jeep) {
      this.jeep.position.x = 7 + Math.sin(time * 0.12) * 11;
      this.jeep.position.z = 16 - Math.cos(time * 0.12) * 7;
      this.jeep.rotation.y = Math.cos(time * 0.12) > 0 ? Math.PI : 0;
      this.jeepDust.forEach((dust, index) => {
        dust.position.set(-1.1 - (index % 4) * 0.28, 0.48 + Math.sin(time * 1.8 + dust.userData.phase) * 0.18, ((index % 3) - 1) * 0.35);
        dust.scale.setScalar(0.65 + Math.sin(time * 1.4 + index) * 0.22);
      });
    }

    // 4. Subtle ambient sway of poster poles in mountain breeze
    if (this.posterStands) {
      this.posterStands.forEach((poster) => {
        poster.group.rotation.y = poster.baseRotation + Math.sin(time * 0.75 + poster.phase) * 0.015;
        poster.group.rotation.z = Math.sin(time * 0.9 + poster.phase) * 0.006;
      });
    }
  }
}
