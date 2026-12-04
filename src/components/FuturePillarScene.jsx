import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function FuturePillarScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();

    const width = container.clientWidth;
    const height = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);

    function updateCameraFraming(w, h) {
      if (!w || !h) return;
      const aspect = w / h;
      camera.aspect = aspect;
      if (aspect < 1.05) {
        const factor = Math.min((1.05 - aspect) * 3.8, 4.0);
        camera.position.z = 7.6 + factor;
        camera.position.y = 0.15;
      } else {
        camera.position.z = 7.6;
        camera.position.y = 0.2;
      }
      camera.updateProjectionMatrix();
    }

    updateCameraFraming(width, height);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // Group for mouse parallax
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Lighting - Pure Futuristic Bluish & Cyan Tones
    const ambientLight = new THREE.AmbientLight(0x03182e, 3.6);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0x00f2fe, 4.2); // Vibrant Cyan
    mainKeyLight.position.set(6, 8, 6);
    scene.add(mainKeyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 3.8); // Electric Sky Blue Rim
    rimLight.position.set(-6, 4, -4);
    scene.add(rimLight);

    const frontGlow = new THREE.PointLight(0x00d8f6, 4.0, 16); // Cyan Center Glow
    frontGlow.position.set(0, 0.5, 4);
    scene.add(frontGlow);

    const bottomGlow = new THREE.PointLight(0x1d4ed8, 3.2, 12); // Deep Sapphire Blue Glow
    bottomGlow.position.set(0, -2, 2);
    scene.add(bottomGlow);

    // Helper: Draw rounded rectangles
    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    // Helper: Generate high-resolution 512x512 textures for tech stack logos
    function createTechTexture(tech) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      // Deep dark glassy background
      const bgGrad = ctx.createRadialGradient(256, 256, 40, 256, 256, 320);
      bgGrad.addColorStop(0, '#0a1a2e');
      bgGrad.addColorStop(0.7, '#040d18');
      bgGrad.addColorStop(1, '#01050a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 512, 512);

      // Glowing outer rim
      ctx.strokeStyle = tech.color;
      ctx.lineWidth = 14;
      ctx.shadowColor = tech.color;
      ctx.shadowBlur = 32;
      roundRect(ctx, 24, 24, 464, 464, 52);
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Inner subtle border
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2.5;
      roundRect(ctx, 40, 40, 432, 432, 40);
      ctx.stroke();

      // Top corner tech category tag
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.font = '600 20px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(tech.category.toUpperCase(), 256, 74);

      // Draw Specific Tech Icon in center
      ctx.save();
      ctx.translate(256, 220);
      tech.drawIcon(ctx);
      ctx.restore();

      // Tech Title
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 40px Syne, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = tech.color;
      ctx.shadowBlur = 12;
      ctx.fillText(tech.name, 256, 405);
      ctx.shadowBlur = 0;

      // Subtitle / specialty highlight
      ctx.fillStyle = tech.color;
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText(tech.highlight, 256, 450);

      const texture = new THREE.CanvasTexture(canvas);
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      return texture;
    }

    // Define Data Analytics Tech Stacks
    const techStacks = [
      {
        name: 'PYTHON',
        category: 'Data Science',
        highlight: 'Pandas • NumPy • ML',
        color: '#38bdf8',
        size: 0.72,
        basePos: [-1.4, 0.45, 0.4],
        rotSpeed: [0.008, 0.012, 0.006],
        phase: 0.3,
        amp: 0.18,
        drawIcon: (ctx) => {
          // Python interlocking curves
          // Top curve (Cyan/Blue)
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(0, -90);
          ctx.bezierCurveTo(45, -90, 65, -70, 65, -45);
          ctx.lineTo(65, -10);
          ctx.lineTo(15, -10);
          ctx.lineTo(15, 5);
          ctx.lineTo(-45, 5);
          ctx.bezierCurveTo(-70, 5, -70, -25, -70, -45);
          ctx.bezierCurveTo(-70, -70, -45, -90, 0, -90);
          ctx.closePath();
          ctx.fill();

          // Top eye
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-22, -62, 9, 0, Math.PI * 2);
          ctx.fill();

          // Bottom curve (Yellow/Amber)
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.moveTo(0, 90);
          ctx.bezierCurveTo(-45, 90, -65, 70, -65, 45);
          ctx.lineTo(-65, 10);
          ctx.lineTo(-15, 10);
          ctx.lineTo(-15, -5);
          ctx.lineTo(45, -5);
          ctx.bezierCurveTo(70, -5, 70, 25, 70, 45);
          ctx.bezierCurveTo(70, 70, 45, 90, 0, 90);
          ctx.closePath();
          ctx.fill();

          // Bottom eye
          ctx.fillStyle = '#061320';
          ctx.beginPath();
          ctx.arc(22, 62, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      {
        name: 'SQL',
        category: 'Data Engineering',
        highlight: 'PostgreSQL • Window Fns',
        color: '#00f2fe',
        size: 0.68,
        basePos: [-0.3, 1.35, -0.2],
        rotSpeed: [0.01, 0.009, 0.012],
        phase: 1.6,
        amp: 0.22,
        drawIcon: (ctx) => {
          // 3-Tier Database Cylinder
          const drawDisc = (y, color1, color2) => {
            ctx.fillStyle = color1;
            ctx.beginPath();
            ctx.ellipse(0, y + 25, 75, 26, 0, 0, Math.PI);
            ctx.lineTo(-75, y);
            ctx.ellipse(0, y, 75, 26, 0, Math.PI, 0, true);
            ctx.lineTo(75, y + 25);
            ctx.closePath();
            ctx.fill();

            // Top lid
            ctx.fillStyle = color2;
            ctx.beginPath();
            ctx.ellipse(0, y, 75, 26, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#38e1ff';
            ctx.lineWidth = 3;
            ctx.stroke();
          };

          drawDisc(30, '#0369a1', '#0284c7');
          drawDisc(-15, '#0284c7', '#0ea5e9');
          drawDisc(-60, '#0ea5e9', '#38bdf8');
        }
      },
      {
        name: 'POWER BI',
        category: 'Business Intelligence',
        highlight: 'DAX • PL-300 Certified',
        color: '#0284c7',
        size: 0.7,
        basePos: [1.35, 0.8, -0.1],
        rotSpeed: [0.007, 0.012, 0.009],
        phase: 2.7,
        amp: 0.2,
        drawIcon: (ctx) => {
          // Power BI 3 ascending bars
          const drawBar = (x, y, w, h, col) => {
            ctx.fillStyle = col;
            roundRect(ctx, x, y, w, h, 14);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.lineWidth = 3;
            ctx.stroke();
          };

          drawBar(-70, 0, 38, 75, '#0284c7');
          drawBar(-20, -35, 38, 110, '#38bdf8');
          drawBar(30, -75, 38, 150, '#00f2fe');
        }
      },
      {
        name: 'TABLEAU',
        category: 'Visualization',
        highlight: 'LOD Calculations',
        color: '#38bdf8',
        size: 0.65,
        basePos: [1.3, -0.45, 0.4],
        rotSpeed: [0.011, 0.008, 0.01],
        phase: 3.8,
        amp: 0.17,
        drawIcon: (ctx) => {
          // Tableau multi-color starburst cross
          const colors = ['#00f2fe', '#38bdf8', '#60a5fa', '#0284c7', '#818cf8'];
          const drawCross = (x, y, w, h, col) => {
            ctx.fillStyle = col;
            roundRect(ctx, x - w / 2, y - h / 2, w, h, 4);
            ctx.fill();
            roundRect(ctx, x - h / 2, y - w / 2, h, w, 4);
            ctx.fill();
          };

          drawCross(0, 0, 48, 14, '#00f2fe');
          drawCross(0, -50, 32, 10, '#38bdf8');
          drawCross(0, 50, 32, 10, '#60a5fa');
          drawCross(-50, 0, 32, 10, '#0284c7');
          drawCross(50, 0, 32, 10, '#818cf8');
        }
      },
      {
        name: 'SNOWFLAKE',
        category: 'Cloud Warehouse',
        highlight: 'Data Cloud • ETL',
        color: '#00f2fe',
        size: 0.66,
        basePos: [-0.9, -0.65, 0.8],
        rotSpeed: [0.009, 0.013, 0.007],
        phase: 4.5,
        amp: 0.16,
        drawIcon: (ctx) => {
          // Snowflake crystal branches
          ctx.strokeStyle = '#00f2fe';
          ctx.lineWidth = 12;
          ctx.lineCap = 'round';

          for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI) / 3);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -70);
            // V branches
            ctx.moveTo(-22, -45);
            ctx.lineTo(0, -30);
            ctx.lineTo(22, -45);
            ctx.stroke();
            ctx.restore();
          }

          // Center node
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      {
        name: 'BIGQUERY',
        category: 'Data Warehouse',
        highlight: 'Partitioned Analytics',
        color: '#60a5fa',
        size: 0.64,
        basePos: [0.55, 1.75, -0.4],
        rotSpeed: [0.013, 0.01, 0.012],
        phase: 0.9,
        amp: 0.24,
        drawIcon: (ctx) => {
          // BigQuery cloud & analytical loupe
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 12;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          // Cloud contour
          ctx.beginPath();
          ctx.arc(-22, 5, 32, Math.PI * 0.75, Math.PI * 1.8);
          ctx.arc(20, -18, 38, Math.PI * 1.1, Math.PI * 2);
          ctx.arc(42, 16, 26, Math.PI * 1.6, Math.PI * 0.5);
          ctx.lineTo(-24, 42);
          ctx.closePath();
          ctx.stroke();

          // Inner spark / data loupe
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(0, 8, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 6;
          ctx.stroke();
        }
      },
      {
        name: 'EXCEL',
        category: 'Advanced Modeling',
        highlight: 'Power Query • Macros',
        color: '#38bdf8',
        size: 0.64,
        basePos: [0.2, -1.25, 0.5],
        rotSpeed: [0.01, 0.008, 0.011],
        phase: 5.3,
        amp: 0.15,
        drawIcon: (ctx) => {
          // Microsoft Excel Tile with Bold X in Cyan/Navy
          ctx.fillStyle = '#0369a1';
          roundRect(ctx, -65, -65, 130, 130, 24);
          ctx.fill();

          // White inner grid lines
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-40, 0);
          ctx.lineTo(40, 0);
          ctx.moveTo(0, -40);
          ctx.lineTo(0, 40);
          ctx.stroke();

          // Prominent 3D 'X'
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 86px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = '#0284c7';
          ctx.shadowBlur = 16;
          ctx.fillText('X', 0, 4);
        }
      }
    ];

    // 1. Floating Tech Stack Cubes (Pillar removed as requested)
    const cubeObjects = techStacks.map((tech) => {
      const geo = new THREE.BoxGeometry(tech.size, tech.size, tech.size);
      const texture = createTechTexture(tech);

      const mat = new THREE.MeshPhysicalMaterial({
        map: texture,
        emissiveMap: texture,
        emissive: new THREE.Color(tech.color).multiplyScalar(0.18),
        roughness: 0.2,
        metalness: 0.7,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1
      });

      const mesh = new THREE.Mesh(geo, mat);

      // Glowing wireframe rim in tech color
      const edges = new THREE.EdgesGeometry(geo);
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(tech.color),
        transparent: true,
        opacity: 0.85,
        linewidth: 2
      });
      const lines = new THREE.LineSegments(edges, lineMat);
      mesh.add(lines);

      mesh.position.set(...tech.basePos);
      mesh.rotation.set(Math.random() * 0.4, Math.random() * Math.PI, Math.random() * 0.3);
      mainGroup.add(mesh);

      return { mesh, tech, texture, mat, lineMat, edges, geo };
    });

    // 3. Ambient Sinuous Glowing Wave Particle Ribbon
    const waveCount = 1200;
    const waveGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(waveCount * 3);
    const colors = new Float32Array(waveCount * 3);

    const basePositions = [];
    for (let i = 0; i < waveCount; i++) {
      const u = (i / waveCount) * 16 - 8;
      const v = (Math.sin(i * 0.1) + Math.cos(i * 0.05)) * 0.8;
      const z = Math.sin(i * 0.08) * 2 - 2.5;

      positions[i * 3] = u;
      positions[i * 3 + 1] = v;
      positions[i * 3 + 2] = z;

      basePositions.push({ x: u, y: v, z });

      // Futuristic bluish particle gradient (cyan/sky-blue 0.50 to deep sapphire/cobalt 0.62)
      const col = new THREE.Color().setHSL(0.50 + (i / waveCount) * 0.12, 0.95, 0.62);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    function createGlowTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.3, 'rgba(0,242,254,0.8)');
      grad.addColorStop(1, 'rgba(0,242,254,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
      return new THREE.CanvasTexture(canvas);
    }

    const particleTexture = createGlowTexture();
    const waveMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const wavePoints = new THREE.Points(waveGeo, waveMaterial);
    scene.add(wavePoints);

    // Pointer & Touch Parallax tracking with ambient drift
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let isInteracting = false;
    let idleTimer = null;

    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotY = normX * 0.22;
      targetRotX = -normY * 0.12;
      isInteracting = true;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isInteracting = false;
      }, 1500);
    };

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const touch = e.touches[0];
      const normX = (touch.clientX / window.innerWidth) * 2 - 1;
      const normY = -(touch.clientY / window.innerHeight) * 2 + 1;
      targetRotY = normX * 0.22;
      targetRotX = -normY * 0.12;
      isInteracting = true;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isInteracting = false;
      }, 1200);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Handle Resize using dynamic camera framing
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      updateCameraFraming(w, h);
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => handleResize());
      resizeObserver.observe(container);
    }

    // Animation Loop with slower, calmer space speed
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Ambient idle oscillation keeps the scene breathing on mobile/touch when idle
      const ambientTiltY = isInteracting ? 0 : Math.sin(time * 0.45) * 0.08;
      const ambientTiltX = isInteracting ? 0 : Math.cos(time * 0.35) * 0.04;

      // Smooth, gentle mouse/touch parallax with ambient breath
      currentRotX += ((targetRotX + ambientTiltX) - currentRotX) * 0.028;
      currentRotY += ((targetRotY + ambientTiltY) - currentRotY) * 0.028;
      mainGroup.rotation.x = currentRotX;
      mainGroup.rotation.y = currentRotY;

      // Animate tech stack cubes at a calm, slow pace
      cubeObjects.forEach(({ mesh, tech }) => {
        mesh.position.y = tech.basePos[1] + Math.sin(time * 0.45 + tech.phase) * tech.amp;
        mesh.position.x = tech.basePos[0] + Math.cos(time * 0.32 + tech.phase) * (tech.amp * 0.4);
        mesh.rotation.x += tech.rotSpeed[0] * 0.28;
        mesh.rotation.y += tech.rotSpeed[1] * 0.28;
        mesh.rotation.z += tech.rotSpeed[2] * 0.28;
      });

      // Gentle, slow wave particle oscillation
      const posAttr = waveGeo.attributes.position;
      for (let i = 0; i < waveCount; i++) {
        const bp = basePositions[i];
        posAttr.setY(
          i,
          bp.y + Math.sin(bp.x * 0.35 + time * 0.35) * 0.32 + Math.cos(time * 0.25 + i * 0.02) * 0.15
        );
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
      clearTimeout(idleTimer);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      waveGeo.dispose();
      waveMaterial.dispose();
      particleTexture.dispose();

      cubeObjects.forEach(({ geo, mat, lineMat, edges, texture }) => {
        geo.dispose();
        mat.dispose();
        lineMat.dispose();
        edges.dispose();
        texture.dispose();
      });

      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        pointerEvents: 'none'
      }}
    />
  );
}
