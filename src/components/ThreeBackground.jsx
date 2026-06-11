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
      gradient.addColorStop(0.15, "rgba(0, 242, 254, 0.95)");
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
      gradient.addColorStop(0.28, "rgba(0, 242, 254, 0.28)");
      gradient.addColorStop(0.65, "rgba(168, 85, 247, 0.08)");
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

    // ==========================================
    // LAYER 1: Distant Nebula Bokeh Clouds (600 particles)
    // ==========================================
    const bokehCount = 600;
    const bokehPositions = new Float32Array(bokehCount * 3);
    const bokehColors = new Float32Array(bokehCount * 3);
    const bokehSpeeds = new Float32Array(bokehCount);

    for (let i = 0; i < bokehCount; i++) {
      const x = (Math.random() - 0.5) * 36;
      const y = (Math.random() - 0.5) * 24;
      const z = -25 + Math.random() * 17; // Placed far back for depth

      bokehPositions[i * 3] = x;
      bokehPositions[i * 3 + 1] = y;
      bokehPositions[i * 3 + 2] = z;

      const mixRatio = (x + 18) / 36;
      const mixedColor = colorCyan.clone().lerp(colorPurple, mixRatio);
      bokehColors[i * 3] = mixedColor.r;
      bokehColors[i * 3 + 1] = mixedColor.g;
      bokehColors[i * 3 + 2] = mixedColor.b;

      bokehSpeeds[i] = 0.05 + Math.random() * 0.15;
    }

    const bokehGeometry = new THREE.BufferGeometry();
    bokehGeometry.setAttribute("position", new THREE.BufferAttribute(bokehPositions, 3));
    bokehGeometry.setAttribute("color", new THREE.BufferAttribute(bokehColors, 3));

    const bokehMaterial = new THREE.PointsMaterial({
      size: 0.8,
      vertexColors: true,
      transparent: true,
      map: blurTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.5,
    });

    const bokehPoints = new THREE.Points(bokehGeometry, bokehMaterial);
    scene.add(bokehPoints);

    // ==========================================
    // LAYER 2: Constellation Core Nodes (250 nodes)
    // ==========================================
    const nodesCount = 250;
    const nodePositions = new Float32Array(nodesCount * 3);
    const nodeVelocities = new Float32Array(nodesCount * 3);
    const nodeColors = new Float32Array(nodesCount * 3);

    for (let i = 0; i < nodesCount; i++) {
      const x = (Math.random() - 0.5) * 26;
      const y = (Math.random() - 0.5) * 16;
      const z = -5 + Math.random() * 9; // Midground

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      nodeVelocities[i * 3] = (Math.random() - 0.5) * 0.008;
      nodeVelocities[i * 3 + 1] = (Math.random() - 0.5) * 0.008;
      nodeVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.005;

      const mixRatio = (x + 13) / 26;
      const mixedColor = colorCyan.clone().lerp(colorPurple, mixRatio);
      nodeColors[i * 3] = mixedColor.r;
      nodeColors[i * 3 + 1] = mixedColor.g;
      nodeColors[i * 3 + 2] = mixedColor.b;
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    nodeGeometry.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    scene.add(nodePoints);

    // ==========================================
    // LAYER 3: Ambient Cosmic Dust (2800 fine points)
    // ==========================================
    const dustCount = 2800;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    const dustSpeeds = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      const x = (Math.random() - 0.5) * 34;
      const y = (Math.random() - 0.5) * 22;
      const z = -14 + Math.random() * 22;

      dustPositions[i * 3] = x;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = z;

      const mixRatio = (x + 17) / 34;
      const mixedColor = colorCyan.clone().lerp(colorPurple, mixRatio);
      dustColors[i * 3] = mixedColor.r;
      dustColors[i * 3 + 1] = mixedColor.g;
      dustColors[i * 3 + 2] = mixedColor.b;

      dustSpeeds[i] = 0.1 + Math.random() * 0.3;
    }

    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeometry.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));

    const dustMaterial = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.5,
    });

    const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustPoints);

    // ==========================================
    // LAYER 4: Interactive Cursor Trails (120 points)
    // ==========================================
    const trailCount = 120;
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
      size: 0.14,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85,
    });

    const trailPoints = new THREE.Points(trailGeometry, trailMaterial);
    scene.add(trailPoints);

    // ==========================================
    // LAYER 5: Left Spheroidal Cluster (350 micro-points behind profile)
    // ==========================================
    const leftClusterCount = 350;
    const leftClusterPositions = new Float32Array(leftClusterCount * 3);
    const leftClusterColors = new Float32Array(leftClusterCount * 3);

    for (let i = 0; i < leftClusterCount; i++) {
      // Gaussian distribution centered around (-6.5, 0.0, -2.0)
      const x = -6.5 + randomNormal(0, 1.8);
      const y = 0.0 + randomNormal(0, 1.8);
      const z = -2.0 + randomNormal(0, 1.5);

      leftClusterPositions[i * 3] = x;
      leftClusterPositions[i * 3 + 1] = y;
      leftClusterPositions[i * 3 + 2] = z;

      // Deep cyan glow
      const c = colorCyan.clone().lerp(colorPurple, 0.2 + Math.random() * 0.2);
      leftClusterColors[i * 3] = c.r;
      leftClusterColors[i * 3 + 1] = c.g;
      leftClusterColors[i * 3 + 2] = c.b;
    }

    const leftClusterGeometry = new THREE.BufferGeometry();
    leftClusterGeometry.setAttribute("position", new THREE.BufferAttribute(leftClusterPositions, 3));
    leftClusterGeometry.setAttribute("color", new THREE.BufferAttribute(leftClusterColors, 3));

    const leftClusterMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.7,
    });

    const leftClusterPoints = new THREE.Points(leftClusterGeometry, leftClusterMaterial);
    scene.add(leftClusterPoints);

    // ==========================================
    // LAYER 6: Right Spheroidal Cluster (350 micro-points behind text)
    // ==========================================
    const rightClusterCount = 350;
    const rightClusterPositions = new Float32Array(rightClusterCount * 3);
    const rightClusterColors = new Float32Array(rightClusterCount * 3);

    for (let i = 0; i < rightClusterCount; i++) {
      // Gaussian distribution centered around (6.5, 1.0, -3.0)
      const x = 6.5 + randomNormal(0, 2.0);
      const y = 1.0 + randomNormal(0, 2.0);
      const z = -3.0 + randomNormal(0, 1.5);

      rightClusterPositions[i * 3] = x;
      rightClusterPositions[i * 3 + 1] = y;
      rightClusterPositions[i * 3 + 2] = z;

      // Deep purple-cyan mix
      const c = colorCyan.clone().lerp(colorPurple, 0.5 + Math.random() * 0.3);
      rightClusterColors[i * 3] = c.r;
      rightClusterColors[i * 3 + 1] = c.g;
      rightClusterColors[i * 3 + 2] = c.b;
    }

    const rightClusterGeometry = new THREE.BufferGeometry();
    rightClusterGeometry.setAttribute("position", new THREE.BufferAttribute(rightClusterPositions, 3));
    rightClusterGeometry.setAttribute("color", new THREE.BufferAttribute(rightClusterColors, 3));

    const rightClusterMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.65,
    });

    const rightClusterPoints = new THREE.Points(rightClusterGeometry, rightClusterMaterial);
    scene.add(rightClusterPoints);

    // ==========================================
    // Constellation Connections (Lines)
    // ==========================================
    const maxConnections = 350; // Denser connection cap
    const linePositions = new Float32Array(maxConnections * 2 * 3);
    const lineColors = new Float32Array(maxConnections * 2 * 3);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      linewidth: 1,
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    // ==========================================
    // Energy Pulses (Data packets, 15 active nodes)
    // ==========================================
    const maxPulses = 15;
    const pulses = Array.from({ length: maxPulses }, () => ({
      active: false,
      startNode: -1,
      endNode: -1,
      progress: 0,
      speed: 0.015,
      x: 0, y: 0, z: 0,
    }));

    const pulsePositions = new Float32Array(maxPulses * 3);
    const pulseColors = new Float32Array(maxPulses * 3);

    for (let p = 0; p < maxPulses; p++) {
      pulsePositions[p * 3] = 0;
      pulsePositions[p * 3 + 1] = 0;
      pulsePositions[p * 3 + 2] = 0;

      pulseColors[p * 3] = 255;
      pulseColors[p * 3 + 1] = 255;
      pulseColors[p * 3 + 2] = 255;
    }

    const pulseGeometry = new THREE.BufferGeometry();
    pulseGeometry.setAttribute("position", new THREE.BufferAttribute(pulsePositions, 3));
    pulseGeometry.setAttribute("color", new THREE.BufferAttribute(pulseColors, 3));

    const pulseMaterial = new THREE.PointsMaterial({
      size: 0.28,
      vertexColors: true,
      transparent: true,
      map: sharpTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 1.0,
    });

    const pulsePoints = new THREE.Points(pulseGeometry, pulseMaterial);
    scene.add(pulsePoints);

    // ==========================================
    // Interaction & Shockwave Mechanics
    // ==========================================
    const mouse = { x: 9999, y: 9999, targetX: 9999, targetY: 9999, active: false };
    const scroll = { y: 0, targetY: 0 };
    
    // Mouse speed shockwave variables
    let lastClientX = 0;
    let lastClientY = 0;
    let lastMoveTime = 0;

    const shockwave = {
      active: false,
      x: 0,
      y: 0,
      radius: 0,
      maxRadius: 8.5,
      speed: 0.26,
      force: 0.5
    };

    const handleMouseMove = (e) => {
      mouse.active = true;
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 23;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 15;

      // Mouse speed tracking for dynamic shockwave triggers
      const now = performance.now();
      const dt = now - lastMoveTime;
      if (dt > 0) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        const velocity = Math.sqrt(dx * dx + dy * dy) / dt; // pixels per ms

        // If swipe speed is extremely rapid, launch a ripple shockwave
        if (velocity > 4.5 && !shockwave.active) {
          shockwave.active = true;
          shockwave.x = mouse.targetX;
          shockwave.y = mouse.targetY;
          shockwave.radius = 0.1;
        }

        lastClientX = e.clientX;
        lastClientY = e.clientY;
        lastMoveTime = now;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = 9999;
      mouse.targetY = 9999;
    };

    const handleMouseClick = (e) => {
      // Trigger a click explosion shockwave
      shockwave.active = true;
      shockwave.x = (e.clientX / window.innerWidth - 0.5) * 23;
      shockwave.y = -(e.clientY / window.innerHeight - 0.5) * 15;
      shockwave.radius = 0.1;
    };

    const handleScroll = () => {
      scroll.targetY = window.scrollY / window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleMouseClick);
    window.addEventListener("scroll", handleScroll);

    const startTime = performance.now();

    // ==========================================
    // RENDER / PHYSICS ANIMATION LOOP
    // ==========================================
    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) / 1000;

      // Soft mouse & scroll interpolation
      if (mouse.active) {
        if (mouse.x === 9999) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.06;
          mouse.y += (mouse.targetY - mouse.y) * 0.06;
        }
      } else {
        mouse.x += (9999 - mouse.x) * 0.06;
        mouse.y += (9999 - mouse.y) * 0.06;
      }
      scroll.y += (scroll.targetY - scroll.y) * 0.05;

      // --- A. Shockwave Physics Update ---
      if (shockwave.active) {
        shockwave.radius += shockwave.speed;
        if (shockwave.radius >= shockwave.maxRadius) {
          shockwave.active = false;
        }
      }

      // --- B. Bokeh Nebula Drift ---
      const bokehPosAttr = bokehGeometry.attributes.position;
      for (let i = 0; i < bokehCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;

        const initX = bokehPositions[idxX];
        const drift = Math.sin(initX * 0.1 + elapsedTime * 0.15 + bokehSpeeds[i] * 3) * 0.25;
        bokehPosAttr.array[idxY] = bokehPositions[idxY] + drift;
      }
      bokehPosAttr.needsUpdate = true;

      // --- C. Globular Clusters Slow Rotation Drift ---
      const leftClusterPosAttr = leftClusterGeometry.attributes.position;
      for (let i = 0; i < leftClusterCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        
        // Orbital cluster drift
        const radius = Math.sqrt(
          (leftClusterPositions[idxX] + 6.5) ** 2 + 
          leftClusterPositions[idxY] ** 2
        );
        const angle = Math.atan2(
          leftClusterPositions[idxY], 
          leftClusterPositions[idxX] + 6.5
        ) + elapsedTime * 0.035;

        leftClusterPosAttr.array[idxX] = -6.5 + Math.cos(angle) * radius;
        leftClusterPosAttr.array[idxY] = Math.sin(angle) * radius;
      }
      leftClusterPosAttr.needsUpdate = true;

      const rightClusterPosAttr = rightClusterGeometry.attributes.position;
      for (let i = 0; i < rightClusterCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;

        const radius = Math.sqrt(
          (rightClusterPositions[idxX] - 6.5) ** 2 + 
          (rightClusterPositions[idxY] - 1.0) ** 2
        );
        const angle = Math.atan2(
          rightClusterPositions[idxY] - 1.0, 
          rightClusterPositions[idxX] - 6.5
        ) - elapsedTime * 0.025;

        rightClusterPosAttr.array[idxX] = 6.5 + Math.cos(angle) * radius;
        rightClusterPosAttr.array[idxY] = 1.0 + Math.sin(angle) * radius;
      }
      rightClusterPosAttr.needsUpdate = true;

      // --- D. Ambient Cosmic Dust Wave ripples & Shockwaves ---
      const dustPosAttr = dustGeometry.attributes.position;
      for (let i = 0; i < dustCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        const idxZ = i * 3 + 2;

        const initX = dustPositions[idxX];
        const initZ = dustPositions[idxZ];

        // Wave position equations
        const wave = Math.sin(initX * 0.15 + elapsedTime * 0.28 + dustSpeeds[i]) *
                     Math.cos(initZ * 0.15 + elapsedTime * 0.2);
        
        let targetY = dustPositions[idxY] + wave * 1.3;
        let targetX = dustPositions[idxX];

        // Apply physical push from shockwaves
        if (shockwave.active) {
          const dx = initX - shockwave.x;
          const dy = dustPositions[idxY] - shockwave.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const diff = Math.abs(dist - shockwave.radius);
          if (diff < 1.0) {
            const pushFactor = (1.0 - diff / 1.0) * shockwave.force * 0.65;
            targetX += (dx / dist) * pushFactor;
            targetY += (dy / dist) * pushFactor;
          }
        }

        dustPosAttr.array[idxX] = targetX;
        dustPosAttr.array[idxY] = targetY;
      }
      dustPosAttr.needsUpdate = true;

      // --- E. Constellation Core Physics & Shockwave Fronts ---
      const nodePosAttr = nodeGeometry.attributes.position;
      for (let i = 0; i < nodesCount; i++) {
        const idxX = i * 3;
        const idxY = i * 3 + 1;
        const idxZ = i * 3 + 2;

        // Drift velocity updates with organic curl equations (fluid eddies)
        const time = elapsedTime * 0.22;
        const cx = nodePositions[idxX];
        const cy = nodePositions[idxY];
        const cz = nodePositions[idxZ];

        const forceX = Math.sin(cy * 0.16 + time) * 0.00012 + Math.cos(cz * 0.22 + time) * 0.00008;
        const forceY = Math.cos(cx * 0.16 - time) * 0.00012 + Math.sin(cz * 0.22 - time) * 0.00008;
        
        nodeVelocities[idxX] += forceX;
        nodeVelocities[idxY] += forceY;

        nodePositions[idxX] += nodeVelocities[idxX];
        nodePositions[idxY] += nodeVelocities[idxY];
        nodePositions[idxZ] += nodeVelocities[idxZ];

        // Screen boundary bounces
        if (Math.abs(nodePositions[idxX]) > 14) nodeVelocities[idxX] *= -0.85;
        if (Math.abs(nodePositions[idxY]) > 10) nodeVelocities[idxY] *= -0.85;
        if (Math.abs(nodePositions[idxZ]) > 6) nodeVelocities[idxZ] *= -0.85;

        // Mouse Attraction & Orbital swirls
        if (mouse.active) {
          const dx = nodePositions[idxX] - mouse.x;
          const dy = nodePositions[idxY] - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 5.0) {
            const pullForce = (5.0 - dist) * 0.00065;
            
            // Attract
            nodeVelocities[idxX] -= (dx / dist) * pullForce * 1.5;
            nodeVelocities[idxY] -= (dy / dist) * pullForce * 1.5;

            // Swirl orbit
            nodeVelocities[idxX] += (-dy / dist) * pullForce * 0.7;
            nodeVelocities[idxY] += (dx / dist) * pullForce * 0.7;
          }
        }

        // Apply physical push from shockwave fronts
        if (shockwave.active) {
          const dx = nodePositions[idxX] - shockwave.x;
          const dy = nodePositions[idxY] - shockwave.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const diff = Math.abs(dist - shockwave.radius);
          if (diff < 1.0) {
            const pushFactor = (1.0 - diff / 1.0) * shockwave.force * 1.5;
            nodeVelocities[idxX] += (dx / dist) * pushFactor;
            nodeVelocities[idxY] += (dy / dist) * pushFactor;
          }
        }

        // Dampening/friction
        nodeVelocities[idxX] *= 0.98;
        nodeVelocities[idxY] *= 0.98;
        nodeVelocities[idxZ] *= 0.98;

        nodePosAttr.array[idxX] = nodePositions[idxX];
        nodePosAttr.array[idxY] = nodePositions[idxY];
        nodePosAttr.array[idxZ] = nodePositions[idxZ];
      }
      nodePosAttr.needsUpdate = true;

      // --- F. Cursor Trails (Snake Follow Physics) ---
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

        const noiseX = (Math.random() - 0.5) * 0.015;
        const noiseY = (Math.random() - 0.5) * 0.015;

        trailPositions[tIdx]     += (trailPositions[pIdx]     - trailPositions[tIdx])     * 0.16 + noiseX;
        trailPositions[tIdx + 1] += (trailPositions[pIdx + 1] - trailPositions[tIdx + 1]) * 0.16 + noiseY;
        trailPositions[tIdx + 2] += (trailPositions[pIdx + 2] - trailPositions[tIdx + 2]) * 0.16;
      }

      for (let k = 0; k < trailCount * 3; k++) {
        trailPosAttr.array[k] = trailPositions[k];
      }
      trailPosAttr.needsUpdate = true;

      // --- G. Sweep & Prune Connection Line Finder ---
      const linePosAttr = lineGeometry.attributes.position;
      const lineColorAttr = lineGeometry.attributes.color;

      for (let k = 0; k < maxConnections * 2 * 3; k++) {
        linePosAttr.array[k] = 0;
        lineColorAttr.array[k] = 0;
      }

      // Sort node indices by current X coordinates
      const sortedIndices = Array.from({ length: nodesCount }, (_, i) => i)
        .sort((a, b) => nodePositions[a * 3] - nodePositions[b * 3]);

      let linesCount = 0;
      let activeConnections = [];

      for (let i = 0; i < nodesCount; i++) {
        const idxA = sortedIndices[i];
        const x1 = nodePositions[idxA * 3];
        const y1 = nodePositions[idxA * 3 + 1];
        const z1 = nodePositions[idxA * 3 + 2];

        for (let j = i + 1; j < nodesCount; j++) {
          const idxB = sortedIndices[j];
          const x2 = nodePositions[idxB * 3];

          // Sweep-and-Prune: Stop checking when X distance exceeds radius
          if (x2 - x1 > 3.2) break;

          const y2 = nodePositions[idxB * 3 + 1];
          const z2 = nodePositions[idxB * 3 + 2];

          const dy = y1 - y2;
          const dz = z1 - z2;
          const dist = Math.sqrt((x2 - x1) ** 2 + dy * dy + dz * dz);

          if (dist < 3.2) {
            activeConnections.push({ nodeA: idxA, nodeB: idxB });

            if (linesCount < maxConnections) {
              const lineIdx = linesCount * 6;

              linePosAttr.array[lineIdx]     = x1;
              linePosAttr.array[lineIdx + 1] = y1;
              linePosAttr.array[lineIdx + 2] = z1;

              linePosAttr.array[lineIdx + 3] = x2;
              linePosAttr.array[lineIdx + 4] = y2;
              linePosAttr.array[lineIdx + 5] = z2;

              // Connection lines breathe organically over time
              const breathingGlow = 0.65 + Math.sin(elapsedTime * 1.8) * 0.25;
              const alpha = (1.0 - dist / 3.2) * 0.45 * breathingGlow;
              const c1 = colorCyan.clone().lerp(colorPurple, (x1 + 13) / 26);
              const c2 = colorCyan.clone().lerp(colorPurple, (x2 + 13) / 26);

              lineColorAttr.array[lineIdx]     = c1.r * alpha;
              lineColorAttr.array[lineIdx + 1] = c1.g * alpha;
              lineColorAttr.array[lineIdx + 2] = c1.b * alpha;

              lineColorAttr.array[lineIdx + 3] = c2.r * alpha;
              lineColorAttr.array[lineIdx + 4] = c2.g * alpha;
              lineColorAttr.array[lineIdx + 5] = c2.b * alpha;

              linesCount++;
            }
          }
        }
      }
      linePosAttr.needsUpdate = true;
      lineColorAttr.needsUpdate = true;

      // --- H. Data Packets Pulses Animation ---
      const pulsePosAttr = pulseGeometry.attributes.position;
      const pulseColorAttr = pulseGeometry.attributes.color;

      for (let k = 0; k < maxPulses * 3; k++) {
        pulsePosAttr.array[k] = 0;
      }

      for (let p = 0; p < maxPulses; p++) {
        const pulse = pulses[p];
        if (pulse.active) {
          pulse.progress += pulse.speed;

          if (pulse.progress >= 1.0) {
            pulse.active = false;
          } else {
            const startIdx = pulse.startNode * 3;
            const endIdx = pulse.endNode * 3;

            pulse.x = nodePositions[startIdx]     + (nodePositions[endIdx]     - nodePositions[startIdx])     * pulse.progress;
            pulse.y = nodePositions[startIdx + 1] + (nodePositions[endIdx + 1] - nodePositions[startIdx + 1]) * pulse.progress;
            pulse.z = nodePositions[startIdx + 2] + (nodePositions[endIdx + 2] - nodePositions[startIdx + 2]) * pulse.progress;

            pulsePosAttr.array[p * 3]     = pulse.x;
            pulsePosAttr.array[p * 3 + 1] = pulse.y;
            pulsePosAttr.array[p * 3 + 2] = pulse.z;

            // Pulse glowing animation envelope
            const alphaGlow = Math.sin(pulse.progress * Math.PI);
            pulseColorAttr.array[p * 3]     = 1.0 * alphaGlow;
            pulseColorAttr.array[p * 3 + 1] = 1.0 * alphaGlow;
            pulseColorAttr.array[p * 3 + 2] = 1.0 * alphaGlow;
          }
        } else {
          // Attempt spawn
          if (activeConnections.length > 0 && Math.random() < 0.05) {
            const randomConn = activeConnections[Math.floor(Math.random() * activeConnections.length)];
            pulse.active = true;
            pulse.startNode = randomConn.nodeA;
            pulse.endNode = randomConn.nodeB;
            pulse.progress = 0;
            pulse.speed = 0.015 + Math.random() * 0.025;
          }
        }
      }
      pulsePosAttr.needsUpdate = true;
      pulseColorAttr.needsUpdate = true;

      // --- I. Rotational Drift Parallax ---
      const baseRotationY = elapsedTime * 0.015;
      bokehPoints.rotation.y = baseRotationY * 0.65;
      nodePoints.rotation.y = baseRotationY * 1.0;
      dustPoints.rotation.y = baseRotationY * 1.15;
      trailPoints.rotation.y = baseRotationY * 1.0;
      leftClusterPoints.rotation.y = baseRotationY * 0.85;
      rightClusterPoints.rotation.y = baseRotationY * 0.85;
      lineSegments.rotation.y = baseRotationY * 1.0;
      pulsePoints.rotation.y = baseRotationY * 1.0;

      const baseRotationX = scroll.y * 0.12;
      bokehPoints.rotation.x = baseRotationX * 0.6;
      nodePoints.rotation.x = baseRotationX * 1.0;
      dustPoints.rotation.x = baseRotationX * 1.2;
      trailPoints.rotation.x = baseRotationX * 1.0;
      leftClusterPoints.rotation.x = baseRotationX * 0.8;
      rightClusterPoints.rotation.x = baseRotationX * 0.8;
      lineSegments.rotation.x = baseRotationX * 1.0;
      pulsePoints.rotation.x = baseRotationX * 1.0;

      renderer.render(scene, camera);
    };

    animate();

    // 12. Handle Resizing
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // Cleanup resources
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleMouseClick);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      sharpTexture.dispose();
      blurTexture.dispose();
      bokehGeometry.dispose();
      bokehMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      trailGeometry.dispose();
      trailMaterial.dispose();
      leftClusterGeometry.dispose();
      leftClusterMaterial.dispose();
      rightClusterGeometry.dispose();
      rightClusterMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      pulseGeometry.dispose();
      pulseMaterial.dispose();
    };
  }, []);

  return (
    <>
      {/* GPU Accelerated auroras and deep space backing */}
      <div className="fixed inset-0 bg-[#020208] z-[-3] overflow-hidden select-none pointer-events-none">
        {/* Constellation Glow Orb 1 (Cyan/Teal) */}
        <div 
          className="absolute -top-[25%] -left-[15%] w-[80vw] h-[80vh] rounded-full bg-cyan-500/12 blur-[130px] animate-pulse-glow" 
          style={{ animationDuration: "14s", animationDelay: "0s" }} 
        />
        
        {/* Constellation Glow Orb 2 (Purple) */}
        <div 
          className="absolute -bottom-[25%] -right-[15%] w-[80vw] h-[80vh] rounded-full bg-purple-500/12 blur-[130px] animate-pulse-glow" 
          style={{ animationDuration: "18s", animationDelay: "-4s" }} 
        />

        {/* Constellation Glow Orb 3 (Deep Blue Center-Glow) */}
        <div 
          className="absolute top-[25%] left-[20%] w-[55vw] h-[55vh] rounded-full bg-blue-600/6 blur-[120px] animate-pulse-glow" 
          style={{ animationDuration: "16s", animationDelay: "-8s" }} 
        />
        
        {/* Fine background grid */}
        <div className="absolute inset-0 bg-grid-cyber opacity-[0.25]" />

        {/* Slow sweeping background cosmic filaments */}
        <div className="absolute top-[-30%] left-[20%] w-[4px] h-[160%] bg-gradient-to-b from-transparent via-cyan-500/6 to-transparent rotate-[38deg] transform origin-top blur-[5px]" />
        <div className="absolute top-[-30%] left-[48%] w-[2px] h-[160%] bg-gradient-to-b from-transparent via-purple-500/6 to-transparent rotate-[38deg] transform origin-top blur-[4px]" />
      </div>

      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[-2]"
      />
    </>
  );
};

export default ThreeBackground;
