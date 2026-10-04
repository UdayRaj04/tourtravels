import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Terrain } from './Terrain.js';
import { Foliage } from './Foliage.js';
import { Hotspots } from './Hotspots.js';
import { AudioEngine } from './AudioEngine.js';
import { Water } from './Water.js';
import { Clouds } from './Clouds.js';
import { Birds } from './Birds.js';
import { TravelElements } from './TravelElements.js';

export class World {
  constructor(canvasContainer, onSelectHotspot) {
    this.container = canvasContainer;
    this.onSelectHotspot = onSelectHotspot;

    this.clock = new THREE.Clock();
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.scrollProgress = 0;
    this.isInspecting = false;
    this.isFreeExploring = false;
    this.currentLighting = 'golden';

    this.init();
    this.initLighting();
    this.initSkyAndStars();
    this.initComponents();
    this.setupOrbitControls();
    this.setupEvents();
    this.animate();
  }

  /** Returns true when running in a portrait / narrow-phone viewport */
  isMobile() {
    return window.innerWidth < 768;
  }

  /** Camera settings for the opening shot, adjusted per viewport */
  getMobileCamDefaults() {
    if (this.isMobile()) {
      // Wider FOV fills the narrow portrait screen; pull camera back & raise it
      // so the terrain centre stays visible rather than being cut off
      return {
        fov: 82,
        pos: new THREE.Vector3(0, 12, 22),
        look: new THREE.Vector3(0, 6, -18),
      };
    }
    return {
      fov: 52,
      pos: new THREE.Vector3(0, 7.2, 28),
      look: new THREE.Vector3(0, 8.5, -43),
    };
  }

  init() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xb9d8df);

    const camDefaults = this.getMobileCamDefaults();

    this.camera = new THREE.PerspectiveCamera(
      camDefaults.fov,
      window.innerWidth / window.innerHeight,
      0.1,
      600
    );
    this.defaultCamPos = camDefaults.pos;
    this.defaultCamLook = camDefaults.look;
    this.camera.position.copy(this.defaultCamPos);
    this.camera.lookAt(this.defaultCamLook);

    this.currentCamPos = this.defaultCamPos.clone();
    this.targetCamPos = this.defaultCamPos.clone();
    this.currentLookAt = this.defaultCamLook.clone();
    this.targetLookAt = this.defaultCamLook.clone();

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    const maxDPR = window.innerWidth < 768 ? 1 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDPR));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.container.appendChild(this.renderer.domElement);
    this.audio = new AudioEngine();
  }

  initLighting() {
    // Primary Sunlight
    this.sunLight = new THREE.DirectionalLight(0xffd39a, 3.0);
    this.sunLight.position.set(32, 42, 18);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 160;
    this.sunLight.shadow.camera.left = -45;
    this.sunLight.shadow.camera.right = 45;
    this.sunLight.shadow.camera.top = 45;
    this.sunLight.shadow.camera.bottom = -35;
    this.sunLight.shadow.bias = -0.0004;
    this.scene.add(this.sunLight);

    // Hemisphere Light
    this.hemiLight = new THREE.HemisphereLight(0x8fc9e8, 0x34552d, 1.3);
    this.scene.add(this.hemiLight);

    // Ambient bounce light
    this.ambientLight = new THREE.AmbientLight(0xffead4, 0.55);
    this.scene.add(this.ambientLight);

    // Atmospheric Fog
    this.scene.fog = new THREE.Fog(0xb9d7dc, 72, 190);
  }

  initSkyAndStars() {
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(6.5, 32, 20),
      new THREE.MeshBasicMaterial({
        color: 0xffe0a0,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
      })
    );
    sunDisc.position.set(0, 31, -112);
    this.scene.add(sunDisc);
    this.sunDisc = sunDisc;

    this.sunRays = new THREE.Group();
    const rayMaterial = new THREE.MeshBasicMaterial({
      color: 0xffd98a,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });

    for (let i = 0; i < 12; i++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 9), rayMaterial);
      ray.position.y = 7.8;
      ray.rotation.z = (i / 12) * Math.PI * 2;
      this.sunRays.add(ray);
    }
    this.sunRays.position.set(0, 31, -111.5);
    this.sunRays.scale.set(1.6, 1.6, 1.6);
    this.scene.add(this.sunRays);

    const starCount = 1400;
    const starGeom = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const radius = 260 + Math.random() * 90;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.9 + 0.1);

      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.cos(phi);
      starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    this.starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.3,
      transparent: true,
      opacity: 0.0
    });

    this.stars = new THREE.Points(starGeom, this.starMaterial);
    this.scene.add(this.stars);
  }

  initComponents() {
    this.terrain = new Terrain(this.scene);
    this.water = new Water(this.scene);
    this.foliage = new Foliage(this.scene);
    this.clouds = new Clouds(this.scene);
    this.birds = new Birds(this.scene);
    this.travel = new TravelElements(this.scene);

    this.hotspots = new Hotspots(
      this.scene,
      this.camera,
      this.renderer.domElement,
      (data) => this.handleHotspotSelect(data)
    );
  }

  setupOrbitControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.maxPolarAngle = Math.PI / 2.05; // Don't go below ground
    this.controls.minDistance = 5;
    this.controls.maxDistance = 120;
    this.controls.enabled = false; // Initially off; enabled in Free Explore Mode
  }

  toggleFreeExplore() {
    this.isFreeExploring = !this.isFreeExploring;
    this.controls.enabled = this.isFreeExploring;

    if (this.isFreeExploring) {
      this.controls.target.copy(this.currentLookAt);
      document.body.classList.add('mode-free-explore');
    } else {
      document.body.classList.remove('mode-free-explore');
      this.resetCamera();
    }

    return this.isFreeExploring;
  }

  setupEvents() {
    window.addEventListener('resize', () => this.onWindowResize());

    window.addEventListener('mousemove', (e) => {
      if (!this.isFreeExploring) {
        this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      }
    });

    window.addEventListener('deviceorientation', (e) => {
      if (!this.isFreeExploring && e.gamma !== null && e.beta !== null) {
        this.mouse.targetX = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
        this.mouse.targetY = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
      }
    });
  }

  setLightingPreset(mode) {
    this.currentLighting = mode;

    if (mode === 'golden') {
      this.sunLight.color.setHex(0xffd39a);
      this.sunLight.intensity = 3.0;
      this.sunLight.position.set(32, 42, 18);
      this.hemiLight.color.setHex(0x8fc9e8);
      this.hemiLight.groundColor.setHex(0x34552d);
      this.hemiLight.intensity = 1.3;
      this.ambientLight.color.setHex(0xffead4);
      this.ambientLight.intensity = 0.55;
      this.scene.fog.color.setHex(0xb9d7dc);
      this.starMaterial.opacity = 0.0;
      document.body.classList.remove('theme-night', 'theme-sunset');
      document.body.classList.add('theme-golden');
    } else if (mode === 'sunset') {
      this.sunLight.color.setHex(0xff7744);
      this.sunLight.intensity = 3.0;
      this.sunLight.position.set(-48, 16, -12);
      this.hemiLight.color.setHex(0xdb7ca3);
      this.hemiLight.groundColor.setHex(0x283b28);
      this.hemiLight.intensity = 0.95;
      this.ambientLight.color.setHex(0xff8d75);
      this.ambientLight.intensity = 0.52;
      this.scene.fog.color.setHex(0xf3a89e);
      this.starMaterial.opacity = 0.25;
      document.body.classList.remove('theme-night', 'theme-golden');
      document.body.classList.add('theme-sunset');
    } else if (mode === 'night') {
      this.sunLight.color.setHex(0x5a88c7);
      this.sunLight.intensity = 0.38;
      this.sunLight.position.set(-20, 48, 10);
      this.hemiLight.color.setHex(0x192b45);
      this.hemiLight.groundColor.setHex(0x0a140d);
      this.hemiLight.intensity = 0.55;
      this.ambientLight.color.setHex(0x1a273b);
      this.ambientLight.intensity = 0.28;
      this.scene.fog.color.setHex(0x0c1424);
      this.starMaterial.opacity = 0.95;
      document.body.classList.remove('theme-golden', 'theme-sunset');
      document.body.classList.add('theme-night');
    }
  }

  handleHotspotSelect(data) {
    if (this.isFreeExploring) return;
    this.isInspecting = true;
    this.targetCamPos.copy(data.cameraTarget);
    this.targetLookAt.copy(data.lookAt);

    if (this.onSelectHotspot) {
      this.onSelectHotspot(data);
    }
  }

  resetCamera() {
    this.isInspecting = false;
    this.updateScrollCamera(this.scrollProgress);
  }

  updateScrollCamera(progress) {
    this.scrollProgress = progress;
    if (this.isInspecting || this.isFreeExploring) return;

    const p = Math.min(Math.max(progress, 0), 1);
    const mobile = this.isMobile();

    if (mobile) {
      // ── Mobile path: wider FOV + shallower sweep keeps everything in frame ──
      if (p < 0.35) {
        const t = p / 0.35;
        this.targetCamPos.x = THREE.MathUtils.lerp(0,   -3,   t);
        this.targetCamPos.y = THREE.MathUtils.lerp(12,  10,   t);
        this.targetCamPos.z = THREE.MathUtils.lerp(22,  14,   t);

        this.targetLookAt.x = THREE.MathUtils.lerp(0,   -5,   t);
        this.targetLookAt.y = THREE.MathUtils.lerp(6,    5,   t);
        this.targetLookAt.z = THREE.MathUtils.lerp(-18, -12,  t);
      } else if (p < 0.7) {
        const t = (p - 0.35) / 0.35;
        this.targetCamPos.x = THREE.MathUtils.lerp(-3,  -7,   t);
        this.targetCamPos.y = THREE.MathUtils.lerp(10,  14,   t);
        this.targetCamPos.z = THREE.MathUtils.lerp(14,   4,   t);

        this.targetLookAt.x = THREE.MathUtils.lerp(-5,  -12,  t);
        this.targetLookAt.y = THREE.MathUtils.lerp(5,   10,   t);
        this.targetLookAt.z = THREE.MathUtils.lerp(-12, -24,  t);
      } else {
        const t = (p - 0.7) / 0.3;
        this.targetCamPos.x = THREE.MathUtils.lerp(-7,   3,   t);
        this.targetCamPos.y = THREE.MathUtils.lerp(14,  18,   t);
        this.targetCamPos.z = THREE.MathUtils.lerp(4,   14,   t);

        this.targetLookAt.x = THREE.MathUtils.lerp(-12,  -4,  t);
        this.targetLookAt.y = THREE.MathUtils.lerp(10,    8,  t);
        this.targetLookAt.z = THREE.MathUtils.lerp(-24, -32,  t);
      }
    } else {
      // ── Desktop path (original) ──
      if (p < 0.35) {
        const t = p / 0.35;
        this.targetCamPos.x = THREE.MathUtils.lerp(0, -6, t);
        this.targetCamPos.y = THREE.MathUtils.lerp(5.8, 4.8, t);
        this.targetCamPos.z = THREE.MathUtils.lerp(23.5, 11, t);

        this.targetLookAt.x = THREE.MathUtils.lerp(0, -10, t);
        this.targetLookAt.y = THREE.MathUtils.lerp(7.2, 5.8, t);
        this.targetLookAt.z = THREE.MathUtils.lerp(-25, -16, t);
      } else if (p < 0.7) {
        const t = (p - 0.35) / 0.35;
        this.targetCamPos.x = THREE.MathUtils.lerp(-6, -12, t);
        this.targetCamPos.y = THREE.MathUtils.lerp(4.8, 10.5, t);
        this.targetCamPos.z = THREE.MathUtils.lerp(11, -2, t);

        this.targetLookAt.x = THREE.MathUtils.lerp(-10, -24, t);
        this.targetLookAt.y = THREE.MathUtils.lerp(5.8, 16, t);
        this.targetLookAt.z = THREE.MathUtils.lerp(-16, -40, t);
      } else {
        const t = (p - 0.7) / 0.3;
        this.targetCamPos.x = THREE.MathUtils.lerp(-12, 5, t);
        this.targetCamPos.y = THREE.MathUtils.lerp(10.5, 20, t);
        this.targetCamPos.z = THREE.MathUtils.lerp(-2, 16, t);

        this.targetLookAt.x = THREE.MathUtils.lerp(-24, -8, t);
        this.targetLookAt.y = THREE.MathUtils.lerp(16, 12, t);
        this.targetLookAt.z = THREE.MathUtils.lerp(-40, -45, t);
      }
    }
  }

  onWindowResize() {
    const camDefaults = this.getMobileCamDefaults();
    this.camera.fov = camDefaults.fov;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    const maxDPR = window.innerWidth < 768 ? 1 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDPR));

    // Re-anchor default positions so scroll camera uses correct coords for this viewport
    if (!this.isInspecting && !this.isFreeExploring) {
      this.defaultCamPos.copy(camDefaults.pos);
      this.defaultCamLook.copy(camDefaults.look);
      this.updateScrollCamera(this.scrollProgress);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();
    const elapsedTime = this.clock.getElapsedTime();

    if (this.sunRays && this.sunDisc) {
      const pulse = 1 + Math.sin(elapsedTime * 0.32) * 0.035;
      this.sunRays.scale.set(1.6 * pulse, 1.6 * pulse, 1.6);
      this.sunRays.rotation.z = elapsedTime * 0.012;
      this.sunDisc.scale.setScalar(1 + Math.sin(elapsedTime * 0.32) * 0.025);
    }

    if (this.isFreeExploring) {
      // OrbitControls updates camera directly
      this.controls.update();
    } else {
      // Mouse parallax
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

      // Smooth camera interpolation
      this.currentCamPos.lerp(this.targetCamPos, 0.045);
      this.currentLookAt.lerp(this.targetLookAt, 0.045);

      const mobile = this.isMobile();
      const parallaxStrengthX = this.isInspecting ? 0.3 : (mobile ? 0.5  : 1.4);
      const parallaxStrengthY = this.isInspecting ? 0.2 : (mobile ? 0.3  : 0.85);

      const parallaxX = this.mouse.x * parallaxStrengthX;
      const parallaxY = -this.mouse.y * parallaxStrengthY;

      this.camera.position.x = this.currentCamPos.x + parallaxX;
      this.camera.position.y = this.currentCamPos.y + parallaxY;
      this.camera.position.z = this.currentCamPos.z;

      this.camera.lookAt(
        this.currentLookAt.x + parallaxX * 0.4,
        this.currentLookAt.y + parallaxY * 0.4,
        this.currentLookAt.z
      );
    }

    // Animate all 3D world components
    if (this.terrain) this.terrain.update(elapsedTime);
    if (this.water) this.water.update(elapsedTime);
    if (this.foliage) this.foliage.update(elapsedTime);
    if (this.clouds) this.clouds.update(elapsedTime);
    if (this.birds) this.birds.update(elapsedTime);
    if (this.travel) this.travel.update(elapsedTime);
    if (this.hotspots) this.hotspots.update(elapsedTime);

    this.renderer.render(this.scene, this.camera);
  }
}
