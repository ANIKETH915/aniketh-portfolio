import { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeBackground = ({ particleScale = 1 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const countScale =
      (prefersReducedMotion ? 0.6 : 1) * (isMobile ? 0.7 : 1) * Math.max(0.25, particleScale);
    const speedScale = prefersReducedMotion ? 0.5 : 1;

    const randomNormal = (mean = 0, stdDev = 1) => {
      const u1 = Math.random();
      const u2 = Math.random();
      const randStdNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
      return mean + stdDev * randStdNormal;
    };

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02020a, 0.0085);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));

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
      gradient.addColorStop(0.18, "rgba(0, 212, 255, 0.95)");
      gradient.addColorStop(0.45, "rgba(123, 97, 255, 0.35)");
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
      gradient.addColorStop(0.3, "rgba(0, 212, 255, 0.28)");
      gradient.addColorStop(0.7, "rgba(123, 97, 255, 0.08)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      const texture = new THREE.CanvasTexture(canvas);
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;
      return texture;
    };

    const createGlowTexture = () => {
      const size = 256;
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
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.35)");
      gradient.addColorStop(0.15, "rgba(0, 212, 255, 0.22)");
      gradient.addColorStop(0.45, "rgba(123, 97, 255, 0.1)");
      gradient.addColorStop(0.75, "rgba(123, 97, 255, 0.03)");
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
    const glowTexture = createGlowTexture();

    const colorCyan = new THREE.Color("#00D4FF");
    const colorPurple = new THREE.Color("#7B61FF");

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
    // LAYER 1: Deep Twinkling Background Star Field & Clusters
    // ==========================================
    const starsCount = Math.floor(4200 * countScale);
    const starsPositions = new Float32Array(starsCount * 3);
    const starsColors = new Float32Array(starsCount * 3);
    const starsTwinkleOffsets = new Float32Array(starsCount);
    const starsTwinkleSpeeds = new Float32Array(starsCount);

    const cluster1Threshold = Math.floor(starsCount * 0.636);
    const cluster2Threshold = Math.floor(starsCount * 0.818);

    for (let i = 0; i < starsCount; i++) {
      let x, y, z;
      if (i < cluster1Threshold) {
        x = (Math.random() - 0.5) * 95;
        y = (Math.random() - 0.5) * 65;
        z = -40 + Math.random() * 30;
      } else if (i < cluster2Threshold) {
        x = 12.0 + randomNormal(0, 3.5);
        y = 8.0 + randomNormal(0, 3.5);
        z = -25.0 + randomNormal(0, 4.0);
      } else {
        x = -12.0 + randomNormal(0, 4.0);
        y = -8.0 + randomNormal(0, 4.0);
        z = -30.0 + randomNormal(0, 5.0);
      }

      starsPositions[i * 3] = x;
      starsPositions[i * 3 + 1] = y;
      starsPositions[i * 3 + 2] = z;

      starsTwinkleOffsets[i] = Math.random() * Math.PI * 2;
      starsTwinkleSpeeds[i] = 0.25 + Math.random() * 0.65;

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
      size: 0.075,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.78,
    });

    const starsPoints = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starsPoints);

    // ==========================================
    // LAYER 2: Volumetric Nebula Bokeh Clouds
    // ==========================================
    const nebulaCount = Math.floor(1200 * countScale);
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

      nebulaSpeeds[i] = (0.02 + Math.random() * 0.08) * speedScale;
    }

    const nebulaGeometry = new THREE.BufferGeometry();
    nebulaGeometry.setAttribute("position", new THREE.BufferAttribute(nebulaPositions, 3));
    nebulaGeometry.setAttribute("color", new THREE.BufferAttribute(nebulaColors, 3));

    const nebulaMaterial = new THREE.PointsMaterial({
      size: 2.15,
      vertexColors: true,
      transparent: true,
      map: blurTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.145,
    });

    const nebulaPoints = new THREE.Points(nebulaGeometry, nebulaMaterial);
    scene.add(nebulaPoints);

    // ==========================================
    // LAYER 3: Ambient Cosmic Dust
    // ==========================================
    const dustCount = Math.floor(2200 * countScale);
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

      dustSpeeds[i] = (0.08 + Math.random() * 0.22) * speedScale;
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
      opacity: 0.42,
    });

    const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustPoints);

    // ==========================================
    // LAYER 4: Rotating Spiral Galaxy behind Portrait
    // ==========================================
    const galaxyCount = Math.floor(3600 * countScale);
    const galaxyPositions = new Float32Array(galaxyCount * 3);
    const galaxyColors = new Float32Array(galaxyCount * 3);
    const galaxySpeeds = new Float32Array(galaxyCount);
    const galaxyRadii = new Float32Array(galaxyCount);
    const galaxyAngles = new Float32Array(galaxyCount);
    const galaxyArms = 4;

    for (let i = 0; i < galaxyCount; i++) {
      const r = Math.pow(Math.random(), 1.4) * 8.0;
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
        c = colorCyan.clone().lerp(colorPurple, 0.4 + Math.random() * 0.6);
      } else {
        c = colorCyan.clone().lerp(colorPurple, Math.random() * 0.5);
      }

      if (r < 1.2) {
        c.lerp(new THREE.Color("#ffffff"), 1.0 - r / 1.2);
      }

      galaxyColors[i * 3] = c.r;
      galaxyColors[i * 3 + 1] = c.g;
      galaxyColors[i * 3 + 2] = c.b;

      galaxySpeeds[i] = (0.015 + (1.2 / (r + 0.4)) * 0.035) * speedScale;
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
      opacity: 0.48,
    });

    const galaxyPoints = new THREE.Points(galaxyGeometry, galaxyMaterial);
    scene.add(galaxyPoints);

    // ==========================================
    // LAYER 5: Counter-Rotating Orbit Rings
    // ==========================================
    const orbitCount = Math.floor(400 * countScale);
    const orbitPositions = new Float32Array(orbitCount * 3);
    const orbitColors = new Float32Array(orbitCount * 3);
    const orbitAngles = new Float32Array(orbitCount);
    const orbitRadii = new Float32Array(orbitCount);
    const orbitSpeeds = new Float32Array(orbitCount);
    const orbitPhases = new Float32Array(orbitCount);
    const innerOrbitThreshold = Math.floor(orbitCount * 0.5);

    for (let i = 0; i < orbitCount; i++) {
      let r, speed;
      if (i < innerOrbitThreshold) {
        r = 2.1 + Math.random() * 0.4;
        speed = (0.25 + Math.random() * 0.2) * speedScale;
      } else {
        r = 2.5 + Math.random() * 0.5;
        speed = -(0.15 + Math.random() * 0.15) * speedScale;
      }

      orbitRadii[i] = r;
      orbitAngles[i] = Math.random() * Math.PI * 2;
      orbitSpeeds[i] = speed;
      orbitPhases[i] = Math.random() * Math.PI * 2;

      const angle = orbitAngles[i];
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      const z = Math.sin(angle) * (i < innerOrbitThreshold ? 0.5 : -0.7);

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
      opacity: 0.5,
    });

    const orbitPoints = new THREE.Points(orbitGeometry, orbitMaterial);
    scene.add(orbitPoints);

    // ==========================================
    // LAYER 6: Cosmic Energy Streams
    // ==========================================
    const streamCount = Math.floor(800 * countScale);
    const streamPositions = new Float32Array(streamCount * 3);
    const streamColors = new Float32Array(streamCount * 3);
    const streamSpeeds = new Float32Array(streamCount);
    const streamAngles = new Float32Array(streamCount);
    const streamRadii = new Float32Array(streamCount);
    const streamLifetimes = new Float32Array(streamCount);

    for (let i = 0; i < streamCount; i++) {
      streamRadii[i] = 0.8 + (i % 12) * 0.18;
      streamAngles[i] = (i / streamCount) * Math.PI * 2;
      streamSpeeds[i] = (0.04 + (i % 8) * 0.008) * speedScale;
      streamLifetimes[i] = (i % 20) * 0.31;

      const angle = streamAngles[i];
      streamPositions[i * 3] = galaxyCenter.x + Math.cos(angle) * streamRadii[i];
      streamPositions[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * streamRadii[i];
      streamPositions[i * 3 + 2] = galaxyCenter.z + ((i % 5) - 2) * 0.04;

      const c = colorCyan.clone().lerp(colorPurple, Math.random() * 0.55);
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
      opacity: 0.36,
    });

    const streamPoints = new THREE.Points(streamGeometry, streamMaterial);
    scene.add(streamPoints);

    // ==========================================
    // LAYER 7: Expanding Energy Ripple Waves
    // ==========================================
    const waveCount = 3;
    const waveParticlesPerWave = Math.max(60, Math.floor(150 * countScale));
    const totalWaveParticles = waveCount * waveParticlesPerWave;
    const wavePositions = new Float32Array(totalWaveParticles * 3);
    const waveColors = new Float32Array(totalWaveParticles * 3);
    const waveRadii = new Float32Array(waveCount);
    const waveOpacities = new Float32Array(waveCount);

    for (let w = 0; w < waveCount; w++) {
      waveRadii[w] = [1.8, 3.2, 4.6][w];
      waveOpacities[w] = 0.16;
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
      opacity: 0.32,
    });

    const wavePoints = new THREE.Points(waveGeometry, waveMaterial);
    scene.add(wavePoints);

    // ==========================================
    // LAYER 8: Cursor Trails
    // ==========================================
    const trailCount = Math.max(32, Math.floor(80 * countScale));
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
      opacity: 0.62,
    });

    const trailPoints = new THREE.Points(trailGeometry, trailMaterial);
    scene.add(trailPoints);

    // ==========================================
    // LAYER 9: Sparse Neural Network
    // ==========================================
    const neuralNodeCount = 24;
    const neuralNodes = [];
    for (let i = 0; i < neuralNodeCount; i++) {
      neuralNodes.push({
        x: (Math.random() - 0.5) * 42,
        y: (Math.random() - 0.5) * 30,
        z: -10 + Math.random() * 14,
      });
    }

    const maxConnectDist = 11;
    const neuralLinePositions = [];
    const neuralLineColors = [];
    const neuralBaseColors = [];

    for (let i = 0; i < neuralNodeCount; i++) {
      for (let j = i + 1; j < neuralNodeCount; j++) {
        const dx = neuralNodes[i].x - neuralNodes[j].x;
        const dy = neuralNodes[i].y - neuralNodes[j].y;
        const dz = neuralNodes[i].z - neuralNodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxConnectDist) {
          neuralLinePositions.push(
            neuralNodes[i].x,
            neuralNodes[i].y,
            neuralNodes[i].z,
            neuralNodes[j].x,
            neuralNodes[j].y,
            neuralNodes[j].z
          );
          const mix = dist / maxConnectDist;
          const c = colorCyan.clone().lerp(colorPurple, mix + (Math.random() - 0.5) * 0.15);
          neuralLineColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
          neuralBaseColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
        }
      }
    }

    const neuralGeometry = new THREE.BufferGeometry();
    neuralGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(neuralLinePositions, 3)
    );
    neuralGeometry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(neuralLineColors, 3)
    );

    const neuralMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const neuralNetwork = new THREE.LineSegments(neuralGeometry, neuralMaterial);
    scene.add(neuralNetwork);

    const neuralNodePositions = new Float32Array(neuralNodeCount * 3);
    const neuralNodeColors = new Float32Array(neuralNodeCount * 3);
    for (let i = 0; i < neuralNodeCount; i++) {
      neuralNodePositions[i * 3] = neuralNodes[i].x;
      neuralNodePositions[i * 3 + 1] = neuralNodes[i].y;
      neuralNodePositions[i * 3 + 2] = neuralNodes[i].z;
      const c = colorCyan.clone().lerp(colorPurple, Math.random());
      neuralNodeColors[i * 3] = c.r;
      neuralNodeColors[i * 3 + 1] = c.g;
      neuralNodeColors[i * 3 + 2] = c.b;
    }

    const neuralNodeGeometry = new THREE.BufferGeometry();
    neuralNodeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(neuralNodePositions, 3)
    );
    neuralNodeGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(neuralNodeColors, 3)
    );

    const neuralNodeMaterial = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.35,
    });

    const neuralNodePoints = new THREE.Points(neuralNodeGeometry, neuralNodeMaterial);
    scene.add(neuralNodePoints);

    // ==========================================
    // LAYER 9b: Soft Floating Ambient Orbs (mid-depth bloom)
    // ==========================================
    const orbCount = Math.max(6, Math.floor(10 * countScale));
    const orbPositions = new Float32Array(orbCount * 3);
    const orbBase = [];
    for (let i = 0; i < orbCount; i++) {
      const x = (Math.random() - 0.5) * 28;
      const y = (Math.random() - 0.5) * 18;
      const z = -8 + Math.random() * 10;
      orbPositions[i * 3] = x;
      orbPositions[i * 3 + 1] = y;
      orbPositions[i * 3 + 2] = z;
      orbBase.push({
        x,
        y,
        z,
        phase: Math.random() * Math.PI * 2,
        speed: (0.12 + Math.random() * 0.18) * speedScale,
        amp: 0.35 + Math.random() * 0.55,
      });
    }

    const orbGeometry = new THREE.BufferGeometry();
    orbGeometry.setAttribute("position", new THREE.BufferAttribute(orbPositions, 3));

    const orbMaterial = new THREE.PointsMaterial({
      size: 3.8,
      map: glowTexture,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: colorCyan.clone().lerp(colorPurple, 0.42),
      sizeAttenuation: true,
    });

    const orbPoints = new THREE.Points(orbGeometry, orbMaterial);
    scene.add(orbPoints);

    // ==========================================
    // LAYER 9c: Digital Constellation Lines (AI motif)
    // ==========================================
    const constellationNodeCount = Math.max(14, Math.floor(18 * countScale));
    const constellationNodes = [];
    for (let i = 0; i < constellationNodeCount; i++) {
      constellationNodes.push({
        x: (Math.random() - 0.5) * 48,
        y: (Math.random() - 0.5) * 32,
        z: -22 + Math.random() * 8,
      });
    }

    const constellationPositions = [];
    const constellationColors = [];
    const constellationMaxDist = 14;
    for (let i = 0; i < constellationNodeCount; i++) {
      for (let j = i + 1; j < constellationNodeCount; j++) {
        const dx = constellationNodes[i].x - constellationNodes[j].x;
        const dy = constellationNodes[i].y - constellationNodes[j].y;
        const dz = constellationNodes[i].z - constellationNodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < constellationMaxDist && Math.random() > 0.55) {
          constellationPositions.push(
            constellationNodes[i].x,
            constellationNodes[i].y,
            constellationNodes[i].z,
            constellationNodes[j].x,
            constellationNodes[j].y,
            constellationNodes[j].z
          );
          const c = colorCyan.clone().lerp(colorPurple, dist / constellationMaxDist);
          constellationColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
        }
      }
    }

    const constellationGeometry = new THREE.BufferGeometry();
    constellationGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(constellationPositions, 3)
    );
    constellationGeometry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(constellationColors, 3)
    );

    const constellationMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.055,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const constellationLines = new THREE.LineSegments(
      constellationGeometry,
      constellationMaterial
    );
    scene.add(constellationLines);

    // ==========================================
    // LAYER 9d: Soft White Highlight Specks (cinematic sparkle)
    // ==========================================
    const sparkleCount = Math.floor(420 * countScale);
    const sparklePositions = new Float32Array(sparkleCount * 3);
    const sparkleColors = new Float32Array(sparkleCount * 3);
    const sparklePhases = new Float32Array(sparkleCount);
    for (let i = 0; i < sparkleCount; i++) {
      sparklePositions[i * 3] = (Math.random() - 0.5) * 70;
      sparklePositions[i * 3 + 1] = (Math.random() - 0.5) * 48;
      sparklePositions[i * 3 + 2] = -35 + Math.random() * 18;
      sparklePhases[i] = Math.random() * Math.PI * 2;
      const w = 0.75 + Math.random() * 0.25;
      sparkleColors[i * 3] = w;
      sparkleColors[i * 3 + 1] = w;
      sparkleColors[i * 3 + 2] = w;
    }

    const sparkleGeometry = new THREE.BufferGeometry();
    sparkleGeometry.setAttribute("position", new THREE.BufferAttribute(sparklePositions, 3));
    sparkleGeometry.setAttribute("color", new THREE.BufferAttribute(sparkleColors, 3));

    const sparkleMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.55,
    });

    const sparklePoints = new THREE.Points(sparkleGeometry, sparkleMaterial);
    scene.add(sparklePoints);

    // ==========================================
    // LAYER 10: Mouse-Reactive Soft Glow
    // ==========================================
    const glowPosition = new Float32Array([0, 0, -2.5]);
    const glowGeometry = new THREE.BufferGeometry();
    glowGeometry.setAttribute("position", new THREE.BufferAttribute(glowPosition, 3));

    const glowColor = colorCyan.clone().lerp(colorPurple, 0.45);
    const glowMaterial = new THREE.PointsMaterial({
      size: 6.4,
      map: glowTexture,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: glowColor,
    });

    const glowPoint = new THREE.Points(glowGeometry, glowMaterial);
    scene.add(glowPoint);

    const glowTarget = { x: 0, y: 0 };

    // ==========================================
    // Mouse and Scroll Parallax Mechanics
    // ==========================================
    const mouse = { x: 9999, y: 9999, targetX: 9999, targetY: 9999, active: false };
    const scroll = { y: 0, targetY: 0 };
    const cameraTarget = { x: 0, y: 0 };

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

    let animationFrameId;
    let isVisible = true;
    let isScrolling = false;
    let frameSkip = 0;
    let unsubScroll = () => {};

    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibility);

    import("@/hooks/scrollActivity").then(({ onScrollActivity }) => {
      unsubScroll = onScrollActivity((active) => {
        isScrolling = active;
      });
    });

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      // Hard pause GPU draws while scrolling — resume when idle
      if (isScrolling) return;

      // Idle: ~30fps to cut iGPU bandwidth
      frameSkip = (frameSkip + 1) % 2;
      if (frameSkip !== 0) return;

      const elapsedTime = (performance.now() - startTime) / 1000;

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

      const normMouseX = mouse.active ? mouse.x / 23 : 0;
      const normMouseY = mouse.active ? mouse.y / 15 : 0;
      cameraTarget.x = normMouseX * 0.18;
      cameraTarget.y = normMouseY * 0.12;

      if (mouse.active) {
        glowTarget.x = mouse.x;
        glowTarget.y = mouse.y;
      } else {
        glowTarget.x += (0 - glowTarget.x) * 0.02;
        glowTarget.y += (0 - glowTarget.y) * 0.02;
      }
      glowPosition[0] += (glowTarget.x - glowPosition[0]) * 0.035;
      glowPosition[1] += (glowTarget.y - glowPosition[1]) * 0.035;
      glowGeometry.attributes.position.needsUpdate = true;
      glowMaterial.opacity = 0.09 + Math.sin(elapsedTime * 0.45) * 0.04;

      // Ambient orbs — slow float
      const orbPosAttr = orbGeometry.attributes.position;
      for (let i = 0; i < orbCount; i++) {
        const b = orbBase[i];
        orbPosAttr.array[i * 3] =
          b.x + Math.sin(elapsedTime * b.speed + b.phase) * b.amp;
        orbPosAttr.array[i * 3 + 1] =
          b.y + Math.cos(elapsedTime * b.speed * 0.85 + b.phase) * b.amp * 0.7;
        orbPosAttr.array[i * 3 + 2] = b.z;
      }
      orbPosAttr.needsUpdate = true;

      // Soft white sparkles
      const sparkleColorAttr = sparkleGeometry.attributes.color;
      for (let i = 0; i < sparkleCount; i++) {
        const idx = i * 3;
        const tw =
          0.35 + Math.sin(elapsedTime * (0.35 + (i % 7) * 0.08) * speedScale + sparklePhases[i]) * 0.55;
        sparkleColorAttr.array[idx] = sparkleColors[idx] * tw;
        sparkleColorAttr.array[idx + 1] = sparkleColors[idx + 1] * tw;
        sparkleColorAttr.array[idx + 2] = sparkleColors[idx + 2] * tw;
      }
      sparkleColorAttr.needsUpdate = true;

      constellationMaterial.opacity =
        0.04 + Math.sin(elapsedTime * 0.22 * speedScale) * 0.025;

      const starsColorsAttr = starsGeometry.attributes.color;
      for (let i = 0; i < starsCount; i++) {
        const idx = i * 3;
        const speed = starsTwinkleSpeeds[i] * speedScale;
        const offset = starsTwinkleOffsets[i];
        const brightness = 0.55 + Math.sin(elapsedTime * speed + offset) * 0.45;

        starsColorsAttr.array[idx] = starsColors[idx] * brightness;
        starsColorsAttr.array[idx + 1] = starsColors[idx + 1] * brightness;
        starsColorsAttr.array[idx + 2] = starsColors[idx + 2] * brightness;
      }
      starsColorsAttr.needsUpdate = true;

      const nebulaPosAttr = nebulaGeometry.attributes.position;
      for (let i = 0; i < nebulaCount; i++) {
        const idxY = i * 3 + 1;
        const drift = Math.sin(elapsedTime * nebulaSpeeds[i] * 0.5 + i) * 0.05;
        nebulaPosAttr.array[idxY] = nebulaPositions[idxY] + drift;
      }
      nebulaPosAttr.needsUpdate = true;

      const dustPosAttr = dustGeometry.attributes.position;
      for (let i = 0; i < dustCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        const idxZ = i * 3 + 2;

        const initX = dustPositions[idxX];
        const initY = dustPositions[idxY];
        const initZ = dustPositions[idxZ];

        const wave =
          Math.sin(initX * 0.12 + elapsedTime * 0.2 * speedScale + dustSpeeds[i]) *
          Math.cos(initZ * 0.1 + elapsedTime * 0.15 * speedScale);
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
        galaxyPosAttr.array[idxZ] =
          galaxyCenter.z + Math.sin(elapsedTime * 0.5 * speedScale + r) * 0.05;
      }
      galaxyPosAttr.needsUpdate = true;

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
        const z = Math.sin(angle * 1.5 + phase) * (i < innerOrbitThreshold ? 0.4 : -0.5);

        orbitPosAttr.array[idxX] = galaxyCenter.x + x;
        orbitPosAttr.array[idxY] = galaxyCenter.y + y;
        orbitPosAttr.array[idxZ] = galaxyCenter.z + z;
      }
      orbitPosAttr.needsUpdate = true;

      const streamPosAttr = streamGeometry.attributes.position;
      const streamColorsAttr = streamGeometry.attributes.color;
      for (let i = 0; i < streamCount; i++) {
        const idx = i * 3;
        const baseR = streamRadii[i];
        const baseAngle = streamAngles[i];
        const speed = streamSpeeds[i];
        const phase = streamLifetimes[i];

        const orbitAngle = baseAngle + elapsedTime * speed * 0.35;
        const breatheR = baseR + Math.sin(elapsedTime * 0.45 * speedScale + phase) * 0.12;
        const wobbleZ = Math.sin(elapsedTime * 0.6 * speedScale + phase * 2) * 0.06;

        streamPosAttr.array[idx] = galaxyCenter.x + Math.cos(orbitAngle) * breatheR;
        streamPosAttr.array[idx + 1] = galaxyCenter.y + Math.sin(orbitAngle) * breatheR;
        streamPosAttr.array[idx + 2] = galaxyCenter.z + wobbleZ;

        const opacity = 0.3 + Math.sin(elapsedTime * 0.8 * speedScale + phase) * 0.2;
        streamColorsAttr.array[idx] = streamColors[idx] * opacity;
        streamColorsAttr.array[idx + 1] = streamColors[idx + 1] * opacity;
        streamColorsAttr.array[idx + 2] = streamColors[idx + 2] * opacity;
      }
      streamPosAttr.needsUpdate = true;
      streamColorsAttr.needsUpdate = true;

      const wavePosAttr = waveGeometry.attributes.position;
      const waveColorAttr = waveGeometry.attributes.color;
      const baseRingRadii = [1.8, 3.2, 4.6];

      for (let w = 0; w < waveCount; w++) {
        waveOpacities[w] =
          0.1 + Math.sin(elapsedTime * 0.35 * speedScale + w * 2.094) * 0.14;
        waveRadii[w] =
          baseRingRadii[w] + Math.sin(elapsedTime * 0.25 * speedScale + w * 1.5) * 0.08;
      }

      for (let i = 0; i < totalWaveParticles; i++) {
        const w = i % waveCount;
        const pIdx = Math.floor(i / waveCount);
        const angle = (pIdx / waveParticlesPerWave) * Math.PI * 2;

        const r = waveRadii[w];
        wavePosAttr.array[i * 3] = galaxyCenter.x + Math.cos(angle) * r;
        wavePosAttr.array[i * 3 + 1] = galaxyCenter.y + Math.sin(angle) * r;
        wavePosAttr.array[i * 3 + 2] =
          galaxyCenter.z + Math.sin(elapsedTime * 0.4 * speedScale + angle) * 0.04;

        const idx = i * 3;
        waveColorAttr.array[idx] = waveColors[idx] * waveOpacities[w];
        waveColorAttr.array[idx + 1] = waveColors[idx + 1] * waveOpacities[w];
        waveColorAttr.array[idx + 2] = waveColors[idx + 2] * waveOpacities[w];
      }
      wavePosAttr.needsUpdate = true;
      waveColorAttr.needsUpdate = true;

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

        trailPositions[tIdx] += (trailPositions[pIdx] - trailPositions[tIdx]) * 0.18;
        trailPositions[tIdx + 1] += (trailPositions[pIdx + 1] - trailPositions[tIdx + 1]) * 0.18;
        trailPositions[tIdx + 2] += (trailPositions[pIdx + 2] - trailPositions[tIdx + 2]) * 0.18;
      }

      for (let k = 0; k < trailCount * 3; k++) {
        trailPosAttr.array[k] = trailPositions[k];
      }
      trailPosAttr.needsUpdate = true;

      const neuralPulse = 0.085 + Math.sin(elapsedTime * 0.4 * speedScale) * 0.05;
      neuralMaterial.opacity = neuralPulse;
      neuralNodeMaterial.opacity = 0.24 + Math.sin(elapsedTime * 0.5 * speedScale + 1.2) * 0.09;

      const neuralColorAttr = neuralGeometry.attributes.color;
      for (let i = 0; i < neuralBaseColors.length; i += 3) {
        neuralColorAttr.array[i] = neuralBaseColors[i] * (0.85 + neuralPulse * 0.5);
        neuralColorAttr.array[i + 1] = neuralBaseColors[i + 1] * (0.85 + neuralPulse * 0.5);
        neuralColorAttr.array[i + 2] = neuralBaseColors[i + 2] * (0.85 + neuralPulse * 0.5);
      }
      neuralColorAttr.needsUpdate = true;

      // Multi-layer parallax — depth through differential motion
      const idleDriftX = Math.sin(elapsedTime * 0.035 * speedScale) * 0.12;
      const idleDriftY = Math.cos(elapsedTime * 0.028 * speedScale) * 0.08;
      camera.position.x += (cameraTarget.x + idleDriftX - camera.position.x) * 0.018;
      camera.position.y += (cameraTarget.y + idleDriftY - camera.position.y) * 0.018;

      const scrollLift = scroll.y * 0.42;
      const scrollDepth = Math.min(scroll.y * 0.08, 1.2);
      starsPoints.position.y = scrollLift * 0.14;
      sparklePoints.position.y = scrollLift * 0.12;
      nebulaPoints.position.y = scrollLift * 0.28;
      dustPoints.position.y = scrollLift * 0.45;
      constellationLines.position.y = scrollLift * 0.2;
      neuralNetwork.position.y = scrollLift * 0.34;
      neuralNodePoints.position.y = scrollLift * 0.34;
      orbPoints.position.y = scrollLift * 0.4;

      // Atmosphere evolves with scroll — quiet density shift
      starsMaterial.opacity = 0.72 + scrollDepth * 0.08;
      nebulaMaterial.opacity = 0.13 + Math.sin(elapsedTime * 0.15) * 0.02 + scrollDepth * 0.02;
      constellationMaterial.opacity = 0.035 + scrollDepth * 0.03;
      orbMaterial.opacity = 0.065 + Math.sin(elapsedTime * 0.22 * speedScale) * 0.03;

      const baseRotationY = Math.sin(elapsedTime * 0.035 * speedScale) * 0.09;
      starsPoints.rotation.y = baseRotationY * 0.25;
      sparklePoints.rotation.y = baseRotationY * 0.2;
      nebulaPoints.rotation.y = baseRotationY * 0.4;
      dustPoints.rotation.y = baseRotationY * 0.65;
      galaxyPoints.rotation.y = baseRotationY * 0.35;
      orbitPoints.rotation.y = baseRotationY * 0.55;
      streamPoints.rotation.y = baseRotationY * 0.45;
      wavePoints.rotation.y = baseRotationY * 0.35;
      trailPoints.rotation.y = baseRotationY * 0.45;
      neuralNetwork.rotation.y = baseRotationY * 0.3;
      neuralNodePoints.rotation.y = baseRotationY * 0.3;
      constellationLines.rotation.y = baseRotationY * 0.18;
      orbPoints.rotation.y = baseRotationY * 0.25;

      const baseRotationX = scroll.y * 0.07 + Math.sin(elapsedTime * 0.025 * speedScale) * 0.025;
      starsPoints.rotation.x = baseRotationX * 0.35;
      sparklePoints.rotation.x = baseRotationX * 0.3;
      nebulaPoints.rotation.x = baseRotationX * 0.45;
      dustPoints.rotation.x = baseRotationX * 0.75;
      galaxyPoints.rotation.x = baseRotationX * 0.55;
      orbitPoints.rotation.x = baseRotationX * 0.55;
      streamPoints.rotation.x = baseRotationX * 0.45;
      wavePoints.rotation.x = baseRotationX * 0.45;
      trailPoints.rotation.x = baseRotationX * 0.55;
      neuralNetwork.rotation.x = baseRotationX * 0.4;
      neuralNodePoints.rotation.x = baseRotationX * 0.4;
      constellationLines.rotation.x = baseRotationX * 0.28;
      orbPoints.rotation.x = baseRotationX * 0.35;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      updateGalaxyCenter();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      unsubScroll();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      renderer.dispose();
      sharpTexture.dispose();
      blurTexture.dispose();
      glowTexture.dispose();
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
      neuralGeometry.dispose();
      neuralMaterial.dispose();
      neuralNodeGeometry.dispose();
      neuralNodeMaterial.dispose();
      orbGeometry.dispose();
      orbMaterial.dispose();
      constellationGeometry.dispose();
      constellationMaterial.dispose();
      sparkleGeometry.dispose();
      sparkleMaterial.dispose();
      glowGeometry.dispose();
      glowMaterial.dispose();
    };
  }, [particleScale]);

  return (
    <>
      <div className="fixed inset-0 z-[-3] overflow-hidden select-none pointer-events-none runtime-anim runtime-layer" aria-hidden="true">
        {/* Base void */}
        <div className="absolute inset-0 bg-[#02020a]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030314] via-[#05051c] to-[#020208] opacity-95" />

        {/* Far nebula — cyan */}
        <div
          className="absolute -top-[25%] -left-[22%] w-[110vw] h-[100vh] rounded-full opacity-75 hero-aurora-drift-1"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,212,255,0.2) 0%, rgba(0,180,220,0.08) 32%, transparent 68%)",
            filter: "blur(90px)",
          }}
        />

        {/* Far nebula — purple */}
        <div
          className="absolute -bottom-[28%] -right-[20%] w-[105vw] h-[95vh] rounded-full opacity-70 hero-aurora-drift-2"
          style={{
            background:
              "radial-gradient(ellipse, rgba(123,97,255,0.22) 0%, rgba(100,80,220,0.09) 38%, transparent 68%)",
            filter: "blur(100px)",
          }}
        />

        {/* Soft white cinematic highlight */}
        <div
          className="absolute top-[5%] right-[18%] w-[28vw] h-[24vh] rounded-full opacity-30 bg-orb-float-c"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.07) 0%, rgba(0,212,255,0.03) 45%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Mid bloom orbs */}
        <div
          className="absolute top-[10%] left-[28%] w-[44vw] h-[38vh] rounded-full opacity-50 bg-orb-float-a"
          style={{
            background:
              "radial-gradient(circle, rgba(0,212,255,0.12) 0%, rgba(123,97,255,0.05) 48%, transparent 72%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-[18%] left-[8%] lg:left-[16%] w-[58vw] h-[52vh] rounded-full opacity-50 hero-nebula-breathe"
          style={{
            background:
              "radial-gradient(circle, rgba(0,212,255,0.1) 0%, rgba(123,97,255,0.045) 40%, transparent 66%)",
            filter: "blur(75px)",
          }}
        />
        <div
          className="absolute bottom-[10%] left-[6%] w-[38vw] h-[32vh] rounded-full opacity-40 bg-orb-float-b"
          style={{
            background:
              "radial-gradient(circle, rgba(123,97,255,0.1) 0%, rgba(0,212,255,0.04) 45%, transparent 70%)",
            filter: "blur(85px)",
          }}
        />
        <div
          className="absolute top-[42%] right-[5%] w-[32vw] h-[36vh] rounded-full opacity-35 bg-orb-float-c"
          style={{
            background:
              "radial-gradient(circle, rgba(0,212,255,0.08) 0%, rgba(123,97,255,0.05) 50%, transparent 72%)",
            filter: "blur(70px)",
          }}
        />

        {/* Aurora bands */}
        <div
          className="absolute top-[24%] left-0 w-full h-[46vh] opacity-40 hero-aurora-band"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.09) 18%, rgba(123,97,255,0.11) 50%, rgba(0,212,255,0.07) 82%, transparent 100%)",
            filter: "blur(48px)",
          }}
        />
        <div
          className="absolute top-[52%] left-0 w-full h-[34vh] opacity-30 bg-light-sweep"
          style={{
            background:
              "linear-gradient(90deg, transparent 5%, rgba(123,97,255,0.07) 35%, rgba(0,212,255,0.06) 65%, transparent 95%)",
            filter: "blur(52px)",
          }}
        />

        {/* Holographic light rays */}
        <div
          className="absolute inset-0 opacity-[0.085] bg-holo-sheen"
          style={{
            background:
              "conic-gradient(from 195deg at 48% 40%, transparent 0deg, rgba(0,212,255,0.2) 22deg, transparent 52deg, rgba(123,97,255,0.16) 105deg, transparent 155deg, rgba(255,255,255,0.06) 200deg, transparent 240deg, rgba(0,212,255,0.12) 300deg, transparent 340deg, transparent 360deg)",
            filter: "blur(58px)",
          }}
        />

        {/* Ultra-subtle constellation mesh */}
        <div
          className="absolute inset-0 opacity-[0.045] bg-mesh-drift"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(123,97,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          }}
        />

        {/* Soft star dust noise */}
        <div
          className="absolute inset-0 opacity-[0.03] bg-star-dust"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,0.55), transparent), radial-gradient(1px 1px at 30% 65%, rgba(0,212,255,0.45), transparent), radial-gradient(1px 1px at 70% 35%, rgba(255,255,255,0.4), transparent), radial-gradient(1px 1px at 85% 75%, rgba(123,97,255,0.4), transparent), radial-gradient(1px 1px at 55% 15%, rgba(255,255,255,0.35), transparent), radial-gradient(1.5px 1.5px at 45% 80%, rgba(0,212,255,0.35), transparent)",
            backgroundSize: "100% 100%",
          }}
        />

        {/* Cinematic vignette — keeps content readable */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(2,2,12,0.42)_70%,rgba(0,0,0,0.82)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />
      </div>

      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[-2]"
        aria-hidden="true"
      />
    </>
  );
};

export default ThreeBackground;
