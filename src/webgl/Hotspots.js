import * as THREE from 'three';

export class Hotspots {
  constructor(scene, camera, domElement, onSelectHotspot) {
    this.scene = scene;
    this.camera = camera;
    this.domElement = domElement;
    this.onSelectHotspot = onSelectHotspot;
    this.hotspotObjects = [];
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredHotspot = null;

    this.data = [
      {
        id: 'chalet',
        name: 'The Sanctuary Chalet',
        tagline: 'Private Timber Refuge & Basecamp',
        elevation: '1,840 m',
        difficulty: 'Gentle Walk',
        duration: 'Half Day / Overnight',
        position: new THREE.Vector3(-15, 8.5, -13),
        cameraTarget: new THREE.Vector3(-14, 7.5, -2),
        lookAt: new THREE.Vector3(-16.5, 6.0, -14),
        description: 'Handcrafted timber chalet nestled among alpine wildflowers. Features fireside tasting dinners, private thermal cedar baths, and panoramic stargazing decks.',
        highlights: ['Fireplace Suite', 'Farm-to-Table Dining', 'Glacier Spring Water']
      },
      {
        id: 'summit',
        name: 'Grand Eagle Summit',
        tagline: 'Classic Limestone Crest Traverse',
        elevation: '3,420 m',
        difficulty: 'Challenging Classic',
        duration: 'Full Day Expedition',
        position: new THREE.Vector3(-32, 28, -44),
        cameraTarget: new THREE.Vector3(-24, 22, -28),
        lookAt: new THREE.Vector3(-36, 26, -50),
        description: 'An iconic alpine ridge traverse led by certified UIAGM Mountain Masters. Breathtaking 360-degree vistas of 4,000m glacial peaks across the border.',
        highlights: ['Certified Master Guide', 'Crest Walkway', 'Summit Champagne']
      },
      {
        id: 'meadow',
        name: 'Val Serene Wildflower Basin',
        tagline: 'Lush Alpine Botanical Haven',
        elevation: '1,450 m',
        difficulty: 'Easy Stroll',
        duration: '2 - 4 Hours',
        position: new THREE.Vector3(2, 3.5, 12),
        cameraTarget: new THREE.Vector3(3, 4.5, 20),
        lookAt: new THREE.Vector3(1, 2.8, 10),
        description: 'Vibrant carpet of blooming poppies, edelweiss, and mountain lavender fed by crystal-clear glacial runoffs. Perfect for sunrise yoga and contemplative walks.',
        highlights: ['Alpine Flora Tour', 'Stream Picnic', 'Photography Stop']
      },
      {
        id: 'ridge',
        name: 'Mirror Glacial Ridge',
        tagline: 'Golden Hour East Vista',
        elevation: '2,680 m',
        difficulty: 'Moderate Trek',
        duration: '4 - 6 Hours',
        position: new THREE.Vector3(26, 17, -35),
        cameraTarget: new THREE.Vector3(18, 14, -20),
        lookAt: new THREE.Vector3(28, 16, -38),
        description: 'High-altitude panoramic ridge with direct sightlines into the evening sunset alpenglow. Ideal vantage point for classic landscape photography.',
        highlights: ['Sunset Alpenglow', 'Helicopter Touchdown', 'Geological Formations']
      }
    ];

    this.init();
    this.setupEvents();
  }

  init() {
    this.group = new THREE.Group();

    // Hotspot pin geometry
    const pinGeom = new THREE.SphereGeometry(0.55, 16, 16);
    const ringGeom = new THREE.RingGeometry(0.8, 1.15, 32);
    ringGeom.rotateX(-Math.PI / 2);

    this.data.forEach((item) => {
      const pinMat = new THREE.MeshStandardMaterial({
        color: 0xffa028,
        emissive: 0xff7b00,
        emissiveIntensity: 0.9,
        roughness: 0.2
      });

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffba66,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
      });

      const pin = new THREE.Mesh(pinGeom, pinMat);
      const ring = new THREE.Mesh(ringGeom, ringMat);

      const markerGroup = new THREE.Group();
      markerGroup.position.copy(item.position);
      markerGroup.add(pin);
      markerGroup.add(ring);

      markerGroup.userData = {
        data: item,
        pin: pin,
        ring: ring,
        baseScale: 1.0,
        baseRingScale: 1.0
      };

      this.group.add(markerGroup);
      this.hotspotObjects.push(markerGroup);
    });

    this.scene.add(this.group);
  }

  setupEvents() {
    window.addEventListener('pointermove', (e) => {
      const rect = this.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.checkHover();
    });

    window.addEventListener('click', () => {
      if (this.hoveredHotspot && this.onSelectHotspot) {
        this.onSelectHotspot(this.hoveredHotspot.userData.data);
      }
    });
  }

  checkHover() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(
      this.hotspotObjects.map((h) => h.userData.pin)
    );

    if (intersects.length > 0) {
      const hitPin = intersects[0].object;
      const markerGroup = hitPin.parent;
      if (this.hoveredHotspot !== markerGroup) {
        this.hoveredHotspot = markerGroup;
        document.body.style.cursor = 'pointer';
      }
    } else {
      if (this.hoveredHotspot) {
        this.hoveredHotspot = null;
        document.body.style.cursor = 'default';
      }
    }
  }

  update(time) {
    // Pulse rings and animate hover states
    this.hotspotObjects.forEach((marker, index) => {
      const ring = marker.userData.ring;
      const pin = marker.userData.pin;
      const isHovered = marker === this.hoveredHotspot;

      const pulse = 1.0 + Math.sin(time * 3.5 + index * 1.5) * 0.25;
      const targetScale = isHovered ? 1.4 : 1.0;

      pin.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      ring.scale.set(pulse * targetScale, pulse * targetScale, pulse * targetScale);
      ring.material.opacity = 0.85 - (pulse - 0.75) * 0.7;

      // Always billboard ring slightly to face camera
      ring.lookAt(this.camera.position);
    });
  }
}
