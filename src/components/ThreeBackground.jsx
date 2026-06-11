import { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Helper for generating random numbers on a Gaussian (normal) distribution
    const randomNormal = (mean = 0, stdDev = 1) => {
      const u1 = Math.random();
      const u2 = Math.random();
      const randStdNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
      return mean + stdDev * randStdNormal;
    };

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 10;

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 3. Create Custom Glowing Particle Textures
    const createSharpTexture = () => {
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      const gradient = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.18, "rgba(0, 242, 254, 0.95)");
      gradient.addColorStop(0.45, "rgba(168, 85, 247, 0.35)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      const texture = new THREE.CanvasTexture(canvas);
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      return texture;
    };

    const createBlurTexture = () => {
      const size = 128;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      const gradient = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.55)");
      gradient.addColorStop(0.3, "rgba(0, 242, 254, 0.28)");
      gradient.addColorStop(0.7, "rgba(168, 85, 247, 0.08)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      const texture = new THREE.CanvasTexture(canvas);
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      return texture;
    };

    const sharpTexture = createSharpTexture();
    const blurTexture = createBlurTexture();

    const colorCyan = new THREE.Color("#00f2fe");
    const colorPurple = new THREE.Color("#a855f7");

    // Dynamic Galaxy Center based on viewport columns (Left side on desktop, center on mobile)
    const galaxyCenter = new THREE.Vector3();
    const updateGalaxyCenter = () => {
      if (window.innerWidth >= 1024) {
        galaxyCenter.set(-4.5, 0.1, 0.0);
      } else {
        galaxyCenter.set(0.0, 1.5, 0.0);
      }
    };
    updateGalaxyCenter();

    // ==========================================
    // LAYER 1: Deep Twinkling Background Star Field & Clusters (5,500 particles)
    // ==========================================
    const starsCount = 5500;
    const starsPositions = new Float32Array(starsCount * 3);
    const starsColors = new Float32Array(starsCount * 3);
    const starsTwinkleOffsets = new Float32Array(starsCount);
    const starsTwinkleSpeeds = new Float32Array(starsCount);

    for (let i = 0; i < starsCount; i++) {
      let x, y, z;
      if (i < 3500) {
        // Uniform background stars
        x = (Math.random() - 0.5) * 95;
        y = (Math.random() - 0.5) * 65;
        z = -40 + Math.random() * 30;
      } else if (i < 4500) {
        // Star Cluster 1: Upper Right
        x = 12.0 + randomNormal(0, 3.5);
        y = 8.0 + randomNormal(0, 3.5);
        z = -25.0 + randomNormal(0, 4.0);
      } else {
        // Star Cluster 2: Lower Left
        x = -12.0 + randomNormal(0, 4.0);
        y = -8.0 + randomNormal(0, 4.0);
        z = -30.0 + randomNormal(0, 5.0);
      }

      starsPositions[i * 3] = x;
      starsPositions[i * 3 + 1] = y;
      starsPositions[i * 3 + 2] = z;

      starsTwinkleOffsets[i] = Math.random() * Math.PI * 2;
      starsTwinkleSpeeds[i] = 0.5 + Math.random() * 2.0;

      const r = Math.random();
      let starColor = new THREE.Color("#ffffff");
      if (r < 0.18) {
        starColor = colorCyan.clone().lerp(new THREE.Color("#ffffff"), 0.4);
      } else if (r < 0.36) {
        starColor = colorPurple.clone().lerp(new THREE.Color("#ffffff"), 0.4);
      }

      starsColors[i * 3] = starColor.r;
      starsColors[i * 3 + 1] = starColor.g;
      starsColors[i * 3 + 2] = starColor.b;
    }

    const starsGeometry = new THREE.BufferGeometry();
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starsPositions, 3));
    starsGeometry.setAttribute("color", new THREE.BufferAttribute(starsColors, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.8,
    });

    const starsPoints = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starsPoints);

    // ==========================================
    // LAYER 2: Volumetric Nebula Bokeh Clouds (1,200 clouds)
    // ==========================================
    const nebulaCount = 1200;
    const nebulaPositions = new Float32Array(nebulaCount * 3);
    const nebulaColors = new Float32Array(nebulaCount * 3);
    const nebulaSpeeds = new Float32Array(nebulaCount);

    for (let i = 0; i < nebulaCount; i++) {
      const x = (Math.random() - 0.5) * 65;
      const y = (Math.random() - 0.5) * 45;
      const z = -25 + Math.random() * 20;

      nebulaPositions[i * 3] = x;
      nebulaPositions[i * 3 + 1] = y;
      nebulaPositions[i * 3 + 2] = z;

      const mixRatio = (x + 32.5) / 65;
      const mixedColor = colorCyan.clone().lerp(colorPurple, mixRatio + (Math.random() - 0.5) * 0.25);
      nebulaColors[i * 3] = mixedColor.r;
      nebulaColors[i * 3 + 1] = mixedColor.g;
      nebulaColors[i * 3 + 2] = mixedColor.b;

      nebulaSpeeds[i] = 0.02 + Math.random() * 0.08;
    }

    const nebulaGeometry = new THREE.BufferGeometry();
    nebulaGeometry.setAttribute("position", new THREE.BufferAttribute(nebulaPositions, 3));
    nebulaGeometry.setAttribute("color", new THREE.BufferAttribute(nebulaColors, 3));

    const nebulaMaterial = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      map: blurTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.18,
    });

    const nebulaPoints = new THREE.Points(nebulaGeometry, nebulaMaterial);
    scene.add(nebulaPoints);

    // ==========================================
    // LAYER 3: Ambient Cosmic Dust (3,000 fine points)
    // ==========================================
    const dustCount = 3000;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    const dustSpeeds = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      const x = (Math.random() - 0.5) * 36;
      const y = (Math.random() - 0.5) * 24;
      const z = -12 + Math.random() * 20;

      dustPositions[i * 3] = x;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = z;

      const mixRatio = (x + 18) / 36;
      const c = colorCyan.clone().lerp(colorPurple, mixRatio);
      dustColors[i * 3] = c.r;
      dustColors[i * 3 + 1] = c.g;
      dustColors[i * 3 + 2] = c.b;

      dustSpeeds[i] = 0.08 + Math.random() * 0.22;
    }

    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeometry.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));

    const dustMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.55,
    });

    const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustPoints);

    // ==========================================
    // LAYER 4: Rotating Spiral Galaxy behind Portrait (5,000 particles)
    // ==========================================
    const galaxyCount = 5000;
    const galaxyPositions = new Float32Array(galaxyCount * 3);
    const galaxyColors = new Float32Array(galaxyCount * 3);
    const galaxySpeeds = new Float32Array(galaxyCount);
    const galaxyRadii = new Float32Array(galaxyCount);
    const galaxyAngles = new Float32Array(galaxyCount);
    const galaxyArms = 4; // 4-armed spiral

    for (let i = 0; i < galaxyCount; i++) {
      // Exponential distribution to cluster particles tightly in the center
      const r = Math.pow(Math.random(), 2.2) * 8.0;
      galaxyRadii[i] = r;

      const armIndex = i % galaxyArms;
      const armAngle = (armIndex / galaxyArms) * Math.PI * 2;
      
      const twist = r * 0.9;
      const dispersion = randomNormal(0, 0.4) / (r + 0.6);
      const angle = armAngle + twist + dispersion;
      galaxyAngles[i] = angle;

      galaxyPositions[i * 3] = galaxyCenter.x + Math.cos(angle) * r;
      galaxyPositions[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * r;
      galaxyPositions[i * 3 + 2] = galaxyCenter.z + (Math.random() - 0.5) * 0.4;

      const colorType = Math.random();
      let c;
      if (colorType < 0.45) {
        c = colorCyan.clone().lerp(colorPurple, Math.random());
      } else if (colorType < 0.85) {
        c = new THREE.Color("#4f46e5").lerp(colorPurple, Math.random());
      } else {
        c = new THREE.Color("#06b6d4").lerp(new THREE.Color("#d946ef"), Math.random());
      }

      if (r < 1.2) {
        c.lerp(new THREE.Color("#ffffff"), 1.0 - (r / 1.2));
      }

      galaxyColors[i * 3] = c.r;
      galaxyColors[i * 3 + 1] = c.g;
      galaxyColors[i * 3 + 2] = c.b;

      // Orbit velocity decreases with distance from core (Keplerian-like drift)
      galaxySpeeds[i] = 0.015 + (1.2 / (r + 0.4)) * 0.035;
    }

    const galaxyGeometry = new THREE.BufferGeometry();
    galaxyGeometry.setAttribute("position", new THREE.BufferAttribute(galaxyPositions, 3));
    galaxyGeometry.setAttribute("color", new THREE.BufferAttribute(galaxyColors, 3));

    const galaxyMaterial = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.75,
    });

    const galaxyPoints = new THREE.Points(galaxyGeometry, galaxyMaterial);
    scene.add(galaxyPoints);

    // ==========================================
    // LAYER 5: Counter-Rotating Orbit Rings (600 particles)
    // ==========================================
    const orbitCount = 600;
    const orbitPositions = new Float32Array(orbitCount * 3);
    const orbitColors = new Float32Array(orbitCount * 3);
    const orbitAngles = new Float32Array(orbitCount);
    const orbitRadii = new Float32Array(orbitCount);
    const orbitSpeeds = new Float32Array(orbitCount);
    const orbitPhases = new Float32Array(orbitCount);

    for (let i = 0; i < orbitCount; i++) {
      let r, speed;
      if (i < 300) {
        // Inner Ring: tighter, faster, clockwise
        r = 2.1 + Math.random() * 0.4;
        speed = 0.25 + Math.random() * 0.2;
      } else {
        // Outer Ring: wider, slower, counter-clockwise
        r = 2.5 + Math.random() * 0.5;
        speed = -(0.15 + Math.random() * 0.15); // negative speed = CCW
      }
      
      orbitRadii[i] = r;
      orbitAngles[i] = Math.random() * Math.PI * 2;
      orbitSpeeds[i] = speed;
      orbitPhases[i] = Math.random() * Math.PI * 2;

      const angle = orbitAngles[i];
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      const z = Math.sin(angle) * (i < 300 ? 0.5 : -0.7);

      orbitPositions[i * 3] = galaxyCenter.x + x;
      orbitPositions[i * 3 + 1] = galaxyCenter.y + y;
      orbitPositions[i * 3 + 2] = galaxyCenter.z + z;

      const c = colorCyan.clone().lerp(new THREE.Color("#e0f2fe"), Math.random() * 0.4);
      if (Math.random() > 0.5) {
        c.lerp(colorPurple, Math.random());
      }
      orbitColors[i * 3] = c.r;
      orbitColors[i * 3 + 1] = c.g;
      orbitColors[i * 3 + 2] = c.b;
    }

    const orbitGeometry = new THREE.BufferGeometry();
    orbitGeometry.setAttribute("position", new THREE.BufferAttribute(orbitPositions, 3));
    orbitGeometry.setAttribute("color", new THREE.BufferAttribute(orbitColors, 3));

    const orbitMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9,
    });

    const orbitPoints = new THREE.Points(orbitGeometry, orbitMaterial);
    scene.add(orbitPoints);

    // ==========================================
    // LAYER 6: Cosmic Energy Streams (1,500 particles)
    // ==========================================
    const streamCount = 1500;
    const streamPositions = new Float32Array(streamCount * 3);
    const streamColors = new Float32Array(streamCount * 3);
    const streamSpeeds = new Float32Array(streamCount);
    const streamAngles = new Float32Array(streamCount);
    const streamRadii = new Float32Array(streamCount);
    const streamLifetimes = new Float32Array(streamCount);
    const streamMaxLifetimes = new Float32Array(streamCount);

    for (let i = 0; i < streamCount; i++) {
      const r = Math.random() * 0.5;
      streamRadii[i] = r;
      streamAngles[i] = Math.random() * Math.PI * 2;
      streamSpeeds[i] = 0.04 + Math.random() * 0.06;
      streamLifetimes[i] = Math.random();
      streamMaxLifetimes[i] = 0.8 + Math.random() * 1.2;

      const angle = streamAngles[i];
      streamPositions[i * 3] = galaxyCenter.x + Math.cos(angle) * r;
      streamPositions[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * r;
      streamPositions[i * 3 + 2] = galaxyCenter.z + (Math.random() - 0.5) * 0.2;

      const c = colorCyan.clone().lerp(new THREE.Color("#d946ef"), Math.random() * 0.5);
      streamColors[i * 3] = c.r;
      streamColors[i * 3 + 1] = c.g;
      streamColors[i * 3 + 2] = c.b;
    }

    const streamGeometry = new THREE.BufferGeometry();
    streamGeometry.setAttribute("position", new THREE.BufferAttribute(streamPositions, 3));
    streamGeometry.setAttribute("color", new THREE.BufferAttribute(streamColors, 3));

    const streamMaterial = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.8,
    });

    const streamPoints = new THREE.Points(streamGeometry, streamMaterial);
    scene.add(streamPoints);

    // ==========================================
    // LAYER 7: Expanding Energy Ripple Waves (450 particles)
    // ==========================================
    const waveCount = 3;
    const waveParticlesPerWave = 150;
    const totalWaveParticles = waveCount * waveParticlesPerWave;
    const wavePositions = new Float32Array(totalWaveParticles * 3);
    const waveColors = new Float32Array(totalWaveParticles * 3);
    const waveRadii = new Float32Array(waveCount);
    const waveSpeeds = new Float32Array(waveCount);
    const waveOpacities = new Float32Array(waveCount);

    for (let w = 0; w < waveCount; w++) {
      waveRadii[w] = (w / waveCount) * 5.0 + 0.5;
      waveSpeeds[w] = 0.025 + Math.random() * 0.015;
      waveOpacities[w] = 0.0;
    }

    for (let i = 0; i < totalWaveParticles; i++) {
      const w = i % waveCount;
      const pIdx = Math.floor(i / waveCount);
      const angle = (pIdx / waveParticlesPerWave) * Math.PI * 2;

      wavePositions[i * 3] = galaxyCenter.x + Math.cos(angle) * waveRadii[w];
      wavePositions[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * waveRadii[w];
      wavePositions[i * 3 + 2] = galaxyCenter.z;

      const c = colorCyan.clone().lerp(colorPurple, Math.random() * 0.6);
      waveColors[i * 3] = c.r;
      waveColors[i * 3 + 1] = c.g;
      waveColors[i * 3 + 2] = c.b;
    }

    const waveGeometry = new THREE.BufferGeometry();
    waveGeometry.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
    waveGeometry.setAttribute("color", new THREE.BufferAttribute(waveColors, 3));

    const waveMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.8,
    });

    const wavePoints = new THREE.Points(waveGeometry, waveMaterial);
    scene.add(wavePoints);

    // ==========================================
    // LAYER 8: Cursor Trails (80 particles)
    // ==========================================
    const trailCount = 80;
    const trailPositions = new Float32Array(trailCount * 3);
    const trailColors = new Float32Array(trailCount * 3);

    for (let i = 0; i < trailCount; i++) {
      trailPositions[i * 3] = 9999;
      trailPositions[i * 3 + 1] = 9999;
      trailPositions[i * 3 + 2] = 0;

      const ratio = i / trailCount;
      const mixedColor = colorCyan.clone().lerp(colorPurple, ratio);
      trailColors[i * 3] = mixedColor.r;
      trailColors[i * 3 + 1] = mixedColor.g;
      trailColors[i * 3 + 2] = mixedColor.b;
    }

    const trailGeometry = new THREE.BufferGeometry();
    trailGeometry.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
    trailGeometry.setAttribute("color", new THREE.BufferAttribute(trailColors, 3));

    const trailMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.75,
    });

    const trailPoints = new THREE.Points(trailGeometry, trailMaterial);
    scene.add(trailPoints);

    // ==========================================
    // Mouse and Scroll Parallax Mechanics
    // ==========================================
    const mouse = { x: 9999, y: 9999, targetX: 9999, targetY: 9999, active: false };
    const scroll = { y: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      mouse.active = true;
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 23;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 15;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = 9999;
      mouse.targetY = 9999;
    };

    const handleScroll = () => {
      scroll.targetY = window.scrollY / window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);

    const startTime = performance.now();

    // ==========================================
    // RENDER & PHYSICAL DRIFT ANIMATION LOOP
    // ==========================================
    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) / 1000;

      // Mouse & Scroll smooth interpolation
      if (mouse.active) {
        if (mouse.x === 9999) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.05;
          mouse.y += (mouse.targetY - mouse.y) * 0.05;
        }
      } else {
        mouse.x += (9999 - mouse.x) * 0.05;
        mouse.y += (9999 - mouse.y) * 0.05;
      }
      scroll.y += (scroll.targetY - scroll.y) * 0.05;

      // 1. Background Twinkling Stars Update
      const starsColorsAttr = starsGeometry.attributes.color;
      for (let i = 0; i < starsCount; i++) {
        const idx = i * 3;
        const speed = starsTwinkleSpeeds[i];
        const offset = starsTwinkleOffsets[i];
        const brightness = 0.55 + Math.sin(elapsedTime * speed + offset) * 0.45;
        
        starsColorsAttr.array[idx]     = starsColors[idx] * brightness;
        starsColorsAttr.array[idx + 1] = starsColors[idx + 1] * brightness;
        starsColorsAttr.array[idx + 2] = starsColors[idx + 2] * brightness;
      }
      starsColorsAttr.needsUpdate = true;

      // 2. Nebula Clouds drift
      const nebulaPosAttr = nebulaGeometry.attributes.position;
      for (let i = 0; i < nebulaCount; i++) {
        const idxY = i * 3 + 1;
        const drift = Math.sin(elapsedTime * nebulaSpeeds[i] * 0.5 + i) * 0.05;
        nebulaPosAttr.array[idxY] = nebulaPositions[idxY] + drift;
      }
      nebulaPosAttr.needsUpdate = true;

      // 3. Ambient Cosmic Dust Drift & Mouse interaction
      const dustPosAttr = dustGeometry.attributes.position;
      for (let i = 0; i < dustCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        const idxZ = i * 3 + 2;

        const initX = dustPositions[idxX];
        const initY = dustPositions[idxY];
        const initZ = dustPositions[idxZ];

        const wave = Math.sin(initX * 0.12 + elapsedTime * 0.2 + dustSpeeds[i]) * 
                     Math.cos(initZ * 0.1 + elapsedTime * 0.15);
        let currentY = initY + wave * 0.8;
        let currentX = initX;

        if (mouse.active) {
          const dx = initX - mouse.x;
          const dy = initY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 4.5) {
            const force = (4.5 - dist) * 0.05;
            currentX += (dx / dist) * force;
            currentY += (dy / dist) * force;
          }
        }

        dustPosAttr.array[idxX] = currentX;
        dustPosAttr.array[idxY] = currentY;
      }
      dustPosAttr.needsUpdate = true;

      // 4. Spiral Galaxy Rotation
      const galaxyPosAttr = galaxyGeometry.attributes.position;
      for (let i = 0; i < galaxyCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        const idxZ = i * 3 + 2;

        const r = galaxyRadii[i];
        galaxyAngles[i] += galaxySpeeds[i] * 0.06;
        const angle = galaxyAngles[i];

        galaxyPosAttr.array[idxX] = galaxyCenter.x + Math.cos(angle) * r;
        galaxyPosAttr.array[idxY] = galaxyCenter.y + Math.sin(angle) * r;
        galaxyPosAttr.array[idxZ] = galaxyCenter.z + Math.sin(elapsedTime * 0.5 + r) * 0.05;
      }
      galaxyPosAttr.needsUpdate = true;

      // 5. Counter-Rotating Orbit Rings Revolution
      const orbitPosAttr = orbitGeometry.attributes.position;
      for (let i = 0; i < orbitCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        const idxZ = i * 3 + 2;

        const r = orbitRadii[i];
        orbitAngles[i] += orbitSpeeds[i] * 0.025;
        const angle = orbitAngles[i];
        const phase = orbitPhases[i];

        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        const z = Math.sin(angle * 1.5 + phase) * (i < 300 ? 0.4 : -0.5);

        orbitPosAttr.array[idxX] = galaxyCenter.x + x;
        orbitPosAttr.array[idxY] = galaxyCenter.y + y;
        orbitPosAttr.array[idxZ] = galaxyCenter.z + z;
      }
      orbitPosAttr.needsUpdate = true;

      // 6. Cosmic Energy Streams update
      const streamPosAttr = streamGeometry.attributes.position;
      const streamColorsAttr = streamGeometry.attributes.color;
      for (let i = 0; i < streamCount; i++) {
        streamLifetimes[i] += 0.01;
        if (streamLifetimes[i] >= streamMaxLifetimes[i]) {
          streamLifetimes[i] = 0;
          streamRadii[i] = Math.random() * 0.3;
          streamAngles[i] = Math.random() * Math.PI * 2;
        }

        streamRadii[i] += streamSpeeds[i];
        streamAngles[i] += 0.06 / (streamRadii[i] + 0.3);

        const r = streamRadii[i];
        const angle = streamAngles[i];

        streamPosAttr.array[i * 3]     = galaxyCenter.x + Math.cos(angle) * r;
        streamPosAttr.array[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * r;
        streamPosAttr.array[i * 3 + 2] = galaxyCenter.z + Math.sin(elapsedTime * 2 + r) * 0.08;

        const lifeRatio = streamLifetimes[i] / streamMaxLifetimes[i];
        const opacity = Math.sin(lifeRatio * Math.PI) * 0.8;
        const idx = i * 3;
        streamColorsAttr.array[idx]     = streamColors[idx] * opacity;
        streamColorsAttr.array[idx + 1] = streamColors[idx + 1] * opacity;
        streamColorsAttr.array[idx + 2] = streamColors[idx + 2] * opacity;
      }
      streamPosAttr.needsUpdate = true;
      streamColorsAttr.needsUpdate = true;

      // 7. Expanding Energy Ripple Waves update
      const wavePosAttr = waveGeometry.attributes.position;
      const waveColorAttr = waveGeometry.attributes.color;

      for (let w = 0; w < waveCount; w++) {
        waveRadii[w] += waveSpeeds[w];
        if (waveRadii[w] > 5.0) {
          waveRadii[w] = 0.5;
        }
        waveOpacities[w] = (1.0 - (waveRadii[w] / 5.0)) * 0.55;
      }

      for (let i = 0; i < totalWaveParticles; i++) {
        const w = i % waveCount;
        const pIdx = Math.floor(i / waveCount);
        const angle = (pIdx / waveParticlesPerWave) * Math.PI * 2;

        const r = waveRadii[w];
        wavePosAttr.array[i * 3]     = galaxyCenter.x + Math.cos(angle) * r;
        wavePosAttr.array[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * r;
        wavePosAttr.array[i * 3 + 2] = galaxyCenter.z + Math.sin(elapsedTime * 1.5 + angle) * 0.06;

        const idx = i * 3;
        waveColorAttr.array[idx]     = waveColors[idx] * waveOpacities[w];
        waveColorAttr.array[idx + 1] = waveColors[idx + 1] * waveOpacities[w];
        waveColorAttr.array[idx + 2] = waveColors[idx + 2] * waveOpacities[w];
      }
      wavePosAttr.needsUpdate = true;
      waveColorAttr.needsUpdate = true;

      // 8. Snake Trail follow physics
      const trailPosAttr = trailGeometry.attributes.position;
      if (mouse.active) {
        trailPositions[0] = mouse.x;
        trailPositions[1] = mouse.y;
        trailPositions[2] = 0.5;
      } else {
        trailPositions[0] = 9999;
        trailPositions[1] = 9999;
        trailPositions[2] = -9999;
      }

      for (let i = trailCount - 1; i > 0; i--) {
        const tIdx = i * 3;
        const pIdx = (i - 1) * 3;

        trailPositions[tIdx]     += (trailPositions[pIdx]     - trailPositions[tIdx])     * 0.18;
        trailPositions[tIdx + 1] += (trailPositions[pIdx + 1] - trailPositions[tIdx + 1]) * 0.18;
        trailPositions[tIdx + 2] += (trailPositions[pIdx + 2] - trailPositions[tIdx + 2]) * 0.18;
      }

      for (let k = 0; k < trailCount * 3; k++) {
        trailPosAttr.array[k] = trailPositions[k];
      }
      trailPosAttr.needsUpdate = true;

      // 9. Base Rotational Drift Parallax on scroll
      const baseRotationY = elapsedTime * 0.006;
      starsPoints.rotation.y = baseRotationY * 0.3;
      nebulaPoints.rotation.y = baseRotationY * 0.45;
      dustPoints.rotation.y = baseRotationY * 0.7;
      galaxyPoints.rotation.y = baseRotationY * 0.4;
      orbitPoints.rotation.y = baseRotationY * 0.6;
      streamPoints.rotation.y = baseRotationY * 0.5;
      wavePoints.rotation.y = baseRotationY * 0.4;
      trailPoints.rotation.y = baseRotationY * 0.5;

      const baseRotationX = scroll.y * 0.08;
      starsPoints.rotation.x = baseRotationX * 0.4;
      nebulaPoints.rotation.x = baseRotationX * 0.5;
      dustPoints.rotation.x = baseRotationX * 0.8;
      galaxyPoints.rotation.x = baseRotationX * 0.6;
      orbitPoints.rotation.x = baseRotationX * 0.6;
      streamPoints.rotation.x = baseRotationX * 0.5;
      wavePoints.rotation.x = baseRotationX * 0.5;
      trailPoints.rotation.x = baseRotationX * 0.6;

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      updateGalaxyCenter();
    };

    window.addEventListener("resize", handleResize);

    // Clean up
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      sharpTexture.dispose();
      blurTexture.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
      nebulaGeometry.dispose();
      nebulaMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      galaxyGeometry.dispose();
      galaxyMaterial.dispose();
      orbitGeometry.dispose();
      orbitMaterial.dispose();
      streamGeometry.dispose();
      streamMaterial.dispose();
      waveGeometry.dispose();
      waveMaterial.dispose();
      trailGeometry.dispose();
      trailMaterial.dispose();
    };
  }, []);

  return (
    <>
      {/* GPU Accelerated background gradient & auroras */}
      <div className="fixed inset-0 bg-[#02020a] z-[-3] overflow-hidden select-none pointer-events-none">
        {/* Navy/Dark space backing overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#02020f] via-[#04041b] to-[#020207] opacity-95" />

        {/* Aurora-like energy cloud 1 (Cyan Left side) */}
        <div 
          className="absolute -top-[20%] -left-[15%] w-[80vw] h-[80vh] rounded-full bg-cyan-500/8 blur-[130px] animate-pulse-glow" 
          style={{ animationDuration: "18s", animationDelay: "0s" }} 
        />
        
        {/* Aurora-like energy cloud 2 (Purple Right side) */}
        <div 
          className="absolute -bottom-[20%] -right-[15%] w-[80vw] h-[80vh] rounded-full bg-purple-500/8 blur-[130px] animate-pulse-glow" 
          style={{ animationDuration: "22s", animationDelay: "-5s" }} 
        />

        {/* Aurora-like energy cloud 3 (Deep Blue center glow) */}
        <div 
          className="absolute top-[20%] left-[20%] w-[65vw] h-[65vh] rounded-full bg-blue-600/5 blur-[120px] animate-pulse-glow" 
          style={{ animationDuration: "20s", animationDelay: "-9s" }} 
        />
      </div>

      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[-2]"
      />
    </>
  );
};

export default ThreeBackground;
